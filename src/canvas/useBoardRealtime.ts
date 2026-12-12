import { useCallback, useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import type { InfiniteCanvasHandle } from 'chois-canvas/react';
import {
  connectBoardRealtime,
  deviceLabel,
  type BoardRealtimeConnection,
  type BoardRealtimeOptions,
  type PeerCursor,
  type RealtimeState,
} from './boardRealtime';

interface Options {
  /** The loaded board (from useBoardPersistence); null keeps realtime off. */
  readonly boardId: string | null;
  readonly canvasRef: RefObject<InfiniteCanvasHandle | null>;
  /** Another device announced a save of this revision (pass to `reconcileWithServer`). */
  readonly onRevision?: (revision: number) => void;
  /** Remote edits were applied (refresh UI derived from the shapes). */
  readonly onRemoteApplied?: () => void;
  /** Test seam: socket and probe factories. */
  readonly transport?: Pick<BoardRealtimeOptions, 'createSocket' | 'fetchImpl' | 'origin' | 'clock'>;
}

export interface BoardRealtime {
  readonly status: RealtimeState['status'];
  /** Other devices connected to this board. */
  readonly peers: number;
  /** For the canvas `peerCursors` prop. */
  readonly peerCursors: PeerCursor[];
  /** For the canvas `onLocalCursor` prop. */
  onLocalCursor: (point: { x: number; y: number } | null) => void;
  /** Call with every local edit (next to the save's `markDirty`). */
  notifyLocalChange: () => void;
  /** Call after a save succeeded (the persistence `onSaved`). */
  announceSaved: (revision: number) => void;
  /** Call after the canvas was replaced without a local edit. */
  resync: () => void;
}

const OFF: RealtimeState = { status: 'off', peers: 0, cursors: [] };

/** React wrapper around `connectBoardRealtime`: one connection per loaded board. */
export function useBoardRealtime({ boardId, canvasRef, onRevision, onRemoteApplied, transport }: Options): BoardRealtime {
  const [state, setState] = useState<RealtimeState>(OFF);
  const connectionRef = useRef<BoardRealtimeConnection | null>(null);
  const onRevisionRef = useRef(onRevision);
  onRevisionRef.current = onRevision;
  const onRemoteAppliedRef = useRef(onRemoteApplied);
  onRemoteAppliedRef.current = onRemoteApplied;
  const transportRef = useRef(transport);
  transportRef.current = transport;

  useEffect(() => {
    if (!boardId) { setState(OFF); return; }
    const connection = connectBoardRealtime({
      boardId,
      canvas: () => canvasRef.current,
      deviceName: typeof navigator === 'undefined' ? '기기' : deviceLabel(navigator.userAgent, navigator.maxTouchPoints),
      onState: setState,
      onRevision: revision => onRevisionRef.current?.(revision),
      onRemoteApplied: () => onRemoteAppliedRef.current?.(),
      ...transportRef.current,
    });
    connectionRef.current = connection;
    // After giving up (an iPad asleep, a network outage), try again when the
    // page comes back or the network returns.
    const revive = () => { if (document.visibilityState !== 'hidden') connection.revive(); };
    window.addEventListener('online', revive);
    document.addEventListener('visibilitychange', revive);
    return () => {
      window.removeEventListener('online', revive);
      document.removeEventListener('visibilitychange', revive);
      connection.close();
      if (connectionRef.current === connection) connectionRef.current = null;
      setState(OFF);
    };
  }, [boardId, canvasRef]);

  const onLocalCursor = useCallback((point: { x: number; y: number } | null) => connectionRef.current?.sendCursor(point), []);
  const notifyLocalChange = useCallback(() => connectionRef.current?.notifyLocalChange(), []);
  const announceSaved = useCallback((revision: number) => connectionRef.current?.announceSaved(revision), []);
  const resync = useCallback(() => connectionRef.current?.resync(), []);

  return {
    status: state.status,
    peers: state.peers,
    peerCursors: state.cursors as PeerCursor[],
    onLocalCursor,
    notifyLocalChange,
    announceSaved,
    resync,
  };
}
