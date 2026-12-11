import { jsxs as R, Fragment as Pt, jsx as I } from "react/jsx-runtime";
import dt, { useRef as ct, useState as ut, useLayoutEffect as ee, useEffect as zt, useMemo as ne, useCallback as St, useImperativeHandle as qi, forwardRef as Zi } from "react";
import { j as $o, k as $n, q as pr, a as vt, v as Ji, d as Qt, s as Qi, b as Cn, h as ta, n as ea, e as ve, p as na, C as ra, S as oa, m as ia, o as aa } from "./navigation-DrxHxKIc.js";
import { Minus as sa, Plus as ca, ChevronDown as la, AlignLeft as Co, AlignCenter as zo, AlignRight as Io, List as ua, ListOrdered as da, Bold as ha, Italic as fa, Underline as xa, Group as Xo, Ungroup as pa, Clipboard as ma, Copy as rr, Lock as Yo, Trash2 as No, ChevronsUp as ga, ArrowUp as Po, ArrowDown as Eo, ChevronsDown as va, ClipboardPaste as ya, RotateCcw as wa, RotateCw as Lo, Undo2 as ba, GripVertical as ka, PenTool as Ma, Highlighter as Sa, Eraser as $a, Lasso as Ca, Settings2 as za, LockOpen as Tr, MoreHorizontal as Dr, ScanText as Ia, MousePointer2 as Xa } from "lucide-react";
const Ya = '.invoicex-canvas{position:relative;width:100%;height:100%;min-height:240px;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;outline:none;--canvas-slate-50: #f8fafc;--canvas-slate-100: #f1f5f9;--canvas-slate-200: #e2e8f0;--canvas-slate-300: #cbd5e1;--canvas-slate-400: #94a3b8;--canvas-slate-500: #64748b;--canvas-slate-600: #475569;--canvas-slate-700: #334155;--canvas-slate-800: #1e293b;--canvas-slate-900: #0f172a;--canvas-slate-950: #020617;--canvas-blue-50: #eff6ff;--canvas-blue-500: #3b82f6;--canvas-blue-600: #2563eb;--canvas-white: #fff;--canvas-slate-900-95: rgba(15,23,42,.95);--canvas-slate-900-90: rgba(15,23,42,.9);--canvas-slate-950-60: rgba(2,6,23,.6);--canvas-slate-950-70: rgba(2,6,23,.7);--canvas-white-95: rgba(255,255,255,.95);--canvas-white-90: rgba(255,255,255,.9);--canvas-white-10: rgba(255,255,255,.1);--canvas-blue-600-60: rgba(37,99,235,.6);--canvas-rose-500: #f43f5e;--canvas-rose-500-10: rgba(244,63,94,.1);--canvas-grid-dark: rgba(148,163,184,.16);--canvas-grid-light: rgba(100,116,139,.18);--canvas-shadow-sm: 0 1px 2px rgba(15,23,42,.12);--canvas-shadow-md: 0 4px 6px -1px rgba(15,23,42,.15);--canvas-shadow-lg: 0 10px 15px -3px rgba(15,23,42,.2);--canvas-shadow-xl: 0 20px 25px -5px rgba(15,23,42,.2), 0 8px 10px -6px rgba(15,23,42,.1)}.invoicex-canvas,.invoicex-canvas *,.invoicex-canvas *:before,.invoicex-canvas *:after{box-sizing:border-box}.invoicex-canvas *{-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}.invoicex-canvas input,.invoicex-canvas textarea,.invoicex-canvas [contenteditable=true],.invoicex-canvas [contenteditable=true] *{-webkit-user-select:text;user-select:text}.invoicex-canvas a{-webkit-touch-callout:initial}.invoicex-canvas .absolute{position:absolute}.invoicex-canvas .relative{position:relative}.invoicex-canvas .inset-0{top:0;right:0;bottom:0;left:0}.invoicex-canvas .top-0{top:0}.invoicex-canvas .top-4{top:1rem}.invoicex-canvas .left-0{left:0}.invoicex-canvas .left-1\\/2{left:50%}.invoicex-canvas .right-0{right:0}.invoicex-canvas .right-4{right:1rem}.invoicex-canvas .bottom-0{bottom:0}.invoicex-canvas .bottom-4{bottom:1rem}.invoicex-canvas .right-safe-4{right:max(1rem,env(safe-area-inset-right))}.invoicex-canvas .bottom-safe-4{bottom:max(1rem,env(safe-area-inset-bottom))}.invoicex-canvas .w-full{width:100%}.invoicex-canvas .h-full{height:100%}.invoicex-canvas .w-px{width:1px}.invoicex-canvas .h-px{height:1px}.invoicex-canvas .w-5{width:1.25rem}.invoicex-canvas .h-5{height:1.25rem}.invoicex-canvas .w-6{width:1.5rem}.invoicex-canvas .w-7{width:1.75rem}.invoicex-canvas .min-h-11{min-height:2.75rem}.invoicex-canvas .w-24{width:6rem}.invoicex-canvas .flex{display:flex}.invoicex-canvas .inline-flex{display:inline-flex}.invoicex-canvas .flex-1{flex:1 1 0%}.invoicex-canvas .flex-col{flex-direction:column}.invoicex-canvas .flex-wrap{flex-wrap:wrap}.invoicex-canvas .items-center{align-items:center}.invoicex-canvas .justify-center{justify-content:center}.invoicex-canvas .gap-0\\.5{gap:.125rem}.invoicex-canvas .gap-1{gap:.25rem}.invoicex-canvas .gap-1\\.5{gap:.375rem}.invoicex-canvas .gap-2{gap:.5rem}.invoicex-canvas .block{display:block}.invoicex-canvas .hidden{display:none}.invoicex-canvas .p-1{padding:.25rem}.invoicex-canvas .p-0\\.5{padding:.125rem}.invoicex-canvas .p-2{padding:.5rem}.invoicex-canvas .p-3{padding:.75rem}.invoicex-canvas .p-4{padding:1rem}.invoicex-canvas .px-1{padding-left:.25rem;padding-right:.25rem}.invoicex-canvas .px-1\\.5{padding-left:.375rem;padding-right:.375rem}.invoicex-canvas .px-2{padding-left:.5rem;padding-right:.5rem}.invoicex-canvas .px-3{padding-left:.75rem;padding-right:.75rem}.invoicex-canvas .px-3\\.5{padding-left:.875rem;padding-right:.875rem}.invoicex-canvas .py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.invoicex-canvas .py-1{padding-top:.25rem;padding-bottom:.25rem}.invoicex-canvas .py-2{padding-top:.5rem;padding-bottom:.5rem}.invoicex-canvas .pt-1\\.5{padding-top:.375rem}.invoicex-canvas .pt-2{padding-top:.5rem}.invoicex-canvas .pl-2{padding-left:.5rem}.invoicex-canvas .pr-2{padding-right:.5rem}.invoicex-canvas .pr-7{padding-right:1.75rem}.invoicex-canvas .mt-1{margin-top:.25rem}.invoicex-canvas .mb-2{margin-bottom:.5rem}.invoicex-canvas .mr-1{margin-right:.25rem}.invoicex-canvas .right-1\\.5{right:.375rem}.invoicex-canvas .top-10{top:2.5rem}.invoicex-canvas .overflow-hidden{overflow:hidden}.invoicex-canvas .overflow-visible{overflow:visible}.invoicex-canvas .overflow-x-auto{overflow-x:auto}.invoicex-canvas .whitespace-nowrap{white-space:nowrap}.invoicex-canvas .whitespace-pre-wrap{white-space:pre-wrap}.invoicex-canvas .break-words{overflow-wrap:break-word}.invoicex-canvas .touch-none{touch-action:none}.invoicex-canvas .select-none{user-select:none;-webkit-user-select:none}.invoicex-canvas .pointer-events-none{pointer-events:none}.invoicex-canvas .cursor-pointer{cursor:pointer}.invoicex-canvas .origin-top-left{transform-origin:top left}.invoicex-canvas .-translate-x-1\\/2{transform:translate(-50%)}.invoicex-canvas .object-contain{object-fit:contain}.invoicex-canvas .outline-none{outline:none}.invoicex-canvas .opacity-0{opacity:0}.invoicex-canvas .opacity-40{opacity:.4}.invoicex-canvas .opacity-70{opacity:.7}.invoicex-canvas .opacity-60{opacity:.6}.invoicex-canvas .font-medium{font-weight:500}.invoicex-canvas .font-semibold{font-weight:600}.invoicex-canvas .font-bold{font-weight:700}.invoicex-canvas .uppercase{text-transform:uppercase}.invoicex-canvas .tracking-widest{letter-spacing:.1em}.invoicex-canvas .tracking-wide{letter-spacing:.025em}.invoicex-canvas .text-center{text-align:center}.invoicex-canvas .tabular-nums{font-variant-numeric:tabular-nums}.invoicex-canvas .underline{text-decoration:underline}.invoicex-canvas .italic{font-style:italic}.invoicex-canvas .text-white{color:var(--canvas-white)}.invoicex-canvas .text-slate-100{color:var(--canvas-slate-100)}.invoicex-canvas .text-slate-200{color:var(--canvas-slate-200)}.invoicex-canvas .text-slate-300{color:var(--canvas-slate-300)}.invoicex-canvas .text-slate-400{color:var(--canvas-slate-400)}.invoicex-canvas .text-slate-500{color:var(--canvas-slate-500)}.invoicex-canvas .text-slate-700{color:var(--canvas-slate-700)}.invoicex-canvas .text-slate-800{color:var(--canvas-slate-800)}.invoicex-canvas .text-slate-900{color:var(--canvas-slate-900)}.invoicex-canvas .text-xs{font-size:.75rem;line-height:1rem}.invoicex-canvas .text-sm{font-size:.875rem;line-height:1.25rem}.invoicex-canvas .text-base{font-size:1rem;line-height:1.5rem}.invoicex-canvas .text-\\[10px\\]{font-size:10px;line-height:1.1}.invoicex-canvas .text-\\[11px\\]{font-size:11px;line-height:1.25rem}.invoicex-canvas .bg-white{background-color:var(--canvas-white)}.invoicex-canvas .bg-transparent{background-color:transparent}.invoicex-canvas .bg-blue-600{background-color:var(--canvas-blue-600)}.invoicex-canvas .bg-blue-500{background-color:var(--canvas-blue-500)}.invoicex-canvas .bg-blue-50{background-color:var(--canvas-blue-50)}.invoicex-canvas .bg-slate-50{background-color:var(--canvas-slate-50)}.invoicex-canvas .bg-slate-900\\/95{background-color:var(--canvas-slate-900-95)}.invoicex-canvas .bg-slate-900\\/90{background-color:var(--canvas-slate-900-90)}.invoicex-canvas .bg-slate-950\\/60{background-color:var(--canvas-slate-950-60)}.invoicex-canvas .bg-slate-950\\/70{background-color:var(--canvas-slate-950-70)}.invoicex-canvas .bg-white\\/95{background-color:var(--canvas-white-95)}.invoicex-canvas .bg-white\\/90{background-color:var(--canvas-white-90)}.invoicex-canvas .bg-slate-200{background-color:var(--canvas-slate-200)}.invoicex-canvas .bg-slate-700{background-color:var(--canvas-slate-700)}.invoicex-canvas .bg-slate-800{background-color:var(--canvas-slate-800)}.invoicex-canvas .bg-slate-900{background-color:var(--canvas-slate-900)}.invoicex-canvas .bg-slate-950{background-color:var(--canvas-slate-950)}.invoicex-canvas .border{border-width:1px;border-style:solid}.invoicex-canvas .border-2{border-width:2px;border-style:solid}.invoicex-canvas .border-t{border-top-width:1px;border-top-style:solid}.invoicex-canvas .border-l{border-left-width:1px;border-left-style:solid}.invoicex-canvas .border-r{border-right-width:1px;border-right-style:solid}.invoicex-canvas .border-white\\/10{border-color:var(--canvas-white-10)}.invoicex-canvas .border-slate-200{border-color:var(--canvas-slate-200)}.invoicex-canvas .border-slate-100{border-color:var(--canvas-slate-100)}.invoicex-canvas .border-slate-300{border-color:var(--canvas-slate-300)}.invoicex-canvas .border-slate-600{border-color:var(--canvas-slate-600)}.invoicex-canvas .border-slate-700{border-color:var(--canvas-slate-700)}.invoicex-canvas .border-blue-600{border-color:var(--canvas-blue-600)}.invoicex-canvas .border-blue-600\\/60{border-color:var(--canvas-blue-600-60)}.invoicex-canvas .rounded{border-radius:.25rem}.invoicex-canvas .rounded-sm{border-radius:.125rem}.invoicex-canvas .rounded-md{border-radius:.375rem}.invoicex-canvas .rounded-lg{border-radius:.5rem}.invoicex-canvas .rounded-xl{border-radius:.75rem}.invoicex-canvas .rounded-2xl{border-radius:1rem}.invoicex-canvas .rounded-full{border-radius:9999px}.invoicex-canvas .shadow-sm{box-shadow:var(--canvas-shadow-sm)}.invoicex-canvas .shadow-md{box-shadow:var(--canvas-shadow-md)}.invoicex-canvas .shadow-lg{box-shadow:var(--canvas-shadow-lg)}.invoicex-canvas .shadow-xl{box-shadow:var(--canvas-shadow-xl)}.invoicex-canvas .z-40{z-index:40}.invoicex-canvas .z-50{z-index:50}.invoicex-canvas .h-7{height:1.75rem}.invoicex-canvas .h-6{height:1.5rem}.invoicex-canvas .text-decoration-underline{text-decoration:underline}.invoicex-canvas .hover\\:bg-blue-500:hover{background-color:var(--canvas-blue-500)}.invoicex-canvas .hover\\:bg-blue-50:hover{background-color:var(--canvas-blue-50)}.invoicex-canvas .hover\\:bg-slate-800:hover:not(:disabled){background-color:var(--canvas-slate-800)}.invoicex-canvas .hover\\:bg-slate-100:hover:not(:disabled){background-color:var(--canvas-slate-100)}.invoicex-canvas .hover\\:bg-slate-50:hover{background-color:var(--canvas-slate-50)}.invoicex-canvas .text-rose-500{color:var(--canvas-rose-500)}.invoicex-canvas .hover\\:bg-rose-500\\/10:hover:not(:disabled){background-color:var(--canvas-rose-500-10)}.invoicex-canvas .disabled\\:opacity-30:disabled{opacity:.3}.invoicex-canvas .disabled\\:cursor-default:disabled{cursor:default}.invoicex-canvas .focus\\:outline-none:focus{outline:none}.invoicex-canvas .focus-visible\\:outline:focus-visible{outline-style:solid}.invoicex-canvas .focus-visible\\:outline-2:focus-visible{outline-width:2px}.invoicex-canvas .focus-visible\\:outline-offset-2:focus-visible{outline-offset:2px}.invoicex-canvas .focus-visible\\:outline-blue-500:focus-visible{outline-color:var(--canvas-blue-500)}.invoicex-canvas .-inset-0\\.5{top:-.125rem;right:-.125rem;bottom:-.125rem;left:-.125rem}.invoicex-canvas .w-3\\.5{width:.875rem}.invoicex-canvas .h-3\\.5{height:.875rem}.invoicex-canvas .w-4{width:1rem}.invoicex-canvas .h-4{height:1rem}.invoicex-canvas .w-8{width:2rem}.invoicex-canvas .w-10{width:2.5rem}.invoicex-canvas .min-w-10{min-width:2.5rem}.invoicex-canvas .shrink-0{flex-shrink:0}.invoicex-canvas .h-8{height:2rem}.invoicex-canvas .h-10{height:2.5rem}.invoicex-canvas .w-44{width:11rem}.invoicex-canvas .min-w-20{min-width:5rem}.invoicex-canvas .max-w-\\[calc\\(100vw-2rem\\)\\]{max-width:calc(100vw - 2rem)}.invoicex-canvas .leading-none{line-height:1}.invoicex-canvas .appearance-none{-webkit-appearance:none;-moz-appearance:none;appearance:none}.invoicex-canvas .pointer-events-auto{pointer-events:auto}.invoicex-canvas .backdrop-blur-sm{-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.invoicex-canvas .backdrop-blur-md{-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}.invoicex-canvas .transition-all{transition-property:all;transition-duration:.15s}.invoicex-canvas .transition-transform{transition-property:transform;transition-duration:.15s}.invoicex-canvas .transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-duration:.15s}.invoicex-canvas .canvas-color-targets{display:flex;gap:3px;padding:3px;border-radius:8px;background:var(--canvas-slate-100)}.invoicex-canvas .canvas-color-targets button{min-width:48px;height:26px;padding:0 7px;border:0;border-radius:6px;background:transparent;color:var(--canvas-slate-600);font:600 11px/1 inherit;cursor:pointer}.invoicex-canvas .canvas-color-targets button:hover{background:var(--canvas-white);color:var(--canvas-slate-900)}.invoicex-canvas .canvas-color-targets button.is-active{background:var(--canvas-blue-600);color:var(--canvas-white)}.invoicex-canvas .canvas-color-presets{display:flex;flex-wrap:wrap;gap:6px;max-width:286px;padding:2px 1px}.invoicex-canvas .canvas-color-preset{width:20px;height:20px;border:1px solid;border-radius:999px;cursor:pointer}.invoicex-canvas .canvas-color-wheel-trigger{display:inline-flex;width:21px;height:21px;padding:3px;border-radius:999px;background:conic-gradient(from -30deg,#ff3b30,#fc0,#34c759,#00c7be,#007aff,#af52de,#ff2d55,#ff3b30);box-shadow:0 0 0 1px #0f172a24}.invoicex-canvas .canvas-color-wheel-trigger-dot{display:block;width:100%;height:100%;border:1.5px solid var(--canvas-white);border-radius:999px;box-shadow:inset 0 0 0 1px #0f172a29}.invoicex-canvas .canvas-color-preset:focus-visible,.invoicex-canvas .canvas-color-targets button:focus-visible,.invoicex-canvas .canvas-color-hex-input:focus-visible,.invoicex-canvas .canvas-color-wheel-hue:focus-visible,.invoicex-canvas .canvas-color-wheel-sv:focus-visible{outline:2px solid var(--canvas-blue-600);outline-offset:2px}.invoicex-canvas .canvas-color-wheel{display:grid;grid-template-columns:132px 132px;gap:8px;align-items:center}.invoicex-canvas .canvas-color-wheel-hue,.invoicex-canvas .canvas-color-wheel-sv{position:relative;width:132px;height:132px;border-radius:999px;touch-action:none;cursor:crosshair}.invoicex-canvas .canvas-color-wheel-hue{background:conic-gradient(red,#ff0,#0f0,#0ff,#00f,#f0f,red)}.invoicex-canvas .canvas-color-wheel-core{position:absolute;top:23px;right:23px;bottom:23px;left:23px;border:2px solid var(--canvas-white);border-radius:999px;box-shadow:inset 0 0 0 1px #0f172a38,0 1px 3px #0f172a2e}.invoicex-canvas .canvas-color-wheel-hue-marker,.invoicex-canvas .canvas-color-wheel-sv-marker{position:absolute;width:14px;height:14px;border:2px solid var(--canvas-white);border-radius:999px;box-shadow:0 0 0 1px #0f172ab8,0 1px 3px #0f172a47;transform:translate(-50%,-50%);pointer-events:none}.invoicex-canvas .canvas-color-wheel-sv{border-radius:8px;background-image:linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,transparent)}.invoicex-canvas .canvas-color-wheel-sv-marker{left:0;top:0}.invoicex-canvas .canvas-color-wheel-value{grid-column:1 / -1;display:flex;align-items:center;gap:7px;min-height:26px;color:var(--canvas-slate-500);font:700 11px/1 ui-monospace,monospace}.invoicex-canvas .canvas-color-wheel-preview{width:22px;height:22px;border:1px solid var(--canvas-slate-300);border-radius:6px}.invoicex-canvas .canvas-color-hex{grid-column:1 / -1;display:flex;align-items:center;gap:5px;height:30px;padding:0 8px;border:1px solid var(--canvas-slate-200);border-radius:7px;background:var(--canvas-white);color:var(--canvas-slate-500);font:700 11px/1 ui-monospace,monospace}.invoicex-canvas .canvas-color-hex-input{min-width:0;flex:1;height:26px;border:0;outline:0;background:transparent;color:var(--canvas-slate-800);font:inherit;letter-spacing:.08em}.invoicex-canvas .canvas-color-hex-input:focus-visible{outline-offset:-1px}.invoicex-canvas .bg-slate-100{background-color:var(--canvas-slate-100)}.invoicex-canvas .canvas-selection-action-buttons{min-width:0}.invoicex-canvas .canvas-selection-action-buttons>button{flex:0 0 auto}.invoicex-canvas .canvas-rich-text ul,.invoicex-canvas .canvas-rich-text ol{margin:0;padding-left:0;list-style:none}.invoicex-canvas [data-canvas-text-view] ul,.invoicex-canvas [data-canvas-text-view] ol,.invoicex-canvas [data-canvas-text-view] li{pointer-events:none}.invoicex-canvas [data-canvas-text-view] li a{pointer-events:auto}.invoicex-canvas .canvas-rich-text ul>li:before{content:"• "}.invoicex-canvas .canvas-rich-text ul[data-list-style=dash]>li:before{content:"– "}.invoicex-canvas .canvas-rich-text ol{counter-reset:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li{counter-increment:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li:before{content:counter(canvas-list-item) ". "}@media(max-width:400px){.invoicex-canvas .canvas-selection-actions{flex-direction:column;align-items:stretch;gap:.25rem}.invoicex-canvas .canvas-selection-label{padding-left:.25rem}.invoicex-canvas .canvas-selection-action-buttons{flex-wrap:nowrap;gap:.125rem;overflow-x:auto;scrollbar-width:none}.invoicex-canvas .canvas-selection-action-buttons::-webkit-scrollbar{display:none}}@media(max-width:360px){.invoicex-canvas .canvas-selection-action-buttons>button{width:1.75rem;height:1.75rem;flex-basis:1.75rem}}@media(prefers-reduced-motion:reduce){.invoicex-canvas,.invoicex-canvas *,.invoicex-canvas *:before,.invoicex-canvas *:after{scroll-behavior:auto!important;transition-duration:.01ms!important}}:where(.invoicex-canvas) button{border:0 solid;background-color:transparent;font-family:inherit;cursor:pointer}:where(.invoicex-canvas) .bg-current{background-color:currentColor}', ot = Object.freeze({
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
}), To = 12;
function or(t) {
  return t.map((e, n) => `${n === 0 ? "M" : "L"} ${e.x} ${e.y}`).join(" ");
}
function cn(t, e, n) {
  return !(Math.min(t.x, n.x) > e.x || e.x > Math.max(t.x, n.x) || Math.min(t.y, n.y) > e.y || e.y > Math.max(t.y, n.y));
}
function ln(t, e, n) {
  return (e.y - t.y) * (n.x - e.x) - (e.x - t.x) * (n.y - e.y);
}
function un(t, e, n, r) {
  const i = ln(t, e, n), a = ln(t, e, r), s = ln(n, r, t), m = ln(n, r, e);
  return Math.abs(i) < 1e-6 && cn(t, n, e) || Math.abs(a) < 1e-6 && cn(t, r, e) || Math.abs(s) < 1e-6 && cn(n, t, r) || Math.abs(m) < 1e-6 && cn(n, e, r) ? !0 : i > 0 != a > 0 && s > 0 != m > 0;
}
function Na(t, e, n) {
  const r = Math.min(t.x, e.x), o = Math.max(t.x, e.x), i = Math.min(t.y, e.y), a = Math.max(t.y, e.y);
  if (o < n.minX || r > n.maxX || a < n.minY || i > n.maxY) return !1;
  if (t.x >= n.minX && t.x <= n.maxX && t.y >= n.minY && t.y <= n.maxY || e.x >= n.minX && e.x <= n.maxX && e.y >= n.minY && e.y <= n.maxY) return !0;
  const s = { x: n.minX, y: n.minY }, m = { x: n.maxX, y: n.minY }, g = { x: n.maxX, y: n.maxY }, u = { x: n.minX, y: n.maxY };
  return un(t, e, s, m) || un(t, e, m, g) || un(t, e, g, u) || un(t, e, u, s);
}
function Pa(t, e) {
  for (let n = 1; n < t.length; n++)
    for (const r of e)
      if (Na(t[n - 1], t[n], r)) return !0;
  return !1;
}
function ir(t) {
  let e = 0;
  for (let n = 1; n < t.length; n++) e += Math.hypot(t[n].x - t[n - 1].x, t[n].y - t[n - 1].y);
  return e;
}
function mr(t) {
  if (t.length === 0) return { x: 0, y: 0 };
  if (t.length === 1) return { x: t[0].x, y: t[0].y };
  const e = ir(t);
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
  const o = /* @__PURE__ */ new Set([t, e]), i = Math.min(t, e), a = Math.max(t, e), s = To * 1.2;
  for (const m of n) {
    const g = (r === "x" ? m.minX : m.minY) - s, u = (r === "x" ? m.maxX : m.maxY) + s, w = (x) => x >= i - s * 4 && x <= a + s * 4;
    w(g) && o.add(g), w(u) && o.add(u);
  }
  return [...o].sort((m, g) => Math.abs(m - t) - Math.abs(g - t));
}
function Do(t) {
  const e = [];
  for (const n of t) {
    const r = e[e.length - 1];
    (!r || r.x !== n.x || r.y !== n.y) && e.push(n);
  }
  return e;
}
function Fo(t) {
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
function Ea(t, e, n) {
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
  return Fo(r);
}
function La(t, e, n) {
  const r = t[e], o = t[e + 1];
  if (!r || !o || !Number.isFinite(n) || r.x !== o.x && r.y !== o.y) return [...t];
  const i = r.x === o.x ? [r, { x: n, y: r.y }, { x: n, y: o.y }, o] : [r, { x: r.x, y: n }, { x: o.x, y: n }, o];
  return Fo([
    ...t.slice(0, e),
    ...i,
    ...t.slice(e + 2)
  ]);
}
function jn(t, e) {
  const n = [], r = [];
  for (const i of t) {
    const a = Do(i);
    a.length < 2 || (Pa(a, e) ? r.push(a) : n.push(a));
  }
  const o = n.length > 0 ? n : r;
  return o.length === 0 ? [] : o.reduce((i, a) => ir(a) < ir(i) ? a : i);
}
function Wr(t) {
  for (let e = 1; e < t.length; e++) {
    if (t[e - 1].x !== t[e].x) return "x";
    if (t[e - 1].y !== t[e].y) return "y";
  }
}
function Pe(t, e, n, r) {
  const o = Math.min(t, e), i = Math.max(t, e), a = Math.max(48, Math.abs(e - t) * 0.35, To * 4);
  if (r === "x") {
    if (n === "e") return i + a;
    if (n === "w") return o - a;
  } else {
    if (n === "s") return i + a;
    if (n === "n") return o - a;
  }
  return t <= e ? o - a : i + a;
}
function Ta(t, e, n, r, o) {
  const i = (t.x + e.x) / 2, a = (t.y + e.y) / 2;
  if (n === "u") {
    if (r) {
      const m = Pe(t.x, e.x, t.side, "x");
      return [t, { x: m, y: t.y }, { x: m, y: e.y }, e];
    }
    const s = Pe(t.y, e.y, t.side, "y");
    return [t, { x: t.x, y: s }, { x: e.x, y: s }, e];
  }
  if (n === "zigzag") {
    if (r) {
      const g = Pe(t.x, e.x, t.side, "x"), u = Pe(t.y, e.y, t.side, "y");
      return o ? [t, { x: g, y: t.y }, { x: g, y: u }, { x: i, y: u }, { x: i, y: e.y }, e] : [t, { x: g, y: t.y }, { x: g, y: u }, { x: e.x, y: u }, e];
    }
    const s = Pe(t.y, e.y, t.side, "y"), m = Pe(t.x, e.x, t.side, "x");
    return o ? [t, { x: t.x, y: s }, { x: m, y: s }, { x: m, y: e.y }, e] : [t, { x: t.x, y: s }, { x: m, y: s }, { x: m, y: a }, { x: e.x, y: a }, e];
  }
  return [];
}
function Wo(t, e, n = [], r = "elbow", o = []) {
  if (o.length > 0) return Ea(t, e, o);
  const i = t.side ?? (Math.abs(e.x - t.x) >= Math.abs(e.y - t.y) ? "e" : "s"), a = e.side ?? (i === "e" || i === "w" ? "w" : "n"), s = i === "e" || i === "w", m = a === "e" || a === "w", g = Fr(t.x, e.x, n, "x"), u = Fr(t.y, e.y, n, "y"), w = [];
  if (s && m) {
    const v = (t.x + e.x) / 2;
    t.y !== e.y && w.push([t, { x: v, y: t.y }, { x: v, y: e.y }, e]);
    for (const c of g) w.push([t, { x: c, y: t.y }, { x: c, y: e.y }, e]);
    for (const c of u) w.push([t, { x: t.x, y: c }, { x: e.x, y: c }, e]);
  } else if (!s && !m) {
    const v = (t.y + e.y) / 2;
    t.x !== e.x && w.push([t, { x: t.x, y: v }, { x: e.x, y: v }, e]);
    for (const c of u) w.push([t, { x: t.x, y: c }, { x: e.x, y: c }, e]);
    for (const c of g) w.push([t, { x: c, y: t.y }, { x: c, y: e.y }, e]);
  } else if (s) {
    w.push([t, { x: e.x, y: t.y }, e]);
    for (const v of u)
      w.push([t, { x: t.x, y: v }, { x: e.x, y: v }, e]), w.push([t, { x: t.x, y: v }, e]);
    for (const v of g) w.push([t, { x: v, y: t.y }, { x: v, y: e.y }, e]);
  } else {
    w.push([t, { x: t.x, y: e.y }, e]);
    for (const v of u)
      w.push([t, { x: t.x, y: v }, e]), w.push([t, { x: t.x, y: v }, { x: e.x, y: v }, e]);
    for (const v of g) w.push([t, { x: v, y: t.y }, { x: v, y: e.y }, e]);
  }
  const x = jn(w, n);
  if (r === "elbow") return x;
  if (r === "reverse") {
    const v = Wr(x), c = jn(w.filter((l) => Wr(l) !== v), n);
    return c.length > 1 ? c : x;
  }
  const f = Ta(t, e, r, s, m), p = jn([f], n);
  return p.length > 1 ? p : x;
}
function Oo(t) {
  return t.length < 2 ? 0 : Je(t[t.length - 2], t[t.length - 1]);
}
const { PI: Da } = Math, Qe = Da + 1e-4, Or = 0.5, _r = [1, 1];
function Ar(t, e, n, r = (o) => o) {
  return t * r(0.5 - e * (0.5 - n));
}
const { min: Un } = Math;
function _o(t, e, n) {
  let r = Un(1, e / n);
  return Un(1, t + (Un(1, 1 - r) - t) * (r * 0.275));
}
function Fa(t) {
  return [-t[0], -t[1]];
}
function re(t, e) {
  return [t[0] + e[0], t[1] + e[1]];
}
function Br(t, e, n) {
  return t[0] = e[0] + n[0], t[1] = e[1] + n[1], t;
}
function ye(t, e) {
  return [t[0] - e[0], t[1] - e[1]];
}
function ar(t, e, n) {
  return t[0] = e[0] - n[0], t[1] = e[1] - n[1], t;
}
function me(t, e) {
  return [t[0] * e, t[1] * e];
}
function Rn(t, e, n) {
  return t[0] = e[0] * n, t[1] = e[1] * n, t;
}
function Wa(t, e) {
  return [t[0] / e, t[1] / e];
}
function Ao(t) {
  return [t[1], -t[0]];
}
function Gn(t, e) {
  let n = e[0];
  return t[0] = e[1], t[1] = -n, t;
}
function Hr(t, e) {
  return t[0] * e[0] + t[1] * e[1];
}
function Oa(t, e) {
  return t[0] === e[0] && t[1] === e[1];
}
function _a(t) {
  return Math.hypot(t[0], t[1]);
}
function Kr(t, e) {
  let n = t[0] - e[0], r = t[1] - e[1];
  return n * n + r * r;
}
function Bo(t) {
  return Wa(t, _a(t));
}
function Aa(t, e) {
  return Math.hypot(t[1] - e[1], t[0] - e[0]);
}
function gr(t, e, n) {
  let r = Math.sin(n), o = Math.cos(n), i = t[0] - e[0], a = t[1] - e[1], s = i * o - a * r, m = i * r + a * o;
  return [s + e[0], m + e[1]];
}
function jr(t, e, n, r) {
  let o = Math.sin(r), i = Math.cos(r), a = e[0] - n[0], s = e[1] - n[1], m = a * i - s * o, g = a * o + s * i;
  return t[0] = m + n[0], t[1] = g + n[1], t;
}
function Ur(t, e, n) {
  return re(t, me(ye(e, t), n));
}
function Ba(t, e, n, r) {
  let o = n[0] - e[0], i = n[1] - e[1];
  return t[0] = e[0] + o * r, t[1] = e[1] + i * r, t;
}
function Ho(t, e, n) {
  return re(t, me(e, n));
}
const Nt = [0, 0], xe = [0, 0], pe = [0, 0];
function Ha(t, e) {
  let n = Ho(t, Bo(Ao(ye(t, re(t, [1, 1])))), -e), r = [], o = 1 / 13;
  for (let i = o; i <= 1; i += o) r.push(gr(n, t, Qe * 2 * i));
  return r;
}
function Ka(t, e, n) {
  let r = [], o = 1 / n;
  for (let i = o; i <= 1; i += o) r.push(gr(e, t, Qe * i));
  return r;
}
function ja(t, e, n) {
  let r = ye(e, n), o = me(r, 0.5), i = me(r, 0.51);
  return [ye(t, o), ye(t, i), re(t, i), re(t, o)];
}
function Ua(t, e, n, r) {
  let o = [], i = Ho(t, e, n), a = 1 / r;
  for (let s = a; s < 1; s += a) o.push(gr(i, t, Qe * 3 * s));
  return o;
}
function Ra(t, e, n) {
  return [re(t, me(e, n)), re(t, me(e, n * 0.99)), ye(t, me(e, n * 0.99)), ye(t, me(e, n))];
}
function Rr(t, e, n) {
  return t === !1 || t === void 0 ? 0 : t === !0 ? Math.max(e, n) : t;
}
function Ga(t, e, n) {
  return t.slice(0, 10).reduce((r, o) => {
    let i = o.pressure;
    return e && (i = _o(r, o.distance, n)), (r + i) / 2;
  }, t[0].pressure);
}
function Va(t, e = {}) {
  let { size: n = 16, smoothing: r = 0.5, thinning: o = 0.5, simulatePressure: i = !0, easing: a = (H) => H, start: s = {}, end: m = {}, last: g = !1 } = e, { cap: u = !0, easing: w = (H) => H * (2 - H) } = s, { cap: x = !0, easing: f = (H) => --H * H * H + 1 } = m;
  if (t.length === 0 || n <= 0) return [];
  let p = t[t.length - 1].runningLength, v = Rr(s.taper, n, p), c = Rr(m.taper, n, p), l = (n * r) ** 2, d = [], $ = [], h = Ga(t, i, n), y = Ar(n, o, t[t.length - 1].pressure, a), b, S = t[0].vector, M = t[0].point, k = M, z = M, Y = k, X = !1;
  for (let H = 0; H < t.length; H++) {
    let { pressure: Q } = t[H], { point: W, vector: B, distance: T, runningLength: K } = t[H], et = H === t.length - 1;
    if (!et && p - K < 3) continue;
    o ? (i && (Q = _o(h, T, n)), y = Ar(n, o, Q, a)) : y = n / 2, b === void 0 && (b = y);
    let L = K < v ? w(K / v) : 1, U = p - K < c ? f((p - K) / c) : 1;
    y = Math.max(0.01, y * Math.min(L, U));
    let tt = (et ? t[H] : t[H + 1]).vector, Z = et ? 1 : Hr(B, tt), N = Hr(B, S) < 0 && !X, O = Z !== null && Z < 0;
    if (N || O) {
      Gn(Nt, S), Rn(Nt, Nt, y);
      for (let q = 0; q <= 1; q += 0.07692307692307693) ar(xe, W, Nt), jr(xe, xe, W, Qe * q), z = [xe[0], xe[1]], d.push(z), Br(pe, W, Nt), jr(pe, pe, W, Qe * -q), Y = [pe[0], pe[1]], $.push(Y);
      M = z, k = Y, O && (X = !0);
      continue;
    }
    if (X = !1, et) {
      Gn(Nt, B), Rn(Nt, Nt, y), d.push(ye(W, Nt)), $.push(re(W, Nt));
      continue;
    }
    Ba(Nt, tt, B, Z), Gn(Nt, Nt), Rn(Nt, Nt, y), ar(xe, W, Nt), z = [xe[0], xe[1]], (H <= 1 || Kr(M, z) > l) && (d.push(z), M = z), Br(pe, W, Nt), Y = [pe[0], pe[1]], (H <= 1 || Kr(k, Y) > l) && ($.push(Y), k = Y), h = Q, S = B;
  }
  let C = [t[0].point[0], t[0].point[1]], E = t.length > 1 ? [t[t.length - 1].point[0], t[t.length - 1].point[1]] : re(t[0].point, [1, 1]), D = [], _ = [];
  if (t.length === 1) {
    if (!(v || c) || g) return Ha(C, b || y);
  } else {
    v || c && t.length === 1 || (u ? D.push(...Ka(C, $[0], 13)) : D.push(...ja(C, d[0], $[0])));
    let H = Ao(Fa(t[t.length - 1].vector));
    c || v && t.length === 1 ? _.push(E) : x ? _.push(...Ua(E, H, y, 29)) : _.push(...Ra(E, H, y));
  }
  return d.concat(_, $.reverse(), D);
}
const Gr = [0, 0];
function Vr(t) {
  return t != null && t >= 0;
}
function qa(t, e = {}) {
  var x;
  let { streamline: n = 0.5, size: r = 16, last: o = !1 } = e;
  if (t.length === 0) return [];
  let i = 0.15 + (1 - n) * 0.85, a = Array.isArray(t[0]) ? t : t.map(({ x: f, y: p, pressure: v = Or }) => [f, p, v]);
  if (a.length === 2) {
    let f = a[1];
    a = a.slice(0, -1);
    for (let p = 1; p < 5; p++) a.push(Ur(a[0], f, p / 4));
  }
  a.length === 1 && (a = [...a, [...re(a[0], _r), ...a[0].slice(2)]]);
  let s = [{ point: [a[0][0], a[0][1]], pressure: Vr(a[0][2]) ? a[0][2] : 0.25, vector: [..._r], distance: 0, runningLength: 0 }], m = !1, g = 0, u = s[0], w = a.length - 1;
  for (let f = 1; f < a.length; f++) {
    let p = o && f === w ? [a[f][0], a[f][1]] : Ur(u.point, a[f], i);
    if (Oa(u.point, p)) continue;
    let v = Aa(p, u.point);
    if (g += v, f < w && !m) {
      if (g < r) continue;
      m = !0;
    }
    ar(Gr, u.point, p), u = { point: p, pressure: Vr(a[f][2]) ? a[f][2] : Or, vector: Bo(Gr), distance: v, runningLength: g }, s.push(u);
  }
  return s[0].vector = ((x = s[1]) == null ? void 0 : x.vector) || [0, 0], s;
}
function Za(t, e = {}) {
  return Va(qa(t, e), e);
}
var Ko = Za;
function De(t) {
  if (t.fillColor)
    try {
      return pr(t.fillColor);
    } catch {
      return t.color ? vt[t.color].bg : vt.blue.bg;
    }
  return t.color ? vt[t.color].bg : vt.blue.bg;
}
function en(t) {
  if (t.strokeColor)
    try {
      return pr(t.strokeColor);
    } catch {
      return t.color ? vt[t.color].border : "#2563eb";
    }
  return t.color ? vt[t.color].border : "#2563eb";
}
function jo(t) {
  return en(t);
}
function ge(t) {
  if (t.textColor)
    try {
      return pr(t.textColor);
    } catch {
      return t.color ? vt[t.color].text : "#0f172a";
    }
  return t.color ? vt[t.color].text : "#0f172a";
}
function Uo(t, e, n) {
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
      for (let m = 0; m < 10; m++) {
        const g = Math.PI / 5 * m - Math.PI / 2, u = m % 2 === 0 ? i : a;
        s.push(`${r + u * Math.cos(g)},${o + u * Math.sin(g)}`);
      }
      return s.join(" ");
    }
    default:
      return "";
  }
}
function Ja(t) {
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
function Qa(t, e) {
  return e === "highlighter" ? { size: t * 2.5, thinning: 0, smoothing: 0.5, streamline: 0.5, last: !0 } : { size: t, thinning: 0.5, smoothing: 0.62, streamline: 0.62, last: !0 };
}
function mn(t, e) {
  return e === "highlighter" ? t * 1.25 : t / 2;
}
function Ro(t, e, n) {
  return t.length < 2 ? [] : Ko(t, Qa(e, n));
}
function qr(t, e, n) {
  if (t.length === 0) return "";
  if (t.length === 1) {
    const [m, g] = t[0], u = mn(e, n);
    return `M ${m - u} ${g} A ${u} ${u} 0 1 0 ${m + u} ${g} A ${u} ${u} 0 1 0 ${m - u} ${g} Z`;
  }
  const r = Ro(t, e, n);
  if (r.length === 0) return "";
  if (r.length < 4)
    return r.reduce(
      (m, [g, u], w) => m + (w === 0 ? `M ${g} ${u}` : ` L ${g} ${u}`),
      ""
    ) + " Z";
  const o = r[0], i = r[1], a = r[2];
  let s = `M ${o[0]} ${o[1]} Q ${i[0]} ${i[1]} ${(i[0] + a[0]) / 2} ${(i[1] + a[1]) / 2} T `;
  for (let m = 2; m < r.length - 1; m += 1) {
    const g = r[m], u = r[m + 1];
    s += `${(g[0] + u[0]) / 2} ${(g[1] + u[1]) / 2} `;
  }
  return `${s}Z`;
}
function ts(t) {
  if (t.length === 0) return "";
  const [e] = t;
  if (t.length <= 2)
    return t.map(([o, i], a) => `${a === 0 ? "M" : "L"} ${o} ${i}`).join(" ");
  let n = `M ${e[0]} ${e[1]}`;
  for (let o = 1; o < t.length - 1; o += 1) {
    const [i, a] = t[o], [s, m] = t[o + 1];
    n += ` Q ${i} ${a} ${Zr(i, s)} ${Zr(a, m)}`;
  }
  const r = t[t.length - 1];
  return `${n} L ${r[0]} ${r[1]}`;
}
function es(t) {
  return { size: t, thinning: 0.6, smoothing: 0.35, streamline: 0.18, simulatePressure: !1, last: !0 };
}
function Go(t) {
  return t.type === "draw" && t.inkStyle === "raw" && (t.drawMode ?? "pen") === "pen" && Array.isArray(t.pressures) && Array.isArray(t.points) && t.pressures.length === t.points.length && t.points.length >= 2;
}
function Vo(t, e, n) {
  return Ko(t.map(([r, o], i) => [r, o, e[i]]), es(n));
}
function ns(t) {
  if (t.length === 0) return "";
  if (t.length < 4)
    return t.reduce((i, [a, s], m) => i + (m === 0 ? `M ${a} ${s}` : ` L ${a} ${s}`), "") + " Z";
  const [e, n, r] = t;
  let o = `M ${e[0]} ${e[1]} Q ${n[0]} ${n[1]} ${(n[0] + r[0]) / 2} ${(n[1] + r[1]) / 2} T `;
  for (let i = 2; i < t.length - 1; i += 1) {
    const a = t[i], s = t[i + 1];
    o += `${(a[0] + s[0]) / 2} ${(a[1] + s[1]) / 2} `;
  }
  return `${o}Z`;
}
function rs(t, e, n) {
  return ns(Vo(t, e, n));
}
function Zr(t, e) {
  return Math.round((t + e) / 2 * 1e3) / 1e3;
}
const Jr = /* @__PURE__ */ new WeakMap();
function sr(t, e = 1) {
  if (t.type !== "draw") return { d: "", filled: !1, width: 0, opacity: 1 };
  const n = t.points ?? [], r = t.strokeWidth ?? 3, o = t.drawMode ?? "pen", i = o === "highlighter" ? 0.35 : 1;
  if (t.inkStyle === void 0 && n.length === 1)
    return { d: Ja(n), filled: !1, width: r / e, opacity: i };
  const a = t.inkStyle === "raw", s = n.length > 0 && (n.length === 1 || a && n.every(([g, u]) => g === n[0][0] && u === n[0][1]));
  return !s && Go(t) ? { d: rs(n, t.pressures, r), filled: !0, width: r, opacity: i } : {
    d: s ? qr([n[0]], r, o) : a ? ts(n) : qr(n, r, o),
    filled: s || !a,
    width: o === "highlighter" ? r * 2.5 : r,
    opacity: i
  };
}
function qo(t, e = 1) {
  var o;
  if (t.type !== "draw" || t.inkStyle === void 0 && ((o = t.points) == null ? void 0 : o.length) === 1) return sr(t, e);
  const n = Jr.get(t);
  if (n) return n;
  const r = sr(t);
  return Jr.set(t, r), r;
}
function Jt(t) {
  return t.replace(/[&<>\"]/g, (e) => e === "&" ? "&amp;" : e === "<" ? "&lt;" : e === ">" ? "&gt;" : "&quot;");
}
function Zo(t) {
  const e = document.createElement("template");
  e.innerHTML = t;
  const n = [[]], r = (o, i) => {
    o.childNodes.forEach((a) => {
      if (a.nodeType === Node.TEXT_NODE) {
        const u = a.textContent ?? "";
        u && n[n.length - 1].push({ text: u, ...i });
        return;
      }
      if (a.nodeType !== Node.ELEMENT_NODE) return;
      const s = a;
      if (s.tagName === "BR") {
        n.push([]);
        return;
      }
      const m = { bold: i.bold || s.tagName === "B" || s.tagName === "STRONG", italic: i.italic || s.tagName === "I" || s.tagName === "EM", underline: i.underline || s.tagName === "U" }, g = s.tagName === "DIV" || s.tagName === "P" || s.tagName === "LI";
      g && n[n.length - 1].length > 0 && n.push([]), r(s, m), g && n.push([]);
    });
  };
  return r(e.content, { bold: !1, italic: !1, underline: !1 }), n.filter((o) => o.length > 0);
}
const Qr = /* @__PURE__ */ new WeakMap();
function zn(t) {
  const e = Qr.get(t);
  if (e !== void 0) return e;
  const n = t.html ? $n(t.html) : t.text ? Jt(t.text).replace(/\n/g, "<br>") : "";
  return Qr.set(t, n), n;
}
function cr(t) {
  if (t)
    try {
      return Ji(t);
    } catch {
      return;
    }
}
function tn(t) {
  try {
    return $o(t);
  } catch {
    return null;
  }
}
function We(t) {
  return t.html ? Zo(t.html).map((e) => e.map((n) => n.text).join("")).join(`
`) : t.text ?? "";
}
const dn = 12;
function jt(t) {
  return {
    minX: Math.min(t.x, t.x + t.w),
    minY: Math.min(t.y, t.y + t.h),
    maxX: Math.max(t.x, t.x + t.w),
    maxY: Math.max(t.y, t.y + t.h)
  };
}
function Rt(t) {
  return { x: t.x + t.w / 2, y: t.y + t.h / 2 };
}
function os(t, e) {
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
  const e = t.rotation ?? 0, n = jt(t);
  if (!e) return n;
  const r = Rt(t), o = Math.cos(e), i = Math.sin(e), a = [
    [n.minX, n.minY],
    [n.maxX, n.minY],
    [n.maxX, n.maxY],
    [n.minX, n.maxY]
  ].map(([g, u]) => {
    const w = g - r.x, x = u - r.y;
    return [r.x + w * o - x * i, r.y + w * i + x * o];
  }), s = a.map((g) => g[0]), m = a.map((g) => g[1]);
  return { minX: Math.min(...s), minY: Math.min(...m), maxX: Math.max(...s), maxY: Math.max(...m) };
}
function yn(t, e, n) {
  const r = t.rotation ?? 0;
  if (!r) return { x: e, y: n };
  const o = Rt(t), i = Math.cos(-r), a = Math.sin(-r), s = e - o.x, m = n - o.y;
  return { x: o.x + s * i - m * a, y: o.y + s * a + m * i };
}
function te(t, e, n, r, o, i) {
  const a = o - n, s = i - r, m = a * a + s * s, g = m === 0 ? 0 : Math.max(0, Math.min(1, ((t - n) * a + (e - r) * s) / m));
  return Math.hypot(t - (n + g * a), e - (r + g * s));
}
function Te(t, e, n, r, o, i) {
  const a = 8 / r;
  if (t.type === "arrow") {
    const g = (t.strokeWidth ?? 2.5) / r / 2 + a, u = Vt(t, o ?? /* @__PURE__ */ new Map(), i);
    if (u.routing === "orthogonal" && u.pathPoints && u.pathPoints.length > 1) {
      for (let x = 1; x < u.pathPoints.length; x++) {
        const f = u.pathPoints[x - 1], p = u.pathPoints[x];
        if (te(e, n, f.x, f.y, p.x, p.y) <= g) return !0;
      }
      return !1;
    }
    if (u.bend === 0) return te(e, n, u.start.x, u.start.y, u.end.x, u.end.y) <= g;
    let w = u.start;
    for (let x = 1; x <= 16; x++) {
      const f = Fe(x / 16, u.start, u.control, u.end);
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
      const [f, p] = t.points[x - 1], [v, c] = t.points[x];
      if (te(e, n, f, p, v, c) <= w) return !0;
    }
    return !1;
  }
  const s = yn(t, e, n), m = jt(t);
  if (t.type === "frame") {
    const g = s.x >= m.minX - a && s.x <= m.maxX + a && s.y >= m.minY - a && s.y <= m.maxY + a && (s.x <= m.minX + a || s.x >= m.maxX - a || s.y <= m.minY + a || s.y >= m.maxY - a), u = s.x >= m.minX - a && s.x <= m.maxX + a && s.y >= m.minY - 28 / r && s.y <= m.minY;
    return g || u;
  }
  return s.x >= m.minX - a && s.x <= m.maxX + a && s.y >= m.minY - a && s.y <= m.maxY + a;
}
function Ce(t, e, n) {
  const r = jt(t), o = (r.minX + r.maxX) / 2, i = (r.minY + r.maxY) / 2, a = e - o, s = n - i;
  if (a === 0 && s === 0) return { x: o, y: i, side: "e" };
  const m = (r.maxX - r.minX) / 2, g = (r.maxY - r.minY) / 2, u = m === 0 ? 1 / 0 : Math.abs(m / a), w = g === 0 ? 1 / 0 : Math.abs(g / s);
  return u <= w ? { x: o + a * u, y: i + s * u, side: a >= 0 ? "e" : "w" } : { x: o + a * w, y: i + s * w, side: s >= 0 ? "s" : "n" };
}
function to(t, e) {
  const n = jt(t), r = (n.minX + n.maxX) / 2, o = (n.minY + n.maxY) / 2;
  return e === "w" ? { x: n.minX, y: o, side: e } : e === "n" ? { x: r, y: n.minY, side: e } : e === "s" ? { x: r, y: n.maxY, side: e } : { x: n.maxX, y: o, side: "e" };
}
function Jo(t, e, n, r) {
  const o = /* @__PURE__ */ new Set([e.id, n, r]);
  return t.filter((i) => !o.has(i.id)).map((i) => {
    const a = yt(i);
    return { minX: a.minX - dn, minY: a.minY - dn, maxX: a.maxX + dn, maxY: a.maxY + dn };
  }).filter((i) => i.maxX > i.minX && i.maxY > i.minY);
}
function Vt(t, e, n = []) {
  const r = t.fromId ? e.get(t.fromId) : void 0, o = t.toId ? e.get(t.toId) : void 0;
  let i = { x: t.x, y: t.y }, a = { x: t.x + t.w, y: t.y + t.h };
  if (r && o) {
    const p = Rt(r), v = Rt(o);
    i = Ce(r, v.x, v.y), a = Ce(o, p.x, p.y);
  } else r ? i = Ce(r, a.x, a.y) : o && (a = Ce(o, i.x, i.y));
  const s = (i.x + a.x) / 2, m = (i.y + a.y) / 2, g = t.bend ?? 0;
  let u = { x: s, y: m };
  if (g !== 0) {
    const p = a.x - i.x, v = a.y - i.y, c = Math.hypot(p, v) || 1;
    u = { x: s + -v / c * g, y: m + p / c * g };
  }
  const w = !!(r || o), x = t.routing ?? (w ? "orthogonal" : g !== 0 ? "curved" : "straight");
  if (x !== "orthogonal") return { start: i, end: a, control: u, bend: g, routing: x };
  r && (i = to(r, i.side)), o && (a = to(o, a.side));
  const f = Jo(n, t, r == null ? void 0 : r.id, o == null ? void 0 : o.id);
  return {
    start: i,
    end: a,
    control: u,
    bend: g,
    routing: x,
    pathPoints: Do(Wo(i, a, f, t.orthogonalVariant, t.orthogonalWaypoints))
  };
}
function Fe(t, e, n, r) {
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
  const o = e[0] - t[0], i = e[1] - t[1], a = t[0] - n.x, s = t[1] - n.y, m = o * o + i * i;
  if (m < 1e-12)
    return a * a + s * s <= r * r ? { start: 0, end: 1 } : null;
  const g = 2 * (a * o + s * i), u = a * a + s * s - r * r, w = g * g - 4 * m * u;
  if (w < 0) return null;
  const x = Math.sqrt(w);
  return In(
    { start: (-g - x) / (2 * m), end: (-g + x) / (2 * m) },
    { start: 0, end: 1 }
  );
}
function is(t, e, n, r, o) {
  const i = r.x - n.x, a = r.y - n.y, s = Math.hypot(i, a);
  if (s < 1e-12) return Vn(t, e, n, o);
  const m = i / s, g = a / s, u = e[0] - t[0], w = e[1] - t[1], x = t[0] - n.x, f = t[1] - n.y, p = x * m + f * g, v = u * m + w * g, c = x * -g + f * m, l = u * -g + w * m, $ = [
    In(
      wn(p, v, 0, s),
      wn(c, l, -o, o)
    ),
    Vn(t, e, n, o),
    Vn(t, e, r, o)
  ].filter((h) => h !== null);
  return $.length === 0 ? null : {
    start: Math.min(...$.map((h) => h.start)),
    end: Math.max(...$.map((h) => h.end))
  };
}
function eo(t, e, n) {
  return [t[0] + (e[0] - t[0]) * n, t[1] + (e[1] - t[1]) * n];
}
function as(t, e) {
  const n = t[t.length - 1];
  (!n || Math.hypot(e[0] - n[0], e[1] - n[1]) > 1e-9) && t.push([e[0], e[1]]);
}
function ss(t, e, n, r) {
  let o = n[0][0], i = n[0][1], a = o, s = i;
  for (const [g, u] of n)
    o = Math.min(o, g), i = Math.min(i, u), a = Math.max(a, g), s = Math.max(s, u);
  const m = { ...t, id: e, points: n, x: o, y: i, w: a - o, h: s - i };
  return r && r.length === n.length ? m.pressures = r : delete m.pressures, m;
}
function cs(t, e) {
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
function ls(t, e, n, r) {
  const o = Ge(t, e, n), i = Ge(t, e, r), a = Ge(n, r, t), s = Ge(n, r, e);
  return (o > 0 && i < 0 || o < 0 && i > 0) && (a > 0 && s < 0 || a < 0 && s > 0) ? !0 : Math.abs(o) <= 1e-9 && hn(n, t, e) || Math.abs(i) <= 1e-9 && hn(r, t, e) || Math.abs(a) <= 1e-9 && hn(t, n, r) || Math.abs(s) <= 1e-9 && hn(e, n, r);
}
function no(t, e, n, r) {
  return ls(t, e, n, r) ? 0 : Math.min(
    te(t.x, t.y, n.x, n.y, r.x, r.y),
    te(e.x, e.y, n.x, n.y, r.x, r.y),
    te(n.x, n.y, t.x, t.y, e.x, e.y),
    te(r.x, r.y, t.x, t.y, e.x, e.y)
  );
}
function lr(t, e, n, r) {
  const o = wn(t.x, e.x - t.x, n.minX - r, n.maxX + r), i = wn(t.y, e.y - t.y, n.minY - r, n.maxY + r);
  return In(o, i) !== null;
}
function us(t, e, n, r, o, i, a) {
  const s = 8 / o;
  if (t.type === "arrow") {
    const p = r + (t.strokeWidth ?? 2.5) / o / 2 + s, v = Vt(t, i, a), c = [];
    if (v.routing === "orthogonal" && v.pathPoints && v.pathPoints.length > 1)
      for (let l = 1; l < v.pathPoints.length; l++)
        c.push([v.pathPoints[l - 1], v.pathPoints[l]]);
    else if (v.bend === 0)
      c.push([v.start, v.end]);
    else {
      let l = v.start;
      for (let d = 1; d <= 16; d++) {
        const $ = Fe(d / 16, v.start, v.control, v.end);
        c.push([l, $]), l = $;
      }
    }
    return c.some(([l, d]) => no(e, n, l, d) <= p);
  }
  const m = yn(t, e.x, e.y), g = yn(t, n.x, n.y), u = jt(t);
  if (t.type !== "frame") return lr(m, g, u, r + s);
  const w = r + s, x = [
    { x: u.minX, y: u.minY },
    { x: u.maxX, y: u.minY },
    { x: u.maxX, y: u.maxY },
    { x: u.minX, y: u.maxY }
  ];
  for (let p = 0; p < x.length; p++)
    if (no(m, g, x[p], x[(p + 1) % x.length]) <= w) return !0;
  const f = { minX: u.minX, minY: u.minY - 28 / o, maxX: u.maxX, maxY: u.minY };
  return lr(m, g, f, r);
}
function vr(t, e, n, r, o, i = {}) {
  const a = [], s = Math.max(o, 0.1), m = r / s, g = new Set(t.map((w) => w.id)), u = new Map(t.map((w) => [w.id, w]));
  for (const w of t) {
    if (w.locked) {
      a.push(w);
      continue;
    }
    if (w.type !== "draw" || !w.points) {
      if (!i.inkOnly && us(w, e, n, m, s, u, t)) continue;
      a.push(w);
      continue;
    }
    const f = (w.drawMode ?? "pen") === "highlighter" ? (w.strokeWidth ?? 3) * 2.5 : w.strokeWidth ?? 3, p = m + f / 2, v = jt(w);
    if (!lr(e, n, v, p)) {
      a.push(w);
      continue;
    }
    if (w.points.length === 0) {
      a.push(w);
      continue;
    }
    if (w.points.length === 1) {
      const [S, M] = w.points[0];
      te(S, M, e.x, e.y, n.x, n.y) > p && a.push(w);
      continue;
    }
    const c = w.pressures && w.pressures.length === w.points.length ? w.pressures : null, l = [];
    let d = { points: [], pressures: [] }, $ = !1;
    const h = (S, M) => {
      const k = d.points.length;
      as(d.points, S), d.points.length > k && d.pressures.push(M);
    }, y = (S, M) => c ? c[S - 1] + (c[S] - c[S - 1]) * M : 0, b = () => {
      d.points.length > 1 && l.push(d), d = { points: [], pressures: [] };
    };
    for (let S = 1; S < w.points.length; S++) {
      const M = w.points[S - 1], k = w.points[S], z = is(M, k, e, n, p);
      if (!z) {
        d.points.length === 0 && h(M, y(S, 0)), h(k, y(S, 1));
        continue;
      }
      if ($ = !0, i.wholeStroke) break;
      z.start > 1e-9 && (d.points.length === 0 && h(M, y(S, 0)), h(eo(M, k, z.start), y(S, z.start))), b(), z.end < 1 - 1e-9 && (h(eo(M, k, z.end), y(S, z.end)), h(k, y(S, 1)));
    }
    if (!$) {
      a.push(w);
      continue;
    }
    i.wholeStroke || (b(), l.forEach((S, M) => {
      const k = M === 0 ? w.id : cs(w.id, g);
      a.push(ss(w, k, S.points, c ? S.pressures : void 0));
    }));
  }
  return a;
}
function ds(t, e, n, r, o, i = {}) {
  return vr(t, { x: e, y: n }, { x: e, y: n }, r, o, i);
}
function hs(t, e, n) {
  const r = 6 / n;
  let o = null, i = null;
  const a = [], s = [t.minX, (t.minX + t.maxX) / 2, t.maxX], m = [t.minY, (t.minY + t.maxY) / 2, t.maxY];
  for (const g of e) {
    const u = yt(g), w = [u.minX, (u.minX + u.maxX) / 2, u.maxX], x = [u.minY, (u.minY + u.maxY) / 2, u.maxY];
    for (const f of s) for (const p of w) {
      const v = p - f;
      Math.abs(v) <= r && (!o || Math.abs(v) < Math.abs(o.delta)) && (o = { delta: v, at: p });
    }
    for (const f of m) for (const p of x) {
      const v = p - f;
      Math.abs(v) <= r && (!i || Math.abs(v) < Math.abs(i.delta)) && (i = { delta: v, at: p });
    }
  }
  return o && a.push({ x1: o.at, y1: t.minY - 1e3, x2: o.at, y2: t.maxY + 1e3 }), i && a.push({ x1: t.minX - 1e3, y1: i.at, x2: t.maxX + 1e3, y2: i.at }), { dx: (o == null ? void 0 : o.delta) ?? 0, dy: (i == null ? void 0 : i.delta) ?? 0, guides: a };
}
const fs = 14, xs = (t) => t.type === "draw" || t.type === "arrow";
function ps(t) {
  const e = [];
  let n = null;
  return t.forEach((r, o) => {
    if (!xs(r)) {
      n = null;
      return;
    }
    n || (n = { zIndex: o + 1, shapes: [] }, e.push(n)), n.shapes.push(r);
  }), e;
}
function ms({
  visiblePaintOrder: t,
  selected: e,
  shapeById: n,
  allShapes: r,
  camera: o,
  interaction: i,
  eraserPos: a,
  eraserRadius: s = fs,
  guides: m,
  marquee: g,
  lasso: u,
  strokeColorOf: w
}) {
  const x = `scale(${o.z}) translate(${-o.x}, ${-o.y})`, f = (p) => {
    if (p.type === "draw" && p.points) {
      const E = p.drawMode ?? "pen", D = p.strokeWidth ?? 3, _ = w(p), H = qo(p, o.z), Q = e.has(p.id) && /* @__PURE__ */ I(
        "path",
        {
          "data-canvas-selection-halo": p.id,
          d: H.d,
          fill: "none",
          stroke: ot.blue,
          strokeOpacity: 0.35,
          strokeWidth: (H.filled ? 0 : H.width) + 6 / o.z,
          strokeLinecap: "round",
          strokeLinejoin: "round"
        },
        `${p.id}-halo`
      );
      return /* @__PURE__ */ R(dt.Fragment, { children: [
        Q,
        /* @__PURE__ */ I(
          "path",
          {
            "data-canvas-vector-shape-id": p.id,
            "data-canvas-vector-shape-type": "draw",
            "data-canvas-draw-mode": E,
            "data-canvas-stroke-width": D,
            "data-canvas-ink-style": p.inkStyle ?? "smoothed",
            d: H.d,
            fill: H.filled ? _ : "none",
            stroke: H.filled ? "none" : _,
            strokeWidth: H.width,
            strokeOpacity: E === "highlighter" ? 0.35 : void 0,
            fillOpacity: E === "highlighter" ? 0.35 : void 0,
            strokeLinecap: "round",
            strokeLinejoin: "round"
          }
        )
      ] }, p.id);
    }
    if (p.type !== "arrow") return null;
    const v = e.has(p.id) ? ot.blue : w(p), c = Vt(p, n, r), l = p.strokeWidth ?? 2.5, d = l / o.z, $ = Math.max(10, 8 + l * 2), h = Math.max(4, 2 + l), y = $ / o.z, b = h / o.z, S = c.routing === "orthogonal" && c.pathPoints ? c.pathPoints : null, M = S && S.length > 1;
    let k, z;
    if (M)
      k = or(S), z = Oo(S);
    else if (c.routing === "curved") {
      k = `M ${c.start.x} ${c.start.y} Q ${c.control.x} ${c.control.y} ${c.end.x} ${c.end.y}`;
      const E = Fe(0.94, c.start, c.control, c.end);
      z = Math.atan2(c.end.y - E.y, c.end.x - E.x);
    } else
      k = `M ${c.start.x} ${c.start.y} L ${c.end.x} ${c.end.y}`, z = Math.atan2(c.end.y - c.start.y, c.end.x - c.start.x);
    const Y = M && S.length >= 2 ? Je(S[0], S[1]) : c.routing === "orthogonal" && c.start.side ? c.start.side === "e" ? 0 : c.start.side === "w" ? Math.PI : c.start.side === "s" ? Math.PI / 2 : -Math.PI / 2 : Je(c.start, c.end), X = p.strokeStyle === "dashed" ? `${8 / o.z} ${5 / o.z}` : p.strokeStyle === "dotted" ? `${1.5 / o.z} ${4 / o.z}` : void 0, C = (E, D, _, H) => E === "dot" ? /* @__PURE__ */ I("circle", { "data-canvas-arrow-dot-radius": h, cx: D, cy: _, r: b, fill: v }) : E === "none" ? null : /* @__PURE__ */ I(
      "polygon",
      {
        "data-canvas-arrowhead-size": $,
        points: `${D},${_} ${D - y * Math.cos(H - 0.4)},${_ - y * Math.sin(H - 0.4)} ${D - y * Math.cos(H + 0.4)},${_ - y * Math.sin(H + 0.4)}`,
        fill: v
      }
    );
    return /* @__PURE__ */ R("g", { "data-canvas-vector-shape-id": p.id, "data-canvas-vector-shape-type": "arrow", "data-canvas-routing": c.routing, "data-canvas-stroke-width": l, children: [
      /* @__PURE__ */ I("path", { d: k, fill: "none", stroke: v, strokeWidth: d, strokeLinecap: "round", strokeLinejoin: "round", strokeDasharray: X }),
      C(p.arrowEnd ?? "arrow", c.end.x, c.end.y, z),
      C(p.arrowStart ?? "none", c.start.x, c.start.y, Y + Math.PI)
    ] }, p.id);
  };
  return /* @__PURE__ */ R(Pt, { children: [
    ps(t).map((p) => /* @__PURE__ */ I("svg", { "data-canvas-vector-run": "true", className: "absolute inset-0 w-full h-full pointer-events-none overflow-visible", style: { zIndex: p.zIndex }, children: /* @__PURE__ */ I("g", { transform: x, children: p.shapes.map(f) }) }, `run-${p.shapes[0].id}`)),
    /* @__PURE__ */ I("svg", { "data-canvas-vector-overlay": "true", className: "absolute inset-0 w-full h-full pointer-events-none overflow-visible", style: { zIndex: t.length + 2 }, children: /* @__PURE__ */ R("g", { transform: x, children: [
      i.kind === "connect" && i.fromId !== void 0 && i.toX !== void 0 && i.toY !== void 0 && (() => {
        const p = n.get(i.fromId);
        if (!p) return null;
        const v = Ce(p, i.toX, i.toY), c = i.hoverId ? n.get(i.hoverId) : null, l = c ? Ce(c, v.x, v.y) : { x: i.toX, y: i.toY }, d = c ? Wo(v, l, Jo(r, { id: "__preview" }, p.id, c.id)) : [v, l];
        return /* @__PURE__ */ R("g", { children: [
          /* @__PURE__ */ I("path", { d: or(d), stroke: ot.blue, strokeWidth: 2 / o.z, strokeDasharray: `${5 / o.z} ${4 / o.z}` }),
          c ? /* @__PURE__ */ I("rect", { x: yt(c).minX - 3 / o.z, y: yt(c).minY - 3 / o.z, width: yt(c).maxX - yt(c).minX + 6 / o.z, height: yt(c).maxY - yt(c).minY + 6 / o.z, fill: "none", stroke: ot.blue, strokeWidth: 2 / o.z, rx: 6 / o.z }) : /* @__PURE__ */ I("circle", { cx: l.x, cy: l.y, r: 5 / o.z, fill: ot.blue })
        ] });
      })(),
      a && /* @__PURE__ */ I("circle", { cx: a.x, cy: a.y, r: s / o.z, fill: ot.roseSoft, stroke: ot.rose, strokeWidth: 1 / o.z }),
      m.map((p, v) => /* @__PURE__ */ I("line", { x1: p.x1, y1: p.y1, x2: p.x2, y2: p.y2, stroke: ot.pink, strokeWidth: 1 / o.z, strokeDasharray: `${4 / o.z} ${4 / o.z}` }, `guide-${v}`)),
      g && /* @__PURE__ */ I("rect", { x: Math.min(g.startX, g.curX), y: Math.min(g.startY, g.curY), width: Math.abs(g.curX - g.startX), height: Math.abs(g.curY - g.startY), fill: ot.marqueeFill, stroke: ot.blue, strokeWidth: 1 / o.z }),
      u && u.points.length > 1 && /* @__PURE__ */ I(
        "polygon",
        {
          "data-canvas-lasso": "true",
          points: u.points.map((p) => `${p.x},${p.y}`).join(" "),
          fill: ot.marqueeFill,
          stroke: ot.blue,
          strokeWidth: 1.5 / o.z,
          strokeDasharray: `${5 / o.z} ${4 / o.z}`,
          strokeLinejoin: "round"
        }
      )
    ] }) })
  ] });
}
const gs = 0.1, vs = 4, Qo = 14, yr = { small: 7, medium: Qo, large: 28 }, Ee = { size: "medium", inkOnly: !0, wholeStroke: !1 }, ys = 4, bn = ["note", "card", "rect", "ellipse", "text", "image", "triangle", "diamond", "hexagon", "star", "frame"], ws = ["sans", "serif", "mono", "gothic", "korean", "chosunmyjo", "hdhyundai", "custom"], bs = /* @__PURE__ */ new Set([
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
]), ks = [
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
function ti(t) {
  return bs.has(t.trim().toLowerCase());
}
function ei(t) {
  const e = Xn(t);
  return e ? ti(e) ? e : `"${e.replace(/"/g, '\\"')}"` : "";
}
function Ms(t) {
  return Xn(t).split(",").map((e) => e.trim()).filter(Boolean).map(ei).filter(Boolean).join(", ");
}
function ni(t) {
  return Xn(t).split(",").map((e) => e.trim().replace(/^["']|["']$/g, "")).filter(Boolean).join(", ").slice(0, 120);
}
function Ue(t) {
  return t.split(",").map((e) => Xn(e).replace(/^["']|["']$/g, "")).filter(Boolean).filter((e) => !ti(e));
}
const gn = Array.from(/* @__PURE__ */ new Set([
  ...ks,
  ...Ue(Qt.sans.stack),
  ...Ue(Qt.serif.stack),
  ...Ue(Qt.mono.stack),
  ...Ue(Qt.gothic.stack),
  ...Ue(Qt.korean.stack)
]));
function Ss() {
  if (typeof document > "u" || !("fonts" in document) || typeof document.fonts.check != "function")
    return gn;
  const t = gn.filter((e) => {
    const n = ei(e);
    return n ? document.fonts.check(`12px ${n}`) : !1;
  });
  return t.length > 0 ? t : gn;
}
const $s = {
  note: 14,
  card: 16,
  text: 20,
  rect: 14,
  ellipse: 14,
  frame: 13,
  arrow: 12
}, Cs = 24, zs = 28, ri = 720;
function Kt(t) {
  return t.fontSize ?? $s[t.type] ?? 14;
}
function Ft(t) {
  var e;
  if (!t.fontFamily) return Qt.sans.stack;
  if (t.fontFamily === "custom") {
    let n = "";
    try {
      n = ni(Qi(t.customFontFamily ?? ""));
    } catch {
    }
    return Ms(n) || Qt.sans.stack;
  }
  return ((e = Qt[t.fontFamily]) == null ? void 0 : e.stack) ?? Qt.sans.stack;
}
function Ht(t) {
  return t.textAlign ? t.textAlign : ["note", "rect", "ellipse", "triangle", "diamond", "hexagon", "star"].includes(t.type) ? "center" : "left";
}
function Is(t) {
  return t === "serif" || t === "mono" || t === "sans" || t === "custom" || t === "gothic" || t === "korean" || t === "chosunmyjo" || t === "hdhyundai" ? t : "sans";
}
function Xs(t) {
  var e, n, r;
  if ((e = t.html) != null && e.includes('<ul data-list-style="dash">')) return "dash";
  if ((n = t.html) != null && n.includes("<ul>")) return "bullet";
  if ((r = t.html) != null && r.includes("<ol>")) return "number";
}
function Ys(t, e) {
  return {
    w: Math.min(ri, Math.max(Cs, Math.ceil(t))),
    h: Math.max(zs, Math.ceil(e))
  };
}
function Ns(t, e) {
  const n = t.cloneNode(!0);
  n.removeAttribute("id"), n.removeAttribute("role"), n.removeAttribute("aria-label"), n.removeAttribute("aria-multiline"), n.removeAttribute("contenteditable"), n.removeAttribute("data-seeded"), n.innerHTML = $n(t.innerHTML), (n.textContent || "").length === 0 && (n.innerHTML = "&nbsp;"), Object.assign(n.style, {
    position: "absolute",
    left: "-10000px",
    top: "-10000px",
    width: "max-content",
    minWidth: "0",
    maxWidth: `${ri}px`,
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
    fontSize: `${Kt(e)}px`,
    fontFamily: Ft(e)
  }), document.body.appendChild(n);
  const r = n.getBoundingClientRect();
  return n.remove(), Ys(r.width, r.height);
}
const oi = 11;
function Ps(t, e, n, r, o) {
  const i = Math.max(1, r);
  if (e.width <= 0 || e.height <= 0 || t.trim() === "") return n;
  const a = (g) => {
    const u = o(t, e.width, g);
    return u.width <= e.width && u.height <= e.height;
  };
  if (a(n)) return n;
  if (!a(i)) return i;
  let s = i, m = n;
  for (; m - s > 0.5; ) {
    const g = (s + m) / 2;
    a(g) ? s = g : m = g;
  }
  return Math.floor(s * 10) / 10;
}
const Es = 200, fn = /* @__PURE__ */ new Map();
function Ls(t, e, n, r) {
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
function ii(t) {
  const e = Kt(t);
  if (t.type !== "note") return e;
  const n = Math.max(0, t.w - 24), r = Math.max(0, t.h - 24), o = `${t.fontFamily ?? "sans"}|${t.customFontFamily ?? ""}|${t.textAlign ?? ""}|${t.html ?? ""}|${t.text ?? ""}|${t.w}x${t.h}|${e}`, i = fn.get(o);
  if (i !== void 0) return i;
  const a = Ft(t), s = t.html ? t.html : Jt(t.text ?? "").replace(/\n/g, "<br>"), m = Ps(
    s,
    { width: n, height: r },
    e,
    oi,
    (g, u, w) => Ls(g, a, u, w)
  );
  return fn.size >= Es && fn.clear(), fn.set(o, m), m;
}
const Ts = /* @__PURE__ */ new Set(["note", "card", "text", "rect", "ellipse", "triangle", "diamond", "hexagon", "star", "frame", "arrow"]);
function Ds({
  visiblePaintOrder: t,
  selected: e,
  editingId: n,
  camera: r,
  shapeById: o,
  allShapes: i,
  peerCursors: a,
  hoveredShapeId: s,
  dotsEnabled: m,
  isDarkMode: g,
  renderEditor: u,
  renderShapeBody: w,
  setEditingId: x,
  onBendHandleDown: f,
  onOrthogonalSegmentHandleDown: p,
  onResizeHandleDown: v,
  onRotateHandleDown: c,
  onSelectionRotateHandleDown: l,
  onConnectHandleDown: d,
  onArrowEndpointDown: $
}) {
  return /* @__PURE__ */ R(Pt, { children: [
    t.map((h, y) => {
      const b = { zIndex: y + 1, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` };
      if (h.type === "draw") return null;
      if (h.type === "arrow") {
        const k = Vt(h, o, i), z = k.routing === "orthogonal" && k.pathPoints ? mr(k.pathPoints) : k.routing === "curved" ? Fe(0.5, k.start, k.control, k.end) : { x: (k.start.x + k.end.x) / 2, y: (k.start.y + k.end.y) / 2 }, Y = n === h.id, X = zn(h), C = e.has(h.id), E = We(h).trim(), D = X || (C ? "관계 입력" : "");
        return !D && !Y ? null : /* @__PURE__ */ I("div", { "data-canvas-paint-id": h.id, className: "absolute top-0 left-0 origin-top-left", style: b, children: /* @__PURE__ */ I("div", { "data-canvas-arrow-label-hit-area": !0, className: "absolute flex items-center justify-center", style: { left: z.x - 90, top: z.y - 18, width: 180, height: 36 }, onDoubleClick: (_) => {
          _.stopPropagation(), x(h.id);
        }, children: (D || Y) && /* @__PURE__ */ I(
          "div",
          {
            "data-canvas-arrow-label": "true",
            "aria-label": E ? `관계 설명: ${E}` : "관계 설명 입력",
            title: Y ? void 0 : E ? "더블클릭하여 관계 설명 편집" : "더블클릭하여 관계 입력",
            className: `px-3 py-1 rounded-full border-2 shadow-sm ${g ? "bg-slate-900 border-slate-600 text-slate-100" : "bg-white border-slate-300 text-slate-800"}`,
            style: {
              fontSize: Kt(h),
              fontFamily: Ft(h),
              maxWidth: "100%",
              minWidth: Y ? 120 / r.z : void 0,
              minHeight: Y ? 28 / r.z : void 0,
              color: h.textColor
            },
            children: Y ? u("text-center whitespace-nowrap") : /* @__PURE__ */ I("span", { dangerouslySetInnerHTML: { __html: D } }, "canvas-view")
          }
        ) }) }, h.id);
      }
      const S = e.has(h.id), M = jt(h);
      return /* @__PURE__ */ I("div", { "data-canvas-paint-id": h.id, className: "absolute top-0 left-0 origin-top-left", style: b, children: /* @__PURE__ */ I(
        "div",
        {
          "data-canvas-locked": h.locked ? "true" : void 0,
          "data-canvas-shape-id": h.id,
          "data-canvas-shape-type": h.type,
          "data-canvas-selected": S ? "true" : void 0,
          "data-canvas-text-align": Ht(h),
          "data-canvas-text-color": h.textColor,
          "data-canvas-font-size": Kt(h),
          "data-canvas-font-family": h.fontFamily === "custom" ? h.customFontFamily ?? "custom" : h.fontFamily ?? "sans",
          "data-canvas-manual-size": h.manualSize ? "true" : void 0,
          "data-canvas-group-id": h.groupId,
          "data-canvas-list-kind": Xs(h),
          onDoubleClick: (k) => {
            k.stopPropagation(), !h.locked && Ts.has(h.type) && x(h.id);
          },
          "data-canvas-x": h.x,
          "data-canvas-y": h.y,
          "data-canvas-width": h.w,
          "data-canvas-height": h.h,
          className: "absolute",
          style: { left: M.minX, top: M.minY, width: M.maxX - M.minX, height: M.maxY - M.minY, transform: h.rotation ? `rotate(${h.rotation}rad)` : void 0, transformOrigin: "center" },
          children: w(h)
        }
      ) }, h.id);
    }),
    e.size === 1 && t.filter((h) => h.type !== "draw" && h.type !== "arrow" && !h.locked && e.has(h.id)).map((h) => {
      const y = jt(h);
      return /* @__PURE__ */ I("div", { "data-canvas-selection-id": h.id, className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ R("div", { className: "absolute", style: { left: y.minX, top: y.minY, width: y.maxX - y.minX, height: y.maxY - y.minY, transform: h.rotation ? `rotate(${h.rotation}rad)` : void 0, transformOrigin: "center" }, children: [
        /* @__PURE__ */ I("div", { "data-canvas-selection-box": "true", className: "absolute -inset-0.5 pointer-events-none", style: { outline: `${2 / r.z}px solid ${ot.blue}` } }),
        /* @__PURE__ */ R(Pt, { children: [
          ["nw", "ne", "sw", "se"].map((b) => /* @__PURE__ */ I("div", { "data-canvas-resize-handle": b, onPointerDown: (S) => v(S, h, b), className: "absolute pointer-events-auto z-20 bg-white border-2 border-blue-600 rounded-sm", style: { width: 10 / r.z, height: 10 / r.z, cursor: `${b}-resize`, left: b.includes("w") ? -5 / r.z : void 0, right: b.includes("e") ? -5 / r.z : void 0, top: b.includes("n") ? -5 / r.z : void 0, bottom: b.includes("s") ? -5 / r.z : void 0 } }, b)),
          /* @__PURE__ */ I("div", { onPointerDown: (b) => c(b, h), "data-canvas-rotate-handle": "shape", title: "드래그해서 회전 (Shift로 15도 단위)", className: "absolute pointer-events-auto z-20 bg-blue-600 rounded-full", style: { width: 16 / r.z, height: 16 / r.z, left: "50%", marginLeft: -8 / r.z, top: -32 / r.z, cursor: "grab", touchAction: "none" } })
        ] })
      ] }) }, `selection-${h.id}`);
    }),
    (e.size > 1 || i.some((h) => h.type === "draw" && e.has(h.id))) && (() => {
      const h = i.filter((S) => e.has(S.id));
      if (h.length === 0) return null;
      const y = h.some((S) => !S.locked), b = h.reduce((S, M) => {
        const k = yt(M);
        return {
          minX: Math.min(S.minX, k.minX),
          minY: Math.min(S.minY, k.minY),
          maxX: Math.max(S.maxX, k.maxX),
          maxY: Math.max(S.maxY, k.maxY)
        };
      }, yt(h[0]));
      return /* @__PURE__ */ I("div", { "data-canvas-selection-group": "true", className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ I("div", { className: "absolute", style: { left: b.minX, top: b.minY, width: b.maxX - b.minX, height: b.maxY - b.minY, outline: `${2 / r.z}px solid ${ot.blue}` }, children: y && /* @__PURE__ */ I("div", { "data-canvas-rotate-handle": "selection", onPointerDown: l, title: "드래그해서 회전 (Shift로 15도 단위)", className: "absolute pointer-events-auto bg-blue-600 rounded-full", style: { width: 16 / r.z, height: 16 / r.z, left: "50%", marginLeft: -8 / r.z, top: -32 / r.z, cursor: "grab", touchAction: "none" } }) }) });
    })(),
    m !== !1 && t.filter((h) => bn.includes(h.type) && (e.has(h.id) || h.id === s || h.locked)).map((h) => {
      const y = jt(h), b = y.maxX - y.minX, S = y.maxY - y.minY, M = Math.min(40 / r.z, Math.max(16 / r.z, Math.min(b, S) * 0.6)), k = 10 / r.z;
      return /* @__PURE__ */ I("div", { className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ I("div", { className: "absolute", style: { left: y.minX, top: y.minY, width: b, height: S, transform: h.rotation ? `rotate(${h.rotation}rad)` : void 0, transformOrigin: "center" }, children: ["n", "s", "w", "e"].map((z) => {
        const Y = z === "n" ? { left: "50%", top: -M / 2, marginLeft: -M / 2 } : z === "s" ? { left: "50%", bottom: -M / 2, marginLeft: -M / 2 } : z === "w" ? { top: "50%", left: -M / 2, marginTop: -M / 2 } : { top: "50%", right: -M / 2, marginTop: -M / 2 };
        return /* @__PURE__ */ I(
          "div",
          {
            "data-canvas-connect-dot": z,
            onPointerDown: (X) => d(X, h),
            title: "드래그해서 연결 (관계 생성)",
            className: "absolute pointer-events-auto z-20 flex items-center justify-center",
            style: { ...Y, width: M, height: M, cursor: "crosshair" },
            children: /* @__PURE__ */ I("div", { className: "rounded-full bg-blue-600 border-2 border-white shadow-sm", style: { width: k, height: k } })
          },
          `dot-${z}`
        );
      }) }) }, `connect-${h.id}`);
    }),
    e.size === 1 && i.filter((h) => h.type === "arrow" && !h.locked && e.has(h.id)).map((h) => {
      const y = Vt(h, o, i), b = (S, M) => ({
        left: (S.x - r.x) * r.z - M / 2,
        top: (S.y - r.y) * r.z - M / 2
      });
      return /* @__PURE__ */ R(dt.Fragment, { children: [
        y.routing === "orthogonal" && y.pathPoints && y.pathPoints.length > 2 ? y.pathPoints.slice(0, -1).map((S, M) => {
          var Y;
          const k = (Y = y.pathPoints) == null ? void 0 : Y[M + 1];
          if (!k) return null;
          const z = { x: (S.x + k.x) / 2, y: (S.y + k.y) / 2 };
          return /* @__PURE__ */ I("div", { "data-canvas-arrow-segment-handle": M, onPointerDown: (X) => p(X, h, M), title: "드래그해서 직각선 구간 이동", className: "absolute z-50 pointer-events-auto rounded-sm bg-white border-2 border-blue-600", style: { zIndex: t.length + 3, width: 12, height: 12, ...b(z, 12), cursor: S.x === k.x ? "ew-resize" : "ns-resize" } }, `segment-${M}`);
        }) : y.routing === "curved" && /* @__PURE__ */ I("div", { "data-canvas-arrow-bend-handle": !0, onPointerDown: (S) => f(S, h), title: "드래그해서 곡선 휘기", className: "absolute z-50 pointer-events-auto rounded-full bg-white border-2 border-blue-600", style: { zIndex: t.length + 3, width: 10, height: 10, left: (y.start.x + y.end.x) / 2 * r.z - r.x * r.z - 5, top: (y.start.y + y.end.y) / 2 * r.z - r.y * r.z - 10, cursor: "grab" } }),
        ["start", "end"].map((S) => {
          const M = S === "start" ? y.start : y.end;
          return /* @__PURE__ */ I("div", { "data-canvas-arrow-endpoint": S, onPointerDown: (k) => $(k, h, S), title: "드래그해서 끝점 이동 (노드 위에 놓으면 연결)", className: "absolute z-50 pointer-events-auto bg-white border-2 border-blue-600 rounded-full", style: { zIndex: t.length + 3, width: 12, height: 12, ...b(M, 12), cursor: "grab" } }, S);
        })
      ] }, `arrow-handles-${h.id}`);
    }),
    i.filter((h) => h.locked).map((h) => {
      const y = jt(h);
      return /* @__PURE__ */ I("div", { "data-canvas-lock-badge": h.id, title: "잠김", "aria-label": "잠긴 개체", className: "absolute pointer-events-none z-40", style: { zIndex: t.length + 4, left: (y.maxX - r.x) * r.z - 18, top: (y.minY - r.y) * r.z + 2 }, children: /* @__PURE__ */ R("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: g ? "#cbd5e1" : "#475569", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
        /* @__PURE__ */ I("rect", { x: "5", y: "11", width: "14", height: "9", rx: "2", fill: g ? "#1e293b" : "#fff" }),
        /* @__PURE__ */ I("path", { d: "M8 11V7a4 4 0 0 1 8 0v4" })
      ] }) }, `lock-badge-${h.id}`);
    }),
    a == null ? void 0 : a.map((h) => /* @__PURE__ */ R("div", { className: "absolute pointer-events-none z-40", style: { zIndex: t.length + 4, left: (h.x - r.x) * r.z, top: (h.y - r.y) * r.z, transform: "translate(-2px, -2px)" }, children: [
      /* @__PURE__ */ I("svg", { width: "20", height: "24", viewBox: "0 0 20 24", children: /* @__PURE__ */ I("path", { d: "M 1 1 L 1 18 L 6 13 L 9 20 L 12 19 L 9 12 L 15 12 Z", fill: h.color, stroke: ot.white, strokeWidth: "1.5", strokeLinejoin: "round" }) }),
      /* @__PURE__ */ I("div", { className: "mt-1 px-1.5 py-0.5 rounded text-[11px] font-medium text-white whitespace-nowrap", style: { background: h.color }, children: h.name })
    ] }, h.id))
  ] });
}
function Fs(t, e, n, r, o) {
  var S;
  const i = ct(null), [a, s] = ut({ width: 380, height: 260 });
  ee(() => {
    const M = i.current;
    if (!M) return;
    const k = () => {
      const Y = Math.max(1, Math.ceil(M.getBoundingClientRect().width)), X = Math.max(1, Math.ceil(M.getBoundingClientRect().height));
      s((C) => C.width === Y && C.height === X ? C : { width: Y, height: X });
    };
    if (k(), typeof ResizeObserver > "u") return;
    const z = new ResizeObserver(k);
    return z.observe(M), () => z.disconnect();
  }, [t, n, e]);
  const m = a.width, g = a.height, u = e.reduce((M, k) => {
    const z = yt(k);
    return {
      minX: Math.min(M.minX, z.minX),
      minY: Math.min(M.minY, z.minY),
      maxX: Math.max(M.maxX, z.maxX),
      maxY: Math.max(M.maxY, z.maxY)
    };
  }, yt(t)), w = (u.minX - r.x) * r.z, x = (u.minY - r.y) * r.z, f = (u.maxX - r.x) * r.z, p = (u.maxY - r.y) * r.z, v = Math.max(8, o.width - m - 8), c = Math.max(8, o.height - g - 8), l = (M, k) => ({ left: Math.min(Math.max(8, M), v), top: Math.min(Math.max(8, k), c) }), d = [
    l((w + f) / 2 - m / 2, x - g - 12),
    l((w + f) / 2 - m / 2, p + 12),
    l((o.width - m) / 2, 12),
    l(w - m - 12, x + (p - x - g) / 2),
    l(f + 12, x + (p - x - g) / 2)
  ], $ = n.map((M) => {
    const k = yt(M);
    return { left: (k.minX - r.x) * r.z, top: (k.minY - r.y) * r.z, right: (k.maxX - r.x) * r.z, bottom: (k.maxY - r.y) * r.z };
  });
  if (t.type === "arrow") {
    const M = Vt(t, new Map(n.map((X) => [X.id, X])), n), k = M.routing === "orthogonal" && M.pathPoints ? mr(M.pathPoints) : { x: (M.start.x + M.end.x) / 2, y: (M.start.y + M.end.y) / 2 }, z = 180 * r.z, Y = 36 * r.z;
    $.push({
      left: (k.x - r.x) * r.z - z / 2,
      top: (k.y - r.y) * r.z - Y / 2,
      right: (k.x - r.x) * r.z + z / 2,
      bottom: (k.y - r.y) * r.z + Y / 2
    });
  }
  const h = d[0], y = (M, k) => {
    const z = Math.max(0, Math.min(M.left + m, k.right) - Math.max(M.left, k.left)), Y = Math.max(0, Math.min(M.top + g, k.bottom) - Math.max(M.top, k.top));
    return z * Y;
  }, b = ((S = d.map((M) => ({
    candidate: M,
    overlap: $.reduce((k, z) => k + y(M, z), 0),
    distance: Math.hypot(M.left - h.left, M.top - h.top)
  })).sort((M, k) => M.overlap - k.overlap || M.distance - k.distance)[0]) == null ? void 0 : S.candidate) ?? h;
  return { inspectorRef: i, position: b };
}
function wr(t) {
  var e;
  return t.type === "card" && ((e = t.category) == null ? void 0 : e.toLowerCase()) === "diagram";
}
function Ws(t) {
  const e = t.type === "image" ? [] : ["color"];
  return t.type === "arrow" ? e.push("arrow") : t.type !== "image" && t.type !== "draw" && e.push("text"), e.push("arrange"), wr(t) && e.push("diagram"), e;
}
function sl(t) {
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
const Os = "#3b82f6";
function $e(t, e, n) {
  return Math.min(n, Math.max(e, t));
}
function vn(t) {
  return Math.round($e(t, 0, 255)).toString(16).padStart(2, "0");
}
function _s(t) {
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
    const s = r.split(/[,/\s]+/).filter(Boolean).slice(0, 3).map(_s);
    if (s.length === 3) return `#${s.map(vn).join("")}`;
  }
  return {
    black: "#000000",
    blue: "#0000ff",
    green: "#008000",
    red: "#ff0000",
    white: "#ffffff",
    yellow: "#ffff00"
  }[e] ?? Os;
}
function ro(t) {
  const e = Ze(t).slice(1), n = Number.parseInt(e.slice(0, 2), 16) / 255, r = Number.parseInt(e.slice(2, 4), 16) / 255, o = Number.parseInt(e.slice(4, 6), 16) / 255, i = Math.max(n, r, o), a = Math.min(n, r, o), s = i - a;
  let m = 0;
  return s !== 0 && (i === n ? m = 60 * ((r - o) / s % 6) : i === r ? m = 60 * ((o - n) / s + 2) : m = 60 * ((n - r) / s + 4)), m < 0 && (m += 360), { hue: m, saturation: i === 0 ? 0 : s / i, value: i };
}
function oo({ hue: t, saturation: e, value: n }) {
  const r = (t % 360 + 360) % 360, o = n * e, i = o * (1 - Math.abs(r / 60 % 2 - 1)), a = n - o;
  let s = 0, m = 0, g = 0;
  return r < 60 ? [s, m, g] = [o, i, 0] : r < 120 ? [s, m, g] = [i, o, 0] : r < 180 ? [s, m, g] = [0, o, i] : r < 240 ? [s, m, g] = [0, i, o] : r < 300 ? [s, m, g] = [i, 0, o] : [s, m, g] = [o, 0, i], `#${vn((s + a) * 255)}${vn((m + a) * 255)}${vn((g + a) * 255)}`;
}
function As(t, e) {
  return Math.abs(t.hue - e.hue) < 0.01 && Math.abs(t.saturation - e.saturation) < 1e-3 && Math.abs(t.value - e.value) < 1e-3;
}
function ai({ value: t, onChange: e }) {
  const [n, r] = ut(() => ro(t)), o = ct(null), i = ct(null), a = ct(null);
  zt(() => {
    const d = ro(t);
    r(($) => As($, d) ? $ : d);
  }, [t]);
  const s = (d) => {
    r(d), e(oo(d));
  }, m = (d) => {
    var S;
    const $ = (S = o.current) == null ? void 0 : S.getBoundingClientRect();
    if (!$) return;
    const h = d.clientX - ($.left + $.width / 2), y = d.clientY - ($.top + $.height / 2), b = Math.atan2(y, h) * 180 / Math.PI + 90;
    s({ ...n, hue: (b + 360) % 360 });
  }, g = (d) => {
    var h;
    const $ = (h = i.current) == null ? void 0 : h.getBoundingClientRect();
    $ && s({
      ...n,
      saturation: $e((d.clientX - $.left) / $.width, 0, 1),
      value: $e(1 - (d.clientY - $.top) / $.height, 0, 1)
    });
  }, u = (d, $) => {
    var h, y;
    $.button !== 0 && $.pointerType !== "touch" || ($.preventDefault(), $.stopPropagation(), a.current = d, (y = (h = $.currentTarget).setPointerCapture) == null || y.call(h, $.pointerId), d === "hue" ? m($) : g($));
  }, w = (d) => {
    a.current && (d.preventDefault(), a.current === "hue" ? m(d) : g(d));
  }, x = (d) => {
    var $, h;
    a.current = null;
    try {
      (h = ($ = d.currentTarget).releasePointerCapture) == null || h.call($, d.pointerId);
    } catch {
      return;
    }
  }, f = (n.hue - 90) * Math.PI / 180, p = 53, v = {
    left: 66 + Math.cos(f) * p,
    top: 66 + Math.sin(f) * p
  }, c = oo({ hue: n.hue, saturation: 1, value: 1 }), l = (d) => s({ ...n, hue: (n.hue + d + 360) % 360 });
  return /* @__PURE__ */ R("div", { className: "canvas-color-wheel", "data-canvas-color-wheel": !0, children: [
    /* @__PURE__ */ R(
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
        onPointerDown: (d) => u("hue", d),
        onPointerMove: w,
        onPointerUp: x,
        onKeyDown: (d) => {
          (d.key === "ArrowLeft" || d.key === "ArrowDown") && (d.preventDefault(), l(-1)), (d.key === "ArrowRight" || d.key === "ArrowUp") && (d.preventDefault(), l(1));
        },
        children: [
          /* @__PURE__ */ I("div", { className: "canvas-color-wheel-core", style: { background: t } }),
          /* @__PURE__ */ I("span", { className: "canvas-color-wheel-hue-marker", style: { left: v.left, top: v.top } })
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
        onPointerDown: (d) => u("sv", d),
        onPointerMove: w,
        onPointerUp: x,
        onKeyDown: (d) => {
          const $ = d.shiftKey ? 0.1 : 0.02;
          d.key === "ArrowLeft" && (d.preventDefault(), s({ ...n, saturation: $e(n.saturation - $, 0, 1) })), d.key === "ArrowRight" && (d.preventDefault(), s({ ...n, saturation: $e(n.saturation + $, 0, 1) })), d.key === "ArrowDown" && (d.preventDefault(), s({ ...n, value: $e(n.value - $, 0, 1) })), d.key === "ArrowUp" && (d.preventDefault(), s({ ...n, value: $e(n.value + $, 0, 1) }));
        },
        children: /* @__PURE__ */ I("span", { className: "canvas-color-wheel-sv-marker", style: { left: `${n.saturation * 100}%`, top: `${(1 - n.value) * 100}%` } })
      }
    ),
    /* @__PURE__ */ R("div", { className: "canvas-color-wheel-value", "aria-live": "polite", children: [
      /* @__PURE__ */ I("span", { className: "canvas-color-wheel-preview", style: { background: t }, "aria-hidden": "true" }),
      /* @__PURE__ */ I("span", { children: Ze(t).toUpperCase() })
    ] })
  ] });
}
function Bs({ s: t, isDarkMode: e, editing: n, installedFontFamilies: r, patchSelected: o, applyFormat: i, applyList: a, applyCustomFontFamily: s }) {
  const m = Kt(t), g = e ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100";
  return /* @__PURE__ */ R(Pt, { children: [
    "      ",
    /* @__PURE__ */ R("div", { className: "flex flex-wrap items-center gap-2 pointer-events-none", children: [
      /* @__PURE__ */ I("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "텍스트" }),
      /* @__PURE__ */ R("label", { title: "글씨 색", className: "pointer-events-auto w-8 h-8 rounded-lg border relative overflow-hidden cursor-pointer flex items-center justify-center text-[11px] font-bold shadow-sm", style: { background: ge(t), color: ot.white, mixBlendMode: "normal" }, children: [
        /* @__PURE__ */ I("span", { "aria-hidden": "true", children: "A" }),
        /* @__PURE__ */ I("input", { "data-canvas-control": "text-color", type: "color", "aria-label": "글씨 색", value: t.textColor ?? ge(t), onChange: (u) => o({ textColor: u.target.value }), className: "absolute inset-0 opacity-0 cursor-pointer" })
      ] }),
      /* @__PURE__ */ R("div", { className: `pointer-events-none flex items-center gap-0.5 px-1 rounded-lg border ${e ? "border-slate-700 bg-slate-950/60" : "border-slate-200 bg-slate-50"}`, children: [
        /* @__PURE__ */ I("span", { className: "px-1 text-[10px] font-medium opacity-60", children: "크기" }),
        /* @__PURE__ */ I("button", { type: "button", title: "글씨 작게", "aria-label": "글씨 작게", onClick: () => o({ fontSize: Math.max(8, m - 2) }), className: `pointer-events-auto w-7 h-7 rounded-md flex items-center justify-center ${g}`, children: /* @__PURE__ */ I(sa, { className: "w-3.5 h-3.5" }) }),
        /* @__PURE__ */ I("span", { className: "pointer-events-none w-8 text-center text-xs font-semibold tabular-nums", children: m }),
        /* @__PURE__ */ I("button", { type: "button", title: "글씨 크게", "aria-label": "글씨 크게", onClick: () => o({ fontSize: Math.min(96, m + 2) }), className: `pointer-events-auto w-7 h-7 rounded-md flex items-center justify-center ${g}`, children: /* @__PURE__ */ I(ca, { className: "w-3.5 h-3.5" }) })
      ] }),
      /* @__PURE__ */ R("label", { className: `pointer-events-auto relative flex items-center h-8 rounded-lg border ${e ? "bg-slate-950 border-slate-700" : "bg-white border-slate-200"}`, children: [
        /* @__PURE__ */ I("select", { title: "글꼴", "aria-label": "글꼴", value: t.fontFamily ?? "sans", onChange: (u) => {
          const w = Is(u.target.value);
          o(w === "custom" ? { fontFamily: "custom", customFontFamily: t.customFontFamily } : { fontFamily: w, customFontFamily: void 0 });
        }, className: `h-full min-w-20 appearance-none bg-transparent rounded-lg text-xs font-medium pl-2 pr-7 outline-none ${e ? "text-slate-200" : "text-slate-700"}`, children: ws.map((u) => /* @__PURE__ */ I("option", { value: u, className: e ? "bg-slate-900 text-slate-200" : "bg-white text-slate-800", children: Qt[u].label }, u)) }),
        /* @__PURE__ */ I(la, { className: "pointer-events-none absolute right-1.5 w-3.5 h-3.5 opacity-60" })
      ] }),
      t.fontFamily === "custom" && /* @__PURE__ */ R(Pt, { children: [
        /* @__PURE__ */ I("input", { type: "text", list: `canvas-font-families-${t.id}`, title: "폰트 직접입력", "aria-label": "폰트 직접입력", defaultValue: t.customFontFamily ?? "", onBlur: (u) => s(u.target.value), onChange: (u) => u.currentTarget.value && s(u.currentTarget.value), onKeyDown: (u) => {
          u.key === "Enter" && (u.preventDefault(), s(u.currentTarget.value));
        }, onDoubleClick: (u) => u.stopPropagation(), onPointerDown: (u) => u.stopPropagation(), placeholder: "Noto Sans KR", className: `pointer-events-auto h-8 w-44 rounded-lg border px-2 text-xs ${e ? "bg-slate-950 border-slate-700" : "bg-white border-slate-200"}` }),
        /* @__PURE__ */ I("datalist", { id: `canvas-font-families-${t.id}`, children: r.map((u) => /* @__PURE__ */ I("option", { value: u }, u)) })
      ] })
    ] }),
    /* @__PURE__ */ R("div", { className: `flex flex-wrap items-center gap-2 pt-1.5 border-t pointer-events-none ${e ? "border-slate-700" : "border-slate-100"}`, children: [
      /* @__PURE__ */ I("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "문단" }),
      /* @__PURE__ */ I("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [["left", Co, "왼쪽 정렬"], ["center", zo, "가운데 정렬"], ["right", Io, "오른쪽 정렬"]].map(([u, w, x]) => /* @__PURE__ */ I("button", { type: "button", "aria-label": x, title: x, onClick: () => o({ textAlign: u }), className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${Ht(t) === u ? "bg-blue-600 text-white shadow-sm" : g}`, children: /* @__PURE__ */ I(w, { className: "w-4 h-4" }) }, u)) }),
      n && /* @__PURE__ */ R(Pt, { children: [
        /* @__PURE__ */ I("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "목록" }),
        /* @__PURE__ */ I("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [["bullet", ua, "글머리표 목록"], ["dash", null, "대시 목록"], ["number", da, "번호 목록"]].map(([u, w, x]) => /* @__PURE__ */ I("button", { type: "button", onClick: () => a(u), "aria-label": x, title: x, className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${g}`, children: w ? /* @__PURE__ */ I(w, { className: "w-4 h-4" }) : /* @__PURE__ */ I("span", { className: "text-base leading-none", children: "–" }) }, u)) }),
        /* @__PURE__ */ I("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [{ cmd: "bold", Icon: ha, label: "굵게" }, { cmd: "italic", Icon: fa, label: "기울임" }, { cmd: "underline", Icon: xa, label: "밑줄" }].map(({ cmd: u, Icon: w, label: x }) => /* @__PURE__ */ I("button", { type: "button", onClick: () => i(u), "aria-label": x, title: x, className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${g}`, children: /* @__PURE__ */ I(w, { className: "w-4 h-4" }) }, u)) })
      ] })
    ] })
  ] });
}
const Hs = [2, 4, 6, 8], io = Math.PI / 12;
function Ks(t) {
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
      return si(t);
  }
}
function ao(t) {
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
      return si(t);
  }
}
function si(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function qn(t) {
  return t.type === "note" || t.type === "card" || t.type === "rect" || t.type === "ellipse" || t.type === "triangle" || t.type === "diamond" || t.type === "hexagon" || t.type === "star";
}
function so(t) {
  return t.type === "draw" || t.type === "arrow" || t.type === "frame" || t.type === "rect" || t.type === "ellipse" || t.type === "triangle" || t.type === "diamond" || t.type === "hexagon" || t.type === "star";
}
function js({
  shape: t,
  selection: e,
  selectionActions: n,
  shapes: r,
  camera: o,
  canvasSize: i,
  isDarkMode: a,
  editing: s,
  showPalette: m,
  installedFontFamilies: g,
  setShowPalette: u,
  setActiveColor: w,
  patchSelected: x,
  applyFormat: f,
  applyList: p,
  applyCustomFontFamily: v,
  onClose: c
}) {
  var q;
  const l = a ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100", d = e.length > 1, $ = e.some((F) => !!F.groupId), h = t.type === "draw", y = h || so(t) && !qn(t) ? "stroke" : qn(t) ? "fill" : "text", [b, S] = ut(y), [M, k] = ut("");
  ee(() => S(y), [y, t.id]);
  const z = b === "text" ? ge(t) : b === "stroke" ? t.strokeColor ?? (t.color ? vt[t.color].border : ot.ink) : De(t);
  ee(() => k(Ze(z).toUpperCase()), [z]);
  const Y = Ze(z), X = (F) => {
    x(h || b === "stroke" ? { strokeColor: F } : b === "text" ? { textColor: F } : { fillColor: F });
  }, C = (F) => {
    w(F), x(h || b === "stroke" ? { color: F, strokeColor: void 0 } : b === "text" ? { textColor: vt[F].text } : { color: F, fillColor: void 0 }), u(!1);
  }, { inspectorRef: E, position: D } = Fs(t, e, r, o, i), _ = e.every(Ks), Q = new Set(e.map(ao)).size === 1 ? ao(t) : void 0, W = Ws(t), B = t.type === "image" ? "arrange" : t.type === "arrow" ? "arrow" : W[0] ?? "color", [T, K] = ut(B);
  ee(() => {
    W.includes(T) || K(B);
  }, [B, W, T]);
  const et = t.type === "arrow" && !!((q = t.orthogonalWaypoints) != null && q.length), L = t.type === "arrow" ? t.arrowStart ?? "none" : "none", U = t.type === "arrow" ? t.arrowEnd ?? "arrow" : "arrow", tt = (F, lt, P, G, J = G) => /* @__PURE__ */ I("button", { type: "button", title: G, "aria-label": J, onClick: P, className: `h-7 min-w-9 px-2 rounded text-[11px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 ${lt ? "bg-blue-600 text-white" : l}`, children: F }), Z = (F, lt = "") => /* @__PURE__ */ I("span", { className: `px-1 text-[10px] font-semibold tracking-wide opacity-60 ${lt}`, children: F }), N = (F, lt, P, G, J = !1) => /* @__PURE__ */ I(
    "button",
    {
      type: "button",
      title: lt,
      "aria-label": lt,
      disabled: !G,
      onClick: P,
      className: `w-8 h-8 rounded-lg flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default ${J ? "text-rose-500 hover:bg-rose-500/10" : l}`,
      children: /* @__PURE__ */ I(F, { className: "w-4 h-4" })
    }
  ), O = { color: "색상", text: "텍스트", arrow: "선", arrange: "정렬", diagram: "Diagram" };
  return /* @__PURE__ */ R("div", { ref: E, "data-canvas-inspector": h ? "draw" : "text", className: `absolute z-40 pointer-events-auto flex flex-col gap-1.5 p-2 rounded-xl border shadow-xl backdrop-blur-sm max-w-[calc(100vw-2rem)] ${a ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-200 text-slate-700"}`, style: { left: D.left, top: D.top }, onPointerDown: (F) => {
    F.stopPropagation();
    const lt = F.target instanceof Element ? F.target : null;
    lt != null && lt.closest("input, select, textarea") || F.preventDefault();
  }, onClick: (F) => F.stopPropagation(), children: [
    d ? /* @__PURE__ */ R("div", { className: "flex items-center gap-1 px-1 text-[11px] font-semibold opacity-70", children: [
      /* @__PURE__ */ R("span", { className: "flex-1", children: [
        e.length,
        "개 선택됨"
      ] }),
      c && /* @__PURE__ */ I("button", { type: "button", title: "설정 닫기", "aria-label": "설정 닫기", onClick: c, className: `w-10 h-10 rounded-lg flex items-center justify-center ${l}`, children: "×" })
    ] }) : /* @__PURE__ */ R("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ I("div", { className: "flex flex-wrap items-center gap-1 pointer-events-auto flex-1", role: "tablist", "aria-label": "선택 개체 도구 그룹", children: W.map((F) => /* @__PURE__ */ I("button", { type: "button", role: "tab", "aria-selected": T === F, onClick: () => K(F), className: `h-7 px-2.5 rounded-lg text-[11px] font-semibold transition-colors ${T === F ? "bg-blue-600 text-white" : l}`, children: O[F] }, F)) }),
      c && /* @__PURE__ */ I("button", { type: "button", title: "설정 닫기", "aria-label": "설정 닫기", onClick: c, className: `w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${l}`, children: "×" })
    ] }),
    /* @__PURE__ */ R("div", { className: "relative flex items-center gap-1.5 pointer-events-none", style: { display: d || T === "color" ? void 0 : "none" }, children: [
      /* @__PURE__ */ I("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: h ? "그리기" : "색상" }),
      /* @__PURE__ */ I("button", { type: "button", title: h ? "그리기 무지개 컬러휠" : "무지개 컬러휠", "aria-label": h ? "그리기 무지개 컬러휠" : "무지개 컬러휠", onClick: () => u((F) => !F), className: `pointer-events-auto w-8 h-8 rounded-lg border flex items-center justify-center transition-colors ${a ? "border-slate-700 hover:bg-slate-800" : "border-slate-200 hover:bg-slate-50"}`, children: /* @__PURE__ */ I("span", { className: "canvas-color-wheel-trigger", "aria-hidden": "true", children: /* @__PURE__ */ I("span", { className: "canvas-color-wheel-trigger-dot", style: { background: Y } }) }) }),
      m && /* @__PURE__ */ R("div", { "data-canvas-color-popover": !0, className: `pointer-events-auto absolute left-0 top-10 z-50 flex flex-col gap-2 p-2.5 rounded-xl border shadow-xl ${a ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`, children: [
        !h && /* @__PURE__ */ R("div", { className: "canvas-color-targets", role: "tablist", "aria-label": "세부 색상 대상", children: [
          qn(t) && /* @__PURE__ */ I("button", { type: "button", role: "tab", "aria-selected": b === "fill", onClick: () => S("fill"), className: b === "fill" ? "is-active" : "", children: "배경" }),
          so(t) && /* @__PURE__ */ I("button", { type: "button", role: "tab", "aria-selected": b === "stroke", onClick: () => S("stroke"), className: b === "stroke" ? "is-active" : "", children: "선" }),
          /* @__PURE__ */ I("button", { type: "button", role: "tab", "aria-selected": b === "text", onClick: () => S("text"), className: b === "text" ? "is-active" : "", children: "글씨" })
        ] }),
        /* @__PURE__ */ I("div", { className: "canvas-color-presets", "aria-label": "기본 색상", children: Cn.map((F) => /* @__PURE__ */ I("button", { type: "button", title: vt[F].label, "aria-label": `색 ${vt[F].label}`, onClick: () => C(F), className: "canvas-color-preset", style: { background: vt[F].bg, borderColor: vt[F].border, outline: t.color === F && !t.fillColor && !t.strokeColor ? `2px solid ${ot.blue}` : void 0, outlineOffset: 1 } }, F)) }),
        /* @__PURE__ */ I(ai, { value: z, onChange: X }),
        /* @__PURE__ */ R("label", { className: "canvas-color-hex", children: [
          /* @__PURE__ */ I("span", { children: "#" }),
          /* @__PURE__ */ I(
            "input",
            {
              "data-canvas-control": "color-hex",
              type: "text",
              inputMode: "text",
              "aria-label": "HEX 색상",
              value: M.replace(/^#/, ""),
              onChange: (F) => {
                const lt = F.currentTarget.value.replace(/[^0-9a-f]/gi, "").slice(0, 6);
                k(`#${lt}`.toUpperCase()), lt.length === 6 && X(`#${lt}`);
              },
              onBlur: () => k(Ze(z).toUpperCase()),
              onPointerDown: (F) => F.stopPropagation(),
              className: "canvas-color-hex-input"
            }
          )
        ] })
      ] })
    ] }),
    !d && T !== "color" && !h && /* @__PURE__ */ R(Pt, { children: [
      T === "text" && /* @__PURE__ */ I(Bs, { s: t, isDarkMode: a, editing: s, installedFontFamilies: g, patchSelected: x, applyFormat: f, applyList: p, applyCustomFontFamily: v }),
      (T === "arrange" && t.type === "card" || T === "arrow" && t.type === "arrow") && /* @__PURE__ */ R("div", { className: `flex flex-wrap items-center gap-2 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
        t.type === "card" && /* @__PURE__ */ R(Pt, { children: [
          /* @__PURE__ */ I("div", { className: `w-px h-6 ${a ? "bg-slate-700" : "bg-slate-200"}` }),
          /* @__PURE__ */ I("input", { type: "text", title: "카드 Type", "aria-label": "카드 Type", value: t.category ?? "", placeholder: "TYPE", onPointerDown: (F) => F.stopPropagation(), onChange: (F) => x({ category: F.target.value.toUpperCase() }), className: `h-7 w-24 rounded text-[11px] px-1.5 border uppercase ${a ? "bg-slate-950 border-slate-700 text-slate-200" : "bg-white border-slate-200 text-slate-700"}` })
        ] }),
        t.type === "arrow" && /* @__PURE__ */ R("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ R("div", { className: "flex items-center gap-1", children: [
            Z("경로"),
            tt("직선", (t.routing ?? "straight") === "straight", () => x({ routing: "straight", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직선"),
            tt("직각", t.routing === "orthogonal", () => x({ routing: "orthogonal", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직각: 자동으로 장애물 회피"),
            tt("곡선", (t.routing ?? "") === "curved", () => x({ routing: "curved", bend: t.bend || 60, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "곡선"),
            et && tt("자동", !1, () => x({ routing: "orthogonal", orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직각 경로를 자동으로 다시 계산")
          ] }),
          /* @__PURE__ */ R("div", { className: "flex items-center gap-1", children: [
            Z("선"),
            tt("—", (t.strokeStyle ?? "solid") === "solid", () => x({ strokeStyle: "solid" }), "실선"),
            tt("- -", t.strokeStyle === "dashed", () => x({ strokeStyle: "dashed" }), "파선"),
            tt("···", t.strokeStyle === "dotted", () => x({ strokeStyle: "dotted" }), "점선")
          ] }),
          /* @__PURE__ */ R("div", { className: "flex items-center gap-1", children: [
            Z("시작"),
            tt(L === "none" ? "○" : L === "dot" ? "●" : "◀", L !== "none", () => x({ arrowStart: L === "none" ? "arrow" : L === "arrow" ? "dot" : "none" }), "시작점 표식", `시작점 표식: ${L === "none" ? "없음" : L === "dot" ? "점" : "화살표"}`)
          ] }),
          /* @__PURE__ */ R("div", { className: "flex items-center gap-1", children: [
            Z("끝"),
            tt(U === "none" ? "○" : U === "dot" ? "●" : "▶", U !== "none", () => x({ arrowEnd: U === "arrow" ? "dot" : U === "dot" ? "none" : "arrow" }), "끝점 표식", `끝점 표식: ${U === "none" ? "없음" : U === "dot" ? "점" : "화살표"}`)
          ] })
        ] })
      ] }),
      T === "diagram" && /* @__PURE__ */ I("div", { className: `pt-1.5 border-t text-[11px] opacity-70 ${a ? "border-slate-700" : "border-slate-100"}`, children: "Mermaid 소스는 오른쪽 Diagram 편집기에서 수정할 수 있습니다." })
    ] }),
    (d || T === "arrange") && /* @__PURE__ */ R("div", { className: "flex flex-wrap items-center gap-1 pointer-events-auto", children: [
      N(ga, "맨 앞으로", () => n.reorderSelected("front"), !0),
      N(Po, "앞으로", () => n.reorderSelected("forward"), !0),
      N(Eo, "뒤로", () => n.reorderSelected("backward"), !0),
      N(va, "맨 뒤로", () => n.reorderSelected("back"), !0)
    ] }),
    _ && (d || T === "color" || T === "arrow") && /* @__PURE__ */ R("div", { className: `flex flex-wrap items-center gap-1 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
      Z("굵기"),
      Hs.map((F) => /* @__PURE__ */ I(dt.Fragment, { children: tt(String(F), Q === F, () => x({ strokeWidth: F }), `굵기 ${F}`) }, F))
    ] }),
    /* @__PURE__ */ R("div", { className: `canvas-selection-actions flex flex-wrap items-center gap-1 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
      Z("선택", "canvas-selection-label"),
      /* @__PURE__ */ R("div", { className: "canvas-selection-action-buttons flex flex-wrap items-center gap-1 pointer-events-auto", children: [
        N(Xo, "그룹 (Ctrl+G)", n.group, d),
        N(pa, "그룹 해제 (Ctrl+Shift+G)", n.ungroup, $),
        N(ma, "복사 (Ctrl+C)", n.copySelected, !0),
        N(ya, "붙여넣기 (Ctrl+V)", () => {
          n.pasteClipboard();
        }, !0),
        N(rr, "복제", n.duplicateSelected, !0),
        N(Yo, "잠금/잠금 해제 (⇧⌘L)", n.toggleLocked, !0),
        N(wa, "왼쪽으로 15도 회전", () => n.rotateSelected(-io), !0),
        N(Lo, "오른쪽으로 15도 회전", () => n.rotateSelected(io), !0),
        N(ba, "회전 초기화", () => n.rotateSelected(0), !0),
        N(No, "삭제 (Delete)", n.deleteSelected, !0, !0)
      ] })
    ] })
  ] });
}
const Us = [2, 4, 6, 8], Rs = ["small", "medium", "large"], co = { small: "작게", medium: "보통", large: "크게" }, xn = 28, At = 36, Gs = [
  { tool: "draw", label: "펜", Icon: Ma },
  { tool: "highlighter", label: "형광펜", Icon: Sa },
  { tool: "eraser", label: "지우개", Icon: $a },
  { tool: "lasso", label: "올가미 선택", Icon: Ca }
], ci = "chois_canvas_strip_layout", lo = { orientation: "horizontal", position: null };
function Vs() {
  try {
    const t = typeof window > "u" ? null : window.localStorage.getItem(ci);
    if (!t) return lo;
    const e = JSON.parse(t), n = e.orientation === "vertical" ? "vertical" : "horizontal", r = e.position && Number.isFinite(e.position.x) && Number.isFinite(e.position.y) ? { x: e.position.x, y: e.position.y } : null;
    return { orientation: n, position: r };
  } catch {
    return lo;
  }
}
function uo(t) {
  try {
    typeof window < "u" && window.localStorage.setItem(ci, JSON.stringify(t));
  } catch {
  }
}
function Zn(t, e, n) {
  return {
    x: Math.round(Math.min(Math.max(8, t.x), Math.max(8, n.width - e.width - 8))),
    y: Math.round(Math.min(Math.max(8, t.y), Math.max(8, n.height - e.height - 8)))
  };
}
function qs(t) {
  return t === "draw" || t === "highlighter" || t === "eraser" || t === "lasso";
}
function ur(t, e) {
  return { boxShadow: `0 0 0 2px ${e ? "#0f172a" : "#ffffff"}, 0 0 0 4px ${t}` };
}
function Zs({
  tool: t,
  activeColor: e,
  customColor: n,
  onSelectCustomColor: r,
  drawStrokeWidth: o,
  drawInkStyle: i,
  objectSnapEnabled: a,
  onSelectInkStyle: s,
  onSelectObjectSnap: m,
  isDarkMode: g,
  onSelectColor: u,
  onSelectStrokeWidth: w,
  onSelectTool: x,
  eraserSettings: f,
  onSelectEraserSettings: p
}) {
  const [v, c] = ut(null), [l, d] = ut(Vs), $ = ct(null), h = ct(null), y = qs(t), b = l.orientation === "vertical", S = (N) => {
    d(N), uo(N);
  }, M = () => {
    const N = $.current, O = (N == null ? void 0 : N.offsetParent) ?? (N == null ? void 0 : N.parentElement);
    return !N || !O ? null : { wrapper: N.getBoundingClientRect(), container: O.getBoundingClientRect() };
  };
  ee(() => {
    if (!y || !l.position) return;
    const N = M();
    if (!N || N.container.width === 0) return;
    const O = Zn(l.position, N.wrapper, N.container);
    (O.x !== l.position.x || O.y !== l.position.y) && S({ ...l, position: O });
  });
  const k = (N) => {
    const O = M();
    if (O) {
      N.preventDefault(), h.current = {
        pointerId: N.pointerId,
        startX: N.clientX,
        startY: N.clientY,
        originX: O.wrapper.left - O.container.left,
        originY: O.wrapper.top - O.container.top
      };
      try {
        N.currentTarget.setPointerCapture(N.pointerId);
      } catch {
      }
    }
  }, z = (N) => {
    const O = h.current;
    if (!O || O.pointerId !== N.pointerId) return;
    const q = M();
    if (!q) return;
    const F = Zn(
      { x: O.originX + N.clientX - O.startX, y: O.originY + N.clientY - O.startY },
      q.wrapper,
      q.container
    );
    d((lt) => ({ ...lt, position: F }));
  }, Y = (N) => {
    !h.current || h.current.pointerId !== N.pointerId || (h.current = null, d((O) => (uo(O), O)));
  }, X = (N) => {
    const O = N.shiftKey ? 64 : 16, q = { ArrowLeft: [-O, 0], ArrowRight: [O, 0], ArrowUp: [0, -O], ArrowDown: [0, O] }[N.key];
    if (N.key === "Home") {
      N.preventDefault(), S({ ...l, position: null });
      return;
    }
    if (!q) return;
    const F = M();
    if (!F) return;
    N.preventDefault();
    const lt = l.position ?? { x: F.wrapper.left - F.container.left, y: F.wrapper.top - F.container.top };
    S({ ...l, position: Zn({ x: lt.x + q[0], y: lt.y + q[1] }, F.wrapper, F.container) });
  };
  if (!y) return null;
  const C = l.position ? l.position.x > (typeof window > "u" ? 0 : window.innerWidth / 2) : !0, E = t === "draw" || t === "highlighter", D = t === "eraser", _ = n ?? vt[e].border, H = t === "highlighter", Q = E ? v : null, W = (N) => c((O) => O === N ? null : N), B = g ? "bg-slate-900/90 border-slate-700 text-slate-200 shadow-slate-950/40" : "bg-white/90 border-slate-200 text-slate-700 shadow-slate-300/40", T = g ? "hover:bg-slate-800 text-slate-300" : "hover:bg-slate-100 text-slate-700", K = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500", et = /* @__PURE__ */ I(
    "span",
    {
      "aria-hidden": "true",
      style: { width: b ? 24 : 1, height: b ? 1 : 24, flex: "none", alignSelf: "center", background: g ? "#334155" : "#e2e8f0" }
    }
  ), L = (N, O, q = 0) => b ? { display: "grid", gridTemplateColumns: `repeat(${O}, auto)`, gap: N, padding: q, justifyContent: "center", flex: "none" } : { display: "flex", alignItems: "center", gap: N, padding: q, flex: "none" }, U = { background: "#2563eb", color: "#ffffff" }, tt = (N, O, q, F) => /* @__PURE__ */ I(
    "button",
    {
      type: "button",
      "aria-label": N,
      "aria-pressed": O,
      title: F,
      onClick: q,
      className: `rounded-lg px-2 py-1 text-xs font-semibold ${K} ${T}`,
      style: { minHeight: At, whiteSpace: "nowrap", flex: "none", ...O ? U : {} },
      children: N
    },
    N
  ), Z = H ? "형광펜 설정" : D ? "지우개 설정" : t === "lasso" ? "올가미 선택" : "펜 설정";
  return /* @__PURE__ */ R(
    "div",
    {
      ref: $,
      "data-canvas-pen-palette": "true",
      "data-canvas-pen-current-color": _,
      "data-canvas-strip-orientation": l.orientation,
      "data-canvas-strip-moved": l.position ? "true" : void 0,
      className: `absolute z-40 pointer-events-auto${l.position ? "" : " top-4"}`,
      style: l.position ? { left: l.position.x, top: l.position.y, maxWidth: "calc(100% - 16px)", maxHeight: "calc(100% - 16px)", display: "flex", flexDirection: "column" } : b ? { right: 16, maxHeight: "calc(100% - 96px)", display: "flex", flexDirection: "column" } : { left: "50%", transform: "translateX(-50%)", maxWidth: "calc(100% - 32px)", maxHeight: "calc(100% - 96px)", display: "flex", flexDirection: "column" },
      onPointerDown: (N) => N.stopPropagation(),
      onClick: (N) => N.stopPropagation(),
      children: [
        /* @__PURE__ */ R(
          "div",
          {
            role: "toolbar",
            "aria-label": Z,
            "aria-orientation": l.orientation,
            className: `border shadow-xl backdrop-blur-md ${B}`,
            style: {
              display: "flex",
              flexDirection: b ? "column" : "row",
              alignItems: "center",
              gap: 8,
              padding: b ? "10px 6px" : "6px 10px",
              borderRadius: b ? 24 : 999,
              overflowX: b ? "hidden" : "auto",
              overflowY: b ? "auto" : "hidden",
              // Shrinkable inside the flex-column wrapper, so a strip longer than
              // the screen scrolls instead of running off it.
              scrollbarWidth: "none",
              boxSizing: "border-box",
              maxWidth: "100%",
              minHeight: 0,
              minWidth: 0
            },
            children: [
              /* @__PURE__ */ I("div", { style: L(0, 2), children: /* @__PURE__ */ I(
                "button",
                {
                  type: "button",
                  "aria-label": "필기 막대 이동",
                  title: "끌어서 옮기기 · 두 번 누르면 원래 자리 · 방향키로도 이동",
                  "data-canvas-strip-grip": "true",
                  onPointerDown: k,
                  onPointerMove: z,
                  onPointerUp: Y,
                  onPointerCancel: Y,
                  onDoubleClick: () => S({ ...l, position: null }),
                  onKeyDown: X,
                  className: `rounded-lg flex items-center justify-center ${K} ${T}`,
                  style: { width: b ? At : 22, height: b ? 22 : At, flex: "none", cursor: "grab", touchAction: "none" },
                  children: /* @__PURE__ */ I(ka, { className: "w-4 h-4", "aria-hidden": "true", style: b ? { transform: "rotate(90deg)" } : void 0 })
                }
              ) }),
              x && /* @__PURE__ */ R(Pt, { children: [
                /* @__PURE__ */ I("div", { role: "radiogroup", "aria-label": "필기 도구", style: L(2, 2), children: Gs.map(({ tool: N, label: O, Icon: q }) => {
                  const F = t === N;
                  return /* @__PURE__ */ I(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": F,
                      "aria-label": O,
                      title: O,
                      "data-canvas-strip-tool": N,
                      onClick: () => x(N),
                      className: `rounded-lg flex items-center justify-center ${K} ${T}`,
                      style: { width: At, height: At, flex: "none", ...F ? U : {} },
                      children: /* @__PURE__ */ I(q, { className: "w-4 h-4", "aria-hidden": "true" })
                    },
                    N
                  );
                }) }),
                et
              ] }),
              E && /* @__PURE__ */ R(Pt, { children: [
                /* @__PURE__ */ R("div", { role: "radiogroup", "aria-label": "펜 색상 선택", style: L(6, 3, 4), children: [
                  Cn.map((N) => {
                    const O = vt[N], q = !n && e === N;
                    return /* @__PURE__ */ I(
                      "button",
                      {
                        type: "button",
                        role: "radio",
                        "aria-checked": q,
                        title: `${O.label} 선택`,
                        "aria-label": O.label,
                        onClick: () => u(N),
                        "data-canvas-pen-color": N,
                        "data-selected": q ? "true" : void 0,
                        className: `rounded-full ${K}`,
                        style: {
                          width: xn,
                          height: xn,
                          flex: "none",
                          backgroundColor: O.border,
                          border: `1px solid ${O.border}`,
                          ...q ? ur(O.border, g) : {}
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
                      "aria-expanded": Q === "wheel",
                      title: "직접 색상 고르기",
                      "aria-label": "직접 색상",
                      "data-canvas-pen-custom-color": "true",
                      "data-selected": n ? "true" : void 0,
                      onClick: () => W("wheel"),
                      className: `relative rounded-full ${K}`,
                      style: {
                        width: xn,
                        height: xn,
                        flex: "none",
                        background: "conic-gradient(#ef4444, #f59e0b, #eab308, #22c55e, #06b6d4, #3b82f6, #8b5cf6, #ec4899, #ef4444)",
                        ...n ? ur(n, g) : {}
                      },
                      children: n && /* @__PURE__ */ I("span", { className: "absolute rounded-full border-2 border-white", style: { inset: 5, background: n } })
                    }
                  )
                ] }),
                et,
                /* @__PURE__ */ I("div", { role: "group", "aria-label": "두께", style: L(2, 2), children: Us.map((N) => {
                  const O = o === N;
                  return /* @__PURE__ */ I(
                    "button",
                    {
                      type: "button",
                      title: `두께 ${N}px`,
                      "aria-label": `두께 ${N}px`,
                      "aria-pressed": O,
                      onClick: () => w(N),
                      className: `rounded-lg flex items-center justify-center transition-colors ${K} ${O ? "bg-blue-600 text-white" : T}`,
                      style: { width: At, height: At },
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
                et,
                /* @__PURE__ */ I(
                  "button",
                  {
                    type: "button",
                    "aria-label": "펜 설정 더 보기",
                    "aria-expanded": Q === "settings",
                    title: "보정 · 개체 정렬",
                    "data-canvas-pen-settings-toggle": "true",
                    onClick: () => W("settings"),
                    className: `rounded-lg flex items-center justify-center ${K} ${T}`,
                    style: { width: At, height: At, flex: "none", ...Q === "settings" ? U : {} },
                    children: /* @__PURE__ */ I(za, { className: "w-4 h-4", "aria-hidden": "true" })
                  }
                )
              ] }),
              D && f && p && /* @__PURE__ */ R(Pt, { children: [
                /* @__PURE__ */ I("div", { role: "radiogroup", "aria-label": "지우개 크기", style: L(2, 1), children: Rs.map((N) => {
                  const O = f.size === N, q = Math.round(yr[N] * 0.8);
                  return /* @__PURE__ */ I(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": O,
                      "aria-label": `지우개 ${co[N]}`,
                      title: `지우개 ${co[N]}`,
                      onClick: () => p({ size: N }),
                      className: `rounded-lg flex items-center justify-center ${K} ${T}`,
                      style: { width: At, height: At, flex: "none", ...O ? U : {} },
                      children: /* @__PURE__ */ I("span", { "aria-hidden": "true", style: { width: q, height: q, borderRadius: 999, border: "1.5px solid currentColor" } })
                    },
                    N
                  );
                }) }),
                et,
                tt(
                  "손글씨만",
                  f.inkOnly,
                  () => p({ inkOnly: !f.inkOnly }),
                  "켜면 메모지·도형·이미지는 지우지 않고 손글씨만 지웁니다"
                ),
                tt(
                  "획 전체",
                  f.wholeStroke,
                  () => p({ wholeStroke: !f.wholeStroke }),
                  "켜면 닿은 획을 통째로 지웁니다. 끄면 닿은 부분만 지웁니다"
                )
              ] }),
              t === "lasso" && /* @__PURE__ */ I("span", { className: "text-xs font-semibold", style: { whiteSpace: "nowrap", padding: b ? "2px 0" : "0 6px", flex: "none" }, children: "감싸서 선택" }),
              et,
              /* @__PURE__ */ I(
                "button",
                {
                  type: "button",
                  "aria-label": b ? "가로로 놓기" : "세로로 놓기",
                  title: b ? "필기 막대를 가로로" : "필기 막대를 세로로",
                  "data-canvas-strip-orientation-toggle": "true",
                  onClick: () => {
                    c(null), S({ ...l, orientation: b ? "horizontal" : "vertical" });
                  },
                  className: `rounded-lg flex items-center justify-center ${K} ${T}`,
                  style: { width: At, height: At, flex: "none" },
                  children: /* @__PURE__ */ I(Lo, { className: "w-4 h-4", "aria-hidden": "true" })
                }
              )
            ]
          }
        ),
        Q && /* @__PURE__ */ R(
          "div",
          {
            "data-canvas-pen-color-wheel": Q === "wheel" ? "true" : void 0,
            "data-canvas-pen-settings": Q === "settings" ? "true" : void 0,
            className: `border shadow-xl backdrop-blur-md ${B}`,
            style: {
              position: "absolute",
              // Below a horizontal strip; beside a vertical one, on the side with room.
              ...b ? C ? { top: 0, right: "calc(100% + 8px)" } : { top: 0, left: "calc(100% + 8px)" } : { top: "calc(100% + 8px)", left: "50%", transform: "translateX(-50%)" },
              padding: 10,
              borderRadius: 16,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8
            },
            children: [
              Q === "wheel" && r && /* @__PURE__ */ I(ai, { value: _, onChange: r }),
              Q === "settings" && /* @__PURE__ */ R(Pt, { children: [
                /* @__PURE__ */ R("div", { role: "group", "aria-label": "새 획 보정", style: { display: "flex", gap: 2 }, children: [
                  tt("보정 끔", i === "raw", () => s("raw"), "새로 그리는 획에 적용 · Apple Pencil 필압 반영"),
                  tt("보정 켬", i === "smoothed", () => s("smoothed"), "새로 그리는 획에 적용")
                ] }),
                /* @__PURE__ */ R(
                  "button",
                  {
                    type: "button",
                    "aria-label": "개체 정렬",
                    "aria-pressed": a,
                    title: "개체 이동 시 주변 개체에 자동 정렬",
                    className: `rounded-lg px-2 py-1 text-xs font-semibold ${K} ${T}`,
                    style: { minHeight: At, whiteSpace: "nowrap" },
                    onClick: () => m(!a),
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
const ho = 12, be = 8;
function Js(t, e, n) {
  const r = (t.minX + t.maxX) / 2, o = t.minY - ho - n.height, i = o >= be ? "above" : "below", a = i === "above" ? o : t.maxY + ho, s = Math.max(be, e.width - n.width - be), m = Math.max(be, e.height - n.height - be);
  return {
    placement: i,
    left: Math.min(Math.max(be, r - n.width / 2), s),
    top: Math.min(Math.max(be, a), m)
  };
}
const Qs = [2, 4, 6, 8], tc = {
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
function ec(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function fo(t) {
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
      return ec(t);
  }
}
function nc({
  selection: t,
  selectionActions: e,
  camera: n,
  canvasSize: r,
  isDarkMode: o,
  setActiveColor: i,
  patchSelected: a,
  onOpenInspector: s,
  onConvertInk: m,
  convertingInk: g
}) {
  const u = ct(null), [w, x] = ut({ width: 320, height: 44 });
  ee(() => {
    const L = u.current;
    if (!L) return;
    const U = () => {
      const Z = L.getBoundingClientRect(), N = Math.max(1, Math.ceil(Z.width)), O = Math.max(1, Math.ceil(Z.height));
      x((q) => q.width === N && q.height === O ? q : { width: N, height: O });
    };
    if (U(), typeof ResizeObserver > "u") return;
    const tt = new ResizeObserver(U);
    return tt.observe(L), () => tt.disconnect();
  }, [t]);
  const f = t.every((L) => !!L.locked), p = t.every((L) => L.type === "draw"), v = t.length === 1 ? t[0] : null, c = t.length > 1, l = v !== null && tc[v.type] === !0, d = t.every(fo), $ = t.reduce(
    (L, U) => {
      const tt = yt(U);
      return {
        minX: Math.min(L.minX, tt.minX),
        minY: Math.min(L.minY, tt.minY),
        maxX: Math.max(L.maxX, tt.maxX),
        maxY: Math.max(L.maxY, tt.maxY)
      };
    },
    yt(t[0])
  ), h = {
    minX: ($.minX - n.x) * n.z,
    minY: ($.minY - n.y) * n.z,
    maxX: ($.maxX - n.x) * n.z,
    maxY: ($.maxY - n.y) * n.z
  }, y = Js(h, r, w), [b, S] = ut(!1);
  ee(() => {
    S(!1);
  }, [t]);
  const M = o ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100", k = (L, U, tt, Z = {}) => /* @__PURE__ */ I(
    "button",
    {
      type: "button",
      title: L,
      "aria-label": L,
      disabled: Z.disabled,
      onClick: U,
      className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${Z.active ? "bg-blue-600 text-white" : M}`,
      children: /* @__PURE__ */ I(tt, { className: "w-4 h-4" })
    },
    L
  ), z = (L, U, tt, Z = !1, N = !1) => /* @__PURE__ */ I(
    "button",
    {
      type: "button",
      title: U,
      "aria-label": U,
      disabled: N,
      onClick: tt,
      className: `h-10 min-w-10 px-2 rounded-lg text-[11px] font-bold transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${Z ? "bg-blue-600 text-white" : M}`,
      children: L
    },
    `${U}-${L}`
  ), Y = (L) => {
    i(L), a(p ? { color: L, strokeColor: void 0 } : { color: L, fillColor: void 0 }), S(!1);
  }, X = new Set(t.map((L) => (p ? L.strokeColor : L.fillColor) ? null : L.color ?? null)), C = X.size === 1 ? [...X][0] : null, E = p ? en(t[0]) : De(t[0]), D = v ? Kt(v) : 14, _ = (v == null ? void 0 : v.type) === "arrow" ? v : null, H = _ ? _.arrowStart ?? "none" : "none", Q = _ ? _.arrowEnd ?? "arrow" : "arrow", W = (_ == null ? void 0 : _.routing) ?? "straight", B = new Set(t.filter(fo).map((L) => L.strokeWidth)), T = B.size === 1 ? [...B][0] : void 0, K = /* @__PURE__ */ R("div", { className: "relative", children: [
    /* @__PURE__ */ I(
      "button",
      {
        type: "button",
        title: "색상",
        "aria-label": "색상",
        disabled: f,
        onClick: () => S((L) => !L),
        className: `w-10 h-10 rounded-lg flex items-center justify-center disabled:opacity-30 ${M}`,
        children: /* @__PURE__ */ I(
          "span",
          {
            "aria-hidden": "true",
            className: "block w-5 h-5 rounded-full border",
            style: {
              background: E,
              borderColor: o ? ot.slate600 : ot.slate300
            }
          }
        )
      }
    ),
    b && !f && /* @__PURE__ */ I(
      "div",
      {
        "data-canvas-color-popover": !0,
        className: `absolute left-0 z-50 p-2 rounded-xl border shadow-xl ${o ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`,
        style: { top: y.placement === "above" ? "100%" : void 0, bottom: y.placement === "below" ? "100%" : void 0 },
        children: /* @__PURE__ */ I("div", { className: "canvas-color-presets", "aria-label": "기본 색상", style: { width: 180 }, children: Cn.map((L) => {
          const U = C === L;
          return /* @__PURE__ */ I(
            "button",
            {
              type: "button",
              title: vt[L].label,
              "aria-label": `색 ${vt[L].label}`,
              "aria-pressed": U,
              onClick: () => Y(L),
              className: "canvas-color-preset",
              style: {
                background: vt[L].bg,
                borderColor: vt[L].border,
                ...U ? ur(vt[L].border, o) : {}
              }
            },
            L
          );
        }) })
      }
    )
  ] }), et = d && /* @__PURE__ */ I(Pt, { children: Qs.map((L) => z(
    String(L),
    `굵기 ${L}`,
    () => a({ strokeWidth: L }),
    T === L,
    f
  )) });
  return /* @__PURE__ */ I(
    "div",
    {
      ref: u,
      "data-canvas-floating-bar": !0,
      role: "toolbar",
      "aria-label": "선택 개체 도구",
      className: `absolute z-40 pointer-events-auto flex items-center gap-1 px-1 rounded-xl border shadow-xl backdrop-blur-sm ${o ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-200 text-slate-700"}`,
      style: { left: y.left, top: y.top },
      onPointerDown: (L) => {
        L.stopPropagation();
        const U = L.target instanceof Element ? L.target : null;
        U != null && U.closest("input, select, textarea") || L.preventDefault();
      },
      onClick: (L) => L.stopPropagation(),
      children: f ? /* @__PURE__ */ R(Pt, { children: [
        k("잠금 해제", e.toggleLocked, Tr),
        K,
        k("복제", () => {
        }, rr, { disabled: !0 }),
        k("자세한 설정", () => {
        }, Dr, { disabled: !0 })
      ] }) : /* @__PURE__ */ R(Pt, { children: [
        K,
        l && /* @__PURE__ */ R(Pt, { children: [
          z("−", "글씨 작게", () => a({ fontSize: Math.max(8, D - 2) })),
          /* @__PURE__ */ I("span", { className: "w-8 text-center text-xs font-semibold tabular-nums", children: D }),
          z("＋", "글씨 크게", () => a({ fontSize: Math.min(96, D + 2) })),
          [
            ["left", Co, "왼쪽 정렬"],
            ["center", zo, "가운데 정렬"],
            ["right", Io, "오른쪽 정렬"]
          ].map(([L, U, tt]) => /* @__PURE__ */ I(
            "button",
            {
              type: "button",
              title: tt,
              "aria-label": tt,
              onClick: () => a({ textAlign: L }),
              className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${Ht(v) === L ? "bg-blue-600 text-white" : M}`,
              children: /* @__PURE__ */ I(U, { className: "w-4 h-4" })
            },
            L
          ))
        ] }),
        _ && /* @__PURE__ */ R(Pt, { children: [
          z("직선", "직선", () => a({ routing: "straight", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), W === "straight"),
          z("곡선", "곡선", () => a({ routing: "curved", bend: _.bend || 60, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), W === "curved"),
          z("꺾임", "꺾임", () => a({ routing: "orthogonal", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), W === "orthogonal"),
          z(
            H === "none" ? "○" : H === "dot" ? "●" : "◀",
            "시작점 표식",
            () => a({ arrowStart: H === "none" ? "arrow" : H === "arrow" ? "dot" : "none" }),
            H !== "none"
          ),
          z(
            Q === "none" ? "○" : Q === "dot" ? "●" : "▶",
            "끝점 표식",
            () => a({ arrowEnd: Q === "arrow" ? "dot" : Q === "dot" ? "none" : "arrow" }),
            Q !== "none"
          )
        ] }),
        et,
        m && t.length > 0 && t.every((L) => L.type === "draw") && k(g ? "글자로 변환 중…" : "글자로 변환", m, Ia, { disabled: g }),
        k(f ? "잠금 해제" : "잠금", e.toggleLocked, f ? Tr : Yo),
        k("복제", e.duplicateSelected, rr),
        k("앞으로", () => e.reorderSelected("forward"), Po),
        k("뒤로", () => e.reorderSelected("backward"), Eo),
        c && k("그룹", e.group, Xo),
        /* @__PURE__ */ I(
          "button",
          {
            type: "button",
            title: "삭제",
            "aria-label": "삭제",
            "data-canvas-floating-delete": "true",
            onClick: e.deleteSelected,
            className: "w-10 h-10 rounded-lg flex items-center justify-center transition-colors text-rose-500 hover:bg-rose-500/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600",
            children: /* @__PURE__ */ I(No, { className: "w-4 h-4" })
          }
        ),
        k("자세한 설정", s, Dr)
      ] })
    }
  );
}
function rc({ isDarkMode: t, onExit: e }) {
  return /* @__PURE__ */ R(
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
        /* @__PURE__ */ I(Xa, { "aria-hidden": "true", className: "h-4 w-4" }),
        /* @__PURE__ */ I("span", { children: "펜 모드 종료" })
      ]
    }
  );
}
function Jn(t) {
  const e = t.closest("[data-canvas-board-id]");
  return (e == null ? void 0 : e.getAttribute("data-canvas-pen-mode")) === "true" || ["draw", "highlighter", "eraser"].includes((e == null ? void 0 : e.getAttribute("data-canvas-active-tool")) ?? "");
}
function oc({ category: t, onCommit: e }) {
  const [n, r] = ut(!1), o = ct(null);
  return zt(() => {
    var i;
    n && ((i = o.current) == null || i.focus());
  }, [n]), /* @__PURE__ */ R(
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
        i.pointerType === "pen" || Jn(i.currentTarget) || i.stopPropagation();
      },
      onDoubleClick: (i) => i.stopPropagation(),
      onClick: (i) => {
        n || Jn(i.currentTarget) || r(!0);
      },
      onBlur: (i) => {
        if (!n) return;
        const a = (i.currentTarget.textContent || "").replace(/^\[\s*|\s*\]$/g, "").trim();
        e(a.toUpperCase() || "ENTITY"), r(!1);
      },
      onKeyDown: (i) => {
        !n && (i.key === "Enter" || i.key === " ") ? (i.preventDefault(), i.stopPropagation(), Jn(i.currentTarget) || r(!0)) : n && i.key === "Enter" && (i.preventDefault(), i.stopPropagation(), i.currentTarget.blur());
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
function ic({
  camera: t,
  editingId: e,
  isDarkMode: n,
  editorRef: r,
  commitEditorHtml: o,
  onEditorKeyDown: i,
  setShapes: a,
  onDirty: s,
  renderDiagram: m
}) {
  const g = "canvas-rich-text w-full h-full outline-none whitespace-pre-wrap break-words overflow-hidden", u = (x, f) => /* @__PURE__ */ I(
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
      onDoubleClick: (p) => p.stopPropagation(),
      onKeyDown: i,
      className: `${g} ${x}`,
      style: f
    },
    "canvas-editor"
  );
  return { renderEditor: u, renderShapeBody: (x) => {
    const f = vt[x.color ?? "blue"], p = e === x.id, v = zn(x);
    if (x.type === "frame") {
      const b = x.strokeWidth ?? 2;
      return /* @__PURE__ */ I(
        "div",
        {
          "data-canvas-stroke-width": b,
          className: "w-full h-full rounded",
          style: { border: `${b / t.z}px solid ${n ? ot.slate600 : ot.slate400}` },
          children: /* @__PURE__ */ I(
            "div",
            {
              "data-canvas-frame-label": x.id,
              className: "absolute font-semibold",
              style: {
                top: -22 / t.z,
                left: 0,
                fontSize: 13 / t.z,
                color: n ? ot.slate400 : ot.muted
              },
              children: p ? u("", { fontSize: 13 / t.z }) : We(x) || "프레임"
            }
          )
        }
      );
    }
    if (x.type === "note") {
      const b = ii(x);
      return /* @__PURE__ */ I(
        "div",
        {
          className: "w-full h-full flex items-center p-3",
          style: {
            background: De(x),
            color: f.text,
            borderRadius: 2,
            boxShadow: `0 ${3 / t.z}px ${10 / t.z}px rgba(15,23,42,0.18)`
          },
          children: p ? u("font-medium", { color: ge(x), fontSize: b, fontFamily: Ft(x), textAlign: Ht(x) }) : v ? /* @__PURE__ */ I("div", { "data-canvas-text-view": !0, className: "canvas-rich-text w-full font-medium whitespace-pre-wrap break-words overflow-hidden", style: { maxHeight: "100%", color: ge(x), fontSize: b, fontFamily: Ft(x), textAlign: Ht(x) }, dangerouslySetInnerHTML: { __html: v } }, "canvas-view") : /* @__PURE__ */ I("div", { "data-canvas-text-view": !0, className: "canvas-rich-text w-full font-medium whitespace-pre-wrap break-words overflow-hidden", style: { color: ge(x), fontSize: b, fontFamily: Ft(x), textAlign: Ht(x) }, children: /* @__PURE__ */ I("span", { className: "opacity-40", children: "메모 입력..." }) }, "canvas-view")
        }
      );
    }
    if (x.type === "card") {
      const b = x.cardStyle === "glass";
      return wr(x) && m && !p ? /* @__PURE__ */ I("div", { className: "w-full h-full overflow-hidden rounded-2xl", "data-canvas-diagram": !0, children: m(x) }) : /* @__PURE__ */ R(
        "div",
        {
          className: "w-full h-full flex flex-col p-4 rounded-2xl text-white overflow-hidden",
          style: {
            background: b ? ot.glassFill : x.fillColor ?? ot.slateCard,
            backdropFilter: b ? "blur(12px)" : void 0,
            WebkitBackdropFilter: b ? "blur(12px)" : void 0,
            border: `1px solid ${b ? ot.glassBorder : ot.darkBorder}`,
            boxShadow: b ? ot.glassShadow : ot.cardShadow
          },
          children: [
            /* @__PURE__ */ I(
              oc,
              {
                category: x.category,
                onCommit: (S) => {
                  a((M) => M.map((k) => k.id === x.id ? { ...k, category: S } : k)), s();
                }
              }
            ),
            p ? u("flex-1 font-medium", { color: x.textColor ?? ot.white, fontSize: Kt(x), fontFamily: Ft(x), textAlign: Ht(x) }) : /* @__PURE__ */ I("div", { "data-canvas-text-view": !0, className: "canvas-rich-text flex-1 font-medium break-words overflow-hidden", style: { color: x.textColor ?? ot.white, fontSize: Kt(x), fontFamily: Ft(x), textAlign: Ht(x) }, dangerouslySetInnerHTML: { __html: v } }, "canvas-view"),
            /* @__PURE__ */ R("div", { className: "text-[11px] text-slate-300 border-t border-white/10 pt-2 mt-1", children: [
              "• Type: ",
              x.category || "Entity"
            ] })
          ]
        }
      );
    }
    if (x.type === "text") {
      const b = n ? "text-slate-100" : "text-slate-900", S = {
        className: `canvas-rich-text w-full h-full font-medium whitespace-pre-wrap break-words ${b}`,
        style: { color: x.textColor, fontSize: Kt(x), fontFamily: Ft(x), textAlign: Ht(x) }
      };
      return p ? u(`font-medium ${b}`, S.style) : v ? /* @__PURE__ */ I(
        "div",
        {
          "data-canvas-text-view": !0,
          ...S,
          dangerouslySetInnerHTML: { __html: v }
        },
        "canvas-view"
      ) : /* @__PURE__ */ I("div", { "data-canvas-text-view": !0, ...S, children: /* @__PURE__ */ I("span", { className: "opacity-40", children: "텍스트 입력..." }) }, "canvas-view");
    }
    if (x.type === "image") {
      const b = cr(x.src);
      return b ? /* @__PURE__ */ I(
        "img",
        {
          src: b,
          alt: x.fileName || "캔버스 이미지",
          className: "w-full h-full object-contain pointer-events-none rounded-lg",
          draggable: !1
        }
      ) : null;
    }
    const c = De(x), l = jo(x), d = ge(x);
    if (x.type === "triangle" || x.type === "diamond" || x.type === "hexagon" || x.type === "star") {
      const b = x.strokeWidth ?? 2;
      return /* @__PURE__ */ R("div", { className: "relative w-full h-full", children: [
        /* @__PURE__ */ I("svg", { className: "absolute inset-0 w-full h-full pointer-events-none", viewBox: `0 0 ${x.w} ${x.h}`, preserveAspectRatio: "none", children: /* @__PURE__ */ I("polygon", { "data-canvas-stroke-width": b, points: Uo(x.type, x.w, x.h), fill: c, stroke: l, strokeWidth: b / t.z, strokeLinejoin: "round" }) }),
        /* @__PURE__ */ I("div", { className: "absolute inset-0 flex items-center justify-center p-3", style: { color: d }, children: p ? u("font-medium", { color: d, fontSize: Kt(x), fontFamily: Ft(x), textAlign: Ht(x) }) : /* @__PURE__ */ I("div", { "data-canvas-text-view": !0, className: "canvas-rich-text font-medium whitespace-pre-wrap break-words overflow-hidden", style: { fontSize: Kt(x), fontFamily: Ft(x), textAlign: Ht(x) }, dangerouslySetInnerHTML: { __html: v } }, "canvas-view") })
      ] });
    }
    const h = cr(x.src), y = x.type === "rect" || x.type === "ellipse" ? x.strokeWidth ?? 2 : 2;
    return /* @__PURE__ */ I(
      "div",
      {
        "data-canvas-stroke-width": y,
        className: `w-full h-full flex items-center justify-center p-3 ${x.type === "ellipse" ? "rounded-full" : "rounded-xl"}`,
        style: { background: c, border: `${y / t.z}px solid ${l}`, color: d },
        children: p ? u("font-medium", { color: d, fontSize: Kt(x), fontFamily: Ft(x), textAlign: Ht(x) }) : /* @__PURE__ */ R("div", { "data-canvas-text-view": !0, className: "canvas-rich-text font-medium whitespace-pre-wrap break-words overflow-hidden", style: { fontSize: Kt(x), fontFamily: Ft(x), textAlign: Ht(x) }, children: [
          /* @__PURE__ */ I("div", { dangerouslySetInnerHTML: { __html: v } }),
          h && /* @__PURE__ */ I(
            "a",
            {
              href: h,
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
function ac({
  containerRef: t,
  shapesRef: e,
  shapes: n,
  camera: r,
  selected: o,
  editingId: i,
  boardIdentity: a
}) {
  const [s, m] = ut({ width: 0, height: 0 });
  zt(() => {
    const p = t.current;
    if (!p) return;
    let v = -1, c = -1;
    const l = ($ = p.clientWidth, h = p.clientHeight) => {
      $ === v && h === c || (v = $, c = h, m({ width: $, height: h }));
    };
    if (l(), typeof ResizeObserver < "u") {
      const $ = new ResizeObserver((h) => {
        var b;
        const y = (b = h[0]) == null ? void 0 : b.contentRect;
        l((y == null ? void 0 : y.width) ?? p.clientWidth, (y == null ? void 0 : y.height) ?? p.clientHeight);
      });
      return $.observe(p), () => $.disconnect();
    }
    const d = () => l();
    return window.addEventListener("resize", d), () => window.removeEventListener("resize", d);
  }, [a, t]);
  const g = ne(() => new Map(n.map((p) => [p.id, p])), [n]), u = n, w = ne(() => {
    if (!t.current || s.width <= 0 || s.height <= 0) return null;
    const p = 200 / r.z;
    return {
      minX: r.x - p,
      minY: r.y - p,
      maxX: r.x + s.width / r.z + p,
      maxY: r.y + s.height / r.z + p
    };
  }, [r, t, s]), x = St((p) => {
    if (!w) return !1;
    if (p.id === i || o.has(p.id)) return !0;
    if (p.type === "arrow") {
      const c = Vt(p, g, e.current), d = (c.routing === "orthogonal" ? c.pathPoints : null) ?? [c.start, c.end], $ = Math.min(...d.map((S) => S.x)), h = Math.max(...d.map((S) => S.x)), y = Math.min(...d.map((S) => S.y)), b = Math.max(...d.map((S) => S.y));
      return h >= w.minX && $ <= w.maxX && b >= w.minY && y <= w.maxY;
    }
    const v = yt(p);
    return v.maxX >= w.minX && v.minX <= w.maxX && v.maxY >= w.minY && v.minY <= w.maxY;
  }, [i, o, g, e, w]), f = ne(
    () => u.filter(x),
    [x, u]
  );
  return { shapeById: g, visiblePaintOrder: f };
}
function sc({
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
    let p;
    try {
      p = $n(f.innerHTML);
    } catch {
      r("입력 내용이 너무 깊거나 깁니다. 일부 내용을 줄인 뒤 다시 시도해 주세요.");
      return;
    }
    const v = f.scrollHeight;
    n((c) => c.map((l) => {
      if (l.id !== e) return l;
      const d = wr(l) ? { ...l, text: We({ ...l, html: p, text: void 0 }), html: void 0 } : { ...l, html: p, text: void 0 };
      if (l.type === "text")
        return l.manualSize ? d : { ...d, ...Ns(f, l) };
      if (l.type === "arrow") return d;
      const $ = l.type === "note" ? 32 : l.type === "card" ? 96 : (
        // category header + type footer
        (l.type === "frame", 24)
      );
      if (l.type === "note" && ii(d) > oi) return d;
      const h = Math.max(l.h, v + $);
      return { ...d, h };
    })), o();
  }, [e, o]), s = (f) => {
    var p;
    (p = t.current) == null || p.focus(), document.execCommand("styleWithCSS", !1, "false"), document.execCommand(f), a();
  }, m = () => {
    var c;
    const f = (c = window.getSelection()) == null ? void 0 : c.anchorNode, p = f instanceof Element ? f : f == null ? void 0 : f.parentElement, v = p == null ? void 0 : p.closest("ul, ol");
    return v instanceof HTMLElement ? v : null;
  }, g = (f, p, v) => {
    const c = document.createElement(p);
    for (; f.firstChild; ) c.append(f.firstChild);
    return f.replaceWith(c), c;
  }, u = (f) => {
    const p = t.current;
    if (!p) return;
    p.focus();
    const v = m();
    if (f === "number")
      if ((v == null ? void 0 : v.tagName) === "OL")
        v.removeAttribute("data-list-style");
      else if ((v == null ? void 0 : v.tagName) === "UL")
        g(v, "ol");
      else {
        document.execCommand("insertOrderedList");
        const c = m();
        c == null || c.removeAttribute("data-list-style");
      }
    else if ((v == null ? void 0 : v.tagName) === "UL") {
      const c = v.dataset.listStyle;
      f === c ? document.execCommand("insertUnorderedList") : v.dataset.listStyle = f;
    } else {
      (v == null ? void 0 : v.tagName) === "OL" && document.execCommand("insertOrderedList"), document.execCommand("insertUnorderedList");
      const c = m();
      c && (c.dataset.listStyle = f);
    }
    a();
  };
  return { commitEditorHtml: a, applyFormat: s, applyList: u, onEditorKeyDown: (f) => {
    if (f.key === "Tab") {
      f.preventDefault(), document.execCommand(f.shiftKey ? "outdent" : "indent"), a();
      return;
    }
    if (f.key === " ") {
      const p = window.getSelection();
      if (p && p.isCollapsed && p.anchorNode) {
        const v = p.anchorNode, c = v.textContent || "", l = p.anchorOffset, d = c.slice(0, l).trim();
        if (!m()) {
          if (d === "-" || d === "–") {
            f.preventDefault(), v.textContent = c.slice(l), u("dash");
            return;
          }
          if (d === "*") {
            f.preventDefault(), v.textContent = c.slice(l), u("bullet");
            return;
          }
          if (d === "1.") {
            f.preventDefault(), v.textContent = c.slice(l), u("number");
            return;
          }
        }
      }
    }
  }, applyCustomFontFamily: (f) => {
    const p = ni(f);
    if (!p) {
      i({
        fontFamily: "sans",
        customFontFamily: void 0
      });
      return;
    }
    i({
      fontFamily: "custom",
      customFontFamily: p
    });
  } };
}
const xo = "chois_canvas_ink_style", po = "chois_canvas_object_snap", mo = "chois_canvas_show_grid", go = "chois_canvas_show_minimap", li = "chois_canvas_eraser";
function cc() {
  try {
    const t = Ve(li);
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
function lc(t) {
  const [e, n] = ut(() => Ve(xo) === "smoothed" ? "smoothed" : "raw"), [r, o] = ut(() => Ve(po) !== "false"), [i, a] = ut(() => Ve(mo) !== "false"), [s, m] = ut(() => Ve(go) !== "false"), g = t.drawInkStyle ?? e, u = t.objectSnapEnabled ?? r, w = t.showGrid ?? i, x = t.showMinimap ?? s;
  zt(() => Re(xo, g), [g]), zt(() => Re(po, String(u)), [u]), zt(() => Re(mo, String(w)), [w]), zt(() => Re(go, String(x)), [x]);
  const [f, p] = ut(cc);
  return zt(() => Re(li, JSON.stringify(f)), [f]), {
    drawInkStyle: g,
    objectSnapEnabled: u,
    showGrid: w,
    minimapEnabled: x,
    eraserSettings: f,
    selectInkStyle: (h) => {
      var y;
      t.drawInkStyle === void 0 && n(h), (y = t.onDrawInkStyleChange) == null || y.call(t, h);
    },
    selectObjectSnap: (h) => {
      var y;
      t.objectSnapEnabled === void 0 && o(h), (y = t.onObjectSnapEnabledChange) == null || y.call(t, h);
    },
    selectShowGrid: (h) => {
      var y;
      t.showGrid === void 0 && a(h), (y = t.onShowGridChange) == null || y.call(t, h);
    },
    selectMinimap: (h) => {
      var y;
      t.showMinimap === void 0 && m(h), (y = t.onShowMinimapChange) == null || y.call(t, h);
    },
    selectEraserSettings: (h) => p((y) => ({ ...y, ...h }))
  };
}
const ui = "chois_canvas_pen_memory", uc = [2, 4, 6, 8], dc = /^#[0-9a-f]{6}$/i, Qn = {
  pen: { color: "ink", strokeWidth: 4 },
  highlighter: { color: "yellow", strokeWidth: 4 }
};
function vo(t, e) {
  if (typeof t != "object" || t === null) return e;
  const n = t, r = typeof n.color == "string" && Cn.includes(n.color) ? n.color : e.color, o = uc.includes(n.strokeWidth) ? n.strokeWidth : e.strokeWidth, i = typeof n.customColor == "string" && dc.test(n.customColor) ? n.customColor : void 0;
  return i ? { color: r, customColor: i, strokeWidth: o } : { color: r, strokeWidth: o };
}
function hc(t) {
  const e = t ? {
    pen: { ...Qn.pen, strokeWidth: t },
    highlighter: { ...Qn.highlighter, strokeWidth: t }
  } : Qn;
  try {
    if (typeof window > "u") return e;
    const n = window.localStorage.getItem(ui);
    if (!n) return e;
    const r = JSON.parse(n);
    return { pen: vo(r.pen, e.pen), highlighter: vo(r.highlighter, e.highlighter) };
  } catch {
    return e;
  }
}
function fc(t) {
  try {
    typeof window < "u" && window.localStorage.setItem(ui, JSON.stringify(t));
  } catch {
  }
}
function xc({
  boardIdentity: t,
  tool: e,
  activeColor: n,
  defaultActiveColor: r,
  onActiveColorChange: o,
  controlledShapes: i,
  onShapesChange: a,
  onDirty: s,
  defaultDrawStrokeWidth: m
}) {
  const g = ct(null), u = ct(null), [w, x] = ut([]), f = i !== void 0 && a !== void 0, p = ct(/* @__PURE__ */ new WeakMap()), v = ne(() => {
    const j = p.current;
    return (f ? i ?? [] : w).map((rt) => {
      let it = j.get(rt);
      return it === void 0 && (it = tn(rt), j.set(rt, it)), it;
    }).filter((rt) => rt !== null);
  }, [f, i, w]), c = ct(a);
  c.current = a;
  const l = St((j) => {
    const rt = c.current;
    if (!rt) {
      x(j);
      return;
    }
    rt(typeof j == "function" ? j : () => j);
  }, []), [d, $] = ut({ x: -400, y: -300, z: 1 }), [h, y] = ut(/* @__PURE__ */ new Set()), [b, S] = ut(null), [M, k] = ut({ kind: "none" }), [z, Y] = ut(!1), [X, C] = ut([]), [E, D] = ut(""), [_, H] = ut(!1), [Q, W] = ut(null), [B, T] = ut(!1), [K, et] = ut(n ?? r ?? "blue"), L = n ?? K, U = ct(o);
  U.current = o;
  const tt = St((j) => {
    et((rt) => {
      var ht;
      const it = typeof j == "function" ? j(rt) : j;
      return (ht = U.current) == null || ht.call(U, it), it;
    });
  }, []), [Z, N] = ut(gn), O = ct(L);
  O.current = L;
  const q = ct([]), F = ct([]), lt = ct(null), P = ct(/* @__PURE__ */ new Map()), G = ct(null), J = ct(null), ft = ct([]), $t = ct(/* @__PURE__ */ new Set()), pt = ct(v), st = ct(d), mt = ct(e), nt = ct(h), Wt = ct(b), Xt = ct(!1);
  pt.current = v, st.current = d, mt.current = e, nt.current = h, Wt.current = b;
  const ze = St((j) => {
    var rt;
    Xt.current = j, j && typeof window < "u" && ((rt = window.getSelection()) == null || rt.removeAllRanges()), T(j);
  }, []), [It] = ut(() => hc(m)), [le, Ie] = ut(It.pen.color), [oe, kt] = ut(It.highlighter.color), Yt = e === "highlighter" ? oe : le, Tt = ct(Yt);
  Tt.current = Yt;
  const [Et, ie] = ut(It.pen.customColor), [Ot, Xe] = ut(It.highlighter.customColor), [Mt, qt] = ut(It.pen.strokeWidth), [Bt, Gt] = ut(It.highlighter.strokeWidth), Oe = e === "highlighter" ? Bt : Mt, Nn = St((j) => {
    mt.current === "highlighter" ? Gt(j) : qt(j);
  }, []);
  zt(() => {
    fc({
      pen: { color: le, ...Et ? { customColor: Et } : {}, strokeWidth: Mt },
      highlighter: {
        color: oe,
        ...Ot ? { customColor: Ot } : {},
        strokeWidth: Bt
      }
    });
  }, [le, Et, Mt, oe, Ot, Bt]);
  const ue = e === "highlighter" ? Ot : Et, nn = ct(ue);
  nn.current = ue;
  const Pn = St((j) => {
    mt.current === "highlighter" ? (kt(j), Xe(void 0)) : (Ie(j), ie(void 0));
  }, []), de = St((j) => {
    mt.current === "highlighter" ? Xe(j) : ie(j);
  }, []), Lt = ct({ kind: "none" }), Ye = St((j) => {
    Lt.current = j, k(j);
  }, []), _e = St((j) => {
    nt.current = j, y(j);
  }, []);
  ee(() => {
    var rt;
    const j = /* @__PURE__ */ new Set();
    nt.current = j, Wt.current = null, P.current.clear(), q.current = [], F.current = [], lt.current = null, J.current = null, ft.current = [], $t.current.clear(), Xt.current = !1, Ye({ kind: "none" }), y(j), S(null), Y(!1), C([]), W(null), T(!1), D(""), (rt = g.current) == null || rt.focus();
  }, [Ye, t]), zt(() => {
    let j = !1;
    const rt = () => {
      const ht = Ss();
      j || N(ht);
    };
    if (rt(), typeof document > "u" || !("fonts" in document)) return;
    const it = () => rt();
    return document.fonts.addEventListener("loadingdone", it), () => {
      j = !0, document.fonts.removeEventListener("loadingdone", it);
    };
  }, [t]);
  const rn = (b ? v.find((j) => j.id === b) : void 0) !== void 0;
  ee(() => {
    if (!b || !rn) return;
    const j = () => {
      const it = u.current, ht = pt.current.find((Be) => Be.id === b);
      if (!it || !ht || (it.dataset.seeded !== b && (it.innerHTML = zn(ht), it.dataset.seeded = b), document.activeElement === it)) return;
      it.focus();
      const Zt = document.createRange();
      Zt.selectNodeContents(it), Zt.collapse(!1);
      const se = window.getSelection();
      se == null || se.removeAllRanges(), se == null || se.addRange(Zt);
    };
    j();
    const rt = requestAnimationFrame(j);
    return () => cancelAnimationFrame(rt);
  }, [b, rn]);
  const Ne = St((j) => {
    l((rt) => {
      const it = typeof j == "function" ? j(rt) : j;
      return q.current.push(rt), q.current.length > 100 && q.current.shift(), F.current = [], it;
    }), s();
  }, [s]), on = St((j) => {
    if (j.length === 0) return;
    let rt = pt.current;
    for (const it of j)
      q.current.push(rt), rt = [...rt, it];
    q.current.length > 100 && q.current.splice(0, q.current.length - 100), F.current = [], l((it) => [...it, ...j]), s();
  }, [s, l]), En = St((j) => {
    const rt = new Set(pt.current.filter((it) => !it.locked && j.has(it.id)).map((it) => it.id));
    return rt.size === 0 ? !1 : (Ne((it) => it.filter((ht) => rt.has(ht.id) || ht.parentId && rt.has(ht.parentId) ? !1 : ht.type !== "arrow" ? !0 : !(ht.fromId && rt.has(ht.fromId)) && !(ht.toId && rt.has(ht.toId)))), _e(/* @__PURE__ */ new Set()), D(`${rt.size}개 삭제됨`), !0);
  }, [Ne, _e]), an = St(() => {
    lt.current = pt.current;
  }, []), gt = St(() => {
    const j = lt.current;
    lt.current = null, !(!j || j === pt.current) && (q.current.push(j), q.current.length > 100 && q.current.shift(), F.current = [], s());
  }, [s]), he = St(() => {
    const j = lt.current;
    lt.current = null, !(!j || j === pt.current) && (pt.current = j, l(j));
  }, [l]), we = St((j, rt) => {
    var Zt;
    const it = (Zt = g.current) == null ? void 0 : Zt.getBoundingClientRect(), ht = st.current;
    return it ? { x: (j - it.left) / ht.z + ht.x, y: (rt - it.top) / ht.z + ht.y } : { x: 0, y: 0 };
  }, []), ae = St(() => {
    var it;
    const j = (it = g.current) == null ? void 0 : it.getBoundingClientRect(), rt = st.current;
    return j ? { x: rt.x + j.width / 2 / rt.z, y: rt.y + j.height / 2 / rt.z } : { x: 0, y: 0 };
  }, []), Ae = St((j) => {
    const rt = new Set(pt.current.filter((ht) => j.has(ht.id) && ht.groupId).map((ht) => ht.groupId));
    if (rt.size === 0) return j;
    const it = new Set(j);
    for (const ht of pt.current) ht.groupId && rt.has(ht.groupId) && it.add(ht.id);
    return it;
  }, []);
  return {
    containerRef: g,
    editorRef: u,
    localShapes: w,
    setLocalShapes: x,
    controlled: f,
    shapes: v,
    setShapes: l,
    camera: d,
    setCamera: $,
    cameraRef: st,
    selected: h,
    setSelected: y,
    selectedRef: nt,
    editingId: b,
    setEditingId: S,
    editingIdRef: Wt,
    interaction: M,
    interactionRef: Lt,
    applyInteraction: Ye,
    isSpaceDown: z,
    setIsSpaceDown: Y,
    guides: X,
    setGuides: C,
    announcement: E,
    setAnnouncement: D,
    showInspectorPalette: _,
    setShowInspectorPalette: H,
    eraserPos: Q,
    setEraserPos: W,
    isPenMode: B,
    setIsPenMode: ze,
    penModeRef: Xt,
    activeColor: L,
    setActiveColor: tt,
    activeColorRef: O,
    drawColor: Yt,
    setDrawColor: Pn,
    drawColorRef: Tt,
    drawCustomColor: ue,
    setDrawCustomColor: de,
    drawCustomColorRef: nn,
    drawStrokeWidth: Oe,
    setDrawStrokeWidth: Nn,
    installedFontFamilies: Z,
    pointers: P,
    past: q,
    future: F,
    selectNow: _e,
    commit: Ne,
    deleteSelection: En,
    beginHistory: an,
    endHistory: gt,
    cancelHistory: he,
    toPage: we,
    viewportCentre: ae,
    expandToGroups: Ae,
    toolRef: mt,
    shapesRef: pt,
    liveStrokeCanvasRef: G,
    activeDrawRef: J,
    pendingDrawsRef: ft,
    queuedDrawIdsRef: $t,
    commitDrawBatch: on
  };
}
function pc({
  containerRef: t,
  camera: e,
  interactionRef: n,
  toolRef: r,
  pointers: o,
  shapesRef: i,
  setCamera: a,
  minZoom: s,
  maxZoom: m,
  shapes: g,
  selected: u,
  editingId: w,
  textualTypes: x,
  onZoomChange: f,
  onSelectionChange: p,
  onLocalCursor: v,
  toPage: c
}) {
  zt(() => {
    f == null || f(e.z);
  }, [e.z, f]), zt(() => {
    const k = t.current;
    if (!k) return;
    const z = (Y) => {
      if (Y.preventDefault(), Y.ctrlKey || Y.metaKey) {
        const X = k.getBoundingClientRect();
        a((C) => {
          const E = Math.min(m, Math.max(s, C.z * Math.exp(-Y.deltaY * 0.01))), D = Y.clientX - X.left, _ = Y.clientY - X.top;
          return { x: C.x + D / C.z - D / E, y: C.y + _ / C.z - _ / E, z: E };
        });
      } else
        a((X) => ({ ...X, x: X.x + Y.deltaX / X.z, y: X.y + Y.deltaY / X.z }));
    };
    return k.addEventListener("wheel", z, { passive: !1 }), () => k.removeEventListener("wheel", z);
  }, [t, m, s, a]);
  const l = ne(() => {
    const k = g.filter((z) => u.has(z.id));
    return {
      count: k.length,
      canGroup: k.length > 1,
      canUngroup: k.some((z) => !!z.groupId),
      isTextual: k.length === 1 && x.includes(k[0].type),
      selectedIds: k.map((z) => z.id)
    };
  }, [u, g, x]);
  zt(() => {
    p == null || p(l);
  }, [p, l]);
  const d = ne(() => {
    if (w) {
      const z = g.find((Y) => Y.id === w);
      return z && z.type !== "image" && z.type !== "draw" ? [z] : [];
    }
    const k = g.filter((z) => u.has(z.id));
    return k.length === 1, k;
  }, [w, u, g]), $ = ne(() => d.length === 0 ? null : d[0] ?? null, [d]), h = ct(0), [y, b] = ut(null);
  return { selectionInfo: l, inspectorSelection: d, inspectorShape: $, hoveredShapeId: y, onContainerPointerMove: (k) => {
    if (r.current === "select" && n.current.kind === "none" && o.current.size === 0 && k.pointerType !== "touch") {
      const z = c(k.clientX, k.clientY), Y = i.current, X = new Map(Y.map((D) => [D.id, D])), C = [...Y].reverse().find((D) => bn.includes(D.type) && Te(D, z.x, z.y, e.z, X, Y)), E = (C == null ? void 0 : C.id) ?? null;
      E !== y && b(E);
    } else y !== null && b(null);
    if (v) {
      const z = performance.now();
      if (z - h.current < 60) return;
      h.current = z, v(c(k.clientX, k.clientY));
    }
  }, onContainerPointerLeave: () => {
    y !== null && b(null), v == null || v(null);
  } };
}
function kn(t, e) {
  const n = new Set(e);
  for (const r of t) r.parentId && e.has(r.parentId) && n.add(r.id);
  return n;
}
const Yn = (t) => ({ x: t.x + t.w / 2, y: t.y + t.h / 2 });
function mc(t) {
  const e = [t.x, t.x + t.w], n = [t.y, t.y + t.h], r = t.rotation ?? 0;
  if (!r) return { minX: Math.min(...e), minY: Math.min(...n), maxX: Math.max(...e), maxY: Math.max(...n) };
  const o = Yn(t), i = Math.cos(r), a = Math.sin(r), s = [[e[0], n[0]], [e[1], n[0]], [e[1], n[1]], [e[0], n[1]]].map(([m, g]) => Le({ x: m, y: g }, o, i, a));
  return {
    minX: Math.min(...s.map((m) => m.x)),
    minY: Math.min(...s.map((m) => m.y)),
    maxX: Math.max(...s.map((m) => m.x)),
    maxY: Math.max(...s.map((m) => m.y))
  };
}
const Le = (t, e, n, r) => {
  const o = t.x - e.x, i = t.y - e.y;
  return { x: e.x + o * n - i * r, y: e.y + o * r + i * n };
}, dr = (t) => t.type === "draw" || t.type === "arrow";
function di(t, e) {
  const n = t.filter((o) => e.has(o.id));
  if (n.length === 0) return null;
  if (n.length === 1 && !dr(n[0])) return Yn(n[0]);
  const r = n.map(mc).reduce((o, i) => ({
    minX: Math.min(o.minX, i.minX),
    minY: Math.min(o.minY, i.minY),
    maxX: Math.max(o.maxX, i.maxX),
    maxY: Math.max(o.maxY, i.maxY)
  }));
  return { x: (r.minX + r.maxX) / 2, y: (r.minY + r.maxY) / 2 };
}
function hr(t, e, n, r) {
  const o = kn(t, e), i = Math.cos(n), a = Math.sin(n);
  return t.map((s) => {
    var u;
    if (!o.has(s.id) || s.locked || n === 0) return s;
    if (s.type === "draw" && s.points) {
      const w = s.points.map(([c, l]) => {
        const d = Le({ x: c, y: l }, r, i, a);
        return [d.x, d.y];
      }), x = w.map((c) => c[0]), f = w.map((c) => c[1]), p = Math.min(...x), v = Math.min(...f);
      return { ...s, points: w, x: p, y: v, w: Math.max(...x) - p, h: Math.max(...f) - v };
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
        orthogonalWaypoints: (u = s.orthogonalWaypoints) == null ? void 0 : u.map((f) => Le(f, r, i, a))
      };
    }
    const m = Yn(s), g = Le(m, r, i, a);
    return {
      ...s,
      x: s.x + g.x - m.x,
      y: s.y + g.y - m.y,
      rotation: (s.rotation ?? 0) + n
    };
  });
}
function gc(t, e, n) {
  if (n === 0) {
    let o = t;
    for (const i of t)
      !e.has(i.id) || i.locked || dr(i) || !i.rotation || (o = hr(o, /* @__PURE__ */ new Set([i.id]), -i.rotation, Yn(i)));
    return o.map((i) => e.has(i.id) && !dr(i) && i.rotation !== void 0 && Math.abs(i.rotation) < 1e-9 ? { ...i, rotation: void 0 } : i);
  }
  const r = di(t, e);
  return r ? hr(t, e, n, r) : t;
}
function vc(t, e, n) {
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
const yc = 2048, wc = 480;
function bc(t, e) {
  const n = Math.min(1, wc / Math.max(t, e, 1));
  return { w: Math.max(1, Math.round(t * n)), h: Math.max(1, Math.round(e * n)) };
}
function kc(t) {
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
async function Mc() {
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
async function Sc(t) {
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
async function $c(t, e = "붙여넣은 이미지") {
  const n = await Sc(t);
  try {
    const r = Math.min(1, yc / Math.max(n.width, n.height, 1)), o = Math.max(1, Math.round(n.width * r)), i = Math.max(1, Math.round(n.height * r)), a = document.createElement("canvas");
    a.width = o, a.height = i;
    const s = a.getContext("2d");
    if (!s) throw new Error("이미지를 그릴 수 없습니다.");
    return s.drawImage(n.source, 0, 0, o, i), { src: t.type === "image/png" ? a.toDataURL("image/png") : a.toDataURL("image/jpeg", 0.9), fileName: e, ...bc(n.width, n.height) };
  } finally {
    n.close();
  }
}
const Ut = 24, hi = "choi01-canvas-selection";
function yo(t) {
  var e;
  return {
    ...t,
    points: (e = t.points) == null ? void 0 : e.map(([n, r]) => [n, r]),
    orthogonalWaypoints: t.type === "arrow" && t.orthogonalWaypoints ? t.orthogonalWaypoints.map((n) => ({ ...n })) : void 0
  };
}
function Cc(t) {
  try {
    const e = JSON.parse(t);
    return !e || typeof e != "object" || !("marker" in e) || e.marker !== hi || !("shapes" in e) || !Array.isArray(e.shapes) ? null : e.shapes.map((n) => $o(n));
  } catch {
    return null;
  }
}
function zc({
  containerRef: t,
  shapesRef: e,
  clipboardRef: n,
  selectedRef: r,
  commit: o,
  deleteSelection: i,
  selectNow: a,
  setAnnouncement: s,
  createId: m,
  viewportCentre: g
}) {
  return ne(() => {
    const u = () => (g == null ? void 0 : g()) ?? { x: 0, y: 0 }, w = (c, l) => {
      o((d) => [...d, ...c]), e.current = [...e.current, ...c], a(new Set(c.map((d) => d.id))), s(l);
    }, x = async (c) => {
      const l = await Promise.all(c.map((y) => $c(y).catch(() => null))), d = u();
      let $ = d.y;
      const h = [];
      for (const y of l) {
        if (!y) continue;
        const b = tn({ id: m(), type: "image", ...y, x: d.x - y.w / 2, y: $ - (h.length === 0 ? y.h / 2 : 0) });
        b && (h.push(b), $ = b.y + y.h + 32);
      }
      return h.length === 0 ? (s("이미지를 붙여넣지 못했습니다"), !1) : (w(h, String(h.length) + "개 이미지 붙여넣음"), !0);
    }, f = (c) => {
      const l = c.replace(/\r\n?/g, `
`).split(`
`), d = Math.max(...l.map((S) => S.length)), $ = Math.min(480, Math.max(120, d * 9 + 24)), h = Math.max(44, l.length * 24 + 20), y = u(), b = tn({ id: m(), type: "text", x: y.x - $ / 2, y: y.y - h / 2, w: $, h, text: c });
      return b ? (w([b], "텍스트 붙여넣음"), !0) : !1;
    }, p = (c) => {
      const l = new Map(c.map((h) => [h.id, m()])), d = /* @__PURE__ */ new Map(), $ = c.map((h) => {
        var b;
        let y = h.groupId;
        return y && (d.has(y) || d.set(y, m("g")), y = d.get(y)), {
          ...yo(h),
          id: l.get(h.id) ?? m(),
          parentId: h.parentId ? l.get(h.parentId) ?? h.parentId : void 0,
          fromId: h.fromId ? l.get(h.fromId) ?? h.fromId : void 0,
          toId: h.toId ? l.get(h.toId) ?? h.toId : void 0,
          x: h.x + Ut,
          y: h.y + Ut,
          groupId: y,
          locked: void 0,
          points: (b = h.points) == null ? void 0 : b.map(([S, M]) => [S + Ut, M + Ut]),
          orthogonalWaypoints: h.type === "arrow" && h.orthogonalWaypoints ? h.orthogonalWaypoints.map((S) => ({ x: S.x + Ut, y: S.y + Ut })) : void 0
        };
      });
      o((h) => [...h, ...$]), a(new Set($.map((h) => h.id))), s(String($.length) + "개 붙여넣음");
    }, v = async (c) => {
      if (c.images.length > 0) return x(c.images);
      const l = c.text ? Cc(c.text) : null;
      if (l && l.length > 0)
        return p(l), !0;
      if (c.text && c.text.trim()) return f(c.text);
      const d = n.current;
      return d && d.length > 0 ? (p(d), !0) : !1;
    };
    return {
      pasteContent: v,
      pasteClipboard: async () => {
        const c = await Mc();
        if (c && await v(c)) return;
        const l = n.current;
        if (l && l.length > 0) {
          p(l);
          return;
        }
        s("붙여넣을 내용이 없습니다");
      },
      copySelected: () => {
        var d;
        const c = kn(e.current, r.current), l = e.current.filter(($) => c.has($.id)).map(yo);
        l.length !== 0 && (n.current = l, typeof navigator < "u" && ((d = navigator.clipboard) != null && d.writeText) && navigator.clipboard.writeText(JSON.stringify({ marker: hi, shapes: l })).catch(() => {
        }), s(String(l.length) + "개 복사됨"));
      },
      rotateSelected: (c) => {
        const l = r.current;
        l.size !== 0 && (o((d) => gc(d, l, c)), s(c === 0 ? "회전 초기화됨" : "회전됨"));
      },
      reorderSelected: (c) => {
        const l = r.current;
        l.size !== 0 && (o((d) => vc(d, l, c)), s("레이어 순서 변경됨"));
      },
      deleteSelected: () => {
        i(r.current);
      },
      toggleLocked: () => {
        const c = r.current;
        if (c.size === 0) return;
        const l = e.current.filter((d) => c.has(d.id)).every((d) => d.locked);
        o((d) => d.map(($) => c.has($.id) ? { ...$, locked: !l || void 0 } : $)), s(l ? "잠금 해제됨" : "잠김");
      },
      duplicateSelected: () => {
        var h;
        const c = kn(e.current, r.current);
        if (c.size === 0) return;
        const l = [], d = /* @__PURE__ */ new Map(), $ = new Map(e.current.filter((y) => c.has(y.id)).map((y) => [y.id, m()]));
        for (const y of e.current) {
          if (!c.has(y.id)) continue;
          let b = y.groupId;
          b && (d.has(b) || d.set(b, m("g")), b = d.get(b)), l.push({
            ...y,
            id: $.get(y.id) ?? m(),
            parentId: y.parentId ? $.get(y.parentId) ?? y.parentId : void 0,
            fromId: y.fromId ? $.get(y.fromId) ?? y.fromId : void 0,
            locked: void 0,
            toId: y.toId ? $.get(y.toId) ?? y.toId : void 0,
            x: y.x + Ut,
            y: y.y + Ut,
            groupId: b,
            points: (h = y.points) == null ? void 0 : h.map(([S, M]) => [S + Ut, M + Ut]),
            orthogonalWaypoints: y.type === "arrow" && y.orthogonalWaypoints ? y.orthogonalWaypoints.map((S) => ({ x: S.x + Ut, y: S.y + Ut })) : void 0
          });
        }
        o((y) => [...y, ...l]), a(new Set(l.map((y) => y.id))), s(`${l.length}개 복제됨`);
      },
      group: () => {
        var d;
        const c = r.current;
        if (c.size < 2) return;
        const l = m("g");
        o(($) => $.map((h) => c.has(h.id) ? { ...h, groupId: l } : h)), s(`${c.size}개 그룹화됨`), (d = t.current) == null || d.focus();
      },
      ungroup: () => {
        var l;
        const c = r.current;
        c.size !== 0 && (o((d) => d.map(($) => c.has($.id) ? { ...$, groupId: void 0 } : $)), s("그룹 해제됨"), (l = t.current) == null || l.focus());
      }
    };
  }, [n, o, t, m, i, a, r, s, e, g]);
}
function pn(t) {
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
function tr(t, e, n, r) {
  return { x: t.x - e / 2 / r, y: t.y - n / 2 / r, z: r };
}
function Ic(t, e, n, r) {
  return t.minX >= e.x && t.maxX <= e.x + n / e.z && t.minY >= e.y && t.maxY <= e.y + r / e.z;
}
const fi = (t) => ({
  id: "view",
  version: 1,
  shapes: t
});
function Xc(t, e) {
  return ta(fi(t), e);
}
function Yc(t, e, n) {
  return ea(fi(t), e, n);
}
function xi(t, e, n = t) {
  if (t.length === 0) return null;
  const r = new Map(n.map((c) => [c.id, c])), o = /* @__PURE__ */ new Map(), i = (c) => {
    const l = o.get(c.id);
    if (l) return l;
    const d = Vt(c, r, n);
    return o.set(c.id, d), d;
  }, a = (c) => {
    var $;
    if (c.type !== "arrow") return yt(c);
    const l = i(c), d = ($ = l.pathPoints) != null && $.length ? l.pathPoints : l.routing === "curved" ? [l.start, l.control, l.end] : [l.start, l.end];
    return {
      minX: Math.min(...d.map((h) => h.x)),
      minY: Math.min(...d.map((h) => h.y)),
      maxX: Math.max(...d.map((h) => h.x)),
      maxY: Math.max(...d.map((h) => h.y))
    };
  };
  let s = 1 / 0, m = 1 / 0, g = -1 / 0, u = -1 / 0;
  for (const c of t) {
    const l = a(c);
    s = Math.min(s, l.minX), m = Math.min(m, l.minY), g = Math.max(g, l.maxX), u = Math.max(u, l.maxY);
  }
  const w = 40, x = g - s + w * 2, f = u - m + w * 2;
  if (!Number.isFinite(x) || !Number.isFinite(f) || x > ve.maxExportDimension || f > ve.maxExportDimension || x * f > ve.maxExportPixels) return null;
  const p = (c, l, d, $, h) => {
    const y = c.fontSize ?? d, b = Ft(c), S = Zo(zn(c));
    if (S.length === 0) return "";
    const M = jt(c), k = c.textAlign === "right" ? "end" : c.textAlign === "center" ? "middle" : c.textAlign === "left" ? "start" : h, z = k === "end" ? M.maxX - 12 : k === "middle" ? (M.minX + M.maxX) / 2 : M.minX + 12, Y = M.minY + y + 12;
    return S.map((X, C) => {
      const E = X.map((D) => `<tspan style="${[
        D.bold ? "font-weight:700" : `font-weight:${$}`,
        D.italic ? "font-style:italic" : "",
        D.underline ? "text-decoration:underline" : ""
      ].filter(Boolean).join(";")}">${Jt(D.text)}</tspan>`).join("");
      return `<text x="${z}" y="${Y + C * y * 1.4}" font-family="${Jt(b)}" font-size="${y}" fill="${l}" text-anchor="${k}">${E}</text>`;
    }).join("");
  }, v = t.map((c) => {
    const l = vt[c.color ?? "blue"], d = jt(c), $ = Rt(c), h = c.rotation ? ` transform="rotate(${c.rotation * 180 / Math.PI} ${$.x} ${$.y})"` : "", y = c.strokeColor ?? (c.color ? vt[c.color].border : ot.ink);
    if (c.type === "draw" && c.points) {
      const X = qo(c), C = Jt(en(c)), E = X.opacity === 1 ? "" : ` stroke-opacity="${X.opacity}" fill-opacity="${X.opacity}"`;
      return `<path d="${X.d}" fill="${X.filled ? C : "none"}" stroke="${X.filled ? "none" : C}" stroke-width="${X.width}"${E} stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    if (c.type === "arrow") {
      const X = i(c), C = c.strokeWidth ?? 2.5, E = Math.max(10, 8 + C * 2), D = Math.max(4, 2 + C), _ = X.routing === "orthogonal" && X.pathPoints ? X.pathPoints : null, H = _ && _.length > 1, Q = H ? or(_) : X.routing === "curved" ? `M ${X.start.x} ${X.start.y} Q ${X.control.x} ${X.control.y} ${X.end.x} ${X.end.y}` : `M ${X.start.x} ${X.start.y} L ${X.end.x} ${X.end.y}`, W = H ? Oo(_) : X.routing === "curved" ? (() => {
        const tt = Fe(0.94, X.start, X.control, X.end);
        return Math.atan2(X.end.y - tt.y, X.end.x - tt.x);
      })() : Math.atan2(X.end.y - X.start.y, X.end.x - X.start.x), B = H ? Je(_[0], _[1]) : X.routing === "orthogonal" && X.start.side ? X.start.side === "e" ? 0 : X.start.side === "w" ? Math.PI : X.start.side === "s" ? Math.PI / 2 : -Math.PI / 2 : Je(X.start, X.end), T = c.strokeStyle === "dashed" ? ' stroke-dasharray="8 5"' : c.strokeStyle === "dotted" ? ' stroke-dasharray="1.5 4"' : "", K = (tt, Z, N, O) => {
        if (tt === "dot") return `<circle cx="${Z}" cy="${N}" r="${D}" fill="${y}"/>`;
        if (tt === "none") return "";
        const q = `${Z - E * Math.cos(O - 0.4)},${N - E * Math.sin(O - 0.4)}`, F = `${Z - E * Math.cos(O + 0.4)},${N - E * Math.sin(O + 0.4)}`;
        return `<polygon points="${Z},${N} ${q} ${F}" fill="${y}"/>`;
      }, et = X.routing === "orthogonal" && X.pathPoints ? mr(X.pathPoints) : X.bend === 0 ? { x: (X.start.x + X.end.x) / 2, y: (X.start.y + X.end.y) / 2 } : Fe(0.5, X.start, X.control, X.end), L = We(c), U = L ? `<text x="${et.x}" y="${et.y - 6}" text-anchor="middle" font-family="${Jt(Ft(c))}" font-size="${c.fontSize ?? 12}" fill="${y}">${Jt(L)}</text>` : "";
      return `<path d="${Q}" fill="none" stroke="${y}" stroke-width="${C}" stroke-linecap="round" stroke-linejoin="round"${T}/>` + K(c.arrowEnd ?? "arrow", X.end.x, X.end.y, W) + K(c.arrowStart ?? "none", X.start.x, X.start.y, B + Math.PI) + U;
    }
    if (c.type === "image" && c.src) {
      const X = cr(c.src);
      return X ? `<image href="${Jt(X)}" x="${d.minX}" y="${d.minY}" width="${d.maxX - d.minX}" height="${d.maxY - d.minY}"${h}/>` : "";
    }
    if (c.type === "frame")
      return `<g${h}><rect x="${d.minX}" y="${d.minY}" width="${d.maxX - d.minX}" height="${d.maxY - d.minY}" fill="none" stroke="${ot.slate400}" stroke-width="${c.strokeWidth ?? 2}" rx="4"/><text x="${d.minX}" y="${d.minY - 8}" font-family="Inter, system-ui, sans-serif" font-size="13" fill="${ot.muted}">${Jt(c.text ?? "프레임")}</text></g>`;
    if (c.type === "note")
      return `<g${h}><rect x="${d.minX}" y="${d.minY}" width="${d.maxX - d.minX}" height="${d.maxY - d.minY}" fill="${De(c)}"/><rect x="${d.minX}" y="${d.minY}" width="${d.maxX - d.minX}" height="6" fill="${l.border}"/>` + p(c, ge(c), 14, "600", "start") + "</g>";
    if (c.type === "card") {
      const X = c.cardStyle === "glass";
      return `<g${h}><rect x="${d.minX}" y="${d.minY}" width="${d.maxX - d.minX}" height="${d.maxY - d.minY}" rx="16" fill="${X ? ot.glassFill : ot.slateCard}"/><text x="${d.minX + 16}" y="${d.minY + 24}" font-family="Inter, system-ui, sans-serif" font-size="10" fill="${ot.slate400}">[ ${Jt(c.category ?? "ENTITY")} ]</text>` + p(c, ot.white, 16, "700", "start") + "</g>";
    }
    const b = c.type === "rect" || c.type === "ellipse" || c.type === "triangle" || c.type === "diamond" || c.type === "hexagon" || c.type === "star" ? c.strokeWidth ?? 2 : 2, S = De(c), M = jo(c), k = c.type === "triangle" || c.type === "diamond" || c.type === "hexagon" || c.type === "star", z = k ? Uo(c.type, d.maxX - d.minX, d.maxY - d.minY).split(" ").map((X) => {
      const [C, E] = X.split(",").map(Number);
      return `${C + d.minX},${E + d.minY}`;
    }).join(" ") : "", Y = c.type === "ellipse" ? `<ellipse cx="${(d.minX + d.maxX) / 2}" cy="${(d.minY + d.maxY) / 2}" rx="${(d.maxX - d.minX) / 2}" ry="${(d.maxY - d.minY) / 2}" fill="${S}" stroke="${M}" stroke-width="${b}"/>` : k ? `<polygon points="${z}" fill="${S}" stroke="${M}" stroke-width="${b}" stroke-linejoin="round"/>` : `<rect x="${d.minX}" y="${d.minY}" width="${d.maxX - d.minX}" height="${d.maxY - d.minY}" rx="12" fill="${S}" stroke="${M}" stroke-width="${b}"/>`;
    return `<g${h}>${Y}${p(c, l.text, 14, "700", "middle")}</g>`;
  }).join(`
`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${x}" height="${f}" viewBox="${s - w} ${m - w} ${x} ${f}"><rect x="${s - w}" y="${m - w}" width="${x}" height="${f}" fill="${e ? ot.canvasDark : ot.canvasLight}"/>` + v + "</svg>";
}
function Nc(t, e) {
  return xi(t, e);
}
function pi(t, e, n) {
  return xi(
    t.filter((r) => e.has(r.id)),
    n,
    t
  );
}
async function fr(t) {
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
  const s = 2, m = r * s, g = o * s;
  if (!Number.isSafeInteger(m) || !Number.isSafeInteger(g) || m > ve.maxExportDimension || g > ve.maxExportDimension || m * g > ve.maxExportPixels) return null;
  const u = document.createElement("canvas");
  u.width = m, u.height = g;
  const w = u.getContext("2d");
  return w ? (w.scale(s, s), w.drawImage(a, 0, 0), new Promise((x) => {
    try {
      u.toBlob((f) => x(f), "image/png");
    } catch {
      x(null);
    }
  })) : null;
}
function Pc(t, e, n) {
  if (t.length < 2) return;
  const r = t.filter(
    (x) => x.type !== "draw" && x.type !== "arrow" && x.type !== "frame" && x.type !== "image"
  );
  if (r.length < 2) return;
  const o = r.map((x, f) => ({
    id: x.id,
    i: f,
    x: Rt(x).x,
    // Deterministic jitter breaks the singularity when nodes start at
    // identical positions — otherwise every unit vector is (0, 0) and no
    // force ever separates them.
    y: Rt(x).y,
    vx: 0,
    vy: 0
  }));
  for (let x = 0; x < o.length; x++)
    for (let f = 0; f < x; f++)
      if (Math.abs(o[x].x - o[f].x) < 1 && Math.abs(o[x].y - o[f].y) < 1) {
        const p = 2 * Math.PI * x / o.length;
        o[x].x += Math.cos(p) * 10, o[x].y += Math.sin(p) * 10;
        break;
      }
  const i = new Map(o.map((x) => [x.id, x])), a = [];
  for (const x of t) {
    if (x.type !== "arrow") continue;
    const f = x.fromId ? i.get(x.fromId) : null, p = x.toId ? i.get(x.toId) : null;
    f && p && a.push([f, p]);
  }
  const s = 220, m = s * s, g = 80;
  let u = 400;
  const w = u / g;
  for (let x = 0; x < g; x++) {
    for (let f = 0; f < o.length; f++)
      o[f].vx = 0, o[f].vy = 0;
    for (let f = 0; f < o.length; f++)
      for (let p = f + 1; p < o.length; p++) {
        const v = o[f], c = o[p], l = v.x - c.x, d = v.y - c.y, $ = Math.hypot(l, d) || 0.01, h = m / $, y = l / $ * h, b = d / $ * h;
        v.vx += y, v.vy += b, c.vx -= y, c.vy -= b;
      }
    for (const [f, p] of a) {
      const v = f.x - p.x, c = f.y - p.y, l = Math.hypot(v, c) || 0.01, d = l * l / s, $ = v / l * d, h = c / l * d;
      f.vx -= $, f.vy -= h, p.vx += $, p.vy += h;
    }
    for (const f of o) {
      const p = Math.hypot(f.vx, f.vy) || 0.01, v = Math.min(p, u);
      f.x += f.vx / p * v, f.y += f.vy / p * v;
    }
    u = Math.max(0.5, u - w);
  }
  e((x) => x.map((f) => {
    const p = i.get(f.id);
    return p ? { ...f, x: p.x - f.w / 2, y: p.y - f.h / 2 } : f;
  })), n();
}
function Ec(t, {
  controlled: e,
  past: n,
  future: r,
  setLocalShapes: o,
  setCamera: i,
  selectNow: a,
  setEditingId: s
}) {
  let m;
  try {
    m = na(t);
  } catch {
    return;
  }
  e || (n.current = [], r.current = [], o(m.shapes.map(Lc))), i(m.camera), a(/* @__PURE__ */ new Set()), s(null);
}
function Lc(t) {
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
      return Tc(t);
  }
}
function Tc(t) {
  throw new ra(`Unhandled canvas shape type: ${String(t)}.`);
}
const wo = (t) => t === "draw" || t === "highlighter";
function Dc({
  ref: t,
  containerRef: e,
  shapesRef: n,
  selectedRef: r,
  cameraRef: o,
  toolRef: i,
  activeColorRef: a,
  drawColorRef: s,
  setDrawColor: m,
  setActiveColor: g,
  past: u,
  future: w,
  controlled: x,
  isDarkMode: f,
  minZoom: p,
  maxZoom: v,
  onToolChange: c,
  setSelectedStrokeWidth: l,
  onDirty: d,
  commit: $,
  selectNow: h,
  selectionActions: y,
  viewportCentre: b,
  setShapes: S,
  setLocalShapes: M,
  setCamera: k,
  setEditingId: z,
  setAnnouncement: Y,
  createId: X,
  interactionRef: C,
  activeDrawRef: E,
  pendingDrawsRef: D
}) {
  const _ = St((W) => {
    const B = b(), T = tn({
      id: X(),
      x: W.x ?? B.x - W.w / 2,
      y: W.y ?? B.y - W.h / 2,
      ...W
    });
    if (!T) throw new Error("Canvas could not create a valid shape.");
    return $((K) => [...K, T]), h(/* @__PURE__ */ new Set([T.id])), c("select"), Y(`${T.type} 추가됨`), T;
  }, [$, X, c, h, Y, b]), H = St(() => Nc(n.current, f), [f, n]), Q = St(() => pi(
    n.current,
    (r == null ? void 0 : r.current) ?? /* @__PURE__ */ new Set(),
    f
  ), [f, r, n]);
  qi(t, () => ({
    addNote: (W) => {
      _({ type: "note", w: 180, h: 180, color: W, text: "" }), z(null);
    },
    addCard: (W, B, T, K) => {
      _({ type: "card", w: 260, h: 150, text: W, category: B, cardStyle: T, color: K });
    },
    addText: () => {
      const W = _({ type: "text", w: 220, h: 44, text: "" });
      z(W.id);
    },
    addShape: (W, B, T) => {
      _({
        type: W,
        w: W === "ellipse" ? 220 : 200,
        h: W === "ellipse" ? 110 : 140,
        color: B,
        text: T ?? ""
      });
    },
    addArrow: () => {
      const W = b(), B = { id: X(), type: "arrow", x: W.x - 140, y: W.y, w: 280, h: 0 };
      $((T) => [...T, B]), h(/* @__PURE__ */ new Set([B.id])), c("select");
    },
    addImages: (W) => {
      const B = b();
      let T = B.y;
      const K = W.map((et) => {
        const L = tn({ id: X(), type: "image", ...et, x: B.x - et.w / 2, y: T });
        if (!L) throw new Error("Invalid canvas image.");
        return T += et.h + 32, L;
      });
      $((et) => [...et, ...K]), n.current = [...n.current, ...K], h(new Set(K.map((et) => et.id))), z(null), c("select");
    },
    addImage: (W, B, T, K) => {
      _({ type: "image", w: T, h: K, src: W, fileName: B });
    },
    addFileCard: (W, B, T) => {
      _({ type: "rect", w: 260, h: 120, color: "purple", text: T, src: B, fileName: W });
    },
    updateShapeText: (W, B) => {
      $((T) => T.map((K) => K.id === W && !K.locked ? { ...K, text: B, html: void 0 } : K));
    },
    setSelectedStrokeWidth: l,
    // While a pen tool is active the "active colour" is the pen colour, so
    // hosts that drive the palette through the handle see the same thing the
    // user sees on the canvas. Other tools keep the note/shape colour.
    setActiveColor: (W) => {
      wo(i.current) ? m(W) : g(W);
    },
    getActiveColor: () => wo(i.current) ? s.current : a.current,
    setTool: c,
    undo: () => {
      const W = u.current.pop();
      W && (w.current.push(n.current), S(W), h(/* @__PURE__ */ new Set()), z(null), d(), Y("실행 취소"));
    },
    redo: () => {
      const W = w.current.pop();
      W && (u.current.push(n.current), S(W), h(/* @__PURE__ */ new Set()), z(null), d(), Y("다시 실행"));
    },
    copySelected: y.copySelected,
    pasteClipboard: y.pasteClipboard,
    deleteSelected: y.deleteSelected,
    duplicateSelected: y.duplicateSelected,
    rotateSelected: y.rotateSelected,
    group: y.group,
    ungroup: y.ungroup,
    reorderSelected: y.reorderSelected,
    zoomBy: (W) => {
      k((B) => {
        var U;
        const T = (U = e.current) == null ? void 0 : U.getBoundingClientRect(), K = Math.min(v, Math.max(p, B.z * W));
        if (!T) return { ...B, z: K };
        const et = B.x + T.width / 2 / B.z, L = B.y + T.height / 2 / B.z;
        return { x: et - T.width / 2 / K, y: L - T.height / 2 / K, z: K };
      });
    },
    zoomTo: (W) => {
      k((B) => {
        var U;
        const T = (U = e.current) == null ? void 0 : U.getBoundingClientRect(), K = Math.min(v, Math.max(p, W));
        if (!T) return { ...B, z: K };
        const et = B.x + T.width / 2 / B.z, L = B.y + T.height / 2 / B.z;
        return { x: et - T.width / 2 / K, y: L - T.height / 2 / K, z: K };
      });
    },
    resetZoom: () => {
      k((W) => {
        var et;
        const B = (et = e.current) == null ? void 0 : et.getBoundingClientRect();
        if (!B) return { ...W, z: 1 };
        const T = W.x + B.width / 2 / W.z, K = W.y + B.height / 2 / W.z;
        return { x: T - B.width / 2, y: K - B.height / 2, z: 1 };
      });
    },
    zoomToFit: () => {
      var Z;
      const W = n.current, B = (Z = e.current) == null ? void 0 : Z.getBoundingClientRect();
      if (W.length === 0 || !B) return;
      let T = 1 / 0, K = 1 / 0, et = -1 / 0, L = -1 / 0;
      for (const N of W) {
        const O = yt(N);
        T = Math.min(T, O.minX), K = Math.min(K, O.minY), et = Math.max(et, O.maxX), L = Math.max(L, O.maxY);
      }
      const U = 80, tt = Math.min(v, Math.max(
        p,
        Math.min(B.width / (et - T + U * 2), B.height / (L - K + U * 2))
      ));
      k({
        x: (T + et) / 2 - B.width / 2 / tt,
        y: (K + L) / 2 - B.height / 2 / tt,
        z: tt
      });
    },
    listFrames: () => n.current.filter((W) => W.type === "frame").map((W) => ({ id: W.id, name: We(W) })),
    focusShape: (W) => {
      var L;
      const B = n.current.find((U) => U.id === W), T = (L = e.current) == null ? void 0 : L.getBoundingClientRect();
      if (!B || !T) return;
      const K = yt(B), et = qe(K, T.width, T.height, p, v);
      k({ ...et, z: Math.min(et.z, 1) });
    },
    autoLayout: () => Pc(n.current, $, () => Y("자동 배치 완료")),
    exportSvg: H,
    exportPng: () => fr(H),
    exportSvgForSelection: Q,
    exportPngForSelection: () => fr(Q),
    getSnapshot: () => ({ version: "canvas-v1", shapes: n.current, camera: o.current }),
    isInteracting: () => ((C == null ? void 0 : C.current.kind) ?? "none") !== "none" || !!(E != null && E.current) || ((D == null ? void 0 : D.current.length) ?? 0) > 0,
    loadSnapshot: (W) => Ec(W, {
      controlled: x,
      past: u,
      future: w,
      setLocalShapes: M,
      setCamera: k,
      selectNow: h,
      setEditingId: z
    })
  }), [
    _,
    H,
    Q,
    $,
    X,
    f,
    v,
    p,
    d,
    c,
    y,
    h,
    k,
    z,
    M,
    l,
    S,
    Y,
    b,
    x
  ]);
}
function Fc(t) {
  return t.altKey || !t.ctrlKey && !t.metaKey ? null : t.code === "KeyZ" ? t.shiftKey ? "redo" : "undo" : t.code === "KeyY" ? "redo" : null;
}
function Wc(t) {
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
function Oc({
  containerRef: t,
  editorRef: e,
  shapesRef: n,
  selectedRef: r,
  editingIdRef: o,
  interactionRef: i,
  applyInteraction: a,
  toolRef: s,
  past: m,
  future: g,
  textualTypes: u,
  setIsSpaceDown: w,
  setEditingId: x,
  setShapes: f,
  setAnnouncement: p,
  commit: v,
  deleteSelection: c,
  selectNow: l,
  onDirty: d,
  onToolChange: $,
  viewActionsRef: h,
  createId: y,
  selectionActions: b
}) {
  const S = St((M, k) => {
    const z = r.current;
    z.size !== 0 && v((Y) => Y.map((X) => {
      var C;
      return z.has(X.id) && !X.locked ? {
        ...X,
        x: X.x + M,
        y: X.y + k,
        points: (C = X.points) == null ? void 0 : C.map(([E, D]) => [E + M, D + k])
      } : X;
    }));
  }, [v, r]);
  zt(() => {
    const M = (C) => {
      const E = C;
      return !!E && (E.tagName === "INPUT" || E.tagName === "TEXTAREA" || E.isContentEditable);
    }, k = (C) => C instanceof Element && !!C.closest("input, select, button, textarea, option, label, [data-canvas-control]"), z = (C) => {
      var K, et, L, U, tt, Z, N, O, q, F, lt, P, G, J, ft, $t, pt;
      const E = t.current, D = document.activeElement, _ = C.target instanceof Node && !!(E != null && E.contains(C.target)), H = !!E && (D === E || E.contains(D));
      if (!_ && !H || k(C.target)) return;
      if (C.code === "Space" && !M(C.target)) {
        w(!0), C.preventDefault();
        return;
      }
      if (M(C.target)) {
        if (C.key === "Escape")
          C.preventDefault(), x(null), (K = e.current) == null || K.blur(), (et = t.current) == null || et.focus();
        else if ((C.key === "Delete" || C.key === "Backspace") && !o.current) {
          const st = r.current;
          c(st) && C.preventDefault();
        }
        return;
      }
      const Q = r.current, W = Fc(C);
      if (W) {
        if (C.preventDefault(), W === "redo") {
          const st = g.current.pop();
          st && (m.current.push(n.current), f(st), d(), p("다시 실행"));
        } else {
          const st = m.current.pop();
          st && (g.current.push(n.current), f(st), d(), p("실행 취소"));
        }
        l(/* @__PURE__ */ new Set());
        return;
      }
      const B = C.metaKey || C.ctrlKey;
      if (B && C.key.toLowerCase() === "c") {
        C.preventDefault(), b.copySelected();
        return;
      }
      if (B && C.key.toLowerCase() === "v") return;
      if (B && C.key.toLowerCase() === "d") {
        C.preventDefault(), b.duplicateSelected();
        return;
      }
      if (B && C.key.toLowerCase() === "g") {
        if (C.preventDefault(), C.shiftKey)
          Q.size > 0 && (v((st) => st.map((mt) => Q.has(mt.id) ? { ...mt, groupId: void 0 } : mt)), p("그룹 해제됨"));
        else if (Q.size > 1) {
          const st = y("g");
          v((mt) => mt.map((nt) => Q.has(nt.id) ? { ...nt, groupId: st } : nt)), p(`${Q.size}개 그룹화됨`);
        }
        return;
      }
      if (B && C.shiftKey && C.code === "KeyL") {
        C.preventDefault(), Q.size > 0 && b.toggleLocked();
        return;
      }
      if (B && C.key.toLowerCase() === "a") {
        C.preventDefault(), l(new Set(n.current.map((st) => st.id))), p(`전체 ${n.current.length}개 선택됨`);
        return;
      }
      if (C.key === "Delete" || C.key === "Backspace") {
        c(Q) && C.preventDefault();
        return;
      }
      if (C.key.startsWith("Arrow")) {
        C.preventDefault();
        const st = C.shiftKey ? 10 : 1;
        C.key === "ArrowLeft" && S(-st, 0), C.key === "ArrowRight" && S(st, 0), C.key === "ArrowUp" && S(0, -st), C.key === "ArrowDown" && S(0, st);
        return;
      }
      if (C.key === "Tab" && !o.current && n.current.length > 0) {
        C.preventDefault();
        const st = ((L = n.current.find((Wt) => Q.has(Wt.id))) == null ? void 0 : L.id) ?? null, mt = Yc(n.current, st, C.shiftKey ? -1 : 1);
        if (!mt) return;
        l(/* @__PURE__ */ new Set([mt])), (tt = (U = h == null ? void 0 : h.current) == null ? void 0 : U.revealShape) == null || tt.call(U, mt);
        const nt = n.current.find((Wt) => Wt.id === mt);
        nt && p(`${nt.type} 선택됨: ${We(nt) || "내용 없음"}`);
        return;
      }
      if ((C.metaKey || C.ctrlKey) && !C.altKey && C.code === "KeyF") {
        C.preventDefault(), (N = (Z = h == null ? void 0 : h.current) == null ? void 0 : Z.openFind) == null || N.call(Z);
        return;
      }
      if (C.altKey && !C.metaKey && !C.ctrlKey && C.code === "Digit1") {
        C.preventDefault(), (q = (O = h == null ? void 0 : h.current) == null ? void 0 : O.fitAll) == null || q.call(O);
        return;
      }
      if (C.altKey && !C.metaKey && !C.ctrlKey && C.code === "Digit2") {
        C.preventDefault(), (lt = (F = h == null ? void 0 : h.current) == null ? void 0 : F.fitSelection) == null || lt.call(F);
        return;
      }
      if (C.altKey && !C.metaKey && !C.ctrlKey && C.code === "Digit3") {
        C.preventDefault(), (G = (P = h == null ? void 0 : h.current) == null ? void 0 : P.zoomMax) == null || G.call(P);
        return;
      }
      if (!o.current && (C.code === "BracketRight" || C.code === "BracketLeft") && !C.metaKey && !C.ctrlKey && !C.altKey) {
        C.preventDefault(), (ft = (J = h == null ? void 0 : h.current) == null ? void 0 : J.smartZoom) == null || ft.call(J, C.code === "BracketRight" ? 1 : -1);
        return;
      }
      if (C.key === "Enter" && Q.size === 1) {
        const st = n.current.find((mt) => Q.has(mt.id));
        st && !st.locked && u.includes(st.type) && (C.preventDefault(), x(st.id));
        return;
      }
      if (C.key === "Escape") {
        if (i.current.kind === "connect") {
          C.preventDefault(), a({ kind: "none" });
          return;
        }
        if (o.current) {
          C.preventDefault(), x(null), ($t = e.current) == null || $t.blur(), (pt = t.current) == null || pt.focus(), $("select");
          return;
        }
        l(/* @__PURE__ */ new Set()), $("select");
        return;
      }
      const T = Wc(C);
      T && (C.preventDefault(), s.current = T, $(T));
    }, Y = (C) => {
      const E = t.current;
      !E || !(document.activeElement === E || E.contains(document.activeElement)) || C.code === "Space" && w(!1);
    }, X = (C) => {
      const E = t.current;
      if (!E) return;
      const D = document.activeElement, _ = D === E || E.contains(D), H = C.target instanceof Node && E.contains(C.target);
      if (!_ && !H || M(C.target) || M(D) || k(C.target)) return;
      const Q = kc(C.clipboardData);
      C.preventDefault(), b.pasteContent(Q).then((W) => {
        W || p("붙여넣을 내용이 없습니다");
      });
    };
    return window.addEventListener("keydown", z), window.addEventListener("keyup", Y), document.addEventListener("paste", X), () => {
      window.removeEventListener("keydown", z), window.removeEventListener("keyup", Y), document.removeEventListener("paste", X);
    };
  }, [
    v,
    t,
    y,
    c,
    o,
    e,
    g,
    S,
    d,
    $,
    m,
    l,
    r,
    p,
    x,
    w,
    f,
    b,
    n,
    u,
    s
  ]);
}
function Mn(t) {
  return t.pointerType === "pen";
}
function _c() {
  return typeof navigator < "u" && navigator.maxTouchPoints > 0 ? !0 : typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(any-pointer: coarse)").matches;
}
function Ac(t, e) {
  return e && Mn(t);
}
function Bc(t, e) {
  return !t || Mn(e);
}
function ke(t, e) {
  return [(t[0] - e.x) * e.z, (t[1] - e.y) * e.z];
}
function bo(t, e, n, r, o, i) {
  if (r === "raw") {
    let u = t[t.length - 1];
    for (let w = 0; w < e.length; w++) {
      const x = e[w];
      if (t.length >= ve.maxDrawPoints) return;
      if (!(u && x[0] === u[0] && x[1] === u[1])) {
        if (t.push(x), o) {
          const f = i == null ? void 0 : i[w], p = o.length > 0 ? o[o.length - 1] : 0.5;
          o.push(f !== void 0 && Number.isFinite(f) && f > 0 ? Math.min(1, f) : p);
        }
        u = x;
      }
    }
    return;
  }
  const a = Math.max(n, 0.1), s = 0.05 / a, m = 4 / a;
  let g = t[t.length - 1];
  for (const u of e) {
    if (!g) {
      t.push(u), g = u;
      continue;
    }
    const w = u[0] - g[0], x = u[1] - g[1], f = Math.hypot(w, x);
    if (f < s) continue;
    const p = Math.max(1, Math.ceil(f / m)), v = Math.min(p, ve.maxDrawPoints - t.length);
    if (v <= 0) return;
    for (let c = 1; c <= v; c++) {
      const l = [
        g[0] + w * (c / p),
        g[1] + x * (c / p)
      ];
      t.push(l);
    }
    g = t[t.length - 1];
  }
}
function Hc(t) {
  const e = (t.points ?? []).map(([s, m]) => [s, m]);
  if (e.length === 0) return t;
  let n = e[0][0], r = e[0][1], o = n, i = r;
  for (const [s, m] of e)
    n = Math.min(n, s), r = Math.min(r, m), o = Math.max(o, s), i = Math.max(i, m);
  const a = { ...t, points: e, x: n, y: r, w: o - n, h: i - r };
  return t.pressures && t.pressures.length === e.length ? a.pressures = [...t.pressures] : delete a.pressures, a;
}
function ko(t, e, n) {
  if (e.type !== "draw") return;
  const r = e.points ?? [];
  if (r.length === 0) return;
  const o = e.strokeWidth ?? 3, i = e.drawMode ?? "pen", a = en(e);
  if (t.save(), t.globalAlpha = i === "highlighter" ? 0.35 : 1, t.fillStyle = a, r.length === 1 && e.inkStyle === void 0) {
    const [u, w] = ke(r[0], n);
    t.beginPath(), t.arc(u, w, Math.max(mn(o, i) * n.z, 0.5), 0, Math.PI * 2), t.fill(), t.restore();
    return;
  }
  if (typeof Path2D == "function") {
    const u = sr(e);
    t.scale(n.z, n.z), t.translate(-n.x, -n.y);
    const w = new Path2D(u.d);
    u.filled ? t.fill(w) : (t.strokeStyle = a, t.lineWidth = u.width, t.lineCap = "round", t.lineJoin = "round", t.stroke(w)), t.restore();
    return;
  }
  if (r.length === 1 || e.inkStyle === "raw" && r.every(([u, w]) => u === r[0][0] && w === r[0][1])) {
    const [u, w] = ke(r[0], n);
    t.beginPath(), t.arc(u, w, mn(o, i) * n.z, 0, Math.PI * 2), t.fill(), t.restore();
    return;
  }
  if (Go(e)) {
    const u = Vo(r, e.pressures, o);
    if (u.length > 0) {
      t.beginPath();
      const [w, x] = ke([u[0][0], u[0][1]], n);
      t.moveTo(w, x);
      for (let f = 1; f < u.length; f++) {
        const [p, v] = ke([u[f][0], u[f][1]], n);
        t.lineTo(p, v);
      }
      t.closePath(), t.fill();
    }
    t.restore();
    return;
  }
  if (e.inkStyle === "raw") {
    t.beginPath();
    const u = r.map((f) => ke(f, n));
    t.moveTo(u[0][0], u[0][1]);
    for (let f = 1; f < u.length - 1; f++) {
      const [p, v] = u[f], [c, l] = u[f + 1];
      t.quadraticCurveTo(p, v, (p + c) / 2, (v + l) / 2);
    }
    const [w, x] = u[u.length - 1];
    t.lineTo(w, x), t.strokeStyle = a, t.lineWidth = mn(o, i) * 2 * n.z, t.lineCap = "round", t.lineJoin = "round", t.stroke(), t.restore();
    return;
  }
  const s = Ro(r, o, i);
  if (s.length === 0) {
    t.restore();
    return;
  }
  t.beginPath();
  const [m, g] = ke([s[0][0], s[0][1]], n);
  t.moveTo(m, g);
  for (let u = 1; u < s.length; u++) {
    const [w, x] = ke([s[u][0], s[u][1]], n);
    t.lineTo(w, x);
  }
  t.closePath(), t.fill(), t.restore();
}
function Kc(t, e, n, r) {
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
  for (const m of e) ko(i, m, r);
  n && ko(i, n, r), i.setTransform(1, 0, 0, 1, 0, 0);
}
const jc = 400;
function Uc({
  drawing: t,
  containerRef: e,
  editorRef: n,
  pointers: r,
  interactionRef: o,
  editingIdRef: i,
  cameraRef: a,
  shapesRef: s,
  selectedRef: m,
  toolRef: g,
  penModeRef: u,
  activeColorRef: w,
  drawColorRef: x,
  drawCustomColorRef: f,
  drawStrokeWidth: p,
  drawInkStyle: v,
  eraserSettings: c,
  camera: l,
  shapes: d,
  selected: $,
  isSpaceDown: h,
  textualTypes: y,
  setShapes: b,
  setEditingId: S,
  applyInteraction: M,
  selectNow: k,
  beginHistory: z,
  cancelHistory: Y,
  commit: X,
  onToolChange: C,
  expandToGroups: E,
  toPage: D,
  createId: _,
  liveStrokeCanvasRef: H,
  activeDrawRef: Q,
  pendingDrawsRef: W,
  setIsPenMode: B
}) {
  const T = _, K = ct(null), et = (P, G) => {
    var pt;
    const J = ((pt = e.current) == null ? void 0 : pt.dataset.canvasActiveTool) === "text" ? "text" : g.current;
    if (J !== "note" && J !== "text") return;
    const ft = D(P, G);
    if (J === "text") {
      const st = new Map(s.current.map((nt) => [nt.id, nt])), mt = [...s.current].reverse().find((nt) => y.includes(nt.type) && Te(nt, ft.x, ft.y, a.current.z, st, s.current));
      if (mt) {
        k(/* @__PURE__ */ new Set([mt.id])), S(mt.id), g.current = "select", C("select");
        return;
      }
    }
    const $t = J === "note" ? { id: T(), type: "note", x: ft.x - 90, y: ft.y - 90, w: 180, h: 180, color: "yellow", text: "" } : { id: T(), type: "text", x: ft.x, y: ft.y - 22, w: 220, h: 44, text: "" };
    X((st) => [...st, $t]), k(/* @__PURE__ */ new Set([$t.id])), S($t.id), g.current = "select", C("select");
  };
  zt(() => {
    const P = (J) => {
      var ft;
      u.current || J.target instanceof Element && J.target.closest('[role="textbox"], [data-canvas-inspector], [data-canvas-find], [data-canvas-minimap], [data-canvas-floating-bar]') || (ft = e.current) != null && ft.contains(J.target) && et(J.clientX, J.clientY);
    }, G = (J) => {
      var ft;
      u.current && (J.target instanceof Element && J.target.closest("[data-canvas-editor]") || (J.preventDefault(), (ft = window.getSelection()) == null || ft.removeAllRanges()));
    };
    return window.addEventListener("click", P, !0), document.addEventListener("selectstart", G, !0), () => {
      window.removeEventListener("click", P, !0), document.removeEventListener("selectstart", G, !0);
    };
  }, [e, u]);
  const L = () => {
    const [P, G] = [...r.current.values()], J = a.current;
    M({
      kind: "pinch",
      startDist: Math.hypot(G.x - P.x, G.y - P.y) || 1,
      startZoom: J.z,
      startMidX: (P.x + G.x) / 2,
      startMidY: (P.y + G.y) / 2,
      camX: J.x,
      camY: J.y
    });
  };
  return { onPointerDown: (P) => {
    var le, Ie, oe;
    let G = g.current;
    const J = P.target instanceof Element ? P.target : P.currentTarget, ft = P.currentTarget.hasPointerCapture(P.pointerId) || J.hasPointerCapture(P.pointerId);
    if (!u.current && Ac(P, ft || _c()) && (Y(), r.current.clear(), Q.current = null, Sn(
      H.current,
      W.current,
      null,
      a.current,
      window.devicePixelRatio || 1
    ), M({ kind: "none" }), G !== "draw" && G !== "highlighter" && G !== "eraser" && (G = "draw", g.current = "draw", C("draw")), B(!0)), u.current && P.pointerType === "touch") {
      if (P.cancelable && P.preventDefault(), o.current.kind !== "none") return;
      r.current.set(P.pointerId, { x: P.clientX, y: P.clientY });
      try {
        P.currentTarget.setPointerCapture(P.pointerId);
      } catch {
      }
      r.current.size === 2 && L();
      return;
    }
    if (!Bc(u.current, P)) {
      P.cancelable && P.preventDefault();
      return;
    }
    Mn(P) && o.current.kind === "drawing" && t.finish(), u.current && Mn(P) && (o.current.kind === "none" || o.current.kind === "pinch") && (r.current.clear(), M({ kind: "none" }));
    const $t = P.target instanceof Element ? P.target : null, pt = !!($t != null && $t.closest("[data-canvas-editor]")) && i.current !== null;
    r.current.set(P.pointerId, { x: P.clientX, y: P.clientY });
    const st = o.current;
    if (st.kind === "drawing" && st.pointerId !== P.pointerId) {
      r.current.delete(P.pointerId);
      return;
    }
    !pt && P.cancelable && P.preventDefault();
    const mt = P.currentTarget;
    try {
      mt.setPointerCapture(P.pointerId);
    } catch {
    }
    if (r.current.size === 2) {
      L();
      return;
    }
    if (r.current.size > 2) return;
    if (P.button === 1 || h || G === "hand" || P.button === 0 && G === "select" && P.altKey) {
      M({ kind: "pan", startX: P.clientX, startY: P.clientY, camX: l.x, camY: l.y });
      return;
    }
    if (P.button !== 0) return;
    const nt = D(P.clientX, P.clientY), Wt = m.current;
    if (pt || (S(null), (le = n.current) == null || le.blur(), (Ie = e.current) == null || Ie.focus()), G === "draw" || G === "highlighter") {
      const kt = new Map(d.map((Et) => [Et.id, Et])), Yt = [...d].reverse().find((Et) => Et.type === "note" && Te(Et, nt.x, nt.y, l.z, kt, d)), Tt = {
        id: T(),
        type: "draw",
        x: nt.x,
        y: nt.y,
        w: 0,
        h: 0,
        points: [[nt.x, nt.y]],
        color: x.current,
        ...f.current ? { strokeColor: f.current } : {},
        strokeWidth: p,
        inkStyle: v,
        drawMode: G === "highlighter" ? "highlighter" : "pen",
        ...Yt ? { parentId: Yt.id } : {},
        // Real stylus pressure shapes raw pen ink. Mouse, touch and the
        // highlighter keep an even width, as does smoothed ink.
        ...P.pointerType === "pen" && P.pressure > 0 && v === "raw" && G === "draw" ? { pressures: [Math.min(1, P.pressure)] } : {}
      };
      t.start(Tt, P);
      return;
    }
    if (G === "arrow" || G === "frame" || oa.includes(G)) {
      const kt = G, Yt = G === "arrow" ? { id: T(), type: "arrow", x: nt.x, y: nt.y, w: 0, h: 0, color: w.current } : G === "frame" ? { id: T(), type: "frame", x: nt.x, y: nt.y, w: 0, h: 0, text: "프레임" } : { id: T(), type: kt, x: nt.x, y: nt.y, w: 0, h: 0, color: w.current, text: "" };
      z(), b((Tt) => [...Tt, Yt]), M({ kind: "creating", id: Yt.id, startX: nt.x, startY: nt.y });
      return;
    }
    if (G === "note" || G === "text") {
      et(P.clientX, P.clientY);
      return;
    }
    if (G === "eraser") {
      z();
      const kt = c ?? Ee, Yt = yr[kt.size] ?? Qo, Tt = { inkOnly: kt.inkOnly, wholeStroke: kt.wholeStroke };
      b((Et) => ds(Et, nt.x, nt.y, Yt, l.z, Tt)), M({ kind: "erasing", lastX: nt.x, lastY: nt.y, radius: Yt, ...Tt });
      return;
    }
    if (G === "lasso") {
      K.current = null, M({
        kind: "lasso",
        points: [{ x: nt.x, y: nt.y }],
        baseSelection: [...Wt],
        additive: P.shiftKey
      });
      return;
    }
    const Xt = new Map(d.map((kt) => [kt.id, kt])), ze = i.current ? d.find((kt) => kt.id === i.current) : void 0, It = pt && ze ? ze : [...d].reverse().find((kt) => Te(kt, nt.x, nt.y, l.z, Xt, d));
    if (!It)
      K.current = null;
    else {
      const kt = Date.now(), Yt = !P.shiftKey && y.includes(It.type) && ((oe = K.current) == null ? void 0 : oe.id) === It.id && kt - K.current.time < jc, Tt = Yt && !It.locked ? It.id : void 0;
      K.current = Yt ? null : { id: It.id, time: kt };
      const Et = P.shiftKey ? new Set(Wt).add(It.id) : Wt.has(It.id) ? Wt : /* @__PURE__ */ new Set([It.id]), ie = E(Et);
      k(ie);
      const Ot = /* @__PURE__ */ new Map(), Xe = new Set(d.filter((Mt) => !Mt.locked).map((Mt) => Mt.id));
      for (const Mt of d) {
        if (Mt.locked) continue;
        const qt = Mt.parentId !== void 0 && ie.has(Mt.parentId) && Xe.has(Mt.parentId);
        (ie.has(Mt.id) || qt) && Ot.set(Mt.id, Mt);
      }
      for (const Mt of d) {
        if (Mt.type !== "frame" || Mt.locked || !ie.has(Mt.id)) continue;
        const qt = yt(Mt);
        for (const Bt of d) {
          if (Bt.id === Mt.id || Bt.locked || Ot.has(Bt.id)) continue;
          const Gt = Rt(Bt);
          Gt.x >= qt.minX && Gt.x <= qt.maxX && Gt.y >= qt.minY && Gt.y <= qt.maxY && Ot.set(Bt.id, Bt);
        }
      }
      if (Ot.size === 0) return;
      z(), M({ kind: "move", startX: nt.x, startY: nt.y, origin: Ot, editOnReleaseId: Tt });
      return;
    }
    P.shiftKey || k(/* @__PURE__ */ new Set()), M({
      kind: "marquee",
      startX: nt.x,
      startY: nt.y,
      curX: nt.x,
      curY: nt.y,
      screenStartX: P.clientX,
      screenStartY: P.clientY
    });
  }, onResizeHandleDown: (P, G, J) => {
    G.locked || (P.stopPropagation(), r.current.set(P.pointerId, { x: P.clientX, y: P.clientY }), z(), M({ kind: "resize", id: G.id, handle: J, start: G }));
  }, onRotateHandleDown: (P, G) => {
    if (P.stopPropagation(), G.locked) return;
    r.current.set(P.pointerId, { x: P.clientX, y: P.clientY });
    const J = D(P.clientX, P.clientY), ft = Rt(G);
    z(), M({
      kind: "rotate",
      id: G.id,
      startAngle: Math.atan2(J.y - ft.y, J.x - ft.x),
      startRotation: G.rotation ?? 0
    });
  }, onSelectionRotateHandleDown: (P) => {
    P.stopPropagation(), P.cancelable && P.preventDefault();
    const G = s.current, J = [...m.current].filter((pt) => G.some((st) => st.id === pt && !st.locked)), ft = di(G, new Set(J));
    if (!ft) return;
    r.current.set(P.pointerId, { x: P.clientX, y: P.clientY });
    try {
      P.currentTarget.setPointerCapture(P.pointerId);
    } catch {
    }
    const $t = D(P.clientX, P.clientY);
    z(), M({ kind: "rotate-selection", ids: J, pivot: ft, startAngle: Math.atan2($t.y - ft.y, $t.x - ft.x), start: G });
  }, onConnectHandleDown: (P, G) => {
    P.stopPropagation(), r.current.set(P.pointerId, { x: P.clientX, y: P.clientY });
    const J = D(P.clientX, P.clientY);
    M({ kind: "connect", fromId: G.id, toX: J.x, toY: J.y, hoverId: null });
  }, onBendHandleDown: (P, G) => {
    P.stopPropagation(), !G.locked && (r.current.set(P.pointerId, { x: P.clientX, y: P.clientY }), z(), M({ kind: "bend", id: G.id }));
  }, onOrthogonalSegmentHandleDown: (P, G, J) => {
    P.stopPropagation(), r.current.set(P.pointerId, { x: P.clientX, y: P.clientY }), !G.locked && (z(), M({ kind: "orthogonal-segment", id: G.id, segmentIndex: J }));
  }, onArrowEndpointDown: (P, G, J) => {
    P.stopPropagation(), !G.locked && (r.current.set(P.pointerId, { x: P.clientX, y: P.clientY }), z(), M({ kind: "arrow-endpoint", id: G.id, endpoint: J, hoverId: null }));
  } };
}
function Rc({
  pointers: t,
  interactionRef: e,
  cameraRef: n,
  toPage: r,
  shapesRef: o,
  setShapes: i,
  setEditingId: a,
  setEraserPos: s,
  setGuides: m,
  setAnnouncement: g,
  applyInteraction: u,
  selectNow: w,
  expandToGroups: x,
  endHistory: f,
  commit: p,
  onToolChange: v,
  createId: c,
  drawing: l
}) {
  const d = c;
  zt(() => {
    const $ = (h) => {
      var b, S;
      if (!t.current.delete(h.pointerId)) return;
      try {
        (S = (b = h.target) == null ? void 0 : b.releasePointerCapture) == null || S.call(b, h.pointerId);
      } catch {
      }
      const y = e.current;
      if (y.kind !== "none") {
        if (y.kind === "pinch") {
          t.current.size < 2 && u({ kind: "none" });
          return;
        }
        if (m([]), y.kind === "lasso") {
          if (h.type === "pointerup") {
            const M = r(h.clientX, h.clientY), k = y.points[y.points.length - 1], z = k && Math.hypot(M.x - k.x, M.y - k.y) > 1e-9 ? [...y.points, M] : y.points, Y = z.length >= 3 ? o.current.filter((C) => !C.locked && os(Rt(C), z)).map((C) => C.id) : [], X = y.additive ? y.baseSelection : [];
            w(x(/* @__PURE__ */ new Set([...X, ...Y]))), g(Y.length > 0 ? `${Y.length}개 올가미 선택됨` : "올가미 안에 선택할 항목이 없습니다");
          }
          u({ kind: "none" });
          return;
        }
        if (y.kind === "erasing") {
          if (h.type === "pointerup") {
            const M = r(h.clientX, h.clientY);
            i((k) => vr(
              k,
              { x: y.lastX, y: y.lastY },
              M,
              y.radius,
              n.current.z,
              y
            ));
          }
          s(null), f(), u({ kind: "none" });
          return;
        }
        if (y.kind === "connect") {
          const k = o.current.find((_) => _.id === y.fromId);
          if (u({ kind: "none" }), !k) return;
          const z = { x: y.toX, y: y.toY }, Y = Rt(k);
          if (!y.hoverId && Math.hypot(z.x - Y.x, z.y - Y.y) < 30) return;
          const X = [];
          let C = y.hoverId, E = null;
          if (!C) {
            const _ = {
              ...k,
              id: d(),
              x: z.x - Math.abs(k.w) / 2,
              y: z.y - Math.abs(k.h) / 2,
              w: k.w,
              h: k.h,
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
            X.push(_), E = _, C = _.id;
          }
          const D = {
            id: d(),
            type: "arrow",
            x: 0,
            y: 0,
            w: 0,
            h: 0,
            fromId: k.id,
            toId: C,
            routing: "orthogonal",
            arrowEnd: "arrow",
            text: ""
          };
          X.push(D), p((_) => [..._, ...X]), E ? (w(/* @__PURE__ */ new Set([E.id])), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (H) => {
            H();
          })(() => a(E.type === "image" ? null : E.id)), g("개체 생성 및 연결됨")) : (w(/* @__PURE__ */ new Set([D.id])), typeof requestAnimationFrame == "function" ? requestAnimationFrame(() => a(D.id)) : a(D.id), g("연결 생성됨"));
          return;
        }
        if (y.kind === "bend") {
          f(), u({ kind: "none" });
          return;
        }
        if (y.kind === "drawing") {
          l.finish(h);
          return;
        }
        if (y.kind === "creating") {
          i((M) => M.map((k) => {
            if (k.id !== y.id) return k;
            const z = Math.abs(k.w) < 4 && Math.abs(k.h) < 4 ? {
              ...k,
              w: k.type === "arrow" ? 200 : k.type === "frame" ? 480 : 180,
              h: k.type === "arrow" ? 0 : k.type === "frame" ? 320 : 120
            } : k;
            if (z.type === "arrow") return z;
            const Y = jt(z);
            return { ...z, x: Y.minX, y: Y.minY, w: Y.maxX - Y.minX, h: Y.maxY - Y.minY };
          })), f(), w(/* @__PURE__ */ new Set([y.id])), v("select"), u({ kind: "none" });
          return;
        }
        if ((y.kind === "move" || y.kind === "resize" || y.kind === "rotate" || y.kind === "rotate-selection" || y.kind === "orthogonal-segment" || y.kind === "arrow-endpoint") && f(), y.kind === "move" && y.editOnReleaseId && h.type === "pointerup") {
          const M = r(h.clientX, h.clientY);
          Math.hypot(M.x - y.startX, M.y - y.startY) * n.current.z <= ys && a(y.editOnReleaseId);
        }
        u({ kind: "none" });
      }
    };
    return window.addEventListener("pointerup", $), window.addEventListener("pointercancel", $), () => {
      window.removeEventListener("pointerup", $), window.removeEventListener("pointercancel", $);
    };
  }, [
    u,
    n,
    c,
    l,
    f,
    e,
    v,
    t,
    w,
    x,
    g,
    a,
    m,
    s,
    i,
    o,
    r,
    p
  ]);
}
function br() {
  return typeof navigator > "u" ? !1 : /iPad|iPhone|iPod/.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
}
function xr(t) {
  let e = [];
  if (!br() && typeof t.getCoalescedEvents == "function")
    try {
      e = t.getCoalescedEvents();
    } catch {
    }
  return [...e, t].filter((n) => Number.isFinite(n.clientX) && Number.isFinite(n.clientY));
}
function Gc({
  objectSnapEnabled: t,
  containerRef: e,
  pointers: n,
  interactionRef: r,
  cameraRef: o,
  shapesRef: i,
  setCamera: a,
  setShapes: s,
  setEraserPos: m,
  setGuides: g,
  applyInteraction: u,
  selectNow: w,
  expandToGroups: x,
  toPage: f,
  drawing: p
}) {
  zt(() => {
    const v = (c) => {
      var h, y;
      if (!n.current.has(c.pointerId)) return;
      n.current.set(c.pointerId, { x: c.clientX, y: c.clientY });
      const l = r.current;
      if (l.kind === "none") return;
      const d = o.current;
      if (l.kind === "pinch") {
        if (n.current.size < 2) return;
        const [b, S] = [...n.current.values()], M = Math.hypot(S.x - b.x, S.y - b.y) || 1, k = (b.x + S.x) / 2, z = (b.y + S.y) / 2, Y = (h = e.current) == null ? void 0 : h.getBoundingClientRect();
        if (!Y) return;
        const X = Math.min(vs, Math.max(gs, l.startZoom * (M / l.startDist))), C = l.camX + (l.startMidX - Y.left) / l.startZoom, E = l.camY + (l.startMidY - Y.top) / l.startZoom;
        a({ x: C - (k - Y.left) / X, y: E - (z - Y.top) / X, z: X });
        return;
      }
      if (l.kind === "pan") {
        a({
          x: l.camX - (c.clientX - l.startX) / d.z,
          y: l.camY - (c.clientY - l.startY) / d.z,
          z: d.z
        });
        return;
      }
      const $ = f(c.clientX, c.clientY);
      if (l.kind === "erasing") {
        const b = xr(c).map((k) => f(k.clientX, k.clientY)), S = [{ x: l.lastX, y: l.lastY }, ...b];
        s((k) => {
          let z = k;
          for (let Y = 1; Y < S.length; Y++)
            z = vr(z, S[Y - 1], S[Y], l.radius, d.z, l);
          return z;
        });
        const M = b.at(-1);
        M && (m(M), u({ ...l, lastX: M.x, lastY: M.y }));
        return;
      }
      if (l.kind === "connect") {
        const b = i.current, S = new Map(b.map((k) => [k.id, k])), M = [...b].reverse().find((k) => k.id !== l.fromId && bn.includes(k.type) && Te(k, $.x, $.y, d.z, S, b));
        u({ ...l, toX: $.x, toY: $.y, hoverId: (M == null ? void 0 : M.id) ?? null });
        return;
      }
      if (l.kind === "bend") {
        const b = i.current, S = b.find((D) => D.id === l.id);
        if (!S) return;
        const M = Vt(S, new Map(b.map((D) => [D.id, D])), b), k = M.end.x - M.start.x, z = M.end.y - M.start.y, Y = Math.hypot(k, z) || 1, X = (M.start.x + M.end.x) / 2, C = (M.start.y + M.end.y) / 2, E = ($.x - X) * (-z / Y) + ($.y - C) * (k / Y);
        s((D) => D.map((_) => _.id === l.id ? { ..._, bend: E } : _));
        return;
      }
      if (l.kind === "orthogonal-segment") {
        const b = i.current, S = b.find((E) => E.id === l.id);
        if (!S) return;
        const M = Vt(S, new Map(b.map((E) => [E.id, E])), b), k = M.routing === "orthogonal" ? M.pathPoints : void 0;
        if (!k || k.length < 2) return;
        const z = k[l.segmentIndex], Y = k[l.segmentIndex + 1];
        if (!z || !Y) return;
        const X = z.x === Y.x ? $.x : $.y, C = La(k, l.segmentIndex, X);
        s((E) => E.map((D) => D.id === l.id ? { ...D, routing: "orthogonal", orthogonalVariant: void 0, orthogonalWaypoints: C.slice(1, -1).map((_) => ({ x: _.x, y: _.y })) } : D));
        return;
      }
      if (l.kind === "arrow-endpoint") {
        const b = i.current, S = b.find((C) => C.id === l.id);
        if (!S) return;
        const M = new Map(b.map((C) => [C.id, C])), k = Vt(S, M, b), z = l.endpoint === "start" ? k.end : k.start, Y = [...b].reverse().find((C) => C.id !== S.id && bn.includes(C.type) && Te(C, $.x, $.y, d.z, M, b)), X = Y ? Ce(Y, z.x, z.y) : { x: $.x, y: $.y };
        u({ ...l, hoverId: (Y == null ? void 0 : Y.id) ?? null }), s((C) => C.map((E) => {
          if (E.id !== S.id) return E;
          const D = l.endpoint === "start" ? X : z, _ = l.endpoint === "end" ? X : z;
          return {
            ...E,
            x: D.x,
            y: D.y,
            w: _.x - D.x,
            h: _.y - D.y,
            fromId: l.endpoint === "start" ? Y == null ? void 0 : Y.id : E.fromId,
            toId: l.endpoint === "end" ? Y == null ? void 0 : Y.id : E.toId
          };
        }));
        return;
      }
      if (l.kind === "marquee") {
        u({ ...l, curX: $.x, curY: $.y });
        const b = Math.min(l.startX, $.x), S = Math.max(l.startX, $.x), M = Math.min(l.startY, $.y), k = Math.max(l.startY, $.y), z = Math.min(l.screenStartX, c.clientX), Y = Math.max(l.screenStartX, c.clientX), X = Math.min(l.screenStartY, c.clientY), C = Math.max(l.screenStartY, c.clientY), E = /* @__PURE__ */ new Map();
        (y = e.current) == null || y.querySelectorAll("[data-canvas-shape-id]").forEach((_) => {
          const H = _.dataset.canvasShapeId;
          H && E.set(H, _.getBoundingClientRect());
        });
        const D = i.current.filter((_) => {
          if (_.locked) return !1;
          const H = E.get(_.id);
          if (H)
            return H.right >= z && H.left <= Y && H.bottom >= X && H.top <= C;
          const Q = yt(_);
          return Q.maxX >= b && Q.minX <= S && Q.maxY >= M && Q.minY <= k;
        }).map((_) => _.id);
        w(x(new Set(D)));
        return;
      }
      if (l.kind === "lasso") {
        const b = 2 / Math.max(d.z, 0.1);
        let S = l.points;
        for (const M of xr(c)) {
          const k = f(M.clientX, M.clientY), z = S[S.length - 1];
          (!z || Math.hypot(k.x - z.x, k.y - z.y) >= b) && (S = [...S, k]);
        }
        S !== l.points && u({ ...l, points: S });
        return;
      }
      if (l.kind === "move") {
        let b = $.x - l.startX, S = $.y - l.startY;
        const M = l.origin;
        if (t) {
          const k = (() => {
            let X = 1 / 0, C = 1 / 0, E = -1 / 0, D = -1 / 0;
            return M.forEach((_) => {
              const H = yt({ ..._, x: _.x + b, y: _.y + S });
              X = Math.min(X, H.minX), C = Math.min(C, H.minY), E = Math.max(E, H.maxX), D = Math.max(D, H.maxY);
            }), { minX: X, minY: C, maxX: E, maxY: D };
          })(), z = i.current.filter((X) => !M.has(X.id)), Y = hs(k, z, d.z);
          b += Y.dx, S += Y.dy, g(Y.guides);
        } else
          g([]);
        s((k) => k.map((z) => {
          var X;
          const Y = M.get(z.id);
          return Y ? {
            ...z,
            x: Y.x + b,
            y: Y.y + S,
            points: (X = Y.points) == null ? void 0 : X.map(([C, E]) => [C + b, E + S]),
            ...Y.type === "arrow" && Y.orthogonalWaypoints ? { orthogonalWaypoints: Y.orthogonalWaypoints.map((C) => ({ x: C.x + b, y: C.y + S })) } : {}
          } : z;
        }));
        return;
      }
      if (l.kind === "drawing") {
        if (l.pointerId !== c.pointerId) return;
        p.move(c);
        return;
      }
      if (l.kind === "creating") {
        s((b) => b.map((S) => S.id === l.id ? { ...S, w: $.x - l.startX, h: $.y - l.startY } : S));
        return;
      }
      if (l.kind === "rotate") {
        const b = i.current.find((z) => z.id === l.id);
        if (!b) return;
        const S = Rt(b), M = Math.atan2($.y - S.y, $.x - S.x);
        let k = l.startRotation + (M - l.startAngle);
        c.shiftKey && (k = Math.round(k / (Math.PI / 12)) * (Math.PI / 12)), s((z) => z.map((Y) => Y.id === l.id ? { ...Y, rotation: k } : Y));
        return;
      }
      if (l.kind === "rotate-selection") {
        const { pivot: b } = l;
        let S = Math.atan2($.y - b.y, $.x - b.x) - l.startAngle;
        c.shiftKey && (S = Math.round(S / (Math.PI / 12)) * (Math.PI / 12));
        const M = new Set(l.ids), k = new Map(hr(l.start, M, S, b).filter((z, Y) => z !== l.start[Y]).map((z) => [z.id, z]));
        s((z) => z.map((Y) => k.get(Y.id) ?? Y));
        return;
      }
      if (l.kind === "resize") {
        const { start: b, handle: S } = l, M = yn(b, $.x, $.y);
        s((k) => k.map((z) => {
          if (z.id !== b.id) return z;
          let { x: Y, y: X, w: C, h: E } = b;
          if (S.includes("e") && (C = Math.max(20, M.x - b.x)), S.includes("s") && (E = Math.max(20, M.y - b.y)), S.includes("w")) {
            const D = b.x + b.w;
            Y = Math.min(M.x, D - 20), C = D - Y;
          }
          if (S.includes("n")) {
            const D = b.y + b.h;
            X = Math.min(M.y, D - 20), E = D - X;
          }
          return { ...z, x: Y, y: X, w: C, h: E, manualSize: z.type === "text" ? !0 : z.manualSize };
        }));
      }
    };
    return window.addEventListener("pointermove", v), () => {
      window.removeEventListener("pointermove", v);
    };
  }, [
    u,
    o,
    e,
    p,
    x,
    r,
    t,
    n,
    w,
    i,
    f
  ]);
}
function Vc(t) {
  Gc(t), Rc(t);
}
function qc(t) {
  const e = ct(t);
  e.current = t;
  const n = ct([]), r = ct([]), o = ct(null), i = ct(null), a = ct(null), s = ne(() => {
    const m = () => {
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
    }, u = () => {
      var l;
      const f = e.current, p = f.activeDrawRef.current, v = n.current.splice(0), c = r.current.splice(0);
      (p == null ? void 0 : p.id) === ((l = a.current) == null ? void 0 : l.shapeId) && (p != null && p.points) && bo(
        p.points,
        v,
        f.cameraRef.current.z,
        p.type === "draw" ? p.inkStyle : void 0,
        p.pressures,
        c
      );
    }, w = () => {
      i.current = null;
      const f = e.current, p = f.pendingDrawsRef.current.filter((v) => !f.queuedDrawIdsRef.current.has(v.id));
      if (p.length !== 0) {
        for (const v of p) f.queuedDrawIdsRef.current.add(v.id);
        f.commitDrawBatch(p);
      }
    };
    return {
      start(f, p) {
        g(), n.current = [], r.current = [], a.current = { shapeId: f.id, pointerId: p.pointerId, raw: !1 }, e.current.activeDrawRef.current = f, e.current.applyInteraction({ kind: "drawing", id: f.id, pointerId: p.pointerId }), m();
      },
      move(f) {
        const p = e.current, v = a.current, c = p.activeDrawRef.current;
        if (!(!v || v.pointerId !== f.pointerId || (c == null ? void 0 : c.id) !== v.shapeId || !c.points || p.interactionRef.current.kind !== "drawing")) {
          if (f.type === "pointerrawupdate") {
            if (br()) return;
            v.raw = !0;
          } else if (v.raw)
            return;
          if (f.shiftKey) {
            g(), n.current = [], r.current = [];
            const l = p.toPage(f.clientX, f.clientY);
            c.points = [c.points[0], [l.x, l.y]], c.pressures && (c.pressures = [c.pressures[0], c.pressures[c.pressures.length - 1]]), m();
            return;
          }
          for (const l of xr(f)) {
            const d = p.toPage(l.clientX, l.clientY);
            n.current.push([d.x, d.y]), r.current.push(l.pointerType === "pen" && l.pressure > 0 ? l.pressure : Number.NaN);
          }
          o.current === null && (o.current = requestAnimationFrame(() => {
            o.current = null, u(), m();
          }));
        }
      },
      finish: (f, p = !1) => {
        const v = a.current;
        if (f && (v == null ? void 0 : v.pointerId) !== f.pointerId) return;
        const c = e.current;
        g(), u();
        const l = c.activeDrawRef.current;
        if (v && (l == null ? void 0 : l.id) === v.shapeId && l.points) {
          if ((f == null ? void 0 : f.type) === "pointerup" && Number.isFinite(f.clientX) && Number.isFinite(f.clientY)) {
            const d = c.toPage(f.clientX, f.clientY);
            bo(
              l.points,
              [[d.x, d.y]],
              c.cameraRef.current.z,
              l.type === "draw" ? l.inkStyle : void 0,
              l.pressures,
              [Number.NaN]
            );
          }
          c.pendingDrawsRef.current.push(Hc(l)), c.activeDrawRef.current = null, c.pointers.current.delete(v.pointerId), c.interactionRef.current.kind === "drawing" && c.applyInteraction({ kind: "none" }), m();
        }
        a.current = null, p ? (i.current !== null && cancelAnimationFrame(i.current), w()) : i.current === null && (i.current = requestAnimationFrame(w));
      },
      cancel() {
        var v;
        g(), n.current = [], r.current = [];
        const f = e.current, p = a.current;
        p && ((v = f.activeDrawRef.current) == null ? void 0 : v.id) === p.shapeId && (f.activeDrawRef.current = null, f.pointers.current.delete(p.pointerId), f.interactionRef.current.kind === "drawing" && f.applyInteraction({ kind: "none" }), m()), a.current = null;
      }
    };
  }, []);
  return zt(() => {
    const m = t.containerRef.current, g = (f) => {
      f.target === m && e.current.pointers.current.has(f.pointerId) && !(m != null && m.hasPointerCapture(f.pointerId)) && s.finish(f);
    }, u = () => {
      s.finish(void 0, !0);
      const f = e.current;
      f.interactionRef.current.kind === "pinch" && f.applyInteraction({ kind: "none" }), f.interactionRef.current.kind === "none" && f.pointers.current.clear();
    }, w = () => {
      document.visibilityState === "hidden" && u();
    }, x = (f) => {
      f.key === "Escape" && a.current && f.target instanceof Node && (m != null && m.contains(f.target)) && (f.preventDefault(), s.cancel());
    };
    return window.addEventListener("pointerrawupdate", s.move), window.addEventListener("blur", u), window.addEventListener("keydown", x), document.addEventListener("visibilitychange", w), m == null || m.addEventListener("lostpointercapture", g), () => {
      window.removeEventListener("pointerrawupdate", s.move), window.removeEventListener("blur", u), window.removeEventListener("keydown", x), document.removeEventListener("visibilitychange", w), m == null || m.removeEventListener("lostpointercapture", g), o.current !== null && cancelAnimationFrame(o.current), i.current !== null && cancelAnimationFrame(i.current), o.current = null, i.current = null, n.current = [], a.current = null;
    };
  }, [s, t.containerRef]), s;
}
function Zc({ containerRef: t, penModeRef: e, toolRef: n }) {
  zt(() => {
    const r = t.current;
    if (!r) return;
    const o = r.ownerDocument, i = o.defaultView, a = /* @__PURE__ */ new Set(), s = (u) => {
      const w = Array.from(u.changedTouches), x = u.type !== "touchstart" && w.some((d) => a.has(d.identifier));
      if (u.type !== "touchstart")
        for (const d of w) a.delete(d.identifier);
      if (u.type === "touchcancel") return;
      const f = u.target instanceof Element ? u.target : null;
      if (f != null && f.closest("button, input, textarea, select, a, [data-canvas-inspector], [data-canvas-pen-palette]")) return;
      const p = n.current, v = p === "draw" || p === "highlighter" || p === "eraser", c = w.some((d) => d.touchType === "stylus"), l = u.type === "touchstart" && br() && p !== "note" && p !== "text" && !(f != null && f.closest('[contenteditable="true"]')) && w.some((d) => {
        const $ = d.radiusX || 0;
        return d.clientX - $ < 10 || d.clientX + $ > ((i == null ? void 0 : i.innerWidth) ?? 1 / 0) - 10;
      });
      if (!(!x && !e.current && !v && !c && !l)) {
        if (u.type === "touchstart")
          for (const d of w)
            Number.isFinite(d.identifier) && a.add(d.identifier);
        u.cancelable && u.preventDefault();
      }
    }, m = (u) => {
      const w = u.target instanceof Node && r.contains(u.target), x = o.activeElement && r.contains(o.activeElement);
      (w || x) && u.cancelable && u.preventDefault();
    }, g = { passive: !1, capture: !0 };
    for (const u of ["touchstart", "touchend", "touchcancel"])
      r.addEventListener(u, s, g);
    for (const u of ["gesturestart", "gesturechange", "gestureend"])
      o.addEventListener(u, m, g);
    return () => {
      for (const u of ["touchstart", "touchend", "touchcancel"])
        r.removeEventListener(u, s, !0);
      for (const u of ["gesturestart", "gesturechange", "gestureend"])
        o.removeEventListener(u, m, !0);
    };
  }, [t, e, n]);
}
function Jc({
  containerRef: t,
  editorRef: e,
  pointers: n,
  interactionRef: r,
  editingIdRef: o,
  cameraRef: i,
  shapesRef: a,
  selectedRef: s,
  toolRef: m,
  penModeRef: g,
  activeColorRef: u,
  drawColorRef: w,
  drawCustomColorRef: x,
  drawStrokeWidth: f,
  drawInkStyle: p,
  eraserSettings: v,
  objectSnapEnabled: c,
  camera: l,
  shapes: d,
  selected: $,
  isSpaceDown: h,
  textualTypes: y,
  setCamera: b,
  setShapes: S,
  setEditingId: M,
  setEraserPos: k,
  setGuides: z,
  setAnnouncement: Y,
  applyInteraction: X,
  selectNow: C,
  beginHistory: E,
  endHistory: D,
  cancelHistory: _,
  commit: H,
  onToolChange: Q,
  expandToGroups: W,
  toPage: B,
  createId: T,
  liveStrokeCanvasRef: K,
  activeDrawRef: et,
  pendingDrawsRef: L,
  queuedDrawIdsRef: U,
  commitDrawBatch: tt,
  setIsPenMode: Z
}) {
  Zc({ containerRef: t, penModeRef: g, toolRef: m });
  const N = qc({
    containerRef: t,
    pointers: n,
    interactionRef: r,
    cameraRef: i,
    toPage: B,
    applyInteraction: X,
    liveStrokeCanvasRef: K,
    activeDrawRef: et,
    pendingDrawsRef: L,
    queuedDrawIdsRef: U,
    commitDrawBatch: tt
  }), O = Uc({
    drawing: N,
    containerRef: t,
    editorRef: e,
    pointers: n,
    interactionRef: r,
    editingIdRef: o,
    cameraRef: i,
    shapesRef: a,
    selectedRef: s,
    toolRef: m,
    penModeRef: g,
    activeColorRef: u,
    drawColorRef: w,
    drawCustomColorRef: x,
    drawStrokeWidth: f,
    drawInkStyle: p,
    eraserSettings: v,
    camera: l,
    shapes: d,
    selected: $,
    isSpaceDown: h,
    textualTypes: y,
    setShapes: S,
    setEditingId: M,
    applyInteraction: X,
    selectNow: C,
    beginHistory: E,
    cancelHistory: _,
    commit: H,
    onToolChange: Q,
    expandToGroups: W,
    toPage: B,
    createId: T,
    liveStrokeCanvasRef: K,
    activeDrawRef: et,
    pendingDrawsRef: L,
    setIsPenMode: Z
  });
  return Vc({
    objectSnapEnabled: c,
    drawing: N,
    containerRef: t,
    pointers: n,
    interactionRef: r,
    cameraRef: i,
    shapesRef: a,
    setCamera: b,
    setShapes: S,
    setEditingId: M,
    setEraserPos: k,
    setGuides: z,
    setAnnouncement: Y,
    applyInteraction: X,
    selectNow: C,
    endHistory: D,
    commit: H,
    onToolChange: Q,
    expandToGroups: W,
    toPage: B,
    createId: T
  }), O;
}
function Qc(t) {
  Dc(t);
  const e = ne(() => ({
    get current() {
      return t.toolRef.current === "highlighter" ? "draw" : t.toolRef.current;
    },
    set current(n) {
      t.toolRef.current = n;
    }
  }), [t.toolRef]);
  return Oc({ ...t, toolRef: e }), Jc(t);
}
function tl({
  isDarkMode: t,
  tool: e,
  isSpaceDown: n,
  interaction: r,
  zoom: o
}) {
  const i = n || r.kind === "pan" ? "grabbing" : e === "hand" ? "grab" : e === "draw" || e === "lasso" ? "crosshair" : e === "eraser" ? "cell" : e === "select" ? "default" : "crosshair", a = t ? ot.gridDark : ot.gridLight, s = 40 * o;
  return { cursor: i, gridColor: a, gridSize: s, strokeColorOf: (g) => g.strokeColor ? en(g) : g.color ? vt[g.color].border : t ? "var(--canvas-slate-200)" : ot.ink };
}
const Me = { width: 180, height: 120 };
function el({ shapes: t, camera: e, isDarkMode: n, viewSize: r, onCenter: o }) {
  const i = ct(null), a = ct(!1), s = (l) => {
    const d = yt(l);
    return { x: d.minX, y: d.minY, width: d.maxX - d.minX, height: d.maxY - d.minY };
  }, m = t.length > 0 ? t.map(s).reduce((l, d) => ({
    x: Math.min(l.x, d.x),
    y: Math.min(l.y, d.y),
    width: Math.max(l.x + l.width, d.x + d.width) - Math.min(l.x, d.x),
    height: Math.max(l.y + l.height, d.y + d.height) - Math.min(l.y, d.y)
  })) : { x: 0, y: 0, width: 0, height: 0 }, g = {
    x: e.x,
    y: e.y,
    width: r.width / e.z,
    height: r.height / e.z
  }, u = ia(m, g, Me), w = (l) => {
    const d = i.current;
    if (!d) return null;
    const $ = d.getBoundingClientRect(), h = $.width > 0 ? Me.width / $.width : 1, y = $.height > 0 ? Me.height / $.height : 1;
    return u.toWorld({
      x: (l.clientX - $.left) * h,
      y: (l.clientY - $.top) * y
    });
  }, x = (l) => {
    l.stopPropagation(), l.preventDefault(), a.current = !0;
    try {
      l.currentTarget.setPointerCapture(l.pointerId);
    } catch {
    }
    const d = w(l);
    d && o(d);
  }, f = (l) => {
    if (!a.current) return;
    l.stopPropagation();
    const d = w(l);
    d && o(d);
  }, p = (l) => {
    l.stopPropagation(), a.current = !1;
  }, v = u.toMinimap(g);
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
      onPointerUp: p,
      onClick: (l) => l.stopPropagation(),
      children: /* @__PURE__ */ R("svg", { width: Me.width, height: Me.height, className: "block", children: [
        t.map((l) => {
          const d = s(l), $ = u.toMinimap(d), h = l.color ? vt[l.color].bg : ot.marqueeFill;
          return /* @__PURE__ */ I(
            "rect",
            {
              "data-canvas-minimap-shape": l.id,
              x: $.x,
              y: $.y,
              width: Math.max(1.5, $.width),
              height: Math.max(1.5, $.height),
              fill: h,
              stroke: n ? "#475569" : "#94a3b8",
              strokeWidth: 0.5,
              rx: 1
            },
            l.id
          );
        }),
        /* @__PURE__ */ I(
          "rect",
          {
            "data-canvas-minimap-view": "true",
            x: v.x,
            y: v.y,
            width: Math.max(2, v.width),
            height: Math.max(2, v.height),
            fill: "none",
            stroke: ot.blue,
            strokeWidth: 1.2
          }
        )
      ] })
    }
  );
}
if (typeof document < "u" && !document.querySelector("style[data-invoicex-canvas]")) {
  const t = document.createElement("style");
  t.setAttribute("data-invoicex-canvas", ""), t.textContent = Ya, document.head.appendChild(t);
}
const Se = 0.1, ce = 4, Mo = ["note", "card", "text", "rect", "ellipse", "triangle", "diamond", "hexagon", "star", "frame", "arrow"];
function mi(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function So(t, e, n) {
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
        return mi(r);
    }
  });
}
function er(t, e, n) {
  return t.map((r) => e.has(r.id) && r.type === "draw" && !r.locked ? { ...r, ...n } : r);
}
function nl(t, e) {
  const n = Math.min(...t.map((s) => s.x)), r = Math.min(...t.map((s) => s.y)), o = Math.max(...t.map((s) => s.x + s.w)), i = Math.max(...t.map((s) => s.y + s.h)), a = Math.max(1, e.split(`
`).length);
  return { x: n, y: r, w: Math.max(120, o - n), h: Math.max(44, Math.min(i - r, a * 40)) };
}
function nr(t = "s") {
  return `${t}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}
const cl = Zi(function({
  boardIdentity: e = "standalone",
  isDarkMode: n,
  tool: r,
  activeColor: o,
  defaultActiveColor: i,
  onActiveColorChange: a,
  drawStrokeWidth: s,
  onDrawStrokeWidthChange: m,
  onToolChange: g,
  onDirty: u,
  onZoomChange: w,
  onSelectionChange: x,
  shapes: f,
  onShapesChange: p,
  peerCursors: v,
  onLocalCursor: c,
  renderDiagram: l,
  onRecognizeHandwriting: d,
  drawInkStyle: $,
  onDrawInkStyleChange: h,
  objectSnapEnabled: y,
  onObjectSnapEnabledChange: b,
  showGrid: S,
  onShowGridChange: M,
  showMinimap: k,
  onShowMinimapChange: z
}, Y) {
  var Nr, Pr, Er, Lr;
  const {
    drawInkStyle: X,
    objectSnapEnabled: C,
    showGrid: E,
    minimapEnabled: D,
    eraserSettings: _,
    selectInkStyle: H,
    selectObjectSnap: Q,
    selectMinimap: W,
    selectEraserSettings: B
  } = lc({
    drawInkStyle: $,
    onDrawInkStyleChange: h,
    objectSnapEnabled: y,
    onObjectSnapEnabledChange: b,
    showGrid: S,
    onShowGridChange: M,
    showMinimap: k,
    onShowMinimapChange: z
  }), {
    containerRef: T,
    editorRef: K,
    setLocalShapes: et,
    controlled: L,
    shapes: U,
    setShapes: tt,
    camera: Z,
    setCamera: N,
    cameraRef: O,
    selected: q,
    selectedRef: F,
    editingId: lt,
    setEditingId: P,
    editingIdRef: G,
    interaction: J,
    interactionRef: ft,
    applyInteraction: $t,
    isSpaceDown: pt,
    setIsSpaceDown: st,
    guides: mt,
    setGuides: nt,
    announcement: Wt,
    setAnnouncement: Xt,
    showInspectorPalette: ze,
    setShowInspectorPalette: It,
    eraserPos: le,
    setEraserPos: Ie,
    isPenMode: oe,
    setIsPenMode: kt,
    penModeRef: Yt,
    setActiveColor: Tt,
    activeColorRef: Et,
    drawColor: ie,
    setDrawColor: Ot,
    drawColorRef: Xe,
    drawCustomColorRef: Mt,
    drawCustomColor: qt,
    setDrawCustomColor: Bt,
    drawStrokeWidth: Gt,
    setDrawStrokeWidth: Oe,
    installedFontFamilies: Nn,
    pointers: ue,
    past: nn,
    future: Pn,
    selectNow: de,
    commit: Lt,
    deleteSelection: Ye,
    beginHistory: _e,
    endHistory: kr,
    cancelHistory: rn,
    toPage: Ne,
    viewportCentre: on,
    expandToGroups: En,
    toolRef: an,
    shapesRef: gt,
    liveStrokeCanvasRef: he,
    activeDrawRef: we,
    pendingDrawsRef: ae,
    queuedDrawIdsRef: Ae,
    commitDrawBatch: j
  } = xc({
    boardIdentity: e,
    tool: r,
    activeColor: o,
    defaultActiveColor: i,
    onActiveColorChange: a,
    controlledShapes: f,
    onShapesChange: p,
    onDirty: u,
    defaultDrawStrokeWidth: s
  }), rt = dt.useRef(s);
  dt.useEffect(() => {
    s === void 0 || rt.current === s || (rt.current = s, Oe(s));
  }, [s, Oe]);
  const it = dt.useRef(m);
  it.current = m, dt.useEffect(() => {
    var A;
    (A = it.current) == null || A.call(it, Gt);
  }, [Gt]);
  const ht = dt.useRef(null), [Zt, se] = dt.useState(!1), [Be, gi] = dt.useState(""), [Ln, Tn] = dt.useState(-1), Mr = dt.useRef(null), He = dt.useMemo(() => Xc(U, Be), [U, Be]);
  dt.useEffect(() => {
    var A;
    Zt && ((A = Mr.current) == null || A.focus());
  }, [Zt]);
  const fe = () => {
    var at;
    const A = (at = T.current) == null ? void 0 : at.getBoundingClientRect();
    return { width: (A == null ? void 0 : A.width) ?? 0, height: (A == null ? void 0 : A.height) ?? 0 };
  }, Sr = dt.useCallback((A, at) => {
    if (at.length === 0) return;
    const V = (A % at.length + at.length) % at.length;
    Tn(V);
    const xt = at[V];
    de(/* @__PURE__ */ new Set([xt]));
    const bt = gt.current.find((je) => je.id === xt);
    if (!bt) return;
    const { width: _t, height: Dt } = fe();
    if (_t <= 0 || Dt <= 0) return;
    const wt = yt(bt), Ct = Math.min(
      1,
      O.current.z,
      Math.max(Se, Math.min(_t / (wt.maxX - wt.minX + 160), Dt / (wt.maxY - wt.minY + 160)))
    );
    N(tr(
      { x: (wt.minX + wt.maxX) / 2, y: (wt.minY + wt.maxY) / 2 },
      _t,
      Dt,
      Ct
    )), Xt(`${xt}로 이동`);
  }, [O, de, Xt, N, gt]), vi = dt.useCallback((A) => {
    Sr(Ln + A, He);
  }, [Ln, He, Sr]), $r = dt.useCallback(() => {
    var A;
    se(!1), (A = T.current) == null || A.focus();
  }, [T]), Dn = dt.useCallback(() => {
    const A = pn(gt.current), { width: at, height: V } = fe();
    !A || at <= 0 || V <= 0 || N(qe(A, at, V, Se, ce));
  }, [N, gt]), Fn = dt.useCallback(() => {
    const A = F.current, at = pn(gt.current.filter((bt) => A.has(bt.id))), { width: V, height: xt } = fe();
    !at || V <= 0 || xt <= 0 || N(qe(at, V, xt, Se, ce));
  }, [F, N, gt]), Wn = dt.useCallback(() => {
    const { width: A, height: at } = fe(), V = O.current, xt = V.x + A / 2 / V.z, bt = V.y + at / 2 / V.z;
    N({ x: xt - A / 2 / ce, y: bt - at / 2 / ce, z: ce });
  }, [O, N]), yi = dt.useCallback((A) => {
    const at = F.current, V = gt.current, { width: xt, height: bt } = fe();
    if (V.length === 0 || xt <= 0 || bt <= 0) return;
    const _t = qe(pn(V), xt, bt, Se, ce).z, Dt = pn(V.filter((je) => at.has(je.id))), wt = Dt ? qe(Dt, xt, bt, Se, ce).z : null, Ct = aa(O.current.z, _t, wt, A);
    Ct && (Ct === "all" ? Dn() : Ct === "selection" ? Fn() : Wn());
  }, [O, Dn, Fn, F, gt, Wn]), wi = dt.useCallback((A) => {
    const at = gt.current.find((_t) => _t.id === A), { width: V, height: xt } = fe();
    if (!at || V <= 0 || xt <= 0) return;
    const bt = yt(at);
    Ic(bt, O.current, V, xt) || N(tr(
      { x: (bt.minX + bt.maxX) / 2, y: (bt.minY + bt.maxY) / 2 },
      V,
      xt,
      O.current.z
    ));
  }, [O, N, gt]), bi = dt.useCallback((A) => {
    const { width: at, height: V } = fe();
    at <= 0 || V <= 0 || N(tr(A, at, V, O.current.z));
  }, [O, N]), Cr = dt.useRef(void 0);
  Cr.current = {
    openFind: () => {
      Tn(-1), se(!0);
    },
    fitAll: Dn,
    fitSelection: Fn,
    zoomMax: Wn,
    smartZoom: yi,
    revealShape: wi
  }, ee(() => {
    const A = he.current, at = T.current;
    if (!A || !at) return;
    const V = () => {
      const bt = Kc(A, at.clientWidth, at.clientHeight, window.devicePixelRatio || 1), _t = new Set(U.map((Dt) => Dt.id));
      ae.current = ae.current.filter((Dt) => !_t.has(Dt.id));
      for (const Dt of _t) Ae.current.delete(Dt);
      Sn(A, ae.current, we.current, O.current, bt);
    };
    if (V(), typeof ResizeObserver > "u")
      return window.addEventListener("resize", V), () => window.removeEventListener("resize", V);
    const xt = new ResizeObserver(V);
    return xt.observe(at), window.addEventListener("resize", V), () => {
      xt.disconnect(), window.removeEventListener("resize", V);
    };
  }, [we, Z, O, T, he, ae, Ae, U]);
  const On = zc({
    containerRef: T,
    shapesRef: gt,
    clipboardRef: ht,
    selectedRef: F,
    commit: Lt,
    deleteSelection: Ye,
    selectNow: de,
    setAnnouncement: Xt,
    createId: nr,
    viewportCentre: on
  }), {
    inspectorSelection: sn,
    inspectorShape: Ke,
    hoveredShapeId: ki,
    onContainerPointerMove: Mi,
    onContainerPointerLeave: Si
  } = pc({
    containerRef: T,
    camera: Z,
    interactionRef: ft,
    toolRef: an,
    pointers: ue,
    shapesRef: gt,
    setCamera: N,
    minZoom: Se,
    maxZoom: ce,
    shapes: U,
    selected: q,
    editingId: lt,
    textualTypes: Mo,
    onZoomChange: w,
    onSelectionChange: x,
    onLocalCursor: c,
    toPage: Ne
  }), [zr, _n] = dt.useState(!1);
  dt.useEffect(() => {
    Ke || _n(!1);
  }, [Ke]);
  const An = dt.useCallback((A) => {
    const at = new Set(F.current);
    at.size !== 0 && Lt((V) => So(V, at, A));
  }, [Lt, F]), $i = dt.useCallback((A) => {
    Oe(A), An(A);
  }, [An]), Ci = dt.useCallback((A) => {
    Ot(A);
    const at = new Set(
      gt.current.filter((V) => V.type === "draw" && F.current.has(V.id)).map((V) => V.id)
    );
    at.size > 0 && Lt((V) => er(V, at, { color: A, strokeColor: void 0 }));
  }, [Lt, F, Ot, gt]), zi = dt.useCallback((A) => {
    Bt(A);
    const at = new Set(
      gt.current.filter((V) => V.type === "draw" && F.current.has(V.id)).map((V) => V.id)
    );
    at.size > 0 && Lt((V) => er(V, at, { strokeColor: A }));
  }, [Lt, F, Bt, gt]), [Bn, Ir] = dt.useState(!1), Ii = dt.useCallback(async () => {
    if (!d || Bn) return;
    const A = new Set(gt.current.filter((V) => V.type === "draw" && !V.locked && F.current.has(V.id)).map((V) => V.id));
    if (A.size === 0) return;
    const at = gt.current.filter((V) => A.has(V.id));
    Ir(!0), Xt("손글씨 인식 중…");
    try {
      const V = await fr(() => pi(gt.current, A, !1));
      if (!V) {
        Xt("손글씨 이미지를 만들지 못했습니다");
        return;
      }
      const xt = (await d(V)).trim();
      if (!xt) {
        Xt("인식된 글자가 없습니다");
        return;
      }
      const bt = { id: nr(), type: "text", ...nl(at, xt), text: xt };
      Lt((_t) => [..._t.filter((Dt) => !A.has(Dt.id)), bt]), de(/* @__PURE__ */ new Set([bt.id])), Xt("글자로 변환됨");
    } catch {
      Xt("손글씨를 인식하지 못했습니다");
    } finally {
      Ir(!1);
    }
  }, [Lt, d, Bn, de, F, Xt, gt]), {
    onPointerDown: Xi,
    onResizeHandleDown: Yi,
    onRotateHandleDown: Ni,
    onSelectionRotateHandleDown: Pi,
    onConnectHandleDown: Ei,
    onBendHandleDown: Li,
    onOrthogonalSegmentHandleDown: Ti,
    onArrowEndpointDown: Di
  } = Qc({
    ref: Y,
    containerRef: T,
    viewActionsRef: Cr,
    editorRef: K,
    pointers: ue,
    interactionRef: ft,
    cameraRef: O,
    shapesRef: gt,
    toolRef: an,
    penModeRef: Yt,
    activeColorRef: Et,
    drawColorRef: Xe,
    drawCustomColorRef: Mt,
    setDrawColor: Ot,
    setActiveColor: Tt,
    drawStrokeWidth: Gt,
    drawInkStyle: X,
    eraserSettings: _,
    objectSnapEnabled: C,
    setSelectedStrokeWidth: An,
    camera: Z,
    shapes: U,
    selected: q,
    isSpaceDown: pt,
    setCamera: N,
    setShapes: tt,
    setEditingId: P,
    setEraserPos: Ie,
    setGuides: nt,
    setAnnouncement: Xt,
    applyInteraction: $t,
    selectNow: de,
    selectionActions: On,
    past: nn,
    future: Pn,
    beginHistory: _e,
    endHistory: kr,
    cancelHistory: rn,
    commit: Lt,
    deleteSelection: Ye,
    onDirty: u,
    onToolChange: g,
    controlled: L,
    isDarkMode: n,
    minZoom: Se,
    maxZoom: ce,
    textualTypes: Mo,
    selectedRef: F,
    editingIdRef: G,
    setIsSpaceDown: st,
    viewportCentre: on,
    setLocalShapes: et,
    expandToGroups: En,
    toPage: Ne,
    createId: nr,
    liveStrokeCanvasRef: he,
    activeDrawRef: we,
    pendingDrawsRef: ae,
    queuedDrawIdsRef: Ae,
    commitDrawBatch: j,
    setIsPenMode: kt
  }), { cursor: Fi, gridColor: Wi, gridSize: Xr, strokeColorOf: Oi } = tl({
    isDarkMode: n,
    tool: r === "highlighter" ? "draw" : r,
    isSpaceDown: pt,
    interaction: J,
    zoom: Z.z
  }), Hn = (A) => {
    const at = F.current, V = G.current, xt = new Set(at);
    if (V && xt.add(V), xt.size === 0) return;
    const bt = "strokeWidth" in A, _t = Object.keys(A).every((wt) => wt === "color" || wt === "fillColor" || wt === "strokeColor" || wt === "strokeWidth");
    if (sn.length > 0 && sn.every((wt) => wt.type === "draw") && _t) {
      const wt = "color" in A ? A.color : void 0, Ct = "strokeWidth" in A ? A.strokeWidth : void 0;
      Lt((je) => er(je, xt, {
        ...wt !== void 0 ? { color: wt } : {},
        ...Ct !== void 0 ? { strokeWidth: Ct } : {},
        // An explicit `strokeColor: undefined` clears the wheel colour.
        ..."strokeColor" in A ? { strokeColor: A.strokeColor } : {}
      }));
      return;
    }
    if (bt) {
      const wt = A.strokeWidth;
      if (wt !== void 0 && Object.keys(A).length === 1) {
        Lt((Ct) => So(Ct, xt, wt));
        return;
      }
    }
    Lt((wt) => wt.map((Ct) => {
      if (!xt.has(Ct.id) || Ct.locked) return Ct;
      if (!bt) return { ...Ct, ...A };
      switch (Ct.type) {
        case "arrow":
        case "frame":
        case "rect":
        case "ellipse":
        case "triangle":
        case "diamond":
        case "hexagon":
        case "star":
          return { ...Ct, ...A };
        case "note":
        case "card":
        case "text":
        case "image":
          return Ct;
        case "draw":
          return { ...Ct, ...A };
        default:
          return mi(Ct);
      }
    }));
  }, {
    commitEditorHtml: _i,
    applyFormat: Ai,
    applyList: Bi,
    onEditorKeyDown: Hi,
    applyCustomFontFamily: Ki
  } = sc({
    editorRef: K,
    editingId: lt,
    setShapes: tt,
    setAnnouncement: Xt,
    onDirty: u,
    patchSelected: Hn
  }), { renderEditor: ji, renderShapeBody: Ui } = ic({
    camera: Z,
    editingId: lt,
    isDarkMode: n,
    editorRef: K,
    commitEditorHtml: _i,
    onEditorKeyDown: Hi,
    setShapes: tt,
    onDirty: u,
    renderDiagram: l
  }), Ri = J.kind === "marquee" ? J : null, Gi = J.kind === "lasso" ? J : null, Vi = dt.useCallback(() => {
    var A;
    ue.current.clear(), we.current = null, $t({ kind: "none" }), Sn(
      he.current,
      ae.current,
      null,
      O.current,
      window.devicePixelRatio || 1
    ), kt(!1), g("select"), (A = T.current) == null || A.focus();
  }, [
    we,
    $t,
    O,
    T,
    he,
    g,
    ae,
    ue,
    kt
  ]), { shapeById: Yr, visiblePaintOrder: Kn } = ac({
    containerRef: T,
    shapesRef: gt,
    shapes: U,
    camera: Z,
    selected: q,
    editingId: lt,
    boardIdentity: e
  });
  return /* @__PURE__ */ R(
    "div",
    {
      ref: T,
      onPointerDown: Xi,
      onPointerMove: Mi,
      onPointerLeave: Si,
      role: "application",
      "data-canvas-board-id": e,
      "data-canvas-active-tool": r,
      "data-canvas-pen-mode": oe ? "true" : "false",
      "data-canvas-camera-x": Z.x,
      "data-canvas-camera-y": Z.y,
      "data-canvas-camera-z": Z.z,
      "aria-label": "무한 캔버스. Tab으로 개체 이동, Enter로 편집, 방향키로 위치 조정.",
      tabIndex: 0,
      className: "invoicex-canvas absolute inset-0 overflow-hidden touch-none select-none focus:outline-none",
      style: {
        userSelect: "none",
        WebkitUserSelect: "none",
        WebkitTouchCallout: "none",
        cursor: Fi,
        background: n ? ot.canvasDark : ot.canvasLight,
        backgroundImage: E ? `radial-gradient(${Wi} 1px, transparent 1px)` : "none",
        backgroundSize: `${Xr}px ${Xr}px`,
        backgroundPosition: `${-Z.x * Z.z}px ${-Z.y * Z.z}px`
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
        /* @__PURE__ */ R("div", { className: "absolute inset-0", style: { isolation: "isolate", zIndex: 0 }, children: [
          /* @__PURE__ */ I(
            ms,
            {
              visiblePaintOrder: Kn,
              selected: q,
              shapeById: Yr,
              allShapes: gt.current,
              camera: Z,
              interaction: J,
              eraserPos: le,
              eraserRadius: yr[_.size],
              guides: C ? mt : [],
              marquee: Ri,
              lasso: Gi,
              strokeColorOf: Oi
            }
          ),
          /* @__PURE__ */ I("canvas", { style: { zIndex: Kn.length + 1 }, ref: he, "aria-hidden": "true", "data-canvas-live-strokes": "true", className: "absolute inset-0 w-full h-full pointer-events-none" }),
          /* @__PURE__ */ I(
            Ds,
            {
              visiblePaintOrder: Kn,
              selected: q,
              editingId: lt,
              camera: Z,
              shapeById: Yr,
              allShapes: gt.current,
              peerCursors: v,
              hoveredShapeId: ki,
              dotsEnabled: r === "select" && J.kind === "none",
              isDarkMode: n,
              renderEditor: ji,
              renderShapeBody: Ui,
              setEditingId: P,
              onBendHandleDown: Li,
              onOrthogonalSegmentHandleDown: Ti,
              onResizeHandleDown: Yi,
              onRotateHandleDown: Ni,
              onSelectionRotateHandleDown: Pi,
              onConnectHandleDown: Ei,
              onArrowEndpointDown: Di
            }
          )
        ] }),
        Ke && (zr || !!lt) && r !== "draw" && r !== "highlighter" && r !== "eraser" && /* @__PURE__ */ I(
          js,
          {
            shape: Ke,
            selection: sn,
            selectionActions: On,
            shapes: U,
            camera: Z,
            canvasSize: { width: ((Nr = T.current) == null ? void 0 : Nr.clientWidth) ?? 380, height: ((Pr = T.current) == null ? void 0 : Pr.clientHeight) ?? 190 },
            isDarkMode: n,
            editing: !!lt,
            showPalette: ze,
            installedFontFamilies: Nn,
            setShowPalette: It,
            setActiveColor: Tt,
            patchSelected: Hn,
            applyFormat: Ai,
            applyList: Bi,
            applyCustomFontFamily: Ki,
            onClose: () => _n(!1)
          }
        ),
        Ke && !zr && !lt && J.kind === "none" && r !== "draw" && r !== "highlighter" && r !== "eraser" && /* @__PURE__ */ I(
          nc,
          {
            selection: sn,
            selectionActions: On,
            onConvertInk: d ? Ii : void 0,
            convertingInk: Bn,
            camera: Z,
            canvasSize: { width: ((Er = T.current) == null ? void 0 : Er.clientWidth) ?? 380, height: ((Lr = T.current) == null ? void 0 : Lr.clientHeight) ?? 190 },
            isDarkMode: n,
            setActiveColor: Tt,
            patchSelected: Hn,
            onOpenInspector: () => _n(!0)
          }
        ),
        oe && /* @__PURE__ */ I(rc, { isDarkMode: n, onExit: Vi }),
        /* @__PURE__ */ I(
          Zs,
          {
            tool: r,
            activeColor: ie,
            customColor: qt,
            onSelectCustomColor: zi,
            drawStrokeWidth: Gt,
            drawInkStyle: X,
            objectSnapEnabled: C,
            onSelectInkStyle: H,
            onSelectObjectSnap: Q,
            isDarkMode: n,
            onSelectColor: Ci,
            onSelectStrokeWidth: $i,
            onSelectTool: g,
            eraserSettings: _,
            onSelectEraserSettings: B
          }
        ),
        Zt && /* @__PURE__ */ R(
          "div",
          {
            "data-canvas-find": "true",
            className: `absolute z-40 top-3 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 rounded-xl border shadow-lg backdrop-blur-sm ${n ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-300 text-slate-800"}`,
            onPointerDown: (A) => A.stopPropagation(),
            onClick: (A) => A.stopPropagation(),
            children: [
              /* @__PURE__ */ I(
                "input",
                {
                  ref: Mr,
                  "data-canvas-find-input": "true",
                  type: "text",
                  value: Be,
                  onChange: (A) => {
                    gi(A.target.value), Tn(-1);
                  },
                  onKeyDown: (A) => {
                    A.key === "Enter" ? (A.preventDefault(), vi(A.shiftKey ? -1 : 1)) : A.key === "Escape" && (A.preventDefault(), $r());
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
                  onClick: $r,
                  "aria-label": "찾기 닫기",
                  className: "w-6 h-6 rounded text-sm opacity-60 hover:opacity-100",
                  children: "×"
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ R("div", { className: "absolute z-30 right-3 bottom-3 flex flex-col items-end gap-1.5", children: [
          D && U.length > 0 && /* @__PURE__ */ I(
            el,
            {
              shapes: U,
              camera: Z,
              isDarkMode: n,
              onCenter: bi,
              viewSize: fe()
            }
          ),
          /* @__PURE__ */ I(
            "button",
            {
              type: "button",
              "data-canvas-minimap-toggle": "true",
              onClick: () => W(!D),
              "aria-pressed": D,
              title: "미니맵 켜기/끄기",
              className: `h-6 px-2 rounded-md text-[10px] font-semibold border shadow-sm ${n ? "bg-slate-900/90 border-slate-700 text-slate-300 hover:bg-slate-800" : "bg-white/90 border-slate-300 text-slate-600 hover:bg-slate-50"} ${D ? "" : "opacity-60"}`,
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
  cl as InfiniteCanvas,
  oa as SHAPE_TOOLS,
  er as applySelectedDrawStyle,
  So as applySelectedStrokeWidth,
  sl as diagramTemplate,
  Ws as getInspectorGroups,
  nl as inkTextBox,
  wr as isDiagramShape
};
