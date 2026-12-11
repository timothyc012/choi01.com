import { jsxs as B, Fragment as _t, jsx as $ } from "react/jsx-runtime";
import Q, { useRef as mt, useState as dt, useLayoutEffect as ye, useEffect as At, useMemo as be, useCallback as Pt, useImperativeHandle as os, forwardRef as is } from "react";
import { Minus as mi, Plus as pi, ChevronDown as as, AlignLeft as xi, AlignCenter as gi, AlignRight as vi, List as ss, ListOrdered as cs, Bold as ls, Italic as us, Underline as ds, Group as yi, Ungroup as hs, Clipboard as fs, Copy as Xr, Lock as bi, Trash2 as wi, ChevronsUp as ms, ArrowUp as ki, ArrowDown as Mi, ChevronsDown as ps, ClipboardPaste as xs, RotateCcw as gs, RotateCw as Si, Undo2 as vs, GripVertical as ys, PenTool as bs, Highlighter as ws, Eraser as ks, Lasso as Ms, Settings2 as Ss, AlignCenterVertical as $i, AlignStartVertical as $s, AlignEndVertical as Cs, AlignStartHorizontal as Is, AlignCenterHorizontal as zs, AlignEndHorizontal as Xs, AlignHorizontalSpaceAround as Ys, AlignVerticalSpaceAround as Ns, X as Ci, Link as Ps, Tag as Es, ThumbsUp as Ls, MessageSquare as Ts, LockOpen as yo, MoreHorizontal as bo, Workflow as Ds, Rows as Fs, ScanText as Os, ImageDown as Ws, ClipboardCopy as As, MousePointer2 as _s, ChevronLeft as Hs, ChevronRight as Ks } from "lucide-react";
import { k as Ii, l as Vn, r as Hr, a as Yt, v as Bs, d as ge, s as js, b as qn, f as ne, t as wo, j as Rs, n as Us, e as Te, p as Gs, C as Vs, S as qs, m as Zs, q as Js } from "./navigation-CH8x9xx7.js";
const Qs = '.invoicex-canvas{position:relative;width:100%;height:100%;min-height:240px;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;outline:none;--canvas-slate-50: #f8fafc;--canvas-slate-100: #f1f5f9;--canvas-slate-200: #e2e8f0;--canvas-slate-300: #cbd5e1;--canvas-slate-400: #94a3b8;--canvas-slate-500: #64748b;--canvas-slate-600: #475569;--canvas-slate-700: #334155;--canvas-slate-800: #1e293b;--canvas-slate-900: #0f172a;--canvas-slate-950: #020617;--canvas-blue-50: #eff6ff;--canvas-blue-500: #3b82f6;--canvas-blue-600: #2563eb;--canvas-white: #fff;--canvas-slate-900-95: rgba(15,23,42,.95);--canvas-slate-900-90: rgba(15,23,42,.9);--canvas-slate-950-60: rgba(2,6,23,.6);--canvas-slate-950-70: rgba(2,6,23,.7);--canvas-white-95: rgba(255,255,255,.95);--canvas-white-90: rgba(255,255,255,.9);--canvas-white-10: rgba(255,255,255,.1);--canvas-blue-600-60: rgba(37,99,235,.6);--canvas-rose-500: #f43f5e;--canvas-rose-500-10: rgba(244,63,94,.1);--canvas-grid-dark: rgba(148,163,184,.16);--canvas-grid-light: rgba(100,116,139,.18);--canvas-shadow-sm: 0 1px 2px rgba(15,23,42,.12);--canvas-shadow-md: 0 4px 6px -1px rgba(15,23,42,.15);--canvas-shadow-lg: 0 10px 15px -3px rgba(15,23,42,.2);--canvas-shadow-xl: 0 20px 25px -5px rgba(15,23,42,.2), 0 8px 10px -6px rgba(15,23,42,.1)}.invoicex-canvas,.invoicex-canvas *,.invoicex-canvas *:before,.invoicex-canvas *:after{box-sizing:border-box}.invoicex-canvas *{-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}.invoicex-canvas input,.invoicex-canvas textarea,.invoicex-canvas [contenteditable=true],.invoicex-canvas [contenteditable=true] *{-webkit-user-select:text;user-select:text}.invoicex-canvas a{-webkit-touch-callout:initial}.invoicex-canvas .absolute{position:absolute}.invoicex-canvas .relative{position:relative}.invoicex-canvas .inset-0{top:0;right:0;bottom:0;left:0}.invoicex-canvas .top-0{top:0}.invoicex-canvas .top-4{top:1rem}.invoicex-canvas .left-0{left:0}.invoicex-canvas .left-1\\/2{left:50%}.invoicex-canvas .right-0{right:0}.invoicex-canvas .right-4{right:1rem}.invoicex-canvas .bottom-0{bottom:0}.invoicex-canvas .bottom-4{bottom:1rem}.invoicex-canvas .right-safe-4{right:max(1rem,env(safe-area-inset-right))}.invoicex-canvas .bottom-safe-4{bottom:max(1rem,env(safe-area-inset-bottom))}.invoicex-canvas .w-full{width:100%}.invoicex-canvas .h-full{height:100%}.invoicex-canvas .w-px{width:1px}.invoicex-canvas .h-px{height:1px}.invoicex-canvas .w-5{width:1.25rem}.invoicex-canvas .h-5{height:1.25rem}.invoicex-canvas .w-6{width:1.5rem}.invoicex-canvas .w-3{width:.75rem}.invoicex-canvas .h-3{height:.75rem}.invoicex-canvas .min-w-8{min-width:2rem}.invoicex-canvas .min-w-9{min-width:2.25rem}.invoicex-canvas .w-56{width:14rem}.invoicex-canvas .w-64{width:16rem}.invoicex-canvas .min-w-6{min-width:1.5rem}.invoicex-canvas .max-h-48{max-height:12rem}.invoicex-canvas .w-7{width:1.75rem}.invoicex-canvas .min-h-11{min-height:2.75rem}.invoicex-canvas .w-24{width:6rem}.invoicex-canvas .flex{display:flex}.invoicex-canvas .inline-flex{display:inline-flex}.invoicex-canvas .flex-1{flex:1 1 0%}.invoicex-canvas .flex-col{flex-direction:column}.invoicex-canvas .flex-wrap{flex-wrap:wrap}.invoicex-canvas .items-center{align-items:center}.invoicex-canvas .items-end{align-items:flex-end}.invoicex-canvas .justify-center{justify-content:center}.invoicex-canvas .justify-between{justify-content:space-between}.invoicex-canvas .gap-0\\.5{gap:.125rem}.invoicex-canvas .gap-1{gap:.25rem}.invoicex-canvas .gap-1\\.5{gap:.375rem}.invoicex-canvas .gap-2{gap:.5rem}.invoicex-canvas .block{display:block}.invoicex-canvas .hidden{display:none}.invoicex-canvas .p-1{padding:.25rem}.invoicex-canvas .p-0\\.5{padding:.125rem}.invoicex-canvas .p-2{padding:.5rem}.invoicex-canvas .p-2\\.5{padding:.625rem}.invoicex-canvas .p-3{padding:.75rem}.invoicex-canvas .p-4{padding:1rem}.invoicex-canvas .px-1{padding-left:.25rem;padding-right:.25rem}.invoicex-canvas .px-1\\.5{padding-left:.375rem;padding-right:.375rem}.invoicex-canvas .px-2{padding-left:.5rem;padding-right:.5rem}.invoicex-canvas .px-2\\.5{padding-left:.625rem;padding-right:.625rem}.invoicex-canvas .px-3{padding-left:.75rem;padding-right:.75rem}.invoicex-canvas .px-3\\.5{padding-left:.875rem;padding-right:.875rem}.invoicex-canvas .py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.invoicex-canvas .py-1{padding-top:.25rem;padding-bottom:.25rem}.invoicex-canvas .py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.invoicex-canvas .py-2{padding-top:.5rem;padding-bottom:.5rem}.invoicex-canvas .pt-1\\.5{padding-top:.375rem}.invoicex-canvas .pt-2{padding-top:.5rem}.invoicex-canvas .pl-2{padding-left:.5rem}.invoicex-canvas .pr-2{padding-right:.5rem}.invoicex-canvas .pr-7{padding-right:1.75rem}.invoicex-canvas .mt-0\\.5{margin-top:.125rem}.invoicex-canvas .mt-1{margin-top:.25rem}.invoicex-canvas .mt-2{margin-top:.5rem}.invoicex-canvas .mb-2{margin-bottom:.5rem}.invoicex-canvas .mr-1{margin-right:.25rem}.invoicex-canvas .right-1\\.5{right:.375rem}.invoicex-canvas .top-10{top:2.5rem}.invoicex-canvas .overflow-hidden{overflow:hidden}.invoicex-canvas .overflow-y-auto{overflow-y:auto}.invoicex-canvas .overflow-visible{overflow:visible}.invoicex-canvas .overflow-x-auto{overflow-x:auto}.invoicex-canvas .whitespace-nowrap{white-space:nowrap}.invoicex-canvas .whitespace-pre-wrap{white-space:pre-wrap}.invoicex-canvas .break-words{overflow-wrap:break-word}.invoicex-canvas .touch-none{touch-action:none}.invoicex-canvas .select-none{user-select:none;-webkit-user-select:none}.invoicex-canvas .pointer-events-none{pointer-events:none}.invoicex-canvas .cursor-pointer{cursor:pointer}.invoicex-canvas .origin-top-left{transform-origin:top left}.invoicex-canvas .-translate-x-1\\/2{transform:translate(-50%)}.invoicex-canvas .object-contain{object-fit:contain}.invoicex-canvas .outline-none{outline:none}.invoicex-canvas .opacity-0{opacity:0}.invoicex-canvas .opacity-40{opacity:.4}.invoicex-canvas .opacity-70{opacity:.7}.invoicex-canvas .opacity-60{opacity:.6}.invoicex-canvas .font-medium{font-weight:500}.invoicex-canvas .font-semibold{font-weight:600}.invoicex-canvas .font-bold{font-weight:700}.invoicex-canvas .uppercase{text-transform:uppercase}.invoicex-canvas .tracking-widest{letter-spacing:.1em}.invoicex-canvas .tracking-wide{letter-spacing:.025em}.invoicex-canvas .text-center{text-align:center}.invoicex-canvas .tabular-nums{font-variant-numeric:tabular-nums}.invoicex-canvas .underline{text-decoration:underline}.invoicex-canvas .italic{font-style:italic}.invoicex-canvas .text-white{color:var(--canvas-white)}.invoicex-canvas .text-slate-100{color:var(--canvas-slate-100)}.invoicex-canvas .text-slate-200{color:var(--canvas-slate-200)}.invoicex-canvas .text-slate-300{color:var(--canvas-slate-300)}.invoicex-canvas .text-slate-400{color:var(--canvas-slate-400)}.invoicex-canvas .text-slate-500{color:var(--canvas-slate-500)}.invoicex-canvas .text-slate-700{color:var(--canvas-slate-700)}.invoicex-canvas .text-slate-800{color:var(--canvas-slate-800)}.invoicex-canvas .text-slate-900{color:var(--canvas-slate-900)}.invoicex-canvas .text-xs{font-size:.75rem;line-height:1rem}.invoicex-canvas .text-sm{font-size:.875rem;line-height:1.25rem}.invoicex-canvas .text-base{font-size:1rem;line-height:1.5rem}.invoicex-canvas .text-\\[10px\\]{font-size:10px;line-height:1.1}.invoicex-canvas .text-\\[11px\\]{font-size:11px;line-height:1.25rem}.invoicex-canvas .bg-white{background-color:var(--canvas-white)}.invoicex-canvas .bg-transparent{background-color:transparent}.invoicex-canvas .bg-blue-600{background-color:var(--canvas-blue-600)}.invoicex-canvas .bg-blue-500{background-color:var(--canvas-blue-500)}.invoicex-canvas .bg-blue-50{background-color:var(--canvas-blue-50)}.invoicex-canvas .bg-slate-50{background-color:var(--canvas-slate-50)}.invoicex-canvas .bg-slate-900\\/95{background-color:var(--canvas-slate-900-95)}.invoicex-canvas .bg-slate-900\\/90{background-color:var(--canvas-slate-900-90)}.invoicex-canvas .bg-slate-950\\/60{background-color:var(--canvas-slate-950-60)}.invoicex-canvas .bg-slate-950\\/70{background-color:var(--canvas-slate-950-70)}.invoicex-canvas .bg-white\\/95{background-color:var(--canvas-white-95)}.invoicex-canvas .bg-white\\/90{background-color:var(--canvas-white-90)}.invoicex-canvas .bg-slate-200{background-color:var(--canvas-slate-200)}.invoicex-canvas .bg-slate-700{background-color:var(--canvas-slate-700)}.invoicex-canvas .bg-slate-800{background-color:var(--canvas-slate-800)}.invoicex-canvas .bg-slate-900{background-color:var(--canvas-slate-900)}.invoicex-canvas .bg-slate-950{background-color:var(--canvas-slate-950)}.invoicex-canvas .border{border-width:1px;border-style:solid}.invoicex-canvas .border-2{border-width:2px;border-style:solid}.invoicex-canvas .border-t{border-top-width:1px;border-top-style:solid}.invoicex-canvas .border-l{border-left-width:1px;border-left-style:solid}.invoicex-canvas .border-r{border-right-width:1px;border-right-style:solid}.invoicex-canvas .border-white\\/10{border-color:var(--canvas-white-10)}.invoicex-canvas .border-slate-200{border-color:var(--canvas-slate-200)}.invoicex-canvas .border-white{border-color:#fff}.invoicex-canvas .border-slate-100{border-color:var(--canvas-slate-100)}.invoicex-canvas .border-slate-300{border-color:var(--canvas-slate-300)}.invoicex-canvas .border-slate-600{border-color:var(--canvas-slate-600)}.invoicex-canvas .border-slate-700{border-color:var(--canvas-slate-700)}.invoicex-canvas .border-blue-600{border-color:var(--canvas-blue-600)}.invoicex-canvas .border-blue-600\\/60{border-color:var(--canvas-blue-600-60)}.invoicex-canvas .rounded{border-radius:.25rem}.invoicex-canvas .rounded-sm{border-radius:.125rem}.invoicex-canvas .rounded-md{border-radius:.375rem}.invoicex-canvas .rounded-lg{border-radius:.5rem}.invoicex-canvas .rounded-xl{border-radius:.75rem}.invoicex-canvas .rounded-2xl{border-radius:1rem}.invoicex-canvas .rounded-full{border-radius:9999px}.invoicex-canvas .shadow-sm{box-shadow:var(--canvas-shadow-sm)}.invoicex-canvas .shadow-md{box-shadow:var(--canvas-shadow-md)}.invoicex-canvas .shadow-lg{box-shadow:var(--canvas-shadow-lg)}.invoicex-canvas .shadow-xl{box-shadow:var(--canvas-shadow-xl)}.invoicex-canvas .z-20{z-index:20}.invoicex-canvas .z-30{z-index:30}.invoicex-canvas .z-40{z-index:40}.invoicex-canvas .z-50{z-index:50}.invoicex-canvas .top-3{top:.75rem}.invoicex-canvas .right-3{right:.75rem}.invoicex-canvas .bottom-3{bottom:.75rem}.invoicex-canvas .cursor-crosshair{cursor:crosshair}.invoicex-canvas .h-7{height:1.75rem}.invoicex-canvas .h-6{height:1.5rem}.invoicex-canvas .text-decoration-underline{text-decoration:underline}.invoicex-canvas .hover\\:bg-blue-500:hover{background-color:var(--canvas-blue-500)}.invoicex-canvas .hover\\:bg-blue-50:hover{background-color:var(--canvas-blue-50)}.invoicex-canvas .hover\\:opacity-100:hover{opacity:1}.invoicex-canvas .hover\\:bg-slate-800:hover:not(:disabled){background-color:var(--canvas-slate-800)}.invoicex-canvas .hover\\:bg-slate-100:hover:not(:disabled){background-color:var(--canvas-slate-100)}.invoicex-canvas .hover\\:bg-slate-50:hover{background-color:var(--canvas-slate-50)}.invoicex-canvas .text-rose-500{color:var(--canvas-rose-500)}.invoicex-canvas .hover\\:bg-rose-500\\/10:hover:not(:disabled){background-color:var(--canvas-rose-500-10)}.invoicex-canvas .disabled\\:opacity-30:disabled{opacity:.3}.invoicex-canvas .disabled\\:cursor-default:disabled{cursor:default}.invoicex-canvas .focus\\:outline-none:focus{outline:none}.invoicex-canvas .focus-visible\\:outline:focus-visible{outline-style:solid}.invoicex-canvas .focus-visible\\:outline-2:focus-visible{outline-width:2px}.invoicex-canvas .focus-visible\\:outline-offset-2:focus-visible{outline-offset:2px}.invoicex-canvas .focus-visible\\:outline-offset-1:focus-visible{outline-offset:1px}.invoicex-canvas .focus-visible\\:outline-blue-500:focus-visible{outline-color:var(--canvas-blue-500)}.invoicex-canvas .focus-visible\\:outline-blue-600:focus-visible{outline-color:var(--canvas-blue-600)}.invoicex-canvas .-inset-0\\.5{top:-.125rem;right:-.125rem;bottom:-.125rem;left:-.125rem}.invoicex-canvas .w-3\\.5{width:.875rem}.invoicex-canvas .h-3\\.5{height:.875rem}.invoicex-canvas .w-4{width:1rem}.invoicex-canvas .h-4{height:1rem}.invoicex-canvas .w-8{width:2rem}.invoicex-canvas .w-10{width:2.5rem}.invoicex-canvas .min-w-10{min-width:2.5rem}.invoicex-canvas .shrink-0{flex-shrink:0}.invoicex-canvas .h-8{height:2rem}.invoicex-canvas .h-10{height:2.5rem}.invoicex-canvas .w-44{width:11rem}.invoicex-canvas .min-w-20{min-width:5rem}.invoicex-canvas .max-w-\\[calc\\(100vw-2rem\\)\\]{max-width:calc(100vw - 2rem)}.invoicex-canvas .leading-none{line-height:1}.invoicex-canvas .appearance-none{-webkit-appearance:none;-moz-appearance:none;appearance:none}.invoicex-canvas .pointer-events-auto{pointer-events:auto}.invoicex-canvas .backdrop-blur-sm{-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.invoicex-canvas .backdrop-blur-md{-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}.invoicex-canvas .transition-all{transition-property:all;transition-duration:.15s}.invoicex-canvas .transition-transform{transition-property:transform;transition-duration:.15s}.invoicex-canvas .transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-duration:.15s}.invoicex-canvas .canvas-color-targets{display:flex;gap:3px;padding:3px;border-radius:8px;background:var(--canvas-slate-100)}.invoicex-canvas .canvas-color-targets button{min-width:48px;height:26px;padding:0 7px;border:0;border-radius:6px;background:transparent;color:var(--canvas-slate-600);font:600 11px/1 inherit;cursor:pointer}.invoicex-canvas .canvas-color-targets button:hover{background:var(--canvas-white);color:var(--canvas-slate-900)}.invoicex-canvas .canvas-color-targets button.is-active{background:var(--canvas-blue-600);color:var(--canvas-white)}.invoicex-canvas .canvas-color-presets{display:flex;flex-wrap:wrap;gap:6px;max-width:286px;padding:2px 1px}.invoicex-canvas .canvas-color-preset{width:20px;height:20px;border:1px solid;border-radius:999px;cursor:pointer}.invoicex-canvas .canvas-color-wheel-trigger{display:inline-flex;width:21px;height:21px;padding:3px;border-radius:999px;background:conic-gradient(from -30deg,#ff3b30,#fc0,#34c759,#00c7be,#007aff,#af52de,#ff2d55,#ff3b30);box-shadow:0 0 0 1px #0f172a24}.invoicex-canvas .canvas-color-wheel-trigger-dot{display:block;width:100%;height:100%;border:1.5px solid var(--canvas-white);border-radius:999px;box-shadow:inset 0 0 0 1px #0f172a29}.invoicex-canvas .canvas-color-preset:focus-visible,.invoicex-canvas .canvas-color-targets button:focus-visible,.invoicex-canvas .canvas-color-hex-input:focus-visible,.invoicex-canvas .canvas-color-wheel-hue:focus-visible,.invoicex-canvas .canvas-color-wheel-sv:focus-visible{outline:2px solid var(--canvas-blue-600);outline-offset:2px}.invoicex-canvas .canvas-color-wheel{display:grid;grid-template-columns:132px 132px;gap:8px;align-items:center}.invoicex-canvas .canvas-color-wheel-hue,.invoicex-canvas .canvas-color-wheel-sv{position:relative;width:132px;height:132px;border-radius:999px;touch-action:none;cursor:crosshair}.invoicex-canvas .canvas-color-wheel-hue{background:conic-gradient(red,#ff0,#0f0,#0ff,#00f,#f0f,red)}.invoicex-canvas .canvas-color-wheel-core{position:absolute;top:23px;right:23px;bottom:23px;left:23px;border:2px solid var(--canvas-white);border-radius:999px;box-shadow:inset 0 0 0 1px #0f172a38,0 1px 3px #0f172a2e}.invoicex-canvas .canvas-color-wheel-hue-marker,.invoicex-canvas .canvas-color-wheel-sv-marker{position:absolute;width:14px;height:14px;border:2px solid var(--canvas-white);border-radius:999px;box-shadow:0 0 0 1px #0f172ab8,0 1px 3px #0f172a47;transform:translate(-50%,-50%);pointer-events:none}.invoicex-canvas .canvas-color-wheel-sv{border-radius:8px;background-image:linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,transparent)}.invoicex-canvas .canvas-color-wheel-sv-marker{left:0;top:0}.invoicex-canvas .canvas-color-wheel-value{grid-column:1 / -1;display:flex;align-items:center;gap:7px;min-height:26px;color:var(--canvas-slate-500);font:700 11px/1 ui-monospace,monospace}.invoicex-canvas .canvas-color-wheel-preview{width:22px;height:22px;border:1px solid var(--canvas-slate-300);border-radius:6px}.invoicex-canvas .canvas-color-hex{grid-column:1 / -1;display:flex;align-items:center;gap:5px;height:30px;padding:0 8px;border:1px solid var(--canvas-slate-200);border-radius:7px;background:var(--canvas-white);color:var(--canvas-slate-500);font:700 11px/1 ui-monospace,monospace}.invoicex-canvas .canvas-color-hex-input{min-width:0;flex:1;height:26px;border:0;outline:0;background:transparent;color:var(--canvas-slate-800);font:inherit;letter-spacing:.08em}.invoicex-canvas .canvas-color-hex-input:focus-visible{outline-offset:-1px}.invoicex-canvas .bg-slate-100{background-color:var(--canvas-slate-100)}.invoicex-canvas .canvas-selection-action-buttons{min-width:0}.invoicex-canvas .canvas-selection-action-buttons>button{flex:0 0 auto}.invoicex-canvas .canvas-rich-text ul,.invoicex-canvas .canvas-rich-text ol{margin:0;padding-left:0;list-style:none}.invoicex-canvas [data-canvas-text-view] ul,.invoicex-canvas [data-canvas-text-view] ol,.invoicex-canvas [data-canvas-text-view] li{pointer-events:none}.invoicex-canvas [data-canvas-text-view] li a{pointer-events:auto}.invoicex-canvas .canvas-rich-text ul>li:before{content:"• "}.invoicex-canvas .canvas-rich-text ul[data-list-style=dash]>li:before{content:"– "}.invoicex-canvas .canvas-rich-text ol{counter-reset:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li{counter-increment:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li:before{content:counter(canvas-list-item) ". "}@media(max-width:400px){.invoicex-canvas .canvas-selection-actions{flex-direction:column;align-items:stretch;gap:.25rem}.invoicex-canvas .canvas-selection-label{padding-left:.25rem}.invoicex-canvas .canvas-selection-action-buttons{flex-wrap:nowrap;gap:.125rem;overflow-x:auto;scrollbar-width:none}.invoicex-canvas .canvas-selection-action-buttons::-webkit-scrollbar{display:none}}@media(max-width:360px){.invoicex-canvas .canvas-selection-action-buttons>button{width:1.75rem;height:1.75rem;flex-basis:1.75rem}}@media(prefers-reduced-motion:reduce){.invoicex-canvas,.invoicex-canvas *,.invoicex-canvas *:before,.invoicex-canvas *:after{scroll-behavior:auto!important;transition-duration:.01ms!important}}:where(.invoicex-canvas) button{border:0 solid;background-color:transparent;font-family:inherit;cursor:pointer}:where(.invoicex-canvas) .bg-current{background-color:currentColor}', at = Object.freeze({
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
function Yr(t) {
  return t.map((e, n) => `${n === 0 ? "M" : "L"} ${e.x} ${e.y}`).join(" ");
}
function Xn(t, e, n) {
  return !(Math.min(t.x, n.x) > e.x || e.x > Math.max(t.x, n.x) || Math.min(t.y, n.y) > e.y || e.y > Math.max(t.y, n.y));
}
function Yn(t, e, n) {
  return (e.y - t.y) * (n.x - e.x) - (e.x - t.x) * (n.y - e.y);
}
function Nn(t, e, n, r) {
  const i = Yn(t, e, n), a = Yn(t, e, r), s = Yn(n, r, t), p = Yn(n, r, e);
  return Math.abs(i) < 1e-6 && Xn(t, n, e) || Math.abs(a) < 1e-6 && Xn(t, r, e) || Math.abs(s) < 1e-6 && Xn(n, t, r) || Math.abs(p) < 1e-6 && Xn(n, e, r) ? !0 : i > 0 != a > 0 && s > 0 != p > 0;
}
function tc(t, e, n) {
  const r = Math.min(t.x, e.x), o = Math.max(t.x, e.x), i = Math.min(t.y, e.y), a = Math.max(t.y, e.y);
  if (o < n.minX || r > n.maxX || a < n.minY || i > n.maxY) return !1;
  if (t.x >= n.minX && t.x <= n.maxX && t.y >= n.minY && t.y <= n.maxY || e.x >= n.minX && e.x <= n.maxX && e.y >= n.minY && e.y <= n.maxY) return !0;
  const s = { x: n.minX, y: n.minY }, p = { x: n.maxX, y: n.minY }, x = { x: n.maxX, y: n.maxY }, u = { x: n.minX, y: n.maxY };
  return Nn(t, e, s, p) || Nn(t, e, p, x) || Nn(t, e, x, u) || Nn(t, e, u, s);
}
function ec(t, e) {
  for (let n = 1; n < t.length; n++)
    for (const r of e)
      if (tc(t[n - 1], t[n], r)) return !0;
  return !1;
}
function Nr(t) {
  let e = 0;
  for (let n = 1; n < t.length; n++) e += Math.hypot(t[n].x - t[n - 1].x, t[n].y - t[n - 1].y);
  return e;
}
function Kr(t) {
  if (t.length === 0) return { x: 0, y: 0 };
  if (t.length === 1) return { x: t[0].x, y: t[0].y };
  const e = Nr(t);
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
function gn(t, e) {
  return Math.atan2(e.y - t.y, e.x - t.x);
}
function ko(t, e, n, r) {
  const o = /* @__PURE__ */ new Set([t, e]), i = Math.min(t, e), a = Math.max(t, e), s = zi * 1.2;
  for (const p of n) {
    const x = (r === "x" ? p.minX : p.minY) - s, u = (r === "x" ? p.maxX : p.maxY) + s, b = (h) => h >= i - s * 4 && h <= a + s * 4;
    b(x) && o.add(x), b(u) && o.add(u);
  }
  return [...o].sort((p, x) => Math.abs(p - t) - Math.abs(x - t));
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
function nc(t, e, n) {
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
function rc(t, e, n) {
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
    a.length < 2 || (ec(a, e) ? r.push(a) : n.push(a));
  }
  const o = n.length > 0 ? n : r;
  return o.length === 0 ? [] : o.reduce((i, a) => Nr(a) < Nr(i) ? a : i);
}
function Mo(t) {
  for (let e = 1; e < t.length; e++) {
    if (t[e - 1].x !== t[e].x) return "x";
    if (t[e - 1].y !== t[e].y) return "y";
  }
}
function Ze(t, e, n, r) {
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
function oc(t, e, n, r, o) {
  const i = (t.x + e.x) / 2, a = (t.y + e.y) / 2;
  if (n === "u") {
    if (r) {
      const p = Ze(t.x, e.x, t.side, "x");
      return [t, { x: p, y: t.y }, { x: p, y: e.y }, e];
    }
    const s = Ze(t.y, e.y, t.side, "y");
    return [t, { x: t.x, y: s }, { x: e.x, y: s }, e];
  }
  if (n === "zigzag") {
    if (r) {
      const x = Ze(t.x, e.x, t.side, "x"), u = Ze(t.y, e.y, t.side, "y");
      return o ? [t, { x, y: t.y }, { x, y: u }, { x: i, y: u }, { x: i, y: e.y }, e] : [t, { x, y: t.y }, { x, y: u }, { x: e.x, y: u }, e];
    }
    const s = Ze(t.y, e.y, t.side, "y"), p = Ze(t.x, e.x, t.side, "x");
    return o ? [t, { x: t.x, y: s }, { x: p, y: s }, { x: p, y: e.y }, e] : [t, { x: t.x, y: s }, { x: p, y: s }, { x: p, y: a }, { x: e.x, y: a }, e];
  }
  return [];
}
function Ni(t, e, n = [], r = "elbow", o = []) {
  if (o.length > 0) return nc(t, e, o);
  const i = t.side ?? (Math.abs(e.x - t.x) >= Math.abs(e.y - t.y) ? "e" : "s"), a = e.side ?? (i === "e" || i === "w" ? "w" : "n"), s = i === "e" || i === "w", p = a === "e" || a === "w", x = ko(t.x, e.x, n, "x"), u = ko(t.y, e.y, n, "y"), b = [];
  if (s && p) {
    const w = (t.x + e.x) / 2;
    t.y !== e.y && b.push([t, { x: w, y: t.y }, { x: w, y: e.y }, e]);
    for (const d of x) b.push([t, { x: d, y: t.y }, { x: d, y: e.y }, e]);
    for (const d of u) b.push([t, { x: t.x, y: d }, { x: e.x, y: d }, e]);
  } else if (!s && !p) {
    const w = (t.y + e.y) / 2;
    t.x !== e.x && b.push([t, { x: t.x, y: w }, { x: e.x, y: w }, e]);
    for (const d of u) b.push([t, { x: t.x, y: d }, { x: e.x, y: d }, e]);
    for (const d of x) b.push([t, { x: d, y: t.y }, { x: d, y: e.y }, e]);
  } else if (s) {
    b.push([t, { x: e.x, y: t.y }, e]);
    for (const w of u)
      b.push([t, { x: t.x, y: w }, { x: e.x, y: w }, e]), b.push([t, { x: t.x, y: w }, e]);
    for (const w of x) b.push([t, { x: w, y: t.y }, { x: w, y: e.y }, e]);
  } else {
    b.push([t, { x: t.x, y: e.y }, e]);
    for (const w of u)
      b.push([t, { x: t.x, y: w }, e]), b.push([t, { x: t.x, y: w }, { x: e.x, y: w }, e]);
    for (const w of x) b.push([t, { x: w, y: t.y }, { x: w, y: e.y }, e]);
  }
  const h = gr(b, n);
  if (r === "elbow") return h;
  if (r === "reverse") {
    const w = Mo(h), d = gr(b.filter((c) => Mo(c) !== w), n);
    return d.length > 1 ? d : h;
  }
  const v = oc(t, e, r, s, p), m = gr([v], n);
  return m.length > 1 ? m : h;
}
function Pi(t) {
  return t.length < 2 ? 0 : gn(t[t.length - 2], t[t.length - 1]);
}
const { PI: ic } = Math, vn = ic + 1e-4, So = 0.5, $o = [1, 1];
function Co(t, e, n, r = (o) => o) {
  return t * r(0.5 - e * (0.5 - n));
}
const { min: vr } = Math;
function Ei(t, e, n) {
  let r = vr(1, e / n);
  return vr(1, t + (vr(1, 1 - r) - t) * (r * 0.275));
}
function ac(t) {
  return [-t[0], -t[1]];
}
function we(t, e) {
  return [t[0] + e[0], t[1] + e[1]];
}
function Io(t, e, n) {
  return t[0] = e[0] + n[0], t[1] = e[1] + n[1], t;
}
function De(t, e) {
  return [t[0] - e[0], t[1] - e[1]];
}
function Pr(t, e, n) {
  return t[0] = e[0] - n[0], t[1] = e[1] - n[1], t;
}
function Ee(t, e) {
  return [t[0] * e, t[1] * e];
}
function yr(t, e, n) {
  return t[0] = e[0] * n, t[1] = e[1] * n, t;
}
function sc(t, e) {
  return [t[0] / e, t[1] / e];
}
function Li(t) {
  return [t[1], -t[0]];
}
function br(t, e) {
  let n = e[0];
  return t[0] = e[1], t[1] = -n, t;
}
function zo(t, e) {
  return t[0] * e[0] + t[1] * e[1];
}
function cc(t, e) {
  return t[0] === e[0] && t[1] === e[1];
}
function lc(t) {
  return Math.hypot(t[0], t[1]);
}
function Xo(t, e) {
  let n = t[0] - e[0], r = t[1] - e[1];
  return n * n + r * r;
}
function Ti(t) {
  return sc(t, lc(t));
}
function uc(t, e) {
  return Math.hypot(t[1] - e[1], t[0] - e[0]);
}
function Br(t, e, n) {
  let r = Math.sin(n), o = Math.cos(n), i = t[0] - e[0], a = t[1] - e[1], s = i * o - a * r, p = i * r + a * o;
  return [s + e[0], p + e[1]];
}
function Yo(t, e, n, r) {
  let o = Math.sin(r), i = Math.cos(r), a = e[0] - n[0], s = e[1] - n[1], p = a * i - s * o, x = a * o + s * i;
  return t[0] = p + n[0], t[1] = x + n[1], t;
}
function No(t, e, n) {
  return we(t, Ee(De(e, t), n));
}
function dc(t, e, n, r) {
  let o = n[0] - e[0], i = n[1] - e[1];
  return t[0] = e[0] + o * r, t[1] = e[1] + i * r, t;
}
function Di(t, e, n) {
  return we(t, Ee(e, n));
}
const Kt = [0, 0], Ye = [0, 0], Ne = [0, 0];
function hc(t, e) {
  let n = Di(t, Ti(Li(De(t, we(t, [1, 1])))), -e), r = [], o = 1 / 13;
  for (let i = o; i <= 1; i += o) r.push(Br(n, t, vn * 2 * i));
  return r;
}
function fc(t, e, n) {
  let r = [], o = 1 / n;
  for (let i = o; i <= 1; i += o) r.push(Br(e, t, vn * i));
  return r;
}
function mc(t, e, n) {
  let r = De(e, n), o = Ee(r, 0.5), i = Ee(r, 0.51);
  return [De(t, o), De(t, i), we(t, i), we(t, o)];
}
function pc(t, e, n, r) {
  let o = [], i = Di(t, e, n), a = 1 / r;
  for (let s = a; s < 1; s += a) o.push(Br(i, t, vn * 3 * s));
  return o;
}
function xc(t, e, n) {
  return [we(t, Ee(e, n)), we(t, Ee(e, n * 0.99)), De(t, Ee(e, n * 0.99)), De(t, Ee(e, n))];
}
function Po(t, e, n) {
  return t === !1 || t === void 0 ? 0 : t === !0 ? Math.max(e, n) : t;
}
function gc(t, e, n) {
  return t.slice(0, 10).reduce((r, o) => {
    let i = o.pressure;
    return e && (i = Ei(r, o.distance, n)), (r + i) / 2;
  }, t[0].pressure);
}
function vc(t, e = {}) {
  let { size: n = 16, smoothing: r = 0.5, thinning: o = 0.5, simulatePressure: i = !0, easing: a = (z) => z, start: s = {}, end: p = {}, last: x = !1 } = e, { cap: u = !0, easing: b = (z) => z * (2 - z) } = s, { cap: h = !0, easing: v = (z) => --z * z * z + 1 } = p;
  if (t.length === 0 || n <= 0) return [];
  let m = t[t.length - 1].runningLength, w = Po(s.taper, n, m), d = Po(p.taper, n, m), c = (n * r) ** 2, l = [], g = [], f = gc(t, i, n), y = Co(n, o, t[t.length - 1].pressure, a), k, C = t[0].vector, S = t[0].point, M = S, X = S, N = M, I = !1;
  for (let z = 0; z < t.length; z++) {
    let { pressure: tt } = t[z], { point: ht, vector: ft, distance: rt, runningLength: st } = t[z], pt = z === t.length - 1;
    if (!pt && m - st < 3) continue;
    o ? (i && (tt = Ei(f, rt, n)), y = Co(n, o, tt, a)) : y = n / 2, k === void 0 && (k = y);
    let _ = st < w ? b(st / w) : 1, U = m - st < d ? v((m - st) / d) : 1;
    y = Math.max(0.01, y * Math.min(_, U));
    let F = (pt ? t[z] : t[z + 1]).vector, q = pt ? 1 : zo(ft, F), Z = zo(ft, C) < 0 && !I, xt = q !== null && q < 0;
    if (Z || xt) {
      br(Kt, C), yr(Kt, Kt, y);
      for (let L = 0; L <= 1; L += 0.07692307692307693) Pr(Ye, ht, Kt), Yo(Ye, Ye, ht, vn * L), X = [Ye[0], Ye[1]], l.push(X), Io(Ne, ht, Kt), Yo(Ne, Ne, ht, vn * -L), N = [Ne[0], Ne[1]], g.push(N);
      S = X, M = N, xt && (I = !0);
      continue;
    }
    if (I = !1, pt) {
      br(Kt, ft), yr(Kt, Kt, y), l.push(De(ht, Kt)), g.push(we(ht, Kt));
      continue;
    }
    dc(Kt, F, ft, q), br(Kt, Kt), yr(Kt, Kt, y), Pr(Ye, ht, Kt), X = [Ye[0], Ye[1]], (z <= 1 || Xo(S, X) > c) && (l.push(X), S = X), Io(Ne, ht, Kt), N = [Ne[0], Ne[1]], (z <= 1 || Xo(M, N) > c) && (g.push(N), M = N), f = tt, C = ft;
  }
  let D = [t[0].point[0], t[0].point[1]], W = t.length > 1 ? [t[t.length - 1].point[0], t[t.length - 1].point[1]] : we(t[0].point, [1, 1]), A = [], j = [];
  if (t.length === 1) {
    if (!(w || d) || x) return hc(D, k || y);
  } else {
    w || d && t.length === 1 || (u ? A.push(...fc(D, g[0], 13)) : A.push(...mc(D, l[0], g[0])));
    let z = Li(ac(t[t.length - 1].vector));
    d || w && t.length === 1 ? j.push(W) : h ? j.push(...pc(W, z, y, 29)) : j.push(...xc(W, z, y));
  }
  return l.concat(j, g.reverse(), A);
}
const Eo = [0, 0];
function Lo(t) {
  return t != null && t >= 0;
}
function yc(t, e = {}) {
  var h;
  let { streamline: n = 0.5, size: r = 16, last: o = !1 } = e;
  if (t.length === 0) return [];
  let i = 0.15 + (1 - n) * 0.85, a = Array.isArray(t[0]) ? t : t.map(({ x: v, y: m, pressure: w = So }) => [v, m, w]);
  if (a.length === 2) {
    let v = a[1];
    a = a.slice(0, -1);
    for (let m = 1; m < 5; m++) a.push(No(a[0], v, m / 4));
  }
  a.length === 1 && (a = [...a, [...we(a[0], $o), ...a[0].slice(2)]]);
  let s = [{ point: [a[0][0], a[0][1]], pressure: Lo(a[0][2]) ? a[0][2] : 0.25, vector: [...$o], distance: 0, runningLength: 0 }], p = !1, x = 0, u = s[0], b = a.length - 1;
  for (let v = 1; v < a.length; v++) {
    let m = o && v === b ? [a[v][0], a[v][1]] : No(u.point, a[v], i);
    if (cc(u.point, m)) continue;
    let w = uc(m, u.point);
    if (x += w, v < b && !p) {
      if (x < r) continue;
      p = !0;
    }
    Pr(Eo, u.point, m), u = { point: m, pressure: Lo(a[v][2]) ? a[v][2] : So, vector: Ti(Eo), distance: w, runningLength: x }, s.push(u);
  }
  return s[0].vector = ((h = s[1]) == null ? void 0 : h.vector) || [0, 0], s;
}
function bc(t, e = {}) {
  return vc(yc(t, e), e);
}
var Fi = bc;
function rn(t) {
  if (t.fillColor)
    try {
      return Hr(t.fillColor);
    } catch {
      return t.color ? Yt[t.color].bg : Yt.blue.bg;
    }
  return t.color ? Yt[t.color].bg : Yt.blue.bg;
}
function wn(t) {
  if (t.strokeColor)
    try {
      return Hr(t.strokeColor);
    } catch {
      return t.color ? Yt[t.color].border : "#2563eb";
    }
  return t.color ? Yt[t.color].border : "#2563eb";
}
function Oi(t) {
  return wn(t);
}
function Le(t) {
  if (t.textColor)
    try {
      return Hr(t.textColor);
    } catch {
      return t.color ? Yt[t.color].text : "#0f172a";
    }
  return t.color ? Yt[t.color].text : "#0f172a";
}
function Wi(t, e, n) {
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
        const x = Math.PI / 5 * p - Math.PI / 2, u = p % 2 === 0 ? i : a;
        s.push(`${r + u * Math.cos(x)},${o + u * Math.sin(x)}`);
      }
      return s.join(" ");
    }
    default:
      return "";
  }
}
function wc(t) {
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
function kc(t, e) {
  return e === "highlighter" ? { size: t * 2.5, thinning: 0, smoothing: 0.5, streamline: 0.5, last: !0 } : { size: t, thinning: 0.5, smoothing: 0.62, streamline: 0.62, last: !0 };
}
function On(t, e) {
  return e === "highlighter" ? t * 1.25 : t / 2;
}
function Ai(t, e, n) {
  return t.length < 2 ? [] : Fi(t, kc(e, n));
}
function To(t, e, n) {
  if (t.length === 0) return "";
  if (t.length === 1) {
    const [p, x] = t[0], u = On(e, n);
    return `M ${p - u} ${x} A ${u} ${u} 0 1 0 ${p + u} ${x} A ${u} ${u} 0 1 0 ${p - u} ${x} Z`;
  }
  const r = Ai(t, e, n);
  if (r.length === 0) return "";
  if (r.length < 4)
    return r.reduce(
      (p, [x, u], b) => p + (b === 0 ? `M ${x} ${u}` : ` L ${x} ${u}`),
      ""
    ) + " Z";
  const o = r[0], i = r[1], a = r[2];
  let s = `M ${o[0]} ${o[1]} Q ${i[0]} ${i[1]} ${(i[0] + a[0]) / 2} ${(i[1] + a[1]) / 2} T `;
  for (let p = 2; p < r.length - 1; p += 1) {
    const x = r[p], u = r[p + 1];
    s += `${(x[0] + u[0]) / 2} ${(x[1] + u[1]) / 2} `;
  }
  return `${s}Z`;
}
function Mc(t) {
  if (t.length === 0) return "";
  const [e] = t;
  if (t.length <= 2)
    return t.map(([o, i], a) => `${a === 0 ? "M" : "L"} ${o} ${i}`).join(" ");
  let n = `M ${e[0]} ${e[1]}`;
  for (let o = 1; o < t.length - 1; o += 1) {
    const [i, a] = t[o], [s, p] = t[o + 1];
    n += ` Q ${i} ${a} ${Do(i, s)} ${Do(a, p)}`;
  }
  const r = t[t.length - 1];
  return `${n} L ${r[0]} ${r[1]}`;
}
function Sc(t) {
  return { size: t, thinning: 0.6, smoothing: 0.35, streamline: 0.18, simulatePressure: !1, last: !0 };
}
function _i(t) {
  return t.type === "draw" && t.inkStyle === "raw" && (t.drawMode ?? "pen") === "pen" && Array.isArray(t.pressures) && Array.isArray(t.points) && t.pressures.length === t.points.length && t.points.length >= 2;
}
function Hi(t, e, n) {
  return Fi(t.map(([r, o], i) => [r, o, e[i]]), Sc(n));
}
function $c(t) {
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
function Cc(t, e, n) {
  return $c(Hi(t, e, n));
}
function Do(t, e) {
  return Math.round((t + e) / 2 * 1e3) / 1e3;
}
const Fo = /* @__PURE__ */ new WeakMap();
function Er(t, e = 1) {
  if (t.type !== "draw") return { d: "", filled: !1, width: 0, opacity: 1 };
  const n = t.points ?? [], r = t.strokeWidth ?? 3, o = t.drawMode ?? "pen", i = o === "highlighter" ? 0.35 : 1;
  if (t.inkStyle === void 0 && n.length === 1)
    return { d: wc(n), filled: !1, width: r / e, opacity: i };
  const a = t.inkStyle === "raw", s = n.length > 0 && (n.length === 1 || a && n.every(([x, u]) => x === n[0][0] && u === n[0][1]));
  return !s && _i(t) ? { d: Cc(n, t.pressures, r), filled: !0, width: r, opacity: i } : {
    d: s ? To([n[0]], r, o) : a ? Mc(n) : To(n, r, o),
    filled: s || !a,
    width: o === "highlighter" ? r * 2.5 : r,
    opacity: i
  };
}
function Ki(t, e = 1) {
  var o;
  if (t.type !== "draw" || t.inkStyle === void 0 && ((o = t.points) == null ? void 0 : o.length) === 1) return Er(t, e);
  const n = Fo.get(t);
  if (n) return n;
  const r = Er(t);
  return Fo.set(t, r), r;
}
function xe(t) {
  return t.replace(/[&<>\"]/g, (e) => e === "&" ? "&amp;" : e === "<" ? "&lt;" : e === ">" ? "&gt;" : "&quot;");
}
function Bi(t) {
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
      const p = { bold: i.bold || s.tagName === "B" || s.tagName === "STRONG", italic: i.italic || s.tagName === "I" || s.tagName === "EM", underline: i.underline || s.tagName === "U" }, x = s.tagName === "DIV" || s.tagName === "P" || s.tagName === "LI";
      x && n[n.length - 1].length > 0 && n.push([]), r(s, p), x && n.push([]);
    });
  };
  return r(e.content, { bold: !1, italic: !1, underline: !1 }), n.filter((o) => o.length > 0);
}
const Oo = /* @__PURE__ */ new WeakMap();
function Zn(t) {
  const e = Oo.get(t);
  if (e !== void 0) return e;
  const n = t.html ? Vn(t.html) : t.text ? xe(t.text).replace(/\n/g, "<br>") : "";
  return Oo.set(t, n), n;
}
function Lr(t) {
  if (t)
    try {
      return Bs(t);
    } catch {
      return;
    }
}
function yn(t) {
  try {
    return Ii(t);
  } catch {
    return null;
  }
}
function an(t) {
  return t.html ? Bi(t.html).map((e) => e.map((n) => n.text).join("")).join(`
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
function ce(t) {
  return { x: t.x + t.w / 2, y: t.y + t.h / 2 };
}
function Ic(t, e) {
  if (e.length < 3) return !1;
  let n = !1;
  for (let r = 0, o = e.length - 1; r < e.length; o = r++) {
    const i = e[r], a = e[o];
    if (!i || !a) continue;
    if (ve(t.x, t.y, i.x, i.y, a.x, a.y) <= 1e-9)
      return !0;
    i.y > t.y != a.y > t.y && t.x < (a.x - i.x) * (t.y - i.y) / (a.y - i.y) + i.x && (n = !n);
  }
  return n;
}
function Xt(t) {
  const e = t.rotation ?? 0, n = qt(t);
  if (!e) return n;
  const r = ce(t), o = Math.cos(e), i = Math.sin(e), a = [
    [n.minX, n.minY],
    [n.maxX, n.minY],
    [n.maxX, n.maxY],
    [n.minX, n.maxY]
  ].map(([x, u]) => {
    const b = x - r.x, h = u - r.y;
    return [r.x + b * o - h * i, r.y + b * i + h * o];
  }), s = a.map((x) => x[0]), p = a.map((x) => x[1]);
  return { minX: Math.min(...s), minY: Math.min(...p), maxX: Math.max(...s), maxY: Math.max(...p) };
}
function Hn(t, e, n) {
  const r = t.rotation ?? 0;
  if (!r) return { x: e, y: n };
  const o = ce(t), i = Math.cos(-r), a = Math.sin(-r), s = e - o.x, p = n - o.y;
  return { x: o.x + s * i - p * a, y: o.y + s * a + p * i };
}
function ve(t, e, n, r, o, i) {
  const a = o - n, s = i - r, p = a * a + s * s, x = p === 0 ? 0 : Math.max(0, Math.min(1, ((t - n) * a + (e - r) * s) / p));
  return Math.hypot(t - (n + x * a), e - (r + x * s));
}
function nn(t, e, n, r, o, i) {
  const a = 8 / r;
  if (t.type === "arrow") {
    const x = (t.strokeWidth ?? 2.5) / r / 2 + a, u = ue(t, o ?? /* @__PURE__ */ new Map(), i);
    if (u.routing === "orthogonal" && u.pathPoints && u.pathPoints.length > 1) {
      for (let h = 1; h < u.pathPoints.length; h++) {
        const v = u.pathPoints[h - 1], m = u.pathPoints[h];
        if (ve(e, n, v.x, v.y, m.x, m.y) <= x) return !0;
      }
      return !1;
    }
    if (u.bend === 0) return ve(e, n, u.start.x, u.start.y, u.end.x, u.end.y) <= x;
    let b = u.start;
    for (let h = 1; h <= 16; h++) {
      const v = on(h / 16, u.start, u.control, u.end);
      if (ve(e, n, b.x, b.y, v.x, v.y) <= x) return !0;
      b = v;
    }
    return !1;
  }
  if (t.type === "draw" && t.points) {
    const b = ((t.drawMode ?? "pen") === "highlighter" ? (t.strokeWidth ?? 3) * 2.5 : t.strokeWidth ?? 3) / r / 2 + a;
    if (t.points.length === 1) {
      const [h, v] = t.points[0];
      return Math.hypot(e - h, n - v) <= b;
    }
    for (let h = 1; h < t.points.length; h++) {
      const [v, m] = t.points[h - 1], [w, d] = t.points[h];
      if (ve(e, n, v, m, w, d) <= b) return !0;
    }
    return !1;
  }
  const s = Hn(t, e, n), p = qt(t);
  if (t.type === "frame") {
    const x = s.x >= p.minX - a && s.x <= p.maxX + a && s.y >= p.minY - a && s.y <= p.maxY + a && (s.x <= p.minX + a || s.x >= p.maxX - a || s.y <= p.minY + a || s.y >= p.maxY - a), u = s.x >= p.minX - a && s.x <= p.maxX + a && s.y >= p.minY - 28 / r && s.y <= p.minY;
    return x || u;
  }
  return s.x >= p.minX - a && s.x <= p.maxX + a && s.y >= p.minY - a && s.y <= p.maxY + a;
}
function Re(t, e, n) {
  const r = qt(t), o = (r.minX + r.maxX) / 2, i = (r.minY + r.maxY) / 2, a = e - o, s = n - i;
  if (a === 0 && s === 0) return { x: o, y: i, side: "e" };
  const p = (r.maxX - r.minX) / 2, x = (r.maxY - r.minY) / 2, u = p === 0 ? 1 / 0 : Math.abs(p / a), b = x === 0 ? 1 / 0 : Math.abs(x / s);
  return u <= b ? { x: o + a * u, y: i + s * u, side: a >= 0 ? "e" : "w" } : { x: o + a * b, y: i + s * b, side: s >= 0 ? "s" : "n" };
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
function ue(t, e, n = []) {
  const r = t.fromId ? e.get(t.fromId) : void 0, o = t.toId ? e.get(t.toId) : void 0;
  let i = { x: t.x, y: t.y }, a = { x: t.x + t.w, y: t.y + t.h };
  if (r && o) {
    const m = ce(r), w = ce(o);
    i = Re(r, w.x, w.y), a = Re(o, m.x, m.y);
  } else r ? i = Re(r, a.x, a.y) : o && (a = Re(o, i.x, i.y));
  const s = (i.x + a.x) / 2, p = (i.y + a.y) / 2, x = t.bend ?? 0;
  let u = { x: s, y: p };
  if (x !== 0) {
    const m = a.x - i.x, w = a.y - i.y, d = Math.hypot(m, w) || 1;
    u = { x: s + -w / d * x, y: p + m / d * x };
  }
  const b = !!(r || o), h = t.routing ?? (b ? "orthogonal" : x !== 0 ? "curved" : "straight");
  if (h !== "orthogonal") return { start: i, end: a, control: u, bend: x, routing: h };
  r && (i = Wo(r, i.side)), o && (a = Wo(o, a.side));
  const v = ji(n, t, r == null ? void 0 : r.id, o == null ? void 0 : o.id);
  return {
    start: i,
    end: a,
    control: u,
    bend: x,
    routing: h,
    pathPoints: Xi(Ni(i, a, v, t.orthogonalVariant, t.orthogonalWaypoints))
  };
}
function on(t, e, n, r) {
  const o = 1 - t;
  return { x: o * o * e.x + 2 * o * t * n.x + t * t * r.x, y: o * o * e.y + 2 * o * t * n.y + t * t * r.y };
}
function Jn(t, e) {
  if (!t || !e) return null;
  const n = Math.max(t.start, e.start), r = Math.min(t.end, e.end);
  return n <= r ? { start: n, end: r } : null;
}
function Kn(t, e, n, r) {
  if (Math.abs(e) < 1e-12) return t >= n && t <= r ? { start: 0, end: 1 } : null;
  const o = (n - t) / e, i = (r - t) / e;
  return Jn(
    { start: Math.min(o, i), end: Math.max(o, i) },
    { start: 0, end: 1 }
  );
}
function wr(t, e, n, r) {
  const o = e[0] - t[0], i = e[1] - t[1], a = t[0] - n.x, s = t[1] - n.y, p = o * o + i * i;
  if (p < 1e-12)
    return a * a + s * s <= r * r ? { start: 0, end: 1 } : null;
  const x = 2 * (a * o + s * i), u = a * a + s * s - r * r, b = x * x - 4 * p * u;
  if (b < 0) return null;
  const h = Math.sqrt(b);
  return Jn(
    { start: (-x - h) / (2 * p), end: (-x + h) / (2 * p) },
    { start: 0, end: 1 }
  );
}
function zc(t, e, n, r, o) {
  const i = r.x - n.x, a = r.y - n.y, s = Math.hypot(i, a);
  if (s < 1e-12) return wr(t, e, n, o);
  const p = i / s, x = a / s, u = e[0] - t[0], b = e[1] - t[1], h = t[0] - n.x, v = t[1] - n.y, m = h * p + v * x, w = u * p + b * x, d = h * -x + v * p, c = u * -x + b * p, g = [
    Jn(
      Kn(m, w, 0, s),
      Kn(d, c, -o, o)
    ),
    wr(t, e, n, o),
    wr(t, e, r, o)
  ].filter((f) => f !== null);
  return g.length === 0 ? null : {
    start: Math.min(...g.map((f) => f.start)),
    end: Math.max(...g.map((f) => f.end))
  };
}
function Ao(t, e, n) {
  return [t[0] + (e[0] - t[0]) * n, t[1] + (e[1] - t[1]) * n];
}
function Xc(t, e) {
  const n = t[t.length - 1];
  (!n || Math.hypot(e[0] - n[0], e[1] - n[1]) > 1e-9) && t.push([e[0], e[1]]);
}
function Yc(t, e, n, r) {
  let o = n[0][0], i = n[0][1], a = o, s = i;
  for (const [x, u] of n)
    o = Math.min(o, x), i = Math.min(i, u), a = Math.max(a, x), s = Math.max(s, u);
  const p = { ...t, id: e, points: n, x: o, y: i, w: a - o, h: s - i };
  return r && r.length === n.length ? p.pressures = r : delete p.pressures, p;
}
function Nc(t, e) {
  const n = t.slice(0, 480);
  let r = 1, o = `${n}-e${r}`;
  for (; e.has(o); ) o = `${n}-e${++r}`;
  return e.add(o), o;
}
function fn(t, e, n) {
  return (e.x - t.x) * (n.y - t.y) - (e.y - t.y) * (n.x - t.x);
}
function En(t, e, n) {
  return Math.abs(fn(e, n, t)) <= 1e-9 && t.x >= Math.min(e.x, n.x) - 1e-9 && t.x <= Math.max(e.x, n.x) + 1e-9 && t.y >= Math.min(e.y, n.y) - 1e-9 && t.y <= Math.max(e.y, n.y) + 1e-9;
}
function Pc(t, e, n, r) {
  const o = fn(t, e, n), i = fn(t, e, r), a = fn(n, r, t), s = fn(n, r, e);
  return (o > 0 && i < 0 || o < 0 && i > 0) && (a > 0 && s < 0 || a < 0 && s > 0) ? !0 : Math.abs(o) <= 1e-9 && En(n, t, e) || Math.abs(i) <= 1e-9 && En(r, t, e) || Math.abs(a) <= 1e-9 && En(t, n, r) || Math.abs(s) <= 1e-9 && En(e, n, r);
}
function _o(t, e, n, r) {
  return Pc(t, e, n, r) ? 0 : Math.min(
    ve(t.x, t.y, n.x, n.y, r.x, r.y),
    ve(e.x, e.y, n.x, n.y, r.x, r.y),
    ve(n.x, n.y, t.x, t.y, e.x, e.y),
    ve(r.x, r.y, t.x, t.y, e.x, e.y)
  );
}
function Tr(t, e, n, r) {
  const o = Kn(t.x, e.x - t.x, n.minX - r, n.maxX + r), i = Kn(t.y, e.y - t.y, n.minY - r, n.maxY + r);
  return Jn(o, i) !== null;
}
function Ec(t, e, n, r, o, i, a) {
  const s = 8 / o;
  if (t.type === "arrow") {
    const m = r + (t.strokeWidth ?? 2.5) / o / 2 + s, w = ue(t, i, a), d = [];
    if (w.routing === "orthogonal" && w.pathPoints && w.pathPoints.length > 1)
      for (let c = 1; c < w.pathPoints.length; c++)
        d.push([w.pathPoints[c - 1], w.pathPoints[c]]);
    else if (w.bend === 0)
      d.push([w.start, w.end]);
    else {
      let c = w.start;
      for (let l = 1; l <= 16; l++) {
        const g = on(l / 16, w.start, w.control, w.end);
        d.push([c, g]), c = g;
      }
    }
    return d.some(([c, l]) => _o(e, n, c, l) <= m);
  }
  const p = Hn(t, e.x, e.y), x = Hn(t, n.x, n.y), u = qt(t);
  if (t.type !== "frame") return Tr(p, x, u, r + s);
  const b = r + s, h = [
    { x: u.minX, y: u.minY },
    { x: u.maxX, y: u.minY },
    { x: u.maxX, y: u.maxY },
    { x: u.minX, y: u.maxY }
  ];
  for (let m = 0; m < h.length; m++)
    if (_o(p, x, h[m], h[(m + 1) % h.length]) <= b) return !0;
  const v = { minX: u.minX, minY: u.minY - 28 / o, maxX: u.maxX, maxY: u.minY };
  return Tr(p, x, v, r);
}
function jr(t, e, n, r, o, i = {}) {
  const a = [], s = Math.max(o, 0.1), p = r / s, x = new Set(t.map((b) => b.id)), u = new Map(t.map((b) => [b.id, b]));
  for (const b of t) {
    if (b.locked) {
      a.push(b);
      continue;
    }
    if (b.type !== "draw" || !b.points) {
      if (!i.inkOnly && Ec(b, e, n, p, s, u, t)) continue;
      a.push(b);
      continue;
    }
    const v = (b.drawMode ?? "pen") === "highlighter" ? (b.strokeWidth ?? 3) * 2.5 : b.strokeWidth ?? 3, m = p + v / 2, w = qt(b);
    if (!Tr(e, n, w, m)) {
      a.push(b);
      continue;
    }
    if (b.points.length === 0) {
      a.push(b);
      continue;
    }
    if (b.points.length === 1) {
      const [C, S] = b.points[0];
      ve(C, S, e.x, e.y, n.x, n.y) > m && a.push(b);
      continue;
    }
    const d = b.pressures && b.pressures.length === b.points.length ? b.pressures : null, c = [];
    let l = { points: [], pressures: [] }, g = !1;
    const f = (C, S) => {
      const M = l.points.length;
      Xc(l.points, C), l.points.length > M && l.pressures.push(S);
    }, y = (C, S) => d ? d[C - 1] + (d[C] - d[C - 1]) * S : 0, k = () => {
      l.points.length > 1 && c.push(l), l = { points: [], pressures: [] };
    };
    for (let C = 1; C < b.points.length; C++) {
      const S = b.points[C - 1], M = b.points[C], X = zc(S, M, e, n, m);
      if (!X) {
        l.points.length === 0 && f(S, y(C, 0)), f(M, y(C, 1));
        continue;
      }
      if (g = !0, i.wholeStroke) break;
      X.start > 1e-9 && (l.points.length === 0 && f(S, y(C, 0)), f(Ao(S, M, X.start), y(C, X.start))), k(), X.end < 1 - 1e-9 && (f(Ao(S, M, X.end), y(C, X.end)), f(M, y(C, 1)));
    }
    if (!g) {
      a.push(b);
      continue;
    }
    i.wholeStroke || (k(), c.forEach((C, S) => {
      const M = S === 0 ? b.id : Nc(b.id, x);
      a.push(Yc(b, M, C.points, d ? C.pressures : void 0));
    }));
  }
  return a;
}
function Lc(t, e, n, r, o, i = {}) {
  return jr(t, { x: e, y: n }, { x: e, y: n }, r, o, i);
}
function Tc(t, e, n) {
  const r = 6 / n;
  let o = null, i = null;
  const a = [], s = [t.minX, (t.minX + t.maxX) / 2, t.maxX], p = [t.minY, (t.minY + t.maxY) / 2, t.maxY];
  for (const x of e) {
    const u = Xt(x), b = [u.minX, (u.minX + u.maxX) / 2, u.maxX], h = [u.minY, (u.minY + u.maxY) / 2, u.maxY];
    for (const v of s) for (const m of b) {
      const w = m - v;
      Math.abs(w) <= r && (!o || Math.abs(w) < Math.abs(o.delta)) && (o = { delta: w, at: m });
    }
    for (const v of p) for (const m of h) {
      const w = m - v;
      Math.abs(w) <= r && (!i || Math.abs(w) < Math.abs(i.delta)) && (i = { delta: w, at: m });
    }
  }
  return o && a.push({ x1: o.at, y1: t.minY - 1e3, x2: o.at, y2: t.maxY + 1e3 }), i && a.push({ x1: t.minX - 1e3, y1: i.at, x2: t.maxX + 1e3, y2: i.at }), { dx: (o == null ? void 0 : o.delta) ?? 0, dy: (i == null ? void 0 : i.delta) ?? 0, guides: a };
}
const Dc = 14, Fc = (t) => t.type === "draw" || t.type === "arrow";
function Oc(t) {
  const e = [];
  let n = null;
  return t.forEach((r, o) => {
    if (!Fc(r)) {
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
  eraserRadius: s = Dc,
  guides: p,
  marquee: x,
  lasso: u,
  strokeColorOf: b
}) {
  const h = `scale(${o.z}) translate(${-o.x}, ${-o.y})`, v = (m) => {
    if (m.type === "draw" && m.points) {
      const W = m.drawMode ?? "pen", A = m.strokeWidth ?? 3, j = b(m), z = Ki(m, o.z), tt = e.has(m.id) && /* @__PURE__ */ $(
        "path",
        {
          "data-canvas-selection-halo": m.id,
          d: z.d,
          fill: "none",
          stroke: at.blue,
          strokeOpacity: 0.35,
          strokeWidth: (z.filled ? 0 : z.width) + 6 / o.z,
          strokeLinecap: "round",
          strokeLinejoin: "round"
        },
        `${m.id}-halo`
      );
      return /* @__PURE__ */ B(Q.Fragment, { children: [
        tt,
        /* @__PURE__ */ $(
          "path",
          {
            "data-canvas-vector-shape-id": m.id,
            "data-canvas-vector-shape-type": "draw",
            "data-canvas-draw-mode": W,
            "data-canvas-stroke-width": A,
            "data-canvas-ink-style": m.inkStyle ?? "smoothed",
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
      ] }, m.id);
    }
    if (m.type !== "arrow") return null;
    const w = e.has(m.id) ? at.blue : b(m), d = ue(m, n, r), c = m.strokeWidth ?? 2.5, l = c / o.z, g = Math.max(10, 8 + c * 2), f = Math.max(4, 2 + c), y = g / o.z, k = f / o.z, C = d.routing === "orthogonal" && d.pathPoints ? d.pathPoints : null, S = C && C.length > 1;
    let M, X;
    if (S)
      M = Yr(C), X = Pi(C);
    else if (d.routing === "curved") {
      M = `M ${d.start.x} ${d.start.y} Q ${d.control.x} ${d.control.y} ${d.end.x} ${d.end.y}`;
      const W = on(0.94, d.start, d.control, d.end);
      X = Math.atan2(d.end.y - W.y, d.end.x - W.x);
    } else
      M = `M ${d.start.x} ${d.start.y} L ${d.end.x} ${d.end.y}`, X = Math.atan2(d.end.y - d.start.y, d.end.x - d.start.x);
    const N = S && C.length >= 2 ? gn(C[0], C[1]) : d.routing === "orthogonal" && d.start.side ? d.start.side === "e" ? 0 : d.start.side === "w" ? Math.PI : d.start.side === "s" ? Math.PI / 2 : -Math.PI / 2 : gn(d.start, d.end), I = m.strokeStyle === "dashed" ? `${8 / o.z} ${5 / o.z}` : m.strokeStyle === "dotted" ? `${1.5 / o.z} ${4 / o.z}` : void 0, D = (W, A, j, z) => W === "dot" ? /* @__PURE__ */ $("circle", { "data-canvas-arrow-dot-radius": f, cx: A, cy: j, r: k, fill: w }) : W === "none" ? null : /* @__PURE__ */ $(
      "polygon",
      {
        "data-canvas-arrowhead-size": g,
        points: `${A},${j} ${A - y * Math.cos(z - 0.4)},${j - y * Math.sin(z - 0.4)} ${A - y * Math.cos(z + 0.4)},${j - y * Math.sin(z + 0.4)}`,
        fill: w
      }
    );
    return /* @__PURE__ */ B("g", { "data-canvas-vector-shape-id": m.id, "data-canvas-vector-shape-type": "arrow", "data-canvas-routing": d.routing, "data-canvas-stroke-width": c, children: [
      /* @__PURE__ */ $("path", { d: M, fill: "none", stroke: w, strokeWidth: l, strokeLinecap: "round", strokeLinejoin: "round", strokeDasharray: I }),
      D(m.arrowEnd ?? "arrow", d.end.x, d.end.y, X),
      D(m.arrowStart ?? "none", d.start.x, d.start.y, N + Math.PI)
    ] }, m.id);
  };
  return /* @__PURE__ */ B(_t, { children: [
    Oc(t).map((m) => /* @__PURE__ */ $("svg", { "data-canvas-vector-run": "true", className: "absolute inset-0 w-full h-full pointer-events-none overflow-visible", style: { zIndex: m.zIndex }, children: /* @__PURE__ */ $("g", { transform: h, children: m.shapes.map(v) }) }, `run-${m.shapes[0].id}`)),
    /* @__PURE__ */ $("svg", { "data-canvas-vector-overlay": "true", className: "absolute inset-0 w-full h-full pointer-events-none overflow-visible", style: { zIndex: t.length + 2 }, children: /* @__PURE__ */ B("g", { transform: h, children: [
      i.kind === "connect" && i.fromId !== void 0 && i.toX !== void 0 && i.toY !== void 0 && (() => {
        const m = n.get(i.fromId);
        if (!m) return null;
        const w = Re(m, i.toX, i.toY), d = i.hoverId ? n.get(i.hoverId) : null, c = d ? Re(d, w.x, w.y) : { x: i.toX, y: i.toY }, l = d ? Ni(w, c, ji(r, { id: "__preview" }, m.id, d.id)) : [w, c];
        return /* @__PURE__ */ B("g", { children: [
          /* @__PURE__ */ $("path", { d: Yr(l), stroke: at.blue, strokeWidth: 2 / o.z, strokeDasharray: `${5 / o.z} ${4 / o.z}` }),
          d ? /* @__PURE__ */ $("rect", { x: Xt(d).minX - 3 / o.z, y: Xt(d).minY - 3 / o.z, width: Xt(d).maxX - Xt(d).minX + 6 / o.z, height: Xt(d).maxY - Xt(d).minY + 6 / o.z, fill: "none", stroke: at.blue, strokeWidth: 2 / o.z, rx: 6 / o.z }) : /* @__PURE__ */ $("circle", { cx: c.x, cy: c.y, r: 5 / o.z, fill: at.blue })
        ] });
      })(),
      a && /* @__PURE__ */ $("circle", { cx: a.x, cy: a.y, r: s / o.z, fill: at.roseSoft, stroke: at.rose, strokeWidth: 1 / o.z }),
      p.map((m, w) => /* @__PURE__ */ $("line", { x1: m.x1, y1: m.y1, x2: m.x2, y2: m.y2, stroke: at.pink, strokeWidth: 1 / o.z, strokeDasharray: `${4 / o.z} ${4 / o.z}` }, `guide-${w}`)),
      x && /* @__PURE__ */ $("rect", { x: Math.min(x.startX, x.curX), y: Math.min(x.startY, x.curY), width: Math.abs(x.curX - x.startX), height: Math.abs(x.curY - x.startY), fill: at.marqueeFill, stroke: at.blue, strokeWidth: 1 / o.z }),
      u && u.points.length > 1 && /* @__PURE__ */ $(
        "polygon",
        {
          "data-canvas-lasso": "true",
          points: u.points.map((m) => `${m.x},${m.y}`).join(" "),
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
const Ac = 0.1, _c = 4, Ri = 14, Rr = { small: 7, medium: Ri, large: 28 }, Qe = { size: "medium", inkOnly: !0, wholeStroke: !1 }, Hc = 4, Bn = ["note", "card", "rect", "ellipse", "text", "image", "triangle", "diamond", "hexagon", "star", "frame"], Kc = ["sans", "serif", "mono", "gothic", "korean", "chosunmyjo", "hdhyundai", "custom"], Bc = /* @__PURE__ */ new Set([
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
]), jc = [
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
  return Bc.has(t.trim().toLowerCase());
}
function Gi(t) {
  const e = Qn(t);
  return e ? Ui(e) ? e : `"${e.replace(/"/g, '\\"')}"` : "";
}
function Rc(t) {
  return Qn(t).split(",").map((e) => e.trim()).filter(Boolean).map(Gi).filter(Boolean).join(", ");
}
function Vi(t) {
  return Qn(t).split(",").map((e) => e.trim().replace(/^["']|["']$/g, "")).filter(Boolean).join(", ").slice(0, 120);
}
function hn(t) {
  return t.split(",").map((e) => Qn(e).replace(/^["']|["']$/g, "")).filter(Boolean).filter((e) => !Ui(e));
}
const Wn = Array.from(/* @__PURE__ */ new Set([
  ...jc,
  ...hn(ge.sans.stack),
  ...hn(ge.serif.stack),
  ...hn(ge.mono.stack),
  ...hn(ge.gothic.stack),
  ...hn(ge.korean.stack)
]));
function Uc() {
  if (typeof document > "u" || !("fonts" in document) || typeof document.fonts.check != "function")
    return Wn;
  const t = Wn.filter((e) => {
    const n = Gi(e);
    return n ? document.fonts.check(`12px ${n}`) : !1;
  });
  return t.length > 0 ? t : Wn;
}
const Gc = {
  note: 14,
  card: 16,
  text: 20,
  rect: 14,
  ellipse: 14,
  frame: 13,
  arrow: 12
}, Vc = 24, qc = 28, qi = 720;
function oe(t) {
  return t.fontSize ?? Gc[t.type] ?? 14;
}
function Gt(t) {
  var e;
  if (!t.fontFamily) return ge.sans.stack;
  if (t.fontFamily === "custom") {
    let n = "";
    try {
      n = Vi(js(t.customFontFamily ?? ""));
    } catch {
    }
    return Rc(n) || ge.sans.stack;
  }
  return ((e = ge[t.fontFamily]) == null ? void 0 : e.stack) ?? ge.sans.stack;
}
function re(t) {
  return t.textAlign ? t.textAlign : ["note", "rect", "ellipse", "triangle", "diamond", "hexagon", "star"].includes(t.type) ? "center" : "left";
}
function Zc(t) {
  return t === "serif" || t === "mono" || t === "sans" || t === "custom" || t === "gothic" || t === "korean" || t === "chosunmyjo" || t === "hdhyundai" ? t : "sans";
}
function Jc(t) {
  var e, n, r;
  if ((e = t.html) != null && e.includes('<ul data-list-style="dash">')) return "dash";
  if ((n = t.html) != null && n.includes("<ul>")) return "bullet";
  if ((r = t.html) != null && r.includes("<ol>")) return "number";
}
function Qc(t, e) {
  return {
    w: Math.min(qi, Math.max(Vc, Math.ceil(t))),
    h: Math.max(qc, Math.ceil(e))
  };
}
function tl(t, e) {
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
  return n.remove(), Qc(r.width, r.height);
}
const Zi = 11;
function el(t, e, n, r, o) {
  const i = Math.max(1, r);
  if (e.width <= 0 || e.height <= 0 || t.trim() === "") return n;
  const a = (x) => {
    const u = o(t, e.width, x);
    return u.width <= e.width && u.height <= e.height;
  };
  if (a(n)) return n;
  if (!a(i)) return i;
  let s = i, p = n;
  for (; p - s > 0.5; ) {
    const x = (s + p) / 2;
    a(x) ? s = x : p = x;
  }
  return Math.floor(s * 10) / 10;
}
const nl = 200, Ln = /* @__PURE__ */ new Map();
function rl(t, e, n, r) {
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
  const a = Gt(t), s = t.html ? t.html : xe(t.text ?? "").replace(/\n/g, "<br>"), p = el(
    s,
    { width: n, height: r },
    e,
    Zi,
    (x, u, b) => rl(x, a, u, b)
  );
  return Ln.size >= nl && Ln.clear(), Ln.set(o, p), p;
}
const ol = /* @__PURE__ */ new Set(["note", "card", "text", "rect", "ellipse", "triangle", "diamond", "hexagon", "star", "frame", "arrow"]);
function il(t) {
  var e, n;
  return t.type === "draw" || t.type === "arrow" ? !1 : !!t.link || (t.votes ?? 0) > 0 || (((e = t.comments) == null ? void 0 : e.length) ?? 0) > 0 || (((n = t.tags) == null ? void 0 : n.length) ?? 0) > 0;
}
function al({
  visiblePaintOrder: t,
  selected: e,
  editingId: n,
  camera: r,
  shapeById: o,
  allShapes: i,
  peerCursors: a,
  hoveredShapeId: s,
  dotsEnabled: p,
  isDarkMode: x,
  renderEditor: u,
  renderShapeBody: b,
  setEditingId: h,
  onBendHandleDown: v,
  onOrthogonalSegmentHandleDown: m,
  onResizeHandleDown: w,
  onRotateHandleDown: d,
  onSelectionRotateHandleDown: c,
  onConnectHandleDown: l,
  onArrowEndpointDown: g
}) {
  return /* @__PURE__ */ B(_t, { children: [
    t.map((f, y) => {
      const k = { zIndex: y + 1, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` };
      if (f.type === "draw") return null;
      if (f.type === "arrow") {
        const M = ue(f, o, i), X = M.routing === "orthogonal" && M.pathPoints ? Kr(M.pathPoints) : M.routing === "curved" ? on(0.5, M.start, M.control, M.end) : { x: (M.start.x + M.end.x) / 2, y: (M.start.y + M.end.y) / 2 }, N = n === f.id, I = Zn(f), D = e.has(f.id), W = an(f).trim(), A = I || (D ? "관계 입력" : "");
        return !A && !N ? null : /* @__PURE__ */ $("div", { "data-canvas-paint-id": f.id, className: "absolute top-0 left-0 origin-top-left", style: k, children: /* @__PURE__ */ $("div", { "data-canvas-arrow-label-hit-area": !0, className: "absolute flex items-center justify-center", style: { left: X.x - 90, top: X.y - 18, width: 180, height: 36 }, onDoubleClick: (j) => {
          j.stopPropagation(), h(f.id);
        }, children: (A || N) && /* @__PURE__ */ $(
          "div",
          {
            "data-canvas-arrow-label": "true",
            "aria-label": W ? `관계 설명: ${W}` : "관계 설명 입력",
            title: N ? void 0 : W ? "더블클릭하여 관계 설명 편집" : "더블클릭하여 관계 입력",
            className: `px-3 py-1 rounded-full border-2 shadow-sm ${x ? "bg-slate-900 border-slate-600 text-slate-100" : "bg-white border-slate-300 text-slate-800"}`,
            style: {
              fontSize: oe(f),
              fontFamily: Gt(f),
              maxWidth: "100%",
              minWidth: N ? 120 / r.z : void 0,
              minHeight: N ? 28 / r.z : void 0,
              color: f.textColor
            },
            children: N ? u("text-center whitespace-nowrap") : /* @__PURE__ */ $("span", { dangerouslySetInnerHTML: { __html: A } }, "canvas-view")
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
          "data-canvas-list-kind": Jc(f),
          onDoubleClick: (M) => {
            M.stopPropagation(), !f.locked && ol.has(f.type) && h(f.id);
          },
          "data-canvas-x": f.x,
          "data-canvas-y": f.y,
          "data-canvas-width": f.w,
          "data-canvas-height": f.h,
          className: "absolute",
          style: { left: S.minX, top: S.minY, width: S.maxX - S.minX, height: S.maxY - S.minY, transform: f.rotation ? `rotate(${f.rotation}rad)` : void 0, transformOrigin: "center" },
          children: b(f)
        }
      ) }, f.id);
    }),
    e.size === 1 && t.filter((f) => f.type !== "draw" && f.type !== "arrow" && !f.locked && e.has(f.id)).map((f) => {
      const y = qt(f);
      return /* @__PURE__ */ $("div", { "data-canvas-selection-id": f.id, className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ B("div", { className: "absolute", style: { left: y.minX, top: y.minY, width: y.maxX - y.minX, height: y.maxY - y.minY, transform: f.rotation ? `rotate(${f.rotation}rad)` : void 0, transformOrigin: "center" }, children: [
        /* @__PURE__ */ $("div", { "data-canvas-selection-box": "true", className: "absolute -inset-0.5 pointer-events-none", style: { outline: `${2 / r.z}px solid ${at.blue}` } }),
        /* @__PURE__ */ B(_t, { children: [
          ["nw", "ne", "sw", "se"].map((k) => /* @__PURE__ */ $("div", { "data-canvas-resize-handle": k, onPointerDown: (C) => w(C, f, k), className: "absolute pointer-events-auto z-20 bg-white border-2 border-blue-600 rounded-sm", style: { width: 10 / r.z, height: 10 / r.z, cursor: `${k}-resize`, left: k.includes("w") ? -5 / r.z : void 0, right: k.includes("e") ? -5 / r.z : void 0, top: k.includes("n") ? -5 / r.z : void 0, bottom: k.includes("s") ? -5 / r.z : void 0 } }, k)),
          /* @__PURE__ */ $("div", { onPointerDown: (k) => d(k, f), "data-canvas-rotate-handle": "shape", title: "드래그해서 회전 (Shift로 15도 단위)", className: "absolute pointer-events-auto z-20 bg-blue-600 rounded-full", style: { width: 16 / r.z, height: 16 / r.z, left: "50%", marginLeft: -8 / r.z, top: -32 / r.z, cursor: "grab", touchAction: "none" } })
        ] })
      ] }) }, `selection-${f.id}`);
    }),
    (e.size > 1 || i.some((f) => f.type === "draw" && e.has(f.id))) && (() => {
      const f = i.filter((C) => e.has(C.id));
      if (f.length === 0) return null;
      const y = f.some((C) => !C.locked), k = f.reduce((C, S) => {
        const M = Xt(S);
        return {
          minX: Math.min(C.minX, M.minX),
          minY: Math.min(C.minY, M.minY),
          maxX: Math.max(C.maxX, M.maxX),
          maxY: Math.max(C.maxY, M.maxY)
        };
      }, Xt(f[0]));
      return /* @__PURE__ */ $("div", { "data-canvas-selection-group": "true", className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ $("div", { className: "absolute", style: { left: k.minX, top: k.minY, width: k.maxX - k.minX, height: k.maxY - k.minY, outline: `${2 / r.z}px solid ${at.blue}` }, children: y && /* @__PURE__ */ $("div", { "data-canvas-rotate-handle": "selection", onPointerDown: c, title: "드래그해서 회전 (Shift로 15도 단위)", className: "absolute pointer-events-auto bg-blue-600 rounded-full", style: { width: 16 / r.z, height: 16 / r.z, left: "50%", marginLeft: -8 / r.z, top: -32 / r.z, cursor: "grab", touchAction: "none" } }) }) });
    })(),
    p !== !1 && t.filter((f) => Bn.includes(f.type) && (e.has(f.id) || f.id === s || f.locked)).map((f) => {
      const y = qt(f), k = y.maxX - y.minX, C = y.maxY - y.minY, S = Math.min(40 / r.z, Math.max(16 / r.z, Math.min(k, C) * 0.6)), M = 10 / r.z;
      return /* @__PURE__ */ $("div", { className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ $("div", { className: "absolute", style: { left: y.minX, top: y.minY, width: k, height: C, transform: f.rotation ? `rotate(${f.rotation}rad)` : void 0, transformOrigin: "center" }, children: ["n", "s", "w", "e"].map((X) => {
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
      const y = ue(f, o, i), k = (C, S) => ({
        left: (C.x - r.x) * r.z - S / 2,
        top: (C.y - r.y) * r.z - S / 2
      });
      return /* @__PURE__ */ B(Q.Fragment, { children: [
        y.routing === "orthogonal" && y.pathPoints && y.pathPoints.length > 2 ? y.pathPoints.slice(0, -1).map((C, S) => {
          var N;
          const M = (N = y.pathPoints) == null ? void 0 : N[S + 1];
          if (!M) return null;
          const X = { x: (C.x + M.x) / 2, y: (C.y + M.y) / 2 };
          return /* @__PURE__ */ $("div", { "data-canvas-arrow-segment-handle": S, onPointerDown: (I) => m(I, f, S), title: "드래그해서 직각선 구간 이동", className: "absolute z-50 pointer-events-auto rounded-sm bg-white border-2 border-blue-600", style: { zIndex: t.length + 3, width: 12, height: 12, ...k(X, 12), cursor: C.x === M.x ? "ew-resize" : "ns-resize" } }, `segment-${S}`);
        }) : y.routing === "curved" && /* @__PURE__ */ $("div", { "data-canvas-arrow-bend-handle": !0, onPointerDown: (C) => v(C, f), title: "드래그해서 곡선 휘기", className: "absolute z-50 pointer-events-auto rounded-full bg-white border-2 border-blue-600", style: { zIndex: t.length + 3, width: 10, height: 10, left: (y.start.x + y.end.x) / 2 * r.z - r.x * r.z - 5, top: (y.start.y + y.end.y) / 2 * r.z - r.y * r.z - 10, cursor: "grab" } }),
        ["start", "end"].map((C) => {
          const S = C === "start" ? y.start : y.end;
          return /* @__PURE__ */ $("div", { "data-canvas-arrow-endpoint": C, onPointerDown: (M) => g(M, f, C), title: "드래그해서 끝점 이동 (노드 위에 놓으면 연결)", className: "absolute z-50 pointer-events-auto bg-white border-2 border-blue-600 rounded-full", style: { zIndex: t.length + 3, width: 12, height: 12, ...k(S, 12), cursor: "grab" } }, C);
        })
      ] }, `arrow-handles-${f.id}`);
    }),
    i.filter((f) => f.locked).map((f) => {
      const y = qt(f);
      return /* @__PURE__ */ $("div", { "data-canvas-lock-badge": f.id, title: "잠김", "aria-label": "잠긴 개체", className: "absolute pointer-events-none z-40", style: { zIndex: t.length + 4, left: (y.maxX - r.x) * r.z - 18, top: (y.minY - r.y) * r.z + 2 }, children: /* @__PURE__ */ B("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: x ? "#cbd5e1" : "#475569", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
        /* @__PURE__ */ $("rect", { x: "5", y: "11", width: "14", height: "9", rx: "2", fill: x ? "#1e293b" : "#fff" }),
        /* @__PURE__ */ $("path", { d: "M8 11V7a4 4 0 0 1 8 0v4" })
      ] }) }, `lock-badge-${f.id}`);
    }),
    t.filter(il).map((f) => {
      var W;
      const y = qt(f), k = f.votes ?? 0, C = ((W = f.comments) == null ? void 0 : W.length) ?? 0, S = f.tags ?? [], M = S.slice(0, 3), X = S.length - M.length, N = x ? at.slate600 : at.white, I = x ? at.white : at.slate600, D = {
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
      return /* @__PURE__ */ B(
        "div",
        {
          "data-canvas-shape-badges": f.id,
          className: "absolute z-40 flex items-center gap-1 pointer-events-none",
          style: {
            zIndex: t.length + 4,
            left: (y.maxX - r.x) * r.z - 6,
            top: (y.minY - r.y) * r.z + 6,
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
                onPointerDown: (A) => A.stopPropagation(),
                onClick: (A) => A.stopPropagation(),
                className: "pointer-events-auto flex items-center justify-center rounded-full shrink-0",
                style: { ...D, width: 22, justifyContent: "center", borderRadius: 999 },
                children: /* @__PURE__ */ B("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                  /* @__PURE__ */ $("path", { d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" }),
                  /* @__PURE__ */ $("path", { d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" })
                ] })
              }
            ),
            k > 0 && /* @__PURE__ */ B("span", { "data-canvas-votes-badge": "true", className: "flex items-center gap-0.5 rounded-full shrink-0", style: { ...D, padding: "0 7px" }, children: [
              /* @__PURE__ */ B("svg", { width: "11", height: "11", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: [
                /* @__PURE__ */ $("path", { d: "M7 10v12" }),
                /* @__PURE__ */ $("path", { d: "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" })
              ] }),
              k
            ] }),
            C > 0 && /* @__PURE__ */ B("span", { "data-canvas-comments-badge": "true", className: "flex items-center gap-0.5 rounded-full shrink-0", style: { ...D, padding: "0 7px" }, children: [
              /* @__PURE__ */ $("svg", { width: "11", height: "11", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ $("path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z" }) }),
              C
            ] }),
            M.map((A) => /* @__PURE__ */ $("span", { "data-canvas-tag-chip": "true", className: "rounded-full px-1.5 shrink-0", style: D, children: A }, A)),
            X > 0 && /* @__PURE__ */ B("span", { "data-canvas-tag-more": "true", className: "rounded-full px-1.5 shrink-0", style: D, children: [
              "+",
              X
            ] })
          ]
        },
        `meta-${f.id}`
      );
    }),
    a == null ? void 0 : a.map((f) => /* @__PURE__ */ B("div", { className: "absolute pointer-events-none z-40", style: { zIndex: t.length + 4, left: (f.x - r.x) * r.z, top: (f.y - r.y) * r.z, transform: "translate(-2px, -2px)" }, children: [
      /* @__PURE__ */ $("svg", { width: "20", height: "24", viewBox: "0 0 20 24", children: /* @__PURE__ */ $("path", { d: "M 1 1 L 1 18 L 6 13 L 9 20 L 12 19 L 9 12 L 15 12 Z", fill: f.color, stroke: at.white, strokeWidth: "1.5", strokeLinejoin: "round" }) }),
      /* @__PURE__ */ $("div", { className: "mt-1 px-1.5 py-0.5 rounded text-[11px] font-medium text-white whitespace-nowrap", style: { background: f.color }, children: f.name })
    ] }, f.id))
  ] });
}
function sl(t, e, n, r, o) {
  var C;
  const i = mt(null), [a, s] = dt({ width: 380, height: 260 });
  ye(() => {
    const S = i.current;
    if (!S) return;
    const M = () => {
      const N = Math.max(1, Math.ceil(S.getBoundingClientRect().width)), I = Math.max(1, Math.ceil(S.getBoundingClientRect().height));
      s((D) => D.width === N && D.height === I ? D : { width: N, height: I });
    };
    if (M(), typeof ResizeObserver > "u") return;
    const X = new ResizeObserver(M);
    return X.observe(S), () => X.disconnect();
  }, [t, n, e]);
  const p = a.width, x = a.height, u = e.reduce((S, M) => {
    const X = Xt(M);
    return {
      minX: Math.min(S.minX, X.minX),
      minY: Math.min(S.minY, X.minY),
      maxX: Math.max(S.maxX, X.maxX),
      maxY: Math.max(S.maxY, X.maxY)
    };
  }, Xt(t)), b = (u.minX - r.x) * r.z, h = (u.minY - r.y) * r.z, v = (u.maxX - r.x) * r.z, m = (u.maxY - r.y) * r.z, w = Math.max(8, o.width - p - 8), d = Math.max(8, o.height - x - 8), c = (S, M) => ({ left: Math.min(Math.max(8, S), w), top: Math.min(Math.max(8, M), d) }), l = [
    c((b + v) / 2 - p / 2, h - x - 12),
    c((b + v) / 2 - p / 2, m + 12),
    c((o.width - p) / 2, 12),
    c(b - p - 12, h + (m - h - x) / 2),
    c(v + 12, h + (m - h - x) / 2)
  ], g = n.map((S) => {
    const M = Xt(S);
    return { left: (M.minX - r.x) * r.z, top: (M.minY - r.y) * r.z, right: (M.maxX - r.x) * r.z, bottom: (M.maxY - r.y) * r.z };
  });
  if (t.type === "arrow") {
    const S = ue(t, new Map(n.map((I) => [I.id, I])), n), M = S.routing === "orthogonal" && S.pathPoints ? Kr(S.pathPoints) : { x: (S.start.x + S.end.x) / 2, y: (S.start.y + S.end.y) / 2 }, X = 180 * r.z, N = 36 * r.z;
    g.push({
      left: (M.x - r.x) * r.z - X / 2,
      top: (M.y - r.y) * r.z - N / 2,
      right: (M.x - r.x) * r.z + X / 2,
      bottom: (M.y - r.y) * r.z + N / 2
    });
  }
  const f = l[0], y = (S, M) => {
    const X = Math.max(0, Math.min(S.left + p, M.right) - Math.max(S.left, M.left)), N = Math.max(0, Math.min(S.top + x, M.bottom) - Math.max(S.top, M.top));
    return X * N;
  }, k = ((C = l.map((S) => ({
    candidate: S,
    overlap: g.reduce((M, X) => M + y(S, X), 0),
    distance: Math.hypot(S.left - f.left, S.top - f.top)
  })).sort((S, M) => S.overlap - M.overlap || S.distance - M.distance)[0]) == null ? void 0 : C.candidate) ?? f;
  return { inspectorRef: i, position: k };
}
function Ur(t) {
  var e;
  return t.type === "card" && ((e = t.category) == null ? void 0 : e.toLowerCase()) === "diagram";
}
function cl(t) {
  const e = t.type === "image" ? [] : ["color"];
  return t.type === "arrow" ? e.push("arrow") : t.type !== "image" && t.type !== "draw" && e.push("text"), e.push("arrange"), Ur(t) && e.push("diagram"), e;
}
function Ju(t) {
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
const ll = "#3b82f6";
function je(t, e, n) {
  return Math.min(n, Math.max(e, t));
}
function An(t) {
  return Math.round(je(t, 0, 255)).toString(16).padStart(2, "0");
}
function ul(t) {
  const e = t.trim().endsWith("%"), n = Number.parseFloat(t);
  return Number.isFinite(n) ? e ? n * 2.55 : n : 0;
}
function pn(t) {
  var i, a;
  const e = t.trim().toLowerCase(), n = (i = e.match(/^#([0-9a-f]{3,8})$/i)) == null ? void 0 : i[1];
  if (n)
    return n.length === 3 || n.length === 4 ? `#${n.slice(0, 3).split("").map((s) => `${s}${s}`).join("")}` : `#${n.slice(0, 6)}`;
  const r = (a = e.match(/^rgba?\(([^)]+)\)$/)) == null ? void 0 : a[1];
  if (r) {
    const s = r.split(/[,/\s]+/).filter(Boolean).slice(0, 3).map(ul);
    if (s.length === 3) return `#${s.map(An).join("")}`;
  }
  return {
    black: "#000000",
    blue: "#0000ff",
    green: "#008000",
    red: "#ff0000",
    white: "#ffffff",
    yellow: "#ffff00"
  }[e] ?? ll;
}
function Ho(t) {
  const e = pn(t).slice(1), n = Number.parseInt(e.slice(0, 2), 16) / 255, r = Number.parseInt(e.slice(2, 4), 16) / 255, o = Number.parseInt(e.slice(4, 6), 16) / 255, i = Math.max(n, r, o), a = Math.min(n, r, o), s = i - a;
  let p = 0;
  return s !== 0 && (i === n ? p = 60 * ((r - o) / s % 6) : i === r ? p = 60 * ((o - n) / s + 2) : p = 60 * ((n - r) / s + 4)), p < 0 && (p += 360), { hue: p, saturation: i === 0 ? 0 : s / i, value: i };
}
function Ko({ hue: t, saturation: e, value: n }) {
  const r = (t % 360 + 360) % 360, o = n * e, i = o * (1 - Math.abs(r / 60 % 2 - 1)), a = n - o;
  let s = 0, p = 0, x = 0;
  return r < 60 ? [s, p, x] = [o, i, 0] : r < 120 ? [s, p, x] = [i, o, 0] : r < 180 ? [s, p, x] = [0, o, i] : r < 240 ? [s, p, x] = [0, i, o] : r < 300 ? [s, p, x] = [i, 0, o] : [s, p, x] = [o, 0, i], `#${An((s + a) * 255)}${An((p + a) * 255)}${An((x + a) * 255)}`;
}
function dl(t, e) {
  return Math.abs(t.hue - e.hue) < 0.01 && Math.abs(t.saturation - e.saturation) < 1e-3 && Math.abs(t.value - e.value) < 1e-3;
}
function Qi({ value: t, onChange: e }) {
  const [n, r] = dt(() => Ho(t)), o = mt(null), i = mt(null), a = mt(null);
  At(() => {
    const l = Ho(t);
    r((g) => dl(g, l) ? g : l);
  }, [t]);
  const s = (l) => {
    r(l), e(Ko(l));
  }, p = (l) => {
    var C;
    const g = (C = o.current) == null ? void 0 : C.getBoundingClientRect();
    if (!g) return;
    const f = l.clientX - (g.left + g.width / 2), y = l.clientY - (g.top + g.height / 2), k = Math.atan2(y, f) * 180 / Math.PI + 90;
    s({ ...n, hue: (k + 360) % 360 });
  }, x = (l) => {
    var f;
    const g = (f = i.current) == null ? void 0 : f.getBoundingClientRect();
    g && s({
      ...n,
      saturation: je((l.clientX - g.left) / g.width, 0, 1),
      value: je(1 - (l.clientY - g.top) / g.height, 0, 1)
    });
  }, u = (l, g) => {
    var f, y;
    g.button !== 0 && g.pointerType !== "touch" || (g.preventDefault(), g.stopPropagation(), a.current = l, (y = (f = g.currentTarget).setPointerCapture) == null || y.call(f, g.pointerId), l === "hue" ? p(g) : x(g));
  }, b = (l) => {
    a.current && (l.preventDefault(), a.current === "hue" ? p(l) : x(l));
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
  }, d = Ko({ hue: n.hue, saturation: 1, value: 1 }), c = (l) => s({ ...n, hue: (n.hue + l + 360) % 360 });
  return /* @__PURE__ */ B("div", { className: "canvas-color-wheel", "data-canvas-color-wheel": !0, children: [
    /* @__PURE__ */ B(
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
        onPointerMove: b,
        onPointerUp: h,
        onKeyDown: (l) => {
          (l.key === "ArrowLeft" || l.key === "ArrowDown") && (l.preventDefault(), c(-1)), (l.key === "ArrowRight" || l.key === "ArrowUp") && (l.preventDefault(), c(1));
        },
        children: [
          /* @__PURE__ */ $("div", { className: "canvas-color-wheel-core", style: { background: t } }),
          /* @__PURE__ */ $("span", { className: "canvas-color-wheel-hue-marker", style: { left: w.left, top: w.top } })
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
        style: { backgroundColor: d },
        onPointerDown: (l) => u("sv", l),
        onPointerMove: b,
        onPointerUp: h,
        onKeyDown: (l) => {
          const g = l.shiftKey ? 0.1 : 0.02;
          l.key === "ArrowLeft" && (l.preventDefault(), s({ ...n, saturation: je(n.saturation - g, 0, 1) })), l.key === "ArrowRight" && (l.preventDefault(), s({ ...n, saturation: je(n.saturation + g, 0, 1) })), l.key === "ArrowDown" && (l.preventDefault(), s({ ...n, value: je(n.value - g, 0, 1) })), l.key === "ArrowUp" && (l.preventDefault(), s({ ...n, value: je(n.value + g, 0, 1) }));
        },
        children: /* @__PURE__ */ $("span", { className: "canvas-color-wheel-sv-marker", style: { left: `${n.saturation * 100}%`, top: `${(1 - n.value) * 100}%` } })
      }
    ),
    /* @__PURE__ */ B("div", { className: "canvas-color-wheel-value", "aria-live": "polite", children: [
      /* @__PURE__ */ $("span", { className: "canvas-color-wheel-preview", style: { background: t }, "aria-hidden": "true" }),
      /* @__PURE__ */ $("span", { children: pn(t).toUpperCase() })
    ] })
  ] });
}
function hl({ s: t, isDarkMode: e, editing: n, installedFontFamilies: r, patchSelected: o, applyFormat: i, applyList: a, applyCustomFontFamily: s }) {
  const p = oe(t), x = e ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100";
  return /* @__PURE__ */ B(_t, { children: [
    "      ",
    /* @__PURE__ */ B("div", { className: "flex flex-wrap items-center gap-2 pointer-events-none", children: [
      /* @__PURE__ */ $("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "텍스트" }),
      /* @__PURE__ */ B("label", { title: "글씨 색", className: "pointer-events-auto w-8 h-8 rounded-lg border relative overflow-hidden cursor-pointer flex items-center justify-center text-[11px] font-bold shadow-sm", style: { background: Le(t), color: at.white, mixBlendMode: "normal" }, children: [
        /* @__PURE__ */ $("span", { "aria-hidden": "true", children: "A" }),
        /* @__PURE__ */ $("input", { "data-canvas-control": "text-color", type: "color", "aria-label": "글씨 색", value: t.textColor ?? Le(t), onChange: (u) => o({ textColor: u.target.value }), className: "absolute inset-0 opacity-0 cursor-pointer" })
      ] }),
      /* @__PURE__ */ B("div", { className: `pointer-events-none flex items-center gap-0.5 px-1 rounded-lg border ${e ? "border-slate-700 bg-slate-950/60" : "border-slate-200 bg-slate-50"}`, children: [
        /* @__PURE__ */ $("span", { className: "px-1 text-[10px] font-medium opacity-60", children: "크기" }),
        /* @__PURE__ */ $("button", { type: "button", title: "글씨 작게", "aria-label": "글씨 작게", onClick: () => o({ fontSize: Math.max(8, p - 2) }), className: `pointer-events-auto w-7 h-7 rounded-md flex items-center justify-center ${x}`, children: /* @__PURE__ */ $(mi, { className: "w-3.5 h-3.5" }) }),
        /* @__PURE__ */ $("span", { className: "pointer-events-none w-8 text-center text-xs font-semibold tabular-nums", children: p }),
        /* @__PURE__ */ $("button", { type: "button", title: "글씨 크게", "aria-label": "글씨 크게", onClick: () => o({ fontSize: Math.min(96, p + 2) }), className: `pointer-events-auto w-7 h-7 rounded-md flex items-center justify-center ${x}`, children: /* @__PURE__ */ $(pi, { className: "w-3.5 h-3.5" }) })
      ] }),
      /* @__PURE__ */ B("label", { className: `pointer-events-auto relative flex items-center h-8 rounded-lg border ${e ? "bg-slate-950 border-slate-700" : "bg-white border-slate-200"}`, children: [
        /* @__PURE__ */ $("select", { title: "글꼴", "aria-label": "글꼴", value: t.fontFamily ?? "sans", onChange: (u) => {
          const b = Zc(u.target.value);
          o(b === "custom" ? { fontFamily: "custom", customFontFamily: t.customFontFamily } : { fontFamily: b, customFontFamily: void 0 });
        }, className: `h-full min-w-20 appearance-none bg-transparent rounded-lg text-xs font-medium pl-2 pr-7 outline-none ${e ? "text-slate-200" : "text-slate-700"}`, children: Kc.map((u) => /* @__PURE__ */ $("option", { value: u, className: e ? "bg-slate-900 text-slate-200" : "bg-white text-slate-800", children: ge[u].label }, u)) }),
        /* @__PURE__ */ $(as, { className: "pointer-events-none absolute right-1.5 w-3.5 h-3.5 opacity-60" })
      ] }),
      t.fontFamily === "custom" && /* @__PURE__ */ B(_t, { children: [
        /* @__PURE__ */ $("input", { type: "text", list: `canvas-font-families-${t.id}`, title: "폰트 직접입력", "aria-label": "폰트 직접입력", defaultValue: t.customFontFamily ?? "", onBlur: (u) => s(u.target.value), onChange: (u) => u.currentTarget.value && s(u.currentTarget.value), onKeyDown: (u) => {
          u.key === "Enter" && (u.preventDefault(), s(u.currentTarget.value));
        }, onDoubleClick: (u) => u.stopPropagation(), onPointerDown: (u) => u.stopPropagation(), placeholder: "Noto Sans KR", className: `pointer-events-auto h-8 w-44 rounded-lg border px-2 text-xs ${e ? "bg-slate-950 border-slate-700" : "bg-white border-slate-200"}` }),
        /* @__PURE__ */ $("datalist", { id: `canvas-font-families-${t.id}`, children: r.map((u) => /* @__PURE__ */ $("option", { value: u }, u)) })
      ] })
    ] }),
    /* @__PURE__ */ B("div", { className: `flex flex-wrap items-center gap-2 pt-1.5 border-t pointer-events-none ${e ? "border-slate-700" : "border-slate-100"}`, children: [
      /* @__PURE__ */ $("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "문단" }),
      /* @__PURE__ */ $("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [["left", xi, "왼쪽 정렬"], ["center", gi, "가운데 정렬"], ["right", vi, "오른쪽 정렬"]].map(([u, b, h]) => /* @__PURE__ */ $("button", { type: "button", "aria-label": h, title: h, onClick: () => o({ textAlign: u }), className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${re(t) === u ? "bg-blue-600 text-white shadow-sm" : x}`, children: /* @__PURE__ */ $(b, { className: "w-4 h-4" }) }, u)) }),
      n && /* @__PURE__ */ B(_t, { children: [
        /* @__PURE__ */ $("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "목록" }),
        /* @__PURE__ */ $("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [["bullet", ss, "글머리표 목록"], ["dash", null, "대시 목록"], ["number", cs, "번호 목록"]].map(([u, b, h]) => /* @__PURE__ */ $("button", { type: "button", onClick: () => a(u), "aria-label": h, title: h, className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${x}`, children: b ? /* @__PURE__ */ $(b, { className: "w-4 h-4" }) : /* @__PURE__ */ $("span", { className: "text-base leading-none", children: "–" }) }, u)) }),
        /* @__PURE__ */ $("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [{ cmd: "bold", Icon: ls, label: "굵게" }, { cmd: "italic", Icon: us, label: "기울임" }, { cmd: "underline", Icon: ds, label: "밑줄" }].map(({ cmd: u, Icon: b, label: h }) => /* @__PURE__ */ $("button", { type: "button", onClick: () => i(u), "aria-label": h, title: h, className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${x}`, children: /* @__PURE__ */ $(b, { className: "w-4 h-4" }) }, u)) })
      ] })
    ] })
  ] });
}
const fl = [2, 4, 6, 8], Bo = Math.PI / 12;
function ml(t) {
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
function jo(t) {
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
function Ro(t) {
  return t.type === "draw" || t.type === "arrow" || t.type === "frame" || t.type === "rect" || t.type === "ellipse" || t.type === "triangle" || t.type === "diamond" || t.type === "hexagon" || t.type === "star";
}
function pl({
  shape: t,
  selection: e,
  selectionActions: n,
  shapes: r,
  camera: o,
  canvasSize: i,
  isDarkMode: a,
  editing: s,
  showPalette: p,
  installedFontFamilies: x,
  setShowPalette: u,
  setActiveColor: b,
  patchSelected: h,
  applyFormat: v,
  applyList: m,
  applyCustomFontFamily: w,
  onClose: d
}) {
  var L;
  const c = a ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100", l = e.length > 1, g = e.some((T) => !!T.groupId), f = t.type === "draw", y = f || Ro(t) && !kr(t) ? "stroke" : kr(t) ? "fill" : "text", [k, C] = dt(y), [S, M] = dt("");
  ye(() => C(y), [y, t.id]);
  const X = k === "text" ? Le(t) : k === "stroke" ? t.strokeColor ?? (t.color ? Yt[t.color].border : at.ink) : rn(t);
  ye(() => M(pn(X).toUpperCase()), [X]);
  const N = pn(X), I = (T) => {
    h(f || k === "stroke" ? { strokeColor: T } : k === "text" ? { textColor: T } : { fillColor: T });
  }, D = (T) => {
    b(T), h(f || k === "stroke" ? { color: T, strokeColor: void 0 } : k === "text" ? { textColor: Yt[T].text } : { color: T, fillColor: void 0 }), u(!1);
  }, { inspectorRef: W, position: A } = sl(t, e, r, o, i), j = e.every(ml), tt = new Set(e.map(jo)).size === 1 ? jo(t) : void 0, ht = cl(t), ft = t.type === "image" ? "arrange" : t.type === "arrow" ? "arrow" : ht[0] ?? "color", [rt, st] = dt(ft);
  ye(() => {
    ht.includes(rt) || st(ft);
  }, [ft, ht, rt]);
  const pt = t.type === "arrow" && !!((L = t.orthogonalWaypoints) != null && L.length), _ = t.type === "arrow" ? t.arrowStart ?? "none" : "none", U = t.type === "arrow" ? t.arrowEnd ?? "arrow" : "arrow", F = (T, G, Y, H, et = H) => /* @__PURE__ */ $("button", { type: "button", title: H, "aria-label": et, onClick: Y, className: `h-7 min-w-9 px-2 rounded text-[11px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 ${G ? "bg-blue-600 text-white" : c}`, children: T }), q = (T, G = "") => /* @__PURE__ */ $("span", { className: `px-1 text-[10px] font-semibold tracking-wide opacity-60 ${G}`, children: T }), Z = (T, G, Y, H, et = !1) => /* @__PURE__ */ $(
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
  ), xt = { color: "색상", text: "텍스트", arrow: "선", arrange: "정렬", diagram: "Diagram" };
  return /* @__PURE__ */ B("div", { ref: W, "data-canvas-inspector": f ? "draw" : "text", className: `absolute z-40 pointer-events-auto flex flex-col gap-1.5 p-2 rounded-xl border shadow-xl backdrop-blur-sm max-w-[calc(100vw-2rem)] ${a ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-200 text-slate-700"}`, style: { left: A.left, top: A.top }, onPointerDown: (T) => {
    T.stopPropagation();
    const G = T.target instanceof Element ? T.target : null;
    G != null && G.closest("input, select, textarea") || T.preventDefault();
  }, onClick: (T) => T.stopPropagation(), children: [
    l ? /* @__PURE__ */ B("div", { className: "flex items-center gap-1 px-1 text-[11px] font-semibold opacity-70", children: [
      /* @__PURE__ */ B("span", { className: "flex-1", children: [
        e.length,
        "개 선택됨"
      ] }),
      d && /* @__PURE__ */ $("button", { type: "button", title: "설정 닫기", "aria-label": "설정 닫기", onClick: d, className: `w-10 h-10 rounded-lg flex items-center justify-center ${c}`, children: "×" })
    ] }) : /* @__PURE__ */ B("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ $("div", { className: "flex flex-wrap items-center gap-1 pointer-events-auto flex-1", role: "tablist", "aria-label": "선택 개체 도구 그룹", children: ht.map((T) => /* @__PURE__ */ $("button", { type: "button", role: "tab", "aria-selected": rt === T, onClick: () => st(T), className: `h-7 px-2.5 rounded-lg text-[11px] font-semibold transition-colors ${rt === T ? "bg-blue-600 text-white" : c}`, children: xt[T] }, T)) }),
      d && /* @__PURE__ */ $("button", { type: "button", title: "설정 닫기", "aria-label": "설정 닫기", onClick: d, className: `w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${c}`, children: "×" })
    ] }),
    /* @__PURE__ */ B("div", { className: "relative flex items-center gap-1.5 pointer-events-none", style: { display: l || rt === "color" ? void 0 : "none" }, children: [
      /* @__PURE__ */ $("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: f ? "그리기" : "색상" }),
      /* @__PURE__ */ $("button", { type: "button", title: f ? "그리기 무지개 컬러휠" : "무지개 컬러휠", "aria-label": f ? "그리기 무지개 컬러휠" : "무지개 컬러휠", onClick: () => u((T) => !T), className: `pointer-events-auto w-8 h-8 rounded-lg border flex items-center justify-center transition-colors ${a ? "border-slate-700 hover:bg-slate-800" : "border-slate-200 hover:bg-slate-50"}`, children: /* @__PURE__ */ $("span", { className: "canvas-color-wheel-trigger", "aria-hidden": "true", children: /* @__PURE__ */ $("span", { className: "canvas-color-wheel-trigger-dot", style: { background: N } }) }) }),
      p && /* @__PURE__ */ B("div", { "data-canvas-color-popover": !0, className: `pointer-events-auto absolute left-0 top-10 z-50 flex flex-col gap-2 p-2.5 rounded-xl border shadow-xl ${a ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`, children: [
        !f && /* @__PURE__ */ B("div", { className: "canvas-color-targets", role: "tablist", "aria-label": "세부 색상 대상", children: [
          kr(t) && /* @__PURE__ */ $("button", { type: "button", role: "tab", "aria-selected": k === "fill", onClick: () => C("fill"), className: k === "fill" ? "is-active" : "", children: "배경" }),
          Ro(t) && /* @__PURE__ */ $("button", { type: "button", role: "tab", "aria-selected": k === "stroke", onClick: () => C("stroke"), className: k === "stroke" ? "is-active" : "", children: "선" }),
          /* @__PURE__ */ $("button", { type: "button", role: "tab", "aria-selected": k === "text", onClick: () => C("text"), className: k === "text" ? "is-active" : "", children: "글씨" })
        ] }),
        /* @__PURE__ */ $("div", { className: "canvas-color-presets", "aria-label": "기본 색상", children: qn.map((T) => /* @__PURE__ */ $("button", { type: "button", title: Yt[T].label, "aria-label": `색 ${Yt[T].label}`, onClick: () => D(T), className: "canvas-color-preset", style: { background: Yt[T].bg, borderColor: Yt[T].border, outline: t.color === T && !t.fillColor && !t.strokeColor ? `2px solid ${at.blue}` : void 0, outlineOffset: 1 } }, T)) }),
        /* @__PURE__ */ $(Qi, { value: X, onChange: I }),
        /* @__PURE__ */ B("label", { className: "canvas-color-hex", children: [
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
              onBlur: () => M(pn(X).toUpperCase()),
              onPointerDown: (T) => T.stopPropagation(),
              className: "canvas-color-hex-input"
            }
          )
        ] })
      ] })
    ] }),
    !l && rt !== "color" && !f && /* @__PURE__ */ B(_t, { children: [
      rt === "text" && /* @__PURE__ */ $(hl, { s: t, isDarkMode: a, editing: s, installedFontFamilies: x, patchSelected: h, applyFormat: v, applyList: m, applyCustomFontFamily: w }),
      (rt === "arrange" && t.type === "card" || rt === "arrow" && t.type === "arrow") && /* @__PURE__ */ B("div", { className: `flex flex-wrap items-center gap-2 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
        t.type === "card" && /* @__PURE__ */ B(_t, { children: [
          /* @__PURE__ */ $("div", { className: `w-px h-6 ${a ? "bg-slate-700" : "bg-slate-200"}` }),
          /* @__PURE__ */ $("input", { type: "text", title: "카드 Type", "aria-label": "카드 Type", value: t.category ?? "", placeholder: "TYPE", onPointerDown: (T) => T.stopPropagation(), onChange: (T) => h({ category: T.target.value.toUpperCase() }), className: `h-7 w-24 rounded text-[11px] px-1.5 border uppercase ${a ? "bg-slate-950 border-slate-700 text-slate-200" : "bg-white border-slate-200 text-slate-700"}` })
        ] }),
        t.type === "arrow" && /* @__PURE__ */ B("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ B("div", { className: "flex items-center gap-1", children: [
            q("경로"),
            F("직선", (t.routing ?? "straight") === "straight", () => h({ routing: "straight", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직선"),
            F("직각", t.routing === "orthogonal", () => h({ routing: "orthogonal", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직각: 자동으로 장애물 회피"),
            F("곡선", (t.routing ?? "") === "curved", () => h({ routing: "curved", bend: t.bend || 60, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "곡선"),
            pt && F("자동", !1, () => h({ routing: "orthogonal", orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직각 경로를 자동으로 다시 계산")
          ] }),
          /* @__PURE__ */ B("div", { className: "flex items-center gap-1", children: [
            q("선"),
            F("—", (t.strokeStyle ?? "solid") === "solid", () => h({ strokeStyle: "solid" }), "실선"),
            F("- -", t.strokeStyle === "dashed", () => h({ strokeStyle: "dashed" }), "파선"),
            F("···", t.strokeStyle === "dotted", () => h({ strokeStyle: "dotted" }), "점선")
          ] }),
          /* @__PURE__ */ B("div", { className: "flex items-center gap-1", children: [
            q("시작"),
            F(_ === "none" ? "○" : _ === "dot" ? "●" : "◀", _ !== "none", () => h({ arrowStart: _ === "none" ? "arrow" : _ === "arrow" ? "dot" : "none" }), "시작점 표식", `시작점 표식: ${_ === "none" ? "없음" : _ === "dot" ? "점" : "화살표"}`)
          ] }),
          /* @__PURE__ */ B("div", { className: "flex items-center gap-1", children: [
            q("끝"),
            F(U === "none" ? "○" : U === "dot" ? "●" : "▶", U !== "none", () => h({ arrowEnd: U === "arrow" ? "dot" : U === "dot" ? "none" : "arrow" }), "끝점 표식", `끝점 표식: ${U === "none" ? "없음" : U === "dot" ? "점" : "화살표"}`)
          ] })
        ] })
      ] }),
      rt === "diagram" && /* @__PURE__ */ $("div", { className: `pt-1.5 border-t text-[11px] opacity-70 ${a ? "border-slate-700" : "border-slate-100"}`, children: "Mermaid 소스는 오른쪽 Diagram 편집기에서 수정할 수 있습니다." })
    ] }),
    (l || rt === "arrange") && /* @__PURE__ */ B("div", { className: "flex flex-wrap items-center gap-1 pointer-events-auto", children: [
      Z(ms, "맨 앞으로", () => n.reorderSelected("front"), !0),
      Z(ki, "앞으로", () => n.reorderSelected("forward"), !0),
      Z(Mi, "뒤로", () => n.reorderSelected("backward"), !0),
      Z(ps, "맨 뒤로", () => n.reorderSelected("back"), !0)
    ] }),
    j && (l || rt === "color" || rt === "arrow") && /* @__PURE__ */ B("div", { className: `flex flex-wrap items-center gap-1 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
      q("굵기"),
      fl.map((T) => /* @__PURE__ */ $(Q.Fragment, { children: F(String(T), tt === T, () => h({ strokeWidth: T }), `굵기 ${T}`) }, T))
    ] }),
    /* @__PURE__ */ B("div", { className: `canvas-selection-actions flex flex-wrap items-center gap-1 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
      q("선택", "canvas-selection-label"),
      /* @__PURE__ */ B("div", { className: "canvas-selection-action-buttons flex flex-wrap items-center gap-1 pointer-events-auto", children: [
        Z(yi, "그룹 (Ctrl+G)", n.group, l),
        Z(hs, "그룹 해제 (Ctrl+Shift+G)", n.ungroup, g),
        Z(fs, "복사 (Ctrl+C)", n.copySelected, !0),
        Z(xs, "붙여넣기 (Ctrl+V)", () => {
          n.pasteClipboard();
        }, !0),
        Z(Xr, "복제", n.duplicateSelected, !0),
        Z(bi, "잠금/잠금 해제 (⇧⌘L)", n.toggleLocked, !0),
        Z(gs, "왼쪽으로 15도 회전", () => n.rotateSelected(-Bo), !0),
        Z(Si, "오른쪽으로 15도 회전", () => n.rotateSelected(Bo), !0),
        Z(vs, "회전 초기화", () => n.rotateSelected(0), !0),
        Z(wi, "삭제 (Delete)", n.deleteSelected, !0, !0)
      ] })
    ] })
  ] });
}
const xl = [2, 4, 6, 8], gl = ["small", "medium", "large"], Uo = { small: "작게", medium: "보통", large: "크게" }, Tn = 28, Ut = 36, vl = [
  { tool: "draw", label: "펜", Icon: bs },
  { tool: "highlighter", label: "형광펜", Icon: ws },
  { tool: "eraser", label: "지우개", Icon: ks },
  { tool: "lasso", label: "올가미 선택", Icon: Ms }
], ea = "chois_canvas_strip_layout", Go = { orientation: "horizontal", position: null };
function yl() {
  try {
    const t = typeof window > "u" ? null : window.localStorage.getItem(ea);
    if (!t) return Go;
    const e = JSON.parse(t), n = e.orientation === "vertical" ? "vertical" : "horizontal", r = e.position && Number.isFinite(e.position.x) && Number.isFinite(e.position.y) ? { x: e.position.x, y: e.position.y } : null;
    return { orientation: n, position: r };
  } catch {
    return Go;
  }
}
function Vo(t) {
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
function bl(t) {
  return t === "draw" || t === "highlighter" || t === "eraser" || t === "lasso";
}
function Dr(t, e) {
  return { boxShadow: `0 0 0 2px ${e ? "#0f172a" : "#ffffff"}, 0 0 0 4px ${t}` };
}
function wl({
  tool: t,
  activeColor: e,
  customColor: n,
  onSelectCustomColor: r,
  drawStrokeWidth: o,
  drawInkStyle: i,
  objectSnapEnabled: a,
  onSelectInkStyle: s,
  onSelectObjectSnap: p,
  isDarkMode: x,
  onSelectColor: u,
  onSelectStrokeWidth: b,
  onSelectTool: h,
  eraserSettings: v,
  onSelectEraserSettings: m,
  holdToShape: w,
  onSelectHoldToShape: d
}) {
  const [c, l] = dt(null), [g, f] = dt(yl), y = mt(null), k = mt(null), C = bl(t), S = g.orientation === "vertical", M = (L) => {
    f(L), Vo(L);
  }, X = () => {
    const L = y.current, T = (L == null ? void 0 : L.offsetParent) ?? (L == null ? void 0 : L.parentElement);
    return !L || !T ? null : { wrapper: L.getBoundingClientRect(), container: T.getBoundingClientRect() };
  };
  ye(() => {
    if (!C || !g.position) return;
    const L = X();
    if (!L || L.container.width === 0) return;
    const T = Mr(g.position, L.wrapper, L.container);
    (T.x !== g.position.x || T.y !== g.position.y) && M({ ...g, position: T });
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
  }, D = (L) => {
    !k.current || k.current.pointerId !== L.pointerId || (k.current = null, f((T) => (Vo(T), T)));
  }, W = (L) => {
    const T = L.shiftKey ? 64 : 16, G = { ArrowLeft: [-T, 0], ArrowRight: [T, 0], ArrowUp: [0, -T], ArrowDown: [0, T] }[L.key];
    if (L.key === "Home") {
      L.preventDefault(), M({ ...g, position: null });
      return;
    }
    if (!G) return;
    const Y = X();
    if (!Y) return;
    L.preventDefault();
    const H = g.position ?? { x: Y.wrapper.left - Y.container.left, y: Y.wrapper.top - Y.container.top };
    M({ ...g, position: Mr({ x: H.x + G[0], y: H.y + G[1] }, Y.wrapper, Y.container) });
  };
  if (!C) return null;
  const A = g.position ? g.position.x > (typeof window > "u" ? 0 : window.innerWidth / 2) : !0, j = t === "draw" || t === "highlighter", z = t === "eraser", tt = n ?? Yt[e].border, ht = t === "highlighter", ft = j ? c : null, rt = (L) => l((T) => T === L ? null : L), st = x ? "bg-slate-900/90 border-slate-700 text-slate-200 shadow-slate-950/40" : "bg-white/90 border-slate-200 text-slate-700 shadow-slate-300/40", pt = x ? "hover:bg-slate-800 text-slate-300" : "hover:bg-slate-100 text-slate-700", _ = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500", U = /* @__PURE__ */ $(
    "span",
    {
      "aria-hidden": "true",
      style: { width: S ? 24 : 1, height: S ? 1 : 24, flex: "none", alignSelf: "center", background: x ? "#334155" : "#e2e8f0" }
    }
  ), F = (L, T, G = 0) => S ? { display: "grid", gridTemplateColumns: `repeat(${T}, auto)`, gap: L, padding: G, justifyContent: "center", flex: "none" } : { display: "flex", alignItems: "center", gap: L, padding: G, flex: "none" }, q = { background: "#2563eb", color: "#ffffff" }, Z = (L, T, G, Y) => /* @__PURE__ */ $(
    "button",
    {
      type: "button",
      "aria-label": L,
      "aria-pressed": T,
      title: Y,
      onClick: G,
      className: `rounded-lg px-2 py-1 text-xs font-semibold ${_} ${pt}`,
      style: { minHeight: Ut, whiteSpace: "nowrap", flex: "none", ...T ? q : {} },
      children: L
    },
    L
  ), xt = ht ? "형광펜 설정" : z ? "지우개 설정" : t === "lasso" ? "올가미 선택" : "펜 설정";
  return /* @__PURE__ */ B(
    "div",
    {
      ref: y,
      "data-canvas-pen-palette": "true",
      "data-canvas-pen-current-color": tt,
      "data-canvas-strip-orientation": g.orientation,
      "data-canvas-strip-moved": g.position ? "true" : void 0,
      className: `absolute z-40 pointer-events-auto${g.position ? "" : " top-4"}`,
      style: g.position ? { left: g.position.x, top: g.position.y, maxWidth: "calc(100% - 16px)", maxHeight: "calc(100% - 16px)", display: "flex", flexDirection: "column" } : S ? { right: 16, maxHeight: "calc(100% - 96px)", display: "flex", flexDirection: "column" } : { left: "50%", transform: "translateX(-50%)", maxWidth: "calc(100% - 32px)", maxHeight: "calc(100% - 96px)", display: "flex", flexDirection: "column" },
      onPointerDown: (L) => L.stopPropagation(),
      onClick: (L) => L.stopPropagation(),
      children: [
        /* @__PURE__ */ B(
          "div",
          {
            role: "toolbar",
            "aria-label": xt,
            "aria-orientation": g.orientation,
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
              /* @__PURE__ */ $("div", { style: F(0, 2), children: /* @__PURE__ */ $(
                "button",
                {
                  type: "button",
                  "aria-label": "필기 막대 이동",
                  title: "끌어서 옮기기 · 두 번 누르면 원래 자리 · 방향키로도 이동",
                  "data-canvas-strip-grip": "true",
                  onPointerDown: N,
                  onPointerMove: I,
                  onPointerUp: D,
                  onPointerCancel: D,
                  onDoubleClick: () => M({ ...g, position: null }),
                  onKeyDown: W,
                  className: `rounded-lg flex items-center justify-center ${_} ${pt}`,
                  style: { width: S ? Ut : 22, height: S ? 22 : Ut, flex: "none", cursor: "grab", touchAction: "none" },
                  children: /* @__PURE__ */ $(ys, { className: "w-4 h-4", "aria-hidden": "true", style: S ? { transform: "rotate(90deg)" } : void 0 })
                }
              ) }),
              h && /* @__PURE__ */ B(_t, { children: [
                /* @__PURE__ */ $("div", { role: "radiogroup", "aria-label": "필기 도구", style: F(2, 2), children: vl.map(({ tool: L, label: T, Icon: G }) => {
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
                      onClick: () => h(L),
                      className: `rounded-lg flex items-center justify-center ${_} ${pt}`,
                      style: { width: Ut, height: Ut, flex: "none", ...Y ? q : {} },
                      children: /* @__PURE__ */ $(G, { className: "w-4 h-4", "aria-hidden": "true" })
                    },
                    L
                  );
                }) }),
                U
              ] }),
              j && /* @__PURE__ */ B(_t, { children: [
                /* @__PURE__ */ B("div", { role: "radiogroup", "aria-label": "펜 색상 선택", style: F(6, 3, 4), children: [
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
                        className: `rounded-full ${_}`,
                        style: {
                          width: Tn,
                          height: Tn,
                          flex: "none",
                          backgroundColor: T.border,
                          border: `1px solid ${T.border}`,
                          ...G ? Dr(T.border, x) : {}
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
                      "aria-expanded": ft === "wheel",
                      title: "직접 색상 고르기",
                      "aria-label": "직접 색상",
                      "data-canvas-pen-custom-color": "true",
                      "data-selected": n ? "true" : void 0,
                      onClick: () => rt("wheel"),
                      className: `relative rounded-full ${_}`,
                      style: {
                        width: Tn,
                        height: Tn,
                        flex: "none",
                        background: "conic-gradient(#ef4444, #f59e0b, #eab308, #22c55e, #06b6d4, #3b82f6, #8b5cf6, #ec4899, #ef4444)",
                        ...n ? Dr(n, x) : {}
                      },
                      children: n && /* @__PURE__ */ $("span", { className: "absolute rounded-full border-2 border-white", style: { inset: 5, background: n } })
                    }
                  )
                ] }),
                U,
                /* @__PURE__ */ $("div", { role: "group", "aria-label": "두께", style: F(2, 2), children: xl.map((L) => {
                  const T = o === L;
                  return /* @__PURE__ */ $(
                    "button",
                    {
                      type: "button",
                      title: `두께 ${L}px`,
                      "aria-label": `두께 ${L}px`,
                      "aria-pressed": T,
                      onClick: () => b(L),
                      className: `rounded-lg flex items-center justify-center transition-colors ${_} ${T ? "bg-blue-600 text-white" : pt}`,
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
                U,
                /* @__PURE__ */ $(
                  "button",
                  {
                    type: "button",
                    "aria-label": "펜 설정 더 보기",
                    "aria-expanded": ft === "settings",
                    title: "보정 · 개체 정렬",
                    "data-canvas-pen-settings-toggle": "true",
                    onClick: () => rt("settings"),
                    className: `rounded-lg flex items-center justify-center ${_} ${pt}`,
                    style: { width: Ut, height: Ut, flex: "none", ...ft === "settings" ? q : {} },
                    children: /* @__PURE__ */ $(Ss, { className: "w-4 h-4", "aria-hidden": "true" })
                  }
                )
              ] }),
              z && v && m && /* @__PURE__ */ B(_t, { children: [
                /* @__PURE__ */ $("div", { role: "radiogroup", "aria-label": "지우개 크기", style: F(2, 1), children: gl.map((L) => {
                  const T = v.size === L, G = Math.round(Rr[L] * 0.8);
                  return /* @__PURE__ */ $(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": T,
                      "aria-label": `지우개 ${Uo[L]}`,
                      title: `지우개 ${Uo[L]}`,
                      onClick: () => m({ size: L }),
                      className: `rounded-lg flex items-center justify-center ${_} ${pt}`,
                      style: { width: Ut, height: Ut, flex: "none", ...T ? q : {} },
                      children: /* @__PURE__ */ $("span", { "aria-hidden": "true", style: { width: G, height: G, borderRadius: 999, border: "1.5px solid currentColor" } })
                    },
                    L
                  );
                }) }),
                U,
                Z(
                  "손글씨만",
                  v.inkOnly,
                  () => m({ inkOnly: !v.inkOnly }),
                  "켜면 메모지·도형·이미지는 지우지 않고 손글씨만 지웁니다"
                ),
                Z(
                  "획 전체",
                  v.wholeStroke,
                  () => m({ wholeStroke: !v.wholeStroke }),
                  "켜면 닿은 획을 통째로 지웁니다. 끄면 닿은 부분만 지웁니다"
                )
              ] }),
              t === "lasso" && /* @__PURE__ */ $("span", { className: "text-xs font-semibold", style: { whiteSpace: "nowrap", padding: S ? "2px 0" : "0 6px", flex: "none" }, children: "감싸서 선택" }),
              U,
              /* @__PURE__ */ $(
                "button",
                {
                  type: "button",
                  "aria-label": S ? "가로로 놓기" : "세로로 놓기",
                  title: S ? "필기 막대를 가로로" : "필기 막대를 세로로",
                  "data-canvas-strip-orientation-toggle": "true",
                  onClick: () => {
                    l(null), M({ ...g, orientation: S ? "horizontal" : "vertical" });
                  },
                  className: `rounded-lg flex items-center justify-center ${_} ${pt}`,
                  style: { width: Ut, height: Ut, flex: "none" },
                  children: /* @__PURE__ */ $(Si, { className: "w-4 h-4", "aria-hidden": "true" })
                }
              )
            ]
          }
        ),
        ft && /* @__PURE__ */ B(
          "div",
          {
            "data-canvas-pen-color-wheel": ft === "wheel" ? "true" : void 0,
            "data-canvas-pen-settings": ft === "settings" ? "true" : void 0,
            className: `border shadow-xl backdrop-blur-md ${st}`,
            style: {
              position: "absolute",
              // Below a horizontal strip; beside a vertical one, on the side with room.
              ...S ? A ? { top: 0, right: "calc(100% + 8px)" } : { top: 0, left: "calc(100% + 8px)" } : { top: "calc(100% + 8px)", left: "50%", transform: "translateX(-50%)" },
              padding: 10,
              borderRadius: 16,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8
            },
            children: [
              ft === "wheel" && r && /* @__PURE__ */ $(Qi, { value: tt, onChange: r }),
              ft === "settings" && /* @__PURE__ */ B(_t, { children: [
                /* @__PURE__ */ B("div", { role: "group", "aria-label": "새 획 보정", style: { display: "flex", gap: 2 }, children: [
                  Z("보정 끔", i === "raw", () => s("raw"), "새로 그리는 획에 적용 · Apple Pencil 필압 반영"),
                  Z("보정 켬", i === "smoothed", () => s("smoothed"), "새로 그리는 획에 적용")
                ] }),
                d && /* @__PURE__ */ B(
                  "button",
                  {
                    type: "button",
                    "aria-label": "멈추면 도형",
                    "aria-pressed": !!w,
                    title: "그리고 펜을 잠깐 멈추면 직선·원·사각형·삼각형으로 바꿉니다",
                    className: `rounded-lg px-2 py-1 text-xs font-semibold ${_} ${pt}`,
                    style: { minHeight: Ut, whiteSpace: "nowrap" },
                    onClick: () => d(!w),
                    children: [
                      "멈추면 도형 ",
                      w ? "켬" : "끔"
                    ]
                  }
                ),
                /* @__PURE__ */ B(
                  "button",
                  {
                    type: "button",
                    "aria-label": "개체 정렬",
                    "aria-pressed": a,
                    title: "개체 이동 시 주변 개체에 자동 정렬",
                    className: `rounded-lg px-2 py-1 text-xs font-semibold ${_} ${pt}`,
                    style: { minHeight: Ut, whiteSpace: "nowrap" },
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
const kl = {
  note: !0,
  card: !0,
  text: !0,
  rect: !0,
  ellipse: !0,
  triangle: !0,
  diamond: !0,
  hexagon: !0,
  star: !0
}, Ml = 80, na = 0.5;
function tr(t) {
  return kl[t] === !0;
}
function jn(t) {
  return {
    minX: Math.min(t.x, t.x + t.w),
    minY: Math.min(t.y, t.y + t.h),
    maxX: Math.max(t.x, t.x + t.w),
    maxY: Math.max(t.y, t.y + t.h)
  };
}
function Sl(t, e) {
  const n = new Map(t.map((o) => [o.id, o])), r = [];
  for (const o of t) {
    if (o.type !== "arrow" || o.fromId !== e || typeof o.toId != "string" || o.toId === e) continue;
    const i = n.get(o.toId);
    i && tr(i.type) && !r.includes(i) && r.push(i);
  }
  return r;
}
function $l(t, e) {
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
    const s = o.find((p) => e.x < p.maxX && e.x + n.w > p.minX && i < p.maxY + r && i + n.h > p.minY - r);
    if (!s) break;
    i = s.maxY + r;
  }
  return { x: e.x, y: i };
}
function oa(t, e, n) {
  const r = jn(e), o = n ?? { w: r.maxX - r.minX, h: r.maxY - r.minY }, i = o.h * na, a = r.maxX + Ml, s = Sl(t, e.id).map(jn), p = s.length === 0 ? r.minY : Math.max(...s.map((x) => x.maxY)) + i;
  return ra(t, { x: a, y: p }, o, i);
}
function Cl(t, e) {
  const n = jn(e), r = { w: n.maxX - n.minX, h: n.maxY - n.minY }, o = $l(t, e.id);
  if (o) return { placement: oa(t, o, r), parent: o };
  const i = r.h * na;
  return { placement: ra(t, { x: n.minX, y: n.maxY + i }, r, i), parent: null };
}
function Gr(t, e, n) {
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
function Vr(t, e, n) {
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
function Il(t, e, n) {
  const r = Gr(e, oa(t, e), n());
  return { additions: [r, Vr(e.id, r.id, n())], nodeId: r.id };
}
function zl(t, e, n) {
  const { placement: r, parent: o } = Cl(t, e), i = Gr(e, r, n());
  return { additions: o ? [i, Vr(o.id, i.id, n())] : [i], nodeId: i.id };
}
const qo = 12, He = 8;
function Xl(t, e, n) {
  const r = (t.minX + t.maxX) / 2, o = t.minY - qo - n.height, i = o >= He ? "above" : "below", a = i === "above" ? o : t.maxY + qo, s = Math.max(He, e.width - n.width - He), p = Math.max(He, e.height - n.height - He);
  return {
    placement: i,
    left: Math.min(Math.max(He, r - n.width / 2), s),
    top: Math.min(Math.max(He, a), p)
  };
}
function Yl(t, e) {
  let n = "";
  for (const r of t) {
    if (n.length + r.length > e) break;
    n += r;
  }
  return n;
}
const Nl = [2, 4, 6, 8], Pl = {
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
function El(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function Zo(t) {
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
      return El(t);
  }
}
const Jo = [
  { mode: "left", Icon: $s, label: "왼쪽 맞춤" },
  { mode: "center", Icon: $i, label: "가운데 맞춤" },
  { mode: "right", Icon: Cs, label: "오른쪽 맞춤" },
  { mode: "top", Icon: Is, label: "위쪽 맞춤" },
  { mode: "middle", Icon: zs, label: "중간 맞춤" },
  { mode: "bottom", Icon: Xs, label: "아래쪽 맞춤" }
], Ll = [
  { mode: "horizontal", Icon: Ys, label: "가로 간격 같게" },
  { mode: "vertical", Icon: Ns, label: "세로 간격 같게" }
];
function Tl({
  selection: t,
  selectionActions: e,
  camera: n,
  canvasSize: r,
  isDarkMode: o,
  setActiveColor: i,
  patchSelected: a,
  onOpenInspector: s,
  onConvertInk: p,
  convertingInk: x,
  onSaveImage: u,
  savingImage: b,
  onCopyImage: h,
  addMindMapChild: v,
  addMindMapSibling: m,
  currentUserName: w
}) {
  var sn, jt, Tt;
  const d = mt(null), [c, l] = dt({ width: 320, height: 44 });
  ye(() => {
    const P = d.current;
    if (!P) return;
    const ot = () => {
      const te = P.getBoundingClientRect(), le = Math.max(1, Math.ceil(te.width)), Se = Math.max(1, Math.ceil(te.height));
      l((We) => We.width === le && We.height === Se ? We : { width: le, height: Se });
    };
    if (ot(), typeof ResizeObserver > "u") return;
    const bt = new ResizeObserver(ot);
    return bt.observe(P), () => bt.disconnect();
  }, [t]);
  const g = t.every((P) => !!P.locked), f = t.every((P) => P.type === "draw"), y = t.length === 1 ? t[0] : null, k = t.length > 1, C = t.filter((P) => !P.locked), S = C.length >= 2, M = new Set(C.map((P) => P.groupId ?? P.id)).size >= 3, X = y !== null && Pl[y.type] === !0, N = y !== null && !y.locked && tr(y.type), I = y !== null && !y.locked && y.type !== "draw" && y.type !== "arrow" ? y : null, D = t.every(Zo), W = t.reduce(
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
  ), A = {
    minX: (W.minX - n.x) * n.z,
    minY: (W.minY - n.y) * n.z,
    maxX: (W.maxX - n.x) * n.z,
    maxY: (W.maxY - n.y) * n.z
  }, j = Xl(A, r, c), [z, tt] = dt(!1), [ht, ft] = dt(!1), [rt, st] = dt(null), [pt, _] = dt(""), [U, F] = dt(null), [q, Z] = dt(""), [xt, L] = dt(""), [T, G] = dt(null), Y = t.map((P) => P.id).join("\0");
  ye(() => {
    tt(!1), ft(!1), st(null), Z(""), L(""), _(""), F(null), G(null);
  }, [Y]);
  const H = (P) => {
    P === "link" && (_((I == null ? void 0 : I.link) ?? ""), F(null)), G(null), st((ot) => ot === P ? null : P);
  }, et = (P) => P.key === "Enter" && !P.nativeEvent.isComposing && P.keyCode !== 229, nt = () => {
    try {
      const P = wo(pt);
      a({ link: P }), F(null), st(null);
    } catch {
      F("http 또는 https 주소만 저장할 수 있어요.");
    }
  }, Ct = () => {
    const P = I == null ? void 0 : I.link;
    if (!P) return;
    let ot;
    try {
      ot = wo(P);
    } catch {
      F("열 수 없는 주소예요.");
      return;
    }
    window.open(ot, "_blank", "noopener,noreferrer");
  }, yt = () => {
    const P = q.trim().normalize("NFC"), ot = (I == null ? void 0 : I.tags) ?? [];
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
    const P = xt.trim();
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
          author: w ? Yl(w, ne.commentAuthorLength) : void 0
        }]
      }), L("");
    }
  }, lt = (P) => {
    const ot = ((I == null ? void 0 : I.comments) ?? []).filter((bt) => bt.id !== P);
    a({ comments: ot.length > 0 ? ot : void 0 });
  }, Ft = (P) => {
    const ot = new Date(P);
    if (Number.isNaN(ot.getTime())) return P;
    const bt = String(ot.getMonth() + 1).padStart(2, "0"), te = String(ot.getDate()).padStart(2, "0"), le = String(ot.getHours()).padStart(2, "0"), Se = String(ot.getMinutes()).padStart(2, "0");
    return `${bt}.${te} ${le}:${Se}`;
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
  ), Mt = (P, ot, bt, te = !1, le = !1) => /* @__PURE__ */ $(
    "button",
    {
      type: "button",
      title: ot,
      "aria-label": ot,
      disabled: le,
      onClick: bt,
      className: `h-10 min-w-10 px-2 rounded-lg text-[11px] font-bold transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${te ? "bg-blue-600 text-white" : Ot}`,
      children: P
    },
    `${ot}-${P}`
  ), Zt = (P) => {
    i(P), a(f ? { color: P, strokeColor: void 0 } : { color: P, fillColor: void 0 }), tt(!1);
  }, ie = new Set(t.map((P) => (f ? P.strokeColor : P.fillColor) ? null : P.color ?? null)), V = ie.size === 1 ? [...ie][0] : null, J = f ? wn(t[0]) : rn(t[0]), St = y ? oe(y) : 14, It = (y == null ? void 0 : y.type) === "arrow" ? y : null, Lt = It ? It.arrowStart ?? "none" : "none", Bt = It ? It.arrowEnd ?? "arrow" : "arrow", Ht = (It == null ? void 0 : It.routing) ?? "straight", ke = new Set(t.filter(Zo).map((P) => P.strokeWidth)), zt = ke.size === 1 ? [...ke][0] : void 0, Jt = /* @__PURE__ */ B("div", { className: "relative", children: [
    /* @__PURE__ */ $(
      "button",
      {
        type: "button",
        title: "색상",
        "aria-label": "색상",
        disabled: g,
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
    z && !g && /* @__PURE__ */ $(
      "div",
      {
        "data-canvas-color-popover": !0,
        className: `absolute left-0 z-50 p-2 rounded-xl border shadow-xl ${o ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`,
        style: { top: j.placement === "above" ? "100%" : void 0, bottom: j.placement === "below" ? "100%" : void 0 },
        children: /* @__PURE__ */ $("div", { className: "canvas-color-presets", "aria-label": "기본 색상", style: { width: 180 }, children: qn.map((P) => {
          const ot = V === P;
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
                ...ot ? Dr(Yt[P].border, o) : {}
              }
            },
            P
          );
        }) })
      }
    )
  ] }), Vt = S && /* @__PURE__ */ B("div", { className: "relative", children: [
    /* @__PURE__ */ $(
      "button",
      {
        type: "button",
        title: "정렬",
        "aria-label": "정렬",
        onClick: () => ft((P) => !P),
        className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${Ot}`,
        children: /* @__PURE__ */ $($i, { className: "w-4 h-4" })
      }
    ),
    ht && /* @__PURE__ */ $(
      "div",
      {
        "data-canvas-align-popover": !0,
        className: `absolute left-0 z-50 p-2 rounded-xl border shadow-xl ${o ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`,
        style: { top: j.placement === "above" ? "100%" : void 0, bottom: j.placement === "below" ? "100%" : void 0 },
        children: /* @__PURE__ */ B("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: [
          /* @__PURE__ */ $("div", { style: { display: "flex", gap: 4 }, children: Jo.slice(0, 3).map(({ mode: P, Icon: ot, label: bt }) => /* @__PURE__ */ $(
            "button",
            {
              type: "button",
              title: bt,
              "aria-label": bt,
              onClick: () => {
                e.alignSelected(P), ft(!1);
              },
              className: `w-8 h-8 rounded-md flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${Ot}`,
              children: /* @__PURE__ */ $(ot, { className: "w-4 h-4" })
            },
            P
          )) }),
          /* @__PURE__ */ $("div", { style: { display: "flex", gap: 4 }, children: Jo.slice(3).map(({ mode: P, Icon: ot, label: bt }) => /* @__PURE__ */ $(
            "button",
            {
              type: "button",
              title: bt,
              "aria-label": bt,
              onClick: () => {
                e.alignSelected(P), ft(!1);
              },
              className: `w-8 h-8 rounded-md flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${Ot}`,
              children: /* @__PURE__ */ $(ot, { className: "w-4 h-4" })
            },
            P
          )) }),
          /* @__PURE__ */ $("div", { style: { display: "flex", gap: 4 }, children: Ll.map(({ mode: P, Icon: ot, label: bt }) => /* @__PURE__ */ $(
            "button",
            {
              type: "button",
              title: bt,
              "aria-label": bt,
              disabled: !M,
              onClick: () => {
                e.distributeSelected(P), ft(!1);
              },
              className: `w-8 h-8 rounded-md flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${Ot}`,
              children: /* @__PURE__ */ $(ot, { className: "w-4 h-4" })
            },
            P
          )) })
        ] })
      }
    )
  ] }), ae = D && /* @__PURE__ */ $(_t, { children: Nl.map((P) => Mt(
    String(P),
    `굵기 ${P}`,
    () => a({ strokeWidth: P }),
    zt === P,
    g
  )) }), Ce = `absolute z-50 p-2 rounded-xl border shadow-xl ${o ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`, Ie = (P) => ({
    top: j.placement === "above" ? "100%" : void 0,
    bottom: j.placement === "below" ? "100%" : void 0,
    ...P === "right" ? { right: 0 } : { left: 0 }
  }), de = (P) => {
    P.key === "Escape" && (P.stopPropagation(), st(null));
  }, Me = {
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
  }, Fe = I && /* @__PURE__ */ B("div", { className: "relative", children: [
    kt("링크", () => H("link"), Ps),
    rt === "link" && /* @__PURE__ */ B("div", { "data-canvas-link-popover": !0, role: "dialog", "aria-label": "링크", className: `${Ce} w-56`, style: Ie("left"), onKeyDown: de, children: [
      /* @__PURE__ */ $(
        "input",
        {
          "data-canvas-link-input": !0,
          type: "url",
          autoFocus: !0,
          maxLength: ne.linkLength,
          value: pt,
          placeholder: "https://example.com",
          "aria-label": "링크 주소",
          onChange: (P) => _(P.target.value),
          onKeyDown: (P) => {
            et(P) && nt();
          },
          style: Me
        }
      ),
      U && /* @__PURE__ */ $("div", { role: "alert", className: "text-[11px] text-rose-500 mt-1", children: U }),
      /* @__PURE__ */ B("div", { className: "flex gap-1 mt-2", children: [
        /* @__PURE__ */ $("button", { "data-canvas-link-save": !0, type: "button", onClick: nt, style: Qt, children: "저장" }),
        /* @__PURE__ */ $("button", { "data-canvas-link-open": !0, type: "button", disabled: !I.link, onClick: Ct, style: { ...Qt, opacity: I.link ? 1 : 0.4 }, children: "열기" }),
        /* @__PURE__ */ $("button", { "data-canvas-link-delete": !0, type: "button", disabled: !I.link, onClick: () => {
          a({ link: void 0 }), st(null);
        }, style: { ...Qt, opacity: I.link ? 1 : 0.4 }, children: "삭제" })
      ] })
    ] })
  ] }), Ue = I && /* @__PURE__ */ B("div", { className: "relative", children: [
    kt("태그", () => H("tags"), Es),
    rt === "tags" && /* @__PURE__ */ B("div", { "data-canvas-tags-popover": !0, role: "dialog", "aria-label": "태그", className: `${Ce} w-56`, style: Ie("left"), onKeyDown: de, children: [
      (((sn = I.tags) == null ? void 0 : sn.length) ?? 0) > 0 && /* @__PURE__ */ $("div", { className: "flex flex-wrap gap-1 mb-2", children: I.tags.map((P) => /* @__PURE__ */ B("span", { className: "flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px]", style: { background: o ? "#334155" : "#e2e8f0", color: o ? "#e2e8f0" : "#0f172a" }, children: [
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
          value: q,
          placeholder: "태그 입력 후 Enter",
          "aria-label": "태그 입력",
          onChange: (P) => Z(P.target.value),
          onKeyDown: (P) => {
            et(P) && yt();
          },
          style: Me
        }
      ),
      T && /* @__PURE__ */ $("div", { role: "status", className: "text-[11px] text-rose-500 mt-1", children: T })
    ] })
  ] }), he = I && /* @__PURE__ */ B("div", { className: "relative", children: [
    kt("투표", () => H("votes"), Ls),
    rt === "votes" && /* @__PURE__ */ B("div", { "data-canvas-votes-popover": !0, role: "dialog", "aria-label": "투표", className: `${Ce} flex items-center gap-2`, style: Ie("right"), onKeyDown: de, children: [
      /* @__PURE__ */ $("button", { "data-canvas-vote-minus": !0, type: "button", "aria-label": "투표 줄이기", onClick: () => {
        (I.votes ?? 0) > 0 && a({ votes: (I.votes ?? 0) - 1 });
      }, style: Qt, children: /* @__PURE__ */ $(mi, { className: "w-4 h-4" }) }),
      /* @__PURE__ */ $("span", { "data-canvas-votes-count": "true", role: "status", "aria-live": "polite", "aria-label": `투표 ${I.votes ?? 0}표`, className: "min-w-6 text-center text-sm font-bold tabular-nums", children: I.votes ?? 0 }),
      /* @__PURE__ */ $("button", { "data-canvas-vote-plus": !0, type: "button", "aria-label": "투표 늘리기", onClick: () => {
        (I.votes ?? 0) < ne.votes && a({ votes: (I.votes ?? 0) + 1 });
      }, style: Qt, children: /* @__PURE__ */ $(pi, { className: "w-4 h-4" }) })
    ] })
  ] }), Oe = I && /* @__PURE__ */ B("div", { className: "relative", children: [
    kt("댓글", () => H("comments"), Ts),
    rt === "comments" && /* @__PURE__ */ B("div", { "data-canvas-comments-popover": !0, role: "dialog", "aria-label": "댓글", className: `${Ce} w-64`, style: Ie("right"), onKeyDown: de, children: [
      /* @__PURE__ */ B("div", { className: "max-h-48 overflow-y-auto flex flex-col gap-2", children: [
        (((jt = I.comments) == null ? void 0 : jt.length) ?? 0) === 0 && /* @__PURE__ */ $("div", { className: "text-[11px] opacity-60", children: "아직 댓글이 없어요." }),
        (Tt = I.comments) == null ? void 0 : Tt.map((P) => /* @__PURE__ */ B("div", { "data-canvas-comment": "true", className: "rounded-lg p-2", style: { background: o ? "rgba(148,163,184,0.15)" : "#f1f5f9" }, children: [
          /* @__PURE__ */ B("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ $("span", { className: "text-[11px] font-bold", children: P.author || "익명" }),
            /* @__PURE__ */ $("span", { className: "text-[10px] opacity-60", children: Ft(P.createdAt) })
          ] }),
          /* @__PURE__ */ $("div", { className: "text-xs whitespace-pre-wrap break-words mt-0.5", children: P.text }),
          /* @__PURE__ */ $("button", { type: "button", "aria-label": `${P.author || "익명"} ${Ft(P.createdAt)} 댓글 삭제`, onClick: () => lt(P.id), className: "text-[10px] underline opacity-60 hover:opacity-100 mt-1", style: { cursor: "pointer" }, children: "삭제" })
        ] }, P.id))
      ] }),
      /* @__PURE__ */ B("div", { className: "flex gap-1 mt-2", children: [
        /* @__PURE__ */ $(
          "input",
          {
            "data-canvas-comment-input": !0,
            type: "text",
            autoFocus: !0,
            maxLength: ne.commentLength,
            value: xt,
            placeholder: "댓글 입력",
            "aria-label": "댓글 입력",
            onChange: (P) => L(P.target.value),
            onKeyDown: (P) => {
              et(P) && $t();
            },
            style: Me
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
      ref: d,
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
      children: g ? /* @__PURE__ */ B(_t, { children: [
        kt("잠금 해제", e.toggleLocked, yo),
        Jt,
        kt("복제", () => {
        }, Xr, { disabled: !0 }),
        kt("자세한 설정", () => {
        }, bo, { disabled: !0 })
      ] }) : /* @__PURE__ */ B(_t, { children: [
        Jt,
        Vt,
        X && /* @__PURE__ */ B(_t, { children: [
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
              className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${re(y) === P ? "bg-blue-600 text-white" : Ot}`,
              children: /* @__PURE__ */ $(ot, { className: "w-4 h-4" })
            },
            P
          ))
        ] }),
        N && /* @__PURE__ */ B(_t, { children: [
          kt("하위 가지 추가 (Alt+→)", v, Ds),
          kt("같은 단계 추가 (Alt+↓)", m, Fs)
        ] }),
        It && /* @__PURE__ */ B(_t, { children: [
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
            Bt === "none" ? "○" : Bt === "dot" ? "●" : "▶",
            "끝점 표식",
            () => a({ arrowEnd: Bt === "arrow" ? "dot" : Bt === "dot" ? "none" : "arrow" }),
            Bt !== "none"
          )
        ] }),
        ae,
        I && /* @__PURE__ */ B(_t, { children: [
          Fe,
          Ue,
          he,
          Oe
        ] }),
        p && t.length > 0 && t.every((P) => P.type === "draw") && kt(x ? "글자로 변환 중…" : "글자로 변환", p, Os, { disabled: x }),
        kt(g ? "잠금 해제" : "잠금", e.toggleLocked, g ? yo : bi),
        kt("복제", e.duplicateSelected, Xr),
        u && kt(b ? "이미지 만드는 중…" : "이미지로 저장", u, Ws, { disabled: b }),
        h && kt("이미지로 복사", h, As),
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
        kt("자세한 설정", s, bo)
      ] })
    }
  );
}
function Dl({ isDarkMode: t, onExit: e }) {
  return /* @__PURE__ */ B(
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
        /* @__PURE__ */ $(_s, { "aria-hidden": "true", className: "h-4 w-4" }),
        /* @__PURE__ */ $("span", { children: "펜 모드 종료" })
      ]
    }
  );
}
function Sr(t) {
  const e = t.closest("[data-canvas-board-id]");
  return (e == null ? void 0 : e.getAttribute("data-canvas-pen-mode")) === "true" || ["draw", "highlighter", "eraser"].includes((e == null ? void 0 : e.getAttribute("data-canvas-active-tool")) ?? "");
}
function Fl({ category: t, onCommit: e }) {
  const [n, r] = dt(!1), o = mt(null);
  return At(() => {
    var i;
    n && ((i = o.current) == null || i.focus());
  }, [n]), /* @__PURE__ */ B(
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
function Ol({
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
  const x = "canvas-rich-text w-full h-full outline-none whitespace-pre-wrap break-words overflow-hidden", u = (h, v) => /* @__PURE__ */ $(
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
      className: `${x} ${h}`,
      style: v
    },
    "canvas-editor"
  );
  return { renderEditor: u, renderShapeBody: (h) => {
    const v = Yt[h.color ?? "blue"], m = e === h.id, w = Zn(h);
    if (h.type === "frame") {
      const k = h.strokeWidth ?? 2;
      return /* @__PURE__ */ $(
        "div",
        {
          "data-canvas-stroke-width": k,
          className: "w-full h-full rounded",
          style: { border: `${k / t.z}px solid ${n ? at.slate600 : at.slate400}` },
          children: /* @__PURE__ */ $(
            "div",
            {
              "data-canvas-frame-label": h.id,
              className: "absolute font-semibold",
              style: {
                top: -22 / t.z,
                left: 0,
                fontSize: 13 / t.z,
                color: n ? at.slate400 : at.muted
              },
              children: m ? u("", { fontSize: 13 / t.z }) : an(h) || "프레임"
            }
          )
        }
      );
    }
    if (h.type === "note") {
      const k = Ji(h);
      return /* @__PURE__ */ $(
        "div",
        {
          className: "w-full h-full flex items-center p-3",
          style: {
            background: rn(h),
            color: v.text,
            borderRadius: 2,
            boxShadow: `0 ${3 / t.z}px ${10 / t.z}px rgba(15,23,42,0.18)`
          },
          children: m ? u("font-medium", { color: Le(h), fontSize: k, fontFamily: Gt(h), textAlign: re(h) }) : w ? /* @__PURE__ */ $("div", { "data-canvas-text-view": !0, className: "canvas-rich-text w-full font-medium whitespace-pre-wrap break-words overflow-hidden", style: { maxHeight: "100%", color: Le(h), fontSize: k, fontFamily: Gt(h), textAlign: re(h) }, dangerouslySetInnerHTML: { __html: w } }, "canvas-view") : /* @__PURE__ */ $("div", { "data-canvas-text-view": !0, className: "canvas-rich-text w-full font-medium whitespace-pre-wrap break-words overflow-hidden", style: { color: Le(h), fontSize: k, fontFamily: Gt(h), textAlign: re(h) }, children: /* @__PURE__ */ $("span", { className: "opacity-40", children: "메모 입력..." }) }, "canvas-view")
        }
      );
    }
    if (h.type === "card") {
      const k = h.cardStyle === "glass";
      return Ur(h) && p && !m ? /* @__PURE__ */ $("div", { className: "w-full h-full overflow-hidden rounded-2xl", "data-canvas-diagram": !0, children: p(h) }) : /* @__PURE__ */ B(
        "div",
        {
          className: "w-full h-full flex flex-col p-4 rounded-2xl text-white overflow-hidden",
          style: {
            background: k ? at.glassFill : h.fillColor ?? at.slateCard,
            backdropFilter: k ? "blur(12px)" : void 0,
            WebkitBackdropFilter: k ? "blur(12px)" : void 0,
            border: `1px solid ${k ? at.glassBorder : at.darkBorder}`,
            boxShadow: k ? at.glassShadow : at.cardShadow
          },
          children: [
            /* @__PURE__ */ $(
              Fl,
              {
                category: h.category,
                onCommit: (C) => {
                  a((S) => S.map((M) => M.id === h.id ? { ...M, category: C } : M)), s();
                }
              }
            ),
            m ? u("flex-1 font-medium", { color: h.textColor ?? at.white, fontSize: oe(h), fontFamily: Gt(h), textAlign: re(h) }) : /* @__PURE__ */ $("div", { "data-canvas-text-view": !0, className: "canvas-rich-text flex-1 font-medium break-words overflow-hidden", style: { color: h.textColor ?? at.white, fontSize: oe(h), fontFamily: Gt(h), textAlign: re(h) }, dangerouslySetInnerHTML: { __html: w } }, "canvas-view"),
            /* @__PURE__ */ B("div", { className: "text-[11px] text-slate-300 border-t border-white/10 pt-2 mt-1", children: [
              "• Type: ",
              h.category || "Entity"
            ] })
          ]
        }
      );
    }
    if (h.type === "text") {
      const k = n ? "text-slate-100" : "text-slate-900", C = {
        className: `canvas-rich-text w-full h-full font-medium whitespace-pre-wrap break-words ${k}`,
        style: { color: h.textColor, fontSize: oe(h), fontFamily: Gt(h), textAlign: re(h) }
      };
      return m ? u(`font-medium ${k}`, C.style) : w ? /* @__PURE__ */ $(
        "div",
        {
          "data-canvas-text-view": !0,
          ...C,
          dangerouslySetInnerHTML: { __html: w }
        },
        "canvas-view"
      ) : /* @__PURE__ */ $("div", { "data-canvas-text-view": !0, ...C, children: /* @__PURE__ */ $("span", { className: "opacity-40", children: "텍스트 입력..." }) }, "canvas-view");
    }
    if (h.type === "image") {
      const k = Lr(h.src);
      return k ? /* @__PURE__ */ $(
        "img",
        {
          src: k,
          alt: h.fileName || "캔버스 이미지",
          className: "w-full h-full object-contain pointer-events-none rounded-lg",
          draggable: !1
        }
      ) : null;
    }
    const d = rn(h), c = Oi(h), l = Le(h);
    if (h.type === "triangle" || h.type === "diamond" || h.type === "hexagon" || h.type === "star") {
      const k = h.strokeWidth ?? 2;
      return /* @__PURE__ */ B("div", { className: "relative w-full h-full", children: [
        /* @__PURE__ */ $("svg", { className: "absolute inset-0 w-full h-full pointer-events-none", viewBox: `0 0 ${h.w} ${h.h}`, preserveAspectRatio: "none", children: /* @__PURE__ */ $("polygon", { "data-canvas-stroke-width": k, points: Wi(h.type, h.w, h.h), fill: d, stroke: c, strokeWidth: k / t.z, strokeLinejoin: "round" }) }),
        /* @__PURE__ */ $("div", { className: "absolute inset-0 flex items-center justify-center p-3", style: { color: l }, children: m ? u("font-medium", { color: l, fontSize: oe(h), fontFamily: Gt(h), textAlign: re(h) }) : /* @__PURE__ */ $("div", { "data-canvas-text-view": !0, className: "canvas-rich-text font-medium whitespace-pre-wrap break-words overflow-hidden", style: { fontSize: oe(h), fontFamily: Gt(h), textAlign: re(h) }, dangerouslySetInnerHTML: { __html: w } }, "canvas-view") })
      ] });
    }
    const f = Lr(h.src), y = h.type === "rect" || h.type === "ellipse" ? h.strokeWidth ?? 2 : 2;
    return /* @__PURE__ */ $(
      "div",
      {
        "data-canvas-stroke-width": y,
        className: `w-full h-full flex items-center justify-center p-3 ${h.type === "ellipse" ? "rounded-full" : "rounded-xl"}`,
        style: { background: d, border: `${y / t.z}px solid ${c}`, color: l },
        children: m ? u("font-medium", { color: l, fontSize: oe(h), fontFamily: Gt(h), textAlign: re(h) }) : /* @__PURE__ */ B("div", { "data-canvas-text-view": !0, className: "canvas-rich-text font-medium whitespace-pre-wrap break-words overflow-hidden", style: { fontSize: oe(h), fontFamily: Gt(h), textAlign: re(h) }, children: [
          /* @__PURE__ */ $("div", { dangerouslySetInnerHTML: { __html: w } }),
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
  const [s, p] = dt({ width: 0, height: 0 });
  At(() => {
    const m = t.current;
    if (!m) return;
    let w = -1, d = -1;
    const c = (g = m.clientWidth, f = m.clientHeight) => {
      g === w && f === d || (w = g, d = f, p({ width: g, height: f }));
    };
    if (c(), typeof ResizeObserver < "u") {
      const g = new ResizeObserver((f) => {
        var k;
        const y = (k = f[0]) == null ? void 0 : k.contentRect;
        c((y == null ? void 0 : y.width) ?? m.clientWidth, (y == null ? void 0 : y.height) ?? m.clientHeight);
      });
      return g.observe(m), () => g.disconnect();
    }
    const l = () => c();
    return window.addEventListener("resize", l), () => window.removeEventListener("resize", l);
  }, [a, t]);
  const x = be(() => new Map(n.map((m) => [m.id, m])), [n]), u = n, b = be(() => {
    if (!t.current || s.width <= 0 || s.height <= 0) return null;
    const m = 200 / r.z;
    return {
      minX: r.x - m,
      minY: r.y - m,
      maxX: r.x + s.width / r.z + m,
      maxY: r.y + s.height / r.z + m
    };
  }, [r, t, s]), h = Pt((m) => {
    if (!b) return !1;
    if (m.id === i || o.has(m.id)) return !0;
    if (m.type === "arrow") {
      const d = ue(m, x, e.current), l = (d.routing === "orthogonal" ? d.pathPoints : null) ?? [d.start, d.end], g = Math.min(...l.map((C) => C.x)), f = Math.max(...l.map((C) => C.x)), y = Math.min(...l.map((C) => C.y)), k = Math.max(...l.map((C) => C.y));
      return f >= b.minX && g <= b.maxX && k >= b.minY && y <= b.maxY;
    }
    const w = Xt(m);
    return w.maxX >= b.minX && w.minX <= b.maxX && w.maxY >= b.minY && w.minY <= b.maxY;
  }, [i, o, x, e, b]), v = be(
    () => u.filter(h),
    [h, u]
  );
  return { shapeById: x, visiblePaintOrder: v };
}
function Al({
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
    let m;
    try {
      m = Vn(v.innerHTML);
    } catch {
      r("입력 내용이 너무 깊거나 깁니다. 일부 내용을 줄인 뒤 다시 시도해 주세요.");
      return;
    }
    const w = v.scrollHeight;
    n((d) => d.map((c) => {
      if (c.id !== e) return c;
      const l = Ur(c) ? { ...c, text: an({ ...c, html: m, text: void 0 }), html: void 0 } : { ...c, html: m, text: void 0 };
      if (c.type === "text")
        return c.manualSize ? l : { ...l, ...tl(v, c) };
      if (c.type === "arrow") return l;
      const g = c.type === "note" ? 32 : c.type === "card" ? 96 : (
        // category header + type footer
        (c.type === "frame", 24)
      );
      if (c.type === "note" && Ji(l) > Zi) return l;
      const f = Math.max(c.h, w + g);
      return { ...l, h: f };
    })), o();
  }, [e, o]), s = (v) => {
    var m;
    (m = t.current) == null || m.focus(), document.execCommand("styleWithCSS", !1, "false"), document.execCommand(v), a();
  }, p = () => {
    var d;
    const v = (d = window.getSelection()) == null ? void 0 : d.anchorNode, m = v instanceof Element ? v : v == null ? void 0 : v.parentElement, w = m == null ? void 0 : m.closest("ul, ol");
    return w instanceof HTMLElement ? w : null;
  }, x = (v, m, w) => {
    const d = document.createElement(m);
    for (; v.firstChild; ) d.append(v.firstChild);
    return v.replaceWith(d), d;
  }, u = (v) => {
    const m = t.current;
    if (!m) return;
    m.focus();
    const w = p();
    if (v === "number")
      if ((w == null ? void 0 : w.tagName) === "OL")
        w.removeAttribute("data-list-style");
      else if ((w == null ? void 0 : w.tagName) === "UL")
        x(w, "ol");
      else {
        document.execCommand("insertOrderedList");
        const d = p();
        d == null || d.removeAttribute("data-list-style");
      }
    else if ((w == null ? void 0 : w.tagName) === "UL") {
      const d = w.dataset.listStyle;
      v === d ? document.execCommand("insertUnorderedList") : w.dataset.listStyle = v;
    } else {
      (w == null ? void 0 : w.tagName) === "OL" && document.execCommand("insertOrderedList"), document.execCommand("insertUnorderedList");
      const d = p();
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
        if (!p()) {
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
    const m = Vi(v);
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
const Qo = "chois_canvas_ink_style", ti = "chois_canvas_object_snap", ei = "chois_canvas_show_grid", ni = "chois_canvas_show_minimap", ia = "chois_canvas_eraser", ri = "chois_canvas_hold_to_shape";
function _l() {
  try {
    const t = tn(ia);
    if (!t) return Qe;
    const e = JSON.parse(t);
    return {
      size: e.size === "small" || e.size === "large" || e.size === "medium" ? e.size : Qe.size,
      inkOnly: typeof e.inkOnly == "boolean" ? e.inkOnly : Qe.inkOnly,
      wholeStroke: typeof e.wholeStroke == "boolean" ? e.wholeStroke : Qe.wholeStroke
    };
  } catch {
    return Qe;
  }
}
function tn(t) {
  try {
    return typeof window > "u" ? null : window.localStorage.getItem(t);
  } catch {
    return null;
  }
}
function Je(t, e) {
  try {
    typeof window < "u" && window.localStorage.setItem(t, e);
  } catch {
  }
}
function Hl(t) {
  const [e, n] = dt(() => tn(Qo) === "smoothed" ? "smoothed" : "raw"), [r, o] = dt(() => tn(ti) !== "false"), [i, a] = dt(() => tn(ei) !== "false"), [s, p] = dt(() => tn(ni) !== "false"), x = t.drawInkStyle ?? e, u = t.objectSnapEnabled ?? r, b = t.showGrid ?? i, h = t.showMinimap ?? s;
  At(() => Je(Qo, x), [x]), At(() => Je(ti, String(u)), [u]), At(() => Je(ei, String(b)), [b]), At(() => Je(ni, String(h)), [h]);
  const [v, m] = dt(() => tn(ri) !== "false");
  At(() => Je(ri, String(v)), [v]);
  const [w, d] = dt(_l);
  return At(() => Je(ia, JSON.stringify(w)), [w]), {
    drawInkStyle: x,
    objectSnapEnabled: u,
    showGrid: b,
    minimapEnabled: h,
    eraserSettings: w,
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
      t.showMinimap === void 0 && p(k), (C = t.onShowMinimapChange) == null || C.call(t, k);
    },
    selectEraserSettings: (k) => d((C) => ({ ...C, ...k })),
    selectHoldToShape: m
  };
}
const aa = "chois_canvas_pen_memory", Kl = [2, 4, 6, 8], Bl = /^#[0-9a-f]{6}$/i, $r = {
  pen: { color: "ink", strokeWidth: 4 },
  highlighter: { color: "yellow", strokeWidth: 4 }
};
function oi(t, e) {
  if (typeof t != "object" || t === null) return e;
  const n = t, r = typeof n.color == "string" && qn.includes(n.color) ? n.color : e.color, o = Kl.includes(n.strokeWidth) ? n.strokeWidth : e.strokeWidth, i = typeof n.customColor == "string" && Bl.test(n.customColor) ? n.customColor : void 0;
  return i ? { color: r, customColor: i, strokeWidth: o } : { color: r, strokeWidth: o };
}
function jl(t) {
  const e = t ? {
    pen: { ...$r.pen, strokeWidth: t },
    highlighter: { ...$r.highlighter, strokeWidth: t }
  } : $r;
  try {
    if (typeof window > "u") return e;
    const n = window.localStorage.getItem(aa);
    if (!n) return e;
    const r = JSON.parse(n);
    return { pen: oi(r.pen, e.pen), highlighter: oi(r.highlighter, e.highlighter) };
  } catch {
    return e;
  }
}
function Rl(t) {
  try {
    typeof window < "u" && window.localStorage.setItem(aa, JSON.stringify(t));
  } catch {
  }
}
function Ul({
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
  const x = mt(null), u = mt(null), [b, h] = dt([]), v = i !== void 0 && a !== void 0, m = mt(/* @__PURE__ */ new WeakMap()), w = be(() => {
    const O = m.current;
    return (v ? i ?? [] : b).map((it) => {
      let ut = O.get(it);
      return ut === void 0 && (ut = yn(it), O.set(it, ut)), ut;
    }).filter((it) => it !== null);
  }, [v, i, b]), d = mt(a);
  d.current = a;
  const c = Pt((O) => {
    const it = d.current;
    if (!it) {
      h(O);
      return;
    }
    it(typeof O == "function" ? O : () => O);
  }, []), [l, g] = dt({ x: -400, y: -300, z: 1 }), [f, y] = dt(/* @__PURE__ */ new Set()), [k, C] = dt(null), [S, M] = dt({ kind: "none" }), [X, N] = dt(!1), [I, D] = dt([]), [W, A] = dt(""), [j, z] = dt(!1), [tt, ht] = dt(null), [ft, rt] = dt(!1), [st, pt] = dt(n ?? r ?? "blue"), _ = n ?? st, U = mt(o);
  U.current = o;
  const F = Pt((O) => {
    pt((it) => {
      var vt;
      const ut = typeof O == "function" ? O(it) : O;
      return (vt = U.current) == null || vt.call(U, ut), ut;
    });
  }, []), [q, Z] = dt(Wn), xt = mt(_);
  xt.current = _;
  const L = mt([]), T = mt([]), G = mt(null), Y = mt(/* @__PURE__ */ new Map()), H = mt(null), et = mt(null), nt = mt([]), Ct = mt(/* @__PURE__ */ new Set()), yt = mt(w), Et = mt(l), $t = mt(e), lt = mt(f), Ft = mt(k), Ot = mt(!1);
  yt.current = w, Et.current = l, $t.current = e, lt.current = f, Ft.current = k;
  const kt = Pt((O) => {
    var it;
    Ot.current = O, O && typeof window < "u" && ((it = window.getSelection()) == null || it.removeAllRanges()), rt(O);
  }, []), [Mt] = dt(() => jl(p)), [Zt, ie] = dt(Mt.pen.color), [V, J] = dt(Mt.highlighter.color), St = e === "highlighter" ? V : Zt, It = mt(St);
  It.current = St;
  const [Lt, Bt] = dt(Mt.pen.customColor), [Ht, ke] = dt(Mt.highlighter.customColor), [zt, Jt] = dt(Mt.pen.strokeWidth), [Vt, ae] = dt(Mt.highlighter.strokeWidth), Ce = e === "highlighter" ? Vt : zt, Ie = Pt((O) => {
    $t.current === "highlighter" ? ae(O) : Jt(O);
  }, []);
  At(() => {
    Rl({
      pen: { color: Zt, ...Lt ? { customColor: Lt } : {}, strokeWidth: zt },
      highlighter: {
        color: V,
        ...Ht ? { customColor: Ht } : {},
        strokeWidth: Vt
      }
    });
  }, [Zt, Lt, zt, V, Ht, Vt]);
  const de = e === "highlighter" ? Ht : Lt, Me = mt(de);
  Me.current = de;
  const Qt = Pt((O) => {
    $t.current === "highlighter" ? (J(O), ke(void 0)) : (ie(O), Bt(void 0));
  }, []), Fe = Pt((O) => {
    $t.current === "highlighter" ? ke(O) : Bt(O);
  }, []), Ue = mt({ kind: "none" }), he = Pt((O) => {
    Ue.current = O, M(O);
  }, []), Oe = Pt((O) => {
    lt.current = O, y(O);
  }, []);
  ye(() => {
    var it;
    const O = /* @__PURE__ */ new Set();
    lt.current = O, Ft.current = null, Y.current.clear(), L.current = [], T.current = [], G.current = null, et.current = null, nt.current = [], Ct.current.clear(), Ot.current = !1, he({ kind: "none" }), y(O), C(null), N(!1), D([]), ht(null), rt(!1), A(""), (it = x.current) == null || it.focus();
  }, [he, t]), At(() => {
    let O = !1;
    const it = () => {
      const vt = Uc();
      O || Z(vt);
    };
    if (it(), typeof document > "u" || !("fonts" in document)) return;
    const ut = () => it();
    return document.fonts.addEventListener("loadingdone", ut), () => {
      O = !0, document.fonts.removeEventListener("loadingdone", ut);
    };
  }, [t]);
  const jt = (k ? w.find((O) => O.id === k) : void 0) !== void 0;
  ye(() => {
    if (!k || !jt) return;
    const O = () => {
      const ut = u.current, vt = yt.current.find((Mn) => Mn.id === k);
      if (!ut || !vt || (ut.dataset.seeded !== k && (ut.innerHTML = Zn(vt), ut.dataset.seeded = k), document.activeElement === ut)) return;
      ut.focus();
      const fe = document.createRange();
      fe.selectNodeContents(ut), fe.collapse(!1);
      const ze = window.getSelection();
      ze == null || ze.removeAllRanges(), ze == null || ze.addRange(fe);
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
    return it.size === 0 ? !1 : (Tt((ut) => ut.filter((vt) => it.has(vt.id) || vt.parentId && it.has(vt.parentId) ? !1 : vt.type !== "arrow" ? !0 : !(vt.fromId && it.has(vt.fromId)) && !(vt.toId && it.has(vt.toId)))), Oe(/* @__PURE__ */ new Set()), A(`${it.size}개 삭제됨`), !0);
  }, [Tt, Oe]), bt = Pt(() => {
    G.current = yt.current;
  }, []), te = Pt(() => {
    const O = G.current;
    G.current = null, !(!O || O === yt.current) && (L.current.push(O), L.current.length > 100 && L.current.shift(), T.current = [], s());
  }, [s]), le = Pt(() => {
    const O = G.current;
    G.current = null, !(!O || O === yt.current) && (yt.current = O, c(O));
  }, [c]), Se = Pt((O, it) => {
    var fe;
    const ut = (fe = x.current) == null ? void 0 : fe.getBoundingClientRect(), vt = Et.current;
    return ut ? { x: (O - ut.left) / vt.z + vt.x, y: (it - ut.top) / vt.z + vt.y } : { x: 0, y: 0 };
  }, []), We = Pt(() => {
    var ut;
    const O = (ut = x.current) == null ? void 0 : ut.getBoundingClientRect(), it = Et.current;
    return O ? { x: it.x + O.width / 2 / it.z, y: it.y + O.height / 2 / it.z } : { x: 0, y: 0 };
  }, []), kn = Pt((O) => {
    const it = new Set(yt.current.filter((vt) => O.has(vt.id) && vt.groupId).map((vt) => vt.groupId));
    if (it.size === 0) return O;
    const ut = new Set(O);
    for (const vt of yt.current) vt.groupId && it.has(vt.groupId) && ut.add(vt.id);
    return ut;
  }, []);
  return {
    containerRef: x,
    editorRef: u,
    localShapes: b,
    setLocalShapes: h,
    controlled: v,
    shapes: w,
    setShapes: c,
    camera: l,
    setCamera: g,
    cameraRef: Et,
    selected: f,
    setSelected: y,
    selectedRef: lt,
    editingId: k,
    setEditingId: C,
    editingIdRef: Ft,
    interaction: S,
    interactionRef: Ue,
    applyInteraction: he,
    isSpaceDown: X,
    setIsSpaceDown: N,
    guides: I,
    setGuides: D,
    announcement: W,
    setAnnouncement: A,
    showInspectorPalette: j,
    setShowInspectorPalette: z,
    eraserPos: tt,
    setEraserPos: ht,
    isPenMode: ft,
    setIsPenMode: kt,
    penModeRef: Ot,
    activeColor: _,
    setActiveColor: F,
    activeColorRef: xt,
    drawColor: St,
    setDrawColor: Qt,
    drawColorRef: It,
    drawCustomColor: de,
    setDrawCustomColor: Fe,
    drawCustomColorRef: Me,
    drawStrokeWidth: Ce,
    setDrawStrokeWidth: Ie,
    installedFontFamilies: q,
    pointers: Y,
    past: L,
    future: T,
    selectNow: Oe,
    commit: Tt,
    deleteSelection: ot,
    beginHistory: bt,
    endHistory: te,
    cancelHistory: le,
    toPage: Se,
    viewportCentre: We,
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
function Gl({
  containerRef: t,
  camera: e,
  interactionRef: n,
  toolRef: r,
  pointers: o,
  shapesRef: i,
  setCamera: a,
  minZoom: s,
  maxZoom: p,
  shapes: x,
  selected: u,
  editingId: b,
  textualTypes: h,
  onZoomChange: v,
  onSelectionChange: m,
  onLocalCursor: w,
  toPage: d
}) {
  At(() => {
    v == null || v(e.z);
  }, [e.z, v]), At(() => {
    const M = t.current;
    if (!M) return;
    const X = (N) => {
      if (N.preventDefault(), M.dataset.canvasPresenting !== "true")
        if (N.ctrlKey || N.metaKey) {
          const I = M.getBoundingClientRect();
          a((D) => {
            const W = Math.min(p, Math.max(s, D.z * Math.exp(-N.deltaY * 0.01))), A = N.clientX - I.left, j = N.clientY - I.top;
            return { x: D.x + A / D.z - A / W, y: D.y + j / D.z - j / W, z: W };
          });
        } else
          a((I) => ({ ...I, x: I.x + N.deltaX / I.z, y: I.y + N.deltaY / I.z }));
    };
    return M.addEventListener("wheel", X, { passive: !1 }), () => M.removeEventListener("wheel", X);
  }, [t, p, s, a]);
  const c = be(() => {
    const M = x.filter((X) => u.has(X.id));
    return {
      count: M.length,
      canGroup: M.length > 1,
      canUngroup: M.some((X) => !!X.groupId),
      isTextual: M.length === 1 && h.includes(M[0].type),
      selectedIds: M.map((X) => X.id)
    };
  }, [u, x, h]);
  At(() => {
    m == null || m(c);
  }, [m, c]);
  const l = be(() => {
    if (b) {
      const X = x.find((N) => N.id === b);
      return X && X.type !== "image" && X.type !== "draw" ? [X] : [];
    }
    const M = x.filter((X) => u.has(X.id));
    return M.length === 1, M;
  }, [b, u, x]), g = be(() => l.length === 0 ? null : l[0] ?? null, [l]), f = mt(0), [y, k] = dt(null);
  return { selectionInfo: c, inspectorSelection: l, inspectorShape: g, hoveredShapeId: y, onContainerPointerMove: (M) => {
    if (r.current === "select" && n.current.kind === "none" && o.current.size === 0 && M.pointerType !== "touch") {
      const X = d(M.clientX, M.clientY), N = i.current, I = new Map(N.map((A) => [A.id, A])), D = [...N].reverse().find((A) => Bn.includes(A.type) && nn(A, X.x, X.y, e.z, I, N)), W = (D == null ? void 0 : D.id) ?? null;
      W !== y && k(W);
    } else y !== null && k(null);
    if (w) {
      const X = performance.now();
      if (X - f.current < 60) return;
      f.current = X, w(d(M.clientX, M.clientY));
    }
  }, onContainerPointerLeave: () => {
    y !== null && k(null), w == null || w(null);
  } };
}
function Rn(t, e) {
  const n = new Set(e);
  for (const r of t) r.parentId && e.has(r.parentId) && n.add(r.id);
  return n;
}
const er = (t) => ({ x: t.x + t.w / 2, y: t.y + t.h / 2 });
function Vl(t) {
  const e = [t.x, t.x + t.w], n = [t.y, t.y + t.h], r = t.rotation ?? 0;
  if (!r) return { minX: Math.min(...e), minY: Math.min(...n), maxX: Math.max(...e), maxY: Math.max(...n) };
  const o = er(t), i = Math.cos(r), a = Math.sin(r), s = [[e[0], n[0]], [e[1], n[0]], [e[1], n[1]], [e[0], n[1]]].map(([p, x]) => en({ x: p, y: x }, o, i, a));
  return {
    minX: Math.min(...s.map((p) => p.x)),
    minY: Math.min(...s.map((p) => p.y)),
    maxX: Math.max(...s.map((p) => p.x)),
    maxY: Math.max(...s.map((p) => p.y))
  };
}
const en = (t, e, n, r) => {
  const o = t.x - e.x, i = t.y - e.y;
  return { x: e.x + o * n - i * r, y: e.y + o * r + i * n };
}, Fr = (t) => t.type === "draw" || t.type === "arrow";
function sa(t, e) {
  const n = t.filter((o) => e.has(o.id));
  if (n.length === 0) return null;
  if (n.length === 1 && !Fr(n[0])) return er(n[0]);
  const r = n.map(Vl).reduce((o, i) => ({
    minX: Math.min(o.minX, i.minX),
    minY: Math.min(o.minY, i.minY),
    maxX: Math.max(o.maxX, i.maxX),
    maxY: Math.max(o.maxY, i.maxY)
  }));
  return { x: (r.minX + r.maxX) / 2, y: (r.minY + r.maxY) / 2 };
}
function Or(t, e, n, r) {
  const o = Rn(t, e), i = Math.cos(n), a = Math.sin(n);
  return t.map((s) => {
    var u;
    if (!o.has(s.id) || s.locked || n === 0) return s;
    if (s.type === "draw" && s.points) {
      const b = s.points.map(([d, c]) => {
        const l = en({ x: d, y: c }, r, i, a);
        return [l.x, l.y];
      }), h = b.map((d) => d[0]), v = b.map((d) => d[1]), m = Math.min(...h), w = Math.min(...v);
      return { ...s, points: b, x: m, y: w, w: Math.max(...h) - m, h: Math.max(...v) - w };
    }
    if (s.type === "arrow") {
      if (s.fromId || s.toId) return s;
      const b = en({ x: s.x, y: s.y }, r, i, a), h = en({ x: s.x + s.w, y: s.y + s.h }, r, i, a);
      return {
        ...s,
        x: b.x,
        y: b.y,
        w: h.x - b.x,
        h: h.y - b.y,
        orthogonalWaypoints: (u = s.orthogonalWaypoints) == null ? void 0 : u.map((v) => en(v, r, i, a))
      };
    }
    const p = er(s), x = en(p, r, i, a);
    return {
      ...s,
      x: s.x + x.x - p.x,
      y: s.y + x.y - p.y,
      rotation: (s.rotation ?? 0) + n
    };
  });
}
function ql(t, e, n) {
  if (n === 0) {
    let o = t;
    for (const i of t)
      !e.has(i.id) || i.locked || Fr(i) || !i.rotation || (o = Or(o, /* @__PURE__ */ new Set([i.id]), -i.rotation, er(i)));
    return o.map((i) => e.has(i.id) && !Fr(i) && i.rotation !== void 0 && Math.abs(i.rotation) < 1e-9 ? { ...i, rotation: void 0 } : i);
  }
  const r = sa(t, e);
  return r ? Or(t, e, n, r) : t;
}
function Zl(t, e, n) {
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
const Jl = 2048, Ql = 480;
function tu(t, e) {
  const n = Math.min(1, Ql / Math.max(t, e, 1));
  return { w: Math.max(1, Math.round(t * n)), h: Math.max(1, Math.round(e * n)) };
}
function eu(t) {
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
async function nu() {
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
async function ru(t) {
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
async function ou(t, e = "붙여넣은 이미지") {
  const n = await ru(t);
  try {
    const r = Math.min(1, Jl / Math.max(n.width, n.height, 1)), o = Math.max(1, Math.round(n.width * r)), i = Math.max(1, Math.round(n.height * r)), a = document.createElement("canvas");
    a.width = o, a.height = i;
    const s = a.getContext("2d");
    if (!s) throw new Error("이미지를 그릴 수 없습니다.");
    return s.drawImage(n.source, 0, 0, o, i), { src: t.type === "image/png" ? a.toDataURL("image/png") : a.toDataURL("image/jpeg", 0.9), fileName: e, ...tu(n.width, n.height) };
  } finally {
    n.close();
  }
}
const ca = (t) => ({
  x: t.x + t.w / 2,
  y: t.y + t.h / 2
});
function iu(t) {
  return {
    minX: Math.min(t.x, t.x + t.w),
    minY: Math.min(t.y, t.y + t.h),
    maxX: Math.max(t.x, t.x + t.w),
    maxY: Math.max(t.y, t.y + t.h)
  };
}
function ii(t) {
  const e = t.rotation ?? 0, n = iu(t);
  if (!e) return n;
  const r = ca(t), o = Math.cos(e), i = Math.sin(e), a = [
    [n.minX, n.minY],
    [n.maxX, n.minY],
    [n.maxX, n.maxY],
    [n.minX, n.maxY]
  ].map(([x, u]) => {
    const b = x - r.x, h = u - r.y;
    return [r.x + b * o - h * i, r.y + b * i + h * o];
  }), s = a.map((x) => x[0]), p = a.map((x) => x[1]);
  return {
    minX: Math.min(...s),
    minY: Math.min(...p),
    maxX: Math.max(...s),
    maxY: Math.max(...p)
  };
}
function au(t, e) {
  const n = new Set(e), r = /* @__PURE__ */ new Set();
  for (const o of t) e.has(o.id) && o.groupId && r.add(o.groupId);
  if (r.size === 0) return n;
  for (const o of t) o.groupId && r.has(o.groupId) && n.add(o.id);
  return n;
}
function la(t, e) {
  const n = au(t, e), r = new Map(t.map((h) => [h.id, h])), o = /* @__PURE__ */ new Set();
  for (const h of t) h.locked || o.add(h.id);
  const i = /* @__PURE__ */ new Set();
  for (const h of t) {
    if (h.locked) continue;
    const v = h.parentId !== void 0 && n.has(h.parentId) && o.has(h.parentId);
    (n.has(h.id) || v) && i.add(h.id);
  }
  for (const h of t) {
    if (h.type !== "frame" || h.locked || !n.has(h.id)) continue;
    const v = ii(h);
    for (const m of t) {
      if (m.id === h.id || m.locked || i.has(m.id)) continue;
      const w = ca(m);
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
  }, p = (h, v) => {
    const m = s(h), w = s(v);
    m !== w && a.set(m, w);
  }, x = /* @__PURE__ */ new Map();
  for (const h of t) {
    if (!i.has(h.id) || !h.groupId) continue;
    const v = x.get(h.groupId);
    v ? v.push(h.id) : x.set(h.groupId, [h.id]);
  }
  for (const h of x.values()) {
    const v = h[0];
    for (let m = 1; m < h.length; m++) p(v, h[m]);
  }
  for (const h of t)
    !i.has(h.id) || h.parentId === void 0 || i.has(h.parentId) && p(h.id, h.parentId);
  const u = /* @__PURE__ */ new Map();
  for (const h of i) {
    const v = s(h), m = u.get(v);
    m ? m.push(h) : u.set(v, [h]);
  }
  const b = [];
  for (const h of u.values()) {
    let v = 1 / 0, m = 1 / 0, w = -1 / 0, d = -1 / 0;
    for (const c of h) {
      const l = r.get(c);
      if (!l) continue;
      const g = ii(l);
      g.minX < v && (v = g.minX), g.minY < m && (m = g.minY), g.maxX > w && (w = g.maxX), g.maxY > d && (d = g.maxY);
    }
    b.push({ ids: new Set(h), box: { minX: v, minY: m, maxX: w, maxY: d } });
  }
  return b;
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
function su(t, e, n) {
  const r = la(t, e);
  if (r.length < 2) return t;
  let o = 1 / 0, i = 1 / 0, a = -1 / 0, s = -1 / 0;
  for (const u of r)
    u.box.minX < o && (o = u.box.minX), u.box.minY < i && (i = u.box.minY), u.box.maxX > a && (a = u.box.maxX), u.box.maxY > s && (s = u.box.maxY);
  const p = { minX: o, minY: i, maxX: a, maxY: s }, x = /* @__PURE__ */ new Map();
  for (const u of r) {
    let b = 0, h = 0;
    switch (n) {
      case "left":
        b = p.minX - u.box.minX;
        break;
      case "center":
        b = (p.minX + p.maxX) / 2 - (u.box.minX + u.box.maxX) / 2;
        break;
      case "right":
        b = p.maxX - u.box.maxX;
        break;
      case "top":
        h = p.minY - u.box.minY;
        break;
      case "middle":
        h = (p.minY + p.maxY) / 2 - (u.box.minY + u.box.maxY) / 2;
        break;
      case "bottom":
        h = p.maxY - u.box.maxY;
        break;
    }
    if (!(b === 0 && h === 0))
      for (const v of u.ids) x.set(v, { dx: b, dy: h });
  }
  return x.size === 0 ? t : t.map((u) => {
    const b = x.get(u.id);
    return b ? ua(u, b.dx, b.dy) : u;
  });
}
function cu(t, e, n) {
  const r = la(t, e);
  if (r.length < 3) return t;
  const o = n === "horizontal", i = [...r].sort((w, d) => o ? w.box.minX - d.box.minX : w.box.minY - d.box.minY), a = i[0], s = i[i.length - 1], p = i.slice(1, -1), x = o ? a.box.maxX : a.box.maxY, u = o ? s.box.minX : s.box.minY, b = p.reduce((w, d) => w + (o ? d.box.maxX - d.box.minX : d.box.maxY - d.box.minY), 0), h = (u - x - b) / (i.length - 1), v = /* @__PURE__ */ new Map();
  let m = x + h;
  for (const w of p) {
    const d = m - (o ? w.box.minX : w.box.minY), c = o ? w.box.maxX - w.box.minX : w.box.maxY - w.box.minY, l = o ? { dx: d, dy: 0 } : { dx: 0, dy: d };
    for (const g of w.ids) v.set(g, l);
    m += c + h;
  }
  return v.size === 0 ? t : t.map((w) => {
    const d = v.get(w.id);
    return d ? ua(w, d.dx, d.dy) : w;
  });
}
const se = 24, da = "choi01-canvas-selection";
function ai(t) {
  var e;
  return {
    ...t,
    points: (e = t.points) == null ? void 0 : e.map(([n, r]) => [n, r]),
    orthogonalWaypoints: t.type === "arrow" && t.orthogonalWaypoints ? t.orthogonalWaypoints.map((n) => ({ ...n })) : void 0
  };
}
function lu(t) {
  try {
    const e = JSON.parse(t);
    return !e || typeof e != "object" || !("marker" in e) || e.marker !== da || !("shapes" in e) || !Array.isArray(e.shapes) ? null : e.shapes.map((n) => Ii(n));
  } catch {
    return null;
  }
}
function uu({
  containerRef: t,
  shapesRef: e,
  clipboardRef: n,
  selectedRef: r,
  commit: o,
  deleteSelection: i,
  selectNow: a,
  setAnnouncement: s,
  createId: p,
  viewportCentre: x
}) {
  return be(() => {
    const u = () => (x == null ? void 0 : x()) ?? { x: 0, y: 0 }, b = (d, c) => {
      o((l) => [...l, ...d]), e.current = [...e.current, ...d], a(new Set(d.map((l) => l.id))), s(c);
    }, h = async (d) => {
      const c = await Promise.all(d.map((y) => ou(y).catch(() => null))), l = u();
      let g = l.y;
      const f = [];
      for (const y of c) {
        if (!y) continue;
        const k = yn({ id: p(), type: "image", ...y, x: l.x - y.w / 2, y: g - (f.length === 0 ? y.h / 2 : 0) });
        k && (f.push(k), g = k.y + y.h + 32);
      }
      return f.length === 0 ? (s("이미지를 붙여넣지 못했습니다"), !1) : (b(f, String(f.length) + "개 이미지 붙여넣음"), !0);
    }, v = (d) => {
      const c = d.replace(/\r\n?/g, `
`).split(`
`), l = Math.max(...c.map((C) => C.length)), g = Math.min(480, Math.max(120, l * 9 + 24)), f = Math.max(44, c.length * 24 + 20), y = u(), k = yn({ id: p(), type: "text", x: y.x - g / 2, y: y.y - f / 2, w: g, h: f, text: d });
      return k ? (b([k], "텍스트 붙여넣음"), !0) : !1;
    }, m = (d) => {
      const c = new Map(d.map((f) => [f.id, p()])), l = /* @__PURE__ */ new Map(), g = d.map((f) => {
        var k;
        let y = f.groupId;
        return y && (l.has(y) || l.set(y, p("g")), y = l.get(y)), {
          ...ai(f),
          id: c.get(f.id) ?? p(),
          parentId: f.parentId ? c.get(f.parentId) ?? f.parentId : void 0,
          fromId: f.fromId ? c.get(f.fromId) ?? f.fromId : void 0,
          toId: f.toId ? c.get(f.toId) ?? f.toId : void 0,
          x: f.x + se,
          y: f.y + se,
          groupId: y,
          locked: void 0,
          points: (k = f.points) == null ? void 0 : k.map(([C, S]) => [C + se, S + se]),
          orthogonalWaypoints: f.type === "arrow" && f.orthogonalWaypoints ? f.orthogonalWaypoints.map((C) => ({ x: C.x + se, y: C.y + se })) : void 0
        };
      });
      o((f) => [...f, ...g]), a(new Set(g.map((f) => f.id))), s(String(g.length) + "개 붙여넣음");
    }, w = async (d) => {
      if (d.images.length > 0) return h(d.images);
      const c = d.text ? lu(d.text) : null;
      if (c && c.length > 0)
        return m(c), !0;
      if (d.text && d.text.trim()) return v(d.text);
      const l = n.current;
      return l && l.length > 0 ? (m(l), !0) : !1;
    };
    return {
      pasteContent: w,
      pasteClipboard: async () => {
        const d = await nu();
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
        const d = Rn(e.current, r.current), c = e.current.filter((g) => d.has(g.id)).map(ai);
        c.length !== 0 && (n.current = c, typeof navigator < "u" && ((l = navigator.clipboard) != null && l.writeText) && navigator.clipboard.writeText(JSON.stringify({ marker: da, shapes: c })).catch(() => {
        }), s(String(c.length) + "개 복사됨"));
      },
      rotateSelected: (d) => {
        const c = r.current;
        c.size !== 0 && (o((l) => ql(l, c, d)), s(d === 0 ? "회전 초기화됨" : "회전됨"));
      },
      alignSelected: (d) => {
        const c = r.current;
        if (c.size < 2) return;
        const l = e.current, g = su(l, c, d);
        g !== l && (o(g), s("정렬됨"));
      },
      distributeSelected: (d) => {
        const c = r.current;
        if (c.size < 3) return;
        const l = e.current, g = cu(l, c, d);
        g !== l && (o(g), s("간격 정렬됨"));
      },
      reorderSelected: (d) => {
        const c = r.current;
        c.size !== 0 && (o((l) => Zl(l, c, d)), s("레이어 순서 변경됨"));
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
        const d = Rn(e.current, r.current);
        if (d.size === 0) return;
        const c = [], l = /* @__PURE__ */ new Map(), g = new Map(e.current.filter((y) => d.has(y.id)).map((y) => [y.id, p()]));
        for (const y of e.current) {
          if (!d.has(y.id)) continue;
          let k = y.groupId;
          k && (l.has(k) || l.set(k, p("g")), k = l.get(k)), c.push({
            ...y,
            id: g.get(y.id) ?? p(),
            parentId: y.parentId ? g.get(y.parentId) ?? y.parentId : void 0,
            fromId: y.fromId ? g.get(y.fromId) ?? y.fromId : void 0,
            locked: void 0,
            toId: y.toId ? g.get(y.toId) ?? y.toId : void 0,
            x: y.x + se,
            y: y.y + se,
            groupId: k,
            points: (f = y.points) == null ? void 0 : f.map(([C, S]) => [C + se, S + se]),
            orthogonalWaypoints: y.type === "arrow" && y.orthogonalWaypoints ? y.orthogonalWaypoints.map((C) => ({ x: C.x + se, y: C.y + se })) : void 0
          });
        }
        o((y) => [...y, ...c]), a(new Set(c.map((y) => y.id))), s(`${c.length}개 복제됨`);
      },
      group: () => {
        var l;
        const d = r.current;
        if (d.size < 2) return;
        const c = p("g");
        o((g) => g.map((f) => d.has(f.id) ? { ...f, groupId: c } : f)), s(`${d.size}개 그룹화됨`), (l = t.current) == null || l.focus();
      },
      ungroup: () => {
        var c;
        const d = r.current;
        d.size !== 0 && (o((l) => l.map((g) => d.has(g.id) ? { ...g, groupId: void 0 } : g)), s("그룹 해제됨"), (c = t.current) == null || c.focus());
      }
    };
  }, [n, o, t, p, i, a, r, s, e, x]);
}
function Dn(t) {
  if (t.length === 0) return null;
  let e = 1 / 0, n = 1 / 0, r = -1 / 0, o = -1 / 0;
  for (const i of t) {
    const a = Xt(i);
    e = Math.min(e, a.minX), n = Math.min(n, a.minY), r = Math.max(r, a.maxX), o = Math.max(o, a.maxY);
  }
  return { minX: e, minY: n, maxX: r, maxY: o };
}
function ha(t, e, n, r, o, i) {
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
function mn(t, e, n, r, o) {
  return ha(t, e, n, r, o, 80);
}
function Cr(t, e, n, r) {
  return { x: t.x - e / 2 / r, y: t.y - n / 2 / r, z: r };
}
function du(t, e, n, r) {
  return t.minX >= e.x && t.maxX <= e.x + n / e.z && t.minY >= e.y && t.maxY <= e.y + r / e.z;
}
const fa = (t) => ({
  id: "view",
  version: 1,
  shapes: t
});
function Wr(t) {
  return t.filter((e) => e.type === "frame").map((e) => ({ id: e.id, name: an(e) }));
}
function hu(t, e) {
  return Rs(fa(t), e);
}
function fu(t, e, n) {
  return Us(fa(t), e, n);
}
function ma(t, e, n = t) {
  if (t.length === 0) return null;
  const r = new Map(n.map((d) => [d.id, d])), o = /* @__PURE__ */ new Map(), i = (d) => {
    const c = o.get(d.id);
    if (c) return c;
    const l = ue(d, r, n);
    return o.set(d.id, l), l;
  }, a = (d) => {
    var g;
    if (d.type !== "arrow") return Xt(d);
    const c = i(d), l = (g = c.pathPoints) != null && g.length ? c.pathPoints : c.routing === "curved" ? [c.start, c.control, c.end] : [c.start, c.end];
    return {
      minX: Math.min(...l.map((f) => f.x)),
      minY: Math.min(...l.map((f) => f.y)),
      maxX: Math.max(...l.map((f) => f.x)),
      maxY: Math.max(...l.map((f) => f.y))
    };
  };
  let s = 1 / 0, p = 1 / 0, x = -1 / 0, u = -1 / 0;
  for (const d of t) {
    const c = a(d);
    s = Math.min(s, c.minX), p = Math.min(p, c.minY), x = Math.max(x, c.maxX), u = Math.max(u, c.maxY);
  }
  const b = 40, h = x - s + b * 2, v = u - p + b * 2;
  if (!Number.isFinite(h) || !Number.isFinite(v) || h > Te.maxExportDimension || v > Te.maxExportDimension || h * v > Te.maxExportPixels) return null;
  const m = (d, c, l, g, f) => {
    const y = d.fontSize ?? l, k = Gt(d), C = Bi(Zn(d));
    if (C.length === 0) return "";
    const S = qt(d), M = d.textAlign === "right" ? "end" : d.textAlign === "center" ? "middle" : d.textAlign === "left" ? "start" : f, X = M === "end" ? S.maxX - 12 : M === "middle" ? (S.minX + S.maxX) / 2 : S.minX + 12, N = S.minY + y + 12;
    return C.map((I, D) => {
      const W = I.map((A) => `<tspan style="${[
        A.bold ? "font-weight:700" : `font-weight:${g}`,
        A.italic ? "font-style:italic" : "",
        A.underline ? "text-decoration:underline" : ""
      ].filter(Boolean).join(";")}">${xe(A.text)}</tspan>`).join("");
      return `<text x="${X}" y="${N + D * y * 1.4}" font-family="${xe(k)}" font-size="${y}" fill="${c}" text-anchor="${M}">${W}</text>`;
    }).join("");
  }, w = t.map((d) => {
    const c = Yt[d.color ?? "blue"], l = qt(d), g = ce(d), f = d.rotation ? ` transform="rotate(${d.rotation * 180 / Math.PI} ${g.x} ${g.y})"` : "", y = d.strokeColor ?? (d.color ? Yt[d.color].border : at.ink);
    if (d.type === "draw" && d.points) {
      const I = Ki(d), D = xe(wn(d)), W = I.opacity === 1 ? "" : ` stroke-opacity="${I.opacity}" fill-opacity="${I.opacity}"`;
      return `<path d="${I.d}" fill="${I.filled ? D : "none"}" stroke="${I.filled ? "none" : D}" stroke-width="${I.width}"${W} stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    if (d.type === "arrow") {
      const I = i(d), D = d.strokeWidth ?? 2.5, W = Math.max(10, 8 + D * 2), A = Math.max(4, 2 + D), j = I.routing === "orthogonal" && I.pathPoints ? I.pathPoints : null, z = j && j.length > 1, tt = z ? Yr(j) : I.routing === "curved" ? `M ${I.start.x} ${I.start.y} Q ${I.control.x} ${I.control.y} ${I.end.x} ${I.end.y}` : `M ${I.start.x} ${I.start.y} L ${I.end.x} ${I.end.y}`, ht = z ? Pi(j) : I.routing === "curved" ? (() => {
        const F = on(0.94, I.start, I.control, I.end);
        return Math.atan2(I.end.y - F.y, I.end.x - F.x);
      })() : Math.atan2(I.end.y - I.start.y, I.end.x - I.start.x), ft = z ? gn(j[0], j[1]) : I.routing === "orthogonal" && I.start.side ? I.start.side === "e" ? 0 : I.start.side === "w" ? Math.PI : I.start.side === "s" ? Math.PI / 2 : -Math.PI / 2 : gn(I.start, I.end), rt = d.strokeStyle === "dashed" ? ' stroke-dasharray="8 5"' : d.strokeStyle === "dotted" ? ' stroke-dasharray="1.5 4"' : "", st = (F, q, Z, xt) => {
        if (F === "dot") return `<circle cx="${q}" cy="${Z}" r="${A}" fill="${y}"/>`;
        if (F === "none") return "";
        const L = `${q - W * Math.cos(xt - 0.4)},${Z - W * Math.sin(xt - 0.4)}`, T = `${q - W * Math.cos(xt + 0.4)},${Z - W * Math.sin(xt + 0.4)}`;
        return `<polygon points="${q},${Z} ${L} ${T}" fill="${y}"/>`;
      }, pt = I.routing === "orthogonal" && I.pathPoints ? Kr(I.pathPoints) : I.bend === 0 ? { x: (I.start.x + I.end.x) / 2, y: (I.start.y + I.end.y) / 2 } : on(0.5, I.start, I.control, I.end), _ = an(d), U = _ ? `<text x="${pt.x}" y="${pt.y - 6}" text-anchor="middle" font-family="${xe(Gt(d))}" font-size="${d.fontSize ?? 12}" fill="${y}">${xe(_)}</text>` : "";
      return `<path d="${tt}" fill="none" stroke="${y}" stroke-width="${D}" stroke-linecap="round" stroke-linejoin="round"${rt}/>` + st(d.arrowEnd ?? "arrow", I.end.x, I.end.y, ht) + st(d.arrowStart ?? "none", I.start.x, I.start.y, ft + Math.PI) + U;
    }
    if (d.type === "image" && d.src) {
      const I = Lr(d.src);
      return I ? `<image href="${xe(I)}" x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}"${f}/>` : "";
    }
    if (d.type === "frame")
      return `<g${f}><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" fill="none" stroke="${at.slate400}" stroke-width="${d.strokeWidth ?? 2}" rx="4"/><text x="${l.minX}" y="${l.minY - 8}" font-family="Inter, system-ui, sans-serif" font-size="13" fill="${at.muted}">${xe(d.text ?? "프레임")}</text></g>`;
    if (d.type === "note")
      return `<g${f}><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" fill="${rn(d)}"/><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="6" fill="${c.border}"/>` + m(d, Le(d), 14, "600", "start") + "</g>";
    if (d.type === "card") {
      const I = d.cardStyle === "glass";
      return `<g${f}><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" rx="16" fill="${I ? at.glassFill : at.slateCard}"/><text x="${l.minX + 16}" y="${l.minY + 24}" font-family="Inter, system-ui, sans-serif" font-size="10" fill="${at.slate400}">[ ${xe(d.category ?? "ENTITY")} ]</text>` + m(d, at.white, 16, "700", "start") + "</g>";
    }
    const k = d.type === "rect" || d.type === "ellipse" || d.type === "triangle" || d.type === "diamond" || d.type === "hexagon" || d.type === "star" ? d.strokeWidth ?? 2 : 2, C = rn(d), S = Oi(d), M = d.type === "triangle" || d.type === "diamond" || d.type === "hexagon" || d.type === "star", X = M ? Wi(d.type, l.maxX - l.minX, l.maxY - l.minY).split(" ").map((I) => {
      const [D, W] = I.split(",").map(Number);
      return `${D + l.minX},${W + l.minY}`;
    }).join(" ") : "", N = d.type === "ellipse" ? `<ellipse cx="${(l.minX + l.maxX) / 2}" cy="${(l.minY + l.maxY) / 2}" rx="${(l.maxX - l.minX) / 2}" ry="${(l.maxY - l.minY) / 2}" fill="${C}" stroke="${S}" stroke-width="${k}"/>` : M ? `<polygon points="${X}" fill="${C}" stroke="${S}" stroke-width="${k}" stroke-linejoin="round"/>` : `<rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" rx="12" fill="${C}" stroke="${S}" stroke-width="${k}"/>`;
    return `<g${f}>${N}${m(d, c.text, 14, "700", "middle")}</g>`;
  }).join(`
`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${h}" height="${v}" viewBox="${s - b} ${p - b} ${h} ${v}"><rect x="${s - b}" y="${p - b}" width="${h}" height="${v}" fill="${e ? at.canvasDark : at.canvasLight}"/>` + w + "</svg>";
}
function mu(t, e) {
  return ma(t, e);
}
function _n(t, e, n) {
  return ma(
    t.filter((r) => e.has(r.id)),
    n,
    t
  );
}
async function xn(t) {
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
  const s = 2, p = r * s, x = o * s;
  if (!Number.isSafeInteger(p) || !Number.isSafeInteger(x) || p > Te.maxExportDimension || x > Te.maxExportDimension || p * x > Te.maxExportPixels) return null;
  const u = document.createElement("canvas");
  u.width = p, u.height = x;
  const b = u.getContext("2d");
  return b ? (b.scale(s, s), b.drawImage(a, 0, 0), new Promise((h) => {
    try {
      u.toBlob((v) => h(v), "image/png");
    } catch {
      h(null);
    }
  })) : null;
}
function pu(t, e, n) {
  if (t.length < 2) return;
  const r = t.filter(
    (h) => h.type !== "draw" && h.type !== "arrow" && h.type !== "frame" && h.type !== "image"
  );
  if (r.length < 2) return;
  const o = r.map((h, v) => ({
    id: h.id,
    i: v,
    x: ce(h).x,
    // Deterministic jitter breaks the singularity when nodes start at
    // identical positions — otherwise every unit vector is (0, 0) and no
    // force ever separates them.
    y: ce(h).y,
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
  const s = 220, p = s * s, x = 80;
  let u = 400;
  const b = u / x;
  for (let h = 0; h < x; h++) {
    for (let v = 0; v < o.length; v++)
      o[v].vx = 0, o[v].vy = 0;
    for (let v = 0; v < o.length; v++)
      for (let m = v + 1; m < o.length; m++) {
        const w = o[v], d = o[m], c = w.x - d.x, l = w.y - d.y, g = Math.hypot(c, l) || 0.01, f = p / g, y = c / g * f, k = l / g * f;
        w.vx += y, w.vy += k, d.vx -= y, d.vy -= k;
      }
    for (const [v, m] of a) {
      const w = v.x - m.x, d = v.y - m.y, c = Math.hypot(w, d) || 0.01, l = c * c / s, g = w / c * l, f = d / c * l;
      v.vx -= g, v.vy -= f, m.vx += g, m.vy += f;
    }
    for (const v of o) {
      const m = Math.hypot(v.vx, v.vy) || 0.01, w = Math.min(m, u);
      v.x += v.vx / m * w, v.y += v.vy / m * w;
    }
    u = Math.max(0.5, u - b);
  }
  e((h) => h.map((v) => {
    const m = i.get(v.id);
    return m ? { ...v, x: m.x - v.w / 2, y: m.y - v.h / 2 } : v;
  })), n();
}
function xu(t, {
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
    p = Gs(t);
  } catch {
    return;
  }
  e || (n.current = [], r.current = [], o(p.shapes.map(gu))), i(p.camera), a(/* @__PURE__ */ new Set()), s(null);
}
function gu(t) {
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
      return vu(t);
  }
}
function vu(t) {
  throw new Vs(`Unhandled canvas shape type: ${String(t)}.`);
}
const si = (t) => t === "draw" || t === "highlighter";
function yu({
  ref: t,
  containerRef: e,
  shapesRef: n,
  selectedRef: r,
  cameraRef: o,
  toolRef: i,
  activeColorRef: a,
  drawColorRef: s,
  setDrawColor: p,
  setActiveColor: x,
  past: u,
  future: b,
  controlled: h,
  isDarkMode: v,
  minZoom: m,
  maxZoom: w,
  onToolChange: d,
  setSelectedStrokeWidth: c,
  onDirty: l,
  commit: g,
  selectNow: f,
  selectionActions: y,
  viewportCentre: k,
  setShapes: C,
  setLocalShapes: S,
  setCamera: M,
  setEditingId: X,
  setAnnouncement: N,
  createId: I,
  addMindMapChild: D,
  addMindMapSibling: W,
  interactionRef: A,
  activeDrawRef: j,
  pendingDrawsRef: z,
  startPresentation: tt,
  stopPresentation: ht,
  isPresenting: ft
}) {
  const rt = Pt((_) => {
    const U = k(), F = yn({
      id: I(),
      x: _.x ?? U.x - _.w / 2,
      y: _.y ?? U.y - _.h / 2,
      ..._
    });
    if (!F) throw new Error("Canvas could not create a valid shape.");
    return g((q) => [...q, F]), f(/* @__PURE__ */ new Set([F.id])), d("select"), N(`${F.type} 추가됨`), F;
  }, [g, I, d, f, N, k]), st = Pt(() => mu(n.current, v), [v, n]), pt = Pt(() => _n(
    n.current,
    (r == null ? void 0 : r.current) ?? /* @__PURE__ */ new Set(),
    v
  ), [v, r, n]);
  os(t, () => ({
    addNote: (_) => {
      rt({ type: "note", w: 180, h: 180, color: _, text: "" }), X(null);
    },
    addCard: (_, U, F, q) => {
      rt({ type: "card", w: 260, h: 150, text: _, category: U, cardStyle: F, color: q });
    },
    addText: () => {
      const _ = rt({ type: "text", w: 220, h: 44, text: "" });
      X(_.id);
    },
    addShape: (_, U, F) => {
      rt({
        type: _,
        w: _ === "ellipse" ? 220 : 200,
        h: _ === "ellipse" ? 110 : 140,
        color: U,
        text: F ?? ""
      });
    },
    addArrow: () => {
      const _ = k(), U = { id: I(), type: "arrow", x: _.x - 140, y: _.y, w: 280, h: 0 };
      g((F) => [...F, U]), f(/* @__PURE__ */ new Set([U.id])), d("select");
    },
    addImages: (_) => {
      const U = k();
      let F = U.y;
      const q = _.map((Z) => {
        const xt = yn({ id: I(), type: "image", ...Z, x: U.x - Z.w / 2, y: F });
        if (!xt) throw new Error("Invalid canvas image.");
        return F += Z.h + 32, xt;
      });
      g((Z) => [...Z, ...q]), n.current = [...n.current, ...q], f(new Set(q.map((Z) => Z.id))), X(null), d("select");
    },
    addImage: (_, U, F, q) => {
      rt({ type: "image", w: F, h: q, src: _, fileName: U });
    },
    addFileCard: (_, U, F) => {
      rt({ type: "rect", w: 260, h: 120, color: "purple", text: F, src: U, fileName: _ });
    },
    updateShapeText: (_, U) => {
      g((F) => F.map((q) => q.id === _ && !q.locked ? { ...q, text: U, html: void 0 } : q));
    },
    setSelectedStrokeWidth: c,
    // While a pen tool is active the "active colour" is the pen colour, so
    // hosts that drive the palette through the handle see the same thing the
    // user sees on the canvas. Other tools keep the note/shape colour.
    setActiveColor: (_) => {
      si(i.current) ? p(_) : x(_);
    },
    getActiveColor: () => si(i.current) ? s.current : a.current,
    setTool: d,
    undo: () => {
      const _ = u.current.pop();
      _ && (b.current.push(n.current), C(_), f(/* @__PURE__ */ new Set()), X(null), l(), N("실행 취소"));
    },
    redo: () => {
      const _ = b.current.pop();
      _ && (u.current.push(n.current), C(_), f(/* @__PURE__ */ new Set()), X(null), l(), N("다시 실행"));
    },
    copySelected: y.copySelected,
    pasteClipboard: y.pasteClipboard,
    deleteSelected: y.deleteSelected,
    duplicateSelected: y.duplicateSelected,
    rotateSelected: y.rotateSelected,
    group: y.group,
    ungroup: y.ungroup,
    reorderSelected: y.reorderSelected,
    addMindMapChild: D,
    addMindMapSibling: W,
    zoomBy: (_) => {
      M((U) => {
        var L;
        const F = (L = e.current) == null ? void 0 : L.getBoundingClientRect(), q = Math.min(w, Math.max(m, U.z * _));
        if (!F) return { ...U, z: q };
        const Z = U.x + F.width / 2 / U.z, xt = U.y + F.height / 2 / U.z;
        return { x: Z - F.width / 2 / q, y: xt - F.height / 2 / q, z: q };
      });
    },
    zoomTo: (_) => {
      M((U) => {
        var L;
        const F = (L = e.current) == null ? void 0 : L.getBoundingClientRect(), q = Math.min(w, Math.max(m, _));
        if (!F) return { ...U, z: q };
        const Z = U.x + F.width / 2 / U.z, xt = U.y + F.height / 2 / U.z;
        return { x: Z - F.width / 2 / q, y: xt - F.height / 2 / q, z: q };
      });
    },
    resetZoom: () => {
      M((_) => {
        var Z;
        const U = (Z = e.current) == null ? void 0 : Z.getBoundingClientRect();
        if (!U) return { ..._, z: 1 };
        const F = _.x + U.width / 2 / _.z, q = _.y + U.height / 2 / _.z;
        return { x: F - U.width / 2, y: q - U.height / 2, z: 1 };
      });
    },
    zoomToFit: () => {
      var G;
      const _ = n.current, U = (G = e.current) == null ? void 0 : G.getBoundingClientRect();
      if (_.length === 0 || !U) return;
      let F = 1 / 0, q = 1 / 0, Z = -1 / 0, xt = -1 / 0;
      for (const Y of _) {
        const H = Xt(Y);
        F = Math.min(F, H.minX), q = Math.min(q, H.minY), Z = Math.max(Z, H.maxX), xt = Math.max(xt, H.maxY);
      }
      const L = 80, T = Math.min(w, Math.max(
        m,
        Math.min(U.width / (Z - F + L * 2), U.height / (xt - q + L * 2))
      ));
      M({
        x: (F + Z) / 2 - U.width / 2 / T,
        y: (q + xt) / 2 - U.height / 2 / T,
        z: T
      });
    },
    listFrames: () => Wr(n.current),
    startPresentation: tt,
    stopPresentation: ht,
    isPresenting: ft,
    focusShape: (_) => {
      var xt;
      const U = n.current.find((L) => L.id === _), F = (xt = e.current) == null ? void 0 : xt.getBoundingClientRect();
      if (!U || !F) return;
      const q = Xt(U), Z = mn(q, F.width, F.height, m, w);
      M({ ...Z, z: Math.min(Z.z, 1) });
    },
    autoLayout: () => pu(n.current, g, () => N("자동 배치 완료")),
    exportSvg: st,
    exportPng: () => xn(st),
    exportSvgForSelection: pt,
    exportPngForSelection: () => xn(pt),
    getSnapshot: () => ({ version: "canvas-v1", shapes: n.current, camera: o.current }),
    isInteracting: () => ((A == null ? void 0 : A.current.kind) ?? "none") !== "none" || !!(j != null && j.current) || ((z == null ? void 0 : z.current.length) ?? 0) > 0,
    loadSnapshot: (_) => xu(_, {
      controlled: h,
      past: u,
      future: b,
      setLocalShapes: S,
      setCamera: M,
      selectNow: f,
      setEditingId: X
    })
  }), [
    rt,
    D,
    W,
    st,
    pt,
    g,
    I,
    v,
    w,
    m,
    l,
    d,
    y,
    f,
    M,
    X,
    S,
    c,
    C,
    N,
    k,
    h,
    tt,
    ht,
    ft
  ]);
}
function bu(t) {
  return t.altKey || !t.ctrlKey && !t.metaKey ? null : t.code === "KeyZ" ? t.shiftKey ? "redo" : "undo" : t.code === "KeyY" ? "redo" : null;
}
function wu(t) {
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
function ku(t) {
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
function Mu({
  containerRef: t,
  editorRef: e,
  shapesRef: n,
  selectedRef: r,
  editingIdRef: o,
  interactionRef: i,
  applyInteraction: a,
  toolRef: s,
  past: p,
  future: x,
  textualTypes: u,
  setIsSpaceDown: b,
  setEditingId: h,
  setShapes: v,
  setAnnouncement: m,
  commit: w,
  deleteSelection: d,
  selectNow: c,
  onDirty: l,
  onToolChange: g,
  viewActionsRef: f,
  createId: y,
  selectionActions: k,
  addMindMapChild: C,
  addMindMapSibling: S,
  presentingRef: M,
  presentationActionsRef: X
}) {
  const N = Pt((I, D) => {
    const W = r.current;
    W.size !== 0 && w((A) => A.map((j) => {
      var z;
      return W.has(j.id) && !j.locked ? {
        ...j,
        x: j.x + I,
        y: j.y + D,
        points: (z = j.points) == null ? void 0 : z.map(([tt, ht]) => [tt + I, ht + D])
      } : j;
    }));
  }, [w, r]);
  At(() => {
    const I = (z) => {
      const tt = z;
      return !!tt && (tt.tagName === "INPUT" || tt.tagName === "TEXTAREA" || tt.isContentEditable);
    }, D = (z) => z instanceof Element && !!z.closest("input, select, button, textarea, option, label, [data-canvas-control]"), W = (z) => {
      var F, q, Z, xt, L, T, G, Y, H, et, nt, Ct, yt, Et, $t, lt, Ft, Ot, kt, Mt, Zt, ie;
      const tt = t.current, ht = document.activeElement, ft = z.target instanceof Node && !!(tt != null && tt.contains(z.target)), rt = !!tt && (ht === tt || tt.contains(ht));
      if (!ft && !rt) return;
      if (M != null && M.current) {
        if (D(z.target) && (z.code === "Space" || z.key === "Enter") || z.key === "Tab" || z.ctrlKey || z.metaKey || z.altKey) return;
        const V = ku(z);
        if (V) {
          z.preventDefault();
          const J = X == null ? void 0 : X.current;
          V === "next" ? (F = J == null ? void 0 : J.next) == null || F.call(J) : V === "previous" ? (q = J == null ? void 0 : J.previous) == null || q.call(J) : V === "first" ? (Z = J == null ? void 0 : J.first) == null || Z.call(J) : V === "last" ? (xt = J == null ? void 0 : J.last) == null || xt.call(J) : (L = J == null ? void 0 : J.end) == null || L.call(J);
        } else D(z.target) || z.preventDefault();
        return;
      }
      if (D(z.target)) return;
      if (z.code === "Space" && !I(z.target)) {
        b(!0), z.preventDefault();
        return;
      }
      if (I(z.target)) {
        if (z.key === "Escape")
          z.preventDefault(), h(null), (T = e.current) == null || T.blur(), (G = t.current) == null || G.focus();
        else if ((z.key === "Delete" || z.key === "Backspace") && !o.current) {
          const V = r.current;
          d(V) && z.preventDefault();
        }
        return;
      }
      const st = r.current, pt = bu(z);
      if (pt) {
        if (z.preventDefault(), pt === "redo") {
          const V = x.current.pop();
          V && (p.current.push(n.current), v(V), l(), m("다시 실행"));
        } else {
          const V = p.current.pop();
          V && (x.current.push(n.current), v(V), l(), m("실행 취소"));
        }
        c(/* @__PURE__ */ new Set());
        return;
      }
      const _ = z.metaKey || z.ctrlKey;
      if (_ && z.key.toLowerCase() === "c") {
        z.preventDefault(), k.copySelected();
        return;
      }
      if (_ && z.key.toLowerCase() === "v") return;
      if (_ && z.key.toLowerCase() === "d") {
        z.preventDefault(), k.duplicateSelected();
        return;
      }
      if (_ && z.key.toLowerCase() === "g") {
        if (z.preventDefault(), z.shiftKey)
          st.size > 0 && (w((V) => V.map((J) => st.has(J.id) ? { ...J, groupId: void 0 } : J)), m("그룹 해제됨"));
        else if (st.size > 1) {
          const V = y("g");
          w((J) => J.map((St) => st.has(St.id) ? { ...St, groupId: V } : St)), m(`${st.size}개 그룹화됨`);
        }
        return;
      }
      if (_ && z.shiftKey && z.code === "KeyL") {
        z.preventDefault(), st.size > 0 && k.toggleLocked();
        return;
      }
      if (_ && z.key.toLowerCase() === "a") {
        z.preventDefault(), c(new Set(n.current.map((V) => V.id))), m(`전체 ${n.current.length}개 선택됨`);
        return;
      }
      if (z.key === "Delete" || z.key === "Backspace") {
        d(st) && z.preventDefault();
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
        const V = z.shiftKey ? 10 : 1;
        z.key === "ArrowLeft" && N(-V, 0), z.key === "ArrowRight" && N(V, 0), z.key === "ArrowUp" && N(0, -V), z.key === "ArrowDown" && N(0, V);
        return;
      }
      if (z.key === "Tab" && !o.current && n.current.length > 0) {
        z.preventDefault();
        const V = ((Y = n.current.find((It) => st.has(It.id))) == null ? void 0 : Y.id) ?? null, J = fu(n.current, V, z.shiftKey ? -1 : 1);
        if (!J) return;
        c(/* @__PURE__ */ new Set([J])), (et = (H = f == null ? void 0 : f.current) == null ? void 0 : H.revealShape) == null || et.call(H, J);
        const St = n.current.find((It) => It.id === J);
        St && m(`${St.type} 선택됨: ${an(St) || "내용 없음"}`);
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
        const V = n.current.find((J) => st.has(J.id));
        V && !V.locked && u.includes(V.type) && (z.preventDefault(), h(V.id));
        return;
      }
      if (z.key === "Escape") {
        if (i.current.kind === "connect") {
          z.preventDefault(), a({ kind: "none" });
          return;
        }
        if (o.current) {
          z.preventDefault(), h(null), (Zt = e.current) == null || Zt.blur(), (ie = t.current) == null || ie.focus(), g("select");
          return;
        }
        c(/* @__PURE__ */ new Set()), g("select");
        return;
      }
      const U = wu(z);
      U && (z.preventDefault(), s.current = U, g(U));
    }, A = (z) => {
      const tt = t.current;
      !tt || !(document.activeElement === tt || tt.contains(document.activeElement)) || z.code === "Space" && b(!1);
    }, j = (z) => {
      const tt = t.current;
      if (!tt) return;
      const ht = document.activeElement, ft = ht === tt || tt.contains(ht), rt = z.target instanceof Node && tt.contains(z.target);
      if (!ft && !rt || I(z.target) || I(ht) || D(z.target)) return;
      const st = eu(z.clipboardData);
      z.preventDefault(), k.pasteContent(st).then((pt) => {
        pt || m("붙여넣을 내용이 없습니다");
      });
    };
    return window.addEventListener("keydown", W), window.addEventListener("keyup", A), document.addEventListener("paste", j), () => {
      window.removeEventListener("keydown", W), window.removeEventListener("keyup", A), document.removeEventListener("paste", j);
    };
  }, [
    C,
    S,
    w,
    t,
    y,
    d,
    o,
    e,
    x,
    N,
    l,
    g,
    p,
    c,
    r,
    m,
    h,
    b,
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
function Su() {
  return typeof navigator < "u" && navigator.maxTouchPoints > 0 ? !0 : typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(any-pointer: coarse)").matches;
}
function $u(t, e) {
  return e && Un(t);
}
function Cu(t, e) {
  return !t || Un(e);
}
function Ke(t, e) {
  return [(t[0] - e.x) * e.z, (t[1] - e.y) * e.z];
}
function ci(t, e, n, r, o, i) {
  if (r === "raw") {
    let u = t[t.length - 1];
    for (let b = 0; b < e.length; b++) {
      const h = e[b];
      if (t.length >= Te.maxDrawPoints) return;
      if (!(u && h[0] === u[0] && h[1] === u[1])) {
        if (t.push(h), o) {
          const v = i == null ? void 0 : i[b], m = o.length > 0 ? o[o.length - 1] : 0.5;
          o.push(v !== void 0 && Number.isFinite(v) && v > 0 ? Math.min(1, v) : m);
        }
        u = h;
      }
    }
    return;
  }
  const a = Math.max(n, 0.1), s = 0.05 / a, p = 4 / a;
  let x = t[t.length - 1];
  for (const u of e) {
    if (!x) {
      t.push(u), x = u;
      continue;
    }
    const b = u[0] - x[0], h = u[1] - x[1], v = Math.hypot(b, h);
    if (v < s) continue;
    const m = Math.max(1, Math.ceil(v / p)), w = Math.min(m, Te.maxDrawPoints - t.length);
    if (w <= 0) return;
    for (let d = 1; d <= w; d++) {
      const c = [
        x[0] + b * (d / m),
        x[1] + h * (d / m)
      ];
      t.push(c);
    }
    x = t[t.length - 1];
  }
}
function Iu(t) {
  const e = (t.points ?? []).map(([s, p]) => [s, p]);
  if (e.length === 0) return t;
  let n = e[0][0], r = e[0][1], o = n, i = r;
  for (const [s, p] of e)
    n = Math.min(n, s), r = Math.min(r, p), o = Math.max(o, s), i = Math.max(i, p);
  const a = { ...t, points: e, x: n, y: r, w: o - n, h: i - r };
  return t.pressures && t.pressures.length === e.length ? a.pressures = [...t.pressures] : delete a.pressures, a;
}
function li(t, e, n) {
  if (e.type !== "draw") return;
  const r = e.points ?? [];
  if (r.length === 0) return;
  const o = e.strokeWidth ?? 3, i = e.drawMode ?? "pen", a = wn(e);
  if (t.save(), t.globalAlpha = i === "highlighter" ? 0.35 : 1, t.fillStyle = a, r.length === 1 && e.inkStyle === void 0) {
    const [u, b] = Ke(r[0], n);
    t.beginPath(), t.arc(u, b, Math.max(On(o, i) * n.z, 0.5), 0, Math.PI * 2), t.fill(), t.restore();
    return;
  }
  if (typeof Path2D == "function") {
    const u = Er(e);
    t.scale(n.z, n.z), t.translate(-n.x, -n.y);
    const b = new Path2D(u.d);
    u.filled ? t.fill(b) : (t.strokeStyle = a, t.lineWidth = u.width, t.lineCap = "round", t.lineJoin = "round", t.stroke(b)), t.restore();
    return;
  }
  if (r.length === 1 || e.inkStyle === "raw" && r.every(([u, b]) => u === r[0][0] && b === r[0][1])) {
    const [u, b] = Ke(r[0], n);
    t.beginPath(), t.arc(u, b, On(o, i) * n.z, 0, Math.PI * 2), t.fill(), t.restore();
    return;
  }
  if (_i(e)) {
    const u = Hi(r, e.pressures, o);
    if (u.length > 0) {
      t.beginPath();
      const [b, h] = Ke([u[0][0], u[0][1]], n);
      t.moveTo(b, h);
      for (let v = 1; v < u.length; v++) {
        const [m, w] = Ke([u[v][0], u[v][1]], n);
        t.lineTo(m, w);
      }
      t.closePath(), t.fill();
    }
    t.restore();
    return;
  }
  if (e.inkStyle === "raw") {
    t.beginPath();
    const u = r.map((v) => Ke(v, n));
    t.moveTo(u[0][0], u[0][1]);
    for (let v = 1; v < u.length - 1; v++) {
      const [m, w] = u[v], [d, c] = u[v + 1];
      t.quadraticCurveTo(m, w, (m + d) / 2, (w + c) / 2);
    }
    const [b, h] = u[u.length - 1];
    t.lineTo(b, h), t.strokeStyle = a, t.lineWidth = On(o, i) * 2 * n.z, t.lineCap = "round", t.lineJoin = "round", t.stroke(), t.restore();
    return;
  }
  const s = Ai(r, o, i);
  if (s.length === 0) {
    t.restore();
    return;
  }
  t.beginPath();
  const [p, x] = Ke([s[0][0], s[0][1]], n);
  t.moveTo(p, x);
  for (let u = 1; u < s.length; u++) {
    const [b, h] = Ke([s[u][0], s[u][1]], n);
    t.lineTo(b, h);
  }
  t.closePath(), t.fill(), t.restore();
}
function zu(t, e, n, r) {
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
  for (const p of e) li(i, p, r);
  n && li(i, n, r), i.setTransform(1, 0, 0, 1, 0, 0);
}
const Xu = 400;
function Yu({
  drawing: t,
  containerRef: e,
  editorRef: n,
  pointers: r,
  interactionRef: o,
  editingIdRef: i,
  cameraRef: a,
  shapesRef: s,
  selectedRef: p,
  toolRef: x,
  penModeRef: u,
  activeColorRef: b,
  drawColorRef: h,
  drawCustomColorRef: v,
  drawStrokeWidth: m,
  drawInkStyle: w,
  eraserSettings: d,
  camera: c,
  shapes: l,
  selected: g,
  isSpaceDown: f,
  textualTypes: y,
  setShapes: k,
  setEditingId: C,
  applyInteraction: S,
  selectNow: M,
  beginHistory: X,
  cancelHistory: N,
  commit: I,
  onToolChange: D,
  expandToGroups: W,
  toPage: A,
  createId: j,
  liveStrokeCanvasRef: z,
  activeDrawRef: tt,
  pendingDrawsRef: ht,
  setIsPenMode: ft
}) {
  const rt = j, st = mt(null), pt = (Y, H) => {
    var yt;
    const et = ((yt = e.current) == null ? void 0 : yt.dataset.canvasActiveTool) === "text" ? "text" : x.current;
    if (et !== "note" && et !== "text") return;
    const nt = A(Y, H);
    if (et === "text") {
      const Et = new Map(s.current.map((lt) => [lt.id, lt])), $t = [...s.current].reverse().find((lt) => y.includes(lt.type) && nn(lt, nt.x, nt.y, a.current.z, Et, s.current));
      if ($t) {
        M(/* @__PURE__ */ new Set([$t.id])), C($t.id), x.current = "select", D("select");
        return;
      }
    }
    const Ct = et === "note" ? { id: rt(), type: "note", x: nt.x - 90, y: nt.y - 90, w: 180, h: 180, color: "yellow", text: "" } : { id: rt(), type: "text", x: nt.x, y: nt.y - 22, w: 220, h: 44, text: "" };
    I((Et) => [...Et, Ct]), M(/* @__PURE__ */ new Set([Ct.id])), C(Ct.id), x.current = "select", D("select");
  };
  At(() => {
    const Y = (et) => {
      var nt;
      u.current || et.target instanceof Element && et.target.closest('[role="textbox"], [data-canvas-inspector], [data-canvas-find], [data-canvas-minimap], [data-canvas-floating-bar]') || (nt = e.current) != null && nt.contains(et.target) && pt(et.clientX, et.clientY);
    }, H = (et) => {
      var nt;
      u.current && (et.target instanceof Element && et.target.closest("[data-canvas-editor]") || (et.preventDefault(), (nt = window.getSelection()) == null || nt.removeAllRanges()));
    };
    return window.addEventListener("click", Y, !0), document.addEventListener("selectstart", H, !0), () => {
      window.removeEventListener("click", Y, !0), document.removeEventListener("selectstart", H, !0);
    };
  }, [e, u]);
  const _ = () => {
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
    var Zt, ie, V;
    let H = x.current;
    const et = Y.target instanceof Element ? Y.target : Y.currentTarget, nt = Y.currentTarget.hasPointerCapture(Y.pointerId) || et.hasPointerCapture(Y.pointerId);
    if (!u.current && $u(Y, nt || Su()) && (N(), r.current.clear(), tt.current = null, Gn(
      z.current,
      ht.current,
      null,
      a.current,
      window.devicePixelRatio || 1
    ), S({ kind: "none" }), H !== "draw" && H !== "highlighter" && H !== "eraser" && (H = "draw", x.current = "draw", D("draw")), ft(!0)), u.current && Y.pointerType === "touch") {
      if (Y.cancelable && Y.preventDefault(), o.current.kind !== "none") return;
      r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY });
      try {
        Y.currentTarget.setPointerCapture(Y.pointerId);
      } catch {
      }
      r.current.size === 2 && _();
      return;
    }
    if (!Cu(u.current, Y)) {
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
      _();
      return;
    }
    if (r.current.size > 2) return;
    if (Y.button === 1 || f || H === "hand" || Y.button === 0 && H === "select" && Y.altKey) {
      S({ kind: "pan", startX: Y.clientX, startY: Y.clientY, camX: c.x, camY: c.y });
      return;
    }
    if (Y.button !== 0) return;
    const lt = A(Y.clientX, Y.clientY), Ft = p.current;
    if (yt || (C(null), (Zt = n.current) == null || Zt.blur(), (ie = e.current) == null || ie.focus()), H === "draw" || H === "highlighter") {
      const J = new Map(l.map((Lt) => [Lt.id, Lt])), St = [...l].reverse().find((Lt) => Lt.type === "note" && nn(Lt, lt.x, lt.y, c.z, J, l)), It = {
        id: rt(),
        type: "draw",
        x: lt.x,
        y: lt.y,
        w: 0,
        h: 0,
        points: [[lt.x, lt.y]],
        color: h.current,
        ...v.current ? { strokeColor: v.current } : {},
        strokeWidth: m,
        inkStyle: w,
        drawMode: H === "highlighter" ? "highlighter" : "pen",
        ...St ? { parentId: St.id } : {},
        // Real stylus pressure shapes raw pen ink. Mouse, touch and the
        // highlighter keep an even width, as does smoothed ink.
        ...Y.pointerType === "pen" && Y.pressure > 0 && w === "raw" && H === "draw" ? { pressures: [Math.min(1, Y.pressure)] } : {}
      };
      t.start(It, Y);
      return;
    }
    if (H === "arrow" || H === "frame" || qs.includes(H)) {
      const J = H, St = H === "arrow" ? { id: rt(), type: "arrow", x: lt.x, y: lt.y, w: 0, h: 0, color: b.current } : H === "frame" ? { id: rt(), type: "frame", x: lt.x, y: lt.y, w: 0, h: 0, text: "프레임" } : { id: rt(), type: J, x: lt.x, y: lt.y, w: 0, h: 0, color: b.current, text: "" };
      X(), k((It) => [...It, St]), S({ kind: "creating", id: St.id, startX: lt.x, startY: lt.y });
      return;
    }
    if (H === "note" || H === "text") {
      pt(Y.clientX, Y.clientY);
      return;
    }
    if (H === "eraser") {
      X();
      const J = d ?? Qe, St = Rr[J.size] ?? Ri, It = { inkOnly: J.inkOnly, wholeStroke: J.wholeStroke };
      k((Lt) => Lc(Lt, lt.x, lt.y, St, c.z, It)), S({ kind: "erasing", lastX: lt.x, lastY: lt.y, radius: St, ...It });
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
    const Ot = new Map(l.map((J) => [J.id, J])), kt = i.current ? l.find((J) => J.id === i.current) : void 0, Mt = yt && kt ? kt : [...l].reverse().find((J) => nn(J, lt.x, lt.y, c.z, Ot, l));
    if (!Mt)
      st.current = null;
    else {
      const J = Date.now(), St = !Y.shiftKey && y.includes(Mt.type) && ((V = st.current) == null ? void 0 : V.id) === Mt.id && J - st.current.time < Xu, It = St && !Mt.locked ? Mt.id : void 0;
      st.current = St ? null : { id: Mt.id, time: J };
      const Lt = Y.shiftKey ? new Set(Ft).add(Mt.id) : Ft.has(Mt.id) ? Ft : /* @__PURE__ */ new Set([Mt.id]), Bt = W(Lt);
      M(Bt);
      const Ht = /* @__PURE__ */ new Map(), ke = new Set(l.filter((zt) => !zt.locked).map((zt) => zt.id));
      for (const zt of l) {
        if (zt.locked) continue;
        const Jt = zt.parentId !== void 0 && Bt.has(zt.parentId) && ke.has(zt.parentId);
        (Bt.has(zt.id) || Jt) && Ht.set(zt.id, zt);
      }
      for (const zt of l) {
        if (zt.type !== "frame" || zt.locked || !Bt.has(zt.id)) continue;
        const Jt = Xt(zt);
        for (const Vt of l) {
          if (Vt.id === zt.id || Vt.locked || Ht.has(Vt.id)) continue;
          const ae = ce(Vt);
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
    const et = A(Y.clientX, Y.clientY), nt = ce(H);
    X(), S({
      kind: "rotate",
      id: H.id,
      startAngle: Math.atan2(et.y - nt.y, et.x - nt.x),
      startRotation: H.rotation ?? 0
    });
  }, onSelectionRotateHandleDown: (Y) => {
    Y.stopPropagation(), Y.cancelable && Y.preventDefault();
    const H = s.current, et = [...p.current].filter((yt) => H.some((Et) => Et.id === yt && !Et.locked)), nt = sa(H, new Set(et));
    if (!nt) return;
    r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY });
    try {
      Y.currentTarget.setPointerCapture(Y.pointerId);
    } catch {
    }
    const Ct = A(Y.clientX, Y.clientY);
    X(), S({ kind: "rotate-selection", ids: et, pivot: nt, startAngle: Math.atan2(Ct.y - nt.y, Ct.x - nt.x), start: H });
  }, onConnectHandleDown: (Y, H) => {
    Y.stopPropagation(), r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY });
    const et = A(Y.clientX, Y.clientY);
    S({ kind: "connect", fromId: H.id, toX: et.x, toY: et.y, hoverId: null });
  }, onBendHandleDown: (Y, H) => {
    Y.stopPropagation(), !H.locked && (r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY }), X(), S({ kind: "bend", id: H.id }));
  }, onOrthogonalSegmentHandleDown: (Y, H, et) => {
    Y.stopPropagation(), r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY }), !H.locked && (X(), S({ kind: "orthogonal-segment", id: H.id, segmentIndex: et }));
  }, onArrowEndpointDown: (Y, H, et) => {
    Y.stopPropagation(), !H.locked && (r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY }), X(), S({ kind: "arrow-endpoint", id: H.id, endpoint: et, hoverId: null }));
  } };
}
function Nu({
  pointers: t,
  interactionRef: e,
  cameraRef: n,
  toPage: r,
  shapesRef: o,
  setShapes: i,
  setEditingId: a,
  setEraserPos: s,
  setGuides: p,
  setAnnouncement: x,
  applyInteraction: u,
  selectNow: b,
  expandToGroups: h,
  endHistory: v,
  commit: m,
  onToolChange: w,
  createId: d,
  drawing: c
}) {
  const l = d;
  At(() => {
    const g = (f) => {
      var k, C;
      if (!t.current.delete(f.pointerId)) return;
      try {
        (C = (k = f.target) == null ? void 0 : k.releasePointerCapture) == null || C.call(k, f.pointerId);
      } catch {
      }
      const y = e.current;
      if (y.kind !== "none") {
        if (y.kind === "pinch") {
          t.current.size < 2 && u({ kind: "none" });
          return;
        }
        if (p([]), y.kind === "lasso") {
          if (f.type === "pointerup") {
            const S = r(f.clientX, f.clientY), M = y.points[y.points.length - 1], X = M && Math.hypot(S.x - M.x, S.y - M.y) > 1e-9 ? [...y.points, S] : y.points, N = X.length >= 3 ? o.current.filter((D) => !D.locked && Ic(ce(D), X)).map((D) => D.id) : [], I = y.additive ? y.baseSelection : [];
            b(h(/* @__PURE__ */ new Set([...I, ...N]))), x(N.length > 0 ? `${N.length}개 올가미 선택됨` : "올가미 안에 선택할 항목이 없습니다");
          }
          u({ kind: "none" });
          return;
        }
        if (y.kind === "erasing") {
          if (f.type === "pointerup") {
            const S = r(f.clientX, f.clientY);
            i((M) => jr(
              M,
              { x: y.lastX, y: y.lastY },
              S,
              y.radius,
              n.current.z,
              y
            ));
          }
          s(null), v(), u({ kind: "none" });
          return;
        }
        if (y.kind === "connect") {
          const M = o.current.find((j) => j.id === y.fromId);
          if (u({ kind: "none" }), !M) return;
          const X = { x: y.toX, y: y.toY }, N = ce(M);
          if (!y.hoverId && Math.hypot(X.x - N.x, X.y - N.y) < 30) return;
          const I = [];
          let D = y.hoverId, W = null;
          if (!D) {
            const j = Gr(
              M,
              { x: X.x - Math.abs(M.w) / 2, y: X.y - Math.abs(M.h) / 2 },
              l()
            );
            I.push(j), W = j, D = j.id;
          }
          const A = Vr(M.id, D, l());
          I.push(A), m((j) => [...j, ...I]), W ? (b(/* @__PURE__ */ new Set([W.id])), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (z) => {
            z();
          })(() => a(W.type === "image" ? null : W.id)), x("개체 생성 및 연결됨")) : (b(/* @__PURE__ */ new Set([A.id])), typeof requestAnimationFrame == "function" ? requestAnimationFrame(() => a(A.id)) : a(A.id), x("연결 생성됨"));
          return;
        }
        if (y.kind === "bend") {
          v(), u({ kind: "none" });
          return;
        }
        if (y.kind === "drawing") {
          c.finish(f);
          return;
        }
        if (y.kind === "creating") {
          i((S) => S.map((M) => {
            if (M.id !== y.id) return M;
            const X = Math.abs(M.w) < 4 && Math.abs(M.h) < 4 ? {
              ...M,
              w: M.type === "arrow" ? 200 : M.type === "frame" ? 480 : 180,
              h: M.type === "arrow" ? 0 : M.type === "frame" ? 320 : 120
            } : M;
            if (X.type === "arrow") return X;
            const N = qt(X);
            return { ...X, x: N.minX, y: N.minY, w: N.maxX - N.minX, h: N.maxY - N.minY };
          })), v(), b(/* @__PURE__ */ new Set([y.id])), w("select"), u({ kind: "none" });
          return;
        }
        if ((y.kind === "move" || y.kind === "resize" || y.kind === "rotate" || y.kind === "rotate-selection" || y.kind === "orthogonal-segment" || y.kind === "arrow-endpoint") && v(), y.kind === "move" && y.editOnReleaseId && f.type === "pointerup") {
          const S = r(f.clientX, f.clientY);
          Math.hypot(S.x - y.startX, S.y - y.startY) * n.current.z <= Hc && a(y.editOnReleaseId);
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
    b,
    h,
    x,
    a,
    p,
    s,
    i,
    o,
    r,
    m
  ]);
}
function qr() {
  return typeof navigator > "u" ? !1 : /iPad|iPhone|iPod/.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
}
function Ar(t) {
  let e = [];
  if (!qr() && typeof t.getCoalescedEvents == "function")
    try {
      e = t.getCoalescedEvents();
    } catch {
    }
  return [...e, t].filter((n) => Number.isFinite(n.clientX) && Number.isFinite(n.clientY));
}
function Pu({
  objectSnapEnabled: t,
  containerRef: e,
  pointers: n,
  interactionRef: r,
  cameraRef: o,
  shapesRef: i,
  setCamera: a,
  setShapes: s,
  setEraserPos: p,
  setGuides: x,
  applyInteraction: u,
  selectNow: b,
  expandToGroups: h,
  toPage: v,
  drawing: m
}) {
  At(() => {
    const w = (d) => {
      var f, y;
      if (!n.current.has(d.pointerId)) return;
      n.current.set(d.pointerId, { x: d.clientX, y: d.clientY });
      const c = r.current;
      if (c.kind === "none") return;
      const l = o.current;
      if (c.kind === "pinch") {
        if (n.current.size < 2) return;
        const [k, C] = [...n.current.values()], S = Math.hypot(C.x - k.x, C.y - k.y) || 1, M = (k.x + C.x) / 2, X = (k.y + C.y) / 2, N = (f = e.current) == null ? void 0 : f.getBoundingClientRect();
        if (!N) return;
        const I = Math.min(_c, Math.max(Ac, c.startZoom * (S / c.startDist))), D = c.camX + (c.startMidX - N.left) / c.startZoom, W = c.camY + (c.startMidY - N.top) / c.startZoom;
        a({ x: D - (M - N.left) / I, y: W - (X - N.top) / I, z: I });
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
        const k = Ar(d).map((M) => v(M.clientX, M.clientY)), C = [{ x: c.lastX, y: c.lastY }, ...k];
        s((M) => {
          let X = M;
          for (let N = 1; N < C.length; N++)
            X = jr(X, C[N - 1], C[N], c.radius, l.z, c);
          return X;
        });
        const S = k.at(-1);
        S && (p(S), u({ ...c, lastX: S.x, lastY: S.y }));
        return;
      }
      if (c.kind === "connect") {
        const k = i.current, C = new Map(k.map((M) => [M.id, M])), S = [...k].reverse().find((M) => M.id !== c.fromId && Bn.includes(M.type) && nn(M, g.x, g.y, l.z, C, k));
        u({ ...c, toX: g.x, toY: g.y, hoverId: (S == null ? void 0 : S.id) ?? null });
        return;
      }
      if (c.kind === "bend") {
        const k = i.current, C = k.find((A) => A.id === c.id);
        if (!C) return;
        const S = ue(C, new Map(k.map((A) => [A.id, A])), k), M = S.end.x - S.start.x, X = S.end.y - S.start.y, N = Math.hypot(M, X) || 1, I = (S.start.x + S.end.x) / 2, D = (S.start.y + S.end.y) / 2, W = (g.x - I) * (-X / N) + (g.y - D) * (M / N);
        s((A) => A.map((j) => j.id === c.id ? { ...j, bend: W } : j));
        return;
      }
      if (c.kind === "orthogonal-segment") {
        const k = i.current, C = k.find((W) => W.id === c.id);
        if (!C) return;
        const S = ue(C, new Map(k.map((W) => [W.id, W])), k), M = S.routing === "orthogonal" ? S.pathPoints : void 0;
        if (!M || M.length < 2) return;
        const X = M[c.segmentIndex], N = M[c.segmentIndex + 1];
        if (!X || !N) return;
        const I = X.x === N.x ? g.x : g.y, D = rc(M, c.segmentIndex, I);
        s((W) => W.map((A) => A.id === c.id ? { ...A, routing: "orthogonal", orthogonalVariant: void 0, orthogonalWaypoints: D.slice(1, -1).map((j) => ({ x: j.x, y: j.y })) } : A));
        return;
      }
      if (c.kind === "arrow-endpoint") {
        const k = i.current, C = k.find((D) => D.id === c.id);
        if (!C) return;
        const S = new Map(k.map((D) => [D.id, D])), M = ue(C, S, k), X = c.endpoint === "start" ? M.end : M.start, N = [...k].reverse().find((D) => D.id !== C.id && Bn.includes(D.type) && nn(D, g.x, g.y, l.z, S, k)), I = N ? Re(N, X.x, X.y) : { x: g.x, y: g.y };
        u({ ...c, hoverId: (N == null ? void 0 : N.id) ?? null }), s((D) => D.map((W) => {
          if (W.id !== C.id) return W;
          const A = c.endpoint === "start" ? I : X, j = c.endpoint === "end" ? I : X;
          return {
            ...W,
            x: A.x,
            y: A.y,
            w: j.x - A.x,
            h: j.y - A.y,
            fromId: c.endpoint === "start" ? N == null ? void 0 : N.id : W.fromId,
            toId: c.endpoint === "end" ? N == null ? void 0 : N.id : W.toId
          };
        }));
        return;
      }
      if (c.kind === "marquee") {
        u({ ...c, curX: g.x, curY: g.y });
        const k = Math.min(c.startX, g.x), C = Math.max(c.startX, g.x), S = Math.min(c.startY, g.y), M = Math.max(c.startY, g.y), X = Math.min(c.screenStartX, d.clientX), N = Math.max(c.screenStartX, d.clientX), I = Math.min(c.screenStartY, d.clientY), D = Math.max(c.screenStartY, d.clientY), W = /* @__PURE__ */ new Map();
        (y = e.current) == null || y.querySelectorAll("[data-canvas-shape-id]").forEach((j) => {
          const z = j.dataset.canvasShapeId;
          z && W.set(z, j.getBoundingClientRect());
        });
        const A = i.current.filter((j) => {
          if (j.locked) return !1;
          const z = W.get(j.id);
          if (z)
            return z.right >= X && z.left <= N && z.bottom >= I && z.top <= D;
          const tt = Xt(j);
          return tt.maxX >= k && tt.minX <= C && tt.maxY >= S && tt.minY <= M;
        }).map((j) => j.id);
        b(h(new Set(A)));
        return;
      }
      if (c.kind === "lasso") {
        const k = 2 / Math.max(l.z, 0.1);
        let C = c.points;
        for (const S of Ar(d)) {
          const M = v(S.clientX, S.clientY), X = C[C.length - 1];
          (!X || Math.hypot(M.x - X.x, M.y - X.y) >= k) && (C = [...C, M]);
        }
        C !== c.points && u({ ...c, points: C });
        return;
      }
      if (c.kind === "move") {
        let k = g.x - c.startX, C = g.y - c.startY;
        const S = c.origin;
        if (t) {
          const M = (() => {
            let I = 1 / 0, D = 1 / 0, W = -1 / 0, A = -1 / 0;
            return S.forEach((j) => {
              const z = Xt({ ...j, x: j.x + k, y: j.y + C });
              I = Math.min(I, z.minX), D = Math.min(D, z.minY), W = Math.max(W, z.maxX), A = Math.max(A, z.maxY);
            }), { minX: I, minY: D, maxX: W, maxY: A };
          })(), X = i.current.filter((I) => !S.has(I.id)), N = Tc(M, X, l.z);
          k += N.dx, C += N.dy, x(N.guides);
        } else
          x([]);
        s((M) => M.map((X) => {
          var I;
          const N = S.get(X.id);
          return N ? {
            ...X,
            x: N.x + k,
            y: N.y + C,
            points: (I = N.points) == null ? void 0 : I.map(([D, W]) => [D + k, W + C]),
            ...N.type === "arrow" && N.orthogonalWaypoints ? { orthogonalWaypoints: N.orthogonalWaypoints.map((D) => ({ x: D.x + k, y: D.y + C })) } : {}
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
        s((k) => k.map((C) => C.id === c.id ? { ...C, w: g.x - c.startX, h: g.y - c.startY } : C));
        return;
      }
      if (c.kind === "rotate") {
        const k = i.current.find((X) => X.id === c.id);
        if (!k) return;
        const C = ce(k), S = Math.atan2(g.y - C.y, g.x - C.x);
        let M = c.startRotation + (S - c.startAngle);
        d.shiftKey && (M = Math.round(M / (Math.PI / 12)) * (Math.PI / 12)), s((X) => X.map((N) => N.id === c.id ? { ...N, rotation: M } : N));
        return;
      }
      if (c.kind === "rotate-selection") {
        const { pivot: k } = c;
        let C = Math.atan2(g.y - k.y, g.x - k.x) - c.startAngle;
        d.shiftKey && (C = Math.round(C / (Math.PI / 12)) * (Math.PI / 12));
        const S = new Set(c.ids), M = new Map(Or(c.start, S, C, k).filter((X, N) => X !== c.start[N]).map((X) => [X.id, X]));
        s((X) => X.map((N) => M.get(N.id) ?? N));
        return;
      }
      if (c.kind === "resize") {
        const { start: k, handle: C } = c, S = Hn(k, g.x, g.y);
        s((M) => M.map((X) => {
          if (X.id !== k.id) return X;
          let { x: N, y: I, w: D, h: W } = k;
          if (C.includes("e") && (D = Math.max(20, S.x - k.x)), C.includes("s") && (W = Math.max(20, S.y - k.y)), C.includes("w")) {
            const A = k.x + k.w;
            N = Math.min(S.x, A - 20), D = A - N;
          }
          if (C.includes("n")) {
            const A = k.y + k.h;
            I = Math.min(S.y, A - 20), W = A - I;
          }
          return { ...X, x: N, y: I, w: D, h: W, manualSize: X.type === "text" ? !0 : X.manualSize };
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
    b,
    i,
    v
  ]);
}
function Eu(t) {
  Pu(t), Nu(t);
}
const Lu = Math.PI * 2;
function bn(t, e) {
  return Math.hypot(t[0] - e[0], t[1] - e[1]);
}
function Tu(t) {
  let e = 0;
  for (let n = 1; n < t.length; n++) e += bn(t[n - 1], t[n]);
  return e;
}
function Zr(t, e, n) {
  const r = n[0] - e[0], o = n[1] - e[1], i = r * r + o * o;
  if (i === 0) return bn(t, e);
  const a = Math.max(0, Math.min(1, ((t[0] - e[0]) * r + (t[1] - e[1]) * o) / i));
  return Math.hypot(t[0] - (e[0] + a * r), t[1] - (e[1] + a * o));
}
function _r(t, e) {
  if (t.length < 3) return [...t];
  let n = 0, r = 0;
  for (let a = 1; a < t.length - 1; a++) {
    const s = Zr(t[a], t[0], t[t.length - 1]);
    s > n && (n = s, r = a);
  }
  if (n <= e) return [t[0], t[t.length - 1]];
  const o = _r(t.slice(0, r + 1), e), i = _r(t.slice(r), e);
  return [...o.slice(0, -1), ...i];
}
function ui(t, e) {
  let n = 0;
  for (const r of t) {
    let o = 1 / 0;
    for (let i = 0; i < e.length; i++)
      o = Math.min(o, Zr(r, e[i], e[(i + 1) % e.length]));
    n += o;
  }
  return n / t.length;
}
function Ir(t, e) {
  const n = [];
  for (let r = 0; r < t.length; r++) {
    const o = t[r], i = t[(r + 1) % t.length], a = Math.max(1, Math.ceil(bn(o, i) / e));
    for (let s = 0; s < a; s++) {
      const p = s / a;
      n.push([o[0] + (i[0] - o[0]) * p, o[1] + (i[1] - o[1]) * p]);
    }
  }
  return n.push([t[0][0], t[0][1]]), n;
}
function di(t, e, n, r, o) {
  const i = [];
  for (let a = 0; a <= o; a++) {
    const s = a / o * Lu;
    i.push([t + n * Math.cos(s), e + r * Math.sin(s)]);
  }
  return i;
}
function Du(t, e = 24) {
  const n = [];
  for (const S of t) {
    const M = n[n.length - 1];
    (!M || bn(M, S) > 0.01) && n.push(S);
  }
  if (n.length < 2) return null;
  let r = 1 / 0, o = 1 / 0, i = -1 / 0, a = -1 / 0;
  for (const [S, M] of n)
    r = Math.min(r, S), o = Math.min(o, M), i = Math.max(i, S), a = Math.max(a, M);
  const s = i - r, p = a - o, x = Math.hypot(s, p);
  if (x < e) return null;
  const u = n[0], b = n[n.length - 1], h = Tu(n), v = bn(u, b);
  if (v >= x * 0.8 && Math.max(...n.map((M) => Zr(M, u, b))) <= Math.max(3, v * 0.07) && h <= v * 1.15)
    return { kind: "line", points: [[u[0], u[1]], [b[0], b[1]]] };
  if (v > Math.max(x * 0.25, 12) || n.length < 8) return null;
  const m = (r + i) / 2, w = (o + a) / 2, d = Math.max(s / 2, 1), c = Math.max(p / 2, 1);
  let l = 0;
  for (const [S, M] of n) {
    const X = Math.hypot((S - m) / d, (M - w) / c);
    l += Math.abs(X - 1) * Math.min(d, c);
  }
  l /= n.length;
  const g = [...n.slice(0, -1), u], f = _r(g, x * 0.09).slice(0, -1), y = f.length, k = y >= 3 ? ui(n, f) : 1 / 0, C = Math.max(2, x / 60);
  if (y >= 3 && y <= 6 && k < l * 0.8 && k <= x * 0.05) {
    if (y === 4) {
      const S = [[r, o], [i, o], [i, a], [r, a]];
      return ui(n, S) <= x * 0.06 ? { kind: "rectangle", points: Ir(S, C) } : { kind: "rectangle", points: Ir(f, C) };
    }
    return { kind: y === 3 ? "triangle" : "polygon", points: Ir(f, C) };
  }
  if (l <= Math.min(d, c) * 0.18 + 2) {
    const S = Math.abs(d - c) <= Math.max(d, c) * 0.15, M = (d + c) / 2;
    return S ? { kind: "circle", points: di(m, w, M, M, 72) } : { kind: "ellipse", points: di(m, w, d, c, 72) };
  }
  return null;
}
const Fu = 550, Ou = 6, Wu = 28;
function Au(t) {
  const e = mt(t);
  e.current = t;
  const n = mt([]), r = mt([]), o = mt(null), i = mt(null), a = mt(null), s = mt(null), p = be(() => {
    const x = () => {
      s.current !== null && clearTimeout(s.current), s.current = null;
    }, u = () => {
      var k;
      s.current = null;
      const c = e.current, l = a.current, g = c.activeDrawRef.current;
      if (!c.holdToShape || !l || l.snapped || (g == null ? void 0 : g.id) !== l.shapeId || !g.points) return;
      v(), m();
      const f = Math.max(c.cameraRef.current.z, 0.1), y = Du(g.points, Wu / f);
      if (y) {
        if (l.snapped = !0, g.pressures && g.pressures.length > 0) {
          const C = g.pressures.reduce((S, M) => S + M, 0) / g.pressures.length;
          g.pressures = y.points.map(() => C);
        }
        g.points = y.points, h(), (k = c.onShapeRecognized) == null || k.call(c, y.kind);
      }
    }, b = (c, l) => {
      const g = a.current;
      !e.current.holdToShape || !g || g.snapped || g.anchor && Math.hypot(c - g.anchor.x, l - g.anchor.y) <= Ou || (g.anchor = { x: c, y: l }, x(), s.current = setTimeout(u, Fu));
    }, h = () => {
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
    }, m = () => {
      var y;
      const c = e.current, l = c.activeDrawRef.current, g = n.current.splice(0), f = r.current.splice(0);
      (l == null ? void 0 : l.id) === ((y = a.current) == null ? void 0 : y.shapeId) && (l != null && l.points) && ci(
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
        v(), n.current = [], r.current = [], x(), a.current = { shapeId: c.id, pointerId: l.pointerId, raw: !1, anchor: null, snapped: !1 }, e.current.activeDrawRef.current = c, e.current.applyInteraction({ kind: "drawing", id: c.id, pointerId: l.pointerId }), Number.isFinite(l.clientX) && Number.isFinite(l.clientY) && b(l.clientX, l.clientY), h();
      },
      move(c) {
        const l = e.current, g = a.current, f = l.activeDrawRef.current;
        if (!(!g || g.pointerId !== c.pointerId || (f == null ? void 0 : f.id) !== g.shapeId || !f.points || l.interactionRef.current.kind !== "drawing")) {
          if (c.type === "pointerrawupdate") {
            if (qr()) return;
            g.raw = !0;
          } else if (g.raw)
            return;
          if (!g.snapped) {
            if (c.shiftKey) {
              v(), n.current = [], r.current = [];
              const y = l.toPage(c.clientX, c.clientY);
              f.points = [f.points[0], [y.x, y.y]], f.pressures && (f.pressures = [f.pressures[0], f.pressures[f.pressures.length - 1]]), h();
              return;
            }
            for (const y of Ar(c)) {
              const k = l.toPage(y.clientX, y.clientY);
              n.current.push([k.x, k.y]), r.current.push(y.pointerType === "pen" && y.pressure > 0 ? y.pressure : Number.NaN);
            }
            Number.isFinite(c.clientX) && Number.isFinite(c.clientY) && b(c.clientX, c.clientY), o.current === null && (o.current = requestAnimationFrame(() => {
              o.current = null, m(), h();
            }));
          }
        }
      },
      finish: (c, l = !1) => {
        const g = a.current;
        if (c && (g == null ? void 0 : g.pointerId) !== c.pointerId) return;
        const f = e.current;
        x(), v(), g != null && g.snapped && (n.current = []), g != null && g.snapped && (r.current = []), m();
        const y = f.activeDrawRef.current;
        if (g && (y == null ? void 0 : y.id) === g.shapeId && y.points) {
          if (!g.snapped && (c == null ? void 0 : c.type) === "pointerup" && Number.isFinite(c.clientX) && Number.isFinite(c.clientY)) {
            const k = f.toPage(c.clientX, c.clientY);
            ci(
              y.points,
              [[k.x, k.y]],
              f.cameraRef.current.z,
              y.type === "draw" ? y.inkStyle : void 0,
              y.pressures,
              [Number.NaN]
            );
          }
          f.pendingDrawsRef.current.push(Iu(y)), f.activeDrawRef.current = null, f.pointers.current.delete(g.pointerId), f.interactionRef.current.kind === "drawing" && f.applyInteraction({ kind: "none" }), h();
        }
        a.current = null, l ? (i.current !== null && cancelAnimationFrame(i.current), w()) : i.current === null && (i.current = requestAnimationFrame(w));
      },
      cancel() {
        var g;
        x(), v(), n.current = [], r.current = [];
        const c = e.current, l = a.current;
        l && ((g = c.activeDrawRef.current) == null ? void 0 : g.id) === l.shapeId && (c.activeDrawRef.current = null, c.pointers.current.delete(l.pointerId), c.interactionRef.current.kind === "drawing" && c.applyInteraction({ kind: "none" }), h()), a.current = null;
      }
    };
  }, []);
  return At(() => {
    const x = t.containerRef.current, u = (m) => {
      m.target === x && e.current.pointers.current.has(m.pointerId) && !(x != null && x.hasPointerCapture(m.pointerId)) && p.finish(m);
    }, b = () => {
      p.finish(void 0, !0);
      const m = e.current;
      m.interactionRef.current.kind === "pinch" && m.applyInteraction({ kind: "none" }), m.interactionRef.current.kind === "none" && m.pointers.current.clear();
    }, h = () => {
      document.visibilityState === "hidden" && b();
    }, v = (m) => {
      m.key === "Escape" && a.current && m.target instanceof Node && (x != null && x.contains(m.target)) && (m.preventDefault(), p.cancel());
    };
    return window.addEventListener("pointerrawupdate", p.move), window.addEventListener("blur", b), window.addEventListener("keydown", v), document.addEventListener("visibilitychange", h), x == null || x.addEventListener("lostpointercapture", u), () => {
      window.removeEventListener("pointerrawupdate", p.move), window.removeEventListener("blur", b), window.removeEventListener("keydown", v), document.removeEventListener("visibilitychange", h), x == null || x.removeEventListener("lostpointercapture", u), o.current !== null && cancelAnimationFrame(o.current), i.current !== null && cancelAnimationFrame(i.current), s.current !== null && clearTimeout(s.current), s.current = null, o.current = null, i.current = null, n.current = [], a.current = null;
    };
  }, [p, t.containerRef]), p;
}
function _u({ containerRef: t, penModeRef: e, toolRef: n }) {
  At(() => {
    const r = t.current;
    if (!r) return;
    const o = r.ownerDocument, i = o.defaultView, a = /* @__PURE__ */ new Set(), s = (u) => {
      const b = Array.from(u.changedTouches), h = u.type !== "touchstart" && b.some((l) => a.has(l.identifier));
      if (u.type !== "touchstart")
        for (const l of b) a.delete(l.identifier);
      if (u.type === "touchcancel") return;
      const v = u.target instanceof Element ? u.target : null;
      if (v != null && v.closest("button, input, textarea, select, a, [data-canvas-inspector], [data-canvas-pen-palette]")) return;
      const m = n.current, w = m === "draw" || m === "highlighter" || m === "eraser", d = b.some((l) => l.touchType === "stylus"), c = u.type === "touchstart" && qr() && m !== "note" && m !== "text" && !(v != null && v.closest('[contenteditable="true"]')) && b.some((l) => {
        const g = l.radiusX || 0;
        return l.clientX - g < 10 || l.clientX + g > ((i == null ? void 0 : i.innerWidth) ?? 1 / 0) - 10;
      });
      if (!(!h && !e.current && !w && !d && !c)) {
        if (u.type === "touchstart")
          for (const l of b)
            Number.isFinite(l.identifier) && a.add(l.identifier);
        u.cancelable && u.preventDefault();
      }
    }, p = (u) => {
      const b = u.target instanceof Node && r.contains(u.target), h = o.activeElement && r.contains(o.activeElement);
      (b || h) && u.cancelable && u.preventDefault();
    }, x = { passive: !1, capture: !0 };
    for (const u of ["touchstart", "touchend", "touchcancel"])
      r.addEventListener(u, s, x);
    for (const u of ["gesturestart", "gesturechange", "gestureend"])
      o.addEventListener(u, p, x);
    return () => {
      for (const u of ["touchstart", "touchend", "touchcancel"])
        r.removeEventListener(u, s, !0);
      for (const u of ["gesturestart", "gesturechange", "gestureend"])
        o.removeEventListener(u, p, !0);
    };
  }, [t, e, n]);
}
const Hu = {
  line: "직선",
  circle: "원",
  ellipse: "타원",
  triangle: "삼각형",
  rectangle: "사각형",
  polygon: "다각형"
};
function Ku({
  containerRef: t,
  editorRef: e,
  pointers: n,
  interactionRef: r,
  editingIdRef: o,
  cameraRef: i,
  shapesRef: a,
  selectedRef: s,
  toolRef: p,
  penModeRef: x,
  activeColorRef: u,
  drawColorRef: b,
  drawCustomColorRef: h,
  drawStrokeWidth: v,
  drawInkStyle: m,
  eraserSettings: w,
  holdToShape: d = !1,
  objectSnapEnabled: c,
  camera: l,
  shapes: g,
  selected: f,
  isSpaceDown: y,
  textualTypes: k,
  setCamera: C,
  setShapes: S,
  setEditingId: M,
  setEraserPos: X,
  setGuides: N,
  setAnnouncement: I,
  applyInteraction: D,
  selectNow: W,
  beginHistory: A,
  endHistory: j,
  cancelHistory: z,
  commit: tt,
  onToolChange: ht,
  expandToGroups: ft,
  toPage: rt,
  createId: st,
  liveStrokeCanvasRef: pt,
  activeDrawRef: _,
  pendingDrawsRef: U,
  queuedDrawIdsRef: F,
  commitDrawBatch: q,
  setIsPenMode: Z
}) {
  _u({ containerRef: t, penModeRef: x, toolRef: p });
  const xt = Au({
    containerRef: t,
    pointers: n,
    interactionRef: r,
    cameraRef: i,
    toPage: rt,
    applyInteraction: D,
    liveStrokeCanvasRef: pt,
    activeDrawRef: _,
    pendingDrawsRef: U,
    queuedDrawIdsRef: F,
    commitDrawBatch: q,
    holdToShape: d,
    onShapeRecognized: (T) => I(`도형으로 바꿈: ${Hu[T]}`)
  }), L = Yu({
    drawing: xt,
    containerRef: t,
    editorRef: e,
    pointers: n,
    interactionRef: r,
    editingIdRef: o,
    cameraRef: i,
    shapesRef: a,
    selectedRef: s,
    toolRef: p,
    penModeRef: x,
    activeColorRef: u,
    drawColorRef: b,
    drawCustomColorRef: h,
    drawStrokeWidth: v,
    drawInkStyle: m,
    eraserSettings: w,
    camera: l,
    shapes: g,
    selected: f,
    isSpaceDown: y,
    textualTypes: k,
    setShapes: S,
    setEditingId: M,
    applyInteraction: D,
    selectNow: W,
    beginHistory: A,
    cancelHistory: z,
    commit: tt,
    onToolChange: ht,
    expandToGroups: ft,
    toPage: rt,
    createId: st,
    liveStrokeCanvasRef: pt,
    activeDrawRef: _,
    pendingDrawsRef: U,
    setIsPenMode: Z
  });
  return Eu({
    objectSnapEnabled: c,
    drawing: xt,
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
    applyInteraction: D,
    selectNow: W,
    endHistory: j,
    commit: tt,
    onToolChange: ht,
    expandToGroups: ft,
    toPage: rt,
    createId: st
  }), L;
}
function Bu(t) {
  yu(t);
  const e = be(() => ({
    get current() {
      return t.toolRef.current === "highlighter" ? "draw" : t.toolRef.current;
    },
    set current(n) {
      t.toolRef.current = n;
    }
  }), [t.toolRef]);
  return Mu({ ...t, toolRef: e }), Ku(t);
}
function ju({
  isDarkMode: t,
  tool: e,
  isSpaceDown: n,
  interaction: r,
  zoom: o
}) {
  const i = n || r.kind === "pan" ? "grabbing" : e === "hand" ? "grab" : e === "draw" || e === "lasso" ? "crosshair" : e === "eraser" ? "cell" : e === "select" ? "default" : "crosshair", a = t ? at.gridDark : at.gridLight, s = 40 * o;
  return { cursor: i, gridColor: a, gridSize: s, strokeColorOf: (x) => x.strokeColor ? wn(x) : x.color ? Yt[x.color].border : t ? "var(--canvas-slate-200)" : at.ink };
}
const Be = { width: 180, height: 120 };
function Ru({ shapes: t, camera: e, isDarkMode: n, viewSize: r, onCenter: o }) {
  const i = mt(null), a = mt(!1), s = (c) => {
    const l = Xt(c);
    return { x: l.minX, y: l.minY, width: l.maxX - l.minX, height: l.maxY - l.minY };
  }, p = t.length > 0 ? t.map(s).reduce((c, l) => ({
    x: Math.min(c.x, l.x),
    y: Math.min(c.y, l.y),
    width: Math.max(c.x + c.width, l.x + l.width) - Math.min(c.x, l.x),
    height: Math.max(c.y + c.height, l.y + l.height) - Math.min(c.y, l.y)
  })) : { x: 0, y: 0, width: 0, height: 0 }, x = {
    x: e.x,
    y: e.y,
    width: r.width / e.z,
    height: r.height / e.z
  }, u = Zs(p, x, Be), b = (c) => {
    const l = i.current;
    if (!l) return null;
    const g = l.getBoundingClientRect(), f = g.width > 0 ? Be.width / g.width : 1, y = g.height > 0 ? Be.height / g.height : 1;
    return u.toWorld({
      x: (c.clientX - g.left) * f,
      y: (c.clientY - g.top) * y
    });
  }, h = (c) => {
    c.stopPropagation(), c.preventDefault(), a.current = !0;
    try {
      c.currentTarget.setPointerCapture(c.pointerId);
    } catch {
    }
    const l = b(c);
    l && o(l);
  }, v = (c) => {
    if (!a.current) return;
    c.stopPropagation();
    const l = b(c);
    l && o(l);
  }, m = (c) => {
    c.stopPropagation(), a.current = !1;
  }, w = u.toMinimap(x);
  return /* @__PURE__ */ $(
    "div",
    {
      ref: i,
      "data-canvas-minimap": "true",
      role: "presentation",
      className: `absolute z-30 border rounded-lg overflow-hidden shadow-md cursor-crosshair ${n ? "bg-slate-900/90 border-slate-700" : "bg-white/90 border-slate-300"}`,
      style: { right: 12, bottom: 12, width: Be.width, height: Be.height },
      onPointerDown: h,
      onPointerMove: v,
      onPointerUp: m,
      onClick: (c) => c.stopPropagation(),
      children: /* @__PURE__ */ B("svg", { width: Be.width, height: Be.height, className: "block", children: [
        t.map((c) => {
          const l = s(c), g = u.toMinimap(l), f = c.color ? Yt[c.color].bg : at.marqueeFill;
          return /* @__PURE__ */ $(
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
        /* @__PURE__ */ $(
          "rect",
          {
            "data-canvas-minimap-view": "true",
            x: w.x,
            y: w.y,
            width: Math.max(2, w.width),
            height: Math.max(2, w.height),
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
  t.setAttribute("data-invoicex-canvas", ""), t.textContent = Qs, document.head.appendChild(t);
}
const Pe = 0.1, pe = 4, hi = ["note", "card", "text", "rect", "ellipse", "triangle", "diamond", "hexagon", "star", "frame", "arrow"];
function pa(t) {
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
        return pa(r);
    }
  });
}
function zr(t, e, n) {
  return t.map((r) => e.has(r.id) && r.type === "draw" && !r.locked ? { ...r, ...n } : r);
}
function Uu(t, e) {
  const n = Math.min(...t.map((s) => s.x)), r = Math.min(...t.map((s) => s.y)), o = Math.max(...t.map((s) => s.x + s.w)), i = Math.max(...t.map((s) => s.y + s.h)), a = Math.max(1, e.split(`
`).length);
  return { x: n, y: r, w: Math.max(120, o - n), h: Math.max(44, Math.min(i - r, a * 40)) };
}
function Fn(t = "s") {
  return `${t}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}
const Qu = is(function({
  boardIdentity: e = "standalone",
  isDarkMode: n,
  tool: r,
  activeColor: o,
  defaultActiveColor: i,
  onActiveColorChange: a,
  drawStrokeWidth: s,
  onDrawStrokeWidthChange: p,
  onToolChange: x,
  onDirty: u,
  onZoomChange: b,
  onSelectionChange: h,
  shapes: v,
  onShapesChange: m,
  peerCursors: w,
  onLocalCursor: d,
  renderDiagram: c,
  onRecognizeHandwriting: l,
  onSaveSelectionImage: g,
  onPresentationChange: f,
  drawInkStyle: y,
  onDrawInkStyleChange: k,
  objectSnapEnabled: C,
  onObjectSnapEnabledChange: S,
  showGrid: M,
  onShowGridChange: X,
  showMinimap: N,
  onShowMinimapChange: I,
  currentUserName: D
}, W) {
  var mo, po, xo, go, vo;
  const {
    drawInkStyle: A,
    objectSnapEnabled: j,
    showGrid: z,
    minimapEnabled: tt,
    eraserSettings: ht,
    holdToShape: ft,
    selectInkStyle: rt,
    selectObjectSnap: st,
    selectMinimap: pt,
    selectEraserSettings: _,
    selectHoldToShape: U
  } = Hl({
    drawInkStyle: y,
    onDrawInkStyleChange: k,
    objectSnapEnabled: C,
    onObjectSnapEnabledChange: S,
    showGrid: M,
    onShowGridChange: X,
    showMinimap: N,
    onShowMinimapChange: I
  }), {
    containerRef: F,
    editorRef: q,
    setLocalShapes: Z,
    controlled: xt,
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
    setAnnouncement: V,
    showInspectorPalette: J,
    setShowInspectorPalette: St,
    eraserPos: It,
    setEraserPos: Lt,
    isPenMode: Bt,
    setIsPenMode: Ht,
    penModeRef: ke,
    setActiveColor: zt,
    activeColorRef: Jt,
    drawColor: Vt,
    setDrawColor: ae,
    drawColorRef: Ce,
    drawCustomColorRef: Ie,
    drawCustomColor: de,
    setDrawCustomColor: Me,
    drawStrokeWidth: Qt,
    setDrawStrokeWidth: Fe,
    installedFontFamilies: Ue,
    pointers: he,
    past: Oe,
    future: sn,
    selectNow: jt,
    commit: Tt,
    deleteSelection: P,
    beginHistory: ot,
    endHistory: bt,
    cancelHistory: te,
    toPage: le,
    viewportCentre: Se,
    expandToGroups: We,
    toolRef: kn,
    shapesRef: O,
    liveStrokeCanvasRef: it,
    activeDrawRef: ut,
    pendingDrawsRef: vt,
    queuedDrawIdsRef: fe,
    commitDrawBatch: ze
  } = Ul({
    boardIdentity: e,
    tool: r,
    activeColor: o,
    defaultActiveColor: i,
    onActiveColorChange: a,
    controlledShapes: v,
    onShapesChange: m,
    onDirty: u,
    defaultDrawStrokeWidth: s
  }), Mn = Q.useRef(s);
  Q.useEffect(() => {
    s === void 0 || Mn.current === s || (Mn.current = s, Fe(s));
  }, [s, Fe]);
  const Sn = Q.useRef(p);
  Sn.current = p, Q.useEffect(() => {
    var E;
    (E = Sn.current) == null || E.call(Sn, Qt);
  }, [Qt]);
  const xa = Q.useRef(null), [nr, rr] = Q.useState(!1), [or, ga] = Q.useState(""), [ir, ar] = Q.useState(-1), Jr = Q.useRef(null), cn = Q.useMemo(() => hu(L, or), [L, or]);
  Q.useEffect(() => {
    var E;
    nr && ((E = Jr.current) == null || E.focus());
  }, [nr]);
  const Xe = () => {
    var R;
    const E = (R = F.current) == null ? void 0 : R.getBoundingClientRect();
    return { width: (E == null ? void 0 : E.width) ?? 0, height: (E == null ? void 0 : E.height) ?? 0 };
  }, Qr = Q.useCallback((E, R) => {
    if (R.length === 0) return;
    const K = (E % R.length + R.length) % R.length;
    ar(K);
    const ct = R[K];
    jt(/* @__PURE__ */ new Set([ct]));
    const gt = O.current.find((dn) => dn.id === ct);
    if (!gt) return;
    const { width: Nt, height: Dt } = Xe();
    if (Nt <= 0 || Dt <= 0) return;
    const wt = Xt(gt), Wt = Math.min(
      1,
      H.current.z,
      Math.max(Pe, Math.min(Nt / (wt.maxX - wt.minX + 160), Dt / (wt.maxY - wt.minY + 160)))
    );
    Y(Cr(
      { x: (wt.minX + wt.maxX) / 2, y: (wt.minY + wt.maxY) / 2 },
      Nt,
      Dt,
      Wt
    )), V(`${ct}로 이동`);
  }, [H, jt, V, Y, O]), va = Q.useCallback((E) => {
    Qr(ir + E, cn);
  }, [ir, cn, Qr]), to = Q.useCallback(() => {
    var E;
    rr(!1), (E = F.current) == null || E.focus();
  }, [F]), sr = Q.useCallback(() => {
    const E = Dn(O.current), { width: R, height: K } = Xe();
    !E || R <= 0 || K <= 0 || Y(mn(E, R, K, Pe, pe));
  }, [Y, O]), cr = Q.useCallback(() => {
    const E = nt.current, R = Dn(O.current.filter((gt) => E.has(gt.id))), { width: K, height: ct } = Xe();
    !R || K <= 0 || ct <= 0 || Y(mn(R, K, ct, Pe, pe));
  }, [nt, Y, O]), lr = Q.useCallback(() => {
    const { width: E, height: R } = Xe(), K = H.current, ct = K.x + E / 2 / K.z, gt = K.y + R / 2 / K.z;
    Y({ x: ct - E / 2 / pe, y: gt - R / 2 / pe, z: pe });
  }, [H, Y]), ya = Q.useCallback((E) => {
    const R = nt.current, K = O.current, { width: ct, height: gt } = Xe();
    if (K.length === 0 || ct <= 0 || gt <= 0) return;
    const Nt = mn(Dn(K), ct, gt, Pe, pe).z, Dt = Dn(K.filter((dn) => R.has(dn.id))), wt = Dt ? mn(Dt, ct, gt, Pe, pe).z : null, Wt = Js(H.current.z, Nt, wt, E);
    Wt && (Wt === "all" ? sr() : Wt === "selection" ? cr() : lr());
  }, [H, sr, cr, nt, O, lr]), ba = Q.useCallback((E) => {
    const R = O.current.find((Nt) => Nt.id === E), { width: K, height: ct } = Xe();
    if (!R || K <= 0 || ct <= 0) return;
    const gt = Xt(R);
    du(gt, H.current, K, ct) || Y(Cr(
      { x: (gt.minX + gt.maxX) / 2, y: (gt.minY + gt.maxY) / 2 },
      K,
      ct,
      H.current.z
    ));
  }, [H, Y, O]), wa = Q.useCallback((E) => {
    const { width: R, height: K } = Xe();
    R <= 0 || K <= 0 || Y(Cr(E, R, K, H.current.z));
  }, [H, Y]), eo = Q.useRef(void 0);
  eo.current = {
    openFind: () => {
      ar(-1), rr(!0);
    },
    fitAll: sr,
    fitSelection: cr,
    zoomMax: lr,
    smartZoom: ya,
    revealShape: ba
  };
  const [Rt, no] = Q.useState(!1), [$n, ro] = Q.useState(0), $e = Q.useRef(!1), Ge = Q.useRef(0), Ae = Q.useRef(null), ee = Q.useRef({
    frames: [],
    restoreCamera: { x: -400, y: -300, z: 1 }
  }), me = Q.useRef(f);
  me.current = f;
  const oo = 72, Ve = Q.useCallback((E) => {
    var ct;
    const R = O.current.find((gt) => gt.id === E), K = (ct = F.current) == null ? void 0 : ct.getBoundingClientRect();
    !R || !K || K.width <= 0 || K.height <= oo || Y(ha(Xt(R), K.width, K.height - oo, Pe, pe, 24));
  }, [F, Y, O]), _e = Q.useCallback((E) => {
    const R = ee.current.frames;
    if (R.length === 0) return;
    const K = Math.max(0, Math.min(R.length - 1, E));
    Ge.current = K, ro(K), Ve(R[K].id), V(`${K + 1} / ${R.length} ${R[K].name}`.trim());
  }, [Ve, V]), qe = Q.useCallback((E) => {
    _e(Ge.current + E);
  }, [_e]), ka = Q.useCallback((E) => {
    var ct, gt;
    const R = Wr(O.current);
    if (R.length === 0) {
      V("발표할 프레임이 없습니다");
      return;
    }
    let K = 0;
    if (E) {
      const Nt = R.findIndex((Dt) => Dt.id === E);
      Nt >= 0 && (K = Nt);
    }
    if ($e.current) {
      ee.current.frames = R, _e(K);
      return;
    }
    ee.current.frames = R, ee.current.restoreCamera = { ...H.current }, jt(/* @__PURE__ */ new Set()), yt(null), rr(!1), $e.current = !0, no(!0), (ct = me.current) == null || ct.call(me, !0), _e(K), (gt = F.current) == null || gt.focus();
  }, [H, F, _e, jt, V, yt, O]), ln = Q.useCallback(() => {
    var E, R;
    $e.current && (Ae.current = null, $e.current = !1, no(!1), Y(ee.current.restoreCamera), (E = me.current) == null || E.call(me, !1), V("발표를 끝냈습니다"), (R = F.current) == null || R.focus());
  }, [F, V, Y]);
  Q.useEffect(() => {
    var gt;
    if (!$e.current) return;
    const E = Wr(L);
    if (E.length === 0) {
      ln();
      return;
    }
    const R = (gt = ee.current.frames[Ge.current]) == null ? void 0 : gt.id;
    ee.current.frames = E;
    const K = E.findIndex((Nt) => Nt.id === R), ct = K >= 0 ? K : Math.min(Ge.current, E.length - 1);
    Ge.current = ct, ro(ct), Ve(E[ct].id);
  }, [Ve, L, ln]), Q.useEffect(() => () => {
    var E;
    $e.current && ($e.current = !1, (E = me.current) == null || E.call(me, !1));
  }, []);
  const Ma = Q.useCallback(() => $e.current, []), io = Q.useRef(void 0);
  io.current = {
    next: () => qe(1),
    previous: () => qe(-1),
    first: () => _e(0),
    last: () => _e(ee.current.frames.length - 1),
    end: ln
  }, Q.useEffect(() => {
    if (!Rt) return;
    const E = () => {
      const ct = ee.current.frames[Ge.current];
      ct && Ve(ct.id);
    }, R = F.current, K = typeof ResizeObserver < "u" && R ? new ResizeObserver(E) : null;
    return K && R && K.observe(R), window.addEventListener("resize", E), document.addEventListener("fullscreenchange", E), () => {
      K == null || K.disconnect(), window.removeEventListener("resize", E), document.removeEventListener("fullscreenchange", E);
    };
  }, [F, Ve, Rt]);
  const Cn = Q.useRef(/* @__PURE__ */ new Set()), Sa = Q.useCallback((E) => {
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
  }, []), $a = Q.useCallback((E) => {
    Cn.current.delete(E.pointerId);
    const R = Ae.current;
    if (!R || R.pointerId !== E.pointerId) return;
    Ae.current = null;
    const K = E.clientX - R.startX, ct = E.clientY - R.startY;
    Math.abs(K) > 60 && Math.abs(K) > Math.abs(ct) && qe(K < 0 ? 1 : -1);
  }, [qe]), Ca = Q.useCallback((E) => {
    var R;
    Cn.current.delete(E.pointerId), ((R = Ae.current) == null ? void 0 : R.pointerId) === E.pointerId && (Ae.current = null);
  }, []);
  ye(() => {
    const E = it.current, R = F.current;
    if (!E || !R) return;
    const K = () => {
      const gt = zu(E, R.clientWidth, R.clientHeight, window.devicePixelRatio || 1), Nt = new Set(L.map((Dt) => Dt.id));
      vt.current = vt.current.filter((Dt) => !Nt.has(Dt.id));
      for (const Dt of Nt) fe.current.delete(Dt);
      Gn(E, vt.current, ut.current, H.current, gt);
    };
    if (K(), typeof ResizeObserver > "u")
      return window.addEventListener("resize", K), () => window.removeEventListener("resize", K);
    const ct = new ResizeObserver(K);
    return ct.observe(R), window.addEventListener("resize", K), () => {
      ct.disconnect(), window.removeEventListener("resize", K);
    };
  }, [ut, G, H, F, it, vt, fe, L]);
  const ur = uu({
    containerRef: F,
    shapesRef: O,
    clipboardRef: xa,
    selectedRef: nt,
    commit: Tt,
    deleteSelection: P,
    selectNow: jt,
    setAnnouncement: V,
    createId: Fn,
    viewportCentre: Se
  }), {
    inspectorSelection: In,
    inspectorShape: un,
    hoveredShapeId: Ia,
    onContainerPointerMove: za,
    onContainerPointerLeave: Xa
  } = Gl({
    containerRef: F,
    camera: G,
    interactionRef: lt,
    toolRef: kn,
    pointers: he,
    shapesRef: O,
    setCamera: Y,
    minZoom: Pe,
    maxZoom: pe,
    shapes: L,
    selected: et,
    editingId: Ct,
    textualTypes: hi,
    onZoomChange: b,
    onSelectionChange: h,
    onLocalCursor: d,
    toPage: le
  }), [ao, dr] = Q.useState(!1);
  Q.useEffect(() => {
    un || dr(!1);
  }, [un]);
  const hr = Q.useCallback((E) => {
    const R = new Set(nt.current);
    R.size !== 0 && Tt((K) => fi(K, R, E));
  }, [Tt, nt]), Ya = Q.useCallback((E) => {
    Fe(E), hr(E);
  }, [hr]), Na = Q.useCallback((E) => {
    ae(E);
    const R = new Set(
      O.current.filter((K) => K.type === "draw" && nt.current.has(K.id)).map((K) => K.id)
    );
    R.size > 0 && Tt((K) => zr(K, R, { color: E, strokeColor: void 0 }));
  }, [Tt, nt, ae, O]), Pa = Q.useCallback((E) => {
    Me(E);
    const R = new Set(
      O.current.filter((K) => K.type === "draw" && nt.current.has(K.id)).map((K) => K.id)
    );
    R.size > 0 && Tt((K) => zr(K, R, { strokeColor: E }));
  }, [Tt, nt, Me, O]), [fr, so] = Q.useState(!1), Ea = Q.useCallback(async () => {
    if (!l || fr) return;
    const E = new Set(O.current.filter((K) => K.type === "draw" && !K.locked && nt.current.has(K.id)).map((K) => K.id));
    if (E.size === 0) return;
    const R = O.current.filter((K) => E.has(K.id));
    so(!0), V("손글씨 인식 중…");
    try {
      const K = await xn(() => _n(O.current, E, !1));
      if (!K) {
        V("손글씨 이미지를 만들지 못했습니다");
        return;
      }
      const ct = (await l(K)).trim();
      if (!ct) {
        V("인식된 글자가 없습니다");
        return;
      }
      const gt = { id: Fn(), type: "text", ...Uu(R, ct), text: ct };
      Tt((Nt) => [...Nt.filter((Dt) => !E.has(Dt.id)), gt]), jt(/* @__PURE__ */ new Set([gt.id])), V("글자로 변환됨");
    } catch {
      V("손글씨를 인식하지 못했습니다");
    } finally {
      so(!1);
    }
  }, [Tt, l, fr, jt, nt, V, O]), [mr, co] = Q.useState(!1), La = Q.useCallback(async () => {
    if (!g || mr) return;
    const E = new Set(nt.current);
    if (E.size !== 0) {
      co(!0), V("이미지 만드는 중…");
      try {
        const R = await xn(() => _n(O.current, E, !1));
        if (!R) {
          V("이미지를 만들지 못했습니다");
          return;
        }
        await g(R), V("이미지로 저장했습니다");
      } catch {
        V("이미지를 저장하지 못했습니다");
      } finally {
        co(!1);
      }
    }
  }, [g, mr, nt, V, O]), Ta = typeof navigator < "u" && typeof ((mo = navigator.clipboard) == null ? void 0 : mo.write) == "function" && typeof ClipboardItem < "u", Da = Q.useCallback(() => {
    const E = new Set(nt.current);
    if (E.size === 0) return;
    const R = xn(() => _n(O.current, E, !1)).then((K) => {
      if (!K) throw new Error("No image");
      return K;
    });
    V("이미지 복사 중…"), navigator.clipboard.write([new ClipboardItem({ "image/png": R })]).then(() => V("이미지를 클립보드에 복사했습니다")).catch(() => V("이미지를 복사하지 못했습니다"));
  }, [nt, V, O]), zn = Q.useCallback((E, R) => {
    const K = nt.current;
    if (K.size !== 1) return !1;
    const ct = [...K][0], gt = O.current.find((wt) => wt.id === ct);
    if (!gt || gt.locked || !tr(gt.type)) return !1;
    const Nt = E(O.current, gt, Fn);
    return Tt((wt) => [...wt, ...Nt.additions]), jt(/* @__PURE__ */ new Set([Nt.nodeId])), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (wt) => {
      wt();
    })(() => yt(Nt.nodeId)), V(R), !0;
  }, [Tt, jt, nt, V, yt, O]), lo = Q.useCallback(() => zn(Il, "하위 가지 추가됨"), [zn]), uo = Q.useCallback(() => zn(zl, "같은 단계 추가됨"), [zn]), {
    onPointerDown: Fa,
    onResizeHandleDown: Oa,
    onRotateHandleDown: Wa,
    onSelectionRotateHandleDown: Aa,
    onConnectHandleDown: _a,
    onBendHandleDown: Ha,
    onOrthogonalSegmentHandleDown: Ka,
    onArrowEndpointDown: Ba
  } = Bu({
    ref: W,
    containerRef: F,
    viewActionsRef: eo,
    editorRef: q,
    pointers: he,
    interactionRef: lt,
    cameraRef: H,
    shapesRef: O,
    toolRef: kn,
    penModeRef: ke,
    activeColorRef: Jt,
    drawColorRef: Ce,
    drawCustomColorRef: Ie,
    setDrawColor: ae,
    setActiveColor: zt,
    drawStrokeWidth: Qt,
    drawInkStyle: A,
    eraserSettings: ht,
    holdToShape: ft,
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
    setAnnouncement: V,
    applyInteraction: Ft,
    selectNow: jt,
    selectionActions: ur,
    past: Oe,
    future: sn,
    beginHistory: ot,
    endHistory: bt,
    cancelHistory: te,
    commit: Tt,
    deleteSelection: P,
    onDirty: u,
    onToolChange: x,
    controlled: xt,
    isDarkMode: n,
    minZoom: Pe,
    maxZoom: pe,
    textualTypes: hi,
    selectedRef: nt,
    editingIdRef: Et,
    setIsSpaceDown: kt,
    viewportCentre: Se,
    setLocalShapes: Z,
    expandToGroups: We,
    toPage: le,
    createId: Fn,
    addMindMapChild: lo,
    addMindMapSibling: uo,
    liveStrokeCanvasRef: it,
    activeDrawRef: ut,
    pendingDrawsRef: vt,
    queuedDrawIdsRef: fe,
    commitDrawBatch: ze,
    setIsPenMode: Ht,
    presentingRef: $e,
    presentationActionsRef: io,
    startPresentation: ka,
    stopPresentation: ln,
    isPresenting: Ma
  }), { cursor: ja, gridColor: Ra, gridSize: ho, strokeColorOf: Ua } = ju({
    isDarkMode: n,
    tool: r === "highlighter" ? "draw" : r,
    isSpaceDown: Ot,
    interaction: $t,
    zoom: G.z
  }), pr = (E) => {
    const R = nt.current, K = Et.current, ct = new Set(R);
    if (K && ct.add(K), ct.size === 0) return;
    const gt = "strokeWidth" in E, Nt = Object.keys(E).every((wt) => wt === "color" || wt === "fillColor" || wt === "strokeColor" || wt === "strokeWidth");
    if (In.length > 0 && In.every((wt) => wt.type === "draw") && Nt) {
      const wt = "color" in E ? E.color : void 0, Wt = "strokeWidth" in E ? E.strokeWidth : void 0;
      Tt((dn) => zr(dn, ct, {
        ...wt !== void 0 ? { color: wt } : {},
        ...Wt !== void 0 ? { strokeWidth: Wt } : {},
        // An explicit `strokeColor: undefined` clears the wheel colour.
        ..."strokeColor" in E ? { strokeColor: E.strokeColor } : {}
      }));
      return;
    }
    if (gt) {
      const wt = E.strokeWidth;
      if (wt !== void 0 && Object.keys(E).length === 1) {
        Tt((Wt) => fi(Wt, ct, wt));
        return;
      }
    }
    Tt((wt) => wt.map((Wt) => {
      if (!ct.has(Wt.id) || Wt.locked) return Wt;
      if (!gt) return { ...Wt, ...E };
      switch (Wt.type) {
        case "arrow":
        case "frame":
        case "rect":
        case "ellipse":
        case "triangle":
        case "diamond":
        case "hexagon":
        case "star":
          return { ...Wt, ...E };
        case "note":
        case "card":
        case "text":
        case "image":
          return Wt;
        case "draw":
          return { ...Wt, ...E };
        default:
          return pa(Wt);
      }
    }));
  }, {
    commitEditorHtml: Ga,
    applyFormat: Va,
    applyList: qa,
    onEditorKeyDown: Za,
    applyCustomFontFamily: Ja
  } = Al({
    editorRef: q,
    editingId: Ct,
    setShapes: T,
    setAnnouncement: V,
    onDirty: u,
    patchSelected: pr
  }), { renderEditor: Qa, renderShapeBody: ts } = Ol({
    camera: G,
    editingId: Ct,
    isDarkMode: n,
    editorRef: q,
    commitEditorHtml: Ga,
    onEditorKeyDown: Za,
    setShapes: T,
    onDirty: u,
    renderDiagram: c
  }), es = $t.kind === "marquee" ? $t : null, ns = $t.kind === "lasso" ? $t : null, rs = Q.useCallback(() => {
    var E;
    he.current.clear(), ut.current = null, Ft({ kind: "none" }), Gn(
      it.current,
      vt.current,
      null,
      H.current,
      window.devicePixelRatio || 1
    ), Ht(!1), x("select"), (E = F.current) == null || E.focus();
  }, [
    ut,
    Ft,
    H,
    F,
    it,
    x,
    vt,
    he,
    Ht
  ]), { shapeById: fo, visiblePaintOrder: xr } = Wl({
    containerRef: F,
    shapesRef: O,
    shapes: L,
    camera: G,
    selected: et,
    editingId: Ct,
    boardIdentity: e
  });
  return /* @__PURE__ */ B(
    "div",
    {
      ref: F,
      onPointerDown: Rt ? Sa : Fa,
      onPointerUp: Rt ? $a : void 0,
      onPointerCancel: Rt ? Ca : void 0,
      "data-canvas-presenting": Rt ? "true" : void 0,
      onPointerMove: Rt ? void 0 : za,
      onPointerLeave: Rt ? void 0 : Xa,
      role: "application",
      "data-canvas-board-id": e,
      "data-canvas-active-tool": r,
      "data-canvas-pen-mode": Bt ? "true" : "false",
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
        cursor: ja,
        background: n ? at.canvasDark : at.canvasLight,
        backgroundImage: z ? `radial-gradient(${Ra} 1px, transparent 1px)` : "none",
        backgroundSize: `${ho}px ${ho}px`,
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
        /* @__PURE__ */ B("div", { className: "absolute inset-0", style: { isolation: "isolate", zIndex: 0 }, children: [
          /* @__PURE__ */ $(
            Wc,
            {
              visiblePaintOrder: xr,
              selected: et,
              shapeById: fo,
              allShapes: O.current,
              camera: G,
              interaction: $t,
              eraserPos: It,
              eraserRadius: Rr[ht.size],
              guides: j ? Mt : [],
              marquee: es,
              lasso: ns,
              strokeColorOf: Ua
            }
          ),
          /* @__PURE__ */ $("canvas", { style: { zIndex: xr.length + 1 }, ref: it, "aria-hidden": "true", "data-canvas-live-strokes": "true", className: "absolute inset-0 w-full h-full pointer-events-none" }),
          /* @__PURE__ */ $(
            al,
            {
              visiblePaintOrder: xr,
              selected: et,
              editingId: Ct,
              camera: G,
              shapeById: fo,
              allShapes: O.current,
              peerCursors: w,
              hoveredShapeId: Ia,
              dotsEnabled: r === "select" && $t.kind === "none",
              isDarkMode: n,
              renderEditor: Qa,
              renderShapeBody: ts,
              setEditingId: yt,
              onBendHandleDown: Ha,
              onOrthogonalSegmentHandleDown: Ka,
              onResizeHandleDown: Oa,
              onRotateHandleDown: Wa,
              onSelectionRotateHandleDown: Aa,
              onConnectHandleDown: _a,
              onArrowEndpointDown: Ba
            }
          )
        ] }),
        !Rt && un && (ao || !!Ct) && r !== "draw" && r !== "highlighter" && r !== "eraser" && /* @__PURE__ */ $(
          pl,
          {
            shape: un,
            selection: In,
            selectionActions: ur,
            shapes: L,
            camera: G,
            canvasSize: { width: ((po = F.current) == null ? void 0 : po.clientWidth) ?? 380, height: ((xo = F.current) == null ? void 0 : xo.clientHeight) ?? 190 },
            isDarkMode: n,
            editing: !!Ct,
            showPalette: J,
            installedFontFamilies: Ue,
            setShowPalette: St,
            setActiveColor: zt,
            patchSelected: pr,
            applyFormat: Va,
            applyList: qa,
            applyCustomFontFamily: Ja,
            onClose: () => dr(!1)
          }
        ),
        !Rt && un && !ao && !Ct && $t.kind === "none" && r !== "draw" && r !== "highlighter" && r !== "eraser" && /* @__PURE__ */ $(
          Tl,
          {
            selection: In,
            selectionActions: ur,
            onConvertInk: l ? Ea : void 0,
            convertingInk: fr,
            onSaveImage: g ? La : void 0,
            savingImage: mr,
            onCopyImage: Ta ? Da : void 0,
            addMindMapChild: lo,
            addMindMapSibling: uo,
            currentUserName: D,
            camera: G,
            canvasSize: { width: ((go = F.current) == null ? void 0 : go.clientWidth) ?? 380, height: ((vo = F.current) == null ? void 0 : vo.clientHeight) ?? 190 },
            isDarkMode: n,
            setActiveColor: zt,
            patchSelected: pr,
            onOpenInspector: () => dr(!0)
          }
        ),
        !Rt && Bt && /* @__PURE__ */ $(Dl, { isDarkMode: n, onExit: rs }),
        !Rt && /* @__PURE__ */ $(
          wl,
          {
            tool: r,
            activeColor: Vt,
            customColor: de,
            onSelectCustomColor: Pa,
            drawStrokeWidth: Qt,
            drawInkStyle: A,
            objectSnapEnabled: j,
            onSelectInkStyle: rt,
            onSelectObjectSnap: st,
            isDarkMode: n,
            onSelectColor: Na,
            onSelectStrokeWidth: Ya,
            onSelectTool: x,
            eraserSettings: ht,
            onSelectEraserSettings: _,
            holdToShape: ft,
            onSelectHoldToShape: U
          }
        ),
        nr && !Rt && /* @__PURE__ */ B(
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
                  ref: Jr,
                  "data-canvas-find-input": "true",
                  type: "text",
                  value: or,
                  onChange: (E) => {
                    ga(E.target.value), ar(-1);
                  },
                  onKeyDown: (E) => {
                    E.key === "Enter" ? (E.preventDefault(), va(E.shiftKey ? -1 : 1)) : E.key === "Escape" && (E.preventDefault(), to());
                  },
                  placeholder: "찾기",
                  "aria-label": "캔버스에서 찾기",
                  className: `w-56 bg-transparent outline-none text-sm ${n ? "placeholder-slate-500" : "placeholder-slate-400"}`
                }
              ),
              /* @__PURE__ */ $("span", { "data-canvas-find-count": "true", className: "text-xs opacity-60 tabular-nums min-w-8 text-center", children: cn.length === 0 ? "0/0" : `${Math.min(ir + 1, cn.length)}/${cn.length}` }),
              /* @__PURE__ */ $(
                "button",
                {
                  type: "button",
                  onClick: to,
                  "aria-label": "찾기 닫기",
                  className: "w-6 h-6 rounded text-sm opacity-60 hover:opacity-100",
                  children: "×"
                }
              )
            ]
          }
        ),
        !Rt && /* @__PURE__ */ B("div", { className: "absolute z-30 right-3 bottom-3 flex flex-col items-end gap-1.5", children: [
          tt && L.length > 0 && /* @__PURE__ */ $(
            Ru,
            {
              shapes: L,
              camera: G,
              isDarkMode: n,
              onCenter: wa,
              viewSize: Xe()
            }
          ),
          /* @__PURE__ */ $(
            "button",
            {
              type: "button",
              "data-canvas-minimap-toggle": "true",
              onClick: () => pt(!tt),
              "aria-pressed": tt,
              title: "미니맵 켜기/끄기",
              className: `h-6 px-2 rounded-md text-[10px] font-semibold border shadow-sm ${n ? "bg-slate-900/90 border-slate-700 text-slate-300 hover:bg-slate-800" : "bg-white/90 border-slate-300 text-slate-600 hover:bg-slate-50"} ${tt ? "" : "opacity-60"}`,
              children: "미니맵"
            }
          )
        ] }),
        Rt && ee.current.frames.length > 0 && /* @__PURE__ */ B(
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
                { label: "이전 프레임", title: "이전 (← · PageUp · Shift+Space)", Icon: Hs, off: $n === 0, run: () => qe(-1) },
                { label: "다음 프레임", title: "다음 (→ · Space · PageDown)", Icon: Ks, off: $n === ee.current.frames.length - 1, run: () => qe(1) }
              ].map(({ label: E, title: R, Icon: K, off: ct, run: gt }, Nt) => {
                var Dt;
                return /* @__PURE__ */ B(Q.Fragment, { children: [
                  Nt === 1 && /* @__PURE__ */ B("span", { className: "px-1 text-sm font-semibold tabular-nums whitespace-nowrap", style: { overflow: "hidden", textOverflow: "ellipsis", maxWidth: "40vw" }, children: [
                    $n + 1,
                    " / ",
                    ee.current.frames.length,
                    /* @__PURE__ */ B("span", { className: "opacity-70", children: [
                      " ",
                      ((Dt = ee.current.frames[$n]) == null ? void 0 : Dt.name) ?? ""
                    ] })
                  ] }),
                  /* @__PURE__ */ $(
                    "button",
                    {
                      type: "button",
                      "aria-label": E,
                      title: R,
                      "aria-disabled": ct,
                      className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${n ? "hover:bg-slate-800" : "hover:bg-slate-100"}`,
                      style: ct ? { opacity: 0.35 } : void 0,
                      onClick: () => {
                        ct || gt();
                      },
                      children: /* @__PURE__ */ $(K, { className: "w-4 h-4" })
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
                  onClick: ln,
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
  ge as CANVAS_FONTS,
  Qu as InfiniteCanvas,
  qs as SHAPE_TOOLS,
  zr as applySelectedDrawStyle,
  fi as applySelectedStrokeWidth,
  Ju as diagramTemplate,
  cl as getInspectorGroups,
  Uu as inkTextBox,
  Ur as isDiagramShape
};
