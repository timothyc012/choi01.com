import { jsxs as R, Fragment as Et, jsx as I } from "react/jsx-runtime";
import dt, { useRef as ct, useState as ut, useLayoutEffect as ee, useEffect as zt, useMemo as ne, useCallback as St, useImperativeHandle as ha, forwardRef as fa } from "react";
import { j as Wo, k as Cn, q as Mr, a as yt, v as pa, d as Qt, s as xa, b as zn, h as ma, n as ga, e as me, p as va, C as ya, S as wa, m as ba, o as ka } from "./navigation-DrxHxKIc.js";
import { Minus as Ma, Plus as Sa, ChevronDown as $a, AlignLeft as _o, AlignCenter as Ao, AlignRight as Ho, List as Ca, ListOrdered as za, Bold as Ia, Italic as Xa, Underline as Ya, Group as Bo, Ungroup as Na, Clipboard as Pa, Copy as dr, Lock as Ko, Trash2 as jo, ChevronsUp as Ea, ArrowUp as Ro, ArrowDown as Uo, ChevronsDown as Ta, ClipboardPaste as La, RotateCcw as Da, RotateCw as Go, Undo2 as Fa, GripVertical as Oa, PenTool as Wa, Highlighter as _a, Eraser as Aa, Lasso as Ha, Settings2 as Ba, LockOpen as Rr, MoreHorizontal as Ur, ScanText as Ka, ImageDown as ja, ClipboardCopy as Ra, MousePointer2 as Ua } from "lucide-react";
const Ga = '.invoicex-canvas{position:relative;width:100%;height:100%;min-height:240px;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;outline:none;--canvas-slate-50: #f8fafc;--canvas-slate-100: #f1f5f9;--canvas-slate-200: #e2e8f0;--canvas-slate-300: #cbd5e1;--canvas-slate-400: #94a3b8;--canvas-slate-500: #64748b;--canvas-slate-600: #475569;--canvas-slate-700: #334155;--canvas-slate-800: #1e293b;--canvas-slate-900: #0f172a;--canvas-slate-950: #020617;--canvas-blue-50: #eff6ff;--canvas-blue-500: #3b82f6;--canvas-blue-600: #2563eb;--canvas-white: #fff;--canvas-slate-900-95: rgba(15,23,42,.95);--canvas-slate-900-90: rgba(15,23,42,.9);--canvas-slate-950-60: rgba(2,6,23,.6);--canvas-slate-950-70: rgba(2,6,23,.7);--canvas-white-95: rgba(255,255,255,.95);--canvas-white-90: rgba(255,255,255,.9);--canvas-white-10: rgba(255,255,255,.1);--canvas-blue-600-60: rgba(37,99,235,.6);--canvas-rose-500: #f43f5e;--canvas-rose-500-10: rgba(244,63,94,.1);--canvas-grid-dark: rgba(148,163,184,.16);--canvas-grid-light: rgba(100,116,139,.18);--canvas-shadow-sm: 0 1px 2px rgba(15,23,42,.12);--canvas-shadow-md: 0 4px 6px -1px rgba(15,23,42,.15);--canvas-shadow-lg: 0 10px 15px -3px rgba(15,23,42,.2);--canvas-shadow-xl: 0 20px 25px -5px rgba(15,23,42,.2), 0 8px 10px -6px rgba(15,23,42,.1)}.invoicex-canvas,.invoicex-canvas *,.invoicex-canvas *:before,.invoicex-canvas *:after{box-sizing:border-box}.invoicex-canvas *{-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}.invoicex-canvas input,.invoicex-canvas textarea,.invoicex-canvas [contenteditable=true],.invoicex-canvas [contenteditable=true] *{-webkit-user-select:text;user-select:text}.invoicex-canvas a{-webkit-touch-callout:initial}.invoicex-canvas .absolute{position:absolute}.invoicex-canvas .relative{position:relative}.invoicex-canvas .inset-0{top:0;right:0;bottom:0;left:0}.invoicex-canvas .top-0{top:0}.invoicex-canvas .top-4{top:1rem}.invoicex-canvas .left-0{left:0}.invoicex-canvas .left-1\\/2{left:50%}.invoicex-canvas .right-0{right:0}.invoicex-canvas .right-4{right:1rem}.invoicex-canvas .bottom-0{bottom:0}.invoicex-canvas .bottom-4{bottom:1rem}.invoicex-canvas .right-safe-4{right:max(1rem,env(safe-area-inset-right))}.invoicex-canvas .bottom-safe-4{bottom:max(1rem,env(safe-area-inset-bottom))}.invoicex-canvas .w-full{width:100%}.invoicex-canvas .h-full{height:100%}.invoicex-canvas .w-px{width:1px}.invoicex-canvas .h-px{height:1px}.invoicex-canvas .w-5{width:1.25rem}.invoicex-canvas .h-5{height:1.25rem}.invoicex-canvas .w-6{width:1.5rem}.invoicex-canvas .w-7{width:1.75rem}.invoicex-canvas .min-h-11{min-height:2.75rem}.invoicex-canvas .w-24{width:6rem}.invoicex-canvas .flex{display:flex}.invoicex-canvas .inline-flex{display:inline-flex}.invoicex-canvas .flex-1{flex:1 1 0%}.invoicex-canvas .flex-col{flex-direction:column}.invoicex-canvas .flex-wrap{flex-wrap:wrap}.invoicex-canvas .items-center{align-items:center}.invoicex-canvas .justify-center{justify-content:center}.invoicex-canvas .gap-0\\.5{gap:.125rem}.invoicex-canvas .gap-1{gap:.25rem}.invoicex-canvas .gap-1\\.5{gap:.375rem}.invoicex-canvas .gap-2{gap:.5rem}.invoicex-canvas .block{display:block}.invoicex-canvas .hidden{display:none}.invoicex-canvas .p-1{padding:.25rem}.invoicex-canvas .p-0\\.5{padding:.125rem}.invoicex-canvas .p-2{padding:.5rem}.invoicex-canvas .p-3{padding:.75rem}.invoicex-canvas .p-4{padding:1rem}.invoicex-canvas .px-1{padding-left:.25rem;padding-right:.25rem}.invoicex-canvas .px-1\\.5{padding-left:.375rem;padding-right:.375rem}.invoicex-canvas .px-2{padding-left:.5rem;padding-right:.5rem}.invoicex-canvas .px-3{padding-left:.75rem;padding-right:.75rem}.invoicex-canvas .px-3\\.5{padding-left:.875rem;padding-right:.875rem}.invoicex-canvas .py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.invoicex-canvas .py-1{padding-top:.25rem;padding-bottom:.25rem}.invoicex-canvas .py-2{padding-top:.5rem;padding-bottom:.5rem}.invoicex-canvas .pt-1\\.5{padding-top:.375rem}.invoicex-canvas .pt-2{padding-top:.5rem}.invoicex-canvas .pl-2{padding-left:.5rem}.invoicex-canvas .pr-2{padding-right:.5rem}.invoicex-canvas .pr-7{padding-right:1.75rem}.invoicex-canvas .mt-1{margin-top:.25rem}.invoicex-canvas .mb-2{margin-bottom:.5rem}.invoicex-canvas .mr-1{margin-right:.25rem}.invoicex-canvas .right-1\\.5{right:.375rem}.invoicex-canvas .top-10{top:2.5rem}.invoicex-canvas .overflow-hidden{overflow:hidden}.invoicex-canvas .overflow-visible{overflow:visible}.invoicex-canvas .overflow-x-auto{overflow-x:auto}.invoicex-canvas .whitespace-nowrap{white-space:nowrap}.invoicex-canvas .whitespace-pre-wrap{white-space:pre-wrap}.invoicex-canvas .break-words{overflow-wrap:break-word}.invoicex-canvas .touch-none{touch-action:none}.invoicex-canvas .select-none{user-select:none;-webkit-user-select:none}.invoicex-canvas .pointer-events-none{pointer-events:none}.invoicex-canvas .cursor-pointer{cursor:pointer}.invoicex-canvas .origin-top-left{transform-origin:top left}.invoicex-canvas .-translate-x-1\\/2{transform:translate(-50%)}.invoicex-canvas .object-contain{object-fit:contain}.invoicex-canvas .outline-none{outline:none}.invoicex-canvas .opacity-0{opacity:0}.invoicex-canvas .opacity-40{opacity:.4}.invoicex-canvas .opacity-70{opacity:.7}.invoicex-canvas .opacity-60{opacity:.6}.invoicex-canvas .font-medium{font-weight:500}.invoicex-canvas .font-semibold{font-weight:600}.invoicex-canvas .font-bold{font-weight:700}.invoicex-canvas .uppercase{text-transform:uppercase}.invoicex-canvas .tracking-widest{letter-spacing:.1em}.invoicex-canvas .tracking-wide{letter-spacing:.025em}.invoicex-canvas .text-center{text-align:center}.invoicex-canvas .tabular-nums{font-variant-numeric:tabular-nums}.invoicex-canvas .underline{text-decoration:underline}.invoicex-canvas .italic{font-style:italic}.invoicex-canvas .text-white{color:var(--canvas-white)}.invoicex-canvas .text-slate-100{color:var(--canvas-slate-100)}.invoicex-canvas .text-slate-200{color:var(--canvas-slate-200)}.invoicex-canvas .text-slate-300{color:var(--canvas-slate-300)}.invoicex-canvas .text-slate-400{color:var(--canvas-slate-400)}.invoicex-canvas .text-slate-500{color:var(--canvas-slate-500)}.invoicex-canvas .text-slate-700{color:var(--canvas-slate-700)}.invoicex-canvas .text-slate-800{color:var(--canvas-slate-800)}.invoicex-canvas .text-slate-900{color:var(--canvas-slate-900)}.invoicex-canvas .text-xs{font-size:.75rem;line-height:1rem}.invoicex-canvas .text-sm{font-size:.875rem;line-height:1.25rem}.invoicex-canvas .text-base{font-size:1rem;line-height:1.5rem}.invoicex-canvas .text-\\[10px\\]{font-size:10px;line-height:1.1}.invoicex-canvas .text-\\[11px\\]{font-size:11px;line-height:1.25rem}.invoicex-canvas .bg-white{background-color:var(--canvas-white)}.invoicex-canvas .bg-transparent{background-color:transparent}.invoicex-canvas .bg-blue-600{background-color:var(--canvas-blue-600)}.invoicex-canvas .bg-blue-500{background-color:var(--canvas-blue-500)}.invoicex-canvas .bg-blue-50{background-color:var(--canvas-blue-50)}.invoicex-canvas .bg-slate-50{background-color:var(--canvas-slate-50)}.invoicex-canvas .bg-slate-900\\/95{background-color:var(--canvas-slate-900-95)}.invoicex-canvas .bg-slate-900\\/90{background-color:var(--canvas-slate-900-90)}.invoicex-canvas .bg-slate-950\\/60{background-color:var(--canvas-slate-950-60)}.invoicex-canvas .bg-slate-950\\/70{background-color:var(--canvas-slate-950-70)}.invoicex-canvas .bg-white\\/95{background-color:var(--canvas-white-95)}.invoicex-canvas .bg-white\\/90{background-color:var(--canvas-white-90)}.invoicex-canvas .bg-slate-200{background-color:var(--canvas-slate-200)}.invoicex-canvas .bg-slate-700{background-color:var(--canvas-slate-700)}.invoicex-canvas .bg-slate-800{background-color:var(--canvas-slate-800)}.invoicex-canvas .bg-slate-900{background-color:var(--canvas-slate-900)}.invoicex-canvas .bg-slate-950{background-color:var(--canvas-slate-950)}.invoicex-canvas .border{border-width:1px;border-style:solid}.invoicex-canvas .border-2{border-width:2px;border-style:solid}.invoicex-canvas .border-t{border-top-width:1px;border-top-style:solid}.invoicex-canvas .border-l{border-left-width:1px;border-left-style:solid}.invoicex-canvas .border-r{border-right-width:1px;border-right-style:solid}.invoicex-canvas .border-white\\/10{border-color:var(--canvas-white-10)}.invoicex-canvas .border-slate-200{border-color:var(--canvas-slate-200)}.invoicex-canvas .border-slate-100{border-color:var(--canvas-slate-100)}.invoicex-canvas .border-slate-300{border-color:var(--canvas-slate-300)}.invoicex-canvas .border-slate-600{border-color:var(--canvas-slate-600)}.invoicex-canvas .border-slate-700{border-color:var(--canvas-slate-700)}.invoicex-canvas .border-blue-600{border-color:var(--canvas-blue-600)}.invoicex-canvas .border-blue-600\\/60{border-color:var(--canvas-blue-600-60)}.invoicex-canvas .rounded{border-radius:.25rem}.invoicex-canvas .rounded-sm{border-radius:.125rem}.invoicex-canvas .rounded-md{border-radius:.375rem}.invoicex-canvas .rounded-lg{border-radius:.5rem}.invoicex-canvas .rounded-xl{border-radius:.75rem}.invoicex-canvas .rounded-2xl{border-radius:1rem}.invoicex-canvas .rounded-full{border-radius:9999px}.invoicex-canvas .shadow-sm{box-shadow:var(--canvas-shadow-sm)}.invoicex-canvas .shadow-md{box-shadow:var(--canvas-shadow-md)}.invoicex-canvas .shadow-lg{box-shadow:var(--canvas-shadow-lg)}.invoicex-canvas .shadow-xl{box-shadow:var(--canvas-shadow-xl)}.invoicex-canvas .z-40{z-index:40}.invoicex-canvas .z-50{z-index:50}.invoicex-canvas .h-7{height:1.75rem}.invoicex-canvas .h-6{height:1.5rem}.invoicex-canvas .text-decoration-underline{text-decoration:underline}.invoicex-canvas .hover\\:bg-blue-500:hover{background-color:var(--canvas-blue-500)}.invoicex-canvas .hover\\:bg-blue-50:hover{background-color:var(--canvas-blue-50)}.invoicex-canvas .hover\\:bg-slate-800:hover:not(:disabled){background-color:var(--canvas-slate-800)}.invoicex-canvas .hover\\:bg-slate-100:hover:not(:disabled){background-color:var(--canvas-slate-100)}.invoicex-canvas .hover\\:bg-slate-50:hover{background-color:var(--canvas-slate-50)}.invoicex-canvas .text-rose-500{color:var(--canvas-rose-500)}.invoicex-canvas .hover\\:bg-rose-500\\/10:hover:not(:disabled){background-color:var(--canvas-rose-500-10)}.invoicex-canvas .disabled\\:opacity-30:disabled{opacity:.3}.invoicex-canvas .disabled\\:cursor-default:disabled{cursor:default}.invoicex-canvas .focus\\:outline-none:focus{outline:none}.invoicex-canvas .focus-visible\\:outline:focus-visible{outline-style:solid}.invoicex-canvas .focus-visible\\:outline-2:focus-visible{outline-width:2px}.invoicex-canvas .focus-visible\\:outline-offset-2:focus-visible{outline-offset:2px}.invoicex-canvas .focus-visible\\:outline-blue-500:focus-visible{outline-color:var(--canvas-blue-500)}.invoicex-canvas .-inset-0\\.5{top:-.125rem;right:-.125rem;bottom:-.125rem;left:-.125rem}.invoicex-canvas .w-3\\.5{width:.875rem}.invoicex-canvas .h-3\\.5{height:.875rem}.invoicex-canvas .w-4{width:1rem}.invoicex-canvas .h-4{height:1rem}.invoicex-canvas .w-8{width:2rem}.invoicex-canvas .w-10{width:2.5rem}.invoicex-canvas .min-w-10{min-width:2.5rem}.invoicex-canvas .shrink-0{flex-shrink:0}.invoicex-canvas .h-8{height:2rem}.invoicex-canvas .h-10{height:2.5rem}.invoicex-canvas .w-44{width:11rem}.invoicex-canvas .min-w-20{min-width:5rem}.invoicex-canvas .max-w-\\[calc\\(100vw-2rem\\)\\]{max-width:calc(100vw - 2rem)}.invoicex-canvas .leading-none{line-height:1}.invoicex-canvas .appearance-none{-webkit-appearance:none;-moz-appearance:none;appearance:none}.invoicex-canvas .pointer-events-auto{pointer-events:auto}.invoicex-canvas .backdrop-blur-sm{-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.invoicex-canvas .backdrop-blur-md{-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}.invoicex-canvas .transition-all{transition-property:all;transition-duration:.15s}.invoicex-canvas .transition-transform{transition-property:transform;transition-duration:.15s}.invoicex-canvas .transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-duration:.15s}.invoicex-canvas .canvas-color-targets{display:flex;gap:3px;padding:3px;border-radius:8px;background:var(--canvas-slate-100)}.invoicex-canvas .canvas-color-targets button{min-width:48px;height:26px;padding:0 7px;border:0;border-radius:6px;background:transparent;color:var(--canvas-slate-600);font:600 11px/1 inherit;cursor:pointer}.invoicex-canvas .canvas-color-targets button:hover{background:var(--canvas-white);color:var(--canvas-slate-900)}.invoicex-canvas .canvas-color-targets button.is-active{background:var(--canvas-blue-600);color:var(--canvas-white)}.invoicex-canvas .canvas-color-presets{display:flex;flex-wrap:wrap;gap:6px;max-width:286px;padding:2px 1px}.invoicex-canvas .canvas-color-preset{width:20px;height:20px;border:1px solid;border-radius:999px;cursor:pointer}.invoicex-canvas .canvas-color-wheel-trigger{display:inline-flex;width:21px;height:21px;padding:3px;border-radius:999px;background:conic-gradient(from -30deg,#ff3b30,#fc0,#34c759,#00c7be,#007aff,#af52de,#ff2d55,#ff3b30);box-shadow:0 0 0 1px #0f172a24}.invoicex-canvas .canvas-color-wheel-trigger-dot{display:block;width:100%;height:100%;border:1.5px solid var(--canvas-white);border-radius:999px;box-shadow:inset 0 0 0 1px #0f172a29}.invoicex-canvas .canvas-color-preset:focus-visible,.invoicex-canvas .canvas-color-targets button:focus-visible,.invoicex-canvas .canvas-color-hex-input:focus-visible,.invoicex-canvas .canvas-color-wheel-hue:focus-visible,.invoicex-canvas .canvas-color-wheel-sv:focus-visible{outline:2px solid var(--canvas-blue-600);outline-offset:2px}.invoicex-canvas .canvas-color-wheel{display:grid;grid-template-columns:132px 132px;gap:8px;align-items:center}.invoicex-canvas .canvas-color-wheel-hue,.invoicex-canvas .canvas-color-wheel-sv{position:relative;width:132px;height:132px;border-radius:999px;touch-action:none;cursor:crosshair}.invoicex-canvas .canvas-color-wheel-hue{background:conic-gradient(red,#ff0,#0f0,#0ff,#00f,#f0f,red)}.invoicex-canvas .canvas-color-wheel-core{position:absolute;top:23px;right:23px;bottom:23px;left:23px;border:2px solid var(--canvas-white);border-radius:999px;box-shadow:inset 0 0 0 1px #0f172a38,0 1px 3px #0f172a2e}.invoicex-canvas .canvas-color-wheel-hue-marker,.invoicex-canvas .canvas-color-wheel-sv-marker{position:absolute;width:14px;height:14px;border:2px solid var(--canvas-white);border-radius:999px;box-shadow:0 0 0 1px #0f172ab8,0 1px 3px #0f172a47;transform:translate(-50%,-50%);pointer-events:none}.invoicex-canvas .canvas-color-wheel-sv{border-radius:8px;background-image:linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,transparent)}.invoicex-canvas .canvas-color-wheel-sv-marker{left:0;top:0}.invoicex-canvas .canvas-color-wheel-value{grid-column:1 / -1;display:flex;align-items:center;gap:7px;min-height:26px;color:var(--canvas-slate-500);font:700 11px/1 ui-monospace,monospace}.invoicex-canvas .canvas-color-wheel-preview{width:22px;height:22px;border:1px solid var(--canvas-slate-300);border-radius:6px}.invoicex-canvas .canvas-color-hex{grid-column:1 / -1;display:flex;align-items:center;gap:5px;height:30px;padding:0 8px;border:1px solid var(--canvas-slate-200);border-radius:7px;background:var(--canvas-white);color:var(--canvas-slate-500);font:700 11px/1 ui-monospace,monospace}.invoicex-canvas .canvas-color-hex-input{min-width:0;flex:1;height:26px;border:0;outline:0;background:transparent;color:var(--canvas-slate-800);font:inherit;letter-spacing:.08em}.invoicex-canvas .canvas-color-hex-input:focus-visible{outline-offset:-1px}.invoicex-canvas .bg-slate-100{background-color:var(--canvas-slate-100)}.invoicex-canvas .canvas-selection-action-buttons{min-width:0}.invoicex-canvas .canvas-selection-action-buttons>button{flex:0 0 auto}.invoicex-canvas .canvas-rich-text ul,.invoicex-canvas .canvas-rich-text ol{margin:0;padding-left:0;list-style:none}.invoicex-canvas [data-canvas-text-view] ul,.invoicex-canvas [data-canvas-text-view] ol,.invoicex-canvas [data-canvas-text-view] li{pointer-events:none}.invoicex-canvas [data-canvas-text-view] li a{pointer-events:auto}.invoicex-canvas .canvas-rich-text ul>li:before{content:"• "}.invoicex-canvas .canvas-rich-text ul[data-list-style=dash]>li:before{content:"– "}.invoicex-canvas .canvas-rich-text ol{counter-reset:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li{counter-increment:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li:before{content:counter(canvas-list-item) ". "}@media(max-width:400px){.invoicex-canvas .canvas-selection-actions{flex-direction:column;align-items:stretch;gap:.25rem}.invoicex-canvas .canvas-selection-label{padding-left:.25rem}.invoicex-canvas .canvas-selection-action-buttons{flex-wrap:nowrap;gap:.125rem;overflow-x:auto;scrollbar-width:none}.invoicex-canvas .canvas-selection-action-buttons::-webkit-scrollbar{display:none}}@media(max-width:360px){.invoicex-canvas .canvas-selection-action-buttons>button{width:1.75rem;height:1.75rem;flex-basis:1.75rem}}@media(prefers-reduced-motion:reduce){.invoicex-canvas,.invoicex-canvas *,.invoicex-canvas *:before,.invoicex-canvas *:after{scroll-behavior:auto!important;transition-duration:.01ms!important}}:where(.invoicex-canvas) button{border:0 solid;background-color:transparent;font-family:inherit;cursor:pointer}:where(.invoicex-canvas) .bg-current{background-color:currentColor}', ot = Object.freeze({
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
}), Vo = 12;
function hr(t) {
  return t.map((e, n) => `${n === 0 ? "M" : "L"} ${e.x} ${e.y}`).join(" ");
}
function cn(t, e, n) {
  return !(Math.min(t.x, n.x) > e.x || e.x > Math.max(t.x, n.x) || Math.min(t.y, n.y) > e.y || e.y > Math.max(t.y, n.y));
}
function ln(t, e, n) {
  return (e.y - t.y) * (n.x - e.x) - (e.x - t.x) * (n.y - e.y);
}
function un(t, e, n, r) {
  const i = ln(t, e, n), a = ln(t, e, r), s = ln(n, r, t), x = ln(n, r, e);
  return Math.abs(i) < 1e-6 && cn(t, n, e) || Math.abs(a) < 1e-6 && cn(t, r, e) || Math.abs(s) < 1e-6 && cn(n, t, r) || Math.abs(x) < 1e-6 && cn(n, e, r) ? !0 : i > 0 != a > 0 && s > 0 != x > 0;
}
function Va(t, e, n) {
  const r = Math.min(t.x, e.x), o = Math.max(t.x, e.x), i = Math.min(t.y, e.y), a = Math.max(t.y, e.y);
  if (o < n.minX || r > n.maxX || a < n.minY || i > n.maxY) return !1;
  if (t.x >= n.minX && t.x <= n.maxX && t.y >= n.minY && t.y <= n.maxY || e.x >= n.minX && e.x <= n.maxX && e.y >= n.minY && e.y <= n.maxY) return !0;
  const s = { x: n.minX, y: n.minY }, x = { x: n.maxX, y: n.minY }, m = { x: n.maxX, y: n.maxY }, d = { x: n.minX, y: n.maxY };
  return un(t, e, s, x) || un(t, e, x, m) || un(t, e, m, d) || un(t, e, d, s);
}
function qa(t, e) {
  for (let n = 1; n < t.length; n++)
    for (const r of e)
      if (Va(t[n - 1], t[n], r)) return !0;
  return !1;
}
function fr(t) {
  let e = 0;
  for (let n = 1; n < t.length; n++) e += Math.hypot(t[n].x - t[n - 1].x, t[n].y - t[n - 1].y);
  return e;
}
function Sr(t) {
  if (t.length === 0) return { x: 0, y: 0 };
  if (t.length === 1) return { x: t[0].x, y: t[0].y };
  const e = fr(t);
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
function qe(t, e) {
  return Math.atan2(e.y - t.y, e.x - t.x);
}
function Gr(t, e, n, r) {
  const o = /* @__PURE__ */ new Set([t, e]), i = Math.min(t, e), a = Math.max(t, e), s = Vo * 1.2;
  for (const x of n) {
    const m = (r === "x" ? x.minX : x.minY) - s, d = (r === "x" ? x.maxX : x.maxY) + s, b = (f) => f >= i - s * 4 && f <= a + s * 4;
    b(m) && o.add(m), b(d) && o.add(d);
  }
  return [...o].sort((x, m) => Math.abs(x - t) - Math.abs(m - t));
}
function qo(t) {
  const e = [];
  for (const n of t) {
    const r = e[e.length - 1];
    (!r || r.x !== n.x || r.y !== n.y) && e.push(n);
  }
  return e;
}
function Zo(t) {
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
function Za(t, e, n) {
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
  return Zo(r);
}
function Ja(t, e, n) {
  const r = t[e], o = t[e + 1];
  if (!r || !o || !Number.isFinite(n) || r.x !== o.x && r.y !== o.y) return [...t];
  const i = r.x === o.x ? [r, { x: n, y: r.y }, { x: n, y: o.y }, o] : [r, { x: r.x, y: n }, { x: o.x, y: n }, o];
  return Zo([
    ...t.slice(0, e),
    ...i,
    ...t.slice(e + 2)
  ]);
}
function Jn(t, e) {
  const n = [], r = [];
  for (const i of t) {
    const a = qo(i);
    a.length < 2 || (qa(a, e) ? r.push(a) : n.push(a));
  }
  const o = n.length > 0 ? n : r;
  return o.length === 0 ? [] : o.reduce((i, a) => fr(a) < fr(i) ? a : i);
}
function Vr(t) {
  for (let e = 1; e < t.length; e++) {
    if (t[e - 1].x !== t[e].x) return "x";
    if (t[e - 1].y !== t[e].y) return "y";
  }
}
function Ye(t, e, n, r) {
  const o = Math.min(t, e), i = Math.max(t, e), a = Math.max(48, Math.abs(e - t) * 0.35, Vo * 4);
  if (r === "x") {
    if (n === "e") return i + a;
    if (n === "w") return o - a;
  } else {
    if (n === "s") return i + a;
    if (n === "n") return o - a;
  }
  return t <= e ? o - a : i + a;
}
function Qa(t, e, n, r, o) {
  const i = (t.x + e.x) / 2, a = (t.y + e.y) / 2;
  if (n === "u") {
    if (r) {
      const x = Ye(t.x, e.x, t.side, "x");
      return [t, { x, y: t.y }, { x, y: e.y }, e];
    }
    const s = Ye(t.y, e.y, t.side, "y");
    return [t, { x: t.x, y: s }, { x: e.x, y: s }, e];
  }
  if (n === "zigzag") {
    if (r) {
      const m = Ye(t.x, e.x, t.side, "x"), d = Ye(t.y, e.y, t.side, "y");
      return o ? [t, { x: m, y: t.y }, { x: m, y: d }, { x: i, y: d }, { x: i, y: e.y }, e] : [t, { x: m, y: t.y }, { x: m, y: d }, { x: e.x, y: d }, e];
    }
    const s = Ye(t.y, e.y, t.side, "y"), x = Ye(t.x, e.x, t.side, "x");
    return o ? [t, { x: t.x, y: s }, { x, y: s }, { x, y: e.y }, e] : [t, { x: t.x, y: s }, { x, y: s }, { x, y: a }, { x: e.x, y: a }, e];
  }
  return [];
}
function Jo(t, e, n = [], r = "elbow", o = []) {
  if (o.length > 0) return Za(t, e, o);
  const i = t.side ?? (Math.abs(e.x - t.x) >= Math.abs(e.y - t.y) ? "e" : "s"), a = e.side ?? (i === "e" || i === "w" ? "w" : "n"), s = i === "e" || i === "w", x = a === "e" || a === "w", m = Gr(t.x, e.x, n, "x"), d = Gr(t.y, e.y, n, "y"), b = [];
  if (s && x) {
    const S = (t.x + e.x) / 2;
    t.y !== e.y && b.push([t, { x: S, y: t.y }, { x: S, y: e.y }, e]);
    for (const u of m) b.push([t, { x: u, y: t.y }, { x: u, y: e.y }, e]);
    for (const u of d) b.push([t, { x: t.x, y: u }, { x: e.x, y: u }, e]);
  } else if (!s && !x) {
    const S = (t.y + e.y) / 2;
    t.x !== e.x && b.push([t, { x: t.x, y: S }, { x: e.x, y: S }, e]);
    for (const u of d) b.push([t, { x: t.x, y: u }, { x: e.x, y: u }, e]);
    for (const u of m) b.push([t, { x: u, y: t.y }, { x: u, y: e.y }, e]);
  } else if (s) {
    b.push([t, { x: e.x, y: t.y }, e]);
    for (const S of d)
      b.push([t, { x: t.x, y: S }, { x: e.x, y: S }, e]), b.push([t, { x: t.x, y: S }, e]);
    for (const S of m) b.push([t, { x: S, y: t.y }, { x: S, y: e.y }, e]);
  } else {
    b.push([t, { x: t.x, y: e.y }, e]);
    for (const S of d)
      b.push([t, { x: t.x, y: S }, e]), b.push([t, { x: t.x, y: S }, { x: e.x, y: S }, e]);
    for (const S of m) b.push([t, { x: S, y: t.y }, { x: S, y: e.y }, e]);
  }
  const f = Jn(b, n);
  if (r === "elbow") return f;
  if (r === "reverse") {
    const S = Vr(f), u = Jn(b.filter((c) => Vr(c) !== S), n);
    return u.length > 1 ? u : f;
  }
  const y = Qa(t, e, r, s, x), p = Jn([y], n);
  return p.length > 1 ? p : f;
}
function Qo(t) {
  return t.length < 2 ? 0 : qe(t[t.length - 2], t[t.length - 1]);
}
const { PI: ts } = Math, Ze = ts + 1e-4, qr = 0.5, Zr = [1, 1];
function Jr(t, e, n, r = (o) => o) {
  return t * r(0.5 - e * (0.5 - n));
}
const { min: Qn } = Math;
function ti(t, e, n) {
  let r = Qn(1, e / n);
  return Qn(1, t + (Qn(1, 1 - r) - t) * (r * 0.275));
}
function es(t) {
  return [-t[0], -t[1]];
}
function re(t, e) {
  return [t[0] + e[0], t[1] + e[1]];
}
function Qr(t, e, n) {
  return t[0] = e[0] + n[0], t[1] = e[1] + n[1], t;
}
function ge(t, e) {
  return [t[0] - e[0], t[1] - e[1]];
}
function pr(t, e, n) {
  return t[0] = e[0] - n[0], t[1] = e[1] - n[1], t;
}
function pe(t, e) {
  return [t[0] * e, t[1] * e];
}
function tr(t, e, n) {
  return t[0] = e[0] * n, t[1] = e[1] * n, t;
}
function ns(t, e) {
  return [t[0] / e, t[1] / e];
}
function ei(t) {
  return [t[1], -t[0]];
}
function er(t, e) {
  let n = e[0];
  return t[0] = e[1], t[1] = -n, t;
}
function to(t, e) {
  return t[0] * e[0] + t[1] * e[1];
}
function rs(t, e) {
  return t[0] === e[0] && t[1] === e[1];
}
function os(t) {
  return Math.hypot(t[0], t[1]);
}
function eo(t, e) {
  let n = t[0] - e[0], r = t[1] - e[1];
  return n * n + r * r;
}
function ni(t) {
  return ns(t, os(t));
}
function is(t, e) {
  return Math.hypot(t[1] - e[1], t[0] - e[0]);
}
function $r(t, e, n) {
  let r = Math.sin(n), o = Math.cos(n), i = t[0] - e[0], a = t[1] - e[1], s = i * o - a * r, x = i * r + a * o;
  return [s + e[0], x + e[1]];
}
function no(t, e, n, r) {
  let o = Math.sin(r), i = Math.cos(r), a = e[0] - n[0], s = e[1] - n[1], x = a * i - s * o, m = a * o + s * i;
  return t[0] = x + n[0], t[1] = m + n[1], t;
}
function ro(t, e, n) {
  return re(t, pe(ge(e, t), n));
}
function as(t, e, n, r) {
  let o = n[0] - e[0], i = n[1] - e[1];
  return t[0] = e[0] + o * r, t[1] = e[1] + i * r, t;
}
function ri(t, e, n) {
  return re(t, pe(e, n));
}
const Pt = [0, 0], he = [0, 0], fe = [0, 0];
function ss(t, e) {
  let n = ri(t, ni(ei(ge(t, re(t, [1, 1])))), -e), r = [], o = 1 / 13;
  for (let i = o; i <= 1; i += o) r.push($r(n, t, Ze * 2 * i));
  return r;
}
function cs(t, e, n) {
  let r = [], o = 1 / n;
  for (let i = o; i <= 1; i += o) r.push($r(e, t, Ze * i));
  return r;
}
function ls(t, e, n) {
  let r = ge(e, n), o = pe(r, 0.5), i = pe(r, 0.51);
  return [ge(t, o), ge(t, i), re(t, i), re(t, o)];
}
function us(t, e, n, r) {
  let o = [], i = ri(t, e, n), a = 1 / r;
  for (let s = a; s < 1; s += a) o.push($r(i, t, Ze * 3 * s));
  return o;
}
function ds(t, e, n) {
  return [re(t, pe(e, n)), re(t, pe(e, n * 0.99)), ge(t, pe(e, n * 0.99)), ge(t, pe(e, n))];
}
function oo(t, e, n) {
  return t === !1 || t === void 0 ? 0 : t === !0 ? Math.max(e, n) : t;
}
function hs(t, e, n) {
  return t.slice(0, 10).reduce((r, o) => {
    let i = o.pressure;
    return e && (i = ti(r, o.distance, n)), (r + i) / 2;
  }, t[0].pressure);
}
function fs(t, e = {}) {
  let { size: n = 16, smoothing: r = 0.5, thinning: o = 0.5, simulatePressure: i = !0, easing: a = (B) => B, start: s = {}, end: x = {}, last: m = !1 } = e, { cap: d = !0, easing: b = (B) => B * (2 - B) } = s, { cap: f = !0, easing: y = (B) => --B * B * B + 1 } = x;
  if (t.length === 0 || n <= 0) return [];
  let p = t[t.length - 1].runningLength, S = oo(s.taper, n, p), u = oo(x.taper, n, p), c = (n * r) ** 2, l = [], g = [], h = hs(t, i, n), v = Jr(n, o, t[t.length - 1].pressure, a), w, $ = t[0].vector, k = t[0].point, M = k, z = k, Y = M, X = !1;
  for (let B = 0; B < t.length; B++) {
    let { pressure: nt } = t[B], { point: L, vector: W, distance: O, runningLength: U } = t[B], Z = B === t.length - 1;
    if (!Z && p - U < 3) continue;
    o ? (i && (nt = ti(h, O, n)), v = Jr(n, o, nt, a)) : v = n / 2, w === void 0 && (w = v);
    let j = U < S ? b(U / S) : 1, et = p - U < u ? y((p - U) / u) : 1;
    v = Math.max(0.01, v * Math.min(j, et));
    let lt = (Z ? t[B] : t[B + 1]).vector, F = Z ? 1 : to(W, lt), G = to(W, $) < 0 && !X, it = F !== null && F < 0;
    if (G || it) {
      er(Pt, $), tr(Pt, Pt, v);
      for (let E = 0; E <= 1; E += 0.07692307692307693) pr(he, L, Pt), no(he, he, L, Ze * E), z = [he[0], he[1]], l.push(z), Qr(fe, L, Pt), no(fe, fe, L, Ze * -E), Y = [fe[0], fe[1]], g.push(Y);
      k = z, M = Y, it && (X = !0);
      continue;
    }
    if (X = !1, Z) {
      er(Pt, W), tr(Pt, Pt, v), l.push(ge(L, Pt)), g.push(re(L, Pt));
      continue;
    }
    as(Pt, lt, W, F), er(Pt, Pt), tr(Pt, Pt, v), pr(he, L, Pt), z = [he[0], he[1]], (B <= 1 || eo(k, z) > c) && (l.push(z), k = z), Qr(fe, L, Pt), Y = [fe[0], fe[1]], (B <= 1 || eo(M, Y) > c) && (g.push(Y), M = Y), h = nt, $ = W;
  }
  let C = [t[0].point[0], t[0].point[1]], T = t.length > 1 ? [t[t.length - 1].point[0], t[t.length - 1].point[1]] : re(t[0].point, [1, 1]), D = [], H = [];
  if (t.length === 1) {
    if (!(S || u) || m) return ss(C, w || v);
  } else {
    S || u && t.length === 1 || (d ? D.push(...cs(C, g[0], 13)) : D.push(...ls(C, l[0], g[0])));
    let B = ei(es(t[t.length - 1].vector));
    u || S && t.length === 1 ? H.push(T) : f ? H.push(...us(T, B, v, 29)) : H.push(...ds(T, B, v));
  }
  return l.concat(H, g.reverse(), D);
}
const io = [0, 0];
function ao(t) {
  return t != null && t >= 0;
}
function ps(t, e = {}) {
  var f;
  let { streamline: n = 0.5, size: r = 16, last: o = !1 } = e;
  if (t.length === 0) return [];
  let i = 0.15 + (1 - n) * 0.85, a = Array.isArray(t[0]) ? t : t.map(({ x: y, y: p, pressure: S = qr }) => [y, p, S]);
  if (a.length === 2) {
    let y = a[1];
    a = a.slice(0, -1);
    for (let p = 1; p < 5; p++) a.push(ro(a[0], y, p / 4));
  }
  a.length === 1 && (a = [...a, [...re(a[0], Zr), ...a[0].slice(2)]]);
  let s = [{ point: [a[0][0], a[0][1]], pressure: ao(a[0][2]) ? a[0][2] : 0.25, vector: [...Zr], distance: 0, runningLength: 0 }], x = !1, m = 0, d = s[0], b = a.length - 1;
  for (let y = 1; y < a.length; y++) {
    let p = o && y === b ? [a[y][0], a[y][1]] : ro(d.point, a[y], i);
    if (rs(d.point, p)) continue;
    let S = is(p, d.point);
    if (m += S, y < b && !x) {
      if (m < r) continue;
      x = !0;
    }
    pr(io, d.point, p), d = { point: p, pressure: ao(a[y][2]) ? a[y][2] : qr, vector: ni(io), distance: S, runningLength: m }, s.push(d);
  }
  return s[0].vector = ((f = s[1]) == null ? void 0 : f.vector) || [0, 0], s;
}
function xs(t, e = {}) {
  return fs(ps(t, e), e);
}
var oi = xs;
function De(t) {
  if (t.fillColor)
    try {
      return Mr(t.fillColor);
    } catch {
      return t.color ? yt[t.color].bg : yt.blue.bg;
    }
  return t.color ? yt[t.color].bg : yt.blue.bg;
}
function tn(t) {
  if (t.strokeColor)
    try {
      return Mr(t.strokeColor);
    } catch {
      return t.color ? yt[t.color].border : "#2563eb";
    }
  return t.color ? yt[t.color].border : "#2563eb";
}
function ii(t) {
  return tn(t);
}
function xe(t) {
  if (t.textColor)
    try {
      return Mr(t.textColor);
    } catch {
      return t.color ? yt[t.color].text : "#0f172a";
    }
  return t.color ? yt[t.color].text : "#0f172a";
}
function ai(t, e, n) {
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
function ms(t) {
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
function gs(t, e) {
  return e === "highlighter" ? { size: t * 2.5, thinning: 0, smoothing: 0.5, streamline: 0.5, last: !0 } : { size: t, thinning: 0.5, smoothing: 0.62, streamline: 0.62, last: !0 };
}
function mn(t, e) {
  return e === "highlighter" ? t * 1.25 : t / 2;
}
function si(t, e, n) {
  return t.length < 2 ? [] : oi(t, gs(e, n));
}
function so(t, e, n) {
  if (t.length === 0) return "";
  if (t.length === 1) {
    const [x, m] = t[0], d = mn(e, n);
    return `M ${x - d} ${m} A ${d} ${d} 0 1 0 ${x + d} ${m} A ${d} ${d} 0 1 0 ${x - d} ${m} Z`;
  }
  const r = si(t, e, n);
  if (r.length === 0) return "";
  if (r.length < 4)
    return r.reduce(
      (x, [m, d], b) => x + (b === 0 ? `M ${m} ${d}` : ` L ${m} ${d}`),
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
function vs(t) {
  if (t.length === 0) return "";
  const [e] = t;
  if (t.length <= 2)
    return t.map(([o, i], a) => `${a === 0 ? "M" : "L"} ${o} ${i}`).join(" ");
  let n = `M ${e[0]} ${e[1]}`;
  for (let o = 1; o < t.length - 1; o += 1) {
    const [i, a] = t[o], [s, x] = t[o + 1];
    n += ` Q ${i} ${a} ${co(i, s)} ${co(a, x)}`;
  }
  const r = t[t.length - 1];
  return `${n} L ${r[0]} ${r[1]}`;
}
function ys(t) {
  return { size: t, thinning: 0.6, smoothing: 0.35, streamline: 0.18, simulatePressure: !1, last: !0 };
}
function ci(t) {
  return t.type === "draw" && t.inkStyle === "raw" && (t.drawMode ?? "pen") === "pen" && Array.isArray(t.pressures) && Array.isArray(t.points) && t.pressures.length === t.points.length && t.points.length >= 2;
}
function li(t, e, n) {
  return oi(t.map(([r, o], i) => [r, o, e[i]]), ys(n));
}
function ws(t) {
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
function bs(t, e, n) {
  return ws(li(t, e, n));
}
function co(t, e) {
  return Math.round((t + e) / 2 * 1e3) / 1e3;
}
const lo = /* @__PURE__ */ new WeakMap();
function xr(t, e = 1) {
  if (t.type !== "draw") return { d: "", filled: !1, width: 0, opacity: 1 };
  const n = t.points ?? [], r = t.strokeWidth ?? 3, o = t.drawMode ?? "pen", i = o === "highlighter" ? 0.35 : 1;
  if (t.inkStyle === void 0 && n.length === 1)
    return { d: ms(n), filled: !1, width: r / e, opacity: i };
  const a = t.inkStyle === "raw", s = n.length > 0 && (n.length === 1 || a && n.every(([m, d]) => m === n[0][0] && d === n[0][1]));
  return !s && ci(t) ? { d: bs(n, t.pressures, r), filled: !0, width: r, opacity: i } : {
    d: s ? so([n[0]], r, o) : a ? vs(n) : so(n, r, o),
    filled: s || !a,
    width: o === "highlighter" ? r * 2.5 : r,
    opacity: i
  };
}
function ui(t, e = 1) {
  var o;
  if (t.type !== "draw" || t.inkStyle === void 0 && ((o = t.points) == null ? void 0 : o.length) === 1) return xr(t, e);
  const n = lo.get(t);
  if (n) return n;
  const r = xr(t);
  return lo.set(t, r), r;
}
function Jt(t) {
  return t.replace(/[&<>\"]/g, (e) => e === "&" ? "&amp;" : e === "<" ? "&lt;" : e === ">" ? "&gt;" : "&quot;");
}
function di(t) {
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
const uo = /* @__PURE__ */ new WeakMap();
function In(t) {
  const e = uo.get(t);
  if (e !== void 0) return e;
  const n = t.html ? Cn(t.html) : t.text ? Jt(t.text).replace(/\n/g, "<br>") : "";
  return uo.set(t, n), n;
}
function mr(t) {
  if (t)
    try {
      return pa(t);
    } catch {
      return;
    }
}
function Je(t) {
  try {
    return Wo(t);
  } catch {
    return null;
  }
}
function Oe(t) {
  return t.html ? di(t.html).map((e) => e.map((n) => n.text).join("")).join(`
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
function Gt(t) {
  return { x: t.x + t.w / 2, y: t.y + t.h / 2 };
}
function ks(t, e) {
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
  const e = t.rotation ?? 0, n = Kt(t);
  if (!e) return n;
  const r = Gt(t), o = Math.cos(e), i = Math.sin(e), a = [
    [n.minX, n.minY],
    [n.maxX, n.minY],
    [n.maxX, n.maxY],
    [n.minX, n.maxY]
  ].map(([m, d]) => {
    const b = m - r.x, f = d - r.y;
    return [r.x + b * o - f * i, r.y + b * i + f * o];
  }), s = a.map((m) => m[0]), x = a.map((m) => m[1]);
  return { minX: Math.min(...s), minY: Math.min(...x), maxX: Math.max(...s), maxY: Math.max(...x) };
}
function wn(t, e, n) {
  const r = t.rotation ?? 0;
  if (!r) return { x: e, y: n };
  const o = Gt(t), i = Math.cos(-r), a = Math.sin(-r), s = e - o.x, x = n - o.y;
  return { x: o.x + s * i - x * a, y: o.y + s * a + x * i };
}
function te(t, e, n, r, o, i) {
  const a = o - n, s = i - r, x = a * a + s * s, m = x === 0 ? 0 : Math.max(0, Math.min(1, ((t - n) * a + (e - r) * s) / x));
  return Math.hypot(t - (n + m * a), e - (r + m * s));
}
function Le(t, e, n, r, o, i) {
  const a = 8 / r;
  if (t.type === "arrow") {
    const m = (t.strokeWidth ?? 2.5) / r / 2 + a, d = qt(t, o ?? /* @__PURE__ */ new Map(), i);
    if (d.routing === "orthogonal" && d.pathPoints && d.pathPoints.length > 1) {
      for (let f = 1; f < d.pathPoints.length; f++) {
        const y = d.pathPoints[f - 1], p = d.pathPoints[f];
        if (te(e, n, y.x, y.y, p.x, p.y) <= m) return !0;
      }
      return !1;
    }
    if (d.bend === 0) return te(e, n, d.start.x, d.start.y, d.end.x, d.end.y) <= m;
    let b = d.start;
    for (let f = 1; f <= 16; f++) {
      const y = Fe(f / 16, d.start, d.control, d.end);
      if (te(e, n, b.x, b.y, y.x, y.y) <= m) return !0;
      b = y;
    }
    return !1;
  }
  if (t.type === "draw" && t.points) {
    const b = ((t.drawMode ?? "pen") === "highlighter" ? (t.strokeWidth ?? 3) * 2.5 : t.strokeWidth ?? 3) / r / 2 + a;
    if (t.points.length === 1) {
      const [f, y] = t.points[0];
      return Math.hypot(e - f, n - y) <= b;
    }
    for (let f = 1; f < t.points.length; f++) {
      const [y, p] = t.points[f - 1], [S, u] = t.points[f];
      if (te(e, n, y, p, S, u) <= b) return !0;
    }
    return !1;
  }
  const s = wn(t, e, n), x = Kt(t);
  if (t.type === "frame") {
    const m = s.x >= x.minX - a && s.x <= x.maxX + a && s.y >= x.minY - a && s.y <= x.maxY + a && (s.x <= x.minX + a || s.x >= x.maxX - a || s.y <= x.minY + a || s.y >= x.maxY - a), d = s.x >= x.minX - a && s.x <= x.maxX + a && s.y >= x.minY - 28 / r && s.y <= x.minY;
    return m || d;
  }
  return s.x >= x.minX - a && s.x <= x.maxX + a && s.y >= x.minY - a && s.y <= x.maxY + a;
}
function Se(t, e, n) {
  const r = Kt(t), o = (r.minX + r.maxX) / 2, i = (r.minY + r.maxY) / 2, a = e - o, s = n - i;
  if (a === 0 && s === 0) return { x: o, y: i, side: "e" };
  const x = (r.maxX - r.minX) / 2, m = (r.maxY - r.minY) / 2, d = x === 0 ? 1 / 0 : Math.abs(x / a), b = m === 0 ? 1 / 0 : Math.abs(m / s);
  return d <= b ? { x: o + a * d, y: i + s * d, side: a >= 0 ? "e" : "w" } : { x: o + a * b, y: i + s * b, side: s >= 0 ? "s" : "n" };
}
function ho(t, e) {
  const n = Kt(t), r = (n.minX + n.maxX) / 2, o = (n.minY + n.maxY) / 2;
  return e === "w" ? { x: n.minX, y: o, side: e } : e === "n" ? { x: r, y: n.minY, side: e } : e === "s" ? { x: r, y: n.maxY, side: e } : { x: n.maxX, y: o, side: "e" };
}
function hi(t, e, n, r) {
  const o = /* @__PURE__ */ new Set([e.id, n, r]);
  return t.filter((i) => !o.has(i.id)).map((i) => {
    const a = wt(i);
    return { minX: a.minX - dn, minY: a.minY - dn, maxX: a.maxX + dn, maxY: a.maxY + dn };
  }).filter((i) => i.maxX > i.minX && i.maxY > i.minY);
}
function qt(t, e, n = []) {
  const r = t.fromId ? e.get(t.fromId) : void 0, o = t.toId ? e.get(t.toId) : void 0;
  let i = { x: t.x, y: t.y }, a = { x: t.x + t.w, y: t.y + t.h };
  if (r && o) {
    const p = Gt(r), S = Gt(o);
    i = Se(r, S.x, S.y), a = Se(o, p.x, p.y);
  } else r ? i = Se(r, a.x, a.y) : o && (a = Se(o, i.x, i.y));
  const s = (i.x + a.x) / 2, x = (i.y + a.y) / 2, m = t.bend ?? 0;
  let d = { x: s, y: x };
  if (m !== 0) {
    const p = a.x - i.x, S = a.y - i.y, u = Math.hypot(p, S) || 1;
    d = { x: s + -S / u * m, y: x + p / u * m };
  }
  const b = !!(r || o), f = t.routing ?? (b ? "orthogonal" : m !== 0 ? "curved" : "straight");
  if (f !== "orthogonal") return { start: i, end: a, control: d, bend: m, routing: f };
  r && (i = ho(r, i.side)), o && (a = ho(o, a.side));
  const y = hi(n, t, r == null ? void 0 : r.id, o == null ? void 0 : o.id);
  return {
    start: i,
    end: a,
    control: d,
    bend: m,
    routing: f,
    pathPoints: qo(Jo(i, a, y, t.orthogonalVariant, t.orthogonalWaypoints))
  };
}
function Fe(t, e, n, r) {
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
function nr(t, e, n, r) {
  const o = e[0] - t[0], i = e[1] - t[1], a = t[0] - n.x, s = t[1] - n.y, x = o * o + i * i;
  if (x < 1e-12)
    return a * a + s * s <= r * r ? { start: 0, end: 1 } : null;
  const m = 2 * (a * o + s * i), d = a * a + s * s - r * r, b = m * m - 4 * x * d;
  if (b < 0) return null;
  const f = Math.sqrt(b);
  return Xn(
    { start: (-m - f) / (2 * x), end: (-m + f) / (2 * x) },
    { start: 0, end: 1 }
  );
}
function Ms(t, e, n, r, o) {
  const i = r.x - n.x, a = r.y - n.y, s = Math.hypot(i, a);
  if (s < 1e-12) return nr(t, e, n, o);
  const x = i / s, m = a / s, d = e[0] - t[0], b = e[1] - t[1], f = t[0] - n.x, y = t[1] - n.y, p = f * x + y * m, S = d * x + b * m, u = f * -m + y * x, c = d * -m + b * x, g = [
    Xn(
      bn(p, S, 0, s),
      bn(u, c, -o, o)
    ),
    nr(t, e, n, o),
    nr(t, e, r, o)
  ].filter((h) => h !== null);
  return g.length === 0 ? null : {
    start: Math.min(...g.map((h) => h.start)),
    end: Math.max(...g.map((h) => h.end))
  };
}
function fo(t, e, n) {
  return [t[0] + (e[0] - t[0]) * n, t[1] + (e[1] - t[1]) * n];
}
function Ss(t, e) {
  const n = t[t.length - 1];
  (!n || Math.hypot(e[0] - n[0], e[1] - n[1]) > 1e-9) && t.push([e[0], e[1]]);
}
function $s(t, e, n, r) {
  let o = n[0][0], i = n[0][1], a = o, s = i;
  for (const [m, d] of n)
    o = Math.min(o, m), i = Math.min(i, d), a = Math.max(a, m), s = Math.max(s, d);
  const x = { ...t, id: e, points: n, x: o, y: i, w: a - o, h: s - i };
  return r && r.length === n.length ? x.pressures = r : delete x.pressures, x;
}
function Cs(t, e) {
  const n = t.slice(0, 480);
  let r = 1, o = `${n}-e${r}`;
  for (; e.has(o); ) o = `${n}-e${++r}`;
  return e.add(o), o;
}
function Re(t, e, n) {
  return (e.x - t.x) * (n.y - t.y) - (e.y - t.y) * (n.x - t.x);
}
function hn(t, e, n) {
  return Math.abs(Re(e, n, t)) <= 1e-9 && t.x >= Math.min(e.x, n.x) - 1e-9 && t.x <= Math.max(e.x, n.x) + 1e-9 && t.y >= Math.min(e.y, n.y) - 1e-9 && t.y <= Math.max(e.y, n.y) + 1e-9;
}
function zs(t, e, n, r) {
  const o = Re(t, e, n), i = Re(t, e, r), a = Re(n, r, t), s = Re(n, r, e);
  return (o > 0 && i < 0 || o < 0 && i > 0) && (a > 0 && s < 0 || a < 0 && s > 0) ? !0 : Math.abs(o) <= 1e-9 && hn(n, t, e) || Math.abs(i) <= 1e-9 && hn(r, t, e) || Math.abs(a) <= 1e-9 && hn(t, n, r) || Math.abs(s) <= 1e-9 && hn(e, n, r);
}
function po(t, e, n, r) {
  return zs(t, e, n, r) ? 0 : Math.min(
    te(t.x, t.y, n.x, n.y, r.x, r.y),
    te(e.x, e.y, n.x, n.y, r.x, r.y),
    te(n.x, n.y, t.x, t.y, e.x, e.y),
    te(r.x, r.y, t.x, t.y, e.x, e.y)
  );
}
function gr(t, e, n, r) {
  const o = bn(t.x, e.x - t.x, n.minX - r, n.maxX + r), i = bn(t.y, e.y - t.y, n.minY - r, n.maxY + r);
  return Xn(o, i) !== null;
}
function Is(t, e, n, r, o, i, a) {
  const s = 8 / o;
  if (t.type === "arrow") {
    const p = r + (t.strokeWidth ?? 2.5) / o / 2 + s, S = qt(t, i, a), u = [];
    if (S.routing === "orthogonal" && S.pathPoints && S.pathPoints.length > 1)
      for (let c = 1; c < S.pathPoints.length; c++)
        u.push([S.pathPoints[c - 1], S.pathPoints[c]]);
    else if (S.bend === 0)
      u.push([S.start, S.end]);
    else {
      let c = S.start;
      for (let l = 1; l <= 16; l++) {
        const g = Fe(l / 16, S.start, S.control, S.end);
        u.push([c, g]), c = g;
      }
    }
    return u.some(([c, l]) => po(e, n, c, l) <= p);
  }
  const x = wn(t, e.x, e.y), m = wn(t, n.x, n.y), d = Kt(t);
  if (t.type !== "frame") return gr(x, m, d, r + s);
  const b = r + s, f = [
    { x: d.minX, y: d.minY },
    { x: d.maxX, y: d.minY },
    { x: d.maxX, y: d.maxY },
    { x: d.minX, y: d.maxY }
  ];
  for (let p = 0; p < f.length; p++)
    if (po(x, m, f[p], f[(p + 1) % f.length]) <= b) return !0;
  const y = { minX: d.minX, minY: d.minY - 28 / o, maxX: d.maxX, maxY: d.minY };
  return gr(x, m, y, r);
}
function Cr(t, e, n, r, o, i = {}) {
  const a = [], s = Math.max(o, 0.1), x = r / s, m = new Set(t.map((b) => b.id)), d = new Map(t.map((b) => [b.id, b]));
  for (const b of t) {
    if (b.locked) {
      a.push(b);
      continue;
    }
    if (b.type !== "draw" || !b.points) {
      if (!i.inkOnly && Is(b, e, n, x, s, d, t)) continue;
      a.push(b);
      continue;
    }
    const y = (b.drawMode ?? "pen") === "highlighter" ? (b.strokeWidth ?? 3) * 2.5 : b.strokeWidth ?? 3, p = x + y / 2, S = Kt(b);
    if (!gr(e, n, S, p)) {
      a.push(b);
      continue;
    }
    if (b.points.length === 0) {
      a.push(b);
      continue;
    }
    if (b.points.length === 1) {
      const [$, k] = b.points[0];
      te($, k, e.x, e.y, n.x, n.y) > p && a.push(b);
      continue;
    }
    const u = b.pressures && b.pressures.length === b.points.length ? b.pressures : null, c = [];
    let l = { points: [], pressures: [] }, g = !1;
    const h = ($, k) => {
      const M = l.points.length;
      Ss(l.points, $), l.points.length > M && l.pressures.push(k);
    }, v = ($, k) => u ? u[$ - 1] + (u[$] - u[$ - 1]) * k : 0, w = () => {
      l.points.length > 1 && c.push(l), l = { points: [], pressures: [] };
    };
    for (let $ = 1; $ < b.points.length; $++) {
      const k = b.points[$ - 1], M = b.points[$], z = Ms(k, M, e, n, p);
      if (!z) {
        l.points.length === 0 && h(k, v($, 0)), h(M, v($, 1));
        continue;
      }
      if (g = !0, i.wholeStroke) break;
      z.start > 1e-9 && (l.points.length === 0 && h(k, v($, 0)), h(fo(k, M, z.start), v($, z.start))), w(), z.end < 1 - 1e-9 && (h(fo(k, M, z.end), v($, z.end)), h(M, v($, 1)));
    }
    if (!g) {
      a.push(b);
      continue;
    }
    i.wholeStroke || (w(), c.forEach(($, k) => {
      const M = k === 0 ? b.id : Cs(b.id, m);
      a.push($s(b, M, $.points, u ? $.pressures : void 0));
    }));
  }
  return a;
}
function Xs(t, e, n, r, o, i = {}) {
  return Cr(t, { x: e, y: n }, { x: e, y: n }, r, o, i);
}
function Ys(t, e, n) {
  const r = 6 / n;
  let o = null, i = null;
  const a = [], s = [t.minX, (t.minX + t.maxX) / 2, t.maxX], x = [t.minY, (t.minY + t.maxY) / 2, t.maxY];
  for (const m of e) {
    const d = wt(m), b = [d.minX, (d.minX + d.maxX) / 2, d.maxX], f = [d.minY, (d.minY + d.maxY) / 2, d.maxY];
    for (const y of s) for (const p of b) {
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
const Ns = 14, Ps = (t) => t.type === "draw" || t.type === "arrow";
function Es(t) {
  const e = [];
  let n = null;
  return t.forEach((r, o) => {
    if (!Ps(r)) {
      n = null;
      return;
    }
    n || (n = { zIndex: o + 1, shapes: [] }, e.push(n)), n.shapes.push(r);
  }), e;
}
function Ts({
  visiblePaintOrder: t,
  selected: e,
  shapeById: n,
  allShapes: r,
  camera: o,
  interaction: i,
  eraserPos: a,
  eraserRadius: s = Ns,
  guides: x,
  marquee: m,
  lasso: d,
  strokeColorOf: b
}) {
  const f = `scale(${o.z}) translate(${-o.x}, ${-o.y})`, y = (p) => {
    if (p.type === "draw" && p.points) {
      const T = p.drawMode ?? "pen", D = p.strokeWidth ?? 3, H = b(p), B = ui(p, o.z), nt = e.has(p.id) && /* @__PURE__ */ I(
        "path",
        {
          "data-canvas-selection-halo": p.id,
          d: B.d,
          fill: "none",
          stroke: ot.blue,
          strokeOpacity: 0.35,
          strokeWidth: (B.filled ? 0 : B.width) + 6 / o.z,
          strokeLinecap: "round",
          strokeLinejoin: "round"
        },
        `${p.id}-halo`
      );
      return /* @__PURE__ */ R(dt.Fragment, { children: [
        nt,
        /* @__PURE__ */ I(
          "path",
          {
            "data-canvas-vector-shape-id": p.id,
            "data-canvas-vector-shape-type": "draw",
            "data-canvas-draw-mode": T,
            "data-canvas-stroke-width": D,
            "data-canvas-ink-style": p.inkStyle ?? "smoothed",
            d: B.d,
            fill: B.filled ? H : "none",
            stroke: B.filled ? "none" : H,
            strokeWidth: B.width,
            strokeOpacity: T === "highlighter" ? 0.35 : void 0,
            fillOpacity: T === "highlighter" ? 0.35 : void 0,
            strokeLinecap: "round",
            strokeLinejoin: "round"
          }
        )
      ] }, p.id);
    }
    if (p.type !== "arrow") return null;
    const S = e.has(p.id) ? ot.blue : b(p), u = qt(p, n, r), c = p.strokeWidth ?? 2.5, l = c / o.z, g = Math.max(10, 8 + c * 2), h = Math.max(4, 2 + c), v = g / o.z, w = h / o.z, $ = u.routing === "orthogonal" && u.pathPoints ? u.pathPoints : null, k = $ && $.length > 1;
    let M, z;
    if (k)
      M = hr($), z = Qo($);
    else if (u.routing === "curved") {
      M = `M ${u.start.x} ${u.start.y} Q ${u.control.x} ${u.control.y} ${u.end.x} ${u.end.y}`;
      const T = Fe(0.94, u.start, u.control, u.end);
      z = Math.atan2(u.end.y - T.y, u.end.x - T.x);
    } else
      M = `M ${u.start.x} ${u.start.y} L ${u.end.x} ${u.end.y}`, z = Math.atan2(u.end.y - u.start.y, u.end.x - u.start.x);
    const Y = k && $.length >= 2 ? qe($[0], $[1]) : u.routing === "orthogonal" && u.start.side ? u.start.side === "e" ? 0 : u.start.side === "w" ? Math.PI : u.start.side === "s" ? Math.PI / 2 : -Math.PI / 2 : qe(u.start, u.end), X = p.strokeStyle === "dashed" ? `${8 / o.z} ${5 / o.z}` : p.strokeStyle === "dotted" ? `${1.5 / o.z} ${4 / o.z}` : void 0, C = (T, D, H, B) => T === "dot" ? /* @__PURE__ */ I("circle", { "data-canvas-arrow-dot-radius": h, cx: D, cy: H, r: w, fill: S }) : T === "none" ? null : /* @__PURE__ */ I(
      "polygon",
      {
        "data-canvas-arrowhead-size": g,
        points: `${D},${H} ${D - v * Math.cos(B - 0.4)},${H - v * Math.sin(B - 0.4)} ${D - v * Math.cos(B + 0.4)},${H - v * Math.sin(B + 0.4)}`,
        fill: S
      }
    );
    return /* @__PURE__ */ R("g", { "data-canvas-vector-shape-id": p.id, "data-canvas-vector-shape-type": "arrow", "data-canvas-routing": u.routing, "data-canvas-stroke-width": c, children: [
      /* @__PURE__ */ I("path", { d: M, fill: "none", stroke: S, strokeWidth: l, strokeLinecap: "round", strokeLinejoin: "round", strokeDasharray: X }),
      C(p.arrowEnd ?? "arrow", u.end.x, u.end.y, z),
      C(p.arrowStart ?? "none", u.start.x, u.start.y, Y + Math.PI)
    ] }, p.id);
  };
  return /* @__PURE__ */ R(Et, { children: [
    Es(t).map((p) => /* @__PURE__ */ I("svg", { "data-canvas-vector-run": "true", className: "absolute inset-0 w-full h-full pointer-events-none overflow-visible", style: { zIndex: p.zIndex }, children: /* @__PURE__ */ I("g", { transform: f, children: p.shapes.map(y) }) }, `run-${p.shapes[0].id}`)),
    /* @__PURE__ */ I("svg", { "data-canvas-vector-overlay": "true", className: "absolute inset-0 w-full h-full pointer-events-none overflow-visible", style: { zIndex: t.length + 2 }, children: /* @__PURE__ */ R("g", { transform: f, children: [
      i.kind === "connect" && i.fromId !== void 0 && i.toX !== void 0 && i.toY !== void 0 && (() => {
        const p = n.get(i.fromId);
        if (!p) return null;
        const S = Se(p, i.toX, i.toY), u = i.hoverId ? n.get(i.hoverId) : null, c = u ? Se(u, S.x, S.y) : { x: i.toX, y: i.toY }, l = u ? Jo(S, c, hi(r, { id: "__preview" }, p.id, u.id)) : [S, c];
        return /* @__PURE__ */ R("g", { children: [
          /* @__PURE__ */ I("path", { d: hr(l), stroke: ot.blue, strokeWidth: 2 / o.z, strokeDasharray: `${5 / o.z} ${4 / o.z}` }),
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
const Ls = 0.1, Ds = 4, fi = 14, zr = { small: 7, medium: fi, large: 28 }, Pe = { size: "medium", inkOnly: !0, wholeStroke: !1 }, Fs = 4, kn = ["note", "card", "rect", "ellipse", "text", "image", "triangle", "diamond", "hexagon", "star", "frame"], Os = ["sans", "serif", "mono", "gothic", "korean", "chosunmyjo", "hdhyundai", "custom"], Ws = /* @__PURE__ */ new Set([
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
]), _s = [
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
function pi(t) {
  return Ws.has(t.trim().toLowerCase());
}
function xi(t) {
  const e = Yn(t);
  return e ? pi(e) ? e : `"${e.replace(/"/g, '\\"')}"` : "";
}
function As(t) {
  return Yn(t).split(",").map((e) => e.trim()).filter(Boolean).map(xi).filter(Boolean).join(", ");
}
function mi(t) {
  return Yn(t).split(",").map((e) => e.trim().replace(/^["']|["']$/g, "")).filter(Boolean).join(", ").slice(0, 120);
}
function je(t) {
  return t.split(",").map((e) => Yn(e).replace(/^["']|["']$/g, "")).filter(Boolean).filter((e) => !pi(e));
}
const gn = Array.from(/* @__PURE__ */ new Set([
  ..._s,
  ...je(Qt.sans.stack),
  ...je(Qt.serif.stack),
  ...je(Qt.mono.stack),
  ...je(Qt.gothic.stack),
  ...je(Qt.korean.stack)
]));
function Hs() {
  if (typeof document > "u" || !("fonts" in document) || typeof document.fonts.check != "function")
    return gn;
  const t = gn.filter((e) => {
    const n = xi(e);
    return n ? document.fonts.check(`12px ${n}`) : !1;
  });
  return t.length > 0 ? t : gn;
}
const Bs = {
  note: 14,
  card: 16,
  text: 20,
  rect: 14,
  ellipse: 14,
  frame: 13,
  arrow: 12
}, Ks = 24, js = 28, gi = 720;
function Bt(t) {
  return t.fontSize ?? Bs[t.type] ?? 14;
}
function Dt(t) {
  var e;
  if (!t.fontFamily) return Qt.sans.stack;
  if (t.fontFamily === "custom") {
    let n = "";
    try {
      n = mi(xa(t.customFontFamily ?? ""));
    } catch {
    }
    return As(n) || Qt.sans.stack;
  }
  return ((e = Qt[t.fontFamily]) == null ? void 0 : e.stack) ?? Qt.sans.stack;
}
function Ht(t) {
  return t.textAlign ? t.textAlign : ["note", "rect", "ellipse", "triangle", "diamond", "hexagon", "star"].includes(t.type) ? "center" : "left";
}
function Rs(t) {
  return t === "serif" || t === "mono" || t === "sans" || t === "custom" || t === "gothic" || t === "korean" || t === "chosunmyjo" || t === "hdhyundai" ? t : "sans";
}
function Us(t) {
  var e, n, r;
  if ((e = t.html) != null && e.includes('<ul data-list-style="dash">')) return "dash";
  if ((n = t.html) != null && n.includes("<ul>")) return "bullet";
  if ((r = t.html) != null && r.includes("<ol>")) return "number";
}
function Gs(t, e) {
  return {
    w: Math.min(gi, Math.max(Ks, Math.ceil(t))),
    h: Math.max(js, Math.ceil(e))
  };
}
function Vs(t, e) {
  const n = t.cloneNode(!0);
  n.removeAttribute("id"), n.removeAttribute("role"), n.removeAttribute("aria-label"), n.removeAttribute("aria-multiline"), n.removeAttribute("contenteditable"), n.removeAttribute("data-seeded"), n.innerHTML = Cn(t.innerHTML), (n.textContent || "").length === 0 && (n.innerHTML = "&nbsp;"), Object.assign(n.style, {
    position: "absolute",
    left: "-10000px",
    top: "-10000px",
    width: "max-content",
    minWidth: "0",
    maxWidth: `${gi}px`,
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
    fontSize: `${Bt(e)}px`,
    fontFamily: Dt(e)
  }), document.body.appendChild(n);
  const r = n.getBoundingClientRect();
  return n.remove(), Gs(r.width, r.height);
}
const vi = 11;
function qs(t, e, n, r, o) {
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
const Zs = 200, fn = /* @__PURE__ */ new Map();
function Js(t, e, n, r) {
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
function yi(t) {
  const e = Bt(t);
  if (t.type !== "note") return e;
  const n = Math.max(0, t.w - 24), r = Math.max(0, t.h - 24), o = `${t.fontFamily ?? "sans"}|${t.customFontFamily ?? ""}|${t.textAlign ?? ""}|${t.html ?? ""}|${t.text ?? ""}|${t.w}x${t.h}|${e}`, i = fn.get(o);
  if (i !== void 0) return i;
  const a = Dt(t), s = t.html ? t.html : Jt(t.text ?? "").replace(/\n/g, "<br>"), x = qs(
    s,
    { width: n, height: r },
    e,
    vi,
    (m, d, b) => Js(m, a, d, b)
  );
  return fn.size >= Zs && fn.clear(), fn.set(o, x), x;
}
const Qs = /* @__PURE__ */ new Set(["note", "card", "text", "rect", "ellipse", "triangle", "diamond", "hexagon", "star", "frame", "arrow"]);
function tc({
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
  renderShapeBody: b,
  setEditingId: f,
  onBendHandleDown: y,
  onOrthogonalSegmentHandleDown: p,
  onResizeHandleDown: S,
  onRotateHandleDown: u,
  onSelectionRotateHandleDown: c,
  onConnectHandleDown: l,
  onArrowEndpointDown: g
}) {
  return /* @__PURE__ */ R(Et, { children: [
    t.map((h, v) => {
      const w = { zIndex: v + 1, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` };
      if (h.type === "draw") return null;
      if (h.type === "arrow") {
        const M = qt(h, o, i), z = M.routing === "orthogonal" && M.pathPoints ? Sr(M.pathPoints) : M.routing === "curved" ? Fe(0.5, M.start, M.control, M.end) : { x: (M.start.x + M.end.x) / 2, y: (M.start.y + M.end.y) / 2 }, Y = n === h.id, X = In(h), C = e.has(h.id), T = Oe(h).trim(), D = X || (C ? "관계 입력" : "");
        return !D && !Y ? null : /* @__PURE__ */ I("div", { "data-canvas-paint-id": h.id, className: "absolute top-0 left-0 origin-top-left", style: w, children: /* @__PURE__ */ I("div", { "data-canvas-arrow-label-hit-area": !0, className: "absolute flex items-center justify-center", style: { left: z.x - 90, top: z.y - 18, width: 180, height: 36 }, onDoubleClick: (H) => {
          H.stopPropagation(), f(h.id);
        }, children: (D || Y) && /* @__PURE__ */ I(
          "div",
          {
            "data-canvas-arrow-label": "true",
            "aria-label": T ? `관계 설명: ${T}` : "관계 설명 입력",
            title: Y ? void 0 : T ? "더블클릭하여 관계 설명 편집" : "더블클릭하여 관계 입력",
            className: `px-3 py-1 rounded-full border-2 shadow-sm ${m ? "bg-slate-900 border-slate-600 text-slate-100" : "bg-white border-slate-300 text-slate-800"}`,
            style: {
              fontSize: Bt(h),
              fontFamily: Dt(h),
              maxWidth: "100%",
              minWidth: Y ? 120 / r.z : void 0,
              minHeight: Y ? 28 / r.z : void 0,
              color: h.textColor
            },
            children: Y ? d("text-center whitespace-nowrap") : /* @__PURE__ */ I("span", { dangerouslySetInnerHTML: { __html: D } }, "canvas-view")
          }
        ) }) }, h.id);
      }
      const $ = e.has(h.id), k = Kt(h);
      return /* @__PURE__ */ I("div", { "data-canvas-paint-id": h.id, className: "absolute top-0 left-0 origin-top-left", style: w, children: /* @__PURE__ */ I(
        "div",
        {
          "data-canvas-locked": h.locked ? "true" : void 0,
          "data-canvas-shape-id": h.id,
          "data-canvas-shape-type": h.type,
          "data-canvas-selected": $ ? "true" : void 0,
          "data-canvas-text-align": Ht(h),
          "data-canvas-text-color": h.textColor,
          "data-canvas-font-size": Bt(h),
          "data-canvas-font-family": h.fontFamily === "custom" ? h.customFontFamily ?? "custom" : h.fontFamily ?? "sans",
          "data-canvas-manual-size": h.manualSize ? "true" : void 0,
          "data-canvas-group-id": h.groupId,
          "data-canvas-list-kind": Us(h),
          onDoubleClick: (M) => {
            M.stopPropagation(), !h.locked && Qs.has(h.type) && f(h.id);
          },
          "data-canvas-x": h.x,
          "data-canvas-y": h.y,
          "data-canvas-width": h.w,
          "data-canvas-height": h.h,
          className: "absolute",
          style: { left: k.minX, top: k.minY, width: k.maxX - k.minX, height: k.maxY - k.minY, transform: h.rotation ? `rotate(${h.rotation}rad)` : void 0, transformOrigin: "center" },
          children: b(h)
        }
      ) }, h.id);
    }),
    e.size === 1 && t.filter((h) => h.type !== "draw" && h.type !== "arrow" && !h.locked && e.has(h.id)).map((h) => {
      const v = Kt(h);
      return /* @__PURE__ */ I("div", { "data-canvas-selection-id": h.id, className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ R("div", { className: "absolute", style: { left: v.minX, top: v.minY, width: v.maxX - v.minX, height: v.maxY - v.minY, transform: h.rotation ? `rotate(${h.rotation}rad)` : void 0, transformOrigin: "center" }, children: [
        /* @__PURE__ */ I("div", { "data-canvas-selection-box": "true", className: "absolute -inset-0.5 pointer-events-none", style: { outline: `${2 / r.z}px solid ${ot.blue}` } }),
        /* @__PURE__ */ R(Et, { children: [
          ["nw", "ne", "sw", "se"].map((w) => /* @__PURE__ */ I("div", { "data-canvas-resize-handle": w, onPointerDown: ($) => S($, h, w), className: "absolute pointer-events-auto z-20 bg-white border-2 border-blue-600 rounded-sm", style: { width: 10 / r.z, height: 10 / r.z, cursor: `${w}-resize`, left: w.includes("w") ? -5 / r.z : void 0, right: w.includes("e") ? -5 / r.z : void 0, top: w.includes("n") ? -5 / r.z : void 0, bottom: w.includes("s") ? -5 / r.z : void 0 } }, w)),
          /* @__PURE__ */ I("div", { onPointerDown: (w) => u(w, h), "data-canvas-rotate-handle": "shape", title: "드래그해서 회전 (Shift로 15도 단위)", className: "absolute pointer-events-auto z-20 bg-blue-600 rounded-full", style: { width: 16 / r.z, height: 16 / r.z, left: "50%", marginLeft: -8 / r.z, top: -32 / r.z, cursor: "grab", touchAction: "none" } })
        ] })
      ] }) }, `selection-${h.id}`);
    }),
    (e.size > 1 || i.some((h) => h.type === "draw" && e.has(h.id))) && (() => {
      const h = i.filter(($) => e.has($.id));
      if (h.length === 0) return null;
      const v = h.some(($) => !$.locked), w = h.reduce(($, k) => {
        const M = wt(k);
        return {
          minX: Math.min($.minX, M.minX),
          minY: Math.min($.minY, M.minY),
          maxX: Math.max($.maxX, M.maxX),
          maxY: Math.max($.maxY, M.maxY)
        };
      }, wt(h[0]));
      return /* @__PURE__ */ I("div", { "data-canvas-selection-group": "true", className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ I("div", { className: "absolute", style: { left: w.minX, top: w.minY, width: w.maxX - w.minX, height: w.maxY - w.minY, outline: `${2 / r.z}px solid ${ot.blue}` }, children: v && /* @__PURE__ */ I("div", { "data-canvas-rotate-handle": "selection", onPointerDown: c, title: "드래그해서 회전 (Shift로 15도 단위)", className: "absolute pointer-events-auto bg-blue-600 rounded-full", style: { width: 16 / r.z, height: 16 / r.z, left: "50%", marginLeft: -8 / r.z, top: -32 / r.z, cursor: "grab", touchAction: "none" } }) }) });
    })(),
    x !== !1 && t.filter((h) => kn.includes(h.type) && (e.has(h.id) || h.id === s || h.locked)).map((h) => {
      const v = Kt(h), w = v.maxX - v.minX, $ = v.maxY - v.minY, k = Math.min(40 / r.z, Math.max(16 / r.z, Math.min(w, $) * 0.6)), M = 10 / r.z;
      return /* @__PURE__ */ I("div", { className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ I("div", { className: "absolute", style: { left: v.minX, top: v.minY, width: w, height: $, transform: h.rotation ? `rotate(${h.rotation}rad)` : void 0, transformOrigin: "center" }, children: ["n", "s", "w", "e"].map((z) => {
        const Y = z === "n" ? { left: "50%", top: -k / 2, marginLeft: -k / 2 } : z === "s" ? { left: "50%", bottom: -k / 2, marginLeft: -k / 2 } : z === "w" ? { top: "50%", left: -k / 2, marginTop: -k / 2 } : { top: "50%", right: -k / 2, marginTop: -k / 2 };
        return /* @__PURE__ */ I(
          "div",
          {
            "data-canvas-connect-dot": z,
            onPointerDown: (X) => l(X, h),
            title: "드래그해서 연결 (관계 생성)",
            className: "absolute pointer-events-auto z-20 flex items-center justify-center",
            style: { ...Y, width: k, height: k, cursor: "crosshair" },
            children: /* @__PURE__ */ I("div", { className: "rounded-full bg-blue-600 border-2 border-white shadow-sm", style: { width: M, height: M } })
          },
          `dot-${z}`
        );
      }) }) }, `connect-${h.id}`);
    }),
    e.size === 1 && i.filter((h) => h.type === "arrow" && !h.locked && e.has(h.id)).map((h) => {
      const v = qt(h, o, i), w = ($, k) => ({
        left: ($.x - r.x) * r.z - k / 2,
        top: ($.y - r.y) * r.z - k / 2
      });
      return /* @__PURE__ */ R(dt.Fragment, { children: [
        v.routing === "orthogonal" && v.pathPoints && v.pathPoints.length > 2 ? v.pathPoints.slice(0, -1).map(($, k) => {
          var Y;
          const M = (Y = v.pathPoints) == null ? void 0 : Y[k + 1];
          if (!M) return null;
          const z = { x: ($.x + M.x) / 2, y: ($.y + M.y) / 2 };
          return /* @__PURE__ */ I("div", { "data-canvas-arrow-segment-handle": k, onPointerDown: (X) => p(X, h, k), title: "드래그해서 직각선 구간 이동", className: "absolute z-50 pointer-events-auto rounded-sm bg-white border-2 border-blue-600", style: { zIndex: t.length + 3, width: 12, height: 12, ...w(z, 12), cursor: $.x === M.x ? "ew-resize" : "ns-resize" } }, `segment-${k}`);
        }) : v.routing === "curved" && /* @__PURE__ */ I("div", { "data-canvas-arrow-bend-handle": !0, onPointerDown: ($) => y($, h), title: "드래그해서 곡선 휘기", className: "absolute z-50 pointer-events-auto rounded-full bg-white border-2 border-blue-600", style: { zIndex: t.length + 3, width: 10, height: 10, left: (v.start.x + v.end.x) / 2 * r.z - r.x * r.z - 5, top: (v.start.y + v.end.y) / 2 * r.z - r.y * r.z - 10, cursor: "grab" } }),
        ["start", "end"].map(($) => {
          const k = $ === "start" ? v.start : v.end;
          return /* @__PURE__ */ I("div", { "data-canvas-arrow-endpoint": $, onPointerDown: (M) => g(M, h, $), title: "드래그해서 끝점 이동 (노드 위에 놓으면 연결)", className: "absolute z-50 pointer-events-auto bg-white border-2 border-blue-600 rounded-full", style: { zIndex: t.length + 3, width: 12, height: 12, ...w(k, 12), cursor: "grab" } }, $);
        })
      ] }, `arrow-handles-${h.id}`);
    }),
    i.filter((h) => h.locked).map((h) => {
      const v = Kt(h);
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
function ec(t, e, n, r, o) {
  var $;
  const i = ct(null), [a, s] = ut({ width: 380, height: 260 });
  ee(() => {
    const k = i.current;
    if (!k) return;
    const M = () => {
      const Y = Math.max(1, Math.ceil(k.getBoundingClientRect().width)), X = Math.max(1, Math.ceil(k.getBoundingClientRect().height));
      s((C) => C.width === Y && C.height === X ? C : { width: Y, height: X });
    };
    if (M(), typeof ResizeObserver > "u") return;
    const z = new ResizeObserver(M);
    return z.observe(k), () => z.disconnect();
  }, [t, n, e]);
  const x = a.width, m = a.height, d = e.reduce((k, M) => {
    const z = wt(M);
    return {
      minX: Math.min(k.minX, z.minX),
      minY: Math.min(k.minY, z.minY),
      maxX: Math.max(k.maxX, z.maxX),
      maxY: Math.max(k.maxY, z.maxY)
    };
  }, wt(t)), b = (d.minX - r.x) * r.z, f = (d.minY - r.y) * r.z, y = (d.maxX - r.x) * r.z, p = (d.maxY - r.y) * r.z, S = Math.max(8, o.width - x - 8), u = Math.max(8, o.height - m - 8), c = (k, M) => ({ left: Math.min(Math.max(8, k), S), top: Math.min(Math.max(8, M), u) }), l = [
    c((b + y) / 2 - x / 2, f - m - 12),
    c((b + y) / 2 - x / 2, p + 12),
    c((o.width - x) / 2, 12),
    c(b - x - 12, f + (p - f - m) / 2),
    c(y + 12, f + (p - f - m) / 2)
  ], g = n.map((k) => {
    const M = wt(k);
    return { left: (M.minX - r.x) * r.z, top: (M.minY - r.y) * r.z, right: (M.maxX - r.x) * r.z, bottom: (M.maxY - r.y) * r.z };
  });
  if (t.type === "arrow") {
    const k = qt(t, new Map(n.map((X) => [X.id, X])), n), M = k.routing === "orthogonal" && k.pathPoints ? Sr(k.pathPoints) : { x: (k.start.x + k.end.x) / 2, y: (k.start.y + k.end.y) / 2 }, z = 180 * r.z, Y = 36 * r.z;
    g.push({
      left: (M.x - r.x) * r.z - z / 2,
      top: (M.y - r.y) * r.z - Y / 2,
      right: (M.x - r.x) * r.z + z / 2,
      bottom: (M.y - r.y) * r.z + Y / 2
    });
  }
  const h = l[0], v = (k, M) => {
    const z = Math.max(0, Math.min(k.left + x, M.right) - Math.max(k.left, M.left)), Y = Math.max(0, Math.min(k.top + m, M.bottom) - Math.max(k.top, M.top));
    return z * Y;
  }, w = (($ = l.map((k) => ({
    candidate: k,
    overlap: g.reduce((M, z) => M + v(k, z), 0),
    distance: Math.hypot(k.left - h.left, k.top - h.top)
  })).sort((k, M) => k.overlap - M.overlap || k.distance - M.distance)[0]) == null ? void 0 : $.candidate) ?? h;
  return { inspectorRef: i, position: w };
}
function Ir(t) {
  var e;
  return t.type === "card" && ((e = t.category) == null ? void 0 : e.toLowerCase()) === "diagram";
}
function nc(t) {
  const e = t.type === "image" ? [] : ["color"];
  return t.type === "arrow" ? e.push("arrow") : t.type !== "image" && t.type !== "draw" && e.push("text"), e.push("arrange"), Ir(t) && e.push("diagram"), e;
}
function Pl(t) {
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
const rc = "#3b82f6";
function Me(t, e, n) {
  return Math.min(n, Math.max(e, t));
}
function vn(t) {
  return Math.round(Me(t, 0, 255)).toString(16).padStart(2, "0");
}
function oc(t) {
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
    const s = r.split(/[,/\s]+/).filter(Boolean).slice(0, 3).map(oc);
    if (s.length === 3) return `#${s.map(vn).join("")}`;
  }
  return {
    black: "#000000",
    blue: "#0000ff",
    green: "#008000",
    red: "#ff0000",
    white: "#ffffff",
    yellow: "#ffff00"
  }[e] ?? rc;
}
function xo(t) {
  const e = Ge(t).slice(1), n = Number.parseInt(e.slice(0, 2), 16) / 255, r = Number.parseInt(e.slice(2, 4), 16) / 255, o = Number.parseInt(e.slice(4, 6), 16) / 255, i = Math.max(n, r, o), a = Math.min(n, r, o), s = i - a;
  let x = 0;
  return s !== 0 && (i === n ? x = 60 * ((r - o) / s % 6) : i === r ? x = 60 * ((o - n) / s + 2) : x = 60 * ((n - r) / s + 4)), x < 0 && (x += 360), { hue: x, saturation: i === 0 ? 0 : s / i, value: i };
}
function mo({ hue: t, saturation: e, value: n }) {
  const r = (t % 360 + 360) % 360, o = n * e, i = o * (1 - Math.abs(r / 60 % 2 - 1)), a = n - o;
  let s = 0, x = 0, m = 0;
  return r < 60 ? [s, x, m] = [o, i, 0] : r < 120 ? [s, x, m] = [i, o, 0] : r < 180 ? [s, x, m] = [0, o, i] : r < 240 ? [s, x, m] = [0, i, o] : r < 300 ? [s, x, m] = [i, 0, o] : [s, x, m] = [o, 0, i], `#${vn((s + a) * 255)}${vn((x + a) * 255)}${vn((m + a) * 255)}`;
}
function ic(t, e) {
  return Math.abs(t.hue - e.hue) < 0.01 && Math.abs(t.saturation - e.saturation) < 1e-3 && Math.abs(t.value - e.value) < 1e-3;
}
function wi({ value: t, onChange: e }) {
  const [n, r] = ut(() => xo(t)), o = ct(null), i = ct(null), a = ct(null);
  zt(() => {
    const l = xo(t);
    r((g) => ic(g, l) ? g : l);
  }, [t]);
  const s = (l) => {
    r(l), e(mo(l));
  }, x = (l) => {
    var $;
    const g = ($ = o.current) == null ? void 0 : $.getBoundingClientRect();
    if (!g) return;
    const h = l.clientX - (g.left + g.width / 2), v = l.clientY - (g.top + g.height / 2), w = Math.atan2(v, h) * 180 / Math.PI + 90;
    s({ ...n, hue: (w + 360) % 360 });
  }, m = (l) => {
    var h;
    const g = (h = i.current) == null ? void 0 : h.getBoundingClientRect();
    g && s({
      ...n,
      saturation: Me((l.clientX - g.left) / g.width, 0, 1),
      value: Me(1 - (l.clientY - g.top) / g.height, 0, 1)
    });
  }, d = (l, g) => {
    var h, v;
    g.button !== 0 && g.pointerType !== "touch" || (g.preventDefault(), g.stopPropagation(), a.current = l, (v = (h = g.currentTarget).setPointerCapture) == null || v.call(h, g.pointerId), l === "hue" ? x(g) : m(g));
  }, b = (l) => {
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
  }, u = mo({ hue: n.hue, saturation: 1, value: 1 }), c = (l) => s({ ...n, hue: (n.hue + l + 360) % 360 });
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
        onPointerMove: b,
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
        onPointerMove: b,
        onPointerUp: f,
        onKeyDown: (l) => {
          const g = l.shiftKey ? 0.1 : 0.02;
          l.key === "ArrowLeft" && (l.preventDefault(), s({ ...n, saturation: Me(n.saturation - g, 0, 1) })), l.key === "ArrowRight" && (l.preventDefault(), s({ ...n, saturation: Me(n.saturation + g, 0, 1) })), l.key === "ArrowDown" && (l.preventDefault(), s({ ...n, value: Me(n.value - g, 0, 1) })), l.key === "ArrowUp" && (l.preventDefault(), s({ ...n, value: Me(n.value + g, 0, 1) }));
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
function ac({ s: t, isDarkMode: e, editing: n, installedFontFamilies: r, patchSelected: o, applyFormat: i, applyList: a, applyCustomFontFamily: s }) {
  const x = Bt(t), m = e ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100";
  return /* @__PURE__ */ R(Et, { children: [
    "      ",
    /* @__PURE__ */ R("div", { className: "flex flex-wrap items-center gap-2 pointer-events-none", children: [
      /* @__PURE__ */ I("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "텍스트" }),
      /* @__PURE__ */ R("label", { title: "글씨 색", className: "pointer-events-auto w-8 h-8 rounded-lg border relative overflow-hidden cursor-pointer flex items-center justify-center text-[11px] font-bold shadow-sm", style: { background: xe(t), color: ot.white, mixBlendMode: "normal" }, children: [
        /* @__PURE__ */ I("span", { "aria-hidden": "true", children: "A" }),
        /* @__PURE__ */ I("input", { "data-canvas-control": "text-color", type: "color", "aria-label": "글씨 색", value: t.textColor ?? xe(t), onChange: (d) => o({ textColor: d.target.value }), className: "absolute inset-0 opacity-0 cursor-pointer" })
      ] }),
      /* @__PURE__ */ R("div", { className: `pointer-events-none flex items-center gap-0.5 px-1 rounded-lg border ${e ? "border-slate-700 bg-slate-950/60" : "border-slate-200 bg-slate-50"}`, children: [
        /* @__PURE__ */ I("span", { className: "px-1 text-[10px] font-medium opacity-60", children: "크기" }),
        /* @__PURE__ */ I("button", { type: "button", title: "글씨 작게", "aria-label": "글씨 작게", onClick: () => o({ fontSize: Math.max(8, x - 2) }), className: `pointer-events-auto w-7 h-7 rounded-md flex items-center justify-center ${m}`, children: /* @__PURE__ */ I(Ma, { className: "w-3.5 h-3.5" }) }),
        /* @__PURE__ */ I("span", { className: "pointer-events-none w-8 text-center text-xs font-semibold tabular-nums", children: x }),
        /* @__PURE__ */ I("button", { type: "button", title: "글씨 크게", "aria-label": "글씨 크게", onClick: () => o({ fontSize: Math.min(96, x + 2) }), className: `pointer-events-auto w-7 h-7 rounded-md flex items-center justify-center ${m}`, children: /* @__PURE__ */ I(Sa, { className: "w-3.5 h-3.5" }) })
      ] }),
      /* @__PURE__ */ R("label", { className: `pointer-events-auto relative flex items-center h-8 rounded-lg border ${e ? "bg-slate-950 border-slate-700" : "bg-white border-slate-200"}`, children: [
        /* @__PURE__ */ I("select", { title: "글꼴", "aria-label": "글꼴", value: t.fontFamily ?? "sans", onChange: (d) => {
          const b = Rs(d.target.value);
          o(b === "custom" ? { fontFamily: "custom", customFontFamily: t.customFontFamily } : { fontFamily: b, customFontFamily: void 0 });
        }, className: `h-full min-w-20 appearance-none bg-transparent rounded-lg text-xs font-medium pl-2 pr-7 outline-none ${e ? "text-slate-200" : "text-slate-700"}`, children: Os.map((d) => /* @__PURE__ */ I("option", { value: d, className: e ? "bg-slate-900 text-slate-200" : "bg-white text-slate-800", children: Qt[d].label }, d)) }),
        /* @__PURE__ */ I($a, { className: "pointer-events-none absolute right-1.5 w-3.5 h-3.5 opacity-60" })
      ] }),
      t.fontFamily === "custom" && /* @__PURE__ */ R(Et, { children: [
        /* @__PURE__ */ I("input", { type: "text", list: `canvas-font-families-${t.id}`, title: "폰트 직접입력", "aria-label": "폰트 직접입력", defaultValue: t.customFontFamily ?? "", onBlur: (d) => s(d.target.value), onChange: (d) => d.currentTarget.value && s(d.currentTarget.value), onKeyDown: (d) => {
          d.key === "Enter" && (d.preventDefault(), s(d.currentTarget.value));
        }, onDoubleClick: (d) => d.stopPropagation(), onPointerDown: (d) => d.stopPropagation(), placeholder: "Noto Sans KR", className: `pointer-events-auto h-8 w-44 rounded-lg border px-2 text-xs ${e ? "bg-slate-950 border-slate-700" : "bg-white border-slate-200"}` }),
        /* @__PURE__ */ I("datalist", { id: `canvas-font-families-${t.id}`, children: r.map((d) => /* @__PURE__ */ I("option", { value: d }, d)) })
      ] })
    ] }),
    /* @__PURE__ */ R("div", { className: `flex flex-wrap items-center gap-2 pt-1.5 border-t pointer-events-none ${e ? "border-slate-700" : "border-slate-100"}`, children: [
      /* @__PURE__ */ I("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "문단" }),
      /* @__PURE__ */ I("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [["left", _o, "왼쪽 정렬"], ["center", Ao, "가운데 정렬"], ["right", Ho, "오른쪽 정렬"]].map(([d, b, f]) => /* @__PURE__ */ I("button", { type: "button", "aria-label": f, title: f, onClick: () => o({ textAlign: d }), className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${Ht(t) === d ? "bg-blue-600 text-white shadow-sm" : m}`, children: /* @__PURE__ */ I(b, { className: "w-4 h-4" }) }, d)) }),
      n && /* @__PURE__ */ R(Et, { children: [
        /* @__PURE__ */ I("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "목록" }),
        /* @__PURE__ */ I("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [["bullet", Ca, "글머리표 목록"], ["dash", null, "대시 목록"], ["number", za, "번호 목록"]].map(([d, b, f]) => /* @__PURE__ */ I("button", { type: "button", onClick: () => a(d), "aria-label": f, title: f, className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${m}`, children: b ? /* @__PURE__ */ I(b, { className: "w-4 h-4" }) : /* @__PURE__ */ I("span", { className: "text-base leading-none", children: "–" }) }, d)) }),
        /* @__PURE__ */ I("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [{ cmd: "bold", Icon: Ia, label: "굵게" }, { cmd: "italic", Icon: Xa, label: "기울임" }, { cmd: "underline", Icon: Ya, label: "밑줄" }].map(({ cmd: d, Icon: b, label: f }) => /* @__PURE__ */ I("button", { type: "button", onClick: () => i(d), "aria-label": f, title: f, className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${m}`, children: /* @__PURE__ */ I(b, { className: "w-4 h-4" }) }, d)) })
      ] })
    ] })
  ] });
}
const sc = [2, 4, 6, 8], go = Math.PI / 12;
function cc(t) {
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
      return bi(t);
  }
}
function vo(t) {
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
      return bi(t);
  }
}
function bi(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function rr(t) {
  return t.type === "note" || t.type === "card" || t.type === "rect" || t.type === "ellipse" || t.type === "triangle" || t.type === "diamond" || t.type === "hexagon" || t.type === "star";
}
function yo(t) {
  return t.type === "draw" || t.type === "arrow" || t.type === "frame" || t.type === "rect" || t.type === "ellipse" || t.type === "triangle" || t.type === "diamond" || t.type === "hexagon" || t.type === "star";
}
function lc({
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
  setActiveColor: b,
  patchSelected: f,
  applyFormat: y,
  applyList: p,
  applyCustomFontFamily: S,
  onClose: u
}) {
  var E;
  const c = a ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100", l = e.length > 1, g = e.some((P) => !!P.groupId), h = t.type === "draw", v = h || yo(t) && !rr(t) ? "stroke" : rr(t) ? "fill" : "text", [w, $] = ut(v), [k, M] = ut("");
  ee(() => $(v), [v, t.id]);
  const z = w === "text" ? xe(t) : w === "stroke" ? t.strokeColor ?? (t.color ? yt[t.color].border : ot.ink) : De(t);
  ee(() => M(Ge(z).toUpperCase()), [z]);
  const Y = Ge(z), X = (P) => {
    f(h || w === "stroke" ? { strokeColor: P } : w === "text" ? { textColor: P } : { fillColor: P });
  }, C = (P) => {
    b(P), f(h || w === "stroke" ? { color: P, strokeColor: void 0 } : w === "text" ? { textColor: yt[P].text } : { color: P, fillColor: void 0 }), d(!1);
  }, { inspectorRef: T, position: D } = ec(t, e, r, o, i), H = e.every(cc), nt = new Set(e.map(vo)).size === 1 ? vo(t) : void 0, L = nc(t), W = t.type === "image" ? "arrange" : t.type === "arrow" ? "arrow" : L[0] ?? "color", [O, U] = ut(W);
  ee(() => {
    L.includes(O) || U(W);
  }, [W, L, O]);
  const Z = t.type === "arrow" && !!((E = t.orthogonalWaypoints) != null && E.length), j = t.type === "arrow" ? t.arrowStart ?? "none" : "none", et = t.type === "arrow" ? t.arrowEnd ?? "arrow" : "arrow", lt = (P, V, N, _, J = _) => /* @__PURE__ */ I("button", { type: "button", title: _, "aria-label": J, onClick: N, className: `h-7 min-w-9 px-2 rounded text-[11px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 ${V ? "bg-blue-600 text-white" : c}`, children: P }), F = (P, V = "") => /* @__PURE__ */ I("span", { className: `px-1 text-[10px] font-semibold tracking-wide opacity-60 ${V}`, children: P }), G = (P, V, N, _, J = !1) => /* @__PURE__ */ I(
    "button",
    {
      type: "button",
      title: V,
      "aria-label": V,
      disabled: !_,
      onClick: N,
      className: `w-8 h-8 rounded-lg flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default ${J ? "text-rose-500 hover:bg-rose-500/10" : c}`,
      children: /* @__PURE__ */ I(P, { className: "w-4 h-4" })
    }
  ), it = { color: "색상", text: "텍스트", arrow: "선", arrange: "정렬", diagram: "Diagram" };
  return /* @__PURE__ */ R("div", { ref: T, "data-canvas-inspector": h ? "draw" : "text", className: `absolute z-40 pointer-events-auto flex flex-col gap-1.5 p-2 rounded-xl border shadow-xl backdrop-blur-sm max-w-[calc(100vw-2rem)] ${a ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-200 text-slate-700"}`, style: { left: D.left, top: D.top }, onPointerDown: (P) => {
    P.stopPropagation();
    const V = P.target instanceof Element ? P.target : null;
    V != null && V.closest("input, select, textarea") || P.preventDefault();
  }, onClick: (P) => P.stopPropagation(), children: [
    l ? /* @__PURE__ */ R("div", { className: "flex items-center gap-1 px-1 text-[11px] font-semibold opacity-70", children: [
      /* @__PURE__ */ R("span", { className: "flex-1", children: [
        e.length,
        "개 선택됨"
      ] }),
      u && /* @__PURE__ */ I("button", { type: "button", title: "설정 닫기", "aria-label": "설정 닫기", onClick: u, className: `w-10 h-10 rounded-lg flex items-center justify-center ${c}`, children: "×" })
    ] }) : /* @__PURE__ */ R("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ I("div", { className: "flex flex-wrap items-center gap-1 pointer-events-auto flex-1", role: "tablist", "aria-label": "선택 개체 도구 그룹", children: L.map((P) => /* @__PURE__ */ I("button", { type: "button", role: "tab", "aria-selected": O === P, onClick: () => U(P), className: `h-7 px-2.5 rounded-lg text-[11px] font-semibold transition-colors ${O === P ? "bg-blue-600 text-white" : c}`, children: it[P] }, P)) }),
      u && /* @__PURE__ */ I("button", { type: "button", title: "설정 닫기", "aria-label": "설정 닫기", onClick: u, className: `w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${c}`, children: "×" })
    ] }),
    /* @__PURE__ */ R("div", { className: "relative flex items-center gap-1.5 pointer-events-none", style: { display: l || O === "color" ? void 0 : "none" }, children: [
      /* @__PURE__ */ I("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: h ? "그리기" : "색상" }),
      /* @__PURE__ */ I("button", { type: "button", title: h ? "그리기 무지개 컬러휠" : "무지개 컬러휠", "aria-label": h ? "그리기 무지개 컬러휠" : "무지개 컬러휠", onClick: () => d((P) => !P), className: `pointer-events-auto w-8 h-8 rounded-lg border flex items-center justify-center transition-colors ${a ? "border-slate-700 hover:bg-slate-800" : "border-slate-200 hover:bg-slate-50"}`, children: /* @__PURE__ */ I("span", { className: "canvas-color-wheel-trigger", "aria-hidden": "true", children: /* @__PURE__ */ I("span", { className: "canvas-color-wheel-trigger-dot", style: { background: Y } }) }) }),
      x && /* @__PURE__ */ R("div", { "data-canvas-color-popover": !0, className: `pointer-events-auto absolute left-0 top-10 z-50 flex flex-col gap-2 p-2.5 rounded-xl border shadow-xl ${a ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`, children: [
        !h && /* @__PURE__ */ R("div", { className: "canvas-color-targets", role: "tablist", "aria-label": "세부 색상 대상", children: [
          rr(t) && /* @__PURE__ */ I("button", { type: "button", role: "tab", "aria-selected": w === "fill", onClick: () => $("fill"), className: w === "fill" ? "is-active" : "", children: "배경" }),
          yo(t) && /* @__PURE__ */ I("button", { type: "button", role: "tab", "aria-selected": w === "stroke", onClick: () => $("stroke"), className: w === "stroke" ? "is-active" : "", children: "선" }),
          /* @__PURE__ */ I("button", { type: "button", role: "tab", "aria-selected": w === "text", onClick: () => $("text"), className: w === "text" ? "is-active" : "", children: "글씨" })
        ] }),
        /* @__PURE__ */ I("div", { className: "canvas-color-presets", "aria-label": "기본 색상", children: zn.map((P) => /* @__PURE__ */ I("button", { type: "button", title: yt[P].label, "aria-label": `색 ${yt[P].label}`, onClick: () => C(P), className: "canvas-color-preset", style: { background: yt[P].bg, borderColor: yt[P].border, outline: t.color === P && !t.fillColor && !t.strokeColor ? `2px solid ${ot.blue}` : void 0, outlineOffset: 1 } }, P)) }),
        /* @__PURE__ */ I(wi, { value: z, onChange: X }),
        /* @__PURE__ */ R("label", { className: "canvas-color-hex", children: [
          /* @__PURE__ */ I("span", { children: "#" }),
          /* @__PURE__ */ I(
            "input",
            {
              "data-canvas-control": "color-hex",
              type: "text",
              inputMode: "text",
              "aria-label": "HEX 색상",
              value: k.replace(/^#/, ""),
              onChange: (P) => {
                const V = P.currentTarget.value.replace(/[^0-9a-f]/gi, "").slice(0, 6);
                M(`#${V}`.toUpperCase()), V.length === 6 && X(`#${V}`);
              },
              onBlur: () => M(Ge(z).toUpperCase()),
              onPointerDown: (P) => P.stopPropagation(),
              className: "canvas-color-hex-input"
            }
          )
        ] })
      ] })
    ] }),
    !l && O !== "color" && !h && /* @__PURE__ */ R(Et, { children: [
      O === "text" && /* @__PURE__ */ I(ac, { s: t, isDarkMode: a, editing: s, installedFontFamilies: m, patchSelected: f, applyFormat: y, applyList: p, applyCustomFontFamily: S }),
      (O === "arrange" && t.type === "card" || O === "arrow" && t.type === "arrow") && /* @__PURE__ */ R("div", { className: `flex flex-wrap items-center gap-2 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
        t.type === "card" && /* @__PURE__ */ R(Et, { children: [
          /* @__PURE__ */ I("div", { className: `w-px h-6 ${a ? "bg-slate-700" : "bg-slate-200"}` }),
          /* @__PURE__ */ I("input", { type: "text", title: "카드 Type", "aria-label": "카드 Type", value: t.category ?? "", placeholder: "TYPE", onPointerDown: (P) => P.stopPropagation(), onChange: (P) => f({ category: P.target.value.toUpperCase() }), className: `h-7 w-24 rounded text-[11px] px-1.5 border uppercase ${a ? "bg-slate-950 border-slate-700 text-slate-200" : "bg-white border-slate-200 text-slate-700"}` })
        ] }),
        t.type === "arrow" && /* @__PURE__ */ R("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ R("div", { className: "flex items-center gap-1", children: [
            F("경로"),
            lt("직선", (t.routing ?? "straight") === "straight", () => f({ routing: "straight", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직선"),
            lt("직각", t.routing === "orthogonal", () => f({ routing: "orthogonal", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직각: 자동으로 장애물 회피"),
            lt("곡선", (t.routing ?? "") === "curved", () => f({ routing: "curved", bend: t.bend || 60, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "곡선"),
            Z && lt("자동", !1, () => f({ routing: "orthogonal", orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직각 경로를 자동으로 다시 계산")
          ] }),
          /* @__PURE__ */ R("div", { className: "flex items-center gap-1", children: [
            F("선"),
            lt("—", (t.strokeStyle ?? "solid") === "solid", () => f({ strokeStyle: "solid" }), "실선"),
            lt("- -", t.strokeStyle === "dashed", () => f({ strokeStyle: "dashed" }), "파선"),
            lt("···", t.strokeStyle === "dotted", () => f({ strokeStyle: "dotted" }), "점선")
          ] }),
          /* @__PURE__ */ R("div", { className: "flex items-center gap-1", children: [
            F("시작"),
            lt(j === "none" ? "○" : j === "dot" ? "●" : "◀", j !== "none", () => f({ arrowStart: j === "none" ? "arrow" : j === "arrow" ? "dot" : "none" }), "시작점 표식", `시작점 표식: ${j === "none" ? "없음" : j === "dot" ? "점" : "화살표"}`)
          ] }),
          /* @__PURE__ */ R("div", { className: "flex items-center gap-1", children: [
            F("끝"),
            lt(et === "none" ? "○" : et === "dot" ? "●" : "▶", et !== "none", () => f({ arrowEnd: et === "arrow" ? "dot" : et === "dot" ? "none" : "arrow" }), "끝점 표식", `끝점 표식: ${et === "none" ? "없음" : et === "dot" ? "점" : "화살표"}`)
          ] })
        ] })
      ] }),
      O === "diagram" && /* @__PURE__ */ I("div", { className: `pt-1.5 border-t text-[11px] opacity-70 ${a ? "border-slate-700" : "border-slate-100"}`, children: "Mermaid 소스는 오른쪽 Diagram 편집기에서 수정할 수 있습니다." })
    ] }),
    (l || O === "arrange") && /* @__PURE__ */ R("div", { className: "flex flex-wrap items-center gap-1 pointer-events-auto", children: [
      G(Ea, "맨 앞으로", () => n.reorderSelected("front"), !0),
      G(Ro, "앞으로", () => n.reorderSelected("forward"), !0),
      G(Uo, "뒤로", () => n.reorderSelected("backward"), !0),
      G(Ta, "맨 뒤로", () => n.reorderSelected("back"), !0)
    ] }),
    H && (l || O === "color" || O === "arrow") && /* @__PURE__ */ R("div", { className: `flex flex-wrap items-center gap-1 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
      F("굵기"),
      sc.map((P) => /* @__PURE__ */ I(dt.Fragment, { children: lt(String(P), nt === P, () => f({ strokeWidth: P }), `굵기 ${P}`) }, P))
    ] }),
    /* @__PURE__ */ R("div", { className: `canvas-selection-actions flex flex-wrap items-center gap-1 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
      F("선택", "canvas-selection-label"),
      /* @__PURE__ */ R("div", { className: "canvas-selection-action-buttons flex flex-wrap items-center gap-1 pointer-events-auto", children: [
        G(Bo, "그룹 (Ctrl+G)", n.group, l),
        G(Na, "그룹 해제 (Ctrl+Shift+G)", n.ungroup, g),
        G(Pa, "복사 (Ctrl+C)", n.copySelected, !0),
        G(La, "붙여넣기 (Ctrl+V)", () => {
          n.pasteClipboard();
        }, !0),
        G(dr, "복제", n.duplicateSelected, !0),
        G(Ko, "잠금/잠금 해제 (⇧⌘L)", n.toggleLocked, !0),
        G(Da, "왼쪽으로 15도 회전", () => n.rotateSelected(-go), !0),
        G(Go, "오른쪽으로 15도 회전", () => n.rotateSelected(go), !0),
        G(Fa, "회전 초기화", () => n.rotateSelected(0), !0),
        G(jo, "삭제 (Delete)", n.deleteSelected, !0, !0)
      ] })
    ] })
  ] });
}
const uc = [2, 4, 6, 8], dc = ["small", "medium", "large"], wo = { small: "작게", medium: "보통", large: "크게" }, pn = 28, Lt = 36, hc = [
  { tool: "draw", label: "펜", Icon: Wa },
  { tool: "highlighter", label: "형광펜", Icon: _a },
  { tool: "eraser", label: "지우개", Icon: Aa },
  { tool: "lasso", label: "올가미 선택", Icon: Ha }
], ki = "chois_canvas_strip_layout", bo = { orientation: "horizontal", position: null };
function fc() {
  try {
    const t = typeof window > "u" ? null : window.localStorage.getItem(ki);
    if (!t) return bo;
    const e = JSON.parse(t), n = e.orientation === "vertical" ? "vertical" : "horizontal", r = e.position && Number.isFinite(e.position.x) && Number.isFinite(e.position.y) ? { x: e.position.x, y: e.position.y } : null;
    return { orientation: n, position: r };
  } catch {
    return bo;
  }
}
function ko(t) {
  try {
    typeof window < "u" && window.localStorage.setItem(ki, JSON.stringify(t));
  } catch {
  }
}
function or(t, e, n) {
  return {
    x: Math.round(Math.min(Math.max(8, t.x), Math.max(8, n.width - e.width - 8))),
    y: Math.round(Math.min(Math.max(8, t.y), Math.max(8, n.height - e.height - 8)))
  };
}
function pc(t) {
  return t === "draw" || t === "highlighter" || t === "eraser" || t === "lasso";
}
function vr(t, e) {
  return { boxShadow: `0 0 0 2px ${e ? "#0f172a" : "#ffffff"}, 0 0 0 4px ${t}` };
}
function xc({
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
  onSelectStrokeWidth: b,
  onSelectTool: f,
  eraserSettings: y,
  onSelectEraserSettings: p,
  holdToShape: S,
  onSelectHoldToShape: u
}) {
  const [c, l] = ut(null), [g, h] = ut(fc), v = ct(null), w = ct(null), $ = pc(t), k = g.orientation === "vertical", M = (E) => {
    h(E), ko(E);
  }, z = () => {
    const E = v.current, P = (E == null ? void 0 : E.offsetParent) ?? (E == null ? void 0 : E.parentElement);
    return !E || !P ? null : { wrapper: E.getBoundingClientRect(), container: P.getBoundingClientRect() };
  };
  ee(() => {
    if (!$ || !g.position) return;
    const E = z();
    if (!E || E.container.width === 0) return;
    const P = or(g.position, E.wrapper, E.container);
    (P.x !== g.position.x || P.y !== g.position.y) && M({ ...g, position: P });
  });
  const Y = (E) => {
    const P = z();
    if (P) {
      E.preventDefault(), w.current = {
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
    const P = w.current;
    if (!P || P.pointerId !== E.pointerId) return;
    const V = z();
    if (!V) return;
    const N = or(
      { x: P.originX + E.clientX - P.startX, y: P.originY + E.clientY - P.startY },
      V.wrapper,
      V.container
    );
    h((_) => ({ ..._, position: N }));
  }, C = (E) => {
    !w.current || w.current.pointerId !== E.pointerId || (w.current = null, h((P) => (ko(P), P)));
  }, T = (E) => {
    const P = E.shiftKey ? 64 : 16, V = { ArrowLeft: [-P, 0], ArrowRight: [P, 0], ArrowUp: [0, -P], ArrowDown: [0, P] }[E.key];
    if (E.key === "Home") {
      E.preventDefault(), M({ ...g, position: null });
      return;
    }
    if (!V) return;
    const N = z();
    if (!N) return;
    E.preventDefault();
    const _ = g.position ?? { x: N.wrapper.left - N.container.left, y: N.wrapper.top - N.container.top };
    M({ ...g, position: or({ x: _.x + V[0], y: _.y + V[1] }, N.wrapper, N.container) });
  };
  if (!$) return null;
  const D = g.position ? g.position.x > (typeof window > "u" ? 0 : window.innerWidth / 2) : !0, H = t === "draw" || t === "highlighter", B = t === "eraser", nt = n ?? yt[e].border, L = t === "highlighter", W = H ? c : null, O = (E) => l((P) => P === E ? null : E), U = m ? "bg-slate-900/90 border-slate-700 text-slate-200 shadow-slate-950/40" : "bg-white/90 border-slate-200 text-slate-700 shadow-slate-300/40", Z = m ? "hover:bg-slate-800 text-slate-300" : "hover:bg-slate-100 text-slate-700", j = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500", et = /* @__PURE__ */ I(
    "span",
    {
      "aria-hidden": "true",
      style: { width: k ? 24 : 1, height: k ? 1 : 24, flex: "none", alignSelf: "center", background: m ? "#334155" : "#e2e8f0" }
    }
  ), lt = (E, P, V = 0) => k ? { display: "grid", gridTemplateColumns: `repeat(${P}, auto)`, gap: E, padding: V, justifyContent: "center", flex: "none" } : { display: "flex", alignItems: "center", gap: E, padding: V, flex: "none" }, F = { background: "#2563eb", color: "#ffffff" }, G = (E, P, V, N) => /* @__PURE__ */ I(
    "button",
    {
      type: "button",
      "aria-label": E,
      "aria-pressed": P,
      title: N,
      onClick: V,
      className: `rounded-lg px-2 py-1 text-xs font-semibold ${j} ${Z}`,
      style: { minHeight: Lt, whiteSpace: "nowrap", flex: "none", ...P ? F : {} },
      children: E
    },
    E
  ), it = L ? "형광펜 설정" : B ? "지우개 설정" : t === "lasso" ? "올가미 선택" : "펜 설정";
  return /* @__PURE__ */ R(
    "div",
    {
      ref: v,
      "data-canvas-pen-palette": "true",
      "data-canvas-pen-current-color": nt,
      "data-canvas-strip-orientation": g.orientation,
      "data-canvas-strip-moved": g.position ? "true" : void 0,
      className: `absolute z-40 pointer-events-auto${g.position ? "" : " top-4"}`,
      style: g.position ? { left: g.position.x, top: g.position.y, maxWidth: "calc(100% - 16px)", maxHeight: "calc(100% - 16px)", display: "flex", flexDirection: "column" } : k ? { right: 16, maxHeight: "calc(100% - 96px)", display: "flex", flexDirection: "column" } : { left: "50%", transform: "translateX(-50%)", maxWidth: "calc(100% - 32px)", maxHeight: "calc(100% - 96px)", display: "flex", flexDirection: "column" },
      onPointerDown: (E) => E.stopPropagation(),
      onClick: (E) => E.stopPropagation(),
      children: [
        /* @__PURE__ */ R(
          "div",
          {
            role: "toolbar",
            "aria-label": it,
            "aria-orientation": g.orientation,
            className: `border shadow-xl backdrop-blur-md ${U}`,
            style: {
              display: "flex",
              flexDirection: k ? "column" : "row",
              alignItems: "center",
              gap: 8,
              padding: k ? "10px 6px" : "6px 10px",
              borderRadius: k ? 24 : 999,
              overflowX: k ? "hidden" : "auto",
              overflowY: k ? "auto" : "hidden",
              // Shrinkable inside the flex-column wrapper, so a strip longer than
              // the screen scrolls instead of running off it.
              scrollbarWidth: "none",
              boxSizing: "border-box",
              maxWidth: "100%",
              minHeight: 0,
              minWidth: 0
            },
            children: [
              /* @__PURE__ */ I("div", { style: lt(0, 2), children: /* @__PURE__ */ I(
                "button",
                {
                  type: "button",
                  "aria-label": "필기 막대 이동",
                  title: "끌어서 옮기기 · 두 번 누르면 원래 자리 · 방향키로도 이동",
                  "data-canvas-strip-grip": "true",
                  onPointerDown: Y,
                  onPointerMove: X,
                  onPointerUp: C,
                  onPointerCancel: C,
                  onDoubleClick: () => M({ ...g, position: null }),
                  onKeyDown: T,
                  className: `rounded-lg flex items-center justify-center ${j} ${Z}`,
                  style: { width: k ? Lt : 22, height: k ? 22 : Lt, flex: "none", cursor: "grab", touchAction: "none" },
                  children: /* @__PURE__ */ I(Oa, { className: "w-4 h-4", "aria-hidden": "true", style: k ? { transform: "rotate(90deg)" } : void 0 })
                }
              ) }),
              f && /* @__PURE__ */ R(Et, { children: [
                /* @__PURE__ */ I("div", { role: "radiogroup", "aria-label": "필기 도구", style: lt(2, 2), children: hc.map(({ tool: E, label: P, Icon: V }) => {
                  const N = t === E;
                  return /* @__PURE__ */ I(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": N,
                      "aria-label": P,
                      title: P,
                      "data-canvas-strip-tool": E,
                      onClick: () => f(E),
                      className: `rounded-lg flex items-center justify-center ${j} ${Z}`,
                      style: { width: Lt, height: Lt, flex: "none", ...N ? F : {} },
                      children: /* @__PURE__ */ I(V, { className: "w-4 h-4", "aria-hidden": "true" })
                    },
                    E
                  );
                }) }),
                et
              ] }),
              H && /* @__PURE__ */ R(Et, { children: [
                /* @__PURE__ */ R("div", { role: "radiogroup", "aria-label": "펜 색상 선택", style: lt(6, 3, 4), children: [
                  zn.map((E) => {
                    const P = yt[E], V = !n && e === E;
                    return /* @__PURE__ */ I(
                      "button",
                      {
                        type: "button",
                        role: "radio",
                        "aria-checked": V,
                        title: `${P.label} 선택`,
                        "aria-label": P.label,
                        onClick: () => d(E),
                        "data-canvas-pen-color": E,
                        "data-selected": V ? "true" : void 0,
                        className: `rounded-full ${j}`,
                        style: {
                          width: pn,
                          height: pn,
                          flex: "none",
                          backgroundColor: P.border,
                          border: `1px solid ${P.border}`,
                          ...V ? vr(P.border, m) : {}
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
                      onClick: () => O("wheel"),
                      className: `relative rounded-full ${j}`,
                      style: {
                        width: pn,
                        height: pn,
                        flex: "none",
                        background: "conic-gradient(#ef4444, #f59e0b, #eab308, #22c55e, #06b6d4, #3b82f6, #8b5cf6, #ec4899, #ef4444)",
                        ...n ? vr(n, m) : {}
                      },
                      children: n && /* @__PURE__ */ I("span", { className: "absolute rounded-full border-2 border-white", style: { inset: 5, background: n } })
                    }
                  )
                ] }),
                et,
                /* @__PURE__ */ I("div", { role: "group", "aria-label": "두께", style: lt(2, 2), children: uc.map((E) => {
                  const P = o === E;
                  return /* @__PURE__ */ I(
                    "button",
                    {
                      type: "button",
                      title: `두께 ${E}px`,
                      "aria-label": `두께 ${E}px`,
                      "aria-pressed": P,
                      onClick: () => b(E),
                      className: `rounded-lg flex items-center justify-center transition-colors ${j} ${P ? "bg-blue-600 text-white" : Z}`,
                      style: { width: Lt, height: Lt },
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
                et,
                /* @__PURE__ */ I(
                  "button",
                  {
                    type: "button",
                    "aria-label": "펜 설정 더 보기",
                    "aria-expanded": W === "settings",
                    title: "보정 · 개체 정렬",
                    "data-canvas-pen-settings-toggle": "true",
                    onClick: () => O("settings"),
                    className: `rounded-lg flex items-center justify-center ${j} ${Z}`,
                    style: { width: Lt, height: Lt, flex: "none", ...W === "settings" ? F : {} },
                    children: /* @__PURE__ */ I(Ba, { className: "w-4 h-4", "aria-hidden": "true" })
                  }
                )
              ] }),
              B && y && p && /* @__PURE__ */ R(Et, { children: [
                /* @__PURE__ */ I("div", { role: "radiogroup", "aria-label": "지우개 크기", style: lt(2, 1), children: dc.map((E) => {
                  const P = y.size === E, V = Math.round(zr[E] * 0.8);
                  return /* @__PURE__ */ I(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": P,
                      "aria-label": `지우개 ${wo[E]}`,
                      title: `지우개 ${wo[E]}`,
                      onClick: () => p({ size: E }),
                      className: `rounded-lg flex items-center justify-center ${j} ${Z}`,
                      style: { width: Lt, height: Lt, flex: "none", ...P ? F : {} },
                      children: /* @__PURE__ */ I("span", { "aria-hidden": "true", style: { width: V, height: V, borderRadius: 999, border: "1.5px solid currentColor" } })
                    },
                    E
                  );
                }) }),
                et,
                G(
                  "손글씨만",
                  y.inkOnly,
                  () => p({ inkOnly: !y.inkOnly }),
                  "켜면 메모지·도형·이미지는 지우지 않고 손글씨만 지웁니다"
                ),
                G(
                  "획 전체",
                  y.wholeStroke,
                  () => p({ wholeStroke: !y.wholeStroke }),
                  "켜면 닿은 획을 통째로 지웁니다. 끄면 닿은 부분만 지웁니다"
                )
              ] }),
              t === "lasso" && /* @__PURE__ */ I("span", { className: "text-xs font-semibold", style: { whiteSpace: "nowrap", padding: k ? "2px 0" : "0 6px", flex: "none" }, children: "감싸서 선택" }),
              et,
              /* @__PURE__ */ I(
                "button",
                {
                  type: "button",
                  "aria-label": k ? "가로로 놓기" : "세로로 놓기",
                  title: k ? "필기 막대를 가로로" : "필기 막대를 세로로",
                  "data-canvas-strip-orientation-toggle": "true",
                  onClick: () => {
                    l(null), M({ ...g, orientation: k ? "horizontal" : "vertical" });
                  },
                  className: `rounded-lg flex items-center justify-center ${j} ${Z}`,
                  style: { width: Lt, height: Lt, flex: "none" },
                  children: /* @__PURE__ */ I(Go, { className: "w-4 h-4", "aria-hidden": "true" })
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
              ...k ? D ? { top: 0, right: "calc(100% + 8px)" } : { top: 0, left: "calc(100% + 8px)" } : { top: "calc(100% + 8px)", left: "50%", transform: "translateX(-50%)" },
              padding: 10,
              borderRadius: 16,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8
            },
            children: [
              W === "wheel" && r && /* @__PURE__ */ I(wi, { value: nt, onChange: r }),
              W === "settings" && /* @__PURE__ */ R(Et, { children: [
                /* @__PURE__ */ R("div", { role: "group", "aria-label": "새 획 보정", style: { display: "flex", gap: 2 }, children: [
                  G("보정 끔", i === "raw", () => s("raw"), "새로 그리는 획에 적용 · Apple Pencil 필압 반영"),
                  G("보정 켬", i === "smoothed", () => s("smoothed"), "새로 그리는 획에 적용")
                ] }),
                u && /* @__PURE__ */ R(
                  "button",
                  {
                    type: "button",
                    "aria-label": "멈추면 도형",
                    "aria-pressed": !!S,
                    title: "그리고 펜을 잠깐 멈추면 직선·원·사각형·삼각형으로 바꿉니다",
                    className: `rounded-lg px-2 py-1 text-xs font-semibold ${j} ${Z}`,
                    style: { minHeight: Lt, whiteSpace: "nowrap" },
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
                    className: `rounded-lg px-2 py-1 text-xs font-semibold ${j} ${Z}`,
                    style: { minHeight: Lt, whiteSpace: "nowrap" },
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
const Mo = 12, ye = 8;
function mc(t, e, n) {
  const r = (t.minX + t.maxX) / 2, o = t.minY - Mo - n.height, i = o >= ye ? "above" : "below", a = i === "above" ? o : t.maxY + Mo, s = Math.max(ye, e.width - n.width - ye), x = Math.max(ye, e.height - n.height - ye);
  return {
    placement: i,
    left: Math.min(Math.max(ye, r - n.width / 2), s),
    top: Math.min(Math.max(ye, a), x)
  };
}
const gc = [2, 4, 6, 8], vc = {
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
function yc(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function So(t) {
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
      return yc(t);
  }
}
function wc({
  selection: t,
  selectionActions: e,
  camera: n,
  canvasSize: r,
  isDarkMode: o,
  setActiveColor: i,
  patchSelected: a,
  onOpenInspector: s,
  onConvertInk: x,
  convertingInk: m,
  onSaveImage: d,
  savingImage: b,
  onCopyImage: f
}) {
  const y = ct(null), [p, S] = ut({ width: 320, height: 44 });
  ee(() => {
    const F = y.current;
    if (!F) return;
    const G = () => {
      const E = F.getBoundingClientRect(), P = Math.max(1, Math.ceil(E.width)), V = Math.max(1, Math.ceil(E.height));
      S((N) => N.width === P && N.height === V ? N : { width: P, height: V });
    };
    if (G(), typeof ResizeObserver > "u") return;
    const it = new ResizeObserver(G);
    return it.observe(F), () => it.disconnect();
  }, [t]);
  const u = t.every((F) => !!F.locked), c = t.every((F) => F.type === "draw"), l = t.length === 1 ? t[0] : null, g = t.length > 1, h = l !== null && vc[l.type] === !0, v = t.every(So), w = t.reduce(
    (F, G) => {
      const it = wt(G);
      return {
        minX: Math.min(F.minX, it.minX),
        minY: Math.min(F.minY, it.minY),
        maxX: Math.max(F.maxX, it.maxX),
        maxY: Math.max(F.maxY, it.maxY)
      };
    },
    wt(t[0])
  ), $ = {
    minX: (w.minX - n.x) * n.z,
    minY: (w.minY - n.y) * n.z,
    maxX: (w.maxX - n.x) * n.z,
    maxY: (w.maxY - n.y) * n.z
  }, k = mc($, r, p), [M, z] = ut(!1);
  ee(() => {
    z(!1);
  }, [t]);
  const Y = o ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100", X = (F, G, it, E = {}) => /* @__PURE__ */ I(
    "button",
    {
      type: "button",
      title: F,
      "aria-label": F,
      disabled: E.disabled,
      onClick: G,
      className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${E.active ? "bg-blue-600 text-white" : Y}`,
      children: /* @__PURE__ */ I(it, { className: "w-4 h-4" })
    },
    F
  ), C = (F, G, it, E = !1, P = !1) => /* @__PURE__ */ I(
    "button",
    {
      type: "button",
      title: G,
      "aria-label": G,
      disabled: P,
      onClick: it,
      className: `h-10 min-w-10 px-2 rounded-lg text-[11px] font-bold transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${E ? "bg-blue-600 text-white" : Y}`,
      children: F
    },
    `${G}-${F}`
  ), T = (F) => {
    i(F), a(c ? { color: F, strokeColor: void 0 } : { color: F, fillColor: void 0 }), z(!1);
  }, D = new Set(t.map((F) => (c ? F.strokeColor : F.fillColor) ? null : F.color ?? null)), H = D.size === 1 ? [...D][0] : null, B = c ? tn(t[0]) : De(t[0]), nt = l ? Bt(l) : 14, L = (l == null ? void 0 : l.type) === "arrow" ? l : null, W = L ? L.arrowStart ?? "none" : "none", O = L ? L.arrowEnd ?? "arrow" : "arrow", U = (L == null ? void 0 : L.routing) ?? "straight", Z = new Set(t.filter(So).map((F) => F.strokeWidth)), j = Z.size === 1 ? [...Z][0] : void 0, et = /* @__PURE__ */ R("div", { className: "relative", children: [
    /* @__PURE__ */ I(
      "button",
      {
        type: "button",
        title: "색상",
        "aria-label": "색상",
        disabled: u,
        onClick: () => z((F) => !F),
        className: `w-10 h-10 rounded-lg flex items-center justify-center disabled:opacity-30 ${Y}`,
        children: /* @__PURE__ */ I(
          "span",
          {
            "aria-hidden": "true",
            className: "block w-5 h-5 rounded-full border",
            style: {
              background: B,
              borderColor: o ? ot.slate600 : ot.slate300
            }
          }
        )
      }
    ),
    M && !u && /* @__PURE__ */ I(
      "div",
      {
        "data-canvas-color-popover": !0,
        className: `absolute left-0 z-50 p-2 rounded-xl border shadow-xl ${o ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`,
        style: { top: k.placement === "above" ? "100%" : void 0, bottom: k.placement === "below" ? "100%" : void 0 },
        children: /* @__PURE__ */ I("div", { className: "canvas-color-presets", "aria-label": "기본 색상", style: { width: 180 }, children: zn.map((F) => {
          const G = H === F;
          return /* @__PURE__ */ I(
            "button",
            {
              type: "button",
              title: yt[F].label,
              "aria-label": `색 ${yt[F].label}`,
              "aria-pressed": G,
              onClick: () => T(F),
              className: "canvas-color-preset",
              style: {
                background: yt[F].bg,
                borderColor: yt[F].border,
                ...G ? vr(yt[F].border, o) : {}
              }
            },
            F
          );
        }) })
      }
    )
  ] }), lt = v && /* @__PURE__ */ I(Et, { children: gc.map((F) => C(
    String(F),
    `굵기 ${F}`,
    () => a({ strokeWidth: F }),
    j === F,
    u
  )) });
  return /* @__PURE__ */ I(
    "div",
    {
      ref: y,
      "data-canvas-floating-bar": !0,
      role: "toolbar",
      "aria-label": "선택 개체 도구",
      className: `absolute z-40 pointer-events-auto flex items-center gap-1 px-1 rounded-xl border shadow-xl backdrop-blur-sm ${o ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-200 text-slate-700"}`,
      style: { left: k.left, top: k.top },
      onPointerDown: (F) => {
        F.stopPropagation();
        const G = F.target instanceof Element ? F.target : null;
        G != null && G.closest("input, select, textarea") || F.preventDefault();
      },
      onClick: (F) => F.stopPropagation(),
      children: u ? /* @__PURE__ */ R(Et, { children: [
        X("잠금 해제", e.toggleLocked, Rr),
        et,
        X("복제", () => {
        }, dr, { disabled: !0 }),
        X("자세한 설정", () => {
        }, Ur, { disabled: !0 })
      ] }) : /* @__PURE__ */ R(Et, { children: [
        et,
        h && /* @__PURE__ */ R(Et, { children: [
          C("−", "글씨 작게", () => a({ fontSize: Math.max(8, nt - 2) })),
          /* @__PURE__ */ I("span", { className: "w-8 text-center text-xs font-semibold tabular-nums", children: nt }),
          C("＋", "글씨 크게", () => a({ fontSize: Math.min(96, nt + 2) })),
          [
            ["left", _o, "왼쪽 정렬"],
            ["center", Ao, "가운데 정렬"],
            ["right", Ho, "오른쪽 정렬"]
          ].map(([F, G, it]) => /* @__PURE__ */ I(
            "button",
            {
              type: "button",
              title: it,
              "aria-label": it,
              onClick: () => a({ textAlign: F }),
              className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${Ht(l) === F ? "bg-blue-600 text-white" : Y}`,
              children: /* @__PURE__ */ I(G, { className: "w-4 h-4" })
            },
            F
          ))
        ] }),
        L && /* @__PURE__ */ R(Et, { children: [
          C("직선", "직선", () => a({ routing: "straight", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), U === "straight"),
          C("곡선", "곡선", () => a({ routing: "curved", bend: L.bend || 60, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), U === "curved"),
          C("꺾임", "꺾임", () => a({ routing: "orthogonal", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), U === "orthogonal"),
          C(
            W === "none" ? "○" : W === "dot" ? "●" : "◀",
            "시작점 표식",
            () => a({ arrowStart: W === "none" ? "arrow" : W === "arrow" ? "dot" : "none" }),
            W !== "none"
          ),
          C(
            O === "none" ? "○" : O === "dot" ? "●" : "▶",
            "끝점 표식",
            () => a({ arrowEnd: O === "arrow" ? "dot" : O === "dot" ? "none" : "arrow" }),
            O !== "none"
          )
        ] }),
        lt,
        x && t.length > 0 && t.every((F) => F.type === "draw") && X(m ? "글자로 변환 중…" : "글자로 변환", x, Ka, { disabled: m }),
        X(u ? "잠금 해제" : "잠금", e.toggleLocked, u ? Rr : Ko),
        X("복제", e.duplicateSelected, dr),
        d && X(b ? "이미지 만드는 중…" : "이미지로 저장", d, ja, { disabled: b }),
        f && X("이미지로 복사", f, Ra),
        X("앞으로", () => e.reorderSelected("forward"), Ro),
        X("뒤로", () => e.reorderSelected("backward"), Uo),
        g && X("그룹", e.group, Bo),
        /* @__PURE__ */ I(
          "button",
          {
            type: "button",
            title: "삭제",
            "aria-label": "삭제",
            "data-canvas-floating-delete": "true",
            onClick: e.deleteSelected,
            className: "w-10 h-10 rounded-lg flex items-center justify-center transition-colors text-rose-500 hover:bg-rose-500/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600",
            children: /* @__PURE__ */ I(jo, { className: "w-4 h-4" })
          }
        ),
        X("자세한 설정", s, Ur)
      ] })
    }
  );
}
function bc({ isDarkMode: t, onExit: e }) {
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
        /* @__PURE__ */ I(Ua, { "aria-hidden": "true", className: "h-4 w-4" }),
        /* @__PURE__ */ I("span", { children: "펜 모드 종료" })
      ]
    }
  );
}
function ir(t) {
  const e = t.closest("[data-canvas-board-id]");
  return (e == null ? void 0 : e.getAttribute("data-canvas-pen-mode")) === "true" || ["draw", "highlighter", "eraser"].includes((e == null ? void 0 : e.getAttribute("data-canvas-active-tool")) ?? "");
}
function kc({ category: t, onCommit: e }) {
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
        i.pointerType === "pen" || ir(i.currentTarget) || i.stopPropagation();
      },
      onDoubleClick: (i) => i.stopPropagation(),
      onClick: (i) => {
        n || ir(i.currentTarget) || r(!0);
      },
      onBlur: (i) => {
        if (!n) return;
        const a = (i.currentTarget.textContent || "").replace(/^\[\s*|\s*\]$/g, "").trim();
        e(a.toUpperCase() || "ENTITY"), r(!1);
      },
      onKeyDown: (i) => {
        !n && (i.key === "Enter" || i.key === " ") ? (i.preventDefault(), i.stopPropagation(), ir(i.currentTarget) || r(!0)) : n && i.key === "Enter" && (i.preventDefault(), i.stopPropagation(), i.currentTarget.blur());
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
function Mc({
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
      const w = f.strokeWidth ?? 2;
      return /* @__PURE__ */ I(
        "div",
        {
          "data-canvas-stroke-width": w,
          className: "w-full h-full rounded",
          style: { border: `${w / t.z}px solid ${n ? ot.slate600 : ot.slate400}` },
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
              children: p ? d("", { fontSize: 13 / t.z }) : Oe(f) || "프레임"
            }
          )
        }
      );
    }
    if (f.type === "note") {
      const w = yi(f);
      return /* @__PURE__ */ I(
        "div",
        {
          className: "w-full h-full flex items-center p-3",
          style: {
            background: De(f),
            color: y.text,
            borderRadius: 2,
            boxShadow: `0 ${3 / t.z}px ${10 / t.z}px rgba(15,23,42,0.18)`
          },
          children: p ? d("font-medium", { color: xe(f), fontSize: w, fontFamily: Dt(f), textAlign: Ht(f) }) : S ? /* @__PURE__ */ I("div", { "data-canvas-text-view": !0, className: "canvas-rich-text w-full font-medium whitespace-pre-wrap break-words overflow-hidden", style: { maxHeight: "100%", color: xe(f), fontSize: w, fontFamily: Dt(f), textAlign: Ht(f) }, dangerouslySetInnerHTML: { __html: S } }, "canvas-view") : /* @__PURE__ */ I("div", { "data-canvas-text-view": !0, className: "canvas-rich-text w-full font-medium whitespace-pre-wrap break-words overflow-hidden", style: { color: xe(f), fontSize: w, fontFamily: Dt(f), textAlign: Ht(f) }, children: /* @__PURE__ */ I("span", { className: "opacity-40", children: "메모 입력..." }) }, "canvas-view")
        }
      );
    }
    if (f.type === "card") {
      const w = f.cardStyle === "glass";
      return Ir(f) && x && !p ? /* @__PURE__ */ I("div", { className: "w-full h-full overflow-hidden rounded-2xl", "data-canvas-diagram": !0, children: x(f) }) : /* @__PURE__ */ R(
        "div",
        {
          className: "w-full h-full flex flex-col p-4 rounded-2xl text-white overflow-hidden",
          style: {
            background: w ? ot.glassFill : f.fillColor ?? ot.slateCard,
            backdropFilter: w ? "blur(12px)" : void 0,
            WebkitBackdropFilter: w ? "blur(12px)" : void 0,
            border: `1px solid ${w ? ot.glassBorder : ot.darkBorder}`,
            boxShadow: w ? ot.glassShadow : ot.cardShadow
          },
          children: [
            /* @__PURE__ */ I(
              kc,
              {
                category: f.category,
                onCommit: ($) => {
                  a((k) => k.map((M) => M.id === f.id ? { ...M, category: $ } : M)), s();
                }
              }
            ),
            p ? d("flex-1 font-medium", { color: f.textColor ?? ot.white, fontSize: Bt(f), fontFamily: Dt(f), textAlign: Ht(f) }) : /* @__PURE__ */ I("div", { "data-canvas-text-view": !0, className: "canvas-rich-text flex-1 font-medium break-words overflow-hidden", style: { color: f.textColor ?? ot.white, fontSize: Bt(f), fontFamily: Dt(f), textAlign: Ht(f) }, dangerouslySetInnerHTML: { __html: S } }, "canvas-view"),
            /* @__PURE__ */ R("div", { className: "text-[11px] text-slate-300 border-t border-white/10 pt-2 mt-1", children: [
              "• Type: ",
              f.category || "Entity"
            ] })
          ]
        }
      );
    }
    if (f.type === "text") {
      const w = n ? "text-slate-100" : "text-slate-900", $ = {
        className: `canvas-rich-text w-full h-full font-medium whitespace-pre-wrap break-words ${w}`,
        style: { color: f.textColor, fontSize: Bt(f), fontFamily: Dt(f), textAlign: Ht(f) }
      };
      return p ? d(`font-medium ${w}`, $.style) : S ? /* @__PURE__ */ I(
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
      const w = mr(f.src);
      return w ? /* @__PURE__ */ I(
        "img",
        {
          src: w,
          alt: f.fileName || "캔버스 이미지",
          className: "w-full h-full object-contain pointer-events-none rounded-lg",
          draggable: !1
        }
      ) : null;
    }
    const u = De(f), c = ii(f), l = xe(f);
    if (f.type === "triangle" || f.type === "diamond" || f.type === "hexagon" || f.type === "star") {
      const w = f.strokeWidth ?? 2;
      return /* @__PURE__ */ R("div", { className: "relative w-full h-full", children: [
        /* @__PURE__ */ I("svg", { className: "absolute inset-0 w-full h-full pointer-events-none", viewBox: `0 0 ${f.w} ${f.h}`, preserveAspectRatio: "none", children: /* @__PURE__ */ I("polygon", { "data-canvas-stroke-width": w, points: ai(f.type, f.w, f.h), fill: u, stroke: c, strokeWidth: w / t.z, strokeLinejoin: "round" }) }),
        /* @__PURE__ */ I("div", { className: "absolute inset-0 flex items-center justify-center p-3", style: { color: l }, children: p ? d("font-medium", { color: l, fontSize: Bt(f), fontFamily: Dt(f), textAlign: Ht(f) }) : /* @__PURE__ */ I("div", { "data-canvas-text-view": !0, className: "canvas-rich-text font-medium whitespace-pre-wrap break-words overflow-hidden", style: { fontSize: Bt(f), fontFamily: Dt(f), textAlign: Ht(f) }, dangerouslySetInnerHTML: { __html: S } }, "canvas-view") })
      ] });
    }
    const h = mr(f.src), v = f.type === "rect" || f.type === "ellipse" ? f.strokeWidth ?? 2 : 2;
    return /* @__PURE__ */ I(
      "div",
      {
        "data-canvas-stroke-width": v,
        className: `w-full h-full flex items-center justify-center p-3 ${f.type === "ellipse" ? "rounded-full" : "rounded-xl"}`,
        style: { background: u, border: `${v / t.z}px solid ${c}`, color: l },
        children: p ? d("font-medium", { color: l, fontSize: Bt(f), fontFamily: Dt(f), textAlign: Ht(f) }) : /* @__PURE__ */ R("div", { "data-canvas-text-view": !0, className: "canvas-rich-text font-medium whitespace-pre-wrap break-words overflow-hidden", style: { fontSize: Bt(f), fontFamily: Dt(f), textAlign: Ht(f) }, children: [
          /* @__PURE__ */ I("div", { dangerouslySetInnerHTML: { __html: S } }),
          h && /* @__PURE__ */ I(
            "a",
            {
              href: h,
              target: "_blank",
              rel: "noreferrer",
              onPointerDown: (w) => w.stopPropagation(),
              className: "block mt-1 text-[11px] underline opacity-70",
              children: "파일 열기"
            }
          )
        ] }, "canvas-view")
      }
    );
  } };
}
function Sc({
  containerRef: t,
  shapesRef: e,
  shapes: n,
  camera: r,
  selected: o,
  editingId: i,
  boardIdentity: a
}) {
  const [s, x] = ut({ width: 0, height: 0 });
  zt(() => {
    const p = t.current;
    if (!p) return;
    let S = -1, u = -1;
    const c = (g = p.clientWidth, h = p.clientHeight) => {
      g === S && h === u || (S = g, u = h, x({ width: g, height: h }));
    };
    if (c(), typeof ResizeObserver < "u") {
      const g = new ResizeObserver((h) => {
        var w;
        const v = (w = h[0]) == null ? void 0 : w.contentRect;
        c((v == null ? void 0 : v.width) ?? p.clientWidth, (v == null ? void 0 : v.height) ?? p.clientHeight);
      });
      return g.observe(p), () => g.disconnect();
    }
    const l = () => c();
    return window.addEventListener("resize", l), () => window.removeEventListener("resize", l);
  }, [a, t]);
  const m = ne(() => new Map(n.map((p) => [p.id, p])), [n]), d = n, b = ne(() => {
    if (!t.current || s.width <= 0 || s.height <= 0) return null;
    const p = 200 / r.z;
    return {
      minX: r.x - p,
      minY: r.y - p,
      maxX: r.x + s.width / r.z + p,
      maxY: r.y + s.height / r.z + p
    };
  }, [r, t, s]), f = St((p) => {
    if (!b) return !1;
    if (p.id === i || o.has(p.id)) return !0;
    if (p.type === "arrow") {
      const u = qt(p, m, e.current), l = (u.routing === "orthogonal" ? u.pathPoints : null) ?? [u.start, u.end], g = Math.min(...l.map(($) => $.x)), h = Math.max(...l.map(($) => $.x)), v = Math.min(...l.map(($) => $.y)), w = Math.max(...l.map(($) => $.y));
      return h >= b.minX && g <= b.maxX && w >= b.minY && v <= b.maxY;
    }
    const S = wt(p);
    return S.maxX >= b.minX && S.minX <= b.maxX && S.maxY >= b.minY && S.minY <= b.maxY;
  }, [i, o, m, e, b]), y = ne(
    () => d.filter(f),
    [f, d]
  );
  return { shapeById: m, visiblePaintOrder: y };
}
function $c({
  editorRef: t,
  editingId: e,
  setShapes: n,
  setAnnouncement: r,
  onDirty: o,
  patchSelected: i
}) {
  const a = St(() => {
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
      const l = Ir(c) ? { ...c, text: Oe({ ...c, html: p, text: void 0 }), html: void 0 } : { ...c, html: p, text: void 0 };
      if (c.type === "text")
        return c.manualSize ? l : { ...l, ...Vs(y, c) };
      if (c.type === "arrow") return l;
      const g = c.type === "note" ? 32 : c.type === "card" ? 96 : (
        // category header + type footer
        (c.type === "frame", 24)
      );
      if (c.type === "note" && yi(l) > vi) return l;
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
    const p = mi(y);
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
const $o = "chois_canvas_ink_style", Co = "chois_canvas_object_snap", zo = "chois_canvas_show_grid", Io = "chois_canvas_show_minimap", Mi = "chois_canvas_eraser", Xo = "chois_canvas_hold_to_shape";
function Cc() {
  try {
    const t = Ee(Mi);
    if (!t) return Pe;
    const e = JSON.parse(t);
    return {
      size: e.size === "small" || e.size === "large" || e.size === "medium" ? e.size : Pe.size,
      inkOnly: typeof e.inkOnly == "boolean" ? e.inkOnly : Pe.inkOnly,
      wholeStroke: typeof e.wholeStroke == "boolean" ? e.wholeStroke : Pe.wholeStroke
    };
  } catch {
    return Pe;
  }
}
function Ee(t) {
  try {
    return typeof window > "u" ? null : window.localStorage.getItem(t);
  } catch {
    return null;
  }
}
function Ne(t, e) {
  try {
    typeof window < "u" && window.localStorage.setItem(t, e);
  } catch {
  }
}
function zc(t) {
  const [e, n] = ut(() => Ee($o) === "smoothed" ? "smoothed" : "raw"), [r, o] = ut(() => Ee(Co) !== "false"), [i, a] = ut(() => Ee(zo) !== "false"), [s, x] = ut(() => Ee(Io) !== "false"), m = t.drawInkStyle ?? e, d = t.objectSnapEnabled ?? r, b = t.showGrid ?? i, f = t.showMinimap ?? s;
  zt(() => Ne($o, m), [m]), zt(() => Ne(Co, String(d)), [d]), zt(() => Ne(zo, String(b)), [b]), zt(() => Ne(Io, String(f)), [f]);
  const [y, p] = ut(() => Ee(Xo) !== "false");
  zt(() => Ne(Xo, String(y)), [y]);
  const [S, u] = ut(Cc);
  return zt(() => Ne(Mi, JSON.stringify(S)), [S]), {
    drawInkStyle: m,
    objectSnapEnabled: d,
    showGrid: b,
    minimapEnabled: f,
    eraserSettings: S,
    holdToShape: y,
    selectInkStyle: (w) => {
      var $;
      t.drawInkStyle === void 0 && n(w), ($ = t.onDrawInkStyleChange) == null || $.call(t, w);
    },
    selectObjectSnap: (w) => {
      var $;
      t.objectSnapEnabled === void 0 && o(w), ($ = t.onObjectSnapEnabledChange) == null || $.call(t, w);
    },
    selectShowGrid: (w) => {
      var $;
      t.showGrid === void 0 && a(w), ($ = t.onShowGridChange) == null || $.call(t, w);
    },
    selectMinimap: (w) => {
      var $;
      t.showMinimap === void 0 && x(w), ($ = t.onShowMinimapChange) == null || $.call(t, w);
    },
    selectEraserSettings: (w) => u(($) => ({ ...$, ...w })),
    selectHoldToShape: p
  };
}
const Si = "chois_canvas_pen_memory", Ic = [2, 4, 6, 8], Xc = /^#[0-9a-f]{6}$/i, ar = {
  pen: { color: "ink", strokeWidth: 4 },
  highlighter: { color: "yellow", strokeWidth: 4 }
};
function Yo(t, e) {
  if (typeof t != "object" || t === null) return e;
  const n = t, r = typeof n.color == "string" && zn.includes(n.color) ? n.color : e.color, o = Ic.includes(n.strokeWidth) ? n.strokeWidth : e.strokeWidth, i = typeof n.customColor == "string" && Xc.test(n.customColor) ? n.customColor : void 0;
  return i ? { color: r, customColor: i, strokeWidth: o } : { color: r, strokeWidth: o };
}
function Yc(t) {
  const e = t ? {
    pen: { ...ar.pen, strokeWidth: t },
    highlighter: { ...ar.highlighter, strokeWidth: t }
  } : ar;
  try {
    if (typeof window > "u") return e;
    const n = window.localStorage.getItem(Si);
    if (!n) return e;
    const r = JSON.parse(n);
    return { pen: Yo(r.pen, e.pen), highlighter: Yo(r.highlighter, e.highlighter) };
  } catch {
    return e;
  }
}
function Nc(t) {
  try {
    typeof window < "u" && window.localStorage.setItem(Si, JSON.stringify(t));
  } catch {
  }
}
function Pc({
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
  const m = ct(null), d = ct(null), [b, f] = ut([]), y = i !== void 0 && a !== void 0, p = ct(/* @__PURE__ */ new WeakMap()), S = ne(() => {
    const K = p.current;
    return (y ? i ?? [] : b).map((Q) => {
      let at = K.get(Q);
      return at === void 0 && (at = Je(Q), K.set(Q, at)), at;
    }).filter((Q) => Q !== null);
  }, [y, i, b]), u = ct(a);
  u.current = a;
  const c = St((K) => {
    const Q = u.current;
    if (!Q) {
      f(K);
      return;
    }
    Q(typeof K == "function" ? K : () => K);
  }, []), [l, g] = ut({ x: -400, y: -300, z: 1 }), [h, v] = ut(/* @__PURE__ */ new Set()), [w, $] = ut(null), [k, M] = ut({ kind: "none" }), [z, Y] = ut(!1), [X, C] = ut([]), [T, D] = ut(""), [H, B] = ut(!1), [nt, L] = ut(null), [W, O] = ut(!1), [U, Z] = ut(n ?? r ?? "blue"), j = n ?? U, et = ct(o);
  et.current = o;
  const lt = St((K) => {
    Z((Q) => {
      var ft;
      const at = typeof K == "function" ? K(Q) : K;
      return (ft = et.current) == null || ft.call(et, at), at;
    });
  }, []), [F, G] = ut(gn), it = ct(j);
  it.current = j;
  const E = ct([]), P = ct([]), V = ct(null), N = ct(/* @__PURE__ */ new Map()), _ = ct(null), J = ct(null), pt = ct([]), It = ct(/* @__PURE__ */ new Set()), ht = ct(S), st = ct(l), gt = ct(e), tt = ct(h), Ft = ct(w), ve = ct(!1);
  ht.current = S, st.current = l, gt.current = e, tt.current = h, Ft.current = w;
  const $e = St((K) => {
    var Q;
    ve.current = K, K && typeof window < "u" && ((Q = window.getSelection()) == null || Q.removeAllRanges()), O(K);
  }, []), [Xt] = ut(() => Yc(x)), [vt, Ce] = ut(Xt.pen.color), [se, $t] = ut(Xt.highlighter.color), Nt = e === "highlighter" ? se : vt, Ot = ct(Nt);
  Ot.current = Nt;
  const [Yt, oe] = ut(Xt.pen.customColor), [Wt, ze] = ut(Xt.highlighter.customColor), [Mt, jt] = ut(Xt.pen.strokeWidth), [Rt, ce] = ut(Xt.highlighter.strokeWidth), Pn = e === "highlighter" ? Rt : Mt, en = St((K) => {
    gt.current === "highlighter" ? ce(K) : jt(K);
  }, []);
  zt(() => {
    Nc({
      pen: { color: vt, ...Yt ? { customColor: Yt } : {}, strokeWidth: Mt },
      highlighter: {
        color: se,
        ...Wt ? { customColor: Wt } : {},
        strokeWidth: Rt
      }
    });
  }, [vt, Yt, Mt, se, Wt, Rt]);
  const le = e === "highlighter" ? Wt : Yt, Ie = ct(le);
  Ie.current = le;
  const En = St((K) => {
    gt.current === "highlighter" ? ($t(K), ze(void 0)) : (Ce(K), oe(void 0));
  }, []), Xe = St((K) => {
    gt.current === "highlighter" ? ze(K) : oe(K);
  }, []), nn = ct({ kind: "none" }), We = St((K) => {
    nn.current = K, M(K);
  }, []), Zt = St((K) => {
    tt.current = K, v(K);
  }, []);
  ee(() => {
    var Q;
    const K = /* @__PURE__ */ new Set();
    tt.current = K, Ft.current = null, N.current.clear(), E.current = [], P.current = [], V.current = null, J.current = null, pt.current = [], It.current.clear(), ve.current = !1, We({ kind: "none" }), v(K), $(null), Y(!1), C([]), L(null), O(!1), D(""), (Q = m.current) == null || Q.focus();
  }, [We, t]), zt(() => {
    let K = !1;
    const Q = () => {
      const ft = Hs();
      K || G(ft);
    };
    if (Q(), typeof document > "u" || !("fonts" in document)) return;
    const at = () => Q();
    return document.fonts.addEventListener("loadingdone", at), () => {
      K = !0, document.fonts.removeEventListener("loadingdone", at);
    };
  }, [t]);
  const _e = (w ? S.find((K) => K.id === w) : void 0) !== void 0;
  ee(() => {
    if (!w || !_e) return;
    const K = () => {
      const at = d.current, ft = ht.current.find((Fn) => Fn.id === w);
      if (!at || !ft || (at.dataset.seeded !== w && (at.innerHTML = In(ft), at.dataset.seeded = w), document.activeElement === at)) return;
      at.focus();
      const ie = document.createRange();
      ie.selectNodeContents(at), ie.collapse(!1);
      const Vt = window.getSelection();
      Vt == null || Vt.removeAllRanges(), Vt == null || Vt.addRange(ie);
    };
    K();
    const Q = requestAnimationFrame(K);
    return () => cancelAnimationFrame(Q);
  }, [w, _e]);
  const Ae = St((K) => {
    c((Q) => {
      const at = typeof K == "function" ? K(Q) : K;
      return E.current.push(Q), E.current.length > 100 && E.current.shift(), P.current = [], at;
    }), s();
  }, [s]), Tn = St((K) => {
    if (K.length === 0) return;
    let Q = ht.current;
    for (const at of K)
      E.current.push(Q), Q = [...Q, at];
    E.current.length > 100 && E.current.splice(0, E.current.length - 100), P.current = [], c((at) => [...at, ...K]), s();
  }, [s, c]), Ln = St((K) => {
    const Q = new Set(ht.current.filter((at) => !at.locked && K.has(at.id)).map((at) => at.id));
    return Q.size === 0 ? !1 : (Ae((at) => at.filter((ft) => Q.has(ft.id) || ft.parentId && Q.has(ft.parentId) ? !1 : ft.type !== "arrow" ? !0 : !(ft.fromId && Q.has(ft.fromId)) && !(ft.toId && Q.has(ft.toId)))), Zt(/* @__PURE__ */ new Set()), D(`${Q.size}개 삭제됨`), !0);
  }, [Ae, Zt]), rn = St(() => {
    V.current = ht.current;
  }, []), on = St(() => {
    const K = V.current;
    V.current = null, !(!K || K === ht.current) && (E.current.push(K), E.current.length > 100 && E.current.shift(), P.current = [], s());
  }, [s]), Dn = St(() => {
    const K = V.current;
    V.current = null, !(!K || K === ht.current) && (ht.current = K, c(K));
  }, [c]), an = St((K, Q) => {
    var ie;
    const at = (ie = m.current) == null ? void 0 : ie.getBoundingClientRect(), ft = st.current;
    return at ? { x: (K - at.left) / ft.z + ft.x, y: (Q - at.top) / ft.z + ft.y } : { x: 0, y: 0 };
  }, []), xt = St(() => {
    var at;
    const K = (at = m.current) == null ? void 0 : at.getBoundingClientRect(), Q = st.current;
    return K ? { x: Q.x + K.width / 2 / Q.z, y: Q.y + K.height / 2 / Q.z } : { x: 0, y: 0 };
  }, []), ue = St((K) => {
    const Q = new Set(ht.current.filter((ft) => K.has(ft.id) && ft.groupId).map((ft) => ft.groupId));
    if (Q.size === 0) return K;
    const at = new Set(K);
    for (const ft of ht.current) ft.groupId && Q.has(ft.groupId) && at.add(ft.id);
    return at;
  }, []);
  return {
    containerRef: m,
    editorRef: d,
    localShapes: b,
    setLocalShapes: f,
    controlled: y,
    shapes: S,
    setShapes: c,
    camera: l,
    setCamera: g,
    cameraRef: st,
    selected: h,
    setSelected: v,
    selectedRef: tt,
    editingId: w,
    setEditingId: $,
    editingIdRef: Ft,
    interaction: k,
    interactionRef: nn,
    applyInteraction: We,
    isSpaceDown: z,
    setIsSpaceDown: Y,
    guides: X,
    setGuides: C,
    announcement: T,
    setAnnouncement: D,
    showInspectorPalette: H,
    setShowInspectorPalette: B,
    eraserPos: nt,
    setEraserPos: L,
    isPenMode: W,
    setIsPenMode: $e,
    penModeRef: ve,
    activeColor: j,
    setActiveColor: lt,
    activeColorRef: it,
    drawColor: Nt,
    setDrawColor: En,
    drawColorRef: Ot,
    drawCustomColor: le,
    setDrawCustomColor: Xe,
    drawCustomColorRef: Ie,
    drawStrokeWidth: Pn,
    setDrawStrokeWidth: en,
    installedFontFamilies: F,
    pointers: N,
    past: E,
    future: P,
    selectNow: Zt,
    commit: Ae,
    deleteSelection: Ln,
    beginHistory: rn,
    endHistory: on,
    cancelHistory: Dn,
    toPage: an,
    viewportCentre: xt,
    expandToGroups: ue,
    toolRef: gt,
    shapesRef: ht,
    liveStrokeCanvasRef: _,
    activeDrawRef: J,
    pendingDrawsRef: pt,
    queuedDrawIdsRef: It,
    commitDrawBatch: Tn
  };
}
function Ec({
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
  editingId: b,
  textualTypes: f,
  onZoomChange: y,
  onSelectionChange: p,
  onLocalCursor: S,
  toPage: u
}) {
  zt(() => {
    y == null || y(e.z);
  }, [e.z, y]), zt(() => {
    const M = t.current;
    if (!M) return;
    const z = (Y) => {
      if (Y.preventDefault(), Y.ctrlKey || Y.metaKey) {
        const X = M.getBoundingClientRect();
        a((C) => {
          const T = Math.min(x, Math.max(s, C.z * Math.exp(-Y.deltaY * 0.01))), D = Y.clientX - X.left, H = Y.clientY - X.top;
          return { x: C.x + D / C.z - D / T, y: C.y + H / C.z - H / T, z: T };
        });
      } else
        a((X) => ({ ...X, x: X.x + Y.deltaX / X.z, y: X.y + Y.deltaY / X.z }));
    };
    return M.addEventListener("wheel", z, { passive: !1 }), () => M.removeEventListener("wheel", z);
  }, [t, x, s, a]);
  const c = ne(() => {
    const M = m.filter((z) => d.has(z.id));
    return {
      count: M.length,
      canGroup: M.length > 1,
      canUngroup: M.some((z) => !!z.groupId),
      isTextual: M.length === 1 && f.includes(M[0].type),
      selectedIds: M.map((z) => z.id)
    };
  }, [d, m, f]);
  zt(() => {
    p == null || p(c);
  }, [p, c]);
  const l = ne(() => {
    if (b) {
      const z = m.find((Y) => Y.id === b);
      return z && z.type !== "image" && z.type !== "draw" ? [z] : [];
    }
    const M = m.filter((z) => d.has(z.id));
    return M.length === 1, M;
  }, [b, d, m]), g = ne(() => l.length === 0 ? null : l[0] ?? null, [l]), h = ct(0), [v, w] = ut(null);
  return { selectionInfo: c, inspectorSelection: l, inspectorShape: g, hoveredShapeId: v, onContainerPointerMove: (M) => {
    if (r.current === "select" && n.current.kind === "none" && o.current.size === 0 && M.pointerType !== "touch") {
      const z = u(M.clientX, M.clientY), Y = i.current, X = new Map(Y.map((D) => [D.id, D])), C = [...Y].reverse().find((D) => kn.includes(D.type) && Le(D, z.x, z.y, e.z, X, Y)), T = (C == null ? void 0 : C.id) ?? null;
      T !== v && w(T);
    } else v !== null && w(null);
    if (S) {
      const z = performance.now();
      if (z - h.current < 60) return;
      h.current = z, S(u(M.clientX, M.clientY));
    }
  }, onContainerPointerLeave: () => {
    v !== null && w(null), S == null || S(null);
  } };
}
function Mn(t, e) {
  const n = new Set(e);
  for (const r of t) r.parentId && e.has(r.parentId) && n.add(r.id);
  return n;
}
const Nn = (t) => ({ x: t.x + t.w / 2, y: t.y + t.h / 2 });
function Tc(t) {
  const e = [t.x, t.x + t.w], n = [t.y, t.y + t.h], r = t.rotation ?? 0;
  if (!r) return { minX: Math.min(...e), minY: Math.min(...n), maxX: Math.max(...e), maxY: Math.max(...n) };
  const o = Nn(t), i = Math.cos(r), a = Math.sin(r), s = [[e[0], n[0]], [e[1], n[0]], [e[1], n[1]], [e[0], n[1]]].map(([x, m]) => Te({ x, y: m }, o, i, a));
  return {
    minX: Math.min(...s.map((x) => x.x)),
    minY: Math.min(...s.map((x) => x.y)),
    maxX: Math.max(...s.map((x) => x.x)),
    maxY: Math.max(...s.map((x) => x.y))
  };
}
const Te = (t, e, n, r) => {
  const o = t.x - e.x, i = t.y - e.y;
  return { x: e.x + o * n - i * r, y: e.y + o * r + i * n };
}, yr = (t) => t.type === "draw" || t.type === "arrow";
function $i(t, e) {
  const n = t.filter((o) => e.has(o.id));
  if (n.length === 0) return null;
  if (n.length === 1 && !yr(n[0])) return Nn(n[0]);
  const r = n.map(Tc).reduce((o, i) => ({
    minX: Math.min(o.minX, i.minX),
    minY: Math.min(o.minY, i.minY),
    maxX: Math.max(o.maxX, i.maxX),
    maxY: Math.max(o.maxY, i.maxY)
  }));
  return { x: (r.minX + r.maxX) / 2, y: (r.minY + r.maxY) / 2 };
}
function wr(t, e, n, r) {
  const o = Mn(t, e), i = Math.cos(n), a = Math.sin(n);
  return t.map((s) => {
    var d;
    if (!o.has(s.id) || s.locked || n === 0) return s;
    if (s.type === "draw" && s.points) {
      const b = s.points.map(([u, c]) => {
        const l = Te({ x: u, y: c }, r, i, a);
        return [l.x, l.y];
      }), f = b.map((u) => u[0]), y = b.map((u) => u[1]), p = Math.min(...f), S = Math.min(...y);
      return { ...s, points: b, x: p, y: S, w: Math.max(...f) - p, h: Math.max(...y) - S };
    }
    if (s.type === "arrow") {
      if (s.fromId || s.toId) return s;
      const b = Te({ x: s.x, y: s.y }, r, i, a), f = Te({ x: s.x + s.w, y: s.y + s.h }, r, i, a);
      return {
        ...s,
        x: b.x,
        y: b.y,
        w: f.x - b.x,
        h: f.y - b.y,
        orthogonalWaypoints: (d = s.orthogonalWaypoints) == null ? void 0 : d.map((y) => Te(y, r, i, a))
      };
    }
    const x = Nn(s), m = Te(x, r, i, a);
    return {
      ...s,
      x: s.x + m.x - x.x,
      y: s.y + m.y - x.y,
      rotation: (s.rotation ?? 0) + n
    };
  });
}
function Lc(t, e, n) {
  if (n === 0) {
    let o = t;
    for (const i of t)
      !e.has(i.id) || i.locked || yr(i) || !i.rotation || (o = wr(o, /* @__PURE__ */ new Set([i.id]), -i.rotation, Nn(i)));
    return o.map((i) => e.has(i.id) && !yr(i) && i.rotation !== void 0 && Math.abs(i.rotation) < 1e-9 ? { ...i, rotation: void 0 } : i);
  }
  const r = $i(t, e);
  return r ? wr(t, e, n, r) : t;
}
function Dc(t, e, n) {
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
const Fc = 2048, Oc = 480;
function Wc(t, e) {
  const n = Math.min(1, Oc / Math.max(t, e, 1));
  return { w: Math.max(1, Math.round(t * n)), h: Math.max(1, Math.round(e * n)) };
}
function _c(t) {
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
async function Ac() {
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
async function Bc(t, e = "붙여넣은 이미지") {
  const n = await Hc(t);
  try {
    const r = Math.min(1, Fc / Math.max(n.width, n.height, 1)), o = Math.max(1, Math.round(n.width * r)), i = Math.max(1, Math.round(n.height * r)), a = document.createElement("canvas");
    a.width = o, a.height = i;
    const s = a.getContext("2d");
    if (!s) throw new Error("이미지를 그릴 수 없습니다.");
    return s.drawImage(n.source, 0, 0, o, i), { src: t.type === "image/png" ? a.toDataURL("image/png") : a.toDataURL("image/jpeg", 0.9), fileName: e, ...Wc(n.width, n.height) };
  } finally {
    n.close();
  }
}
const Ut = 24, Ci = "choi01-canvas-selection";
function No(t) {
  var e;
  return {
    ...t,
    points: (e = t.points) == null ? void 0 : e.map(([n, r]) => [n, r]),
    orthogonalWaypoints: t.type === "arrow" && t.orthogonalWaypoints ? t.orthogonalWaypoints.map((n) => ({ ...n })) : void 0
  };
}
function Kc(t) {
  try {
    const e = JSON.parse(t);
    return !e || typeof e != "object" || !("marker" in e) || e.marker !== Ci || !("shapes" in e) || !Array.isArray(e.shapes) ? null : e.shapes.map((n) => Wo(n));
  } catch {
    return null;
  }
}
function jc({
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
    const d = () => (m == null ? void 0 : m()) ?? { x: 0, y: 0 }, b = (u, c) => {
      o((l) => [...l, ...u]), e.current = [...e.current, ...u], a(new Set(u.map((l) => l.id))), s(c);
    }, f = async (u) => {
      const c = await Promise.all(u.map((v) => Bc(v).catch(() => null))), l = d();
      let g = l.y;
      const h = [];
      for (const v of c) {
        if (!v) continue;
        const w = Je({ id: x(), type: "image", ...v, x: l.x - v.w / 2, y: g - (h.length === 0 ? v.h / 2 : 0) });
        w && (h.push(w), g = w.y + v.h + 32);
      }
      return h.length === 0 ? (s("이미지를 붙여넣지 못했습니다"), !1) : (b(h, String(h.length) + "개 이미지 붙여넣음"), !0);
    }, y = (u) => {
      const c = u.replace(/\r\n?/g, `
`).split(`
`), l = Math.max(...c.map(($) => $.length)), g = Math.min(480, Math.max(120, l * 9 + 24)), h = Math.max(44, c.length * 24 + 20), v = d(), w = Je({ id: x(), type: "text", x: v.x - g / 2, y: v.y - h / 2, w: g, h, text: u });
      return w ? (b([w], "텍스트 붙여넣음"), !0) : !1;
    }, p = (u) => {
      const c = new Map(u.map((h) => [h.id, x()])), l = /* @__PURE__ */ new Map(), g = u.map((h) => {
        var w;
        let v = h.groupId;
        return v && (l.has(v) || l.set(v, x("g")), v = l.get(v)), {
          ...No(h),
          id: c.get(h.id) ?? x(),
          parentId: h.parentId ? c.get(h.parentId) ?? h.parentId : void 0,
          fromId: h.fromId ? c.get(h.fromId) ?? h.fromId : void 0,
          toId: h.toId ? c.get(h.toId) ?? h.toId : void 0,
          x: h.x + Ut,
          y: h.y + Ut,
          groupId: v,
          locked: void 0,
          points: (w = h.points) == null ? void 0 : w.map(([$, k]) => [$ + Ut, k + Ut]),
          orthogonalWaypoints: h.type === "arrow" && h.orthogonalWaypoints ? h.orthogonalWaypoints.map(($) => ({ x: $.x + Ut, y: $.y + Ut })) : void 0
        };
      });
      o((h) => [...h, ...g]), a(new Set(g.map((h) => h.id))), s(String(g.length) + "개 붙여넣음");
    }, S = async (u) => {
      if (u.images.length > 0) return f(u.images);
      const c = u.text ? Kc(u.text) : null;
      if (c && c.length > 0)
        return p(c), !0;
      if (u.text && u.text.trim()) return y(u.text);
      const l = n.current;
      return l && l.length > 0 ? (p(l), !0) : !1;
    };
    return {
      pasteContent: S,
      pasteClipboard: async () => {
        const u = await Ac();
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
        const u = Mn(e.current, r.current), c = e.current.filter((g) => u.has(g.id)).map(No);
        c.length !== 0 && (n.current = c, typeof navigator < "u" && ((l = navigator.clipboard) != null && l.writeText) && navigator.clipboard.writeText(JSON.stringify({ marker: Ci, shapes: c })).catch(() => {
        }), s(String(c.length) + "개 복사됨"));
      },
      rotateSelected: (u) => {
        const c = r.current;
        c.size !== 0 && (o((l) => Lc(l, c, u)), s(u === 0 ? "회전 초기화됨" : "회전됨"));
      },
      reorderSelected: (u) => {
        const c = r.current;
        c.size !== 0 && (o((l) => Dc(l, c, u)), s("레이어 순서 변경됨"));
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
          let w = v.groupId;
          w && (l.has(w) || l.set(w, x("g")), w = l.get(w)), c.push({
            ...v,
            id: g.get(v.id) ?? x(),
            parentId: v.parentId ? g.get(v.parentId) ?? v.parentId : void 0,
            fromId: v.fromId ? g.get(v.fromId) ?? v.fromId : void 0,
            locked: void 0,
            toId: v.toId ? g.get(v.toId) ?? v.toId : void 0,
            x: v.x + Ut,
            y: v.y + Ut,
            groupId: w,
            points: (h = v.points) == null ? void 0 : h.map(([$, k]) => [$ + Ut, k + Ut]),
            orthogonalWaypoints: v.type === "arrow" && v.orthogonalWaypoints ? v.orthogonalWaypoints.map(($) => ({ x: $.x + Ut, y: $.y + Ut })) : void 0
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
function xn(t) {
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
function sr(t, e, n, r) {
  return { x: t.x - e / 2 / r, y: t.y - n / 2 / r, z: r };
}
function Rc(t, e, n, r) {
  return t.minX >= e.x && t.maxX <= e.x + n / e.z && t.minY >= e.y && t.maxY <= e.y + r / e.z;
}
const zi = (t) => ({
  id: "view",
  version: 1,
  shapes: t
});
function Uc(t, e) {
  return ma(zi(t), e);
}
function Gc(t, e, n) {
  return ga(zi(t), e, n);
}
function Ii(t, e, n = t) {
  if (t.length === 0) return null;
  const r = new Map(n.map((u) => [u.id, u])), o = /* @__PURE__ */ new Map(), i = (u) => {
    const c = o.get(u.id);
    if (c) return c;
    const l = qt(u, r, n);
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
  const b = 40, f = m - s + b * 2, y = d - x + b * 2;
  if (!Number.isFinite(f) || !Number.isFinite(y) || f > me.maxExportDimension || y > me.maxExportDimension || f * y > me.maxExportPixels) return null;
  const p = (u, c, l, g, h) => {
    const v = u.fontSize ?? l, w = Dt(u), $ = di(In(u));
    if ($.length === 0) return "";
    const k = Kt(u), M = u.textAlign === "right" ? "end" : u.textAlign === "center" ? "middle" : u.textAlign === "left" ? "start" : h, z = M === "end" ? k.maxX - 12 : M === "middle" ? (k.minX + k.maxX) / 2 : k.minX + 12, Y = k.minY + v + 12;
    return $.map((X, C) => {
      const T = X.map((D) => `<tspan style="${[
        D.bold ? "font-weight:700" : `font-weight:${g}`,
        D.italic ? "font-style:italic" : "",
        D.underline ? "text-decoration:underline" : ""
      ].filter(Boolean).join(";")}">${Jt(D.text)}</tspan>`).join("");
      return `<text x="${z}" y="${Y + C * v * 1.4}" font-family="${Jt(w)}" font-size="${v}" fill="${c}" text-anchor="${M}">${T}</text>`;
    }).join("");
  }, S = t.map((u) => {
    const c = yt[u.color ?? "blue"], l = Kt(u), g = Gt(u), h = u.rotation ? ` transform="rotate(${u.rotation * 180 / Math.PI} ${g.x} ${g.y})"` : "", v = u.strokeColor ?? (u.color ? yt[u.color].border : ot.ink);
    if (u.type === "draw" && u.points) {
      const X = ui(u), C = Jt(tn(u)), T = X.opacity === 1 ? "" : ` stroke-opacity="${X.opacity}" fill-opacity="${X.opacity}"`;
      return `<path d="${X.d}" fill="${X.filled ? C : "none"}" stroke="${X.filled ? "none" : C}" stroke-width="${X.width}"${T} stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    if (u.type === "arrow") {
      const X = i(u), C = u.strokeWidth ?? 2.5, T = Math.max(10, 8 + C * 2), D = Math.max(4, 2 + C), H = X.routing === "orthogonal" && X.pathPoints ? X.pathPoints : null, B = H && H.length > 1, nt = B ? hr(H) : X.routing === "curved" ? `M ${X.start.x} ${X.start.y} Q ${X.control.x} ${X.control.y} ${X.end.x} ${X.end.y}` : `M ${X.start.x} ${X.start.y} L ${X.end.x} ${X.end.y}`, L = B ? Qo(H) : X.routing === "curved" ? (() => {
        const lt = Fe(0.94, X.start, X.control, X.end);
        return Math.atan2(X.end.y - lt.y, X.end.x - lt.x);
      })() : Math.atan2(X.end.y - X.start.y, X.end.x - X.start.x), W = B ? qe(H[0], H[1]) : X.routing === "orthogonal" && X.start.side ? X.start.side === "e" ? 0 : X.start.side === "w" ? Math.PI : X.start.side === "s" ? Math.PI / 2 : -Math.PI / 2 : qe(X.start, X.end), O = u.strokeStyle === "dashed" ? ' stroke-dasharray="8 5"' : u.strokeStyle === "dotted" ? ' stroke-dasharray="1.5 4"' : "", U = (lt, F, G, it) => {
        if (lt === "dot") return `<circle cx="${F}" cy="${G}" r="${D}" fill="${v}"/>`;
        if (lt === "none") return "";
        const E = `${F - T * Math.cos(it - 0.4)},${G - T * Math.sin(it - 0.4)}`, P = `${F - T * Math.cos(it + 0.4)},${G - T * Math.sin(it + 0.4)}`;
        return `<polygon points="${F},${G} ${E} ${P}" fill="${v}"/>`;
      }, Z = X.routing === "orthogonal" && X.pathPoints ? Sr(X.pathPoints) : X.bend === 0 ? { x: (X.start.x + X.end.x) / 2, y: (X.start.y + X.end.y) / 2 } : Fe(0.5, X.start, X.control, X.end), j = Oe(u), et = j ? `<text x="${Z.x}" y="${Z.y - 6}" text-anchor="middle" font-family="${Jt(Dt(u))}" font-size="${u.fontSize ?? 12}" fill="${v}">${Jt(j)}</text>` : "";
      return `<path d="${nt}" fill="none" stroke="${v}" stroke-width="${C}" stroke-linecap="round" stroke-linejoin="round"${O}/>` + U(u.arrowEnd ?? "arrow", X.end.x, X.end.y, L) + U(u.arrowStart ?? "none", X.start.x, X.start.y, W + Math.PI) + et;
    }
    if (u.type === "image" && u.src) {
      const X = mr(u.src);
      return X ? `<image href="${Jt(X)}" x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}"${h}/>` : "";
    }
    if (u.type === "frame")
      return `<g${h}><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" fill="none" stroke="${ot.slate400}" stroke-width="${u.strokeWidth ?? 2}" rx="4"/><text x="${l.minX}" y="${l.minY - 8}" font-family="Inter, system-ui, sans-serif" font-size="13" fill="${ot.muted}">${Jt(u.text ?? "프레임")}</text></g>`;
    if (u.type === "note")
      return `<g${h}><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" fill="${De(u)}"/><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="6" fill="${c.border}"/>` + p(u, xe(u), 14, "600", "start") + "</g>";
    if (u.type === "card") {
      const X = u.cardStyle === "glass";
      return `<g${h}><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" rx="16" fill="${X ? ot.glassFill : ot.slateCard}"/><text x="${l.minX + 16}" y="${l.minY + 24}" font-family="Inter, system-ui, sans-serif" font-size="10" fill="${ot.slate400}">[ ${Jt(u.category ?? "ENTITY")} ]</text>` + p(u, ot.white, 16, "700", "start") + "</g>";
    }
    const w = u.type === "rect" || u.type === "ellipse" || u.type === "triangle" || u.type === "diamond" || u.type === "hexagon" || u.type === "star" ? u.strokeWidth ?? 2 : 2, $ = De(u), k = ii(u), M = u.type === "triangle" || u.type === "diamond" || u.type === "hexagon" || u.type === "star", z = M ? ai(u.type, l.maxX - l.minX, l.maxY - l.minY).split(" ").map((X) => {
      const [C, T] = X.split(",").map(Number);
      return `${C + l.minX},${T + l.minY}`;
    }).join(" ") : "", Y = u.type === "ellipse" ? `<ellipse cx="${(l.minX + l.maxX) / 2}" cy="${(l.minY + l.maxY) / 2}" rx="${(l.maxX - l.minX) / 2}" ry="${(l.maxY - l.minY) / 2}" fill="${$}" stroke="${k}" stroke-width="${w}"/>` : M ? `<polygon points="${z}" fill="${$}" stroke="${k}" stroke-width="${w}" stroke-linejoin="round"/>` : `<rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" rx="12" fill="${$}" stroke="${k}" stroke-width="${w}"/>`;
    return `<g${h}>${Y}${p(u, c.text, 14, "700", "middle")}</g>`;
  }).join(`
`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${f}" height="${y}" viewBox="${s - b} ${x - b} ${f} ${y}"><rect x="${s - b}" y="${x - b}" width="${f}" height="${y}" fill="${e ? ot.canvasDark : ot.canvasLight}"/>` + S + "</svg>";
}
function Vc(t, e) {
  return Ii(t, e);
}
function yn(t, e, n) {
  return Ii(
    t.filter((r) => e.has(r.id)),
    n,
    t
  );
}
async function Ve(t) {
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
  if (!Number.isSafeInteger(x) || !Number.isSafeInteger(m) || x > me.maxExportDimension || m > me.maxExportDimension || x * m > me.maxExportPixels) return null;
  const d = document.createElement("canvas");
  d.width = x, d.height = m;
  const b = d.getContext("2d");
  return b ? (b.scale(s, s), b.drawImage(a, 0, 0), new Promise((f) => {
    try {
      d.toBlob((y) => f(y), "image/png");
    } catch {
      f(null);
    }
  })) : null;
}
function qc(t, e, n) {
  if (t.length < 2) return;
  const r = t.filter(
    (f) => f.type !== "draw" && f.type !== "arrow" && f.type !== "frame" && f.type !== "image"
  );
  if (r.length < 2) return;
  const o = r.map((f, y) => ({
    id: f.id,
    i: y,
    x: Gt(f).x,
    // Deterministic jitter breaks the singularity when nodes start at
    // identical positions — otherwise every unit vector is (0, 0) and no
    // force ever separates them.
    y: Gt(f).y,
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
  const b = d / m;
  for (let f = 0; f < m; f++) {
    for (let y = 0; y < o.length; y++)
      o[y].vx = 0, o[y].vy = 0;
    for (let y = 0; y < o.length; y++)
      for (let p = y + 1; p < o.length; p++) {
        const S = o[y], u = o[p], c = S.x - u.x, l = S.y - u.y, g = Math.hypot(c, l) || 0.01, h = x / g, v = c / g * h, w = l / g * h;
        S.vx += v, S.vy += w, u.vx -= v, u.vy -= w;
      }
    for (const [y, p] of a) {
      const S = y.x - p.x, u = y.y - p.y, c = Math.hypot(S, u) || 0.01, l = c * c / s, g = S / c * l, h = u / c * l;
      y.vx -= g, y.vy -= h, p.vx += g, p.vy += h;
    }
    for (const y of o) {
      const p = Math.hypot(y.vx, y.vy) || 0.01, S = Math.min(p, d);
      y.x += y.vx / p * S, y.y += y.vy / p * S;
    }
    d = Math.max(0.5, d - b);
  }
  e((f) => f.map((y) => {
    const p = i.get(y.id);
    return p ? { ...y, x: p.x - y.w / 2, y: p.y - y.h / 2 } : y;
  })), n();
}
function Zc(t, {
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
    x = va(t);
  } catch {
    return;
  }
  e || (n.current = [], r.current = [], o(x.shapes.map(Jc))), i(x.camera), a(/* @__PURE__ */ new Set()), s(null);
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
      return Qc(t);
  }
}
function Qc(t) {
  throw new ya(`Unhandled canvas shape type: ${String(t)}.`);
}
const Po = (t) => t === "draw" || t === "highlighter";
function tl({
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
  future: b,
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
  viewportCentre: w,
  setShapes: $,
  setLocalShapes: k,
  setCamera: M,
  setEditingId: z,
  setAnnouncement: Y,
  createId: X,
  interactionRef: C,
  activeDrawRef: T,
  pendingDrawsRef: D
}) {
  const H = St((L) => {
    const W = w(), O = Je({
      id: X(),
      x: L.x ?? W.x - L.w / 2,
      y: L.y ?? W.y - L.h / 2,
      ...L
    });
    if (!O) throw new Error("Canvas could not create a valid shape.");
    return g((U) => [...U, O]), h(/* @__PURE__ */ new Set([O.id])), u("select"), Y(`${O.type} 추가됨`), O;
  }, [g, X, u, h, Y, w]), B = St(() => Vc(n.current, y), [y, n]), nt = St(() => yn(
    n.current,
    (r == null ? void 0 : r.current) ?? /* @__PURE__ */ new Set(),
    y
  ), [y, r, n]);
  ha(t, () => ({
    addNote: (L) => {
      H({ type: "note", w: 180, h: 180, color: L, text: "" }), z(null);
    },
    addCard: (L, W, O, U) => {
      H({ type: "card", w: 260, h: 150, text: L, category: W, cardStyle: O, color: U });
    },
    addText: () => {
      const L = H({ type: "text", w: 220, h: 44, text: "" });
      z(L.id);
    },
    addShape: (L, W, O) => {
      H({
        type: L,
        w: L === "ellipse" ? 220 : 200,
        h: L === "ellipse" ? 110 : 140,
        color: W,
        text: O ?? ""
      });
    },
    addArrow: () => {
      const L = w(), W = { id: X(), type: "arrow", x: L.x - 140, y: L.y, w: 280, h: 0 };
      g((O) => [...O, W]), h(/* @__PURE__ */ new Set([W.id])), u("select");
    },
    addImages: (L) => {
      const W = w();
      let O = W.y;
      const U = L.map((Z) => {
        const j = Je({ id: X(), type: "image", ...Z, x: W.x - Z.w / 2, y: O });
        if (!j) throw new Error("Invalid canvas image.");
        return O += Z.h + 32, j;
      });
      g((Z) => [...Z, ...U]), n.current = [...n.current, ...U], h(new Set(U.map((Z) => Z.id))), z(null), u("select");
    },
    addImage: (L, W, O, U) => {
      H({ type: "image", w: O, h: U, src: L, fileName: W });
    },
    addFileCard: (L, W, O) => {
      H({ type: "rect", w: 260, h: 120, color: "purple", text: O, src: W, fileName: L });
    },
    updateShapeText: (L, W) => {
      g((O) => O.map((U) => U.id === L && !U.locked ? { ...U, text: W, html: void 0 } : U));
    },
    setSelectedStrokeWidth: c,
    // While a pen tool is active the "active colour" is the pen colour, so
    // hosts that drive the palette through the handle see the same thing the
    // user sees on the canvas. Other tools keep the note/shape colour.
    setActiveColor: (L) => {
      Po(i.current) ? x(L) : m(L);
    },
    getActiveColor: () => Po(i.current) ? s.current : a.current,
    setTool: u,
    undo: () => {
      const L = d.current.pop();
      L && (b.current.push(n.current), $(L), h(/* @__PURE__ */ new Set()), z(null), l(), Y("실행 취소"));
    },
    redo: () => {
      const L = b.current.pop();
      L && (d.current.push(n.current), $(L), h(/* @__PURE__ */ new Set()), z(null), l(), Y("다시 실행"));
    },
    copySelected: v.copySelected,
    pasteClipboard: v.pasteClipboard,
    deleteSelected: v.deleteSelected,
    duplicateSelected: v.duplicateSelected,
    rotateSelected: v.rotateSelected,
    group: v.group,
    ungroup: v.ungroup,
    reorderSelected: v.reorderSelected,
    zoomBy: (L) => {
      M((W) => {
        var et;
        const O = (et = e.current) == null ? void 0 : et.getBoundingClientRect(), U = Math.min(S, Math.max(p, W.z * L));
        if (!O) return { ...W, z: U };
        const Z = W.x + O.width / 2 / W.z, j = W.y + O.height / 2 / W.z;
        return { x: Z - O.width / 2 / U, y: j - O.height / 2 / U, z: U };
      });
    },
    zoomTo: (L) => {
      M((W) => {
        var et;
        const O = (et = e.current) == null ? void 0 : et.getBoundingClientRect(), U = Math.min(S, Math.max(p, L));
        if (!O) return { ...W, z: U };
        const Z = W.x + O.width / 2 / W.z, j = W.y + O.height / 2 / W.z;
        return { x: Z - O.width / 2 / U, y: j - O.height / 2 / U, z: U };
      });
    },
    resetZoom: () => {
      M((L) => {
        var Z;
        const W = (Z = e.current) == null ? void 0 : Z.getBoundingClientRect();
        if (!W) return { ...L, z: 1 };
        const O = L.x + W.width / 2 / L.z, U = L.y + W.height / 2 / L.z;
        return { x: O - W.width / 2, y: U - W.height / 2, z: 1 };
      });
    },
    zoomToFit: () => {
      var F;
      const L = n.current, W = (F = e.current) == null ? void 0 : F.getBoundingClientRect();
      if (L.length === 0 || !W) return;
      let O = 1 / 0, U = 1 / 0, Z = -1 / 0, j = -1 / 0;
      for (const G of L) {
        const it = wt(G);
        O = Math.min(O, it.minX), U = Math.min(U, it.minY), Z = Math.max(Z, it.maxX), j = Math.max(j, it.maxY);
      }
      const et = 80, lt = Math.min(S, Math.max(
        p,
        Math.min(W.width / (Z - O + et * 2), W.height / (j - U + et * 2))
      ));
      M({
        x: (O + Z) / 2 - W.width / 2 / lt,
        y: (U + j) / 2 - W.height / 2 / lt,
        z: lt
      });
    },
    listFrames: () => n.current.filter((L) => L.type === "frame").map((L) => ({ id: L.id, name: Oe(L) })),
    focusShape: (L) => {
      var j;
      const W = n.current.find((et) => et.id === L), O = (j = e.current) == null ? void 0 : j.getBoundingClientRect();
      if (!W || !O) return;
      const U = wt(W), Z = Ue(U, O.width, O.height, p, S);
      M({ ...Z, z: Math.min(Z.z, 1) });
    },
    autoLayout: () => qc(n.current, g, () => Y("자동 배치 완료")),
    exportSvg: B,
    exportPng: () => Ve(B),
    exportSvgForSelection: nt,
    exportPngForSelection: () => Ve(nt),
    getSnapshot: () => ({ version: "canvas-v1", shapes: n.current, camera: o.current }),
    isInteracting: () => ((C == null ? void 0 : C.current.kind) ?? "none") !== "none" || !!(T != null && T.current) || ((D == null ? void 0 : D.current.length) ?? 0) > 0,
    loadSnapshot: (L) => Zc(L, {
      controlled: f,
      past: d,
      future: b,
      setLocalShapes: k,
      setCamera: M,
      selectNow: h,
      setEditingId: z
    })
  }), [
    H,
    B,
    nt,
    g,
    X,
    y,
    S,
    p,
    l,
    u,
    v,
    h,
    M,
    z,
    k,
    c,
    $,
    Y,
    w,
    f
  ]);
}
function el(t) {
  return t.altKey || !t.ctrlKey && !t.metaKey ? null : t.code === "KeyZ" ? t.shiftKey ? "redo" : "undo" : t.code === "KeyY" ? "redo" : null;
}
function nl(t) {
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
function rl({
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
  setIsSpaceDown: b,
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
  selectionActions: w
}) {
  const $ = St((k, M) => {
    const z = r.current;
    z.size !== 0 && S((Y) => Y.map((X) => {
      var C;
      return z.has(X.id) && !X.locked ? {
        ...X,
        x: X.x + k,
        y: X.y + M,
        points: (C = X.points) == null ? void 0 : C.map(([T, D]) => [T + k, D + M])
      } : X;
    }));
  }, [S, r]);
  zt(() => {
    const k = (C) => {
      const T = C;
      return !!T && (T.tagName === "INPUT" || T.tagName === "TEXTAREA" || T.isContentEditable);
    }, M = (C) => C instanceof Element && !!C.closest("input, select, button, textarea, option, label, [data-canvas-control]"), z = (C) => {
      var U, Z, j, et, lt, F, G, it, E, P, V, N, _, J, pt, It, ht;
      const T = t.current, D = document.activeElement, H = C.target instanceof Node && !!(T != null && T.contains(C.target)), B = !!T && (D === T || T.contains(D));
      if (!H && !B || M(C.target)) return;
      if (C.code === "Space" && !k(C.target)) {
        b(!0), C.preventDefault();
        return;
      }
      if (k(C.target)) {
        if (C.key === "Escape")
          C.preventDefault(), f(null), (U = e.current) == null || U.blur(), (Z = t.current) == null || Z.focus();
        else if ((C.key === "Delete" || C.key === "Backspace") && !o.current) {
          const st = r.current;
          u(st) && C.preventDefault();
        }
        return;
      }
      const nt = r.current, L = el(C);
      if (L) {
        if (C.preventDefault(), L === "redo") {
          const st = m.current.pop();
          st && (x.current.push(n.current), y(st), l(), p("다시 실행"));
        } else {
          const st = x.current.pop();
          st && (m.current.push(n.current), y(st), l(), p("실행 취소"));
        }
        c(/* @__PURE__ */ new Set());
        return;
      }
      const W = C.metaKey || C.ctrlKey;
      if (W && C.key.toLowerCase() === "c") {
        C.preventDefault(), w.copySelected();
        return;
      }
      if (W && C.key.toLowerCase() === "v") return;
      if (W && C.key.toLowerCase() === "d") {
        C.preventDefault(), w.duplicateSelected();
        return;
      }
      if (W && C.key.toLowerCase() === "g") {
        if (C.preventDefault(), C.shiftKey)
          nt.size > 0 && (S((st) => st.map((gt) => nt.has(gt.id) ? { ...gt, groupId: void 0 } : gt)), p("그룹 해제됨"));
        else if (nt.size > 1) {
          const st = v("g");
          S((gt) => gt.map((tt) => nt.has(tt.id) ? { ...tt, groupId: st } : tt)), p(`${nt.size}개 그룹화됨`);
        }
        return;
      }
      if (W && C.shiftKey && C.code === "KeyL") {
        C.preventDefault(), nt.size > 0 && w.toggleLocked();
        return;
      }
      if (W && C.key.toLowerCase() === "a") {
        C.preventDefault(), c(new Set(n.current.map((st) => st.id))), p(`전체 ${n.current.length}개 선택됨`);
        return;
      }
      if (C.key === "Delete" || C.key === "Backspace") {
        u(nt) && C.preventDefault();
        return;
      }
      if (C.key.startsWith("Arrow")) {
        C.preventDefault();
        const st = C.shiftKey ? 10 : 1;
        C.key === "ArrowLeft" && $(-st, 0), C.key === "ArrowRight" && $(st, 0), C.key === "ArrowUp" && $(0, -st), C.key === "ArrowDown" && $(0, st);
        return;
      }
      if (C.key === "Tab" && !o.current && n.current.length > 0) {
        C.preventDefault();
        const st = ((j = n.current.find((Ft) => nt.has(Ft.id))) == null ? void 0 : j.id) ?? null, gt = Gc(n.current, st, C.shiftKey ? -1 : 1);
        if (!gt) return;
        c(/* @__PURE__ */ new Set([gt])), (lt = (et = h == null ? void 0 : h.current) == null ? void 0 : et.revealShape) == null || lt.call(et, gt);
        const tt = n.current.find((Ft) => Ft.id === gt);
        tt && p(`${tt.type} 선택됨: ${Oe(tt) || "내용 없음"}`);
        return;
      }
      if ((C.metaKey || C.ctrlKey) && !C.altKey && C.code === "KeyF") {
        C.preventDefault(), (G = (F = h == null ? void 0 : h.current) == null ? void 0 : F.openFind) == null || G.call(F);
        return;
      }
      if (C.altKey && !C.metaKey && !C.ctrlKey && C.code === "Digit1") {
        C.preventDefault(), (E = (it = h == null ? void 0 : h.current) == null ? void 0 : it.fitAll) == null || E.call(it);
        return;
      }
      if (C.altKey && !C.metaKey && !C.ctrlKey && C.code === "Digit2") {
        C.preventDefault(), (V = (P = h == null ? void 0 : h.current) == null ? void 0 : P.fitSelection) == null || V.call(P);
        return;
      }
      if (C.altKey && !C.metaKey && !C.ctrlKey && C.code === "Digit3") {
        C.preventDefault(), (_ = (N = h == null ? void 0 : h.current) == null ? void 0 : N.zoomMax) == null || _.call(N);
        return;
      }
      if (!o.current && (C.code === "BracketRight" || C.code === "BracketLeft") && !C.metaKey && !C.ctrlKey && !C.altKey) {
        C.preventDefault(), (pt = (J = h == null ? void 0 : h.current) == null ? void 0 : J.smartZoom) == null || pt.call(J, C.code === "BracketRight" ? 1 : -1);
        return;
      }
      if (C.key === "Enter" && nt.size === 1) {
        const st = n.current.find((gt) => nt.has(gt.id));
        st && !st.locked && d.includes(st.type) && (C.preventDefault(), f(st.id));
        return;
      }
      if (C.key === "Escape") {
        if (i.current.kind === "connect") {
          C.preventDefault(), a({ kind: "none" });
          return;
        }
        if (o.current) {
          C.preventDefault(), f(null), (It = e.current) == null || It.blur(), (ht = t.current) == null || ht.focus(), g("select");
          return;
        }
        c(/* @__PURE__ */ new Set()), g("select");
        return;
      }
      const O = nl(C);
      O && (C.preventDefault(), s.current = O, g(O));
    }, Y = (C) => {
      const T = t.current;
      !T || !(document.activeElement === T || T.contains(document.activeElement)) || C.code === "Space" && b(!1);
    }, X = (C) => {
      const T = t.current;
      if (!T) return;
      const D = document.activeElement, H = D === T || T.contains(D), B = C.target instanceof Node && T.contains(C.target);
      if (!H && !B || k(C.target) || k(D) || M(C.target)) return;
      const nt = _c(C.clipboardData);
      C.preventDefault(), w.pasteContent(nt).then((L) => {
        L || p("붙여넣을 내용이 없습니다");
      });
    };
    return window.addEventListener("keydown", z), window.addEventListener("keyup", Y), document.addEventListener("paste", X), () => {
      window.removeEventListener("keydown", z), window.removeEventListener("keyup", Y), document.removeEventListener("paste", X);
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
    b,
    y,
    w,
    n,
    d,
    s
  ]);
}
function Sn(t) {
  return t.pointerType === "pen";
}
function ol() {
  return typeof navigator < "u" && navigator.maxTouchPoints > 0 ? !0 : typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(any-pointer: coarse)").matches;
}
function il(t, e) {
  return e && Sn(t);
}
function al(t, e) {
  return !t || Sn(e);
}
function we(t, e) {
  return [(t[0] - e.x) * e.z, (t[1] - e.y) * e.z];
}
function Eo(t, e, n, r, o, i) {
  if (r === "raw") {
    let d = t[t.length - 1];
    for (let b = 0; b < e.length; b++) {
      const f = e[b];
      if (t.length >= me.maxDrawPoints) return;
      if (!(d && f[0] === d[0] && f[1] === d[1])) {
        if (t.push(f), o) {
          const y = i == null ? void 0 : i[b], p = o.length > 0 ? o[o.length - 1] : 0.5;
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
    const b = d[0] - m[0], f = d[1] - m[1], y = Math.hypot(b, f);
    if (y < s) continue;
    const p = Math.max(1, Math.ceil(y / x)), S = Math.min(p, me.maxDrawPoints - t.length);
    if (S <= 0) return;
    for (let u = 1; u <= S; u++) {
      const c = [
        m[0] + b * (u / p),
        m[1] + f * (u / p)
      ];
      t.push(c);
    }
    m = t[t.length - 1];
  }
}
function sl(t) {
  const e = (t.points ?? []).map(([s, x]) => [s, x]);
  if (e.length === 0) return t;
  let n = e[0][0], r = e[0][1], o = n, i = r;
  for (const [s, x] of e)
    n = Math.min(n, s), r = Math.min(r, x), o = Math.max(o, s), i = Math.max(i, x);
  const a = { ...t, points: e, x: n, y: r, w: o - n, h: i - r };
  return t.pressures && t.pressures.length === e.length ? a.pressures = [...t.pressures] : delete a.pressures, a;
}
function To(t, e, n) {
  if (e.type !== "draw") return;
  const r = e.points ?? [];
  if (r.length === 0) return;
  const o = e.strokeWidth ?? 3, i = e.drawMode ?? "pen", a = tn(e);
  if (t.save(), t.globalAlpha = i === "highlighter" ? 0.35 : 1, t.fillStyle = a, r.length === 1 && e.inkStyle === void 0) {
    const [d, b] = we(r[0], n);
    t.beginPath(), t.arc(d, b, Math.max(mn(o, i) * n.z, 0.5), 0, Math.PI * 2), t.fill(), t.restore();
    return;
  }
  if (typeof Path2D == "function") {
    const d = xr(e);
    t.scale(n.z, n.z), t.translate(-n.x, -n.y);
    const b = new Path2D(d.d);
    d.filled ? t.fill(b) : (t.strokeStyle = a, t.lineWidth = d.width, t.lineCap = "round", t.lineJoin = "round", t.stroke(b)), t.restore();
    return;
  }
  if (r.length === 1 || e.inkStyle === "raw" && r.every(([d, b]) => d === r[0][0] && b === r[0][1])) {
    const [d, b] = we(r[0], n);
    t.beginPath(), t.arc(d, b, mn(o, i) * n.z, 0, Math.PI * 2), t.fill(), t.restore();
    return;
  }
  if (ci(e)) {
    const d = li(r, e.pressures, o);
    if (d.length > 0) {
      t.beginPath();
      const [b, f] = we([d[0][0], d[0][1]], n);
      t.moveTo(b, f);
      for (let y = 1; y < d.length; y++) {
        const [p, S] = we([d[y][0], d[y][1]], n);
        t.lineTo(p, S);
      }
      t.closePath(), t.fill();
    }
    t.restore();
    return;
  }
  if (e.inkStyle === "raw") {
    t.beginPath();
    const d = r.map((y) => we(y, n));
    t.moveTo(d[0][0], d[0][1]);
    for (let y = 1; y < d.length - 1; y++) {
      const [p, S] = d[y], [u, c] = d[y + 1];
      t.quadraticCurveTo(p, S, (p + u) / 2, (S + c) / 2);
    }
    const [b, f] = d[d.length - 1];
    t.lineTo(b, f), t.strokeStyle = a, t.lineWidth = mn(o, i) * 2 * n.z, t.lineCap = "round", t.lineJoin = "round", t.stroke(), t.restore();
    return;
  }
  const s = si(r, o, i);
  if (s.length === 0) {
    t.restore();
    return;
  }
  t.beginPath();
  const [x, m] = we([s[0][0], s[0][1]], n);
  t.moveTo(x, m);
  for (let d = 1; d < s.length; d++) {
    const [b, f] = we([s[d][0], s[d][1]], n);
    t.lineTo(b, f);
  }
  t.closePath(), t.fill(), t.restore();
}
function cl(t, e, n, r) {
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
  for (const x of e) To(i, x, r);
  n && To(i, n, r), i.setTransform(1, 0, 0, 1, 0, 0);
}
const ll = 400;
function ul({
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
  activeColorRef: b,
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
  setShapes: w,
  setEditingId: $,
  applyInteraction: k,
  selectNow: M,
  beginHistory: z,
  cancelHistory: Y,
  commit: X,
  onToolChange: C,
  expandToGroups: T,
  toPage: D,
  createId: H,
  liveStrokeCanvasRef: B,
  activeDrawRef: nt,
  pendingDrawsRef: L,
  setIsPenMode: W
}) {
  const O = H, U = ct(null), Z = (N, _) => {
    var ht;
    const J = ((ht = e.current) == null ? void 0 : ht.dataset.canvasActiveTool) === "text" ? "text" : m.current;
    if (J !== "note" && J !== "text") return;
    const pt = D(N, _);
    if (J === "text") {
      const st = new Map(s.current.map((tt) => [tt.id, tt])), gt = [...s.current].reverse().find((tt) => v.includes(tt.type) && Le(tt, pt.x, pt.y, a.current.z, st, s.current));
      if (gt) {
        M(/* @__PURE__ */ new Set([gt.id])), $(gt.id), m.current = "select", C("select");
        return;
      }
    }
    const It = J === "note" ? { id: O(), type: "note", x: pt.x - 90, y: pt.y - 90, w: 180, h: 180, color: "yellow", text: "" } : { id: O(), type: "text", x: pt.x, y: pt.y - 22, w: 220, h: 44, text: "" };
    X((st) => [...st, It]), M(/* @__PURE__ */ new Set([It.id])), $(It.id), m.current = "select", C("select");
  };
  zt(() => {
    const N = (J) => {
      var pt;
      d.current || J.target instanceof Element && J.target.closest('[role="textbox"], [data-canvas-inspector], [data-canvas-find], [data-canvas-minimap], [data-canvas-floating-bar]') || (pt = e.current) != null && pt.contains(J.target) && Z(J.clientX, J.clientY);
    }, _ = (J) => {
      var pt;
      d.current && (J.target instanceof Element && J.target.closest("[data-canvas-editor]") || (J.preventDefault(), (pt = window.getSelection()) == null || pt.removeAllRanges()));
    };
    return window.addEventListener("click", N, !0), document.addEventListener("selectstart", _, !0), () => {
      window.removeEventListener("click", N, !0), document.removeEventListener("selectstart", _, !0);
    };
  }, [e, d]);
  const j = () => {
    const [N, _] = [...r.current.values()], J = a.current;
    k({
      kind: "pinch",
      startDist: Math.hypot(_.x - N.x, _.y - N.y) || 1,
      startZoom: J.z,
      startMidX: (N.x + _.x) / 2,
      startMidY: (N.y + _.y) / 2,
      camX: J.x,
      camY: J.y
    });
  };
  return { onPointerDown: (N) => {
    var vt, Ce, se;
    let _ = m.current;
    const J = N.target instanceof Element ? N.target : N.currentTarget, pt = N.currentTarget.hasPointerCapture(N.pointerId) || J.hasPointerCapture(N.pointerId);
    if (!d.current && il(N, pt || ol()) && (Y(), r.current.clear(), nt.current = null, $n(
      B.current,
      L.current,
      null,
      a.current,
      window.devicePixelRatio || 1
    ), k({ kind: "none" }), _ !== "draw" && _ !== "highlighter" && _ !== "eraser" && (_ = "draw", m.current = "draw", C("draw")), W(!0)), d.current && N.pointerType === "touch") {
      if (N.cancelable && N.preventDefault(), o.current.kind !== "none") return;
      r.current.set(N.pointerId, { x: N.clientX, y: N.clientY });
      try {
        N.currentTarget.setPointerCapture(N.pointerId);
      } catch {
      }
      r.current.size === 2 && j();
      return;
    }
    if (!al(d.current, N)) {
      N.cancelable && N.preventDefault();
      return;
    }
    Sn(N) && o.current.kind === "drawing" && t.finish(), d.current && Sn(N) && (o.current.kind === "none" || o.current.kind === "pinch") && (r.current.clear(), k({ kind: "none" }));
    const It = N.target instanceof Element ? N.target : null, ht = !!(It != null && It.closest("[data-canvas-editor]")) && i.current !== null;
    r.current.set(N.pointerId, { x: N.clientX, y: N.clientY });
    const st = o.current;
    if (st.kind === "drawing" && st.pointerId !== N.pointerId) {
      r.current.delete(N.pointerId);
      return;
    }
    !ht && N.cancelable && N.preventDefault();
    const gt = N.currentTarget;
    try {
      gt.setPointerCapture(N.pointerId);
    } catch {
    }
    if (r.current.size === 2) {
      j();
      return;
    }
    if (r.current.size > 2) return;
    if (N.button === 1 || h || _ === "hand" || N.button === 0 && _ === "select" && N.altKey) {
      k({ kind: "pan", startX: N.clientX, startY: N.clientY, camX: c.x, camY: c.y });
      return;
    }
    if (N.button !== 0) return;
    const tt = D(N.clientX, N.clientY), Ft = x.current;
    if (ht || ($(null), (vt = n.current) == null || vt.blur(), (Ce = e.current) == null || Ce.focus()), _ === "draw" || _ === "highlighter") {
      const $t = new Map(l.map((Yt) => [Yt.id, Yt])), Nt = [...l].reverse().find((Yt) => Yt.type === "note" && Le(Yt, tt.x, tt.y, c.z, $t, l)), Ot = {
        id: O(),
        type: "draw",
        x: tt.x,
        y: tt.y,
        w: 0,
        h: 0,
        points: [[tt.x, tt.y]],
        color: f.current,
        ...y.current ? { strokeColor: y.current } : {},
        strokeWidth: p,
        inkStyle: S,
        drawMode: _ === "highlighter" ? "highlighter" : "pen",
        ...Nt ? { parentId: Nt.id } : {},
        // Real stylus pressure shapes raw pen ink. Mouse, touch and the
        // highlighter keep an even width, as does smoothed ink.
        ...N.pointerType === "pen" && N.pressure > 0 && S === "raw" && _ === "draw" ? { pressures: [Math.min(1, N.pressure)] } : {}
      };
      t.start(Ot, N);
      return;
    }
    if (_ === "arrow" || _ === "frame" || wa.includes(_)) {
      const $t = _, Nt = _ === "arrow" ? { id: O(), type: "arrow", x: tt.x, y: tt.y, w: 0, h: 0, color: b.current } : _ === "frame" ? { id: O(), type: "frame", x: tt.x, y: tt.y, w: 0, h: 0, text: "프레임" } : { id: O(), type: $t, x: tt.x, y: tt.y, w: 0, h: 0, color: b.current, text: "" };
      z(), w((Ot) => [...Ot, Nt]), k({ kind: "creating", id: Nt.id, startX: tt.x, startY: tt.y });
      return;
    }
    if (_ === "note" || _ === "text") {
      Z(N.clientX, N.clientY);
      return;
    }
    if (_ === "eraser") {
      z();
      const $t = u ?? Pe, Nt = zr[$t.size] ?? fi, Ot = { inkOnly: $t.inkOnly, wholeStroke: $t.wholeStroke };
      w((Yt) => Xs(Yt, tt.x, tt.y, Nt, c.z, Ot)), k({ kind: "erasing", lastX: tt.x, lastY: tt.y, radius: Nt, ...Ot });
      return;
    }
    if (_ === "lasso") {
      U.current = null, k({
        kind: "lasso",
        points: [{ x: tt.x, y: tt.y }],
        baseSelection: [...Ft],
        additive: N.shiftKey
      });
      return;
    }
    const ve = new Map(l.map(($t) => [$t.id, $t])), $e = i.current ? l.find(($t) => $t.id === i.current) : void 0, Xt = ht && $e ? $e : [...l].reverse().find(($t) => Le($t, tt.x, tt.y, c.z, ve, l));
    if (!Xt)
      U.current = null;
    else {
      const $t = Date.now(), Nt = !N.shiftKey && v.includes(Xt.type) && ((se = U.current) == null ? void 0 : se.id) === Xt.id && $t - U.current.time < ll, Ot = Nt && !Xt.locked ? Xt.id : void 0;
      U.current = Nt ? null : { id: Xt.id, time: $t };
      const Yt = N.shiftKey ? new Set(Ft).add(Xt.id) : Ft.has(Xt.id) ? Ft : /* @__PURE__ */ new Set([Xt.id]), oe = T(Yt);
      M(oe);
      const Wt = /* @__PURE__ */ new Map(), ze = new Set(l.filter((Mt) => !Mt.locked).map((Mt) => Mt.id));
      for (const Mt of l) {
        if (Mt.locked) continue;
        const jt = Mt.parentId !== void 0 && oe.has(Mt.parentId) && ze.has(Mt.parentId);
        (oe.has(Mt.id) || jt) && Wt.set(Mt.id, Mt);
      }
      for (const Mt of l) {
        if (Mt.type !== "frame" || Mt.locked || !oe.has(Mt.id)) continue;
        const jt = wt(Mt);
        for (const Rt of l) {
          if (Rt.id === Mt.id || Rt.locked || Wt.has(Rt.id)) continue;
          const ce = Gt(Rt);
          ce.x >= jt.minX && ce.x <= jt.maxX && ce.y >= jt.minY && ce.y <= jt.maxY && Wt.set(Rt.id, Rt);
        }
      }
      if (Wt.size === 0) return;
      z(), k({ kind: "move", startX: tt.x, startY: tt.y, origin: Wt, editOnReleaseId: Ot });
      return;
    }
    N.shiftKey || M(/* @__PURE__ */ new Set()), k({
      kind: "marquee",
      startX: tt.x,
      startY: tt.y,
      curX: tt.x,
      curY: tt.y,
      screenStartX: N.clientX,
      screenStartY: N.clientY
    });
  }, onResizeHandleDown: (N, _, J) => {
    _.locked || (N.stopPropagation(), r.current.set(N.pointerId, { x: N.clientX, y: N.clientY }), z(), k({ kind: "resize", id: _.id, handle: J, start: _ }));
  }, onRotateHandleDown: (N, _) => {
    if (N.stopPropagation(), _.locked) return;
    r.current.set(N.pointerId, { x: N.clientX, y: N.clientY });
    const J = D(N.clientX, N.clientY), pt = Gt(_);
    z(), k({
      kind: "rotate",
      id: _.id,
      startAngle: Math.atan2(J.y - pt.y, J.x - pt.x),
      startRotation: _.rotation ?? 0
    });
  }, onSelectionRotateHandleDown: (N) => {
    N.stopPropagation(), N.cancelable && N.preventDefault();
    const _ = s.current, J = [...x.current].filter((ht) => _.some((st) => st.id === ht && !st.locked)), pt = $i(_, new Set(J));
    if (!pt) return;
    r.current.set(N.pointerId, { x: N.clientX, y: N.clientY });
    try {
      N.currentTarget.setPointerCapture(N.pointerId);
    } catch {
    }
    const It = D(N.clientX, N.clientY);
    z(), k({ kind: "rotate-selection", ids: J, pivot: pt, startAngle: Math.atan2(It.y - pt.y, It.x - pt.x), start: _ });
  }, onConnectHandleDown: (N, _) => {
    N.stopPropagation(), r.current.set(N.pointerId, { x: N.clientX, y: N.clientY });
    const J = D(N.clientX, N.clientY);
    k({ kind: "connect", fromId: _.id, toX: J.x, toY: J.y, hoverId: null });
  }, onBendHandleDown: (N, _) => {
    N.stopPropagation(), !_.locked && (r.current.set(N.pointerId, { x: N.clientX, y: N.clientY }), z(), k({ kind: "bend", id: _.id }));
  }, onOrthogonalSegmentHandleDown: (N, _, J) => {
    N.stopPropagation(), r.current.set(N.pointerId, { x: N.clientX, y: N.clientY }), !_.locked && (z(), k({ kind: "orthogonal-segment", id: _.id, segmentIndex: J }));
  }, onArrowEndpointDown: (N, _, J) => {
    N.stopPropagation(), !_.locked && (r.current.set(N.pointerId, { x: N.clientX, y: N.clientY }), z(), k({ kind: "arrow-endpoint", id: _.id, endpoint: J, hoverId: null }));
  } };
}
function dl({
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
  selectNow: b,
  expandToGroups: f,
  endHistory: y,
  commit: p,
  onToolChange: S,
  createId: u,
  drawing: c
}) {
  const l = u;
  zt(() => {
    const g = (h) => {
      var w, $;
      if (!t.current.delete(h.pointerId)) return;
      try {
        ($ = (w = h.target) == null ? void 0 : w.releasePointerCapture) == null || $.call(w, h.pointerId);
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
            const k = r(h.clientX, h.clientY), M = v.points[v.points.length - 1], z = M && Math.hypot(k.x - M.x, k.y - M.y) > 1e-9 ? [...v.points, k] : v.points, Y = z.length >= 3 ? o.current.filter((C) => !C.locked && ks(Gt(C), z)).map((C) => C.id) : [], X = v.additive ? v.baseSelection : [];
            b(f(/* @__PURE__ */ new Set([...X, ...Y]))), m(Y.length > 0 ? `${Y.length}개 올가미 선택됨` : "올가미 안에 선택할 항목이 없습니다");
          }
          d({ kind: "none" });
          return;
        }
        if (v.kind === "erasing") {
          if (h.type === "pointerup") {
            const k = r(h.clientX, h.clientY);
            i((M) => Cr(
              M,
              { x: v.lastX, y: v.lastY },
              k,
              v.radius,
              n.current.z,
              v
            ));
          }
          s(null), y(), d({ kind: "none" });
          return;
        }
        if (v.kind === "connect") {
          const M = o.current.find((H) => H.id === v.fromId);
          if (d({ kind: "none" }), !M) return;
          const z = { x: v.toX, y: v.toY }, Y = Gt(M);
          if (!v.hoverId && Math.hypot(z.x - Y.x, z.y - Y.y) < 30) return;
          const X = [];
          let C = v.hoverId, T = null;
          if (!C) {
            const H = {
              ...M,
              id: l(),
              x: z.x - Math.abs(M.w) / 2,
              y: z.y - Math.abs(M.h) / 2,
              w: M.w,
              h: M.h,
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
            X.push(H), T = H, C = H.id;
          }
          const D = {
            id: l(),
            type: "arrow",
            x: 0,
            y: 0,
            w: 0,
            h: 0,
            fromId: M.id,
            toId: C,
            routing: "orthogonal",
            arrowEnd: "arrow",
            text: ""
          };
          X.push(D), p((H) => [...H, ...X]), T ? (b(/* @__PURE__ */ new Set([T.id])), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (B) => {
            B();
          })(() => a(T.type === "image" ? null : T.id)), m("개체 생성 및 연결됨")) : (b(/* @__PURE__ */ new Set([D.id])), typeof requestAnimationFrame == "function" ? requestAnimationFrame(() => a(D.id)) : a(D.id), m("연결 생성됨"));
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
          i((k) => k.map((M) => {
            if (M.id !== v.id) return M;
            const z = Math.abs(M.w) < 4 && Math.abs(M.h) < 4 ? {
              ...M,
              w: M.type === "arrow" ? 200 : M.type === "frame" ? 480 : 180,
              h: M.type === "arrow" ? 0 : M.type === "frame" ? 320 : 120
            } : M;
            if (z.type === "arrow") return z;
            const Y = Kt(z);
            return { ...z, x: Y.minX, y: Y.minY, w: Y.maxX - Y.minX, h: Y.maxY - Y.minY };
          })), y(), b(/* @__PURE__ */ new Set([v.id])), S("select"), d({ kind: "none" });
          return;
        }
        if ((v.kind === "move" || v.kind === "resize" || v.kind === "rotate" || v.kind === "rotate-selection" || v.kind === "orthogonal-segment" || v.kind === "arrow-endpoint") && y(), v.kind === "move" && v.editOnReleaseId && h.type === "pointerup") {
          const k = r(h.clientX, h.clientY);
          Math.hypot(k.x - v.startX, k.y - v.startY) * n.current.z <= Fs && a(v.editOnReleaseId);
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
    b,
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
function Xr() {
  return typeof navigator > "u" ? !1 : /iPad|iPhone|iPod/.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
}
function br(t) {
  let e = [];
  if (!Xr() && typeof t.getCoalescedEvents == "function")
    try {
      e = t.getCoalescedEvents();
    } catch {
    }
  return [...e, t].filter((n) => Number.isFinite(n.clientX) && Number.isFinite(n.clientY));
}
function hl({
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
  selectNow: b,
  expandToGroups: f,
  toPage: y,
  drawing: p
}) {
  zt(() => {
    const S = (u) => {
      var h, v;
      if (!n.current.has(u.pointerId)) return;
      n.current.set(u.pointerId, { x: u.clientX, y: u.clientY });
      const c = r.current;
      if (c.kind === "none") return;
      const l = o.current;
      if (c.kind === "pinch") {
        if (n.current.size < 2) return;
        const [w, $] = [...n.current.values()], k = Math.hypot($.x - w.x, $.y - w.y) || 1, M = (w.x + $.x) / 2, z = (w.y + $.y) / 2, Y = (h = e.current) == null ? void 0 : h.getBoundingClientRect();
        if (!Y) return;
        const X = Math.min(Ds, Math.max(Ls, c.startZoom * (k / c.startDist))), C = c.camX + (c.startMidX - Y.left) / c.startZoom, T = c.camY + (c.startMidY - Y.top) / c.startZoom;
        a({ x: C - (M - Y.left) / X, y: T - (z - Y.top) / X, z: X });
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
        const w = br(u).map((M) => y(M.clientX, M.clientY)), $ = [{ x: c.lastX, y: c.lastY }, ...w];
        s((M) => {
          let z = M;
          for (let Y = 1; Y < $.length; Y++)
            z = Cr(z, $[Y - 1], $[Y], c.radius, l.z, c);
          return z;
        });
        const k = w.at(-1);
        k && (x(k), d({ ...c, lastX: k.x, lastY: k.y }));
        return;
      }
      if (c.kind === "connect") {
        const w = i.current, $ = new Map(w.map((M) => [M.id, M])), k = [...w].reverse().find((M) => M.id !== c.fromId && kn.includes(M.type) && Le(M, g.x, g.y, l.z, $, w));
        d({ ...c, toX: g.x, toY: g.y, hoverId: (k == null ? void 0 : k.id) ?? null });
        return;
      }
      if (c.kind === "bend") {
        const w = i.current, $ = w.find((D) => D.id === c.id);
        if (!$) return;
        const k = qt($, new Map(w.map((D) => [D.id, D])), w), M = k.end.x - k.start.x, z = k.end.y - k.start.y, Y = Math.hypot(M, z) || 1, X = (k.start.x + k.end.x) / 2, C = (k.start.y + k.end.y) / 2, T = (g.x - X) * (-z / Y) + (g.y - C) * (M / Y);
        s((D) => D.map((H) => H.id === c.id ? { ...H, bend: T } : H));
        return;
      }
      if (c.kind === "orthogonal-segment") {
        const w = i.current, $ = w.find((T) => T.id === c.id);
        if (!$) return;
        const k = qt($, new Map(w.map((T) => [T.id, T])), w), M = k.routing === "orthogonal" ? k.pathPoints : void 0;
        if (!M || M.length < 2) return;
        const z = M[c.segmentIndex], Y = M[c.segmentIndex + 1];
        if (!z || !Y) return;
        const X = z.x === Y.x ? g.x : g.y, C = Ja(M, c.segmentIndex, X);
        s((T) => T.map((D) => D.id === c.id ? { ...D, routing: "orthogonal", orthogonalVariant: void 0, orthogonalWaypoints: C.slice(1, -1).map((H) => ({ x: H.x, y: H.y })) } : D));
        return;
      }
      if (c.kind === "arrow-endpoint") {
        const w = i.current, $ = w.find((C) => C.id === c.id);
        if (!$) return;
        const k = new Map(w.map((C) => [C.id, C])), M = qt($, k, w), z = c.endpoint === "start" ? M.end : M.start, Y = [...w].reverse().find((C) => C.id !== $.id && kn.includes(C.type) && Le(C, g.x, g.y, l.z, k, w)), X = Y ? Se(Y, z.x, z.y) : { x: g.x, y: g.y };
        d({ ...c, hoverId: (Y == null ? void 0 : Y.id) ?? null }), s((C) => C.map((T) => {
          if (T.id !== $.id) return T;
          const D = c.endpoint === "start" ? X : z, H = c.endpoint === "end" ? X : z;
          return {
            ...T,
            x: D.x,
            y: D.y,
            w: H.x - D.x,
            h: H.y - D.y,
            fromId: c.endpoint === "start" ? Y == null ? void 0 : Y.id : T.fromId,
            toId: c.endpoint === "end" ? Y == null ? void 0 : Y.id : T.toId
          };
        }));
        return;
      }
      if (c.kind === "marquee") {
        d({ ...c, curX: g.x, curY: g.y });
        const w = Math.min(c.startX, g.x), $ = Math.max(c.startX, g.x), k = Math.min(c.startY, g.y), M = Math.max(c.startY, g.y), z = Math.min(c.screenStartX, u.clientX), Y = Math.max(c.screenStartX, u.clientX), X = Math.min(c.screenStartY, u.clientY), C = Math.max(c.screenStartY, u.clientY), T = /* @__PURE__ */ new Map();
        (v = e.current) == null || v.querySelectorAll("[data-canvas-shape-id]").forEach((H) => {
          const B = H.dataset.canvasShapeId;
          B && T.set(B, H.getBoundingClientRect());
        });
        const D = i.current.filter((H) => {
          if (H.locked) return !1;
          const B = T.get(H.id);
          if (B)
            return B.right >= z && B.left <= Y && B.bottom >= X && B.top <= C;
          const nt = wt(H);
          return nt.maxX >= w && nt.minX <= $ && nt.maxY >= k && nt.minY <= M;
        }).map((H) => H.id);
        b(f(new Set(D)));
        return;
      }
      if (c.kind === "lasso") {
        const w = 2 / Math.max(l.z, 0.1);
        let $ = c.points;
        for (const k of br(u)) {
          const M = y(k.clientX, k.clientY), z = $[$.length - 1];
          (!z || Math.hypot(M.x - z.x, M.y - z.y) >= w) && ($ = [...$, M]);
        }
        $ !== c.points && d({ ...c, points: $ });
        return;
      }
      if (c.kind === "move") {
        let w = g.x - c.startX, $ = g.y - c.startY;
        const k = c.origin;
        if (t) {
          const M = (() => {
            let X = 1 / 0, C = 1 / 0, T = -1 / 0, D = -1 / 0;
            return k.forEach((H) => {
              const B = wt({ ...H, x: H.x + w, y: H.y + $ });
              X = Math.min(X, B.minX), C = Math.min(C, B.minY), T = Math.max(T, B.maxX), D = Math.max(D, B.maxY);
            }), { minX: X, minY: C, maxX: T, maxY: D };
          })(), z = i.current.filter((X) => !k.has(X.id)), Y = Ys(M, z, l.z);
          w += Y.dx, $ += Y.dy, m(Y.guides);
        } else
          m([]);
        s((M) => M.map((z) => {
          var X;
          const Y = k.get(z.id);
          return Y ? {
            ...z,
            x: Y.x + w,
            y: Y.y + $,
            points: (X = Y.points) == null ? void 0 : X.map(([C, T]) => [C + w, T + $]),
            ...Y.type === "arrow" && Y.orthogonalWaypoints ? { orthogonalWaypoints: Y.orthogonalWaypoints.map((C) => ({ x: C.x + w, y: C.y + $ })) } : {}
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
        s((w) => w.map(($) => $.id === c.id ? { ...$, w: g.x - c.startX, h: g.y - c.startY } : $));
        return;
      }
      if (c.kind === "rotate") {
        const w = i.current.find((z) => z.id === c.id);
        if (!w) return;
        const $ = Gt(w), k = Math.atan2(g.y - $.y, g.x - $.x);
        let M = c.startRotation + (k - c.startAngle);
        u.shiftKey && (M = Math.round(M / (Math.PI / 12)) * (Math.PI / 12)), s((z) => z.map((Y) => Y.id === c.id ? { ...Y, rotation: M } : Y));
        return;
      }
      if (c.kind === "rotate-selection") {
        const { pivot: w } = c;
        let $ = Math.atan2(g.y - w.y, g.x - w.x) - c.startAngle;
        u.shiftKey && ($ = Math.round($ / (Math.PI / 12)) * (Math.PI / 12));
        const k = new Set(c.ids), M = new Map(wr(c.start, k, $, w).filter((z, Y) => z !== c.start[Y]).map((z) => [z.id, z]));
        s((z) => z.map((Y) => M.get(Y.id) ?? Y));
        return;
      }
      if (c.kind === "resize") {
        const { start: w, handle: $ } = c, k = wn(w, g.x, g.y);
        s((M) => M.map((z) => {
          if (z.id !== w.id) return z;
          let { x: Y, y: X, w: C, h: T } = w;
          if ($.includes("e") && (C = Math.max(20, k.x - w.x)), $.includes("s") && (T = Math.max(20, k.y - w.y)), $.includes("w")) {
            const D = w.x + w.w;
            Y = Math.min(k.x, D - 20), C = D - Y;
          }
          if ($.includes("n")) {
            const D = w.y + w.h;
            X = Math.min(k.y, D - 20), T = D - X;
          }
          return { ...z, x: Y, y: X, w: C, h: T, manualSize: z.type === "text" ? !0 : z.manualSize };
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
    b,
    i,
    y
  ]);
}
function fl(t) {
  hl(t), dl(t);
}
const pl = Math.PI * 2;
function Qe(t, e) {
  return Math.hypot(t[0] - e[0], t[1] - e[1]);
}
function xl(t) {
  let e = 0;
  for (let n = 1; n < t.length; n++) e += Qe(t[n - 1], t[n]);
  return e;
}
function Yr(t, e, n) {
  const r = n[0] - e[0], o = n[1] - e[1], i = r * r + o * o;
  if (i === 0) return Qe(t, e);
  const a = Math.max(0, Math.min(1, ((t[0] - e[0]) * r + (t[1] - e[1]) * o) / i));
  return Math.hypot(t[0] - (e[0] + a * r), t[1] - (e[1] + a * o));
}
function kr(t, e) {
  if (t.length < 3) return [...t];
  let n = 0, r = 0;
  for (let a = 1; a < t.length - 1; a++) {
    const s = Yr(t[a], t[0], t[t.length - 1]);
    s > n && (n = s, r = a);
  }
  if (n <= e) return [t[0], t[t.length - 1]];
  const o = kr(t.slice(0, r + 1), e), i = kr(t.slice(r), e);
  return [...o.slice(0, -1), ...i];
}
function Lo(t, e) {
  let n = 0;
  for (const r of t) {
    let o = 1 / 0;
    for (let i = 0; i < e.length; i++)
      o = Math.min(o, Yr(r, e[i], e[(i + 1) % e.length]));
    n += o;
  }
  return n / t.length;
}
function cr(t, e) {
  const n = [];
  for (let r = 0; r < t.length; r++) {
    const o = t[r], i = t[(r + 1) % t.length], a = Math.max(1, Math.ceil(Qe(o, i) / e));
    for (let s = 0; s < a; s++) {
      const x = s / a;
      n.push([o[0] + (i[0] - o[0]) * x, o[1] + (i[1] - o[1]) * x]);
    }
  }
  return n.push([t[0][0], t[0][1]]), n;
}
function Do(t, e, n, r, o) {
  const i = [];
  for (let a = 0; a <= o; a++) {
    const s = a / o * pl;
    i.push([t + n * Math.cos(s), e + r * Math.sin(s)]);
  }
  return i;
}
function ml(t, e = 24) {
  const n = [];
  for (const k of t) {
    const M = n[n.length - 1];
    (!M || Qe(M, k) > 0.01) && n.push(k);
  }
  if (n.length < 2) return null;
  let r = 1 / 0, o = 1 / 0, i = -1 / 0, a = -1 / 0;
  for (const [k, M] of n)
    r = Math.min(r, k), o = Math.min(o, M), i = Math.max(i, k), a = Math.max(a, M);
  const s = i - r, x = a - o, m = Math.hypot(s, x);
  if (m < e) return null;
  const d = n[0], b = n[n.length - 1], f = xl(n), y = Qe(d, b);
  if (y >= m * 0.8 && Math.max(...n.map((M) => Yr(M, d, b))) <= Math.max(3, y * 0.07) && f <= y * 1.15)
    return { kind: "line", points: [[d[0], d[1]], [b[0], b[1]]] };
  if (y > Math.max(m * 0.25, 12) || n.length < 8) return null;
  const p = (r + i) / 2, S = (o + a) / 2, u = Math.max(s / 2, 1), c = Math.max(x / 2, 1);
  let l = 0;
  for (const [k, M] of n) {
    const z = Math.hypot((k - p) / u, (M - S) / c);
    l += Math.abs(z - 1) * Math.min(u, c);
  }
  l /= n.length;
  const g = [...n.slice(0, -1), d], h = kr(g, m * 0.09).slice(0, -1), v = h.length, w = v >= 3 ? Lo(n, h) : 1 / 0, $ = Math.max(2, m / 60);
  if (v >= 3 && v <= 6 && w < l * 0.8 && w <= m * 0.05) {
    if (v === 4) {
      const k = [[r, o], [i, o], [i, a], [r, a]];
      return Lo(n, k) <= m * 0.06 ? { kind: "rectangle", points: cr(k, $) } : { kind: "rectangle", points: cr(h, $) };
    }
    return { kind: v === 3 ? "triangle" : "polygon", points: cr(h, $) };
  }
  if (l <= Math.min(u, c) * 0.18 + 2) {
    const k = Math.abs(u - c) <= Math.max(u, c) * 0.15, M = (u + c) / 2;
    return k ? { kind: "circle", points: Do(p, S, M, M, 72) } : { kind: "ellipse", points: Do(p, S, u, c, 72) };
  }
  return null;
}
const gl = 550, vl = 6, yl = 28;
function wl(t) {
  const e = ct(t);
  e.current = t;
  const n = ct([]), r = ct([]), o = ct(null), i = ct(null), a = ct(null), s = ct(null), x = ne(() => {
    const m = () => {
      s.current !== null && clearTimeout(s.current), s.current = null;
    }, d = () => {
      var w;
      s.current = null;
      const c = e.current, l = a.current, g = c.activeDrawRef.current;
      if (!c.holdToShape || !l || l.snapped || (g == null ? void 0 : g.id) !== l.shapeId || !g.points) return;
      y(), p();
      const h = Math.max(c.cameraRef.current.z, 0.1), v = ml(g.points, yl / h);
      if (v) {
        if (l.snapped = !0, g.pressures && g.pressures.length > 0) {
          const $ = g.pressures.reduce((k, M) => k + M, 0) / g.pressures.length;
          g.pressures = v.points.map(() => $);
        }
        g.points = v.points, f(), (w = c.onShapeRecognized) == null || w.call(c, v.kind);
      }
    }, b = (c, l) => {
      const g = a.current;
      !e.current.holdToShape || !g || g.snapped || g.anchor && Math.hypot(c - g.anchor.x, l - g.anchor.y) <= vl || (g.anchor = { x: c, y: l }, m(), s.current = setTimeout(d, gl));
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
      (l == null ? void 0 : l.id) === ((v = a.current) == null ? void 0 : v.shapeId) && (l != null && l.points) && Eo(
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
        y(), n.current = [], r.current = [], m(), a.current = { shapeId: c.id, pointerId: l.pointerId, raw: !1, anchor: null, snapped: !1 }, e.current.activeDrawRef.current = c, e.current.applyInteraction({ kind: "drawing", id: c.id, pointerId: l.pointerId }), Number.isFinite(l.clientX) && Number.isFinite(l.clientY) && b(l.clientX, l.clientY), f();
      },
      move(c) {
        const l = e.current, g = a.current, h = l.activeDrawRef.current;
        if (!(!g || g.pointerId !== c.pointerId || (h == null ? void 0 : h.id) !== g.shapeId || !h.points || l.interactionRef.current.kind !== "drawing")) {
          if (c.type === "pointerrawupdate") {
            if (Xr()) return;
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
            for (const v of br(c)) {
              const w = l.toPage(v.clientX, v.clientY);
              n.current.push([w.x, w.y]), r.current.push(v.pointerType === "pen" && v.pressure > 0 ? v.pressure : Number.NaN);
            }
            Number.isFinite(c.clientX) && Number.isFinite(c.clientY) && b(c.clientX, c.clientY), o.current === null && (o.current = requestAnimationFrame(() => {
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
            const w = h.toPage(c.clientX, c.clientY);
            Eo(
              v.points,
              [[w.x, w.y]],
              h.cameraRef.current.z,
              v.type === "draw" ? v.inkStyle : void 0,
              v.pressures,
              [Number.NaN]
            );
          }
          h.pendingDrawsRef.current.push(sl(v)), h.activeDrawRef.current = null, h.pointers.current.delete(g.pointerId), h.interactionRef.current.kind === "drawing" && h.applyInteraction({ kind: "none" }), f();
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
  return zt(() => {
    const m = t.containerRef.current, d = (p) => {
      p.target === m && e.current.pointers.current.has(p.pointerId) && !(m != null && m.hasPointerCapture(p.pointerId)) && x.finish(p);
    }, b = () => {
      x.finish(void 0, !0);
      const p = e.current;
      p.interactionRef.current.kind === "pinch" && p.applyInteraction({ kind: "none" }), p.interactionRef.current.kind === "none" && p.pointers.current.clear();
    }, f = () => {
      document.visibilityState === "hidden" && b();
    }, y = (p) => {
      p.key === "Escape" && a.current && p.target instanceof Node && (m != null && m.contains(p.target)) && (p.preventDefault(), x.cancel());
    };
    return window.addEventListener("pointerrawupdate", x.move), window.addEventListener("blur", b), window.addEventListener("keydown", y), document.addEventListener("visibilitychange", f), m == null || m.addEventListener("lostpointercapture", d), () => {
      window.removeEventListener("pointerrawupdate", x.move), window.removeEventListener("blur", b), window.removeEventListener("keydown", y), document.removeEventListener("visibilitychange", f), m == null || m.removeEventListener("lostpointercapture", d), o.current !== null && cancelAnimationFrame(o.current), i.current !== null && cancelAnimationFrame(i.current), s.current !== null && clearTimeout(s.current), s.current = null, o.current = null, i.current = null, n.current = [], a.current = null;
    };
  }, [x, t.containerRef]), x;
}
function bl({ containerRef: t, penModeRef: e, toolRef: n }) {
  zt(() => {
    const r = t.current;
    if (!r) return;
    const o = r.ownerDocument, i = o.defaultView, a = /* @__PURE__ */ new Set(), s = (d) => {
      const b = Array.from(d.changedTouches), f = d.type !== "touchstart" && b.some((l) => a.has(l.identifier));
      if (d.type !== "touchstart")
        for (const l of b) a.delete(l.identifier);
      if (d.type === "touchcancel") return;
      const y = d.target instanceof Element ? d.target : null;
      if (y != null && y.closest("button, input, textarea, select, a, [data-canvas-inspector], [data-canvas-pen-palette]")) return;
      const p = n.current, S = p === "draw" || p === "highlighter" || p === "eraser", u = b.some((l) => l.touchType === "stylus"), c = d.type === "touchstart" && Xr() && p !== "note" && p !== "text" && !(y != null && y.closest('[contenteditable="true"]')) && b.some((l) => {
        const g = l.radiusX || 0;
        return l.clientX - g < 10 || l.clientX + g > ((i == null ? void 0 : i.innerWidth) ?? 1 / 0) - 10;
      });
      if (!(!f && !e.current && !S && !u && !c)) {
        if (d.type === "touchstart")
          for (const l of b)
            Number.isFinite(l.identifier) && a.add(l.identifier);
        d.cancelable && d.preventDefault();
      }
    }, x = (d) => {
      const b = d.target instanceof Node && r.contains(d.target), f = o.activeElement && r.contains(o.activeElement);
      (b || f) && d.cancelable && d.preventDefault();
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
const kl = {
  line: "직선",
  circle: "원",
  ellipse: "타원",
  triangle: "삼각형",
  rectangle: "사각형",
  polygon: "다각형"
};
function Ml({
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
  drawColorRef: b,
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
  textualTypes: w,
  setCamera: $,
  setShapes: k,
  setEditingId: M,
  setEraserPos: z,
  setGuides: Y,
  setAnnouncement: X,
  applyInteraction: C,
  selectNow: T,
  beginHistory: D,
  endHistory: H,
  cancelHistory: B,
  commit: nt,
  onToolChange: L,
  expandToGroups: W,
  toPage: O,
  createId: U,
  liveStrokeCanvasRef: Z,
  activeDrawRef: j,
  pendingDrawsRef: et,
  queuedDrawIdsRef: lt,
  commitDrawBatch: F,
  setIsPenMode: G
}) {
  bl({ containerRef: t, penModeRef: m, toolRef: x });
  const it = wl({
    containerRef: t,
    pointers: n,
    interactionRef: r,
    cameraRef: i,
    toPage: O,
    applyInteraction: C,
    liveStrokeCanvasRef: Z,
    activeDrawRef: j,
    pendingDrawsRef: et,
    queuedDrawIdsRef: lt,
    commitDrawBatch: F,
    holdToShape: u,
    onShapeRecognized: (P) => X(`도형으로 바꿈: ${kl[P]}`)
  }), E = ul({
    drawing: it,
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
    drawColorRef: b,
    drawCustomColorRef: f,
    drawStrokeWidth: y,
    drawInkStyle: p,
    eraserSettings: S,
    camera: l,
    shapes: g,
    selected: h,
    isSpaceDown: v,
    textualTypes: w,
    setShapes: k,
    setEditingId: M,
    applyInteraction: C,
    selectNow: T,
    beginHistory: D,
    cancelHistory: B,
    commit: nt,
    onToolChange: L,
    expandToGroups: W,
    toPage: O,
    createId: U,
    liveStrokeCanvasRef: Z,
    activeDrawRef: j,
    pendingDrawsRef: et,
    setIsPenMode: G
  });
  return fl({
    objectSnapEnabled: c,
    drawing: it,
    containerRef: t,
    pointers: n,
    interactionRef: r,
    cameraRef: i,
    shapesRef: a,
    setCamera: $,
    setShapes: k,
    setEditingId: M,
    setEraserPos: z,
    setGuides: Y,
    setAnnouncement: X,
    applyInteraction: C,
    selectNow: T,
    endHistory: H,
    commit: nt,
    onToolChange: L,
    expandToGroups: W,
    toPage: O,
    createId: U
  }), E;
}
function Sl(t) {
  tl(t);
  const e = ne(() => ({
    get current() {
      return t.toolRef.current === "highlighter" ? "draw" : t.toolRef.current;
    },
    set current(n) {
      t.toolRef.current = n;
    }
  }), [t.toolRef]);
  return rl({ ...t, toolRef: e }), Ml(t);
}
function $l({
  isDarkMode: t,
  tool: e,
  isSpaceDown: n,
  interaction: r,
  zoom: o
}) {
  const i = n || r.kind === "pan" ? "grabbing" : e === "hand" ? "grab" : e === "draw" || e === "lasso" ? "crosshair" : e === "eraser" ? "cell" : e === "select" ? "default" : "crosshair", a = t ? ot.gridDark : ot.gridLight, s = 40 * o;
  return { cursor: i, gridColor: a, gridSize: s, strokeColorOf: (m) => m.strokeColor ? tn(m) : m.color ? yt[m.color].border : t ? "var(--canvas-slate-200)" : ot.ink };
}
const be = { width: 180, height: 120 };
function Cl({ shapes: t, camera: e, isDarkMode: n, viewSize: r, onCenter: o }) {
  const i = ct(null), a = ct(!1), s = (c) => {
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
  }, d = ba(x, m, be), b = (c) => {
    const l = i.current;
    if (!l) return null;
    const g = l.getBoundingClientRect(), h = g.width > 0 ? be.width / g.width : 1, v = g.height > 0 ? be.height / g.height : 1;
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
    const l = b(c);
    l && o(l);
  }, y = (c) => {
    if (!a.current) return;
    c.stopPropagation();
    const l = b(c);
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
      style: { right: 12, bottom: 12, width: be.width, height: be.height },
      onPointerDown: f,
      onPointerMove: y,
      onPointerUp: p,
      onClick: (c) => c.stopPropagation(),
      children: /* @__PURE__ */ R("svg", { width: be.width, height: be.height, className: "block", children: [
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
  t.setAttribute("data-invoicex-canvas", ""), t.textContent = Ga, document.head.appendChild(t);
}
const ke = 0.1, ae = 4, Fo = ["note", "card", "text", "rect", "ellipse", "triangle", "diamond", "hexagon", "star", "frame", "arrow"];
function Xi(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function Oo(t, e, n) {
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
        return Xi(r);
    }
  });
}
function lr(t, e, n) {
  return t.map((r) => e.has(r.id) && r.type === "draw" && !r.locked ? { ...r, ...n } : r);
}
function zl(t, e) {
  const n = Math.min(...t.map((s) => s.x)), r = Math.min(...t.map((s) => s.y)), o = Math.max(...t.map((s) => s.x + s.w)), i = Math.max(...t.map((s) => s.y + s.h)), a = Math.max(1, e.split(`
`).length);
  return { x: n, y: r, w: Math.max(120, o - n), h: Math.max(44, Math.min(i - r, a * 40)) };
}
function ur(t = "s") {
  return `${t}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}
const El = fa(function({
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
  onZoomChange: b,
  onSelectionChange: f,
  shapes: y,
  onShapesChange: p,
  peerCursors: S,
  onLocalCursor: u,
  renderDiagram: c,
  onRecognizeHandwriting: l,
  onSaveSelectionImage: g,
  drawInkStyle: h,
  onDrawInkStyleChange: v,
  objectSnapEnabled: w,
  onObjectSnapEnabledChange: $,
  showGrid: k,
  onShowGridChange: M,
  showMinimap: z,
  onShowMinimapChange: Y
}, X) {
  var Ar, Hr, Br, Kr, jr;
  const {
    drawInkStyle: C,
    objectSnapEnabled: T,
    showGrid: D,
    minimapEnabled: H,
    eraserSettings: B,
    holdToShape: nt,
    selectInkStyle: L,
    selectObjectSnap: W,
    selectMinimap: O,
    selectEraserSettings: U,
    selectHoldToShape: Z
  } = zc({
    drawInkStyle: h,
    onDrawInkStyleChange: v,
    objectSnapEnabled: w,
    onObjectSnapEnabledChange: $,
    showGrid: k,
    onShowGridChange: M,
    showMinimap: z,
    onShowMinimapChange: Y
  }), {
    containerRef: j,
    editorRef: et,
    setLocalShapes: lt,
    controlled: F,
    shapes: G,
    setShapes: it,
    camera: E,
    setCamera: P,
    cameraRef: V,
    selected: N,
    selectedRef: _,
    editingId: J,
    setEditingId: pt,
    editingIdRef: It,
    interaction: ht,
    interactionRef: st,
    applyInteraction: gt,
    isSpaceDown: tt,
    setIsSpaceDown: Ft,
    guides: ve,
    setGuides: $e,
    announcement: Xt,
    setAnnouncement: vt,
    showInspectorPalette: Ce,
    setShowInspectorPalette: se,
    eraserPos: $t,
    setEraserPos: Nt,
    isPenMode: Ot,
    setIsPenMode: Yt,
    penModeRef: oe,
    setActiveColor: Wt,
    activeColorRef: ze,
    drawColor: Mt,
    setDrawColor: jt,
    drawColorRef: Rt,
    drawCustomColorRef: ce,
    drawCustomColor: Pn,
    setDrawCustomColor: en,
    drawStrokeWidth: le,
    setDrawStrokeWidth: Ie,
    installedFontFamilies: En,
    pointers: Xe,
    past: nn,
    future: We,
    selectNow: Zt,
    commit: _t,
    deleteSelection: _e,
    beginHistory: Ae,
    endHistory: Tn,
    cancelHistory: Ln,
    toPage: rn,
    viewportCentre: on,
    expandToGroups: Dn,
    toolRef: an,
    shapesRef: xt,
    liveStrokeCanvasRef: ue,
    activeDrawRef: K,
    pendingDrawsRef: Q,
    queuedDrawIdsRef: at,
    commitDrawBatch: ft
  } = Pc({
    boardIdentity: e,
    tool: r,
    activeColor: o,
    defaultActiveColor: i,
    onActiveColorChange: a,
    controlledShapes: y,
    onShapesChange: p,
    onDirty: d,
    defaultDrawStrokeWidth: s
  }), ie = dt.useRef(s);
  dt.useEffect(() => {
    s === void 0 || ie.current === s || (ie.current = s, Ie(s));
  }, [s, Ie]);
  const Vt = dt.useRef(x);
  Vt.current = x, dt.useEffect(() => {
    var A;
    (A = Vt.current) == null || A.call(Vt, le);
  }, [le]);
  const Fn = dt.useRef(null), [On, Nr] = dt.useState(!1), [Wn, Yi] = dt.useState(""), [_n, An] = dt.useState(-1), Pr = dt.useRef(null), He = dt.useMemo(() => Uc(G, Wn), [G, Wn]);
  dt.useEffect(() => {
    var A;
    On && ((A = Pr.current) == null || A.focus());
  }, [On]);
  const de = () => {
    var rt;
    const A = (rt = j.current) == null ? void 0 : rt.getBoundingClientRect();
    return { width: (A == null ? void 0 : A.width) ?? 0, height: (A == null ? void 0 : A.height) ?? 0 };
  }, Er = dt.useCallback((A, rt) => {
    if (rt.length === 0) return;
    const q = (A % rt.length + rt.length) % rt.length;
    An(q);
    const mt = rt[q];
    Zt(/* @__PURE__ */ new Set([mt]));
    const kt = xt.current.find((Ke) => Ke.id === mt);
    if (!kt) return;
    const { width: At, height: Tt } = de();
    if (At <= 0 || Tt <= 0) return;
    const bt = wt(kt), Ct = Math.min(
      1,
      V.current.z,
      Math.max(ke, Math.min(At / (bt.maxX - bt.minX + 160), Tt / (bt.maxY - bt.minY + 160)))
    );
    P(sr(
      { x: (bt.minX + bt.maxX) / 2, y: (bt.minY + bt.maxY) / 2 },
      At,
      Tt,
      Ct
    )), vt(`${mt}로 이동`);
  }, [V, Zt, vt, P, xt]), Ni = dt.useCallback((A) => {
    Er(_n + A, He);
  }, [_n, He, Er]), Tr = dt.useCallback(() => {
    var A;
    Nr(!1), (A = j.current) == null || A.focus();
  }, [j]), Hn = dt.useCallback(() => {
    const A = xn(xt.current), { width: rt, height: q } = de();
    !A || rt <= 0 || q <= 0 || P(Ue(A, rt, q, ke, ae));
  }, [P, xt]), Bn = dt.useCallback(() => {
    const A = _.current, rt = xn(xt.current.filter((kt) => A.has(kt.id))), { width: q, height: mt } = de();
    !rt || q <= 0 || mt <= 0 || P(Ue(rt, q, mt, ke, ae));
  }, [_, P, xt]), Kn = dt.useCallback(() => {
    const { width: A, height: rt } = de(), q = V.current, mt = q.x + A / 2 / q.z, kt = q.y + rt / 2 / q.z;
    P({ x: mt - A / 2 / ae, y: kt - rt / 2 / ae, z: ae });
  }, [V, P]), Pi = dt.useCallback((A) => {
    const rt = _.current, q = xt.current, { width: mt, height: kt } = de();
    if (q.length === 0 || mt <= 0 || kt <= 0) return;
    const At = Ue(xn(q), mt, kt, ke, ae).z, Tt = xn(q.filter((Ke) => rt.has(Ke.id))), bt = Tt ? Ue(Tt, mt, kt, ke, ae).z : null, Ct = ka(V.current.z, At, bt, A);
    Ct && (Ct === "all" ? Hn() : Ct === "selection" ? Bn() : Kn());
  }, [V, Hn, Bn, _, xt, Kn]), Ei = dt.useCallback((A) => {
    const rt = xt.current.find((At) => At.id === A), { width: q, height: mt } = de();
    if (!rt || q <= 0 || mt <= 0) return;
    const kt = wt(rt);
    Rc(kt, V.current, q, mt) || P(sr(
      { x: (kt.minX + kt.maxX) / 2, y: (kt.minY + kt.maxY) / 2 },
      q,
      mt,
      V.current.z
    ));
  }, [V, P, xt]), Ti = dt.useCallback((A) => {
    const { width: rt, height: q } = de();
    rt <= 0 || q <= 0 || P(sr(A, rt, q, V.current.z));
  }, [V, P]), Lr = dt.useRef(void 0);
  Lr.current = {
    openFind: () => {
      An(-1), Nr(!0);
    },
    fitAll: Hn,
    fitSelection: Bn,
    zoomMax: Kn,
    smartZoom: Pi,
    revealShape: Ei
  }, ee(() => {
    const A = ue.current, rt = j.current;
    if (!A || !rt) return;
    const q = () => {
      const kt = cl(A, rt.clientWidth, rt.clientHeight, window.devicePixelRatio || 1), At = new Set(G.map((Tt) => Tt.id));
      Q.current = Q.current.filter((Tt) => !At.has(Tt.id));
      for (const Tt of At) at.current.delete(Tt);
      $n(A, Q.current, K.current, V.current, kt);
    };
    if (q(), typeof ResizeObserver > "u")
      return window.addEventListener("resize", q), () => window.removeEventListener("resize", q);
    const mt = new ResizeObserver(q);
    return mt.observe(rt), window.addEventListener("resize", q), () => {
      mt.disconnect(), window.removeEventListener("resize", q);
    };
  }, [K, E, V, j, ue, Q, at, G]);
  const jn = jc({
    containerRef: j,
    shapesRef: xt,
    clipboardRef: Fn,
    selectedRef: _,
    commit: _t,
    deleteSelection: _e,
    selectNow: Zt,
    setAnnouncement: vt,
    createId: ur,
    viewportCentre: on
  }), {
    inspectorSelection: sn,
    inspectorShape: Be,
    hoveredShapeId: Li,
    onContainerPointerMove: Di,
    onContainerPointerLeave: Fi
  } = Ec({
    containerRef: j,
    camera: E,
    interactionRef: st,
    toolRef: an,
    pointers: Xe,
    shapesRef: xt,
    setCamera: P,
    minZoom: ke,
    maxZoom: ae,
    shapes: G,
    selected: N,
    editingId: J,
    textualTypes: Fo,
    onZoomChange: b,
    onSelectionChange: f,
    onLocalCursor: u,
    toPage: rn
  }), [Dr, Rn] = dt.useState(!1);
  dt.useEffect(() => {
    Be || Rn(!1);
  }, [Be]);
  const Un = dt.useCallback((A) => {
    const rt = new Set(_.current);
    rt.size !== 0 && _t((q) => Oo(q, rt, A));
  }, [_t, _]), Oi = dt.useCallback((A) => {
    Ie(A), Un(A);
  }, [Un]), Wi = dt.useCallback((A) => {
    jt(A);
    const rt = new Set(
      xt.current.filter((q) => q.type === "draw" && _.current.has(q.id)).map((q) => q.id)
    );
    rt.size > 0 && _t((q) => lr(q, rt, { color: A, strokeColor: void 0 }));
  }, [_t, _, jt, xt]), _i = dt.useCallback((A) => {
    en(A);
    const rt = new Set(
      xt.current.filter((q) => q.type === "draw" && _.current.has(q.id)).map((q) => q.id)
    );
    rt.size > 0 && _t((q) => lr(q, rt, { strokeColor: A }));
  }, [_t, _, en, xt]), [Gn, Fr] = dt.useState(!1), Ai = dt.useCallback(async () => {
    if (!l || Gn) return;
    const A = new Set(xt.current.filter((q) => q.type === "draw" && !q.locked && _.current.has(q.id)).map((q) => q.id));
    if (A.size === 0) return;
    const rt = xt.current.filter((q) => A.has(q.id));
    Fr(!0), vt("손글씨 인식 중…");
    try {
      const q = await Ve(() => yn(xt.current, A, !1));
      if (!q) {
        vt("손글씨 이미지를 만들지 못했습니다");
        return;
      }
      const mt = (await l(q)).trim();
      if (!mt) {
        vt("인식된 글자가 없습니다");
        return;
      }
      const kt = { id: ur(), type: "text", ...zl(rt, mt), text: mt };
      _t((At) => [...At.filter((Tt) => !A.has(Tt.id)), kt]), Zt(/* @__PURE__ */ new Set([kt.id])), vt("글자로 변환됨");
    } catch {
      vt("손글씨를 인식하지 못했습니다");
    } finally {
      Fr(!1);
    }
  }, [_t, l, Gn, Zt, _, vt, xt]), [Vn, Or] = dt.useState(!1), Hi = dt.useCallback(async () => {
    if (!g || Vn) return;
    const A = new Set(_.current);
    if (A.size !== 0) {
      Or(!0), vt("이미지 만드는 중…");
      try {
        const rt = await Ve(() => yn(xt.current, A, !1));
        if (!rt) {
          vt("이미지를 만들지 못했습니다");
          return;
        }
        await g(rt), vt("이미지로 저장했습니다");
      } catch {
        vt("이미지를 저장하지 못했습니다");
      } finally {
        Or(!1);
      }
    }
  }, [g, Vn, _, vt, xt]), Bi = typeof navigator < "u" && typeof ((Ar = navigator.clipboard) == null ? void 0 : Ar.write) == "function" && typeof ClipboardItem < "u", Ki = dt.useCallback(() => {
    const A = new Set(_.current);
    if (A.size === 0) return;
    const rt = Ve(() => yn(xt.current, A, !1)).then((q) => {
      if (!q) throw new Error("No image");
      return q;
    });
    vt("이미지 복사 중…"), navigator.clipboard.write([new ClipboardItem({ "image/png": rt })]).then(() => vt("이미지를 클립보드에 복사했습니다")).catch(() => vt("이미지를 복사하지 못했습니다"));
  }, [_, vt, xt]), {
    onPointerDown: ji,
    onResizeHandleDown: Ri,
    onRotateHandleDown: Ui,
    onSelectionRotateHandleDown: Gi,
    onConnectHandleDown: Vi,
    onBendHandleDown: qi,
    onOrthogonalSegmentHandleDown: Zi,
    onArrowEndpointDown: Ji
  } = Sl({
    ref: X,
    containerRef: j,
    viewActionsRef: Lr,
    editorRef: et,
    pointers: Xe,
    interactionRef: st,
    cameraRef: V,
    shapesRef: xt,
    toolRef: an,
    penModeRef: oe,
    activeColorRef: ze,
    drawColorRef: Rt,
    drawCustomColorRef: ce,
    setDrawColor: jt,
    setActiveColor: Wt,
    drawStrokeWidth: le,
    drawInkStyle: C,
    eraserSettings: B,
    holdToShape: nt,
    objectSnapEnabled: T,
    setSelectedStrokeWidth: Un,
    camera: E,
    shapes: G,
    selected: N,
    isSpaceDown: tt,
    setCamera: P,
    setShapes: it,
    setEditingId: pt,
    setEraserPos: Nt,
    setGuides: $e,
    setAnnouncement: vt,
    applyInteraction: gt,
    selectNow: Zt,
    selectionActions: jn,
    past: nn,
    future: We,
    beginHistory: Ae,
    endHistory: Tn,
    cancelHistory: Ln,
    commit: _t,
    deleteSelection: _e,
    onDirty: d,
    onToolChange: m,
    controlled: F,
    isDarkMode: n,
    minZoom: ke,
    maxZoom: ae,
    textualTypes: Fo,
    selectedRef: _,
    editingIdRef: It,
    setIsSpaceDown: Ft,
    viewportCentre: on,
    setLocalShapes: lt,
    expandToGroups: Dn,
    toPage: rn,
    createId: ur,
    liveStrokeCanvasRef: ue,
    activeDrawRef: K,
    pendingDrawsRef: Q,
    queuedDrawIdsRef: at,
    commitDrawBatch: ft,
    setIsPenMode: Yt
  }), { cursor: Qi, gridColor: ta, gridSize: Wr, strokeColorOf: ea } = $l({
    isDarkMode: n,
    tool: r === "highlighter" ? "draw" : r,
    isSpaceDown: tt,
    interaction: ht,
    zoom: E.z
  }), qn = (A) => {
    const rt = _.current, q = It.current, mt = new Set(rt);
    if (q && mt.add(q), mt.size === 0) return;
    const kt = "strokeWidth" in A, At = Object.keys(A).every((bt) => bt === "color" || bt === "fillColor" || bt === "strokeColor" || bt === "strokeWidth");
    if (sn.length > 0 && sn.every((bt) => bt.type === "draw") && At) {
      const bt = "color" in A ? A.color : void 0, Ct = "strokeWidth" in A ? A.strokeWidth : void 0;
      _t((Ke) => lr(Ke, mt, {
        ...bt !== void 0 ? { color: bt } : {},
        ...Ct !== void 0 ? { strokeWidth: Ct } : {},
        // An explicit `strokeColor: undefined` clears the wheel colour.
        ..."strokeColor" in A ? { strokeColor: A.strokeColor } : {}
      }));
      return;
    }
    if (kt) {
      const bt = A.strokeWidth;
      if (bt !== void 0 && Object.keys(A).length === 1) {
        _t((Ct) => Oo(Ct, mt, bt));
        return;
      }
    }
    _t((bt) => bt.map((Ct) => {
      if (!mt.has(Ct.id) || Ct.locked) return Ct;
      if (!kt) return { ...Ct, ...A };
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
          return Xi(Ct);
      }
    }));
  }, {
    commitEditorHtml: na,
    applyFormat: ra,
    applyList: oa,
    onEditorKeyDown: ia,
    applyCustomFontFamily: aa
  } = $c({
    editorRef: et,
    editingId: J,
    setShapes: it,
    setAnnouncement: vt,
    onDirty: d,
    patchSelected: qn
  }), { renderEditor: sa, renderShapeBody: ca } = Mc({
    camera: E,
    editingId: J,
    isDarkMode: n,
    editorRef: et,
    commitEditorHtml: na,
    onEditorKeyDown: ia,
    setShapes: it,
    onDirty: d,
    renderDiagram: c
  }), la = ht.kind === "marquee" ? ht : null, ua = ht.kind === "lasso" ? ht : null, da = dt.useCallback(() => {
    var A;
    Xe.current.clear(), K.current = null, gt({ kind: "none" }), $n(
      ue.current,
      Q.current,
      null,
      V.current,
      window.devicePixelRatio || 1
    ), Yt(!1), m("select"), (A = j.current) == null || A.focus();
  }, [
    K,
    gt,
    V,
    j,
    ue,
    m,
    Q,
    Xe,
    Yt
  ]), { shapeById: _r, visiblePaintOrder: Zn } = Sc({
    containerRef: j,
    shapesRef: xt,
    shapes: G,
    camera: E,
    selected: N,
    editingId: J,
    boardIdentity: e
  });
  return /* @__PURE__ */ R(
    "div",
    {
      ref: j,
      onPointerDown: ji,
      onPointerMove: Di,
      onPointerLeave: Fi,
      role: "application",
      "data-canvas-board-id": e,
      "data-canvas-active-tool": r,
      "data-canvas-pen-mode": Ot ? "true" : "false",
      "data-canvas-camera-x": E.x,
      "data-canvas-camera-y": E.y,
      "data-canvas-camera-z": E.z,
      "aria-label": "무한 캔버스. Tab으로 개체 이동, Enter로 편집, 방향키로 위치 조정.",
      tabIndex: 0,
      className: "invoicex-canvas absolute inset-0 overflow-hidden touch-none select-none focus:outline-none",
      style: {
        userSelect: "none",
        WebkitUserSelect: "none",
        WebkitTouchCallout: "none",
        cursor: Qi,
        background: n ? ot.canvasDark : ot.canvasLight,
        backgroundImage: D ? `radial-gradient(${ta} 1px, transparent 1px)` : "none",
        backgroundSize: `${Wr}px ${Wr}px`,
        backgroundPosition: `${-E.x * E.z}px ${-E.y * E.z}px`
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
            children: Xt
          }
        ),
        /* @__PURE__ */ R("div", { className: "absolute inset-0", style: { isolation: "isolate", zIndex: 0 }, children: [
          /* @__PURE__ */ I(
            Ts,
            {
              visiblePaintOrder: Zn,
              selected: N,
              shapeById: _r,
              allShapes: xt.current,
              camera: E,
              interaction: ht,
              eraserPos: $t,
              eraserRadius: zr[B.size],
              guides: T ? ve : [],
              marquee: la,
              lasso: ua,
              strokeColorOf: ea
            }
          ),
          /* @__PURE__ */ I("canvas", { style: { zIndex: Zn.length + 1 }, ref: ue, "aria-hidden": "true", "data-canvas-live-strokes": "true", className: "absolute inset-0 w-full h-full pointer-events-none" }),
          /* @__PURE__ */ I(
            tc,
            {
              visiblePaintOrder: Zn,
              selected: N,
              editingId: J,
              camera: E,
              shapeById: _r,
              allShapes: xt.current,
              peerCursors: S,
              hoveredShapeId: Li,
              dotsEnabled: r === "select" && ht.kind === "none",
              isDarkMode: n,
              renderEditor: sa,
              renderShapeBody: ca,
              setEditingId: pt,
              onBendHandleDown: qi,
              onOrthogonalSegmentHandleDown: Zi,
              onResizeHandleDown: Ri,
              onRotateHandleDown: Ui,
              onSelectionRotateHandleDown: Gi,
              onConnectHandleDown: Vi,
              onArrowEndpointDown: Ji
            }
          )
        ] }),
        Be && (Dr || !!J) && r !== "draw" && r !== "highlighter" && r !== "eraser" && /* @__PURE__ */ I(
          lc,
          {
            shape: Be,
            selection: sn,
            selectionActions: jn,
            shapes: G,
            camera: E,
            canvasSize: { width: ((Hr = j.current) == null ? void 0 : Hr.clientWidth) ?? 380, height: ((Br = j.current) == null ? void 0 : Br.clientHeight) ?? 190 },
            isDarkMode: n,
            editing: !!J,
            showPalette: Ce,
            installedFontFamilies: En,
            setShowPalette: se,
            setActiveColor: Wt,
            patchSelected: qn,
            applyFormat: ra,
            applyList: oa,
            applyCustomFontFamily: aa,
            onClose: () => Rn(!1)
          }
        ),
        Be && !Dr && !J && ht.kind === "none" && r !== "draw" && r !== "highlighter" && r !== "eraser" && /* @__PURE__ */ I(
          wc,
          {
            selection: sn,
            selectionActions: jn,
            onConvertInk: l ? Ai : void 0,
            convertingInk: Gn,
            onSaveImage: g ? Hi : void 0,
            savingImage: Vn,
            onCopyImage: Bi ? Ki : void 0,
            camera: E,
            canvasSize: { width: ((Kr = j.current) == null ? void 0 : Kr.clientWidth) ?? 380, height: ((jr = j.current) == null ? void 0 : jr.clientHeight) ?? 190 },
            isDarkMode: n,
            setActiveColor: Wt,
            patchSelected: qn,
            onOpenInspector: () => Rn(!0)
          }
        ),
        Ot && /* @__PURE__ */ I(bc, { isDarkMode: n, onExit: da }),
        /* @__PURE__ */ I(
          xc,
          {
            tool: r,
            activeColor: Mt,
            customColor: Pn,
            onSelectCustomColor: _i,
            drawStrokeWidth: le,
            drawInkStyle: C,
            objectSnapEnabled: T,
            onSelectInkStyle: L,
            onSelectObjectSnap: W,
            isDarkMode: n,
            onSelectColor: Wi,
            onSelectStrokeWidth: Oi,
            onSelectTool: m,
            eraserSettings: B,
            onSelectEraserSettings: U,
            holdToShape: nt,
            onSelectHoldToShape: Z
          }
        ),
        On && /* @__PURE__ */ R(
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
                  ref: Pr,
                  "data-canvas-find-input": "true",
                  type: "text",
                  value: Wn,
                  onChange: (A) => {
                    Yi(A.target.value), An(-1);
                  },
                  onKeyDown: (A) => {
                    A.key === "Enter" ? (A.preventDefault(), Ni(A.shiftKey ? -1 : 1)) : A.key === "Escape" && (A.preventDefault(), Tr());
                  },
                  placeholder: "찾기",
                  "aria-label": "캔버스에서 찾기",
                  className: `w-56 bg-transparent outline-none text-sm ${n ? "placeholder-slate-500" : "placeholder-slate-400"}`
                }
              ),
              /* @__PURE__ */ I("span", { "data-canvas-find-count": "true", className: "text-xs opacity-60 tabular-nums min-w-8 text-center", children: He.length === 0 ? "0/0" : `${Math.min(_n + 1, He.length)}/${He.length}` }),
              /* @__PURE__ */ I(
                "button",
                {
                  type: "button",
                  onClick: Tr,
                  "aria-label": "찾기 닫기",
                  className: "w-6 h-6 rounded text-sm opacity-60 hover:opacity-100",
                  children: "×"
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ R("div", { className: "absolute z-30 right-3 bottom-3 flex flex-col items-end gap-1.5", children: [
          H && G.length > 0 && /* @__PURE__ */ I(
            Cl,
            {
              shapes: G,
              camera: E,
              isDarkMode: n,
              onCenter: Ti,
              viewSize: de()
            }
          ),
          /* @__PURE__ */ I(
            "button",
            {
              type: "button",
              "data-canvas-minimap-toggle": "true",
              onClick: () => O(!H),
              "aria-pressed": H,
              title: "미니맵 켜기/끄기",
              className: `h-6 px-2 rounded-md text-[10px] font-semibold border shadow-sm ${n ? "bg-slate-900/90 border-slate-700 text-slate-300 hover:bg-slate-800" : "bg-white/90 border-slate-300 text-slate-600 hover:bg-slate-50"} ${H ? "" : "opacity-60"}`,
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
  El as InfiniteCanvas,
  wa as SHAPE_TOOLS,
  lr as applySelectedDrawStyle,
  Oo as applySelectedStrokeWidth,
  Pl as diagramTemplate,
  nc as getInspectorGroups,
  zl as inkTextBox,
  Ir as isDiagramShape
};
