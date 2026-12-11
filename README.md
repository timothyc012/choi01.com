# choi01.com

Choi01 Lab — public project hub plus a guest canvas memo board.

## Structure

| Path | What it is |
| --- | --- |
| `index.html`, `styles.css`, `script.js` | Static hub homepage (design system in `DESIGN.md`) |
| `canvas/index.html` + `src/` | Guest canvas memo board (React island at `/canvas/`) |
| `packages/canvas/` | Vendored copy of [`chois-canvas`](https://github.com/timothyc012/chois-canvas) |
| `public/mohemeokji/` + `public/offers/` | Weekly supermarket offers, recipe pages, and shopping checklist |
| `public/zebra/` | Zebra-style German syllable reading practice for kids (words + games, TTS in browser) |

`public/zebra/audio/*.mp3`는 `scripts/gen-zebra-audio.mjs`로 생성한 사전 녹음 파일입니다. 기본 엔진은 무료 Edge 신경망 목소리(de-DE-KatjaNeural)이고, 로컬 Piper(`tools/`, git 미포함)도 `--engine=piper`로 쓸 수 있습니다. `words.js` 수정 후 `node scripts/gen-zebra-audio.mjs --stale --jobs=12`를 돌리면 바뀐 항목의 오디오만 다시 만들어집니다.

## Canvas

The canvas at `/canvas/` stays **ephemeral** for logged-out guests: no server
persistence or localStorage, with **파일로 저장** and **파일 열기** for manual
backup. When Cloudflare Access is configured, only the exact Google emails in
the Access policy and server-side allowlist can log in. Their canvas is stored
in D1, restored after login, saved after a short edit debounce, and protected
against silent overwrite from another device. See [the deployment guide](docs/canvas-access.md).

All imported and server-stored snapshots are validated through
`parseCanvasSnapshot`, the package's required boundary for external snapshots.

The **올리기** tool in the rail attaches PDF pages and PNG/JPEG/WebP images as
canvas cards (≤25 MB, ≤30 PDF pages, rasterized to bounded `data:` PNGs that
the snapshot round-trip carries — see `src/canvasAttachments.ts`).

## Vendored chois-canvas

`packages/canvas` is a snapshot of the private `timothyc012/chois-canvas`
repository, pinned at upstream commit `9b1773e` (2026-09-10, "feat(canvas):
add canvas lasso scenes export and grid support").

Per the upstream integration policy:

- Do **not** edit the vendored copy. Make changes upstream, verify there,
  then re-copy (excluding `.git/` and `node_modules/`).
- The prebuilt `dist/` ships with the package, so consumers need no build step.

## Develop

```bash
npm install
npm run dev        # serves / (home) and /canvas/
npm run build      # emits dist/ for both pages
npm run typecheck
```

The hosted editor’s `public/oxide-editor/classic-geometry.js` is generated from
the vendored canvas source. `npm run dev`, `npm test`, and `npm run build`
regenerate it automatically; run `npm run build:oxide-geometry` when serving
the public directory directly. The generated file is ignored by Git.

For the Cloudflare Functions/D1 local path, copy `.dev.vars.example` to
`.dev.vars` and use `wrangler pages dev`; normal `npm run dev` remains guest
mode by design.
