import React, { useEffect, useState } from 'react';
import {
  MousePointer, Hand, StickyNote, RectangleHorizontal, Circle, Triangle, Diamond, Hexagon, Star,
  Frame, Type, GitCommit, PenTool, Eraser,
  Undo2, Redo2, ClipboardPaste,
  FileCode, GripHorizontal, LayoutTemplate,
} from 'lucide-react';
import { CANVAS_COLORS, type InfiniteCanvasHandle, type CanvasTool, type CanvasColorKey } from 'chois-canvas/react';
import { useToolbarPosition } from './useToolbarPosition';
import { CanvasAttachmentButton } from './CanvasAttachmentButton';
import { CanvasInsertMenu } from './CanvasInsertMenu';
export type GuestCanvasTool = CanvasTool | 'highlighter';
const STICKY_COLORS: CanvasColorKey[] = ['yellow', 'pink', 'purple', 'blue', 'green', 'peach'];

const SELECT_MENU_TOOLS = ['select', 'hand'] as const;
const SELECT_ICON: Record<(typeof SELECT_MENU_TOOLS)[number], typeof MousePointer> = {
  select: MousePointer,
  hand: Hand,
};
const SELECT_LABEL: Record<(typeof SELECT_MENU_TOOLS)[number], string> = {
  select: '선택 / 이동',
  hand: '손 도구',
};
const SELECT_TITLE: Record<(typeof SELECT_MENU_TOOLS)[number], string> = {
  select: '선택 / 이동 (V) · Space 또는 Alt+드래그로 화면 이동',
  hand: '손 도구 / 화면 이동 (H)',
};

// The rail picks *what* to make; the handwriting strip at the top picks *how*
// to write (pen, highlighter, eraser, lasso, colour, width). The rail keeps
// one fixed "필기" entry that returns to the last writing tool, as Miro,
// Whiteboard and Freeform do, plus a separate eraser so it is one tap from
// any tool.
const INK_ENTRY_TOOLS = ['draw', 'highlighter', 'lasso'] as const;
type InkEntryTool = (typeof INK_ENTRY_TOOLS)[number];

const SHAPE_MENU_TOOLS = ['rect', 'ellipse', 'triangle', 'diamond', 'hexagon', 'star'] as const;
const SHAPE_ICON: Record<(typeof SHAPE_MENU_TOOLS)[number], typeof RectangleHorizontal> = {
  rect: RectangleHorizontal,
  ellipse: Circle,
  triangle: Triangle,
  diamond: Diamond,
  hexagon: Hexagon,
  star: Star,
};
const SHAPE_LABEL: Record<(typeof SHAPE_MENU_TOOLS)[number], string> = {
  rect: '사각형',
  ellipse: '원 / 타원',
  triangle: '삼각형',
  diamond: '마름모',
  hexagon: '육각형',
  star: '별',
};


