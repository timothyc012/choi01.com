import { jsxs as U, Fragment as Et, jsx as C } from "react/jsx-runtime";
import dt, { useRef as ut, useState as ht, useLayoutEffect as re, useEffect as Yt, useMemo as oe, useCallback as It, useImperativeHandle as Xa, forwardRef as Ya } from "react";
import { j as Go, k as Yn, q as Ir, a as kt, v as za, d as ee, s as Na, b as zn, h as Pa, n as Ea, e as ve, p as Ta, C as La, S as Da, m as Fa, o as Oa } from "./navigation-DrxHxKIc.js";
import { Minus as Wa, Plus as _a, ChevronDown as Aa, AlignLeft as Vo, AlignCenter as qo, AlignRight as Zo, List as Ha, ListOrdered as Ba, Bold as Ka, Italic as ja, Underline as Ra, Group as Jo, Ungroup as Ua, Clipboard as Ga, Copy as mr, Lock as Qo, Trash2 as ti, ChevronsUp as Va, ArrowUp as ei, ArrowDown as ni, ChevronsDown as qa, ClipboardPaste as Za, RotateCcw as Ja, RotateCw as ri, Undo2 as Qa, GripVertical as ts, PenTool as es, Highlighter as ns, Eraser as rs, Lasso as os, Settings2 as is, AlignCenterVertical as oi, AlignStartVertical as as, AlignEndVertical as ss, AlignStartHorizontal as cs, AlignCenterHorizontal as ls, AlignEndHorizontal as us, AlignHorizontalSpaceAround as ds, AlignVerticalSpaceAround as hs, LockOpen as Qr, MoreHorizontal as to, Workflow as fs, Rows as ms, ScanText as xs, ImageDown as ps, ClipboardCopy as gs, MousePointer2 as vs } from "lucide-react";
const ys = '.invoicex-canvas{position:relative;width:100%;height:100%;min-height:240px;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;outline:none;--canvas-slate-50: #f8fafc;--canvas-slate-100: #f1f5f9;--canvas-slate-200: #e2e8f0;--canvas-slate-300: #cbd5e1;--canvas-slate-400: #94a3b8;--canvas-slate-500: #64748b;--canvas-slate-600: #475569;--canvas-slate-700: #334155;--canvas-slate-800: #1e293b;--canvas-slate-900: #0f172a;--canvas-slate-950: #020617;--canvas-blue-50: #eff6ff;--canvas-blue-500: #3b82f6;--canvas-blue-600: #2563eb;--canvas-white: #fff;--canvas-slate-900-95: rgba(15,23,42,.95);--canvas-slate-900-90: rgba(15,23,42,.9);--canvas-slate-950-60: rgba(2,6,23,.6);--canvas-slate-950-70: rgba(2,6,23,.7);--canvas-white-95: rgba(255,255,255,.95);--canvas-white-90: rgba(255,255,255,.9);--canvas-white-10: rgba(255,255,255,.1);--canvas-blue-600-60: rgba(37,99,235,.6);--canvas-rose-500: #f43f5e;--canvas-rose-500-10: rgba(244,63,94,.1);--canvas-grid-dark: rgba(148,163,184,.16);--canvas-grid-light: rgba(100,116,139,.18);--canvas-shadow-sm: 0 1px 2px rgba(15,23,42,.12);--canvas-shadow-md: 0 4px 6px -1px rgba(15,23,42,.15);--canvas-shadow-lg: 0 10px 15px -3px rgba(15,23,42,.2);--canvas-shadow-xl: 0 20px 25px -5px rgba(15,23,42,.2), 0 8px 10px -6px rgba(15,23,42,.1)}.invoicex-canvas,.invoicex-canvas *,.invoicex-canvas *:before,.invoicex-canvas *:after{box-sizing:border-box}.invoicex-canvas *{-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}.invoicex-canvas input,.invoicex-canvas textarea,.invoicex-canvas [contenteditable=true],.invoicex-canvas [contenteditable=true] *{-webkit-user-select:text;user-select:text}.invoicex-canvas a{-webkit-touch-callout:initial}.invoicex-canvas .absolute{position:absolute}.invoicex-canvas .relative{position:relative}.invoicex-canvas .inset-0{top:0;right:0;bottom:0;left:0}.invoicex-canvas .top-0{top:0}.invoicex-canvas .top-4{top:1rem}.invoicex-canvas .left-0{left:0}.invoicex-canvas .left-1\\/2{left:50%}.invoicex-canvas .right-0{right:0}.invoicex-canvas .right-4{right:1rem}.invoicex-canvas .bottom-0{bottom:0}.invoicex-canvas .bottom-4{bottom:1rem}.invoicex-canvas .right-safe-4{right:max(1rem,env(safe-area-inset-right))}.invoicex-canvas .bottom-safe-4{bottom:max(1rem,env(safe-area-inset-bottom))}.invoicex-canvas .w-full{width:100%}.invoicex-canvas .h-full{height:100%}.invoicex-canvas .w-px{width:1px}.invoicex-canvas .h-px{height:1px}.invoicex-canvas .w-5{width:1.25rem}.invoicex-canvas .h-5{height:1.25rem}.invoicex-canvas .w-6{width:1.5rem}.invoicex-canvas .w-7{width:1.75rem}.invoicex-canvas .min-h-11{min-height:2.75rem}.invoicex-canvas .w-24{width:6rem}.invoicex-canvas .flex{display:flex}.invoicex-canvas .inline-flex{display:inline-flex}.invoicex-canvas .flex-1{flex:1 1 0%}.invoicex-canvas .flex-col{flex-direction:column}.invoicex-canvas .flex-wrap{flex-wrap:wrap}.invoicex-canvas .items-center{align-items:center}.invoicex-canvas .justify-center{justify-content:center}.invoicex-canvas .gap-0\\.5{gap:.125rem}.invoicex-canvas .gap-1{gap:.25rem}.invoicex-canvas .gap-1\\.5{gap:.375rem}.invoicex-canvas .gap-2{gap:.5rem}.invoicex-canvas .block{display:block}.invoicex-canvas .hidden{display:none}.invoicex-canvas .p-1{padding:.25rem}.invoicex-canvas .p-0\\.5{padding:.125rem}.invoicex-canvas .p-2{padding:.5rem}.invoicex-canvas .p-3{padding:.75rem}.invoicex-canvas .p-4{padding:1rem}.invoicex-canvas .px-1{padding-left:.25rem;padding-right:.25rem}.invoicex-canvas .px-1\\.5{padding-left:.375rem;padding-right:.375rem}.invoicex-canvas .px-2{padding-left:.5rem;padding-right:.5rem}.invoicex-canvas .px-3{padding-left:.75rem;padding-right:.75rem}.invoicex-canvas .px-3\\.5{padding-left:.875rem;padding-right:.875rem}.invoicex-canvas .py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.invoicex-canvas .py-1{padding-top:.25rem;padding-bottom:.25rem}.invoicex-canvas .py-2{padding-top:.5rem;padding-bottom:.5rem}.invoicex-canvas .pt-1\\.5{padding-top:.375rem}.invoicex-canvas .pt-2{padding-top:.5rem}.invoicex-canvas .pl-2{padding-left:.5rem}.invoicex-canvas .pr-2{padding-right:.5rem}.invoicex-canvas .pr-7{padding-right:1.75rem}.invoicex-canvas .mt-1{margin-top:.25rem}.invoicex-canvas .mb-2{margin-bottom:.5rem}.invoicex-canvas .mr-1{margin-right:.25rem}.invoicex-canvas .right-1\\.5{right:.375rem}.invoicex-canvas .top-10{top:2.5rem}.invoicex-canvas .overflow-hidden{overflow:hidden}.invoicex-canvas .overflow-visible{overflow:visible}.invoicex-canvas .overflow-x-auto{overflow-x:auto}.invoicex-canvas .whitespace-nowrap{white-space:nowrap}.invoicex-canvas .whitespace-pre-wrap{white-space:pre-wrap}.invoicex-canvas .break-words{overflow-wrap:break-word}.invoicex-canvas .touch-none{touch-action:none}.invoicex-canvas .select-none{user-select:none;-webkit-user-select:none}.invoicex-canvas .pointer-events-none{pointer-events:none}.invoicex-canvas .cursor-pointer{cursor:pointer}.invoicex-canvas .origin-top-left{transform-origin:top left}.invoicex-canvas .-translate-x-1\\/2{transform:translate(-50%)}.invoicex-canvas .object-contain{object-fit:contain}.invoicex-canvas .outline-none{outline:none}.invoicex-canvas .opacity-0{opacity:0}.invoicex-canvas .opacity-40{opacity:.4}.invoicex-canvas .opacity-70{opacity:.7}.invoicex-canvas .opacity-60{opacity:.6}.invoicex-canvas .font-medium{font-weight:500}.invoicex-canvas .font-semibold{font-weight:600}.invoicex-canvas .font-bold{font-weight:700}.invoicex-canvas .uppercase{text-transform:uppercase}.invoicex-canvas .tracking-widest{letter-spacing:.1em}.invoicex-canvas .tracking-wide{letter-spacing:.025em}.invoicex-canvas .text-center{text-align:center}.invoicex-canvas .tabular-nums{font-variant-numeric:tabular-nums}.invoicex-canvas .underline{text-decoration:underline}.invoicex-canvas .italic{font-style:italic}.invoicex-canvas .text-white{color:var(--canvas-white)}.invoicex-canvas .text-slate-100{color:var(--canvas-slate-100)}.invoicex-canvas .text-slate-200{color:var(--canvas-slate-200)}.invoicex-canvas .text-slate-300{color:var(--canvas-slate-300)}.invoicex-canvas .text-slate-400{color:var(--canvas-slate-400)}.invoicex-canvas .text-slate-500{color:var(--canvas-slate-500)}.invoicex-canvas .text-slate-700{color:var(--canvas-slate-700)}.invoicex-canvas .text-slate-800{color:var(--canvas-slate-800)}.invoicex-canvas .text-slate-900{color:var(--canvas-slate-900)}.invoicex-canvas .text-xs{font-size:.75rem;line-height:1rem}.invoicex-canvas .text-sm{font-size:.875rem;line-height:1.25rem}.invoicex-canvas .text-base{font-size:1rem;line-height:1.5rem}.invoicex-canvas .text-\\[10px\\]{font-size:10px;line-height:1.1}.invoicex-canvas .text-\\[11px\\]{font-size:11px;line-height:1.25rem}.invoicex-canvas .bg-white{background-color:var(--canvas-white)}.invoicex-canvas .bg-transparent{background-color:transparent}.invoicex-canvas .bg-blue-600{background-color:var(--canvas-blue-600)}.invoicex-canvas .bg-blue-500{background-color:var(--canvas-blue-500)}.invoicex-canvas .bg-blue-50{background-color:var(--canvas-blue-50)}.invoicex-canvas .bg-slate-50{background-color:var(--canvas-slate-50)}.invoicex-canvas .bg-slate-900\\/95{background-color:var(--canvas-slate-900-95)}.invoicex-canvas .bg-slate-900\\/90{background-color:var(--canvas-slate-900-90)}.invoicex-canvas .bg-slate-950\\/60{background-color:var(--canvas-slate-950-60)}.invoicex-canvas .bg-slate-950\\/70{background-color:var(--canvas-slate-950-70)}.invoicex-canvas .bg-white\\/95{background-color:var(--canvas-white-95)}.invoicex-canvas .bg-white\\/90{background-color:var(--canvas-white-90)}.invoicex-canvas .bg-slate-200{background-color:var(--canvas-slate-200)}.invoicex-canvas .bg-slate-700{background-color:var(--canvas-slate-700)}.invoicex-canvas .bg-slate-800{background-color:var(--canvas-slate-800)}.invoicex-canvas .bg-slate-900{background-color:var(--canvas-slate-900)}.invoicex-canvas .bg-slate-950{background-color:var(--canvas-slate-950)}.invoicex-canvas .border{border-width:1px;border-style:solid}.invoicex-canvas .border-2{border-width:2px;border-style:solid}.invoicex-canvas .border-t{border-top-width:1px;border-top-style:solid}.invoicex-canvas .border-l{border-left-width:1px;border-left-style:solid}.invoicex-canvas .border-r{border-right-width:1px;border-right-style:solid}.invoicex-canvas .border-white\\/10{border-color:var(--canvas-white-10)}.invoicex-canvas .border-slate-200{border-color:var(--canvas-slate-200)}.invoicex-canvas .border-slate-100{border-color:var(--canvas-slate-100)}.invoicex-canvas .border-slate-300{border-color:var(--canvas-slate-300)}.invoicex-canvas .border-slate-600{border-color:var(--canvas-slate-600)}.invoicex-canvas .border-slate-700{border-color:var(--canvas-slate-700)}.invoicex-canvas .border-blue-600{border-color:var(--canvas-blue-600)}.invoicex-canvas .border-blue-600\\/60{border-color:var(--canvas-blue-600-60)}.invoicex-canvas .rounded{border-radius:.25rem}.invoicex-canvas .rounded-sm{border-radius:.125rem}.invoicex-canvas .rounded-md{border-radius:.375rem}.invoicex-canvas .rounded-lg{border-radius:.5rem}.invoicex-canvas .rounded-xl{border-radius:.75rem}.invoicex-canvas .rounded-2xl{border-radius:1rem}.invoicex-canvas .rounded-full{border-radius:9999px}.invoicex-canvas .shadow-sm{box-shadow:var(--canvas-shadow-sm)}.invoicex-canvas .shadow-md{box-shadow:var(--canvas-shadow-md)}.invoicex-canvas .shadow-lg{box-shadow:var(--canvas-shadow-lg)}.invoicex-canvas .shadow-xl{box-shadow:var(--canvas-shadow-xl)}.invoicex-canvas .z-40{z-index:40}.invoicex-canvas .z-50{z-index:50}.invoicex-canvas .h-7{height:1.75rem}.invoicex-canvas .h-6{height:1.5rem}.invoicex-canvas .text-decoration-underline{text-decoration:underline}.invoicex-canvas .hover\\:bg-blue-500:hover{background-color:var(--canvas-blue-500)}.invoicex-canvas .hover\\:bg-blue-50:hover{background-color:var(--canvas-blue-50)}.invoicex-canvas .hover\\:bg-slate-800:hover:not(:disabled){background-color:var(--canvas-slate-800)}.invoicex-canvas .hover\\:bg-slate-100:hover:not(:disabled){background-color:var(--canvas-slate-100)}.invoicex-canvas .hover\\:bg-slate-50:hover{background-color:var(--canvas-slate-50)}.invoicex-canvas .text-rose-500{color:var(--canvas-rose-500)}.invoicex-canvas .hover\\:bg-rose-500\\/10:hover:not(:disabled){background-color:var(--canvas-rose-500-10)}.invoicex-canvas .disabled\\:opacity-30:disabled{opacity:.3}.invoicex-canvas .disabled\\:cursor-default:disabled{cursor:default}.invoicex-canvas .focus\\:outline-none:focus{outline:none}.invoicex-canvas .focus-visible\\:outline:focus-visible{outline-style:solid}.invoicex-canvas .focus-visible\\:outline-2:focus-visible{outline-width:2px}.invoicex-canvas .focus-visible\\:outline-offset-2:focus-visible{outline-offset:2px}.invoicex-canvas .focus-visible\\:outline-blue-500:focus-visible{outline-color:var(--canvas-blue-500)}.invoicex-canvas .focus-visible\\:outline-blue-600:focus-visible{outline-color:var(--canvas-blue-600)}.invoicex-canvas .-inset-0\\.5{top:-.125rem;right:-.125rem;bottom:-.125rem;left:-.125rem}.invoicex-canvas .w-3\\.5{width:.875rem}.invoicex-canvas .h-3\\.5{height:.875rem}.invoicex-canvas .w-4{width:1rem}.invoicex-canvas .h-4{height:1rem}.invoicex-canvas .w-8{width:2rem}.invoicex-canvas .w-10{width:2.5rem}.invoicex-canvas .min-w-10{min-width:2.5rem}.invoicex-canvas .shrink-0{flex-shrink:0}.invoicex-canvas .h-8{height:2rem}.invoicex-canvas .h-10{height:2.5rem}.invoicex-canvas .w-44{width:11rem}.invoicex-canvas .min-w-20{min-width:5rem}.invoicex-canvas .max-w-\\[calc\\(100vw-2rem\\)\\]{max-width:calc(100vw - 2rem)}.invoicex-canvas .leading-none{line-height:1}.invoicex-canvas .appearance-none{-webkit-appearance:none;-moz-appearance:none;appearance:none}.invoicex-canvas .pointer-events-auto{pointer-events:auto}.invoicex-canvas .backdrop-blur-sm{-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.invoicex-canvas .backdrop-blur-md{-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}.invoicex-canvas .transition-all{transition-property:all;transition-duration:.15s}.invoicex-canvas .transition-transform{transition-property:transform;transition-duration:.15s}.invoicex-canvas .transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-duration:.15s}.invoicex-canvas .canvas-color-targets{display:flex;gap:3px;padding:3px;border-radius:8px;background:var(--canvas-slate-100)}.invoicex-canvas .canvas-color-targets button{min-width:48px;height:26px;padding:0 7px;border:0;border-radius:6px;background:transparent;color:var(--canvas-slate-600);font:600 11px/1 inherit;cursor:pointer}.invoicex-canvas .canvas-color-targets button:hover{background:var(--canvas-white);color:var(--canvas-slate-900)}.invoicex-canvas .canvas-color-targets button.is-active{background:var(--canvas-blue-600);color:var(--canvas-white)}.invoicex-canvas .canvas-color-presets{display:flex;flex-wrap:wrap;gap:6px;max-width:286px;padding:2px 1px}.invoicex-canvas .canvas-color-preset{width:20px;height:20px;border:1px solid;border-radius:999px;cursor:pointer}.invoicex-canvas .canvas-color-wheel-trigger{display:inline-flex;width:21px;height:21px;padding:3px;border-radius:999px;background:conic-gradient(from -30deg,#ff3b30,#fc0,#34c759,#00c7be,#007aff,#af52de,#ff2d55,#ff3b30);box-shadow:0 0 0 1px #0f172a24}.invoicex-canvas .canvas-color-wheel-trigger-dot{display:block;width:100%;height:100%;border:1.5px solid var(--canvas-white);border-radius:999px;box-shadow:inset 0 0 0 1px #0f172a29}.invoicex-canvas .canvas-color-preset:focus-visible,.invoicex-canvas .canvas-color-targets button:focus-visible,.invoicex-canvas .canvas-color-hex-input:focus-visible,.invoicex-canvas .canvas-color-wheel-hue:focus-visible,.invoicex-canvas .canvas-color-wheel-sv:focus-visible{outline:2px solid var(--canvas-blue-600);outline-offset:2px}.invoicex-canvas .canvas-color-wheel{display:grid;grid-template-columns:132px 132px;gap:8px;align-items:center}.invoicex-canvas .canvas-color-wheel-hue,.invoicex-canvas .canvas-color-wheel-sv{position:relative;width:132px;height:132px;border-radius:999px;touch-action:none;cursor:crosshair}.invoicex-canvas .canvas-color-wheel-hue{background:conic-gradient(red,#ff0,#0f0,#0ff,#00f,#f0f,red)}.invoicex-canvas .canvas-color-wheel-core{position:absolute;top:23px;right:23px;bottom:23px;left:23px;border:2px solid var(--canvas-white);border-radius:999px;box-shadow:inset 0 0 0 1px #0f172a38,0 1px 3px #0f172a2e}.invoicex-canvas .canvas-color-wheel-hue-marker,.invoicex-canvas .canvas-color-wheel-sv-marker{position:absolute;width:14px;height:14px;border:2px solid var(--canvas-white);border-radius:999px;box-shadow:0 0 0 1px #0f172ab8,0 1px 3px #0f172a47;transform:translate(-50%,-50%);pointer-events:none}.invoicex-canvas .canvas-color-wheel-sv{border-radius:8px;background-image:linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,transparent)}.invoicex-canvas .canvas-color-wheel-sv-marker{left:0;top:0}.invoicex-canvas .canvas-color-wheel-value{grid-column:1 / -1;display:flex;align-items:center;gap:7px;min-height:26px;color:var(--canvas-slate-500);font:700 11px/1 ui-monospace,monospace}.invoicex-canvas .canvas-color-wheel-preview{width:22px;height:22px;border:1px solid var(--canvas-slate-300);border-radius:6px}.invoicex-canvas .canvas-color-hex{grid-column:1 / -1;display:flex;align-items:center;gap:5px;height:30px;padding:0 8px;border:1px solid var(--canvas-slate-200);border-radius:7px;background:var(--canvas-white);color:var(--canvas-slate-500);font:700 11px/1 ui-monospace,monospace}.invoicex-canvas .canvas-color-hex-input{min-width:0;flex:1;height:26px;border:0;outline:0;background:transparent;color:var(--canvas-slate-800);font:inherit;letter-spacing:.08em}.invoicex-canvas .canvas-color-hex-input:focus-visible{outline-offset:-1px}.invoicex-canvas .bg-slate-100{background-color:var(--canvas-slate-100)}.invoicex-canvas .canvas-selection-action-buttons{min-width:0}.invoicex-canvas .canvas-selection-action-buttons>button{flex:0 0 auto}.invoicex-canvas .canvas-rich-text ul,.invoicex-canvas .canvas-rich-text ol{margin:0;padding-left:0;list-style:none}.invoicex-canvas [data-canvas-text-view] ul,.invoicex-canvas [data-canvas-text-view] ol,.invoicex-canvas [data-canvas-text-view] li{pointer-events:none}.invoicex-canvas [data-canvas-text-view] li a{pointer-events:auto}.invoicex-canvas .canvas-rich-text ul>li:before{content:"• "}.invoicex-canvas .canvas-rich-text ul[data-list-style=dash]>li:before{content:"– "}.invoicex-canvas .canvas-rich-text ol{counter-reset:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li{counter-increment:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li:before{content:counter(canvas-list-item) ". "}@media(max-width:400px){.invoicex-canvas .canvas-selection-actions{flex-direction:column;align-items:stretch;gap:.25rem}.invoicex-canvas .canvas-selection-label{padding-left:.25rem}.invoicex-canvas .canvas-selection-action-buttons{flex-wrap:nowrap;gap:.125rem;overflow-x:auto;scrollbar-width:none}.invoicex-canvas .canvas-selection-action-buttons::-webkit-scrollbar{display:none}}@media(max-width:360px){.invoicex-canvas .canvas-selection-action-buttons>button{width:1.75rem;height:1.75rem;flex-basis:1.75rem}}@media(prefers-reduced-motion:reduce){.invoicex-canvas,.invoicex-canvas *,.invoicex-canvas *:before,.invoicex-canvas *:after{scroll-behavior:auto!important;transition-duration:.01ms!important}}:where(.invoicex-canvas) button{border:0 solid;background-color:transparent;font-family:inherit;cursor:pointer}:where(.invoicex-canvas) .bg-current{background-color:currentColor}', it = Object.freeze({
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
}), ii = 12;
function xr(t) {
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
function bs(t, e, n) {
  const r = Math.min(t.x, e.x), o = Math.max(t.x, e.x), i = Math.min(t.y, e.y), a = Math.max(t.y, e.y);
  if (o < n.minX || r > n.maxX || a < n.minY || i > n.maxY) return !1;
  if (t.x >= n.minX && t.x <= n.maxX && t.y >= n.minY && t.y <= n.maxY || e.x >= n.minX && e.x <= n.maxX && e.y >= n.minY && e.y <= n.maxY) return !0;
  const s = { x: n.minX, y: n.minY }, x = { x: n.maxX, y: n.minY }, p = { x: n.maxX, y: n.maxY }, u = { x: n.minX, y: n.maxY };
  return dn(t, e, s, x) || dn(t, e, x, p) || dn(t, e, p, u) || dn(t, e, u, s);
}
function ws(t, e) {
  for (let n = 1; n < t.length; n++)
    for (const r of e)
      if (bs(t[n - 1], t[n], r)) return !0;
  return !1;
}
function pr(t) {
  let e = 0;
  for (let n = 1; n < t.length; n++) e += Math.hypot(t[n].x - t[n - 1].x, t[n].y - t[n - 1].y);
  return e;
}
function Cr(t) {
  if (t.length === 0) return { x: 0, y: 0 };
  if (t.length === 1) return { x: t[0].x, y: t[0].y };
  const e = pr(t);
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
function eo(t, e, n, r) {
  const o = /* @__PURE__ */ new Set([t, e]), i = Math.min(t, e), a = Math.max(t, e), s = ii * 1.2;
  for (const x of n) {
    const p = (r === "x" ? x.minX : x.minY) - s, u = (r === "x" ? x.maxX : x.maxY) + s, y = (h) => h >= i - s * 4 && h <= a + s * 4;
    y(p) && o.add(p), y(u) && o.add(u);
  }
  return [...o].sort((x, p) => Math.abs(x - t) - Math.abs(p - t));
}
function ai(t) {
  const e = [];
  for (const n of t) {
    const r = e[e.length - 1];
    (!r || r.x !== n.x || r.y !== n.y) && e.push(n);
  }
  return e;
}
function si(t) {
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
function ks(t, e, n) {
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
  return si(r);
}
function Ms(t, e, n) {
  const r = t[e], o = t[e + 1];
  if (!r || !o || !Number.isFinite(n) || r.x !== o.x && r.y !== o.y) return [...t];
  const i = r.x === o.x ? [r, { x: n, y: r.y }, { x: n, y: o.y }, o] : [r, { x: r.x, y: n }, { x: o.x, y: n }, o];
  return si([
    ...t.slice(0, e),
    ...i,
    ...t.slice(e + 2)
  ]);
}
function nr(t, e) {
  const n = [], r = [];
  for (const i of t) {
    const a = ai(i);
    a.length < 2 || (ws(a, e) ? r.push(a) : n.push(a));
  }
  const o = n.length > 0 ? n : r;
  return o.length === 0 ? [] : o.reduce((i, a) => pr(a) < pr(i) ? a : i);
}
function no(t) {
  for (let e = 1; e < t.length; e++) {
    if (t[e - 1].x !== t[e].x) return "x";
    if (t[e - 1].y !== t[e].y) return "y";
  }
}
function ze(t, e, n, r) {
  const o = Math.min(t, e), i = Math.max(t, e), a = Math.max(48, Math.abs(e - t) * 0.35, ii * 4);
  if (r === "x") {
    if (n === "e") return i + a;
    if (n === "w") return o - a;
  } else {
    if (n === "s") return i + a;
    if (n === "n") return o - a;
  }
  return t <= e ? o - a : i + a;
}
function Ss(t, e, n, r, o) {
  const i = (t.x + e.x) / 2, a = (t.y + e.y) / 2;
  if (n === "u") {
    if (r) {
      const x = ze(t.x, e.x, t.side, "x");
      return [t, { x, y: t.y }, { x, y: e.y }, e];
    }
    const s = ze(t.y, e.y, t.side, "y");
    return [t, { x: t.x, y: s }, { x: e.x, y: s }, e];
  }
  if (n === "zigzag") {
    if (r) {
      const p = ze(t.x, e.x, t.side, "x"), u = ze(t.y, e.y, t.side, "y");
      return o ? [t, { x: p, y: t.y }, { x: p, y: u }, { x: i, y: u }, { x: i, y: e.y }, e] : [t, { x: p, y: t.y }, { x: p, y: u }, { x: e.x, y: u }, e];
    }
    const s = ze(t.y, e.y, t.side, "y"), x = ze(t.x, e.x, t.side, "x");
    return o ? [t, { x: t.x, y: s }, { x, y: s }, { x, y: e.y }, e] : [t, { x: t.x, y: s }, { x, y: s }, { x, y: a }, { x: e.x, y: a }, e];
  }
  return [];
}
function ci(t, e, n = [], r = "elbow", o = []) {
  if (o.length > 0) return ks(t, e, o);
  const i = t.side ?? (Math.abs(e.x - t.x) >= Math.abs(e.y - t.y) ? "e" : "s"), a = e.side ?? (i === "e" || i === "w" ? "w" : "n"), s = i === "e" || i === "w", x = a === "e" || a === "w", p = eo(t.x, e.x, n, "x"), u = eo(t.y, e.y, n, "y"), y = [];
  if (s && x) {
    const w = (t.x + e.x) / 2;
    t.y !== e.y && y.push([t, { x: w, y: t.y }, { x: w, y: e.y }, e]);
    for (const d of p) y.push([t, { x: d, y: t.y }, { x: d, y: e.y }, e]);
    for (const d of u) y.push([t, { x: t.x, y: d }, { x: e.x, y: d }, e]);
  } else if (!s && !x) {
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
  const h = nr(y, n);
  if (r === "elbow") return h;
  if (r === "reverse") {
    const w = no(h), d = nr(y.filter((c) => no(c) !== w), n);
    return d.length > 1 ? d : h;
  }
  const v = Ss(t, e, r, s, x), m = nr([v], n);
  return m.length > 1 ? m : h;
}
function li(t) {
  return t.length < 2 ? 0 : qe(t[t.length - 2], t[t.length - 1]);
}
const { PI: $s } = Math, Ze = $s + 1e-4, ro = 0.5, oo = [1, 1];
function io(t, e, n, r = (o) => o) {
  return t * r(0.5 - e * (0.5 - n));
}
const { min: rr } = Math;
function ui(t, e, n) {
  let r = rr(1, e / n);
  return rr(1, t + (rr(1, 1 - r) - t) * (r * 0.275));
}
function Is(t) {
  return [-t[0], -t[1]];
}
function ie(t, e) {
  return [t[0] + e[0], t[1] + e[1]];
}
function ao(t, e, n) {
  return t[0] = e[0] + n[0], t[1] = e[1] + n[1], t;
}
function ye(t, e) {
  return [t[0] - e[0], t[1] - e[1]];
}
function gr(t, e, n) {
  return t[0] = e[0] - n[0], t[1] = e[1] - n[1], t;
}
function pe(t, e) {
  return [t[0] * e, t[1] * e];
}
function or(t, e, n) {
  return t[0] = e[0] * n, t[1] = e[1] * n, t;
}
function Cs(t, e) {
  return [t[0] / e, t[1] / e];
}
function di(t) {
  return [t[1], -t[0]];
}
function ir(t, e) {
  let n = e[0];
  return t[0] = e[1], t[1] = -n, t;
}
function so(t, e) {
  return t[0] * e[0] + t[1] * e[1];
}
function Xs(t, e) {
  return t[0] === e[0] && t[1] === e[1];
}
function Ys(t) {
  return Math.hypot(t[0], t[1]);
}
function co(t, e) {
  let n = t[0] - e[0], r = t[1] - e[1];
  return n * n + r * r;
}
function hi(t) {
  return Cs(t, Ys(t));
}
function zs(t, e) {
  return Math.hypot(t[1] - e[1], t[0] - e[0]);
}
function Xr(t, e, n) {
  let r = Math.sin(n), o = Math.cos(n), i = t[0] - e[0], a = t[1] - e[1], s = i * o - a * r, x = i * r + a * o;
  return [s + e[0], x + e[1]];
}
function lo(t, e, n, r) {
  let o = Math.sin(r), i = Math.cos(r), a = e[0] - n[0], s = e[1] - n[1], x = a * i - s * o, p = a * o + s * i;
  return t[0] = x + n[0], t[1] = p + n[1], t;
}
function uo(t, e, n) {
  return ie(t, pe(ye(e, t), n));
}
function Ns(t, e, n, r) {
  let o = n[0] - e[0], i = n[1] - e[1];
  return t[0] = e[0] + o * r, t[1] = e[1] + i * r, t;
}
function fi(t, e, n) {
  return ie(t, pe(e, n));
}
const Lt = [0, 0], me = [0, 0], xe = [0, 0];
function Ps(t, e) {
  let n = fi(t, hi(di(ye(t, ie(t, [1, 1])))), -e), r = [], o = 1 / 13;
  for (let i = o; i <= 1; i += o) r.push(Xr(n, t, Ze * 2 * i));
  return r;
}
function Es(t, e, n) {
  let r = [], o = 1 / n;
  for (let i = o; i <= 1; i += o) r.push(Xr(e, t, Ze * i));
  return r;
}
function Ts(t, e, n) {
  let r = ye(e, n), o = pe(r, 0.5), i = pe(r, 0.51);
  return [ye(t, o), ye(t, i), ie(t, i), ie(t, o)];
}
function Ls(t, e, n, r) {
  let o = [], i = fi(t, e, n), a = 1 / r;
  for (let s = a; s < 1; s += a) o.push(Xr(i, t, Ze * 3 * s));
  return o;
}
function Ds(t, e, n) {
  return [ie(t, pe(e, n)), ie(t, pe(e, n * 0.99)), ye(t, pe(e, n * 0.99)), ye(t, pe(e, n))];
}
function ho(t, e, n) {
  return t === !1 || t === void 0 ? 0 : t === !0 ? Math.max(e, n) : t;
}
function Fs(t, e, n) {
  return t.slice(0, 10).reduce((r, o) => {
    let i = o.pressure;
    return e && (i = ui(r, o.distance, n)), (r + i) / 2;
  }, t[0].pressure);
}
function Os(t, e = {}) {
  let { size: n = 16, smoothing: r = 0.5, thinning: o = 0.5, simulatePressure: i = !0, easing: a = (H) => H, start: s = {}, end: x = {}, last: p = !1 } = e, { cap: u = !0, easing: y = (H) => H * (2 - H) } = s, { cap: h = !0, easing: v = (H) => --H * H * H + 1 } = x;
  if (t.length === 0 || n <= 0) return [];
  let m = t[t.length - 1].runningLength, w = ho(s.taper, n, m), d = ho(x.taper, n, m), c = (n * r) ** 2, l = [], g = [], f = Fs(t, i, n), b = io(n, o, t[t.length - 1].pressure, a), k, $ = t[0].vector, S = t[0].point, M = S, X = S, z = M, Y = !1;
  for (let H = 0; H < t.length; H++) {
    let { pressure: st } = t[H], { point: lt, vector: q, distance: T, runningLength: B } = t[H], K = H === t.length - 1;
    if (!K && m - B < 3) continue;
    o ? (i && (st = ui(f, T, n)), b = io(n, o, st, a)) : b = n / 2, k === void 0 && (k = b);
    let _ = B < w ? y(B / w) : 1, Z = m - B < d ? v((m - B) / d) : 1;
    b = Math.max(0.01, b * Math.min(_, Z));
    let et = (K ? t[H] : t[H + 1]).vector, nt = K ? 1 : so(q, et), tt = so(q, $) < 0 && !Y, ft = nt !== null && nt < 0;
    if (tt || ft) {
      ir(Lt, $), or(Lt, Lt, b);
      for (let E = 0; E <= 1; E += 0.07692307692307693) gr(me, lt, Lt), lo(me, me, lt, Ze * E), X = [me[0], me[1]], l.push(X), ao(xe, lt, Lt), lo(xe, xe, lt, Ze * -E), z = [xe[0], xe[1]], g.push(z);
      S = X, M = z, ft && (Y = !0);
      continue;
    }
    if (Y = !1, K) {
      ir(Lt, q), or(Lt, Lt, b), l.push(ye(lt, Lt)), g.push(ie(lt, Lt));
      continue;
    }
    Ns(Lt, et, q, nt), ir(Lt, Lt), or(Lt, Lt, b), gr(me, lt, Lt), X = [me[0], me[1]], (H <= 1 || co(S, X) > c) && (l.push(X), S = X), ao(xe, lt, Lt), z = [xe[0], xe[1]], (H <= 1 || co(M, z) > c) && (g.push(z), M = z), f = st, $ = q;
  }
  let O = [t[0].point[0], t[0].point[1]], D = t.length > 1 ? [t[t.length - 1].point[0], t[t.length - 1].point[1]] : ie(t[0].point, [1, 1]), I = [], F = [];
  if (t.length === 1) {
    if (!(w || d) || p) return Ps(O, k || b);
  } else {
    w || d && t.length === 1 || (u ? I.push(...Es(O, g[0], 13)) : I.push(...Ts(O, l[0], g[0])));
    let H = di(Is(t[t.length - 1].vector));
    d || w && t.length === 1 ? F.push(D) : h ? F.push(...Ls(D, H, b, 29)) : F.push(...Ds(D, H, b));
  }
  return l.concat(F, g.reverse(), I);
}
const fo = [0, 0];
function mo(t) {
  return t != null && t >= 0;
}
function Ws(t, e = {}) {
  var h;
  let { streamline: n = 0.5, size: r = 16, last: o = !1 } = e;
  if (t.length === 0) return [];
  let i = 0.15 + (1 - n) * 0.85, a = Array.isArray(t[0]) ? t : t.map(({ x: v, y: m, pressure: w = ro }) => [v, m, w]);
  if (a.length === 2) {
    let v = a[1];
    a = a.slice(0, -1);
    for (let m = 1; m < 5; m++) a.push(uo(a[0], v, m / 4));
  }
  a.length === 1 && (a = [...a, [...ie(a[0], oo), ...a[0].slice(2)]]);
  let s = [{ point: [a[0][0], a[0][1]], pressure: mo(a[0][2]) ? a[0][2] : 0.25, vector: [...oo], distance: 0, runningLength: 0 }], x = !1, p = 0, u = s[0], y = a.length - 1;
  for (let v = 1; v < a.length; v++) {
    let m = o && v === y ? [a[v][0], a[v][1]] : uo(u.point, a[v], i);
    if (Xs(u.point, m)) continue;
    let w = zs(m, u.point);
    if (p += w, v < y && !x) {
      if (p < r) continue;
      x = !0;
    }
    gr(fo, u.point, m), u = { point: m, pressure: mo(a[v][2]) ? a[v][2] : ro, vector: hi(fo), distance: w, runningLength: p }, s.push(u);
  }
  return s[0].vector = ((h = s[1]) == null ? void 0 : h.vector) || [0, 0], s;
}
function _s(t, e = {}) {
  return Os(Ws(t, e), e);
}
var mi = _s;
function De(t) {
  if (t.fillColor)
    try {
      return Ir(t.fillColor);
    } catch {
      return t.color ? kt[t.color].bg : kt.blue.bg;
    }
  return t.color ? kt[t.color].bg : kt.blue.bg;
}
function tn(t) {
  if (t.strokeColor)
    try {
      return Ir(t.strokeColor);
    } catch {
      return t.color ? kt[t.color].border : "#2563eb";
    }
  return t.color ? kt[t.color].border : "#2563eb";
}
function xi(t) {
  return tn(t);
}
function ge(t) {
  if (t.textColor)
    try {
      return Ir(t.textColor);
    } catch {
      return t.color ? kt[t.color].text : "#0f172a";
    }
  return t.color ? kt[t.color].text : "#0f172a";
}
function pi(t, e, n) {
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
        const p = Math.PI / 5 * x - Math.PI / 2, u = x % 2 === 0 ? i : a;
        s.push(`${r + u * Math.cos(p)},${o + u * Math.sin(p)}`);
      }
      return s.join(" ");
    }
    default:
      return "";
  }
}
function As(t) {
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
function Hs(t, e) {
  return e === "highlighter" ? { size: t * 2.5, thinning: 0, smoothing: 0.5, streamline: 0.5, last: !0 } : { size: t, thinning: 0.5, smoothing: 0.62, streamline: 0.62, last: !0 };
}
function vn(t, e) {
  return e === "highlighter" ? t * 1.25 : t / 2;
}
function gi(t, e, n) {
  return t.length < 2 ? [] : mi(t, Hs(e, n));
}
function xo(t, e, n) {
  if (t.length === 0) return "";
  if (t.length === 1) {
    const [x, p] = t[0], u = vn(e, n);
    return `M ${x - u} ${p} A ${u} ${u} 0 1 0 ${x + u} ${p} A ${u} ${u} 0 1 0 ${x - u} ${p} Z`;
  }
  const r = gi(t, e, n);
  if (r.length === 0) return "";
  if (r.length < 4)
    return r.reduce(
      (x, [p, u], y) => x + (y === 0 ? `M ${p} ${u}` : ` L ${p} ${u}`),
      ""
    ) + " Z";
  const o = r[0], i = r[1], a = r[2];
  let s = `M ${o[0]} ${o[1]} Q ${i[0]} ${i[1]} ${(i[0] + a[0]) / 2} ${(i[1] + a[1]) / 2} T `;
  for (let x = 2; x < r.length - 1; x += 1) {
    const p = r[x], u = r[x + 1];
    s += `${(p[0] + u[0]) / 2} ${(p[1] + u[1]) / 2} `;
  }
  return `${s}Z`;
}
function Bs(t) {
  if (t.length === 0) return "";
  const [e] = t;
  if (t.length <= 2)
    return t.map(([o, i], a) => `${a === 0 ? "M" : "L"} ${o} ${i}`).join(" ");
  let n = `M ${e[0]} ${e[1]}`;
  for (let o = 1; o < t.length - 1; o += 1) {
    const [i, a] = t[o], [s, x] = t[o + 1];
    n += ` Q ${i} ${a} ${po(i, s)} ${po(a, x)}`;
  }
  const r = t[t.length - 1];
  return `${n} L ${r[0]} ${r[1]}`;
}
function Ks(t) {
  return { size: t, thinning: 0.6, smoothing: 0.35, streamline: 0.18, simulatePressure: !1, last: !0 };
}
function vi(t) {
  return t.type === "draw" && t.inkStyle === "raw" && (t.drawMode ?? "pen") === "pen" && Array.isArray(t.pressures) && Array.isArray(t.points) && t.pressures.length === t.points.length && t.points.length >= 2;
}
function yi(t, e, n) {
  return mi(t.map(([r, o], i) => [r, o, e[i]]), Ks(n));
}
function js(t) {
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
function Rs(t, e, n) {
  return js(yi(t, e, n));
}
function po(t, e) {
  return Math.round((t + e) / 2 * 1e3) / 1e3;
}
const go = /* @__PURE__ */ new WeakMap();
function vr(t, e = 1) {
  if (t.type !== "draw") return { d: "", filled: !1, width: 0, opacity: 1 };
  const n = t.points ?? [], r = t.strokeWidth ?? 3, o = t.drawMode ?? "pen", i = o === "highlighter" ? 0.35 : 1;
  if (t.inkStyle === void 0 && n.length === 1)
    return { d: As(n), filled: !1, width: r / e, opacity: i };
  const a = t.inkStyle === "raw", s = n.length > 0 && (n.length === 1 || a && n.every(([p, u]) => p === n[0][0] && u === n[0][1]));
  return !s && vi(t) ? { d: Rs(n, t.pressures, r), filled: !0, width: r, opacity: i } : {
    d: s ? xo([n[0]], r, o) : a ? Bs(n) : xo(n, r, o),
    filled: s || !a,
    width: o === "highlighter" ? r * 2.5 : r,
    opacity: i
  };
}
function bi(t, e = 1) {
  var o;
  if (t.type !== "draw" || t.inkStyle === void 0 && ((o = t.points) == null ? void 0 : o.length) === 1) return vr(t, e);
  const n = go.get(t);
  if (n) return n;
  const r = vr(t);
  return go.set(t, r), r;
}
function te(t) {
  return t.replace(/[&<>\"]/g, (e) => e === "&" ? "&amp;" : e === "<" ? "&lt;" : e === ">" ? "&gt;" : "&quot;");
}
function wi(t) {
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
      const x = { bold: i.bold || s.tagName === "B" || s.tagName === "STRONG", italic: i.italic || s.tagName === "I" || s.tagName === "EM", underline: i.underline || s.tagName === "U" }, p = s.tagName === "DIV" || s.tagName === "P" || s.tagName === "LI";
      p && n[n.length - 1].length > 0 && n.push([]), r(s, x), p && n.push([]);
    });
  };
  return r(e.content, { bold: !1, italic: !1, underline: !1 }), n.filter((o) => o.length > 0);
}
const vo = /* @__PURE__ */ new WeakMap();
function Nn(t) {
  const e = vo.get(t);
  if (e !== void 0) return e;
  const n = t.html ? Yn(t.html) : t.text ? te(t.text).replace(/\n/g, "<br>") : "";
  return vo.set(t, n), n;
}
function yr(t) {
  if (t)
    try {
      return za(t);
    } catch {
      return;
    }
}
function Je(t) {
  try {
    return Go(t);
  } catch {
    return null;
  }
}
function Oe(t) {
  return t.html ? wi(t.html).map((e) => e.map((n) => n.text).join("")).join(`
`) : t.text ?? "";
}
const hn = 12;
function jt(t) {
  return {
    minX: Math.min(t.x, t.x + t.w),
    minY: Math.min(t.y, t.y + t.h),
    maxX: Math.max(t.x, t.x + t.w),
    maxY: Math.max(t.y, t.y + t.h)
  };
}
function qt(t) {
  return { x: t.x + t.w / 2, y: t.y + t.h / 2 };
}
function Us(t, e) {
  if (e.length < 3) return !1;
  let n = !1;
  for (let r = 0, o = e.length - 1; r < e.length; o = r++) {
    const i = e[r], a = e[o];
    if (!i || !a) continue;
    if (ne(t.x, t.y, i.x, i.y, a.x, a.y) <= 1e-9)
      return !0;
    i.y > t.y != a.y > t.y && t.x < (a.x - i.x) * (t.y - i.y) / (a.y - i.y) + i.x && (n = !n);
  }
  return n;
}
function Mt(t) {
  const e = t.rotation ?? 0, n = jt(t);
  if (!e) return n;
  const r = qt(t), o = Math.cos(e), i = Math.sin(e), a = [
    [n.minX, n.minY],
    [n.maxX, n.minY],
    [n.maxX, n.maxY],
    [n.minX, n.maxY]
  ].map(([p, u]) => {
    const y = p - r.x, h = u - r.y;
    return [r.x + y * o - h * i, r.y + y * i + h * o];
  }), s = a.map((p) => p[0]), x = a.map((p) => p[1]);
  return { minX: Math.min(...s), minY: Math.min(...x), maxX: Math.max(...s), maxY: Math.max(...x) };
}
function kn(t, e, n) {
  const r = t.rotation ?? 0;
  if (!r) return { x: e, y: n };
  const o = qt(t), i = Math.cos(-r), a = Math.sin(-r), s = e - o.x, x = n - o.y;
  return { x: o.x + s * i - x * a, y: o.y + s * a + x * i };
}
function ne(t, e, n, r, o, i) {
  const a = o - n, s = i - r, x = a * a + s * s, p = x === 0 ? 0 : Math.max(0, Math.min(1, ((t - n) * a + (e - r) * s) / x));
  return Math.hypot(t - (n + p * a), e - (r + p * s));
}
function Le(t, e, n, r, o, i) {
  const a = 8 / r;
  if (t.type === "arrow") {
    const p = (t.strokeWidth ?? 2.5) / r / 2 + a, u = Jt(t, o ?? /* @__PURE__ */ new Map(), i);
    if (u.routing === "orthogonal" && u.pathPoints && u.pathPoints.length > 1) {
      for (let h = 1; h < u.pathPoints.length; h++) {
        const v = u.pathPoints[h - 1], m = u.pathPoints[h];
        if (ne(e, n, v.x, v.y, m.x, m.y) <= p) return !0;
      }
      return !1;
    }
    if (u.bend === 0) return ne(e, n, u.start.x, u.start.y, u.end.x, u.end.y) <= p;
    let y = u.start;
    for (let h = 1; h <= 16; h++) {
      const v = Fe(h / 16, u.start, u.control, u.end);
      if (ne(e, n, y.x, y.y, v.x, v.y) <= p) return !0;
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
      const [v, m] = t.points[h - 1], [w, d] = t.points[h];
      if (ne(e, n, v, m, w, d) <= y) return !0;
    }
    return !1;
  }
  const s = kn(t, e, n), x = jt(t);
  if (t.type === "frame") {
    const p = s.x >= x.minX - a && s.x <= x.maxX + a && s.y >= x.minY - a && s.y <= x.maxY + a && (s.x <= x.minX + a || s.x >= x.maxX - a || s.y <= x.minY + a || s.y >= x.maxY - a), u = s.x >= x.minX - a && s.x <= x.maxX + a && s.y >= x.minY - 28 / r && s.y <= x.minY;
    return p || u;
  }
  return s.x >= x.minX - a && s.x <= x.maxX + a && s.y >= x.minY - a && s.y <= x.maxY + a;
}
function $e(t, e, n) {
  const r = jt(t), o = (r.minX + r.maxX) / 2, i = (r.minY + r.maxY) / 2, a = e - o, s = n - i;
  if (a === 0 && s === 0) return { x: o, y: i, side: "e" };
  const x = (r.maxX - r.minX) / 2, p = (r.maxY - r.minY) / 2, u = x === 0 ? 1 / 0 : Math.abs(x / a), y = p === 0 ? 1 / 0 : Math.abs(p / s);
  return u <= y ? { x: o + a * u, y: i + s * u, side: a >= 0 ? "e" : "w" } : { x: o + a * y, y: i + s * y, side: s >= 0 ? "s" : "n" };
}
function yo(t, e) {
  const n = jt(t), r = (n.minX + n.maxX) / 2, o = (n.minY + n.maxY) / 2;
  return e === "w" ? { x: n.minX, y: o, side: e } : e === "n" ? { x: r, y: n.minY, side: e } : e === "s" ? { x: r, y: n.maxY, side: e } : { x: n.maxX, y: o, side: "e" };
}
function ki(t, e, n, r) {
  const o = /* @__PURE__ */ new Set([e.id, n, r]);
  return t.filter((i) => !o.has(i.id)).map((i) => {
    const a = Mt(i);
    return { minX: a.minX - hn, minY: a.minY - hn, maxX: a.maxX + hn, maxY: a.maxY + hn };
  }).filter((i) => i.maxX > i.minX && i.maxY > i.minY);
}
function Jt(t, e, n = []) {
  const r = t.fromId ? e.get(t.fromId) : void 0, o = t.toId ? e.get(t.toId) : void 0;
  let i = { x: t.x, y: t.y }, a = { x: t.x + t.w, y: t.y + t.h };
  if (r && o) {
    const m = qt(r), w = qt(o);
    i = $e(r, w.x, w.y), a = $e(o, m.x, m.y);
  } else r ? i = $e(r, a.x, a.y) : o && (a = $e(o, i.x, i.y));
  const s = (i.x + a.x) / 2, x = (i.y + a.y) / 2, p = t.bend ?? 0;
  let u = { x: s, y: x };
  if (p !== 0) {
    const m = a.x - i.x, w = a.y - i.y, d = Math.hypot(m, w) || 1;
    u = { x: s + -w / d * p, y: x + m / d * p };
  }
  const y = !!(r || o), h = t.routing ?? (y ? "orthogonal" : p !== 0 ? "curved" : "straight");
  if (h !== "orthogonal") return { start: i, end: a, control: u, bend: p, routing: h };
  r && (i = yo(r, i.side)), o && (a = yo(o, a.side));
  const v = ki(n, t, r == null ? void 0 : r.id, o == null ? void 0 : o.id);
  return {
    start: i,
    end: a,
    control: u,
    bend: p,
    routing: h,
    pathPoints: ai(ci(i, a, v, t.orthogonalVariant, t.orthogonalWaypoints))
  };
}
function Fe(t, e, n, r) {
  const o = 1 - t;
  return { x: o * o * e.x + 2 * o * t * n.x + t * t * r.x, y: o * o * e.y + 2 * o * t * n.y + t * t * r.y };
}
function Pn(t, e) {
  if (!t || !e) return null;
  const n = Math.max(t.start, e.start), r = Math.min(t.end, e.end);
  return n <= r ? { start: n, end: r } : null;
}
function Mn(t, e, n, r) {
  if (Math.abs(e) < 1e-12) return t >= n && t <= r ? { start: 0, end: 1 } : null;
  const o = (n - t) / e, i = (r - t) / e;
  return Pn(
    { start: Math.min(o, i), end: Math.max(o, i) },
    { start: 0, end: 1 }
  );
}
function ar(t, e, n, r) {
  const o = e[0] - t[0], i = e[1] - t[1], a = t[0] - n.x, s = t[1] - n.y, x = o * o + i * i;
  if (x < 1e-12)
    return a * a + s * s <= r * r ? { start: 0, end: 1 } : null;
  const p = 2 * (a * o + s * i), u = a * a + s * s - r * r, y = p * p - 4 * x * u;
  if (y < 0) return null;
  const h = Math.sqrt(y);
  return Pn(
    { start: (-p - h) / (2 * x), end: (-p + h) / (2 * x) },
    { start: 0, end: 1 }
  );
}
function Gs(t, e, n, r, o) {
  const i = r.x - n.x, a = r.y - n.y, s = Math.hypot(i, a);
  if (s < 1e-12) return ar(t, e, n, o);
  const x = i / s, p = a / s, u = e[0] - t[0], y = e[1] - t[1], h = t[0] - n.x, v = t[1] - n.y, m = h * x + v * p, w = u * x + y * p, d = h * -p + v * x, c = u * -p + y * x, g = [
    Pn(
      Mn(m, w, 0, s),
      Mn(d, c, -o, o)
    ),
    ar(t, e, n, o),
    ar(t, e, r, o)
  ].filter((f) => f !== null);
  return g.length === 0 ? null : {
    start: Math.min(...g.map((f) => f.start)),
    end: Math.max(...g.map((f) => f.end))
  };
}
function bo(t, e, n) {
  return [t[0] + (e[0] - t[0]) * n, t[1] + (e[1] - t[1]) * n];
}
function Vs(t, e) {
  const n = t[t.length - 1];
  (!n || Math.hypot(e[0] - n[0], e[1] - n[1]) > 1e-9) && t.push([e[0], e[1]]);
}
function qs(t, e, n, r) {
  let o = n[0][0], i = n[0][1], a = o, s = i;
  for (const [p, u] of n)
    o = Math.min(o, p), i = Math.min(i, u), a = Math.max(a, p), s = Math.max(s, u);
  const x = { ...t, id: e, points: n, x: o, y: i, w: a - o, h: s - i };
  return r && r.length === n.length ? x.pressures = r : delete x.pressures, x;
}
function Zs(t, e) {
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
function Js(t, e, n, r) {
  const o = Re(t, e, n), i = Re(t, e, r), a = Re(n, r, t), s = Re(n, r, e);
  return (o > 0 && i < 0 || o < 0 && i > 0) && (a > 0 && s < 0 || a < 0 && s > 0) ? !0 : Math.abs(o) <= 1e-9 && fn(n, t, e) || Math.abs(i) <= 1e-9 && fn(r, t, e) || Math.abs(a) <= 1e-9 && fn(t, n, r) || Math.abs(s) <= 1e-9 && fn(e, n, r);
}
function wo(t, e, n, r) {
  return Js(t, e, n, r) ? 0 : Math.min(
    ne(t.x, t.y, n.x, n.y, r.x, r.y),
    ne(e.x, e.y, n.x, n.y, r.x, r.y),
    ne(n.x, n.y, t.x, t.y, e.x, e.y),
    ne(r.x, r.y, t.x, t.y, e.x, e.y)
  );
}
function br(t, e, n, r) {
  const o = Mn(t.x, e.x - t.x, n.minX - r, n.maxX + r), i = Mn(t.y, e.y - t.y, n.minY - r, n.maxY + r);
  return Pn(o, i) !== null;
}
function Qs(t, e, n, r, o, i, a) {
  const s = 8 / o;
  if (t.type === "arrow") {
    const m = r + (t.strokeWidth ?? 2.5) / o / 2 + s, w = Jt(t, i, a), d = [];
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
    return d.some(([c, l]) => wo(e, n, c, l) <= m);
  }
  const x = kn(t, e.x, e.y), p = kn(t, n.x, n.y), u = jt(t);
  if (t.type !== "frame") return br(x, p, u, r + s);
  const y = r + s, h = [
    { x: u.minX, y: u.minY },
    { x: u.maxX, y: u.minY },
    { x: u.maxX, y: u.maxY },
    { x: u.minX, y: u.maxY }
  ];
  for (let m = 0; m < h.length; m++)
    if (wo(x, p, h[m], h[(m + 1) % h.length]) <= y) return !0;
  const v = { minX: u.minX, minY: u.minY - 28 / o, maxX: u.maxX, maxY: u.minY };
  return br(x, p, v, r);
}
function Yr(t, e, n, r, o, i = {}) {
  const a = [], s = Math.max(o, 0.1), x = r / s, p = new Set(t.map((y) => y.id)), u = new Map(t.map((y) => [y.id, y]));
  for (const y of t) {
    if (y.locked) {
      a.push(y);
      continue;
    }
    if (y.type !== "draw" || !y.points) {
      if (!i.inkOnly && Qs(y, e, n, x, s, u, t)) continue;
      a.push(y);
      continue;
    }
    const v = (y.drawMode ?? "pen") === "highlighter" ? (y.strokeWidth ?? 3) * 2.5 : y.strokeWidth ?? 3, m = x + v / 2, w = jt(y);
    if (!br(e, n, w, m)) {
      a.push(y);
      continue;
    }
    if (y.points.length === 0) {
      a.push(y);
      continue;
    }
    if (y.points.length === 1) {
      const [$, S] = y.points[0];
      ne($, S, e.x, e.y, n.x, n.y) > m && a.push(y);
      continue;
    }
    const d = y.pressures && y.pressures.length === y.points.length ? y.pressures : null, c = [];
    let l = { points: [], pressures: [] }, g = !1;
    const f = ($, S) => {
      const M = l.points.length;
      Vs(l.points, $), l.points.length > M && l.pressures.push(S);
    }, b = ($, S) => d ? d[$ - 1] + (d[$] - d[$ - 1]) * S : 0, k = () => {
      l.points.length > 1 && c.push(l), l = { points: [], pressures: [] };
    };
    for (let $ = 1; $ < y.points.length; $++) {
      const S = y.points[$ - 1], M = y.points[$], X = Gs(S, M, e, n, m);
      if (!X) {
        l.points.length === 0 && f(S, b($, 0)), f(M, b($, 1));
        continue;
      }
      if (g = !0, i.wholeStroke) break;
      X.start > 1e-9 && (l.points.length === 0 && f(S, b($, 0)), f(bo(S, M, X.start), b($, X.start))), k(), X.end < 1 - 1e-9 && (f(bo(S, M, X.end), b($, X.end)), f(M, b($, 1)));
    }
    if (!g) {
      a.push(y);
      continue;
    }
    i.wholeStroke || (k(), c.forEach(($, S) => {
      const M = S === 0 ? y.id : Zs(y.id, p);
      a.push(qs(y, M, $.points, d ? $.pressures : void 0));
    }));
  }
  return a;
}
function tc(t, e, n, r, o, i = {}) {
  return Yr(t, { x: e, y: n }, { x: e, y: n }, r, o, i);
}
function ec(t, e, n) {
  const r = 6 / n;
  let o = null, i = null;
  const a = [], s = [t.minX, (t.minX + t.maxX) / 2, t.maxX], x = [t.minY, (t.minY + t.maxY) / 2, t.maxY];
  for (const p of e) {
    const u = Mt(p), y = [u.minX, (u.minX + u.maxX) / 2, u.maxX], h = [u.minY, (u.minY + u.maxY) / 2, u.maxY];
    for (const v of s) for (const m of y) {
      const w = m - v;
      Math.abs(w) <= r && (!o || Math.abs(w) < Math.abs(o.delta)) && (o = { delta: w, at: m });
    }
    for (const v of x) for (const m of h) {
      const w = m - v;
      Math.abs(w) <= r && (!i || Math.abs(w) < Math.abs(i.delta)) && (i = { delta: w, at: m });
    }
  }
  return o && a.push({ x1: o.at, y1: t.minY - 1e3, x2: o.at, y2: t.maxY + 1e3 }), i && a.push({ x1: t.minX - 1e3, y1: i.at, x2: t.maxX + 1e3, y2: i.at }), { dx: (o == null ? void 0 : o.delta) ?? 0, dy: (i == null ? void 0 : i.delta) ?? 0, guides: a };
}
const nc = 14, rc = (t) => t.type === "draw" || t.type === "arrow";
function oc(t) {
  const e = [];
  let n = null;
  return t.forEach((r, o) => {
    if (!rc(r)) {
      n = null;
      return;
    }
    n || (n = { zIndex: o + 1, shapes: [] }, e.push(n)), n.shapes.push(r);
  }), e;
}
function ic({
  visiblePaintOrder: t,
  selected: e,
  shapeById: n,
  allShapes: r,
  camera: o,
  interaction: i,
  eraserPos: a,
  eraserRadius: s = nc,
  guides: x,
  marquee: p,
  lasso: u,
  strokeColorOf: y
}) {
  const h = `scale(${o.z}) translate(${-o.x}, ${-o.y})`, v = (m) => {
    if (m.type === "draw" && m.points) {
      const D = m.drawMode ?? "pen", I = m.strokeWidth ?? 3, F = y(m), H = bi(m, o.z), st = e.has(m.id) && /* @__PURE__ */ C(
        "path",
        {
          "data-canvas-selection-halo": m.id,
          d: H.d,
          fill: "none",
          stroke: it.blue,
          strokeOpacity: 0.35,
          strokeWidth: (H.filled ? 0 : H.width) + 6 / o.z,
          strokeLinecap: "round",
          strokeLinejoin: "round"
        },
        `${m.id}-halo`
      );
      return /* @__PURE__ */ U(dt.Fragment, { children: [
        st,
        /* @__PURE__ */ C(
          "path",
          {
            "data-canvas-vector-shape-id": m.id,
            "data-canvas-vector-shape-type": "draw",
            "data-canvas-draw-mode": D,
            "data-canvas-stroke-width": I,
            "data-canvas-ink-style": m.inkStyle ?? "smoothed",
            d: H.d,
            fill: H.filled ? F : "none",
            stroke: H.filled ? "none" : F,
            strokeWidth: H.width,
            strokeOpacity: D === "highlighter" ? 0.35 : void 0,
            fillOpacity: D === "highlighter" ? 0.35 : void 0,
            strokeLinecap: "round",
            strokeLinejoin: "round"
          }
        )
      ] }, m.id);
    }
    if (m.type !== "arrow") return null;
    const w = e.has(m.id) ? it.blue : y(m), d = Jt(m, n, r), c = m.strokeWidth ?? 2.5, l = c / o.z, g = Math.max(10, 8 + c * 2), f = Math.max(4, 2 + c), b = g / o.z, k = f / o.z, $ = d.routing === "orthogonal" && d.pathPoints ? d.pathPoints : null, S = $ && $.length > 1;
    let M, X;
    if (S)
      M = xr($), X = li($);
    else if (d.routing === "curved") {
      M = `M ${d.start.x} ${d.start.y} Q ${d.control.x} ${d.control.y} ${d.end.x} ${d.end.y}`;
      const D = Fe(0.94, d.start, d.control, d.end);
      X = Math.atan2(d.end.y - D.y, d.end.x - D.x);
    } else
      M = `M ${d.start.x} ${d.start.y} L ${d.end.x} ${d.end.y}`, X = Math.atan2(d.end.y - d.start.y, d.end.x - d.start.x);
    const z = S && $.length >= 2 ? qe($[0], $[1]) : d.routing === "orthogonal" && d.start.side ? d.start.side === "e" ? 0 : d.start.side === "w" ? Math.PI : d.start.side === "s" ? Math.PI / 2 : -Math.PI / 2 : qe(d.start, d.end), Y = m.strokeStyle === "dashed" ? `${8 / o.z} ${5 / o.z}` : m.strokeStyle === "dotted" ? `${1.5 / o.z} ${4 / o.z}` : void 0, O = (D, I, F, H) => D === "dot" ? /* @__PURE__ */ C("circle", { "data-canvas-arrow-dot-radius": f, cx: I, cy: F, r: k, fill: w }) : D === "none" ? null : /* @__PURE__ */ C(
      "polygon",
      {
        "data-canvas-arrowhead-size": g,
        points: `${I},${F} ${I - b * Math.cos(H - 0.4)},${F - b * Math.sin(H - 0.4)} ${I - b * Math.cos(H + 0.4)},${F - b * Math.sin(H + 0.4)}`,
        fill: w
      }
    );
    return /* @__PURE__ */ U("g", { "data-canvas-vector-shape-id": m.id, "data-canvas-vector-shape-type": "arrow", "data-canvas-routing": d.routing, "data-canvas-stroke-width": c, children: [
      /* @__PURE__ */ C("path", { d: M, fill: "none", stroke: w, strokeWidth: l, strokeLinecap: "round", strokeLinejoin: "round", strokeDasharray: Y }),
      O(m.arrowEnd ?? "arrow", d.end.x, d.end.y, X),
      O(m.arrowStart ?? "none", d.start.x, d.start.y, z + Math.PI)
    ] }, m.id);
  };
  return /* @__PURE__ */ U(Et, { children: [
    oc(t).map((m) => /* @__PURE__ */ C("svg", { "data-canvas-vector-run": "true", className: "absolute inset-0 w-full h-full pointer-events-none overflow-visible", style: { zIndex: m.zIndex }, children: /* @__PURE__ */ C("g", { transform: h, children: m.shapes.map(v) }) }, `run-${m.shapes[0].id}`)),
    /* @__PURE__ */ C("svg", { "data-canvas-vector-overlay": "true", className: "absolute inset-0 w-full h-full pointer-events-none overflow-visible", style: { zIndex: t.length + 2 }, children: /* @__PURE__ */ U("g", { transform: h, children: [
      i.kind === "connect" && i.fromId !== void 0 && i.toX !== void 0 && i.toY !== void 0 && (() => {
        const m = n.get(i.fromId);
        if (!m) return null;
        const w = $e(m, i.toX, i.toY), d = i.hoverId ? n.get(i.hoverId) : null, c = d ? $e(d, w.x, w.y) : { x: i.toX, y: i.toY }, l = d ? ci(w, c, ki(r, { id: "__preview" }, m.id, d.id)) : [w, c];
        return /* @__PURE__ */ U("g", { children: [
          /* @__PURE__ */ C("path", { d: xr(l), stroke: it.blue, strokeWidth: 2 / o.z, strokeDasharray: `${5 / o.z} ${4 / o.z}` }),
          d ? /* @__PURE__ */ C("rect", { x: Mt(d).minX - 3 / o.z, y: Mt(d).minY - 3 / o.z, width: Mt(d).maxX - Mt(d).minX + 6 / o.z, height: Mt(d).maxY - Mt(d).minY + 6 / o.z, fill: "none", stroke: it.blue, strokeWidth: 2 / o.z, rx: 6 / o.z }) : /* @__PURE__ */ C("circle", { cx: c.x, cy: c.y, r: 5 / o.z, fill: it.blue })
        ] });
      })(),
      a && /* @__PURE__ */ C("circle", { cx: a.x, cy: a.y, r: s / o.z, fill: it.roseSoft, stroke: it.rose, strokeWidth: 1 / o.z }),
      x.map((m, w) => /* @__PURE__ */ C("line", { x1: m.x1, y1: m.y1, x2: m.x2, y2: m.y2, stroke: it.pink, strokeWidth: 1 / o.z, strokeDasharray: `${4 / o.z} ${4 / o.z}` }, `guide-${w}`)),
      p && /* @__PURE__ */ C("rect", { x: Math.min(p.startX, p.curX), y: Math.min(p.startY, p.curY), width: Math.abs(p.curX - p.startX), height: Math.abs(p.curY - p.startY), fill: it.marqueeFill, stroke: it.blue, strokeWidth: 1 / o.z }),
      u && u.points.length > 1 && /* @__PURE__ */ C(
        "polygon",
        {
          "data-canvas-lasso": "true",
          points: u.points.map((m) => `${m.x},${m.y}`).join(" "),
          fill: it.marqueeFill,
          stroke: it.blue,
          strokeWidth: 1.5 / o.z,
          strokeDasharray: `${5 / o.z} ${4 / o.z}`,
          strokeLinejoin: "round"
        }
      )
    ] }) })
  ] });
}
const ac = 0.1, sc = 4, Mi = 14, zr = { small: 7, medium: Mi, large: 28 }, Pe = { size: "medium", inkOnly: !0, wholeStroke: !1 }, cc = 4, Sn = ["note", "card", "rect", "ellipse", "text", "image", "triangle", "diamond", "hexagon", "star", "frame"], lc = ["sans", "serif", "mono", "gothic", "korean", "chosunmyjo", "hdhyundai", "custom"], uc = /* @__PURE__ */ new Set([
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
]), dc = [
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
function En(t) {
  return t.replace(/[\u0000-\u001f\u007f]/g, "").replace(/[{}\\]/g, "").trim().slice(0, 120);
}
function Si(t) {
  return uc.has(t.trim().toLowerCase());
}
function $i(t) {
  const e = En(t);
  return e ? Si(e) ? e : `"${e.replace(/"/g, '\\"')}"` : "";
}
function hc(t) {
  return En(t).split(",").map((e) => e.trim()).filter(Boolean).map($i).filter(Boolean).join(", ");
}
function Ii(t) {
  return En(t).split(",").map((e) => e.trim().replace(/^["']|["']$/g, "")).filter(Boolean).join(", ").slice(0, 120);
}
function je(t) {
  return t.split(",").map((e) => En(e).replace(/^["']|["']$/g, "")).filter(Boolean).filter((e) => !Si(e));
}
const yn = Array.from(/* @__PURE__ */ new Set([
  ...dc,
  ...je(ee.sans.stack),
  ...je(ee.serif.stack),
  ...je(ee.mono.stack),
  ...je(ee.gothic.stack),
  ...je(ee.korean.stack)
]));
function fc() {
  if (typeof document > "u" || !("fonts" in document) || typeof document.fonts.check != "function")
    return yn;
  const t = yn.filter((e) => {
    const n = $i(e);
    return n ? document.fonts.check(`12px ${n}`) : !1;
  });
  return t.length > 0 ? t : yn;
}
const mc = {
  note: 14,
  card: 16,
  text: 20,
  rect: 14,
  ellipse: 14,
  frame: 13,
  arrow: 12
}, xc = 24, pc = 28, Ci = 720;
function Kt(t) {
  return t.fontSize ?? mc[t.type] ?? 14;
}
function _t(t) {
  var e;
  if (!t.fontFamily) return ee.sans.stack;
  if (t.fontFamily === "custom") {
    let n = "";
    try {
      n = Ii(Na(t.customFontFamily ?? ""));
    } catch {
    }
    return hc(n) || ee.sans.stack;
  }
  return ((e = ee[t.fontFamily]) == null ? void 0 : e.stack) ?? ee.sans.stack;
}
function Bt(t) {
  return t.textAlign ? t.textAlign : ["note", "rect", "ellipse", "triangle", "diamond", "hexagon", "star"].includes(t.type) ? "center" : "left";
}
function gc(t) {
  return t === "serif" || t === "mono" || t === "sans" || t === "custom" || t === "gothic" || t === "korean" || t === "chosunmyjo" || t === "hdhyundai" ? t : "sans";
}
function vc(t) {
  var e, n, r;
  if ((e = t.html) != null && e.includes('<ul data-list-style="dash">')) return "dash";
  if ((n = t.html) != null && n.includes("<ul>")) return "bullet";
  if ((r = t.html) != null && r.includes("<ol>")) return "number";
}
function yc(t, e) {
  return {
    w: Math.min(Ci, Math.max(xc, Math.ceil(t))),
    h: Math.max(pc, Math.ceil(e))
  };
}
function bc(t, e) {
  const n = t.cloneNode(!0);
  n.removeAttribute("id"), n.removeAttribute("role"), n.removeAttribute("aria-label"), n.removeAttribute("aria-multiline"), n.removeAttribute("contenteditable"), n.removeAttribute("data-seeded"), n.innerHTML = Yn(t.innerHTML), (n.textContent || "").length === 0 && (n.innerHTML = "&nbsp;"), Object.assign(n.style, {
    position: "absolute",
    left: "-10000px",
    top: "-10000px",
    width: "max-content",
    minWidth: "0",
    maxWidth: `${Ci}px`,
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
    fontFamily: _t(e)
  }), document.body.appendChild(n);
  const r = n.getBoundingClientRect();
  return n.remove(), yc(r.width, r.height);
}
const Xi = 11;
function wc(t, e, n, r, o) {
  const i = Math.max(1, r);
  if (e.width <= 0 || e.height <= 0 || t.trim() === "") return n;
  const a = (p) => {
    const u = o(t, e.width, p);
    return u.width <= e.width && u.height <= e.height;
  };
  if (a(n)) return n;
  if (!a(i)) return i;
  let s = i, x = n;
  for (; x - s > 0.5; ) {
    const p = (s + x) / 2;
    a(p) ? s = p : x = p;
  }
  return Math.floor(s * 10) / 10;
}
const kc = 200, mn = /* @__PURE__ */ new Map();
function Mc(t, e, n, r) {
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
    o.innerHTML = t ? Yn(t) : "&nbsp;";
  } catch {
    o.innerHTML = "&nbsp;";
  }
  document.body.appendChild(o);
  const i = o.getBoundingClientRect();
  return o.remove(), { width: i.width, height: i.height };
}
function Yi(t) {
  const e = Kt(t);
  if (t.type !== "note") return e;
  const n = Math.max(0, t.w - 24), r = Math.max(0, t.h - 24), o = `${t.fontFamily ?? "sans"}|${t.customFontFamily ?? ""}|${t.textAlign ?? ""}|${t.html ?? ""}|${t.text ?? ""}|${t.w}x${t.h}|${e}`, i = mn.get(o);
  if (i !== void 0) return i;
  const a = _t(t), s = t.html ? t.html : te(t.text ?? "").replace(/\n/g, "<br>"), x = wc(
    s,
    { width: n, height: r },
    e,
    Xi,
    (p, u, y) => Mc(p, a, u, y)
  );
  return mn.size >= kc && mn.clear(), mn.set(o, x), x;
}
const Sc = /* @__PURE__ */ new Set(["note", "card", "text", "rect", "ellipse", "triangle", "diamond", "hexagon", "star", "frame", "arrow"]);
function $c({
  visiblePaintOrder: t,
  selected: e,
  editingId: n,
  camera: r,
  shapeById: o,
  allShapes: i,
  peerCursors: a,
  hoveredShapeId: s,
  dotsEnabled: x,
  isDarkMode: p,
  renderEditor: u,
  renderShapeBody: y,
  setEditingId: h,
  onBendHandleDown: v,
  onOrthogonalSegmentHandleDown: m,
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
        const M = Jt(f, o, i), X = M.routing === "orthogonal" && M.pathPoints ? Cr(M.pathPoints) : M.routing === "curved" ? Fe(0.5, M.start, M.control, M.end) : { x: (M.start.x + M.end.x) / 2, y: (M.start.y + M.end.y) / 2 }, z = n === f.id, Y = Nn(f), O = e.has(f.id), D = Oe(f).trim(), I = Y || (O ? "관계 입력" : "");
        return !I && !z ? null : /* @__PURE__ */ C("div", { "data-canvas-paint-id": f.id, className: "absolute top-0 left-0 origin-top-left", style: k, children: /* @__PURE__ */ C("div", { "data-canvas-arrow-label-hit-area": !0, className: "absolute flex items-center justify-center", style: { left: X.x - 90, top: X.y - 18, width: 180, height: 36 }, onDoubleClick: (F) => {
          F.stopPropagation(), h(f.id);
        }, children: (I || z) && /* @__PURE__ */ C(
          "div",
          {
            "data-canvas-arrow-label": "true",
            "aria-label": D ? `관계 설명: ${D}` : "관계 설명 입력",
            title: z ? void 0 : D ? "더블클릭하여 관계 설명 편집" : "더블클릭하여 관계 입력",
            className: `px-3 py-1 rounded-full border-2 shadow-sm ${p ? "bg-slate-900 border-slate-600 text-slate-100" : "bg-white border-slate-300 text-slate-800"}`,
            style: {
              fontSize: Kt(f),
              fontFamily: _t(f),
              maxWidth: "100%",
              minWidth: z ? 120 / r.z : void 0,
              minHeight: z ? 28 / r.z : void 0,
              color: f.textColor
            },
            children: z ? u("text-center whitespace-nowrap") : /* @__PURE__ */ C("span", { dangerouslySetInnerHTML: { __html: I } }, "canvas-view")
          }
        ) }) }, f.id);
      }
      const $ = e.has(f.id), S = jt(f);
      return /* @__PURE__ */ C("div", { "data-canvas-paint-id": f.id, className: "absolute top-0 left-0 origin-top-left", style: k, children: /* @__PURE__ */ C(
        "div",
        {
          "data-canvas-locked": f.locked ? "true" : void 0,
          "data-canvas-shape-id": f.id,
          "data-canvas-shape-type": f.type,
          "data-canvas-selected": $ ? "true" : void 0,
          "data-canvas-text-align": Bt(f),
          "data-canvas-text-color": f.textColor,
          "data-canvas-font-size": Kt(f),
          "data-canvas-font-family": f.fontFamily === "custom" ? f.customFontFamily ?? "custom" : f.fontFamily ?? "sans",
          "data-canvas-manual-size": f.manualSize ? "true" : void 0,
          "data-canvas-group-id": f.groupId,
          "data-canvas-list-kind": vc(f),
          onDoubleClick: (M) => {
            M.stopPropagation(), !f.locked && Sc.has(f.type) && h(f.id);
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
      const b = jt(f);
      return /* @__PURE__ */ C("div", { "data-canvas-selection-id": f.id, className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ U("div", { className: "absolute", style: { left: b.minX, top: b.minY, width: b.maxX - b.minX, height: b.maxY - b.minY, transform: f.rotation ? `rotate(${f.rotation}rad)` : void 0, transformOrigin: "center" }, children: [
        /* @__PURE__ */ C("div", { "data-canvas-selection-box": "true", className: "absolute -inset-0.5 pointer-events-none", style: { outline: `${2 / r.z}px solid ${it.blue}` } }),
        /* @__PURE__ */ U(Et, { children: [
          ["nw", "ne", "sw", "se"].map((k) => /* @__PURE__ */ C("div", { "data-canvas-resize-handle": k, onPointerDown: ($) => w($, f, k), className: "absolute pointer-events-auto z-20 bg-white border-2 border-blue-600 rounded-sm", style: { width: 10 / r.z, height: 10 / r.z, cursor: `${k}-resize`, left: k.includes("w") ? -5 / r.z : void 0, right: k.includes("e") ? -5 / r.z : void 0, top: k.includes("n") ? -5 / r.z : void 0, bottom: k.includes("s") ? -5 / r.z : void 0 } }, k)),
          /* @__PURE__ */ C("div", { onPointerDown: (k) => d(k, f), "data-canvas-rotate-handle": "shape", title: "드래그해서 회전 (Shift로 15도 단위)", className: "absolute pointer-events-auto z-20 bg-blue-600 rounded-full", style: { width: 16 / r.z, height: 16 / r.z, left: "50%", marginLeft: -8 / r.z, top: -32 / r.z, cursor: "grab", touchAction: "none" } })
        ] })
      ] }) }, `selection-${f.id}`);
    }),
    (e.size > 1 || i.some((f) => f.type === "draw" && e.has(f.id))) && (() => {
      const f = i.filter(($) => e.has($.id));
      if (f.length === 0) return null;
      const b = f.some(($) => !$.locked), k = f.reduce(($, S) => {
        const M = Mt(S);
        return {
          minX: Math.min($.minX, M.minX),
          minY: Math.min($.minY, M.minY),
          maxX: Math.max($.maxX, M.maxX),
          maxY: Math.max($.maxY, M.maxY)
        };
      }, Mt(f[0]));
      return /* @__PURE__ */ C("div", { "data-canvas-selection-group": "true", className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ C("div", { className: "absolute", style: { left: k.minX, top: k.minY, width: k.maxX - k.minX, height: k.maxY - k.minY, outline: `${2 / r.z}px solid ${it.blue}` }, children: b && /* @__PURE__ */ C("div", { "data-canvas-rotate-handle": "selection", onPointerDown: c, title: "드래그해서 회전 (Shift로 15도 단위)", className: "absolute pointer-events-auto bg-blue-600 rounded-full", style: { width: 16 / r.z, height: 16 / r.z, left: "50%", marginLeft: -8 / r.z, top: -32 / r.z, cursor: "grab", touchAction: "none" } }) }) });
    })(),
    x !== !1 && t.filter((f) => Sn.includes(f.type) && (e.has(f.id) || f.id === s || f.locked)).map((f) => {
      const b = jt(f), k = b.maxX - b.minX, $ = b.maxY - b.minY, S = Math.min(40 / r.z, Math.max(16 / r.z, Math.min(k, $) * 0.6)), M = 10 / r.z;
      return /* @__PURE__ */ C("div", { className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ C("div", { className: "absolute", style: { left: b.minX, top: b.minY, width: k, height: $, transform: f.rotation ? `rotate(${f.rotation}rad)` : void 0, transformOrigin: "center" }, children: ["n", "s", "w", "e"].map((X) => {
        const z = X === "n" ? { left: "50%", top: -S / 2, marginLeft: -S / 2 } : X === "s" ? { left: "50%", bottom: -S / 2, marginLeft: -S / 2 } : X === "w" ? { top: "50%", left: -S / 2, marginTop: -S / 2 } : { top: "50%", right: -S / 2, marginTop: -S / 2 };
        return /* @__PURE__ */ C(
          "div",
          {
            "data-canvas-connect-dot": X,
            onPointerDown: (Y) => l(Y, f),
            title: "드래그해서 연결 (관계 생성)",
            className: "absolute pointer-events-auto z-20 flex items-center justify-center",
            style: { ...z, width: S, height: S, cursor: "crosshair" },
            children: /* @__PURE__ */ C("div", { className: "rounded-full bg-blue-600 border-2 border-white shadow-sm", style: { width: M, height: M } })
          },
          `dot-${X}`
        );
      }) }) }, `connect-${f.id}`);
    }),
    e.size === 1 && i.filter((f) => f.type === "arrow" && !f.locked && e.has(f.id)).map((f) => {
      const b = Jt(f, o, i), k = ($, S) => ({
        left: ($.x - r.x) * r.z - S / 2,
        top: ($.y - r.y) * r.z - S / 2
      });
      return /* @__PURE__ */ U(dt.Fragment, { children: [
        b.routing === "orthogonal" && b.pathPoints && b.pathPoints.length > 2 ? b.pathPoints.slice(0, -1).map(($, S) => {
          var z;
          const M = (z = b.pathPoints) == null ? void 0 : z[S + 1];
          if (!M) return null;
          const X = { x: ($.x + M.x) / 2, y: ($.y + M.y) / 2 };
          return /* @__PURE__ */ C("div", { "data-canvas-arrow-segment-handle": S, onPointerDown: (Y) => m(Y, f, S), title: "드래그해서 직각선 구간 이동", className: "absolute z-50 pointer-events-auto rounded-sm bg-white border-2 border-blue-600", style: { zIndex: t.length + 3, width: 12, height: 12, ...k(X, 12), cursor: $.x === M.x ? "ew-resize" : "ns-resize" } }, `segment-${S}`);
        }) : b.routing === "curved" && /* @__PURE__ */ C("div", { "data-canvas-arrow-bend-handle": !0, onPointerDown: ($) => v($, f), title: "드래그해서 곡선 휘기", className: "absolute z-50 pointer-events-auto rounded-full bg-white border-2 border-blue-600", style: { zIndex: t.length + 3, width: 10, height: 10, left: (b.start.x + b.end.x) / 2 * r.z - r.x * r.z - 5, top: (b.start.y + b.end.y) / 2 * r.z - r.y * r.z - 10, cursor: "grab" } }),
        ["start", "end"].map(($) => {
          const S = $ === "start" ? b.start : b.end;
          return /* @__PURE__ */ C("div", { "data-canvas-arrow-endpoint": $, onPointerDown: (M) => g(M, f, $), title: "드래그해서 끝점 이동 (노드 위에 놓으면 연결)", className: "absolute z-50 pointer-events-auto bg-white border-2 border-blue-600 rounded-full", style: { zIndex: t.length + 3, width: 12, height: 12, ...k(S, 12), cursor: "grab" } }, $);
        })
      ] }, `arrow-handles-${f.id}`);
    }),
    i.filter((f) => f.locked).map((f) => {
      const b = jt(f);
      return /* @__PURE__ */ C("div", { "data-canvas-lock-badge": f.id, title: "잠김", "aria-label": "잠긴 개체", className: "absolute pointer-events-none z-40", style: { zIndex: t.length + 4, left: (b.maxX - r.x) * r.z - 18, top: (b.minY - r.y) * r.z + 2 }, children: /* @__PURE__ */ U("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: p ? "#cbd5e1" : "#475569", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
        /* @__PURE__ */ C("rect", { x: "5", y: "11", width: "14", height: "9", rx: "2", fill: p ? "#1e293b" : "#fff" }),
        /* @__PURE__ */ C("path", { d: "M8 11V7a4 4 0 0 1 8 0v4" })
      ] }) }, `lock-badge-${f.id}`);
    }),
    a == null ? void 0 : a.map((f) => /* @__PURE__ */ U("div", { className: "absolute pointer-events-none z-40", style: { zIndex: t.length + 4, left: (f.x - r.x) * r.z, top: (f.y - r.y) * r.z, transform: "translate(-2px, -2px)" }, children: [
      /* @__PURE__ */ C("svg", { width: "20", height: "24", viewBox: "0 0 20 24", children: /* @__PURE__ */ C("path", { d: "M 1 1 L 1 18 L 6 13 L 9 20 L 12 19 L 9 12 L 15 12 Z", fill: f.color, stroke: it.white, strokeWidth: "1.5", strokeLinejoin: "round" }) }),
      /* @__PURE__ */ C("div", { className: "mt-1 px-1.5 py-0.5 rounded text-[11px] font-medium text-white whitespace-nowrap", style: { background: f.color }, children: f.name })
    ] }, f.id))
  ] });
}
function Ic(t, e, n, r, o) {
  var $;
  const i = ut(null), [a, s] = ht({ width: 380, height: 260 });
  re(() => {
    const S = i.current;
    if (!S) return;
    const M = () => {
      const z = Math.max(1, Math.ceil(S.getBoundingClientRect().width)), Y = Math.max(1, Math.ceil(S.getBoundingClientRect().height));
      s((O) => O.width === z && O.height === Y ? O : { width: z, height: Y });
    };
    if (M(), typeof ResizeObserver > "u") return;
    const X = new ResizeObserver(M);
    return X.observe(S), () => X.disconnect();
  }, [t, n, e]);
  const x = a.width, p = a.height, u = e.reduce((S, M) => {
    const X = Mt(M);
    return {
      minX: Math.min(S.minX, X.minX),
      minY: Math.min(S.minY, X.minY),
      maxX: Math.max(S.maxX, X.maxX),
      maxY: Math.max(S.maxY, X.maxY)
    };
  }, Mt(t)), y = (u.minX - r.x) * r.z, h = (u.minY - r.y) * r.z, v = (u.maxX - r.x) * r.z, m = (u.maxY - r.y) * r.z, w = Math.max(8, o.width - x - 8), d = Math.max(8, o.height - p - 8), c = (S, M) => ({ left: Math.min(Math.max(8, S), w), top: Math.min(Math.max(8, M), d) }), l = [
    c((y + v) / 2 - x / 2, h - p - 12),
    c((y + v) / 2 - x / 2, m + 12),
    c((o.width - x) / 2, 12),
    c(y - x - 12, h + (m - h - p) / 2),
    c(v + 12, h + (m - h - p) / 2)
  ], g = n.map((S) => {
    const M = Mt(S);
    return { left: (M.minX - r.x) * r.z, top: (M.minY - r.y) * r.z, right: (M.maxX - r.x) * r.z, bottom: (M.maxY - r.y) * r.z };
  });
  if (t.type === "arrow") {
    const S = Jt(t, new Map(n.map((Y) => [Y.id, Y])), n), M = S.routing === "orthogonal" && S.pathPoints ? Cr(S.pathPoints) : { x: (S.start.x + S.end.x) / 2, y: (S.start.y + S.end.y) / 2 }, X = 180 * r.z, z = 36 * r.z;
    g.push({
      left: (M.x - r.x) * r.z - X / 2,
      top: (M.y - r.y) * r.z - z / 2,
      right: (M.x - r.x) * r.z + X / 2,
      bottom: (M.y - r.y) * r.z + z / 2
    });
  }
  const f = l[0], b = (S, M) => {
    const X = Math.max(0, Math.min(S.left + x, M.right) - Math.max(S.left, M.left)), z = Math.max(0, Math.min(S.top + p, M.bottom) - Math.max(S.top, M.top));
    return X * z;
  }, k = (($ = l.map((S) => ({
    candidate: S,
    overlap: g.reduce((M, X) => M + b(S, X), 0),
    distance: Math.hypot(S.left - f.left, S.top - f.top)
  })).sort((S, M) => S.overlap - M.overlap || S.distance - M.distance)[0]) == null ? void 0 : $.candidate) ?? f;
  return { inspectorRef: i, position: k };
}
function Nr(t) {
  var e;
  return t.type === "card" && ((e = t.category) == null ? void 0 : e.toLowerCase()) === "diagram";
}
function Cc(t) {
  const e = t.type === "image" ? [] : ["color"];
  return t.type === "arrow" ? e.push("arrow") : t.type !== "image" && t.type !== "draw" && e.push("text"), e.push("arrange"), Nr(t) && e.push("diagram"), e;
}
function xu(t) {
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
const Xc = "#3b82f6";
function Se(t, e, n) {
  return Math.min(n, Math.max(e, t));
}
function bn(t) {
  return Math.round(Se(t, 0, 255)).toString(16).padStart(2, "0");
}
function Yc(t) {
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
    const s = r.split(/[,/\s]+/).filter(Boolean).slice(0, 3).map(Yc);
    if (s.length === 3) return `#${s.map(bn).join("")}`;
  }
  return {
    black: "#000000",
    blue: "#0000ff",
    green: "#008000",
    red: "#ff0000",
    white: "#ffffff",
    yellow: "#ffff00"
  }[e] ?? Xc;
}
function ko(t) {
  const e = Ge(t).slice(1), n = Number.parseInt(e.slice(0, 2), 16) / 255, r = Number.parseInt(e.slice(2, 4), 16) / 255, o = Number.parseInt(e.slice(4, 6), 16) / 255, i = Math.max(n, r, o), a = Math.min(n, r, o), s = i - a;
  let x = 0;
  return s !== 0 && (i === n ? x = 60 * ((r - o) / s % 6) : i === r ? x = 60 * ((o - n) / s + 2) : x = 60 * ((n - r) / s + 4)), x < 0 && (x += 360), { hue: x, saturation: i === 0 ? 0 : s / i, value: i };
}
function Mo({ hue: t, saturation: e, value: n }) {
  const r = (t % 360 + 360) % 360, o = n * e, i = o * (1 - Math.abs(r / 60 % 2 - 1)), a = n - o;
  let s = 0, x = 0, p = 0;
  return r < 60 ? [s, x, p] = [o, i, 0] : r < 120 ? [s, x, p] = [i, o, 0] : r < 180 ? [s, x, p] = [0, o, i] : r < 240 ? [s, x, p] = [0, i, o] : r < 300 ? [s, x, p] = [i, 0, o] : [s, x, p] = [o, 0, i], `#${bn((s + a) * 255)}${bn((x + a) * 255)}${bn((p + a) * 255)}`;
}
function zc(t, e) {
  return Math.abs(t.hue - e.hue) < 0.01 && Math.abs(t.saturation - e.saturation) < 1e-3 && Math.abs(t.value - e.value) < 1e-3;
}
function zi({ value: t, onChange: e }) {
  const [n, r] = ht(() => ko(t)), o = ut(null), i = ut(null), a = ut(null);
  Yt(() => {
    const l = ko(t);
    r((g) => zc(g, l) ? g : l);
  }, [t]);
  const s = (l) => {
    r(l), e(Mo(l));
  }, x = (l) => {
    var $;
    const g = ($ = o.current) == null ? void 0 : $.getBoundingClientRect();
    if (!g) return;
    const f = l.clientX - (g.left + g.width / 2), b = l.clientY - (g.top + g.height / 2), k = Math.atan2(b, f) * 180 / Math.PI + 90;
    s({ ...n, hue: (k + 360) % 360 });
  }, p = (l) => {
    var f;
    const g = (f = i.current) == null ? void 0 : f.getBoundingClientRect();
    g && s({
      ...n,
      saturation: Se((l.clientX - g.left) / g.width, 0, 1),
      value: Se(1 - (l.clientY - g.top) / g.height, 0, 1)
    });
  }, u = (l, g) => {
    var f, b;
    g.button !== 0 && g.pointerType !== "touch" || (g.preventDefault(), g.stopPropagation(), a.current = l, (b = (f = g.currentTarget).setPointerCapture) == null || b.call(f, g.pointerId), l === "hue" ? x(g) : p(g));
  }, y = (l) => {
    a.current && (l.preventDefault(), a.current === "hue" ? x(l) : p(l));
  }, h = (l) => {
    var g, f;
    a.current = null;
    try {
      (f = (g = l.currentTarget).releasePointerCapture) == null || f.call(g, l.pointerId);
    } catch {
      return;
    }
  }, v = (n.hue - 90) * Math.PI / 180, m = 53, w = {
    left: 66 + Math.cos(v) * m,
    top: 66 + Math.sin(v) * m
  }, d = Mo({ hue: n.hue, saturation: 1, value: 1 }), c = (l) => s({ ...n, hue: (n.hue + l + 360) % 360 });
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
          /* @__PURE__ */ C("div", { className: "canvas-color-wheel-core", style: { background: t } }),
          /* @__PURE__ */ C("span", { className: "canvas-color-wheel-hue-marker", style: { left: w.left, top: w.top } })
        ]
      }
    ),
    /* @__PURE__ */ C(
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
          l.key === "ArrowLeft" && (l.preventDefault(), s({ ...n, saturation: Se(n.saturation - g, 0, 1) })), l.key === "ArrowRight" && (l.preventDefault(), s({ ...n, saturation: Se(n.saturation + g, 0, 1) })), l.key === "ArrowDown" && (l.preventDefault(), s({ ...n, value: Se(n.value - g, 0, 1) })), l.key === "ArrowUp" && (l.preventDefault(), s({ ...n, value: Se(n.value + g, 0, 1) }));
        },
        children: /* @__PURE__ */ C("span", { className: "canvas-color-wheel-sv-marker", style: { left: `${n.saturation * 100}%`, top: `${(1 - n.value) * 100}%` } })
      }
    ),
    /* @__PURE__ */ U("div", { className: "canvas-color-wheel-value", "aria-live": "polite", children: [
      /* @__PURE__ */ C("span", { className: "canvas-color-wheel-preview", style: { background: t }, "aria-hidden": "true" }),
      /* @__PURE__ */ C("span", { children: Ge(t).toUpperCase() })
    ] })
  ] });
}
function Nc({ s: t, isDarkMode: e, editing: n, installedFontFamilies: r, patchSelected: o, applyFormat: i, applyList: a, applyCustomFontFamily: s }) {
  const x = Kt(t), p = e ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100";
  return /* @__PURE__ */ U(Et, { children: [
    "      ",
    /* @__PURE__ */ U("div", { className: "flex flex-wrap items-center gap-2 pointer-events-none", children: [
      /* @__PURE__ */ C("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "텍스트" }),
      /* @__PURE__ */ U("label", { title: "글씨 색", className: "pointer-events-auto w-8 h-8 rounded-lg border relative overflow-hidden cursor-pointer flex items-center justify-center text-[11px] font-bold shadow-sm", style: { background: ge(t), color: it.white, mixBlendMode: "normal" }, children: [
        /* @__PURE__ */ C("span", { "aria-hidden": "true", children: "A" }),
        /* @__PURE__ */ C("input", { "data-canvas-control": "text-color", type: "color", "aria-label": "글씨 색", value: t.textColor ?? ge(t), onChange: (u) => o({ textColor: u.target.value }), className: "absolute inset-0 opacity-0 cursor-pointer" })
      ] }),
      /* @__PURE__ */ U("div", { className: `pointer-events-none flex items-center gap-0.5 px-1 rounded-lg border ${e ? "border-slate-700 bg-slate-950/60" : "border-slate-200 bg-slate-50"}`, children: [
        /* @__PURE__ */ C("span", { className: "px-1 text-[10px] font-medium opacity-60", children: "크기" }),
        /* @__PURE__ */ C("button", { type: "button", title: "글씨 작게", "aria-label": "글씨 작게", onClick: () => o({ fontSize: Math.max(8, x - 2) }), className: `pointer-events-auto w-7 h-7 rounded-md flex items-center justify-center ${p}`, children: /* @__PURE__ */ C(Wa, { className: "w-3.5 h-3.5" }) }),
        /* @__PURE__ */ C("span", { className: "pointer-events-none w-8 text-center text-xs font-semibold tabular-nums", children: x }),
        /* @__PURE__ */ C("button", { type: "button", title: "글씨 크게", "aria-label": "글씨 크게", onClick: () => o({ fontSize: Math.min(96, x + 2) }), className: `pointer-events-auto w-7 h-7 rounded-md flex items-center justify-center ${p}`, children: /* @__PURE__ */ C(_a, { className: "w-3.5 h-3.5" }) })
      ] }),
      /* @__PURE__ */ U("label", { className: `pointer-events-auto relative flex items-center h-8 rounded-lg border ${e ? "bg-slate-950 border-slate-700" : "bg-white border-slate-200"}`, children: [
        /* @__PURE__ */ C("select", { title: "글꼴", "aria-label": "글꼴", value: t.fontFamily ?? "sans", onChange: (u) => {
          const y = gc(u.target.value);
          o(y === "custom" ? { fontFamily: "custom", customFontFamily: t.customFontFamily } : { fontFamily: y, customFontFamily: void 0 });
        }, className: `h-full min-w-20 appearance-none bg-transparent rounded-lg text-xs font-medium pl-2 pr-7 outline-none ${e ? "text-slate-200" : "text-slate-700"}`, children: lc.map((u) => /* @__PURE__ */ C("option", { value: u, className: e ? "bg-slate-900 text-slate-200" : "bg-white text-slate-800", children: ee[u].label }, u)) }),
        /* @__PURE__ */ C(Aa, { className: "pointer-events-none absolute right-1.5 w-3.5 h-3.5 opacity-60" })
      ] }),
      t.fontFamily === "custom" && /* @__PURE__ */ U(Et, { children: [
        /* @__PURE__ */ C("input", { type: "text", list: `canvas-font-families-${t.id}`, title: "폰트 직접입력", "aria-label": "폰트 직접입력", defaultValue: t.customFontFamily ?? "", onBlur: (u) => s(u.target.value), onChange: (u) => u.currentTarget.value && s(u.currentTarget.value), onKeyDown: (u) => {
          u.key === "Enter" && (u.preventDefault(), s(u.currentTarget.value));
        }, onDoubleClick: (u) => u.stopPropagation(), onPointerDown: (u) => u.stopPropagation(), placeholder: "Noto Sans KR", className: `pointer-events-auto h-8 w-44 rounded-lg border px-2 text-xs ${e ? "bg-slate-950 border-slate-700" : "bg-white border-slate-200"}` }),
        /* @__PURE__ */ C("datalist", { id: `canvas-font-families-${t.id}`, children: r.map((u) => /* @__PURE__ */ C("option", { value: u }, u)) })
      ] })
    ] }),
    /* @__PURE__ */ U("div", { className: `flex flex-wrap items-center gap-2 pt-1.5 border-t pointer-events-none ${e ? "border-slate-700" : "border-slate-100"}`, children: [
      /* @__PURE__ */ C("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "문단" }),
      /* @__PURE__ */ C("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [["left", Vo, "왼쪽 정렬"], ["center", qo, "가운데 정렬"], ["right", Zo, "오른쪽 정렬"]].map(([u, y, h]) => /* @__PURE__ */ C("button", { type: "button", "aria-label": h, title: h, onClick: () => o({ textAlign: u }), className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${Bt(t) === u ? "bg-blue-600 text-white shadow-sm" : p}`, children: /* @__PURE__ */ C(y, { className: "w-4 h-4" }) }, u)) }),
      n && /* @__PURE__ */ U(Et, { children: [
        /* @__PURE__ */ C("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "목록" }),
        /* @__PURE__ */ C("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [["bullet", Ha, "글머리표 목록"], ["dash", null, "대시 목록"], ["number", Ba, "번호 목록"]].map(([u, y, h]) => /* @__PURE__ */ C("button", { type: "button", onClick: () => a(u), "aria-label": h, title: h, className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${p}`, children: y ? /* @__PURE__ */ C(y, { className: "w-4 h-4" }) : /* @__PURE__ */ C("span", { className: "text-base leading-none", children: "–" }) }, u)) }),
        /* @__PURE__ */ C("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [{ cmd: "bold", Icon: Ka, label: "굵게" }, { cmd: "italic", Icon: ja, label: "기울임" }, { cmd: "underline", Icon: Ra, label: "밑줄" }].map(({ cmd: u, Icon: y, label: h }) => /* @__PURE__ */ C("button", { type: "button", onClick: () => i(u), "aria-label": h, title: h, className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${p}`, children: /* @__PURE__ */ C(y, { className: "w-4 h-4" }) }, u)) })
      ] })
    ] })
  ] });
}
const Pc = [2, 4, 6, 8], So = Math.PI / 12;
function Ec(t) {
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
      return Ni(t);
  }
}
function $o(t) {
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
      return Ni(t);
  }
}
function Ni(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function sr(t) {
  return t.type === "note" || t.type === "card" || t.type === "rect" || t.type === "ellipse" || t.type === "triangle" || t.type === "diamond" || t.type === "hexagon" || t.type === "star";
}
function Io(t) {
  return t.type === "draw" || t.type === "arrow" || t.type === "frame" || t.type === "rect" || t.type === "ellipse" || t.type === "triangle" || t.type === "diamond" || t.type === "hexagon" || t.type === "star";
}
function Tc({
  shape: t,
  selection: e,
  selectionActions: n,
  shapes: r,
  camera: o,
  canvasSize: i,
  isDarkMode: a,
  editing: s,
  showPalette: x,
  installedFontFamilies: p,
  setShowPalette: u,
  setActiveColor: y,
  patchSelected: h,
  applyFormat: v,
  applyList: m,
  applyCustomFontFamily: w,
  onClose: d
}) {
  var E;
  const c = a ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100", l = e.length > 1, g = e.some((N) => !!N.groupId), f = t.type === "draw", b = f || Io(t) && !sr(t) ? "stroke" : sr(t) ? "fill" : "text", [k, $] = ht(b), [S, M] = ht("");
  re(() => $(b), [b, t.id]);
  const X = k === "text" ? ge(t) : k === "stroke" ? t.strokeColor ?? (t.color ? kt[t.color].border : it.ink) : De(t);
  re(() => M(Ge(X).toUpperCase()), [X]);
  const z = Ge(X), Y = (N) => {
    h(f || k === "stroke" ? { strokeColor: N } : k === "text" ? { textColor: N } : { fillColor: N });
  }, O = (N) => {
    y(N), h(f || k === "stroke" ? { color: N, strokeColor: void 0 } : k === "text" ? { textColor: kt[N].text } : { color: N, fillColor: void 0 }), u(!1);
  }, { inspectorRef: D, position: I } = Ic(t, e, r, o, i), F = e.every(Ec), st = new Set(e.map($o)).size === 1 ? $o(t) : void 0, lt = Cc(t), q = t.type === "image" ? "arrange" : t.type === "arrow" ? "arrow" : lt[0] ?? "color", [T, B] = ht(q);
  re(() => {
    lt.includes(T) || B(q);
  }, [q, lt, T]);
  const K = t.type === "arrow" && !!((E = t.orthogonalWaypoints) != null && E.length), _ = t.type === "arrow" ? t.arrowStart ?? "none" : "none", Z = t.type === "arrow" ? t.arrowEnd ?? "arrow" : "arrow", et = (N, V, P, W, J = W) => /* @__PURE__ */ C("button", { type: "button", title: W, "aria-label": J, onClick: P, className: `h-7 min-w-9 px-2 rounded text-[11px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 ${V ? "bg-blue-600 text-white" : c}`, children: N }), nt = (N, V = "") => /* @__PURE__ */ C("span", { className: `px-1 text-[10px] font-semibold tracking-wide opacity-60 ${V}`, children: N }), tt = (N, V, P, W, J = !1) => /* @__PURE__ */ C(
    "button",
    {
      type: "button",
      title: V,
      "aria-label": V,
      disabled: !W,
      onClick: P,
      className: `w-8 h-8 rounded-lg flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default ${J ? "text-rose-500 hover:bg-rose-500/10" : c}`,
      children: /* @__PURE__ */ C(N, { className: "w-4 h-4" })
    }
  ), ft = { color: "색상", text: "텍스트", arrow: "선", arrange: "정렬", diagram: "Diagram" };
  return /* @__PURE__ */ U("div", { ref: D, "data-canvas-inspector": f ? "draw" : "text", className: `absolute z-40 pointer-events-auto flex flex-col gap-1.5 p-2 rounded-xl border shadow-xl backdrop-blur-sm max-w-[calc(100vw-2rem)] ${a ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-200 text-slate-700"}`, style: { left: I.left, top: I.top }, onPointerDown: (N) => {
    N.stopPropagation();
    const V = N.target instanceof Element ? N.target : null;
    V != null && V.closest("input, select, textarea") || N.preventDefault();
  }, onClick: (N) => N.stopPropagation(), children: [
    l ? /* @__PURE__ */ U("div", { className: "flex items-center gap-1 px-1 text-[11px] font-semibold opacity-70", children: [
      /* @__PURE__ */ U("span", { className: "flex-1", children: [
        e.length,
        "개 선택됨"
      ] }),
      d && /* @__PURE__ */ C("button", { type: "button", title: "설정 닫기", "aria-label": "설정 닫기", onClick: d, className: `w-10 h-10 rounded-lg flex items-center justify-center ${c}`, children: "×" })
    ] }) : /* @__PURE__ */ U("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ C("div", { className: "flex flex-wrap items-center gap-1 pointer-events-auto flex-1", role: "tablist", "aria-label": "선택 개체 도구 그룹", children: lt.map((N) => /* @__PURE__ */ C("button", { type: "button", role: "tab", "aria-selected": T === N, onClick: () => B(N), className: `h-7 px-2.5 rounded-lg text-[11px] font-semibold transition-colors ${T === N ? "bg-blue-600 text-white" : c}`, children: ft[N] }, N)) }),
      d && /* @__PURE__ */ C("button", { type: "button", title: "설정 닫기", "aria-label": "설정 닫기", onClick: d, className: `w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${c}`, children: "×" })
    ] }),
    /* @__PURE__ */ U("div", { className: "relative flex items-center gap-1.5 pointer-events-none", style: { display: l || T === "color" ? void 0 : "none" }, children: [
      /* @__PURE__ */ C("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: f ? "그리기" : "색상" }),
      /* @__PURE__ */ C("button", { type: "button", title: f ? "그리기 무지개 컬러휠" : "무지개 컬러휠", "aria-label": f ? "그리기 무지개 컬러휠" : "무지개 컬러휠", onClick: () => u((N) => !N), className: `pointer-events-auto w-8 h-8 rounded-lg border flex items-center justify-center transition-colors ${a ? "border-slate-700 hover:bg-slate-800" : "border-slate-200 hover:bg-slate-50"}`, children: /* @__PURE__ */ C("span", { className: "canvas-color-wheel-trigger", "aria-hidden": "true", children: /* @__PURE__ */ C("span", { className: "canvas-color-wheel-trigger-dot", style: { background: z } }) }) }),
      x && /* @__PURE__ */ U("div", { "data-canvas-color-popover": !0, className: `pointer-events-auto absolute left-0 top-10 z-50 flex flex-col gap-2 p-2.5 rounded-xl border shadow-xl ${a ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`, children: [
        !f && /* @__PURE__ */ U("div", { className: "canvas-color-targets", role: "tablist", "aria-label": "세부 색상 대상", children: [
          sr(t) && /* @__PURE__ */ C("button", { type: "button", role: "tab", "aria-selected": k === "fill", onClick: () => $("fill"), className: k === "fill" ? "is-active" : "", children: "배경" }),
          Io(t) && /* @__PURE__ */ C("button", { type: "button", role: "tab", "aria-selected": k === "stroke", onClick: () => $("stroke"), className: k === "stroke" ? "is-active" : "", children: "선" }),
          /* @__PURE__ */ C("button", { type: "button", role: "tab", "aria-selected": k === "text", onClick: () => $("text"), className: k === "text" ? "is-active" : "", children: "글씨" })
        ] }),
        /* @__PURE__ */ C("div", { className: "canvas-color-presets", "aria-label": "기본 색상", children: zn.map((N) => /* @__PURE__ */ C("button", { type: "button", title: kt[N].label, "aria-label": `색 ${kt[N].label}`, onClick: () => O(N), className: "canvas-color-preset", style: { background: kt[N].bg, borderColor: kt[N].border, outline: t.color === N && !t.fillColor && !t.strokeColor ? `2px solid ${it.blue}` : void 0, outlineOffset: 1 } }, N)) }),
        /* @__PURE__ */ C(zi, { value: X, onChange: Y }),
        /* @__PURE__ */ U("label", { className: "canvas-color-hex", children: [
          /* @__PURE__ */ C("span", { children: "#" }),
          /* @__PURE__ */ C(
            "input",
            {
              "data-canvas-control": "color-hex",
              type: "text",
              inputMode: "text",
              "aria-label": "HEX 색상",
              value: S.replace(/^#/, ""),
              onChange: (N) => {
                const V = N.currentTarget.value.replace(/[^0-9a-f]/gi, "").slice(0, 6);
                M(`#${V}`.toUpperCase()), V.length === 6 && Y(`#${V}`);
              },
              onBlur: () => M(Ge(X).toUpperCase()),
              onPointerDown: (N) => N.stopPropagation(),
              className: "canvas-color-hex-input"
            }
          )
        ] })
      ] })
    ] }),
    !l && T !== "color" && !f && /* @__PURE__ */ U(Et, { children: [
      T === "text" && /* @__PURE__ */ C(Nc, { s: t, isDarkMode: a, editing: s, installedFontFamilies: p, patchSelected: h, applyFormat: v, applyList: m, applyCustomFontFamily: w }),
      (T === "arrange" && t.type === "card" || T === "arrow" && t.type === "arrow") && /* @__PURE__ */ U("div", { className: `flex flex-wrap items-center gap-2 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
        t.type === "card" && /* @__PURE__ */ U(Et, { children: [
          /* @__PURE__ */ C("div", { className: `w-px h-6 ${a ? "bg-slate-700" : "bg-slate-200"}` }),
          /* @__PURE__ */ C("input", { type: "text", title: "카드 Type", "aria-label": "카드 Type", value: t.category ?? "", placeholder: "TYPE", onPointerDown: (N) => N.stopPropagation(), onChange: (N) => h({ category: N.target.value.toUpperCase() }), className: `h-7 w-24 rounded text-[11px] px-1.5 border uppercase ${a ? "bg-slate-950 border-slate-700 text-slate-200" : "bg-white border-slate-200 text-slate-700"}` })
        ] }),
        t.type === "arrow" && /* @__PURE__ */ U("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ U("div", { className: "flex items-center gap-1", children: [
            nt("경로"),
            et("직선", (t.routing ?? "straight") === "straight", () => h({ routing: "straight", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직선"),
            et("직각", t.routing === "orthogonal", () => h({ routing: "orthogonal", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직각: 자동으로 장애물 회피"),
            et("곡선", (t.routing ?? "") === "curved", () => h({ routing: "curved", bend: t.bend || 60, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "곡선"),
            K && et("자동", !1, () => h({ routing: "orthogonal", orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직각 경로를 자동으로 다시 계산")
          ] }),
          /* @__PURE__ */ U("div", { className: "flex items-center gap-1", children: [
            nt("선"),
            et("—", (t.strokeStyle ?? "solid") === "solid", () => h({ strokeStyle: "solid" }), "실선"),
            et("- -", t.strokeStyle === "dashed", () => h({ strokeStyle: "dashed" }), "파선"),
            et("···", t.strokeStyle === "dotted", () => h({ strokeStyle: "dotted" }), "점선")
          ] }),
          /* @__PURE__ */ U("div", { className: "flex items-center gap-1", children: [
            nt("시작"),
            et(_ === "none" ? "○" : _ === "dot" ? "●" : "◀", _ !== "none", () => h({ arrowStart: _ === "none" ? "arrow" : _ === "arrow" ? "dot" : "none" }), "시작점 표식", `시작점 표식: ${_ === "none" ? "없음" : _ === "dot" ? "점" : "화살표"}`)
          ] }),
          /* @__PURE__ */ U("div", { className: "flex items-center gap-1", children: [
            nt("끝"),
            et(Z === "none" ? "○" : Z === "dot" ? "●" : "▶", Z !== "none", () => h({ arrowEnd: Z === "arrow" ? "dot" : Z === "dot" ? "none" : "arrow" }), "끝점 표식", `끝점 표식: ${Z === "none" ? "없음" : Z === "dot" ? "점" : "화살표"}`)
          ] })
        ] })
      ] }),
      T === "diagram" && /* @__PURE__ */ C("div", { className: `pt-1.5 border-t text-[11px] opacity-70 ${a ? "border-slate-700" : "border-slate-100"}`, children: "Mermaid 소스는 오른쪽 Diagram 편집기에서 수정할 수 있습니다." })
    ] }),
    (l || T === "arrange") && /* @__PURE__ */ U("div", { className: "flex flex-wrap items-center gap-1 pointer-events-auto", children: [
      tt(Va, "맨 앞으로", () => n.reorderSelected("front"), !0),
      tt(ei, "앞으로", () => n.reorderSelected("forward"), !0),
      tt(ni, "뒤로", () => n.reorderSelected("backward"), !0),
      tt(qa, "맨 뒤로", () => n.reorderSelected("back"), !0)
    ] }),
    F && (l || T === "color" || T === "arrow") && /* @__PURE__ */ U("div", { className: `flex flex-wrap items-center gap-1 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
      nt("굵기"),
      Pc.map((N) => /* @__PURE__ */ C(dt.Fragment, { children: et(String(N), st === N, () => h({ strokeWidth: N }), `굵기 ${N}`) }, N))
    ] }),
    /* @__PURE__ */ U("div", { className: `canvas-selection-actions flex flex-wrap items-center gap-1 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
      nt("선택", "canvas-selection-label"),
      /* @__PURE__ */ U("div", { className: "canvas-selection-action-buttons flex flex-wrap items-center gap-1 pointer-events-auto", children: [
        tt(Jo, "그룹 (Ctrl+G)", n.group, l),
        tt(Ua, "그룹 해제 (Ctrl+Shift+G)", n.ungroup, g),
        tt(Ga, "복사 (Ctrl+C)", n.copySelected, !0),
        tt(Za, "붙여넣기 (Ctrl+V)", () => {
          n.pasteClipboard();
        }, !0),
        tt(mr, "복제", n.duplicateSelected, !0),
        tt(Qo, "잠금/잠금 해제 (⇧⌘L)", n.toggleLocked, !0),
        tt(Ja, "왼쪽으로 15도 회전", () => n.rotateSelected(-So), !0),
        tt(ri, "오른쪽으로 15도 회전", () => n.rotateSelected(So), !0),
        tt(Qa, "회전 초기화", () => n.rotateSelected(0), !0),
        tt(ti, "삭제 (Delete)", n.deleteSelected, !0, !0)
      ] })
    ] })
  ] });
}
const Lc = [2, 4, 6, 8], Dc = ["small", "medium", "large"], Co = { small: "작게", medium: "보통", large: "크게" }, xn = 28, Wt = 36, Fc = [
  { tool: "draw", label: "펜", Icon: es },
  { tool: "highlighter", label: "형광펜", Icon: ns },
  { tool: "eraser", label: "지우개", Icon: rs },
  { tool: "lasso", label: "올가미 선택", Icon: os }
], Pi = "chois_canvas_strip_layout", Xo = { orientation: "horizontal", position: null };
function Oc() {
  try {
    const t = typeof window > "u" ? null : window.localStorage.getItem(Pi);
    if (!t) return Xo;
    const e = JSON.parse(t), n = e.orientation === "vertical" ? "vertical" : "horizontal", r = e.position && Number.isFinite(e.position.x) && Number.isFinite(e.position.y) ? { x: e.position.x, y: e.position.y } : null;
    return { orientation: n, position: r };
  } catch {
    return Xo;
  }
}
function Yo(t) {
  try {
    typeof window < "u" && window.localStorage.setItem(Pi, JSON.stringify(t));
  } catch {
  }
}
function cr(t, e, n) {
  return {
    x: Math.round(Math.min(Math.max(8, t.x), Math.max(8, n.width - e.width - 8))),
    y: Math.round(Math.min(Math.max(8, t.y), Math.max(8, n.height - e.height - 8)))
  };
}
function Wc(t) {
  return t === "draw" || t === "highlighter" || t === "eraser" || t === "lasso";
}
function wr(t, e) {
  return { boxShadow: `0 0 0 2px ${e ? "#0f172a" : "#ffffff"}, 0 0 0 4px ${t}` };
}
function _c({
  tool: t,
  activeColor: e,
  customColor: n,
  onSelectCustomColor: r,
  drawStrokeWidth: o,
  drawInkStyle: i,
  objectSnapEnabled: a,
  onSelectInkStyle: s,
  onSelectObjectSnap: x,
  isDarkMode: p,
  onSelectColor: u,
  onSelectStrokeWidth: y,
  onSelectTool: h,
  eraserSettings: v,
  onSelectEraserSettings: m,
  holdToShape: w,
  onSelectHoldToShape: d
}) {
  const [c, l] = ht(null), [g, f] = ht(Oc), b = ut(null), k = ut(null), $ = Wc(t), S = g.orientation === "vertical", M = (E) => {
    f(E), Yo(E);
  }, X = () => {
    const E = b.current, N = (E == null ? void 0 : E.offsetParent) ?? (E == null ? void 0 : E.parentElement);
    return !E || !N ? null : { wrapper: E.getBoundingClientRect(), container: N.getBoundingClientRect() };
  };
  re(() => {
    if (!$ || !g.position) return;
    const E = X();
    if (!E || E.container.width === 0) return;
    const N = cr(g.position, E.wrapper, E.container);
    (N.x !== g.position.x || N.y !== g.position.y) && M({ ...g, position: N });
  });
  const z = (E) => {
    const N = X();
    if (N) {
      E.preventDefault(), k.current = {
        pointerId: E.pointerId,
        startX: E.clientX,
        startY: E.clientY,
        originX: N.wrapper.left - N.container.left,
        originY: N.wrapper.top - N.container.top
      };
      try {
        E.currentTarget.setPointerCapture(E.pointerId);
      } catch {
      }
    }
  }, Y = (E) => {
    const N = k.current;
    if (!N || N.pointerId !== E.pointerId) return;
    const V = X();
    if (!V) return;
    const P = cr(
      { x: N.originX + E.clientX - N.startX, y: N.originY + E.clientY - N.startY },
      V.wrapper,
      V.container
    );
    f((W) => ({ ...W, position: P }));
  }, O = (E) => {
    !k.current || k.current.pointerId !== E.pointerId || (k.current = null, f((N) => (Yo(N), N)));
  }, D = (E) => {
    const N = E.shiftKey ? 64 : 16, V = { ArrowLeft: [-N, 0], ArrowRight: [N, 0], ArrowUp: [0, -N], ArrowDown: [0, N] }[E.key];
    if (E.key === "Home") {
      E.preventDefault(), M({ ...g, position: null });
      return;
    }
    if (!V) return;
    const P = X();
    if (!P) return;
    E.preventDefault();
    const W = g.position ?? { x: P.wrapper.left - P.container.left, y: P.wrapper.top - P.container.top };
    M({ ...g, position: cr({ x: W.x + V[0], y: W.y + V[1] }, P.wrapper, P.container) });
  };
  if (!$) return null;
  const I = g.position ? g.position.x > (typeof window > "u" ? 0 : window.innerWidth / 2) : !0, F = t === "draw" || t === "highlighter", H = t === "eraser", st = n ?? kt[e].border, lt = t === "highlighter", q = F ? c : null, T = (E) => l((N) => N === E ? null : E), B = p ? "bg-slate-900/90 border-slate-700 text-slate-200 shadow-slate-950/40" : "bg-white/90 border-slate-200 text-slate-700 shadow-slate-300/40", K = p ? "hover:bg-slate-800 text-slate-300" : "hover:bg-slate-100 text-slate-700", _ = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500", Z = /* @__PURE__ */ C(
    "span",
    {
      "aria-hidden": "true",
      style: { width: S ? 24 : 1, height: S ? 1 : 24, flex: "none", alignSelf: "center", background: p ? "#334155" : "#e2e8f0" }
    }
  ), et = (E, N, V = 0) => S ? { display: "grid", gridTemplateColumns: `repeat(${N}, auto)`, gap: E, padding: V, justifyContent: "center", flex: "none" } : { display: "flex", alignItems: "center", gap: E, padding: V, flex: "none" }, nt = { background: "#2563eb", color: "#ffffff" }, tt = (E, N, V, P) => /* @__PURE__ */ C(
    "button",
    {
      type: "button",
      "aria-label": E,
      "aria-pressed": N,
      title: P,
      onClick: V,
      className: `rounded-lg px-2 py-1 text-xs font-semibold ${_} ${K}`,
      style: { minHeight: Wt, whiteSpace: "nowrap", flex: "none", ...N ? nt : {} },
      children: E
    },
    E
  ), ft = lt ? "형광펜 설정" : H ? "지우개 설정" : t === "lasso" ? "올가미 선택" : "펜 설정";
  return /* @__PURE__ */ U(
    "div",
    {
      ref: b,
      "data-canvas-pen-palette": "true",
      "data-canvas-pen-current-color": st,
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
            className: `border shadow-xl backdrop-blur-md ${B}`,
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
              /* @__PURE__ */ C("div", { style: et(0, 2), children: /* @__PURE__ */ C(
                "button",
                {
                  type: "button",
                  "aria-label": "필기 막대 이동",
                  title: "끌어서 옮기기 · 두 번 누르면 원래 자리 · 방향키로도 이동",
                  "data-canvas-strip-grip": "true",
                  onPointerDown: z,
                  onPointerMove: Y,
                  onPointerUp: O,
                  onPointerCancel: O,
                  onDoubleClick: () => M({ ...g, position: null }),
                  onKeyDown: D,
                  className: `rounded-lg flex items-center justify-center ${_} ${K}`,
                  style: { width: S ? Wt : 22, height: S ? 22 : Wt, flex: "none", cursor: "grab", touchAction: "none" },
                  children: /* @__PURE__ */ C(ts, { className: "w-4 h-4", "aria-hidden": "true", style: S ? { transform: "rotate(90deg)" } : void 0 })
                }
              ) }),
              h && /* @__PURE__ */ U(Et, { children: [
                /* @__PURE__ */ C("div", { role: "radiogroup", "aria-label": "필기 도구", style: et(2, 2), children: Fc.map(({ tool: E, label: N, Icon: V }) => {
                  const P = t === E;
                  return /* @__PURE__ */ C(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": P,
                      "aria-label": N,
                      title: N,
                      "data-canvas-strip-tool": E,
                      onClick: () => h(E),
                      className: `rounded-lg flex items-center justify-center ${_} ${K}`,
                      style: { width: Wt, height: Wt, flex: "none", ...P ? nt : {} },
                      children: /* @__PURE__ */ C(V, { className: "w-4 h-4", "aria-hidden": "true" })
                    },
                    E
                  );
                }) }),
                Z
              ] }),
              F && /* @__PURE__ */ U(Et, { children: [
                /* @__PURE__ */ U("div", { role: "radiogroup", "aria-label": "펜 색상 선택", style: et(6, 3, 4), children: [
                  zn.map((E) => {
                    const N = kt[E], V = !n && e === E;
                    return /* @__PURE__ */ C(
                      "button",
                      {
                        type: "button",
                        role: "radio",
                        "aria-checked": V,
                        title: `${N.label} 선택`,
                        "aria-label": N.label,
                        onClick: () => u(E),
                        "data-canvas-pen-color": E,
                        "data-selected": V ? "true" : void 0,
                        className: `rounded-full ${_}`,
                        style: {
                          width: xn,
                          height: xn,
                          flex: "none",
                          backgroundColor: N.border,
                          border: `1px solid ${N.border}`,
                          ...V ? wr(N.border, p) : {}
                        }
                      },
                      E
                    );
                  }),
                  r && /* @__PURE__ */ C(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": !!n,
                      "aria-expanded": q === "wheel",
                      title: "직접 색상 고르기",
                      "aria-label": "직접 색상",
                      "data-canvas-pen-custom-color": "true",
                      "data-selected": n ? "true" : void 0,
                      onClick: () => T("wheel"),
                      className: `relative rounded-full ${_}`,
                      style: {
                        width: xn,
                        height: xn,
                        flex: "none",
                        background: "conic-gradient(#ef4444, #f59e0b, #eab308, #22c55e, #06b6d4, #3b82f6, #8b5cf6, #ec4899, #ef4444)",
                        ...n ? wr(n, p) : {}
                      },
                      children: n && /* @__PURE__ */ C("span", { className: "absolute rounded-full border-2 border-white", style: { inset: 5, background: n } })
                    }
                  )
                ] }),
                Z,
                /* @__PURE__ */ C("div", { role: "group", "aria-label": "두께", style: et(2, 2), children: Lc.map((E) => {
                  const N = o === E;
                  return /* @__PURE__ */ C(
                    "button",
                    {
                      type: "button",
                      title: `두께 ${E}px`,
                      "aria-label": `두께 ${E}px`,
                      "aria-pressed": N,
                      onClick: () => y(E),
                      className: `rounded-lg flex items-center justify-center transition-colors ${_} ${N ? "bg-blue-600 text-white" : K}`,
                      style: { width: Wt, height: Wt },
                      children: /* @__PURE__ */ C(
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
                Z,
                /* @__PURE__ */ C(
                  "button",
                  {
                    type: "button",
                    "aria-label": "펜 설정 더 보기",
                    "aria-expanded": q === "settings",
                    title: "보정 · 개체 정렬",
                    "data-canvas-pen-settings-toggle": "true",
                    onClick: () => T("settings"),
                    className: `rounded-lg flex items-center justify-center ${_} ${K}`,
                    style: { width: Wt, height: Wt, flex: "none", ...q === "settings" ? nt : {} },
                    children: /* @__PURE__ */ C(is, { className: "w-4 h-4", "aria-hidden": "true" })
                  }
                )
              ] }),
              H && v && m && /* @__PURE__ */ U(Et, { children: [
                /* @__PURE__ */ C("div", { role: "radiogroup", "aria-label": "지우개 크기", style: et(2, 1), children: Dc.map((E) => {
                  const N = v.size === E, V = Math.round(zr[E] * 0.8);
                  return /* @__PURE__ */ C(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": N,
                      "aria-label": `지우개 ${Co[E]}`,
                      title: `지우개 ${Co[E]}`,
                      onClick: () => m({ size: E }),
                      className: `rounded-lg flex items-center justify-center ${_} ${K}`,
                      style: { width: Wt, height: Wt, flex: "none", ...N ? nt : {} },
                      children: /* @__PURE__ */ C("span", { "aria-hidden": "true", style: { width: V, height: V, borderRadius: 999, border: "1.5px solid currentColor" } })
                    },
                    E
                  );
                }) }),
                Z,
                tt(
                  "손글씨만",
                  v.inkOnly,
                  () => m({ inkOnly: !v.inkOnly }),
                  "켜면 메모지·도형·이미지는 지우지 않고 손글씨만 지웁니다"
                ),
                tt(
                  "획 전체",
                  v.wholeStroke,
                  () => m({ wholeStroke: !v.wholeStroke }),
                  "켜면 닿은 획을 통째로 지웁니다. 끄면 닿은 부분만 지웁니다"
                )
              ] }),
              t === "lasso" && /* @__PURE__ */ C("span", { className: "text-xs font-semibold", style: { whiteSpace: "nowrap", padding: S ? "2px 0" : "0 6px", flex: "none" }, children: "감싸서 선택" }),
              Z,
              /* @__PURE__ */ C(
                "button",
                {
                  type: "button",
                  "aria-label": S ? "가로로 놓기" : "세로로 놓기",
                  title: S ? "필기 막대를 가로로" : "필기 막대를 세로로",
                  "data-canvas-strip-orientation-toggle": "true",
                  onClick: () => {
                    l(null), M({ ...g, orientation: S ? "horizontal" : "vertical" });
                  },
                  className: `rounded-lg flex items-center justify-center ${_} ${K}`,
                  style: { width: Wt, height: Wt, flex: "none" },
                  children: /* @__PURE__ */ C(ri, { className: "w-4 h-4", "aria-hidden": "true" })
                }
              )
            ]
          }
        ),
        q && /* @__PURE__ */ U(
          "div",
          {
            "data-canvas-pen-color-wheel": q === "wheel" ? "true" : void 0,
            "data-canvas-pen-settings": q === "settings" ? "true" : void 0,
            className: `border shadow-xl backdrop-blur-md ${B}`,
            style: {
              position: "absolute",
              // Below a horizontal strip; beside a vertical one, on the side with room.
              ...S ? I ? { top: 0, right: "calc(100% + 8px)" } : { top: 0, left: "calc(100% + 8px)" } : { top: "calc(100% + 8px)", left: "50%", transform: "translateX(-50%)" },
              padding: 10,
              borderRadius: 16,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8
            },
            children: [
              q === "wheel" && r && /* @__PURE__ */ C(zi, { value: st, onChange: r }),
              q === "settings" && /* @__PURE__ */ U(Et, { children: [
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
                    className: `rounded-lg px-2 py-1 text-xs font-semibold ${_} ${K}`,
                    style: { minHeight: Wt, whiteSpace: "nowrap" },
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
                    className: `rounded-lg px-2 py-1 text-xs font-semibold ${_} ${K}`,
                    style: { minHeight: Wt, whiteSpace: "nowrap" },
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
const Ac = {
  note: !0,
  card: !0,
  text: !0,
  rect: !0,
  ellipse: !0,
  triangle: !0,
  diamond: !0,
  hexagon: !0,
  star: !0
}, Hc = 80, Ei = 0.5;
function Tn(t) {
  return Ac[t] === !0;
}
function $n(t) {
  return {
    minX: Math.min(t.x, t.x + t.w),
    minY: Math.min(t.y, t.y + t.h),
    maxX: Math.max(t.x, t.x + t.w),
    maxY: Math.max(t.y, t.y + t.h)
  };
}
function Bc(t, e) {
  const n = new Map(t.map((o) => [o.id, o])), r = [];
  for (const o of t) {
    if (o.type !== "arrow" || o.fromId !== e || typeof o.toId != "string" || o.toId === e) continue;
    const i = n.get(o.toId);
    i && Tn(i.type) && !r.includes(i) && r.push(i);
  }
  return r;
}
function Kc(t, e) {
  const n = new Map(t.map((r) => [r.id, r]));
  for (const r of t) {
    if (r.type !== "arrow" || r.toId !== e || typeof r.fromId != "string" || r.fromId === e) continue;
    const o = n.get(r.fromId);
    if (o && Tn(o.type)) return o;
  }
  return null;
}
function Ti(t, e, n, r) {
  const o = t.filter((a) => a.type !== "arrow" && a.type !== "draw").map($n);
  let i = e.y;
  for (let a = 0; a <= o.length; a++) {
    const s = o.find((x) => e.x < x.maxX && e.x + n.w > x.minX && i < x.maxY + r && i + n.h > x.minY - r);
    if (!s) break;
    i = s.maxY + r;
  }
  return { x: e.x, y: i };
}
function Li(t, e, n) {
  const r = $n(e), o = n ?? { w: r.maxX - r.minX, h: r.maxY - r.minY }, i = o.h * Ei, a = r.maxX + Hc, s = Bc(t, e.id).map($n), x = s.length === 0 ? r.minY : Math.max(...s.map((p) => p.maxY)) + i;
  return Ti(t, { x: a, y: x }, o, i);
}
function jc(t, e) {
  const n = $n(e), r = { w: n.maxX - n.minX, h: n.maxY - n.minY }, o = Kc(t, e.id);
  if (o) return { placement: Li(t, o, r), parent: o };
  const i = r.h * Ei;
  return { placement: Ti(t, { x: n.minX, y: n.maxY + i }, r, i), parent: null };
}
function Pr(t, e, n) {
  return {
    ...t,
    id: n,
    x: e.x,
    y: e.y,
    w: Math.abs(t.w),
    h: Math.abs(t.h),
    locked: void 0,
    html: void 0,
    text: "",
    src: void 0,
    fileName: void 0,
    rotation: 0,
    groupId: void 0,
    parentId: void 0,
    points: void 0,
    fromId: void 0,
    toId: void 0,
    bend: void 0
  };
}
function Er(t, e, n) {
  return {
    id: n,
    type: "arrow",
    x: 0,
    y: 0,
    w: 0,
    h: 0,
    fromId: t,
    toId: e,
    routing: "orthogonal",
    arrowEnd: "arrow",
    text: ""
  };
}
function Rc(t, e, n) {
  const r = Pr(e, Li(t, e), n());
  return { additions: [r, Er(e.id, r.id, n())], nodeId: r.id };
}
function Uc(t, e, n) {
  const { placement: r, parent: o } = jc(t, e), i = Pr(e, r, n());
  return { additions: o ? [i, Er(o.id, i.id, n())] : [i], nodeId: i.id };
}
const zo = 12, be = 8;
function Gc(t, e, n) {
  const r = (t.minX + t.maxX) / 2, o = t.minY - zo - n.height, i = o >= be ? "above" : "below", a = i === "above" ? o : t.maxY + zo, s = Math.max(be, e.width - n.width - be), x = Math.max(be, e.height - n.height - be);
  return {
    placement: i,
    left: Math.min(Math.max(be, r - n.width / 2), s),
    top: Math.min(Math.max(be, a), x)
  };
}
const Vc = [2, 4, 6, 8], qc = {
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
function Zc(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function No(t) {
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
      return Zc(t);
  }
}
const Po = [
  { mode: "left", Icon: as, label: "왼쪽 맞춤" },
  { mode: "center", Icon: oi, label: "가운데 맞춤" },
  { mode: "right", Icon: ss, label: "오른쪽 맞춤" },
  { mode: "top", Icon: cs, label: "위쪽 맞춤" },
  { mode: "middle", Icon: ls, label: "중간 맞춤" },
  { mode: "bottom", Icon: us, label: "아래쪽 맞춤" }
], Jc = [
  { mode: "horizontal", Icon: ds, label: "가로 간격 같게" },
  { mode: "vertical", Icon: hs, label: "세로 간격 같게" }
];
function Qc({
  selection: t,
  selectionActions: e,
  camera: n,
  canvasSize: r,
  isDarkMode: o,
  setActiveColor: i,
  patchSelected: a,
  onOpenInspector: s,
  onConvertInk: x,
  convertingInk: p,
  onSaveImage: u,
  savingImage: y,
  onCopyImage: h,
  addMindMapChild: v,
  addMindMapSibling: m
}) {
  const w = ut(null), [d, c] = ht({ width: 320, height: 44 });
  re(() => {
    const L = w.current;
    if (!L) return;
    const at = () => {
      const bt = L.getBoundingClientRect(), St = Math.max(1, Math.ceil(bt.width)), R = Math.max(1, Math.ceil(bt.height));
      c((wt) => wt.width === St && wt.height === R ? wt : { width: St, height: R });
    };
    if (at(), typeof ResizeObserver > "u") return;
    const Q = new ResizeObserver(at);
    return Q.observe(L), () => Q.disconnect();
  }, [t]);
  const l = t.every((L) => !!L.locked), g = t.every((L) => L.type === "draw"), f = t.length === 1 ? t[0] : null, b = t.length > 1, k = t.filter((L) => !L.locked), $ = k.length >= 2, S = new Set(k.map((L) => L.groupId ?? L.id)).size >= 3, M = f !== null && qc[f.type] === !0, X = f !== null && !f.locked && Tn(f.type), z = t.every(No), Y = t.reduce(
    (L, at) => {
      const Q = Mt(at);
      return {
        minX: Math.min(L.minX, Q.minX),
        minY: Math.min(L.minY, Q.minY),
        maxX: Math.max(L.maxX, Q.maxX),
        maxY: Math.max(L.maxY, Q.maxY)
      };
    },
    Mt(t[0])
  ), O = {
    minX: (Y.minX - n.x) * n.z,
    minY: (Y.minY - n.y) * n.z,
    maxX: (Y.maxX - n.x) * n.z,
    maxY: (Y.maxY - n.y) * n.z
  }, D = Gc(O, r, d), [I, F] = ht(!1), [H, st] = ht(!1);
  re(() => {
    F(!1), st(!1);
  }, [t]);
  const lt = o ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100", q = (L, at, Q, bt = {}) => /* @__PURE__ */ C(
    "button",
    {
      type: "button",
      title: L,
      "aria-label": L,
      disabled: bt.disabled,
      onClick: at,
      className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${bt.active ? "bg-blue-600 text-white" : lt}`,
      children: /* @__PURE__ */ C(Q, { className: "w-4 h-4" })
    },
    L
  ), T = (L, at, Q, bt = !1, St = !1) => /* @__PURE__ */ C(
    "button",
    {
      type: "button",
      title: at,
      "aria-label": at,
      disabled: St,
      onClick: Q,
      className: `h-10 min-w-10 px-2 rounded-lg text-[11px] font-bold transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${bt ? "bg-blue-600 text-white" : lt}`,
      children: L
    },
    `${at}-${L}`
  ), B = (L) => {
    i(L), a(g ? { color: L, strokeColor: void 0 } : { color: L, fillColor: void 0 }), F(!1);
  }, K = new Set(t.map((L) => (g ? L.strokeColor : L.fillColor) ? null : L.color ?? null)), _ = K.size === 1 ? [...K][0] : null, Z = g ? tn(t[0]) : De(t[0]), et = f ? Kt(f) : 14, nt = (f == null ? void 0 : f.type) === "arrow" ? f : null, tt = nt ? nt.arrowStart ?? "none" : "none", ft = nt ? nt.arrowEnd ?? "arrow" : "arrow", E = (nt == null ? void 0 : nt.routing) ?? "straight", N = new Set(t.filter(No).map((L) => L.strokeWidth)), V = N.size === 1 ? [...N][0] : void 0, P = /* @__PURE__ */ U("div", { className: "relative", children: [
    /* @__PURE__ */ C(
      "button",
      {
        type: "button",
        title: "색상",
        "aria-label": "색상",
        disabled: l,
        onClick: () => F((L) => !L),
        className: `w-10 h-10 rounded-lg flex items-center justify-center disabled:opacity-30 ${lt}`,
        children: /* @__PURE__ */ C(
          "span",
          {
            "aria-hidden": "true",
            className: "block w-5 h-5 rounded-full border",
            style: {
              background: Z,
              borderColor: o ? it.slate600 : it.slate300
            }
          }
        )
      }
    ),
    I && !l && /* @__PURE__ */ C(
      "div",
      {
        "data-canvas-color-popover": !0,
        className: `absolute left-0 z-50 p-2 rounded-xl border shadow-xl ${o ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`,
        style: { top: D.placement === "above" ? "100%" : void 0, bottom: D.placement === "below" ? "100%" : void 0 },
        children: /* @__PURE__ */ C("div", { className: "canvas-color-presets", "aria-label": "기본 색상", style: { width: 180 }, children: zn.map((L) => {
          const at = _ === L;
          return /* @__PURE__ */ C(
            "button",
            {
              type: "button",
              title: kt[L].label,
              "aria-label": `색 ${kt[L].label}`,
              "aria-pressed": at,
              onClick: () => B(L),
              className: "canvas-color-preset",
              style: {
                background: kt[L].bg,
                borderColor: kt[L].border,
                ...at ? wr(kt[L].border, o) : {}
              }
            },
            L
          );
        }) })
      }
    )
  ] }), W = $ && /* @__PURE__ */ U("div", { className: "relative", children: [
    /* @__PURE__ */ C(
      "button",
      {
        type: "button",
        title: "정렬",
        "aria-label": "정렬",
        onClick: () => st((L) => !L),
        className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${lt}`,
        children: /* @__PURE__ */ C(oi, { className: "w-4 h-4" })
      }
    ),
    H && /* @__PURE__ */ C(
      "div",
      {
        "data-canvas-align-popover": !0,
        className: `absolute left-0 z-50 p-2 rounded-xl border shadow-xl ${o ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`,
        style: { top: D.placement === "above" ? "100%" : void 0, bottom: D.placement === "below" ? "100%" : void 0 },
        children: /* @__PURE__ */ U("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: [
          /* @__PURE__ */ C("div", { style: { display: "flex", gap: 4 }, children: Po.slice(0, 3).map(({ mode: L, Icon: at, label: Q }) => /* @__PURE__ */ C(
            "button",
            {
              type: "button",
              title: Q,
              "aria-label": Q,
              onClick: () => {
                e.alignSelected(L), st(!1);
              },
              className: `w-8 h-8 rounded-md flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${lt}`,
              children: /* @__PURE__ */ C(at, { className: "w-4 h-4" })
            },
            L
          )) }),
          /* @__PURE__ */ C("div", { style: { display: "flex", gap: 4 }, children: Po.slice(3).map(({ mode: L, Icon: at, label: Q }) => /* @__PURE__ */ C(
            "button",
            {
              type: "button",
              title: Q,
              "aria-label": Q,
              onClick: () => {
                e.alignSelected(L), st(!1);
              },
              className: `w-8 h-8 rounded-md flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${lt}`,
              children: /* @__PURE__ */ C(at, { className: "w-4 h-4" })
            },
            L
          )) }),
          /* @__PURE__ */ C("div", { style: { display: "flex", gap: 4 }, children: Jc.map(({ mode: L, Icon: at, label: Q }) => /* @__PURE__ */ C(
            "button",
            {
              type: "button",
              title: Q,
              "aria-label": Q,
              disabled: !S,
              onClick: () => {
                e.distributeSelected(L), st(!1);
              },
              className: `w-8 h-8 rounded-md flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${lt}`,
              children: /* @__PURE__ */ C(at, { className: "w-4 h-4" })
            },
            L
          )) })
        ] })
      }
    )
  ] }), J = z && /* @__PURE__ */ C(Et, { children: Vc.map((L) => T(
    String(L),
    `굵기 ${L}`,
    () => a({ strokeWidth: L }),
    V === L,
    l
  )) });
  return /* @__PURE__ */ C(
    "div",
    {
      ref: w,
      "data-canvas-floating-bar": !0,
      role: "toolbar",
      "aria-label": "선택 개체 도구",
      className: `absolute z-40 pointer-events-auto flex items-center gap-1 px-1 rounded-xl border shadow-xl backdrop-blur-sm ${o ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-200 text-slate-700"}`,
      style: { left: D.left, top: D.top },
      onPointerDown: (L) => {
        L.stopPropagation();
        const at = L.target instanceof Element ? L.target : null;
        at != null && at.closest("input, select, textarea") || L.preventDefault();
      },
      onClick: (L) => L.stopPropagation(),
      children: l ? /* @__PURE__ */ U(Et, { children: [
        q("잠금 해제", e.toggleLocked, Qr),
        P,
        q("복제", () => {
        }, mr, { disabled: !0 }),
        q("자세한 설정", () => {
        }, to, { disabled: !0 })
      ] }) : /* @__PURE__ */ U(Et, { children: [
        P,
        W,
        M && /* @__PURE__ */ U(Et, { children: [
          T("−", "글씨 작게", () => a({ fontSize: Math.max(8, et - 2) })),
          /* @__PURE__ */ C("span", { className: "w-8 text-center text-xs font-semibold tabular-nums", children: et }),
          T("＋", "글씨 크게", () => a({ fontSize: Math.min(96, et + 2) })),
          [
            ["left", Vo, "왼쪽 정렬"],
            ["center", qo, "가운데 정렬"],
            ["right", Zo, "오른쪽 정렬"]
          ].map(([L, at, Q]) => /* @__PURE__ */ C(
            "button",
            {
              type: "button",
              title: Q,
              "aria-label": Q,
              onClick: () => a({ textAlign: L }),
              className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${Bt(f) === L ? "bg-blue-600 text-white" : lt}`,
              children: /* @__PURE__ */ C(at, { className: "w-4 h-4" })
            },
            L
          ))
        ] }),
        X && /* @__PURE__ */ U(Et, { children: [
          q("하위 가지 추가 (Alt+→)", v, fs),
          q("같은 단계 추가 (Alt+↓)", m, ms)
        ] }),
        nt && /* @__PURE__ */ U(Et, { children: [
          T("직선", "직선", () => a({ routing: "straight", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), E === "straight"),
          T("곡선", "곡선", () => a({ routing: "curved", bend: nt.bend || 60, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), E === "curved"),
          T("꺾임", "꺾임", () => a({ routing: "orthogonal", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), E === "orthogonal"),
          T(
            tt === "none" ? "○" : tt === "dot" ? "●" : "◀",
            "시작점 표식",
            () => a({ arrowStart: tt === "none" ? "arrow" : tt === "arrow" ? "dot" : "none" }),
            tt !== "none"
          ),
          T(
            ft === "none" ? "○" : ft === "dot" ? "●" : "▶",
            "끝점 표식",
            () => a({ arrowEnd: ft === "arrow" ? "dot" : ft === "dot" ? "none" : "arrow" }),
            ft !== "none"
          )
        ] }),
        J,
        x && t.length > 0 && t.every((L) => L.type === "draw") && q(p ? "글자로 변환 중…" : "글자로 변환", x, xs, { disabled: p }),
        q(l ? "잠금 해제" : "잠금", e.toggleLocked, l ? Qr : Qo),
        q("복제", e.duplicateSelected, mr),
        u && q(y ? "이미지 만드는 중…" : "이미지로 저장", u, ps, { disabled: y }),
        h && q("이미지로 복사", h, gs),
        q("앞으로", () => e.reorderSelected("forward"), ei),
        q("뒤로", () => e.reorderSelected("backward"), ni),
        b && q("그룹", e.group, Jo),
        /* @__PURE__ */ C(
          "button",
          {
            type: "button",
            title: "삭제",
            "aria-label": "삭제",
            "data-canvas-floating-delete": "true",
            onClick: e.deleteSelected,
            className: "w-10 h-10 rounded-lg flex items-center justify-center transition-colors text-rose-500 hover:bg-rose-500/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600",
            children: /* @__PURE__ */ C(ti, { className: "w-4 h-4" })
          }
        ),
        q("자세한 설정", s, to)
      ] })
    }
  );
}
function tl({ isDarkMode: t, onExit: e }) {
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
        /* @__PURE__ */ C(vs, { "aria-hidden": "true", className: "h-4 w-4" }),
        /* @__PURE__ */ C("span", { children: "펜 모드 종료" })
      ]
    }
  );
}
function lr(t) {
  const e = t.closest("[data-canvas-board-id]");
  return (e == null ? void 0 : e.getAttribute("data-canvas-pen-mode")) === "true" || ["draw", "highlighter", "eraser"].includes((e == null ? void 0 : e.getAttribute("data-canvas-active-tool")) ?? "");
}
function el({ category: t, onCommit: e }) {
  const [n, r] = ht(!1), o = ut(null);
  return Yt(() => {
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
        i.pointerType === "pen" || lr(i.currentTarget) || i.stopPropagation();
      },
      onDoubleClick: (i) => i.stopPropagation(),
      onClick: (i) => {
        n || lr(i.currentTarget) || r(!0);
      },
      onBlur: (i) => {
        if (!n) return;
        const a = (i.currentTarget.textContent || "").replace(/^\[\s*|\s*\]$/g, "").trim();
        e(a.toUpperCase() || "ENTITY"), r(!1);
      },
      onKeyDown: (i) => {
        !n && (i.key === "Enter" || i.key === " ") ? (i.preventDefault(), i.stopPropagation(), lr(i.currentTarget) || r(!0)) : n && i.key === "Enter" && (i.preventDefault(), i.stopPropagation(), i.currentTarget.blur());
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
function nl({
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
  const p = "canvas-rich-text w-full h-full outline-none whitespace-pre-wrap break-words overflow-hidden", u = (h, v) => /* @__PURE__ */ C(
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
      className: `${p} ${h}`,
      style: v
    },
    "canvas-editor"
  );
  return { renderEditor: u, renderShapeBody: (h) => {
    const v = kt[h.color ?? "blue"], m = e === h.id, w = Nn(h);
    if (h.type === "frame") {
      const k = h.strokeWidth ?? 2;
      return /* @__PURE__ */ C(
        "div",
        {
          "data-canvas-stroke-width": k,
          className: "w-full h-full rounded",
          style: { border: `${k / t.z}px solid ${n ? it.slate600 : it.slate400}` },
          children: /* @__PURE__ */ C(
            "div",
            {
              "data-canvas-frame-label": h.id,
              className: "absolute font-semibold",
              style: {
                top: -22 / t.z,
                left: 0,
                fontSize: 13 / t.z,
                color: n ? it.slate400 : it.muted
              },
              children: m ? u("", { fontSize: 13 / t.z }) : Oe(h) || "프레임"
            }
          )
        }
      );
    }
    if (h.type === "note") {
      const k = Yi(h);
      return /* @__PURE__ */ C(
        "div",
        {
          className: "w-full h-full flex items-center p-3",
          style: {
            background: De(h),
            color: v.text,
            borderRadius: 2,
            boxShadow: `0 ${3 / t.z}px ${10 / t.z}px rgba(15,23,42,0.18)`
          },
          children: m ? u("font-medium", { color: ge(h), fontSize: k, fontFamily: _t(h), textAlign: Bt(h) }) : w ? /* @__PURE__ */ C("div", { "data-canvas-text-view": !0, className: "canvas-rich-text w-full font-medium whitespace-pre-wrap break-words overflow-hidden", style: { maxHeight: "100%", color: ge(h), fontSize: k, fontFamily: _t(h), textAlign: Bt(h) }, dangerouslySetInnerHTML: { __html: w } }, "canvas-view") : /* @__PURE__ */ C("div", { "data-canvas-text-view": !0, className: "canvas-rich-text w-full font-medium whitespace-pre-wrap break-words overflow-hidden", style: { color: ge(h), fontSize: k, fontFamily: _t(h), textAlign: Bt(h) }, children: /* @__PURE__ */ C("span", { className: "opacity-40", children: "메모 입력..." }) }, "canvas-view")
        }
      );
    }
    if (h.type === "card") {
      const k = h.cardStyle === "glass";
      return Nr(h) && x && !m ? /* @__PURE__ */ C("div", { className: "w-full h-full overflow-hidden rounded-2xl", "data-canvas-diagram": !0, children: x(h) }) : /* @__PURE__ */ U(
        "div",
        {
          className: "w-full h-full flex flex-col p-4 rounded-2xl text-white overflow-hidden",
          style: {
            background: k ? it.glassFill : h.fillColor ?? it.slateCard,
            backdropFilter: k ? "blur(12px)" : void 0,
            WebkitBackdropFilter: k ? "blur(12px)" : void 0,
            border: `1px solid ${k ? it.glassBorder : it.darkBorder}`,
            boxShadow: k ? it.glassShadow : it.cardShadow
          },
          children: [
            /* @__PURE__ */ C(
              el,
              {
                category: h.category,
                onCommit: ($) => {
                  a((S) => S.map((M) => M.id === h.id ? { ...M, category: $ } : M)), s();
                }
              }
            ),
            m ? u("flex-1 font-medium", { color: h.textColor ?? it.white, fontSize: Kt(h), fontFamily: _t(h), textAlign: Bt(h) }) : /* @__PURE__ */ C("div", { "data-canvas-text-view": !0, className: "canvas-rich-text flex-1 font-medium break-words overflow-hidden", style: { color: h.textColor ?? it.white, fontSize: Kt(h), fontFamily: _t(h), textAlign: Bt(h) }, dangerouslySetInnerHTML: { __html: w } }, "canvas-view"),
            /* @__PURE__ */ U("div", { className: "text-[11px] text-slate-300 border-t border-white/10 pt-2 mt-1", children: [
              "• Type: ",
              h.category || "Entity"
            ] })
          ]
        }
      );
    }
    if (h.type === "text") {
      const k = n ? "text-slate-100" : "text-slate-900", $ = {
        className: `canvas-rich-text w-full h-full font-medium whitespace-pre-wrap break-words ${k}`,
        style: { color: h.textColor, fontSize: Kt(h), fontFamily: _t(h), textAlign: Bt(h) }
      };
      return m ? u(`font-medium ${k}`, $.style) : w ? /* @__PURE__ */ C(
        "div",
        {
          "data-canvas-text-view": !0,
          ...$,
          dangerouslySetInnerHTML: { __html: w }
        },
        "canvas-view"
      ) : /* @__PURE__ */ C("div", { "data-canvas-text-view": !0, ...$, children: /* @__PURE__ */ C("span", { className: "opacity-40", children: "텍스트 입력..." }) }, "canvas-view");
    }
    if (h.type === "image") {
      const k = yr(h.src);
      return k ? /* @__PURE__ */ C(
        "img",
        {
          src: k,
          alt: h.fileName || "캔버스 이미지",
          className: "w-full h-full object-contain pointer-events-none rounded-lg",
          draggable: !1
        }
      ) : null;
    }
    const d = De(h), c = xi(h), l = ge(h);
    if (h.type === "triangle" || h.type === "diamond" || h.type === "hexagon" || h.type === "star") {
      const k = h.strokeWidth ?? 2;
      return /* @__PURE__ */ U("div", { className: "relative w-full h-full", children: [
        /* @__PURE__ */ C("svg", { className: "absolute inset-0 w-full h-full pointer-events-none", viewBox: `0 0 ${h.w} ${h.h}`, preserveAspectRatio: "none", children: /* @__PURE__ */ C("polygon", { "data-canvas-stroke-width": k, points: pi(h.type, h.w, h.h), fill: d, stroke: c, strokeWidth: k / t.z, strokeLinejoin: "round" }) }),
        /* @__PURE__ */ C("div", { className: "absolute inset-0 flex items-center justify-center p-3", style: { color: l }, children: m ? u("font-medium", { color: l, fontSize: Kt(h), fontFamily: _t(h), textAlign: Bt(h) }) : /* @__PURE__ */ C("div", { "data-canvas-text-view": !0, className: "canvas-rich-text font-medium whitespace-pre-wrap break-words overflow-hidden", style: { fontSize: Kt(h), fontFamily: _t(h), textAlign: Bt(h) }, dangerouslySetInnerHTML: { __html: w } }, "canvas-view") })
      ] });
    }
    const f = yr(h.src), b = h.type === "rect" || h.type === "ellipse" ? h.strokeWidth ?? 2 : 2;
    return /* @__PURE__ */ C(
      "div",
      {
        "data-canvas-stroke-width": b,
        className: `w-full h-full flex items-center justify-center p-3 ${h.type === "ellipse" ? "rounded-full" : "rounded-xl"}`,
        style: { background: d, border: `${b / t.z}px solid ${c}`, color: l },
        children: m ? u("font-medium", { color: l, fontSize: Kt(h), fontFamily: _t(h), textAlign: Bt(h) }) : /* @__PURE__ */ U("div", { "data-canvas-text-view": !0, className: "canvas-rich-text font-medium whitespace-pre-wrap break-words overflow-hidden", style: { fontSize: Kt(h), fontFamily: _t(h), textAlign: Bt(h) }, children: [
          /* @__PURE__ */ C("div", { dangerouslySetInnerHTML: { __html: w } }),
          f && /* @__PURE__ */ C(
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
function rl({
  containerRef: t,
  shapesRef: e,
  shapes: n,
  camera: r,
  selected: o,
  editingId: i,
  boardIdentity: a
}) {
  const [s, x] = ht({ width: 0, height: 0 });
  Yt(() => {
    const m = t.current;
    if (!m) return;
    let w = -1, d = -1;
    const c = (g = m.clientWidth, f = m.clientHeight) => {
      g === w && f === d || (w = g, d = f, x({ width: g, height: f }));
    };
    if (c(), typeof ResizeObserver < "u") {
      const g = new ResizeObserver((f) => {
        var k;
        const b = (k = f[0]) == null ? void 0 : k.contentRect;
        c((b == null ? void 0 : b.width) ?? m.clientWidth, (b == null ? void 0 : b.height) ?? m.clientHeight);
      });
      return g.observe(m), () => g.disconnect();
    }
    const l = () => c();
    return window.addEventListener("resize", l), () => window.removeEventListener("resize", l);
  }, [a, t]);
  const p = oe(() => new Map(n.map((m) => [m.id, m])), [n]), u = n, y = oe(() => {
    if (!t.current || s.width <= 0 || s.height <= 0) return null;
    const m = 200 / r.z;
    return {
      minX: r.x - m,
      minY: r.y - m,
      maxX: r.x + s.width / r.z + m,
      maxY: r.y + s.height / r.z + m
    };
  }, [r, t, s]), h = It((m) => {
    if (!y) return !1;
    if (m.id === i || o.has(m.id)) return !0;
    if (m.type === "arrow") {
      const d = Jt(m, p, e.current), l = (d.routing === "orthogonal" ? d.pathPoints : null) ?? [d.start, d.end], g = Math.min(...l.map(($) => $.x)), f = Math.max(...l.map(($) => $.x)), b = Math.min(...l.map(($) => $.y)), k = Math.max(...l.map(($) => $.y));
      return f >= y.minX && g <= y.maxX && k >= y.minY && b <= y.maxY;
    }
    const w = Mt(m);
    return w.maxX >= y.minX && w.minX <= y.maxX && w.maxY >= y.minY && w.minY <= y.maxY;
  }, [i, o, p, e, y]), v = oe(
    () => u.filter(h),
    [h, u]
  );
  return { shapeById: p, visiblePaintOrder: v };
}
function ol({
  editorRef: t,
  editingId: e,
  setShapes: n,
  setAnnouncement: r,
  onDirty: o,
  patchSelected: i
}) {
  const a = It(() => {
    const v = t.current;
    if (!v || !e) return;
    let m;
    try {
      m = Yn(v.innerHTML);
    } catch {
      r("입력 내용이 너무 깊거나 깁니다. 일부 내용을 줄인 뒤 다시 시도해 주세요.");
      return;
    }
    const w = v.scrollHeight;
    n((d) => d.map((c) => {
      if (c.id !== e) return c;
      const l = Nr(c) ? { ...c, text: Oe({ ...c, html: m, text: void 0 }), html: void 0 } : { ...c, html: m, text: void 0 };
      if (c.type === "text")
        return c.manualSize ? l : { ...l, ...bc(v, c) };
      if (c.type === "arrow") return l;
      const g = c.type === "note" ? 32 : c.type === "card" ? 96 : (
        // category header + type footer
        (c.type === "frame", 24)
      );
      if (c.type === "note" && Yi(l) > Xi) return l;
      const f = Math.max(c.h, w + g);
      return { ...l, h: f };
    })), o();
  }, [e, o]), s = (v) => {
    var m;
    (m = t.current) == null || m.focus(), document.execCommand("styleWithCSS", !1, "false"), document.execCommand(v), a();
  }, x = () => {
    var d;
    const v = (d = window.getSelection()) == null ? void 0 : d.anchorNode, m = v instanceof Element ? v : v == null ? void 0 : v.parentElement, w = m == null ? void 0 : m.closest("ul, ol");
    return w instanceof HTMLElement ? w : null;
  }, p = (v, m, w) => {
    const d = document.createElement(m);
    for (; v.firstChild; ) d.append(v.firstChild);
    return v.replaceWith(d), d;
  }, u = (v) => {
    const m = t.current;
    if (!m) return;
    m.focus();
    const w = x();
    if (v === "number")
      if ((w == null ? void 0 : w.tagName) === "OL")
        w.removeAttribute("data-list-style");
      else if ((w == null ? void 0 : w.tagName) === "UL")
        p(w, "ol");
      else {
        document.execCommand("insertOrderedList");
        const d = x();
        d == null || d.removeAttribute("data-list-style");
      }
    else if ((w == null ? void 0 : w.tagName) === "UL") {
      const d = w.dataset.listStyle;
      v === d ? document.execCommand("insertUnorderedList") : w.dataset.listStyle = v;
    } else {
      (w == null ? void 0 : w.tagName) === "OL" && document.execCommand("insertOrderedList"), document.execCommand("insertUnorderedList");
      const d = x();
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
      const m = window.getSelection();
      if (m && m.isCollapsed && m.anchorNode) {
        const w = m.anchorNode, d = w.textContent || "", c = m.anchorOffset, l = d.slice(0, c).trim();
        if (!x()) {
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
    const m = Ii(v);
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
const Eo = "chois_canvas_ink_style", To = "chois_canvas_object_snap", Lo = "chois_canvas_show_grid", Do = "chois_canvas_show_minimap", Di = "chois_canvas_eraser", Fo = "chois_canvas_hold_to_shape";
function il() {
  try {
    const t = Ee(Di);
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
function al(t) {
  const [e, n] = ht(() => Ee(Eo) === "smoothed" ? "smoothed" : "raw"), [r, o] = ht(() => Ee(To) !== "false"), [i, a] = ht(() => Ee(Lo) !== "false"), [s, x] = ht(() => Ee(Do) !== "false"), p = t.drawInkStyle ?? e, u = t.objectSnapEnabled ?? r, y = t.showGrid ?? i, h = t.showMinimap ?? s;
  Yt(() => Ne(Eo, p), [p]), Yt(() => Ne(To, String(u)), [u]), Yt(() => Ne(Lo, String(y)), [y]), Yt(() => Ne(Do, String(h)), [h]);
  const [v, m] = ht(() => Ee(Fo) !== "false");
  Yt(() => Ne(Fo, String(v)), [v]);
  const [w, d] = ht(il);
  return Yt(() => Ne(Di, JSON.stringify(w)), [w]), {
    drawInkStyle: p,
    objectSnapEnabled: u,
    showGrid: y,
    minimapEnabled: h,
    eraserSettings: w,
    holdToShape: v,
    selectInkStyle: (k) => {
      var $;
      t.drawInkStyle === void 0 && n(k), ($ = t.onDrawInkStyleChange) == null || $.call(t, k);
    },
    selectObjectSnap: (k) => {
      var $;
      t.objectSnapEnabled === void 0 && o(k), ($ = t.onObjectSnapEnabledChange) == null || $.call(t, k);
    },
    selectShowGrid: (k) => {
      var $;
      t.showGrid === void 0 && a(k), ($ = t.onShowGridChange) == null || $.call(t, k);
    },
    selectMinimap: (k) => {
      var $;
      t.showMinimap === void 0 && x(k), ($ = t.onShowMinimapChange) == null || $.call(t, k);
    },
    selectEraserSettings: (k) => d(($) => ({ ...$, ...k })),
    selectHoldToShape: m
  };
}
const Fi = "chois_canvas_pen_memory", sl = [2, 4, 6, 8], cl = /^#[0-9a-f]{6}$/i, ur = {
  pen: { color: "ink", strokeWidth: 4 },
  highlighter: { color: "yellow", strokeWidth: 4 }
};
function Oo(t, e) {
  if (typeof t != "object" || t === null) return e;
  const n = t, r = typeof n.color == "string" && zn.includes(n.color) ? n.color : e.color, o = sl.includes(n.strokeWidth) ? n.strokeWidth : e.strokeWidth, i = typeof n.customColor == "string" && cl.test(n.customColor) ? n.customColor : void 0;
  return i ? { color: r, customColor: i, strokeWidth: o } : { color: r, strokeWidth: o };
}
function ll(t) {
  const e = t ? {
    pen: { ...ur.pen, strokeWidth: t },
    highlighter: { ...ur.highlighter, strokeWidth: t }
  } : ur;
  try {
    if (typeof window > "u") return e;
    const n = window.localStorage.getItem(Fi);
    if (!n) return e;
    const r = JSON.parse(n);
    return { pen: Oo(r.pen, e.pen), highlighter: Oo(r.highlighter, e.highlighter) };
  } catch {
    return e;
  }
}
function ul(t) {
  try {
    typeof window < "u" && window.localStorage.setItem(Fi, JSON.stringify(t));
  } catch {
  }
}
function dl({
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
  const p = ut(null), u = ut(null), [y, h] = ht([]), v = i !== void 0 && a !== void 0, m = ut(/* @__PURE__ */ new WeakMap()), w = oe(() => {
    const j = m.current;
    return (v ? i ?? [] : y).map((rt) => {
      let ct = j.get(rt);
      return ct === void 0 && (ct = Je(rt), j.set(rt, ct)), ct;
    }).filter((rt) => rt !== null);
  }, [v, i, y]), d = ut(a);
  d.current = a;
  const c = It((j) => {
    const rt = d.current;
    if (!rt) {
      h(j);
      return;
    }
    rt(typeof j == "function" ? j : () => j);
  }, []), [l, g] = ht({ x: -400, y: -300, z: 1 }), [f, b] = ht(/* @__PURE__ */ new Set()), [k, $] = ht(null), [S, M] = ht({ kind: "none" }), [X, z] = ht(!1), [Y, O] = ht([]), [D, I] = ht(""), [F, H] = ht(!1), [st, lt] = ht(null), [q, T] = ht(!1), [B, K] = ht(n ?? r ?? "blue"), _ = n ?? B, Z = ut(o);
  Z.current = o;
  const et = It((j) => {
    K((rt) => {
      var xt;
      const ct = typeof j == "function" ? j(rt) : j;
      return (xt = Z.current) == null || xt.call(Z, ct), ct;
    });
  }, []), [nt, tt] = ht(yn), ft = ut(_);
  ft.current = _;
  const E = ut([]), N = ut([]), V = ut(null), P = ut(/* @__PURE__ */ new Map()), W = ut(null), J = ut(null), L = ut([]), at = ut(/* @__PURE__ */ new Set()), Q = ut(w), bt = ut(l), St = ut(e), R = ut(f), wt = ut(k), Ot = ut(!1);
  Q.current = w, bt.current = l, St.current = e, R.current = f, wt.current = k;
  const Qt = It((j) => {
    var rt;
    Ot.current = j, j && typeof window < "u" && ((rt = window.getSelection()) == null || rt.removeAllRanges()), T(j);
  }, []), [zt] = ht(() => ll(x)), [vt, Ie] = ht(zt.pen.color), [le, Ct] = ht(zt.highlighter.color), Tt = e === "highlighter" ? le : vt, At = ut(Tt);
  At.current = Tt;
  const [Nt, ae] = ht(zt.pen.customColor), [Ht, Ce] = ht(zt.highlighter.customColor), [$t, Rt] = ht(zt.pen.strokeWidth), [Ut, ue] = ht(zt.highlighter.strokeWidth), Dn = e === "highlighter" ? Ut : $t, en = It((j) => {
    St.current === "highlighter" ? ue(j) : Rt(j);
  }, []);
  Yt(() => {
    ul({
      pen: { color: vt, ...Nt ? { customColor: Nt } : {}, strokeWidth: $t },
      highlighter: {
        color: le,
        ...Ht ? { customColor: Ht } : {},
        strokeWidth: Ut
      }
    });
  }, [vt, Nt, $t, le, Ht, Ut]);
  const de = e === "highlighter" ? Ht : Nt, Xe = ut(de);
  Xe.current = de;
  const Fn = It((j) => {
    St.current === "highlighter" ? (Ct(j), Ce(void 0)) : (Ie(j), ae(void 0));
  }, []), Ye = It((j) => {
    St.current === "highlighter" ? Ce(j) : ae(j);
  }, []), nn = ut({ kind: "none" }), We = It((j) => {
    nn.current = j, M(j);
  }, []), Gt = It((j) => {
    R.current = j, b(j);
  }, []);
  re(() => {
    var rt;
    const j = /* @__PURE__ */ new Set();
    R.current = j, wt.current = null, P.current.clear(), E.current = [], N.current = [], V.current = null, J.current = null, L.current = [], at.current.clear(), Ot.current = !1, We({ kind: "none" }), b(j), $(null), z(!1), O([]), lt(null), T(!1), I(""), (rt = p.current) == null || rt.focus();
  }, [We, t]), Yt(() => {
    let j = !1;
    const rt = () => {
      const xt = fc();
      j || tt(xt);
    };
    if (rt(), typeof document > "u" || !("fonts" in document)) return;
    const ct = () => rt();
    return document.fonts.addEventListener("loadingdone", ct), () => {
      j = !0, document.fonts.removeEventListener("loadingdone", ct);
    };
  }, [t]);
  const _e = (k ? w.find((j) => j.id === k) : void 0) !== void 0;
  re(() => {
    if (!k || !_e) return;
    const j = () => {
      const ct = u.current, xt = Q.current.find((An) => An.id === k);
      if (!ct || !xt || (ct.dataset.seeded !== k && (ct.innerHTML = Nn(xt), ct.dataset.seeded = k), document.activeElement === ct)) return;
      ct.focus();
      const se = document.createRange();
      se.selectNodeContents(ct), se.collapse(!1);
      const Zt = window.getSelection();
      Zt == null || Zt.removeAllRanges(), Zt == null || Zt.addRange(se);
    };
    j();
    const rt = requestAnimationFrame(j);
    return () => cancelAnimationFrame(rt);
  }, [k, _e]);
  const Ae = It((j) => {
    c((rt) => {
      const ct = typeof j == "function" ? j(rt) : j;
      return E.current.push(rt), E.current.length > 100 && E.current.shift(), N.current = [], ct;
    }), s();
  }, [s]), On = It((j) => {
    if (j.length === 0) return;
    let rt = Q.current;
    for (const ct of j)
      E.current.push(rt), rt = [...rt, ct];
    E.current.length > 100 && E.current.splice(0, E.current.length - 100), N.current = [], c((ct) => [...ct, ...j]), s();
  }, [s, c]), Wn = It((j) => {
    const rt = new Set(Q.current.filter((ct) => !ct.locked && j.has(ct.id)).map((ct) => ct.id));
    return rt.size === 0 ? !1 : (Ae((ct) => ct.filter((xt) => rt.has(xt.id) || xt.parentId && rt.has(xt.parentId) ? !1 : xt.type !== "arrow" ? !0 : !(xt.fromId && rt.has(xt.fromId)) && !(xt.toId && rt.has(xt.toId)))), Gt(/* @__PURE__ */ new Set()), I(`${rt.size}개 삭제됨`), !0);
  }, [Ae, Gt]), rn = It(() => {
    V.current = Q.current;
  }, []), on = It(() => {
    const j = V.current;
    V.current = null, !(!j || j === Q.current) && (E.current.push(j), E.current.length > 100 && E.current.shift(), N.current = [], s());
  }, [s]), _n = It(() => {
    const j = V.current;
    V.current = null, !(!j || j === Q.current) && (Q.current = j, c(j));
  }, [c]), an = It((j, rt) => {
    var se;
    const ct = (se = p.current) == null ? void 0 : se.getBoundingClientRect(), xt = bt.current;
    return ct ? { x: (j - ct.left) / xt.z + xt.x, y: (rt - ct.top) / xt.z + xt.y } : { x: 0, y: 0 };
  }, []), mt = It(() => {
    var ct;
    const j = (ct = p.current) == null ? void 0 : ct.getBoundingClientRect(), rt = bt.current;
    return j ? { x: rt.x + j.width / 2 / rt.z, y: rt.y + j.height / 2 / rt.z } : { x: 0, y: 0 };
  }, []), he = It((j) => {
    const rt = new Set(Q.current.filter((xt) => j.has(xt.id) && xt.groupId).map((xt) => xt.groupId));
    if (rt.size === 0) return j;
    const ct = new Set(j);
    for (const xt of Q.current) xt.groupId && rt.has(xt.groupId) && ct.add(xt.id);
    return ct;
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
    cameraRef: bt,
    selected: f,
    setSelected: b,
    selectedRef: R,
    editingId: k,
    setEditingId: $,
    editingIdRef: wt,
    interaction: S,
    interactionRef: nn,
    applyInteraction: We,
    isSpaceDown: X,
    setIsSpaceDown: z,
    guides: Y,
    setGuides: O,
    announcement: D,
    setAnnouncement: I,
    showInspectorPalette: F,
    setShowInspectorPalette: H,
    eraserPos: st,
    setEraserPos: lt,
    isPenMode: q,
    setIsPenMode: Qt,
    penModeRef: Ot,
    activeColor: _,
    setActiveColor: et,
    activeColorRef: ft,
    drawColor: Tt,
    setDrawColor: Fn,
    drawColorRef: At,
    drawCustomColor: de,
    setDrawCustomColor: Ye,
    drawCustomColorRef: Xe,
    drawStrokeWidth: Dn,
    setDrawStrokeWidth: en,
    installedFontFamilies: nt,
    pointers: P,
    past: E,
    future: N,
    selectNow: Gt,
    commit: Ae,
    deleteSelection: Wn,
    beginHistory: rn,
    endHistory: on,
    cancelHistory: _n,
    toPage: an,
    viewportCentre: mt,
    expandToGroups: he,
    toolRef: St,
    shapesRef: Q,
    liveStrokeCanvasRef: W,
    activeDrawRef: J,
    pendingDrawsRef: L,
    queuedDrawIdsRef: at,
    commitDrawBatch: On
  };
}
function hl({
  containerRef: t,
  camera: e,
  interactionRef: n,
  toolRef: r,
  pointers: o,
  shapesRef: i,
  setCamera: a,
  minZoom: s,
  maxZoom: x,
  shapes: p,
  selected: u,
  editingId: y,
  textualTypes: h,
  onZoomChange: v,
  onSelectionChange: m,
  onLocalCursor: w,
  toPage: d
}) {
  Yt(() => {
    v == null || v(e.z);
  }, [e.z, v]), Yt(() => {
    const M = t.current;
    if (!M) return;
    const X = (z) => {
      if (z.preventDefault(), z.ctrlKey || z.metaKey) {
        const Y = M.getBoundingClientRect();
        a((O) => {
          const D = Math.min(x, Math.max(s, O.z * Math.exp(-z.deltaY * 0.01))), I = z.clientX - Y.left, F = z.clientY - Y.top;
          return { x: O.x + I / O.z - I / D, y: O.y + F / O.z - F / D, z: D };
        });
      } else
        a((Y) => ({ ...Y, x: Y.x + z.deltaX / Y.z, y: Y.y + z.deltaY / Y.z }));
    };
    return M.addEventListener("wheel", X, { passive: !1 }), () => M.removeEventListener("wheel", X);
  }, [t, x, s, a]);
  const c = oe(() => {
    const M = p.filter((X) => u.has(X.id));
    return {
      count: M.length,
      canGroup: M.length > 1,
      canUngroup: M.some((X) => !!X.groupId),
      isTextual: M.length === 1 && h.includes(M[0].type),
      selectedIds: M.map((X) => X.id)
    };
  }, [u, p, h]);
  Yt(() => {
    m == null || m(c);
  }, [m, c]);
  const l = oe(() => {
    if (y) {
      const X = p.find((z) => z.id === y);
      return X && X.type !== "image" && X.type !== "draw" ? [X] : [];
    }
    const M = p.filter((X) => u.has(X.id));
    return M.length === 1, M;
  }, [y, u, p]), g = oe(() => l.length === 0 ? null : l[0] ?? null, [l]), f = ut(0), [b, k] = ht(null);
  return { selectionInfo: c, inspectorSelection: l, inspectorShape: g, hoveredShapeId: b, onContainerPointerMove: (M) => {
    if (r.current === "select" && n.current.kind === "none" && o.current.size === 0 && M.pointerType !== "touch") {
      const X = d(M.clientX, M.clientY), z = i.current, Y = new Map(z.map((I) => [I.id, I])), O = [...z].reverse().find((I) => Sn.includes(I.type) && Le(I, X.x, X.y, e.z, Y, z)), D = (O == null ? void 0 : O.id) ?? null;
      D !== b && k(D);
    } else b !== null && k(null);
    if (w) {
      const X = performance.now();
      if (X - f.current < 60) return;
      f.current = X, w(d(M.clientX, M.clientY));
    }
  }, onContainerPointerLeave: () => {
    b !== null && k(null), w == null || w(null);
  } };
}
function In(t, e) {
  const n = new Set(e);
  for (const r of t) r.parentId && e.has(r.parentId) && n.add(r.id);
  return n;
}
const Ln = (t) => ({ x: t.x + t.w / 2, y: t.y + t.h / 2 });
function fl(t) {
  const e = [t.x, t.x + t.w], n = [t.y, t.y + t.h], r = t.rotation ?? 0;
  if (!r) return { minX: Math.min(...e), minY: Math.min(...n), maxX: Math.max(...e), maxY: Math.max(...n) };
  const o = Ln(t), i = Math.cos(r), a = Math.sin(r), s = [[e[0], n[0]], [e[1], n[0]], [e[1], n[1]], [e[0], n[1]]].map(([x, p]) => Te({ x, y: p }, o, i, a));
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
}, kr = (t) => t.type === "draw" || t.type === "arrow";
function Oi(t, e) {
  const n = t.filter((o) => e.has(o.id));
  if (n.length === 0) return null;
  if (n.length === 1 && !kr(n[0])) return Ln(n[0]);
  const r = n.map(fl).reduce((o, i) => ({
    minX: Math.min(o.minX, i.minX),
    minY: Math.min(o.minY, i.minY),
    maxX: Math.max(o.maxX, i.maxX),
    maxY: Math.max(o.maxY, i.maxY)
  }));
  return { x: (r.minX + r.maxX) / 2, y: (r.minY + r.maxY) / 2 };
}
function Mr(t, e, n, r) {
  const o = In(t, e), i = Math.cos(n), a = Math.sin(n);
  return t.map((s) => {
    var u;
    if (!o.has(s.id) || s.locked || n === 0) return s;
    if (s.type === "draw" && s.points) {
      const y = s.points.map(([d, c]) => {
        const l = Te({ x: d, y: c }, r, i, a);
        return [l.x, l.y];
      }), h = y.map((d) => d[0]), v = y.map((d) => d[1]), m = Math.min(...h), w = Math.min(...v);
      return { ...s, points: y, x: m, y: w, w: Math.max(...h) - m, h: Math.max(...v) - w };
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
    const x = Ln(s), p = Te(x, r, i, a);
    return {
      ...s,
      x: s.x + p.x - x.x,
      y: s.y + p.y - x.y,
      rotation: (s.rotation ?? 0) + n
    };
  });
}
function ml(t, e, n) {
  if (n === 0) {
    let o = t;
    for (const i of t)
      !e.has(i.id) || i.locked || kr(i) || !i.rotation || (o = Mr(o, /* @__PURE__ */ new Set([i.id]), -i.rotation, Ln(i)));
    return o.map((i) => e.has(i.id) && !kr(i) && i.rotation !== void 0 && Math.abs(i.rotation) < 1e-9 ? { ...i, rotation: void 0 } : i);
  }
  const r = Oi(t, e);
  return r ? Mr(t, e, n, r) : t;
}
function xl(t, e, n) {
  const r = In(t, e), o = [...t];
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
const pl = 2048, gl = 480;
function vl(t, e) {
  const n = Math.min(1, gl / Math.max(t, e, 1));
  return { w: Math.max(1, Math.round(t * n)), h: Math.max(1, Math.round(e * n)) };
}
function yl(t) {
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
async function bl() {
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
async function wl(t) {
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
async function kl(t, e = "붙여넣은 이미지") {
  const n = await wl(t);
  try {
    const r = Math.min(1, pl / Math.max(n.width, n.height, 1)), o = Math.max(1, Math.round(n.width * r)), i = Math.max(1, Math.round(n.height * r)), a = document.createElement("canvas");
    a.width = o, a.height = i;
    const s = a.getContext("2d");
    if (!s) throw new Error("이미지를 그릴 수 없습니다.");
    return s.drawImage(n.source, 0, 0, o, i), { src: t.type === "image/png" ? a.toDataURL("image/png") : a.toDataURL("image/jpeg", 0.9), fileName: e, ...vl(n.width, n.height) };
  } finally {
    n.close();
  }
}
const Wi = (t) => ({
  x: t.x + t.w / 2,
  y: t.y + t.h / 2
});
function Ml(t) {
  return {
    minX: Math.min(t.x, t.x + t.w),
    minY: Math.min(t.y, t.y + t.h),
    maxX: Math.max(t.x, t.x + t.w),
    maxY: Math.max(t.y, t.y + t.h)
  };
}
function Wo(t) {
  const e = t.rotation ?? 0, n = Ml(t);
  if (!e) return n;
  const r = Wi(t), o = Math.cos(e), i = Math.sin(e), a = [
    [n.minX, n.minY],
    [n.maxX, n.minY],
    [n.maxX, n.maxY],
    [n.minX, n.maxY]
  ].map(([p, u]) => {
    const y = p - r.x, h = u - r.y;
    return [r.x + y * o - h * i, r.y + y * i + h * o];
  }), s = a.map((p) => p[0]), x = a.map((p) => p[1]);
  return {
    minX: Math.min(...s),
    minY: Math.min(...x),
    maxX: Math.max(...s),
    maxY: Math.max(...x)
  };
}
function Sl(t, e) {
  const n = new Set(e), r = /* @__PURE__ */ new Set();
  for (const o of t) e.has(o.id) && o.groupId && r.add(o.groupId);
  if (r.size === 0) return n;
  for (const o of t) o.groupId && r.has(o.groupId) && n.add(o.id);
  return n;
}
function _i(t, e) {
  const n = Sl(t, e), r = new Map(t.map((h) => [h.id, h])), o = /* @__PURE__ */ new Set();
  for (const h of t) h.locked || o.add(h.id);
  const i = /* @__PURE__ */ new Set();
  for (const h of t) {
    if (h.locked) continue;
    const v = h.parentId !== void 0 && n.has(h.parentId) && o.has(h.parentId);
    (n.has(h.id) || v) && i.add(h.id);
  }
  for (const h of t) {
    if (h.type !== "frame" || h.locked || !n.has(h.id)) continue;
    const v = Wo(h);
    for (const m of t) {
      if (m.id === h.id || m.locked || i.has(m.id)) continue;
      const w = Wi(m);
      w.x >= v.minX && w.x <= v.maxX && w.y >= v.minY && w.y <= v.maxY && i.add(m.id);
    }
  }
  if (i.size === 0) return [];
  const a = /* @__PURE__ */ new Map(), s = (h) => {
    const v = a.get(h);
    if (v === void 0)
      return a.set(h, h), h;
    if (v === h) return h;
    const m = s(v);
    return a.set(h, m), m;
  }, x = (h, v) => {
    const m = s(h), w = s(v);
    m !== w && a.set(m, w);
  }, p = /* @__PURE__ */ new Map();
  for (const h of t) {
    if (!i.has(h.id) || !h.groupId) continue;
    const v = p.get(h.groupId);
    v ? v.push(h.id) : p.set(h.groupId, [h.id]);
  }
  for (const h of p.values()) {
    const v = h[0];
    for (let m = 1; m < h.length; m++) x(v, h[m]);
  }
  for (const h of t)
    !i.has(h.id) || h.parentId === void 0 || i.has(h.parentId) && x(h.id, h.parentId);
  const u = /* @__PURE__ */ new Map();
  for (const h of i) {
    const v = s(h), m = u.get(v);
    m ? m.push(h) : u.set(v, [h]);
  }
  const y = [];
  for (const h of u.values()) {
    let v = 1 / 0, m = 1 / 0, w = -1 / 0, d = -1 / 0;
    for (const c of h) {
      const l = r.get(c);
      if (!l) continue;
      const g = Wo(l);
      g.minX < v && (v = g.minX), g.minY < m && (m = g.minY), g.maxX > w && (w = g.maxX), g.maxY > d && (d = g.maxY);
    }
    y.push({ ids: new Set(h), box: { minX: v, minY: m, maxX: w, maxY: d } });
  }
  return y;
}
function Ai(t, e, n) {
  var r;
  return {
    ...t,
    x: t.x + e,
    y: t.y + n,
    points: (r = t.points) == null ? void 0 : r.map(([o, i]) => [o + e, i + n]),
    ...t.type === "arrow" && t.orthogonalWaypoints ? { orthogonalWaypoints: t.orthogonalWaypoints.map((o) => ({ x: o.x + e, y: o.y + n })) } : {}
  };
}
function $l(t, e, n) {
  const r = _i(t, e);
  if (r.length < 2) return t;
  let o = 1 / 0, i = 1 / 0, a = -1 / 0, s = -1 / 0;
  for (const u of r)
    u.box.minX < o && (o = u.box.minX), u.box.minY < i && (i = u.box.minY), u.box.maxX > a && (a = u.box.maxX), u.box.maxY > s && (s = u.box.maxY);
  const x = { minX: o, minY: i, maxX: a, maxY: s }, p = /* @__PURE__ */ new Map();
  for (const u of r) {
    let y = 0, h = 0;
    switch (n) {
      case "left":
        y = x.minX - u.box.minX;
        break;
      case "center":
        y = (x.minX + x.maxX) / 2 - (u.box.minX + u.box.maxX) / 2;
        break;
      case "right":
        y = x.maxX - u.box.maxX;
        break;
      case "top":
        h = x.minY - u.box.minY;
        break;
      case "middle":
        h = (x.minY + x.maxY) / 2 - (u.box.minY + u.box.maxY) / 2;
        break;
      case "bottom":
        h = x.maxY - u.box.maxY;
        break;
    }
    if (!(y === 0 && h === 0))
      for (const v of u.ids) p.set(v, { dx: y, dy: h });
  }
  return p.size === 0 ? t : t.map((u) => {
    const y = p.get(u.id);
    return y ? Ai(u, y.dx, y.dy) : u;
  });
}
function Il(t, e, n) {
  const r = _i(t, e);
  if (r.length < 3) return t;
  const o = n === "horizontal", i = [...r].sort((w, d) => o ? w.box.minX - d.box.minX : w.box.minY - d.box.minY), a = i[0], s = i[i.length - 1], x = i.slice(1, -1), p = o ? a.box.maxX : a.box.maxY, u = o ? s.box.minX : s.box.minY, y = x.reduce((w, d) => w + (o ? d.box.maxX - d.box.minX : d.box.maxY - d.box.minY), 0), h = (u - p - y) / (i.length - 1), v = /* @__PURE__ */ new Map();
  let m = p + h;
  for (const w of x) {
    const d = m - (o ? w.box.minX : w.box.minY), c = o ? w.box.maxX - w.box.minX : w.box.maxY - w.box.minY, l = o ? { dx: d, dy: 0 } : { dx: 0, dy: d };
    for (const g of w.ids) v.set(g, l);
    m += c + h;
  }
  return v.size === 0 ? t : t.map((w) => {
    const d = v.get(w.id);
    return d ? Ai(w, d.dx, d.dy) : w;
  });
}
const Vt = 24, Hi = "choi01-canvas-selection";
function _o(t) {
  var e;
  return {
    ...t,
    points: (e = t.points) == null ? void 0 : e.map(([n, r]) => [n, r]),
    orthogonalWaypoints: t.type === "arrow" && t.orthogonalWaypoints ? t.orthogonalWaypoints.map((n) => ({ ...n })) : void 0
  };
}
function Cl(t) {
  try {
    const e = JSON.parse(t);
    return !e || typeof e != "object" || !("marker" in e) || e.marker !== Hi || !("shapes" in e) || !Array.isArray(e.shapes) ? null : e.shapes.map((n) => Go(n));
  } catch {
    return null;
  }
}
function Xl({
  containerRef: t,
  shapesRef: e,
  clipboardRef: n,
  selectedRef: r,
  commit: o,
  deleteSelection: i,
  selectNow: a,
  setAnnouncement: s,
  createId: x,
  viewportCentre: p
}) {
  return oe(() => {
    const u = () => (p == null ? void 0 : p()) ?? { x: 0, y: 0 }, y = (d, c) => {
      o((l) => [...l, ...d]), e.current = [...e.current, ...d], a(new Set(d.map((l) => l.id))), s(c);
    }, h = async (d) => {
      const c = await Promise.all(d.map((b) => kl(b).catch(() => null))), l = u();
      let g = l.y;
      const f = [];
      for (const b of c) {
        if (!b) continue;
        const k = Je({ id: x(), type: "image", ...b, x: l.x - b.w / 2, y: g - (f.length === 0 ? b.h / 2 : 0) });
        k && (f.push(k), g = k.y + b.h + 32);
      }
      return f.length === 0 ? (s("이미지를 붙여넣지 못했습니다"), !1) : (y(f, String(f.length) + "개 이미지 붙여넣음"), !0);
    }, v = (d) => {
      const c = d.replace(/\r\n?/g, `
`).split(`
`), l = Math.max(...c.map(($) => $.length)), g = Math.min(480, Math.max(120, l * 9 + 24)), f = Math.max(44, c.length * 24 + 20), b = u(), k = Je({ id: x(), type: "text", x: b.x - g / 2, y: b.y - f / 2, w: g, h: f, text: d });
      return k ? (y([k], "텍스트 붙여넣음"), !0) : !1;
    }, m = (d) => {
      const c = new Map(d.map((f) => [f.id, x()])), l = /* @__PURE__ */ new Map(), g = d.map((f) => {
        var k;
        let b = f.groupId;
        return b && (l.has(b) || l.set(b, x("g")), b = l.get(b)), {
          ..._o(f),
          id: c.get(f.id) ?? x(),
          parentId: f.parentId ? c.get(f.parentId) ?? f.parentId : void 0,
          fromId: f.fromId ? c.get(f.fromId) ?? f.fromId : void 0,
          toId: f.toId ? c.get(f.toId) ?? f.toId : void 0,
          x: f.x + Vt,
          y: f.y + Vt,
          groupId: b,
          locked: void 0,
          points: (k = f.points) == null ? void 0 : k.map(([$, S]) => [$ + Vt, S + Vt]),
          orthogonalWaypoints: f.type === "arrow" && f.orthogonalWaypoints ? f.orthogonalWaypoints.map(($) => ({ x: $.x + Vt, y: $.y + Vt })) : void 0
        };
      });
      o((f) => [...f, ...g]), a(new Set(g.map((f) => f.id))), s(String(g.length) + "개 붙여넣음");
    }, w = async (d) => {
      if (d.images.length > 0) return h(d.images);
      const c = d.text ? Cl(d.text) : null;
      if (c && c.length > 0)
        return m(c), !0;
      if (d.text && d.text.trim()) return v(d.text);
      const l = n.current;
      return l && l.length > 0 ? (m(l), !0) : !1;
    };
    return {
      pasteContent: w,
      pasteClipboard: async () => {
        const d = await bl();
        if (d && await w(d)) return;
        const c = n.current;
        if (c && c.length > 0) {
          m(c);
          return;
        }
        s("붙여넣을 내용이 없습니다");
      },
      copySelected: () => {
        var l;
        const d = In(e.current, r.current), c = e.current.filter((g) => d.has(g.id)).map(_o);
        c.length !== 0 && (n.current = c, typeof navigator < "u" && ((l = navigator.clipboard) != null && l.writeText) && navigator.clipboard.writeText(JSON.stringify({ marker: Hi, shapes: c })).catch(() => {
        }), s(String(c.length) + "개 복사됨"));
      },
      rotateSelected: (d) => {
        const c = r.current;
        c.size !== 0 && (o((l) => ml(l, c, d)), s(d === 0 ? "회전 초기화됨" : "회전됨"));
      },
      alignSelected: (d) => {
        const c = r.current;
        if (c.size < 2) return;
        const l = e.current, g = $l(l, c, d);
        g !== l && (o(g), s("정렬됨"));
      },
      distributeSelected: (d) => {
        const c = r.current;
        if (c.size < 3) return;
        const l = e.current, g = Il(l, c, d);
        g !== l && (o(g), s("간격 정렬됨"));
      },
      reorderSelected: (d) => {
        const c = r.current;
        c.size !== 0 && (o((l) => xl(l, c, d)), s("레이어 순서 변경됨"));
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
        const d = In(e.current, r.current);
        if (d.size === 0) return;
        const c = [], l = /* @__PURE__ */ new Map(), g = new Map(e.current.filter((b) => d.has(b.id)).map((b) => [b.id, x()]));
        for (const b of e.current) {
          if (!d.has(b.id)) continue;
          let k = b.groupId;
          k && (l.has(k) || l.set(k, x("g")), k = l.get(k)), c.push({
            ...b,
            id: g.get(b.id) ?? x(),
            parentId: b.parentId ? g.get(b.parentId) ?? b.parentId : void 0,
            fromId: b.fromId ? g.get(b.fromId) ?? b.fromId : void 0,
            locked: void 0,
            toId: b.toId ? g.get(b.toId) ?? b.toId : void 0,
            x: b.x + Vt,
            y: b.y + Vt,
            groupId: k,
            points: (f = b.points) == null ? void 0 : f.map(([$, S]) => [$ + Vt, S + Vt]),
            orthogonalWaypoints: b.type === "arrow" && b.orthogonalWaypoints ? b.orthogonalWaypoints.map(($) => ({ x: $.x + Vt, y: $.y + Vt })) : void 0
          });
        }
        o((b) => [...b, ...c]), a(new Set(c.map((b) => b.id))), s(`${c.length}개 복제됨`);
      },
      group: () => {
        var l;
        const d = r.current;
        if (d.size < 2) return;
        const c = x("g");
        o((g) => g.map((f) => d.has(f.id) ? { ...f, groupId: c } : f)), s(`${d.size}개 그룹화됨`), (l = t.current) == null || l.focus();
      },
      ungroup: () => {
        var c;
        const d = r.current;
        d.size !== 0 && (o((l) => l.map((g) => d.has(g.id) ? { ...g, groupId: void 0 } : g)), s("그룹 해제됨"), (c = t.current) == null || c.focus());
      }
    };
  }, [n, o, t, x, i, a, r, s, e, p]);
}
function pn(t) {
  if (t.length === 0) return null;
  let e = 1 / 0, n = 1 / 0, r = -1 / 0, o = -1 / 0;
  for (const i of t) {
    const a = Mt(i);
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
function dr(t, e, n, r) {
  return { x: t.x - e / 2 / r, y: t.y - n / 2 / r, z: r };
}
function Yl(t, e, n, r) {
  return t.minX >= e.x && t.maxX <= e.x + n / e.z && t.minY >= e.y && t.maxY <= e.y + r / e.z;
}
const Bi = (t) => ({
  id: "view",
  version: 1,
  shapes: t
});
function zl(t, e) {
  return Pa(Bi(t), e);
}
function Nl(t, e, n) {
  return Ea(Bi(t), e, n);
}
function Ki(t, e, n = t) {
  if (t.length === 0) return null;
  const r = new Map(n.map((d) => [d.id, d])), o = /* @__PURE__ */ new Map(), i = (d) => {
    const c = o.get(d.id);
    if (c) return c;
    const l = Jt(d, r, n);
    return o.set(d.id, l), l;
  }, a = (d) => {
    var g;
    if (d.type !== "arrow") return Mt(d);
    const c = i(d), l = (g = c.pathPoints) != null && g.length ? c.pathPoints : c.routing === "curved" ? [c.start, c.control, c.end] : [c.start, c.end];
    return {
      minX: Math.min(...l.map((f) => f.x)),
      minY: Math.min(...l.map((f) => f.y)),
      maxX: Math.max(...l.map((f) => f.x)),
      maxY: Math.max(...l.map((f) => f.y))
    };
  };
  let s = 1 / 0, x = 1 / 0, p = -1 / 0, u = -1 / 0;
  for (const d of t) {
    const c = a(d);
    s = Math.min(s, c.minX), x = Math.min(x, c.minY), p = Math.max(p, c.maxX), u = Math.max(u, c.maxY);
  }
  const y = 40, h = p - s + y * 2, v = u - x + y * 2;
  if (!Number.isFinite(h) || !Number.isFinite(v) || h > ve.maxExportDimension || v > ve.maxExportDimension || h * v > ve.maxExportPixels) return null;
  const m = (d, c, l, g, f) => {
    const b = d.fontSize ?? l, k = _t(d), $ = wi(Nn(d));
    if ($.length === 0) return "";
    const S = jt(d), M = d.textAlign === "right" ? "end" : d.textAlign === "center" ? "middle" : d.textAlign === "left" ? "start" : f, X = M === "end" ? S.maxX - 12 : M === "middle" ? (S.minX + S.maxX) / 2 : S.minX + 12, z = S.minY + b + 12;
    return $.map((Y, O) => {
      const D = Y.map((I) => `<tspan style="${[
        I.bold ? "font-weight:700" : `font-weight:${g}`,
        I.italic ? "font-style:italic" : "",
        I.underline ? "text-decoration:underline" : ""
      ].filter(Boolean).join(";")}">${te(I.text)}</tspan>`).join("");
      return `<text x="${X}" y="${z + O * b * 1.4}" font-family="${te(k)}" font-size="${b}" fill="${c}" text-anchor="${M}">${D}</text>`;
    }).join("");
  }, w = t.map((d) => {
    const c = kt[d.color ?? "blue"], l = jt(d), g = qt(d), f = d.rotation ? ` transform="rotate(${d.rotation * 180 / Math.PI} ${g.x} ${g.y})"` : "", b = d.strokeColor ?? (d.color ? kt[d.color].border : it.ink);
    if (d.type === "draw" && d.points) {
      const Y = bi(d), O = te(tn(d)), D = Y.opacity === 1 ? "" : ` stroke-opacity="${Y.opacity}" fill-opacity="${Y.opacity}"`;
      return `<path d="${Y.d}" fill="${Y.filled ? O : "none"}" stroke="${Y.filled ? "none" : O}" stroke-width="${Y.width}"${D} stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    if (d.type === "arrow") {
      const Y = i(d), O = d.strokeWidth ?? 2.5, D = Math.max(10, 8 + O * 2), I = Math.max(4, 2 + O), F = Y.routing === "orthogonal" && Y.pathPoints ? Y.pathPoints : null, H = F && F.length > 1, st = H ? xr(F) : Y.routing === "curved" ? `M ${Y.start.x} ${Y.start.y} Q ${Y.control.x} ${Y.control.y} ${Y.end.x} ${Y.end.y}` : `M ${Y.start.x} ${Y.start.y} L ${Y.end.x} ${Y.end.y}`, lt = H ? li(F) : Y.routing === "curved" ? (() => {
        const et = Fe(0.94, Y.start, Y.control, Y.end);
        return Math.atan2(Y.end.y - et.y, Y.end.x - et.x);
      })() : Math.atan2(Y.end.y - Y.start.y, Y.end.x - Y.start.x), q = H ? qe(F[0], F[1]) : Y.routing === "orthogonal" && Y.start.side ? Y.start.side === "e" ? 0 : Y.start.side === "w" ? Math.PI : Y.start.side === "s" ? Math.PI / 2 : -Math.PI / 2 : qe(Y.start, Y.end), T = d.strokeStyle === "dashed" ? ' stroke-dasharray="8 5"' : d.strokeStyle === "dotted" ? ' stroke-dasharray="1.5 4"' : "", B = (et, nt, tt, ft) => {
        if (et === "dot") return `<circle cx="${nt}" cy="${tt}" r="${I}" fill="${b}"/>`;
        if (et === "none") return "";
        const E = `${nt - D * Math.cos(ft - 0.4)},${tt - D * Math.sin(ft - 0.4)}`, N = `${nt - D * Math.cos(ft + 0.4)},${tt - D * Math.sin(ft + 0.4)}`;
        return `<polygon points="${nt},${tt} ${E} ${N}" fill="${b}"/>`;
      }, K = Y.routing === "orthogonal" && Y.pathPoints ? Cr(Y.pathPoints) : Y.bend === 0 ? { x: (Y.start.x + Y.end.x) / 2, y: (Y.start.y + Y.end.y) / 2 } : Fe(0.5, Y.start, Y.control, Y.end), _ = Oe(d), Z = _ ? `<text x="${K.x}" y="${K.y - 6}" text-anchor="middle" font-family="${te(_t(d))}" font-size="${d.fontSize ?? 12}" fill="${b}">${te(_)}</text>` : "";
      return `<path d="${st}" fill="none" stroke="${b}" stroke-width="${O}" stroke-linecap="round" stroke-linejoin="round"${T}/>` + B(d.arrowEnd ?? "arrow", Y.end.x, Y.end.y, lt) + B(d.arrowStart ?? "none", Y.start.x, Y.start.y, q + Math.PI) + Z;
    }
    if (d.type === "image" && d.src) {
      const Y = yr(d.src);
      return Y ? `<image href="${te(Y)}" x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}"${f}/>` : "";
    }
    if (d.type === "frame")
      return `<g${f}><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" fill="none" stroke="${it.slate400}" stroke-width="${d.strokeWidth ?? 2}" rx="4"/><text x="${l.minX}" y="${l.minY - 8}" font-family="Inter, system-ui, sans-serif" font-size="13" fill="${it.muted}">${te(d.text ?? "프레임")}</text></g>`;
    if (d.type === "note")
      return `<g${f}><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" fill="${De(d)}"/><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="6" fill="${c.border}"/>` + m(d, ge(d), 14, "600", "start") + "</g>";
    if (d.type === "card") {
      const Y = d.cardStyle === "glass";
      return `<g${f}><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" rx="16" fill="${Y ? it.glassFill : it.slateCard}"/><text x="${l.minX + 16}" y="${l.minY + 24}" font-family="Inter, system-ui, sans-serif" font-size="10" fill="${it.slate400}">[ ${te(d.category ?? "ENTITY")} ]</text>` + m(d, it.white, 16, "700", "start") + "</g>";
    }
    const k = d.type === "rect" || d.type === "ellipse" || d.type === "triangle" || d.type === "diamond" || d.type === "hexagon" || d.type === "star" ? d.strokeWidth ?? 2 : 2, $ = De(d), S = xi(d), M = d.type === "triangle" || d.type === "diamond" || d.type === "hexagon" || d.type === "star", X = M ? pi(d.type, l.maxX - l.minX, l.maxY - l.minY).split(" ").map((Y) => {
      const [O, D] = Y.split(",").map(Number);
      return `${O + l.minX},${D + l.minY}`;
    }).join(" ") : "", z = d.type === "ellipse" ? `<ellipse cx="${(l.minX + l.maxX) / 2}" cy="${(l.minY + l.maxY) / 2}" rx="${(l.maxX - l.minX) / 2}" ry="${(l.maxY - l.minY) / 2}" fill="${$}" stroke="${S}" stroke-width="${k}"/>` : M ? `<polygon points="${X}" fill="${$}" stroke="${S}" stroke-width="${k}" stroke-linejoin="round"/>` : `<rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" rx="12" fill="${$}" stroke="${S}" stroke-width="${k}"/>`;
    return `<g${f}>${z}${m(d, c.text, 14, "700", "middle")}</g>`;
  }).join(`
`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${h}" height="${v}" viewBox="${s - y} ${x - y} ${h} ${v}"><rect x="${s - y}" y="${x - y}" width="${h}" height="${v}" fill="${e ? it.canvasDark : it.canvasLight}"/>` + w + "</svg>";
}
function Pl(t, e) {
  return Ki(t, e);
}
function wn(t, e, n) {
  return Ki(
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
  const s = 2, x = r * s, p = o * s;
  if (!Number.isSafeInteger(x) || !Number.isSafeInteger(p) || x > ve.maxExportDimension || p > ve.maxExportDimension || x * p > ve.maxExportPixels) return null;
  const u = document.createElement("canvas");
  u.width = x, u.height = p;
  const y = u.getContext("2d");
  return y ? (y.scale(s, s), y.drawImage(a, 0, 0), new Promise((h) => {
    try {
      u.toBlob((v) => h(v), "image/png");
    } catch {
      h(null);
    }
  })) : null;
}
function El(t, e, n) {
  if (t.length < 2) return;
  const r = t.filter(
    (h) => h.type !== "draw" && h.type !== "arrow" && h.type !== "frame" && h.type !== "image"
  );
  if (r.length < 2) return;
  const o = r.map((h, v) => ({
    id: h.id,
    i: v,
    x: qt(h).x,
    // Deterministic jitter breaks the singularity when nodes start at
    // identical positions — otherwise every unit vector is (0, 0) and no
    // force ever separates them.
    y: qt(h).y,
    vx: 0,
    vy: 0
  }));
  for (let h = 0; h < o.length; h++)
    for (let v = 0; v < h; v++)
      if (Math.abs(o[h].x - o[v].x) < 1 && Math.abs(o[h].y - o[v].y) < 1) {
        const m = 2 * Math.PI * h / o.length;
        o[h].x += Math.cos(m) * 10, o[h].y += Math.sin(m) * 10;
        break;
      }
  const i = new Map(o.map((h) => [h.id, h])), a = [];
  for (const h of t) {
    if (h.type !== "arrow") continue;
    const v = h.fromId ? i.get(h.fromId) : null, m = h.toId ? i.get(h.toId) : null;
    v && m && a.push([v, m]);
  }
  const s = 220, x = s * s, p = 80;
  let u = 400;
  const y = u / p;
  for (let h = 0; h < p; h++) {
    for (let v = 0; v < o.length; v++)
      o[v].vx = 0, o[v].vy = 0;
    for (let v = 0; v < o.length; v++)
      for (let m = v + 1; m < o.length; m++) {
        const w = o[v], d = o[m], c = w.x - d.x, l = w.y - d.y, g = Math.hypot(c, l) || 0.01, f = x / g, b = c / g * f, k = l / g * f;
        w.vx += b, w.vy += k, d.vx -= b, d.vy -= k;
      }
    for (const [v, m] of a) {
      const w = v.x - m.x, d = v.y - m.y, c = Math.hypot(w, d) || 0.01, l = c * c / s, g = w / c * l, f = d / c * l;
      v.vx -= g, v.vy -= f, m.vx += g, m.vy += f;
    }
    for (const v of o) {
      const m = Math.hypot(v.vx, v.vy) || 0.01, w = Math.min(m, u);
      v.x += v.vx / m * w, v.y += v.vy / m * w;
    }
    u = Math.max(0.5, u - y);
  }
  e((h) => h.map((v) => {
    const m = i.get(v.id);
    return m ? { ...v, x: m.x - v.w / 2, y: m.y - v.h / 2 } : v;
  })), n();
}
function Tl(t, {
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
    x = Ta(t);
  } catch {
    return;
  }
  e || (n.current = [], r.current = [], o(x.shapes.map(Ll))), i(x.camera), a(/* @__PURE__ */ new Set()), s(null);
}
function Ll(t) {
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
      return Dl(t);
  }
}
function Dl(t) {
  throw new La(`Unhandled canvas shape type: ${String(t)}.`);
}
const Ao = (t) => t === "draw" || t === "highlighter";
function Fl({
  ref: t,
  containerRef: e,
  shapesRef: n,
  selectedRef: r,
  cameraRef: o,
  toolRef: i,
  activeColorRef: a,
  drawColorRef: s,
  setDrawColor: x,
  setActiveColor: p,
  past: u,
  future: y,
  controlled: h,
  isDarkMode: v,
  minZoom: m,
  maxZoom: w,
  onToolChange: d,
  setSelectedStrokeWidth: c,
  onDirty: l,
  commit: g,
  selectNow: f,
  selectionActions: b,
  viewportCentre: k,
  setShapes: $,
  setLocalShapes: S,
  setCamera: M,
  setEditingId: X,
  setAnnouncement: z,
  createId: Y,
  addMindMapChild: O,
  addMindMapSibling: D,
  interactionRef: I,
  activeDrawRef: F,
  pendingDrawsRef: H
}) {
  const st = It((T) => {
    const B = k(), K = Je({
      id: Y(),
      x: T.x ?? B.x - T.w / 2,
      y: T.y ?? B.y - T.h / 2,
      ...T
    });
    if (!K) throw new Error("Canvas could not create a valid shape.");
    return g((_) => [..._, K]), f(/* @__PURE__ */ new Set([K.id])), d("select"), z(`${K.type} 추가됨`), K;
  }, [g, Y, d, f, z, k]), lt = It(() => Pl(n.current, v), [v, n]), q = It(() => wn(
    n.current,
    (r == null ? void 0 : r.current) ?? /* @__PURE__ */ new Set(),
    v
  ), [v, r, n]);
  Xa(t, () => ({
    addNote: (T) => {
      st({ type: "note", w: 180, h: 180, color: T, text: "" }), X(null);
    },
    addCard: (T, B, K, _) => {
      st({ type: "card", w: 260, h: 150, text: T, category: B, cardStyle: K, color: _ });
    },
    addText: () => {
      const T = st({ type: "text", w: 220, h: 44, text: "" });
      X(T.id);
    },
    addShape: (T, B, K) => {
      st({
        type: T,
        w: T === "ellipse" ? 220 : 200,
        h: T === "ellipse" ? 110 : 140,
        color: B,
        text: K ?? ""
      });
    },
    addArrow: () => {
      const T = k(), B = { id: Y(), type: "arrow", x: T.x - 140, y: T.y, w: 280, h: 0 };
      g((K) => [...K, B]), f(/* @__PURE__ */ new Set([B.id])), d("select");
    },
    addImages: (T) => {
      const B = k();
      let K = B.y;
      const _ = T.map((Z) => {
        const et = Je({ id: Y(), type: "image", ...Z, x: B.x - Z.w / 2, y: K });
        if (!et) throw new Error("Invalid canvas image.");
        return K += Z.h + 32, et;
      });
      g((Z) => [...Z, ..._]), n.current = [...n.current, ..._], f(new Set(_.map((Z) => Z.id))), X(null), d("select");
    },
    addImage: (T, B, K, _) => {
      st({ type: "image", w: K, h: _, src: T, fileName: B });
    },
    addFileCard: (T, B, K) => {
      st({ type: "rect", w: 260, h: 120, color: "purple", text: K, src: B, fileName: T });
    },
    updateShapeText: (T, B) => {
      g((K) => K.map((_) => _.id === T && !_.locked ? { ..._, text: B, html: void 0 } : _));
    },
    setSelectedStrokeWidth: c,
    // While a pen tool is active the "active colour" is the pen colour, so
    // hosts that drive the palette through the handle see the same thing the
    // user sees on the canvas. Other tools keep the note/shape colour.
    setActiveColor: (T) => {
      Ao(i.current) ? x(T) : p(T);
    },
    getActiveColor: () => Ao(i.current) ? s.current : a.current,
    setTool: d,
    undo: () => {
      const T = u.current.pop();
      T && (y.current.push(n.current), $(T), f(/* @__PURE__ */ new Set()), X(null), l(), z("실행 취소"));
    },
    redo: () => {
      const T = y.current.pop();
      T && (u.current.push(n.current), $(T), f(/* @__PURE__ */ new Set()), X(null), l(), z("다시 실행"));
    },
    copySelected: b.copySelected,
    pasteClipboard: b.pasteClipboard,
    deleteSelected: b.deleteSelected,
    duplicateSelected: b.duplicateSelected,
    rotateSelected: b.rotateSelected,
    group: b.group,
    ungroup: b.ungroup,
    reorderSelected: b.reorderSelected,
    addMindMapChild: O,
    addMindMapSibling: D,
    zoomBy: (T) => {
      M((B) => {
        var nt;
        const K = (nt = e.current) == null ? void 0 : nt.getBoundingClientRect(), _ = Math.min(w, Math.max(m, B.z * T));
        if (!K) return { ...B, z: _ };
        const Z = B.x + K.width / 2 / B.z, et = B.y + K.height / 2 / B.z;
        return { x: Z - K.width / 2 / _, y: et - K.height / 2 / _, z: _ };
      });
    },
    zoomTo: (T) => {
      M((B) => {
        var nt;
        const K = (nt = e.current) == null ? void 0 : nt.getBoundingClientRect(), _ = Math.min(w, Math.max(m, T));
        if (!K) return { ...B, z: _ };
        const Z = B.x + K.width / 2 / B.z, et = B.y + K.height / 2 / B.z;
        return { x: Z - K.width / 2 / _, y: et - K.height / 2 / _, z: _ };
      });
    },
    resetZoom: () => {
      M((T) => {
        var Z;
        const B = (Z = e.current) == null ? void 0 : Z.getBoundingClientRect();
        if (!B) return { ...T, z: 1 };
        const K = T.x + B.width / 2 / T.z, _ = T.y + B.height / 2 / T.z;
        return { x: K - B.width / 2, y: _ - B.height / 2, z: 1 };
      });
    },
    zoomToFit: () => {
      var ft;
      const T = n.current, B = (ft = e.current) == null ? void 0 : ft.getBoundingClientRect();
      if (T.length === 0 || !B) return;
      let K = 1 / 0, _ = 1 / 0, Z = -1 / 0, et = -1 / 0;
      for (const E of T) {
        const N = Mt(E);
        K = Math.min(K, N.minX), _ = Math.min(_, N.minY), Z = Math.max(Z, N.maxX), et = Math.max(et, N.maxY);
      }
      const nt = 80, tt = Math.min(w, Math.max(
        m,
        Math.min(B.width / (Z - K + nt * 2), B.height / (et - _ + nt * 2))
      ));
      M({
        x: (K + Z) / 2 - B.width / 2 / tt,
        y: (_ + et) / 2 - B.height / 2 / tt,
        z: tt
      });
    },
    listFrames: () => n.current.filter((T) => T.type === "frame").map((T) => ({ id: T.id, name: Oe(T) })),
    focusShape: (T) => {
      var et;
      const B = n.current.find((nt) => nt.id === T), K = (et = e.current) == null ? void 0 : et.getBoundingClientRect();
      if (!B || !K) return;
      const _ = Mt(B), Z = Ue(_, K.width, K.height, m, w);
      M({ ...Z, z: Math.min(Z.z, 1) });
    },
    autoLayout: () => El(n.current, g, () => z("자동 배치 완료")),
    exportSvg: lt,
    exportPng: () => Ve(lt),
    exportSvgForSelection: q,
    exportPngForSelection: () => Ve(q),
    getSnapshot: () => ({ version: "canvas-v1", shapes: n.current, camera: o.current }),
    isInteracting: () => ((I == null ? void 0 : I.current.kind) ?? "none") !== "none" || !!(F != null && F.current) || ((H == null ? void 0 : H.current.length) ?? 0) > 0,
    loadSnapshot: (T) => Tl(T, {
      controlled: h,
      past: u,
      future: y,
      setLocalShapes: S,
      setCamera: M,
      selectNow: f,
      setEditingId: X
    })
  }), [
    st,
    O,
    D,
    lt,
    q,
    g,
    Y,
    v,
    w,
    m,
    l,
    d,
    b,
    f,
    M,
    X,
    S,
    c,
    $,
    z,
    k,
    h
  ]);
}
function Ol(t) {
  return t.altKey || !t.ctrlKey && !t.metaKey ? null : t.code === "KeyZ" ? t.shiftKey ? "redo" : "undo" : t.code === "KeyY" ? "redo" : null;
}
function Wl(t) {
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
function _l({
  containerRef: t,
  editorRef: e,
  shapesRef: n,
  selectedRef: r,
  editingIdRef: o,
  interactionRef: i,
  applyInteraction: a,
  toolRef: s,
  past: x,
  future: p,
  textualTypes: u,
  setIsSpaceDown: y,
  setEditingId: h,
  setShapes: v,
  setAnnouncement: m,
  commit: w,
  deleteSelection: d,
  selectNow: c,
  onDirty: l,
  onToolChange: g,
  viewActionsRef: f,
  createId: b,
  selectionActions: k,
  addMindMapChild: $,
  addMindMapSibling: S
}) {
  const M = It((X, z) => {
    const Y = r.current;
    Y.size !== 0 && w((O) => O.map((D) => {
      var I;
      return Y.has(D.id) && !D.locked ? {
        ...D,
        x: D.x + X,
        y: D.y + z,
        points: (I = D.points) == null ? void 0 : I.map(([F, H]) => [F + X, H + z])
      } : D;
    }));
  }, [w, r]);
  Yt(() => {
    const X = (I) => {
      const F = I;
      return !!F && (F.tagName === "INPUT" || F.tagName === "TEXTAREA" || F.isContentEditable);
    }, z = (I) => I instanceof Element && !!I.closest("input, select, button, textarea, option, label, [data-canvas-control]"), Y = (I) => {
      var _, Z, et, nt, tt, ft, E, N, V, P, W, J, L, at, Q, bt, St;
      const F = t.current, H = document.activeElement, st = I.target instanceof Node && !!(F != null && F.contains(I.target)), lt = !!F && (H === F || F.contains(H));
      if (!st && !lt || z(I.target)) return;
      if (I.code === "Space" && !X(I.target)) {
        y(!0), I.preventDefault();
        return;
      }
      if (X(I.target)) {
        if (I.key === "Escape")
          I.preventDefault(), h(null), (_ = e.current) == null || _.blur(), (Z = t.current) == null || Z.focus();
        else if ((I.key === "Delete" || I.key === "Backspace") && !o.current) {
          const R = r.current;
          d(R) && I.preventDefault();
        }
        return;
      }
      const q = r.current, T = Ol(I);
      if (T) {
        if (I.preventDefault(), T === "redo") {
          const R = p.current.pop();
          R && (x.current.push(n.current), v(R), l(), m("다시 실행"));
        } else {
          const R = x.current.pop();
          R && (p.current.push(n.current), v(R), l(), m("실행 취소"));
        }
        c(/* @__PURE__ */ new Set());
        return;
      }
      const B = I.metaKey || I.ctrlKey;
      if (B && I.key.toLowerCase() === "c") {
        I.preventDefault(), k.copySelected();
        return;
      }
      if (B && I.key.toLowerCase() === "v") return;
      if (B && I.key.toLowerCase() === "d") {
        I.preventDefault(), k.duplicateSelected();
        return;
      }
      if (B && I.key.toLowerCase() === "g") {
        if (I.preventDefault(), I.shiftKey)
          q.size > 0 && (w((R) => R.map((wt) => q.has(wt.id) ? { ...wt, groupId: void 0 } : wt)), m("그룹 해제됨"));
        else if (q.size > 1) {
          const R = b("g");
          w((wt) => wt.map((Ot) => q.has(Ot.id) ? { ...Ot, groupId: R } : Ot)), m(`${q.size}개 그룹화됨`);
        }
        return;
      }
      if (B && I.shiftKey && I.code === "KeyL") {
        I.preventDefault(), q.size > 0 && k.toggleLocked();
        return;
      }
      if (B && I.key.toLowerCase() === "a") {
        I.preventDefault(), c(new Set(n.current.map((R) => R.id))), m(`전체 ${n.current.length}개 선택됨`);
        return;
      }
      if (I.key === "Delete" || I.key === "Backspace") {
        d(q) && I.preventDefault();
        return;
      }
      if (I.altKey && !I.metaKey && !I.ctrlKey && (I.code === "ArrowRight" || I.code === "ArrowDown")) {
        if (I.repeat) {
          I.preventDefault();
          return;
        }
        if (I.code === "ArrowRight" ? $() : S()) {
          I.preventDefault();
          return;
        }
      }
      if (I.key.startsWith("Arrow")) {
        I.preventDefault();
        const R = I.shiftKey ? 10 : 1;
        I.key === "ArrowLeft" && M(-R, 0), I.key === "ArrowRight" && M(R, 0), I.key === "ArrowUp" && M(0, -R), I.key === "ArrowDown" && M(0, R);
        return;
      }
      if (I.key === "Tab" && !o.current && n.current.length > 0) {
        I.preventDefault();
        const R = ((et = n.current.find((Qt) => q.has(Qt.id))) == null ? void 0 : et.id) ?? null, wt = Nl(n.current, R, I.shiftKey ? -1 : 1);
        if (!wt) return;
        c(/* @__PURE__ */ new Set([wt])), (tt = (nt = f == null ? void 0 : f.current) == null ? void 0 : nt.revealShape) == null || tt.call(nt, wt);
        const Ot = n.current.find((Qt) => Qt.id === wt);
        Ot && m(`${Ot.type} 선택됨: ${Oe(Ot) || "내용 없음"}`);
        return;
      }
      if ((I.metaKey || I.ctrlKey) && !I.altKey && I.code === "KeyF") {
        I.preventDefault(), (E = (ft = f == null ? void 0 : f.current) == null ? void 0 : ft.openFind) == null || E.call(ft);
        return;
      }
      if (I.altKey && !I.metaKey && !I.ctrlKey && I.code === "Digit1") {
        I.preventDefault(), (V = (N = f == null ? void 0 : f.current) == null ? void 0 : N.fitAll) == null || V.call(N);
        return;
      }
      if (I.altKey && !I.metaKey && !I.ctrlKey && I.code === "Digit2") {
        I.preventDefault(), (W = (P = f == null ? void 0 : f.current) == null ? void 0 : P.fitSelection) == null || W.call(P);
        return;
      }
      if (I.altKey && !I.metaKey && !I.ctrlKey && I.code === "Digit3") {
        I.preventDefault(), (L = (J = f == null ? void 0 : f.current) == null ? void 0 : J.zoomMax) == null || L.call(J);
        return;
      }
      if (!o.current && (I.code === "BracketRight" || I.code === "BracketLeft") && !I.metaKey && !I.ctrlKey && !I.altKey) {
        I.preventDefault(), (Q = (at = f == null ? void 0 : f.current) == null ? void 0 : at.smartZoom) == null || Q.call(at, I.code === "BracketRight" ? 1 : -1);
        return;
      }
      if (I.key === "Enter" && q.size === 1) {
        const R = n.current.find((wt) => q.has(wt.id));
        R && !R.locked && u.includes(R.type) && (I.preventDefault(), h(R.id));
        return;
      }
      if (I.key === "Escape") {
        if (i.current.kind === "connect") {
          I.preventDefault(), a({ kind: "none" });
          return;
        }
        if (o.current) {
          I.preventDefault(), h(null), (bt = e.current) == null || bt.blur(), (St = t.current) == null || St.focus(), g("select");
          return;
        }
        c(/* @__PURE__ */ new Set()), g("select");
        return;
      }
      const K = Wl(I);
      K && (I.preventDefault(), s.current = K, g(K));
    }, O = (I) => {
      const F = t.current;
      !F || !(document.activeElement === F || F.contains(document.activeElement)) || I.code === "Space" && y(!1);
    }, D = (I) => {
      const F = t.current;
      if (!F) return;
      const H = document.activeElement, st = H === F || F.contains(H), lt = I.target instanceof Node && F.contains(I.target);
      if (!st && !lt || X(I.target) || X(H) || z(I.target)) return;
      const q = yl(I.clipboardData);
      I.preventDefault(), k.pasteContent(q).then((T) => {
        T || m("붙여넣을 내용이 없습니다");
      });
    };
    return window.addEventListener("keydown", Y), window.addEventListener("keyup", O), document.addEventListener("paste", D), () => {
      window.removeEventListener("keydown", Y), window.removeEventListener("keyup", O), document.removeEventListener("paste", D);
    };
  }, [
    $,
    S,
    w,
    t,
    b,
    d,
    o,
    e,
    p,
    M,
    l,
    g,
    x,
    c,
    r,
    m,
    h,
    y,
    v,
    k,
    n,
    u,
    s
  ]);
}
function Cn(t) {
  return t.pointerType === "pen";
}
function Al() {
  return typeof navigator < "u" && navigator.maxTouchPoints > 0 ? !0 : typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(any-pointer: coarse)").matches;
}
function Hl(t, e) {
  return e && Cn(t);
}
function Bl(t, e) {
  return !t || Cn(e);
}
function we(t, e) {
  return [(t[0] - e.x) * e.z, (t[1] - e.y) * e.z];
}
function Ho(t, e, n, r, o, i) {
  if (r === "raw") {
    let u = t[t.length - 1];
    for (let y = 0; y < e.length; y++) {
      const h = e[y];
      if (t.length >= ve.maxDrawPoints) return;
      if (!(u && h[0] === u[0] && h[1] === u[1])) {
        if (t.push(h), o) {
          const v = i == null ? void 0 : i[y], m = o.length > 0 ? o[o.length - 1] : 0.5;
          o.push(v !== void 0 && Number.isFinite(v) && v > 0 ? Math.min(1, v) : m);
        }
        u = h;
      }
    }
    return;
  }
  const a = Math.max(n, 0.1), s = 0.05 / a, x = 4 / a;
  let p = t[t.length - 1];
  for (const u of e) {
    if (!p) {
      t.push(u), p = u;
      continue;
    }
    const y = u[0] - p[0], h = u[1] - p[1], v = Math.hypot(y, h);
    if (v < s) continue;
    const m = Math.max(1, Math.ceil(v / x)), w = Math.min(m, ve.maxDrawPoints - t.length);
    if (w <= 0) return;
    for (let d = 1; d <= w; d++) {
      const c = [
        p[0] + y * (d / m),
        p[1] + h * (d / m)
      ];
      t.push(c);
    }
    p = t[t.length - 1];
  }
}
function Kl(t) {
  const e = (t.points ?? []).map(([s, x]) => [s, x]);
  if (e.length === 0) return t;
  let n = e[0][0], r = e[0][1], o = n, i = r;
  for (const [s, x] of e)
    n = Math.min(n, s), r = Math.min(r, x), o = Math.max(o, s), i = Math.max(i, x);
  const a = { ...t, points: e, x: n, y: r, w: o - n, h: i - r };
  return t.pressures && t.pressures.length === e.length ? a.pressures = [...t.pressures] : delete a.pressures, a;
}
function Bo(t, e, n) {
  if (e.type !== "draw") return;
  const r = e.points ?? [];
  if (r.length === 0) return;
  const o = e.strokeWidth ?? 3, i = e.drawMode ?? "pen", a = tn(e);
  if (t.save(), t.globalAlpha = i === "highlighter" ? 0.35 : 1, t.fillStyle = a, r.length === 1 && e.inkStyle === void 0) {
    const [u, y] = we(r[0], n);
    t.beginPath(), t.arc(u, y, Math.max(vn(o, i) * n.z, 0.5), 0, Math.PI * 2), t.fill(), t.restore();
    return;
  }
  if (typeof Path2D == "function") {
    const u = vr(e);
    t.scale(n.z, n.z), t.translate(-n.x, -n.y);
    const y = new Path2D(u.d);
    u.filled ? t.fill(y) : (t.strokeStyle = a, t.lineWidth = u.width, t.lineCap = "round", t.lineJoin = "round", t.stroke(y)), t.restore();
    return;
  }
  if (r.length === 1 || e.inkStyle === "raw" && r.every(([u, y]) => u === r[0][0] && y === r[0][1])) {
    const [u, y] = we(r[0], n);
    t.beginPath(), t.arc(u, y, vn(o, i) * n.z, 0, Math.PI * 2), t.fill(), t.restore();
    return;
  }
  if (vi(e)) {
    const u = yi(r, e.pressures, o);
    if (u.length > 0) {
      t.beginPath();
      const [y, h] = we([u[0][0], u[0][1]], n);
      t.moveTo(y, h);
      for (let v = 1; v < u.length; v++) {
        const [m, w] = we([u[v][0], u[v][1]], n);
        t.lineTo(m, w);
      }
      t.closePath(), t.fill();
    }
    t.restore();
    return;
  }
  if (e.inkStyle === "raw") {
    t.beginPath();
    const u = r.map((v) => we(v, n));
    t.moveTo(u[0][0], u[0][1]);
    for (let v = 1; v < u.length - 1; v++) {
      const [m, w] = u[v], [d, c] = u[v + 1];
      t.quadraticCurveTo(m, w, (m + d) / 2, (w + c) / 2);
    }
    const [y, h] = u[u.length - 1];
    t.lineTo(y, h), t.strokeStyle = a, t.lineWidth = vn(o, i) * 2 * n.z, t.lineCap = "round", t.lineJoin = "round", t.stroke(), t.restore();
    return;
  }
  const s = gi(r, o, i);
  if (s.length === 0) {
    t.restore();
    return;
  }
  t.beginPath();
  const [x, p] = we([s[0][0], s[0][1]], n);
  t.moveTo(x, p);
  for (let u = 1; u < s.length; u++) {
    const [y, h] = we([s[u][0], s[u][1]], n);
    t.lineTo(y, h);
  }
  t.closePath(), t.fill(), t.restore();
}
function jl(t, e, n, r) {
  const o = Math.max(1, Math.min(2, r)), i = Math.max(1, Math.round(e * o)), a = Math.max(1, Math.round(n * o));
  return t.width !== i && (t.width = i), t.height !== a && (t.height = a), t.style.width = `${e}px`, t.style.height = `${n}px`, o;
}
function Xn(t, e, n, r, o = 1) {
  var s;
  if (!t) return;
  const i = (s = t.getContext) == null ? void 0 : s.call(t, "2d");
  if (!i) return;
  const a = Math.max(1, Math.min(2, o || 1));
  i.setTransform(1, 0, 0, 1, 0, 0), i.clearRect(0, 0, t.width, t.height), i.setTransform(a, 0, 0, a, 0, 0);
  for (const x of e) Bo(i, x, r);
  n && Bo(i, n, r), i.setTransform(1, 0, 0, 1, 0, 0);
}
const Rl = 400;
function Ul({
  drawing: t,
  containerRef: e,
  editorRef: n,
  pointers: r,
  interactionRef: o,
  editingIdRef: i,
  cameraRef: a,
  shapesRef: s,
  selectedRef: x,
  toolRef: p,
  penModeRef: u,
  activeColorRef: y,
  drawColorRef: h,
  drawCustomColorRef: v,
  drawStrokeWidth: m,
  drawInkStyle: w,
  eraserSettings: d,
  camera: c,
  shapes: l,
  selected: g,
  isSpaceDown: f,
  textualTypes: b,
  setShapes: k,
  setEditingId: $,
  applyInteraction: S,
  selectNow: M,
  beginHistory: X,
  cancelHistory: z,
  commit: Y,
  onToolChange: O,
  expandToGroups: D,
  toPage: I,
  createId: F,
  liveStrokeCanvasRef: H,
  activeDrawRef: st,
  pendingDrawsRef: lt,
  setIsPenMode: q
}) {
  const T = F, B = ut(null), K = (P, W) => {
    var Q;
    const J = ((Q = e.current) == null ? void 0 : Q.dataset.canvasActiveTool) === "text" ? "text" : p.current;
    if (J !== "note" && J !== "text") return;
    const L = I(P, W);
    if (J === "text") {
      const bt = new Map(s.current.map((R) => [R.id, R])), St = [...s.current].reverse().find((R) => b.includes(R.type) && Le(R, L.x, L.y, a.current.z, bt, s.current));
      if (St) {
        M(/* @__PURE__ */ new Set([St.id])), $(St.id), p.current = "select", O("select");
        return;
      }
    }
    const at = J === "note" ? { id: T(), type: "note", x: L.x - 90, y: L.y - 90, w: 180, h: 180, color: "yellow", text: "" } : { id: T(), type: "text", x: L.x, y: L.y - 22, w: 220, h: 44, text: "" };
    Y((bt) => [...bt, at]), M(/* @__PURE__ */ new Set([at.id])), $(at.id), p.current = "select", O("select");
  };
  Yt(() => {
    const P = (J) => {
      var L;
      u.current || J.target instanceof Element && J.target.closest('[role="textbox"], [data-canvas-inspector], [data-canvas-find], [data-canvas-minimap], [data-canvas-floating-bar]') || (L = e.current) != null && L.contains(J.target) && K(J.clientX, J.clientY);
    }, W = (J) => {
      var L;
      u.current && (J.target instanceof Element && J.target.closest("[data-canvas-editor]") || (J.preventDefault(), (L = window.getSelection()) == null || L.removeAllRanges()));
    };
    return window.addEventListener("click", P, !0), document.addEventListener("selectstart", W, !0), () => {
      window.removeEventListener("click", P, !0), document.removeEventListener("selectstart", W, !0);
    };
  }, [e, u]);
  const _ = () => {
    const [P, W] = [...r.current.values()], J = a.current;
    S({
      kind: "pinch",
      startDist: Math.hypot(W.x - P.x, W.y - P.y) || 1,
      startZoom: J.z,
      startMidX: (P.x + W.x) / 2,
      startMidY: (P.y + W.y) / 2,
      camX: J.x,
      camY: J.y
    });
  };
  return { onPointerDown: (P) => {
    var vt, Ie, le;
    let W = p.current;
    const J = P.target instanceof Element ? P.target : P.currentTarget, L = P.currentTarget.hasPointerCapture(P.pointerId) || J.hasPointerCapture(P.pointerId);
    if (!u.current && Hl(P, L || Al()) && (z(), r.current.clear(), st.current = null, Xn(
      H.current,
      lt.current,
      null,
      a.current,
      window.devicePixelRatio || 1
    ), S({ kind: "none" }), W !== "draw" && W !== "highlighter" && W !== "eraser" && (W = "draw", p.current = "draw", O("draw")), q(!0)), u.current && P.pointerType === "touch") {
      if (P.cancelable && P.preventDefault(), o.current.kind !== "none") return;
      r.current.set(P.pointerId, { x: P.clientX, y: P.clientY });
      try {
        P.currentTarget.setPointerCapture(P.pointerId);
      } catch {
      }
      r.current.size === 2 && _();
      return;
    }
    if (!Bl(u.current, P)) {
      P.cancelable && P.preventDefault();
      return;
    }
    Cn(P) && o.current.kind === "drawing" && t.finish(), u.current && Cn(P) && (o.current.kind === "none" || o.current.kind === "pinch") && (r.current.clear(), S({ kind: "none" }));
    const at = P.target instanceof Element ? P.target : null, Q = !!(at != null && at.closest("[data-canvas-editor]")) && i.current !== null;
    r.current.set(P.pointerId, { x: P.clientX, y: P.clientY });
    const bt = o.current;
    if (bt.kind === "drawing" && bt.pointerId !== P.pointerId) {
      r.current.delete(P.pointerId);
      return;
    }
    !Q && P.cancelable && P.preventDefault();
    const St = P.currentTarget;
    try {
      St.setPointerCapture(P.pointerId);
    } catch {
    }
    if (r.current.size === 2) {
      _();
      return;
    }
    if (r.current.size > 2) return;
    if (P.button === 1 || f || W === "hand" || P.button === 0 && W === "select" && P.altKey) {
      S({ kind: "pan", startX: P.clientX, startY: P.clientY, camX: c.x, camY: c.y });
      return;
    }
    if (P.button !== 0) return;
    const R = I(P.clientX, P.clientY), wt = x.current;
    if (Q || ($(null), (vt = n.current) == null || vt.blur(), (Ie = e.current) == null || Ie.focus()), W === "draw" || W === "highlighter") {
      const Ct = new Map(l.map((Nt) => [Nt.id, Nt])), Tt = [...l].reverse().find((Nt) => Nt.type === "note" && Le(Nt, R.x, R.y, c.z, Ct, l)), At = {
        id: T(),
        type: "draw",
        x: R.x,
        y: R.y,
        w: 0,
        h: 0,
        points: [[R.x, R.y]],
        color: h.current,
        ...v.current ? { strokeColor: v.current } : {},
        strokeWidth: m,
        inkStyle: w,
        drawMode: W === "highlighter" ? "highlighter" : "pen",
        ...Tt ? { parentId: Tt.id } : {},
        // Real stylus pressure shapes raw pen ink. Mouse, touch and the
        // highlighter keep an even width, as does smoothed ink.
        ...P.pointerType === "pen" && P.pressure > 0 && w === "raw" && W === "draw" ? { pressures: [Math.min(1, P.pressure)] } : {}
      };
      t.start(At, P);
      return;
    }
    if (W === "arrow" || W === "frame" || Da.includes(W)) {
      const Ct = W, Tt = W === "arrow" ? { id: T(), type: "arrow", x: R.x, y: R.y, w: 0, h: 0, color: y.current } : W === "frame" ? { id: T(), type: "frame", x: R.x, y: R.y, w: 0, h: 0, text: "프레임" } : { id: T(), type: Ct, x: R.x, y: R.y, w: 0, h: 0, color: y.current, text: "" };
      X(), k((At) => [...At, Tt]), S({ kind: "creating", id: Tt.id, startX: R.x, startY: R.y });
      return;
    }
    if (W === "note" || W === "text") {
      K(P.clientX, P.clientY);
      return;
    }
    if (W === "eraser") {
      X();
      const Ct = d ?? Pe, Tt = zr[Ct.size] ?? Mi, At = { inkOnly: Ct.inkOnly, wholeStroke: Ct.wholeStroke };
      k((Nt) => tc(Nt, R.x, R.y, Tt, c.z, At)), S({ kind: "erasing", lastX: R.x, lastY: R.y, radius: Tt, ...At });
      return;
    }
    if (W === "lasso") {
      B.current = null, S({
        kind: "lasso",
        points: [{ x: R.x, y: R.y }],
        baseSelection: [...wt],
        additive: P.shiftKey
      });
      return;
    }
    const Ot = new Map(l.map((Ct) => [Ct.id, Ct])), Qt = i.current ? l.find((Ct) => Ct.id === i.current) : void 0, zt = Q && Qt ? Qt : [...l].reverse().find((Ct) => Le(Ct, R.x, R.y, c.z, Ot, l));
    if (!zt)
      B.current = null;
    else {
      const Ct = Date.now(), Tt = !P.shiftKey && b.includes(zt.type) && ((le = B.current) == null ? void 0 : le.id) === zt.id && Ct - B.current.time < Rl, At = Tt && !zt.locked ? zt.id : void 0;
      B.current = Tt ? null : { id: zt.id, time: Ct };
      const Nt = P.shiftKey ? new Set(wt).add(zt.id) : wt.has(zt.id) ? wt : /* @__PURE__ */ new Set([zt.id]), ae = D(Nt);
      M(ae);
      const Ht = /* @__PURE__ */ new Map(), Ce = new Set(l.filter(($t) => !$t.locked).map(($t) => $t.id));
      for (const $t of l) {
        if ($t.locked) continue;
        const Rt = $t.parentId !== void 0 && ae.has($t.parentId) && Ce.has($t.parentId);
        (ae.has($t.id) || Rt) && Ht.set($t.id, $t);
      }
      for (const $t of l) {
        if ($t.type !== "frame" || $t.locked || !ae.has($t.id)) continue;
        const Rt = Mt($t);
        for (const Ut of l) {
          if (Ut.id === $t.id || Ut.locked || Ht.has(Ut.id)) continue;
          const ue = qt(Ut);
          ue.x >= Rt.minX && ue.x <= Rt.maxX && ue.y >= Rt.minY && ue.y <= Rt.maxY && Ht.set(Ut.id, Ut);
        }
      }
      if (Ht.size === 0) return;
      X(), S({ kind: "move", startX: R.x, startY: R.y, origin: Ht, editOnReleaseId: At });
      return;
    }
    P.shiftKey || M(/* @__PURE__ */ new Set()), S({
      kind: "marquee",
      startX: R.x,
      startY: R.y,
      curX: R.x,
      curY: R.y,
      screenStartX: P.clientX,
      screenStartY: P.clientY
    });
  }, onResizeHandleDown: (P, W, J) => {
    W.locked || (P.stopPropagation(), r.current.set(P.pointerId, { x: P.clientX, y: P.clientY }), X(), S({ kind: "resize", id: W.id, handle: J, start: W }));
  }, onRotateHandleDown: (P, W) => {
    if (P.stopPropagation(), W.locked) return;
    r.current.set(P.pointerId, { x: P.clientX, y: P.clientY });
    const J = I(P.clientX, P.clientY), L = qt(W);
    X(), S({
      kind: "rotate",
      id: W.id,
      startAngle: Math.atan2(J.y - L.y, J.x - L.x),
      startRotation: W.rotation ?? 0
    });
  }, onSelectionRotateHandleDown: (P) => {
    P.stopPropagation(), P.cancelable && P.preventDefault();
    const W = s.current, J = [...x.current].filter((Q) => W.some((bt) => bt.id === Q && !bt.locked)), L = Oi(W, new Set(J));
    if (!L) return;
    r.current.set(P.pointerId, { x: P.clientX, y: P.clientY });
    try {
      P.currentTarget.setPointerCapture(P.pointerId);
    } catch {
    }
    const at = I(P.clientX, P.clientY);
    X(), S({ kind: "rotate-selection", ids: J, pivot: L, startAngle: Math.atan2(at.y - L.y, at.x - L.x), start: W });
  }, onConnectHandleDown: (P, W) => {
    P.stopPropagation(), r.current.set(P.pointerId, { x: P.clientX, y: P.clientY });
    const J = I(P.clientX, P.clientY);
    S({ kind: "connect", fromId: W.id, toX: J.x, toY: J.y, hoverId: null });
  }, onBendHandleDown: (P, W) => {
    P.stopPropagation(), !W.locked && (r.current.set(P.pointerId, { x: P.clientX, y: P.clientY }), X(), S({ kind: "bend", id: W.id }));
  }, onOrthogonalSegmentHandleDown: (P, W, J) => {
    P.stopPropagation(), r.current.set(P.pointerId, { x: P.clientX, y: P.clientY }), !W.locked && (X(), S({ kind: "orthogonal-segment", id: W.id, segmentIndex: J }));
  }, onArrowEndpointDown: (P, W, J) => {
    P.stopPropagation(), !W.locked && (r.current.set(P.pointerId, { x: P.clientX, y: P.clientY }), X(), S({ kind: "arrow-endpoint", id: W.id, endpoint: J, hoverId: null }));
  } };
}
function Gl({
  pointers: t,
  interactionRef: e,
  cameraRef: n,
  toPage: r,
  shapesRef: o,
  setShapes: i,
  setEditingId: a,
  setEraserPos: s,
  setGuides: x,
  setAnnouncement: p,
  applyInteraction: u,
  selectNow: y,
  expandToGroups: h,
  endHistory: v,
  commit: m,
  onToolChange: w,
  createId: d,
  drawing: c
}) {
  const l = d;
  Yt(() => {
    const g = (f) => {
      var k, $;
      if (!t.current.delete(f.pointerId)) return;
      try {
        ($ = (k = f.target) == null ? void 0 : k.releasePointerCapture) == null || $.call(k, f.pointerId);
      } catch {
      }
      const b = e.current;
      if (b.kind !== "none") {
        if (b.kind === "pinch") {
          t.current.size < 2 && u({ kind: "none" });
          return;
        }
        if (x([]), b.kind === "lasso") {
          if (f.type === "pointerup") {
            const S = r(f.clientX, f.clientY), M = b.points[b.points.length - 1], X = M && Math.hypot(S.x - M.x, S.y - M.y) > 1e-9 ? [...b.points, S] : b.points, z = X.length >= 3 ? o.current.filter((O) => !O.locked && Us(qt(O), X)).map((O) => O.id) : [], Y = b.additive ? b.baseSelection : [];
            y(h(/* @__PURE__ */ new Set([...Y, ...z]))), p(z.length > 0 ? `${z.length}개 올가미 선택됨` : "올가미 안에 선택할 항목이 없습니다");
          }
          u({ kind: "none" });
          return;
        }
        if (b.kind === "erasing") {
          if (f.type === "pointerup") {
            const S = r(f.clientX, f.clientY);
            i((M) => Yr(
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
          const X = { x: b.toX, y: b.toY }, z = qt(M);
          if (!b.hoverId && Math.hypot(X.x - z.x, X.y - z.y) < 30) return;
          const Y = [];
          let O = b.hoverId, D = null;
          if (!O) {
            const F = Pr(
              M,
              { x: X.x - Math.abs(M.w) / 2, y: X.y - Math.abs(M.h) / 2 },
              l()
            );
            Y.push(F), D = F, O = F.id;
          }
          const I = Er(M.id, O, l());
          Y.push(I), m((F) => [...F, ...Y]), D ? (y(/* @__PURE__ */ new Set([D.id])), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (H) => {
            H();
          })(() => a(D.type === "image" ? null : D.id)), p("개체 생성 및 연결됨")) : (y(/* @__PURE__ */ new Set([I.id])), typeof requestAnimationFrame == "function" ? requestAnimationFrame(() => a(I.id)) : a(I.id), p("연결 생성됨"));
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
            const X = Math.abs(M.w) < 4 && Math.abs(M.h) < 4 ? {
              ...M,
              w: M.type === "arrow" ? 200 : M.type === "frame" ? 480 : 180,
              h: M.type === "arrow" ? 0 : M.type === "frame" ? 320 : 120
            } : M;
            if (X.type === "arrow") return X;
            const z = jt(X);
            return { ...X, x: z.minX, y: z.minY, w: z.maxX - z.minX, h: z.maxY - z.minY };
          })), v(), y(/* @__PURE__ */ new Set([b.id])), w("select"), u({ kind: "none" });
          return;
        }
        if ((b.kind === "move" || b.kind === "resize" || b.kind === "rotate" || b.kind === "rotate-selection" || b.kind === "orthogonal-segment" || b.kind === "arrow-endpoint") && v(), b.kind === "move" && b.editOnReleaseId && f.type === "pointerup") {
          const S = r(f.clientX, f.clientY);
          Math.hypot(S.x - b.startX, S.y - b.startY) * n.current.z <= cc && a(b.editOnReleaseId);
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
    x,
    s,
    i,
    o,
    r,
    m
  ]);
}
function Tr() {
  return typeof navigator > "u" ? !1 : /iPad|iPhone|iPod/.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
}
function Sr(t) {
  let e = [];
  if (!Tr() && typeof t.getCoalescedEvents == "function")
    try {
      e = t.getCoalescedEvents();
    } catch {
    }
  return [...e, t].filter((n) => Number.isFinite(n.clientX) && Number.isFinite(n.clientY));
}
function Vl({
  objectSnapEnabled: t,
  containerRef: e,
  pointers: n,
  interactionRef: r,
  cameraRef: o,
  shapesRef: i,
  setCamera: a,
  setShapes: s,
  setEraserPos: x,
  setGuides: p,
  applyInteraction: u,
  selectNow: y,
  expandToGroups: h,
  toPage: v,
  drawing: m
}) {
  Yt(() => {
    const w = (d) => {
      var f, b;
      if (!n.current.has(d.pointerId)) return;
      n.current.set(d.pointerId, { x: d.clientX, y: d.clientY });
      const c = r.current;
      if (c.kind === "none") return;
      const l = o.current;
      if (c.kind === "pinch") {
        if (n.current.size < 2) return;
        const [k, $] = [...n.current.values()], S = Math.hypot($.x - k.x, $.y - k.y) || 1, M = (k.x + $.x) / 2, X = (k.y + $.y) / 2, z = (f = e.current) == null ? void 0 : f.getBoundingClientRect();
        if (!z) return;
        const Y = Math.min(sc, Math.max(ac, c.startZoom * (S / c.startDist))), O = c.camX + (c.startMidX - z.left) / c.startZoom, D = c.camY + (c.startMidY - z.top) / c.startZoom;
        a({ x: O - (M - z.left) / Y, y: D - (X - z.top) / Y, z: Y });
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
        const k = Sr(d).map((M) => v(M.clientX, M.clientY)), $ = [{ x: c.lastX, y: c.lastY }, ...k];
        s((M) => {
          let X = M;
          for (let z = 1; z < $.length; z++)
            X = Yr(X, $[z - 1], $[z], c.radius, l.z, c);
          return X;
        });
        const S = k.at(-1);
        S && (x(S), u({ ...c, lastX: S.x, lastY: S.y }));
        return;
      }
      if (c.kind === "connect") {
        const k = i.current, $ = new Map(k.map((M) => [M.id, M])), S = [...k].reverse().find((M) => M.id !== c.fromId && Sn.includes(M.type) && Le(M, g.x, g.y, l.z, $, k));
        u({ ...c, toX: g.x, toY: g.y, hoverId: (S == null ? void 0 : S.id) ?? null });
        return;
      }
      if (c.kind === "bend") {
        const k = i.current, $ = k.find((I) => I.id === c.id);
        if (!$) return;
        const S = Jt($, new Map(k.map((I) => [I.id, I])), k), M = S.end.x - S.start.x, X = S.end.y - S.start.y, z = Math.hypot(M, X) || 1, Y = (S.start.x + S.end.x) / 2, O = (S.start.y + S.end.y) / 2, D = (g.x - Y) * (-X / z) + (g.y - O) * (M / z);
        s((I) => I.map((F) => F.id === c.id ? { ...F, bend: D } : F));
        return;
      }
      if (c.kind === "orthogonal-segment") {
        const k = i.current, $ = k.find((D) => D.id === c.id);
        if (!$) return;
        const S = Jt($, new Map(k.map((D) => [D.id, D])), k), M = S.routing === "orthogonal" ? S.pathPoints : void 0;
        if (!M || M.length < 2) return;
        const X = M[c.segmentIndex], z = M[c.segmentIndex + 1];
        if (!X || !z) return;
        const Y = X.x === z.x ? g.x : g.y, O = Ms(M, c.segmentIndex, Y);
        s((D) => D.map((I) => I.id === c.id ? { ...I, routing: "orthogonal", orthogonalVariant: void 0, orthogonalWaypoints: O.slice(1, -1).map((F) => ({ x: F.x, y: F.y })) } : I));
        return;
      }
      if (c.kind === "arrow-endpoint") {
        const k = i.current, $ = k.find((O) => O.id === c.id);
        if (!$) return;
        const S = new Map(k.map((O) => [O.id, O])), M = Jt($, S, k), X = c.endpoint === "start" ? M.end : M.start, z = [...k].reverse().find((O) => O.id !== $.id && Sn.includes(O.type) && Le(O, g.x, g.y, l.z, S, k)), Y = z ? $e(z, X.x, X.y) : { x: g.x, y: g.y };
        u({ ...c, hoverId: (z == null ? void 0 : z.id) ?? null }), s((O) => O.map((D) => {
          if (D.id !== $.id) return D;
          const I = c.endpoint === "start" ? Y : X, F = c.endpoint === "end" ? Y : X;
          return {
            ...D,
            x: I.x,
            y: I.y,
            w: F.x - I.x,
            h: F.y - I.y,
            fromId: c.endpoint === "start" ? z == null ? void 0 : z.id : D.fromId,
            toId: c.endpoint === "end" ? z == null ? void 0 : z.id : D.toId
          };
        }));
        return;
      }
      if (c.kind === "marquee") {
        u({ ...c, curX: g.x, curY: g.y });
        const k = Math.min(c.startX, g.x), $ = Math.max(c.startX, g.x), S = Math.min(c.startY, g.y), M = Math.max(c.startY, g.y), X = Math.min(c.screenStartX, d.clientX), z = Math.max(c.screenStartX, d.clientX), Y = Math.min(c.screenStartY, d.clientY), O = Math.max(c.screenStartY, d.clientY), D = /* @__PURE__ */ new Map();
        (b = e.current) == null || b.querySelectorAll("[data-canvas-shape-id]").forEach((F) => {
          const H = F.dataset.canvasShapeId;
          H && D.set(H, F.getBoundingClientRect());
        });
        const I = i.current.filter((F) => {
          if (F.locked) return !1;
          const H = D.get(F.id);
          if (H)
            return H.right >= X && H.left <= z && H.bottom >= Y && H.top <= O;
          const st = Mt(F);
          return st.maxX >= k && st.minX <= $ && st.maxY >= S && st.minY <= M;
        }).map((F) => F.id);
        y(h(new Set(I)));
        return;
      }
      if (c.kind === "lasso") {
        const k = 2 / Math.max(l.z, 0.1);
        let $ = c.points;
        for (const S of Sr(d)) {
          const M = v(S.clientX, S.clientY), X = $[$.length - 1];
          (!X || Math.hypot(M.x - X.x, M.y - X.y) >= k) && ($ = [...$, M]);
        }
        $ !== c.points && u({ ...c, points: $ });
        return;
      }
      if (c.kind === "move") {
        let k = g.x - c.startX, $ = g.y - c.startY;
        const S = c.origin;
        if (t) {
          const M = (() => {
            let Y = 1 / 0, O = 1 / 0, D = -1 / 0, I = -1 / 0;
            return S.forEach((F) => {
              const H = Mt({ ...F, x: F.x + k, y: F.y + $ });
              Y = Math.min(Y, H.minX), O = Math.min(O, H.minY), D = Math.max(D, H.maxX), I = Math.max(I, H.maxY);
            }), { minX: Y, minY: O, maxX: D, maxY: I };
          })(), X = i.current.filter((Y) => !S.has(Y.id)), z = ec(M, X, l.z);
          k += z.dx, $ += z.dy, p(z.guides);
        } else
          p([]);
        s((M) => M.map((X) => {
          var Y;
          const z = S.get(X.id);
          return z ? {
            ...X,
            x: z.x + k,
            y: z.y + $,
            points: (Y = z.points) == null ? void 0 : Y.map(([O, D]) => [O + k, D + $]),
            ...z.type === "arrow" && z.orthogonalWaypoints ? { orthogonalWaypoints: z.orthogonalWaypoints.map((O) => ({ x: O.x + k, y: O.y + $ })) } : {}
          } : X;
        }));
        return;
      }
      if (c.kind === "drawing") {
        if (c.pointerId !== d.pointerId) return;
        m.move(d);
        return;
      }
      if (c.kind === "creating") {
        s((k) => k.map(($) => $.id === c.id ? { ...$, w: g.x - c.startX, h: g.y - c.startY } : $));
        return;
      }
      if (c.kind === "rotate") {
        const k = i.current.find((X) => X.id === c.id);
        if (!k) return;
        const $ = qt(k), S = Math.atan2(g.y - $.y, g.x - $.x);
        let M = c.startRotation + (S - c.startAngle);
        d.shiftKey && (M = Math.round(M / (Math.PI / 12)) * (Math.PI / 12)), s((X) => X.map((z) => z.id === c.id ? { ...z, rotation: M } : z));
        return;
      }
      if (c.kind === "rotate-selection") {
        const { pivot: k } = c;
        let $ = Math.atan2(g.y - k.y, g.x - k.x) - c.startAngle;
        d.shiftKey && ($ = Math.round($ / (Math.PI / 12)) * (Math.PI / 12));
        const S = new Set(c.ids), M = new Map(Mr(c.start, S, $, k).filter((X, z) => X !== c.start[z]).map((X) => [X.id, X]));
        s((X) => X.map((z) => M.get(z.id) ?? z));
        return;
      }
      if (c.kind === "resize") {
        const { start: k, handle: $ } = c, S = kn(k, g.x, g.y);
        s((M) => M.map((X) => {
          if (X.id !== k.id) return X;
          let { x: z, y: Y, w: O, h: D } = k;
          if ($.includes("e") && (O = Math.max(20, S.x - k.x)), $.includes("s") && (D = Math.max(20, S.y - k.y)), $.includes("w")) {
            const I = k.x + k.w;
            z = Math.min(S.x, I - 20), O = I - z;
          }
          if ($.includes("n")) {
            const I = k.y + k.h;
            Y = Math.min(S.y, I - 20), D = I - Y;
          }
          return { ...X, x: z, y: Y, w: O, h: D, manualSize: X.type === "text" ? !0 : X.manualSize };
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
    m,
    h,
    r,
    t,
    n,
    y,
    i,
    v
  ]);
}
function ql(t) {
  Vl(t), Gl(t);
}
const Zl = Math.PI * 2;
function Qe(t, e) {
  return Math.hypot(t[0] - e[0], t[1] - e[1]);
}
function Jl(t) {
  let e = 0;
  for (let n = 1; n < t.length; n++) e += Qe(t[n - 1], t[n]);
  return e;
}
function Lr(t, e, n) {
  const r = n[0] - e[0], o = n[1] - e[1], i = r * r + o * o;
  if (i === 0) return Qe(t, e);
  const a = Math.max(0, Math.min(1, ((t[0] - e[0]) * r + (t[1] - e[1]) * o) / i));
  return Math.hypot(t[0] - (e[0] + a * r), t[1] - (e[1] + a * o));
}
function $r(t, e) {
  if (t.length < 3) return [...t];
  let n = 0, r = 0;
  for (let a = 1; a < t.length - 1; a++) {
    const s = Lr(t[a], t[0], t[t.length - 1]);
    s > n && (n = s, r = a);
  }
  if (n <= e) return [t[0], t[t.length - 1]];
  const o = $r(t.slice(0, r + 1), e), i = $r(t.slice(r), e);
  return [...o.slice(0, -1), ...i];
}
function Ko(t, e) {
  let n = 0;
  for (const r of t) {
    let o = 1 / 0;
    for (let i = 0; i < e.length; i++)
      o = Math.min(o, Lr(r, e[i], e[(i + 1) % e.length]));
    n += o;
  }
  return n / t.length;
}
function hr(t, e) {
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
function jo(t, e, n, r, o) {
  const i = [];
  for (let a = 0; a <= o; a++) {
    const s = a / o * Zl;
    i.push([t + n * Math.cos(s), e + r * Math.sin(s)]);
  }
  return i;
}
function Ql(t, e = 24) {
  const n = [];
  for (const S of t) {
    const M = n[n.length - 1];
    (!M || Qe(M, S) > 0.01) && n.push(S);
  }
  if (n.length < 2) return null;
  let r = 1 / 0, o = 1 / 0, i = -1 / 0, a = -1 / 0;
  for (const [S, M] of n)
    r = Math.min(r, S), o = Math.min(o, M), i = Math.max(i, S), a = Math.max(a, M);
  const s = i - r, x = a - o, p = Math.hypot(s, x);
  if (p < e) return null;
  const u = n[0], y = n[n.length - 1], h = Jl(n), v = Qe(u, y);
  if (v >= p * 0.8 && Math.max(...n.map((M) => Lr(M, u, y))) <= Math.max(3, v * 0.07) && h <= v * 1.15)
    return { kind: "line", points: [[u[0], u[1]], [y[0], y[1]]] };
  if (v > Math.max(p * 0.25, 12) || n.length < 8) return null;
  const m = (r + i) / 2, w = (o + a) / 2, d = Math.max(s / 2, 1), c = Math.max(x / 2, 1);
  let l = 0;
  for (const [S, M] of n) {
    const X = Math.hypot((S - m) / d, (M - w) / c);
    l += Math.abs(X - 1) * Math.min(d, c);
  }
  l /= n.length;
  const g = [...n.slice(0, -1), u], f = $r(g, p * 0.09).slice(0, -1), b = f.length, k = b >= 3 ? Ko(n, f) : 1 / 0, $ = Math.max(2, p / 60);
  if (b >= 3 && b <= 6 && k < l * 0.8 && k <= p * 0.05) {
    if (b === 4) {
      const S = [[r, o], [i, o], [i, a], [r, a]];
      return Ko(n, S) <= p * 0.06 ? { kind: "rectangle", points: hr(S, $) } : { kind: "rectangle", points: hr(f, $) };
    }
    return { kind: b === 3 ? "triangle" : "polygon", points: hr(f, $) };
  }
  if (l <= Math.min(d, c) * 0.18 + 2) {
    const S = Math.abs(d - c) <= Math.max(d, c) * 0.15, M = (d + c) / 2;
    return S ? { kind: "circle", points: jo(m, w, M, M, 72) } : { kind: "ellipse", points: jo(m, w, d, c, 72) };
  }
  return null;
}
const tu = 550, eu = 6, nu = 28;
function ru(t) {
  const e = ut(t);
  e.current = t;
  const n = ut([]), r = ut([]), o = ut(null), i = ut(null), a = ut(null), s = ut(null), x = oe(() => {
    const p = () => {
      s.current !== null && clearTimeout(s.current), s.current = null;
    }, u = () => {
      var k;
      s.current = null;
      const c = e.current, l = a.current, g = c.activeDrawRef.current;
      if (!c.holdToShape || !l || l.snapped || (g == null ? void 0 : g.id) !== l.shapeId || !g.points) return;
      v(), m();
      const f = Math.max(c.cameraRef.current.z, 0.1), b = Ql(g.points, nu / f);
      if (b) {
        if (l.snapped = !0, g.pressures && g.pressures.length > 0) {
          const $ = g.pressures.reduce((S, M) => S + M, 0) / g.pressures.length;
          g.pressures = b.points.map(() => $);
        }
        g.points = b.points, h(), (k = c.onShapeRecognized) == null || k.call(c, b.kind);
      }
    }, y = (c, l) => {
      const g = a.current;
      !e.current.holdToShape || !g || g.snapped || g.anchor && Math.hypot(c - g.anchor.x, l - g.anchor.y) <= eu || (g.anchor = { x: c, y: l }, p(), s.current = setTimeout(u, tu));
    }, h = () => {
      const c = e.current;
      Xn(
        c.liveStrokeCanvasRef.current,
        c.pendingDrawsRef.current,
        c.activeDrawRef.current,
        c.cameraRef.current,
        window.devicePixelRatio || 1
      );
    }, v = () => {
      o.current !== null && cancelAnimationFrame(o.current), o.current = null;
    }, m = () => {
      var b;
      const c = e.current, l = c.activeDrawRef.current, g = n.current.splice(0), f = r.current.splice(0);
      (l == null ? void 0 : l.id) === ((b = a.current) == null ? void 0 : b.shapeId) && (l != null && l.points) && Ho(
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
            if (Tr()) return;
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
            for (const b of Sr(c)) {
              const k = l.toPage(b.clientX, b.clientY);
              n.current.push([k.x, k.y]), r.current.push(b.pointerType === "pen" && b.pressure > 0 ? b.pressure : Number.NaN);
            }
            Number.isFinite(c.clientX) && Number.isFinite(c.clientY) && y(c.clientX, c.clientY), o.current === null && (o.current = requestAnimationFrame(() => {
              o.current = null, m(), h();
            }));
          }
        }
      },
      finish: (c, l = !1) => {
        const g = a.current;
        if (c && (g == null ? void 0 : g.pointerId) !== c.pointerId) return;
        const f = e.current;
        p(), v(), g != null && g.snapped && (n.current = []), g != null && g.snapped && (r.current = []), m();
        const b = f.activeDrawRef.current;
        if (g && (b == null ? void 0 : b.id) === g.shapeId && b.points) {
          if (!g.snapped && (c == null ? void 0 : c.type) === "pointerup" && Number.isFinite(c.clientX) && Number.isFinite(c.clientY)) {
            const k = f.toPage(c.clientX, c.clientY);
            Ho(
              b.points,
              [[k.x, k.y]],
              f.cameraRef.current.z,
              b.type === "draw" ? b.inkStyle : void 0,
              b.pressures,
              [Number.NaN]
            );
          }
          f.pendingDrawsRef.current.push(Kl(b)), f.activeDrawRef.current = null, f.pointers.current.delete(g.pointerId), f.interactionRef.current.kind === "drawing" && f.applyInteraction({ kind: "none" }), h();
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
  return Yt(() => {
    const p = t.containerRef.current, u = (m) => {
      m.target === p && e.current.pointers.current.has(m.pointerId) && !(p != null && p.hasPointerCapture(m.pointerId)) && x.finish(m);
    }, y = () => {
      x.finish(void 0, !0);
      const m = e.current;
      m.interactionRef.current.kind === "pinch" && m.applyInteraction({ kind: "none" }), m.interactionRef.current.kind === "none" && m.pointers.current.clear();
    }, h = () => {
      document.visibilityState === "hidden" && y();
    }, v = (m) => {
      m.key === "Escape" && a.current && m.target instanceof Node && (p != null && p.contains(m.target)) && (m.preventDefault(), x.cancel());
    };
    return window.addEventListener("pointerrawupdate", x.move), window.addEventListener("blur", y), window.addEventListener("keydown", v), document.addEventListener("visibilitychange", h), p == null || p.addEventListener("lostpointercapture", u), () => {
      window.removeEventListener("pointerrawupdate", x.move), window.removeEventListener("blur", y), window.removeEventListener("keydown", v), document.removeEventListener("visibilitychange", h), p == null || p.removeEventListener("lostpointercapture", u), o.current !== null && cancelAnimationFrame(o.current), i.current !== null && cancelAnimationFrame(i.current), s.current !== null && clearTimeout(s.current), s.current = null, o.current = null, i.current = null, n.current = [], a.current = null;
    };
  }, [x, t.containerRef]), x;
}
function ou({ containerRef: t, penModeRef: e, toolRef: n }) {
  Yt(() => {
    const r = t.current;
    if (!r) return;
    const o = r.ownerDocument, i = o.defaultView, a = /* @__PURE__ */ new Set(), s = (u) => {
      const y = Array.from(u.changedTouches), h = u.type !== "touchstart" && y.some((l) => a.has(l.identifier));
      if (u.type !== "touchstart")
        for (const l of y) a.delete(l.identifier);
      if (u.type === "touchcancel") return;
      const v = u.target instanceof Element ? u.target : null;
      if (v != null && v.closest("button, input, textarea, select, a, [data-canvas-inspector], [data-canvas-pen-palette]")) return;
      const m = n.current, w = m === "draw" || m === "highlighter" || m === "eraser", d = y.some((l) => l.touchType === "stylus"), c = u.type === "touchstart" && Tr() && m !== "note" && m !== "text" && !(v != null && v.closest('[contenteditable="true"]')) && y.some((l) => {
        const g = l.radiusX || 0;
        return l.clientX - g < 10 || l.clientX + g > ((i == null ? void 0 : i.innerWidth) ?? 1 / 0) - 10;
      });
      if (!(!h && !e.current && !w && !d && !c)) {
        if (u.type === "touchstart")
          for (const l of y)
            Number.isFinite(l.identifier) && a.add(l.identifier);
        u.cancelable && u.preventDefault();
      }
    }, x = (u) => {
      const y = u.target instanceof Node && r.contains(u.target), h = o.activeElement && r.contains(o.activeElement);
      (y || h) && u.cancelable && u.preventDefault();
    }, p = { passive: !1, capture: !0 };
    for (const u of ["touchstart", "touchend", "touchcancel"])
      r.addEventListener(u, s, p);
    for (const u of ["gesturestart", "gesturechange", "gestureend"])
      o.addEventListener(u, x, p);
    return () => {
      for (const u of ["touchstart", "touchend", "touchcancel"])
        r.removeEventListener(u, s, !0);
      for (const u of ["gesturestart", "gesturechange", "gestureend"])
        o.removeEventListener(u, x, !0);
    };
  }, [t, e, n]);
}
const iu = {
  line: "직선",
  circle: "원",
  ellipse: "타원",
  triangle: "삼각형",
  rectangle: "사각형",
  polygon: "다각형"
};
function au({
  containerRef: t,
  editorRef: e,
  pointers: n,
  interactionRef: r,
  editingIdRef: o,
  cameraRef: i,
  shapesRef: a,
  selectedRef: s,
  toolRef: x,
  penModeRef: p,
  activeColorRef: u,
  drawColorRef: y,
  drawCustomColorRef: h,
  drawStrokeWidth: v,
  drawInkStyle: m,
  eraserSettings: w,
  holdToShape: d = !1,
  objectSnapEnabled: c,
  camera: l,
  shapes: g,
  selected: f,
  isSpaceDown: b,
  textualTypes: k,
  setCamera: $,
  setShapes: S,
  setEditingId: M,
  setEraserPos: X,
  setGuides: z,
  setAnnouncement: Y,
  applyInteraction: O,
  selectNow: D,
  beginHistory: I,
  endHistory: F,
  cancelHistory: H,
  commit: st,
  onToolChange: lt,
  expandToGroups: q,
  toPage: T,
  createId: B,
  liveStrokeCanvasRef: K,
  activeDrawRef: _,
  pendingDrawsRef: Z,
  queuedDrawIdsRef: et,
  commitDrawBatch: nt,
  setIsPenMode: tt
}) {
  ou({ containerRef: t, penModeRef: p, toolRef: x });
  const ft = ru({
    containerRef: t,
    pointers: n,
    interactionRef: r,
    cameraRef: i,
    toPage: T,
    applyInteraction: O,
    liveStrokeCanvasRef: K,
    activeDrawRef: _,
    pendingDrawsRef: Z,
    queuedDrawIdsRef: et,
    commitDrawBatch: nt,
    holdToShape: d,
    onShapeRecognized: (N) => Y(`도형으로 바꿈: ${iu[N]}`)
  }), E = Ul({
    drawing: ft,
    containerRef: t,
    editorRef: e,
    pointers: n,
    interactionRef: r,
    editingIdRef: o,
    cameraRef: i,
    shapesRef: a,
    selectedRef: s,
    toolRef: x,
    penModeRef: p,
    activeColorRef: u,
    drawColorRef: y,
    drawCustomColorRef: h,
    drawStrokeWidth: v,
    drawInkStyle: m,
    eraserSettings: w,
    camera: l,
    shapes: g,
    selected: f,
    isSpaceDown: b,
    textualTypes: k,
    setShapes: S,
    setEditingId: M,
    applyInteraction: O,
    selectNow: D,
    beginHistory: I,
    cancelHistory: H,
    commit: st,
    onToolChange: lt,
    expandToGroups: q,
    toPage: T,
    createId: B,
    liveStrokeCanvasRef: K,
    activeDrawRef: _,
    pendingDrawsRef: Z,
    setIsPenMode: tt
  });
  return ql({
    objectSnapEnabled: c,
    drawing: ft,
    containerRef: t,
    pointers: n,
    interactionRef: r,
    cameraRef: i,
    shapesRef: a,
    setCamera: $,
    setShapes: S,
    setEditingId: M,
    setEraserPos: X,
    setGuides: z,
    setAnnouncement: Y,
    applyInteraction: O,
    selectNow: D,
    endHistory: F,
    commit: st,
    onToolChange: lt,
    expandToGroups: q,
    toPage: T,
    createId: B
  }), E;
}
function su(t) {
  Fl(t);
  const e = oe(() => ({
    get current() {
      return t.toolRef.current === "highlighter" ? "draw" : t.toolRef.current;
    },
    set current(n) {
      t.toolRef.current = n;
    }
  }), [t.toolRef]);
  return _l({ ...t, toolRef: e }), au(t);
}
function cu({
  isDarkMode: t,
  tool: e,
  isSpaceDown: n,
  interaction: r,
  zoom: o
}) {
  const i = n || r.kind === "pan" ? "grabbing" : e === "hand" ? "grab" : e === "draw" || e === "lasso" ? "crosshair" : e === "eraser" ? "cell" : e === "select" ? "default" : "crosshair", a = t ? it.gridDark : it.gridLight, s = 40 * o;
  return { cursor: i, gridColor: a, gridSize: s, strokeColorOf: (p) => p.strokeColor ? tn(p) : p.color ? kt[p.color].border : t ? "var(--canvas-slate-200)" : it.ink };
}
const ke = { width: 180, height: 120 };
function lu({ shapes: t, camera: e, isDarkMode: n, viewSize: r, onCenter: o }) {
  const i = ut(null), a = ut(!1), s = (c) => {
    const l = Mt(c);
    return { x: l.minX, y: l.minY, width: l.maxX - l.minX, height: l.maxY - l.minY };
  }, x = t.length > 0 ? t.map(s).reduce((c, l) => ({
    x: Math.min(c.x, l.x),
    y: Math.min(c.y, l.y),
    width: Math.max(c.x + c.width, l.x + l.width) - Math.min(c.x, l.x),
    height: Math.max(c.y + c.height, l.y + l.height) - Math.min(c.y, l.y)
  })) : { x: 0, y: 0, width: 0, height: 0 }, p = {
    x: e.x,
    y: e.y,
    width: r.width / e.z,
    height: r.height / e.z
  }, u = Fa(x, p, ke), y = (c) => {
    const l = i.current;
    if (!l) return null;
    const g = l.getBoundingClientRect(), f = g.width > 0 ? ke.width / g.width : 1, b = g.height > 0 ? ke.height / g.height : 1;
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
  }, m = (c) => {
    c.stopPropagation(), a.current = !1;
  }, w = u.toMinimap(p);
  return /* @__PURE__ */ C(
    "div",
    {
      ref: i,
      "data-canvas-minimap": "true",
      role: "presentation",
      className: `absolute z-30 border rounded-lg overflow-hidden shadow-md cursor-crosshair ${n ? "bg-slate-900/90 border-slate-700" : "bg-white/90 border-slate-300"}`,
      style: { right: 12, bottom: 12, width: ke.width, height: ke.height },
      onPointerDown: h,
      onPointerMove: v,
      onPointerUp: m,
      onClick: (c) => c.stopPropagation(),
      children: /* @__PURE__ */ U("svg", { width: ke.width, height: ke.height, className: "block", children: [
        t.map((c) => {
          const l = s(c), g = u.toMinimap(l), f = c.color ? kt[c.color].bg : it.marqueeFill;
          return /* @__PURE__ */ C(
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
        /* @__PURE__ */ C(
          "rect",
          {
            "data-canvas-minimap-view": "true",
            x: w.x,
            y: w.y,
            width: Math.max(2, w.width),
            height: Math.max(2, w.height),
            fill: "none",
            stroke: it.blue,
            strokeWidth: 1.2
          }
        )
      ] })
    }
  );
}
if (typeof document < "u" && !document.querySelector("style[data-invoicex-canvas]")) {
  const t = document.createElement("style");
  t.setAttribute("data-invoicex-canvas", ""), t.textContent = ys, document.head.appendChild(t);
}
const Me = 0.1, ce = 4, Ro = ["note", "card", "text", "rect", "ellipse", "triangle", "diamond", "hexagon", "star", "frame", "arrow"];
function ji(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function Uo(t, e, n) {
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
        return ji(r);
    }
  });
}
function fr(t, e, n) {
  return t.map((r) => e.has(r.id) && r.type === "draw" && !r.locked ? { ...r, ...n } : r);
}
function uu(t, e) {
  const n = Math.min(...t.map((s) => s.x)), r = Math.min(...t.map((s) => s.y)), o = Math.max(...t.map((s) => s.x + s.w)), i = Math.max(...t.map((s) => s.y + s.h)), a = Math.max(1, e.split(`
`).length);
  return { x: n, y: r, w: Math.max(120, o - n), h: Math.max(44, Math.min(i - r, a * 40)) };
}
function gn(t = "s") {
  return `${t}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}
const pu = Ya(function({
  boardIdentity: e = "standalone",
  isDarkMode: n,
  tool: r,
  activeColor: o,
  defaultActiveColor: i,
  onActiveColorChange: a,
  drawStrokeWidth: s,
  onDrawStrokeWidthChange: x,
  onToolChange: p,
  onDirty: u,
  onZoomChange: y,
  onSelectionChange: h,
  shapes: v,
  onShapesChange: m,
  peerCursors: w,
  onLocalCursor: d,
  renderDiagram: c,
  onRecognizeHandwriting: l,
  onSaveSelectionImage: g,
  drawInkStyle: f,
  onDrawInkStyleChange: b,
  objectSnapEnabled: k,
  onObjectSnapEnabledChange: $,
  showGrid: S,
  onShowGridChange: M,
  showMinimap: X,
  onShowMinimapChange: z
}, Y) {
  var Gr, Vr, qr, Zr, Jr;
  const {
    drawInkStyle: O,
    objectSnapEnabled: D,
    showGrid: I,
    minimapEnabled: F,
    eraserSettings: H,
    holdToShape: st,
    selectInkStyle: lt,
    selectObjectSnap: q,
    selectMinimap: T,
    selectEraserSettings: B,
    selectHoldToShape: K
  } = al({
    drawInkStyle: f,
    onDrawInkStyleChange: b,
    objectSnapEnabled: k,
    onObjectSnapEnabledChange: $,
    showGrid: S,
    onShowGridChange: M,
    showMinimap: X,
    onShowMinimapChange: z
  }), {
    containerRef: _,
    editorRef: Z,
    setLocalShapes: et,
    controlled: nt,
    shapes: tt,
    setShapes: ft,
    camera: E,
    setCamera: N,
    cameraRef: V,
    selected: P,
    selectedRef: W,
    editingId: J,
    setEditingId: L,
    editingIdRef: at,
    interaction: Q,
    interactionRef: bt,
    applyInteraction: St,
    isSpaceDown: R,
    setIsSpaceDown: wt,
    guides: Ot,
    setGuides: Qt,
    announcement: zt,
    setAnnouncement: vt,
    showInspectorPalette: Ie,
    setShowInspectorPalette: le,
    eraserPos: Ct,
    setEraserPos: Tt,
    isPenMode: At,
    setIsPenMode: Nt,
    penModeRef: ae,
    setActiveColor: Ht,
    activeColorRef: Ce,
    drawColor: $t,
    setDrawColor: Rt,
    drawColorRef: Ut,
    drawCustomColorRef: ue,
    drawCustomColor: Dn,
    setDrawCustomColor: en,
    drawStrokeWidth: de,
    setDrawStrokeWidth: Xe,
    installedFontFamilies: Fn,
    pointers: Ye,
    past: nn,
    future: We,
    selectNow: Gt,
    commit: Dt,
    deleteSelection: _e,
    beginHistory: Ae,
    endHistory: On,
    cancelHistory: Wn,
    toPage: rn,
    viewportCentre: on,
    expandToGroups: _n,
    toolRef: an,
    shapesRef: mt,
    liveStrokeCanvasRef: he,
    activeDrawRef: j,
    pendingDrawsRef: rt,
    queuedDrawIdsRef: ct,
    commitDrawBatch: xt
  } = dl({
    boardIdentity: e,
    tool: r,
    activeColor: o,
    defaultActiveColor: i,
    onActiveColorChange: a,
    controlledShapes: v,
    onShapesChange: m,
    onDirty: u,
    defaultDrawStrokeWidth: s
  }), se = dt.useRef(s);
  dt.useEffect(() => {
    s === void 0 || se.current === s || (se.current = s, Xe(s));
  }, [s, Xe]);
  const Zt = dt.useRef(x);
  Zt.current = x, dt.useEffect(() => {
    var A;
    (A = Zt.current) == null || A.call(Zt, de);
  }, [de]);
  const An = dt.useRef(null), [Hn, Dr] = dt.useState(!1), [Bn, Ri] = dt.useState(""), [Kn, jn] = dt.useState(-1), Fr = dt.useRef(null), He = dt.useMemo(() => zl(tt, Bn), [tt, Bn]);
  dt.useEffect(() => {
    var A;
    Hn && ((A = Fr.current) == null || A.focus());
  }, [Hn]);
  const fe = () => {
    var ot;
    const A = (ot = _.current) == null ? void 0 : ot.getBoundingClientRect();
    return { width: (A == null ? void 0 : A.width) ?? 0, height: (A == null ? void 0 : A.height) ?? 0 };
  }, Or = dt.useCallback((A, ot) => {
    if (ot.length === 0) return;
    const G = (A % ot.length + ot.length) % ot.length;
    jn(G);
    const pt = ot[G];
    Gt(/* @__PURE__ */ new Set([pt]));
    const yt = mt.current.find((Ke) => Ke.id === pt);
    if (!yt) return;
    const { width: Pt, height: Ft } = fe();
    if (Pt <= 0 || Ft <= 0) return;
    const gt = Mt(yt), Xt = Math.min(
      1,
      V.current.z,
      Math.max(Me, Math.min(Pt / (gt.maxX - gt.minX + 160), Ft / (gt.maxY - gt.minY + 160)))
    );
    N(dr(
      { x: (gt.minX + gt.maxX) / 2, y: (gt.minY + gt.maxY) / 2 },
      Pt,
      Ft,
      Xt
    )), vt(`${pt}로 이동`);
  }, [V, Gt, vt, N, mt]), Ui = dt.useCallback((A) => {
    Or(Kn + A, He);
  }, [Kn, He, Or]), Wr = dt.useCallback(() => {
    var A;
    Dr(!1), (A = _.current) == null || A.focus();
  }, [_]), Rn = dt.useCallback(() => {
    const A = pn(mt.current), { width: ot, height: G } = fe();
    !A || ot <= 0 || G <= 0 || N(Ue(A, ot, G, Me, ce));
  }, [N, mt]), Un = dt.useCallback(() => {
    const A = W.current, ot = pn(mt.current.filter((yt) => A.has(yt.id))), { width: G, height: pt } = fe();
    !ot || G <= 0 || pt <= 0 || N(Ue(ot, G, pt, Me, ce));
  }, [W, N, mt]), Gn = dt.useCallback(() => {
    const { width: A, height: ot } = fe(), G = V.current, pt = G.x + A / 2 / G.z, yt = G.y + ot / 2 / G.z;
    N({ x: pt - A / 2 / ce, y: yt - ot / 2 / ce, z: ce });
  }, [V, N]), Gi = dt.useCallback((A) => {
    const ot = W.current, G = mt.current, { width: pt, height: yt } = fe();
    if (G.length === 0 || pt <= 0 || yt <= 0) return;
    const Pt = Ue(pn(G), pt, yt, Me, ce).z, Ft = pn(G.filter((Ke) => ot.has(Ke.id))), gt = Ft ? Ue(Ft, pt, yt, Me, ce).z : null, Xt = Oa(V.current.z, Pt, gt, A);
    Xt && (Xt === "all" ? Rn() : Xt === "selection" ? Un() : Gn());
  }, [V, Rn, Un, W, mt, Gn]), Vi = dt.useCallback((A) => {
    const ot = mt.current.find((Pt) => Pt.id === A), { width: G, height: pt } = fe();
    if (!ot || G <= 0 || pt <= 0) return;
    const yt = Mt(ot);
    Yl(yt, V.current, G, pt) || N(dr(
      { x: (yt.minX + yt.maxX) / 2, y: (yt.minY + yt.maxY) / 2 },
      G,
      pt,
      V.current.z
    ));
  }, [V, N, mt]), qi = dt.useCallback((A) => {
    const { width: ot, height: G } = fe();
    ot <= 0 || G <= 0 || N(dr(A, ot, G, V.current.z));
  }, [V, N]), _r = dt.useRef(void 0);
  _r.current = {
    openFind: () => {
      jn(-1), Dr(!0);
    },
    fitAll: Rn,
    fitSelection: Un,
    zoomMax: Gn,
    smartZoom: Gi,
    revealShape: Vi
  }, re(() => {
    const A = he.current, ot = _.current;
    if (!A || !ot) return;
    const G = () => {
      const yt = jl(A, ot.clientWidth, ot.clientHeight, window.devicePixelRatio || 1), Pt = new Set(tt.map((Ft) => Ft.id));
      rt.current = rt.current.filter((Ft) => !Pt.has(Ft.id));
      for (const Ft of Pt) ct.current.delete(Ft);
      Xn(A, rt.current, j.current, V.current, yt);
    };
    if (G(), typeof ResizeObserver > "u")
      return window.addEventListener("resize", G), () => window.removeEventListener("resize", G);
    const pt = new ResizeObserver(G);
    return pt.observe(ot), window.addEventListener("resize", G), () => {
      pt.disconnect(), window.removeEventListener("resize", G);
    };
  }, [j, E, V, _, he, rt, ct, tt]);
  const Vn = Xl({
    containerRef: _,
    shapesRef: mt,
    clipboardRef: An,
    selectedRef: W,
    commit: Dt,
    deleteSelection: _e,
    selectNow: Gt,
    setAnnouncement: vt,
    createId: gn,
    viewportCentre: on
  }), {
    inspectorSelection: sn,
    inspectorShape: Be,
    hoveredShapeId: Zi,
    onContainerPointerMove: Ji,
    onContainerPointerLeave: Qi
  } = hl({
    containerRef: _,
    camera: E,
    interactionRef: bt,
    toolRef: an,
    pointers: Ye,
    shapesRef: mt,
    setCamera: N,
    minZoom: Me,
    maxZoom: ce,
    shapes: tt,
    selected: P,
    editingId: J,
    textualTypes: Ro,
    onZoomChange: y,
    onSelectionChange: h,
    onLocalCursor: d,
    toPage: rn
  }), [Ar, qn] = dt.useState(!1);
  dt.useEffect(() => {
    Be || qn(!1);
  }, [Be]);
  const Zn = dt.useCallback((A) => {
    const ot = new Set(W.current);
    ot.size !== 0 && Dt((G) => Uo(G, ot, A));
  }, [Dt, W]), ta = dt.useCallback((A) => {
    Xe(A), Zn(A);
  }, [Zn]), ea = dt.useCallback((A) => {
    Rt(A);
    const ot = new Set(
      mt.current.filter((G) => G.type === "draw" && W.current.has(G.id)).map((G) => G.id)
    );
    ot.size > 0 && Dt((G) => fr(G, ot, { color: A, strokeColor: void 0 }));
  }, [Dt, W, Rt, mt]), na = dt.useCallback((A) => {
    en(A);
    const ot = new Set(
      mt.current.filter((G) => G.type === "draw" && W.current.has(G.id)).map((G) => G.id)
    );
    ot.size > 0 && Dt((G) => fr(G, ot, { strokeColor: A }));
  }, [Dt, W, en, mt]), [Jn, Hr] = dt.useState(!1), ra = dt.useCallback(async () => {
    if (!l || Jn) return;
    const A = new Set(mt.current.filter((G) => G.type === "draw" && !G.locked && W.current.has(G.id)).map((G) => G.id));
    if (A.size === 0) return;
    const ot = mt.current.filter((G) => A.has(G.id));
    Hr(!0), vt("손글씨 인식 중…");
    try {
      const G = await Ve(() => wn(mt.current, A, !1));
      if (!G) {
        vt("손글씨 이미지를 만들지 못했습니다");
        return;
      }
      const pt = (await l(G)).trim();
      if (!pt) {
        vt("인식된 글자가 없습니다");
        return;
      }
      const yt = { id: gn(), type: "text", ...uu(ot, pt), text: pt };
      Dt((Pt) => [...Pt.filter((Ft) => !A.has(Ft.id)), yt]), Gt(/* @__PURE__ */ new Set([yt.id])), vt("글자로 변환됨");
    } catch {
      vt("손글씨를 인식하지 못했습니다");
    } finally {
      Hr(!1);
    }
  }, [Dt, l, Jn, Gt, W, vt, mt]), [Qn, Br] = dt.useState(!1), oa = dt.useCallback(async () => {
    if (!g || Qn) return;
    const A = new Set(W.current);
    if (A.size !== 0) {
      Br(!0), vt("이미지 만드는 중…");
      try {
        const ot = await Ve(() => wn(mt.current, A, !1));
        if (!ot) {
          vt("이미지를 만들지 못했습니다");
          return;
        }
        await g(ot), vt("이미지로 저장했습니다");
      } catch {
        vt("이미지를 저장하지 못했습니다");
      } finally {
        Br(!1);
      }
    }
  }, [g, Qn, W, vt, mt]), ia = typeof navigator < "u" && typeof ((Gr = navigator.clipboard) == null ? void 0 : Gr.write) == "function" && typeof ClipboardItem < "u", aa = dt.useCallback(() => {
    const A = new Set(W.current);
    if (A.size === 0) return;
    const ot = Ve(() => wn(mt.current, A, !1)).then((G) => {
      if (!G) throw new Error("No image");
      return G;
    });
    vt("이미지 복사 중…"), navigator.clipboard.write([new ClipboardItem({ "image/png": ot })]).then(() => vt("이미지를 클립보드에 복사했습니다")).catch(() => vt("이미지를 복사하지 못했습니다"));
  }, [W, vt, mt]), cn = dt.useCallback((A, ot) => {
    const G = W.current;
    if (G.size !== 1) return !1;
    const pt = [...G][0], yt = mt.current.find((gt) => gt.id === pt);
    if (!yt || yt.locked || !Tn(yt.type)) return !1;
    const Pt = A(mt.current, yt, gn);
    return Dt((gt) => [...gt, ...Pt.additions]), Gt(/* @__PURE__ */ new Set([Pt.nodeId])), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (gt) => {
      gt();
    })(() => L(Pt.nodeId)), vt(ot), !0;
  }, [Dt, Gt, W, vt, L, mt]), Kr = dt.useCallback(() => cn(Rc, "하위 가지 추가됨"), [cn]), jr = dt.useCallback(() => cn(Uc, "같은 단계 추가됨"), [cn]), {
    onPointerDown: sa,
    onResizeHandleDown: ca,
    onRotateHandleDown: la,
    onSelectionRotateHandleDown: ua,
    onConnectHandleDown: da,
    onBendHandleDown: ha,
    onOrthogonalSegmentHandleDown: fa,
    onArrowEndpointDown: ma
  } = su({
    ref: Y,
    containerRef: _,
    viewActionsRef: _r,
    editorRef: Z,
    pointers: Ye,
    interactionRef: bt,
    cameraRef: V,
    shapesRef: mt,
    toolRef: an,
    penModeRef: ae,
    activeColorRef: Ce,
    drawColorRef: Ut,
    drawCustomColorRef: ue,
    setDrawColor: Rt,
    setActiveColor: Ht,
    drawStrokeWidth: de,
    drawInkStyle: O,
    eraserSettings: H,
    holdToShape: st,
    objectSnapEnabled: D,
    setSelectedStrokeWidth: Zn,
    camera: E,
    shapes: tt,
    selected: P,
    isSpaceDown: R,
    setCamera: N,
    setShapes: ft,
    setEditingId: L,
    setEraserPos: Tt,
    setGuides: Qt,
    setAnnouncement: vt,
    applyInteraction: St,
    selectNow: Gt,
    selectionActions: Vn,
    past: nn,
    future: We,
    beginHistory: Ae,
    endHistory: On,
    cancelHistory: Wn,
    commit: Dt,
    deleteSelection: _e,
    onDirty: u,
    onToolChange: p,
    controlled: nt,
    isDarkMode: n,
    minZoom: Me,
    maxZoom: ce,
    textualTypes: Ro,
    selectedRef: W,
    editingIdRef: at,
    setIsSpaceDown: wt,
    viewportCentre: on,
    setLocalShapes: et,
    expandToGroups: _n,
    toPage: rn,
    createId: gn,
    addMindMapChild: Kr,
    addMindMapSibling: jr,
    liveStrokeCanvasRef: he,
    activeDrawRef: j,
    pendingDrawsRef: rt,
    queuedDrawIdsRef: ct,
    commitDrawBatch: xt,
    setIsPenMode: Nt
  }), { cursor: xa, gridColor: pa, gridSize: Rr, strokeColorOf: ga } = cu({
    isDarkMode: n,
    tool: r === "highlighter" ? "draw" : r,
    isSpaceDown: R,
    interaction: Q,
    zoom: E.z
  }), tr = (A) => {
    const ot = W.current, G = at.current, pt = new Set(ot);
    if (G && pt.add(G), pt.size === 0) return;
    const yt = "strokeWidth" in A, Pt = Object.keys(A).every((gt) => gt === "color" || gt === "fillColor" || gt === "strokeColor" || gt === "strokeWidth");
    if (sn.length > 0 && sn.every((gt) => gt.type === "draw") && Pt) {
      const gt = "color" in A ? A.color : void 0, Xt = "strokeWidth" in A ? A.strokeWidth : void 0;
      Dt((Ke) => fr(Ke, pt, {
        ...gt !== void 0 ? { color: gt } : {},
        ...Xt !== void 0 ? { strokeWidth: Xt } : {},
        // An explicit `strokeColor: undefined` clears the wheel colour.
        ..."strokeColor" in A ? { strokeColor: A.strokeColor } : {}
      }));
      return;
    }
    if (yt) {
      const gt = A.strokeWidth;
      if (gt !== void 0 && Object.keys(A).length === 1) {
        Dt((Xt) => Uo(Xt, pt, gt));
        return;
      }
    }
    Dt((gt) => gt.map((Xt) => {
      if (!pt.has(Xt.id) || Xt.locked) return Xt;
      if (!yt) return { ...Xt, ...A };
      switch (Xt.type) {
        case "arrow":
        case "frame":
        case "rect":
        case "ellipse":
        case "triangle":
        case "diamond":
        case "hexagon":
        case "star":
          return { ...Xt, ...A };
        case "note":
        case "card":
        case "text":
        case "image":
          return Xt;
        case "draw":
          return { ...Xt, ...A };
        default:
          return ji(Xt);
      }
    }));
  }, {
    commitEditorHtml: va,
    applyFormat: ya,
    applyList: ba,
    onEditorKeyDown: wa,
    applyCustomFontFamily: ka
  } = ol({
    editorRef: Z,
    editingId: J,
    setShapes: ft,
    setAnnouncement: vt,
    onDirty: u,
    patchSelected: tr
  }), { renderEditor: Ma, renderShapeBody: Sa } = nl({
    camera: E,
    editingId: J,
    isDarkMode: n,
    editorRef: Z,
    commitEditorHtml: va,
    onEditorKeyDown: wa,
    setShapes: ft,
    onDirty: u,
    renderDiagram: c
  }), $a = Q.kind === "marquee" ? Q : null, Ia = Q.kind === "lasso" ? Q : null, Ca = dt.useCallback(() => {
    var A;
    Ye.current.clear(), j.current = null, St({ kind: "none" }), Xn(
      he.current,
      rt.current,
      null,
      V.current,
      window.devicePixelRatio || 1
    ), Nt(!1), p("select"), (A = _.current) == null || A.focus();
  }, [
    j,
    St,
    V,
    _,
    he,
    p,
    rt,
    Ye,
    Nt
  ]), { shapeById: Ur, visiblePaintOrder: er } = rl({
    containerRef: _,
    shapesRef: mt,
    shapes: tt,
    camera: E,
    selected: P,
    editingId: J,
    boardIdentity: e
  });
  return /* @__PURE__ */ U(
    "div",
    {
      ref: _,
      onPointerDown: sa,
      onPointerMove: Ji,
      onPointerLeave: Qi,
      role: "application",
      "data-canvas-board-id": e,
      "data-canvas-active-tool": r,
      "data-canvas-pen-mode": At ? "true" : "false",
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
        cursor: xa,
        background: n ? it.canvasDark : it.canvasLight,
        backgroundImage: I ? `radial-gradient(${pa} 1px, transparent 1px)` : "none",
        backgroundSize: `${Rr}px ${Rr}px`,
        backgroundPosition: `${-E.x * E.z}px ${-E.y * E.z}px`
      },
      children: [
        /* @__PURE__ */ C("style", { children: '.invoicex-canvas .canvas-rich-text ul,.invoicex-canvas .canvas-rich-text ol{margin:0;padding-left:0;list-style:none}.invoicex-canvas .canvas-rich-text ul>li::before{content:"• "}.invoicex-canvas .canvas-rich-text ul[data-list-style="dash"]>li::before{content:"– "}.invoicex-canvas .canvas-rich-text ol{counter-reset:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li{counter-increment:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li::before{content:counter(canvas-list-item) ". "}' }),
        /* @__PURE__ */ C(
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
          /* @__PURE__ */ C(
            ic,
            {
              visiblePaintOrder: er,
              selected: P,
              shapeById: Ur,
              allShapes: mt.current,
              camera: E,
              interaction: Q,
              eraserPos: Ct,
              eraserRadius: zr[H.size],
              guides: D ? Ot : [],
              marquee: $a,
              lasso: Ia,
              strokeColorOf: ga
            }
          ),
          /* @__PURE__ */ C("canvas", { style: { zIndex: er.length + 1 }, ref: he, "aria-hidden": "true", "data-canvas-live-strokes": "true", className: "absolute inset-0 w-full h-full pointer-events-none" }),
          /* @__PURE__ */ C(
            $c,
            {
              visiblePaintOrder: er,
              selected: P,
              editingId: J,
              camera: E,
              shapeById: Ur,
              allShapes: mt.current,
              peerCursors: w,
              hoveredShapeId: Zi,
              dotsEnabled: r === "select" && Q.kind === "none",
              isDarkMode: n,
              renderEditor: Ma,
              renderShapeBody: Sa,
              setEditingId: L,
              onBendHandleDown: ha,
              onOrthogonalSegmentHandleDown: fa,
              onResizeHandleDown: ca,
              onRotateHandleDown: la,
              onSelectionRotateHandleDown: ua,
              onConnectHandleDown: da,
              onArrowEndpointDown: ma
            }
          )
        ] }),
        Be && (Ar || !!J) && r !== "draw" && r !== "highlighter" && r !== "eraser" && /* @__PURE__ */ C(
          Tc,
          {
            shape: Be,
            selection: sn,
            selectionActions: Vn,
            shapes: tt,
            camera: E,
            canvasSize: { width: ((Vr = _.current) == null ? void 0 : Vr.clientWidth) ?? 380, height: ((qr = _.current) == null ? void 0 : qr.clientHeight) ?? 190 },
            isDarkMode: n,
            editing: !!J,
            showPalette: Ie,
            installedFontFamilies: Fn,
            setShowPalette: le,
            setActiveColor: Ht,
            patchSelected: tr,
            applyFormat: ya,
            applyList: ba,
            applyCustomFontFamily: ka,
            onClose: () => qn(!1)
          }
        ),
        Be && !Ar && !J && Q.kind === "none" && r !== "draw" && r !== "highlighter" && r !== "eraser" && /* @__PURE__ */ C(
          Qc,
          {
            selection: sn,
            selectionActions: Vn,
            onConvertInk: l ? ra : void 0,
            convertingInk: Jn,
            onSaveImage: g ? oa : void 0,
            savingImage: Qn,
            onCopyImage: ia ? aa : void 0,
            addMindMapChild: Kr,
            addMindMapSibling: jr,
            camera: E,
            canvasSize: { width: ((Zr = _.current) == null ? void 0 : Zr.clientWidth) ?? 380, height: ((Jr = _.current) == null ? void 0 : Jr.clientHeight) ?? 190 },
            isDarkMode: n,
            setActiveColor: Ht,
            patchSelected: tr,
            onOpenInspector: () => qn(!0)
          }
        ),
        At && /* @__PURE__ */ C(tl, { isDarkMode: n, onExit: Ca }),
        /* @__PURE__ */ C(
          _c,
          {
            tool: r,
            activeColor: $t,
            customColor: Dn,
            onSelectCustomColor: na,
            drawStrokeWidth: de,
            drawInkStyle: O,
            objectSnapEnabled: D,
            onSelectInkStyle: lt,
            onSelectObjectSnap: q,
            isDarkMode: n,
            onSelectColor: ea,
            onSelectStrokeWidth: ta,
            onSelectTool: p,
            eraserSettings: H,
            onSelectEraserSettings: B,
            holdToShape: st,
            onSelectHoldToShape: K
          }
        ),
        Hn && /* @__PURE__ */ U(
          "div",
          {
            "data-canvas-find": "true",
            className: `absolute z-40 top-3 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 rounded-xl border shadow-lg backdrop-blur-sm ${n ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-300 text-slate-800"}`,
            onPointerDown: (A) => A.stopPropagation(),
            onClick: (A) => A.stopPropagation(),
            children: [
              /* @__PURE__ */ C(
                "input",
                {
                  ref: Fr,
                  "data-canvas-find-input": "true",
                  type: "text",
                  value: Bn,
                  onChange: (A) => {
                    Ri(A.target.value), jn(-1);
                  },
                  onKeyDown: (A) => {
                    A.key === "Enter" ? (A.preventDefault(), Ui(A.shiftKey ? -1 : 1)) : A.key === "Escape" && (A.preventDefault(), Wr());
                  },
                  placeholder: "찾기",
                  "aria-label": "캔버스에서 찾기",
                  className: `w-56 bg-transparent outline-none text-sm ${n ? "placeholder-slate-500" : "placeholder-slate-400"}`
                }
              ),
              /* @__PURE__ */ C("span", { "data-canvas-find-count": "true", className: "text-xs opacity-60 tabular-nums min-w-8 text-center", children: He.length === 0 ? "0/0" : `${Math.min(Kn + 1, He.length)}/${He.length}` }),
              /* @__PURE__ */ C(
                "button",
                {
                  type: "button",
                  onClick: Wr,
                  "aria-label": "찾기 닫기",
                  className: "w-6 h-6 rounded text-sm opacity-60 hover:opacity-100",
                  children: "×"
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ U("div", { className: "absolute z-30 right-3 bottom-3 flex flex-col items-end gap-1.5", children: [
          F && tt.length > 0 && /* @__PURE__ */ C(
            lu,
            {
              shapes: tt,
              camera: E,
              isDarkMode: n,
              onCenter: qi,
              viewSize: fe()
            }
          ),
          /* @__PURE__ */ C(
            "button",
            {
              type: "button",
              "data-canvas-minimap-toggle": "true",
              onClick: () => T(!F),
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
  kt as CANVAS_COLORS,
  zn as CANVAS_COLOR_KEYS,
  ee as CANVAS_FONTS,
  pu as InfiniteCanvas,
  Da as SHAPE_TOOLS,
  fr as applySelectedDrawStyle,
  Uo as applySelectedStrokeWidth,
  xu as diagramTemplate,
  Cc as getInspectorGroups,
  uu as inkTextBox,
  Nr as isDiagramShape
};
