import { jsxs as j, Fragment as Et, jsx as z } from "react/jsx-runtime";
import ut, { useRef as ct, useState as dt, useLayoutEffect as ne, useEffect as It, useMemo as Zt, useCallback as bt, useImperativeHandle as Ni, forwardRef as Pi } from "react";
import { j as xo, k as mn, q as ar, a as mt, v as Ei, d as Vt, s as Li, b as cr, h as Ti, n as Di, e as ue, p as Fi, C as Wi, S as Oi, m as _i, o as Ai } from "./navigation-CJfchp2F.js";
import { Minus as Bi, Plus as Hi, ChevronDown as Ki, AlignLeft as mo, AlignCenter as po, AlignRight as vo, List as ji, ListOrdered as Ui, Bold as Ri, Italic as Gi, Underline as Vi, Group as go, Ungroup as qi, Clipboard as Zi, Copy as Gn, Lock as yo, Trash2 as wo, ChevronsUp as Qi, ArrowUp as bo, ArrowDown as ko, ChevronsDown as Ji, ClipboardPaste as ta, RotateCcw as ea, RotateCw as na, Undo2 as ra, Settings2 as oa, LockOpen as Xr, MoreHorizontal as Ir, ScanText as ia, MousePointer2 as aa } from "lucide-react";
const ca = '.invoicex-canvas{position:relative;width:100%;height:100%;min-height:240px;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;outline:none;--canvas-slate-50: #f8fafc;--canvas-slate-100: #f1f5f9;--canvas-slate-200: #e2e8f0;--canvas-slate-300: #cbd5e1;--canvas-slate-400: #94a3b8;--canvas-slate-500: #64748b;--canvas-slate-600: #475569;--canvas-slate-700: #334155;--canvas-slate-800: #1e293b;--canvas-slate-900: #0f172a;--canvas-slate-950: #020617;--canvas-blue-50: #eff6ff;--canvas-blue-500: #3b82f6;--canvas-blue-600: #2563eb;--canvas-white: #fff;--canvas-slate-900-95: rgba(15,23,42,.95);--canvas-slate-900-90: rgba(15,23,42,.9);--canvas-slate-950-60: rgba(2,6,23,.6);--canvas-slate-950-70: rgba(2,6,23,.7);--canvas-white-95: rgba(255,255,255,.95);--canvas-white-90: rgba(255,255,255,.9);--canvas-white-10: rgba(255,255,255,.1);--canvas-blue-600-60: rgba(37,99,235,.6);--canvas-rose-500: #f43f5e;--canvas-rose-500-10: rgba(244,63,94,.1);--canvas-grid-dark: rgba(148,163,184,.16);--canvas-grid-light: rgba(100,116,139,.18);--canvas-shadow-sm: 0 1px 2px rgba(15,23,42,.12);--canvas-shadow-md: 0 4px 6px -1px rgba(15,23,42,.15);--canvas-shadow-lg: 0 10px 15px -3px rgba(15,23,42,.2);--canvas-shadow-xl: 0 20px 25px -5px rgba(15,23,42,.2), 0 8px 10px -6px rgba(15,23,42,.1)}.invoicex-canvas,.invoicex-canvas *,.invoicex-canvas *:before,.invoicex-canvas *:after{box-sizing:border-box}.invoicex-canvas *{-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}.invoicex-canvas input,.invoicex-canvas textarea,.invoicex-canvas [contenteditable=true],.invoicex-canvas [contenteditable=true] *{-webkit-user-select:text;user-select:text}.invoicex-canvas a{-webkit-touch-callout:initial}.invoicex-canvas .absolute{position:absolute}.invoicex-canvas .relative{position:relative}.invoicex-canvas .inset-0{top:0;right:0;bottom:0;left:0}.invoicex-canvas .top-0{top:0}.invoicex-canvas .top-4{top:1rem}.invoicex-canvas .left-0{left:0}.invoicex-canvas .left-1\\/2{left:50%}.invoicex-canvas .right-0{right:0}.invoicex-canvas .right-4{right:1rem}.invoicex-canvas .bottom-0{bottom:0}.invoicex-canvas .bottom-4{bottom:1rem}.invoicex-canvas .right-safe-4{right:max(1rem,env(safe-area-inset-right))}.invoicex-canvas .bottom-safe-4{bottom:max(1rem,env(safe-area-inset-bottom))}.invoicex-canvas .w-full{width:100%}.invoicex-canvas .h-full{height:100%}.invoicex-canvas .w-px{width:1px}.invoicex-canvas .h-px{height:1px}.invoicex-canvas .w-5{width:1.25rem}.invoicex-canvas .h-5{height:1.25rem}.invoicex-canvas .w-6{width:1.5rem}.invoicex-canvas .w-7{width:1.75rem}.invoicex-canvas .min-h-11{min-height:2.75rem}.invoicex-canvas .w-24{width:6rem}.invoicex-canvas .flex{display:flex}.invoicex-canvas .inline-flex{display:inline-flex}.invoicex-canvas .flex-1{flex:1 1 0%}.invoicex-canvas .flex-col{flex-direction:column}.invoicex-canvas .flex-wrap{flex-wrap:wrap}.invoicex-canvas .items-center{align-items:center}.invoicex-canvas .justify-center{justify-content:center}.invoicex-canvas .gap-0\\.5{gap:.125rem}.invoicex-canvas .gap-1{gap:.25rem}.invoicex-canvas .gap-1\\.5{gap:.375rem}.invoicex-canvas .gap-2{gap:.5rem}.invoicex-canvas .block{display:block}.invoicex-canvas .hidden{display:none}.invoicex-canvas .p-1{padding:.25rem}.invoicex-canvas .p-0\\.5{padding:.125rem}.invoicex-canvas .p-2{padding:.5rem}.invoicex-canvas .p-3{padding:.75rem}.invoicex-canvas .p-4{padding:1rem}.invoicex-canvas .px-1{padding-left:.25rem;padding-right:.25rem}.invoicex-canvas .px-1\\.5{padding-left:.375rem;padding-right:.375rem}.invoicex-canvas .px-2{padding-left:.5rem;padding-right:.5rem}.invoicex-canvas .px-3{padding-left:.75rem;padding-right:.75rem}.invoicex-canvas .px-3\\.5{padding-left:.875rem;padding-right:.875rem}.invoicex-canvas .py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.invoicex-canvas .py-1{padding-top:.25rem;padding-bottom:.25rem}.invoicex-canvas .py-2{padding-top:.5rem;padding-bottom:.5rem}.invoicex-canvas .pt-1\\.5{padding-top:.375rem}.invoicex-canvas .pt-2{padding-top:.5rem}.invoicex-canvas .pl-2{padding-left:.5rem}.invoicex-canvas .pr-2{padding-right:.5rem}.invoicex-canvas .pr-7{padding-right:1.75rem}.invoicex-canvas .mt-1{margin-top:.25rem}.invoicex-canvas .mb-2{margin-bottom:.5rem}.invoicex-canvas .mr-1{margin-right:.25rem}.invoicex-canvas .right-1\\.5{right:.375rem}.invoicex-canvas .top-10{top:2.5rem}.invoicex-canvas .overflow-hidden{overflow:hidden}.invoicex-canvas .overflow-visible{overflow:visible}.invoicex-canvas .overflow-x-auto{overflow-x:auto}.invoicex-canvas .whitespace-nowrap{white-space:nowrap}.invoicex-canvas .whitespace-pre-wrap{white-space:pre-wrap}.invoicex-canvas .break-words{overflow-wrap:break-word}.invoicex-canvas .touch-none{touch-action:none}.invoicex-canvas .select-none{user-select:none;-webkit-user-select:none}.invoicex-canvas .pointer-events-none{pointer-events:none}.invoicex-canvas .cursor-pointer{cursor:pointer}.invoicex-canvas .origin-top-left{transform-origin:top left}.invoicex-canvas .-translate-x-1\\/2{transform:translate(-50%)}.invoicex-canvas .object-contain{object-fit:contain}.invoicex-canvas .outline-none{outline:none}.invoicex-canvas .opacity-0{opacity:0}.invoicex-canvas .opacity-40{opacity:.4}.invoicex-canvas .opacity-70{opacity:.7}.invoicex-canvas .opacity-60{opacity:.6}.invoicex-canvas .font-medium{font-weight:500}.invoicex-canvas .font-semibold{font-weight:600}.invoicex-canvas .font-bold{font-weight:700}.invoicex-canvas .uppercase{text-transform:uppercase}.invoicex-canvas .tracking-widest{letter-spacing:.1em}.invoicex-canvas .tracking-wide{letter-spacing:.025em}.invoicex-canvas .text-center{text-align:center}.invoicex-canvas .tabular-nums{font-variant-numeric:tabular-nums}.invoicex-canvas .underline{text-decoration:underline}.invoicex-canvas .italic{font-style:italic}.invoicex-canvas .text-white{color:var(--canvas-white)}.invoicex-canvas .text-slate-100{color:var(--canvas-slate-100)}.invoicex-canvas .text-slate-200{color:var(--canvas-slate-200)}.invoicex-canvas .text-slate-300{color:var(--canvas-slate-300)}.invoicex-canvas .text-slate-400{color:var(--canvas-slate-400)}.invoicex-canvas .text-slate-500{color:var(--canvas-slate-500)}.invoicex-canvas .text-slate-700{color:var(--canvas-slate-700)}.invoicex-canvas .text-slate-800{color:var(--canvas-slate-800)}.invoicex-canvas .text-slate-900{color:var(--canvas-slate-900)}.invoicex-canvas .text-xs{font-size:.75rem;line-height:1rem}.invoicex-canvas .text-sm{font-size:.875rem;line-height:1.25rem}.invoicex-canvas .text-base{font-size:1rem;line-height:1.5rem}.invoicex-canvas .text-\\[10px\\]{font-size:10px;line-height:1.1}.invoicex-canvas .text-\\[11px\\]{font-size:11px;line-height:1.25rem}.invoicex-canvas .bg-white{background-color:var(--canvas-white)}.invoicex-canvas .bg-transparent{background-color:transparent}.invoicex-canvas .bg-blue-600{background-color:var(--canvas-blue-600)}.invoicex-canvas .bg-blue-500{background-color:var(--canvas-blue-500)}.invoicex-canvas .bg-blue-50{background-color:var(--canvas-blue-50)}.invoicex-canvas .bg-slate-50{background-color:var(--canvas-slate-50)}.invoicex-canvas .bg-slate-900\\/95{background-color:var(--canvas-slate-900-95)}.invoicex-canvas .bg-slate-900\\/90{background-color:var(--canvas-slate-900-90)}.invoicex-canvas .bg-slate-950\\/60{background-color:var(--canvas-slate-950-60)}.invoicex-canvas .bg-slate-950\\/70{background-color:var(--canvas-slate-950-70)}.invoicex-canvas .bg-white\\/95{background-color:var(--canvas-white-95)}.invoicex-canvas .bg-white\\/90{background-color:var(--canvas-white-90)}.invoicex-canvas .bg-slate-200{background-color:var(--canvas-slate-200)}.invoicex-canvas .bg-slate-700{background-color:var(--canvas-slate-700)}.invoicex-canvas .bg-slate-800{background-color:var(--canvas-slate-800)}.invoicex-canvas .bg-slate-900{background-color:var(--canvas-slate-900)}.invoicex-canvas .bg-slate-950{background-color:var(--canvas-slate-950)}.invoicex-canvas .border{border-width:1px;border-style:solid}.invoicex-canvas .border-2{border-width:2px;border-style:solid}.invoicex-canvas .border-t{border-top-width:1px;border-top-style:solid}.invoicex-canvas .border-l{border-left-width:1px;border-left-style:solid}.invoicex-canvas .border-r{border-right-width:1px;border-right-style:solid}.invoicex-canvas .border-white\\/10{border-color:var(--canvas-white-10)}.invoicex-canvas .border-slate-200{border-color:var(--canvas-slate-200)}.invoicex-canvas .border-slate-100{border-color:var(--canvas-slate-100)}.invoicex-canvas .border-slate-300{border-color:var(--canvas-slate-300)}.invoicex-canvas .border-slate-600{border-color:var(--canvas-slate-600)}.invoicex-canvas .border-slate-700{border-color:var(--canvas-slate-700)}.invoicex-canvas .border-blue-600{border-color:var(--canvas-blue-600)}.invoicex-canvas .border-blue-600\\/60{border-color:var(--canvas-blue-600-60)}.invoicex-canvas .rounded{border-radius:.25rem}.invoicex-canvas .rounded-sm{border-radius:.125rem}.invoicex-canvas .rounded-md{border-radius:.375rem}.invoicex-canvas .rounded-lg{border-radius:.5rem}.invoicex-canvas .rounded-xl{border-radius:.75rem}.invoicex-canvas .rounded-2xl{border-radius:1rem}.invoicex-canvas .rounded-full{border-radius:9999px}.invoicex-canvas .shadow-sm{box-shadow:var(--canvas-shadow-sm)}.invoicex-canvas .shadow-md{box-shadow:var(--canvas-shadow-md)}.invoicex-canvas .shadow-lg{box-shadow:var(--canvas-shadow-lg)}.invoicex-canvas .shadow-xl{box-shadow:var(--canvas-shadow-xl)}.invoicex-canvas .z-40{z-index:40}.invoicex-canvas .z-50{z-index:50}.invoicex-canvas .h-7{height:1.75rem}.invoicex-canvas .h-6{height:1.5rem}.invoicex-canvas .text-decoration-underline{text-decoration:underline}.invoicex-canvas .hover\\:bg-blue-500:hover{background-color:var(--canvas-blue-500)}.invoicex-canvas .hover\\:bg-blue-50:hover{background-color:var(--canvas-blue-50)}.invoicex-canvas .hover\\:bg-slate-800:hover:not(:disabled){background-color:var(--canvas-slate-800)}.invoicex-canvas .hover\\:bg-slate-100:hover:not(:disabled){background-color:var(--canvas-slate-100)}.invoicex-canvas .hover\\:bg-slate-50:hover{background-color:var(--canvas-slate-50)}.invoicex-canvas .text-rose-500{color:var(--canvas-rose-500)}.invoicex-canvas .hover\\:bg-rose-500\\/10:hover:not(:disabled){background-color:var(--canvas-rose-500-10)}.invoicex-canvas .disabled\\:opacity-30:disabled{opacity:.3}.invoicex-canvas .disabled\\:cursor-default:disabled{cursor:default}.invoicex-canvas .focus\\:outline-none:focus{outline:none}.invoicex-canvas .focus-visible\\:outline:focus-visible{outline-style:solid}.invoicex-canvas .focus-visible\\:outline-2:focus-visible{outline-width:2px}.invoicex-canvas .focus-visible\\:outline-offset-2:focus-visible{outline-offset:2px}.invoicex-canvas .focus-visible\\:outline-blue-500:focus-visible{outline-color:var(--canvas-blue-500)}.invoicex-canvas .-inset-0\\.5{top:-.125rem;right:-.125rem;bottom:-.125rem;left:-.125rem}.invoicex-canvas .w-3\\.5{width:.875rem}.invoicex-canvas .h-3\\.5{height:.875rem}.invoicex-canvas .w-4{width:1rem}.invoicex-canvas .h-4{height:1rem}.invoicex-canvas .w-8{width:2rem}.invoicex-canvas .w-10{width:2.5rem}.invoicex-canvas .min-w-10{min-width:2.5rem}.invoicex-canvas .shrink-0{flex-shrink:0}.invoicex-canvas .h-8{height:2rem}.invoicex-canvas .h-10{height:2.5rem}.invoicex-canvas .w-44{width:11rem}.invoicex-canvas .min-w-20{min-width:5rem}.invoicex-canvas .max-w-\\[calc\\(100vw-2rem\\)\\]{max-width:calc(100vw - 2rem)}.invoicex-canvas .leading-none{line-height:1}.invoicex-canvas .appearance-none{-webkit-appearance:none;-moz-appearance:none;appearance:none}.invoicex-canvas .pointer-events-auto{pointer-events:auto}.invoicex-canvas .backdrop-blur-sm{-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.invoicex-canvas .backdrop-blur-md{-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}.invoicex-canvas .transition-all{transition-property:all;transition-duration:.15s}.invoicex-canvas .transition-transform{transition-property:transform;transition-duration:.15s}.invoicex-canvas .transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-duration:.15s}.invoicex-canvas .canvas-color-targets{display:flex;gap:3px;padding:3px;border-radius:8px;background:var(--canvas-slate-100)}.invoicex-canvas .canvas-color-targets button{min-width:48px;height:26px;padding:0 7px;border:0;border-radius:6px;background:transparent;color:var(--canvas-slate-600);font:600 11px/1 inherit;cursor:pointer}.invoicex-canvas .canvas-color-targets button:hover{background:var(--canvas-white);color:var(--canvas-slate-900)}.invoicex-canvas .canvas-color-targets button.is-active{background:var(--canvas-blue-600);color:var(--canvas-white)}.invoicex-canvas .canvas-color-presets{display:flex;flex-wrap:wrap;gap:6px;max-width:286px;padding:2px 1px}.invoicex-canvas .canvas-color-preset{width:20px;height:20px;border:1px solid;border-radius:999px;cursor:pointer}.invoicex-canvas .canvas-color-wheel-trigger{display:inline-flex;width:21px;height:21px;padding:3px;border-radius:999px;background:conic-gradient(from -30deg,#ff3b30,#fc0,#34c759,#00c7be,#007aff,#af52de,#ff2d55,#ff3b30);box-shadow:0 0 0 1px #0f172a24}.invoicex-canvas .canvas-color-wheel-trigger-dot{display:block;width:100%;height:100%;border:1.5px solid var(--canvas-white);border-radius:999px;box-shadow:inset 0 0 0 1px #0f172a29}.invoicex-canvas .canvas-color-preset:focus-visible,.invoicex-canvas .canvas-color-targets button:focus-visible,.invoicex-canvas .canvas-color-hex-input:focus-visible,.invoicex-canvas .canvas-color-wheel-hue:focus-visible,.invoicex-canvas .canvas-color-wheel-sv:focus-visible{outline:2px solid var(--canvas-blue-600);outline-offset:2px}.invoicex-canvas .canvas-color-wheel{display:grid;grid-template-columns:132px 132px;gap:8px;align-items:center}.invoicex-canvas .canvas-color-wheel-hue,.invoicex-canvas .canvas-color-wheel-sv{position:relative;width:132px;height:132px;border-radius:999px;touch-action:none;cursor:crosshair}.invoicex-canvas .canvas-color-wheel-hue{background:conic-gradient(red,#ff0,#0f0,#0ff,#00f,#f0f,red)}.invoicex-canvas .canvas-color-wheel-core{position:absolute;top:23px;right:23px;bottom:23px;left:23px;border:2px solid var(--canvas-white);border-radius:999px;box-shadow:inset 0 0 0 1px #0f172a38,0 1px 3px #0f172a2e}.invoicex-canvas .canvas-color-wheel-hue-marker,.invoicex-canvas .canvas-color-wheel-sv-marker{position:absolute;width:14px;height:14px;border:2px solid var(--canvas-white);border-radius:999px;box-shadow:0 0 0 1px #0f172ab8,0 1px 3px #0f172a47;transform:translate(-50%,-50%);pointer-events:none}.invoicex-canvas .canvas-color-wheel-sv{border-radius:8px;background-image:linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,transparent)}.invoicex-canvas .canvas-color-wheel-sv-marker{left:0;top:0}.invoicex-canvas .canvas-color-wheel-value{grid-column:1 / -1;display:flex;align-items:center;gap:7px;min-height:26px;color:var(--canvas-slate-500);font:700 11px/1 ui-monospace,monospace}.invoicex-canvas .canvas-color-wheel-preview{width:22px;height:22px;border:1px solid var(--canvas-slate-300);border-radius:6px}.invoicex-canvas .canvas-color-hex{grid-column:1 / -1;display:flex;align-items:center;gap:5px;height:30px;padding:0 8px;border:1px solid var(--canvas-slate-200);border-radius:7px;background:var(--canvas-white);color:var(--canvas-slate-500);font:700 11px/1 ui-monospace,monospace}.invoicex-canvas .canvas-color-hex-input{min-width:0;flex:1;height:26px;border:0;outline:0;background:transparent;color:var(--canvas-slate-800);font:inherit;letter-spacing:.08em}.invoicex-canvas .canvas-color-hex-input:focus-visible{outline-offset:-1px}.invoicex-canvas .bg-slate-100{background-color:var(--canvas-slate-100)}.invoicex-canvas .canvas-selection-action-buttons{min-width:0}.invoicex-canvas .canvas-selection-action-buttons>button{flex:0 0 auto}.invoicex-canvas .canvas-rich-text ul,.invoicex-canvas .canvas-rich-text ol{margin:0;padding-left:0;list-style:none}.invoicex-canvas [data-canvas-text-view] ul,.invoicex-canvas [data-canvas-text-view] ol,.invoicex-canvas [data-canvas-text-view] li{pointer-events:none}.invoicex-canvas [data-canvas-text-view] li a{pointer-events:auto}.invoicex-canvas .canvas-rich-text ul>li:before{content:"• "}.invoicex-canvas .canvas-rich-text ul[data-list-style=dash]>li:before{content:"– "}.invoicex-canvas .canvas-rich-text ol{counter-reset:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li{counter-increment:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li:before{content:counter(canvas-list-item) ". "}@media(max-width:400px){.invoicex-canvas .canvas-selection-actions{flex-direction:column;align-items:stretch;gap:.25rem}.invoicex-canvas .canvas-selection-label{padding-left:.25rem}.invoicex-canvas .canvas-selection-action-buttons{flex-wrap:nowrap;gap:.125rem;overflow-x:auto;scrollbar-width:none}.invoicex-canvas .canvas-selection-action-buttons::-webkit-scrollbar{display:none}}@media(max-width:360px){.invoicex-canvas .canvas-selection-action-buttons>button{width:1.75rem;height:1.75rem;flex-basis:1.75rem}}@media(prefers-reduced-motion:reduce){.invoicex-canvas,.invoicex-canvas *,.invoicex-canvas *:before,.invoicex-canvas *:after{scroll-behavior:auto!important;transition-duration:.01ms!important}}:where(.invoicex-canvas) button{border:0 solid;background-color:transparent;font-family:inherit;cursor:pointer}:where(.invoicex-canvas) .bg-current{background-color:currentColor}', J = Object.freeze({
  canvasLight: "#f8fafc",
  canvasDark: "#020617",
  ink: "#0f172a",
  muted: "#64748b",
  slate300: "#cbd5e1",
  slate400: "#94a3b8",
  slate600: "#475569",
  slateCard: "rgb(30,41,59)",
  blue: "#2563eb",
  rose: "#f43f5e",
  roseSoft: "rgba(244,63,94,0.10)",
  pink: "#ec4899",
  white: "#ffffff",
  glassFill: "rgba(30,41,59,0.6)",
  glassBorder: "rgba(255,255,255,0.2)",
  darkBorder: "rgba(255,255,255,0.1)",
  glassShadow: "0 8px 32px rgba(0,0,0,0.3)",
  cardShadow: "0 4px 12px rgba(0,0,0,0.2)",
  selectedFill: "rgba(37,99,235,0.08)",
  marqueeFill: "rgba(37,99,235,0.08)",
  gridDark: "rgba(148,163,184,0.16)",
  gridLight: "rgba(100,116,139,0.18)"
}), Mo = 12;
function Vn(t) {
  return t.map((e, n) => `${n === 0 ? "M" : "L"} ${e.x} ${e.y}`).join(" ");
}
function Ve(t, e, n) {
  return !(Math.min(t.x, n.x) > e.x || e.x > Math.max(t.x, n.x) || Math.min(t.y, n.y) > e.y || e.y > Math.max(t.y, n.y));
}
function qe(t, e, n) {
  return (e.y - t.y) * (n.x - e.x) - (e.x - t.x) * (n.y - e.y);
}
function Ze(t, e, n, r) {
  const i = qe(t, e, n), c = qe(t, e, r), a = qe(n, r, t), m = qe(n, r, e);
  return Math.abs(i) < 1e-6 && Ve(t, n, e) || Math.abs(c) < 1e-6 && Ve(t, r, e) || Math.abs(a) < 1e-6 && Ve(n, t, r) || Math.abs(m) < 1e-6 && Ve(n, e, r) ? !0 : i > 0 != c > 0 && a > 0 != m > 0;
}
function sa(t, e, n) {
  const r = Math.min(t.x, e.x), o = Math.max(t.x, e.x), i = Math.min(t.y, e.y), c = Math.max(t.y, e.y);
  if (o < n.minX || r > n.maxX || c < n.minY || i > n.maxY) return !1;
  if (t.x >= n.minX && t.x <= n.maxX && t.y >= n.minY && t.y <= n.maxY || e.x >= n.minX && e.x <= n.maxX && e.y >= n.minY && e.y <= n.maxY) return !0;
  const a = { x: n.minX, y: n.minY }, m = { x: n.maxX, y: n.minY }, g = { x: n.maxX, y: n.maxY }, s = { x: n.minX, y: n.maxY };
  return Ze(t, e, a, m) || Ze(t, e, m, g) || Ze(t, e, g, s) || Ze(t, e, s, a);
}
function la(t, e) {
  for (let n = 1; n < t.length; n++)
    for (const r of e)
      if (sa(t[n - 1], t[n], r)) return !0;
  return !1;
}
function qn(t) {
  let e = 0;
  for (let n = 1; n < t.length; n++) e += Math.hypot(t[n].x - t[n - 1].x, t[n].y - t[n - 1].y);
  return e;
}
function sr(t) {
  if (t.length === 0) return { x: 0, y: 0 };
  if (t.length === 1) return { x: t[0].x, y: t[0].y };
  const e = qn(t);
  if (e === 0) return t[0];
  const n = e / 2;
  let r = 0;
  for (let i = 1; i < t.length; i++) {
    const c = Math.hypot(t[i].x - t[i - 1].x, t[i].y - t[i - 1].y);
    if (r + c >= n) {
      const a = (n - r) / c;
      return { x: t[i - 1].x + (t[i].x - t[i - 1].x) * a, y: t[i - 1].y + (t[i].y - t[i - 1].y) * a };
    }
    r += c;
  }
  const o = t[t.length - 1];
  return { x: o.x, y: o.y };
}
function _e(t, e) {
  return Math.atan2(e.y - t.y, e.x - t.x);
}
function Yr(t, e, n, r) {
  const o = /* @__PURE__ */ new Set([t, e]), i = Math.min(t, e), c = Math.max(t, e), a = Mo * 1.2;
  for (const m of n) {
    const g = (r === "x" ? m.minX : m.minY) - a, s = (r === "x" ? m.maxX : m.maxY) + a, C = (l) => l >= i - a * 4 && l <= c + a * 4;
    C(g) && o.add(g), C(s) && o.add(s);
  }
  return [...o].sort((m, g) => Math.abs(m - t) - Math.abs(g - t));
}
function So(t) {
  const e = [];
  for (const n of t) {
    const r = e[e.length - 1];
    (!r || r.x !== n.x || r.y !== n.y) && e.push(n);
  }
  return e;
}
function $o(t) {
  const e = [];
  for (const n of t) {
    const r = e[e.length - 1];
    if (r && r.x === n.x && r.y === n.y) continue;
    const o = e[e.length - 2];
    if (o && r && (o.x === r.x && r.x === n.x || o.y === r.y && r.y === n.y)) {
      e[e.length - 1] = n;
      continue;
    }
    e.push(n);
  }
  return e;
}
function da(t, e, n) {
  const r = [t];
  for (const o of [...n, e]) {
    const i = r[r.length - 1];
    if (!i) {
      r.push(o);
      continue;
    }
    if (i.x === o.x || i.y === o.y) {
      r.push(o);
      continue;
    }
    r.push({ x: o.x, y: i.y }, o);
  }
  return $o(r);
}
function ua(t, e, n) {
  const r = t[e], o = t[e + 1];
  if (!r || !o || !Number.isFinite(n) || r.x !== o.x && r.y !== o.y) return [...t];
  const i = r.x === o.x ? [r, { x: n, y: r.y }, { x: n, y: o.y }, o] : [r, { x: r.x, y: n }, { x: o.x, y: n }, o];
  return $o([
    ...t.slice(0, e),
    ...i,
    ...t.slice(e + 2)
  ]);
}
function Wn(t, e) {
  const n = [], r = [];
  for (const i of t) {
    const c = So(i);
    c.length < 2 || (la(c, e) ? r.push(c) : n.push(c));
  }
  const o = n.length > 0 ? n : r;
  return o.length === 0 ? [] : o.reduce((i, c) => qn(c) < qn(i) ? c : i);
}
function Nr(t) {
  for (let e = 1; e < t.length; e++) {
    if (t[e - 1].x !== t[e].x) return "x";
    if (t[e - 1].y !== t[e].y) return "y";
  }
}
function Me(t, e, n, r) {
  const o = Math.min(t, e), i = Math.max(t, e), c = Math.max(48, Math.abs(e - t) * 0.35, Mo * 4);
  if (r === "x") {
    if (n === "e") return i + c;
    if (n === "w") return o - c;
  } else {
    if (n === "s") return i + c;
    if (n === "n") return o - c;
  }
  return t <= e ? o - c : i + c;
}
function ha(t, e, n, r, o) {
  const i = (t.x + e.x) / 2, c = (t.y + e.y) / 2;
  if (n === "u") {
    if (r) {
      const m = Me(t.x, e.x, t.side, "x");
      return [t, { x: m, y: t.y }, { x: m, y: e.y }, e];
    }
    const a = Me(t.y, e.y, t.side, "y");
    return [t, { x: t.x, y: a }, { x: e.x, y: a }, e];
  }
  if (n === "zigzag") {
    if (r) {
      const g = Me(t.x, e.x, t.side, "x"), s = Me(t.y, e.y, t.side, "y");
      return o ? [t, { x: g, y: t.y }, { x: g, y: s }, { x: i, y: s }, { x: i, y: e.y }, e] : [t, { x: g, y: t.y }, { x: g, y: s }, { x: e.x, y: s }, e];
    }
    const a = Me(t.y, e.y, t.side, "y"), m = Me(t.x, e.x, t.side, "x");
    return o ? [t, { x: t.x, y: a }, { x: m, y: a }, { x: m, y: e.y }, e] : [t, { x: t.x, y: a }, { x: m, y: a }, { x: m, y: c }, { x: e.x, y: c }, e];
  }
  return [];
}
function Co(t, e, n = [], r = "elbow", o = []) {
  if (o.length > 0) return da(t, e, o);
  const i = t.side ?? (Math.abs(e.x - t.x) >= Math.abs(e.y - t.y) ? "e" : "s"), c = e.side ?? (i === "e" || i === "w" ? "w" : "n"), a = i === "e" || i === "w", m = c === "e" || c === "w", g = Yr(t.x, e.x, n, "x"), s = Yr(t.y, e.y, n, "y"), C = [];
  if (a && m) {
    const p = (t.x + e.x) / 2;
    t.y !== e.y && C.push([t, { x: p, y: t.y }, { x: p, y: e.y }, e]);
    for (const u of g) C.push([t, { x: u, y: t.y }, { x: u, y: e.y }, e]);
    for (const u of s) C.push([t, { x: t.x, y: u }, { x: e.x, y: u }, e]);
  } else if (!a && !m) {
    const p = (t.y + e.y) / 2;
    t.x !== e.x && C.push([t, { x: t.x, y: p }, { x: e.x, y: p }, e]);
    for (const u of s) C.push([t, { x: t.x, y: u }, { x: e.x, y: u }, e]);
    for (const u of g) C.push([t, { x: u, y: t.y }, { x: u, y: e.y }, e]);
  } else if (a) {
    C.push([t, { x: e.x, y: t.y }, e]);
    for (const p of s)
      C.push([t, { x: t.x, y: p }, { x: e.x, y: p }, e]), C.push([t, { x: t.x, y: p }, e]);
    for (const p of g) C.push([t, { x: p, y: t.y }, { x: p, y: e.y }, e]);
  } else {
    C.push([t, { x: t.x, y: e.y }, e]);
    for (const p of s)
      C.push([t, { x: t.x, y: p }, e]), C.push([t, { x: t.x, y: p }, { x: e.x, y: p }, e]);
    for (const p of g) C.push([t, { x: p, y: t.y }, { x: p, y: e.y }, e]);
  }
  const l = Wn(C, n);
  if (r === "elbow") return l;
  if (r === "reverse") {
    const p = Nr(l), u = Wn(C.filter((d) => Nr(d) !== p), n);
    return u.length > 1 ? u : l;
  }
  const x = ha(t, e, r, a, m), v = Wn([x], n);
  return v.length > 1 ? v : l;
}
function zo(t) {
  return t.length < 2 ? 0 : _e(t[t.length - 2], t[t.length - 1]);
}
const { PI: fa } = Math, Ae = fa + 1e-4, Pr = 0.5, Er = [1, 1];
function Lr(t, e, n, r = (o) => o) {
  return t * r(0.5 - e * (0.5 - n));
}
const { min: On } = Math;
function Xo(t, e, n) {
  let r = On(1, e / n);
  return On(1, t + (On(1, 1 - r) - t) * (r * 0.275));
}
function xa(t) {
  return [-t[0], -t[1]];
}
function Qt(t, e) {
  return [t[0] + e[0], t[1] + e[1]];
}
function Tr(t, e, n) {
  return t[0] = e[0] + n[0], t[1] = e[1] + n[1], t;
}
function he(t, e) {
  return [t[0] - e[0], t[1] - e[1]];
}
function Zn(t, e, n) {
  return t[0] = e[0] - n[0], t[1] = e[1] - n[1], t;
}
function le(t, e) {
  return [t[0] * e, t[1] * e];
}
function _n(t, e, n) {
  return t[0] = e[0] * n, t[1] = e[1] * n, t;
}
function ma(t, e) {
  return [t[0] / e, t[1] / e];
}
function Io(t) {
  return [t[1], -t[0]];
}
function An(t, e) {
  let n = e[0];
  return t[0] = e[1], t[1] = -n, t;
}
function Dr(t, e) {
  return t[0] * e[0] + t[1] * e[1];
}
function pa(t, e) {
  return t[0] === e[0] && t[1] === e[1];
}
function va(t) {
  return Math.hypot(t[0], t[1]);
}
function Fr(t, e) {
  let n = t[0] - e[0], r = t[1] - e[1];
  return n * n + r * r;
}
function Yo(t) {
  return ma(t, va(t));
}
function ga(t, e) {
  return Math.hypot(t[1] - e[1], t[0] - e[0]);
}
function lr(t, e, n) {
  let r = Math.sin(n), o = Math.cos(n), i = t[0] - e[0], c = t[1] - e[1], a = i * o - c * r, m = i * r + c * o;
  return [a + e[0], m + e[1]];
}
function Wr(t, e, n, r) {
  let o = Math.sin(r), i = Math.cos(r), c = e[0] - n[0], a = e[1] - n[1], m = c * i - a * o, g = c * o + a * i;
  return t[0] = m + n[0], t[1] = g + n[1], t;
}
function Or(t, e, n) {
  return Qt(t, le(he(e, t), n));
}
function ya(t, e, n, r) {
  let o = n[0] - e[0], i = n[1] - e[1];
  return t[0] = e[0] + o * r, t[1] = e[1] + i * r, t;
}
function No(t, e, n) {
  return Qt(t, le(e, n));
}
const Xt = [0, 0], ce = [0, 0], se = [0, 0];
function wa(t, e) {
  let n = No(t, Yo(Io(he(t, Qt(t, [1, 1])))), -e), r = [], o = 1 / 13;
  for (let i = o; i <= 1; i += o) r.push(lr(n, t, Ae * 2 * i));
  return r;
}
function ba(t, e, n) {
  let r = [], o = 1 / n;
  for (let i = o; i <= 1; i += o) r.push(lr(e, t, Ae * i));
  return r;
}
function ka(t, e, n) {
  let r = he(e, n), o = le(r, 0.5), i = le(r, 0.51);
  return [he(t, o), he(t, i), Qt(t, i), Qt(t, o)];
}
function Ma(t, e, n, r) {
  let o = [], i = No(t, e, n), c = 1 / r;
  for (let a = c; a < 1; a += c) o.push(lr(i, t, Ae * 3 * a));
  return o;
}
function Sa(t, e, n) {
  return [Qt(t, le(e, n)), Qt(t, le(e, n * 0.99)), he(t, le(e, n * 0.99)), he(t, le(e, n))];
}
function _r(t, e, n) {
  return t === !1 || t === void 0 ? 0 : t === !0 ? Math.max(e, n) : t;
}
function $a(t, e, n) {
  return t.slice(0, 10).reduce((r, o) => {
    let i = o.pressure;
    return e && (i = Xo(r, o.distance, n)), (r + i) / 2;
  }, t[0].pressure);
}
function Ca(t, e = {}) {
  let { size: n = 16, smoothing: r = 0.5, thinning: o = 0.5, simulatePressure: i = !0, easing: c = (L) => L, start: a = {}, end: m = {}, last: g = !1 } = e, { cap: s = !0, easing: C = (L) => L * (2 - L) } = a, { cap: l = !0, easing: x = (L) => --L * L * L + 1 } = m;
  if (t.length === 0 || n <= 0) return [];
  let v = t[t.length - 1].runningLength, p = _r(a.taper, n, v), u = _r(m.taper, n, v), d = (n * r) ** 2, h = [], k = [], f = $a(t, i, n), y = Lr(n, o, t[t.length - 1].pressure, c), b, M = t[0].vector, $ = t[0].point, w = $, I = $, Y = w, X = !1;
  for (let L = 0; L < t.length; L++) {
    let { pressure: W } = t[L], { point: B, vector: A, distance: V, runningLength: ot } = t[L], ht = L === t.length - 1;
    if (!ht && v - ot < 3) continue;
    o ? (i && (W = Xo(f, V, n)), y = Lr(n, o, W, c)) : y = n / 2, b === void 0 && (b = y);
    let T = ot < p ? C(ot / p) : 1, tt = v - ot < u ? x((v - ot) / u) : 1;
    y = Math.max(0.01, y * Math.min(T, tt));
    let K = (ht ? t[L] : t[L + 1]).vector, Q = ht ? 1 : Dr(A, K), q = Dr(A, M) < 0 && !X, st = Q !== null && Q < 0;
    if (q || st) {
      An(Xt, M), _n(Xt, Xt, y);
      for (let rt = 0; rt <= 1; rt += 0.07692307692307693) Zn(ce, B, Xt), Wr(ce, ce, B, Ae * rt), I = [ce[0], ce[1]], h.push(I), Tr(se, B, Xt), Wr(se, se, B, Ae * -rt), Y = [se[0], se[1]], k.push(Y);
      $ = I, w = Y, st && (X = !0);
      continue;
    }
    if (X = !1, ht) {
      An(Xt, A), _n(Xt, Xt, y), h.push(he(B, Xt)), k.push(Qt(B, Xt));
      continue;
    }
    ya(Xt, K, A, Q), An(Xt, Xt), _n(Xt, Xt, y), Zn(ce, B, Xt), I = [ce[0], ce[1]], (L <= 1 || Fr($, I) > d) && (h.push(I), $ = I), Tr(se, B, Xt), Y = [se[0], se[1]], (L <= 1 || Fr(w, Y) > d) && (k.push(Y), w = Y), f = W, M = A;
  }
  let S = [t[0].point[0], t[0].point[1]], E = t.length > 1 ? [t[t.length - 1].point[0], t[t.length - 1].point[1]] : Qt(t[0].point, [1, 1]), D = [], N = [];
  if (t.length === 1) {
    if (!(p || u) || g) return wa(S, b || y);
  } else {
    p || u && t.length === 1 || (s ? D.push(...ba(S, k[0], 13)) : D.push(...ka(S, h[0], k[0])));
    let L = Io(xa(t[t.length - 1].vector));
    u || p && t.length === 1 ? N.push(E) : l ? N.push(...Ma(E, L, y, 29)) : N.push(...Sa(E, L, y));
  }
  return h.concat(N, k.reverse(), D);
}
const Ar = [0, 0];
function Br(t) {
  return t != null && t >= 0;
}
function za(t, e = {}) {
  var l;
  let { streamline: n = 0.5, size: r = 16, last: o = !1 } = e;
  if (t.length === 0) return [];
  let i = 0.15 + (1 - n) * 0.85, c = Array.isArray(t[0]) ? t : t.map(({ x, y: v, pressure: p = Pr }) => [x, v, p]);
  if (c.length === 2) {
    let x = c[1];
    c = c.slice(0, -1);
    for (let v = 1; v < 5; v++) c.push(Or(c[0], x, v / 4));
  }
  c.length === 1 && (c = [...c, [...Qt(c[0], Er), ...c[0].slice(2)]]);
  let a = [{ point: [c[0][0], c[0][1]], pressure: Br(c[0][2]) ? c[0][2] : 0.25, vector: [...Er], distance: 0, runningLength: 0 }], m = !1, g = 0, s = a[0], C = c.length - 1;
  for (let x = 1; x < c.length; x++) {
    let v = o && x === C ? [c[x][0], c[x][1]] : Or(s.point, c[x], i);
    if (pa(s.point, v)) continue;
    let p = ga(v, s.point);
    if (g += p, x < C && !m) {
      if (g < r) continue;
      m = !0;
    }
    Zn(Ar, s.point, v), s = { point: v, pressure: Br(c[x][2]) ? c[x][2] : Pr, vector: Yo(Ar), distance: p, runningLength: g }, a.push(s);
  }
  return a[0].vector = ((l = a[1]) == null ? void 0 : l.vector) || [0, 0], a;
}
function Xa(t, e = {}) {
  return Ca(za(t, e), e);
}
var Ia = Xa;
function Xe(t) {
  if (t.fillColor)
    try {
      return ar(t.fillColor);
    } catch {
      return t.color ? mt[t.color].bg : mt.blue.bg;
    }
  return t.color ? mt[t.color].bg : mt.blue.bg;
}
function He(t) {
  if (t.strokeColor)
    try {
      return ar(t.strokeColor);
    } catch {
      return t.color ? mt[t.color].border : "#2563eb";
    }
  return t.color ? mt[t.color].border : "#2563eb";
}
function Po(t) {
  return He(t);
}
function de(t) {
  if (t.textColor)
    try {
      return ar(t.textColor);
    } catch {
      return t.color ? mt[t.color].text : "#0f172a";
    }
  return t.color ? mt[t.color].text : "#0f172a";
}
function Eo(t, e, n) {
  switch (t) {
    case "triangle":
      return `${e / 2},0 ${e},${n} 0,${n}`;
    case "diamond":
      return `${e / 2},0 ${e},${n / 2} ${e / 2},${n} 0,${n / 2}`;
    case "hexagon": {
      const r = e * 0.25;
      return `${r},0 ${e - r},0 ${e},${n / 2} ${e - r},${n} ${r},${n} 0,${n / 2}`;
    }
    case "star": {
      const r = e / 2, o = n / 2, i = Math.min(e, n) / 2, c = i * 0.4, a = [];
      for (let m = 0; m < 10; m++) {
        const g = Math.PI / 5 * m - Math.PI / 2, s = m % 2 === 0 ? i : c;
        a.push(`${r + s * Math.cos(g)},${o + s * Math.sin(g)}`);
      }
      return a.join(" ");
    }
    default:
      return "";
  }
}
function Ya(t) {
  if (t.length === 0) return "";
  if (t.length === 1) return `M ${t[0][0]} ${t[0][1]} L ${t[0][0] + 0.1} ${t[0][1]}`;
  let e = `M ${t[0][0]} ${t[0][1]}`;
  for (let r = 1; r < t.length - 1; r++) {
    const [o, i] = t[r], [c, a] = t[r + 1];
    e += ` Q ${o} ${i} ${(o + c) / 2} ${(i + a) / 2}`;
  }
  const n = t[t.length - 1];
  return `${e} L ${n[0]} ${n[1]}`;
}
function Na(t, e) {
  return e === "highlighter" ? { size: t * 2.5, thinning: 0, smoothing: 0.5, streamline: 0.5, last: !0 } : { size: t, thinning: 0.5, smoothing: 0.62, streamline: 0.62, last: !0 };
}
function an(t, e) {
  return e === "highlighter" ? t * 1.25 : t / 2;
}
function Lo(t, e, n) {
  return t.length < 2 ? [] : Ia(t, Na(e, n));
}
function Hr(t, e, n) {
  if (t.length === 0) return "";
  if (t.length === 1) {
    const [m, g] = t[0], s = an(e, n);
    return `M ${m - s} ${g} A ${s} ${s} 0 1 0 ${m + s} ${g} A ${s} ${s} 0 1 0 ${m - s} ${g} Z`;
  }
  const r = Lo(t, e, n);
  if (r.length === 0) return "";
  if (r.length < 4)
    return r.reduce(
      (m, [g, s], C) => m + (C === 0 ? `M ${g} ${s}` : ` L ${g} ${s}`),
      ""
    ) + " Z";
  const o = r[0], i = r[1], c = r[2];
  let a = `M ${o[0]} ${o[1]} Q ${i[0]} ${i[1]} ${(i[0] + c[0]) / 2} ${(i[1] + c[1]) / 2} T `;
  for (let m = 2; m < r.length - 1; m += 1) {
    const g = r[m], s = r[m + 1];
    a += `${(g[0] + s[0]) / 2} ${(g[1] + s[1]) / 2} `;
  }
  return `${a}Z`;
}
function Pa(t) {
  if (t.length === 0) return "";
  const [e] = t;
  if (t.length <= 2)
    return t.map(([o, i], c) => `${c === 0 ? "M" : "L"} ${o} ${i}`).join(" ");
  let n = `M ${e[0]} ${e[1]}`;
  for (let o = 1; o < t.length - 1; o += 1) {
    const [i, c] = t[o], [a, m] = t[o + 1];
    n += ` Q ${i} ${c} ${Kr(i, a)} ${Kr(c, m)}`;
  }
  const r = t[t.length - 1];
  return `${n} L ${r[0]} ${r[1]}`;
}
function Kr(t, e) {
  return Math.round((t + e) / 2 * 1e3) / 1e3;
}
const jr = /* @__PURE__ */ new WeakMap();
function Qn(t, e = 1) {
  if (t.type !== "draw") return { d: "", filled: !1, width: 0, opacity: 1 };
  const n = t.points ?? [], r = t.strokeWidth ?? 3, o = t.drawMode ?? "pen", i = o === "highlighter" ? 0.35 : 1;
  if (t.inkStyle === void 0 && n.length === 1)
    return { d: Ya(n), filled: !1, width: r / e, opacity: i };
  const c = t.inkStyle === "raw", a = n.length > 0 && (n.length === 1 || c && n.every(([g, s]) => g === n[0][0] && s === n[0][1]));
  return {
    d: a ? Hr([n[0]], r, o) : c ? Pa(n) : Hr(n, r, o),
    filled: a || !c,
    width: o === "highlighter" ? r * 2.5 : r,
    opacity: i
  };
}
function To(t, e = 1) {
  var o;
  if (t.type !== "draw" || t.inkStyle === void 0 && ((o = t.points) == null ? void 0 : o.length) === 1) return Qn(t, e);
  const n = jr.get(t);
  if (n) return n;
  const r = Qn(t);
  return jr.set(t, r), r;
}
function Gt(t) {
  return t.replace(/[&<>\"]/g, (e) => e === "&" ? "&amp;" : e === "<" ? "&lt;" : e === ">" ? "&gt;" : "&quot;");
}
function Do(t) {
  const e = document.createElement("template");
  e.innerHTML = t;
  const n = [[]], r = (o, i) => {
    o.childNodes.forEach((c) => {
      if (c.nodeType === Node.TEXT_NODE) {
        const s = c.textContent ?? "";
        s && n[n.length - 1].push({ text: s, ...i });
        return;
      }
      if (c.nodeType !== Node.ELEMENT_NODE) return;
      const a = c;
      if (a.tagName === "BR") {
        n.push([]);
        return;
      }
      const m = { bold: i.bold || a.tagName === "B" || a.tagName === "STRONG", italic: i.italic || a.tagName === "I" || a.tagName === "EM", underline: i.underline || a.tagName === "U" }, g = a.tagName === "DIV" || a.tagName === "P" || a.tagName === "LI";
      g && n[n.length - 1].length > 0 && n.push([]), r(a, m), g && n.push([]);
    });
  };
  return r(e.content, { bold: !1, italic: !1, underline: !1 }), n.filter((o) => o.length > 0);
}
const Ur = /* @__PURE__ */ new WeakMap();
function pn(t) {
  const e = Ur.get(t);
  if (e !== void 0) return e;
  const n = t.html ? mn(t.html) : t.text ? Gt(t.text).replace(/\n/g, "<br>") : "";
  return Ur.set(t, n), n;
}
function Jn(t) {
  if (t)
    try {
      return Ei(t);
    } catch {
      return;
    }
}
function Be(t) {
  try {
    return xo(t);
  } catch {
    return null;
  }
}
function Ye(t) {
  return t.html ? Do(t.html).map((e) => e.map((n) => n.text).join("")).join(`
`) : t.text ?? "";
}
const Qe = 12;
function Wt(t) {
  return {
    minX: Math.min(t.x, t.x + t.w),
    minY: Math.min(t.y, t.y + t.h),
    maxX: Math.max(t.x, t.x + t.w),
    maxY: Math.max(t.y, t.y + t.h)
  };
}
function Bt(t) {
  return { x: t.x + t.w / 2, y: t.y + t.h / 2 };
}
function Ea(t, e) {
  if (e.length < 3) return !1;
  let n = !1;
  for (let r = 0, o = e.length - 1; r < e.length; o = r++) {
    const i = e[r], c = e[o];
    if (!i || !c) continue;
    if (qt(t.x, t.y, i.x, i.y, c.x, c.y) <= 1e-9)
      return !0;
    i.y > t.y != c.y > t.y && t.x < (c.x - i.x) * (t.y - i.y) / (c.y - i.y) + i.x && (n = !n);
  }
  return n;
}
function pt(t) {
  const e = t.rotation ?? 0, n = Wt(t);
  if (!e) return n;
  const r = Bt(t), o = Math.cos(e), i = Math.sin(e), c = [
    [n.minX, n.minY],
    [n.maxX, n.minY],
    [n.maxX, n.maxY],
    [n.minX, n.maxY]
  ].map(([g, s]) => {
    const C = g - r.x, l = s - r.y;
    return [r.x + C * o - l * i, r.y + C * i + l * o];
  }), a = c.map((g) => g[0]), m = c.map((g) => g[1]);
  return { minX: Math.min(...a), minY: Math.min(...m), maxX: Math.max(...a), maxY: Math.max(...m) };
}
function ln(t, e, n) {
  const r = t.rotation ?? 0;
  if (!r) return { x: e, y: n };
  const o = Bt(t), i = Math.cos(-r), c = Math.sin(-r), a = e - o.x, m = n - o.y;
  return { x: o.x + a * i - m * c, y: o.y + a * c + m * i };
}
function qt(t, e, n, r, o, i) {
  const c = o - n, a = i - r, m = c * c + a * a, g = m === 0 ? 0 : Math.max(0, Math.min(1, ((t - n) * c + (e - r) * a) / m));
  return Math.hypot(t - (n + g * c), e - (r + g * a));
}
function ze(t, e, n, r, o, i) {
  const c = 8 / r;
  if (t.type === "arrow") {
    const g = (t.strokeWidth ?? 2.5) / r / 2 + c, s = jt(t, o ?? /* @__PURE__ */ new Map(), i);
    if (s.routing === "orthogonal" && s.pathPoints && s.pathPoints.length > 1) {
      for (let l = 1; l < s.pathPoints.length; l++) {
        const x = s.pathPoints[l - 1], v = s.pathPoints[l];
        if (qt(e, n, x.x, x.y, v.x, v.y) <= g) return !0;
      }
      return !1;
    }
    if (s.bend === 0) return qt(e, n, s.start.x, s.start.y, s.end.x, s.end.y) <= g;
    let C = s.start;
    for (let l = 1; l <= 16; l++) {
      const x = Ie(l / 16, s.start, s.control, s.end);
      if (qt(e, n, C.x, C.y, x.x, x.y) <= g) return !0;
      C = x;
    }
    return !1;
  }
  if (t.type === "draw" && t.points) {
    const C = ((t.drawMode ?? "pen") === "highlighter" ? (t.strokeWidth ?? 3) * 2.5 : t.strokeWidth ?? 3) / r / 2 + c;
    if (t.points.length === 1) {
      const [l, x] = t.points[0];
      return Math.hypot(e - l, n - x) <= C;
    }
    for (let l = 1; l < t.points.length; l++) {
      const [x, v] = t.points[l - 1], [p, u] = t.points[l];
      if (qt(e, n, x, v, p, u) <= C) return !0;
    }
    return !1;
  }
  const a = ln(t, e, n), m = Wt(t);
  if (t.type === "frame") {
    const g = a.x >= m.minX - c && a.x <= m.maxX + c && a.y >= m.minY - c && a.y <= m.maxY + c && (a.x <= m.minX + c || a.x >= m.maxX - c || a.y <= m.minY + c || a.y >= m.maxY - c), s = a.x >= m.minX - c && a.x <= m.maxX + c && a.y >= m.minY - 28 / r && a.y <= m.minY;
    return g || s;
  }
  return a.x >= m.minX - c && a.x <= m.maxX + c && a.y >= m.minY - c && a.y <= m.maxY + c;
}
function ye(t, e, n) {
  const r = Wt(t), o = (r.minX + r.maxX) / 2, i = (r.minY + r.maxY) / 2, c = e - o, a = n - i;
  if (c === 0 && a === 0) return { x: o, y: i, side: "e" };
  const m = (r.maxX - r.minX) / 2, g = (r.maxY - r.minY) / 2, s = m === 0 ? 1 / 0 : Math.abs(m / c), C = g === 0 ? 1 / 0 : Math.abs(g / a);
  return s <= C ? { x: o + c * s, y: i + a * s, side: c >= 0 ? "e" : "w" } : { x: o + c * C, y: i + a * C, side: a >= 0 ? "s" : "n" };
}
function Rr(t, e) {
  const n = Wt(t), r = (n.minX + n.maxX) / 2, o = (n.minY + n.maxY) / 2;
  return e === "w" ? { x: n.minX, y: o, side: e } : e === "n" ? { x: r, y: n.minY, side: e } : e === "s" ? { x: r, y: n.maxY, side: e } : { x: n.maxX, y: o, side: "e" };
}
function Fo(t, e, n, r) {
  const o = /* @__PURE__ */ new Set([e.id, n, r]);
  return t.filter((i) => !o.has(i.id)).map((i) => {
    const c = pt(i);
    return { minX: c.minX - Qe, minY: c.minY - Qe, maxX: c.maxX + Qe, maxY: c.maxY + Qe };
  }).filter((i) => i.maxX > i.minX && i.maxY > i.minY);
}
function jt(t, e, n = []) {
  const r = t.fromId ? e.get(t.fromId) : void 0, o = t.toId ? e.get(t.toId) : void 0;
  let i = { x: t.x, y: t.y }, c = { x: t.x + t.w, y: t.y + t.h };
  if (r && o) {
    const v = Bt(r), p = Bt(o);
    i = ye(r, p.x, p.y), c = ye(o, v.x, v.y);
  } else r ? i = ye(r, c.x, c.y) : o && (c = ye(o, i.x, i.y));
  const a = (i.x + c.x) / 2, m = (i.y + c.y) / 2, g = t.bend ?? 0;
  let s = { x: a, y: m };
  if (g !== 0) {
    const v = c.x - i.x, p = c.y - i.y, u = Math.hypot(v, p) || 1;
    s = { x: a + -p / u * g, y: m + v / u * g };
  }
  const C = !!(r || o), l = t.routing ?? (C ? "orthogonal" : g !== 0 ? "curved" : "straight");
  if (l !== "orthogonal") return { start: i, end: c, control: s, bend: g, routing: l };
  r && (i = Rr(r, i.side)), o && (c = Rr(o, c.side));
  const x = Fo(n, t, r == null ? void 0 : r.id, o == null ? void 0 : o.id);
  return {
    start: i,
    end: c,
    control: s,
    bend: g,
    routing: l,
    pathPoints: So(Co(i, c, x, t.orthogonalVariant, t.orthogonalWaypoints))
  };
}
function Ie(t, e, n, r) {
  const o = 1 - t;
  return { x: o * o * e.x + 2 * o * t * n.x + t * t * r.x, y: o * o * e.y + 2 * o * t * n.y + t * t * r.y };
}
function vn(t, e) {
  if (!t || !e) return null;
  const n = Math.max(t.start, e.start), r = Math.min(t.end, e.end);
  return n <= r ? { start: n, end: r } : null;
}
function dn(t, e, n, r) {
  if (Math.abs(e) < 1e-12) return t >= n && t <= r ? { start: 0, end: 1 } : null;
  const o = (n - t) / e, i = (r - t) / e;
  return vn(
    { start: Math.min(o, i), end: Math.max(o, i) },
    { start: 0, end: 1 }
  );
}
function Bn(t, e, n, r) {
  const o = e[0] - t[0], i = e[1] - t[1], c = t[0] - n.x, a = t[1] - n.y, m = o * o + i * i;
  if (m < 1e-12)
    return c * c + a * a <= r * r ? { start: 0, end: 1 } : null;
  const g = 2 * (c * o + a * i), s = c * c + a * a - r * r, C = g * g - 4 * m * s;
  if (C < 0) return null;
  const l = Math.sqrt(C);
  return vn(
    { start: (-g - l) / (2 * m), end: (-g + l) / (2 * m) },
    { start: 0, end: 1 }
  );
}
function La(t, e, n, r, o) {
  const i = r.x - n.x, c = r.y - n.y, a = Math.hypot(i, c);
  if (a < 1e-12) return Bn(t, e, n, o);
  const m = i / a, g = c / a, s = e[0] - t[0], C = e[1] - t[1], l = t[0] - n.x, x = t[1] - n.y, v = l * m + x * g, p = s * m + C * g, u = l * -g + x * m, d = s * -g + C * m, k = [
    vn(
      dn(v, p, 0, a),
      dn(u, d, -o, o)
    ),
    Bn(t, e, n, o),
    Bn(t, e, r, o)
  ].filter((f) => f !== null);
  return k.length === 0 ? null : {
    start: Math.min(...k.map((f) => f.start)),
    end: Math.max(...k.map((f) => f.end))
  };
}
function Gr(t, e, n) {
  return [t[0] + (e[0] - t[0]) * n, t[1] + (e[1] - t[1]) * n];
}
function Se(t, e) {
  const n = t[t.length - 1];
  (!n || Math.hypot(e[0] - n[0], e[1] - n[1]) > 1e-9) && t.push([e[0], e[1]]);
}
function Ta(t, e, n) {
  let r = n[0][0], o = n[0][1], i = r, c = o;
  for (const [a, m] of n)
    r = Math.min(r, a), o = Math.min(o, m), i = Math.max(i, a), c = Math.max(c, m);
  return { ...t, id: e, points: n, x: r, y: o, w: i - r, h: c - o };
}
function Da(t, e) {
  const n = t.slice(0, 480);
  let r = 1, o = `${n}-e${r}`;
  for (; e.has(o); ) o = `${n}-e${++r}`;
  return e.add(o), o;
}
function Fe(t, e, n) {
  return (e.x - t.x) * (n.y - t.y) - (e.y - t.y) * (n.x - t.x);
}
function Je(t, e, n) {
  return Math.abs(Fe(e, n, t)) <= 1e-9 && t.x >= Math.min(e.x, n.x) - 1e-9 && t.x <= Math.max(e.x, n.x) + 1e-9 && t.y >= Math.min(e.y, n.y) - 1e-9 && t.y <= Math.max(e.y, n.y) + 1e-9;
}
function Fa(t, e, n, r) {
  const o = Fe(t, e, n), i = Fe(t, e, r), c = Fe(n, r, t), a = Fe(n, r, e);
  return (o > 0 && i < 0 || o < 0 && i > 0) && (c > 0 && a < 0 || c < 0 && a > 0) ? !0 : Math.abs(o) <= 1e-9 && Je(n, t, e) || Math.abs(i) <= 1e-9 && Je(r, t, e) || Math.abs(c) <= 1e-9 && Je(t, n, r) || Math.abs(a) <= 1e-9 && Je(e, n, r);
}
function Vr(t, e, n, r) {
  return Fa(t, e, n, r) ? 0 : Math.min(
    qt(t.x, t.y, n.x, n.y, r.x, r.y),
    qt(e.x, e.y, n.x, n.y, r.x, r.y),
    qt(n.x, n.y, t.x, t.y, e.x, e.y),
    qt(r.x, r.y, t.x, t.y, e.x, e.y)
  );
}
function tr(t, e, n, r) {
  const o = dn(t.x, e.x - t.x, n.minX - r, n.maxX + r), i = dn(t.y, e.y - t.y, n.minY - r, n.maxY + r);
  return vn(o, i) !== null;
}
function Wa(t, e, n, r, o, i, c) {
  const a = 8 / o;
  if (t.type === "arrow") {
    const v = r + (t.strokeWidth ?? 2.5) / o / 2 + a, p = jt(t, i, c), u = [];
    if (p.routing === "orthogonal" && p.pathPoints && p.pathPoints.length > 1)
      for (let d = 1; d < p.pathPoints.length; d++)
        u.push([p.pathPoints[d - 1], p.pathPoints[d]]);
    else if (p.bend === 0)
      u.push([p.start, p.end]);
    else {
      let d = p.start;
      for (let h = 1; h <= 16; h++) {
        const k = Ie(h / 16, p.start, p.control, p.end);
        u.push([d, k]), d = k;
      }
    }
    return u.some(([d, h]) => Vr(e, n, d, h) <= v);
  }
  const m = ln(t, e.x, e.y), g = ln(t, n.x, n.y), s = Wt(t);
  if (t.type !== "frame") return tr(m, g, s, r + a);
  const C = r + a, l = [
    { x: s.minX, y: s.minY },
    { x: s.maxX, y: s.minY },
    { x: s.maxX, y: s.maxY },
    { x: s.minX, y: s.maxY }
  ];
  for (let v = 0; v < l.length; v++)
    if (Vr(m, g, l[v], l[(v + 1) % l.length]) <= C) return !0;
  const x = { minX: s.minX, minY: s.minY - 28 / o, maxX: s.maxX, maxY: s.minY };
  return tr(m, g, x, r);
}
function dr(t, e, n, r, o) {
  const i = [], c = Math.max(o, 0.1), a = r / c, m = new Set(t.map((s) => s.id)), g = new Map(t.map((s) => [s.id, s]));
  for (const s of t) {
    if (s.locked) {
      i.push(s);
      continue;
    }
    if (s.type !== "draw" || !s.points) {
      if (Wa(s, e, n, a, c, g, t)) continue;
      i.push(s);
      continue;
    }
    const l = (s.drawMode ?? "pen") === "highlighter" ? (s.strokeWidth ?? 3) * 2.5 : s.strokeWidth ?? 3, x = a + l / 2, v = Wt(s);
    if (!tr(e, n, v, x)) {
      i.push(s);
      continue;
    }
    if (s.points.length === 0) {
      i.push(s);
      continue;
    }
    if (s.points.length === 1) {
      const [k, f] = s.points[0];
      qt(k, f, e.x, e.y, n.x, n.y) > x && i.push(s);
      continue;
    }
    const p = [];
    let u = [], d = !1;
    const h = () => {
      u.length > 1 && p.push(u), u = [];
    };
    for (let k = 1; k < s.points.length; k++) {
      const f = s.points[k - 1], y = s.points[k], b = La(f, y, e, n, x);
      if (!b) {
        u.length === 0 && Se(u, f), Se(u, y);
        continue;
      }
      d = !0, b.start > 1e-9 && (u.length === 0 && Se(u, f), Se(u, Gr(f, y, b.start))), h(), b.end < 1 - 1e-9 && (Se(u, Gr(f, y, b.end)), Se(u, y));
    }
    if (h(), !d) {
      i.push(s);
      continue;
    }
    p.forEach((k, f) => {
      const y = f === 0 ? s.id : Da(s.id, m);
      i.push(Ta(s, y, k));
    });
  }
  return i;
}
function Oa(t, e, n, r, o) {
  return dr(t, { x: e, y: n }, { x: e, y: n }, r, o);
}
function _a(t, e, n) {
  const r = 6 / n;
  let o = null, i = null;
  const c = [], a = [t.minX, (t.minX + t.maxX) / 2, t.maxX], m = [t.minY, (t.minY + t.maxY) / 2, t.maxY];
  for (const g of e) {
    const s = pt(g), C = [s.minX, (s.minX + s.maxX) / 2, s.maxX], l = [s.minY, (s.minY + s.maxY) / 2, s.maxY];
    for (const x of a) for (const v of C) {
      const p = v - x;
      Math.abs(p) <= r && (!o || Math.abs(p) < Math.abs(o.delta)) && (o = { delta: p, at: v });
    }
    for (const x of m) for (const v of l) {
      const p = v - x;
      Math.abs(p) <= r && (!i || Math.abs(p) < Math.abs(i.delta)) && (i = { delta: p, at: v });
    }
  }
  return o && c.push({ x1: o.at, y1: t.minY - 1e3, x2: o.at, y2: t.maxY + 1e3 }), i && c.push({ x1: t.minX - 1e3, y1: i.at, x2: t.maxX + 1e3, y2: i.at }), { dx: (o == null ? void 0 : o.delta) ?? 0, dy: (i == null ? void 0 : i.delta) ?? 0, guides: c };
}
const Aa = 14, Ba = (t) => t.type === "draw" || t.type === "arrow";
function Ha(t) {
  const e = [];
  let n = null;
  return t.forEach((r, o) => {
    if (!Ba(r)) {
      n = null;
      return;
    }
    n || (n = { zIndex: o + 1, shapes: [] }, e.push(n)), n.shapes.push(r);
  }), e;
}
function Ka({
  visiblePaintOrder: t,
  selected: e,
  shapeById: n,
  allShapes: r,
  camera: o,
  interaction: i,
  eraserPos: c,
  guides: a,
  marquee: m,
  lasso: g,
  strokeColorOf: s
}) {
  const C = `scale(${o.z}) translate(${-o.x}, ${-o.y})`, l = (x) => {
    if (x.type === "draw" && x.points) {
      const S = x.drawMode ?? "pen", E = x.strokeWidth ?? 3, D = s(x), N = To(x, o.z), L = e.has(x.id) && /* @__PURE__ */ z(
        "path",
        {
          "data-canvas-selection-halo": x.id,
          d: N.d,
          fill: "none",
          stroke: J.blue,
          strokeOpacity: 0.35,
          strokeWidth: (N.filled ? 0 : N.width) + 6 / o.z,
          strokeLinecap: "round",
          strokeLinejoin: "round"
        },
        `${x.id}-halo`
      );
      return /* @__PURE__ */ j(ut.Fragment, { children: [
        L,
        /* @__PURE__ */ z(
          "path",
          {
            "data-canvas-vector-shape-id": x.id,
            "data-canvas-vector-shape-type": "draw",
            "data-canvas-draw-mode": S,
            "data-canvas-stroke-width": E,
            "data-canvas-ink-style": x.inkStyle ?? "smoothed",
            d: N.d,
            fill: N.filled ? D : "none",
            stroke: N.filled ? "none" : D,
            strokeWidth: N.width,
            strokeOpacity: S === "highlighter" ? 0.35 : void 0,
            fillOpacity: S === "highlighter" ? 0.35 : void 0,
            strokeLinecap: "round",
            strokeLinejoin: "round"
          }
        )
      ] }, x.id);
    }
    if (x.type !== "arrow") return null;
    const v = e.has(x.id) ? J.blue : s(x), p = jt(x, n, r), u = x.strokeWidth ?? 2.5, d = u / o.z, h = Math.max(10, 8 + u * 2), k = Math.max(4, 2 + u), f = h / o.z, y = k / o.z, b = p.routing === "orthogonal" && p.pathPoints ? p.pathPoints : null, M = b && b.length > 1;
    let $, w;
    if (M)
      $ = Vn(b), w = zo(b);
    else if (p.routing === "curved") {
      $ = `M ${p.start.x} ${p.start.y} Q ${p.control.x} ${p.control.y} ${p.end.x} ${p.end.y}`;
      const S = Ie(0.94, p.start, p.control, p.end);
      w = Math.atan2(p.end.y - S.y, p.end.x - S.x);
    } else
      $ = `M ${p.start.x} ${p.start.y} L ${p.end.x} ${p.end.y}`, w = Math.atan2(p.end.y - p.start.y, p.end.x - p.start.x);
    const I = M && b.length >= 2 ? _e(b[0], b[1]) : p.routing === "orthogonal" && p.start.side ? p.start.side === "e" ? 0 : p.start.side === "w" ? Math.PI : p.start.side === "s" ? Math.PI / 2 : -Math.PI / 2 : _e(p.start, p.end), Y = x.strokeStyle === "dashed" ? `${8 / o.z} ${5 / o.z}` : x.strokeStyle === "dotted" ? `${1.5 / o.z} ${4 / o.z}` : void 0, X = (S, E, D, N) => S === "dot" ? /* @__PURE__ */ z("circle", { "data-canvas-arrow-dot-radius": k, cx: E, cy: D, r: y, fill: v }) : S === "none" ? null : /* @__PURE__ */ z(
      "polygon",
      {
        "data-canvas-arrowhead-size": h,
        points: `${E},${D} ${E - f * Math.cos(N - 0.4)},${D - f * Math.sin(N - 0.4)} ${E - f * Math.cos(N + 0.4)},${D - f * Math.sin(N + 0.4)}`,
        fill: v
      }
    );
    return /* @__PURE__ */ j("g", { "data-canvas-vector-shape-id": x.id, "data-canvas-vector-shape-type": "arrow", "data-canvas-routing": p.routing, "data-canvas-stroke-width": u, children: [
      /* @__PURE__ */ z("path", { d: $, fill: "none", stroke: v, strokeWidth: d, strokeLinecap: "round", strokeLinejoin: "round", strokeDasharray: Y }),
      X(x.arrowEnd ?? "arrow", p.end.x, p.end.y, w),
      X(x.arrowStart ?? "none", p.start.x, p.start.y, I + Math.PI)
    ] }, x.id);
  };
  return /* @__PURE__ */ j(Et, { children: [
    Ha(t).map((x) => /* @__PURE__ */ z("svg", { "data-canvas-vector-run": "true", className: "absolute inset-0 w-full h-full pointer-events-none overflow-visible", style: { zIndex: x.zIndex }, children: /* @__PURE__ */ z("g", { transform: C, children: x.shapes.map(l) }) }, `run-${x.shapes[0].id}`)),
    /* @__PURE__ */ z("svg", { "data-canvas-vector-overlay": "true", className: "absolute inset-0 w-full h-full pointer-events-none overflow-visible", style: { zIndex: t.length + 2 }, children: /* @__PURE__ */ j("g", { transform: C, children: [
      i.kind === "connect" && i.fromId !== void 0 && i.toX !== void 0 && i.toY !== void 0 && (() => {
        const x = n.get(i.fromId);
        if (!x) return null;
        const v = ye(x, i.toX, i.toY), p = i.hoverId ? n.get(i.hoverId) : null, u = p ? ye(p, v.x, v.y) : { x: i.toX, y: i.toY }, d = p ? Co(v, u, Fo(r, { id: "__preview" }, x.id, p.id)) : [v, u];
        return /* @__PURE__ */ j("g", { children: [
          /* @__PURE__ */ z("path", { d: Vn(d), stroke: J.blue, strokeWidth: 2 / o.z, strokeDasharray: `${5 / o.z} ${4 / o.z}` }),
          p ? /* @__PURE__ */ z("rect", { x: pt(p).minX - 3 / o.z, y: pt(p).minY - 3 / o.z, width: pt(p).maxX - pt(p).minX + 6 / o.z, height: pt(p).maxY - pt(p).minY + 6 / o.z, fill: "none", stroke: J.blue, strokeWidth: 2 / o.z, rx: 6 / o.z }) : /* @__PURE__ */ z("circle", { cx: u.x, cy: u.y, r: 5 / o.z, fill: J.blue })
        ] });
      })(),
      c && /* @__PURE__ */ z("circle", { cx: c.x, cy: c.y, r: Aa / o.z, fill: J.roseSoft, stroke: J.rose, strokeWidth: 1 / o.z }),
      a.map((x, v) => /* @__PURE__ */ z("line", { x1: x.x1, y1: x.y1, x2: x.x2, y2: x.y2, stroke: J.pink, strokeWidth: 1 / o.z, strokeDasharray: `${4 / o.z} ${4 / o.z}` }, `guide-${v}`)),
      m && /* @__PURE__ */ z("rect", { x: Math.min(m.startX, m.curX), y: Math.min(m.startY, m.curY), width: Math.abs(m.curX - m.startX), height: Math.abs(m.curY - m.startY), fill: J.marqueeFill, stroke: J.blue, strokeWidth: 1 / o.z }),
      g && g.points.length > 1 && /* @__PURE__ */ z(
        "polygon",
        {
          "data-canvas-lasso": "true",
          points: g.points.map((x) => `${x.x},${x.y}`).join(" "),
          fill: J.marqueeFill,
          stroke: J.blue,
          strokeWidth: 1.5 / o.z,
          strokeDasharray: `${5 / o.z} ${4 / o.z}`,
          strokeLinejoin: "round"
        }
      )
    ] }) })
  ] });
}
const ja = 0.1, Ua = 4, ur = 14, Ra = 4, un = ["note", "card", "rect", "ellipse", "text", "image", "triangle", "diamond", "hexagon", "star", "frame"], Ga = ["sans", "serif", "mono", "gothic", "korean", "chosunmyjo", "hdhyundai", "custom"], Va = /* @__PURE__ */ new Set([
  "serif",
  "sans-serif",
  "monospace",
  "cursive",
  "fantasy",
  "system-ui",
  "ui-serif",
  "ui-sans-serif",
  "ui-monospace",
  "emoji",
  "math",
  "fangsong"
]), qa = [
  "Arial",
  "Arial Black",
  "Calibri",
  "Cambria",
  "Candara",
  "Comic Sans MS",
  "Consolas",
  "Courier New",
  "D2Coding",
  "Georgia",
  "Helvetica",
  "Malgun Gothic",
  "Meiryo",
  "Noto Sans KR",
  "Noto Serif KR",
  "Noto Serif",
  "Nanum Gothic",
  "NanumMyeongjo",
  "Pretendard",
  "Segoe UI",
  "Times New Roman",
  "Verdana",
  "Apple SD Gothic Neo",
  "Dotum",
  "Gulim",
  "조선일보명조",
  "HD현대체",
  "Batang",
  "Gungsuh",
  "GungsuhChe",
  "Tahoma",
  "Trebuchet MS",
  "Verdana",
  "Yu Gothic"
];
function gn(t) {
  return t.replace(/[\u0000-\u001f\u007f]/g, "").replace(/[{}\\]/g, "").trim().slice(0, 120);
}
function Wo(t) {
  return Va.has(t.trim().toLowerCase());
}
function Oo(t) {
  const e = gn(t);
  return e ? Wo(e) ? e : `"${e.replace(/"/g, '\\"')}"` : "";
}
function Za(t) {
  return gn(t).split(",").map((e) => e.trim()).filter(Boolean).map(Oo).filter(Boolean).join(", ");
}
function _o(t) {
  return gn(t).split(",").map((e) => e.trim().replace(/^["']|["']$/g, "")).filter(Boolean).join(", ").slice(0, 120);
}
function Te(t) {
  return t.split(",").map((e) => gn(e).replace(/^["']|["']$/g, "")).filter(Boolean).filter((e) => !Wo(e));
}
const cn = Array.from(/* @__PURE__ */ new Set([
  ...qa,
  ...Te(Vt.sans.stack),
  ...Te(Vt.serif.stack),
  ...Te(Vt.mono.stack),
  ...Te(Vt.gothic.stack),
  ...Te(Vt.korean.stack)
]));
function Qa() {
  if (typeof document > "u" || !("fonts" in document) || typeof document.fonts.check != "function")
    return cn;
  const t = cn.filter((e) => {
    const n = Oo(e);
    return n ? document.fonts.check(`12px ${n}`) : !1;
  });
  return t.length > 0 ? t : cn;
}
const Ja = {
  note: 14,
  card: 16,
  text: 20,
  rect: 14,
  ellipse: 14,
  frame: 13,
  arrow: 12
}, tc = 24, ec = 28, Ao = 720;
function Ft(t) {
  return t.fontSize ?? Ja[t.type] ?? 14;
}
function Nt(t) {
  var e;
  if (!t.fontFamily) return Vt.sans.stack;
  if (t.fontFamily === "custom") {
    let n = "";
    try {
      n = _o(Li(t.customFontFamily ?? ""));
    } catch {
    }
    return Za(n) || Vt.sans.stack;
  }
  return ((e = Vt[t.fontFamily]) == null ? void 0 : e.stack) ?? Vt.sans.stack;
}
function Dt(t) {
  return t.textAlign ? t.textAlign : ["note", "rect", "ellipse", "triangle", "diamond", "hexagon", "star"].includes(t.type) ? "center" : "left";
}
function nc(t) {
  return t === "serif" || t === "mono" || t === "sans" || t === "custom" || t === "gothic" || t === "korean" || t === "chosunmyjo" || t === "hdhyundai" ? t : "sans";
}
function rc(t) {
  var e, n, r;
  if ((e = t.html) != null && e.includes('<ul data-list-style="dash">')) return "dash";
  if ((n = t.html) != null && n.includes("<ul>")) return "bullet";
  if ((r = t.html) != null && r.includes("<ol>")) return "number";
}
function oc(t, e) {
  return {
    w: Math.min(Ao, Math.max(tc, Math.ceil(t))),
    h: Math.max(ec, Math.ceil(e))
  };
}
function ic(t, e) {
  const n = t.cloneNode(!0);
  n.removeAttribute("id"), n.removeAttribute("role"), n.removeAttribute("aria-label"), n.removeAttribute("aria-multiline"), n.removeAttribute("contenteditable"), n.removeAttribute("data-seeded"), n.innerHTML = mn(t.innerHTML), (n.textContent || "").length === 0 && (n.innerHTML = "&nbsp;"), Object.assign(n.style, {
    position: "absolute",
    left: "-10000px",
    top: "-10000px",
    width: "max-content",
    minWidth: "0",
    maxWidth: `${Ao}px`,
    height: "auto",
    minHeight: "0",
    maxHeight: "none",
    margin: "0",
    padding: "0",
    border: "0",
    outline: "0",
    boxSizing: "content-box",
    visibility: "hidden",
    pointerEvents: "none",
    whiteSpace: "pre-wrap",
    overflow: "visible",
    overflowWrap: "break-word",
    wordBreak: "normal",
    fontSize: `${Ft(e)}px`,
    fontFamily: Nt(e)
  }), document.body.appendChild(n);
  const r = n.getBoundingClientRect();
  return n.remove(), oc(r.width, r.height);
}
const Bo = 11;
function ac(t, e, n, r, o) {
  const i = Math.max(1, r);
  if (e.width <= 0 || e.height <= 0 || t.trim() === "") return n;
  const c = (g) => {
    const s = o(t, e.width, g);
    return s.width <= e.width && s.height <= e.height;
  };
  if (c(n)) return n;
  if (!c(i)) return i;
  let a = i, m = n;
  for (; m - a > 0.5; ) {
    const g = (a + m) / 2;
    c(g) ? a = g : m = g;
  }
  return Math.floor(a * 10) / 10;
}
const cc = 200, tn = /* @__PURE__ */ new Map();
function sc(t, e, n, r) {
  if (typeof document > "u") return { width: 0, height: 0 };
  const o = document.createElement("div");
  o.className = "canvas-rich-text", Object.assign(o.style, {
    position: "absolute",
    left: "-10000px",
    top: "-10000px",
    width: `${n}px`,
    height: "auto",
    margin: "0",
    padding: "0",
    border: "0",
    boxSizing: "content-box",
    visibility: "hidden",
    pointerEvents: "none",
    whiteSpace: "pre-wrap",
    overflowWrap: "break-word",
    fontSize: `${r}px`,
    fontFamily: e,
    lineHeight: "1.35"
  });
  try {
    o.innerHTML = t ? mn(t) : "&nbsp;";
  } catch {
    o.innerHTML = "&nbsp;";
  }
  document.body.appendChild(o);
  const i = o.getBoundingClientRect();
  return o.remove(), { width: i.width, height: i.height };
}
function Ho(t) {
  const e = Ft(t);
  if (t.type !== "note") return e;
  const n = Math.max(0, t.w - 24), r = Math.max(0, t.h - 24), o = `${t.fontFamily ?? "sans"}|${t.customFontFamily ?? ""}|${t.textAlign ?? ""}|${t.html ?? ""}|${t.text ?? ""}|${t.w}x${t.h}|${e}`, i = tn.get(o);
  if (i !== void 0) return i;
  const c = Nt(t), a = t.html ? t.html : Gt(t.text ?? "").replace(/\n/g, "<br>"), m = ac(
    a,
    { width: n, height: r },
    e,
    Bo,
    (g, s, C) => sc(g, c, s, C)
  );
  return tn.size >= cc && tn.clear(), tn.set(o, m), m;
}
const lc = /* @__PURE__ */ new Set(["note", "card", "text", "rect", "ellipse", "triangle", "diamond", "hexagon", "star", "frame", "arrow"]);
function dc({
  visiblePaintOrder: t,
  selected: e,
  editingId: n,
  camera: r,
  shapeById: o,
  allShapes: i,
  peerCursors: c,
  hoveredShapeId: a,
  dotsEnabled: m,
  isDarkMode: g,
  renderEditor: s,
  renderShapeBody: C,
  setEditingId: l,
  onBendHandleDown: x,
  onOrthogonalSegmentHandleDown: v,
  onResizeHandleDown: p,
  onRotateHandleDown: u,
  onSelectionRotateHandleDown: d,
  onConnectHandleDown: h,
  onArrowEndpointDown: k
}) {
  return /* @__PURE__ */ j(Et, { children: [
    t.map((f, y) => {
      const b = { zIndex: y + 1, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` };
      if (f.type === "draw") return null;
      if (f.type === "arrow") {
        const w = jt(f, o, i), I = w.routing === "orthogonal" && w.pathPoints ? sr(w.pathPoints) : w.routing === "curved" ? Ie(0.5, w.start, w.control, w.end) : { x: (w.start.x + w.end.x) / 2, y: (w.start.y + w.end.y) / 2 }, Y = n === f.id, X = pn(f), S = e.has(f.id), E = Ye(f).trim(), D = X || (S ? "관계 입력" : "");
        return !D && !Y ? null : /* @__PURE__ */ z("div", { "data-canvas-paint-id": f.id, className: "absolute top-0 left-0 origin-top-left", style: b, children: /* @__PURE__ */ z("div", { "data-canvas-arrow-label-hit-area": !0, className: "absolute flex items-center justify-center", style: { left: I.x - 90, top: I.y - 18, width: 180, height: 36 }, onDoubleClick: (N) => {
          N.stopPropagation(), l(f.id);
        }, children: (D || Y) && /* @__PURE__ */ z(
          "div",
          {
            "data-canvas-arrow-label": "true",
            "aria-label": E ? `관계 설명: ${E}` : "관계 설명 입력",
            title: Y ? void 0 : E ? "더블클릭하여 관계 설명 편집" : "더블클릭하여 관계 입력",
            className: `px-3 py-1 rounded-full border-2 shadow-sm ${g ? "bg-slate-900 border-slate-600 text-slate-100" : "bg-white border-slate-300 text-slate-800"}`,
            style: {
              fontSize: Ft(f),
              fontFamily: Nt(f),
              maxWidth: "100%",
              minWidth: Y ? 120 / r.z : void 0,
              minHeight: Y ? 28 / r.z : void 0,
              color: f.textColor
            },
            children: Y ? s("text-center whitespace-nowrap") : /* @__PURE__ */ z("span", { dangerouslySetInnerHTML: { __html: D } }, "canvas-view")
          }
        ) }) }, f.id);
      }
      const M = e.has(f.id), $ = Wt(f);
      return /* @__PURE__ */ z("div", { "data-canvas-paint-id": f.id, className: "absolute top-0 left-0 origin-top-left", style: b, children: /* @__PURE__ */ z(
        "div",
        {
          "data-canvas-locked": f.locked ? "true" : void 0,
          "data-canvas-shape-id": f.id,
          "data-canvas-shape-type": f.type,
          "data-canvas-selected": M ? "true" : void 0,
          "data-canvas-text-align": Dt(f),
          "data-canvas-text-color": f.textColor,
          "data-canvas-font-size": Ft(f),
          "data-canvas-font-family": f.fontFamily === "custom" ? f.customFontFamily ?? "custom" : f.fontFamily ?? "sans",
          "data-canvas-manual-size": f.manualSize ? "true" : void 0,
          "data-canvas-group-id": f.groupId,
          "data-canvas-list-kind": rc(f),
          onDoubleClick: (w) => {
            w.stopPropagation(), !f.locked && lc.has(f.type) && l(f.id);
          },
          "data-canvas-x": f.x,
          "data-canvas-y": f.y,
          "data-canvas-width": f.w,
          "data-canvas-height": f.h,
          className: "absolute",
          style: { left: $.minX, top: $.minY, width: $.maxX - $.minX, height: $.maxY - $.minY, transform: f.rotation ? `rotate(${f.rotation}rad)` : void 0, transformOrigin: "center" },
          children: C(f)
        }
      ) }, f.id);
    }),
    e.size === 1 && t.filter((f) => f.type !== "draw" && f.type !== "arrow" && !f.locked && e.has(f.id)).map((f) => {
      const y = Wt(f);
      return /* @__PURE__ */ z("div", { "data-canvas-selection-id": f.id, className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ j("div", { className: "absolute", style: { left: y.minX, top: y.minY, width: y.maxX - y.minX, height: y.maxY - y.minY, transform: f.rotation ? `rotate(${f.rotation}rad)` : void 0, transformOrigin: "center" }, children: [
        /* @__PURE__ */ z("div", { "data-canvas-selection-box": "true", className: "absolute -inset-0.5 pointer-events-none", style: { outline: `${2 / r.z}px solid ${J.blue}` } }),
        /* @__PURE__ */ j(Et, { children: [
          ["nw", "ne", "sw", "se"].map((b) => /* @__PURE__ */ z("div", { "data-canvas-resize-handle": b, onPointerDown: (M) => p(M, f, b), className: "absolute pointer-events-auto z-20 bg-white border-2 border-blue-600 rounded-sm", style: { width: 10 / r.z, height: 10 / r.z, cursor: `${b}-resize`, left: b.includes("w") ? -5 / r.z : void 0, right: b.includes("e") ? -5 / r.z : void 0, top: b.includes("n") ? -5 / r.z : void 0, bottom: b.includes("s") ? -5 / r.z : void 0 } }, b)),
          /* @__PURE__ */ z("div", { onPointerDown: (b) => u(b, f), "data-canvas-rotate-handle": "shape", title: "드래그해서 회전 (Shift로 15도 단위)", className: "absolute pointer-events-auto z-20 bg-blue-600 rounded-full", style: { width: 16 / r.z, height: 16 / r.z, left: "50%", marginLeft: -8 / r.z, top: -32 / r.z, cursor: "grab", touchAction: "none" } })
        ] })
      ] }) }, `selection-${f.id}`);
    }),
    (e.size > 1 || i.some((f) => f.type === "draw" && e.has(f.id))) && (() => {
      const f = i.filter((M) => e.has(M.id));
      if (f.length === 0) return null;
      const y = f.some((M) => !M.locked), b = f.reduce((M, $) => {
        const w = pt($);
        return {
          minX: Math.min(M.minX, w.minX),
          minY: Math.min(M.minY, w.minY),
          maxX: Math.max(M.maxX, w.maxX),
          maxY: Math.max(M.maxY, w.maxY)
        };
      }, pt(f[0]));
      return /* @__PURE__ */ z("div", { "data-canvas-selection-group": "true", className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ z("div", { className: "absolute", style: { left: b.minX, top: b.minY, width: b.maxX - b.minX, height: b.maxY - b.minY, outline: `${2 / r.z}px solid ${J.blue}` }, children: y && /* @__PURE__ */ z("div", { "data-canvas-rotate-handle": "selection", onPointerDown: d, title: "드래그해서 회전 (Shift로 15도 단위)", className: "absolute pointer-events-auto bg-blue-600 rounded-full", style: { width: 16 / r.z, height: 16 / r.z, left: "50%", marginLeft: -8 / r.z, top: -32 / r.z, cursor: "grab", touchAction: "none" } }) }) });
    })(),
    m !== !1 && t.filter((f) => un.includes(f.type) && (e.has(f.id) || f.id === a || f.locked)).map((f) => {
      const y = Wt(f), b = y.maxX - y.minX, M = y.maxY - y.minY, $ = Math.min(40 / r.z, Math.max(16 / r.z, Math.min(b, M) * 0.6)), w = 10 / r.z;
      return /* @__PURE__ */ z("div", { className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ z("div", { className: "absolute", style: { left: y.minX, top: y.minY, width: b, height: M, transform: f.rotation ? `rotate(${f.rotation}rad)` : void 0, transformOrigin: "center" }, children: ["n", "s", "w", "e"].map((I) => {
        const Y = I === "n" ? { left: "50%", top: -$ / 2, marginLeft: -$ / 2 } : I === "s" ? { left: "50%", bottom: -$ / 2, marginLeft: -$ / 2 } : I === "w" ? { top: "50%", left: -$ / 2, marginTop: -$ / 2 } : { top: "50%", right: -$ / 2, marginTop: -$ / 2 };
        return /* @__PURE__ */ z(
          "div",
          {
            "data-canvas-connect-dot": I,
            onPointerDown: (X) => h(X, f),
            title: "드래그해서 연결 (관계 생성)",
            className: "absolute pointer-events-auto z-20 flex items-center justify-center",
            style: { ...Y, width: $, height: $, cursor: "crosshair" },
            children: /* @__PURE__ */ z("div", { className: "rounded-full bg-blue-600 border-2 border-white shadow-sm", style: { width: w, height: w } })
          },
          `dot-${I}`
        );
      }) }) }, `connect-${f.id}`);
    }),
    e.size === 1 && i.filter((f) => f.type === "arrow" && !f.locked && e.has(f.id)).map((f) => {
      const y = jt(f, o, i), b = (M, $) => ({
        left: (M.x - r.x) * r.z - $ / 2,
        top: (M.y - r.y) * r.z - $ / 2
      });
      return /* @__PURE__ */ j(ut.Fragment, { children: [
        y.routing === "orthogonal" && y.pathPoints && y.pathPoints.length > 2 ? y.pathPoints.slice(0, -1).map((M, $) => {
          var Y;
          const w = (Y = y.pathPoints) == null ? void 0 : Y[$ + 1];
          if (!w) return null;
          const I = { x: (M.x + w.x) / 2, y: (M.y + w.y) / 2 };
          return /* @__PURE__ */ z("div", { "data-canvas-arrow-segment-handle": $, onPointerDown: (X) => v(X, f, $), title: "드래그해서 직각선 구간 이동", className: "absolute z-50 pointer-events-auto rounded-sm bg-white border-2 border-blue-600", style: { zIndex: t.length + 3, width: 12, height: 12, ...b(I, 12), cursor: M.x === w.x ? "ew-resize" : "ns-resize" } }, `segment-${$}`);
        }) : y.routing === "curved" && /* @__PURE__ */ z("div", { "data-canvas-arrow-bend-handle": !0, onPointerDown: (M) => x(M, f), title: "드래그해서 곡선 휘기", className: "absolute z-50 pointer-events-auto rounded-full bg-white border-2 border-blue-600", style: { zIndex: t.length + 3, width: 10, height: 10, left: (y.start.x + y.end.x) / 2 * r.z - r.x * r.z - 5, top: (y.start.y + y.end.y) / 2 * r.z - r.y * r.z - 10, cursor: "grab" } }),
        ["start", "end"].map((M) => {
          const $ = M === "start" ? y.start : y.end;
          return /* @__PURE__ */ z("div", { "data-canvas-arrow-endpoint": M, onPointerDown: (w) => k(w, f, M), title: "드래그해서 끝점 이동 (노드 위에 놓으면 연결)", className: "absolute z-50 pointer-events-auto bg-white border-2 border-blue-600 rounded-full", style: { zIndex: t.length + 3, width: 12, height: 12, ...b($, 12), cursor: "grab" } }, M);
        })
      ] }, `arrow-handles-${f.id}`);
    }),
    i.filter((f) => f.locked).map((f) => {
      const y = Wt(f);
      return /* @__PURE__ */ z("div", { "data-canvas-lock-badge": f.id, title: "잠김", "aria-label": "잠긴 개체", className: "absolute pointer-events-none z-40", style: { zIndex: t.length + 4, left: (y.maxX - r.x) * r.z - 18, top: (y.minY - r.y) * r.z + 2 }, children: /* @__PURE__ */ j("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: g ? "#cbd5e1" : "#475569", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
        /* @__PURE__ */ z("rect", { x: "5", y: "11", width: "14", height: "9", rx: "2", fill: g ? "#1e293b" : "#fff" }),
        /* @__PURE__ */ z("path", { d: "M8 11V7a4 4 0 0 1 8 0v4" })
      ] }) }, `lock-badge-${f.id}`);
    }),
    c == null ? void 0 : c.map((f) => /* @__PURE__ */ j("div", { className: "absolute pointer-events-none z-40", style: { zIndex: t.length + 4, left: (f.x - r.x) * r.z, top: (f.y - r.y) * r.z, transform: "translate(-2px, -2px)" }, children: [
      /* @__PURE__ */ z("svg", { width: "20", height: "24", viewBox: "0 0 20 24", children: /* @__PURE__ */ z("path", { d: "M 1 1 L 1 18 L 6 13 L 9 20 L 12 19 L 9 12 L 15 12 Z", fill: f.color, stroke: J.white, strokeWidth: "1.5", strokeLinejoin: "round" }) }),
      /* @__PURE__ */ z("div", { className: "mt-1 px-1.5 py-0.5 rounded text-[11px] font-medium text-white whitespace-nowrap", style: { background: f.color }, children: f.name })
    ] }, f.id))
  ] });
}
function uc(t, e, n, r, o) {
  var M;
  const i = ct(null), [c, a] = dt({ width: 380, height: 260 });
  ne(() => {
    const $ = i.current;
    if (!$) return;
    const w = () => {
      const Y = Math.max(1, Math.ceil($.getBoundingClientRect().width)), X = Math.max(1, Math.ceil($.getBoundingClientRect().height));
      a((S) => S.width === Y && S.height === X ? S : { width: Y, height: X });
    };
    if (w(), typeof ResizeObserver > "u") return;
    const I = new ResizeObserver(w);
    return I.observe($), () => I.disconnect();
  }, [t, n, e]);
  const m = c.width, g = c.height, s = e.reduce(($, w) => {
    const I = pt(w);
    return {
      minX: Math.min($.minX, I.minX),
      minY: Math.min($.minY, I.minY),
      maxX: Math.max($.maxX, I.maxX),
      maxY: Math.max($.maxY, I.maxY)
    };
  }, pt(t)), C = (s.minX - r.x) * r.z, l = (s.minY - r.y) * r.z, x = (s.maxX - r.x) * r.z, v = (s.maxY - r.y) * r.z, p = Math.max(8, o.width - m - 8), u = Math.max(8, o.height - g - 8), d = ($, w) => ({ left: Math.min(Math.max(8, $), p), top: Math.min(Math.max(8, w), u) }), h = [
    d((C + x) / 2 - m / 2, l - g - 12),
    d((C + x) / 2 - m / 2, v + 12),
    d((o.width - m) / 2, 12),
    d(C - m - 12, l + (v - l - g) / 2),
    d(x + 12, l + (v - l - g) / 2)
  ], k = n.map(($) => {
    const w = pt($);
    return { left: (w.minX - r.x) * r.z, top: (w.minY - r.y) * r.z, right: (w.maxX - r.x) * r.z, bottom: (w.maxY - r.y) * r.z };
  });
  if (t.type === "arrow") {
    const $ = jt(t, new Map(n.map((X) => [X.id, X])), n), w = $.routing === "orthogonal" && $.pathPoints ? sr($.pathPoints) : { x: ($.start.x + $.end.x) / 2, y: ($.start.y + $.end.y) / 2 }, I = 180 * r.z, Y = 36 * r.z;
    k.push({
      left: (w.x - r.x) * r.z - I / 2,
      top: (w.y - r.y) * r.z - Y / 2,
      right: (w.x - r.x) * r.z + I / 2,
      bottom: (w.y - r.y) * r.z + Y / 2
    });
  }
  const f = h[0], y = ($, w) => {
    const I = Math.max(0, Math.min($.left + m, w.right) - Math.max($.left, w.left)), Y = Math.max(0, Math.min($.top + g, w.bottom) - Math.max($.top, w.top));
    return I * Y;
  }, b = ((M = h.map(($) => ({
    candidate: $,
    overlap: k.reduce((w, I) => w + y($, I), 0),
    distance: Math.hypot($.left - f.left, $.top - f.top)
  })).sort(($, w) => $.overlap - w.overlap || $.distance - w.distance)[0]) == null ? void 0 : M.candidate) ?? f;
  return { inspectorRef: i, position: b };
}
function hr(t) {
  var e;
  return t.type === "card" && ((e = t.category) == null ? void 0 : e.toLowerCase()) === "diagram";
}
function hc(t) {
  const e = t.type === "image" ? [] : ["color"];
  return t.type === "arrow" ? e.push("arrow") : t.type !== "image" && t.type !== "draw" && e.push("text"), e.push("arrange"), hr(t) && e.push("diagram"), e;
}
function Cs(t) {
  switch (t) {
    case "sequence":
      return `sequenceDiagram
  participant User
  participant App
  User->>App: Open canvas
  App-->>User: Render diagram`;
    case "class":
      return `classDiagram
  class Canvas {
    +addShape()
    +saveSnapshot()
  }
  class Diagram {
    +source: string
  }
  Canvas --> Diagram`;
    case "flowchart":
    default:
      return `flowchart TD
  Start([Start]) --> Compose[Compose diagram]
  Compose --> Review{Review}
  Review -->|Yes| Share[Share]
  Review -->|Edit| Compose`;
  }
}
const fc = "#3b82f6";
function ge(t, e, n) {
  return Math.min(n, Math.max(e, t));
}
function sn(t) {
  return Math.round(ge(t, 0, 255)).toString(16).padStart(2, "0");
}
function xc(t) {
  const e = t.trim().endsWith("%"), n = Number.parseFloat(t);
  return Number.isFinite(n) ? e ? n * 2.55 : n : 0;
}
function Oe(t) {
  var i, c;
  const e = t.trim().toLowerCase(), n = (i = e.match(/^#([0-9a-f]{3,8})$/i)) == null ? void 0 : i[1];
  if (n)
    return n.length === 3 || n.length === 4 ? `#${n.slice(0, 3).split("").map((a) => `${a}${a}`).join("")}` : `#${n.slice(0, 6)}`;
  const r = (c = e.match(/^rgba?\(([^)]+)\)$/)) == null ? void 0 : c[1];
  if (r) {
    const a = r.split(/[,/\s]+/).filter(Boolean).slice(0, 3).map(xc);
    if (a.length === 3) return `#${a.map(sn).join("")}`;
  }
  return {
    black: "#000000",
    blue: "#0000ff",
    green: "#008000",
    red: "#ff0000",
    white: "#ffffff",
    yellow: "#ffff00"
  }[e] ?? fc;
}
function qr(t) {
  const e = Oe(t).slice(1), n = Number.parseInt(e.slice(0, 2), 16) / 255, r = Number.parseInt(e.slice(2, 4), 16) / 255, o = Number.parseInt(e.slice(4, 6), 16) / 255, i = Math.max(n, r, o), c = Math.min(n, r, o), a = i - c;
  let m = 0;
  return a !== 0 && (i === n ? m = 60 * ((r - o) / a % 6) : i === r ? m = 60 * ((o - n) / a + 2) : m = 60 * ((n - r) / a + 4)), m < 0 && (m += 360), { hue: m, saturation: i === 0 ? 0 : a / i, value: i };
}
function Zr({ hue: t, saturation: e, value: n }) {
  const r = (t % 360 + 360) % 360, o = n * e, i = o * (1 - Math.abs(r / 60 % 2 - 1)), c = n - o;
  let a = 0, m = 0, g = 0;
  return r < 60 ? [a, m, g] = [o, i, 0] : r < 120 ? [a, m, g] = [i, o, 0] : r < 180 ? [a, m, g] = [0, o, i] : r < 240 ? [a, m, g] = [0, i, o] : r < 300 ? [a, m, g] = [i, 0, o] : [a, m, g] = [o, 0, i], `#${sn((a + c) * 255)}${sn((m + c) * 255)}${sn((g + c) * 255)}`;
}
function mc(t, e) {
  return Math.abs(t.hue - e.hue) < 0.01 && Math.abs(t.saturation - e.saturation) < 1e-3 && Math.abs(t.value - e.value) < 1e-3;
}
function Ko({ value: t, onChange: e }) {
  const [n, r] = dt(() => qr(t)), o = ct(null), i = ct(null), c = ct(null);
  It(() => {
    const h = qr(t);
    r((k) => mc(k, h) ? k : h);
  }, [t]);
  const a = (h) => {
    r(h), e(Zr(h));
  }, m = (h) => {
    var M;
    const k = (M = o.current) == null ? void 0 : M.getBoundingClientRect();
    if (!k) return;
    const f = h.clientX - (k.left + k.width / 2), y = h.clientY - (k.top + k.height / 2), b = Math.atan2(y, f) * 180 / Math.PI + 90;
    a({ ...n, hue: (b + 360) % 360 });
  }, g = (h) => {
    var f;
    const k = (f = i.current) == null ? void 0 : f.getBoundingClientRect();
    k && a({
      ...n,
      saturation: ge((h.clientX - k.left) / k.width, 0, 1),
      value: ge(1 - (h.clientY - k.top) / k.height, 0, 1)
    });
  }, s = (h, k) => {
    var f, y;
    k.button !== 0 && k.pointerType !== "touch" || (k.preventDefault(), k.stopPropagation(), c.current = h, (y = (f = k.currentTarget).setPointerCapture) == null || y.call(f, k.pointerId), h === "hue" ? m(k) : g(k));
  }, C = (h) => {
    c.current && (h.preventDefault(), c.current === "hue" ? m(h) : g(h));
  }, l = (h) => {
    var k, f;
    c.current = null;
    try {
      (f = (k = h.currentTarget).releasePointerCapture) == null || f.call(k, h.pointerId);
    } catch {
      return;
    }
  }, x = (n.hue - 90) * Math.PI / 180, v = 53, p = {
    left: 66 + Math.cos(x) * v,
    top: 66 + Math.sin(x) * v
  }, u = Zr({ hue: n.hue, saturation: 1, value: 1 }), d = (h) => a({ ...n, hue: (n.hue + h + 360) % 360 });
  return /* @__PURE__ */ j("div", { className: "canvas-color-wheel", "data-canvas-color-wheel": !0, children: [
    /* @__PURE__ */ j(
      "div",
      {
        ref: o,
        className: "canvas-color-wheel-hue",
        role: "slider",
        "aria-label": "색상 색상환",
        "aria-valuemin": 0,
        "aria-valuemax": 360,
        "aria-valuenow": Math.round(n.hue),
        tabIndex: 0,
        onPointerDown: (h) => s("hue", h),
        onPointerMove: C,
        onPointerUp: l,
        onKeyDown: (h) => {
          (h.key === "ArrowLeft" || h.key === "ArrowDown") && (h.preventDefault(), d(-1)), (h.key === "ArrowRight" || h.key === "ArrowUp") && (h.preventDefault(), d(1));
        },
        children: [
          /* @__PURE__ */ z("div", { className: "canvas-color-wheel-core", style: { background: t } }),
          /* @__PURE__ */ z("span", { className: "canvas-color-wheel-hue-marker", style: { left: p.left, top: p.top } })
        ]
      }
    ),
    /* @__PURE__ */ z(
      "div",
      {
        ref: i,
        className: "canvas-color-wheel-sv",
        role: "slider",
        "aria-label": "채도와 밝기",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(n.saturation * n.value * 100),
        tabIndex: 0,
        style: { backgroundColor: u },
        onPointerDown: (h) => s("sv", h),
        onPointerMove: C,
        onPointerUp: l,
        onKeyDown: (h) => {
          const k = h.shiftKey ? 0.1 : 0.02;
          h.key === "ArrowLeft" && (h.preventDefault(), a({ ...n, saturation: ge(n.saturation - k, 0, 1) })), h.key === "ArrowRight" && (h.preventDefault(), a({ ...n, saturation: ge(n.saturation + k, 0, 1) })), h.key === "ArrowDown" && (h.preventDefault(), a({ ...n, value: ge(n.value - k, 0, 1) })), h.key === "ArrowUp" && (h.preventDefault(), a({ ...n, value: ge(n.value + k, 0, 1) }));
        },
        children: /* @__PURE__ */ z("span", { className: "canvas-color-wheel-sv-marker", style: { left: `${n.saturation * 100}%`, top: `${(1 - n.value) * 100}%` } })
      }
    ),
    /* @__PURE__ */ j("div", { className: "canvas-color-wheel-value", "aria-live": "polite", children: [
      /* @__PURE__ */ z("span", { className: "canvas-color-wheel-preview", style: { background: t }, "aria-hidden": "true" }),
      /* @__PURE__ */ z("span", { children: Oe(t).toUpperCase() })
    ] })
  ] });
}
function pc({ s: t, isDarkMode: e, editing: n, installedFontFamilies: r, patchSelected: o, applyFormat: i, applyList: c, applyCustomFontFamily: a }) {
  const m = Ft(t), g = e ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100";
  return /* @__PURE__ */ j(Et, { children: [
    "      ",
    /* @__PURE__ */ j("div", { className: "flex flex-wrap items-center gap-2 pointer-events-none", children: [
      /* @__PURE__ */ z("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "텍스트" }),
      /* @__PURE__ */ j("label", { title: "글씨 색", className: "pointer-events-auto w-8 h-8 rounded-lg border relative overflow-hidden cursor-pointer flex items-center justify-center text-[11px] font-bold shadow-sm", style: { background: de(t), color: J.white, mixBlendMode: "normal" }, children: [
        /* @__PURE__ */ z("span", { "aria-hidden": "true", children: "A" }),
        /* @__PURE__ */ z("input", { "data-canvas-control": "text-color", type: "color", "aria-label": "글씨 색", value: t.textColor ?? de(t), onChange: (s) => o({ textColor: s.target.value }), className: "absolute inset-0 opacity-0 cursor-pointer" })
      ] }),
      /* @__PURE__ */ j("div", { className: `pointer-events-none flex items-center gap-0.5 px-1 rounded-lg border ${e ? "border-slate-700 bg-slate-950/60" : "border-slate-200 bg-slate-50"}`, children: [
        /* @__PURE__ */ z("span", { className: "px-1 text-[10px] font-medium opacity-60", children: "크기" }),
        /* @__PURE__ */ z("button", { type: "button", title: "글씨 작게", "aria-label": "글씨 작게", onClick: () => o({ fontSize: Math.max(8, m - 2) }), className: `pointer-events-auto w-7 h-7 rounded-md flex items-center justify-center ${g}`, children: /* @__PURE__ */ z(Bi, { className: "w-3.5 h-3.5" }) }),
        /* @__PURE__ */ z("span", { className: "pointer-events-none w-8 text-center text-xs font-semibold tabular-nums", children: m }),
        /* @__PURE__ */ z("button", { type: "button", title: "글씨 크게", "aria-label": "글씨 크게", onClick: () => o({ fontSize: Math.min(96, m + 2) }), className: `pointer-events-auto w-7 h-7 rounded-md flex items-center justify-center ${g}`, children: /* @__PURE__ */ z(Hi, { className: "w-3.5 h-3.5" }) })
      ] }),
      /* @__PURE__ */ j("label", { className: `pointer-events-auto relative flex items-center h-8 rounded-lg border ${e ? "bg-slate-950 border-slate-700" : "bg-white border-slate-200"}`, children: [
        /* @__PURE__ */ z("select", { title: "글꼴", "aria-label": "글꼴", value: t.fontFamily ?? "sans", onChange: (s) => {
          const C = nc(s.target.value);
          o(C === "custom" ? { fontFamily: "custom", customFontFamily: t.customFontFamily } : { fontFamily: C, customFontFamily: void 0 });
        }, className: `h-full min-w-20 appearance-none bg-transparent rounded-lg text-xs font-medium pl-2 pr-7 outline-none ${e ? "text-slate-200" : "text-slate-700"}`, children: Ga.map((s) => /* @__PURE__ */ z("option", { value: s, className: e ? "bg-slate-900 text-slate-200" : "bg-white text-slate-800", children: Vt[s].label }, s)) }),
        /* @__PURE__ */ z(Ki, { className: "pointer-events-none absolute right-1.5 w-3.5 h-3.5 opacity-60" })
      ] }),
      t.fontFamily === "custom" && /* @__PURE__ */ j(Et, { children: [
        /* @__PURE__ */ z("input", { type: "text", list: `canvas-font-families-${t.id}`, title: "폰트 직접입력", "aria-label": "폰트 직접입력", defaultValue: t.customFontFamily ?? "", onBlur: (s) => a(s.target.value), onChange: (s) => s.currentTarget.value && a(s.currentTarget.value), onKeyDown: (s) => {
          s.key === "Enter" && (s.preventDefault(), a(s.currentTarget.value));
        }, onDoubleClick: (s) => s.stopPropagation(), onPointerDown: (s) => s.stopPropagation(), placeholder: "Noto Sans KR", className: `pointer-events-auto h-8 w-44 rounded-lg border px-2 text-xs ${e ? "bg-slate-950 border-slate-700" : "bg-white border-slate-200"}` }),
        /* @__PURE__ */ z("datalist", { id: `canvas-font-families-${t.id}`, children: r.map((s) => /* @__PURE__ */ z("option", { value: s }, s)) })
      ] })
    ] }),
    /* @__PURE__ */ j("div", { className: `flex flex-wrap items-center gap-2 pt-1.5 border-t pointer-events-none ${e ? "border-slate-700" : "border-slate-100"}`, children: [
      /* @__PURE__ */ z("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "문단" }),
      /* @__PURE__ */ z("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [["left", mo, "왼쪽 정렬"], ["center", po, "가운데 정렬"], ["right", vo, "오른쪽 정렬"]].map(([s, C, l]) => /* @__PURE__ */ z("button", { type: "button", "aria-label": l, title: l, onClick: () => o({ textAlign: s }), className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${Dt(t) === s ? "bg-blue-600 text-white shadow-sm" : g}`, children: /* @__PURE__ */ z(C, { className: "w-4 h-4" }) }, s)) }),
      n && /* @__PURE__ */ j(Et, { children: [
        /* @__PURE__ */ z("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "목록" }),
        /* @__PURE__ */ z("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [["bullet", ji, "글머리표 목록"], ["dash", null, "대시 목록"], ["number", Ui, "번호 목록"]].map(([s, C, l]) => /* @__PURE__ */ z("button", { type: "button", onClick: () => c(s), "aria-label": l, title: l, className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${g}`, children: C ? /* @__PURE__ */ z(C, { className: "w-4 h-4" }) : /* @__PURE__ */ z("span", { className: "text-base leading-none", children: "–" }) }, s)) }),
        /* @__PURE__ */ z("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [{ cmd: "bold", Icon: Ri, label: "굵게" }, { cmd: "italic", Icon: Gi, label: "기울임" }, { cmd: "underline", Icon: Vi, label: "밑줄" }].map(({ cmd: s, Icon: C, label: l }) => /* @__PURE__ */ z("button", { type: "button", onClick: () => i(s), "aria-label": l, title: l, className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${g}`, children: /* @__PURE__ */ z(C, { className: "w-4 h-4" }) }, s)) })
      ] })
    ] })
  ] });
}
const vc = [2, 4, 6, 8], Qr = Math.PI / 12;
function gc(t) {
  switch (t.type) {
    case "arrow":
    case "frame":
    case "rect":
    case "ellipse":
    case "triangle":
    case "diamond":
    case "hexagon":
    case "star":
    case "draw":
      return !0;
    case "note":
    case "card":
    case "text":
    case "image":
      return !1;
    default:
      return jo(t);
  }
}
function Jr(t) {
  switch (t.type) {
    case "arrow":
    case "frame":
    case "rect":
    case "ellipse":
    case "triangle":
    case "diamond":
    case "hexagon":
    case "star":
    case "draw":
      return t.strokeWidth;
    case "note":
    case "card":
    case "text":
    case "image":
      return;
    default:
      return jo(t);
  }
}
function jo(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function Hn(t) {
  return t.type === "note" || t.type === "card" || t.type === "rect" || t.type === "ellipse" || t.type === "triangle" || t.type === "diamond" || t.type === "hexagon" || t.type === "star";
}
function to(t) {
  return t.type === "draw" || t.type === "arrow" || t.type === "frame" || t.type === "rect" || t.type === "ellipse" || t.type === "triangle" || t.type === "diamond" || t.type === "hexagon" || t.type === "star";
}
function yc({
  shape: t,
  selection: e,
  selectionActions: n,
  shapes: r,
  camera: o,
  canvasSize: i,
  isDarkMode: c,
  editing: a,
  showPalette: m,
  installedFontFamilies: g,
  setShowPalette: s,
  setActiveColor: C,
  patchSelected: l,
  applyFormat: x,
  applyList: v,
  applyCustomFontFamily: p,
  onClose: u
}) {
  var rt;
  const d = c ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100", h = e.length > 1, k = e.some((_) => !!_.groupId), f = t.type === "draw", y = f || to(t) && !Hn(t) ? "stroke" : Hn(t) ? "fill" : "text", [b, M] = dt(y), [$, w] = dt("");
  ne(() => M(y), [y, t.id]);
  const I = b === "text" ? de(t) : b === "stroke" ? t.strokeColor ?? (t.color ? mt[t.color].border : J.ink) : Xe(t);
  ne(() => w(Oe(I).toUpperCase()), [I]);
  const Y = Oe(I), X = (_) => {
    l(f || b === "stroke" ? { strokeColor: _ } : b === "text" ? { textColor: _ } : { fillColor: _ });
  }, S = (_) => {
    C(_), l(f || b === "stroke" ? { color: _, strokeColor: void 0 } : b === "text" ? { textColor: mt[_].text } : { color: _, fillColor: void 0 }), s(!1);
  }, { inspectorRef: E, position: D } = uc(t, e, r, o, i), N = e.every(gc), W = new Set(e.map(Jr)).size === 1 ? Jr(t) : void 0, B = hc(t), A = t.type === "image" ? "arrange" : t.type === "arrow" ? "arrow" : B[0] ?? "color", [V, ot] = dt(A);
  ne(() => {
    B.includes(V) || ot(A);
  }, [A, B, V]);
  const ht = t.type === "arrow" && !!((rt = t.orthogonalWaypoints) != null && rt.length), T = t.type === "arrow" ? t.arrowStart ?? "none" : "none", tt = t.type === "arrow" ? t.arrowEnd ?? "arrow" : "arrow", K = (_, P, H, R, lt = R) => /* @__PURE__ */ z("button", { type: "button", title: R, "aria-label": lt, onClick: H, className: `h-7 min-w-9 px-2 rounded text-[11px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 ${P ? "bg-blue-600 text-white" : d}`, children: _ }), Q = (_, P = "") => /* @__PURE__ */ z("span", { className: `px-1 text-[10px] font-semibold tracking-wide opacity-60 ${P}`, children: _ }), q = (_, P, H, R, lt = !1) => /* @__PURE__ */ z(
    "button",
    {
      type: "button",
      title: P,
      "aria-label": P,
      disabled: !R,
      onClick: H,
      className: `w-8 h-8 rounded-lg flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default ${lt ? "text-rose-500 hover:bg-rose-500/10" : d}`,
      children: /* @__PURE__ */ z(_, { className: "w-4 h-4" })
    }
  ), st = { color: "색상", text: "텍스트", arrow: "선", arrange: "정렬", diagram: "Diagram" };
  return /* @__PURE__ */ j("div", { ref: E, "data-canvas-inspector": f ? "draw" : "text", className: `absolute z-40 pointer-events-auto flex flex-col gap-1.5 p-2 rounded-xl border shadow-xl backdrop-blur-sm max-w-[calc(100vw-2rem)] ${c ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-200 text-slate-700"}`, style: { left: D.left, top: D.top }, onPointerDown: (_) => {
    _.stopPropagation();
    const P = _.target instanceof Element ? _.target : null;
    P != null && P.closest("input, select, textarea") || _.preventDefault();
  }, onClick: (_) => _.stopPropagation(), children: [
    h ? /* @__PURE__ */ j("div", { className: "flex items-center gap-1 px-1 text-[11px] font-semibold opacity-70", children: [
      /* @__PURE__ */ j("span", { className: "flex-1", children: [
        e.length,
        "개 선택됨"
      ] }),
      u && /* @__PURE__ */ z("button", { type: "button", title: "설정 닫기", "aria-label": "설정 닫기", onClick: u, className: `w-10 h-10 rounded-lg flex items-center justify-center ${d}`, children: "×" })
    ] }) : /* @__PURE__ */ j("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ z("div", { className: "flex flex-wrap items-center gap-1 pointer-events-auto flex-1", role: "tablist", "aria-label": "선택 개체 도구 그룹", children: B.map((_) => /* @__PURE__ */ z("button", { type: "button", role: "tab", "aria-selected": V === _, onClick: () => ot(_), className: `h-7 px-2.5 rounded-lg text-[11px] font-semibold transition-colors ${V === _ ? "bg-blue-600 text-white" : d}`, children: st[_] }, _)) }),
      u && /* @__PURE__ */ z("button", { type: "button", title: "설정 닫기", "aria-label": "설정 닫기", onClick: u, className: `w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${d}`, children: "×" })
    ] }),
    /* @__PURE__ */ j("div", { className: "relative flex items-center gap-1.5 pointer-events-none", style: { display: h || V === "color" ? void 0 : "none" }, children: [
      /* @__PURE__ */ z("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: f ? "그리기" : "색상" }),
      /* @__PURE__ */ z("button", { type: "button", title: f ? "그리기 무지개 컬러휠" : "무지개 컬러휠", "aria-label": f ? "그리기 무지개 컬러휠" : "무지개 컬러휠", onClick: () => s((_) => !_), className: `pointer-events-auto w-8 h-8 rounded-lg border flex items-center justify-center transition-colors ${c ? "border-slate-700 hover:bg-slate-800" : "border-slate-200 hover:bg-slate-50"}`, children: /* @__PURE__ */ z("span", { className: "canvas-color-wheel-trigger", "aria-hidden": "true", children: /* @__PURE__ */ z("span", { className: "canvas-color-wheel-trigger-dot", style: { background: Y } }) }) }),
      m && /* @__PURE__ */ j("div", { "data-canvas-color-popover": !0, className: `pointer-events-auto absolute left-0 top-10 z-50 flex flex-col gap-2 p-2.5 rounded-xl border shadow-xl ${c ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`, children: [
        !f && /* @__PURE__ */ j("div", { className: "canvas-color-targets", role: "tablist", "aria-label": "세부 색상 대상", children: [
          Hn(t) && /* @__PURE__ */ z("button", { type: "button", role: "tab", "aria-selected": b === "fill", onClick: () => M("fill"), className: b === "fill" ? "is-active" : "", children: "배경" }),
          to(t) && /* @__PURE__ */ z("button", { type: "button", role: "tab", "aria-selected": b === "stroke", onClick: () => M("stroke"), className: b === "stroke" ? "is-active" : "", children: "선" }),
          /* @__PURE__ */ z("button", { type: "button", role: "tab", "aria-selected": b === "text", onClick: () => M("text"), className: b === "text" ? "is-active" : "", children: "글씨" })
        ] }),
        /* @__PURE__ */ z("div", { className: "canvas-color-presets", "aria-label": "기본 색상", children: cr.map((_) => /* @__PURE__ */ z("button", { type: "button", title: mt[_].label, "aria-label": `색 ${mt[_].label}`, onClick: () => S(_), className: "canvas-color-preset", style: { background: mt[_].bg, borderColor: mt[_].border, outline: t.color === _ && !t.fillColor && !t.strokeColor ? `2px solid ${J.blue}` : void 0, outlineOffset: 1 } }, _)) }),
        /* @__PURE__ */ z(Ko, { value: I, onChange: X }),
        /* @__PURE__ */ j("label", { className: "canvas-color-hex", children: [
          /* @__PURE__ */ z("span", { children: "#" }),
          /* @__PURE__ */ z(
            "input",
            {
              "data-canvas-control": "color-hex",
              type: "text",
              inputMode: "text",
              "aria-label": "HEX 색상",
              value: $.replace(/^#/, ""),
              onChange: (_) => {
                const P = _.currentTarget.value.replace(/[^0-9a-f]/gi, "").slice(0, 6);
                w(`#${P}`.toUpperCase()), P.length === 6 && X(`#${P}`);
              },
              onBlur: () => w(Oe(I).toUpperCase()),
              onPointerDown: (_) => _.stopPropagation(),
              className: "canvas-color-hex-input"
            }
          )
        ] })
      ] })
    ] }),
    !h && V !== "color" && !f && /* @__PURE__ */ j(Et, { children: [
      V === "text" && /* @__PURE__ */ z(pc, { s: t, isDarkMode: c, editing: a, installedFontFamilies: g, patchSelected: l, applyFormat: x, applyList: v, applyCustomFontFamily: p }),
      (V === "arrange" && t.type === "card" || V === "arrow" && t.type === "arrow") && /* @__PURE__ */ j("div", { className: `flex flex-wrap items-center gap-2 pt-1.5 border-t pointer-events-auto ${c ? "border-slate-700" : "border-slate-100"}`, children: [
        t.type === "card" && /* @__PURE__ */ j(Et, { children: [
          /* @__PURE__ */ z("div", { className: `w-px h-6 ${c ? "bg-slate-700" : "bg-slate-200"}` }),
          /* @__PURE__ */ z("input", { type: "text", title: "카드 Type", "aria-label": "카드 Type", value: t.category ?? "", placeholder: "TYPE", onPointerDown: (_) => _.stopPropagation(), onChange: (_) => l({ category: _.target.value.toUpperCase() }), className: `h-7 w-24 rounded text-[11px] px-1.5 border uppercase ${c ? "bg-slate-950 border-slate-700 text-slate-200" : "bg-white border-slate-200 text-slate-700"}` })
        ] }),
        t.type === "arrow" && /* @__PURE__ */ j("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ j("div", { className: "flex items-center gap-1", children: [
            Q("경로"),
            K("직선", (t.routing ?? "straight") === "straight", () => l({ routing: "straight", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직선"),
            K("직각", t.routing === "orthogonal", () => l({ routing: "orthogonal", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직각: 자동으로 장애물 회피"),
            K("곡선", (t.routing ?? "") === "curved", () => l({ routing: "curved", bend: t.bend || 60, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "곡선"),
            ht && K("자동", !1, () => l({ routing: "orthogonal", orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직각 경로를 자동으로 다시 계산")
          ] }),
          /* @__PURE__ */ j("div", { className: "flex items-center gap-1", children: [
            Q("선"),
            K("—", (t.strokeStyle ?? "solid") === "solid", () => l({ strokeStyle: "solid" }), "실선"),
            K("- -", t.strokeStyle === "dashed", () => l({ strokeStyle: "dashed" }), "파선"),
            K("···", t.strokeStyle === "dotted", () => l({ strokeStyle: "dotted" }), "점선")
          ] }),
          /* @__PURE__ */ j("div", { className: "flex items-center gap-1", children: [
            Q("시작"),
            K(T === "none" ? "○" : T === "dot" ? "●" : "◀", T !== "none", () => l({ arrowStart: T === "none" ? "arrow" : T === "arrow" ? "dot" : "none" }), "시작점 표식", `시작점 표식: ${T === "none" ? "없음" : T === "dot" ? "점" : "화살표"}`)
          ] }),
          /* @__PURE__ */ j("div", { className: "flex items-center gap-1", children: [
            Q("끝"),
            K(tt === "none" ? "○" : tt === "dot" ? "●" : "▶", tt !== "none", () => l({ arrowEnd: tt === "arrow" ? "dot" : tt === "dot" ? "none" : "arrow" }), "끝점 표식", `끝점 표식: ${tt === "none" ? "없음" : tt === "dot" ? "점" : "화살표"}`)
          ] })
        ] })
      ] }),
      V === "diagram" && /* @__PURE__ */ z("div", { className: `pt-1.5 border-t text-[11px] opacity-70 ${c ? "border-slate-700" : "border-slate-100"}`, children: "Mermaid 소스는 오른쪽 Diagram 편집기에서 수정할 수 있습니다." })
    ] }),
    (h || V === "arrange") && /* @__PURE__ */ j("div", { className: "flex flex-wrap items-center gap-1 pointer-events-auto", children: [
      q(Qi, "맨 앞으로", () => n.reorderSelected("front"), !0),
      q(bo, "앞으로", () => n.reorderSelected("forward"), !0),
      q(ko, "뒤로", () => n.reorderSelected("backward"), !0),
      q(Ji, "맨 뒤로", () => n.reorderSelected("back"), !0)
    ] }),
    N && (h || V === "color" || V === "arrow") && /* @__PURE__ */ j("div", { className: `flex flex-wrap items-center gap-1 pt-1.5 border-t pointer-events-auto ${c ? "border-slate-700" : "border-slate-100"}`, children: [
      Q("굵기"),
      vc.map((_) => /* @__PURE__ */ z(ut.Fragment, { children: K(String(_), W === _, () => l({ strokeWidth: _ }), `굵기 ${_}`) }, _))
    ] }),
    /* @__PURE__ */ j("div", { className: `canvas-selection-actions flex flex-wrap items-center gap-1 pt-1.5 border-t pointer-events-auto ${c ? "border-slate-700" : "border-slate-100"}`, children: [
      Q("선택", "canvas-selection-label"),
      /* @__PURE__ */ j("div", { className: "canvas-selection-action-buttons flex flex-wrap items-center gap-1 pointer-events-auto", children: [
        q(go, "그룹 (Ctrl+G)", n.group, h),
        q(qi, "그룹 해제 (Ctrl+Shift+G)", n.ungroup, k),
        q(Zi, "복사 (Ctrl+C)", n.copySelected, !0),
        q(ta, "붙여넣기 (Ctrl+V)", () => {
          n.pasteClipboard();
        }, !0),
        q(Gn, "복제", n.duplicateSelected, !0),
        q(yo, "잠금/잠금 해제 (⇧⌘L)", n.toggleLocked, !0),
        q(ea, "왼쪽으로 15도 회전", () => n.rotateSelected(-Qr), !0),
        q(na, "오른쪽으로 15도 회전", () => n.rotateSelected(Qr), !0),
        q(ra, "회전 초기화", () => n.rotateSelected(0), !0),
        q(wo, "삭제 (Delete)", n.deleteSelected, !0, !0)
      ] })
    ] })
  ] });
}
const wc = [2, 4, 6, 8], en = 24, $e = 28;
function er(t, e) {
  return { boxShadow: `0 0 0 2px ${e ? "#0f172a" : "#ffffff"}, 0 0 0 4px ${t}` };
}
function bc({
  tool: t,
  activeColor: e,
  customColor: n,
  onSelectCustomColor: r,
  drawStrokeWidth: o,
  drawInkStyle: i,
  objectSnapEnabled: c,
  onSelectInkStyle: a,
  onSelectObjectSnap: m,
  isDarkMode: g,
  onSelectColor: s,
  onSelectStrokeWidth: C
}) {
  const [l, x] = dt(null);
  if (!(t === "draw" || t === "highlighter")) return null;
  const p = n ?? mt[e].border, u = t === "highlighter", d = (M) => x(($) => $ === M ? null : M), h = g ? "bg-slate-900/90 border-slate-700 text-slate-200 shadow-slate-950/40" : "bg-white/90 border-slate-200 text-slate-700 shadow-slate-300/40", k = g ? "hover:bg-slate-800 text-slate-300" : "hover:bg-slate-100 text-slate-700", f = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500", y = /* @__PURE__ */ z("span", { "aria-hidden": "true", style: { width: 1, height: 20, flex: "none", background: g ? "#334155" : "#e2e8f0" } }), b = (M, $, w, I) => /* @__PURE__ */ z(
    "button",
    {
      type: "button",
      "aria-label": M,
      "aria-pressed": $,
      title: I,
      onClick: w,
      className: `rounded-lg px-2 py-1 text-xs font-semibold ${f} ${k}`,
      style: { minHeight: $e, whiteSpace: "nowrap", ...$ ? { background: "#2563eb", color: "#ffffff" } : {} },
      children: M
    }
  );
  return /* @__PURE__ */ j(
    "div",
    {
      "data-canvas-pen-palette": "true",
      "data-canvas-pen-current-color": p,
      className: "absolute top-4 z-40 pointer-events-auto",
      style: { left: "50%", transform: "translateX(-50%)", maxWidth: "calc(100% - 32px)" },
      onPointerDown: (M) => M.stopPropagation(),
      onClick: (M) => M.stopPropagation(),
      children: [
        /* @__PURE__ */ j(
          "div",
          {
            role: "toolbar",
            "aria-label": u ? "형광펜 설정" : "펜 설정",
            className: `border shadow-xl backdrop-blur-md ${h}`,
            style: {
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 10px",
              borderRadius: 999,
              overflowX: "auto",
              scrollbarWidth: "none",
              boxSizing: "border-box",
              maxWidth: "100%"
            },
            children: [
              /* @__PURE__ */ j("div", { role: "radiogroup", "aria-label": "펜 색상 선택", style: { display: "flex", alignItems: "center", gap: 6, padding: 4, flex: "none" }, children: [
                cr.map((M) => {
                  const $ = mt[M], w = !n && e === M;
                  return /* @__PURE__ */ z(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": w,
                      title: `${$.label} 선택`,
                      "aria-label": $.label,
                      onClick: () => s(M),
                      "data-canvas-pen-color": M,
                      "data-selected": w ? "true" : void 0,
                      className: `rounded-full ${f}`,
                      style: {
                        width: en,
                        height: en,
                        flex: "none",
                        backgroundColor: $.border,
                        border: `1px solid ${$.border}`,
                        ...w ? er($.border, g) : {}
                      }
                    },
                    M
                  );
                }),
                r && /* @__PURE__ */ z(
                  "button",
                  {
                    type: "button",
                    role: "radio",
                    "aria-checked": !!n,
                    "aria-expanded": l === "wheel",
                    title: "직접 색상 고르기",
                    "aria-label": "직접 색상",
                    "data-canvas-pen-custom-color": "true",
                    "data-selected": n ? "true" : void 0,
                    onClick: () => d("wheel"),
                    className: `relative rounded-full ${f}`,
                    style: {
                      width: en,
                      height: en,
                      flex: "none",
                      background: "conic-gradient(#ef4444, #f59e0b, #eab308, #22c55e, #06b6d4, #3b82f6, #8b5cf6, #ec4899, #ef4444)",
                      ...n ? er(n, g) : {}
                    },
                    children: n && /* @__PURE__ */ z("span", { className: "absolute rounded-full border-2 border-white", style: { inset: 4, background: n } })
                  }
                )
              ] }),
              y,
              /* @__PURE__ */ z("div", { role: "group", "aria-label": "두께", style: { display: "flex", alignItems: "center", gap: 2, flex: "none" }, children: wc.map((M) => {
                const $ = o === M;
                return /* @__PURE__ */ z(
                  "button",
                  {
                    type: "button",
                    title: `두께 ${M}px`,
                    "aria-label": `두께 ${M}px`,
                    "aria-pressed": $,
                    onClick: () => C(M),
                    className: `rounded-lg flex items-center justify-center transition-colors ${f} ${$ ? "bg-blue-600 text-white" : k}`,
                    style: { width: $e, height: $e },
                    children: /* @__PURE__ */ z(
                      "span",
                      {
                        className: "rounded-full bg-current",
                        style: { width: `${Math.max(3, M + 1)}px`, height: `${Math.max(3, M + 1)}px` }
                      }
                    )
                  },
                  M
                );
              }) }),
              y,
              /* @__PURE__ */ z(
                "button",
                {
                  type: "button",
                  "aria-label": "펜 설정 더 보기",
                  "aria-expanded": l === "settings",
                  title: "보정 · 개체 정렬",
                  "data-canvas-pen-settings-toggle": "true",
                  onClick: () => d("settings"),
                  className: `rounded-lg flex items-center justify-center ${f} ${l === "settings" ? "bg-blue-600 text-white" : k}`,
                  style: { width: $e, height: $e, flex: "none" },
                  children: /* @__PURE__ */ z(oa, { className: "w-4 h-4", "aria-hidden": "true" })
                }
              )
            ]
          }
        ),
        l && /* @__PURE__ */ j(
          "div",
          {
            "data-canvas-pen-color-wheel": l === "wheel" ? "true" : void 0,
            "data-canvas-pen-settings": l === "settings" ? "true" : void 0,
            className: `border shadow-xl backdrop-blur-md ${h}`,
            style: {
              position: "absolute",
              top: "calc(100% + 8px)",
              left: "50%",
              transform: "translateX(-50%)",
              padding: 10,
              borderRadius: 16,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8
            },
            children: [
              l === "wheel" && r && /* @__PURE__ */ z(Ko, { value: p, onChange: r }),
              l === "settings" && /* @__PURE__ */ j(Et, { children: [
                /* @__PURE__ */ j("div", { role: "group", "aria-label": "새 획 보정", style: { display: "flex", gap: 2 }, children: [
                  b("보정 끔", i === "raw", () => a("raw"), "새로 그리는 획에 적용"),
                  b("보정 켬", i === "smoothed", () => a("smoothed"), "새로 그리는 획에 적용")
                ] }),
                /* @__PURE__ */ j(
                  "button",
                  {
                    type: "button",
                    "aria-label": "개체 정렬",
                    "aria-pressed": c,
                    title: "개체 이동 시 주변 개체에 자동 정렬",
                    className: `rounded-lg px-2 py-1 text-xs font-semibold ${f} ${k}`,
                    style: { minHeight: $e, whiteSpace: "nowrap" },
                    onClick: () => m(!c),
                    children: [
                      "개체 정렬 ",
                      c ? "켬" : "끔"
                    ]
                  }
                )
              ] })
            ]
          }
        )
      ]
    }
  );
}
const eo = 12, me = 8;
function kc(t, e, n) {
  const r = (t.minX + t.maxX) / 2, o = t.minY - eo - n.height, i = o >= me ? "above" : "below", c = i === "above" ? o : t.maxY + eo, a = Math.max(me, e.width - n.width - me), m = Math.max(me, e.height - n.height - me);
  return {
    placement: i,
    left: Math.min(Math.max(me, r - n.width / 2), a),
    top: Math.min(Math.max(me, c), m)
  };
}
const Mc = [2, 4, 6, 8], Sc = {
  note: !0,
  card: !0,
  text: !0,
  rect: !0,
  ellipse: !0,
  triangle: !0,
  diamond: !0,
  hexagon: !0,
  star: !0
};
function $c(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function no(t) {
  switch (t.type) {
    case "arrow":
    case "draw":
    case "frame":
    case "rect":
    case "ellipse":
    case "triangle":
    case "diamond":
    case "hexagon":
    case "star":
      return !0;
    case "note":
    case "card":
    case "text":
    case "image":
      return !1;
    default:
      return $c(t);
  }
}
function Cc({
  selection: t,
  selectionActions: e,
  camera: n,
  canvasSize: r,
  isDarkMode: o,
  setActiveColor: i,
  patchSelected: c,
  onOpenInspector: a,
  onConvertInk: m,
  convertingInk: g
}) {
  const s = ct(null), [C, l] = dt({ width: 320, height: 44 });
  ne(() => {
    const T = s.current;
    if (!T) return;
    const tt = () => {
      const Q = T.getBoundingClientRect(), q = Math.max(1, Math.ceil(Q.width)), st = Math.max(1, Math.ceil(Q.height));
      l((rt) => rt.width === q && rt.height === st ? rt : { width: q, height: st });
    };
    if (tt(), typeof ResizeObserver > "u") return;
    const K = new ResizeObserver(tt);
    return K.observe(T), () => K.disconnect();
  }, [t]);
  const x = t.every((T) => !!T.locked), v = t.every((T) => T.type === "draw"), p = t.length === 1 ? t[0] : null, u = t.length > 1, d = p !== null && Sc[p.type] === !0, h = t.every(no), k = t.reduce(
    (T, tt) => {
      const K = pt(tt);
      return {
        minX: Math.min(T.minX, K.minX),
        minY: Math.min(T.minY, K.minY),
        maxX: Math.max(T.maxX, K.maxX),
        maxY: Math.max(T.maxY, K.maxY)
      };
    },
    pt(t[0])
  ), f = {
    minX: (k.minX - n.x) * n.z,
    minY: (k.minY - n.y) * n.z,
    maxX: (k.maxX - n.x) * n.z,
    maxY: (k.maxY - n.y) * n.z
  }, y = kc(f, r, C), [b, M] = dt(!1);
  ne(() => {
    M(!1);
  }, [t]);
  const $ = o ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100", w = (T, tt, K, Q = {}) => /* @__PURE__ */ z(
    "button",
    {
      type: "button",
      title: T,
      "aria-label": T,
      disabled: Q.disabled,
      onClick: tt,
      className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${Q.active ? "bg-blue-600 text-white" : $}`,
      children: /* @__PURE__ */ z(K, { className: "w-4 h-4" })
    },
    T
  ), I = (T, tt, K, Q = !1, q = !1) => /* @__PURE__ */ z(
    "button",
    {
      type: "button",
      title: tt,
      "aria-label": tt,
      disabled: q,
      onClick: K,
      className: `h-10 min-w-10 px-2 rounded-lg text-[11px] font-bold transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${Q ? "bg-blue-600 text-white" : $}`,
      children: T
    },
    `${tt}-${T}`
  ), Y = (T) => {
    i(T), c(v ? { color: T, strokeColor: void 0 } : { color: T, fillColor: void 0 }), M(!1);
  }, X = new Set(t.map((T) => (v ? T.strokeColor : T.fillColor) ? null : T.color ?? null)), S = X.size === 1 ? [...X][0] : null, E = v ? He(t[0]) : Xe(t[0]), D = p ? Ft(p) : 14, N = (p == null ? void 0 : p.type) === "arrow" ? p : null, L = N ? N.arrowStart ?? "none" : "none", W = N ? N.arrowEnd ?? "arrow" : "arrow", B = (N == null ? void 0 : N.routing) ?? "straight", A = new Set(t.filter(no).map((T) => T.strokeWidth)), V = A.size === 1 ? [...A][0] : void 0, ot = /* @__PURE__ */ j("div", { className: "relative", children: [
    /* @__PURE__ */ z(
      "button",
      {
        type: "button",
        title: "색상",
        "aria-label": "색상",
        disabled: x,
        onClick: () => M((T) => !T),
        className: `w-10 h-10 rounded-lg flex items-center justify-center disabled:opacity-30 ${$}`,
        children: /* @__PURE__ */ z(
          "span",
          {
            "aria-hidden": "true",
            className: "block w-5 h-5 rounded-full border",
            style: {
              background: E,
              borderColor: o ? J.slate600 : J.slate300
            }
          }
        )
      }
    ),
    b && !x && /* @__PURE__ */ z(
      "div",
      {
        "data-canvas-color-popover": !0,
        className: `absolute left-0 z-50 p-2 rounded-xl border shadow-xl ${o ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`,
        style: { top: y.placement === "above" ? "100%" : void 0, bottom: y.placement === "below" ? "100%" : void 0 },
        children: /* @__PURE__ */ z("div", { className: "canvas-color-presets", "aria-label": "기본 색상", style: { width: 180 }, children: cr.map((T) => {
          const tt = S === T;
          return /* @__PURE__ */ z(
            "button",
            {
              type: "button",
              title: mt[T].label,
              "aria-label": `색 ${mt[T].label}`,
              "aria-pressed": tt,
              onClick: () => Y(T),
              className: "canvas-color-preset",
              style: {
                background: mt[T].bg,
                borderColor: mt[T].border,
                ...tt ? er(mt[T].border, o) : {}
              }
            },
            T
          );
        }) })
      }
    )
  ] }), ht = h && /* @__PURE__ */ z(Et, { children: Mc.map((T) => I(
    String(T),
    `굵기 ${T}`,
    () => c({ strokeWidth: T }),
    V === T,
    x
  )) });
  return /* @__PURE__ */ z(
    "div",
    {
      ref: s,
      "data-canvas-floating-bar": !0,
      role: "toolbar",
      "aria-label": "선택 개체 도구",
      className: `absolute z-40 pointer-events-auto flex items-center gap-1 px-1 rounded-xl border shadow-xl backdrop-blur-sm ${o ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-200 text-slate-700"}`,
      style: { left: y.left, top: y.top },
      onPointerDown: (T) => {
        T.stopPropagation();
        const tt = T.target instanceof Element ? T.target : null;
        tt != null && tt.closest("input, select, textarea") || T.preventDefault();
      },
      onClick: (T) => T.stopPropagation(),
      children: x ? /* @__PURE__ */ j(Et, { children: [
        w("잠금 해제", e.toggleLocked, Xr),
        ot,
        w("복제", () => {
        }, Gn, { disabled: !0 }),
        w("자세한 설정", () => {
        }, Ir, { disabled: !0 })
      ] }) : /* @__PURE__ */ j(Et, { children: [
        ot,
        d && /* @__PURE__ */ j(Et, { children: [
          I("−", "글씨 작게", () => c({ fontSize: Math.max(8, D - 2) })),
          /* @__PURE__ */ z("span", { className: "w-8 text-center text-xs font-semibold tabular-nums", children: D }),
          I("＋", "글씨 크게", () => c({ fontSize: Math.min(96, D + 2) })),
          [
            ["left", mo, "왼쪽 정렬"],
            ["center", po, "가운데 정렬"],
            ["right", vo, "오른쪽 정렬"]
          ].map(([T, tt, K]) => /* @__PURE__ */ z(
            "button",
            {
              type: "button",
              title: K,
              "aria-label": K,
              onClick: () => c({ textAlign: T }),
              className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${Dt(p) === T ? "bg-blue-600 text-white" : $}`,
              children: /* @__PURE__ */ z(tt, { className: "w-4 h-4" })
            },
            T
          ))
        ] }),
        N && /* @__PURE__ */ j(Et, { children: [
          I("직선", "직선", () => c({ routing: "straight", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), B === "straight"),
          I("곡선", "곡선", () => c({ routing: "curved", bend: N.bend || 60, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), B === "curved"),
          I("꺾임", "꺾임", () => c({ routing: "orthogonal", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), B === "orthogonal"),
          I(
            L === "none" ? "○" : L === "dot" ? "●" : "◀",
            "시작점 표식",
            () => c({ arrowStart: L === "none" ? "arrow" : L === "arrow" ? "dot" : "none" }),
            L !== "none"
          ),
          I(
            W === "none" ? "○" : W === "dot" ? "●" : "▶",
            "끝점 표식",
            () => c({ arrowEnd: W === "arrow" ? "dot" : W === "dot" ? "none" : "arrow" }),
            W !== "none"
          )
        ] }),
        ht,
        m && t.length > 0 && t.every((T) => T.type === "draw") && w(g ? "글자로 변환 중…" : "글자로 변환", m, ia, { disabled: g }),
        w(x ? "잠금 해제" : "잠금", e.toggleLocked, x ? Xr : yo),
        w("복제", e.duplicateSelected, Gn),
        w("앞으로", () => e.reorderSelected("forward"), bo),
        w("뒤로", () => e.reorderSelected("backward"), ko),
        u && w("그룹", e.group, go),
        /* @__PURE__ */ z(
          "button",
          {
            type: "button",
            title: "삭제",
            "aria-label": "삭제",
            "data-canvas-floating-delete": "true",
            onClick: e.deleteSelected,
            className: "w-10 h-10 rounded-lg flex items-center justify-center transition-colors text-rose-500 hover:bg-rose-500/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600",
            children: /* @__PURE__ */ z(wo, { className: "w-4 h-4" })
          }
        ),
        w("자세한 설정", a, Ir)
      ] })
    }
  );
}
function zc({ isDarkMode: t, onExit: e }) {
  return /* @__PURE__ */ j(
    "button",
    {
      type: "button",
      "data-canvas-pen-mode-exit": "true",
      "aria-label": "펜 모드 종료 후 선택 도구로 전환",
      onPointerDown: (n) => n.stopPropagation(),
      onClick: (n) => {
        n.stopPropagation(), e();
      },
      className: `absolute right-safe-4 bottom-safe-4 z-50 pointer-events-auto inline-flex min-h-11 items-center gap-2 rounded-2xl border px-3.5 py-2 text-sm font-semibold shadow-xl backdrop-blur-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${t ? "border-slate-700 bg-slate-900/90 text-slate-100 shadow-slate-950/40 hover:bg-slate-800" : "border-slate-200 bg-white/90 text-slate-700 shadow-slate-300/40 hover:bg-slate-50"}`,
      children: [
        /* @__PURE__ */ z(aa, { "aria-hidden": "true", className: "h-4 w-4" }),
        /* @__PURE__ */ z("span", { children: "펜 모드 종료" })
      ]
    }
  );
}
function Kn(t) {
  const e = t.closest("[data-canvas-board-id]");
  return (e == null ? void 0 : e.getAttribute("data-canvas-pen-mode")) === "true" || ["draw", "highlighter", "eraser"].includes((e == null ? void 0 : e.getAttribute("data-canvas-active-tool")) ?? "");
}
function Xc({ category: t, onCommit: e }) {
  const [n, r] = dt(!1), o = ct(null);
  return It(() => {
    var i;
    n && ((i = o.current) == null || i.focus());
  }, [n]), /* @__PURE__ */ j(
    "div",
    {
      ref: o,
      "data-canvas-card-type": !0,
      role: n ? "textbox" : "button",
      "aria-label": "카드 유형 편집",
      tabIndex: 0,
      className: "text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-2 outline-none",
      contentEditable: n,
      suppressContentEditableWarning: !0,
      onPointerDown: (i) => {
        i.pointerType === "pen" || Kn(i.currentTarget) || i.stopPropagation();
      },
      onDoubleClick: (i) => i.stopPropagation(),
      onClick: (i) => {
        n || Kn(i.currentTarget) || r(!0);
      },
      onBlur: (i) => {
        if (!n) return;
        const c = (i.currentTarget.textContent || "").replace(/^\[\s*|\s*\]$/g, "").trim();
        e(c.toUpperCase() || "ENTITY"), r(!1);
      },
      onKeyDown: (i) => {
        !n && (i.key === "Enter" || i.key === " ") ? (i.preventDefault(), i.stopPropagation(), Kn(i.currentTarget) || r(!0)) : n && i.key === "Enter" && (i.preventDefault(), i.stopPropagation(), i.currentTarget.blur());
      },
      children: [
        "[ ",
        t || "ENTITY",
        " ]"
      ]
    },
    n ? "edit" : "view"
  );
}
function Ic({
  camera: t,
  editingId: e,
  isDarkMode: n,
  editorRef: r,
  commitEditorHtml: o,
  onEditorKeyDown: i,
  setShapes: c,
  onDirty: a,
  renderDiagram: m
}) {
  const g = "canvas-rich-text w-full h-full outline-none whitespace-pre-wrap break-words overflow-hidden", s = (l, x) => /* @__PURE__ */ z(
    "div",
    {
      ref: r,
      role: "textbox",
      "aria-multiline": "true",
      "aria-label": "텍스트 편집",
      "data-canvas-editor": !0,
      contentEditable: !0,
      suppressContentEditableWarning: !0,
      onInput: o,
      onBlur: o,
      onDoubleClick: (v) => v.stopPropagation(),
      onKeyDown: i,
      className: `${g} ${l}`,
      style: x
    },
    "canvas-editor"
  );
  return { renderEditor: s, renderShapeBody: (l) => {
    const x = mt[l.color ?? "blue"], v = e === l.id, p = pn(l);
    if (l.type === "frame") {
      const b = l.strokeWidth ?? 2;
      return /* @__PURE__ */ z(
        "div",
        {
          "data-canvas-stroke-width": b,
          className: "w-full h-full rounded",
          style: { border: `${b / t.z}px solid ${n ? J.slate600 : J.slate400}` },
          children: /* @__PURE__ */ z(
            "div",
            {
              "data-canvas-frame-label": l.id,
              className: "absolute font-semibold",
              style: {
                top: -22 / t.z,
                left: 0,
                fontSize: 13 / t.z,
                color: n ? J.slate400 : J.muted
              },
              children: v ? s("", { fontSize: 13 / t.z }) : Ye(l) || "프레임"
            }
          )
        }
      );
    }
    if (l.type === "note") {
      const b = Ho(l);
      return /* @__PURE__ */ z(
        "div",
        {
          className: "w-full h-full flex items-center p-3",
          style: {
            background: Xe(l),
            color: x.text,
            borderRadius: 2,
            boxShadow: `0 ${3 / t.z}px ${10 / t.z}px rgba(15,23,42,0.18)`
          },
          children: v ? s("font-medium", { color: de(l), fontSize: b, fontFamily: Nt(l), textAlign: Dt(l) }) : p ? /* @__PURE__ */ z("div", { "data-canvas-text-view": !0, className: "canvas-rich-text w-full font-medium whitespace-pre-wrap break-words overflow-hidden", style: { maxHeight: "100%", color: de(l), fontSize: b, fontFamily: Nt(l), textAlign: Dt(l) }, dangerouslySetInnerHTML: { __html: p } }, "canvas-view") : /* @__PURE__ */ z("div", { "data-canvas-text-view": !0, className: "canvas-rich-text w-full font-medium whitespace-pre-wrap break-words overflow-hidden", style: { color: de(l), fontSize: b, fontFamily: Nt(l), textAlign: Dt(l) }, children: /* @__PURE__ */ z("span", { className: "opacity-40", children: "메모 입력..." }) }, "canvas-view")
        }
      );
    }
    if (l.type === "card") {
      const b = l.cardStyle === "glass";
      return hr(l) && m && !v ? /* @__PURE__ */ z("div", { className: "w-full h-full overflow-hidden rounded-2xl", "data-canvas-diagram": !0, children: m(l) }) : /* @__PURE__ */ j(
        "div",
        {
          className: "w-full h-full flex flex-col p-4 rounded-2xl text-white overflow-hidden",
          style: {
            background: b ? J.glassFill : l.fillColor ?? J.slateCard,
            backdropFilter: b ? "blur(12px)" : void 0,
            WebkitBackdropFilter: b ? "blur(12px)" : void 0,
            border: `1px solid ${b ? J.glassBorder : J.darkBorder}`,
            boxShadow: b ? J.glassShadow : J.cardShadow
          },
          children: [
            /* @__PURE__ */ z(
              Xc,
              {
                category: l.category,
                onCommit: (M) => {
                  c(($) => $.map((w) => w.id === l.id ? { ...w, category: M } : w)), a();
                }
              }
            ),
            v ? s("flex-1 font-medium", { color: l.textColor ?? J.white, fontSize: Ft(l), fontFamily: Nt(l), textAlign: Dt(l) }) : /* @__PURE__ */ z("div", { "data-canvas-text-view": !0, className: "canvas-rich-text flex-1 font-medium break-words overflow-hidden", style: { color: l.textColor ?? J.white, fontSize: Ft(l), fontFamily: Nt(l), textAlign: Dt(l) }, dangerouslySetInnerHTML: { __html: p } }, "canvas-view"),
            /* @__PURE__ */ j("div", { className: "text-[11px] text-slate-300 border-t border-white/10 pt-2 mt-1", children: [
              "• Type: ",
              l.category || "Entity"
            ] })
          ]
        }
      );
    }
    if (l.type === "text") {
      const b = n ? "text-slate-100" : "text-slate-900", M = {
        className: `canvas-rich-text w-full h-full font-medium whitespace-pre-wrap break-words ${b}`,
        style: { color: l.textColor, fontSize: Ft(l), fontFamily: Nt(l), textAlign: Dt(l) }
      };
      return v ? s(`font-medium ${b}`, M.style) : p ? /* @__PURE__ */ z(
        "div",
        {
          "data-canvas-text-view": !0,
          ...M,
          dangerouslySetInnerHTML: { __html: p }
        },
        "canvas-view"
      ) : /* @__PURE__ */ z("div", { "data-canvas-text-view": !0, ...M, children: /* @__PURE__ */ z("span", { className: "opacity-40", children: "텍스트 입력..." }) }, "canvas-view");
    }
    if (l.type === "image") {
      const b = Jn(l.src);
      return b ? /* @__PURE__ */ z(
        "img",
        {
          src: b,
          alt: l.fileName || "캔버스 이미지",
          className: "w-full h-full object-contain pointer-events-none rounded-lg",
          draggable: !1
        }
      ) : null;
    }
    const u = Xe(l), d = Po(l), h = de(l);
    if (l.type === "triangle" || l.type === "diamond" || l.type === "hexagon" || l.type === "star") {
      const b = l.strokeWidth ?? 2;
      return /* @__PURE__ */ j("div", { className: "relative w-full h-full", children: [
        /* @__PURE__ */ z("svg", { className: "absolute inset-0 w-full h-full pointer-events-none", viewBox: `0 0 ${l.w} ${l.h}`, preserveAspectRatio: "none", children: /* @__PURE__ */ z("polygon", { "data-canvas-stroke-width": b, points: Eo(l.type, l.w, l.h), fill: u, stroke: d, strokeWidth: b / t.z, strokeLinejoin: "round" }) }),
        /* @__PURE__ */ z("div", { className: "absolute inset-0 flex items-center justify-center p-3", style: { color: h }, children: v ? s("font-medium", { color: h, fontSize: Ft(l), fontFamily: Nt(l), textAlign: Dt(l) }) : /* @__PURE__ */ z("div", { "data-canvas-text-view": !0, className: "canvas-rich-text font-medium whitespace-pre-wrap break-words overflow-hidden", style: { fontSize: Ft(l), fontFamily: Nt(l), textAlign: Dt(l) }, dangerouslySetInnerHTML: { __html: p } }, "canvas-view") })
      ] });
    }
    const f = Jn(l.src), y = l.type === "rect" || l.type === "ellipse" ? l.strokeWidth ?? 2 : 2;
    return /* @__PURE__ */ z(
      "div",
      {
        "data-canvas-stroke-width": y,
        className: `w-full h-full flex items-center justify-center p-3 ${l.type === "ellipse" ? "rounded-full" : "rounded-xl"}`,
        style: { background: u, border: `${y / t.z}px solid ${d}`, color: h },
        children: v ? s("font-medium", { color: h, fontSize: Ft(l), fontFamily: Nt(l), textAlign: Dt(l) }) : /* @__PURE__ */ j("div", { "data-canvas-text-view": !0, className: "canvas-rich-text font-medium whitespace-pre-wrap break-words overflow-hidden", style: { fontSize: Ft(l), fontFamily: Nt(l), textAlign: Dt(l) }, children: [
          /* @__PURE__ */ z("div", { dangerouslySetInnerHTML: { __html: p } }),
          f && /* @__PURE__ */ z(
            "a",
            {
              href: f,
              target: "_blank",
              rel: "noreferrer",
              onPointerDown: (b) => b.stopPropagation(),
              className: "block mt-1 text-[11px] underline opacity-70",
              children: "파일 열기"
            }
          )
        ] }, "canvas-view")
      }
    );
  } };
}
function Yc({
  containerRef: t,
  shapesRef: e,
  shapes: n,
  camera: r,
  selected: o,
  editingId: i,
  boardIdentity: c
}) {
  const [a, m] = dt({ width: 0, height: 0 });
  It(() => {
    const v = t.current;
    if (!v) return;
    let p = -1, u = -1;
    const d = (k = v.clientWidth, f = v.clientHeight) => {
      k === p && f === u || (p = k, u = f, m({ width: k, height: f }));
    };
    if (d(), typeof ResizeObserver < "u") {
      const k = new ResizeObserver((f) => {
        var b;
        const y = (b = f[0]) == null ? void 0 : b.contentRect;
        d((y == null ? void 0 : y.width) ?? v.clientWidth, (y == null ? void 0 : y.height) ?? v.clientHeight);
      });
      return k.observe(v), () => k.disconnect();
    }
    const h = () => d();
    return window.addEventListener("resize", h), () => window.removeEventListener("resize", h);
  }, [c, t]);
  const g = Zt(() => new Map(n.map((v) => [v.id, v])), [n]), s = n, C = Zt(() => {
    if (!t.current || a.width <= 0 || a.height <= 0) return null;
    const v = 200 / r.z;
    return {
      minX: r.x - v,
      minY: r.y - v,
      maxX: r.x + a.width / r.z + v,
      maxY: r.y + a.height / r.z + v
    };
  }, [r, t, a]), l = bt((v) => {
    if (!C) return !1;
    if (v.id === i || o.has(v.id)) return !0;
    if (v.type === "arrow") {
      const u = jt(v, g, e.current), h = (u.routing === "orthogonal" ? u.pathPoints : null) ?? [u.start, u.end], k = Math.min(...h.map((M) => M.x)), f = Math.max(...h.map((M) => M.x)), y = Math.min(...h.map((M) => M.y)), b = Math.max(...h.map((M) => M.y));
      return f >= C.minX && k <= C.maxX && b >= C.minY && y <= C.maxY;
    }
    const p = pt(v);
    return p.maxX >= C.minX && p.minX <= C.maxX && p.maxY >= C.minY && p.minY <= C.maxY;
  }, [i, o, g, e, C]), x = Zt(
    () => s.filter(l),
    [l, s]
  );
  return { shapeById: g, visiblePaintOrder: x };
}
function Nc({
  editorRef: t,
  editingId: e,
  setShapes: n,
  setAnnouncement: r,
  onDirty: o,
  patchSelected: i
}) {
  const c = bt(() => {
    const x = t.current;
    if (!x || !e) return;
    let v;
    try {
      v = mn(x.innerHTML);
    } catch {
      r("입력 내용이 너무 깊거나 깁니다. 일부 내용을 줄인 뒤 다시 시도해 주세요.");
      return;
    }
    const p = x.scrollHeight;
    n((u) => u.map((d) => {
      if (d.id !== e) return d;
      const h = hr(d) ? { ...d, text: Ye({ ...d, html: v, text: void 0 }), html: void 0 } : { ...d, html: v, text: void 0 };
      if (d.type === "text")
        return d.manualSize ? h : { ...h, ...ic(x, d) };
      if (d.type === "arrow") return h;
      const k = d.type === "note" ? 32 : d.type === "card" ? 96 : (
        // category header + type footer
        (d.type === "frame", 24)
      );
      if (d.type === "note" && Ho(h) > Bo) return h;
      const f = Math.max(d.h, p + k);
      return { ...h, h: f };
    })), o();
  }, [e, o]), a = (x) => {
    var v;
    (v = t.current) == null || v.focus(), document.execCommand("styleWithCSS", !1, "false"), document.execCommand(x), c();
  }, m = () => {
    var u;
    const x = (u = window.getSelection()) == null ? void 0 : u.anchorNode, v = x instanceof Element ? x : x == null ? void 0 : x.parentElement, p = v == null ? void 0 : v.closest("ul, ol");
    return p instanceof HTMLElement ? p : null;
  }, g = (x, v, p) => {
    const u = document.createElement(v);
    for (; x.firstChild; ) u.append(x.firstChild);
    return x.replaceWith(u), u;
  }, s = (x) => {
    const v = t.current;
    if (!v) return;
    v.focus();
    const p = m();
    if (x === "number")
      if ((p == null ? void 0 : p.tagName) === "OL")
        p.removeAttribute("data-list-style");
      else if ((p == null ? void 0 : p.tagName) === "UL")
        g(p, "ol");
      else {
        document.execCommand("insertOrderedList");
        const u = m();
        u == null || u.removeAttribute("data-list-style");
      }
    else if ((p == null ? void 0 : p.tagName) === "UL") {
      const u = p.dataset.listStyle;
      x === u ? document.execCommand("insertUnorderedList") : p.dataset.listStyle = x;
    } else {
      (p == null ? void 0 : p.tagName) === "OL" && document.execCommand("insertOrderedList"), document.execCommand("insertUnorderedList");
      const u = m();
      u && (u.dataset.listStyle = x);
    }
    c();
  };
  return { commitEditorHtml: c, applyFormat: a, applyList: s, onEditorKeyDown: (x) => {
    if (x.key === "Tab") {
      x.preventDefault(), document.execCommand(x.shiftKey ? "outdent" : "indent"), c();
      return;
    }
    if (x.key === " ") {
      const v = window.getSelection();
      if (v && v.isCollapsed && v.anchorNode) {
        const p = v.anchorNode, u = p.textContent || "", d = v.anchorOffset, h = u.slice(0, d).trim();
        if (!m()) {
          if (h === "-" || h === "–") {
            x.preventDefault(), p.textContent = u.slice(d), s("dash");
            return;
          }
          if (h === "*") {
            x.preventDefault(), p.textContent = u.slice(d), s("bullet");
            return;
          }
          if (h === "1.") {
            x.preventDefault(), p.textContent = u.slice(d), s("number");
            return;
          }
        }
      }
    }
  }, applyCustomFontFamily: (x) => {
    const v = _o(x);
    if (!v) {
      i({
        fontFamily: "sans",
        customFontFamily: void 0
      });
      return;
    }
    i({
      fontFamily: "custom",
      customFontFamily: v
    });
  } };
}
const ro = "chois_canvas_ink_style", oo = "chois_canvas_object_snap", io = "chois_canvas_show_grid", ao = "chois_canvas_show_minimap";
function nn(t) {
  try {
    return typeof window > "u" ? null : window.localStorage.getItem(t);
  } catch {
    return null;
  }
}
function rn(t, e) {
  try {
    typeof window < "u" && window.localStorage.setItem(t, e);
  } catch {
  }
}
function Pc(t) {
  const [e, n] = dt(() => nn(ro) === "smoothed" ? "smoothed" : "raw"), [r, o] = dt(() => nn(oo) !== "false"), [i, c] = dt(() => nn(io) !== "false"), [a, m] = dt(() => nn(ao) !== "false"), g = t.drawInkStyle ?? e, s = t.objectSnapEnabled ?? r, C = t.showGrid ?? i, l = t.showMinimap ?? a;
  return It(() => rn(ro, g), [g]), It(() => rn(oo, String(s)), [s]), It(() => rn(io, String(C)), [C]), It(() => rn(ao, String(l)), [l]), { drawInkStyle: g, objectSnapEnabled: s, showGrid: C, minimapEnabled: l, selectInkStyle: (d) => {
    var h;
    t.drawInkStyle === void 0 && n(d), (h = t.onDrawInkStyleChange) == null || h.call(t, d);
  }, selectObjectSnap: (d) => {
    var h;
    t.objectSnapEnabled === void 0 && o(d), (h = t.onObjectSnapEnabledChange) == null || h.call(t, d);
  }, selectShowGrid: (d) => {
    var h;
    t.showGrid === void 0 && c(d), (h = t.onShowGridChange) == null || h.call(t, d);
  }, selectMinimap: (d) => {
    var h;
    t.showMinimap === void 0 && m(d), (h = t.onShowMinimapChange) == null || h.call(t, d);
  } };
}
function Ec({
  boardIdentity: t,
  tool: e,
  activeColor: n,
  defaultActiveColor: r,
  onActiveColorChange: o,
  controlledShapes: i,
  onShapesChange: c,
  onDirty: a
}) {
  const m = ct(null), g = ct(null), [s, C] = dt([]), l = i !== void 0 && c !== void 0, x = ct(/* @__PURE__ */ new WeakMap()), v = Zt(() => {
    const F = x.current;
    return (l ? i ?? [] : s).map((Z) => {
      let et = F.get(Z);
      return et === void 0 && (et = Be(Z), F.set(Z, et)), et;
    }).filter((Z) => Z !== null);
  }, [l, i, s]), p = ct(c);
  p.current = c;
  const u = bt((F) => {
    const Z = p.current;
    if (!Z) {
      C(F);
      return;
    }
    Z(typeof F == "function" ? F : () => F);
  }, []), [d, h] = dt({ x: -400, y: -300, z: 1 }), [k, f] = dt(/* @__PURE__ */ new Set()), [y, b] = dt(null), [M, $] = dt({ kind: "none" }), [w, I] = dt(!1), [Y, X] = dt([]), [S, E] = dt(""), [D, N] = dt(!1), [L, W] = dt(null), [B, A] = dt(!1), [V, ot] = dt(n ?? r ?? "blue"), ht = n ?? V, T = ct(o);
  T.current = o;
  const tt = bt((F) => {
    ot((Z) => {
      var at;
      const et = typeof F == "function" ? F(Z) : F;
      return (at = T.current) == null || at.call(T, et), et;
    });
  }, []), [K, Q] = dt(cn), q = ct(ht);
  q.current = ht;
  const st = ct([]), rt = ct([]), _ = ct(null), P = ct(/* @__PURE__ */ new Map()), H = ct(null), R = ct(null), lt = ct([]), Mt = ct(/* @__PURE__ */ new Set()), xt = ct(v), $t = ct(d), it = ct(e), G = ct(k), Ct = ct(y), kt = ct(!1);
  xt.current = v, $t.current = d, it.current = e, G.current = k, Ct.current = y;
  const we = bt((F) => {
    var Z;
    kt.current = F, F && typeof window < "u" && ((Z = window.getSelection()) == null || Z.removeAllRanges()), A(F);
  }, []), [Lt, be] = dt("ink"), [ke, fe] = dt("yellow"), yt = e === "highlighter" ? ke : Lt, Tt = ct(yt);
  Tt.current = yt;
  const [Ht, Ot] = dt(void 0), [re, _t] = dt(void 0), xe = e === "highlighter" ? re : Ht, wt = ct(xe);
  wt.current = xe;
  const Ut = bt((F) => {
    it.current === "highlighter" ? (fe(F), _t(void 0)) : (be(F), Ot(void 0));
  }, []), Kt = bt((F) => {
    it.current === "highlighter" ? _t(F) : Ot(F);
  }, []), Jt = ct({ kind: "none" }), oe = bt((F) => {
    Jt.current = F, $(F);
  }, []), Ne = bt((F) => {
    G.current = F, f(F);
  }, []);
  ne(() => {
    var Z;
    const F = /* @__PURE__ */ new Set();
    G.current = F, Ct.current = null, P.current.clear(), st.current = [], rt.current = [], _.current = null, R.current = null, lt.current = [], Mt.current.clear(), kt.current = !1, oe({ kind: "none" }), f(F), b(null), I(!1), X([]), W(null), A(!1), E(""), (Z = m.current) == null || Z.focus();
  }, [oe, t]), It(() => {
    let F = !1;
    const Z = () => {
      const at = Qa();
      F || Q(at);
    };
    if (Z(), typeof document > "u" || !("fonts" in document)) return;
    const et = () => Z();
    return document.fonts.addEventListener("loadingdone", et), () => {
      F = !0, document.fonts.removeEventListener("loadingdone", et);
    };
  }, [t]);
  const te = (y ? v.find((F) => F.id === y) : void 0) !== void 0;
  ne(() => {
    if (!y || !te) return;
    const F = () => {
      const et = g.current, at = xt.current.find((Sn) => Sn.id === y);
      if (!et || !at || (et.dataset.seeded !== y && (et.innerHTML = pn(at), et.dataset.seeded = y), document.activeElement === et)) return;
      et.focus();
      const Rt = document.createRange();
      Rt.selectNodeContents(et), Rt.collapse(!1);
      const ie = window.getSelection();
      ie == null || ie.removeAllRanges(), ie == null || ie.addRange(Rt);
    };
    F();
    const Z = requestAnimationFrame(F);
    return () => cancelAnimationFrame(Z);
  }, [y, te]);
  const zt = bt((F) => {
    u((Z) => {
      const et = typeof F == "function" ? F(Z) : F;
      return st.current.push(Z), st.current.length > 100 && st.current.shift(), rt.current = [], et;
    }), a();
  }, [a]), Ke = bt((F) => {
    if (F.length === 0) return;
    let Z = xt.current;
    for (const et of F)
      st.current.push(Z), Z = [...Z, et];
    st.current.length > 100 && st.current.splice(0, st.current.length - 100), rt.current = [], u((et) => [...et, ...F]), a();
  }, [a, u]), wn = bt((F) => {
    const Z = new Set(xt.current.filter((et) => !et.locked && F.has(et.id)).map((et) => et.id));
    return Z.size === 0 ? !1 : (zt((et) => et.filter((at) => Z.has(at.id) || at.parentId && Z.has(at.parentId) ? !1 : at.type !== "arrow" ? !0 : !(at.fromId && Z.has(at.fromId)) && !(at.toId && Z.has(at.toId)))), Ne(/* @__PURE__ */ new Set()), E(`${Z.size}개 삭제됨`), !0);
  }, [zt, Ne]), bn = bt(() => {
    _.current = xt.current;
  }, []), kn = bt(() => {
    const F = _.current;
    _.current = null, !(!F || F === xt.current) && (st.current.push(F), st.current.length > 100 && st.current.shift(), rt.current = [], a());
  }, [a]), je = bt(() => {
    const F = _.current;
    _.current = null, !(!F || F === xt.current) && (xt.current = F, u(F));
  }, [u]), Ue = bt((F, Z) => {
    var Rt;
    const et = (Rt = m.current) == null ? void 0 : Rt.getBoundingClientRect(), at = $t.current;
    return et ? { x: (F - et.left) / at.z + at.x, y: (Z - et.top) / at.z + at.y } : { x: 0, y: 0 };
  }, []), Mn = bt(() => {
    var et;
    const F = (et = m.current) == null ? void 0 : et.getBoundingClientRect(), Z = $t.current;
    return F ? { x: Z.x + F.width / 2 / Z.z, y: Z.y + F.height / 2 / Z.z } : { x: 0, y: 0 };
  }, []), Re = bt((F) => {
    const Z = new Set(xt.current.filter((at) => F.has(at.id) && at.groupId).map((at) => at.groupId));
    if (Z.size === 0) return F;
    const et = new Set(F);
    for (const at of xt.current) at.groupId && Z.has(at.groupId) && et.add(at.id);
    return et;
  }, []);
  return {
    containerRef: m,
    editorRef: g,
    localShapes: s,
    setLocalShapes: C,
    controlled: l,
    shapes: v,
    setShapes: u,
    camera: d,
    setCamera: h,
    cameraRef: $t,
    selected: k,
    setSelected: f,
    selectedRef: G,
    editingId: y,
    setEditingId: b,
    editingIdRef: Ct,
    interaction: M,
    interactionRef: Jt,
    applyInteraction: oe,
    isSpaceDown: w,
    setIsSpaceDown: I,
    guides: Y,
    setGuides: X,
    announcement: S,
    setAnnouncement: E,
    showInspectorPalette: D,
    setShowInspectorPalette: N,
    eraserPos: L,
    setEraserPos: W,
    isPenMode: B,
    setIsPenMode: we,
    penModeRef: kt,
    activeColor: ht,
    setActiveColor: tt,
    activeColorRef: q,
    drawColor: yt,
    setDrawColor: Ut,
    drawColorRef: Tt,
    drawCustomColor: xe,
    setDrawCustomColor: Kt,
    drawCustomColorRef: wt,
    installedFontFamilies: K,
    pointers: P,
    past: st,
    future: rt,
    selectNow: Ne,
    commit: zt,
    deleteSelection: wn,
    beginHistory: bn,
    endHistory: kn,
    cancelHistory: je,
    toPage: Ue,
    viewportCentre: Mn,
    expandToGroups: Re,
    toolRef: it,
    shapesRef: xt,
    liveStrokeCanvasRef: H,
    activeDrawRef: R,
    pendingDrawsRef: lt,
    queuedDrawIdsRef: Mt,
    commitDrawBatch: Ke
  };
}
function Lc({
  containerRef: t,
  camera: e,
  interactionRef: n,
  toolRef: r,
  pointers: o,
  shapesRef: i,
  setCamera: c,
  minZoom: a,
  maxZoom: m,
  shapes: g,
  selected: s,
  editingId: C,
  textualTypes: l,
  onZoomChange: x,
  onSelectionChange: v,
  onLocalCursor: p,
  toPage: u
}) {
  It(() => {
    x == null || x(e.z);
  }, [e.z, x]), It(() => {
    const w = t.current;
    if (!w) return;
    const I = (Y) => {
      if (Y.preventDefault(), Y.ctrlKey || Y.metaKey) {
        const X = w.getBoundingClientRect();
        c((S) => {
          const E = Math.min(m, Math.max(a, S.z * Math.exp(-Y.deltaY * 0.01))), D = Y.clientX - X.left, N = Y.clientY - X.top;
          return { x: S.x + D / S.z - D / E, y: S.y + N / S.z - N / E, z: E };
        });
      } else
        c((X) => ({ ...X, x: X.x + Y.deltaX / X.z, y: X.y + Y.deltaY / X.z }));
    };
    return w.addEventListener("wheel", I, { passive: !1 }), () => w.removeEventListener("wheel", I);
  }, [t, m, a, c]);
  const d = Zt(() => {
    const w = g.filter((I) => s.has(I.id));
    return {
      count: w.length,
      canGroup: w.length > 1,
      canUngroup: w.some((I) => !!I.groupId),
      isTextual: w.length === 1 && l.includes(w[0].type),
      selectedIds: w.map((I) => I.id)
    };
  }, [s, g, l]);
  It(() => {
    v == null || v(d);
  }, [v, d]);
  const h = Zt(() => {
    if (C) {
      const I = g.find((Y) => Y.id === C);
      return I && I.type !== "image" && I.type !== "draw" ? [I] : [];
    }
    const w = g.filter((I) => s.has(I.id));
    return w.length === 1, w;
  }, [C, s, g]), k = Zt(() => h.length === 0 ? null : h[0] ?? null, [h]), f = ct(0), [y, b] = dt(null);
  return { selectionInfo: d, inspectorSelection: h, inspectorShape: k, hoveredShapeId: y, onContainerPointerMove: (w) => {
    if (r.current === "select" && n.current.kind === "none" && o.current.size === 0 && w.pointerType !== "touch") {
      const I = u(w.clientX, w.clientY), Y = i.current, X = new Map(Y.map((D) => [D.id, D])), S = [...Y].reverse().find((D) => un.includes(D.type) && ze(D, I.x, I.y, e.z, X, Y)), E = (S == null ? void 0 : S.id) ?? null;
      E !== y && b(E);
    } else y !== null && b(null);
    if (p) {
      const I = performance.now();
      if (I - f.current < 60) return;
      f.current = I, p(u(w.clientX, w.clientY));
    }
  }, onContainerPointerLeave: () => {
    y !== null && b(null), p == null || p(null);
  } };
}
function hn(t, e) {
  const n = new Set(e);
  for (const r of t) r.parentId && e.has(r.parentId) && n.add(r.id);
  return n;
}
const yn = (t) => ({ x: t.x + t.w / 2, y: t.y + t.h / 2 });
function Tc(t) {
  const e = [t.x, t.x + t.w], n = [t.y, t.y + t.h], r = t.rotation ?? 0;
  if (!r) return { minX: Math.min(...e), minY: Math.min(...n), maxX: Math.max(...e), maxY: Math.max(...n) };
  const o = yn(t), i = Math.cos(r), c = Math.sin(r), a = [[e[0], n[0]], [e[1], n[0]], [e[1], n[1]], [e[0], n[1]]].map(([m, g]) => Ce({ x: m, y: g }, o, i, c));
  return {
    minX: Math.min(...a.map((m) => m.x)),
    minY: Math.min(...a.map((m) => m.y)),
    maxX: Math.max(...a.map((m) => m.x)),
    maxY: Math.max(...a.map((m) => m.y))
  };
}
const Ce = (t, e, n, r) => {
  const o = t.x - e.x, i = t.y - e.y;
  return { x: e.x + o * n - i * r, y: e.y + o * r + i * n };
}, nr = (t) => t.type === "draw" || t.type === "arrow";
function Uo(t, e) {
  const n = t.filter((o) => e.has(o.id));
  if (n.length === 0) return null;
  if (n.length === 1 && !nr(n[0])) return yn(n[0]);
  const r = n.map(Tc).reduce((o, i) => ({
    minX: Math.min(o.minX, i.minX),
    minY: Math.min(o.minY, i.minY),
    maxX: Math.max(o.maxX, i.maxX),
    maxY: Math.max(o.maxY, i.maxY)
  }));
  return { x: (r.minX + r.maxX) / 2, y: (r.minY + r.maxY) / 2 };
}
function rr(t, e, n, r) {
  const o = hn(t, e), i = Math.cos(n), c = Math.sin(n);
  return t.map((a) => {
    var s;
    if (!o.has(a.id) || a.locked || n === 0) return a;
    if (a.type === "draw" && a.points) {
      const C = a.points.map(([u, d]) => {
        const h = Ce({ x: u, y: d }, r, i, c);
        return [h.x, h.y];
      }), l = C.map((u) => u[0]), x = C.map((u) => u[1]), v = Math.min(...l), p = Math.min(...x);
      return { ...a, points: C, x: v, y: p, w: Math.max(...l) - v, h: Math.max(...x) - p };
    }
    if (a.type === "arrow") {
      if (a.fromId || a.toId) return a;
      const C = Ce({ x: a.x, y: a.y }, r, i, c), l = Ce({ x: a.x + a.w, y: a.y + a.h }, r, i, c);
      return {
        ...a,
        x: C.x,
        y: C.y,
        w: l.x - C.x,
        h: l.y - C.y,
        orthogonalWaypoints: (s = a.orthogonalWaypoints) == null ? void 0 : s.map((x) => Ce(x, r, i, c))
      };
    }
    const m = yn(a), g = Ce(m, r, i, c);
    return {
      ...a,
      x: a.x + g.x - m.x,
      y: a.y + g.y - m.y,
      rotation: (a.rotation ?? 0) + n
    };
  });
}
function Dc(t, e, n) {
  if (n === 0) {
    let o = t;
    for (const i of t)
      !e.has(i.id) || i.locked || nr(i) || !i.rotation || (o = rr(o, /* @__PURE__ */ new Set([i.id]), -i.rotation, yn(i)));
    return o.map((i) => e.has(i.id) && !nr(i) && i.rotation !== void 0 && Math.abs(i.rotation) < 1e-9 ? { ...i, rotation: void 0 } : i);
  }
  const r = Uo(t, e);
  return r ? rr(t, e, n, r) : t;
}
function Fc(t, e, n) {
  const r = hn(t, e), o = [...t];
  switch (n) {
    case "front":
      return [...t.filter((i) => !r.has(i.id)), ...t.filter((i) => r.has(i.id))];
    case "back":
      return [...t.filter((i) => r.has(i.id)), ...t.filter((i) => !r.has(i.id))];
    case "forward":
      for (let i = o.length - 2; i >= 0; i--) {
        const c = o[i], a = o[i + 1];
        c && a && r.has(c.id) && !r.has(a.id) && (o[i] = a, o[i + 1] = c);
      }
      return o;
    case "backward":
      for (let i = 1; i < o.length; i++) {
        const c = o[i], a = o[i - 1];
        c && a && r.has(c.id) && !r.has(a.id) && (o[i] = a, o[i - 1] = c);
      }
      return o;
    default: {
      const i = n;
      throw new Error(String(i));
    }
  }
}
const Wc = 2048, Oc = 480;
function _c(t, e) {
  const n = Math.min(1, Oc / Math.max(t, e, 1));
  return { w: Math.max(1, Math.round(t * n)), h: Math.max(1, Math.round(e * n)) };
}
function Ac(t) {
  if (!t) return { images: [], text: null };
  const e = [];
  for (const r of Array.from(t.items ?? []))
    if (r.kind === "file" && r.type.startsWith("image/")) {
      const o = r.getAsFile();
      o && e.push(o);
    }
  if (e.length === 0)
    for (const r of Array.from(t.files ?? [])) r.type.startsWith("image/") && e.push(r);
  const n = t.getData("text/plain");
  return { images: e, text: n || null };
}
async function Bc() {
  if (typeof navigator > "u" || !navigator.clipboard) return null;
  const t = navigator.clipboard;
  if (typeof t.read == "function")
    try {
      const e = await t.read(), n = [];
      let r = null;
      for (const o of e) {
        const i = o.types.find((c) => c.startsWith("image/"));
        i ? n.push(await o.getType(i)) : r === null && o.types.includes("text/plain") && (r = await (await o.getType("text/plain")).text());
      }
      return { images: n, text: r };
    } catch {
    }
  if (typeof t.readText == "function")
    try {
      return { images: [], text: await t.readText() };
    } catch {
      return null;
    }
  return null;
}
async function Hc(t) {
  if (typeof createImageBitmap == "function") {
    const n = await createImageBitmap(t);
    return { source: n, width: n.width, height: n.height, close: () => n.close() };
  }
  const e = URL.createObjectURL(t);
  try {
    const n = new Image();
    return n.decoding = "async", n.src = e, await n.decode(), { source: n, width: n.naturalWidth, height: n.naturalHeight, close: () => URL.revokeObjectURL(e) };
  } catch (n) {
    throw URL.revokeObjectURL(e), n;
  }
}
async function Kc(t, e = "붙여넣은 이미지") {
  const n = await Hc(t);
  try {
    const r = Math.min(1, Wc / Math.max(n.width, n.height, 1)), o = Math.max(1, Math.round(n.width * r)), i = Math.max(1, Math.round(n.height * r)), c = document.createElement("canvas");
    c.width = o, c.height = i;
    const a = c.getContext("2d");
    if (!a) throw new Error("이미지를 그릴 수 없습니다.");
    return a.drawImage(n.source, 0, 0, o, i), { src: t.type === "image/png" ? c.toDataURL("image/png") : c.toDataURL("image/jpeg", 0.9), fileName: e, ..._c(n.width, n.height) };
  } finally {
    n.close();
  }
}
const At = 24, Ro = "choi01-canvas-selection";
function co(t) {
  var e;
  return {
    ...t,
    points: (e = t.points) == null ? void 0 : e.map(([n, r]) => [n, r]),
    orthogonalWaypoints: t.type === "arrow" && t.orthogonalWaypoints ? t.orthogonalWaypoints.map((n) => ({ ...n })) : void 0
  };
}
function jc(t) {
  try {
    const e = JSON.parse(t);
    return !e || typeof e != "object" || !("marker" in e) || e.marker !== Ro || !("shapes" in e) || !Array.isArray(e.shapes) ? null : e.shapes.map((n) => xo(n));
  } catch {
    return null;
  }
}
function Uc({
  containerRef: t,
  shapesRef: e,
  clipboardRef: n,
  selectedRef: r,
  commit: o,
  deleteSelection: i,
  selectNow: c,
  setAnnouncement: a,
  createId: m,
  viewportCentre: g
}) {
  return Zt(() => {
    const s = () => (g == null ? void 0 : g()) ?? { x: 0, y: 0 }, C = (u, d) => {
      o((h) => [...h, ...u]), e.current = [...e.current, ...u], c(new Set(u.map((h) => h.id))), a(d);
    }, l = async (u) => {
      const d = await Promise.all(u.map((y) => Kc(y).catch(() => null))), h = s();
      let k = h.y;
      const f = [];
      for (const y of d) {
        if (!y) continue;
        const b = Be({ id: m(), type: "image", ...y, x: h.x - y.w / 2, y: k - (f.length === 0 ? y.h / 2 : 0) });
        b && (f.push(b), k = b.y + y.h + 32);
      }
      return f.length === 0 ? (a("이미지를 붙여넣지 못했습니다"), !1) : (C(f, String(f.length) + "개 이미지 붙여넣음"), !0);
    }, x = (u) => {
      const d = u.replace(/\r\n?/g, `
`).split(`
`), h = Math.max(...d.map((M) => M.length)), k = Math.min(480, Math.max(120, h * 9 + 24)), f = Math.max(44, d.length * 24 + 20), y = s(), b = Be({ id: m(), type: "text", x: y.x - k / 2, y: y.y - f / 2, w: k, h: f, text: u });
      return b ? (C([b], "텍스트 붙여넣음"), !0) : !1;
    }, v = (u) => {
      const d = new Map(u.map((f) => [f.id, m()])), h = /* @__PURE__ */ new Map(), k = u.map((f) => {
        var b;
        let y = f.groupId;
        return y && (h.has(y) || h.set(y, m("g")), y = h.get(y)), {
          ...co(f),
          id: d.get(f.id) ?? m(),
          parentId: f.parentId ? d.get(f.parentId) ?? f.parentId : void 0,
          fromId: f.fromId ? d.get(f.fromId) ?? f.fromId : void 0,
          toId: f.toId ? d.get(f.toId) ?? f.toId : void 0,
          x: f.x + At,
          y: f.y + At,
          groupId: y,
          locked: void 0,
          points: (b = f.points) == null ? void 0 : b.map(([M, $]) => [M + At, $ + At]),
          orthogonalWaypoints: f.type === "arrow" && f.orthogonalWaypoints ? f.orthogonalWaypoints.map((M) => ({ x: M.x + At, y: M.y + At })) : void 0
        };
      });
      o((f) => [...f, ...k]), c(new Set(k.map((f) => f.id))), a(String(k.length) + "개 붙여넣음");
    }, p = async (u) => {
      if (u.images.length > 0) return l(u.images);
      const d = u.text ? jc(u.text) : null;
      if (d && d.length > 0)
        return v(d), !0;
      if (u.text && u.text.trim()) return x(u.text);
      const h = n.current;
      return h && h.length > 0 ? (v(h), !0) : !1;
    };
    return {
      pasteContent: p,
      pasteClipboard: async () => {
        const u = await Bc();
        if (u && await p(u)) return;
        const d = n.current;
        if (d && d.length > 0) {
          v(d);
          return;
        }
        a("붙여넣을 내용이 없습니다");
      },
      copySelected: () => {
        var h;
        const u = hn(e.current, r.current), d = e.current.filter((k) => u.has(k.id)).map(co);
        d.length !== 0 && (n.current = d, typeof navigator < "u" && ((h = navigator.clipboard) != null && h.writeText) && navigator.clipboard.writeText(JSON.stringify({ marker: Ro, shapes: d })).catch(() => {
        }), a(String(d.length) + "개 복사됨"));
      },
      rotateSelected: (u) => {
        const d = r.current;
        d.size !== 0 && (o((h) => Dc(h, d, u)), a(u === 0 ? "회전 초기화됨" : "회전됨"));
      },
      reorderSelected: (u) => {
        const d = r.current;
        d.size !== 0 && (o((h) => Fc(h, d, u)), a("레이어 순서 변경됨"));
      },
      deleteSelected: () => {
        i(r.current);
      },
      toggleLocked: () => {
        const u = r.current;
        if (u.size === 0) return;
        const d = e.current.filter((h) => u.has(h.id)).every((h) => h.locked);
        o((h) => h.map((k) => u.has(k.id) ? { ...k, locked: !d || void 0 } : k)), a(d ? "잠금 해제됨" : "잠김");
      },
      duplicateSelected: () => {
        var f;
        const u = hn(e.current, r.current);
        if (u.size === 0) return;
        const d = [], h = /* @__PURE__ */ new Map(), k = new Map(e.current.filter((y) => u.has(y.id)).map((y) => [y.id, m()]));
        for (const y of e.current) {
          if (!u.has(y.id)) continue;
          let b = y.groupId;
          b && (h.has(b) || h.set(b, m("g")), b = h.get(b)), d.push({
            ...y,
            id: k.get(y.id) ?? m(),
            parentId: y.parentId ? k.get(y.parentId) ?? y.parentId : void 0,
            fromId: y.fromId ? k.get(y.fromId) ?? y.fromId : void 0,
            locked: void 0,
            toId: y.toId ? k.get(y.toId) ?? y.toId : void 0,
            x: y.x + At,
            y: y.y + At,
            groupId: b,
            points: (f = y.points) == null ? void 0 : f.map(([M, $]) => [M + At, $ + At]),
            orthogonalWaypoints: y.type === "arrow" && y.orthogonalWaypoints ? y.orthogonalWaypoints.map((M) => ({ x: M.x + At, y: M.y + At })) : void 0
          });
        }
        o((y) => [...y, ...d]), c(new Set(d.map((y) => y.id))), a(`${d.length}개 복제됨`);
      },
      group: () => {
        var h;
        const u = r.current;
        if (u.size < 2) return;
        const d = m("g");
        o((k) => k.map((f) => u.has(f.id) ? { ...f, groupId: d } : f)), a(`${u.size}개 그룹화됨`), (h = t.current) == null || h.focus();
      },
      ungroup: () => {
        var d;
        const u = r.current;
        u.size !== 0 && (o((h) => h.map((k) => u.has(k.id) ? { ...k, groupId: void 0 } : k)), a("그룹 해제됨"), (d = t.current) == null || d.focus());
      }
    };
  }, [n, o, t, m, i, c, r, a, e, g]);
}
function on(t) {
  if (t.length === 0) return null;
  let e = 1 / 0, n = 1 / 0, r = -1 / 0, o = -1 / 0;
  for (const i of t) {
    const c = pt(i);
    e = Math.min(e, c.minX), n = Math.min(n, c.minY), r = Math.max(r, c.maxX), o = Math.max(o, c.maxY);
  }
  return { minX: e, minY: n, maxX: r, maxY: o };
}
function We(t, e, n, r, o) {
  const c = Math.min(o, Math.max(
    r,
    Math.min(e / (t.maxX - t.minX + 160), n / (t.maxY - t.minY + 160))
  ));
  return {
    x: (t.minX + t.maxX) / 2 - e / 2 / c,
    y: (t.minY + t.maxY) / 2 - n / 2 / c,
    z: c
  };
}
function jn(t, e, n, r) {
  return { x: t.x - e / 2 / r, y: t.y - n / 2 / r, z: r };
}
function Rc(t, e, n, r) {
  return t.minX >= e.x && t.maxX <= e.x + n / e.z && t.minY >= e.y && t.maxY <= e.y + r / e.z;
}
const Go = (t) => ({
  id: "view",
  version: 1,
  shapes: t
});
function Gc(t, e) {
  return Ti(Go(t), e);
}
function Vc(t, e, n) {
  return Di(Go(t), e, n);
}
function Vo(t, e, n = t) {
  if (t.length === 0) return null;
  const r = new Map(n.map((u) => [u.id, u])), o = /* @__PURE__ */ new Map(), i = (u) => {
    const d = o.get(u.id);
    if (d) return d;
    const h = jt(u, r, n);
    return o.set(u.id, h), h;
  }, c = (u) => {
    var k;
    if (u.type !== "arrow") return pt(u);
    const d = i(u), h = (k = d.pathPoints) != null && k.length ? d.pathPoints : d.routing === "curved" ? [d.start, d.control, d.end] : [d.start, d.end];
    return {
      minX: Math.min(...h.map((f) => f.x)),
      minY: Math.min(...h.map((f) => f.y)),
      maxX: Math.max(...h.map((f) => f.x)),
      maxY: Math.max(...h.map((f) => f.y))
    };
  };
  let a = 1 / 0, m = 1 / 0, g = -1 / 0, s = -1 / 0;
  for (const u of t) {
    const d = c(u);
    a = Math.min(a, d.minX), m = Math.min(m, d.minY), g = Math.max(g, d.maxX), s = Math.max(s, d.maxY);
  }
  const C = 40, l = g - a + C * 2, x = s - m + C * 2;
  if (!Number.isFinite(l) || !Number.isFinite(x) || l > ue.maxExportDimension || x > ue.maxExportDimension || l * x > ue.maxExportPixels) return null;
  const v = (u, d, h, k, f) => {
    const y = u.fontSize ?? h, b = Nt(u), M = Do(pn(u));
    if (M.length === 0) return "";
    const $ = Wt(u), w = u.textAlign === "right" ? "end" : u.textAlign === "center" ? "middle" : u.textAlign === "left" ? "start" : f, I = w === "end" ? $.maxX - 12 : w === "middle" ? ($.minX + $.maxX) / 2 : $.minX + 12, Y = $.minY + y + 12;
    return M.map((X, S) => {
      const E = X.map((D) => `<tspan style="${[
        D.bold ? "font-weight:700" : `font-weight:${k}`,
        D.italic ? "font-style:italic" : "",
        D.underline ? "text-decoration:underline" : ""
      ].filter(Boolean).join(";")}">${Gt(D.text)}</tspan>`).join("");
      return `<text x="${I}" y="${Y + S * y * 1.4}" font-family="${Gt(b)}" font-size="${y}" fill="${d}" text-anchor="${w}">${E}</text>`;
    }).join("");
  }, p = t.map((u) => {
    const d = mt[u.color ?? "blue"], h = Wt(u), k = Bt(u), f = u.rotation ? ` transform="rotate(${u.rotation * 180 / Math.PI} ${k.x} ${k.y})"` : "", y = u.strokeColor ?? (u.color ? mt[u.color].border : J.ink);
    if (u.type === "draw" && u.points) {
      const X = To(u), S = Gt(He(u)), E = X.opacity === 1 ? "" : ` stroke-opacity="${X.opacity}" fill-opacity="${X.opacity}"`;
      return `<path d="${X.d}" fill="${X.filled ? S : "none"}" stroke="${X.filled ? "none" : S}" stroke-width="${X.width}"${E} stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    if (u.type === "arrow") {
      const X = i(u), S = u.strokeWidth ?? 2.5, E = Math.max(10, 8 + S * 2), D = Math.max(4, 2 + S), N = X.routing === "orthogonal" && X.pathPoints ? X.pathPoints : null, L = N && N.length > 1, W = L ? Vn(N) : X.routing === "curved" ? `M ${X.start.x} ${X.start.y} Q ${X.control.x} ${X.control.y} ${X.end.x} ${X.end.y}` : `M ${X.start.x} ${X.start.y} L ${X.end.x} ${X.end.y}`, B = L ? zo(N) : X.routing === "curved" ? (() => {
        const K = Ie(0.94, X.start, X.control, X.end);
        return Math.atan2(X.end.y - K.y, X.end.x - K.x);
      })() : Math.atan2(X.end.y - X.start.y, X.end.x - X.start.x), A = L ? _e(N[0], N[1]) : X.routing === "orthogonal" && X.start.side ? X.start.side === "e" ? 0 : X.start.side === "w" ? Math.PI : X.start.side === "s" ? Math.PI / 2 : -Math.PI / 2 : _e(X.start, X.end), V = u.strokeStyle === "dashed" ? ' stroke-dasharray="8 5"' : u.strokeStyle === "dotted" ? ' stroke-dasharray="1.5 4"' : "", ot = (K, Q, q, st) => {
        if (K === "dot") return `<circle cx="${Q}" cy="${q}" r="${D}" fill="${y}"/>`;
        if (K === "none") return "";
        const rt = `${Q - E * Math.cos(st - 0.4)},${q - E * Math.sin(st - 0.4)}`, _ = `${Q - E * Math.cos(st + 0.4)},${q - E * Math.sin(st + 0.4)}`;
        return `<polygon points="${Q},${q} ${rt} ${_}" fill="${y}"/>`;
      }, ht = X.routing === "orthogonal" && X.pathPoints ? sr(X.pathPoints) : X.bend === 0 ? { x: (X.start.x + X.end.x) / 2, y: (X.start.y + X.end.y) / 2 } : Ie(0.5, X.start, X.control, X.end), T = Ye(u), tt = T ? `<text x="${ht.x}" y="${ht.y - 6}" text-anchor="middle" font-family="${Gt(Nt(u))}" font-size="${u.fontSize ?? 12}" fill="${y}">${Gt(T)}</text>` : "";
      return `<path d="${W}" fill="none" stroke="${y}" stroke-width="${S}" stroke-linecap="round" stroke-linejoin="round"${V}/>` + ot(u.arrowEnd ?? "arrow", X.end.x, X.end.y, B) + ot(u.arrowStart ?? "none", X.start.x, X.start.y, A + Math.PI) + tt;
    }
    if (u.type === "image" && u.src) {
      const X = Jn(u.src);
      return X ? `<image href="${Gt(X)}" x="${h.minX}" y="${h.minY}" width="${h.maxX - h.minX}" height="${h.maxY - h.minY}"${f}/>` : "";
    }
    if (u.type === "frame")
      return `<g${f}><rect x="${h.minX}" y="${h.minY}" width="${h.maxX - h.minX}" height="${h.maxY - h.minY}" fill="none" stroke="${J.slate400}" stroke-width="${u.strokeWidth ?? 2}" rx="4"/><text x="${h.minX}" y="${h.minY - 8}" font-family="Inter, system-ui, sans-serif" font-size="13" fill="${J.muted}">${Gt(u.text ?? "프레임")}</text></g>`;
    if (u.type === "note")
      return `<g${f}><rect x="${h.minX}" y="${h.minY}" width="${h.maxX - h.minX}" height="${h.maxY - h.minY}" fill="${Xe(u)}"/><rect x="${h.minX}" y="${h.minY}" width="${h.maxX - h.minX}" height="6" fill="${d.border}"/>` + v(u, de(u), 14, "600", "start") + "</g>";
    if (u.type === "card") {
      const X = u.cardStyle === "glass";
      return `<g${f}><rect x="${h.minX}" y="${h.minY}" width="${h.maxX - h.minX}" height="${h.maxY - h.minY}" rx="16" fill="${X ? J.glassFill : J.slateCard}"/><text x="${h.minX + 16}" y="${h.minY + 24}" font-family="Inter, system-ui, sans-serif" font-size="10" fill="${J.slate400}">[ ${Gt(u.category ?? "ENTITY")} ]</text>` + v(u, J.white, 16, "700", "start") + "</g>";
    }
    const b = u.type === "rect" || u.type === "ellipse" || u.type === "triangle" || u.type === "diamond" || u.type === "hexagon" || u.type === "star" ? u.strokeWidth ?? 2 : 2, M = Xe(u), $ = Po(u), w = u.type === "triangle" || u.type === "diamond" || u.type === "hexagon" || u.type === "star", I = w ? Eo(u.type, h.maxX - h.minX, h.maxY - h.minY).split(" ").map((X) => {
      const [S, E] = X.split(",").map(Number);
      return `${S + h.minX},${E + h.minY}`;
    }).join(" ") : "", Y = u.type === "ellipse" ? `<ellipse cx="${(h.minX + h.maxX) / 2}" cy="${(h.minY + h.maxY) / 2}" rx="${(h.maxX - h.minX) / 2}" ry="${(h.maxY - h.minY) / 2}" fill="${M}" stroke="${$}" stroke-width="${b}"/>` : w ? `<polygon points="${I}" fill="${M}" stroke="${$}" stroke-width="${b}" stroke-linejoin="round"/>` : `<rect x="${h.minX}" y="${h.minY}" width="${h.maxX - h.minX}" height="${h.maxY - h.minY}" rx="12" fill="${M}" stroke="${$}" stroke-width="${b}"/>`;
    return `<g${f}>${Y}${v(u, d.text, 14, "700", "middle")}</g>`;
  }).join(`
`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${l}" height="${x}" viewBox="${a - C} ${m - C} ${l} ${x}"><rect x="${a - C}" y="${m - C}" width="${l}" height="${x}" fill="${e ? J.canvasDark : J.canvasLight}"/>` + p + "</svg>";
}
function qc(t, e) {
  return Vo(t, e);
}
function qo(t, e, n) {
  return Vo(
    t.filter((r) => e.has(r.id)),
    n,
    t
  );
}
async function or(t) {
  const e = t();
  if (!e) return null;
  const n = /width="([\d.]+)" height="([\d.]+)"/.exec(e), r = Math.ceil(Number((n == null ? void 0 : n[1]) ?? 1200)), o = Math.ceil(Number((n == null ? void 0 : n[2]) ?? 800)), i = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}`, c = new Image();
  c.crossOrigin = "anonymous";
  try {
    await new Promise((l, x) => {
      c.onload = () => l(), c.onerror = () => x(new Error("svg rasterise failed")), c.src = i;
    });
  } catch {
    return null;
  }
  const a = 2, m = r * a, g = o * a;
  if (!Number.isSafeInteger(m) || !Number.isSafeInteger(g) || m > ue.maxExportDimension || g > ue.maxExportDimension || m * g > ue.maxExportPixels) return null;
  const s = document.createElement("canvas");
  s.width = m, s.height = g;
  const C = s.getContext("2d");
  return C ? (C.scale(a, a), C.drawImage(c, 0, 0), new Promise((l) => {
    try {
      s.toBlob((x) => l(x), "image/png");
    } catch {
      l(null);
    }
  })) : null;
}
function Zc(t, e, n) {
  if (t.length < 2) return;
  const r = t.filter(
    (l) => l.type !== "draw" && l.type !== "arrow" && l.type !== "frame" && l.type !== "image"
  );
  if (r.length < 2) return;
  const o = r.map((l, x) => ({
    id: l.id,
    i: x,
    x: Bt(l).x,
    // Deterministic jitter breaks the singularity when nodes start at
    // identical positions — otherwise every unit vector is (0, 0) and no
    // force ever separates them.
    y: Bt(l).y,
    vx: 0,
    vy: 0
  }));
  for (let l = 0; l < o.length; l++)
    for (let x = 0; x < l; x++)
      if (Math.abs(o[l].x - o[x].x) < 1 && Math.abs(o[l].y - o[x].y) < 1) {
        const v = 2 * Math.PI * l / o.length;
        o[l].x += Math.cos(v) * 10, o[l].y += Math.sin(v) * 10;
        break;
      }
  const i = new Map(o.map((l) => [l.id, l])), c = [];
  for (const l of t) {
    if (l.type !== "arrow") continue;
    const x = l.fromId ? i.get(l.fromId) : null, v = l.toId ? i.get(l.toId) : null;
    x && v && c.push([x, v]);
  }
  const a = 220, m = a * a, g = 80;
  let s = 400;
  const C = s / g;
  for (let l = 0; l < g; l++) {
    for (let x = 0; x < o.length; x++)
      o[x].vx = 0, o[x].vy = 0;
    for (let x = 0; x < o.length; x++)
      for (let v = x + 1; v < o.length; v++) {
        const p = o[x], u = o[v], d = p.x - u.x, h = p.y - u.y, k = Math.hypot(d, h) || 0.01, f = m / k, y = d / k * f, b = h / k * f;
        p.vx += y, p.vy += b, u.vx -= y, u.vy -= b;
      }
    for (const [x, v] of c) {
      const p = x.x - v.x, u = x.y - v.y, d = Math.hypot(p, u) || 0.01, h = d * d / a, k = p / d * h, f = u / d * h;
      x.vx -= k, x.vy -= f, v.vx += k, v.vy += f;
    }
    for (const x of o) {
      const v = Math.hypot(x.vx, x.vy) || 0.01, p = Math.min(v, s);
      x.x += x.vx / v * p, x.y += x.vy / v * p;
    }
    s = Math.max(0.5, s - C);
  }
  e((l) => l.map((x) => {
    const v = i.get(x.id);
    return v ? { ...x, x: v.x - x.w / 2, y: v.y - x.h / 2 } : x;
  })), n();
}
function Qc(t, {
  controlled: e,
  past: n,
  future: r,
  setLocalShapes: o,
  setCamera: i,
  selectNow: c,
  setEditingId: a
}) {
  let m;
  try {
    m = Fi(t);
  } catch {
    return;
  }
  e || (n.current = [], r.current = [], o(m.shapes.map(Jc))), i(m.camera), c(/* @__PURE__ */ new Set()), a(null);
}
function Jc(t) {
  var e;
  switch (t.type) {
    case "arrow":
      return {
        ...t,
        orthogonalWaypoints: (e = t.orthogonalWaypoints) == null ? void 0 : e.map((n) => ({ x: n.x, y: n.y }))
      };
    case "draw":
      return {
        ...t,
        points: t.points.map(([n, r]) => [n, r])
      };
    case "note":
    case "card":
    case "text":
    case "image":
    case "frame":
    case "rect":
    case "ellipse":
    case "triangle":
    case "diamond":
    case "hexagon":
    case "star":
      return { ...t };
    default:
      return ts(t);
  }
}
function ts(t) {
  throw new Wi(`Unhandled canvas shape type: ${String(t)}.`);
}
const so = (t) => t === "draw" || t === "highlighter";
function es({
  ref: t,
  containerRef: e,
  shapesRef: n,
  selectedRef: r,
  cameraRef: o,
  toolRef: i,
  activeColorRef: c,
  drawColorRef: a,
  setDrawColor: m,
  setActiveColor: g,
  past: s,
  future: C,
  controlled: l,
  isDarkMode: x,
  minZoom: v,
  maxZoom: p,
  onToolChange: u,
  setSelectedStrokeWidth: d,
  onDirty: h,
  commit: k,
  selectNow: f,
  selectionActions: y,
  viewportCentre: b,
  setShapes: M,
  setLocalShapes: $,
  setCamera: w,
  setEditingId: I,
  setAnnouncement: Y,
  createId: X
}) {
  const S = bt((N) => {
    const L = b(), W = Be({
      id: X(),
      x: N.x ?? L.x - N.w / 2,
      y: N.y ?? L.y - N.h / 2,
      ...N
    });
    if (!W) throw new Error("Canvas could not create a valid shape.");
    return k((B) => [...B, W]), f(/* @__PURE__ */ new Set([W.id])), u("select"), Y(`${W.type} 추가됨`), W;
  }, [k, X, u, f, Y, b]), E = bt(() => qc(n.current, x), [x, n]), D = bt(() => qo(
    n.current,
    (r == null ? void 0 : r.current) ?? /* @__PURE__ */ new Set(),
    x
  ), [x, r, n]);
  Ni(t, () => ({
    addNote: (N) => {
      S({ type: "note", w: 180, h: 180, color: N, text: "" }), I(null);
    },
    addCard: (N, L, W, B) => {
      S({ type: "card", w: 260, h: 150, text: N, category: L, cardStyle: W, color: B });
    },
    addText: () => {
      const N = S({ type: "text", w: 220, h: 44, text: "" });
      I(N.id);
    },
    addShape: (N, L, W) => {
      S({
        type: N,
        w: N === "ellipse" ? 220 : 200,
        h: N === "ellipse" ? 110 : 140,
        color: L,
        text: W ?? ""
      });
    },
    addArrow: () => {
      const N = b(), L = { id: X(), type: "arrow", x: N.x - 140, y: N.y, w: 280, h: 0 };
      k((W) => [...W, L]), f(/* @__PURE__ */ new Set([L.id])), u("select");
    },
    addImages: (N) => {
      const L = b();
      let W = L.y;
      const B = N.map((A) => {
        const V = Be({ id: X(), type: "image", ...A, x: L.x - A.w / 2, y: W });
        if (!V) throw new Error("Invalid canvas image.");
        return W += A.h + 32, V;
      });
      k((A) => [...A, ...B]), n.current = [...n.current, ...B], f(new Set(B.map((A) => A.id))), I(null), u("select");
    },
    addImage: (N, L, W, B) => {
      S({ type: "image", w: W, h: B, src: N, fileName: L });
    },
    addFileCard: (N, L, W) => {
      S({ type: "rect", w: 260, h: 120, color: "purple", text: W, src: L, fileName: N });
    },
    updateShapeText: (N, L) => {
      k((W) => W.map((B) => B.id === N && !B.locked ? { ...B, text: L, html: void 0 } : B));
    },
    setSelectedStrokeWidth: d,
    // While a pen tool is active the "active colour" is the pen colour, so
    // hosts that drive the palette through the handle see the same thing the
    // user sees on the canvas. Other tools keep the note/shape colour.
    setActiveColor: (N) => {
      so(i.current) ? m(N) : g(N);
    },
    getActiveColor: () => so(i.current) ? a.current : c.current,
    setTool: u,
    undo: () => {
      const N = s.current.pop();
      N && (C.current.push(n.current), M(N), f(/* @__PURE__ */ new Set()), I(null), h(), Y("실행 취소"));
    },
    redo: () => {
      const N = C.current.pop();
      N && (s.current.push(n.current), M(N), f(/* @__PURE__ */ new Set()), I(null), h(), Y("다시 실행"));
    },
    copySelected: y.copySelected,
    pasteClipboard: y.pasteClipboard,
    deleteSelected: y.deleteSelected,
    duplicateSelected: y.duplicateSelected,
    rotateSelected: y.rotateSelected,
    group: y.group,
    ungroup: y.ungroup,
    reorderSelected: y.reorderSelected,
    zoomBy: (N) => {
      w((L) => {
        var ot;
        const W = (ot = e.current) == null ? void 0 : ot.getBoundingClientRect(), B = Math.min(p, Math.max(v, L.z * N));
        if (!W) return { ...L, z: B };
        const A = L.x + W.width / 2 / L.z, V = L.y + W.height / 2 / L.z;
        return { x: A - W.width / 2 / B, y: V - W.height / 2 / B, z: B };
      });
    },
    zoomTo: (N) => {
      w((L) => {
        var ot;
        const W = (ot = e.current) == null ? void 0 : ot.getBoundingClientRect(), B = Math.min(p, Math.max(v, N));
        if (!W) return { ...L, z: B };
        const A = L.x + W.width / 2 / L.z, V = L.y + W.height / 2 / L.z;
        return { x: A - W.width / 2 / B, y: V - W.height / 2 / B, z: B };
      });
    },
    resetZoom: () => {
      w((N) => {
        var A;
        const L = (A = e.current) == null ? void 0 : A.getBoundingClientRect();
        if (!L) return { ...N, z: 1 };
        const W = N.x + L.width / 2 / N.z, B = N.y + L.height / 2 / N.z;
        return { x: W - L.width / 2, y: B - L.height / 2, z: 1 };
      });
    },
    zoomToFit: () => {
      var T;
      const N = n.current, L = (T = e.current) == null ? void 0 : T.getBoundingClientRect();
      if (N.length === 0 || !L) return;
      let W = 1 / 0, B = 1 / 0, A = -1 / 0, V = -1 / 0;
      for (const tt of N) {
        const K = pt(tt);
        W = Math.min(W, K.minX), B = Math.min(B, K.minY), A = Math.max(A, K.maxX), V = Math.max(V, K.maxY);
      }
      const ot = 80, ht = Math.min(p, Math.max(
        v,
        Math.min(L.width / (A - W + ot * 2), L.height / (V - B + ot * 2))
      ));
      w({
        x: (W + A) / 2 - L.width / 2 / ht,
        y: (B + V) / 2 - L.height / 2 / ht,
        z: ht
      });
    },
    listFrames: () => n.current.filter((N) => N.type === "frame").map((N) => ({ id: N.id, name: Ye(N) })),
    focusShape: (N) => {
      var V;
      const L = n.current.find((ot) => ot.id === N), W = (V = e.current) == null ? void 0 : V.getBoundingClientRect();
      if (!L || !W) return;
      const B = pt(L), A = We(B, W.width, W.height, v, p);
      w({ ...A, z: Math.min(A.z, 1) });
    },
    autoLayout: () => Zc(n.current, k, () => Y("자동 배치 완료")),
    exportSvg: E,
    exportPng: () => or(E),
    exportSvgForSelection: D,
    exportPngForSelection: () => or(D),
    getSnapshot: () => ({ version: "canvas-v1", shapes: n.current, camera: o.current }),
    loadSnapshot: (N) => Qc(N, {
      controlled: l,
      past: s,
      future: C,
      setLocalShapes: $,
      setCamera: w,
      selectNow: f,
      setEditingId: I
    })
  }), [
    S,
    E,
    D,
    k,
    X,
    x,
    p,
    v,
    h,
    u,
    y,
    f,
    w,
    I,
    $,
    d,
    M,
    Y,
    b,
    l
  ]);
}
function ns(t) {
  return t.altKey || !t.ctrlKey && !t.metaKey ? null : t.code === "KeyZ" ? t.shiftKey ? "redo" : "undo" : t.code === "KeyY" ? "redo" : null;
}
function rs(t) {
  if (t.altKey || t.ctrlKey || t.metaKey) return null;
  switch (t.code) {
    case "KeyV":
      return "select";
    case "KeyL":
      return "lasso";
    case "KeyP":
      return "draw";
    case "KeyT":
      return "text";
    case "KeyF":
      return "frame";
    default:
      return null;
  }
}
function os({
  containerRef: t,
  editorRef: e,
  shapesRef: n,
  selectedRef: r,
  editingIdRef: o,
  interactionRef: i,
  applyInteraction: c,
  toolRef: a,
  past: m,
  future: g,
  textualTypes: s,
  setIsSpaceDown: C,
  setEditingId: l,
  setShapes: x,
  setAnnouncement: v,
  commit: p,
  deleteSelection: u,
  selectNow: d,
  onDirty: h,
  onToolChange: k,
  viewActionsRef: f,
  createId: y,
  selectionActions: b
}) {
  const M = bt(($, w) => {
    const I = r.current;
    I.size !== 0 && p((Y) => Y.map((X) => {
      var S;
      return I.has(X.id) && !X.locked ? {
        ...X,
        x: X.x + $,
        y: X.y + w,
        points: (S = X.points) == null ? void 0 : S.map(([E, D]) => [E + $, D + w])
      } : X;
    }));
  }, [p, r]);
  It(() => {
    const $ = (S) => {
      const E = S;
      return !!E && (E.tagName === "INPUT" || E.tagName === "TEXTAREA" || E.isContentEditable);
    }, w = (S) => S instanceof Element && !!S.closest("input, select, button, textarea, option, label, [data-canvas-control]"), I = (S) => {
      var ot, ht, T, tt, K, Q, q, st, rt, _, P, H, R, lt, Mt, xt, $t;
      const E = t.current, D = document.activeElement, N = S.target instanceof Node && !!(E != null && E.contains(S.target)), L = !!E && (D === E || E.contains(D));
      if (!N && !L || w(S.target)) return;
      if (S.code === "Space" && !$(S.target)) {
        C(!0), S.preventDefault();
        return;
      }
      if ($(S.target)) {
        if (S.key === "Escape")
          S.preventDefault(), l(null), (ot = e.current) == null || ot.blur(), (ht = t.current) == null || ht.focus();
        else if ((S.key === "Delete" || S.key === "Backspace") && !o.current) {
          const it = r.current;
          u(it) && S.preventDefault();
        }
        return;
      }
      const W = r.current, B = ns(S);
      if (B) {
        if (S.preventDefault(), B === "redo") {
          const it = g.current.pop();
          it && (m.current.push(n.current), x(it), h(), v("다시 실행"));
        } else {
          const it = m.current.pop();
          it && (g.current.push(n.current), x(it), h(), v("실행 취소"));
        }
        d(/* @__PURE__ */ new Set());
        return;
      }
      const A = S.metaKey || S.ctrlKey;
      if (A && S.key.toLowerCase() === "c") {
        S.preventDefault(), b.copySelected();
        return;
      }
      if (A && S.key.toLowerCase() === "v") return;
      if (A && S.key.toLowerCase() === "d") {
        S.preventDefault(), b.duplicateSelected();
        return;
      }
      if (A && S.key.toLowerCase() === "g") {
        if (S.preventDefault(), S.shiftKey)
          W.size > 0 && (p((it) => it.map((G) => W.has(G.id) ? { ...G, groupId: void 0 } : G)), v("그룹 해제됨"));
        else if (W.size > 1) {
          const it = y("g");
          p((G) => G.map((Ct) => W.has(Ct.id) ? { ...Ct, groupId: it } : Ct)), v(`${W.size}개 그룹화됨`);
        }
        return;
      }
      if (A && S.shiftKey && S.code === "KeyL") {
        S.preventDefault(), W.size > 0 && b.toggleLocked();
        return;
      }
      if (A && S.key.toLowerCase() === "a") {
        S.preventDefault(), d(new Set(n.current.map((it) => it.id))), v(`전체 ${n.current.length}개 선택됨`);
        return;
      }
      if (S.key === "Delete" || S.key === "Backspace") {
        u(W) && S.preventDefault();
        return;
      }
      if (S.key.startsWith("Arrow")) {
        S.preventDefault();
        const it = S.shiftKey ? 10 : 1;
        S.key === "ArrowLeft" && M(-it, 0), S.key === "ArrowRight" && M(it, 0), S.key === "ArrowUp" && M(0, -it), S.key === "ArrowDown" && M(0, it);
        return;
      }
      if (S.key === "Tab" && !o.current && n.current.length > 0) {
        S.preventDefault();
        const it = ((T = n.current.find((kt) => W.has(kt.id))) == null ? void 0 : T.id) ?? null, G = Vc(n.current, it, S.shiftKey ? -1 : 1);
        if (!G) return;
        d(/* @__PURE__ */ new Set([G])), (K = (tt = f == null ? void 0 : f.current) == null ? void 0 : tt.revealShape) == null || K.call(tt, G);
        const Ct = n.current.find((kt) => kt.id === G);
        Ct && v(`${Ct.type} 선택됨: ${Ye(Ct) || "내용 없음"}`);
        return;
      }
      if ((S.metaKey || S.ctrlKey) && !S.altKey && S.code === "KeyF") {
        S.preventDefault(), (q = (Q = f == null ? void 0 : f.current) == null ? void 0 : Q.openFind) == null || q.call(Q);
        return;
      }
      if (S.altKey && !S.metaKey && !S.ctrlKey && S.code === "Digit1") {
        S.preventDefault(), (rt = (st = f == null ? void 0 : f.current) == null ? void 0 : st.fitAll) == null || rt.call(st);
        return;
      }
      if (S.altKey && !S.metaKey && !S.ctrlKey && S.code === "Digit2") {
        S.preventDefault(), (P = (_ = f == null ? void 0 : f.current) == null ? void 0 : _.fitSelection) == null || P.call(_);
        return;
      }
      if (S.altKey && !S.metaKey && !S.ctrlKey && S.code === "Digit3") {
        S.preventDefault(), (R = (H = f == null ? void 0 : f.current) == null ? void 0 : H.zoomMax) == null || R.call(H);
        return;
      }
      if (!o.current && (S.code === "BracketRight" || S.code === "BracketLeft") && !S.metaKey && !S.ctrlKey && !S.altKey) {
        S.preventDefault(), (Mt = (lt = f == null ? void 0 : f.current) == null ? void 0 : lt.smartZoom) == null || Mt.call(lt, S.code === "BracketRight" ? 1 : -1);
        return;
      }
      if (S.key === "Enter" && W.size === 1) {
        const it = n.current.find((G) => W.has(G.id));
        it && !it.locked && s.includes(it.type) && (S.preventDefault(), l(it.id));
        return;
      }
      if (S.key === "Escape") {
        if (i.current.kind === "connect") {
          S.preventDefault(), c({ kind: "none" });
          return;
        }
        if (o.current) {
          S.preventDefault(), l(null), (xt = e.current) == null || xt.blur(), ($t = t.current) == null || $t.focus(), k("select");
          return;
        }
        d(/* @__PURE__ */ new Set()), k("select");
        return;
      }
      const V = rs(S);
      V && (S.preventDefault(), a.current = V, k(V));
    }, Y = (S) => {
      const E = t.current;
      !E || !(document.activeElement === E || E.contains(document.activeElement)) || S.code === "Space" && C(!1);
    }, X = (S) => {
      const E = t.current;
      if (!E) return;
      const D = document.activeElement, N = D === E || E.contains(D), L = S.target instanceof Node && E.contains(S.target);
      if (!N && !L || $(S.target) || $(D) || w(S.target)) return;
      const W = Ac(S.clipboardData);
      S.preventDefault(), b.pasteContent(W).then((B) => {
        B || v("붙여넣을 내용이 없습니다");
      });
    };
    return window.addEventListener("keydown", I), window.addEventListener("keyup", Y), document.addEventListener("paste", X), () => {
      window.removeEventListener("keydown", I), window.removeEventListener("keyup", Y), document.removeEventListener("paste", X);
    };
  }, [
    p,
    t,
    y,
    u,
    o,
    e,
    g,
    M,
    h,
    k,
    m,
    d,
    r,
    v,
    l,
    C,
    x,
    b,
    n,
    s,
    a
  ]);
}
function fn(t) {
  return t.pointerType === "pen";
}
function is() {
  return typeof navigator < "u" && navigator.maxTouchPoints > 0 ? !0 : typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(any-pointer: coarse)").matches;
}
function as(t, e) {
  return e && fn(t);
}
function cs(t, e) {
  return !t || fn(e);
}
function De(t, e) {
  return [(t[0] - e.x) * e.z, (t[1] - e.y) * e.z];
}
function lo(t, e, n, r) {
  if (r === "raw") {
    let m = t[t.length - 1];
    for (const g of e) {
      if (t.length >= ue.maxDrawPoints) return;
      m && g[0] === m[0] && g[1] === m[1] || (t.push(g), m = g);
    }
    return;
  }
  const o = Math.max(n, 0.1), i = 0.05 / o, c = 4 / o;
  let a = t[t.length - 1];
  for (const m of e) {
    if (!a) {
      t.push(m), a = m;
      continue;
    }
    const g = m[0] - a[0], s = m[1] - a[1], C = Math.hypot(g, s);
    if (C < i) continue;
    const l = Math.max(1, Math.ceil(C / c)), x = Math.min(l, ue.maxDrawPoints - t.length);
    if (x <= 0) return;
    for (let v = 1; v <= x; v++) {
      const p = [
        a[0] + g * (v / l),
        a[1] + s * (v / l)
      ];
      t.push(p);
    }
    a = t[t.length - 1];
  }
}
function ss(t) {
  const e = (t.points ?? []).map(([c, a]) => [c, a]);
  if (e.length === 0) return t;
  let n = e[0][0], r = e[0][1], o = n, i = r;
  for (const [c, a] of e)
    n = Math.min(n, c), r = Math.min(r, a), o = Math.max(o, c), i = Math.max(i, a);
  return { ...t, points: e, x: n, y: r, w: o - n, h: i - r };
}
function uo(t, e, n) {
  if (e.type !== "draw") return;
  const r = e.points ?? [];
  if (r.length === 0) return;
  const o = e.strokeWidth ?? 3, i = e.drawMode ?? "pen", c = He(e);
  if (t.save(), t.globalAlpha = i === "highlighter" ? 0.35 : 1, t.fillStyle = c, r.length === 1 && e.inkStyle === void 0) {
    const [s, C] = De(r[0], n);
    t.beginPath(), t.arc(s, C, Math.max(an(o, i) * n.z, 0.5), 0, Math.PI * 2), t.fill(), t.restore();
    return;
  }
  if (typeof Path2D == "function") {
    const s = Qn(e);
    t.scale(n.z, n.z), t.translate(-n.x, -n.y);
    const C = new Path2D(s.d);
    s.filled ? t.fill(C) : (t.strokeStyle = c, t.lineWidth = s.width, t.lineCap = "round", t.lineJoin = "round", t.stroke(C)), t.restore();
    return;
  }
  if (r.length === 1 || e.inkStyle === "raw" && r.every(([s, C]) => s === r[0][0] && C === r[0][1])) {
    const [s, C] = De(r[0], n);
    t.beginPath(), t.arc(s, C, an(o, i) * n.z, 0, Math.PI * 2), t.fill(), t.restore();
    return;
  }
  if (e.inkStyle === "raw") {
    t.beginPath();
    const s = r.map((x) => De(x, n));
    t.moveTo(s[0][0], s[0][1]);
    for (let x = 1; x < s.length - 1; x++) {
      const [v, p] = s[x], [u, d] = s[x + 1];
      t.quadraticCurveTo(v, p, (v + u) / 2, (p + d) / 2);
    }
    const [C, l] = s[s.length - 1];
    t.lineTo(C, l), t.strokeStyle = c, t.lineWidth = an(o, i) * 2 * n.z, t.lineCap = "round", t.lineJoin = "round", t.stroke(), t.restore();
    return;
  }
  const a = Lo(r, o, i);
  if (a.length === 0) {
    t.restore();
    return;
  }
  t.beginPath();
  const [m, g] = De([a[0][0], a[0][1]], n);
  t.moveTo(m, g);
  for (let s = 1; s < a.length; s++) {
    const [C, l] = De([a[s][0], a[s][1]], n);
    t.lineTo(C, l);
  }
  t.closePath(), t.fill(), t.restore();
}
function ls(t, e, n, r) {
  const o = Math.max(1, Math.min(2, r)), i = Math.max(1, Math.round(e * o)), c = Math.max(1, Math.round(n * o));
  return t.width !== i && (t.width = i), t.height !== c && (t.height = c), t.style.width = `${e}px`, t.style.height = `${n}px`, o;
}
function xn(t, e, n, r, o = 1) {
  var a;
  if (!t) return;
  const i = (a = t.getContext) == null ? void 0 : a.call(t, "2d");
  if (!i) return;
  const c = Math.max(1, Math.min(2, o || 1));
  i.setTransform(1, 0, 0, 1, 0, 0), i.clearRect(0, 0, t.width, t.height), i.setTransform(c, 0, 0, c, 0, 0);
  for (const m of e) uo(i, m, r);
  n && uo(i, n, r), i.setTransform(1, 0, 0, 1, 0, 0);
}
const ds = 400;
function us({
  drawing: t,
  containerRef: e,
  editorRef: n,
  pointers: r,
  interactionRef: o,
  editingIdRef: i,
  cameraRef: c,
  shapesRef: a,
  selectedRef: m,
  toolRef: g,
  penModeRef: s,
  activeColorRef: C,
  drawColorRef: l,
  drawCustomColorRef: x,
  drawStrokeWidth: v,
  drawInkStyle: p,
  camera: u,
  shapes: d,
  selected: h,
  isSpaceDown: k,
  textualTypes: f,
  setShapes: y,
  setEditingId: b,
  applyInteraction: M,
  selectNow: $,
  beginHistory: w,
  cancelHistory: I,
  commit: Y,
  onToolChange: X,
  expandToGroups: S,
  toPage: E,
  createId: D,
  liveStrokeCanvasRef: N,
  activeDrawRef: L,
  pendingDrawsRef: W,
  setIsPenMode: B
}) {
  const A = D, V = ct(null), ot = (P, H) => {
    var xt;
    const R = ((xt = e.current) == null ? void 0 : xt.dataset.canvasActiveTool) === "text" ? "text" : g.current;
    if (R !== "note" && R !== "text") return;
    const lt = E(P, H);
    if (R === "text") {
      const $t = new Map(a.current.map((G) => [G.id, G])), it = [...a.current].reverse().find((G) => f.includes(G.type) && ze(G, lt.x, lt.y, c.current.z, $t, a.current));
      if (it) {
        $(/* @__PURE__ */ new Set([it.id])), b(it.id), g.current = "select", X("select");
        return;
      }
    }
    const Mt = R === "note" ? { id: A(), type: "note", x: lt.x - 90, y: lt.y - 90, w: 180, h: 180, color: "yellow", text: "" } : { id: A(), type: "text", x: lt.x, y: lt.y - 22, w: 220, h: 44, text: "" };
    Y(($t) => [...$t, Mt]), $(/* @__PURE__ */ new Set([Mt.id])), b(Mt.id), g.current = "select", X("select");
  };
  It(() => {
    const P = (R) => {
      var lt;
      s.current || R.target instanceof Element && R.target.closest('[role="textbox"], [data-canvas-inspector], [data-canvas-find], [data-canvas-minimap], [data-canvas-floating-bar]') || (lt = e.current) != null && lt.contains(R.target) && ot(R.clientX, R.clientY);
    }, H = (R) => {
      var lt;
      s.current && (R.target instanceof Element && R.target.closest("[data-canvas-editor]") || (R.preventDefault(), (lt = window.getSelection()) == null || lt.removeAllRanges()));
    };
    return window.addEventListener("click", P, !0), document.addEventListener("selectstart", H, !0), () => {
      window.removeEventListener("click", P, !0), document.removeEventListener("selectstart", H, !0);
    };
  }, [e, s]);
  const ht = () => {
    const [P, H] = [...r.current.values()], R = c.current;
    M({
      kind: "pinch",
      startDist: Math.hypot(H.x - P.x, H.y - P.y) || 1,
      startZoom: R.z,
      startMidX: (P.x + H.x) / 2,
      startMidY: (P.y + H.y) / 2,
      camX: R.x,
      camY: R.y
    });
  };
  return { onPointerDown: (P) => {
    var be, ke, fe;
    let H = g.current;
    const R = P.target instanceof Element ? P.target : P.currentTarget, lt = P.currentTarget.hasPointerCapture(P.pointerId) || R.hasPointerCapture(P.pointerId);
    if (!s.current && as(P, lt || is()) && (I(), r.current.clear(), L.current = null, xn(
      N.current,
      W.current,
      null,
      c.current,
      window.devicePixelRatio || 1
    ), M({ kind: "none" }), H !== "draw" && H !== "highlighter" && H !== "eraser" && (H = "draw", g.current = "draw", X("draw")), B(!0)), s.current && P.pointerType === "touch") {
      if (P.cancelable && P.preventDefault(), o.current.kind !== "none") return;
      r.current.set(P.pointerId, { x: P.clientX, y: P.clientY });
      try {
        P.currentTarget.setPointerCapture(P.pointerId);
      } catch {
      }
      r.current.size === 2 && ht();
      return;
    }
    if (!cs(s.current, P)) {
      P.cancelable && P.preventDefault();
      return;
    }
    fn(P) && o.current.kind === "drawing" && t.finish(), s.current && fn(P) && (o.current.kind === "none" || o.current.kind === "pinch") && (r.current.clear(), M({ kind: "none" }));
    const Mt = P.target instanceof Element ? P.target : null, xt = !!(Mt != null && Mt.closest("[data-canvas-editor]")) && i.current !== null;
    r.current.set(P.pointerId, { x: P.clientX, y: P.clientY });
    const $t = o.current;
    if ($t.kind === "drawing" && $t.pointerId !== P.pointerId) {
      r.current.delete(P.pointerId);
      return;
    }
    !xt && P.cancelable && P.preventDefault();
    const it = P.currentTarget;
    try {
      it.setPointerCapture(P.pointerId);
    } catch {
    }
    if (r.current.size === 2) {
      ht();
      return;
    }
    if (r.current.size > 2) return;
    if (P.button === 1 || k || H === "hand" || P.button === 0 && H === "select" && P.altKey) {
      M({ kind: "pan", startX: P.clientX, startY: P.clientY, camX: u.x, camY: u.y });
      return;
    }
    if (P.button !== 0) return;
    const G = E(P.clientX, P.clientY), Ct = m.current;
    if (xt || (b(null), (be = n.current) == null || be.blur(), (ke = e.current) == null || ke.focus()), H === "draw" || H === "highlighter") {
      const yt = new Map(d.map((Ot) => [Ot.id, Ot])), Tt = [...d].reverse().find((Ot) => Ot.type === "note" && ze(Ot, G.x, G.y, u.z, yt, d)), Ht = {
        id: A(),
        type: "draw",
        x: G.x,
        y: G.y,
        w: 0,
        h: 0,
        points: [[G.x, G.y]],
        color: l.current,
        ...x.current ? { strokeColor: x.current } : {},
        strokeWidth: v,
        inkStyle: p,
        drawMode: H === "highlighter" ? "highlighter" : "pen",
        ...Tt ? { parentId: Tt.id } : {}
      };
      t.start(Ht, P);
      return;
    }
    if (H === "arrow" || H === "frame" || Oi.includes(H)) {
      const yt = H, Tt = H === "arrow" ? { id: A(), type: "arrow", x: G.x, y: G.y, w: 0, h: 0, color: C.current } : H === "frame" ? { id: A(), type: "frame", x: G.x, y: G.y, w: 0, h: 0, text: "프레임" } : { id: A(), type: yt, x: G.x, y: G.y, w: 0, h: 0, color: C.current, text: "" };
      w(), y((Ht) => [...Ht, Tt]), M({ kind: "creating", id: Tt.id, startX: G.x, startY: G.y });
      return;
    }
    if (H === "note" || H === "text") {
      ot(P.clientX, P.clientY);
      return;
    }
    if (H === "eraser") {
      w(), y((yt) => Oa(yt, G.x, G.y, ur, u.z)), M({ kind: "erasing", lastX: G.x, lastY: G.y });
      return;
    }
    if (H === "lasso") {
      V.current = null, M({
        kind: "lasso",
        points: [{ x: G.x, y: G.y }],
        baseSelection: [...Ct],
        additive: P.shiftKey
      });
      return;
    }
    const kt = new Map(d.map((yt) => [yt.id, yt])), we = i.current ? d.find((yt) => yt.id === i.current) : void 0, Lt = xt && we ? we : [...d].reverse().find((yt) => ze(yt, G.x, G.y, u.z, kt, d));
    if (!Lt)
      V.current = null;
    else {
      const yt = Date.now(), Tt = !P.shiftKey && f.includes(Lt.type) && ((fe = V.current) == null ? void 0 : fe.id) === Lt.id && yt - V.current.time < ds, Ht = Tt && !Lt.locked ? Lt.id : void 0;
      V.current = Tt ? null : { id: Lt.id, time: yt };
      const Ot = P.shiftKey ? new Set(Ct).add(Lt.id) : Ct.has(Lt.id) ? Ct : /* @__PURE__ */ new Set([Lt.id]), re = S(Ot);
      $(re);
      const _t = /* @__PURE__ */ new Map(), xe = new Set(d.filter((wt) => !wt.locked).map((wt) => wt.id));
      for (const wt of d) {
        if (wt.locked) continue;
        const Ut = wt.parentId !== void 0 && re.has(wt.parentId) && xe.has(wt.parentId);
        (re.has(wt.id) || Ut) && _t.set(wt.id, wt);
      }
      for (const wt of d) {
        if (wt.type !== "frame" || wt.locked || !re.has(wt.id)) continue;
        const Ut = pt(wt);
        for (const Kt of d) {
          if (Kt.id === wt.id || Kt.locked || _t.has(Kt.id)) continue;
          const Jt = Bt(Kt);
          Jt.x >= Ut.minX && Jt.x <= Ut.maxX && Jt.y >= Ut.minY && Jt.y <= Ut.maxY && _t.set(Kt.id, Kt);
        }
      }
      if (_t.size === 0) return;
      w(), M({ kind: "move", startX: G.x, startY: G.y, origin: _t, editOnReleaseId: Ht });
      return;
    }
    P.shiftKey || $(/* @__PURE__ */ new Set()), M({
      kind: "marquee",
      startX: G.x,
      startY: G.y,
      curX: G.x,
      curY: G.y,
      screenStartX: P.clientX,
      screenStartY: P.clientY
    });
  }, onResizeHandleDown: (P, H, R) => {
    H.locked || (P.stopPropagation(), r.current.set(P.pointerId, { x: P.clientX, y: P.clientY }), w(), M({ kind: "resize", id: H.id, handle: R, start: H }));
  }, onRotateHandleDown: (P, H) => {
    if (P.stopPropagation(), H.locked) return;
    r.current.set(P.pointerId, { x: P.clientX, y: P.clientY });
    const R = E(P.clientX, P.clientY), lt = Bt(H);
    w(), M({
      kind: "rotate",
      id: H.id,
      startAngle: Math.atan2(R.y - lt.y, R.x - lt.x),
      startRotation: H.rotation ?? 0
    });
  }, onSelectionRotateHandleDown: (P) => {
    P.stopPropagation(), P.cancelable && P.preventDefault();
    const H = a.current, R = [...m.current].filter((xt) => H.some(($t) => $t.id === xt && !$t.locked)), lt = Uo(H, new Set(R));
    if (!lt) return;
    r.current.set(P.pointerId, { x: P.clientX, y: P.clientY });
    try {
      P.currentTarget.setPointerCapture(P.pointerId);
    } catch {
    }
    const Mt = E(P.clientX, P.clientY);
    w(), M({ kind: "rotate-selection", ids: R, pivot: lt, startAngle: Math.atan2(Mt.y - lt.y, Mt.x - lt.x), start: H });
  }, onConnectHandleDown: (P, H) => {
    P.stopPropagation(), r.current.set(P.pointerId, { x: P.clientX, y: P.clientY });
    const R = E(P.clientX, P.clientY);
    M({ kind: "connect", fromId: H.id, toX: R.x, toY: R.y, hoverId: null });
  }, onBendHandleDown: (P, H) => {
    P.stopPropagation(), !H.locked && (r.current.set(P.pointerId, { x: P.clientX, y: P.clientY }), w(), M({ kind: "bend", id: H.id }));
  }, onOrthogonalSegmentHandleDown: (P, H, R) => {
    P.stopPropagation(), r.current.set(P.pointerId, { x: P.clientX, y: P.clientY }), !H.locked && (w(), M({ kind: "orthogonal-segment", id: H.id, segmentIndex: R }));
  }, onArrowEndpointDown: (P, H, R) => {
    P.stopPropagation(), !H.locked && (r.current.set(P.pointerId, { x: P.clientX, y: P.clientY }), w(), M({ kind: "arrow-endpoint", id: H.id, endpoint: R, hoverId: null }));
  } };
}
function hs({
  pointers: t,
  interactionRef: e,
  cameraRef: n,
  toPage: r,
  shapesRef: o,
  setShapes: i,
  setEditingId: c,
  setEraserPos: a,
  setGuides: m,
  setAnnouncement: g,
  applyInteraction: s,
  selectNow: C,
  expandToGroups: l,
  endHistory: x,
  commit: v,
  onToolChange: p,
  createId: u,
  drawing: d
}) {
  const h = u;
  It(() => {
    const k = (f) => {
      var b, M;
      if (!t.current.delete(f.pointerId)) return;
      try {
        (M = (b = f.target) == null ? void 0 : b.releasePointerCapture) == null || M.call(b, f.pointerId);
      } catch {
      }
      const y = e.current;
      if (y.kind !== "none") {
        if (y.kind === "pinch") {
          t.current.size < 2 && s({ kind: "none" });
          return;
        }
        if (m([]), y.kind === "lasso") {
          if (f.type === "pointerup") {
            const $ = r(f.clientX, f.clientY), w = y.points[y.points.length - 1], I = w && Math.hypot($.x - w.x, $.y - w.y) > 1e-9 ? [...y.points, $] : y.points, Y = I.length >= 3 ? o.current.filter((S) => !S.locked && Ea(Bt(S), I)).map((S) => S.id) : [], X = y.additive ? y.baseSelection : [];
            C(l(/* @__PURE__ */ new Set([...X, ...Y]))), g(Y.length > 0 ? `${Y.length}개 올가미 선택됨` : "올가미 안에 선택할 항목이 없습니다");
          }
          s({ kind: "none" });
          return;
        }
        if (y.kind === "erasing") {
          if (f.type === "pointerup") {
            const $ = r(f.clientX, f.clientY);
            i((w) => dr(
              w,
              { x: y.lastX, y: y.lastY },
              $,
              ur,
              n.current.z
            ));
          }
          a(null), x(), s({ kind: "none" });
          return;
        }
        if (y.kind === "connect") {
          const w = o.current.find((N) => N.id === y.fromId);
          if (s({ kind: "none" }), !w) return;
          const I = { x: y.toX, y: y.toY }, Y = Bt(w);
          if (!y.hoverId && Math.hypot(I.x - Y.x, I.y - Y.y) < 30) return;
          const X = [];
          let S = y.hoverId, E = null;
          if (!S) {
            const N = {
              ...w,
              id: h(),
              x: I.x - Math.abs(w.w) / 2,
              y: I.y - Math.abs(w.h) / 2,
              w: w.w,
              h: w.h,
              locked: void 0,
              html: void 0,
              text: "",
              rotation: 0,
              groupId: void 0,
              parentId: void 0,
              points: void 0,
              fromId: void 0,
              toId: void 0,
              bend: void 0
            };
            X.push(N), E = N, S = N.id;
          }
          const D = {
            id: h(),
            type: "arrow",
            x: 0,
            y: 0,
            w: 0,
            h: 0,
            fromId: w.id,
            toId: S,
            routing: "orthogonal",
            arrowEnd: "arrow",
            text: ""
          };
          X.push(D), v((N) => [...N, ...X]), E ? (C(/* @__PURE__ */ new Set([E.id])), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (L) => {
            L();
          })(() => c(E.type === "image" ? null : E.id)), g("개체 생성 및 연결됨")) : (C(/* @__PURE__ */ new Set([D.id])), typeof requestAnimationFrame == "function" ? requestAnimationFrame(() => c(D.id)) : c(D.id), g("연결 생성됨"));
          return;
        }
        if (y.kind === "bend") {
          x(), s({ kind: "none" });
          return;
        }
        if (y.kind === "drawing") {
          d.finish(f);
          return;
        }
        if (y.kind === "creating") {
          i(($) => $.map((w) => {
            if (w.id !== y.id) return w;
            const I = Math.abs(w.w) < 4 && Math.abs(w.h) < 4 ? {
              ...w,
              w: w.type === "arrow" ? 200 : w.type === "frame" ? 480 : 180,
              h: w.type === "arrow" ? 0 : w.type === "frame" ? 320 : 120
            } : w;
            if (I.type === "arrow") return I;
            const Y = Wt(I);
            return { ...I, x: Y.minX, y: Y.minY, w: Y.maxX - Y.minX, h: Y.maxY - Y.minY };
          })), x(), C(/* @__PURE__ */ new Set([y.id])), p("select"), s({ kind: "none" });
          return;
        }
        if ((y.kind === "move" || y.kind === "resize" || y.kind === "rotate" || y.kind === "rotate-selection" || y.kind === "orthogonal-segment" || y.kind === "arrow-endpoint") && x(), y.kind === "move" && y.editOnReleaseId && f.type === "pointerup") {
          const $ = r(f.clientX, f.clientY);
          Math.hypot($.x - y.startX, $.y - y.startY) * n.current.z <= Ra && c(y.editOnReleaseId);
        }
        s({ kind: "none" });
      }
    };
    return window.addEventListener("pointerup", k), window.addEventListener("pointercancel", k), () => {
      window.removeEventListener("pointerup", k), window.removeEventListener("pointercancel", k);
    };
  }, [
    s,
    n,
    u,
    d,
    x,
    e,
    p,
    t,
    C,
    l,
    g,
    c,
    m,
    a,
    i,
    o,
    r,
    v
  ]);
}
function fr() {
  return typeof navigator > "u" ? !1 : /iPad|iPhone|iPod/.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
}
function ir(t) {
  let e = [];
  if (!fr() && typeof t.getCoalescedEvents == "function")
    try {
      e = t.getCoalescedEvents();
    } catch {
    }
  return [...e, t].filter((n) => Number.isFinite(n.clientX) && Number.isFinite(n.clientY));
}
function fs({
  objectSnapEnabled: t,
  containerRef: e,
  pointers: n,
  interactionRef: r,
  cameraRef: o,
  shapesRef: i,
  setCamera: c,
  setShapes: a,
  setEraserPos: m,
  setGuides: g,
  applyInteraction: s,
  selectNow: C,
  expandToGroups: l,
  toPage: x,
  drawing: v
}) {
  It(() => {
    const p = (u) => {
      var f, y;
      if (!n.current.has(u.pointerId)) return;
      n.current.set(u.pointerId, { x: u.clientX, y: u.clientY });
      const d = r.current;
      if (d.kind === "none") return;
      const h = o.current;
      if (d.kind === "pinch") {
        if (n.current.size < 2) return;
        const [b, M] = [...n.current.values()], $ = Math.hypot(M.x - b.x, M.y - b.y) || 1, w = (b.x + M.x) / 2, I = (b.y + M.y) / 2, Y = (f = e.current) == null ? void 0 : f.getBoundingClientRect();
        if (!Y) return;
        const X = Math.min(Ua, Math.max(ja, d.startZoom * ($ / d.startDist))), S = d.camX + (d.startMidX - Y.left) / d.startZoom, E = d.camY + (d.startMidY - Y.top) / d.startZoom;
        c({ x: S - (w - Y.left) / X, y: E - (I - Y.top) / X, z: X });
        return;
      }
      if (d.kind === "pan") {
        c({
          x: d.camX - (u.clientX - d.startX) / h.z,
          y: d.camY - (u.clientY - d.startY) / h.z,
          z: h.z
        });
        return;
      }
      const k = x(u.clientX, u.clientY);
      if (d.kind === "erasing") {
        const b = ir(u).map((w) => x(w.clientX, w.clientY)), M = [{ x: d.lastX, y: d.lastY }, ...b];
        a((w) => {
          let I = w;
          for (let Y = 1; Y < M.length; Y++)
            I = dr(I, M[Y - 1], M[Y], ur, h.z);
          return I;
        });
        const $ = b.at(-1);
        $ && (m($), s({ kind: "erasing", lastX: $.x, lastY: $.y }));
        return;
      }
      if (d.kind === "connect") {
        const b = i.current, M = new Map(b.map((w) => [w.id, w])), $ = [...b].reverse().find((w) => w.id !== d.fromId && un.includes(w.type) && ze(w, k.x, k.y, h.z, M, b));
        s({ ...d, toX: k.x, toY: k.y, hoverId: ($ == null ? void 0 : $.id) ?? null });
        return;
      }
      if (d.kind === "bend") {
        const b = i.current, M = b.find((D) => D.id === d.id);
        if (!M) return;
        const $ = jt(M, new Map(b.map((D) => [D.id, D])), b), w = $.end.x - $.start.x, I = $.end.y - $.start.y, Y = Math.hypot(w, I) || 1, X = ($.start.x + $.end.x) / 2, S = ($.start.y + $.end.y) / 2, E = (k.x - X) * (-I / Y) + (k.y - S) * (w / Y);
        a((D) => D.map((N) => N.id === d.id ? { ...N, bend: E } : N));
        return;
      }
      if (d.kind === "orthogonal-segment") {
        const b = i.current, M = b.find((E) => E.id === d.id);
        if (!M) return;
        const $ = jt(M, new Map(b.map((E) => [E.id, E])), b), w = $.routing === "orthogonal" ? $.pathPoints : void 0;
        if (!w || w.length < 2) return;
        const I = w[d.segmentIndex], Y = w[d.segmentIndex + 1];
        if (!I || !Y) return;
        const X = I.x === Y.x ? k.x : k.y, S = ua(w, d.segmentIndex, X);
        a((E) => E.map((D) => D.id === d.id ? { ...D, routing: "orthogonal", orthogonalVariant: void 0, orthogonalWaypoints: S.slice(1, -1).map((N) => ({ x: N.x, y: N.y })) } : D));
        return;
      }
      if (d.kind === "arrow-endpoint") {
        const b = i.current, M = b.find((S) => S.id === d.id);
        if (!M) return;
        const $ = new Map(b.map((S) => [S.id, S])), w = jt(M, $, b), I = d.endpoint === "start" ? w.end : w.start, Y = [...b].reverse().find((S) => S.id !== M.id && un.includes(S.type) && ze(S, k.x, k.y, h.z, $, b)), X = Y ? ye(Y, I.x, I.y) : { x: k.x, y: k.y };
        s({ ...d, hoverId: (Y == null ? void 0 : Y.id) ?? null }), a((S) => S.map((E) => {
          if (E.id !== M.id) return E;
          const D = d.endpoint === "start" ? X : I, N = d.endpoint === "end" ? X : I;
          return {
            ...E,
            x: D.x,
            y: D.y,
            w: N.x - D.x,
            h: N.y - D.y,
            fromId: d.endpoint === "start" ? Y == null ? void 0 : Y.id : E.fromId,
            toId: d.endpoint === "end" ? Y == null ? void 0 : Y.id : E.toId
          };
        }));
        return;
      }
      if (d.kind === "marquee") {
        s({ ...d, curX: k.x, curY: k.y });
        const b = Math.min(d.startX, k.x), M = Math.max(d.startX, k.x), $ = Math.min(d.startY, k.y), w = Math.max(d.startY, k.y), I = Math.min(d.screenStartX, u.clientX), Y = Math.max(d.screenStartX, u.clientX), X = Math.min(d.screenStartY, u.clientY), S = Math.max(d.screenStartY, u.clientY), E = /* @__PURE__ */ new Map();
        (y = e.current) == null || y.querySelectorAll("[data-canvas-shape-id]").forEach((N) => {
          const L = N.dataset.canvasShapeId;
          L && E.set(L, N.getBoundingClientRect());
        });
        const D = i.current.filter((N) => {
          if (N.locked) return !1;
          const L = E.get(N.id);
          if (L)
            return L.right >= I && L.left <= Y && L.bottom >= X && L.top <= S;
          const W = pt(N);
          return W.maxX >= b && W.minX <= M && W.maxY >= $ && W.minY <= w;
        }).map((N) => N.id);
        C(l(new Set(D)));
        return;
      }
      if (d.kind === "lasso") {
        const b = 2 / Math.max(h.z, 0.1);
        let M = d.points;
        for (const $ of ir(u)) {
          const w = x($.clientX, $.clientY), I = M[M.length - 1];
          (!I || Math.hypot(w.x - I.x, w.y - I.y) >= b) && (M = [...M, w]);
        }
        M !== d.points && s({ ...d, points: M });
        return;
      }
      if (d.kind === "move") {
        let b = k.x - d.startX, M = k.y - d.startY;
        const $ = d.origin;
        if (t) {
          const w = (() => {
            let X = 1 / 0, S = 1 / 0, E = -1 / 0, D = -1 / 0;
            return $.forEach((N) => {
              const L = pt({ ...N, x: N.x + b, y: N.y + M });
              X = Math.min(X, L.minX), S = Math.min(S, L.minY), E = Math.max(E, L.maxX), D = Math.max(D, L.maxY);
            }), { minX: X, minY: S, maxX: E, maxY: D };
          })(), I = i.current.filter((X) => !$.has(X.id)), Y = _a(w, I, h.z);
          b += Y.dx, M += Y.dy, g(Y.guides);
        } else
          g([]);
        a((w) => w.map((I) => {
          var X;
          const Y = $.get(I.id);
          return Y ? {
            ...I,
            x: Y.x + b,
            y: Y.y + M,
            points: (X = Y.points) == null ? void 0 : X.map(([S, E]) => [S + b, E + M]),
            ...Y.type === "arrow" && Y.orthogonalWaypoints ? { orthogonalWaypoints: Y.orthogonalWaypoints.map((S) => ({ x: S.x + b, y: S.y + M })) } : {}
          } : I;
        }));
        return;
      }
      if (d.kind === "drawing") {
        if (d.pointerId !== u.pointerId) return;
        v.move(u);
        return;
      }
      if (d.kind === "creating") {
        a((b) => b.map((M) => M.id === d.id ? { ...M, w: k.x - d.startX, h: k.y - d.startY } : M));
        return;
      }
      if (d.kind === "rotate") {
        const b = i.current.find((I) => I.id === d.id);
        if (!b) return;
        const M = Bt(b), $ = Math.atan2(k.y - M.y, k.x - M.x);
        let w = d.startRotation + ($ - d.startAngle);
        u.shiftKey && (w = Math.round(w / (Math.PI / 12)) * (Math.PI / 12)), a((I) => I.map((Y) => Y.id === d.id ? { ...Y, rotation: w } : Y));
        return;
      }
      if (d.kind === "rotate-selection") {
        const { pivot: b } = d;
        let M = Math.atan2(k.y - b.y, k.x - b.x) - d.startAngle;
        u.shiftKey && (M = Math.round(M / (Math.PI / 12)) * (Math.PI / 12));
        const $ = new Set(d.ids), w = new Map(rr(d.start, $, M, b).filter((I, Y) => I !== d.start[Y]).map((I) => [I.id, I]));
        a((I) => I.map((Y) => w.get(Y.id) ?? Y));
        return;
      }
      if (d.kind === "resize") {
        const { start: b, handle: M } = d, $ = ln(b, k.x, k.y);
        a((w) => w.map((I) => {
          if (I.id !== b.id) return I;
          let { x: Y, y: X, w: S, h: E } = b;
          if (M.includes("e") && (S = Math.max(20, $.x - b.x)), M.includes("s") && (E = Math.max(20, $.y - b.y)), M.includes("w")) {
            const D = b.x + b.w;
            Y = Math.min($.x, D - 20), S = D - Y;
          }
          if (M.includes("n")) {
            const D = b.y + b.h;
            X = Math.min($.y, D - 20), E = D - X;
          }
          return { ...I, x: Y, y: X, w: S, h: E, manualSize: I.type === "text" ? !0 : I.manualSize };
        }));
      }
    };
    return window.addEventListener("pointermove", p), () => {
      window.removeEventListener("pointermove", p);
    };
  }, [
    s,
    o,
    e,
    v,
    l,
    r,
    t,
    n,
    C,
    i,
    x
  ]);
}
function xs(t) {
  fs(t), hs(t);
}
function ms(t) {
  const e = ct(t);
  e.current = t;
  const n = ct([]), r = ct(null), o = ct(null), i = ct(null), c = Zt(() => {
    const a = () => {
      const l = e.current;
      xn(
        l.liveStrokeCanvasRef.current,
        l.pendingDrawsRef.current,
        l.activeDrawRef.current,
        l.cameraRef.current,
        window.devicePixelRatio || 1
      );
    }, m = () => {
      r.current !== null && cancelAnimationFrame(r.current), r.current = null;
    }, g = () => {
      var p;
      const l = e.current, x = l.activeDrawRef.current, v = n.current.splice(0);
      (x == null ? void 0 : x.id) === ((p = i.current) == null ? void 0 : p.shapeId) && (x != null && x.points) && lo(x.points, v, l.cameraRef.current.z, x.type === "draw" ? x.inkStyle : void 0);
    }, s = () => {
      o.current = null;
      const l = e.current, x = l.pendingDrawsRef.current.filter((v) => !l.queuedDrawIdsRef.current.has(v.id));
      if (x.length !== 0) {
        for (const v of x) l.queuedDrawIdsRef.current.add(v.id);
        l.commitDrawBatch(x);
      }
    };
    return {
      start(l, x) {
        m(), n.current = [], i.current = { shapeId: l.id, pointerId: x.pointerId, raw: !1 }, e.current.activeDrawRef.current = l, e.current.applyInteraction({ kind: "drawing", id: l.id, pointerId: x.pointerId }), a();
      },
      move(l) {
        const x = e.current, v = i.current, p = x.activeDrawRef.current;
        if (!(!v || v.pointerId !== l.pointerId || (p == null ? void 0 : p.id) !== v.shapeId || !p.points || x.interactionRef.current.kind !== "drawing")) {
          if (l.type === "pointerrawupdate") {
            if (fr()) return;
            v.raw = !0;
          } else if (v.raw)
            return;
          if (l.shiftKey) {
            m(), n.current = [];
            const u = x.toPage(l.clientX, l.clientY);
            p.points = [p.points[0], [u.x, u.y]], a();
            return;
          }
          for (const u of ir(l)) {
            const d = x.toPage(u.clientX, u.clientY);
            n.current.push([d.x, d.y]);
          }
          r.current === null && (r.current = requestAnimationFrame(() => {
            r.current = null, g(), a();
          }));
        }
      },
      finish: (l, x = !1) => {
        const v = i.current;
        if (l && (v == null ? void 0 : v.pointerId) !== l.pointerId) return;
        const p = e.current;
        m(), g();
        const u = p.activeDrawRef.current;
        if (v && (u == null ? void 0 : u.id) === v.shapeId && u.points) {
          if ((l == null ? void 0 : l.type) === "pointerup" && Number.isFinite(l.clientX) && Number.isFinite(l.clientY)) {
            const d = p.toPage(l.clientX, l.clientY);
            lo(u.points, [[d.x, d.y]], p.cameraRef.current.z, u.type === "draw" ? u.inkStyle : void 0);
          }
          p.pendingDrawsRef.current.push(ss(u)), p.activeDrawRef.current = null, p.pointers.current.delete(v.pointerId), p.interactionRef.current.kind === "drawing" && p.applyInteraction({ kind: "none" }), a();
        }
        i.current = null, x ? (o.current !== null && cancelAnimationFrame(o.current), s()) : o.current === null && (o.current = requestAnimationFrame(s));
      },
      cancel() {
        var v;
        m(), n.current = [];
        const l = e.current, x = i.current;
        x && ((v = l.activeDrawRef.current) == null ? void 0 : v.id) === x.shapeId && (l.activeDrawRef.current = null, l.pointers.current.delete(x.pointerId), l.interactionRef.current.kind === "drawing" && l.applyInteraction({ kind: "none" }), a()), i.current = null;
      }
    };
  }, []);
  return It(() => {
    const a = t.containerRef.current, m = (l) => {
      l.target === a && e.current.pointers.current.has(l.pointerId) && !(a != null && a.hasPointerCapture(l.pointerId)) && c.finish(l);
    }, g = () => {
      c.finish(void 0, !0);
      const l = e.current;
      l.interactionRef.current.kind === "pinch" && l.applyInteraction({ kind: "none" }), l.interactionRef.current.kind === "none" && l.pointers.current.clear();
    }, s = () => {
      document.visibilityState === "hidden" && g();
    }, C = (l) => {
      l.key === "Escape" && i.current && l.target instanceof Node && (a != null && a.contains(l.target)) && (l.preventDefault(), c.cancel());
    };
    return window.addEventListener("pointerrawupdate", c.move), window.addEventListener("blur", g), window.addEventListener("keydown", C), document.addEventListener("visibilitychange", s), a == null || a.addEventListener("lostpointercapture", m), () => {
      window.removeEventListener("pointerrawupdate", c.move), window.removeEventListener("blur", g), window.removeEventListener("keydown", C), document.removeEventListener("visibilitychange", s), a == null || a.removeEventListener("lostpointercapture", m), r.current !== null && cancelAnimationFrame(r.current), o.current !== null && cancelAnimationFrame(o.current), r.current = null, o.current = null, n.current = [], i.current = null;
    };
  }, [c, t.containerRef]), c;
}
function ps({ containerRef: t, penModeRef: e, toolRef: n }) {
  It(() => {
    const r = t.current;
    if (!r) return;
    const o = r.ownerDocument, i = o.defaultView, c = /* @__PURE__ */ new Set(), a = (s) => {
      const C = Array.from(s.changedTouches), l = s.type !== "touchstart" && C.some((h) => c.has(h.identifier));
      if (s.type !== "touchstart")
        for (const h of C) c.delete(h.identifier);
      if (s.type === "touchcancel") return;
      const x = s.target instanceof Element ? s.target : null;
      if (x != null && x.closest("button, input, textarea, select, a, [data-canvas-inspector], [data-canvas-pen-palette]")) return;
      const v = n.current, p = v === "draw" || v === "highlighter" || v === "eraser", u = C.some((h) => h.touchType === "stylus"), d = s.type === "touchstart" && fr() && v !== "note" && v !== "text" && !(x != null && x.closest('[contenteditable="true"]')) && C.some((h) => {
        const k = h.radiusX || 0;
        return h.clientX - k < 10 || h.clientX + k > ((i == null ? void 0 : i.innerWidth) ?? 1 / 0) - 10;
      });
      if (!(!l && !e.current && !p && !u && !d)) {
        if (s.type === "touchstart")
          for (const h of C)
            Number.isFinite(h.identifier) && c.add(h.identifier);
        s.cancelable && s.preventDefault();
      }
    }, m = (s) => {
      const C = s.target instanceof Node && r.contains(s.target), l = o.activeElement && r.contains(o.activeElement);
      (C || l) && s.cancelable && s.preventDefault();
    }, g = { passive: !1, capture: !0 };
    for (const s of ["touchstart", "touchend", "touchcancel"])
      r.addEventListener(s, a, g);
    for (const s of ["gesturestart", "gesturechange", "gestureend"])
      o.addEventListener(s, m, g);
    return () => {
      for (const s of ["touchstart", "touchend", "touchcancel"])
        r.removeEventListener(s, a, !0);
      for (const s of ["gesturestart", "gesturechange", "gestureend"])
        o.removeEventListener(s, m, !0);
    };
  }, [t, e, n]);
}
function vs({
  containerRef: t,
  editorRef: e,
  pointers: n,
  interactionRef: r,
  editingIdRef: o,
  cameraRef: i,
  shapesRef: c,
  selectedRef: a,
  toolRef: m,
  penModeRef: g,
  activeColorRef: s,
  drawColorRef: C,
  drawCustomColorRef: l,
  drawStrokeWidth: x,
  drawInkStyle: v,
  objectSnapEnabled: p,
  camera: u,
  shapes: d,
  selected: h,
  isSpaceDown: k,
  textualTypes: f,
  setCamera: y,
  setShapes: b,
  setEditingId: M,
  setEraserPos: $,
  setGuides: w,
  setAnnouncement: I,
  applyInteraction: Y,
  selectNow: X,
  beginHistory: S,
  endHistory: E,
  cancelHistory: D,
  commit: N,
  onToolChange: L,
  expandToGroups: W,
  toPage: B,
  createId: A,
  liveStrokeCanvasRef: V,
  activeDrawRef: ot,
  pendingDrawsRef: ht,
  queuedDrawIdsRef: T,
  commitDrawBatch: tt,
  setIsPenMode: K
}) {
  ps({ containerRef: t, penModeRef: g, toolRef: m });
  const Q = ms({
    containerRef: t,
    pointers: n,
    interactionRef: r,
    cameraRef: i,
    toPage: B,
    applyInteraction: Y,
    liveStrokeCanvasRef: V,
    activeDrawRef: ot,
    pendingDrawsRef: ht,
    queuedDrawIdsRef: T,
    commitDrawBatch: tt
  }), q = us({
    drawing: Q,
    containerRef: t,
    editorRef: e,
    pointers: n,
    interactionRef: r,
    editingIdRef: o,
    cameraRef: i,
    shapesRef: c,
    selectedRef: a,
    toolRef: m,
    penModeRef: g,
    activeColorRef: s,
    drawColorRef: C,
    drawCustomColorRef: l,
    drawStrokeWidth: x,
    drawInkStyle: v,
    camera: u,
    shapes: d,
    selected: h,
    isSpaceDown: k,
    textualTypes: f,
    setShapes: b,
    setEditingId: M,
    applyInteraction: Y,
    selectNow: X,
    beginHistory: S,
    cancelHistory: D,
    commit: N,
    onToolChange: L,
    expandToGroups: W,
    toPage: B,
    createId: A,
    liveStrokeCanvasRef: V,
    activeDrawRef: ot,
    pendingDrawsRef: ht,
    setIsPenMode: K
  });
  return xs({
    objectSnapEnabled: p,
    drawing: Q,
    containerRef: t,
    pointers: n,
    interactionRef: r,
    cameraRef: i,
    shapesRef: c,
    setCamera: y,
    setShapes: b,
    setEditingId: M,
    setEraserPos: $,
    setGuides: w,
    setAnnouncement: I,
    applyInteraction: Y,
    selectNow: X,
    endHistory: E,
    commit: N,
    onToolChange: L,
    expandToGroups: W,
    toPage: B,
    createId: A
  }), q;
}
function gs(t) {
  es(t);
  const e = Zt(() => ({
    get current() {
      return t.toolRef.current === "highlighter" ? "draw" : t.toolRef.current;
    },
    set current(n) {
      t.toolRef.current = n;
    }
  }), [t.toolRef]);
  return os({ ...t, toolRef: e }), vs(t);
}
function ys({
  isDarkMode: t,
  tool: e,
  isSpaceDown: n,
  interaction: r,
  zoom: o
}) {
  const i = n || r.kind === "pan" ? "grabbing" : e === "hand" ? "grab" : e === "draw" || e === "lasso" ? "crosshair" : e === "eraser" ? "cell" : e === "select" ? "default" : "crosshair", c = t ? J.gridDark : J.gridLight, a = 40 * o;
  return { cursor: i, gridColor: c, gridSize: a, strokeColorOf: (g) => g.strokeColor ? He(g) : g.color ? mt[g.color].border : t ? "var(--canvas-slate-200)" : J.ink };
}
const pe = { width: 180, height: 120 };
function ws({ shapes: t, camera: e, isDarkMode: n, viewSize: r, onCenter: o }) {
  const i = ct(null), c = ct(!1), a = (d) => {
    const h = pt(d);
    return { x: h.minX, y: h.minY, width: h.maxX - h.minX, height: h.maxY - h.minY };
  }, m = t.length > 0 ? t.map(a).reduce((d, h) => ({
    x: Math.min(d.x, h.x),
    y: Math.min(d.y, h.y),
    width: Math.max(d.x + d.width, h.x + h.width) - Math.min(d.x, h.x),
    height: Math.max(d.y + d.height, h.y + h.height) - Math.min(d.y, h.y)
  })) : { x: 0, y: 0, width: 0, height: 0 }, g = {
    x: e.x,
    y: e.y,
    width: r.width / e.z,
    height: r.height / e.z
  }, s = _i(m, g, pe), C = (d) => {
    const h = i.current;
    if (!h) return null;
    const k = h.getBoundingClientRect(), f = k.width > 0 ? pe.width / k.width : 1, y = k.height > 0 ? pe.height / k.height : 1;
    return s.toWorld({
      x: (d.clientX - k.left) * f,
      y: (d.clientY - k.top) * y
    });
  }, l = (d) => {
    d.stopPropagation(), d.preventDefault(), c.current = !0;
    try {
      d.currentTarget.setPointerCapture(d.pointerId);
    } catch {
    }
    const h = C(d);
    h && o(h);
  }, x = (d) => {
    if (!c.current) return;
    d.stopPropagation();
    const h = C(d);
    h && o(h);
  }, v = (d) => {
    d.stopPropagation(), c.current = !1;
  }, p = s.toMinimap(g);
  return /* @__PURE__ */ z(
    "div",
    {
      ref: i,
      "data-canvas-minimap": "true",
      role: "presentation",
      className: `absolute z-30 border rounded-lg overflow-hidden shadow-md cursor-crosshair ${n ? "bg-slate-900/90 border-slate-700" : "bg-white/90 border-slate-300"}`,
      style: { right: 12, bottom: 12, width: pe.width, height: pe.height },
      onPointerDown: l,
      onPointerMove: x,
      onPointerUp: v,
      onClick: (d) => d.stopPropagation(),
      children: /* @__PURE__ */ j("svg", { width: pe.width, height: pe.height, className: "block", children: [
        t.map((d) => {
          const h = a(d), k = s.toMinimap(h), f = d.color ? mt[d.color].bg : J.marqueeFill;
          return /* @__PURE__ */ z(
            "rect",
            {
              "data-canvas-minimap-shape": d.id,
              x: k.x,
              y: k.y,
              width: Math.max(1.5, k.width),
              height: Math.max(1.5, k.height),
              fill: f,
              stroke: n ? "#475569" : "#94a3b8",
              strokeWidth: 0.5,
              rx: 1
            },
            d.id
          );
        }),
        /* @__PURE__ */ z(
          "rect",
          {
            "data-canvas-minimap-view": "true",
            x: p.x,
            y: p.y,
            width: Math.max(2, p.width),
            height: Math.max(2, p.height),
            fill: "none",
            stroke: J.blue,
            strokeWidth: 1.2
          }
        )
      ] })
    }
  );
}
if (typeof document < "u" && !document.querySelector("style[data-invoicex-canvas]")) {
  const t = document.createElement("style");
  t.setAttribute("data-invoicex-canvas", ""), t.textContent = ca, document.head.appendChild(t);
}
const ve = 0.1, ee = 4, ho = ["note", "card", "text", "rect", "ellipse", "triangle", "diamond", "hexagon", "star", "frame", "arrow"];
function Zo(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function fo(t, e, n) {
  return t.map((r) => {
    if (!e.has(r.id) || r.locked) return r;
    switch (r.type) {
      case "arrow":
      case "frame":
      case "rect":
      case "ellipse":
      case "triangle":
      case "diamond":
      case "hexagon":
      case "star":
      case "draw":
        return { ...r, strokeWidth: n };
      case "note":
      case "card":
      case "text":
      case "image":
        return r;
      default:
        return Zo(r);
    }
  });
}
function Un(t, e, n) {
  return t.map((r) => e.has(r.id) && r.type === "draw" && !r.locked ? { ...r, ...n } : r);
}
function bs(t, e) {
  const n = Math.min(...t.map((a) => a.x)), r = Math.min(...t.map((a) => a.y)), o = Math.max(...t.map((a) => a.x + a.w)), i = Math.max(...t.map((a) => a.y + a.h)), c = Math.max(1, e.split(`
`).length);
  return { x: n, y: r, w: Math.max(120, o - n), h: Math.max(44, Math.min(i - r, c * 40)) };
}
function Rn(t = "s") {
  return `${t}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}
const zs = Pi(function({
  boardIdentity: e = "standalone",
  isDarkMode: n,
  tool: r,
  activeColor: o,
  defaultActiveColor: i,
  onActiveColorChange: c,
  drawStrokeWidth: a = 4,
  onToolChange: m,
  onDirty: g,
  onZoomChange: s,
  onSelectionChange: C,
  shapes: l,
  onShapesChange: x,
  peerCursors: v,
  onLocalCursor: p,
  renderDiagram: u,
  onRecognizeHandwriting: d,
  drawInkStyle: h,
  onDrawInkStyleChange: k,
  objectSnapEnabled: f,
  onObjectSnapEnabledChange: y,
  showGrid: b,
  onShowGridChange: M,
  showMinimap: $,
  onShowMinimapChange: w
}, I) {
  var Sr, $r, Cr, zr;
  const { drawInkStyle: Y, objectSnapEnabled: X, showGrid: S, minimapEnabled: E, selectInkStyle: D, selectObjectSnap: N, selectMinimap: L } = Pc({
    drawInkStyle: h,
    onDrawInkStyleChange: k,
    objectSnapEnabled: f,
    onObjectSnapEnabledChange: y,
    showGrid: b,
    onShowGridChange: M,
    showMinimap: $,
    onShowMinimapChange: w
  }), [W, B] = ut.useState(a);
  ut.useEffect(() => B(a), [a]);
  const {
    containerRef: A,
    editorRef: V,
    setLocalShapes: ot,
    controlled: ht,
    shapes: T,
    setShapes: tt,
    camera: K,
    setCamera: Q,
    cameraRef: q,
    selected: st,
    selectedRef: rt,
    editingId: _,
    setEditingId: P,
    editingIdRef: H,
    interaction: R,
    interactionRef: lt,
    applyInteraction: Mt,
    isSpaceDown: xt,
    setIsSpaceDown: $t,
    guides: it,
    setGuides: G,
    announcement: Ct,
    setAnnouncement: kt,
    showInspectorPalette: we,
    setShowInspectorPalette: Lt,
    eraserPos: be,
    setEraserPos: ke,
    isPenMode: fe,
    setIsPenMode: yt,
    penModeRef: Tt,
    setActiveColor: Ht,
    activeColorRef: Ot,
    drawColor: re,
    setDrawColor: _t,
    drawColorRef: xe,
    drawCustomColorRef: wt,
    drawCustomColor: Ut,
    setDrawCustomColor: Kt,
    installedFontFamilies: Jt,
    pointers: oe,
    past: Ne,
    future: xr,
    selectNow: te,
    commit: zt,
    deleteSelection: Ke,
    beginHistory: wn,
    endHistory: bn,
    cancelHistory: kn,
    toPage: je,
    viewportCentre: Ue,
    expandToGroups: Mn,
    toolRef: Re,
    shapesRef: F,
    liveStrokeCanvasRef: Z,
    activeDrawRef: et,
    pendingDrawsRef: at,
    queuedDrawIdsRef: Rt,
    commitDrawBatch: ie
  } = Ec({ boardIdentity: e, tool: r, activeColor: o, defaultActiveColor: i, onActiveColorChange: c, controlledShapes: l, onShapesChange: x, onDirty: g }), Sn = ut.useRef(null), [$n, mr] = ut.useState(!1), [Cn, Qo] = ut.useState(""), [zn, Xn] = ut.useState(-1), pr = ut.useRef(null), Pe = ut.useMemo(() => Gc(T, Cn), [T, Cn]);
  ut.useEffect(() => {
    var O;
    $n && ((O = pr.current) == null || O.focus());
  }, [$n]);
  const ae = () => {
    var nt;
    const O = (nt = A.current) == null ? void 0 : nt.getBoundingClientRect();
    return { width: (O == null ? void 0 : O.width) ?? 0, height: (O == null ? void 0 : O.height) ?? 0 };
  }, vr = ut.useCallback((O, nt) => {
    if (nt.length === 0) return;
    const U = (O % nt.length + nt.length) % nt.length;
    Xn(U);
    const ft = nt[U];
    te(/* @__PURE__ */ new Set([ft]));
    const gt = F.current.find((Le) => Le.id === ft);
    if (!gt) return;
    const { width: Pt, height: Yt } = ae();
    if (Pt <= 0 || Yt <= 0) return;
    const vt = pt(gt), St = Math.min(
      1,
      q.current.z,
      Math.max(ve, Math.min(Pt / (vt.maxX - vt.minX + 160), Yt / (vt.maxY - vt.minY + 160)))
    );
    Q(jn(
      { x: (vt.minX + vt.maxX) / 2, y: (vt.minY + vt.maxY) / 2 },
      Pt,
      Yt,
      St
    )), kt(`${ft}로 이동`);
  }, [q, te, kt, Q, F]), Jo = ut.useCallback((O) => {
    vr(zn + O, Pe);
  }, [zn, Pe, vr]), gr = ut.useCallback(() => {
    var O;
    mr(!1), (O = A.current) == null || O.focus();
  }, [A]), In = ut.useCallback(() => {
    const O = on(F.current), { width: nt, height: U } = ae();
    !O || nt <= 0 || U <= 0 || Q(We(O, nt, U, ve, ee));
  }, [Q, F]), Yn = ut.useCallback(() => {
    const O = rt.current, nt = on(F.current.filter((gt) => O.has(gt.id))), { width: U, height: ft } = ae();
    !nt || U <= 0 || ft <= 0 || Q(We(nt, U, ft, ve, ee));
  }, [rt, Q, F]), Nn = ut.useCallback(() => {
    const { width: O, height: nt } = ae(), U = q.current, ft = U.x + O / 2 / U.z, gt = U.y + nt / 2 / U.z;
    Q({ x: ft - O / 2 / ee, y: gt - nt / 2 / ee, z: ee });
  }, [q, Q]), ti = ut.useCallback((O) => {
    const nt = rt.current, U = F.current, { width: ft, height: gt } = ae();
    if (U.length === 0 || ft <= 0 || gt <= 0) return;
    const Pt = We(on(U), ft, gt, ve, ee).z, Yt = on(U.filter((Le) => nt.has(Le.id))), vt = Yt ? We(Yt, ft, gt, ve, ee).z : null, St = Ai(q.current.z, Pt, vt, O);
    St && (St === "all" ? In() : St === "selection" ? Yn() : Nn());
  }, [q, In, Yn, rt, F, Nn]), ei = ut.useCallback((O) => {
    const nt = F.current.find((Pt) => Pt.id === O), { width: U, height: ft } = ae();
    if (!nt || U <= 0 || ft <= 0) return;
    const gt = pt(nt);
    Rc(gt, q.current, U, ft) || Q(jn(
      { x: (gt.minX + gt.maxX) / 2, y: (gt.minY + gt.maxY) / 2 },
      U,
      ft,
      q.current.z
    ));
  }, [q, Q, F]), ni = ut.useCallback((O) => {
    const { width: nt, height: U } = ae();
    nt <= 0 || U <= 0 || Q(jn(O, nt, U, q.current.z));
  }, [q, Q]), yr = ut.useRef(void 0);
  yr.current = {
    openFind: () => {
      Xn(-1), mr(!0);
    },
    fitAll: In,
    fitSelection: Yn,
    zoomMax: Nn,
    smartZoom: ti,
    revealShape: ei
  }, ne(() => {
    const O = Z.current, nt = A.current;
    if (!O || !nt) return;
    const U = () => {
      const gt = ls(O, nt.clientWidth, nt.clientHeight, window.devicePixelRatio || 1), Pt = new Set(T.map((Yt) => Yt.id));
      at.current = at.current.filter((Yt) => !Pt.has(Yt.id));
      for (const Yt of Pt) Rt.current.delete(Yt);
      xn(O, at.current, et.current, q.current, gt);
    };
    if (U(), typeof ResizeObserver > "u")
      return window.addEventListener("resize", U), () => window.removeEventListener("resize", U);
    const ft = new ResizeObserver(U);
    return ft.observe(nt), window.addEventListener("resize", U), () => {
      ft.disconnect(), window.removeEventListener("resize", U);
    };
  }, [et, K, q, A, Z, at, Rt, T]);
  const Pn = Uc({
    containerRef: A,
    shapesRef: F,
    clipboardRef: Sn,
    selectedRef: rt,
    commit: zt,
    deleteSelection: Ke,
    selectNow: te,
    setAnnouncement: kt,
    createId: Rn,
    viewportCentre: Ue
  }), {
    inspectorSelection: Ge,
    inspectorShape: Ee,
    hoveredShapeId: ri,
    onContainerPointerMove: oi,
    onContainerPointerLeave: ii
  } = Lc({
    containerRef: A,
    camera: K,
    interactionRef: lt,
    toolRef: Re,
    pointers: oe,
    shapesRef: F,
    setCamera: Q,
    minZoom: ve,
    maxZoom: ee,
    shapes: T,
    selected: st,
    editingId: _,
    textualTypes: ho,
    onZoomChange: s,
    onSelectionChange: C,
    onLocalCursor: p,
    toPage: je
  }), [wr, En] = ut.useState(!1);
  ut.useEffect(() => {
    Ee || En(!1);
  }, [Ee]);
  const Ln = ut.useCallback((O) => {
    const nt = new Set(rt.current);
    nt.size !== 0 && zt((U) => fo(U, nt, O));
  }, [zt, rt]), ai = ut.useCallback((O) => {
    B(O), Ln(O);
  }, [Ln]), ci = ut.useCallback((O) => {
    _t(O);
    const nt = new Set(
      F.current.filter((U) => U.type === "draw" && rt.current.has(U.id)).map((U) => U.id)
    );
    nt.size > 0 && zt((U) => Un(U, nt, { color: O, strokeColor: void 0 }));
  }, [zt, rt, _t, F]), si = ut.useCallback((O) => {
    Kt(O);
    const nt = new Set(
      F.current.filter((U) => U.type === "draw" && rt.current.has(U.id)).map((U) => U.id)
    );
    nt.size > 0 && zt((U) => Un(U, nt, { strokeColor: O }));
  }, [zt, rt, Kt, F]), [Tn, br] = ut.useState(!1), li = ut.useCallback(async () => {
    if (!d || Tn) return;
    const O = new Set(F.current.filter((U) => U.type === "draw" && !U.locked && rt.current.has(U.id)).map((U) => U.id));
    if (O.size === 0) return;
    const nt = F.current.filter((U) => O.has(U.id));
    br(!0), kt("손글씨 인식 중…");
    try {
      const U = await or(() => qo(F.current, O, !1));
      if (!U) {
        kt("손글씨 이미지를 만들지 못했습니다");
        return;
      }
      const ft = (await d(U)).trim();
      if (!ft) {
        kt("인식된 글자가 없습니다");
        return;
      }
      const gt = { id: Rn(), type: "text", ...bs(nt, ft), text: ft };
      zt((Pt) => [...Pt.filter((Yt) => !O.has(Yt.id)), gt]), te(/* @__PURE__ */ new Set([gt.id])), kt("글자로 변환됨");
    } catch {
      kt("손글씨를 인식하지 못했습니다");
    } finally {
      br(!1);
    }
  }, [zt, d, Tn, te, rt, kt, F]), {
    onPointerDown: di,
    onResizeHandleDown: ui,
    onRotateHandleDown: hi,
    onSelectionRotateHandleDown: fi,
    onConnectHandleDown: xi,
    onBendHandleDown: mi,
    onOrthogonalSegmentHandleDown: pi,
    onArrowEndpointDown: vi
  } = gs({
    ref: I,
    containerRef: A,
    viewActionsRef: yr,
    editorRef: V,
    pointers: oe,
    interactionRef: lt,
    cameraRef: q,
    shapesRef: F,
    toolRef: Re,
    penModeRef: Tt,
    activeColorRef: Ot,
    drawColorRef: xe,
    drawCustomColorRef: wt,
    setDrawColor: _t,
    setActiveColor: Ht,
    drawStrokeWidth: W,
    drawInkStyle: Y,
    objectSnapEnabled: X,
    setSelectedStrokeWidth: Ln,
    camera: K,
    shapes: T,
    selected: st,
    isSpaceDown: xt,
    setCamera: Q,
    setShapes: tt,
    setEditingId: P,
    setEraserPos: ke,
    setGuides: G,
    setAnnouncement: kt,
    applyInteraction: Mt,
    selectNow: te,
    selectionActions: Pn,
    past: Ne,
    future: xr,
    beginHistory: wn,
    endHistory: bn,
    cancelHistory: kn,
    commit: zt,
    deleteSelection: Ke,
    onDirty: g,
    onToolChange: m,
    controlled: ht,
    isDarkMode: n,
    minZoom: ve,
    maxZoom: ee,
    textualTypes: ho,
    selectedRef: rt,
    editingIdRef: H,
    setIsSpaceDown: $t,
    viewportCentre: Ue,
    setLocalShapes: ot,
    expandToGroups: Mn,
    toPage: je,
    createId: Rn,
    liveStrokeCanvasRef: Z,
    activeDrawRef: et,
    pendingDrawsRef: at,
    queuedDrawIdsRef: Rt,
    commitDrawBatch: ie,
    setIsPenMode: yt
  }), { cursor: gi, gridColor: yi, gridSize: kr, strokeColorOf: wi } = ys({
    isDarkMode: n,
    tool: r === "highlighter" ? "draw" : r,
    isSpaceDown: xt,
    interaction: R,
    zoom: K.z
  }), Dn = (O) => {
    const nt = rt.current, U = H.current, ft = new Set(nt);
    if (U && ft.add(U), ft.size === 0) return;
    const gt = "strokeWidth" in O, Pt = Object.keys(O).every((vt) => vt === "color" || vt === "fillColor" || vt === "strokeColor" || vt === "strokeWidth");
    if (Ge.length > 0 && Ge.every((vt) => vt.type === "draw") && Pt) {
      const vt = "color" in O ? O.color : void 0, St = "strokeWidth" in O ? O.strokeWidth : void 0;
      zt((Le) => Un(Le, ft, {
        ...vt !== void 0 ? { color: vt } : {},
        ...St !== void 0 ? { strokeWidth: St } : {},
        // An explicit `strokeColor: undefined` clears the wheel colour.
        ..."strokeColor" in O ? { strokeColor: O.strokeColor } : {}
      }));
      return;
    }
    if (gt) {
      const vt = O.strokeWidth;
      if (vt !== void 0 && Object.keys(O).length === 1) {
        zt((St) => fo(St, ft, vt));
        return;
      }
    }
    zt((vt) => vt.map((St) => {
      if (!ft.has(St.id) || St.locked) return St;
      if (!gt) return { ...St, ...O };
      switch (St.type) {
        case "arrow":
        case "frame":
        case "rect":
        case "ellipse":
        case "triangle":
        case "diamond":
        case "hexagon":
        case "star":
          return { ...St, ...O };
        case "note":
        case "card":
        case "text":
        case "image":
          return St;
        case "draw":
          return { ...St, ...O };
        default:
          return Zo(St);
      }
    }));
  }, {
    commitEditorHtml: bi,
    applyFormat: ki,
    applyList: Mi,
    onEditorKeyDown: Si,
    applyCustomFontFamily: $i
  } = Nc({
    editorRef: V,
    editingId: _,
    setShapes: tt,
    setAnnouncement: kt,
    onDirty: g,
    patchSelected: Dn
  }), { renderEditor: Ci, renderShapeBody: zi } = Ic({
    camera: K,
    editingId: _,
    isDarkMode: n,
    editorRef: V,
    commitEditorHtml: bi,
    onEditorKeyDown: Si,
    setShapes: tt,
    onDirty: g,
    renderDiagram: u
  }), Xi = R.kind === "marquee" ? R : null, Ii = R.kind === "lasso" ? R : null, Yi = ut.useCallback(() => {
    var O;
    oe.current.clear(), et.current = null, Mt({ kind: "none" }), xn(
      Z.current,
      at.current,
      null,
      q.current,
      window.devicePixelRatio || 1
    ), yt(!1), m("select"), (O = A.current) == null || O.focus();
  }, [
    et,
    Mt,
    q,
    A,
    Z,
    m,
    at,
    oe,
    yt
  ]), { shapeById: Mr, visiblePaintOrder: Fn } = Yc({
    containerRef: A,
    shapesRef: F,
    shapes: T,
    camera: K,
    selected: st,
    editingId: _,
    boardIdentity: e
  });
  return /* @__PURE__ */ j(
    "div",
    {
      ref: A,
      onPointerDown: di,
      onPointerMove: oi,
      onPointerLeave: ii,
      role: "application",
      "data-canvas-board-id": e,
      "data-canvas-active-tool": r,
      "data-canvas-pen-mode": fe ? "true" : "false",
      "data-canvas-camera-x": K.x,
      "data-canvas-camera-y": K.y,
      "data-canvas-camera-z": K.z,
      "aria-label": "무한 캔버스. Tab으로 개체 이동, Enter로 편집, 방향키로 위치 조정.",
      tabIndex: 0,
      className: "invoicex-canvas absolute inset-0 overflow-hidden touch-none select-none focus:outline-none",
      style: {
        userSelect: "none",
        WebkitUserSelect: "none",
        WebkitTouchCallout: "none",
        cursor: gi,
        background: n ? J.canvasDark : J.canvasLight,
        backgroundImage: S ? `radial-gradient(${yi} 1px, transparent 1px)` : "none",
        backgroundSize: `${kr}px ${kr}px`,
        backgroundPosition: `${-K.x * K.z}px ${-K.y * K.z}px`
      },
      children: [
        /* @__PURE__ */ z("style", { children: '.invoicex-canvas .canvas-rich-text ul,.invoicex-canvas .canvas-rich-text ol{margin:0;padding-left:0;list-style:none}.invoicex-canvas .canvas-rich-text ul>li::before{content:"• "}.invoicex-canvas .canvas-rich-text ul[data-list-style="dash"]>li::before{content:"– "}.invoicex-canvas .canvas-rich-text ol{counter-reset:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li{counter-increment:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li::before{content:counter(canvas-list-item) ". "}' }),
        /* @__PURE__ */ z(
          "div",
          {
            "aria-live": "polite",
            role: "status",
            className: "absolute w-px h-px overflow-hidden whitespace-nowrap",
            style: { clip: "rect(0 0 0 0)", clipPath: "inset(50%)" },
            children: Ct
          }
        ),
        /* @__PURE__ */ j("div", { className: "absolute inset-0", style: { isolation: "isolate", zIndex: 0 }, children: [
          /* @__PURE__ */ z(
            Ka,
            {
              visiblePaintOrder: Fn,
              selected: st,
              shapeById: Mr,
              allShapes: F.current,
              camera: K,
              interaction: R,
              eraserPos: be,
              guides: X ? it : [],
              marquee: Xi,
              lasso: Ii,
              strokeColorOf: wi
            }
          ),
          /* @__PURE__ */ z("canvas", { style: { zIndex: Fn.length + 1 }, ref: Z, "aria-hidden": "true", "data-canvas-live-strokes": "true", className: "absolute inset-0 w-full h-full pointer-events-none" }),
          /* @__PURE__ */ z(
            dc,
            {
              visiblePaintOrder: Fn,
              selected: st,
              editingId: _,
              camera: K,
              shapeById: Mr,
              allShapes: F.current,
              peerCursors: v,
              hoveredShapeId: ri,
              dotsEnabled: r === "select" && R.kind === "none",
              isDarkMode: n,
              renderEditor: Ci,
              renderShapeBody: zi,
              setEditingId: P,
              onBendHandleDown: mi,
              onOrthogonalSegmentHandleDown: pi,
              onResizeHandleDown: ui,
              onRotateHandleDown: hi,
              onSelectionRotateHandleDown: fi,
              onConnectHandleDown: xi,
              onArrowEndpointDown: vi
            }
          )
        ] }),
        Ee && (wr || !!_) && r !== "draw" && r !== "highlighter" && r !== "eraser" && /* @__PURE__ */ z(
          yc,
          {
            shape: Ee,
            selection: Ge,
            selectionActions: Pn,
            shapes: T,
            camera: K,
            canvasSize: { width: ((Sr = A.current) == null ? void 0 : Sr.clientWidth) ?? 380, height: (($r = A.current) == null ? void 0 : $r.clientHeight) ?? 190 },
            isDarkMode: n,
            editing: !!_,
            showPalette: we,
            installedFontFamilies: Jt,
            setShowPalette: Lt,
            setActiveColor: Ht,
            patchSelected: Dn,
            applyFormat: ki,
            applyList: Mi,
            applyCustomFontFamily: $i,
            onClose: () => En(!1)
          }
        ),
        Ee && !wr && !_ && R.kind === "none" && r !== "draw" && r !== "highlighter" && r !== "eraser" && /* @__PURE__ */ z(
          Cc,
          {
            selection: Ge,
            selectionActions: Pn,
            onConvertInk: d ? li : void 0,
            convertingInk: Tn,
            camera: K,
            canvasSize: { width: ((Cr = A.current) == null ? void 0 : Cr.clientWidth) ?? 380, height: ((zr = A.current) == null ? void 0 : zr.clientHeight) ?? 190 },
            isDarkMode: n,
            setActiveColor: Ht,
            patchSelected: Dn,
            onOpenInspector: () => En(!0)
          }
        ),
        fe && /* @__PURE__ */ z(zc, { isDarkMode: n, onExit: Yi }),
        /* @__PURE__ */ z(
          bc,
          {
            tool: r,
            activeColor: re,
            customColor: Ut,
            onSelectCustomColor: si,
            drawStrokeWidth: W,
            drawInkStyle: Y,
            objectSnapEnabled: X,
            onSelectInkStyle: D,
            onSelectObjectSnap: N,
            isDarkMode: n,
            onSelectColor: ci,
            onSelectStrokeWidth: ai
          }
        ),
        $n && /* @__PURE__ */ j(
          "div",
          {
            "data-canvas-find": "true",
            className: `absolute z-40 top-3 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 rounded-xl border shadow-lg backdrop-blur-sm ${n ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-300 text-slate-800"}`,
            onPointerDown: (O) => O.stopPropagation(),
            onClick: (O) => O.stopPropagation(),
            children: [
              /* @__PURE__ */ z(
                "input",
                {
                  ref: pr,
                  "data-canvas-find-input": "true",
                  type: "text",
                  value: Cn,
                  onChange: (O) => {
                    Qo(O.target.value), Xn(-1);
                  },
                  onKeyDown: (O) => {
                    O.key === "Enter" ? (O.preventDefault(), Jo(O.shiftKey ? -1 : 1)) : O.key === "Escape" && (O.preventDefault(), gr());
                  },
                  placeholder: "찾기",
                  "aria-label": "캔버스에서 찾기",
                  className: `w-56 bg-transparent outline-none text-sm ${n ? "placeholder-slate-500" : "placeholder-slate-400"}`
                }
              ),
              /* @__PURE__ */ z("span", { "data-canvas-find-count": "true", className: "text-xs opacity-60 tabular-nums min-w-8 text-center", children: Pe.length === 0 ? "0/0" : `${Math.min(zn + 1, Pe.length)}/${Pe.length}` }),
              /* @__PURE__ */ z(
                "button",
                {
                  type: "button",
                  onClick: gr,
                  "aria-label": "찾기 닫기",
                  className: "w-6 h-6 rounded text-sm opacity-60 hover:opacity-100",
                  children: "×"
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ j("div", { className: "absolute z-30 right-3 bottom-3 flex flex-col items-end gap-1.5", children: [
          E && T.length > 0 && /* @__PURE__ */ z(
            ws,
            {
              shapes: T,
              camera: K,
              isDarkMode: n,
              onCenter: ni,
              viewSize: ae()
            }
          ),
          /* @__PURE__ */ z(
            "button",
            {
              type: "button",
              "data-canvas-minimap-toggle": "true",
              onClick: () => L(!E),
              "aria-pressed": E,
              title: "미니맵 켜기/끄기",
              className: `h-6 px-2 rounded-md text-[10px] font-semibold border shadow-sm ${n ? "bg-slate-900/90 border-slate-700 text-slate-300 hover:bg-slate-800" : "bg-white/90 border-slate-300 text-slate-600 hover:bg-slate-50"} ${E ? "" : "opacity-60"}`,
              children: "미니맵"
            }
          )
        ] })
      ]
    }
  );
});
export {
  mt as CANVAS_COLORS,
  cr as CANVAS_COLOR_KEYS,
  Vt as CANVAS_FONTS,
  zs as InfiniteCanvas,
  Oi as SHAPE_TOOLS,
  Un as applySelectedDrawStyle,
  fo as applySelectedStrokeWidth,
  Cs as diagramTemplate,
  hc as getInspectorGroups,
  bs as inkTextBox,
  hr as isDiagramShape
};
