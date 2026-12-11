import { jsxs as U, Fragment as Et, jsx as X } from "react/jsx-runtime";
import dt, { useRef as st, useState as ut, useLayoutEffect as ee, useEffect as Xt, useMemo as ne, useCallback as $t, useImperativeHandle as va, forwardRef as ya } from "react";
import { j as Ao, k as In, q as Mr, a as yt, v as ba, d as Qt, s as wa, b as Cn, h as ka, n as Ma, e as pe, p as Sa, C as $a, S as Ia, m as Ca, o as Xa } from "./navigation-DrxHxKIc.js";
import { Minus as za, Plus as Ya, ChevronDown as Na, AlignLeft as Ho, AlignCenter as Bo, AlignRight as Ko, List as Pa, ListOrdered as Ea, Bold as Ta, Italic as La, Underline as Da, Group as jo, Ungroup as Fa, Clipboard as Oa, Copy as dr, Lock as Uo, Trash2 as Ro, ChevronsUp as Wa, ArrowUp as Go, ArrowDown as Vo, ChevronsDown as _a, ClipboardPaste as Aa, RotateCcw as Ha, RotateCw as qo, Undo2 as Ba, GripVertical as Ka, PenTool as ja, Highlighter as Ua, Eraser as Ra, Lasso as Ga, Settings2 as Va, AlignCenterVertical as Zo, AlignStartVertical as qa, AlignEndVertical as Za, AlignStartHorizontal as Ja, AlignCenterHorizontal as Qa, AlignEndHorizontal as ts, AlignHorizontalSpaceAround as es, AlignVerticalSpaceAround as ns, LockOpen as Ur, MoreHorizontal as Rr, ScanText as rs, ImageDown as os, ClipboardCopy as is, MousePointer2 as as } from "lucide-react";
const ss = '.invoicex-canvas{position:relative;width:100%;height:100%;min-height:240px;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;outline:none;--canvas-slate-50: #f8fafc;--canvas-slate-100: #f1f5f9;--canvas-slate-200: #e2e8f0;--canvas-slate-300: #cbd5e1;--canvas-slate-400: #94a3b8;--canvas-slate-500: #64748b;--canvas-slate-600: #475569;--canvas-slate-700: #334155;--canvas-slate-800: #1e293b;--canvas-slate-900: #0f172a;--canvas-slate-950: #020617;--canvas-blue-50: #eff6ff;--canvas-blue-500: #3b82f6;--canvas-blue-600: #2563eb;--canvas-white: #fff;--canvas-slate-900-95: rgba(15,23,42,.95);--canvas-slate-900-90: rgba(15,23,42,.9);--canvas-slate-950-60: rgba(2,6,23,.6);--canvas-slate-950-70: rgba(2,6,23,.7);--canvas-white-95: rgba(255,255,255,.95);--canvas-white-90: rgba(255,255,255,.9);--canvas-white-10: rgba(255,255,255,.1);--canvas-blue-600-60: rgba(37,99,235,.6);--canvas-rose-500: #f43f5e;--canvas-rose-500-10: rgba(244,63,94,.1);--canvas-grid-dark: rgba(148,163,184,.16);--canvas-grid-light: rgba(100,116,139,.18);--canvas-shadow-sm: 0 1px 2px rgba(15,23,42,.12);--canvas-shadow-md: 0 4px 6px -1px rgba(15,23,42,.15);--canvas-shadow-lg: 0 10px 15px -3px rgba(15,23,42,.2);--canvas-shadow-xl: 0 20px 25px -5px rgba(15,23,42,.2), 0 8px 10px -6px rgba(15,23,42,.1)}.invoicex-canvas,.invoicex-canvas *,.invoicex-canvas *:before,.invoicex-canvas *:after{box-sizing:border-box}.invoicex-canvas *{-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}.invoicex-canvas input,.invoicex-canvas textarea,.invoicex-canvas [contenteditable=true],.invoicex-canvas [contenteditable=true] *{-webkit-user-select:text;user-select:text}.invoicex-canvas a{-webkit-touch-callout:initial}.invoicex-canvas .absolute{position:absolute}.invoicex-canvas .relative{position:relative}.invoicex-canvas .inset-0{top:0;right:0;bottom:0;left:0}.invoicex-canvas .top-0{top:0}.invoicex-canvas .top-4{top:1rem}.invoicex-canvas .left-0{left:0}.invoicex-canvas .left-1\\/2{left:50%}.invoicex-canvas .right-0{right:0}.invoicex-canvas .right-4{right:1rem}.invoicex-canvas .bottom-0{bottom:0}.invoicex-canvas .bottom-4{bottom:1rem}.invoicex-canvas .right-safe-4{right:max(1rem,env(safe-area-inset-right))}.invoicex-canvas .bottom-safe-4{bottom:max(1rem,env(safe-area-inset-bottom))}.invoicex-canvas .w-full{width:100%}.invoicex-canvas .h-full{height:100%}.invoicex-canvas .w-px{width:1px}.invoicex-canvas .h-px{height:1px}.invoicex-canvas .w-5{width:1.25rem}.invoicex-canvas .h-5{height:1.25rem}.invoicex-canvas .w-6{width:1.5rem}.invoicex-canvas .w-7{width:1.75rem}.invoicex-canvas .min-h-11{min-height:2.75rem}.invoicex-canvas .w-24{width:6rem}.invoicex-canvas .flex{display:flex}.invoicex-canvas .inline-flex{display:inline-flex}.invoicex-canvas .flex-1{flex:1 1 0%}.invoicex-canvas .flex-col{flex-direction:column}.invoicex-canvas .flex-wrap{flex-wrap:wrap}.invoicex-canvas .items-center{align-items:center}.invoicex-canvas .justify-center{justify-content:center}.invoicex-canvas .gap-0\\.5{gap:.125rem}.invoicex-canvas .gap-1{gap:.25rem}.invoicex-canvas .gap-1\\.5{gap:.375rem}.invoicex-canvas .gap-2{gap:.5rem}.invoicex-canvas .block{display:block}.invoicex-canvas .hidden{display:none}.invoicex-canvas .p-1{padding:.25rem}.invoicex-canvas .p-0\\.5{padding:.125rem}.invoicex-canvas .p-2{padding:.5rem}.invoicex-canvas .p-3{padding:.75rem}.invoicex-canvas .p-4{padding:1rem}.invoicex-canvas .px-1{padding-left:.25rem;padding-right:.25rem}.invoicex-canvas .px-1\\.5{padding-left:.375rem;padding-right:.375rem}.invoicex-canvas .px-2{padding-left:.5rem;padding-right:.5rem}.invoicex-canvas .px-3{padding-left:.75rem;padding-right:.75rem}.invoicex-canvas .px-3\\.5{padding-left:.875rem;padding-right:.875rem}.invoicex-canvas .py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.invoicex-canvas .py-1{padding-top:.25rem;padding-bottom:.25rem}.invoicex-canvas .py-2{padding-top:.5rem;padding-bottom:.5rem}.invoicex-canvas .pt-1\\.5{padding-top:.375rem}.invoicex-canvas .pt-2{padding-top:.5rem}.invoicex-canvas .pl-2{padding-left:.5rem}.invoicex-canvas .pr-2{padding-right:.5rem}.invoicex-canvas .pr-7{padding-right:1.75rem}.invoicex-canvas .mt-1{margin-top:.25rem}.invoicex-canvas .mb-2{margin-bottom:.5rem}.invoicex-canvas .mr-1{margin-right:.25rem}.invoicex-canvas .right-1\\.5{right:.375rem}.invoicex-canvas .top-10{top:2.5rem}.invoicex-canvas .overflow-hidden{overflow:hidden}.invoicex-canvas .overflow-visible{overflow:visible}.invoicex-canvas .overflow-x-auto{overflow-x:auto}.invoicex-canvas .whitespace-nowrap{white-space:nowrap}.invoicex-canvas .whitespace-pre-wrap{white-space:pre-wrap}.invoicex-canvas .break-words{overflow-wrap:break-word}.invoicex-canvas .touch-none{touch-action:none}.invoicex-canvas .select-none{user-select:none;-webkit-user-select:none}.invoicex-canvas .pointer-events-none{pointer-events:none}.invoicex-canvas .cursor-pointer{cursor:pointer}.invoicex-canvas .origin-top-left{transform-origin:top left}.invoicex-canvas .-translate-x-1\\/2{transform:translate(-50%)}.invoicex-canvas .object-contain{object-fit:contain}.invoicex-canvas .outline-none{outline:none}.invoicex-canvas .opacity-0{opacity:0}.invoicex-canvas .opacity-40{opacity:.4}.invoicex-canvas .opacity-70{opacity:.7}.invoicex-canvas .opacity-60{opacity:.6}.invoicex-canvas .font-medium{font-weight:500}.invoicex-canvas .font-semibold{font-weight:600}.invoicex-canvas .font-bold{font-weight:700}.invoicex-canvas .uppercase{text-transform:uppercase}.invoicex-canvas .tracking-widest{letter-spacing:.1em}.invoicex-canvas .tracking-wide{letter-spacing:.025em}.invoicex-canvas .text-center{text-align:center}.invoicex-canvas .tabular-nums{font-variant-numeric:tabular-nums}.invoicex-canvas .underline{text-decoration:underline}.invoicex-canvas .italic{font-style:italic}.invoicex-canvas .text-white{color:var(--canvas-white)}.invoicex-canvas .text-slate-100{color:var(--canvas-slate-100)}.invoicex-canvas .text-slate-200{color:var(--canvas-slate-200)}.invoicex-canvas .text-slate-300{color:var(--canvas-slate-300)}.invoicex-canvas .text-slate-400{color:var(--canvas-slate-400)}.invoicex-canvas .text-slate-500{color:var(--canvas-slate-500)}.invoicex-canvas .text-slate-700{color:var(--canvas-slate-700)}.invoicex-canvas .text-slate-800{color:var(--canvas-slate-800)}.invoicex-canvas .text-slate-900{color:var(--canvas-slate-900)}.invoicex-canvas .text-xs{font-size:.75rem;line-height:1rem}.invoicex-canvas .text-sm{font-size:.875rem;line-height:1.25rem}.invoicex-canvas .text-base{font-size:1rem;line-height:1.5rem}.invoicex-canvas .text-\\[10px\\]{font-size:10px;line-height:1.1}.invoicex-canvas .text-\\[11px\\]{font-size:11px;line-height:1.25rem}.invoicex-canvas .bg-white{background-color:var(--canvas-white)}.invoicex-canvas .bg-transparent{background-color:transparent}.invoicex-canvas .bg-blue-600{background-color:var(--canvas-blue-600)}.invoicex-canvas .bg-blue-500{background-color:var(--canvas-blue-500)}.invoicex-canvas .bg-blue-50{background-color:var(--canvas-blue-50)}.invoicex-canvas .bg-slate-50{background-color:var(--canvas-slate-50)}.invoicex-canvas .bg-slate-900\\/95{background-color:var(--canvas-slate-900-95)}.invoicex-canvas .bg-slate-900\\/90{background-color:var(--canvas-slate-900-90)}.invoicex-canvas .bg-slate-950\\/60{background-color:var(--canvas-slate-950-60)}.invoicex-canvas .bg-slate-950\\/70{background-color:var(--canvas-slate-950-70)}.invoicex-canvas .bg-white\\/95{background-color:var(--canvas-white-95)}.invoicex-canvas .bg-white\\/90{background-color:var(--canvas-white-90)}.invoicex-canvas .bg-slate-200{background-color:var(--canvas-slate-200)}.invoicex-canvas .bg-slate-700{background-color:var(--canvas-slate-700)}.invoicex-canvas .bg-slate-800{background-color:var(--canvas-slate-800)}.invoicex-canvas .bg-slate-900{background-color:var(--canvas-slate-900)}.invoicex-canvas .bg-slate-950{background-color:var(--canvas-slate-950)}.invoicex-canvas .border{border-width:1px;border-style:solid}.invoicex-canvas .border-2{border-width:2px;border-style:solid}.invoicex-canvas .border-t{border-top-width:1px;border-top-style:solid}.invoicex-canvas .border-l{border-left-width:1px;border-left-style:solid}.invoicex-canvas .border-r{border-right-width:1px;border-right-style:solid}.invoicex-canvas .border-white\\/10{border-color:var(--canvas-white-10)}.invoicex-canvas .border-slate-200{border-color:var(--canvas-slate-200)}.invoicex-canvas .border-slate-100{border-color:var(--canvas-slate-100)}.invoicex-canvas .border-slate-300{border-color:var(--canvas-slate-300)}.invoicex-canvas .border-slate-600{border-color:var(--canvas-slate-600)}.invoicex-canvas .border-slate-700{border-color:var(--canvas-slate-700)}.invoicex-canvas .border-blue-600{border-color:var(--canvas-blue-600)}.invoicex-canvas .border-blue-600\\/60{border-color:var(--canvas-blue-600-60)}.invoicex-canvas .rounded{border-radius:.25rem}.invoicex-canvas .rounded-sm{border-radius:.125rem}.invoicex-canvas .rounded-md{border-radius:.375rem}.invoicex-canvas .rounded-lg{border-radius:.5rem}.invoicex-canvas .rounded-xl{border-radius:.75rem}.invoicex-canvas .rounded-2xl{border-radius:1rem}.invoicex-canvas .rounded-full{border-radius:9999px}.invoicex-canvas .shadow-sm{box-shadow:var(--canvas-shadow-sm)}.invoicex-canvas .shadow-md{box-shadow:var(--canvas-shadow-md)}.invoicex-canvas .shadow-lg{box-shadow:var(--canvas-shadow-lg)}.invoicex-canvas .shadow-xl{box-shadow:var(--canvas-shadow-xl)}.invoicex-canvas .z-40{z-index:40}.invoicex-canvas .z-50{z-index:50}.invoicex-canvas .h-7{height:1.75rem}.invoicex-canvas .h-6{height:1.5rem}.invoicex-canvas .text-decoration-underline{text-decoration:underline}.invoicex-canvas .hover\\:bg-blue-500:hover{background-color:var(--canvas-blue-500)}.invoicex-canvas .hover\\:bg-blue-50:hover{background-color:var(--canvas-blue-50)}.invoicex-canvas .hover\\:bg-slate-800:hover:not(:disabled){background-color:var(--canvas-slate-800)}.invoicex-canvas .hover\\:bg-slate-100:hover:not(:disabled){background-color:var(--canvas-slate-100)}.invoicex-canvas .hover\\:bg-slate-50:hover{background-color:var(--canvas-slate-50)}.invoicex-canvas .text-rose-500{color:var(--canvas-rose-500)}.invoicex-canvas .hover\\:bg-rose-500\\/10:hover:not(:disabled){background-color:var(--canvas-rose-500-10)}.invoicex-canvas .disabled\\:opacity-30:disabled{opacity:.3}.invoicex-canvas .disabled\\:cursor-default:disabled{cursor:default}.invoicex-canvas .focus\\:outline-none:focus{outline:none}.invoicex-canvas .focus-visible\\:outline:focus-visible{outline-style:solid}.invoicex-canvas .focus-visible\\:outline-2:focus-visible{outline-width:2px}.invoicex-canvas .focus-visible\\:outline-offset-2:focus-visible{outline-offset:2px}.invoicex-canvas .focus-visible\\:outline-blue-500:focus-visible{outline-color:var(--canvas-blue-500)}.invoicex-canvas .-inset-0\\.5{top:-.125rem;right:-.125rem;bottom:-.125rem;left:-.125rem}.invoicex-canvas .w-3\\.5{width:.875rem}.invoicex-canvas .h-3\\.5{height:.875rem}.invoicex-canvas .w-4{width:1rem}.invoicex-canvas .h-4{height:1rem}.invoicex-canvas .w-8{width:2rem}.invoicex-canvas .w-10{width:2.5rem}.invoicex-canvas .min-w-10{min-width:2.5rem}.invoicex-canvas .shrink-0{flex-shrink:0}.invoicex-canvas .h-8{height:2rem}.invoicex-canvas .h-10{height:2.5rem}.invoicex-canvas .w-44{width:11rem}.invoicex-canvas .min-w-20{min-width:5rem}.invoicex-canvas .max-w-\\[calc\\(100vw-2rem\\)\\]{max-width:calc(100vw - 2rem)}.invoicex-canvas .leading-none{line-height:1}.invoicex-canvas .appearance-none{-webkit-appearance:none;-moz-appearance:none;appearance:none}.invoicex-canvas .pointer-events-auto{pointer-events:auto}.invoicex-canvas .backdrop-blur-sm{-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.invoicex-canvas .backdrop-blur-md{-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}.invoicex-canvas .transition-all{transition-property:all;transition-duration:.15s}.invoicex-canvas .transition-transform{transition-property:transform;transition-duration:.15s}.invoicex-canvas .transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-duration:.15s}.invoicex-canvas .canvas-color-targets{display:flex;gap:3px;padding:3px;border-radius:8px;background:var(--canvas-slate-100)}.invoicex-canvas .canvas-color-targets button{min-width:48px;height:26px;padding:0 7px;border:0;border-radius:6px;background:transparent;color:var(--canvas-slate-600);font:600 11px/1 inherit;cursor:pointer}.invoicex-canvas .canvas-color-targets button:hover{background:var(--canvas-white);color:var(--canvas-slate-900)}.invoicex-canvas .canvas-color-targets button.is-active{background:var(--canvas-blue-600);color:var(--canvas-white)}.invoicex-canvas .canvas-color-presets{display:flex;flex-wrap:wrap;gap:6px;max-width:286px;padding:2px 1px}.invoicex-canvas .canvas-color-preset{width:20px;height:20px;border:1px solid;border-radius:999px;cursor:pointer}.invoicex-canvas .canvas-color-wheel-trigger{display:inline-flex;width:21px;height:21px;padding:3px;border-radius:999px;background:conic-gradient(from -30deg,#ff3b30,#fc0,#34c759,#00c7be,#007aff,#af52de,#ff2d55,#ff3b30);box-shadow:0 0 0 1px #0f172a24}.invoicex-canvas .canvas-color-wheel-trigger-dot{display:block;width:100%;height:100%;border:1.5px solid var(--canvas-white);border-radius:999px;box-shadow:inset 0 0 0 1px #0f172a29}.invoicex-canvas .canvas-color-preset:focus-visible,.invoicex-canvas .canvas-color-targets button:focus-visible,.invoicex-canvas .canvas-color-hex-input:focus-visible,.invoicex-canvas .canvas-color-wheel-hue:focus-visible,.invoicex-canvas .canvas-color-wheel-sv:focus-visible{outline:2px solid var(--canvas-blue-600);outline-offset:2px}.invoicex-canvas .canvas-color-wheel{display:grid;grid-template-columns:132px 132px;gap:8px;align-items:center}.invoicex-canvas .canvas-color-wheel-hue,.invoicex-canvas .canvas-color-wheel-sv{position:relative;width:132px;height:132px;border-radius:999px;touch-action:none;cursor:crosshair}.invoicex-canvas .canvas-color-wheel-hue{background:conic-gradient(red,#ff0,#0f0,#0ff,#00f,#f0f,red)}.invoicex-canvas .canvas-color-wheel-core{position:absolute;top:23px;right:23px;bottom:23px;left:23px;border:2px solid var(--canvas-white);border-radius:999px;box-shadow:inset 0 0 0 1px #0f172a38,0 1px 3px #0f172a2e}.invoicex-canvas .canvas-color-wheel-hue-marker,.invoicex-canvas .canvas-color-wheel-sv-marker{position:absolute;width:14px;height:14px;border:2px solid var(--canvas-white);border-radius:999px;box-shadow:0 0 0 1px #0f172ab8,0 1px 3px #0f172a47;transform:translate(-50%,-50%);pointer-events:none}.invoicex-canvas .canvas-color-wheel-sv{border-radius:8px;background-image:linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,transparent)}.invoicex-canvas .canvas-color-wheel-sv-marker{left:0;top:0}.invoicex-canvas .canvas-color-wheel-value{grid-column:1 / -1;display:flex;align-items:center;gap:7px;min-height:26px;color:var(--canvas-slate-500);font:700 11px/1 ui-monospace,monospace}.invoicex-canvas .canvas-color-wheel-preview{width:22px;height:22px;border:1px solid var(--canvas-slate-300);border-radius:6px}.invoicex-canvas .canvas-color-hex{grid-column:1 / -1;display:flex;align-items:center;gap:5px;height:30px;padding:0 8px;border:1px solid var(--canvas-slate-200);border-radius:7px;background:var(--canvas-white);color:var(--canvas-slate-500);font:700 11px/1 ui-monospace,monospace}.invoicex-canvas .canvas-color-hex-input{min-width:0;flex:1;height:26px;border:0;outline:0;background:transparent;color:var(--canvas-slate-800);font:inherit;letter-spacing:.08em}.invoicex-canvas .canvas-color-hex-input:focus-visible{outline-offset:-1px}.invoicex-canvas .bg-slate-100{background-color:var(--canvas-slate-100)}.invoicex-canvas .canvas-selection-action-buttons{min-width:0}.invoicex-canvas .canvas-selection-action-buttons>button{flex:0 0 auto}.invoicex-canvas .canvas-rich-text ul,.invoicex-canvas .canvas-rich-text ol{margin:0;padding-left:0;list-style:none}.invoicex-canvas [data-canvas-text-view] ul,.invoicex-canvas [data-canvas-text-view] ol,.invoicex-canvas [data-canvas-text-view] li{pointer-events:none}.invoicex-canvas [data-canvas-text-view] li a{pointer-events:auto}.invoicex-canvas .canvas-rich-text ul>li:before{content:"• "}.invoicex-canvas .canvas-rich-text ul[data-list-style=dash]>li:before{content:"– "}.invoicex-canvas .canvas-rich-text ol{counter-reset:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li{counter-increment:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li:before{content:counter(canvas-list-item) ". "}@media(max-width:400px){.invoicex-canvas .canvas-selection-actions{flex-direction:column;align-items:stretch;gap:.25rem}.invoicex-canvas .canvas-selection-label{padding-left:.25rem}.invoicex-canvas .canvas-selection-action-buttons{flex-wrap:nowrap;gap:.125rem;overflow-x:auto;scrollbar-width:none}.invoicex-canvas .canvas-selection-action-buttons::-webkit-scrollbar{display:none}}@media(max-width:360px){.invoicex-canvas .canvas-selection-action-buttons>button{width:1.75rem;height:1.75rem;flex-basis:1.75rem}}@media(prefers-reduced-motion:reduce){.invoicex-canvas,.invoicex-canvas *,.invoicex-canvas *:before,.invoicex-canvas *:after{scroll-behavior:auto!important;transition-duration:.01ms!important}}:where(.invoicex-canvas) button{border:0 solid;background-color:transparent;font-family:inherit;cursor:pointer}:where(.invoicex-canvas) .bg-current{background-color:currentColor}', rt = Object.freeze({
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
}), Jo = 12;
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
  const i = ln(t, e, n), a = ln(t, e, r), s = ln(n, r, t), m = ln(n, r, e);
  return Math.abs(i) < 1e-6 && cn(t, n, e) || Math.abs(a) < 1e-6 && cn(t, r, e) || Math.abs(s) < 1e-6 && cn(n, t, r) || Math.abs(m) < 1e-6 && cn(n, e, r) ? !0 : i > 0 != a > 0 && s > 0 != m > 0;
}
function cs(t, e, n) {
  const r = Math.min(t.x, e.x), o = Math.max(t.x, e.x), i = Math.min(t.y, e.y), a = Math.max(t.y, e.y);
  if (o < n.minX || r > n.maxX || a < n.minY || i > n.maxY) return !1;
  if (t.x >= n.minX && t.x <= n.maxX && t.y >= n.minY && t.y <= n.maxY || e.x >= n.minX && e.x <= n.maxX && e.y >= n.minY && e.y <= n.maxY) return !0;
  const s = { x: n.minX, y: n.minY }, m = { x: n.maxX, y: n.minY }, p = { x: n.maxX, y: n.maxY }, u = { x: n.minX, y: n.maxY };
  return un(t, e, s, m) || un(t, e, m, p) || un(t, e, p, u) || un(t, e, u, s);
}
function ls(t, e) {
  for (let n = 1; n < t.length; n++)
    for (const r of e)
      if (cs(t[n - 1], t[n], r)) return !0;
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
  const o = /* @__PURE__ */ new Set([t, e]), i = Math.min(t, e), a = Math.max(t, e), s = Jo * 1.2;
  for (const m of n) {
    const p = (r === "x" ? m.minX : m.minY) - s, u = (r === "x" ? m.maxX : m.maxY) + s, y = (h) => h >= i - s * 4 && h <= a + s * 4;
    y(p) && o.add(p), y(u) && o.add(u);
  }
  return [...o].sort((m, p) => Math.abs(m - t) - Math.abs(p - t));
}
function Qo(t) {
  const e = [];
  for (const n of t) {
    const r = e[e.length - 1];
    (!r || r.x !== n.x || r.y !== n.y) && e.push(n);
  }
  return e;
}
function ti(t) {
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
function us(t, e, n) {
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
  return ti(r);
}
function ds(t, e, n) {
  const r = t[e], o = t[e + 1];
  if (!r || !o || !Number.isFinite(n) || r.x !== o.x && r.y !== o.y) return [...t];
  const i = r.x === o.x ? [r, { x: n, y: r.y }, { x: n, y: o.y }, o] : [r, { x: r.x, y: n }, { x: o.x, y: n }, o];
  return ti([
    ...t.slice(0, e),
    ...i,
    ...t.slice(e + 2)
  ]);
}
function Jn(t, e) {
  const n = [], r = [];
  for (const i of t) {
    const a = Qo(i);
    a.length < 2 || (ls(a, e) ? r.push(a) : n.push(a));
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
  const o = Math.min(t, e), i = Math.max(t, e), a = Math.max(48, Math.abs(e - t) * 0.35, Jo * 4);
  if (r === "x") {
    if (n === "e") return i + a;
    if (n === "w") return o - a;
  } else {
    if (n === "s") return i + a;
    if (n === "n") return o - a;
  }
  return t <= e ? o - a : i + a;
}
function hs(t, e, n, r, o) {
  const i = (t.x + e.x) / 2, a = (t.y + e.y) / 2;
  if (n === "u") {
    if (r) {
      const m = Ye(t.x, e.x, t.side, "x");
      return [t, { x: m, y: t.y }, { x: m, y: e.y }, e];
    }
    const s = Ye(t.y, e.y, t.side, "y");
    return [t, { x: t.x, y: s }, { x: e.x, y: s }, e];
  }
  if (n === "zigzag") {
    if (r) {
      const p = Ye(t.x, e.x, t.side, "x"), u = Ye(t.y, e.y, t.side, "y");
      return o ? [t, { x: p, y: t.y }, { x: p, y: u }, { x: i, y: u }, { x: i, y: e.y }, e] : [t, { x: p, y: t.y }, { x: p, y: u }, { x: e.x, y: u }, e];
    }
    const s = Ye(t.y, e.y, t.side, "y"), m = Ye(t.x, e.x, t.side, "x");
    return o ? [t, { x: t.x, y: s }, { x: m, y: s }, { x: m, y: e.y }, e] : [t, { x: t.x, y: s }, { x: m, y: s }, { x: m, y: a }, { x: e.x, y: a }, e];
  }
  return [];
}
function ei(t, e, n = [], r = "elbow", o = []) {
  if (o.length > 0) return us(t, e, o);
  const i = t.side ?? (Math.abs(e.x - t.x) >= Math.abs(e.y - t.y) ? "e" : "s"), a = e.side ?? (i === "e" || i === "w" ? "w" : "n"), s = i === "e" || i === "w", m = a === "e" || a === "w", p = Gr(t.x, e.x, n, "x"), u = Gr(t.y, e.y, n, "y"), y = [];
  if (s && m) {
    const w = (t.x + e.x) / 2;
    t.y !== e.y && y.push([t, { x: w, y: t.y }, { x: w, y: e.y }, e]);
    for (const d of p) y.push([t, { x: d, y: t.y }, { x: d, y: e.y }, e]);
    for (const d of u) y.push([t, { x: t.x, y: d }, { x: e.x, y: d }, e]);
  } else if (!s && !m) {
    const w = (t.y + e.y) / 2;
    t.x !== e.x && y.push([t, { x: t.x, y: w }, { x: e.x, y: w }, e]);
    for (const d of u) y.push([t, { x: t.x, y: d }, { x: e.x, y: d }, e]);
    for (const d of p) y.push([t, { x: d, y: t.y }, { x: d, y: e.y }, e]);
  } else if (s) {
    y.push([t, { x: e.x, y: t.y }, e]);
    for (const w of u)
      y.push([t, { x: t.x, y: w }, { x: e.x, y: w }, e]), y.push([t, { x: t.x, y: w }, e]);
    for (const w of p) y.push([t, { x: w, y: t.y }, { x: w, y: e.y }, e]);
  } else {
    y.push([t, { x: t.x, y: e.y }, e]);
    for (const w of u)
      y.push([t, { x: t.x, y: w }, e]), y.push([t, { x: t.x, y: w }, { x: e.x, y: w }, e]);
    for (const w of p) y.push([t, { x: w, y: t.y }, { x: w, y: e.y }, e]);
  }
  const h = Jn(y, n);
  if (r === "elbow") return h;
  if (r === "reverse") {
    const w = Vr(h), d = Jn(y.filter((c) => Vr(c) !== w), n);
    return d.length > 1 ? d : h;
  }
  const v = hs(t, e, r, s, m), x = Jn([v], n);
  return x.length > 1 ? x : h;
}
function ni(t) {
  return t.length < 2 ? 0 : qe(t[t.length - 2], t[t.length - 1]);
}
const { PI: fs } = Math, Ze = fs + 1e-4, qr = 0.5, Zr = [1, 1];
function Jr(t, e, n, r = (o) => o) {
  return t * r(0.5 - e * (0.5 - n));
}
const { min: Qn } = Math;
function ri(t, e, n) {
  let r = Qn(1, e / n);
  return Qn(1, t + (Qn(1, 1 - r) - t) * (r * 0.275));
}
function xs(t) {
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
function xr(t, e, n) {
  return t[0] = e[0] - n[0], t[1] = e[1] - n[1], t;
}
function xe(t, e) {
  return [t[0] * e, t[1] * e];
}
function tr(t, e, n) {
  return t[0] = e[0] * n, t[1] = e[1] * n, t;
}
function ms(t, e) {
  return [t[0] / e, t[1] / e];
}
function oi(t) {
  return [t[1], -t[0]];
}
function er(t, e) {
  let n = e[0];
  return t[0] = e[1], t[1] = -n, t;
}
function to(t, e) {
  return t[0] * e[0] + t[1] * e[1];
}
function ps(t, e) {
  return t[0] === e[0] && t[1] === e[1];
}
function gs(t) {
  return Math.hypot(t[0], t[1]);
}
function eo(t, e) {
  let n = t[0] - e[0], r = t[1] - e[1];
  return n * n + r * r;
}
function ii(t) {
  return ms(t, gs(t));
}
function vs(t, e) {
  return Math.hypot(t[1] - e[1], t[0] - e[0]);
}
function $r(t, e, n) {
  let r = Math.sin(n), o = Math.cos(n), i = t[0] - e[0], a = t[1] - e[1], s = i * o - a * r, m = i * r + a * o;
  return [s + e[0], m + e[1]];
}
function no(t, e, n, r) {
  let o = Math.sin(r), i = Math.cos(r), a = e[0] - n[0], s = e[1] - n[1], m = a * i - s * o, p = a * o + s * i;
  return t[0] = m + n[0], t[1] = p + n[1], t;
}
function ro(t, e, n) {
  return re(t, xe(ge(e, t), n));
}
function ys(t, e, n, r) {
  let o = n[0] - e[0], i = n[1] - e[1];
  return t[0] = e[0] + o * r, t[1] = e[1] + i * r, t;
}
function ai(t, e, n) {
  return re(t, xe(e, n));
}
const Pt = [0, 0], he = [0, 0], fe = [0, 0];
function bs(t, e) {
  let n = ai(t, ii(oi(ge(t, re(t, [1, 1])))), -e), r = [], o = 1 / 13;
  for (let i = o; i <= 1; i += o) r.push($r(n, t, Ze * 2 * i));
  return r;
}
function ws(t, e, n) {
  let r = [], o = 1 / n;
  for (let i = o; i <= 1; i += o) r.push($r(e, t, Ze * i));
  return r;
}
function ks(t, e, n) {
  let r = ge(e, n), o = xe(r, 0.5), i = xe(r, 0.51);
  return [ge(t, o), ge(t, i), re(t, i), re(t, o)];
}
function Ms(t, e, n, r) {
  let o = [], i = ai(t, e, n), a = 1 / r;
  for (let s = a; s < 1; s += a) o.push($r(i, t, Ze * 3 * s));
  return o;
}
function Ss(t, e, n) {
  return [re(t, xe(e, n)), re(t, xe(e, n * 0.99)), ge(t, xe(e, n * 0.99)), ge(t, xe(e, n))];
}
function oo(t, e, n) {
  return t === !1 || t === void 0 ? 0 : t === !0 ? Math.max(e, n) : t;
}
function $s(t, e, n) {
  return t.slice(0, 10).reduce((r, o) => {
    let i = o.pressure;
    return e && (i = ri(r, o.distance, n)), (r + i) / 2;
  }, t[0].pressure);
}
function Is(t, e = {}) {
  let { size: n = 16, smoothing: r = 0.5, thinning: o = 0.5, simulatePressure: i = !0, easing: a = (W) => W, start: s = {}, end: m = {}, last: p = !1 } = e, { cap: u = !0, easing: y = (W) => W * (2 - W) } = s, { cap: h = !0, easing: v = (W) => --W * W * W + 1 } = m;
  if (t.length === 0 || n <= 0) return [];
  let x = t[t.length - 1].runningLength, w = oo(s.taper, n, x), d = oo(m.taper, n, x), c = (n * r) ** 2, l = [], g = [], f = $s(t, i, n), b = Jr(n, o, t[t.length - 1].pressure, a), k, I = t[0].vector, S = t[0].point, M = S, z = S, N = M, Y = !1;
  for (let W = 0; W < t.length; W++) {
    let { pressure: Z } = t[W], { point: O, vector: A, distance: H, runningLength: R } = t[W], q = W === t.length - 1;
    if (!q && x - R < 3) continue;
    o ? (i && (Z = ri(f, H, n)), b = Jr(n, o, Z, a)) : b = n / 2, k === void 0 && (k = b);
    let K = R < w ? y(R / w) : 1, Q = x - R < d ? v((x - R) / d) : 1;
    b = Math.max(0.01, b * Math.min(K, Q));
    let it = (q ? t[W] : t[W + 1]).vector, ct = q ? 1 : to(A, it), tt = to(A, I) < 0 && !Y, ft = ct !== null && ct < 0;
    if (tt || ft) {
      er(Pt, I), tr(Pt, Pt, b);
      for (let E = 0; E <= 1; E += 0.07692307692307693) xr(he, O, Pt), no(he, he, O, Ze * E), z = [he[0], he[1]], l.push(z), Qr(fe, O, Pt), no(fe, fe, O, Ze * -E), N = [fe[0], fe[1]], g.push(N);
      S = z, M = N, ft && (Y = !0);
      continue;
    }
    if (Y = !1, q) {
      er(Pt, A), tr(Pt, Pt, b), l.push(ge(O, Pt)), g.push(re(O, Pt));
      continue;
    }
    ys(Pt, it, A, ct), er(Pt, Pt), tr(Pt, Pt, b), xr(he, O, Pt), z = [he[0], he[1]], (W <= 1 || eo(S, z) > c) && (l.push(z), S = z), Qr(fe, O, Pt), N = [fe[0], fe[1]], (W <= 1 || eo(M, N) > c) && (g.push(N), M = N), f = Z, I = A;
  }
  let C = [t[0].point[0], t[0].point[1]], T = t.length > 1 ? [t[t.length - 1].point[0], t[t.length - 1].point[1]] : re(t[0].point, [1, 1]), D = [], F = [];
  if (t.length === 1) {
    if (!(w || d) || p) return bs(C, k || b);
  } else {
    w || d && t.length === 1 || (u ? D.push(...ws(C, g[0], 13)) : D.push(...ks(C, l[0], g[0])));
    let W = oi(xs(t[t.length - 1].vector));
    d || w && t.length === 1 ? F.push(T) : h ? F.push(...Ms(T, W, b, 29)) : F.push(...Ss(T, W, b));
  }
  return l.concat(F, g.reverse(), D);
}
const io = [0, 0];
function ao(t) {
  return t != null && t >= 0;
}
function Cs(t, e = {}) {
  var h;
  let { streamline: n = 0.5, size: r = 16, last: o = !1 } = e;
  if (t.length === 0) return [];
  let i = 0.15 + (1 - n) * 0.85, a = Array.isArray(t[0]) ? t : t.map(({ x: v, y: x, pressure: w = qr }) => [v, x, w]);
  if (a.length === 2) {
    let v = a[1];
    a = a.slice(0, -1);
    for (let x = 1; x < 5; x++) a.push(ro(a[0], v, x / 4));
  }
  a.length === 1 && (a = [...a, [...re(a[0], Zr), ...a[0].slice(2)]]);
  let s = [{ point: [a[0][0], a[0][1]], pressure: ao(a[0][2]) ? a[0][2] : 0.25, vector: [...Zr], distance: 0, runningLength: 0 }], m = !1, p = 0, u = s[0], y = a.length - 1;
  for (let v = 1; v < a.length; v++) {
    let x = o && v === y ? [a[v][0], a[v][1]] : ro(u.point, a[v], i);
    if (ps(u.point, x)) continue;
    let w = vs(x, u.point);
    if (p += w, v < y && !m) {
      if (p < r) continue;
      m = !0;
    }
    xr(io, u.point, x), u = { point: x, pressure: ao(a[v][2]) ? a[v][2] : qr, vector: ii(io), distance: w, runningLength: p }, s.push(u);
  }
  return s[0].vector = ((h = s[1]) == null ? void 0 : h.vector) || [0, 0], s;
}
function Xs(t, e = {}) {
  return Is(Cs(t, e), e);
}
var si = Xs;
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
function ci(t) {
  return tn(t);
}
function me(t) {
  if (t.textColor)
    try {
      return Mr(t.textColor);
    } catch {
      return t.color ? yt[t.color].text : "#0f172a";
    }
  return t.color ? yt[t.color].text : "#0f172a";
}
function li(t, e, n) {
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
        const p = Math.PI / 5 * m - Math.PI / 2, u = m % 2 === 0 ? i : a;
        s.push(`${r + u * Math.cos(p)},${o + u * Math.sin(p)}`);
      }
      return s.join(" ");
    }
    default:
      return "";
  }
}
function zs(t) {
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
function Ys(t, e) {
  return e === "highlighter" ? { size: t * 2.5, thinning: 0, smoothing: 0.5, streamline: 0.5, last: !0 } : { size: t, thinning: 0.5, smoothing: 0.62, streamline: 0.62, last: !0 };
}
function pn(t, e) {
  return e === "highlighter" ? t * 1.25 : t / 2;
}
function ui(t, e, n) {
  return t.length < 2 ? [] : si(t, Ys(e, n));
}
function so(t, e, n) {
  if (t.length === 0) return "";
  if (t.length === 1) {
    const [m, p] = t[0], u = pn(e, n);
    return `M ${m - u} ${p} A ${u} ${u} 0 1 0 ${m + u} ${p} A ${u} ${u} 0 1 0 ${m - u} ${p} Z`;
  }
  const r = ui(t, e, n);
  if (r.length === 0) return "";
  if (r.length < 4)
    return r.reduce(
      (m, [p, u], y) => m + (y === 0 ? `M ${p} ${u}` : ` L ${p} ${u}`),
      ""
    ) + " Z";
  const o = r[0], i = r[1], a = r[2];
  let s = `M ${o[0]} ${o[1]} Q ${i[0]} ${i[1]} ${(i[0] + a[0]) / 2} ${(i[1] + a[1]) / 2} T `;
  for (let m = 2; m < r.length - 1; m += 1) {
    const p = r[m], u = r[m + 1];
    s += `${(p[0] + u[0]) / 2} ${(p[1] + u[1]) / 2} `;
  }
  return `${s}Z`;
}
function Ns(t) {
  if (t.length === 0) return "";
  const [e] = t;
  if (t.length <= 2)
    return t.map(([o, i], a) => `${a === 0 ? "M" : "L"} ${o} ${i}`).join(" ");
  let n = `M ${e[0]} ${e[1]}`;
  for (let o = 1; o < t.length - 1; o += 1) {
    const [i, a] = t[o], [s, m] = t[o + 1];
    n += ` Q ${i} ${a} ${co(i, s)} ${co(a, m)}`;
  }
  const r = t[t.length - 1];
  return `${n} L ${r[0]} ${r[1]}`;
}
function Ps(t) {
  return { size: t, thinning: 0.6, smoothing: 0.35, streamline: 0.18, simulatePressure: !1, last: !0 };
}
function di(t) {
  return t.type === "draw" && t.inkStyle === "raw" && (t.drawMode ?? "pen") === "pen" && Array.isArray(t.pressures) && Array.isArray(t.points) && t.pressures.length === t.points.length && t.points.length >= 2;
}
function hi(t, e, n) {
  return si(t.map(([r, o], i) => [r, o, e[i]]), Ps(n));
}
function Es(t) {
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
function Ts(t, e, n) {
  return Es(hi(t, e, n));
}
function co(t, e) {
  return Math.round((t + e) / 2 * 1e3) / 1e3;
}
const lo = /* @__PURE__ */ new WeakMap();
function mr(t, e = 1) {
  if (t.type !== "draw") return { d: "", filled: !1, width: 0, opacity: 1 };
  const n = t.points ?? [], r = t.strokeWidth ?? 3, o = t.drawMode ?? "pen", i = o === "highlighter" ? 0.35 : 1;
  if (t.inkStyle === void 0 && n.length === 1)
    return { d: zs(n), filled: !1, width: r / e, opacity: i };
  const a = t.inkStyle === "raw", s = n.length > 0 && (n.length === 1 || a && n.every(([p, u]) => p === n[0][0] && u === n[0][1]));
  return !s && di(t) ? { d: Ts(n, t.pressures, r), filled: !0, width: r, opacity: i } : {
    d: s ? so([n[0]], r, o) : a ? Ns(n) : so(n, r, o),
    filled: s || !a,
    width: o === "highlighter" ? r * 2.5 : r,
    opacity: i
  };
}
function fi(t, e = 1) {
  var o;
  if (t.type !== "draw" || t.inkStyle === void 0 && ((o = t.points) == null ? void 0 : o.length) === 1) return mr(t, e);
  const n = lo.get(t);
  if (n) return n;
  const r = mr(t);
  return lo.set(t, r), r;
}
function Jt(t) {
  return t.replace(/[&<>\"]/g, (e) => e === "&" ? "&amp;" : e === "<" ? "&lt;" : e === ">" ? "&gt;" : "&quot;");
}
function xi(t) {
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
      const m = { bold: i.bold || s.tagName === "B" || s.tagName === "STRONG", italic: i.italic || s.tagName === "I" || s.tagName === "EM", underline: i.underline || s.tagName === "U" }, p = s.tagName === "DIV" || s.tagName === "P" || s.tagName === "LI";
      p && n[n.length - 1].length > 0 && n.push([]), r(s, m), p && n.push([]);
    });
  };
  return r(e.content, { bold: !1, italic: !1, underline: !1 }), n.filter((o) => o.length > 0);
}
const uo = /* @__PURE__ */ new WeakMap();
function Xn(t) {
  const e = uo.get(t);
  if (e !== void 0) return e;
  const n = t.html ? In(t.html) : t.text ? Jt(t.text).replace(/\n/g, "<br>") : "";
  return uo.set(t, n), n;
}
function pr(t) {
  if (t)
    try {
      return ba(t);
    } catch {
      return;
    }
}
function Je(t) {
  try {
    return Ao(t);
  } catch {
    return null;
  }
}
function Oe(t) {
  return t.html ? xi(t.html).map((e) => e.map((n) => n.text).join("")).join(`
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
function Ls(t, e) {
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
function bt(t) {
  const e = t.rotation ?? 0, n = Kt(t);
  if (!e) return n;
  const r = Gt(t), o = Math.cos(e), i = Math.sin(e), a = [
    [n.minX, n.minY],
    [n.maxX, n.minY],
    [n.maxX, n.maxY],
    [n.minX, n.maxY]
  ].map(([p, u]) => {
    const y = p - r.x, h = u - r.y;
    return [r.x + y * o - h * i, r.y + y * i + h * o];
  }), s = a.map((p) => p[0]), m = a.map((p) => p[1]);
  return { minX: Math.min(...s), minY: Math.min(...m), maxX: Math.max(...s), maxY: Math.max(...m) };
}
function bn(t, e, n) {
  const r = t.rotation ?? 0;
  if (!r) return { x: e, y: n };
  const o = Gt(t), i = Math.cos(-r), a = Math.sin(-r), s = e - o.x, m = n - o.y;
  return { x: o.x + s * i - m * a, y: o.y + s * a + m * i };
}
function te(t, e, n, r, o, i) {
  const a = o - n, s = i - r, m = a * a + s * s, p = m === 0 ? 0 : Math.max(0, Math.min(1, ((t - n) * a + (e - r) * s) / m));
  return Math.hypot(t - (n + p * a), e - (r + p * s));
}
function Le(t, e, n, r, o, i) {
  const a = 8 / r;
  if (t.type === "arrow") {
    const p = (t.strokeWidth ?? 2.5) / r / 2 + a, u = qt(t, o ?? /* @__PURE__ */ new Map(), i);
    if (u.routing === "orthogonal" && u.pathPoints && u.pathPoints.length > 1) {
      for (let h = 1; h < u.pathPoints.length; h++) {
        const v = u.pathPoints[h - 1], x = u.pathPoints[h];
        if (te(e, n, v.x, v.y, x.x, x.y) <= p) return !0;
      }
      return !1;
    }
    if (u.bend === 0) return te(e, n, u.start.x, u.start.y, u.end.x, u.end.y) <= p;
    let y = u.start;
    for (let h = 1; h <= 16; h++) {
      const v = Fe(h / 16, u.start, u.control, u.end);
      if (te(e, n, y.x, y.y, v.x, v.y) <= p) return !0;
      y = v;
    }
    return !1;
  }
  if (t.type === "draw" && t.points) {
    const y = ((t.drawMode ?? "pen") === "highlighter" ? (t.strokeWidth ?? 3) * 2.5 : t.strokeWidth ?? 3) / r / 2 + a;
    if (t.points.length === 1) {
      const [h, v] = t.points[0];
      return Math.hypot(e - h, n - v) <= y;
    }
    for (let h = 1; h < t.points.length; h++) {
      const [v, x] = t.points[h - 1], [w, d] = t.points[h];
      if (te(e, n, v, x, w, d) <= y) return !0;
    }
    return !1;
  }
  const s = bn(t, e, n), m = Kt(t);
  if (t.type === "frame") {
    const p = s.x >= m.minX - a && s.x <= m.maxX + a && s.y >= m.minY - a && s.y <= m.maxY + a && (s.x <= m.minX + a || s.x >= m.maxX - a || s.y <= m.minY + a || s.y >= m.maxY - a), u = s.x >= m.minX - a && s.x <= m.maxX + a && s.y >= m.minY - 28 / r && s.y <= m.minY;
    return p || u;
  }
  return s.x >= m.minX - a && s.x <= m.maxX + a && s.y >= m.minY - a && s.y <= m.maxY + a;
}
function Se(t, e, n) {
  const r = Kt(t), o = (r.minX + r.maxX) / 2, i = (r.minY + r.maxY) / 2, a = e - o, s = n - i;
  if (a === 0 && s === 0) return { x: o, y: i, side: "e" };
  const m = (r.maxX - r.minX) / 2, p = (r.maxY - r.minY) / 2, u = m === 0 ? 1 / 0 : Math.abs(m / a), y = p === 0 ? 1 / 0 : Math.abs(p / s);
  return u <= y ? { x: o + a * u, y: i + s * u, side: a >= 0 ? "e" : "w" } : { x: o + a * y, y: i + s * y, side: s >= 0 ? "s" : "n" };
}
function ho(t, e) {
  const n = Kt(t), r = (n.minX + n.maxX) / 2, o = (n.minY + n.maxY) / 2;
  return e === "w" ? { x: n.minX, y: o, side: e } : e === "n" ? { x: r, y: n.minY, side: e } : e === "s" ? { x: r, y: n.maxY, side: e } : { x: n.maxX, y: o, side: "e" };
}
function mi(t, e, n, r) {
  const o = /* @__PURE__ */ new Set([e.id, n, r]);
  return t.filter((i) => !o.has(i.id)).map((i) => {
    const a = bt(i);
    return { minX: a.minX - dn, minY: a.minY - dn, maxX: a.maxX + dn, maxY: a.maxY + dn };
  }).filter((i) => i.maxX > i.minX && i.maxY > i.minY);
}
function qt(t, e, n = []) {
  const r = t.fromId ? e.get(t.fromId) : void 0, o = t.toId ? e.get(t.toId) : void 0;
  let i = { x: t.x, y: t.y }, a = { x: t.x + t.w, y: t.y + t.h };
  if (r && o) {
    const x = Gt(r), w = Gt(o);
    i = Se(r, w.x, w.y), a = Se(o, x.x, x.y);
  } else r ? i = Se(r, a.x, a.y) : o && (a = Se(o, i.x, i.y));
  const s = (i.x + a.x) / 2, m = (i.y + a.y) / 2, p = t.bend ?? 0;
  let u = { x: s, y: m };
  if (p !== 0) {
    const x = a.x - i.x, w = a.y - i.y, d = Math.hypot(x, w) || 1;
    u = { x: s + -w / d * p, y: m + x / d * p };
  }
  const y = !!(r || o), h = t.routing ?? (y ? "orthogonal" : p !== 0 ? "curved" : "straight");
  if (h !== "orthogonal") return { start: i, end: a, control: u, bend: p, routing: h };
  r && (i = ho(r, i.side)), o && (a = ho(o, a.side));
  const v = mi(n, t, r == null ? void 0 : r.id, o == null ? void 0 : o.id);
  return {
    start: i,
    end: a,
    control: u,
    bend: p,
    routing: h,
    pathPoints: Qo(ei(i, a, v, t.orthogonalVariant, t.orthogonalWaypoints))
  };
}
function Fe(t, e, n, r) {
  const o = 1 - t;
  return { x: o * o * e.x + 2 * o * t * n.x + t * t * r.x, y: o * o * e.y + 2 * o * t * n.y + t * t * r.y };
}
function zn(t, e) {
  if (!t || !e) return null;
  const n = Math.max(t.start, e.start), r = Math.min(t.end, e.end);
  return n <= r ? { start: n, end: r } : null;
}
function wn(t, e, n, r) {
  if (Math.abs(e) < 1e-12) return t >= n && t <= r ? { start: 0, end: 1 } : null;
  const o = (n - t) / e, i = (r - t) / e;
  return zn(
    { start: Math.min(o, i), end: Math.max(o, i) },
    { start: 0, end: 1 }
  );
}
function nr(t, e, n, r) {
  const o = e[0] - t[0], i = e[1] - t[1], a = t[0] - n.x, s = t[1] - n.y, m = o * o + i * i;
  if (m < 1e-12)
    return a * a + s * s <= r * r ? { start: 0, end: 1 } : null;
  const p = 2 * (a * o + s * i), u = a * a + s * s - r * r, y = p * p - 4 * m * u;
  if (y < 0) return null;
  const h = Math.sqrt(y);
  return zn(
    { start: (-p - h) / (2 * m), end: (-p + h) / (2 * m) },
    { start: 0, end: 1 }
  );
}
function Ds(t, e, n, r, o) {
  const i = r.x - n.x, a = r.y - n.y, s = Math.hypot(i, a);
  if (s < 1e-12) return nr(t, e, n, o);
  const m = i / s, p = a / s, u = e[0] - t[0], y = e[1] - t[1], h = t[0] - n.x, v = t[1] - n.y, x = h * m + v * p, w = u * m + y * p, d = h * -p + v * m, c = u * -p + y * m, g = [
    zn(
      wn(x, w, 0, s),
      wn(d, c, -o, o)
    ),
    nr(t, e, n, o),
    nr(t, e, r, o)
  ].filter((f) => f !== null);
  return g.length === 0 ? null : {
    start: Math.min(...g.map((f) => f.start)),
    end: Math.max(...g.map((f) => f.end))
  };
}
function fo(t, e, n) {
  return [t[0] + (e[0] - t[0]) * n, t[1] + (e[1] - t[1]) * n];
}
function Fs(t, e) {
  const n = t[t.length - 1];
  (!n || Math.hypot(e[0] - n[0], e[1] - n[1]) > 1e-9) && t.push([e[0], e[1]]);
}
function Os(t, e, n, r) {
  let o = n[0][0], i = n[0][1], a = o, s = i;
  for (const [p, u] of n)
    o = Math.min(o, p), i = Math.min(i, u), a = Math.max(a, p), s = Math.max(s, u);
  const m = { ...t, id: e, points: n, x: o, y: i, w: a - o, h: s - i };
  return r && r.length === n.length ? m.pressures = r : delete m.pressures, m;
}
function Ws(t, e) {
  const n = t.slice(0, 480);
  let r = 1, o = `${n}-e${r}`;
  for (; e.has(o); ) o = `${n}-e${++r}`;
  return e.add(o), o;
}
function Ue(t, e, n) {
  return (e.x - t.x) * (n.y - t.y) - (e.y - t.y) * (n.x - t.x);
}
function hn(t, e, n) {
  return Math.abs(Ue(e, n, t)) <= 1e-9 && t.x >= Math.min(e.x, n.x) - 1e-9 && t.x <= Math.max(e.x, n.x) + 1e-9 && t.y >= Math.min(e.y, n.y) - 1e-9 && t.y <= Math.max(e.y, n.y) + 1e-9;
}
function _s(t, e, n, r) {
  const o = Ue(t, e, n), i = Ue(t, e, r), a = Ue(n, r, t), s = Ue(n, r, e);
  return (o > 0 && i < 0 || o < 0 && i > 0) && (a > 0 && s < 0 || a < 0 && s > 0) ? !0 : Math.abs(o) <= 1e-9 && hn(n, t, e) || Math.abs(i) <= 1e-9 && hn(r, t, e) || Math.abs(a) <= 1e-9 && hn(t, n, r) || Math.abs(s) <= 1e-9 && hn(e, n, r);
}
function xo(t, e, n, r) {
  return _s(t, e, n, r) ? 0 : Math.min(
    te(t.x, t.y, n.x, n.y, r.x, r.y),
    te(e.x, e.y, n.x, n.y, r.x, r.y),
    te(n.x, n.y, t.x, t.y, e.x, e.y),
    te(r.x, r.y, t.x, t.y, e.x, e.y)
  );
}
function gr(t, e, n, r) {
  const o = wn(t.x, e.x - t.x, n.minX - r, n.maxX + r), i = wn(t.y, e.y - t.y, n.minY - r, n.maxY + r);
  return zn(o, i) !== null;
}
function As(t, e, n, r, o, i, a) {
  const s = 8 / o;
  if (t.type === "arrow") {
    const x = r + (t.strokeWidth ?? 2.5) / o / 2 + s, w = qt(t, i, a), d = [];
    if (w.routing === "orthogonal" && w.pathPoints && w.pathPoints.length > 1)
      for (let c = 1; c < w.pathPoints.length; c++)
        d.push([w.pathPoints[c - 1], w.pathPoints[c]]);
    else if (w.bend === 0)
      d.push([w.start, w.end]);
    else {
      let c = w.start;
      for (let l = 1; l <= 16; l++) {
        const g = Fe(l / 16, w.start, w.control, w.end);
        d.push([c, g]), c = g;
      }
    }
    return d.some(([c, l]) => xo(e, n, c, l) <= x);
  }
  const m = bn(t, e.x, e.y), p = bn(t, n.x, n.y), u = Kt(t);
  if (t.type !== "frame") return gr(m, p, u, r + s);
  const y = r + s, h = [
    { x: u.minX, y: u.minY },
    { x: u.maxX, y: u.minY },
    { x: u.maxX, y: u.maxY },
    { x: u.minX, y: u.maxY }
  ];
  for (let x = 0; x < h.length; x++)
    if (xo(m, p, h[x], h[(x + 1) % h.length]) <= y) return !0;
  const v = { minX: u.minX, minY: u.minY - 28 / o, maxX: u.maxX, maxY: u.minY };
  return gr(m, p, v, r);
}
function Ir(t, e, n, r, o, i = {}) {
  const a = [], s = Math.max(o, 0.1), m = r / s, p = new Set(t.map((y) => y.id)), u = new Map(t.map((y) => [y.id, y]));
  for (const y of t) {
    if (y.locked) {
      a.push(y);
      continue;
    }
    if (y.type !== "draw" || !y.points) {
      if (!i.inkOnly && As(y, e, n, m, s, u, t)) continue;
      a.push(y);
      continue;
    }
    const v = (y.drawMode ?? "pen") === "highlighter" ? (y.strokeWidth ?? 3) * 2.5 : y.strokeWidth ?? 3, x = m + v / 2, w = Kt(y);
    if (!gr(e, n, w, x)) {
      a.push(y);
      continue;
    }
    if (y.points.length === 0) {
      a.push(y);
      continue;
    }
    if (y.points.length === 1) {
      const [I, S] = y.points[0];
      te(I, S, e.x, e.y, n.x, n.y) > x && a.push(y);
      continue;
    }
    const d = y.pressures && y.pressures.length === y.points.length ? y.pressures : null, c = [];
    let l = { points: [], pressures: [] }, g = !1;
    const f = (I, S) => {
      const M = l.points.length;
      Fs(l.points, I), l.points.length > M && l.pressures.push(S);
    }, b = (I, S) => d ? d[I - 1] + (d[I] - d[I - 1]) * S : 0, k = () => {
      l.points.length > 1 && c.push(l), l = { points: [], pressures: [] };
    };
    for (let I = 1; I < y.points.length; I++) {
      const S = y.points[I - 1], M = y.points[I], z = Ds(S, M, e, n, x);
      if (!z) {
        l.points.length === 0 && f(S, b(I, 0)), f(M, b(I, 1));
        continue;
      }
      if (g = !0, i.wholeStroke) break;
      z.start > 1e-9 && (l.points.length === 0 && f(S, b(I, 0)), f(fo(S, M, z.start), b(I, z.start))), k(), z.end < 1 - 1e-9 && (f(fo(S, M, z.end), b(I, z.end)), f(M, b(I, 1)));
    }
    if (!g) {
      a.push(y);
      continue;
    }
    i.wholeStroke || (k(), c.forEach((I, S) => {
      const M = S === 0 ? y.id : Ws(y.id, p);
      a.push(Os(y, M, I.points, d ? I.pressures : void 0));
    }));
  }
  return a;
}
function Hs(t, e, n, r, o, i = {}) {
  return Ir(t, { x: e, y: n }, { x: e, y: n }, r, o, i);
}
function Bs(t, e, n) {
  const r = 6 / n;
  let o = null, i = null;
  const a = [], s = [t.minX, (t.minX + t.maxX) / 2, t.maxX], m = [t.minY, (t.minY + t.maxY) / 2, t.maxY];
  for (const p of e) {
    const u = bt(p), y = [u.minX, (u.minX + u.maxX) / 2, u.maxX], h = [u.minY, (u.minY + u.maxY) / 2, u.maxY];
    for (const v of s) for (const x of y) {
      const w = x - v;
      Math.abs(w) <= r && (!o || Math.abs(w) < Math.abs(o.delta)) && (o = { delta: w, at: x });
    }
    for (const v of m) for (const x of h) {
      const w = x - v;
      Math.abs(w) <= r && (!i || Math.abs(w) < Math.abs(i.delta)) && (i = { delta: w, at: x });
    }
  }
  return o && a.push({ x1: o.at, y1: t.minY - 1e3, x2: o.at, y2: t.maxY + 1e3 }), i && a.push({ x1: t.minX - 1e3, y1: i.at, x2: t.maxX + 1e3, y2: i.at }), { dx: (o == null ? void 0 : o.delta) ?? 0, dy: (i == null ? void 0 : i.delta) ?? 0, guides: a };
}
const Ks = 14, js = (t) => t.type === "draw" || t.type === "arrow";
function Us(t) {
  const e = [];
  let n = null;
  return t.forEach((r, o) => {
    if (!js(r)) {
      n = null;
      return;
    }
    n || (n = { zIndex: o + 1, shapes: [] }, e.push(n)), n.shapes.push(r);
  }), e;
}
function Rs({
  visiblePaintOrder: t,
  selected: e,
  shapeById: n,
  allShapes: r,
  camera: o,
  interaction: i,
  eraserPos: a,
  eraserRadius: s = Ks,
  guides: m,
  marquee: p,
  lasso: u,
  strokeColorOf: y
}) {
  const h = `scale(${o.z}) translate(${-o.x}, ${-o.y})`, v = (x) => {
    if (x.type === "draw" && x.points) {
      const T = x.drawMode ?? "pen", D = x.strokeWidth ?? 3, F = y(x), W = fi(x, o.z), Z = e.has(x.id) && /* @__PURE__ */ X(
        "path",
        {
          "data-canvas-selection-halo": x.id,
          d: W.d,
          fill: "none",
          stroke: rt.blue,
          strokeOpacity: 0.35,
          strokeWidth: (W.filled ? 0 : W.width) + 6 / o.z,
          strokeLinecap: "round",
          strokeLinejoin: "round"
        },
        `${x.id}-halo`
      );
      return /* @__PURE__ */ U(dt.Fragment, { children: [
        Z,
        /* @__PURE__ */ X(
          "path",
          {
            "data-canvas-vector-shape-id": x.id,
            "data-canvas-vector-shape-type": "draw",
            "data-canvas-draw-mode": T,
            "data-canvas-stroke-width": D,
            "data-canvas-ink-style": x.inkStyle ?? "smoothed",
            d: W.d,
            fill: W.filled ? F : "none",
            stroke: W.filled ? "none" : F,
            strokeWidth: W.width,
            strokeOpacity: T === "highlighter" ? 0.35 : void 0,
            fillOpacity: T === "highlighter" ? 0.35 : void 0,
            strokeLinecap: "round",
            strokeLinejoin: "round"
          }
        )
      ] }, x.id);
    }
    if (x.type !== "arrow") return null;
    const w = e.has(x.id) ? rt.blue : y(x), d = qt(x, n, r), c = x.strokeWidth ?? 2.5, l = c / o.z, g = Math.max(10, 8 + c * 2), f = Math.max(4, 2 + c), b = g / o.z, k = f / o.z, I = d.routing === "orthogonal" && d.pathPoints ? d.pathPoints : null, S = I && I.length > 1;
    let M, z;
    if (S)
      M = hr(I), z = ni(I);
    else if (d.routing === "curved") {
      M = `M ${d.start.x} ${d.start.y} Q ${d.control.x} ${d.control.y} ${d.end.x} ${d.end.y}`;
      const T = Fe(0.94, d.start, d.control, d.end);
      z = Math.atan2(d.end.y - T.y, d.end.x - T.x);
    } else
      M = `M ${d.start.x} ${d.start.y} L ${d.end.x} ${d.end.y}`, z = Math.atan2(d.end.y - d.start.y, d.end.x - d.start.x);
    const N = S && I.length >= 2 ? qe(I[0], I[1]) : d.routing === "orthogonal" && d.start.side ? d.start.side === "e" ? 0 : d.start.side === "w" ? Math.PI : d.start.side === "s" ? Math.PI / 2 : -Math.PI / 2 : qe(d.start, d.end), Y = x.strokeStyle === "dashed" ? `${8 / o.z} ${5 / o.z}` : x.strokeStyle === "dotted" ? `${1.5 / o.z} ${4 / o.z}` : void 0, C = (T, D, F, W) => T === "dot" ? /* @__PURE__ */ X("circle", { "data-canvas-arrow-dot-radius": f, cx: D, cy: F, r: k, fill: w }) : T === "none" ? null : /* @__PURE__ */ X(
      "polygon",
      {
        "data-canvas-arrowhead-size": g,
        points: `${D},${F} ${D - b * Math.cos(W - 0.4)},${F - b * Math.sin(W - 0.4)} ${D - b * Math.cos(W + 0.4)},${F - b * Math.sin(W + 0.4)}`,
        fill: w
      }
    );
    return /* @__PURE__ */ U("g", { "data-canvas-vector-shape-id": x.id, "data-canvas-vector-shape-type": "arrow", "data-canvas-routing": d.routing, "data-canvas-stroke-width": c, children: [
      /* @__PURE__ */ X("path", { d: M, fill: "none", stroke: w, strokeWidth: l, strokeLinecap: "round", strokeLinejoin: "round", strokeDasharray: Y }),
      C(x.arrowEnd ?? "arrow", d.end.x, d.end.y, z),
      C(x.arrowStart ?? "none", d.start.x, d.start.y, N + Math.PI)
    ] }, x.id);
  };
  return /* @__PURE__ */ U(Et, { children: [
    Us(t).map((x) => /* @__PURE__ */ X("svg", { "data-canvas-vector-run": "true", className: "absolute inset-0 w-full h-full pointer-events-none overflow-visible", style: { zIndex: x.zIndex }, children: /* @__PURE__ */ X("g", { transform: h, children: x.shapes.map(v) }) }, `run-${x.shapes[0].id}`)),
    /* @__PURE__ */ X("svg", { "data-canvas-vector-overlay": "true", className: "absolute inset-0 w-full h-full pointer-events-none overflow-visible", style: { zIndex: t.length + 2 }, children: /* @__PURE__ */ U("g", { transform: h, children: [
      i.kind === "connect" && i.fromId !== void 0 && i.toX !== void 0 && i.toY !== void 0 && (() => {
        const x = n.get(i.fromId);
        if (!x) return null;
        const w = Se(x, i.toX, i.toY), d = i.hoverId ? n.get(i.hoverId) : null, c = d ? Se(d, w.x, w.y) : { x: i.toX, y: i.toY }, l = d ? ei(w, c, mi(r, { id: "__preview" }, x.id, d.id)) : [w, c];
        return /* @__PURE__ */ U("g", { children: [
          /* @__PURE__ */ X("path", { d: hr(l), stroke: rt.blue, strokeWidth: 2 / o.z, strokeDasharray: `${5 / o.z} ${4 / o.z}` }),
          d ? /* @__PURE__ */ X("rect", { x: bt(d).minX - 3 / o.z, y: bt(d).minY - 3 / o.z, width: bt(d).maxX - bt(d).minX + 6 / o.z, height: bt(d).maxY - bt(d).minY + 6 / o.z, fill: "none", stroke: rt.blue, strokeWidth: 2 / o.z, rx: 6 / o.z }) : /* @__PURE__ */ X("circle", { cx: c.x, cy: c.y, r: 5 / o.z, fill: rt.blue })
        ] });
      })(),
      a && /* @__PURE__ */ X("circle", { cx: a.x, cy: a.y, r: s / o.z, fill: rt.roseSoft, stroke: rt.rose, strokeWidth: 1 / o.z }),
      m.map((x, w) => /* @__PURE__ */ X("line", { x1: x.x1, y1: x.y1, x2: x.x2, y2: x.y2, stroke: rt.pink, strokeWidth: 1 / o.z, strokeDasharray: `${4 / o.z} ${4 / o.z}` }, `guide-${w}`)),
      p && /* @__PURE__ */ X("rect", { x: Math.min(p.startX, p.curX), y: Math.min(p.startY, p.curY), width: Math.abs(p.curX - p.startX), height: Math.abs(p.curY - p.startY), fill: rt.marqueeFill, stroke: rt.blue, strokeWidth: 1 / o.z }),
      u && u.points.length > 1 && /* @__PURE__ */ X(
        "polygon",
        {
          "data-canvas-lasso": "true",
          points: u.points.map((x) => `${x.x},${x.y}`).join(" "),
          fill: rt.marqueeFill,
          stroke: rt.blue,
          strokeWidth: 1.5 / o.z,
          strokeDasharray: `${5 / o.z} ${4 / o.z}`,
          strokeLinejoin: "round"
        }
      )
    ] }) })
  ] });
}
const Gs = 0.1, Vs = 4, pi = 14, Cr = { small: 7, medium: pi, large: 28 }, Pe = { size: "medium", inkOnly: !0, wholeStroke: !1 }, qs = 4, kn = ["note", "card", "rect", "ellipse", "text", "image", "triangle", "diamond", "hexagon", "star", "frame"], Zs = ["sans", "serif", "mono", "gothic", "korean", "chosunmyjo", "hdhyundai", "custom"], Js = /* @__PURE__ */ new Set([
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
]), Qs = [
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
function gi(t) {
  return Js.has(t.trim().toLowerCase());
}
function vi(t) {
  const e = Yn(t);
  return e ? gi(e) ? e : `"${e.replace(/"/g, '\\"')}"` : "";
}
function tc(t) {
  return Yn(t).split(",").map((e) => e.trim()).filter(Boolean).map(vi).filter(Boolean).join(", ");
}
function yi(t) {
  return Yn(t).split(",").map((e) => e.trim().replace(/^["']|["']$/g, "")).filter(Boolean).join(", ").slice(0, 120);
}
function je(t) {
  return t.split(",").map((e) => Yn(e).replace(/^["']|["']$/g, "")).filter(Boolean).filter((e) => !gi(e));
}
const gn = Array.from(/* @__PURE__ */ new Set([
  ...Qs,
  ...je(Qt.sans.stack),
  ...je(Qt.serif.stack),
  ...je(Qt.mono.stack),
  ...je(Qt.gothic.stack),
  ...je(Qt.korean.stack)
]));
function ec() {
  if (typeof document > "u" || !("fonts" in document) || typeof document.fonts.check != "function")
    return gn;
  const t = gn.filter((e) => {
    const n = vi(e);
    return n ? document.fonts.check(`12px ${n}`) : !1;
  });
  return t.length > 0 ? t : gn;
}
const nc = {
  note: 14,
  card: 16,
  text: 20,
  rect: 14,
  ellipse: 14,
  frame: 13,
  arrow: 12
}, rc = 24, oc = 28, bi = 720;
function Bt(t) {
  return t.fontSize ?? nc[t.type] ?? 14;
}
function Dt(t) {
  var e;
  if (!t.fontFamily) return Qt.sans.stack;
  if (t.fontFamily === "custom") {
    let n = "";
    try {
      n = yi(wa(t.customFontFamily ?? ""));
    } catch {
    }
    return tc(n) || Qt.sans.stack;
  }
  return ((e = Qt[t.fontFamily]) == null ? void 0 : e.stack) ?? Qt.sans.stack;
}
function Ht(t) {
  return t.textAlign ? t.textAlign : ["note", "rect", "ellipse", "triangle", "diamond", "hexagon", "star"].includes(t.type) ? "center" : "left";
}
function ic(t) {
  return t === "serif" || t === "mono" || t === "sans" || t === "custom" || t === "gothic" || t === "korean" || t === "chosunmyjo" || t === "hdhyundai" ? t : "sans";
}
function ac(t) {
  var e, n, r;
  if ((e = t.html) != null && e.includes('<ul data-list-style="dash">')) return "dash";
  if ((n = t.html) != null && n.includes("<ul>")) return "bullet";
  if ((r = t.html) != null && r.includes("<ol>")) return "number";
}
function sc(t, e) {
  return {
    w: Math.min(bi, Math.max(rc, Math.ceil(t))),
    h: Math.max(oc, Math.ceil(e))
  };
}
function cc(t, e) {
  const n = t.cloneNode(!0);
  n.removeAttribute("id"), n.removeAttribute("role"), n.removeAttribute("aria-label"), n.removeAttribute("aria-multiline"), n.removeAttribute("contenteditable"), n.removeAttribute("data-seeded"), n.innerHTML = In(t.innerHTML), (n.textContent || "").length === 0 && (n.innerHTML = "&nbsp;"), Object.assign(n.style, {
    position: "absolute",
    left: "-10000px",
    top: "-10000px",
    width: "max-content",
    minWidth: "0",
    maxWidth: `${bi}px`,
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
  return n.remove(), sc(r.width, r.height);
}
const wi = 11;
function lc(t, e, n, r, o) {
  const i = Math.max(1, r);
  if (e.width <= 0 || e.height <= 0 || t.trim() === "") return n;
  const a = (p) => {
    const u = o(t, e.width, p);
    return u.width <= e.width && u.height <= e.height;
  };
  if (a(n)) return n;
  if (!a(i)) return i;
  let s = i, m = n;
  for (; m - s > 0.5; ) {
    const p = (s + m) / 2;
    a(p) ? s = p : m = p;
  }
  return Math.floor(s * 10) / 10;
}
const uc = 200, fn = /* @__PURE__ */ new Map();
function dc(t, e, n, r) {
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
    o.innerHTML = t ? In(t) : "&nbsp;";
  } catch {
    o.innerHTML = "&nbsp;";
  }
  document.body.appendChild(o);
  const i = o.getBoundingClientRect();
  return o.remove(), { width: i.width, height: i.height };
}
function ki(t) {
  const e = Bt(t);
  if (t.type !== "note") return e;
  const n = Math.max(0, t.w - 24), r = Math.max(0, t.h - 24), o = `${t.fontFamily ?? "sans"}|${t.customFontFamily ?? ""}|${t.textAlign ?? ""}|${t.html ?? ""}|${t.text ?? ""}|${t.w}x${t.h}|${e}`, i = fn.get(o);
  if (i !== void 0) return i;
  const a = Dt(t), s = t.html ? t.html : Jt(t.text ?? "").replace(/\n/g, "<br>"), m = lc(
    s,
    { width: n, height: r },
    e,
    wi,
    (p, u, y) => dc(p, a, u, y)
  );
  return fn.size >= uc && fn.clear(), fn.set(o, m), m;
}
const hc = /* @__PURE__ */ new Set(["note", "card", "text", "rect", "ellipse", "triangle", "diamond", "hexagon", "star", "frame", "arrow"]);
function fc({
  visiblePaintOrder: t,
  selected: e,
  editingId: n,
  camera: r,
  shapeById: o,
  allShapes: i,
  peerCursors: a,
  hoveredShapeId: s,
  dotsEnabled: m,
  isDarkMode: p,
  renderEditor: u,
  renderShapeBody: y,
  setEditingId: h,
  onBendHandleDown: v,
  onOrthogonalSegmentHandleDown: x,
  onResizeHandleDown: w,
  onRotateHandleDown: d,
  onSelectionRotateHandleDown: c,
  onConnectHandleDown: l,
  onArrowEndpointDown: g
}) {
  return /* @__PURE__ */ U(Et, { children: [
    t.map((f, b) => {
      const k = { zIndex: b + 1, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` };
      if (f.type === "draw") return null;
      if (f.type === "arrow") {
        const M = qt(f, o, i), z = M.routing === "orthogonal" && M.pathPoints ? Sr(M.pathPoints) : M.routing === "curved" ? Fe(0.5, M.start, M.control, M.end) : { x: (M.start.x + M.end.x) / 2, y: (M.start.y + M.end.y) / 2 }, N = n === f.id, Y = Xn(f), C = e.has(f.id), T = Oe(f).trim(), D = Y || (C ? "관계 입력" : "");
        return !D && !N ? null : /* @__PURE__ */ X("div", { "data-canvas-paint-id": f.id, className: "absolute top-0 left-0 origin-top-left", style: k, children: /* @__PURE__ */ X("div", { "data-canvas-arrow-label-hit-area": !0, className: "absolute flex items-center justify-center", style: { left: z.x - 90, top: z.y - 18, width: 180, height: 36 }, onDoubleClick: (F) => {
          F.stopPropagation(), h(f.id);
        }, children: (D || N) && /* @__PURE__ */ X(
          "div",
          {
            "data-canvas-arrow-label": "true",
            "aria-label": T ? `관계 설명: ${T}` : "관계 설명 입력",
            title: N ? void 0 : T ? "더블클릭하여 관계 설명 편집" : "더블클릭하여 관계 입력",
            className: `px-3 py-1 rounded-full border-2 shadow-sm ${p ? "bg-slate-900 border-slate-600 text-slate-100" : "bg-white border-slate-300 text-slate-800"}`,
            style: {
              fontSize: Bt(f),
              fontFamily: Dt(f),
              maxWidth: "100%",
              minWidth: N ? 120 / r.z : void 0,
              minHeight: N ? 28 / r.z : void 0,
              color: f.textColor
            },
            children: N ? u("text-center whitespace-nowrap") : /* @__PURE__ */ X("span", { dangerouslySetInnerHTML: { __html: D } }, "canvas-view")
          }
        ) }) }, f.id);
      }
      const I = e.has(f.id), S = Kt(f);
      return /* @__PURE__ */ X("div", { "data-canvas-paint-id": f.id, className: "absolute top-0 left-0 origin-top-left", style: k, children: /* @__PURE__ */ X(
        "div",
        {
          "data-canvas-locked": f.locked ? "true" : void 0,
          "data-canvas-shape-id": f.id,
          "data-canvas-shape-type": f.type,
          "data-canvas-selected": I ? "true" : void 0,
          "data-canvas-text-align": Ht(f),
          "data-canvas-text-color": f.textColor,
          "data-canvas-font-size": Bt(f),
          "data-canvas-font-family": f.fontFamily === "custom" ? f.customFontFamily ?? "custom" : f.fontFamily ?? "sans",
          "data-canvas-manual-size": f.manualSize ? "true" : void 0,
          "data-canvas-group-id": f.groupId,
          "data-canvas-list-kind": ac(f),
          onDoubleClick: (M) => {
            M.stopPropagation(), !f.locked && hc.has(f.type) && h(f.id);
          },
          "data-canvas-x": f.x,
          "data-canvas-y": f.y,
          "data-canvas-width": f.w,
          "data-canvas-height": f.h,
          className: "absolute",
          style: { left: S.minX, top: S.minY, width: S.maxX - S.minX, height: S.maxY - S.minY, transform: f.rotation ? `rotate(${f.rotation}rad)` : void 0, transformOrigin: "center" },
          children: y(f)
        }
      ) }, f.id);
    }),
    e.size === 1 && t.filter((f) => f.type !== "draw" && f.type !== "arrow" && !f.locked && e.has(f.id)).map((f) => {
      const b = Kt(f);
      return /* @__PURE__ */ X("div", { "data-canvas-selection-id": f.id, className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ U("div", { className: "absolute", style: { left: b.minX, top: b.minY, width: b.maxX - b.minX, height: b.maxY - b.minY, transform: f.rotation ? `rotate(${f.rotation}rad)` : void 0, transformOrigin: "center" }, children: [
        /* @__PURE__ */ X("div", { "data-canvas-selection-box": "true", className: "absolute -inset-0.5 pointer-events-none", style: { outline: `${2 / r.z}px solid ${rt.blue}` } }),
        /* @__PURE__ */ U(Et, { children: [
          ["nw", "ne", "sw", "se"].map((k) => /* @__PURE__ */ X("div", { "data-canvas-resize-handle": k, onPointerDown: (I) => w(I, f, k), className: "absolute pointer-events-auto z-20 bg-white border-2 border-blue-600 rounded-sm", style: { width: 10 / r.z, height: 10 / r.z, cursor: `${k}-resize`, left: k.includes("w") ? -5 / r.z : void 0, right: k.includes("e") ? -5 / r.z : void 0, top: k.includes("n") ? -5 / r.z : void 0, bottom: k.includes("s") ? -5 / r.z : void 0 } }, k)),
          /* @__PURE__ */ X("div", { onPointerDown: (k) => d(k, f), "data-canvas-rotate-handle": "shape", title: "드래그해서 회전 (Shift로 15도 단위)", className: "absolute pointer-events-auto z-20 bg-blue-600 rounded-full", style: { width: 16 / r.z, height: 16 / r.z, left: "50%", marginLeft: -8 / r.z, top: -32 / r.z, cursor: "grab", touchAction: "none" } })
        ] })
      ] }) }, `selection-${f.id}`);
    }),
    (e.size > 1 || i.some((f) => f.type === "draw" && e.has(f.id))) && (() => {
      const f = i.filter((I) => e.has(I.id));
      if (f.length === 0) return null;
      const b = f.some((I) => !I.locked), k = f.reduce((I, S) => {
        const M = bt(S);
        return {
          minX: Math.min(I.minX, M.minX),
          minY: Math.min(I.minY, M.minY),
          maxX: Math.max(I.maxX, M.maxX),
          maxY: Math.max(I.maxY, M.maxY)
        };
      }, bt(f[0]));
      return /* @__PURE__ */ X("div", { "data-canvas-selection-group": "true", className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ X("div", { className: "absolute", style: { left: k.minX, top: k.minY, width: k.maxX - k.minX, height: k.maxY - k.minY, outline: `${2 / r.z}px solid ${rt.blue}` }, children: b && /* @__PURE__ */ X("div", { "data-canvas-rotate-handle": "selection", onPointerDown: c, title: "드래그해서 회전 (Shift로 15도 단위)", className: "absolute pointer-events-auto bg-blue-600 rounded-full", style: { width: 16 / r.z, height: 16 / r.z, left: "50%", marginLeft: -8 / r.z, top: -32 / r.z, cursor: "grab", touchAction: "none" } }) }) });
    })(),
    m !== !1 && t.filter((f) => kn.includes(f.type) && (e.has(f.id) || f.id === s || f.locked)).map((f) => {
      const b = Kt(f), k = b.maxX - b.minX, I = b.maxY - b.minY, S = Math.min(40 / r.z, Math.max(16 / r.z, Math.min(k, I) * 0.6)), M = 10 / r.z;
      return /* @__PURE__ */ X("div", { className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ X("div", { className: "absolute", style: { left: b.minX, top: b.minY, width: k, height: I, transform: f.rotation ? `rotate(${f.rotation}rad)` : void 0, transformOrigin: "center" }, children: ["n", "s", "w", "e"].map((z) => {
        const N = z === "n" ? { left: "50%", top: -S / 2, marginLeft: -S / 2 } : z === "s" ? { left: "50%", bottom: -S / 2, marginLeft: -S / 2 } : z === "w" ? { top: "50%", left: -S / 2, marginTop: -S / 2 } : { top: "50%", right: -S / 2, marginTop: -S / 2 };
        return /* @__PURE__ */ X(
          "div",
          {
            "data-canvas-connect-dot": z,
            onPointerDown: (Y) => l(Y, f),
            title: "드래그해서 연결 (관계 생성)",
            className: "absolute pointer-events-auto z-20 flex items-center justify-center",
            style: { ...N, width: S, height: S, cursor: "crosshair" },
            children: /* @__PURE__ */ X("div", { className: "rounded-full bg-blue-600 border-2 border-white shadow-sm", style: { width: M, height: M } })
          },
          `dot-${z}`
        );
      }) }) }, `connect-${f.id}`);
    }),
    e.size === 1 && i.filter((f) => f.type === "arrow" && !f.locked && e.has(f.id)).map((f) => {
      const b = qt(f, o, i), k = (I, S) => ({
        left: (I.x - r.x) * r.z - S / 2,
        top: (I.y - r.y) * r.z - S / 2
      });
      return /* @__PURE__ */ U(dt.Fragment, { children: [
        b.routing === "orthogonal" && b.pathPoints && b.pathPoints.length > 2 ? b.pathPoints.slice(0, -1).map((I, S) => {
          var N;
          const M = (N = b.pathPoints) == null ? void 0 : N[S + 1];
          if (!M) return null;
          const z = { x: (I.x + M.x) / 2, y: (I.y + M.y) / 2 };
          return /* @__PURE__ */ X("div", { "data-canvas-arrow-segment-handle": S, onPointerDown: (Y) => x(Y, f, S), title: "드래그해서 직각선 구간 이동", className: "absolute z-50 pointer-events-auto rounded-sm bg-white border-2 border-blue-600", style: { zIndex: t.length + 3, width: 12, height: 12, ...k(z, 12), cursor: I.x === M.x ? "ew-resize" : "ns-resize" } }, `segment-${S}`);
        }) : b.routing === "curved" && /* @__PURE__ */ X("div", { "data-canvas-arrow-bend-handle": !0, onPointerDown: (I) => v(I, f), title: "드래그해서 곡선 휘기", className: "absolute z-50 pointer-events-auto rounded-full bg-white border-2 border-blue-600", style: { zIndex: t.length + 3, width: 10, height: 10, left: (b.start.x + b.end.x) / 2 * r.z - r.x * r.z - 5, top: (b.start.y + b.end.y) / 2 * r.z - r.y * r.z - 10, cursor: "grab" } }),
        ["start", "end"].map((I) => {
          const S = I === "start" ? b.start : b.end;
          return /* @__PURE__ */ X("div", { "data-canvas-arrow-endpoint": I, onPointerDown: (M) => g(M, f, I), title: "드래그해서 끝점 이동 (노드 위에 놓으면 연결)", className: "absolute z-50 pointer-events-auto bg-white border-2 border-blue-600 rounded-full", style: { zIndex: t.length + 3, width: 12, height: 12, ...k(S, 12), cursor: "grab" } }, I);
        })
      ] }, `arrow-handles-${f.id}`);
    }),
    i.filter((f) => f.locked).map((f) => {
      const b = Kt(f);
      return /* @__PURE__ */ X("div", { "data-canvas-lock-badge": f.id, title: "잠김", "aria-label": "잠긴 개체", className: "absolute pointer-events-none z-40", style: { zIndex: t.length + 4, left: (b.maxX - r.x) * r.z - 18, top: (b.minY - r.y) * r.z + 2 }, children: /* @__PURE__ */ U("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: p ? "#cbd5e1" : "#475569", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
        /* @__PURE__ */ X("rect", { x: "5", y: "11", width: "14", height: "9", rx: "2", fill: p ? "#1e293b" : "#fff" }),
        /* @__PURE__ */ X("path", { d: "M8 11V7a4 4 0 0 1 8 0v4" })
      ] }) }, `lock-badge-${f.id}`);
    }),
    a == null ? void 0 : a.map((f) => /* @__PURE__ */ U("div", { className: "absolute pointer-events-none z-40", style: { zIndex: t.length + 4, left: (f.x - r.x) * r.z, top: (f.y - r.y) * r.z, transform: "translate(-2px, -2px)" }, children: [
      /* @__PURE__ */ X("svg", { width: "20", height: "24", viewBox: "0 0 20 24", children: /* @__PURE__ */ X("path", { d: "M 1 1 L 1 18 L 6 13 L 9 20 L 12 19 L 9 12 L 15 12 Z", fill: f.color, stroke: rt.white, strokeWidth: "1.5", strokeLinejoin: "round" }) }),
      /* @__PURE__ */ X("div", { className: "mt-1 px-1.5 py-0.5 rounded text-[11px] font-medium text-white whitespace-nowrap", style: { background: f.color }, children: f.name })
    ] }, f.id))
  ] });
}
function xc(t, e, n, r, o) {
  var I;
  const i = st(null), [a, s] = ut({ width: 380, height: 260 });
  ee(() => {
    const S = i.current;
    if (!S) return;
    const M = () => {
      const N = Math.max(1, Math.ceil(S.getBoundingClientRect().width)), Y = Math.max(1, Math.ceil(S.getBoundingClientRect().height));
      s((C) => C.width === N && C.height === Y ? C : { width: N, height: Y });
    };
    if (M(), typeof ResizeObserver > "u") return;
    const z = new ResizeObserver(M);
    return z.observe(S), () => z.disconnect();
  }, [t, n, e]);
  const m = a.width, p = a.height, u = e.reduce((S, M) => {
    const z = bt(M);
    return {
      minX: Math.min(S.minX, z.minX),
      minY: Math.min(S.minY, z.minY),
      maxX: Math.max(S.maxX, z.maxX),
      maxY: Math.max(S.maxY, z.maxY)
    };
  }, bt(t)), y = (u.minX - r.x) * r.z, h = (u.minY - r.y) * r.z, v = (u.maxX - r.x) * r.z, x = (u.maxY - r.y) * r.z, w = Math.max(8, o.width - m - 8), d = Math.max(8, o.height - p - 8), c = (S, M) => ({ left: Math.min(Math.max(8, S), w), top: Math.min(Math.max(8, M), d) }), l = [
    c((y + v) / 2 - m / 2, h - p - 12),
    c((y + v) / 2 - m / 2, x + 12),
    c((o.width - m) / 2, 12),
    c(y - m - 12, h + (x - h - p) / 2),
    c(v + 12, h + (x - h - p) / 2)
  ], g = n.map((S) => {
    const M = bt(S);
    return { left: (M.minX - r.x) * r.z, top: (M.minY - r.y) * r.z, right: (M.maxX - r.x) * r.z, bottom: (M.maxY - r.y) * r.z };
  });
  if (t.type === "arrow") {
    const S = qt(t, new Map(n.map((Y) => [Y.id, Y])), n), M = S.routing === "orthogonal" && S.pathPoints ? Sr(S.pathPoints) : { x: (S.start.x + S.end.x) / 2, y: (S.start.y + S.end.y) / 2 }, z = 180 * r.z, N = 36 * r.z;
    g.push({
      left: (M.x - r.x) * r.z - z / 2,
      top: (M.y - r.y) * r.z - N / 2,
      right: (M.x - r.x) * r.z + z / 2,
      bottom: (M.y - r.y) * r.z + N / 2
    });
  }
  const f = l[0], b = (S, M) => {
    const z = Math.max(0, Math.min(S.left + m, M.right) - Math.max(S.left, M.left)), N = Math.max(0, Math.min(S.top + p, M.bottom) - Math.max(S.top, M.top));
    return z * N;
  }, k = ((I = l.map((S) => ({
    candidate: S,
    overlap: g.reduce((M, z) => M + b(S, z), 0),
    distance: Math.hypot(S.left - f.left, S.top - f.top)
  })).sort((S, M) => S.overlap - M.overlap || S.distance - M.distance)[0]) == null ? void 0 : I.candidate) ?? f;
  return { inspectorRef: i, position: k };
}
function Xr(t) {
  var e;
  return t.type === "card" && ((e = t.category) == null ? void 0 : e.toLowerCase()) === "diagram";
}
function mc(t) {
  const e = t.type === "image" ? [] : ["color"];
  return t.type === "arrow" ? e.push("arrow") : t.type !== "image" && t.type !== "draw" && e.push("text"), e.push("arrange"), Xr(t) && e.push("diagram"), e;
}
function ql(t) {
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
const pc = "#3b82f6";
function Me(t, e, n) {
  return Math.min(n, Math.max(e, t));
}
function vn(t) {
  return Math.round(Me(t, 0, 255)).toString(16).padStart(2, "0");
}
function gc(t) {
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
    const s = r.split(/[,/\s]+/).filter(Boolean).slice(0, 3).map(gc);
    if (s.length === 3) return `#${s.map(vn).join("")}`;
  }
  return {
    black: "#000000",
    blue: "#0000ff",
    green: "#008000",
    red: "#ff0000",
    white: "#ffffff",
    yellow: "#ffff00"
  }[e] ?? pc;
}
function mo(t) {
  const e = Ge(t).slice(1), n = Number.parseInt(e.slice(0, 2), 16) / 255, r = Number.parseInt(e.slice(2, 4), 16) / 255, o = Number.parseInt(e.slice(4, 6), 16) / 255, i = Math.max(n, r, o), a = Math.min(n, r, o), s = i - a;
  let m = 0;
  return s !== 0 && (i === n ? m = 60 * ((r - o) / s % 6) : i === r ? m = 60 * ((o - n) / s + 2) : m = 60 * ((n - r) / s + 4)), m < 0 && (m += 360), { hue: m, saturation: i === 0 ? 0 : s / i, value: i };
}
function po({ hue: t, saturation: e, value: n }) {
  const r = (t % 360 + 360) % 360, o = n * e, i = o * (1 - Math.abs(r / 60 % 2 - 1)), a = n - o;
  let s = 0, m = 0, p = 0;
  return r < 60 ? [s, m, p] = [o, i, 0] : r < 120 ? [s, m, p] = [i, o, 0] : r < 180 ? [s, m, p] = [0, o, i] : r < 240 ? [s, m, p] = [0, i, o] : r < 300 ? [s, m, p] = [i, 0, o] : [s, m, p] = [o, 0, i], `#${vn((s + a) * 255)}${vn((m + a) * 255)}${vn((p + a) * 255)}`;
}
function vc(t, e) {
  return Math.abs(t.hue - e.hue) < 0.01 && Math.abs(t.saturation - e.saturation) < 1e-3 && Math.abs(t.value - e.value) < 1e-3;
}
function Mi({ value: t, onChange: e }) {
  const [n, r] = ut(() => mo(t)), o = st(null), i = st(null), a = st(null);
  Xt(() => {
    const l = mo(t);
    r((g) => vc(g, l) ? g : l);
  }, [t]);
  const s = (l) => {
    r(l), e(po(l));
  }, m = (l) => {
    var I;
    const g = (I = o.current) == null ? void 0 : I.getBoundingClientRect();
    if (!g) return;
    const f = l.clientX - (g.left + g.width / 2), b = l.clientY - (g.top + g.height / 2), k = Math.atan2(b, f) * 180 / Math.PI + 90;
    s({ ...n, hue: (k + 360) % 360 });
  }, p = (l) => {
    var f;
    const g = (f = i.current) == null ? void 0 : f.getBoundingClientRect();
    g && s({
      ...n,
      saturation: Me((l.clientX - g.left) / g.width, 0, 1),
      value: Me(1 - (l.clientY - g.top) / g.height, 0, 1)
    });
  }, u = (l, g) => {
    var f, b;
    g.button !== 0 && g.pointerType !== "touch" || (g.preventDefault(), g.stopPropagation(), a.current = l, (b = (f = g.currentTarget).setPointerCapture) == null || b.call(f, g.pointerId), l === "hue" ? m(g) : p(g));
  }, y = (l) => {
    a.current && (l.preventDefault(), a.current === "hue" ? m(l) : p(l));
  }, h = (l) => {
    var g, f;
    a.current = null;
    try {
      (f = (g = l.currentTarget).releasePointerCapture) == null || f.call(g, l.pointerId);
    } catch {
      return;
    }
  }, v = (n.hue - 90) * Math.PI / 180, x = 53, w = {
    left: 66 + Math.cos(v) * x,
    top: 66 + Math.sin(v) * x
  }, d = po({ hue: n.hue, saturation: 1, value: 1 }), c = (l) => s({ ...n, hue: (n.hue + l + 360) % 360 });
  return /* @__PURE__ */ U("div", { className: "canvas-color-wheel", "data-canvas-color-wheel": !0, children: [
    /* @__PURE__ */ U(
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
        onPointerDown: (l) => u("hue", l),
        onPointerMove: y,
        onPointerUp: h,
        onKeyDown: (l) => {
          (l.key === "ArrowLeft" || l.key === "ArrowDown") && (l.preventDefault(), c(-1)), (l.key === "ArrowRight" || l.key === "ArrowUp") && (l.preventDefault(), c(1));
        },
        children: [
          /* @__PURE__ */ X("div", { className: "canvas-color-wheel-core", style: { background: t } }),
          /* @__PURE__ */ X("span", { className: "canvas-color-wheel-hue-marker", style: { left: w.left, top: w.top } })
        ]
      }
    ),
    /* @__PURE__ */ X(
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
        style: { backgroundColor: d },
        onPointerDown: (l) => u("sv", l),
        onPointerMove: y,
        onPointerUp: h,
        onKeyDown: (l) => {
          const g = l.shiftKey ? 0.1 : 0.02;
          l.key === "ArrowLeft" && (l.preventDefault(), s({ ...n, saturation: Me(n.saturation - g, 0, 1) })), l.key === "ArrowRight" && (l.preventDefault(), s({ ...n, saturation: Me(n.saturation + g, 0, 1) })), l.key === "ArrowDown" && (l.preventDefault(), s({ ...n, value: Me(n.value - g, 0, 1) })), l.key === "ArrowUp" && (l.preventDefault(), s({ ...n, value: Me(n.value + g, 0, 1) }));
        },
        children: /* @__PURE__ */ X("span", { className: "canvas-color-wheel-sv-marker", style: { left: `${n.saturation * 100}%`, top: `${(1 - n.value) * 100}%` } })
      }
    ),
    /* @__PURE__ */ U("div", { className: "canvas-color-wheel-value", "aria-live": "polite", children: [
      /* @__PURE__ */ X("span", { className: "canvas-color-wheel-preview", style: { background: t }, "aria-hidden": "true" }),
      /* @__PURE__ */ X("span", { children: Ge(t).toUpperCase() })
    ] })
  ] });
}
function yc({ s: t, isDarkMode: e, editing: n, installedFontFamilies: r, patchSelected: o, applyFormat: i, applyList: a, applyCustomFontFamily: s }) {
  const m = Bt(t), p = e ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100";
  return /* @__PURE__ */ U(Et, { children: [
    "      ",
    /* @__PURE__ */ U("div", { className: "flex flex-wrap items-center gap-2 pointer-events-none", children: [
      /* @__PURE__ */ X("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "텍스트" }),
      /* @__PURE__ */ U("label", { title: "글씨 색", className: "pointer-events-auto w-8 h-8 rounded-lg border relative overflow-hidden cursor-pointer flex items-center justify-center text-[11px] font-bold shadow-sm", style: { background: me(t), color: rt.white, mixBlendMode: "normal" }, children: [
        /* @__PURE__ */ X("span", { "aria-hidden": "true", children: "A" }),
        /* @__PURE__ */ X("input", { "data-canvas-control": "text-color", type: "color", "aria-label": "글씨 색", value: t.textColor ?? me(t), onChange: (u) => o({ textColor: u.target.value }), className: "absolute inset-0 opacity-0 cursor-pointer" })
      ] }),
      /* @__PURE__ */ U("div", { className: `pointer-events-none flex items-center gap-0.5 px-1 rounded-lg border ${e ? "border-slate-700 bg-slate-950/60" : "border-slate-200 bg-slate-50"}`, children: [
        /* @__PURE__ */ X("span", { className: "px-1 text-[10px] font-medium opacity-60", children: "크기" }),
        /* @__PURE__ */ X("button", { type: "button", title: "글씨 작게", "aria-label": "글씨 작게", onClick: () => o({ fontSize: Math.max(8, m - 2) }), className: `pointer-events-auto w-7 h-7 rounded-md flex items-center justify-center ${p}`, children: /* @__PURE__ */ X(za, { className: "w-3.5 h-3.5" }) }),
        /* @__PURE__ */ X("span", { className: "pointer-events-none w-8 text-center text-xs font-semibold tabular-nums", children: m }),
        /* @__PURE__ */ X("button", { type: "button", title: "글씨 크게", "aria-label": "글씨 크게", onClick: () => o({ fontSize: Math.min(96, m + 2) }), className: `pointer-events-auto w-7 h-7 rounded-md flex items-center justify-center ${p}`, children: /* @__PURE__ */ X(Ya, { className: "w-3.5 h-3.5" }) })
      ] }),
      /* @__PURE__ */ U("label", { className: `pointer-events-auto relative flex items-center h-8 rounded-lg border ${e ? "bg-slate-950 border-slate-700" : "bg-white border-slate-200"}`, children: [
        /* @__PURE__ */ X("select", { title: "글꼴", "aria-label": "글꼴", value: t.fontFamily ?? "sans", onChange: (u) => {
          const y = ic(u.target.value);
          o(y === "custom" ? { fontFamily: "custom", customFontFamily: t.customFontFamily } : { fontFamily: y, customFontFamily: void 0 });
        }, className: `h-full min-w-20 appearance-none bg-transparent rounded-lg text-xs font-medium pl-2 pr-7 outline-none ${e ? "text-slate-200" : "text-slate-700"}`, children: Zs.map((u) => /* @__PURE__ */ X("option", { value: u, className: e ? "bg-slate-900 text-slate-200" : "bg-white text-slate-800", children: Qt[u].label }, u)) }),
        /* @__PURE__ */ X(Na, { className: "pointer-events-none absolute right-1.5 w-3.5 h-3.5 opacity-60" })
      ] }),
      t.fontFamily === "custom" && /* @__PURE__ */ U(Et, { children: [
        /* @__PURE__ */ X("input", { type: "text", list: `canvas-font-families-${t.id}`, title: "폰트 직접입력", "aria-label": "폰트 직접입력", defaultValue: t.customFontFamily ?? "", onBlur: (u) => s(u.target.value), onChange: (u) => u.currentTarget.value && s(u.currentTarget.value), onKeyDown: (u) => {
          u.key === "Enter" && (u.preventDefault(), s(u.currentTarget.value));
        }, onDoubleClick: (u) => u.stopPropagation(), onPointerDown: (u) => u.stopPropagation(), placeholder: "Noto Sans KR", className: `pointer-events-auto h-8 w-44 rounded-lg border px-2 text-xs ${e ? "bg-slate-950 border-slate-700" : "bg-white border-slate-200"}` }),
        /* @__PURE__ */ X("datalist", { id: `canvas-font-families-${t.id}`, children: r.map((u) => /* @__PURE__ */ X("option", { value: u }, u)) })
      ] })
    ] }),
    /* @__PURE__ */ U("div", { className: `flex flex-wrap items-center gap-2 pt-1.5 border-t pointer-events-none ${e ? "border-slate-700" : "border-slate-100"}`, children: [
      /* @__PURE__ */ X("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "문단" }),
      /* @__PURE__ */ X("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [["left", Ho, "왼쪽 정렬"], ["center", Bo, "가운데 정렬"], ["right", Ko, "오른쪽 정렬"]].map(([u, y, h]) => /* @__PURE__ */ X("button", { type: "button", "aria-label": h, title: h, onClick: () => o({ textAlign: u }), className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${Ht(t) === u ? "bg-blue-600 text-white shadow-sm" : p}`, children: /* @__PURE__ */ X(y, { className: "w-4 h-4" }) }, u)) }),
      n && /* @__PURE__ */ U(Et, { children: [
        /* @__PURE__ */ X("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "목록" }),
        /* @__PURE__ */ X("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [["bullet", Pa, "글머리표 목록"], ["dash", null, "대시 목록"], ["number", Ea, "번호 목록"]].map(([u, y, h]) => /* @__PURE__ */ X("button", { type: "button", onClick: () => a(u), "aria-label": h, title: h, className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${p}`, children: y ? /* @__PURE__ */ X(y, { className: "w-4 h-4" }) : /* @__PURE__ */ X("span", { className: "text-base leading-none", children: "–" }) }, u)) }),
        /* @__PURE__ */ X("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [{ cmd: "bold", Icon: Ta, label: "굵게" }, { cmd: "italic", Icon: La, label: "기울임" }, { cmd: "underline", Icon: Da, label: "밑줄" }].map(({ cmd: u, Icon: y, label: h }) => /* @__PURE__ */ X("button", { type: "button", onClick: () => i(u), "aria-label": h, title: h, className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${p}`, children: /* @__PURE__ */ X(y, { className: "w-4 h-4" }) }, u)) })
      ] })
    ] })
  ] });
}
const bc = [2, 4, 6, 8], go = Math.PI / 12;
function wc(t) {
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
      return Si(t);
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
      return Si(t);
  }
}
function Si(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function rr(t) {
  return t.type === "note" || t.type === "card" || t.type === "rect" || t.type === "ellipse" || t.type === "triangle" || t.type === "diamond" || t.type === "hexagon" || t.type === "star";
}
function yo(t) {
  return t.type === "draw" || t.type === "arrow" || t.type === "frame" || t.type === "rect" || t.type === "ellipse" || t.type === "triangle" || t.type === "diamond" || t.type === "hexagon" || t.type === "star";
}
function kc({
  shape: t,
  selection: e,
  selectionActions: n,
  shapes: r,
  camera: o,
  canvasSize: i,
  isDarkMode: a,
  editing: s,
  showPalette: m,
  installedFontFamilies: p,
  setShowPalette: u,
  setActiveColor: y,
  patchSelected: h,
  applyFormat: v,
  applyList: x,
  applyCustomFontFamily: w,
  onClose: d
}) {
  var E;
  const c = a ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100", l = e.length > 1, g = e.some((P) => !!P.groupId), f = t.type === "draw", b = f || yo(t) && !rr(t) ? "stroke" : rr(t) ? "fill" : "text", [k, I] = ut(b), [S, M] = ut("");
  ee(() => I(b), [b, t.id]);
  const z = k === "text" ? me(t) : k === "stroke" ? t.strokeColor ?? (t.color ? yt[t.color].border : rt.ink) : De(t);
  ee(() => M(Ge(z).toUpperCase()), [z]);
  const N = Ge(z), Y = (P) => {
    h(f || k === "stroke" ? { strokeColor: P } : k === "text" ? { textColor: P } : { fillColor: P });
  }, C = (P) => {
    y(P), h(f || k === "stroke" ? { color: P, strokeColor: void 0 } : k === "text" ? { textColor: yt[P].text } : { color: P, fillColor: void 0 }), u(!1);
  }, { inspectorRef: T, position: D } = xc(t, e, r, o, i), F = e.every(wc), Z = new Set(e.map(vo)).size === 1 ? vo(t) : void 0, O = mc(t), A = t.type === "image" ? "arrange" : t.type === "arrow" ? "arrow" : O[0] ?? "color", [H, R] = ut(A);
  ee(() => {
    O.includes(H) || R(A);
  }, [A, O, H]);
  const q = t.type === "arrow" && !!((E = t.orthogonalWaypoints) != null && E.length), K = t.type === "arrow" ? t.arrowStart ?? "none" : "none", Q = t.type === "arrow" ? t.arrowEnd ?? "arrow" : "arrow", it = (P, G, $, L, B = L) => /* @__PURE__ */ X("button", { type: "button", title: L, "aria-label": B, onClick: $, className: `h-7 min-w-9 px-2 rounded text-[11px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 ${G ? "bg-blue-600 text-white" : c}`, children: P }), ct = (P, G = "") => /* @__PURE__ */ X("span", { className: `px-1 text-[10px] font-semibold tracking-wide opacity-60 ${G}`, children: P }), tt = (P, G, $, L, B = !1) => /* @__PURE__ */ X(
    "button",
    {
      type: "button",
      title: G,
      "aria-label": G,
      disabled: !L,
      onClick: $,
      className: `w-8 h-8 rounded-lg flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default ${B ? "text-rose-500 hover:bg-rose-500/10" : c}`,
      children: /* @__PURE__ */ X(P, { className: "w-4 h-4" })
    }
  ), ft = { color: "색상", text: "텍스트", arrow: "선", arrange: "정렬", diagram: "Diagram" };
  return /* @__PURE__ */ U("div", { ref: T, "data-canvas-inspector": f ? "draw" : "text", className: `absolute z-40 pointer-events-auto flex flex-col gap-1.5 p-2 rounded-xl border shadow-xl backdrop-blur-sm max-w-[calc(100vw-2rem)] ${a ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-200 text-slate-700"}`, style: { left: D.left, top: D.top }, onPointerDown: (P) => {
    P.stopPropagation();
    const G = P.target instanceof Element ? P.target : null;
    G != null && G.closest("input, select, textarea") || P.preventDefault();
  }, onClick: (P) => P.stopPropagation(), children: [
    l ? /* @__PURE__ */ U("div", { className: "flex items-center gap-1 px-1 text-[11px] font-semibold opacity-70", children: [
      /* @__PURE__ */ U("span", { className: "flex-1", children: [
        e.length,
        "개 선택됨"
      ] }),
      d && /* @__PURE__ */ X("button", { type: "button", title: "설정 닫기", "aria-label": "설정 닫기", onClick: d, className: `w-10 h-10 rounded-lg flex items-center justify-center ${c}`, children: "×" })
    ] }) : /* @__PURE__ */ U("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ X("div", { className: "flex flex-wrap items-center gap-1 pointer-events-auto flex-1", role: "tablist", "aria-label": "선택 개체 도구 그룹", children: O.map((P) => /* @__PURE__ */ X("button", { type: "button", role: "tab", "aria-selected": H === P, onClick: () => R(P), className: `h-7 px-2.5 rounded-lg text-[11px] font-semibold transition-colors ${H === P ? "bg-blue-600 text-white" : c}`, children: ft[P] }, P)) }),
      d && /* @__PURE__ */ X("button", { type: "button", title: "설정 닫기", "aria-label": "설정 닫기", onClick: d, className: `w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${c}`, children: "×" })
    ] }),
    /* @__PURE__ */ U("div", { className: "relative flex items-center gap-1.5 pointer-events-none", style: { display: l || H === "color" ? void 0 : "none" }, children: [
      /* @__PURE__ */ X("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: f ? "그리기" : "색상" }),
      /* @__PURE__ */ X("button", { type: "button", title: f ? "그리기 무지개 컬러휠" : "무지개 컬러휠", "aria-label": f ? "그리기 무지개 컬러휠" : "무지개 컬러휠", onClick: () => u((P) => !P), className: `pointer-events-auto w-8 h-8 rounded-lg border flex items-center justify-center transition-colors ${a ? "border-slate-700 hover:bg-slate-800" : "border-slate-200 hover:bg-slate-50"}`, children: /* @__PURE__ */ X("span", { className: "canvas-color-wheel-trigger", "aria-hidden": "true", children: /* @__PURE__ */ X("span", { className: "canvas-color-wheel-trigger-dot", style: { background: N } }) }) }),
      m && /* @__PURE__ */ U("div", { "data-canvas-color-popover": !0, className: `pointer-events-auto absolute left-0 top-10 z-50 flex flex-col gap-2 p-2.5 rounded-xl border shadow-xl ${a ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`, children: [
        !f && /* @__PURE__ */ U("div", { className: "canvas-color-targets", role: "tablist", "aria-label": "세부 색상 대상", children: [
          rr(t) && /* @__PURE__ */ X("button", { type: "button", role: "tab", "aria-selected": k === "fill", onClick: () => I("fill"), className: k === "fill" ? "is-active" : "", children: "배경" }),
          yo(t) && /* @__PURE__ */ X("button", { type: "button", role: "tab", "aria-selected": k === "stroke", onClick: () => I("stroke"), className: k === "stroke" ? "is-active" : "", children: "선" }),
          /* @__PURE__ */ X("button", { type: "button", role: "tab", "aria-selected": k === "text", onClick: () => I("text"), className: k === "text" ? "is-active" : "", children: "글씨" })
        ] }),
        /* @__PURE__ */ X("div", { className: "canvas-color-presets", "aria-label": "기본 색상", children: Cn.map((P) => /* @__PURE__ */ X("button", { type: "button", title: yt[P].label, "aria-label": `색 ${yt[P].label}`, onClick: () => C(P), className: "canvas-color-preset", style: { background: yt[P].bg, borderColor: yt[P].border, outline: t.color === P && !t.fillColor && !t.strokeColor ? `2px solid ${rt.blue}` : void 0, outlineOffset: 1 } }, P)) }),
        /* @__PURE__ */ X(Mi, { value: z, onChange: Y }),
        /* @__PURE__ */ U("label", { className: "canvas-color-hex", children: [
          /* @__PURE__ */ X("span", { children: "#" }),
          /* @__PURE__ */ X(
            "input",
            {
              "data-canvas-control": "color-hex",
              type: "text",
              inputMode: "text",
              "aria-label": "HEX 색상",
              value: S.replace(/^#/, ""),
              onChange: (P) => {
                const G = P.currentTarget.value.replace(/[^0-9a-f]/gi, "").slice(0, 6);
                M(`#${G}`.toUpperCase()), G.length === 6 && Y(`#${G}`);
              },
              onBlur: () => M(Ge(z).toUpperCase()),
              onPointerDown: (P) => P.stopPropagation(),
              className: "canvas-color-hex-input"
            }
          )
        ] })
      ] })
    ] }),
    !l && H !== "color" && !f && /* @__PURE__ */ U(Et, { children: [
      H === "text" && /* @__PURE__ */ X(yc, { s: t, isDarkMode: a, editing: s, installedFontFamilies: p, patchSelected: h, applyFormat: v, applyList: x, applyCustomFontFamily: w }),
      (H === "arrange" && t.type === "card" || H === "arrow" && t.type === "arrow") && /* @__PURE__ */ U("div", { className: `flex flex-wrap items-center gap-2 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
        t.type === "card" && /* @__PURE__ */ U(Et, { children: [
          /* @__PURE__ */ X("div", { className: `w-px h-6 ${a ? "bg-slate-700" : "bg-slate-200"}` }),
          /* @__PURE__ */ X("input", { type: "text", title: "카드 Type", "aria-label": "카드 Type", value: t.category ?? "", placeholder: "TYPE", onPointerDown: (P) => P.stopPropagation(), onChange: (P) => h({ category: P.target.value.toUpperCase() }), className: `h-7 w-24 rounded text-[11px] px-1.5 border uppercase ${a ? "bg-slate-950 border-slate-700 text-slate-200" : "bg-white border-slate-200 text-slate-700"}` })
        ] }),
        t.type === "arrow" && /* @__PURE__ */ U("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ U("div", { className: "flex items-center gap-1", children: [
            ct("경로"),
            it("직선", (t.routing ?? "straight") === "straight", () => h({ routing: "straight", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직선"),
            it("직각", t.routing === "orthogonal", () => h({ routing: "orthogonal", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직각: 자동으로 장애물 회피"),
            it("곡선", (t.routing ?? "") === "curved", () => h({ routing: "curved", bend: t.bend || 60, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "곡선"),
            q && it("자동", !1, () => h({ routing: "orthogonal", orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직각 경로를 자동으로 다시 계산")
          ] }),
          /* @__PURE__ */ U("div", { className: "flex items-center gap-1", children: [
            ct("선"),
            it("—", (t.strokeStyle ?? "solid") === "solid", () => h({ strokeStyle: "solid" }), "실선"),
            it("- -", t.strokeStyle === "dashed", () => h({ strokeStyle: "dashed" }), "파선"),
            it("···", t.strokeStyle === "dotted", () => h({ strokeStyle: "dotted" }), "점선")
          ] }),
          /* @__PURE__ */ U("div", { className: "flex items-center gap-1", children: [
            ct("시작"),
            it(K === "none" ? "○" : K === "dot" ? "●" : "◀", K !== "none", () => h({ arrowStart: K === "none" ? "arrow" : K === "arrow" ? "dot" : "none" }), "시작점 표식", `시작점 표식: ${K === "none" ? "없음" : K === "dot" ? "점" : "화살표"}`)
          ] }),
          /* @__PURE__ */ U("div", { className: "flex items-center gap-1", children: [
            ct("끝"),
            it(Q === "none" ? "○" : Q === "dot" ? "●" : "▶", Q !== "none", () => h({ arrowEnd: Q === "arrow" ? "dot" : Q === "dot" ? "none" : "arrow" }), "끝점 표식", `끝점 표식: ${Q === "none" ? "없음" : Q === "dot" ? "점" : "화살표"}`)
          ] })
        ] })
      ] }),
      H === "diagram" && /* @__PURE__ */ X("div", { className: `pt-1.5 border-t text-[11px] opacity-70 ${a ? "border-slate-700" : "border-slate-100"}`, children: "Mermaid 소스는 오른쪽 Diagram 편집기에서 수정할 수 있습니다." })
    ] }),
    (l || H === "arrange") && /* @__PURE__ */ U("div", { className: "flex flex-wrap items-center gap-1 pointer-events-auto", children: [
      tt(Wa, "맨 앞으로", () => n.reorderSelected("front"), !0),
      tt(Go, "앞으로", () => n.reorderSelected("forward"), !0),
      tt(Vo, "뒤로", () => n.reorderSelected("backward"), !0),
      tt(_a, "맨 뒤로", () => n.reorderSelected("back"), !0)
    ] }),
    F && (l || H === "color" || H === "arrow") && /* @__PURE__ */ U("div", { className: `flex flex-wrap items-center gap-1 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
      ct("굵기"),
      bc.map((P) => /* @__PURE__ */ X(dt.Fragment, { children: it(String(P), Z === P, () => h({ strokeWidth: P }), `굵기 ${P}`) }, P))
    ] }),
    /* @__PURE__ */ U("div", { className: `canvas-selection-actions flex flex-wrap items-center gap-1 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
      ct("선택", "canvas-selection-label"),
      /* @__PURE__ */ U("div", { className: "canvas-selection-action-buttons flex flex-wrap items-center gap-1 pointer-events-auto", children: [
        tt(jo, "그룹 (Ctrl+G)", n.group, l),
        tt(Fa, "그룹 해제 (Ctrl+Shift+G)", n.ungroup, g),
        tt(Oa, "복사 (Ctrl+C)", n.copySelected, !0),
        tt(Aa, "붙여넣기 (Ctrl+V)", () => {
          n.pasteClipboard();
        }, !0),
        tt(dr, "복제", n.duplicateSelected, !0),
        tt(Uo, "잠금/잠금 해제 (⇧⌘L)", n.toggleLocked, !0),
        tt(Ha, "왼쪽으로 15도 회전", () => n.rotateSelected(-go), !0),
        tt(qo, "오른쪽으로 15도 회전", () => n.rotateSelected(go), !0),
        tt(Ba, "회전 초기화", () => n.rotateSelected(0), !0),
        tt(Ro, "삭제 (Delete)", n.deleteSelected, !0, !0)
      ] })
    ] })
  ] });
}
const Mc = [2, 4, 6, 8], Sc = ["small", "medium", "large"], bo = { small: "작게", medium: "보통", large: "크게" }, xn = 28, Lt = 36, $c = [
  { tool: "draw", label: "펜", Icon: ja },
  { tool: "highlighter", label: "형광펜", Icon: Ua },
  { tool: "eraser", label: "지우개", Icon: Ra },
  { tool: "lasso", label: "올가미 선택", Icon: Ga }
], $i = "chois_canvas_strip_layout", wo = { orientation: "horizontal", position: null };
function Ic() {
  try {
    const t = typeof window > "u" ? null : window.localStorage.getItem($i);
    if (!t) return wo;
    const e = JSON.parse(t), n = e.orientation === "vertical" ? "vertical" : "horizontal", r = e.position && Number.isFinite(e.position.x) && Number.isFinite(e.position.y) ? { x: e.position.x, y: e.position.y } : null;
    return { orientation: n, position: r };
  } catch {
    return wo;
  }
}
function ko(t) {
  try {
    typeof window < "u" && window.localStorage.setItem($i, JSON.stringify(t));
  } catch {
  }
}
function or(t, e, n) {
  return {
    x: Math.round(Math.min(Math.max(8, t.x), Math.max(8, n.width - e.width - 8))),
    y: Math.round(Math.min(Math.max(8, t.y), Math.max(8, n.height - e.height - 8)))
  };
}
function Cc(t) {
  return t === "draw" || t === "highlighter" || t === "eraser" || t === "lasso";
}
function vr(t, e) {
  return { boxShadow: `0 0 0 2px ${e ? "#0f172a" : "#ffffff"}, 0 0 0 4px ${t}` };
}
function Xc({
  tool: t,
  activeColor: e,
  customColor: n,
  onSelectCustomColor: r,
  drawStrokeWidth: o,
  drawInkStyle: i,
  objectSnapEnabled: a,
  onSelectInkStyle: s,
  onSelectObjectSnap: m,
  isDarkMode: p,
  onSelectColor: u,
  onSelectStrokeWidth: y,
  onSelectTool: h,
  eraserSettings: v,
  onSelectEraserSettings: x,
  holdToShape: w,
  onSelectHoldToShape: d
}) {
  const [c, l] = ut(null), [g, f] = ut(Ic), b = st(null), k = st(null), I = Cc(t), S = g.orientation === "vertical", M = (E) => {
    f(E), ko(E);
  }, z = () => {
    const E = b.current, P = (E == null ? void 0 : E.offsetParent) ?? (E == null ? void 0 : E.parentElement);
    return !E || !P ? null : { wrapper: E.getBoundingClientRect(), container: P.getBoundingClientRect() };
  };
  ee(() => {
    if (!I || !g.position) return;
    const E = z();
    if (!E || E.container.width === 0) return;
    const P = or(g.position, E.wrapper, E.container);
    (P.x !== g.position.x || P.y !== g.position.y) && M({ ...g, position: P });
  });
  const N = (E) => {
    const P = z();
    if (P) {
      E.preventDefault(), k.current = {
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
  }, Y = (E) => {
    const P = k.current;
    if (!P || P.pointerId !== E.pointerId) return;
    const G = z();
    if (!G) return;
    const $ = or(
      { x: P.originX + E.clientX - P.startX, y: P.originY + E.clientY - P.startY },
      G.wrapper,
      G.container
    );
    f((L) => ({ ...L, position: $ }));
  }, C = (E) => {
    !k.current || k.current.pointerId !== E.pointerId || (k.current = null, f((P) => (ko(P), P)));
  }, T = (E) => {
    const P = E.shiftKey ? 64 : 16, G = { ArrowLeft: [-P, 0], ArrowRight: [P, 0], ArrowUp: [0, -P], ArrowDown: [0, P] }[E.key];
    if (E.key === "Home") {
      E.preventDefault(), M({ ...g, position: null });
      return;
    }
    if (!G) return;
    const $ = z();
    if (!$) return;
    E.preventDefault();
    const L = g.position ?? { x: $.wrapper.left - $.container.left, y: $.wrapper.top - $.container.top };
    M({ ...g, position: or({ x: L.x + G[0], y: L.y + G[1] }, $.wrapper, $.container) });
  };
  if (!I) return null;
  const D = g.position ? g.position.x > (typeof window > "u" ? 0 : window.innerWidth / 2) : !0, F = t === "draw" || t === "highlighter", W = t === "eraser", Z = n ?? yt[e].border, O = t === "highlighter", A = F ? c : null, H = (E) => l((P) => P === E ? null : E), R = p ? "bg-slate-900/90 border-slate-700 text-slate-200 shadow-slate-950/40" : "bg-white/90 border-slate-200 text-slate-700 shadow-slate-300/40", q = p ? "hover:bg-slate-800 text-slate-300" : "hover:bg-slate-100 text-slate-700", K = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500", Q = /* @__PURE__ */ X(
    "span",
    {
      "aria-hidden": "true",
      style: { width: S ? 24 : 1, height: S ? 1 : 24, flex: "none", alignSelf: "center", background: p ? "#334155" : "#e2e8f0" }
    }
  ), it = (E, P, G = 0) => S ? { display: "grid", gridTemplateColumns: `repeat(${P}, auto)`, gap: E, padding: G, justifyContent: "center", flex: "none" } : { display: "flex", alignItems: "center", gap: E, padding: G, flex: "none" }, ct = { background: "#2563eb", color: "#ffffff" }, tt = (E, P, G, $) => /* @__PURE__ */ X(
    "button",
    {
      type: "button",
      "aria-label": E,
      "aria-pressed": P,
      title: $,
      onClick: G,
      className: `rounded-lg px-2 py-1 text-xs font-semibold ${K} ${q}`,
      style: { minHeight: Lt, whiteSpace: "nowrap", flex: "none", ...P ? ct : {} },
      children: E
    },
    E
  ), ft = O ? "형광펜 설정" : W ? "지우개 설정" : t === "lasso" ? "올가미 선택" : "펜 설정";
  return /* @__PURE__ */ U(
    "div",
    {
      ref: b,
      "data-canvas-pen-palette": "true",
      "data-canvas-pen-current-color": Z,
      "data-canvas-strip-orientation": g.orientation,
      "data-canvas-strip-moved": g.position ? "true" : void 0,
      className: `absolute z-40 pointer-events-auto${g.position ? "" : " top-4"}`,
      style: g.position ? { left: g.position.x, top: g.position.y, maxWidth: "calc(100% - 16px)", maxHeight: "calc(100% - 16px)", display: "flex", flexDirection: "column" } : S ? { right: 16, maxHeight: "calc(100% - 96px)", display: "flex", flexDirection: "column" } : { left: "50%", transform: "translateX(-50%)", maxWidth: "calc(100% - 32px)", maxHeight: "calc(100% - 96px)", display: "flex", flexDirection: "column" },
      onPointerDown: (E) => E.stopPropagation(),
      onClick: (E) => E.stopPropagation(),
      children: [
        /* @__PURE__ */ U(
          "div",
          {
            role: "toolbar",
            "aria-label": ft,
            "aria-orientation": g.orientation,
            className: `border shadow-xl backdrop-blur-md ${R}`,
            style: {
              display: "flex",
              flexDirection: S ? "column" : "row",
              alignItems: "center",
              gap: 8,
              padding: S ? "10px 6px" : "6px 10px",
              borderRadius: S ? 24 : 999,
              overflowX: S ? "hidden" : "auto",
              overflowY: S ? "auto" : "hidden",
              // Shrinkable inside the flex-column wrapper, so a strip longer than
              // the screen scrolls instead of running off it.
              scrollbarWidth: "none",
              boxSizing: "border-box",
              maxWidth: "100%",
              minHeight: 0,
              minWidth: 0
            },
            children: [
              /* @__PURE__ */ X("div", { style: it(0, 2), children: /* @__PURE__ */ X(
                "button",
                {
                  type: "button",
                  "aria-label": "필기 막대 이동",
                  title: "끌어서 옮기기 · 두 번 누르면 원래 자리 · 방향키로도 이동",
                  "data-canvas-strip-grip": "true",
                  onPointerDown: N,
                  onPointerMove: Y,
                  onPointerUp: C,
                  onPointerCancel: C,
                  onDoubleClick: () => M({ ...g, position: null }),
                  onKeyDown: T,
                  className: `rounded-lg flex items-center justify-center ${K} ${q}`,
                  style: { width: S ? Lt : 22, height: S ? 22 : Lt, flex: "none", cursor: "grab", touchAction: "none" },
                  children: /* @__PURE__ */ X(Ka, { className: "w-4 h-4", "aria-hidden": "true", style: S ? { transform: "rotate(90deg)" } : void 0 })
                }
              ) }),
              h && /* @__PURE__ */ U(Et, { children: [
                /* @__PURE__ */ X("div", { role: "radiogroup", "aria-label": "필기 도구", style: it(2, 2), children: $c.map(({ tool: E, label: P, Icon: G }) => {
                  const $ = t === E;
                  return /* @__PURE__ */ X(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": $,
                      "aria-label": P,
                      title: P,
                      "data-canvas-strip-tool": E,
                      onClick: () => h(E),
                      className: `rounded-lg flex items-center justify-center ${K} ${q}`,
                      style: { width: Lt, height: Lt, flex: "none", ...$ ? ct : {} },
                      children: /* @__PURE__ */ X(G, { className: "w-4 h-4", "aria-hidden": "true" })
                    },
                    E
                  );
                }) }),
                Q
              ] }),
              F && /* @__PURE__ */ U(Et, { children: [
                /* @__PURE__ */ U("div", { role: "radiogroup", "aria-label": "펜 색상 선택", style: it(6, 3, 4), children: [
                  Cn.map((E) => {
                    const P = yt[E], G = !n && e === E;
                    return /* @__PURE__ */ X(
                      "button",
                      {
                        type: "button",
                        role: "radio",
                        "aria-checked": G,
                        title: `${P.label} 선택`,
                        "aria-label": P.label,
                        onClick: () => u(E),
                        "data-canvas-pen-color": E,
                        "data-selected": G ? "true" : void 0,
                        className: `rounded-full ${K}`,
                        style: {
                          width: xn,
                          height: xn,
                          flex: "none",
                          backgroundColor: P.border,
                          border: `1px solid ${P.border}`,
                          ...G ? vr(P.border, p) : {}
                        }
                      },
                      E
                    );
                  }),
                  r && /* @__PURE__ */ X(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": !!n,
                      "aria-expanded": A === "wheel",
                      title: "직접 색상 고르기",
                      "aria-label": "직접 색상",
                      "data-canvas-pen-custom-color": "true",
                      "data-selected": n ? "true" : void 0,
                      onClick: () => H("wheel"),
                      className: `relative rounded-full ${K}`,
                      style: {
                        width: xn,
                        height: xn,
                        flex: "none",
                        background: "conic-gradient(#ef4444, #f59e0b, #eab308, #22c55e, #06b6d4, #3b82f6, #8b5cf6, #ec4899, #ef4444)",
                        ...n ? vr(n, p) : {}
                      },
                      children: n && /* @__PURE__ */ X("span", { className: "absolute rounded-full border-2 border-white", style: { inset: 5, background: n } })
                    }
                  )
                ] }),
                Q,
                /* @__PURE__ */ X("div", { role: "group", "aria-label": "두께", style: it(2, 2), children: Mc.map((E) => {
                  const P = o === E;
                  return /* @__PURE__ */ X(
                    "button",
                    {
                      type: "button",
                      title: `두께 ${E}px`,
                      "aria-label": `두께 ${E}px`,
                      "aria-pressed": P,
                      onClick: () => y(E),
                      className: `rounded-lg flex items-center justify-center transition-colors ${K} ${P ? "bg-blue-600 text-white" : q}`,
                      style: { width: Lt, height: Lt },
                      children: /* @__PURE__ */ X(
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
                Q,
                /* @__PURE__ */ X(
                  "button",
                  {
                    type: "button",
                    "aria-label": "펜 설정 더 보기",
                    "aria-expanded": A === "settings",
                    title: "보정 · 개체 정렬",
                    "data-canvas-pen-settings-toggle": "true",
                    onClick: () => H("settings"),
                    className: `rounded-lg flex items-center justify-center ${K} ${q}`,
                    style: { width: Lt, height: Lt, flex: "none", ...A === "settings" ? ct : {} },
                    children: /* @__PURE__ */ X(Va, { className: "w-4 h-4", "aria-hidden": "true" })
                  }
                )
              ] }),
              W && v && x && /* @__PURE__ */ U(Et, { children: [
                /* @__PURE__ */ X("div", { role: "radiogroup", "aria-label": "지우개 크기", style: it(2, 1), children: Sc.map((E) => {
                  const P = v.size === E, G = Math.round(Cr[E] * 0.8);
                  return /* @__PURE__ */ X(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": P,
                      "aria-label": `지우개 ${bo[E]}`,
                      title: `지우개 ${bo[E]}`,
                      onClick: () => x({ size: E }),
                      className: `rounded-lg flex items-center justify-center ${K} ${q}`,
                      style: { width: Lt, height: Lt, flex: "none", ...P ? ct : {} },
                      children: /* @__PURE__ */ X("span", { "aria-hidden": "true", style: { width: G, height: G, borderRadius: 999, border: "1.5px solid currentColor" } })
                    },
                    E
                  );
                }) }),
                Q,
                tt(
                  "손글씨만",
                  v.inkOnly,
                  () => x({ inkOnly: !v.inkOnly }),
                  "켜면 메모지·도형·이미지는 지우지 않고 손글씨만 지웁니다"
                ),
                tt(
                  "획 전체",
                  v.wholeStroke,
                  () => x({ wholeStroke: !v.wholeStroke }),
                  "켜면 닿은 획을 통째로 지웁니다. 끄면 닿은 부분만 지웁니다"
                )
              ] }),
              t === "lasso" && /* @__PURE__ */ X("span", { className: "text-xs font-semibold", style: { whiteSpace: "nowrap", padding: S ? "2px 0" : "0 6px", flex: "none" }, children: "감싸서 선택" }),
              Q,
              /* @__PURE__ */ X(
                "button",
                {
                  type: "button",
                  "aria-label": S ? "가로로 놓기" : "세로로 놓기",
                  title: S ? "필기 막대를 가로로" : "필기 막대를 세로로",
                  "data-canvas-strip-orientation-toggle": "true",
                  onClick: () => {
                    l(null), M({ ...g, orientation: S ? "horizontal" : "vertical" });
                  },
                  className: `rounded-lg flex items-center justify-center ${K} ${q}`,
                  style: { width: Lt, height: Lt, flex: "none" },
                  children: /* @__PURE__ */ X(qo, { className: "w-4 h-4", "aria-hidden": "true" })
                }
              )
            ]
          }
        ),
        A && /* @__PURE__ */ U(
          "div",
          {
            "data-canvas-pen-color-wheel": A === "wheel" ? "true" : void 0,
            "data-canvas-pen-settings": A === "settings" ? "true" : void 0,
            className: `border shadow-xl backdrop-blur-md ${R}`,
            style: {
              position: "absolute",
              // Below a horizontal strip; beside a vertical one, on the side with room.
              ...S ? D ? { top: 0, right: "calc(100% + 8px)" } : { top: 0, left: "calc(100% + 8px)" } : { top: "calc(100% + 8px)", left: "50%", transform: "translateX(-50%)" },
              padding: 10,
              borderRadius: 16,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8
            },
            children: [
              A === "wheel" && r && /* @__PURE__ */ X(Mi, { value: Z, onChange: r }),
              A === "settings" && /* @__PURE__ */ U(Et, { children: [
                /* @__PURE__ */ U("div", { role: "group", "aria-label": "새 획 보정", style: { display: "flex", gap: 2 }, children: [
                  tt("보정 끔", i === "raw", () => s("raw"), "새로 그리는 획에 적용 · Apple Pencil 필압 반영"),
                  tt("보정 켬", i === "smoothed", () => s("smoothed"), "새로 그리는 획에 적용")
                ] }),
                d && /* @__PURE__ */ U(
                  "button",
                  {
                    type: "button",
                    "aria-label": "멈추면 도형",
                    "aria-pressed": !!w,
                    title: "그리고 펜을 잠깐 멈추면 직선·원·사각형·삼각형으로 바꿉니다",
                    className: `rounded-lg px-2 py-1 text-xs font-semibold ${K} ${q}`,
                    style: { minHeight: Lt, whiteSpace: "nowrap" },
                    onClick: () => d(!w),
                    children: [
                      "멈추면 도형 ",
                      w ? "켬" : "끔"
                    ]
                  }
                ),
                /* @__PURE__ */ U(
                  "button",
                  {
                    type: "button",
                    "aria-label": "개체 정렬",
                    "aria-pressed": a,
                    title: "개체 이동 시 주변 개체에 자동 정렬",
                    className: `rounded-lg px-2 py-1 text-xs font-semibold ${K} ${q}`,
                    style: { minHeight: Lt, whiteSpace: "nowrap" },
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
const Mo = 12, ye = 8;
function zc(t, e, n) {
  const r = (t.minX + t.maxX) / 2, o = t.minY - Mo - n.height, i = o >= ye ? "above" : "below", a = i === "above" ? o : t.maxY + Mo, s = Math.max(ye, e.width - n.width - ye), m = Math.max(ye, e.height - n.height - ye);
  return {
    placement: i,
    left: Math.min(Math.max(ye, r - n.width / 2), s),
    top: Math.min(Math.max(ye, a), m)
  };
}
const Yc = [2, 4, 6, 8], Nc = {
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
function Pc(t) {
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
      return Pc(t);
  }
}
const $o = [
  { mode: "left", Icon: qa, label: "왼쪽 맞춤" },
  { mode: "center", Icon: Zo, label: "가운데 맞춤" },
  { mode: "right", Icon: Za, label: "오른쪽 맞춤" },
  { mode: "top", Icon: Ja, label: "위쪽 맞춤" },
  { mode: "middle", Icon: Qa, label: "중간 맞춤" },
  { mode: "bottom", Icon: ts, label: "아래쪽 맞춤" }
], Ec = [
  { mode: "horizontal", Icon: es, label: "가로 간격 같게" },
  { mode: "vertical", Icon: ns, label: "세로 간격 같게" }
];
function Tc({
  selection: t,
  selectionActions: e,
  camera: n,
  canvasSize: r,
  isDarkMode: o,
  setActiveColor: i,
  patchSelected: a,
  onOpenInspector: s,
  onConvertInk: m,
  convertingInk: p,
  onSaveImage: u,
  savingImage: y,
  onCopyImage: h
}) {
  const v = st(null), [x, w] = ut({ width: 320, height: 44 });
  ee(() => {
    const $ = v.current;
    if (!$) return;
    const L = () => {
      const lt = $.getBoundingClientRect(), kt = Math.max(1, Math.ceil(lt.width)), ht = Math.max(1, Math.ceil(lt.height));
      w((ot) => ot.width === kt && ot.height === ht ? ot : { width: kt, height: ht });
    };
    if (L(), typeof ResizeObserver > "u") return;
    const B = new ResizeObserver(L);
    return B.observe($), () => B.disconnect();
  }, [t]);
  const d = t.every(($) => !!$.locked), c = t.every(($) => $.type === "draw"), l = t.length === 1 ? t[0] : null, g = t.length > 1, f = t.filter(($) => !$.locked), b = f.length >= 2, k = new Set(f.map(($) => $.groupId ?? $.id)).size >= 3, I = l !== null && Nc[l.type] === !0, S = t.every(So), M = t.reduce(
    ($, L) => {
      const B = bt(L);
      return {
        minX: Math.min($.minX, B.minX),
        minY: Math.min($.minY, B.minY),
        maxX: Math.max($.maxX, B.maxX),
        maxY: Math.max($.maxY, B.maxY)
      };
    },
    bt(t[0])
  ), z = {
    minX: (M.minX - n.x) * n.z,
    minY: (M.minY - n.y) * n.z,
    maxX: (M.maxX - n.x) * n.z,
    maxY: (M.maxY - n.y) * n.z
  }, N = zc(z, r, x), [Y, C] = ut(!1), [T, D] = ut(!1);
  ee(() => {
    C(!1), D(!1);
  }, [t]);
  const F = o ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100", W = ($, L, B, lt = {}) => /* @__PURE__ */ X(
    "button",
    {
      type: "button",
      title: $,
      "aria-label": $,
      disabled: lt.disabled,
      onClick: L,
      className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${lt.active ? "bg-blue-600 text-white" : F}`,
      children: /* @__PURE__ */ X(B, { className: "w-4 h-4" })
    },
    $
  ), Z = ($, L, B, lt = !1, kt = !1) => /* @__PURE__ */ X(
    "button",
    {
      type: "button",
      title: L,
      "aria-label": L,
      disabled: kt,
      onClick: B,
      className: `h-10 min-w-10 px-2 rounded-lg text-[11px] font-bold transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${lt ? "bg-blue-600 text-white" : F}`,
      children: $
    },
    `${L}-${$}`
  ), O = ($) => {
    i($), a(c ? { color: $, strokeColor: void 0 } : { color: $, fillColor: void 0 }), C(!1);
  }, A = new Set(t.map(($) => (c ? $.strokeColor : $.fillColor) ? null : $.color ?? null)), H = A.size === 1 ? [...A][0] : null, R = c ? tn(t[0]) : De(t[0]), q = l ? Bt(l) : 14, K = (l == null ? void 0 : l.type) === "arrow" ? l : null, Q = K ? K.arrowStart ?? "none" : "none", it = K ? K.arrowEnd ?? "arrow" : "arrow", ct = (K == null ? void 0 : K.routing) ?? "straight", tt = new Set(t.filter(So).map(($) => $.strokeWidth)), ft = tt.size === 1 ? [...tt][0] : void 0, E = /* @__PURE__ */ U("div", { className: "relative", children: [
    /* @__PURE__ */ X(
      "button",
      {
        type: "button",
        title: "색상",
        "aria-label": "색상",
        disabled: d,
        onClick: () => C(($) => !$),
        className: `w-10 h-10 rounded-lg flex items-center justify-center disabled:opacity-30 ${F}`,
        children: /* @__PURE__ */ X(
          "span",
          {
            "aria-hidden": "true",
            className: "block w-5 h-5 rounded-full border",
            style: {
              background: R,
              borderColor: o ? rt.slate600 : rt.slate300
            }
          }
        )
      }
    ),
    Y && !d && /* @__PURE__ */ X(
      "div",
      {
        "data-canvas-color-popover": !0,
        className: `absolute left-0 z-50 p-2 rounded-xl border shadow-xl ${o ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`,
        style: { top: N.placement === "above" ? "100%" : void 0, bottom: N.placement === "below" ? "100%" : void 0 },
        children: /* @__PURE__ */ X("div", { className: "canvas-color-presets", "aria-label": "기본 색상", style: { width: 180 }, children: Cn.map(($) => {
          const L = H === $;
          return /* @__PURE__ */ X(
            "button",
            {
              type: "button",
              title: yt[$].label,
              "aria-label": `색 ${yt[$].label}`,
              "aria-pressed": L,
              onClick: () => O($),
              className: "canvas-color-preset",
              style: {
                background: yt[$].bg,
                borderColor: yt[$].border,
                ...L ? vr(yt[$].border, o) : {}
              }
            },
            $
          );
        }) })
      }
    )
  ] }), P = b && /* @__PURE__ */ U("div", { className: "relative", children: [
    /* @__PURE__ */ X(
      "button",
      {
        type: "button",
        title: "정렬",
        "aria-label": "정렬",
        onClick: () => D(($) => !$),
        className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${F}`,
        children: /* @__PURE__ */ X(Zo, { className: "w-4 h-4" })
      }
    ),
    T && /* @__PURE__ */ X(
      "div",
      {
        "data-canvas-align-popover": !0,
        className: `absolute left-0 z-50 p-2 rounded-xl border shadow-xl ${o ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`,
        style: { top: N.placement === "above" ? "100%" : void 0, bottom: N.placement === "below" ? "100%" : void 0 },
        children: /* @__PURE__ */ U("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: [
          /* @__PURE__ */ X("div", { style: { display: "flex", gap: 4 }, children: $o.slice(0, 3).map(({ mode: $, Icon: L, label: B }) => /* @__PURE__ */ X(
            "button",
            {
              type: "button",
              title: B,
              "aria-label": B,
              onClick: () => {
                e.alignSelected($), D(!1);
              },
              className: `w-8 h-8 rounded-md flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${F}`,
              children: /* @__PURE__ */ X(L, { className: "w-4 h-4" })
            },
            $
          )) }),
          /* @__PURE__ */ X("div", { style: { display: "flex", gap: 4 }, children: $o.slice(3).map(({ mode: $, Icon: L, label: B }) => /* @__PURE__ */ X(
            "button",
            {
              type: "button",
              title: B,
              "aria-label": B,
              onClick: () => {
                e.alignSelected($), D(!1);
              },
              className: `w-8 h-8 rounded-md flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${F}`,
              children: /* @__PURE__ */ X(L, { className: "w-4 h-4" })
            },
            $
          )) }),
          /* @__PURE__ */ X("div", { style: { display: "flex", gap: 4 }, children: Ec.map(({ mode: $, Icon: L, label: B }) => /* @__PURE__ */ X(
            "button",
            {
              type: "button",
              title: B,
              "aria-label": B,
              disabled: !k,
              onClick: () => {
                e.distributeSelected($), D(!1);
              },
              className: `w-8 h-8 rounded-md flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${F}`,
              children: /* @__PURE__ */ X(L, { className: "w-4 h-4" })
            },
            $
          )) })
        ] })
      }
    )
  ] }), G = S && /* @__PURE__ */ X(Et, { children: Yc.map(($) => Z(
    String($),
    `굵기 ${$}`,
    () => a({ strokeWidth: $ }),
    ft === $,
    d
  )) });
  return /* @__PURE__ */ X(
    "div",
    {
      ref: v,
      "data-canvas-floating-bar": !0,
      role: "toolbar",
      "aria-label": "선택 개체 도구",
      className: `absolute z-40 pointer-events-auto flex items-center gap-1 px-1 rounded-xl border shadow-xl backdrop-blur-sm ${o ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-200 text-slate-700"}`,
      style: { left: N.left, top: N.top },
      onPointerDown: ($) => {
        $.stopPropagation();
        const L = $.target instanceof Element ? $.target : null;
        L != null && L.closest("input, select, textarea") || $.preventDefault();
      },
      onClick: ($) => $.stopPropagation(),
      children: d ? /* @__PURE__ */ U(Et, { children: [
        W("잠금 해제", e.toggleLocked, Ur),
        E,
        W("복제", () => {
        }, dr, { disabled: !0 }),
        W("자세한 설정", () => {
        }, Rr, { disabled: !0 })
      ] }) : /* @__PURE__ */ U(Et, { children: [
        E,
        P,
        I && /* @__PURE__ */ U(Et, { children: [
          Z("−", "글씨 작게", () => a({ fontSize: Math.max(8, q - 2) })),
          /* @__PURE__ */ X("span", { className: "w-8 text-center text-xs font-semibold tabular-nums", children: q }),
          Z("＋", "글씨 크게", () => a({ fontSize: Math.min(96, q + 2) })),
          [
            ["left", Ho, "왼쪽 정렬"],
            ["center", Bo, "가운데 정렬"],
            ["right", Ko, "오른쪽 정렬"]
          ].map(([$, L, B]) => /* @__PURE__ */ X(
            "button",
            {
              type: "button",
              title: B,
              "aria-label": B,
              onClick: () => a({ textAlign: $ }),
              className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${Ht(l) === $ ? "bg-blue-600 text-white" : F}`,
              children: /* @__PURE__ */ X(L, { className: "w-4 h-4" })
            },
            $
          ))
        ] }),
        K && /* @__PURE__ */ U(Et, { children: [
          Z("직선", "직선", () => a({ routing: "straight", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), ct === "straight"),
          Z("곡선", "곡선", () => a({ routing: "curved", bend: K.bend || 60, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), ct === "curved"),
          Z("꺾임", "꺾임", () => a({ routing: "orthogonal", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), ct === "orthogonal"),
          Z(
            Q === "none" ? "○" : Q === "dot" ? "●" : "◀",
            "시작점 표식",
            () => a({ arrowStart: Q === "none" ? "arrow" : Q === "arrow" ? "dot" : "none" }),
            Q !== "none"
          ),
          Z(
            it === "none" ? "○" : it === "dot" ? "●" : "▶",
            "끝점 표식",
            () => a({ arrowEnd: it === "arrow" ? "dot" : it === "dot" ? "none" : "arrow" }),
            it !== "none"
          )
        ] }),
        G,
        m && t.length > 0 && t.every(($) => $.type === "draw") && W(p ? "글자로 변환 중…" : "글자로 변환", m, rs, { disabled: p }),
        W(d ? "잠금 해제" : "잠금", e.toggleLocked, d ? Ur : Uo),
        W("복제", e.duplicateSelected, dr),
        u && W(y ? "이미지 만드는 중…" : "이미지로 저장", u, os, { disabled: y }),
        h && W("이미지로 복사", h, is),
        W("앞으로", () => e.reorderSelected("forward"), Go),
        W("뒤로", () => e.reorderSelected("backward"), Vo),
        g && W("그룹", e.group, jo),
        /* @__PURE__ */ X(
          "button",
          {
            type: "button",
            title: "삭제",
            "aria-label": "삭제",
            "data-canvas-floating-delete": "true",
            onClick: e.deleteSelected,
            className: "w-10 h-10 rounded-lg flex items-center justify-center transition-colors text-rose-500 hover:bg-rose-500/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600",
            children: /* @__PURE__ */ X(Ro, { className: "w-4 h-4" })
          }
        ),
        W("자세한 설정", s, Rr)
      ] })
    }
  );
}
function Lc({ isDarkMode: t, onExit: e }) {
  return /* @__PURE__ */ U(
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
        /* @__PURE__ */ X(as, { "aria-hidden": "true", className: "h-4 w-4" }),
        /* @__PURE__ */ X("span", { children: "펜 모드 종료" })
      ]
    }
  );
}
function ir(t) {
  const e = t.closest("[data-canvas-board-id]");
  return (e == null ? void 0 : e.getAttribute("data-canvas-pen-mode")) === "true" || ["draw", "highlighter", "eraser"].includes((e == null ? void 0 : e.getAttribute("data-canvas-active-tool")) ?? "");
}
function Dc({ category: t, onCommit: e }) {
  const [n, r] = ut(!1), o = st(null);
  return Xt(() => {
    var i;
    n && ((i = o.current) == null || i.focus());
  }, [n]), /* @__PURE__ */ U(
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
function Fc({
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
  const p = "canvas-rich-text w-full h-full outline-none whitespace-pre-wrap break-words overflow-hidden", u = (h, v) => /* @__PURE__ */ X(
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
      onDoubleClick: (x) => x.stopPropagation(),
      onKeyDown: i,
      className: `${p} ${h}`,
      style: v
    },
    "canvas-editor"
  );
  return { renderEditor: u, renderShapeBody: (h) => {
    const v = yt[h.color ?? "blue"], x = e === h.id, w = Xn(h);
    if (h.type === "frame") {
      const k = h.strokeWidth ?? 2;
      return /* @__PURE__ */ X(
        "div",
        {
          "data-canvas-stroke-width": k,
          className: "w-full h-full rounded",
          style: { border: `${k / t.z}px solid ${n ? rt.slate600 : rt.slate400}` },
          children: /* @__PURE__ */ X(
            "div",
            {
              "data-canvas-frame-label": h.id,
              className: "absolute font-semibold",
              style: {
                top: -22 / t.z,
                left: 0,
                fontSize: 13 / t.z,
                color: n ? rt.slate400 : rt.muted
              },
              children: x ? u("", { fontSize: 13 / t.z }) : Oe(h) || "프레임"
            }
          )
        }
      );
    }
    if (h.type === "note") {
      const k = ki(h);
      return /* @__PURE__ */ X(
        "div",
        {
          className: "w-full h-full flex items-center p-3",
          style: {
            background: De(h),
            color: v.text,
            borderRadius: 2,
            boxShadow: `0 ${3 / t.z}px ${10 / t.z}px rgba(15,23,42,0.18)`
          },
          children: x ? u("font-medium", { color: me(h), fontSize: k, fontFamily: Dt(h), textAlign: Ht(h) }) : w ? /* @__PURE__ */ X("div", { "data-canvas-text-view": !0, className: "canvas-rich-text w-full font-medium whitespace-pre-wrap break-words overflow-hidden", style: { maxHeight: "100%", color: me(h), fontSize: k, fontFamily: Dt(h), textAlign: Ht(h) }, dangerouslySetInnerHTML: { __html: w } }, "canvas-view") : /* @__PURE__ */ X("div", { "data-canvas-text-view": !0, className: "canvas-rich-text w-full font-medium whitespace-pre-wrap break-words overflow-hidden", style: { color: me(h), fontSize: k, fontFamily: Dt(h), textAlign: Ht(h) }, children: /* @__PURE__ */ X("span", { className: "opacity-40", children: "메모 입력..." }) }, "canvas-view")
        }
      );
    }
    if (h.type === "card") {
      const k = h.cardStyle === "glass";
      return Xr(h) && m && !x ? /* @__PURE__ */ X("div", { className: "w-full h-full overflow-hidden rounded-2xl", "data-canvas-diagram": !0, children: m(h) }) : /* @__PURE__ */ U(
        "div",
        {
          className: "w-full h-full flex flex-col p-4 rounded-2xl text-white overflow-hidden",
          style: {
            background: k ? rt.glassFill : h.fillColor ?? rt.slateCard,
            backdropFilter: k ? "blur(12px)" : void 0,
            WebkitBackdropFilter: k ? "blur(12px)" : void 0,
            border: `1px solid ${k ? rt.glassBorder : rt.darkBorder}`,
            boxShadow: k ? rt.glassShadow : rt.cardShadow
          },
          children: [
            /* @__PURE__ */ X(
              Dc,
              {
                category: h.category,
                onCommit: (I) => {
                  a((S) => S.map((M) => M.id === h.id ? { ...M, category: I } : M)), s();
                }
              }
            ),
            x ? u("flex-1 font-medium", { color: h.textColor ?? rt.white, fontSize: Bt(h), fontFamily: Dt(h), textAlign: Ht(h) }) : /* @__PURE__ */ X("div", { "data-canvas-text-view": !0, className: "canvas-rich-text flex-1 font-medium break-words overflow-hidden", style: { color: h.textColor ?? rt.white, fontSize: Bt(h), fontFamily: Dt(h), textAlign: Ht(h) }, dangerouslySetInnerHTML: { __html: w } }, "canvas-view"),
            /* @__PURE__ */ U("div", { className: "text-[11px] text-slate-300 border-t border-white/10 pt-2 mt-1", children: [
              "• Type: ",
              h.category || "Entity"
            ] })
          ]
        }
      );
    }
    if (h.type === "text") {
      const k = n ? "text-slate-100" : "text-slate-900", I = {
        className: `canvas-rich-text w-full h-full font-medium whitespace-pre-wrap break-words ${k}`,
        style: { color: h.textColor, fontSize: Bt(h), fontFamily: Dt(h), textAlign: Ht(h) }
      };
      return x ? u(`font-medium ${k}`, I.style) : w ? /* @__PURE__ */ X(
        "div",
        {
          "data-canvas-text-view": !0,
          ...I,
          dangerouslySetInnerHTML: { __html: w }
        },
        "canvas-view"
      ) : /* @__PURE__ */ X("div", { "data-canvas-text-view": !0, ...I, children: /* @__PURE__ */ X("span", { className: "opacity-40", children: "텍스트 입력..." }) }, "canvas-view");
    }
    if (h.type === "image") {
      const k = pr(h.src);
      return k ? /* @__PURE__ */ X(
        "img",
        {
          src: k,
          alt: h.fileName || "캔버스 이미지",
          className: "w-full h-full object-contain pointer-events-none rounded-lg",
          draggable: !1
        }
      ) : null;
    }
    const d = De(h), c = ci(h), l = me(h);
    if (h.type === "triangle" || h.type === "diamond" || h.type === "hexagon" || h.type === "star") {
      const k = h.strokeWidth ?? 2;
      return /* @__PURE__ */ U("div", { className: "relative w-full h-full", children: [
        /* @__PURE__ */ X("svg", { className: "absolute inset-0 w-full h-full pointer-events-none", viewBox: `0 0 ${h.w} ${h.h}`, preserveAspectRatio: "none", children: /* @__PURE__ */ X("polygon", { "data-canvas-stroke-width": k, points: li(h.type, h.w, h.h), fill: d, stroke: c, strokeWidth: k / t.z, strokeLinejoin: "round" }) }),
        /* @__PURE__ */ X("div", { className: "absolute inset-0 flex items-center justify-center p-3", style: { color: l }, children: x ? u("font-medium", { color: l, fontSize: Bt(h), fontFamily: Dt(h), textAlign: Ht(h) }) : /* @__PURE__ */ X("div", { "data-canvas-text-view": !0, className: "canvas-rich-text font-medium whitespace-pre-wrap break-words overflow-hidden", style: { fontSize: Bt(h), fontFamily: Dt(h), textAlign: Ht(h) }, dangerouslySetInnerHTML: { __html: w } }, "canvas-view") })
      ] });
    }
    const f = pr(h.src), b = h.type === "rect" || h.type === "ellipse" ? h.strokeWidth ?? 2 : 2;
    return /* @__PURE__ */ X(
      "div",
      {
        "data-canvas-stroke-width": b,
        className: `w-full h-full flex items-center justify-center p-3 ${h.type === "ellipse" ? "rounded-full" : "rounded-xl"}`,
        style: { background: d, border: `${b / t.z}px solid ${c}`, color: l },
        children: x ? u("font-medium", { color: l, fontSize: Bt(h), fontFamily: Dt(h), textAlign: Ht(h) }) : /* @__PURE__ */ U("div", { "data-canvas-text-view": !0, className: "canvas-rich-text font-medium whitespace-pre-wrap break-words overflow-hidden", style: { fontSize: Bt(h), fontFamily: Dt(h), textAlign: Ht(h) }, children: [
          /* @__PURE__ */ X("div", { dangerouslySetInnerHTML: { __html: w } }),
          f && /* @__PURE__ */ X(
            "a",
            {
              href: f,
              target: "_blank",
              rel: "noreferrer",
              onPointerDown: (k) => k.stopPropagation(),
              className: "block mt-1 text-[11px] underline opacity-70",
              children: "파일 열기"
            }
          )
        ] }, "canvas-view")
      }
    );
  } };
}
function Oc({
  containerRef: t,
  shapesRef: e,
  shapes: n,
  camera: r,
  selected: o,
  editingId: i,
  boardIdentity: a
}) {
  const [s, m] = ut({ width: 0, height: 0 });
  Xt(() => {
    const x = t.current;
    if (!x) return;
    let w = -1, d = -1;
    const c = (g = x.clientWidth, f = x.clientHeight) => {
      g === w && f === d || (w = g, d = f, m({ width: g, height: f }));
    };
    if (c(), typeof ResizeObserver < "u") {
      const g = new ResizeObserver((f) => {
        var k;
        const b = (k = f[0]) == null ? void 0 : k.contentRect;
        c((b == null ? void 0 : b.width) ?? x.clientWidth, (b == null ? void 0 : b.height) ?? x.clientHeight);
      });
      return g.observe(x), () => g.disconnect();
    }
    const l = () => c();
    return window.addEventListener("resize", l), () => window.removeEventListener("resize", l);
  }, [a, t]);
  const p = ne(() => new Map(n.map((x) => [x.id, x])), [n]), u = n, y = ne(() => {
    if (!t.current || s.width <= 0 || s.height <= 0) return null;
    const x = 200 / r.z;
    return {
      minX: r.x - x,
      minY: r.y - x,
      maxX: r.x + s.width / r.z + x,
      maxY: r.y + s.height / r.z + x
    };
  }, [r, t, s]), h = $t((x) => {
    if (!y) return !1;
    if (x.id === i || o.has(x.id)) return !0;
    if (x.type === "arrow") {
      const d = qt(x, p, e.current), l = (d.routing === "orthogonal" ? d.pathPoints : null) ?? [d.start, d.end], g = Math.min(...l.map((I) => I.x)), f = Math.max(...l.map((I) => I.x)), b = Math.min(...l.map((I) => I.y)), k = Math.max(...l.map((I) => I.y));
      return f >= y.minX && g <= y.maxX && k >= y.minY && b <= y.maxY;
    }
    const w = bt(x);
    return w.maxX >= y.minX && w.minX <= y.maxX && w.maxY >= y.minY && w.minY <= y.maxY;
  }, [i, o, p, e, y]), v = ne(
    () => u.filter(h),
    [h, u]
  );
  return { shapeById: p, visiblePaintOrder: v };
}
function Wc({
  editorRef: t,
  editingId: e,
  setShapes: n,
  setAnnouncement: r,
  onDirty: o,
  patchSelected: i
}) {
  const a = $t(() => {
    const v = t.current;
    if (!v || !e) return;
    let x;
    try {
      x = In(v.innerHTML);
    } catch {
      r("입력 내용이 너무 깊거나 깁니다. 일부 내용을 줄인 뒤 다시 시도해 주세요.");
      return;
    }
    const w = v.scrollHeight;
    n((d) => d.map((c) => {
      if (c.id !== e) return c;
      const l = Xr(c) ? { ...c, text: Oe({ ...c, html: x, text: void 0 }), html: void 0 } : { ...c, html: x, text: void 0 };
      if (c.type === "text")
        return c.manualSize ? l : { ...l, ...cc(v, c) };
      if (c.type === "arrow") return l;
      const g = c.type === "note" ? 32 : c.type === "card" ? 96 : (
        // category header + type footer
        (c.type === "frame", 24)
      );
      if (c.type === "note" && ki(l) > wi) return l;
      const f = Math.max(c.h, w + g);
      return { ...l, h: f };
    })), o();
  }, [e, o]), s = (v) => {
    var x;
    (x = t.current) == null || x.focus(), document.execCommand("styleWithCSS", !1, "false"), document.execCommand(v), a();
  }, m = () => {
    var d;
    const v = (d = window.getSelection()) == null ? void 0 : d.anchorNode, x = v instanceof Element ? v : v == null ? void 0 : v.parentElement, w = x == null ? void 0 : x.closest("ul, ol");
    return w instanceof HTMLElement ? w : null;
  }, p = (v, x, w) => {
    const d = document.createElement(x);
    for (; v.firstChild; ) d.append(v.firstChild);
    return v.replaceWith(d), d;
  }, u = (v) => {
    const x = t.current;
    if (!x) return;
    x.focus();
    const w = m();
    if (v === "number")
      if ((w == null ? void 0 : w.tagName) === "OL")
        w.removeAttribute("data-list-style");
      else if ((w == null ? void 0 : w.tagName) === "UL")
        p(w, "ol");
      else {
        document.execCommand("insertOrderedList");
        const d = m();
        d == null || d.removeAttribute("data-list-style");
      }
    else if ((w == null ? void 0 : w.tagName) === "UL") {
      const d = w.dataset.listStyle;
      v === d ? document.execCommand("insertUnorderedList") : w.dataset.listStyle = v;
    } else {
      (w == null ? void 0 : w.tagName) === "OL" && document.execCommand("insertOrderedList"), document.execCommand("insertUnorderedList");
      const d = m();
      d && (d.dataset.listStyle = v);
    }
    a();
  };
  return { commitEditorHtml: a, applyFormat: s, applyList: u, onEditorKeyDown: (v) => {
    if (v.key === "Tab") {
      v.preventDefault(), document.execCommand(v.shiftKey ? "outdent" : "indent"), a();
      return;
    }
    if (v.key === " ") {
      const x = window.getSelection();
      if (x && x.isCollapsed && x.anchorNode) {
        const w = x.anchorNode, d = w.textContent || "", c = x.anchorOffset, l = d.slice(0, c).trim();
        if (!m()) {
          if (l === "-" || l === "–") {
            v.preventDefault(), w.textContent = d.slice(c), u("dash");
            return;
          }
          if (l === "*") {
            v.preventDefault(), w.textContent = d.slice(c), u("bullet");
            return;
          }
          if (l === "1.") {
            v.preventDefault(), w.textContent = d.slice(c), u("number");
            return;
          }
        }
      }
    }
  }, applyCustomFontFamily: (v) => {
    const x = yi(v);
    if (!x) {
      i({
        fontFamily: "sans",
        customFontFamily: void 0
      });
      return;
    }
    i({
      fontFamily: "custom",
      customFontFamily: x
    });
  } };
}
const Io = "chois_canvas_ink_style", Co = "chois_canvas_object_snap", Xo = "chois_canvas_show_grid", zo = "chois_canvas_show_minimap", Ii = "chois_canvas_eraser", Yo = "chois_canvas_hold_to_shape";
function _c() {
  try {
    const t = Ee(Ii);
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
function Ac(t) {
  const [e, n] = ut(() => Ee(Io) === "smoothed" ? "smoothed" : "raw"), [r, o] = ut(() => Ee(Co) !== "false"), [i, a] = ut(() => Ee(Xo) !== "false"), [s, m] = ut(() => Ee(zo) !== "false"), p = t.drawInkStyle ?? e, u = t.objectSnapEnabled ?? r, y = t.showGrid ?? i, h = t.showMinimap ?? s;
  Xt(() => Ne(Io, p), [p]), Xt(() => Ne(Co, String(u)), [u]), Xt(() => Ne(Xo, String(y)), [y]), Xt(() => Ne(zo, String(h)), [h]);
  const [v, x] = ut(() => Ee(Yo) !== "false");
  Xt(() => Ne(Yo, String(v)), [v]);
  const [w, d] = ut(_c);
  return Xt(() => Ne(Ii, JSON.stringify(w)), [w]), {
    drawInkStyle: p,
    objectSnapEnabled: u,
    showGrid: y,
    minimapEnabled: h,
    eraserSettings: w,
    holdToShape: v,
    selectInkStyle: (k) => {
      var I;
      t.drawInkStyle === void 0 && n(k), (I = t.onDrawInkStyleChange) == null || I.call(t, k);
    },
    selectObjectSnap: (k) => {
      var I;
      t.objectSnapEnabled === void 0 && o(k), (I = t.onObjectSnapEnabledChange) == null || I.call(t, k);
    },
    selectShowGrid: (k) => {
      var I;
      t.showGrid === void 0 && a(k), (I = t.onShowGridChange) == null || I.call(t, k);
    },
    selectMinimap: (k) => {
      var I;
      t.showMinimap === void 0 && m(k), (I = t.onShowMinimapChange) == null || I.call(t, k);
    },
    selectEraserSettings: (k) => d((I) => ({ ...I, ...k })),
    selectHoldToShape: x
  };
}
const Ci = "chois_canvas_pen_memory", Hc = [2, 4, 6, 8], Bc = /^#[0-9a-f]{6}$/i, ar = {
  pen: { color: "ink", strokeWidth: 4 },
  highlighter: { color: "yellow", strokeWidth: 4 }
};
function No(t, e) {
  if (typeof t != "object" || t === null) return e;
  const n = t, r = typeof n.color == "string" && Cn.includes(n.color) ? n.color : e.color, o = Hc.includes(n.strokeWidth) ? n.strokeWidth : e.strokeWidth, i = typeof n.customColor == "string" && Bc.test(n.customColor) ? n.customColor : void 0;
  return i ? { color: r, customColor: i, strokeWidth: o } : { color: r, strokeWidth: o };
}
function Kc(t) {
  const e = t ? {
    pen: { ...ar.pen, strokeWidth: t },
    highlighter: { ...ar.highlighter, strokeWidth: t }
  } : ar;
  try {
    if (typeof window > "u") return e;
    const n = window.localStorage.getItem(Ci);
    if (!n) return e;
    const r = JSON.parse(n);
    return { pen: No(r.pen, e.pen), highlighter: No(r.highlighter, e.highlighter) };
  } catch {
    return e;
  }
}
function jc(t) {
  try {
    typeof window < "u" && window.localStorage.setItem(Ci, JSON.stringify(t));
  } catch {
  }
}
function Uc({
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
  const p = st(null), u = st(null), [y, h] = ut([]), v = i !== void 0 && a !== void 0, x = st(/* @__PURE__ */ new WeakMap()), w = ne(() => {
    const j = x.current;
    return (v ? i ?? [] : y).map((J) => {
      let at = j.get(J);
      return at === void 0 && (at = Je(J), j.set(J, at)), at;
    }).filter((J) => J !== null);
  }, [v, i, y]), d = st(a);
  d.current = a;
  const c = $t((j) => {
    const J = d.current;
    if (!J) {
      h(j);
      return;
    }
    J(typeof j == "function" ? j : () => j);
  }, []), [l, g] = ut({ x: -400, y: -300, z: 1 }), [f, b] = ut(/* @__PURE__ */ new Set()), [k, I] = ut(null), [S, M] = ut({ kind: "none" }), [z, N] = ut(!1), [Y, C] = ut([]), [T, D] = ut(""), [F, W] = ut(!1), [Z, O] = ut(null), [A, H] = ut(!1), [R, q] = ut(n ?? r ?? "blue"), K = n ?? R, Q = st(o);
  Q.current = o;
  const it = $t((j) => {
    q((J) => {
      var xt;
      const at = typeof j == "function" ? j(J) : j;
      return (xt = Q.current) == null || xt.call(Q, at), at;
    });
  }, []), [ct, tt] = ut(gn), ft = st(K);
  ft.current = K;
  const E = st([]), P = st([]), G = st(null), $ = st(/* @__PURE__ */ new Map()), L = st(null), B = st(null), lt = st([]), kt = st(/* @__PURE__ */ new Set()), ht = st(w), ot = st(l), gt = st(e), et = st(f), Ft = st(k), ve = st(!1);
  ht.current = w, ot.current = l, gt.current = e, et.current = f, Ft.current = k;
  const $e = $t((j) => {
    var J;
    ve.current = j, j && typeof window < "u" && ((J = window.getSelection()) == null || J.removeAllRanges()), H(j);
  }, []), [zt] = ut(() => Kc(m)), [vt, Ie] = ut(zt.pen.color), [se, It] = ut(zt.highlighter.color), Nt = e === "highlighter" ? se : vt, Ot = st(Nt);
  Ot.current = Nt;
  const [Yt, oe] = ut(zt.pen.customColor), [Wt, Ce] = ut(zt.highlighter.customColor), [St, jt] = ut(zt.pen.strokeWidth), [Ut, ce] = ut(zt.highlighter.strokeWidth), Pn = e === "highlighter" ? Ut : St, en = $t((j) => {
    gt.current === "highlighter" ? ce(j) : jt(j);
  }, []);
  Xt(() => {
    jc({
      pen: { color: vt, ...Yt ? { customColor: Yt } : {}, strokeWidth: St },
      highlighter: {
        color: se,
        ...Wt ? { customColor: Wt } : {},
        strokeWidth: Ut
      }
    });
  }, [vt, Yt, St, se, Wt, Ut]);
  const le = e === "highlighter" ? Wt : Yt, Xe = st(le);
  Xe.current = le;
  const En = $t((j) => {
    gt.current === "highlighter" ? (It(j), Ce(void 0)) : (Ie(j), oe(void 0));
  }, []), ze = $t((j) => {
    gt.current === "highlighter" ? Ce(j) : oe(j);
  }, []), nn = st({ kind: "none" }), We = $t((j) => {
    nn.current = j, M(j);
  }, []), Zt = $t((j) => {
    et.current = j, b(j);
  }, []);
  ee(() => {
    var J;
    const j = /* @__PURE__ */ new Set();
    et.current = j, Ft.current = null, $.current.clear(), E.current = [], P.current = [], G.current = null, B.current = null, lt.current = [], kt.current.clear(), ve.current = !1, We({ kind: "none" }), b(j), I(null), N(!1), C([]), O(null), H(!1), D(""), (J = p.current) == null || J.focus();
  }, [We, t]), Xt(() => {
    let j = !1;
    const J = () => {
      const xt = ec();
      j || tt(xt);
    };
    if (J(), typeof document > "u" || !("fonts" in document)) return;
    const at = () => J();
    return document.fonts.addEventListener("loadingdone", at), () => {
      j = !0, document.fonts.removeEventListener("loadingdone", at);
    };
  }, [t]);
  const _e = (k ? w.find((j) => j.id === k) : void 0) !== void 0;
  ee(() => {
    if (!k || !_e) return;
    const j = () => {
      const at = u.current, xt = ht.current.find((Fn) => Fn.id === k);
      if (!at || !xt || (at.dataset.seeded !== k && (at.innerHTML = Xn(xt), at.dataset.seeded = k), document.activeElement === at)) return;
      at.focus();
      const ie = document.createRange();
      ie.selectNodeContents(at), ie.collapse(!1);
      const Vt = window.getSelection();
      Vt == null || Vt.removeAllRanges(), Vt == null || Vt.addRange(ie);
    };
    j();
    const J = requestAnimationFrame(j);
    return () => cancelAnimationFrame(J);
  }, [k, _e]);
  const Ae = $t((j) => {
    c((J) => {
      const at = typeof j == "function" ? j(J) : j;
      return E.current.push(J), E.current.length > 100 && E.current.shift(), P.current = [], at;
    }), s();
  }, [s]), Tn = $t((j) => {
    if (j.length === 0) return;
    let J = ht.current;
    for (const at of j)
      E.current.push(J), J = [...J, at];
    E.current.length > 100 && E.current.splice(0, E.current.length - 100), P.current = [], c((at) => [...at, ...j]), s();
  }, [s, c]), Ln = $t((j) => {
    const J = new Set(ht.current.filter((at) => !at.locked && j.has(at.id)).map((at) => at.id));
    return J.size === 0 ? !1 : (Ae((at) => at.filter((xt) => J.has(xt.id) || xt.parentId && J.has(xt.parentId) ? !1 : xt.type !== "arrow" ? !0 : !(xt.fromId && J.has(xt.fromId)) && !(xt.toId && J.has(xt.toId)))), Zt(/* @__PURE__ */ new Set()), D(`${J.size}개 삭제됨`), !0);
  }, [Ae, Zt]), rn = $t(() => {
    G.current = ht.current;
  }, []), on = $t(() => {
    const j = G.current;
    G.current = null, !(!j || j === ht.current) && (E.current.push(j), E.current.length > 100 && E.current.shift(), P.current = [], s());
  }, [s]), Dn = $t(() => {
    const j = G.current;
    G.current = null, !(!j || j === ht.current) && (ht.current = j, c(j));
  }, [c]), an = $t((j, J) => {
    var ie;
    const at = (ie = p.current) == null ? void 0 : ie.getBoundingClientRect(), xt = ot.current;
    return at ? { x: (j - at.left) / xt.z + xt.x, y: (J - at.top) / xt.z + xt.y } : { x: 0, y: 0 };
  }, []), mt = $t(() => {
    var at;
    const j = (at = p.current) == null ? void 0 : at.getBoundingClientRect(), J = ot.current;
    return j ? { x: J.x + j.width / 2 / J.z, y: J.y + j.height / 2 / J.z } : { x: 0, y: 0 };
  }, []), ue = $t((j) => {
    const J = new Set(ht.current.filter((xt) => j.has(xt.id) && xt.groupId).map((xt) => xt.groupId));
    if (J.size === 0) return j;
    const at = new Set(j);
    for (const xt of ht.current) xt.groupId && J.has(xt.groupId) && at.add(xt.id);
    return at;
  }, []);
  return {
    containerRef: p,
    editorRef: u,
    localShapes: y,
    setLocalShapes: h,
    controlled: v,
    shapes: w,
    setShapes: c,
    camera: l,
    setCamera: g,
    cameraRef: ot,
    selected: f,
    setSelected: b,
    selectedRef: et,
    editingId: k,
    setEditingId: I,
    editingIdRef: Ft,
    interaction: S,
    interactionRef: nn,
    applyInteraction: We,
    isSpaceDown: z,
    setIsSpaceDown: N,
    guides: Y,
    setGuides: C,
    announcement: T,
    setAnnouncement: D,
    showInspectorPalette: F,
    setShowInspectorPalette: W,
    eraserPos: Z,
    setEraserPos: O,
    isPenMode: A,
    setIsPenMode: $e,
    penModeRef: ve,
    activeColor: K,
    setActiveColor: it,
    activeColorRef: ft,
    drawColor: Nt,
    setDrawColor: En,
    drawColorRef: Ot,
    drawCustomColor: le,
    setDrawCustomColor: ze,
    drawCustomColorRef: Xe,
    drawStrokeWidth: Pn,
    setDrawStrokeWidth: en,
    installedFontFamilies: ct,
    pointers: $,
    past: E,
    future: P,
    selectNow: Zt,
    commit: Ae,
    deleteSelection: Ln,
    beginHistory: rn,
    endHistory: on,
    cancelHistory: Dn,
    toPage: an,
    viewportCentre: mt,
    expandToGroups: ue,
    toolRef: gt,
    shapesRef: ht,
    liveStrokeCanvasRef: L,
    activeDrawRef: B,
    pendingDrawsRef: lt,
    queuedDrawIdsRef: kt,
    commitDrawBatch: Tn
  };
}
function Rc({
  containerRef: t,
  camera: e,
  interactionRef: n,
  toolRef: r,
  pointers: o,
  shapesRef: i,
  setCamera: a,
  minZoom: s,
  maxZoom: m,
  shapes: p,
  selected: u,
  editingId: y,
  textualTypes: h,
  onZoomChange: v,
  onSelectionChange: x,
  onLocalCursor: w,
  toPage: d
}) {
  Xt(() => {
    v == null || v(e.z);
  }, [e.z, v]), Xt(() => {
    const M = t.current;
    if (!M) return;
    const z = (N) => {
      if (N.preventDefault(), N.ctrlKey || N.metaKey) {
        const Y = M.getBoundingClientRect();
        a((C) => {
          const T = Math.min(m, Math.max(s, C.z * Math.exp(-N.deltaY * 0.01))), D = N.clientX - Y.left, F = N.clientY - Y.top;
          return { x: C.x + D / C.z - D / T, y: C.y + F / C.z - F / T, z: T };
        });
      } else
        a((Y) => ({ ...Y, x: Y.x + N.deltaX / Y.z, y: Y.y + N.deltaY / Y.z }));
    };
    return M.addEventListener("wheel", z, { passive: !1 }), () => M.removeEventListener("wheel", z);
  }, [t, m, s, a]);
  const c = ne(() => {
    const M = p.filter((z) => u.has(z.id));
    return {
      count: M.length,
      canGroup: M.length > 1,
      canUngroup: M.some((z) => !!z.groupId),
      isTextual: M.length === 1 && h.includes(M[0].type),
      selectedIds: M.map((z) => z.id)
    };
  }, [u, p, h]);
  Xt(() => {
    x == null || x(c);
  }, [x, c]);
  const l = ne(() => {
    if (y) {
      const z = p.find((N) => N.id === y);
      return z && z.type !== "image" && z.type !== "draw" ? [z] : [];
    }
    const M = p.filter((z) => u.has(z.id));
    return M.length === 1, M;
  }, [y, u, p]), g = ne(() => l.length === 0 ? null : l[0] ?? null, [l]), f = st(0), [b, k] = ut(null);
  return { selectionInfo: c, inspectorSelection: l, inspectorShape: g, hoveredShapeId: b, onContainerPointerMove: (M) => {
    if (r.current === "select" && n.current.kind === "none" && o.current.size === 0 && M.pointerType !== "touch") {
      const z = d(M.clientX, M.clientY), N = i.current, Y = new Map(N.map((D) => [D.id, D])), C = [...N].reverse().find((D) => kn.includes(D.type) && Le(D, z.x, z.y, e.z, Y, N)), T = (C == null ? void 0 : C.id) ?? null;
      T !== b && k(T);
    } else b !== null && k(null);
    if (w) {
      const z = performance.now();
      if (z - f.current < 60) return;
      f.current = z, w(d(M.clientX, M.clientY));
    }
  }, onContainerPointerLeave: () => {
    b !== null && k(null), w == null || w(null);
  } };
}
function Mn(t, e) {
  const n = new Set(e);
  for (const r of t) r.parentId && e.has(r.parentId) && n.add(r.id);
  return n;
}
const Nn = (t) => ({ x: t.x + t.w / 2, y: t.y + t.h / 2 });
function Gc(t) {
  const e = [t.x, t.x + t.w], n = [t.y, t.y + t.h], r = t.rotation ?? 0;
  if (!r) return { minX: Math.min(...e), minY: Math.min(...n), maxX: Math.max(...e), maxY: Math.max(...n) };
  const o = Nn(t), i = Math.cos(r), a = Math.sin(r), s = [[e[0], n[0]], [e[1], n[0]], [e[1], n[1]], [e[0], n[1]]].map(([m, p]) => Te({ x: m, y: p }, o, i, a));
  return {
    minX: Math.min(...s.map((m) => m.x)),
    minY: Math.min(...s.map((m) => m.y)),
    maxX: Math.max(...s.map((m) => m.x)),
    maxY: Math.max(...s.map((m) => m.y))
  };
}
const Te = (t, e, n, r) => {
  const o = t.x - e.x, i = t.y - e.y;
  return { x: e.x + o * n - i * r, y: e.y + o * r + i * n };
}, yr = (t) => t.type === "draw" || t.type === "arrow";
function Xi(t, e) {
  const n = t.filter((o) => e.has(o.id));
  if (n.length === 0) return null;
  if (n.length === 1 && !yr(n[0])) return Nn(n[0]);
  const r = n.map(Gc).reduce((o, i) => ({
    minX: Math.min(o.minX, i.minX),
    minY: Math.min(o.minY, i.minY),
    maxX: Math.max(o.maxX, i.maxX),
    maxY: Math.max(o.maxY, i.maxY)
  }));
  return { x: (r.minX + r.maxX) / 2, y: (r.minY + r.maxY) / 2 };
}
function br(t, e, n, r) {
  const o = Mn(t, e), i = Math.cos(n), a = Math.sin(n);
  return t.map((s) => {
    var u;
    if (!o.has(s.id) || s.locked || n === 0) return s;
    if (s.type === "draw" && s.points) {
      const y = s.points.map(([d, c]) => {
        const l = Te({ x: d, y: c }, r, i, a);
        return [l.x, l.y];
      }), h = y.map((d) => d[0]), v = y.map((d) => d[1]), x = Math.min(...h), w = Math.min(...v);
      return { ...s, points: y, x, y: w, w: Math.max(...h) - x, h: Math.max(...v) - w };
    }
    if (s.type === "arrow") {
      if (s.fromId || s.toId) return s;
      const y = Te({ x: s.x, y: s.y }, r, i, a), h = Te({ x: s.x + s.w, y: s.y + s.h }, r, i, a);
      return {
        ...s,
        x: y.x,
        y: y.y,
        w: h.x - y.x,
        h: h.y - y.y,
        orthogonalWaypoints: (u = s.orthogonalWaypoints) == null ? void 0 : u.map((v) => Te(v, r, i, a))
      };
    }
    const m = Nn(s), p = Te(m, r, i, a);
    return {
      ...s,
      x: s.x + p.x - m.x,
      y: s.y + p.y - m.y,
      rotation: (s.rotation ?? 0) + n
    };
  });
}
function Vc(t, e, n) {
  if (n === 0) {
    let o = t;
    for (const i of t)
      !e.has(i.id) || i.locked || yr(i) || !i.rotation || (o = br(o, /* @__PURE__ */ new Set([i.id]), -i.rotation, Nn(i)));
    return o.map((i) => e.has(i.id) && !yr(i) && i.rotation !== void 0 && Math.abs(i.rotation) < 1e-9 ? { ...i, rotation: void 0 } : i);
  }
  const r = Xi(t, e);
  return r ? br(t, e, n, r) : t;
}
function qc(t, e, n) {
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
const Zc = 2048, Jc = 480;
function Qc(t, e) {
  const n = Math.min(1, Jc / Math.max(t, e, 1));
  return { w: Math.max(1, Math.round(t * n)), h: Math.max(1, Math.round(e * n)) };
}
function tl(t) {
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
async function el() {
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
async function nl(t) {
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
async function rl(t, e = "붙여넣은 이미지") {
  const n = await nl(t);
  try {
    const r = Math.min(1, Zc / Math.max(n.width, n.height, 1)), o = Math.max(1, Math.round(n.width * r)), i = Math.max(1, Math.round(n.height * r)), a = document.createElement("canvas");
    a.width = o, a.height = i;
    const s = a.getContext("2d");
    if (!s) throw new Error("이미지를 그릴 수 없습니다.");
    return s.drawImage(n.source, 0, 0, o, i), { src: t.type === "image/png" ? a.toDataURL("image/png") : a.toDataURL("image/jpeg", 0.9), fileName: e, ...Qc(n.width, n.height) };
  } finally {
    n.close();
  }
}
const zi = (t) => ({
  x: t.x + t.w / 2,
  y: t.y + t.h / 2
});
function ol(t) {
  return {
    minX: Math.min(t.x, t.x + t.w),
    minY: Math.min(t.y, t.y + t.h),
    maxX: Math.max(t.x, t.x + t.w),
    maxY: Math.max(t.y, t.y + t.h)
  };
}
function Po(t) {
  const e = t.rotation ?? 0, n = ol(t);
  if (!e) return n;
  const r = zi(t), o = Math.cos(e), i = Math.sin(e), a = [
    [n.minX, n.minY],
    [n.maxX, n.minY],
    [n.maxX, n.maxY],
    [n.minX, n.maxY]
  ].map(([p, u]) => {
    const y = p - r.x, h = u - r.y;
    return [r.x + y * o - h * i, r.y + y * i + h * o];
  }), s = a.map((p) => p[0]), m = a.map((p) => p[1]);
  return {
    minX: Math.min(...s),
    minY: Math.min(...m),
    maxX: Math.max(...s),
    maxY: Math.max(...m)
  };
}
function il(t, e) {
  const n = new Set(e), r = /* @__PURE__ */ new Set();
  for (const o of t) e.has(o.id) && o.groupId && r.add(o.groupId);
  if (r.size === 0) return n;
  for (const o of t) o.groupId && r.has(o.groupId) && n.add(o.id);
  return n;
}
function Yi(t, e) {
  const n = il(t, e), r = new Map(t.map((h) => [h.id, h])), o = /* @__PURE__ */ new Set();
  for (const h of t) h.locked || o.add(h.id);
  const i = /* @__PURE__ */ new Set();
  for (const h of t) {
    if (h.locked) continue;
    const v = h.parentId !== void 0 && n.has(h.parentId) && o.has(h.parentId);
    (n.has(h.id) || v) && i.add(h.id);
  }
  for (const h of t) {
    if (h.type !== "frame" || h.locked || !n.has(h.id)) continue;
    const v = Po(h);
    for (const x of t) {
      if (x.id === h.id || x.locked || i.has(x.id)) continue;
      const w = zi(x);
      w.x >= v.minX && w.x <= v.maxX && w.y >= v.minY && w.y <= v.maxY && i.add(x.id);
    }
  }
  if (i.size === 0) return [];
  const a = /* @__PURE__ */ new Map(), s = (h) => {
    const v = a.get(h);
    if (v === void 0)
      return a.set(h, h), h;
    if (v === h) return h;
    const x = s(v);
    return a.set(h, x), x;
  }, m = (h, v) => {
    const x = s(h), w = s(v);
    x !== w && a.set(x, w);
  }, p = /* @__PURE__ */ new Map();
  for (const h of t) {
    if (!i.has(h.id) || !h.groupId) continue;
    const v = p.get(h.groupId);
    v ? v.push(h.id) : p.set(h.groupId, [h.id]);
  }
  for (const h of p.values()) {
    const v = h[0];
    for (let x = 1; x < h.length; x++) m(v, h[x]);
  }
  for (const h of t)
    !i.has(h.id) || h.parentId === void 0 || i.has(h.parentId) && m(h.id, h.parentId);
  const u = /* @__PURE__ */ new Map();
  for (const h of i) {
    const v = s(h), x = u.get(v);
    x ? x.push(h) : u.set(v, [h]);
  }
  const y = [];
  for (const h of u.values()) {
    let v = 1 / 0, x = 1 / 0, w = -1 / 0, d = -1 / 0;
    for (const c of h) {
      const l = r.get(c);
      if (!l) continue;
      const g = Po(l);
      g.minX < v && (v = g.minX), g.minY < x && (x = g.minY), g.maxX > w && (w = g.maxX), g.maxY > d && (d = g.maxY);
    }
    y.push({ ids: new Set(h), box: { minX: v, minY: x, maxX: w, maxY: d } });
  }
  return y;
}
function Ni(t, e, n) {
  var r;
  return {
    ...t,
    x: t.x + e,
    y: t.y + n,
    points: (r = t.points) == null ? void 0 : r.map(([o, i]) => [o + e, i + n]),
    ...t.type === "arrow" && t.orthogonalWaypoints ? { orthogonalWaypoints: t.orthogonalWaypoints.map((o) => ({ x: o.x + e, y: o.y + n })) } : {}
  };
}
function al(t, e, n) {
  const r = Yi(t, e);
  if (r.length < 2) return t;
  let o = 1 / 0, i = 1 / 0, a = -1 / 0, s = -1 / 0;
  for (const u of r)
    u.box.minX < o && (o = u.box.minX), u.box.minY < i && (i = u.box.minY), u.box.maxX > a && (a = u.box.maxX), u.box.maxY > s && (s = u.box.maxY);
  const m = { minX: o, minY: i, maxX: a, maxY: s }, p = /* @__PURE__ */ new Map();
  for (const u of r) {
    let y = 0, h = 0;
    switch (n) {
      case "left":
        y = m.minX - u.box.minX;
        break;
      case "center":
        y = (m.minX + m.maxX) / 2 - (u.box.minX + u.box.maxX) / 2;
        break;
      case "right":
        y = m.maxX - u.box.maxX;
        break;
      case "top":
        h = m.minY - u.box.minY;
        break;
      case "middle":
        h = (m.minY + m.maxY) / 2 - (u.box.minY + u.box.maxY) / 2;
        break;
      case "bottom":
        h = m.maxY - u.box.maxY;
        break;
    }
    if (!(y === 0 && h === 0))
      for (const v of u.ids) p.set(v, { dx: y, dy: h });
  }
  return p.size === 0 ? t : t.map((u) => {
    const y = p.get(u.id);
    return y ? Ni(u, y.dx, y.dy) : u;
  });
}
function sl(t, e, n) {
  const r = Yi(t, e);
  if (r.length < 3) return t;
  const o = n === "horizontal", i = [...r].sort((w, d) => o ? w.box.minX - d.box.minX : w.box.minY - d.box.minY), a = i[0], s = i[i.length - 1], m = i.slice(1, -1), p = o ? a.box.maxX : a.box.maxY, u = o ? s.box.minX : s.box.minY, y = m.reduce((w, d) => w + (o ? d.box.maxX - d.box.minX : d.box.maxY - d.box.minY), 0), h = (u - p - y) / (i.length - 1), v = /* @__PURE__ */ new Map();
  let x = p + h;
  for (const w of m) {
    const d = x - (o ? w.box.minX : w.box.minY), c = o ? w.box.maxX - w.box.minX : w.box.maxY - w.box.minY, l = o ? { dx: d, dy: 0 } : { dx: 0, dy: d };
    for (const g of w.ids) v.set(g, l);
    x += c + h;
  }
  return v.size === 0 ? t : t.map((w) => {
    const d = v.get(w.id);
    return d ? Ni(w, d.dx, d.dy) : w;
  });
}
const Rt = 24, Pi = "choi01-canvas-selection";
function Eo(t) {
  var e;
  return {
    ...t,
    points: (e = t.points) == null ? void 0 : e.map(([n, r]) => [n, r]),
    orthogonalWaypoints: t.type === "arrow" && t.orthogonalWaypoints ? t.orthogonalWaypoints.map((n) => ({ ...n })) : void 0
  };
}
function cl(t) {
  try {
    const e = JSON.parse(t);
    return !e || typeof e != "object" || !("marker" in e) || e.marker !== Pi || !("shapes" in e) || !Array.isArray(e.shapes) ? null : e.shapes.map((n) => Ao(n));
  } catch {
    return null;
  }
}
function ll({
  containerRef: t,
  shapesRef: e,
  clipboardRef: n,
  selectedRef: r,
  commit: o,
  deleteSelection: i,
  selectNow: a,
  setAnnouncement: s,
  createId: m,
  viewportCentre: p
}) {
  return ne(() => {
    const u = () => (p == null ? void 0 : p()) ?? { x: 0, y: 0 }, y = (d, c) => {
      o((l) => [...l, ...d]), e.current = [...e.current, ...d], a(new Set(d.map((l) => l.id))), s(c);
    }, h = async (d) => {
      const c = await Promise.all(d.map((b) => rl(b).catch(() => null))), l = u();
      let g = l.y;
      const f = [];
      for (const b of c) {
        if (!b) continue;
        const k = Je({ id: m(), type: "image", ...b, x: l.x - b.w / 2, y: g - (f.length === 0 ? b.h / 2 : 0) });
        k && (f.push(k), g = k.y + b.h + 32);
      }
      return f.length === 0 ? (s("이미지를 붙여넣지 못했습니다"), !1) : (y(f, String(f.length) + "개 이미지 붙여넣음"), !0);
    }, v = (d) => {
      const c = d.replace(/\r\n?/g, `
`).split(`
`), l = Math.max(...c.map((I) => I.length)), g = Math.min(480, Math.max(120, l * 9 + 24)), f = Math.max(44, c.length * 24 + 20), b = u(), k = Je({ id: m(), type: "text", x: b.x - g / 2, y: b.y - f / 2, w: g, h: f, text: d });
      return k ? (y([k], "텍스트 붙여넣음"), !0) : !1;
    }, x = (d) => {
      const c = new Map(d.map((f) => [f.id, m()])), l = /* @__PURE__ */ new Map(), g = d.map((f) => {
        var k;
        let b = f.groupId;
        return b && (l.has(b) || l.set(b, m("g")), b = l.get(b)), {
          ...Eo(f),
          id: c.get(f.id) ?? m(),
          parentId: f.parentId ? c.get(f.parentId) ?? f.parentId : void 0,
          fromId: f.fromId ? c.get(f.fromId) ?? f.fromId : void 0,
          toId: f.toId ? c.get(f.toId) ?? f.toId : void 0,
          x: f.x + Rt,
          y: f.y + Rt,
          groupId: b,
          locked: void 0,
          points: (k = f.points) == null ? void 0 : k.map(([I, S]) => [I + Rt, S + Rt]),
          orthogonalWaypoints: f.type === "arrow" && f.orthogonalWaypoints ? f.orthogonalWaypoints.map((I) => ({ x: I.x + Rt, y: I.y + Rt })) : void 0
        };
      });
      o((f) => [...f, ...g]), a(new Set(g.map((f) => f.id))), s(String(g.length) + "개 붙여넣음");
    }, w = async (d) => {
      if (d.images.length > 0) return h(d.images);
      const c = d.text ? cl(d.text) : null;
      if (c && c.length > 0)
        return x(c), !0;
      if (d.text && d.text.trim()) return v(d.text);
      const l = n.current;
      return l && l.length > 0 ? (x(l), !0) : !1;
    };
    return {
      pasteContent: w,
      pasteClipboard: async () => {
        const d = await el();
        if (d && await w(d)) return;
        const c = n.current;
        if (c && c.length > 0) {
          x(c);
          return;
        }
        s("붙여넣을 내용이 없습니다");
      },
      copySelected: () => {
        var l;
        const d = Mn(e.current, r.current), c = e.current.filter((g) => d.has(g.id)).map(Eo);
        c.length !== 0 && (n.current = c, typeof navigator < "u" && ((l = navigator.clipboard) != null && l.writeText) && navigator.clipboard.writeText(JSON.stringify({ marker: Pi, shapes: c })).catch(() => {
        }), s(String(c.length) + "개 복사됨"));
      },
      rotateSelected: (d) => {
        const c = r.current;
        c.size !== 0 && (o((l) => Vc(l, c, d)), s(d === 0 ? "회전 초기화됨" : "회전됨"));
      },
      alignSelected: (d) => {
        const c = r.current;
        if (c.size < 2) return;
        const l = e.current, g = al(l, c, d);
        g !== l && (o(g), s("정렬됨"));
      },
      distributeSelected: (d) => {
        const c = r.current;
        if (c.size < 3) return;
        const l = e.current, g = sl(l, c, d);
        g !== l && (o(g), s("간격 정렬됨"));
      },
      reorderSelected: (d) => {
        const c = r.current;
        c.size !== 0 && (o((l) => qc(l, c, d)), s("레이어 순서 변경됨"));
      },
      deleteSelected: () => {
        i(r.current);
      },
      toggleLocked: () => {
        const d = r.current;
        if (d.size === 0) return;
        const c = e.current.filter((l) => d.has(l.id)).every((l) => l.locked);
        o((l) => l.map((g) => d.has(g.id) ? { ...g, locked: !c || void 0 } : g)), s(c ? "잠금 해제됨" : "잠김");
      },
      duplicateSelected: () => {
        var f;
        const d = Mn(e.current, r.current);
        if (d.size === 0) return;
        const c = [], l = /* @__PURE__ */ new Map(), g = new Map(e.current.filter((b) => d.has(b.id)).map((b) => [b.id, m()]));
        for (const b of e.current) {
          if (!d.has(b.id)) continue;
          let k = b.groupId;
          k && (l.has(k) || l.set(k, m("g")), k = l.get(k)), c.push({
            ...b,
            id: g.get(b.id) ?? m(),
            parentId: b.parentId ? g.get(b.parentId) ?? b.parentId : void 0,
            fromId: b.fromId ? g.get(b.fromId) ?? b.fromId : void 0,
            locked: void 0,
            toId: b.toId ? g.get(b.toId) ?? b.toId : void 0,
            x: b.x + Rt,
            y: b.y + Rt,
            groupId: k,
            points: (f = b.points) == null ? void 0 : f.map(([I, S]) => [I + Rt, S + Rt]),
            orthogonalWaypoints: b.type === "arrow" && b.orthogonalWaypoints ? b.orthogonalWaypoints.map((I) => ({ x: I.x + Rt, y: I.y + Rt })) : void 0
          });
        }
        o((b) => [...b, ...c]), a(new Set(c.map((b) => b.id))), s(`${c.length}개 복제됨`);
      },
      group: () => {
        var l;
        const d = r.current;
        if (d.size < 2) return;
        const c = m("g");
        o((g) => g.map((f) => d.has(f.id) ? { ...f, groupId: c } : f)), s(`${d.size}개 그룹화됨`), (l = t.current) == null || l.focus();
      },
      ungroup: () => {
        var c;
        const d = r.current;
        d.size !== 0 && (o((l) => l.map((g) => d.has(g.id) ? { ...g, groupId: void 0 } : g)), s("그룹 해제됨"), (c = t.current) == null || c.focus());
      }
    };
  }, [n, o, t, m, i, a, r, s, e, p]);
}
function mn(t) {
  if (t.length === 0) return null;
  let e = 1 / 0, n = 1 / 0, r = -1 / 0, o = -1 / 0;
  for (const i of t) {
    const a = bt(i);
    e = Math.min(e, a.minX), n = Math.min(n, a.minY), r = Math.max(r, a.maxX), o = Math.max(o, a.maxY);
  }
  return { minX: e, minY: n, maxX: r, maxY: o };
}
function Re(t, e, n, r, o) {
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
function ul(t, e, n, r) {
  return t.minX >= e.x && t.maxX <= e.x + n / e.z && t.minY >= e.y && t.maxY <= e.y + r / e.z;
}
const Ei = (t) => ({
  id: "view",
  version: 1,
  shapes: t
});
function dl(t, e) {
  return ka(Ei(t), e);
}
function hl(t, e, n) {
  return Ma(Ei(t), e, n);
}
function Ti(t, e, n = t) {
  if (t.length === 0) return null;
  const r = new Map(n.map((d) => [d.id, d])), o = /* @__PURE__ */ new Map(), i = (d) => {
    const c = o.get(d.id);
    if (c) return c;
    const l = qt(d, r, n);
    return o.set(d.id, l), l;
  }, a = (d) => {
    var g;
    if (d.type !== "arrow") return bt(d);
    const c = i(d), l = (g = c.pathPoints) != null && g.length ? c.pathPoints : c.routing === "curved" ? [c.start, c.control, c.end] : [c.start, c.end];
    return {
      minX: Math.min(...l.map((f) => f.x)),
      minY: Math.min(...l.map((f) => f.y)),
      maxX: Math.max(...l.map((f) => f.x)),
      maxY: Math.max(...l.map((f) => f.y))
    };
  };
  let s = 1 / 0, m = 1 / 0, p = -1 / 0, u = -1 / 0;
  for (const d of t) {
    const c = a(d);
    s = Math.min(s, c.minX), m = Math.min(m, c.minY), p = Math.max(p, c.maxX), u = Math.max(u, c.maxY);
  }
  const y = 40, h = p - s + y * 2, v = u - m + y * 2;
  if (!Number.isFinite(h) || !Number.isFinite(v) || h > pe.maxExportDimension || v > pe.maxExportDimension || h * v > pe.maxExportPixels) return null;
  const x = (d, c, l, g, f) => {
    const b = d.fontSize ?? l, k = Dt(d), I = xi(Xn(d));
    if (I.length === 0) return "";
    const S = Kt(d), M = d.textAlign === "right" ? "end" : d.textAlign === "center" ? "middle" : d.textAlign === "left" ? "start" : f, z = M === "end" ? S.maxX - 12 : M === "middle" ? (S.minX + S.maxX) / 2 : S.minX + 12, N = S.minY + b + 12;
    return I.map((Y, C) => {
      const T = Y.map((D) => `<tspan style="${[
        D.bold ? "font-weight:700" : `font-weight:${g}`,
        D.italic ? "font-style:italic" : "",
        D.underline ? "text-decoration:underline" : ""
      ].filter(Boolean).join(";")}">${Jt(D.text)}</tspan>`).join("");
      return `<text x="${z}" y="${N + C * b * 1.4}" font-family="${Jt(k)}" font-size="${b}" fill="${c}" text-anchor="${M}">${T}</text>`;
    }).join("");
  }, w = t.map((d) => {
    const c = yt[d.color ?? "blue"], l = Kt(d), g = Gt(d), f = d.rotation ? ` transform="rotate(${d.rotation * 180 / Math.PI} ${g.x} ${g.y})"` : "", b = d.strokeColor ?? (d.color ? yt[d.color].border : rt.ink);
    if (d.type === "draw" && d.points) {
      const Y = fi(d), C = Jt(tn(d)), T = Y.opacity === 1 ? "" : ` stroke-opacity="${Y.opacity}" fill-opacity="${Y.opacity}"`;
      return `<path d="${Y.d}" fill="${Y.filled ? C : "none"}" stroke="${Y.filled ? "none" : C}" stroke-width="${Y.width}"${T} stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    if (d.type === "arrow") {
      const Y = i(d), C = d.strokeWidth ?? 2.5, T = Math.max(10, 8 + C * 2), D = Math.max(4, 2 + C), F = Y.routing === "orthogonal" && Y.pathPoints ? Y.pathPoints : null, W = F && F.length > 1, Z = W ? hr(F) : Y.routing === "curved" ? `M ${Y.start.x} ${Y.start.y} Q ${Y.control.x} ${Y.control.y} ${Y.end.x} ${Y.end.y}` : `M ${Y.start.x} ${Y.start.y} L ${Y.end.x} ${Y.end.y}`, O = W ? ni(F) : Y.routing === "curved" ? (() => {
        const it = Fe(0.94, Y.start, Y.control, Y.end);
        return Math.atan2(Y.end.y - it.y, Y.end.x - it.x);
      })() : Math.atan2(Y.end.y - Y.start.y, Y.end.x - Y.start.x), A = W ? qe(F[0], F[1]) : Y.routing === "orthogonal" && Y.start.side ? Y.start.side === "e" ? 0 : Y.start.side === "w" ? Math.PI : Y.start.side === "s" ? Math.PI / 2 : -Math.PI / 2 : qe(Y.start, Y.end), H = d.strokeStyle === "dashed" ? ' stroke-dasharray="8 5"' : d.strokeStyle === "dotted" ? ' stroke-dasharray="1.5 4"' : "", R = (it, ct, tt, ft) => {
        if (it === "dot") return `<circle cx="${ct}" cy="${tt}" r="${D}" fill="${b}"/>`;
        if (it === "none") return "";
        const E = `${ct - T * Math.cos(ft - 0.4)},${tt - T * Math.sin(ft - 0.4)}`, P = `${ct - T * Math.cos(ft + 0.4)},${tt - T * Math.sin(ft + 0.4)}`;
        return `<polygon points="${ct},${tt} ${E} ${P}" fill="${b}"/>`;
      }, q = Y.routing === "orthogonal" && Y.pathPoints ? Sr(Y.pathPoints) : Y.bend === 0 ? { x: (Y.start.x + Y.end.x) / 2, y: (Y.start.y + Y.end.y) / 2 } : Fe(0.5, Y.start, Y.control, Y.end), K = Oe(d), Q = K ? `<text x="${q.x}" y="${q.y - 6}" text-anchor="middle" font-family="${Jt(Dt(d))}" font-size="${d.fontSize ?? 12}" fill="${b}">${Jt(K)}</text>` : "";
      return `<path d="${Z}" fill="none" stroke="${b}" stroke-width="${C}" stroke-linecap="round" stroke-linejoin="round"${H}/>` + R(d.arrowEnd ?? "arrow", Y.end.x, Y.end.y, O) + R(d.arrowStart ?? "none", Y.start.x, Y.start.y, A + Math.PI) + Q;
    }
    if (d.type === "image" && d.src) {
      const Y = pr(d.src);
      return Y ? `<image href="${Jt(Y)}" x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}"${f}/>` : "";
    }
    if (d.type === "frame")
      return `<g${f}><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" fill="none" stroke="${rt.slate400}" stroke-width="${d.strokeWidth ?? 2}" rx="4"/><text x="${l.minX}" y="${l.minY - 8}" font-family="Inter, system-ui, sans-serif" font-size="13" fill="${rt.muted}">${Jt(d.text ?? "프레임")}</text></g>`;
    if (d.type === "note")
      return `<g${f}><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" fill="${De(d)}"/><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="6" fill="${c.border}"/>` + x(d, me(d), 14, "600", "start") + "</g>";
    if (d.type === "card") {
      const Y = d.cardStyle === "glass";
      return `<g${f}><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" rx="16" fill="${Y ? rt.glassFill : rt.slateCard}"/><text x="${l.minX + 16}" y="${l.minY + 24}" font-family="Inter, system-ui, sans-serif" font-size="10" fill="${rt.slate400}">[ ${Jt(d.category ?? "ENTITY")} ]</text>` + x(d, rt.white, 16, "700", "start") + "</g>";
    }
    const k = d.type === "rect" || d.type === "ellipse" || d.type === "triangle" || d.type === "diamond" || d.type === "hexagon" || d.type === "star" ? d.strokeWidth ?? 2 : 2, I = De(d), S = ci(d), M = d.type === "triangle" || d.type === "diamond" || d.type === "hexagon" || d.type === "star", z = M ? li(d.type, l.maxX - l.minX, l.maxY - l.minY).split(" ").map((Y) => {
      const [C, T] = Y.split(",").map(Number);
      return `${C + l.minX},${T + l.minY}`;
    }).join(" ") : "", N = d.type === "ellipse" ? `<ellipse cx="${(l.minX + l.maxX) / 2}" cy="${(l.minY + l.maxY) / 2}" rx="${(l.maxX - l.minX) / 2}" ry="${(l.maxY - l.minY) / 2}" fill="${I}" stroke="${S}" stroke-width="${k}"/>` : M ? `<polygon points="${z}" fill="${I}" stroke="${S}" stroke-width="${k}" stroke-linejoin="round"/>` : `<rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" rx="12" fill="${I}" stroke="${S}" stroke-width="${k}"/>`;
    return `<g${f}>${N}${x(d, c.text, 14, "700", "middle")}</g>`;
  }).join(`
`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${h}" height="${v}" viewBox="${s - y} ${m - y} ${h} ${v}"><rect x="${s - y}" y="${m - y}" width="${h}" height="${v}" fill="${e ? rt.canvasDark : rt.canvasLight}"/>` + w + "</svg>";
}
function fl(t, e) {
  return Ti(t, e);
}
function yn(t, e, n) {
  return Ti(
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
    await new Promise((h, v) => {
      a.onload = () => h(), a.onerror = () => v(new Error("svg rasterise failed")), a.src = i;
    });
  } catch {
    return null;
  }
  const s = 2, m = r * s, p = o * s;
  if (!Number.isSafeInteger(m) || !Number.isSafeInteger(p) || m > pe.maxExportDimension || p > pe.maxExportDimension || m * p > pe.maxExportPixels) return null;
  const u = document.createElement("canvas");
  u.width = m, u.height = p;
  const y = u.getContext("2d");
  return y ? (y.scale(s, s), y.drawImage(a, 0, 0), new Promise((h) => {
    try {
      u.toBlob((v) => h(v), "image/png");
    } catch {
      h(null);
    }
  })) : null;
}
function xl(t, e, n) {
  if (t.length < 2) return;
  const r = t.filter(
    (h) => h.type !== "draw" && h.type !== "arrow" && h.type !== "frame" && h.type !== "image"
  );
  if (r.length < 2) return;
  const o = r.map((h, v) => ({
    id: h.id,
    i: v,
    x: Gt(h).x,
    // Deterministic jitter breaks the singularity when nodes start at
    // identical positions — otherwise every unit vector is (0, 0) and no
    // force ever separates them.
    y: Gt(h).y,
    vx: 0,
    vy: 0
  }));
  for (let h = 0; h < o.length; h++)
    for (let v = 0; v < h; v++)
      if (Math.abs(o[h].x - o[v].x) < 1 && Math.abs(o[h].y - o[v].y) < 1) {
        const x = 2 * Math.PI * h / o.length;
        o[h].x += Math.cos(x) * 10, o[h].y += Math.sin(x) * 10;
        break;
      }
  const i = new Map(o.map((h) => [h.id, h])), a = [];
  for (const h of t) {
    if (h.type !== "arrow") continue;
    const v = h.fromId ? i.get(h.fromId) : null, x = h.toId ? i.get(h.toId) : null;
    v && x && a.push([v, x]);
  }
  const s = 220, m = s * s, p = 80;
  let u = 400;
  const y = u / p;
  for (let h = 0; h < p; h++) {
    for (let v = 0; v < o.length; v++)
      o[v].vx = 0, o[v].vy = 0;
    for (let v = 0; v < o.length; v++)
      for (let x = v + 1; x < o.length; x++) {
        const w = o[v], d = o[x], c = w.x - d.x, l = w.y - d.y, g = Math.hypot(c, l) || 0.01, f = m / g, b = c / g * f, k = l / g * f;
        w.vx += b, w.vy += k, d.vx -= b, d.vy -= k;
      }
    for (const [v, x] of a) {
      const w = v.x - x.x, d = v.y - x.y, c = Math.hypot(w, d) || 0.01, l = c * c / s, g = w / c * l, f = d / c * l;
      v.vx -= g, v.vy -= f, x.vx += g, x.vy += f;
    }
    for (const v of o) {
      const x = Math.hypot(v.vx, v.vy) || 0.01, w = Math.min(x, u);
      v.x += v.vx / x * w, v.y += v.vy / x * w;
    }
    u = Math.max(0.5, u - y);
  }
  e((h) => h.map((v) => {
    const x = i.get(v.id);
    return x ? { ...v, x: x.x - v.w / 2, y: x.y - v.h / 2 } : v;
  })), n();
}
function ml(t, {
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
    m = Sa(t);
  } catch {
    return;
  }
  e || (n.current = [], r.current = [], o(m.shapes.map(pl))), i(m.camera), a(/* @__PURE__ */ new Set()), s(null);
}
function pl(t) {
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
      return gl(t);
  }
}
function gl(t) {
  throw new $a(`Unhandled canvas shape type: ${String(t)}.`);
}
const To = (t) => t === "draw" || t === "highlighter";
function vl({
  ref: t,
  containerRef: e,
  shapesRef: n,
  selectedRef: r,
  cameraRef: o,
  toolRef: i,
  activeColorRef: a,
  drawColorRef: s,
  setDrawColor: m,
  setActiveColor: p,
  past: u,
  future: y,
  controlled: h,
  isDarkMode: v,
  minZoom: x,
  maxZoom: w,
  onToolChange: d,
  setSelectedStrokeWidth: c,
  onDirty: l,
  commit: g,
  selectNow: f,
  selectionActions: b,
  viewportCentre: k,
  setShapes: I,
  setLocalShapes: S,
  setCamera: M,
  setEditingId: z,
  setAnnouncement: N,
  createId: Y,
  interactionRef: C,
  activeDrawRef: T,
  pendingDrawsRef: D
}) {
  const F = $t((O) => {
    const A = k(), H = Je({
      id: Y(),
      x: O.x ?? A.x - O.w / 2,
      y: O.y ?? A.y - O.h / 2,
      ...O
    });
    if (!H) throw new Error("Canvas could not create a valid shape.");
    return g((R) => [...R, H]), f(/* @__PURE__ */ new Set([H.id])), d("select"), N(`${H.type} 추가됨`), H;
  }, [g, Y, d, f, N, k]), W = $t(() => fl(n.current, v), [v, n]), Z = $t(() => yn(
    n.current,
    (r == null ? void 0 : r.current) ?? /* @__PURE__ */ new Set(),
    v
  ), [v, r, n]);
  va(t, () => ({
    addNote: (O) => {
      F({ type: "note", w: 180, h: 180, color: O, text: "" }), z(null);
    },
    addCard: (O, A, H, R) => {
      F({ type: "card", w: 260, h: 150, text: O, category: A, cardStyle: H, color: R });
    },
    addText: () => {
      const O = F({ type: "text", w: 220, h: 44, text: "" });
      z(O.id);
    },
    addShape: (O, A, H) => {
      F({
        type: O,
        w: O === "ellipse" ? 220 : 200,
        h: O === "ellipse" ? 110 : 140,
        color: A,
        text: H ?? ""
      });
    },
    addArrow: () => {
      const O = k(), A = { id: Y(), type: "arrow", x: O.x - 140, y: O.y, w: 280, h: 0 };
      g((H) => [...H, A]), f(/* @__PURE__ */ new Set([A.id])), d("select");
    },
    addImages: (O) => {
      const A = k();
      let H = A.y;
      const R = O.map((q) => {
        const K = Je({ id: Y(), type: "image", ...q, x: A.x - q.w / 2, y: H });
        if (!K) throw new Error("Invalid canvas image.");
        return H += q.h + 32, K;
      });
      g((q) => [...q, ...R]), n.current = [...n.current, ...R], f(new Set(R.map((q) => q.id))), z(null), d("select");
    },
    addImage: (O, A, H, R) => {
      F({ type: "image", w: H, h: R, src: O, fileName: A });
    },
    addFileCard: (O, A, H) => {
      F({ type: "rect", w: 260, h: 120, color: "purple", text: H, src: A, fileName: O });
    },
    updateShapeText: (O, A) => {
      g((H) => H.map((R) => R.id === O && !R.locked ? { ...R, text: A, html: void 0 } : R));
    },
    setSelectedStrokeWidth: c,
    // While a pen tool is active the "active colour" is the pen colour, so
    // hosts that drive the palette through the handle see the same thing the
    // user sees on the canvas. Other tools keep the note/shape colour.
    setActiveColor: (O) => {
      To(i.current) ? m(O) : p(O);
    },
    getActiveColor: () => To(i.current) ? s.current : a.current,
    setTool: d,
    undo: () => {
      const O = u.current.pop();
      O && (y.current.push(n.current), I(O), f(/* @__PURE__ */ new Set()), z(null), l(), N("실행 취소"));
    },
    redo: () => {
      const O = y.current.pop();
      O && (u.current.push(n.current), I(O), f(/* @__PURE__ */ new Set()), z(null), l(), N("다시 실행"));
    },
    copySelected: b.copySelected,
    pasteClipboard: b.pasteClipboard,
    deleteSelected: b.deleteSelected,
    duplicateSelected: b.duplicateSelected,
    rotateSelected: b.rotateSelected,
    group: b.group,
    ungroup: b.ungroup,
    reorderSelected: b.reorderSelected,
    zoomBy: (O) => {
      M((A) => {
        var Q;
        const H = (Q = e.current) == null ? void 0 : Q.getBoundingClientRect(), R = Math.min(w, Math.max(x, A.z * O));
        if (!H) return { ...A, z: R };
        const q = A.x + H.width / 2 / A.z, K = A.y + H.height / 2 / A.z;
        return { x: q - H.width / 2 / R, y: K - H.height / 2 / R, z: R };
      });
    },
    zoomTo: (O) => {
      M((A) => {
        var Q;
        const H = (Q = e.current) == null ? void 0 : Q.getBoundingClientRect(), R = Math.min(w, Math.max(x, O));
        if (!H) return { ...A, z: R };
        const q = A.x + H.width / 2 / A.z, K = A.y + H.height / 2 / A.z;
        return { x: q - H.width / 2 / R, y: K - H.height / 2 / R, z: R };
      });
    },
    resetZoom: () => {
      M((O) => {
        var q;
        const A = (q = e.current) == null ? void 0 : q.getBoundingClientRect();
        if (!A) return { ...O, z: 1 };
        const H = O.x + A.width / 2 / O.z, R = O.y + A.height / 2 / O.z;
        return { x: H - A.width / 2, y: R - A.height / 2, z: 1 };
      });
    },
    zoomToFit: () => {
      var ct;
      const O = n.current, A = (ct = e.current) == null ? void 0 : ct.getBoundingClientRect();
      if (O.length === 0 || !A) return;
      let H = 1 / 0, R = 1 / 0, q = -1 / 0, K = -1 / 0;
      for (const tt of O) {
        const ft = bt(tt);
        H = Math.min(H, ft.minX), R = Math.min(R, ft.minY), q = Math.max(q, ft.maxX), K = Math.max(K, ft.maxY);
      }
      const Q = 80, it = Math.min(w, Math.max(
        x,
        Math.min(A.width / (q - H + Q * 2), A.height / (K - R + Q * 2))
      ));
      M({
        x: (H + q) / 2 - A.width / 2 / it,
        y: (R + K) / 2 - A.height / 2 / it,
        z: it
      });
    },
    listFrames: () => n.current.filter((O) => O.type === "frame").map((O) => ({ id: O.id, name: Oe(O) })),
    focusShape: (O) => {
      var K;
      const A = n.current.find((Q) => Q.id === O), H = (K = e.current) == null ? void 0 : K.getBoundingClientRect();
      if (!A || !H) return;
      const R = bt(A), q = Re(R, H.width, H.height, x, w);
      M({ ...q, z: Math.min(q.z, 1) });
    },
    autoLayout: () => xl(n.current, g, () => N("자동 배치 완료")),
    exportSvg: W,
    exportPng: () => Ve(W),
    exportSvgForSelection: Z,
    exportPngForSelection: () => Ve(Z),
    getSnapshot: () => ({ version: "canvas-v1", shapes: n.current, camera: o.current }),
    isInteracting: () => ((C == null ? void 0 : C.current.kind) ?? "none") !== "none" || !!(T != null && T.current) || ((D == null ? void 0 : D.current.length) ?? 0) > 0,
    loadSnapshot: (O) => ml(O, {
      controlled: h,
      past: u,
      future: y,
      setLocalShapes: S,
      setCamera: M,
      selectNow: f,
      setEditingId: z
    })
  }), [
    F,
    W,
    Z,
    g,
    Y,
    v,
    w,
    x,
    l,
    d,
    b,
    f,
    M,
    z,
    S,
    c,
    I,
    N,
    k,
    h
  ]);
}
function yl(t) {
  return t.altKey || !t.ctrlKey && !t.metaKey ? null : t.code === "KeyZ" ? t.shiftKey ? "redo" : "undo" : t.code === "KeyY" ? "redo" : null;
}
function bl(t) {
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
function wl({
  containerRef: t,
  editorRef: e,
  shapesRef: n,
  selectedRef: r,
  editingIdRef: o,
  interactionRef: i,
  applyInteraction: a,
  toolRef: s,
  past: m,
  future: p,
  textualTypes: u,
  setIsSpaceDown: y,
  setEditingId: h,
  setShapes: v,
  setAnnouncement: x,
  commit: w,
  deleteSelection: d,
  selectNow: c,
  onDirty: l,
  onToolChange: g,
  viewActionsRef: f,
  createId: b,
  selectionActions: k
}) {
  const I = $t((S, M) => {
    const z = r.current;
    z.size !== 0 && w((N) => N.map((Y) => {
      var C;
      return z.has(Y.id) && !Y.locked ? {
        ...Y,
        x: Y.x + S,
        y: Y.y + M,
        points: (C = Y.points) == null ? void 0 : C.map(([T, D]) => [T + S, D + M])
      } : Y;
    }));
  }, [w, r]);
  Xt(() => {
    const S = (C) => {
      const T = C;
      return !!T && (T.tagName === "INPUT" || T.tagName === "TEXTAREA" || T.isContentEditable);
    }, M = (C) => C instanceof Element && !!C.closest("input, select, button, textarea, option, label, [data-canvas-control]"), z = (C) => {
      var R, q, K, Q, it, ct, tt, ft, E, P, G, $, L, B, lt, kt, ht;
      const T = t.current, D = document.activeElement, F = C.target instanceof Node && !!(T != null && T.contains(C.target)), W = !!T && (D === T || T.contains(D));
      if (!F && !W || M(C.target)) return;
      if (C.code === "Space" && !S(C.target)) {
        y(!0), C.preventDefault();
        return;
      }
      if (S(C.target)) {
        if (C.key === "Escape")
          C.preventDefault(), h(null), (R = e.current) == null || R.blur(), (q = t.current) == null || q.focus();
        else if ((C.key === "Delete" || C.key === "Backspace") && !o.current) {
          const ot = r.current;
          d(ot) && C.preventDefault();
        }
        return;
      }
      const Z = r.current, O = yl(C);
      if (O) {
        if (C.preventDefault(), O === "redo") {
          const ot = p.current.pop();
          ot && (m.current.push(n.current), v(ot), l(), x("다시 실행"));
        } else {
          const ot = m.current.pop();
          ot && (p.current.push(n.current), v(ot), l(), x("실행 취소"));
        }
        c(/* @__PURE__ */ new Set());
        return;
      }
      const A = C.metaKey || C.ctrlKey;
      if (A && C.key.toLowerCase() === "c") {
        C.preventDefault(), k.copySelected();
        return;
      }
      if (A && C.key.toLowerCase() === "v") return;
      if (A && C.key.toLowerCase() === "d") {
        C.preventDefault(), k.duplicateSelected();
        return;
      }
      if (A && C.key.toLowerCase() === "g") {
        if (C.preventDefault(), C.shiftKey)
          Z.size > 0 && (w((ot) => ot.map((gt) => Z.has(gt.id) ? { ...gt, groupId: void 0 } : gt)), x("그룹 해제됨"));
        else if (Z.size > 1) {
          const ot = b("g");
          w((gt) => gt.map((et) => Z.has(et.id) ? { ...et, groupId: ot } : et)), x(`${Z.size}개 그룹화됨`);
        }
        return;
      }
      if (A && C.shiftKey && C.code === "KeyL") {
        C.preventDefault(), Z.size > 0 && k.toggleLocked();
        return;
      }
      if (A && C.key.toLowerCase() === "a") {
        C.preventDefault(), c(new Set(n.current.map((ot) => ot.id))), x(`전체 ${n.current.length}개 선택됨`);
        return;
      }
      if (C.key === "Delete" || C.key === "Backspace") {
        d(Z) && C.preventDefault();
        return;
      }
      if (C.key.startsWith("Arrow")) {
        C.preventDefault();
        const ot = C.shiftKey ? 10 : 1;
        C.key === "ArrowLeft" && I(-ot, 0), C.key === "ArrowRight" && I(ot, 0), C.key === "ArrowUp" && I(0, -ot), C.key === "ArrowDown" && I(0, ot);
        return;
      }
      if (C.key === "Tab" && !o.current && n.current.length > 0) {
        C.preventDefault();
        const ot = ((K = n.current.find((Ft) => Z.has(Ft.id))) == null ? void 0 : K.id) ?? null, gt = hl(n.current, ot, C.shiftKey ? -1 : 1);
        if (!gt) return;
        c(/* @__PURE__ */ new Set([gt])), (it = (Q = f == null ? void 0 : f.current) == null ? void 0 : Q.revealShape) == null || it.call(Q, gt);
        const et = n.current.find((Ft) => Ft.id === gt);
        et && x(`${et.type} 선택됨: ${Oe(et) || "내용 없음"}`);
        return;
      }
      if ((C.metaKey || C.ctrlKey) && !C.altKey && C.code === "KeyF") {
        C.preventDefault(), (tt = (ct = f == null ? void 0 : f.current) == null ? void 0 : ct.openFind) == null || tt.call(ct);
        return;
      }
      if (C.altKey && !C.metaKey && !C.ctrlKey && C.code === "Digit1") {
        C.preventDefault(), (E = (ft = f == null ? void 0 : f.current) == null ? void 0 : ft.fitAll) == null || E.call(ft);
        return;
      }
      if (C.altKey && !C.metaKey && !C.ctrlKey && C.code === "Digit2") {
        C.preventDefault(), (G = (P = f == null ? void 0 : f.current) == null ? void 0 : P.fitSelection) == null || G.call(P);
        return;
      }
      if (C.altKey && !C.metaKey && !C.ctrlKey && C.code === "Digit3") {
        C.preventDefault(), (L = ($ = f == null ? void 0 : f.current) == null ? void 0 : $.zoomMax) == null || L.call($);
        return;
      }
      if (!o.current && (C.code === "BracketRight" || C.code === "BracketLeft") && !C.metaKey && !C.ctrlKey && !C.altKey) {
        C.preventDefault(), (lt = (B = f == null ? void 0 : f.current) == null ? void 0 : B.smartZoom) == null || lt.call(B, C.code === "BracketRight" ? 1 : -1);
        return;
      }
      if (C.key === "Enter" && Z.size === 1) {
        const ot = n.current.find((gt) => Z.has(gt.id));
        ot && !ot.locked && u.includes(ot.type) && (C.preventDefault(), h(ot.id));
        return;
      }
      if (C.key === "Escape") {
        if (i.current.kind === "connect") {
          C.preventDefault(), a({ kind: "none" });
          return;
        }
        if (o.current) {
          C.preventDefault(), h(null), (kt = e.current) == null || kt.blur(), (ht = t.current) == null || ht.focus(), g("select");
          return;
        }
        c(/* @__PURE__ */ new Set()), g("select");
        return;
      }
      const H = bl(C);
      H && (C.preventDefault(), s.current = H, g(H));
    }, N = (C) => {
      const T = t.current;
      !T || !(document.activeElement === T || T.contains(document.activeElement)) || C.code === "Space" && y(!1);
    }, Y = (C) => {
      const T = t.current;
      if (!T) return;
      const D = document.activeElement, F = D === T || T.contains(D), W = C.target instanceof Node && T.contains(C.target);
      if (!F && !W || S(C.target) || S(D) || M(C.target)) return;
      const Z = tl(C.clipboardData);
      C.preventDefault(), k.pasteContent(Z).then((O) => {
        O || x("붙여넣을 내용이 없습니다");
      });
    };
    return window.addEventListener("keydown", z), window.addEventListener("keyup", N), document.addEventListener("paste", Y), () => {
      window.removeEventListener("keydown", z), window.removeEventListener("keyup", N), document.removeEventListener("paste", Y);
    };
  }, [
    w,
    t,
    b,
    d,
    o,
    e,
    p,
    I,
    l,
    g,
    m,
    c,
    r,
    x,
    h,
    y,
    v,
    k,
    n,
    u,
    s
  ]);
}
function Sn(t) {
  return t.pointerType === "pen";
}
function kl() {
  return typeof navigator < "u" && navigator.maxTouchPoints > 0 ? !0 : typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(any-pointer: coarse)").matches;
}
function Ml(t, e) {
  return e && Sn(t);
}
function Sl(t, e) {
  return !t || Sn(e);
}
function be(t, e) {
  return [(t[0] - e.x) * e.z, (t[1] - e.y) * e.z];
}
function Lo(t, e, n, r, o, i) {
  if (r === "raw") {
    let u = t[t.length - 1];
    for (let y = 0; y < e.length; y++) {
      const h = e[y];
      if (t.length >= pe.maxDrawPoints) return;
      if (!(u && h[0] === u[0] && h[1] === u[1])) {
        if (t.push(h), o) {
          const v = i == null ? void 0 : i[y], x = o.length > 0 ? o[o.length - 1] : 0.5;
          o.push(v !== void 0 && Number.isFinite(v) && v > 0 ? Math.min(1, v) : x);
        }
        u = h;
      }
    }
    return;
  }
  const a = Math.max(n, 0.1), s = 0.05 / a, m = 4 / a;
  let p = t[t.length - 1];
  for (const u of e) {
    if (!p) {
      t.push(u), p = u;
      continue;
    }
    const y = u[0] - p[0], h = u[1] - p[1], v = Math.hypot(y, h);
    if (v < s) continue;
    const x = Math.max(1, Math.ceil(v / m)), w = Math.min(x, pe.maxDrawPoints - t.length);
    if (w <= 0) return;
    for (let d = 1; d <= w; d++) {
      const c = [
        p[0] + y * (d / x),
        p[1] + h * (d / x)
      ];
      t.push(c);
    }
    p = t[t.length - 1];
  }
}
function $l(t) {
  const e = (t.points ?? []).map(([s, m]) => [s, m]);
  if (e.length === 0) return t;
  let n = e[0][0], r = e[0][1], o = n, i = r;
  for (const [s, m] of e)
    n = Math.min(n, s), r = Math.min(r, m), o = Math.max(o, s), i = Math.max(i, m);
  const a = { ...t, points: e, x: n, y: r, w: o - n, h: i - r };
  return t.pressures && t.pressures.length === e.length ? a.pressures = [...t.pressures] : delete a.pressures, a;
}
function Do(t, e, n) {
  if (e.type !== "draw") return;
  const r = e.points ?? [];
  if (r.length === 0) return;
  const o = e.strokeWidth ?? 3, i = e.drawMode ?? "pen", a = tn(e);
  if (t.save(), t.globalAlpha = i === "highlighter" ? 0.35 : 1, t.fillStyle = a, r.length === 1 && e.inkStyle === void 0) {
    const [u, y] = be(r[0], n);
    t.beginPath(), t.arc(u, y, Math.max(pn(o, i) * n.z, 0.5), 0, Math.PI * 2), t.fill(), t.restore();
    return;
  }
  if (typeof Path2D == "function") {
    const u = mr(e);
    t.scale(n.z, n.z), t.translate(-n.x, -n.y);
    const y = new Path2D(u.d);
    u.filled ? t.fill(y) : (t.strokeStyle = a, t.lineWidth = u.width, t.lineCap = "round", t.lineJoin = "round", t.stroke(y)), t.restore();
    return;
  }
  if (r.length === 1 || e.inkStyle === "raw" && r.every(([u, y]) => u === r[0][0] && y === r[0][1])) {
    const [u, y] = be(r[0], n);
    t.beginPath(), t.arc(u, y, pn(o, i) * n.z, 0, Math.PI * 2), t.fill(), t.restore();
    return;
  }
  if (di(e)) {
    const u = hi(r, e.pressures, o);
    if (u.length > 0) {
      t.beginPath();
      const [y, h] = be([u[0][0], u[0][1]], n);
      t.moveTo(y, h);
      for (let v = 1; v < u.length; v++) {
        const [x, w] = be([u[v][0], u[v][1]], n);
        t.lineTo(x, w);
      }
      t.closePath(), t.fill();
    }
    t.restore();
    return;
  }
  if (e.inkStyle === "raw") {
    t.beginPath();
    const u = r.map((v) => be(v, n));
    t.moveTo(u[0][0], u[0][1]);
    for (let v = 1; v < u.length - 1; v++) {
      const [x, w] = u[v], [d, c] = u[v + 1];
      t.quadraticCurveTo(x, w, (x + d) / 2, (w + c) / 2);
    }
    const [y, h] = u[u.length - 1];
    t.lineTo(y, h), t.strokeStyle = a, t.lineWidth = pn(o, i) * 2 * n.z, t.lineCap = "round", t.lineJoin = "round", t.stroke(), t.restore();
    return;
  }
  const s = ui(r, o, i);
  if (s.length === 0) {
    t.restore();
    return;
  }
  t.beginPath();
  const [m, p] = be([s[0][0], s[0][1]], n);
  t.moveTo(m, p);
  for (let u = 1; u < s.length; u++) {
    const [y, h] = be([s[u][0], s[u][1]], n);
    t.lineTo(y, h);
  }
  t.closePath(), t.fill(), t.restore();
}
function Il(t, e, n, r) {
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
  for (const m of e) Do(i, m, r);
  n && Do(i, n, r), i.setTransform(1, 0, 0, 1, 0, 0);
}
const Cl = 400;
function Xl({
  drawing: t,
  containerRef: e,
  editorRef: n,
  pointers: r,
  interactionRef: o,
  editingIdRef: i,
  cameraRef: a,
  shapesRef: s,
  selectedRef: m,
  toolRef: p,
  penModeRef: u,
  activeColorRef: y,
  drawColorRef: h,
  drawCustomColorRef: v,
  drawStrokeWidth: x,
  drawInkStyle: w,
  eraserSettings: d,
  camera: c,
  shapes: l,
  selected: g,
  isSpaceDown: f,
  textualTypes: b,
  setShapes: k,
  setEditingId: I,
  applyInteraction: S,
  selectNow: M,
  beginHistory: z,
  cancelHistory: N,
  commit: Y,
  onToolChange: C,
  expandToGroups: T,
  toPage: D,
  createId: F,
  liveStrokeCanvasRef: W,
  activeDrawRef: Z,
  pendingDrawsRef: O,
  setIsPenMode: A
}) {
  const H = F, R = st(null), q = ($, L) => {
    var ht;
    const B = ((ht = e.current) == null ? void 0 : ht.dataset.canvasActiveTool) === "text" ? "text" : p.current;
    if (B !== "note" && B !== "text") return;
    const lt = D($, L);
    if (B === "text") {
      const ot = new Map(s.current.map((et) => [et.id, et])), gt = [...s.current].reverse().find((et) => b.includes(et.type) && Le(et, lt.x, lt.y, a.current.z, ot, s.current));
      if (gt) {
        M(/* @__PURE__ */ new Set([gt.id])), I(gt.id), p.current = "select", C("select");
        return;
      }
    }
    const kt = B === "note" ? { id: H(), type: "note", x: lt.x - 90, y: lt.y - 90, w: 180, h: 180, color: "yellow", text: "" } : { id: H(), type: "text", x: lt.x, y: lt.y - 22, w: 220, h: 44, text: "" };
    Y((ot) => [...ot, kt]), M(/* @__PURE__ */ new Set([kt.id])), I(kt.id), p.current = "select", C("select");
  };
  Xt(() => {
    const $ = (B) => {
      var lt;
      u.current || B.target instanceof Element && B.target.closest('[role="textbox"], [data-canvas-inspector], [data-canvas-find], [data-canvas-minimap], [data-canvas-floating-bar]') || (lt = e.current) != null && lt.contains(B.target) && q(B.clientX, B.clientY);
    }, L = (B) => {
      var lt;
      u.current && (B.target instanceof Element && B.target.closest("[data-canvas-editor]") || (B.preventDefault(), (lt = window.getSelection()) == null || lt.removeAllRanges()));
    };
    return window.addEventListener("click", $, !0), document.addEventListener("selectstart", L, !0), () => {
      window.removeEventListener("click", $, !0), document.removeEventListener("selectstart", L, !0);
    };
  }, [e, u]);
  const K = () => {
    const [$, L] = [...r.current.values()], B = a.current;
    S({
      kind: "pinch",
      startDist: Math.hypot(L.x - $.x, L.y - $.y) || 1,
      startZoom: B.z,
      startMidX: ($.x + L.x) / 2,
      startMidY: ($.y + L.y) / 2,
      camX: B.x,
      camY: B.y
    });
  };
  return { onPointerDown: ($) => {
    var vt, Ie, se;
    let L = p.current;
    const B = $.target instanceof Element ? $.target : $.currentTarget, lt = $.currentTarget.hasPointerCapture($.pointerId) || B.hasPointerCapture($.pointerId);
    if (!u.current && Ml($, lt || kl()) && (N(), r.current.clear(), Z.current = null, $n(
      W.current,
      O.current,
      null,
      a.current,
      window.devicePixelRatio || 1
    ), S({ kind: "none" }), L !== "draw" && L !== "highlighter" && L !== "eraser" && (L = "draw", p.current = "draw", C("draw")), A(!0)), u.current && $.pointerType === "touch") {
      if ($.cancelable && $.preventDefault(), o.current.kind !== "none") return;
      r.current.set($.pointerId, { x: $.clientX, y: $.clientY });
      try {
        $.currentTarget.setPointerCapture($.pointerId);
      } catch {
      }
      r.current.size === 2 && K();
      return;
    }
    if (!Sl(u.current, $)) {
      $.cancelable && $.preventDefault();
      return;
    }
    Sn($) && o.current.kind === "drawing" && t.finish(), u.current && Sn($) && (o.current.kind === "none" || o.current.kind === "pinch") && (r.current.clear(), S({ kind: "none" }));
    const kt = $.target instanceof Element ? $.target : null, ht = !!(kt != null && kt.closest("[data-canvas-editor]")) && i.current !== null;
    r.current.set($.pointerId, { x: $.clientX, y: $.clientY });
    const ot = o.current;
    if (ot.kind === "drawing" && ot.pointerId !== $.pointerId) {
      r.current.delete($.pointerId);
      return;
    }
    !ht && $.cancelable && $.preventDefault();
    const gt = $.currentTarget;
    try {
      gt.setPointerCapture($.pointerId);
    } catch {
    }
    if (r.current.size === 2) {
      K();
      return;
    }
    if (r.current.size > 2) return;
    if ($.button === 1 || f || L === "hand" || $.button === 0 && L === "select" && $.altKey) {
      S({ kind: "pan", startX: $.clientX, startY: $.clientY, camX: c.x, camY: c.y });
      return;
    }
    if ($.button !== 0) return;
    const et = D($.clientX, $.clientY), Ft = m.current;
    if (ht || (I(null), (vt = n.current) == null || vt.blur(), (Ie = e.current) == null || Ie.focus()), L === "draw" || L === "highlighter") {
      const It = new Map(l.map((Yt) => [Yt.id, Yt])), Nt = [...l].reverse().find((Yt) => Yt.type === "note" && Le(Yt, et.x, et.y, c.z, It, l)), Ot = {
        id: H(),
        type: "draw",
        x: et.x,
        y: et.y,
        w: 0,
        h: 0,
        points: [[et.x, et.y]],
        color: h.current,
        ...v.current ? { strokeColor: v.current } : {},
        strokeWidth: x,
        inkStyle: w,
        drawMode: L === "highlighter" ? "highlighter" : "pen",
        ...Nt ? { parentId: Nt.id } : {},
        // Real stylus pressure shapes raw pen ink. Mouse, touch and the
        // highlighter keep an even width, as does smoothed ink.
        ...$.pointerType === "pen" && $.pressure > 0 && w === "raw" && L === "draw" ? { pressures: [Math.min(1, $.pressure)] } : {}
      };
      t.start(Ot, $);
      return;
    }
    if (L === "arrow" || L === "frame" || Ia.includes(L)) {
      const It = L, Nt = L === "arrow" ? { id: H(), type: "arrow", x: et.x, y: et.y, w: 0, h: 0, color: y.current } : L === "frame" ? { id: H(), type: "frame", x: et.x, y: et.y, w: 0, h: 0, text: "프레임" } : { id: H(), type: It, x: et.x, y: et.y, w: 0, h: 0, color: y.current, text: "" };
      z(), k((Ot) => [...Ot, Nt]), S({ kind: "creating", id: Nt.id, startX: et.x, startY: et.y });
      return;
    }
    if (L === "note" || L === "text") {
      q($.clientX, $.clientY);
      return;
    }
    if (L === "eraser") {
      z();
      const It = d ?? Pe, Nt = Cr[It.size] ?? pi, Ot = { inkOnly: It.inkOnly, wholeStroke: It.wholeStroke };
      k((Yt) => Hs(Yt, et.x, et.y, Nt, c.z, Ot)), S({ kind: "erasing", lastX: et.x, lastY: et.y, radius: Nt, ...Ot });
      return;
    }
    if (L === "lasso") {
      R.current = null, S({
        kind: "lasso",
        points: [{ x: et.x, y: et.y }],
        baseSelection: [...Ft],
        additive: $.shiftKey
      });
      return;
    }
    const ve = new Map(l.map((It) => [It.id, It])), $e = i.current ? l.find((It) => It.id === i.current) : void 0, zt = ht && $e ? $e : [...l].reverse().find((It) => Le(It, et.x, et.y, c.z, ve, l));
    if (!zt)
      R.current = null;
    else {
      const It = Date.now(), Nt = !$.shiftKey && b.includes(zt.type) && ((se = R.current) == null ? void 0 : se.id) === zt.id && It - R.current.time < Cl, Ot = Nt && !zt.locked ? zt.id : void 0;
      R.current = Nt ? null : { id: zt.id, time: It };
      const Yt = $.shiftKey ? new Set(Ft).add(zt.id) : Ft.has(zt.id) ? Ft : /* @__PURE__ */ new Set([zt.id]), oe = T(Yt);
      M(oe);
      const Wt = /* @__PURE__ */ new Map(), Ce = new Set(l.filter((St) => !St.locked).map((St) => St.id));
      for (const St of l) {
        if (St.locked) continue;
        const jt = St.parentId !== void 0 && oe.has(St.parentId) && Ce.has(St.parentId);
        (oe.has(St.id) || jt) && Wt.set(St.id, St);
      }
      for (const St of l) {
        if (St.type !== "frame" || St.locked || !oe.has(St.id)) continue;
        const jt = bt(St);
        for (const Ut of l) {
          if (Ut.id === St.id || Ut.locked || Wt.has(Ut.id)) continue;
          const ce = Gt(Ut);
          ce.x >= jt.minX && ce.x <= jt.maxX && ce.y >= jt.minY && ce.y <= jt.maxY && Wt.set(Ut.id, Ut);
        }
      }
      if (Wt.size === 0) return;
      z(), S({ kind: "move", startX: et.x, startY: et.y, origin: Wt, editOnReleaseId: Ot });
      return;
    }
    $.shiftKey || M(/* @__PURE__ */ new Set()), S({
      kind: "marquee",
      startX: et.x,
      startY: et.y,
      curX: et.x,
      curY: et.y,
      screenStartX: $.clientX,
      screenStartY: $.clientY
    });
  }, onResizeHandleDown: ($, L, B) => {
    L.locked || ($.stopPropagation(), r.current.set($.pointerId, { x: $.clientX, y: $.clientY }), z(), S({ kind: "resize", id: L.id, handle: B, start: L }));
  }, onRotateHandleDown: ($, L) => {
    if ($.stopPropagation(), L.locked) return;
    r.current.set($.pointerId, { x: $.clientX, y: $.clientY });
    const B = D($.clientX, $.clientY), lt = Gt(L);
    z(), S({
      kind: "rotate",
      id: L.id,
      startAngle: Math.atan2(B.y - lt.y, B.x - lt.x),
      startRotation: L.rotation ?? 0
    });
  }, onSelectionRotateHandleDown: ($) => {
    $.stopPropagation(), $.cancelable && $.preventDefault();
    const L = s.current, B = [...m.current].filter((ht) => L.some((ot) => ot.id === ht && !ot.locked)), lt = Xi(L, new Set(B));
    if (!lt) return;
    r.current.set($.pointerId, { x: $.clientX, y: $.clientY });
    try {
      $.currentTarget.setPointerCapture($.pointerId);
    } catch {
    }
    const kt = D($.clientX, $.clientY);
    z(), S({ kind: "rotate-selection", ids: B, pivot: lt, startAngle: Math.atan2(kt.y - lt.y, kt.x - lt.x), start: L });
  }, onConnectHandleDown: ($, L) => {
    $.stopPropagation(), r.current.set($.pointerId, { x: $.clientX, y: $.clientY });
    const B = D($.clientX, $.clientY);
    S({ kind: "connect", fromId: L.id, toX: B.x, toY: B.y, hoverId: null });
  }, onBendHandleDown: ($, L) => {
    $.stopPropagation(), !L.locked && (r.current.set($.pointerId, { x: $.clientX, y: $.clientY }), z(), S({ kind: "bend", id: L.id }));
  }, onOrthogonalSegmentHandleDown: ($, L, B) => {
    $.stopPropagation(), r.current.set($.pointerId, { x: $.clientX, y: $.clientY }), !L.locked && (z(), S({ kind: "orthogonal-segment", id: L.id, segmentIndex: B }));
  }, onArrowEndpointDown: ($, L, B) => {
    $.stopPropagation(), !L.locked && (r.current.set($.pointerId, { x: $.clientX, y: $.clientY }), z(), S({ kind: "arrow-endpoint", id: L.id, endpoint: B, hoverId: null }));
  } };
}
function zl({
  pointers: t,
  interactionRef: e,
  cameraRef: n,
  toPage: r,
  shapesRef: o,
  setShapes: i,
  setEditingId: a,
  setEraserPos: s,
  setGuides: m,
  setAnnouncement: p,
  applyInteraction: u,
  selectNow: y,
  expandToGroups: h,
  endHistory: v,
  commit: x,
  onToolChange: w,
  createId: d,
  drawing: c
}) {
  const l = d;
  Xt(() => {
    const g = (f) => {
      var k, I;
      if (!t.current.delete(f.pointerId)) return;
      try {
        (I = (k = f.target) == null ? void 0 : k.releasePointerCapture) == null || I.call(k, f.pointerId);
      } catch {
      }
      const b = e.current;
      if (b.kind !== "none") {
        if (b.kind === "pinch") {
          t.current.size < 2 && u({ kind: "none" });
          return;
        }
        if (m([]), b.kind === "lasso") {
          if (f.type === "pointerup") {
            const S = r(f.clientX, f.clientY), M = b.points[b.points.length - 1], z = M && Math.hypot(S.x - M.x, S.y - M.y) > 1e-9 ? [...b.points, S] : b.points, N = z.length >= 3 ? o.current.filter((C) => !C.locked && Ls(Gt(C), z)).map((C) => C.id) : [], Y = b.additive ? b.baseSelection : [];
            y(h(/* @__PURE__ */ new Set([...Y, ...N]))), p(N.length > 0 ? `${N.length}개 올가미 선택됨` : "올가미 안에 선택할 항목이 없습니다");
          }
          u({ kind: "none" });
          return;
        }
        if (b.kind === "erasing") {
          if (f.type === "pointerup") {
            const S = r(f.clientX, f.clientY);
            i((M) => Ir(
              M,
              { x: b.lastX, y: b.lastY },
              S,
              b.radius,
              n.current.z,
              b
            ));
          }
          s(null), v(), u({ kind: "none" });
          return;
        }
        if (b.kind === "connect") {
          const M = o.current.find((F) => F.id === b.fromId);
          if (u({ kind: "none" }), !M) return;
          const z = { x: b.toX, y: b.toY }, N = Gt(M);
          if (!b.hoverId && Math.hypot(z.x - N.x, z.y - N.y) < 30) return;
          const Y = [];
          let C = b.hoverId, T = null;
          if (!C) {
            const F = {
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
            Y.push(F), T = F, C = F.id;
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
          Y.push(D), x((F) => [...F, ...Y]), T ? (y(/* @__PURE__ */ new Set([T.id])), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (W) => {
            W();
          })(() => a(T.type === "image" ? null : T.id)), p("개체 생성 및 연결됨")) : (y(/* @__PURE__ */ new Set([D.id])), typeof requestAnimationFrame == "function" ? requestAnimationFrame(() => a(D.id)) : a(D.id), p("연결 생성됨"));
          return;
        }
        if (b.kind === "bend") {
          v(), u({ kind: "none" });
          return;
        }
        if (b.kind === "drawing") {
          c.finish(f);
          return;
        }
        if (b.kind === "creating") {
          i((S) => S.map((M) => {
            if (M.id !== b.id) return M;
            const z = Math.abs(M.w) < 4 && Math.abs(M.h) < 4 ? {
              ...M,
              w: M.type === "arrow" ? 200 : M.type === "frame" ? 480 : 180,
              h: M.type === "arrow" ? 0 : M.type === "frame" ? 320 : 120
            } : M;
            if (z.type === "arrow") return z;
            const N = Kt(z);
            return { ...z, x: N.minX, y: N.minY, w: N.maxX - N.minX, h: N.maxY - N.minY };
          })), v(), y(/* @__PURE__ */ new Set([b.id])), w("select"), u({ kind: "none" });
          return;
        }
        if ((b.kind === "move" || b.kind === "resize" || b.kind === "rotate" || b.kind === "rotate-selection" || b.kind === "orthogonal-segment" || b.kind === "arrow-endpoint") && v(), b.kind === "move" && b.editOnReleaseId && f.type === "pointerup") {
          const S = r(f.clientX, f.clientY);
          Math.hypot(S.x - b.startX, S.y - b.startY) * n.current.z <= qs && a(b.editOnReleaseId);
        }
        u({ kind: "none" });
      }
    };
    return window.addEventListener("pointerup", g), window.addEventListener("pointercancel", g), () => {
      window.removeEventListener("pointerup", g), window.removeEventListener("pointercancel", g);
    };
  }, [
    u,
    n,
    d,
    c,
    v,
    e,
    w,
    t,
    y,
    h,
    p,
    a,
    m,
    s,
    i,
    o,
    r,
    x
  ]);
}
function zr() {
  return typeof navigator > "u" ? !1 : /iPad|iPhone|iPod/.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
}
function wr(t) {
  let e = [];
  if (!zr() && typeof t.getCoalescedEvents == "function")
    try {
      e = t.getCoalescedEvents();
    } catch {
    }
  return [...e, t].filter((n) => Number.isFinite(n.clientX) && Number.isFinite(n.clientY));
}
function Yl({
  objectSnapEnabled: t,
  containerRef: e,
  pointers: n,
  interactionRef: r,
  cameraRef: o,
  shapesRef: i,
  setCamera: a,
  setShapes: s,
  setEraserPos: m,
  setGuides: p,
  applyInteraction: u,
  selectNow: y,
  expandToGroups: h,
  toPage: v,
  drawing: x
}) {
  Xt(() => {
    const w = (d) => {
      var f, b;
      if (!n.current.has(d.pointerId)) return;
      n.current.set(d.pointerId, { x: d.clientX, y: d.clientY });
      const c = r.current;
      if (c.kind === "none") return;
      const l = o.current;
      if (c.kind === "pinch") {
        if (n.current.size < 2) return;
        const [k, I] = [...n.current.values()], S = Math.hypot(I.x - k.x, I.y - k.y) || 1, M = (k.x + I.x) / 2, z = (k.y + I.y) / 2, N = (f = e.current) == null ? void 0 : f.getBoundingClientRect();
        if (!N) return;
        const Y = Math.min(Vs, Math.max(Gs, c.startZoom * (S / c.startDist))), C = c.camX + (c.startMidX - N.left) / c.startZoom, T = c.camY + (c.startMidY - N.top) / c.startZoom;
        a({ x: C - (M - N.left) / Y, y: T - (z - N.top) / Y, z: Y });
        return;
      }
      if (c.kind === "pan") {
        a({
          x: c.camX - (d.clientX - c.startX) / l.z,
          y: c.camY - (d.clientY - c.startY) / l.z,
          z: l.z
        });
        return;
      }
      const g = v(d.clientX, d.clientY);
      if (c.kind === "erasing") {
        const k = wr(d).map((M) => v(M.clientX, M.clientY)), I = [{ x: c.lastX, y: c.lastY }, ...k];
        s((M) => {
          let z = M;
          for (let N = 1; N < I.length; N++)
            z = Ir(z, I[N - 1], I[N], c.radius, l.z, c);
          return z;
        });
        const S = k.at(-1);
        S && (m(S), u({ ...c, lastX: S.x, lastY: S.y }));
        return;
      }
      if (c.kind === "connect") {
        const k = i.current, I = new Map(k.map((M) => [M.id, M])), S = [...k].reverse().find((M) => M.id !== c.fromId && kn.includes(M.type) && Le(M, g.x, g.y, l.z, I, k));
        u({ ...c, toX: g.x, toY: g.y, hoverId: (S == null ? void 0 : S.id) ?? null });
        return;
      }
      if (c.kind === "bend") {
        const k = i.current, I = k.find((D) => D.id === c.id);
        if (!I) return;
        const S = qt(I, new Map(k.map((D) => [D.id, D])), k), M = S.end.x - S.start.x, z = S.end.y - S.start.y, N = Math.hypot(M, z) || 1, Y = (S.start.x + S.end.x) / 2, C = (S.start.y + S.end.y) / 2, T = (g.x - Y) * (-z / N) + (g.y - C) * (M / N);
        s((D) => D.map((F) => F.id === c.id ? { ...F, bend: T } : F));
        return;
      }
      if (c.kind === "orthogonal-segment") {
        const k = i.current, I = k.find((T) => T.id === c.id);
        if (!I) return;
        const S = qt(I, new Map(k.map((T) => [T.id, T])), k), M = S.routing === "orthogonal" ? S.pathPoints : void 0;
        if (!M || M.length < 2) return;
        const z = M[c.segmentIndex], N = M[c.segmentIndex + 1];
        if (!z || !N) return;
        const Y = z.x === N.x ? g.x : g.y, C = ds(M, c.segmentIndex, Y);
        s((T) => T.map((D) => D.id === c.id ? { ...D, routing: "orthogonal", orthogonalVariant: void 0, orthogonalWaypoints: C.slice(1, -1).map((F) => ({ x: F.x, y: F.y })) } : D));
        return;
      }
      if (c.kind === "arrow-endpoint") {
        const k = i.current, I = k.find((C) => C.id === c.id);
        if (!I) return;
        const S = new Map(k.map((C) => [C.id, C])), M = qt(I, S, k), z = c.endpoint === "start" ? M.end : M.start, N = [...k].reverse().find((C) => C.id !== I.id && kn.includes(C.type) && Le(C, g.x, g.y, l.z, S, k)), Y = N ? Se(N, z.x, z.y) : { x: g.x, y: g.y };
        u({ ...c, hoverId: (N == null ? void 0 : N.id) ?? null }), s((C) => C.map((T) => {
          if (T.id !== I.id) return T;
          const D = c.endpoint === "start" ? Y : z, F = c.endpoint === "end" ? Y : z;
          return {
            ...T,
            x: D.x,
            y: D.y,
            w: F.x - D.x,
            h: F.y - D.y,
            fromId: c.endpoint === "start" ? N == null ? void 0 : N.id : T.fromId,
            toId: c.endpoint === "end" ? N == null ? void 0 : N.id : T.toId
          };
        }));
        return;
      }
      if (c.kind === "marquee") {
        u({ ...c, curX: g.x, curY: g.y });
        const k = Math.min(c.startX, g.x), I = Math.max(c.startX, g.x), S = Math.min(c.startY, g.y), M = Math.max(c.startY, g.y), z = Math.min(c.screenStartX, d.clientX), N = Math.max(c.screenStartX, d.clientX), Y = Math.min(c.screenStartY, d.clientY), C = Math.max(c.screenStartY, d.clientY), T = /* @__PURE__ */ new Map();
        (b = e.current) == null || b.querySelectorAll("[data-canvas-shape-id]").forEach((F) => {
          const W = F.dataset.canvasShapeId;
          W && T.set(W, F.getBoundingClientRect());
        });
        const D = i.current.filter((F) => {
          if (F.locked) return !1;
          const W = T.get(F.id);
          if (W)
            return W.right >= z && W.left <= N && W.bottom >= Y && W.top <= C;
          const Z = bt(F);
          return Z.maxX >= k && Z.minX <= I && Z.maxY >= S && Z.minY <= M;
        }).map((F) => F.id);
        y(h(new Set(D)));
        return;
      }
      if (c.kind === "lasso") {
        const k = 2 / Math.max(l.z, 0.1);
        let I = c.points;
        for (const S of wr(d)) {
          const M = v(S.clientX, S.clientY), z = I[I.length - 1];
          (!z || Math.hypot(M.x - z.x, M.y - z.y) >= k) && (I = [...I, M]);
        }
        I !== c.points && u({ ...c, points: I });
        return;
      }
      if (c.kind === "move") {
        let k = g.x - c.startX, I = g.y - c.startY;
        const S = c.origin;
        if (t) {
          const M = (() => {
            let Y = 1 / 0, C = 1 / 0, T = -1 / 0, D = -1 / 0;
            return S.forEach((F) => {
              const W = bt({ ...F, x: F.x + k, y: F.y + I });
              Y = Math.min(Y, W.minX), C = Math.min(C, W.minY), T = Math.max(T, W.maxX), D = Math.max(D, W.maxY);
            }), { minX: Y, minY: C, maxX: T, maxY: D };
          })(), z = i.current.filter((Y) => !S.has(Y.id)), N = Bs(M, z, l.z);
          k += N.dx, I += N.dy, p(N.guides);
        } else
          p([]);
        s((M) => M.map((z) => {
          var Y;
          const N = S.get(z.id);
          return N ? {
            ...z,
            x: N.x + k,
            y: N.y + I,
            points: (Y = N.points) == null ? void 0 : Y.map(([C, T]) => [C + k, T + I]),
            ...N.type === "arrow" && N.orthogonalWaypoints ? { orthogonalWaypoints: N.orthogonalWaypoints.map((C) => ({ x: C.x + k, y: C.y + I })) } : {}
          } : z;
        }));
        return;
      }
      if (c.kind === "drawing") {
        if (c.pointerId !== d.pointerId) return;
        x.move(d);
        return;
      }
      if (c.kind === "creating") {
        s((k) => k.map((I) => I.id === c.id ? { ...I, w: g.x - c.startX, h: g.y - c.startY } : I));
        return;
      }
      if (c.kind === "rotate") {
        const k = i.current.find((z) => z.id === c.id);
        if (!k) return;
        const I = Gt(k), S = Math.atan2(g.y - I.y, g.x - I.x);
        let M = c.startRotation + (S - c.startAngle);
        d.shiftKey && (M = Math.round(M / (Math.PI / 12)) * (Math.PI / 12)), s((z) => z.map((N) => N.id === c.id ? { ...N, rotation: M } : N));
        return;
      }
      if (c.kind === "rotate-selection") {
        const { pivot: k } = c;
        let I = Math.atan2(g.y - k.y, g.x - k.x) - c.startAngle;
        d.shiftKey && (I = Math.round(I / (Math.PI / 12)) * (Math.PI / 12));
        const S = new Set(c.ids), M = new Map(br(c.start, S, I, k).filter((z, N) => z !== c.start[N]).map((z) => [z.id, z]));
        s((z) => z.map((N) => M.get(N.id) ?? N));
        return;
      }
      if (c.kind === "resize") {
        const { start: k, handle: I } = c, S = bn(k, g.x, g.y);
        s((M) => M.map((z) => {
          if (z.id !== k.id) return z;
          let { x: N, y: Y, w: C, h: T } = k;
          if (I.includes("e") && (C = Math.max(20, S.x - k.x)), I.includes("s") && (T = Math.max(20, S.y - k.y)), I.includes("w")) {
            const D = k.x + k.w;
            N = Math.min(S.x, D - 20), C = D - N;
          }
          if (I.includes("n")) {
            const D = k.y + k.h;
            Y = Math.min(S.y, D - 20), T = D - Y;
          }
          return { ...z, x: N, y: Y, w: C, h: T, manualSize: z.type === "text" ? !0 : z.manualSize };
        }));
      }
    };
    return window.addEventListener("pointermove", w), () => {
      window.removeEventListener("pointermove", w);
    };
  }, [
    u,
    o,
    e,
    x,
    h,
    r,
    t,
    n,
    y,
    i,
    v
  ]);
}
function Nl(t) {
  Yl(t), zl(t);
}
const Pl = Math.PI * 2;
function Qe(t, e) {
  return Math.hypot(t[0] - e[0], t[1] - e[1]);
}
function El(t) {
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
function Fo(t, e) {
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
      const m = s / a;
      n.push([o[0] + (i[0] - o[0]) * m, o[1] + (i[1] - o[1]) * m]);
    }
  }
  return n.push([t[0][0], t[0][1]]), n;
}
function Oo(t, e, n, r, o) {
  const i = [];
  for (let a = 0; a <= o; a++) {
    const s = a / o * Pl;
    i.push([t + n * Math.cos(s), e + r * Math.sin(s)]);
  }
  return i;
}
function Tl(t, e = 24) {
  const n = [];
  for (const S of t) {
    const M = n[n.length - 1];
    (!M || Qe(M, S) > 0.01) && n.push(S);
  }
  if (n.length < 2) return null;
  let r = 1 / 0, o = 1 / 0, i = -1 / 0, a = -1 / 0;
  for (const [S, M] of n)
    r = Math.min(r, S), o = Math.min(o, M), i = Math.max(i, S), a = Math.max(a, M);
  const s = i - r, m = a - o, p = Math.hypot(s, m);
  if (p < e) return null;
  const u = n[0], y = n[n.length - 1], h = El(n), v = Qe(u, y);
  if (v >= p * 0.8 && Math.max(...n.map((M) => Yr(M, u, y))) <= Math.max(3, v * 0.07) && h <= v * 1.15)
    return { kind: "line", points: [[u[0], u[1]], [y[0], y[1]]] };
  if (v > Math.max(p * 0.25, 12) || n.length < 8) return null;
  const x = (r + i) / 2, w = (o + a) / 2, d = Math.max(s / 2, 1), c = Math.max(m / 2, 1);
  let l = 0;
  for (const [S, M] of n) {
    const z = Math.hypot((S - x) / d, (M - w) / c);
    l += Math.abs(z - 1) * Math.min(d, c);
  }
  l /= n.length;
  const g = [...n.slice(0, -1), u], f = kr(g, p * 0.09).slice(0, -1), b = f.length, k = b >= 3 ? Fo(n, f) : 1 / 0, I = Math.max(2, p / 60);
  if (b >= 3 && b <= 6 && k < l * 0.8 && k <= p * 0.05) {
    if (b === 4) {
      const S = [[r, o], [i, o], [i, a], [r, a]];
      return Fo(n, S) <= p * 0.06 ? { kind: "rectangle", points: cr(S, I) } : { kind: "rectangle", points: cr(f, I) };
    }
    return { kind: b === 3 ? "triangle" : "polygon", points: cr(f, I) };
  }
  if (l <= Math.min(d, c) * 0.18 + 2) {
    const S = Math.abs(d - c) <= Math.max(d, c) * 0.15, M = (d + c) / 2;
    return S ? { kind: "circle", points: Oo(x, w, M, M, 72) } : { kind: "ellipse", points: Oo(x, w, d, c, 72) };
  }
  return null;
}
const Ll = 550, Dl = 6, Fl = 28;
function Ol(t) {
  const e = st(t);
  e.current = t;
  const n = st([]), r = st([]), o = st(null), i = st(null), a = st(null), s = st(null), m = ne(() => {
    const p = () => {
      s.current !== null && clearTimeout(s.current), s.current = null;
    }, u = () => {
      var k;
      s.current = null;
      const c = e.current, l = a.current, g = c.activeDrawRef.current;
      if (!c.holdToShape || !l || l.snapped || (g == null ? void 0 : g.id) !== l.shapeId || !g.points) return;
      v(), x();
      const f = Math.max(c.cameraRef.current.z, 0.1), b = Tl(g.points, Fl / f);
      if (b) {
        if (l.snapped = !0, g.pressures && g.pressures.length > 0) {
          const I = g.pressures.reduce((S, M) => S + M, 0) / g.pressures.length;
          g.pressures = b.points.map(() => I);
        }
        g.points = b.points, h(), (k = c.onShapeRecognized) == null || k.call(c, b.kind);
      }
    }, y = (c, l) => {
      const g = a.current;
      !e.current.holdToShape || !g || g.snapped || g.anchor && Math.hypot(c - g.anchor.x, l - g.anchor.y) <= Dl || (g.anchor = { x: c, y: l }, p(), s.current = setTimeout(u, Ll));
    }, h = () => {
      const c = e.current;
      $n(
        c.liveStrokeCanvasRef.current,
        c.pendingDrawsRef.current,
        c.activeDrawRef.current,
        c.cameraRef.current,
        window.devicePixelRatio || 1
      );
    }, v = () => {
      o.current !== null && cancelAnimationFrame(o.current), o.current = null;
    }, x = () => {
      var b;
      const c = e.current, l = c.activeDrawRef.current, g = n.current.splice(0), f = r.current.splice(0);
      (l == null ? void 0 : l.id) === ((b = a.current) == null ? void 0 : b.shapeId) && (l != null && l.points) && Lo(
        l.points,
        g,
        c.cameraRef.current.z,
        l.type === "draw" ? l.inkStyle : void 0,
        l.pressures,
        f
      );
    }, w = () => {
      i.current = null;
      const c = e.current, l = c.pendingDrawsRef.current.filter((g) => !c.queuedDrawIdsRef.current.has(g.id));
      if (l.length !== 0) {
        for (const g of l) c.queuedDrawIdsRef.current.add(g.id);
        c.commitDrawBatch(l);
      }
    };
    return {
      start(c, l) {
        v(), n.current = [], r.current = [], p(), a.current = { shapeId: c.id, pointerId: l.pointerId, raw: !1, anchor: null, snapped: !1 }, e.current.activeDrawRef.current = c, e.current.applyInteraction({ kind: "drawing", id: c.id, pointerId: l.pointerId }), Number.isFinite(l.clientX) && Number.isFinite(l.clientY) && y(l.clientX, l.clientY), h();
      },
      move(c) {
        const l = e.current, g = a.current, f = l.activeDrawRef.current;
        if (!(!g || g.pointerId !== c.pointerId || (f == null ? void 0 : f.id) !== g.shapeId || !f.points || l.interactionRef.current.kind !== "drawing")) {
          if (c.type === "pointerrawupdate") {
            if (zr()) return;
            g.raw = !0;
          } else if (g.raw)
            return;
          if (!g.snapped) {
            if (c.shiftKey) {
              v(), n.current = [], r.current = [];
              const b = l.toPage(c.clientX, c.clientY);
              f.points = [f.points[0], [b.x, b.y]], f.pressures && (f.pressures = [f.pressures[0], f.pressures[f.pressures.length - 1]]), h();
              return;
            }
            for (const b of wr(c)) {
              const k = l.toPage(b.clientX, b.clientY);
              n.current.push([k.x, k.y]), r.current.push(b.pointerType === "pen" && b.pressure > 0 ? b.pressure : Number.NaN);
            }
            Number.isFinite(c.clientX) && Number.isFinite(c.clientY) && y(c.clientX, c.clientY), o.current === null && (o.current = requestAnimationFrame(() => {
              o.current = null, x(), h();
            }));
          }
        }
      },
      finish: (c, l = !1) => {
        const g = a.current;
        if (c && (g == null ? void 0 : g.pointerId) !== c.pointerId) return;
        const f = e.current;
        p(), v(), g != null && g.snapped && (n.current = []), g != null && g.snapped && (r.current = []), x();
        const b = f.activeDrawRef.current;
        if (g && (b == null ? void 0 : b.id) === g.shapeId && b.points) {
          if (!g.snapped && (c == null ? void 0 : c.type) === "pointerup" && Number.isFinite(c.clientX) && Number.isFinite(c.clientY)) {
            const k = f.toPage(c.clientX, c.clientY);
            Lo(
              b.points,
              [[k.x, k.y]],
              f.cameraRef.current.z,
              b.type === "draw" ? b.inkStyle : void 0,
              b.pressures,
              [Number.NaN]
            );
          }
          f.pendingDrawsRef.current.push($l(b)), f.activeDrawRef.current = null, f.pointers.current.delete(g.pointerId), f.interactionRef.current.kind === "drawing" && f.applyInteraction({ kind: "none" }), h();
        }
        a.current = null, l ? (i.current !== null && cancelAnimationFrame(i.current), w()) : i.current === null && (i.current = requestAnimationFrame(w));
      },
      cancel() {
        var g;
        p(), v(), n.current = [], r.current = [];
        const c = e.current, l = a.current;
        l && ((g = c.activeDrawRef.current) == null ? void 0 : g.id) === l.shapeId && (c.activeDrawRef.current = null, c.pointers.current.delete(l.pointerId), c.interactionRef.current.kind === "drawing" && c.applyInteraction({ kind: "none" }), h()), a.current = null;
      }
    };
  }, []);
  return Xt(() => {
    const p = t.containerRef.current, u = (x) => {
      x.target === p && e.current.pointers.current.has(x.pointerId) && !(p != null && p.hasPointerCapture(x.pointerId)) && m.finish(x);
    }, y = () => {
      m.finish(void 0, !0);
      const x = e.current;
      x.interactionRef.current.kind === "pinch" && x.applyInteraction({ kind: "none" }), x.interactionRef.current.kind === "none" && x.pointers.current.clear();
    }, h = () => {
      document.visibilityState === "hidden" && y();
    }, v = (x) => {
      x.key === "Escape" && a.current && x.target instanceof Node && (p != null && p.contains(x.target)) && (x.preventDefault(), m.cancel());
    };
    return window.addEventListener("pointerrawupdate", m.move), window.addEventListener("blur", y), window.addEventListener("keydown", v), document.addEventListener("visibilitychange", h), p == null || p.addEventListener("lostpointercapture", u), () => {
      window.removeEventListener("pointerrawupdate", m.move), window.removeEventListener("blur", y), window.removeEventListener("keydown", v), document.removeEventListener("visibilitychange", h), p == null || p.removeEventListener("lostpointercapture", u), o.current !== null && cancelAnimationFrame(o.current), i.current !== null && cancelAnimationFrame(i.current), s.current !== null && clearTimeout(s.current), s.current = null, o.current = null, i.current = null, n.current = [], a.current = null;
    };
  }, [m, t.containerRef]), m;
}
function Wl({ containerRef: t, penModeRef: e, toolRef: n }) {
  Xt(() => {
    const r = t.current;
    if (!r) return;
    const o = r.ownerDocument, i = o.defaultView, a = /* @__PURE__ */ new Set(), s = (u) => {
      const y = Array.from(u.changedTouches), h = u.type !== "touchstart" && y.some((l) => a.has(l.identifier));
      if (u.type !== "touchstart")
        for (const l of y) a.delete(l.identifier);
      if (u.type === "touchcancel") return;
      const v = u.target instanceof Element ? u.target : null;
      if (v != null && v.closest("button, input, textarea, select, a, [data-canvas-inspector], [data-canvas-pen-palette]")) return;
      const x = n.current, w = x === "draw" || x === "highlighter" || x === "eraser", d = y.some((l) => l.touchType === "stylus"), c = u.type === "touchstart" && zr() && x !== "note" && x !== "text" && !(v != null && v.closest('[contenteditable="true"]')) && y.some((l) => {
        const g = l.radiusX || 0;
        return l.clientX - g < 10 || l.clientX + g > ((i == null ? void 0 : i.innerWidth) ?? 1 / 0) - 10;
      });
      if (!(!h && !e.current && !w && !d && !c)) {
        if (u.type === "touchstart")
          for (const l of y)
            Number.isFinite(l.identifier) && a.add(l.identifier);
        u.cancelable && u.preventDefault();
      }
    }, m = (u) => {
      const y = u.target instanceof Node && r.contains(u.target), h = o.activeElement && r.contains(o.activeElement);
      (y || h) && u.cancelable && u.preventDefault();
    }, p = { passive: !1, capture: !0 };
    for (const u of ["touchstart", "touchend", "touchcancel"])
      r.addEventListener(u, s, p);
    for (const u of ["gesturestart", "gesturechange", "gestureend"])
      o.addEventListener(u, m, p);
    return () => {
      for (const u of ["touchstart", "touchend", "touchcancel"])
        r.removeEventListener(u, s, !0);
      for (const u of ["gesturestart", "gesturechange", "gestureend"])
        o.removeEventListener(u, m, !0);
    };
  }, [t, e, n]);
}
const _l = {
  line: "직선",
  circle: "원",
  ellipse: "타원",
  triangle: "삼각형",
  rectangle: "사각형",
  polygon: "다각형"
};
function Al({
  containerRef: t,
  editorRef: e,
  pointers: n,
  interactionRef: r,
  editingIdRef: o,
  cameraRef: i,
  shapesRef: a,
  selectedRef: s,
  toolRef: m,
  penModeRef: p,
  activeColorRef: u,
  drawColorRef: y,
  drawCustomColorRef: h,
  drawStrokeWidth: v,
  drawInkStyle: x,
  eraserSettings: w,
  holdToShape: d = !1,
  objectSnapEnabled: c,
  camera: l,
  shapes: g,
  selected: f,
  isSpaceDown: b,
  textualTypes: k,
  setCamera: I,
  setShapes: S,
  setEditingId: M,
  setEraserPos: z,
  setGuides: N,
  setAnnouncement: Y,
  applyInteraction: C,
  selectNow: T,
  beginHistory: D,
  endHistory: F,
  cancelHistory: W,
  commit: Z,
  onToolChange: O,
  expandToGroups: A,
  toPage: H,
  createId: R,
  liveStrokeCanvasRef: q,
  activeDrawRef: K,
  pendingDrawsRef: Q,
  queuedDrawIdsRef: it,
  commitDrawBatch: ct,
  setIsPenMode: tt
}) {
  Wl({ containerRef: t, penModeRef: p, toolRef: m });
  const ft = Ol({
    containerRef: t,
    pointers: n,
    interactionRef: r,
    cameraRef: i,
    toPage: H,
    applyInteraction: C,
    liveStrokeCanvasRef: q,
    activeDrawRef: K,
    pendingDrawsRef: Q,
    queuedDrawIdsRef: it,
    commitDrawBatch: ct,
    holdToShape: d,
    onShapeRecognized: (P) => Y(`도형으로 바꿈: ${_l[P]}`)
  }), E = Xl({
    drawing: ft,
    containerRef: t,
    editorRef: e,
    pointers: n,
    interactionRef: r,
    editingIdRef: o,
    cameraRef: i,
    shapesRef: a,
    selectedRef: s,
    toolRef: m,
    penModeRef: p,
    activeColorRef: u,
    drawColorRef: y,
    drawCustomColorRef: h,
    drawStrokeWidth: v,
    drawInkStyle: x,
    eraserSettings: w,
    camera: l,
    shapes: g,
    selected: f,
    isSpaceDown: b,
    textualTypes: k,
    setShapes: S,
    setEditingId: M,
    applyInteraction: C,
    selectNow: T,
    beginHistory: D,
    cancelHistory: W,
    commit: Z,
    onToolChange: O,
    expandToGroups: A,
    toPage: H,
    createId: R,
    liveStrokeCanvasRef: q,
    activeDrawRef: K,
    pendingDrawsRef: Q,
    setIsPenMode: tt
  });
  return Nl({
    objectSnapEnabled: c,
    drawing: ft,
    containerRef: t,
    pointers: n,
    interactionRef: r,
    cameraRef: i,
    shapesRef: a,
    setCamera: I,
    setShapes: S,
    setEditingId: M,
    setEraserPos: z,
    setGuides: N,
    setAnnouncement: Y,
    applyInteraction: C,
    selectNow: T,
    endHistory: F,
    commit: Z,
    onToolChange: O,
    expandToGroups: A,
    toPage: H,
    createId: R
  }), E;
}
function Hl(t) {
  vl(t);
  const e = ne(() => ({
    get current() {
      return t.toolRef.current === "highlighter" ? "draw" : t.toolRef.current;
    },
    set current(n) {
      t.toolRef.current = n;
    }
  }), [t.toolRef]);
  return wl({ ...t, toolRef: e }), Al(t);
}
function Bl({
  isDarkMode: t,
  tool: e,
  isSpaceDown: n,
  interaction: r,
  zoom: o
}) {
  const i = n || r.kind === "pan" ? "grabbing" : e === "hand" ? "grab" : e === "draw" || e === "lasso" ? "crosshair" : e === "eraser" ? "cell" : e === "select" ? "default" : "crosshair", a = t ? rt.gridDark : rt.gridLight, s = 40 * o;
  return { cursor: i, gridColor: a, gridSize: s, strokeColorOf: (p) => p.strokeColor ? tn(p) : p.color ? yt[p.color].border : t ? "var(--canvas-slate-200)" : rt.ink };
}
const we = { width: 180, height: 120 };
function Kl({ shapes: t, camera: e, isDarkMode: n, viewSize: r, onCenter: o }) {
  const i = st(null), a = st(!1), s = (c) => {
    const l = bt(c);
    return { x: l.minX, y: l.minY, width: l.maxX - l.minX, height: l.maxY - l.minY };
  }, m = t.length > 0 ? t.map(s).reduce((c, l) => ({
    x: Math.min(c.x, l.x),
    y: Math.min(c.y, l.y),
    width: Math.max(c.x + c.width, l.x + l.width) - Math.min(c.x, l.x),
    height: Math.max(c.y + c.height, l.y + l.height) - Math.min(c.y, l.y)
  })) : { x: 0, y: 0, width: 0, height: 0 }, p = {
    x: e.x,
    y: e.y,
    width: r.width / e.z,
    height: r.height / e.z
  }, u = Ca(m, p, we), y = (c) => {
    const l = i.current;
    if (!l) return null;
    const g = l.getBoundingClientRect(), f = g.width > 0 ? we.width / g.width : 1, b = g.height > 0 ? we.height / g.height : 1;
    return u.toWorld({
      x: (c.clientX - g.left) * f,
      y: (c.clientY - g.top) * b
    });
  }, h = (c) => {
    c.stopPropagation(), c.preventDefault(), a.current = !0;
    try {
      c.currentTarget.setPointerCapture(c.pointerId);
    } catch {
    }
    const l = y(c);
    l && o(l);
  }, v = (c) => {
    if (!a.current) return;
    c.stopPropagation();
    const l = y(c);
    l && o(l);
  }, x = (c) => {
    c.stopPropagation(), a.current = !1;
  }, w = u.toMinimap(p);
  return /* @__PURE__ */ X(
    "div",
    {
      ref: i,
      "data-canvas-minimap": "true",
      role: "presentation",
      className: `absolute z-30 border rounded-lg overflow-hidden shadow-md cursor-crosshair ${n ? "bg-slate-900/90 border-slate-700" : "bg-white/90 border-slate-300"}`,
      style: { right: 12, bottom: 12, width: we.width, height: we.height },
      onPointerDown: h,
      onPointerMove: v,
      onPointerUp: x,
      onClick: (c) => c.stopPropagation(),
      children: /* @__PURE__ */ U("svg", { width: we.width, height: we.height, className: "block", children: [
        t.map((c) => {
          const l = s(c), g = u.toMinimap(l), f = c.color ? yt[c.color].bg : rt.marqueeFill;
          return /* @__PURE__ */ X(
            "rect",
            {
              "data-canvas-minimap-shape": c.id,
              x: g.x,
              y: g.y,
              width: Math.max(1.5, g.width),
              height: Math.max(1.5, g.height),
              fill: f,
              stroke: n ? "#475569" : "#94a3b8",
              strokeWidth: 0.5,
              rx: 1
            },
            c.id
          );
        }),
        /* @__PURE__ */ X(
          "rect",
          {
            "data-canvas-minimap-view": "true",
            x: w.x,
            y: w.y,
            width: Math.max(2, w.width),
            height: Math.max(2, w.height),
            fill: "none",
            stroke: rt.blue,
            strokeWidth: 1.2
          }
        )
      ] })
    }
  );
}
if (typeof document < "u" && !document.querySelector("style[data-invoicex-canvas]")) {
  const t = document.createElement("style");
  t.setAttribute("data-invoicex-canvas", ""), t.textContent = ss, document.head.appendChild(t);
}
const ke = 0.1, ae = 4, Wo = ["note", "card", "text", "rect", "ellipse", "triangle", "diamond", "hexagon", "star", "frame", "arrow"];
function Li(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function _o(t, e, n) {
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
        return Li(r);
    }
  });
}
function lr(t, e, n) {
  return t.map((r) => e.has(r.id) && r.type === "draw" && !r.locked ? { ...r, ...n } : r);
}
function jl(t, e) {
  const n = Math.min(...t.map((s) => s.x)), r = Math.min(...t.map((s) => s.y)), o = Math.max(...t.map((s) => s.x + s.w)), i = Math.max(...t.map((s) => s.y + s.h)), a = Math.max(1, e.split(`
`).length);
  return { x: n, y: r, w: Math.max(120, o - n), h: Math.max(44, Math.min(i - r, a * 40)) };
}
function ur(t = "s") {
  return `${t}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}
const Zl = ya(function({
  boardIdentity: e = "standalone",
  isDarkMode: n,
  tool: r,
  activeColor: o,
  defaultActiveColor: i,
  onActiveColorChange: a,
  drawStrokeWidth: s,
  onDrawStrokeWidthChange: m,
  onToolChange: p,
  onDirty: u,
  onZoomChange: y,
  onSelectionChange: h,
  shapes: v,
  onShapesChange: x,
  peerCursors: w,
  onLocalCursor: d,
  renderDiagram: c,
  onRecognizeHandwriting: l,
  onSaveSelectionImage: g,
  drawInkStyle: f,
  onDrawInkStyleChange: b,
  objectSnapEnabled: k,
  onObjectSnapEnabledChange: I,
  showGrid: S,
  onShowGridChange: M,
  showMinimap: z,
  onShowMinimapChange: N
}, Y) {
  var Ar, Hr, Br, Kr, jr;
  const {
    drawInkStyle: C,
    objectSnapEnabled: T,
    showGrid: D,
    minimapEnabled: F,
    eraserSettings: W,
    holdToShape: Z,
    selectInkStyle: O,
    selectObjectSnap: A,
    selectMinimap: H,
    selectEraserSettings: R,
    selectHoldToShape: q
  } = Ac({
    drawInkStyle: f,
    onDrawInkStyleChange: b,
    objectSnapEnabled: k,
    onObjectSnapEnabledChange: I,
    showGrid: S,
    onShowGridChange: M,
    showMinimap: z,
    onShowMinimapChange: N
  }), {
    containerRef: K,
    editorRef: Q,
    setLocalShapes: it,
    controlled: ct,
    shapes: tt,
    setShapes: ft,
    camera: E,
    setCamera: P,
    cameraRef: G,
    selected: $,
    selectedRef: L,
    editingId: B,
    setEditingId: lt,
    editingIdRef: kt,
    interaction: ht,
    interactionRef: ot,
    applyInteraction: gt,
    isSpaceDown: et,
    setIsSpaceDown: Ft,
    guides: ve,
    setGuides: $e,
    announcement: zt,
    setAnnouncement: vt,
    showInspectorPalette: Ie,
    setShowInspectorPalette: se,
    eraserPos: It,
    setEraserPos: Nt,
    isPenMode: Ot,
    setIsPenMode: Yt,
    penModeRef: oe,
    setActiveColor: Wt,
    activeColorRef: Ce,
    drawColor: St,
    setDrawColor: jt,
    drawColorRef: Ut,
    drawCustomColorRef: ce,
    drawCustomColor: Pn,
    setDrawCustomColor: en,
    drawStrokeWidth: le,
    setDrawStrokeWidth: Xe,
    installedFontFamilies: En,
    pointers: ze,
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
    shapesRef: mt,
    liveStrokeCanvasRef: ue,
    activeDrawRef: j,
    pendingDrawsRef: J,
    queuedDrawIdsRef: at,
    commitDrawBatch: xt
  } = Uc({
    boardIdentity: e,
    tool: r,
    activeColor: o,
    defaultActiveColor: i,
    onActiveColorChange: a,
    controlledShapes: v,
    onShapesChange: x,
    onDirty: u,
    defaultDrawStrokeWidth: s
  }), ie = dt.useRef(s);
  dt.useEffect(() => {
    s === void 0 || ie.current === s || (ie.current = s, Xe(s));
  }, [s, Xe]);
  const Vt = dt.useRef(m);
  Vt.current = m, dt.useEffect(() => {
    var _;
    (_ = Vt.current) == null || _.call(Vt, le);
  }, [le]);
  const Fn = dt.useRef(null), [On, Nr] = dt.useState(!1), [Wn, Di] = dt.useState(""), [_n, An] = dt.useState(-1), Pr = dt.useRef(null), He = dt.useMemo(() => dl(tt, Wn), [tt, Wn]);
  dt.useEffect(() => {
    var _;
    On && ((_ = Pr.current) == null || _.focus());
  }, [On]);
  const de = () => {
    var nt;
    const _ = (nt = K.current) == null ? void 0 : nt.getBoundingClientRect();
    return { width: (_ == null ? void 0 : _.width) ?? 0, height: (_ == null ? void 0 : _.height) ?? 0 };
  }, Er = dt.useCallback((_, nt) => {
    if (nt.length === 0) return;
    const V = (_ % nt.length + nt.length) % nt.length;
    An(V);
    const pt = nt[V];
    Zt(/* @__PURE__ */ new Set([pt]));
    const Mt = mt.current.find((Ke) => Ke.id === pt);
    if (!Mt) return;
    const { width: At, height: Tt } = de();
    if (At <= 0 || Tt <= 0) return;
    const wt = bt(Mt), Ct = Math.min(
      1,
      G.current.z,
      Math.max(ke, Math.min(At / (wt.maxX - wt.minX + 160), Tt / (wt.maxY - wt.minY + 160)))
    );
    P(sr(
      { x: (wt.minX + wt.maxX) / 2, y: (wt.minY + wt.maxY) / 2 },
      At,
      Tt,
      Ct
    )), vt(`${pt}로 이동`);
  }, [G, Zt, vt, P, mt]), Fi = dt.useCallback((_) => {
    Er(_n + _, He);
  }, [_n, He, Er]), Tr = dt.useCallback(() => {
    var _;
    Nr(!1), (_ = K.current) == null || _.focus();
  }, [K]), Hn = dt.useCallback(() => {
    const _ = mn(mt.current), { width: nt, height: V } = de();
    !_ || nt <= 0 || V <= 0 || P(Re(_, nt, V, ke, ae));
  }, [P, mt]), Bn = dt.useCallback(() => {
    const _ = L.current, nt = mn(mt.current.filter((Mt) => _.has(Mt.id))), { width: V, height: pt } = de();
    !nt || V <= 0 || pt <= 0 || P(Re(nt, V, pt, ke, ae));
  }, [L, P, mt]), Kn = dt.useCallback(() => {
    const { width: _, height: nt } = de(), V = G.current, pt = V.x + _ / 2 / V.z, Mt = V.y + nt / 2 / V.z;
    P({ x: pt - _ / 2 / ae, y: Mt - nt / 2 / ae, z: ae });
  }, [G, P]), Oi = dt.useCallback((_) => {
    const nt = L.current, V = mt.current, { width: pt, height: Mt } = de();
    if (V.length === 0 || pt <= 0 || Mt <= 0) return;
    const At = Re(mn(V), pt, Mt, ke, ae).z, Tt = mn(V.filter((Ke) => nt.has(Ke.id))), wt = Tt ? Re(Tt, pt, Mt, ke, ae).z : null, Ct = Xa(G.current.z, At, wt, _);
    Ct && (Ct === "all" ? Hn() : Ct === "selection" ? Bn() : Kn());
  }, [G, Hn, Bn, L, mt, Kn]), Wi = dt.useCallback((_) => {
    const nt = mt.current.find((At) => At.id === _), { width: V, height: pt } = de();
    if (!nt || V <= 0 || pt <= 0) return;
    const Mt = bt(nt);
    ul(Mt, G.current, V, pt) || P(sr(
      { x: (Mt.minX + Mt.maxX) / 2, y: (Mt.minY + Mt.maxY) / 2 },
      V,
      pt,
      G.current.z
    ));
  }, [G, P, mt]), _i = dt.useCallback((_) => {
    const { width: nt, height: V } = de();
    nt <= 0 || V <= 0 || P(sr(_, nt, V, G.current.z));
  }, [G, P]), Lr = dt.useRef(void 0);
  Lr.current = {
    openFind: () => {
      An(-1), Nr(!0);
    },
    fitAll: Hn,
    fitSelection: Bn,
    zoomMax: Kn,
    smartZoom: Oi,
    revealShape: Wi
  }, ee(() => {
    const _ = ue.current, nt = K.current;
    if (!_ || !nt) return;
    const V = () => {
      const Mt = Il(_, nt.clientWidth, nt.clientHeight, window.devicePixelRatio || 1), At = new Set(tt.map((Tt) => Tt.id));
      J.current = J.current.filter((Tt) => !At.has(Tt.id));
      for (const Tt of At) at.current.delete(Tt);
      $n(_, J.current, j.current, G.current, Mt);
    };
    if (V(), typeof ResizeObserver > "u")
      return window.addEventListener("resize", V), () => window.removeEventListener("resize", V);
    const pt = new ResizeObserver(V);
    return pt.observe(nt), window.addEventListener("resize", V), () => {
      pt.disconnect(), window.removeEventListener("resize", V);
    };
  }, [j, E, G, K, ue, J, at, tt]);
  const jn = ll({
    containerRef: K,
    shapesRef: mt,
    clipboardRef: Fn,
    selectedRef: L,
    commit: _t,
    deleteSelection: _e,
    selectNow: Zt,
    setAnnouncement: vt,
    createId: ur,
    viewportCentre: on
  }), {
    inspectorSelection: sn,
    inspectorShape: Be,
    hoveredShapeId: Ai,
    onContainerPointerMove: Hi,
    onContainerPointerLeave: Bi
  } = Rc({
    containerRef: K,
    camera: E,
    interactionRef: ot,
    toolRef: an,
    pointers: ze,
    shapesRef: mt,
    setCamera: P,
    minZoom: ke,
    maxZoom: ae,
    shapes: tt,
    selected: $,
    editingId: B,
    textualTypes: Wo,
    onZoomChange: y,
    onSelectionChange: h,
    onLocalCursor: d,
    toPage: rn
  }), [Dr, Un] = dt.useState(!1);
  dt.useEffect(() => {
    Be || Un(!1);
  }, [Be]);
  const Rn = dt.useCallback((_) => {
    const nt = new Set(L.current);
    nt.size !== 0 && _t((V) => _o(V, nt, _));
  }, [_t, L]), Ki = dt.useCallback((_) => {
    Xe(_), Rn(_);
  }, [Rn]), ji = dt.useCallback((_) => {
    jt(_);
    const nt = new Set(
      mt.current.filter((V) => V.type === "draw" && L.current.has(V.id)).map((V) => V.id)
    );
    nt.size > 0 && _t((V) => lr(V, nt, { color: _, strokeColor: void 0 }));
  }, [_t, L, jt, mt]), Ui = dt.useCallback((_) => {
    en(_);
    const nt = new Set(
      mt.current.filter((V) => V.type === "draw" && L.current.has(V.id)).map((V) => V.id)
    );
    nt.size > 0 && _t((V) => lr(V, nt, { strokeColor: _ }));
  }, [_t, L, en, mt]), [Gn, Fr] = dt.useState(!1), Ri = dt.useCallback(async () => {
    if (!l || Gn) return;
    const _ = new Set(mt.current.filter((V) => V.type === "draw" && !V.locked && L.current.has(V.id)).map((V) => V.id));
    if (_.size === 0) return;
    const nt = mt.current.filter((V) => _.has(V.id));
    Fr(!0), vt("손글씨 인식 중…");
    try {
      const V = await Ve(() => yn(mt.current, _, !1));
      if (!V) {
        vt("손글씨 이미지를 만들지 못했습니다");
        return;
      }
      const pt = (await l(V)).trim();
      if (!pt) {
        vt("인식된 글자가 없습니다");
        return;
      }
      const Mt = { id: ur(), type: "text", ...jl(nt, pt), text: pt };
      _t((At) => [...At.filter((Tt) => !_.has(Tt.id)), Mt]), Zt(/* @__PURE__ */ new Set([Mt.id])), vt("글자로 변환됨");
    } catch {
      vt("손글씨를 인식하지 못했습니다");
    } finally {
      Fr(!1);
    }
  }, [_t, l, Gn, Zt, L, vt, mt]), [Vn, Or] = dt.useState(!1), Gi = dt.useCallback(async () => {
    if (!g || Vn) return;
    const _ = new Set(L.current);
    if (_.size !== 0) {
      Or(!0), vt("이미지 만드는 중…");
      try {
        const nt = await Ve(() => yn(mt.current, _, !1));
        if (!nt) {
          vt("이미지를 만들지 못했습니다");
          return;
        }
        await g(nt), vt("이미지로 저장했습니다");
      } catch {
        vt("이미지를 저장하지 못했습니다");
      } finally {
        Or(!1);
      }
    }
  }, [g, Vn, L, vt, mt]), Vi = typeof navigator < "u" && typeof ((Ar = navigator.clipboard) == null ? void 0 : Ar.write) == "function" && typeof ClipboardItem < "u", qi = dt.useCallback(() => {
    const _ = new Set(L.current);
    if (_.size === 0) return;
    const nt = Ve(() => yn(mt.current, _, !1)).then((V) => {
      if (!V) throw new Error("No image");
      return V;
    });
    vt("이미지 복사 중…"), navigator.clipboard.write([new ClipboardItem({ "image/png": nt })]).then(() => vt("이미지를 클립보드에 복사했습니다")).catch(() => vt("이미지를 복사하지 못했습니다"));
  }, [L, vt, mt]), {
    onPointerDown: Zi,
    onResizeHandleDown: Ji,
    onRotateHandleDown: Qi,
    onSelectionRotateHandleDown: ta,
    onConnectHandleDown: ea,
    onBendHandleDown: na,
    onOrthogonalSegmentHandleDown: ra,
    onArrowEndpointDown: oa
  } = Hl({
    ref: Y,
    containerRef: K,
    viewActionsRef: Lr,
    editorRef: Q,
    pointers: ze,
    interactionRef: ot,
    cameraRef: G,
    shapesRef: mt,
    toolRef: an,
    penModeRef: oe,
    activeColorRef: Ce,
    drawColorRef: Ut,
    drawCustomColorRef: ce,
    setDrawColor: jt,
    setActiveColor: Wt,
    drawStrokeWidth: le,
    drawInkStyle: C,
    eraserSettings: W,
    holdToShape: Z,
    objectSnapEnabled: T,
    setSelectedStrokeWidth: Rn,
    camera: E,
    shapes: tt,
    selected: $,
    isSpaceDown: et,
    setCamera: P,
    setShapes: ft,
    setEditingId: lt,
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
    onDirty: u,
    onToolChange: p,
    controlled: ct,
    isDarkMode: n,
    minZoom: ke,
    maxZoom: ae,
    textualTypes: Wo,
    selectedRef: L,
    editingIdRef: kt,
    setIsSpaceDown: Ft,
    viewportCentre: on,
    setLocalShapes: it,
    expandToGroups: Dn,
    toPage: rn,
    createId: ur,
    liveStrokeCanvasRef: ue,
    activeDrawRef: j,
    pendingDrawsRef: J,
    queuedDrawIdsRef: at,
    commitDrawBatch: xt,
    setIsPenMode: Yt
  }), { cursor: ia, gridColor: aa, gridSize: Wr, strokeColorOf: sa } = Bl({
    isDarkMode: n,
    tool: r === "highlighter" ? "draw" : r,
    isSpaceDown: et,
    interaction: ht,
    zoom: E.z
  }), qn = (_) => {
    const nt = L.current, V = kt.current, pt = new Set(nt);
    if (V && pt.add(V), pt.size === 0) return;
    const Mt = "strokeWidth" in _, At = Object.keys(_).every((wt) => wt === "color" || wt === "fillColor" || wt === "strokeColor" || wt === "strokeWidth");
    if (sn.length > 0 && sn.every((wt) => wt.type === "draw") && At) {
      const wt = "color" in _ ? _.color : void 0, Ct = "strokeWidth" in _ ? _.strokeWidth : void 0;
      _t((Ke) => lr(Ke, pt, {
        ...wt !== void 0 ? { color: wt } : {},
        ...Ct !== void 0 ? { strokeWidth: Ct } : {},
        // An explicit `strokeColor: undefined` clears the wheel colour.
        ..."strokeColor" in _ ? { strokeColor: _.strokeColor } : {}
      }));
      return;
    }
    if (Mt) {
      const wt = _.strokeWidth;
      if (wt !== void 0 && Object.keys(_).length === 1) {
        _t((Ct) => _o(Ct, pt, wt));
        return;
      }
    }
    _t((wt) => wt.map((Ct) => {
      if (!pt.has(Ct.id) || Ct.locked) return Ct;
      if (!Mt) return { ...Ct, ..._ };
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
          return Li(Ct);
      }
    }));
  }, {
    commitEditorHtml: ca,
    applyFormat: la,
    applyList: ua,
    onEditorKeyDown: da,
    applyCustomFontFamily: ha
  } = Wc({
    editorRef: Q,
    editingId: B,
    setShapes: ft,
    setAnnouncement: vt,
    onDirty: u,
    patchSelected: qn
  }), { renderEditor: fa, renderShapeBody: xa } = Fc({
    camera: E,
    editingId: B,
    isDarkMode: n,
    editorRef: Q,
    commitEditorHtml: ca,
    onEditorKeyDown: da,
    setShapes: ft,
    onDirty: u,
    renderDiagram: c
  }), ma = ht.kind === "marquee" ? ht : null, pa = ht.kind === "lasso" ? ht : null, ga = dt.useCallback(() => {
    var _;
    ze.current.clear(), j.current = null, gt({ kind: "none" }), $n(
      ue.current,
      J.current,
      null,
      G.current,
      window.devicePixelRatio || 1
    ), Yt(!1), p("select"), (_ = K.current) == null || _.focus();
  }, [
    j,
    gt,
    G,
    K,
    ue,
    p,
    J,
    ze,
    Yt
  ]), { shapeById: _r, visiblePaintOrder: Zn } = Oc({
    containerRef: K,
    shapesRef: mt,
    shapes: tt,
    camera: E,
    selected: $,
    editingId: B,
    boardIdentity: e
  });
  return /* @__PURE__ */ U(
    "div",
    {
      ref: K,
      onPointerDown: Zi,
      onPointerMove: Hi,
      onPointerLeave: Bi,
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
        cursor: ia,
        background: n ? rt.canvasDark : rt.canvasLight,
        backgroundImage: D ? `radial-gradient(${aa} 1px, transparent 1px)` : "none",
        backgroundSize: `${Wr}px ${Wr}px`,
        backgroundPosition: `${-E.x * E.z}px ${-E.y * E.z}px`
      },
      children: [
        /* @__PURE__ */ X("style", { children: '.invoicex-canvas .canvas-rich-text ul,.invoicex-canvas .canvas-rich-text ol{margin:0;padding-left:0;list-style:none}.invoicex-canvas .canvas-rich-text ul>li::before{content:"• "}.invoicex-canvas .canvas-rich-text ul[data-list-style="dash"]>li::before{content:"– "}.invoicex-canvas .canvas-rich-text ol{counter-reset:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li{counter-increment:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li::before{content:counter(canvas-list-item) ". "}' }),
        /* @__PURE__ */ X(
          "div",
          {
            "aria-live": "polite",
            role: "status",
            className: "absolute w-px h-px overflow-hidden whitespace-nowrap",
            style: { clip: "rect(0 0 0 0)", clipPath: "inset(50%)" },
            children: zt
          }
        ),
        /* @__PURE__ */ U("div", { className: "absolute inset-0", style: { isolation: "isolate", zIndex: 0 }, children: [
          /* @__PURE__ */ X(
            Rs,
            {
              visiblePaintOrder: Zn,
              selected: $,
              shapeById: _r,
              allShapes: mt.current,
              camera: E,
              interaction: ht,
              eraserPos: It,
              eraserRadius: Cr[W.size],
              guides: T ? ve : [],
              marquee: ma,
              lasso: pa,
              strokeColorOf: sa
            }
          ),
          /* @__PURE__ */ X("canvas", { style: { zIndex: Zn.length + 1 }, ref: ue, "aria-hidden": "true", "data-canvas-live-strokes": "true", className: "absolute inset-0 w-full h-full pointer-events-none" }),
          /* @__PURE__ */ X(
            fc,
            {
              visiblePaintOrder: Zn,
              selected: $,
              editingId: B,
              camera: E,
              shapeById: _r,
              allShapes: mt.current,
              peerCursors: w,
              hoveredShapeId: Ai,
              dotsEnabled: r === "select" && ht.kind === "none",
              isDarkMode: n,
              renderEditor: fa,
              renderShapeBody: xa,
              setEditingId: lt,
              onBendHandleDown: na,
              onOrthogonalSegmentHandleDown: ra,
              onResizeHandleDown: Ji,
              onRotateHandleDown: Qi,
              onSelectionRotateHandleDown: ta,
              onConnectHandleDown: ea,
              onArrowEndpointDown: oa
            }
          )
        ] }),
        Be && (Dr || !!B) && r !== "draw" && r !== "highlighter" && r !== "eraser" && /* @__PURE__ */ X(
          kc,
          {
            shape: Be,
            selection: sn,
            selectionActions: jn,
            shapes: tt,
            camera: E,
            canvasSize: { width: ((Hr = K.current) == null ? void 0 : Hr.clientWidth) ?? 380, height: ((Br = K.current) == null ? void 0 : Br.clientHeight) ?? 190 },
            isDarkMode: n,
            editing: !!B,
            showPalette: Ie,
            installedFontFamilies: En,
            setShowPalette: se,
            setActiveColor: Wt,
            patchSelected: qn,
            applyFormat: la,
            applyList: ua,
            applyCustomFontFamily: ha,
            onClose: () => Un(!1)
          }
        ),
        Be && !Dr && !B && ht.kind === "none" && r !== "draw" && r !== "highlighter" && r !== "eraser" && /* @__PURE__ */ X(
          Tc,
          {
            selection: sn,
            selectionActions: jn,
            onConvertInk: l ? Ri : void 0,
            convertingInk: Gn,
            onSaveImage: g ? Gi : void 0,
            savingImage: Vn,
            onCopyImage: Vi ? qi : void 0,
            camera: E,
            canvasSize: { width: ((Kr = K.current) == null ? void 0 : Kr.clientWidth) ?? 380, height: ((jr = K.current) == null ? void 0 : jr.clientHeight) ?? 190 },
            isDarkMode: n,
            setActiveColor: Wt,
            patchSelected: qn,
            onOpenInspector: () => Un(!0)
          }
        ),
        Ot && /* @__PURE__ */ X(Lc, { isDarkMode: n, onExit: ga }),
        /* @__PURE__ */ X(
          Xc,
          {
            tool: r,
            activeColor: St,
            customColor: Pn,
            onSelectCustomColor: Ui,
            drawStrokeWidth: le,
            drawInkStyle: C,
            objectSnapEnabled: T,
            onSelectInkStyle: O,
            onSelectObjectSnap: A,
            isDarkMode: n,
            onSelectColor: ji,
            onSelectStrokeWidth: Ki,
            onSelectTool: p,
            eraserSettings: W,
            onSelectEraserSettings: R,
            holdToShape: Z,
            onSelectHoldToShape: q
          }
        ),
        On && /* @__PURE__ */ U(
          "div",
          {
            "data-canvas-find": "true",
            className: `absolute z-40 top-3 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 rounded-xl border shadow-lg backdrop-blur-sm ${n ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-300 text-slate-800"}`,
            onPointerDown: (_) => _.stopPropagation(),
            onClick: (_) => _.stopPropagation(),
            children: [
              /* @__PURE__ */ X(
                "input",
                {
                  ref: Pr,
                  "data-canvas-find-input": "true",
                  type: "text",
                  value: Wn,
                  onChange: (_) => {
                    Di(_.target.value), An(-1);
                  },
                  onKeyDown: (_) => {
                    _.key === "Enter" ? (_.preventDefault(), Fi(_.shiftKey ? -1 : 1)) : _.key === "Escape" && (_.preventDefault(), Tr());
                  },
                  placeholder: "찾기",
                  "aria-label": "캔버스에서 찾기",
                  className: `w-56 bg-transparent outline-none text-sm ${n ? "placeholder-slate-500" : "placeholder-slate-400"}`
                }
              ),
              /* @__PURE__ */ X("span", { "data-canvas-find-count": "true", className: "text-xs opacity-60 tabular-nums min-w-8 text-center", children: He.length === 0 ? "0/0" : `${Math.min(_n + 1, He.length)}/${He.length}` }),
              /* @__PURE__ */ X(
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
        /* @__PURE__ */ U("div", { className: "absolute z-30 right-3 bottom-3 flex flex-col items-end gap-1.5", children: [
          F && tt.length > 0 && /* @__PURE__ */ X(
            Kl,
            {
              shapes: tt,
              camera: E,
              isDarkMode: n,
              onCenter: _i,
              viewSize: de()
            }
          ),
          /* @__PURE__ */ X(
            "button",
            {
              type: "button",
              "data-canvas-minimap-toggle": "true",
              onClick: () => H(!F),
              "aria-pressed": F,
              title: "미니맵 켜기/끄기",
              className: `h-6 px-2 rounded-md text-[10px] font-semibold border shadow-sm ${n ? "bg-slate-900/90 border-slate-700 text-slate-300 hover:bg-slate-800" : "bg-white/90 border-slate-300 text-slate-600 hover:bg-slate-50"} ${F ? "" : "opacity-60"}`,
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
  Cn as CANVAS_COLOR_KEYS,
  Qt as CANVAS_FONTS,
  Zl as InfiniteCanvas,
  Ia as SHAPE_TOOLS,
  lr as applySelectedDrawStyle,
  _o as applySelectedStrokeWidth,
  ql as diagramTemplate,
  mc as getInspectorGroups,
  jl as inkTextBox,
  Xr as isDiagramShape
};
