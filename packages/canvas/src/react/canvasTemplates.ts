import type { CanvasColorKey } from '../core/index.ts';
import type { CanvasShape } from './InfiniteCanvas';
import { connectorArrow } from './canvasMindMap.ts';

/**
 * Ready-made shape sets for `InfiniteCanvasHandle.insertShapes`: Miro-style
 * templates, many sticky notes from lines of text, and a table.
 *
 * Pure and DOM-free. Coordinates are relative and the ids are local
 * placeholders: `insertShapes` gives every shape a fresh id, remaps the
 * arrows' `fromId`/`toId` and the table's `groupId`, and centres the set in
 * the view.
 */

export interface CanvasTemplate {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly build: () => CanvasShape[];
}

/** Same size as a note made with `addNote`. */
export const NOTE_SIZE = 180;
const NOTE_GAP = 24;
const FRAME_PAD = 24;
/** Room under a frame's top edge for its first row. */
const FRAME_HEADER = 56;

function frame(id: string, name: string, x: number, y: number, w: number, h: number, color?: CanvasColorKey): CanvasShape {
  return { id, type: 'frame', x, y, w, h, text: name, ...(color ? { color } : {}) };
}

function note(id: string, text: string, x: number, y: number, color: CanvasColorKey = 'yellow', size = NOTE_SIZE): CanvasShape {
  return { id, type: 'note', x, y, w: size, h: size, color, text };
}

function meetingNotes(): CanvasShape[] {
  const width = FRAME_PAD * 2 + NOTE_SIZE * 3 + NOTE_GAP * 2;
  const notesY = FRAME_HEADER + 64;
  return [
    frame('frame', '회의록', 0, 0, width, notesY + NOTE_SIZE + FRAME_PAD),
    { id: 'title', type: 'text', x: FRAME_PAD, y: FRAME_HEADER, w: width - FRAME_PAD * 2, h: 44, text: '회의 제목 · 날짜 · 참석자' },
    note('agenda', '안건', FRAME_PAD, notesY, 'yellow'),
    note('decisions', '결정', FRAME_PAD + NOTE_SIZE + NOTE_GAP, notesY, 'green'),
    note('actions', '할 일', FRAME_PAD + (NOTE_SIZE + NOTE_GAP) * 2, notesY, 'blue'),
  ];
}

function weeklyPlan(): CanvasShape[] {
  const days = ['월', '화', '수', '목', '금', '토', '일'];
  const column = 160;
  const gap = 16;
  const headerH = 48;
  const width = FRAME_PAD * 2 + column * days.length + gap * (days.length - 1);
  const height = FRAME_HEADER + headerH + 12 + column + FRAME_PAD;
  const shapes: CanvasShape[] = [frame('frame', '주간 계획', 0, 0, width, height)];
  days.forEach((day, index) => {
    const x = FRAME_PAD + index * (column + gap);
    shapes.push({ id: `day-${index}`, type: 'rect', x, y: FRAME_HEADER, w: column, h: headerH, color: index >= 5 ? 'pink' : 'grey', text: day });
    shapes.push(note(`plan-${index}`, '', x, FRAME_HEADER + headerH + 12, 'yellow', column));
  });
  return shapes;
}

function kanban(): CanvasShape[] {
  const columnW = NOTE_SIZE + FRAME_PAD * 2 + 80;
  const columnH = FRAME_HEADER + (NOTE_SIZE + NOTE_GAP) * 2 + FRAME_PAD + 40;
  const gap = 40;
  const noteX = (columnW - NOTE_SIZE) / 2;
  return [
    frame('todo', '할 일', 0, 0, columnW, columnH),
    frame('doing', '진행 중', columnW + gap, 0, columnW, columnH),
    frame('done', '완료', (columnW + gap) * 2, 0, columnW, columnH),
    note('todo-1', '예: 자료 조사', noteX, FRAME_HEADER, 'yellow'),
    note('todo-2', '예: 초안 쓰기', noteX, FRAME_HEADER + NOTE_SIZE + NOTE_GAP, 'yellow'),
  ];
}

function swot(): CanvasShape[] {
  const w = 400;
  const h = 320;
  const gap = 24;
  return [
    frame('strengths', '강점 (S)', 0, 0, w, h, 'green'),
    frame('weaknesses', '약점 (W)', w + gap, 0, w, h, 'red'),
    frame('opportunities', '기회 (O)', 0, h + gap, w, h, 'blue'),
    frame('threats', '위협 (T)', w + gap, h + gap, w, h, 'peach'),
  ];
}

