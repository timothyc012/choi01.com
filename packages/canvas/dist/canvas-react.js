import { jsxs as R, Fragment as Pt, jsx as I } from "react/jsx-runtime";
import ht, { useRef as lt, useState as ut, useLayoutEffect as ee, useEffect as It, useMemo as ne, useCallback as $t, useImperativeHandle as ia, forwardRef as aa } from "react";
import { j as To, k as Cn, q as wr, a as yt, v as sa, d as Qt, s as ca, b as zn, h as la, n as ua, e as xe, p as da, C as ha, S as fa, m as pa, o as xa } from "./navigation-DrxHxKIc.js";
import { Minus as ma, Plus as ga, ChevronDown as va, AlignLeft as Lo, AlignCenter as Do, AlignRight as Fo, List as ya, ListOrdered as wa, Bold as ba, Italic as ka, Underline as Ma, Group as Oo, Ungroup as Sa, Clipboard as $a, Copy as sr, Lock as Wo, Trash2 as _o, ChevronsUp as Ca, ArrowUp as Ao, ArrowDown as Ho, ChevronsDown as za, ClipboardPaste as Ia, RotateCcw as Xa, RotateCw as Bo, Undo2 as Ya, GripVertical as Na, PenTool as Pa, Highlighter as Ea, Eraser as Ta, Lasso as La, Settings2 as Da, LockOpen as Ar, MoreHorizontal as Hr, ScanText as Fa, MousePointer2 as Oa } from "lucide-react";
const Wa = '.invoicex-canvas{position:relative;width:100%;height:100%;min-height:240px;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;outline:none;--canvas-slate-50: #f8fafc;--canvas-slate-100: #f1f5f9;--canvas-slate-200: #e2e8f0;--canvas-slate-300: #cbd5e1;--canvas-slate-400: #94a3b8;--canvas-slate-500: #64748b;--canvas-slate-600: #475569;--canvas-slate-700: #334155;--canvas-slate-800: #1e293b;--canvas-slate-900: #0f172a;--canvas-slate-950: #020617;--canvas-blue-50: #eff6ff;--canvas-blue-500: #3b82f6;--canvas-blue-600: #2563eb;--canvas-white: #fff;--canvas-slate-900-95: rgba(15,23,42,.95);--canvas-slate-900-90: rgba(15,23,42,.9);--canvas-slate-950-60: rgba(2,6,23,.6);--canvas-slate-950-70: rgba(2,6,23,.7);--canvas-white-95: rgba(255,255,255,.95);--canvas-white-90: rgba(255,255,255,.9);--canvas-white-10: rgba(255,255,255,.1);--canvas-blue-600-60: rgba(37,99,235,.6);--canvas-rose-500: #f43f5e;--canvas-rose-500-10: rgba(244,63,94,.1);--canvas-grid-dark: rgba(148,163,184,.16);--canvas-grid-light: rgba(100,116,139,.18);--canvas-shadow-sm: 0 1px 2px rgba(15,23,42,.12);--canvas-shadow-md: 0 4px 6px -1px rgba(15,23,42,.15);--canvas-shadow-lg: 0 10px 15px -3px rgba(15,23,42,.2);--canvas-shadow-xl: 0 20px 25px -5px rgba(15,23,42,.2), 0 8px 10px -6px rgba(15,23,42,.1)}.invoicex-canvas,.invoicex-canvas *,.invoicex-canvas *:before,.invoicex-canvas *:after{box-sizing:border-box}.invoicex-canvas *{-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}.invoicex-canvas input,.invoicex-canvas textarea,.invoicex-canvas [contenteditable=true],.invoicex-canvas [contenteditable=true] *{-webkit-user-select:text;user-select:text}.invoicex-canvas a{-webkit-touch-callout:initial}.invoicex-canvas .absolute{position:absolute}.invoicex-canvas .relative{position:relative}.invoicex-canvas .inset-0{top:0;right:0;bottom:0;left:0}.invoicex-canvas .top-0{top:0}.invoicex-canvas .top-4{top:1rem}.invoicex-canvas .left-0{left:0}.invoicex-canvas .left-1\\/2{left:50%}.invoicex-canvas .right-0{right:0}.invoicex-canvas .right-4{right:1rem}.invoicex-canvas .bottom-0{bottom:0}.invoicex-canvas .bottom-4{bottom:1rem}.invoicex-canvas .right-safe-4{right:max(1rem,env(safe-area-inset-right))}.invoicex-canvas .bottom-safe-4{bottom:max(1rem,env(safe-area-inset-bottom))}.invoicex-canvas .w-full{width:100%}.invoicex-canvas .h-full{height:100%}.invoicex-canvas .w-px{width:1px}.invoicex-canvas .h-px{height:1px}.invoicex-canvas .w-5{width:1.25rem}.invoicex-canvas .h-5{height:1.25rem}.invoicex-canvas .w-6{width:1.5rem}.invoicex-canvas .w-7{width:1.75rem}.invoicex-canvas .min-h-11{min-height:2.75rem}.invoicex-canvas .w-24{width:6rem}.invoicex-canvas .flex{display:flex}.invoicex-canvas .inline-flex{display:inline-flex}.invoicex-canvas .flex-1{flex:1 1 0%}.invoicex-canvas .flex-col{flex-direction:column}.invoicex-canvas .flex-wrap{flex-wrap:wrap}.invoicex-canvas .items-center{align-items:center}.invoicex-canvas .justify-center{justify-content:center}.invoicex-canvas .gap-0\\.5{gap:.125rem}.invoicex-canvas .gap-1{gap:.25rem}.invoicex-canvas .gap-1\\.5{gap:.375rem}.invoicex-canvas .gap-2{gap:.5rem}.invoicex-canvas .block{display:block}.invoicex-canvas .hidden{display:none}.invoicex-canvas .p-1{padding:.25rem}.invoicex-canvas .p-0\\.5{padding:.125rem}.invoicex-canvas .p-2{padding:.5rem}.invoicex-canvas .p-3{padding:.75rem}.invoicex-canvas .p-4{padding:1rem}.invoicex-canvas .px-1{padding-left:.25rem;padding-right:.25rem}.invoicex-canvas .px-1\\.5{padding-left:.375rem;padding-right:.375rem}.invoicex-canvas .px-2{padding-left:.5rem;padding-right:.5rem}.invoicex-canvas .px-3{padding-left:.75rem;padding-right:.75rem}.invoicex-canvas .px-3\\.5{padding-left:.875rem;padding-right:.875rem}.invoicex-canvas .py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.invoicex-canvas .py-1{padding-top:.25rem;padding-bottom:.25rem}.invoicex-canvas .py-2{padding-top:.5rem;padding-bottom:.5rem}.invoicex-canvas .pt-1\\.5{padding-top:.375rem}.invoicex-canvas .pt-2{padding-top:.5rem}.invoicex-canvas .pl-2{padding-left:.5rem}.invoicex-canvas .pr-2{padding-right:.5rem}.invoicex-canvas .pr-7{padding-right:1.75rem}.invoicex-canvas .mt-1{margin-top:.25rem}.invoicex-canvas .mb-2{margin-bottom:.5rem}.invoicex-canvas .mr-1{margin-right:.25rem}.invoicex-canvas .right-1\\.5{right:.375rem}.invoicex-canvas .top-10{top:2.5rem}.invoicex-canvas .overflow-hidden{overflow:hidden}.invoicex-canvas .overflow-visible{overflow:visible}.invoicex-canvas .overflow-x-auto{overflow-x:auto}.invoicex-canvas .whitespace-nowrap{white-space:nowrap}.invoicex-canvas .whitespace-pre-wrap{white-space:pre-wrap}.invoicex-canvas .break-words{overflow-wrap:break-word}.invoicex-canvas .touch-none{touch-action:none}.invoicex-canvas .select-none{user-select:none;-webkit-user-select:none}.invoicex-canvas .pointer-events-none{pointer-events:none}.invoicex-canvas .cursor-pointer{cursor:pointer}.invoicex-canvas .origin-top-left{transform-origin:top left}.invoicex-canvas .-translate-x-1\\/2{transform:translate(-50%)}.invoicex-canvas .object-contain{object-fit:contain}.invoicex-canvas .outline-none{outline:none}.invoicex-canvas .opacity-0{opacity:0}.invoicex-canvas .opacity-40{opacity:.4}.invoicex-canvas .opacity-70{opacity:.7}.invoicex-canvas .opacity-60{opacity:.6}.invoicex-canvas .font-medium{font-weight:500}.invoicex-canvas .font-semibold{font-weight:600}.invoicex-canvas .font-bold{font-weight:700}.invoicex-canvas .uppercase{text-transform:uppercase}.invoicex-canvas .tracking-widest{letter-spacing:.1em}.invoicex-canvas .tracking-wide{letter-spacing:.025em}.invoicex-canvas .text-center{text-align:center}.invoicex-canvas .tabular-nums{font-variant-numeric:tabular-nums}.invoicex-canvas .underline{text-decoration:underline}.invoicex-canvas .italic{font-style:italic}.invoicex-canvas .text-white{color:var(--canvas-white)}.invoicex-canvas .text-slate-100{color:var(--canvas-slate-100)}.invoicex-canvas .text-slate-200{color:var(--canvas-slate-200)}.invoicex-canvas .text-slate-300{color:var(--canvas-slate-300)}.invoicex-canvas .text-slate-400{color:var(--canvas-slate-400)}.invoicex-canvas .text-slate-500{color:var(--canvas-slate-500)}.invoicex-canvas .text-slate-700{color:var(--canvas-slate-700)}.invoicex-canvas .text-slate-800{color:var(--canvas-slate-800)}.invoicex-canvas .text-slate-900{color:var(--canvas-slate-900)}.invoicex-canvas .text-xs{font-size:.75rem;line-height:1rem}.invoicex-canvas .text-sm{font-size:.875rem;line-height:1.25rem}.invoicex-canvas .text-base{font-size:1rem;line-height:1.5rem}.invoicex-canvas .text-\\[10px\\]{font-size:10px;line-height:1.1}.invoicex-canvas .text-\\[11px\\]{font-size:11px;line-height:1.25rem}.invoicex-canvas .bg-white{background-color:var(--canvas-white)}.invoicex-canvas .bg-transparent{background-color:transparent}.invoicex-canvas .bg-blue-600{background-color:var(--canvas-blue-600)}.invoicex-canvas .bg-blue-500{background-color:var(--canvas-blue-500)}.invoicex-canvas .bg-blue-50{background-color:var(--canvas-blue-50)}.invoicex-canvas .bg-slate-50{background-color:var(--canvas-slate-50)}.invoicex-canvas .bg-slate-900\\/95{background-color:var(--canvas-slate-900-95)}.invoicex-canvas .bg-slate-900\\/90{background-color:var(--canvas-slate-900-90)}.invoicex-canvas .bg-slate-950\\/60{background-color:var(--canvas-slate-950-60)}.invoicex-canvas .bg-slate-950\\/70{background-color:var(--canvas-slate-950-70)}.invoicex-canvas .bg-white\\/95{background-color:var(--canvas-white-95)}.invoicex-canvas .bg-white\\/90{background-color:var(--canvas-white-90)}.invoicex-canvas .bg-slate-200{background-color:var(--canvas-slate-200)}.invoicex-canvas .bg-slate-700{background-color:var(--canvas-slate-700)}.invoicex-canvas .bg-slate-800{background-color:var(--canvas-slate-800)}.invoicex-canvas .bg-slate-900{background-color:var(--canvas-slate-900)}.invoicex-canvas .bg-slate-950{background-color:var(--canvas-slate-950)}.invoicex-canvas .border{border-width:1px;border-style:solid}.invoicex-canvas .border-2{border-width:2px;border-style:solid}.invoicex-canvas .border-t{border-top-width:1px;border-top-style:solid}.invoicex-canvas .border-l{border-left-width:1px;border-left-style:solid}.invoicex-canvas .border-r{border-right-width:1px;border-right-style:solid}.invoicex-canvas .border-white\\/10{border-color:var(--canvas-white-10)}.invoicex-canvas .border-slate-200{border-color:var(--canvas-slate-200)}.invoicex-canvas .border-slate-100{border-color:var(--canvas-slate-100)}.invoicex-canvas .border-slate-300{border-color:var(--canvas-slate-300)}.invoicex-canvas .border-slate-600{border-color:var(--canvas-slate-600)}.invoicex-canvas .border-slate-700{border-color:var(--canvas-slate-700)}.invoicex-canvas .border-blue-600{border-color:var(--canvas-blue-600)}.invoicex-canvas .border-blue-600\\/60{border-color:var(--canvas-blue-600-60)}.invoicex-canvas .rounded{border-radius:.25rem}.invoicex-canvas .rounded-sm{border-radius:.125rem}.invoicex-canvas .rounded-md{border-radius:.375rem}.invoicex-canvas .rounded-lg{border-radius:.5rem}.invoicex-canvas .rounded-xl{border-radius:.75rem}.invoicex-canvas .rounded-2xl{border-radius:1rem}.invoicex-canvas .rounded-full{border-radius:9999px}.invoicex-canvas .shadow-sm{box-shadow:var(--canvas-shadow-sm)}.invoicex-canvas .shadow-md{box-shadow:var(--canvas-shadow-md)}.invoicex-canvas .shadow-lg{box-shadow:var(--canvas-shadow-lg)}.invoicex-canvas .shadow-xl{box-shadow:var(--canvas-shadow-xl)}.invoicex-canvas .z-40{z-index:40}.invoicex-canvas .z-50{z-index:50}.invoicex-canvas .h-7{height:1.75rem}.invoicex-canvas .h-6{height:1.5rem}.invoicex-canvas .text-decoration-underline{text-decoration:underline}.invoicex-canvas .hover\\:bg-blue-500:hover{background-color:var(--canvas-blue-500)}.invoicex-canvas .hover\\:bg-blue-50:hover{background-color:var(--canvas-blue-50)}.invoicex-canvas .hover\\:bg-slate-800:hover:not(:disabled){background-color:var(--canvas-slate-800)}.invoicex-canvas .hover\\:bg-slate-100:hover:not(:disabled){background-color:var(--canvas-slate-100)}.invoicex-canvas .hover\\:bg-slate-50:hover{background-color:var(--canvas-slate-50)}.invoicex-canvas .text-rose-500{color:var(--canvas-rose-500)}.invoicex-canvas .hover\\:bg-rose-500\\/10:hover:not(:disabled){background-color:var(--canvas-rose-500-10)}.invoicex-canvas .disabled\\:opacity-30:disabled{opacity:.3}.invoicex-canvas .disabled\\:cursor-default:disabled{cursor:default}.invoicex-canvas .focus\\:outline-none:focus{outline:none}.invoicex-canvas .focus-visible\\:outline:focus-visible{outline-style:solid}.invoicex-canvas .focus-visible\\:outline-2:focus-visible{outline-width:2px}.invoicex-canvas .focus-visible\\:outline-offset-2:focus-visible{outline-offset:2px}.invoicex-canvas .focus-visible\\:outline-blue-500:focus-visible{outline-color:var(--canvas-blue-500)}.invoicex-canvas .-inset-0\\.5{top:-.125rem;right:-.125rem;bottom:-.125rem;left:-.125rem}.invoicex-canvas .w-3\\.5{width:.875rem}.invoicex-canvas .h-3\\.5{height:.875rem}.invoicex-canvas .w-4{width:1rem}.invoicex-canvas .h-4{height:1rem}.invoicex-canvas .w-8{width:2rem}.invoicex-canvas .w-10{width:2.5rem}.invoicex-canvas .min-w-10{min-width:2.5rem}.invoicex-canvas .shrink-0{flex-shrink:0}.invoicex-canvas .h-8{height:2rem}.invoicex-canvas .h-10{height:2.5rem}.invoicex-canvas .w-44{width:11rem}.invoicex-canvas .min-w-20{min-width:5rem}.invoicex-canvas .max-w-\\[calc\\(100vw-2rem\\)\\]{max-width:calc(100vw - 2rem)}.invoicex-canvas .leading-none{line-height:1}.invoicex-canvas .appearance-none{-webkit-appearance:none;-moz-appearance:none;appearance:none}.invoicex-canvas .pointer-events-auto{pointer-events:auto}.invoicex-canvas .backdrop-blur-sm{-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.invoicex-canvas .backdrop-blur-md{-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}.invoicex-canvas .transition-all{transition-property:all;transition-duration:.15s}.invoicex-canvas .transition-transform{transition-property:transform;transition-duration:.15s}.invoicex-canvas .transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-duration:.15s}.invoicex-canvas .canvas-color-targets{display:flex;gap:3px;padding:3px;border-radius:8px;background:var(--canvas-slate-100)}.invoicex-canvas .canvas-color-targets button{min-width:48px;height:26px;padding:0 7px;border:0;border-radius:6px;background:transparent;color:var(--canvas-slate-600);font:600 11px/1 inherit;cursor:pointer}.invoicex-canvas .canvas-color-targets button:hover{background:var(--canvas-white);color:var(--canvas-slate-900)}.invoicex-canvas .canvas-color-targets button.is-active{background:var(--canvas-blue-600);color:var(--canvas-white)}.invoicex-canvas .canvas-color-presets{display:flex;flex-wrap:wrap;gap:6px;max-width:286px;padding:2px 1px}.invoicex-canvas .canvas-color-preset{width:20px;height:20px;border:1px solid;border-radius:999px;cursor:pointer}.invoicex-canvas .canvas-color-wheel-trigger{display:inline-flex;width:21px;height:21px;padding:3px;border-radius:999px;background:conic-gradient(from -30deg,#ff3b30,#fc0,#34c759,#00c7be,#007aff,#af52de,#ff2d55,#ff3b30);box-shadow:0 0 0 1px #0f172a24}.invoicex-canvas .canvas-color-wheel-trigger-dot{display:block;width:100%;height:100%;border:1.5px solid var(--canvas-white);border-radius:999px;box-shadow:inset 0 0 0 1px #0f172a29}.invoicex-canvas .canvas-color-preset:focus-visible,.invoicex-canvas .canvas-color-targets button:focus-visible,.invoicex-canvas .canvas-color-hex-input:focus-visible,.invoicex-canvas .canvas-color-wheel-hue:focus-visible,.invoicex-canvas .canvas-color-wheel-sv:focus-visible{outline:2px solid var(--canvas-blue-600);outline-offset:2px}.invoicex-canvas .canvas-color-wheel{display:grid;grid-template-columns:132px 132px;gap:8px;align-items:center}.invoicex-canvas .canvas-color-wheel-hue,.invoicex-canvas .canvas-color-wheel-sv{position:relative;width:132px;height:132px;border-radius:999px;touch-action:none;cursor:crosshair}.invoicex-canvas .canvas-color-wheel-hue{background:conic-gradient(red,#ff0,#0f0,#0ff,#00f,#f0f,red)}.invoicex-canvas .canvas-color-wheel-core{position:absolute;top:23px;right:23px;bottom:23px;left:23px;border:2px solid var(--canvas-white);border-radius:999px;box-shadow:inset 0 0 0 1px #0f172a38,0 1px 3px #0f172a2e}.invoicex-canvas .canvas-color-wheel-hue-marker,.invoicex-canvas .canvas-color-wheel-sv-marker{position:absolute;width:14px;height:14px;border:2px solid var(--canvas-white);border-radius:999px;box-shadow:0 0 0 1px #0f172ab8,0 1px 3px #0f172a47;transform:translate(-50%,-50%);pointer-events:none}.invoicex-canvas .canvas-color-wheel-sv{border-radius:8px;background-image:linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,transparent)}.invoicex-canvas .canvas-color-wheel-sv-marker{left:0;top:0}.invoicex-canvas .canvas-color-wheel-value{grid-column:1 / -1;display:flex;align-items:center;gap:7px;min-height:26px;color:var(--canvas-slate-500);font:700 11px/1 ui-monospace,monospace}.invoicex-canvas .canvas-color-wheel-preview{width:22px;height:22px;border:1px solid var(--canvas-slate-300);border-radius:6px}.invoicex-canvas .canvas-color-hex{grid-column:1 / -1;display:flex;align-items:center;gap:5px;height:30px;padding:0 8px;border:1px solid var(--canvas-slate-200);border-radius:7px;background:var(--canvas-white);color:var(--canvas-slate-500);font:700 11px/1 ui-monospace,monospace}.invoicex-canvas .canvas-color-hex-input{min-width:0;flex:1;height:26px;border:0;outline:0;background:transparent;color:var(--canvas-slate-800);font:inherit;letter-spacing:.08em}.invoicex-canvas .canvas-color-hex-input:focus-visible{outline-offset:-1px}.invoicex-canvas .bg-slate-100{background-color:var(--canvas-slate-100)}.invoicex-canvas .canvas-selection-action-buttons{min-width:0}.invoicex-canvas .canvas-selection-action-buttons>button{flex:0 0 auto}.invoicex-canvas .canvas-rich-text ul,.invoicex-canvas .canvas-rich-text ol{margin:0;padding-left:0;list-style:none}.invoicex-canvas [data-canvas-text-view] ul,.invoicex-canvas [data-canvas-text-view] ol,.invoicex-canvas [data-canvas-text-view] li{pointer-events:none}.invoicex-canvas [data-canvas-text-view] li a{pointer-events:auto}.invoicex-canvas .canvas-rich-text ul>li:before{content:"• "}.invoicex-canvas .canvas-rich-text ul[data-list-style=dash]>li:before{content:"– "}.invoicex-canvas .canvas-rich-text ol{counter-reset:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li{counter-increment:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li:before{content:counter(canvas-list-item) ". "}@media(max-width:400px){.invoicex-canvas .canvas-selection-actions{flex-direction:column;align-items:stretch;gap:.25rem}.invoicex-canvas .canvas-selection-label{padding-left:.25rem}.invoicex-canvas .canvas-selection-action-buttons{flex-wrap:nowrap;gap:.125rem;overflow-x:auto;scrollbar-width:none}.invoicex-canvas .canvas-selection-action-buttons::-webkit-scrollbar{display:none}}@media(max-width:360px){.invoicex-canvas .canvas-selection-action-buttons>button{width:1.75rem;height:1.75rem;flex-basis:1.75rem}}@media(prefers-reduced-motion:reduce){.invoicex-canvas,.invoicex-canvas *,.invoicex-canvas *:before,.invoicex-canvas *:after{scroll-behavior:auto!important;transition-duration:.01ms!important}}:where(.invoicex-canvas) button{border:0 solid;background-color:transparent;font-family:inherit;cursor:pointer}:where(.invoicex-canvas) .bg-current{background-color:currentColor}', ot = Object.freeze({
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
}), Ko = 12;
function cr(t) {
  return t.map((e, n) => `${n === 0 ? "M" : "L"} ${e.x} ${e.y}`).join(" ");
}
function ln(t, e, n) {
  return !(Math.min(t.x, n.x) > e.x || e.x > Math.max(t.x, n.x) || Math.min(t.y, n.y) > e.y || e.y > Math.max(t.y, n.y));
}
function un(t, e, n) {
  return (e.y - t.y) * (n.x - e.x) - (e.x - t.x) * (n.y - e.y);
}
function dn(t, e, n, r) {
  const i = un(t, e, n), a = un(t, e, r), s = un(n, r, t), x = un(n, r, e);
  return Math.abs(i) < 1e-6 && ln(t, n, e) || Math.abs(a) < 1e-6 && ln(t, r, e) || Math.abs(s) < 1e-6 && ln(n, t, r) || Math.abs(x) < 1e-6 && ln(n, e, r) ? !0 : i > 0 != a > 0 && s > 0 != x > 0;
}
function _a(t, e, n) {
  const r = Math.min(t.x, e.x), o = Math.max(t.x, e.x), i = Math.min(t.y, e.y), a = Math.max(t.y, e.y);
  if (o < n.minX || r > n.maxX || a < n.minY || i > n.maxY) return !1;
  if (t.x >= n.minX && t.x <= n.maxX && t.y >= n.minY && t.y <= n.maxY || e.x >= n.minX && e.x <= n.maxX && e.y >= n.minY && e.y <= n.maxY) return !0;
  const s = { x: n.minX, y: n.minY }, x = { x: n.maxX, y: n.minY }, m = { x: n.maxX, y: n.maxY }, d = { x: n.minX, y: n.maxY };
  return dn(t, e, s, x) || dn(t, e, x, m) || dn(t, e, m, d) || dn(t, e, d, s);
}
function Aa(t, e) {
  for (let n = 1; n < t.length; n++)
    for (const r of e)
      if (_a(t[n - 1], t[n], r)) return !0;
  return !1;
}
function lr(t) {
  let e = 0;
  for (let n = 1; n < t.length; n++) e += Math.hypot(t[n].x - t[n - 1].x, t[n].y - t[n - 1].y);
  return e;
}
function br(t) {
  if (t.length === 0) return { x: 0, y: 0 };
  if (t.length === 1) return { x: t[0].x, y: t[0].y };
  const e = lr(t);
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
function Ve(t, e) {
  return Math.atan2(e.y - t.y, e.x - t.x);
}
function Br(t, e, n, r) {
  const o = /* @__PURE__ */ new Set([t, e]), i = Math.min(t, e), a = Math.max(t, e), s = Ko * 1.2;
  for (const x of n) {
    const m = (r === "x" ? x.minX : x.minY) - s, d = (r === "x" ? x.maxX : x.maxY) + s, k = (f) => f >= i - s * 4 && f <= a + s * 4;
    k(m) && o.add(m), k(d) && o.add(d);
  }
  return [...o].sort((x, m) => Math.abs(x - t) - Math.abs(m - t));
}
function jo(t) {
  const e = [];
  for (const n of t) {
    const r = e[e.length - 1];
    (!r || r.x !== n.x || r.y !== n.y) && e.push(n);
  }
  return e;
}
function Ro(t) {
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
function Ha(t, e, n) {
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
  return Ro(r);
}
function Ba(t, e, n) {
  const r = t[e], o = t[e + 1];
  if (!r || !o || !Number.isFinite(n) || r.x !== o.x && r.y !== o.y) return [...t];
  const i = r.x === o.x ? [r, { x: n, y: r.y }, { x: n, y: o.y }, o] : [r, { x: r.x, y: n }, { x: o.x, y: n }, o];
  return Ro([
    ...t.slice(0, e),
    ...i,
    ...t.slice(e + 2)
  ]);
}
function Gn(t, e) {
  const n = [], r = [];
  for (const i of t) {
    const a = jo(i);
    a.length < 2 || (Aa(a, e) ? r.push(a) : n.push(a));
  }
  const o = n.length > 0 ? n : r;
  return o.length === 0 ? [] : o.reduce((i, a) => lr(a) < lr(i) ? a : i);
}
function Kr(t) {
  for (let e = 1; e < t.length; e++) {
    if (t[e - 1].x !== t[e].x) return "x";
    if (t[e - 1].y !== t[e].y) return "y";
  }
}
function Ne(t, e, n, r) {
  const o = Math.min(t, e), i = Math.max(t, e), a = Math.max(48, Math.abs(e - t) * 0.35, Ko * 4);
  if (r === "x") {
    if (n === "e") return i + a;
    if (n === "w") return o - a;
  } else {
    if (n === "s") return i + a;
    if (n === "n") return o - a;
  }
  return t <= e ? o - a : i + a;
}
function Ka(t, e, n, r, o) {
  const i = (t.x + e.x) / 2, a = (t.y + e.y) / 2;
  if (n === "u") {
    if (r) {
      const x = Ne(t.x, e.x, t.side, "x");
      return [t, { x, y: t.y }, { x, y: e.y }, e];
    }
    const s = Ne(t.y, e.y, t.side, "y");
    return [t, { x: t.x, y: s }, { x: e.x, y: s }, e];
  }
  if (n === "zigzag") {
    if (r) {
      const m = Ne(t.x, e.x, t.side, "x"), d = Ne(t.y, e.y, t.side, "y");
      return o ? [t, { x: m, y: t.y }, { x: m, y: d }, { x: i, y: d }, { x: i, y: e.y }, e] : [t, { x: m, y: t.y }, { x: m, y: d }, { x: e.x, y: d }, e];
    }
    const s = Ne(t.y, e.y, t.side, "y"), x = Ne(t.x, e.x, t.side, "x");
    return o ? [t, { x: t.x, y: s }, { x, y: s }, { x, y: e.y }, e] : [t, { x: t.x, y: s }, { x, y: s }, { x, y: a }, { x: e.x, y: a }, e];
  }
  return [];
}
function Uo(t, e, n = [], r = "elbow", o = []) {
  if (o.length > 0) return Ha(t, e, o);
  const i = t.side ?? (Math.abs(e.x - t.x) >= Math.abs(e.y - t.y) ? "e" : "s"), a = e.side ?? (i === "e" || i === "w" ? "w" : "n"), s = i === "e" || i === "w", x = a === "e" || a === "w", m = Br(t.x, e.x, n, "x"), d = Br(t.y, e.y, n, "y"), k = [];
  if (s && x) {
    const S = (t.x + e.x) / 2;
    t.y !== e.y && k.push([t, { x: S, y: t.y }, { x: S, y: e.y }, e]);
    for (const u of m) k.push([t, { x: u, y: t.y }, { x: u, y: e.y }, e]);
    for (const u of d) k.push([t, { x: t.x, y: u }, { x: e.x, y: u }, e]);
  } else if (!s && !x) {
    const S = (t.y + e.y) / 2;
    t.x !== e.x && k.push([t, { x: t.x, y: S }, { x: e.x, y: S }, e]);
    for (const u of d) k.push([t, { x: t.x, y: u }, { x: e.x, y: u }, e]);
    for (const u of m) k.push([t, { x: u, y: t.y }, { x: u, y: e.y }, e]);
  } else if (s) {
    k.push([t, { x: e.x, y: t.y }, e]);
    for (const S of d)
      k.push([t, { x: t.x, y: S }, { x: e.x, y: S }, e]), k.push([t, { x: t.x, y: S }, e]);
    for (const S of m) k.push([t, { x: S, y: t.y }, { x: S, y: e.y }, e]);
  } else {
    k.push([t, { x: t.x, y: e.y }, e]);
    for (const S of d)
      k.push([t, { x: t.x, y: S }, e]), k.push([t, { x: t.x, y: S }, { x: e.x, y: S }, e]);
    for (const S of m) k.push([t, { x: S, y: t.y }, { x: S, y: e.y }, e]);
  }
  const f = Gn(k, n);
  if (r === "elbow") return f;
  if (r === "reverse") {
    const S = Kr(f), u = Gn(k.filter((c) => Kr(c) !== S), n);
    return u.length > 1 ? u : f;
  }
  const y = Ka(t, e, r, s, x), p = Gn([y], n);
  return p.length > 1 ? p : f;
}
function Go(t) {
  return t.length < 2 ? 0 : Ve(t[t.length - 2], t[t.length - 1]);
}
const { PI: ja } = Math, qe = ja + 1e-4, jr = 0.5, Rr = [1, 1];
function Ur(t, e, n, r = (o) => o) {
  return t * r(0.5 - e * (0.5 - n));
}
const { min: Vn } = Math;
function Vo(t, e, n) {
  let r = Vn(1, e / n);
  return Vn(1, t + (Vn(1, 1 - r) - t) * (r * 0.275));
}
function Ra(t) {
  return [-t[0], -t[1]];
}
function re(t, e) {
  return [t[0] + e[0], t[1] + e[1]];
}
function Gr(t, e, n) {
  return t[0] = e[0] + n[0], t[1] = e[1] + n[1], t;
}
function me(t, e) {
  return [t[0] - e[0], t[1] - e[1]];
}
function ur(t, e, n) {
  return t[0] = e[0] - n[0], t[1] = e[1] - n[1], t;
}
function fe(t, e) {
  return [t[0] * e, t[1] * e];
}
function qn(t, e, n) {
  return t[0] = e[0] * n, t[1] = e[1] * n, t;
}
function Ua(t, e) {
  return [t[0] / e, t[1] / e];
}
function qo(t) {
  return [t[1], -t[0]];
}
function Zn(t, e) {
  let n = e[0];
  return t[0] = e[1], t[1] = -n, t;
}
function Vr(t, e) {
  return t[0] * e[0] + t[1] * e[1];
}
function Ga(t, e) {
  return t[0] === e[0] && t[1] === e[1];
}
function Va(t) {
  return Math.hypot(t[0], t[1]);
}
function qr(t, e) {
  let n = t[0] - e[0], r = t[1] - e[1];
  return n * n + r * r;
}
function Zo(t) {
  return Ua(t, Va(t));
}
function qa(t, e) {
  return Math.hypot(t[1] - e[1], t[0] - e[0]);
}
function kr(t, e, n) {
  let r = Math.sin(n), o = Math.cos(n), i = t[0] - e[0], a = t[1] - e[1], s = i * o - a * r, x = i * r + a * o;
  return [s + e[0], x + e[1]];
}
function Zr(t, e, n, r) {
  let o = Math.sin(r), i = Math.cos(r), a = e[0] - n[0], s = e[1] - n[1], x = a * i - s * o, m = a * o + s * i;
  return t[0] = x + n[0], t[1] = m + n[1], t;
}
function Jr(t, e, n) {
  return re(t, fe(me(e, t), n));
}
function Za(t, e, n, r) {
  let o = n[0] - e[0], i = n[1] - e[1];
  return t[0] = e[0] + o * r, t[1] = e[1] + i * r, t;
}
function Jo(t, e, n) {
  return re(t, fe(e, n));
}
const Nt = [0, 0], de = [0, 0], he = [0, 0];
function Ja(t, e) {
  let n = Jo(t, Zo(qo(me(t, re(t, [1, 1])))), -e), r = [], o = 1 / 13;
  for (let i = o; i <= 1; i += o) r.push(kr(n, t, qe * 2 * i));
  return r;
}
function Qa(t, e, n) {
  let r = [], o = 1 / n;
  for (let i = o; i <= 1; i += o) r.push(kr(e, t, qe * i));
  return r;
}
function ts(t, e, n) {
  let r = me(e, n), o = fe(r, 0.5), i = fe(r, 0.51);
  return [me(t, o), me(t, i), re(t, i), re(t, o)];
}
function es(t, e, n, r) {
  let o = [], i = Jo(t, e, n), a = 1 / r;
  for (let s = a; s < 1; s += a) o.push(kr(i, t, qe * 3 * s));
  return o;
}
function ns(t, e, n) {
  return [re(t, fe(e, n)), re(t, fe(e, n * 0.99)), me(t, fe(e, n * 0.99)), me(t, fe(e, n))];
}
function Qr(t, e, n) {
  return t === !1 || t === void 0 ? 0 : t === !0 ? Math.max(e, n) : t;
}
function rs(t, e, n) {
  return t.slice(0, 10).reduce((r, o) => {
    let i = o.pressure;
    return e && (i = Vo(r, o.distance, n)), (r + i) / 2;
  }, t[0].pressure);
}
function os(t, e = {}) {
  let { size: n = 16, smoothing: r = 0.5, thinning: o = 0.5, simulatePressure: i = !0, easing: a = (H) => H, start: s = {}, end: x = {}, last: m = !1 } = e, { cap: d = !0, easing: k = (H) => H * (2 - H) } = s, { cap: f = !0, easing: y = (H) => --H * H * H + 1 } = x;
  if (t.length === 0 || n <= 0) return [];
  let p = t[t.length - 1].runningLength, S = Qr(s.taper, n, p), u = Qr(x.taper, n, p), c = (n * r) ** 2, l = [], g = [], h = rs(t, i, n), v = Ur(n, o, t[t.length - 1].pressure, a), M, $ = t[0].vector, b = t[0].point, w = b, z = b, N = w, X = !1;
  for (let H = 0; H < t.length; H++) {
    let { pressure: et } = t[H], { point: O, vector: W, distance: _, runningLength: U } = t[H], j = H === t.length - 1;
    if (!j && p - U < 3) continue;
    o ? (i && (et = Vo(h, _, n)), v = Ur(n, o, et, a)) : v = n / 2, M === void 0 && (M = v);
    let T = U < S ? k(U / S) : 1, G = p - U < u ? y((p - U) / u) : 1;
    v = Math.max(0.01, v * Math.min(T, G));
    let q = (j ? t[H] : t[H + 1]).vector, J = j ? 1 : Vr(W, q), it = Vr(W, $) < 0 && !X, Q = J !== null && J < 0;
    if (it || Q) {
      Zn(Nt, $), qn(Nt, Nt, v);
      for (let E = 0; E <= 1; E += 0.07692307692307693) ur(de, O, Nt), Zr(de, de, O, qe * E), z = [de[0], de[1]], l.push(z), Gr(he, O, Nt), Zr(he, he, O, qe * -E), N = [he[0], he[1]], g.push(N);
      b = z, w = N, Q && (X = !0);
      continue;
    }
    if (X = !1, j) {
      Zn(Nt, W), qn(Nt, Nt, v), l.push(me(O, Nt)), g.push(re(O, Nt));
      continue;
    }
    Za(Nt, q, W, J), Zn(Nt, Nt), qn(Nt, Nt, v), ur(de, O, Nt), z = [de[0], de[1]], (H <= 1 || qr(b, z) > c) && (l.push(z), b = z), Gr(he, O, Nt), N = [he[0], he[1]], (H <= 1 || qr(w, N) > c) && (g.push(N), w = N), h = et, $ = W;
  }
  let C = [t[0].point[0], t[0].point[1]], L = t.length > 1 ? [t[t.length - 1].point[0], t[t.length - 1].point[1]] : re(t[0].point, [1, 1]), D = [], F = [];
  if (t.length === 1) {
    if (!(S || u) || m) return Ja(C, M || v);
  } else {
    S || u && t.length === 1 || (d ? D.push(...Qa(C, g[0], 13)) : D.push(...ts(C, l[0], g[0])));
    let H = qo(Ra(t[t.length - 1].vector));
    u || S && t.length === 1 ? F.push(L) : f ? F.push(...es(L, H, v, 29)) : F.push(...ns(L, H, v));
  }
  return l.concat(F, g.reverse(), D);
}
const to = [0, 0];
function eo(t) {
  return t != null && t >= 0;
}
function is(t, e = {}) {
  var f;
  let { streamline: n = 0.5, size: r = 16, last: o = !1 } = e;
  if (t.length === 0) return [];
  let i = 0.15 + (1 - n) * 0.85, a = Array.isArray(t[0]) ? t : t.map(({ x: y, y: p, pressure: S = jr }) => [y, p, S]);
  if (a.length === 2) {
    let y = a[1];
    a = a.slice(0, -1);
    for (let p = 1; p < 5; p++) a.push(Jr(a[0], y, p / 4));
  }
  a.length === 1 && (a = [...a, [...re(a[0], Rr), ...a[0].slice(2)]]);
  let s = [{ point: [a[0][0], a[0][1]], pressure: eo(a[0][2]) ? a[0][2] : 0.25, vector: [...Rr], distance: 0, runningLength: 0 }], x = !1, m = 0, d = s[0], k = a.length - 1;
  for (let y = 1; y < a.length; y++) {
    let p = o && y === k ? [a[y][0], a[y][1]] : Jr(d.point, a[y], i);
    if (Ga(d.point, p)) continue;
    let S = qa(p, d.point);
    if (m += S, y < k && !x) {
      if (m < r) continue;
      x = !0;
    }
    ur(to, d.point, p), d = { point: p, pressure: eo(a[y][2]) ? a[y][2] : jr, vector: Zo(to), distance: S, runningLength: m }, s.push(d);
  }
  return s[0].vector = ((f = s[1]) == null ? void 0 : f.vector) || [0, 0], s;
}
function as(t, e = {}) {
  return os(is(t, e), e);
}
var Qo = as;
function Fe(t) {
  if (t.fillColor)
    try {
      return wr(t.fillColor);
    } catch {
      return t.color ? yt[t.color].bg : yt.blue.bg;
    }
  return t.color ? yt[t.color].bg : yt.blue.bg;
}
function Qe(t) {
  if (t.strokeColor)
    try {
      return wr(t.strokeColor);
    } catch {
      return t.color ? yt[t.color].border : "#2563eb";
    }
  return t.color ? yt[t.color].border : "#2563eb";
}
function ti(t) {
  return Qe(t);
}
function pe(t) {
  if (t.textColor)
    try {
      return wr(t.textColor);
    } catch {
      return t.color ? yt[t.color].text : "#0f172a";
    }
  return t.color ? yt[t.color].text : "#0f172a";
}
function ei(t, e, n) {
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
      for (let x = 0; x < 10; x++) {
        const m = Math.PI / 5 * x - Math.PI / 2, d = x % 2 === 0 ? i : a;
        s.push(`${r + d * Math.cos(m)},${o + d * Math.sin(m)}`);
      }
      return s.join(" ");
    }
    default:
      return "";
  }
}
function ss(t) {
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
function cs(t, e) {
  return e === "highlighter" ? { size: t * 2.5, thinning: 0, smoothing: 0.5, streamline: 0.5, last: !0 } : { size: t, thinning: 0.5, smoothing: 0.62, streamline: 0.62, last: !0 };
}
function gn(t, e) {
  return e === "highlighter" ? t * 1.25 : t / 2;
}
function ni(t, e, n) {
  return t.length < 2 ? [] : Qo(t, cs(e, n));
}
function no(t, e, n) {
  if (t.length === 0) return "";
  if (t.length === 1) {
    const [x, m] = t[0], d = gn(e, n);
    return `M ${x - d} ${m} A ${d} ${d} 0 1 0 ${x + d} ${m} A ${d} ${d} 0 1 0 ${x - d} ${m} Z`;
  }
  const r = ni(t, e, n);
  if (r.length === 0) return "";
  if (r.length < 4)
    return r.reduce(
      (x, [m, d], k) => x + (k === 0 ? `M ${m} ${d}` : ` L ${m} ${d}`),
      ""
    ) + " Z";
  const o = r[0], i = r[1], a = r[2];
  let s = `M ${o[0]} ${o[1]} Q ${i[0]} ${i[1]} ${(i[0] + a[0]) / 2} ${(i[1] + a[1]) / 2} T `;
  for (let x = 2; x < r.length - 1; x += 1) {
    const m = r[x], d = r[x + 1];
    s += `${(m[0] + d[0]) / 2} ${(m[1] + d[1]) / 2} `;
  }
  return `${s}Z`;
}
function ls(t) {
  if (t.length === 0) return "";
  const [e] = t;
  if (t.length <= 2)
    return t.map(([o, i], a) => `${a === 0 ? "M" : "L"} ${o} ${i}`).join(" ");
  let n = `M ${e[0]} ${e[1]}`;
  for (let o = 1; o < t.length - 1; o += 1) {
    const [i, a] = t[o], [s, x] = t[o + 1];
    n += ` Q ${i} ${a} ${ro(i, s)} ${ro(a, x)}`;
  }
  const r = t[t.length - 1];
  return `${n} L ${r[0]} ${r[1]}`;
}
function us(t) {
  return { size: t, thinning: 0.6, smoothing: 0.35, streamline: 0.18, simulatePressure: !1, last: !0 };
}
function ri(t) {
  return t.type === "draw" && t.inkStyle === "raw" && (t.drawMode ?? "pen") === "pen" && Array.isArray(t.pressures) && Array.isArray(t.points) && t.pressures.length === t.points.length && t.points.length >= 2;
}
function oi(t, e, n) {
  return Qo(t.map(([r, o], i) => [r, o, e[i]]), us(n));
}
function ds(t) {
  if (t.length === 0) return "";
  if (t.length < 4)
    return t.reduce((i, [a, s], x) => i + (x === 0 ? `M ${a} ${s}` : ` L ${a} ${s}`), "") + " Z";
  const [e, n, r] = t;
  let o = `M ${e[0]} ${e[1]} Q ${n[0]} ${n[1]} ${(n[0] + r[0]) / 2} ${(n[1] + r[1]) / 2} T `;
  for (let i = 2; i < t.length - 1; i += 1) {
    const a = t[i], s = t[i + 1];
    o += `${(a[0] + s[0]) / 2} ${(a[1] + s[1]) / 2} `;
  }
  return `${o}Z`;
}
function hs(t, e, n) {
  return ds(oi(t, e, n));
}
function ro(t, e) {
  return Math.round((t + e) / 2 * 1e3) / 1e3;
}
const oo = /* @__PURE__ */ new WeakMap();
function dr(t, e = 1) {
  if (t.type !== "draw") return { d: "", filled: !1, width: 0, opacity: 1 };
  const n = t.points ?? [], r = t.strokeWidth ?? 3, o = t.drawMode ?? "pen", i = o === "highlighter" ? 0.35 : 1;
  if (t.inkStyle === void 0 && n.length === 1)
    return { d: ss(n), filled: !1, width: r / e, opacity: i };
  const a = t.inkStyle === "raw", s = n.length > 0 && (n.length === 1 || a && n.every(([m, d]) => m === n[0][0] && d === n[0][1]));
  return !s && ri(t) ? { d: hs(n, t.pressures, r), filled: !0, width: r, opacity: i } : {
    d: s ? no([n[0]], r, o) : a ? ls(n) : no(n, r, o),
    filled: s || !a,
    width: o === "highlighter" ? r * 2.5 : r,
    opacity: i
  };
}
function ii(t, e = 1) {
  var o;
  if (t.type !== "draw" || t.inkStyle === void 0 && ((o = t.points) == null ? void 0 : o.length) === 1) return dr(t, e);
  const n = oo.get(t);
  if (n) return n;
  const r = dr(t);
  return oo.set(t, r), r;
}
function Jt(t) {
  return t.replace(/[&<>\"]/g, (e) => e === "&" ? "&amp;" : e === "<" ? "&lt;" : e === ">" ? "&gt;" : "&quot;");
}
function ai(t) {
  const e = document.createElement("template");
  e.innerHTML = t;
  const n = [[]], r = (o, i) => {
    o.childNodes.forEach((a) => {
      if (a.nodeType === Node.TEXT_NODE) {
        const d = a.textContent ?? "";
        d && n[n.length - 1].push({ text: d, ...i });
        return;
      }
      if (a.nodeType !== Node.ELEMENT_NODE) return;
      const s = a;
      if (s.tagName === "BR") {
        n.push([]);
        return;
      }
      const x = { bold: i.bold || s.tagName === "B" || s.tagName === "STRONG", italic: i.italic || s.tagName === "I" || s.tagName === "EM", underline: i.underline || s.tagName === "U" }, m = s.tagName === "DIV" || s.tagName === "P" || s.tagName === "LI";
      m && n[n.length - 1].length > 0 && n.push([]), r(s, x), m && n.push([]);
    });
  };
  return r(e.content, { bold: !1, italic: !1, underline: !1 }), n.filter((o) => o.length > 0);
}
const io = /* @__PURE__ */ new WeakMap();
function In(t) {
  const e = io.get(t);
  if (e !== void 0) return e;
  const n = t.html ? Cn(t.html) : t.text ? Jt(t.text).replace(/\n/g, "<br>") : "";
  return io.set(t, n), n;
}
function hr(t) {
  if (t)
    try {
      return sa(t);
    } catch {
      return;
    }
}
function Ze(t) {
  try {
    return To(t);
  } catch {
    return null;
  }
}
function We(t) {
  return t.html ? ai(t.html).map((e) => e.map((n) => n.text).join("")).join(`
`) : t.text ?? "";
}
const hn = 12;
function Ht(t) {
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
function fs(t, e) {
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
function wt(t) {
  const e = t.rotation ?? 0, n = Ht(t);
  if (!e) return n;
  const r = Rt(t), o = Math.cos(e), i = Math.sin(e), a = [
    [n.minX, n.minY],
    [n.maxX, n.minY],
    [n.maxX, n.maxY],
    [n.minX, n.maxY]
  ].map(([m, d]) => {
    const k = m - r.x, f = d - r.y;
    return [r.x + k * o - f * i, r.y + k * i + f * o];
  }), s = a.map((m) => m[0]), x = a.map((m) => m[1]);
  return { minX: Math.min(...s), minY: Math.min(...x), maxX: Math.max(...s), maxY: Math.max(...x) };
}
function wn(t, e, n) {
  const r = t.rotation ?? 0;
  if (!r) return { x: e, y: n };
  const o = Rt(t), i = Math.cos(-r), a = Math.sin(-r), s = e - o.x, x = n - o.y;
  return { x: o.x + s * i - x * a, y: o.y + s * a + x * i };
}
function te(t, e, n, r, o, i) {
  const a = o - n, s = i - r, x = a * a + s * s, m = x === 0 ? 0 : Math.max(0, Math.min(1, ((t - n) * a + (e - r) * s) / x));
  return Math.hypot(t - (n + m * a), e - (r + m * s));
}
function De(t, e, n, r, o, i) {
  const a = 8 / r;
  if (t.type === "arrow") {
    const m = (t.strokeWidth ?? 2.5) / r / 2 + a, d = Vt(t, o ?? /* @__PURE__ */ new Map(), i);
    if (d.routing === "orthogonal" && d.pathPoints && d.pathPoints.length > 1) {
      for (let f = 1; f < d.pathPoints.length; f++) {
        const y = d.pathPoints[f - 1], p = d.pathPoints[f];
        if (te(e, n, y.x, y.y, p.x, p.y) <= m) return !0;
      }
      return !1;
    }
    if (d.bend === 0) return te(e, n, d.start.x, d.start.y, d.end.x, d.end.y) <= m;
    let k = d.start;
    for (let f = 1; f <= 16; f++) {
      const y = Oe(f / 16, d.start, d.control, d.end);
      if (te(e, n, k.x, k.y, y.x, y.y) <= m) return !0;
      k = y;
    }
    return !1;
  }
  if (t.type === "draw" && t.points) {
    const k = ((t.drawMode ?? "pen") === "highlighter" ? (t.strokeWidth ?? 3) * 2.5 : t.strokeWidth ?? 3) / r / 2 + a;
    if (t.points.length === 1) {
      const [f, y] = t.points[0];
      return Math.hypot(e - f, n - y) <= k;
    }
    for (let f = 1; f < t.points.length; f++) {
      const [y, p] = t.points[f - 1], [S, u] = t.points[f];
      if (te(e, n, y, p, S, u) <= k) return !0;
    }
    return !1;
  }
  const s = wn(t, e, n), x = Ht(t);
  if (t.type === "frame") {
    const m = s.x >= x.minX - a && s.x <= x.maxX + a && s.y >= x.minY - a && s.y <= x.maxY + a && (s.x <= x.minX + a || s.x >= x.maxX - a || s.y <= x.minY + a || s.y >= x.maxY - a), d = s.x >= x.minX - a && s.x <= x.maxX + a && s.y >= x.minY - 28 / r && s.y <= x.minY;
    return m || d;
  }
  return s.x >= x.minX - a && s.x <= x.maxX + a && s.y >= x.minY - a && s.y <= x.maxY + a;
}
function $e(t, e, n) {
  const r = Ht(t), o = (r.minX + r.maxX) / 2, i = (r.minY + r.maxY) / 2, a = e - o, s = n - i;
  if (a === 0 && s === 0) return { x: o, y: i, side: "e" };
  const x = (r.maxX - r.minX) / 2, m = (r.maxY - r.minY) / 2, d = x === 0 ? 1 / 0 : Math.abs(x / a), k = m === 0 ? 1 / 0 : Math.abs(m / s);
  return d <= k ? { x: o + a * d, y: i + s * d, side: a >= 0 ? "e" : "w" } : { x: o + a * k, y: i + s * k, side: s >= 0 ? "s" : "n" };
}
function ao(t, e) {
  const n = Ht(t), r = (n.minX + n.maxX) / 2, o = (n.minY + n.maxY) / 2;
  return e === "w" ? { x: n.minX, y: o, side: e } : e === "n" ? { x: r, y: n.minY, side: e } : e === "s" ? { x: r, y: n.maxY, side: e } : { x: n.maxX, y: o, side: "e" };
}
function si(t, e, n, r) {
  const o = /* @__PURE__ */ new Set([e.id, n, r]);
  return t.filter((i) => !o.has(i.id)).map((i) => {
    const a = wt(i);
    return { minX: a.minX - hn, minY: a.minY - hn, maxX: a.maxX + hn, maxY: a.maxY + hn };
  }).filter((i) => i.maxX > i.minX && i.maxY > i.minY);
}
function Vt(t, e, n = []) {
  const r = t.fromId ? e.get(t.fromId) : void 0, o = t.toId ? e.get(t.toId) : void 0;
  let i = { x: t.x, y: t.y }, a = { x: t.x + t.w, y: t.y + t.h };
  if (r && o) {
    const p = Rt(r), S = Rt(o);
    i = $e(r, S.x, S.y), a = $e(o, p.x, p.y);
  } else r ? i = $e(r, a.x, a.y) : o && (a = $e(o, i.x, i.y));
  const s = (i.x + a.x) / 2, x = (i.y + a.y) / 2, m = t.bend ?? 0;
  let d = { x: s, y: x };
  if (m !== 0) {
    const p = a.x - i.x, S = a.y - i.y, u = Math.hypot(p, S) || 1;
    d = { x: s + -S / u * m, y: x + p / u * m };
  }
  const k = !!(r || o), f = t.routing ?? (k ? "orthogonal" : m !== 0 ? "curved" : "straight");
  if (f !== "orthogonal") return { start: i, end: a, control: d, bend: m, routing: f };
  r && (i = ao(r, i.side)), o && (a = ao(o, a.side));
  const y = si(n, t, r == null ? void 0 : r.id, o == null ? void 0 : o.id);
  return {
    start: i,
    end: a,
    control: d,
    bend: m,
    routing: f,
    pathPoints: jo(Uo(i, a, y, t.orthogonalVariant, t.orthogonalWaypoints))
  };
}
function Oe(t, e, n, r) {
  const o = 1 - t;
  return { x: o * o * e.x + 2 * o * t * n.x + t * t * r.x, y: o * o * e.y + 2 * o * t * n.y + t * t * r.y };
}
function Xn(t, e) {
  if (!t || !e) return null;
  const n = Math.max(t.start, e.start), r = Math.min(t.end, e.end);
  return n <= r ? { start: n, end: r } : null;
}
function bn(t, e, n, r) {
  if (Math.abs(e) < 1e-12) return t >= n && t <= r ? { start: 0, end: 1 } : null;
  const o = (n - t) / e, i = (r - t) / e;
  return Xn(
    { start: Math.min(o, i), end: Math.max(o, i) },
    { start: 0, end: 1 }
  );
}
function Jn(t, e, n, r) {
  const o = e[0] - t[0], i = e[1] - t[1], a = t[0] - n.x, s = t[1] - n.y, x = o * o + i * i;
  if (x < 1e-12)
    return a * a + s * s <= r * r ? { start: 0, end: 1 } : null;
  const m = 2 * (a * o + s * i), d = a * a + s * s - r * r, k = m * m - 4 * x * d;
  if (k < 0) return null;
  const f = Math.sqrt(k);
  return Xn(
    { start: (-m - f) / (2 * x), end: (-m + f) / (2 * x) },
    { start: 0, end: 1 }
  );
}
function ps(t, e, n, r, o) {
  const i = r.x - n.x, a = r.y - n.y, s = Math.hypot(i, a);
  if (s < 1e-12) return Jn(t, e, n, o);
  const x = i / s, m = a / s, d = e[0] - t[0], k = e[1] - t[1], f = t[0] - n.x, y = t[1] - n.y, p = f * x + y * m, S = d * x + k * m, u = f * -m + y * x, c = d * -m + k * x, g = [
    Xn(
      bn(p, S, 0, s),
      bn(u, c, -o, o)
    ),
    Jn(t, e, n, o),
    Jn(t, e, r, o)
  ].filter((h) => h !== null);
  return g.length === 0 ? null : {
    start: Math.min(...g.map((h) => h.start)),
    end: Math.max(...g.map((h) => h.end))
  };
}
function so(t, e, n) {
  return [t[0] + (e[0] - t[0]) * n, t[1] + (e[1] - t[1]) * n];
}
function xs(t, e) {
  const n = t[t.length - 1];
  (!n || Math.hypot(e[0] - n[0], e[1] - n[1]) > 1e-9) && t.push([e[0], e[1]]);
}
function ms(t, e, n, r) {
  let o = n[0][0], i = n[0][1], a = o, s = i;
  for (const [m, d] of n)
    o = Math.min(o, m), i = Math.min(i, d), a = Math.max(a, m), s = Math.max(s, d);
  const x = { ...t, id: e, points: n, x: o, y: i, w: a - o, h: s - i };
  return r && r.length === n.length ? x.pressures = r : delete x.pressures, x;
}
function gs(t, e) {
  const n = t.slice(0, 480);
  let r = 1, o = `${n}-e${r}`;
  for (; e.has(o); ) o = `${n}-e${++r}`;
  return e.add(o), o;
}
function Re(t, e, n) {
  return (e.x - t.x) * (n.y - t.y) - (e.y - t.y) * (n.x - t.x);
}
function fn(t, e, n) {
  return Math.abs(Re(e, n, t)) <= 1e-9 && t.x >= Math.min(e.x, n.x) - 1e-9 && t.x <= Math.max(e.x, n.x) + 1e-9 && t.y >= Math.min(e.y, n.y) - 1e-9 && t.y <= Math.max(e.y, n.y) + 1e-9;
}
function vs(t, e, n, r) {
  const o = Re(t, e, n), i = Re(t, e, r), a = Re(n, r, t), s = Re(n, r, e);
  return (o > 0 && i < 0 || o < 0 && i > 0) && (a > 0 && s < 0 || a < 0 && s > 0) ? !0 : Math.abs(o) <= 1e-9 && fn(n, t, e) || Math.abs(i) <= 1e-9 && fn(r, t, e) || Math.abs(a) <= 1e-9 && fn(t, n, r) || Math.abs(s) <= 1e-9 && fn(e, n, r);
}
function co(t, e, n, r) {
  return vs(t, e, n, r) ? 0 : Math.min(
    te(t.x, t.y, n.x, n.y, r.x, r.y),
    te(e.x, e.y, n.x, n.y, r.x, r.y),
    te(n.x, n.y, t.x, t.y, e.x, e.y),
    te(r.x, r.y, t.x, t.y, e.x, e.y)
  );
}
function fr(t, e, n, r) {
  const o = bn(t.x, e.x - t.x, n.minX - r, n.maxX + r), i = bn(t.y, e.y - t.y, n.minY - r, n.maxY + r);
  return Xn(o, i) !== null;
}
function ys(t, e, n, r, o, i, a) {
  const s = 8 / o;
  if (t.type === "arrow") {
    const p = r + (t.strokeWidth ?? 2.5) / o / 2 + s, S = Vt(t, i, a), u = [];
    if (S.routing === "orthogonal" && S.pathPoints && S.pathPoints.length > 1)
      for (let c = 1; c < S.pathPoints.length; c++)
        u.push([S.pathPoints[c - 1], S.pathPoints[c]]);
    else if (S.bend === 0)
      u.push([S.start, S.end]);
    else {
      let c = S.start;
      for (let l = 1; l <= 16; l++) {
        const g = Oe(l / 16, S.start, S.control, S.end);
        u.push([c, g]), c = g;
      }
    }
    return u.some(([c, l]) => co(e, n, c, l) <= p);
  }
  const x = wn(t, e.x, e.y), m = wn(t, n.x, n.y), d = Ht(t);
  if (t.type !== "frame") return fr(x, m, d, r + s);
  const k = r + s, f = [
    { x: d.minX, y: d.minY },
    { x: d.maxX, y: d.minY },
    { x: d.maxX, y: d.maxY },
    { x: d.minX, y: d.maxY }
  ];
  for (let p = 0; p < f.length; p++)
    if (co(x, m, f[p], f[(p + 1) % f.length]) <= k) return !0;
  const y = { minX: d.minX, minY: d.minY - 28 / o, maxX: d.maxX, maxY: d.minY };
  return fr(x, m, y, r);
}
function Mr(t, e, n, r, o, i = {}) {
  const a = [], s = Math.max(o, 0.1), x = r / s, m = new Set(t.map((k) => k.id)), d = new Map(t.map((k) => [k.id, k]));
  for (const k of t) {
    if (k.locked) {
      a.push(k);
      continue;
    }
    if (k.type !== "draw" || !k.points) {
      if (!i.inkOnly && ys(k, e, n, x, s, d, t)) continue;
      a.push(k);
      continue;
    }
    const y = (k.drawMode ?? "pen") === "highlighter" ? (k.strokeWidth ?? 3) * 2.5 : k.strokeWidth ?? 3, p = x + y / 2, S = Ht(k);
    if (!fr(e, n, S, p)) {
      a.push(k);
      continue;
    }
    if (k.points.length === 0) {
      a.push(k);
      continue;
    }
    if (k.points.length === 1) {
      const [$, b] = k.points[0];
      te($, b, e.x, e.y, n.x, n.y) > p && a.push(k);
      continue;
    }
    const u = k.pressures && k.pressures.length === k.points.length ? k.pressures : null, c = [];
    let l = { points: [], pressures: [] }, g = !1;
    const h = ($, b) => {
      const w = l.points.length;
      xs(l.points, $), l.points.length > w && l.pressures.push(b);
    }, v = ($, b) => u ? u[$ - 1] + (u[$] - u[$ - 1]) * b : 0, M = () => {
      l.points.length > 1 && c.push(l), l = { points: [], pressures: [] };
    };
    for (let $ = 1; $ < k.points.length; $++) {
      const b = k.points[$ - 1], w = k.points[$], z = ps(b, w, e, n, p);
      if (!z) {
        l.points.length === 0 && h(b, v($, 0)), h(w, v($, 1));
        continue;
      }
      if (g = !0, i.wholeStroke) break;
      z.start > 1e-9 && (l.points.length === 0 && h(b, v($, 0)), h(so(b, w, z.start), v($, z.start))), M(), z.end < 1 - 1e-9 && (h(so(b, w, z.end), v($, z.end)), h(w, v($, 1)));
    }
    if (!g) {
      a.push(k);
      continue;
    }
    i.wholeStroke || (M(), c.forEach(($, b) => {
      const w = b === 0 ? k.id : gs(k.id, m);
      a.push(ms(k, w, $.points, u ? $.pressures : void 0));
    }));
  }
  return a;
}
function ws(t, e, n, r, o, i = {}) {
  return Mr(t, { x: e, y: n }, { x: e, y: n }, r, o, i);
}
function bs(t, e, n) {
  const r = 6 / n;
  let o = null, i = null;
  const a = [], s = [t.minX, (t.minX + t.maxX) / 2, t.maxX], x = [t.minY, (t.minY + t.maxY) / 2, t.maxY];
  for (const m of e) {
    const d = wt(m), k = [d.minX, (d.minX + d.maxX) / 2, d.maxX], f = [d.minY, (d.minY + d.maxY) / 2, d.maxY];
    for (const y of s) for (const p of k) {
      const S = p - y;
      Math.abs(S) <= r && (!o || Math.abs(S) < Math.abs(o.delta)) && (o = { delta: S, at: p });
    }
    for (const y of x) for (const p of f) {
      const S = p - y;
      Math.abs(S) <= r && (!i || Math.abs(S) < Math.abs(i.delta)) && (i = { delta: S, at: p });
    }
  }
  return o && a.push({ x1: o.at, y1: t.minY - 1e3, x2: o.at, y2: t.maxY + 1e3 }), i && a.push({ x1: t.minX - 1e3, y1: i.at, x2: t.maxX + 1e3, y2: i.at }), { dx: (o == null ? void 0 : o.delta) ?? 0, dy: (i == null ? void 0 : i.delta) ?? 0, guides: a };
}
const ks = 14, Ms = (t) => t.type === "draw" || t.type === "arrow";
function Ss(t) {
  const e = [];
  let n = null;
  return t.forEach((r, o) => {
    if (!Ms(r)) {
      n = null;
      return;
    }
    n || (n = { zIndex: o + 1, shapes: [] }, e.push(n)), n.shapes.push(r);
  }), e;
}
function $s({
  visiblePaintOrder: t,
  selected: e,
  shapeById: n,
  allShapes: r,
  camera: o,
  interaction: i,
  eraserPos: a,
  eraserRadius: s = ks,
  guides: x,
  marquee: m,
  lasso: d,
  strokeColorOf: k
}) {
  const f = `scale(${o.z}) translate(${-o.x}, ${-o.y})`, y = (p) => {
    if (p.type === "draw" && p.points) {
      const L = p.drawMode ?? "pen", D = p.strokeWidth ?? 3, F = k(p), H = ii(p, o.z), et = e.has(p.id) && /* @__PURE__ */ I(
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
      return /* @__PURE__ */ R(ht.Fragment, { children: [
        et,
        /* @__PURE__ */ I(
          "path",
          {
            "data-canvas-vector-shape-id": p.id,
            "data-canvas-vector-shape-type": "draw",
            "data-canvas-draw-mode": L,
            "data-canvas-stroke-width": D,
            "data-canvas-ink-style": p.inkStyle ?? "smoothed",
            d: H.d,
            fill: H.filled ? F : "none",
            stroke: H.filled ? "none" : F,
            strokeWidth: H.width,
            strokeOpacity: L === "highlighter" ? 0.35 : void 0,
            fillOpacity: L === "highlighter" ? 0.35 : void 0,
            strokeLinecap: "round",
            strokeLinejoin: "round"
          }
        )
      ] }, p.id);
    }
    if (p.type !== "arrow") return null;
    const S = e.has(p.id) ? ot.blue : k(p), u = Vt(p, n, r), c = p.strokeWidth ?? 2.5, l = c / o.z, g = Math.max(10, 8 + c * 2), h = Math.max(4, 2 + c), v = g / o.z, M = h / o.z, $ = u.routing === "orthogonal" && u.pathPoints ? u.pathPoints : null, b = $ && $.length > 1;
    let w, z;
    if (b)
      w = cr($), z = Go($);
    else if (u.routing === "curved") {
      w = `M ${u.start.x} ${u.start.y} Q ${u.control.x} ${u.control.y} ${u.end.x} ${u.end.y}`;
      const L = Oe(0.94, u.start, u.control, u.end);
      z = Math.atan2(u.end.y - L.y, u.end.x - L.x);
    } else
      w = `M ${u.start.x} ${u.start.y} L ${u.end.x} ${u.end.y}`, z = Math.atan2(u.end.y - u.start.y, u.end.x - u.start.x);
    const N = b && $.length >= 2 ? Ve($[0], $[1]) : u.routing === "orthogonal" && u.start.side ? u.start.side === "e" ? 0 : u.start.side === "w" ? Math.PI : u.start.side === "s" ? Math.PI / 2 : -Math.PI / 2 : Ve(u.start, u.end), X = p.strokeStyle === "dashed" ? `${8 / o.z} ${5 / o.z}` : p.strokeStyle === "dotted" ? `${1.5 / o.z} ${4 / o.z}` : void 0, C = (L, D, F, H) => L === "dot" ? /* @__PURE__ */ I("circle", { "data-canvas-arrow-dot-radius": h, cx: D, cy: F, r: M, fill: S }) : L === "none" ? null : /* @__PURE__ */ I(
      "polygon",
      {
        "data-canvas-arrowhead-size": g,
        points: `${D},${F} ${D - v * Math.cos(H - 0.4)},${F - v * Math.sin(H - 0.4)} ${D - v * Math.cos(H + 0.4)},${F - v * Math.sin(H + 0.4)}`,
        fill: S
      }
    );
    return /* @__PURE__ */ R("g", { "data-canvas-vector-shape-id": p.id, "data-canvas-vector-shape-type": "arrow", "data-canvas-routing": u.routing, "data-canvas-stroke-width": c, children: [
      /* @__PURE__ */ I("path", { d: w, fill: "none", stroke: S, strokeWidth: l, strokeLinecap: "round", strokeLinejoin: "round", strokeDasharray: X }),
      C(p.arrowEnd ?? "arrow", u.end.x, u.end.y, z),
      C(p.arrowStart ?? "none", u.start.x, u.start.y, N + Math.PI)
    ] }, p.id);
  };
  return /* @__PURE__ */ R(Pt, { children: [
    Ss(t).map((p) => /* @__PURE__ */ I("svg", { "data-canvas-vector-run": "true", className: "absolute inset-0 w-full h-full pointer-events-none overflow-visible", style: { zIndex: p.zIndex }, children: /* @__PURE__ */ I("g", { transform: f, children: p.shapes.map(y) }) }, `run-${p.shapes[0].id}`)),
    /* @__PURE__ */ I("svg", { "data-canvas-vector-overlay": "true", className: "absolute inset-0 w-full h-full pointer-events-none overflow-visible", style: { zIndex: t.length + 2 }, children: /* @__PURE__ */ R("g", { transform: f, children: [
      i.kind === "connect" && i.fromId !== void 0 && i.toX !== void 0 && i.toY !== void 0 && (() => {
        const p = n.get(i.fromId);
        if (!p) return null;
        const S = $e(p, i.toX, i.toY), u = i.hoverId ? n.get(i.hoverId) : null, c = u ? $e(u, S.x, S.y) : { x: i.toX, y: i.toY }, l = u ? Uo(S, c, si(r, { id: "__preview" }, p.id, u.id)) : [S, c];
        return /* @__PURE__ */ R("g", { children: [
          /* @__PURE__ */ I("path", { d: cr(l), stroke: ot.blue, strokeWidth: 2 / o.z, strokeDasharray: `${5 / o.z} ${4 / o.z}` }),
          u ? /* @__PURE__ */ I("rect", { x: wt(u).minX - 3 / o.z, y: wt(u).minY - 3 / o.z, width: wt(u).maxX - wt(u).minX + 6 / o.z, height: wt(u).maxY - wt(u).minY + 6 / o.z, fill: "none", stroke: ot.blue, strokeWidth: 2 / o.z, rx: 6 / o.z }) : /* @__PURE__ */ I("circle", { cx: c.x, cy: c.y, r: 5 / o.z, fill: ot.blue })
        ] });
      })(),
      a && /* @__PURE__ */ I("circle", { cx: a.x, cy: a.y, r: s / o.z, fill: ot.roseSoft, stroke: ot.rose, strokeWidth: 1 / o.z }),
      x.map((p, S) => /* @__PURE__ */ I("line", { x1: p.x1, y1: p.y1, x2: p.x2, y2: p.y2, stroke: ot.pink, strokeWidth: 1 / o.z, strokeDasharray: `${4 / o.z} ${4 / o.z}` }, `guide-${S}`)),
      m && /* @__PURE__ */ I("rect", { x: Math.min(m.startX, m.curX), y: Math.min(m.startY, m.curY), width: Math.abs(m.curX - m.startX), height: Math.abs(m.curY - m.startY), fill: ot.marqueeFill, stroke: ot.blue, strokeWidth: 1 / o.z }),
      d && d.points.length > 1 && /* @__PURE__ */ I(
        "polygon",
        {
          "data-canvas-lasso": "true",
          points: d.points.map((p) => `${p.x},${p.y}`).join(" "),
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
const Cs = 0.1, zs = 4, ci = 14, Sr = { small: 7, medium: ci, large: 28 }, Ee = { size: "medium", inkOnly: !0, wholeStroke: !1 }, Is = 4, kn = ["note", "card", "rect", "ellipse", "text", "image", "triangle", "diamond", "hexagon", "star", "frame"], Xs = ["sans", "serif", "mono", "gothic", "korean", "chosunmyjo", "hdhyundai", "custom"], Ys = /* @__PURE__ */ new Set([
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
]), Ns = [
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
function Yn(t) {
  return t.replace(/[\u0000-\u001f\u007f]/g, "").replace(/[{}\\]/g, "").trim().slice(0, 120);
}
function li(t) {
  return Ys.has(t.trim().toLowerCase());
}
function ui(t) {
  const e = Yn(t);
  return e ? li(e) ? e : `"${e.replace(/"/g, '\\"')}"` : "";
}
function Ps(t) {
  return Yn(t).split(",").map((e) => e.trim()).filter(Boolean).map(ui).filter(Boolean).join(", ");
}
function di(t) {
  return Yn(t).split(",").map((e) => e.trim().replace(/^["']|["']$/g, "")).filter(Boolean).join(", ").slice(0, 120);
}
function je(t) {
  return t.split(",").map((e) => Yn(e).replace(/^["']|["']$/g, "")).filter(Boolean).filter((e) => !li(e));
}
const vn = Array.from(/* @__PURE__ */ new Set([
  ...Ns,
  ...je(Qt.sans.stack),
  ...je(Qt.serif.stack),
  ...je(Qt.mono.stack),
  ...je(Qt.gothic.stack),
  ...je(Qt.korean.stack)
]));
function Es() {
  if (typeof document > "u" || !("fonts" in document) || typeof document.fonts.check != "function")
    return vn;
  const t = vn.filter((e) => {
    const n = ui(e);
    return n ? document.fonts.check(`12px ${n}`) : !1;
  });
  return t.length > 0 ? t : vn;
}
const Ts = {
  note: 14,
  card: 16,
  text: 20,
  rect: 14,
  ellipse: 14,
  frame: 13,
  arrow: 12
}, Ls = 24, Ds = 28, hi = 720;
function At(t) {
  return t.fontSize ?? Ts[t.type] ?? 14;
}
function Ft(t) {
  var e;
  if (!t.fontFamily) return Qt.sans.stack;
  if (t.fontFamily === "custom") {
    let n = "";
    try {
      n = di(ca(t.customFontFamily ?? ""));
    } catch {
    }
    return Ps(n) || Qt.sans.stack;
  }
  return ((e = Qt[t.fontFamily]) == null ? void 0 : e.stack) ?? Qt.sans.stack;
}
function _t(t) {
  return t.textAlign ? t.textAlign : ["note", "rect", "ellipse", "triangle", "diamond", "hexagon", "star"].includes(t.type) ? "center" : "left";
}
function Fs(t) {
  return t === "serif" || t === "mono" || t === "sans" || t === "custom" || t === "gothic" || t === "korean" || t === "chosunmyjo" || t === "hdhyundai" ? t : "sans";
}
function Os(t) {
  var e, n, r;
  if ((e = t.html) != null && e.includes('<ul data-list-style="dash">')) return "dash";
  if ((n = t.html) != null && n.includes("<ul>")) return "bullet";
  if ((r = t.html) != null && r.includes("<ol>")) return "number";
}
function Ws(t, e) {
  return {
    w: Math.min(hi, Math.max(Ls, Math.ceil(t))),
    h: Math.max(Ds, Math.ceil(e))
  };
}
function _s(t, e) {
  const n = t.cloneNode(!0);
  n.removeAttribute("id"), n.removeAttribute("role"), n.removeAttribute("aria-label"), n.removeAttribute("aria-multiline"), n.removeAttribute("contenteditable"), n.removeAttribute("data-seeded"), n.innerHTML = Cn(t.innerHTML), (n.textContent || "").length === 0 && (n.innerHTML = "&nbsp;"), Object.assign(n.style, {
    position: "absolute",
    left: "-10000px",
    top: "-10000px",
    width: "max-content",
    minWidth: "0",
    maxWidth: `${hi}px`,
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
    fontSize: `${At(e)}px`,
    fontFamily: Ft(e)
  }), document.body.appendChild(n);
  const r = n.getBoundingClientRect();
  return n.remove(), Ws(r.width, r.height);
}
const fi = 11;
function As(t, e, n, r, o) {
  const i = Math.max(1, r);
  if (e.width <= 0 || e.height <= 0 || t.trim() === "") return n;
  const a = (m) => {
    const d = o(t, e.width, m);
    return d.width <= e.width && d.height <= e.height;
  };
  if (a(n)) return n;
  if (!a(i)) return i;
  let s = i, x = n;
  for (; x - s > 0.5; ) {
    const m = (s + x) / 2;
    a(m) ? s = m : x = m;
  }
  return Math.floor(s * 10) / 10;
}
const Hs = 200, pn = /* @__PURE__ */ new Map();
function Bs(t, e, n, r) {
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
    o.innerHTML = t ? Cn(t) : "&nbsp;";
  } catch {
    o.innerHTML = "&nbsp;";
  }
  document.body.appendChild(o);
  const i = o.getBoundingClientRect();
  return o.remove(), { width: i.width, height: i.height };
}
function pi(t) {
  const e = At(t);
  if (t.type !== "note") return e;
  const n = Math.max(0, t.w - 24), r = Math.max(0, t.h - 24), o = `${t.fontFamily ?? "sans"}|${t.customFontFamily ?? ""}|${t.textAlign ?? ""}|${t.html ?? ""}|${t.text ?? ""}|${t.w}x${t.h}|${e}`, i = pn.get(o);
  if (i !== void 0) return i;
  const a = Ft(t), s = t.html ? t.html : Jt(t.text ?? "").replace(/\n/g, "<br>"), x = As(
    s,
    { width: n, height: r },
    e,
    fi,
    (m, d, k) => Bs(m, a, d, k)
  );
  return pn.size >= Hs && pn.clear(), pn.set(o, x), x;
}
const Ks = /* @__PURE__ */ new Set(["note", "card", "text", "rect", "ellipse", "triangle", "diamond", "hexagon", "star", "frame", "arrow"]);
function js({
  visiblePaintOrder: t,
  selected: e,
  editingId: n,
  camera: r,
  shapeById: o,
  allShapes: i,
  peerCursors: a,
  hoveredShapeId: s,
  dotsEnabled: x,
  isDarkMode: m,
  renderEditor: d,
  renderShapeBody: k,
  setEditingId: f,
  onBendHandleDown: y,
  onOrthogonalSegmentHandleDown: p,
  onResizeHandleDown: S,
  onRotateHandleDown: u,
  onSelectionRotateHandleDown: c,
  onConnectHandleDown: l,
  onArrowEndpointDown: g
}) {
  return /* @__PURE__ */ R(Pt, { children: [
    t.map((h, v) => {
      const M = { zIndex: v + 1, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` };
      if (h.type === "draw") return null;
      if (h.type === "arrow") {
        const w = Vt(h, o, i), z = w.routing === "orthogonal" && w.pathPoints ? br(w.pathPoints) : w.routing === "curved" ? Oe(0.5, w.start, w.control, w.end) : { x: (w.start.x + w.end.x) / 2, y: (w.start.y + w.end.y) / 2 }, N = n === h.id, X = In(h), C = e.has(h.id), L = We(h).trim(), D = X || (C ? "관계 입력" : "");
        return !D && !N ? null : /* @__PURE__ */ I("div", { "data-canvas-paint-id": h.id, className: "absolute top-0 left-0 origin-top-left", style: M, children: /* @__PURE__ */ I("div", { "data-canvas-arrow-label-hit-area": !0, className: "absolute flex items-center justify-center", style: { left: z.x - 90, top: z.y - 18, width: 180, height: 36 }, onDoubleClick: (F) => {
          F.stopPropagation(), f(h.id);
        }, children: (D || N) && /* @__PURE__ */ I(
          "div",
          {
            "data-canvas-arrow-label": "true",
            "aria-label": L ? `관계 설명: ${L}` : "관계 설명 입력",
            title: N ? void 0 : L ? "더블클릭하여 관계 설명 편집" : "더블클릭하여 관계 입력",
            className: `px-3 py-1 rounded-full border-2 shadow-sm ${m ? "bg-slate-900 border-slate-600 text-slate-100" : "bg-white border-slate-300 text-slate-800"}`,
            style: {
              fontSize: At(h),
              fontFamily: Ft(h),
              maxWidth: "100%",
              minWidth: N ? 120 / r.z : void 0,
              minHeight: N ? 28 / r.z : void 0,
              color: h.textColor
            },
            children: N ? d("text-center whitespace-nowrap") : /* @__PURE__ */ I("span", { dangerouslySetInnerHTML: { __html: D } }, "canvas-view")
          }
        ) }) }, h.id);
      }
      const $ = e.has(h.id), b = Ht(h);
      return /* @__PURE__ */ I("div", { "data-canvas-paint-id": h.id, className: "absolute top-0 left-0 origin-top-left", style: M, children: /* @__PURE__ */ I(
        "div",
        {
          "data-canvas-locked": h.locked ? "true" : void 0,
          "data-canvas-shape-id": h.id,
          "data-canvas-shape-type": h.type,
          "data-canvas-selected": $ ? "true" : void 0,
          "data-canvas-text-align": _t(h),
          "data-canvas-text-color": h.textColor,
          "data-canvas-font-size": At(h),
          "data-canvas-font-family": h.fontFamily === "custom" ? h.customFontFamily ?? "custom" : h.fontFamily ?? "sans",
          "data-canvas-manual-size": h.manualSize ? "true" : void 0,
          "data-canvas-group-id": h.groupId,
          "data-canvas-list-kind": Os(h),
          onDoubleClick: (w) => {
            w.stopPropagation(), !h.locked && Ks.has(h.type) && f(h.id);
          },
          "data-canvas-x": h.x,
          "data-canvas-y": h.y,
          "data-canvas-width": h.w,
          "data-canvas-height": h.h,
          className: "absolute",
          style: { left: b.minX, top: b.minY, width: b.maxX - b.minX, height: b.maxY - b.minY, transform: h.rotation ? `rotate(${h.rotation}rad)` : void 0, transformOrigin: "center" },
          children: k(h)
        }
      ) }, h.id);
    }),
    e.size === 1 && t.filter((h) => h.type !== "draw" && h.type !== "arrow" && !h.locked && e.has(h.id)).map((h) => {
      const v = Ht(h);
      return /* @__PURE__ */ I("div", { "data-canvas-selection-id": h.id, className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ R("div", { className: "absolute", style: { left: v.minX, top: v.minY, width: v.maxX - v.minX, height: v.maxY - v.minY, transform: h.rotation ? `rotate(${h.rotation}rad)` : void 0, transformOrigin: "center" }, children: [
        /* @__PURE__ */ I("div", { "data-canvas-selection-box": "true", className: "absolute -inset-0.5 pointer-events-none", style: { outline: `${2 / r.z}px solid ${ot.blue}` } }),
        /* @__PURE__ */ R(Pt, { children: [
          ["nw", "ne", "sw", "se"].map((M) => /* @__PURE__ */ I("div", { "data-canvas-resize-handle": M, onPointerDown: ($) => S($, h, M), className: "absolute pointer-events-auto z-20 bg-white border-2 border-blue-600 rounded-sm", style: { width: 10 / r.z, height: 10 / r.z, cursor: `${M}-resize`, left: M.includes("w") ? -5 / r.z : void 0, right: M.includes("e") ? -5 / r.z : void 0, top: M.includes("n") ? -5 / r.z : void 0, bottom: M.includes("s") ? -5 / r.z : void 0 } }, M)),
          /* @__PURE__ */ I("div", { onPointerDown: (M) => u(M, h), "data-canvas-rotate-handle": "shape", title: "드래그해서 회전 (Shift로 15도 단위)", className: "absolute pointer-events-auto z-20 bg-blue-600 rounded-full", style: { width: 16 / r.z, height: 16 / r.z, left: "50%", marginLeft: -8 / r.z, top: -32 / r.z, cursor: "grab", touchAction: "none" } })
        ] })
      ] }) }, `selection-${h.id}`);
    }),
    (e.size > 1 || i.some((h) => h.type === "draw" && e.has(h.id))) && (() => {
      const h = i.filter(($) => e.has($.id));
      if (h.length === 0) return null;
      const v = h.some(($) => !$.locked), M = h.reduce(($, b) => {
        const w = wt(b);
        return {
          minX: Math.min($.minX, w.minX),
          minY: Math.min($.minY, w.minY),
          maxX: Math.max($.maxX, w.maxX),
          maxY: Math.max($.maxY, w.maxY)
        };
      }, wt(h[0]));
      return /* @__PURE__ */ I("div", { "data-canvas-selection-group": "true", className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ I("div", { className: "absolute", style: { left: M.minX, top: M.minY, width: M.maxX - M.minX, height: M.maxY - M.minY, outline: `${2 / r.z}px solid ${ot.blue}` }, children: v && /* @__PURE__ */ I("div", { "data-canvas-rotate-handle": "selection", onPointerDown: c, title: "드래그해서 회전 (Shift로 15도 단위)", className: "absolute pointer-events-auto bg-blue-600 rounded-full", style: { width: 16 / r.z, height: 16 / r.z, left: "50%", marginLeft: -8 / r.z, top: -32 / r.z, cursor: "grab", touchAction: "none" } }) }) });
    })(),
    x !== !1 && t.filter((h) => kn.includes(h.type) && (e.has(h.id) || h.id === s || h.locked)).map((h) => {
      const v = Ht(h), M = v.maxX - v.minX, $ = v.maxY - v.minY, b = Math.min(40 / r.z, Math.max(16 / r.z, Math.min(M, $) * 0.6)), w = 10 / r.z;
      return /* @__PURE__ */ I("div", { className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ I("div", { className: "absolute", style: { left: v.minX, top: v.minY, width: M, height: $, transform: h.rotation ? `rotate(${h.rotation}rad)` : void 0, transformOrigin: "center" }, children: ["n", "s", "w", "e"].map((z) => {
        const N = z === "n" ? { left: "50%", top: -b / 2, marginLeft: -b / 2 } : z === "s" ? { left: "50%", bottom: -b / 2, marginLeft: -b / 2 } : z === "w" ? { top: "50%", left: -b / 2, marginTop: -b / 2 } : { top: "50%", right: -b / 2, marginTop: -b / 2 };
        return /* @__PURE__ */ I(
          "div",
          {
            "data-canvas-connect-dot": z,
            onPointerDown: (X) => l(X, h),
            title: "드래그해서 연결 (관계 생성)",
            className: "absolute pointer-events-auto z-20 flex items-center justify-center",
            style: { ...N, width: b, height: b, cursor: "crosshair" },
            children: /* @__PURE__ */ I("div", { className: "rounded-full bg-blue-600 border-2 border-white shadow-sm", style: { width: w, height: w } })
          },
          `dot-${z}`
        );
      }) }) }, `connect-${h.id}`);
    }),
    e.size === 1 && i.filter((h) => h.type === "arrow" && !h.locked && e.has(h.id)).map((h) => {
      const v = Vt(h, o, i), M = ($, b) => ({
        left: ($.x - r.x) * r.z - b / 2,
        top: ($.y - r.y) * r.z - b / 2
      });
      return /* @__PURE__ */ R(ht.Fragment, { children: [
        v.routing === "orthogonal" && v.pathPoints && v.pathPoints.length > 2 ? v.pathPoints.slice(0, -1).map(($, b) => {
          var N;
          const w = (N = v.pathPoints) == null ? void 0 : N[b + 1];
          if (!w) return null;
          const z = { x: ($.x + w.x) / 2, y: ($.y + w.y) / 2 };
          return /* @__PURE__ */ I("div", { "data-canvas-arrow-segment-handle": b, onPointerDown: (X) => p(X, h, b), title: "드래그해서 직각선 구간 이동", className: "absolute z-50 pointer-events-auto rounded-sm bg-white border-2 border-blue-600", style: { zIndex: t.length + 3, width: 12, height: 12, ...M(z, 12), cursor: $.x === w.x ? "ew-resize" : "ns-resize" } }, `segment-${b}`);
        }) : v.routing === "curved" && /* @__PURE__ */ I("div", { "data-canvas-arrow-bend-handle": !0, onPointerDown: ($) => y($, h), title: "드래그해서 곡선 휘기", className: "absolute z-50 pointer-events-auto rounded-full bg-white border-2 border-blue-600", style: { zIndex: t.length + 3, width: 10, height: 10, left: (v.start.x + v.end.x) / 2 * r.z - r.x * r.z - 5, top: (v.start.y + v.end.y) / 2 * r.z - r.y * r.z - 10, cursor: "grab" } }),
        ["start", "end"].map(($) => {
          const b = $ === "start" ? v.start : v.end;
          return /* @__PURE__ */ I("div", { "data-canvas-arrow-endpoint": $, onPointerDown: (w) => g(w, h, $), title: "드래그해서 끝점 이동 (노드 위에 놓으면 연결)", className: "absolute z-50 pointer-events-auto bg-white border-2 border-blue-600 rounded-full", style: { zIndex: t.length + 3, width: 12, height: 12, ...M(b, 12), cursor: "grab" } }, $);
        })
      ] }, `arrow-handles-${h.id}`);
    }),
    i.filter((h) => h.locked).map((h) => {
      const v = Ht(h);
      return /* @__PURE__ */ I("div", { "data-canvas-lock-badge": h.id, title: "잠김", "aria-label": "잠긴 개체", className: "absolute pointer-events-none z-40", style: { zIndex: t.length + 4, left: (v.maxX - r.x) * r.z - 18, top: (v.minY - r.y) * r.z + 2 }, children: /* @__PURE__ */ R("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: m ? "#cbd5e1" : "#475569", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
        /* @__PURE__ */ I("rect", { x: "5", y: "11", width: "14", height: "9", rx: "2", fill: m ? "#1e293b" : "#fff" }),
        /* @__PURE__ */ I("path", { d: "M8 11V7a4 4 0 0 1 8 0v4" })
      ] }) }, `lock-badge-${h.id}`);
    }),
    a == null ? void 0 : a.map((h) => /* @__PURE__ */ R("div", { className: "absolute pointer-events-none z-40", style: { zIndex: t.length + 4, left: (h.x - r.x) * r.z, top: (h.y - r.y) * r.z, transform: "translate(-2px, -2px)" }, children: [
      /* @__PURE__ */ I("svg", { width: "20", height: "24", viewBox: "0 0 20 24", children: /* @__PURE__ */ I("path", { d: "M 1 1 L 1 18 L 6 13 L 9 20 L 12 19 L 9 12 L 15 12 Z", fill: h.color, stroke: ot.white, strokeWidth: "1.5", strokeLinejoin: "round" }) }),
      /* @__PURE__ */ I("div", { className: "mt-1 px-1.5 py-0.5 rounded text-[11px] font-medium text-white whitespace-nowrap", style: { background: h.color }, children: h.name })
    ] }, h.id))
  ] });
}
function Rs(t, e, n, r, o) {
  var $;
  const i = lt(null), [a, s] = ut({ width: 380, height: 260 });
  ee(() => {
    const b = i.current;
    if (!b) return;
    const w = () => {
      const N = Math.max(1, Math.ceil(b.getBoundingClientRect().width)), X = Math.max(1, Math.ceil(b.getBoundingClientRect().height));
      s((C) => C.width === N && C.height === X ? C : { width: N, height: X });
    };
    if (w(), typeof ResizeObserver > "u") return;
    const z = new ResizeObserver(w);
    return z.observe(b), () => z.disconnect();
  }, [t, n, e]);
  const x = a.width, m = a.height, d = e.reduce((b, w) => {
    const z = wt(w);
    return {
      minX: Math.min(b.minX, z.minX),
      minY: Math.min(b.minY, z.minY),
      maxX: Math.max(b.maxX, z.maxX),
      maxY: Math.max(b.maxY, z.maxY)
    };
  }, wt(t)), k = (d.minX - r.x) * r.z, f = (d.minY - r.y) * r.z, y = (d.maxX - r.x) * r.z, p = (d.maxY - r.y) * r.z, S = Math.max(8, o.width - x - 8), u = Math.max(8, o.height - m - 8), c = (b, w) => ({ left: Math.min(Math.max(8, b), S), top: Math.min(Math.max(8, w), u) }), l = [
    c((k + y) / 2 - x / 2, f - m - 12),
    c((k + y) / 2 - x / 2, p + 12),
    c((o.width - x) / 2, 12),
    c(k - x - 12, f + (p - f - m) / 2),
    c(y + 12, f + (p - f - m) / 2)
  ], g = n.map((b) => {
    const w = wt(b);
    return { left: (w.minX - r.x) * r.z, top: (w.minY - r.y) * r.z, right: (w.maxX - r.x) * r.z, bottom: (w.maxY - r.y) * r.z };
  });
  if (t.type === "arrow") {
    const b = Vt(t, new Map(n.map((X) => [X.id, X])), n), w = b.routing === "orthogonal" && b.pathPoints ? br(b.pathPoints) : { x: (b.start.x + b.end.x) / 2, y: (b.start.y + b.end.y) / 2 }, z = 180 * r.z, N = 36 * r.z;
    g.push({
      left: (w.x - r.x) * r.z - z / 2,
      top: (w.y - r.y) * r.z - N / 2,
      right: (w.x - r.x) * r.z + z / 2,
      bottom: (w.y - r.y) * r.z + N / 2
    });
  }
  const h = l[0], v = (b, w) => {
    const z = Math.max(0, Math.min(b.left + x, w.right) - Math.max(b.left, w.left)), N = Math.max(0, Math.min(b.top + m, w.bottom) - Math.max(b.top, w.top));
    return z * N;
  }, M = (($ = l.map((b) => ({
    candidate: b,
    overlap: g.reduce((w, z) => w + v(b, z), 0),
    distance: Math.hypot(b.left - h.left, b.top - h.top)
  })).sort((b, w) => b.overlap - w.overlap || b.distance - w.distance)[0]) == null ? void 0 : $.candidate) ?? h;
  return { inspectorRef: i, position: M };
}
function $r(t) {
  var e;
  return t.type === "card" && ((e = t.category) == null ? void 0 : e.toLowerCase()) === "diagram";
}
function Us(t) {
  const e = t.type === "image" ? [] : ["color"];
  return t.type === "arrow" ? e.push("arrow") : t.type !== "image" && t.type !== "draw" && e.push("text"), e.push("arrange"), $r(t) && e.push("diagram"), e;
}
function Ml(t) {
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
const Gs = "#3b82f6";
function Se(t, e, n) {
  return Math.min(n, Math.max(e, t));
}
function yn(t) {
  return Math.round(Se(t, 0, 255)).toString(16).padStart(2, "0");
}
function Vs(t) {
  const e = t.trim().endsWith("%"), n = Number.parseFloat(t);
  return Number.isFinite(n) ? e ? n * 2.55 : n : 0;
}
function Ge(t) {
  var i, a;
  const e = t.trim().toLowerCase(), n = (i = e.match(/^#([0-9a-f]{3,8})$/i)) == null ? void 0 : i[1];
  if (n)
    return n.length === 3 || n.length === 4 ? `#${n.slice(0, 3).split("").map((s) => `${s}${s}`).join("")}` : `#${n.slice(0, 6)}`;
  const r = (a = e.match(/^rgba?\(([^)]+)\)$/)) == null ? void 0 : a[1];
  if (r) {
    const s = r.split(/[,/\s]+/).filter(Boolean).slice(0, 3).map(Vs);
    if (s.length === 3) return `#${s.map(yn).join("")}`;
  }
  return {
    black: "#000000",
    blue: "#0000ff",
    green: "#008000",
    red: "#ff0000",
    white: "#ffffff",
    yellow: "#ffff00"
  }[e] ?? Gs;
}
function lo(t) {
  const e = Ge(t).slice(1), n = Number.parseInt(e.slice(0, 2), 16) / 255, r = Number.parseInt(e.slice(2, 4), 16) / 255, o = Number.parseInt(e.slice(4, 6), 16) / 255, i = Math.max(n, r, o), a = Math.min(n, r, o), s = i - a;
  let x = 0;
  return s !== 0 && (i === n ? x = 60 * ((r - o) / s % 6) : i === r ? x = 60 * ((o - n) / s + 2) : x = 60 * ((n - r) / s + 4)), x < 0 && (x += 360), { hue: x, saturation: i === 0 ? 0 : s / i, value: i };
}
function uo({ hue: t, saturation: e, value: n }) {
  const r = (t % 360 + 360) % 360, o = n * e, i = o * (1 - Math.abs(r / 60 % 2 - 1)), a = n - o;
  let s = 0, x = 0, m = 0;
  return r < 60 ? [s, x, m] = [o, i, 0] : r < 120 ? [s, x, m] = [i, o, 0] : r < 180 ? [s, x, m] = [0, o, i] : r < 240 ? [s, x, m] = [0, i, o] : r < 300 ? [s, x, m] = [i, 0, o] : [s, x, m] = [o, 0, i], `#${yn((s + a) * 255)}${yn((x + a) * 255)}${yn((m + a) * 255)}`;
}
function qs(t, e) {
  return Math.abs(t.hue - e.hue) < 0.01 && Math.abs(t.saturation - e.saturation) < 1e-3 && Math.abs(t.value - e.value) < 1e-3;
}
function xi({ value: t, onChange: e }) {
  const [n, r] = ut(() => lo(t)), o = lt(null), i = lt(null), a = lt(null);
  It(() => {
    const l = lo(t);
    r((g) => qs(g, l) ? g : l);
  }, [t]);
  const s = (l) => {
    r(l), e(uo(l));
  }, x = (l) => {
    var $;
    const g = ($ = o.current) == null ? void 0 : $.getBoundingClientRect();
    if (!g) return;
    const h = l.clientX - (g.left + g.width / 2), v = l.clientY - (g.top + g.height / 2), M = Math.atan2(v, h) * 180 / Math.PI + 90;
    s({ ...n, hue: (M + 360) % 360 });
  }, m = (l) => {
    var h;
    const g = (h = i.current) == null ? void 0 : h.getBoundingClientRect();
    g && s({
      ...n,
      saturation: Se((l.clientX - g.left) / g.width, 0, 1),
      value: Se(1 - (l.clientY - g.top) / g.height, 0, 1)
    });
  }, d = (l, g) => {
    var h, v;
    g.button !== 0 && g.pointerType !== "touch" || (g.preventDefault(), g.stopPropagation(), a.current = l, (v = (h = g.currentTarget).setPointerCapture) == null || v.call(h, g.pointerId), l === "hue" ? x(g) : m(g));
  }, k = (l) => {
    a.current && (l.preventDefault(), a.current === "hue" ? x(l) : m(l));
  }, f = (l) => {
    var g, h;
    a.current = null;
    try {
      (h = (g = l.currentTarget).releasePointerCapture) == null || h.call(g, l.pointerId);
    } catch {
      return;
    }
  }, y = (n.hue - 90) * Math.PI / 180, p = 53, S = {
    left: 66 + Math.cos(y) * p,
    top: 66 + Math.sin(y) * p
  }, u = uo({ hue: n.hue, saturation: 1, value: 1 }), c = (l) => s({ ...n, hue: (n.hue + l + 360) % 360 });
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
        onPointerDown: (l) => d("hue", l),
        onPointerMove: k,
        onPointerUp: f,
        onKeyDown: (l) => {
          (l.key === "ArrowLeft" || l.key === "ArrowDown") && (l.preventDefault(), c(-1)), (l.key === "ArrowRight" || l.key === "ArrowUp") && (l.preventDefault(), c(1));
        },
        children: [
          /* @__PURE__ */ I("div", { className: "canvas-color-wheel-core", style: { background: t } }),
          /* @__PURE__ */ I("span", { className: "canvas-color-wheel-hue-marker", style: { left: S.left, top: S.top } })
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
        style: { backgroundColor: u },
        onPointerDown: (l) => d("sv", l),
        onPointerMove: k,
        onPointerUp: f,
        onKeyDown: (l) => {
          const g = l.shiftKey ? 0.1 : 0.02;
          l.key === "ArrowLeft" && (l.preventDefault(), s({ ...n, saturation: Se(n.saturation - g, 0, 1) })), l.key === "ArrowRight" && (l.preventDefault(), s({ ...n, saturation: Se(n.saturation + g, 0, 1) })), l.key === "ArrowDown" && (l.preventDefault(), s({ ...n, value: Se(n.value - g, 0, 1) })), l.key === "ArrowUp" && (l.preventDefault(), s({ ...n, value: Se(n.value + g, 0, 1) }));
        },
        children: /* @__PURE__ */ I("span", { className: "canvas-color-wheel-sv-marker", style: { left: `${n.saturation * 100}%`, top: `${(1 - n.value) * 100}%` } })
      }
    ),
    /* @__PURE__ */ R("div", { className: "canvas-color-wheel-value", "aria-live": "polite", children: [
      /* @__PURE__ */ I("span", { className: "canvas-color-wheel-preview", style: { background: t }, "aria-hidden": "true" }),
      /* @__PURE__ */ I("span", { children: Ge(t).toUpperCase() })
    ] })
  ] });
}
function Zs({ s: t, isDarkMode: e, editing: n, installedFontFamilies: r, patchSelected: o, applyFormat: i, applyList: a, applyCustomFontFamily: s }) {
  const x = At(t), m = e ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100";
  return /* @__PURE__ */ R(Pt, { children: [
    "      ",
    /* @__PURE__ */ R("div", { className: "flex flex-wrap items-center gap-2 pointer-events-none", children: [
      /* @__PURE__ */ I("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "텍스트" }),
      /* @__PURE__ */ R("label", { title: "글씨 색", className: "pointer-events-auto w-8 h-8 rounded-lg border relative overflow-hidden cursor-pointer flex items-center justify-center text-[11px] font-bold shadow-sm", style: { background: pe(t), color: ot.white, mixBlendMode: "normal" }, children: [
        /* @__PURE__ */ I("span", { "aria-hidden": "true", children: "A" }),
        /* @__PURE__ */ I("input", { "data-canvas-control": "text-color", type: "color", "aria-label": "글씨 색", value: t.textColor ?? pe(t), onChange: (d) => o({ textColor: d.target.value }), className: "absolute inset-0 opacity-0 cursor-pointer" })
      ] }),
      /* @__PURE__ */ R("div", { className: `pointer-events-none flex items-center gap-0.5 px-1 rounded-lg border ${e ? "border-slate-700 bg-slate-950/60" : "border-slate-200 bg-slate-50"}`, children: [
        /* @__PURE__ */ I("span", { className: "px-1 text-[10px] font-medium opacity-60", children: "크기" }),
        /* @__PURE__ */ I("button", { type: "button", title: "글씨 작게", "aria-label": "글씨 작게", onClick: () => o({ fontSize: Math.max(8, x - 2) }), className: `pointer-events-auto w-7 h-7 rounded-md flex items-center justify-center ${m}`, children: /* @__PURE__ */ I(ma, { className: "w-3.5 h-3.5" }) }),
        /* @__PURE__ */ I("span", { className: "pointer-events-none w-8 text-center text-xs font-semibold tabular-nums", children: x }),
        /* @__PURE__ */ I("button", { type: "button", title: "글씨 크게", "aria-label": "글씨 크게", onClick: () => o({ fontSize: Math.min(96, x + 2) }), className: `pointer-events-auto w-7 h-7 rounded-md flex items-center justify-center ${m}`, children: /* @__PURE__ */ I(ga, { className: "w-3.5 h-3.5" }) })
      ] }),
      /* @__PURE__ */ R("label", { className: `pointer-events-auto relative flex items-center h-8 rounded-lg border ${e ? "bg-slate-950 border-slate-700" : "bg-white border-slate-200"}`, children: [
        /* @__PURE__ */ I("select", { title: "글꼴", "aria-label": "글꼴", value: t.fontFamily ?? "sans", onChange: (d) => {
          const k = Fs(d.target.value);
          o(k === "custom" ? { fontFamily: "custom", customFontFamily: t.customFontFamily } : { fontFamily: k, customFontFamily: void 0 });
        }, className: `h-full min-w-20 appearance-none bg-transparent rounded-lg text-xs font-medium pl-2 pr-7 outline-none ${e ? "text-slate-200" : "text-slate-700"}`, children: Xs.map((d) => /* @__PURE__ */ I("option", { value: d, className: e ? "bg-slate-900 text-slate-200" : "bg-white text-slate-800", children: Qt[d].label }, d)) }),
        /* @__PURE__ */ I(va, { className: "pointer-events-none absolute right-1.5 w-3.5 h-3.5 opacity-60" })
      ] }),
      t.fontFamily === "custom" && /* @__PURE__ */ R(Pt, { children: [
        /* @__PURE__ */ I("input", { type: "text", list: `canvas-font-families-${t.id}`, title: "폰트 직접입력", "aria-label": "폰트 직접입력", defaultValue: t.customFontFamily ?? "", onBlur: (d) => s(d.target.value), onChange: (d) => d.currentTarget.value && s(d.currentTarget.value), onKeyDown: (d) => {
          d.key === "Enter" && (d.preventDefault(), s(d.currentTarget.value));
        }, onDoubleClick: (d) => d.stopPropagation(), onPointerDown: (d) => d.stopPropagation(), placeholder: "Noto Sans KR", className: `pointer-events-auto h-8 w-44 rounded-lg border px-2 text-xs ${e ? "bg-slate-950 border-slate-700" : "bg-white border-slate-200"}` }),
        /* @__PURE__ */ I("datalist", { id: `canvas-font-families-${t.id}`, children: r.map((d) => /* @__PURE__ */ I("option", { value: d }, d)) })
      ] })
    ] }),
    /* @__PURE__ */ R("div", { className: `flex flex-wrap items-center gap-2 pt-1.5 border-t pointer-events-none ${e ? "border-slate-700" : "border-slate-100"}`, children: [
      /* @__PURE__ */ I("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "문단" }),
      /* @__PURE__ */ I("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [["left", Lo, "왼쪽 정렬"], ["center", Do, "가운데 정렬"], ["right", Fo, "오른쪽 정렬"]].map(([d, k, f]) => /* @__PURE__ */ I("button", { type: "button", "aria-label": f, title: f, onClick: () => o({ textAlign: d }), className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${_t(t) === d ? "bg-blue-600 text-white shadow-sm" : m}`, children: /* @__PURE__ */ I(k, { className: "w-4 h-4" }) }, d)) }),
      n && /* @__PURE__ */ R(Pt, { children: [
        /* @__PURE__ */ I("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "목록" }),
        /* @__PURE__ */ I("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [["bullet", ya, "글머리표 목록"], ["dash", null, "대시 목록"], ["number", wa, "번호 목록"]].map(([d, k, f]) => /* @__PURE__ */ I("button", { type: "button", onClick: () => a(d), "aria-label": f, title: f, className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${m}`, children: k ? /* @__PURE__ */ I(k, { className: "w-4 h-4" }) : /* @__PURE__ */ I("span", { className: "text-base leading-none", children: "–" }) }, d)) }),
        /* @__PURE__ */ I("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [{ cmd: "bold", Icon: ba, label: "굵게" }, { cmd: "italic", Icon: ka, label: "기울임" }, { cmd: "underline", Icon: Ma, label: "밑줄" }].map(({ cmd: d, Icon: k, label: f }) => /* @__PURE__ */ I("button", { type: "button", onClick: () => i(d), "aria-label": f, title: f, className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${m}`, children: /* @__PURE__ */ I(k, { className: "w-4 h-4" }) }, d)) })
      ] })
    ] })
  ] });
}
const Js = [2, 4, 6, 8], ho = Math.PI / 12;
function Qs(t) {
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
      return mi(t);
  }
}
function fo(t) {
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
      return mi(t);
  }
}
function mi(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function Qn(t) {
  return t.type === "note" || t.type === "card" || t.type === "rect" || t.type === "ellipse" || t.type === "triangle" || t.type === "diamond" || t.type === "hexagon" || t.type === "star";
}
function po(t) {
  return t.type === "draw" || t.type === "arrow" || t.type === "frame" || t.type === "rect" || t.type === "ellipse" || t.type === "triangle" || t.type === "diamond" || t.type === "hexagon" || t.type === "star";
}
function tc({
  shape: t,
  selection: e,
  selectionActions: n,
  shapes: r,
  camera: o,
  canvasSize: i,
  isDarkMode: a,
  editing: s,
  showPalette: x,
  installedFontFamilies: m,
  setShowPalette: d,
  setActiveColor: k,
  patchSelected: f,
  applyFormat: y,
  applyList: p,
  applyCustomFontFamily: S,
  onClose: u
}) {
  var E;
  const c = a ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100", l = e.length > 1, g = e.some((P) => !!P.groupId), h = t.type === "draw", v = h || po(t) && !Qn(t) ? "stroke" : Qn(t) ? "fill" : "text", [M, $] = ut(v), [b, w] = ut("");
  ee(() => $(v), [v, t.id]);
  const z = M === "text" ? pe(t) : M === "stroke" ? t.strokeColor ?? (t.color ? yt[t.color].border : ot.ink) : Fe(t);
  ee(() => w(Ge(z).toUpperCase()), [z]);
  const N = Ge(z), X = (P) => {
    f(h || M === "stroke" ? { strokeColor: P } : M === "text" ? { textColor: P } : { fillColor: P });
  }, C = (P) => {
    k(P), f(h || M === "stroke" ? { color: P, strokeColor: void 0 } : M === "text" ? { textColor: yt[P].text } : { color: P, fillColor: void 0 }), d(!1);
  }, { inspectorRef: L, position: D } = Rs(t, e, r, o, i), F = e.every(Qs), et = new Set(e.map(fo)).size === 1 ? fo(t) : void 0, O = Us(t), W = t.type === "image" ? "arrange" : t.type === "arrow" ? "arrow" : O[0] ?? "color", [_, U] = ut(W);
  ee(() => {
    O.includes(_) || U(W);
  }, [W, O, _]);
  const j = t.type === "arrow" && !!((E = t.orthogonalWaypoints) != null && E.length), T = t.type === "arrow" ? t.arrowStart ?? "none" : "none", G = t.type === "arrow" ? t.arrowEnd ?? "arrow" : "arrow", q = (P, Z, Y, B, tt = B) => /* @__PURE__ */ I("button", { type: "button", title: B, "aria-label": tt, onClick: Y, className: `h-7 min-w-9 px-2 rounded text-[11px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 ${Z ? "bg-blue-600 text-white" : c}`, children: P }), J = (P, Z = "") => /* @__PURE__ */ I("span", { className: `px-1 text-[10px] font-semibold tracking-wide opacity-60 ${Z}`, children: P }), it = (P, Z, Y, B, tt = !1) => /* @__PURE__ */ I(
    "button",
    {
      type: "button",
      title: Z,
      "aria-label": Z,
      disabled: !B,
      onClick: Y,
      className: `w-8 h-8 rounded-lg flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default ${tt ? "text-rose-500 hover:bg-rose-500/10" : c}`,
      children: /* @__PURE__ */ I(P, { className: "w-4 h-4" })
    }
  ), Q = { color: "색상", text: "텍스트", arrow: "선", arrange: "정렬", diagram: "Diagram" };
  return /* @__PURE__ */ R("div", { ref: L, "data-canvas-inspector": h ? "draw" : "text", className: `absolute z-40 pointer-events-auto flex flex-col gap-1.5 p-2 rounded-xl border shadow-xl backdrop-blur-sm max-w-[calc(100vw-2rem)] ${a ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-200 text-slate-700"}`, style: { left: D.left, top: D.top }, onPointerDown: (P) => {
    P.stopPropagation();
    const Z = P.target instanceof Element ? P.target : null;
    Z != null && Z.closest("input, select, textarea") || P.preventDefault();
  }, onClick: (P) => P.stopPropagation(), children: [
    l ? /* @__PURE__ */ R("div", { className: "flex items-center gap-1 px-1 text-[11px] font-semibold opacity-70", children: [
      /* @__PURE__ */ R("span", { className: "flex-1", children: [
        e.length,
        "개 선택됨"
      ] }),
      u && /* @__PURE__ */ I("button", { type: "button", title: "설정 닫기", "aria-label": "설정 닫기", onClick: u, className: `w-10 h-10 rounded-lg flex items-center justify-center ${c}`, children: "×" })
    ] }) : /* @__PURE__ */ R("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ I("div", { className: "flex flex-wrap items-center gap-1 pointer-events-auto flex-1", role: "tablist", "aria-label": "선택 개체 도구 그룹", children: O.map((P) => /* @__PURE__ */ I("button", { type: "button", role: "tab", "aria-selected": _ === P, onClick: () => U(P), className: `h-7 px-2.5 rounded-lg text-[11px] font-semibold transition-colors ${_ === P ? "bg-blue-600 text-white" : c}`, children: Q[P] }, P)) }),
      u && /* @__PURE__ */ I("button", { type: "button", title: "설정 닫기", "aria-label": "설정 닫기", onClick: u, className: `w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${c}`, children: "×" })
    ] }),
    /* @__PURE__ */ R("div", { className: "relative flex items-center gap-1.5 pointer-events-none", style: { display: l || _ === "color" ? void 0 : "none" }, children: [
      /* @__PURE__ */ I("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: h ? "그리기" : "색상" }),
      /* @__PURE__ */ I("button", { type: "button", title: h ? "그리기 무지개 컬러휠" : "무지개 컬러휠", "aria-label": h ? "그리기 무지개 컬러휠" : "무지개 컬러휠", onClick: () => d((P) => !P), className: `pointer-events-auto w-8 h-8 rounded-lg border flex items-center justify-center transition-colors ${a ? "border-slate-700 hover:bg-slate-800" : "border-slate-200 hover:bg-slate-50"}`, children: /* @__PURE__ */ I("span", { className: "canvas-color-wheel-trigger", "aria-hidden": "true", children: /* @__PURE__ */ I("span", { className: "canvas-color-wheel-trigger-dot", style: { background: N } }) }) }),
      x && /* @__PURE__ */ R("div", { "data-canvas-color-popover": !0, className: `pointer-events-auto absolute left-0 top-10 z-50 flex flex-col gap-2 p-2.5 rounded-xl border shadow-xl ${a ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`, children: [
        !h && /* @__PURE__ */ R("div", { className: "canvas-color-targets", role: "tablist", "aria-label": "세부 색상 대상", children: [
          Qn(t) && /* @__PURE__ */ I("button", { type: "button", role: "tab", "aria-selected": M === "fill", onClick: () => $("fill"), className: M === "fill" ? "is-active" : "", children: "배경" }),
          po(t) && /* @__PURE__ */ I("button", { type: "button", role: "tab", "aria-selected": M === "stroke", onClick: () => $("stroke"), className: M === "stroke" ? "is-active" : "", children: "선" }),
          /* @__PURE__ */ I("button", { type: "button", role: "tab", "aria-selected": M === "text", onClick: () => $("text"), className: M === "text" ? "is-active" : "", children: "글씨" })
        ] }),
        /* @__PURE__ */ I("div", { className: "canvas-color-presets", "aria-label": "기본 색상", children: zn.map((P) => /* @__PURE__ */ I("button", { type: "button", title: yt[P].label, "aria-label": `색 ${yt[P].label}`, onClick: () => C(P), className: "canvas-color-preset", style: { background: yt[P].bg, borderColor: yt[P].border, outline: t.color === P && !t.fillColor && !t.strokeColor ? `2px solid ${ot.blue}` : void 0, outlineOffset: 1 } }, P)) }),
        /* @__PURE__ */ I(xi, { value: z, onChange: X }),
        /* @__PURE__ */ R("label", { className: "canvas-color-hex", children: [
          /* @__PURE__ */ I("span", { children: "#" }),
          /* @__PURE__ */ I(
            "input",
            {
              "data-canvas-control": "color-hex",
              type: "text",
              inputMode: "text",
              "aria-label": "HEX 색상",
              value: b.replace(/^#/, ""),
              onChange: (P) => {
                const Z = P.currentTarget.value.replace(/[^0-9a-f]/gi, "").slice(0, 6);
                w(`#${Z}`.toUpperCase()), Z.length === 6 && X(`#${Z}`);
              },
              onBlur: () => w(Ge(z).toUpperCase()),
              onPointerDown: (P) => P.stopPropagation(),
              className: "canvas-color-hex-input"
            }
          )
        ] })
      ] })
    ] }),
    !l && _ !== "color" && !h && /* @__PURE__ */ R(Pt, { children: [
      _ === "text" && /* @__PURE__ */ I(Zs, { s: t, isDarkMode: a, editing: s, installedFontFamilies: m, patchSelected: f, applyFormat: y, applyList: p, applyCustomFontFamily: S }),
      (_ === "arrange" && t.type === "card" || _ === "arrow" && t.type === "arrow") && /* @__PURE__ */ R("div", { className: `flex flex-wrap items-center gap-2 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
        t.type === "card" && /* @__PURE__ */ R(Pt, { children: [
          /* @__PURE__ */ I("div", { className: `w-px h-6 ${a ? "bg-slate-700" : "bg-slate-200"}` }),
          /* @__PURE__ */ I("input", { type: "text", title: "카드 Type", "aria-label": "카드 Type", value: t.category ?? "", placeholder: "TYPE", onPointerDown: (P) => P.stopPropagation(), onChange: (P) => f({ category: P.target.value.toUpperCase() }), className: `h-7 w-24 rounded text-[11px] px-1.5 border uppercase ${a ? "bg-slate-950 border-slate-700 text-slate-200" : "bg-white border-slate-200 text-slate-700"}` })
        ] }),
        t.type === "arrow" && /* @__PURE__ */ R("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ R("div", { className: "flex items-center gap-1", children: [
            J("경로"),
            q("직선", (t.routing ?? "straight") === "straight", () => f({ routing: "straight", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직선"),
            q("직각", t.routing === "orthogonal", () => f({ routing: "orthogonal", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직각: 자동으로 장애물 회피"),
            q("곡선", (t.routing ?? "") === "curved", () => f({ routing: "curved", bend: t.bend || 60, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "곡선"),
            j && q("자동", !1, () => f({ routing: "orthogonal", orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직각 경로를 자동으로 다시 계산")
          ] }),
          /* @__PURE__ */ R("div", { className: "flex items-center gap-1", children: [
            J("선"),
            q("—", (t.strokeStyle ?? "solid") === "solid", () => f({ strokeStyle: "solid" }), "실선"),
            q("- -", t.strokeStyle === "dashed", () => f({ strokeStyle: "dashed" }), "파선"),
            q("···", t.strokeStyle === "dotted", () => f({ strokeStyle: "dotted" }), "점선")
          ] }),
          /* @__PURE__ */ R("div", { className: "flex items-center gap-1", children: [
            J("시작"),
            q(T === "none" ? "○" : T === "dot" ? "●" : "◀", T !== "none", () => f({ arrowStart: T === "none" ? "arrow" : T === "arrow" ? "dot" : "none" }), "시작점 표식", `시작점 표식: ${T === "none" ? "없음" : T === "dot" ? "점" : "화살표"}`)
          ] }),
          /* @__PURE__ */ R("div", { className: "flex items-center gap-1", children: [
            J("끝"),
            q(G === "none" ? "○" : G === "dot" ? "●" : "▶", G !== "none", () => f({ arrowEnd: G === "arrow" ? "dot" : G === "dot" ? "none" : "arrow" }), "끝점 표식", `끝점 표식: ${G === "none" ? "없음" : G === "dot" ? "점" : "화살표"}`)
          ] })
        ] })
      ] }),
      _ === "diagram" && /* @__PURE__ */ I("div", { className: `pt-1.5 border-t text-[11px] opacity-70 ${a ? "border-slate-700" : "border-slate-100"}`, children: "Mermaid 소스는 오른쪽 Diagram 편집기에서 수정할 수 있습니다." })
    ] }),
    (l || _ === "arrange") && /* @__PURE__ */ R("div", { className: "flex flex-wrap items-center gap-1 pointer-events-auto", children: [
      it(Ca, "맨 앞으로", () => n.reorderSelected("front"), !0),
      it(Ao, "앞으로", () => n.reorderSelected("forward"), !0),
      it(Ho, "뒤로", () => n.reorderSelected("backward"), !0),
      it(za, "맨 뒤로", () => n.reorderSelected("back"), !0)
    ] }),
    F && (l || _ === "color" || _ === "arrow") && /* @__PURE__ */ R("div", { className: `flex flex-wrap items-center gap-1 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
      J("굵기"),
      Js.map((P) => /* @__PURE__ */ I(ht.Fragment, { children: q(String(P), et === P, () => f({ strokeWidth: P }), `굵기 ${P}`) }, P))
    ] }),
    /* @__PURE__ */ R("div", { className: `canvas-selection-actions flex flex-wrap items-center gap-1 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
      J("선택", "canvas-selection-label"),
      /* @__PURE__ */ R("div", { className: "canvas-selection-action-buttons flex flex-wrap items-center gap-1 pointer-events-auto", children: [
        it(Oo, "그룹 (Ctrl+G)", n.group, l),
        it(Sa, "그룹 해제 (Ctrl+Shift+G)", n.ungroup, g),
        it($a, "복사 (Ctrl+C)", n.copySelected, !0),
        it(Ia, "붙여넣기 (Ctrl+V)", () => {
          n.pasteClipboard();
        }, !0),
        it(sr, "복제", n.duplicateSelected, !0),
        it(Wo, "잠금/잠금 해제 (⇧⌘L)", n.toggleLocked, !0),
        it(Xa, "왼쪽으로 15도 회전", () => n.rotateSelected(-ho), !0),
        it(Bo, "오른쪽으로 15도 회전", () => n.rotateSelected(ho), !0),
        it(Ya, "회전 초기화", () => n.rotateSelected(0), !0),
        it(_o, "삭제 (Delete)", n.deleteSelected, !0, !0)
      ] })
    ] })
  ] });
}
const ec = [2, 4, 6, 8], nc = ["small", "medium", "large"], xo = { small: "작게", medium: "보통", large: "크게" }, xn = 28, Dt = 36, rc = [
  { tool: "draw", label: "펜", Icon: Pa },
  { tool: "highlighter", label: "형광펜", Icon: Ea },
  { tool: "eraser", label: "지우개", Icon: Ta },
  { tool: "lasso", label: "올가미 선택", Icon: La }
], gi = "chois_canvas_strip_layout", mo = { orientation: "horizontal", position: null };
function oc() {
  try {
    const t = typeof window > "u" ? null : window.localStorage.getItem(gi);
    if (!t) return mo;
    const e = JSON.parse(t), n = e.orientation === "vertical" ? "vertical" : "horizontal", r = e.position && Number.isFinite(e.position.x) && Number.isFinite(e.position.y) ? { x: e.position.x, y: e.position.y } : null;
    return { orientation: n, position: r };
  } catch {
    return mo;
  }
}
function go(t) {
  try {
    typeof window < "u" && window.localStorage.setItem(gi, JSON.stringify(t));
  } catch {
  }
}
function tr(t, e, n) {
  return {
    x: Math.round(Math.min(Math.max(8, t.x), Math.max(8, n.width - e.width - 8))),
    y: Math.round(Math.min(Math.max(8, t.y), Math.max(8, n.height - e.height - 8)))
  };
}
function ic(t) {
  return t === "draw" || t === "highlighter" || t === "eraser" || t === "lasso";
}
function pr(t, e) {
  return { boxShadow: `0 0 0 2px ${e ? "#0f172a" : "#ffffff"}, 0 0 0 4px ${t}` };
}
function ac({
  tool: t,
  activeColor: e,
  customColor: n,
  onSelectCustomColor: r,
  drawStrokeWidth: o,
  drawInkStyle: i,
  objectSnapEnabled: a,
  onSelectInkStyle: s,
  onSelectObjectSnap: x,
  isDarkMode: m,
  onSelectColor: d,
  onSelectStrokeWidth: k,
  onSelectTool: f,
  eraserSettings: y,
  onSelectEraserSettings: p,
  holdToShape: S,
  onSelectHoldToShape: u
}) {
  const [c, l] = ut(null), [g, h] = ut(oc), v = lt(null), M = lt(null), $ = ic(t), b = g.orientation === "vertical", w = (E) => {
    h(E), go(E);
  }, z = () => {
    const E = v.current, P = (E == null ? void 0 : E.offsetParent) ?? (E == null ? void 0 : E.parentElement);
    return !E || !P ? null : { wrapper: E.getBoundingClientRect(), container: P.getBoundingClientRect() };
  };
  ee(() => {
    if (!$ || !g.position) return;
    const E = z();
    if (!E || E.container.width === 0) return;
    const P = tr(g.position, E.wrapper, E.container);
    (P.x !== g.position.x || P.y !== g.position.y) && w({ ...g, position: P });
  });
  const N = (E) => {
    const P = z();
    if (P) {
      E.preventDefault(), M.current = {
        pointerId: E.pointerId,
        startX: E.clientX,
        startY: E.clientY,
        originX: P.wrapper.left - P.container.left,
        originY: P.wrapper.top - P.container.top
      };
      try {
        E.currentTarget.setPointerCapture(E.pointerId);
      } catch {
      }
    }
  }, X = (E) => {
    const P = M.current;
    if (!P || P.pointerId !== E.pointerId) return;
    const Z = z();
    if (!Z) return;
    const Y = tr(
      { x: P.originX + E.clientX - P.startX, y: P.originY + E.clientY - P.startY },
      Z.wrapper,
      Z.container
    );
    h((B) => ({ ...B, position: Y }));
  }, C = (E) => {
    !M.current || M.current.pointerId !== E.pointerId || (M.current = null, h((P) => (go(P), P)));
  }, L = (E) => {
    const P = E.shiftKey ? 64 : 16, Z = { ArrowLeft: [-P, 0], ArrowRight: [P, 0], ArrowUp: [0, -P], ArrowDown: [0, P] }[E.key];
    if (E.key === "Home") {
      E.preventDefault(), w({ ...g, position: null });
      return;
    }
    if (!Z) return;
    const Y = z();
    if (!Y) return;
    E.preventDefault();
    const B = g.position ?? { x: Y.wrapper.left - Y.container.left, y: Y.wrapper.top - Y.container.top };
    w({ ...g, position: tr({ x: B.x + Z[0], y: B.y + Z[1] }, Y.wrapper, Y.container) });
  };
  if (!$) return null;
  const D = g.position ? g.position.x > (typeof window > "u" ? 0 : window.innerWidth / 2) : !0, F = t === "draw" || t === "highlighter", H = t === "eraser", et = n ?? yt[e].border, O = t === "highlighter", W = F ? c : null, _ = (E) => l((P) => P === E ? null : E), U = m ? "bg-slate-900/90 border-slate-700 text-slate-200 shadow-slate-950/40" : "bg-white/90 border-slate-200 text-slate-700 shadow-slate-300/40", j = m ? "hover:bg-slate-800 text-slate-300" : "hover:bg-slate-100 text-slate-700", T = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500", G = /* @__PURE__ */ I(
    "span",
    {
      "aria-hidden": "true",
      style: { width: b ? 24 : 1, height: b ? 1 : 24, flex: "none", alignSelf: "center", background: m ? "#334155" : "#e2e8f0" }
    }
  ), q = (E, P, Z = 0) => b ? { display: "grid", gridTemplateColumns: `repeat(${P}, auto)`, gap: E, padding: Z, justifyContent: "center", flex: "none" } : { display: "flex", alignItems: "center", gap: E, padding: Z, flex: "none" }, J = { background: "#2563eb", color: "#ffffff" }, it = (E, P, Z, Y) => /* @__PURE__ */ I(
    "button",
    {
      type: "button",
      "aria-label": E,
      "aria-pressed": P,
      title: Y,
      onClick: Z,
      className: `rounded-lg px-2 py-1 text-xs font-semibold ${T} ${j}`,
      style: { minHeight: Dt, whiteSpace: "nowrap", flex: "none", ...P ? J : {} },
      children: E
    },
    E
  ), Q = O ? "형광펜 설정" : H ? "지우개 설정" : t === "lasso" ? "올가미 선택" : "펜 설정";
  return /* @__PURE__ */ R(
    "div",
    {
      ref: v,
      "data-canvas-pen-palette": "true",
      "data-canvas-pen-current-color": et,
      "data-canvas-strip-orientation": g.orientation,
      "data-canvas-strip-moved": g.position ? "true" : void 0,
      className: `absolute z-40 pointer-events-auto${g.position ? "" : " top-4"}`,
      style: g.position ? { left: g.position.x, top: g.position.y, maxWidth: "calc(100% - 16px)", maxHeight: "calc(100% - 16px)", display: "flex", flexDirection: "column" } : b ? { right: 16, maxHeight: "calc(100% - 96px)", display: "flex", flexDirection: "column" } : { left: "50%", transform: "translateX(-50%)", maxWidth: "calc(100% - 32px)", maxHeight: "calc(100% - 96px)", display: "flex", flexDirection: "column" },
      onPointerDown: (E) => E.stopPropagation(),
      onClick: (E) => E.stopPropagation(),
      children: [
        /* @__PURE__ */ R(
          "div",
          {
            role: "toolbar",
            "aria-label": Q,
            "aria-orientation": g.orientation,
            className: `border shadow-xl backdrop-blur-md ${U}`,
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
              /* @__PURE__ */ I("div", { style: q(0, 2), children: /* @__PURE__ */ I(
                "button",
                {
                  type: "button",
                  "aria-label": "필기 막대 이동",
                  title: "끌어서 옮기기 · 두 번 누르면 원래 자리 · 방향키로도 이동",
                  "data-canvas-strip-grip": "true",
                  onPointerDown: N,
                  onPointerMove: X,
                  onPointerUp: C,
                  onPointerCancel: C,
                  onDoubleClick: () => w({ ...g, position: null }),
                  onKeyDown: L,
                  className: `rounded-lg flex items-center justify-center ${T} ${j}`,
                  style: { width: b ? Dt : 22, height: b ? 22 : Dt, flex: "none", cursor: "grab", touchAction: "none" },
                  children: /* @__PURE__ */ I(Na, { className: "w-4 h-4", "aria-hidden": "true", style: b ? { transform: "rotate(90deg)" } : void 0 })
                }
              ) }),
              f && /* @__PURE__ */ R(Pt, { children: [
                /* @__PURE__ */ I("div", { role: "radiogroup", "aria-label": "필기 도구", style: q(2, 2), children: rc.map(({ tool: E, label: P, Icon: Z }) => {
                  const Y = t === E;
                  return /* @__PURE__ */ I(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": Y,
                      "aria-label": P,
                      title: P,
                      "data-canvas-strip-tool": E,
                      onClick: () => f(E),
                      className: `rounded-lg flex items-center justify-center ${T} ${j}`,
                      style: { width: Dt, height: Dt, flex: "none", ...Y ? J : {} },
                      children: /* @__PURE__ */ I(Z, { className: "w-4 h-4", "aria-hidden": "true" })
                    },
                    E
                  );
                }) }),
                G
              ] }),
              F && /* @__PURE__ */ R(Pt, { children: [
                /* @__PURE__ */ R("div", { role: "radiogroup", "aria-label": "펜 색상 선택", style: q(6, 3, 4), children: [
                  zn.map((E) => {
                    const P = yt[E], Z = !n && e === E;
                    return /* @__PURE__ */ I(
                      "button",
                      {
                        type: "button",
                        role: "radio",
                        "aria-checked": Z,
                        title: `${P.label} 선택`,
                        "aria-label": P.label,
                        onClick: () => d(E),
                        "data-canvas-pen-color": E,
                        "data-selected": Z ? "true" : void 0,
                        className: `rounded-full ${T}`,
                        style: {
                          width: xn,
                          height: xn,
                          flex: "none",
                          backgroundColor: P.border,
                          border: `1px solid ${P.border}`,
                          ...Z ? pr(P.border, m) : {}
                        }
                      },
                      E
                    );
                  }),
                  r && /* @__PURE__ */ I(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": !!n,
                      "aria-expanded": W === "wheel",
                      title: "직접 색상 고르기",
                      "aria-label": "직접 색상",
                      "data-canvas-pen-custom-color": "true",
                      "data-selected": n ? "true" : void 0,
                      onClick: () => _("wheel"),
                      className: `relative rounded-full ${T}`,
                      style: {
                        width: xn,
                        height: xn,
                        flex: "none",
                        background: "conic-gradient(#ef4444, #f59e0b, #eab308, #22c55e, #06b6d4, #3b82f6, #8b5cf6, #ec4899, #ef4444)",
                        ...n ? pr(n, m) : {}
                      },
                      children: n && /* @__PURE__ */ I("span", { className: "absolute rounded-full border-2 border-white", style: { inset: 5, background: n } })
                    }
                  )
                ] }),
                G,
                /* @__PURE__ */ I("div", { role: "group", "aria-label": "두께", style: q(2, 2), children: ec.map((E) => {
                  const P = o === E;
                  return /* @__PURE__ */ I(
                    "button",
                    {
                      type: "button",
                      title: `두께 ${E}px`,
                      "aria-label": `두께 ${E}px`,
                      "aria-pressed": P,
                      onClick: () => k(E),
                      className: `rounded-lg flex items-center justify-center transition-colors ${T} ${P ? "bg-blue-600 text-white" : j}`,
                      style: { width: Dt, height: Dt },
                      children: /* @__PURE__ */ I(
                        "span",
                        {
                          className: "rounded-full bg-current",
                          style: { width: `${Math.max(3, E + 1)}px`, height: `${Math.max(3, E + 1)}px` }
                        }
                      )
                    },
                    E
                  );
                }) }),
                G,
                /* @__PURE__ */ I(
                  "button",
                  {
                    type: "button",
                    "aria-label": "펜 설정 더 보기",
                    "aria-expanded": W === "settings",
                    title: "보정 · 개체 정렬",
                    "data-canvas-pen-settings-toggle": "true",
                    onClick: () => _("settings"),
                    className: `rounded-lg flex items-center justify-center ${T} ${j}`,
                    style: { width: Dt, height: Dt, flex: "none", ...W === "settings" ? J : {} },
                    children: /* @__PURE__ */ I(Da, { className: "w-4 h-4", "aria-hidden": "true" })
                  }
                )
              ] }),
              H && y && p && /* @__PURE__ */ R(Pt, { children: [
                /* @__PURE__ */ I("div", { role: "radiogroup", "aria-label": "지우개 크기", style: q(2, 1), children: nc.map((E) => {
                  const P = y.size === E, Z = Math.round(Sr[E] * 0.8);
                  return /* @__PURE__ */ I(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": P,
                      "aria-label": `지우개 ${xo[E]}`,
                      title: `지우개 ${xo[E]}`,
                      onClick: () => p({ size: E }),
                      className: `rounded-lg flex items-center justify-center ${T} ${j}`,
                      style: { width: Dt, height: Dt, flex: "none", ...P ? J : {} },
                      children: /* @__PURE__ */ I("span", { "aria-hidden": "true", style: { width: Z, height: Z, borderRadius: 999, border: "1.5px solid currentColor" } })
                    },
                    E
                  );
                }) }),
                G,
                it(
                  "손글씨만",
                  y.inkOnly,
                  () => p({ inkOnly: !y.inkOnly }),
                  "켜면 메모지·도형·이미지는 지우지 않고 손글씨만 지웁니다"
                ),
                it(
                  "획 전체",
                  y.wholeStroke,
                  () => p({ wholeStroke: !y.wholeStroke }),
                  "켜면 닿은 획을 통째로 지웁니다. 끄면 닿은 부분만 지웁니다"
                )
              ] }),
              t === "lasso" && /* @__PURE__ */ I("span", { className: "text-xs font-semibold", style: { whiteSpace: "nowrap", padding: b ? "2px 0" : "0 6px", flex: "none" }, children: "감싸서 선택" }),
              G,
              /* @__PURE__ */ I(
                "button",
                {
                  type: "button",
                  "aria-label": b ? "가로로 놓기" : "세로로 놓기",
                  title: b ? "필기 막대를 가로로" : "필기 막대를 세로로",
                  "data-canvas-strip-orientation-toggle": "true",
                  onClick: () => {
                    l(null), w({ ...g, orientation: b ? "horizontal" : "vertical" });
                  },
                  className: `rounded-lg flex items-center justify-center ${T} ${j}`,
                  style: { width: Dt, height: Dt, flex: "none" },
                  children: /* @__PURE__ */ I(Bo, { className: "w-4 h-4", "aria-hidden": "true" })
                }
              )
            ]
          }
        ),
        W && /* @__PURE__ */ R(
          "div",
          {
            "data-canvas-pen-color-wheel": W === "wheel" ? "true" : void 0,
            "data-canvas-pen-settings": W === "settings" ? "true" : void 0,
            className: `border shadow-xl backdrop-blur-md ${U}`,
            style: {
              position: "absolute",
              // Below a horizontal strip; beside a vertical one, on the side with room.
              ...b ? D ? { top: 0, right: "calc(100% + 8px)" } : { top: 0, left: "calc(100% + 8px)" } : { top: "calc(100% + 8px)", left: "50%", transform: "translateX(-50%)" },
              padding: 10,
              borderRadius: 16,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8
            },
            children: [
              W === "wheel" && r && /* @__PURE__ */ I(xi, { value: et, onChange: r }),
              W === "settings" && /* @__PURE__ */ R(Pt, { children: [
                /* @__PURE__ */ R("div", { role: "group", "aria-label": "새 획 보정", style: { display: "flex", gap: 2 }, children: [
                  it("보정 끔", i === "raw", () => s("raw"), "새로 그리는 획에 적용 · Apple Pencil 필압 반영"),
                  it("보정 켬", i === "smoothed", () => s("smoothed"), "새로 그리는 획에 적용")
                ] }),
                u && /* @__PURE__ */ R(
                  "button",
                  {
                    type: "button",
                    "aria-label": "멈추면 도형",
                    "aria-pressed": !!S,
                    title: "그리고 펜을 잠깐 멈추면 직선·원·사각형·삼각형으로 바꿉니다",
                    className: `rounded-lg px-2 py-1 text-xs font-semibold ${T} ${j}`,
                    style: { minHeight: Dt, whiteSpace: "nowrap" },
                    onClick: () => u(!S),
                    children: [
                      "멈추면 도형 ",
                      S ? "켬" : "끔"
                    ]
                  }
                ),
                /* @__PURE__ */ R(
                  "button",
                  {
                    type: "button",
                    "aria-label": "개체 정렬",
                    "aria-pressed": a,
                    title: "개체 이동 시 주변 개체에 자동 정렬",
                    className: `rounded-lg px-2 py-1 text-xs font-semibold ${T} ${j}`,
                    style: { minHeight: Dt, whiteSpace: "nowrap" },
                    onClick: () => x(!a),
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
const vo = 12, we = 8;
function sc(t, e, n) {
  const r = (t.minX + t.maxX) / 2, o = t.minY - vo - n.height, i = o >= we ? "above" : "below", a = i === "above" ? o : t.maxY + vo, s = Math.max(we, e.width - n.width - we), x = Math.max(we, e.height - n.height - we);
  return {
    placement: i,
    left: Math.min(Math.max(we, r - n.width / 2), s),
    top: Math.min(Math.max(we, a), x)
  };
}
const cc = [2, 4, 6, 8], lc = {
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
function uc(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function yo(t) {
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
      return uc(t);
  }
}
function dc({
  selection: t,
  selectionActions: e,
  camera: n,
  canvasSize: r,
  isDarkMode: o,
  setActiveColor: i,
  patchSelected: a,
  onOpenInspector: s,
  onConvertInk: x,
  convertingInk: m
}) {
  const d = lt(null), [k, f] = ut({ width: 320, height: 44 });
  ee(() => {
    const T = d.current;
    if (!T) return;
    const G = () => {
      const J = T.getBoundingClientRect(), it = Math.max(1, Math.ceil(J.width)), Q = Math.max(1, Math.ceil(J.height));
      f((E) => E.width === it && E.height === Q ? E : { width: it, height: Q });
    };
    if (G(), typeof ResizeObserver > "u") return;
    const q = new ResizeObserver(G);
    return q.observe(T), () => q.disconnect();
  }, [t]);
  const y = t.every((T) => !!T.locked), p = t.every((T) => T.type === "draw"), S = t.length === 1 ? t[0] : null, u = t.length > 1, c = S !== null && lc[S.type] === !0, l = t.every(yo), g = t.reduce(
    (T, G) => {
      const q = wt(G);
      return {
        minX: Math.min(T.minX, q.minX),
        minY: Math.min(T.minY, q.minY),
        maxX: Math.max(T.maxX, q.maxX),
        maxY: Math.max(T.maxY, q.maxY)
      };
    },
    wt(t[0])
  ), h = {
    minX: (g.minX - n.x) * n.z,
    minY: (g.minY - n.y) * n.z,
    maxX: (g.maxX - n.x) * n.z,
    maxY: (g.maxY - n.y) * n.z
  }, v = sc(h, r, k), [M, $] = ut(!1);
  ee(() => {
    $(!1);
  }, [t]);
  const b = o ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100", w = (T, G, q, J = {}) => /* @__PURE__ */ I(
    "button",
    {
      type: "button",
      title: T,
      "aria-label": T,
      disabled: J.disabled,
      onClick: G,
      className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${J.active ? "bg-blue-600 text-white" : b}`,
      children: /* @__PURE__ */ I(q, { className: "w-4 h-4" })
    },
    T
  ), z = (T, G, q, J = !1, it = !1) => /* @__PURE__ */ I(
    "button",
    {
      type: "button",
      title: G,
      "aria-label": G,
      disabled: it,
      onClick: q,
      className: `h-10 min-w-10 px-2 rounded-lg text-[11px] font-bold transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${J ? "bg-blue-600 text-white" : b}`,
      children: T
    },
    `${G}-${T}`
  ), N = (T) => {
    i(T), a(p ? { color: T, strokeColor: void 0 } : { color: T, fillColor: void 0 }), $(!1);
  }, X = new Set(t.map((T) => (p ? T.strokeColor : T.fillColor) ? null : T.color ?? null)), C = X.size === 1 ? [...X][0] : null, L = p ? Qe(t[0]) : Fe(t[0]), D = S ? At(S) : 14, F = (S == null ? void 0 : S.type) === "arrow" ? S : null, H = F ? F.arrowStart ?? "none" : "none", et = F ? F.arrowEnd ?? "arrow" : "arrow", O = (F == null ? void 0 : F.routing) ?? "straight", W = new Set(t.filter(yo).map((T) => T.strokeWidth)), _ = W.size === 1 ? [...W][0] : void 0, U = /* @__PURE__ */ R("div", { className: "relative", children: [
    /* @__PURE__ */ I(
      "button",
      {
        type: "button",
        title: "색상",
        "aria-label": "색상",
        disabled: y,
        onClick: () => $((T) => !T),
        className: `w-10 h-10 rounded-lg flex items-center justify-center disabled:opacity-30 ${b}`,
        children: /* @__PURE__ */ I(
          "span",
          {
            "aria-hidden": "true",
            className: "block w-5 h-5 rounded-full border",
            style: {
              background: L,
              borderColor: o ? ot.slate600 : ot.slate300
            }
          }
        )
      }
    ),
    M && !y && /* @__PURE__ */ I(
      "div",
      {
        "data-canvas-color-popover": !0,
        className: `absolute left-0 z-50 p-2 rounded-xl border shadow-xl ${o ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`,
        style: { top: v.placement === "above" ? "100%" : void 0, bottom: v.placement === "below" ? "100%" : void 0 },
        children: /* @__PURE__ */ I("div", { className: "canvas-color-presets", "aria-label": "기본 색상", style: { width: 180 }, children: zn.map((T) => {
          const G = C === T;
          return /* @__PURE__ */ I(
            "button",
            {
              type: "button",
              title: yt[T].label,
              "aria-label": `색 ${yt[T].label}`,
              "aria-pressed": G,
              onClick: () => N(T),
              className: "canvas-color-preset",
              style: {
                background: yt[T].bg,
                borderColor: yt[T].border,
                ...G ? pr(yt[T].border, o) : {}
              }
            },
            T
          );
        }) })
      }
    )
  ] }), j = l && /* @__PURE__ */ I(Pt, { children: cc.map((T) => z(
    String(T),
    `굵기 ${T}`,
    () => a({ strokeWidth: T }),
    _ === T,
    y
  )) });
  return /* @__PURE__ */ I(
    "div",
    {
      ref: d,
      "data-canvas-floating-bar": !0,
      role: "toolbar",
      "aria-label": "선택 개체 도구",
      className: `absolute z-40 pointer-events-auto flex items-center gap-1 px-1 rounded-xl border shadow-xl backdrop-blur-sm ${o ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-200 text-slate-700"}`,
      style: { left: v.left, top: v.top },
      onPointerDown: (T) => {
        T.stopPropagation();
        const G = T.target instanceof Element ? T.target : null;
        G != null && G.closest("input, select, textarea") || T.preventDefault();
      },
      onClick: (T) => T.stopPropagation(),
      children: y ? /* @__PURE__ */ R(Pt, { children: [
        w("잠금 해제", e.toggleLocked, Ar),
        U,
        w("복제", () => {
        }, sr, { disabled: !0 }),
        w("자세한 설정", () => {
        }, Hr, { disabled: !0 })
      ] }) : /* @__PURE__ */ R(Pt, { children: [
        U,
        c && /* @__PURE__ */ R(Pt, { children: [
          z("−", "글씨 작게", () => a({ fontSize: Math.max(8, D - 2) })),
          /* @__PURE__ */ I("span", { className: "w-8 text-center text-xs font-semibold tabular-nums", children: D }),
          z("＋", "글씨 크게", () => a({ fontSize: Math.min(96, D + 2) })),
          [
            ["left", Lo, "왼쪽 정렬"],
            ["center", Do, "가운데 정렬"],
            ["right", Fo, "오른쪽 정렬"]
          ].map(([T, G, q]) => /* @__PURE__ */ I(
            "button",
            {
              type: "button",
              title: q,
              "aria-label": q,
              onClick: () => a({ textAlign: T }),
              className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${_t(S) === T ? "bg-blue-600 text-white" : b}`,
              children: /* @__PURE__ */ I(G, { className: "w-4 h-4" })
            },
            T
          ))
        ] }),
        F && /* @__PURE__ */ R(Pt, { children: [
          z("직선", "직선", () => a({ routing: "straight", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), O === "straight"),
          z("곡선", "곡선", () => a({ routing: "curved", bend: F.bend || 60, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), O === "curved"),
          z("꺾임", "꺾임", () => a({ routing: "orthogonal", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), O === "orthogonal"),
          z(
            H === "none" ? "○" : H === "dot" ? "●" : "◀",
            "시작점 표식",
            () => a({ arrowStart: H === "none" ? "arrow" : H === "arrow" ? "dot" : "none" }),
            H !== "none"
          ),
          z(
            et === "none" ? "○" : et === "dot" ? "●" : "▶",
            "끝점 표식",
            () => a({ arrowEnd: et === "arrow" ? "dot" : et === "dot" ? "none" : "arrow" }),
            et !== "none"
          )
        ] }),
        j,
        x && t.length > 0 && t.every((T) => T.type === "draw") && w(m ? "글자로 변환 중…" : "글자로 변환", x, Fa, { disabled: m }),
        w(y ? "잠금 해제" : "잠금", e.toggleLocked, y ? Ar : Wo),
        w("복제", e.duplicateSelected, sr),
        w("앞으로", () => e.reorderSelected("forward"), Ao),
        w("뒤로", () => e.reorderSelected("backward"), Ho),
        u && w("그룹", e.group, Oo),
        /* @__PURE__ */ I(
          "button",
          {
            type: "button",
            title: "삭제",
            "aria-label": "삭제",
            "data-canvas-floating-delete": "true",
            onClick: e.deleteSelected,
            className: "w-10 h-10 rounded-lg flex items-center justify-center transition-colors text-rose-500 hover:bg-rose-500/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600",
            children: /* @__PURE__ */ I(_o, { className: "w-4 h-4" })
          }
        ),
        w("자세한 설정", s, Hr)
      ] })
    }
  );
}
function hc({ isDarkMode: t, onExit: e }) {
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
        /* @__PURE__ */ I(Oa, { "aria-hidden": "true", className: "h-4 w-4" }),
        /* @__PURE__ */ I("span", { children: "펜 모드 종료" })
      ]
    }
  );
}
function er(t) {
  const e = t.closest("[data-canvas-board-id]");
  return (e == null ? void 0 : e.getAttribute("data-canvas-pen-mode")) === "true" || ["draw", "highlighter", "eraser"].includes((e == null ? void 0 : e.getAttribute("data-canvas-active-tool")) ?? "");
}
function fc({ category: t, onCommit: e }) {
  const [n, r] = ut(!1), o = lt(null);
  return It(() => {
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
        i.pointerType === "pen" || er(i.currentTarget) || i.stopPropagation();
      },
      onDoubleClick: (i) => i.stopPropagation(),
      onClick: (i) => {
        n || er(i.currentTarget) || r(!0);
      },
      onBlur: (i) => {
        if (!n) return;
        const a = (i.currentTarget.textContent || "").replace(/^\[\s*|\s*\]$/g, "").trim();
        e(a.toUpperCase() || "ENTITY"), r(!1);
      },
      onKeyDown: (i) => {
        !n && (i.key === "Enter" || i.key === " ") ? (i.preventDefault(), i.stopPropagation(), er(i.currentTarget) || r(!0)) : n && i.key === "Enter" && (i.preventDefault(), i.stopPropagation(), i.currentTarget.blur());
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
function pc({
  camera: t,
  editingId: e,
  isDarkMode: n,
  editorRef: r,
  commitEditorHtml: o,
  onEditorKeyDown: i,
  setShapes: a,
  onDirty: s,
  renderDiagram: x
}) {
  const m = "canvas-rich-text w-full h-full outline-none whitespace-pre-wrap break-words overflow-hidden", d = (f, y) => /* @__PURE__ */ I(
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
      className: `${m} ${f}`,
      style: y
    },
    "canvas-editor"
  );
  return { renderEditor: d, renderShapeBody: (f) => {
    const y = yt[f.color ?? "blue"], p = e === f.id, S = In(f);
    if (f.type === "frame") {
      const M = f.strokeWidth ?? 2;
      return /* @__PURE__ */ I(
        "div",
        {
          "data-canvas-stroke-width": M,
          className: "w-full h-full rounded",
          style: { border: `${M / t.z}px solid ${n ? ot.slate600 : ot.slate400}` },
          children: /* @__PURE__ */ I(
            "div",
            {
              "data-canvas-frame-label": f.id,
              className: "absolute font-semibold",
              style: {
                top: -22 / t.z,
                left: 0,
                fontSize: 13 / t.z,
                color: n ? ot.slate400 : ot.muted
              },
              children: p ? d("", { fontSize: 13 / t.z }) : We(f) || "프레임"
            }
          )
        }
      );
    }
    if (f.type === "note") {
      const M = pi(f);
      return /* @__PURE__ */ I(
        "div",
        {
          className: "w-full h-full flex items-center p-3",
          style: {
            background: Fe(f),
            color: y.text,
            borderRadius: 2,
            boxShadow: `0 ${3 / t.z}px ${10 / t.z}px rgba(15,23,42,0.18)`
          },
          children: p ? d("font-medium", { color: pe(f), fontSize: M, fontFamily: Ft(f), textAlign: _t(f) }) : S ? /* @__PURE__ */ I("div", { "data-canvas-text-view": !0, className: "canvas-rich-text w-full font-medium whitespace-pre-wrap break-words overflow-hidden", style: { maxHeight: "100%", color: pe(f), fontSize: M, fontFamily: Ft(f), textAlign: _t(f) }, dangerouslySetInnerHTML: { __html: S } }, "canvas-view") : /* @__PURE__ */ I("div", { "data-canvas-text-view": !0, className: "canvas-rich-text w-full font-medium whitespace-pre-wrap break-words overflow-hidden", style: { color: pe(f), fontSize: M, fontFamily: Ft(f), textAlign: _t(f) }, children: /* @__PURE__ */ I("span", { className: "opacity-40", children: "메모 입력..." }) }, "canvas-view")
        }
      );
    }
    if (f.type === "card") {
      const M = f.cardStyle === "glass";
      return $r(f) && x && !p ? /* @__PURE__ */ I("div", { className: "w-full h-full overflow-hidden rounded-2xl", "data-canvas-diagram": !0, children: x(f) }) : /* @__PURE__ */ R(
        "div",
        {
          className: "w-full h-full flex flex-col p-4 rounded-2xl text-white overflow-hidden",
          style: {
            background: M ? ot.glassFill : f.fillColor ?? ot.slateCard,
            backdropFilter: M ? "blur(12px)" : void 0,
            WebkitBackdropFilter: M ? "blur(12px)" : void 0,
            border: `1px solid ${M ? ot.glassBorder : ot.darkBorder}`,
            boxShadow: M ? ot.glassShadow : ot.cardShadow
          },
          children: [
            /* @__PURE__ */ I(
              fc,
              {
                category: f.category,
                onCommit: ($) => {
                  a((b) => b.map((w) => w.id === f.id ? { ...w, category: $ } : w)), s();
                }
              }
            ),
            p ? d("flex-1 font-medium", { color: f.textColor ?? ot.white, fontSize: At(f), fontFamily: Ft(f), textAlign: _t(f) }) : /* @__PURE__ */ I("div", { "data-canvas-text-view": !0, className: "canvas-rich-text flex-1 font-medium break-words overflow-hidden", style: { color: f.textColor ?? ot.white, fontSize: At(f), fontFamily: Ft(f), textAlign: _t(f) }, dangerouslySetInnerHTML: { __html: S } }, "canvas-view"),
            /* @__PURE__ */ R("div", { className: "text-[11px] text-slate-300 border-t border-white/10 pt-2 mt-1", children: [
              "• Type: ",
              f.category || "Entity"
            ] })
          ]
        }
      );
    }
    if (f.type === "text") {
      const M = n ? "text-slate-100" : "text-slate-900", $ = {
        className: `canvas-rich-text w-full h-full font-medium whitespace-pre-wrap break-words ${M}`,
        style: { color: f.textColor, fontSize: At(f), fontFamily: Ft(f), textAlign: _t(f) }
      };
      return p ? d(`font-medium ${M}`, $.style) : S ? /* @__PURE__ */ I(
        "div",
        {
          "data-canvas-text-view": !0,
          ...$,
          dangerouslySetInnerHTML: { __html: S }
        },
        "canvas-view"
      ) : /* @__PURE__ */ I("div", { "data-canvas-text-view": !0, ...$, children: /* @__PURE__ */ I("span", { className: "opacity-40", children: "텍스트 입력..." }) }, "canvas-view");
    }
    if (f.type === "image") {
      const M = hr(f.src);
      return M ? /* @__PURE__ */ I(
        "img",
        {
          src: M,
          alt: f.fileName || "캔버스 이미지",
          className: "w-full h-full object-contain pointer-events-none rounded-lg",
          draggable: !1
        }
      ) : null;
    }
    const u = Fe(f), c = ti(f), l = pe(f);
    if (f.type === "triangle" || f.type === "diamond" || f.type === "hexagon" || f.type === "star") {
      const M = f.strokeWidth ?? 2;
      return /* @__PURE__ */ R("div", { className: "relative w-full h-full", children: [
        /* @__PURE__ */ I("svg", { className: "absolute inset-0 w-full h-full pointer-events-none", viewBox: `0 0 ${f.w} ${f.h}`, preserveAspectRatio: "none", children: /* @__PURE__ */ I("polygon", { "data-canvas-stroke-width": M, points: ei(f.type, f.w, f.h), fill: u, stroke: c, strokeWidth: M / t.z, strokeLinejoin: "round" }) }),
        /* @__PURE__ */ I("div", { className: "absolute inset-0 flex items-center justify-center p-3", style: { color: l }, children: p ? d("font-medium", { color: l, fontSize: At(f), fontFamily: Ft(f), textAlign: _t(f) }) : /* @__PURE__ */ I("div", { "data-canvas-text-view": !0, className: "canvas-rich-text font-medium whitespace-pre-wrap break-words overflow-hidden", style: { fontSize: At(f), fontFamily: Ft(f), textAlign: _t(f) }, dangerouslySetInnerHTML: { __html: S } }, "canvas-view") })
      ] });
    }
    const h = hr(f.src), v = f.type === "rect" || f.type === "ellipse" ? f.strokeWidth ?? 2 : 2;
    return /* @__PURE__ */ I(
      "div",
      {
        "data-canvas-stroke-width": v,
        className: `w-full h-full flex items-center justify-center p-3 ${f.type === "ellipse" ? "rounded-full" : "rounded-xl"}`,
        style: { background: u, border: `${v / t.z}px solid ${c}`, color: l },
        children: p ? d("font-medium", { color: l, fontSize: At(f), fontFamily: Ft(f), textAlign: _t(f) }) : /* @__PURE__ */ R("div", { "data-canvas-text-view": !0, className: "canvas-rich-text font-medium whitespace-pre-wrap break-words overflow-hidden", style: { fontSize: At(f), fontFamily: Ft(f), textAlign: _t(f) }, children: [
          /* @__PURE__ */ I("div", { dangerouslySetInnerHTML: { __html: S } }),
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
function xc({
  containerRef: t,
  shapesRef: e,
  shapes: n,
  camera: r,
  selected: o,
  editingId: i,
  boardIdentity: a
}) {
  const [s, x] = ut({ width: 0, height: 0 });
  It(() => {
    const p = t.current;
    if (!p) return;
    let S = -1, u = -1;
    const c = (g = p.clientWidth, h = p.clientHeight) => {
      g === S && h === u || (S = g, u = h, x({ width: g, height: h }));
    };
    if (c(), typeof ResizeObserver < "u") {
      const g = new ResizeObserver((h) => {
        var M;
        const v = (M = h[0]) == null ? void 0 : M.contentRect;
        c((v == null ? void 0 : v.width) ?? p.clientWidth, (v == null ? void 0 : v.height) ?? p.clientHeight);
      });
      return g.observe(p), () => g.disconnect();
    }
    const l = () => c();
    return window.addEventListener("resize", l), () => window.removeEventListener("resize", l);
  }, [a, t]);
  const m = ne(() => new Map(n.map((p) => [p.id, p])), [n]), d = n, k = ne(() => {
    if (!t.current || s.width <= 0 || s.height <= 0) return null;
    const p = 200 / r.z;
    return {
      minX: r.x - p,
      minY: r.y - p,
      maxX: r.x + s.width / r.z + p,
      maxY: r.y + s.height / r.z + p
    };
  }, [r, t, s]), f = $t((p) => {
    if (!k) return !1;
    if (p.id === i || o.has(p.id)) return !0;
    if (p.type === "arrow") {
      const u = Vt(p, m, e.current), l = (u.routing === "orthogonal" ? u.pathPoints : null) ?? [u.start, u.end], g = Math.min(...l.map(($) => $.x)), h = Math.max(...l.map(($) => $.x)), v = Math.min(...l.map(($) => $.y)), M = Math.max(...l.map(($) => $.y));
      return h >= k.minX && g <= k.maxX && M >= k.minY && v <= k.maxY;
    }
    const S = wt(p);
    return S.maxX >= k.minX && S.minX <= k.maxX && S.maxY >= k.minY && S.minY <= k.maxY;
  }, [i, o, m, e, k]), y = ne(
    () => d.filter(f),
    [f, d]
  );
  return { shapeById: m, visiblePaintOrder: y };
}
function mc({
  editorRef: t,
  editingId: e,
  setShapes: n,
  setAnnouncement: r,
  onDirty: o,
  patchSelected: i
}) {
  const a = $t(() => {
    const y = t.current;
    if (!y || !e) return;
    let p;
    try {
      p = Cn(y.innerHTML);
    } catch {
      r("입력 내용이 너무 깊거나 깁니다. 일부 내용을 줄인 뒤 다시 시도해 주세요.");
      return;
    }
    const S = y.scrollHeight;
    n((u) => u.map((c) => {
      if (c.id !== e) return c;
      const l = $r(c) ? { ...c, text: We({ ...c, html: p, text: void 0 }), html: void 0 } : { ...c, html: p, text: void 0 };
      if (c.type === "text")
        return c.manualSize ? l : { ...l, ..._s(y, c) };
      if (c.type === "arrow") return l;
      const g = c.type === "note" ? 32 : c.type === "card" ? 96 : (
        // category header + type footer
        (c.type === "frame", 24)
      );
      if (c.type === "note" && pi(l) > fi) return l;
      const h = Math.max(c.h, S + g);
      return { ...l, h };
    })), o();
  }, [e, o]), s = (y) => {
    var p;
    (p = t.current) == null || p.focus(), document.execCommand("styleWithCSS", !1, "false"), document.execCommand(y), a();
  }, x = () => {
    var u;
    const y = (u = window.getSelection()) == null ? void 0 : u.anchorNode, p = y instanceof Element ? y : y == null ? void 0 : y.parentElement, S = p == null ? void 0 : p.closest("ul, ol");
    return S instanceof HTMLElement ? S : null;
  }, m = (y, p, S) => {
    const u = document.createElement(p);
    for (; y.firstChild; ) u.append(y.firstChild);
    return y.replaceWith(u), u;
  }, d = (y) => {
    const p = t.current;
    if (!p) return;
    p.focus();
    const S = x();
    if (y === "number")
      if ((S == null ? void 0 : S.tagName) === "OL")
        S.removeAttribute("data-list-style");
      else if ((S == null ? void 0 : S.tagName) === "UL")
        m(S, "ol");
      else {
        document.execCommand("insertOrderedList");
        const u = x();
        u == null || u.removeAttribute("data-list-style");
      }
    else if ((S == null ? void 0 : S.tagName) === "UL") {
      const u = S.dataset.listStyle;
      y === u ? document.execCommand("insertUnorderedList") : S.dataset.listStyle = y;
    } else {
      (S == null ? void 0 : S.tagName) === "OL" && document.execCommand("insertOrderedList"), document.execCommand("insertUnorderedList");
      const u = x();
      u && (u.dataset.listStyle = y);
    }
    a();
  };
  return { commitEditorHtml: a, applyFormat: s, applyList: d, onEditorKeyDown: (y) => {
    if (y.key === "Tab") {
      y.preventDefault(), document.execCommand(y.shiftKey ? "outdent" : "indent"), a();
      return;
    }
    if (y.key === " ") {
      const p = window.getSelection();
      if (p && p.isCollapsed && p.anchorNode) {
        const S = p.anchorNode, u = S.textContent || "", c = p.anchorOffset, l = u.slice(0, c).trim();
        if (!x()) {
          if (l === "-" || l === "–") {
            y.preventDefault(), S.textContent = u.slice(c), d("dash");
            return;
          }
          if (l === "*") {
            y.preventDefault(), S.textContent = u.slice(c), d("bullet");
            return;
          }
          if (l === "1.") {
            y.preventDefault(), S.textContent = u.slice(c), d("number");
            return;
          }
        }
      }
    }
  }, applyCustomFontFamily: (y) => {
    const p = di(y);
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
const wo = "chois_canvas_ink_style", bo = "chois_canvas_object_snap", ko = "chois_canvas_show_grid", Mo = "chois_canvas_show_minimap", vi = "chois_canvas_eraser", So = "chois_canvas_hold_to_shape";
function gc() {
  try {
    const t = Te(vi);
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
function Te(t) {
  try {
    return typeof window > "u" ? null : window.localStorage.getItem(t);
  } catch {
    return null;
  }
}
function Pe(t, e) {
  try {
    typeof window < "u" && window.localStorage.setItem(t, e);
  } catch {
  }
}
function vc(t) {
  const [e, n] = ut(() => Te(wo) === "smoothed" ? "smoothed" : "raw"), [r, o] = ut(() => Te(bo) !== "false"), [i, a] = ut(() => Te(ko) !== "false"), [s, x] = ut(() => Te(Mo) !== "false"), m = t.drawInkStyle ?? e, d = t.objectSnapEnabled ?? r, k = t.showGrid ?? i, f = t.showMinimap ?? s;
  It(() => Pe(wo, m), [m]), It(() => Pe(bo, String(d)), [d]), It(() => Pe(ko, String(k)), [k]), It(() => Pe(Mo, String(f)), [f]);
  const [y, p] = ut(() => Te(So) !== "false");
  It(() => Pe(So, String(y)), [y]);
  const [S, u] = ut(gc);
  return It(() => Pe(vi, JSON.stringify(S)), [S]), {
    drawInkStyle: m,
    objectSnapEnabled: d,
    showGrid: k,
    minimapEnabled: f,
    eraserSettings: S,
    holdToShape: y,
    selectInkStyle: (M) => {
      var $;
      t.drawInkStyle === void 0 && n(M), ($ = t.onDrawInkStyleChange) == null || $.call(t, M);
    },
    selectObjectSnap: (M) => {
      var $;
      t.objectSnapEnabled === void 0 && o(M), ($ = t.onObjectSnapEnabledChange) == null || $.call(t, M);
    },
    selectShowGrid: (M) => {
      var $;
      t.showGrid === void 0 && a(M), ($ = t.onShowGridChange) == null || $.call(t, M);
    },
    selectMinimap: (M) => {
      var $;
      t.showMinimap === void 0 && x(M), ($ = t.onShowMinimapChange) == null || $.call(t, M);
    },
    selectEraserSettings: (M) => u(($) => ({ ...$, ...M })),
    selectHoldToShape: p
  };
}
const yi = "chois_canvas_pen_memory", yc = [2, 4, 6, 8], wc = /^#[0-9a-f]{6}$/i, nr = {
  pen: { color: "ink", strokeWidth: 4 },
  highlighter: { color: "yellow", strokeWidth: 4 }
};
function $o(t, e) {
  if (typeof t != "object" || t === null) return e;
  const n = t, r = typeof n.color == "string" && zn.includes(n.color) ? n.color : e.color, o = yc.includes(n.strokeWidth) ? n.strokeWidth : e.strokeWidth, i = typeof n.customColor == "string" && wc.test(n.customColor) ? n.customColor : void 0;
  return i ? { color: r, customColor: i, strokeWidth: o } : { color: r, strokeWidth: o };
}
function bc(t) {
  const e = t ? {
    pen: { ...nr.pen, strokeWidth: t },
    highlighter: { ...nr.highlighter, strokeWidth: t }
  } : nr;
  try {
    if (typeof window > "u") return e;
    const n = window.localStorage.getItem(yi);
    if (!n) return e;
    const r = JSON.parse(n);
    return { pen: $o(r.pen, e.pen), highlighter: $o(r.highlighter, e.highlighter) };
  } catch {
    return e;
  }
}
function kc(t) {
  try {
    typeof window < "u" && window.localStorage.setItem(yi, JSON.stringify(t));
  } catch {
  }
}
function Mc({
  boardIdentity: t,
  tool: e,
  activeColor: n,
  defaultActiveColor: r,
  onActiveColorChange: o,
  controlledShapes: i,
  onShapesChange: a,
  onDirty: s,
  defaultDrawStrokeWidth: x
}) {
  const m = lt(null), d = lt(null), [k, f] = ut([]), y = i !== void 0 && a !== void 0, p = lt(/* @__PURE__ */ new WeakMap()), S = ne(() => {
    const K = p.current;
    return (y ? i ?? [] : k).map((rt) => {
      let st = K.get(rt);
      return st === void 0 && (st = Ze(rt), K.set(rt, st)), st;
    }).filter((rt) => rt !== null);
  }, [y, i, k]), u = lt(a);
  u.current = a;
  const c = $t((K) => {
    const rt = u.current;
    if (!rt) {
      f(K);
      return;
    }
    rt(typeof K == "function" ? K : () => K);
  }, []), [l, g] = ut({ x: -400, y: -300, z: 1 }), [h, v] = ut(/* @__PURE__ */ new Set()), [M, $] = ut(null), [b, w] = ut({ kind: "none" }), [z, N] = ut(!1), [X, C] = ut([]), [L, D] = ut(""), [F, H] = ut(!1), [et, O] = ut(null), [W, _] = ut(!1), [U, j] = ut(n ?? r ?? "blue"), T = n ?? U, G = lt(o);
  G.current = o;
  const q = $t((K) => {
    j((rt) => {
      var dt;
      const st = typeof K == "function" ? K(rt) : K;
      return (dt = G.current) == null || dt.call(G, st), st;
    });
  }, []), [J, it] = ut(vn), Q = lt(T);
  Q.current = T;
  const E = lt([]), P = lt([]), Z = lt(null), Y = lt(/* @__PURE__ */ new Map()), B = lt(null), tt = lt(null), ft = lt([]), bt = lt(/* @__PURE__ */ new Set()), gt = lt(S), at = lt(l), mt = lt(e), nt = lt(h), Ot = lt(M), ge = lt(!1);
  gt.current = S, at.current = l, mt.current = e, nt.current = h, Ot.current = M;
  const Ce = $t((K) => {
    var rt;
    ge.current = K, K && typeof window < "u" && ((rt = window.getSelection()) == null || rt.removeAllRanges()), _(K);
  }, []), [xt] = ut(() => bc(x)), [ie, ze] = ut(xt.pen.color), [ae, Ct] = ut(xt.highlighter.color), Xt = e === "highlighter" ? ae : ie, Tt = lt(Xt);
  Tt.current = Xt;
  const [Et, Ut] = ut(xt.pen.customColor), [Bt, Ie] = ut(xt.highlighter.customColor), [kt, qt] = ut(xt.pen.strokeWidth), [Kt, se] = ut(xt.highlighter.strokeWidth), tn = e === "highlighter" ? Kt : kt, Xe = $t((K) => {
    mt.current === "highlighter" ? se(K) : qt(K);
  }, []);
  It(() => {
    kc({
      pen: { color: ie, ...Et ? { customColor: Et } : {}, strokeWidth: kt },
      highlighter: {
        color: ae,
        ...Bt ? { customColor: Bt } : {},
        strokeWidth: Kt
      }
    });
  }, [ie, Et, kt, ae, Bt, Kt]);
  const ve = e === "highlighter" ? Bt : Et, en = lt(ve);
  en.current = ve;
  const Ye = $t((K) => {
    mt.current === "highlighter" ? (Ct(K), Ie(void 0)) : (ze(K), Ut(void 0));
  }, []), Pn = $t((K) => {
    mt.current === "highlighter" ? Ie(K) : Ut(K);
  }, []), nn = lt({ kind: "none" }), Zt = $t((K) => {
    nn.current = K, w(K);
  }, []), Yt = $t((K) => {
    nt.current = K, v(K);
  }, []);
  ee(() => {
    var rt;
    const K = /* @__PURE__ */ new Set();
    nt.current = K, Ot.current = null, Y.current.clear(), E.current = [], P.current = [], Z.current = null, tt.current = null, ft.current = [], bt.current.clear(), ge.current = !1, Zt({ kind: "none" }), v(K), $(null), N(!1), C([]), O(null), _(!1), D(""), (rt = m.current) == null || rt.focus();
  }, [Zt, t]), It(() => {
    let K = !1;
    const rt = () => {
      const dt = Es();
      K || it(dt);
    };
    if (rt(), typeof document > "u" || !("fonts" in document)) return;
    const st = () => rt();
    return document.fonts.addEventListener("loadingdone", st), () => {
      K = !0, document.fonts.removeEventListener("loadingdone", st);
    };
  }, [t]);
  const rn = (M ? S.find((K) => K.id === M) : void 0) !== void 0;
  ee(() => {
    if (!M || !rn) return;
    const K = () => {
      const st = d.current, dt = gt.current.find((Ae) => Ae.id === M);
      if (!st || !dt || (st.dataset.seeded !== M && (st.innerHTML = In(dt), st.dataset.seeded = M), document.activeElement === st)) return;
      st.focus();
      const Gt = document.createRange();
      Gt.selectNodeContents(st), Gt.collapse(!1);
      const le = window.getSelection();
      le == null || le.removeAllRanges(), le == null || le.addRange(Gt);
    };
    K();
    const rt = requestAnimationFrame(K);
    return () => cancelAnimationFrame(rt);
  }, [M, rn]);
  const _e = $t((K) => {
    c((rt) => {
      const st = typeof K == "function" ? K(rt) : K;
      return E.current.push(rt), E.current.length > 100 && E.current.shift(), P.current = [], st;
    }), s();
  }, [s]), Tn = $t((K) => {
    if (K.length === 0) return;
    let rt = gt.current;
    for (const st of K)
      E.current.push(rt), rt = [...rt, st];
    E.current.length > 100 && E.current.splice(0, E.current.length - 100), P.current = [], c((st) => [...st, ...K]), s();
  }, [s, c]), on = $t((K) => {
    const rt = new Set(gt.current.filter((st) => !st.locked && K.has(st.id)).map((st) => st.id));
    return rt.size === 0 ? !1 : (_e((st) => st.filter((dt) => rt.has(dt.id) || dt.parentId && rt.has(dt.parentId) ? !1 : dt.type !== "arrow" ? !0 : !(dt.fromId && rt.has(dt.fromId)) && !(dt.toId && rt.has(dt.toId)))), Yt(/* @__PURE__ */ new Set()), D(`${rt.size}개 삭제됨`), !0);
  }, [_e, Yt]), an = $t(() => {
    Z.current = gt.current;
  }, []), Ln = $t(() => {
    const K = Z.current;
    Z.current = null, !(!K || K === gt.current) && (E.current.push(K), E.current.length > 100 && E.current.shift(), P.current = [], s());
  }, [s]), sn = $t(() => {
    const K = Z.current;
    Z.current = null, !(!K || K === gt.current) && (gt.current = K, c(K));
  }, [c]), vt = $t((K, rt) => {
    var Gt;
    const st = (Gt = m.current) == null ? void 0 : Gt.getBoundingClientRect(), dt = at.current;
    return st ? { x: (K - st.left) / dt.z + dt.x, y: (rt - st.top) / dt.z + dt.y } : { x: 0, y: 0 };
  }, []), ce = $t(() => {
    var st;
    const K = (st = m.current) == null ? void 0 : st.getBoundingClientRect(), rt = at.current;
    return K ? { x: rt.x + K.width / 2 / rt.z, y: rt.y + K.height / 2 / rt.z } : { x: 0, y: 0 };
  }, []), ye = $t((K) => {
    const rt = new Set(gt.current.filter((dt) => K.has(dt.id) && dt.groupId).map((dt) => dt.groupId));
    if (rt.size === 0) return K;
    const st = new Set(K);
    for (const dt of gt.current) dt.groupId && rt.has(dt.groupId) && st.add(dt.id);
    return st;
  }, []);
  return {
    containerRef: m,
    editorRef: d,
    localShapes: k,
    setLocalShapes: f,
    controlled: y,
    shapes: S,
    setShapes: c,
    camera: l,
    setCamera: g,
    cameraRef: at,
    selected: h,
    setSelected: v,
    selectedRef: nt,
    editingId: M,
    setEditingId: $,
    editingIdRef: Ot,
    interaction: b,
    interactionRef: nn,
    applyInteraction: Zt,
    isSpaceDown: z,
    setIsSpaceDown: N,
    guides: X,
    setGuides: C,
    announcement: L,
    setAnnouncement: D,
    showInspectorPalette: F,
    setShowInspectorPalette: H,
    eraserPos: et,
    setEraserPos: O,
    isPenMode: W,
    setIsPenMode: Ce,
    penModeRef: ge,
    activeColor: T,
    setActiveColor: q,
    activeColorRef: Q,
    drawColor: Xt,
    setDrawColor: Ye,
    drawColorRef: Tt,
    drawCustomColor: ve,
    setDrawCustomColor: Pn,
    drawCustomColorRef: en,
    drawStrokeWidth: tn,
    setDrawStrokeWidth: Xe,
    installedFontFamilies: J,
    pointers: Y,
    past: E,
    future: P,
    selectNow: Yt,
    commit: _e,
    deleteSelection: on,
    beginHistory: an,
    endHistory: Ln,
    cancelHistory: sn,
    toPage: vt,
    viewportCentre: ce,
    expandToGroups: ye,
    toolRef: mt,
    shapesRef: gt,
    liveStrokeCanvasRef: B,
    activeDrawRef: tt,
    pendingDrawsRef: ft,
    queuedDrawIdsRef: bt,
    commitDrawBatch: Tn
  };
}
function Sc({
  containerRef: t,
  camera: e,
  interactionRef: n,
  toolRef: r,
  pointers: o,
  shapesRef: i,
  setCamera: a,
  minZoom: s,
  maxZoom: x,
  shapes: m,
  selected: d,
  editingId: k,
  textualTypes: f,
  onZoomChange: y,
  onSelectionChange: p,
  onLocalCursor: S,
  toPage: u
}) {
  It(() => {
    y == null || y(e.z);
  }, [e.z, y]), It(() => {
    const w = t.current;
    if (!w) return;
    const z = (N) => {
      if (N.preventDefault(), N.ctrlKey || N.metaKey) {
        const X = w.getBoundingClientRect();
        a((C) => {
          const L = Math.min(x, Math.max(s, C.z * Math.exp(-N.deltaY * 0.01))), D = N.clientX - X.left, F = N.clientY - X.top;
          return { x: C.x + D / C.z - D / L, y: C.y + F / C.z - F / L, z: L };
        });
      } else
        a((X) => ({ ...X, x: X.x + N.deltaX / X.z, y: X.y + N.deltaY / X.z }));
    };
    return w.addEventListener("wheel", z, { passive: !1 }), () => w.removeEventListener("wheel", z);
  }, [t, x, s, a]);
  const c = ne(() => {
    const w = m.filter((z) => d.has(z.id));
    return {
      count: w.length,
      canGroup: w.length > 1,
      canUngroup: w.some((z) => !!z.groupId),
      isTextual: w.length === 1 && f.includes(w[0].type),
      selectedIds: w.map((z) => z.id)
    };
  }, [d, m, f]);
  It(() => {
    p == null || p(c);
  }, [p, c]);
  const l = ne(() => {
    if (k) {
      const z = m.find((N) => N.id === k);
      return z && z.type !== "image" && z.type !== "draw" ? [z] : [];
    }
    const w = m.filter((z) => d.has(z.id));
    return w.length === 1, w;
  }, [k, d, m]), g = ne(() => l.length === 0 ? null : l[0] ?? null, [l]), h = lt(0), [v, M] = ut(null);
  return { selectionInfo: c, inspectorSelection: l, inspectorShape: g, hoveredShapeId: v, onContainerPointerMove: (w) => {
    if (r.current === "select" && n.current.kind === "none" && o.current.size === 0 && w.pointerType !== "touch") {
      const z = u(w.clientX, w.clientY), N = i.current, X = new Map(N.map((D) => [D.id, D])), C = [...N].reverse().find((D) => kn.includes(D.type) && De(D, z.x, z.y, e.z, X, N)), L = (C == null ? void 0 : C.id) ?? null;
      L !== v && M(L);
    } else v !== null && M(null);
    if (S) {
      const z = performance.now();
      if (z - h.current < 60) return;
      h.current = z, S(u(w.clientX, w.clientY));
    }
  }, onContainerPointerLeave: () => {
    v !== null && M(null), S == null || S(null);
  } };
}
function Mn(t, e) {
  const n = new Set(e);
  for (const r of t) r.parentId && e.has(r.parentId) && n.add(r.id);
  return n;
}
const Nn = (t) => ({ x: t.x + t.w / 2, y: t.y + t.h / 2 });
function $c(t) {
  const e = [t.x, t.x + t.w], n = [t.y, t.y + t.h], r = t.rotation ?? 0;
  if (!r) return { minX: Math.min(...e), minY: Math.min(...n), maxX: Math.max(...e), maxY: Math.max(...n) };
  const o = Nn(t), i = Math.cos(r), a = Math.sin(r), s = [[e[0], n[0]], [e[1], n[0]], [e[1], n[1]], [e[0], n[1]]].map(([x, m]) => Le({ x, y: m }, o, i, a));
  return {
    minX: Math.min(...s.map((x) => x.x)),
    minY: Math.min(...s.map((x) => x.y)),
    maxX: Math.max(...s.map((x) => x.x)),
    maxY: Math.max(...s.map((x) => x.y))
  };
}
const Le = (t, e, n, r) => {
  const o = t.x - e.x, i = t.y - e.y;
  return { x: e.x + o * n - i * r, y: e.y + o * r + i * n };
}, xr = (t) => t.type === "draw" || t.type === "arrow";
function wi(t, e) {
  const n = t.filter((o) => e.has(o.id));
  if (n.length === 0) return null;
  if (n.length === 1 && !xr(n[0])) return Nn(n[0]);
  const r = n.map($c).reduce((o, i) => ({
    minX: Math.min(o.minX, i.minX),
    minY: Math.min(o.minY, i.minY),
    maxX: Math.max(o.maxX, i.maxX),
    maxY: Math.max(o.maxY, i.maxY)
  }));
  return { x: (r.minX + r.maxX) / 2, y: (r.minY + r.maxY) / 2 };
}
function mr(t, e, n, r) {
  const o = Mn(t, e), i = Math.cos(n), a = Math.sin(n);
  return t.map((s) => {
    var d;
    if (!o.has(s.id) || s.locked || n === 0) return s;
    if (s.type === "draw" && s.points) {
      const k = s.points.map(([u, c]) => {
        const l = Le({ x: u, y: c }, r, i, a);
        return [l.x, l.y];
      }), f = k.map((u) => u[0]), y = k.map((u) => u[1]), p = Math.min(...f), S = Math.min(...y);
      return { ...s, points: k, x: p, y: S, w: Math.max(...f) - p, h: Math.max(...y) - S };
    }
    if (s.type === "arrow") {
      if (s.fromId || s.toId) return s;
      const k = Le({ x: s.x, y: s.y }, r, i, a), f = Le({ x: s.x + s.w, y: s.y + s.h }, r, i, a);
      return {
        ...s,
        x: k.x,
        y: k.y,
        w: f.x - k.x,
        h: f.y - k.y,
        orthogonalWaypoints: (d = s.orthogonalWaypoints) == null ? void 0 : d.map((y) => Le(y, r, i, a))
      };
    }
    const x = Nn(s), m = Le(x, r, i, a);
    return {
      ...s,
      x: s.x + m.x - x.x,
      y: s.y + m.y - x.y,
      rotation: (s.rotation ?? 0) + n
    };
  });
}
function Cc(t, e, n) {
  if (n === 0) {
    let o = t;
    for (const i of t)
      !e.has(i.id) || i.locked || xr(i) || !i.rotation || (o = mr(o, /* @__PURE__ */ new Set([i.id]), -i.rotation, Nn(i)));
    return o.map((i) => e.has(i.id) && !xr(i) && i.rotation !== void 0 && Math.abs(i.rotation) < 1e-9 ? { ...i, rotation: void 0 } : i);
  }
  const r = wi(t, e);
  return r ? mr(t, e, n, r) : t;
}
function zc(t, e, n) {
  const r = Mn(t, e), o = [...t];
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
const Ic = 2048, Xc = 480;
function Yc(t, e) {
  const n = Math.min(1, Xc / Math.max(t, e, 1));
  return { w: Math.max(1, Math.round(t * n)), h: Math.max(1, Math.round(e * n)) };
}
function Nc(t) {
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
async function Pc() {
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
async function Ec(t) {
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
async function Tc(t, e = "붙여넣은 이미지") {
  const n = await Ec(t);
  try {
    const r = Math.min(1, Ic / Math.max(n.width, n.height, 1)), o = Math.max(1, Math.round(n.width * r)), i = Math.max(1, Math.round(n.height * r)), a = document.createElement("canvas");
    a.width = o, a.height = i;
    const s = a.getContext("2d");
    if (!s) throw new Error("이미지를 그릴 수 없습니다.");
    return s.drawImage(n.source, 0, 0, o, i), { src: t.type === "image/png" ? a.toDataURL("image/png") : a.toDataURL("image/jpeg", 0.9), fileName: e, ...Yc(n.width, n.height) };
  } finally {
    n.close();
  }
}
const jt = 24, bi = "choi01-canvas-selection";
function Co(t) {
  var e;
  return {
    ...t,
    points: (e = t.points) == null ? void 0 : e.map(([n, r]) => [n, r]),
    orthogonalWaypoints: t.type === "arrow" && t.orthogonalWaypoints ? t.orthogonalWaypoints.map((n) => ({ ...n })) : void 0
  };
}
function Lc(t) {
  try {
    const e = JSON.parse(t);
    return !e || typeof e != "object" || !("marker" in e) || e.marker !== bi || !("shapes" in e) || !Array.isArray(e.shapes) ? null : e.shapes.map((n) => To(n));
  } catch {
    return null;
  }
}
function Dc({
  containerRef: t,
  shapesRef: e,
  clipboardRef: n,
  selectedRef: r,
  commit: o,
  deleteSelection: i,
  selectNow: a,
  setAnnouncement: s,
  createId: x,
  viewportCentre: m
}) {
  return ne(() => {
    const d = () => (m == null ? void 0 : m()) ?? { x: 0, y: 0 }, k = (u, c) => {
      o((l) => [...l, ...u]), e.current = [...e.current, ...u], a(new Set(u.map((l) => l.id))), s(c);
    }, f = async (u) => {
      const c = await Promise.all(u.map((v) => Tc(v).catch(() => null))), l = d();
      let g = l.y;
      const h = [];
      for (const v of c) {
        if (!v) continue;
        const M = Ze({ id: x(), type: "image", ...v, x: l.x - v.w / 2, y: g - (h.length === 0 ? v.h / 2 : 0) });
        M && (h.push(M), g = M.y + v.h + 32);
      }
      return h.length === 0 ? (s("이미지를 붙여넣지 못했습니다"), !1) : (k(h, String(h.length) + "개 이미지 붙여넣음"), !0);
    }, y = (u) => {
      const c = u.replace(/\r\n?/g, `
`).split(`
`), l = Math.max(...c.map(($) => $.length)), g = Math.min(480, Math.max(120, l * 9 + 24)), h = Math.max(44, c.length * 24 + 20), v = d(), M = Ze({ id: x(), type: "text", x: v.x - g / 2, y: v.y - h / 2, w: g, h, text: u });
      return M ? (k([M], "텍스트 붙여넣음"), !0) : !1;
    }, p = (u) => {
      const c = new Map(u.map((h) => [h.id, x()])), l = /* @__PURE__ */ new Map(), g = u.map((h) => {
        var M;
        let v = h.groupId;
        return v && (l.has(v) || l.set(v, x("g")), v = l.get(v)), {
          ...Co(h),
          id: c.get(h.id) ?? x(),
          parentId: h.parentId ? c.get(h.parentId) ?? h.parentId : void 0,
          fromId: h.fromId ? c.get(h.fromId) ?? h.fromId : void 0,
          toId: h.toId ? c.get(h.toId) ?? h.toId : void 0,
          x: h.x + jt,
          y: h.y + jt,
          groupId: v,
          locked: void 0,
          points: (M = h.points) == null ? void 0 : M.map(([$, b]) => [$ + jt, b + jt]),
          orthogonalWaypoints: h.type === "arrow" && h.orthogonalWaypoints ? h.orthogonalWaypoints.map(($) => ({ x: $.x + jt, y: $.y + jt })) : void 0
        };
      });
      o((h) => [...h, ...g]), a(new Set(g.map((h) => h.id))), s(String(g.length) + "개 붙여넣음");
    }, S = async (u) => {
      if (u.images.length > 0) return f(u.images);
      const c = u.text ? Lc(u.text) : null;
      if (c && c.length > 0)
        return p(c), !0;
      if (u.text && u.text.trim()) return y(u.text);
      const l = n.current;
      return l && l.length > 0 ? (p(l), !0) : !1;
    };
    return {
      pasteContent: S,
      pasteClipboard: async () => {
        const u = await Pc();
        if (u && await S(u)) return;
        const c = n.current;
        if (c && c.length > 0) {
          p(c);
          return;
        }
        s("붙여넣을 내용이 없습니다");
      },
      copySelected: () => {
        var l;
        const u = Mn(e.current, r.current), c = e.current.filter((g) => u.has(g.id)).map(Co);
        c.length !== 0 && (n.current = c, typeof navigator < "u" && ((l = navigator.clipboard) != null && l.writeText) && navigator.clipboard.writeText(JSON.stringify({ marker: bi, shapes: c })).catch(() => {
        }), s(String(c.length) + "개 복사됨"));
      },
      rotateSelected: (u) => {
        const c = r.current;
        c.size !== 0 && (o((l) => Cc(l, c, u)), s(u === 0 ? "회전 초기화됨" : "회전됨"));
      },
      reorderSelected: (u) => {
        const c = r.current;
        c.size !== 0 && (o((l) => zc(l, c, u)), s("레이어 순서 변경됨"));
      },
      deleteSelected: () => {
        i(r.current);
      },
      toggleLocked: () => {
        const u = r.current;
        if (u.size === 0) return;
        const c = e.current.filter((l) => u.has(l.id)).every((l) => l.locked);
        o((l) => l.map((g) => u.has(g.id) ? { ...g, locked: !c || void 0 } : g)), s(c ? "잠금 해제됨" : "잠김");
      },
      duplicateSelected: () => {
        var h;
        const u = Mn(e.current, r.current);
        if (u.size === 0) return;
        const c = [], l = /* @__PURE__ */ new Map(), g = new Map(e.current.filter((v) => u.has(v.id)).map((v) => [v.id, x()]));
        for (const v of e.current) {
          if (!u.has(v.id)) continue;
          let M = v.groupId;
          M && (l.has(M) || l.set(M, x("g")), M = l.get(M)), c.push({
            ...v,
            id: g.get(v.id) ?? x(),
            parentId: v.parentId ? g.get(v.parentId) ?? v.parentId : void 0,
            fromId: v.fromId ? g.get(v.fromId) ?? v.fromId : void 0,
            locked: void 0,
            toId: v.toId ? g.get(v.toId) ?? v.toId : void 0,
            x: v.x + jt,
            y: v.y + jt,
            groupId: M,
            points: (h = v.points) == null ? void 0 : h.map(([$, b]) => [$ + jt, b + jt]),
            orthogonalWaypoints: v.type === "arrow" && v.orthogonalWaypoints ? v.orthogonalWaypoints.map(($) => ({ x: $.x + jt, y: $.y + jt })) : void 0
          });
        }
        o((v) => [...v, ...c]), a(new Set(c.map((v) => v.id))), s(`${c.length}개 복제됨`);
      },
      group: () => {
        var l;
        const u = r.current;
        if (u.size < 2) return;
        const c = x("g");
        o((g) => g.map((h) => u.has(h.id) ? { ...h, groupId: c } : h)), s(`${u.size}개 그룹화됨`), (l = t.current) == null || l.focus();
      },
      ungroup: () => {
        var c;
        const u = r.current;
        u.size !== 0 && (o((l) => l.map((g) => u.has(g.id) ? { ...g, groupId: void 0 } : g)), s("그룹 해제됨"), (c = t.current) == null || c.focus());
      }
    };
  }, [n, o, t, x, i, a, r, s, e, m]);
}
function mn(t) {
  if (t.length === 0) return null;
  let e = 1 / 0, n = 1 / 0, r = -1 / 0, o = -1 / 0;
  for (const i of t) {
    const a = wt(i);
    e = Math.min(e, a.minX), n = Math.min(n, a.minY), r = Math.max(r, a.maxX), o = Math.max(o, a.maxY);
  }
  return { minX: e, minY: n, maxX: r, maxY: o };
}
function Ue(t, e, n, r, o) {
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
function rr(t, e, n, r) {
  return { x: t.x - e / 2 / r, y: t.y - n / 2 / r, z: r };
}
function Fc(t, e, n, r) {
  return t.minX >= e.x && t.maxX <= e.x + n / e.z && t.minY >= e.y && t.maxY <= e.y + r / e.z;
}
const ki = (t) => ({
  id: "view",
  version: 1,
  shapes: t
});
function Oc(t, e) {
  return la(ki(t), e);
}
function Wc(t, e, n) {
  return ua(ki(t), e, n);
}
function Mi(t, e, n = t) {
  if (t.length === 0) return null;
  const r = new Map(n.map((u) => [u.id, u])), o = /* @__PURE__ */ new Map(), i = (u) => {
    const c = o.get(u.id);
    if (c) return c;
    const l = Vt(u, r, n);
    return o.set(u.id, l), l;
  }, a = (u) => {
    var g;
    if (u.type !== "arrow") return wt(u);
    const c = i(u), l = (g = c.pathPoints) != null && g.length ? c.pathPoints : c.routing === "curved" ? [c.start, c.control, c.end] : [c.start, c.end];
    return {
      minX: Math.min(...l.map((h) => h.x)),
      minY: Math.min(...l.map((h) => h.y)),
      maxX: Math.max(...l.map((h) => h.x)),
      maxY: Math.max(...l.map((h) => h.y))
    };
  };
  let s = 1 / 0, x = 1 / 0, m = -1 / 0, d = -1 / 0;
  for (const u of t) {
    const c = a(u);
    s = Math.min(s, c.minX), x = Math.min(x, c.minY), m = Math.max(m, c.maxX), d = Math.max(d, c.maxY);
  }
  const k = 40, f = m - s + k * 2, y = d - x + k * 2;
  if (!Number.isFinite(f) || !Number.isFinite(y) || f > xe.maxExportDimension || y > xe.maxExportDimension || f * y > xe.maxExportPixels) return null;
  const p = (u, c, l, g, h) => {
    const v = u.fontSize ?? l, M = Ft(u), $ = ai(In(u));
    if ($.length === 0) return "";
    const b = Ht(u), w = u.textAlign === "right" ? "end" : u.textAlign === "center" ? "middle" : u.textAlign === "left" ? "start" : h, z = w === "end" ? b.maxX - 12 : w === "middle" ? (b.minX + b.maxX) / 2 : b.minX + 12, N = b.minY + v + 12;
    return $.map((X, C) => {
      const L = X.map((D) => `<tspan style="${[
        D.bold ? "font-weight:700" : `font-weight:${g}`,
        D.italic ? "font-style:italic" : "",
        D.underline ? "text-decoration:underline" : ""
      ].filter(Boolean).join(";")}">${Jt(D.text)}</tspan>`).join("");
      return `<text x="${z}" y="${N + C * v * 1.4}" font-family="${Jt(M)}" font-size="${v}" fill="${c}" text-anchor="${w}">${L}</text>`;
    }).join("");
  }, S = t.map((u) => {
    const c = yt[u.color ?? "blue"], l = Ht(u), g = Rt(u), h = u.rotation ? ` transform="rotate(${u.rotation * 180 / Math.PI} ${g.x} ${g.y})"` : "", v = u.strokeColor ?? (u.color ? yt[u.color].border : ot.ink);
    if (u.type === "draw" && u.points) {
      const X = ii(u), C = Jt(Qe(u)), L = X.opacity === 1 ? "" : ` stroke-opacity="${X.opacity}" fill-opacity="${X.opacity}"`;
      return `<path d="${X.d}" fill="${X.filled ? C : "none"}" stroke="${X.filled ? "none" : C}" stroke-width="${X.width}"${L} stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    if (u.type === "arrow") {
      const X = i(u), C = u.strokeWidth ?? 2.5, L = Math.max(10, 8 + C * 2), D = Math.max(4, 2 + C), F = X.routing === "orthogonal" && X.pathPoints ? X.pathPoints : null, H = F && F.length > 1, et = H ? cr(F) : X.routing === "curved" ? `M ${X.start.x} ${X.start.y} Q ${X.control.x} ${X.control.y} ${X.end.x} ${X.end.y}` : `M ${X.start.x} ${X.start.y} L ${X.end.x} ${X.end.y}`, O = H ? Go(F) : X.routing === "curved" ? (() => {
        const q = Oe(0.94, X.start, X.control, X.end);
        return Math.atan2(X.end.y - q.y, X.end.x - q.x);
      })() : Math.atan2(X.end.y - X.start.y, X.end.x - X.start.x), W = H ? Ve(F[0], F[1]) : X.routing === "orthogonal" && X.start.side ? X.start.side === "e" ? 0 : X.start.side === "w" ? Math.PI : X.start.side === "s" ? Math.PI / 2 : -Math.PI / 2 : Ve(X.start, X.end), _ = u.strokeStyle === "dashed" ? ' stroke-dasharray="8 5"' : u.strokeStyle === "dotted" ? ' stroke-dasharray="1.5 4"' : "", U = (q, J, it, Q) => {
        if (q === "dot") return `<circle cx="${J}" cy="${it}" r="${D}" fill="${v}"/>`;
        if (q === "none") return "";
        const E = `${J - L * Math.cos(Q - 0.4)},${it - L * Math.sin(Q - 0.4)}`, P = `${J - L * Math.cos(Q + 0.4)},${it - L * Math.sin(Q + 0.4)}`;
        return `<polygon points="${J},${it} ${E} ${P}" fill="${v}"/>`;
      }, j = X.routing === "orthogonal" && X.pathPoints ? br(X.pathPoints) : X.bend === 0 ? { x: (X.start.x + X.end.x) / 2, y: (X.start.y + X.end.y) / 2 } : Oe(0.5, X.start, X.control, X.end), T = We(u), G = T ? `<text x="${j.x}" y="${j.y - 6}" text-anchor="middle" font-family="${Jt(Ft(u))}" font-size="${u.fontSize ?? 12}" fill="${v}">${Jt(T)}</text>` : "";
      return `<path d="${et}" fill="none" stroke="${v}" stroke-width="${C}" stroke-linecap="round" stroke-linejoin="round"${_}/>` + U(u.arrowEnd ?? "arrow", X.end.x, X.end.y, O) + U(u.arrowStart ?? "none", X.start.x, X.start.y, W + Math.PI) + G;
    }
    if (u.type === "image" && u.src) {
      const X = hr(u.src);
      return X ? `<image href="${Jt(X)}" x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}"${h}/>` : "";
    }
    if (u.type === "frame")
      return `<g${h}><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" fill="none" stroke="${ot.slate400}" stroke-width="${u.strokeWidth ?? 2}" rx="4"/><text x="${l.minX}" y="${l.minY - 8}" font-family="Inter, system-ui, sans-serif" font-size="13" fill="${ot.muted}">${Jt(u.text ?? "프레임")}</text></g>`;
    if (u.type === "note")
      return `<g${h}><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" fill="${Fe(u)}"/><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="6" fill="${c.border}"/>` + p(u, pe(u), 14, "600", "start") + "</g>";
    if (u.type === "card") {
      const X = u.cardStyle === "glass";
      return `<g${h}><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" rx="16" fill="${X ? ot.glassFill : ot.slateCard}"/><text x="${l.minX + 16}" y="${l.minY + 24}" font-family="Inter, system-ui, sans-serif" font-size="10" fill="${ot.slate400}">[ ${Jt(u.category ?? "ENTITY")} ]</text>` + p(u, ot.white, 16, "700", "start") + "</g>";
    }
    const M = u.type === "rect" || u.type === "ellipse" || u.type === "triangle" || u.type === "diamond" || u.type === "hexagon" || u.type === "star" ? u.strokeWidth ?? 2 : 2, $ = Fe(u), b = ti(u), w = u.type === "triangle" || u.type === "diamond" || u.type === "hexagon" || u.type === "star", z = w ? ei(u.type, l.maxX - l.minX, l.maxY - l.minY).split(" ").map((X) => {
      const [C, L] = X.split(",").map(Number);
      return `${C + l.minX},${L + l.minY}`;
    }).join(" ") : "", N = u.type === "ellipse" ? `<ellipse cx="${(l.minX + l.maxX) / 2}" cy="${(l.minY + l.maxY) / 2}" rx="${(l.maxX - l.minX) / 2}" ry="${(l.maxY - l.minY) / 2}" fill="${$}" stroke="${b}" stroke-width="${M}"/>` : w ? `<polygon points="${z}" fill="${$}" stroke="${b}" stroke-width="${M}" stroke-linejoin="round"/>` : `<rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" rx="12" fill="${$}" stroke="${b}" stroke-width="${M}"/>`;
    return `<g${h}>${N}${p(u, c.text, 14, "700", "middle")}</g>`;
  }).join(`
`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${f}" height="${y}" viewBox="${s - k} ${x - k} ${f} ${y}"><rect x="${s - k}" y="${x - k}" width="${f}" height="${y}" fill="${e ? ot.canvasDark : ot.canvasLight}"/>` + S + "</svg>";
}
function _c(t, e) {
  return Mi(t, e);
}
function Si(t, e, n) {
  return Mi(
    t.filter((r) => e.has(r.id)),
    n,
    t
  );
}
async function gr(t) {
  const e = t();
  if (!e) return null;
  const n = /width="([\d.]+)" height="([\d.]+)"/.exec(e), r = Math.ceil(Number((n == null ? void 0 : n[1]) ?? 1200)), o = Math.ceil(Number((n == null ? void 0 : n[2]) ?? 800)), i = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}`, a = new Image();
  a.crossOrigin = "anonymous";
  try {
    await new Promise((f, y) => {
      a.onload = () => f(), a.onerror = () => y(new Error("svg rasterise failed")), a.src = i;
    });
  } catch {
    return null;
  }
  const s = 2, x = r * s, m = o * s;
  if (!Number.isSafeInteger(x) || !Number.isSafeInteger(m) || x > xe.maxExportDimension || m > xe.maxExportDimension || x * m > xe.maxExportPixels) return null;
  const d = document.createElement("canvas");
  d.width = x, d.height = m;
  const k = d.getContext("2d");
  return k ? (k.scale(s, s), k.drawImage(a, 0, 0), new Promise((f) => {
    try {
      d.toBlob((y) => f(y), "image/png");
    } catch {
      f(null);
    }
  })) : null;
}
function Ac(t, e, n) {
  if (t.length < 2) return;
  const r = t.filter(
    (f) => f.type !== "draw" && f.type !== "arrow" && f.type !== "frame" && f.type !== "image"
  );
  if (r.length < 2) return;
  const o = r.map((f, y) => ({
    id: f.id,
    i: y,
    x: Rt(f).x,
    // Deterministic jitter breaks the singularity when nodes start at
    // identical positions — otherwise every unit vector is (0, 0) and no
    // force ever separates them.
    y: Rt(f).y,
    vx: 0,
    vy: 0
  }));
  for (let f = 0; f < o.length; f++)
    for (let y = 0; y < f; y++)
      if (Math.abs(o[f].x - o[y].x) < 1 && Math.abs(o[f].y - o[y].y) < 1) {
        const p = 2 * Math.PI * f / o.length;
        o[f].x += Math.cos(p) * 10, o[f].y += Math.sin(p) * 10;
        break;
      }
  const i = new Map(o.map((f) => [f.id, f])), a = [];
  for (const f of t) {
    if (f.type !== "arrow") continue;
    const y = f.fromId ? i.get(f.fromId) : null, p = f.toId ? i.get(f.toId) : null;
    y && p && a.push([y, p]);
  }
  const s = 220, x = s * s, m = 80;
  let d = 400;
  const k = d / m;
  for (let f = 0; f < m; f++) {
    for (let y = 0; y < o.length; y++)
      o[y].vx = 0, o[y].vy = 0;
    for (let y = 0; y < o.length; y++)
      for (let p = y + 1; p < o.length; p++) {
        const S = o[y], u = o[p], c = S.x - u.x, l = S.y - u.y, g = Math.hypot(c, l) || 0.01, h = x / g, v = c / g * h, M = l / g * h;
        S.vx += v, S.vy += M, u.vx -= v, u.vy -= M;
      }
    for (const [y, p] of a) {
      const S = y.x - p.x, u = y.y - p.y, c = Math.hypot(S, u) || 0.01, l = c * c / s, g = S / c * l, h = u / c * l;
      y.vx -= g, y.vy -= h, p.vx += g, p.vy += h;
    }
    for (const y of o) {
      const p = Math.hypot(y.vx, y.vy) || 0.01, S = Math.min(p, d);
      y.x += y.vx / p * S, y.y += y.vy / p * S;
    }
    d = Math.max(0.5, d - k);
  }
  e((f) => f.map((y) => {
    const p = i.get(y.id);
    return p ? { ...y, x: p.x - y.w / 2, y: p.y - y.h / 2 } : y;
  })), n();
}
function Hc(t, {
  controlled: e,
  past: n,
  future: r,
  setLocalShapes: o,
  setCamera: i,
  selectNow: a,
  setEditingId: s
}) {
  let x;
  try {
    x = da(t);
  } catch {
    return;
  }
  e || (n.current = [], r.current = [], o(x.shapes.map(Bc))), i(x.camera), a(/* @__PURE__ */ new Set()), s(null);
}
function Bc(t) {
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
      return Kc(t);
  }
}
function Kc(t) {
  throw new ha(`Unhandled canvas shape type: ${String(t)}.`);
}
const zo = (t) => t === "draw" || t === "highlighter";
function jc({
  ref: t,
  containerRef: e,
  shapesRef: n,
  selectedRef: r,
  cameraRef: o,
  toolRef: i,
  activeColorRef: a,
  drawColorRef: s,
  setDrawColor: x,
  setActiveColor: m,
  past: d,
  future: k,
  controlled: f,
  isDarkMode: y,
  minZoom: p,
  maxZoom: S,
  onToolChange: u,
  setSelectedStrokeWidth: c,
  onDirty: l,
  commit: g,
  selectNow: h,
  selectionActions: v,
  viewportCentre: M,
  setShapes: $,
  setLocalShapes: b,
  setCamera: w,
  setEditingId: z,
  setAnnouncement: N,
  createId: X,
  interactionRef: C,
  activeDrawRef: L,
  pendingDrawsRef: D
}) {
  const F = $t((O) => {
    const W = M(), _ = Ze({
      id: X(),
      x: O.x ?? W.x - O.w / 2,
      y: O.y ?? W.y - O.h / 2,
      ...O
    });
    if (!_) throw new Error("Canvas could not create a valid shape.");
    return g((U) => [...U, _]), h(/* @__PURE__ */ new Set([_.id])), u("select"), N(`${_.type} 추가됨`), _;
  }, [g, X, u, h, N, M]), H = $t(() => _c(n.current, y), [y, n]), et = $t(() => Si(
    n.current,
    (r == null ? void 0 : r.current) ?? /* @__PURE__ */ new Set(),
    y
  ), [y, r, n]);
  ia(t, () => ({
    addNote: (O) => {
      F({ type: "note", w: 180, h: 180, color: O, text: "" }), z(null);
    },
    addCard: (O, W, _, U) => {
      F({ type: "card", w: 260, h: 150, text: O, category: W, cardStyle: _, color: U });
    },
    addText: () => {
      const O = F({ type: "text", w: 220, h: 44, text: "" });
      z(O.id);
    },
    addShape: (O, W, _) => {
      F({
        type: O,
        w: O === "ellipse" ? 220 : 200,
        h: O === "ellipse" ? 110 : 140,
        color: W,
        text: _ ?? ""
      });
    },
    addArrow: () => {
      const O = M(), W = { id: X(), type: "arrow", x: O.x - 140, y: O.y, w: 280, h: 0 };
      g((_) => [..._, W]), h(/* @__PURE__ */ new Set([W.id])), u("select");
    },
    addImages: (O) => {
      const W = M();
      let _ = W.y;
      const U = O.map((j) => {
        const T = Ze({ id: X(), type: "image", ...j, x: W.x - j.w / 2, y: _ });
        if (!T) throw new Error("Invalid canvas image.");
        return _ += j.h + 32, T;
      });
      g((j) => [...j, ...U]), n.current = [...n.current, ...U], h(new Set(U.map((j) => j.id))), z(null), u("select");
    },
    addImage: (O, W, _, U) => {
      F({ type: "image", w: _, h: U, src: O, fileName: W });
    },
    addFileCard: (O, W, _) => {
      F({ type: "rect", w: 260, h: 120, color: "purple", text: _, src: W, fileName: O });
    },
    updateShapeText: (O, W) => {
      g((_) => _.map((U) => U.id === O && !U.locked ? { ...U, text: W, html: void 0 } : U));
    },
    setSelectedStrokeWidth: c,
    // While a pen tool is active the "active colour" is the pen colour, so
    // hosts that drive the palette through the handle see the same thing the
    // user sees on the canvas. Other tools keep the note/shape colour.
    setActiveColor: (O) => {
      zo(i.current) ? x(O) : m(O);
    },
    getActiveColor: () => zo(i.current) ? s.current : a.current,
    setTool: u,
    undo: () => {
      const O = d.current.pop();
      O && (k.current.push(n.current), $(O), h(/* @__PURE__ */ new Set()), z(null), l(), N("실행 취소"));
    },
    redo: () => {
      const O = k.current.pop();
      O && (d.current.push(n.current), $(O), h(/* @__PURE__ */ new Set()), z(null), l(), N("다시 실행"));
    },
    copySelected: v.copySelected,
    pasteClipboard: v.pasteClipboard,
    deleteSelected: v.deleteSelected,
    duplicateSelected: v.duplicateSelected,
    rotateSelected: v.rotateSelected,
    group: v.group,
    ungroup: v.ungroup,
    reorderSelected: v.reorderSelected,
    zoomBy: (O) => {
      w((W) => {
        var G;
        const _ = (G = e.current) == null ? void 0 : G.getBoundingClientRect(), U = Math.min(S, Math.max(p, W.z * O));
        if (!_) return { ...W, z: U };
        const j = W.x + _.width / 2 / W.z, T = W.y + _.height / 2 / W.z;
        return { x: j - _.width / 2 / U, y: T - _.height / 2 / U, z: U };
      });
    },
    zoomTo: (O) => {
      w((W) => {
        var G;
        const _ = (G = e.current) == null ? void 0 : G.getBoundingClientRect(), U = Math.min(S, Math.max(p, O));
        if (!_) return { ...W, z: U };
        const j = W.x + _.width / 2 / W.z, T = W.y + _.height / 2 / W.z;
        return { x: j - _.width / 2 / U, y: T - _.height / 2 / U, z: U };
      });
    },
    resetZoom: () => {
      w((O) => {
        var j;
        const W = (j = e.current) == null ? void 0 : j.getBoundingClientRect();
        if (!W) return { ...O, z: 1 };
        const _ = O.x + W.width / 2 / O.z, U = O.y + W.height / 2 / O.z;
        return { x: _ - W.width / 2, y: U - W.height / 2, z: 1 };
      });
    },
    zoomToFit: () => {
      var J;
      const O = n.current, W = (J = e.current) == null ? void 0 : J.getBoundingClientRect();
      if (O.length === 0 || !W) return;
      let _ = 1 / 0, U = 1 / 0, j = -1 / 0, T = -1 / 0;
      for (const it of O) {
        const Q = wt(it);
        _ = Math.min(_, Q.minX), U = Math.min(U, Q.minY), j = Math.max(j, Q.maxX), T = Math.max(T, Q.maxY);
      }
      const G = 80, q = Math.min(S, Math.max(
        p,
        Math.min(W.width / (j - _ + G * 2), W.height / (T - U + G * 2))
      ));
      w({
        x: (_ + j) / 2 - W.width / 2 / q,
        y: (U + T) / 2 - W.height / 2 / q,
        z: q
      });
    },
    listFrames: () => n.current.filter((O) => O.type === "frame").map((O) => ({ id: O.id, name: We(O) })),
    focusShape: (O) => {
      var T;
      const W = n.current.find((G) => G.id === O), _ = (T = e.current) == null ? void 0 : T.getBoundingClientRect();
      if (!W || !_) return;
      const U = wt(W), j = Ue(U, _.width, _.height, p, S);
      w({ ...j, z: Math.min(j.z, 1) });
    },
    autoLayout: () => Ac(n.current, g, () => N("자동 배치 완료")),
    exportSvg: H,
    exportPng: () => gr(H),
    exportSvgForSelection: et,
    exportPngForSelection: () => gr(et),
    getSnapshot: () => ({ version: "canvas-v1", shapes: n.current, camera: o.current }),
    isInteracting: () => ((C == null ? void 0 : C.current.kind) ?? "none") !== "none" || !!(L != null && L.current) || ((D == null ? void 0 : D.current.length) ?? 0) > 0,
    loadSnapshot: (O) => Hc(O, {
      controlled: f,
      past: d,
      future: k,
      setLocalShapes: b,
      setCamera: w,
      selectNow: h,
      setEditingId: z
    })
  }), [
    F,
    H,
    et,
    g,
    X,
    y,
    S,
    p,
    l,
    u,
    v,
    h,
    w,
    z,
    b,
    c,
    $,
    N,
    M,
    f
  ]);
}
function Rc(t) {
  return t.altKey || !t.ctrlKey && !t.metaKey ? null : t.code === "KeyZ" ? t.shiftKey ? "redo" : "undo" : t.code === "KeyY" ? "redo" : null;
}
function Uc(t) {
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
function Gc({
  containerRef: t,
  editorRef: e,
  shapesRef: n,
  selectedRef: r,
  editingIdRef: o,
  interactionRef: i,
  applyInteraction: a,
  toolRef: s,
  past: x,
  future: m,
  textualTypes: d,
  setIsSpaceDown: k,
  setEditingId: f,
  setShapes: y,
  setAnnouncement: p,
  commit: S,
  deleteSelection: u,
  selectNow: c,
  onDirty: l,
  onToolChange: g,
  viewActionsRef: h,
  createId: v,
  selectionActions: M
}) {
  const $ = $t((b, w) => {
    const z = r.current;
    z.size !== 0 && S((N) => N.map((X) => {
      var C;
      return z.has(X.id) && !X.locked ? {
        ...X,
        x: X.x + b,
        y: X.y + w,
        points: (C = X.points) == null ? void 0 : C.map(([L, D]) => [L + b, D + w])
      } : X;
    }));
  }, [S, r]);
  It(() => {
    const b = (C) => {
      const L = C;
      return !!L && (L.tagName === "INPUT" || L.tagName === "TEXTAREA" || L.isContentEditable);
    }, w = (C) => C instanceof Element && !!C.closest("input, select, button, textarea, option, label, [data-canvas-control]"), z = (C) => {
      var U, j, T, G, q, J, it, Q, E, P, Z, Y, B, tt, ft, bt, gt;
      const L = t.current, D = document.activeElement, F = C.target instanceof Node && !!(L != null && L.contains(C.target)), H = !!L && (D === L || L.contains(D));
      if (!F && !H || w(C.target)) return;
      if (C.code === "Space" && !b(C.target)) {
        k(!0), C.preventDefault();
        return;
      }
      if (b(C.target)) {
        if (C.key === "Escape")
          C.preventDefault(), f(null), (U = e.current) == null || U.blur(), (j = t.current) == null || j.focus();
        else if ((C.key === "Delete" || C.key === "Backspace") && !o.current) {
          const at = r.current;
          u(at) && C.preventDefault();
        }
        return;
      }
      const et = r.current, O = Rc(C);
      if (O) {
        if (C.preventDefault(), O === "redo") {
          const at = m.current.pop();
          at && (x.current.push(n.current), y(at), l(), p("다시 실행"));
        } else {
          const at = x.current.pop();
          at && (m.current.push(n.current), y(at), l(), p("실행 취소"));
        }
        c(/* @__PURE__ */ new Set());
        return;
      }
      const W = C.metaKey || C.ctrlKey;
      if (W && C.key.toLowerCase() === "c") {
        C.preventDefault(), M.copySelected();
        return;
      }
      if (W && C.key.toLowerCase() === "v") return;
      if (W && C.key.toLowerCase() === "d") {
        C.preventDefault(), M.duplicateSelected();
        return;
      }
      if (W && C.key.toLowerCase() === "g") {
        if (C.preventDefault(), C.shiftKey)
          et.size > 0 && (S((at) => at.map((mt) => et.has(mt.id) ? { ...mt, groupId: void 0 } : mt)), p("그룹 해제됨"));
        else if (et.size > 1) {
          const at = v("g");
          S((mt) => mt.map((nt) => et.has(nt.id) ? { ...nt, groupId: at } : nt)), p(`${et.size}개 그룹화됨`);
        }
        return;
      }
      if (W && C.shiftKey && C.code === "KeyL") {
        C.preventDefault(), et.size > 0 && M.toggleLocked();
        return;
      }
      if (W && C.key.toLowerCase() === "a") {
        C.preventDefault(), c(new Set(n.current.map((at) => at.id))), p(`전체 ${n.current.length}개 선택됨`);
        return;
      }
      if (C.key === "Delete" || C.key === "Backspace") {
        u(et) && C.preventDefault();
        return;
      }
      if (C.key.startsWith("Arrow")) {
        C.preventDefault();
        const at = C.shiftKey ? 10 : 1;
        C.key === "ArrowLeft" && $(-at, 0), C.key === "ArrowRight" && $(at, 0), C.key === "ArrowUp" && $(0, -at), C.key === "ArrowDown" && $(0, at);
        return;
      }
      if (C.key === "Tab" && !o.current && n.current.length > 0) {
        C.preventDefault();
        const at = ((T = n.current.find((Ot) => et.has(Ot.id))) == null ? void 0 : T.id) ?? null, mt = Wc(n.current, at, C.shiftKey ? -1 : 1);
        if (!mt) return;
        c(/* @__PURE__ */ new Set([mt])), (q = (G = h == null ? void 0 : h.current) == null ? void 0 : G.revealShape) == null || q.call(G, mt);
        const nt = n.current.find((Ot) => Ot.id === mt);
        nt && p(`${nt.type} 선택됨: ${We(nt) || "내용 없음"}`);
        return;
      }
      if ((C.metaKey || C.ctrlKey) && !C.altKey && C.code === "KeyF") {
        C.preventDefault(), (it = (J = h == null ? void 0 : h.current) == null ? void 0 : J.openFind) == null || it.call(J);
        return;
      }
      if (C.altKey && !C.metaKey && !C.ctrlKey && C.code === "Digit1") {
        C.preventDefault(), (E = (Q = h == null ? void 0 : h.current) == null ? void 0 : Q.fitAll) == null || E.call(Q);
        return;
      }
      if (C.altKey && !C.metaKey && !C.ctrlKey && C.code === "Digit2") {
        C.preventDefault(), (Z = (P = h == null ? void 0 : h.current) == null ? void 0 : P.fitSelection) == null || Z.call(P);
        return;
      }
      if (C.altKey && !C.metaKey && !C.ctrlKey && C.code === "Digit3") {
        C.preventDefault(), (B = (Y = h == null ? void 0 : h.current) == null ? void 0 : Y.zoomMax) == null || B.call(Y);
        return;
      }
      if (!o.current && (C.code === "BracketRight" || C.code === "BracketLeft") && !C.metaKey && !C.ctrlKey && !C.altKey) {
        C.preventDefault(), (ft = (tt = h == null ? void 0 : h.current) == null ? void 0 : tt.smartZoom) == null || ft.call(tt, C.code === "BracketRight" ? 1 : -1);
        return;
      }
      if (C.key === "Enter" && et.size === 1) {
        const at = n.current.find((mt) => et.has(mt.id));
        at && !at.locked && d.includes(at.type) && (C.preventDefault(), f(at.id));
        return;
      }
      if (C.key === "Escape") {
        if (i.current.kind === "connect") {
          C.preventDefault(), a({ kind: "none" });
          return;
        }
        if (o.current) {
          C.preventDefault(), f(null), (bt = e.current) == null || bt.blur(), (gt = t.current) == null || gt.focus(), g("select");
          return;
        }
        c(/* @__PURE__ */ new Set()), g("select");
        return;
      }
      const _ = Uc(C);
      _ && (C.preventDefault(), s.current = _, g(_));
    }, N = (C) => {
      const L = t.current;
      !L || !(document.activeElement === L || L.contains(document.activeElement)) || C.code === "Space" && k(!1);
    }, X = (C) => {
      const L = t.current;
      if (!L) return;
      const D = document.activeElement, F = D === L || L.contains(D), H = C.target instanceof Node && L.contains(C.target);
      if (!F && !H || b(C.target) || b(D) || w(C.target)) return;
      const et = Nc(C.clipboardData);
      C.preventDefault(), M.pasteContent(et).then((O) => {
        O || p("붙여넣을 내용이 없습니다");
      });
    };
    return window.addEventListener("keydown", z), window.addEventListener("keyup", N), document.addEventListener("paste", X), () => {
      window.removeEventListener("keydown", z), window.removeEventListener("keyup", N), document.removeEventListener("paste", X);
    };
  }, [
    S,
    t,
    v,
    u,
    o,
    e,
    m,
    $,
    l,
    g,
    x,
    c,
    r,
    p,
    f,
    k,
    y,
    M,
    n,
    d,
    s
  ]);
}
function Sn(t) {
  return t.pointerType === "pen";
}
function Vc() {
  return typeof navigator < "u" && navigator.maxTouchPoints > 0 ? !0 : typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(any-pointer: coarse)").matches;
}
function qc(t, e) {
  return e && Sn(t);
}
function Zc(t, e) {
  return !t || Sn(e);
}
function be(t, e) {
  return [(t[0] - e.x) * e.z, (t[1] - e.y) * e.z];
}
function Io(t, e, n, r, o, i) {
  if (r === "raw") {
    let d = t[t.length - 1];
    for (let k = 0; k < e.length; k++) {
      const f = e[k];
      if (t.length >= xe.maxDrawPoints) return;
      if (!(d && f[0] === d[0] && f[1] === d[1])) {
        if (t.push(f), o) {
          const y = i == null ? void 0 : i[k], p = o.length > 0 ? o[o.length - 1] : 0.5;
          o.push(y !== void 0 && Number.isFinite(y) && y > 0 ? Math.min(1, y) : p);
        }
        d = f;
      }
    }
    return;
  }
  const a = Math.max(n, 0.1), s = 0.05 / a, x = 4 / a;
  let m = t[t.length - 1];
  for (const d of e) {
    if (!m) {
      t.push(d), m = d;
      continue;
    }
    const k = d[0] - m[0], f = d[1] - m[1], y = Math.hypot(k, f);
    if (y < s) continue;
    const p = Math.max(1, Math.ceil(y / x)), S = Math.min(p, xe.maxDrawPoints - t.length);
    if (S <= 0) return;
    for (let u = 1; u <= S; u++) {
      const c = [
        m[0] + k * (u / p),
        m[1] + f * (u / p)
      ];
      t.push(c);
    }
    m = t[t.length - 1];
  }
}
function Jc(t) {
  const e = (t.points ?? []).map(([s, x]) => [s, x]);
  if (e.length === 0) return t;
  let n = e[0][0], r = e[0][1], o = n, i = r;
  for (const [s, x] of e)
    n = Math.min(n, s), r = Math.min(r, x), o = Math.max(o, s), i = Math.max(i, x);
  const a = { ...t, points: e, x: n, y: r, w: o - n, h: i - r };
  return t.pressures && t.pressures.length === e.length ? a.pressures = [...t.pressures] : delete a.pressures, a;
}
function Xo(t, e, n) {
  if (e.type !== "draw") return;
  const r = e.points ?? [];
  if (r.length === 0) return;
  const o = e.strokeWidth ?? 3, i = e.drawMode ?? "pen", a = Qe(e);
  if (t.save(), t.globalAlpha = i === "highlighter" ? 0.35 : 1, t.fillStyle = a, r.length === 1 && e.inkStyle === void 0) {
    const [d, k] = be(r[0], n);
    t.beginPath(), t.arc(d, k, Math.max(gn(o, i) * n.z, 0.5), 0, Math.PI * 2), t.fill(), t.restore();
    return;
  }
  if (typeof Path2D == "function") {
    const d = dr(e);
    t.scale(n.z, n.z), t.translate(-n.x, -n.y);
    const k = new Path2D(d.d);
    d.filled ? t.fill(k) : (t.strokeStyle = a, t.lineWidth = d.width, t.lineCap = "round", t.lineJoin = "round", t.stroke(k)), t.restore();
    return;
  }
  if (r.length === 1 || e.inkStyle === "raw" && r.every(([d, k]) => d === r[0][0] && k === r[0][1])) {
    const [d, k] = be(r[0], n);
    t.beginPath(), t.arc(d, k, gn(o, i) * n.z, 0, Math.PI * 2), t.fill(), t.restore();
    return;
  }
  if (ri(e)) {
    const d = oi(r, e.pressures, o);
    if (d.length > 0) {
      t.beginPath();
      const [k, f] = be([d[0][0], d[0][1]], n);
      t.moveTo(k, f);
      for (let y = 1; y < d.length; y++) {
        const [p, S] = be([d[y][0], d[y][1]], n);
        t.lineTo(p, S);
      }
      t.closePath(), t.fill();
    }
    t.restore();
    return;
  }
  if (e.inkStyle === "raw") {
    t.beginPath();
    const d = r.map((y) => be(y, n));
    t.moveTo(d[0][0], d[0][1]);
    for (let y = 1; y < d.length - 1; y++) {
      const [p, S] = d[y], [u, c] = d[y + 1];
      t.quadraticCurveTo(p, S, (p + u) / 2, (S + c) / 2);
    }
    const [k, f] = d[d.length - 1];
    t.lineTo(k, f), t.strokeStyle = a, t.lineWidth = gn(o, i) * 2 * n.z, t.lineCap = "round", t.lineJoin = "round", t.stroke(), t.restore();
    return;
  }
  const s = ni(r, o, i);
  if (s.length === 0) {
    t.restore();
    return;
  }
  t.beginPath();
  const [x, m] = be([s[0][0], s[0][1]], n);
  t.moveTo(x, m);
  for (let d = 1; d < s.length; d++) {
    const [k, f] = be([s[d][0], s[d][1]], n);
    t.lineTo(k, f);
  }
  t.closePath(), t.fill(), t.restore();
}
function Qc(t, e, n, r) {
  const o = Math.max(1, Math.min(2, r)), i = Math.max(1, Math.round(e * o)), a = Math.max(1, Math.round(n * o));
  return t.width !== i && (t.width = i), t.height !== a && (t.height = a), t.style.width = `${e}px`, t.style.height = `${n}px`, o;
}
function $n(t, e, n, r, o = 1) {
  var s;
  if (!t) return;
  const i = (s = t.getContext) == null ? void 0 : s.call(t, "2d");
  if (!i) return;
  const a = Math.max(1, Math.min(2, o || 1));
  i.setTransform(1, 0, 0, 1, 0, 0), i.clearRect(0, 0, t.width, t.height), i.setTransform(a, 0, 0, a, 0, 0);
  for (const x of e) Xo(i, x, r);
  n && Xo(i, n, r), i.setTransform(1, 0, 0, 1, 0, 0);
}
const tl = 400;
function el({
  drawing: t,
  containerRef: e,
  editorRef: n,
  pointers: r,
  interactionRef: o,
  editingIdRef: i,
  cameraRef: a,
  shapesRef: s,
  selectedRef: x,
  toolRef: m,
  penModeRef: d,
  activeColorRef: k,
  drawColorRef: f,
  drawCustomColorRef: y,
  drawStrokeWidth: p,
  drawInkStyle: S,
  eraserSettings: u,
  camera: c,
  shapes: l,
  selected: g,
  isSpaceDown: h,
  textualTypes: v,
  setShapes: M,
  setEditingId: $,
  applyInteraction: b,
  selectNow: w,
  beginHistory: z,
  cancelHistory: N,
  commit: X,
  onToolChange: C,
  expandToGroups: L,
  toPage: D,
  createId: F,
  liveStrokeCanvasRef: H,
  activeDrawRef: et,
  pendingDrawsRef: O,
  setIsPenMode: W
}) {
  const _ = F, U = lt(null), j = (Y, B) => {
    var gt;
    const tt = ((gt = e.current) == null ? void 0 : gt.dataset.canvasActiveTool) === "text" ? "text" : m.current;
    if (tt !== "note" && tt !== "text") return;
    const ft = D(Y, B);
    if (tt === "text") {
      const at = new Map(s.current.map((nt) => [nt.id, nt])), mt = [...s.current].reverse().find((nt) => v.includes(nt.type) && De(nt, ft.x, ft.y, a.current.z, at, s.current));
      if (mt) {
        w(/* @__PURE__ */ new Set([mt.id])), $(mt.id), m.current = "select", C("select");
        return;
      }
    }
    const bt = tt === "note" ? { id: _(), type: "note", x: ft.x - 90, y: ft.y - 90, w: 180, h: 180, color: "yellow", text: "" } : { id: _(), type: "text", x: ft.x, y: ft.y - 22, w: 220, h: 44, text: "" };
    X((at) => [...at, bt]), w(/* @__PURE__ */ new Set([bt.id])), $(bt.id), m.current = "select", C("select");
  };
  It(() => {
    const Y = (tt) => {
      var ft;
      d.current || tt.target instanceof Element && tt.target.closest('[role="textbox"], [data-canvas-inspector], [data-canvas-find], [data-canvas-minimap], [data-canvas-floating-bar]') || (ft = e.current) != null && ft.contains(tt.target) && j(tt.clientX, tt.clientY);
    }, B = (tt) => {
      var ft;
      d.current && (tt.target instanceof Element && tt.target.closest("[data-canvas-editor]") || (tt.preventDefault(), (ft = window.getSelection()) == null || ft.removeAllRanges()));
    };
    return window.addEventListener("click", Y, !0), document.addEventListener("selectstart", B, !0), () => {
      window.removeEventListener("click", Y, !0), document.removeEventListener("selectstart", B, !0);
    };
  }, [e, d]);
  const T = () => {
    const [Y, B] = [...r.current.values()], tt = a.current;
    b({
      kind: "pinch",
      startDist: Math.hypot(B.x - Y.x, B.y - Y.y) || 1,
      startZoom: tt.z,
      startMidX: (Y.x + B.x) / 2,
      startMidY: (Y.y + B.y) / 2,
      camX: tt.x,
      camY: tt.y
    });
  };
  return { onPointerDown: (Y) => {
    var ie, ze, ae;
    let B = m.current;
    const tt = Y.target instanceof Element ? Y.target : Y.currentTarget, ft = Y.currentTarget.hasPointerCapture(Y.pointerId) || tt.hasPointerCapture(Y.pointerId);
    if (!d.current && qc(Y, ft || Vc()) && (N(), r.current.clear(), et.current = null, $n(
      H.current,
      O.current,
      null,
      a.current,
      window.devicePixelRatio || 1
    ), b({ kind: "none" }), B !== "draw" && B !== "highlighter" && B !== "eraser" && (B = "draw", m.current = "draw", C("draw")), W(!0)), d.current && Y.pointerType === "touch") {
      if (Y.cancelable && Y.preventDefault(), o.current.kind !== "none") return;
      r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY });
      try {
        Y.currentTarget.setPointerCapture(Y.pointerId);
      } catch {
      }
      r.current.size === 2 && T();
      return;
    }
    if (!Zc(d.current, Y)) {
      Y.cancelable && Y.preventDefault();
      return;
    }
    Sn(Y) && o.current.kind === "drawing" && t.finish(), d.current && Sn(Y) && (o.current.kind === "none" || o.current.kind === "pinch") && (r.current.clear(), b({ kind: "none" }));
    const bt = Y.target instanceof Element ? Y.target : null, gt = !!(bt != null && bt.closest("[data-canvas-editor]")) && i.current !== null;
    r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY });
    const at = o.current;
    if (at.kind === "drawing" && at.pointerId !== Y.pointerId) {
      r.current.delete(Y.pointerId);
      return;
    }
    !gt && Y.cancelable && Y.preventDefault();
    const mt = Y.currentTarget;
    try {
      mt.setPointerCapture(Y.pointerId);
    } catch {
    }
    if (r.current.size === 2) {
      T();
      return;
    }
    if (r.current.size > 2) return;
    if (Y.button === 1 || h || B === "hand" || Y.button === 0 && B === "select" && Y.altKey) {
      b({ kind: "pan", startX: Y.clientX, startY: Y.clientY, camX: c.x, camY: c.y });
      return;
    }
    if (Y.button !== 0) return;
    const nt = D(Y.clientX, Y.clientY), Ot = x.current;
    if (gt || ($(null), (ie = n.current) == null || ie.blur(), (ze = e.current) == null || ze.focus()), B === "draw" || B === "highlighter") {
      const Ct = new Map(l.map((Et) => [Et.id, Et])), Xt = [...l].reverse().find((Et) => Et.type === "note" && De(Et, nt.x, nt.y, c.z, Ct, l)), Tt = {
        id: _(),
        type: "draw",
        x: nt.x,
        y: nt.y,
        w: 0,
        h: 0,
        points: [[nt.x, nt.y]],
        color: f.current,
        ...y.current ? { strokeColor: y.current } : {},
        strokeWidth: p,
        inkStyle: S,
        drawMode: B === "highlighter" ? "highlighter" : "pen",
        ...Xt ? { parentId: Xt.id } : {},
        // Real stylus pressure shapes raw pen ink. Mouse, touch and the
        // highlighter keep an even width, as does smoothed ink.
        ...Y.pointerType === "pen" && Y.pressure > 0 && S === "raw" && B === "draw" ? { pressures: [Math.min(1, Y.pressure)] } : {}
      };
      t.start(Tt, Y);
      return;
    }
    if (B === "arrow" || B === "frame" || fa.includes(B)) {
      const Ct = B, Xt = B === "arrow" ? { id: _(), type: "arrow", x: nt.x, y: nt.y, w: 0, h: 0, color: k.current } : B === "frame" ? { id: _(), type: "frame", x: nt.x, y: nt.y, w: 0, h: 0, text: "프레임" } : { id: _(), type: Ct, x: nt.x, y: nt.y, w: 0, h: 0, color: k.current, text: "" };
      z(), M((Tt) => [...Tt, Xt]), b({ kind: "creating", id: Xt.id, startX: nt.x, startY: nt.y });
      return;
    }
    if (B === "note" || B === "text") {
      j(Y.clientX, Y.clientY);
      return;
    }
    if (B === "eraser") {
      z();
      const Ct = u ?? Ee, Xt = Sr[Ct.size] ?? ci, Tt = { inkOnly: Ct.inkOnly, wholeStroke: Ct.wholeStroke };
      M((Et) => ws(Et, nt.x, nt.y, Xt, c.z, Tt)), b({ kind: "erasing", lastX: nt.x, lastY: nt.y, radius: Xt, ...Tt });
      return;
    }
    if (B === "lasso") {
      U.current = null, b({
        kind: "lasso",
        points: [{ x: nt.x, y: nt.y }],
        baseSelection: [...Ot],
        additive: Y.shiftKey
      });
      return;
    }
    const ge = new Map(l.map((Ct) => [Ct.id, Ct])), Ce = i.current ? l.find((Ct) => Ct.id === i.current) : void 0, xt = gt && Ce ? Ce : [...l].reverse().find((Ct) => De(Ct, nt.x, nt.y, c.z, ge, l));
    if (!xt)
      U.current = null;
    else {
      const Ct = Date.now(), Xt = !Y.shiftKey && v.includes(xt.type) && ((ae = U.current) == null ? void 0 : ae.id) === xt.id && Ct - U.current.time < tl, Tt = Xt && !xt.locked ? xt.id : void 0;
      U.current = Xt ? null : { id: xt.id, time: Ct };
      const Et = Y.shiftKey ? new Set(Ot).add(xt.id) : Ot.has(xt.id) ? Ot : /* @__PURE__ */ new Set([xt.id]), Ut = L(Et);
      w(Ut);
      const Bt = /* @__PURE__ */ new Map(), Ie = new Set(l.filter((kt) => !kt.locked).map((kt) => kt.id));
      for (const kt of l) {
        if (kt.locked) continue;
        const qt = kt.parentId !== void 0 && Ut.has(kt.parentId) && Ie.has(kt.parentId);
        (Ut.has(kt.id) || qt) && Bt.set(kt.id, kt);
      }
      for (const kt of l) {
        if (kt.type !== "frame" || kt.locked || !Ut.has(kt.id)) continue;
        const qt = wt(kt);
        for (const Kt of l) {
          if (Kt.id === kt.id || Kt.locked || Bt.has(Kt.id)) continue;
          const se = Rt(Kt);
          se.x >= qt.minX && se.x <= qt.maxX && se.y >= qt.minY && se.y <= qt.maxY && Bt.set(Kt.id, Kt);
        }
      }
      if (Bt.size === 0) return;
      z(), b({ kind: "move", startX: nt.x, startY: nt.y, origin: Bt, editOnReleaseId: Tt });
      return;
    }
    Y.shiftKey || w(/* @__PURE__ */ new Set()), b({
      kind: "marquee",
      startX: nt.x,
      startY: nt.y,
      curX: nt.x,
      curY: nt.y,
      screenStartX: Y.clientX,
      screenStartY: Y.clientY
    });
  }, onResizeHandleDown: (Y, B, tt) => {
    B.locked || (Y.stopPropagation(), r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY }), z(), b({ kind: "resize", id: B.id, handle: tt, start: B }));
  }, onRotateHandleDown: (Y, B) => {
    if (Y.stopPropagation(), B.locked) return;
    r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY });
    const tt = D(Y.clientX, Y.clientY), ft = Rt(B);
    z(), b({
      kind: "rotate",
      id: B.id,
      startAngle: Math.atan2(tt.y - ft.y, tt.x - ft.x),
      startRotation: B.rotation ?? 0
    });
  }, onSelectionRotateHandleDown: (Y) => {
    Y.stopPropagation(), Y.cancelable && Y.preventDefault();
    const B = s.current, tt = [...x.current].filter((gt) => B.some((at) => at.id === gt && !at.locked)), ft = wi(B, new Set(tt));
    if (!ft) return;
    r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY });
    try {
      Y.currentTarget.setPointerCapture(Y.pointerId);
    } catch {
    }
    const bt = D(Y.clientX, Y.clientY);
    z(), b({ kind: "rotate-selection", ids: tt, pivot: ft, startAngle: Math.atan2(bt.y - ft.y, bt.x - ft.x), start: B });
  }, onConnectHandleDown: (Y, B) => {
    Y.stopPropagation(), r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY });
    const tt = D(Y.clientX, Y.clientY);
    b({ kind: "connect", fromId: B.id, toX: tt.x, toY: tt.y, hoverId: null });
  }, onBendHandleDown: (Y, B) => {
    Y.stopPropagation(), !B.locked && (r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY }), z(), b({ kind: "bend", id: B.id }));
  }, onOrthogonalSegmentHandleDown: (Y, B, tt) => {
    Y.stopPropagation(), r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY }), !B.locked && (z(), b({ kind: "orthogonal-segment", id: B.id, segmentIndex: tt }));
  }, onArrowEndpointDown: (Y, B, tt) => {
    Y.stopPropagation(), !B.locked && (r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY }), z(), b({ kind: "arrow-endpoint", id: B.id, endpoint: tt, hoverId: null }));
  } };
}
function nl({
  pointers: t,
  interactionRef: e,
  cameraRef: n,
  toPage: r,
  shapesRef: o,
  setShapes: i,
  setEditingId: a,
  setEraserPos: s,
  setGuides: x,
  setAnnouncement: m,
  applyInteraction: d,
  selectNow: k,
  expandToGroups: f,
  endHistory: y,
  commit: p,
  onToolChange: S,
  createId: u,
  drawing: c
}) {
  const l = u;
  It(() => {
    const g = (h) => {
      var M, $;
      if (!t.current.delete(h.pointerId)) return;
      try {
        ($ = (M = h.target) == null ? void 0 : M.releasePointerCapture) == null || $.call(M, h.pointerId);
      } catch {
      }
      const v = e.current;
      if (v.kind !== "none") {
        if (v.kind === "pinch") {
          t.current.size < 2 && d({ kind: "none" });
          return;
        }
        if (x([]), v.kind === "lasso") {
          if (h.type === "pointerup") {
            const b = r(h.clientX, h.clientY), w = v.points[v.points.length - 1], z = w && Math.hypot(b.x - w.x, b.y - w.y) > 1e-9 ? [...v.points, b] : v.points, N = z.length >= 3 ? o.current.filter((C) => !C.locked && fs(Rt(C), z)).map((C) => C.id) : [], X = v.additive ? v.baseSelection : [];
            k(f(/* @__PURE__ */ new Set([...X, ...N]))), m(N.length > 0 ? `${N.length}개 올가미 선택됨` : "올가미 안에 선택할 항목이 없습니다");
          }
          d({ kind: "none" });
          return;
        }
        if (v.kind === "erasing") {
          if (h.type === "pointerup") {
            const b = r(h.clientX, h.clientY);
            i((w) => Mr(
              w,
              { x: v.lastX, y: v.lastY },
              b,
              v.radius,
              n.current.z,
              v
            ));
          }
          s(null), y(), d({ kind: "none" });
          return;
        }
        if (v.kind === "connect") {
          const w = o.current.find((F) => F.id === v.fromId);
          if (d({ kind: "none" }), !w) return;
          const z = { x: v.toX, y: v.toY }, N = Rt(w);
          if (!v.hoverId && Math.hypot(z.x - N.x, z.y - N.y) < 30) return;
          const X = [];
          let C = v.hoverId, L = null;
          if (!C) {
            const F = {
              ...w,
              id: l(),
              x: z.x - Math.abs(w.w) / 2,
              y: z.y - Math.abs(w.h) / 2,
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
            X.push(F), L = F, C = F.id;
          }
          const D = {
            id: l(),
            type: "arrow",
            x: 0,
            y: 0,
            w: 0,
            h: 0,
            fromId: w.id,
            toId: C,
            routing: "orthogonal",
            arrowEnd: "arrow",
            text: ""
          };
          X.push(D), p((F) => [...F, ...X]), L ? (k(/* @__PURE__ */ new Set([L.id])), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (H) => {
            H();
          })(() => a(L.type === "image" ? null : L.id)), m("개체 생성 및 연결됨")) : (k(/* @__PURE__ */ new Set([D.id])), typeof requestAnimationFrame == "function" ? requestAnimationFrame(() => a(D.id)) : a(D.id), m("연결 생성됨"));
          return;
        }
        if (v.kind === "bend") {
          y(), d({ kind: "none" });
          return;
        }
        if (v.kind === "drawing") {
          c.finish(h);
          return;
        }
        if (v.kind === "creating") {
          i((b) => b.map((w) => {
            if (w.id !== v.id) return w;
            const z = Math.abs(w.w) < 4 && Math.abs(w.h) < 4 ? {
              ...w,
              w: w.type === "arrow" ? 200 : w.type === "frame" ? 480 : 180,
              h: w.type === "arrow" ? 0 : w.type === "frame" ? 320 : 120
            } : w;
            if (z.type === "arrow") return z;
            const N = Ht(z);
            return { ...z, x: N.minX, y: N.minY, w: N.maxX - N.minX, h: N.maxY - N.minY };
          })), y(), k(/* @__PURE__ */ new Set([v.id])), S("select"), d({ kind: "none" });
          return;
        }
        if ((v.kind === "move" || v.kind === "resize" || v.kind === "rotate" || v.kind === "rotate-selection" || v.kind === "orthogonal-segment" || v.kind === "arrow-endpoint") && y(), v.kind === "move" && v.editOnReleaseId && h.type === "pointerup") {
          const b = r(h.clientX, h.clientY);
          Math.hypot(b.x - v.startX, b.y - v.startY) * n.current.z <= Is && a(v.editOnReleaseId);
        }
        d({ kind: "none" });
      }
    };
    return window.addEventListener("pointerup", g), window.addEventListener("pointercancel", g), () => {
      window.removeEventListener("pointerup", g), window.removeEventListener("pointercancel", g);
    };
  }, [
    d,
    n,
    u,
    c,
    y,
    e,
    S,
    t,
    k,
    f,
    m,
    a,
    x,
    s,
    i,
    o,
    r,
    p
  ]);
}
function Cr() {
  return typeof navigator > "u" ? !1 : /iPad|iPhone|iPod/.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
}
function vr(t) {
  let e = [];
  if (!Cr() && typeof t.getCoalescedEvents == "function")
    try {
      e = t.getCoalescedEvents();
    } catch {
    }
  return [...e, t].filter((n) => Number.isFinite(n.clientX) && Number.isFinite(n.clientY));
}
function rl({
  objectSnapEnabled: t,
  containerRef: e,
  pointers: n,
  interactionRef: r,
  cameraRef: o,
  shapesRef: i,
  setCamera: a,
  setShapes: s,
  setEraserPos: x,
  setGuides: m,
  applyInteraction: d,
  selectNow: k,
  expandToGroups: f,
  toPage: y,
  drawing: p
}) {
  It(() => {
    const S = (u) => {
      var h, v;
      if (!n.current.has(u.pointerId)) return;
      n.current.set(u.pointerId, { x: u.clientX, y: u.clientY });
      const c = r.current;
      if (c.kind === "none") return;
      const l = o.current;
      if (c.kind === "pinch") {
        if (n.current.size < 2) return;
        const [M, $] = [...n.current.values()], b = Math.hypot($.x - M.x, $.y - M.y) || 1, w = (M.x + $.x) / 2, z = (M.y + $.y) / 2, N = (h = e.current) == null ? void 0 : h.getBoundingClientRect();
        if (!N) return;
        const X = Math.min(zs, Math.max(Cs, c.startZoom * (b / c.startDist))), C = c.camX + (c.startMidX - N.left) / c.startZoom, L = c.camY + (c.startMidY - N.top) / c.startZoom;
        a({ x: C - (w - N.left) / X, y: L - (z - N.top) / X, z: X });
        return;
      }
      if (c.kind === "pan") {
        a({
          x: c.camX - (u.clientX - c.startX) / l.z,
          y: c.camY - (u.clientY - c.startY) / l.z,
          z: l.z
        });
        return;
      }
      const g = y(u.clientX, u.clientY);
      if (c.kind === "erasing") {
        const M = vr(u).map((w) => y(w.clientX, w.clientY)), $ = [{ x: c.lastX, y: c.lastY }, ...M];
        s((w) => {
          let z = w;
          for (let N = 1; N < $.length; N++)
            z = Mr(z, $[N - 1], $[N], c.radius, l.z, c);
          return z;
        });
        const b = M.at(-1);
        b && (x(b), d({ ...c, lastX: b.x, lastY: b.y }));
        return;
      }
      if (c.kind === "connect") {
        const M = i.current, $ = new Map(M.map((w) => [w.id, w])), b = [...M].reverse().find((w) => w.id !== c.fromId && kn.includes(w.type) && De(w, g.x, g.y, l.z, $, M));
        d({ ...c, toX: g.x, toY: g.y, hoverId: (b == null ? void 0 : b.id) ?? null });
        return;
      }
      if (c.kind === "bend") {
        const M = i.current, $ = M.find((D) => D.id === c.id);
        if (!$) return;
        const b = Vt($, new Map(M.map((D) => [D.id, D])), M), w = b.end.x - b.start.x, z = b.end.y - b.start.y, N = Math.hypot(w, z) || 1, X = (b.start.x + b.end.x) / 2, C = (b.start.y + b.end.y) / 2, L = (g.x - X) * (-z / N) + (g.y - C) * (w / N);
        s((D) => D.map((F) => F.id === c.id ? { ...F, bend: L } : F));
        return;
      }
      if (c.kind === "orthogonal-segment") {
        const M = i.current, $ = M.find((L) => L.id === c.id);
        if (!$) return;
        const b = Vt($, new Map(M.map((L) => [L.id, L])), M), w = b.routing === "orthogonal" ? b.pathPoints : void 0;
        if (!w || w.length < 2) return;
        const z = w[c.segmentIndex], N = w[c.segmentIndex + 1];
        if (!z || !N) return;
        const X = z.x === N.x ? g.x : g.y, C = Ba(w, c.segmentIndex, X);
        s((L) => L.map((D) => D.id === c.id ? { ...D, routing: "orthogonal", orthogonalVariant: void 0, orthogonalWaypoints: C.slice(1, -1).map((F) => ({ x: F.x, y: F.y })) } : D));
        return;
      }
      if (c.kind === "arrow-endpoint") {
        const M = i.current, $ = M.find((C) => C.id === c.id);
        if (!$) return;
        const b = new Map(M.map((C) => [C.id, C])), w = Vt($, b, M), z = c.endpoint === "start" ? w.end : w.start, N = [...M].reverse().find((C) => C.id !== $.id && kn.includes(C.type) && De(C, g.x, g.y, l.z, b, M)), X = N ? $e(N, z.x, z.y) : { x: g.x, y: g.y };
        d({ ...c, hoverId: (N == null ? void 0 : N.id) ?? null }), s((C) => C.map((L) => {
          if (L.id !== $.id) return L;
          const D = c.endpoint === "start" ? X : z, F = c.endpoint === "end" ? X : z;
          return {
            ...L,
            x: D.x,
            y: D.y,
            w: F.x - D.x,
            h: F.y - D.y,
            fromId: c.endpoint === "start" ? N == null ? void 0 : N.id : L.fromId,
            toId: c.endpoint === "end" ? N == null ? void 0 : N.id : L.toId
          };
        }));
        return;
      }
      if (c.kind === "marquee") {
        d({ ...c, curX: g.x, curY: g.y });
        const M = Math.min(c.startX, g.x), $ = Math.max(c.startX, g.x), b = Math.min(c.startY, g.y), w = Math.max(c.startY, g.y), z = Math.min(c.screenStartX, u.clientX), N = Math.max(c.screenStartX, u.clientX), X = Math.min(c.screenStartY, u.clientY), C = Math.max(c.screenStartY, u.clientY), L = /* @__PURE__ */ new Map();
        (v = e.current) == null || v.querySelectorAll("[data-canvas-shape-id]").forEach((F) => {
          const H = F.dataset.canvasShapeId;
          H && L.set(H, F.getBoundingClientRect());
        });
        const D = i.current.filter((F) => {
          if (F.locked) return !1;
          const H = L.get(F.id);
          if (H)
            return H.right >= z && H.left <= N && H.bottom >= X && H.top <= C;
          const et = wt(F);
          return et.maxX >= M && et.minX <= $ && et.maxY >= b && et.minY <= w;
        }).map((F) => F.id);
        k(f(new Set(D)));
        return;
      }
      if (c.kind === "lasso") {
        const M = 2 / Math.max(l.z, 0.1);
        let $ = c.points;
        for (const b of vr(u)) {
          const w = y(b.clientX, b.clientY), z = $[$.length - 1];
          (!z || Math.hypot(w.x - z.x, w.y - z.y) >= M) && ($ = [...$, w]);
        }
        $ !== c.points && d({ ...c, points: $ });
        return;
      }
      if (c.kind === "move") {
        let M = g.x - c.startX, $ = g.y - c.startY;
        const b = c.origin;
        if (t) {
          const w = (() => {
            let X = 1 / 0, C = 1 / 0, L = -1 / 0, D = -1 / 0;
            return b.forEach((F) => {
              const H = wt({ ...F, x: F.x + M, y: F.y + $ });
              X = Math.min(X, H.minX), C = Math.min(C, H.minY), L = Math.max(L, H.maxX), D = Math.max(D, H.maxY);
            }), { minX: X, minY: C, maxX: L, maxY: D };
          })(), z = i.current.filter((X) => !b.has(X.id)), N = bs(w, z, l.z);
          M += N.dx, $ += N.dy, m(N.guides);
        } else
          m([]);
        s((w) => w.map((z) => {
          var X;
          const N = b.get(z.id);
          return N ? {
            ...z,
            x: N.x + M,
            y: N.y + $,
            points: (X = N.points) == null ? void 0 : X.map(([C, L]) => [C + M, L + $]),
            ...N.type === "arrow" && N.orthogonalWaypoints ? { orthogonalWaypoints: N.orthogonalWaypoints.map((C) => ({ x: C.x + M, y: C.y + $ })) } : {}
          } : z;
        }));
        return;
      }
      if (c.kind === "drawing") {
        if (c.pointerId !== u.pointerId) return;
        p.move(u);
        return;
      }
      if (c.kind === "creating") {
        s((M) => M.map(($) => $.id === c.id ? { ...$, w: g.x - c.startX, h: g.y - c.startY } : $));
        return;
      }
      if (c.kind === "rotate") {
        const M = i.current.find((z) => z.id === c.id);
        if (!M) return;
        const $ = Rt(M), b = Math.atan2(g.y - $.y, g.x - $.x);
        let w = c.startRotation + (b - c.startAngle);
        u.shiftKey && (w = Math.round(w / (Math.PI / 12)) * (Math.PI / 12)), s((z) => z.map((N) => N.id === c.id ? { ...N, rotation: w } : N));
        return;
      }
      if (c.kind === "rotate-selection") {
        const { pivot: M } = c;
        let $ = Math.atan2(g.y - M.y, g.x - M.x) - c.startAngle;
        u.shiftKey && ($ = Math.round($ / (Math.PI / 12)) * (Math.PI / 12));
        const b = new Set(c.ids), w = new Map(mr(c.start, b, $, M).filter((z, N) => z !== c.start[N]).map((z) => [z.id, z]));
        s((z) => z.map((N) => w.get(N.id) ?? N));
        return;
      }
      if (c.kind === "resize") {
        const { start: M, handle: $ } = c, b = wn(M, g.x, g.y);
        s((w) => w.map((z) => {
          if (z.id !== M.id) return z;
          let { x: N, y: X, w: C, h: L } = M;
          if ($.includes("e") && (C = Math.max(20, b.x - M.x)), $.includes("s") && (L = Math.max(20, b.y - M.y)), $.includes("w")) {
            const D = M.x + M.w;
            N = Math.min(b.x, D - 20), C = D - N;
          }
          if ($.includes("n")) {
            const D = M.y + M.h;
            X = Math.min(b.y, D - 20), L = D - X;
          }
          return { ...z, x: N, y: X, w: C, h: L, manualSize: z.type === "text" ? !0 : z.manualSize };
        }));
      }
    };
    return window.addEventListener("pointermove", S), () => {
      window.removeEventListener("pointermove", S);
    };
  }, [
    d,
    o,
    e,
    p,
    f,
    r,
    t,
    n,
    k,
    i,
    y
  ]);
}
function ol(t) {
  rl(t), nl(t);
}
const il = Math.PI * 2;
function Je(t, e) {
  return Math.hypot(t[0] - e[0], t[1] - e[1]);
}
function al(t) {
  let e = 0;
  for (let n = 1; n < t.length; n++) e += Je(t[n - 1], t[n]);
  return e;
}
function zr(t, e, n) {
  const r = n[0] - e[0], o = n[1] - e[1], i = r * r + o * o;
  if (i === 0) return Je(t, e);
  const a = Math.max(0, Math.min(1, ((t[0] - e[0]) * r + (t[1] - e[1]) * o) / i));
  return Math.hypot(t[0] - (e[0] + a * r), t[1] - (e[1] + a * o));
}
function yr(t, e) {
  if (t.length < 3) return [...t];
  let n = 0, r = 0;
  for (let a = 1; a < t.length - 1; a++) {
    const s = zr(t[a], t[0], t[t.length - 1]);
    s > n && (n = s, r = a);
  }
  if (n <= e) return [t[0], t[t.length - 1]];
  const o = yr(t.slice(0, r + 1), e), i = yr(t.slice(r), e);
  return [...o.slice(0, -1), ...i];
}
function Yo(t, e) {
  let n = 0;
  for (const r of t) {
    let o = 1 / 0;
    for (let i = 0; i < e.length; i++)
      o = Math.min(o, zr(r, e[i], e[(i + 1) % e.length]));
    n += o;
  }
  return n / t.length;
}
function or(t, e) {
  const n = [];
  for (let r = 0; r < t.length; r++) {
    const o = t[r], i = t[(r + 1) % t.length], a = Math.max(1, Math.ceil(Je(o, i) / e));
    for (let s = 0; s < a; s++) {
      const x = s / a;
      n.push([o[0] + (i[0] - o[0]) * x, o[1] + (i[1] - o[1]) * x]);
    }
  }
  return n.push([t[0][0], t[0][1]]), n;
}
function No(t, e, n, r, o) {
  const i = [];
  for (let a = 0; a <= o; a++) {
    const s = a / o * il;
    i.push([t + n * Math.cos(s), e + r * Math.sin(s)]);
  }
  return i;
}
function sl(t, e = 24) {
  const n = [];
  for (const b of t) {
    const w = n[n.length - 1];
    (!w || Je(w, b) > 0.01) && n.push(b);
  }
  if (n.length < 2) return null;
  let r = 1 / 0, o = 1 / 0, i = -1 / 0, a = -1 / 0;
  for (const [b, w] of n)
    r = Math.min(r, b), o = Math.min(o, w), i = Math.max(i, b), a = Math.max(a, w);
  const s = i - r, x = a - o, m = Math.hypot(s, x);
  if (m < e) return null;
  const d = n[0], k = n[n.length - 1], f = al(n), y = Je(d, k);
  if (y >= m * 0.8 && Math.max(...n.map((w) => zr(w, d, k))) <= Math.max(3, y * 0.07) && f <= y * 1.15)
    return { kind: "line", points: [[d[0], d[1]], [k[0], k[1]]] };
  if (y > Math.max(m * 0.25, 12) || n.length < 8) return null;
  const p = (r + i) / 2, S = (o + a) / 2, u = Math.max(s / 2, 1), c = Math.max(x / 2, 1);
  let l = 0;
  for (const [b, w] of n) {
    const z = Math.hypot((b - p) / u, (w - S) / c);
    l += Math.abs(z - 1) * Math.min(u, c);
  }
  l /= n.length;
  const g = [...n.slice(0, -1), d], h = yr(g, m * 0.09).slice(0, -1), v = h.length, M = v >= 3 ? Yo(n, h) : 1 / 0, $ = Math.max(2, m / 60);
  if (v >= 3 && v <= 6 && M < l * 0.8 && M <= m * 0.05) {
    if (v === 4) {
      const b = [[r, o], [i, o], [i, a], [r, a]];
      return Yo(n, b) <= m * 0.06 ? { kind: "rectangle", points: or(b, $) } : { kind: "rectangle", points: or(h, $) };
    }
    return { kind: v === 3 ? "triangle" : "polygon", points: or(h, $) };
  }
  if (l <= Math.min(u, c) * 0.18 + 2) {
    const b = Math.abs(u - c) <= Math.max(u, c) * 0.15, w = (u + c) / 2;
    return b ? { kind: "circle", points: No(p, S, w, w, 72) } : { kind: "ellipse", points: No(p, S, u, c, 72) };
  }
  return null;
}
const cl = 550, ll = 6, ul = 28;
function dl(t) {
  const e = lt(t);
  e.current = t;
  const n = lt([]), r = lt([]), o = lt(null), i = lt(null), a = lt(null), s = lt(null), x = ne(() => {
    const m = () => {
      s.current !== null && clearTimeout(s.current), s.current = null;
    }, d = () => {
      var M;
      s.current = null;
      const c = e.current, l = a.current, g = c.activeDrawRef.current;
      if (!c.holdToShape || !l || l.snapped || (g == null ? void 0 : g.id) !== l.shapeId || !g.points) return;
      y(), p();
      const h = Math.max(c.cameraRef.current.z, 0.1), v = sl(g.points, ul / h);
      if (v) {
        if (l.snapped = !0, g.pressures && g.pressures.length > 0) {
          const $ = g.pressures.reduce((b, w) => b + w, 0) / g.pressures.length;
          g.pressures = v.points.map(() => $);
        }
        g.points = v.points, f(), (M = c.onShapeRecognized) == null || M.call(c, v.kind);
      }
    }, k = (c, l) => {
      const g = a.current;
      !e.current.holdToShape || !g || g.snapped || g.anchor && Math.hypot(c - g.anchor.x, l - g.anchor.y) <= ll || (g.anchor = { x: c, y: l }, m(), s.current = setTimeout(d, cl));
    }, f = () => {
      const c = e.current;
      $n(
        c.liveStrokeCanvasRef.current,
        c.pendingDrawsRef.current,
        c.activeDrawRef.current,
        c.cameraRef.current,
        window.devicePixelRatio || 1
      );
    }, y = () => {
      o.current !== null && cancelAnimationFrame(o.current), o.current = null;
    }, p = () => {
      var v;
      const c = e.current, l = c.activeDrawRef.current, g = n.current.splice(0), h = r.current.splice(0);
      (l == null ? void 0 : l.id) === ((v = a.current) == null ? void 0 : v.shapeId) && (l != null && l.points) && Io(
        l.points,
        g,
        c.cameraRef.current.z,
        l.type === "draw" ? l.inkStyle : void 0,
        l.pressures,
        h
      );
    }, S = () => {
      i.current = null;
      const c = e.current, l = c.pendingDrawsRef.current.filter((g) => !c.queuedDrawIdsRef.current.has(g.id));
      if (l.length !== 0) {
        for (const g of l) c.queuedDrawIdsRef.current.add(g.id);
        c.commitDrawBatch(l);
      }
    };
    return {
      start(c, l) {
        y(), n.current = [], r.current = [], m(), a.current = { shapeId: c.id, pointerId: l.pointerId, raw: !1, anchor: null, snapped: !1 }, e.current.activeDrawRef.current = c, e.current.applyInteraction({ kind: "drawing", id: c.id, pointerId: l.pointerId }), Number.isFinite(l.clientX) && Number.isFinite(l.clientY) && k(l.clientX, l.clientY), f();
      },
      move(c) {
        const l = e.current, g = a.current, h = l.activeDrawRef.current;
        if (!(!g || g.pointerId !== c.pointerId || (h == null ? void 0 : h.id) !== g.shapeId || !h.points || l.interactionRef.current.kind !== "drawing")) {
          if (c.type === "pointerrawupdate") {
            if (Cr()) return;
            g.raw = !0;
          } else if (g.raw)
            return;
          if (!g.snapped) {
            if (c.shiftKey) {
              y(), n.current = [], r.current = [];
              const v = l.toPage(c.clientX, c.clientY);
              h.points = [h.points[0], [v.x, v.y]], h.pressures && (h.pressures = [h.pressures[0], h.pressures[h.pressures.length - 1]]), f();
              return;
            }
            for (const v of vr(c)) {
              const M = l.toPage(v.clientX, v.clientY);
              n.current.push([M.x, M.y]), r.current.push(v.pointerType === "pen" && v.pressure > 0 ? v.pressure : Number.NaN);
            }
            Number.isFinite(c.clientX) && Number.isFinite(c.clientY) && k(c.clientX, c.clientY), o.current === null && (o.current = requestAnimationFrame(() => {
              o.current = null, p(), f();
            }));
          }
        }
      },
      finish: (c, l = !1) => {
        const g = a.current;
        if (c && (g == null ? void 0 : g.pointerId) !== c.pointerId) return;
        const h = e.current;
        m(), y(), g != null && g.snapped && (n.current = []), g != null && g.snapped && (r.current = []), p();
        const v = h.activeDrawRef.current;
        if (g && (v == null ? void 0 : v.id) === g.shapeId && v.points) {
          if (!g.snapped && (c == null ? void 0 : c.type) === "pointerup" && Number.isFinite(c.clientX) && Number.isFinite(c.clientY)) {
            const M = h.toPage(c.clientX, c.clientY);
            Io(
              v.points,
              [[M.x, M.y]],
              h.cameraRef.current.z,
              v.type === "draw" ? v.inkStyle : void 0,
              v.pressures,
              [Number.NaN]
            );
          }
          h.pendingDrawsRef.current.push(Jc(v)), h.activeDrawRef.current = null, h.pointers.current.delete(g.pointerId), h.interactionRef.current.kind === "drawing" && h.applyInteraction({ kind: "none" }), f();
        }
        a.current = null, l ? (i.current !== null && cancelAnimationFrame(i.current), S()) : i.current === null && (i.current = requestAnimationFrame(S));
      },
      cancel() {
        var g;
        m(), y(), n.current = [], r.current = [];
        const c = e.current, l = a.current;
        l && ((g = c.activeDrawRef.current) == null ? void 0 : g.id) === l.shapeId && (c.activeDrawRef.current = null, c.pointers.current.delete(l.pointerId), c.interactionRef.current.kind === "drawing" && c.applyInteraction({ kind: "none" }), f()), a.current = null;
      }
    };
  }, []);
  return It(() => {
    const m = t.containerRef.current, d = (p) => {
      p.target === m && e.current.pointers.current.has(p.pointerId) && !(m != null && m.hasPointerCapture(p.pointerId)) && x.finish(p);
    }, k = () => {
      x.finish(void 0, !0);
      const p = e.current;
      p.interactionRef.current.kind === "pinch" && p.applyInteraction({ kind: "none" }), p.interactionRef.current.kind === "none" && p.pointers.current.clear();
    }, f = () => {
      document.visibilityState === "hidden" && k();
    }, y = (p) => {
      p.key === "Escape" && a.current && p.target instanceof Node && (m != null && m.contains(p.target)) && (p.preventDefault(), x.cancel());
    };
    return window.addEventListener("pointerrawupdate", x.move), window.addEventListener("blur", k), window.addEventListener("keydown", y), document.addEventListener("visibilitychange", f), m == null || m.addEventListener("lostpointercapture", d), () => {
      window.removeEventListener("pointerrawupdate", x.move), window.removeEventListener("blur", k), window.removeEventListener("keydown", y), document.removeEventListener("visibilitychange", f), m == null || m.removeEventListener("lostpointercapture", d), o.current !== null && cancelAnimationFrame(o.current), i.current !== null && cancelAnimationFrame(i.current), s.current !== null && clearTimeout(s.current), s.current = null, o.current = null, i.current = null, n.current = [], a.current = null;
    };
  }, [x, t.containerRef]), x;
}
function hl({ containerRef: t, penModeRef: e, toolRef: n }) {
  It(() => {
    const r = t.current;
    if (!r) return;
    const o = r.ownerDocument, i = o.defaultView, a = /* @__PURE__ */ new Set(), s = (d) => {
      const k = Array.from(d.changedTouches), f = d.type !== "touchstart" && k.some((l) => a.has(l.identifier));
      if (d.type !== "touchstart")
        for (const l of k) a.delete(l.identifier);
      if (d.type === "touchcancel") return;
      const y = d.target instanceof Element ? d.target : null;
      if (y != null && y.closest("button, input, textarea, select, a, [data-canvas-inspector], [data-canvas-pen-palette]")) return;
      const p = n.current, S = p === "draw" || p === "highlighter" || p === "eraser", u = k.some((l) => l.touchType === "stylus"), c = d.type === "touchstart" && Cr() && p !== "note" && p !== "text" && !(y != null && y.closest('[contenteditable="true"]')) && k.some((l) => {
        const g = l.radiusX || 0;
        return l.clientX - g < 10 || l.clientX + g > ((i == null ? void 0 : i.innerWidth) ?? 1 / 0) - 10;
      });
      if (!(!f && !e.current && !S && !u && !c)) {
        if (d.type === "touchstart")
          for (const l of k)
            Number.isFinite(l.identifier) && a.add(l.identifier);
        d.cancelable && d.preventDefault();
      }
    }, x = (d) => {
      const k = d.target instanceof Node && r.contains(d.target), f = o.activeElement && r.contains(o.activeElement);
      (k || f) && d.cancelable && d.preventDefault();
    }, m = { passive: !1, capture: !0 };
    for (const d of ["touchstart", "touchend", "touchcancel"])
      r.addEventListener(d, s, m);
    for (const d of ["gesturestart", "gesturechange", "gestureend"])
      o.addEventListener(d, x, m);
    return () => {
      for (const d of ["touchstart", "touchend", "touchcancel"])
        r.removeEventListener(d, s, !0);
      for (const d of ["gesturestart", "gesturechange", "gestureend"])
        o.removeEventListener(d, x, !0);
    };
  }, [t, e, n]);
}
const fl = {
  line: "직선",
  circle: "원",
  ellipse: "타원",
  triangle: "삼각형",
  rectangle: "사각형",
  polygon: "다각형"
};
function pl({
  containerRef: t,
  editorRef: e,
  pointers: n,
  interactionRef: r,
  editingIdRef: o,
  cameraRef: i,
  shapesRef: a,
  selectedRef: s,
  toolRef: x,
  penModeRef: m,
  activeColorRef: d,
  drawColorRef: k,
  drawCustomColorRef: f,
  drawStrokeWidth: y,
  drawInkStyle: p,
  eraserSettings: S,
  holdToShape: u = !1,
  objectSnapEnabled: c,
  camera: l,
  shapes: g,
  selected: h,
  isSpaceDown: v,
  textualTypes: M,
  setCamera: $,
  setShapes: b,
  setEditingId: w,
  setEraserPos: z,
  setGuides: N,
  setAnnouncement: X,
  applyInteraction: C,
  selectNow: L,
  beginHistory: D,
  endHistory: F,
  cancelHistory: H,
  commit: et,
  onToolChange: O,
  expandToGroups: W,
  toPage: _,
  createId: U,
  liveStrokeCanvasRef: j,
  activeDrawRef: T,
  pendingDrawsRef: G,
  queuedDrawIdsRef: q,
  commitDrawBatch: J,
  setIsPenMode: it
}) {
  hl({ containerRef: t, penModeRef: m, toolRef: x });
  const Q = dl({
    containerRef: t,
    pointers: n,
    interactionRef: r,
    cameraRef: i,
    toPage: _,
    applyInteraction: C,
    liveStrokeCanvasRef: j,
    activeDrawRef: T,
    pendingDrawsRef: G,
    queuedDrawIdsRef: q,
    commitDrawBatch: J,
    holdToShape: u,
    onShapeRecognized: (P) => X(`도형으로 바꿈: ${fl[P]}`)
  }), E = el({
    drawing: Q,
    containerRef: t,
    editorRef: e,
    pointers: n,
    interactionRef: r,
    editingIdRef: o,
    cameraRef: i,
    shapesRef: a,
    selectedRef: s,
    toolRef: x,
    penModeRef: m,
    activeColorRef: d,
    drawColorRef: k,
    drawCustomColorRef: f,
    drawStrokeWidth: y,
    drawInkStyle: p,
    eraserSettings: S,
    camera: l,
    shapes: g,
    selected: h,
    isSpaceDown: v,
    textualTypes: M,
    setShapes: b,
    setEditingId: w,
    applyInteraction: C,
    selectNow: L,
    beginHistory: D,
    cancelHistory: H,
    commit: et,
    onToolChange: O,
    expandToGroups: W,
    toPage: _,
    createId: U,
    liveStrokeCanvasRef: j,
    activeDrawRef: T,
    pendingDrawsRef: G,
    setIsPenMode: it
  });
  return ol({
    objectSnapEnabled: c,
    drawing: Q,
    containerRef: t,
    pointers: n,
    interactionRef: r,
    cameraRef: i,
    shapesRef: a,
    setCamera: $,
    setShapes: b,
    setEditingId: w,
    setEraserPos: z,
    setGuides: N,
    setAnnouncement: X,
    applyInteraction: C,
    selectNow: L,
    endHistory: F,
    commit: et,
    onToolChange: O,
    expandToGroups: W,
    toPage: _,
    createId: U
  }), E;
}
function xl(t) {
  jc(t);
  const e = ne(() => ({
    get current() {
      return t.toolRef.current === "highlighter" ? "draw" : t.toolRef.current;
    },
    set current(n) {
      t.toolRef.current = n;
    }
  }), [t.toolRef]);
  return Gc({ ...t, toolRef: e }), pl(t);
}
function ml({
  isDarkMode: t,
  tool: e,
  isSpaceDown: n,
  interaction: r,
  zoom: o
}) {
  const i = n || r.kind === "pan" ? "grabbing" : e === "hand" ? "grab" : e === "draw" || e === "lasso" ? "crosshair" : e === "eraser" ? "cell" : e === "select" ? "default" : "crosshair", a = t ? ot.gridDark : ot.gridLight, s = 40 * o;
  return { cursor: i, gridColor: a, gridSize: s, strokeColorOf: (m) => m.strokeColor ? Qe(m) : m.color ? yt[m.color].border : t ? "var(--canvas-slate-200)" : ot.ink };
}
const ke = { width: 180, height: 120 };
function gl({ shapes: t, camera: e, isDarkMode: n, viewSize: r, onCenter: o }) {
  const i = lt(null), a = lt(!1), s = (c) => {
    const l = wt(c);
    return { x: l.minX, y: l.minY, width: l.maxX - l.minX, height: l.maxY - l.minY };
  }, x = t.length > 0 ? t.map(s).reduce((c, l) => ({
    x: Math.min(c.x, l.x),
    y: Math.min(c.y, l.y),
    width: Math.max(c.x + c.width, l.x + l.width) - Math.min(c.x, l.x),
    height: Math.max(c.y + c.height, l.y + l.height) - Math.min(c.y, l.y)
  })) : { x: 0, y: 0, width: 0, height: 0 }, m = {
    x: e.x,
    y: e.y,
    width: r.width / e.z,
    height: r.height / e.z
  }, d = pa(x, m, ke), k = (c) => {
    const l = i.current;
    if (!l) return null;
    const g = l.getBoundingClientRect(), h = g.width > 0 ? ke.width / g.width : 1, v = g.height > 0 ? ke.height / g.height : 1;
    return d.toWorld({
      x: (c.clientX - g.left) * h,
      y: (c.clientY - g.top) * v
    });
  }, f = (c) => {
    c.stopPropagation(), c.preventDefault(), a.current = !0;
    try {
      c.currentTarget.setPointerCapture(c.pointerId);
    } catch {
    }
    const l = k(c);
    l && o(l);
  }, y = (c) => {
    if (!a.current) return;
    c.stopPropagation();
    const l = k(c);
    l && o(l);
  }, p = (c) => {
    c.stopPropagation(), a.current = !1;
  }, S = d.toMinimap(m);
  return /* @__PURE__ */ I(
    "div",
    {
      ref: i,
      "data-canvas-minimap": "true",
      role: "presentation",
      className: `absolute z-30 border rounded-lg overflow-hidden shadow-md cursor-crosshair ${n ? "bg-slate-900/90 border-slate-700" : "bg-white/90 border-slate-300"}`,
      style: { right: 12, bottom: 12, width: ke.width, height: ke.height },
      onPointerDown: f,
      onPointerMove: y,
      onPointerUp: p,
      onClick: (c) => c.stopPropagation(),
      children: /* @__PURE__ */ R("svg", { width: ke.width, height: ke.height, className: "block", children: [
        t.map((c) => {
          const l = s(c), g = d.toMinimap(l), h = c.color ? yt[c.color].bg : ot.marqueeFill;
          return /* @__PURE__ */ I(
            "rect",
            {
              "data-canvas-minimap-shape": c.id,
              x: g.x,
              y: g.y,
              width: Math.max(1.5, g.width),
              height: Math.max(1.5, g.height),
              fill: h,
              stroke: n ? "#475569" : "#94a3b8",
              strokeWidth: 0.5,
              rx: 1
            },
            c.id
          );
        }),
        /* @__PURE__ */ I(
          "rect",
          {
            "data-canvas-minimap-view": "true",
            x: S.x,
            y: S.y,
            width: Math.max(2, S.width),
            height: Math.max(2, S.height),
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
  t.setAttribute("data-invoicex-canvas", ""), t.textContent = Wa, document.head.appendChild(t);
}
const Me = 0.1, oe = 4, Po = ["note", "card", "text", "rect", "ellipse", "triangle", "diamond", "hexagon", "star", "frame", "arrow"];
function $i(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function Eo(t, e, n) {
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
        return $i(r);
    }
  });
}
function ir(t, e, n) {
  return t.map((r) => e.has(r.id) && r.type === "draw" && !r.locked ? { ...r, ...n } : r);
}
function vl(t, e) {
  const n = Math.min(...t.map((s) => s.x)), r = Math.min(...t.map((s) => s.y)), o = Math.max(...t.map((s) => s.x + s.w)), i = Math.max(...t.map((s) => s.y + s.h)), a = Math.max(1, e.split(`
`).length);
  return { x: n, y: r, w: Math.max(120, o - n), h: Math.max(44, Math.min(i - r, a * 40)) };
}
function ar(t = "s") {
  return `${t}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}
const Sl = aa(function({
  boardIdentity: e = "standalone",
  isDarkMode: n,
  tool: r,
  activeColor: o,
  defaultActiveColor: i,
  onActiveColorChange: a,
  drawStrokeWidth: s,
  onDrawStrokeWidthChange: x,
  onToolChange: m,
  onDirty: d,
  onZoomChange: k,
  onSelectionChange: f,
  shapes: y,
  onShapesChange: p,
  peerCursors: S,
  onLocalCursor: u,
  renderDiagram: c,
  onRecognizeHandwriting: l,
  drawInkStyle: g,
  onDrawInkStyleChange: h,
  objectSnapEnabled: v,
  onObjectSnapEnabledChange: M,
  showGrid: $,
  onShowGridChange: b,
  showMinimap: w,
  onShowMinimapChange: z
}, N) {
  var Fr, Or, Wr, _r;
  const {
    drawInkStyle: X,
    objectSnapEnabled: C,
    showGrid: L,
    minimapEnabled: D,
    eraserSettings: F,
    holdToShape: H,
    selectInkStyle: et,
    selectObjectSnap: O,
    selectMinimap: W,
    selectEraserSettings: _,
    selectHoldToShape: U
  } = vc({
    drawInkStyle: g,
    onDrawInkStyleChange: h,
    objectSnapEnabled: v,
    onObjectSnapEnabledChange: M,
    showGrid: $,
    onShowGridChange: b,
    showMinimap: w,
    onShowMinimapChange: z
  }), {
    containerRef: j,
    editorRef: T,
    setLocalShapes: G,
    controlled: q,
    shapes: J,
    setShapes: it,
    camera: Q,
    setCamera: E,
    cameraRef: P,
    selected: Z,
    selectedRef: Y,
    editingId: B,
    setEditingId: tt,
    editingIdRef: ft,
    interaction: bt,
    interactionRef: gt,
    applyInteraction: at,
    isSpaceDown: mt,
    setIsSpaceDown: nt,
    guides: Ot,
    setGuides: ge,
    announcement: Ce,
    setAnnouncement: xt,
    showInspectorPalette: ie,
    setShowInspectorPalette: ze,
    eraserPos: ae,
    setEraserPos: Ct,
    isPenMode: Xt,
    setIsPenMode: Tt,
    penModeRef: Et,
    setActiveColor: Ut,
    activeColorRef: Bt,
    drawColor: Ie,
    setDrawColor: kt,
    drawColorRef: qt,
    drawCustomColorRef: Kt,
    drawCustomColor: se,
    setDrawCustomColor: tn,
    drawStrokeWidth: Xe,
    setDrawStrokeWidth: ve,
    installedFontFamilies: en,
    pointers: Ye,
    past: Pn,
    future: nn,
    selectNow: Zt,
    commit: Yt,
    deleteSelection: En,
    beginHistory: rn,
    endHistory: _e,
    cancelHistory: Tn,
    toPage: on,
    viewportCentre: an,
    expandToGroups: Ln,
    toolRef: sn,
    shapesRef: vt,
    liveStrokeCanvasRef: ce,
    activeDrawRef: ye,
    pendingDrawsRef: K,
    queuedDrawIdsRef: rt,
    commitDrawBatch: st
  } = Mc({
    boardIdentity: e,
    tool: r,
    activeColor: o,
    defaultActiveColor: i,
    onActiveColorChange: a,
    controlledShapes: y,
    onShapesChange: p,
    onDirty: d,
    defaultDrawStrokeWidth: s
  }), dt = ht.useRef(s);
  ht.useEffect(() => {
    s === void 0 || dt.current === s || (dt.current = s, ve(s));
  }, [s, ve]);
  const Gt = ht.useRef(x);
  Gt.current = x, ht.useEffect(() => {
    var A;
    (A = Gt.current) == null || A.call(Gt, Xe);
  }, [Xe]);
  const le = ht.useRef(null), [Ae, Ir] = ht.useState(!1), [Dn, Ci] = ht.useState(""), [Fn, On] = ht.useState(-1), Xr = ht.useRef(null), He = ht.useMemo(() => Oc(J, Dn), [J, Dn]);
  ht.useEffect(() => {
    var A;
    Ae && ((A = Xr.current) == null || A.focus());
  }, [Ae]);
  const ue = () => {
    var ct;
    const A = (ct = j.current) == null ? void 0 : ct.getBoundingClientRect();
    return { width: (A == null ? void 0 : A.width) ?? 0, height: (A == null ? void 0 : A.height) ?? 0 };
  }, Yr = ht.useCallback((A, ct) => {
    if (ct.length === 0) return;
    const V = (A % ct.length + ct.length) % ct.length;
    On(V);
    const pt = ct[V];
    Zt(/* @__PURE__ */ new Set([pt]));
    const St = vt.current.find((Ke) => Ke.id === pt);
    if (!St) return;
    const { width: Wt, height: Lt } = ue();
    if (Wt <= 0 || Lt <= 0) return;
    const Mt = wt(St), zt = Math.min(
      1,
      P.current.z,
      Math.max(Me, Math.min(Wt / (Mt.maxX - Mt.minX + 160), Lt / (Mt.maxY - Mt.minY + 160)))
    );
    E(rr(
      { x: (Mt.minX + Mt.maxX) / 2, y: (Mt.minY + Mt.maxY) / 2 },
      Wt,
      Lt,
      zt
    )), xt(`${pt}로 이동`);
  }, [P, Zt, xt, E, vt]), zi = ht.useCallback((A) => {
    Yr(Fn + A, He);
  }, [Fn, He, Yr]), Nr = ht.useCallback(() => {
    var A;
    Ir(!1), (A = j.current) == null || A.focus();
  }, [j]), Wn = ht.useCallback(() => {
    const A = mn(vt.current), { width: ct, height: V } = ue();
    !A || ct <= 0 || V <= 0 || E(Ue(A, ct, V, Me, oe));
  }, [E, vt]), _n = ht.useCallback(() => {
    const A = Y.current, ct = mn(vt.current.filter((St) => A.has(St.id))), { width: V, height: pt } = ue();
    !ct || V <= 0 || pt <= 0 || E(Ue(ct, V, pt, Me, oe));
  }, [Y, E, vt]), An = ht.useCallback(() => {
    const { width: A, height: ct } = ue(), V = P.current, pt = V.x + A / 2 / V.z, St = V.y + ct / 2 / V.z;
    E({ x: pt - A / 2 / oe, y: St - ct / 2 / oe, z: oe });
  }, [P, E]), Ii = ht.useCallback((A) => {
    const ct = Y.current, V = vt.current, { width: pt, height: St } = ue();
    if (V.length === 0 || pt <= 0 || St <= 0) return;
    const Wt = Ue(mn(V), pt, St, Me, oe).z, Lt = mn(V.filter((Ke) => ct.has(Ke.id))), Mt = Lt ? Ue(Lt, pt, St, Me, oe).z : null, zt = xa(P.current.z, Wt, Mt, A);
    zt && (zt === "all" ? Wn() : zt === "selection" ? _n() : An());
  }, [P, Wn, _n, Y, vt, An]), Xi = ht.useCallback((A) => {
    const ct = vt.current.find((Wt) => Wt.id === A), { width: V, height: pt } = ue();
    if (!ct || V <= 0 || pt <= 0) return;
    const St = wt(ct);
    Fc(St, P.current, V, pt) || E(rr(
      { x: (St.minX + St.maxX) / 2, y: (St.minY + St.maxY) / 2 },
      V,
      pt,
      P.current.z
    ));
  }, [P, E, vt]), Yi = ht.useCallback((A) => {
    const { width: ct, height: V } = ue();
    ct <= 0 || V <= 0 || E(rr(A, ct, V, P.current.z));
  }, [P, E]), Pr = ht.useRef(void 0);
  Pr.current = {
    openFind: () => {
      On(-1), Ir(!0);
    },
    fitAll: Wn,
    fitSelection: _n,
    zoomMax: An,
    smartZoom: Ii,
    revealShape: Xi
  }, ee(() => {
    const A = ce.current, ct = j.current;
    if (!A || !ct) return;
    const V = () => {
      const St = Qc(A, ct.clientWidth, ct.clientHeight, window.devicePixelRatio || 1), Wt = new Set(J.map((Lt) => Lt.id));
      K.current = K.current.filter((Lt) => !Wt.has(Lt.id));
      for (const Lt of Wt) rt.current.delete(Lt);
      $n(A, K.current, ye.current, P.current, St);
    };
    if (V(), typeof ResizeObserver > "u")
      return window.addEventListener("resize", V), () => window.removeEventListener("resize", V);
    const pt = new ResizeObserver(V);
    return pt.observe(ct), window.addEventListener("resize", V), () => {
      pt.disconnect(), window.removeEventListener("resize", V);
    };
  }, [ye, Q, P, j, ce, K, rt, J]);
  const Hn = Dc({
    containerRef: j,
    shapesRef: vt,
    clipboardRef: le,
    selectedRef: Y,
    commit: Yt,
    deleteSelection: En,
    selectNow: Zt,
    setAnnouncement: xt,
    createId: ar,
    viewportCentre: an
  }), {
    inspectorSelection: cn,
    inspectorShape: Be,
    hoveredShapeId: Ni,
    onContainerPointerMove: Pi,
    onContainerPointerLeave: Ei
  } = Sc({
    containerRef: j,
    camera: Q,
    interactionRef: gt,
    toolRef: sn,
    pointers: Ye,
    shapesRef: vt,
    setCamera: E,
    minZoom: Me,
    maxZoom: oe,
    shapes: J,
    selected: Z,
    editingId: B,
    textualTypes: Po,
    onZoomChange: k,
    onSelectionChange: f,
    onLocalCursor: u,
    toPage: on
  }), [Er, Bn] = ht.useState(!1);
  ht.useEffect(() => {
    Be || Bn(!1);
  }, [Be]);
  const Kn = ht.useCallback((A) => {
    const ct = new Set(Y.current);
    ct.size !== 0 && Yt((V) => Eo(V, ct, A));
  }, [Yt, Y]), Ti = ht.useCallback((A) => {
    ve(A), Kn(A);
  }, [Kn]), Li = ht.useCallback((A) => {
    kt(A);
    const ct = new Set(
      vt.current.filter((V) => V.type === "draw" && Y.current.has(V.id)).map((V) => V.id)
    );
    ct.size > 0 && Yt((V) => ir(V, ct, { color: A, strokeColor: void 0 }));
  }, [Yt, Y, kt, vt]), Di = ht.useCallback((A) => {
    tn(A);
    const ct = new Set(
      vt.current.filter((V) => V.type === "draw" && Y.current.has(V.id)).map((V) => V.id)
    );
    ct.size > 0 && Yt((V) => ir(V, ct, { strokeColor: A }));
  }, [Yt, Y, tn, vt]), [jn, Tr] = ht.useState(!1), Fi = ht.useCallback(async () => {
    if (!l || jn) return;
    const A = new Set(vt.current.filter((V) => V.type === "draw" && !V.locked && Y.current.has(V.id)).map((V) => V.id));
    if (A.size === 0) return;
    const ct = vt.current.filter((V) => A.has(V.id));
    Tr(!0), xt("손글씨 인식 중…");
    try {
      const V = await gr(() => Si(vt.current, A, !1));
      if (!V) {
        xt("손글씨 이미지를 만들지 못했습니다");
        return;
      }
      const pt = (await l(V)).trim();
      if (!pt) {
        xt("인식된 글자가 없습니다");
        return;
      }
      const St = { id: ar(), type: "text", ...vl(ct, pt), text: pt };
      Yt((Wt) => [...Wt.filter((Lt) => !A.has(Lt.id)), St]), Zt(/* @__PURE__ */ new Set([St.id])), xt("글자로 변환됨");
    } catch {
      xt("손글씨를 인식하지 못했습니다");
    } finally {
      Tr(!1);
    }
  }, [Yt, l, jn, Zt, Y, xt, vt]), {
    onPointerDown: Oi,
    onResizeHandleDown: Wi,
    onRotateHandleDown: _i,
    onSelectionRotateHandleDown: Ai,
    onConnectHandleDown: Hi,
    onBendHandleDown: Bi,
    onOrthogonalSegmentHandleDown: Ki,
    onArrowEndpointDown: ji
  } = xl({
    ref: N,
    containerRef: j,
    viewActionsRef: Pr,
    editorRef: T,
    pointers: Ye,
    interactionRef: gt,
    cameraRef: P,
    shapesRef: vt,
    toolRef: sn,
    penModeRef: Et,
    activeColorRef: Bt,
    drawColorRef: qt,
    drawCustomColorRef: Kt,
    setDrawColor: kt,
    setActiveColor: Ut,
    drawStrokeWidth: Xe,
    drawInkStyle: X,
    eraserSettings: F,
    holdToShape: H,
    objectSnapEnabled: C,
    setSelectedStrokeWidth: Kn,
    camera: Q,
    shapes: J,
    selected: Z,
    isSpaceDown: mt,
    setCamera: E,
    setShapes: it,
    setEditingId: tt,
    setEraserPos: Ct,
    setGuides: ge,
    setAnnouncement: xt,
    applyInteraction: at,
    selectNow: Zt,
    selectionActions: Hn,
    past: Pn,
    future: nn,
    beginHistory: rn,
    endHistory: _e,
    cancelHistory: Tn,
    commit: Yt,
    deleteSelection: En,
    onDirty: d,
    onToolChange: m,
    controlled: q,
    isDarkMode: n,
    minZoom: Me,
    maxZoom: oe,
    textualTypes: Po,
    selectedRef: Y,
    editingIdRef: ft,
    setIsSpaceDown: nt,
    viewportCentre: an,
    setLocalShapes: G,
    expandToGroups: Ln,
    toPage: on,
    createId: ar,
    liveStrokeCanvasRef: ce,
    activeDrawRef: ye,
    pendingDrawsRef: K,
    queuedDrawIdsRef: rt,
    commitDrawBatch: st,
    setIsPenMode: Tt
  }), { cursor: Ri, gridColor: Ui, gridSize: Lr, strokeColorOf: Gi } = ml({
    isDarkMode: n,
    tool: r === "highlighter" ? "draw" : r,
    isSpaceDown: mt,
    interaction: bt,
    zoom: Q.z
  }), Rn = (A) => {
    const ct = Y.current, V = ft.current, pt = new Set(ct);
    if (V && pt.add(V), pt.size === 0) return;
    const St = "strokeWidth" in A, Wt = Object.keys(A).every((Mt) => Mt === "color" || Mt === "fillColor" || Mt === "strokeColor" || Mt === "strokeWidth");
    if (cn.length > 0 && cn.every((Mt) => Mt.type === "draw") && Wt) {
      const Mt = "color" in A ? A.color : void 0, zt = "strokeWidth" in A ? A.strokeWidth : void 0;
      Yt((Ke) => ir(Ke, pt, {
        ...Mt !== void 0 ? { color: Mt } : {},
        ...zt !== void 0 ? { strokeWidth: zt } : {},
        // An explicit `strokeColor: undefined` clears the wheel colour.
        ..."strokeColor" in A ? { strokeColor: A.strokeColor } : {}
      }));
      return;
    }
    if (St) {
      const Mt = A.strokeWidth;
      if (Mt !== void 0 && Object.keys(A).length === 1) {
        Yt((zt) => Eo(zt, pt, Mt));
        return;
      }
    }
    Yt((Mt) => Mt.map((zt) => {
      if (!pt.has(zt.id) || zt.locked) return zt;
      if (!St) return { ...zt, ...A };
      switch (zt.type) {
        case "arrow":
        case "frame":
        case "rect":
        case "ellipse":
        case "triangle":
        case "diamond":
        case "hexagon":
        case "star":
          return { ...zt, ...A };
        case "note":
        case "card":
        case "text":
        case "image":
          return zt;
        case "draw":
          return { ...zt, ...A };
        default:
          return $i(zt);
      }
    }));
  }, {
    commitEditorHtml: Vi,
    applyFormat: qi,
    applyList: Zi,
    onEditorKeyDown: Ji,
    applyCustomFontFamily: Qi
  } = mc({
    editorRef: T,
    editingId: B,
    setShapes: it,
    setAnnouncement: xt,
    onDirty: d,
    patchSelected: Rn
  }), { renderEditor: ta, renderShapeBody: ea } = pc({
    camera: Q,
    editingId: B,
    isDarkMode: n,
    editorRef: T,
    commitEditorHtml: Vi,
    onEditorKeyDown: Ji,
    setShapes: it,
    onDirty: d,
    renderDiagram: c
  }), na = bt.kind === "marquee" ? bt : null, ra = bt.kind === "lasso" ? bt : null, oa = ht.useCallback(() => {
    var A;
    Ye.current.clear(), ye.current = null, at({ kind: "none" }), $n(
      ce.current,
      K.current,
      null,
      P.current,
      window.devicePixelRatio || 1
    ), Tt(!1), m("select"), (A = j.current) == null || A.focus();
  }, [
    ye,
    at,
    P,
    j,
    ce,
    m,
    K,
    Ye,
    Tt
  ]), { shapeById: Dr, visiblePaintOrder: Un } = xc({
    containerRef: j,
    shapesRef: vt,
    shapes: J,
    camera: Q,
    selected: Z,
    editingId: B,
    boardIdentity: e
  });
  return /* @__PURE__ */ R(
    "div",
    {
      ref: j,
      onPointerDown: Oi,
      onPointerMove: Pi,
      onPointerLeave: Ei,
      role: "application",
      "data-canvas-board-id": e,
      "data-canvas-active-tool": r,
      "data-canvas-pen-mode": Xt ? "true" : "false",
      "data-canvas-camera-x": Q.x,
      "data-canvas-camera-y": Q.y,
      "data-canvas-camera-z": Q.z,
      "aria-label": "무한 캔버스. Tab으로 개체 이동, Enter로 편집, 방향키로 위치 조정.",
      tabIndex: 0,
      className: "invoicex-canvas absolute inset-0 overflow-hidden touch-none select-none focus:outline-none",
      style: {
        userSelect: "none",
        WebkitUserSelect: "none",
        WebkitTouchCallout: "none",
        cursor: Ri,
        background: n ? ot.canvasDark : ot.canvasLight,
        backgroundImage: L ? `radial-gradient(${Ui} 1px, transparent 1px)` : "none",
        backgroundSize: `${Lr}px ${Lr}px`,
        backgroundPosition: `${-Q.x * Q.z}px ${-Q.y * Q.z}px`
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
            children: Ce
          }
        ),
        /* @__PURE__ */ R("div", { className: "absolute inset-0", style: { isolation: "isolate", zIndex: 0 }, children: [
          /* @__PURE__ */ I(
            $s,
            {
              visiblePaintOrder: Un,
              selected: Z,
              shapeById: Dr,
              allShapes: vt.current,
              camera: Q,
              interaction: bt,
              eraserPos: ae,
              eraserRadius: Sr[F.size],
              guides: C ? Ot : [],
              marquee: na,
              lasso: ra,
              strokeColorOf: Gi
            }
          ),
          /* @__PURE__ */ I("canvas", { style: { zIndex: Un.length + 1 }, ref: ce, "aria-hidden": "true", "data-canvas-live-strokes": "true", className: "absolute inset-0 w-full h-full pointer-events-none" }),
          /* @__PURE__ */ I(
            js,
            {
              visiblePaintOrder: Un,
              selected: Z,
              editingId: B,
              camera: Q,
              shapeById: Dr,
              allShapes: vt.current,
              peerCursors: S,
              hoveredShapeId: Ni,
              dotsEnabled: r === "select" && bt.kind === "none",
              isDarkMode: n,
              renderEditor: ta,
              renderShapeBody: ea,
              setEditingId: tt,
              onBendHandleDown: Bi,
              onOrthogonalSegmentHandleDown: Ki,
              onResizeHandleDown: Wi,
              onRotateHandleDown: _i,
              onSelectionRotateHandleDown: Ai,
              onConnectHandleDown: Hi,
              onArrowEndpointDown: ji
            }
          )
        ] }),
        Be && (Er || !!B) && r !== "draw" && r !== "highlighter" && r !== "eraser" && /* @__PURE__ */ I(
          tc,
          {
            shape: Be,
            selection: cn,
            selectionActions: Hn,
            shapes: J,
            camera: Q,
            canvasSize: { width: ((Fr = j.current) == null ? void 0 : Fr.clientWidth) ?? 380, height: ((Or = j.current) == null ? void 0 : Or.clientHeight) ?? 190 },
            isDarkMode: n,
            editing: !!B,
            showPalette: ie,
            installedFontFamilies: en,
            setShowPalette: ze,
            setActiveColor: Ut,
            patchSelected: Rn,
            applyFormat: qi,
            applyList: Zi,
            applyCustomFontFamily: Qi,
            onClose: () => Bn(!1)
          }
        ),
        Be && !Er && !B && bt.kind === "none" && r !== "draw" && r !== "highlighter" && r !== "eraser" && /* @__PURE__ */ I(
          dc,
          {
            selection: cn,
            selectionActions: Hn,
            onConvertInk: l ? Fi : void 0,
            convertingInk: jn,
            camera: Q,
            canvasSize: { width: ((Wr = j.current) == null ? void 0 : Wr.clientWidth) ?? 380, height: ((_r = j.current) == null ? void 0 : _r.clientHeight) ?? 190 },
            isDarkMode: n,
            setActiveColor: Ut,
            patchSelected: Rn,
            onOpenInspector: () => Bn(!0)
          }
        ),
        Xt && /* @__PURE__ */ I(hc, { isDarkMode: n, onExit: oa }),
        /* @__PURE__ */ I(
          ac,
          {
            tool: r,
            activeColor: Ie,
            customColor: se,
            onSelectCustomColor: Di,
            drawStrokeWidth: Xe,
            drawInkStyle: X,
            objectSnapEnabled: C,
            onSelectInkStyle: et,
            onSelectObjectSnap: O,
            isDarkMode: n,
            onSelectColor: Li,
            onSelectStrokeWidth: Ti,
            onSelectTool: m,
            eraserSettings: F,
            onSelectEraserSettings: _,
            holdToShape: H,
            onSelectHoldToShape: U
          }
        ),
        Ae && /* @__PURE__ */ R(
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
                  ref: Xr,
                  "data-canvas-find-input": "true",
                  type: "text",
                  value: Dn,
                  onChange: (A) => {
                    Ci(A.target.value), On(-1);
                  },
                  onKeyDown: (A) => {
                    A.key === "Enter" ? (A.preventDefault(), zi(A.shiftKey ? -1 : 1)) : A.key === "Escape" && (A.preventDefault(), Nr());
                  },
                  placeholder: "찾기",
                  "aria-label": "캔버스에서 찾기",
                  className: `w-56 bg-transparent outline-none text-sm ${n ? "placeholder-slate-500" : "placeholder-slate-400"}`
                }
              ),
              /* @__PURE__ */ I("span", { "data-canvas-find-count": "true", className: "text-xs opacity-60 tabular-nums min-w-8 text-center", children: He.length === 0 ? "0/0" : `${Math.min(Fn + 1, He.length)}/${He.length}` }),
              /* @__PURE__ */ I(
                "button",
                {
                  type: "button",
                  onClick: Nr,
                  "aria-label": "찾기 닫기",
                  className: "w-6 h-6 rounded text-sm opacity-60 hover:opacity-100",
                  children: "×"
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ R("div", { className: "absolute z-30 right-3 bottom-3 flex flex-col items-end gap-1.5", children: [
          D && J.length > 0 && /* @__PURE__ */ I(
            gl,
            {
              shapes: J,
              camera: Q,
              isDarkMode: n,
              onCenter: Yi,
              viewSize: ue()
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
  yt as CANVAS_COLORS,
  zn as CANVAS_COLOR_KEYS,
  Qt as CANVAS_FONTS,
  Sl as InfiniteCanvas,
  fa as SHAPE_TOOLS,
  ir as applySelectedDrawStyle,
  Eo as applySelectedStrokeWidth,
  Ml as diagramTemplate,
  Us as getInspectorGroups,
  vl as inkTextBox,
  $r as isDiagramShape
};