interface Props {
 readonly canvasRef: React.RefObject<InfiniteCanvasHandle | null>;
 readonly activeTool: GuestCanvasTool;
 readonly setActiveTool: (tool: GuestCanvasTool) => void;
 readonly menu: string | null;
 readonly setMenu: (menu: string | null) => void;
 readonly onDiagram: () => void;
}
export function GuestCanvasToolbar({canvasRef, activeTool, setActiveTool, menu, setMenu, onDiagram}: Props) {
 const position = useToolbarPosition(menu);
 const showSelectMenu = menu === 'select';
 const showStickyPalette = menu === 'sticky';
 const showShapesMenu = menu === 'shapes';
 const showInsertMenu = menu === 'insert';
 // Each grouped rail button keeps the icon of the tool last used in its group,
 // even after the active tool moves to another group (e.g. via shortcut).
 const [selectGroupTool, setSelectGroupTool] = useState<(typeof SELECT_MENU_TOOLS)[number]>('select');
 // The 필기 entry keeps a fixed pen icon but returns to the last writing tool.
 const [lastInkTool, setLastInkTool] = useState<InkEntryTool>('draw');
 const [shapeGroupTool, setShapeGroupTool] = useState<(typeof SHAPE_MENU_TOOLS)[number]>('rect');
 useEffect(() => {
   if ((SELECT_MENU_TOOLS as readonly GuestCanvasTool[]).includes(activeTool)) setSelectGroupTool(activeTool as (typeof SELECT_MENU_TOOLS)[number]);
   else if ((INK_ENTRY_TOOLS as readonly GuestCanvasTool[]).includes(activeTool)) setLastInkTool(activeTool as InkEntryTool);
   else if ((SHAPE_MENU_TOOLS as readonly GuestCanvasTool[]).includes(activeTool)) setShapeGroupTool(activeTool as (typeof SHAPE_MENU_TOOLS)[number]);
 }, [activeTool]);
 const selectGroupActive = (SELECT_MENU_TOOLS as readonly GuestCanvasTool[]).includes(activeTool);
 const inkEntryActive = (INK_ENTRY_TOOLS as readonly GuestCanvasTool[]).includes(activeTool);
 const shapeGroupActive = (SHAPE_MENU_TOOLS as readonly GuestCanvasTool[]).includes(activeTool);
 // A grouped rail button activates the group's current tool and toggles its flyout.
 const chooseGroup = (menuId: string, tool: GuestCanvasTool) => {
   setActiveTool(tool);
   setMenu(menu === menuId ? null : menuId);
 };
 const toolButtonClass = (tool: GuestCanvasTool, danger = false) =>
    'gc-tool' + (activeTool === tool ? (danger ? ' is-active-danger' : ' is-active') : '');
 const SelectIcon = SELECT_ICON[selectGroupTool];
 const ShapeIcon = SHAPE_ICON[shapeGroupTool];
 return (
        <div
          data-canvas-tools
          className="gc-toolbar"
          ref={position.ref}
          style={position.style}
          role="toolbar"
          aria-label="캔버스 도구"
          draggable={false}
          onDragStart={event => event.preventDefault()}
        >
          <button type="button" className="gc-tool gc-toolbar-grip" aria-label="캔버스 도구 모음 이동" title="드래그 또는 방향키로 캔버스 도구 모음 이동 · Shift: 크게 이동 · Home: 원래 위치" {...position.gripProps}><GripHorizontal className="gc-icon" /></button>

          {/* 선택 — 손 도구를 함께 묶은 플라이아웃 */}
          <div className="gc-popover-anchor">
            <button
              type="button"
              onClick={() => chooseGroup('select', selectGroupTool)}
              className={`gc-tool${selectGroupActive ? ' is-active' : ''}`}
              title={`선택 (V) — ${SELECT_LABEL[selectGroupTool]} · 눌러 이동 도구 더 보기`}
              aria-label="선택 / 이동"
              aria-haspopup="menu"
              aria-expanded={showSelectMenu}
            >
              <SelectIcon className="gc-icon" />
              <span className="gc-tool-caret" aria-hidden="true" />
            </button>
            {showSelectMenu && (
              <div className="gc-popover gc-flyout">
                <div className="gc-flyout-row">
                  {SELECT_MENU_TOOLS.map(t => {
                    const Icon = SELECT_ICON[t];
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setActiveTool(t)}
                        title={SELECT_TITLE[t]}
                        aria-label={SELECT_LABEL[t]}
                        className={`gc-tool${activeTool === t ? ' is-active' : ''}`}
                      >
                        <Icon className="gc-icon" />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* 메모지 + 색 견본 */}
          <div className="gc-popover-anchor">
            <button
              type="button"
              onClick={() => { setMenu(showStickyPalette ? null : 'sticky'); }}
              className={`gc-tool gc-tool-sticky${showStickyPalette || activeTool === 'note' ? ' is-active-sticky' : ''}`}
              title="스티커 메모지 추가"
              aria-label="메모지"
              aria-haspopup="menu"
              aria-expanded={showStickyPalette}
            >
              <StickyNote className="gc-icon" />
              <span className="gc-tool-caret" aria-hidden="true" />
            </button>
            {showStickyPalette && (
              <div className="gc-popover gc-sticky-palette">
                {STICKY_COLORS.map(key => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setActiveTool('select');
                      canvasRef.current?.addNote(key);
                      setMenu(null);
                    }}
                    style={{ backgroundColor: CANVAS_COLORS[key].bg, borderColor: CANVAS_COLORS[key].border }}
                    className="gc-sticky-swatch"
                    title={`${CANVAS_COLORS[key].label} 메모 추가`}
                  >
                    +
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 텍스트 */}
          <button type="button" onClick={() => setActiveTool('text')} className={toolButtonClass('text')} title="텍스트 (T) — 캔버스를 클릭하면 입력" aria-label="텍스트">
            <Type className="gc-icon" />
          </button>

          {/* 도형 + Mermaid 다이어그램 */}
          <div className="gc-popover-anchor">
            <button
              type="button"
              onClick={() => chooseGroup('shapes', shapeGroupTool)}
              className={`gc-tool${shapeGroupActive ? ' is-active' : ''}`}
              title="도형 — 사각형 (R)·원·삼각형·마름모·육각형·별·Mermaid 다이어그램"
              aria-label="도형"
              aria-haspopup="menu"
              aria-expanded={showShapesMenu}
            >
              <ShapeIcon className="gc-icon" />
              <span className="gc-tool-caret" aria-hidden="true" />
            </button>
            {showShapesMenu && (
              <div className="gc-popover gc-shapes-menu">
                {SHAPE_MENU_TOOLS.map(t => {
                  const Icon = SHAPE_ICON[t];
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => { setActiveTool(t); setMenu(null); }}
                      title={SHAPE_LABEL[t]}
                      aria-label={SHAPE_LABEL[t]}
                      className={`gc-tool${activeTool === t ? ' is-active' : ''}`}
                    >
                      <Icon className="gc-icon" />
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => { onDiagram(); setMenu(null); }}
                  title="Mermaid 다이어그램 만들기"
                  aria-label="Mermaid 다이어그램"
                  className="gc-tool gc-tool-diagram"
                >
                  <FileCode className="gc-icon" />
                </button>
              </div>
            )}
          </div>

          {/* 연결선 */}
          <button type="button" onClick={() => setActiveTool('arrow')} className={toolButtonClass('arrow')} title="연결선 / 화살표 (드래그해서 그리기)" aria-label="연결선">
            <GitCommit className="gc-icon" />
          </button>

          {/* 필기 — 아이콘은 고정, 누르면 마지막에 쓰던 펜·형광펜·올가미로. 색·굵기는 위쪽 막대 */}
          <button
            type="button"
            onClick={() => {
              setMenu(null);
              // Noteful-style: the first tap returns to the last writing tool;
              // tapping again while the pen or highlighter is active opens 펜 도구.
              if (activeTool === 'draw' || activeTool === 'highlighter') canvasRef.current?.togglePenSettings();
              else setActiveTool(lastInkTool);
            }}
            className={`gc-tool${inkEntryActive ? ' is-active' : ''}`}
            title="필기 (P) — 한 번 더 누르면 세부 설정 열기. 색과 두께는 필기 막대에서 변경"
            aria-label="펜"
            aria-pressed={inkEntryActive}
          >
            <PenTool className="gc-icon" />
          </button>

          {/* 지우개 — 어느 도구에서든 한 번에 */}
          <button type="button" onClick={() => { setActiveTool('eraser'); setMenu(null); }} className={toolButtonClass('eraser', true)} title="지우개 (E) — 크기 · 손글씨만 · 획 전체는 위쪽 막대에서" aria-label="지우개">
            <Eraser className="gc-icon" />
          </button>

          {/* 프레임 */}
          <button type="button" onClick={() => setActiveTool('frame')} className={toolButtonClass('frame')} title="프레임 (F) — 드래그해서 그리기" aria-label="프레임">
            <Frame className="gc-icon" />
          </button>

          {/* 넣기 — 템플릿 · 메모지 여러 장 · 표 */}
          <div className="gc-popover-anchor">
            <button
              type="button"
              onClick={() => setMenu(showInsertMenu ? null : 'insert')}
              className={`gc-tool${showInsertMenu ? ' is-active' : ''}`}
              title="넣기 — 템플릿 · 메모지 여러 장 · 표"
              aria-label="넣기"
              aria-haspopup="dialog"
              aria-expanded={showInsertMenu}
            >
              <LayoutTemplate className="gc-icon" />
              <span className="gc-tool-caret" aria-hidden="true" />
            </button>
            {showInsertMenu && (
              <CanvasInsertMenu canvasRef={canvasRef} onInserted={() => { setActiveTool('select'); setMenu(null); }} />
            )}
          </div>

          {/* 올리기 — PDF·이미지 첨부 */}
          <CanvasAttachmentButton canvasRef={canvasRef} />

          {/* 붙여넣기 — iPad에는 Ctrl+V가 없으니 복사한 스크린샷·사진·글을 버튼으로 */}
          <button type="button" onClick={() => { void canvasRef.current?.pasteClipboard(); }} className="gc-tool" title="붙여넣기 — 복사한 스크린샷·사진·글 (Ctrl/⌘+V)" aria-label="붙여넣기">
            <ClipboardPaste className="gc-icon" />
          </button>

          <div className="gc-toolbar-divider" />

          {/* 실행 취소 / 다시 실행 */}
          <button type="button" onClick={() => canvasRef.current?.undo()} className="gc-tool" title="실행 취소 (Ctrl/⌘+Z)" aria-label="실행 취소">
            <Undo2 className="gc-icon" />
          </button>
          <button type="button" onClick={() => canvasRef.current?.redo()} className="gc-tool" title="다시 실행 (Ctrl/⌘+Shift+Z 또는 Ctrl/⌘+Y)" aria-label="다시 실행">
            <Redo2 className="gc-icon" />
          </button>
        </div>

 );
}