function retrospective(): CanvasShape[] {
  const w = 360;
  const h = 480;
  const gap = 32;
  return [
    frame('keep', 'Keep · 계속할 것', 0, 0, w, h, 'green'),
    frame('problem', 'Problem · 문제', w + gap, 0, w, h, 'red'),
    frame('try', 'Try · 시도할 것', (w + gap) * 2, 0, w, h, 'blue'),
  ];
}

function mindMap(): CanvasShape[] {
  const topicW = 200;
  const topicH = 80;
  const child = 140;
  const dx = 320;
  const dy = 130;
  const children: [string, number, number][] = [
    ['idea-1', dx, -dy],
    ['idea-2', dx, dy],
    ['idea-3', -dx, -dy],
    ['idea-4', -dx, dy],
  ];
  const shapes: CanvasShape[] = [
    { id: 'topic', type: 'rect', x: -topicW / 2, y: -topicH / 2, w: topicW, h: topicH, color: 'purple', text: '주제' },
  ];
  children.forEach(([id, cx, cy], index) => {
    shapes.push(note(id, `생각 ${index + 1}`, cx - child / 2, cy - child / 2, 'yellow', child));
    shapes.push(connectorArrow('topic', id, `link-${index + 1}`));
  });
  return shapes;
}

export const CANVAS_TEMPLATES: readonly CanvasTemplate[] = [
  { id: 'meeting', name: '회의록', description: '안건 · 결정 · 할 일 메모가 있는 회의 기록판', build: meetingNotes },
  { id: 'weekly', name: '주간 계획', description: '월요일부터 일요일까지 요일별 칸', build: weeklyPlan },
  { id: 'kanban', name: '칸반', description: '할 일 · 진행 중 · 완료 세 칸', build: kanban },
  { id: 'swot', name: 'SWOT', description: '강점 · 약점 · 기회 · 위협 2×2', build: swot },
  { id: 'kpt', name: '회고 (KPT)', description: 'Keep · Problem · Try 세 칸', build: retrospective },
  { id: 'mindmap', name: '마인드맵', description: '가운데 주제와 생각 네 개', build: mindMap },
];

export const MAX_NOTES_FROM_LINES = 50;
const NOTES_PER_ROW = 5;

/**
 * One sticky note per non-blank line (trimmed), at most 50, in rows of five
 * with a 24px gap.
 */
export function notesFromLines(text: string, color: CanvasColorKey = 'yellow'): CanvasShape[] {
  const lines = text
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0)
    .slice(0, MAX_NOTES_FROM_LINES);
  return lines.map((line, index) => note(
    `line-${index}`,
    line,
    (index % NOTES_PER_ROW) * (NOTE_SIZE + NOTE_GAP),
    Math.floor(index / NOTES_PER_ROW) * (NOTE_SIZE + NOTE_GAP),
    color,
  ));
}

export const TABLE_LIMITS = { minRows: 1, maxRows: 20, minCols: 1, maxCols: 10 } as const;
const CELL_W = 160;
const CELL_H = 48;

function clampCount(value: number, min: number, max: number): number {
  if (Number.isNaN(value)) return min;
  return Math.min(max, Math.max(min, Math.round(value)));
}

/**
 * A table as a grid of text `rect` cells sharing one group, so it moves as a
 * unit and each cell still edits on double click. The first row is a tinted
 * header. Rows are clamped to 1–20 and columns to 1–10.
 */
export function tableShapes(rows: number, cols: number): CanvasShape[] {
  const rowCount = clampCount(rows, TABLE_LIMITS.minRows, TABLE_LIMITS.maxRows);
  const colCount = clampCount(cols, TABLE_LIMITS.minCols, TABLE_LIMITS.maxCols);
  const shapes: CanvasShape[] = [];
  for (let row = 0; row < rowCount; row += 1) {
    for (let col = 0; col < colCount; col += 1) {
      shapes.push({
        id: `cell-${row}-${col}`,
        type: 'rect',
        x: col * CELL_W,
        y: row * CELL_H,
        w: CELL_W,
        h: CELL_H,
        groupId: 'table',
        color: row === 0 ? 'blue' : 'grey',
        text: row === 0 ? `제목 ${col + 1}` : '',
      });
    }
  }
  return shapes;
}
