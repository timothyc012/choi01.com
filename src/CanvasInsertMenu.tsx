import React, { useId, useState } from 'react';
import {
  CANVAS_COLORS,
  CANVAS_TEMPLATES,
  MAX_NOTES_FROM_LINES,
  TABLE_LIMITS,
  notesFromLines,
  tableShapes,
  type CanvasColorKey,
  type InfiniteCanvasHandle,
} from 'chois-canvas/react';

const NOTE_COLORS: CanvasColorKey[] = ['yellow', 'pink', 'purple', 'blue', 'green', 'peach'];

interface Props {
  readonly canvasRef: React.RefObject<InfiniteCanvasHandle | null>;
  /** Called after something was inserted, so the toolbar can close the panel. */
  readonly onInserted: () => void;
}

function clampInput(value: string, min: number, max: number): number {
  const parsed = Number.parseInt(value, 10);
  if (!Number.isFinite(parsed)) return min;
  return Math.min(max, Math.max(min, parsed));
}

/**
 * The 넣기 panel: Miro-style templates, many sticky notes from lines of text,
 * and a table. Everything goes through `insertShapes`, so each insert lands
 * centred in the view as one undo step.
 */
export function CanvasInsertMenu({ canvasRef, onInserted }: Props) {
  const id = useId();
  const [lines, setLines] = useState('');
  const [noteColor, setNoteColor] = useState<CanvasColorKey>('yellow');
  const [rows, setRows] = useState('4');
  const [cols, setCols] = useState('3');

  const noteCount = Math.min(MAX_NOTES_FROM_LINES, lines.split(/\r?\n/).filter(line => line.trim()).length);
  const rowCount = clampInput(rows, TABLE_LIMITS.minRows, TABLE_LIMITS.maxRows);
  const colCount = clampInput(cols, TABLE_LIMITS.minCols, TABLE_LIMITS.maxCols);

  const insert = (shapes: unknown[], announcement: string) => {
    const ids = canvasRef.current?.insertShapes(shapes, { announcement }) ?? [];
    if (ids.length > 0) onInserted();
  };

  return (
    <div className="gc-popover gc-insert-menu" role="dialog" aria-label="넣기">
      <section aria-labelledby={`${id}-templates`}>
        <h3 id={`${id}-templates`} className="gc-insert-heading">템플릿</h3>
        <div className="gc-insert-templates">
          {CANVAS_TEMPLATES.map(template => (
            <button
              key={template.id}
              type="button"
              className="gc-insert-template"
              onClick={() => insert(template.build(), `${template.name} 템플릿 추가됨`)}
            >
              <span className="gc-insert-template-name">{template.name}</span>
              <span className="gc-insert-template-desc">{template.description}</span>
            </button>
          ))}
        </div>
      </section>

      <section aria-labelledby={`${id}-notes`}>
        <h3 id={`${id}-notes`} className="gc-insert-heading">메모지 여러 장</h3>
        <label className="gc-insert-label" htmlFor={`${id}-lines`}>한 줄에 메모지 한 장 (최대 {MAX_NOTES_FROM_LINES}장)</label>
        <textarea
          id={`${id}-lines`}
          className="gc-insert-textarea"
          rows={4}
          maxLength={5000}
          value={lines}
          placeholder={'아이디어 하나\n아이디어 둘\n아이디어 셋'}
          onChange={event => setLines(event.target.value)}
        />
        <div className="gc-insert-row">
          <div className="gc-insert-swatches" role="radiogroup" aria-label="메모지 색">
            {NOTE_COLORS.map(key => (
              <button
                key={key}
                type="button"
                role="radio"
                aria-checked={noteColor === key}
                aria-label={CANVAS_COLORS[key].label}
                title={CANVAS_COLORS[key].label}
                className={`gc-insert-swatch${noteColor === key ? ' is-selected' : ''}`}
                style={{ backgroundColor: CANVAS_COLORS[key].bg, borderColor: CANVAS_COLORS[key].border }}
                onClick={() => setNoteColor(key)}
              />
            ))}
          </div>
          <button
            type="button"
            className="gc-button gc-button-primary"
            disabled={noteCount === 0}
            onClick={() => {
              insert(notesFromLines(lines, noteColor), `메모지 ${noteCount}장 추가됨`);
              setLines('');
            }}
          >
            {noteCount > 0 ? `${noteCount}장 넣기` : '넣기'}
          </button>
        </div>
      </section>

      <section aria-labelledby={`${id}-table`}>
        <h3 id={`${id}-table`} className="gc-insert-heading">표</h3>
        <div className="gc-insert-row">
          <label className="gc-insert-number">
            <span>행</span>
            <input
              type="number"
              inputMode="numeric"
              min={TABLE_LIMITS.minRows}
              max={TABLE_LIMITS.maxRows}
              value={rows}
              onChange={event => setRows(event.target.value)}
              onBlur={() => setRows(String(rowCount))}
            />
          </label>
          <span aria-hidden="true">×</span>
          <label className="gc-insert-number">
            <span>열</span>
            <input
              type="number"
              inputMode="numeric"
              min={TABLE_LIMITS.minCols}
              max={TABLE_LIMITS.maxCols}
              value={cols}
              onChange={event => setCols(event.target.value)}
              onBlur={() => setCols(String(colCount))}
            />
          </label>
          <button
            type="button"
            className="gc-button gc-button-primary"
            onClick={() => insert(tableShapes(rowCount, colCount), `${rowCount}×${colCount} 표 추가됨`)}
          >
            표 넣기
          </button>
        </div>
      </section>
    </div>
  );
}
