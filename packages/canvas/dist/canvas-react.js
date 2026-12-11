import { jsxs as H, Fragment as Pt, jsx as I } from "react/jsx-runtime";
import dt, { useRef as st, useState as lt, useLayoutEffect as ce, useEffect as zt, useMemo as ee, useCallback as St, useImperativeHandle as ji, forwardRef as Ui } from "react";
import { j as ko, k as $n, q as xr, a as vt, v as Ri, d as Qt, s as Gi, b as Cn, h as Vi, n as qi, e as ve, p as Zi, C as Ji, S as Qi, m as ta, o as ea } from "./navigation-DrxHxKIc.js";
import { Minus as na, Plus as ra, ChevronDown as oa, AlignLeft as Mo, AlignCenter as So, AlignRight as $o, List as ia, ListOrdered as aa, Bold as sa, Italic as ca, Underline as la, Group as Co, Ungroup as ua, Clipboard as da, Copy as nr, Lock as zo, Trash2 as Io, ChevronsUp as ha, ArrowUp as Xo, ArrowDown as Yo, ChevronsDown as fa, ClipboardPaste as xa, RotateCcw as ma, RotateCw as pa, Undo2 as ga, PenTool as va, Highlighter as ya, Eraser as wa, Lasso as ba, Settings2 as ka, LockOpen as Lr, MoreHorizontal as Tr, ScanText as Ma, MousePointer2 as Sa } from "lucide-react";
const $a = '.invoicex-canvas{position:relative;width:100%;height:100%;min-height:240px;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;outline:none;--canvas-slate-50: #f8fafc;--canvas-slate-100: #f1f5f9;--canvas-slate-200: #e2e8f0;--canvas-slate-300: #cbd5e1;--canvas-slate-400: #94a3b8;--canvas-slate-500: #64748b;--canvas-slate-600: #475569;--canvas-slate-700: #334155;--canvas-slate-800: #1e293b;--canvas-slate-900: #0f172a;--canvas-slate-950: #020617;--canvas-blue-50: #eff6ff;--canvas-blue-500: #3b82f6;--canvas-blue-600: #2563eb;--canvas-white: #fff;--canvas-slate-900-95: rgba(15,23,42,.95);--canvas-slate-900-90: rgba(15,23,42,.9);--canvas-slate-950-60: rgba(2,6,23,.6);--canvas-slate-950-70: rgba(2,6,23,.7);--canvas-white-95: rgba(255,255,255,.95);--canvas-white-90: rgba(255,255,255,.9);--canvas-white-10: rgba(255,255,255,.1);--canvas-blue-600-60: rgba(37,99,235,.6);--canvas-rose-500: #f43f5e;--canvas-rose-500-10: rgba(244,63,94,.1);--canvas-grid-dark: rgba(148,163,184,.16);--canvas-grid-light: rgba(100,116,139,.18);--canvas-shadow-sm: 0 1px 2px rgba(15,23,42,.12);--canvas-shadow-md: 0 4px 6px -1px rgba(15,23,42,.15);--canvas-shadow-lg: 0 10px 15px -3px rgba(15,23,42,.2);--canvas-shadow-xl: 0 20px 25px -5px rgba(15,23,42,.2), 0 8px 10px -6px rgba(15,23,42,.1)}.invoicex-canvas,.invoicex-canvas *,.invoicex-canvas *:before,.invoicex-canvas *:after{box-sizing:border-box}.invoicex-canvas *{-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}.invoicex-canvas input,.invoicex-canvas textarea,.invoicex-canvas [contenteditable=true],.invoicex-canvas [contenteditable=true] *{-webkit-user-select:text;user-select:text}.invoicex-canvas a{-webkit-touch-callout:initial}.invoicex-canvas .absolute{position:absolute}.invoicex-canvas .relative{position:relative}.invoicex-canvas .inset-0{top:0;right:0;bottom:0;left:0}.invoicex-canvas .top-0{top:0}.invoicex-canvas .top-4{top:1rem}.invoicex-canvas .left-0{left:0}.invoicex-canvas .left-1\\/2{left:50%}.invoicex-canvas .right-0{right:0}.invoicex-canvas .right-4{right:1rem}.invoicex-canvas .bottom-0{bottom:0}.invoicex-canvas .bottom-4{bottom:1rem}.invoicex-canvas .right-safe-4{right:max(1rem,env(safe-area-inset-right))}.invoicex-canvas .bottom-safe-4{bottom:max(1rem,env(safe-area-inset-bottom))}.invoicex-canvas .w-full{width:100%}.invoicex-canvas .h-full{height:100%}.invoicex-canvas .w-px{width:1px}.invoicex-canvas .h-px{height:1px}.invoicex-canvas .w-5{width:1.25rem}.invoicex-canvas .h-5{height:1.25rem}.invoicex-canvas .w-6{width:1.5rem}.invoicex-canvas .w-7{width:1.75rem}.invoicex-canvas .min-h-11{min-height:2.75rem}.invoicex-canvas .w-24{width:6rem}.invoicex-canvas .flex{display:flex}.invoicex-canvas .inline-flex{display:inline-flex}.invoicex-canvas .flex-1{flex:1 1 0%}.invoicex-canvas .flex-col{flex-direction:column}.invoicex-canvas .flex-wrap{flex-wrap:wrap}.invoicex-canvas .items-center{align-items:center}.invoicex-canvas .justify-center{justify-content:center}.invoicex-canvas .gap-0\\.5{gap:.125rem}.invoicex-canvas .gap-1{gap:.25rem}.invoicex-canvas .gap-1\\.5{gap:.375rem}.invoicex-canvas .gap-2{gap:.5rem}.invoicex-canvas .block{display:block}.invoicex-canvas .hidden{display:none}.invoicex-canvas .p-1{padding:.25rem}.invoicex-canvas .p-0\\.5{padding:.125rem}.invoicex-canvas .p-2{padding:.5rem}.invoicex-canvas .p-3{padding:.75rem}.invoicex-canvas .p-4{padding:1rem}.invoicex-canvas .px-1{padding-left:.25rem;padding-right:.25rem}.invoicex-canvas .px-1\\.5{padding-left:.375rem;padding-right:.375rem}.invoicex-canvas .px-2{padding-left:.5rem;padding-right:.5rem}.invoicex-canvas .px-3{padding-left:.75rem;padding-right:.75rem}.invoicex-canvas .px-3\\.5{padding-left:.875rem;padding-right:.875rem}.invoicex-canvas .py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.invoicex-canvas .py-1{padding-top:.25rem;padding-bottom:.25rem}.invoicex-canvas .py-2{padding-top:.5rem;padding-bottom:.5rem}.invoicex-canvas .pt-1\\.5{padding-top:.375rem}.invoicex-canvas .pt-2{padding-top:.5rem}.invoicex-canvas .pl-2{padding-left:.5rem}.invoicex-canvas .pr-2{padding-right:.5rem}.invoicex-canvas .pr-7{padding-right:1.75rem}.invoicex-canvas .mt-1{margin-top:.25rem}.invoicex-canvas .mb-2{margin-bottom:.5rem}.invoicex-canvas .mr-1{margin-right:.25rem}.invoicex-canvas .right-1\\.5{right:.375rem}.invoicex-canvas .top-10{top:2.5rem}.invoicex-canvas .overflow-hidden{overflow:hidden}.invoicex-canvas .overflow-visible{overflow:visible}.invoicex-canvas .overflow-x-auto{overflow-x:auto}.invoicex-canvas .whitespace-nowrap{white-space:nowrap}.invoicex-canvas .whitespace-pre-wrap{white-space:pre-wrap}.invoicex-canvas .break-words{overflow-wrap:break-word}.invoicex-canvas .touch-none{touch-action:none}.invoicex-canvas .select-none{user-select:none;-webkit-user-select:none}.invoicex-canvas .pointer-events-none{pointer-events:none}.invoicex-canvas .cursor-pointer{cursor:pointer}.invoicex-canvas .origin-top-left{transform-origin:top left}.invoicex-canvas .-translate-x-1\\/2{transform:translate(-50%)}.invoicex-canvas .object-contain{object-fit:contain}.invoicex-canvas .outline-none{outline:none}.invoicex-canvas .opacity-0{opacity:0}.invoicex-canvas .opacity-40{opacity:.4}.invoicex-canvas .opacity-70{opacity:.7}.invoicex-canvas .opacity-60{opacity:.6}.invoicex-canvas .font-medium{font-weight:500}.invoicex-canvas .font-semibold{font-weight:600}.invoicex-canvas .font-bold{font-weight:700}.invoicex-canvas .uppercase{text-transform:uppercase}.invoicex-canvas .tracking-widest{letter-spacing:.1em}.invoicex-canvas .tracking-wide{letter-spacing:.025em}.invoicex-canvas .text-center{text-align:center}.invoicex-canvas .tabular-nums{font-variant-numeric:tabular-nums}.invoicex-canvas .underline{text-decoration:underline}.invoicex-canvas .italic{font-style:italic}.invoicex-canvas .text-white{color:var(--canvas-white)}.invoicex-canvas .text-slate-100{color:var(--canvas-slate-100)}.invoicex-canvas .text-slate-200{color:var(--canvas-slate-200)}.invoicex-canvas .text-slate-300{color:var(--canvas-slate-300)}.invoicex-canvas .text-slate-400{color:var(--canvas-slate-400)}.invoicex-canvas .text-slate-500{color:var(--canvas-slate-500)}.invoicex-canvas .text-slate-700{color:var(--canvas-slate-700)}.invoicex-canvas .text-slate-800{color:var(--canvas-slate-800)}.invoicex-canvas .text-slate-900{color:var(--canvas-slate-900)}.invoicex-canvas .text-xs{font-size:.75rem;line-height:1rem}.invoicex-canvas .text-sm{font-size:.875rem;line-height:1.25rem}.invoicex-canvas .text-base{font-size:1rem;line-height:1.5rem}.invoicex-canvas .text-\\[10px\\]{font-size:10px;line-height:1.1}.invoicex-canvas .text-\\[11px\\]{font-size:11px;line-height:1.25rem}.invoicex-canvas .bg-white{background-color:var(--canvas-white)}.invoicex-canvas .bg-transparent{background-color:transparent}.invoicex-canvas .bg-blue-600{background-color:var(--canvas-blue-600)}.invoicex-canvas .bg-blue-500{background-color:var(--canvas-blue-500)}.invoicex-canvas .bg-blue-50{background-color:var(--canvas-blue-50)}.invoicex-canvas .bg-slate-50{background-color:var(--canvas-slate-50)}.invoicex-canvas .bg-slate-900\\/95{background-color:var(--canvas-slate-900-95)}.invoicex-canvas .bg-slate-900\\/90{background-color:var(--canvas-slate-900-90)}.invoicex-canvas .bg-slate-950\\/60{background-color:var(--canvas-slate-950-60)}.invoicex-canvas .bg-slate-950\\/70{background-color:var(--canvas-slate-950-70)}.invoicex-canvas .bg-white\\/95{background-color:var(--canvas-white-95)}.invoicex-canvas .bg-white\\/90{background-color:var(--canvas-white-90)}.invoicex-canvas .bg-slate-200{background-color:var(--canvas-slate-200)}.invoicex-canvas .bg-slate-700{background-color:var(--canvas-slate-700)}.invoicex-canvas .bg-slate-800{background-color:var(--canvas-slate-800)}.invoicex-canvas .bg-slate-900{background-color:var(--canvas-slate-900)}.invoicex-canvas .bg-slate-950{background-color:var(--canvas-slate-950)}.invoicex-canvas .border{border-width:1px;border-style:solid}.invoicex-canvas .border-2{border-width:2px;border-style:solid}.invoicex-canvas .border-t{border-top-width:1px;border-top-style:solid}.invoicex-canvas .border-l{border-left-width:1px;border-left-style:solid}.invoicex-canvas .border-r{border-right-width:1px;border-right-style:solid}.invoicex-canvas .border-white\\/10{border-color:var(--canvas-white-10)}.invoicex-canvas .border-slate-200{border-color:var(--canvas-slate-200)}.invoicex-canvas .border-slate-100{border-color:var(--canvas-slate-100)}.invoicex-canvas .border-slate-300{border-color:var(--canvas-slate-300)}.invoicex-canvas .border-slate-600{border-color:var(--canvas-slate-600)}.invoicex-canvas .border-slate-700{border-color:var(--canvas-slate-700)}.invoicex-canvas .border-blue-600{border-color:var(--canvas-blue-600)}.invoicex-canvas .border-blue-600\\/60{border-color:var(--canvas-blue-600-60)}.invoicex-canvas .rounded{border-radius:.25rem}.invoicex-canvas .rounded-sm{border-radius:.125rem}.invoicex-canvas .rounded-md{border-radius:.375rem}.invoicex-canvas .rounded-lg{border-radius:.5rem}.invoicex-canvas .rounded-xl{border-radius:.75rem}.invoicex-canvas .rounded-2xl{border-radius:1rem}.invoicex-canvas .rounded-full{border-radius:9999px}.invoicex-canvas .shadow-sm{box-shadow:var(--canvas-shadow-sm)}.invoicex-canvas .shadow-md{box-shadow:var(--canvas-shadow-md)}.invoicex-canvas .shadow-lg{box-shadow:var(--canvas-shadow-lg)}.invoicex-canvas .shadow-xl{box-shadow:var(--canvas-shadow-xl)}.invoicex-canvas .z-40{z-index:40}.invoicex-canvas .z-50{z-index:50}.invoicex-canvas .h-7{height:1.75rem}.invoicex-canvas .h-6{height:1.5rem}.invoicex-canvas .text-decoration-underline{text-decoration:underline}.invoicex-canvas .hover\\:bg-blue-500:hover{background-color:var(--canvas-blue-500)}.invoicex-canvas .hover\\:bg-blue-50:hover{background-color:var(--canvas-blue-50)}.invoicex-canvas .hover\\:bg-slate-800:hover:not(:disabled){background-color:var(--canvas-slate-800)}.invoicex-canvas .hover\\:bg-slate-100:hover:not(:disabled){background-color:var(--canvas-slate-100)}.invoicex-canvas .hover\\:bg-slate-50:hover{background-color:var(--canvas-slate-50)}.invoicex-canvas .text-rose-500{color:var(--canvas-rose-500)}.invoicex-canvas .hover\\:bg-rose-500\\/10:hover:not(:disabled){background-color:var(--canvas-rose-500-10)}.invoicex-canvas .disabled\\:opacity-30:disabled{opacity:.3}.invoicex-canvas .disabled\\:cursor-default:disabled{cursor:default}.invoicex-canvas .focus\\:outline-none:focus{outline:none}.invoicex-canvas .focus-visible\\:outline:focus-visible{outline-style:solid}.invoicex-canvas .focus-visible\\:outline-2:focus-visible{outline-width:2px}.invoicex-canvas .focus-visible\\:outline-offset-2:focus-visible{outline-offset:2px}.invoicex-canvas .focus-visible\\:outline-blue-500:focus-visible{outline-color:var(--canvas-blue-500)}.invoicex-canvas .-inset-0\\.5{top:-.125rem;right:-.125rem;bottom:-.125rem;left:-.125rem}.invoicex-canvas .w-3\\.5{width:.875rem}.invoicex-canvas .h-3\\.5{height:.875rem}.invoicex-canvas .w-4{width:1rem}.invoicex-canvas .h-4{height:1rem}.invoicex-canvas .w-8{width:2rem}.invoicex-canvas .w-10{width:2.5rem}.invoicex-canvas .min-w-10{min-width:2.5rem}.invoicex-canvas .shrink-0{flex-shrink:0}.invoicex-canvas .h-8{height:2rem}.invoicex-canvas .h-10{height:2.5rem}.invoicex-canvas .w-44{width:11rem}.invoicex-canvas .min-w-20{min-width:5rem}.invoicex-canvas .max-w-\\[calc\\(100vw-2rem\\)\\]{max-width:calc(100vw - 2rem)}.invoicex-canvas .leading-none{line-height:1}.invoicex-canvas .appearance-none{-webkit-appearance:none;-moz-appearance:none;appearance:none}.invoicex-canvas .pointer-events-auto{pointer-events:auto}.invoicex-canvas .backdrop-blur-sm{-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.invoicex-canvas .backdrop-blur-md{-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}.invoicex-canvas .transition-all{transition-property:all;transition-duration:.15s}.invoicex-canvas .transition-transform{transition-property:transform;transition-duration:.15s}.invoicex-canvas .transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-duration:.15s}.invoicex-canvas .canvas-color-targets{display:flex;gap:3px;padding:3px;border-radius:8px;background:var(--canvas-slate-100)}.invoicex-canvas .canvas-color-targets button{min-width:48px;height:26px;padding:0 7px;border:0;border-radius:6px;background:transparent;color:var(--canvas-slate-600);font:600 11px/1 inherit;cursor:pointer}.invoicex-canvas .canvas-color-targets button:hover{background:var(--canvas-white);color:var(--canvas-slate-900)}.invoicex-canvas .canvas-color-targets button.is-active{background:var(--canvas-blue-600);color:var(--canvas-white)}.invoicex-canvas .canvas-color-presets{display:flex;flex-wrap:wrap;gap:6px;max-width:286px;padding:2px 1px}.invoicex-canvas .canvas-color-preset{width:20px;height:20px;border:1px solid;border-radius:999px;cursor:pointer}.invoicex-canvas .canvas-color-wheel-trigger{display:inline-flex;width:21px;height:21px;padding:3px;border-radius:999px;background:conic-gradient(from -30deg,#ff3b30,#fc0,#34c759,#00c7be,#007aff,#af52de,#ff2d55,#ff3b30);box-shadow:0 0 0 1px #0f172a24}.invoicex-canvas .canvas-color-wheel-trigger-dot{display:block;width:100%;height:100%;border:1.5px solid var(--canvas-white);border-radius:999px;box-shadow:inset 0 0 0 1px #0f172a29}.invoicex-canvas .canvas-color-preset:focus-visible,.invoicex-canvas .canvas-color-targets button:focus-visible,.invoicex-canvas .canvas-color-hex-input:focus-visible,.invoicex-canvas .canvas-color-wheel-hue:focus-visible,.invoicex-canvas .canvas-color-wheel-sv:focus-visible{outline:2px solid var(--canvas-blue-600);outline-offset:2px}.invoicex-canvas .canvas-color-wheel{display:grid;grid-template-columns:132px 132px;gap:8px;align-items:center}.invoicex-canvas .canvas-color-wheel-hue,.invoicex-canvas .canvas-color-wheel-sv{position:relative;width:132px;height:132px;border-radius:999px;touch-action:none;cursor:crosshair}.invoicex-canvas .canvas-color-wheel-hue{background:conic-gradient(red,#ff0,#0f0,#0ff,#00f,#f0f,red)}.invoicex-canvas .canvas-color-wheel-core{position:absolute;top:23px;right:23px;bottom:23px;left:23px;border:2px solid var(--canvas-white);border-radius:999px;box-shadow:inset 0 0 0 1px #0f172a38,0 1px 3px #0f172a2e}.invoicex-canvas .canvas-color-wheel-hue-marker,.invoicex-canvas .canvas-color-wheel-sv-marker{position:absolute;width:14px;height:14px;border:2px solid var(--canvas-white);border-radius:999px;box-shadow:0 0 0 1px #0f172ab8,0 1px 3px #0f172a47;transform:translate(-50%,-50%);pointer-events:none}.invoicex-canvas .canvas-color-wheel-sv{border-radius:8px;background-image:linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,transparent)}.invoicex-canvas .canvas-color-wheel-sv-marker{left:0;top:0}.invoicex-canvas .canvas-color-wheel-value{grid-column:1 / -1;display:flex;align-items:center;gap:7px;min-height:26px;color:var(--canvas-slate-500);font:700 11px/1 ui-monospace,monospace}.invoicex-canvas .canvas-color-wheel-preview{width:22px;height:22px;border:1px solid var(--canvas-slate-300);border-radius:6px}.invoicex-canvas .canvas-color-hex{grid-column:1 / -1;display:flex;align-items:center;gap:5px;height:30px;padding:0 8px;border:1px solid var(--canvas-slate-200);border-radius:7px;background:var(--canvas-white);color:var(--canvas-slate-500);font:700 11px/1 ui-monospace,monospace}.invoicex-canvas .canvas-color-hex-input{min-width:0;flex:1;height:26px;border:0;outline:0;background:transparent;color:var(--canvas-slate-800);font:inherit;letter-spacing:.08em}.invoicex-canvas .canvas-color-hex-input:focus-visible{outline-offset:-1px}.invoicex-canvas .bg-slate-100{background-color:var(--canvas-slate-100)}.invoicex-canvas .canvas-selection-action-buttons{min-width:0}.invoicex-canvas .canvas-selection-action-buttons>button{flex:0 0 auto}.invoicex-canvas .canvas-rich-text ul,.invoicex-canvas .canvas-rich-text ol{margin:0;padding-left:0;list-style:none}.invoicex-canvas [data-canvas-text-view] ul,.invoicex-canvas [data-canvas-text-view] ol,.invoicex-canvas [data-canvas-text-view] li{pointer-events:none}.invoicex-canvas [data-canvas-text-view] li a{pointer-events:auto}.invoicex-canvas .canvas-rich-text ul>li:before{content:"• "}.invoicex-canvas .canvas-rich-text ul[data-list-style=dash]>li:before{content:"– "}.invoicex-canvas .canvas-rich-text ol{counter-reset:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li{counter-increment:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li:before{content:counter(canvas-list-item) ". "}@media(max-width:400px){.invoicex-canvas .canvas-selection-actions{flex-direction:column;align-items:stretch;gap:.25rem}.invoicex-canvas .canvas-selection-label{padding-left:.25rem}.invoicex-canvas .canvas-selection-action-buttons{flex-wrap:nowrap;gap:.125rem;overflow-x:auto;scrollbar-width:none}.invoicex-canvas .canvas-selection-action-buttons::-webkit-scrollbar{display:none}}@media(max-width:360px){.invoicex-canvas .canvas-selection-action-buttons>button{width:1.75rem;height:1.75rem;flex-basis:1.75rem}}@media(prefers-reduced-motion:reduce){.invoicex-canvas,.invoicex-canvas *,.invoicex-canvas *:before,.invoicex-canvas *:after{scroll-behavior:auto!important;transition-duration:.01ms!important}}:where(.invoicex-canvas) button{border:0 solid;background-color:transparent;font-family:inherit;cursor:pointer}:where(.invoicex-canvas) .bg-current{background-color:currentColor}', tt = Object.freeze({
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
}), No = 12;
function rr(t) {
  return t.map((e, n) => `${n === 0 ? "M" : "L"} ${e.x} ${e.y}`).join(" ");
}
function cn(t, e, n) {
  return !(Math.min(t.x, n.x) > e.x || e.x > Math.max(t.x, n.x) || Math.min(t.y, n.y) > e.y || e.y > Math.max(t.y, n.y));
}
function ln(t, e, n) {
  return (e.y - t.y) * (n.x - e.x) - (e.x - t.x) * (n.y - e.y);
}
function un(t, e, n, r) {
  const i = ln(t, e, n), a = ln(t, e, r), s = ln(n, r, t), p = ln(n, r, e);
  return Math.abs(i) < 1e-6 && cn(t, n, e) || Math.abs(a) < 1e-6 && cn(t, r, e) || Math.abs(s) < 1e-6 && cn(n, t, r) || Math.abs(p) < 1e-6 && cn(n, e, r) ? !0 : i > 0 != a > 0 && s > 0 != p > 0;
}
function Ca(t, e, n) {
  const r = Math.min(t.x, e.x), o = Math.max(t.x, e.x), i = Math.min(t.y, e.y), a = Math.max(t.y, e.y);
  if (o < n.minX || r > n.maxX || a < n.minY || i > n.maxY) return !1;
  if (t.x >= n.minX && t.x <= n.maxX && t.y >= n.minY && t.y <= n.maxY || e.x >= n.minX && e.x <= n.maxX && e.y >= n.minY && e.y <= n.maxY) return !0;
  const s = { x: n.minX, y: n.minY }, p = { x: n.maxX, y: n.minY }, g = { x: n.maxX, y: n.maxY }, l = { x: n.minX, y: n.maxY };
  return un(t, e, s, p) || un(t, e, p, g) || un(t, e, g, l) || un(t, e, l, s);
}
function za(t, e) {
  for (let n = 1; n < t.length; n++)
    for (const r of e)
      if (Ca(t[n - 1], t[n], r)) return !0;
  return !1;
}
function or(t) {
  let e = 0;
  for (let n = 1; n < t.length; n++) e += Math.hypot(t[n].x - t[n - 1].x, t[n].y - t[n - 1].y);
  return e;
}
function mr(t) {
  if (t.length === 0) return { x: 0, y: 0 };
  if (t.length === 1) return { x: t[0].x, y: t[0].y };
  const e = or(t);
  if (e === 0) return t[0];
  const n = e / 2;
  let r = 0;
  for (let i = 1; i < t.length; i++) {
    const a = Math.hypot(t[i].x - t[i - 1].x, t[i].y - t[i - 1].y);
    if (r + a >= n) {
      const s = (n - r) / a;
      return { x: t[i - 1].x + (t[i].x - t[i - 1].x) * s, y: t[i - 1].y + (t[i].y - t[i - 1].y) * s };
    }
    r += a;
  }
  const o = t[t.length - 1];
  return { x: o.x, y: o.y };
}
function Je(t, e) {
  return Math.atan2(e.y - t.y, e.x - t.x);
}
function Fr(t, e, n, r) {
  const o = /* @__PURE__ */ new Set([t, e]), i = Math.min(t, e), a = Math.max(t, e), s = No * 1.2;
  for (const p of n) {
    const g = (r === "x" ? p.minX : p.minY) - s, l = (r === "x" ? p.maxX : p.maxY) + s, w = (x) => x >= i - s * 4 && x <= a + s * 4;
    w(g) && o.add(g), w(l) && o.add(l);
  }
  return [...o].sort((p, g) => Math.abs(p - t) - Math.abs(g - t));
}
function Po(t) {
  const e = [];
  for (const n of t) {
    const r = e[e.length - 1];
    (!r || r.x !== n.x || r.y !== n.y) && e.push(n);
  }
  return e;
}
function Eo(t) {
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
function Ia(t, e, n) {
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
  return Eo(r);
}
function Xa(t, e, n) {
  const r = t[e], o = t[e + 1];
  if (!r || !o || !Number.isFinite(n) || r.x !== o.x && r.y !== o.y) return [...t];
  const i = r.x === o.x ? [r, { x: n, y: r.y }, { x: n, y: o.y }, o] : [r, { x: r.x, y: n }, { x: o.x, y: n }, o];
  return Eo([
    ...t.slice(0, e),
    ...i,
    ...t.slice(e + 2)
  ]);
}
function jn(t, e) {
  const n = [], r = [];
  for (const i of t) {
    const a = Po(i);
    a.length < 2 || (za(a, e) ? r.push(a) : n.push(a));
  }
  const o = n.length > 0 ? n : r;
  return o.length === 0 ? [] : o.reduce((i, a) => or(a) < or(i) ? a : i);
}
function Dr(t) {
  for (let e = 1; e < t.length; e++) {
    if (t[e - 1].x !== t[e].x) return "x";
    if (t[e - 1].y !== t[e].y) return "y";
  }
}
function Pe(t, e, n, r) {
  const o = Math.min(t, e), i = Math.max(t, e), a = Math.max(48, Math.abs(e - t) * 0.35, No * 4);
  if (r === "x") {
    if (n === "e") return i + a;
    if (n === "w") return o - a;
  } else {
    if (n === "s") return i + a;
    if (n === "n") return o - a;
  }
  return t <= e ? o - a : i + a;
}
function Ya(t, e, n, r, o) {
  const i = (t.x + e.x) / 2, a = (t.y + e.y) / 2;
  if (n === "u") {
    if (r) {
      const p = Pe(t.x, e.x, t.side, "x");
      return [t, { x: p, y: t.y }, { x: p, y: e.y }, e];
    }
    const s = Pe(t.y, e.y, t.side, "y");
    return [t, { x: t.x, y: s }, { x: e.x, y: s }, e];
  }
  if (n === "zigzag") {
    if (r) {
      const g = Pe(t.x, e.x, t.side, "x"), l = Pe(t.y, e.y, t.side, "y");
      return o ? [t, { x: g, y: t.y }, { x: g, y: l }, { x: i, y: l }, { x: i, y: e.y }, e] : [t, { x: g, y: t.y }, { x: g, y: l }, { x: e.x, y: l }, e];
    }
    const s = Pe(t.y, e.y, t.side, "y"), p = Pe(t.x, e.x, t.side, "x");
    return o ? [t, { x: t.x, y: s }, { x: p, y: s }, { x: p, y: e.y }, e] : [t, { x: t.x, y: s }, { x: p, y: s }, { x: p, y: a }, { x: e.x, y: a }, e];
  }
  return [];
}
function Lo(t, e, n = [], r = "elbow", o = []) {
  if (o.length > 0) return Ia(t, e, o);
  const i = t.side ?? (Math.abs(e.x - t.x) >= Math.abs(e.y - t.y) ? "e" : "s"), a = e.side ?? (i === "e" || i === "w" ? "w" : "n"), s = i === "e" || i === "w", p = a === "e" || a === "w", g = Fr(t.x, e.x, n, "x"), l = Fr(t.y, e.y, n, "y"), w = [];
  if (s && p) {
    const y = (t.x + e.x) / 2;
    t.y !== e.y && w.push([t, { x: y, y: t.y }, { x: y, y: e.y }, e]);
    for (const c of g) w.push([t, { x: c, y: t.y }, { x: c, y: e.y }, e]);
    for (const c of l) w.push([t, { x: t.x, y: c }, { x: e.x, y: c }, e]);
  } else if (!s && !p) {
    const y = (t.y + e.y) / 2;
    t.x !== e.x && w.push([t, { x: t.x, y }, { x: e.x, y }, e]);
    for (const c of l) w.push([t, { x: t.x, y: c }, { x: e.x, y: c }, e]);
    for (const c of g) w.push([t, { x: c, y: t.y }, { x: c, y: e.y }, e]);
  } else if (s) {
    w.push([t, { x: e.x, y: t.y }, e]);
    for (const y of l)
      w.push([t, { x: t.x, y }, { x: e.x, y }, e]), w.push([t, { x: t.x, y }, e]);
    for (const y of g) w.push([t, { x: y, y: t.y }, { x: y, y: e.y }, e]);
  } else {
    w.push([t, { x: t.x, y: e.y }, e]);
    for (const y of l)
      w.push([t, { x: t.x, y }, e]), w.push([t, { x: t.x, y }, { x: e.x, y }, e]);
    for (const y of g) w.push([t, { x: y, y: t.y }, { x: y, y: e.y }, e]);
  }
  const x = jn(w, n);
  if (r === "elbow") return x;
  if (r === "reverse") {
    const y = Dr(x), c = jn(w.filter((u) => Dr(u) !== y), n);
    return c.length > 1 ? c : x;
  }
  const f = Ya(t, e, r, s, p), m = jn([f], n);
  return m.length > 1 ? m : x;
}
function To(t) {
  return t.length < 2 ? 0 : Je(t[t.length - 2], t[t.length - 1]);
}
const { PI: Na } = Math, Qe = Na + 1e-4, Wr = 0.5, Or = [1, 1];
function _r(t, e, n, r = (o) => o) {
  return t * r(0.5 - e * (0.5 - n));
}
const { min: Un } = Math;
function Fo(t, e, n) {
  let r = Un(1, e / n);
  return Un(1, t + (Un(1, 1 - r) - t) * (r * 0.275));
}
function Pa(t) {
  return [-t[0], -t[1]];
}
function ne(t, e) {
  return [t[0] + e[0], t[1] + e[1]];
}
function Ar(t, e, n) {
  return t[0] = e[0] + n[0], t[1] = e[1] + n[1], t;
}
function ye(t, e) {
  return [t[0] - e[0], t[1] - e[1]];
}
function ir(t, e, n) {
  return t[0] = e[0] - n[0], t[1] = e[1] - n[1], t;
}
function pe(t, e) {
  return [t[0] * e, t[1] * e];
}
function Rn(t, e, n) {
  return t[0] = e[0] * n, t[1] = e[1] * n, t;
}
function Ea(t, e) {
  return [t[0] / e, t[1] / e];
}
function Do(t) {
  return [t[1], -t[0]];
}
function Gn(t, e) {
  let n = e[0];
  return t[0] = e[1], t[1] = -n, t;
}
function Br(t, e) {
  return t[0] * e[0] + t[1] * e[1];
}
function La(t, e) {
  return t[0] === e[0] && t[1] === e[1];
}
function Ta(t) {
  return Math.hypot(t[0], t[1]);
}
function Hr(t, e) {
  let n = t[0] - e[0], r = t[1] - e[1];
  return n * n + r * r;
}
function Wo(t) {
  return Ea(t, Ta(t));
}
function Fa(t, e) {
  return Math.hypot(t[1] - e[1], t[0] - e[0]);
}
function pr(t, e, n) {
  let r = Math.sin(n), o = Math.cos(n), i = t[0] - e[0], a = t[1] - e[1], s = i * o - a * r, p = i * r + a * o;
  return [s + e[0], p + e[1]];
}
function Kr(t, e, n, r) {
  let o = Math.sin(r), i = Math.cos(r), a = e[0] - n[0], s = e[1] - n[1], p = a * i - s * o, g = a * o + s * i;
  return t[0] = p + n[0], t[1] = g + n[1], t;
}
function jr(t, e, n) {
  return ne(t, pe(ye(e, t), n));
}
function Da(t, e, n, r) {
  let o = n[0] - e[0], i = n[1] - e[1];
  return t[0] = e[0] + o * r, t[1] = e[1] + i * r, t;
}
function Oo(t, e, n) {
  return ne(t, pe(e, n));
}
const Nt = [0, 0], xe = [0, 0], me = [0, 0];
function Wa(t, e) {
  let n = Oo(t, Wo(Do(ye(t, ne(t, [1, 1])))), -e), r = [], o = 1 / 13;
  for (let i = o; i <= 1; i += o) r.push(pr(n, t, Qe * 2 * i));
  return r;
}
function Oa(t, e, n) {
  let r = [], o = 1 / n;
  for (let i = o; i <= 1; i += o) r.push(pr(e, t, Qe * i));
  return r;
}
function _a(t, e, n) {
  let r = ye(e, n), o = pe(r, 0.5), i = pe(r, 0.51);
  return [ye(t, o), ye(t, i), ne(t, i), ne(t, o)];
}
function Aa(t, e, n, r) {
  let o = [], i = Oo(t, e, n), a = 1 / r;
  for (let s = a; s < 1; s += a) o.push(pr(i, t, Qe * 3 * s));
  return o;
}
function Ba(t, e, n) {
  return [ne(t, pe(e, n)), ne(t, pe(e, n * 0.99)), ye(t, pe(e, n * 0.99)), ye(t, pe(e, n))];
}
function Ur(t, e, n) {
  return t === !1 || t === void 0 ? 0 : t === !0 ? Math.max(e, n) : t;
}
function Ha(t, e, n) {
  return t.slice(0, 10).reduce((r, o) => {
    let i = o.pressure;
    return e && (i = Fo(r, o.distance, n)), (r + i) / 2;
  }, t[0].pressure);
}
function Ka(t, e = {}) {
  let { size: n = 16, smoothing: r = 0.5, thinning: o = 0.5, simulatePressure: i = !0, easing: a = (W) => W, start: s = {}, end: p = {}, last: g = !1 } = e, { cap: l = !0, easing: w = (W) => W * (2 - W) } = s, { cap: x = !0, easing: f = (W) => --W * W * W + 1 } = p;
  if (t.length === 0 || n <= 0) return [];
  let m = t[t.length - 1].runningLength, y = Ur(s.taper, n, m), c = Ur(p.taper, n, m), u = (n * r) ** 2, d = [], $ = [], h = Ha(t, i, n), v = _r(n, o, t[t.length - 1].pressure, a), M, S = t[0].vector, k = t[0].point, b = k, z = k, Y = b, X = !1;
  for (let W = 0; W < t.length; W++) {
    let { pressure: nt } = t[W], { point: D, vector: A, distance: F, runningLength: j } = t[W], et = W === t.length - 1;
    if (!et && m - j < 3) continue;
    o ? (i && (nt = Fo(h, F, n)), v = _r(n, o, nt, a)) : v = n / 2, M === void 0 && (M = v);
    let T = j < y ? w(j / y) : 1, U = m - j < c ? f((m - j) / c) : 1;
    v = Math.max(0.01, v * Math.min(T, U));
    let Z = (et ? t[W] : t[W + 1]).vector, V = et ? 1 : Br(A, Z), q = Br(A, S) < 0 && !X, ot = V !== null && V < 0;
    if (q || ot) {
      Gn(Nt, S), Rn(Nt, Nt, v);
      for (let ct = 0; ct <= 1; ct += 0.07692307692307693) ir(xe, D, Nt), Kr(xe, xe, D, Qe * ct), z = [xe[0], xe[1]], d.push(z), Ar(me, D, Nt), Kr(me, me, D, Qe * -ct), Y = [me[0], me[1]], $.push(Y);
      k = z, b = Y, ot && (X = !0);
      continue;
    }
    if (X = !1, et) {
      Gn(Nt, A), Rn(Nt, Nt, v), d.push(ye(D, Nt)), $.push(ne(D, Nt));
      continue;
    }
    Da(Nt, Z, A, V), Gn(Nt, Nt), Rn(Nt, Nt, v), ir(xe, D, Nt), z = [xe[0], xe[1]], (W <= 1 || Hr(k, z) > u) && (d.push(z), k = z), Ar(me, D, Nt), Y = [me[0], me[1]], (W <= 1 || Hr(b, Y) > u) && ($.push(Y), b = Y), h = nt, S = A;
  }
  let C = [t[0].point[0], t[0].point[1]], N = t.length > 1 ? [t[t.length - 1].point[0], t[t.length - 1].point[1]] : ne(t[0].point, [1, 1]), E = [], L = [];
  if (t.length === 1) {
    if (!(y || c) || g) return Wa(C, M || v);
  } else {
    y || c && t.length === 1 || (l ? E.push(...Oa(C, $[0], 13)) : E.push(..._a(C, d[0], $[0])));
    let W = Do(Pa(t[t.length - 1].vector));
    c || y && t.length === 1 ? L.push(N) : x ? L.push(...Aa(N, W, v, 29)) : L.push(...Ba(N, W, v));
  }
  return d.concat(L, $.reverse(), E);
}
const Rr = [0, 0];
function Gr(t) {
  return t != null && t >= 0;
}
function ja(t, e = {}) {
  var x;
  let { streamline: n = 0.5, size: r = 16, last: o = !1 } = e;
  if (t.length === 0) return [];
  let i = 0.15 + (1 - n) * 0.85, a = Array.isArray(t[0]) ? t : t.map(({ x: f, y: m, pressure: y = Wr }) => [f, m, y]);
  if (a.length === 2) {
    let f = a[1];
    a = a.slice(0, -1);
    for (let m = 1; m < 5; m++) a.push(jr(a[0], f, m / 4));
  }
  a.length === 1 && (a = [...a, [...ne(a[0], Or), ...a[0].slice(2)]]);
  let s = [{ point: [a[0][0], a[0][1]], pressure: Gr(a[0][2]) ? a[0][2] : 0.25, vector: [...Or], distance: 0, runningLength: 0 }], p = !1, g = 0, l = s[0], w = a.length - 1;
  for (let f = 1; f < a.length; f++) {
    let m = o && f === w ? [a[f][0], a[f][1]] : jr(l.point, a[f], i);
    if (La(l.point, m)) continue;
    let y = Fa(m, l.point);
    if (g += y, f < w && !p) {
      if (g < r) continue;
      p = !0;
    }
    ir(Rr, l.point, m), l = { point: m, pressure: Gr(a[f][2]) ? a[f][2] : Wr, vector: Wo(Rr), distance: y, runningLength: g }, s.push(l);
  }
  return s[0].vector = ((x = s[1]) == null ? void 0 : x.vector) || [0, 0], s;
}
function Ua(t, e = {}) {
  return Ka(ja(t, e), e);
}
var _o = Ua;
function Fe(t) {
  if (t.fillColor)
    try {
      return xr(t.fillColor);
    } catch {
      return t.color ? vt[t.color].bg : vt.blue.bg;
    }
  return t.color ? vt[t.color].bg : vt.blue.bg;
}
function en(t) {
  if (t.strokeColor)
    try {
      return xr(t.strokeColor);
    } catch {
      return t.color ? vt[t.color].border : "#2563eb";
    }
  return t.color ? vt[t.color].border : "#2563eb";
}
function Ao(t) {
  return en(t);
}
function ge(t) {
  if (t.textColor)
    try {
      return xr(t.textColor);
    } catch {
      return t.color ? vt[t.color].text : "#0f172a";
    }
  return t.color ? vt[t.color].text : "#0f172a";
}
function Bo(t, e, n) {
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
      const r = e / 2, o = n / 2, i = Math.min(e, n) / 2, a = i * 0.4, s = [];
      for (let p = 0; p < 10; p++) {
        const g = Math.PI / 5 * p - Math.PI / 2, l = p % 2 === 0 ? i : a;
        s.push(`${r + l * Math.cos(g)},${o + l * Math.sin(g)}`);
      }
      return s.join(" ");
    }
    default:
      return "";
  }
}
function Ra(t) {
  if (t.length === 0) return "";
  if (t.length === 1) return `M ${t[0][0]} ${t[0][1]} L ${t[0][0] + 0.1} ${t[0][1]}`;
  let e = `M ${t[0][0]} ${t[0][1]}`;
  for (let r = 1; r < t.length - 1; r++) {
    const [o, i] = t[r], [a, s] = t[r + 1];
    e += ` Q ${o} ${i} ${(o + a) / 2} ${(i + s) / 2}`;
  }
  const n = t[t.length - 1];
  return `${e} L ${n[0]} ${n[1]}`;
}
function Ga(t, e) {
  return e === "highlighter" ? { size: t * 2.5, thinning: 0, smoothing: 0.5, streamline: 0.5, last: !0 } : { size: t, thinning: 0.5, smoothing: 0.62, streamline: 0.62, last: !0 };
}
function pn(t, e) {
  return e === "highlighter" ? t * 1.25 : t / 2;
}
function Ho(t, e, n) {
  return t.length < 2 ? [] : _o(t, Ga(e, n));
}
function Vr(t, e, n) {
  if (t.length === 0) return "";
  if (t.length === 1) {
    const [p, g] = t[0], l = pn(e, n);
    return `M ${p - l} ${g} A ${l} ${l} 0 1 0 ${p + l} ${g} A ${l} ${l} 0 1 0 ${p - l} ${g} Z`;
  }
  const r = Ho(t, e, n);
  if (r.length === 0) return "";
  if (r.length < 4)
    return r.reduce(
      (p, [g, l], w) => p + (w === 0 ? `M ${g} ${l}` : ` L ${g} ${l}`),
      ""
    ) + " Z";
  const o = r[0], i = r[1], a = r[2];
  let s = `M ${o[0]} ${o[1]} Q ${i[0]} ${i[1]} ${(i[0] + a[0]) / 2} ${(i[1] + a[1]) / 2} T `;
  for (let p = 2; p < r.length - 1; p += 1) {
    const g = r[p], l = r[p + 1];
    s += `${(g[0] + l[0]) / 2} ${(g[1] + l[1]) / 2} `;
  }
  return `${s}Z`;
}
function Va(t) {
  if (t.length === 0) return "";
  const [e] = t;
  if (t.length <= 2)
    return t.map(([o, i], a) => `${a === 0 ? "M" : "L"} ${o} ${i}`).join(" ");
  let n = `M ${e[0]} ${e[1]}`;
  for (let o = 1; o < t.length - 1; o += 1) {
    const [i, a] = t[o], [s, p] = t[o + 1];
    n += ` Q ${i} ${a} ${qr(i, s)} ${qr(a, p)}`;
  }
  const r = t[t.length - 1];
  return `${n} L ${r[0]} ${r[1]}`;
}
function qa(t) {
  return { size: t, thinning: 0.6, smoothing: 0.35, streamline: 0.18, simulatePressure: !1, last: !0 };
}
function Ko(t) {
  return t.type === "draw" && t.inkStyle === "raw" && (t.drawMode ?? "pen") === "pen" && Array.isArray(t.pressures) && Array.isArray(t.points) && t.pressures.length === t.points.length && t.points.length >= 2;
}
function jo(t, e, n) {
  return _o(t.map(([r, o], i) => [r, o, e[i]]), qa(n));
}
function Za(t) {
  if (t.length === 0) return "";
  if (t.length < 4)
    return t.reduce((i, [a, s], p) => i + (p === 0 ? `M ${a} ${s}` : ` L ${a} ${s}`), "") + " Z";
  const [e, n, r] = t;
  let o = `M ${e[0]} ${e[1]} Q ${n[0]} ${n[1]} ${(n[0] + r[0]) / 2} ${(n[1] + r[1]) / 2} T `;
  for (let i = 2; i < t.length - 1; i += 1) {
    const a = t[i], s = t[i + 1];
    o += `${(a[0] + s[0]) / 2} ${(a[1] + s[1]) / 2} `;
  }
  return `${o}Z`;
}
function Ja(t, e, n) {
  return Za(jo(t, e, n));
}
function qr(t, e) {
  return Math.round((t + e) / 2 * 1e3) / 1e3;
}
const Zr = /* @__PURE__ */ new WeakMap();
function ar(t, e = 1) {
  if (t.type !== "draw") return { d: "", filled: !1, width: 0, opacity: 1 };
  const n = t.points ?? [], r = t.strokeWidth ?? 3, o = t.drawMode ?? "pen", i = o === "highlighter" ? 0.35 : 1;
  if (t.inkStyle === void 0 && n.length === 1)
    return { d: Ra(n), filled: !1, width: r / e, opacity: i };
  const a = t.inkStyle === "raw", s = n.length > 0 && (n.length === 1 || a && n.every(([g, l]) => g === n[0][0] && l === n[0][1]));
  return !s && Ko(t) ? { d: Ja(n, t.pressures, r), filled: !0, width: r, opacity: i } : {
    d: s ? Vr([n[0]], r, o) : a ? Va(n) : Vr(n, r, o),
    filled: s || !a,
    width: o === "highlighter" ? r * 2.5 : r,
    opacity: i
  };
}
function Uo(t, e = 1) {
  var o;
  if (t.type !== "draw" || t.inkStyle === void 0 && ((o = t.points) == null ? void 0 : o.length) === 1) return ar(t, e);
  const n = Zr.get(t);
  if (n) return n;
  const r = ar(t);
  return Zr.set(t, r), r;
}
function Jt(t) {
  return t.replace(/[&<>\"]/g, (e) => e === "&" ? "&amp;" : e === "<" ? "&lt;" : e === ">" ? "&gt;" : "&quot;");
}
function Ro(t) {
  const e = document.createElement("template");
  e.innerHTML = t;
  const n = [[]], r = (o, i) => {
    o.childNodes.forEach((a) => {
      if (a.nodeType === Node.TEXT_NODE) {
        const l = a.textContent ?? "";
        l && n[n.length - 1].push({ text: l, ...i });
        return;
      }
      if (a.nodeType !== Node.ELEMENT_NODE) return;
      const s = a;
      if (s.tagName === "BR") {
        n.push([]);
        return;
      }
      const p = { bold: i.bold || s.tagName === "B" || s.tagName === "STRONG", italic: i.italic || s.tagName === "I" || s.tagName === "EM", underline: i.underline || s.tagName === "U" }, g = s.tagName === "DIV" || s.tagName === "P" || s.tagName === "LI";
      g && n[n.length - 1].length > 0 && n.push([]), r(s, p), g && n.push([]);
    });
  };
  return r(e.content, { bold: !1, italic: !1, underline: !1 }), n.filter((o) => o.length > 0);
}
const Jr = /* @__PURE__ */ new WeakMap();
function zn(t) {
  const e = Jr.get(t);
  if (e !== void 0) return e;
  const n = t.html ? $n(t.html) : t.text ? Jt(t.text).replace(/\n/g, "<br>") : "";
  return Jr.set(t, n), n;
}
function sr(t) {
  if (t)
    try {
      return Ri(t);
    } catch {
      return;
    }
}
function tn(t) {
  try {
    return ko(t);
  } catch {
    return null;
  }
}
function We(t) {
  return t.html ? Ro(t.html).map((e) => e.map((n) => n.text).join("")).join(`
`) : t.text ?? "";
}
const dn = 12;
function Kt(t) {
  return {
    minX: Math.min(t.x, t.x + t.w),
    minY: Math.min(t.y, t.y + t.h),
    maxX: Math.max(t.x, t.x + t.w),
    maxY: Math.max(t.y, t.y + t.h)
  };
}
function Ut(t) {
  return { x: t.x + t.w / 2, y: t.y + t.h / 2 };
}
function Qa(t, e) {
  if (e.length < 3) return !1;
  let n = !1;
  for (let r = 0, o = e.length - 1; r < e.length; o = r++) {
    const i = e[r], a = e[o];
    if (!i || !a) continue;
    if (te(t.x, t.y, i.x, i.y, a.x, a.y) <= 1e-9)
      return !0;
    i.y > t.y != a.y > t.y && t.x < (a.x - i.x) * (t.y - i.y) / (a.y - i.y) + i.x && (n = !n);
  }
  return n;
}
function yt(t) {
  const e = t.rotation ?? 0, n = Kt(t);
  if (!e) return n;
  const r = Ut(t), o = Math.cos(e), i = Math.sin(e), a = [
    [n.minX, n.minY],
    [n.maxX, n.minY],
    [n.maxX, n.maxY],
    [n.minX, n.maxY]
  ].map(([g, l]) => {
    const w = g - r.x, x = l - r.y;
    return [r.x + w * o - x * i, r.y + w * i + x * o];
  }), s = a.map((g) => g[0]), p = a.map((g) => g[1]);
  return { minX: Math.min(...s), minY: Math.min(...p), maxX: Math.max(...s), maxY: Math.max(...p) };
}
function yn(t, e, n) {
  const r = t.rotation ?? 0;
  if (!r) return { x: e, y: n };
  const o = Ut(t), i = Math.cos(-r), a = Math.sin(-r), s = e - o.x, p = n - o.y;
  return { x: o.x + s * i - p * a, y: o.y + s * a + p * i };
}
function te(t, e, n, r, o, i) {
  const a = o - n, s = i - r, p = a * a + s * s, g = p === 0 ? 0 : Math.max(0, Math.min(1, ((t - n) * a + (e - r) * s) / p));
  return Math.hypot(t - (n + g * a), e - (r + g * s));
}
function Te(t, e, n, r, o, i) {
  const a = 8 / r;
  if (t.type === "arrow") {
    const g = (t.strokeWidth ?? 2.5) / r / 2 + a, l = Gt(t, o ?? /* @__PURE__ */ new Map(), i);
    if (l.routing === "orthogonal" && l.pathPoints && l.pathPoints.length > 1) {
      for (let x = 1; x < l.pathPoints.length; x++) {
        const f = l.pathPoints[x - 1], m = l.pathPoints[x];
        if (te(e, n, f.x, f.y, m.x, m.y) <= g) return !0;
      }
      return !1;
    }
    if (l.bend === 0) return te(e, n, l.start.x, l.start.y, l.end.x, l.end.y) <= g;
    let w = l.start;
    for (let x = 1; x <= 16; x++) {
      const f = De(x / 16, l.start, l.control, l.end);
      if (te(e, n, w.x, w.y, f.x, f.y) <= g) return !0;
      w = f;
    }
    return !1;
  }
  if (t.type === "draw" && t.points) {
    const w = ((t.drawMode ?? "pen") === "highlighter" ? (t.strokeWidth ?? 3) * 2.5 : t.strokeWidth ?? 3) / r / 2 + a;
    if (t.points.length === 1) {
      const [x, f] = t.points[0];
      return Math.hypot(e - x, n - f) <= w;
    }
    for (let x = 1; x < t.points.length; x++) {
      const [f, m] = t.points[x - 1], [y, c] = t.points[x];
      if (te(e, n, f, m, y, c) <= w) return !0;
    }
    return !1;
  }
  const s = yn(t, e, n), p = Kt(t);
  if (t.type === "frame") {
    const g = s.x >= p.minX - a && s.x <= p.maxX + a && s.y >= p.minY - a && s.y <= p.maxY + a && (s.x <= p.minX + a || s.x >= p.maxX - a || s.y <= p.minY + a || s.y >= p.maxY - a), l = s.x >= p.minX - a && s.x <= p.maxX + a && s.y >= p.minY - 28 / r && s.y <= p.minY;
    return g || l;
  }
  return s.x >= p.minX - a && s.x <= p.maxX + a && s.y >= p.minY - a && s.y <= p.maxY + a;
}
function Ce(t, e, n) {
  const r = Kt(t), o = (r.minX + r.maxX) / 2, i = (r.minY + r.maxY) / 2, a = e - o, s = n - i;
  if (a === 0 && s === 0) return { x: o, y: i, side: "e" };
  const p = (r.maxX - r.minX) / 2, g = (r.maxY - r.minY) / 2, l = p === 0 ? 1 / 0 : Math.abs(p / a), w = g === 0 ? 1 / 0 : Math.abs(g / s);
  return l <= w ? { x: o + a * l, y: i + s * l, side: a >= 0 ? "e" : "w" } : { x: o + a * w, y: i + s * w, side: s >= 0 ? "s" : "n" };
}
function Qr(t, e) {
  const n = Kt(t), r = (n.minX + n.maxX) / 2, o = (n.minY + n.maxY) / 2;
  return e === "w" ? { x: n.minX, y: o, side: e } : e === "n" ? { x: r, y: n.minY, side: e } : e === "s" ? { x: r, y: n.maxY, side: e } : { x: n.maxX, y: o, side: "e" };
}
function Go(t, e, n, r) {
  const o = /* @__PURE__ */ new Set([e.id, n, r]);
  return t.filter((i) => !o.has(i.id)).map((i) => {
    const a = yt(i);
    return { minX: a.minX - dn, minY: a.minY - dn, maxX: a.maxX + dn, maxY: a.maxY + dn };
  }).filter((i) => i.maxX > i.minX && i.maxY > i.minY);
}
function Gt(t, e, n = []) {
  const r = t.fromId ? e.get(t.fromId) : void 0, o = t.toId ? e.get(t.toId) : void 0;
  let i = { x: t.x, y: t.y }, a = { x: t.x + t.w, y: t.y + t.h };
  if (r && o) {
    const m = Ut(r), y = Ut(o);
    i = Ce(r, y.x, y.y), a = Ce(o, m.x, m.y);
  } else r ? i = Ce(r, a.x, a.y) : o && (a = Ce(o, i.x, i.y));
  const s = (i.x + a.x) / 2, p = (i.y + a.y) / 2, g = t.bend ?? 0;
  let l = { x: s, y: p };
  if (g !== 0) {
    const m = a.x - i.x, y = a.y - i.y, c = Math.hypot(m, y) || 1;
    l = { x: s + -y / c * g, y: p + m / c * g };
  }
  const w = !!(r || o), x = t.routing ?? (w ? "orthogonal" : g !== 0 ? "curved" : "straight");
  if (x !== "orthogonal") return { start: i, end: a, control: l, bend: g, routing: x };
  r && (i = Qr(r, i.side)), o && (a = Qr(o, a.side));
  const f = Go(n, t, r == null ? void 0 : r.id, o == null ? void 0 : o.id);
  return {
    start: i,
    end: a,
    control: l,
    bend: g,
    routing: x,
    pathPoints: Po(Lo(i, a, f, t.orthogonalVariant, t.orthogonalWaypoints))
  };
}
function De(t, e, n, r) {
  const o = 1 - t;
  return { x: o * o * e.x + 2 * o * t * n.x + t * t * r.x, y: o * o * e.y + 2 * o * t * n.y + t * t * r.y };
}
function In(t, e) {
  if (!t || !e) return null;
  const n = Math.max(t.start, e.start), r = Math.min(t.end, e.end);
  return n <= r ? { start: n, end: r } : null;
}
function wn(t, e, n, r) {
  if (Math.abs(e) < 1e-12) return t >= n && t <= r ? { start: 0, end: 1 } : null;
  const o = (n - t) / e, i = (r - t) / e;
  return In(
    { start: Math.min(o, i), end: Math.max(o, i) },
    { start: 0, end: 1 }
  );
}
function Vn(t, e, n, r) {
  const o = e[0] - t[0], i = e[1] - t[1], a = t[0] - n.x, s = t[1] - n.y, p = o * o + i * i;
  if (p < 1e-12)
    return a * a + s * s <= r * r ? { start: 0, end: 1 } : null;
  const g = 2 * (a * o + s * i), l = a * a + s * s - r * r, w = g * g - 4 * p * l;
  if (w < 0) return null;
  const x = Math.sqrt(w);
  return In(
    { start: (-g - x) / (2 * p), end: (-g + x) / (2 * p) },
    { start: 0, end: 1 }
  );
}
function ts(t, e, n, r, o) {
  const i = r.x - n.x, a = r.y - n.y, s = Math.hypot(i, a);
  if (s < 1e-12) return Vn(t, e, n, o);
  const p = i / s, g = a / s, l = e[0] - t[0], w = e[1] - t[1], x = t[0] - n.x, f = t[1] - n.y, m = x * p + f * g, y = l * p + w * g, c = x * -g + f * p, u = l * -g + w * p, $ = [
    In(
      wn(m, y, 0, s),
      wn(c, u, -o, o)
    ),
    Vn(t, e, n, o),
    Vn(t, e, r, o)
  ].filter((h) => h !== null);
  return $.length === 0 ? null : {
    start: Math.min(...$.map((h) => h.start)),
    end: Math.max(...$.map((h) => h.end))
  };
}
function to(t, e, n) {
  return [t[0] + (e[0] - t[0]) * n, t[1] + (e[1] - t[1]) * n];
}
function es(t, e) {
  const n = t[t.length - 1];
  (!n || Math.hypot(e[0] - n[0], e[1] - n[1]) > 1e-9) && t.push([e[0], e[1]]);
}
function ns(t, e, n, r) {
  let o = n[0][0], i = n[0][1], a = o, s = i;
  for (const [g, l] of n)
    o = Math.min(o, g), i = Math.min(i, l), a = Math.max(a, g), s = Math.max(s, l);
  const p = { ...t, id: e, points: n, x: o, y: i, w: a - o, h: s - i };
  return r && r.length === n.length ? p.pressures = r : delete p.pressures, p;
}
function rs(t, e) {
  const n = t.slice(0, 480);
  let r = 1, o = `${n}-e${r}`;
  for (; e.has(o); ) o = `${n}-e${++r}`;
  return e.add(o), o;
}
function Ge(t, e, n) {
  return (e.x - t.x) * (n.y - t.y) - (e.y - t.y) * (n.x - t.x);
}
function hn(t, e, n) {
  return Math.abs(Ge(e, n, t)) <= 1e-9 && t.x >= Math.min(e.x, n.x) - 1e-9 && t.x <= Math.max(e.x, n.x) + 1e-9 && t.y >= Math.min(e.y, n.y) - 1e-9 && t.y <= Math.max(e.y, n.y) + 1e-9;
}
function os(t, e, n, r) {
  const o = Ge(t, e, n), i = Ge(t, e, r), a = Ge(n, r, t), s = Ge(n, r, e);
  return (o > 0 && i < 0 || o < 0 && i > 0) && (a > 0 && s < 0 || a < 0 && s > 0) ? !0 : Math.abs(o) <= 1e-9 && hn(n, t, e) || Math.abs(i) <= 1e-9 && hn(r, t, e) || Math.abs(a) <= 1e-9 && hn(t, n, r) || Math.abs(s) <= 1e-9 && hn(e, n, r);
}
function eo(t, e, n, r) {
  return os(t, e, n, r) ? 0 : Math.min(
    te(t.x, t.y, n.x, n.y, r.x, r.y),
    te(e.x, e.y, n.x, n.y, r.x, r.y),
    te(n.x, n.y, t.x, t.y, e.x, e.y),
    te(r.x, r.y, t.x, t.y, e.x, e.y)
  );
}
function cr(t, e, n, r) {
  const o = wn(t.x, e.x - t.x, n.minX - r, n.maxX + r), i = wn(t.y, e.y - t.y, n.minY - r, n.maxY + r);
  return In(o, i) !== null;
}
function is(t, e, n, r, o, i, a) {
  const s = 8 / o;
  if (t.type === "arrow") {
    const m = r + (t.strokeWidth ?? 2.5) / o / 2 + s, y = Gt(t, i, a), c = [];
    if (y.routing === "orthogonal" && y.pathPoints && y.pathPoints.length > 1)
      for (let u = 1; u < y.pathPoints.length; u++)
        c.push([y.pathPoints[u - 1], y.pathPoints[u]]);
    else if (y.bend === 0)
      c.push([y.start, y.end]);
    else {
      let u = y.start;
      for (let d = 1; d <= 16; d++) {
        const $ = De(d / 16, y.start, y.control, y.end);
        c.push([u, $]), u = $;
      }
    }
    return c.some(([u, d]) => eo(e, n, u, d) <= m);
  }
  const p = yn(t, e.x, e.y), g = yn(t, n.x, n.y), l = Kt(t);
  if (t.type !== "frame") return cr(p, g, l, r + s);
  const w = r + s, x = [
    { x: l.minX, y: l.minY },
    { x: l.maxX, y: l.minY },
    { x: l.maxX, y: l.maxY },
    { x: l.minX, y: l.maxY }
  ];
  for (let m = 0; m < x.length; m++)
    if (eo(p, g, x[m], x[(m + 1) % x.length]) <= w) return !0;
  const f = { minX: l.minX, minY: l.minY - 28 / o, maxX: l.maxX, maxY: l.minY };
  return cr(p, g, f, r);
}
function gr(t, e, n, r, o, i = {}) {
  const a = [], s = Math.max(o, 0.1), p = r / s, g = new Set(t.map((w) => w.id)), l = new Map(t.map((w) => [w.id, w]));
  for (const w of t) {
    if (w.locked) {
      a.push(w);
      continue;
    }
    if (w.type !== "draw" || !w.points) {
      if (!i.inkOnly && is(w, e, n, p, s, l, t)) continue;
      a.push(w);
      continue;
    }
    const f = (w.drawMode ?? "pen") === "highlighter" ? (w.strokeWidth ?? 3) * 2.5 : w.strokeWidth ?? 3, m = p + f / 2, y = Kt(w);
    if (!cr(e, n, y, m)) {
      a.push(w);
      continue;
    }
    if (w.points.length === 0) {
      a.push(w);
      continue;
    }
    if (w.points.length === 1) {
      const [S, k] = w.points[0];
      te(S, k, e.x, e.y, n.x, n.y) > m && a.push(w);
      continue;
    }
    const c = w.pressures && w.pressures.length === w.points.length ? w.pressures : null, u = [];
    let d = { points: [], pressures: [] }, $ = !1;
    const h = (S, k) => {
      const b = d.points.length;
      es(d.points, S), d.points.length > b && d.pressures.push(k);
    }, v = (S, k) => c ? c[S - 1] + (c[S] - c[S - 1]) * k : 0, M = () => {
      d.points.length > 1 && u.push(d), d = { points: [], pressures: [] };
    };
    for (let S = 1; S < w.points.length; S++) {
      const k = w.points[S - 1], b = w.points[S], z = ts(k, b, e, n, m);
      if (!z) {
        d.points.length === 0 && h(k, v(S, 0)), h(b, v(S, 1));
        continue;
      }
      if ($ = !0, i.wholeStroke) break;
      z.start > 1e-9 && (d.points.length === 0 && h(k, v(S, 0)), h(to(k, b, z.start), v(S, z.start))), M(), z.end < 1 - 1e-9 && (h(to(k, b, z.end), v(S, z.end)), h(b, v(S, 1)));
    }
    if (!$) {
      a.push(w);
      continue;
    }
    i.wholeStroke || (M(), u.forEach((S, k) => {
      const b = k === 0 ? w.id : rs(w.id, g);
      a.push(ns(w, b, S.points, c ? S.pressures : void 0));
    }));
  }
  return a;
}
function as(t, e, n, r, o, i = {}) {
  return gr(t, { x: e, y: n }, { x: e, y: n }, r, o, i);
}
function ss(t, e, n) {
  const r = 6 / n;
  let o = null, i = null;
  const a = [], s = [t.minX, (t.minX + t.maxX) / 2, t.maxX], p = [t.minY, (t.minY + t.maxY) / 2, t.maxY];
  for (const g of e) {
    const l = yt(g), w = [l.minX, (l.minX + l.maxX) / 2, l.maxX], x = [l.minY, (l.minY + l.maxY) / 2, l.maxY];
    for (const f of s) for (const m of w) {
      const y = m - f;
      Math.abs(y) <= r && (!o || Math.abs(y) < Math.abs(o.delta)) && (o = { delta: y, at: m });
    }
    for (const f of p) for (const m of x) {
      const y = m - f;
      Math.abs(y) <= r && (!i || Math.abs(y) < Math.abs(i.delta)) && (i = { delta: y, at: m });
    }
  }
  return o && a.push({ x1: o.at, y1: t.minY - 1e3, x2: o.at, y2: t.maxY + 1e3 }), i && a.push({ x1: t.minX - 1e3, y1: i.at, x2: t.maxX + 1e3, y2: i.at }), { dx: (o == null ? void 0 : o.delta) ?? 0, dy: (i == null ? void 0 : i.delta) ?? 0, guides: a };
}
const cs = 14, ls = (t) => t.type === "draw" || t.type === "arrow";
function us(t) {
  const e = [];
  let n = null;
  return t.forEach((r, o) => {
    if (!ls(r)) {
      n = null;
      return;
    }
    n || (n = { zIndex: o + 1, shapes: [] }, e.push(n)), n.shapes.push(r);
  }), e;
}
function ds({
  visiblePaintOrder: t,
  selected: e,
  shapeById: n,
  allShapes: r,
  camera: o,
  interaction: i,
  eraserPos: a,
  eraserRadius: s = cs,
  guides: p,
  marquee: g,
  lasso: l,
  strokeColorOf: w
}) {
  const x = `scale(${o.z}) translate(${-o.x}, ${-o.y})`, f = (m) => {
    if (m.type === "draw" && m.points) {
      const N = m.drawMode ?? "pen", E = m.strokeWidth ?? 3, L = w(m), W = Uo(m, o.z), nt = e.has(m.id) && /* @__PURE__ */ I(
        "path",
        {
          "data-canvas-selection-halo": m.id,
          d: W.d,
          fill: "none",
          stroke: tt.blue,
          strokeOpacity: 0.35,
          strokeWidth: (W.filled ? 0 : W.width) + 6 / o.z,
          strokeLinecap: "round",
          strokeLinejoin: "round"
        },
        `${m.id}-halo`
      );
      return /* @__PURE__ */ H(dt.Fragment, { children: [
        nt,
        /* @__PURE__ */ I(
          "path",
          {
            "data-canvas-vector-shape-id": m.id,
            "data-canvas-vector-shape-type": "draw",
            "data-canvas-draw-mode": N,
            "data-canvas-stroke-width": E,
            "data-canvas-ink-style": m.inkStyle ?? "smoothed",
            d: W.d,
            fill: W.filled ? L : "none",
            stroke: W.filled ? "none" : L,
            strokeWidth: W.width,
            strokeOpacity: N === "highlighter" ? 0.35 : void 0,
            fillOpacity: N === "highlighter" ? 0.35 : void 0,
            strokeLinecap: "round",
            strokeLinejoin: "round"
          }
        )
      ] }, m.id);
    }
    if (m.type !== "arrow") return null;
    const y = e.has(m.id) ? tt.blue : w(m), c = Gt(m, n, r), u = m.strokeWidth ?? 2.5, d = u / o.z, $ = Math.max(10, 8 + u * 2), h = Math.max(4, 2 + u), v = $ / o.z, M = h / o.z, S = c.routing === "orthogonal" && c.pathPoints ? c.pathPoints : null, k = S && S.length > 1;
    let b, z;
    if (k)
      b = rr(S), z = To(S);
    else if (c.routing === "curved") {
      b = `M ${c.start.x} ${c.start.y} Q ${c.control.x} ${c.control.y} ${c.end.x} ${c.end.y}`;
      const N = De(0.94, c.start, c.control, c.end);
      z = Math.atan2(c.end.y - N.y, c.end.x - N.x);
    } else
      b = `M ${c.start.x} ${c.start.y} L ${c.end.x} ${c.end.y}`, z = Math.atan2(c.end.y - c.start.y, c.end.x - c.start.x);
    const Y = k && S.length >= 2 ? Je(S[0], S[1]) : c.routing === "orthogonal" && c.start.side ? c.start.side === "e" ? 0 : c.start.side === "w" ? Math.PI : c.start.side === "s" ? Math.PI / 2 : -Math.PI / 2 : Je(c.start, c.end), X = m.strokeStyle === "dashed" ? `${8 / o.z} ${5 / o.z}` : m.strokeStyle === "dotted" ? `${1.5 / o.z} ${4 / o.z}` : void 0, C = (N, E, L, W) => N === "dot" ? /* @__PURE__ */ I("circle", { "data-canvas-arrow-dot-radius": h, cx: E, cy: L, r: M, fill: y }) : N === "none" ? null : /* @__PURE__ */ I(
      "polygon",
      {
        "data-canvas-arrowhead-size": $,
        points: `${E},${L} ${E - v * Math.cos(W - 0.4)},${L - v * Math.sin(W - 0.4)} ${E - v * Math.cos(W + 0.4)},${L - v * Math.sin(W + 0.4)}`,
        fill: y
      }
    );
    return /* @__PURE__ */ H("g", { "data-canvas-vector-shape-id": m.id, "data-canvas-vector-shape-type": "arrow", "data-canvas-routing": c.routing, "data-canvas-stroke-width": u, children: [
      /* @__PURE__ */ I("path", { d: b, fill: "none", stroke: y, strokeWidth: d, strokeLinecap: "round", strokeLinejoin: "round", strokeDasharray: X }),
      C(m.arrowEnd ?? "arrow", c.end.x, c.end.y, z),
      C(m.arrowStart ?? "none", c.start.x, c.start.y, Y + Math.PI)
    ] }, m.id);
  };
  return /* @__PURE__ */ H(Pt, { children: [
    us(t).map((m) => /* @__PURE__ */ I("svg", { "data-canvas-vector-run": "true", className: "absolute inset-0 w-full h-full pointer-events-none overflow-visible", style: { zIndex: m.zIndex }, children: /* @__PURE__ */ I("g", { transform: x, children: m.shapes.map(f) }) }, `run-${m.shapes[0].id}`)),
    /* @__PURE__ */ I("svg", { "data-canvas-vector-overlay": "true", className: "absolute inset-0 w-full h-full pointer-events-none overflow-visible", style: { zIndex: t.length + 2 }, children: /* @__PURE__ */ H("g", { transform: x, children: [
      i.kind === "connect" && i.fromId !== void 0 && i.toX !== void 0 && i.toY !== void 0 && (() => {
        const m = n.get(i.fromId);
        if (!m) return null;
        const y = Ce(m, i.toX, i.toY), c = i.hoverId ? n.get(i.hoverId) : null, u = c ? Ce(c, y.x, y.y) : { x: i.toX, y: i.toY }, d = c ? Lo(y, u, Go(r, { id: "__preview" }, m.id, c.id)) : [y, u];
        return /* @__PURE__ */ H("g", { children: [
          /* @__PURE__ */ I("path", { d: rr(d), stroke: tt.blue, strokeWidth: 2 / o.z, strokeDasharray: `${5 / o.z} ${4 / o.z}` }),
          c ? /* @__PURE__ */ I("rect", { x: yt(c).minX - 3 / o.z, y: yt(c).minY - 3 / o.z, width: yt(c).maxX - yt(c).minX + 6 / o.z, height: yt(c).maxY - yt(c).minY + 6 / o.z, fill: "none", stroke: tt.blue, strokeWidth: 2 / o.z, rx: 6 / o.z }) : /* @__PURE__ */ I("circle", { cx: u.x, cy: u.y, r: 5 / o.z, fill: tt.blue })
        ] });
      })(),
      a && /* @__PURE__ */ I("circle", { cx: a.x, cy: a.y, r: s / o.z, fill: tt.roseSoft, stroke: tt.rose, strokeWidth: 1 / o.z }),
      p.map((m, y) => /* @__PURE__ */ I("line", { x1: m.x1, y1: m.y1, x2: m.x2, y2: m.y2, stroke: tt.pink, strokeWidth: 1 / o.z, strokeDasharray: `${4 / o.z} ${4 / o.z}` }, `guide-${y}`)),
      g && /* @__PURE__ */ I("rect", { x: Math.min(g.startX, g.curX), y: Math.min(g.startY, g.curY), width: Math.abs(g.curX - g.startX), height: Math.abs(g.curY - g.startY), fill: tt.marqueeFill, stroke: tt.blue, strokeWidth: 1 / o.z }),
      l && l.points.length > 1 && /* @__PURE__ */ I(
        "polygon",
        {
          "data-canvas-lasso": "true",
          points: l.points.map((m) => `${m.x},${m.y}`).join(" "),
          fill: tt.marqueeFill,
          stroke: tt.blue,
          strokeWidth: 1.5 / o.z,
          strokeDasharray: `${5 / o.z} ${4 / o.z}`,
          strokeLinejoin: "round"
        }
      )
    ] }) })
  ] });
}
const hs = 0.1, fs = 4, Vo = 14, vr = { small: 7, medium: Vo, large: 28 }, Ee = { size: "medium", inkOnly: !0, wholeStroke: !1 }, xs = 4, bn = ["note", "card", "rect", "ellipse", "text", "image", "triangle", "diamond", "hexagon", "star", "frame"], ms = ["sans", "serif", "mono", "gothic", "korean", "chosunmyjo", "hdhyundai", "custom"], ps = /* @__PURE__ */ new Set([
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
]), gs = [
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
function Xn(t) {
  return t.replace(/[\u0000-\u001f\u007f]/g, "").replace(/[{}\\]/g, "").trim().slice(0, 120);
}
function qo(t) {
  return ps.has(t.trim().toLowerCase());
}
function Zo(t) {
  const e = Xn(t);
  return e ? qo(e) ? e : `"${e.replace(/"/g, '\\"')}"` : "";
}
function vs(t) {
  return Xn(t).split(",").map((e) => e.trim()).filter(Boolean).map(Zo).filter(Boolean).join(", ");
}
function Jo(t) {
  return Xn(t).split(",").map((e) => e.trim().replace(/^["']|["']$/g, "")).filter(Boolean).join(", ").slice(0, 120);
}
function Ue(t) {
  return t.split(",").map((e) => Xn(e).replace(/^["']|["']$/g, "")).filter(Boolean).filter((e) => !qo(e));
}
const gn = Array.from(/* @__PURE__ */ new Set([
  ...gs,
  ...Ue(Qt.sans.stack),
  ...Ue(Qt.serif.stack),
  ...Ue(Qt.mono.stack),
  ...Ue(Qt.gothic.stack),
  ...Ue(Qt.korean.stack)
]));
function ys() {
  if (typeof document > "u" || !("fonts" in document) || typeof document.fonts.check != "function")
    return gn;
  const t = gn.filter((e) => {
    const n = Zo(e);
    return n ? document.fonts.check(`12px ${n}`) : !1;
  });
  return t.length > 0 ? t : gn;
}
const ws = {
  note: 14,
  card: 16,
  text: 20,
  rect: 14,
  ellipse: 14,
  frame: 13,
  arrow: 12
}, bs = 24, ks = 28, Qo = 720;
function Ht(t) {
  return t.fontSize ?? ws[t.type] ?? 14;
}
function Dt(t) {
  var e;
  if (!t.fontFamily) return Qt.sans.stack;
  if (t.fontFamily === "custom") {
    let n = "";
    try {
      n = Jo(Gi(t.customFontFamily ?? ""));
    } catch {
    }
    return vs(n) || Qt.sans.stack;
  }
  return ((e = Qt[t.fontFamily]) == null ? void 0 : e.stack) ?? Qt.sans.stack;
}
function Bt(t) {
  return t.textAlign ? t.textAlign : ["note", "rect", "ellipse", "triangle", "diamond", "hexagon", "star"].includes(t.type) ? "center" : "left";
}
function Ms(t) {
  return t === "serif" || t === "mono" || t === "sans" || t === "custom" || t === "gothic" || t === "korean" || t === "chosunmyjo" || t === "hdhyundai" ? t : "sans";
}
function Ss(t) {
  var e, n, r;
  if ((e = t.html) != null && e.includes('<ul data-list-style="dash">')) return "dash";
  if ((n = t.html) != null && n.includes("<ul>")) return "bullet";
  if ((r = t.html) != null && r.includes("<ol>")) return "number";
}
function $s(t, e) {
  return {
    w: Math.min(Qo, Math.max(bs, Math.ceil(t))),
    h: Math.max(ks, Math.ceil(e))
  };
}
function Cs(t, e) {
  const n = t.cloneNode(!0);
  n.removeAttribute("id"), n.removeAttribute("role"), n.removeAttribute("aria-label"), n.removeAttribute("aria-multiline"), n.removeAttribute("contenteditable"), n.removeAttribute("data-seeded"), n.innerHTML = $n(t.innerHTML), (n.textContent || "").length === 0 && (n.innerHTML = "&nbsp;"), Object.assign(n.style, {
    position: "absolute",
    left: "-10000px",
    top: "-10000px",
    width: "max-content",
    minWidth: "0",
    maxWidth: `${Qo}px`,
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
    fontSize: `${Ht(e)}px`,
    fontFamily: Dt(e)
  }), document.body.appendChild(n);
  const r = n.getBoundingClientRect();
  return n.remove(), $s(r.width, r.height);
}
const ti = 11;
function zs(t, e, n, r, o) {
  const i = Math.max(1, r);
  if (e.width <= 0 || e.height <= 0 || t.trim() === "") return n;
  const a = (g) => {
    const l = o(t, e.width, g);
    return l.width <= e.width && l.height <= e.height;
  };
  if (a(n)) return n;
  if (!a(i)) return i;
  let s = i, p = n;
  for (; p - s > 0.5; ) {
    const g = (s + p) / 2;
    a(g) ? s = g : p = g;
  }
  return Math.floor(s * 10) / 10;
}
const Is = 200, fn = /* @__PURE__ */ new Map();
function Xs(t, e, n, r) {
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
    o.innerHTML = t ? $n(t) : "&nbsp;";
  } catch {
    o.innerHTML = "&nbsp;";
  }
  document.body.appendChild(o);
  const i = o.getBoundingClientRect();
  return o.remove(), { width: i.width, height: i.height };
}
function ei(t) {
  const e = Ht(t);
  if (t.type !== "note") return e;
  const n = Math.max(0, t.w - 24), r = Math.max(0, t.h - 24), o = `${t.fontFamily ?? "sans"}|${t.customFontFamily ?? ""}|${t.textAlign ?? ""}|${t.html ?? ""}|${t.text ?? ""}|${t.w}x${t.h}|${e}`, i = fn.get(o);
  if (i !== void 0) return i;
  const a = Dt(t), s = t.html ? t.html : Jt(t.text ?? "").replace(/\n/g, "<br>"), p = zs(
    s,
    { width: n, height: r },
    e,
    ti,
    (g, l, w) => Xs(g, a, l, w)
  );
  return fn.size >= Is && fn.clear(), fn.set(o, p), p;
}
const Ys = /* @__PURE__ */ new Set(["note", "card", "text", "rect", "ellipse", "triangle", "diamond", "hexagon", "star", "frame", "arrow"]);
function Ns({
  visiblePaintOrder: t,
  selected: e,
  editingId: n,
  camera: r,
  shapeById: o,
  allShapes: i,
  peerCursors: a,
  hoveredShapeId: s,
  dotsEnabled: p,
  isDarkMode: g,
  renderEditor: l,
  renderShapeBody: w,
  setEditingId: x,
  onBendHandleDown: f,
  onOrthogonalSegmentHandleDown: m,
  onResizeHandleDown: y,
  onRotateHandleDown: c,
  onSelectionRotateHandleDown: u,
  onConnectHandleDown: d,
  onArrowEndpointDown: $
}) {
  return /* @__PURE__ */ H(Pt, { children: [
    t.map((h, v) => {
      const M = { zIndex: v + 1, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` };
      if (h.type === "draw") return null;
      if (h.type === "arrow") {
        const b = Gt(h, o, i), z = b.routing === "orthogonal" && b.pathPoints ? mr(b.pathPoints) : b.routing === "curved" ? De(0.5, b.start, b.control, b.end) : { x: (b.start.x + b.end.x) / 2, y: (b.start.y + b.end.y) / 2 }, Y = n === h.id, X = zn(h), C = e.has(h.id), N = We(h).trim(), E = X || (C ? "관계 입력" : "");
        return !E && !Y ? null : /* @__PURE__ */ I("div", { "data-canvas-paint-id": h.id, className: "absolute top-0 left-0 origin-top-left", style: M, children: /* @__PURE__ */ I("div", { "data-canvas-arrow-label-hit-area": !0, className: "absolute flex items-center justify-center", style: { left: z.x - 90, top: z.y - 18, width: 180, height: 36 }, onDoubleClick: (L) => {
          L.stopPropagation(), x(h.id);
        }, children: (E || Y) && /* @__PURE__ */ I(
          "div",
          {
            "data-canvas-arrow-label": "true",
            "aria-label": N ? `관계 설명: ${N}` : "관계 설명 입력",
            title: Y ? void 0 : N ? "더블클릭하여 관계 설명 편집" : "더블클릭하여 관계 입력",
            className: `px-3 py-1 rounded-full border-2 shadow-sm ${g ? "bg-slate-900 border-slate-600 text-slate-100" : "bg-white border-slate-300 text-slate-800"}`,
            style: {
              fontSize: Ht(h),
              fontFamily: Dt(h),
              maxWidth: "100%",
              minWidth: Y ? 120 / r.z : void 0,
              minHeight: Y ? 28 / r.z : void 0,
              color: h.textColor
            },
            children: Y ? l("text-center whitespace-nowrap") : /* @__PURE__ */ I("span", { dangerouslySetInnerHTML: { __html: E } }, "canvas-view")
          }
        ) }) }, h.id);
      }
      const S = e.has(h.id), k = Kt(h);
      return /* @__PURE__ */ I("div", { "data-canvas-paint-id": h.id, className: "absolute top-0 left-0 origin-top-left", style: M, children: /* @__PURE__ */ I(
        "div",
        {
          "data-canvas-locked": h.locked ? "true" : void 0,
          "data-canvas-shape-id": h.id,
          "data-canvas-shape-type": h.type,
          "data-canvas-selected": S ? "true" : void 0,
          "data-canvas-text-align": Bt(h),
          "data-canvas-text-color": h.textColor,
          "data-canvas-font-size": Ht(h),
          "data-canvas-font-family": h.fontFamily === "custom" ? h.customFontFamily ?? "custom" : h.fontFamily ?? "sans",
          "data-canvas-manual-size": h.manualSize ? "true" : void 0,
          "data-canvas-group-id": h.groupId,
          "data-canvas-list-kind": Ss(h),
          onDoubleClick: (b) => {
            b.stopPropagation(), !h.locked && Ys.has(h.type) && x(h.id);
          },
          "data-canvas-x": h.x,
          "data-canvas-y": h.y,
          "data-canvas-width": h.w,
          "data-canvas-height": h.h,
          className: "absolute",
          style: { left: k.minX, top: k.minY, width: k.maxX - k.minX, height: k.maxY - k.minY, transform: h.rotation ? `rotate(${h.rotation}rad)` : void 0, transformOrigin: "center" },
          children: w(h)
        }
      ) }, h.id);
    }),
    e.size === 1 && t.filter((h) => h.type !== "draw" && h.type !== "arrow" && !h.locked && e.has(h.id)).map((h) => {
      const v = Kt(h);
      return /* @__PURE__ */ I("div", { "data-canvas-selection-id": h.id, className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ H("div", { className: "absolute", style: { left: v.minX, top: v.minY, width: v.maxX - v.minX, height: v.maxY - v.minY, transform: h.rotation ? `rotate(${h.rotation}rad)` : void 0, transformOrigin: "center" }, children: [
        /* @__PURE__ */ I("div", { "data-canvas-selection-box": "true", className: "absolute -inset-0.5 pointer-events-none", style: { outline: `${2 / r.z}px solid ${tt.blue}` } }),
        /* @__PURE__ */ H(Pt, { children: [
          ["nw", "ne", "sw", "se"].map((M) => /* @__PURE__ */ I("div", { "data-canvas-resize-handle": M, onPointerDown: (S) => y(S, h, M), className: "absolute pointer-events-auto z-20 bg-white border-2 border-blue-600 rounded-sm", style: { width: 10 / r.z, height: 10 / r.z, cursor: `${M}-resize`, left: M.includes("w") ? -5 / r.z : void 0, right: M.includes("e") ? -5 / r.z : void 0, top: M.includes("n") ? -5 / r.z : void 0, bottom: M.includes("s") ? -5 / r.z : void 0 } }, M)),
          /* @__PURE__ */ I("div", { onPointerDown: (M) => c(M, h), "data-canvas-rotate-handle": "shape", title: "드래그해서 회전 (Shift로 15도 단위)", className: "absolute pointer-events-auto z-20 bg-blue-600 rounded-full", style: { width: 16 / r.z, height: 16 / r.z, left: "50%", marginLeft: -8 / r.z, top: -32 / r.z, cursor: "grab", touchAction: "none" } })
        ] })
      ] }) }, `selection-${h.id}`);
    }),
    (e.size > 1 || i.some((h) => h.type === "draw" && e.has(h.id))) && (() => {
      const h = i.filter((S) => e.has(S.id));
      if (h.length === 0) return null;
      const v = h.some((S) => !S.locked), M = h.reduce((S, k) => {
        const b = yt(k);
        return {
          minX: Math.min(S.minX, b.minX),
          minY: Math.min(S.minY, b.minY),
          maxX: Math.max(S.maxX, b.maxX),
          maxY: Math.max(S.maxY, b.maxY)
        };
      }, yt(h[0]));
      return /* @__PURE__ */ I("div", { "data-canvas-selection-group": "true", className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ I("div", { className: "absolute", style: { left: M.minX, top: M.minY, width: M.maxX - M.minX, height: M.maxY - M.minY, outline: `${2 / r.z}px solid ${tt.blue}` }, children: v && /* @__PURE__ */ I("div", { "data-canvas-rotate-handle": "selection", onPointerDown: u, title: "드래그해서 회전 (Shift로 15도 단위)", className: "absolute pointer-events-auto bg-blue-600 rounded-full", style: { width: 16 / r.z, height: 16 / r.z, left: "50%", marginLeft: -8 / r.z, top: -32 / r.z, cursor: "grab", touchAction: "none" } }) }) });
    })(),
    p !== !1 && t.filter((h) => bn.includes(h.type) && (e.has(h.id) || h.id === s || h.locked)).map((h) => {
      const v = Kt(h), M = v.maxX - v.minX, S = v.maxY - v.minY, k = Math.min(40 / r.z, Math.max(16 / r.z, Math.min(M, S) * 0.6)), b = 10 / r.z;
      return /* @__PURE__ */ I("div", { className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ I("div", { className: "absolute", style: { left: v.minX, top: v.minY, width: M, height: S, transform: h.rotation ? `rotate(${h.rotation}rad)` : void 0, transformOrigin: "center" }, children: ["n", "s", "w", "e"].map((z) => {
        const Y = z === "n" ? { left: "50%", top: -k / 2, marginLeft: -k / 2 } : z === "s" ? { left: "50%", bottom: -k / 2, marginLeft: -k / 2 } : z === "w" ? { top: "50%", left: -k / 2, marginTop: -k / 2 } : { top: "50%", right: -k / 2, marginTop: -k / 2 };
        return /* @__PURE__ */ I(
          "div",
          {
            "data-canvas-connect-dot": z,
            onPointerDown: (X) => d(X, h),
            title: "드래그해서 연결 (관계 생성)",
            className: "absolute pointer-events-auto z-20 flex items-center justify-center",
            style: { ...Y, width: k, height: k, cursor: "crosshair" },
            children: /* @__PURE__ */ I("div", { className: "rounded-full bg-blue-600 border-2 border-white shadow-sm", style: { width: b, height: b } })
          },
          `dot-${z}`
        );
      }) }) }, `connect-${h.id}`);
    }),
    e.size === 1 && i.filter((h) => h.type === "arrow" && !h.locked && e.has(h.id)).map((h) => {
      const v = Gt(h, o, i), M = (S, k) => ({
        left: (S.x - r.x) * r.z - k / 2,
        top: (S.y - r.y) * r.z - k / 2
      });
      return /* @__PURE__ */ H(dt.Fragment, { children: [
        v.routing === "orthogonal" && v.pathPoints && v.pathPoints.length > 2 ? v.pathPoints.slice(0, -1).map((S, k) => {
          var Y;
          const b = (Y = v.pathPoints) == null ? void 0 : Y[k + 1];
          if (!b) return null;
          const z = { x: (S.x + b.x) / 2, y: (S.y + b.y) / 2 };
          return /* @__PURE__ */ I("div", { "data-canvas-arrow-segment-handle": k, onPointerDown: (X) => m(X, h, k), title: "드래그해서 직각선 구간 이동", className: "absolute z-50 pointer-events-auto rounded-sm bg-white border-2 border-blue-600", style: { zIndex: t.length + 3, width: 12, height: 12, ...M(z, 12), cursor: S.x === b.x ? "ew-resize" : "ns-resize" } }, `segment-${k}`);
        }) : v.routing === "curved" && /* @__PURE__ */ I("div", { "data-canvas-arrow-bend-handle": !0, onPointerDown: (S) => f(S, h), title: "드래그해서 곡선 휘기", className: "absolute z-50 pointer-events-auto rounded-full bg-white border-2 border-blue-600", style: { zIndex: t.length + 3, width: 10, height: 10, left: (v.start.x + v.end.x) / 2 * r.z - r.x * r.z - 5, top: (v.start.y + v.end.y) / 2 * r.z - r.y * r.z - 10, cursor: "grab" } }),
        ["start", "end"].map((S) => {
          const k = S === "start" ? v.start : v.end;
          return /* @__PURE__ */ I("div", { "data-canvas-arrow-endpoint": S, onPointerDown: (b) => $(b, h, S), title: "드래그해서 끝점 이동 (노드 위에 놓으면 연결)", className: "absolute z-50 pointer-events-auto bg-white border-2 border-blue-600 rounded-full", style: { zIndex: t.length + 3, width: 12, height: 12, ...M(k, 12), cursor: "grab" } }, S);
        })
      ] }, `arrow-handles-${h.id}`);
    }),
    i.filter((h) => h.locked).map((h) => {
      const v = Kt(h);
      return /* @__PURE__ */ I("div", { "data-canvas-lock-badge": h.id, title: "잠김", "aria-label": "잠긴 개체", className: "absolute pointer-events-none z-40", style: { zIndex: t.length + 4, left: (v.maxX - r.x) * r.z - 18, top: (v.minY - r.y) * r.z + 2 }, children: /* @__PURE__ */ H("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: g ? "#cbd5e1" : "#475569", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
        /* @__PURE__ */ I("rect", { x: "5", y: "11", width: "14", height: "9", rx: "2", fill: g ? "#1e293b" : "#fff" }),
        /* @__PURE__ */ I("path", { d: "M8 11V7a4 4 0 0 1 8 0v4" })
      ] }) }, `lock-badge-${h.id}`);
    }),
    a == null ? void 0 : a.map((h) => /* @__PURE__ */ H("div", { className: "absolute pointer-events-none z-40", style: { zIndex: t.length + 4, left: (h.x - r.x) * r.z, top: (h.y - r.y) * r.z, transform: "translate(-2px, -2px)" }, children: [
      /* @__PURE__ */ I("svg", { width: "20", height: "24", viewBox: "0 0 20 24", children: /* @__PURE__ */ I("path", { d: "M 1 1 L 1 18 L 6 13 L 9 20 L 12 19 L 9 12 L 15 12 Z", fill: h.color, stroke: tt.white, strokeWidth: "1.5", strokeLinejoin: "round" }) }),
      /* @__PURE__ */ I("div", { className: "mt-1 px-1.5 py-0.5 rounded text-[11px] font-medium text-white whitespace-nowrap", style: { background: h.color }, children: h.name })
    ] }, h.id))
  ] });
}
function Ps(t, e, n, r, o) {
  var S;
  const i = st(null), [a, s] = lt({ width: 380, height: 260 });
  ce(() => {
    const k = i.current;
    if (!k) return;
    const b = () => {
      const Y = Math.max(1, Math.ceil(k.getBoundingClientRect().width)), X = Math.max(1, Math.ceil(k.getBoundingClientRect().height));
      s((C) => C.width === Y && C.height === X ? C : { width: Y, height: X });
    };
    if (b(), typeof ResizeObserver > "u") return;
    const z = new ResizeObserver(b);
    return z.observe(k), () => z.disconnect();
  }, [t, n, e]);
  const p = a.width, g = a.height, l = e.reduce((k, b) => {
    const z = yt(b);
    return {
      minX: Math.min(k.minX, z.minX),
      minY: Math.min(k.minY, z.minY),
      maxX: Math.max(k.maxX, z.maxX),
      maxY: Math.max(k.maxY, z.maxY)
    };
  }, yt(t)), w = (l.minX - r.x) * r.z, x = (l.minY - r.y) * r.z, f = (l.maxX - r.x) * r.z, m = (l.maxY - r.y) * r.z, y = Math.max(8, o.width - p - 8), c = Math.max(8, o.height - g - 8), u = (k, b) => ({ left: Math.min(Math.max(8, k), y), top: Math.min(Math.max(8, b), c) }), d = [
    u((w + f) / 2 - p / 2, x - g - 12),
    u((w + f) / 2 - p / 2, m + 12),
    u((o.width - p) / 2, 12),
    u(w - p - 12, x + (m - x - g) / 2),
    u(f + 12, x + (m - x - g) / 2)
  ], $ = n.map((k) => {
    const b = yt(k);
    return { left: (b.minX - r.x) * r.z, top: (b.minY - r.y) * r.z, right: (b.maxX - r.x) * r.z, bottom: (b.maxY - r.y) * r.z };
  });
  if (t.type === "arrow") {
    const k = Gt(t, new Map(n.map((X) => [X.id, X])), n), b = k.routing === "orthogonal" && k.pathPoints ? mr(k.pathPoints) : { x: (k.start.x + k.end.x) / 2, y: (k.start.y + k.end.y) / 2 }, z = 180 * r.z, Y = 36 * r.z;
    $.push({
      left: (b.x - r.x) * r.z - z / 2,
      top: (b.y - r.y) * r.z - Y / 2,
      right: (b.x - r.x) * r.z + z / 2,
      bottom: (b.y - r.y) * r.z + Y / 2
    });
  }
  const h = d[0], v = (k, b) => {
    const z = Math.max(0, Math.min(k.left + p, b.right) - Math.max(k.left, b.left)), Y = Math.max(0, Math.min(k.top + g, b.bottom) - Math.max(k.top, b.top));
    return z * Y;
  }, M = ((S = d.map((k) => ({
    candidate: k,
    overlap: $.reduce((b, z) => b + v(k, z), 0),
    distance: Math.hypot(k.left - h.left, k.top - h.top)
  })).sort((k, b) => k.overlap - b.overlap || k.distance - b.distance)[0]) == null ? void 0 : S.candidate) ?? h;
  return { inspectorRef: i, position: M };
}
function yr(t) {
  var e;
  return t.type === "card" && ((e = t.category) == null ? void 0 : e.toLowerCase()) === "diagram";
}
function Es(t) {
  const e = t.type === "image" ? [] : ["color"];
  return t.type === "arrow" ? e.push("arrow") : t.type !== "image" && t.type !== "draw" && e.push("text"), e.push("arrange"), yr(t) && e.push("diagram"), e;
}
function el(t) {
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
const Ls = "#3b82f6";
function $e(t, e, n) {
  return Math.min(n, Math.max(e, t));
}
function vn(t) {
  return Math.round($e(t, 0, 255)).toString(16).padStart(2, "0");
}
function Ts(t) {
  const e = t.trim().endsWith("%"), n = Number.parseFloat(t);
  return Number.isFinite(n) ? e ? n * 2.55 : n : 0;
}
function Ze(t) {
  var i, a;
  const e = t.trim().toLowerCase(), n = (i = e.match(/^#([0-9a-f]{3,8})$/i)) == null ? void 0 : i[1];
  if (n)
    return n.length === 3 || n.length === 4 ? `#${n.slice(0, 3).split("").map((s) => `${s}${s}`).join("")}` : `#${n.slice(0, 6)}`;
  const r = (a = e.match(/^rgba?\(([^)]+)\)$/)) == null ? void 0 : a[1];
  if (r) {
    const s = r.split(/[,/\s]+/).filter(Boolean).slice(0, 3).map(Ts);
    if (s.length === 3) return `#${s.map(vn).join("")}`;
  }
  return {
    black: "#000000",
    blue: "#0000ff",
    green: "#008000",
    red: "#ff0000",
    white: "#ffffff",
    yellow: "#ffff00"
  }[e] ?? Ls;
}
function no(t) {
  const e = Ze(t).slice(1), n = Number.parseInt(e.slice(0, 2), 16) / 255, r = Number.parseInt(e.slice(2, 4), 16) / 255, o = Number.parseInt(e.slice(4, 6), 16) / 255, i = Math.max(n, r, o), a = Math.min(n, r, o), s = i - a;
  let p = 0;
  return s !== 0 && (i === n ? p = 60 * ((r - o) / s % 6) : i === r ? p = 60 * ((o - n) / s + 2) : p = 60 * ((n - r) / s + 4)), p < 0 && (p += 360), { hue: p, saturation: i === 0 ? 0 : s / i, value: i };
}
function ro({ hue: t, saturation: e, value: n }) {
  const r = (t % 360 + 360) % 360, o = n * e, i = o * (1 - Math.abs(r / 60 % 2 - 1)), a = n - o;
  let s = 0, p = 0, g = 0;
  return r < 60 ? [s, p, g] = [o, i, 0] : r < 120 ? [s, p, g] = [i, o, 0] : r < 180 ? [s, p, g] = [0, o, i] : r < 240 ? [s, p, g] = [0, i, o] : r < 300 ? [s, p, g] = [i, 0, o] : [s, p, g] = [o, 0, i], `#${vn((s + a) * 255)}${vn((p + a) * 255)}${vn((g + a) * 255)}`;
}
function Fs(t, e) {
  return Math.abs(t.hue - e.hue) < 0.01 && Math.abs(t.saturation - e.saturation) < 1e-3 && Math.abs(t.value - e.value) < 1e-3;
}
function ni({ value: t, onChange: e }) {
  const [n, r] = lt(() => no(t)), o = st(null), i = st(null), a = st(null);
  zt(() => {
    const d = no(t);
    r(($) => Fs($, d) ? $ : d);
  }, [t]);
  const s = (d) => {
    r(d), e(ro(d));
  }, p = (d) => {
    var S;
    const $ = (S = o.current) == null ? void 0 : S.getBoundingClientRect();
    if (!$) return;
    const h = d.clientX - ($.left + $.width / 2), v = d.clientY - ($.top + $.height / 2), M = Math.atan2(v, h) * 180 / Math.PI + 90;
    s({ ...n, hue: (M + 360) % 360 });
  }, g = (d) => {
    var h;
    const $ = (h = i.current) == null ? void 0 : h.getBoundingClientRect();
    $ && s({
      ...n,
      saturation: $e((d.clientX - $.left) / $.width, 0, 1),
      value: $e(1 - (d.clientY - $.top) / $.height, 0, 1)
    });
  }, l = (d, $) => {
    var h, v;
    $.button !== 0 && $.pointerType !== "touch" || ($.preventDefault(), $.stopPropagation(), a.current = d, (v = (h = $.currentTarget).setPointerCapture) == null || v.call(h, $.pointerId), d === "hue" ? p($) : g($));
  }, w = (d) => {
    a.current && (d.preventDefault(), a.current === "hue" ? p(d) : g(d));
  }, x = (d) => {
    var $, h;
    a.current = null;
    try {
      (h = ($ = d.currentTarget).releasePointerCapture) == null || h.call($, d.pointerId);
    } catch {
      return;
    }
  }, f = (n.hue - 90) * Math.PI / 180, m = 53, y = {
    left: 66 + Math.cos(f) * m,
    top: 66 + Math.sin(f) * m
  }, c = ro({ hue: n.hue, saturation: 1, value: 1 }), u = (d) => s({ ...n, hue: (n.hue + d + 360) % 360 });
  return /* @__PURE__ */ H("div", { className: "canvas-color-wheel", "data-canvas-color-wheel": !0, children: [
    /* @__PURE__ */ H(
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
        onPointerDown: (d) => l("hue", d),
        onPointerMove: w,
        onPointerUp: x,
        onKeyDown: (d) => {
          (d.key === "ArrowLeft" || d.key === "ArrowDown") && (d.preventDefault(), u(-1)), (d.key === "ArrowRight" || d.key === "ArrowUp") && (d.preventDefault(), u(1));
        },
        children: [
          /* @__PURE__ */ I("div", { className: "canvas-color-wheel-core", style: { background: t } }),
          /* @__PURE__ */ I("span", { className: "canvas-color-wheel-hue-marker", style: { left: y.left, top: y.top } })
        ]
      }
    ),
    /* @__PURE__ */ I(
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
        style: { backgroundColor: c },
        onPointerDown: (d) => l("sv", d),
        onPointerMove: w,
        onPointerUp: x,
        onKeyDown: (d) => {
          const $ = d.shiftKey ? 0.1 : 0.02;
          d.key === "ArrowLeft" && (d.preventDefault(), s({ ...n, saturation: $e(n.saturation - $, 0, 1) })), d.key === "ArrowRight" && (d.preventDefault(), s({ ...n, saturation: $e(n.saturation + $, 0, 1) })), d.key === "ArrowDown" && (d.preventDefault(), s({ ...n, value: $e(n.value - $, 0, 1) })), d.key === "ArrowUp" && (d.preventDefault(), s({ ...n, value: $e(n.value + $, 0, 1) }));
        },
        children: /* @__PURE__ */ I("span", { className: "canvas-color-wheel-sv-marker", style: { left: `${n.saturation * 100}%`, top: `${(1 - n.value) * 100}%` } })
      }
    ),
    /* @__PURE__ */ H("div", { className: "canvas-color-wheel-value", "aria-live": "polite", children: [
      /* @__PURE__ */ I("span", { className: "canvas-color-wheel-preview", style: { background: t }, "aria-hidden": "true" }),
      /* @__PURE__ */ I("span", { children: Ze(t).toUpperCase() })
    ] })
  ] });
}
function Ds({ s: t, isDarkMode: e, editing: n, installedFontFamilies: r, patchSelected: o, applyFormat: i, applyList: a, applyCustomFontFamily: s }) {
  const p = Ht(t), g = e ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100";
  return /* @__PURE__ */ H(Pt, { children: [
    "      ",
    /* @__PURE__ */ H("div", { className: "flex flex-wrap items-center gap-2 pointer-events-none", children: [
      /* @__PURE__ */ I("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "텍스트" }),
      /* @__PURE__ */ H("label", { title: "글씨 색", className: "pointer-events-auto w-8 h-8 rounded-lg border relative overflow-hidden cursor-pointer flex items-center justify-center text-[11px] font-bold shadow-sm", style: { background: ge(t), color: tt.white, mixBlendMode: "normal" }, children: [
        /* @__PURE__ */ I("span", { "aria-hidden": "true", children: "A" }),
        /* @__PURE__ */ I("input", { "data-canvas-control": "text-color", type: "color", "aria-label": "글씨 색", value: t.textColor ?? ge(t), onChange: (l) => o({ textColor: l.target.value }), className: "absolute inset-0 opacity-0 cursor-pointer" })
      ] }),
      /* @__PURE__ */ H("div", { className: `pointer-events-none flex items-center gap-0.5 px-1 rounded-lg border ${e ? "border-slate-700 bg-slate-950/60" : "border-slate-200 bg-slate-50"}`, children: [
        /* @__PURE__ */ I("span", { className: "px-1 text-[10px] font-medium opacity-60", children: "크기" }),
        /* @__PURE__ */ I("button", { type: "button", title: "글씨 작게", "aria-label": "글씨 작게", onClick: () => o({ fontSize: Math.max(8, p - 2) }), className: `pointer-events-auto w-7 h-7 rounded-md flex items-center justify-center ${g}`, children: /* @__PURE__ */ I(na, { className: "w-3.5 h-3.5" }) }),
        /* @__PURE__ */ I("span", { className: "pointer-events-none w-8 text-center text-xs font-semibold tabular-nums", children: p }),
        /* @__PURE__ */ I("button", { type: "button", title: "글씨 크게", "aria-label": "글씨 크게", onClick: () => o({ fontSize: Math.min(96, p + 2) }), className: `pointer-events-auto w-7 h-7 rounded-md flex items-center justify-center ${g}`, children: /* @__PURE__ */ I(ra, { className: "w-3.5 h-3.5" }) })
      ] }),
      /* @__PURE__ */ H("label", { className: `pointer-events-auto relative flex items-center h-8 rounded-lg border ${e ? "bg-slate-950 border-slate-700" : "bg-white border-slate-200"}`, children: [
        /* @__PURE__ */ I("select", { title: "글꼴", "aria-label": "글꼴", value: t.fontFamily ?? "sans", onChange: (l) => {
          const w = Ms(l.target.value);
          o(w === "custom" ? { fontFamily: "custom", customFontFamily: t.customFontFamily } : { fontFamily: w, customFontFamily: void 0 });
        }, className: `h-full min-w-20 appearance-none bg-transparent rounded-lg text-xs font-medium pl-2 pr-7 outline-none ${e ? "text-slate-200" : "text-slate-700"}`, children: ms.map((l) => /* @__PURE__ */ I("option", { value: l, className: e ? "bg-slate-900 text-slate-200" : "bg-white text-slate-800", children: Qt[l].label }, l)) }),
        /* @__PURE__ */ I(oa, { className: "pointer-events-none absolute right-1.5 w-3.5 h-3.5 opacity-60" })
      ] }),
      t.fontFamily === "custom" && /* @__PURE__ */ H(Pt, { children: [
        /* @__PURE__ */ I("input", { type: "text", list: `canvas-font-families-${t.id}`, title: "폰트 직접입력", "aria-label": "폰트 직접입력", defaultValue: t.customFontFamily ?? "", onBlur: (l) => s(l.target.value), onChange: (l) => l.currentTarget.value && s(l.currentTarget.value), onKeyDown: (l) => {
          l.key === "Enter" && (l.preventDefault(), s(l.currentTarget.value));
        }, onDoubleClick: (l) => l.stopPropagation(), onPointerDown: (l) => l.stopPropagation(), placeholder: "Noto Sans KR", className: `pointer-events-auto h-8 w-44 rounded-lg border px-2 text-xs ${e ? "bg-slate-950 border-slate-700" : "bg-white border-slate-200"}` }),
        /* @__PURE__ */ I("datalist", { id: `canvas-font-families-${t.id}`, children: r.map((l) => /* @__PURE__ */ I("option", { value: l }, l)) })
      ] })
    ] }),
    /* @__PURE__ */ H("div", { className: `flex flex-wrap items-center gap-2 pt-1.5 border-t pointer-events-none ${e ? "border-slate-700" : "border-slate-100"}`, children: [
      /* @__PURE__ */ I("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "문단" }),
      /* @__PURE__ */ I("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [["left", Mo, "왼쪽 정렬"], ["center", So, "가운데 정렬"], ["right", $o, "오른쪽 정렬"]].map(([l, w, x]) => /* @__PURE__ */ I("button", { type: "button", "aria-label": x, title: x, onClick: () => o({ textAlign: l }), className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${Bt(t) === l ? "bg-blue-600 text-white shadow-sm" : g}`, children: /* @__PURE__ */ I(w, { className: "w-4 h-4" }) }, l)) }),
      n && /* @__PURE__ */ H(Pt, { children: [
        /* @__PURE__ */ I("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "목록" }),
        /* @__PURE__ */ I("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [["bullet", ia, "글머리표 목록"], ["dash", null, "대시 목록"], ["number", aa, "번호 목록"]].map(([l, w, x]) => /* @__PURE__ */ I("button", { type: "button", onClick: () => a(l), "aria-label": x, title: x, className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${g}`, children: w ? /* @__PURE__ */ I(w, { className: "w-4 h-4" }) : /* @__PURE__ */ I("span", { className: "text-base leading-none", children: "–" }) }, l)) }),
        /* @__PURE__ */ I("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [{ cmd: "bold", Icon: sa, label: "굵게" }, { cmd: "italic", Icon: ca, label: "기울임" }, { cmd: "underline", Icon: la, label: "밑줄" }].map(({ cmd: l, Icon: w, label: x }) => /* @__PURE__ */ I("button", { type: "button", onClick: () => i(l), "aria-label": x, title: x, className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${g}`, children: /* @__PURE__ */ I(w, { className: "w-4 h-4" }) }, l)) })
      ] })
    ] })
  ] });
}
const Ws = [2, 4, 6, 8], oo = Math.PI / 12;
function Os(t) {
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
      return ri(t);
  }
}
function io(t) {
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
      return ri(t);
  }
}
function ri(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function qn(t) {
  return t.type === "note" || t.type === "card" || t.type === "rect" || t.type === "ellipse" || t.type === "triangle" || t.type === "diamond" || t.type === "hexagon" || t.type === "star";
}
function ao(t) {
  return t.type === "draw" || t.type === "arrow" || t.type === "frame" || t.type === "rect" || t.type === "ellipse" || t.type === "triangle" || t.type === "diamond" || t.type === "hexagon" || t.type === "star";
}
function _s({
  shape: t,
  selection: e,
  selectionActions: n,
  shapes: r,
  camera: o,
  canvasSize: i,
  isDarkMode: a,
  editing: s,
  showPalette: p,
  installedFontFamilies: g,
  setShowPalette: l,
  setActiveColor: w,
  patchSelected: x,
  applyFormat: f,
  applyList: m,
  applyCustomFontFamily: y,
  onClose: c
}) {
  var ct;
  const u = a ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100", d = e.length > 1, $ = e.some((O) => !!O.groupId), h = t.type === "draw", v = h || ao(t) && !qn(t) ? "stroke" : qn(t) ? "fill" : "text", [M, S] = lt(v), [k, b] = lt("");
  ce(() => S(v), [v, t.id]);
  const z = M === "text" ? ge(t) : M === "stroke" ? t.strokeColor ?? (t.color ? vt[t.color].border : tt.ink) : Fe(t);
  ce(() => b(Ze(z).toUpperCase()), [z]);
  const Y = Ze(z), X = (O) => {
    x(h || M === "stroke" ? { strokeColor: O } : M === "text" ? { textColor: O } : { fillColor: O });
  }, C = (O) => {
    w(O), x(h || M === "stroke" ? { color: O, strokeColor: void 0 } : M === "text" ? { textColor: vt[O].text } : { color: O, fillColor: void 0 }), l(!1);
  }, { inspectorRef: N, position: E } = Ps(t, e, r, o, i), L = e.every(Os), nt = new Set(e.map(io)).size === 1 ? io(t) : void 0, D = Es(t), A = t.type === "image" ? "arrange" : t.type === "arrow" ? "arrow" : D[0] ?? "color", [F, j] = lt(A);
  ce(() => {
    D.includes(F) || j(A);
  }, [A, D, F]);
  const et = t.type === "arrow" && !!((ct = t.orthogonalWaypoints) != null && ct.length), T = t.type === "arrow" ? t.arrowStart ?? "none" : "none", U = t.type === "arrow" ? t.arrowEnd ?? "arrow" : "arrow", Z = (O, ut, P, K, G = K) => /* @__PURE__ */ I("button", { type: "button", title: K, "aria-label": G, onClick: P, className: `h-7 min-w-9 px-2 rounded text-[11px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 ${ut ? "bg-blue-600 text-white" : u}`, children: O }), V = (O, ut = "") => /* @__PURE__ */ I("span", { className: `px-1 text-[10px] font-semibold tracking-wide opacity-60 ${ut}`, children: O }), q = (O, ut, P, K, G = !1) => /* @__PURE__ */ I(
    "button",
    {
      type: "button",
      title: ut,
      "aria-label": ut,
      disabled: !K,
      onClick: P,
      className: `w-8 h-8 rounded-lg flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default ${G ? "text-rose-500 hover:bg-rose-500/10" : u}`,
      children: /* @__PURE__ */ I(O, { className: "w-4 h-4" })
    }
  ), ot = { color: "색상", text: "텍스트", arrow: "선", arrange: "정렬", diagram: "Diagram" };
  return /* @__PURE__ */ H("div", { ref: N, "data-canvas-inspector": h ? "draw" : "text", className: `absolute z-40 pointer-events-auto flex flex-col gap-1.5 p-2 rounded-xl border shadow-xl backdrop-blur-sm max-w-[calc(100vw-2rem)] ${a ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-200 text-slate-700"}`, style: { left: E.left, top: E.top }, onPointerDown: (O) => {
    O.stopPropagation();
    const ut = O.target instanceof Element ? O.target : null;
    ut != null && ut.closest("input, select, textarea") || O.preventDefault();
  }, onClick: (O) => O.stopPropagation(), children: [
    d ? /* @__PURE__ */ H("div", { className: "flex items-center gap-1 px-1 text-[11px] font-semibold opacity-70", children: [
      /* @__PURE__ */ H("span", { className: "flex-1", children: [
        e.length,
        "개 선택됨"
      ] }),
      c && /* @__PURE__ */ I("button", { type: "button", title: "설정 닫기", "aria-label": "설정 닫기", onClick: c, className: `w-10 h-10 rounded-lg flex items-center justify-center ${u}`, children: "×" })
    ] }) : /* @__PURE__ */ H("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ I("div", { className: "flex flex-wrap items-center gap-1 pointer-events-auto flex-1", role: "tablist", "aria-label": "선택 개체 도구 그룹", children: D.map((O) => /* @__PURE__ */ I("button", { type: "button", role: "tab", "aria-selected": F === O, onClick: () => j(O), className: `h-7 px-2.5 rounded-lg text-[11px] font-semibold transition-colors ${F === O ? "bg-blue-600 text-white" : u}`, children: ot[O] }, O)) }),
      c && /* @__PURE__ */ I("button", { type: "button", title: "설정 닫기", "aria-label": "설정 닫기", onClick: c, className: `w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${u}`, children: "×" })
    ] }),
    /* @__PURE__ */ H("div", { className: "relative flex items-center gap-1.5 pointer-events-none", style: { display: d || F === "color" ? void 0 : "none" }, children: [
      /* @__PURE__ */ I("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: h ? "그리기" : "색상" }),
      /* @__PURE__ */ I("button", { type: "button", title: h ? "그리기 무지개 컬러휠" : "무지개 컬러휠", "aria-label": h ? "그리기 무지개 컬러휠" : "무지개 컬러휠", onClick: () => l((O) => !O), className: `pointer-events-auto w-8 h-8 rounded-lg border flex items-center justify-center transition-colors ${a ? "border-slate-700 hover:bg-slate-800" : "border-slate-200 hover:bg-slate-50"}`, children: /* @__PURE__ */ I("span", { className: "canvas-color-wheel-trigger", "aria-hidden": "true", children: /* @__PURE__ */ I("span", { className: "canvas-color-wheel-trigger-dot", style: { background: Y } }) }) }),
      p && /* @__PURE__ */ H("div", { "data-canvas-color-popover": !0, className: `pointer-events-auto absolute left-0 top-10 z-50 flex flex-col gap-2 p-2.5 rounded-xl border shadow-xl ${a ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`, children: [
        !h && /* @__PURE__ */ H("div", { className: "canvas-color-targets", role: "tablist", "aria-label": "세부 색상 대상", children: [
          qn(t) && /* @__PURE__ */ I("button", { type: "button", role: "tab", "aria-selected": M === "fill", onClick: () => S("fill"), className: M === "fill" ? "is-active" : "", children: "배경" }),
          ao(t) && /* @__PURE__ */ I("button", { type: "button", role: "tab", "aria-selected": M === "stroke", onClick: () => S("stroke"), className: M === "stroke" ? "is-active" : "", children: "선" }),
          /* @__PURE__ */ I("button", { type: "button", role: "tab", "aria-selected": M === "text", onClick: () => S("text"), className: M === "text" ? "is-active" : "", children: "글씨" })
        ] }),
        /* @__PURE__ */ I("div", { className: "canvas-color-presets", "aria-label": "기본 색상", children: Cn.map((O) => /* @__PURE__ */ I("button", { type: "button", title: vt[O].label, "aria-label": `색 ${vt[O].label}`, onClick: () => C(O), className: "canvas-color-preset", style: { background: vt[O].bg, borderColor: vt[O].border, outline: t.color === O && !t.fillColor && !t.strokeColor ? `2px solid ${tt.blue}` : void 0, outlineOffset: 1 } }, O)) }),
        /* @__PURE__ */ I(ni, { value: z, onChange: X }),
        /* @__PURE__ */ H("label", { className: "canvas-color-hex", children: [
          /* @__PURE__ */ I("span", { children: "#" }),
          /* @__PURE__ */ I(
            "input",
            {
              "data-canvas-control": "color-hex",
              type: "text",
              inputMode: "text",
              "aria-label": "HEX 색상",
              value: k.replace(/^#/, ""),
              onChange: (O) => {
                const ut = O.currentTarget.value.replace(/[^0-9a-f]/gi, "").slice(0, 6);
                b(`#${ut}`.toUpperCase()), ut.length === 6 && X(`#${ut}`);
              },
              onBlur: () => b(Ze(z).toUpperCase()),
              onPointerDown: (O) => O.stopPropagation(),
              className: "canvas-color-hex-input"
            }
          )
        ] })
      ] })
    ] }),
    !d && F !== "color" && !h && /* @__PURE__ */ H(Pt, { children: [
      F === "text" && /* @__PURE__ */ I(Ds, { s: t, isDarkMode: a, editing: s, installedFontFamilies: g, patchSelected: x, applyFormat: f, applyList: m, applyCustomFontFamily: y }),
      (F === "arrange" && t.type === "card" || F === "arrow" && t.type === "arrow") && /* @__PURE__ */ H("div", { className: `flex flex-wrap items-center gap-2 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
        t.type === "card" && /* @__PURE__ */ H(Pt, { children: [
          /* @__PURE__ */ I("div", { className: `w-px h-6 ${a ? "bg-slate-700" : "bg-slate-200"}` }),
          /* @__PURE__ */ I("input", { type: "text", title: "카드 Type", "aria-label": "카드 Type", value: t.category ?? "", placeholder: "TYPE", onPointerDown: (O) => O.stopPropagation(), onChange: (O) => x({ category: O.target.value.toUpperCase() }), className: `h-7 w-24 rounded text-[11px] px-1.5 border uppercase ${a ? "bg-slate-950 border-slate-700 text-slate-200" : "bg-white border-slate-200 text-slate-700"}` })
        ] }),
        t.type === "arrow" && /* @__PURE__ */ H("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ H("div", { className: "flex items-center gap-1", children: [
            V("경로"),
            Z("직선", (t.routing ?? "straight") === "straight", () => x({ routing: "straight", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직선"),
            Z("직각", t.routing === "orthogonal", () => x({ routing: "orthogonal", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직각: 자동으로 장애물 회피"),
            Z("곡선", (t.routing ?? "") === "curved", () => x({ routing: "curved", bend: t.bend || 60, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "곡선"),
            et && Z("자동", !1, () => x({ routing: "orthogonal", orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직각 경로를 자동으로 다시 계산")
          ] }),
          /* @__PURE__ */ H("div", { className: "flex items-center gap-1", children: [
            V("선"),
            Z("—", (t.strokeStyle ?? "solid") === "solid", () => x({ strokeStyle: "solid" }), "실선"),
            Z("- -", t.strokeStyle === "dashed", () => x({ strokeStyle: "dashed" }), "파선"),
            Z("···", t.strokeStyle === "dotted", () => x({ strokeStyle: "dotted" }), "점선")
          ] }),
          /* @__PURE__ */ H("div", { className: "flex items-center gap-1", children: [
            V("시작"),
            Z(T === "none" ? "○" : T === "dot" ? "●" : "◀", T !== "none", () => x({ arrowStart: T === "none" ? "arrow" : T === "arrow" ? "dot" : "none" }), "시작점 표식", `시작점 표식: ${T === "none" ? "없음" : T === "dot" ? "점" : "화살표"}`)
          ] }),
          /* @__PURE__ */ H("div", { className: "flex items-center gap-1", children: [
            V("끝"),
            Z(U === "none" ? "○" : U === "dot" ? "●" : "▶", U !== "none", () => x({ arrowEnd: U === "arrow" ? "dot" : U === "dot" ? "none" : "arrow" }), "끝점 표식", `끝점 표식: ${U === "none" ? "없음" : U === "dot" ? "점" : "화살표"}`)
          ] })
        ] })
      ] }),
      F === "diagram" && /* @__PURE__ */ I("div", { className: `pt-1.5 border-t text-[11px] opacity-70 ${a ? "border-slate-700" : "border-slate-100"}`, children: "Mermaid 소스는 오른쪽 Diagram 편집기에서 수정할 수 있습니다." })
    ] }),
    (d || F === "arrange") && /* @__PURE__ */ H("div", { className: "flex flex-wrap items-center gap-1 pointer-events-auto", children: [
      q(ha, "맨 앞으로", () => n.reorderSelected("front"), !0),
      q(Xo, "앞으로", () => n.reorderSelected("forward"), !0),
      q(Yo, "뒤로", () => n.reorderSelected("backward"), !0),
      q(fa, "맨 뒤로", () => n.reorderSelected("back"), !0)
    ] }),
    L && (d || F === "color" || F === "arrow") && /* @__PURE__ */ H("div", { className: `flex flex-wrap items-center gap-1 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
      V("굵기"),
      Ws.map((O) => /* @__PURE__ */ I(dt.Fragment, { children: Z(String(O), nt === O, () => x({ strokeWidth: O }), `굵기 ${O}`) }, O))
    ] }),
    /* @__PURE__ */ H("div", { className: `canvas-selection-actions flex flex-wrap items-center gap-1 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
      V("선택", "canvas-selection-label"),
      /* @__PURE__ */ H("div", { className: "canvas-selection-action-buttons flex flex-wrap items-center gap-1 pointer-events-auto", children: [
        q(Co, "그룹 (Ctrl+G)", n.group, d),
        q(ua, "그룹 해제 (Ctrl+Shift+G)", n.ungroup, $),
        q(da, "복사 (Ctrl+C)", n.copySelected, !0),
        q(xa, "붙여넣기 (Ctrl+V)", () => {
          n.pasteClipboard();
        }, !0),
        q(nr, "복제", n.duplicateSelected, !0),
        q(zo, "잠금/잠금 해제 (⇧⌘L)", n.toggleLocked, !0),
        q(ma, "왼쪽으로 15도 회전", () => n.rotateSelected(-oo), !0),
        q(pa, "오른쪽으로 15도 회전", () => n.rotateSelected(oo), !0),
        q(ga, "회전 초기화", () => n.rotateSelected(0), !0),
        q(Io, "삭제 (Delete)", n.deleteSelected, !0, !0)
      ] })
    ] })
  ] });
}
const As = [2, 4, 6, 8], Bs = ["small", "medium", "large"], so = { small: "작게", medium: "보통", large: "크게" }, xn = 28, Zt = 36, Hs = [
  { tool: "draw", label: "펜", Icon: va },
  { tool: "highlighter", label: "형광펜", Icon: ya },
  { tool: "eraser", label: "지우개", Icon: wa },
  { tool: "lasso", label: "올가미 선택", Icon: ba }
];
function Ks(t) {
  return t === "draw" || t === "highlighter" || t === "eraser" || t === "lasso";
}
function lr(t, e) {
  return { boxShadow: `0 0 0 2px ${e ? "#0f172a" : "#ffffff"}, 0 0 0 4px ${t}` };
}
function js({
  tool: t,
  activeColor: e,
  customColor: n,
  onSelectCustomColor: r,
  drawStrokeWidth: o,
  drawInkStyle: i,
  objectSnapEnabled: a,
  onSelectInkStyle: s,
  onSelectObjectSnap: p,
  isDarkMode: g,
  onSelectColor: l,
  onSelectStrokeWidth: w,
  onSelectTool: x,
  eraserSettings: f,
  onSelectEraserSettings: m
}) {
  const [y, c] = lt(null);
  if (!Ks(t)) return null;
  const u = t === "draw" || t === "highlighter", d = t === "eraser", $ = n ?? vt[e].border, h = t === "highlighter", v = u ? y : null, M = (N) => c((E) => E === N ? null : N), S = g ? "bg-slate-900/90 border-slate-700 text-slate-200 shadow-slate-950/40" : "bg-white/90 border-slate-200 text-slate-700 shadow-slate-300/40", k = g ? "hover:bg-slate-800 text-slate-300" : "hover:bg-slate-100 text-slate-700", b = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500", z = /* @__PURE__ */ I("span", { "aria-hidden": "true", style: { width: 1, height: 24, flex: "none", background: g ? "#334155" : "#e2e8f0" } }), Y = { background: "#2563eb", color: "#ffffff" }, X = (N, E, L, W) => /* @__PURE__ */ I(
    "button",
    {
      type: "button",
      "aria-label": N,
      "aria-pressed": E,
      title: W,
      onClick: L,
      className: `rounded-lg px-2 py-1 text-xs font-semibold ${b} ${k}`,
      style: { minHeight: Zt, whiteSpace: "nowrap", flex: "none", ...E ? Y : {} },
      children: N
    },
    N
  );
  return /* @__PURE__ */ H(
    "div",
    {
      "data-canvas-pen-palette": "true",
      "data-canvas-pen-current-color": $,
      className: "absolute top-4 z-40 pointer-events-auto",
      style: { left: "50%", transform: "translateX(-50%)", maxWidth: "calc(100% - 32px)" },
      onPointerDown: (N) => N.stopPropagation(),
      onClick: (N) => N.stopPropagation(),
      children: [
        /* @__PURE__ */ H(
          "div",
          {
            role: "toolbar",
            "aria-label": h ? "형광펜 설정" : d ? "지우개 설정" : t === "lasso" ? "올가미 선택" : "펜 설정",
            className: `border shadow-xl backdrop-blur-md ${S}`,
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
              x && /* @__PURE__ */ H(Pt, { children: [
                /* @__PURE__ */ I("div", { role: "radiogroup", "aria-label": "필기 도구", style: { display: "flex", alignItems: "center", gap: 2, flex: "none" }, children: Hs.map(({ tool: N, label: E, Icon: L }) => {
                  const W = t === N;
                  return /* @__PURE__ */ I(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": W,
                      "aria-label": E,
                      title: E,
                      "data-canvas-strip-tool": N,
                      onClick: () => x(N),
                      className: `rounded-lg flex items-center justify-center ${b} ${k}`,
                      style: { width: Zt, height: Zt, flex: "none", ...W ? Y : {} },
                      children: /* @__PURE__ */ I(L, { className: "w-4 h-4", "aria-hidden": "true" })
                    },
                    N
                  );
                }) }),
                z
              ] }),
              u && /* @__PURE__ */ H(Pt, { children: [
                /* @__PURE__ */ H("div", { role: "radiogroup", "aria-label": "펜 색상 선택", style: { display: "flex", alignItems: "center", gap: 6, padding: 4, flex: "none" }, children: [
                  Cn.map((N) => {
                    const E = vt[N], L = !n && e === N;
                    return /* @__PURE__ */ I(
                      "button",
                      {
                        type: "button",
                        role: "radio",
                        "aria-checked": L,
                        title: `${E.label} 선택`,
                        "aria-label": E.label,
                        onClick: () => l(N),
                        "data-canvas-pen-color": N,
                        "data-selected": L ? "true" : void 0,
                        className: `rounded-full ${b}`,
                        style: {
                          width: xn,
                          height: xn,
                          flex: "none",
                          backgroundColor: E.border,
                          border: `1px solid ${E.border}`,
                          ...L ? lr(E.border, g) : {}
                        }
                      },
                      N
                    );
                  }),
                  r && /* @__PURE__ */ I(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": !!n,
                      "aria-expanded": v === "wheel",
                      title: "직접 색상 고르기",
                      "aria-label": "직접 색상",
                      "data-canvas-pen-custom-color": "true",
                      "data-selected": n ? "true" : void 0,
                      onClick: () => M("wheel"),
                      className: `relative rounded-full ${b}`,
                      style: {
                        width: xn,
                        height: xn,
                        flex: "none",
                        background: "conic-gradient(#ef4444, #f59e0b, #eab308, #22c55e, #06b6d4, #3b82f6, #8b5cf6, #ec4899, #ef4444)",
                        ...n ? lr(n, g) : {}
                      },
                      children: n && /* @__PURE__ */ I("span", { className: "absolute rounded-full border-2 border-white", style: { inset: 5, background: n } })
                    }
                  )
                ] }),
                z,
                /* @__PURE__ */ I("div", { role: "group", "aria-label": "두께", style: { display: "flex", alignItems: "center", gap: 2, flex: "none" }, children: As.map((N) => {
                  const E = o === N;
                  return /* @__PURE__ */ I(
                    "button",
                    {
                      type: "button",
                      title: `두께 ${N}px`,
                      "aria-label": `두께 ${N}px`,
                      "aria-pressed": E,
                      onClick: () => w(N),
                      className: `rounded-lg flex items-center justify-center transition-colors ${b} ${E ? "bg-blue-600 text-white" : k}`,
                      style: { width: Zt, height: Zt },
                      children: /* @__PURE__ */ I(
                        "span",
                        {
                          className: "rounded-full bg-current",
                          style: { width: `${Math.max(3, N + 1)}px`, height: `${Math.max(3, N + 1)}px` }
                        }
                      )
                    },
                    N
                  );
                }) }),
                z,
                /* @__PURE__ */ I(
                  "button",
                  {
                    type: "button",
                    "aria-label": "펜 설정 더 보기",
                    "aria-expanded": v === "settings",
                    title: "보정 · 개체 정렬",
                    "data-canvas-pen-settings-toggle": "true",
                    onClick: () => M("settings"),
                    className: `rounded-lg flex items-center justify-center ${b} ${k}`,
                    style: { width: Zt, height: Zt, flex: "none", ...v === "settings" ? Y : {} },
                    children: /* @__PURE__ */ I(ka, { className: "w-4 h-4", "aria-hidden": "true" })
                  }
                )
              ] }),
              d && f && m && /* @__PURE__ */ H(Pt, { children: [
                /* @__PURE__ */ I("div", { role: "radiogroup", "aria-label": "지우개 크기", style: { display: "flex", alignItems: "center", gap: 2, flex: "none" }, children: Bs.map((N) => {
                  const E = f.size === N, L = Math.round(vr[N] * 0.8);
                  return /* @__PURE__ */ I(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": E,
                      "aria-label": `지우개 ${so[N]}`,
                      title: `지우개 ${so[N]}`,
                      onClick: () => m({ size: N }),
                      className: `rounded-lg flex items-center justify-center ${b} ${k}`,
                      style: { width: Zt, height: Zt, flex: "none", ...E ? Y : {} },
                      children: /* @__PURE__ */ I("span", { "aria-hidden": "true", style: { width: L, height: L, borderRadius: 999, border: "1.5px solid currentColor" } })
                    },
                    N
                  );
                }) }),
                z,
                X(
                  "손글씨만",
                  f.inkOnly,
                  () => m({ inkOnly: !f.inkOnly }),
                  "켜면 메모지·도형·이미지는 지우지 않고 손글씨만 지웁니다"
                ),
                X(
                  "획 전체",
                  f.wholeStroke,
                  () => m({ wholeStroke: !f.wholeStroke }),
                  "켜면 닿은 획을 통째로 지웁니다. 끄면 닿은 부분만 지웁니다"
                )
              ] }),
              t === "lasso" && /* @__PURE__ */ I("span", { className: "text-xs font-semibold", style: { whiteSpace: "nowrap", padding: "0 6px", flex: "none" }, children: "감싸서 선택" })
            ]
          }
        ),
        v && /* @__PURE__ */ H(
          "div",
          {
            "data-canvas-pen-color-wheel": v === "wheel" ? "true" : void 0,
            "data-canvas-pen-settings": v === "settings" ? "true" : void 0,
            className: `border shadow-xl backdrop-blur-md ${S}`,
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
              v === "wheel" && r && /* @__PURE__ */ I(ni, { value: $, onChange: r }),
              v === "settings" && /* @__PURE__ */ H(Pt, { children: [
                /* @__PURE__ */ H("div", { role: "group", "aria-label": "새 획 보정", style: { display: "flex", gap: 2 }, children: [
                  X("보정 끔", i === "raw", () => s("raw"), "새로 그리는 획에 적용 · Apple Pencil 필압 반영"),
                  X("보정 켬", i === "smoothed", () => s("smoothed"), "새로 그리는 획에 적용")
                ] }),
                /* @__PURE__ */ H(
                  "button",
                  {
                    type: "button",
                    "aria-label": "개체 정렬",
                    "aria-pressed": a,
                    title: "개체 이동 시 주변 개체에 자동 정렬",
                    className: `rounded-lg px-2 py-1 text-xs font-semibold ${b} ${k}`,
                    style: { minHeight: Zt, whiteSpace: "nowrap" },
                    onClick: () => p(!a),
                    children: [
                      "개체 정렬 ",
                      a ? "켬" : "끔"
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
const co = 12, be = 8;
function Us(t, e, n) {
  const r = (t.minX + t.maxX) / 2, o = t.minY - co - n.height, i = o >= be ? "above" : "below", a = i === "above" ? o : t.maxY + co, s = Math.max(be, e.width - n.width - be), p = Math.max(be, e.height - n.height - be);
  return {
    placement: i,
    left: Math.min(Math.max(be, r - n.width / 2), s),
    top: Math.min(Math.max(be, a), p)
  };
}
const Rs = [2, 4, 6, 8], Gs = {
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
function Vs(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function lo(t) {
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
      return Vs(t);
  }
}
function qs({
  selection: t,
  selectionActions: e,
  camera: n,
  canvasSize: r,
  isDarkMode: o,
  setActiveColor: i,
  patchSelected: a,
  onOpenInspector: s,
  onConvertInk: p,
  convertingInk: g
}) {
  const l = st(null), [w, x] = lt({ width: 320, height: 44 });
  ce(() => {
    const T = l.current;
    if (!T) return;
    const U = () => {
      const V = T.getBoundingClientRect(), q = Math.max(1, Math.ceil(V.width)), ot = Math.max(1, Math.ceil(V.height));
      x((ct) => ct.width === q && ct.height === ot ? ct : { width: q, height: ot });
    };
    if (U(), typeof ResizeObserver > "u") return;
    const Z = new ResizeObserver(U);
    return Z.observe(T), () => Z.disconnect();
  }, [t]);
  const f = t.every((T) => !!T.locked), m = t.every((T) => T.type === "draw"), y = t.length === 1 ? t[0] : null, c = t.length > 1, u = y !== null && Gs[y.type] === !0, d = t.every(lo), $ = t.reduce(
    (T, U) => {
      const Z = yt(U);
      return {
        minX: Math.min(T.minX, Z.minX),
        minY: Math.min(T.minY, Z.minY),
        maxX: Math.max(T.maxX, Z.maxX),
        maxY: Math.max(T.maxY, Z.maxY)
      };
    },
    yt(t[0])
  ), h = {
    minX: ($.minX - n.x) * n.z,
    minY: ($.minY - n.y) * n.z,
    maxX: ($.maxX - n.x) * n.z,
    maxY: ($.maxY - n.y) * n.z
  }, v = Us(h, r, w), [M, S] = lt(!1);
  ce(() => {
    S(!1);
  }, [t]);
  const k = o ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100", b = (T, U, Z, V = {}) => /* @__PURE__ */ I(
    "button",
    {
      type: "button",
      title: T,
      "aria-label": T,
      disabled: V.disabled,
      onClick: U,
      className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${V.active ? "bg-blue-600 text-white" : k}`,
      children: /* @__PURE__ */ I(Z, { className: "w-4 h-4" })
    },
    T
  ), z = (T, U, Z, V = !1, q = !1) => /* @__PURE__ */ I(
    "button",
    {
      type: "button",
      title: U,
      "aria-label": U,
      disabled: q,
      onClick: Z,
      className: `h-10 min-w-10 px-2 rounded-lg text-[11px] font-bold transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${V ? "bg-blue-600 text-white" : k}`,
      children: T
    },
    `${U}-${T}`
  ), Y = (T) => {
    i(T), a(m ? { color: T, strokeColor: void 0 } : { color: T, fillColor: void 0 }), S(!1);
  }, X = new Set(t.map((T) => (m ? T.strokeColor : T.fillColor) ? null : T.color ?? null)), C = X.size === 1 ? [...X][0] : null, N = m ? en(t[0]) : Fe(t[0]), E = y ? Ht(y) : 14, L = (y == null ? void 0 : y.type) === "arrow" ? y : null, W = L ? L.arrowStart ?? "none" : "none", nt = L ? L.arrowEnd ?? "arrow" : "arrow", D = (L == null ? void 0 : L.routing) ?? "straight", A = new Set(t.filter(lo).map((T) => T.strokeWidth)), F = A.size === 1 ? [...A][0] : void 0, j = /* @__PURE__ */ H("div", { className: "relative", children: [
    /* @__PURE__ */ I(
      "button",
      {
        type: "button",
        title: "색상",
        "aria-label": "색상",
        disabled: f,
        onClick: () => S((T) => !T),
        className: `w-10 h-10 rounded-lg flex items-center justify-center disabled:opacity-30 ${k}`,
        children: /* @__PURE__ */ I(
          "span",
          {
            "aria-hidden": "true",
            className: "block w-5 h-5 rounded-full border",
            style: {
              background: N,
              borderColor: o ? tt.slate600 : tt.slate300
            }
          }
        )
      }
    ),
    M && !f && /* @__PURE__ */ I(
      "div",
      {
        "data-canvas-color-popover": !0,
        className: `absolute left-0 z-50 p-2 rounded-xl border shadow-xl ${o ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`,
        style: { top: v.placement === "above" ? "100%" : void 0, bottom: v.placement === "below" ? "100%" : void 0 },
        children: /* @__PURE__ */ I("div", { className: "canvas-color-presets", "aria-label": "기본 색상", style: { width: 180 }, children: Cn.map((T) => {
          const U = C === T;
          return /* @__PURE__ */ I(
            "button",
            {
              type: "button",
              title: vt[T].label,
              "aria-label": `색 ${vt[T].label}`,
              "aria-pressed": U,
              onClick: () => Y(T),
              className: "canvas-color-preset",
              style: {
                background: vt[T].bg,
                borderColor: vt[T].border,
                ...U ? lr(vt[T].border, o) : {}
              }
            },
            T
          );
        }) })
      }
    )
  ] }), et = d && /* @__PURE__ */ I(Pt, { children: Rs.map((T) => z(
    String(T),
    `굵기 ${T}`,
    () => a({ strokeWidth: T }),
    F === T,
    f
  )) });
  return /* @__PURE__ */ I(
    "div",
    {
      ref: l,
      "data-canvas-floating-bar": !0,
      role: "toolbar",
      "aria-label": "선택 개체 도구",
      className: `absolute z-40 pointer-events-auto flex items-center gap-1 px-1 rounded-xl border shadow-xl backdrop-blur-sm ${o ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-200 text-slate-700"}`,
      style: { left: v.left, top: v.top },
      onPointerDown: (T) => {
        T.stopPropagation();
        const U = T.target instanceof Element ? T.target : null;
        U != null && U.closest("input, select, textarea") || T.preventDefault();
      },
      onClick: (T) => T.stopPropagation(),
      children: f ? /* @__PURE__ */ H(Pt, { children: [
        b("잠금 해제", e.toggleLocked, Lr),
        j,
        b("복제", () => {
        }, nr, { disabled: !0 }),
        b("자세한 설정", () => {
        }, Tr, { disabled: !0 })
      ] }) : /* @__PURE__ */ H(Pt, { children: [
        j,
        u && /* @__PURE__ */ H(Pt, { children: [
          z("−", "글씨 작게", () => a({ fontSize: Math.max(8, E - 2) })),
          /* @__PURE__ */ I("span", { className: "w-8 text-center text-xs font-semibold tabular-nums", children: E }),
          z("＋", "글씨 크게", () => a({ fontSize: Math.min(96, E + 2) })),
          [
            ["left", Mo, "왼쪽 정렬"],
            ["center", So, "가운데 정렬"],
            ["right", $o, "오른쪽 정렬"]
          ].map(([T, U, Z]) => /* @__PURE__ */ I(
            "button",
            {
              type: "button",
              title: Z,
              "aria-label": Z,
              onClick: () => a({ textAlign: T }),
              className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${Bt(y) === T ? "bg-blue-600 text-white" : k}`,
              children: /* @__PURE__ */ I(U, { className: "w-4 h-4" })
            },
            T
          ))
        ] }),
        L && /* @__PURE__ */ H(Pt, { children: [
          z("직선", "직선", () => a({ routing: "straight", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), D === "straight"),
          z("곡선", "곡선", () => a({ routing: "curved", bend: L.bend || 60, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), D === "curved"),
          z("꺾임", "꺾임", () => a({ routing: "orthogonal", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), D === "orthogonal"),
          z(
            W === "none" ? "○" : W === "dot" ? "●" : "◀",
            "시작점 표식",
            () => a({ arrowStart: W === "none" ? "arrow" : W === "arrow" ? "dot" : "none" }),
            W !== "none"
          ),
          z(
            nt === "none" ? "○" : nt === "dot" ? "●" : "▶",
            "끝점 표식",
            () => a({ arrowEnd: nt === "arrow" ? "dot" : nt === "dot" ? "none" : "arrow" }),
            nt !== "none"
          )
        ] }),
        et,
        p && t.length > 0 && t.every((T) => T.type === "draw") && b(g ? "글자로 변환 중…" : "글자로 변환", p, Ma, { disabled: g }),
        b(f ? "잠금 해제" : "잠금", e.toggleLocked, f ? Lr : zo),
        b("복제", e.duplicateSelected, nr),
        b("앞으로", () => e.reorderSelected("forward"), Xo),
        b("뒤로", () => e.reorderSelected("backward"), Yo),
        c && b("그룹", e.group, Co),
        /* @__PURE__ */ I(
          "button",
          {
            type: "button",
            title: "삭제",
            "aria-label": "삭제",
            "data-canvas-floating-delete": "true",
            onClick: e.deleteSelected,
            className: "w-10 h-10 rounded-lg flex items-center justify-center transition-colors text-rose-500 hover:bg-rose-500/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600",
            children: /* @__PURE__ */ I(Io, { className: "w-4 h-4" })
          }
        ),
        b("자세한 설정", s, Tr)
      ] })
    }
  );
}
function Zs({ isDarkMode: t, onExit: e }) {
  return /* @__PURE__ */ H(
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
        /* @__PURE__ */ I(Sa, { "aria-hidden": "true", className: "h-4 w-4" }),
        /* @__PURE__ */ I("span", { children: "펜 모드 종료" })
      ]
    }
  );
}
function Zn(t) {
  const e = t.closest("[data-canvas-board-id]");
  return (e == null ? void 0 : e.getAttribute("data-canvas-pen-mode")) === "true" || ["draw", "highlighter", "eraser"].includes((e == null ? void 0 : e.getAttribute("data-canvas-active-tool")) ?? "");
}
function Js({ category: t, onCommit: e }) {
  const [n, r] = lt(!1), o = st(null);
  return zt(() => {
    var i;
    n && ((i = o.current) == null || i.focus());
  }, [n]), /* @__PURE__ */ H(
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
        i.pointerType === "pen" || Zn(i.currentTarget) || i.stopPropagation();
      },
      onDoubleClick: (i) => i.stopPropagation(),
      onClick: (i) => {
        n || Zn(i.currentTarget) || r(!0);
      },
      onBlur: (i) => {
        if (!n) return;
        const a = (i.currentTarget.textContent || "").replace(/^\[\s*|\s*\]$/g, "").trim();
        e(a.toUpperCase() || "ENTITY"), r(!1);
      },
      onKeyDown: (i) => {
        !n && (i.key === "Enter" || i.key === " ") ? (i.preventDefault(), i.stopPropagation(), Zn(i.currentTarget) || r(!0)) : n && i.key === "Enter" && (i.preventDefault(), i.stopPropagation(), i.currentTarget.blur());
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
function Qs({
  camera: t,
  editingId: e,
  isDarkMode: n,
  editorRef: r,
  commitEditorHtml: o,
  onEditorKeyDown: i,
  setShapes: a,
  onDirty: s,
  renderDiagram: p
}) {
  const g = "canvas-rich-text w-full h-full outline-none whitespace-pre-wrap break-words overflow-hidden", l = (x, f) => /* @__PURE__ */ I(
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
      onDoubleClick: (m) => m.stopPropagation(),
      onKeyDown: i,
      className: `${g} ${x}`,
      style: f
    },
    "canvas-editor"
  );
  return { renderEditor: l, renderShapeBody: (x) => {
    const f = vt[x.color ?? "blue"], m = e === x.id, y = zn(x);
    if (x.type === "frame") {
      const M = x.strokeWidth ?? 2;
      return /* @__PURE__ */ I(
        "div",
        {
          "data-canvas-stroke-width": M,
          className: "w-full h-full rounded",
          style: { border: `${M / t.z}px solid ${n ? tt.slate600 : tt.slate400}` },
          children: /* @__PURE__ */ I(
            "div",
            {
              "data-canvas-frame-label": x.id,
              className: "absolute font-semibold",
              style: {
                top: -22 / t.z,
                left: 0,
                fontSize: 13 / t.z,
                color: n ? tt.slate400 : tt.muted
              },
              children: m ? l("", { fontSize: 13 / t.z }) : We(x) || "프레임"
            }
          )
        }
      );
    }
    if (x.type === "note") {
      const M = ei(x);
      return /* @__PURE__ */ I(
        "div",
        {
          className: "w-full h-full flex items-center p-3",
          style: {
            background: Fe(x),
            color: f.text,
            borderRadius: 2,
            boxShadow: `0 ${3 / t.z}px ${10 / t.z}px rgba(15,23,42,0.18)`
          },
          children: m ? l("font-medium", { color: ge(x), fontSize: M, fontFamily: Dt(x), textAlign: Bt(x) }) : y ? /* @__PURE__ */ I("div", { "data-canvas-text-view": !0, className: "canvas-rich-text w-full font-medium whitespace-pre-wrap break-words overflow-hidden", style: { maxHeight: "100%", color: ge(x), fontSize: M, fontFamily: Dt(x), textAlign: Bt(x) }, dangerouslySetInnerHTML: { __html: y } }, "canvas-view") : /* @__PURE__ */ I("div", { "data-canvas-text-view": !0, className: "canvas-rich-text w-full font-medium whitespace-pre-wrap break-words overflow-hidden", style: { color: ge(x), fontSize: M, fontFamily: Dt(x), textAlign: Bt(x) }, children: /* @__PURE__ */ I("span", { className: "opacity-40", children: "메모 입력..." }) }, "canvas-view")
        }
      );
    }
    if (x.type === "card") {
      const M = x.cardStyle === "glass";
      return yr(x) && p && !m ? /* @__PURE__ */ I("div", { className: "w-full h-full overflow-hidden rounded-2xl", "data-canvas-diagram": !0, children: p(x) }) : /* @__PURE__ */ H(
        "div",
        {
          className: "w-full h-full flex flex-col p-4 rounded-2xl text-white overflow-hidden",
          style: {
            background: M ? tt.glassFill : x.fillColor ?? tt.slateCard,
            backdropFilter: M ? "blur(12px)" : void 0,
            WebkitBackdropFilter: M ? "blur(12px)" : void 0,
            border: `1px solid ${M ? tt.glassBorder : tt.darkBorder}`,
            boxShadow: M ? tt.glassShadow : tt.cardShadow
          },
          children: [
            /* @__PURE__ */ I(
              Js,
              {
                category: x.category,
                onCommit: (S) => {
                  a((k) => k.map((b) => b.id === x.id ? { ...b, category: S } : b)), s();
                }
              }
            ),
            m ? l("flex-1 font-medium", { color: x.textColor ?? tt.white, fontSize: Ht(x), fontFamily: Dt(x), textAlign: Bt(x) }) : /* @__PURE__ */ I("div", { "data-canvas-text-view": !0, className: "canvas-rich-text flex-1 font-medium break-words overflow-hidden", style: { color: x.textColor ?? tt.white, fontSize: Ht(x), fontFamily: Dt(x), textAlign: Bt(x) }, dangerouslySetInnerHTML: { __html: y } }, "canvas-view"),
            /* @__PURE__ */ H("div", { className: "text-[11px] text-slate-300 border-t border-white/10 pt-2 mt-1", children: [
              "• Type: ",
              x.category || "Entity"
            ] })
          ]
        }
      );
    }
    if (x.type === "text") {
      const M = n ? "text-slate-100" : "text-slate-900", S = {
        className: `canvas-rich-text w-full h-full font-medium whitespace-pre-wrap break-words ${M}`,
        style: { color: x.textColor, fontSize: Ht(x), fontFamily: Dt(x), textAlign: Bt(x) }
      };
      return m ? l(`font-medium ${M}`, S.style) : y ? /* @__PURE__ */ I(
        "div",
        {
          "data-canvas-text-view": !0,
          ...S,
          dangerouslySetInnerHTML: { __html: y }
        },
        "canvas-view"
      ) : /* @__PURE__ */ I("div", { "data-canvas-text-view": !0, ...S, children: /* @__PURE__ */ I("span", { className: "opacity-40", children: "텍스트 입력..." }) }, "canvas-view");
    }
    if (x.type === "image") {
      const M = sr(x.src);
      return M ? /* @__PURE__ */ I(
        "img",
        {
          src: M,
          alt: x.fileName || "캔버스 이미지",
          className: "w-full h-full object-contain pointer-events-none rounded-lg",
          draggable: !1
        }
      ) : null;
    }
    const c = Fe(x), u = Ao(x), d = ge(x);
    if (x.type === "triangle" || x.type === "diamond" || x.type === "hexagon" || x.type === "star") {
      const M = x.strokeWidth ?? 2;
      return /* @__PURE__ */ H("div", { className: "relative w-full h-full", children: [
        /* @__PURE__ */ I("svg", { className: "absolute inset-0 w-full h-full pointer-events-none", viewBox: `0 0 ${x.w} ${x.h}`, preserveAspectRatio: "none", children: /* @__PURE__ */ I("polygon", { "data-canvas-stroke-width": M, points: Bo(x.type, x.w, x.h), fill: c, stroke: u, strokeWidth: M / t.z, strokeLinejoin: "round" }) }),
        /* @__PURE__ */ I("div", { className: "absolute inset-0 flex items-center justify-center p-3", style: { color: d }, children: m ? l("font-medium", { color: d, fontSize: Ht(x), fontFamily: Dt(x), textAlign: Bt(x) }) : /* @__PURE__ */ I("div", { "data-canvas-text-view": !0, className: "canvas-rich-text font-medium whitespace-pre-wrap break-words overflow-hidden", style: { fontSize: Ht(x), fontFamily: Dt(x), textAlign: Bt(x) }, dangerouslySetInnerHTML: { __html: y } }, "canvas-view") })
      ] });
    }
    const h = sr(x.src), v = x.type === "rect" || x.type === "ellipse" ? x.strokeWidth ?? 2 : 2;
    return /* @__PURE__ */ I(
      "div",
      {
        "data-canvas-stroke-width": v,
        className: `w-full h-full flex items-center justify-center p-3 ${x.type === "ellipse" ? "rounded-full" : "rounded-xl"}`,
        style: { background: c, border: `${v / t.z}px solid ${u}`, color: d },
        children: m ? l("font-medium", { color: d, fontSize: Ht(x), fontFamily: Dt(x), textAlign: Bt(x) }) : /* @__PURE__ */ H("div", { "data-canvas-text-view": !0, className: "canvas-rich-text font-medium whitespace-pre-wrap break-words overflow-hidden", style: { fontSize: Ht(x), fontFamily: Dt(x), textAlign: Bt(x) }, children: [
          /* @__PURE__ */ I("div", { dangerouslySetInnerHTML: { __html: y } }),
          h && /* @__PURE__ */ I(
            "a",
            {
              href: h,
              target: "_blank",
              rel: "noreferrer",
              onPointerDown: (M) => M.stopPropagation(),
              className: "block mt-1 text-[11px] underline opacity-70",
              children: "파일 열기"
            }
          )
        ] }, "canvas-view")
      }
    );
  } };
}
function tc({
  containerRef: t,
  shapesRef: e,
  shapes: n,
  camera: r,
  selected: o,
  editingId: i,
  boardIdentity: a
}) {
  const [s, p] = lt({ width: 0, height: 0 });
  zt(() => {
    const m = t.current;
    if (!m) return;
    let y = -1, c = -1;
    const u = ($ = m.clientWidth, h = m.clientHeight) => {
      $ === y && h === c || (y = $, c = h, p({ width: $, height: h }));
    };
    if (u(), typeof ResizeObserver < "u") {
      const $ = new ResizeObserver((h) => {
        var M;
        const v = (M = h[0]) == null ? void 0 : M.contentRect;
        u((v == null ? void 0 : v.width) ?? m.clientWidth, (v == null ? void 0 : v.height) ?? m.clientHeight);
      });
      return $.observe(m), () => $.disconnect();
    }
    const d = () => u();
    return window.addEventListener("resize", d), () => window.removeEventListener("resize", d);
  }, [a, t]);
  const g = ee(() => new Map(n.map((m) => [m.id, m])), [n]), l = n, w = ee(() => {
    if (!t.current || s.width <= 0 || s.height <= 0) return null;
    const m = 200 / r.z;
    return {
      minX: r.x - m,
      minY: r.y - m,
      maxX: r.x + s.width / r.z + m,
      maxY: r.y + s.height / r.z + m
    };
  }, [r, t, s]), x = St((m) => {
    if (!w) return !1;
    if (m.id === i || o.has(m.id)) return !0;
    if (m.type === "arrow") {
      const c = Gt(m, g, e.current), d = (c.routing === "orthogonal" ? c.pathPoints : null) ?? [c.start, c.end], $ = Math.min(...d.map((S) => S.x)), h = Math.max(...d.map((S) => S.x)), v = Math.min(...d.map((S) => S.y)), M = Math.max(...d.map((S) => S.y));
      return h >= w.minX && $ <= w.maxX && M >= w.minY && v <= w.maxY;
    }
    const y = yt(m);
    return y.maxX >= w.minX && y.minX <= w.maxX && y.maxY >= w.minY && y.minY <= w.maxY;
  }, [i, o, g, e, w]), f = ee(
    () => l.filter(x),
    [x, l]
  );
  return { shapeById: g, visiblePaintOrder: f };
}
function ec({
  editorRef: t,
  editingId: e,
  setShapes: n,
  setAnnouncement: r,
  onDirty: o,
  patchSelected: i
}) {
  const a = St(() => {
    const f = t.current;
    if (!f || !e) return;
    let m;
    try {
      m = $n(f.innerHTML);
    } catch {
      r("입력 내용이 너무 깊거나 깁니다. 일부 내용을 줄인 뒤 다시 시도해 주세요.");
      return;
    }
    const y = f.scrollHeight;
    n((c) => c.map((u) => {
      if (u.id !== e) return u;
      const d = yr(u) ? { ...u, text: We({ ...u, html: m, text: void 0 }), html: void 0 } : { ...u, html: m, text: void 0 };
      if (u.type === "text")
        return u.manualSize ? d : { ...d, ...Cs(f, u) };
      if (u.type === "arrow") return d;
      const $ = u.type === "note" ? 32 : u.type === "card" ? 96 : (
        // category header + type footer
        (u.type === "frame", 24)
      );
      if (u.type === "note" && ei(d) > ti) return d;
      const h = Math.max(u.h, y + $);
      return { ...d, h };
    })), o();
  }, [e, o]), s = (f) => {
    var m;
    (m = t.current) == null || m.focus(), document.execCommand("styleWithCSS", !1, "false"), document.execCommand(f), a();
  }, p = () => {
    var c;
    const f = (c = window.getSelection()) == null ? void 0 : c.anchorNode, m = f instanceof Element ? f : f == null ? void 0 : f.parentElement, y = m == null ? void 0 : m.closest("ul, ol");
    return y instanceof HTMLElement ? y : null;
  }, g = (f, m, y) => {
    const c = document.createElement(m);
    for (; f.firstChild; ) c.append(f.firstChild);
    return f.replaceWith(c), c;
  }, l = (f) => {
    const m = t.current;
    if (!m) return;
    m.focus();
    const y = p();
    if (f === "number")
      if ((y == null ? void 0 : y.tagName) === "OL")
        y.removeAttribute("data-list-style");
      else if ((y == null ? void 0 : y.tagName) === "UL")
        g(y, "ol");
      else {
        document.execCommand("insertOrderedList");
        const c = p();
        c == null || c.removeAttribute("data-list-style");
      }
    else if ((y == null ? void 0 : y.tagName) === "UL") {
      const c = y.dataset.listStyle;
      f === c ? document.execCommand("insertUnorderedList") : y.dataset.listStyle = f;
    } else {
      (y == null ? void 0 : y.tagName) === "OL" && document.execCommand("insertOrderedList"), document.execCommand("insertUnorderedList");
      const c = p();
      c && (c.dataset.listStyle = f);
    }
    a();
  };
  return { commitEditorHtml: a, applyFormat: s, applyList: l, onEditorKeyDown: (f) => {
    if (f.key === "Tab") {
      f.preventDefault(), document.execCommand(f.shiftKey ? "outdent" : "indent"), a();
      return;
    }
    if (f.key === " ") {
      const m = window.getSelection();
      if (m && m.isCollapsed && m.anchorNode) {
        const y = m.anchorNode, c = y.textContent || "", u = m.anchorOffset, d = c.slice(0, u).trim();
        if (!p()) {
          if (d === "-" || d === "–") {
            f.preventDefault(), y.textContent = c.slice(u), l("dash");
            return;
          }
          if (d === "*") {
            f.preventDefault(), y.textContent = c.slice(u), l("bullet");
            return;
          }
          if (d === "1.") {
            f.preventDefault(), y.textContent = c.slice(u), l("number");
            return;
          }
        }
      }
    }
  }, applyCustomFontFamily: (f) => {
    const m = Jo(f);
    if (!m) {
      i({
        fontFamily: "sans",
        customFontFamily: void 0
      });
      return;
    }
    i({
      fontFamily: "custom",
      customFontFamily: m
    });
  } };
}
const uo = "chois_canvas_ink_style", ho = "chois_canvas_object_snap", fo = "chois_canvas_show_grid", xo = "chois_canvas_show_minimap", oi = "chois_canvas_eraser";
function nc() {
  try {
    const t = Ve(oi);
    if (!t) return Ee;
    const e = JSON.parse(t);
    return {
      size: e.size === "small" || e.size === "large" || e.size === "medium" ? e.size : Ee.size,
      inkOnly: typeof e.inkOnly == "boolean" ? e.inkOnly : Ee.inkOnly,
      wholeStroke: typeof e.wholeStroke == "boolean" ? e.wholeStroke : Ee.wholeStroke
    };
  } catch {
    return Ee;
  }
}
function Ve(t) {
  try {
    return typeof window > "u" ? null : window.localStorage.getItem(t);
  } catch {
    return null;
  }
}
function Re(t, e) {
  try {
    typeof window < "u" && window.localStorage.setItem(t, e);
  } catch {
  }
}
function rc(t) {
  const [e, n] = lt(() => Ve(uo) === "smoothed" ? "smoothed" : "raw"), [r, o] = lt(() => Ve(ho) !== "false"), [i, a] = lt(() => Ve(fo) !== "false"), [s, p] = lt(() => Ve(xo) !== "false"), g = t.drawInkStyle ?? e, l = t.objectSnapEnabled ?? r, w = t.showGrid ?? i, x = t.showMinimap ?? s;
  zt(() => Re(uo, g), [g]), zt(() => Re(ho, String(l)), [l]), zt(() => Re(fo, String(w)), [w]), zt(() => Re(xo, String(x)), [x]);
  const [f, m] = lt(nc);
  return zt(() => Re(oi, JSON.stringify(f)), [f]), {
    drawInkStyle: g,
    objectSnapEnabled: l,
    showGrid: w,
    minimapEnabled: x,
    eraserSettings: f,
    selectInkStyle: (h) => {
      var v;
      t.drawInkStyle === void 0 && n(h), (v = t.onDrawInkStyleChange) == null || v.call(t, h);
    },
    selectObjectSnap: (h) => {
      var v;
      t.objectSnapEnabled === void 0 && o(h), (v = t.onObjectSnapEnabledChange) == null || v.call(t, h);
    },
    selectShowGrid: (h) => {
      var v;
      t.showGrid === void 0 && a(h), (v = t.onShowGridChange) == null || v.call(t, h);
    },
    selectMinimap: (h) => {
      var v;
      t.showMinimap === void 0 && p(h), (v = t.onShowMinimapChange) == null || v.call(t, h);
    },
    selectEraserSettings: (h) => m((v) => ({ ...v, ...h }))
  };
}
const ii = "chois_canvas_pen_memory", oc = [2, 4, 6, 8], ic = /^#[0-9a-f]{6}$/i, Jn = {
  pen: { color: "ink", strokeWidth: 4 },
  highlighter: { color: "yellow", strokeWidth: 4 }
};
function mo(t, e) {
  if (typeof t != "object" || t === null) return e;
  const n = t, r = typeof n.color == "string" && Cn.includes(n.color) ? n.color : e.color, o = oc.includes(n.strokeWidth) ? n.strokeWidth : e.strokeWidth, i = typeof n.customColor == "string" && ic.test(n.customColor) ? n.customColor : void 0;
  return i ? { color: r, customColor: i, strokeWidth: o } : { color: r, strokeWidth: o };
}
function ac(t) {
  const e = t ? {
    pen: { ...Jn.pen, strokeWidth: t },
    highlighter: { ...Jn.highlighter, strokeWidth: t }
  } : Jn;
  try {
    if (typeof window > "u") return e;
    const n = window.localStorage.getItem(ii);
    if (!n) return e;
    const r = JSON.parse(n);
    return { pen: mo(r.pen, e.pen), highlighter: mo(r.highlighter, e.highlighter) };
  } catch {
    return e;
  }
}
function sc(t) {
  try {
    typeof window < "u" && window.localStorage.setItem(ii, JSON.stringify(t));
  } catch {
  }
}
function cc({
  boardIdentity: t,
  tool: e,
  activeColor: n,
  defaultActiveColor: r,
  onActiveColorChange: o,
  controlledShapes: i,
  onShapesChange: a,
  onDirty: s,
  defaultDrawStrokeWidth: p
}) {
  const g = st(null), l = st(null), [w, x] = lt([]), f = i !== void 0 && a !== void 0, m = st(/* @__PURE__ */ new WeakMap()), y = ee(() => {
    const B = m.current;
    return (f ? i ?? [] : w).map((Q) => {
      let rt = B.get(Q);
      return rt === void 0 && (rt = tn(Q), B.set(Q, rt)), rt;
    }).filter((Q) => Q !== null);
  }, [f, i, w]), c = st(a);
  c.current = a;
  const u = St((B) => {
    const Q = c.current;
    if (!Q) {
      x(B);
      return;
    }
    Q(typeof B == "function" ? B : () => B);
  }, []), [d, $] = lt({ x: -400, y: -300, z: 1 }), [h, v] = lt(/* @__PURE__ */ new Set()), [M, S] = lt(null), [k, b] = lt({ kind: "none" }), [z, Y] = lt(!1), [X, C] = lt([]), [N, E] = lt(""), [L, W] = lt(!1), [nt, D] = lt(null), [A, F] = lt(!1), [j, et] = lt(n ?? r ?? "blue"), T = n ?? j, U = st(o);
  U.current = o;
  const Z = St((B) => {
    et((Q) => {
      var ht;
      const rt = typeof B == "function" ? B(Q) : B;
      return (ht = U.current) == null || ht.call(U, rt), rt;
    });
  }, []), [V, q] = lt(gn), ot = st(T);
  ot.current = T;
  const ct = st([]), O = st([]), ut = st(null), P = st(/* @__PURE__ */ new Map()), K = st(null), G = st(null), ft = st([]), $t = st(/* @__PURE__ */ new Set()), mt = st(y), at = st(d), pt = st(e), J = st(h), Wt = st(M), Xt = st(!1);
  mt.current = y, at.current = d, pt.current = e, J.current = h, Wt.current = M;
  const ze = St((B) => {
    var Q;
    Xt.current = B, B && typeof window < "u" && ((Q = window.getSelection()) == null || Q.removeAllRanges()), F(B);
  }, []), [It] = lt(() => ac(p)), [le, Ie] = lt(It.pen.color), [re, kt] = lt(It.highlighter.color), Yt = e === "highlighter" ? re : le, Tt = st(Yt);
  Tt.current = Yt;
  const [Et, oe] = lt(It.pen.customColor), [Ot, Xe] = lt(It.highlighter.customColor), [Mt, Vt] = lt(It.pen.strokeWidth), [At, Rt] = lt(It.highlighter.strokeWidth), Oe = e === "highlighter" ? At : Mt, Nn = St((B) => {
    pt.current === "highlighter" ? Rt(B) : Vt(B);
  }, []);
  zt(() => {
    sc({
      pen: { color: le, ...Et ? { customColor: Et } : {}, strokeWidth: Mt },
      highlighter: {
        color: re,
        ...Ot ? { customColor: Ot } : {},
        strokeWidth: At
      }
    });
  }, [le, Et, Mt, re, Ot, At]);
  const ue = e === "highlighter" ? Ot : Et, nn = st(ue);
  nn.current = ue;
  const Pn = St((B) => {
    pt.current === "highlighter" ? (kt(B), Xe(void 0)) : (Ie(B), oe(void 0));
  }, []), de = St((B) => {
    pt.current === "highlighter" ? Xe(B) : oe(B);
  }, []), Lt = st({ kind: "none" }), Ye = St((B) => {
    Lt.current = B, b(B);
  }, []), _e = St((B) => {
    J.current = B, v(B);
  }, []);
  ce(() => {
    var Q;
    const B = /* @__PURE__ */ new Set();
    J.current = B, Wt.current = null, P.current.clear(), ct.current = [], O.current = [], ut.current = null, G.current = null, ft.current = [], $t.current.clear(), Xt.current = !1, Ye({ kind: "none" }), v(B), S(null), Y(!1), C([]), D(null), F(!1), E(""), (Q = g.current) == null || Q.focus();
  }, [Ye, t]), zt(() => {
    let B = !1;
    const Q = () => {
      const ht = ys();
      B || q(ht);
    };
    if (Q(), typeof document > "u" || !("fonts" in document)) return;
    const rt = () => Q();
    return document.fonts.addEventListener("loadingdone", rt), () => {
      B = !0, document.fonts.removeEventListener("loadingdone", rt);
    };
  }, [t]);
  const rn = (M ? y.find((B) => B.id === M) : void 0) !== void 0;
  ce(() => {
    if (!M || !rn) return;
    const B = () => {
      const rt = l.current, ht = mt.current.find((Be) => Be.id === M);
      if (!rt || !ht || (rt.dataset.seeded !== M && (rt.innerHTML = zn(ht), rt.dataset.seeded = M), document.activeElement === rt)) return;
      rt.focus();
      const qt = document.createRange();
      qt.selectNodeContents(rt), qt.collapse(!1);
      const ae = window.getSelection();
      ae == null || ae.removeAllRanges(), ae == null || ae.addRange(qt);
    };
    B();
    const Q = requestAnimationFrame(B);
    return () => cancelAnimationFrame(Q);
  }, [M, rn]);
  const Ne = St((B) => {
    u((Q) => {
      const rt = typeof B == "function" ? B(Q) : B;
      return ct.current.push(Q), ct.current.length > 100 && ct.current.shift(), O.current = [], rt;
    }), s();
  }, [s]), on = St((B) => {
    if (B.length === 0) return;
    let Q = mt.current;
    for (const rt of B)
      ct.current.push(Q), Q = [...Q, rt];
    ct.current.length > 100 && ct.current.splice(0, ct.current.length - 100), O.current = [], u((rt) => [...rt, ...B]), s();
  }, [s, u]), En = St((B) => {
    const Q = new Set(mt.current.filter((rt) => !rt.locked && B.has(rt.id)).map((rt) => rt.id));
    return Q.size === 0 ? !1 : (Ne((rt) => rt.filter((ht) => Q.has(ht.id) || ht.parentId && Q.has(ht.parentId) ? !1 : ht.type !== "arrow" ? !0 : !(ht.fromId && Q.has(ht.fromId)) && !(ht.toId && Q.has(ht.toId)))), _e(/* @__PURE__ */ new Set()), E(`${Q.size}개 삭제됨`), !0);
  }, [Ne, _e]), an = St(() => {
    ut.current = mt.current;
  }, []), gt = St(() => {
    const B = ut.current;
    ut.current = null, !(!B || B === mt.current) && (ct.current.push(B), ct.current.length > 100 && ct.current.shift(), O.current = [], s());
  }, [s]), he = St(() => {
    const B = ut.current;
    ut.current = null, !(!B || B === mt.current) && (mt.current = B, u(B));
  }, [u]), we = St((B, Q) => {
    var qt;
    const rt = (qt = g.current) == null ? void 0 : qt.getBoundingClientRect(), ht = at.current;
    return rt ? { x: (B - rt.left) / ht.z + ht.x, y: (Q - rt.top) / ht.z + ht.y } : { x: 0, y: 0 };
  }, []), ie = St(() => {
    var rt;
    const B = (rt = g.current) == null ? void 0 : rt.getBoundingClientRect(), Q = at.current;
    return B ? { x: Q.x + B.width / 2 / Q.z, y: Q.y + B.height / 2 / Q.z } : { x: 0, y: 0 };
  }, []), Ae = St((B) => {
    const Q = new Set(mt.current.filter((ht) => B.has(ht.id) && ht.groupId).map((ht) => ht.groupId));
    if (Q.size === 0) return B;
    const rt = new Set(B);
    for (const ht of mt.current) ht.groupId && Q.has(ht.groupId) && rt.add(ht.id);
    return rt;
  }, []);
  return {
    containerRef: g,
    editorRef: l,
    localShapes: w,
    setLocalShapes: x,
    controlled: f,
    shapes: y,
    setShapes: u,
    camera: d,
    setCamera: $,
    cameraRef: at,
    selected: h,
    setSelected: v,
    selectedRef: J,
    editingId: M,
    setEditingId: S,
    editingIdRef: Wt,
    interaction: k,
    interactionRef: Lt,
    applyInteraction: Ye,
    isSpaceDown: z,
    setIsSpaceDown: Y,
    guides: X,
    setGuides: C,
    announcement: N,
    setAnnouncement: E,
    showInspectorPalette: L,
    setShowInspectorPalette: W,
    eraserPos: nt,
    setEraserPos: D,
    isPenMode: A,
    setIsPenMode: ze,
    penModeRef: Xt,
    activeColor: T,
    setActiveColor: Z,
    activeColorRef: ot,
    drawColor: Yt,
    setDrawColor: Pn,
    drawColorRef: Tt,
    drawCustomColor: ue,
    setDrawCustomColor: de,
    drawCustomColorRef: nn,
    drawStrokeWidth: Oe,
    setDrawStrokeWidth: Nn,
    installedFontFamilies: V,
    pointers: P,
    past: ct,
    future: O,
    selectNow: _e,
    commit: Ne,
    deleteSelection: En,
    beginHistory: an,
    endHistory: gt,
    cancelHistory: he,
    toPage: we,
    viewportCentre: ie,
    expandToGroups: Ae,
    toolRef: pt,
    shapesRef: mt,
    liveStrokeCanvasRef: K,
    activeDrawRef: G,
    pendingDrawsRef: ft,
    queuedDrawIdsRef: $t,
    commitDrawBatch: on
  };
}
function lc({
  containerRef: t,
  camera: e,
  interactionRef: n,
  toolRef: r,
  pointers: o,
  shapesRef: i,
  setCamera: a,
  minZoom: s,
  maxZoom: p,
  shapes: g,
  selected: l,
  editingId: w,
  textualTypes: x,
  onZoomChange: f,
  onSelectionChange: m,
  onLocalCursor: y,
  toPage: c
}) {
  zt(() => {
    f == null || f(e.z);
  }, [e.z, f]), zt(() => {
    const b = t.current;
    if (!b) return;
    const z = (Y) => {
      if (Y.preventDefault(), Y.ctrlKey || Y.metaKey) {
        const X = b.getBoundingClientRect();
        a((C) => {
          const N = Math.min(p, Math.max(s, C.z * Math.exp(-Y.deltaY * 0.01))), E = Y.clientX - X.left, L = Y.clientY - X.top;
          return { x: C.x + E / C.z - E / N, y: C.y + L / C.z - L / N, z: N };
        });
      } else
        a((X) => ({ ...X, x: X.x + Y.deltaX / X.z, y: X.y + Y.deltaY / X.z }));
    };
    return b.addEventListener("wheel", z, { passive: !1 }), () => b.removeEventListener("wheel", z);
  }, [t, p, s, a]);
  const u = ee(() => {
    const b = g.filter((z) => l.has(z.id));
    return {
      count: b.length,
      canGroup: b.length > 1,
      canUngroup: b.some((z) => !!z.groupId),
      isTextual: b.length === 1 && x.includes(b[0].type),
      selectedIds: b.map((z) => z.id)
    };
  }, [l, g, x]);
  zt(() => {
    m == null || m(u);
  }, [m, u]);
  const d = ee(() => {
    if (w) {
      const z = g.find((Y) => Y.id === w);
      return z && z.type !== "image" && z.type !== "draw" ? [z] : [];
    }
    const b = g.filter((z) => l.has(z.id));
    return b.length === 1, b;
  }, [w, l, g]), $ = ee(() => d.length === 0 ? null : d[0] ?? null, [d]), h = st(0), [v, M] = lt(null);
  return { selectionInfo: u, inspectorSelection: d, inspectorShape: $, hoveredShapeId: v, onContainerPointerMove: (b) => {
    if (r.current === "select" && n.current.kind === "none" && o.current.size === 0 && b.pointerType !== "touch") {
      const z = c(b.clientX, b.clientY), Y = i.current, X = new Map(Y.map((E) => [E.id, E])), C = [...Y].reverse().find((E) => bn.includes(E.type) && Te(E, z.x, z.y, e.z, X, Y)), N = (C == null ? void 0 : C.id) ?? null;
      N !== v && M(N);
    } else v !== null && M(null);
    if (y) {
      const z = performance.now();
      if (z - h.current < 60) return;
      h.current = z, y(c(b.clientX, b.clientY));
    }
  }, onContainerPointerLeave: () => {
    v !== null && M(null), y == null || y(null);
  } };
}
function kn(t, e) {
  const n = new Set(e);
  for (const r of t) r.parentId && e.has(r.parentId) && n.add(r.id);
  return n;
}
const Yn = (t) => ({ x: t.x + t.w / 2, y: t.y + t.h / 2 });
function uc(t) {
  const e = [t.x, t.x + t.w], n = [t.y, t.y + t.h], r = t.rotation ?? 0;
  if (!r) return { minX: Math.min(...e), minY: Math.min(...n), maxX: Math.max(...e), maxY: Math.max(...n) };
  const o = Yn(t), i = Math.cos(r), a = Math.sin(r), s = [[e[0], n[0]], [e[1], n[0]], [e[1], n[1]], [e[0], n[1]]].map(([p, g]) => Le({ x: p, y: g }, o, i, a));
  return {
    minX: Math.min(...s.map((p) => p.x)),
    minY: Math.min(...s.map((p) => p.y)),
    maxX: Math.max(...s.map((p) => p.x)),
    maxY: Math.max(...s.map((p) => p.y))
  };
}
const Le = (t, e, n, r) => {
  const o = t.x - e.x, i = t.y - e.y;
  return { x: e.x + o * n - i * r, y: e.y + o * r + i * n };
}, ur = (t) => t.type === "draw" || t.type === "arrow";
function ai(t, e) {
  const n = t.filter((o) => e.has(o.id));
  if (n.length === 0) return null;
  if (n.length === 1 && !ur(n[0])) return Yn(n[0]);
  const r = n.map(uc).reduce((o, i) => ({
    minX: Math.min(o.minX, i.minX),
    minY: Math.min(o.minY, i.minY),
    maxX: Math.max(o.maxX, i.maxX),
    maxY: Math.max(o.maxY, i.maxY)
  }));
  return { x: (r.minX + r.maxX) / 2, y: (r.minY + r.maxY) / 2 };
}
function dr(t, e, n, r) {
  const o = kn(t, e), i = Math.cos(n), a = Math.sin(n);
  return t.map((s) => {
    var l;
    if (!o.has(s.id) || s.locked || n === 0) return s;
    if (s.type === "draw" && s.points) {
      const w = s.points.map(([c, u]) => {
        const d = Le({ x: c, y: u }, r, i, a);
        return [d.x, d.y];
      }), x = w.map((c) => c[0]), f = w.map((c) => c[1]), m = Math.min(...x), y = Math.min(...f);
      return { ...s, points: w, x: m, y, w: Math.max(...x) - m, h: Math.max(...f) - y };
    }
    if (s.type === "arrow") {
      if (s.fromId || s.toId) return s;
      const w = Le({ x: s.x, y: s.y }, r, i, a), x = Le({ x: s.x + s.w, y: s.y + s.h }, r, i, a);
      return {
        ...s,
        x: w.x,
        y: w.y,
        w: x.x - w.x,
        h: x.y - w.y,
        orthogonalWaypoints: (l = s.orthogonalWaypoints) == null ? void 0 : l.map((f) => Le(f, r, i, a))
      };
    }
    const p = Yn(s), g = Le(p, r, i, a);
    return {
      ...s,
      x: s.x + g.x - p.x,
      y: s.y + g.y - p.y,
      rotation: (s.rotation ?? 0) + n
    };
  });
}
function dc(t, e, n) {
  if (n === 0) {
    let o = t;
    for (const i of t)
      !e.has(i.id) || i.locked || ur(i) || !i.rotation || (o = dr(o, /* @__PURE__ */ new Set([i.id]), -i.rotation, Yn(i)));
    return o.map((i) => e.has(i.id) && !ur(i) && i.rotation !== void 0 && Math.abs(i.rotation) < 1e-9 ? { ...i, rotation: void 0 } : i);
  }
  const r = ai(t, e);
  return r ? dr(t, e, n, r) : t;
}
function hc(t, e, n) {
  const r = kn(t, e), o = [...t];
  switch (n) {
    case "front":
      return [...t.filter((i) => !r.has(i.id)), ...t.filter((i) => r.has(i.id))];
    case "back":
      return [...t.filter((i) => r.has(i.id)), ...t.filter((i) => !r.has(i.id))];
    case "forward":
      for (let i = o.length - 2; i >= 0; i--) {
        const a = o[i], s = o[i + 1];
        a && s && r.has(a.id) && !r.has(s.id) && (o[i] = s, o[i + 1] = a);
      }
      return o;
    case "backward":
      for (let i = 1; i < o.length; i++) {
        const a = o[i], s = o[i - 1];
        a && s && r.has(a.id) && !r.has(s.id) && (o[i] = s, o[i - 1] = a);
      }
      return o;
    default: {
      const i = n;
      throw new Error(String(i));
    }
  }
}
const fc = 2048, xc = 480;
function mc(t, e) {
  const n = Math.min(1, xc / Math.max(t, e, 1));
  return { w: Math.max(1, Math.round(t * n)), h: Math.max(1, Math.round(e * n)) };
}
function pc(t) {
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
async function gc() {
  if (typeof navigator > "u" || !navigator.clipboard) return null;
  const t = navigator.clipboard;
  if (typeof t.read == "function")
    try {
      const e = await t.read(), n = [];
      let r = null;
      for (const o of e) {
        const i = o.types.find((a) => a.startsWith("image/"));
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
async function vc(t) {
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
async function yc(t, e = "붙여넣은 이미지") {
  const n = await vc(t);
  try {
    const r = Math.min(1, fc / Math.max(n.width, n.height, 1)), o = Math.max(1, Math.round(n.width * r)), i = Math.max(1, Math.round(n.height * r)), a = document.createElement("canvas");
    a.width = o, a.height = i;
    const s = a.getContext("2d");
    if (!s) throw new Error("이미지를 그릴 수 없습니다.");
    return s.drawImage(n.source, 0, 0, o, i), { src: t.type === "image/png" ? a.toDataURL("image/png") : a.toDataURL("image/jpeg", 0.9), fileName: e, ...mc(n.width, n.height) };
  } finally {
    n.close();
  }
}
const jt = 24, si = "choi01-canvas-selection";
function po(t) {
  var e;
  return {
    ...t,
    points: (e = t.points) == null ? void 0 : e.map(([n, r]) => [n, r]),
    orthogonalWaypoints: t.type === "arrow" && t.orthogonalWaypoints ? t.orthogonalWaypoints.map((n) => ({ ...n })) : void 0
  };
}
function wc(t) {
  try {
    const e = JSON.parse(t);
    return !e || typeof e != "object" || !("marker" in e) || e.marker !== si || !("shapes" in e) || !Array.isArray(e.shapes) ? null : e.shapes.map((n) => ko(n));
  } catch {
    return null;
  }
}
function bc({
  containerRef: t,
  shapesRef: e,
  clipboardRef: n,
  selectedRef: r,
  commit: o,
  deleteSelection: i,
  selectNow: a,
  setAnnouncement: s,
  createId: p,
  viewportCentre: g
}) {
  return ee(() => {
    const l = () => (g == null ? void 0 : g()) ?? { x: 0, y: 0 }, w = (c, u) => {
      o((d) => [...d, ...c]), e.current = [...e.current, ...c], a(new Set(c.map((d) => d.id))), s(u);
    }, x = async (c) => {
      const u = await Promise.all(c.map((v) => yc(v).catch(() => null))), d = l();
      let $ = d.y;
      const h = [];
      for (const v of u) {
        if (!v) continue;
        const M = tn({ id: p(), type: "image", ...v, x: d.x - v.w / 2, y: $ - (h.length === 0 ? v.h / 2 : 0) });
        M && (h.push(M), $ = M.y + v.h + 32);
      }
      return h.length === 0 ? (s("이미지를 붙여넣지 못했습니다"), !1) : (w(h, String(h.length) + "개 이미지 붙여넣음"), !0);
    }, f = (c) => {
      const u = c.replace(/\r\n?/g, `
`).split(`
`), d = Math.max(...u.map((S) => S.length)), $ = Math.min(480, Math.max(120, d * 9 + 24)), h = Math.max(44, u.length * 24 + 20), v = l(), M = tn({ id: p(), type: "text", x: v.x - $ / 2, y: v.y - h / 2, w: $, h, text: c });
      return M ? (w([M], "텍스트 붙여넣음"), !0) : !1;
    }, m = (c) => {
      const u = new Map(c.map((h) => [h.id, p()])), d = /* @__PURE__ */ new Map(), $ = c.map((h) => {
        var M;
        let v = h.groupId;
        return v && (d.has(v) || d.set(v, p("g")), v = d.get(v)), {
          ...po(h),
          id: u.get(h.id) ?? p(),
          parentId: h.parentId ? u.get(h.parentId) ?? h.parentId : void 0,
          fromId: h.fromId ? u.get(h.fromId) ?? h.fromId : void 0,
          toId: h.toId ? u.get(h.toId) ?? h.toId : void 0,
          x: h.x + jt,
          y: h.y + jt,
          groupId: v,
          locked: void 0,
          points: (M = h.points) == null ? void 0 : M.map(([S, k]) => [S + jt, k + jt]),
          orthogonalWaypoints: h.type === "arrow" && h.orthogonalWaypoints ? h.orthogonalWaypoints.map((S) => ({ x: S.x + jt, y: S.y + jt })) : void 0
        };
      });
      o((h) => [...h, ...$]), a(new Set($.map((h) => h.id))), s(String($.length) + "개 붙여넣음");
    }, y = async (c) => {
      if (c.images.length > 0) return x(c.images);
      const u = c.text ? wc(c.text) : null;
      if (u && u.length > 0)
        return m(u), !0;
      if (c.text && c.text.trim()) return f(c.text);
      const d = n.current;
      return d && d.length > 0 ? (m(d), !0) : !1;
    };
    return {
      pasteContent: y,
      pasteClipboard: async () => {
        const c = await gc();
        if (c && await y(c)) return;
        const u = n.current;
        if (u && u.length > 0) {
          m(u);
          return;
        }
        s("붙여넣을 내용이 없습니다");
      },
      copySelected: () => {
        var d;
        const c = kn(e.current, r.current), u = e.current.filter(($) => c.has($.id)).map(po);
        u.length !== 0 && (n.current = u, typeof navigator < "u" && ((d = navigator.clipboard) != null && d.writeText) && navigator.clipboard.writeText(JSON.stringify({ marker: si, shapes: u })).catch(() => {
        }), s(String(u.length) + "개 복사됨"));
      },
      rotateSelected: (c) => {
        const u = r.current;
        u.size !== 0 && (o((d) => dc(d, u, c)), s(c === 0 ? "회전 초기화됨" : "회전됨"));
      },
      reorderSelected: (c) => {
        const u = r.current;
        u.size !== 0 && (o((d) => hc(d, u, c)), s("레이어 순서 변경됨"));
      },
      deleteSelected: () => {
        i(r.current);
      },
      toggleLocked: () => {
        const c = r.current;
        if (c.size === 0) return;
        const u = e.current.filter((d) => c.has(d.id)).every((d) => d.locked);
        o((d) => d.map(($) => c.has($.id) ? { ...$, locked: !u || void 0 } : $)), s(u ? "잠금 해제됨" : "잠김");
      },
      duplicateSelected: () => {
        var h;
        const c = kn(e.current, r.current);
        if (c.size === 0) return;
        const u = [], d = /* @__PURE__ */ new Map(), $ = new Map(e.current.filter((v) => c.has(v.id)).map((v) => [v.id, p()]));
        for (const v of e.current) {
          if (!c.has(v.id)) continue;
          let M = v.groupId;
          M && (d.has(M) || d.set(M, p("g")), M = d.get(M)), u.push({
            ...v,
            id: $.get(v.id) ?? p(),
            parentId: v.parentId ? $.get(v.parentId) ?? v.parentId : void 0,
            fromId: v.fromId ? $.get(v.fromId) ?? v.fromId : void 0,
            locked: void 0,
            toId: v.toId ? $.get(v.toId) ?? v.toId : void 0,
            x: v.x + jt,
            y: v.y + jt,
            groupId: M,
            points: (h = v.points) == null ? void 0 : h.map(([S, k]) => [S + jt, k + jt]),
            orthogonalWaypoints: v.type === "arrow" && v.orthogonalWaypoints ? v.orthogonalWaypoints.map((S) => ({ x: S.x + jt, y: S.y + jt })) : void 0
          });
        }
        o((v) => [...v, ...u]), a(new Set(u.map((v) => v.id))), s(`${u.length}개 복제됨`);
      },
      group: () => {
        var d;
        const c = r.current;
        if (c.size < 2) return;
        const u = p("g");
        o(($) => $.map((h) => c.has(h.id) ? { ...h, groupId: u } : h)), s(`${c.size}개 그룹화됨`), (d = t.current) == null || d.focus();
      },
      ungroup: () => {
        var u;
        const c = r.current;
        c.size !== 0 && (o((d) => d.map(($) => c.has($.id) ? { ...$, groupId: void 0 } : $)), s("그룹 해제됨"), (u = t.current) == null || u.focus());
      }
    };
  }, [n, o, t, p, i, a, r, s, e, g]);
}
function mn(t) {
  if (t.length === 0) return null;
  let e = 1 / 0, n = 1 / 0, r = -1 / 0, o = -1 / 0;
  for (const i of t) {
    const a = yt(i);
    e = Math.min(e, a.minX), n = Math.min(n, a.minY), r = Math.max(r, a.maxX), o = Math.max(o, a.maxY);
  }
  return { minX: e, minY: n, maxX: r, maxY: o };
}
function qe(t, e, n, r, o) {
  const a = Math.min(o, Math.max(
    r,
    Math.min(e / (t.maxX - t.minX + 160), n / (t.maxY - t.minY + 160))
  ));
  return {
    x: (t.minX + t.maxX) / 2 - e / 2 / a,
    y: (t.minY + t.maxY) / 2 - n / 2 / a,
    z: a
  };
}
function Qn(t, e, n, r) {
  return { x: t.x - e / 2 / r, y: t.y - n / 2 / r, z: r };
}
function kc(t, e, n, r) {
  return t.minX >= e.x && t.maxX <= e.x + n / e.z && t.minY >= e.y && t.maxY <= e.y + r / e.z;
}
const ci = (t) => ({
  id: "view",
  version: 1,
  shapes: t
});
function Mc(t, e) {
  return Vi(ci(t), e);
}
function Sc(t, e, n) {
  return qi(ci(t), e, n);
}
function li(t, e, n = t) {
  if (t.length === 0) return null;
  const r = new Map(n.map((c) => [c.id, c])), o = /* @__PURE__ */ new Map(), i = (c) => {
    const u = o.get(c.id);
    if (u) return u;
    const d = Gt(c, r, n);
    return o.set(c.id, d), d;
  }, a = (c) => {
    var $;
    if (c.type !== "arrow") return yt(c);
    const u = i(c), d = ($ = u.pathPoints) != null && $.length ? u.pathPoints : u.routing === "curved" ? [u.start, u.control, u.end] : [u.start, u.end];
    return {
      minX: Math.min(...d.map((h) => h.x)),
      minY: Math.min(...d.map((h) => h.y)),
      maxX: Math.max(...d.map((h) => h.x)),
      maxY: Math.max(...d.map((h) => h.y))
    };
  };
  let s = 1 / 0, p = 1 / 0, g = -1 / 0, l = -1 / 0;
  for (const c of t) {
    const u = a(c);
    s = Math.min(s, u.minX), p = Math.min(p, u.minY), g = Math.max(g, u.maxX), l = Math.max(l, u.maxY);
  }
  const w = 40, x = g - s + w * 2, f = l - p + w * 2;
  if (!Number.isFinite(x) || !Number.isFinite(f) || x > ve.maxExportDimension || f > ve.maxExportDimension || x * f > ve.maxExportPixels) return null;
  const m = (c, u, d, $, h) => {
    const v = c.fontSize ?? d, M = Dt(c), S = Ro(zn(c));
    if (S.length === 0) return "";
    const k = Kt(c), b = c.textAlign === "right" ? "end" : c.textAlign === "center" ? "middle" : c.textAlign === "left" ? "start" : h, z = b === "end" ? k.maxX - 12 : b === "middle" ? (k.minX + k.maxX) / 2 : k.minX + 12, Y = k.minY + v + 12;
    return S.map((X, C) => {
      const N = X.map((E) => `<tspan style="${[
        E.bold ? "font-weight:700" : `font-weight:${$}`,
        E.italic ? "font-style:italic" : "",
        E.underline ? "text-decoration:underline" : ""
      ].filter(Boolean).join(";")}">${Jt(E.text)}</tspan>`).join("");
      return `<text x="${z}" y="${Y + C * v * 1.4}" font-family="${Jt(M)}" font-size="${v}" fill="${u}" text-anchor="${b}">${N}</text>`;
    }).join("");
  }, y = t.map((c) => {
    const u = vt[c.color ?? "blue"], d = Kt(c), $ = Ut(c), h = c.rotation ? ` transform="rotate(${c.rotation * 180 / Math.PI} ${$.x} ${$.y})"` : "", v = c.strokeColor ?? (c.color ? vt[c.color].border : tt.ink);
    if (c.type === "draw" && c.points) {
      const X = Uo(c), C = Jt(en(c)), N = X.opacity === 1 ? "" : ` stroke-opacity="${X.opacity}" fill-opacity="${X.opacity}"`;
      return `<path d="${X.d}" fill="${X.filled ? C : "none"}" stroke="${X.filled ? "none" : C}" stroke-width="${X.width}"${N} stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    if (c.type === "arrow") {
      const X = i(c), C = c.strokeWidth ?? 2.5, N = Math.max(10, 8 + C * 2), E = Math.max(4, 2 + C), L = X.routing === "orthogonal" && X.pathPoints ? X.pathPoints : null, W = L && L.length > 1, nt = W ? rr(L) : X.routing === "curved" ? `M ${X.start.x} ${X.start.y} Q ${X.control.x} ${X.control.y} ${X.end.x} ${X.end.y}` : `M ${X.start.x} ${X.start.y} L ${X.end.x} ${X.end.y}`, D = W ? To(L) : X.routing === "curved" ? (() => {
        const Z = De(0.94, X.start, X.control, X.end);
        return Math.atan2(X.end.y - Z.y, X.end.x - Z.x);
      })() : Math.atan2(X.end.y - X.start.y, X.end.x - X.start.x), A = W ? Je(L[0], L[1]) : X.routing === "orthogonal" && X.start.side ? X.start.side === "e" ? 0 : X.start.side === "w" ? Math.PI : X.start.side === "s" ? Math.PI / 2 : -Math.PI / 2 : Je(X.start, X.end), F = c.strokeStyle === "dashed" ? ' stroke-dasharray="8 5"' : c.strokeStyle === "dotted" ? ' stroke-dasharray="1.5 4"' : "", j = (Z, V, q, ot) => {
        if (Z === "dot") return `<circle cx="${V}" cy="${q}" r="${E}" fill="${v}"/>`;
        if (Z === "none") return "";
        const ct = `${V - N * Math.cos(ot - 0.4)},${q - N * Math.sin(ot - 0.4)}`, O = `${V - N * Math.cos(ot + 0.4)},${q - N * Math.sin(ot + 0.4)}`;
        return `<polygon points="${V},${q} ${ct} ${O}" fill="${v}"/>`;
      }, et = X.routing === "orthogonal" && X.pathPoints ? mr(X.pathPoints) : X.bend === 0 ? { x: (X.start.x + X.end.x) / 2, y: (X.start.y + X.end.y) / 2 } : De(0.5, X.start, X.control, X.end), T = We(c), U = T ? `<text x="${et.x}" y="${et.y - 6}" text-anchor="middle" font-family="${Jt(Dt(c))}" font-size="${c.fontSize ?? 12}" fill="${v}">${Jt(T)}</text>` : "";
      return `<path d="${nt}" fill="none" stroke="${v}" stroke-width="${C}" stroke-linecap="round" stroke-linejoin="round"${F}/>` + j(c.arrowEnd ?? "arrow", X.end.x, X.end.y, D) + j(c.arrowStart ?? "none", X.start.x, X.start.y, A + Math.PI) + U;
    }
    if (c.type === "image" && c.src) {
      const X = sr(c.src);
      return X ? `<image href="${Jt(X)}" x="${d.minX}" y="${d.minY}" width="${d.maxX - d.minX}" height="${d.maxY - d.minY}"${h}/>` : "";
    }
    if (c.type === "frame")
      return `<g${h}><rect x="${d.minX}" y="${d.minY}" width="${d.maxX - d.minX}" height="${d.maxY - d.minY}" fill="none" stroke="${tt.slate400}" stroke-width="${c.strokeWidth ?? 2}" rx="4"/><text x="${d.minX}" y="${d.minY - 8}" font-family="Inter, system-ui, sans-serif" font-size="13" fill="${tt.muted}">${Jt(c.text ?? "프레임")}</text></g>`;
    if (c.type === "note")
      return `<g${h}><rect x="${d.minX}" y="${d.minY}" width="${d.maxX - d.minX}" height="${d.maxY - d.minY}" fill="${Fe(c)}"/><rect x="${d.minX}" y="${d.minY}" width="${d.maxX - d.minX}" height="6" fill="${u.border}"/>` + m(c, ge(c), 14, "600", "start") + "</g>";
    if (c.type === "card") {
      const X = c.cardStyle === "glass";
      return `<g${h}><rect x="${d.minX}" y="${d.minY}" width="${d.maxX - d.minX}" height="${d.maxY - d.minY}" rx="16" fill="${X ? tt.glassFill : tt.slateCard}"/><text x="${d.minX + 16}" y="${d.minY + 24}" font-family="Inter, system-ui, sans-serif" font-size="10" fill="${tt.slate400}">[ ${Jt(c.category ?? "ENTITY")} ]</text>` + m(c, tt.white, 16, "700", "start") + "</g>";
    }
    const M = c.type === "rect" || c.type === "ellipse" || c.type === "triangle" || c.type === "diamond" || c.type === "hexagon" || c.type === "star" ? c.strokeWidth ?? 2 : 2, S = Fe(c), k = Ao(c), b = c.type === "triangle" || c.type === "diamond" || c.type === "hexagon" || c.type === "star", z = b ? Bo(c.type, d.maxX - d.minX, d.maxY - d.minY).split(" ").map((X) => {
      const [C, N] = X.split(",").map(Number);
      return `${C + d.minX},${N + d.minY}`;
    }).join(" ") : "", Y = c.type === "ellipse" ? `<ellipse cx="${(d.minX + d.maxX) / 2}" cy="${(d.minY + d.maxY) / 2}" rx="${(d.maxX - d.minX) / 2}" ry="${(d.maxY - d.minY) / 2}" fill="${S}" stroke="${k}" stroke-width="${M}"/>` : b ? `<polygon points="${z}" fill="${S}" stroke="${k}" stroke-width="${M}" stroke-linejoin="round"/>` : `<rect x="${d.minX}" y="${d.minY}" width="${d.maxX - d.minX}" height="${d.maxY - d.minY}" rx="12" fill="${S}" stroke="${k}" stroke-width="${M}"/>`;
    return `<g${h}>${Y}${m(c, u.text, 14, "700", "middle")}</g>`;
  }).join(`
`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${x}" height="${f}" viewBox="${s - w} ${p - w} ${x} ${f}"><rect x="${s - w}" y="${p - w}" width="${x}" height="${f}" fill="${e ? tt.canvasDark : tt.canvasLight}"/>` + y + "</svg>";
}
function $c(t, e) {
  return li(t, e);
}
function ui(t, e, n) {
  return li(
    t.filter((r) => e.has(r.id)),
    n,
    t
  );
}
async function hr(t) {
  const e = t();
  if (!e) return null;
  const n = /width="([\d.]+)" height="([\d.]+)"/.exec(e), r = Math.ceil(Number((n == null ? void 0 : n[1]) ?? 1200)), o = Math.ceil(Number((n == null ? void 0 : n[2]) ?? 800)), i = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}`, a = new Image();
  a.crossOrigin = "anonymous";
  try {
    await new Promise((x, f) => {
      a.onload = () => x(), a.onerror = () => f(new Error("svg rasterise failed")), a.src = i;
    });
  } catch {
    return null;
  }
  const s = 2, p = r * s, g = o * s;
  if (!Number.isSafeInteger(p) || !Number.isSafeInteger(g) || p > ve.maxExportDimension || g > ve.maxExportDimension || p * g > ve.maxExportPixels) return null;
  const l = document.createElement("canvas");
  l.width = p, l.height = g;
  const w = l.getContext("2d");
  return w ? (w.scale(s, s), w.drawImage(a, 0, 0), new Promise((x) => {
    try {
      l.toBlob((f) => x(f), "image/png");
    } catch {
      x(null);
    }
  })) : null;
}
function Cc(t, e, n) {
  if (t.length < 2) return;
  const r = t.filter(
    (x) => x.type !== "draw" && x.type !== "arrow" && x.type !== "frame" && x.type !== "image"
  );
  if (r.length < 2) return;
  const o = r.map((x, f) => ({
    id: x.id,
    i: f,
    x: Ut(x).x,
    // Deterministic jitter breaks the singularity when nodes start at
    // identical positions — otherwise every unit vector is (0, 0) and no
    // force ever separates them.
    y: Ut(x).y,
    vx: 0,
    vy: 0
  }));
  for (let x = 0; x < o.length; x++)
    for (let f = 0; f < x; f++)
      if (Math.abs(o[x].x - o[f].x) < 1 && Math.abs(o[x].y - o[f].y) < 1) {
        const m = 2 * Math.PI * x / o.length;
        o[x].x += Math.cos(m) * 10, o[x].y += Math.sin(m) * 10;
        break;
      }
  const i = new Map(o.map((x) => [x.id, x])), a = [];
  for (const x of t) {
    if (x.type !== "arrow") continue;
    const f = x.fromId ? i.get(x.fromId) : null, m = x.toId ? i.get(x.toId) : null;
    f && m && a.push([f, m]);
  }
  const s = 220, p = s * s, g = 80;
  let l = 400;
  const w = l / g;
  for (let x = 0; x < g; x++) {
    for (let f = 0; f < o.length; f++)
      o[f].vx = 0, o[f].vy = 0;
    for (let f = 0; f < o.length; f++)
      for (let m = f + 1; m < o.length; m++) {
        const y = o[f], c = o[m], u = y.x - c.x, d = y.y - c.y, $ = Math.hypot(u, d) || 0.01, h = p / $, v = u / $ * h, M = d / $ * h;
        y.vx += v, y.vy += M, c.vx -= v, c.vy -= M;
      }
    for (const [f, m] of a) {
      const y = f.x - m.x, c = f.y - m.y, u = Math.hypot(y, c) || 0.01, d = u * u / s, $ = y / u * d, h = c / u * d;
      f.vx -= $, f.vy -= h, m.vx += $, m.vy += h;
    }
    for (const f of o) {
      const m = Math.hypot(f.vx, f.vy) || 0.01, y = Math.min(m, l);
      f.x += f.vx / m * y, f.y += f.vy / m * y;
    }
    l = Math.max(0.5, l - w);
  }
  e((x) => x.map((f) => {
    const m = i.get(f.id);
    return m ? { ...f, x: m.x - f.w / 2, y: m.y - f.h / 2 } : f;
  })), n();
}
function zc(t, {
  controlled: e,
  past: n,
  future: r,
  setLocalShapes: o,
  setCamera: i,
  selectNow: a,
  setEditingId: s
}) {
  let p;
  try {
    p = Zi(t);
  } catch {
    return;
  }
  e || (n.current = [], r.current = [], o(p.shapes.map(Ic))), i(p.camera), a(/* @__PURE__ */ new Set()), s(null);
}
function Ic(t) {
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
        points: t.points.map(([n, r]) => [n, r]),
        pressures: t.pressures ? [...t.pressures] : void 0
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
      return Xc(t);
  }
}
function Xc(t) {
  throw new Ji(`Unhandled canvas shape type: ${String(t)}.`);
}
const go = (t) => t === "draw" || t === "highlighter";
function Yc({
  ref: t,
  containerRef: e,
  shapesRef: n,
  selectedRef: r,
  cameraRef: o,
  toolRef: i,
  activeColorRef: a,
  drawColorRef: s,
  setDrawColor: p,
  setActiveColor: g,
  past: l,
  future: w,
  controlled: x,
  isDarkMode: f,
  minZoom: m,
  maxZoom: y,
  onToolChange: c,
  setSelectedStrokeWidth: u,
  onDirty: d,
  commit: $,
  selectNow: h,
  selectionActions: v,
  viewportCentre: M,
  setShapes: S,
  setLocalShapes: k,
  setCamera: b,
  setEditingId: z,
  setAnnouncement: Y,
  createId: X,
  interactionRef: C,
  activeDrawRef: N,
  pendingDrawsRef: E
}) {
  const L = St((D) => {
    const A = M(), F = tn({
      id: X(),
      x: D.x ?? A.x - D.w / 2,
      y: D.y ?? A.y - D.h / 2,
      ...D
    });
    if (!F) throw new Error("Canvas could not create a valid shape.");
    return $((j) => [...j, F]), h(/* @__PURE__ */ new Set([F.id])), c("select"), Y(`${F.type} 추가됨`), F;
  }, [$, X, c, h, Y, M]), W = St(() => $c(n.current, f), [f, n]), nt = St(() => ui(
    n.current,
    (r == null ? void 0 : r.current) ?? /* @__PURE__ */ new Set(),
    f
  ), [f, r, n]);
  ji(t, () => ({
    addNote: (D) => {
      L({ type: "note", w: 180, h: 180, color: D, text: "" }), z(null);
    },
    addCard: (D, A, F, j) => {
      L({ type: "card", w: 260, h: 150, text: D, category: A, cardStyle: F, color: j });
    },
    addText: () => {
      const D = L({ type: "text", w: 220, h: 44, text: "" });
      z(D.id);
    },
    addShape: (D, A, F) => {
      L({
        type: D,
        w: D === "ellipse" ? 220 : 200,
        h: D === "ellipse" ? 110 : 140,
        color: A,
        text: F ?? ""
      });
    },
    addArrow: () => {
      const D = M(), A = { id: X(), type: "arrow", x: D.x - 140, y: D.y, w: 280, h: 0 };
      $((F) => [...F, A]), h(/* @__PURE__ */ new Set([A.id])), c("select");
    },
    addImages: (D) => {
      const A = M();
      let F = A.y;
      const j = D.map((et) => {
        const T = tn({ id: X(), type: "image", ...et, x: A.x - et.w / 2, y: F });
        if (!T) throw new Error("Invalid canvas image.");
        return F += et.h + 32, T;
      });
      $((et) => [...et, ...j]), n.current = [...n.current, ...j], h(new Set(j.map((et) => et.id))), z(null), c("select");
    },
    addImage: (D, A, F, j) => {
      L({ type: "image", w: F, h: j, src: D, fileName: A });
    },
    addFileCard: (D, A, F) => {
      L({ type: "rect", w: 260, h: 120, color: "purple", text: F, src: A, fileName: D });
    },
    updateShapeText: (D, A) => {
      $((F) => F.map((j) => j.id === D && !j.locked ? { ...j, text: A, html: void 0 } : j));
    },
    setSelectedStrokeWidth: u,
    // While a pen tool is active the "active colour" is the pen colour, so
    // hosts that drive the palette through the handle see the same thing the
    // user sees on the canvas. Other tools keep the note/shape colour.
    setActiveColor: (D) => {
      go(i.current) ? p(D) : g(D);
    },
    getActiveColor: () => go(i.current) ? s.current : a.current,
    setTool: c,
    undo: () => {
      const D = l.current.pop();
      D && (w.current.push(n.current), S(D), h(/* @__PURE__ */ new Set()), z(null), d(), Y("실행 취소"));
    },
    redo: () => {
      const D = w.current.pop();
      D && (l.current.push(n.current), S(D), h(/* @__PURE__ */ new Set()), z(null), d(), Y("다시 실행"));
    },
    copySelected: v.copySelected,
    pasteClipboard: v.pasteClipboard,
    deleteSelected: v.deleteSelected,
    duplicateSelected: v.duplicateSelected,
    rotateSelected: v.rotateSelected,
    group: v.group,
    ungroup: v.ungroup,
    reorderSelected: v.reorderSelected,
    zoomBy: (D) => {
      b((A) => {
        var U;
        const F = (U = e.current) == null ? void 0 : U.getBoundingClientRect(), j = Math.min(y, Math.max(m, A.z * D));
        if (!F) return { ...A, z: j };
        const et = A.x + F.width / 2 / A.z, T = A.y + F.height / 2 / A.z;
        return { x: et - F.width / 2 / j, y: T - F.height / 2 / j, z: j };
      });
    },
    zoomTo: (D) => {
      b((A) => {
        var U;
        const F = (U = e.current) == null ? void 0 : U.getBoundingClientRect(), j = Math.min(y, Math.max(m, D));
        if (!F) return { ...A, z: j };
        const et = A.x + F.width / 2 / A.z, T = A.y + F.height / 2 / A.z;
        return { x: et - F.width / 2 / j, y: T - F.height / 2 / j, z: j };
      });
    },
    resetZoom: () => {
      b((D) => {
        var et;
        const A = (et = e.current) == null ? void 0 : et.getBoundingClientRect();
        if (!A) return { ...D, z: 1 };
        const F = D.x + A.width / 2 / D.z, j = D.y + A.height / 2 / D.z;
        return { x: F - A.width / 2, y: j - A.height / 2, z: 1 };
      });
    },
    zoomToFit: () => {
      var V;
      const D = n.current, A = (V = e.current) == null ? void 0 : V.getBoundingClientRect();
      if (D.length === 0 || !A) return;
      let F = 1 / 0, j = 1 / 0, et = -1 / 0, T = -1 / 0;
      for (const q of D) {
        const ot = yt(q);
        F = Math.min(F, ot.minX), j = Math.min(j, ot.minY), et = Math.max(et, ot.maxX), T = Math.max(T, ot.maxY);
      }
      const U = 80, Z = Math.min(y, Math.max(
        m,
        Math.min(A.width / (et - F + U * 2), A.height / (T - j + U * 2))
      ));
      b({
        x: (F + et) / 2 - A.width / 2 / Z,
        y: (j + T) / 2 - A.height / 2 / Z,
        z: Z
      });
    },
    listFrames: () => n.current.filter((D) => D.type === "frame").map((D) => ({ id: D.id, name: We(D) })),
    focusShape: (D) => {
      var T;
      const A = n.current.find((U) => U.id === D), F = (T = e.current) == null ? void 0 : T.getBoundingClientRect();
      if (!A || !F) return;
      const j = yt(A), et = qe(j, F.width, F.height, m, y);
      b({ ...et, z: Math.min(et.z, 1) });
    },
    autoLayout: () => Cc(n.current, $, () => Y("자동 배치 완료")),
    exportSvg: W,
    exportPng: () => hr(W),
    exportSvgForSelection: nt,
    exportPngForSelection: () => hr(nt),
    getSnapshot: () => ({ version: "canvas-v1", shapes: n.current, camera: o.current }),
    isInteracting: () => ((C == null ? void 0 : C.current.kind) ?? "none") !== "none" || !!(N != null && N.current) || ((E == null ? void 0 : E.current.length) ?? 0) > 0,
    loadSnapshot: (D) => zc(D, {
      controlled: x,
      past: l,
      future: w,
      setLocalShapes: k,
      setCamera: b,
      selectNow: h,
      setEditingId: z
    })
  }), [
    L,
    W,
    nt,
    $,
    X,
    f,
    y,
    m,
    d,
    c,
    v,
    h,
    b,
    z,
    k,
    u,
    S,
    Y,
    M,
    x
  ]);
}
function Nc(t) {
  return t.altKey || !t.ctrlKey && !t.metaKey ? null : t.code === "KeyZ" ? t.shiftKey ? "redo" : "undo" : t.code === "KeyY" ? "redo" : null;
}
function Pc(t) {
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
function Ec({
  containerRef: t,
  editorRef: e,
  shapesRef: n,
  selectedRef: r,
  editingIdRef: o,
  interactionRef: i,
  applyInteraction: a,
  toolRef: s,
  past: p,
  future: g,
  textualTypes: l,
  setIsSpaceDown: w,
  setEditingId: x,
  setShapes: f,
  setAnnouncement: m,
  commit: y,
  deleteSelection: c,
  selectNow: u,
  onDirty: d,
  onToolChange: $,
  viewActionsRef: h,
  createId: v,
  selectionActions: M
}) {
  const S = St((k, b) => {
    const z = r.current;
    z.size !== 0 && y((Y) => Y.map((X) => {
      var C;
      return z.has(X.id) && !X.locked ? {
        ...X,
        x: X.x + k,
        y: X.y + b,
        points: (C = X.points) == null ? void 0 : C.map(([N, E]) => [N + k, E + b])
      } : X;
    }));
  }, [y, r]);
  zt(() => {
    const k = (C) => {
      const N = C;
      return !!N && (N.tagName === "INPUT" || N.tagName === "TEXTAREA" || N.isContentEditable);
    }, b = (C) => C instanceof Element && !!C.closest("input, select, button, textarea, option, label, [data-canvas-control]"), z = (C) => {
      var j, et, T, U, Z, V, q, ot, ct, O, ut, P, K, G, ft, $t, mt;
      const N = t.current, E = document.activeElement, L = C.target instanceof Node && !!(N != null && N.contains(C.target)), W = !!N && (E === N || N.contains(E));
      if (!L && !W || b(C.target)) return;
      if (C.code === "Space" && !k(C.target)) {
        w(!0), C.preventDefault();
        return;
      }
      if (k(C.target)) {
        if (C.key === "Escape")
          C.preventDefault(), x(null), (j = e.current) == null || j.blur(), (et = t.current) == null || et.focus();
        else if ((C.key === "Delete" || C.key === "Backspace") && !o.current) {
          const at = r.current;
          c(at) && C.preventDefault();
        }
        return;
      }
      const nt = r.current, D = Nc(C);
      if (D) {
        if (C.preventDefault(), D === "redo") {
          const at = g.current.pop();
          at && (p.current.push(n.current), f(at), d(), m("다시 실행"));
        } else {
          const at = p.current.pop();
          at && (g.current.push(n.current), f(at), d(), m("실행 취소"));
        }
        u(/* @__PURE__ */ new Set());
        return;
      }
      const A = C.metaKey || C.ctrlKey;
      if (A && C.key.toLowerCase() === "c") {
        C.preventDefault(), M.copySelected();
        return;
      }
      if (A && C.key.toLowerCase() === "v") return;
      if (A && C.key.toLowerCase() === "d") {
        C.preventDefault(), M.duplicateSelected();
        return;
      }
      if (A && C.key.toLowerCase() === "g") {
        if (C.preventDefault(), C.shiftKey)
          nt.size > 0 && (y((at) => at.map((pt) => nt.has(pt.id) ? { ...pt, groupId: void 0 } : pt)), m("그룹 해제됨"));
        else if (nt.size > 1) {
          const at = v("g");
          y((pt) => pt.map((J) => nt.has(J.id) ? { ...J, groupId: at } : J)), m(`${nt.size}개 그룹화됨`);
        }
        return;
      }
      if (A && C.shiftKey && C.code === "KeyL") {
        C.preventDefault(), nt.size > 0 && M.toggleLocked();
        return;
      }
      if (A && C.key.toLowerCase() === "a") {
        C.preventDefault(), u(new Set(n.current.map((at) => at.id))), m(`전체 ${n.current.length}개 선택됨`);
        return;
      }
      if (C.key === "Delete" || C.key === "Backspace") {
        c(nt) && C.preventDefault();
        return;
      }
      if (C.key.startsWith("Arrow")) {
        C.preventDefault();
        const at = C.shiftKey ? 10 : 1;
        C.key === "ArrowLeft" && S(-at, 0), C.key === "ArrowRight" && S(at, 0), C.key === "ArrowUp" && S(0, -at), C.key === "ArrowDown" && S(0, at);
        return;
      }
      if (C.key === "Tab" && !o.current && n.current.length > 0) {
        C.preventDefault();
        const at = ((T = n.current.find((Wt) => nt.has(Wt.id))) == null ? void 0 : T.id) ?? null, pt = Sc(n.current, at, C.shiftKey ? -1 : 1);
        if (!pt) return;
        u(/* @__PURE__ */ new Set([pt])), (Z = (U = h == null ? void 0 : h.current) == null ? void 0 : U.revealShape) == null || Z.call(U, pt);
        const J = n.current.find((Wt) => Wt.id === pt);
        J && m(`${J.type} 선택됨: ${We(J) || "내용 없음"}`);
        return;
      }
      if ((C.metaKey || C.ctrlKey) && !C.altKey && C.code === "KeyF") {
        C.preventDefault(), (q = (V = h == null ? void 0 : h.current) == null ? void 0 : V.openFind) == null || q.call(V);
        return;
      }
      if (C.altKey && !C.metaKey && !C.ctrlKey && C.code === "Digit1") {
        C.preventDefault(), (ct = (ot = h == null ? void 0 : h.current) == null ? void 0 : ot.fitAll) == null || ct.call(ot);
        return;
      }
      if (C.altKey && !C.metaKey && !C.ctrlKey && C.code === "Digit2") {
        C.preventDefault(), (ut = (O = h == null ? void 0 : h.current) == null ? void 0 : O.fitSelection) == null || ut.call(O);
        return;
      }
      if (C.altKey && !C.metaKey && !C.ctrlKey && C.code === "Digit3") {
        C.preventDefault(), (K = (P = h == null ? void 0 : h.current) == null ? void 0 : P.zoomMax) == null || K.call(P);
        return;
      }
      if (!o.current && (C.code === "BracketRight" || C.code === "BracketLeft") && !C.metaKey && !C.ctrlKey && !C.altKey) {
        C.preventDefault(), (ft = (G = h == null ? void 0 : h.current) == null ? void 0 : G.smartZoom) == null || ft.call(G, C.code === "BracketRight" ? 1 : -1);
        return;
      }
      if (C.key === "Enter" && nt.size === 1) {
        const at = n.current.find((pt) => nt.has(pt.id));
        at && !at.locked && l.includes(at.type) && (C.preventDefault(), x(at.id));
        return;
      }
      if (C.key === "Escape") {
        if (i.current.kind === "connect") {
          C.preventDefault(), a({ kind: "none" });
          return;
        }
        if (o.current) {
          C.preventDefault(), x(null), ($t = e.current) == null || $t.blur(), (mt = t.current) == null || mt.focus(), $("select");
          return;
        }
        u(/* @__PURE__ */ new Set()), $("select");
        return;
      }
      const F = Pc(C);
      F && (C.preventDefault(), s.current = F, $(F));
    }, Y = (C) => {
      const N = t.current;
      !N || !(document.activeElement === N || N.contains(document.activeElement)) || C.code === "Space" && w(!1);
    }, X = (C) => {
      const N = t.current;
      if (!N) return;
      const E = document.activeElement, L = E === N || N.contains(E), W = C.target instanceof Node && N.contains(C.target);
      if (!L && !W || k(C.target) || k(E) || b(C.target)) return;
      const nt = pc(C.clipboardData);
      C.preventDefault(), M.pasteContent(nt).then((D) => {
        D || m("붙여넣을 내용이 없습니다");
      });
    };
    return window.addEventListener("keydown", z), window.addEventListener("keyup", Y), document.addEventListener("paste", X), () => {
      window.removeEventListener("keydown", z), window.removeEventListener("keyup", Y), document.removeEventListener("paste", X);
    };
  }, [
    y,
    t,
    v,
    c,
    o,
    e,
    g,
    S,
    d,
    $,
    p,
    u,
    r,
    m,
    x,
    w,
    f,
    M,
    n,
    l,
    s
  ]);
}
function Mn(t) {
  return t.pointerType === "pen";
}
function Lc() {
  return typeof navigator < "u" && navigator.maxTouchPoints > 0 ? !0 : typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(any-pointer: coarse)").matches;
}
function Tc(t, e) {
  return e && Mn(t);
}
function Fc(t, e) {
  return !t || Mn(e);
}
function ke(t, e) {
  return [(t[0] - e.x) * e.z, (t[1] - e.y) * e.z];
}
function vo(t, e, n, r, o, i) {
  if (r === "raw") {
    let l = t[t.length - 1];
    for (let w = 0; w < e.length; w++) {
      const x = e[w];
      if (t.length >= ve.maxDrawPoints) return;
      if (!(l && x[0] === l[0] && x[1] === l[1])) {
        if (t.push(x), o) {
          const f = i == null ? void 0 : i[w], m = o.length > 0 ? o[o.length - 1] : 0.5;
          o.push(f !== void 0 && Number.isFinite(f) && f > 0 ? Math.min(1, f) : m);
        }
        l = x;
      }
    }
    return;
  }
  const a = Math.max(n, 0.1), s = 0.05 / a, p = 4 / a;
  let g = t[t.length - 1];
  for (const l of e) {
    if (!g) {
      t.push(l), g = l;
      continue;
    }
    const w = l[0] - g[0], x = l[1] - g[1], f = Math.hypot(w, x);
    if (f < s) continue;
    const m = Math.max(1, Math.ceil(f / p)), y = Math.min(m, ve.maxDrawPoints - t.length);
    if (y <= 0) return;
    for (let c = 1; c <= y; c++) {
      const u = [
        g[0] + w * (c / m),
        g[1] + x * (c / m)
      ];
      t.push(u);
    }
    g = t[t.length - 1];
  }
}
function Dc(t) {
  const e = (t.points ?? []).map(([s, p]) => [s, p]);
  if (e.length === 0) return t;
  let n = e[0][0], r = e[0][1], o = n, i = r;
  for (const [s, p] of e)
    n = Math.min(n, s), r = Math.min(r, p), o = Math.max(o, s), i = Math.max(i, p);
  const a = { ...t, points: e, x: n, y: r, w: o - n, h: i - r };
  return t.pressures && t.pressures.length === e.length ? a.pressures = [...t.pressures] : delete a.pressures, a;
}
function yo(t, e, n) {
  if (e.type !== "draw") return;
  const r = e.points ?? [];
  if (r.length === 0) return;
  const o = e.strokeWidth ?? 3, i = e.drawMode ?? "pen", a = en(e);
  if (t.save(), t.globalAlpha = i === "highlighter" ? 0.35 : 1, t.fillStyle = a, r.length === 1 && e.inkStyle === void 0) {
    const [l, w] = ke(r[0], n);
    t.beginPath(), t.arc(l, w, Math.max(pn(o, i) * n.z, 0.5), 0, Math.PI * 2), t.fill(), t.restore();
    return;
  }
  if (typeof Path2D == "function") {
    const l = ar(e);
    t.scale(n.z, n.z), t.translate(-n.x, -n.y);
    const w = new Path2D(l.d);
    l.filled ? t.fill(w) : (t.strokeStyle = a, t.lineWidth = l.width, t.lineCap = "round", t.lineJoin = "round", t.stroke(w)), t.restore();
    return;
  }
  if (r.length === 1 || e.inkStyle === "raw" && r.every(([l, w]) => l === r[0][0] && w === r[0][1])) {
    const [l, w] = ke(r[0], n);
    t.beginPath(), t.arc(l, w, pn(o, i) * n.z, 0, Math.PI * 2), t.fill(), t.restore();
    return;
  }
  if (Ko(e)) {
    const l = jo(r, e.pressures, o);
    if (l.length > 0) {
      t.beginPath();
      const [w, x] = ke([l[0][0], l[0][1]], n);
      t.moveTo(w, x);
      for (let f = 1; f < l.length; f++) {
        const [m, y] = ke([l[f][0], l[f][1]], n);
        t.lineTo(m, y);
      }
      t.closePath(), t.fill();
    }
    t.restore();
    return;
  }
  if (e.inkStyle === "raw") {
    t.beginPath();
    const l = r.map((f) => ke(f, n));
    t.moveTo(l[0][0], l[0][1]);
    for (let f = 1; f < l.length - 1; f++) {
      const [m, y] = l[f], [c, u] = l[f + 1];
      t.quadraticCurveTo(m, y, (m + c) / 2, (y + u) / 2);
    }
    const [w, x] = l[l.length - 1];
    t.lineTo(w, x), t.strokeStyle = a, t.lineWidth = pn(o, i) * 2 * n.z, t.lineCap = "round", t.lineJoin = "round", t.stroke(), t.restore();
    return;
  }
  const s = Ho(r, o, i);
  if (s.length === 0) {
    t.restore();
    return;
  }
  t.beginPath();
  const [p, g] = ke([s[0][0], s[0][1]], n);
  t.moveTo(p, g);
  for (let l = 1; l < s.length; l++) {
    const [w, x] = ke([s[l][0], s[l][1]], n);
    t.lineTo(w, x);
  }
  t.closePath(), t.fill(), t.restore();
}
function Wc(t, e, n, r) {
  const o = Math.max(1, Math.min(2, r)), i = Math.max(1, Math.round(e * o)), a = Math.max(1, Math.round(n * o));
  return t.width !== i && (t.width = i), t.height !== a && (t.height = a), t.style.width = `${e}px`, t.style.height = `${n}px`, o;
}
function Sn(t, e, n, r, o = 1) {
  var s;
  if (!t) return;
  const i = (s = t.getContext) == null ? void 0 : s.call(t, "2d");
  if (!i) return;
  const a = Math.max(1, Math.min(2, o || 1));
  i.setTransform(1, 0, 0, 1, 0, 0), i.clearRect(0, 0, t.width, t.height), i.setTransform(a, 0, 0, a, 0, 0);
  for (const p of e) yo(i, p, r);
  n && yo(i, n, r), i.setTransform(1, 0, 0, 1, 0, 0);
}
const Oc = 400;
function _c({
  drawing: t,
  containerRef: e,
  editorRef: n,
  pointers: r,
  interactionRef: o,
  editingIdRef: i,
  cameraRef: a,
  shapesRef: s,
  selectedRef: p,
  toolRef: g,
  penModeRef: l,
  activeColorRef: w,
  drawColorRef: x,
  drawCustomColorRef: f,
  drawStrokeWidth: m,
  drawInkStyle: y,
  eraserSettings: c,
  camera: u,
  shapes: d,
  selected: $,
  isSpaceDown: h,
  textualTypes: v,
  setShapes: M,
  setEditingId: S,
  applyInteraction: k,
  selectNow: b,
  beginHistory: z,
  cancelHistory: Y,
  commit: X,
  onToolChange: C,
  expandToGroups: N,
  toPage: E,
  createId: L,
  liveStrokeCanvasRef: W,
  activeDrawRef: nt,
  pendingDrawsRef: D,
  setIsPenMode: A
}) {
  const F = L, j = st(null), et = (P, K) => {
    var mt;
    const G = ((mt = e.current) == null ? void 0 : mt.dataset.canvasActiveTool) === "text" ? "text" : g.current;
    if (G !== "note" && G !== "text") return;
    const ft = E(P, K);
    if (G === "text") {
      const at = new Map(s.current.map((J) => [J.id, J])), pt = [...s.current].reverse().find((J) => v.includes(J.type) && Te(J, ft.x, ft.y, a.current.z, at, s.current));
      if (pt) {
        b(/* @__PURE__ */ new Set([pt.id])), S(pt.id), g.current = "select", C("select");
        return;
      }
    }
    const $t = G === "note" ? { id: F(), type: "note", x: ft.x - 90, y: ft.y - 90, w: 180, h: 180, color: "yellow", text: "" } : { id: F(), type: "text", x: ft.x, y: ft.y - 22, w: 220, h: 44, text: "" };
    X((at) => [...at, $t]), b(/* @__PURE__ */ new Set([$t.id])), S($t.id), g.current = "select", C("select");
  };
  zt(() => {
    const P = (G) => {
      var ft;
      l.current || G.target instanceof Element && G.target.closest('[role="textbox"], [data-canvas-inspector], [data-canvas-find], [data-canvas-minimap], [data-canvas-floating-bar]') || (ft = e.current) != null && ft.contains(G.target) && et(G.clientX, G.clientY);
    }, K = (G) => {
      var ft;
      l.current && (G.target instanceof Element && G.target.closest("[data-canvas-editor]") || (G.preventDefault(), (ft = window.getSelection()) == null || ft.removeAllRanges()));
    };
    return window.addEventListener("click", P, !0), document.addEventListener("selectstart", K, !0), () => {
      window.removeEventListener("click", P, !0), document.removeEventListener("selectstart", K, !0);
    };
  }, [e, l]);
  const T = () => {
    const [P, K] = [...r.current.values()], G = a.current;
    k({
      kind: "pinch",
      startDist: Math.hypot(K.x - P.x, K.y - P.y) || 1,
      startZoom: G.z,
      startMidX: (P.x + K.x) / 2,
      startMidY: (P.y + K.y) / 2,
      camX: G.x,
      camY: G.y
    });
  };
  return { onPointerDown: (P) => {
    var le, Ie, re;
    let K = g.current;
    const G = P.target instanceof Element ? P.target : P.currentTarget, ft = P.currentTarget.hasPointerCapture(P.pointerId) || G.hasPointerCapture(P.pointerId);
    if (!l.current && Tc(P, ft || Lc()) && (Y(), r.current.clear(), nt.current = null, Sn(
      W.current,
      D.current,
      null,
      a.current,
      window.devicePixelRatio || 1
    ), k({ kind: "none" }), K !== "draw" && K !== "highlighter" && K !== "eraser" && (K = "draw", g.current = "draw", C("draw")), A(!0)), l.current && P.pointerType === "touch") {
      if (P.cancelable && P.preventDefault(), o.current.kind !== "none") return;
      r.current.set(P.pointerId, { x: P.clientX, y: P.clientY });
      try {
        P.currentTarget.setPointerCapture(P.pointerId);
      } catch {
      }
      r.current.size === 2 && T();
      return;
    }
    if (!Fc(l.current, P)) {
      P.cancelable && P.preventDefault();
      return;
    }
    Mn(P) && o.current.kind === "drawing" && t.finish(), l.current && Mn(P) && (o.current.kind === "none" || o.current.kind === "pinch") && (r.current.clear(), k({ kind: "none" }));
    const $t = P.target instanceof Element ? P.target : null, mt = !!($t != null && $t.closest("[data-canvas-editor]")) && i.current !== null;
    r.current.set(P.pointerId, { x: P.clientX, y: P.clientY });
    const at = o.current;
    if (at.kind === "drawing" && at.pointerId !== P.pointerId) {
      r.current.delete(P.pointerId);
      return;
    }
    !mt && P.cancelable && P.preventDefault();
    const pt = P.currentTarget;
    try {
      pt.setPointerCapture(P.pointerId);
    } catch {
    }
    if (r.current.size === 2) {
      T();
      return;
    }
    if (r.current.size > 2) return;
    if (P.button === 1 || h || K === "hand" || P.button === 0 && K === "select" && P.altKey) {
      k({ kind: "pan", startX: P.clientX, startY: P.clientY, camX: u.x, camY: u.y });
      return;
    }
    if (P.button !== 0) return;
    const J = E(P.clientX, P.clientY), Wt = p.current;
    if (mt || (S(null), (le = n.current) == null || le.blur(), (Ie = e.current) == null || Ie.focus()), K === "draw" || K === "highlighter") {
      const kt = new Map(d.map((Et) => [Et.id, Et])), Yt = [...d].reverse().find((Et) => Et.type === "note" && Te(Et, J.x, J.y, u.z, kt, d)), Tt = {
        id: F(),
        type: "draw",
        x: J.x,
        y: J.y,
        w: 0,
        h: 0,
        points: [[J.x, J.y]],
        color: x.current,
        ...f.current ? { strokeColor: f.current } : {},
        strokeWidth: m,
        inkStyle: y,
        drawMode: K === "highlighter" ? "highlighter" : "pen",
        ...Yt ? { parentId: Yt.id } : {},
        // Real stylus pressure shapes raw pen ink. Mouse, touch and the
        // highlighter keep an even width, as does smoothed ink.
        ...P.pointerType === "pen" && P.pressure > 0 && y === "raw" && K === "draw" ? { pressures: [Math.min(1, P.pressure)] } : {}
      };
      t.start(Tt, P);
      return;
    }
    if (K === "arrow" || K === "frame" || Qi.includes(K)) {
      const kt = K, Yt = K === "arrow" ? { id: F(), type: "arrow", x: J.x, y: J.y, w: 0, h: 0, color: w.current } : K === "frame" ? { id: F(), type: "frame", x: J.x, y: J.y, w: 0, h: 0, text: "프레임" } : { id: F(), type: kt, x: J.x, y: J.y, w: 0, h: 0, color: w.current, text: "" };
      z(), M((Tt) => [...Tt, Yt]), k({ kind: "creating", id: Yt.id, startX: J.x, startY: J.y });
      return;
    }
    if (K === "note" || K === "text") {
      et(P.clientX, P.clientY);
      return;
    }
    if (K === "eraser") {
      z();
      const kt = c ?? Ee, Yt = vr[kt.size] ?? Vo, Tt = { inkOnly: kt.inkOnly, wholeStroke: kt.wholeStroke };
      M((Et) => as(Et, J.x, J.y, Yt, u.z, Tt)), k({ kind: "erasing", lastX: J.x, lastY: J.y, radius: Yt, ...Tt });
      return;
    }
    if (K === "lasso") {
      j.current = null, k({
        kind: "lasso",
        points: [{ x: J.x, y: J.y }],
        baseSelection: [...Wt],
        additive: P.shiftKey
      });
      return;
    }
    const Xt = new Map(d.map((kt) => [kt.id, kt])), ze = i.current ? d.find((kt) => kt.id === i.current) : void 0, It = mt && ze ? ze : [...d].reverse().find((kt) => Te(kt, J.x, J.y, u.z, Xt, d));
    if (!It)
      j.current = null;
    else {
      const kt = Date.now(), Yt = !P.shiftKey && v.includes(It.type) && ((re = j.current) == null ? void 0 : re.id) === It.id && kt - j.current.time < Oc, Tt = Yt && !It.locked ? It.id : void 0;
      j.current = Yt ? null : { id: It.id, time: kt };
      const Et = P.shiftKey ? new Set(Wt).add(It.id) : Wt.has(It.id) ? Wt : /* @__PURE__ */ new Set([It.id]), oe = N(Et);
      b(oe);
      const Ot = /* @__PURE__ */ new Map(), Xe = new Set(d.filter((Mt) => !Mt.locked).map((Mt) => Mt.id));
      for (const Mt of d) {
        if (Mt.locked) continue;
        const Vt = Mt.parentId !== void 0 && oe.has(Mt.parentId) && Xe.has(Mt.parentId);
        (oe.has(Mt.id) || Vt) && Ot.set(Mt.id, Mt);
      }
      for (const Mt of d) {
        if (Mt.type !== "frame" || Mt.locked || !oe.has(Mt.id)) continue;
        const Vt = yt(Mt);
        for (const At of d) {
          if (At.id === Mt.id || At.locked || Ot.has(At.id)) continue;
          const Rt = Ut(At);
          Rt.x >= Vt.minX && Rt.x <= Vt.maxX && Rt.y >= Vt.minY && Rt.y <= Vt.maxY && Ot.set(At.id, At);
        }
      }
      if (Ot.size === 0) return;
      z(), k({ kind: "move", startX: J.x, startY: J.y, origin: Ot, editOnReleaseId: Tt });
      return;
    }
    P.shiftKey || b(/* @__PURE__ */ new Set()), k({
      kind: "marquee",
      startX: J.x,
      startY: J.y,
      curX: J.x,
      curY: J.y,
      screenStartX: P.clientX,
      screenStartY: P.clientY
    });
  }, onResizeHandleDown: (P, K, G) => {
    K.locked || (P.stopPropagation(), r.current.set(P.pointerId, { x: P.clientX, y: P.clientY }), z(), k({ kind: "resize", id: K.id, handle: G, start: K }));
  }, onRotateHandleDown: (P, K) => {
    if (P.stopPropagation(), K.locked) return;
    r.current.set(P.pointerId, { x: P.clientX, y: P.clientY });
    const G = E(P.clientX, P.clientY), ft = Ut(K);
    z(), k({
      kind: "rotate",
      id: K.id,
      startAngle: Math.atan2(G.y - ft.y, G.x - ft.x),
      startRotation: K.rotation ?? 0
    });
  }, onSelectionRotateHandleDown: (P) => {
    P.stopPropagation(), P.cancelable && P.preventDefault();
    const K = s.current, G = [...p.current].filter((mt) => K.some((at) => at.id === mt && !at.locked)), ft = ai(K, new Set(G));
    if (!ft) return;
    r.current.set(P.pointerId, { x: P.clientX, y: P.clientY });
    try {
      P.currentTarget.setPointerCapture(P.pointerId);
    } catch {
    }
    const $t = E(P.clientX, P.clientY);
    z(), k({ kind: "rotate-selection", ids: G, pivot: ft, startAngle: Math.atan2($t.y - ft.y, $t.x - ft.x), start: K });
  }, onConnectHandleDown: (P, K) => {
    P.stopPropagation(), r.current.set(P.pointerId, { x: P.clientX, y: P.clientY });
    const G = E(P.clientX, P.clientY);
    k({ kind: "connect", fromId: K.id, toX: G.x, toY: G.y, hoverId: null });
  }, onBendHandleDown: (P, K) => {
    P.stopPropagation(), !K.locked && (r.current.set(P.pointerId, { x: P.clientX, y: P.clientY }), z(), k({ kind: "bend", id: K.id }));
  }, onOrthogonalSegmentHandleDown: (P, K, G) => {
    P.stopPropagation(), r.current.set(P.pointerId, { x: P.clientX, y: P.clientY }), !K.locked && (z(), k({ kind: "orthogonal-segment", id: K.id, segmentIndex: G }));
  }, onArrowEndpointDown: (P, K, G) => {
    P.stopPropagation(), !K.locked && (r.current.set(P.pointerId, { x: P.clientX, y: P.clientY }), z(), k({ kind: "arrow-endpoint", id: K.id, endpoint: G, hoverId: null }));
  } };
}
function Ac({
  pointers: t,
  interactionRef: e,
  cameraRef: n,
  toPage: r,
  shapesRef: o,
  setShapes: i,
  setEditingId: a,
  setEraserPos: s,
  setGuides: p,
  setAnnouncement: g,
  applyInteraction: l,
  selectNow: w,
  expandToGroups: x,
  endHistory: f,
  commit: m,
  onToolChange: y,
  createId: c,
  drawing: u
}) {
  const d = c;
  zt(() => {
    const $ = (h) => {
      var M, S;
      if (!t.current.delete(h.pointerId)) return;
      try {
        (S = (M = h.target) == null ? void 0 : M.releasePointerCapture) == null || S.call(M, h.pointerId);
      } catch {
      }
      const v = e.current;
      if (v.kind !== "none") {
        if (v.kind === "pinch") {
          t.current.size < 2 && l({ kind: "none" });
          return;
        }
        if (p([]), v.kind === "lasso") {
          if (h.type === "pointerup") {
            const k = r(h.clientX, h.clientY), b = v.points[v.points.length - 1], z = b && Math.hypot(k.x - b.x, k.y - b.y) > 1e-9 ? [...v.points, k] : v.points, Y = z.length >= 3 ? o.current.filter((C) => !C.locked && Qa(Ut(C), z)).map((C) => C.id) : [], X = v.additive ? v.baseSelection : [];
            w(x(/* @__PURE__ */ new Set([...X, ...Y]))), g(Y.length > 0 ? `${Y.length}개 올가미 선택됨` : "올가미 안에 선택할 항목이 없습니다");
          }
          l({ kind: "none" });
          return;
        }
        if (v.kind === "erasing") {
          if (h.type === "pointerup") {
            const k = r(h.clientX, h.clientY);
            i((b) => gr(
              b,
              { x: v.lastX, y: v.lastY },
              k,
              v.radius,
              n.current.z,
              v
            ));
          }
          s(null), f(), l({ kind: "none" });
          return;
        }
        if (v.kind === "connect") {
          const b = o.current.find((L) => L.id === v.fromId);
          if (l({ kind: "none" }), !b) return;
          const z = { x: v.toX, y: v.toY }, Y = Ut(b);
          if (!v.hoverId && Math.hypot(z.x - Y.x, z.y - Y.y) < 30) return;
          const X = [];
          let C = v.hoverId, N = null;
          if (!C) {
            const L = {
              ...b,
              id: d(),
              x: z.x - Math.abs(b.w) / 2,
              y: z.y - Math.abs(b.h) / 2,
              w: b.w,
              h: b.h,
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
            X.push(L), N = L, C = L.id;
          }
          const E = {
            id: d(),
            type: "arrow",
            x: 0,
            y: 0,
            w: 0,
            h: 0,
            fromId: b.id,
            toId: C,
            routing: "orthogonal",
            arrowEnd: "arrow",
            text: ""
          };
          X.push(E), m((L) => [...L, ...X]), N ? (w(/* @__PURE__ */ new Set([N.id])), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (W) => {
            W();
          })(() => a(N.type === "image" ? null : N.id)), g("개체 생성 및 연결됨")) : (w(/* @__PURE__ */ new Set([E.id])), typeof requestAnimationFrame == "function" ? requestAnimationFrame(() => a(E.id)) : a(E.id), g("연결 생성됨"));
          return;
        }
        if (v.kind === "bend") {
          f(), l({ kind: "none" });
          return;
        }
        if (v.kind === "drawing") {
          u.finish(h);
          return;
        }
        if (v.kind === "creating") {
          i((k) => k.map((b) => {
            if (b.id !== v.id) return b;
            const z = Math.abs(b.w) < 4 && Math.abs(b.h) < 4 ? {
              ...b,
              w: b.type === "arrow" ? 200 : b.type === "frame" ? 480 : 180,
              h: b.type === "arrow" ? 0 : b.type === "frame" ? 320 : 120
            } : b;
            if (z.type === "arrow") return z;
            const Y = Kt(z);
            return { ...z, x: Y.minX, y: Y.minY, w: Y.maxX - Y.minX, h: Y.maxY - Y.minY };
          })), f(), w(/* @__PURE__ */ new Set([v.id])), y("select"), l({ kind: "none" });
          return;
        }
        if ((v.kind === "move" || v.kind === "resize" || v.kind === "rotate" || v.kind === "rotate-selection" || v.kind === "orthogonal-segment" || v.kind === "arrow-endpoint") && f(), v.kind === "move" && v.editOnReleaseId && h.type === "pointerup") {
          const k = r(h.clientX, h.clientY);
          Math.hypot(k.x - v.startX, k.y - v.startY) * n.current.z <= xs && a(v.editOnReleaseId);
        }
        l({ kind: "none" });
      }
    };
    return window.addEventListener("pointerup", $), window.addEventListener("pointercancel", $), () => {
      window.removeEventListener("pointerup", $), window.removeEventListener("pointercancel", $);
    };
  }, [
    l,
    n,
    c,
    u,
    f,
    e,
    y,
    t,
    w,
    x,
    g,
    a,
    p,
    s,
    i,
    o,
    r,
    m
  ]);
}
function wr() {
  return typeof navigator > "u" ? !1 : /iPad|iPhone|iPod/.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
}
function fr(t) {
  let e = [];
  if (!wr() && typeof t.getCoalescedEvents == "function")
    try {
      e = t.getCoalescedEvents();
    } catch {
    }
  return [...e, t].filter((n) => Number.isFinite(n.clientX) && Number.isFinite(n.clientY));
}
function Bc({
  objectSnapEnabled: t,
  containerRef: e,
  pointers: n,
  interactionRef: r,
  cameraRef: o,
  shapesRef: i,
  setCamera: a,
  setShapes: s,
  setEraserPos: p,
  setGuides: g,
  applyInteraction: l,
  selectNow: w,
  expandToGroups: x,
  toPage: f,
  drawing: m
}) {
  zt(() => {
    const y = (c) => {
      var h, v;
      if (!n.current.has(c.pointerId)) return;
      n.current.set(c.pointerId, { x: c.clientX, y: c.clientY });
      const u = r.current;
      if (u.kind === "none") return;
      const d = o.current;
      if (u.kind === "pinch") {
        if (n.current.size < 2) return;
        const [M, S] = [...n.current.values()], k = Math.hypot(S.x - M.x, S.y - M.y) || 1, b = (M.x + S.x) / 2, z = (M.y + S.y) / 2, Y = (h = e.current) == null ? void 0 : h.getBoundingClientRect();
        if (!Y) return;
        const X = Math.min(fs, Math.max(hs, u.startZoom * (k / u.startDist))), C = u.camX + (u.startMidX - Y.left) / u.startZoom, N = u.camY + (u.startMidY - Y.top) / u.startZoom;
        a({ x: C - (b - Y.left) / X, y: N - (z - Y.top) / X, z: X });
        return;
      }
      if (u.kind === "pan") {
        a({
          x: u.camX - (c.clientX - u.startX) / d.z,
          y: u.camY - (c.clientY - u.startY) / d.z,
          z: d.z
        });
        return;
      }
      const $ = f(c.clientX, c.clientY);
      if (u.kind === "erasing") {
        const M = fr(c).map((b) => f(b.clientX, b.clientY)), S = [{ x: u.lastX, y: u.lastY }, ...M];
        s((b) => {
          let z = b;
          for (let Y = 1; Y < S.length; Y++)
            z = gr(z, S[Y - 1], S[Y], u.radius, d.z, u);
          return z;
        });
        const k = M.at(-1);
        k && (p(k), l({ ...u, lastX: k.x, lastY: k.y }));
        return;
      }
      if (u.kind === "connect") {
        const M = i.current, S = new Map(M.map((b) => [b.id, b])), k = [...M].reverse().find((b) => b.id !== u.fromId && bn.includes(b.type) && Te(b, $.x, $.y, d.z, S, M));
        l({ ...u, toX: $.x, toY: $.y, hoverId: (k == null ? void 0 : k.id) ?? null });
        return;
      }
      if (u.kind === "bend") {
        const M = i.current, S = M.find((E) => E.id === u.id);
        if (!S) return;
        const k = Gt(S, new Map(M.map((E) => [E.id, E])), M), b = k.end.x - k.start.x, z = k.end.y - k.start.y, Y = Math.hypot(b, z) || 1, X = (k.start.x + k.end.x) / 2, C = (k.start.y + k.end.y) / 2, N = ($.x - X) * (-z / Y) + ($.y - C) * (b / Y);
        s((E) => E.map((L) => L.id === u.id ? { ...L, bend: N } : L));
        return;
      }
      if (u.kind === "orthogonal-segment") {
        const M = i.current, S = M.find((N) => N.id === u.id);
        if (!S) return;
        const k = Gt(S, new Map(M.map((N) => [N.id, N])), M), b = k.routing === "orthogonal" ? k.pathPoints : void 0;
        if (!b || b.length < 2) return;
        const z = b[u.segmentIndex], Y = b[u.segmentIndex + 1];
        if (!z || !Y) return;
        const X = z.x === Y.x ? $.x : $.y, C = Xa(b, u.segmentIndex, X);
        s((N) => N.map((E) => E.id === u.id ? { ...E, routing: "orthogonal", orthogonalVariant: void 0, orthogonalWaypoints: C.slice(1, -1).map((L) => ({ x: L.x, y: L.y })) } : E));
        return;
      }
      if (u.kind === "arrow-endpoint") {
        const M = i.current, S = M.find((C) => C.id === u.id);
        if (!S) return;
        const k = new Map(M.map((C) => [C.id, C])), b = Gt(S, k, M), z = u.endpoint === "start" ? b.end : b.start, Y = [...M].reverse().find((C) => C.id !== S.id && bn.includes(C.type) && Te(C, $.x, $.y, d.z, k, M)), X = Y ? Ce(Y, z.x, z.y) : { x: $.x, y: $.y };
        l({ ...u, hoverId: (Y == null ? void 0 : Y.id) ?? null }), s((C) => C.map((N) => {
          if (N.id !== S.id) return N;
          const E = u.endpoint === "start" ? X : z, L = u.endpoint === "end" ? X : z;
          return {
            ...N,
            x: E.x,
            y: E.y,
            w: L.x - E.x,
            h: L.y - E.y,
            fromId: u.endpoint === "start" ? Y == null ? void 0 : Y.id : N.fromId,
            toId: u.endpoint === "end" ? Y == null ? void 0 : Y.id : N.toId
          };
        }));
        return;
      }
      if (u.kind === "marquee") {
        l({ ...u, curX: $.x, curY: $.y });
        const M = Math.min(u.startX, $.x), S = Math.max(u.startX, $.x), k = Math.min(u.startY, $.y), b = Math.max(u.startY, $.y), z = Math.min(u.screenStartX, c.clientX), Y = Math.max(u.screenStartX, c.clientX), X = Math.min(u.screenStartY, c.clientY), C = Math.max(u.screenStartY, c.clientY), N = /* @__PURE__ */ new Map();
        (v = e.current) == null || v.querySelectorAll("[data-canvas-shape-id]").forEach((L) => {
          const W = L.dataset.canvasShapeId;
          W && N.set(W, L.getBoundingClientRect());
        });
        const E = i.current.filter((L) => {
          if (L.locked) return !1;
          const W = N.get(L.id);
          if (W)
            return W.right >= z && W.left <= Y && W.bottom >= X && W.top <= C;
          const nt = yt(L);
          return nt.maxX >= M && nt.minX <= S && nt.maxY >= k && nt.minY <= b;
        }).map((L) => L.id);
        w(x(new Set(E)));
        return;
      }
      if (u.kind === "lasso") {
        const M = 2 / Math.max(d.z, 0.1);
        let S = u.points;
        for (const k of fr(c)) {
          const b = f(k.clientX, k.clientY), z = S[S.length - 1];
          (!z || Math.hypot(b.x - z.x, b.y - z.y) >= M) && (S = [...S, b]);
        }
        S !== u.points && l({ ...u, points: S });
        return;
      }
      if (u.kind === "move") {
        let M = $.x - u.startX, S = $.y - u.startY;
        const k = u.origin;
        if (t) {
          const b = (() => {
            let X = 1 / 0, C = 1 / 0, N = -1 / 0, E = -1 / 0;
            return k.forEach((L) => {
              const W = yt({ ...L, x: L.x + M, y: L.y + S });
              X = Math.min(X, W.minX), C = Math.min(C, W.minY), N = Math.max(N, W.maxX), E = Math.max(E, W.maxY);
            }), { minX: X, minY: C, maxX: N, maxY: E };
          })(), z = i.current.filter((X) => !k.has(X.id)), Y = ss(b, z, d.z);
          M += Y.dx, S += Y.dy, g(Y.guides);
        } else
          g([]);
        s((b) => b.map((z) => {
          var X;
          const Y = k.get(z.id);
          return Y ? {
            ...z,
            x: Y.x + M,
            y: Y.y + S,
            points: (X = Y.points) == null ? void 0 : X.map(([C, N]) => [C + M, N + S]),
            ...Y.type === "arrow" && Y.orthogonalWaypoints ? { orthogonalWaypoints: Y.orthogonalWaypoints.map((C) => ({ x: C.x + M, y: C.y + S })) } : {}
          } : z;
        }));
        return;
      }
      if (u.kind === "drawing") {
        if (u.pointerId !== c.pointerId) return;
        m.move(c);
        return;
      }
      if (u.kind === "creating") {
        s((M) => M.map((S) => S.id === u.id ? { ...S, w: $.x - u.startX, h: $.y - u.startY } : S));
        return;
      }
      if (u.kind === "rotate") {
        const M = i.current.find((z) => z.id === u.id);
        if (!M) return;
        const S = Ut(M), k = Math.atan2($.y - S.y, $.x - S.x);
        let b = u.startRotation + (k - u.startAngle);
        c.shiftKey && (b = Math.round(b / (Math.PI / 12)) * (Math.PI / 12)), s((z) => z.map((Y) => Y.id === u.id ? { ...Y, rotation: b } : Y));
        return;
      }
      if (u.kind === "rotate-selection") {
        const { pivot: M } = u;
        let S = Math.atan2($.y - M.y, $.x - M.x) - u.startAngle;
        c.shiftKey && (S = Math.round(S / (Math.PI / 12)) * (Math.PI / 12));
        const k = new Set(u.ids), b = new Map(dr(u.start, k, S, M).filter((z, Y) => z !== u.start[Y]).map((z) => [z.id, z]));
        s((z) => z.map((Y) => b.get(Y.id) ?? Y));
        return;
      }
      if (u.kind === "resize") {
        const { start: M, handle: S } = u, k = yn(M, $.x, $.y);
        s((b) => b.map((z) => {
          if (z.id !== M.id) return z;
          let { x: Y, y: X, w: C, h: N } = M;
          if (S.includes("e") && (C = Math.max(20, k.x - M.x)), S.includes("s") && (N = Math.max(20, k.y - M.y)), S.includes("w")) {
            const E = M.x + M.w;
            Y = Math.min(k.x, E - 20), C = E - Y;
          }
          if (S.includes("n")) {
            const E = M.y + M.h;
            X = Math.min(k.y, E - 20), N = E - X;
          }
          return { ...z, x: Y, y: X, w: C, h: N, manualSize: z.type === "text" ? !0 : z.manualSize };
        }));
      }
    };
    return window.addEventListener("pointermove", y), () => {
      window.removeEventListener("pointermove", y);
    };
  }, [
    l,
    o,
    e,
    m,
    x,
    r,
    t,
    n,
    w,
    i,
    f
  ]);
}
function Hc(t) {
  Bc(t), Ac(t);
}
function Kc(t) {
  const e = st(t);
  e.current = t;
  const n = st([]), r = st([]), o = st(null), i = st(null), a = st(null), s = ee(() => {
    const p = () => {
      const f = e.current;
      Sn(
        f.liveStrokeCanvasRef.current,
        f.pendingDrawsRef.current,
        f.activeDrawRef.current,
        f.cameraRef.current,
        window.devicePixelRatio || 1
      );
    }, g = () => {
      o.current !== null && cancelAnimationFrame(o.current), o.current = null;
    }, l = () => {
      var u;
      const f = e.current, m = f.activeDrawRef.current, y = n.current.splice(0), c = r.current.splice(0);
      (m == null ? void 0 : m.id) === ((u = a.current) == null ? void 0 : u.shapeId) && (m != null && m.points) && vo(
        m.points,
        y,
        f.cameraRef.current.z,
        m.type === "draw" ? m.inkStyle : void 0,
        m.pressures,
        c
      );
    }, w = () => {
      i.current = null;
      const f = e.current, m = f.pendingDrawsRef.current.filter((y) => !f.queuedDrawIdsRef.current.has(y.id));
      if (m.length !== 0) {
        for (const y of m) f.queuedDrawIdsRef.current.add(y.id);
        f.commitDrawBatch(m);
      }
    };
    return {
      start(f, m) {
        g(), n.current = [], r.current = [], a.current = { shapeId: f.id, pointerId: m.pointerId, raw: !1 }, e.current.activeDrawRef.current = f, e.current.applyInteraction({ kind: "drawing", id: f.id, pointerId: m.pointerId }), p();
      },
      move(f) {
        const m = e.current, y = a.current, c = m.activeDrawRef.current;
        if (!(!y || y.pointerId !== f.pointerId || (c == null ? void 0 : c.id) !== y.shapeId || !c.points || m.interactionRef.current.kind !== "drawing")) {
          if (f.type === "pointerrawupdate") {
            if (wr()) return;
            y.raw = !0;
          } else if (y.raw)
            return;
          if (f.shiftKey) {
            g(), n.current = [], r.current = [];
            const u = m.toPage(f.clientX, f.clientY);
            c.points = [c.points[0], [u.x, u.y]], c.pressures && (c.pressures = [c.pressures[0], c.pressures[c.pressures.length - 1]]), p();
            return;
          }
          for (const u of fr(f)) {
            const d = m.toPage(u.clientX, u.clientY);
            n.current.push([d.x, d.y]), r.current.push(u.pointerType === "pen" && u.pressure > 0 ? u.pressure : Number.NaN);
          }
          o.current === null && (o.current = requestAnimationFrame(() => {
            o.current = null, l(), p();
          }));
        }
      },
      finish: (f, m = !1) => {
        const y = a.current;
        if (f && (y == null ? void 0 : y.pointerId) !== f.pointerId) return;
        const c = e.current;
        g(), l();
        const u = c.activeDrawRef.current;
        if (y && (u == null ? void 0 : u.id) === y.shapeId && u.points) {
          if ((f == null ? void 0 : f.type) === "pointerup" && Number.isFinite(f.clientX) && Number.isFinite(f.clientY)) {
            const d = c.toPage(f.clientX, f.clientY);
            vo(
              u.points,
              [[d.x, d.y]],
              c.cameraRef.current.z,
              u.type === "draw" ? u.inkStyle : void 0,
              u.pressures,
              [Number.NaN]
            );
          }
          c.pendingDrawsRef.current.push(Dc(u)), c.activeDrawRef.current = null, c.pointers.current.delete(y.pointerId), c.interactionRef.current.kind === "drawing" && c.applyInteraction({ kind: "none" }), p();
        }
        a.current = null, m ? (i.current !== null && cancelAnimationFrame(i.current), w()) : i.current === null && (i.current = requestAnimationFrame(w));
      },
      cancel() {
        var y;
        g(), n.current = [], r.current = [];
        const f = e.current, m = a.current;
        m && ((y = f.activeDrawRef.current) == null ? void 0 : y.id) === m.shapeId && (f.activeDrawRef.current = null, f.pointers.current.delete(m.pointerId), f.interactionRef.current.kind === "drawing" && f.applyInteraction({ kind: "none" }), p()), a.current = null;
      }
    };
  }, []);
  return zt(() => {
    const p = t.containerRef.current, g = (f) => {
      f.target === p && e.current.pointers.current.has(f.pointerId) && !(p != null && p.hasPointerCapture(f.pointerId)) && s.finish(f);
    }, l = () => {
      s.finish(void 0, !0);
      const f = e.current;
      f.interactionRef.current.kind === "pinch" && f.applyInteraction({ kind: "none" }), f.interactionRef.current.kind === "none" && f.pointers.current.clear();
    }, w = () => {
      document.visibilityState === "hidden" && l();
    }, x = (f) => {
      f.key === "Escape" && a.current && f.target instanceof Node && (p != null && p.contains(f.target)) && (f.preventDefault(), s.cancel());
    };
    return window.addEventListener("pointerrawupdate", s.move), window.addEventListener("blur", l), window.addEventListener("keydown", x), document.addEventListener("visibilitychange", w), p == null || p.addEventListener("lostpointercapture", g), () => {
      window.removeEventListener("pointerrawupdate", s.move), window.removeEventListener("blur", l), window.removeEventListener("keydown", x), document.removeEventListener("visibilitychange", w), p == null || p.removeEventListener("lostpointercapture", g), o.current !== null && cancelAnimationFrame(o.current), i.current !== null && cancelAnimationFrame(i.current), o.current = null, i.current = null, n.current = [], a.current = null;
    };
  }, [s, t.containerRef]), s;
}
function jc({ containerRef: t, penModeRef: e, toolRef: n }) {
  zt(() => {
    const r = t.current;
    if (!r) return;
    const o = r.ownerDocument, i = o.defaultView, a = /* @__PURE__ */ new Set(), s = (l) => {
      const w = Array.from(l.changedTouches), x = l.type !== "touchstart" && w.some((d) => a.has(d.identifier));
      if (l.type !== "touchstart")
        for (const d of w) a.delete(d.identifier);
      if (l.type === "touchcancel") return;
      const f = l.target instanceof Element ? l.target : null;
      if (f != null && f.closest("button, input, textarea, select, a, [data-canvas-inspector], [data-canvas-pen-palette]")) return;
      const m = n.current, y = m === "draw" || m === "highlighter" || m === "eraser", c = w.some((d) => d.touchType === "stylus"), u = l.type === "touchstart" && wr() && m !== "note" && m !== "text" && !(f != null && f.closest('[contenteditable="true"]')) && w.some((d) => {
        const $ = d.radiusX || 0;
        return d.clientX - $ < 10 || d.clientX + $ > ((i == null ? void 0 : i.innerWidth) ?? 1 / 0) - 10;
      });
      if (!(!x && !e.current && !y && !c && !u)) {
        if (l.type === "touchstart")
          for (const d of w)
            Number.isFinite(d.identifier) && a.add(d.identifier);
        l.cancelable && l.preventDefault();
      }
    }, p = (l) => {
      const w = l.target instanceof Node && r.contains(l.target), x = o.activeElement && r.contains(o.activeElement);
      (w || x) && l.cancelable && l.preventDefault();
    }, g = { passive: !1, capture: !0 };
    for (const l of ["touchstart", "touchend", "touchcancel"])
      r.addEventListener(l, s, g);
    for (const l of ["gesturestart", "gesturechange", "gestureend"])
      o.addEventListener(l, p, g);
    return () => {
      for (const l of ["touchstart", "touchend", "touchcancel"])
        r.removeEventListener(l, s, !0);
      for (const l of ["gesturestart", "gesturechange", "gestureend"])
        o.removeEventListener(l, p, !0);
    };
  }, [t, e, n]);
}
function Uc({
  containerRef: t,
  editorRef: e,
  pointers: n,
  interactionRef: r,
  editingIdRef: o,
  cameraRef: i,
  shapesRef: a,
  selectedRef: s,
  toolRef: p,
  penModeRef: g,
  activeColorRef: l,
  drawColorRef: w,
  drawCustomColorRef: x,
  drawStrokeWidth: f,
  drawInkStyle: m,
  eraserSettings: y,
  objectSnapEnabled: c,
  camera: u,
  shapes: d,
  selected: $,
  isSpaceDown: h,
  textualTypes: v,
  setCamera: M,
  setShapes: S,
  setEditingId: k,
  setEraserPos: b,
  setGuides: z,
  setAnnouncement: Y,
  applyInteraction: X,
  selectNow: C,
  beginHistory: N,
  endHistory: E,
  cancelHistory: L,
  commit: W,
  onToolChange: nt,
  expandToGroups: D,
  toPage: A,
  createId: F,
  liveStrokeCanvasRef: j,
  activeDrawRef: et,
  pendingDrawsRef: T,
  queuedDrawIdsRef: U,
  commitDrawBatch: Z,
  setIsPenMode: V
}) {
  jc({ containerRef: t, penModeRef: g, toolRef: p });
  const q = Kc({
    containerRef: t,
    pointers: n,
    interactionRef: r,
    cameraRef: i,
    toPage: A,
    applyInteraction: X,
    liveStrokeCanvasRef: j,
    activeDrawRef: et,
    pendingDrawsRef: T,
    queuedDrawIdsRef: U,
    commitDrawBatch: Z
  }), ot = _c({
    drawing: q,
    containerRef: t,
    editorRef: e,
    pointers: n,
    interactionRef: r,
    editingIdRef: o,
    cameraRef: i,
    shapesRef: a,
    selectedRef: s,
    toolRef: p,
    penModeRef: g,
    activeColorRef: l,
    drawColorRef: w,
    drawCustomColorRef: x,
    drawStrokeWidth: f,
    drawInkStyle: m,
    eraserSettings: y,
    camera: u,
    shapes: d,
    selected: $,
    isSpaceDown: h,
    textualTypes: v,
    setShapes: S,
    setEditingId: k,
    applyInteraction: X,
    selectNow: C,
    beginHistory: N,
    cancelHistory: L,
    commit: W,
    onToolChange: nt,
    expandToGroups: D,
    toPage: A,
    createId: F,
    liveStrokeCanvasRef: j,
    activeDrawRef: et,
    pendingDrawsRef: T,
    setIsPenMode: V
  });
  return Hc({
    objectSnapEnabled: c,
    drawing: q,
    containerRef: t,
    pointers: n,
    interactionRef: r,
    cameraRef: i,
    shapesRef: a,
    setCamera: M,
    setShapes: S,
    setEditingId: k,
    setEraserPos: b,
    setGuides: z,
    setAnnouncement: Y,
    applyInteraction: X,
    selectNow: C,
    endHistory: E,
    commit: W,
    onToolChange: nt,
    expandToGroups: D,
    toPage: A,
    createId: F
  }), ot;
}
function Rc(t) {
  Yc(t);
  const e = ee(() => ({
    get current() {
      return t.toolRef.current === "highlighter" ? "draw" : t.toolRef.current;
    },
    set current(n) {
      t.toolRef.current = n;
    }
  }), [t.toolRef]);
  return Ec({ ...t, toolRef: e }), Uc(t);
}
function Gc({
  isDarkMode: t,
  tool: e,
  isSpaceDown: n,
  interaction: r,
  zoom: o
}) {
  const i = n || r.kind === "pan" ? "grabbing" : e === "hand" ? "grab" : e === "draw" || e === "lasso" ? "crosshair" : e === "eraser" ? "cell" : e === "select" ? "default" : "crosshair", a = t ? tt.gridDark : tt.gridLight, s = 40 * o;
  return { cursor: i, gridColor: a, gridSize: s, strokeColorOf: (g) => g.strokeColor ? en(g) : g.color ? vt[g.color].border : t ? "var(--canvas-slate-200)" : tt.ink };
}
const Me = { width: 180, height: 120 };
function Vc({ shapes: t, camera: e, isDarkMode: n, viewSize: r, onCenter: o }) {
  const i = st(null), a = st(!1), s = (u) => {
    const d = yt(u);
    return { x: d.minX, y: d.minY, width: d.maxX - d.minX, height: d.maxY - d.minY };
  }, p = t.length > 0 ? t.map(s).reduce((u, d) => ({
    x: Math.min(u.x, d.x),
    y: Math.min(u.y, d.y),
    width: Math.max(u.x + u.width, d.x + d.width) - Math.min(u.x, d.x),
    height: Math.max(u.y + u.height, d.y + d.height) - Math.min(u.y, d.y)
  })) : { x: 0, y: 0, width: 0, height: 0 }, g = {
    x: e.x,
    y: e.y,
    width: r.width / e.z,
    height: r.height / e.z
  }, l = ta(p, g, Me), w = (u) => {
    const d = i.current;
    if (!d) return null;
    const $ = d.getBoundingClientRect(), h = $.width > 0 ? Me.width / $.width : 1, v = $.height > 0 ? Me.height / $.height : 1;
    return l.toWorld({
      x: (u.clientX - $.left) * h,
      y: (u.clientY - $.top) * v
    });
  }, x = (u) => {
    u.stopPropagation(), u.preventDefault(), a.current = !0;
    try {
      u.currentTarget.setPointerCapture(u.pointerId);
    } catch {
    }
    const d = w(u);
    d && o(d);
  }, f = (u) => {
    if (!a.current) return;
    u.stopPropagation();
    const d = w(u);
    d && o(d);
  }, m = (u) => {
    u.stopPropagation(), a.current = !1;
  }, y = l.toMinimap(g);
  return /* @__PURE__ */ I(
    "div",
    {
      ref: i,
      "data-canvas-minimap": "true",
      role: "presentation",
      className: `absolute z-30 border rounded-lg overflow-hidden shadow-md cursor-crosshair ${n ? "bg-slate-900/90 border-slate-700" : "bg-white/90 border-slate-300"}`,
      style: { right: 12, bottom: 12, width: Me.width, height: Me.height },
      onPointerDown: x,
      onPointerMove: f,
      onPointerUp: m,
      onClick: (u) => u.stopPropagation(),
      children: /* @__PURE__ */ H("svg", { width: Me.width, height: Me.height, className: "block", children: [
        t.map((u) => {
          const d = s(u), $ = l.toMinimap(d), h = u.color ? vt[u.color].bg : tt.marqueeFill;
          return /* @__PURE__ */ I(
            "rect",
            {
              "data-canvas-minimap-shape": u.id,
              x: $.x,
              y: $.y,
              width: Math.max(1.5, $.width),
              height: Math.max(1.5, $.height),
              fill: h,
              stroke: n ? "#475569" : "#94a3b8",
              strokeWidth: 0.5,
              rx: 1
            },
            u.id
          );
        }),
        /* @__PURE__ */ I(
          "rect",
          {
            "data-canvas-minimap-view": "true",
            x: y.x,
            y: y.y,
            width: Math.max(2, y.width),
            height: Math.max(2, y.height),
            fill: "none",
            stroke: tt.blue,
            strokeWidth: 1.2
          }
        )
      ] })
    }
  );
}
if (typeof document < "u" && !document.querySelector("style[data-invoicex-canvas]")) {
  const t = document.createElement("style");
  t.setAttribute("data-invoicex-canvas", ""), t.textContent = $a, document.head.appendChild(t);
}
const Se = 0.1, se = 4, wo = ["note", "card", "text", "rect", "ellipse", "triangle", "diamond", "hexagon", "star", "frame", "arrow"];
function di(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function bo(t, e, n) {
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
        return di(r);
    }
  });
}
function tr(t, e, n) {
  return t.map((r) => e.has(r.id) && r.type === "draw" && !r.locked ? { ...r, ...n } : r);
}
function qc(t, e) {
  const n = Math.min(...t.map((s) => s.x)), r = Math.min(...t.map((s) => s.y)), o = Math.max(...t.map((s) => s.x + s.w)), i = Math.max(...t.map((s) => s.y + s.h)), a = Math.max(1, e.split(`
`).length);
  return { x: n, y: r, w: Math.max(120, o - n), h: Math.max(44, Math.min(i - r, a * 40)) };
}
function er(t = "s") {
  return `${t}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}
const nl = Ui(function({
  boardIdentity: e = "standalone",
  isDarkMode: n,
  tool: r,
  activeColor: o,
  defaultActiveColor: i,
  onActiveColorChange: a,
  drawStrokeWidth: s,
  onDrawStrokeWidthChange: p,
  onToolChange: g,
  onDirty: l,
  onZoomChange: w,
  onSelectionChange: x,
  shapes: f,
  onShapesChange: m,
  peerCursors: y,
  onLocalCursor: c,
  renderDiagram: u,
  onRecognizeHandwriting: d,
  drawInkStyle: $,
  onDrawInkStyleChange: h,
  objectSnapEnabled: v,
  onObjectSnapEnabledChange: M,
  showGrid: S,
  onShowGridChange: k,
  showMinimap: b,
  onShowMinimapChange: z
}, Y) {
  var Yr, Nr, Pr, Er;
  const {
    drawInkStyle: X,
    objectSnapEnabled: C,
    showGrid: N,
    minimapEnabled: E,
    eraserSettings: L,
    selectInkStyle: W,
    selectObjectSnap: nt,
    selectMinimap: D,
    selectEraserSettings: A
  } = rc({
    drawInkStyle: $,
    onDrawInkStyleChange: h,
    objectSnapEnabled: v,
    onObjectSnapEnabledChange: M,
    showGrid: S,
    onShowGridChange: k,
    showMinimap: b,
    onShowMinimapChange: z
  }), {
    containerRef: F,
    editorRef: j,
    setLocalShapes: et,
    controlled: T,
    shapes: U,
    setShapes: Z,
    camera: V,
    setCamera: q,
    cameraRef: ot,
    selected: ct,
    selectedRef: O,
    editingId: ut,
    setEditingId: P,
    editingIdRef: K,
    interaction: G,
    interactionRef: ft,
    applyInteraction: $t,
    isSpaceDown: mt,
    setIsSpaceDown: at,
    guides: pt,
    setGuides: J,
    announcement: Wt,
    setAnnouncement: Xt,
    showInspectorPalette: ze,
    setShowInspectorPalette: It,
    eraserPos: le,
    setEraserPos: Ie,
    isPenMode: re,
    setIsPenMode: kt,
    penModeRef: Yt,
    setActiveColor: Tt,
    activeColorRef: Et,
    drawColor: oe,
    setDrawColor: Ot,
    drawColorRef: Xe,
    drawCustomColorRef: Mt,
    drawCustomColor: Vt,
    setDrawCustomColor: At,
    drawStrokeWidth: Rt,
    setDrawStrokeWidth: Oe,
    installedFontFamilies: Nn,
    pointers: ue,
    past: nn,
    future: Pn,
    selectNow: de,
    commit: Lt,
    deleteSelection: Ye,
    beginHistory: _e,
    endHistory: br,
    cancelHistory: rn,
    toPage: Ne,
    viewportCentre: on,
    expandToGroups: En,
    toolRef: an,
    shapesRef: gt,
    liveStrokeCanvasRef: he,
    activeDrawRef: we,
    pendingDrawsRef: ie,
    queuedDrawIdsRef: Ae,
    commitDrawBatch: B
  } = cc({
    boardIdentity: e,
    tool: r,
    activeColor: o,
    defaultActiveColor: i,
    onActiveColorChange: a,
    controlledShapes: f,
    onShapesChange: m,
    onDirty: l,
    defaultDrawStrokeWidth: s
  }), Q = dt.useRef(s);
  dt.useEffect(() => {
    s === void 0 || Q.current === s || (Q.current = s, Oe(s));
  }, [s, Oe]);
  const rt = dt.useRef(p);
  rt.current = p, dt.useEffect(() => {
    var _;
    (_ = rt.current) == null || _.call(rt, Rt);
  }, [Rt]);
  const ht = dt.useRef(null), [qt, ae] = dt.useState(!1), [Be, hi] = dt.useState(""), [Ln, Tn] = dt.useState(-1), kr = dt.useRef(null), He = dt.useMemo(() => Mc(U, Be), [U, Be]);
  dt.useEffect(() => {
    var _;
    qt && ((_ = kr.current) == null || _.focus());
  }, [qt]);
  const fe = () => {
    var it;
    const _ = (it = F.current) == null ? void 0 : it.getBoundingClientRect();
    return { width: (_ == null ? void 0 : _.width) ?? 0, height: (_ == null ? void 0 : _.height) ?? 0 };
  }, Mr = dt.useCallback((_, it) => {
    if (it.length === 0) return;
    const R = (_ % it.length + it.length) % it.length;
    Tn(R);
    const xt = it[R];
    de(/* @__PURE__ */ new Set([xt]));
    const bt = gt.current.find((je) => je.id === xt);
    if (!bt) return;
    const { width: _t, height: Ft } = fe();
    if (_t <= 0 || Ft <= 0) return;
    const wt = yt(bt), Ct = Math.min(
      1,
      ot.current.z,
      Math.max(Se, Math.min(_t / (wt.maxX - wt.minX + 160), Ft / (wt.maxY - wt.minY + 160)))
    );
    q(Qn(
      { x: (wt.minX + wt.maxX) / 2, y: (wt.minY + wt.maxY) / 2 },
      _t,
      Ft,
      Ct
    )), Xt(`${xt}로 이동`);
  }, [ot, de, Xt, q, gt]), fi = dt.useCallback((_) => {
    Mr(Ln + _, He);
  }, [Ln, He, Mr]), Sr = dt.useCallback(() => {
    var _;
    ae(!1), (_ = F.current) == null || _.focus();
  }, [F]), Fn = dt.useCallback(() => {
    const _ = mn(gt.current), { width: it, height: R } = fe();
    !_ || it <= 0 || R <= 0 || q(qe(_, it, R, Se, se));
  }, [q, gt]), Dn = dt.useCallback(() => {
    const _ = O.current, it = mn(gt.current.filter((bt) => _.has(bt.id))), { width: R, height: xt } = fe();
    !it || R <= 0 || xt <= 0 || q(qe(it, R, xt, Se, se));
  }, [O, q, gt]), Wn = dt.useCallback(() => {
    const { width: _, height: it } = fe(), R = ot.current, xt = R.x + _ / 2 / R.z, bt = R.y + it / 2 / R.z;
    q({ x: xt - _ / 2 / se, y: bt - it / 2 / se, z: se });
  }, [ot, q]), xi = dt.useCallback((_) => {
    const it = O.current, R = gt.current, { width: xt, height: bt } = fe();
    if (R.length === 0 || xt <= 0 || bt <= 0) return;
    const _t = qe(mn(R), xt, bt, Se, se).z, Ft = mn(R.filter((je) => it.has(je.id))), wt = Ft ? qe(Ft, xt, bt, Se, se).z : null, Ct = ea(ot.current.z, _t, wt, _);
    Ct && (Ct === "all" ? Fn() : Ct === "selection" ? Dn() : Wn());
  }, [ot, Fn, Dn, O, gt, Wn]), mi = dt.useCallback((_) => {
    const it = gt.current.find((_t) => _t.id === _), { width: R, height: xt } = fe();
    if (!it || R <= 0 || xt <= 0) return;
    const bt = yt(it);
    kc(bt, ot.current, R, xt) || q(Qn(
      { x: (bt.minX + bt.maxX) / 2, y: (bt.minY + bt.maxY) / 2 },
      R,
      xt,
      ot.current.z
    ));
  }, [ot, q, gt]), pi = dt.useCallback((_) => {
    const { width: it, height: R } = fe();
    it <= 0 || R <= 0 || q(Qn(_, it, R, ot.current.z));
  }, [ot, q]), $r = dt.useRef(void 0);
  $r.current = {
    openFind: () => {
      Tn(-1), ae(!0);
    },
    fitAll: Fn,
    fitSelection: Dn,
    zoomMax: Wn,
    smartZoom: xi,
    revealShape: mi
  }, ce(() => {
    const _ = he.current, it = F.current;
    if (!_ || !it) return;
    const R = () => {
      const bt = Wc(_, it.clientWidth, it.clientHeight, window.devicePixelRatio || 1), _t = new Set(U.map((Ft) => Ft.id));
      ie.current = ie.current.filter((Ft) => !_t.has(Ft.id));
      for (const Ft of _t) Ae.current.delete(Ft);
      Sn(_, ie.current, we.current, ot.current, bt);
    };
    if (R(), typeof ResizeObserver > "u")
      return window.addEventListener("resize", R), () => window.removeEventListener("resize", R);
    const xt = new ResizeObserver(R);
    return xt.observe(it), window.addEventListener("resize", R), () => {
      xt.disconnect(), window.removeEventListener("resize", R);
    };
  }, [we, V, ot, F, he, ie, Ae, U]);
  const On = bc({
    containerRef: F,
    shapesRef: gt,
    clipboardRef: ht,
    selectedRef: O,
    commit: Lt,
    deleteSelection: Ye,
    selectNow: de,
    setAnnouncement: Xt,
    createId: er,
    viewportCentre: on
  }), {
    inspectorSelection: sn,
    inspectorShape: Ke,
    hoveredShapeId: gi,
    onContainerPointerMove: vi,
    onContainerPointerLeave: yi
  } = lc({
    containerRef: F,
    camera: V,
    interactionRef: ft,
    toolRef: an,
    pointers: ue,
    shapesRef: gt,
    setCamera: q,
    minZoom: Se,
    maxZoom: se,
    shapes: U,
    selected: ct,
    editingId: ut,
    textualTypes: wo,
    onZoomChange: w,
    onSelectionChange: x,
    onLocalCursor: c,
    toPage: Ne
  }), [Cr, _n] = dt.useState(!1);
  dt.useEffect(() => {
    Ke || _n(!1);
  }, [Ke]);
  const An = dt.useCallback((_) => {
    const it = new Set(O.current);
    it.size !== 0 && Lt((R) => bo(R, it, _));
  }, [Lt, O]), wi = dt.useCallback((_) => {
    Oe(_), An(_);
  }, [An]), bi = dt.useCallback((_) => {
    Ot(_);
    const it = new Set(
      gt.current.filter((R) => R.type === "draw" && O.current.has(R.id)).map((R) => R.id)
    );
    it.size > 0 && Lt((R) => tr(R, it, { color: _, strokeColor: void 0 }));
  }, [Lt, O, Ot, gt]), ki = dt.useCallback((_) => {
    At(_);
    const it = new Set(
      gt.current.filter((R) => R.type === "draw" && O.current.has(R.id)).map((R) => R.id)
    );
    it.size > 0 && Lt((R) => tr(R, it, { strokeColor: _ }));
  }, [Lt, O, At, gt]), [Bn, zr] = dt.useState(!1), Mi = dt.useCallback(async () => {
    if (!d || Bn) return;
    const _ = new Set(gt.current.filter((R) => R.type === "draw" && !R.locked && O.current.has(R.id)).map((R) => R.id));
    if (_.size === 0) return;
    const it = gt.current.filter((R) => _.has(R.id));
    zr(!0), Xt("손글씨 인식 중…");
    try {
      const R = await hr(() => ui(gt.current, _, !1));
      if (!R) {
        Xt("손글씨 이미지를 만들지 못했습니다");
        return;
      }
      const xt = (await d(R)).trim();
      if (!xt) {
        Xt("인식된 글자가 없습니다");
        return;
      }
      const bt = { id: er(), type: "text", ...qc(it, xt), text: xt };
      Lt((_t) => [..._t.filter((Ft) => !_.has(Ft.id)), bt]), de(/* @__PURE__ */ new Set([bt.id])), Xt("글자로 변환됨");
    } catch {
      Xt("손글씨를 인식하지 못했습니다");
    } finally {
      zr(!1);
    }
  }, [Lt, d, Bn, de, O, Xt, gt]), {
    onPointerDown: Si,
    onResizeHandleDown: $i,
    onRotateHandleDown: Ci,
    onSelectionRotateHandleDown: zi,
    onConnectHandleDown: Ii,
    onBendHandleDown: Xi,
    onOrthogonalSegmentHandleDown: Yi,
    onArrowEndpointDown: Ni
  } = Rc({
    ref: Y,
    containerRef: F,
    viewActionsRef: $r,
    editorRef: j,
    pointers: ue,
    interactionRef: ft,
    cameraRef: ot,
    shapesRef: gt,
    toolRef: an,
    penModeRef: Yt,
    activeColorRef: Et,
    drawColorRef: Xe,
    drawCustomColorRef: Mt,
    setDrawColor: Ot,
    setActiveColor: Tt,
    drawStrokeWidth: Rt,
    drawInkStyle: X,
    eraserSettings: L,
    objectSnapEnabled: C,
    setSelectedStrokeWidth: An,
    camera: V,
    shapes: U,
    selected: ct,
    isSpaceDown: mt,
    setCamera: q,
    setShapes: Z,
    setEditingId: P,
    setEraserPos: Ie,
    setGuides: J,
    setAnnouncement: Xt,
    applyInteraction: $t,
    selectNow: de,
    selectionActions: On,
    past: nn,
    future: Pn,
    beginHistory: _e,
    endHistory: br,
    cancelHistory: rn,
    commit: Lt,
    deleteSelection: Ye,
    onDirty: l,
    onToolChange: g,
    controlled: T,
    isDarkMode: n,
    minZoom: Se,
    maxZoom: se,
    textualTypes: wo,
    selectedRef: O,
    editingIdRef: K,
    setIsSpaceDown: at,
    viewportCentre: on,
    setLocalShapes: et,
    expandToGroups: En,
    toPage: Ne,
    createId: er,
    liveStrokeCanvasRef: he,
    activeDrawRef: we,
    pendingDrawsRef: ie,
    queuedDrawIdsRef: Ae,
    commitDrawBatch: B,
    setIsPenMode: kt
  }), { cursor: Pi, gridColor: Ei, gridSize: Ir, strokeColorOf: Li } = Gc({
    isDarkMode: n,
    tool: r === "highlighter" ? "draw" : r,
    isSpaceDown: mt,
    interaction: G,
    zoom: V.z
  }), Hn = (_) => {
    const it = O.current, R = K.current, xt = new Set(it);
    if (R && xt.add(R), xt.size === 0) return;
    const bt = "strokeWidth" in _, _t = Object.keys(_).every((wt) => wt === "color" || wt === "fillColor" || wt === "strokeColor" || wt === "strokeWidth");
    if (sn.length > 0 && sn.every((wt) => wt.type === "draw") && _t) {
      const wt = "color" in _ ? _.color : void 0, Ct = "strokeWidth" in _ ? _.strokeWidth : void 0;
      Lt((je) => tr(je, xt, {
        ...wt !== void 0 ? { color: wt } : {},
        ...Ct !== void 0 ? { strokeWidth: Ct } : {},
        // An explicit `strokeColor: undefined` clears the wheel colour.
        ..."strokeColor" in _ ? { strokeColor: _.strokeColor } : {}
      }));
      return;
    }
    if (bt) {
      const wt = _.strokeWidth;
      if (wt !== void 0 && Object.keys(_).length === 1) {
        Lt((Ct) => bo(Ct, xt, wt));
        return;
      }
    }
    Lt((wt) => wt.map((Ct) => {
      if (!xt.has(Ct.id) || Ct.locked) return Ct;
      if (!bt) return { ...Ct, ..._ };
      switch (Ct.type) {
        case "arrow":
        case "frame":
        case "rect":
        case "ellipse":
        case "triangle":
        case "diamond":
        case "hexagon":
        case "star":
          return { ...Ct, ..._ };
        case "note":
        case "card":
        case "text":
        case "image":
          return Ct;
        case "draw":
          return { ...Ct, ..._ };
        default:
          return di(Ct);
      }
    }));
  }, {
    commitEditorHtml: Ti,
    applyFormat: Fi,
    applyList: Di,
    onEditorKeyDown: Wi,
    applyCustomFontFamily: Oi
  } = ec({
    editorRef: j,
    editingId: ut,
    setShapes: Z,
    setAnnouncement: Xt,
    onDirty: l,
    patchSelected: Hn
  }), { renderEditor: _i, renderShapeBody: Ai } = Qs({
    camera: V,
    editingId: ut,
    isDarkMode: n,
    editorRef: j,
    commitEditorHtml: Ti,
    onEditorKeyDown: Wi,
    setShapes: Z,
    onDirty: l,
    renderDiagram: u
  }), Bi = G.kind === "marquee" ? G : null, Hi = G.kind === "lasso" ? G : null, Ki = dt.useCallback(() => {
    var _;
    ue.current.clear(), we.current = null, $t({ kind: "none" }), Sn(
      he.current,
      ie.current,
      null,
      ot.current,
      window.devicePixelRatio || 1
    ), kt(!1), g("select"), (_ = F.current) == null || _.focus();
  }, [
    we,
    $t,
    ot,
    F,
    he,
    g,
    ie,
    ue,
    kt
  ]), { shapeById: Xr, visiblePaintOrder: Kn } = tc({
    containerRef: F,
    shapesRef: gt,
    shapes: U,
    camera: V,
    selected: ct,
    editingId: ut,
    boardIdentity: e
  });
  return /* @__PURE__ */ H(
    "div",
    {
      ref: F,
      onPointerDown: Si,
      onPointerMove: vi,
      onPointerLeave: yi,
      role: "application",
      "data-canvas-board-id": e,
      "data-canvas-active-tool": r,
      "data-canvas-pen-mode": re ? "true" : "false",
      "data-canvas-camera-x": V.x,
      "data-canvas-camera-y": V.y,
      "data-canvas-camera-z": V.z,
      "aria-label": "무한 캔버스. Tab으로 개체 이동, Enter로 편집, 방향키로 위치 조정.",
      tabIndex: 0,
      className: "invoicex-canvas absolute inset-0 overflow-hidden touch-none select-none focus:outline-none",
      style: {
        userSelect: "none",
        WebkitUserSelect: "none",
        WebkitTouchCallout: "none",
        cursor: Pi,
        background: n ? tt.canvasDark : tt.canvasLight,
        backgroundImage: N ? `radial-gradient(${Ei} 1px, transparent 1px)` : "none",
        backgroundSize: `${Ir}px ${Ir}px`,
        backgroundPosition: `${-V.x * V.z}px ${-V.y * V.z}px`
      },
      children: [
        /* @__PURE__ */ I("style", { children: '.invoicex-canvas .canvas-rich-text ul,.invoicex-canvas .canvas-rich-text ol{margin:0;padding-left:0;list-style:none}.invoicex-canvas .canvas-rich-text ul>li::before{content:"• "}.invoicex-canvas .canvas-rich-text ul[data-list-style="dash"]>li::before{content:"– "}.invoicex-canvas .canvas-rich-text ol{counter-reset:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li{counter-increment:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li::before{content:counter(canvas-list-item) ". "}' }),
        /* @__PURE__ */ I(
          "div",
          {
            "aria-live": "polite",
            role: "status",
            className: "absolute w-px h-px overflow-hidden whitespace-nowrap",
            style: { clip: "rect(0 0 0 0)", clipPath: "inset(50%)" },
            children: Wt
          }
        ),
        /* @__PURE__ */ H("div", { className: "absolute inset-0", style: { isolation: "isolate", zIndex: 0 }, children: [
          /* @__PURE__ */ I(
            ds,
            {
              visiblePaintOrder: Kn,
              selected: ct,
              shapeById: Xr,
              allShapes: gt.current,
              camera: V,
              interaction: G,
              eraserPos: le,
              eraserRadius: vr[L.size],
              guides: C ? pt : [],
              marquee: Bi,
              lasso: Hi,
              strokeColorOf: Li
            }
          ),
          /* @__PURE__ */ I("canvas", { style: { zIndex: Kn.length + 1 }, ref: he, "aria-hidden": "true", "data-canvas-live-strokes": "true", className: "absolute inset-0 w-full h-full pointer-events-none" }),
          /* @__PURE__ */ I(
            Ns,
            {
              visiblePaintOrder: Kn,
              selected: ct,
              editingId: ut,
              camera: V,
              shapeById: Xr,
              allShapes: gt.current,
              peerCursors: y,
              hoveredShapeId: gi,
              dotsEnabled: r === "select" && G.kind === "none",
              isDarkMode: n,
              renderEditor: _i,
              renderShapeBody: Ai,
              setEditingId: P,
              onBendHandleDown: Xi,
              onOrthogonalSegmentHandleDown: Yi,
              onResizeHandleDown: $i,
              onRotateHandleDown: Ci,
              onSelectionRotateHandleDown: zi,
              onConnectHandleDown: Ii,
              onArrowEndpointDown: Ni
            }
          )
        ] }),
        Ke && (Cr || !!ut) && r !== "draw" && r !== "highlighter" && r !== "eraser" && /* @__PURE__ */ I(
          _s,
          {
            shape: Ke,
            selection: sn,
            selectionActions: On,
            shapes: U,
            camera: V,
            canvasSize: { width: ((Yr = F.current) == null ? void 0 : Yr.clientWidth) ?? 380, height: ((Nr = F.current) == null ? void 0 : Nr.clientHeight) ?? 190 },
            isDarkMode: n,
            editing: !!ut,
            showPalette: ze,
            installedFontFamilies: Nn,
            setShowPalette: It,
            setActiveColor: Tt,
            patchSelected: Hn,
            applyFormat: Fi,
            applyList: Di,
            applyCustomFontFamily: Oi,
            onClose: () => _n(!1)
          }
        ),
        Ke && !Cr && !ut && G.kind === "none" && r !== "draw" && r !== "highlighter" && r !== "eraser" && /* @__PURE__ */ I(
          qs,
          {
            selection: sn,
            selectionActions: On,
            onConvertInk: d ? Mi : void 0,
            convertingInk: Bn,
            camera: V,
            canvasSize: { width: ((Pr = F.current) == null ? void 0 : Pr.clientWidth) ?? 380, height: ((Er = F.current) == null ? void 0 : Er.clientHeight) ?? 190 },
            isDarkMode: n,
            setActiveColor: Tt,
            patchSelected: Hn,
            onOpenInspector: () => _n(!0)
          }
        ),
        re && /* @__PURE__ */ I(Zs, { isDarkMode: n, onExit: Ki }),
        /* @__PURE__ */ I(
          js,
          {
            tool: r,
            activeColor: oe,
            customColor: Vt,
            onSelectCustomColor: ki,
            drawStrokeWidth: Rt,
            drawInkStyle: X,
            objectSnapEnabled: C,
            onSelectInkStyle: W,
            onSelectObjectSnap: nt,
            isDarkMode: n,
            onSelectColor: bi,
            onSelectStrokeWidth: wi,
            onSelectTool: g,
            eraserSettings: L,
            onSelectEraserSettings: A
          }
        ),
        qt && /* @__PURE__ */ H(
          "div",
          {
            "data-canvas-find": "true",
            className: `absolute z-40 top-3 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 rounded-xl border shadow-lg backdrop-blur-sm ${n ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-300 text-slate-800"}`,
            onPointerDown: (_) => _.stopPropagation(),
            onClick: (_) => _.stopPropagation(),
            children: [
              /* @__PURE__ */ I(
                "input",
                {
                  ref: kr,
                  "data-canvas-find-input": "true",
                  type: "text",
                  value: Be,
                  onChange: (_) => {
                    hi(_.target.value), Tn(-1);
                  },
                  onKeyDown: (_) => {
                    _.key === "Enter" ? (_.preventDefault(), fi(_.shiftKey ? -1 : 1)) : _.key === "Escape" && (_.preventDefault(), Sr());
                  },
                  placeholder: "찾기",
                  "aria-label": "캔버스에서 찾기",
                  className: `w-56 bg-transparent outline-none text-sm ${n ? "placeholder-slate-500" : "placeholder-slate-400"}`
                }
              ),
              /* @__PURE__ */ I("span", { "data-canvas-find-count": "true", className: "text-xs opacity-60 tabular-nums min-w-8 text-center", children: He.length === 0 ? "0/0" : `${Math.min(Ln + 1, He.length)}/${He.length}` }),
              /* @__PURE__ */ I(
                "button",
                {
                  type: "button",
                  onClick: Sr,
                  "aria-label": "찾기 닫기",
                  className: "w-6 h-6 rounded text-sm opacity-60 hover:opacity-100",
                  children: "×"
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ H("div", { className: "absolute z-30 right-3 bottom-3 flex flex-col items-end gap-1.5", children: [
          E && U.length > 0 && /* @__PURE__ */ I(
            Vc,
            {
              shapes: U,
              camera: V,
              isDarkMode: n,
              onCenter: pi,
              viewSize: fe()
            }
          ),
          /* @__PURE__ */ I(
            "button",
            {
              type: "button",
              "data-canvas-minimap-toggle": "true",
              onClick: () => D(!E),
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
  vt as CANVAS_COLORS,
  Cn as CANVAS_COLOR_KEYS,
  Qt as CANVAS_FONTS,
  nl as InfiniteCanvas,
  Qi as SHAPE_TOOLS,
  tr as applySelectedDrawStyle,
  bo as applySelectedStrokeWidth,
  el as diagramTemplate,
  Es as getInspectorGroups,
  qc as inkTextBox,
  yr as isDiagramShape
};
