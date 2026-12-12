# Chois Canvas

Reusable canvas document primitives and a React editor surface.

The package exposes the core document model, immutable commands, snapshot serialization, runtime boundary parsing, provider-neutral contracts, and a self-contained React editor surface. Concrete persistence, collaboration, and upload infrastructure stays outside the package so consuming applications can provide their own services.

## Install

Install the repository directly from GitHub:

```bash
npm install github:timothyc012/chois-canvas
```

For local development between sibling projects:

```bash
npm install ../chois-canvas
```

## Build

```bash
npm install
npm test
npm run build
```

The generated `dist/` directory is the portable package artifact. The source package does not depend on a host application's services, authentication, database, or collaboration provider. The prebuilt React entry installs its scoped stylesheet on first browser import, while `chois-canvas/style.css` remains available for CSP-controlled or CSS-bundler consumers that prefer an explicit stylesheet. The React entry requires React, React DOM, and `lucide-react` as peer dependencies; those remain external so their licenses and versions stay visible to the consuming application.

## Public contract

- `CanvasShape` is a discriminated union.
- `CanvasSnapshot` is versioned as `canvas-v1`.
- External snapshots must enter through `parseCanvasSnapshot`.
- Commands return a new document and never mutate the input document.
- Storage writes carry an optional expected revision so adapters can report conflicts instead of silently overwriting another user's work.
- Collaboration transports expose updates, presence, status, and close semantics without naming a realtime vendor.

The React editor is available as an additive subpath export and keeps the existing interaction contract while the host application migrates its board shell and collaboration wiring:

```tsx
import { InfiniteCanvas } from 'chois-canvas/react';
```

### Editing and navigation

