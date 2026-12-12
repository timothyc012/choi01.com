import { useEffect } from 'react';
import type { CanvasShape } from './InfiniteCanvas';
import type { PointerLifecycleOptions } from './canvasPointerLifecycleTypes';
import { centreOf, eraseAlongPath, pointInPolygon, rawBounds } from './canvasGeometry';
import { DOUBLE_CLICK_DRIFT_PX } from './canvasPointerTypes';
import { cloneAsEmptyNode, connectorArrow } from './canvasMindMap';

type PointerFinishOptions = Pick<PointerLifecycleOptions,
  | 'pointers'
  | 'interactionRef'
  | 'cameraRef'
  | 'toPage'
  | 'shapesRef'
  | 'setShapes'
  | 'setEditingId'
  | 'setEraserPos'
  | 'setGuides'
  | 'setAnnouncement'
  | 'applyInteraction'
  | 'selectNow'
  | 'expandToGroups'
  | 'endHistory'
  | 'commit'
  | 'onToolChange'
  | 'createId'
  | 'drawing'
>;

/** Binds pointer completion/cancellation and commits the completed gesture. */
export function useCanvasPointerFinish({
  pointers,
  interactionRef,
  cameraRef,
  toPage,
  shapesRef,
  setShapes,
  setEditingId,
  setEraserPos,
  setGuides,
  setAnnouncement,
  applyInteraction,
  selectNow,
  expandToGroups,
  endHistory,
  commit,
  onToolChange,
  createId,
  drawing,
}: PointerFinishOptions): void {
  const uid = createId;
  useEffect(() => {
    const finish = (e: PointerEvent) => {
      // Ignore releases from rejected palms and fingers superseded by a pen.
      if (!pointers.current.delete(e.pointerId)) return;
      // Release pointer capture so the element doesn't keep exclusive capture.
      try { (e.target as HTMLElement)?.releasePointerCapture?.(e.pointerId); } catch { /* noop */ }
      const interaction = interactionRef.current;
      if (interaction.kind === 'none') return;

      // Lifting one finger of a pinch shouldn't resume a drag with the other.
      if (interaction.kind === 'pinch') {
        if (pointers.current.size < 2) applyInteraction({ kind: 'none' });
        return;
      }

      setGuides([]);

      if (interaction.kind === 'lasso') {
        if (e.type === 'pointerup') {
          const release = toPage(e.clientX, e.clientY);
          const last = interaction.points[interaction.points.length - 1];
          const points = last && Math.hypot(release.x - last.x, release.y - last.y) > 1e-9
            ? [...interaction.points, release]
            : interaction.points;
          const enclosed = points.length >= 3
            ? shapesRef.current.filter(shape => !shape.locked && pointInPolygon(centreOf(shape), points)).map(shape => shape.id)
            : [];
          const base = interaction.additive ? interaction.baseSelection : [];
          selectNow(expandToGroups(new Set([...base, ...enclosed])));
          setAnnouncement(enclosed.length > 0 ? `${enclosed.length}개 올가미 선택됨` : '올가미 안에 선택할 항목이 없습니다');
        }
        applyInteraction({ kind: 'none' });
        return;
      }

      if (interaction.kind === 'erasing') {
        if (e.type === 'pointerup') {
          const release = toPage(e.clientX, e.clientY);
          setShapes(prev => eraseAlongPath(
            prev,
            { x: interaction.lastX, y: interaction.lastY },
            release,
            interaction.radius,
            cameraRef.current.z,
            interaction,
          ));
        }
        setEraserPos(null);
        endHistory();
        applyInteraction({ kind: 'none' });
        return;
      }

      if (interaction.kind === 'connect') {
        const all = shapesRef.current;
        const source = all.find(s => s.id === interaction.fromId);
        applyInteraction({ kind: 'none' });
        if (!source) return;

        const dropped = { x: interaction.toX, y: interaction.toY };
        const sc = centreOf(source);
        // A tap on the dot without a drag shouldn't silently do nothing.
        if (!interaction.hoverId && Math.hypot(dropped.x - sc.x, dropped.y - sc.y) < 30) return;

        const additions: CanvasShape[] = [];
        let targetId = interaction.hoverId;
        let createdNode: CanvasShape | null = null;

        if (!targetId) {
          // Dropped on empty canvas: clone the source — same kind, same
          // colour — and connect to it, Miro's quick-create.
          // Same builder as mind-map branching (canvasMindMap.ts).
          const created = cloneAsEmptyNode(
            source,
            { x: dropped.x - Math.abs(source.w) / 2, y: dropped.y - Math.abs(source.h) / 2 },
            uid(),
          );
          additions.push(created);
          createdNode = created;
          targetId = created.id;
        }

        const arrow = connectorArrow(source.id, targetId, uid());
        additions.push(arrow);
        commit(prev => [...prev, ...additions]);

        if (createdNode) {
          // Quick-create: the new node owns the selection and goes straight
          // into text editing; images have no editor, so the arrow takes it.
          selectNow(new Set([createdNode.id]));
          const raf = typeof requestAnimationFrame === 'function' ? requestAnimationFrame : (fn: () => void) => { fn(); };
          raf(() => setEditingId(createdNode.type === 'image' ? null : createdNode.id));
          setAnnouncement('개체 생성 및 연결됨');
        } else {
          selectNow(new Set([arrow.id]));
          // Drop straight into the relation label so it can be named right away.
          // Controlled/Yjs hosts publish the new shapes on the next render. Delay
          // the editor request until that render has a real arrow to anchor to;
          // otherwise the transient `editingId` can be cleared before the label
          // editor mounts and the newly-created connector looks non-editable.
          if (typeof requestAnimationFrame === 'function') requestAnimationFrame(() => setEditingId(arrow.id));
          else setEditingId(arrow.id);
          setAnnouncement('연결 생성됨');
        }
        return;
      }

      if (interaction.kind === 'bend') {
        endHistory();
        applyInteraction({ kind: 'none' });
        return;
      }

      if (interaction.kind === 'drawing') {
        drawing.finish(e);
        return;
      }

      if (interaction.kind === 'creating') {
        setShapes(prev => {
          const next = prev.map(s => {
            if (s.id !== interaction.id) return s;
            // A click without a drag would leave a zero-size shape behind.
            const sized = Math.abs(s.w) < 4 && Math.abs(s.h) < 4
              ? {
                ...s,
                w: s.type === 'arrow' ? 200 : s.type === 'frame' ? 480 : 180,
                h: s.type === 'arrow' ? 0 : s.type === 'frame' ? 320 : 120,
              }
              : s;
            // A drag that ran up-left leaves negative extents, which every box
            // shape would then render inside-out.
            if (sized.type === 'arrow') return sized;
            const b = rawBounds(sized);
            return { ...sized, x: b.minX, y: b.minY, w: b.maxX - b.minX, h: b.maxY - b.minY };
          });
          // Only a newly dragged rectangle can become a handwriting backdrop.
          // Keep loaded documents, click-to-place boxes and note children intact.
          const index = next.findIndex(s => s.id === interaction.id);
          const box = next[index];
          if (box?.type === 'rect' && (Math.abs(prev[index].w) >= 4 || Math.abs(prev[index].h) >= 4)) {
            const behind = next.findIndex(s => {
              if (s.type !== 'draw' || s.parentId) return false;
              const ink = rawBounds(s);
              return ink.minX >= box.x && ink.maxX <= box.x + box.w
                && ink.minY >= box.y && ink.maxY <= box.y + box.h;
            });
            if (behind >= 0 && behind < index) {
              next.splice(index, 1);
              next.splice(behind, 0, box);
            }
          }
          return next;
        });
        endHistory();
        selectNow(new Set([interaction.id]));
        onToolChange('select');
        applyInteraction({ kind: 'none' });
        return;
      }

      if (interaction.kind === 'move' || interaction.kind === 'resize' || interaction.kind === 'rotate' || interaction.kind === 'rotate-selection' || interaction.kind === 'orthogonal-segment' || interaction.kind === 'arrow-endpoint') {
        endHistory();
      }
      // Deferred double-click decision: the second press of a quick pair
      // started a normal move gesture so grab-and-drag keeps repositioning
      // the node; opening the editor happens only when that press released
      // where it started.
      if (interaction.kind === 'move' && interaction.editOnReleaseId && e.type === 'pointerup') {
        const release = toPage(e.clientX, e.clientY);
        const driftPx = Math.hypot(release.x - interaction.startX, release.y - interaction.startY) * cameraRef.current.z;
        if (driftPx <= DOUBLE_CLICK_DRIFT_PX) setEditingId(interaction.editOnReleaseId);
      }
      applyInteraction({ kind: 'none' });
    };

    window.addEventListener('pointerup', finish);
    window.addEventListener('pointercancel', finish);
    return () => {
      window.removeEventListener('pointerup', finish);
      window.removeEventListener('pointercancel', finish);
    };
  }, [
    applyInteraction, cameraRef, createId, drawing, endHistory,
    interactionRef, onToolChange,
    pointers, selectNow, expandToGroups, setAnnouncement, setEditingId, setGuides, setEraserPos,
    setShapes, shapesRef, toPage, commit,
  ]);
}
