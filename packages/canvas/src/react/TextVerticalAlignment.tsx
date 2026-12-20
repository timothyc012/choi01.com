import React from 'react';
import { AlignStartHorizontal, AlignCenterHorizontal, AlignEndHorizontal } from 'lucide-react';
import type { CanvasShape } from './InfiniteCanvas';

const positions = [
  ['top', AlignStartHorizontal, '위쪽 정렬'],
  ['middle', AlignCenterHorizontal, '세로 가운데 정렬'],
  ['bottom', AlignEndHorizontal, '아래쪽 정렬'],
] as const;

export function TextVerticalAlignment({ shape, patchSelected, btn, compact = false }: {
  shape: CanvasShape;
  patchSelected: (patch: Partial<CanvasShape>) => void;
  btn: string;
  compact?: boolean;
}) {
  if (shape.type !== 'text') return null;
  return (
    <div role="group" aria-label="세로 정렬" className="flex items-center pointer-events-auto">
      {positions.map(([value, Icon, label]) => {
        const active = (shape.verticalAlign ?? 'top') === value;
        return (
          <button key={value} type="button" title={label} aria-label={label} aria-pressed={active}
            onClick={() => patchSelected({ verticalAlign: value })}
            className={`flex items-center justify-center rounded-lg ${compact ? 'w-8 h-8' : 'w-10 h-10'} ${active ? 'bg-blue-600 text-white' : btn}`}>
            <Icon className="w-4 h-4" />
          </button>
        );
      })}
    </div>
  );
}