- Shapes carry an optional `locked` flag. Locked shapes stay selectable but cannot be moved, resized, edited, or deleted; `applyCanvasCommand` ignores them in `moveShapes`/`deleteShapes`, and `setShapesLocked` toggles the flag.
- `Cmd/Ctrl+F` opens a find bar that searches shape text in reading order; `Enter`/`Shift+Enter` cycles matches and centres the camera on each hit, `Esc` closes it. `Tab`/`Shift+Tab` walks shapes in the same reading order, and `Alt+1`/`Alt+2`/`Alt+3` fit all shapes, the selection, and the maximum zoom; `[`/`]` step smart zoom.
- A minimap (`data-canvas-minimap`) renders in the bottom-right corner; click or drag to re-centre the camera, and the `미니맵` toggle button (or the `showMinimap` prop) turns it off.
- A floating toolbar (`data-canvas-floating-bar`) appears above the current selection with colour, text style, list, and selection actions; it stays screen-sized, clamps inside the viewport, and hides during drags and text editing.
- Shapes can carry Miro-style metadata: an optional `link` (HTTP(S) only, ≤ 2048 chars), up to 10 `tags` (≤ 30 chars each), a `votes` count (0–999), and up to 100 `comments` (≤ 1000 chars each). With one unlocked shape selected that is not ink or an arrow, the floating bar's 링크/태그/투표/댓글 buttons open small dialogs to edit it (Enter submits, but not while a Korean syllable is still composing; `Esc` closes). Each edit is one undo step. Small badges (link icon, vote count, comment count, up to three tag chips plus `+n`) render at the shape's top-right corner. New comments take their author from the optional `currentUserName` prop on `InfiniteCanvas`; the author is a display name, not a verified identity. `Cmd/Ctrl+F` also matches tags and comment text. On parse, an invalid link or vote count drops that field and an invalid tag or comment drops that entry; the shape itself always survives.
- Hovering or selecting a shape with the select tool shows blue edge dots (`data-canvas-connect-dot`) at the four edge midpoints. Dragging a dot previews a connector; dropping on a shape binds a `fromId`/`toId` orthogonal arrow, and dropping on empty space clones the source shape, links it, and opens its text editor. `Esc` cancels the drag; locked shapes may start or receive connections without being modified.
- Mind map: with one unlocked node selected (note, card, text, rect, ellipse or another outlined shape), the floating bar offers 하위 가지 추가 and 같은 단계 추가, and `Alt+→`/`Alt+↓` do the same while not editing text (otherwise they nudge, like the other Alt+arrows). A child is an empty copy of the node placed to the right and bound with an orthogonal `fromId`/`toId` arrow; a sibling copies the selected node and joins its parent, or sits below a root with no arrow. New nodes slide down past anything already there. The new node is selected and its editor opens, all in one undo step. `InfiniteCanvasHandle.addMindMapChild()` and `addMindMapSibling()` expose the same to hosts.
- Quick insert: `InfiniteCanvasHandle.insertShapes(shapes)` adds a prepared set centred in the view, with fresh ids, arrows and groups remapped inside the set, invalid shapes skipped, one undo step, the new shapes selected, and the camera zoomed out only if the set does not fit; it returns the new ids. The pure helpers that build such sets are exported from `chois-canvas/react`: `CANVAS_TEMPLATES` (회의록, 주간 계획, 칸반, SWOT, 회고 (KPT), 마인드맵; each `{ id, name, description, build() }`), `notesFromLines(text, color)` (one note per non-blank line, at most 50, five per row) and `tableShapes(rows, cols)` (a grouped grid of text cells with a tinted header row, clamped to 20×10). Paste and duplicate share the same id-remapping code (`canvasShapeClone.ts`).
- Live sync between devices: a host relays per-shape changes. `diffCanvasShapes(previous, next)` returns `{ upserts, removes }` (unchanged objects are skipped by identity, then by JSON), and `applyCanvasChanges(shapes, changes)` applies them (replace in place, append new, a remove wins). On the receiving side, `InfiniteCanvasHandle.applyRemoteChanges(changes)` validates each upsert and applies the set with no undo step and no `onDirty`, so the host neither echoes nor re-saves it. It also applies the same changes to the undo/redo history and to a gesture in progress, so a local undo never reverts another device's edit. Removing a shape also removes the connectors bound to it and its children, and upserts equal to what is already there are ignored. Camera, tool and selection stay (removed shapes leave the selection). The shape whose text is open in the editor keeps the local text: its change is returned in `skipped`, and invalid upserts in `rejected`. Known limits: two devices editing the same shape at once can end up with different versions until the next load, paint-order changes are not part of a change set, and a drag in progress may overwrite a remote edit of the dragged shape. `getSnapshot().shapes` is the live array; diff against it, but never mutate it.
- Frames draw their name in a screen-sized label above the top-left edge (`data-canvas-frame-label`); double-clicking the label renames the frame.
- Pen, highlighter, eraser and lasso share one handwriting strip (`data-canvas-pen-palette`): ink tools show colours, widths and a gear for smoothing/object snap; the eraser shows its size, "손글씨만" (ink only, default on — notes, shapes and images are left alone) and "획 전체" (remove a touched stroke whole). Pen and highlighter each remember their colour, wheel colour and width in `localStorage`; `onDrawStrokeWidthChange` reports the active width to the host.
- The strip's gear opens a Noteful-style 펜 도구 dialog (a live stroke preview, 펜 종류 — 필압 펜/매끈한 펜/형광펜, 두께 dots, and the 멈추면 도형/개체 정렬 toggles). `Esc` closes it and returns focus to the gear; `InfiniteCanvasHandle.togglePenSettings()` opens it (switching a non-ink tool to `draw` first) or closes it.
- Fast pen input (experimental): the `fastPenInput` preference/prop, the "빠른 필기 (실험)" toggle, requests the live-stroke canvas with `desynchronized: true` and draws a predicted-point tail (≤ 4 points, none farther than 24 screen px from the pen) on the overlay only. It is remembered in `localStorage` and off by default; the predicted points are never stored on the committed stroke.
- The strip can be dragged by its grip (double tap or Home returns it; the spot is remembered per device) and turned vertical with its rotate button.
- Draw and hold: when the pen rests ~0.55 s at the end of a stroke, the stroke is redrawn as the line, circle, ellipse, triangle or rectangle it resembles (`canvasShapeRecognition.ts`). The result stays ink. It is on by default and toggled with "멈추면 도형" under the strip's gear.
- Raw pen ink drawn with a pressure-sensitive pen stores `pressures` (one 0–1 value per point) on the draw shape and renders width from it. Mouse, touch, highlighter and smoothed ink stay even-width. A pressure list that does not match the points is dropped on parse; the stroke is kept.
- `InfiniteCanvasHandle.isInteracting()` is true while a stroke, erase or drag is in flight or finished ink has not reached the document yet; hosts use it to defer autosave.
- `InfiniteCanvasHandle.listFrames()` returns `{ id, name }` for every frame in document order, and `focusShape(id)` fits the camera on a shape with zoom capped at 100%, so a host can build a frame navigation list.
- Frame presentation: `InfiniteCanvasHandle.startPresentation(frameId?)` turns document-order frames (the `listFrames()` order) into a read-only slideshow. Step with the control bar, a one-finger horizontal swipe, →/Space/PageDown, ←/PageUp/Shift+Space and Home/End; Esc or 끝내기 ends it. Each slide fits above the control bar at an uncapped zoom and refits when the viewport resizes; frames added or deleted during the show are followed, and the show ends when none are left. `stopPresentation()` restores the camera from before the start, `isPresenting()` reports state, and the `onPresentationChange(active)` prop lets the host hide its chrome and enter fullscreen. Browsers keep Esc for leaving fullscreen, so a host that enters fullscreen should call `stopPresentation()` on `fullscreenchange`.

### Zero1 file conversion

`zero1ToChois` converts a Zero1 Office `.pdfcanvas.json` file (version 6) into a `canvas-v1` snapshot — pass `{ sheet: id }` to pick a specific sheet; unrepresentable items land in `dropped`. `choisToZero1` exports a document back to the Zero1 format with fresh UUIDs. Both are exported from `chois-canvas` core.

```ts
import { choisToZero1, zero1ToChois } from 'chois-canvas';
const { snapshot, dropped } = zero1ToChois(fileJson);
```

Storage, collaboration, and asset adapters must remain provider-neutral contracts; they must not leak an application's service client into the core package.

## Integration policy

Applications should pin a tested commit or release. Make changes and verify them in this repository first, then update the consuming application's Git dependency or submodule reference. Avoid editing vendored copies inside consuming applications.
