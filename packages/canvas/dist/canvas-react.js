import { jsxs as K, Fragment as _t, jsx as $ } from "react/jsx-runtime";
import Q, { useRef as pt, useState as dt, useLayoutEffect as ve, useEffect as Wt, useMemo as ye, useCallback as Pt, useImperativeHandle as is, forwardRef as as } from "react";
import { Minus as mi, Plus as pi, ChevronDown as ss, AlignLeft as xi, AlignCenter as gi, AlignRight as vi, List as cs, ListOrdered as ls, Bold as us, Italic as ds, Underline as hs, Group as yi, Ungroup as fs, Clipboard as ms, Copy as Yr, Lock as bi, Trash2 as wi, ChevronsUp as ps, ArrowUp as ki, ArrowDown as Mi, ChevronsDown as xs, ClipboardPaste as gs, RotateCcw as vs, RotateCw as Si, Undo2 as ys, GripVertical as bs, PenTool as ws, Highlighter as ks, Eraser as Ms, Lasso as Ss, Settings2 as $s, AlignCenterVertical as $i, AlignStartVertical as Cs, AlignEndVertical as Is, AlignStartHorizontal as zs, AlignCenterHorizontal as Xs, AlignEndHorizontal as Ys, AlignHorizontalSpaceAround as Ns, AlignVerticalSpaceAround as Ps, X as Ci, Link as Es, Tag as Ls, ThumbsUp as Ts, MessageSquare as Ds, LockOpen as bo, MoreHorizontal as wo, Workflow as Fs, Rows as Os, ScanText as As, ImageDown as Ws, ClipboardCopy as _s, MousePointer2 as Hs, ChevronLeft as Bs, ChevronRight as Ks } from "lucide-react";
import { k as Ii, l as Vn, r as Br, a as Yt, v as js, d as xe, s as Rs, b as qn, f as ne, t as ko, j as Us, n as Gs, e as Le, p as Vs, C as qs, S as Zs, m as Js, q as Qs } from "./navigation-CH8x9xx7.js";
const tc = '.invoicex-canvas{position:relative;width:100%;height:100%;min-height:240px;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;outline:none;--canvas-slate-50: #f8fafc;--canvas-slate-100: #f1f5f9;--canvas-slate-200: #e2e8f0;--canvas-slate-300: #cbd5e1;--canvas-slate-400: #94a3b8;--canvas-slate-500: #64748b;--canvas-slate-600: #475569;--canvas-slate-700: #334155;--canvas-slate-800: #1e293b;--canvas-slate-900: #0f172a;--canvas-slate-950: #020617;--canvas-blue-50: #eff6ff;--canvas-blue-500: #3b82f6;--canvas-blue-600: #2563eb;--canvas-white: #fff;--canvas-slate-900-95: rgba(15,23,42,.95);--canvas-slate-900-90: rgba(15,23,42,.9);--canvas-slate-950-60: rgba(2,6,23,.6);--canvas-slate-950-70: rgba(2,6,23,.7);--canvas-white-95: rgba(255,255,255,.95);--canvas-white-90: rgba(255,255,255,.9);--canvas-white-10: rgba(255,255,255,.1);--canvas-blue-600-60: rgba(37,99,235,.6);--canvas-rose-500: #f43f5e;--canvas-rose-500-10: rgba(244,63,94,.1);--canvas-grid-dark: rgba(148,163,184,.16);--canvas-grid-light: rgba(100,116,139,.18);--canvas-shadow-sm: 0 1px 2px rgba(15,23,42,.12);--canvas-shadow-md: 0 4px 6px -1px rgba(15,23,42,.15);--canvas-shadow-lg: 0 10px 15px -3px rgba(15,23,42,.2);--canvas-shadow-xl: 0 20px 25px -5px rgba(15,23,42,.2), 0 8px 10px -6px rgba(15,23,42,.1)}.invoicex-canvas,.invoicex-canvas *,.invoicex-canvas *:before,.invoicex-canvas *:after{box-sizing:border-box}.invoicex-canvas *{-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}.invoicex-canvas input,.invoicex-canvas textarea,.invoicex-canvas [contenteditable=true],.invoicex-canvas [contenteditable=true] *{-webkit-user-select:text;user-select:text}.invoicex-canvas a{-webkit-touch-callout:initial}.invoicex-canvas .absolute{position:absolute}.invoicex-canvas .relative{position:relative}.invoicex-canvas .inset-0{top:0;right:0;bottom:0;left:0}.invoicex-canvas .top-0{top:0}.invoicex-canvas .top-4{top:1rem}.invoicex-canvas .left-0{left:0}.invoicex-canvas .left-1\\/2{left:50%}.invoicex-canvas .right-0{right:0}.invoicex-canvas .right-4{right:1rem}.invoicex-canvas .bottom-0{bottom:0}.invoicex-canvas .bottom-4{bottom:1rem}.invoicex-canvas .right-safe-4{right:max(1rem,env(safe-area-inset-right))}.invoicex-canvas .bottom-safe-4{bottom:max(1rem,env(safe-area-inset-bottom))}.invoicex-canvas .w-full{width:100%}.invoicex-canvas .h-full{height:100%}.invoicex-canvas .w-px{width:1px}.invoicex-canvas .h-px{height:1px}.invoicex-canvas .w-5{width:1.25rem}.invoicex-canvas .h-5{height:1.25rem}.invoicex-canvas .w-6{width:1.5rem}.invoicex-canvas .w-3{width:.75rem}.invoicex-canvas .h-3{height:.75rem}.invoicex-canvas .min-w-8{min-width:2rem}.invoicex-canvas .min-w-9{min-width:2.25rem}.invoicex-canvas .w-56{width:14rem}.invoicex-canvas .w-64{width:16rem}.invoicex-canvas .min-w-6{min-width:1.5rem}.invoicex-canvas .max-h-48{max-height:12rem}.invoicex-canvas .w-7{width:1.75rem}.invoicex-canvas .min-h-11{min-height:2.75rem}.invoicex-canvas .w-24{width:6rem}.invoicex-canvas .flex{display:flex}.invoicex-canvas .inline-flex{display:inline-flex}.invoicex-canvas .flex-1{flex:1 1 0%}.invoicex-canvas .flex-col{flex-direction:column}.invoicex-canvas .flex-wrap{flex-wrap:wrap}.invoicex-canvas .items-center{align-items:center}.invoicex-canvas .items-end{align-items:flex-end}.invoicex-canvas .justify-center{justify-content:center}.invoicex-canvas .justify-between{justify-content:space-between}.invoicex-canvas .gap-0\\.5{gap:.125rem}.invoicex-canvas .gap-1{gap:.25rem}.invoicex-canvas .gap-1\\.5{gap:.375rem}.invoicex-canvas .gap-2{gap:.5rem}.invoicex-canvas .block{display:block}.invoicex-canvas .hidden{display:none}.invoicex-canvas .p-1{padding:.25rem}.invoicex-canvas .p-0\\.5{padding:.125rem}.invoicex-canvas .p-2{padding:.5rem}.invoicex-canvas .p-2\\.5{padding:.625rem}.invoicex-canvas .p-3{padding:.75rem}.invoicex-canvas .p-4{padding:1rem}.invoicex-canvas .px-1{padding-left:.25rem;padding-right:.25rem}.invoicex-canvas .px-1\\.5{padding-left:.375rem;padding-right:.375rem}.invoicex-canvas .px-2{padding-left:.5rem;padding-right:.5rem}.invoicex-canvas .px-2\\.5{padding-left:.625rem;padding-right:.625rem}.invoicex-canvas .px-3{padding-left:.75rem;padding-right:.75rem}.invoicex-canvas .px-3\\.5{padding-left:.875rem;padding-right:.875rem}.invoicex-canvas .py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.invoicex-canvas .py-1{padding-top:.25rem;padding-bottom:.25rem}.invoicex-canvas .py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.invoicex-canvas .py-2{padding-top:.5rem;padding-bottom:.5rem}.invoicex-canvas .pt-1\\.5{padding-top:.375rem}.invoicex-canvas .pt-2{padding-top:.5rem}.invoicex-canvas .pl-2{padding-left:.5rem}.invoicex-canvas .pr-2{padding-right:.5rem}.invoicex-canvas .pr-7{padding-right:1.75rem}.invoicex-canvas .mt-0\\.5{margin-top:.125rem}.invoicex-canvas .mt-1{margin-top:.25rem}.invoicex-canvas .mt-2{margin-top:.5rem}.invoicex-canvas .mb-2{margin-bottom:.5rem}.invoicex-canvas .mr-1{margin-right:.25rem}.invoicex-canvas .right-1\\.5{right:.375rem}.invoicex-canvas .top-10{top:2.5rem}.invoicex-canvas .overflow-hidden{overflow:hidden}.invoicex-canvas .overflow-y-auto{overflow-y:auto}.invoicex-canvas .overflow-visible{overflow:visible}.invoicex-canvas .overflow-x-auto{overflow-x:auto}.invoicex-canvas .whitespace-nowrap{white-space:nowrap}.invoicex-canvas .whitespace-pre-wrap{white-space:pre-wrap}.invoicex-canvas .break-words{overflow-wrap:break-word}.invoicex-canvas .touch-none{touch-action:none}.invoicex-canvas .select-none{user-select:none;-webkit-user-select:none}.invoicex-canvas .pointer-events-none{pointer-events:none}.invoicex-canvas .cursor-pointer{cursor:pointer}.invoicex-canvas .origin-top-left{transform-origin:top left}.invoicex-canvas .-translate-x-1\\/2{transform:translate(-50%)}.invoicex-canvas .object-contain{object-fit:contain}.invoicex-canvas .outline-none{outline:none}.invoicex-canvas .opacity-0{opacity:0}.invoicex-canvas .opacity-40{opacity:.4}.invoicex-canvas .opacity-70{opacity:.7}.invoicex-canvas .opacity-60{opacity:.6}.invoicex-canvas .font-medium{font-weight:500}.invoicex-canvas .font-semibold{font-weight:600}.invoicex-canvas .font-bold{font-weight:700}.invoicex-canvas .uppercase{text-transform:uppercase}.invoicex-canvas .tracking-widest{letter-spacing:.1em}.invoicex-canvas .tracking-wide{letter-spacing:.025em}.invoicex-canvas .text-center{text-align:center}.invoicex-canvas .tabular-nums{font-variant-numeric:tabular-nums}.invoicex-canvas .underline{text-decoration:underline}.invoicex-canvas .italic{font-style:italic}.invoicex-canvas .text-white{color:var(--canvas-white)}.invoicex-canvas .text-slate-100{color:var(--canvas-slate-100)}.invoicex-canvas .text-slate-200{color:var(--canvas-slate-200)}.invoicex-canvas .text-slate-300{color:var(--canvas-slate-300)}.invoicex-canvas .text-slate-400{color:var(--canvas-slate-400)}.invoicex-canvas .text-slate-500{color:var(--canvas-slate-500)}.invoicex-canvas .text-slate-700{color:var(--canvas-slate-700)}.invoicex-canvas .text-slate-800{color:var(--canvas-slate-800)}.invoicex-canvas .text-slate-900{color:var(--canvas-slate-900)}.invoicex-canvas .text-xs{font-size:.75rem;line-height:1rem}.invoicex-canvas .text-sm{font-size:.875rem;line-height:1.25rem}.invoicex-canvas .text-base{font-size:1rem;line-height:1.5rem}.invoicex-canvas .text-\\[10px\\]{font-size:10px;line-height:1.1}.invoicex-canvas .text-\\[11px\\]{font-size:11px;line-height:1.25rem}.invoicex-canvas .bg-white{background-color:var(--canvas-white)}.invoicex-canvas .bg-transparent{background-color:transparent}.invoicex-canvas .bg-blue-600{background-color:var(--canvas-blue-600)}.invoicex-canvas .bg-blue-500{background-color:var(--canvas-blue-500)}.invoicex-canvas .bg-blue-50{background-color:var(--canvas-blue-50)}.invoicex-canvas .bg-slate-50{background-color:var(--canvas-slate-50)}.invoicex-canvas .bg-slate-900\\/95{background-color:var(--canvas-slate-900-95)}.invoicex-canvas .bg-slate-900\\/90{background-color:var(--canvas-slate-900-90)}.invoicex-canvas .bg-slate-950\\/60{background-color:var(--canvas-slate-950-60)}.invoicex-canvas .bg-slate-950\\/70{background-color:var(--canvas-slate-950-70)}.invoicex-canvas .bg-white\\/95{background-color:var(--canvas-white-95)}.invoicex-canvas .bg-white\\/90{background-color:var(--canvas-white-90)}.invoicex-canvas .bg-slate-200{background-color:var(--canvas-slate-200)}.invoicex-canvas .bg-slate-700{background-color:var(--canvas-slate-700)}.invoicex-canvas .bg-slate-800{background-color:var(--canvas-slate-800)}.invoicex-canvas .bg-slate-900{background-color:var(--canvas-slate-900)}.invoicex-canvas .bg-slate-950{background-color:var(--canvas-slate-950)}.invoicex-canvas .border{border-width:1px;border-style:solid}.invoicex-canvas .border-2{border-width:2px;border-style:solid}.invoicex-canvas .border-t{border-top-width:1px;border-top-style:solid}.invoicex-canvas .border-l{border-left-width:1px;border-left-style:solid}.invoicex-canvas .border-r{border-right-width:1px;border-right-style:solid}.invoicex-canvas .border-white\\/10{border-color:var(--canvas-white-10)}.invoicex-canvas .border-slate-200{border-color:var(--canvas-slate-200)}.invoicex-canvas .border-white{border-color:#fff}.invoicex-canvas .border-slate-100{border-color:var(--canvas-slate-100)}.invoicex-canvas .border-slate-300{border-color:var(--canvas-slate-300)}.invoicex-canvas .border-slate-600{border-color:var(--canvas-slate-600)}.invoicex-canvas .border-slate-700{border-color:var(--canvas-slate-700)}.invoicex-canvas .border-blue-600{border-color:var(--canvas-blue-600)}.invoicex-canvas .border-blue-600\\/60{border-color:var(--canvas-blue-600-60)}.invoicex-canvas .rounded{border-radius:.25rem}.invoicex-canvas .rounded-sm{border-radius:.125rem}.invoicex-canvas .rounded-md{border-radius:.375rem}.invoicex-canvas .rounded-lg{border-radius:.5rem}.invoicex-canvas .rounded-xl{border-radius:.75rem}.invoicex-canvas .rounded-2xl{border-radius:1rem}.invoicex-canvas .rounded-full{border-radius:9999px}.invoicex-canvas .shadow-sm{box-shadow:var(--canvas-shadow-sm)}.invoicex-canvas .shadow-md{box-shadow:var(--canvas-shadow-md)}.invoicex-canvas .shadow-lg{box-shadow:var(--canvas-shadow-lg)}.invoicex-canvas .shadow-xl{box-shadow:var(--canvas-shadow-xl)}.invoicex-canvas .z-20{z-index:20}.invoicex-canvas .z-30{z-index:30}.invoicex-canvas .z-40{z-index:40}.invoicex-canvas .z-50{z-index:50}.invoicex-canvas .top-3{top:.75rem}.invoicex-canvas .right-3{right:.75rem}.invoicex-canvas .bottom-3{bottom:.75rem}.invoicex-canvas .cursor-crosshair{cursor:crosshair}.invoicex-canvas .h-7{height:1.75rem}.invoicex-canvas .h-6{height:1.5rem}.invoicex-canvas .text-decoration-underline{text-decoration:underline}.invoicex-canvas .hover\\:bg-blue-500:hover{background-color:var(--canvas-blue-500)}.invoicex-canvas .hover\\:bg-blue-50:hover{background-color:var(--canvas-blue-50)}.invoicex-canvas .hover\\:opacity-100:hover{opacity:1}.invoicex-canvas .hover\\:bg-slate-800:hover:not(:disabled){background-color:var(--canvas-slate-800)}.invoicex-canvas .hover\\:bg-slate-100:hover:not(:disabled){background-color:var(--canvas-slate-100)}.invoicex-canvas .hover\\:bg-slate-50:hover{background-color:var(--canvas-slate-50)}.invoicex-canvas .text-rose-500{color:var(--canvas-rose-500)}.invoicex-canvas .hover\\:bg-rose-500\\/10:hover:not(:disabled){background-color:var(--canvas-rose-500-10)}.invoicex-canvas .disabled\\:opacity-30:disabled{opacity:.3}.invoicex-canvas .disabled\\:cursor-default:disabled{cursor:default}.invoicex-canvas .focus\\:outline-none:focus{outline:none}.invoicex-canvas .focus-visible\\:outline:focus-visible{outline-style:solid}.invoicex-canvas .focus-visible\\:outline-2:focus-visible{outline-width:2px}.invoicex-canvas .focus-visible\\:outline-offset-2:focus-visible{outline-offset:2px}.invoicex-canvas .focus-visible\\:outline-offset-1:focus-visible{outline-offset:1px}.invoicex-canvas .focus-visible\\:outline-blue-500:focus-visible{outline-color:var(--canvas-blue-500)}.invoicex-canvas .focus-visible\\:outline-blue-600:focus-visible{outline-color:var(--canvas-blue-600)}.invoicex-canvas .-inset-0\\.5{top:-.125rem;right:-.125rem;bottom:-.125rem;left:-.125rem}.invoicex-canvas .w-3\\.5{width:.875rem}.invoicex-canvas .h-3\\.5{height:.875rem}.invoicex-canvas .w-4{width:1rem}.invoicex-canvas .h-4{height:1rem}.invoicex-canvas .w-8{width:2rem}.invoicex-canvas .w-10{width:2.5rem}.invoicex-canvas .min-w-10{min-width:2.5rem}.invoicex-canvas .shrink-0{flex-shrink:0}.invoicex-canvas .h-8{height:2rem}.invoicex-canvas .h-10{height:2.5rem}.invoicex-canvas .w-44{width:11rem}.invoicex-canvas .min-w-20{min-width:5rem}.invoicex-canvas .max-w-\\[calc\\(100vw-2rem\\)\\]{max-width:calc(100vw - 2rem)}.invoicex-canvas .leading-none{line-height:1}.invoicex-canvas .appearance-none{-webkit-appearance:none;-moz-appearance:none;appearance:none}.invoicex-canvas .pointer-events-auto{pointer-events:auto}.invoicex-canvas .backdrop-blur-sm{-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.invoicex-canvas .backdrop-blur-md{-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}.invoicex-canvas .transition-all{transition-property:all;transition-duration:.15s}.invoicex-canvas .transition-transform{transition-property:transform;transition-duration:.15s}.invoicex-canvas .transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-duration:.15s}.invoicex-canvas .canvas-color-targets{display:flex;gap:3px;padding:3px;border-radius:8px;background:var(--canvas-slate-100)}.invoicex-canvas .canvas-color-targets button{min-width:48px;height:26px;padding:0 7px;border:0;border-radius:6px;background:transparent;color:var(--canvas-slate-600);font:600 11px/1 inherit;cursor:pointer}.invoicex-canvas .canvas-color-targets button:hover{background:var(--canvas-white);color:var(--canvas-slate-900)}.invoicex-canvas .canvas-color-targets button.is-active{background:var(--canvas-blue-600);color:var(--canvas-white)}.invoicex-canvas .canvas-color-presets{display:flex;flex-wrap:wrap;gap:6px;max-width:286px;padding:2px 1px}.invoicex-canvas .canvas-color-preset{width:20px;height:20px;border:1px solid;border-radius:999px;cursor:pointer}.invoicex-canvas .canvas-color-wheel-trigger{display:inline-flex;width:21px;height:21px;padding:3px;border-radius:999px;background:conic-gradient(from -30deg,#ff3b30,#fc0,#34c759,#00c7be,#007aff,#af52de,#ff2d55,#ff3b30);box-shadow:0 0 0 1px #0f172a24}.invoicex-canvas .canvas-color-wheel-trigger-dot{display:block;width:100%;height:100%;border:1.5px solid var(--canvas-white);border-radius:999px;box-shadow:inset 0 0 0 1px #0f172a29}.invoicex-canvas .canvas-color-preset:focus-visible,.invoicex-canvas .canvas-color-targets button:focus-visible,.invoicex-canvas .canvas-color-hex-input:focus-visible,.invoicex-canvas .canvas-color-wheel-hue:focus-visible,.invoicex-canvas .canvas-color-wheel-sv:focus-visible{outline:2px solid var(--canvas-blue-600);outline-offset:2px}.invoicex-canvas .canvas-color-wheel{display:grid;grid-template-columns:132px 132px;gap:8px;align-items:center}.invoicex-canvas .canvas-color-wheel-hue,.invoicex-canvas .canvas-color-wheel-sv{position:relative;width:132px;height:132px;border-radius:999px;touch-action:none;cursor:crosshair}.invoicex-canvas .canvas-color-wheel-hue{background:conic-gradient(red,#ff0,#0f0,#0ff,#00f,#f0f,red)}.invoicex-canvas .canvas-color-wheel-core{position:absolute;top:23px;right:23px;bottom:23px;left:23px;border:2px solid var(--canvas-white);border-radius:999px;box-shadow:inset 0 0 0 1px #0f172a38,0 1px 3px #0f172a2e}.invoicex-canvas .canvas-color-wheel-hue-marker,.invoicex-canvas .canvas-color-wheel-sv-marker{position:absolute;width:14px;height:14px;border:2px solid var(--canvas-white);border-radius:999px;box-shadow:0 0 0 1px #0f172ab8,0 1px 3px #0f172a47;transform:translate(-50%,-50%);pointer-events:none}.invoicex-canvas .canvas-color-wheel-sv{border-radius:8px;background-image:linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,transparent)}.invoicex-canvas .canvas-color-wheel-sv-marker{left:0;top:0}.invoicex-canvas .canvas-color-wheel-value{grid-column:1 / -1;display:flex;align-items:center;gap:7px;min-height:26px;color:var(--canvas-slate-500);font:700 11px/1 ui-monospace,monospace}.invoicex-canvas .canvas-color-wheel-preview{width:22px;height:22px;border:1px solid var(--canvas-slate-300);border-radius:6px}.invoicex-canvas .canvas-color-hex{grid-column:1 / -1;display:flex;align-items:center;gap:5px;height:30px;padding:0 8px;border:1px solid var(--canvas-slate-200);border-radius:7px;background:var(--canvas-white);color:var(--canvas-slate-500);font:700 11px/1 ui-monospace,monospace}.invoicex-canvas .canvas-color-hex-input{min-width:0;flex:1;height:26px;border:0;outline:0;background:transparent;color:var(--canvas-slate-800);font:inherit;letter-spacing:.08em}.invoicex-canvas .canvas-color-hex-input:focus-visible{outline-offset:-1px}.invoicex-canvas .bg-slate-100{background-color:var(--canvas-slate-100)}.invoicex-canvas .canvas-selection-action-buttons{min-width:0}.invoicex-canvas .canvas-selection-action-buttons>button{flex:0 0 auto}.invoicex-canvas .canvas-rich-text ul,.invoicex-canvas .canvas-rich-text ol{margin:0;padding-left:0;list-style:none}.invoicex-canvas [data-canvas-text-view] ul,.invoicex-canvas [data-canvas-text-view] ol,.invoicex-canvas [data-canvas-text-view] li{pointer-events:none}.invoicex-canvas [data-canvas-text-view] li a{pointer-events:auto}.invoicex-canvas .canvas-rich-text ul>li:before{content:"• "}.invoicex-canvas .canvas-rich-text ul[data-list-style=dash]>li:before{content:"– "}.invoicex-canvas .canvas-rich-text ol{counter-reset:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li{counter-increment:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li:before{content:counter(canvas-list-item) ". "}@media(max-width:400px){.invoicex-canvas .canvas-selection-actions{flex-direction:column;align-items:stretch;gap:.25rem}.invoicex-canvas .canvas-selection-label{padding-left:.25rem}.invoicex-canvas .canvas-selection-action-buttons{flex-wrap:nowrap;gap:.125rem;overflow-x:auto;scrollbar-width:none}.invoicex-canvas .canvas-selection-action-buttons::-webkit-scrollbar{display:none}}@media(max-width:360px){.invoicex-canvas .canvas-selection-action-buttons>button{width:1.75rem;height:1.75rem;flex-basis:1.75rem}}@media(prefers-reduced-motion:reduce){.invoicex-canvas,.invoicex-canvas *,.invoicex-canvas *:before,.invoicex-canvas *:after{scroll-behavior:auto!important;transition-duration:.01ms!important}}:where(.invoicex-canvas) button{border:0 solid;background-color:transparent;font-family:inherit;cursor:pointer}:where(.invoicex-canvas) .bg-current{background-color:currentColor}', at = Object.freeze({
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
}), zi = 12;
function Nr(t) {
  return t.map((e, n) => `${n === 0 ? "M" : "L"} ${e.x} ${e.y}`).join(" ");
}
function Xn(t, e, n) {
  return !(Math.min(t.x, n.x) > e.x || e.x > Math.max(t.x, n.x) || Math.min(t.y, n.y) > e.y || e.y > Math.max(t.y, n.y));
}
function Yn(t, e, n) {
  return (e.y - t.y) * (n.x - e.x) - (e.x - t.x) * (n.y - e.y);
}
function Nn(t, e, n, r) {
  const i = Yn(t, e, n), a = Yn(t, e, r), s = Yn(n, r, t), g = Yn(n, r, e);
  return Math.abs(i) < 1e-6 && Xn(t, n, e) || Math.abs(a) < 1e-6 && Xn(t, r, e) || Math.abs(s) < 1e-6 && Xn(n, t, r) || Math.abs(g) < 1e-6 && Xn(n, e, r) ? !0 : i > 0 != a > 0 && s > 0 != g > 0;
}
function ec(t, e, n) {
  const r = Math.min(t.x, e.x), o = Math.max(t.x, e.x), i = Math.min(t.y, e.y), a = Math.max(t.y, e.y);
  if (o < n.minX || r > n.maxX || a < n.minY || i > n.maxY) return !1;
  if (t.x >= n.minX && t.x <= n.maxX && t.y >= n.minY && t.y <= n.maxY || e.x >= n.minX && e.x <= n.maxX && e.y >= n.minY && e.y <= n.maxY) return !0;
  const s = { x: n.minX, y: n.minY }, g = { x: n.maxX, y: n.minY }, m = { x: n.maxX, y: n.maxY }, u = { x: n.minX, y: n.maxY };
  return Nn(t, e, s, g) || Nn(t, e, g, m) || Nn(t, e, m, u) || Nn(t, e, u, s);
}
function nc(t, e) {
  for (let n = 1; n < t.length; n++)
    for (const r of e)
      if (ec(t[n - 1], t[n], r)) return !0;
  return !1;
}
function Pr(t) {
  let e = 0;
  for (let n = 1; n < t.length; n++) e += Math.hypot(t[n].x - t[n - 1].x, t[n].y - t[n - 1].y);
  return e;
}
function Kr(t) {
  if (t.length === 0) return { x: 0, y: 0 };
  if (t.length === 1) return { x: t[0].x, y: t[0].y };
  const e = Pr(t);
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
function vn(t, e) {
  return Math.atan2(e.y - t.y, e.x - t.x);
}
function Mo(t, e, n, r) {
  const o = /* @__PURE__ */ new Set([t, e]), i = Math.min(t, e), a = Math.max(t, e), s = zi * 1.2;
  for (const g of n) {
    const m = (r === "x" ? g.minX : g.minY) - s, u = (r === "x" ? g.maxX : g.maxY) + s, y = (d) => d >= i - s * 4 && d <= a + s * 4;
    y(m) && o.add(m), y(u) && o.add(u);
  }
  return [...o].sort((g, m) => Math.abs(g - t) - Math.abs(m - t));
}
function Xi(t) {
  const e = [];
  for (const n of t) {
    const r = e[e.length - 1];
    (!r || r.x !== n.x || r.y !== n.y) && e.push(n);
  }
  return e;
}
function Yi(t) {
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
function rc(t, e, n) {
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
  return Yi(r);
}
function oc(t, e, n) {
  const r = t[e], o = t[e + 1];
  if (!r || !o || !Number.isFinite(n) || r.x !== o.x && r.y !== o.y) return [...t];
  const i = r.x === o.x ? [r, { x: n, y: r.y }, { x: n, y: o.y }, o] : [r, { x: r.x, y: n }, { x: o.x, y: n }, o];
  return Yi([
    ...t.slice(0, e),
    ...i,
    ...t.slice(e + 2)
  ]);
}
function gr(t, e) {
  const n = [], r = [];
  for (const i of t) {
    const a = Xi(i);
    a.length < 2 || (nc(a, e) ? r.push(a) : n.push(a));
  }
  const o = n.length > 0 ? n : r;
  return o.length === 0 ? [] : o.reduce((i, a) => Pr(a) < Pr(i) ? a : i);
}
function So(t) {
  for (let e = 1; e < t.length; e++) {
    if (t[e - 1].x !== t[e].x) return "x";
    if (t[e - 1].y !== t[e].y) return "y";
  }
}
function qe(t, e, n, r) {
  const o = Math.min(t, e), i = Math.max(t, e), a = Math.max(48, Math.abs(e - t) * 0.35, zi * 4);
  if (r === "x") {
    if (n === "e") return i + a;
    if (n === "w") return o - a;
  } else {
    if (n === "s") return i + a;
    if (n === "n") return o - a;
  }
  return t <= e ? o - a : i + a;
}
function ic(t, e, n, r, o) {
  const i = (t.x + e.x) / 2, a = (t.y + e.y) / 2;
  if (n === "u") {
    if (r) {
      const g = qe(t.x, e.x, t.side, "x");
      return [t, { x: g, y: t.y }, { x: g, y: e.y }, e];
    }
    const s = qe(t.y, e.y, t.side, "y");
    return [t, { x: t.x, y: s }, { x: e.x, y: s }, e];
  }
  if (n === "zigzag") {
    if (r) {
      const m = qe(t.x, e.x, t.side, "x"), u = qe(t.y, e.y, t.side, "y");
      return o ? [t, { x: m, y: t.y }, { x: m, y: u }, { x: i, y: u }, { x: i, y: e.y }, e] : [t, { x: m, y: t.y }, { x: m, y: u }, { x: e.x, y: u }, e];
    }
    const s = qe(t.y, e.y, t.side, "y"), g = qe(t.x, e.x, t.side, "x");
    return o ? [t, { x: t.x, y: s }, { x: g, y: s }, { x: g, y: e.y }, e] : [t, { x: t.x, y: s }, { x: g, y: s }, { x: g, y: a }, { x: e.x, y: a }, e];
  }
  return [];
}
function Ni(t, e, n = [], r = "elbow", o = []) {
  if (o.length > 0) return rc(t, e, o);
  const i = t.side ?? (Math.abs(e.x - t.x) >= Math.abs(e.y - t.y) ? "e" : "s"), a = e.side ?? (i === "e" || i === "w" ? "w" : "n"), s = i === "e" || i === "w", g = a === "e" || a === "w", m = Mo(t.x, e.x, n, "x"), u = Mo(t.y, e.y, n, "y"), y = [];
  if (s && g) {
    const b = (t.x + e.x) / 2;
    t.y !== e.y && y.push([t, { x: b, y: t.y }, { x: b, y: e.y }, e]);
    for (const h of m) y.push([t, { x: h, y: t.y }, { x: h, y: e.y }, e]);
    for (const h of u) y.push([t, { x: t.x, y: h }, { x: e.x, y: h }, e]);
  } else if (!s && !g) {
    const b = (t.y + e.y) / 2;
    t.x !== e.x && y.push([t, { x: t.x, y: b }, { x: e.x, y: b }, e]);
    for (const h of u) y.push([t, { x: t.x, y: h }, { x: e.x, y: h }, e]);
    for (const h of m) y.push([t, { x: h, y: t.y }, { x: h, y: e.y }, e]);
  } else if (s) {
    y.push([t, { x: e.x, y: t.y }, e]);
    for (const b of u)
      y.push([t, { x: t.x, y: b }, { x: e.x, y: b }, e]), y.push([t, { x: t.x, y: b }, e]);
    for (const b of m) y.push([t, { x: b, y: t.y }, { x: b, y: e.y }, e]);
  } else {
    y.push([t, { x: t.x, y: e.y }, e]);
    for (const b of u)
      y.push([t, { x: t.x, y: b }, e]), y.push([t, { x: t.x, y: b }, { x: e.x, y: b }, e]);
    for (const b of m) y.push([t, { x: b, y: t.y }, { x: b, y: e.y }, e]);
  }
  const d = gr(y, n);
  if (r === "elbow") return d;
  if (r === "reverse") {
    const b = So(d), h = gr(y.filter((c) => So(c) !== b), n);
    return h.length > 1 ? h : d;
  }
  const v = ic(t, e, r, s, g), p = gr([v], n);
  return p.length > 1 ? p : d;
}
function Pi(t) {
  return t.length < 2 ? 0 : vn(t[t.length - 2], t[t.length - 1]);
}
const { PI: ac } = Math, yn = ac + 1e-4, $o = 0.5, Co = [1, 1];
function Io(t, e, n, r = (o) => o) {
  return t * r(0.5 - e * (0.5 - n));
}
const { min: vr } = Math;
function Ei(t, e, n) {
  let r = vr(1, e / n);
  return vr(1, t + (vr(1, 1 - r) - t) * (r * 0.275));
}
function sc(t) {
  return [-t[0], -t[1]];
}
function be(t, e) {
  return [t[0] + e[0], t[1] + e[1]];
}
function zo(t, e, n) {
  return t[0] = e[0] + n[0], t[1] = e[1] + n[1], t;
}
function Te(t, e) {
  return [t[0] - e[0], t[1] - e[1]];
}
function Er(t, e, n) {
  return t[0] = e[0] - n[0], t[1] = e[1] - n[1], t;
}
function Pe(t, e) {
  return [t[0] * e, t[1] * e];
}
function yr(t, e, n) {
  return t[0] = e[0] * n, t[1] = e[1] * n, t;
}
function cc(t, e) {
  return [t[0] / e, t[1] / e];
}
function Li(t) {
  return [t[1], -t[0]];
}
function br(t, e) {
  let n = e[0];
  return t[0] = e[1], t[1] = -n, t;
}
function Xo(t, e) {
  return t[0] * e[0] + t[1] * e[1];
}
function lc(t, e) {
  return t[0] === e[0] && t[1] === e[1];
}
function uc(t) {
  return Math.hypot(t[0], t[1]);
}
function Yo(t, e) {
  let n = t[0] - e[0], r = t[1] - e[1];
  return n * n + r * r;
}
function Ti(t) {
  return cc(t, uc(t));
}
function dc(t, e) {
  return Math.hypot(t[1] - e[1], t[0] - e[0]);
}
function jr(t, e, n) {
  let r = Math.sin(n), o = Math.cos(n), i = t[0] - e[0], a = t[1] - e[1], s = i * o - a * r, g = i * r + a * o;
  return [s + e[0], g + e[1]];
}
function No(t, e, n, r) {
  let o = Math.sin(r), i = Math.cos(r), a = e[0] - n[0], s = e[1] - n[1], g = a * i - s * o, m = a * o + s * i;
  return t[0] = g + n[0], t[1] = m + n[1], t;
}
function Po(t, e, n) {
  return be(t, Pe(Te(e, t), n));
}
function hc(t, e, n, r) {
  let o = n[0] - e[0], i = n[1] - e[1];
  return t[0] = e[0] + o * r, t[1] = e[1] + i * r, t;
}
function Di(t, e, n) {
  return be(t, Pe(e, n));
}
const Bt = [0, 0], Xe = [0, 0], Ye = [0, 0];
function fc(t, e) {
  let n = Di(t, Ti(Li(Te(t, be(t, [1, 1])))), -e), r = [], o = 1 / 13;
  for (let i = o; i <= 1; i += o) r.push(jr(n, t, yn * 2 * i));
  return r;
}
function mc(t, e, n) {
  let r = [], o = 1 / n;
  for (let i = o; i <= 1; i += o) r.push(jr(e, t, yn * i));
  return r;
}
function pc(t, e, n) {
  let r = Te(e, n), o = Pe(r, 0.5), i = Pe(r, 0.51);
  return [Te(t, o), Te(t, i), be(t, i), be(t, o)];
}
function xc(t, e, n, r) {
  let o = [], i = Di(t, e, n), a = 1 / r;
  for (let s = a; s < 1; s += a) o.push(jr(i, t, yn * 3 * s));
  return o;
}
function gc(t, e, n) {
  return [be(t, Pe(e, n)), be(t, Pe(e, n * 0.99)), Te(t, Pe(e, n * 0.99)), Te(t, Pe(e, n))];
}
function Eo(t, e, n) {
  return t === !1 || t === void 0 ? 0 : t === !0 ? Math.max(e, n) : t;
}
function vc(t, e, n) {
  return t.slice(0, 10).reduce((r, o) => {
    let i = o.pressure;
    return e && (i = Ei(r, o.distance, n)), (r + i) / 2;
  }, t[0].pressure);
}
function yc(t, e = {}) {
  let { size: n = 16, smoothing: r = 0.5, thinning: o = 0.5, simulatePressure: i = !0, easing: a = (z) => z, start: s = {}, end: g = {}, last: m = !1 } = e, { cap: u = !0, easing: y = (z) => z * (2 - z) } = s, { cap: d = !0, easing: v = (z) => --z * z * z + 1 } = g;
  if (t.length === 0 || n <= 0) return [];
  let p = t[t.length - 1].runningLength, b = Eo(s.taper, n, p), h = Eo(g.taper, n, p), c = (n * r) ** 2, l = [], x = [], f = vc(t, i, n), w = Io(n, o, t[t.length - 1].pressure, a), k, C = t[0].vector, S = t[0].point, M = S, X = S, N = M, I = !1;
  for (let z = 0; z < t.length; z++) {
    let { pressure: tt } = t[z], { point: ft, vector: mt, distance: rt, runningLength: st } = t[z], xt = z === t.length - 1;
    if (!xt && p - st < 3) continue;
    o ? (i && (tt = Ei(f, rt, n)), w = Io(n, o, tt, a)) : w = n / 2, k === void 0 && (k = w);
    let A = st < b ? y(st / b) : 1, R = p - st < h ? v((p - st) / h) : 1;
    w = Math.max(0.01, w * Math.min(A, R));
    let D = (xt ? t[z] : t[z + 1]).vector, V = xt ? 1 : Xo(mt, D), Z = Xo(mt, C) < 0 && !I, ht = V !== null && V < 0;
    if (Z || ht) {
      br(Bt, C), yr(Bt, Bt, w);
      for (let L = 0; L <= 1; L += 0.07692307692307693) Er(Xe, ft, Bt), No(Xe, Xe, ft, yn * L), X = [Xe[0], Xe[1]], l.push(X), zo(Ye, ft, Bt), No(Ye, Ye, ft, yn * -L), N = [Ye[0], Ye[1]], x.push(N);
      S = X, M = N, ht && (I = !0);
      continue;
    }
    if (I = !1, xt) {
      br(Bt, mt), yr(Bt, Bt, w), l.push(Te(ft, Bt)), x.push(be(ft, Bt));
      continue;
    }
    hc(Bt, D, mt, V), br(Bt, Bt), yr(Bt, Bt, w), Er(Xe, ft, Bt), X = [Xe[0], Xe[1]], (z <= 1 || Yo(S, X) > c) && (l.push(X), S = X), zo(Ye, ft, Bt), N = [Ye[0], Ye[1]], (z <= 1 || Yo(M, N) > c) && (x.push(N), M = N), f = tt, C = mt;
  }
  let F = [t[0].point[0], t[0].point[1]], W = t.length > 1 ? [t[t.length - 1].point[0], t[t.length - 1].point[1]] : be(t[0].point, [1, 1]), _ = [], j = [];
  if (t.length === 1) {
    if (!(b || h) || m) return fc(F, k || w);
  } else {
    b || h && t.length === 1 || (u ? _.push(...mc(F, x[0], 13)) : _.push(...pc(F, l[0], x[0])));
    let z = Li(sc(t[t.length - 1].vector));
    h || b && t.length === 1 ? j.push(W) : d ? j.push(...xc(W, z, w, 29)) : j.push(...gc(W, z, w));
  }
  return l.concat(j, x.reverse(), _);
}
const Lo = [0, 0];
function To(t) {
  return t != null && t >= 0;
}
function bc(t, e = {}) {
  var d;
  let { streamline: n = 0.5, size: r = 16, last: o = !1 } = e;
  if (t.length === 0) return [];
  let i = 0.15 + (1 - n) * 0.85, a = Array.isArray(t[0]) ? t : t.map(({ x: v, y: p, pressure: b = $o }) => [v, p, b]);
  if (a.length === 2) {
    let v = a[1];
    a = a.slice(0, -1);
    for (let p = 1; p < 5; p++) a.push(Po(a[0], v, p / 4));
  }
  a.length === 1 && (a = [...a, [...be(a[0], Co), ...a[0].slice(2)]]);
  let s = [{ point: [a[0][0], a[0][1]], pressure: To(a[0][2]) ? a[0][2] : 0.25, vector: [...Co], distance: 0, runningLength: 0 }], g = !1, m = 0, u = s[0], y = a.length - 1;
  for (let v = 1; v < a.length; v++) {
    let p = o && v === y ? [a[v][0], a[v][1]] : Po(u.point, a[v], i);
    if (lc(u.point, p)) continue;
    let b = dc(p, u.point);
    if (m += b, v < y && !g) {
      if (m < r) continue;
      g = !0;
    }
    Er(Lo, u.point, p), u = { point: p, pressure: To(a[v][2]) ? a[v][2] : $o, vector: Ti(Lo), distance: b, runningLength: m }, s.push(u);
  }
  return s[0].vector = ((d = s[1]) == null ? void 0 : d.vector) || [0, 0], s;
}
function wc(t, e = {}) {
  return yc(bc(t, e), e);
}
var Fi = wc;
function on(t) {
  if (t.fillColor)
    try {
      return Br(t.fillColor);
    } catch {
      return t.color ? Yt[t.color].bg : Yt.blue.bg;
    }
  return t.color ? Yt[t.color].bg : Yt.blue.bg;
}
function wn(t) {
  if (t.strokeColor)
    try {
      return Br(t.strokeColor);
    } catch {
      return t.color ? Yt[t.color].border : "#2563eb";
    }
  return t.color ? Yt[t.color].border : "#2563eb";
}
function Oi(t) {
  return wn(t);
}
function Ee(t) {
  if (t.textColor)
    try {
      return Br(t.textColor);
    } catch {
      return t.color ? Yt[t.color].text : "#0f172a";
    }
  return t.color ? Yt[t.color].text : "#0f172a";
}
function Ai(t, e, n) {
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
      for (let g = 0; g < 10; g++) {
        const m = Math.PI / 5 * g - Math.PI / 2, u = g % 2 === 0 ? i : a;
        s.push(`${r + u * Math.cos(m)},${o + u * Math.sin(m)}`);
      }
      return s.join(" ");
    }
    default:
      return "";
  }
}
function kc(t) {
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
function Mc(t, e) {
  return e === "highlighter" ? { size: t * 2.5, thinning: 0, smoothing: 0.5, streamline: 0.5, last: !0 } : { size: t, thinning: 0.5, smoothing: 0.62, streamline: 0.62, last: !0 };
}
function On(t, e) {
  return e === "highlighter" ? t * 1.25 : t / 2;
}
function Wi(t, e, n) {
  return t.length < 2 ? [] : Fi(t, Mc(e, n));
}
function Do(t, e, n) {
  if (t.length === 0) return "";
  if (t.length === 1) {
    const [g, m] = t[0], u = On(e, n);
    return `M ${g - u} ${m} A ${u} ${u} 0 1 0 ${g + u} ${m} A ${u} ${u} 0 1 0 ${g - u} ${m} Z`;
  }
  const r = Wi(t, e, n);
  if (r.length === 0) return "";
  if (r.length < 4)
    return r.reduce(
      (g, [m, u], y) => g + (y === 0 ? `M ${m} ${u}` : ` L ${m} ${u}`),
      ""
    ) + " Z";
  const o = r[0], i = r[1], a = r[2];
  let s = `M ${o[0]} ${o[1]} Q ${i[0]} ${i[1]} ${(i[0] + a[0]) / 2} ${(i[1] + a[1]) / 2} T `;
  for (let g = 2; g < r.length - 1; g += 1) {
    const m = r[g], u = r[g + 1];
    s += `${(m[0] + u[0]) / 2} ${(m[1] + u[1]) / 2} `;
  }
  return `${s}Z`;
}
function Sc(t) {
  if (t.length === 0) return "";
  const [e] = t;
  if (t.length <= 2)
    return t.map(([o, i], a) => `${a === 0 ? "M" : "L"} ${o} ${i}`).join(" ");
  let n = `M ${e[0]} ${e[1]}`;
  for (let o = 1; o < t.length - 1; o += 1) {
    const [i, a] = t[o], [s, g] = t[o + 1];
    n += ` Q ${i} ${a} ${Fo(i, s)} ${Fo(a, g)}`;
  }
  const r = t[t.length - 1];
  return `${n} L ${r[0]} ${r[1]}`;
}
function $c(t) {
  return { size: t, thinning: 0.6, smoothing: 0.35, streamline: 0.18, simulatePressure: !1, last: !0 };
}
function _i(t) {
  return t.type === "draw" && t.inkStyle === "raw" && (t.drawMode ?? "pen") === "pen" && Array.isArray(t.pressures) && Array.isArray(t.points) && t.pressures.length === t.points.length && t.points.length >= 2;
}
function Hi(t, e, n) {
  return Fi(t.map(([r, o], i) => [r, o, e[i]]), $c(n));
}
function Cc(t) {
  if (t.length === 0) return "";
  if (t.length < 4)
    return t.reduce((i, [a, s], g) => i + (g === 0 ? `M ${a} ${s}` : ` L ${a} ${s}`), "") + " Z";
  const [e, n, r] = t;
  let o = `M ${e[0]} ${e[1]} Q ${n[0]} ${n[1]} ${(n[0] + r[0]) / 2} ${(n[1] + r[1]) / 2} T `;
  for (let i = 2; i < t.length - 1; i += 1) {
    const a = t[i], s = t[i + 1];
    o += `${(a[0] + s[0]) / 2} ${(a[1] + s[1]) / 2} `;
  }
  return `${o}Z`;
}
function Ic(t, e, n) {
  return Cc(Hi(t, e, n));
}
function Fo(t, e) {
  return Math.round((t + e) / 2 * 1e3) / 1e3;
}
const Oo = /* @__PURE__ */ new WeakMap();
function Lr(t, e = 1) {
  if (t.type !== "draw") return { d: "", filled: !1, width: 0, opacity: 1 };
  const n = t.points ?? [], r = t.strokeWidth ?? 3, o = t.drawMode ?? "pen", i = o === "highlighter" ? 0.35 : 1;
  if (t.inkStyle === void 0 && n.length === 1)
    return { d: kc(n), filled: !1, width: r / e, opacity: i };
  const a = t.inkStyle === "raw", s = n.length > 0 && (n.length === 1 || a && n.every(([m, u]) => m === n[0][0] && u === n[0][1]));
  return !s && _i(t) ? { d: Ic(n, t.pressures, r), filled: !0, width: r, opacity: i } : {
    d: s ? Do([n[0]], r, o) : a ? Sc(n) : Do(n, r, o),
    filled: s || !a,
    width: o === "highlighter" ? r * 2.5 : r,
    opacity: i
  };
}
function Bi(t, e = 1) {
  var o;
  if (t.type !== "draw" || t.inkStyle === void 0 && ((o = t.points) == null ? void 0 : o.length) === 1) return Lr(t, e);
  const n = Oo.get(t);
  if (n) return n;
  const r = Lr(t);
  return Oo.set(t, r), r;
}
function pe(t) {
  return t.replace(/[&<>\"]/g, (e) => e === "&" ? "&amp;" : e === "<" ? "&lt;" : e === ">" ? "&gt;" : "&quot;");
}
function Ki(t) {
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
      const g = { bold: i.bold || s.tagName === "B" || s.tagName === "STRONG", italic: i.italic || s.tagName === "I" || s.tagName === "EM", underline: i.underline || s.tagName === "U" }, m = s.tagName === "DIV" || s.tagName === "P" || s.tagName === "LI";
      m && n[n.length - 1].length > 0 && n.push([]), r(s, g), m && n.push([]);
    });
  };
  return r(e.content, { bold: !1, italic: !1, underline: !1 }), n.filter((o) => o.length > 0);
}
const Ao = /* @__PURE__ */ new WeakMap();
function Zn(t) {
  const e = Ao.get(t);
  if (e !== void 0) return e;
  const n = t.html ? Vn(t.html) : t.text ? pe(t.text).replace(/\n/g, "<br>") : "";
  return Ao.set(t, n), n;
}
function Tr(t) {
  if (t)
    try {
      return js(t);
    } catch {
      return;
    }
}
function nn(t) {
  try {
    return Ii(t);
  } catch {
    return null;
  }
}
function sn(t) {
  return t.html ? Ki(t.html).map((e) => e.map((n) => n.text).join("")).join(`
`) : t.text ?? "";
}
const Pn = 12;
function qt(t) {
  return {
    minX: Math.min(t.x, t.x + t.w),
    minY: Math.min(t.y, t.y + t.h),
    maxX: Math.max(t.x, t.x + t.w),
    maxY: Math.max(t.y, t.y + t.h)
  };
}
function se(t) {
  return { x: t.x + t.w / 2, y: t.y + t.h / 2 };
}
function zc(t, e) {
  if (e.length < 3) return !1;
  let n = !1;
  for (let r = 0, o = e.length - 1; r < e.length; o = r++) {
    const i = e[r], a = e[o];
    if (!i || !a) continue;
    if (ge(t.x, t.y, i.x, i.y, a.x, a.y) <= 1e-9)
      return !0;
    i.y > t.y != a.y > t.y && t.x < (a.x - i.x) * (t.y - i.y) / (a.y - i.y) + i.x && (n = !n);
  }
  return n;
}
function Xt(t) {
  const e = t.rotation ?? 0, n = qt(t);
  if (!e) return n;
  const r = se(t), o = Math.cos(e), i = Math.sin(e), a = [
    [n.minX, n.minY],
    [n.maxX, n.minY],
    [n.maxX, n.maxY],
    [n.minX, n.maxY]
  ].map(([m, u]) => {
    const y = m - r.x, d = u - r.y;
    return [r.x + y * o - d * i, r.y + y * i + d * o];
  }), s = a.map((m) => m[0]), g = a.map((m) => m[1]);
  return { minX: Math.min(...s), minY: Math.min(...g), maxX: Math.max(...s), maxY: Math.max(...g) };
}
function Hn(t, e, n) {
  const r = t.rotation ?? 0;
  if (!r) return { x: e, y: n };
  const o = se(t), i = Math.cos(-r), a = Math.sin(-r), s = e - o.x, g = n - o.y;
  return { x: o.x + s * i - g * a, y: o.y + s * a + g * i };
}
function ge(t, e, n, r, o, i) {
  const a = o - n, s = i - r, g = a * a + s * s, m = g === 0 ? 0 : Math.max(0, Math.min(1, ((t - n) * a + (e - r) * s) / g));
  return Math.hypot(t - (n + m * a), e - (r + m * s));
}
function rn(t, e, n, r, o, i) {
  const a = 8 / r;
  if (t.type === "arrow") {
    const m = (t.strokeWidth ?? 2.5) / r / 2 + a, u = le(t, o ?? /* @__PURE__ */ new Map(), i);
    if (u.routing === "orthogonal" && u.pathPoints && u.pathPoints.length > 1) {
      for (let d = 1; d < u.pathPoints.length; d++) {
        const v = u.pathPoints[d - 1], p = u.pathPoints[d];
        if (ge(e, n, v.x, v.y, p.x, p.y) <= m) return !0;
      }
      return !1;
    }
    if (u.bend === 0) return ge(e, n, u.start.x, u.start.y, u.end.x, u.end.y) <= m;
    let y = u.start;
    for (let d = 1; d <= 16; d++) {
      const v = an(d / 16, u.start, u.control, u.end);
      if (ge(e, n, y.x, y.y, v.x, v.y) <= m) return !0;
      y = v;
    }
    return !1;
  }
  if (t.type === "draw" && t.points) {
    const y = ((t.drawMode ?? "pen") === "highlighter" ? (t.strokeWidth ?? 3) * 2.5 : t.strokeWidth ?? 3) / r / 2 + a;
    if (t.points.length === 1) {
      const [d, v] = t.points[0];
      return Math.hypot(e - d, n - v) <= y;
    }
    for (let d = 1; d < t.points.length; d++) {
      const [v, p] = t.points[d - 1], [b, h] = t.points[d];
      if (ge(e, n, v, p, b, h) <= y) return !0;
    }
    return !1;
  }
  const s = Hn(t, e, n), g = qt(t);
  if (t.type === "frame") {
    const m = s.x >= g.minX - a && s.x <= g.maxX + a && s.y >= g.minY - a && s.y <= g.maxY + a && (s.x <= g.minX + a || s.x >= g.maxX - a || s.y <= g.minY + a || s.y >= g.maxY - a), u = s.x >= g.minX - a && s.x <= g.maxX + a && s.y >= g.minY - 28 / r && s.y <= g.minY;
    return m || u;
  }
  return s.x >= g.minX - a && s.x <= g.maxX + a && s.y >= g.minY - a && s.y <= g.maxY + a;
}
function je(t, e, n) {
  const r = qt(t), o = (r.minX + r.maxX) / 2, i = (r.minY + r.maxY) / 2, a = e - o, s = n - i;
  if (a === 0 && s === 0) return { x: o, y: i, side: "e" };
  const g = (r.maxX - r.minX) / 2, m = (r.maxY - r.minY) / 2, u = g === 0 ? 1 / 0 : Math.abs(g / a), y = m === 0 ? 1 / 0 : Math.abs(m / s);
  return u <= y ? { x: o + a * u, y: i + s * u, side: a >= 0 ? "e" : "w" } : { x: o + a * y, y: i + s * y, side: s >= 0 ? "s" : "n" };
}
function Wo(t, e) {
  const n = qt(t), r = (n.minX + n.maxX) / 2, o = (n.minY + n.maxY) / 2;
  return e === "w" ? { x: n.minX, y: o, side: e } : e === "n" ? { x: r, y: n.minY, side: e } : e === "s" ? { x: r, y: n.maxY, side: e } : { x: n.maxX, y: o, side: "e" };
}
function ji(t, e, n, r) {
  const o = /* @__PURE__ */ new Set([e.id, n, r]);
  return t.filter((i) => !o.has(i.id)).map((i) => {
    const a = Xt(i);
    return { minX: a.minX - Pn, minY: a.minY - Pn, maxX: a.maxX + Pn, maxY: a.maxY + Pn };
  }).filter((i) => i.maxX > i.minX && i.maxY > i.minY);
}
function le(t, e, n = []) {
  const r = t.fromId ? e.get(t.fromId) : void 0, o = t.toId ? e.get(t.toId) : void 0;
  let i = { x: t.x, y: t.y }, a = { x: t.x + t.w, y: t.y + t.h };
  if (r && o) {
    const p = se(r), b = se(o);
    i = je(r, b.x, b.y), a = je(o, p.x, p.y);
  } else r ? i = je(r, a.x, a.y) : o && (a = je(o, i.x, i.y));
  const s = (i.x + a.x) / 2, g = (i.y + a.y) / 2, m = t.bend ?? 0;
  let u = { x: s, y: g };
  if (m !== 0) {
    const p = a.x - i.x, b = a.y - i.y, h = Math.hypot(p, b) || 1;
    u = { x: s + -b / h * m, y: g + p / h * m };
  }
  const y = !!(r || o), d = t.routing ?? (y ? "orthogonal" : m !== 0 ? "curved" : "straight");
  if (d !== "orthogonal") return { start: i, end: a, control: u, bend: m, routing: d };
  r && (i = Wo(r, i.side)), o && (a = Wo(o, a.side));
  const v = ji(n, t, r == null ? void 0 : r.id, o == null ? void 0 : o.id);
  return {
    start: i,
    end: a,
    control: u,
    bend: m,
    routing: d,
    pathPoints: Xi(Ni(i, a, v, t.orthogonalVariant, t.orthogonalWaypoints))
  };
}
function an(t, e, n, r) {
  const o = 1 - t;
  return { x: o * o * e.x + 2 * o * t * n.x + t * t * r.x, y: o * o * e.y + 2 * o * t * n.y + t * t * r.y };
}
function Jn(t, e) {
  if (!t || !e) return null;
  const n = Math.max(t.start, e.start), r = Math.min(t.end, e.end);
  return n <= r ? { start: n, end: r } : null;
}
function Bn(t, e, n, r) {
  if (Math.abs(e) < 1e-12) return t >= n && t <= r ? { start: 0, end: 1 } : null;
  const o = (n - t) / e, i = (r - t) / e;
  return Jn(
    { start: Math.min(o, i), end: Math.max(o, i) },
    { start: 0, end: 1 }
  );
}
function wr(t, e, n, r) {
  const o = e[0] - t[0], i = e[1] - t[1], a = t[0] - n.x, s = t[1] - n.y, g = o * o + i * i;
  if (g < 1e-12)
    return a * a + s * s <= r * r ? { start: 0, end: 1 } : null;
  const m = 2 * (a * o + s * i), u = a * a + s * s - r * r, y = m * m - 4 * g * u;
  if (y < 0) return null;
  const d = Math.sqrt(y);
  return Jn(
    { start: (-m - d) / (2 * g), end: (-m + d) / (2 * g) },
    { start: 0, end: 1 }
  );
}
function Xc(t, e, n, r, o) {
  const i = r.x - n.x, a = r.y - n.y, s = Math.hypot(i, a);
  if (s < 1e-12) return wr(t, e, n, o);
  const g = i / s, m = a / s, u = e[0] - t[0], y = e[1] - t[1], d = t[0] - n.x, v = t[1] - n.y, p = d * g + v * m, b = u * g + y * m, h = d * -m + v * g, c = u * -m + y * g, x = [
    Jn(
      Bn(p, b, 0, s),
      Bn(h, c, -o, o)
    ),
    wr(t, e, n, o),
    wr(t, e, r, o)
  ].filter((f) => f !== null);
  return x.length === 0 ? null : {
    start: Math.min(...x.map((f) => f.start)),
    end: Math.max(...x.map((f) => f.end))
  };
}
function _o(t, e, n) {
  return [t[0] + (e[0] - t[0]) * n, t[1] + (e[1] - t[1]) * n];
}
function Yc(t, e) {
  const n = t[t.length - 1];
  (!n || Math.hypot(e[0] - n[0], e[1] - n[1]) > 1e-9) && t.push([e[0], e[1]]);
}
function Nc(t, e, n, r) {
  let o = n[0][0], i = n[0][1], a = o, s = i;
  for (const [m, u] of n)
    o = Math.min(o, m), i = Math.min(i, u), a = Math.max(a, m), s = Math.max(s, u);
  const g = { ...t, id: e, points: n, x: o, y: i, w: a - o, h: s - i };
  return r && r.length === n.length ? g.pressures = r : delete g.pressures, g;
}
function Pc(t, e) {
  const n = t.slice(0, 480);
  let r = 1, o = `${n}-e${r}`;
  for (; e.has(o); ) o = `${n}-e${++r}`;
  return e.add(o), o;
}
function mn(t, e, n) {
  return (e.x - t.x) * (n.y - t.y) - (e.y - t.y) * (n.x - t.x);
}
function En(t, e, n) {
  return Math.abs(mn(e, n, t)) <= 1e-9 && t.x >= Math.min(e.x, n.x) - 1e-9 && t.x <= Math.max(e.x, n.x) + 1e-9 && t.y >= Math.min(e.y, n.y) - 1e-9 && t.y <= Math.max(e.y, n.y) + 1e-9;
}
function Ec(t, e, n, r) {
  const o = mn(t, e, n), i = mn(t, e, r), a = mn(n, r, t), s = mn(n, r, e);
  return (o > 0 && i < 0 || o < 0 && i > 0) && (a > 0 && s < 0 || a < 0 && s > 0) ? !0 : Math.abs(o) <= 1e-9 && En(n, t, e) || Math.abs(i) <= 1e-9 && En(r, t, e) || Math.abs(a) <= 1e-9 && En(t, n, r) || Math.abs(s) <= 1e-9 && En(e, n, r);
}
function Ho(t, e, n, r) {
  return Ec(t, e, n, r) ? 0 : Math.min(
    ge(t.x, t.y, n.x, n.y, r.x, r.y),
    ge(e.x, e.y, n.x, n.y, r.x, r.y),
    ge(n.x, n.y, t.x, t.y, e.x, e.y),
    ge(r.x, r.y, t.x, t.y, e.x, e.y)
  );
}
function Dr(t, e, n, r) {
  const o = Bn(t.x, e.x - t.x, n.minX - r, n.maxX + r), i = Bn(t.y, e.y - t.y, n.minY - r, n.maxY + r);
  return Jn(o, i) !== null;
}
function Lc(t, e, n, r, o, i, a) {
  const s = 8 / o;
  if (t.type === "arrow") {
    const p = r + (t.strokeWidth ?? 2.5) / o / 2 + s, b = le(t, i, a), h = [];
    if (b.routing === "orthogonal" && b.pathPoints && b.pathPoints.length > 1)
      for (let c = 1; c < b.pathPoints.length; c++)
        h.push([b.pathPoints[c - 1], b.pathPoints[c]]);
    else if (b.bend === 0)
      h.push([b.start, b.end]);
    else {
      let c = b.start;
      for (let l = 1; l <= 16; l++) {
        const x = an(l / 16, b.start, b.control, b.end);
        h.push([c, x]), c = x;
      }
    }
    return h.some(([c, l]) => Ho(e, n, c, l) <= p);
  }
  const g = Hn(t, e.x, e.y), m = Hn(t, n.x, n.y), u = qt(t);
  if (t.type !== "frame") return Dr(g, m, u, r + s);
  const y = r + s, d = [
    { x: u.minX, y: u.minY },
    { x: u.maxX, y: u.minY },
    { x: u.maxX, y: u.maxY },
    { x: u.minX, y: u.maxY }
  ];
  for (let p = 0; p < d.length; p++)
    if (Ho(g, m, d[p], d[(p + 1) % d.length]) <= y) return !0;
  const v = { minX: u.minX, minY: u.minY - 28 / o, maxX: u.maxX, maxY: u.minY };
  return Dr(g, m, v, r);
}
function Rr(t, e, n, r, o, i = {}) {
  const a = [], s = Math.max(o, 0.1), g = r / s, m = new Set(t.map((y) => y.id)), u = new Map(t.map((y) => [y.id, y]));
  for (const y of t) {
    if (y.locked) {
      a.push(y);
      continue;
    }
    if (y.type !== "draw" || !y.points) {
      if (!i.inkOnly && Lc(y, e, n, g, s, u, t)) continue;
      a.push(y);
      continue;
    }
    const v = (y.drawMode ?? "pen") === "highlighter" ? (y.strokeWidth ?? 3) * 2.5 : y.strokeWidth ?? 3, p = g + v / 2, b = qt(y);
    if (!Dr(e, n, b, p)) {
      a.push(y);
      continue;
    }
    if (y.points.length === 0) {
      a.push(y);
      continue;
    }
    if (y.points.length === 1) {
      const [C, S] = y.points[0];
      ge(C, S, e.x, e.y, n.x, n.y) > p && a.push(y);
      continue;
    }
    const h = y.pressures && y.pressures.length === y.points.length ? y.pressures : null, c = [];
    let l = { points: [], pressures: [] }, x = !1;
    const f = (C, S) => {
      const M = l.points.length;
      Yc(l.points, C), l.points.length > M && l.pressures.push(S);
    }, w = (C, S) => h ? h[C - 1] + (h[C] - h[C - 1]) * S : 0, k = () => {
      l.points.length > 1 && c.push(l), l = { points: [], pressures: [] };
    };
    for (let C = 1; C < y.points.length; C++) {
      const S = y.points[C - 1], M = y.points[C], X = Xc(S, M, e, n, p);
      if (!X) {
        l.points.length === 0 && f(S, w(C, 0)), f(M, w(C, 1));
        continue;
      }
      if (x = !0, i.wholeStroke) break;
      X.start > 1e-9 && (l.points.length === 0 && f(S, w(C, 0)), f(_o(S, M, X.start), w(C, X.start))), k(), X.end < 1 - 1e-9 && (f(_o(S, M, X.end), w(C, X.end)), f(M, w(C, 1)));
    }
    if (!x) {
      a.push(y);
      continue;
    }
    i.wholeStroke || (k(), c.forEach((C, S) => {
      const M = S === 0 ? y.id : Pc(y.id, m);
      a.push(Nc(y, M, C.points, h ? C.pressures : void 0));
    }));
  }
  return a;
}
function Tc(t, e, n, r, o, i = {}) {
  return Rr(t, { x: e, y: n }, { x: e, y: n }, r, o, i);
}
function Dc(t, e, n) {
  const r = 6 / n;
  let o = null, i = null;
  const a = [], s = [t.minX, (t.minX + t.maxX) / 2, t.maxX], g = [t.minY, (t.minY + t.maxY) / 2, t.maxY];
  for (const m of e) {
    const u = Xt(m), y = [u.minX, (u.minX + u.maxX) / 2, u.maxX], d = [u.minY, (u.minY + u.maxY) / 2, u.maxY];
    for (const v of s) for (const p of y) {
      const b = p - v;
      Math.abs(b) <= r && (!o || Math.abs(b) < Math.abs(o.delta)) && (o = { delta: b, at: p });
    }
    for (const v of g) for (const p of d) {
      const b = p - v;
      Math.abs(b) <= r && (!i || Math.abs(b) < Math.abs(i.delta)) && (i = { delta: b, at: p });
    }
  }
  return o && a.push({ x1: o.at, y1: t.minY - 1e3, x2: o.at, y2: t.maxY + 1e3 }), i && a.push({ x1: t.minX - 1e3, y1: i.at, x2: t.maxX + 1e3, y2: i.at }), { dx: (o == null ? void 0 : o.delta) ?? 0, dy: (i == null ? void 0 : i.delta) ?? 0, guides: a };
}
const Fc = 14, Oc = (t) => t.type === "draw" || t.type === "arrow";
function Ac(t) {
  const e = [];
  let n = null;
  return t.forEach((r, o) => {
    if (!Oc(r)) {
      n = null;
      return;
    }
    n || (n = { zIndex: o + 1, shapes: [] }, e.push(n)), n.shapes.push(r);
  }), e;
}
function Wc({
  visiblePaintOrder: t,
  selected: e,
  shapeById: n,
  allShapes: r,
  camera: o,
  interaction: i,
  eraserPos: a,
  eraserRadius: s = Fc,
  guides: g,
  marquee: m,
  lasso: u,
  strokeColorOf: y
}) {
  const d = `scale(${o.z}) translate(${-o.x}, ${-o.y})`, v = (p) => {
    if (p.type === "draw" && p.points) {
      const W = p.drawMode ?? "pen", _ = p.strokeWidth ?? 3, j = y(p), z = Bi(p, o.z), tt = e.has(p.id) && /* @__PURE__ */ $(
        "path",
        {
          "data-canvas-selection-halo": p.id,
          d: z.d,
          fill: "none",
          stroke: at.blue,
          strokeOpacity: 0.35,
          strokeWidth: (z.filled ? 0 : z.width) + 6 / o.z,
          strokeLinecap: "round",
          strokeLinejoin: "round"
        },
        `${p.id}-halo`
      );
      return /* @__PURE__ */ K(Q.Fragment, { children: [
        tt,
        /* @__PURE__ */ $(
          "path",
          {
            "data-canvas-vector-shape-id": p.id,
            "data-canvas-vector-shape-type": "draw",
            "data-canvas-draw-mode": W,
            "data-canvas-stroke-width": _,
            "data-canvas-ink-style": p.inkStyle ?? "smoothed",
            d: z.d,
            fill: z.filled ? j : "none",
            stroke: z.filled ? "none" : j,
            strokeWidth: z.width,
            strokeOpacity: W === "highlighter" ? 0.35 : void 0,
            fillOpacity: W === "highlighter" ? 0.35 : void 0,
            strokeLinecap: "round",
            strokeLinejoin: "round"
          }
        )
      ] }, p.id);
    }
    if (p.type !== "arrow") return null;
    const b = e.has(p.id) ? at.blue : y(p), h = le(p, n, r), c = p.strokeWidth ?? 2.5, l = c / o.z, x = Math.max(10, 8 + c * 2), f = Math.max(4, 2 + c), w = x / o.z, k = f / o.z, C = h.routing === "orthogonal" && h.pathPoints ? h.pathPoints : null, S = C && C.length > 1;
    let M, X;
    if (S)
      M = Nr(C), X = Pi(C);
    else if (h.routing === "curved") {
      M = `M ${h.start.x} ${h.start.y} Q ${h.control.x} ${h.control.y} ${h.end.x} ${h.end.y}`;
      const W = an(0.94, h.start, h.control, h.end);
      X = Math.atan2(h.end.y - W.y, h.end.x - W.x);
    } else
      M = `M ${h.start.x} ${h.start.y} L ${h.end.x} ${h.end.y}`, X = Math.atan2(h.end.y - h.start.y, h.end.x - h.start.x);
    const N = S && C.length >= 2 ? vn(C[0], C[1]) : h.routing === "orthogonal" && h.start.side ? h.start.side === "e" ? 0 : h.start.side === "w" ? Math.PI : h.start.side === "s" ? Math.PI / 2 : -Math.PI / 2 : vn(h.start, h.end), I = p.strokeStyle === "dashed" ? `${8 / o.z} ${5 / o.z}` : p.strokeStyle === "dotted" ? `${1.5 / o.z} ${4 / o.z}` : void 0, F = (W, _, j, z) => W === "dot" ? /* @__PURE__ */ $("circle", { "data-canvas-arrow-dot-radius": f, cx: _, cy: j, r: k, fill: b }) : W === "none" ? null : /* @__PURE__ */ $(
      "polygon",
      {
        "data-canvas-arrowhead-size": x,
        points: `${_},${j} ${_ - w * Math.cos(z - 0.4)},${j - w * Math.sin(z - 0.4)} ${_ - w * Math.cos(z + 0.4)},${j - w * Math.sin(z + 0.4)}`,
        fill: b
      }
    );
    return /* @__PURE__ */ K("g", { "data-canvas-vector-shape-id": p.id, "data-canvas-vector-shape-type": "arrow", "data-canvas-routing": h.routing, "data-canvas-stroke-width": c, children: [
      /* @__PURE__ */ $("path", { d: M, fill: "none", stroke: b, strokeWidth: l, strokeLinecap: "round", strokeLinejoin: "round", strokeDasharray: I }),
      F(p.arrowEnd ?? "arrow", h.end.x, h.end.y, X),
      F(p.arrowStart ?? "none", h.start.x, h.start.y, N + Math.PI)
    ] }, p.id);
  };
  return /* @__PURE__ */ K(_t, { children: [
    Ac(t).map((p) => /* @__PURE__ */ $("svg", { "data-canvas-vector-run": "true", className: "absolute inset-0 w-full h-full pointer-events-none overflow-visible", style: { zIndex: p.zIndex }, children: /* @__PURE__ */ $("g", { transform: d, children: p.shapes.map(v) }) }, `run-${p.shapes[0].id}`)),
    /* @__PURE__ */ $("svg", { "data-canvas-vector-overlay": "true", className: "absolute inset-0 w-full h-full pointer-events-none overflow-visible", style: { zIndex: t.length + 2 }, children: /* @__PURE__ */ K("g", { transform: d, children: [
      i.kind === "connect" && i.fromId !== void 0 && i.toX !== void 0 && i.toY !== void 0 && (() => {
        const p = n.get(i.fromId);
        if (!p) return null;
        const b = je(p, i.toX, i.toY), h = i.hoverId ? n.get(i.hoverId) : null, c = h ? je(h, b.x, b.y) : { x: i.toX, y: i.toY }, l = h ? Ni(b, c, ji(r, { id: "__preview" }, p.id, h.id)) : [b, c];
        return /* @__PURE__ */ K("g", { children: [
          /* @__PURE__ */ $("path", { d: Nr(l), stroke: at.blue, strokeWidth: 2 / o.z, strokeDasharray: `${5 / o.z} ${4 / o.z}` }),
          h ? /* @__PURE__ */ $("rect", { x: Xt(h).minX - 3 / o.z, y: Xt(h).minY - 3 / o.z, width: Xt(h).maxX - Xt(h).minX + 6 / o.z, height: Xt(h).maxY - Xt(h).minY + 6 / o.z, fill: "none", stroke: at.blue, strokeWidth: 2 / o.z, rx: 6 / o.z }) : /* @__PURE__ */ $("circle", { cx: c.x, cy: c.y, r: 5 / o.z, fill: at.blue })
        ] });
      })(),
      a && /* @__PURE__ */ $("circle", { cx: a.x, cy: a.y, r: s / o.z, fill: at.roseSoft, stroke: at.rose, strokeWidth: 1 / o.z }),
      g.map((p, b) => /* @__PURE__ */ $("line", { x1: p.x1, y1: p.y1, x2: p.x2, y2: p.y2, stroke: at.pink, strokeWidth: 1 / o.z, strokeDasharray: `${4 / o.z} ${4 / o.z}` }, `guide-${b}`)),
      m && /* @__PURE__ */ $("rect", { x: Math.min(m.startX, m.curX), y: Math.min(m.startY, m.curY), width: Math.abs(m.curX - m.startX), height: Math.abs(m.curY - m.startY), fill: at.marqueeFill, stroke: at.blue, strokeWidth: 1 / o.z }),
      u && u.points.length > 1 && /* @__PURE__ */ $(
        "polygon",
        {
          "data-canvas-lasso": "true",
          points: u.points.map((p) => `${p.x},${p.y}`).join(" "),
          fill: at.marqueeFill,
          stroke: at.blue,
          strokeWidth: 1.5 / o.z,
          strokeDasharray: `${5 / o.z} ${4 / o.z}`,
          strokeLinejoin: "round"
        }
      )
    ] }) })
  ] });
}
const _c = 0.1, Hc = 4, Ri = 14, Ur = { small: 7, medium: Ri, large: 28 }, Je = { size: "medium", inkOnly: !0, wholeStroke: !1 }, Bc = 4, Kn = ["note", "card", "rect", "ellipse", "text", "image", "triangle", "diamond", "hexagon", "star", "frame"], Kc = ["sans", "serif", "mono", "gothic", "korean", "chosunmyjo", "hdhyundai", "custom"], jc = /* @__PURE__ */ new Set([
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
]), Rc = [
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
function Qn(t) {
  return t.replace(/[\u0000-\u001f\u007f]/g, "").replace(/[{}\\]/g, "").trim().slice(0, 120);
}
function Ui(t) {
  return jc.has(t.trim().toLowerCase());
}
function Gi(t) {
  const e = Qn(t);
  return e ? Ui(e) ? e : `"${e.replace(/"/g, '\\"')}"` : "";
}
function Uc(t) {
  return Qn(t).split(",").map((e) => e.trim()).filter(Boolean).map(Gi).filter(Boolean).join(", ");
}
function Vi(t) {
  return Qn(t).split(",").map((e) => e.trim().replace(/^["']|["']$/g, "")).filter(Boolean).join(", ").slice(0, 120);
}
function fn(t) {
  return t.split(",").map((e) => Qn(e).replace(/^["']|["']$/g, "")).filter(Boolean).filter((e) => !Ui(e));
}
const An = Array.from(/* @__PURE__ */ new Set([
  ...Rc,
  ...fn(xe.sans.stack),
  ...fn(xe.serif.stack),
  ...fn(xe.mono.stack),
  ...fn(xe.gothic.stack),
  ...fn(xe.korean.stack)
]));
function Gc() {
  if (typeof document > "u" || !("fonts" in document) || typeof document.fonts.check != "function")
    return An;
  const t = An.filter((e) => {
    const n = Gi(e);
    return n ? document.fonts.check(`12px ${n}`) : !1;
  });
  return t.length > 0 ? t : An;
}
const Vc = {
  note: 14,
  card: 16,
  text: 20,
  rect: 14,
  ellipse: 14,
  frame: 13,
  arrow: 12
}, qc = 24, Zc = 28, qi = 720;
function oe(t) {
  return t.fontSize ?? Vc[t.type] ?? 14;
}
function Gt(t) {
  var e;
  if (!t.fontFamily) return xe.sans.stack;
  if (t.fontFamily === "custom") {
    let n = "";
    try {
      n = Vi(Rs(t.customFontFamily ?? ""));
    } catch {
    }
    return Uc(n) || xe.sans.stack;
  }
  return ((e = xe[t.fontFamily]) == null ? void 0 : e.stack) ?? xe.sans.stack;
}
function re(t) {
  return t.textAlign ? t.textAlign : ["note", "rect", "ellipse", "triangle", "diamond", "hexagon", "star"].includes(t.type) ? "center" : "left";
}
function Jc(t) {
  return t === "serif" || t === "mono" || t === "sans" || t === "custom" || t === "gothic" || t === "korean" || t === "chosunmyjo" || t === "hdhyundai" ? t : "sans";
}
function Qc(t) {
  var e, n, r;
  if ((e = t.html) != null && e.includes('<ul data-list-style="dash">')) return "dash";
  if ((n = t.html) != null && n.includes("<ul>")) return "bullet";
  if ((r = t.html) != null && r.includes("<ol>")) return "number";
}
function tl(t, e) {
  return {
    w: Math.min(qi, Math.max(qc, Math.ceil(t))),
    h: Math.max(Zc, Math.ceil(e))
  };
}
function el(t, e) {
  const n = t.cloneNode(!0);
  n.removeAttribute("id"), n.removeAttribute("role"), n.removeAttribute("aria-label"), n.removeAttribute("aria-multiline"), n.removeAttribute("contenteditable"), n.removeAttribute("data-seeded"), n.innerHTML = Vn(t.innerHTML), (n.textContent || "").length === 0 && (n.innerHTML = "&nbsp;"), Object.assign(n.style, {
    position: "absolute",
    left: "-10000px",
    top: "-10000px",
    width: "max-content",
    minWidth: "0",
    maxWidth: `${qi}px`,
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
    fontSize: `${oe(e)}px`,
    fontFamily: Gt(e)
  }), document.body.appendChild(n);
  const r = n.getBoundingClientRect();
  return n.remove(), tl(r.width, r.height);
}
const Zi = 11;
function nl(t, e, n, r, o) {
  const i = Math.max(1, r);
  if (e.width <= 0 || e.height <= 0 || t.trim() === "") return n;
  const a = (m) => {
    const u = o(t, e.width, m);
    return u.width <= e.width && u.height <= e.height;
  };
  if (a(n)) return n;
  if (!a(i)) return i;
  let s = i, g = n;
  for (; g - s > 0.5; ) {
    const m = (s + g) / 2;
    a(m) ? s = m : g = m;
  }
  return Math.floor(s * 10) / 10;
}
const rl = 200, Ln = /* @__PURE__ */ new Map();
function ol(t, e, n, r) {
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
    o.innerHTML = t ? Vn(t) : "&nbsp;";
  } catch {
    o.innerHTML = "&nbsp;";
  }
  document.body.appendChild(o);
  const i = o.getBoundingClientRect();
  return o.remove(), { width: i.width, height: i.height };
}
function Ji(t) {
  const e = oe(t);
  if (t.type !== "note") return e;
  const n = Math.max(0, t.w - 24), r = Math.max(0, t.h - 24), o = `${t.fontFamily ?? "sans"}|${t.customFontFamily ?? ""}|${t.textAlign ?? ""}|${t.html ?? ""}|${t.text ?? ""}|${t.w}x${t.h}|${e}`, i = Ln.get(o);
  if (i !== void 0) return i;
  const a = Gt(t), s = t.html ? t.html : pe(t.text ?? "").replace(/\n/g, "<br>"), g = nl(
    s,
    { width: n, height: r },
    e,
    Zi,
    (m, u, y) => ol(m, a, u, y)
  );
  return Ln.size >= rl && Ln.clear(), Ln.set(o, g), g;
}
const il = /* @__PURE__ */ new Set(["note", "card", "text", "rect", "ellipse", "triangle", "diamond", "hexagon", "star", "frame", "arrow"]);
function al(t) {
  var e, n;
  return t.type === "draw" || t.type === "arrow" ? !1 : !!t.link || (t.votes ?? 0) > 0 || (((e = t.comments) == null ? void 0 : e.length) ?? 0) > 0 || (((n = t.tags) == null ? void 0 : n.length) ?? 0) > 0;
}
function sl({
  visiblePaintOrder: t,
  selected: e,
  editingId: n,
  camera: r,
  shapeById: o,
  allShapes: i,
  peerCursors: a,
  hoveredShapeId: s,
  dotsEnabled: g,
  isDarkMode: m,
  renderEditor: u,
  renderShapeBody: y,
  setEditingId: d,
  onBendHandleDown: v,
  onOrthogonalSegmentHandleDown: p,
  onResizeHandleDown: b,
  onRotateHandleDown: h,
  onSelectionRotateHandleDown: c,
  onConnectHandleDown: l,
  onArrowEndpointDown: x
}) {
  return /* @__PURE__ */ K(_t, { children: [
    t.map((f, w) => {
      const k = { zIndex: w + 1, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` };
      if (f.type === "draw") return null;
      if (f.type === "arrow") {
        const M = le(f, o, i), X = M.routing === "orthogonal" && M.pathPoints ? Kr(M.pathPoints) : M.routing === "curved" ? an(0.5, M.start, M.control, M.end) : { x: (M.start.x + M.end.x) / 2, y: (M.start.y + M.end.y) / 2 }, N = n === f.id, I = Zn(f), F = e.has(f.id), W = sn(f).trim(), _ = I || (F ? "관계 입력" : "");
        return !_ && !N ? null : /* @__PURE__ */ $("div", { "data-canvas-paint-id": f.id, className: "absolute top-0 left-0 origin-top-left", style: k, children: /* @__PURE__ */ $("div", { "data-canvas-arrow-label-hit-area": !0, className: "absolute flex items-center justify-center", style: { left: X.x - 90, top: X.y - 18, width: 180, height: 36 }, onDoubleClick: (j) => {
          j.stopPropagation(), d(f.id);
        }, children: (_ || N) && /* @__PURE__ */ $(
          "div",
          {
            "data-canvas-arrow-label": "true",
            "aria-label": W ? `관계 설명: ${W}` : "관계 설명 입력",
            title: N ? void 0 : W ? "더블클릭하여 관계 설명 편집" : "더블클릭하여 관계 입력",
            className: `px-3 py-1 rounded-full border-2 shadow-sm ${m ? "bg-slate-900 border-slate-600 text-slate-100" : "bg-white border-slate-300 text-slate-800"}`,
            style: {
              fontSize: oe(f),
              fontFamily: Gt(f),
              maxWidth: "100%",
              minWidth: N ? 120 / r.z : void 0,
              minHeight: N ? 28 / r.z : void 0,
              color: f.textColor
            },
            children: N ? u("text-center whitespace-nowrap") : /* @__PURE__ */ $("span", { dangerouslySetInnerHTML: { __html: _ } }, "canvas-view")
          }
        ) }) }, f.id);
      }
      const C = e.has(f.id), S = qt(f);
      return /* @__PURE__ */ $("div", { "data-canvas-paint-id": f.id, className: "absolute top-0 left-0 origin-top-left", style: k, children: /* @__PURE__ */ $(
        "div",
        {
          "data-canvas-locked": f.locked ? "true" : void 0,
          "data-canvas-shape-id": f.id,
          "data-canvas-shape-type": f.type,
          "data-canvas-selected": C ? "true" : void 0,
          "data-canvas-text-align": re(f),
          "data-canvas-text-color": f.textColor,
          "data-canvas-font-size": oe(f),
          "data-canvas-font-family": f.fontFamily === "custom" ? f.customFontFamily ?? "custom" : f.fontFamily ?? "sans",
          "data-canvas-manual-size": f.manualSize ? "true" : void 0,
          "data-canvas-group-id": f.groupId,
          "data-canvas-list-kind": Qc(f),
          onDoubleClick: (M) => {
            M.stopPropagation(), !f.locked && il.has(f.type) && d(f.id);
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
      const w = qt(f);
      return /* @__PURE__ */ $("div", { "data-canvas-selection-id": f.id, className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ K("div", { className: "absolute", style: { left: w.minX, top: w.minY, width: w.maxX - w.minX, height: w.maxY - w.minY, transform: f.rotation ? `rotate(${f.rotation}rad)` : void 0, transformOrigin: "center" }, children: [
        /* @__PURE__ */ $("div", { "data-canvas-selection-box": "true", className: "absolute -inset-0.5 pointer-events-none", style: { outline: `${2 / r.z}px solid ${at.blue}` } }),
        /* @__PURE__ */ K(_t, { children: [
          ["nw", "ne", "sw", "se"].map((k) => /* @__PURE__ */ $("div", { "data-canvas-resize-handle": k, onPointerDown: (C) => b(C, f, k), className: "absolute pointer-events-auto z-20 bg-white border-2 border-blue-600 rounded-sm", style: { width: 10 / r.z, height: 10 / r.z, cursor: `${k}-resize`, left: k.includes("w") ? -5 / r.z : void 0, right: k.includes("e") ? -5 / r.z : void 0, top: k.includes("n") ? -5 / r.z : void 0, bottom: k.includes("s") ? -5 / r.z : void 0 } }, k)),
          /* @__PURE__ */ $("div", { onPointerDown: (k) => h(k, f), "data-canvas-rotate-handle": "shape", title: "드래그해서 회전 (Shift로 15도 단위)", className: "absolute pointer-events-auto z-20 bg-blue-600 rounded-full", style: { width: 16 / r.z, height: 16 / r.z, left: "50%", marginLeft: -8 / r.z, top: -32 / r.z, cursor: "grab", touchAction: "none" } })
        ] })
      ] }) }, `selection-${f.id}`);
    }),
    (e.size > 1 || i.some((f) => f.type === "draw" && e.has(f.id))) && (() => {
      const f = i.filter((C) => e.has(C.id));
      if (f.length === 0) return null;
      const w = f.some((C) => !C.locked), k = f.reduce((C, S) => {
        const M = Xt(S);
        return {
          minX: Math.min(C.minX, M.minX),
          minY: Math.min(C.minY, M.minY),
          maxX: Math.max(C.maxX, M.maxX),
          maxY: Math.max(C.maxY, M.maxY)
        };
      }, Xt(f[0]));
      return /* @__PURE__ */ $("div", { "data-canvas-selection-group": "true", className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ $("div", { className: "absolute", style: { left: k.minX, top: k.minY, width: k.maxX - k.minX, height: k.maxY - k.minY, outline: `${2 / r.z}px solid ${at.blue}` }, children: w && /* @__PURE__ */ $("div", { "data-canvas-rotate-handle": "selection", onPointerDown: c, title: "드래그해서 회전 (Shift로 15도 단위)", className: "absolute pointer-events-auto bg-blue-600 rounded-full", style: { width: 16 / r.z, height: 16 / r.z, left: "50%", marginLeft: -8 / r.z, top: -32 / r.z, cursor: "grab", touchAction: "none" } }) }) });
    })(),
    g !== !1 && t.filter((f) => Kn.includes(f.type) && (e.has(f.id) || f.id === s || f.locked)).map((f) => {
      const w = qt(f), k = w.maxX - w.minX, C = w.maxY - w.minY, S = Math.min(40 / r.z, Math.max(16 / r.z, Math.min(k, C) * 0.6)), M = 10 / r.z;
      return /* @__PURE__ */ $("div", { className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ $("div", { className: "absolute", style: { left: w.minX, top: w.minY, width: k, height: C, transform: f.rotation ? `rotate(${f.rotation}rad)` : void 0, transformOrigin: "center" }, children: ["n", "s", "w", "e"].map((X) => {
        const N = X === "n" ? { left: "50%", top: -S / 2, marginLeft: -S / 2 } : X === "s" ? { left: "50%", bottom: -S / 2, marginLeft: -S / 2 } : X === "w" ? { top: "50%", left: -S / 2, marginTop: -S / 2 } : { top: "50%", right: -S / 2, marginTop: -S / 2 };
        return /* @__PURE__ */ $(
          "div",
          {
            "data-canvas-connect-dot": X,
            onPointerDown: (I) => l(I, f),
            title: "드래그해서 연결 (관계 생성)",
            className: "absolute pointer-events-auto z-20 flex items-center justify-center",
            style: { ...N, width: S, height: S, cursor: "crosshair" },
            children: /* @__PURE__ */ $("div", { className: "rounded-full bg-blue-600 border-2 border-white shadow-sm", style: { width: M, height: M } })
          },
          `dot-${X}`
        );
      }) }) }, `connect-${f.id}`);
    }),
    e.size === 1 && i.filter((f) => f.type === "arrow" && !f.locked && e.has(f.id)).map((f) => {
      const w = le(f, o, i), k = (C, S) => ({
        left: (C.x - r.x) * r.z - S / 2,
        top: (C.y - r.y) * r.z - S / 2
      });
      return /* @__PURE__ */ K(Q.Fragment, { children: [
        w.routing === "orthogonal" && w.pathPoints && w.pathPoints.length > 2 ? w.pathPoints.slice(0, -1).map((C, S) => {
          var N;
          const M = (N = w.pathPoints) == null ? void 0 : N[S + 1];
          if (!M) return null;
          const X = { x: (C.x + M.x) / 2, y: (C.y + M.y) / 2 };
          return /* @__PURE__ */ $("div", { "data-canvas-arrow-segment-handle": S, onPointerDown: (I) => p(I, f, S), title: "드래그해서 직각선 구간 이동", className: "absolute z-50 pointer-events-auto rounded-sm bg-white border-2 border-blue-600", style: { zIndex: t.length + 3, width: 12, height: 12, ...k(X, 12), cursor: C.x === M.x ? "ew-resize" : "ns-resize" } }, `segment-${S}`);
        }) : w.routing === "curved" && /* @__PURE__ */ $("div", { "data-canvas-arrow-bend-handle": !0, onPointerDown: (C) => v(C, f), title: "드래그해서 곡선 휘기", className: "absolute z-50 pointer-events-auto rounded-full bg-white border-2 border-blue-600", style: { zIndex: t.length + 3, width: 10, height: 10, left: (w.start.x + w.end.x) / 2 * r.z - r.x * r.z - 5, top: (w.start.y + w.end.y) / 2 * r.z - r.y * r.z - 10, cursor: "grab" } }),
        ["start", "end"].map((C) => {
          const S = C === "start" ? w.start : w.end;
          return /* @__PURE__ */ $("div", { "data-canvas-arrow-endpoint": C, onPointerDown: (M) => x(M, f, C), title: "드래그해서 끝점 이동 (노드 위에 놓으면 연결)", className: "absolute z-50 pointer-events-auto bg-white border-2 border-blue-600 rounded-full", style: { zIndex: t.length + 3, width: 12, height: 12, ...k(S, 12), cursor: "grab" } }, C);
        })
      ] }, `arrow-handles-${f.id}`);
    }),
    i.filter((f) => f.locked).map((f) => {
      const w = qt(f);
      return /* @__PURE__ */ $("div", { "data-canvas-lock-badge": f.id, title: "잠김", "aria-label": "잠긴 개체", className: "absolute pointer-events-none z-40", style: { zIndex: t.length + 4, left: (w.maxX - r.x) * r.z - 18, top: (w.minY - r.y) * r.z + 2 }, children: /* @__PURE__ */ K("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: m ? "#cbd5e1" : "#475569", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
        /* @__PURE__ */ $("rect", { x: "5", y: "11", width: "14", height: "9", rx: "2", fill: m ? "#1e293b" : "#fff" }),
        /* @__PURE__ */ $("path", { d: "M8 11V7a4 4 0 0 1 8 0v4" })
      ] }) }, `lock-badge-${f.id}`);
    }),
    t.filter(al).map((f) => {
      var W;
      const w = qt(f), k = f.votes ?? 0, C = ((W = f.comments) == null ? void 0 : W.length) ?? 0, S = f.tags ?? [], M = S.slice(0, 3), X = S.length - M.length, N = m ? at.slate600 : at.white, I = m ? at.white : at.slate600, F = {
        height: 22,
        display: "flex",
        alignItems: "center",
        background: N,
        color: I,
        fontSize: 12,
        fontWeight: 600,
        lineHeight: 1,
        boxShadow: "0 1px 3px rgba(15,23,42,0.3)"
      };
      return /* @__PURE__ */ K(
        "div",
        {
          "data-canvas-shape-badges": f.id,
          className: "absolute z-40 flex items-center gap-1 pointer-events-none",
          style: {
            zIndex: t.length + 4,
            left: (w.maxX - r.x) * r.z - 6,
            top: (w.minY - r.y) * r.z + 6,
            transform: "translateX(-100%)"
          },
          children: [
            f.link && /* @__PURE__ */ $(
              "a",
              {
                href: f.link,
                target: "_blank",
                rel: "noopener noreferrer",
                "data-canvas-link-badge": "true",
                "aria-label": "링크 열기",
                title: "링크 열기",
                onPointerDown: (_) => _.stopPropagation(),
                onClick: (_) => _.stopPropagation(),
                className: "pointer-events-auto flex items-center justify-center rounded-full shrink-0",
                style: { ...F, width: 22, justifyContent: "center", borderRadius: 999 },
                children: /* @__PURE__ */ K("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                  /* @__PURE__ */ $("path", { d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" }),
                  /* @__PURE__ */ $("path", { d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" })
                ] })
              }
            ),
            k > 0 && /* @__PURE__ */ K("span", { "data-canvas-votes-badge": "true", className: "flex items-center gap-0.5 rounded-full shrink-0", style: { ...F, padding: "0 7px" }, children: [
              /* @__PURE__ */ K("svg", { width: "11", height: "11", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: [
                /* @__PURE__ */ $("path", { d: "M7 10v12" }),
                /* @__PURE__ */ $("path", { d: "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" })
              ] }),
              k
            ] }),
            C > 0 && /* @__PURE__ */ K("span", { "data-canvas-comments-badge": "true", className: "flex items-center gap-0.5 rounded-full shrink-0", style: { ...F, padding: "0 7px" }, children: [
              /* @__PURE__ */ $("svg", { width: "11", height: "11", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ $("path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z" }) }),
              C
            ] }),
            M.map((_) => /* @__PURE__ */ $("span", { "data-canvas-tag-chip": "true", className: "rounded-full px-1.5 shrink-0", style: F, children: _ }, _)),
            X > 0 && /* @__PURE__ */ K("span", { "data-canvas-tag-more": "true", className: "rounded-full px-1.5 shrink-0", style: F, children: [
              "+",
              X
            ] })
          ]
        },
        `meta-${f.id}`
      );
    }),
    a == null ? void 0 : a.map((f) => /* @__PURE__ */ K("div", { className: "absolute pointer-events-none z-40", style: { zIndex: t.length + 4, left: (f.x - r.x) * r.z, top: (f.y - r.y) * r.z, transform: "translate(-2px, -2px)" }, children: [
      /* @__PURE__ */ $("svg", { width: "20", height: "24", viewBox: "0 0 20 24", children: /* @__PURE__ */ $("path", { d: "M 1 1 L 1 18 L 6 13 L 9 20 L 12 19 L 9 12 L 15 12 Z", fill: f.color, stroke: at.white, strokeWidth: "1.5", strokeLinejoin: "round" }) }),
      /* @__PURE__ */ $("div", { className: "mt-1 px-1.5 py-0.5 rounded text-[11px] font-medium text-white whitespace-nowrap", style: { background: f.color }, children: f.name })
    ] }, f.id))
  ] });
}
function cl(t, e, n, r, o) {
  var C;
  const i = pt(null), [a, s] = dt({ width: 380, height: 260 });
  ve(() => {
    const S = i.current;
    if (!S) return;
    const M = () => {
      const N = Math.max(1, Math.ceil(S.getBoundingClientRect().width)), I = Math.max(1, Math.ceil(S.getBoundingClientRect().height));
      s((F) => F.width === N && F.height === I ? F : { width: N, height: I });
    };
    if (M(), typeof ResizeObserver > "u") return;
    const X = new ResizeObserver(M);
    return X.observe(S), () => X.disconnect();
  }, [t, n, e]);
  const g = a.width, m = a.height, u = e.reduce((S, M) => {
    const X = Xt(M);
    return {
      minX: Math.min(S.minX, X.minX),
      minY: Math.min(S.minY, X.minY),
      maxX: Math.max(S.maxX, X.maxX),
      maxY: Math.max(S.maxY, X.maxY)
    };
  }, Xt(t)), y = (u.minX - r.x) * r.z, d = (u.minY - r.y) * r.z, v = (u.maxX - r.x) * r.z, p = (u.maxY - r.y) * r.z, b = Math.max(8, o.width - g - 8), h = Math.max(8, o.height - m - 8), c = (S, M) => ({ left: Math.min(Math.max(8, S), b), top: Math.min(Math.max(8, M), h) }), l = [
    c((y + v) / 2 - g / 2, d - m - 12),
    c((y + v) / 2 - g / 2, p + 12),
    c((o.width - g) / 2, 12),
    c(y - g - 12, d + (p - d - m) / 2),
    c(v + 12, d + (p - d - m) / 2)
  ], x = n.map((S) => {
    const M = Xt(S);
    return { left: (M.minX - r.x) * r.z, top: (M.minY - r.y) * r.z, right: (M.maxX - r.x) * r.z, bottom: (M.maxY - r.y) * r.z };
  });
  if (t.type === "arrow") {
    const S = le(t, new Map(n.map((I) => [I.id, I])), n), M = S.routing === "orthogonal" && S.pathPoints ? Kr(S.pathPoints) : { x: (S.start.x + S.end.x) / 2, y: (S.start.y + S.end.y) / 2 }, X = 180 * r.z, N = 36 * r.z;
    x.push({
      left: (M.x - r.x) * r.z - X / 2,
      top: (M.y - r.y) * r.z - N / 2,
      right: (M.x - r.x) * r.z + X / 2,
      bottom: (M.y - r.y) * r.z + N / 2
    });
  }
  const f = l[0], w = (S, M) => {
    const X = Math.max(0, Math.min(S.left + g, M.right) - Math.max(S.left, M.left)), N = Math.max(0, Math.min(S.top + m, M.bottom) - Math.max(S.top, M.top));
    return X * N;
  }, k = ((C = l.map((S) => ({
    candidate: S,
    overlap: x.reduce((M, X) => M + w(S, X), 0),
    distance: Math.hypot(S.left - f.left, S.top - f.top)
  })).sort((S, M) => S.overlap - M.overlap || S.distance - M.distance)[0]) == null ? void 0 : C.candidate) ?? f;
  return { inspectorRef: i, position: k };
}
function Gr(t) {
  var e;
  return t.type === "card" && ((e = t.category) == null ? void 0 : e.toLowerCase()) === "diagram";
}
function ll(t) {
  const e = t.type === "image" ? [] : ["color"];
  return t.type === "arrow" ? e.push("arrow") : t.type !== "image" && t.type !== "draw" && e.push("text"), e.push("arrange"), Gr(t) && e.push("diagram"), e;
}
function td(t) {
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
const ul = "#3b82f6";
function Ke(t, e, n) {
  return Math.min(n, Math.max(e, t));
}
function Wn(t) {
  return Math.round(Ke(t, 0, 255)).toString(16).padStart(2, "0");
}
function dl(t) {
  const e = t.trim().endsWith("%"), n = Number.parseFloat(t);
  return Number.isFinite(n) ? e ? n * 2.55 : n : 0;
}
function xn(t) {
  var i, a;
  const e = t.trim().toLowerCase(), n = (i = e.match(/^#([0-9a-f]{3,8})$/i)) == null ? void 0 : i[1];
  if (n)
    return n.length === 3 || n.length === 4 ? `#${n.slice(0, 3).split("").map((s) => `${s}${s}`).join("")}` : `#${n.slice(0, 6)}`;
  const r = (a = e.match(/^rgba?\(([^)]+)\)$/)) == null ? void 0 : a[1];
  if (r) {
    const s = r.split(/[,/\s]+/).filter(Boolean).slice(0, 3).map(dl);
    if (s.length === 3) return `#${s.map(Wn).join("")}`;
  }
  return {
    black: "#000000",
    blue: "#0000ff",
    green: "#008000",
    red: "#ff0000",
    white: "#ffffff",
    yellow: "#ffff00"
  }[e] ?? ul;
}
function Bo(t) {
  const e = xn(t).slice(1), n = Number.parseInt(e.slice(0, 2), 16) / 255, r = Number.parseInt(e.slice(2, 4), 16) / 255, o = Number.parseInt(e.slice(4, 6), 16) / 255, i = Math.max(n, r, o), a = Math.min(n, r, o), s = i - a;
  let g = 0;
  return s !== 0 && (i === n ? g = 60 * ((r - o) / s % 6) : i === r ? g = 60 * ((o - n) / s + 2) : g = 60 * ((n - r) / s + 4)), g < 0 && (g += 360), { hue: g, saturation: i === 0 ? 0 : s / i, value: i };
}
function Ko({ hue: t, saturation: e, value: n }) {
  const r = (t % 360 + 360) % 360, o = n * e, i = o * (1 - Math.abs(r / 60 % 2 - 1)), a = n - o;
  let s = 0, g = 0, m = 0;
  return r < 60 ? [s, g, m] = [o, i, 0] : r < 120 ? [s, g, m] = [i, o, 0] : r < 180 ? [s, g, m] = [0, o, i] : r < 240 ? [s, g, m] = [0, i, o] : r < 300 ? [s, g, m] = [i, 0, o] : [s, g, m] = [o, 0, i], `#${Wn((s + a) * 255)}${Wn((g + a) * 255)}${Wn((m + a) * 255)}`;
}
function hl(t, e) {
  return Math.abs(t.hue - e.hue) < 0.01 && Math.abs(t.saturation - e.saturation) < 1e-3 && Math.abs(t.value - e.value) < 1e-3;
}
function Qi({ value: t, onChange: e }) {
  const [n, r] = dt(() => Bo(t)), o = pt(null), i = pt(null), a = pt(null);
  Wt(() => {
    const l = Bo(t);
    r((x) => hl(x, l) ? x : l);
  }, [t]);
  const s = (l) => {
    r(l), e(Ko(l));
  }, g = (l) => {
    var C;
    const x = (C = o.current) == null ? void 0 : C.getBoundingClientRect();
    if (!x) return;
    const f = l.clientX - (x.left + x.width / 2), w = l.clientY - (x.top + x.height / 2), k = Math.atan2(w, f) * 180 / Math.PI + 90;
    s({ ...n, hue: (k + 360) % 360 });
  }, m = (l) => {
    var f;
    const x = (f = i.current) == null ? void 0 : f.getBoundingClientRect();
    x && s({
      ...n,
      saturation: Ke((l.clientX - x.left) / x.width, 0, 1),
      value: Ke(1 - (l.clientY - x.top) / x.height, 0, 1)
    });
  }, u = (l, x) => {
    var f, w;
    x.button !== 0 && x.pointerType !== "touch" || (x.preventDefault(), x.stopPropagation(), a.current = l, (w = (f = x.currentTarget).setPointerCapture) == null || w.call(f, x.pointerId), l === "hue" ? g(x) : m(x));
  }, y = (l) => {
    a.current && (l.preventDefault(), a.current === "hue" ? g(l) : m(l));
  }, d = (l) => {
    var x, f;
    a.current = null;
    try {
      (f = (x = l.currentTarget).releasePointerCapture) == null || f.call(x, l.pointerId);
    } catch {
      return;
    }
  }, v = (n.hue - 90) * Math.PI / 180, p = 53, b = {
    left: 66 + Math.cos(v) * p,
    top: 66 + Math.sin(v) * p
  }, h = Ko({ hue: n.hue, saturation: 1, value: 1 }), c = (l) => s({ ...n, hue: (n.hue + l + 360) % 360 });
  return /* @__PURE__ */ K("div", { className: "canvas-color-wheel", "data-canvas-color-wheel": !0, children: [
    /* @__PURE__ */ K(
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
        onPointerUp: d,
        onKeyDown: (l) => {
          (l.key === "ArrowLeft" || l.key === "ArrowDown") && (l.preventDefault(), c(-1)), (l.key === "ArrowRight" || l.key === "ArrowUp") && (l.preventDefault(), c(1));
        },
        children: [
          /* @__PURE__ */ $("div", { className: "canvas-color-wheel-core", style: { background: t } }),
          /* @__PURE__ */ $("span", { className: "canvas-color-wheel-hue-marker", style: { left: b.left, top: b.top } })
        ]
      }
    ),
    /* @__PURE__ */ $(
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
        style: { backgroundColor: h },
        onPointerDown: (l) => u("sv", l),
        onPointerMove: y,
        onPointerUp: d,
        onKeyDown: (l) => {
          const x = l.shiftKey ? 0.1 : 0.02;
          l.key === "ArrowLeft" && (l.preventDefault(), s({ ...n, saturation: Ke(n.saturation - x, 0, 1) })), l.key === "ArrowRight" && (l.preventDefault(), s({ ...n, saturation: Ke(n.saturation + x, 0, 1) })), l.key === "ArrowDown" && (l.preventDefault(), s({ ...n, value: Ke(n.value - x, 0, 1) })), l.key === "ArrowUp" && (l.preventDefault(), s({ ...n, value: Ke(n.value + x, 0, 1) }));
        },
        children: /* @__PURE__ */ $("span", { className: "canvas-color-wheel-sv-marker", style: { left: `${n.saturation * 100}%`, top: `${(1 - n.value) * 100}%` } })
      }
    ),
    /* @__PURE__ */ K("div", { className: "canvas-color-wheel-value", "aria-live": "polite", children: [
      /* @__PURE__ */ $("span", { className: "canvas-color-wheel-preview", style: { background: t }, "aria-hidden": "true" }),
      /* @__PURE__ */ $("span", { children: xn(t).toUpperCase() })
    ] })
  ] });
}
function fl({ s: t, isDarkMode: e, editing: n, installedFontFamilies: r, patchSelected: o, applyFormat: i, applyList: a, applyCustomFontFamily: s }) {
  const g = oe(t), m = e ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100";
  return /* @__PURE__ */ K(_t, { children: [
    "      ",
    /* @__PURE__ */ K("div", { className: "flex flex-wrap items-center gap-2 pointer-events-none", children: [
      /* @__PURE__ */ $("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "텍스트" }),
      /* @__PURE__ */ K("label", { title: "글씨 색", className: "pointer-events-auto w-8 h-8 rounded-lg border relative overflow-hidden cursor-pointer flex items-center justify-center text-[11px] font-bold shadow-sm", style: { background: Ee(t), color: at.white, mixBlendMode: "normal" }, children: [
        /* @__PURE__ */ $("span", { "aria-hidden": "true", children: "A" }),
        /* @__PURE__ */ $("input", { "data-canvas-control": "text-color", type: "color", "aria-label": "글씨 색", value: t.textColor ?? Ee(t), onChange: (u) => o({ textColor: u.target.value }), className: "absolute inset-0 opacity-0 cursor-pointer" })
      ] }),
      /* @__PURE__ */ K("div", { className: `pointer-events-none flex items-center gap-0.5 px-1 rounded-lg border ${e ? "border-slate-700 bg-slate-950/60" : "border-slate-200 bg-slate-50"}`, children: [
        /* @__PURE__ */ $("span", { className: "px-1 text-[10px] font-medium opacity-60", children: "크기" }),
        /* @__PURE__ */ $("button", { type: "button", title: "글씨 작게", "aria-label": "글씨 작게", onClick: () => o({ fontSize: Math.max(8, g - 2) }), className: `pointer-events-auto w-7 h-7 rounded-md flex items-center justify-center ${m}`, children: /* @__PURE__ */ $(mi, { className: "w-3.5 h-3.5" }) }),
        /* @__PURE__ */ $("span", { className: "pointer-events-none w-8 text-center text-xs font-semibold tabular-nums", children: g }),
        /* @__PURE__ */ $("button", { type: "button", title: "글씨 크게", "aria-label": "글씨 크게", onClick: () => o({ fontSize: Math.min(96, g + 2) }), className: `pointer-events-auto w-7 h-7 rounded-md flex items-center justify-center ${m}`, children: /* @__PURE__ */ $(pi, { className: "w-3.5 h-3.5" }) })
      ] }),
      /* @__PURE__ */ K("label", { className: `pointer-events-auto relative flex items-center h-8 rounded-lg border ${e ? "bg-slate-950 border-slate-700" : "bg-white border-slate-200"}`, children: [
        /* @__PURE__ */ $("select", { title: "글꼴", "aria-label": "글꼴", value: t.fontFamily ?? "sans", onChange: (u) => {
          const y = Jc(u.target.value);
          o(y === "custom" ? { fontFamily: "custom", customFontFamily: t.customFontFamily } : { fontFamily: y, customFontFamily: void 0 });
        }, className: `h-full min-w-20 appearance-none bg-transparent rounded-lg text-xs font-medium pl-2 pr-7 outline-none ${e ? "text-slate-200" : "text-slate-700"}`, children: Kc.map((u) => /* @__PURE__ */ $("option", { value: u, className: e ? "bg-slate-900 text-slate-200" : "bg-white text-slate-800", children: xe[u].label }, u)) }),
        /* @__PURE__ */ $(ss, { className: "pointer-events-none absolute right-1.5 w-3.5 h-3.5 opacity-60" })
      ] }),
      t.fontFamily === "custom" && /* @__PURE__ */ K(_t, { children: [
        /* @__PURE__ */ $("input", { type: "text", list: `canvas-font-families-${t.id}`, title: "폰트 직접입력", "aria-label": "폰트 직접입력", defaultValue: t.customFontFamily ?? "", onBlur: (u) => s(u.target.value), onChange: (u) => u.currentTarget.value && s(u.currentTarget.value), onKeyDown: (u) => {
          u.key === "Enter" && (u.preventDefault(), s(u.currentTarget.value));
        }, onDoubleClick: (u) => u.stopPropagation(), onPointerDown: (u) => u.stopPropagation(), placeholder: "Noto Sans KR", className: `pointer-events-auto h-8 w-44 rounded-lg border px-2 text-xs ${e ? "bg-slate-950 border-slate-700" : "bg-white border-slate-200"}` }),
        /* @__PURE__ */ $("datalist", { id: `canvas-font-families-${t.id}`, children: r.map((u) => /* @__PURE__ */ $("option", { value: u }, u)) })
      ] })
    ] }),
    /* @__PURE__ */ K("div", { className: `flex flex-wrap items-center gap-2 pt-1.5 border-t pointer-events-none ${e ? "border-slate-700" : "border-slate-100"}`, children: [
      /* @__PURE__ */ $("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "문단" }),
      /* @__PURE__ */ $("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [["left", xi, "왼쪽 정렬"], ["center", gi, "가운데 정렬"], ["right", vi, "오른쪽 정렬"]].map(([u, y, d]) => /* @__PURE__ */ $("button", { type: "button", "aria-label": d, title: d, onClick: () => o({ textAlign: u }), className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${re(t) === u ? "bg-blue-600 text-white shadow-sm" : m}`, children: /* @__PURE__ */ $(y, { className: "w-4 h-4" }) }, u)) }),
      n && /* @__PURE__ */ K(_t, { children: [
        /* @__PURE__ */ $("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "목록" }),
        /* @__PURE__ */ $("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [["bullet", cs, "글머리표 목록"], ["dash", null, "대시 목록"], ["number", ls, "번호 목록"]].map(([u, y, d]) => /* @__PURE__ */ $("button", { type: "button", onClick: () => a(u), "aria-label": d, title: d, className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${m}`, children: y ? /* @__PURE__ */ $(y, { className: "w-4 h-4" }) : /* @__PURE__ */ $("span", { className: "text-base leading-none", children: "–" }) }, u)) }),
        /* @__PURE__ */ $("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [{ cmd: "bold", Icon: us, label: "굵게" }, { cmd: "italic", Icon: ds, label: "기울임" }, { cmd: "underline", Icon: hs, label: "밑줄" }].map(({ cmd: u, Icon: y, label: d }) => /* @__PURE__ */ $("button", { type: "button", onClick: () => i(u), "aria-label": d, title: d, className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${m}`, children: /* @__PURE__ */ $(y, { className: "w-4 h-4" }) }, u)) })
      ] })
    ] })
  ] });
}
const ml = [2, 4, 6, 8], jo = Math.PI / 12;
function pl(t) {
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
      return ta(t);
  }
}
function Ro(t) {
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
      return ta(t);
  }
}
function ta(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function kr(t) {
  return t.type === "note" || t.type === "card" || t.type === "rect" || t.type === "ellipse" || t.type === "triangle" || t.type === "diamond" || t.type === "hexagon" || t.type === "star";
}
function Uo(t) {
  return t.type === "draw" || t.type === "arrow" || t.type === "frame" || t.type === "rect" || t.type === "ellipse" || t.type === "triangle" || t.type === "diamond" || t.type === "hexagon" || t.type === "star";
}
function xl({
  shape: t,
  selection: e,
  selectionActions: n,
  shapes: r,
  camera: o,
  canvasSize: i,
  isDarkMode: a,
  editing: s,
  showPalette: g,
  installedFontFamilies: m,
  setShowPalette: u,
  setActiveColor: y,
  patchSelected: d,
  applyFormat: v,
  applyList: p,
  applyCustomFontFamily: b,
  onClose: h
}) {
  var L;
  const c = a ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100", l = e.length > 1, x = e.some((T) => !!T.groupId), f = t.type === "draw", w = f || Uo(t) && !kr(t) ? "stroke" : kr(t) ? "fill" : "text", [k, C] = dt(w), [S, M] = dt("");
  ve(() => C(w), [w, t.id]);
  const X = k === "text" ? Ee(t) : k === "stroke" ? t.strokeColor ?? (t.color ? Yt[t.color].border : at.ink) : on(t);
  ve(() => M(xn(X).toUpperCase()), [X]);
  const N = xn(X), I = (T) => {
    d(f || k === "stroke" ? { strokeColor: T } : k === "text" ? { textColor: T } : { fillColor: T });
  }, F = (T) => {
    y(T), d(f || k === "stroke" ? { color: T, strokeColor: void 0 } : k === "text" ? { textColor: Yt[T].text } : { color: T, fillColor: void 0 }), u(!1);
  }, { inspectorRef: W, position: _ } = cl(t, e, r, o, i), j = e.every(pl), tt = new Set(e.map(Ro)).size === 1 ? Ro(t) : void 0, ft = ll(t), mt = t.type === "image" ? "arrange" : t.type === "arrow" ? "arrow" : ft[0] ?? "color", [rt, st] = dt(mt);
  ve(() => {
    ft.includes(rt) || st(mt);
  }, [mt, ft, rt]);
  const xt = t.type === "arrow" && !!((L = t.orthogonalWaypoints) != null && L.length), A = t.type === "arrow" ? t.arrowStart ?? "none" : "none", R = t.type === "arrow" ? t.arrowEnd ?? "arrow" : "arrow", D = (T, G, Y, H, et = H) => /* @__PURE__ */ $("button", { type: "button", title: H, "aria-label": et, onClick: Y, className: `h-7 min-w-9 px-2 rounded text-[11px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 ${G ? "bg-blue-600 text-white" : c}`, children: T }), V = (T, G = "") => /* @__PURE__ */ $("span", { className: `px-1 text-[10px] font-semibold tracking-wide opacity-60 ${G}`, children: T }), Z = (T, G, Y, H, et = !1) => /* @__PURE__ */ $(
    "button",
    {
      type: "button",
      title: G,
      "aria-label": G,
      disabled: !H,
      onClick: Y,
      className: `w-8 h-8 rounded-lg flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default ${et ? "text-rose-500 hover:bg-rose-500/10" : c}`,
      children: /* @__PURE__ */ $(T, { className: "w-4 h-4" })
    }
  ), ht = { color: "색상", text: "텍스트", arrow: "선", arrange: "정렬", diagram: "Diagram" };
  return /* @__PURE__ */ K("div", { ref: W, "data-canvas-inspector": f ? "draw" : "text", className: `absolute z-40 pointer-events-auto flex flex-col gap-1.5 p-2 rounded-xl border shadow-xl backdrop-blur-sm max-w-[calc(100vw-2rem)] ${a ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-200 text-slate-700"}`, style: { left: _.left, top: _.top }, onPointerDown: (T) => {
    T.stopPropagation();
    const G = T.target instanceof Element ? T.target : null;
    G != null && G.closest("input, select, textarea") || T.preventDefault();
  }, onClick: (T) => T.stopPropagation(), children: [
    l ? /* @__PURE__ */ K("div", { className: "flex items-center gap-1 px-1 text-[11px] font-semibold opacity-70", children: [
      /* @__PURE__ */ K("span", { className: "flex-1", children: [
        e.length,
        "개 선택됨"
      ] }),
      h && /* @__PURE__ */ $("button", { type: "button", title: "설정 닫기", "aria-label": "설정 닫기", onClick: h, className: `w-10 h-10 rounded-lg flex items-center justify-center ${c}`, children: "×" })
    ] }) : /* @__PURE__ */ K("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ $("div", { className: "flex flex-wrap items-center gap-1 pointer-events-auto flex-1", role: "tablist", "aria-label": "선택 개체 도구 그룹", children: ft.map((T) => /* @__PURE__ */ $("button", { type: "button", role: "tab", "aria-selected": rt === T, onClick: () => st(T), className: `h-7 px-2.5 rounded-lg text-[11px] font-semibold transition-colors ${rt === T ? "bg-blue-600 text-white" : c}`, children: ht[T] }, T)) }),
      h && /* @__PURE__ */ $("button", { type: "button", title: "설정 닫기", "aria-label": "설정 닫기", onClick: h, className: `w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${c}`, children: "×" })
    ] }),
    /* @__PURE__ */ K("div", { className: "relative flex items-center gap-1.5 pointer-events-none", style: { display: l || rt === "color" ? void 0 : "none" }, children: [
      /* @__PURE__ */ $("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: f ? "그리기" : "색상" }),
      /* @__PURE__ */ $("button", { type: "button", title: f ? "그리기 무지개 컬러휠" : "무지개 컬러휠", "aria-label": f ? "그리기 무지개 컬러휠" : "무지개 컬러휠", onClick: () => u((T) => !T), className: `pointer-events-auto w-8 h-8 rounded-lg border flex items-center justify-center transition-colors ${a ? "border-slate-700 hover:bg-slate-800" : "border-slate-200 hover:bg-slate-50"}`, children: /* @__PURE__ */ $("span", { className: "canvas-color-wheel-trigger", "aria-hidden": "true", children: /* @__PURE__ */ $("span", { className: "canvas-color-wheel-trigger-dot", style: { background: N } }) }) }),
      g && /* @__PURE__ */ K("div", { "data-canvas-color-popover": !0, className: `pointer-events-auto absolute left-0 top-10 z-50 flex flex-col gap-2 p-2.5 rounded-xl border shadow-xl ${a ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`, children: [
        !f && /* @__PURE__ */ K("div", { className: "canvas-color-targets", role: "tablist", "aria-label": "세부 색상 대상", children: [
          kr(t) && /* @__PURE__ */ $("button", { type: "button", role: "tab", "aria-selected": k === "fill", onClick: () => C("fill"), className: k === "fill" ? "is-active" : "", children: "배경" }),
          Uo(t) && /* @__PURE__ */ $("button", { type: "button", role: "tab", "aria-selected": k === "stroke", onClick: () => C("stroke"), className: k === "stroke" ? "is-active" : "", children: "선" }),
          /* @__PURE__ */ $("button", { type: "button", role: "tab", "aria-selected": k === "text", onClick: () => C("text"), className: k === "text" ? "is-active" : "", children: "글씨" })
        ] }),
        /* @__PURE__ */ $("div", { className: "canvas-color-presets", "aria-label": "기본 색상", children: qn.map((T) => /* @__PURE__ */ $("button", { type: "button", title: Yt[T].label, "aria-label": `색 ${Yt[T].label}`, onClick: () => F(T), className: "canvas-color-preset", style: { background: Yt[T].bg, borderColor: Yt[T].border, outline: t.color === T && !t.fillColor && !t.strokeColor ? `2px solid ${at.blue}` : void 0, outlineOffset: 1 } }, T)) }),
        /* @__PURE__ */ $(Qi, { value: X, onChange: I }),
        /* @__PURE__ */ K("label", { className: "canvas-color-hex", children: [
          /* @__PURE__ */ $("span", { children: "#" }),
          /* @__PURE__ */ $(
            "input",
            {
              "data-canvas-control": "color-hex",
              type: "text",
              inputMode: "text",
              "aria-label": "HEX 색상",
              value: S.replace(/^#/, ""),
              onChange: (T) => {
                const G = T.currentTarget.value.replace(/[^0-9a-f]/gi, "").slice(0, 6);
                M(`#${G}`.toUpperCase()), G.length === 6 && I(`#${G}`);
              },
              onBlur: () => M(xn(X).toUpperCase()),
              onPointerDown: (T) => T.stopPropagation(),
              className: "canvas-color-hex-input"
            }
          )
        ] })
      ] })
    ] }),
    !l && rt !== "color" && !f && /* @__PURE__ */ K(_t, { children: [
      rt === "text" && /* @__PURE__ */ $(fl, { s: t, isDarkMode: a, editing: s, installedFontFamilies: m, patchSelected: d, applyFormat: v, applyList: p, applyCustomFontFamily: b }),
      (rt === "arrange" && t.type === "card" || rt === "arrow" && t.type === "arrow") && /* @__PURE__ */ K("div", { className: `flex flex-wrap items-center gap-2 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
        t.type === "card" && /* @__PURE__ */ K(_t, { children: [
          /* @__PURE__ */ $("div", { className: `w-px h-6 ${a ? "bg-slate-700" : "bg-slate-200"}` }),
          /* @__PURE__ */ $("input", { type: "text", title: "카드 Type", "aria-label": "카드 Type", value: t.category ?? "", placeholder: "TYPE", onPointerDown: (T) => T.stopPropagation(), onChange: (T) => d({ category: T.target.value.toUpperCase() }), className: `h-7 w-24 rounded text-[11px] px-1.5 border uppercase ${a ? "bg-slate-950 border-slate-700 text-slate-200" : "bg-white border-slate-200 text-slate-700"}` })
        ] }),
        t.type === "arrow" && /* @__PURE__ */ K("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ K("div", { className: "flex items-center gap-1", children: [
            V("경로"),
            D("직선", (t.routing ?? "straight") === "straight", () => d({ routing: "straight", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직선"),
            D("직각", t.routing === "orthogonal", () => d({ routing: "orthogonal", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직각: 자동으로 장애물 회피"),
            D("곡선", (t.routing ?? "") === "curved", () => d({ routing: "curved", bend: t.bend || 60, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "곡선"),
            xt && D("자동", !1, () => d({ routing: "orthogonal", orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직각 경로를 자동으로 다시 계산")
          ] }),
          /* @__PURE__ */ K("div", { className: "flex items-center gap-1", children: [
            V("선"),
            D("—", (t.strokeStyle ?? "solid") === "solid", () => d({ strokeStyle: "solid" }), "실선"),
            D("- -", t.strokeStyle === "dashed", () => d({ strokeStyle: "dashed" }), "파선"),
            D("···", t.strokeStyle === "dotted", () => d({ strokeStyle: "dotted" }), "점선")
          ] }),
          /* @__PURE__ */ K("div", { className: "flex items-center gap-1", children: [
            V("시작"),
            D(A === "none" ? "○" : A === "dot" ? "●" : "◀", A !== "none", () => d({ arrowStart: A === "none" ? "arrow" : A === "arrow" ? "dot" : "none" }), "시작점 표식", `시작점 표식: ${A === "none" ? "없음" : A === "dot" ? "점" : "화살표"}`)
          ] }),
          /* @__PURE__ */ K("div", { className: "flex items-center gap-1", children: [
            V("끝"),
            D(R === "none" ? "○" : R === "dot" ? "●" : "▶", R !== "none", () => d({ arrowEnd: R === "arrow" ? "dot" : R === "dot" ? "none" : "arrow" }), "끝점 표식", `끝점 표식: ${R === "none" ? "없음" : R === "dot" ? "점" : "화살표"}`)
          ] })
        ] })
      ] }),
      rt === "diagram" && /* @__PURE__ */ $("div", { className: `pt-1.5 border-t text-[11px] opacity-70 ${a ? "border-slate-700" : "border-slate-100"}`, children: "Mermaid 소스는 오른쪽 Diagram 편집기에서 수정할 수 있습니다." })
    ] }),
    (l || rt === "arrange") && /* @__PURE__ */ K("div", { className: "flex flex-wrap items-center gap-1 pointer-events-auto", children: [
      Z(ps, "맨 앞으로", () => n.reorderSelected("front"), !0),
      Z(ki, "앞으로", () => n.reorderSelected("forward"), !0),
      Z(Mi, "뒤로", () => n.reorderSelected("backward"), !0),
      Z(xs, "맨 뒤로", () => n.reorderSelected("back"), !0)
    ] }),
    j && (l || rt === "color" || rt === "arrow") && /* @__PURE__ */ K("div", { className: `flex flex-wrap items-center gap-1 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
      V("굵기"),
      ml.map((T) => /* @__PURE__ */ $(Q.Fragment, { children: D(String(T), tt === T, () => d({ strokeWidth: T }), `굵기 ${T}`) }, T))
    ] }),
    /* @__PURE__ */ K("div", { className: `canvas-selection-actions flex flex-wrap items-center gap-1 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
      V("선택", "canvas-selection-label"),
      /* @__PURE__ */ K("div", { className: "canvas-selection-action-buttons flex flex-wrap items-center gap-1 pointer-events-auto", children: [
        Z(yi, "그룹 (Ctrl+G)", n.group, l),
        Z(fs, "그룹 해제 (Ctrl+Shift+G)", n.ungroup, x),
        Z(ms, "복사 (Ctrl+C)", n.copySelected, !0),
        Z(gs, "붙여넣기 (Ctrl+V)", () => {
          n.pasteClipboard();
        }, !0),
        Z(Yr, "복제", n.duplicateSelected, !0),
        Z(bi, "잠금/잠금 해제 (⇧⌘L)", n.toggleLocked, !0),
        Z(vs, "왼쪽으로 15도 회전", () => n.rotateSelected(-jo), !0),
        Z(Si, "오른쪽으로 15도 회전", () => n.rotateSelected(jo), !0),
        Z(ys, "회전 초기화", () => n.rotateSelected(0), !0),
        Z(wi, "삭제 (Delete)", n.deleteSelected, !0, !0)
      ] })
    ] })
  ] });
}
const gl = [2, 4, 6, 8], vl = ["small", "medium", "large"], Go = { small: "작게", medium: "보통", large: "크게" }, Tn = 28, Ut = 36, yl = [
  { tool: "draw", label: "펜", Icon: ws },
  { tool: "highlighter", label: "형광펜", Icon: ks },
  { tool: "eraser", label: "지우개", Icon: Ms },
  { tool: "lasso", label: "올가미 선택", Icon: Ss }
], ea = "chois_canvas_strip_layout", Vo = { orientation: "horizontal", position: null };
function bl() {
  try {
    const t = typeof window > "u" ? null : window.localStorage.getItem(ea);
    if (!t) return Vo;
    const e = JSON.parse(t), n = e.orientation === "vertical" ? "vertical" : "horizontal", r = e.position && Number.isFinite(e.position.x) && Number.isFinite(e.position.y) ? { x: e.position.x, y: e.position.y } : null;
    return { orientation: n, position: r };
  } catch {
    return Vo;
  }
}
function qo(t) {
  try {
    typeof window < "u" && window.localStorage.setItem(ea, JSON.stringify(t));
  } catch {
  }
}
function Mr(t, e, n) {
  return {
    x: Math.round(Math.min(Math.max(8, t.x), Math.max(8, n.width - e.width - 8))),
    y: Math.round(Math.min(Math.max(8, t.y), Math.max(8, n.height - e.height - 8)))
  };
}
function wl(t) {
  return t === "draw" || t === "highlighter" || t === "eraser" || t === "lasso";
}
function Fr(t, e) {
  return { boxShadow: `0 0 0 2px ${e ? "#0f172a" : "#ffffff"}, 0 0 0 4px ${t}` };
}
function kl({
  tool: t,
  activeColor: e,
  customColor: n,
  onSelectCustomColor: r,
  drawStrokeWidth: o,
  drawInkStyle: i,
  objectSnapEnabled: a,
  onSelectInkStyle: s,
  onSelectObjectSnap: g,
  isDarkMode: m,
  onSelectColor: u,
  onSelectStrokeWidth: y,
  onSelectTool: d,
  eraserSettings: v,
  onSelectEraserSettings: p,
  holdToShape: b,
  onSelectHoldToShape: h
}) {
  const [c, l] = dt(null), [x, f] = dt(bl), w = pt(null), k = pt(null), C = wl(t), S = x.orientation === "vertical", M = (L) => {
    f(L), qo(L);
  }, X = () => {
    const L = w.current, T = (L == null ? void 0 : L.offsetParent) ?? (L == null ? void 0 : L.parentElement);
    return !L || !T ? null : { wrapper: L.getBoundingClientRect(), container: T.getBoundingClientRect() };
  };
  ve(() => {
    if (!C || !x.position) return;
    const L = X();
    if (!L || L.container.width === 0) return;
    const T = Mr(x.position, L.wrapper, L.container);
    (T.x !== x.position.x || T.y !== x.position.y) && M({ ...x, position: T });
  });
  const N = (L) => {
    const T = X();
    if (T) {
      L.preventDefault(), k.current = {
        pointerId: L.pointerId,
        startX: L.clientX,
        startY: L.clientY,
        originX: T.wrapper.left - T.container.left,
        originY: T.wrapper.top - T.container.top
      };
      try {
        L.currentTarget.setPointerCapture(L.pointerId);
      } catch {
      }
    }
  }, I = (L) => {
    const T = k.current;
    if (!T || T.pointerId !== L.pointerId) return;
    const G = X();
    if (!G) return;
    const Y = Mr(
      { x: T.originX + L.clientX - T.startX, y: T.originY + L.clientY - T.startY },
      G.wrapper,
      G.container
    );
    f((H) => ({ ...H, position: Y }));
  }, F = (L) => {
    !k.current || k.current.pointerId !== L.pointerId || (k.current = null, f((T) => (qo(T), T)));
  }, W = (L) => {
    const T = L.shiftKey ? 64 : 16, G = { ArrowLeft: [-T, 0], ArrowRight: [T, 0], ArrowUp: [0, -T], ArrowDown: [0, T] }[L.key];
    if (L.key === "Home") {
      L.preventDefault(), M({ ...x, position: null });
      return;
    }
    if (!G) return;
    const Y = X();
    if (!Y) return;
    L.preventDefault();
    const H = x.position ?? { x: Y.wrapper.left - Y.container.left, y: Y.wrapper.top - Y.container.top };
    M({ ...x, position: Mr({ x: H.x + G[0], y: H.y + G[1] }, Y.wrapper, Y.container) });
  };
  if (!C) return null;
  const _ = x.position ? x.position.x > (typeof window > "u" ? 0 : window.innerWidth / 2) : !0, j = t === "draw" || t === "highlighter", z = t === "eraser", tt = n ?? Yt[e].border, ft = t === "highlighter", mt = j ? c : null, rt = (L) => l((T) => T === L ? null : L), st = m ? "bg-slate-900/90 border-slate-700 text-slate-200 shadow-slate-950/40" : "bg-white/90 border-slate-200 text-slate-700 shadow-slate-300/40", xt = m ? "hover:bg-slate-800 text-slate-300" : "hover:bg-slate-100 text-slate-700", A = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500", R = /* @__PURE__ */ $(
    "span",
    {
      "aria-hidden": "true",
      style: { width: S ? 24 : 1, height: S ? 1 : 24, flex: "none", alignSelf: "center", background: m ? "#334155" : "#e2e8f0" }
    }
  ), D = (L, T, G = 0) => S ? { display: "grid", gridTemplateColumns: `repeat(${T}, auto)`, gap: L, padding: G, justifyContent: "center", flex: "none" } : { display: "flex", alignItems: "center", gap: L, padding: G, flex: "none" }, V = { background: "#2563eb", color: "#ffffff" }, Z = (L, T, G, Y) => /* @__PURE__ */ $(
    "button",
    {
      type: "button",
      "aria-label": L,
      "aria-pressed": T,
      title: Y,
      onClick: G,
      className: `rounded-lg px-2 py-1 text-xs font-semibold ${A} ${xt}`,
      style: { minHeight: Ut, whiteSpace: "nowrap", flex: "none", ...T ? V : {} },
      children: L
    },
    L
  ), ht = ft ? "형광펜 설정" : z ? "지우개 설정" : t === "lasso" ? "올가미 선택" : "펜 설정";
  return /* @__PURE__ */ K(
    "div",
    {
      ref: w,
      "data-canvas-pen-palette": "true",
      "data-canvas-pen-current-color": tt,
      "data-canvas-strip-orientation": x.orientation,
      "data-canvas-strip-moved": x.position ? "true" : void 0,
      className: `absolute z-40 pointer-events-auto${x.position ? "" : " top-4"}`,
      style: x.position ? { left: x.position.x, top: x.position.y, maxWidth: "calc(100% - 16px)", maxHeight: "calc(100% - 16px)", display: "flex", flexDirection: "column" } : S ? { right: 16, maxHeight: "calc(100% - 96px)", display: "flex", flexDirection: "column" } : { left: "50%", transform: "translateX(-50%)", maxWidth: "calc(100% - 32px)", maxHeight: "calc(100% - 96px)", display: "flex", flexDirection: "column" },
      onPointerDown: (L) => L.stopPropagation(),
      onClick: (L) => L.stopPropagation(),
      children: [
        /* @__PURE__ */ K(
          "div",
          {
            role: "toolbar",
            "aria-label": ht,
            "aria-orientation": x.orientation,
            className: `border shadow-xl backdrop-blur-md ${st}`,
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
              /* @__PURE__ */ $("div", { style: D(0, 2), children: /* @__PURE__ */ $(
                "button",
                {
                  type: "button",
                  "aria-label": "필기 막대 이동",
                  title: "끌어서 옮기기 · 두 번 누르면 원래 자리 · 방향키로도 이동",
                  "data-canvas-strip-grip": "true",
                  onPointerDown: N,
                  onPointerMove: I,
                  onPointerUp: F,
                  onPointerCancel: F,
                  onDoubleClick: () => M({ ...x, position: null }),
                  onKeyDown: W,
                  className: `rounded-lg flex items-center justify-center ${A} ${xt}`,
                  style: { width: S ? Ut : 22, height: S ? 22 : Ut, flex: "none", cursor: "grab", touchAction: "none" },
                  children: /* @__PURE__ */ $(bs, { className: "w-4 h-4", "aria-hidden": "true", style: S ? { transform: "rotate(90deg)" } : void 0 })
                }
              ) }),
              d && /* @__PURE__ */ K(_t, { children: [
                /* @__PURE__ */ $("div", { role: "radiogroup", "aria-label": "필기 도구", style: D(2, 2), children: yl.map(({ tool: L, label: T, Icon: G }) => {
                  const Y = t === L;
                  return /* @__PURE__ */ $(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": Y,
                      "aria-label": T,
                      title: T,
                      "data-canvas-strip-tool": L,
                      onClick: () => d(L),
                      className: `rounded-lg flex items-center justify-center ${A} ${xt}`,
                      style: { width: Ut, height: Ut, flex: "none", ...Y ? V : {} },
                      children: /* @__PURE__ */ $(G, { className: "w-4 h-4", "aria-hidden": "true" })
                    },
                    L
                  );
                }) }),
                R
              ] }),
              j && /* @__PURE__ */ K(_t, { children: [
                /* @__PURE__ */ K("div", { role: "radiogroup", "aria-label": "펜 색상 선택", style: D(6, 3, 4), children: [
                  qn.map((L) => {
                    const T = Yt[L], G = !n && e === L;
                    return /* @__PURE__ */ $(
                      "button",
                      {
                        type: "button",
                        role: "radio",
                        "aria-checked": G,
                        title: `${T.label} 선택`,
                        "aria-label": T.label,
                        onClick: () => u(L),
                        "data-canvas-pen-color": L,
                        "data-selected": G ? "true" : void 0,
                        className: `rounded-full ${A}`,
                        style: {
                          width: Tn,
                          height: Tn,
                          flex: "none",
                          backgroundColor: T.border,
                          border: `1px solid ${T.border}`,
                          ...G ? Fr(T.border, m) : {}
                        }
                      },
                      L
                    );
                  }),
                  r && /* @__PURE__ */ $(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": !!n,
                      "aria-expanded": mt === "wheel",
                      title: "직접 색상 고르기",
                      "aria-label": "직접 색상",
                      "data-canvas-pen-custom-color": "true",
                      "data-selected": n ? "true" : void 0,
                      onClick: () => rt("wheel"),
                      className: `relative rounded-full ${A}`,
                      style: {
                        width: Tn,
                        height: Tn,
                        flex: "none",
                        background: "conic-gradient(#ef4444, #f59e0b, #eab308, #22c55e, #06b6d4, #3b82f6, #8b5cf6, #ec4899, #ef4444)",
                        ...n ? Fr(n, m) : {}
                      },
                      children: n && /* @__PURE__ */ $("span", { className: "absolute rounded-full border-2 border-white", style: { inset: 5, background: n } })
                    }
                  )
                ] }),
                R,
                /* @__PURE__ */ $("div", { role: "group", "aria-label": "두께", style: D(2, 2), children: gl.map((L) => {
                  const T = o === L;
                  return /* @__PURE__ */ $(
                    "button",
                    {
                      type: "button",
                      title: `두께 ${L}px`,
                      "aria-label": `두께 ${L}px`,
                      "aria-pressed": T,
                      onClick: () => y(L),
                      className: `rounded-lg flex items-center justify-center transition-colors ${A} ${T ? "bg-blue-600 text-white" : xt}`,
                      style: { width: Ut, height: Ut },
                      children: /* @__PURE__ */ $(
                        "span",
                        {
                          className: "rounded-full bg-current",
                          style: { width: `${Math.max(3, L + 1)}px`, height: `${Math.max(3, L + 1)}px` }
                        }
                      )
                    },
                    L
                  );
                }) }),
                R,
                /* @__PURE__ */ $(
                  "button",
                  {
                    type: "button",
                    "aria-label": "펜 설정 더 보기",
                    "aria-expanded": mt === "settings",
                    title: "보정 · 개체 정렬",
                    "data-canvas-pen-settings-toggle": "true",
                    onClick: () => rt("settings"),
                    className: `rounded-lg flex items-center justify-center ${A} ${xt}`,
                    style: { width: Ut, height: Ut, flex: "none", ...mt === "settings" ? V : {} },
                    children: /* @__PURE__ */ $($s, { className: "w-4 h-4", "aria-hidden": "true" })
                  }
                )
              ] }),
              z && v && p && /* @__PURE__ */ K(_t, { children: [
                /* @__PURE__ */ $("div", { role: "radiogroup", "aria-label": "지우개 크기", style: D(2, 1), children: vl.map((L) => {
                  const T = v.size === L, G = Math.round(Ur[L] * 0.8);
                  return /* @__PURE__ */ $(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": T,
                      "aria-label": `지우개 ${Go[L]}`,
                      title: `지우개 ${Go[L]}`,
                      onClick: () => p({ size: L }),
                      className: `rounded-lg flex items-center justify-center ${A} ${xt}`,
                      style: { width: Ut, height: Ut, flex: "none", ...T ? V : {} },
                      children: /* @__PURE__ */ $("span", { "aria-hidden": "true", style: { width: G, height: G, borderRadius: 999, border: "1.5px solid currentColor" } })
                    },
                    L
                  );
                }) }),
                R,
                Z(
                  "손글씨만",
                  v.inkOnly,
                  () => p({ inkOnly: !v.inkOnly }),
                  "켜면 메모지·도형·이미지는 지우지 않고 손글씨만 지웁니다"
                ),
                Z(
                  "획 전체",
                  v.wholeStroke,
                  () => p({ wholeStroke: !v.wholeStroke }),
                  "켜면 닿은 획을 통째로 지웁니다. 끄면 닿은 부분만 지웁니다"
                )
              ] }),
              t === "lasso" && /* @__PURE__ */ $("span", { className: "text-xs font-semibold", style: { whiteSpace: "nowrap", padding: S ? "2px 0" : "0 6px", flex: "none" }, children: "감싸서 선택" }),
              R,
              /* @__PURE__ */ $(
                "button",
                {
                  type: "button",
                  "aria-label": S ? "가로로 놓기" : "세로로 놓기",
                  title: S ? "필기 막대를 가로로" : "필기 막대를 세로로",
                  "data-canvas-strip-orientation-toggle": "true",
                  onClick: () => {
                    l(null), M({ ...x, orientation: S ? "horizontal" : "vertical" });
                  },
                  className: `rounded-lg flex items-center justify-center ${A} ${xt}`,
                  style: { width: Ut, height: Ut, flex: "none" },
                  children: /* @__PURE__ */ $(Si, { className: "w-4 h-4", "aria-hidden": "true" })
                }
              )
            ]
          }
        ),
        mt && /* @__PURE__ */ K(
          "div",
          {
            "data-canvas-pen-color-wheel": mt === "wheel" ? "true" : void 0,
            "data-canvas-pen-settings": mt === "settings" ? "true" : void 0,
            className: `border shadow-xl backdrop-blur-md ${st}`,
            style: {
              position: "absolute",
              // Below a horizontal strip; beside a vertical one, on the side with room.
              ...S ? _ ? { top: 0, right: "calc(100% + 8px)" } : { top: 0, left: "calc(100% + 8px)" } : { top: "calc(100% + 8px)", left: "50%", transform: "translateX(-50%)" },
              padding: 10,
              borderRadius: 16,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8
            },
            children: [
              mt === "wheel" && r && /* @__PURE__ */ $(Qi, { value: tt, onChange: r }),
              mt === "settings" && /* @__PURE__ */ K(_t, { children: [
                /* @__PURE__ */ K("div", { role: "group", "aria-label": "새 획 보정", style: { display: "flex", gap: 2 }, children: [
                  Z("보정 끔", i === "raw", () => s("raw"), "새로 그리는 획에 적용 · Apple Pencil 필압 반영"),
                  Z("보정 켬", i === "smoothed", () => s("smoothed"), "새로 그리는 획에 적용")
                ] }),
                h && /* @__PURE__ */ K(
                  "button",
                  {
                    type: "button",
                    "aria-label": "멈추면 도형",
                    "aria-pressed": !!b,
                    title: "그리고 펜을 잠깐 멈추면 직선·원·사각형·삼각형으로 바꿉니다",
                    className: `rounded-lg px-2 py-1 text-xs font-semibold ${A} ${xt}`,
                    style: { minHeight: Ut, whiteSpace: "nowrap" },
                    onClick: () => h(!b),
                    children: [
                      "멈추면 도형 ",
                      b ? "켬" : "끔"
                    ]
                  }
                ),
                /* @__PURE__ */ K(
                  "button",
                  {
                    type: "button",
                    "aria-label": "개체 정렬",
                    "aria-pressed": a,
                    title: "개체 이동 시 주변 개체에 자동 정렬",
                    className: `rounded-lg px-2 py-1 text-xs font-semibold ${A} ${xt}`,
                    style: { minHeight: Ut, whiteSpace: "nowrap" },
                    onClick: () => g(!a),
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
const Ml = {
  note: !0,
  card: !0,
  text: !0,
  rect: !0,
  ellipse: !0,
  triangle: !0,
  diamond: !0,
  hexagon: !0,
  star: !0
}, Sl = 80, na = 0.5;
function tr(t) {
  return Ml[t] === !0;
}
function jn(t) {
  return {
    minX: Math.min(t.x, t.x + t.w),
    minY: Math.min(t.y, t.y + t.h),
    maxX: Math.max(t.x, t.x + t.w),
    maxY: Math.max(t.y, t.y + t.h)
  };
}
function $l(t, e) {
  const n = new Map(t.map((o) => [o.id, o])), r = [];
  for (const o of t) {
    if (o.type !== "arrow" || o.fromId !== e || typeof o.toId != "string" || o.toId === e) continue;
    const i = n.get(o.toId);
    i && tr(i.type) && !r.includes(i) && r.push(i);
  }
  return r;
}
function Cl(t, e) {
  const n = new Map(t.map((r) => [r.id, r]));
  for (const r of t) {
    if (r.type !== "arrow" || r.toId !== e || typeof r.fromId != "string" || r.fromId === e) continue;
    const o = n.get(r.fromId);
    if (o && tr(o.type)) return o;
  }
  return null;
}
function ra(t, e, n, r) {
  const o = t.filter((a) => a.type !== "arrow" && a.type !== "draw").map(jn);
  let i = e.y;
  for (let a = 0; a <= o.length; a++) {
    const s = o.find((g) => e.x < g.maxX && e.x + n.w > g.minX && i < g.maxY + r && i + n.h > g.minY - r);
    if (!s) break;
    i = s.maxY + r;
  }
  return { x: e.x, y: i };
}
function oa(t, e, n) {
  const r = jn(e), o = n ?? { w: r.maxX - r.minX, h: r.maxY - r.minY }, i = o.h * na, a = r.maxX + Sl, s = $l(t, e.id).map(jn), g = s.length === 0 ? r.minY : Math.max(...s.map((m) => m.maxY)) + i;
  return ra(t, { x: a, y: g }, o, i);
}
function Il(t, e) {
  const n = jn(e), r = { w: n.maxX - n.minX, h: n.maxY - n.minY }, o = Cl(t, e.id);
  if (o) return { placement: oa(t, o, r), parent: o };
  const i = r.h * na;
  return { placement: ra(t, { x: n.minX, y: n.maxY + i }, r, i), parent: null };
}
function Vr(t, e, n) {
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
    bend: void 0,
    // A branch is a fresh node, not a copy of its parent's annotations.
    link: void 0,
    tags: void 0,
    votes: void 0,
    comments: void 0
  };
}
function qr(t, e, n) {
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
function zl(t, e, n) {
  const r = Vr(e, oa(t, e), n());
  return { additions: [r, qr(e.id, r.id, n())], nodeId: r.id };
}
function Xl(t, e, n) {
  const { placement: r, parent: o } = Il(t, e), i = Vr(e, r, n());
  return { additions: o ? [i, qr(o.id, i.id, n())] : [i], nodeId: i.id };
}
const Zo = 12, _e = 8;
function Yl(t, e, n) {
  const r = (t.minX + t.maxX) / 2, o = t.minY - Zo - n.height, i = o >= _e ? "above" : "below", a = i === "above" ? o : t.maxY + Zo, s = Math.max(_e, e.width - n.width - _e), g = Math.max(_e, e.height - n.height - _e);
  return {
    placement: i,
    left: Math.min(Math.max(_e, r - n.width / 2), s),
    top: Math.min(Math.max(_e, a), g)
  };
}
function Nl(t, e) {
  let n = "";
  for (const r of t) {
    if (n.length + r.length > e) break;
    n += r;
  }
  return n;
}
const Pl = [2, 4, 6, 8], El = {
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
function Ll(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function Jo(t) {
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
      return Ll(t);
  }
}
const Qo = [
  { mode: "left", Icon: Cs, label: "왼쪽 맞춤" },
  { mode: "center", Icon: $i, label: "가운데 맞춤" },
  { mode: "right", Icon: Is, label: "오른쪽 맞춤" },
  { mode: "top", Icon: zs, label: "위쪽 맞춤" },
  { mode: "middle", Icon: Xs, label: "중간 맞춤" },
  { mode: "bottom", Icon: Ys, label: "아래쪽 맞춤" }
], Tl = [
  { mode: "horizontal", Icon: Ns, label: "가로 간격 같게" },
  { mode: "vertical", Icon: Ps, label: "세로 간격 같게" }
];
function Dl({
  selection: t,
  selectionActions: e,
  camera: n,
  canvasSize: r,
  isDarkMode: o,
  setActiveColor: i,
  patchSelected: a,
  onOpenInspector: s,
  onConvertInk: g,
  convertingInk: m,
  onSaveImage: u,
  savingImage: y,
  onCopyImage: d,
  addMindMapChild: v,
  addMindMapSibling: p,
  currentUserName: b
}) {
  var cn, jt, Tt;
  const h = pt(null), [c, l] = dt({ width: 320, height: 44 });
  ve(() => {
    const P = h.current;
    if (!P) return;
    const ot = () => {
      const te = P.getBoundingClientRect(), ce = Math.max(1, Math.ceil(te.width)), Me = Math.max(1, Math.ceil(te.height));
      l((Oe) => Oe.width === ce && Oe.height === Me ? Oe : { width: ce, height: Me });
    };
    if (ot(), typeof ResizeObserver > "u") return;
    const bt = new ResizeObserver(ot);
    return bt.observe(P), () => bt.disconnect();
  }, [t]);
  const x = t.every((P) => !!P.locked), f = t.every((P) => P.type === "draw"), w = t.length === 1 ? t[0] : null, k = t.length > 1, C = t.filter((P) => !P.locked), S = C.length >= 2, M = new Set(C.map((P) => P.groupId ?? P.id)).size >= 3, X = w !== null && El[w.type] === !0, N = w !== null && !w.locked && tr(w.type), I = w !== null && !w.locked && w.type !== "draw" && w.type !== "arrow" ? w : null, F = t.every(Jo), W = t.reduce(
    (P, ot) => {
      const bt = Xt(ot);
      return {
        minX: Math.min(P.minX, bt.minX),
        minY: Math.min(P.minY, bt.minY),
        maxX: Math.max(P.maxX, bt.maxX),
        maxY: Math.max(P.maxY, bt.maxY)
      };
    },
    Xt(t[0])
  ), _ = {
    minX: (W.minX - n.x) * n.z,
    minY: (W.minY - n.y) * n.z,
    maxX: (W.maxX - n.x) * n.z,
    maxY: (W.maxY - n.y) * n.z
  }, j = Yl(_, r, c), [z, tt] = dt(!1), [ft, mt] = dt(!1), [rt, st] = dt(null), [xt, A] = dt(""), [R, D] = dt(null), [V, Z] = dt(""), [ht, L] = dt(""), [T, G] = dt(null), Y = t.map((P) => P.id).join("\0");
  ve(() => {
    tt(!1), mt(!1), st(null), Z(""), L(""), A(""), D(null), G(null);
  }, [Y]);
  const H = (P) => {
    P === "link" && (A((I == null ? void 0 : I.link) ?? ""), D(null)), G(null), st((ot) => ot === P ? null : P);
  }, et = (P) => P.key === "Enter" && !P.nativeEvent.isComposing && P.keyCode !== 229, nt = () => {
    try {
      const P = ko(xt);
      a({ link: P }), D(null), st(null);
    } catch {
      D("http 또는 https 주소만 저장할 수 있어요.");
    }
  }, Ct = () => {
    const P = I == null ? void 0 : I.link;
    if (!P) return;
    let ot;
    try {
      ot = ko(P);
    } catch {
      D("열 수 없는 주소예요.");
      return;
    }
    window.open(ot, "_blank", "noopener,noreferrer");
  }, yt = () => {
    const P = V.trim().normalize("NFC"), ot = (I == null ? void 0 : I.tags) ?? [];
    if (P) {
      if (P.length > ne.tagLength) {
        G(`태그는 ${ne.tagLength}자까지예요.`);
        return;
      }
      if (ot.includes(P)) {
        Z("");
        return;
      }
      if (ot.length >= ne.tags) {
        G(`태그는 ${ne.tags}개까지예요.`);
        return;
      }
      G(null), a({ tags: [...ot, P] }), Z("");
    }
  }, Et = (P) => {
    const ot = ((I == null ? void 0 : I.tags) ?? []).filter((bt) => bt !== P);
    a({ tags: ot.length > 0 ? ot : void 0 });
  }, $t = () => {
    var ot;
    const P = ht.trim();
    if (P) {
      if (P.length > ne.commentLength) {
        G(`댓글은 ${ne.commentLength}자까지예요.`);
        return;
      }
      if ((((ot = I == null ? void 0 : I.comments) == null ? void 0 : ot.length) ?? 0) >= ne.comments) {
        G(`댓글은 ${ne.comments}개까지예요. 오래된 댓글을 지운 뒤 다시 써 주세요.`);
        return;
      }
      G(null), a({
        comments: [...(I == null ? void 0 : I.comments) ?? [], {
          id: `c${Date.now().toString(36)}${Math.random().toString(36).slice(2, 9)}`,
          text: P,
          createdAt: (/* @__PURE__ */ new Date()).toISOString(),
          author: b ? Nl(b, ne.commentAuthorLength) : void 0
        }]
      }), L("");
    }
  }, lt = (P) => {
    const ot = ((I == null ? void 0 : I.comments) ?? []).filter((bt) => bt.id !== P);
    a({ comments: ot.length > 0 ? ot : void 0 });
  }, Ft = (P) => {
    const ot = new Date(P);
    if (Number.isNaN(ot.getTime())) return P;
    const bt = String(ot.getMonth() + 1).padStart(2, "0"), te = String(ot.getDate()).padStart(2, "0"), ce = String(ot.getHours()).padStart(2, "0"), Me = String(ot.getMinutes()).padStart(2, "0");
    return `${bt}.${te} ${ce}:${Me}`;
  }, Ot = o ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100", kt = (P, ot, bt, te = {}) => /* @__PURE__ */ $(
    "button",
    {
      type: "button",
      title: P,
      "aria-label": P,
      disabled: te.disabled,
      onClick: ot,
      className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${te.active ? "bg-blue-600 text-white" : Ot}`,
      children: /* @__PURE__ */ $(bt, { className: "w-4 h-4" })
    },
    P
  ), Mt = (P, ot, bt, te = !1, ce = !1) => /* @__PURE__ */ $(
    "button",
    {
      type: "button",
      title: ot,
      "aria-label": ot,
      disabled: ce,
      onClick: bt,
      className: `h-10 min-w-10 px-2 rounded-lg text-[11px] font-bold transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${te ? "bg-blue-600 text-white" : Ot}`,
      children: P
    },
    `${ot}-${P}`
  ), Zt = (P) => {
    i(P), a(f ? { color: P, strokeColor: void 0 } : { color: P, fillColor: void 0 }), tt(!1);
  }, ie = new Set(t.map((P) => (f ? P.strokeColor : P.fillColor) ? null : P.color ?? null)), q = ie.size === 1 ? [...ie][0] : null, J = f ? wn(t[0]) : on(t[0]), St = w ? oe(w) : 14, It = (w == null ? void 0 : w.type) === "arrow" ? w : null, Lt = It ? It.arrowStart ?? "none" : "none", Kt = It ? It.arrowEnd ?? "arrow" : "arrow", Ht = (It == null ? void 0 : It.routing) ?? "straight", we = new Set(t.filter(Jo).map((P) => P.strokeWidth)), zt = we.size === 1 ? [...we][0] : void 0, Jt = /* @__PURE__ */ K("div", { className: "relative", children: [
    /* @__PURE__ */ $(
      "button",
      {
        type: "button",
        title: "색상",
        "aria-label": "색상",
        disabled: x,
        onClick: () => tt((P) => !P),
        className: `w-10 h-10 rounded-lg flex items-center justify-center disabled:opacity-30 ${Ot}`,
        children: /* @__PURE__ */ $(
          "span",
          {
            "aria-hidden": "true",
            className: "block w-5 h-5 rounded-full border",
            style: {
              background: J,
              borderColor: o ? at.slate600 : at.slate300
            }
          }
        )
      }
    ),
    z && !x && /* @__PURE__ */ $(
      "div",
      {
        "data-canvas-color-popover": !0,
        className: `absolute left-0 z-50 p-2 rounded-xl border shadow-xl ${o ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`,
        style: { top: j.placement === "above" ? "100%" : void 0, bottom: j.placement === "below" ? "100%" : void 0 },
        children: /* @__PURE__ */ $("div", { className: "canvas-color-presets", "aria-label": "기본 색상", style: { width: 180 }, children: qn.map((P) => {
          const ot = q === P;
          return /* @__PURE__ */ $(
            "button",
            {
              type: "button",
              title: Yt[P].label,
              "aria-label": `색 ${Yt[P].label}`,
              "aria-pressed": ot,
              onClick: () => Zt(P),
              className: "canvas-color-preset",
              style: {
                background: Yt[P].bg,
                borderColor: Yt[P].border,
                ...ot ? Fr(Yt[P].border, o) : {}
              }
            },
            P
          );
        }) })
      }
    )
  ] }), Vt = S && /* @__PURE__ */ K("div", { className: "relative", children: [
    /* @__PURE__ */ $(
      "button",
      {
        type: "button",
        title: "정렬",
        "aria-label": "정렬",
        onClick: () => mt((P) => !P),
        className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${Ot}`,
        children: /* @__PURE__ */ $($i, { className: "w-4 h-4" })
      }
    ),
    ft && /* @__PURE__ */ $(
      "div",
      {
        "data-canvas-align-popover": !0,
        className: `absolute left-0 z-50 p-2 rounded-xl border shadow-xl ${o ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`,
        style: { top: j.placement === "above" ? "100%" : void 0, bottom: j.placement === "below" ? "100%" : void 0 },
        children: /* @__PURE__ */ K("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: [
          /* @__PURE__ */ $("div", { style: { display: "flex", gap: 4 }, children: Qo.slice(0, 3).map(({ mode: P, Icon: ot, label: bt }) => /* @__PURE__ */ $(
            "button",
            {
              type: "button",
              title: bt,
              "aria-label": bt,
              onClick: () => {
                e.alignSelected(P), mt(!1);
              },
              className: `w-8 h-8 rounded-md flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${Ot}`,
              children: /* @__PURE__ */ $(ot, { className: "w-4 h-4" })
            },
            P
          )) }),
          /* @__PURE__ */ $("div", { style: { display: "flex", gap: 4 }, children: Qo.slice(3).map(({ mode: P, Icon: ot, label: bt }) => /* @__PURE__ */ $(
            "button",
            {
              type: "button",
              title: bt,
              "aria-label": bt,
              onClick: () => {
                e.alignSelected(P), mt(!1);
              },
              className: `w-8 h-8 rounded-md flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${Ot}`,
              children: /* @__PURE__ */ $(ot, { className: "w-4 h-4" })
            },
            P
          )) }),
          /* @__PURE__ */ $("div", { style: { display: "flex", gap: 4 }, children: Tl.map(({ mode: P, Icon: ot, label: bt }) => /* @__PURE__ */ $(
            "button",
            {
              type: "button",
              title: bt,
              "aria-label": bt,
              disabled: !M,
              onClick: () => {
                e.distributeSelected(P), mt(!1);
              },
              className: `w-8 h-8 rounded-md flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${Ot}`,
              children: /* @__PURE__ */ $(ot, { className: "w-4 h-4" })
            },
            P
          )) })
        ] })
      }
    )
  ] }), ae = F && /* @__PURE__ */ $(_t, { children: Pl.map((P) => Mt(
    String(P),
    `굵기 ${P}`,
    () => a({ strokeWidth: P }),
    zt === P,
    x
  )) }), $e = `absolute z-50 p-2 rounded-xl border shadow-xl ${o ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`, Ce = (P) => ({
    top: j.placement === "above" ? "100%" : void 0,
    bottom: j.placement === "below" ? "100%" : void 0,
    ...P === "right" ? { right: 0 } : { left: 0 }
  }), ue = (P) => {
    P.key === "Escape" && (P.stopPropagation(), st(null));
  }, ke = {
    width: "100%",
    height: 30,
    padding: "0 8px",
    border: `1px solid ${o ? "#334155" : "#e2e8f0"}`,
    borderRadius: 7,
    background: o ? "#0f172a" : "#ffffff",
    color: o ? "#e2e8f0" : "#0f172a",
    fontSize: 13,
    boxSizing: "border-box"
  }, Qt = {
    height: 28,
    padding: "0 10px",
    borderRadius: 6,
    border: `1px solid ${o ? "#334155" : "#e2e8f0"}`,
    background: o ? "#1e293b" : "#ffffff",
    color: o ? "#e2e8f0" : "#0f172a",
    fontSize: 12,
    fontWeight: 600,
    cursor: "pointer"
  }, De = I && /* @__PURE__ */ K("div", { className: "relative", children: [
    kt("링크", () => H("link"), Es),
    rt === "link" && /* @__PURE__ */ K("div", { "data-canvas-link-popover": !0, role: "dialog", "aria-label": "링크", className: `${$e} w-56`, style: Ce("left"), onKeyDown: ue, children: [
      /* @__PURE__ */ $(
        "input",
        {
          "data-canvas-link-input": !0,
          type: "url",
          autoFocus: !0,
          maxLength: ne.linkLength,
          value: xt,
          placeholder: "https://example.com",
          "aria-label": "링크 주소",
          onChange: (P) => A(P.target.value),
          onKeyDown: (P) => {
            et(P) && nt();
          },
          style: ke
        }
      ),
      R && /* @__PURE__ */ $("div", { role: "alert", className: "text-[11px] text-rose-500 mt-1", children: R }),
      /* @__PURE__ */ K("div", { className: "flex gap-1 mt-2", children: [
        /* @__PURE__ */ $("button", { "data-canvas-link-save": !0, type: "button", onClick: nt, style: Qt, children: "저장" }),
        /* @__PURE__ */ $("button", { "data-canvas-link-open": !0, type: "button", disabled: !I.link, onClick: Ct, style: { ...Qt, opacity: I.link ? 1 : 0.4 }, children: "열기" }),
        /* @__PURE__ */ $("button", { "data-canvas-link-delete": !0, type: "button", disabled: !I.link, onClick: () => {
          a({ link: void 0 }), st(null);
        }, style: { ...Qt, opacity: I.link ? 1 : 0.4 }, children: "삭제" })
      ] })
    ] })
  ] }), Re = I && /* @__PURE__ */ K("div", { className: "relative", children: [
    kt("태그", () => H("tags"), Ls),
    rt === "tags" && /* @__PURE__ */ K("div", { "data-canvas-tags-popover": !0, role: "dialog", "aria-label": "태그", className: `${$e} w-56`, style: Ce("left"), onKeyDown: ue, children: [
      (((cn = I.tags) == null ? void 0 : cn.length) ?? 0) > 0 && /* @__PURE__ */ $("div", { className: "flex flex-wrap gap-1 mb-2", children: I.tags.map((P) => /* @__PURE__ */ K("span", { className: "flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px]", style: { background: o ? "#334155" : "#e2e8f0", color: o ? "#e2e8f0" : "#0f172a" }, children: [
        P,
        /* @__PURE__ */ $("button", { type: "button", "aria-label": `${P} 태그 삭제`, onClick: () => Et(P), className: "flex items-center justify-center", style: { cursor: "pointer" }, children: /* @__PURE__ */ $(Ci, { className: "w-3 h-3" }) })
      ] }, P)) }),
      /* @__PURE__ */ $(
        "input",
        {
          "data-canvas-tag-input": !0,
          type: "text",
          autoFocus: !0,
          maxLength: ne.tagLength,
          value: V,
          placeholder: "태그 입력 후 Enter",
          "aria-label": "태그 입력",
          onChange: (P) => Z(P.target.value),
          onKeyDown: (P) => {
            et(P) && yt();
          },
          style: ke
        }
      ),
      T && /* @__PURE__ */ $("div", { role: "status", className: "text-[11px] text-rose-500 mt-1", children: T })
    ] })
  ] }), de = I && /* @__PURE__ */ K("div", { className: "relative", children: [
    kt("투표", () => H("votes"), Ts),
    rt === "votes" && /* @__PURE__ */ K("div", { "data-canvas-votes-popover": !0, role: "dialog", "aria-label": "투표", className: `${$e} flex items-center gap-2`, style: Ce("right"), onKeyDown: ue, children: [
      /* @__PURE__ */ $("button", { "data-canvas-vote-minus": !0, type: "button", "aria-label": "투표 줄이기", onClick: () => {
        (I.votes ?? 0) > 0 && a({ votes: (I.votes ?? 0) - 1 });
      }, style: Qt, children: /* @__PURE__ */ $(mi, { className: "w-4 h-4" }) }),
      /* @__PURE__ */ $("span", { "data-canvas-votes-count": "true", role: "status", "aria-live": "polite", "aria-label": `투표 ${I.votes ?? 0}표`, className: "min-w-6 text-center text-sm font-bold tabular-nums", children: I.votes ?? 0 }),
      /* @__PURE__ */ $("button", { "data-canvas-vote-plus": !0, type: "button", "aria-label": "투표 늘리기", onClick: () => {
        (I.votes ?? 0) < ne.votes && a({ votes: (I.votes ?? 0) + 1 });
      }, style: Qt, children: /* @__PURE__ */ $(pi, { className: "w-4 h-4" }) })
    ] })
  ] }), Fe = I && /* @__PURE__ */ K("div", { className: "relative", children: [
    kt("댓글", () => H("comments"), Ds),
    rt === "comments" && /* @__PURE__ */ K("div", { "data-canvas-comments-popover": !0, role: "dialog", "aria-label": "댓글", className: `${$e} w-64`, style: Ce("right"), onKeyDown: ue, children: [
      /* @__PURE__ */ K("div", { className: "max-h-48 overflow-y-auto flex flex-col gap-2", children: [
        (((jt = I.comments) == null ? void 0 : jt.length) ?? 0) === 0 && /* @__PURE__ */ $("div", { className: "text-[11px] opacity-60", children: "아직 댓글이 없어요." }),
        (Tt = I.comments) == null ? void 0 : Tt.map((P) => /* @__PURE__ */ K("div", { "data-canvas-comment": "true", className: "rounded-lg p-2", style: { background: o ? "rgba(148,163,184,0.15)" : "#f1f5f9" }, children: [
          /* @__PURE__ */ K("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ $("span", { className: "text-[11px] font-bold", children: P.author || "익명" }),
            /* @__PURE__ */ $("span", { className: "text-[10px] opacity-60", children: Ft(P.createdAt) })
          ] }),
          /* @__PURE__ */ $("div", { className: "text-xs whitespace-pre-wrap break-words mt-0.5", children: P.text }),
          /* @__PURE__ */ $("button", { type: "button", "aria-label": `${P.author || "익명"} ${Ft(P.createdAt)} 댓글 삭제`, onClick: () => lt(P.id), className: "text-[10px] underline opacity-60 hover:opacity-100 mt-1", style: { cursor: "pointer" }, children: "삭제" })
        ] }, P.id))
      ] }),
      /* @__PURE__ */ K("div", { className: "flex gap-1 mt-2", children: [
        /* @__PURE__ */ $(
          "input",
          {
            "data-canvas-comment-input": !0,
            type: "text",
            autoFocus: !0,
            maxLength: ne.commentLength,
            value: ht,
            placeholder: "댓글 입력",
            "aria-label": "댓글 입력",
            onChange: (P) => L(P.target.value),
            onKeyDown: (P) => {
              et(P) && $t();
            },
            style: ke
          }
        ),
        /* @__PURE__ */ $("button", { "data-canvas-comment-submit": !0, type: "button", "aria-label": "댓글 등록", onClick: $t, className: "shrink-0", style: Qt, children: "등록" })
      ] }),
      T && /* @__PURE__ */ $("div", { role: "status", className: "text-[11px] text-rose-500 mt-1", children: T })
    ] })
  ] });
  return /* @__PURE__ */ $(
    "div",
    {
      ref: h,
      "data-canvas-floating-bar": !0,
      role: "toolbar",
      "aria-label": "선택 개체 도구",
      className: `absolute z-40 pointer-events-auto flex items-center gap-1 px-1 rounded-xl border shadow-xl backdrop-blur-sm ${o ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-200 text-slate-700"}`,
      style: { left: j.left, top: j.top },
      onPointerDown: (P) => {
        P.stopPropagation();
        const ot = P.target instanceof Element ? P.target : null;
        ot != null && ot.closest("input, select, textarea") || P.preventDefault();
      },
      onClick: (P) => P.stopPropagation(),
      children: x ? /* @__PURE__ */ K(_t, { children: [
        kt("잠금 해제", e.toggleLocked, bo),
        Jt,
        kt("복제", () => {
        }, Yr, { disabled: !0 }),
        kt("자세한 설정", () => {
        }, wo, { disabled: !0 })
      ] }) : /* @__PURE__ */ K(_t, { children: [
        Jt,
        Vt,
        X && /* @__PURE__ */ K(_t, { children: [
          Mt("−", "글씨 작게", () => a({ fontSize: Math.max(8, St - 2) })),
          /* @__PURE__ */ $("span", { className: "w-8 text-center text-xs font-semibold tabular-nums", children: St }),
          Mt("＋", "글씨 크게", () => a({ fontSize: Math.min(96, St + 2) })),
          [
            ["left", xi, "왼쪽 정렬"],
            ["center", gi, "가운데 정렬"],
            ["right", vi, "오른쪽 정렬"]
          ].map(([P, ot, bt]) => /* @__PURE__ */ $(
            "button",
            {
              type: "button",
              title: bt,
              "aria-label": bt,
              onClick: () => a({ textAlign: P }),
              className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${re(w) === P ? "bg-blue-600 text-white" : Ot}`,
              children: /* @__PURE__ */ $(ot, { className: "w-4 h-4" })
            },
            P
          ))
        ] }),
        N && /* @__PURE__ */ K(_t, { children: [
          kt("하위 가지 추가 (Alt+→)", v, Fs),
          kt("같은 단계 추가 (Alt+↓)", p, Os)
        ] }),
        It && /* @__PURE__ */ K(_t, { children: [
          Mt("직선", "직선", () => a({ routing: "straight", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), Ht === "straight"),
          Mt("곡선", "곡선", () => a({ routing: "curved", bend: It.bend || 60, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), Ht === "curved"),
          Mt("꺾임", "꺾임", () => a({ routing: "orthogonal", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), Ht === "orthogonal"),
          Mt(
            Lt === "none" ? "○" : Lt === "dot" ? "●" : "◀",
            "시작점 표식",
            () => a({ arrowStart: Lt === "none" ? "arrow" : Lt === "arrow" ? "dot" : "none" }),
            Lt !== "none"
          ),
          Mt(
            Kt === "none" ? "○" : Kt === "dot" ? "●" : "▶",
            "끝점 표식",
            () => a({ arrowEnd: Kt === "arrow" ? "dot" : Kt === "dot" ? "none" : "arrow" }),
            Kt !== "none"
          )
        ] }),
        ae,
        I && /* @__PURE__ */ K(_t, { children: [
          De,
          Re,
          de,
          Fe
        ] }),
        g && t.length > 0 && t.every((P) => P.type === "draw") && kt(m ? "글자로 변환 중…" : "글자로 변환", g, As, { disabled: m }),
        kt(x ? "잠금 해제" : "잠금", e.toggleLocked, x ? bo : bi),
        kt("복제", e.duplicateSelected, Yr),
        u && kt(y ? "이미지 만드는 중…" : "이미지로 저장", u, Ws, { disabled: y }),
        d && kt("이미지로 복사", d, _s),
        kt("앞으로", () => e.reorderSelected("forward"), ki),
        kt("뒤로", () => e.reorderSelected("backward"), Mi),
        k && kt("그룹", e.group, yi),
        /* @__PURE__ */ $(
          "button",
          {
            type: "button",
            title: "삭제",
            "aria-label": "삭제",
            "data-canvas-floating-delete": "true",
            onClick: e.deleteSelected,
            className: "w-10 h-10 rounded-lg flex items-center justify-center transition-colors text-rose-500 hover:bg-rose-500/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600",
            children: /* @__PURE__ */ $(wi, { className: "w-4 h-4" })
          }
        ),
        kt("자세한 설정", s, wo)
      ] })
    }
  );
}
function Fl({ isDarkMode: t, onExit: e }) {
  return /* @__PURE__ */ K(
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
        /* @__PURE__ */ $(Hs, { "aria-hidden": "true", className: "h-4 w-4" }),
        /* @__PURE__ */ $("span", { children: "펜 모드 종료" })
      ]
    }
  );
}
function Sr(t) {
  const e = t.closest("[data-canvas-board-id]");
  return (e == null ? void 0 : e.getAttribute("data-canvas-pen-mode")) === "true" || ["draw", "highlighter", "eraser"].includes((e == null ? void 0 : e.getAttribute("data-canvas-active-tool")) ?? "");
}
function Ol({ category: t, onCommit: e }) {
  const [n, r] = dt(!1), o = pt(null);
  return Wt(() => {
    var i;
    n && ((i = o.current) == null || i.focus());
  }, [n]), /* @__PURE__ */ K(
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
        i.pointerType === "pen" || Sr(i.currentTarget) || i.stopPropagation();
      },
      onDoubleClick: (i) => i.stopPropagation(),
      onClick: (i) => {
        n || Sr(i.currentTarget) || r(!0);
      },
      onBlur: (i) => {
        if (!n) return;
        const a = (i.currentTarget.textContent || "").replace(/^\[\s*|\s*\]$/g, "").trim();
        e(a.toUpperCase() || "ENTITY"), r(!1);
      },
      onKeyDown: (i) => {
        !n && (i.key === "Enter" || i.key === " ") ? (i.preventDefault(), i.stopPropagation(), Sr(i.currentTarget) || r(!0)) : n && i.key === "Enter" && (i.preventDefault(), i.stopPropagation(), i.currentTarget.blur());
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
function Al({
  camera: t,
  editingId: e,
  isDarkMode: n,
  editorRef: r,
  commitEditorHtml: o,
  onEditorKeyDown: i,
  setShapes: a,
  onDirty: s,
  renderDiagram: g
}) {
  const m = "canvas-rich-text w-full h-full outline-none whitespace-pre-wrap break-words overflow-hidden", u = (d, v) => /* @__PURE__ */ $(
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
      className: `${m} ${d}`,
      style: v
    },
    "canvas-editor"
  );
  return { renderEditor: u, renderShapeBody: (d) => {
    const v = Yt[d.color ?? "blue"], p = e === d.id, b = Zn(d);
    if (d.type === "frame") {
      const k = d.strokeWidth ?? 2;
      return /* @__PURE__ */ $(
        "div",
        {
          "data-canvas-stroke-width": k,
          className: "w-full h-full rounded",
          style: { border: `${k / t.z}px solid ${n ? at.slate600 : at.slate400}` },
          children: /* @__PURE__ */ $(
            "div",
            {
              "data-canvas-frame-label": d.id,
              className: "absolute font-semibold",
              style: {
                top: -22 / t.z,
                left: 0,
                fontSize: 13 / t.z,
                color: n ? at.slate400 : at.muted
              },
              children: p ? u("", { fontSize: 13 / t.z }) : sn(d) || "프레임"
            }
          )
        }
      );
    }
    if (d.type === "note") {
      const k = Ji(d);
      return /* @__PURE__ */ $(
        "div",
        {
          className: "w-full h-full flex items-center p-3",
          style: {
            background: on(d),
            color: v.text,
            borderRadius: 2,
            boxShadow: `0 ${3 / t.z}px ${10 / t.z}px rgba(15,23,42,0.18)`
          },
          children: p ? u("font-medium", { color: Ee(d), fontSize: k, fontFamily: Gt(d), textAlign: re(d) }) : b ? /* @__PURE__ */ $("div", { "data-canvas-text-view": !0, className: "canvas-rich-text w-full font-medium whitespace-pre-wrap break-words overflow-hidden", style: { maxHeight: "100%", color: Ee(d), fontSize: k, fontFamily: Gt(d), textAlign: re(d) }, dangerouslySetInnerHTML: { __html: b } }, "canvas-view") : /* @__PURE__ */ $("div", { "data-canvas-text-view": !0, className: "canvas-rich-text w-full font-medium whitespace-pre-wrap break-words overflow-hidden", style: { color: Ee(d), fontSize: k, fontFamily: Gt(d), textAlign: re(d) }, children: /* @__PURE__ */ $("span", { className: "opacity-40", children: "메모 입력..." }) }, "canvas-view")
        }
      );
    }
    if (d.type === "card") {
      const k = d.cardStyle === "glass";
      return Gr(d) && g && !p ? /* @__PURE__ */ $("div", { className: "w-full h-full overflow-hidden rounded-2xl", "data-canvas-diagram": !0, children: g(d) }) : /* @__PURE__ */ K(
        "div",
        {
          className: "w-full h-full flex flex-col p-4 rounded-2xl text-white overflow-hidden",
          style: {
            background: k ? at.glassFill : d.fillColor ?? at.slateCard,
            backdropFilter: k ? "blur(12px)" : void 0,
            WebkitBackdropFilter: k ? "blur(12px)" : void 0,
            border: `1px solid ${k ? at.glassBorder : at.darkBorder}`,
            boxShadow: k ? at.glassShadow : at.cardShadow
          },
          children: [
            /* @__PURE__ */ $(
              Ol,
              {
                category: d.category,
                onCommit: (C) => {
                  a((S) => S.map((M) => M.id === d.id ? { ...M, category: C } : M)), s();
                }
              }
            ),
            p ? u("flex-1 font-medium", { color: d.textColor ?? at.white, fontSize: oe(d), fontFamily: Gt(d), textAlign: re(d) }) : /* @__PURE__ */ $("div", { "data-canvas-text-view": !0, className: "canvas-rich-text flex-1 font-medium break-words overflow-hidden", style: { color: d.textColor ?? at.white, fontSize: oe(d), fontFamily: Gt(d), textAlign: re(d) }, dangerouslySetInnerHTML: { __html: b } }, "canvas-view"),
            /* @__PURE__ */ K("div", { className: "text-[11px] text-slate-300 border-t border-white/10 pt-2 mt-1", children: [
              "• Type: ",
              d.category || "Entity"
            ] })
          ]
        }
      );
    }
    if (d.type === "text") {
      const k = n ? "text-slate-100" : "text-slate-900", C = {
        className: `canvas-rich-text w-full h-full font-medium whitespace-pre-wrap break-words ${k}`,
        style: { color: d.textColor, fontSize: oe(d), fontFamily: Gt(d), textAlign: re(d) }
      };
      return p ? u(`font-medium ${k}`, C.style) : b ? /* @__PURE__ */ $(
        "div",
        {
          "data-canvas-text-view": !0,
          ...C,
          dangerouslySetInnerHTML: { __html: b }
        },
        "canvas-view"
      ) : /* @__PURE__ */ $("div", { "data-canvas-text-view": !0, ...C, children: /* @__PURE__ */ $("span", { className: "opacity-40", children: "텍스트 입력..." }) }, "canvas-view");
    }
    if (d.type === "image") {
      const k = Tr(d.src);
      return k ? /* @__PURE__ */ $(
        "img",
        {
          src: k,
          alt: d.fileName || "캔버스 이미지",
          className: "w-full h-full object-contain pointer-events-none rounded-lg",
          draggable: !1
        }
      ) : null;
    }
    const h = on(d), c = Oi(d), l = Ee(d);
    if (d.type === "triangle" || d.type === "diamond" || d.type === "hexagon" || d.type === "star") {
      const k = d.strokeWidth ?? 2;
      return /* @__PURE__ */ K("div", { className: "relative w-full h-full", children: [
        /* @__PURE__ */ $("svg", { className: "absolute inset-0 w-full h-full pointer-events-none", viewBox: `0 0 ${d.w} ${d.h}`, preserveAspectRatio: "none", children: /* @__PURE__ */ $("polygon", { "data-canvas-stroke-width": k, points: Ai(d.type, d.w, d.h), fill: h, stroke: c, strokeWidth: k / t.z, strokeLinejoin: "round" }) }),
        /* @__PURE__ */ $("div", { className: "absolute inset-0 flex items-center justify-center p-3", style: { color: l }, children: p ? u("font-medium", { color: l, fontSize: oe(d), fontFamily: Gt(d), textAlign: re(d) }) : /* @__PURE__ */ $("div", { "data-canvas-text-view": !0, className: "canvas-rich-text font-medium whitespace-pre-wrap break-words overflow-hidden", style: { fontSize: oe(d), fontFamily: Gt(d), textAlign: re(d) }, dangerouslySetInnerHTML: { __html: b } }, "canvas-view") })
      ] });
    }
    const f = Tr(d.src), w = d.type === "rect" || d.type === "ellipse" ? d.strokeWidth ?? 2 : 2;
    return /* @__PURE__ */ $(
      "div",
      {
        "data-canvas-stroke-width": w,
        className: `w-full h-full flex items-center justify-center p-3 ${d.type === "ellipse" ? "rounded-full" : "rounded-xl"}`,
        style: { background: h, border: `${w / t.z}px solid ${c}`, color: l },
        children: p ? u("font-medium", { color: l, fontSize: oe(d), fontFamily: Gt(d), textAlign: re(d) }) : /* @__PURE__ */ K("div", { "data-canvas-text-view": !0, className: "canvas-rich-text font-medium whitespace-pre-wrap break-words overflow-hidden", style: { fontSize: oe(d), fontFamily: Gt(d), textAlign: re(d) }, children: [
          /* @__PURE__ */ $("div", { dangerouslySetInnerHTML: { __html: b } }),
          f && /* @__PURE__ */ $(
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
function Wl({
  containerRef: t,
  shapesRef: e,
  shapes: n,
  camera: r,
  selected: o,
  editingId: i,
  boardIdentity: a
}) {
  const [s, g] = dt({ width: 0, height: 0 });
  Wt(() => {
    const p = t.current;
    if (!p) return;
    let b = -1, h = -1;
    const c = (x = p.clientWidth, f = p.clientHeight) => {
      x === b && f === h || (b = x, h = f, g({ width: x, height: f }));
    };
    if (c(), typeof ResizeObserver < "u") {
      const x = new ResizeObserver((f) => {
        var k;
        const w = (k = f[0]) == null ? void 0 : k.contentRect;
        c((w == null ? void 0 : w.width) ?? p.clientWidth, (w == null ? void 0 : w.height) ?? p.clientHeight);
      });
      return x.observe(p), () => x.disconnect();
    }
    const l = () => c();
    return window.addEventListener("resize", l), () => window.removeEventListener("resize", l);
  }, [a, t]);
  const m = ye(() => new Map(n.map((p) => [p.id, p])), [n]), u = n, y = ye(() => {
    if (!t.current || s.width <= 0 || s.height <= 0) return null;
    const p = 200 / r.z;
    return {
      minX: r.x - p,
      minY: r.y - p,
      maxX: r.x + s.width / r.z + p,
      maxY: r.y + s.height / r.z + p
    };
  }, [r, t, s]), d = Pt((p) => {
    if (!y) return !1;
    if (p.id === i || o.has(p.id)) return !0;
    if (p.type === "arrow") {
      const h = le(p, m, e.current), l = (h.routing === "orthogonal" ? h.pathPoints : null) ?? [h.start, h.end], x = Math.min(...l.map((C) => C.x)), f = Math.max(...l.map((C) => C.x)), w = Math.min(...l.map((C) => C.y)), k = Math.max(...l.map((C) => C.y));
      return f >= y.minX && x <= y.maxX && k >= y.minY && w <= y.maxY;
    }
    const b = Xt(p);
    return b.maxX >= y.minX && b.minX <= y.maxX && b.maxY >= y.minY && b.minY <= y.maxY;
  }, [i, o, m, e, y]), v = ye(
    () => u.filter(d),
    [d, u]
  );
  return { shapeById: m, visiblePaintOrder: v };
}
function _l({
  editorRef: t,
  editingId: e,
  setShapes: n,
  setAnnouncement: r,
  onDirty: o,
  patchSelected: i
}) {
  const a = Pt(() => {
    const v = t.current;
    if (!v || !e) return;
    let p;
    try {
      p = Vn(v.innerHTML);
    } catch {
      r("입력 내용이 너무 깊거나 깁니다. 일부 내용을 줄인 뒤 다시 시도해 주세요.");
      return;
    }
    const b = v.scrollHeight;
    n((h) => h.map((c) => {
      if (c.id !== e) return c;
      const l = Gr(c) ? { ...c, text: sn({ ...c, html: p, text: void 0 }), html: void 0 } : { ...c, html: p, text: void 0 };
      if (c.type === "text")
        return c.manualSize ? l : { ...l, ...el(v, c) };
      if (c.type === "arrow") return l;
      const x = c.type === "note" ? 32 : c.type === "card" ? 96 : (
        // category header + type footer
        (c.type === "frame", 24)
      );
      if (c.type === "note" && Ji(l) > Zi) return l;
      const f = Math.max(c.h, b + x);
      return { ...l, h: f };
    })), o();
  }, [e, o]), s = (v) => {
    var p;
    (p = t.current) == null || p.focus(), document.execCommand("styleWithCSS", !1, "false"), document.execCommand(v), a();
  }, g = () => {
    var h;
    const v = (h = window.getSelection()) == null ? void 0 : h.anchorNode, p = v instanceof Element ? v : v == null ? void 0 : v.parentElement, b = p == null ? void 0 : p.closest("ul, ol");
    return b instanceof HTMLElement ? b : null;
  }, m = (v, p, b) => {
    const h = document.createElement(p);
    for (; v.firstChild; ) h.append(v.firstChild);
    return v.replaceWith(h), h;
  }, u = (v) => {
    const p = t.current;
    if (!p) return;
    p.focus();
    const b = g();
    if (v === "number")
      if ((b == null ? void 0 : b.tagName) === "OL")
        b.removeAttribute("data-list-style");
      else if ((b == null ? void 0 : b.tagName) === "UL")
        m(b, "ol");
      else {
        document.execCommand("insertOrderedList");
        const h = g();
        h == null || h.removeAttribute("data-list-style");
      }
    else if ((b == null ? void 0 : b.tagName) === "UL") {
      const h = b.dataset.listStyle;
      v === h ? document.execCommand("insertUnorderedList") : b.dataset.listStyle = v;
    } else {
      (b == null ? void 0 : b.tagName) === "OL" && document.execCommand("insertOrderedList"), document.execCommand("insertUnorderedList");
      const h = g();
      h && (h.dataset.listStyle = v);
    }
    a();
  };
  return { commitEditorHtml: a, applyFormat: s, applyList: u, onEditorKeyDown: (v) => {
    if (v.key === "Tab") {
      v.preventDefault(), document.execCommand(v.shiftKey ? "outdent" : "indent"), a();
      return;
    }
    if (v.key === " ") {
      const p = window.getSelection();
      if (p && p.isCollapsed && p.anchorNode) {
        const b = p.anchorNode, h = b.textContent || "", c = p.anchorOffset, l = h.slice(0, c).trim();
        if (!g()) {
          if (l === "-" || l === "–") {
            v.preventDefault(), b.textContent = h.slice(c), u("dash");
            return;
          }
          if (l === "*") {
            v.preventDefault(), b.textContent = h.slice(c), u("bullet");
            return;
          }
          if (l === "1.") {
            v.preventDefault(), b.textContent = h.slice(c), u("number");
            return;
          }
        }
      }
    }
  }, applyCustomFontFamily: (v) => {
    const p = Vi(v);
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
const ti = "chois_canvas_ink_style", ei = "chois_canvas_object_snap", ni = "chois_canvas_show_grid", ri = "chois_canvas_show_minimap", ia = "chois_canvas_eraser", oi = "chois_canvas_hold_to_shape";
function Hl() {
  try {
    const t = Qe(ia);
    if (!t) return Je;
    const e = JSON.parse(t);
    return {
      size: e.size === "small" || e.size === "large" || e.size === "medium" ? e.size : Je.size,
      inkOnly: typeof e.inkOnly == "boolean" ? e.inkOnly : Je.inkOnly,
      wholeStroke: typeof e.wholeStroke == "boolean" ? e.wholeStroke : Je.wholeStroke
    };
  } catch {
    return Je;
  }
}
function Qe(t) {
  try {
    return typeof window > "u" ? null : window.localStorage.getItem(t);
  } catch {
    return null;
  }
}
function Ze(t, e) {
  try {
    typeof window < "u" && window.localStorage.setItem(t, e);
  } catch {
  }
}
function Bl(t) {
  const [e, n] = dt(() => Qe(ti) === "smoothed" ? "smoothed" : "raw"), [r, o] = dt(() => Qe(ei) !== "false"), [i, a] = dt(() => Qe(ni) !== "false"), [s, g] = dt(() => Qe(ri) !== "false"), m = t.drawInkStyle ?? e, u = t.objectSnapEnabled ?? r, y = t.showGrid ?? i, d = t.showMinimap ?? s;
  Wt(() => Ze(ti, m), [m]), Wt(() => Ze(ei, String(u)), [u]), Wt(() => Ze(ni, String(y)), [y]), Wt(() => Ze(ri, String(d)), [d]);
  const [v, p] = dt(() => Qe(oi) !== "false");
  Wt(() => Ze(oi, String(v)), [v]);
  const [b, h] = dt(Hl);
  return Wt(() => Ze(ia, JSON.stringify(b)), [b]), {
    drawInkStyle: m,
    objectSnapEnabled: u,
    showGrid: y,
    minimapEnabled: d,
    eraserSettings: b,
    holdToShape: v,
    selectInkStyle: (k) => {
      var C;
      t.drawInkStyle === void 0 && n(k), (C = t.onDrawInkStyleChange) == null || C.call(t, k);
    },
    selectObjectSnap: (k) => {
      var C;
      t.objectSnapEnabled === void 0 && o(k), (C = t.onObjectSnapEnabledChange) == null || C.call(t, k);
    },
    selectShowGrid: (k) => {
      var C;
      t.showGrid === void 0 && a(k), (C = t.onShowGridChange) == null || C.call(t, k);
    },
    selectMinimap: (k) => {
      var C;
      t.showMinimap === void 0 && g(k), (C = t.onShowMinimapChange) == null || C.call(t, k);
    },
    selectEraserSettings: (k) => h((C) => ({ ...C, ...k })),
    selectHoldToShape: p
  };
}
const aa = "chois_canvas_pen_memory", Kl = [2, 4, 6, 8], jl = /^#[0-9a-f]{6}$/i, $r = {
  pen: { color: "ink", strokeWidth: 4 },
  highlighter: { color: "yellow", strokeWidth: 4 }
};
function ii(t, e) {
  if (typeof t != "object" || t === null) return e;
  const n = t, r = typeof n.color == "string" && qn.includes(n.color) ? n.color : e.color, o = Kl.includes(n.strokeWidth) ? n.strokeWidth : e.strokeWidth, i = typeof n.customColor == "string" && jl.test(n.customColor) ? n.customColor : void 0;
  return i ? { color: r, customColor: i, strokeWidth: o } : { color: r, strokeWidth: o };
}
function Rl(t) {
  const e = t ? {
    pen: { ...$r.pen, strokeWidth: t },
    highlighter: { ...$r.highlighter, strokeWidth: t }
  } : $r;
  try {
    if (typeof window > "u") return e;
    const n = window.localStorage.getItem(aa);
    if (!n) return e;
    const r = JSON.parse(n);
    return { pen: ii(r.pen, e.pen), highlighter: ii(r.highlighter, e.highlighter) };
  } catch {
    return e;
  }
}
function Ul(t) {
  try {
    typeof window < "u" && window.localStorage.setItem(aa, JSON.stringify(t));
  } catch {
  }
}
function Gl({
  boardIdentity: t,
  tool: e,
  activeColor: n,
  defaultActiveColor: r,
  onActiveColorChange: o,
  controlledShapes: i,
  onShapesChange: a,
  onDirty: s,
  defaultDrawStrokeWidth: g
}) {
  const m = pt(null), u = pt(null), [y, d] = dt([]), v = i !== void 0 && a !== void 0, p = pt(/* @__PURE__ */ new WeakMap()), b = ye(() => {
    const O = p.current;
    return (v ? i ?? [] : y).map((it) => {
      let ut = O.get(it);
      return ut === void 0 && (ut = nn(it), O.set(it, ut)), ut;
    }).filter((it) => it !== null);
  }, [v, i, y]), h = pt(a);
  h.current = a;
  const c = Pt((O) => {
    const it = h.current;
    if (!it) {
      d(O);
      return;
    }
    it(typeof O == "function" ? O : () => O);
  }, []), [l, x] = dt({ x: -400, y: -300, z: 1 }), [f, w] = dt(/* @__PURE__ */ new Set()), [k, C] = dt(null), [S, M] = dt({ kind: "none" }), [X, N] = dt(!1), [I, F] = dt([]), [W, _] = dt(""), [j, z] = dt(!1), [tt, ft] = dt(null), [mt, rt] = dt(!1), [st, xt] = dt(n ?? r ?? "blue"), A = n ?? st, R = pt(o);
  R.current = o;
  const D = Pt((O) => {
    xt((it) => {
      var vt;
      const ut = typeof O == "function" ? O(it) : O;
      return (vt = R.current) == null || vt.call(R, ut), ut;
    });
  }, []), [V, Z] = dt(An), ht = pt(A);
  ht.current = A;
  const L = pt([]), T = pt([]), G = pt(null), Y = pt(/* @__PURE__ */ new Map()), H = pt(null), et = pt(null), nt = pt([]), Ct = pt(/* @__PURE__ */ new Set()), yt = pt(b), Et = pt(l), $t = pt(e), lt = pt(f), Ft = pt(k), Ot = pt(!1);
  yt.current = b, Et.current = l, $t.current = e, lt.current = f, Ft.current = k;
  const kt = Pt((O) => {
    var it;
    Ot.current = O, O && typeof window < "u" && ((it = window.getSelection()) == null || it.removeAllRanges()), rt(O);
  }, []), [Mt] = dt(() => Rl(g)), [Zt, ie] = dt(Mt.pen.color), [q, J] = dt(Mt.highlighter.color), St = e === "highlighter" ? q : Zt, It = pt(St);
  It.current = St;
  const [Lt, Kt] = dt(Mt.pen.customColor), [Ht, we] = dt(Mt.highlighter.customColor), [zt, Jt] = dt(Mt.pen.strokeWidth), [Vt, ae] = dt(Mt.highlighter.strokeWidth), $e = e === "highlighter" ? Vt : zt, Ce = Pt((O) => {
    $t.current === "highlighter" ? ae(O) : Jt(O);
  }, []);
  Wt(() => {
    Ul({
      pen: { color: Zt, ...Lt ? { customColor: Lt } : {}, strokeWidth: zt },
      highlighter: {
        color: q,
        ...Ht ? { customColor: Ht } : {},
        strokeWidth: Vt
      }
    });
  }, [Zt, Lt, zt, q, Ht, Vt]);
  const ue = e === "highlighter" ? Ht : Lt, ke = pt(ue);
  ke.current = ue;
  const Qt = Pt((O) => {
    $t.current === "highlighter" ? (J(O), we(void 0)) : (ie(O), Kt(void 0));
  }, []), De = Pt((O) => {
    $t.current === "highlighter" ? we(O) : Kt(O);
  }, []), Re = pt({ kind: "none" }), de = Pt((O) => {
    Re.current = O, M(O);
  }, []), Fe = Pt((O) => {
    lt.current = O, w(O);
  }, []);
  ve(() => {
    var it;
    const O = /* @__PURE__ */ new Set();
    lt.current = O, Ft.current = null, Y.current.clear(), L.current = [], T.current = [], G.current = null, et.current = null, nt.current = [], Ct.current.clear(), Ot.current = !1, de({ kind: "none" }), w(O), C(null), N(!1), F([]), ft(null), rt(!1), _(""), (it = m.current) == null || it.focus();
  }, [de, t]), Wt(() => {
    let O = !1;
    const it = () => {
      const vt = Gc();
      O || Z(vt);
    };
    if (it(), typeof document > "u" || !("fonts" in document)) return;
    const ut = () => it();
    return document.fonts.addEventListener("loadingdone", ut), () => {
      O = !0, document.fonts.removeEventListener("loadingdone", ut);
    };
  }, [t]);
  const jt = (k ? b.find((O) => O.id === k) : void 0) !== void 0;
  ve(() => {
    if (!k || !jt) return;
    const O = () => {
      const ut = u.current, vt = yt.current.find((Mn) => Mn.id === k);
      if (!ut || !vt || (ut.dataset.seeded !== k && (ut.innerHTML = Zn(vt), ut.dataset.seeded = k), document.activeElement === ut)) return;
      ut.focus();
      const he = document.createRange();
      he.selectNodeContents(ut), he.collapse(!1);
      const Ie = window.getSelection();
      Ie == null || Ie.removeAllRanges(), Ie == null || Ie.addRange(he);
    };
    O();
    const it = requestAnimationFrame(O);
    return () => cancelAnimationFrame(it);
  }, [k, jt]);
  const Tt = Pt((O) => {
    c((it) => {
      const ut = typeof O == "function" ? O(it) : O;
      return L.current.push(it), L.current.length > 100 && L.current.shift(), T.current = [], ut;
    }), s();
  }, [s]), P = Pt((O) => {
    if (O.length === 0) return;
    let it = yt.current;
    for (const ut of O)
      L.current.push(it), it = [...it, ut];
    L.current.length > 100 && L.current.splice(0, L.current.length - 100), T.current = [], c((ut) => [...ut, ...O]), s();
  }, [s, c]), ot = Pt((O) => {
    const it = new Set(yt.current.filter((ut) => !ut.locked && O.has(ut.id)).map((ut) => ut.id));
    return it.size === 0 ? !1 : (Tt((ut) => ut.filter((vt) => it.has(vt.id) || vt.parentId && it.has(vt.parentId) ? !1 : vt.type !== "arrow" ? !0 : !(vt.fromId && it.has(vt.fromId)) && !(vt.toId && it.has(vt.toId)))), Fe(/* @__PURE__ */ new Set()), _(`${it.size}개 삭제됨`), !0);
  }, [Tt, Fe]), bt = Pt(() => {
    G.current = yt.current;
  }, []), te = Pt(() => {
    const O = G.current;
    G.current = null, !(!O || O === yt.current) && (L.current.push(O), L.current.length > 100 && L.current.shift(), T.current = [], s());
  }, [s]), ce = Pt(() => {
    const O = G.current;
    G.current = null, !(!O || O === yt.current) && (yt.current = O, c(O));
  }, [c]), Me = Pt((O, it) => {
    var he;
    const ut = (he = m.current) == null ? void 0 : he.getBoundingClientRect(), vt = Et.current;
    return ut ? { x: (O - ut.left) / vt.z + vt.x, y: (it - ut.top) / vt.z + vt.y } : { x: 0, y: 0 };
  }, []), Oe = Pt(() => {
    var ut;
    const O = (ut = m.current) == null ? void 0 : ut.getBoundingClientRect(), it = Et.current;
    return O ? { x: it.x + O.width / 2 / it.z, y: it.y + O.height / 2 / it.z } : { x: 0, y: 0 };
  }, []), kn = Pt((O) => {
    const it = new Set(yt.current.filter((vt) => O.has(vt.id) && vt.groupId).map((vt) => vt.groupId));
    if (it.size === 0) return O;
    const ut = new Set(O);
    for (const vt of yt.current) vt.groupId && it.has(vt.groupId) && ut.add(vt.id);
    return ut;
  }, []);
  return {
    containerRef: m,
    editorRef: u,
    localShapes: y,
    setLocalShapes: d,
    controlled: v,
    shapes: b,
    setShapes: c,
    camera: l,
    setCamera: x,
    cameraRef: Et,
    selected: f,
    setSelected: w,
    selectedRef: lt,
    editingId: k,
    setEditingId: C,
    editingIdRef: Ft,
    interaction: S,
    interactionRef: Re,
    applyInteraction: de,
    isSpaceDown: X,
    setIsSpaceDown: N,
    guides: I,
    setGuides: F,
    announcement: W,
    setAnnouncement: _,
    showInspectorPalette: j,
    setShowInspectorPalette: z,
    eraserPos: tt,
    setEraserPos: ft,
    isPenMode: mt,
    setIsPenMode: kt,
    penModeRef: Ot,
    activeColor: A,
    setActiveColor: D,
    activeColorRef: ht,
    drawColor: St,
    setDrawColor: Qt,
    drawColorRef: It,
    drawCustomColor: ue,
    setDrawCustomColor: De,
    drawCustomColorRef: ke,
    drawStrokeWidth: $e,
    setDrawStrokeWidth: Ce,
    installedFontFamilies: V,
    pointers: Y,
    past: L,
    future: T,
    selectNow: Fe,
    commit: Tt,
    deleteSelection: ot,
    beginHistory: bt,
    endHistory: te,
    cancelHistory: ce,
    toPage: Me,
    viewportCentre: Oe,
    expandToGroups: kn,
    toolRef: $t,
    shapesRef: yt,
    liveStrokeCanvasRef: H,
    activeDrawRef: et,
    pendingDrawsRef: nt,
    queuedDrawIdsRef: Ct,
    commitDrawBatch: P
  };
}
function Vl({
  containerRef: t,
  camera: e,
  interactionRef: n,
  toolRef: r,
  pointers: o,
  shapesRef: i,
  setCamera: a,
  minZoom: s,
  maxZoom: g,
  shapes: m,
  selected: u,
  editingId: y,
  textualTypes: d,
  onZoomChange: v,
  onSelectionChange: p,
  onLocalCursor: b,
  toPage: h
}) {
  Wt(() => {
    v == null || v(e.z);
  }, [e.z, v]), Wt(() => {
    const M = t.current;
    if (!M) return;
    const X = (N) => {
      if (N.preventDefault(), M.dataset.canvasPresenting !== "true")
        if (N.ctrlKey || N.metaKey) {
          const I = M.getBoundingClientRect();
          a((F) => {
            const W = Math.min(g, Math.max(s, F.z * Math.exp(-N.deltaY * 0.01))), _ = N.clientX - I.left, j = N.clientY - I.top;
            return { x: F.x + _ / F.z - _ / W, y: F.y + j / F.z - j / W, z: W };
          });
        } else
          a((I) => ({ ...I, x: I.x + N.deltaX / I.z, y: I.y + N.deltaY / I.z }));
    };
    return M.addEventListener("wheel", X, { passive: !1 }), () => M.removeEventListener("wheel", X);
  }, [t, g, s, a]);
  const c = ye(() => {
    const M = m.filter((X) => u.has(X.id));
    return {
      count: M.length,
      canGroup: M.length > 1,
      canUngroup: M.some((X) => !!X.groupId),
      isTextual: M.length === 1 && d.includes(M[0].type),
      selectedIds: M.map((X) => X.id)
    };
  }, [u, m, d]);
  Wt(() => {
    p == null || p(c);
  }, [p, c]);
  const l = ye(() => {
    if (y) {
      const X = m.find((N) => N.id === y);
      return X && X.type !== "image" && X.type !== "draw" ? [X] : [];
    }
    const M = m.filter((X) => u.has(X.id));
    return M.length === 1, M;
  }, [y, u, m]), x = ye(() => l.length === 0 ? null : l[0] ?? null, [l]), f = pt(0), [w, k] = dt(null);
  return { selectionInfo: c, inspectorSelection: l, inspectorShape: x, hoveredShapeId: w, onContainerPointerMove: (M) => {
    if (r.current === "select" && n.current.kind === "none" && o.current.size === 0 && M.pointerType !== "touch") {
      const X = h(M.clientX, M.clientY), N = i.current, I = new Map(N.map((_) => [_.id, _])), F = [...N].reverse().find((_) => Kn.includes(_.type) && rn(_, X.x, X.y, e.z, I, N)), W = (F == null ? void 0 : F.id) ?? null;
      W !== w && k(W);
    } else w !== null && k(null);
    if (b) {
      const X = performance.now();
      if (X - f.current < 60) return;
      f.current = X, b(h(M.clientX, M.clientY));
    }
  }, onContainerPointerLeave: () => {
    w !== null && k(null), b == null || b(null);
  } };
}
function Rn(t, e) {
  const n = new Set(e);
  for (const r of t) r.parentId && e.has(r.parentId) && n.add(r.id);
  return n;
}
const er = (t) => ({ x: t.x + t.w / 2, y: t.y + t.h / 2 });
function ql(t) {
  const e = [t.x, t.x + t.w], n = [t.y, t.y + t.h], r = t.rotation ?? 0;
  if (!r) return { minX: Math.min(...e), minY: Math.min(...n), maxX: Math.max(...e), maxY: Math.max(...n) };
  const o = er(t), i = Math.cos(r), a = Math.sin(r), s = [[e[0], n[0]], [e[1], n[0]], [e[1], n[1]], [e[0], n[1]]].map(([g, m]) => tn({ x: g, y: m }, o, i, a));
  return {
    minX: Math.min(...s.map((g) => g.x)),
    minY: Math.min(...s.map((g) => g.y)),
    maxX: Math.max(...s.map((g) => g.x)),
    maxY: Math.max(...s.map((g) => g.y))
  };
}
const tn = (t, e, n, r) => {
  const o = t.x - e.x, i = t.y - e.y;
  return { x: e.x + o * n - i * r, y: e.y + o * r + i * n };
}, Or = (t) => t.type === "draw" || t.type === "arrow";
function sa(t, e) {
  const n = t.filter((o) => e.has(o.id));
  if (n.length === 0) return null;
  if (n.length === 1 && !Or(n[0])) return er(n[0]);
  const r = n.map(ql).reduce((o, i) => ({
    minX: Math.min(o.minX, i.minX),
    minY: Math.min(o.minY, i.minY),
    maxX: Math.max(o.maxX, i.maxX),
    maxY: Math.max(o.maxY, i.maxY)
  }));
  return { x: (r.minX + r.maxX) / 2, y: (r.minY + r.maxY) / 2 };
}
function Ar(t, e, n, r) {
  const o = Rn(t, e), i = Math.cos(n), a = Math.sin(n);
  return t.map((s) => {
    var u;
    if (!o.has(s.id) || s.locked || n === 0) return s;
    if (s.type === "draw" && s.points) {
      const y = s.points.map(([h, c]) => {
        const l = tn({ x: h, y: c }, r, i, a);
        return [l.x, l.y];
      }), d = y.map((h) => h[0]), v = y.map((h) => h[1]), p = Math.min(...d), b = Math.min(...v);
      return { ...s, points: y, x: p, y: b, w: Math.max(...d) - p, h: Math.max(...v) - b };
    }
    if (s.type === "arrow") {
      if (s.fromId || s.toId) return s;
      const y = tn({ x: s.x, y: s.y }, r, i, a), d = tn({ x: s.x + s.w, y: s.y + s.h }, r, i, a);
      return {
        ...s,
        x: y.x,
        y: y.y,
        w: d.x - y.x,
        h: d.y - y.y,
        orthogonalWaypoints: (u = s.orthogonalWaypoints) == null ? void 0 : u.map((v) => tn(v, r, i, a))
      };
    }
    const g = er(s), m = tn(g, r, i, a);
    return {
      ...s,
      x: s.x + m.x - g.x,
      y: s.y + m.y - g.y,
      rotation: (s.rotation ?? 0) + n
    };
  });
}
function Zl(t, e, n) {
  if (n === 0) {
    let o = t;
    for (const i of t)
      !e.has(i.id) || i.locked || Or(i) || !i.rotation || (o = Ar(o, /* @__PURE__ */ new Set([i.id]), -i.rotation, er(i)));
    return o.map((i) => e.has(i.id) && !Or(i) && i.rotation !== void 0 && Math.abs(i.rotation) < 1e-9 ? { ...i, rotation: void 0 } : i);
  }
  const r = sa(t, e);
  return r ? Ar(t, e, n, r) : t;
}
function Jl(t, e, n) {
  const r = Rn(t, e), o = [...t];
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
const Ql = 2048, tu = 480;
function eu(t, e) {
  const n = Math.min(1, tu / Math.max(t, e, 1));
  return { w: Math.max(1, Math.round(t * n)), h: Math.max(1, Math.round(e * n)) };
}
function nu(t) {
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
async function ru() {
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
async function ou(t) {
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
async function iu(t, e = "붙여넣은 이미지") {
  const n = await ou(t);
  try {
    const r = Math.min(1, Ql / Math.max(n.width, n.height, 1)), o = Math.max(1, Math.round(n.width * r)), i = Math.max(1, Math.round(n.height * r)), a = document.createElement("canvas");
    a.width = o, a.height = i;
    const s = a.getContext("2d");
    if (!s) throw new Error("이미지를 그릴 수 없습니다.");
    return s.drawImage(n.source, 0, 0, o, i), { src: t.type === "image/png" ? a.toDataURL("image/png") : a.toDataURL("image/jpeg", 0.9), fileName: e, ...eu(n.width, n.height) };
  } finally {
    n.close();
  }
}
const ca = (t) => ({
  x: t.x + t.w / 2,
  y: t.y + t.h / 2
});
function au(t) {
  return {
    minX: Math.min(t.x, t.x + t.w),
    minY: Math.min(t.y, t.y + t.h),
    maxX: Math.max(t.x, t.x + t.w),
    maxY: Math.max(t.y, t.y + t.h)
  };
}
function ai(t) {
  const e = t.rotation ?? 0, n = au(t);
  if (!e) return n;
  const r = ca(t), o = Math.cos(e), i = Math.sin(e), a = [
    [n.minX, n.minY],
    [n.maxX, n.minY],
    [n.maxX, n.maxY],
    [n.minX, n.maxY]
  ].map(([m, u]) => {
    const y = m - r.x, d = u - r.y;
    return [r.x + y * o - d * i, r.y + y * i + d * o];
  }), s = a.map((m) => m[0]), g = a.map((m) => m[1]);
  return {
    minX: Math.min(...s),
    minY: Math.min(...g),
    maxX: Math.max(...s),
    maxY: Math.max(...g)
  };
}
function su(t, e) {
  const n = new Set(e), r = /* @__PURE__ */ new Set();
  for (const o of t) e.has(o.id) && o.groupId && r.add(o.groupId);
  if (r.size === 0) return n;
  for (const o of t) o.groupId && r.has(o.groupId) && n.add(o.id);
  return n;
}
function la(t, e) {
  const n = su(t, e), r = new Map(t.map((d) => [d.id, d])), o = /* @__PURE__ */ new Set();
  for (const d of t) d.locked || o.add(d.id);
  const i = /* @__PURE__ */ new Set();
  for (const d of t) {
    if (d.locked) continue;
    const v = d.parentId !== void 0 && n.has(d.parentId) && o.has(d.parentId);
    (n.has(d.id) || v) && i.add(d.id);
  }
  for (const d of t) {
    if (d.type !== "frame" || d.locked || !n.has(d.id)) continue;
    const v = ai(d);
    for (const p of t) {
      if (p.id === d.id || p.locked || i.has(p.id)) continue;
      const b = ca(p);
      b.x >= v.minX && b.x <= v.maxX && b.y >= v.minY && b.y <= v.maxY && i.add(p.id);
    }
  }
  if (i.size === 0) return [];
  const a = /* @__PURE__ */ new Map(), s = (d) => {
    const v = a.get(d);
    if (v === void 0)
      return a.set(d, d), d;
    if (v === d) return d;
    const p = s(v);
    return a.set(d, p), p;
  }, g = (d, v) => {
    const p = s(d), b = s(v);
    p !== b && a.set(p, b);
  }, m = /* @__PURE__ */ new Map();
  for (const d of t) {
    if (!i.has(d.id) || !d.groupId) continue;
    const v = m.get(d.groupId);
    v ? v.push(d.id) : m.set(d.groupId, [d.id]);
  }
  for (const d of m.values()) {
    const v = d[0];
    for (let p = 1; p < d.length; p++) g(v, d[p]);
  }
  for (const d of t)
    !i.has(d.id) || d.parentId === void 0 || i.has(d.parentId) && g(d.id, d.parentId);
  const u = /* @__PURE__ */ new Map();
  for (const d of i) {
    const v = s(d), p = u.get(v);
    p ? p.push(d) : u.set(v, [d]);
  }
  const y = [];
  for (const d of u.values()) {
    let v = 1 / 0, p = 1 / 0, b = -1 / 0, h = -1 / 0;
    for (const c of d) {
      const l = r.get(c);
      if (!l) continue;
      const x = ai(l);
      x.minX < v && (v = x.minX), x.minY < p && (p = x.minY), x.maxX > b && (b = x.maxX), x.maxY > h && (h = x.maxY);
    }
    y.push({ ids: new Set(d), box: { minX: v, minY: p, maxX: b, maxY: h } });
  }
  return y;
}
function ua(t, e, n) {
  var r;
  return {
    ...t,
    x: t.x + e,
    y: t.y + n,
    points: (r = t.points) == null ? void 0 : r.map(([o, i]) => [o + e, i + n]),
    ...t.type === "arrow" && t.orthogonalWaypoints ? { orthogonalWaypoints: t.orthogonalWaypoints.map((o) => ({ x: o.x + e, y: o.y + n })) } : {}
  };
}
function cu(t, e, n) {
  const r = la(t, e);
  if (r.length < 2) return t;
  let o = 1 / 0, i = 1 / 0, a = -1 / 0, s = -1 / 0;
  for (const u of r)
    u.box.minX < o && (o = u.box.minX), u.box.minY < i && (i = u.box.minY), u.box.maxX > a && (a = u.box.maxX), u.box.maxY > s && (s = u.box.maxY);
  const g = { minX: o, minY: i, maxX: a, maxY: s }, m = /* @__PURE__ */ new Map();
  for (const u of r) {
    let y = 0, d = 0;
    switch (n) {
      case "left":
        y = g.minX - u.box.minX;
        break;
      case "center":
        y = (g.minX + g.maxX) / 2 - (u.box.minX + u.box.maxX) / 2;
        break;
      case "right":
        y = g.maxX - u.box.maxX;
        break;
      case "top":
        d = g.minY - u.box.minY;
        break;
      case "middle":
        d = (g.minY + g.maxY) / 2 - (u.box.minY + u.box.maxY) / 2;
        break;
      case "bottom":
        d = g.maxY - u.box.maxY;
        break;
    }
    if (!(y === 0 && d === 0))
      for (const v of u.ids) m.set(v, { dx: y, dy: d });
  }
  return m.size === 0 ? t : t.map((u) => {
    const y = m.get(u.id);
    return y ? ua(u, y.dx, y.dy) : u;
  });
}
function lu(t, e, n) {
  const r = la(t, e);
  if (r.length < 3) return t;
  const o = n === "horizontal", i = [...r].sort((b, h) => o ? b.box.minX - h.box.minX : b.box.minY - h.box.minY), a = i[0], s = i[i.length - 1], g = i.slice(1, -1), m = o ? a.box.maxX : a.box.maxY, u = o ? s.box.minX : s.box.minY, y = g.reduce((b, h) => b + (o ? h.box.maxX - h.box.minX : h.box.maxY - h.box.minY), 0), d = (u - m - y) / (i.length - 1), v = /* @__PURE__ */ new Map();
  let p = m + d;
  for (const b of g) {
    const h = p - (o ? b.box.minX : b.box.minY), c = o ? b.box.maxX - b.box.minX : b.box.maxY - b.box.minY, l = o ? { dx: h, dy: 0 } : { dx: 0, dy: h };
    for (const x of b.ids) v.set(x, l);
    p += c + d;
  }
  return v.size === 0 ? t : t.map((b) => {
    const h = v.get(b.id);
    return h ? ua(b, h.dx, h.dy) : b;
  });
}
function pn(t) {
  if (t.length === 0) return null;
  let e = 1 / 0, n = 1 / 0, r = -1 / 0, o = -1 / 0;
  for (const i of t) {
    const a = Xt(i);
    e = Math.min(e, a.minX), n = Math.min(n, a.minY), r = Math.max(r, a.maxX), o = Math.max(o, a.maxY);
  }
  return { minX: e, minY: n, maxX: r, maxY: o };
}
function da(t, e, n, r, o, i) {
  const a = Math.min(o, Math.max(
    r,
    Math.min(e / (t.maxX - t.minX + i * 2), n / (t.maxY - t.minY + i * 2))
  ));
  return {
    x: (t.minX + t.maxX) / 2 - e / 2 / a,
    y: (t.minY + t.maxY) / 2 - n / 2 / a,
    z: a
  };
}
function en(t, e, n, r, o) {
  return da(t, e, n, r, o, 80);
}
function Cr(t, e, n, r) {
  return { x: t.x - e / 2 / r, y: t.y - n / 2 / r, z: r };
}
function uu(t, e, n, r) {
  return t.minX >= e.x && t.maxX <= e.x + n / e.z && t.minY >= e.y && t.maxY <= e.y + r / e.z;
}
const ha = (t) => ({
  id: "view",
  version: 1,
  shapes: t
});
function Wr(t) {
  return t.filter((e) => e.type === "frame").map((e) => ({ id: e.id, name: sn(e) }));
}
function du(t, e) {
  return Us(ha(t), e);
}
function hu(t, e, n) {
  return Gs(ha(t), e, n);
}
function fa(t) {
  const e = t.filter((n) => !(n.type === "arrow" && (n.fromId || n.toId)));
  return pn(e.length > 0 ? e : t);
}
function Ir(t, e, { dx: n, dy: r, externalRefs: o }) {
  const i = t.map(() => e()), a = /* @__PURE__ */ new Map();
  t.forEach((m, u) => {
    a.has(m.id) || a.set(m.id, i[u]);
  });
  const s = /* @__PURE__ */ new Map(), g = (m) => {
    if (m)
      return a.get(m) ?? (o === "keep" ? m : void 0);
  };
  return t.map((m, u) => {
    var d;
    let y = m.groupId;
    return y && (s.has(y) || s.set(y, e("g")), y = s.get(y)), {
      ...m,
      id: i[u],
      parentId: g(m.parentId),
      fromId: g(m.fromId),
      toId: g(m.toId),
      x: m.x + n,
      y: m.y + r,
      groupId: y,
      locked: void 0,
      points: (d = m.points) == null ? void 0 : d.map(([v, p]) => [v + n, p + r]),
      orthogonalWaypoints: m.type === "arrow" && m.orthogonalWaypoints ? m.orthogonalWaypoints.map((v) => ({ x: v.x + n, y: v.y + r })) : void 0
    };
  });
}
const Dn = 24, ma = "choi01-canvas-selection";
function fu(t) {
  var e;
  return {
    ...t,
    points: (e = t.points) == null ? void 0 : e.map(([n, r]) => [n, r]),
    orthogonalWaypoints: t.type === "arrow" && t.orthogonalWaypoints ? t.orthogonalWaypoints.map((n) => ({ ...n })) : void 0
  };
}
function mu(t) {
  try {
    const e = JSON.parse(t);
    return !e || typeof e != "object" || !("marker" in e) || e.marker !== ma || !("shapes" in e) || !Array.isArray(e.shapes) ? null : e.shapes.map((n) => Ii(n));
  } catch {
    return null;
  }
}
function pu({
  containerRef: t,
  shapesRef: e,
  clipboardRef: n,
  selectedRef: r,
  commit: o,
  deleteSelection: i,
  selectNow: a,
  setAnnouncement: s,
  createId: g,
  viewportCentre: m
}) {
  return ye(() => {
    const u = () => (m == null ? void 0 : m()) ?? { x: 0, y: 0 }, y = (c, l) => {
      o((x) => [...x, ...c]), e.current = [...e.current, ...c], a(new Set(c.map((x) => x.id))), s(l);
    }, d = async (c) => {
      const l = await Promise.all(c.map((k) => iu(k).catch(() => null))), x = u();
      let f = x.y;
      const w = [];
      for (const k of l) {
        if (!k) continue;
        const C = nn({ id: g(), type: "image", ...k, x: x.x - k.w / 2, y: f - (w.length === 0 ? k.h / 2 : 0) });
        C && (w.push(C), f = C.y + k.h + 32);
      }
      return w.length === 0 ? (s("이미지를 붙여넣지 못했습니다"), !1) : (y(w, String(w.length) + "개 이미지 붙여넣음"), !0);
    }, v = (c) => {
      const l = c.replace(/\r\n?/g, `
`).split(`
`), x = Math.max(...l.map((S) => S.length)), f = Math.min(480, Math.max(120, x * 9 + 24)), w = Math.max(44, l.length * 24 + 20), k = u(), C = nn({ id: g(), type: "text", x: k.x - f / 2, y: k.y - w / 2, w: f, h: w, text: c });
      return C ? (y([C], "텍스트 붙여넣음"), !0) : !1;
    }, p = (c) => {
      const l = Ir(c, g, { dx: Dn, dy: Dn, externalRefs: "keep" });
      o((x) => [...x, ...l]), a(new Set(l.map((x) => x.id))), s(String(l.length) + "개 붙여넣음");
    }, b = (c, l) => {
      const x = c.map((C) => nn(C)).filter((C) => C !== null), f = fa(x);
      if (!f) return [];
      const w = u(), k = Ir(x, g, {
        dx: w.x - (f.minX + f.maxX) / 2,
        dy: w.y - (f.minY + f.maxY) / 2,
        externalRefs: "drop"
      });
      return y(k, l ?? String(k.length) + "개 추가됨"), k;
    }, h = async (c) => {
      if (c.images.length > 0) return d(c.images);
      const l = c.text ? mu(c.text) : null;
      if (l && l.length > 0)
        return p(l), !0;
      if (c.text && c.text.trim()) return v(c.text);
      const x = n.current;
      return x && x.length > 0 ? (p(x), !0) : !1;
    };
    return {
      pasteContent: h,
      insertShapesAtCentre: b,
      pasteClipboard: async () => {
        const c = await ru();
        if (c && await h(c)) return;
        const l = n.current;
        if (l && l.length > 0) {
          p(l);
          return;
        }
        s("붙여넣을 내용이 없습니다");
      },
      copySelected: () => {
        var x;
        const c = Rn(e.current, r.current), l = e.current.filter((f) => c.has(f.id)).map(fu);
        l.length !== 0 && (n.current = l, typeof navigator < "u" && ((x = navigator.clipboard) != null && x.writeText) && navigator.clipboard.writeText(JSON.stringify({ marker: ma, shapes: l })).catch(() => {
        }), s(String(l.length) + "개 복사됨"));
      },
      rotateSelected: (c) => {
        const l = r.current;
        l.size !== 0 && (o((x) => Zl(x, l, c)), s(c === 0 ? "회전 초기화됨" : "회전됨"));
      },
      alignSelected: (c) => {
        const l = r.current;
        if (l.size < 2) return;
        const x = e.current, f = cu(x, l, c);
        f !== x && (o(f), s("정렬됨"));
      },
      distributeSelected: (c) => {
        const l = r.current;
        if (l.size < 3) return;
        const x = e.current, f = lu(x, l, c);
        f !== x && (o(f), s("간격 정렬됨"));
      },
      reorderSelected: (c) => {
        const l = r.current;
        l.size !== 0 && (o((x) => Jl(x, l, c)), s("레이어 순서 변경됨"));
      },
      deleteSelected: () => {
        i(r.current);
      },
      toggleLocked: () => {
        const c = r.current;
        if (c.size === 0) return;
        const l = e.current.filter((x) => c.has(x.id)).every((x) => x.locked);
        o((x) => x.map((f) => c.has(f.id) ? { ...f, locked: !l || void 0 } : f)), s(l ? "잠금 해제됨" : "잠김");
      },
      duplicateSelected: () => {
        const c = Rn(e.current, r.current);
        if (c.size === 0) return;
        const l = Ir(
          e.current.filter((x) => c.has(x.id)),
          g,
          { dx: Dn, dy: Dn, externalRefs: "keep" }
        );
        o((x) => [...x, ...l]), a(new Set(l.map((x) => x.id))), s(`${l.length}개 복제됨`);
      },
      group: () => {
        var x;
        const c = r.current;
        if (c.size < 2) return;
        const l = g("g");
        o((f) => f.map((w) => c.has(w.id) ? { ...w, groupId: l } : w)), s(`${c.size}개 그룹화됨`), (x = t.current) == null || x.focus();
      },
      ungroup: () => {
        var l;
        const c = r.current;
        c.size !== 0 && (o((x) => x.map((f) => c.has(f.id) ? { ...f, groupId: void 0 } : f)), s("그룹 해제됨"), (l = t.current) == null || l.focus());
      }
    };
  }, [n, o, t, g, i, a, r, s, e, m]);
}
function pa(t, e, n = t) {
  if (t.length === 0) return null;
  const r = new Map(n.map((h) => [h.id, h])), o = /* @__PURE__ */ new Map(), i = (h) => {
    const c = o.get(h.id);
    if (c) return c;
    const l = le(h, r, n);
    return o.set(h.id, l), l;
  }, a = (h) => {
    var x;
    if (h.type !== "arrow") return Xt(h);
    const c = i(h), l = (x = c.pathPoints) != null && x.length ? c.pathPoints : c.routing === "curved" ? [c.start, c.control, c.end] : [c.start, c.end];
    return {
      minX: Math.min(...l.map((f) => f.x)),
      minY: Math.min(...l.map((f) => f.y)),
      maxX: Math.max(...l.map((f) => f.x)),
      maxY: Math.max(...l.map((f) => f.y))
    };
  };
  let s = 1 / 0, g = 1 / 0, m = -1 / 0, u = -1 / 0;
  for (const h of t) {
    const c = a(h);
    s = Math.min(s, c.minX), g = Math.min(g, c.minY), m = Math.max(m, c.maxX), u = Math.max(u, c.maxY);
  }
  const y = 40, d = m - s + y * 2, v = u - g + y * 2;
  if (!Number.isFinite(d) || !Number.isFinite(v) || d > Le.maxExportDimension || v > Le.maxExportDimension || d * v > Le.maxExportPixels) return null;
  const p = (h, c, l, x, f) => {
    const w = h.fontSize ?? l, k = Gt(h), C = Ki(Zn(h));
    if (C.length === 0) return "";
    const S = qt(h), M = h.textAlign === "right" ? "end" : h.textAlign === "center" ? "middle" : h.textAlign === "left" ? "start" : f, X = M === "end" ? S.maxX - 12 : M === "middle" ? (S.minX + S.maxX) / 2 : S.minX + 12, N = S.minY + w + 12;
    return C.map((I, F) => {
      const W = I.map((_) => `<tspan style="${[
        _.bold ? "font-weight:700" : `font-weight:${x}`,
        _.italic ? "font-style:italic" : "",
        _.underline ? "text-decoration:underline" : ""
      ].filter(Boolean).join(";")}">${pe(_.text)}</tspan>`).join("");
      return `<text x="${X}" y="${N + F * w * 1.4}" font-family="${pe(k)}" font-size="${w}" fill="${c}" text-anchor="${M}">${W}</text>`;
    }).join("");
  }, b = t.map((h) => {
    const c = Yt[h.color ?? "blue"], l = qt(h), x = se(h), f = h.rotation ? ` transform="rotate(${h.rotation * 180 / Math.PI} ${x.x} ${x.y})"` : "", w = h.strokeColor ?? (h.color ? Yt[h.color].border : at.ink);
    if (h.type === "draw" && h.points) {
      const I = Bi(h), F = pe(wn(h)), W = I.opacity === 1 ? "" : ` stroke-opacity="${I.opacity}" fill-opacity="${I.opacity}"`;
      return `<path d="${I.d}" fill="${I.filled ? F : "none"}" stroke="${I.filled ? "none" : F}" stroke-width="${I.width}"${W} stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    if (h.type === "arrow") {
      const I = i(h), F = h.strokeWidth ?? 2.5, W = Math.max(10, 8 + F * 2), _ = Math.max(4, 2 + F), j = I.routing === "orthogonal" && I.pathPoints ? I.pathPoints : null, z = j && j.length > 1, tt = z ? Nr(j) : I.routing === "curved" ? `M ${I.start.x} ${I.start.y} Q ${I.control.x} ${I.control.y} ${I.end.x} ${I.end.y}` : `M ${I.start.x} ${I.start.y} L ${I.end.x} ${I.end.y}`, ft = z ? Pi(j) : I.routing === "curved" ? (() => {
        const D = an(0.94, I.start, I.control, I.end);
        return Math.atan2(I.end.y - D.y, I.end.x - D.x);
      })() : Math.atan2(I.end.y - I.start.y, I.end.x - I.start.x), mt = z ? vn(j[0], j[1]) : I.routing === "orthogonal" && I.start.side ? I.start.side === "e" ? 0 : I.start.side === "w" ? Math.PI : I.start.side === "s" ? Math.PI / 2 : -Math.PI / 2 : vn(I.start, I.end), rt = h.strokeStyle === "dashed" ? ' stroke-dasharray="8 5"' : h.strokeStyle === "dotted" ? ' stroke-dasharray="1.5 4"' : "", st = (D, V, Z, ht) => {
        if (D === "dot") return `<circle cx="${V}" cy="${Z}" r="${_}" fill="${w}"/>`;
        if (D === "none") return "";
        const L = `${V - W * Math.cos(ht - 0.4)},${Z - W * Math.sin(ht - 0.4)}`, T = `${V - W * Math.cos(ht + 0.4)},${Z - W * Math.sin(ht + 0.4)}`;
        return `<polygon points="${V},${Z} ${L} ${T}" fill="${w}"/>`;
      }, xt = I.routing === "orthogonal" && I.pathPoints ? Kr(I.pathPoints) : I.bend === 0 ? { x: (I.start.x + I.end.x) / 2, y: (I.start.y + I.end.y) / 2 } : an(0.5, I.start, I.control, I.end), A = sn(h), R = A ? `<text x="${xt.x}" y="${xt.y - 6}" text-anchor="middle" font-family="${pe(Gt(h))}" font-size="${h.fontSize ?? 12}" fill="${w}">${pe(A)}</text>` : "";
      return `<path d="${tt}" fill="none" stroke="${w}" stroke-width="${F}" stroke-linecap="round" stroke-linejoin="round"${rt}/>` + st(h.arrowEnd ?? "arrow", I.end.x, I.end.y, ft) + st(h.arrowStart ?? "none", I.start.x, I.start.y, mt + Math.PI) + R;
    }
    if (h.type === "image" && h.src) {
      const I = Tr(h.src);
      return I ? `<image href="${pe(I)}" x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}"${f}/>` : "";
    }
    if (h.type === "frame")
      return `<g${f}><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" fill="none" stroke="${at.slate400}" stroke-width="${h.strokeWidth ?? 2}" rx="4"/><text x="${l.minX}" y="${l.minY - 8}" font-family="Inter, system-ui, sans-serif" font-size="13" fill="${at.muted}">${pe(h.text ?? "프레임")}</text></g>`;
    if (h.type === "note")
      return `<g${f}><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" fill="${on(h)}"/><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="6" fill="${c.border}"/>` + p(h, Ee(h), 14, "600", "start") + "</g>";
    if (h.type === "card") {
      const I = h.cardStyle === "glass";
      return `<g${f}><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" rx="16" fill="${I ? at.glassFill : at.slateCard}"/><text x="${l.minX + 16}" y="${l.minY + 24}" font-family="Inter, system-ui, sans-serif" font-size="10" fill="${at.slate400}">[ ${pe(h.category ?? "ENTITY")} ]</text>` + p(h, at.white, 16, "700", "start") + "</g>";
    }
    const k = h.type === "rect" || h.type === "ellipse" || h.type === "triangle" || h.type === "diamond" || h.type === "hexagon" || h.type === "star" ? h.strokeWidth ?? 2 : 2, C = on(h), S = Oi(h), M = h.type === "triangle" || h.type === "diamond" || h.type === "hexagon" || h.type === "star", X = M ? Ai(h.type, l.maxX - l.minX, l.maxY - l.minY).split(" ").map((I) => {
      const [F, W] = I.split(",").map(Number);
      return `${F + l.minX},${W + l.minY}`;
    }).join(" ") : "", N = h.type === "ellipse" ? `<ellipse cx="${(l.minX + l.maxX) / 2}" cy="${(l.minY + l.maxY) / 2}" rx="${(l.maxX - l.minX) / 2}" ry="${(l.maxY - l.minY) / 2}" fill="${C}" stroke="${S}" stroke-width="${k}"/>` : M ? `<polygon points="${X}" fill="${C}" stroke="${S}" stroke-width="${k}" stroke-linejoin="round"/>` : `<rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" rx="12" fill="${C}" stroke="${S}" stroke-width="${k}"/>`;
    return `<g${f}>${N}${p(h, c.text, 14, "700", "middle")}</g>`;
  }).join(`
`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${d}" height="${v}" viewBox="${s - y} ${g - y} ${d} ${v}"><rect x="${s - y}" y="${g - y}" width="${d}" height="${v}" fill="${e ? at.canvasDark : at.canvasLight}"/>` + b + "</svg>";
}
function xu(t, e) {
  return pa(t, e);
}
function _n(t, e, n) {
  return pa(
    t.filter((r) => e.has(r.id)),
    n,
    t
  );
}
async function gn(t) {
  const e = t();
  if (!e) return null;
  const n = /width="([\d.]+)" height="([\d.]+)"/.exec(e), r = Math.ceil(Number((n == null ? void 0 : n[1]) ?? 1200)), o = Math.ceil(Number((n == null ? void 0 : n[2]) ?? 800)), i = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}`, a = new Image();
  a.crossOrigin = "anonymous";
  try {
    await new Promise((d, v) => {
      a.onload = () => d(), a.onerror = () => v(new Error("svg rasterise failed")), a.src = i;
    });
  } catch {
    return null;
  }
  const s = 2, g = r * s, m = o * s;
  if (!Number.isSafeInteger(g) || !Number.isSafeInteger(m) || g > Le.maxExportDimension || m > Le.maxExportDimension || g * m > Le.maxExportPixels) return null;
  const u = document.createElement("canvas");
  u.width = g, u.height = m;
  const y = u.getContext("2d");
  return y ? (y.scale(s, s), y.drawImage(a, 0, 0), new Promise((d) => {
    try {
      u.toBlob((v) => d(v), "image/png");
    } catch {
      d(null);
    }
  })) : null;
}
function gu(t, e, n) {
  if (t.length < 2) return;
  const r = t.filter(
    (d) => d.type !== "draw" && d.type !== "arrow" && d.type !== "frame" && d.type !== "image"
  );
  if (r.length < 2) return;
  const o = r.map((d, v) => ({
    id: d.id,
    i: v,
    x: se(d).x,
    // Deterministic jitter breaks the singularity when nodes start at
    // identical positions — otherwise every unit vector is (0, 0) and no
    // force ever separates them.
    y: se(d).y,
    vx: 0,
    vy: 0
  }));
  for (let d = 0; d < o.length; d++)
    for (let v = 0; v < d; v++)
      if (Math.abs(o[d].x - o[v].x) < 1 && Math.abs(o[d].y - o[v].y) < 1) {
        const p = 2 * Math.PI * d / o.length;
        o[d].x += Math.cos(p) * 10, o[d].y += Math.sin(p) * 10;
        break;
      }
  const i = new Map(o.map((d) => [d.id, d])), a = [];
  for (const d of t) {
    if (d.type !== "arrow") continue;
    const v = d.fromId ? i.get(d.fromId) : null, p = d.toId ? i.get(d.toId) : null;
    v && p && a.push([v, p]);
  }
  const s = 220, g = s * s, m = 80;
  let u = 400;
  const y = u / m;
  for (let d = 0; d < m; d++) {
    for (let v = 0; v < o.length; v++)
      o[v].vx = 0, o[v].vy = 0;
    for (let v = 0; v < o.length; v++)
      for (let p = v + 1; p < o.length; p++) {
        const b = o[v], h = o[p], c = b.x - h.x, l = b.y - h.y, x = Math.hypot(c, l) || 0.01, f = g / x, w = c / x * f, k = l / x * f;
        b.vx += w, b.vy += k, h.vx -= w, h.vy -= k;
      }
    for (const [v, p] of a) {
      const b = v.x - p.x, h = v.y - p.y, c = Math.hypot(b, h) || 0.01, l = c * c / s, x = b / c * l, f = h / c * l;
      v.vx -= x, v.vy -= f, p.vx += x, p.vy += f;
    }
    for (const v of o) {
      const p = Math.hypot(v.vx, v.vy) || 0.01, b = Math.min(p, u);
      v.x += v.vx / p * b, v.y += v.vy / p * b;
    }
    u = Math.max(0.5, u - y);
  }
  e((d) => d.map((v) => {
    const p = i.get(v.id);
    return p ? { ...v, x: p.x - v.w / 2, y: p.y - v.h / 2 } : v;
  })), n();
}
function vu(t, {
  controlled: e,
  past: n,
  future: r,
  setLocalShapes: o,
  setCamera: i,
  selectNow: a,
  setEditingId: s
}) {
  let g;
  try {
    g = Vs(t);
  } catch {
    return;
  }
  e || (n.current = [], r.current = [], o(g.shapes.map(yu))), i(g.camera), a(/* @__PURE__ */ new Set()), s(null);
}
function yu(t) {
  var r;
  const e = t.tags ? [...t.tags] : void 0, n = t.comments ? [...t.comments] : void 0;
  switch (t.type) {
    case "arrow":
      return {
        ...t,
        tags: e,
        comments: n,
        orthogonalWaypoints: (r = t.orthogonalWaypoints) == null ? void 0 : r.map((o) => ({ x: o.x, y: o.y }))
      };
    case "draw":
      return {
        ...t,
        tags: e,
        comments: n,
        points: t.points.map(([o, i]) => [o, i]),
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
      return { ...t, tags: e, comments: n };
    default:
      return bu(t);
  }
}
function bu(t) {
  throw new qs(`Unhandled canvas shape type: ${String(t)}.`);
}
const si = (t) => t === "draw" || t === "highlighter";
function wu({
  ref: t,
  containerRef: e,
  shapesRef: n,
  selectedRef: r,
  cameraRef: o,
  toolRef: i,
  activeColorRef: a,
  drawColorRef: s,
  setDrawColor: g,
  setActiveColor: m,
  past: u,
  future: y,
  controlled: d,
  isDarkMode: v,
  minZoom: p,
  maxZoom: b,
  onToolChange: h,
  setSelectedStrokeWidth: c,
  onDirty: l,
  commit: x,
  selectNow: f,
  selectionActions: w,
  viewportCentre: k,
  setShapes: C,
  setLocalShapes: S,
  setCamera: M,
  setEditingId: X,
  setAnnouncement: N,
  createId: I,
  addMindMapChild: F,
  addMindMapSibling: W,
  interactionRef: _,
  activeDrawRef: j,
  pendingDrawsRef: z,
  startPresentation: tt,
  stopPresentation: ft,
  isPresenting: mt
}) {
  const rt = Pt((A) => {
    const R = k(), D = nn({
      id: I(),
      x: A.x ?? R.x - A.w / 2,
      y: A.y ?? R.y - A.h / 2,
      ...A
    });
    if (!D) throw new Error("Canvas could not create a valid shape.");
    return x((V) => [...V, D]), f(/* @__PURE__ */ new Set([D.id])), h("select"), N(`${D.type} 추가됨`), D;
  }, [x, I, h, f, N, k]), st = Pt(() => xu(n.current, v), [v, n]), xt = Pt(() => _n(
    n.current,
    (r == null ? void 0 : r.current) ?? /* @__PURE__ */ new Set(),
    v
  ), [v, r, n]);
  is(t, () => ({
    addNote: (A) => {
      rt({ type: "note", w: 180, h: 180, color: A, text: "" }), X(null);
    },
    addCard: (A, R, D, V) => {
      rt({ type: "card", w: 260, h: 150, text: A, category: R, cardStyle: D, color: V });
    },
    addText: () => {
      const A = rt({ type: "text", w: 220, h: 44, text: "" });
      X(A.id);
    },
    addShape: (A, R, D) => {
      rt({
        type: A,
        w: A === "ellipse" ? 220 : 200,
        h: A === "ellipse" ? 110 : 140,
        color: R,
        text: D ?? ""
      });
    },
    addArrow: () => {
      const A = k(), R = { id: I(), type: "arrow", x: A.x - 140, y: A.y, w: 280, h: 0 };
      x((D) => [...D, R]), f(/* @__PURE__ */ new Set([R.id])), h("select");
    },
    addImages: (A) => {
      const R = k();
      let D = R.y;
      const V = A.map((Z) => {
        const ht = nn({ id: I(), type: "image", ...Z, x: R.x - Z.w / 2, y: D });
        if (!ht) throw new Error("Invalid canvas image.");
        return D += Z.h + 32, ht;
      });
      x((Z) => [...Z, ...V]), n.current = [...n.current, ...V], f(new Set(V.map((Z) => Z.id))), X(null), h("select");
    },
    addImage: (A, R, D, V) => {
      rt({ type: "image", w: D, h: V, src: A, fileName: R });
    },
    addFileCard: (A, R, D) => {
      rt({ type: "rect", w: 260, h: 120, color: "purple", text: D, src: R, fileName: A });
    },
    updateShapeText: (A, R) => {
      x((D) => D.map((V) => V.id === A && !V.locked ? { ...V, text: R, html: void 0 } : V));
    },
    setSelectedStrokeWidth: c,
    // While a pen tool is active the "active colour" is the pen colour, so
    // hosts that drive the palette through the handle see the same thing the
    // user sees on the canvas. Other tools keep the note/shape colour.
    setActiveColor: (A) => {
      si(i.current) ? g(A) : m(A);
    },
    getActiveColor: () => si(i.current) ? s.current : a.current,
    setTool: h,
    undo: () => {
      const A = u.current.pop();
      A && (y.current.push(n.current), C(A), f(/* @__PURE__ */ new Set()), X(null), l(), N("실행 취소"));
    },
    redo: () => {
      const A = y.current.pop();
      A && (u.current.push(n.current), C(A), f(/* @__PURE__ */ new Set()), X(null), l(), N("다시 실행"));
    },
    copySelected: w.copySelected,
    pasteClipboard: w.pasteClipboard,
    deleteSelected: w.deleteSelected,
    duplicateSelected: w.duplicateSelected,
    rotateSelected: w.rotateSelected,
    group: w.group,
    ungroup: w.ungroup,
    reorderSelected: w.reorderSelected,
    addMindMapChild: F,
    addMindMapSibling: W,
    insertShapes: (A, R) => {
      var ht;
      h("select");
      const D = w.insertShapesAtCentre(A, R == null ? void 0 : R.announcement);
      if (D.length === 0) return [];
      const V = (ht = e.current) == null ? void 0 : ht.getBoundingClientRect(), Z = fa(D);
      return V && Z && V.width > 0 && V.height > 0 && M((L) => {
        const T = en(Z, V.width, V.height, p, b);
        return T.z < L.z ? T : L;
      }), D.map((L) => L.id);
    },
    zoomBy: (A) => {
      M((R) => {
        var L;
        const D = (L = e.current) == null ? void 0 : L.getBoundingClientRect(), V = Math.min(b, Math.max(p, R.z * A));
        if (!D) return { ...R, z: V };
        const Z = R.x + D.width / 2 / R.z, ht = R.y + D.height / 2 / R.z;
        return { x: Z - D.width / 2 / V, y: ht - D.height / 2 / V, z: V };
      });
    },
    zoomTo: (A) => {
      M((R) => {
        var L;
        const D = (L = e.current) == null ? void 0 : L.getBoundingClientRect(), V = Math.min(b, Math.max(p, A));
        if (!D) return { ...R, z: V };
        const Z = R.x + D.width / 2 / R.z, ht = R.y + D.height / 2 / R.z;
        return { x: Z - D.width / 2 / V, y: ht - D.height / 2 / V, z: V };
      });
    },
    resetZoom: () => {
      M((A) => {
        var Z;
        const R = (Z = e.current) == null ? void 0 : Z.getBoundingClientRect();
        if (!R) return { ...A, z: 1 };
        const D = A.x + R.width / 2 / A.z, V = A.y + R.height / 2 / A.z;
        return { x: D - R.width / 2, y: V - R.height / 2, z: 1 };
      });
    },
    zoomToFit: () => {
      var G;
      const A = n.current, R = (G = e.current) == null ? void 0 : G.getBoundingClientRect();
      if (A.length === 0 || !R) return;
      let D = 1 / 0, V = 1 / 0, Z = -1 / 0, ht = -1 / 0;
      for (const Y of A) {
        const H = Xt(Y);
        D = Math.min(D, H.minX), V = Math.min(V, H.minY), Z = Math.max(Z, H.maxX), ht = Math.max(ht, H.maxY);
      }
      const L = 80, T = Math.min(b, Math.max(
        p,
        Math.min(R.width / (Z - D + L * 2), R.height / (ht - V + L * 2))
      ));
      M({
        x: (D + Z) / 2 - R.width / 2 / T,
        y: (V + ht) / 2 - R.height / 2 / T,
        z: T
      });
    },
    listFrames: () => Wr(n.current),
    startPresentation: tt,
    stopPresentation: ft,
    isPresenting: mt,
    focusShape: (A) => {
      var ht;
      const R = n.current.find((L) => L.id === A), D = (ht = e.current) == null ? void 0 : ht.getBoundingClientRect();
      if (!R || !D) return;
      const V = Xt(R), Z = en(V, D.width, D.height, p, b);
      M({ ...Z, z: Math.min(Z.z, 1) });
    },
    autoLayout: () => gu(n.current, x, () => N("자동 배치 완료")),
    exportSvg: st,
    exportPng: () => gn(st),
    exportSvgForSelection: xt,
    exportPngForSelection: () => gn(xt),
    getSnapshot: () => ({ version: "canvas-v1", shapes: n.current, camera: o.current }),
    isInteracting: () => ((_ == null ? void 0 : _.current.kind) ?? "none") !== "none" || !!(j != null && j.current) || ((z == null ? void 0 : z.current.length) ?? 0) > 0,
    loadSnapshot: (A) => vu(A, {
      controlled: d,
      past: u,
      future: y,
      setLocalShapes: S,
      setCamera: M,
      selectNow: f,
      setEditingId: X
    })
  }), [
    rt,
    F,
    W,
    st,
    xt,
    x,
    I,
    v,
    b,
    p,
    l,
    h,
    w,
    f,
    M,
    X,
    S,
    c,
    C,
    N,
    k,
    d,
    tt,
    ft,
    mt
  ]);
}
function ku(t) {
  return t.altKey || !t.ctrlKey && !t.metaKey ? null : t.code === "KeyZ" ? t.shiftKey ? "redo" : "undo" : t.code === "KeyY" ? "redo" : null;
}
function Mu(t) {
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
function Su(t) {
  if (t.altKey || t.ctrlKey || t.metaKey) return null;
  switch (t.code) {
    case "Space":
      return t.shiftKey ? "previous" : "next";
    case "ArrowRight":
    case "PageDown":
      return "next";
    case "ArrowLeft":
    case "PageUp":
      return "previous";
    case "Home":
      return "first";
    case "End":
      return "last";
    case "Escape":
      return "end";
    default:
      return null;
  }
}
function $u({
  containerRef: t,
  editorRef: e,
  shapesRef: n,
  selectedRef: r,
  editingIdRef: o,
  interactionRef: i,
  applyInteraction: a,
  toolRef: s,
  past: g,
  future: m,
  textualTypes: u,
  setIsSpaceDown: y,
  setEditingId: d,
  setShapes: v,
  setAnnouncement: p,
  commit: b,
  deleteSelection: h,
  selectNow: c,
  onDirty: l,
  onToolChange: x,
  viewActionsRef: f,
  createId: w,
  selectionActions: k,
  addMindMapChild: C,
  addMindMapSibling: S,
  presentingRef: M,
  presentationActionsRef: X
}) {
  const N = Pt((I, F) => {
    const W = r.current;
    W.size !== 0 && b((_) => _.map((j) => {
      var z;
      return W.has(j.id) && !j.locked ? {
        ...j,
        x: j.x + I,
        y: j.y + F,
        points: (z = j.points) == null ? void 0 : z.map(([tt, ft]) => [tt + I, ft + F])
      } : j;
    }));
  }, [b, r]);
  Wt(() => {
    const I = (z) => {
      const tt = z;
      return !!tt && (tt.tagName === "INPUT" || tt.tagName === "TEXTAREA" || tt.isContentEditable);
    }, F = (z) => z instanceof Element && !!z.closest("input, select, button, textarea, option, label, [data-canvas-control]"), W = (z) => {
      var D, V, Z, ht, L, T, G, Y, H, et, nt, Ct, yt, Et, $t, lt, Ft, Ot, kt, Mt, Zt, ie;
      const tt = t.current, ft = document.activeElement, mt = z.target instanceof Node && !!(tt != null && tt.contains(z.target)), rt = !!tt && (ft === tt || tt.contains(ft));
      if (!mt && !rt) return;
      if (M != null && M.current) {
        if (F(z.target) && (z.code === "Space" || z.key === "Enter") || z.key === "Tab" || z.ctrlKey || z.metaKey || z.altKey) return;
        const q = Su(z);
        if (q) {
          z.preventDefault();
          const J = X == null ? void 0 : X.current;
          q === "next" ? (D = J == null ? void 0 : J.next) == null || D.call(J) : q === "previous" ? (V = J == null ? void 0 : J.previous) == null || V.call(J) : q === "first" ? (Z = J == null ? void 0 : J.first) == null || Z.call(J) : q === "last" ? (ht = J == null ? void 0 : J.last) == null || ht.call(J) : (L = J == null ? void 0 : J.end) == null || L.call(J);
        } else F(z.target) || z.preventDefault();
        return;
      }
      if (F(z.target)) return;
      if (z.code === "Space" && !I(z.target)) {
        y(!0), z.preventDefault();
        return;
      }
      if (I(z.target)) {
        if (z.key === "Escape")
          z.preventDefault(), d(null), (T = e.current) == null || T.blur(), (G = t.current) == null || G.focus();
        else if ((z.key === "Delete" || z.key === "Backspace") && !o.current) {
          const q = r.current;
          h(q) && z.preventDefault();
        }
        return;
      }
      const st = r.current, xt = ku(z);
      if (xt) {
        if (z.preventDefault(), xt === "redo") {
          const q = m.current.pop();
          q && (g.current.push(n.current), v(q), l(), p("다시 실행"));
        } else {
          const q = g.current.pop();
          q && (m.current.push(n.current), v(q), l(), p("실행 취소"));
        }
        c(/* @__PURE__ */ new Set());
        return;
      }
      const A = z.metaKey || z.ctrlKey;
      if (A && z.key.toLowerCase() === "c") {
        z.preventDefault(), k.copySelected();
        return;
      }
      if (A && z.key.toLowerCase() === "v") return;
      if (A && z.key.toLowerCase() === "d") {
        z.preventDefault(), k.duplicateSelected();
        return;
      }
      if (A && z.key.toLowerCase() === "g") {
        if (z.preventDefault(), z.shiftKey)
          st.size > 0 && (b((q) => q.map((J) => st.has(J.id) ? { ...J, groupId: void 0 } : J)), p("그룹 해제됨"));
        else if (st.size > 1) {
          const q = w("g");
          b((J) => J.map((St) => st.has(St.id) ? { ...St, groupId: q } : St)), p(`${st.size}개 그룹화됨`);
        }
        return;
      }
      if (A && z.shiftKey && z.code === "KeyL") {
        z.preventDefault(), st.size > 0 && k.toggleLocked();
        return;
      }
      if (A && z.key.toLowerCase() === "a") {
        z.preventDefault(), c(new Set(n.current.map((q) => q.id))), p(`전체 ${n.current.length}개 선택됨`);
        return;
      }
      if (z.key === "Delete" || z.key === "Backspace") {
        h(st) && z.preventDefault();
        return;
      }
      if (z.altKey && !z.metaKey && !z.ctrlKey && (z.code === "ArrowRight" || z.code === "ArrowDown")) {
        if (z.repeat) {
          z.preventDefault();
          return;
        }
        if (z.code === "ArrowRight" ? C() : S()) {
          z.preventDefault();
          return;
        }
      }
      if (z.key.startsWith("Arrow")) {
        z.preventDefault();
        const q = z.shiftKey ? 10 : 1;
        z.key === "ArrowLeft" && N(-q, 0), z.key === "ArrowRight" && N(q, 0), z.key === "ArrowUp" && N(0, -q), z.key === "ArrowDown" && N(0, q);
        return;
      }
      if (z.key === "Tab" && !o.current && n.current.length > 0) {
        z.preventDefault();
        const q = ((Y = n.current.find((It) => st.has(It.id))) == null ? void 0 : Y.id) ?? null, J = hu(n.current, q, z.shiftKey ? -1 : 1);
        if (!J) return;
        c(/* @__PURE__ */ new Set([J])), (et = (H = f == null ? void 0 : f.current) == null ? void 0 : H.revealShape) == null || et.call(H, J);
        const St = n.current.find((It) => It.id === J);
        St && p(`${St.type} 선택됨: ${sn(St) || "내용 없음"}`);
        return;
      }
      if ((z.metaKey || z.ctrlKey) && !z.altKey && z.code === "KeyF") {
        z.preventDefault(), (Ct = (nt = f == null ? void 0 : f.current) == null ? void 0 : nt.openFind) == null || Ct.call(nt);
        return;
      }
      if (z.altKey && !z.metaKey && !z.ctrlKey && z.code === "Digit1") {
        z.preventDefault(), (Et = (yt = f == null ? void 0 : f.current) == null ? void 0 : yt.fitAll) == null || Et.call(yt);
        return;
      }
      if (z.altKey && !z.metaKey && !z.ctrlKey && z.code === "Digit2") {
        z.preventDefault(), (lt = ($t = f == null ? void 0 : f.current) == null ? void 0 : $t.fitSelection) == null || lt.call($t);
        return;
      }
      if (z.altKey && !z.metaKey && !z.ctrlKey && z.code === "Digit3") {
        z.preventDefault(), (Ot = (Ft = f == null ? void 0 : f.current) == null ? void 0 : Ft.zoomMax) == null || Ot.call(Ft);
        return;
      }
      if (!o.current && (z.code === "BracketRight" || z.code === "BracketLeft") && !z.metaKey && !z.ctrlKey && !z.altKey) {
        z.preventDefault(), (Mt = (kt = f == null ? void 0 : f.current) == null ? void 0 : kt.smartZoom) == null || Mt.call(kt, z.code === "BracketRight" ? 1 : -1);
        return;
      }
      if (z.key === "Enter" && st.size === 1) {
        const q = n.current.find((J) => st.has(J.id));
        q && !q.locked && u.includes(q.type) && (z.preventDefault(), d(q.id));
        return;
      }
      if (z.key === "Escape") {
        if (i.current.kind === "connect") {
          z.preventDefault(), a({ kind: "none" });
          return;
        }
        if (o.current) {
          z.preventDefault(), d(null), (Zt = e.current) == null || Zt.blur(), (ie = t.current) == null || ie.focus(), x("select");
          return;
        }
        c(/* @__PURE__ */ new Set()), x("select");
        return;
      }
      const R = Mu(z);
      R && (z.preventDefault(), s.current = R, x(R));
    }, _ = (z) => {
      const tt = t.current;
      !tt || !(document.activeElement === tt || tt.contains(document.activeElement)) || z.code === "Space" && y(!1);
    }, j = (z) => {
      const tt = t.current;
      if (!tt) return;
      const ft = document.activeElement, mt = ft === tt || tt.contains(ft), rt = z.target instanceof Node && tt.contains(z.target);
      if (!mt && !rt || I(z.target) || I(ft) || F(z.target)) return;
      const st = nu(z.clipboardData);
      z.preventDefault(), k.pasteContent(st).then((xt) => {
        xt || p("붙여넣을 내용이 없습니다");
      });
    };
    return window.addEventListener("keydown", W), window.addEventListener("keyup", _), document.addEventListener("paste", j), () => {
      window.removeEventListener("keydown", W), window.removeEventListener("keyup", _), document.removeEventListener("paste", j);
    };
  }, [
    C,
    S,
    b,
    t,
    w,
    h,
    o,
    e,
    m,
    N,
    l,
    x,
    g,
    c,
    r,
    p,
    d,
    y,
    v,
    k,
    n,
    u,
    s
  ]);
}
function Un(t) {
  return t.pointerType === "pen";
}
function Cu() {
  return typeof navigator < "u" && navigator.maxTouchPoints > 0 ? !0 : typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(any-pointer: coarse)").matches;
}
function Iu(t, e) {
  return e && Un(t);
}
function zu(t, e) {
  return !t || Un(e);
}
function He(t, e) {
  return [(t[0] - e.x) * e.z, (t[1] - e.y) * e.z];
}
function ci(t, e, n, r, o, i) {
  if (r === "raw") {
    let u = t[t.length - 1];
    for (let y = 0; y < e.length; y++) {
      const d = e[y];
      if (t.length >= Le.maxDrawPoints) return;
      if (!(u && d[0] === u[0] && d[1] === u[1])) {
        if (t.push(d), o) {
          const v = i == null ? void 0 : i[y], p = o.length > 0 ? o[o.length - 1] : 0.5;
          o.push(v !== void 0 && Number.isFinite(v) && v > 0 ? Math.min(1, v) : p);
        }
        u = d;
      }
    }
    return;
  }
  const a = Math.max(n, 0.1), s = 0.05 / a, g = 4 / a;
  let m = t[t.length - 1];
  for (const u of e) {
    if (!m) {
      t.push(u), m = u;
      continue;
    }
    const y = u[0] - m[0], d = u[1] - m[1], v = Math.hypot(y, d);
    if (v < s) continue;
    const p = Math.max(1, Math.ceil(v / g)), b = Math.min(p, Le.maxDrawPoints - t.length);
    if (b <= 0) return;
    for (let h = 1; h <= b; h++) {
      const c = [
        m[0] + y * (h / p),
        m[1] + d * (h / p)
      ];
      t.push(c);
    }
    m = t[t.length - 1];
  }
}
function Xu(t) {
  const e = (t.points ?? []).map(([s, g]) => [s, g]);
  if (e.length === 0) return t;
  let n = e[0][0], r = e[0][1], o = n, i = r;
  for (const [s, g] of e)
    n = Math.min(n, s), r = Math.min(r, g), o = Math.max(o, s), i = Math.max(i, g);
  const a = { ...t, points: e, x: n, y: r, w: o - n, h: i - r };
  return t.pressures && t.pressures.length === e.length ? a.pressures = [...t.pressures] : delete a.pressures, a;
}
function li(t, e, n) {
  if (e.type !== "draw") return;
  const r = e.points ?? [];
  if (r.length === 0) return;
  const o = e.strokeWidth ?? 3, i = e.drawMode ?? "pen", a = wn(e);
  if (t.save(), t.globalAlpha = i === "highlighter" ? 0.35 : 1, t.fillStyle = a, r.length === 1 && e.inkStyle === void 0) {
    const [u, y] = He(r[0], n);
    t.beginPath(), t.arc(u, y, Math.max(On(o, i) * n.z, 0.5), 0, Math.PI * 2), t.fill(), t.restore();
    return;
  }
  if (typeof Path2D == "function") {
    const u = Lr(e);
    t.scale(n.z, n.z), t.translate(-n.x, -n.y);
    const y = new Path2D(u.d);
    u.filled ? t.fill(y) : (t.strokeStyle = a, t.lineWidth = u.width, t.lineCap = "round", t.lineJoin = "round", t.stroke(y)), t.restore();
    return;
  }
  if (r.length === 1 || e.inkStyle === "raw" && r.every(([u, y]) => u === r[0][0] && y === r[0][1])) {
    const [u, y] = He(r[0], n);
    t.beginPath(), t.arc(u, y, On(o, i) * n.z, 0, Math.PI * 2), t.fill(), t.restore();
    return;
  }
  if (_i(e)) {
    const u = Hi(r, e.pressures, o);
    if (u.length > 0) {
      t.beginPath();
      const [y, d] = He([u[0][0], u[0][1]], n);
      t.moveTo(y, d);
      for (let v = 1; v < u.length; v++) {
        const [p, b] = He([u[v][0], u[v][1]], n);
        t.lineTo(p, b);
      }
      t.closePath(), t.fill();
    }
    t.restore();
    return;
  }
  if (e.inkStyle === "raw") {
    t.beginPath();
    const u = r.map((v) => He(v, n));
    t.moveTo(u[0][0], u[0][1]);
    for (let v = 1; v < u.length - 1; v++) {
      const [p, b] = u[v], [h, c] = u[v + 1];
      t.quadraticCurveTo(p, b, (p + h) / 2, (b + c) / 2);
    }
    const [y, d] = u[u.length - 1];
    t.lineTo(y, d), t.strokeStyle = a, t.lineWidth = On(o, i) * 2 * n.z, t.lineCap = "round", t.lineJoin = "round", t.stroke(), t.restore();
    return;
  }
  const s = Wi(r, o, i);
  if (s.length === 0) {
    t.restore();
    return;
  }
  t.beginPath();
  const [g, m] = He([s[0][0], s[0][1]], n);
  t.moveTo(g, m);
  for (let u = 1; u < s.length; u++) {
    const [y, d] = He([s[u][0], s[u][1]], n);
    t.lineTo(y, d);
  }
  t.closePath(), t.fill(), t.restore();
}
function Yu(t, e, n, r) {
  const o = Math.max(1, Math.min(2, r)), i = Math.max(1, Math.round(e * o)), a = Math.max(1, Math.round(n * o));
  return t.width !== i && (t.width = i), t.height !== a && (t.height = a), t.style.width = `${e}px`, t.style.height = `${n}px`, o;
}
function Gn(t, e, n, r, o = 1) {
  var s;
  if (!t) return;
  const i = (s = t.getContext) == null ? void 0 : s.call(t, "2d");
  if (!i) return;
  const a = Math.max(1, Math.min(2, o || 1));
  i.setTransform(1, 0, 0, 1, 0, 0), i.clearRect(0, 0, t.width, t.height), i.setTransform(a, 0, 0, a, 0, 0);
  for (const g of e) li(i, g, r);
  n && li(i, n, r), i.setTransform(1, 0, 0, 1, 0, 0);
}
const Nu = 400;
function Pu({
  drawing: t,
  containerRef: e,
  editorRef: n,
  pointers: r,
  interactionRef: o,
  editingIdRef: i,
  cameraRef: a,
  shapesRef: s,
  selectedRef: g,
  toolRef: m,
  penModeRef: u,
  activeColorRef: y,
  drawColorRef: d,
  drawCustomColorRef: v,
  drawStrokeWidth: p,
  drawInkStyle: b,
  eraserSettings: h,
  camera: c,
  shapes: l,
  selected: x,
  isSpaceDown: f,
  textualTypes: w,
  setShapes: k,
  setEditingId: C,
  applyInteraction: S,
  selectNow: M,
  beginHistory: X,
  cancelHistory: N,
  commit: I,
  onToolChange: F,
  expandToGroups: W,
  toPage: _,
  createId: j,
  liveStrokeCanvasRef: z,
  activeDrawRef: tt,
  pendingDrawsRef: ft,
  setIsPenMode: mt
}) {
  const rt = j, st = pt(null), xt = (Y, H) => {
    var yt;
    const et = ((yt = e.current) == null ? void 0 : yt.dataset.canvasActiveTool) === "text" ? "text" : m.current;
    if (et !== "note" && et !== "text") return;
    const nt = _(Y, H);
    if (et === "text") {
      const Et = new Map(s.current.map((lt) => [lt.id, lt])), $t = [...s.current].reverse().find((lt) => w.includes(lt.type) && rn(lt, nt.x, nt.y, a.current.z, Et, s.current));
      if ($t) {
        M(/* @__PURE__ */ new Set([$t.id])), C($t.id), m.current = "select", F("select");
        return;
      }
    }
    const Ct = et === "note" ? { id: rt(), type: "note", x: nt.x - 90, y: nt.y - 90, w: 180, h: 180, color: "yellow", text: "" } : { id: rt(), type: "text", x: nt.x, y: nt.y - 22, w: 220, h: 44, text: "" };
    I((Et) => [...Et, Ct]), M(/* @__PURE__ */ new Set([Ct.id])), C(Ct.id), m.current = "select", F("select");
  };
  Wt(() => {
    const Y = (et) => {
      var nt;
      u.current || et.target instanceof Element && et.target.closest('[role="textbox"], [data-canvas-inspector], [data-canvas-find], [data-canvas-minimap], [data-canvas-floating-bar]') || (nt = e.current) != null && nt.contains(et.target) && xt(et.clientX, et.clientY);
    }, H = (et) => {
      var nt;
      u.current && (et.target instanceof Element && et.target.closest("[data-canvas-editor]") || (et.preventDefault(), (nt = window.getSelection()) == null || nt.removeAllRanges()));
    };
    return window.addEventListener("click", Y, !0), document.addEventListener("selectstart", H, !0), () => {
      window.removeEventListener("click", Y, !0), document.removeEventListener("selectstart", H, !0);
    };
  }, [e, u]);
  const A = () => {
    const [Y, H] = [...r.current.values()], et = a.current;
    S({
      kind: "pinch",
      startDist: Math.hypot(H.x - Y.x, H.y - Y.y) || 1,
      startZoom: et.z,
      startMidX: (Y.x + H.x) / 2,
      startMidY: (Y.y + H.y) / 2,
      camX: et.x,
      camY: et.y
    });
  };
  return { onPointerDown: (Y) => {
    var Zt, ie, q;
    let H = m.current;
    const et = Y.target instanceof Element ? Y.target : Y.currentTarget, nt = Y.currentTarget.hasPointerCapture(Y.pointerId) || et.hasPointerCapture(Y.pointerId);
    if (!u.current && Iu(Y, nt || Cu()) && (N(), r.current.clear(), tt.current = null, Gn(
      z.current,
      ft.current,
      null,
      a.current,
      window.devicePixelRatio || 1
    ), S({ kind: "none" }), H !== "draw" && H !== "highlighter" && H !== "eraser" && (H = "draw", m.current = "draw", F("draw")), mt(!0)), u.current && Y.pointerType === "touch") {
      if (Y.cancelable && Y.preventDefault(), o.current.kind !== "none") return;
      r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY });
      try {
        Y.currentTarget.setPointerCapture(Y.pointerId);
      } catch {
      }
      r.current.size === 2 && A();
      return;
    }
    if (!zu(u.current, Y)) {
      Y.cancelable && Y.preventDefault();
      return;
    }
    Un(Y) && o.current.kind === "drawing" && t.finish(), u.current && Un(Y) && (o.current.kind === "none" || o.current.kind === "pinch") && (r.current.clear(), S({ kind: "none" }));
    const Ct = Y.target instanceof Element ? Y.target : null, yt = !!(Ct != null && Ct.closest("[data-canvas-editor]")) && i.current !== null;
    r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY });
    const Et = o.current;
    if (Et.kind === "drawing" && Et.pointerId !== Y.pointerId) {
      r.current.delete(Y.pointerId);
      return;
    }
    !yt && Y.cancelable && Y.preventDefault();
    const $t = Y.currentTarget;
    try {
      $t.setPointerCapture(Y.pointerId);
    } catch {
    }
    if (r.current.size === 2) {
      A();
      return;
    }
    if (r.current.size > 2) return;
    if (Y.button === 1 || f || H === "hand" || Y.button === 0 && H === "select" && Y.altKey) {
      S({ kind: "pan", startX: Y.clientX, startY: Y.clientY, camX: c.x, camY: c.y });
      return;
    }
    if (Y.button !== 0) return;
    const lt = _(Y.clientX, Y.clientY), Ft = g.current;
    if (yt || (C(null), (Zt = n.current) == null || Zt.blur(), (ie = e.current) == null || ie.focus()), H === "draw" || H === "highlighter") {
      const J = new Map(l.map((Lt) => [Lt.id, Lt])), St = [...l].reverse().find((Lt) => Lt.type === "note" && rn(Lt, lt.x, lt.y, c.z, J, l)), It = {
        id: rt(),
        type: "draw",
        x: lt.x,
        y: lt.y,
        w: 0,
        h: 0,
        points: [[lt.x, lt.y]],
        color: d.current,
        ...v.current ? { strokeColor: v.current } : {},
        strokeWidth: p,
        inkStyle: b,
        drawMode: H === "highlighter" ? "highlighter" : "pen",
        ...St ? { parentId: St.id } : {},
        // Real stylus pressure shapes raw pen ink. Mouse, touch and the
        // highlighter keep an even width, as does smoothed ink.
        ...Y.pointerType === "pen" && Y.pressure > 0 && b === "raw" && H === "draw" ? { pressures: [Math.min(1, Y.pressure)] } : {}
      };
      t.start(It, Y);
      return;
    }
    if (H === "arrow" || H === "frame" || Zs.includes(H)) {
      const J = H, St = H === "arrow" ? { id: rt(), type: "arrow", x: lt.x, y: lt.y, w: 0, h: 0, color: y.current } : H === "frame" ? { id: rt(), type: "frame", x: lt.x, y: lt.y, w: 0, h: 0, text: "프레임" } : { id: rt(), type: J, x: lt.x, y: lt.y, w: 0, h: 0, color: y.current, text: "" };
      X(), k((It) => [...It, St]), S({ kind: "creating", id: St.id, startX: lt.x, startY: lt.y });
      return;
    }
    if (H === "note" || H === "text") {
      xt(Y.clientX, Y.clientY);
      return;
    }
    if (H === "eraser") {
      X();
      const J = h ?? Je, St = Ur[J.size] ?? Ri, It = { inkOnly: J.inkOnly, wholeStroke: J.wholeStroke };
      k((Lt) => Tc(Lt, lt.x, lt.y, St, c.z, It)), S({ kind: "erasing", lastX: lt.x, lastY: lt.y, radius: St, ...It });
      return;
    }
    if (H === "lasso") {
      st.current = null, S({
        kind: "lasso",
        points: [{ x: lt.x, y: lt.y }],
        baseSelection: [...Ft],
        additive: Y.shiftKey
      });
      return;
    }
    const Ot = new Map(l.map((J) => [J.id, J])), kt = i.current ? l.find((J) => J.id === i.current) : void 0, Mt = yt && kt ? kt : [...l].reverse().find((J) => rn(J, lt.x, lt.y, c.z, Ot, l));
    if (!Mt)
      st.current = null;
    else {
      const J = Date.now(), St = !Y.shiftKey && w.includes(Mt.type) && ((q = st.current) == null ? void 0 : q.id) === Mt.id && J - st.current.time < Nu, It = St && !Mt.locked ? Mt.id : void 0;
      st.current = St ? null : { id: Mt.id, time: J };
      const Lt = Y.shiftKey ? new Set(Ft).add(Mt.id) : Ft.has(Mt.id) ? Ft : /* @__PURE__ */ new Set([Mt.id]), Kt = W(Lt);
      M(Kt);
      const Ht = /* @__PURE__ */ new Map(), we = new Set(l.filter((zt) => !zt.locked).map((zt) => zt.id));
      for (const zt of l) {
        if (zt.locked) continue;
        const Jt = zt.parentId !== void 0 && Kt.has(zt.parentId) && we.has(zt.parentId);
        (Kt.has(zt.id) || Jt) && Ht.set(zt.id, zt);
      }
      for (const zt of l) {
        if (zt.type !== "frame" || zt.locked || !Kt.has(zt.id)) continue;
        const Jt = Xt(zt);
        for (const Vt of l) {
          if (Vt.id === zt.id || Vt.locked || Ht.has(Vt.id)) continue;
          const ae = se(Vt);
          ae.x >= Jt.minX && ae.x <= Jt.maxX && ae.y >= Jt.minY && ae.y <= Jt.maxY && Ht.set(Vt.id, Vt);
        }
      }
      if (Ht.size === 0) return;
      X(), S({ kind: "move", startX: lt.x, startY: lt.y, origin: Ht, editOnReleaseId: It });
      return;
    }
    Y.shiftKey || M(/* @__PURE__ */ new Set()), S({
      kind: "marquee",
      startX: lt.x,
      startY: lt.y,
      curX: lt.x,
      curY: lt.y,
      screenStartX: Y.clientX,
      screenStartY: Y.clientY
    });
  }, onResizeHandleDown: (Y, H, et) => {
    H.locked || (Y.stopPropagation(), r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY }), X(), S({ kind: "resize", id: H.id, handle: et, start: H }));
  }, onRotateHandleDown: (Y, H) => {
    if (Y.stopPropagation(), H.locked) return;
    r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY });
    const et = _(Y.clientX, Y.clientY), nt = se(H);
    X(), S({
      kind: "rotate",
      id: H.id,
      startAngle: Math.atan2(et.y - nt.y, et.x - nt.x),
      startRotation: H.rotation ?? 0
    });
  }, onSelectionRotateHandleDown: (Y) => {
    Y.stopPropagation(), Y.cancelable && Y.preventDefault();
    const H = s.current, et = [...g.current].filter((yt) => H.some((Et) => Et.id === yt && !Et.locked)), nt = sa(H, new Set(et));
    if (!nt) return;
    r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY });
    try {
      Y.currentTarget.setPointerCapture(Y.pointerId);
    } catch {
    }
    const Ct = _(Y.clientX, Y.clientY);
    X(), S({ kind: "rotate-selection", ids: et, pivot: nt, startAngle: Math.atan2(Ct.y - nt.y, Ct.x - nt.x), start: H });
  }, onConnectHandleDown: (Y, H) => {
    Y.stopPropagation(), r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY });
    const et = _(Y.clientX, Y.clientY);
    S({ kind: "connect", fromId: H.id, toX: et.x, toY: et.y, hoverId: null });
  }, onBendHandleDown: (Y, H) => {
    Y.stopPropagation(), !H.locked && (r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY }), X(), S({ kind: "bend", id: H.id }));
  }, onOrthogonalSegmentHandleDown: (Y, H, et) => {
    Y.stopPropagation(), r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY }), !H.locked && (X(), S({ kind: "orthogonal-segment", id: H.id, segmentIndex: et }));
  }, onArrowEndpointDown: (Y, H, et) => {
    Y.stopPropagation(), !H.locked && (r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY }), X(), S({ kind: "arrow-endpoint", id: H.id, endpoint: et, hoverId: null }));
  } };
}
function Eu({
  pointers: t,
  interactionRef: e,
  cameraRef: n,
  toPage: r,
  shapesRef: o,
  setShapes: i,
  setEditingId: a,
  setEraserPos: s,
  setGuides: g,
  setAnnouncement: m,
  applyInteraction: u,
  selectNow: y,
  expandToGroups: d,
  endHistory: v,
  commit: p,
  onToolChange: b,
  createId: h,
  drawing: c
}) {
  const l = h;
  Wt(() => {
    const x = (f) => {
      var k, C;
      if (!t.current.delete(f.pointerId)) return;
      try {
        (C = (k = f.target) == null ? void 0 : k.releasePointerCapture) == null || C.call(k, f.pointerId);
      } catch {
      }
      const w = e.current;
      if (w.kind !== "none") {
        if (w.kind === "pinch") {
          t.current.size < 2 && u({ kind: "none" });
          return;
        }
        if (g([]), w.kind === "lasso") {
          if (f.type === "pointerup") {
            const S = r(f.clientX, f.clientY), M = w.points[w.points.length - 1], X = M && Math.hypot(S.x - M.x, S.y - M.y) > 1e-9 ? [...w.points, S] : w.points, N = X.length >= 3 ? o.current.filter((F) => !F.locked && zc(se(F), X)).map((F) => F.id) : [], I = w.additive ? w.baseSelection : [];
            y(d(/* @__PURE__ */ new Set([...I, ...N]))), m(N.length > 0 ? `${N.length}개 올가미 선택됨` : "올가미 안에 선택할 항목이 없습니다");
          }
          u({ kind: "none" });
          return;
        }
        if (w.kind === "erasing") {
          if (f.type === "pointerup") {
            const S = r(f.clientX, f.clientY);
            i((M) => Rr(
              M,
              { x: w.lastX, y: w.lastY },
              S,
              w.radius,
              n.current.z,
              w
            ));
          }
          s(null), v(), u({ kind: "none" });
          return;
        }
        if (w.kind === "connect") {
          const M = o.current.find((j) => j.id === w.fromId);
          if (u({ kind: "none" }), !M) return;
          const X = { x: w.toX, y: w.toY }, N = se(M);
          if (!w.hoverId && Math.hypot(X.x - N.x, X.y - N.y) < 30) return;
          const I = [];
          let F = w.hoverId, W = null;
          if (!F) {
            const j = Vr(
              M,
              { x: X.x - Math.abs(M.w) / 2, y: X.y - Math.abs(M.h) / 2 },
              l()
            );
            I.push(j), W = j, F = j.id;
          }
          const _ = qr(M.id, F, l());
          I.push(_), p((j) => [...j, ...I]), W ? (y(/* @__PURE__ */ new Set([W.id])), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (z) => {
            z();
          })(() => a(W.type === "image" ? null : W.id)), m("개체 생성 및 연결됨")) : (y(/* @__PURE__ */ new Set([_.id])), typeof requestAnimationFrame == "function" ? requestAnimationFrame(() => a(_.id)) : a(_.id), m("연결 생성됨"));
          return;
        }
        if (w.kind === "bend") {
          v(), u({ kind: "none" });
          return;
        }
        if (w.kind === "drawing") {
          c.finish(f);
          return;
        }
        if (w.kind === "creating") {
          i((S) => S.map((M) => {
            if (M.id !== w.id) return M;
            const X = Math.abs(M.w) < 4 && Math.abs(M.h) < 4 ? {
              ...M,
              w: M.type === "arrow" ? 200 : M.type === "frame" ? 480 : 180,
              h: M.type === "arrow" ? 0 : M.type === "frame" ? 320 : 120
            } : M;
            if (X.type === "arrow") return X;
            const N = qt(X);
            return { ...X, x: N.minX, y: N.minY, w: N.maxX - N.minX, h: N.maxY - N.minY };
          })), v(), y(/* @__PURE__ */ new Set([w.id])), b("select"), u({ kind: "none" });
          return;
        }
        if ((w.kind === "move" || w.kind === "resize" || w.kind === "rotate" || w.kind === "rotate-selection" || w.kind === "orthogonal-segment" || w.kind === "arrow-endpoint") && v(), w.kind === "move" && w.editOnReleaseId && f.type === "pointerup") {
          const S = r(f.clientX, f.clientY);
          Math.hypot(S.x - w.startX, S.y - w.startY) * n.current.z <= Bc && a(w.editOnReleaseId);
        }
        u({ kind: "none" });
      }
    };
    return window.addEventListener("pointerup", x), window.addEventListener("pointercancel", x), () => {
      window.removeEventListener("pointerup", x), window.removeEventListener("pointercancel", x);
    };
  }, [
    u,
    n,
    h,
    c,
    v,
    e,
    b,
    t,
    y,
    d,
    m,
    a,
    g,
    s,
    i,
    o,
    r,
    p
  ]);
}
function Zr() {
  return typeof navigator > "u" ? !1 : /iPad|iPhone|iPod/.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
}
function _r(t) {
  let e = [];
  if (!Zr() && typeof t.getCoalescedEvents == "function")
    try {
      e = t.getCoalescedEvents();
    } catch {
    }
  return [...e, t].filter((n) => Number.isFinite(n.clientX) && Number.isFinite(n.clientY));
}
function Lu({
  objectSnapEnabled: t,
  containerRef: e,
  pointers: n,
  interactionRef: r,
  cameraRef: o,
  shapesRef: i,
  setCamera: a,
  setShapes: s,
  setEraserPos: g,
  setGuides: m,
  applyInteraction: u,
  selectNow: y,
  expandToGroups: d,
  toPage: v,
  drawing: p
}) {
  Wt(() => {
    const b = (h) => {
      var f, w;
      if (!n.current.has(h.pointerId)) return;
      n.current.set(h.pointerId, { x: h.clientX, y: h.clientY });
      const c = r.current;
      if (c.kind === "none") return;
      const l = o.current;
      if (c.kind === "pinch") {
        if (n.current.size < 2) return;
        const [k, C] = [...n.current.values()], S = Math.hypot(C.x - k.x, C.y - k.y) || 1, M = (k.x + C.x) / 2, X = (k.y + C.y) / 2, N = (f = e.current) == null ? void 0 : f.getBoundingClientRect();
        if (!N) return;
        const I = Math.min(Hc, Math.max(_c, c.startZoom * (S / c.startDist))), F = c.camX + (c.startMidX - N.left) / c.startZoom, W = c.camY + (c.startMidY - N.top) / c.startZoom;
        a({ x: F - (M - N.left) / I, y: W - (X - N.top) / I, z: I });
        return;
      }
      if (c.kind === "pan") {
        a({
          x: c.camX - (h.clientX - c.startX) / l.z,
          y: c.camY - (h.clientY - c.startY) / l.z,
          z: l.z
        });
        return;
      }
      const x = v(h.clientX, h.clientY);
      if (c.kind === "erasing") {
        const k = _r(h).map((M) => v(M.clientX, M.clientY)), C = [{ x: c.lastX, y: c.lastY }, ...k];
        s((M) => {
          let X = M;
          for (let N = 1; N < C.length; N++)
            X = Rr(X, C[N - 1], C[N], c.radius, l.z, c);
          return X;
        });
        const S = k.at(-1);
        S && (g(S), u({ ...c, lastX: S.x, lastY: S.y }));
        return;
      }
      if (c.kind === "connect") {
        const k = i.current, C = new Map(k.map((M) => [M.id, M])), S = [...k].reverse().find((M) => M.id !== c.fromId && Kn.includes(M.type) && rn(M, x.x, x.y, l.z, C, k));
        u({ ...c, toX: x.x, toY: x.y, hoverId: (S == null ? void 0 : S.id) ?? null });
        return;
      }
      if (c.kind === "bend") {
        const k = i.current, C = k.find((_) => _.id === c.id);
        if (!C) return;
        const S = le(C, new Map(k.map((_) => [_.id, _])), k), M = S.end.x - S.start.x, X = S.end.y - S.start.y, N = Math.hypot(M, X) || 1, I = (S.start.x + S.end.x) / 2, F = (S.start.y + S.end.y) / 2, W = (x.x - I) * (-X / N) + (x.y - F) * (M / N);
        s((_) => _.map((j) => j.id === c.id ? { ...j, bend: W } : j));
        return;
      }
      if (c.kind === "orthogonal-segment") {
        const k = i.current, C = k.find((W) => W.id === c.id);
        if (!C) return;
        const S = le(C, new Map(k.map((W) => [W.id, W])), k), M = S.routing === "orthogonal" ? S.pathPoints : void 0;
        if (!M || M.length < 2) return;
        const X = M[c.segmentIndex], N = M[c.segmentIndex + 1];
        if (!X || !N) return;
        const I = X.x === N.x ? x.x : x.y, F = oc(M, c.segmentIndex, I);
        s((W) => W.map((_) => _.id === c.id ? { ..._, routing: "orthogonal", orthogonalVariant: void 0, orthogonalWaypoints: F.slice(1, -1).map((j) => ({ x: j.x, y: j.y })) } : _));
        return;
      }
      if (c.kind === "arrow-endpoint") {
        const k = i.current, C = k.find((F) => F.id === c.id);
        if (!C) return;
        const S = new Map(k.map((F) => [F.id, F])), M = le(C, S, k), X = c.endpoint === "start" ? M.end : M.start, N = [...k].reverse().find((F) => F.id !== C.id && Kn.includes(F.type) && rn(F, x.x, x.y, l.z, S, k)), I = N ? je(N, X.x, X.y) : { x: x.x, y: x.y };
        u({ ...c, hoverId: (N == null ? void 0 : N.id) ?? null }), s((F) => F.map((W) => {
          if (W.id !== C.id) return W;
          const _ = c.endpoint === "start" ? I : X, j = c.endpoint === "end" ? I : X;
          return {
            ...W,
            x: _.x,
            y: _.y,
            w: j.x - _.x,
            h: j.y - _.y,
            fromId: c.endpoint === "start" ? N == null ? void 0 : N.id : W.fromId,
            toId: c.endpoint === "end" ? N == null ? void 0 : N.id : W.toId
          };
        }));
        return;
      }
      if (c.kind === "marquee") {
        u({ ...c, curX: x.x, curY: x.y });
        const k = Math.min(c.startX, x.x), C = Math.max(c.startX, x.x), S = Math.min(c.startY, x.y), M = Math.max(c.startY, x.y), X = Math.min(c.screenStartX, h.clientX), N = Math.max(c.screenStartX, h.clientX), I = Math.min(c.screenStartY, h.clientY), F = Math.max(c.screenStartY, h.clientY), W = /* @__PURE__ */ new Map();
        (w = e.current) == null || w.querySelectorAll("[data-canvas-shape-id]").forEach((j) => {
          const z = j.dataset.canvasShapeId;
          z && W.set(z, j.getBoundingClientRect());
        });
        const _ = i.current.filter((j) => {
          if (j.locked) return !1;
          const z = W.get(j.id);
          if (z)
            return z.right >= X && z.left <= N && z.bottom >= I && z.top <= F;
          const tt = Xt(j);
          return tt.maxX >= k && tt.minX <= C && tt.maxY >= S && tt.minY <= M;
        }).map((j) => j.id);
        y(d(new Set(_)));
        return;
      }
      if (c.kind === "lasso") {
        const k = 2 / Math.max(l.z, 0.1);
        let C = c.points;
        for (const S of _r(h)) {
          const M = v(S.clientX, S.clientY), X = C[C.length - 1];
          (!X || Math.hypot(M.x - X.x, M.y - X.y) >= k) && (C = [...C, M]);
        }
        C !== c.points && u({ ...c, points: C });
        return;
      }
      if (c.kind === "move") {
        let k = x.x - c.startX, C = x.y - c.startY;
        const S = c.origin;
        if (t) {
          const M = (() => {
            let I = 1 / 0, F = 1 / 0, W = -1 / 0, _ = -1 / 0;
            return S.forEach((j) => {
              const z = Xt({ ...j, x: j.x + k, y: j.y + C });
              I = Math.min(I, z.minX), F = Math.min(F, z.minY), W = Math.max(W, z.maxX), _ = Math.max(_, z.maxY);
            }), { minX: I, minY: F, maxX: W, maxY: _ };
          })(), X = i.current.filter((I) => !S.has(I.id)), N = Dc(M, X, l.z);
          k += N.dx, C += N.dy, m(N.guides);
        } else
          m([]);
        s((M) => M.map((X) => {
          var I;
          const N = S.get(X.id);
          return N ? {
            ...X,
            x: N.x + k,
            y: N.y + C,
            points: (I = N.points) == null ? void 0 : I.map(([F, W]) => [F + k, W + C]),
            ...N.type === "arrow" && N.orthogonalWaypoints ? { orthogonalWaypoints: N.orthogonalWaypoints.map((F) => ({ x: F.x + k, y: F.y + C })) } : {}
          } : X;
        }));
        return;
      }
      if (c.kind === "drawing") {
        if (c.pointerId !== h.pointerId) return;
        p.move(h);
        return;
      }
      if (c.kind === "creating") {
        s((k) => k.map((C) => C.id === c.id ? { ...C, w: x.x - c.startX, h: x.y - c.startY } : C));
        return;
      }
      if (c.kind === "rotate") {
        const k = i.current.find((X) => X.id === c.id);
        if (!k) return;
        const C = se(k), S = Math.atan2(x.y - C.y, x.x - C.x);
        let M = c.startRotation + (S - c.startAngle);
        h.shiftKey && (M = Math.round(M / (Math.PI / 12)) * (Math.PI / 12)), s((X) => X.map((N) => N.id === c.id ? { ...N, rotation: M } : N));
        return;
      }
      if (c.kind === "rotate-selection") {
        const { pivot: k } = c;
        let C = Math.atan2(x.y - k.y, x.x - k.x) - c.startAngle;
        h.shiftKey && (C = Math.round(C / (Math.PI / 12)) * (Math.PI / 12));
        const S = new Set(c.ids), M = new Map(Ar(c.start, S, C, k).filter((X, N) => X !== c.start[N]).map((X) => [X.id, X]));
        s((X) => X.map((N) => M.get(N.id) ?? N));
        return;
      }
      if (c.kind === "resize") {
        const { start: k, handle: C } = c, S = Hn(k, x.x, x.y);
        s((M) => M.map((X) => {
          if (X.id !== k.id) return X;
          let { x: N, y: I, w: F, h: W } = k;
          if (C.includes("e") && (F = Math.max(20, S.x - k.x)), C.includes("s") && (W = Math.max(20, S.y - k.y)), C.includes("w")) {
            const _ = k.x + k.w;
            N = Math.min(S.x, _ - 20), F = _ - N;
          }
          if (C.includes("n")) {
            const _ = k.y + k.h;
            I = Math.min(S.y, _ - 20), W = _ - I;
          }
          return { ...X, x: N, y: I, w: F, h: W, manualSize: X.type === "text" ? !0 : X.manualSize };
        }));
      }
    };
    return window.addEventListener("pointermove", b), () => {
      window.removeEventListener("pointermove", b);
    };
  }, [
    u,
    o,
    e,
    p,
    d,
    r,
    t,
    n,
    y,
    i,
    v
  ]);
}
function Tu(t) {
  Lu(t), Eu(t);
}
const Du = Math.PI * 2;
function bn(t, e) {
  return Math.hypot(t[0] - e[0], t[1] - e[1]);
}
function Fu(t) {
  let e = 0;
  for (let n = 1; n < t.length; n++) e += bn(t[n - 1], t[n]);
  return e;
}
function Jr(t, e, n) {
  const r = n[0] - e[0], o = n[1] - e[1], i = r * r + o * o;
  if (i === 0) return bn(t, e);
  const a = Math.max(0, Math.min(1, ((t[0] - e[0]) * r + (t[1] - e[1]) * o) / i));
  return Math.hypot(t[0] - (e[0] + a * r), t[1] - (e[1] + a * o));
}
function Hr(t, e) {
  if (t.length < 3) return [...t];
  let n = 0, r = 0;
  for (let a = 1; a < t.length - 1; a++) {
    const s = Jr(t[a], t[0], t[t.length - 1]);
    s > n && (n = s, r = a);
  }
  if (n <= e) return [t[0], t[t.length - 1]];
  const o = Hr(t.slice(0, r + 1), e), i = Hr(t.slice(r), e);
  return [...o.slice(0, -1), ...i];
}
function ui(t, e) {
  let n = 0;
  for (const r of t) {
    let o = 1 / 0;
    for (let i = 0; i < e.length; i++)
      o = Math.min(o, Jr(r, e[i], e[(i + 1) % e.length]));
    n += o;
  }
  return n / t.length;
}
function zr(t, e) {
  const n = [];
  for (let r = 0; r < t.length; r++) {
    const o = t[r], i = t[(r + 1) % t.length], a = Math.max(1, Math.ceil(bn(o, i) / e));
    for (let s = 0; s < a; s++) {
      const g = s / a;
      n.push([o[0] + (i[0] - o[0]) * g, o[1] + (i[1] - o[1]) * g]);
    }
  }
  return n.push([t[0][0], t[0][1]]), n;
}
function di(t, e, n, r, o) {
  const i = [];
  for (let a = 0; a <= o; a++) {
    const s = a / o * Du;
    i.push([t + n * Math.cos(s), e + r * Math.sin(s)]);
  }
  return i;
}
function Ou(t, e = 24) {
  const n = [];
  for (const S of t) {
    const M = n[n.length - 1];
    (!M || bn(M, S) > 0.01) && n.push(S);
  }
  if (n.length < 2) return null;
  let r = 1 / 0, o = 1 / 0, i = -1 / 0, a = -1 / 0;
  for (const [S, M] of n)
    r = Math.min(r, S), o = Math.min(o, M), i = Math.max(i, S), a = Math.max(a, M);
  const s = i - r, g = a - o, m = Math.hypot(s, g);
  if (m < e) return null;
  const u = n[0], y = n[n.length - 1], d = Fu(n), v = bn(u, y);
  if (v >= m * 0.8 && Math.max(...n.map((M) => Jr(M, u, y))) <= Math.max(3, v * 0.07) && d <= v * 1.15)
    return { kind: "line", points: [[u[0], u[1]], [y[0], y[1]]] };
  if (v > Math.max(m * 0.25, 12) || n.length < 8) return null;
  const p = (r + i) / 2, b = (o + a) / 2, h = Math.max(s / 2, 1), c = Math.max(g / 2, 1);
  let l = 0;
  for (const [S, M] of n) {
    const X = Math.hypot((S - p) / h, (M - b) / c);
    l += Math.abs(X - 1) * Math.min(h, c);
  }
  l /= n.length;
  const x = [...n.slice(0, -1), u], f = Hr(x, m * 0.09).slice(0, -1), w = f.length, k = w >= 3 ? ui(n, f) : 1 / 0, C = Math.max(2, m / 60);
  if (w >= 3 && w <= 6 && k < l * 0.8 && k <= m * 0.05) {
    if (w === 4) {
      const S = [[r, o], [i, o], [i, a], [r, a]];
      return ui(n, S) <= m * 0.06 ? { kind: "rectangle", points: zr(S, C) } : { kind: "rectangle", points: zr(f, C) };
    }
    return { kind: w === 3 ? "triangle" : "polygon", points: zr(f, C) };
  }
  if (l <= Math.min(h, c) * 0.18 + 2) {
    const S = Math.abs(h - c) <= Math.max(h, c) * 0.15, M = (h + c) / 2;
    return S ? { kind: "circle", points: di(p, b, M, M, 72) } : { kind: "ellipse", points: di(p, b, h, c, 72) };
  }
  return null;
}
const Au = 550, Wu = 6, _u = 28;
function Hu(t) {
  const e = pt(t);
  e.current = t;
  const n = pt([]), r = pt([]), o = pt(null), i = pt(null), a = pt(null), s = pt(null), g = ye(() => {
    const m = () => {
      s.current !== null && clearTimeout(s.current), s.current = null;
    }, u = () => {
      var k;
      s.current = null;
      const c = e.current, l = a.current, x = c.activeDrawRef.current;
      if (!c.holdToShape || !l || l.snapped || (x == null ? void 0 : x.id) !== l.shapeId || !x.points) return;
      v(), p();
      const f = Math.max(c.cameraRef.current.z, 0.1), w = Ou(x.points, _u / f);
      if (w) {
        if (l.snapped = !0, x.pressures && x.pressures.length > 0) {
          const C = x.pressures.reduce((S, M) => S + M, 0) / x.pressures.length;
          x.pressures = w.points.map(() => C);
        }
        x.points = w.points, d(), (k = c.onShapeRecognized) == null || k.call(c, w.kind);
      }
    }, y = (c, l) => {
      const x = a.current;
      !e.current.holdToShape || !x || x.snapped || x.anchor && Math.hypot(c - x.anchor.x, l - x.anchor.y) <= Wu || (x.anchor = { x: c, y: l }, m(), s.current = setTimeout(u, Au));
    }, d = () => {
      const c = e.current;
      Gn(
        c.liveStrokeCanvasRef.current,
        c.pendingDrawsRef.current,
        c.activeDrawRef.current,
        c.cameraRef.current,
        window.devicePixelRatio || 1
      );
    }, v = () => {
      o.current !== null && cancelAnimationFrame(o.current), o.current = null;
    }, p = () => {
      var w;
      const c = e.current, l = c.activeDrawRef.current, x = n.current.splice(0), f = r.current.splice(0);
      (l == null ? void 0 : l.id) === ((w = a.current) == null ? void 0 : w.shapeId) && (l != null && l.points) && ci(
        l.points,
        x,
        c.cameraRef.current.z,
        l.type === "draw" ? l.inkStyle : void 0,
        l.pressures,
        f
      );
    }, b = () => {
      i.current = null;
      const c = e.current, l = c.pendingDrawsRef.current.filter((x) => !c.queuedDrawIdsRef.current.has(x.id));
      if (l.length !== 0) {
        for (const x of l) c.queuedDrawIdsRef.current.add(x.id);
        c.commitDrawBatch(l);
      }
    };
    return {
      start(c, l) {
        v(), n.current = [], r.current = [], m(), a.current = { shapeId: c.id, pointerId: l.pointerId, raw: !1, anchor: null, snapped: !1 }, e.current.activeDrawRef.current = c, e.current.applyInteraction({ kind: "drawing", id: c.id, pointerId: l.pointerId }), Number.isFinite(l.clientX) && Number.isFinite(l.clientY) && y(l.clientX, l.clientY), d();
      },
      move(c) {
        const l = e.current, x = a.current, f = l.activeDrawRef.current;
        if (!(!x || x.pointerId !== c.pointerId || (f == null ? void 0 : f.id) !== x.shapeId || !f.points || l.interactionRef.current.kind !== "drawing")) {
          if (c.type === "pointerrawupdate") {
            if (Zr()) return;
            x.raw = !0;
          } else if (x.raw)
            return;
          if (!x.snapped) {
            if (c.shiftKey) {
              v(), n.current = [], r.current = [];
              const w = l.toPage(c.clientX, c.clientY);
              f.points = [f.points[0], [w.x, w.y]], f.pressures && (f.pressures = [f.pressures[0], f.pressures[f.pressures.length - 1]]), d();
              return;
            }
            for (const w of _r(c)) {
              const k = l.toPage(w.clientX, w.clientY);
              n.current.push([k.x, k.y]), r.current.push(w.pointerType === "pen" && w.pressure > 0 ? w.pressure : Number.NaN);
            }
            Number.isFinite(c.clientX) && Number.isFinite(c.clientY) && y(c.clientX, c.clientY), o.current === null && (o.current = requestAnimationFrame(() => {
              o.current = null, p(), d();
            }));
          }
        }
      },
      finish: (c, l = !1) => {
        const x = a.current;
        if (c && (x == null ? void 0 : x.pointerId) !== c.pointerId) return;
        const f = e.current;
        m(), v(), x != null && x.snapped && (n.current = []), x != null && x.snapped && (r.current = []), p();
        const w = f.activeDrawRef.current;
        if (x && (w == null ? void 0 : w.id) === x.shapeId && w.points) {
          if (!x.snapped && (c == null ? void 0 : c.type) === "pointerup" && Number.isFinite(c.clientX) && Number.isFinite(c.clientY)) {
            const k = f.toPage(c.clientX, c.clientY);
            ci(
              w.points,
              [[k.x, k.y]],
              f.cameraRef.current.z,
              w.type === "draw" ? w.inkStyle : void 0,
              w.pressures,
              [Number.NaN]
            );
          }
          f.pendingDrawsRef.current.push(Xu(w)), f.activeDrawRef.current = null, f.pointers.current.delete(x.pointerId), f.interactionRef.current.kind === "drawing" && f.applyInteraction({ kind: "none" }), d();
        }
        a.current = null, l ? (i.current !== null && cancelAnimationFrame(i.current), b()) : i.current === null && (i.current = requestAnimationFrame(b));
      },
      cancel() {
        var x;
        m(), v(), n.current = [], r.current = [];
        const c = e.current, l = a.current;
        l && ((x = c.activeDrawRef.current) == null ? void 0 : x.id) === l.shapeId && (c.activeDrawRef.current = null, c.pointers.current.delete(l.pointerId), c.interactionRef.current.kind === "drawing" && c.applyInteraction({ kind: "none" }), d()), a.current = null;
      }
    };
  }, []);
  return Wt(() => {
    const m = t.containerRef.current, u = (p) => {
      p.target === m && e.current.pointers.current.has(p.pointerId) && !(m != null && m.hasPointerCapture(p.pointerId)) && g.finish(p);
    }, y = () => {
      g.finish(void 0, !0);
      const p = e.current;
      p.interactionRef.current.kind === "pinch" && p.applyInteraction({ kind: "none" }), p.interactionRef.current.kind === "none" && p.pointers.current.clear();
    }, d = () => {
      document.visibilityState === "hidden" && y();
    }, v = (p) => {
      p.key === "Escape" && a.current && p.target instanceof Node && (m != null && m.contains(p.target)) && (p.preventDefault(), g.cancel());
    };
    return window.addEventListener("pointerrawupdate", g.move), window.addEventListener("blur", y), window.addEventListener("keydown", v), document.addEventListener("visibilitychange", d), m == null || m.addEventListener("lostpointercapture", u), () => {
      window.removeEventListener("pointerrawupdate", g.move), window.removeEventListener("blur", y), window.removeEventListener("keydown", v), document.removeEventListener("visibilitychange", d), m == null || m.removeEventListener("lostpointercapture", u), o.current !== null && cancelAnimationFrame(o.current), i.current !== null && cancelAnimationFrame(i.current), s.current !== null && clearTimeout(s.current), s.current = null, o.current = null, i.current = null, n.current = [], a.current = null;
    };
  }, [g, t.containerRef]), g;
}
function Bu({ containerRef: t, penModeRef: e, toolRef: n }) {
  Wt(() => {
    const r = t.current;
    if (!r) return;
    const o = r.ownerDocument, i = o.defaultView, a = /* @__PURE__ */ new Set(), s = (u) => {
      const y = Array.from(u.changedTouches), d = u.type !== "touchstart" && y.some((l) => a.has(l.identifier));
      if (u.type !== "touchstart")
        for (const l of y) a.delete(l.identifier);
      if (u.type === "touchcancel") return;
      const v = u.target instanceof Element ? u.target : null;
      if (v != null && v.closest("button, input, textarea, select, a, [data-canvas-inspector], [data-canvas-pen-palette]")) return;
      const p = n.current, b = p === "draw" || p === "highlighter" || p === "eraser", h = y.some((l) => l.touchType === "stylus"), c = u.type === "touchstart" && Zr() && p !== "note" && p !== "text" && !(v != null && v.closest('[contenteditable="true"]')) && y.some((l) => {
        const x = l.radiusX || 0;
        return l.clientX - x < 10 || l.clientX + x > ((i == null ? void 0 : i.innerWidth) ?? 1 / 0) - 10;
      });
      if (!(!d && !e.current && !b && !h && !c)) {
        if (u.type === "touchstart")
          for (const l of y)
            Number.isFinite(l.identifier) && a.add(l.identifier);
        u.cancelable && u.preventDefault();
      }
    }, g = (u) => {
      const y = u.target instanceof Node && r.contains(u.target), d = o.activeElement && r.contains(o.activeElement);
      (y || d) && u.cancelable && u.preventDefault();
    }, m = { passive: !1, capture: !0 };
    for (const u of ["touchstart", "touchend", "touchcancel"])
      r.addEventListener(u, s, m);
    for (const u of ["gesturestart", "gesturechange", "gestureend"])
      o.addEventListener(u, g, m);
    return () => {
      for (const u of ["touchstart", "touchend", "touchcancel"])
        r.removeEventListener(u, s, !0);
      for (const u of ["gesturestart", "gesturechange", "gestureend"])
        o.removeEventListener(u, g, !0);
    };
  }, [t, e, n]);
}
const Ku = {
  line: "직선",
  circle: "원",
  ellipse: "타원",
  triangle: "삼각형",
  rectangle: "사각형",
  polygon: "다각형"
};
function ju({
  containerRef: t,
  editorRef: e,
  pointers: n,
  interactionRef: r,
  editingIdRef: o,
  cameraRef: i,
  shapesRef: a,
  selectedRef: s,
  toolRef: g,
  penModeRef: m,
  activeColorRef: u,
  drawColorRef: y,
  drawCustomColorRef: d,
  drawStrokeWidth: v,
  drawInkStyle: p,
  eraserSettings: b,
  holdToShape: h = !1,
  objectSnapEnabled: c,
  camera: l,
  shapes: x,
  selected: f,
  isSpaceDown: w,
  textualTypes: k,
  setCamera: C,
  setShapes: S,
  setEditingId: M,
  setEraserPos: X,
  setGuides: N,
  setAnnouncement: I,
  applyInteraction: F,
  selectNow: W,
  beginHistory: _,
  endHistory: j,
  cancelHistory: z,
  commit: tt,
  onToolChange: ft,
  expandToGroups: mt,
  toPage: rt,
  createId: st,
  liveStrokeCanvasRef: xt,
  activeDrawRef: A,
  pendingDrawsRef: R,
  queuedDrawIdsRef: D,
  commitDrawBatch: V,
  setIsPenMode: Z
}) {
  Bu({ containerRef: t, penModeRef: m, toolRef: g });
  const ht = Hu({
    containerRef: t,
    pointers: n,
    interactionRef: r,
    cameraRef: i,
    toPage: rt,
    applyInteraction: F,
    liveStrokeCanvasRef: xt,
    activeDrawRef: A,
    pendingDrawsRef: R,
    queuedDrawIdsRef: D,
    commitDrawBatch: V,
    holdToShape: h,
    onShapeRecognized: (T) => I(`도형으로 바꿈: ${Ku[T]}`)
  }), L = Pu({
    drawing: ht,
    containerRef: t,
    editorRef: e,
    pointers: n,
    interactionRef: r,
    editingIdRef: o,
    cameraRef: i,
    shapesRef: a,
    selectedRef: s,
    toolRef: g,
    penModeRef: m,
    activeColorRef: u,
    drawColorRef: y,
    drawCustomColorRef: d,
    drawStrokeWidth: v,
    drawInkStyle: p,
    eraserSettings: b,
    camera: l,
    shapes: x,
    selected: f,
    isSpaceDown: w,
    textualTypes: k,
    setShapes: S,
    setEditingId: M,
    applyInteraction: F,
    selectNow: W,
    beginHistory: _,
    cancelHistory: z,
    commit: tt,
    onToolChange: ft,
    expandToGroups: mt,
    toPage: rt,
    createId: st,
    liveStrokeCanvasRef: xt,
    activeDrawRef: A,
    pendingDrawsRef: R,
    setIsPenMode: Z
  });
  return Tu({
    objectSnapEnabled: c,
    drawing: ht,
    containerRef: t,
    pointers: n,
    interactionRef: r,
    cameraRef: i,
    shapesRef: a,
    setCamera: C,
    setShapes: S,
    setEditingId: M,
    setEraserPos: X,
    setGuides: N,
    setAnnouncement: I,
    applyInteraction: F,
    selectNow: W,
    endHistory: j,
    commit: tt,
    onToolChange: ft,
    expandToGroups: mt,
    toPage: rt,
    createId: st
  }), L;
}
function Ru(t) {
  wu(t);
  const e = ye(() => ({
    get current() {
      return t.toolRef.current === "highlighter" ? "draw" : t.toolRef.current;
    },
    set current(n) {
      t.toolRef.current = n;
    }
  }), [t.toolRef]);
  return $u({ ...t, toolRef: e }), ju(t);
}
function Uu({
  isDarkMode: t,
  tool: e,
  isSpaceDown: n,
  interaction: r,
  zoom: o
}) {
  const i = n || r.kind === "pan" ? "grabbing" : e === "hand" ? "grab" : e === "draw" || e === "lasso" ? "crosshair" : e === "eraser" ? "cell" : e === "select" ? "default" : "crosshair", a = t ? at.gridDark : at.gridLight, s = 40 * o;
  return { cursor: i, gridColor: a, gridSize: s, strokeColorOf: (m) => m.strokeColor ? wn(m) : m.color ? Yt[m.color].border : t ? "var(--canvas-slate-200)" : at.ink };
}
const Be = { width: 180, height: 120 };
function Gu({ shapes: t, camera: e, isDarkMode: n, viewSize: r, onCenter: o }) {
  const i = pt(null), a = pt(!1), s = (c) => {
    const l = Xt(c);
    return { x: l.minX, y: l.minY, width: l.maxX - l.minX, height: l.maxY - l.minY };
  }, g = t.length > 0 ? t.map(s).reduce((c, l) => ({
    x: Math.min(c.x, l.x),
    y: Math.min(c.y, l.y),
    width: Math.max(c.x + c.width, l.x + l.width) - Math.min(c.x, l.x),
    height: Math.max(c.y + c.height, l.y + l.height) - Math.min(c.y, l.y)
  })) : { x: 0, y: 0, width: 0, height: 0 }, m = {
    x: e.x,
    y: e.y,
    width: r.width / e.z,
    height: r.height / e.z
  }, u = Js(g, m, Be), y = (c) => {
    const l = i.current;
    if (!l) return null;
    const x = l.getBoundingClientRect(), f = x.width > 0 ? Be.width / x.width : 1, w = x.height > 0 ? Be.height / x.height : 1;
    return u.toWorld({
      x: (c.clientX - x.left) * f,
      y: (c.clientY - x.top) * w
    });
  }, d = (c) => {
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
  }, p = (c) => {
    c.stopPropagation(), a.current = !1;
  }, b = u.toMinimap(m);
  return /* @__PURE__ */ $(
    "div",
    {
      ref: i,
      "data-canvas-minimap": "true",
      role: "presentation",
      className: `absolute z-30 border rounded-lg overflow-hidden shadow-md cursor-crosshair ${n ? "bg-slate-900/90 border-slate-700" : "bg-white/90 border-slate-300"}`,
      style: { right: 12, bottom: 12, width: Be.width, height: Be.height },
      onPointerDown: d,
      onPointerMove: v,
      onPointerUp: p,
      onClick: (c) => c.stopPropagation(),
      children: /* @__PURE__ */ K("svg", { width: Be.width, height: Be.height, className: "block", children: [
        t.map((c) => {
          const l = s(c), x = u.toMinimap(l), f = c.color ? Yt[c.color].bg : at.marqueeFill;
          return /* @__PURE__ */ $(
            "rect",
            {
              "data-canvas-minimap-shape": c.id,
              x: x.x,
              y: x.y,
              width: Math.max(1.5, x.width),
              height: Math.max(1.5, x.height),
              fill: f,
              stroke: n ? "#475569" : "#94a3b8",
              strokeWidth: 0.5,
              rx: 1
            },
            c.id
          );
        }),
        /* @__PURE__ */ $(
          "rect",
          {
            "data-canvas-minimap-view": "true",
            x: b.x,
            y: b.y,
            width: Math.max(2, b.width),
            height: Math.max(2, b.height),
            fill: "none",
            stroke: at.blue,
            strokeWidth: 1.2
          }
        )
      ] })
    }
  );
}
if (typeof document < "u" && !document.querySelector("style[data-invoicex-canvas]")) {
  const t = document.createElement("style");
  t.setAttribute("data-invoicex-canvas", ""), t.textContent = tc, document.head.appendChild(t);
}
const Ne = 0.1, me = 4, hi = ["note", "card", "text", "rect", "ellipse", "triangle", "diamond", "hexagon", "star", "frame", "arrow"];
function xa(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function fi(t, e, n) {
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
        return xa(r);
    }
  });
}
function Xr(t, e, n) {
  return t.map((r) => e.has(r.id) && r.type === "draw" && !r.locked ? { ...r, ...n } : r);
}
function Vu(t, e) {
  const n = Math.min(...t.map((s) => s.x)), r = Math.min(...t.map((s) => s.y)), o = Math.max(...t.map((s) => s.x + s.w)), i = Math.max(...t.map((s) => s.y + s.h)), a = Math.max(1, e.split(`
`).length);
  return { x: n, y: r, w: Math.max(120, o - n), h: Math.max(44, Math.min(i - r, a * 40)) };
}
function Fn(t = "s") {
  return `${t}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}
const ed = as(function({
  boardIdentity: e = "standalone",
  isDarkMode: n,
  tool: r,
  activeColor: o,
  defaultActiveColor: i,
  onActiveColorChange: a,
  drawStrokeWidth: s,
  onDrawStrokeWidthChange: g,
  onToolChange: m,
  onDirty: u,
  onZoomChange: y,
  onSelectionChange: d,
  shapes: v,
  onShapesChange: p,
  peerCursors: b,
  onLocalCursor: h,
  renderDiagram: c,
  onRecognizeHandwriting: l,
  onSaveSelectionImage: x,
  onPresentationChange: f,
  drawInkStyle: w,
  onDrawInkStyleChange: k,
  objectSnapEnabled: C,
  onObjectSnapEnabledChange: S,
  showGrid: M,
  onShowGridChange: X,
  showMinimap: N,
  onShowMinimapChange: I,
  currentUserName: F
}, W) {
  var po, xo, go, vo, yo;
  const {
    drawInkStyle: _,
    objectSnapEnabled: j,
    showGrid: z,
    minimapEnabled: tt,
    eraserSettings: ft,
    holdToShape: mt,
    selectInkStyle: rt,
    selectObjectSnap: st,
    selectMinimap: xt,
    selectEraserSettings: A,
    selectHoldToShape: R
  } = Bl({
    drawInkStyle: w,
    onDrawInkStyleChange: k,
    objectSnapEnabled: C,
    onObjectSnapEnabledChange: S,
    showGrid: M,
    onShowGridChange: X,
    showMinimap: N,
    onShowMinimapChange: I
  }), {
    containerRef: D,
    editorRef: V,
    setLocalShapes: Z,
    controlled: ht,
    shapes: L,
    setShapes: T,
    camera: G,
    setCamera: Y,
    cameraRef: H,
    selected: et,
    selectedRef: nt,
    editingId: Ct,
    setEditingId: yt,
    editingIdRef: Et,
    interaction: $t,
    interactionRef: lt,
    applyInteraction: Ft,
    isSpaceDown: Ot,
    setIsSpaceDown: kt,
    guides: Mt,
    setGuides: Zt,
    announcement: ie,
    setAnnouncement: q,
    showInspectorPalette: J,
    setShowInspectorPalette: St,
    eraserPos: It,
    setEraserPos: Lt,
    isPenMode: Kt,
    setIsPenMode: Ht,
    penModeRef: we,
    setActiveColor: zt,
    activeColorRef: Jt,
    drawColor: Vt,
    setDrawColor: ae,
    drawColorRef: $e,
    drawCustomColorRef: Ce,
    drawCustomColor: ue,
    setDrawCustomColor: ke,
    drawStrokeWidth: Qt,
    setDrawStrokeWidth: De,
    installedFontFamilies: Re,
    pointers: de,
    past: Fe,
    future: cn,
    selectNow: jt,
    commit: Tt,
    deleteSelection: P,
    beginHistory: ot,
    endHistory: bt,
    cancelHistory: te,
    toPage: ce,
    viewportCentre: Me,
    expandToGroups: Oe,
    toolRef: kn,
    shapesRef: O,
    liveStrokeCanvasRef: it,
    activeDrawRef: ut,
    pendingDrawsRef: vt,
    queuedDrawIdsRef: he,
    commitDrawBatch: Ie
  } = Gl({
    boardIdentity: e,
    tool: r,
    activeColor: o,
    defaultActiveColor: i,
    onActiveColorChange: a,
    controlledShapes: v,
    onShapesChange: p,
    onDirty: u,
    defaultDrawStrokeWidth: s
  }), Mn = Q.useRef(s);
  Q.useEffect(() => {
    s === void 0 || Mn.current === s || (Mn.current = s, De(s));
  }, [s, De]);
  const Sn = Q.useRef(g);
  Sn.current = g, Q.useEffect(() => {
    var E;
    (E = Sn.current) == null || E.call(Sn, Qt);
  }, [Qt]);
  const ga = Q.useRef(null), [nr, rr] = Q.useState(!1), [or, va] = Q.useState(""), [ir, ar] = Q.useState(-1), Qr = Q.useRef(null), ln = Q.useMemo(() => du(L, or), [L, or]);
  Q.useEffect(() => {
    var E;
    nr && ((E = Qr.current) == null || E.focus());
  }, [nr]);
  const ze = () => {
    var U;
    const E = (U = D.current) == null ? void 0 : U.getBoundingClientRect();
    return { width: (E == null ? void 0 : E.width) ?? 0, height: (E == null ? void 0 : E.height) ?? 0 };
  }, to = Q.useCallback((E, U) => {
    if (U.length === 0) return;
    const B = (E % U.length + U.length) % U.length;
    ar(B);
    const ct = U[B];
    jt(/* @__PURE__ */ new Set([ct]));
    const gt = O.current.find((hn) => hn.id === ct);
    if (!gt) return;
    const { width: Nt, height: Dt } = ze();
    if (Nt <= 0 || Dt <= 0) return;
    const wt = Xt(gt), At = Math.min(
      1,
      H.current.z,
      Math.max(Ne, Math.min(Nt / (wt.maxX - wt.minX + 160), Dt / (wt.maxY - wt.minY + 160)))
    );
    Y(Cr(
      { x: (wt.minX + wt.maxX) / 2, y: (wt.minY + wt.maxY) / 2 },
      Nt,
      Dt,
      At
    )), q(`${ct}로 이동`);
  }, [H, jt, q, Y, O]), ya = Q.useCallback((E) => {
    to(ir + E, ln);
  }, [ir, ln, to]), eo = Q.useCallback(() => {
    var E;
    rr(!1), (E = D.current) == null || E.focus();
  }, [D]), sr = Q.useCallback(() => {
    const E = pn(O.current), { width: U, height: B } = ze();
    !E || U <= 0 || B <= 0 || Y(en(E, U, B, Ne, me));
  }, [Y, O]), cr = Q.useCallback(() => {
    const E = nt.current, U = pn(O.current.filter((gt) => E.has(gt.id))), { width: B, height: ct } = ze();
    !U || B <= 0 || ct <= 0 || Y(en(U, B, ct, Ne, me));
  }, [nt, Y, O]), lr = Q.useCallback(() => {
    const { width: E, height: U } = ze(), B = H.current, ct = B.x + E / 2 / B.z, gt = B.y + U / 2 / B.z;
    Y({ x: ct - E / 2 / me, y: gt - U / 2 / me, z: me });
  }, [H, Y]), ba = Q.useCallback((E) => {
    const U = nt.current, B = O.current, { width: ct, height: gt } = ze();
    if (B.length === 0 || ct <= 0 || gt <= 0) return;
    const Nt = en(pn(B), ct, gt, Ne, me).z, Dt = pn(B.filter((hn) => U.has(hn.id))), wt = Dt ? en(Dt, ct, gt, Ne, me).z : null, At = Qs(H.current.z, Nt, wt, E);
    At && (At === "all" ? sr() : At === "selection" ? cr() : lr());
  }, [H, sr, cr, nt, O, lr]), wa = Q.useCallback((E) => {
    const U = O.current.find((Nt) => Nt.id === E), { width: B, height: ct } = ze();
    if (!U || B <= 0 || ct <= 0) return;
    const gt = Xt(U);
    uu(gt, H.current, B, ct) || Y(Cr(
      { x: (gt.minX + gt.maxX) / 2, y: (gt.minY + gt.maxY) / 2 },
      B,
      ct,
      H.current.z
    ));
  }, [H, Y, O]), ka = Q.useCallback((E) => {
    const { width: U, height: B } = ze();
    U <= 0 || B <= 0 || Y(Cr(E, U, B, H.current.z));
  }, [H, Y]), no = Q.useRef(void 0);
  no.current = {
    openFind: () => {
      ar(-1), rr(!0);
    },
    fitAll: sr,
    fitSelection: cr,
    zoomMax: lr,
    smartZoom: ba,
    revealShape: wa
  };
  const [Rt, ro] = Q.useState(!1), [$n, oo] = Q.useState(0), Se = Q.useRef(!1), Ue = Q.useRef(0), Ae = Q.useRef(null), ee = Q.useRef({
    frames: [],
    restoreCamera: { x: -400, y: -300, z: 1 }
  }), fe = Q.useRef(f);
  fe.current = f;
  const io = 72, Ge = Q.useCallback((E) => {
    var ct;
    const U = O.current.find((gt) => gt.id === E), B = (ct = D.current) == null ? void 0 : ct.getBoundingClientRect();
    !U || !B || B.width <= 0 || B.height <= io || Y(da(Xt(U), B.width, B.height - io, Ne, me, 24));
  }, [D, Y, O]), We = Q.useCallback((E) => {
    const U = ee.current.frames;
    if (U.length === 0) return;
    const B = Math.max(0, Math.min(U.length - 1, E));
    Ue.current = B, oo(B), Ge(U[B].id), q(`${B + 1} / ${U.length} ${U[B].name}`.trim());
  }, [Ge, q]), Ve = Q.useCallback((E) => {
    We(Ue.current + E);
  }, [We]), Ma = Q.useCallback((E) => {
    var ct, gt;
    const U = Wr(O.current);
    if (U.length === 0) {
      q("발표할 프레임이 없습니다");
      return;
    }
    let B = 0;
    if (E) {
      const Nt = U.findIndex((Dt) => Dt.id === E);
      Nt >= 0 && (B = Nt);
    }
    if (Se.current) {
      ee.current.frames = U, We(B);
      return;
    }
    ee.current.frames = U, ee.current.restoreCamera = { ...H.current }, jt(/* @__PURE__ */ new Set()), yt(null), rr(!1), Se.current = !0, ro(!0), (ct = fe.current) == null || ct.call(fe, !0), We(B), (gt = D.current) == null || gt.focus();
  }, [H, D, We, jt, q, yt, O]), un = Q.useCallback(() => {
    var E, U;
    Se.current && (Ae.current = null, Se.current = !1, ro(!1), Y(ee.current.restoreCamera), (E = fe.current) == null || E.call(fe, !1), q("발표를 끝냈습니다"), (U = D.current) == null || U.focus());
  }, [D, q, Y]);
  Q.useEffect(() => {
    var gt;
    if (!Se.current) return;
    const E = Wr(L);
    if (E.length === 0) {
      un();
      return;
    }
    const U = (gt = ee.current.frames[Ue.current]) == null ? void 0 : gt.id;
    ee.current.frames = E;
    const B = E.findIndex((Nt) => Nt.id === U), ct = B >= 0 ? B : Math.min(Ue.current, E.length - 1);
    Ue.current = ct, oo(ct), Ge(E[ct].id);
  }, [Ge, L, un]), Q.useEffect(() => () => {
    var E;
    Se.current && (Se.current = !1, (E = fe.current) == null || E.call(fe, !1));
  }, []);
  const Sa = Q.useCallback(() => Se.current, []), ao = Q.useRef(void 0);
  ao.current = {
    next: () => Ve(1),
    previous: () => Ve(-1),
    first: () => We(0),
    last: () => We(ee.current.frames.length - 1),
    end: un
  }, Q.useEffect(() => {
    if (!Rt) return;
    const E = () => {
      const ct = ee.current.frames[Ue.current];
      ct && Ge(ct.id);
    }, U = D.current, B = typeof ResizeObserver < "u" && U ? new ResizeObserver(E) : null;
    return B && U && B.observe(U), window.addEventListener("resize", E), document.addEventListener("fullscreenchange", E), () => {
      B == null || B.disconnect(), window.removeEventListener("resize", E), document.removeEventListener("fullscreenchange", E);
    };
  }, [D, Ge, Rt]);
  const Cn = Q.useRef(/* @__PURE__ */ new Set()), $a = Q.useCallback((E) => {
    if (E.pointerType === "touch") {
      if (Cn.current.add(E.pointerId), Cn.current.size > 1) {
        Ae.current = null;
        return;
      }
      Ae.current = { pointerId: E.pointerId, startX: E.clientX, startY: E.clientY };
      try {
        E.currentTarget.setPointerCapture(E.pointerId);
      } catch {
      }
    }
  }, []), Ca = Q.useCallback((E) => {
    Cn.current.delete(E.pointerId);
    const U = Ae.current;
    if (!U || U.pointerId !== E.pointerId) return;
    Ae.current = null;
    const B = E.clientX - U.startX, ct = E.clientY - U.startY;
    Math.abs(B) > 60 && Math.abs(B) > Math.abs(ct) && Ve(B < 0 ? 1 : -1);
  }, [Ve]), Ia = Q.useCallback((E) => {
    var U;
    Cn.current.delete(E.pointerId), ((U = Ae.current) == null ? void 0 : U.pointerId) === E.pointerId && (Ae.current = null);
  }, []);
  ve(() => {
    const E = it.current, U = D.current;
    if (!E || !U) return;
    const B = () => {
      const gt = Yu(E, U.clientWidth, U.clientHeight, window.devicePixelRatio || 1), Nt = new Set(L.map((Dt) => Dt.id));
      vt.current = vt.current.filter((Dt) => !Nt.has(Dt.id));
      for (const Dt of Nt) he.current.delete(Dt);
      Gn(E, vt.current, ut.current, H.current, gt);
    };
    if (B(), typeof ResizeObserver > "u")
      return window.addEventListener("resize", B), () => window.removeEventListener("resize", B);
    const ct = new ResizeObserver(B);
    return ct.observe(U), window.addEventListener("resize", B), () => {
      ct.disconnect(), window.removeEventListener("resize", B);
    };
  }, [ut, G, H, D, it, vt, he, L]);
  const ur = pu({
    containerRef: D,
    shapesRef: O,
    clipboardRef: ga,
    selectedRef: nt,
    commit: Tt,
    deleteSelection: P,
    selectNow: jt,
    setAnnouncement: q,
    createId: Fn,
    viewportCentre: Me
  }), {
    inspectorSelection: In,
    inspectorShape: dn,
    hoveredShapeId: za,
    onContainerPointerMove: Xa,
    onContainerPointerLeave: Ya
  } = Vl({
    containerRef: D,
    camera: G,
    interactionRef: lt,
    toolRef: kn,
    pointers: de,
    shapesRef: O,
    setCamera: Y,
    minZoom: Ne,
    maxZoom: me,
    shapes: L,
    selected: et,
    editingId: Ct,
    textualTypes: hi,
    onZoomChange: y,
    onSelectionChange: d,
    onLocalCursor: h,
    toPage: ce
  }), [so, dr] = Q.useState(!1);
  Q.useEffect(() => {
    dn || dr(!1);
  }, [dn]);
  const hr = Q.useCallback((E) => {
    const U = new Set(nt.current);
    U.size !== 0 && Tt((B) => fi(B, U, E));
  }, [Tt, nt]), Na = Q.useCallback((E) => {
    De(E), hr(E);
  }, [hr]), Pa = Q.useCallback((E) => {
    ae(E);
    const U = new Set(
      O.current.filter((B) => B.type === "draw" && nt.current.has(B.id)).map((B) => B.id)
    );
    U.size > 0 && Tt((B) => Xr(B, U, { color: E, strokeColor: void 0 }));
  }, [Tt, nt, ae, O]), Ea = Q.useCallback((E) => {
    ke(E);
    const U = new Set(
      O.current.filter((B) => B.type === "draw" && nt.current.has(B.id)).map((B) => B.id)
    );
    U.size > 0 && Tt((B) => Xr(B, U, { strokeColor: E }));
  }, [Tt, nt, ke, O]), [fr, co] = Q.useState(!1), La = Q.useCallback(async () => {
    if (!l || fr) return;
    const E = new Set(O.current.filter((B) => B.type === "draw" && !B.locked && nt.current.has(B.id)).map((B) => B.id));
    if (E.size === 0) return;
    const U = O.current.filter((B) => E.has(B.id));
    co(!0), q("손글씨 인식 중…");
    try {
      const B = await gn(() => _n(O.current, E, !1));
      if (!B) {
        q("손글씨 이미지를 만들지 못했습니다");
        return;
      }
      const ct = (await l(B)).trim();
      if (!ct) {
        q("인식된 글자가 없습니다");
        return;
      }
      const gt = { id: Fn(), type: "text", ...Vu(U, ct), text: ct };
      Tt((Nt) => [...Nt.filter((Dt) => !E.has(Dt.id)), gt]), jt(/* @__PURE__ */ new Set([gt.id])), q("글자로 변환됨");
    } catch {
      q("손글씨를 인식하지 못했습니다");
    } finally {
      co(!1);
    }
  }, [Tt, l, fr, jt, nt, q, O]), [mr, lo] = Q.useState(!1), Ta = Q.useCallback(async () => {
    if (!x || mr) return;
    const E = new Set(nt.current);
    if (E.size !== 0) {
      lo(!0), q("이미지 만드는 중…");
      try {
        const U = await gn(() => _n(O.current, E, !1));
        if (!U) {
          q("이미지를 만들지 못했습니다");
          return;
        }
        await x(U), q("이미지로 저장했습니다");
      } catch {
        q("이미지를 저장하지 못했습니다");
      } finally {
        lo(!1);
      }
    }
  }, [x, mr, nt, q, O]), Da = typeof navigator < "u" && typeof ((po = navigator.clipboard) == null ? void 0 : po.write) == "function" && typeof ClipboardItem < "u", Fa = Q.useCallback(() => {
    const E = new Set(nt.current);
    if (E.size === 0) return;
    const U = gn(() => _n(O.current, E, !1)).then((B) => {
      if (!B) throw new Error("No image");
      return B;
    });
    q("이미지 복사 중…"), navigator.clipboard.write([new ClipboardItem({ "image/png": U })]).then(() => q("이미지를 클립보드에 복사했습니다")).catch(() => q("이미지를 복사하지 못했습니다"));
  }, [nt, q, O]), zn = Q.useCallback((E, U) => {
    const B = nt.current;
    if (B.size !== 1) return !1;
    const ct = [...B][0], gt = O.current.find((wt) => wt.id === ct);
    if (!gt || gt.locked || !tr(gt.type)) return !1;
    const Nt = E(O.current, gt, Fn);
    return Tt((wt) => [...wt, ...Nt.additions]), jt(/* @__PURE__ */ new Set([Nt.nodeId])), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (wt) => {
      wt();
    })(() => yt(Nt.nodeId)), q(U), !0;
  }, [Tt, jt, nt, q, yt, O]), uo = Q.useCallback(() => zn(zl, "하위 가지 추가됨"), [zn]), ho = Q.useCallback(() => zn(Xl, "같은 단계 추가됨"), [zn]), {
    onPointerDown: Oa,
    onResizeHandleDown: Aa,
    onRotateHandleDown: Wa,
    onSelectionRotateHandleDown: _a,
    onConnectHandleDown: Ha,
    onBendHandleDown: Ba,
    onOrthogonalSegmentHandleDown: Ka,
    onArrowEndpointDown: ja
  } = Ru({
    ref: W,
    containerRef: D,
    viewActionsRef: no,
    editorRef: V,
    pointers: de,
    interactionRef: lt,
    cameraRef: H,
    shapesRef: O,
    toolRef: kn,
    penModeRef: we,
    activeColorRef: Jt,
    drawColorRef: $e,
    drawCustomColorRef: Ce,
    setDrawColor: ae,
    setActiveColor: zt,
    drawStrokeWidth: Qt,
    drawInkStyle: _,
    eraserSettings: ft,
    holdToShape: mt,
    objectSnapEnabled: j,
    setSelectedStrokeWidth: hr,
    camera: G,
    shapes: L,
    selected: et,
    isSpaceDown: Ot,
    setCamera: Y,
    setShapes: T,
    setEditingId: yt,
    setEraserPos: Lt,
    setGuides: Zt,
    setAnnouncement: q,
    applyInteraction: Ft,
    selectNow: jt,
    selectionActions: ur,
    past: Fe,
    future: cn,
    beginHistory: ot,
    endHistory: bt,
    cancelHistory: te,
    commit: Tt,
    deleteSelection: P,
    onDirty: u,
    onToolChange: m,
    controlled: ht,
    isDarkMode: n,
    minZoom: Ne,
    maxZoom: me,
    textualTypes: hi,
    selectedRef: nt,
    editingIdRef: Et,
    setIsSpaceDown: kt,
    viewportCentre: Me,
    setLocalShapes: Z,
    expandToGroups: Oe,
    toPage: ce,
    createId: Fn,
    addMindMapChild: uo,
    addMindMapSibling: ho,
    liveStrokeCanvasRef: it,
    activeDrawRef: ut,
    pendingDrawsRef: vt,
    queuedDrawIdsRef: he,
    commitDrawBatch: Ie,
    setIsPenMode: Ht,
    presentingRef: Se,
    presentationActionsRef: ao,
    startPresentation: Ma,
    stopPresentation: un,
    isPresenting: Sa
  }), { cursor: Ra, gridColor: Ua, gridSize: fo, strokeColorOf: Ga } = Uu({
    isDarkMode: n,
    tool: r === "highlighter" ? "draw" : r,
    isSpaceDown: Ot,
    interaction: $t,
    zoom: G.z
  }), pr = (E) => {
    const U = nt.current, B = Et.current, ct = new Set(U);
    if (B && ct.add(B), ct.size === 0) return;
    const gt = "strokeWidth" in E, Nt = Object.keys(E).every((wt) => wt === "color" || wt === "fillColor" || wt === "strokeColor" || wt === "strokeWidth");
    if (In.length > 0 && In.every((wt) => wt.type === "draw") && Nt) {
      const wt = "color" in E ? E.color : void 0, At = "strokeWidth" in E ? E.strokeWidth : void 0;
      Tt((hn) => Xr(hn, ct, {
        ...wt !== void 0 ? { color: wt } : {},
        ...At !== void 0 ? { strokeWidth: At } : {},
        // An explicit `strokeColor: undefined` clears the wheel colour.
        ..."strokeColor" in E ? { strokeColor: E.strokeColor } : {}
      }));
      return;
    }
    if (gt) {
      const wt = E.strokeWidth;
      if (wt !== void 0 && Object.keys(E).length === 1) {
        Tt((At) => fi(At, ct, wt));
        return;
      }
    }
    Tt((wt) => wt.map((At) => {
      if (!ct.has(At.id) || At.locked) return At;
      if (!gt) return { ...At, ...E };
      switch (At.type) {
        case "arrow":
        case "frame":
        case "rect":
        case "ellipse":
        case "triangle":
        case "diamond":
        case "hexagon":
        case "star":
          return { ...At, ...E };
        case "note":
        case "card":
        case "text":
        case "image":
          return At;
        case "draw":
          return { ...At, ...E };
        default:
          return xa(At);
      }
    }));
  }, {
    commitEditorHtml: Va,
    applyFormat: qa,
    applyList: Za,
    onEditorKeyDown: Ja,
    applyCustomFontFamily: Qa
  } = _l({
    editorRef: V,
    editingId: Ct,
    setShapes: T,
    setAnnouncement: q,
    onDirty: u,
    patchSelected: pr
  }), { renderEditor: ts, renderShapeBody: es } = Al({
    camera: G,
    editingId: Ct,
    isDarkMode: n,
    editorRef: V,
    commitEditorHtml: Va,
    onEditorKeyDown: Ja,
    setShapes: T,
    onDirty: u,
    renderDiagram: c
  }), ns = $t.kind === "marquee" ? $t : null, rs = $t.kind === "lasso" ? $t : null, os = Q.useCallback(() => {
    var E;
    de.current.clear(), ut.current = null, Ft({ kind: "none" }), Gn(
      it.current,
      vt.current,
      null,
      H.current,
      window.devicePixelRatio || 1
    ), Ht(!1), m("select"), (E = D.current) == null || E.focus();
  }, [
    ut,
    Ft,
    H,
    D,
    it,
    m,
    vt,
    de,
    Ht
  ]), { shapeById: mo, visiblePaintOrder: xr } = Wl({
    containerRef: D,
    shapesRef: O,
    shapes: L,
    camera: G,
    selected: et,
    editingId: Ct,
    boardIdentity: e
  });
  return /* @__PURE__ */ K(
    "div",
    {
      ref: D,
      onPointerDown: Rt ? $a : Oa,
      onPointerUp: Rt ? Ca : void 0,
      onPointerCancel: Rt ? Ia : void 0,
      "data-canvas-presenting": Rt ? "true" : void 0,
      onPointerMove: Rt ? void 0 : Xa,
      onPointerLeave: Rt ? void 0 : Ya,
      role: "application",
      "data-canvas-board-id": e,
      "data-canvas-active-tool": r,
      "data-canvas-pen-mode": Kt ? "true" : "false",
      "data-canvas-camera-x": G.x,
      "data-canvas-camera-y": G.y,
      "data-canvas-camera-z": G.z,
      "aria-label": "무한 캔버스. Tab으로 개체 이동, Enter로 편집, 방향키로 위치 조정.",
      tabIndex: 0,
      className: "invoicex-canvas absolute inset-0 overflow-hidden touch-none select-none focus:outline-none",
      style: {
        userSelect: "none",
        WebkitUserSelect: "none",
        WebkitTouchCallout: "none",
        cursor: Ra,
        background: n ? at.canvasDark : at.canvasLight,
        backgroundImage: z ? `radial-gradient(${Ua} 1px, transparent 1px)` : "none",
        backgroundSize: `${fo}px ${fo}px`,
        backgroundPosition: `${-G.x * G.z}px ${-G.y * G.z}px`
      },
      children: [
        /* @__PURE__ */ $("style", { children: '.invoicex-canvas .canvas-rich-text ul,.invoicex-canvas .canvas-rich-text ol{margin:0;padding-left:0;list-style:none}.invoicex-canvas .canvas-rich-text ul>li::before{content:"• "}.invoicex-canvas .canvas-rich-text ul[data-list-style="dash"]>li::before{content:"– "}.invoicex-canvas .canvas-rich-text ol{counter-reset:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li{counter-increment:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li::before{content:counter(canvas-list-item) ". "}' }),
        /* @__PURE__ */ $(
          "div",
          {
            "aria-live": "polite",
            role: "status",
            className: "absolute w-px h-px overflow-hidden whitespace-nowrap",
            style: { clip: "rect(0 0 0 0)", clipPath: "inset(50%)" },
            children: ie
          }
        ),
        /* @__PURE__ */ K("div", { className: "absolute inset-0", style: { isolation: "isolate", zIndex: 0 }, children: [
          /* @__PURE__ */ $(
            Wc,
            {
              visiblePaintOrder: xr,
              selected: et,
              shapeById: mo,
              allShapes: O.current,
              camera: G,
              interaction: $t,
              eraserPos: It,
              eraserRadius: Ur[ft.size],
              guides: j ? Mt : [],
              marquee: ns,
              lasso: rs,
              strokeColorOf: Ga
            }
          ),
          /* @__PURE__ */ $("canvas", { style: { zIndex: xr.length + 1 }, ref: it, "aria-hidden": "true", "data-canvas-live-strokes": "true", className: "absolute inset-0 w-full h-full pointer-events-none" }),
          /* @__PURE__ */ $(
            sl,
            {
              visiblePaintOrder: xr,
              selected: et,
              editingId: Ct,
              camera: G,
              shapeById: mo,
              allShapes: O.current,
              peerCursors: b,
              hoveredShapeId: za,
              dotsEnabled: r === "select" && $t.kind === "none",
              isDarkMode: n,
              renderEditor: ts,
              renderShapeBody: es,
              setEditingId: yt,
              onBendHandleDown: Ba,
              onOrthogonalSegmentHandleDown: Ka,
              onResizeHandleDown: Aa,
              onRotateHandleDown: Wa,
              onSelectionRotateHandleDown: _a,
              onConnectHandleDown: Ha,
              onArrowEndpointDown: ja
            }
          )
        ] }),
        !Rt && dn && (so || !!Ct) && r !== "draw" && r !== "highlighter" && r !== "eraser" && /* @__PURE__ */ $(
          xl,
          {
            shape: dn,
            selection: In,
            selectionActions: ur,
            shapes: L,
            camera: G,
            canvasSize: { width: ((xo = D.current) == null ? void 0 : xo.clientWidth) ?? 380, height: ((go = D.current) == null ? void 0 : go.clientHeight) ?? 190 },
            isDarkMode: n,
            editing: !!Ct,
            showPalette: J,
            installedFontFamilies: Re,
            setShowPalette: St,
            setActiveColor: zt,
            patchSelected: pr,
            applyFormat: qa,
            applyList: Za,
            applyCustomFontFamily: Qa,
            onClose: () => dr(!1)
          }
        ),
        !Rt && dn && !so && !Ct && $t.kind === "none" && r !== "draw" && r !== "highlighter" && r !== "eraser" && /* @__PURE__ */ $(
          Dl,
          {
            selection: In,
            selectionActions: ur,
            onConvertInk: l ? La : void 0,
            convertingInk: fr,
            onSaveImage: x ? Ta : void 0,
            savingImage: mr,
            onCopyImage: Da ? Fa : void 0,
            addMindMapChild: uo,
            addMindMapSibling: ho,
            currentUserName: F,
            camera: G,
            canvasSize: { width: ((vo = D.current) == null ? void 0 : vo.clientWidth) ?? 380, height: ((yo = D.current) == null ? void 0 : yo.clientHeight) ?? 190 },
            isDarkMode: n,
            setActiveColor: zt,
            patchSelected: pr,
            onOpenInspector: () => dr(!0)
          }
        ),
        !Rt && Kt && /* @__PURE__ */ $(Fl, { isDarkMode: n, onExit: os }),
        !Rt && /* @__PURE__ */ $(
          kl,
          {
            tool: r,
            activeColor: Vt,
            customColor: ue,
            onSelectCustomColor: Ea,
            drawStrokeWidth: Qt,
            drawInkStyle: _,
            objectSnapEnabled: j,
            onSelectInkStyle: rt,
            onSelectObjectSnap: st,
            isDarkMode: n,
            onSelectColor: Pa,
            onSelectStrokeWidth: Na,
            onSelectTool: m,
            eraserSettings: ft,
            onSelectEraserSettings: A,
            holdToShape: mt,
            onSelectHoldToShape: R
          }
        ),
        nr && !Rt && /* @__PURE__ */ K(
          "div",
          {
            "data-canvas-find": "true",
            className: `absolute z-40 top-3 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 rounded-xl border shadow-lg backdrop-blur-sm ${n ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-300 text-slate-800"}`,
            onPointerDown: (E) => E.stopPropagation(),
            onClick: (E) => E.stopPropagation(),
            children: [
              /* @__PURE__ */ $(
                "input",
                {
                  ref: Qr,
                  "data-canvas-find-input": "true",
                  type: "text",
                  value: or,
                  onChange: (E) => {
                    va(E.target.value), ar(-1);
                  },
                  onKeyDown: (E) => {
                    E.key === "Enter" ? (E.preventDefault(), ya(E.shiftKey ? -1 : 1)) : E.key === "Escape" && (E.preventDefault(), eo());
                  },
                  placeholder: "찾기",
                  "aria-label": "캔버스에서 찾기",
                  className: `w-56 bg-transparent outline-none text-sm ${n ? "placeholder-slate-500" : "placeholder-slate-400"}`
                }
              ),
              /* @__PURE__ */ $("span", { "data-canvas-find-count": "true", className: "text-xs opacity-60 tabular-nums min-w-8 text-center", children: ln.length === 0 ? "0/0" : `${Math.min(ir + 1, ln.length)}/${ln.length}` }),
              /* @__PURE__ */ $(
                "button",
                {
                  type: "button",
                  onClick: eo,
                  "aria-label": "찾기 닫기",
                  className: "w-6 h-6 rounded text-sm opacity-60 hover:opacity-100",
                  children: "×"
                }
              )
            ]
          }
        ),
        !Rt && /* @__PURE__ */ K("div", { className: "absolute z-30 right-3 bottom-3 flex flex-col items-end gap-1.5", children: [
          tt && L.length > 0 && /* @__PURE__ */ $(
            Gu,
            {
              shapes: L,
              camera: G,
              isDarkMode: n,
              onCenter: ka,
              viewSize: ze()
            }
          ),
          /* @__PURE__ */ $(
            "button",
            {
              type: "button",
              "data-canvas-minimap-toggle": "true",
              onClick: () => xt(!tt),
              "aria-pressed": tt,
              title: "미니맵 켜기/끄기",
              className: `h-6 px-2 rounded-md text-[10px] font-semibold border shadow-sm ${n ? "bg-slate-900/90 border-slate-700 text-slate-300 hover:bg-slate-800" : "bg-white/90 border-slate-300 text-slate-600 hover:bg-slate-50"} ${tt ? "" : "opacity-60"}`,
              children: "미니맵"
            }
          )
        ] }),
        Rt && ee.current.frames.length > 0 && /* @__PURE__ */ K(
          "div",
          {
            role: "toolbar",
            "aria-label": "발표 조작",
            "data-canvas-presentation-controls": "true",
            className: `absolute z-50 bottom-4 flex items-center gap-1 px-2 py-1.5 rounded-xl border shadow-xl backdrop-blur-md ${n ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-300 text-slate-800"}`,
            style: { left: "50%", transform: "translateX(-50%)", maxWidth: "calc(100% - 24px)" },
            onPointerDown: (E) => E.stopPropagation(),
            onClick: (E) => E.stopPropagation(),
            children: [
              [
                { label: "이전 프레임", title: "이전 (← · PageUp · Shift+Space)", Icon: Bs, off: $n === 0, run: () => Ve(-1) },
                { label: "다음 프레임", title: "다음 (→ · Space · PageDown)", Icon: Ks, off: $n === ee.current.frames.length - 1, run: () => Ve(1) }
              ].map(({ label: E, title: U, Icon: B, off: ct, run: gt }, Nt) => {
                var Dt;
                return /* @__PURE__ */ K(Q.Fragment, { children: [
                  Nt === 1 && /* @__PURE__ */ K("span", { className: "px-1 text-sm font-semibold tabular-nums whitespace-nowrap", style: { overflow: "hidden", textOverflow: "ellipsis", maxWidth: "40vw" }, children: [
                    $n + 1,
                    " / ",
                    ee.current.frames.length,
                    /* @__PURE__ */ K("span", { className: "opacity-70", children: [
                      " ",
                      ((Dt = ee.current.frames[$n]) == null ? void 0 : Dt.name) ?? ""
                    ] })
                  ] }),
                  /* @__PURE__ */ $(
                    "button",
                    {
                      type: "button",
                      "aria-label": E,
                      title: U,
                      "aria-disabled": ct,
                      className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${n ? "hover:bg-slate-800" : "hover:bg-slate-100"}`,
                      style: ct ? { opacity: 0.35 } : void 0,
                      onClick: () => {
                        ct || gt();
                      },
                      children: /* @__PURE__ */ $(B, { className: "w-4 h-4" })
                    }
                  )
                ] }, E);
              }),
              /* @__PURE__ */ $(
                "button",
                {
                  type: "button",
                  "aria-label": "발표 끝내기",
                  title: "끝내기 (Esc)",
                  className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${n ? "hover:bg-slate-800" : "hover:bg-slate-100"}`,
                  onClick: un,
                  children: /* @__PURE__ */ $(Ci, { className: "w-4 h-4" })
                }
              )
            ]
          }
        )
      ]
    }
  );
});
export {
  Yt as CANVAS_COLORS,
  qn as CANVAS_COLOR_KEYS,
  xe as CANVAS_FONTS,
  ed as InfiniteCanvas,
  Zs as SHAPE_TOOLS,
  Xr as applySelectedDrawStyle,
  fi as applySelectedStrokeWidth,
  td as diagramTemplate,
  ll as getInspectorGroups,
  Vu as inkTextBox,
  Gr as isDiagramShape
};
