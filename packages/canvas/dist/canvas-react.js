import { jsxs as B, Fragment as _t, jsx as $ } from "react/jsx-runtime";
import Q, { useRef as pt, useState as dt, useLayoutEffect as we, useEffect as Wt, useMemo as ke, useCallback as Pt, useImperativeHandle as xs, forwardRef as gs } from "react";
import { Minus as $i, Plus as Ci, ChevronDown as vs, AlignLeft as Ii, AlignCenter as Xi, AlignRight as zi, List as ys, ListOrdered as bs, Bold as ws, Italic as ks, Underline as Ms, Group as Yi, Ungroup as Ss, Clipboard as $s, Copy as Or, Lock as Ni, Trash2 as Pi, ChevronsUp as Cs, ArrowUp as Ei, ArrowDown as Li, ChevronsDown as Is, ClipboardPaste as Xs, RotateCcw as zs, RotateCw as Ti, Undo2 as Ys, GripVertical as Ns, PenTool as Ps, Highlighter as Es, Eraser as Ls, Lasso as Ts, Settings2 as Ds, AlignCenterVertical as Di, AlignStartVertical as Fs, AlignEndVertical as Os, AlignStartHorizontal as As, AlignCenterHorizontal as Ws, AlignEndHorizontal as _s, AlignHorizontalSpaceAround as Hs, AlignVerticalSpaceAround as Ks, X as Fi, Link as Bs, Tag as js, ThumbsUp as Rs, MessageSquare as Us, LockOpen as Io, MoreHorizontal as Xo, Workflow as Gs, Rows as Vs, ScanText as qs, ImageDown as Zs, ClipboardCopy as Js, MousePointer2 as Qs, ChevronLeft as tc, ChevronRight as ec } from "lucide-react";
import { k as Oi, l as nr, r as Zr, a as Yt, v as nc, d as ye, s as rc, b as rr, f as ne, t as zo, j as oc, n as ic, e as Fe, p as ac, C as sc, S as cc, m as lc, q as uc } from "./navigation-CH8x9xx7.js";
const dc = '.invoicex-canvas{position:relative;width:100%;height:100%;min-height:240px;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;outline:none;--canvas-slate-50: #f8fafc;--canvas-slate-100: #f1f5f9;--canvas-slate-200: #e2e8f0;--canvas-slate-300: #cbd5e1;--canvas-slate-400: #94a3b8;--canvas-slate-500: #64748b;--canvas-slate-600: #475569;--canvas-slate-700: #334155;--canvas-slate-800: #1e293b;--canvas-slate-900: #0f172a;--canvas-slate-950: #020617;--canvas-blue-50: #eff6ff;--canvas-blue-500: #3b82f6;--canvas-blue-600: #2563eb;--canvas-white: #fff;--canvas-slate-900-95: rgba(15,23,42,.95);--canvas-slate-900-90: rgba(15,23,42,.9);--canvas-slate-950-60: rgba(2,6,23,.6);--canvas-slate-950-70: rgba(2,6,23,.7);--canvas-white-95: rgba(255,255,255,.95);--canvas-white-90: rgba(255,255,255,.9);--canvas-white-10: rgba(255,255,255,.1);--canvas-blue-600-60: rgba(37,99,235,.6);--canvas-rose-500: #f43f5e;--canvas-rose-500-10: rgba(244,63,94,.1);--canvas-grid-dark: rgba(148,163,184,.16);--canvas-grid-light: rgba(100,116,139,.18);--canvas-shadow-sm: 0 1px 2px rgba(15,23,42,.12);--canvas-shadow-md: 0 4px 6px -1px rgba(15,23,42,.15);--canvas-shadow-lg: 0 10px 15px -3px rgba(15,23,42,.2);--canvas-shadow-xl: 0 20px 25px -5px rgba(15,23,42,.2), 0 8px 10px -6px rgba(15,23,42,.1)}.invoicex-canvas,.invoicex-canvas *,.invoicex-canvas *:before,.invoicex-canvas *:after{box-sizing:border-box}.invoicex-canvas *{-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}.invoicex-canvas input,.invoicex-canvas textarea,.invoicex-canvas [contenteditable=true],.invoicex-canvas [contenteditable=true] *{-webkit-user-select:text;user-select:text}.invoicex-canvas a{-webkit-touch-callout:initial}.invoicex-canvas .absolute{position:absolute}.invoicex-canvas .relative{position:relative}.invoicex-canvas .inset-0{top:0;right:0;bottom:0;left:0}.invoicex-canvas .top-0{top:0}.invoicex-canvas .top-4{top:1rem}.invoicex-canvas .left-0{left:0}.invoicex-canvas .left-1\\/2{left:50%}.invoicex-canvas .right-0{right:0}.invoicex-canvas .right-4{right:1rem}.invoicex-canvas .bottom-0{bottom:0}.invoicex-canvas .bottom-4{bottom:1rem}.invoicex-canvas .right-safe-4{right:max(1rem,env(safe-area-inset-right))}.invoicex-canvas .bottom-safe-4{bottom:max(1rem,env(safe-area-inset-bottom))}.invoicex-canvas .w-full{width:100%}.invoicex-canvas .h-full{height:100%}.invoicex-canvas .w-px{width:1px}.invoicex-canvas .h-px{height:1px}.invoicex-canvas .w-5{width:1.25rem}.invoicex-canvas .h-5{height:1.25rem}.invoicex-canvas .w-6{width:1.5rem}.invoicex-canvas .w-3{width:.75rem}.invoicex-canvas .h-3{height:.75rem}.invoicex-canvas .min-w-8{min-width:2rem}.invoicex-canvas .min-w-9{min-width:2.25rem}.invoicex-canvas .w-56{width:14rem}.invoicex-canvas .w-64{width:16rem}.invoicex-canvas .min-w-6{min-width:1.5rem}.invoicex-canvas .max-h-48{max-height:12rem}.invoicex-canvas .w-7{width:1.75rem}.invoicex-canvas .min-h-11{min-height:2.75rem}.invoicex-canvas .w-24{width:6rem}.invoicex-canvas .flex{display:flex}.invoicex-canvas .inline-flex{display:inline-flex}.invoicex-canvas .flex-1{flex:1 1 0%}.invoicex-canvas .flex-col{flex-direction:column}.invoicex-canvas .flex-wrap{flex-wrap:wrap}.invoicex-canvas .items-center{align-items:center}.invoicex-canvas .items-end{align-items:flex-end}.invoicex-canvas .justify-center{justify-content:center}.invoicex-canvas .justify-between{justify-content:space-between}.invoicex-canvas .gap-0\\.5{gap:.125rem}.invoicex-canvas .gap-1{gap:.25rem}.invoicex-canvas .gap-1\\.5{gap:.375rem}.invoicex-canvas .gap-2{gap:.5rem}.invoicex-canvas .block{display:block}.invoicex-canvas .hidden{display:none}.invoicex-canvas .p-1{padding:.25rem}.invoicex-canvas .p-0\\.5{padding:.125rem}.invoicex-canvas .p-2{padding:.5rem}.invoicex-canvas .p-2\\.5{padding:.625rem}.invoicex-canvas .p-3{padding:.75rem}.invoicex-canvas .p-4{padding:1rem}.invoicex-canvas .px-1{padding-left:.25rem;padding-right:.25rem}.invoicex-canvas .px-1\\.5{padding-left:.375rem;padding-right:.375rem}.invoicex-canvas .px-2{padding-left:.5rem;padding-right:.5rem}.invoicex-canvas .px-2\\.5{padding-left:.625rem;padding-right:.625rem}.invoicex-canvas .px-3{padding-left:.75rem;padding-right:.75rem}.invoicex-canvas .px-3\\.5{padding-left:.875rem;padding-right:.875rem}.invoicex-canvas .py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.invoicex-canvas .py-1{padding-top:.25rem;padding-bottom:.25rem}.invoicex-canvas .py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.invoicex-canvas .py-2{padding-top:.5rem;padding-bottom:.5rem}.invoicex-canvas .pt-1\\.5{padding-top:.375rem}.invoicex-canvas .pt-2{padding-top:.5rem}.invoicex-canvas .pl-2{padding-left:.5rem}.invoicex-canvas .pr-2{padding-right:.5rem}.invoicex-canvas .pr-7{padding-right:1.75rem}.invoicex-canvas .mt-0\\.5{margin-top:.125rem}.invoicex-canvas .mt-1{margin-top:.25rem}.invoicex-canvas .mt-2{margin-top:.5rem}.invoicex-canvas .mb-2{margin-bottom:.5rem}.invoicex-canvas .mr-1{margin-right:.25rem}.invoicex-canvas .right-1\\.5{right:.375rem}.invoicex-canvas .top-10{top:2.5rem}.invoicex-canvas .overflow-hidden{overflow:hidden}.invoicex-canvas .overflow-y-auto{overflow-y:auto}.invoicex-canvas .overflow-visible{overflow:visible}.invoicex-canvas .overflow-x-auto{overflow-x:auto}.invoicex-canvas .whitespace-nowrap{white-space:nowrap}.invoicex-canvas .whitespace-pre-wrap{white-space:pre-wrap}.invoicex-canvas .break-words{overflow-wrap:break-word}.invoicex-canvas .touch-none{touch-action:none}.invoicex-canvas .select-none{user-select:none;-webkit-user-select:none}.invoicex-canvas .pointer-events-none{pointer-events:none}.invoicex-canvas .cursor-pointer{cursor:pointer}.invoicex-canvas .origin-top-left{transform-origin:top left}.invoicex-canvas .-translate-x-1\\/2{transform:translate(-50%)}.invoicex-canvas .object-contain{object-fit:contain}.invoicex-canvas .outline-none{outline:none}.invoicex-canvas .opacity-0{opacity:0}.invoicex-canvas .opacity-40{opacity:.4}.invoicex-canvas .opacity-70{opacity:.7}.invoicex-canvas .opacity-60{opacity:.6}.invoicex-canvas .font-medium{font-weight:500}.invoicex-canvas .font-semibold{font-weight:600}.invoicex-canvas .font-bold{font-weight:700}.invoicex-canvas .uppercase{text-transform:uppercase}.invoicex-canvas .tracking-widest{letter-spacing:.1em}.invoicex-canvas .tracking-wide{letter-spacing:.025em}.invoicex-canvas .text-center{text-align:center}.invoicex-canvas .tabular-nums{font-variant-numeric:tabular-nums}.invoicex-canvas .underline{text-decoration:underline}.invoicex-canvas .italic{font-style:italic}.invoicex-canvas .text-white{color:var(--canvas-white)}.invoicex-canvas .text-slate-100{color:var(--canvas-slate-100)}.invoicex-canvas .text-slate-200{color:var(--canvas-slate-200)}.invoicex-canvas .text-slate-300{color:var(--canvas-slate-300)}.invoicex-canvas .text-slate-400{color:var(--canvas-slate-400)}.invoicex-canvas .text-slate-500{color:var(--canvas-slate-500)}.invoicex-canvas .text-slate-700{color:var(--canvas-slate-700)}.invoicex-canvas .text-slate-800{color:var(--canvas-slate-800)}.invoicex-canvas .text-slate-900{color:var(--canvas-slate-900)}.invoicex-canvas .text-xs{font-size:.75rem;line-height:1rem}.invoicex-canvas .text-sm{font-size:.875rem;line-height:1.25rem}.invoicex-canvas .text-base{font-size:1rem;line-height:1.5rem}.invoicex-canvas .text-\\[10px\\]{font-size:10px;line-height:1.1}.invoicex-canvas .text-\\[11px\\]{font-size:11px;line-height:1.25rem}.invoicex-canvas .bg-white{background-color:var(--canvas-white)}.invoicex-canvas .bg-transparent{background-color:transparent}.invoicex-canvas .bg-blue-600{background-color:var(--canvas-blue-600)}.invoicex-canvas .bg-blue-500{background-color:var(--canvas-blue-500)}.invoicex-canvas .bg-blue-50{background-color:var(--canvas-blue-50)}.invoicex-canvas .bg-slate-50{background-color:var(--canvas-slate-50)}.invoicex-canvas .bg-slate-900\\/95{background-color:var(--canvas-slate-900-95)}.invoicex-canvas .bg-slate-900\\/90{background-color:var(--canvas-slate-900-90)}.invoicex-canvas .bg-slate-950\\/60{background-color:var(--canvas-slate-950-60)}.invoicex-canvas .bg-slate-950\\/70{background-color:var(--canvas-slate-950-70)}.invoicex-canvas .bg-white\\/95{background-color:var(--canvas-white-95)}.invoicex-canvas .bg-white\\/90{background-color:var(--canvas-white-90)}.invoicex-canvas .bg-slate-200{background-color:var(--canvas-slate-200)}.invoicex-canvas .bg-slate-700{background-color:var(--canvas-slate-700)}.invoicex-canvas .bg-slate-800{background-color:var(--canvas-slate-800)}.invoicex-canvas .bg-slate-900{background-color:var(--canvas-slate-900)}.invoicex-canvas .bg-slate-950{background-color:var(--canvas-slate-950)}.invoicex-canvas .border{border-width:1px;border-style:solid}.invoicex-canvas .border-2{border-width:2px;border-style:solid}.invoicex-canvas .border-t{border-top-width:1px;border-top-style:solid}.invoicex-canvas .border-l{border-left-width:1px;border-left-style:solid}.invoicex-canvas .border-r{border-right-width:1px;border-right-style:solid}.invoicex-canvas .border-white\\/10{border-color:var(--canvas-white-10)}.invoicex-canvas .border-slate-200{border-color:var(--canvas-slate-200)}.invoicex-canvas .border-white{border-color:#fff}.invoicex-canvas .border-slate-100{border-color:var(--canvas-slate-100)}.invoicex-canvas .border-slate-300{border-color:var(--canvas-slate-300)}.invoicex-canvas .border-slate-600{border-color:var(--canvas-slate-600)}.invoicex-canvas .border-slate-700{border-color:var(--canvas-slate-700)}.invoicex-canvas .border-blue-600{border-color:var(--canvas-blue-600)}.invoicex-canvas .border-blue-600\\/60{border-color:var(--canvas-blue-600-60)}.invoicex-canvas .rounded{border-radius:.25rem}.invoicex-canvas .rounded-sm{border-radius:.125rem}.invoicex-canvas .rounded-md{border-radius:.375rem}.invoicex-canvas .rounded-lg{border-radius:.5rem}.invoicex-canvas .rounded-xl{border-radius:.75rem}.invoicex-canvas .rounded-2xl{border-radius:1rem}.invoicex-canvas .rounded-full{border-radius:9999px}.invoicex-canvas .shadow-sm{box-shadow:var(--canvas-shadow-sm)}.invoicex-canvas .shadow-md{box-shadow:var(--canvas-shadow-md)}.invoicex-canvas .shadow-lg{box-shadow:var(--canvas-shadow-lg)}.invoicex-canvas .shadow-xl{box-shadow:var(--canvas-shadow-xl)}.invoicex-canvas .z-20{z-index:20}.invoicex-canvas .z-30{z-index:30}.invoicex-canvas .z-40{z-index:40}.invoicex-canvas .z-50{z-index:50}.invoicex-canvas .top-3{top:.75rem}.invoicex-canvas .right-3{right:.75rem}.invoicex-canvas .bottom-3{bottom:.75rem}.invoicex-canvas .cursor-crosshair{cursor:crosshair}.invoicex-canvas .h-7{height:1.75rem}.invoicex-canvas .h-6{height:1.5rem}.invoicex-canvas .text-decoration-underline{text-decoration:underline}.invoicex-canvas .hover\\:bg-blue-500:hover{background-color:var(--canvas-blue-500)}.invoicex-canvas .hover\\:bg-blue-50:hover{background-color:var(--canvas-blue-50)}.invoicex-canvas .hover\\:opacity-100:hover{opacity:1}.invoicex-canvas .hover\\:bg-slate-800:hover:not(:disabled){background-color:var(--canvas-slate-800)}.invoicex-canvas .hover\\:bg-slate-100:hover:not(:disabled){background-color:var(--canvas-slate-100)}.invoicex-canvas .hover\\:bg-slate-50:hover{background-color:var(--canvas-slate-50)}.invoicex-canvas .text-rose-500{color:var(--canvas-rose-500)}.invoicex-canvas .hover\\:bg-rose-500\\/10:hover:not(:disabled){background-color:var(--canvas-rose-500-10)}.invoicex-canvas .disabled\\:opacity-30:disabled{opacity:.3}.invoicex-canvas .disabled\\:cursor-default:disabled{cursor:default}.invoicex-canvas .focus\\:outline-none:focus{outline:none}.invoicex-canvas .focus-visible\\:outline:focus-visible{outline-style:solid}.invoicex-canvas .focus-visible\\:outline-2:focus-visible{outline-width:2px}.invoicex-canvas .focus-visible\\:outline-offset-2:focus-visible{outline-offset:2px}.invoicex-canvas .focus-visible\\:outline-offset-1:focus-visible{outline-offset:1px}.invoicex-canvas .focus-visible\\:outline-blue-500:focus-visible{outline-color:var(--canvas-blue-500)}.invoicex-canvas .focus-visible\\:outline-blue-600:focus-visible{outline-color:var(--canvas-blue-600)}.invoicex-canvas .-inset-0\\.5{top:-.125rem;right:-.125rem;bottom:-.125rem;left:-.125rem}.invoicex-canvas .w-3\\.5{width:.875rem}.invoicex-canvas .h-3\\.5{height:.875rem}.invoicex-canvas .w-4{width:1rem}.invoicex-canvas .h-4{height:1rem}.invoicex-canvas .w-8{width:2rem}.invoicex-canvas .w-10{width:2.5rem}.invoicex-canvas .min-w-10{min-width:2.5rem}.invoicex-canvas .shrink-0{flex-shrink:0}.invoicex-canvas .h-8{height:2rem}.invoicex-canvas .h-10{height:2.5rem}.invoicex-canvas .w-44{width:11rem}.invoicex-canvas .min-w-20{min-width:5rem}.invoicex-canvas .max-w-\\[calc\\(100vw-2rem\\)\\]{max-width:calc(100vw - 2rem)}.invoicex-canvas .leading-none{line-height:1}.invoicex-canvas .appearance-none{-webkit-appearance:none;-moz-appearance:none;appearance:none}.invoicex-canvas .pointer-events-auto{pointer-events:auto}.invoicex-canvas .backdrop-blur-sm{-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.invoicex-canvas .backdrop-blur-md{-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}.invoicex-canvas .transition-all{transition-property:all;transition-duration:.15s}.invoicex-canvas .transition-transform{transition-property:transform;transition-duration:.15s}.invoicex-canvas .transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-duration:.15s}.invoicex-canvas .canvas-color-targets{display:flex;gap:3px;padding:3px;border-radius:8px;background:var(--canvas-slate-100)}.invoicex-canvas .canvas-color-targets button{min-width:48px;height:26px;padding:0 7px;border:0;border-radius:6px;background:transparent;color:var(--canvas-slate-600);font:600 11px/1 inherit;cursor:pointer}.invoicex-canvas .canvas-color-targets button:hover{background:var(--canvas-white);color:var(--canvas-slate-900)}.invoicex-canvas .canvas-color-targets button.is-active{background:var(--canvas-blue-600);color:var(--canvas-white)}.invoicex-canvas .canvas-color-presets{display:flex;flex-wrap:wrap;gap:6px;max-width:286px;padding:2px 1px}.invoicex-canvas .canvas-color-preset{width:20px;height:20px;border:1px solid;border-radius:999px;cursor:pointer}.invoicex-canvas .canvas-color-wheel-trigger{display:inline-flex;width:21px;height:21px;padding:3px;border-radius:999px;background:conic-gradient(from -30deg,#ff3b30,#fc0,#34c759,#00c7be,#007aff,#af52de,#ff2d55,#ff3b30);box-shadow:0 0 0 1px #0f172a24}.invoicex-canvas .canvas-color-wheel-trigger-dot{display:block;width:100%;height:100%;border:1.5px solid var(--canvas-white);border-radius:999px;box-shadow:inset 0 0 0 1px #0f172a29}.invoicex-canvas .canvas-color-preset:focus-visible,.invoicex-canvas .canvas-color-targets button:focus-visible,.invoicex-canvas .canvas-color-hex-input:focus-visible,.invoicex-canvas .canvas-color-wheel-hue:focus-visible,.invoicex-canvas .canvas-color-wheel-sv:focus-visible{outline:2px solid var(--canvas-blue-600);outline-offset:2px}.invoicex-canvas .canvas-color-wheel{display:grid;grid-template-columns:132px 132px;gap:8px;align-items:center}.invoicex-canvas .canvas-color-wheel-hue,.invoicex-canvas .canvas-color-wheel-sv{position:relative;width:132px;height:132px;border-radius:999px;touch-action:none;cursor:crosshair}.invoicex-canvas .canvas-color-wheel-hue{background:conic-gradient(red,#ff0,#0f0,#0ff,#00f,#f0f,red)}.invoicex-canvas .canvas-color-wheel-core{position:absolute;top:23px;right:23px;bottom:23px;left:23px;border:2px solid var(--canvas-white);border-radius:999px;box-shadow:inset 0 0 0 1px #0f172a38,0 1px 3px #0f172a2e}.invoicex-canvas .canvas-color-wheel-hue-marker,.invoicex-canvas .canvas-color-wheel-sv-marker{position:absolute;width:14px;height:14px;border:2px solid var(--canvas-white);border-radius:999px;box-shadow:0 0 0 1px #0f172ab8,0 1px 3px #0f172a47;transform:translate(-50%,-50%);pointer-events:none}.invoicex-canvas .canvas-color-wheel-sv{border-radius:8px;background-image:linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,transparent)}.invoicex-canvas .canvas-color-wheel-sv-marker{left:0;top:0}.invoicex-canvas .canvas-color-wheel-value{grid-column:1 / -1;display:flex;align-items:center;gap:7px;min-height:26px;color:var(--canvas-slate-500);font:700 11px/1 ui-monospace,monospace}.invoicex-canvas .canvas-color-wheel-preview{width:22px;height:22px;border:1px solid var(--canvas-slate-300);border-radius:6px}.invoicex-canvas .canvas-color-hex{grid-column:1 / -1;display:flex;align-items:center;gap:5px;height:30px;padding:0 8px;border:1px solid var(--canvas-slate-200);border-radius:7px;background:var(--canvas-white);color:var(--canvas-slate-500);font:700 11px/1 ui-monospace,monospace}.invoicex-canvas .canvas-color-hex-input{min-width:0;flex:1;height:26px;border:0;outline:0;background:transparent;color:var(--canvas-slate-800);font:inherit;letter-spacing:.08em}.invoicex-canvas .canvas-color-hex-input:focus-visible{outline-offset:-1px}.invoicex-canvas .bg-slate-100{background-color:var(--canvas-slate-100)}.invoicex-canvas .canvas-selection-action-buttons{min-width:0}.invoicex-canvas .canvas-selection-action-buttons>button{flex:0 0 auto}.invoicex-canvas .canvas-rich-text ul,.invoicex-canvas .canvas-rich-text ol{margin:0;padding-left:0;list-style:none}.invoicex-canvas [data-canvas-text-view] ul,.invoicex-canvas [data-canvas-text-view] ol,.invoicex-canvas [data-canvas-text-view] li{pointer-events:none}.invoicex-canvas [data-canvas-text-view] li a{pointer-events:auto}.invoicex-canvas .canvas-rich-text ul>li:before{content:"• "}.invoicex-canvas .canvas-rich-text ul[data-list-style=dash]>li:before{content:"– "}.invoicex-canvas .canvas-rich-text ol{counter-reset:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li{counter-increment:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li:before{content:counter(canvas-list-item) ". "}@media(max-width:400px){.invoicex-canvas .canvas-selection-actions{flex-direction:column;align-items:stretch;gap:.25rem}.invoicex-canvas .canvas-selection-label{padding-left:.25rem}.invoicex-canvas .canvas-selection-action-buttons{flex-wrap:nowrap;gap:.125rem;overflow-x:auto;scrollbar-width:none}.invoicex-canvas .canvas-selection-action-buttons::-webkit-scrollbar{display:none}}@media(max-width:360px){.invoicex-canvas .canvas-selection-action-buttons>button{width:1.75rem;height:1.75rem;flex-basis:1.75rem}}@media(prefers-reduced-motion:reduce){.invoicex-canvas,.invoicex-canvas *,.invoicex-canvas *:before,.invoicex-canvas *:after{scroll-behavior:auto!important;transition-duration:.01ms!important}}:where(.invoicex-canvas) button{border:0 solid;background-color:transparent;font-family:inherit;cursor:pointer}:where(.invoicex-canvas) .bg-current{background-color:currentColor}', at = Object.freeze({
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
}), Ai = 12;
function Ar(t) {
  return t.map((e, n) => `${n === 0 ? "M" : "L"} ${e.x} ${e.y}`).join(" ");
}
function Tn(t, e, n) {
  return !(Math.min(t.x, n.x) > e.x || e.x > Math.max(t.x, n.x) || Math.min(t.y, n.y) > e.y || e.y > Math.max(t.y, n.y));
}
function Dn(t, e, n) {
  return (e.y - t.y) * (n.x - e.x) - (e.x - t.x) * (n.y - e.y);
}
function Fn(t, e, n, r) {
  const i = Dn(t, e, n), a = Dn(t, e, r), s = Dn(n, r, t), p = Dn(n, r, e);
  return Math.abs(i) < 1e-6 && Tn(t, n, e) || Math.abs(a) < 1e-6 && Tn(t, r, e) || Math.abs(s) < 1e-6 && Tn(n, t, r) || Math.abs(p) < 1e-6 && Tn(n, e, r) ? !0 : i > 0 != a > 0 && s > 0 != p > 0;
}
function hc(t, e, n) {
  const r = Math.min(t.x, e.x), o = Math.max(t.x, e.x), i = Math.min(t.y, e.y), a = Math.max(t.y, e.y);
  if (o < n.minX || r > n.maxX || a < n.minY || i > n.maxY) return !1;
  if (t.x >= n.minX && t.x <= n.maxX && t.y >= n.minY && t.y <= n.maxY || e.x >= n.minX && e.x <= n.maxX && e.y >= n.minY && e.y <= n.maxY) return !0;
  const s = { x: n.minX, y: n.minY }, p = { x: n.maxX, y: n.minY }, m = { x: n.maxX, y: n.maxY }, u = { x: n.minX, y: n.maxY };
  return Fn(t, e, s, p) || Fn(t, e, p, m) || Fn(t, e, m, u) || Fn(t, e, u, s);
}
function fc(t, e) {
  for (let n = 1; n < t.length; n++)
    for (const r of e)
      if (hc(t[n - 1], t[n], r)) return !0;
  return !1;
}
function Wr(t) {
  let e = 0;
  for (let n = 1; n < t.length; n++) e += Math.hypot(t[n].x - t[n - 1].x, t[n].y - t[n - 1].y);
  return e;
}
function Jr(t) {
  if (t.length === 0) return { x: 0, y: 0 };
  if (t.length === 1) return { x: t[0].x, y: t[0].y };
  const e = Wr(t);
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
function Sn(t, e) {
  return Math.atan2(e.y - t.y, e.x - t.x);
}
function Yo(t, e, n, r) {
  const o = /* @__PURE__ */ new Set([t, e]), i = Math.min(t, e), a = Math.max(t, e), s = Ai * 1.2;
  for (const p of n) {
    const m = (r === "x" ? p.minX : p.minY) - s, u = (r === "x" ? p.maxX : p.maxY) + s, y = (d) => d >= i - s * 4 && d <= a + s * 4;
    y(m) && o.add(m), y(u) && o.add(u);
  }
  return [...o].sort((p, m) => Math.abs(p - t) - Math.abs(m - t));
}
function Wi(t) {
  const e = [];
  for (const n of t) {
    const r = e[e.length - 1];
    (!r || r.x !== n.x || r.y !== n.y) && e.push(n);
  }
  return e;
}
function _i(t) {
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
function mc(t, e, n) {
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
  return _i(r);
}
function pc(t, e, n) {
  const r = t[e], o = t[e + 1];
  if (!r || !o || !Number.isFinite(n) || r.x !== o.x && r.y !== o.y) return [...t];
  const i = r.x === o.x ? [r, { x: n, y: r.y }, { x: n, y: o.y }, o] : [r, { x: r.x, y: n }, { x: o.x, y: n }, o];
  return _i([
    ...t.slice(0, e),
    ...i,
    ...t.slice(e + 2)
  ]);
}
function $r(t, e) {
  const n = [], r = [];
  for (const i of t) {
    const a = Wi(i);
    a.length < 2 || (fc(a, e) ? r.push(a) : n.push(a));
  }
  const o = n.length > 0 ? n : r;
  return o.length === 0 ? [] : o.reduce((i, a) => Wr(a) < Wr(i) ? a : i);
}
function No(t) {
  for (let e = 1; e < t.length; e++) {
    if (t[e - 1].x !== t[e].x) return "x";
    if (t[e - 1].y !== t[e].y) return "y";
  }
}
function nn(t, e, n, r) {
  const o = Math.min(t, e), i = Math.max(t, e), a = Math.max(48, Math.abs(e - t) * 0.35, Ai * 4);
  if (r === "x") {
    if (n === "e") return i + a;
    if (n === "w") return o - a;
  } else {
    if (n === "s") return i + a;
    if (n === "n") return o - a;
  }
  return t <= e ? o - a : i + a;
}
function xc(t, e, n, r, o) {
  const i = (t.x + e.x) / 2, a = (t.y + e.y) / 2;
  if (n === "u") {
    if (r) {
      const p = nn(t.x, e.x, t.side, "x");
      return [t, { x: p, y: t.y }, { x: p, y: e.y }, e];
    }
    const s = nn(t.y, e.y, t.side, "y");
    return [t, { x: t.x, y: s }, { x: e.x, y: s }, e];
  }
  if (n === "zigzag") {
    if (r) {
      const m = nn(t.x, e.x, t.side, "x"), u = nn(t.y, e.y, t.side, "y");
      return o ? [t, { x: m, y: t.y }, { x: m, y: u }, { x: i, y: u }, { x: i, y: e.y }, e] : [t, { x: m, y: t.y }, { x: m, y: u }, { x: e.x, y: u }, e];
    }
    const s = nn(t.y, e.y, t.side, "y"), p = nn(t.x, e.x, t.side, "x");
    return o ? [t, { x: t.x, y: s }, { x: p, y: s }, { x: p, y: e.y }, e] : [t, { x: t.x, y: s }, { x: p, y: s }, { x: p, y: a }, { x: e.x, y: a }, e];
  }
  return [];
}
function Hi(t, e, n = [], r = "elbow", o = []) {
  if (o.length > 0) return mc(t, e, o);
  const i = t.side ?? (Math.abs(e.x - t.x) >= Math.abs(e.y - t.y) ? "e" : "s"), a = e.side ?? (i === "e" || i === "w" ? "w" : "n"), s = i === "e" || i === "w", p = a === "e" || a === "w", m = Yo(t.x, e.x, n, "x"), u = Yo(t.y, e.y, n, "y"), y = [];
  if (s && p) {
    const b = (t.x + e.x) / 2;
    t.y !== e.y && y.push([t, { x: b, y: t.y }, { x: b, y: e.y }, e]);
    for (const h of m) y.push([t, { x: h, y: t.y }, { x: h, y: e.y }, e]);
    for (const h of u) y.push([t, { x: t.x, y: h }, { x: e.x, y: h }, e]);
  } else if (!s && !p) {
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
  const d = $r(y, n);
  if (r === "elbow") return d;
  if (r === "reverse") {
    const b = No(d), h = $r(y.filter((c) => No(c) !== b), n);
    return h.length > 1 ? h : d;
  }
  const v = xc(t, e, r, s, p), x = $r([v], n);
  return x.length > 1 ? x : d;
}
function Ki(t) {
  return t.length < 2 ? 0 : Sn(t[t.length - 2], t[t.length - 1]);
}
const { PI: gc } = Math, $n = gc + 1e-4, Po = 0.5, Eo = [1, 1];
function Lo(t, e, n, r = (o) => o) {
  return t * r(0.5 - e * (0.5 - n));
}
const { min: Cr } = Math;
function Bi(t, e, n) {
  let r = Cr(1, e / n);
  return Cr(1, t + (Cr(1, 1 - r) - t) * (r * 0.275));
}
function vc(t) {
  return [-t[0], -t[1]];
}
function Me(t, e) {
  return [t[0] + e[0], t[1] + e[1]];
}
function To(t, e, n) {
  return t[0] = e[0] + n[0], t[1] = e[1] + n[1], t;
}
function Oe(t, e) {
  return [t[0] - e[0], t[1] - e[1]];
}
function _r(t, e, n) {
  return t[0] = e[0] - n[0], t[1] = e[1] - n[1], t;
}
function Te(t, e) {
  return [t[0] * e, t[1] * e];
}
function Ir(t, e, n) {
  return t[0] = e[0] * n, t[1] = e[1] * n, t;
}
function yc(t, e) {
  return [t[0] / e, t[1] / e];
}
function ji(t) {
  return [t[1], -t[0]];
}
function Xr(t, e) {
  let n = e[0];
  return t[0] = e[1], t[1] = -n, t;
}
function Do(t, e) {
  return t[0] * e[0] + t[1] * e[1];
}
function bc(t, e) {
  return t[0] === e[0] && t[1] === e[1];
}
function wc(t) {
  return Math.hypot(t[0], t[1]);
}
function Fo(t, e) {
  let n = t[0] - e[0], r = t[1] - e[1];
  return n * n + r * r;
}
function Ri(t) {
  return yc(t, wc(t));
}
function kc(t, e) {
  return Math.hypot(t[1] - e[1], t[0] - e[0]);
}
function Qr(t, e, n) {
  let r = Math.sin(n), o = Math.cos(n), i = t[0] - e[0], a = t[1] - e[1], s = i * o - a * r, p = i * r + a * o;
  return [s + e[0], p + e[1]];
}
function Oo(t, e, n, r) {
  let o = Math.sin(r), i = Math.cos(r), a = e[0] - n[0], s = e[1] - n[1], p = a * i - s * o, m = a * o + s * i;
  return t[0] = p + n[0], t[1] = m + n[1], t;
}
function Ao(t, e, n) {
  return Me(t, Te(Oe(e, t), n));
}
function Mc(t, e, n, r) {
  let o = n[0] - e[0], i = n[1] - e[1];
  return t[0] = e[0] + o * r, t[1] = e[1] + i * r, t;
}
function Ui(t, e, n) {
  return Me(t, Te(e, n));
}
const Kt = [0, 0], Pe = [0, 0], Ee = [0, 0];
function Sc(t, e) {
  let n = Ui(t, Ri(ji(Oe(t, Me(t, [1, 1])))), -e), r = [], o = 1 / 13;
  for (let i = o; i <= 1; i += o) r.push(Qr(n, t, $n * 2 * i));
  return r;
}
function $c(t, e, n) {
  let r = [], o = 1 / n;
  for (let i = o; i <= 1; i += o) r.push(Qr(e, t, $n * i));
  return r;
}
function Cc(t, e, n) {
  let r = Oe(e, n), o = Te(r, 0.5), i = Te(r, 0.51);
  return [Oe(t, o), Oe(t, i), Me(t, i), Me(t, o)];
}
function Ic(t, e, n, r) {
  let o = [], i = Ui(t, e, n), a = 1 / r;
  for (let s = a; s < 1; s += a) o.push(Qr(i, t, $n * 3 * s));
  return o;
}
function Xc(t, e, n) {
  return [Me(t, Te(e, n)), Me(t, Te(e, n * 0.99)), Oe(t, Te(e, n * 0.99)), Oe(t, Te(e, n))];
}
function Wo(t, e, n) {
  return t === !1 || t === void 0 ? 0 : t === !0 ? Math.max(e, n) : t;
}
function zc(t, e, n) {
  return t.slice(0, 10).reduce((r, o) => {
    let i = o.pressure;
    return e && (i = Bi(r, o.distance, n)), (r + i) / 2;
  }, t[0].pressure);
}
function Yc(t, e = {}) {
  let { size: n = 16, smoothing: r = 0.5, thinning: o = 0.5, simulatePressure: i = !0, easing: a = (X) => X, start: s = {}, end: p = {}, last: m = !1 } = e, { cap: u = !0, easing: y = (X) => X * (2 - X) } = s, { cap: d = !0, easing: v = (X) => --X * X * X + 1 } = p;
  if (t.length === 0 || n <= 0) return [];
  let x = t[t.length - 1].runningLength, b = Wo(s.taper, n, x), h = Wo(p.taper, n, x), c = (n * r) ** 2, l = [], g = [], f = zc(t, i, n), w = Lo(n, o, t[t.length - 1].pressure, a), k, C = t[0].vector, S = t[0].point, M = S, z = S, N = M, I = !1;
  for (let X = 0; X < t.length; X++) {
    let { pressure: tt } = t[X], { point: ft, vector: mt, distance: rt, runningLength: st } = t[X], xt = X === t.length - 1;
    if (!xt && x - st < 3) continue;
    o ? (i && (tt = Bi(f, rt, n)), w = Lo(n, o, tt, a)) : w = n / 2, k === void 0 && (k = w);
    let A = st < b ? y(st / b) : 1, R = x - st < h ? v((x - st) / h) : 1;
    w = Math.max(0.01, w * Math.min(A, R));
    let D = (xt ? t[X] : t[X + 1]).vector, V = xt ? 1 : Do(mt, D), Z = Do(mt, C) < 0 && !I, ht = V !== null && V < 0;
    if (Z || ht) {
      Xr(Kt, C), Ir(Kt, Kt, w);
      for (let L = 0; L <= 1; L += 0.07692307692307693) _r(Pe, ft, Kt), Oo(Pe, Pe, ft, $n * L), z = [Pe[0], Pe[1]], l.push(z), To(Ee, ft, Kt), Oo(Ee, Ee, ft, $n * -L), N = [Ee[0], Ee[1]], g.push(N);
      S = z, M = N, ht && (I = !0);
      continue;
    }
    if (I = !1, xt) {
      Xr(Kt, mt), Ir(Kt, Kt, w), l.push(Oe(ft, Kt)), g.push(Me(ft, Kt));
      continue;
    }
    Mc(Kt, D, mt, V), Xr(Kt, Kt), Ir(Kt, Kt, w), _r(Pe, ft, Kt), z = [Pe[0], Pe[1]], (X <= 1 || Fo(S, z) > c) && (l.push(z), S = z), To(Ee, ft, Kt), N = [Ee[0], Ee[1]], (X <= 1 || Fo(M, N) > c) && (g.push(N), M = N), f = tt, C = mt;
  }
  let F = [t[0].point[0], t[0].point[1]], W = t.length > 1 ? [t[t.length - 1].point[0], t[t.length - 1].point[1]] : Me(t[0].point, [1, 1]), _ = [], j = [];
  if (t.length === 1) {
    if (!(b || h) || m) return Sc(F, k || w);
  } else {
    b || h && t.length === 1 || (u ? _.push(...$c(F, g[0], 13)) : _.push(...Cc(F, l[0], g[0])));
    let X = ji(vc(t[t.length - 1].vector));
    h || b && t.length === 1 ? j.push(W) : d ? j.push(...Ic(W, X, w, 29)) : j.push(...Xc(W, X, w));
  }
  return l.concat(j, g.reverse(), _);
}
const _o = [0, 0];
function Ho(t) {
  return t != null && t >= 0;
}
function Nc(t, e = {}) {
  var d;
  let { streamline: n = 0.5, size: r = 16, last: o = !1 } = e;
  if (t.length === 0) return [];
  let i = 0.15 + (1 - n) * 0.85, a = Array.isArray(t[0]) ? t : t.map(({ x: v, y: x, pressure: b = Po }) => [v, x, b]);
  if (a.length === 2) {
    let v = a[1];
    a = a.slice(0, -1);
    for (let x = 1; x < 5; x++) a.push(Ao(a[0], v, x / 4));
  }
  a.length === 1 && (a = [...a, [...Me(a[0], Eo), ...a[0].slice(2)]]);
  let s = [{ point: [a[0][0], a[0][1]], pressure: Ho(a[0][2]) ? a[0][2] : 0.25, vector: [...Eo], distance: 0, runningLength: 0 }], p = !1, m = 0, u = s[0], y = a.length - 1;
  for (let v = 1; v < a.length; v++) {
    let x = o && v === y ? [a[v][0], a[v][1]] : Ao(u.point, a[v], i);
    if (bc(u.point, x)) continue;
    let b = kc(x, u.point);
    if (m += b, v < y && !p) {
      if (m < r) continue;
      p = !0;
    }
    _r(_o, u.point, x), u = { point: x, pressure: Ho(a[v][2]) ? a[v][2] : Po, vector: Ri(_o), distance: b, runningLength: m }, s.push(u);
  }
  return s[0].vector = ((d = s[1]) == null ? void 0 : d.vector) || [0, 0], s;
}
function Pc(t, e = {}) {
  return Yc(Nc(t, e), e);
}
var Gi = Pc;
function dn(t) {
  if (t.fillColor)
    try {
      return Zr(t.fillColor);
    } catch {
      return t.color ? Yt[t.color].bg : Yt.blue.bg;
    }
  return t.color ? Yt[t.color].bg : Yt.blue.bg;
}
function In(t) {
  if (t.strokeColor)
    try {
      return Zr(t.strokeColor);
    } catch {
      return t.color ? Yt[t.color].border : "#2563eb";
    }
  return t.color ? Yt[t.color].border : "#2563eb";
}
function Vi(t) {
  return In(t);
}
function De(t) {
  if (t.textColor)
    try {
      return Zr(t.textColor);
    } catch {
      return t.color ? Yt[t.color].text : "#0f172a";
    }
  return t.color ? Yt[t.color].text : "#0f172a";
}
function qi(t, e, n) {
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
        const m = Math.PI / 5 * p - Math.PI / 2, u = p % 2 === 0 ? i : a;
        s.push(`${r + u * Math.cos(m)},${o + u * Math.sin(m)}`);
      }
      return s.join(" ");
    }
    default:
      return "";
  }
}
function Ec(t) {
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
function Lc(t, e) {
  return e === "highlighter" ? { size: t * 2.5, thinning: 0, smoothing: 0.5, streamline: 0.5, last: !0 } : { size: t, thinning: 0.5, smoothing: 0.62, streamline: 0.62, last: !0 };
}
function jn(t, e) {
  return e === "highlighter" ? t * 1.25 : t / 2;
}
function Zi(t, e, n) {
  return t.length < 2 ? [] : Gi(t, Lc(e, n));
}
function Ko(t, e, n) {
  if (t.length === 0) return "";
  if (t.length === 1) {
    const [p, m] = t[0], u = jn(e, n);
    return `M ${p - u} ${m} A ${u} ${u} 0 1 0 ${p + u} ${m} A ${u} ${u} 0 1 0 ${p - u} ${m} Z`;
  }
  const r = Zi(t, e, n);
  if (r.length === 0) return "";
  if (r.length < 4)
    return r.reduce(
      (p, [m, u], y) => p + (y === 0 ? `M ${m} ${u}` : ` L ${m} ${u}`),
      ""
    ) + " Z";
  const o = r[0], i = r[1], a = r[2];
  let s = `M ${o[0]} ${o[1]} Q ${i[0]} ${i[1]} ${(i[0] + a[0]) / 2} ${(i[1] + a[1]) / 2} T `;
  for (let p = 2; p < r.length - 1; p += 1) {
    const m = r[p], u = r[p + 1];
    s += `${(m[0] + u[0]) / 2} ${(m[1] + u[1]) / 2} `;
  }
  return `${s}Z`;
}
function Tc(t) {
  if (t.length === 0) return "";
  const [e] = t;
  if (t.length <= 2)
    return t.map(([o, i], a) => `${a === 0 ? "M" : "L"} ${o} ${i}`).join(" ");
  let n = `M ${e[0]} ${e[1]}`;
  for (let o = 1; o < t.length - 1; o += 1) {
    const [i, a] = t[o], [s, p] = t[o + 1];
    n += ` Q ${i} ${a} ${Bo(i, s)} ${Bo(a, p)}`;
  }
  const r = t[t.length - 1];
  return `${n} L ${r[0]} ${r[1]}`;
}
function Dc(t) {
  return { size: t, thinning: 0.6, smoothing: 0.35, streamline: 0.18, simulatePressure: !1, last: !0 };
}
function Ji(t) {
  return t.type === "draw" && t.inkStyle === "raw" && (t.drawMode ?? "pen") === "pen" && Array.isArray(t.pressures) && Array.isArray(t.points) && t.pressures.length === t.points.length && t.points.length >= 2;
}
function Qi(t, e, n) {
  return Gi(t.map(([r, o], i) => [r, o, e[i]]), Dc(n));
}
function Fc(t) {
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
function Oc(t, e, n) {
  return Fc(Qi(t, e, n));
}
function Bo(t, e) {
  return Math.round((t + e) / 2 * 1e3) / 1e3;
}
const jo = /* @__PURE__ */ new WeakMap();
function Hr(t, e = 1) {
  if (t.type !== "draw") return { d: "", filled: !1, width: 0, opacity: 1 };
  const n = t.points ?? [], r = t.strokeWidth ?? 3, o = t.drawMode ?? "pen", i = o === "highlighter" ? 0.35 : 1;
  if (t.inkStyle === void 0 && n.length === 1)
    return { d: Ec(n), filled: !1, width: r / e, opacity: i };
  const a = t.inkStyle === "raw", s = n.length > 0 && (n.length === 1 || a && n.every(([m, u]) => m === n[0][0] && u === n[0][1]));
  return !s && Ji(t) ? { d: Oc(n, t.pressures, r), filled: !0, width: r, opacity: i } : {
    d: s ? Ko([n[0]], r, o) : a ? Tc(n) : Ko(n, r, o),
    filled: s || !a,
    width: o === "highlighter" ? r * 2.5 : r,
    opacity: i
  };
}
function ta(t, e = 1) {
  var o;
  if (t.type !== "draw" || t.inkStyle === void 0 && ((o = t.points) == null ? void 0 : o.length) === 1) return Hr(t, e);
  const n = jo.get(t);
  if (n) return n;
  const r = Hr(t);
  return jo.set(t, r), r;
}
function ve(t) {
  return t.replace(/[&<>\"]/g, (e) => e === "&" ? "&amp;" : e === "<" ? "&lt;" : e === ">" ? "&gt;" : "&quot;");
}
function ea(t) {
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
      const p = { bold: i.bold || s.tagName === "B" || s.tagName === "STRONG", italic: i.italic || s.tagName === "I" || s.tagName === "EM", underline: i.underline || s.tagName === "U" }, m = s.tagName === "DIV" || s.tagName === "P" || s.tagName === "LI";
      m && n[n.length - 1].length > 0 && n.push([]), r(s, p), m && n.push([]);
    });
  };
  return r(e.content, { bold: !1, italic: !1, underline: !1 }), n.filter((o) => o.length > 0);
}
const Ro = /* @__PURE__ */ new WeakMap();
function or(t) {
  const e = Ro.get(t);
  if (e !== void 0) return e;
  const n = t.html ? nr(t.html) : t.text ? ve(t.text).replace(/\n/g, "<br>") : "";
  return Ro.set(t, n), n;
}
function Kr(t) {
  if (t)
    try {
      return nc(t);
    } catch {
      return;
    }
}
function ln(t) {
  try {
    return Oi(t);
  } catch {
    return null;
  }
}
function fn(t) {
  return t.html ? ea(t.html).map((e) => e.map((n) => n.text).join("")).join(`
`) : t.text ?? "";
}
const On = 12;
function qt(t) {
  return {
    minX: Math.min(t.x, t.x + t.w),
    minY: Math.min(t.y, t.y + t.h),
    maxX: Math.max(t.x, t.x + t.w),
    maxY: Math.max(t.y, t.y + t.h)
  };
}
function le(t) {
  return { x: t.x + t.w / 2, y: t.y + t.h / 2 };
}
function Ac(t, e) {
  if (e.length < 3) return !1;
  let n = !1;
  for (let r = 0, o = e.length - 1; r < e.length; o = r++) {
    const i = e[r], a = e[o];
    if (!i || !a) continue;
    if (be(t.x, t.y, i.x, i.y, a.x, a.y) <= 1e-9)
      return !0;
    i.y > t.y != a.y > t.y && t.x < (a.x - i.x) * (t.y - i.y) / (a.y - i.y) + i.x && (n = !n);
  }
  return n;
}
function zt(t) {
  const e = t.rotation ?? 0, n = qt(t);
  if (!e) return n;
  const r = le(t), o = Math.cos(e), i = Math.sin(e), a = [
    [n.minX, n.minY],
    [n.maxX, n.minY],
    [n.maxX, n.maxY],
    [n.minX, n.maxY]
  ].map(([m, u]) => {
    const y = m - r.x, d = u - r.y;
    return [r.x + y * o - d * i, r.y + y * i + d * o];
  }), s = a.map((m) => m[0]), p = a.map((m) => m[1]);
  return { minX: Math.min(...s), minY: Math.min(...p), maxX: Math.max(...s), maxY: Math.max(...p) };
}
function Vn(t, e, n) {
  const r = t.rotation ?? 0;
  if (!r) return { x: e, y: n };
  const o = le(t), i = Math.cos(-r), a = Math.sin(-r), s = e - o.x, p = n - o.y;
  return { x: o.x + s * i - p * a, y: o.y + s * a + p * i };
}
function be(t, e, n, r, o, i) {
  const a = o - n, s = i - r, p = a * a + s * s, m = p === 0 ? 0 : Math.max(0, Math.min(1, ((t - n) * a + (e - r) * s) / p));
  return Math.hypot(t - (n + m * a), e - (r + m * s));
}
function un(t, e, n, r, o, i) {
  const a = 8 / r;
  if (t.type === "arrow") {
    const m = (t.strokeWidth ?? 2.5) / r / 2 + a, u = he(t, o ?? /* @__PURE__ */ new Map(), i);
    if (u.routing === "orthogonal" && u.pathPoints && u.pathPoints.length > 1) {
      for (let d = 1; d < u.pathPoints.length; d++) {
        const v = u.pathPoints[d - 1], x = u.pathPoints[d];
        if (be(e, n, v.x, v.y, x.x, x.y) <= m) return !0;
      }
      return !1;
    }
    if (u.bend === 0) return be(e, n, u.start.x, u.start.y, u.end.x, u.end.y) <= m;
    let y = u.start;
    for (let d = 1; d <= 16; d++) {
      const v = hn(d / 16, u.start, u.control, u.end);
      if (be(e, n, y.x, y.y, v.x, v.y) <= m) return !0;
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
      const [v, x] = t.points[d - 1], [b, h] = t.points[d];
      if (be(e, n, v, x, b, h) <= y) return !0;
    }
    return !1;
  }
  const s = Vn(t, e, n), p = qt(t);
  if (t.type === "frame") {
    const m = s.x >= p.minX - a && s.x <= p.maxX + a && s.y >= p.minY - a && s.y <= p.maxY + a && (s.x <= p.minX + a || s.x >= p.maxX - a || s.y <= p.minY + a || s.y >= p.maxY - a), u = s.x >= p.minX - a && s.x <= p.maxX + a && s.y >= p.minY - 28 / r && s.y <= p.minY;
    return m || u;
  }
  return s.x >= p.minX - a && s.x <= p.maxX + a && s.y >= p.minY - a && s.y <= p.maxY + a;
}
function qe(t, e, n) {
  const r = qt(t), o = (r.minX + r.maxX) / 2, i = (r.minY + r.maxY) / 2, a = e - o, s = n - i;
  if (a === 0 && s === 0) return { x: o, y: i, side: "e" };
  const p = (r.maxX - r.minX) / 2, m = (r.maxY - r.minY) / 2, u = p === 0 ? 1 / 0 : Math.abs(p / a), y = m === 0 ? 1 / 0 : Math.abs(m / s);
  return u <= y ? { x: o + a * u, y: i + s * u, side: a >= 0 ? "e" : "w" } : { x: o + a * y, y: i + s * y, side: s >= 0 ? "s" : "n" };
}
function Uo(t, e) {
  const n = qt(t), r = (n.minX + n.maxX) / 2, o = (n.minY + n.maxY) / 2;
  return e === "w" ? { x: n.minX, y: o, side: e } : e === "n" ? { x: r, y: n.minY, side: e } : e === "s" ? { x: r, y: n.maxY, side: e } : { x: n.maxX, y: o, side: "e" };
}
function na(t, e, n, r) {
  const o = /* @__PURE__ */ new Set([e.id, n, r]);
  return t.filter((i) => !o.has(i.id)).map((i) => {
    const a = zt(i);
    return { minX: a.minX - On, minY: a.minY - On, maxX: a.maxX + On, maxY: a.maxY + On };
  }).filter((i) => i.maxX > i.minX && i.maxY > i.minY);
}
function he(t, e, n = []) {
  const r = t.fromId ? e.get(t.fromId) : void 0, o = t.toId ? e.get(t.toId) : void 0;
  let i = { x: t.x, y: t.y }, a = { x: t.x + t.w, y: t.y + t.h };
  if (r && o) {
    const x = le(r), b = le(o);
    i = qe(r, b.x, b.y), a = qe(o, x.x, x.y);
  } else r ? i = qe(r, a.x, a.y) : o && (a = qe(o, i.x, i.y));
  const s = (i.x + a.x) / 2, p = (i.y + a.y) / 2, m = t.bend ?? 0;
  let u = { x: s, y: p };
  if (m !== 0) {
    const x = a.x - i.x, b = a.y - i.y, h = Math.hypot(x, b) || 1;
    u = { x: s + -b / h * m, y: p + x / h * m };
  }
  const y = !!(r || o), d = t.routing ?? (y ? "orthogonal" : m !== 0 ? "curved" : "straight");
  if (d !== "orthogonal") return { start: i, end: a, control: u, bend: m, routing: d };
  r && (i = Uo(r, i.side)), o && (a = Uo(o, a.side));
  const v = na(n, t, r == null ? void 0 : r.id, o == null ? void 0 : o.id);
  return {
    start: i,
    end: a,
    control: u,
    bend: m,
    routing: d,
    pathPoints: Wi(Hi(i, a, v, t.orthogonalVariant, t.orthogonalWaypoints))
  };
}
function hn(t, e, n, r) {
  const o = 1 - t;
  return { x: o * o * e.x + 2 * o * t * n.x + t * t * r.x, y: o * o * e.y + 2 * o * t * n.y + t * t * r.y };
}
function ir(t, e) {
  if (!t || !e) return null;
  const n = Math.max(t.start, e.start), r = Math.min(t.end, e.end);
  return n <= r ? { start: n, end: r } : null;
}
function qn(t, e, n, r) {
  if (Math.abs(e) < 1e-12) return t >= n && t <= r ? { start: 0, end: 1 } : null;
  const o = (n - t) / e, i = (r - t) / e;
  return ir(
    { start: Math.min(o, i), end: Math.max(o, i) },
    { start: 0, end: 1 }
  );
}
function zr(t, e, n, r) {
  const o = e[0] - t[0], i = e[1] - t[1], a = t[0] - n.x, s = t[1] - n.y, p = o * o + i * i;
  if (p < 1e-12)
    return a * a + s * s <= r * r ? { start: 0, end: 1 } : null;
  const m = 2 * (a * o + s * i), u = a * a + s * s - r * r, y = m * m - 4 * p * u;
  if (y < 0) return null;
  const d = Math.sqrt(y);
  return ir(
    { start: (-m - d) / (2 * p), end: (-m + d) / (2 * p) },
    { start: 0, end: 1 }
  );
}
function Wc(t, e, n, r, o) {
  const i = r.x - n.x, a = r.y - n.y, s = Math.hypot(i, a);
  if (s < 1e-12) return zr(t, e, n, o);
  const p = i / s, m = a / s, u = e[0] - t[0], y = e[1] - t[1], d = t[0] - n.x, v = t[1] - n.y, x = d * p + v * m, b = u * p + y * m, h = d * -m + v * p, c = u * -m + y * p, g = [
    ir(
      qn(x, b, 0, s),
      qn(h, c, -o, o)
    ),
    zr(t, e, n, o),
    zr(t, e, r, o)
  ].filter((f) => f !== null);
  return g.length === 0 ? null : {
    start: Math.min(...g.map((f) => f.start)),
    end: Math.max(...g.map((f) => f.end))
  };
}
function Go(t, e, n) {
  return [t[0] + (e[0] - t[0]) * n, t[1] + (e[1] - t[1]) * n];
}
function _c(t, e) {
  const n = t[t.length - 1];
  (!n || Math.hypot(e[0] - n[0], e[1] - n[1]) > 1e-9) && t.push([e[0], e[1]]);
}
function Hc(t, e, n, r) {
  let o = n[0][0], i = n[0][1], a = o, s = i;
  for (const [m, u] of n)
    o = Math.min(o, m), i = Math.min(i, u), a = Math.max(a, m), s = Math.max(s, u);
  const p = { ...t, id: e, points: n, x: o, y: i, w: a - o, h: s - i };
  return r && r.length === n.length ? p.pressures = r : delete p.pressures, p;
}
function Kc(t, e) {
  const n = t.slice(0, 480);
  let r = 1, o = `${n}-e${r}`;
  for (; e.has(o); ) o = `${n}-e${++r}`;
  return e.add(o), o;
}
function bn(t, e, n) {
  return (e.x - t.x) * (n.y - t.y) - (e.y - t.y) * (n.x - t.x);
}
function An(t, e, n) {
  return Math.abs(bn(e, n, t)) <= 1e-9 && t.x >= Math.min(e.x, n.x) - 1e-9 && t.x <= Math.max(e.x, n.x) + 1e-9 && t.y >= Math.min(e.y, n.y) - 1e-9 && t.y <= Math.max(e.y, n.y) + 1e-9;
}
function Bc(t, e, n, r) {
  const o = bn(t, e, n), i = bn(t, e, r), a = bn(n, r, t), s = bn(n, r, e);
  return (o > 0 && i < 0 || o < 0 && i > 0) && (a > 0 && s < 0 || a < 0 && s > 0) ? !0 : Math.abs(o) <= 1e-9 && An(n, t, e) || Math.abs(i) <= 1e-9 && An(r, t, e) || Math.abs(a) <= 1e-9 && An(t, n, r) || Math.abs(s) <= 1e-9 && An(e, n, r);
}
function Vo(t, e, n, r) {
  return Bc(t, e, n, r) ? 0 : Math.min(
    be(t.x, t.y, n.x, n.y, r.x, r.y),
    be(e.x, e.y, n.x, n.y, r.x, r.y),
    be(n.x, n.y, t.x, t.y, e.x, e.y),
    be(r.x, r.y, t.x, t.y, e.x, e.y)
  );
}
function Br(t, e, n, r) {
  const o = qn(t.x, e.x - t.x, n.minX - r, n.maxX + r), i = qn(t.y, e.y - t.y, n.minY - r, n.maxY + r);
  return ir(o, i) !== null;
}
function jc(t, e, n, r, o, i, a) {
  const s = 8 / o;
  if (t.type === "arrow") {
    const x = r + (t.strokeWidth ?? 2.5) / o / 2 + s, b = he(t, i, a), h = [];
    if (b.routing === "orthogonal" && b.pathPoints && b.pathPoints.length > 1)
      for (let c = 1; c < b.pathPoints.length; c++)
        h.push([b.pathPoints[c - 1], b.pathPoints[c]]);
    else if (b.bend === 0)
      h.push([b.start, b.end]);
    else {
      let c = b.start;
      for (let l = 1; l <= 16; l++) {
        const g = hn(l / 16, b.start, b.control, b.end);
        h.push([c, g]), c = g;
      }
    }
    return h.some(([c, l]) => Vo(e, n, c, l) <= x);
  }
  const p = Vn(t, e.x, e.y), m = Vn(t, n.x, n.y), u = qt(t);
  if (t.type !== "frame") return Br(p, m, u, r + s);
  const y = r + s, d = [
    { x: u.minX, y: u.minY },
    { x: u.maxX, y: u.minY },
    { x: u.maxX, y: u.maxY },
    { x: u.minX, y: u.maxY }
  ];
  for (let x = 0; x < d.length; x++)
    if (Vo(p, m, d[x], d[(x + 1) % d.length]) <= y) return !0;
  const v = { minX: u.minX, minY: u.minY - 28 / o, maxX: u.maxX, maxY: u.minY };
  return Br(p, m, v, r);
}
function to(t, e, n, r, o, i = {}) {
  const a = [], s = Math.max(o, 0.1), p = r / s, m = new Set(t.map((y) => y.id)), u = new Map(t.map((y) => [y.id, y]));
  for (const y of t) {
    if (y.locked) {
      a.push(y);
      continue;
    }
    if (y.type !== "draw" || !y.points) {
      if (!i.inkOnly && jc(y, e, n, p, s, u, t)) continue;
      a.push(y);
      continue;
    }
    const v = (y.drawMode ?? "pen") === "highlighter" ? (y.strokeWidth ?? 3) * 2.5 : y.strokeWidth ?? 3, x = p + v / 2, b = qt(y);
    if (!Br(e, n, b, x)) {
      a.push(y);
      continue;
    }
    if (y.points.length === 0) {
      a.push(y);
      continue;
    }
    if (y.points.length === 1) {
      const [C, S] = y.points[0];
      be(C, S, e.x, e.y, n.x, n.y) > x && a.push(y);
      continue;
    }
    const h = y.pressures && y.pressures.length === y.points.length ? y.pressures : null, c = [];
    let l = { points: [], pressures: [] }, g = !1;
    const f = (C, S) => {
      const M = l.points.length;
      _c(l.points, C), l.points.length > M && l.pressures.push(S);
    }, w = (C, S) => h ? h[C - 1] + (h[C] - h[C - 1]) * S : 0, k = () => {
      l.points.length > 1 && c.push(l), l = { points: [], pressures: [] };
    };
    for (let C = 1; C < y.points.length; C++) {
      const S = y.points[C - 1], M = y.points[C], z = Wc(S, M, e, n, x);
      if (!z) {
        l.points.length === 0 && f(S, w(C, 0)), f(M, w(C, 1));
        continue;
      }
      if (g = !0, i.wholeStroke) break;
      z.start > 1e-9 && (l.points.length === 0 && f(S, w(C, 0)), f(Go(S, M, z.start), w(C, z.start))), k(), z.end < 1 - 1e-9 && (f(Go(S, M, z.end), w(C, z.end)), f(M, w(C, 1)));
    }
    if (!g) {
      a.push(y);
      continue;
    }
    i.wholeStroke || (k(), c.forEach((C, S) => {
      const M = S === 0 ? y.id : Kc(y.id, m);
      a.push(Hc(y, M, C.points, h ? C.pressures : void 0));
    }));
  }
  return a;
}
function Rc(t, e, n, r, o, i = {}) {
  return to(t, { x: e, y: n }, { x: e, y: n }, r, o, i);
}
function Uc(t, e, n) {
  const r = 6 / n;
  let o = null, i = null;
  const a = [], s = [t.minX, (t.minX + t.maxX) / 2, t.maxX], p = [t.minY, (t.minY + t.maxY) / 2, t.maxY];
  for (const m of e) {
    const u = zt(m), y = [u.minX, (u.minX + u.maxX) / 2, u.maxX], d = [u.minY, (u.minY + u.maxY) / 2, u.maxY];
    for (const v of s) for (const x of y) {
      const b = x - v;
      Math.abs(b) <= r && (!o || Math.abs(b) < Math.abs(o.delta)) && (o = { delta: b, at: x });
    }
    for (const v of p) for (const x of d) {
      const b = x - v;
      Math.abs(b) <= r && (!i || Math.abs(b) < Math.abs(i.delta)) && (i = { delta: b, at: x });
    }
  }
  return o && a.push({ x1: o.at, y1: t.minY - 1e3, x2: o.at, y2: t.maxY + 1e3 }), i && a.push({ x1: t.minX - 1e3, y1: i.at, x2: t.maxX + 1e3, y2: i.at }), { dx: (o == null ? void 0 : o.delta) ?? 0, dy: (i == null ? void 0 : i.delta) ?? 0, guides: a };
}
const Gc = 14, Vc = (t) => t.type === "draw" || t.type === "arrow";
function qc(t) {
  const e = [];
  let n = null;
  return t.forEach((r, o) => {
    if (!Vc(r)) {
      n = null;
      return;
    }
    n || (n = { zIndex: o + 1, shapes: [] }, e.push(n)), n.shapes.push(r);
  }), e;
}
function Zc({
  visiblePaintOrder: t,
  selected: e,
  shapeById: n,
  allShapes: r,
  camera: o,
  interaction: i,
  eraserPos: a,
  eraserRadius: s = Gc,
  guides: p,
  marquee: m,
  lasso: u,
  strokeColorOf: y
}) {
  const d = `scale(${o.z}) translate(${-o.x}, ${-o.y})`, v = (x) => {
    if (x.type === "draw" && x.points) {
      const W = x.drawMode ?? "pen", _ = x.strokeWidth ?? 3, j = y(x), X = ta(x, o.z), tt = e.has(x.id) && /* @__PURE__ */ $(
        "path",
        {
          "data-canvas-selection-halo": x.id,
          d: X.d,
          fill: "none",
          stroke: at.blue,
          strokeOpacity: 0.35,
          strokeWidth: (X.filled ? 0 : X.width) + 6 / o.z,
          strokeLinecap: "round",
          strokeLinejoin: "round"
        },
        `${x.id}-halo`
      );
      return /* @__PURE__ */ B(Q.Fragment, { children: [
        tt,
        /* @__PURE__ */ $(
          "path",
          {
            "data-canvas-vector-shape-id": x.id,
            "data-canvas-vector-shape-type": "draw",
            "data-canvas-draw-mode": W,
            "data-canvas-stroke-width": _,
            "data-canvas-ink-style": x.inkStyle ?? "smoothed",
            d: X.d,
            fill: X.filled ? j : "none",
            stroke: X.filled ? "none" : j,
            strokeWidth: X.width,
            strokeOpacity: W === "highlighter" ? 0.35 : void 0,
            fillOpacity: W === "highlighter" ? 0.35 : void 0,
            strokeLinecap: "round",
            strokeLinejoin: "round"
          }
        )
      ] }, x.id);
    }
    if (x.type !== "arrow") return null;
    const b = e.has(x.id) ? at.blue : y(x), h = he(x, n, r), c = x.strokeWidth ?? 2.5, l = c / o.z, g = Math.max(10, 8 + c * 2), f = Math.max(4, 2 + c), w = g / o.z, k = f / o.z, C = h.routing === "orthogonal" && h.pathPoints ? h.pathPoints : null, S = C && C.length > 1;
    let M, z;
    if (S)
      M = Ar(C), z = Ki(C);
    else if (h.routing === "curved") {
      M = `M ${h.start.x} ${h.start.y} Q ${h.control.x} ${h.control.y} ${h.end.x} ${h.end.y}`;
      const W = hn(0.94, h.start, h.control, h.end);
      z = Math.atan2(h.end.y - W.y, h.end.x - W.x);
    } else
      M = `M ${h.start.x} ${h.start.y} L ${h.end.x} ${h.end.y}`, z = Math.atan2(h.end.y - h.start.y, h.end.x - h.start.x);
    const N = S && C.length >= 2 ? Sn(C[0], C[1]) : h.routing === "orthogonal" && h.start.side ? h.start.side === "e" ? 0 : h.start.side === "w" ? Math.PI : h.start.side === "s" ? Math.PI / 2 : -Math.PI / 2 : Sn(h.start, h.end), I = x.strokeStyle === "dashed" ? `${8 / o.z} ${5 / o.z}` : x.strokeStyle === "dotted" ? `${1.5 / o.z} ${4 / o.z}` : void 0, F = (W, _, j, X) => W === "dot" ? /* @__PURE__ */ $("circle", { "data-canvas-arrow-dot-radius": f, cx: _, cy: j, r: k, fill: b }) : W === "none" ? null : /* @__PURE__ */ $(
      "polygon",
      {
        "data-canvas-arrowhead-size": g,
        points: `${_},${j} ${_ - w * Math.cos(X - 0.4)},${j - w * Math.sin(X - 0.4)} ${_ - w * Math.cos(X + 0.4)},${j - w * Math.sin(X + 0.4)}`,
        fill: b
      }
    );
    return /* @__PURE__ */ B("g", { "data-canvas-vector-shape-id": x.id, "data-canvas-vector-shape-type": "arrow", "data-canvas-routing": h.routing, "data-canvas-stroke-width": c, children: [
      /* @__PURE__ */ $("path", { d: M, fill: "none", stroke: b, strokeWidth: l, strokeLinecap: "round", strokeLinejoin: "round", strokeDasharray: I }),
      F(x.arrowEnd ?? "arrow", h.end.x, h.end.y, z),
      F(x.arrowStart ?? "none", h.start.x, h.start.y, N + Math.PI)
    ] }, x.id);
  };
  return /* @__PURE__ */ B(_t, { children: [
    qc(t).map((x) => /* @__PURE__ */ $("svg", { "data-canvas-vector-run": "true", className: "absolute inset-0 w-full h-full pointer-events-none overflow-visible", style: { zIndex: x.zIndex }, children: /* @__PURE__ */ $("g", { transform: d, children: x.shapes.map(v) }) }, `run-${x.shapes[0].id}`)),
    /* @__PURE__ */ $("svg", { "data-canvas-vector-overlay": "true", className: "absolute inset-0 w-full h-full pointer-events-none overflow-visible", style: { zIndex: t.length + 2 }, children: /* @__PURE__ */ B("g", { transform: d, children: [
      i.kind === "connect" && i.fromId !== void 0 && i.toX !== void 0 && i.toY !== void 0 && (() => {
        const x = n.get(i.fromId);
        if (!x) return null;
        const b = qe(x, i.toX, i.toY), h = i.hoverId ? n.get(i.hoverId) : null, c = h ? qe(h, b.x, b.y) : { x: i.toX, y: i.toY }, l = h ? Hi(b, c, na(r, { id: "__preview" }, x.id, h.id)) : [b, c];
        return /* @__PURE__ */ B("g", { children: [
          /* @__PURE__ */ $("path", { d: Ar(l), stroke: at.blue, strokeWidth: 2 / o.z, strokeDasharray: `${5 / o.z} ${4 / o.z}` }),
          h ? /* @__PURE__ */ $("rect", { x: zt(h).minX - 3 / o.z, y: zt(h).minY - 3 / o.z, width: zt(h).maxX - zt(h).minX + 6 / o.z, height: zt(h).maxY - zt(h).minY + 6 / o.z, fill: "none", stroke: at.blue, strokeWidth: 2 / o.z, rx: 6 / o.z }) : /* @__PURE__ */ $("circle", { cx: c.x, cy: c.y, r: 5 / o.z, fill: at.blue })
        ] });
      })(),
      a && /* @__PURE__ */ $("circle", { cx: a.x, cy: a.y, r: s / o.z, fill: at.roseSoft, stroke: at.rose, strokeWidth: 1 / o.z }),
      p.map((x, b) => /* @__PURE__ */ $("line", { x1: x.x1, y1: x.y1, x2: x.x2, y2: x.y2, stroke: at.pink, strokeWidth: 1 / o.z, strokeDasharray: `${4 / o.z} ${4 / o.z}` }, `guide-${b}`)),
      m && /* @__PURE__ */ $("rect", { x: Math.min(m.startX, m.curX), y: Math.min(m.startY, m.curY), width: Math.abs(m.curX - m.startX), height: Math.abs(m.curY - m.startY), fill: at.marqueeFill, stroke: at.blue, strokeWidth: 1 / o.z }),
      u && u.points.length > 1 && /* @__PURE__ */ $(
        "polygon",
        {
          "data-canvas-lasso": "true",
          points: u.points.map((x) => `${x.x},${x.y}`).join(" "),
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
const Jc = 0.1, Qc = 4, ra = 14, eo = { small: 7, medium: ra, large: 28 }, on = { size: "medium", inkOnly: !0, wholeStroke: !1 }, tl = 4, Zn = ["note", "card", "rect", "ellipse", "text", "image", "triangle", "diamond", "hexagon", "star", "frame"], el = ["sans", "serif", "mono", "gothic", "korean", "chosunmyjo", "hdhyundai", "custom"], nl = /* @__PURE__ */ new Set([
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
]), rl = [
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
function ar(t) {
  return t.replace(/[\u0000-\u001f\u007f]/g, "").replace(/[{}\\]/g, "").trim().slice(0, 120);
}
function oa(t) {
  return nl.has(t.trim().toLowerCase());
}
function ia(t) {
  const e = ar(t);
  return e ? oa(e) ? e : `"${e.replace(/"/g, '\\"')}"` : "";
}
function ol(t) {
  return ar(t).split(",").map((e) => e.trim()).filter(Boolean).map(ia).filter(Boolean).join(", ");
}
function aa(t) {
  return ar(t).split(",").map((e) => e.trim().replace(/^["']|["']$/g, "")).filter(Boolean).join(", ").slice(0, 120);
}
function yn(t) {
  return t.split(",").map((e) => ar(e).replace(/^["']|["']$/g, "")).filter(Boolean).filter((e) => !oa(e));
}
const Rn = Array.from(/* @__PURE__ */ new Set([
  ...rl,
  ...yn(ye.sans.stack),
  ...yn(ye.serif.stack),
  ...yn(ye.mono.stack),
  ...yn(ye.gothic.stack),
  ...yn(ye.korean.stack)
]));
function il() {
  if (typeof document > "u" || !("fonts" in document) || typeof document.fonts.check != "function")
    return Rn;
  const t = Rn.filter((e) => {
    const n = ia(e);
    return n ? document.fonts.check(`12px ${n}`) : !1;
  });
  return t.length > 0 ? t : Rn;
}
const al = {
  note: 14,
  card: 16,
  text: 20,
  rect: 14,
  ellipse: 14,
  frame: 13,
  arrow: 12
}, sl = 24, cl = 28, sa = 720;
function oe(t) {
  return t.fontSize ?? al[t.type] ?? 14;
}
function Gt(t) {
  var e;
  if (!t.fontFamily) return ye.sans.stack;
  if (t.fontFamily === "custom") {
    let n = "";
    try {
      n = aa(rc(t.customFontFamily ?? ""));
    } catch {
    }
    return ol(n) || ye.sans.stack;
  }
  return ((e = ye[t.fontFamily]) == null ? void 0 : e.stack) ?? ye.sans.stack;
}
function re(t) {
  return t.textAlign ? t.textAlign : ["note", "rect", "ellipse", "triangle", "diamond", "hexagon", "star"].includes(t.type) ? "center" : "left";
}
function ll(t) {
  return t === "serif" || t === "mono" || t === "sans" || t === "custom" || t === "gothic" || t === "korean" || t === "chosunmyjo" || t === "hdhyundai" ? t : "sans";
}
function ul(t) {
  var e, n, r;
  if ((e = t.html) != null && e.includes('<ul data-list-style="dash">')) return "dash";
  if ((n = t.html) != null && n.includes("<ul>")) return "bullet";
  if ((r = t.html) != null && r.includes("<ol>")) return "number";
}
function dl(t, e) {
  return {
    w: Math.min(sa, Math.max(sl, Math.ceil(t))),
    h: Math.max(cl, Math.ceil(e))
  };
}
function hl(t, e) {
  const n = t.cloneNode(!0);
  n.removeAttribute("id"), n.removeAttribute("role"), n.removeAttribute("aria-label"), n.removeAttribute("aria-multiline"), n.removeAttribute("contenteditable"), n.removeAttribute("data-seeded"), n.innerHTML = nr(t.innerHTML), (n.textContent || "").length === 0 && (n.innerHTML = "&nbsp;"), Object.assign(n.style, {
    position: "absolute",
    left: "-10000px",
    top: "-10000px",
    width: "max-content",
    minWidth: "0",
    maxWidth: `${sa}px`,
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
  return n.remove(), dl(r.width, r.height);
}
const ca = 11;
function fl(t, e, n, r, o) {
  const i = Math.max(1, r);
  if (e.width <= 0 || e.height <= 0 || t.trim() === "") return n;
  const a = (m) => {
    const u = o(t, e.width, m);
    return u.width <= e.width && u.height <= e.height;
  };
  if (a(n)) return n;
  if (!a(i)) return i;
  let s = i, p = n;
  for (; p - s > 0.5; ) {
    const m = (s + p) / 2;
    a(m) ? s = m : p = m;
  }
  return Math.floor(s * 10) / 10;
}
const ml = 200, Wn = /* @__PURE__ */ new Map();
function pl(t, e, n, r) {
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
    o.innerHTML = t ? nr(t) : "&nbsp;";
  } catch {
    o.innerHTML = "&nbsp;";
  }
  document.body.appendChild(o);
  const i = o.getBoundingClientRect();
  return o.remove(), { width: i.width, height: i.height };
}
function la(t) {
  const e = oe(t);
  if (t.type !== "note") return e;
  const n = Math.max(0, t.w - 24), r = Math.max(0, t.h - 24), o = `${t.fontFamily ?? "sans"}|${t.customFontFamily ?? ""}|${t.textAlign ?? ""}|${t.html ?? ""}|${t.text ?? ""}|${t.w}x${t.h}|${e}`, i = Wn.get(o);
  if (i !== void 0) return i;
  const a = Gt(t), s = t.html ? t.html : ve(t.text ?? "").replace(/\n/g, "<br>"), p = fl(
    s,
    { width: n, height: r },
    e,
    ca,
    (m, u, y) => pl(m, a, u, y)
  );
  return Wn.size >= ml && Wn.clear(), Wn.set(o, p), p;
}
const xl = /* @__PURE__ */ new Set(["note", "card", "text", "rect", "ellipse", "triangle", "diamond", "hexagon", "star", "frame", "arrow"]);
function gl(t) {
  var e, n;
  return t.type === "draw" || t.type === "arrow" ? !1 : !!t.link || (t.votes ?? 0) > 0 || (((e = t.comments) == null ? void 0 : e.length) ?? 0) > 0 || (((n = t.tags) == null ? void 0 : n.length) ?? 0) > 0;
}
function vl({
  visiblePaintOrder: t,
  selected: e,
  editingId: n,
  camera: r,
  shapeById: o,
  allShapes: i,
  peerCursors: a,
  hoveredShapeId: s,
  dotsEnabled: p,
  isDarkMode: m,
  renderEditor: u,
  renderShapeBody: y,
  setEditingId: d,
  onBendHandleDown: v,
  onOrthogonalSegmentHandleDown: x,
  onResizeHandleDown: b,
  onRotateHandleDown: h,
  onSelectionRotateHandleDown: c,
  onConnectHandleDown: l,
  onArrowEndpointDown: g
}) {
  return /* @__PURE__ */ B(_t, { children: [
    t.map((f, w) => {
      const k = { zIndex: w + 1, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` };
      if (f.type === "draw") return null;
      if (f.type === "arrow") {
        const M = he(f, o, i), z = M.routing === "orthogonal" && M.pathPoints ? Jr(M.pathPoints) : M.routing === "curved" ? hn(0.5, M.start, M.control, M.end) : { x: (M.start.x + M.end.x) / 2, y: (M.start.y + M.end.y) / 2 }, N = n === f.id, I = or(f), F = e.has(f.id), W = fn(f).trim(), _ = I || (F ? "관계 입력" : "");
        return !_ && !N ? null : /* @__PURE__ */ $("div", { "data-canvas-paint-id": f.id, className: "absolute top-0 left-0 origin-top-left", style: k, children: /* @__PURE__ */ $("div", { "data-canvas-arrow-label-hit-area": !0, className: "absolute flex items-center justify-center", style: { left: z.x - 90, top: z.y - 18, width: 180, height: 36 }, onDoubleClick: (j) => {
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
          "data-canvas-list-kind": ul(f),
          onDoubleClick: (M) => {
            M.stopPropagation(), !f.locked && xl.has(f.type) && d(f.id);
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
      return /* @__PURE__ */ $("div", { "data-canvas-selection-id": f.id, className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ B("div", { className: "absolute", style: { left: w.minX, top: w.minY, width: w.maxX - w.minX, height: w.maxY - w.minY, transform: f.rotation ? `rotate(${f.rotation}rad)` : void 0, transformOrigin: "center" }, children: [
        /* @__PURE__ */ $("div", { "data-canvas-selection-box": "true", className: "absolute -inset-0.5 pointer-events-none", style: { outline: `${2 / r.z}px solid ${at.blue}` } }),
        /* @__PURE__ */ B(_t, { children: [
          ["nw", "ne", "sw", "se"].map((k) => /* @__PURE__ */ $("div", { "data-canvas-resize-handle": k, onPointerDown: (C) => b(C, f, k), className: "absolute pointer-events-auto z-20 bg-white border-2 border-blue-600 rounded-sm", style: { width: 10 / r.z, height: 10 / r.z, cursor: `${k}-resize`, left: k.includes("w") ? -5 / r.z : void 0, right: k.includes("e") ? -5 / r.z : void 0, top: k.includes("n") ? -5 / r.z : void 0, bottom: k.includes("s") ? -5 / r.z : void 0 } }, k)),
          /* @__PURE__ */ $("div", { onPointerDown: (k) => h(k, f), "data-canvas-rotate-handle": "shape", title: "드래그해서 회전 (Shift로 15도 단위)", className: "absolute pointer-events-auto z-20 bg-blue-600 rounded-full", style: { width: 16 / r.z, height: 16 / r.z, left: "50%", marginLeft: -8 / r.z, top: -32 / r.z, cursor: "grab", touchAction: "none" } })
        ] })
      ] }) }, `selection-${f.id}`);
    }),
    (e.size > 1 || i.some((f) => f.type === "draw" && e.has(f.id))) && (() => {
      const f = i.filter((C) => e.has(C.id));
      if (f.length === 0) return null;
      const w = f.some((C) => !C.locked), k = f.reduce((C, S) => {
        const M = zt(S);
        return {
          minX: Math.min(C.minX, M.minX),
          minY: Math.min(C.minY, M.minY),
          maxX: Math.max(C.maxX, M.maxX),
          maxY: Math.max(C.maxY, M.maxY)
        };
      }, zt(f[0]));
      return /* @__PURE__ */ $("div", { "data-canvas-selection-group": "true", className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ $("div", { className: "absolute", style: { left: k.minX, top: k.minY, width: k.maxX - k.minX, height: k.maxY - k.minY, outline: `${2 / r.z}px solid ${at.blue}` }, children: w && /* @__PURE__ */ $("div", { "data-canvas-rotate-handle": "selection", onPointerDown: c, title: "드래그해서 회전 (Shift로 15도 단위)", className: "absolute pointer-events-auto bg-blue-600 rounded-full", style: { width: 16 / r.z, height: 16 / r.z, left: "50%", marginLeft: -8 / r.z, top: -32 / r.z, cursor: "grab", touchAction: "none" } }) }) });
    })(),
    p !== !1 && t.filter((f) => Zn.includes(f.type) && (e.has(f.id) || f.id === s || f.locked)).map((f) => {
      const w = qt(f), k = w.maxX - w.minX, C = w.maxY - w.minY, S = Math.min(40 / r.z, Math.max(16 / r.z, Math.min(k, C) * 0.6)), M = 10 / r.z;
      return /* @__PURE__ */ $("div", { className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ $("div", { className: "absolute", style: { left: w.minX, top: w.minY, width: k, height: C, transform: f.rotation ? `rotate(${f.rotation}rad)` : void 0, transformOrigin: "center" }, children: ["n", "s", "w", "e"].map((z) => {
        const N = z === "n" ? { left: "50%", top: -S / 2, marginLeft: -S / 2 } : z === "s" ? { left: "50%", bottom: -S / 2, marginLeft: -S / 2 } : z === "w" ? { top: "50%", left: -S / 2, marginTop: -S / 2 } : { top: "50%", right: -S / 2, marginTop: -S / 2 };
        return /* @__PURE__ */ $(
          "div",
          {
            "data-canvas-connect-dot": z,
            onPointerDown: (I) => l(I, f),
            title: "드래그해서 연결 (관계 생성)",
            className: "absolute pointer-events-auto z-20 flex items-center justify-center",
            style: { ...N, width: S, height: S, cursor: "crosshair" },
            children: /* @__PURE__ */ $("div", { className: "rounded-full bg-blue-600 border-2 border-white shadow-sm", style: { width: M, height: M } })
          },
          `dot-${z}`
        );
      }) }) }, `connect-${f.id}`);
    }),
    e.size === 1 && i.filter((f) => f.type === "arrow" && !f.locked && e.has(f.id)).map((f) => {
      const w = he(f, o, i), k = (C, S) => ({
        left: (C.x - r.x) * r.z - S / 2,
        top: (C.y - r.y) * r.z - S / 2
      });
      return /* @__PURE__ */ B(Q.Fragment, { children: [
        w.routing === "orthogonal" && w.pathPoints && w.pathPoints.length > 2 ? w.pathPoints.slice(0, -1).map((C, S) => {
          var N;
          const M = (N = w.pathPoints) == null ? void 0 : N[S + 1];
          if (!M) return null;
          const z = { x: (C.x + M.x) / 2, y: (C.y + M.y) / 2 };
          return /* @__PURE__ */ $("div", { "data-canvas-arrow-segment-handle": S, onPointerDown: (I) => x(I, f, S), title: "드래그해서 직각선 구간 이동", className: "absolute z-50 pointer-events-auto rounded-sm bg-white border-2 border-blue-600", style: { zIndex: t.length + 3, width: 12, height: 12, ...k(z, 12), cursor: C.x === M.x ? "ew-resize" : "ns-resize" } }, `segment-${S}`);
        }) : w.routing === "curved" && /* @__PURE__ */ $("div", { "data-canvas-arrow-bend-handle": !0, onPointerDown: (C) => v(C, f), title: "드래그해서 곡선 휘기", className: "absolute z-50 pointer-events-auto rounded-full bg-white border-2 border-blue-600", style: { zIndex: t.length + 3, width: 10, height: 10, left: (w.start.x + w.end.x) / 2 * r.z - r.x * r.z - 5, top: (w.start.y + w.end.y) / 2 * r.z - r.y * r.z - 10, cursor: "grab" } }),
        ["start", "end"].map((C) => {
          const S = C === "start" ? w.start : w.end;
          return /* @__PURE__ */ $("div", { "data-canvas-arrow-endpoint": C, onPointerDown: (M) => g(M, f, C), title: "드래그해서 끝점 이동 (노드 위에 놓으면 연결)", className: "absolute z-50 pointer-events-auto bg-white border-2 border-blue-600 rounded-full", style: { zIndex: t.length + 3, width: 12, height: 12, ...k(S, 12), cursor: "grab" } }, C);
        })
      ] }, `arrow-handles-${f.id}`);
    }),
    i.filter((f) => f.locked).map((f) => {
      const w = qt(f);
      return /* @__PURE__ */ $("div", { "data-canvas-lock-badge": f.id, title: "잠김", "aria-label": "잠긴 개체", className: "absolute pointer-events-none z-40", style: { zIndex: t.length + 4, left: (w.maxX - r.x) * r.z - 18, top: (w.minY - r.y) * r.z + 2 }, children: /* @__PURE__ */ B("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: m ? "#cbd5e1" : "#475569", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
        /* @__PURE__ */ $("rect", { x: "5", y: "11", width: "14", height: "9", rx: "2", fill: m ? "#1e293b" : "#fff" }),
        /* @__PURE__ */ $("path", { d: "M8 11V7a4 4 0 0 1 8 0v4" })
      ] }) }, `lock-badge-${f.id}`);
    }),
    t.filter(gl).map((f) => {
      var W;
      const w = qt(f), k = f.votes ?? 0, C = ((W = f.comments) == null ? void 0 : W.length) ?? 0, S = f.tags ?? [], M = S.slice(0, 3), z = S.length - M.length, N = m ? at.slate600 : at.white, I = m ? at.white : at.slate600, F = {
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
                children: /* @__PURE__ */ B("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                  /* @__PURE__ */ $("path", { d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" }),
                  /* @__PURE__ */ $("path", { d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" })
                ] })
              }
            ),
            k > 0 && /* @__PURE__ */ B("span", { "data-canvas-votes-badge": "true", className: "flex items-center gap-0.5 rounded-full shrink-0", style: { ...F, padding: "0 7px" }, children: [
              /* @__PURE__ */ B("svg", { width: "11", height: "11", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: [
                /* @__PURE__ */ $("path", { d: "M7 10v12" }),
                /* @__PURE__ */ $("path", { d: "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" })
              ] }),
              k
            ] }),
            C > 0 && /* @__PURE__ */ B("span", { "data-canvas-comments-badge": "true", className: "flex items-center gap-0.5 rounded-full shrink-0", style: { ...F, padding: "0 7px" }, children: [
              /* @__PURE__ */ $("svg", { width: "11", height: "11", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ $("path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z" }) }),
              C
            ] }),
            M.map((_) => /* @__PURE__ */ $("span", { "data-canvas-tag-chip": "true", className: "rounded-full px-1.5 shrink-0", style: F, children: _ }, _)),
            z > 0 && /* @__PURE__ */ B("span", { "data-canvas-tag-more": "true", className: "rounded-full px-1.5 shrink-0", style: F, children: [
              "+",
              z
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
function yl(t, e, n, r, o) {
  var C;
  const i = pt(null), [a, s] = dt({ width: 380, height: 260 });
  we(() => {
    const S = i.current;
    if (!S) return;
    const M = () => {
      const N = Math.max(1, Math.ceil(S.getBoundingClientRect().width)), I = Math.max(1, Math.ceil(S.getBoundingClientRect().height));
      s((F) => F.width === N && F.height === I ? F : { width: N, height: I });
    };
    if (M(), typeof ResizeObserver > "u") return;
    const z = new ResizeObserver(M);
    return z.observe(S), () => z.disconnect();
  }, [t, n, e]);
  const p = a.width, m = a.height, u = e.reduce((S, M) => {
    const z = zt(M);
    return {
      minX: Math.min(S.minX, z.minX),
      minY: Math.min(S.minY, z.minY),
      maxX: Math.max(S.maxX, z.maxX),
      maxY: Math.max(S.maxY, z.maxY)
    };
  }, zt(t)), y = (u.minX - r.x) * r.z, d = (u.minY - r.y) * r.z, v = (u.maxX - r.x) * r.z, x = (u.maxY - r.y) * r.z, b = Math.max(8, o.width - p - 8), h = Math.max(8, o.height - m - 8), c = (S, M) => ({ left: Math.min(Math.max(8, S), b), top: Math.min(Math.max(8, M), h) }), l = [
    c((y + v) / 2 - p / 2, d - m - 12),
    c((y + v) / 2 - p / 2, x + 12),
    c((o.width - p) / 2, 12),
    c(y - p - 12, d + (x - d - m) / 2),
    c(v + 12, d + (x - d - m) / 2)
  ], g = n.map((S) => {
    const M = zt(S);
    return { left: (M.minX - r.x) * r.z, top: (M.minY - r.y) * r.z, right: (M.maxX - r.x) * r.z, bottom: (M.maxY - r.y) * r.z };
  });
  if (t.type === "arrow") {
    const S = he(t, new Map(n.map((I) => [I.id, I])), n), M = S.routing === "orthogonal" && S.pathPoints ? Jr(S.pathPoints) : { x: (S.start.x + S.end.x) / 2, y: (S.start.y + S.end.y) / 2 }, z = 180 * r.z, N = 36 * r.z;
    g.push({
      left: (M.x - r.x) * r.z - z / 2,
      top: (M.y - r.y) * r.z - N / 2,
      right: (M.x - r.x) * r.z + z / 2,
      bottom: (M.y - r.y) * r.z + N / 2
    });
  }
  const f = l[0], w = (S, M) => {
    const z = Math.max(0, Math.min(S.left + p, M.right) - Math.max(S.left, M.left)), N = Math.max(0, Math.min(S.top + m, M.bottom) - Math.max(S.top, M.top));
    return z * N;
  }, k = ((C = l.map((S) => ({
    candidate: S,
    overlap: g.reduce((M, z) => M + w(S, z), 0),
    distance: Math.hypot(S.left - f.left, S.top - f.top)
  })).sort((S, M) => S.overlap - M.overlap || S.distance - M.distance)[0]) == null ? void 0 : C.candidate) ?? f;
  return { inspectorRef: i, position: k };
}
function no(t) {
  var e;
  return t.type === "card" && ((e = t.category) == null ? void 0 : e.toLowerCase()) === "diagram";
}
function bl(t) {
  const e = t.type === "image" ? [] : ["color"];
  return t.type === "arrow" ? e.push("arrow") : t.type !== "image" && t.type !== "draw" && e.push("text"), e.push("arrange"), no(t) && e.push("diagram"), e;
}
function vd(t) {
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
const wl = "#3b82f6";
function Ve(t, e, n) {
  return Math.min(n, Math.max(e, t));
}
function Un(t) {
  return Math.round(Ve(t, 0, 255)).toString(16).padStart(2, "0");
}
function kl(t) {
  const e = t.trim().endsWith("%"), n = Number.parseFloat(t);
  return Number.isFinite(n) ? e ? n * 2.55 : n : 0;
}
function kn(t) {
  var i, a;
  const e = t.trim().toLowerCase(), n = (i = e.match(/^#([0-9a-f]{3,8})$/i)) == null ? void 0 : i[1];
  if (n)
    return n.length === 3 || n.length === 4 ? `#${n.slice(0, 3).split("").map((s) => `${s}${s}`).join("")}` : `#${n.slice(0, 6)}`;
  const r = (a = e.match(/^rgba?\(([^)]+)\)$/)) == null ? void 0 : a[1];
  if (r) {
    const s = r.split(/[,/\s]+/).filter(Boolean).slice(0, 3).map(kl);
    if (s.length === 3) return `#${s.map(Un).join("")}`;
  }
  return {
    black: "#000000",
    blue: "#0000ff",
    green: "#008000",
    red: "#ff0000",
    white: "#ffffff",
    yellow: "#ffff00"
  }[e] ?? wl;
}
function qo(t) {
  const e = kn(t).slice(1), n = Number.parseInt(e.slice(0, 2), 16) / 255, r = Number.parseInt(e.slice(2, 4), 16) / 255, o = Number.parseInt(e.slice(4, 6), 16) / 255, i = Math.max(n, r, o), a = Math.min(n, r, o), s = i - a;
  let p = 0;
  return s !== 0 && (i === n ? p = 60 * ((r - o) / s % 6) : i === r ? p = 60 * ((o - n) / s + 2) : p = 60 * ((n - r) / s + 4)), p < 0 && (p += 360), { hue: p, saturation: i === 0 ? 0 : s / i, value: i };
}
function Zo({ hue: t, saturation: e, value: n }) {
  const r = (t % 360 + 360) % 360, o = n * e, i = o * (1 - Math.abs(r / 60 % 2 - 1)), a = n - o;
  let s = 0, p = 0, m = 0;
  return r < 60 ? [s, p, m] = [o, i, 0] : r < 120 ? [s, p, m] = [i, o, 0] : r < 180 ? [s, p, m] = [0, o, i] : r < 240 ? [s, p, m] = [0, i, o] : r < 300 ? [s, p, m] = [i, 0, o] : [s, p, m] = [o, 0, i], `#${Un((s + a) * 255)}${Un((p + a) * 255)}${Un((m + a) * 255)}`;
}
function Ml(t, e) {
  return Math.abs(t.hue - e.hue) < 0.01 && Math.abs(t.saturation - e.saturation) < 1e-3 && Math.abs(t.value - e.value) < 1e-3;
}
function ua({ value: t, onChange: e }) {
  const [n, r] = dt(() => qo(t)), o = pt(null), i = pt(null), a = pt(null);
  Wt(() => {
    const l = qo(t);
    r((g) => Ml(g, l) ? g : l);
  }, [t]);
  const s = (l) => {
    r(l), e(Zo(l));
  }, p = (l) => {
    var C;
    const g = (C = o.current) == null ? void 0 : C.getBoundingClientRect();
    if (!g) return;
    const f = l.clientX - (g.left + g.width / 2), w = l.clientY - (g.top + g.height / 2), k = Math.atan2(w, f) * 180 / Math.PI + 90;
    s({ ...n, hue: (k + 360) % 360 });
  }, m = (l) => {
    var f;
    const g = (f = i.current) == null ? void 0 : f.getBoundingClientRect();
    g && s({
      ...n,
      saturation: Ve((l.clientX - g.left) / g.width, 0, 1),
      value: Ve(1 - (l.clientY - g.top) / g.height, 0, 1)
    });
  }, u = (l, g) => {
    var f, w;
    g.button !== 0 && g.pointerType !== "touch" || (g.preventDefault(), g.stopPropagation(), a.current = l, (w = (f = g.currentTarget).setPointerCapture) == null || w.call(f, g.pointerId), l === "hue" ? p(g) : m(g));
  }, y = (l) => {
    a.current && (l.preventDefault(), a.current === "hue" ? p(l) : m(l));
  }, d = (l) => {
    var g, f;
    a.current = null;
    try {
      (f = (g = l.currentTarget).releasePointerCapture) == null || f.call(g, l.pointerId);
    } catch {
      return;
    }
  }, v = (n.hue - 90) * Math.PI / 180, x = 53, b = {
    left: 66 + Math.cos(v) * x,
    top: 66 + Math.sin(v) * x
  }, h = Zo({ hue: n.hue, saturation: 1, value: 1 }), c = (l) => s({ ...n, hue: (n.hue + l + 360) % 360 });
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
          const g = l.shiftKey ? 0.1 : 0.02;
          l.key === "ArrowLeft" && (l.preventDefault(), s({ ...n, saturation: Ve(n.saturation - g, 0, 1) })), l.key === "ArrowRight" && (l.preventDefault(), s({ ...n, saturation: Ve(n.saturation + g, 0, 1) })), l.key === "ArrowDown" && (l.preventDefault(), s({ ...n, value: Ve(n.value - g, 0, 1) })), l.key === "ArrowUp" && (l.preventDefault(), s({ ...n, value: Ve(n.value + g, 0, 1) }));
        },
        children: /* @__PURE__ */ $("span", { className: "canvas-color-wheel-sv-marker", style: { left: `${n.saturation * 100}%`, top: `${(1 - n.value) * 100}%` } })
      }
    ),
    /* @__PURE__ */ B("div", { className: "canvas-color-wheel-value", "aria-live": "polite", children: [
      /* @__PURE__ */ $("span", { className: "canvas-color-wheel-preview", style: { background: t }, "aria-hidden": "true" }),
      /* @__PURE__ */ $("span", { children: kn(t).toUpperCase() })
    ] })
  ] });
}
function Sl({ s: t, isDarkMode: e, editing: n, installedFontFamilies: r, patchSelected: o, applyFormat: i, applyList: a, applyCustomFontFamily: s }) {
  const p = oe(t), m = e ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100";
  return /* @__PURE__ */ B(_t, { children: [
    "      ",
    /* @__PURE__ */ B("div", { className: "flex flex-wrap items-center gap-2 pointer-events-none", children: [
      /* @__PURE__ */ $("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "텍스트" }),
      /* @__PURE__ */ B("label", { title: "글씨 색", className: "pointer-events-auto w-8 h-8 rounded-lg border relative overflow-hidden cursor-pointer flex items-center justify-center text-[11px] font-bold shadow-sm", style: { background: De(t), color: at.white, mixBlendMode: "normal" }, children: [
        /* @__PURE__ */ $("span", { "aria-hidden": "true", children: "A" }),
        /* @__PURE__ */ $("input", { "data-canvas-control": "text-color", type: "color", "aria-label": "글씨 색", value: t.textColor ?? De(t), onChange: (u) => o({ textColor: u.target.value }), className: "absolute inset-0 opacity-0 cursor-pointer" })
      ] }),
      /* @__PURE__ */ B("div", { className: `pointer-events-none flex items-center gap-0.5 px-1 rounded-lg border ${e ? "border-slate-700 bg-slate-950/60" : "border-slate-200 bg-slate-50"}`, children: [
        /* @__PURE__ */ $("span", { className: "px-1 text-[10px] font-medium opacity-60", children: "크기" }),
        /* @__PURE__ */ $("button", { type: "button", title: "글씨 작게", "aria-label": "글씨 작게", onClick: () => o({ fontSize: Math.max(8, p - 2) }), className: `pointer-events-auto w-7 h-7 rounded-md flex items-center justify-center ${m}`, children: /* @__PURE__ */ $($i, { className: "w-3.5 h-3.5" }) }),
        /* @__PURE__ */ $("span", { className: "pointer-events-none w-8 text-center text-xs font-semibold tabular-nums", children: p }),
        /* @__PURE__ */ $("button", { type: "button", title: "글씨 크게", "aria-label": "글씨 크게", onClick: () => o({ fontSize: Math.min(96, p + 2) }), className: `pointer-events-auto w-7 h-7 rounded-md flex items-center justify-center ${m}`, children: /* @__PURE__ */ $(Ci, { className: "w-3.5 h-3.5" }) })
      ] }),
      /* @__PURE__ */ B("label", { className: `pointer-events-auto relative flex items-center h-8 rounded-lg border ${e ? "bg-slate-950 border-slate-700" : "bg-white border-slate-200"}`, children: [
        /* @__PURE__ */ $("select", { title: "글꼴", "aria-label": "글꼴", value: t.fontFamily ?? "sans", onChange: (u) => {
          const y = ll(u.target.value);
          o(y === "custom" ? { fontFamily: "custom", customFontFamily: t.customFontFamily } : { fontFamily: y, customFontFamily: void 0 });
        }, className: `h-full min-w-20 appearance-none bg-transparent rounded-lg text-xs font-medium pl-2 pr-7 outline-none ${e ? "text-slate-200" : "text-slate-700"}`, children: el.map((u) => /* @__PURE__ */ $("option", { value: u, className: e ? "bg-slate-900 text-slate-200" : "bg-white text-slate-800", children: ye[u].label }, u)) }),
        /* @__PURE__ */ $(vs, { className: "pointer-events-none absolute right-1.5 w-3.5 h-3.5 opacity-60" })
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
      /* @__PURE__ */ $("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [["left", Ii, "왼쪽 정렬"], ["center", Xi, "가운데 정렬"], ["right", zi, "오른쪽 정렬"]].map(([u, y, d]) => /* @__PURE__ */ $("button", { type: "button", "aria-label": d, title: d, onClick: () => o({ textAlign: u }), className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${re(t) === u ? "bg-blue-600 text-white shadow-sm" : m}`, children: /* @__PURE__ */ $(y, { className: "w-4 h-4" }) }, u)) }),
      n && /* @__PURE__ */ B(_t, { children: [
        /* @__PURE__ */ $("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "목록" }),
        /* @__PURE__ */ $("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [["bullet", ys, "글머리표 목록"], ["dash", null, "대시 목록"], ["number", bs, "번호 목록"]].map(([u, y, d]) => /* @__PURE__ */ $("button", { type: "button", onClick: () => a(u), "aria-label": d, title: d, className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${m}`, children: y ? /* @__PURE__ */ $(y, { className: "w-4 h-4" }) : /* @__PURE__ */ $("span", { className: "text-base leading-none", children: "–" }) }, u)) }),
        /* @__PURE__ */ $("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [{ cmd: "bold", Icon: ws, label: "굵게" }, { cmd: "italic", Icon: ks, label: "기울임" }, { cmd: "underline", Icon: Ms, label: "밑줄" }].map(({ cmd: u, Icon: y, label: d }) => /* @__PURE__ */ $("button", { type: "button", onClick: () => i(u), "aria-label": d, title: d, className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${m}`, children: /* @__PURE__ */ $(y, { className: "w-4 h-4" }) }, u)) })
      ] })
    ] })
  ] });
}
const $l = [2, 4, 6, 8], Jo = Math.PI / 12;
function Cl(t) {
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
      return da(t);
  }
}
function Qo(t) {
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
      return da(t);
  }
}
function da(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function Yr(t) {
  return t.type === "note" || t.type === "card" || t.type === "rect" || t.type === "ellipse" || t.type === "triangle" || t.type === "diamond" || t.type === "hexagon" || t.type === "star";
}
function ti(t) {
  return t.type === "draw" || t.type === "arrow" || t.type === "frame" || t.type === "rect" || t.type === "ellipse" || t.type === "triangle" || t.type === "diamond" || t.type === "hexagon" || t.type === "star";
}
function Il({
  shape: t,
  selection: e,
  selectionActions: n,
  shapes: r,
  camera: o,
  canvasSize: i,
  isDarkMode: a,
  editing: s,
  showPalette: p,
  installedFontFamilies: m,
  setShowPalette: u,
  setActiveColor: y,
  patchSelected: d,
  applyFormat: v,
  applyList: x,
  applyCustomFontFamily: b,
  onClose: h
}) {
  var L;
  const c = a ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100", l = e.length > 1, g = e.some((T) => !!T.groupId), f = t.type === "draw", w = f || ti(t) && !Yr(t) ? "stroke" : Yr(t) ? "fill" : "text", [k, C] = dt(w), [S, M] = dt("");
  we(() => C(w), [w, t.id]);
  const z = k === "text" ? De(t) : k === "stroke" ? t.strokeColor ?? (t.color ? Yt[t.color].border : at.ink) : dn(t);
  we(() => M(kn(z).toUpperCase()), [z]);
  const N = kn(z), I = (T) => {
    d(f || k === "stroke" ? { strokeColor: T } : k === "text" ? { textColor: T } : { fillColor: T });
  }, F = (T) => {
    y(T), d(f || k === "stroke" ? { color: T, strokeColor: void 0 } : k === "text" ? { textColor: Yt[T].text } : { color: T, fillColor: void 0 }), u(!1);
  }, { inspectorRef: W, position: _ } = yl(t, e, r, o, i), j = e.every(Cl), tt = new Set(e.map(Qo)).size === 1 ? Qo(t) : void 0, ft = bl(t), mt = t.type === "image" ? "arrange" : t.type === "arrow" ? "arrow" : ft[0] ?? "color", [rt, st] = dt(mt);
  we(() => {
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
  return /* @__PURE__ */ B("div", { ref: W, "data-canvas-inspector": f ? "draw" : "text", className: `absolute z-40 pointer-events-auto flex flex-col gap-1.5 p-2 rounded-xl border shadow-xl backdrop-blur-sm max-w-[calc(100vw-2rem)] ${a ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-200 text-slate-700"}`, style: { left: _.left, top: _.top }, onPointerDown: (T) => {
    T.stopPropagation();
    const G = T.target instanceof Element ? T.target : null;
    G != null && G.closest("input, select, textarea") || T.preventDefault();
  }, onClick: (T) => T.stopPropagation(), children: [
    l ? /* @__PURE__ */ B("div", { className: "flex items-center gap-1 px-1 text-[11px] font-semibold opacity-70", children: [
      /* @__PURE__ */ B("span", { className: "flex-1", children: [
        e.length,
        "개 선택됨"
      ] }),
      h && /* @__PURE__ */ $("button", { type: "button", title: "설정 닫기", "aria-label": "설정 닫기", onClick: h, className: `w-10 h-10 rounded-lg flex items-center justify-center ${c}`, children: "×" })
    ] }) : /* @__PURE__ */ B("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ $("div", { className: "flex flex-wrap items-center gap-1 pointer-events-auto flex-1", role: "tablist", "aria-label": "선택 개체 도구 그룹", children: ft.map((T) => /* @__PURE__ */ $("button", { type: "button", role: "tab", "aria-selected": rt === T, onClick: () => st(T), className: `h-7 px-2.5 rounded-lg text-[11px] font-semibold transition-colors ${rt === T ? "bg-blue-600 text-white" : c}`, children: ht[T] }, T)) }),
      h && /* @__PURE__ */ $("button", { type: "button", title: "설정 닫기", "aria-label": "설정 닫기", onClick: h, className: `w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${c}`, children: "×" })
    ] }),
    /* @__PURE__ */ B("div", { className: "relative flex items-center gap-1.5 pointer-events-none", style: { display: l || rt === "color" ? void 0 : "none" }, children: [
      /* @__PURE__ */ $("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: f ? "그리기" : "색상" }),
      /* @__PURE__ */ $("button", { type: "button", title: f ? "그리기 무지개 컬러휠" : "무지개 컬러휠", "aria-label": f ? "그리기 무지개 컬러휠" : "무지개 컬러휠", onClick: () => u((T) => !T), className: `pointer-events-auto w-8 h-8 rounded-lg border flex items-center justify-center transition-colors ${a ? "border-slate-700 hover:bg-slate-800" : "border-slate-200 hover:bg-slate-50"}`, children: /* @__PURE__ */ $("span", { className: "canvas-color-wheel-trigger", "aria-hidden": "true", children: /* @__PURE__ */ $("span", { className: "canvas-color-wheel-trigger-dot", style: { background: N } }) }) }),
      p && /* @__PURE__ */ B("div", { "data-canvas-color-popover": !0, className: `pointer-events-auto absolute left-0 top-10 z-50 flex flex-col gap-2 p-2.5 rounded-xl border shadow-xl ${a ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`, children: [
        !f && /* @__PURE__ */ B("div", { className: "canvas-color-targets", role: "tablist", "aria-label": "세부 색상 대상", children: [
          Yr(t) && /* @__PURE__ */ $("button", { type: "button", role: "tab", "aria-selected": k === "fill", onClick: () => C("fill"), className: k === "fill" ? "is-active" : "", children: "배경" }),
          ti(t) && /* @__PURE__ */ $("button", { type: "button", role: "tab", "aria-selected": k === "stroke", onClick: () => C("stroke"), className: k === "stroke" ? "is-active" : "", children: "선" }),
          /* @__PURE__ */ $("button", { type: "button", role: "tab", "aria-selected": k === "text", onClick: () => C("text"), className: k === "text" ? "is-active" : "", children: "글씨" })
        ] }),
        /* @__PURE__ */ $("div", { className: "canvas-color-presets", "aria-label": "기본 색상", children: rr.map((T) => /* @__PURE__ */ $("button", { type: "button", title: Yt[T].label, "aria-label": `색 ${Yt[T].label}`, onClick: () => F(T), className: "canvas-color-preset", style: { background: Yt[T].bg, borderColor: Yt[T].border, outline: t.color === T && !t.fillColor && !t.strokeColor ? `2px solid ${at.blue}` : void 0, outlineOffset: 1 } }, T)) }),
        /* @__PURE__ */ $(ua, { value: z, onChange: I }),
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
              onBlur: () => M(kn(z).toUpperCase()),
              onPointerDown: (T) => T.stopPropagation(),
              className: "canvas-color-hex-input"
            }
          )
        ] })
      ] })
    ] }),
    !l && rt !== "color" && !f && /* @__PURE__ */ B(_t, { children: [
      rt === "text" && /* @__PURE__ */ $(Sl, { s: t, isDarkMode: a, editing: s, installedFontFamilies: m, patchSelected: d, applyFormat: v, applyList: x, applyCustomFontFamily: b }),
      (rt === "arrange" && t.type === "card" || rt === "arrow" && t.type === "arrow") && /* @__PURE__ */ B("div", { className: `flex flex-wrap items-center gap-2 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
        t.type === "card" && /* @__PURE__ */ B(_t, { children: [
          /* @__PURE__ */ $("div", { className: `w-px h-6 ${a ? "bg-slate-700" : "bg-slate-200"}` }),
          /* @__PURE__ */ $("input", { type: "text", title: "카드 Type", "aria-label": "카드 Type", value: t.category ?? "", placeholder: "TYPE", onPointerDown: (T) => T.stopPropagation(), onChange: (T) => d({ category: T.target.value.toUpperCase() }), className: `h-7 w-24 rounded text-[11px] px-1.5 border uppercase ${a ? "bg-slate-950 border-slate-700 text-slate-200" : "bg-white border-slate-200 text-slate-700"}` })
        ] }),
        t.type === "arrow" && /* @__PURE__ */ B("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ B("div", { className: "flex items-center gap-1", children: [
            V("경로"),
            D("직선", (t.routing ?? "straight") === "straight", () => d({ routing: "straight", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직선"),
            D("직각", t.routing === "orthogonal", () => d({ routing: "orthogonal", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직각: 자동으로 장애물 회피"),
            D("곡선", (t.routing ?? "") === "curved", () => d({ routing: "curved", bend: t.bend || 60, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "곡선"),
            xt && D("자동", !1, () => d({ routing: "orthogonal", orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직각 경로를 자동으로 다시 계산")
          ] }),
          /* @__PURE__ */ B("div", { className: "flex items-center gap-1", children: [
            V("선"),
            D("—", (t.strokeStyle ?? "solid") === "solid", () => d({ strokeStyle: "solid" }), "실선"),
            D("- -", t.strokeStyle === "dashed", () => d({ strokeStyle: "dashed" }), "파선"),
            D("···", t.strokeStyle === "dotted", () => d({ strokeStyle: "dotted" }), "점선")
          ] }),
          /* @__PURE__ */ B("div", { className: "flex items-center gap-1", children: [
            V("시작"),
            D(A === "none" ? "○" : A === "dot" ? "●" : "◀", A !== "none", () => d({ arrowStart: A === "none" ? "arrow" : A === "arrow" ? "dot" : "none" }), "시작점 표식", `시작점 표식: ${A === "none" ? "없음" : A === "dot" ? "점" : "화살표"}`)
          ] }),
          /* @__PURE__ */ B("div", { className: "flex items-center gap-1", children: [
            V("끝"),
            D(R === "none" ? "○" : R === "dot" ? "●" : "▶", R !== "none", () => d({ arrowEnd: R === "arrow" ? "dot" : R === "dot" ? "none" : "arrow" }), "끝점 표식", `끝점 표식: ${R === "none" ? "없음" : R === "dot" ? "점" : "화살표"}`)
          ] })
        ] })
      ] }),
      rt === "diagram" && /* @__PURE__ */ $("div", { className: `pt-1.5 border-t text-[11px] opacity-70 ${a ? "border-slate-700" : "border-slate-100"}`, children: "Mermaid 소스는 오른쪽 Diagram 편집기에서 수정할 수 있습니다." })
    ] }),
    (l || rt === "arrange") && /* @__PURE__ */ B("div", { className: "flex flex-wrap items-center gap-1 pointer-events-auto", children: [
      Z(Cs, "맨 앞으로", () => n.reorderSelected("front"), !0),
      Z(Ei, "앞으로", () => n.reorderSelected("forward"), !0),
      Z(Li, "뒤로", () => n.reorderSelected("backward"), !0),
      Z(Is, "맨 뒤로", () => n.reorderSelected("back"), !0)
    ] }),
    j && (l || rt === "color" || rt === "arrow") && /* @__PURE__ */ B("div", { className: `flex flex-wrap items-center gap-1 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
      V("굵기"),
      $l.map((T) => /* @__PURE__ */ $(Q.Fragment, { children: D(String(T), tt === T, () => d({ strokeWidth: T }), `굵기 ${T}`) }, T))
    ] }),
    /* @__PURE__ */ B("div", { className: `canvas-selection-actions flex flex-wrap items-center gap-1 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
      V("선택", "canvas-selection-label"),
      /* @__PURE__ */ B("div", { className: "canvas-selection-action-buttons flex flex-wrap items-center gap-1 pointer-events-auto", children: [
        Z(Yi, "그룹 (Ctrl+G)", n.group, l),
        Z(Ss, "그룹 해제 (Ctrl+Shift+G)", n.ungroup, g),
        Z($s, "복사 (Ctrl+C)", n.copySelected, !0),
        Z(Xs, "붙여넣기 (Ctrl+V)", () => {
          n.pasteClipboard();
        }, !0),
        Z(Or, "복제", n.duplicateSelected, !0),
        Z(Ni, "잠금/잠금 해제 (⇧⌘L)", n.toggleLocked, !0),
        Z(zs, "왼쪽으로 15도 회전", () => n.rotateSelected(-Jo), !0),
        Z(Ti, "오른쪽으로 15도 회전", () => n.rotateSelected(Jo), !0),
        Z(Ys, "회전 초기화", () => n.rotateSelected(0), !0),
        Z(Pi, "삭제 (Delete)", n.deleteSelected, !0, !0)
      ] })
    ] })
  ] });
}
const Xl = [2, 4, 6, 8], zl = ["small", "medium", "large"], ei = { small: "작게", medium: "보통", large: "크게" }, _n = 28, Ut = 36, Yl = [
  { tool: "draw", label: "펜", Icon: Ps },
  { tool: "highlighter", label: "형광펜", Icon: Es },
  { tool: "eraser", label: "지우개", Icon: Ls },
  { tool: "lasso", label: "올가미 선택", Icon: Ts }
], ha = "chois_canvas_strip_layout", ni = { orientation: "horizontal", position: null };
function Nl() {
  try {
    const t = typeof window > "u" ? null : window.localStorage.getItem(ha);
    if (!t) return ni;
    const e = JSON.parse(t), n = e.orientation === "vertical" ? "vertical" : "horizontal", r = e.position && Number.isFinite(e.position.x) && Number.isFinite(e.position.y) ? { x: e.position.x, y: e.position.y } : null;
    return { orientation: n, position: r };
  } catch {
    return ni;
  }
}
function ri(t) {
  try {
    typeof window < "u" && window.localStorage.setItem(ha, JSON.stringify(t));
  } catch {
  }
}
function Nr(t, e, n) {
  return {
    x: Math.round(Math.min(Math.max(8, t.x), Math.max(8, n.width - e.width - 8))),
    y: Math.round(Math.min(Math.max(8, t.y), Math.max(8, n.height - e.height - 8)))
  };
}
function Pl(t) {
  return t === "draw" || t === "highlighter" || t === "eraser" || t === "lasso";
}
function jr(t, e) {
  return { boxShadow: `0 0 0 2px ${e ? "#0f172a" : "#ffffff"}, 0 0 0 4px ${t}` };
}
function El({
  tool: t,
  activeColor: e,
  customColor: n,
  onSelectCustomColor: r,
  drawStrokeWidth: o,
  drawInkStyle: i,
  objectSnapEnabled: a,
  onSelectInkStyle: s,
  onSelectObjectSnap: p,
  isDarkMode: m,
  onSelectColor: u,
  onSelectStrokeWidth: y,
  onSelectTool: d,
  eraserSettings: v,
  onSelectEraserSettings: x,
  holdToShape: b,
  onSelectHoldToShape: h
}) {
  const [c, l] = dt(null), [g, f] = dt(Nl), w = pt(null), k = pt(null), C = Pl(t), S = g.orientation === "vertical", M = (L) => {
    f(L), ri(L);
  }, z = () => {
    const L = w.current, T = (L == null ? void 0 : L.offsetParent) ?? (L == null ? void 0 : L.parentElement);
    return !L || !T ? null : { wrapper: L.getBoundingClientRect(), container: T.getBoundingClientRect() };
  };
  we(() => {
    if (!C || !g.position) return;
    const L = z();
    if (!L || L.container.width === 0) return;
    const T = Nr(g.position, L.wrapper, L.container);
    (T.x !== g.position.x || T.y !== g.position.y) && M({ ...g, position: T });
  });
  const N = (L) => {
    const T = z();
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
    const G = z();
    if (!G) return;
    const Y = Nr(
      { x: T.originX + L.clientX - T.startX, y: T.originY + L.clientY - T.startY },
      G.wrapper,
      G.container
    );
    f((H) => ({ ...H, position: Y }));
  }, F = (L) => {
    !k.current || k.current.pointerId !== L.pointerId || (k.current = null, f((T) => (ri(T), T)));
  }, W = (L) => {
    const T = L.shiftKey ? 64 : 16, G = { ArrowLeft: [-T, 0], ArrowRight: [T, 0], ArrowUp: [0, -T], ArrowDown: [0, T] }[L.key];
    if (L.key === "Home") {
      L.preventDefault(), M({ ...g, position: null });
      return;
    }
    if (!G) return;
    const Y = z();
    if (!Y) return;
    L.preventDefault();
    const H = g.position ?? { x: Y.wrapper.left - Y.container.left, y: Y.wrapper.top - Y.container.top };
    M({ ...g, position: Nr({ x: H.x + G[0], y: H.y + G[1] }, Y.wrapper, Y.container) });
  };
  if (!C) return null;
  const _ = g.position ? g.position.x > (typeof window > "u" ? 0 : window.innerWidth / 2) : !0, j = t === "draw" || t === "highlighter", X = t === "eraser", tt = n ?? Yt[e].border, ft = t === "highlighter", mt = j ? c : null, rt = (L) => l((T) => T === L ? null : L), st = m ? "bg-slate-900/90 border-slate-700 text-slate-200 shadow-slate-950/40" : "bg-white/90 border-slate-200 text-slate-700 shadow-slate-300/40", xt = m ? "hover:bg-slate-800 text-slate-300" : "hover:bg-slate-100 text-slate-700", A = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500", R = /* @__PURE__ */ $(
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
  ), ht = ft ? "형광펜 설정" : X ? "지우개 설정" : t === "lasso" ? "올가미 선택" : "펜 설정";
  return /* @__PURE__ */ B(
    "div",
    {
      ref: w,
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
            "aria-label": ht,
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
                  onDoubleClick: () => M({ ...g, position: null }),
                  onKeyDown: W,
                  className: `rounded-lg flex items-center justify-center ${A} ${xt}`,
                  style: { width: S ? Ut : 22, height: S ? 22 : Ut, flex: "none", cursor: "grab", touchAction: "none" },
                  children: /* @__PURE__ */ $(Ns, { className: "w-4 h-4", "aria-hidden": "true", style: S ? { transform: "rotate(90deg)" } : void 0 })
                }
              ) }),
              d && /* @__PURE__ */ B(_t, { children: [
                /* @__PURE__ */ $("div", { role: "radiogroup", "aria-label": "필기 도구", style: D(2, 2), children: Yl.map(({ tool: L, label: T, Icon: G }) => {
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
              j && /* @__PURE__ */ B(_t, { children: [
                /* @__PURE__ */ B("div", { role: "radiogroup", "aria-label": "펜 색상 선택", style: D(6, 3, 4), children: [
                  rr.map((L) => {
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
                          width: _n,
                          height: _n,
                          flex: "none",
                          backgroundColor: T.border,
                          border: `1px solid ${T.border}`,
                          ...G ? jr(T.border, m) : {}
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
                        width: _n,
                        height: _n,
                        flex: "none",
                        background: "conic-gradient(#ef4444, #f59e0b, #eab308, #22c55e, #06b6d4, #3b82f6, #8b5cf6, #ec4899, #ef4444)",
                        ...n ? jr(n, m) : {}
                      },
                      children: n && /* @__PURE__ */ $("span", { className: "absolute rounded-full border-2 border-white", style: { inset: 5, background: n } })
                    }
                  )
                ] }),
                R,
                /* @__PURE__ */ $("div", { role: "group", "aria-label": "두께", style: D(2, 2), children: Xl.map((L) => {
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
                    children: /* @__PURE__ */ $(Ds, { className: "w-4 h-4", "aria-hidden": "true" })
                  }
                )
              ] }),
              X && v && x && /* @__PURE__ */ B(_t, { children: [
                /* @__PURE__ */ $("div", { role: "radiogroup", "aria-label": "지우개 크기", style: D(2, 1), children: zl.map((L) => {
                  const T = v.size === L, G = Math.round(eo[L] * 0.8);
                  return /* @__PURE__ */ $(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": T,
                      "aria-label": `지우개 ${ei[L]}`,
                      title: `지우개 ${ei[L]}`,
                      onClick: () => x({ size: L }),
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
                  () => x({ inkOnly: !v.inkOnly }),
                  "켜면 메모지·도형·이미지는 지우지 않고 손글씨만 지웁니다"
                ),
                Z(
                  "획 전체",
                  v.wholeStroke,
                  () => x({ wholeStroke: !v.wholeStroke }),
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
                    l(null), M({ ...g, orientation: S ? "horizontal" : "vertical" });
                  },
                  className: `rounded-lg flex items-center justify-center ${A} ${xt}`,
                  style: { width: Ut, height: Ut, flex: "none" },
                  children: /* @__PURE__ */ $(Ti, { className: "w-4 h-4", "aria-hidden": "true" })
                }
              )
            ]
          }
        ),
        mt && /* @__PURE__ */ B(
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
              mt === "wheel" && r && /* @__PURE__ */ $(ua, { value: tt, onChange: r }),
              mt === "settings" && /* @__PURE__ */ B(_t, { children: [
                /* @__PURE__ */ B("div", { role: "group", "aria-label": "새 획 보정", style: { display: "flex", gap: 2 }, children: [
                  Z("보정 끔", i === "raw", () => s("raw"), "새로 그리는 획에 적용 · Apple Pencil 필압 반영"),
                  Z("보정 켬", i === "smoothed", () => s("smoothed"), "새로 그리는 획에 적용")
                ] }),
                h && /* @__PURE__ */ B(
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
                /* @__PURE__ */ B(
                  "button",
                  {
                    type: "button",
                    "aria-label": "개체 정렬",
                    "aria-pressed": a,
                    title: "개체 이동 시 주변 개체에 자동 정렬",
                    className: `rounded-lg px-2 py-1 text-xs font-semibold ${A} ${xt}`,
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
const Ll = {
  note: !0,
  card: !0,
  text: !0,
  rect: !0,
  ellipse: !0,
  triangle: !0,
  diamond: !0,
  hexagon: !0,
  star: !0
}, Tl = 80, fa = 0.5;
function sr(t) {
  return Ll[t] === !0;
}
function Jn(t) {
  return {
    minX: Math.min(t.x, t.x + t.w),
    minY: Math.min(t.y, t.y + t.h),
    maxX: Math.max(t.x, t.x + t.w),
    maxY: Math.max(t.y, t.y + t.h)
  };
}
function Dl(t, e) {
  const n = new Map(t.map((o) => [o.id, o])), r = [];
  for (const o of t) {
    if (o.type !== "arrow" || o.fromId !== e || typeof o.toId != "string" || o.toId === e) continue;
    const i = n.get(o.toId);
    i && sr(i.type) && !r.includes(i) && r.push(i);
  }
  return r;
}
function Fl(t, e) {
  const n = new Map(t.map((r) => [r.id, r]));
  for (const r of t) {
    if (r.type !== "arrow" || r.toId !== e || typeof r.fromId != "string" || r.fromId === e) continue;
    const o = n.get(r.fromId);
    if (o && sr(o.type)) return o;
  }
  return null;
}
function ma(t, e, n, r) {
  const o = t.filter((a) => a.type !== "arrow" && a.type !== "draw").map(Jn);
  let i = e.y;
  for (let a = 0; a <= o.length; a++) {
    const s = o.find((p) => e.x < p.maxX && e.x + n.w > p.minX && i < p.maxY + r && i + n.h > p.minY - r);
    if (!s) break;
    i = s.maxY + r;
  }
  return { x: e.x, y: i };
}
function pa(t, e, n) {
  const r = Jn(e), o = n ?? { w: r.maxX - r.minX, h: r.maxY - r.minY }, i = o.h * fa, a = r.maxX + Tl, s = Dl(t, e.id).map(Jn), p = s.length === 0 ? r.minY : Math.max(...s.map((m) => m.maxY)) + i;
  return ma(t, { x: a, y: p }, o, i);
}
function Ol(t, e) {
  const n = Jn(e), r = { w: n.maxX - n.minX, h: n.maxY - n.minY }, o = Fl(t, e.id);
  if (o) return { placement: pa(t, o, r), parent: o };
  const i = r.h * fa;
  return { placement: ma(t, { x: n.minX, y: n.maxY + i }, r, i), parent: null };
}
function ro(t, e, n) {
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
function cr(t, e, n) {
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
function Al(t, e, n) {
  const r = ro(e, pa(t, e), n());
  return { additions: [r, cr(e.id, r.id, n())], nodeId: r.id };
}
function Wl(t, e, n) {
  const { placement: r, parent: o } = Ol(t, e), i = ro(e, r, n());
  return { additions: o ? [i, cr(o.id, i.id, n())] : [i], nodeId: i.id };
}
const oi = 12, Re = 8;
function _l(t, e, n) {
  const r = (t.minX + t.maxX) / 2, o = t.minY - oi - n.height, i = o >= Re ? "above" : "below", a = i === "above" ? o : t.maxY + oi, s = Math.max(Re, e.width - n.width - Re), p = Math.max(Re, e.height - n.height - Re);
  return {
    placement: i,
    left: Math.min(Math.max(Re, r - n.width / 2), s),
    top: Math.min(Math.max(Re, a), p)
  };
}
function Hl(t, e) {
  let n = "";
  for (const r of t) {
    if (n.length + r.length > e) break;
    n += r;
  }
  return n;
}
const Kl = [2, 4, 6, 8], Bl = {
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
function jl(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function ii(t) {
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
      return jl(t);
  }
}
const ai = [
  { mode: "left", Icon: Fs, label: "왼쪽 맞춤" },
  { mode: "center", Icon: Di, label: "가운데 맞춤" },
  { mode: "right", Icon: Os, label: "오른쪽 맞춤" },
  { mode: "top", Icon: As, label: "위쪽 맞춤" },
  { mode: "middle", Icon: Ws, label: "중간 맞춤" },
  { mode: "bottom", Icon: _s, label: "아래쪽 맞춤" }
], Rl = [
  { mode: "horizontal", Icon: Hs, label: "가로 간격 같게" },
  { mode: "vertical", Icon: Ks, label: "세로 간격 같게" }
];
function Ul({
  selection: t,
  selectionActions: e,
  camera: n,
  canvasSize: r,
  isDarkMode: o,
  setActiveColor: i,
  patchSelected: a,
  onOpenInspector: s,
  onConvertInk: p,
  convertingInk: m,
  onSaveImage: u,
  savingImage: y,
  onCopyImage: d,
  addMindMapChild: v,
  addMindMapSibling: x,
  currentUserName: b
}) {
  var mn, jt, Tt;
  const h = pt(null), [c, l] = dt({ width: 320, height: 44 });
  we(() => {
    const P = h.current;
    if (!P) return;
    const ot = () => {
      const te = P.getBoundingClientRect(), ue = Math.max(1, Math.ceil(te.width)), Ce = Math.max(1, Math.ceil(te.height));
      l((Ke) => Ke.width === ue && Ke.height === Ce ? Ke : { width: ue, height: Ce });
    };
    if (ot(), typeof ResizeObserver > "u") return;
    const bt = new ResizeObserver(ot);
    return bt.observe(P), () => bt.disconnect();
  }, [t]);
  const g = t.every((P) => !!P.locked), f = t.every((P) => P.type === "draw"), w = t.length === 1 ? t[0] : null, k = t.length > 1, C = t.filter((P) => !P.locked), S = C.length >= 2, M = new Set(C.map((P) => P.groupId ?? P.id)).size >= 3, z = w !== null && Bl[w.type] === !0, N = w !== null && !w.locked && sr(w.type), I = w !== null && !w.locked && w.type !== "draw" && w.type !== "arrow" ? w : null, F = t.every(ii), W = t.reduce(
    (P, ot) => {
      const bt = zt(ot);
      return {
        minX: Math.min(P.minX, bt.minX),
        minY: Math.min(P.minY, bt.minY),
        maxX: Math.max(P.maxX, bt.maxX),
        maxY: Math.max(P.maxY, bt.maxY)
      };
    },
    zt(t[0])
  ), _ = {
    minX: (W.minX - n.x) * n.z,
    minY: (W.minY - n.y) * n.z,
    maxX: (W.maxX - n.x) * n.z,
    maxY: (W.maxY - n.y) * n.z
  }, j = _l(_, r, c), [X, tt] = dt(!1), [ft, mt] = dt(!1), [rt, st] = dt(null), [xt, A] = dt(""), [R, D] = dt(null), [V, Z] = dt(""), [ht, L] = dt(""), [T, G] = dt(null), Y = t.map((P) => P.id).join("\0");
  we(() => {
    tt(!1), mt(!1), st(null), Z(""), L(""), A(""), D(null), G(null);
  }, [Y]);
  const H = (P) => {
    P === "link" && (A((I == null ? void 0 : I.link) ?? ""), D(null)), G(null), st((ot) => ot === P ? null : P);
  }, et = (P) => P.key === "Enter" && !P.nativeEvent.isComposing && P.keyCode !== 229, nt = () => {
    try {
      const P = zo(xt);
      a({ link: P }), D(null), st(null);
    } catch {
      D("http 또는 https 주소만 저장할 수 있어요.");
    }
  }, Ct = () => {
    const P = I == null ? void 0 : I.link;
    if (!P) return;
    let ot;
    try {
      ot = zo(P);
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
          author: b ? Hl(b, ne.commentAuthorLength) : void 0
        }]
      }), L("");
    }
  }, lt = (P) => {
    const ot = ((I == null ? void 0 : I.comments) ?? []).filter((bt) => bt.id !== P);
    a({ comments: ot.length > 0 ? ot : void 0 });
  }, Ft = (P) => {
    const ot = new Date(P);
    if (Number.isNaN(ot.getTime())) return P;
    const bt = String(ot.getMonth() + 1).padStart(2, "0"), te = String(ot.getDate()).padStart(2, "0"), ue = String(ot.getHours()).padStart(2, "0"), Ce = String(ot.getMinutes()).padStart(2, "0");
    return `${bt}.${te} ${ue}:${Ce}`;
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
  ), Mt = (P, ot, bt, te = !1, ue = !1) => /* @__PURE__ */ $(
    "button",
    {
      type: "button",
      title: ot,
      "aria-label": ot,
      disabled: ue,
      onClick: bt,
      className: `h-10 min-w-10 px-2 rounded-lg text-[11px] font-bold transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${te ? "bg-blue-600 text-white" : Ot}`,
      children: P
    },
    `${ot}-${P}`
  ), Zt = (P) => {
    i(P), a(f ? { color: P, strokeColor: void 0 } : { color: P, fillColor: void 0 }), tt(!1);
  }, ie = new Set(t.map((P) => (f ? P.strokeColor : P.fillColor) ? null : P.color ?? null)), q = ie.size === 1 ? [...ie][0] : null, J = f ? In(t[0]) : dn(t[0]), St = w ? oe(w) : 14, It = (w == null ? void 0 : w.type) === "arrow" ? w : null, Lt = It ? It.arrowStart ?? "none" : "none", Bt = It ? It.arrowEnd ?? "arrow" : "arrow", Ht = (It == null ? void 0 : It.routing) ?? "straight", Se = new Set(t.filter(ii).map((P) => P.strokeWidth)), Xt = Se.size === 1 ? [...Se][0] : void 0, Jt = /* @__PURE__ */ B("div", { className: "relative", children: [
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
    X && !g && /* @__PURE__ */ $(
      "div",
      {
        "data-canvas-color-popover": !0,
        className: `absolute left-0 z-50 p-2 rounded-xl border shadow-xl ${o ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`,
        style: { top: j.placement === "above" ? "100%" : void 0, bottom: j.placement === "below" ? "100%" : void 0 },
        children: /* @__PURE__ */ $("div", { className: "canvas-color-presets", "aria-label": "기본 색상", style: { width: 180 }, children: rr.map((P) => {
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
                ...ot ? jr(Yt[P].border, o) : {}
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
        onClick: () => mt((P) => !P),
        className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${Ot}`,
        children: /* @__PURE__ */ $(Di, { className: "w-4 h-4" })
      }
    ),
    ft && /* @__PURE__ */ $(
      "div",
      {
        "data-canvas-align-popover": !0,
        className: `absolute left-0 z-50 p-2 rounded-xl border shadow-xl ${o ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`,
        style: { top: j.placement === "above" ? "100%" : void 0, bottom: j.placement === "below" ? "100%" : void 0 },
        children: /* @__PURE__ */ B("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: [
          /* @__PURE__ */ $("div", { style: { display: "flex", gap: 4 }, children: ai.slice(0, 3).map(({ mode: P, Icon: ot, label: bt }) => /* @__PURE__ */ $(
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
          /* @__PURE__ */ $("div", { style: { display: "flex", gap: 4 }, children: ai.slice(3).map(({ mode: P, Icon: ot, label: bt }) => /* @__PURE__ */ $(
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
          /* @__PURE__ */ $("div", { style: { display: "flex", gap: 4 }, children: Rl.map(({ mode: P, Icon: ot, label: bt }) => /* @__PURE__ */ $(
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
  ] }), ae = F && /* @__PURE__ */ $(_t, { children: Kl.map((P) => Mt(
    String(P),
    `굵기 ${P}`,
    () => a({ strokeWidth: P }),
    Xt === P,
    g
  )) }), Xe = `absolute z-50 p-2 rounded-xl border shadow-xl ${o ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`, ze = (P) => ({
    top: j.placement === "above" ? "100%" : void 0,
    bottom: j.placement === "below" ? "100%" : void 0,
    ...P === "right" ? { right: 0 } : { left: 0 }
  }), fe = (P) => {
    P.key === "Escape" && (P.stopPropagation(), st(null));
  }, $e = {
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
  }, _e = I && /* @__PURE__ */ B("div", { className: "relative", children: [
    kt("링크", () => H("link"), Bs),
    rt === "link" && /* @__PURE__ */ B("div", { "data-canvas-link-popover": !0, role: "dialog", "aria-label": "링크", className: `${Xe} w-56`, style: ze("left"), onKeyDown: fe, children: [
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
          style: $e
        }
      ),
      R && /* @__PURE__ */ $("div", { role: "alert", className: "text-[11px] text-rose-500 mt-1", children: R }),
      /* @__PURE__ */ B("div", { className: "flex gap-1 mt-2", children: [
        /* @__PURE__ */ $("button", { "data-canvas-link-save": !0, type: "button", onClick: nt, style: Qt, children: "저장" }),
        /* @__PURE__ */ $("button", { "data-canvas-link-open": !0, type: "button", disabled: !I.link, onClick: Ct, style: { ...Qt, opacity: I.link ? 1 : 0.4 }, children: "열기" }),
        /* @__PURE__ */ $("button", { "data-canvas-link-delete": !0, type: "button", disabled: !I.link, onClick: () => {
          a({ link: void 0 }), st(null);
        }, style: { ...Qt, opacity: I.link ? 1 : 0.4 }, children: "삭제" })
      ] })
    ] })
  ] }), Je = I && /* @__PURE__ */ B("div", { className: "relative", children: [
    kt("태그", () => H("tags"), js),
    rt === "tags" && /* @__PURE__ */ B("div", { "data-canvas-tags-popover": !0, role: "dialog", "aria-label": "태그", className: `${Xe} w-56`, style: ze("left"), onKeyDown: fe, children: [
      (((mn = I.tags) == null ? void 0 : mn.length) ?? 0) > 0 && /* @__PURE__ */ $("div", { className: "flex flex-wrap gap-1 mb-2", children: I.tags.map((P) => /* @__PURE__ */ B("span", { className: "flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px]", style: { background: o ? "#334155" : "#e2e8f0", color: o ? "#e2e8f0" : "#0f172a" }, children: [
        P,
        /* @__PURE__ */ $("button", { type: "button", "aria-label": `${P} 태그 삭제`, onClick: () => Et(P), className: "flex items-center justify-center", style: { cursor: "pointer" }, children: /* @__PURE__ */ $(Fi, { className: "w-3 h-3" }) })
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
          style: $e
        }
      ),
      T && /* @__PURE__ */ $("div", { role: "status", className: "text-[11px] text-rose-500 mt-1", children: T })
    ] })
  ] }), me = I && /* @__PURE__ */ B("div", { className: "relative", children: [
    kt("투표", () => H("votes"), Rs),
    rt === "votes" && /* @__PURE__ */ B("div", { "data-canvas-votes-popover": !0, role: "dialog", "aria-label": "투표", className: `${Xe} flex items-center gap-2`, style: ze("right"), onKeyDown: fe, children: [
      /* @__PURE__ */ $("button", { "data-canvas-vote-minus": !0, type: "button", "aria-label": "투표 줄이기", onClick: () => {
        (I.votes ?? 0) > 0 && a({ votes: (I.votes ?? 0) - 1 });
      }, style: Qt, children: /* @__PURE__ */ $($i, { className: "w-4 h-4" }) }),
      /* @__PURE__ */ $("span", { "data-canvas-votes-count": "true", role: "status", "aria-live": "polite", "aria-label": `투표 ${I.votes ?? 0}표`, className: "min-w-6 text-center text-sm font-bold tabular-nums", children: I.votes ?? 0 }),
      /* @__PURE__ */ $("button", { "data-canvas-vote-plus": !0, type: "button", "aria-label": "투표 늘리기", onClick: () => {
        (I.votes ?? 0) < ne.votes && a({ votes: (I.votes ?? 0) + 1 });
      }, style: Qt, children: /* @__PURE__ */ $(Ci, { className: "w-4 h-4" }) })
    ] })
  ] }), He = I && /* @__PURE__ */ B("div", { className: "relative", children: [
    kt("댓글", () => H("comments"), Us),
    rt === "comments" && /* @__PURE__ */ B("div", { "data-canvas-comments-popover": !0, role: "dialog", "aria-label": "댓글", className: `${Xe} w-64`, style: ze("right"), onKeyDown: fe, children: [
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
            value: ht,
            placeholder: "댓글 입력",
            "aria-label": "댓글 입력",
            onChange: (P) => L(P.target.value),
            onKeyDown: (P) => {
              et(P) && $t();
            },
            style: $e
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
      children: g ? /* @__PURE__ */ B(_t, { children: [
        kt("잠금 해제", e.toggleLocked, Io),
        Jt,
        kt("복제", () => {
        }, Or, { disabled: !0 }),
        kt("자세한 설정", () => {
        }, Xo, { disabled: !0 })
      ] }) : /* @__PURE__ */ B(_t, { children: [
        Jt,
        Vt,
        z && /* @__PURE__ */ B(_t, { children: [
          Mt("−", "글씨 작게", () => a({ fontSize: Math.max(8, St - 2) })),
          /* @__PURE__ */ $("span", { className: "w-8 text-center text-xs font-semibold tabular-nums", children: St }),
          Mt("＋", "글씨 크게", () => a({ fontSize: Math.min(96, St + 2) })),
          [
            ["left", Ii, "왼쪽 정렬"],
            ["center", Xi, "가운데 정렬"],
            ["right", zi, "오른쪽 정렬"]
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
        N && /* @__PURE__ */ B(_t, { children: [
          kt("하위 가지 추가 (Alt+→)", v, Gs),
          kt("같은 단계 추가 (Alt+↓)", x, Vs)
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
          _e,
          Je,
          me,
          He
        ] }),
        p && t.length > 0 && t.every((P) => P.type === "draw") && kt(m ? "글자로 변환 중…" : "글자로 변환", p, qs, { disabled: m }),
        kt(g ? "잠금 해제" : "잠금", e.toggleLocked, g ? Io : Ni),
        kt("복제", e.duplicateSelected, Or),
        u && kt(y ? "이미지 만드는 중…" : "이미지로 저장", u, Zs, { disabled: y }),
        d && kt("이미지로 복사", d, Js),
        kt("앞으로", () => e.reorderSelected("forward"), Ei),
        kt("뒤로", () => e.reorderSelected("backward"), Li),
        k && kt("그룹", e.group, Yi),
        /* @__PURE__ */ $(
          "button",
          {
            type: "button",
            title: "삭제",
            "aria-label": "삭제",
            "data-canvas-floating-delete": "true",
            onClick: e.deleteSelected,
            className: "w-10 h-10 rounded-lg flex items-center justify-center transition-colors text-rose-500 hover:bg-rose-500/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600",
            children: /* @__PURE__ */ $(Pi, { className: "w-4 h-4" })
          }
        ),
        kt("자세한 설정", s, Xo)
      ] })
    }
  );
}
function Gl({ isDarkMode: t, onExit: e }) {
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
        /* @__PURE__ */ $(Qs, { "aria-hidden": "true", className: "h-4 w-4" }),
        /* @__PURE__ */ $("span", { children: "펜 모드 종료" })
      ]
    }
  );
}
function Pr(t) {
  const e = t.closest("[data-canvas-board-id]");
  return (e == null ? void 0 : e.getAttribute("data-canvas-pen-mode")) === "true" || ["draw", "highlighter", "eraser"].includes((e == null ? void 0 : e.getAttribute("data-canvas-active-tool")) ?? "");
}
function Vl({ category: t, onCommit: e }) {
  const [n, r] = dt(!1), o = pt(null);
  return Wt(() => {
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
        i.pointerType === "pen" || Pr(i.currentTarget) || i.stopPropagation();
      },
      onDoubleClick: (i) => i.stopPropagation(),
      onClick: (i) => {
        n || Pr(i.currentTarget) || r(!0);
      },
      onBlur: (i) => {
        if (!n) return;
        const a = (i.currentTarget.textContent || "").replace(/^\[\s*|\s*\]$/g, "").trim();
        e(a.toUpperCase() || "ENTITY"), r(!1);
      },
      onKeyDown: (i) => {
        !n && (i.key === "Enter" || i.key === " ") ? (i.preventDefault(), i.stopPropagation(), Pr(i.currentTarget) || r(!0)) : n && i.key === "Enter" && (i.preventDefault(), i.stopPropagation(), i.currentTarget.blur());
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
function ql({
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
      onDoubleClick: (x) => x.stopPropagation(),
      onKeyDown: i,
      className: `${m} ${d}`,
      style: v
    },
    "canvas-editor"
  );
  return { renderEditor: u, renderShapeBody: (d) => {
    const v = Yt[d.color ?? "blue"], x = e === d.id, b = or(d);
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
              children: x ? u("", { fontSize: 13 / t.z }) : fn(d) || "프레임"
            }
          )
        }
      );
    }
    if (d.type === "note") {
      const k = la(d);
      return /* @__PURE__ */ $(
        "div",
        {
          className: "w-full h-full flex items-center p-3",
          style: {
            background: dn(d),
            color: v.text,
            borderRadius: 2,
            boxShadow: `0 ${3 / t.z}px ${10 / t.z}px rgba(15,23,42,0.18)`
          },
          children: x ? u("font-medium", { color: De(d), fontSize: k, fontFamily: Gt(d), textAlign: re(d) }) : b ? /* @__PURE__ */ $("div", { "data-canvas-text-view": !0, className: "canvas-rich-text w-full font-medium whitespace-pre-wrap break-words overflow-hidden", style: { maxHeight: "100%", color: De(d), fontSize: k, fontFamily: Gt(d), textAlign: re(d) }, dangerouslySetInnerHTML: { __html: b } }, "canvas-view") : /* @__PURE__ */ $("div", { "data-canvas-text-view": !0, className: "canvas-rich-text w-full font-medium whitespace-pre-wrap break-words overflow-hidden", style: { color: De(d), fontSize: k, fontFamily: Gt(d), textAlign: re(d) }, children: /* @__PURE__ */ $("span", { className: "opacity-40", children: "메모 입력..." }) }, "canvas-view")
        }
      );
    }
    if (d.type === "card") {
      const k = d.cardStyle === "glass";
      return no(d) && p && !x ? /* @__PURE__ */ $("div", { className: "w-full h-full overflow-hidden rounded-2xl", "data-canvas-diagram": !0, children: p(d) }) : /* @__PURE__ */ B(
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
              Vl,
              {
                category: d.category,
                onCommit: (C) => {
                  a((S) => S.map((M) => M.id === d.id ? { ...M, category: C } : M)), s();
                }
              }
            ),
            x ? u("flex-1 font-medium", { color: d.textColor ?? at.white, fontSize: oe(d), fontFamily: Gt(d), textAlign: re(d) }) : /* @__PURE__ */ $("div", { "data-canvas-text-view": !0, className: "canvas-rich-text flex-1 font-medium break-words overflow-hidden", style: { color: d.textColor ?? at.white, fontSize: oe(d), fontFamily: Gt(d), textAlign: re(d) }, dangerouslySetInnerHTML: { __html: b } }, "canvas-view"),
            /* @__PURE__ */ B("div", { className: "text-[11px] text-slate-300 border-t border-white/10 pt-2 mt-1", children: [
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
      return x ? u(`font-medium ${k}`, C.style) : b ? /* @__PURE__ */ $(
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
      const k = Kr(d.src);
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
    const h = dn(d), c = Vi(d), l = De(d);
    if (d.type === "triangle" || d.type === "diamond" || d.type === "hexagon" || d.type === "star") {
      const k = d.strokeWidth ?? 2;
      return /* @__PURE__ */ B("div", { className: "relative w-full h-full", children: [
        /* @__PURE__ */ $("svg", { className: "absolute inset-0 w-full h-full pointer-events-none", viewBox: `0 0 ${d.w} ${d.h}`, preserveAspectRatio: "none", children: /* @__PURE__ */ $("polygon", { "data-canvas-stroke-width": k, points: qi(d.type, d.w, d.h), fill: h, stroke: c, strokeWidth: k / t.z, strokeLinejoin: "round" }) }),
        /* @__PURE__ */ $("div", { className: "absolute inset-0 flex items-center justify-center p-3", style: { color: l }, children: x ? u("font-medium", { color: l, fontSize: oe(d), fontFamily: Gt(d), textAlign: re(d) }) : /* @__PURE__ */ $("div", { "data-canvas-text-view": !0, className: "canvas-rich-text font-medium whitespace-pre-wrap break-words overflow-hidden", style: { fontSize: oe(d), fontFamily: Gt(d), textAlign: re(d) }, dangerouslySetInnerHTML: { __html: b } }, "canvas-view") })
      ] });
    }
    const f = Kr(d.src), w = d.type === "rect" || d.type === "ellipse" ? d.strokeWidth ?? 2 : 2;
    return /* @__PURE__ */ $(
      "div",
      {
        "data-canvas-stroke-width": w,
        className: `w-full h-full flex items-center justify-center p-3 ${d.type === "ellipse" ? "rounded-full" : "rounded-xl"}`,
        style: { background: h, border: `${w / t.z}px solid ${c}`, color: l },
        children: x ? u("font-medium", { color: l, fontSize: oe(d), fontFamily: Gt(d), textAlign: re(d) }) : /* @__PURE__ */ B("div", { "data-canvas-text-view": !0, className: "canvas-rich-text font-medium whitespace-pre-wrap break-words overflow-hidden", style: { fontSize: oe(d), fontFamily: Gt(d), textAlign: re(d) }, children: [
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
function Zl({
  containerRef: t,
  shapesRef: e,
  shapes: n,
  camera: r,
  selected: o,
  editingId: i,
  boardIdentity: a
}) {
  const [s, p] = dt({ width: 0, height: 0 });
  Wt(() => {
    const x = t.current;
    if (!x) return;
    let b = -1, h = -1;
    const c = (g = x.clientWidth, f = x.clientHeight) => {
      g === b && f === h || (b = g, h = f, p({ width: g, height: f }));
    };
    if (c(), typeof ResizeObserver < "u") {
      const g = new ResizeObserver((f) => {
        var k;
        const w = (k = f[0]) == null ? void 0 : k.contentRect;
        c((w == null ? void 0 : w.width) ?? x.clientWidth, (w == null ? void 0 : w.height) ?? x.clientHeight);
      });
      return g.observe(x), () => g.disconnect();
    }
    const l = () => c();
    return window.addEventListener("resize", l), () => window.removeEventListener("resize", l);
  }, [a, t]);
  const m = ke(() => new Map(n.map((x) => [x.id, x])), [n]), u = n, y = ke(() => {
    if (!t.current || s.width <= 0 || s.height <= 0) return null;
    const x = 200 / r.z;
    return {
      minX: r.x - x,
      minY: r.y - x,
      maxX: r.x + s.width / r.z + x,
      maxY: r.y + s.height / r.z + x
    };
  }, [r, t, s]), d = Pt((x) => {
    if (!y) return !1;
    if (x.id === i || o.has(x.id)) return !0;
    if (x.type === "arrow") {
      const h = he(x, m, e.current), l = (h.routing === "orthogonal" ? h.pathPoints : null) ?? [h.start, h.end], g = Math.min(...l.map((C) => C.x)), f = Math.max(...l.map((C) => C.x)), w = Math.min(...l.map((C) => C.y)), k = Math.max(...l.map((C) => C.y));
      return f >= y.minX && g <= y.maxX && k >= y.minY && w <= y.maxY;
    }
    const b = zt(x);
    return b.maxX >= y.minX && b.minX <= y.maxX && b.maxY >= y.minY && b.minY <= y.maxY;
  }, [i, o, m, e, y]), v = ke(
    () => u.filter(d),
    [d, u]
  );
  return { shapeById: m, visiblePaintOrder: v };
}
function Jl({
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
    let x;
    try {
      x = nr(v.innerHTML);
    } catch {
      r("입력 내용이 너무 깊거나 깁니다. 일부 내용을 줄인 뒤 다시 시도해 주세요.");
      return;
    }
    const b = v.scrollHeight;
    n((h) => h.map((c) => {
      if (c.id !== e) return c;
      const l = no(c) ? { ...c, text: fn({ ...c, html: x, text: void 0 }), html: void 0 } : { ...c, html: x, text: void 0 };
      if (c.type === "text")
        return c.manualSize ? l : { ...l, ...hl(v, c) };
      if (c.type === "arrow") return l;
      const g = c.type === "note" ? 32 : c.type === "card" ? 96 : (
        // category header + type footer
        (c.type === "frame", 24)
      );
      if (c.type === "note" && la(l) > ca) return l;
      const f = Math.max(c.h, b + g);
      return { ...l, h: f };
    })), o();
  }, [e, o]), s = (v) => {
    var x;
    (x = t.current) == null || x.focus(), document.execCommand("styleWithCSS", !1, "false"), document.execCommand(v), a();
  }, p = () => {
    var h;
    const v = (h = window.getSelection()) == null ? void 0 : h.anchorNode, x = v instanceof Element ? v : v == null ? void 0 : v.parentElement, b = x == null ? void 0 : x.closest("ul, ol");
    return b instanceof HTMLElement ? b : null;
  }, m = (v, x, b) => {
    const h = document.createElement(x);
    for (; v.firstChild; ) h.append(v.firstChild);
    return v.replaceWith(h), h;
  }, u = (v) => {
    const x = t.current;
    if (!x) return;
    x.focus();
    const b = p();
    if (v === "number")
      if ((b == null ? void 0 : b.tagName) === "OL")
        b.removeAttribute("data-list-style");
      else if ((b == null ? void 0 : b.tagName) === "UL")
        m(b, "ol");
      else {
        document.execCommand("insertOrderedList");
        const h = p();
        h == null || h.removeAttribute("data-list-style");
      }
    else if ((b == null ? void 0 : b.tagName) === "UL") {
      const h = b.dataset.listStyle;
      v === h ? document.execCommand("insertUnorderedList") : b.dataset.listStyle = v;
    } else {
      (b == null ? void 0 : b.tagName) === "OL" && document.execCommand("insertOrderedList"), document.execCommand("insertUnorderedList");
      const h = p();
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
      const x = window.getSelection();
      if (x && x.isCollapsed && x.anchorNode) {
        const b = x.anchorNode, h = b.textContent || "", c = x.anchorOffset, l = h.slice(0, c).trim();
        if (!p()) {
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
    const x = aa(v);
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
const si = "chois_canvas_ink_style", ci = "chois_canvas_object_snap", li = "chois_canvas_show_grid", ui = "chois_canvas_show_minimap", xa = "chois_canvas_eraser", di = "chois_canvas_hold_to_shape";
function Ql() {
  try {
    const t = an(xa);
    if (!t) return on;
    const e = JSON.parse(t);
    return {
      size: e.size === "small" || e.size === "large" || e.size === "medium" ? e.size : on.size,
      inkOnly: typeof e.inkOnly == "boolean" ? e.inkOnly : on.inkOnly,
      wholeStroke: typeof e.wholeStroke == "boolean" ? e.wholeStroke : on.wholeStroke
    };
  } catch {
    return on;
  }
}
function an(t) {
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
function tu(t) {
  const [e, n] = dt(() => an(si) === "smoothed" ? "smoothed" : "raw"), [r, o] = dt(() => an(ci) !== "false"), [i, a] = dt(() => an(li) !== "false"), [s, p] = dt(() => an(ui) !== "false"), m = t.drawInkStyle ?? e, u = t.objectSnapEnabled ?? r, y = t.showGrid ?? i, d = t.showMinimap ?? s;
  Wt(() => rn(si, m), [m]), Wt(() => rn(ci, String(u)), [u]), Wt(() => rn(li, String(y)), [y]), Wt(() => rn(ui, String(d)), [d]);
  const [v, x] = dt(() => an(di) !== "false");
  Wt(() => rn(di, String(v)), [v]);
  const [b, h] = dt(Ql);
  return Wt(() => rn(xa, JSON.stringify(b)), [b]), {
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
      t.showMinimap === void 0 && p(k), (C = t.onShowMinimapChange) == null || C.call(t, k);
    },
    selectEraserSettings: (k) => h((C) => ({ ...C, ...k })),
    selectHoldToShape: x
  };
}
const ga = "chois_canvas_pen_memory", eu = [2, 4, 6, 8], nu = /^#[0-9a-f]{6}$/i, Er = {
  pen: { color: "ink", strokeWidth: 4 },
  highlighter: { color: "yellow", strokeWidth: 4 }
};
function hi(t, e) {
  if (typeof t != "object" || t === null) return e;
  const n = t, r = typeof n.color == "string" && rr.includes(n.color) ? n.color : e.color, o = eu.includes(n.strokeWidth) ? n.strokeWidth : e.strokeWidth, i = typeof n.customColor == "string" && nu.test(n.customColor) ? n.customColor : void 0;
  return i ? { color: r, customColor: i, strokeWidth: o } : { color: r, strokeWidth: o };
}
function ru(t) {
  const e = t ? {
    pen: { ...Er.pen, strokeWidth: t },
    highlighter: { ...Er.highlighter, strokeWidth: t }
  } : Er;
  try {
    if (typeof window > "u") return e;
    const n = window.localStorage.getItem(ga);
    if (!n) return e;
    const r = JSON.parse(n);
    return { pen: hi(r.pen, e.pen), highlighter: hi(r.highlighter, e.highlighter) };
  } catch {
    return e;
  }
}
function ou(t) {
  try {
    typeof window < "u" && window.localStorage.setItem(ga, JSON.stringify(t));
  } catch {
  }
}
function iu({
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
  const m = pt(null), u = pt(null), [y, d] = dt([]), v = i !== void 0 && a !== void 0, x = pt(/* @__PURE__ */ new WeakMap()), b = ke(() => {
    const O = x.current;
    return (v ? i ?? [] : y).map((it) => {
      let ut = O.get(it);
      return ut === void 0 && (ut = ln(it), O.set(it, ut)), ut;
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
  }, []), [l, g] = dt({ x: -400, y: -300, z: 1 }), [f, w] = dt(/* @__PURE__ */ new Set()), [k, C] = dt(null), [S, M] = dt({ kind: "none" }), [z, N] = dt(!1), [I, F] = dt([]), [W, _] = dt(""), [j, X] = dt(!1), [tt, ft] = dt(null), [mt, rt] = dt(!1), [st, xt] = dt(n ?? r ?? "blue"), A = n ?? st, R = pt(o);
  R.current = o;
  const D = Pt((O) => {
    xt((it) => {
      var vt;
      const ut = typeof O == "function" ? O(it) : O;
      return (vt = R.current) == null || vt.call(R, ut), ut;
    });
  }, []), [V, Z] = dt(Rn), ht = pt(A);
  ht.current = A;
  const L = pt([]), T = pt([]), G = pt(null), Y = pt(/* @__PURE__ */ new Map()), H = pt(null), et = pt(null), nt = pt([]), Ct = pt(/* @__PURE__ */ new Set()), yt = pt(b), Et = pt(l), $t = pt(e), lt = pt(f), Ft = pt(k), Ot = pt(!1);
  yt.current = b, Et.current = l, $t.current = e, lt.current = f, Ft.current = k;
  const kt = Pt((O) => {
    var it;
    Ot.current = O, O && typeof window < "u" && ((it = window.getSelection()) == null || it.removeAllRanges()), rt(O);
  }, []), [Mt] = dt(() => ru(p)), [Zt, ie] = dt(Mt.pen.color), [q, J] = dt(Mt.highlighter.color), St = e === "highlighter" ? q : Zt, It = pt(St);
  It.current = St;
  const [Lt, Bt] = dt(Mt.pen.customColor), [Ht, Se] = dt(Mt.highlighter.customColor), [Xt, Jt] = dt(Mt.pen.strokeWidth), [Vt, ae] = dt(Mt.highlighter.strokeWidth), Xe = e === "highlighter" ? Vt : Xt, ze = Pt((O) => {
    $t.current === "highlighter" ? ae(O) : Jt(O);
  }, []);
  Wt(() => {
    ou({
      pen: { color: Zt, ...Lt ? { customColor: Lt } : {}, strokeWidth: Xt },
      highlighter: {
        color: q,
        ...Ht ? { customColor: Ht } : {},
        strokeWidth: Vt
      }
    });
  }, [Zt, Lt, Xt, q, Ht, Vt]);
  const fe = e === "highlighter" ? Ht : Lt, $e = pt(fe);
  $e.current = fe;
  const Qt = Pt((O) => {
    $t.current === "highlighter" ? (J(O), Se(void 0)) : (ie(O), Bt(void 0));
  }, []), _e = Pt((O) => {
    $t.current === "highlighter" ? Se(O) : Bt(O);
  }, []), Je = pt({ kind: "none" }), me = Pt((O) => {
    Je.current = O, M(O);
  }, []), He = Pt((O) => {
    lt.current = O, w(O);
  }, []);
  we(() => {
    var it;
    const O = /* @__PURE__ */ new Set();
    lt.current = O, Ft.current = null, Y.current.clear(), L.current = [], T.current = [], G.current = null, et.current = null, nt.current = [], Ct.current.clear(), Ot.current = !1, me({ kind: "none" }), w(O), C(null), N(!1), F([]), ft(null), rt(!1), _(""), (it = m.current) == null || it.focus();
  }, [me, t]), Wt(() => {
    let O = !1;
    const it = () => {
      const vt = il();
      O || Z(vt);
    };
    if (it(), typeof document > "u" || !("fonts" in document)) return;
    const ut = () => it();
    return document.fonts.addEventListener("loadingdone", ut), () => {
      O = !0, document.fonts.removeEventListener("loadingdone", ut);
    };
  }, [t]);
  const jt = (k ? b.find((O) => O.id === k) : void 0) !== void 0;
  we(() => {
    if (!k || !jt) return;
    const O = () => {
      const ut = u.current, vt = yt.current.find((zn) => zn.id === k);
      if (!ut || !vt || (ut.dataset.seeded !== k && (ut.innerHTML = or(vt), ut.dataset.seeded = k), document.activeElement === ut)) return;
      ut.focus();
      const pe = document.createRange();
      pe.selectNodeContents(ut), pe.collapse(!1);
      const Ye = window.getSelection();
      Ye == null || Ye.removeAllRanges(), Ye == null || Ye.addRange(pe);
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
    return it.size === 0 ? !1 : (Tt((ut) => ut.filter((vt) => it.has(vt.id) || vt.parentId && it.has(vt.parentId) ? !1 : vt.type !== "arrow" ? !0 : !(vt.fromId && it.has(vt.fromId)) && !(vt.toId && it.has(vt.toId)))), He(/* @__PURE__ */ new Set()), _(`${it.size}개 삭제됨`), !0);
  }, [Tt, He]), bt = Pt(() => {
    G.current = yt.current;
  }, []), te = Pt(() => {
    const O = G.current;
    G.current = null, !(!O || O === yt.current) && (L.current.push(O), L.current.length > 100 && L.current.shift(), T.current = [], s());
  }, [s]), ue = Pt(() => {
    const O = G.current;
    G.current = null, !(!O || O === yt.current) && (yt.current = O, c(O));
  }, [c]), Ce = Pt((O, it) => {
    var pe;
    const ut = (pe = m.current) == null ? void 0 : pe.getBoundingClientRect(), vt = Et.current;
    return ut ? { x: (O - ut.left) / vt.z + vt.x, y: (it - ut.top) / vt.z + vt.y } : { x: 0, y: 0 };
  }, []), Ke = Pt(() => {
    var ut;
    const O = (ut = m.current) == null ? void 0 : ut.getBoundingClientRect(), it = Et.current;
    return O ? { x: it.x + O.width / 2 / it.z, y: it.y + O.height / 2 / it.z } : { x: 0, y: 0 };
  }, []), Xn = Pt((O) => {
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
    setCamera: g,
    cameraRef: Et,
    selected: f,
    setSelected: w,
    selectedRef: lt,
    editingId: k,
    setEditingId: C,
    editingIdRef: Ft,
    interaction: S,
    interactionRef: Je,
    applyInteraction: me,
    isSpaceDown: z,
    setIsSpaceDown: N,
    guides: I,
    setGuides: F,
    announcement: W,
    setAnnouncement: _,
    showInspectorPalette: j,
    setShowInspectorPalette: X,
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
    drawCustomColor: fe,
    setDrawCustomColor: _e,
    drawCustomColorRef: $e,
    drawStrokeWidth: Xe,
    setDrawStrokeWidth: ze,
    installedFontFamilies: V,
    pointers: Y,
    past: L,
    future: T,
    selectNow: He,
    commit: Tt,
    deleteSelection: ot,
    beginHistory: bt,
    endHistory: te,
    cancelHistory: ue,
    toPage: Ce,
    viewportCentre: Ke,
    expandToGroups: Xn,
    toolRef: $t,
    shapesRef: yt,
    liveStrokeCanvasRef: H,
    activeDrawRef: et,
    pendingDrawsRef: nt,
    queuedDrawIdsRef: Ct,
    commitDrawBatch: P
  };
}
function au({
  containerRef: t,
  camera: e,
  interactionRef: n,
  toolRef: r,
  pointers: o,
  shapesRef: i,
  setCamera: a,
  minZoom: s,
  maxZoom: p,
  shapes: m,
  selected: u,
  editingId: y,
  textualTypes: d,
  onZoomChange: v,
  onSelectionChange: x,
  onLocalCursor: b,
  toPage: h
}) {
  Wt(() => {
    v == null || v(e.z);
  }, [e.z, v]), Wt(() => {
    const M = t.current;
    if (!M) return;
    const z = (N) => {
      if (N.preventDefault(), M.dataset.canvasPresenting !== "true")
        if (N.ctrlKey || N.metaKey) {
          const I = M.getBoundingClientRect();
          a((F) => {
            const W = Math.min(p, Math.max(s, F.z * Math.exp(-N.deltaY * 0.01))), _ = N.clientX - I.left, j = N.clientY - I.top;
            return { x: F.x + _ / F.z - _ / W, y: F.y + j / F.z - j / W, z: W };
          });
        } else
          a((I) => ({ ...I, x: I.x + N.deltaX / I.z, y: I.y + N.deltaY / I.z }));
    };
    return M.addEventListener("wheel", z, { passive: !1 }), () => M.removeEventListener("wheel", z);
  }, [t, p, s, a]);
  const c = ke(() => {
    const M = m.filter((z) => u.has(z.id));
    return {
      count: M.length,
      canGroup: M.length > 1,
      canUngroup: M.some((z) => !!z.groupId),
      isTextual: M.length === 1 && d.includes(M[0].type),
      selectedIds: M.map((z) => z.id)
    };
  }, [u, m, d]);
  Wt(() => {
    x == null || x(c);
  }, [x, c]);
  const l = ke(() => {
    if (y) {
      const z = m.find((N) => N.id === y);
      return z && z.type !== "image" && z.type !== "draw" ? [z] : [];
    }
    const M = m.filter((z) => u.has(z.id));
    return M.length === 1, M;
  }, [y, u, m]), g = ke(() => l.length === 0 ? null : l[0] ?? null, [l]), f = pt(0), [w, k] = dt(null);
  return { selectionInfo: c, inspectorSelection: l, inspectorShape: g, hoveredShapeId: w, onContainerPointerMove: (M) => {
    if (r.current === "select" && n.current.kind === "none" && o.current.size === 0 && M.pointerType !== "touch") {
      const z = h(M.clientX, M.clientY), N = i.current, I = new Map(N.map((_) => [_.id, _])), F = [...N].reverse().find((_) => Zn.includes(_.type) && un(_, z.x, z.y, e.z, I, N)), W = (F == null ? void 0 : F.id) ?? null;
      W !== w && k(W);
    } else w !== null && k(null);
    if (b) {
      const z = performance.now();
      if (z - f.current < 60) return;
      f.current = z, b(h(M.clientX, M.clientY));
    }
  }, onContainerPointerLeave: () => {
    w !== null && k(null), b == null || b(null);
  } };
}
function Qn(t, e) {
  const n = new Set(e);
  for (const r of t) r.parentId && e.has(r.parentId) && n.add(r.id);
  return n;
}
const lr = (t) => ({ x: t.x + t.w / 2, y: t.y + t.h / 2 });
function su(t) {
  const e = [t.x, t.x + t.w], n = [t.y, t.y + t.h], r = t.rotation ?? 0;
  if (!r) return { minX: Math.min(...e), minY: Math.min(...n), maxX: Math.max(...e), maxY: Math.max(...n) };
  const o = lr(t), i = Math.cos(r), a = Math.sin(r), s = [[e[0], n[0]], [e[1], n[0]], [e[1], n[1]], [e[0], n[1]]].map(([p, m]) => sn({ x: p, y: m }, o, i, a));
  return {
    minX: Math.min(...s.map((p) => p.x)),
    minY: Math.min(...s.map((p) => p.y)),
    maxX: Math.max(...s.map((p) => p.x)),
    maxY: Math.max(...s.map((p) => p.y))
  };
}
const sn = (t, e, n, r) => {
  const o = t.x - e.x, i = t.y - e.y;
  return { x: e.x + o * n - i * r, y: e.y + o * r + i * n };
}, Rr = (t) => t.type === "draw" || t.type === "arrow";
function va(t, e) {
  const n = t.filter((o) => e.has(o.id));
  if (n.length === 0) return null;
  if (n.length === 1 && !Rr(n[0])) return lr(n[0]);
  const r = n.map(su).reduce((o, i) => ({
    minX: Math.min(o.minX, i.minX),
    minY: Math.min(o.minY, i.minY),
    maxX: Math.max(o.maxX, i.maxX),
    maxY: Math.max(o.maxY, i.maxY)
  }));
  return { x: (r.minX + r.maxX) / 2, y: (r.minY + r.maxY) / 2 };
}
function Ur(t, e, n, r) {
  const o = Qn(t, e), i = Math.cos(n), a = Math.sin(n);
  return t.map((s) => {
    var u;
    if (!o.has(s.id) || s.locked || n === 0) return s;
    if (s.type === "draw" && s.points) {
      const y = s.points.map(([h, c]) => {
        const l = sn({ x: h, y: c }, r, i, a);
        return [l.x, l.y];
      }), d = y.map((h) => h[0]), v = y.map((h) => h[1]), x = Math.min(...d), b = Math.min(...v);
      return { ...s, points: y, x, y: b, w: Math.max(...d) - x, h: Math.max(...v) - b };
    }
    if (s.type === "arrow") {
      if (s.fromId || s.toId) return s;
      const y = sn({ x: s.x, y: s.y }, r, i, a), d = sn({ x: s.x + s.w, y: s.y + s.h }, r, i, a);
      return {
        ...s,
        x: y.x,
        y: y.y,
        w: d.x - y.x,
        h: d.y - y.y,
        orthogonalWaypoints: (u = s.orthogonalWaypoints) == null ? void 0 : u.map((v) => sn(v, r, i, a))
      };
    }
    const p = lr(s), m = sn(p, r, i, a);
    return {
      ...s,
      x: s.x + m.x - p.x,
      y: s.y + m.y - p.y,
      rotation: (s.rotation ?? 0) + n
    };
  });
}
function cu(t, e, n) {
  if (n === 0) {
    let o = t;
    for (const i of t)
      !e.has(i.id) || i.locked || Rr(i) || !i.rotation || (o = Ur(o, /* @__PURE__ */ new Set([i.id]), -i.rotation, lr(i)));
    return o.map((i) => e.has(i.id) && !Rr(i) && i.rotation !== void 0 && Math.abs(i.rotation) < 1e-9 ? { ...i, rotation: void 0 } : i);
  }
  const r = va(t, e);
  return r ? Ur(t, e, n, r) : t;
}
function lu(t, e, n) {
  const r = Qn(t, e), o = [...t];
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
const uu = 2048, du = 480;
function hu(t, e) {
  const n = Math.min(1, du / Math.max(t, e, 1));
  return { w: Math.max(1, Math.round(t * n)), h: Math.max(1, Math.round(e * n)) };
}
function fu(t) {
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
async function mu() {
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
async function pu(t) {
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
async function xu(t, e = "붙여넣은 이미지") {
  const n = await pu(t);
  try {
    const r = Math.min(1, uu / Math.max(n.width, n.height, 1)), o = Math.max(1, Math.round(n.width * r)), i = Math.max(1, Math.round(n.height * r)), a = document.createElement("canvas");
    a.width = o, a.height = i;
    const s = a.getContext("2d");
    if (!s) throw new Error("이미지를 그릴 수 없습니다.");
    return s.drawImage(n.source, 0, 0, o, i), { src: t.type === "image/png" ? a.toDataURL("image/png") : a.toDataURL("image/jpeg", 0.9), fileName: e, ...hu(n.width, n.height) };
  } finally {
    n.close();
  }
}
const ya = (t) => ({
  x: t.x + t.w / 2,
  y: t.y + t.h / 2
});
function gu(t) {
  return {
    minX: Math.min(t.x, t.x + t.w),
    minY: Math.min(t.y, t.y + t.h),
    maxX: Math.max(t.x, t.x + t.w),
    maxY: Math.max(t.y, t.y + t.h)
  };
}
function fi(t) {
  const e = t.rotation ?? 0, n = gu(t);
  if (!e) return n;
  const r = ya(t), o = Math.cos(e), i = Math.sin(e), a = [
    [n.minX, n.minY],
    [n.maxX, n.minY],
    [n.maxX, n.maxY],
    [n.minX, n.maxY]
  ].map(([m, u]) => {
    const y = m - r.x, d = u - r.y;
    return [r.x + y * o - d * i, r.y + y * i + d * o];
  }), s = a.map((m) => m[0]), p = a.map((m) => m[1]);
  return {
    minX: Math.min(...s),
    minY: Math.min(...p),
    maxX: Math.max(...s),
    maxY: Math.max(...p)
  };
}
function vu(t, e) {
  const n = new Set(e), r = /* @__PURE__ */ new Set();
  for (const o of t) e.has(o.id) && o.groupId && r.add(o.groupId);
  if (r.size === 0) return n;
  for (const o of t) o.groupId && r.has(o.groupId) && n.add(o.id);
  return n;
}
function ba(t, e) {
  const n = vu(t, e), r = new Map(t.map((d) => [d.id, d])), o = /* @__PURE__ */ new Set();
  for (const d of t) d.locked || o.add(d.id);
  const i = /* @__PURE__ */ new Set();
  for (const d of t) {
    if (d.locked) continue;
    const v = d.parentId !== void 0 && n.has(d.parentId) && o.has(d.parentId);
    (n.has(d.id) || v) && i.add(d.id);
  }
  for (const d of t) {
    if (d.type !== "frame" || d.locked || !n.has(d.id)) continue;
    const v = fi(d);
    for (const x of t) {
      if (x.id === d.id || x.locked || i.has(x.id)) continue;
      const b = ya(x);
      b.x >= v.minX && b.x <= v.maxX && b.y >= v.minY && b.y <= v.maxY && i.add(x.id);
    }
  }
  if (i.size === 0) return [];
  const a = /* @__PURE__ */ new Map(), s = (d) => {
    const v = a.get(d);
    if (v === void 0)
      return a.set(d, d), d;
    if (v === d) return d;
    const x = s(v);
    return a.set(d, x), x;
  }, p = (d, v) => {
    const x = s(d), b = s(v);
    x !== b && a.set(x, b);
  }, m = /* @__PURE__ */ new Map();
  for (const d of t) {
    if (!i.has(d.id) || !d.groupId) continue;
    const v = m.get(d.groupId);
    v ? v.push(d.id) : m.set(d.groupId, [d.id]);
  }
  for (const d of m.values()) {
    const v = d[0];
    for (let x = 1; x < d.length; x++) p(v, d[x]);
  }
  for (const d of t)
    !i.has(d.id) || d.parentId === void 0 || i.has(d.parentId) && p(d.id, d.parentId);
  const u = /* @__PURE__ */ new Map();
  for (const d of i) {
    const v = s(d), x = u.get(v);
    x ? x.push(d) : u.set(v, [d]);
  }
  const y = [];
  for (const d of u.values()) {
    let v = 1 / 0, x = 1 / 0, b = -1 / 0, h = -1 / 0;
    for (const c of d) {
      const l = r.get(c);
      if (!l) continue;
      const g = fi(l);
      g.minX < v && (v = g.minX), g.minY < x && (x = g.minY), g.maxX > b && (b = g.maxX), g.maxY > h && (h = g.maxY);
    }
    y.push({ ids: new Set(d), box: { minX: v, minY: x, maxX: b, maxY: h } });
  }
  return y;
}
function wa(t, e, n) {
  var r;
  return {
    ...t,
    x: t.x + e,
    y: t.y + n,
    points: (r = t.points) == null ? void 0 : r.map(([o, i]) => [o + e, i + n]),
    ...t.type === "arrow" && t.orthogonalWaypoints ? { orthogonalWaypoints: t.orthogonalWaypoints.map((o) => ({ x: o.x + e, y: o.y + n })) } : {}
  };
}
function yu(t, e, n) {
  const r = ba(t, e);
  if (r.length < 2) return t;
  let o = 1 / 0, i = 1 / 0, a = -1 / 0, s = -1 / 0;
  for (const u of r)
    u.box.minX < o && (o = u.box.minX), u.box.minY < i && (i = u.box.minY), u.box.maxX > a && (a = u.box.maxX), u.box.maxY > s && (s = u.box.maxY);
  const p = { minX: o, minY: i, maxX: a, maxY: s }, m = /* @__PURE__ */ new Map();
  for (const u of r) {
    let y = 0, d = 0;
    switch (n) {
      case "left":
        y = p.minX - u.box.minX;
        break;
      case "center":
        y = (p.minX + p.maxX) / 2 - (u.box.minX + u.box.maxX) / 2;
        break;
      case "right":
        y = p.maxX - u.box.maxX;
        break;
      case "top":
        d = p.minY - u.box.minY;
        break;
      case "middle":
        d = (p.minY + p.maxY) / 2 - (u.box.minY + u.box.maxY) / 2;
        break;
      case "bottom":
        d = p.maxY - u.box.maxY;
        break;
    }
    if (!(y === 0 && d === 0))
      for (const v of u.ids) m.set(v, { dx: y, dy: d });
  }
  return m.size === 0 ? t : t.map((u) => {
    const y = m.get(u.id);
    return y ? wa(u, y.dx, y.dy) : u;
  });
}
function bu(t, e, n) {
  const r = ba(t, e);
  if (r.length < 3) return t;
  const o = n === "horizontal", i = [...r].sort((b, h) => o ? b.box.minX - h.box.minX : b.box.minY - h.box.minY), a = i[0], s = i[i.length - 1], p = i.slice(1, -1), m = o ? a.box.maxX : a.box.maxY, u = o ? s.box.minX : s.box.minY, y = p.reduce((b, h) => b + (o ? h.box.maxX - h.box.minX : h.box.maxY - h.box.minY), 0), d = (u - m - y) / (i.length - 1), v = /* @__PURE__ */ new Map();
  let x = m + d;
  for (const b of p) {
    const h = x - (o ? b.box.minX : b.box.minY), c = o ? b.box.maxX - b.box.minX : b.box.maxY - b.box.minY, l = o ? { dx: h, dy: 0 } : { dx: 0, dy: h };
    for (const g of b.ids) v.set(g, l);
    x += c + d;
  }
  return v.size === 0 ? t : t.map((b) => {
    const h = v.get(b.id);
    return h ? wa(b, h.dx, h.dy) : b;
  });
}
function wn(t) {
  if (t.length === 0) return null;
  let e = 1 / 0, n = 1 / 0, r = -1 / 0, o = -1 / 0;
  for (const i of t) {
    const a = zt(i);
    e = Math.min(e, a.minX), n = Math.min(n, a.minY), r = Math.max(r, a.maxX), o = Math.max(o, a.maxY);
  }
  return { minX: e, minY: n, maxX: r, maxY: o };
}
function ka(t, e, n, r, o, i) {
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
function cn(t, e, n, r, o) {
  return ka(t, e, n, r, o, 80);
}
function Lr(t, e, n, r) {
  return { x: t.x - e / 2 / r, y: t.y - n / 2 / r, z: r };
}
function wu(t, e, n, r) {
  return t.minX >= e.x && t.maxX <= e.x + n / e.z && t.minY >= e.y && t.maxY <= e.y + r / e.z;
}
const Ma = (t) => ({
  id: "view",
  version: 1,
  shapes: t
});
function Gr(t) {
  return t.filter((e) => e.type === "frame").map((e) => ({ id: e.id, name: fn(e) }));
}
function ku(t, e) {
  return oc(Ma(t), e);
}
function Mu(t, e, n) {
  return ic(Ma(t), e, n);
}
function Sa(t) {
  const e = t.filter((n) => !(n.type === "arrow" && (n.fromId || n.toId)));
  return wn(e.length > 0 ? e : t);
}
function Tr(t, e, { dx: n, dy: r, externalRefs: o }) {
  const i = t.map(() => e()), a = /* @__PURE__ */ new Map();
  t.forEach((m, u) => {
    a.has(m.id) || a.set(m.id, i[u]);
  });
  const s = /* @__PURE__ */ new Map(), p = (m) => {
    if (m)
      return a.get(m) ?? (o === "keep" ? m : void 0);
  };
  return t.map((m, u) => {
    var d;
    let y = m.groupId;
    return y && (s.has(y) || s.set(y, e("g")), y = s.get(y)), {
      ...m,
      id: i[u],
      parentId: p(m.parentId),
      fromId: p(m.fromId),
      toId: p(m.toId),
      x: m.x + n,
      y: m.y + r,
      groupId: y,
      locked: void 0,
      points: (d = m.points) == null ? void 0 : d.map(([v, x]) => [v + n, x + r]),
      orthogonalWaypoints: m.type === "arrow" && m.orthogonalWaypoints ? m.orthogonalWaypoints.map((v) => ({ x: v.x + n, y: v.y + r })) : void 0
    };
  });
}
const Hn = 24, $a = "choi01-canvas-selection";
function Su(t) {
  var e;
  return {
    ...t,
    points: (e = t.points) == null ? void 0 : e.map(([n, r]) => [n, r]),
    orthogonalWaypoints: t.type === "arrow" && t.orthogonalWaypoints ? t.orthogonalWaypoints.map((n) => ({ ...n })) : void 0
  };
}
function $u(t) {
  try {
    const e = JSON.parse(t);
    return !e || typeof e != "object" || !("marker" in e) || e.marker !== $a || !("shapes" in e) || !Array.isArray(e.shapes) ? null : e.shapes.map((n) => Oi(n));
  } catch {
    return null;
  }
}
function Cu({
  containerRef: t,
  shapesRef: e,
  clipboardRef: n,
  selectedRef: r,
  commit: o,
  deleteSelection: i,
  selectNow: a,
  setAnnouncement: s,
  createId: p,
  viewportCentre: m
}) {
  return ke(() => {
    const u = () => (m == null ? void 0 : m()) ?? { x: 0, y: 0 }, y = (c, l) => {
      o((g) => [...g, ...c]), e.current = [...e.current, ...c], a(new Set(c.map((g) => g.id))), s(l);
    }, d = async (c) => {
      const l = await Promise.all(c.map((k) => xu(k).catch(() => null))), g = u();
      let f = g.y;
      const w = [];
      for (const k of l) {
        if (!k) continue;
        const C = ln({ id: p(), type: "image", ...k, x: g.x - k.w / 2, y: f - (w.length === 0 ? k.h / 2 : 0) });
        C && (w.push(C), f = C.y + k.h + 32);
      }
      return w.length === 0 ? (s("이미지를 붙여넣지 못했습니다"), !1) : (y(w, String(w.length) + "개 이미지 붙여넣음"), !0);
    }, v = (c) => {
      const l = c.replace(/\r\n?/g, `
`).split(`
`), g = Math.max(...l.map((S) => S.length)), f = Math.min(480, Math.max(120, g * 9 + 24)), w = Math.max(44, l.length * 24 + 20), k = u(), C = ln({ id: p(), type: "text", x: k.x - f / 2, y: k.y - w / 2, w: f, h: w, text: c });
      return C ? (y([C], "텍스트 붙여넣음"), !0) : !1;
    }, x = (c) => {
      const l = Tr(c, p, { dx: Hn, dy: Hn, externalRefs: "keep" });
      o((g) => [...g, ...l]), a(new Set(l.map((g) => g.id))), s(String(l.length) + "개 붙여넣음");
    }, b = (c, l) => {
      const g = c.map((C) => ln(C)).filter((C) => C !== null), f = Sa(g);
      if (!f) return [];
      const w = u(), k = Tr(g, p, {
        dx: w.x - (f.minX + f.maxX) / 2,
        dy: w.y - (f.minY + f.maxY) / 2,
        externalRefs: "drop"
      });
      return y(k, l ?? String(k.length) + "개 추가됨"), k;
    }, h = async (c) => {
      if (c.images.length > 0) return d(c.images);
      const l = c.text ? $u(c.text) : null;
      if (l && l.length > 0)
        return x(l), !0;
      if (c.text && c.text.trim()) return v(c.text);
      const g = n.current;
      return g && g.length > 0 ? (x(g), !0) : !1;
    };
    return {
      pasteContent: h,
      insertShapesAtCentre: b,
      pasteClipboard: async () => {
        const c = await mu();
        if (c && await h(c)) return;
        const l = n.current;
        if (l && l.length > 0) {
          x(l);
          return;
        }
        s("붙여넣을 내용이 없습니다");
      },
      copySelected: () => {
        var g;
        const c = Qn(e.current, r.current), l = e.current.filter((f) => c.has(f.id)).map(Su);
        l.length !== 0 && (n.current = l, typeof navigator < "u" && ((g = navigator.clipboard) != null && g.writeText) && navigator.clipboard.writeText(JSON.stringify({ marker: $a, shapes: l })).catch(() => {
        }), s(String(l.length) + "개 복사됨"));
      },
      rotateSelected: (c) => {
        const l = r.current;
        l.size !== 0 && (o((g) => cu(g, l, c)), s(c === 0 ? "회전 초기화됨" : "회전됨"));
      },
      alignSelected: (c) => {
        const l = r.current;
        if (l.size < 2) return;
        const g = e.current, f = yu(g, l, c);
        f !== g && (o(f), s("정렬됨"));
      },
      distributeSelected: (c) => {
        const l = r.current;
        if (l.size < 3) return;
        const g = e.current, f = bu(g, l, c);
        f !== g && (o(f), s("간격 정렬됨"));
      },
      reorderSelected: (c) => {
        const l = r.current;
        l.size !== 0 && (o((g) => lu(g, l, c)), s("레이어 순서 변경됨"));
      },
      deleteSelected: () => {
        i(r.current);
      },
      toggleLocked: () => {
        const c = r.current;
        if (c.size === 0) return;
        const l = e.current.filter((g) => c.has(g.id)).every((g) => g.locked);
        o((g) => g.map((f) => c.has(f.id) ? { ...f, locked: !l || void 0 } : f)), s(l ? "잠금 해제됨" : "잠김");
      },
      duplicateSelected: () => {
        const c = Qn(e.current, r.current);
        if (c.size === 0) return;
        const l = Tr(
          e.current.filter((g) => c.has(g.id)),
          p,
          { dx: Hn, dy: Hn, externalRefs: "keep" }
        );
        o((g) => [...g, ...l]), a(new Set(l.map((g) => g.id))), s(`${l.length}개 복제됨`);
      },
      group: () => {
        var g;
        const c = r.current;
        if (c.size < 2) return;
        const l = p("g");
        o((f) => f.map((w) => c.has(w.id) ? { ...w, groupId: l } : w)), s(`${c.size}개 그룹화됨`), (g = t.current) == null || g.focus();
      },
      ungroup: () => {
        var l;
        const c = r.current;
        c.size !== 0 && (o((g) => g.map((f) => c.has(f.id) ? { ...f, groupId: void 0 } : f)), s("그룹 해제됨"), (l = t.current) == null || l.focus());
      }
    };
  }, [n, o, t, p, i, a, r, s, e, m]);
}
function Ca(t, e, n = t) {
  if (t.length === 0) return null;
  const r = new Map(n.map((h) => [h.id, h])), o = /* @__PURE__ */ new Map(), i = (h) => {
    const c = o.get(h.id);
    if (c) return c;
    const l = he(h, r, n);
    return o.set(h.id, l), l;
  }, a = (h) => {
    var g;
    if (h.type !== "arrow") return zt(h);
    const c = i(h), l = (g = c.pathPoints) != null && g.length ? c.pathPoints : c.routing === "curved" ? [c.start, c.control, c.end] : [c.start, c.end];
    return {
      minX: Math.min(...l.map((f) => f.x)),
      minY: Math.min(...l.map((f) => f.y)),
      maxX: Math.max(...l.map((f) => f.x)),
      maxY: Math.max(...l.map((f) => f.y))
    };
  };
  let s = 1 / 0, p = 1 / 0, m = -1 / 0, u = -1 / 0;
  for (const h of t) {
    const c = a(h);
    s = Math.min(s, c.minX), p = Math.min(p, c.minY), m = Math.max(m, c.maxX), u = Math.max(u, c.maxY);
  }
  const y = 40, d = m - s + y * 2, v = u - p + y * 2;
  if (!Number.isFinite(d) || !Number.isFinite(v) || d > Fe.maxExportDimension || v > Fe.maxExportDimension || d * v > Fe.maxExportPixels) return null;
  const x = (h, c, l, g, f) => {
    const w = h.fontSize ?? l, k = Gt(h), C = ea(or(h));
    if (C.length === 0) return "";
    const S = qt(h), M = h.textAlign === "right" ? "end" : h.textAlign === "center" ? "middle" : h.textAlign === "left" ? "start" : f, z = M === "end" ? S.maxX - 12 : M === "middle" ? (S.minX + S.maxX) / 2 : S.minX + 12, N = S.minY + w + 12;
    return C.map((I, F) => {
      const W = I.map((_) => `<tspan style="${[
        _.bold ? "font-weight:700" : `font-weight:${g}`,
        _.italic ? "font-style:italic" : "",
        _.underline ? "text-decoration:underline" : ""
      ].filter(Boolean).join(";")}">${ve(_.text)}</tspan>`).join("");
      return `<text x="${z}" y="${N + F * w * 1.4}" font-family="${ve(k)}" font-size="${w}" fill="${c}" text-anchor="${M}">${W}</text>`;
    }).join("");
  }, b = t.map((h) => {
    const c = Yt[h.color ?? "blue"], l = qt(h), g = le(h), f = h.rotation ? ` transform="rotate(${h.rotation * 180 / Math.PI} ${g.x} ${g.y})"` : "", w = h.strokeColor ?? (h.color ? Yt[h.color].border : at.ink);
    if (h.type === "draw" && h.points) {
      const I = ta(h), F = ve(In(h)), W = I.opacity === 1 ? "" : ` stroke-opacity="${I.opacity}" fill-opacity="${I.opacity}"`;
      return `<path d="${I.d}" fill="${I.filled ? F : "none"}" stroke="${I.filled ? "none" : F}" stroke-width="${I.width}"${W} stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    if (h.type === "arrow") {
      const I = i(h), F = h.strokeWidth ?? 2.5, W = Math.max(10, 8 + F * 2), _ = Math.max(4, 2 + F), j = I.routing === "orthogonal" && I.pathPoints ? I.pathPoints : null, X = j && j.length > 1, tt = X ? Ar(j) : I.routing === "curved" ? `M ${I.start.x} ${I.start.y} Q ${I.control.x} ${I.control.y} ${I.end.x} ${I.end.y}` : `M ${I.start.x} ${I.start.y} L ${I.end.x} ${I.end.y}`, ft = X ? Ki(j) : I.routing === "curved" ? (() => {
        const D = hn(0.94, I.start, I.control, I.end);
        return Math.atan2(I.end.y - D.y, I.end.x - D.x);
      })() : Math.atan2(I.end.y - I.start.y, I.end.x - I.start.x), mt = X ? Sn(j[0], j[1]) : I.routing === "orthogonal" && I.start.side ? I.start.side === "e" ? 0 : I.start.side === "w" ? Math.PI : I.start.side === "s" ? Math.PI / 2 : -Math.PI / 2 : Sn(I.start, I.end), rt = h.strokeStyle === "dashed" ? ' stroke-dasharray="8 5"' : h.strokeStyle === "dotted" ? ' stroke-dasharray="1.5 4"' : "", st = (D, V, Z, ht) => {
        if (D === "dot") return `<circle cx="${V}" cy="${Z}" r="${_}" fill="${w}"/>`;
        if (D === "none") return "";
        const L = `${V - W * Math.cos(ht - 0.4)},${Z - W * Math.sin(ht - 0.4)}`, T = `${V - W * Math.cos(ht + 0.4)},${Z - W * Math.sin(ht + 0.4)}`;
        return `<polygon points="${V},${Z} ${L} ${T}" fill="${w}"/>`;
      }, xt = I.routing === "orthogonal" && I.pathPoints ? Jr(I.pathPoints) : I.bend === 0 ? { x: (I.start.x + I.end.x) / 2, y: (I.start.y + I.end.y) / 2 } : hn(0.5, I.start, I.control, I.end), A = fn(h), R = A ? `<text x="${xt.x}" y="${xt.y - 6}" text-anchor="middle" font-family="${ve(Gt(h))}" font-size="${h.fontSize ?? 12}" fill="${w}">${ve(A)}</text>` : "";
      return `<path d="${tt}" fill="none" stroke="${w}" stroke-width="${F}" stroke-linecap="round" stroke-linejoin="round"${rt}/>` + st(h.arrowEnd ?? "arrow", I.end.x, I.end.y, ft) + st(h.arrowStart ?? "none", I.start.x, I.start.y, mt + Math.PI) + R;
    }
    if (h.type === "image" && h.src) {
      const I = Kr(h.src);
      return I ? `<image href="${ve(I)}" x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}"${f}/>` : "";
    }
    if (h.type === "frame")
      return `<g${f}><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" fill="none" stroke="${at.slate400}" stroke-width="${h.strokeWidth ?? 2}" rx="4"/><text x="${l.minX}" y="${l.minY - 8}" font-family="Inter, system-ui, sans-serif" font-size="13" fill="${at.muted}">${ve(h.text ?? "프레임")}</text></g>`;
    if (h.type === "note")
      return `<g${f}><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" fill="${dn(h)}"/><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="6" fill="${c.border}"/>` + x(h, De(h), 14, "600", "start") + "</g>";
    if (h.type === "card") {
      const I = h.cardStyle === "glass";
      return `<g${f}><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" rx="16" fill="${I ? at.glassFill : at.slateCard}"/><text x="${l.minX + 16}" y="${l.minY + 24}" font-family="Inter, system-ui, sans-serif" font-size="10" fill="${at.slate400}">[ ${ve(h.category ?? "ENTITY")} ]</text>` + x(h, at.white, 16, "700", "start") + "</g>";
    }
    const k = h.type === "rect" || h.type === "ellipse" || h.type === "triangle" || h.type === "diamond" || h.type === "hexagon" || h.type === "star" ? h.strokeWidth ?? 2 : 2, C = dn(h), S = Vi(h), M = h.type === "triangle" || h.type === "diamond" || h.type === "hexagon" || h.type === "star", z = M ? qi(h.type, l.maxX - l.minX, l.maxY - l.minY).split(" ").map((I) => {
      const [F, W] = I.split(",").map(Number);
      return `${F + l.minX},${W + l.minY}`;
    }).join(" ") : "", N = h.type === "ellipse" ? `<ellipse cx="${(l.minX + l.maxX) / 2}" cy="${(l.minY + l.maxY) / 2}" rx="${(l.maxX - l.minX) / 2}" ry="${(l.maxY - l.minY) / 2}" fill="${C}" stroke="${S}" stroke-width="${k}"/>` : M ? `<polygon points="${z}" fill="${C}" stroke="${S}" stroke-width="${k}" stroke-linejoin="round"/>` : `<rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" rx="12" fill="${C}" stroke="${S}" stroke-width="${k}"/>`;
    return `<g${f}>${N}${x(h, c.text, 14, "700", "middle")}</g>`;
  }).join(`
`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${d}" height="${v}" viewBox="${s - y} ${p - y} ${d} ${v}"><rect x="${s - y}" y="${p - y}" width="${d}" height="${v}" fill="${e ? at.canvasDark : at.canvasLight}"/>` + b + "</svg>";
}
function Iu(t, e) {
  return Ca(t, e);
}
function Gn(t, e, n) {
  return Ca(
    t.filter((r) => e.has(r.id)),
    n,
    t
  );
}
async function Mn(t) {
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
  const s = 2, p = r * s, m = o * s;
  if (!Number.isSafeInteger(p) || !Number.isSafeInteger(m) || p > Fe.maxExportDimension || m > Fe.maxExportDimension || p * m > Fe.maxExportPixels) return null;
  const u = document.createElement("canvas");
  u.width = p, u.height = m;
  const y = u.getContext("2d");
  return y ? (y.scale(s, s), y.drawImage(a, 0, 0), new Promise((d) => {
    try {
      u.toBlob((v) => d(v), "image/png");
    } catch {
      d(null);
    }
  })) : null;
}
function Xu(t, e, n) {
  if (t.length < 2) return;
  const r = t.filter(
    (d) => d.type !== "draw" && d.type !== "arrow" && d.type !== "frame" && d.type !== "image"
  );
  if (r.length < 2) return;
  const o = r.map((d, v) => ({
    id: d.id,
    i: v,
    x: le(d).x,
    // Deterministic jitter breaks the singularity when nodes start at
    // identical positions — otherwise every unit vector is (0, 0) and no
    // force ever separates them.
    y: le(d).y,
    vx: 0,
    vy: 0
  }));
  for (let d = 0; d < o.length; d++)
    for (let v = 0; v < d; v++)
      if (Math.abs(o[d].x - o[v].x) < 1 && Math.abs(o[d].y - o[v].y) < 1) {
        const x = 2 * Math.PI * d / o.length;
        o[d].x += Math.cos(x) * 10, o[d].y += Math.sin(x) * 10;
        break;
      }
  const i = new Map(o.map((d) => [d.id, d])), a = [];
  for (const d of t) {
    if (d.type !== "arrow") continue;
    const v = d.fromId ? i.get(d.fromId) : null, x = d.toId ? i.get(d.toId) : null;
    v && x && a.push([v, x]);
  }
  const s = 220, p = s * s, m = 80;
  let u = 400;
  const y = u / m;
  for (let d = 0; d < m; d++) {
    for (let v = 0; v < o.length; v++)
      o[v].vx = 0, o[v].vy = 0;
    for (let v = 0; v < o.length; v++)
      for (let x = v + 1; x < o.length; x++) {
        const b = o[v], h = o[x], c = b.x - h.x, l = b.y - h.y, g = Math.hypot(c, l) || 0.01, f = p / g, w = c / g * f, k = l / g * f;
        b.vx += w, b.vy += k, h.vx -= w, h.vy -= k;
      }
    for (const [v, x] of a) {
      const b = v.x - x.x, h = v.y - x.y, c = Math.hypot(b, h) || 0.01, l = c * c / s, g = b / c * l, f = h / c * l;
      v.vx -= g, v.vy -= f, x.vx += g, x.vy += f;
    }
    for (const v of o) {
      const x = Math.hypot(v.vx, v.vy) || 0.01, b = Math.min(x, u);
      v.x += v.vx / x * b, v.y += v.vy / x * b;
    }
    u = Math.max(0.5, u - y);
  }
  e((d) => d.map((v) => {
    const x = i.get(v.id);
    return x ? { ...v, x: x.x - v.w / 2, y: x.y - v.h / 2 } : v;
  })), n();
}
function zu(t, {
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
    p = ac(t);
  } catch {
    return;
  }
  e || (n.current = [], r.current = [], o(p.shapes.map(Yu))), i(p.camera), a(/* @__PURE__ */ new Set()), s(null);
}
function Yu(t) {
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
      return Nu(t);
  }
}
function Nu(t) {
  throw new sc(`Unhandled canvas shape type: ${String(t)}.`);
}
const mi = (t) => t === "draw" || t === "highlighter";
function Pu({
  ref: t,
  containerRef: e,
  shapesRef: n,
  selectedRef: r,
  cameraRef: o,
  toolRef: i,
  activeColorRef: a,
  drawColorRef: s,
  setDrawColor: p,
  setActiveColor: m,
  past: u,
  future: y,
  controlled: d,
  isDarkMode: v,
  minZoom: x,
  maxZoom: b,
  onToolChange: h,
  setSelectedStrokeWidth: c,
  onDirty: l,
  commit: g,
  selectNow: f,
  selectionActions: w,
  viewportCentre: k,
  setShapes: C,
  setLocalShapes: S,
  setCamera: M,
  setEditingId: z,
  setAnnouncement: N,
  createId: I,
  addMindMapChild: F,
  addMindMapSibling: W,
  interactionRef: _,
  activeDrawRef: j,
  pendingDrawsRef: X,
  startPresentation: tt,
  stopPresentation: ft,
  isPresenting: mt
}) {
  const rt = Pt((A) => {
    const R = k(), D = ln({
      id: I(),
      x: A.x ?? R.x - A.w / 2,
      y: A.y ?? R.y - A.h / 2,
      ...A
    });
    if (!D) throw new Error("Canvas could not create a valid shape.");
    return g((V) => [...V, D]), f(/* @__PURE__ */ new Set([D.id])), h("select"), N(`${D.type} 추가됨`), D;
  }, [g, I, h, f, N, k]), st = Pt(() => Iu(n.current, v), [v, n]), xt = Pt(() => Gn(
    n.current,
    (r == null ? void 0 : r.current) ?? /* @__PURE__ */ new Set(),
    v
  ), [v, r, n]);
  xs(t, () => ({
    addNote: (A) => {
      rt({ type: "note", w: 180, h: 180, color: A, text: "" }), z(null);
    },
    addCard: (A, R, D, V) => {
      rt({ type: "card", w: 260, h: 150, text: A, category: R, cardStyle: D, color: V });
    },
    addText: () => {
      const A = rt({ type: "text", w: 220, h: 44, text: "" });
      z(A.id);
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
      g((D) => [...D, R]), f(/* @__PURE__ */ new Set([R.id])), h("select");
    },
    addImages: (A) => {
      const R = k();
      let D = R.y;
      const V = A.map((Z) => {
        const ht = ln({ id: I(), type: "image", ...Z, x: R.x - Z.w / 2, y: D });
        if (!ht) throw new Error("Invalid canvas image.");
        return D += Z.h + 32, ht;
      });
      g((Z) => [...Z, ...V]), n.current = [...n.current, ...V], f(new Set(V.map((Z) => Z.id))), z(null), h("select");
    },
    addImage: (A, R, D, V) => {
      rt({ type: "image", w: D, h: V, src: A, fileName: R });
    },
    addFileCard: (A, R, D) => {
      rt({ type: "rect", w: 260, h: 120, color: "purple", text: D, src: R, fileName: A });
    },
    updateShapeText: (A, R) => {
      g((D) => D.map((V) => V.id === A && !V.locked ? { ...V, text: R, html: void 0 } : V));
    },
    setSelectedStrokeWidth: c,
    // While a pen tool is active the "active colour" is the pen colour, so
    // hosts that drive the palette through the handle see the same thing the
    // user sees on the canvas. Other tools keep the note/shape colour.
    setActiveColor: (A) => {
      mi(i.current) ? p(A) : m(A);
    },
    getActiveColor: () => mi(i.current) ? s.current : a.current,
    setTool: h,
    undo: () => {
      const A = u.current.pop();
      A && (y.current.push(n.current), C(A), f(/* @__PURE__ */ new Set()), z(null), l(), N("실행 취소"));
    },
    redo: () => {
      const A = y.current.pop();
      A && (u.current.push(n.current), C(A), f(/* @__PURE__ */ new Set()), z(null), l(), N("다시 실행"));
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
      const V = (ht = e.current) == null ? void 0 : ht.getBoundingClientRect(), Z = Sa(D);
      return V && Z && V.width > 0 && V.height > 0 && M((L) => {
        const T = cn(Z, V.width, V.height, x, b);
        return T.z < L.z ? T : L;
      }), D.map((L) => L.id);
    },
    zoomBy: (A) => {
      M((R) => {
        var L;
        const D = (L = e.current) == null ? void 0 : L.getBoundingClientRect(), V = Math.min(b, Math.max(x, R.z * A));
        if (!D) return { ...R, z: V };
        const Z = R.x + D.width / 2 / R.z, ht = R.y + D.height / 2 / R.z;
        return { x: Z - D.width / 2 / V, y: ht - D.height / 2 / V, z: V };
      });
    },
    zoomTo: (A) => {
      M((R) => {
        var L;
        const D = (L = e.current) == null ? void 0 : L.getBoundingClientRect(), V = Math.min(b, Math.max(x, A));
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
        const H = zt(Y);
        D = Math.min(D, H.minX), V = Math.min(V, H.minY), Z = Math.max(Z, H.maxX), ht = Math.max(ht, H.maxY);
      }
      const L = 80, T = Math.min(b, Math.max(
        x,
        Math.min(R.width / (Z - D + L * 2), R.height / (ht - V + L * 2))
      ));
      M({
        x: (D + Z) / 2 - R.width / 2 / T,
        y: (V + ht) / 2 - R.height / 2 / T,
        z: T
      });
    },
    listFrames: () => Gr(n.current),
    startPresentation: tt,
    stopPresentation: ft,
    isPresenting: mt,
    focusShape: (A) => {
      var ht;
      const R = n.current.find((L) => L.id === A), D = (ht = e.current) == null ? void 0 : ht.getBoundingClientRect();
      if (!R || !D) return;
      const V = zt(R), Z = cn(V, D.width, D.height, x, b);
      M({ ...Z, z: Math.min(Z.z, 1) });
    },
    autoLayout: () => Xu(n.current, g, () => N("자동 배치 완료")),
    exportSvg: st,
    exportPng: () => Mn(st),
    exportSvgForSelection: xt,
    exportPngForSelection: () => Mn(xt),
    getSnapshot: () => ({ version: "canvas-v1", shapes: n.current, camera: o.current }),
    isInteracting: () => ((_ == null ? void 0 : _.current.kind) ?? "none") !== "none" || !!(j != null && j.current) || ((X == null ? void 0 : X.current.length) ?? 0) > 0,
    loadSnapshot: (A) => zu(A, {
      controlled: d,
      past: u,
      future: y,
      setLocalShapes: S,
      setCamera: M,
      selectNow: f,
      setEditingId: z
    })
  }), [
    rt,
    F,
    W,
    st,
    xt,
    g,
    I,
    v,
    b,
    x,
    l,
    h,
    w,
    f,
    M,
    z,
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
function Eu(t) {
  return t.altKey || !t.ctrlKey && !t.metaKey ? null : t.code === "KeyZ" ? t.shiftKey ? "redo" : "undo" : t.code === "KeyY" ? "redo" : null;
}
function Lu(t) {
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
function Tu(t) {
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
function Du({
  containerRef: t,
  editorRef: e,
  shapesRef: n,
  selectedRef: r,
  editingIdRef: o,
  interactionRef: i,
  applyInteraction: a,
  toolRef: s,
  past: p,
  future: m,
  textualTypes: u,
  setIsSpaceDown: y,
  setEditingId: d,
  setShapes: v,
  setAnnouncement: x,
  commit: b,
  deleteSelection: h,
  selectNow: c,
  onDirty: l,
  onToolChange: g,
  viewActionsRef: f,
  createId: w,
  selectionActions: k,
  addMindMapChild: C,
  addMindMapSibling: S,
  presentingRef: M,
  presentationActionsRef: z
}) {
  const N = Pt((I, F) => {
    const W = r.current;
    W.size !== 0 && b((_) => _.map((j) => {
      var X;
      return W.has(j.id) && !j.locked ? {
        ...j,
        x: j.x + I,
        y: j.y + F,
        points: (X = j.points) == null ? void 0 : X.map(([tt, ft]) => [tt + I, ft + F])
      } : j;
    }));
  }, [b, r]);
  Wt(() => {
    const I = (X) => {
      const tt = X;
      return !!tt && (tt.tagName === "INPUT" || tt.tagName === "TEXTAREA" || tt.isContentEditable);
    }, F = (X) => X instanceof Element && !!X.closest("input, select, button, textarea, option, label, [data-canvas-control]"), W = (X) => {
      var D, V, Z, ht, L, T, G, Y, H, et, nt, Ct, yt, Et, $t, lt, Ft, Ot, kt, Mt, Zt, ie;
      const tt = t.current, ft = document.activeElement, mt = X.target instanceof Node && !!(tt != null && tt.contains(X.target)), rt = !!tt && (ft === tt || tt.contains(ft));
      if (!mt && !rt) return;
      if (M != null && M.current) {
        if (F(X.target) && (X.code === "Space" || X.key === "Enter") || X.key === "Tab" || X.ctrlKey || X.metaKey || X.altKey) return;
        const q = Tu(X);
        if (q) {
          X.preventDefault();
          const J = z == null ? void 0 : z.current;
          q === "next" ? (D = J == null ? void 0 : J.next) == null || D.call(J) : q === "previous" ? (V = J == null ? void 0 : J.previous) == null || V.call(J) : q === "first" ? (Z = J == null ? void 0 : J.first) == null || Z.call(J) : q === "last" ? (ht = J == null ? void 0 : J.last) == null || ht.call(J) : (L = J == null ? void 0 : J.end) == null || L.call(J);
        } else F(X.target) || X.preventDefault();
        return;
      }
      if (F(X.target)) return;
      if (X.code === "Space" && !I(X.target)) {
        y(!0), X.preventDefault();
        return;
      }
      if (I(X.target)) {
        if (X.key === "Escape")
          X.preventDefault(), d(null), (T = e.current) == null || T.blur(), (G = t.current) == null || G.focus();
        else if ((X.key === "Delete" || X.key === "Backspace") && !o.current) {
          const q = r.current;
          h(q) && X.preventDefault();
        }
        return;
      }
      const st = r.current, xt = Eu(X);
      if (xt) {
        if (X.preventDefault(), xt === "redo") {
          const q = m.current.pop();
          q && (p.current.push(n.current), v(q), l(), x("다시 실행"));
        } else {
          const q = p.current.pop();
          q && (m.current.push(n.current), v(q), l(), x("실행 취소"));
        }
        c(/* @__PURE__ */ new Set());
        return;
      }
      const A = X.metaKey || X.ctrlKey;
      if (A && X.key.toLowerCase() === "c") {
        X.preventDefault(), k.copySelected();
        return;
      }
      if (A && X.key.toLowerCase() === "v") return;
      if (A && X.key.toLowerCase() === "d") {
        X.preventDefault(), k.duplicateSelected();
        return;
      }
      if (A && X.key.toLowerCase() === "g") {
        if (X.preventDefault(), X.shiftKey)
          st.size > 0 && (b((q) => q.map((J) => st.has(J.id) ? { ...J, groupId: void 0 } : J)), x("그룹 해제됨"));
        else if (st.size > 1) {
          const q = w("g");
          b((J) => J.map((St) => st.has(St.id) ? { ...St, groupId: q } : St)), x(`${st.size}개 그룹화됨`);
        }
        return;
      }
      if (A && X.shiftKey && X.code === "KeyL") {
        X.preventDefault(), st.size > 0 && k.toggleLocked();
        return;
      }
      if (A && X.key.toLowerCase() === "a") {
        X.preventDefault(), c(new Set(n.current.map((q) => q.id))), x(`전체 ${n.current.length}개 선택됨`);
        return;
      }
      if (X.key === "Delete" || X.key === "Backspace") {
        h(st) && X.preventDefault();
        return;
      }
      if (X.altKey && !X.metaKey && !X.ctrlKey && (X.code === "ArrowRight" || X.code === "ArrowDown")) {
        if (X.repeat) {
          X.preventDefault();
          return;
        }
        if (X.code === "ArrowRight" ? C() : S()) {
          X.preventDefault();
          return;
        }
      }
      if (X.key.startsWith("Arrow")) {
        X.preventDefault();
        const q = X.shiftKey ? 10 : 1;
        X.key === "ArrowLeft" && N(-q, 0), X.key === "ArrowRight" && N(q, 0), X.key === "ArrowUp" && N(0, -q), X.key === "ArrowDown" && N(0, q);
        return;
      }
      if (X.key === "Tab" && !o.current && n.current.length > 0) {
        X.preventDefault();
        const q = ((Y = n.current.find((It) => st.has(It.id))) == null ? void 0 : Y.id) ?? null, J = Mu(n.current, q, X.shiftKey ? -1 : 1);
        if (!J) return;
        c(/* @__PURE__ */ new Set([J])), (et = (H = f == null ? void 0 : f.current) == null ? void 0 : H.revealShape) == null || et.call(H, J);
        const St = n.current.find((It) => It.id === J);
        St && x(`${St.type} 선택됨: ${fn(St) || "내용 없음"}`);
        return;
      }
      if ((X.metaKey || X.ctrlKey) && !X.altKey && X.code === "KeyF") {
        X.preventDefault(), (Ct = (nt = f == null ? void 0 : f.current) == null ? void 0 : nt.openFind) == null || Ct.call(nt);
        return;
      }
      if (X.altKey && !X.metaKey && !X.ctrlKey && X.code === "Digit1") {
        X.preventDefault(), (Et = (yt = f == null ? void 0 : f.current) == null ? void 0 : yt.fitAll) == null || Et.call(yt);
        return;
      }
      if (X.altKey && !X.metaKey && !X.ctrlKey && X.code === "Digit2") {
        X.preventDefault(), (lt = ($t = f == null ? void 0 : f.current) == null ? void 0 : $t.fitSelection) == null || lt.call($t);
        return;
      }
      if (X.altKey && !X.metaKey && !X.ctrlKey && X.code === "Digit3") {
        X.preventDefault(), (Ot = (Ft = f == null ? void 0 : f.current) == null ? void 0 : Ft.zoomMax) == null || Ot.call(Ft);
        return;
      }
      if (!o.current && (X.code === "BracketRight" || X.code === "BracketLeft") && !X.metaKey && !X.ctrlKey && !X.altKey) {
        X.preventDefault(), (Mt = (kt = f == null ? void 0 : f.current) == null ? void 0 : kt.smartZoom) == null || Mt.call(kt, X.code === "BracketRight" ? 1 : -1);
        return;
      }
      if (X.key === "Enter" && st.size === 1) {
        const q = n.current.find((J) => st.has(J.id));
        q && !q.locked && u.includes(q.type) && (X.preventDefault(), d(q.id));
        return;
      }
      if (X.key === "Escape") {
        if (i.current.kind === "connect") {
          X.preventDefault(), a({ kind: "none" });
          return;
        }
        if (o.current) {
          X.preventDefault(), d(null), (Zt = e.current) == null || Zt.blur(), (ie = t.current) == null || ie.focus(), g("select");
          return;
        }
        c(/* @__PURE__ */ new Set()), g("select");
        return;
      }
      const R = Lu(X);
      R && (X.preventDefault(), s.current = R, g(R));
    }, _ = (X) => {
      const tt = t.current;
      !tt || !(document.activeElement === tt || tt.contains(document.activeElement)) || X.code === "Space" && y(!1);
    }, j = (X) => {
      const tt = t.current;
      if (!tt) return;
      const ft = document.activeElement, mt = ft === tt || tt.contains(ft), rt = X.target instanceof Node && tt.contains(X.target);
      if (!mt && !rt || I(X.target) || I(ft) || F(X.target)) return;
      const st = fu(X.clipboardData);
      X.preventDefault(), k.pasteContent(st).then((xt) => {
        xt || x("붙여넣을 내용이 없습니다");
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
    g,
    p,
    c,
    r,
    x,
    d,
    y,
    v,
    k,
    n,
    u,
    s
  ]);
}
function tr(t) {
  return t.pointerType === "pen";
}
function Fu() {
  return typeof navigator < "u" && navigator.maxTouchPoints > 0 ? !0 : typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(any-pointer: coarse)").matches;
}
function Ou(t, e) {
  return e && tr(t);
}
function Au(t, e) {
  return !t || tr(e);
}
function Ue(t, e) {
  return [(t[0] - e.x) * e.z, (t[1] - e.y) * e.z];
}
function pi(t, e, n, r, o, i) {
  if (r === "raw") {
    let u = t[t.length - 1];
    for (let y = 0; y < e.length; y++) {
      const d = e[y];
      if (t.length >= Fe.maxDrawPoints) return;
      if (!(u && d[0] === u[0] && d[1] === u[1])) {
        if (t.push(d), o) {
          const v = i == null ? void 0 : i[y], x = o.length > 0 ? o[o.length - 1] : 0.5;
          o.push(v !== void 0 && Number.isFinite(v) && v > 0 ? Math.min(1, v) : x);
        }
        u = d;
      }
    }
    return;
  }
  const a = Math.max(n, 0.1), s = 0.05 / a, p = 4 / a;
  let m = t[t.length - 1];
  for (const u of e) {
    if (!m) {
      t.push(u), m = u;
      continue;
    }
    const y = u[0] - m[0], d = u[1] - m[1], v = Math.hypot(y, d);
    if (v < s) continue;
    const x = Math.max(1, Math.ceil(v / p)), b = Math.min(x, Fe.maxDrawPoints - t.length);
    if (b <= 0) return;
    for (let h = 1; h <= b; h++) {
      const c = [
        m[0] + y * (h / x),
        m[1] + d * (h / x)
      ];
      t.push(c);
    }
    m = t[t.length - 1];
  }
}
function Wu(t) {
  const e = (t.points ?? []).map(([s, p]) => [s, p]);
  if (e.length === 0) return t;
  let n = e[0][0], r = e[0][1], o = n, i = r;
  for (const [s, p] of e)
    n = Math.min(n, s), r = Math.min(r, p), o = Math.max(o, s), i = Math.max(i, p);
  const a = { ...t, points: e, x: n, y: r, w: o - n, h: i - r };
  return t.pressures && t.pressures.length === e.length ? a.pressures = [...t.pressures] : delete a.pressures, a;
}
function xi(t, e, n) {
  if (e.type !== "draw") return;
  const r = e.points ?? [];
  if (r.length === 0) return;
  const o = e.strokeWidth ?? 3, i = e.drawMode ?? "pen", a = In(e);
  if (t.save(), t.globalAlpha = i === "highlighter" ? 0.35 : 1, t.fillStyle = a, r.length === 1 && e.inkStyle === void 0) {
    const [u, y] = Ue(r[0], n);
    t.beginPath(), t.arc(u, y, Math.max(jn(o, i) * n.z, 0.5), 0, Math.PI * 2), t.fill(), t.restore();
    return;
  }
  if (typeof Path2D == "function") {
    const u = Hr(e);
    t.scale(n.z, n.z), t.translate(-n.x, -n.y);
    const y = new Path2D(u.d);
    u.filled ? t.fill(y) : (t.strokeStyle = a, t.lineWidth = u.width, t.lineCap = "round", t.lineJoin = "round", t.stroke(y)), t.restore();
    return;
  }
  if (r.length === 1 || e.inkStyle === "raw" && r.every(([u, y]) => u === r[0][0] && y === r[0][1])) {
    const [u, y] = Ue(r[0], n);
    t.beginPath(), t.arc(u, y, jn(o, i) * n.z, 0, Math.PI * 2), t.fill(), t.restore();
    return;
  }
  if (Ji(e)) {
    const u = Qi(r, e.pressures, o);
    if (u.length > 0) {
      t.beginPath();
      const [y, d] = Ue([u[0][0], u[0][1]], n);
      t.moveTo(y, d);
      for (let v = 1; v < u.length; v++) {
        const [x, b] = Ue([u[v][0], u[v][1]], n);
        t.lineTo(x, b);
      }
      t.closePath(), t.fill();
    }
    t.restore();
    return;
  }
  if (e.inkStyle === "raw") {
    t.beginPath();
    const u = r.map((v) => Ue(v, n));
    t.moveTo(u[0][0], u[0][1]);
    for (let v = 1; v < u.length - 1; v++) {
      const [x, b] = u[v], [h, c] = u[v + 1];
      t.quadraticCurveTo(x, b, (x + h) / 2, (b + c) / 2);
    }
    const [y, d] = u[u.length - 1];
    t.lineTo(y, d), t.strokeStyle = a, t.lineWidth = jn(o, i) * 2 * n.z, t.lineCap = "round", t.lineJoin = "round", t.stroke(), t.restore();
    return;
  }
  const s = Zi(r, o, i);
  if (s.length === 0) {
    t.restore();
    return;
  }
  t.beginPath();
  const [p, m] = Ue([s[0][0], s[0][1]], n);
  t.moveTo(p, m);
  for (let u = 1; u < s.length; u++) {
    const [y, d] = Ue([s[u][0], s[u][1]], n);
    t.lineTo(y, d);
  }
  t.closePath(), t.fill(), t.restore();
}
function _u(t, e, n, r) {
  const o = Math.max(1, Math.min(2, r)), i = Math.max(1, Math.round(e * o)), a = Math.max(1, Math.round(n * o));
  return t.width !== i && (t.width = i), t.height !== a && (t.height = a), t.style.width = `${e}px`, t.style.height = `${n}px`, o;
}
function er(t, e, n, r, o = 1) {
  var s;
  if (!t) return;
  const i = (s = t.getContext) == null ? void 0 : s.call(t, "2d");
  if (!i) return;
  const a = Math.max(1, Math.min(2, o || 1));
  i.setTransform(1, 0, 0, 1, 0, 0), i.clearRect(0, 0, t.width, t.height), i.setTransform(a, 0, 0, a, 0, 0);
  for (const p of e) xi(i, p, r);
  n && xi(i, n, r), i.setTransform(1, 0, 0, 1, 0, 0);
}
const Hu = 400;
function Ku({
  drawing: t,
  containerRef: e,
  editorRef: n,
  pointers: r,
  interactionRef: o,
  editingIdRef: i,
  cameraRef: a,
  shapesRef: s,
  selectedRef: p,
  toolRef: m,
  penModeRef: u,
  activeColorRef: y,
  drawColorRef: d,
  drawCustomColorRef: v,
  drawStrokeWidth: x,
  drawInkStyle: b,
  eraserSettings: h,
  camera: c,
  shapes: l,
  selected: g,
  isSpaceDown: f,
  textualTypes: w,
  setShapes: k,
  setEditingId: C,
  applyInteraction: S,
  selectNow: M,
  beginHistory: z,
  cancelHistory: N,
  commit: I,
  onToolChange: F,
  expandToGroups: W,
  toPage: _,
  createId: j,
  liveStrokeCanvasRef: X,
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
      const Et = new Map(s.current.map((lt) => [lt.id, lt])), $t = [...s.current].reverse().find((lt) => w.includes(lt.type) && un(lt, nt.x, nt.y, a.current.z, Et, s.current));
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
    if (!u.current && Ou(Y, nt || Fu()) && (N(), r.current.clear(), tt.current = null, er(
      X.current,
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
    if (!Au(u.current, Y)) {
      Y.cancelable && Y.preventDefault();
      return;
    }
    tr(Y) && o.current.kind === "drawing" && t.finish(), u.current && tr(Y) && (o.current.kind === "none" || o.current.kind === "pinch") && (r.current.clear(), S({ kind: "none" }));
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
    const lt = _(Y.clientX, Y.clientY), Ft = p.current;
    if (yt || (C(null), (Zt = n.current) == null || Zt.blur(), (ie = e.current) == null || ie.focus()), H === "draw" || H === "highlighter") {
      const J = new Map(l.map((Lt) => [Lt.id, Lt])), St = [...l].reverse().find((Lt) => Lt.type === "note" && un(Lt, lt.x, lt.y, c.z, J, l)), It = {
        id: rt(),
        type: "draw",
        x: lt.x,
        y: lt.y,
        w: 0,
        h: 0,
        points: [[lt.x, lt.y]],
        color: d.current,
        ...v.current ? { strokeColor: v.current } : {},
        strokeWidth: x,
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
    if (H === "arrow" || H === "frame" || cc.includes(H)) {
      const J = H, St = H === "arrow" ? { id: rt(), type: "arrow", x: lt.x, y: lt.y, w: 0, h: 0, color: y.current } : H === "frame" ? { id: rt(), type: "frame", x: lt.x, y: lt.y, w: 0, h: 0, text: "프레임" } : { id: rt(), type: J, x: lt.x, y: lt.y, w: 0, h: 0, color: y.current, text: "" };
      z(), k((It) => [...It, St]), S({ kind: "creating", id: St.id, startX: lt.x, startY: lt.y });
      return;
    }
    if (H === "note" || H === "text") {
      xt(Y.clientX, Y.clientY);
      return;
    }
    if (H === "eraser") {
      z();
      const J = h ?? on, St = eo[J.size] ?? ra, It = { inkOnly: J.inkOnly, wholeStroke: J.wholeStroke };
      k((Lt) => Rc(Lt, lt.x, lt.y, St, c.z, It)), S({ kind: "erasing", lastX: lt.x, lastY: lt.y, radius: St, ...It });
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
    const Ot = new Map(l.map((J) => [J.id, J])), kt = i.current ? l.find((J) => J.id === i.current) : void 0, Mt = yt && kt ? kt : [...l].reverse().find((J) => un(J, lt.x, lt.y, c.z, Ot, l));
    if (!Mt)
      st.current = null;
    else {
      const J = Date.now(), St = !Y.shiftKey && w.includes(Mt.type) && ((q = st.current) == null ? void 0 : q.id) === Mt.id && J - st.current.time < Hu, It = St && !Mt.locked ? Mt.id : void 0;
      st.current = St ? null : { id: Mt.id, time: J };
      const Lt = Y.shiftKey ? new Set(Ft).add(Mt.id) : Ft.has(Mt.id) ? Ft : /* @__PURE__ */ new Set([Mt.id]), Bt = W(Lt);
      M(Bt);
      const Ht = /* @__PURE__ */ new Map(), Se = new Set(l.filter((Xt) => !Xt.locked).map((Xt) => Xt.id));
      for (const Xt of l) {
        if (Xt.locked) continue;
        const Jt = Xt.parentId !== void 0 && Bt.has(Xt.parentId) && Se.has(Xt.parentId);
        (Bt.has(Xt.id) || Jt) && Ht.set(Xt.id, Xt);
      }
      for (const Xt of l) {
        if (Xt.type !== "frame" || Xt.locked || !Bt.has(Xt.id)) continue;
        const Jt = zt(Xt);
        for (const Vt of l) {
          if (Vt.id === Xt.id || Vt.locked || Ht.has(Vt.id)) continue;
          const ae = le(Vt);
          ae.x >= Jt.minX && ae.x <= Jt.maxX && ae.y >= Jt.minY && ae.y <= Jt.maxY && Ht.set(Vt.id, Vt);
        }
      }
      if (Ht.size === 0) return;
      z(), S({ kind: "move", startX: lt.x, startY: lt.y, origin: Ht, editOnReleaseId: It });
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
    H.locked || (Y.stopPropagation(), r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY }), z(), S({ kind: "resize", id: H.id, handle: et, start: H }));
  }, onRotateHandleDown: (Y, H) => {
    if (Y.stopPropagation(), H.locked) return;
    r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY });
    const et = _(Y.clientX, Y.clientY), nt = le(H);
    z(), S({
      kind: "rotate",
      id: H.id,
      startAngle: Math.atan2(et.y - nt.y, et.x - nt.x),
      startRotation: H.rotation ?? 0
    });
  }, onSelectionRotateHandleDown: (Y) => {
    Y.stopPropagation(), Y.cancelable && Y.preventDefault();
    const H = s.current, et = [...p.current].filter((yt) => H.some((Et) => Et.id === yt && !Et.locked)), nt = va(H, new Set(et));
    if (!nt) return;
    r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY });
    try {
      Y.currentTarget.setPointerCapture(Y.pointerId);
    } catch {
    }
    const Ct = _(Y.clientX, Y.clientY);
    z(), S({ kind: "rotate-selection", ids: et, pivot: nt, startAngle: Math.atan2(Ct.y - nt.y, Ct.x - nt.x), start: H });
  }, onConnectHandleDown: (Y, H) => {
    Y.stopPropagation(), r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY });
    const et = _(Y.clientX, Y.clientY);
    S({ kind: "connect", fromId: H.id, toX: et.x, toY: et.y, hoverId: null });
  }, onBendHandleDown: (Y, H) => {
    Y.stopPropagation(), !H.locked && (r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY }), z(), S({ kind: "bend", id: H.id }));
  }, onOrthogonalSegmentHandleDown: (Y, H, et) => {
    Y.stopPropagation(), r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY }), !H.locked && (z(), S({ kind: "orthogonal-segment", id: H.id, segmentIndex: et }));
  }, onArrowEndpointDown: (Y, H, et) => {
    Y.stopPropagation(), !H.locked && (r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY }), z(), S({ kind: "arrow-endpoint", id: H.id, endpoint: et, hoverId: null }));
  } };
}
function Bu({
  pointers: t,
  interactionRef: e,
  cameraRef: n,
  toPage: r,
  shapesRef: o,
  setShapes: i,
  setEditingId: a,
  setEraserPos: s,
  setGuides: p,
  setAnnouncement: m,
  applyInteraction: u,
  selectNow: y,
  expandToGroups: d,
  endHistory: v,
  commit: x,
  onToolChange: b,
  createId: h,
  drawing: c
}) {
  const l = h;
  Wt(() => {
    const g = (f) => {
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
        if (p([]), w.kind === "lasso") {
          if (f.type === "pointerup") {
            const S = r(f.clientX, f.clientY), M = w.points[w.points.length - 1], z = M && Math.hypot(S.x - M.x, S.y - M.y) > 1e-9 ? [...w.points, S] : w.points, N = z.length >= 3 ? o.current.filter((F) => !F.locked && Ac(le(F), z)).map((F) => F.id) : [], I = w.additive ? w.baseSelection : [];
            y(d(/* @__PURE__ */ new Set([...I, ...N]))), m(N.length > 0 ? `${N.length}개 올가미 선택됨` : "올가미 안에 선택할 항목이 없습니다");
          }
          u({ kind: "none" });
          return;
        }
        if (w.kind === "erasing") {
          if (f.type === "pointerup") {
            const S = r(f.clientX, f.clientY);
            i((M) => to(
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
          const z = { x: w.toX, y: w.toY }, N = le(M);
          if (!w.hoverId && Math.hypot(z.x - N.x, z.y - N.y) < 30) return;
          const I = [];
          let F = w.hoverId, W = null;
          if (!F) {
            const j = ro(
              M,
              { x: z.x - Math.abs(M.w) / 2, y: z.y - Math.abs(M.h) / 2 },
              l()
            );
            I.push(j), W = j, F = j.id;
          }
          const _ = cr(M.id, F, l());
          I.push(_), x((j) => [...j, ...I]), W ? (y(/* @__PURE__ */ new Set([W.id])), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (X) => {
            X();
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
            const z = Math.abs(M.w) < 4 && Math.abs(M.h) < 4 ? {
              ...M,
              w: M.type === "arrow" ? 200 : M.type === "frame" ? 480 : 180,
              h: M.type === "arrow" ? 0 : M.type === "frame" ? 320 : 120
            } : M;
            if (z.type === "arrow") return z;
            const N = qt(z);
            return { ...z, x: N.minX, y: N.minY, w: N.maxX - N.minX, h: N.maxY - N.minY };
          })), v(), y(/* @__PURE__ */ new Set([w.id])), b("select"), u({ kind: "none" });
          return;
        }
        if ((w.kind === "move" || w.kind === "resize" || w.kind === "rotate" || w.kind === "rotate-selection" || w.kind === "orthogonal-segment" || w.kind === "arrow-endpoint") && v(), w.kind === "move" && w.editOnReleaseId && f.type === "pointerup") {
          const S = r(f.clientX, f.clientY);
          Math.hypot(S.x - w.startX, S.y - w.startY) * n.current.z <= tl && a(w.editOnReleaseId);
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
    p,
    s,
    i,
    o,
    r,
    x
  ]);
}
function oo() {
  return typeof navigator > "u" ? !1 : /iPad|iPhone|iPod/.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
}
function Vr(t) {
  let e = [];
  if (!oo() && typeof t.getCoalescedEvents == "function")
    try {
      e = t.getCoalescedEvents();
    } catch {
    }
  return [...e, t].filter((n) => Number.isFinite(n.clientX) && Number.isFinite(n.clientY));
}
function ju({
  objectSnapEnabled: t,
  containerRef: e,
  pointers: n,
  interactionRef: r,
  cameraRef: o,
  shapesRef: i,
  setCamera: a,
  setShapes: s,
  setEraserPos: p,
  setGuides: m,
  applyInteraction: u,
  selectNow: y,
  expandToGroups: d,
  toPage: v,
  drawing: x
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
        const [k, C] = [...n.current.values()], S = Math.hypot(C.x - k.x, C.y - k.y) || 1, M = (k.x + C.x) / 2, z = (k.y + C.y) / 2, N = (f = e.current) == null ? void 0 : f.getBoundingClientRect();
        if (!N) return;
        const I = Math.min(Qc, Math.max(Jc, c.startZoom * (S / c.startDist))), F = c.camX + (c.startMidX - N.left) / c.startZoom, W = c.camY + (c.startMidY - N.top) / c.startZoom;
        a({ x: F - (M - N.left) / I, y: W - (z - N.top) / I, z: I });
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
      const g = v(h.clientX, h.clientY);
      if (c.kind === "erasing") {
        const k = Vr(h).map((M) => v(M.clientX, M.clientY)), C = [{ x: c.lastX, y: c.lastY }, ...k];
        s((M) => {
          let z = M;
          for (let N = 1; N < C.length; N++)
            z = to(z, C[N - 1], C[N], c.radius, l.z, c);
          return z;
        });
        const S = k.at(-1);
        S && (p(S), u({ ...c, lastX: S.x, lastY: S.y }));
        return;
      }
      if (c.kind === "connect") {
        const k = i.current, C = new Map(k.map((M) => [M.id, M])), S = [...k].reverse().find((M) => M.id !== c.fromId && Zn.includes(M.type) && un(M, g.x, g.y, l.z, C, k));
        u({ ...c, toX: g.x, toY: g.y, hoverId: (S == null ? void 0 : S.id) ?? null });
        return;
      }
      if (c.kind === "bend") {
        const k = i.current, C = k.find((_) => _.id === c.id);
        if (!C) return;
        const S = he(C, new Map(k.map((_) => [_.id, _])), k), M = S.end.x - S.start.x, z = S.end.y - S.start.y, N = Math.hypot(M, z) || 1, I = (S.start.x + S.end.x) / 2, F = (S.start.y + S.end.y) / 2, W = (g.x - I) * (-z / N) + (g.y - F) * (M / N);
        s((_) => _.map((j) => j.id === c.id ? { ...j, bend: W } : j));
        return;
      }
      if (c.kind === "orthogonal-segment") {
        const k = i.current, C = k.find((W) => W.id === c.id);
        if (!C) return;
        const S = he(C, new Map(k.map((W) => [W.id, W])), k), M = S.routing === "orthogonal" ? S.pathPoints : void 0;
        if (!M || M.length < 2) return;
        const z = M[c.segmentIndex], N = M[c.segmentIndex + 1];
        if (!z || !N) return;
        const I = z.x === N.x ? g.x : g.y, F = pc(M, c.segmentIndex, I);
        s((W) => W.map((_) => _.id === c.id ? { ..._, routing: "orthogonal", orthogonalVariant: void 0, orthogonalWaypoints: F.slice(1, -1).map((j) => ({ x: j.x, y: j.y })) } : _));
        return;
      }
      if (c.kind === "arrow-endpoint") {
        const k = i.current, C = k.find((F) => F.id === c.id);
        if (!C) return;
        const S = new Map(k.map((F) => [F.id, F])), M = he(C, S, k), z = c.endpoint === "start" ? M.end : M.start, N = [...k].reverse().find((F) => F.id !== C.id && Zn.includes(F.type) && un(F, g.x, g.y, l.z, S, k)), I = N ? qe(N, z.x, z.y) : { x: g.x, y: g.y };
        u({ ...c, hoverId: (N == null ? void 0 : N.id) ?? null }), s((F) => F.map((W) => {
          if (W.id !== C.id) return W;
          const _ = c.endpoint === "start" ? I : z, j = c.endpoint === "end" ? I : z;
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
        u({ ...c, curX: g.x, curY: g.y });
        const k = Math.min(c.startX, g.x), C = Math.max(c.startX, g.x), S = Math.min(c.startY, g.y), M = Math.max(c.startY, g.y), z = Math.min(c.screenStartX, h.clientX), N = Math.max(c.screenStartX, h.clientX), I = Math.min(c.screenStartY, h.clientY), F = Math.max(c.screenStartY, h.clientY), W = /* @__PURE__ */ new Map();
        (w = e.current) == null || w.querySelectorAll("[data-canvas-shape-id]").forEach((j) => {
          const X = j.dataset.canvasShapeId;
          X && W.set(X, j.getBoundingClientRect());
        });
        const _ = i.current.filter((j) => {
          if (j.locked) return !1;
          const X = W.get(j.id);
          if (X)
            return X.right >= z && X.left <= N && X.bottom >= I && X.top <= F;
          const tt = zt(j);
          return tt.maxX >= k && tt.minX <= C && tt.maxY >= S && tt.minY <= M;
        }).map((j) => j.id);
        y(d(new Set(_)));
        return;
      }
      if (c.kind === "lasso") {
        const k = 2 / Math.max(l.z, 0.1);
        let C = c.points;
        for (const S of Vr(h)) {
          const M = v(S.clientX, S.clientY), z = C[C.length - 1];
          (!z || Math.hypot(M.x - z.x, M.y - z.y) >= k) && (C = [...C, M]);
        }
        C !== c.points && u({ ...c, points: C });
        return;
      }
      if (c.kind === "move") {
        let k = g.x - c.startX, C = g.y - c.startY;
        const S = c.origin;
        if (t) {
          const M = (() => {
            let I = 1 / 0, F = 1 / 0, W = -1 / 0, _ = -1 / 0;
            return S.forEach((j) => {
              const X = zt({ ...j, x: j.x + k, y: j.y + C });
              I = Math.min(I, X.minX), F = Math.min(F, X.minY), W = Math.max(W, X.maxX), _ = Math.max(_, X.maxY);
            }), { minX: I, minY: F, maxX: W, maxY: _ };
          })(), z = i.current.filter((I) => !S.has(I.id)), N = Uc(M, z, l.z);
          k += N.dx, C += N.dy, m(N.guides);
        } else
          m([]);
        s((M) => M.map((z) => {
          var I;
          const N = S.get(z.id);
          return N ? {
            ...z,
            x: N.x + k,
            y: N.y + C,
            points: (I = N.points) == null ? void 0 : I.map(([F, W]) => [F + k, W + C]),
            ...N.type === "arrow" && N.orthogonalWaypoints ? { orthogonalWaypoints: N.orthogonalWaypoints.map((F) => ({ x: F.x + k, y: F.y + C })) } : {}
          } : z;
        }));
        return;
      }
      if (c.kind === "drawing") {
        if (c.pointerId !== h.pointerId) return;
        x.move(h);
        return;
      }
      if (c.kind === "creating") {
        s((k) => k.map((C) => C.id === c.id ? { ...C, w: g.x - c.startX, h: g.y - c.startY } : C));
        return;
      }
      if (c.kind === "rotate") {
        const k = i.current.find((z) => z.id === c.id);
        if (!k) return;
        const C = le(k), S = Math.atan2(g.y - C.y, g.x - C.x);
        let M = c.startRotation + (S - c.startAngle);
        h.shiftKey && (M = Math.round(M / (Math.PI / 12)) * (Math.PI / 12)), s((z) => z.map((N) => N.id === c.id ? { ...N, rotation: M } : N));
        return;
      }
      if (c.kind === "rotate-selection") {
        const { pivot: k } = c;
        let C = Math.atan2(g.y - k.y, g.x - k.x) - c.startAngle;
        h.shiftKey && (C = Math.round(C / (Math.PI / 12)) * (Math.PI / 12));
        const S = new Set(c.ids), M = new Map(Ur(c.start, S, C, k).filter((z, N) => z !== c.start[N]).map((z) => [z.id, z]));
        s((z) => z.map((N) => M.get(N.id) ?? N));
        return;
      }
      if (c.kind === "resize") {
        const { start: k, handle: C } = c, S = Vn(k, g.x, g.y);
        s((M) => M.map((z) => {
          if (z.id !== k.id) return z;
          let { x: N, y: I, w: F, h: W } = k;
          if (C.includes("e") && (F = Math.max(20, S.x - k.x)), C.includes("s") && (W = Math.max(20, S.y - k.y)), C.includes("w")) {
            const _ = k.x + k.w;
            N = Math.min(S.x, _ - 20), F = _ - N;
          }
          if (C.includes("n")) {
            const _ = k.y + k.h;
            I = Math.min(S.y, _ - 20), W = _ - I;
          }
          return { ...z, x: N, y: I, w: F, h: W, manualSize: z.type === "text" ? !0 : z.manualSize };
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
    x,
    d,
    r,
    t,
    n,
    y,
    i,
    v
  ]);
}
function Ru(t) {
  ju(t), Bu(t);
}
const Uu = Math.PI * 2;
function Cn(t, e) {
  return Math.hypot(t[0] - e[0], t[1] - e[1]);
}
function Gu(t) {
  let e = 0;
  for (let n = 1; n < t.length; n++) e += Cn(t[n - 1], t[n]);
  return e;
}
function io(t, e, n) {
  const r = n[0] - e[0], o = n[1] - e[1], i = r * r + o * o;
  if (i === 0) return Cn(t, e);
  const a = Math.max(0, Math.min(1, ((t[0] - e[0]) * r + (t[1] - e[1]) * o) / i));
  return Math.hypot(t[0] - (e[0] + a * r), t[1] - (e[1] + a * o));
}
function qr(t, e) {
  if (t.length < 3) return [...t];
  let n = 0, r = 0;
  for (let a = 1; a < t.length - 1; a++) {
    const s = io(t[a], t[0], t[t.length - 1]);
    s > n && (n = s, r = a);
  }
  if (n <= e) return [t[0], t[t.length - 1]];
  const o = qr(t.slice(0, r + 1), e), i = qr(t.slice(r), e);
  return [...o.slice(0, -1), ...i];
}
function gi(t, e) {
  let n = 0;
  for (const r of t) {
    let o = 1 / 0;
    for (let i = 0; i < e.length; i++)
      o = Math.min(o, io(r, e[i], e[(i + 1) % e.length]));
    n += o;
  }
  return n / t.length;
}
function Dr(t, e) {
  const n = [];
  for (let r = 0; r < t.length; r++) {
    const o = t[r], i = t[(r + 1) % t.length], a = Math.max(1, Math.ceil(Cn(o, i) / e));
    for (let s = 0; s < a; s++) {
      const p = s / a;
      n.push([o[0] + (i[0] - o[0]) * p, o[1] + (i[1] - o[1]) * p]);
    }
  }
  return n.push([t[0][0], t[0][1]]), n;
}
function vi(t, e, n, r, o) {
  const i = [];
  for (let a = 0; a <= o; a++) {
    const s = a / o * Uu;
    i.push([t + n * Math.cos(s), e + r * Math.sin(s)]);
  }
  return i;
}
function Vu(t, e = 24) {
  const n = [];
  for (const S of t) {
    const M = n[n.length - 1];
    (!M || Cn(M, S) > 0.01) && n.push(S);
  }
  if (n.length < 2) return null;
  let r = 1 / 0, o = 1 / 0, i = -1 / 0, a = -1 / 0;
  for (const [S, M] of n)
    r = Math.min(r, S), o = Math.min(o, M), i = Math.max(i, S), a = Math.max(a, M);
  const s = i - r, p = a - o, m = Math.hypot(s, p);
  if (m < e) return null;
  const u = n[0], y = n[n.length - 1], d = Gu(n), v = Cn(u, y);
  if (v >= m * 0.8 && Math.max(...n.map((M) => io(M, u, y))) <= Math.max(3, v * 0.07) && d <= v * 1.15)
    return { kind: "line", points: [[u[0], u[1]], [y[0], y[1]]] };
  if (v > Math.max(m * 0.25, 12) || n.length < 8) return null;
  const x = (r + i) / 2, b = (o + a) / 2, h = Math.max(s / 2, 1), c = Math.max(p / 2, 1);
  let l = 0;
  for (const [S, M] of n) {
    const z = Math.hypot((S - x) / h, (M - b) / c);
    l += Math.abs(z - 1) * Math.min(h, c);
  }
  l /= n.length;
  const g = [...n.slice(0, -1), u], f = qr(g, m * 0.09).slice(0, -1), w = f.length, k = w >= 3 ? gi(n, f) : 1 / 0, C = Math.max(2, m / 60);
  if (w >= 3 && w <= 6 && k < l * 0.8 && k <= m * 0.05) {
    if (w === 4) {
      const S = [[r, o], [i, o], [i, a], [r, a]];
      return gi(n, S) <= m * 0.06 ? { kind: "rectangle", points: Dr(S, C) } : { kind: "rectangle", points: Dr(f, C) };
    }
    return { kind: w === 3 ? "triangle" : "polygon", points: Dr(f, C) };
  }
  if (l <= Math.min(h, c) * 0.18 + 2) {
    const S = Math.abs(h - c) <= Math.max(h, c) * 0.15, M = (h + c) / 2;
    return S ? { kind: "circle", points: vi(x, b, M, M, 72) } : { kind: "ellipse", points: vi(x, b, h, c, 72) };
  }
  return null;
}
const qu = 550, Zu = 6, Ju = 28;
function Qu(t) {
  const e = pt(t);
  e.current = t;
  const n = pt([]), r = pt([]), o = pt(null), i = pt(null), a = pt(null), s = pt(null), p = ke(() => {
    const m = () => {
      s.current !== null && clearTimeout(s.current), s.current = null;
    }, u = () => {
      var k;
      s.current = null;
      const c = e.current, l = a.current, g = c.activeDrawRef.current;
      if (!c.holdToShape || !l || l.snapped || (g == null ? void 0 : g.id) !== l.shapeId || !g.points) return;
      v(), x();
      const f = Math.max(c.cameraRef.current.z, 0.1), w = Vu(g.points, Ju / f);
      if (w) {
        if (l.snapped = !0, g.pressures && g.pressures.length > 0) {
          const C = g.pressures.reduce((S, M) => S + M, 0) / g.pressures.length;
          g.pressures = w.points.map(() => C);
        }
        g.points = w.points, d(), (k = c.onShapeRecognized) == null || k.call(c, w.kind);
      }
    }, y = (c, l) => {
      const g = a.current;
      !e.current.holdToShape || !g || g.snapped || g.anchor && Math.hypot(c - g.anchor.x, l - g.anchor.y) <= Zu || (g.anchor = { x: c, y: l }, m(), s.current = setTimeout(u, qu));
    }, d = () => {
      const c = e.current;
      er(
        c.liveStrokeCanvasRef.current,
        c.pendingDrawsRef.current,
        c.activeDrawRef.current,
        c.cameraRef.current,
        window.devicePixelRatio || 1
      );
    }, v = () => {
      o.current !== null && cancelAnimationFrame(o.current), o.current = null;
    }, x = () => {
      var w;
      const c = e.current, l = c.activeDrawRef.current, g = n.current.splice(0), f = r.current.splice(0);
      (l == null ? void 0 : l.id) === ((w = a.current) == null ? void 0 : w.shapeId) && (l != null && l.points) && pi(
        l.points,
        g,
        c.cameraRef.current.z,
        l.type === "draw" ? l.inkStyle : void 0,
        l.pressures,
        f
      );
    }, b = () => {
      i.current = null;
      const c = e.current, l = c.pendingDrawsRef.current.filter((g) => !c.queuedDrawIdsRef.current.has(g.id));
      if (l.length !== 0) {
        for (const g of l) c.queuedDrawIdsRef.current.add(g.id);
        c.commitDrawBatch(l);
      }
    };
    return {
      start(c, l) {
        v(), n.current = [], r.current = [], m(), a.current = { shapeId: c.id, pointerId: l.pointerId, raw: !1, anchor: null, snapped: !1 }, e.current.activeDrawRef.current = c, e.current.applyInteraction({ kind: "drawing", id: c.id, pointerId: l.pointerId }), Number.isFinite(l.clientX) && Number.isFinite(l.clientY) && y(l.clientX, l.clientY), d();
      },
      move(c) {
        const l = e.current, g = a.current, f = l.activeDrawRef.current;
        if (!(!g || g.pointerId !== c.pointerId || (f == null ? void 0 : f.id) !== g.shapeId || !f.points || l.interactionRef.current.kind !== "drawing")) {
          if (c.type === "pointerrawupdate") {
            if (oo()) return;
            g.raw = !0;
          } else if (g.raw)
            return;
          if (!g.snapped) {
            if (c.shiftKey) {
              v(), n.current = [], r.current = [];
              const w = l.toPage(c.clientX, c.clientY);
              f.points = [f.points[0], [w.x, w.y]], f.pressures && (f.pressures = [f.pressures[0], f.pressures[f.pressures.length - 1]]), d();
              return;
            }
            for (const w of Vr(c)) {
              const k = l.toPage(w.clientX, w.clientY);
              n.current.push([k.x, k.y]), r.current.push(w.pointerType === "pen" && w.pressure > 0 ? w.pressure : Number.NaN);
            }
            Number.isFinite(c.clientX) && Number.isFinite(c.clientY) && y(c.clientX, c.clientY), o.current === null && (o.current = requestAnimationFrame(() => {
              o.current = null, x(), d();
            }));
          }
        }
      },
      finish: (c, l = !1) => {
        const g = a.current;
        if (c && (g == null ? void 0 : g.pointerId) !== c.pointerId) return;
        const f = e.current;
        m(), v(), g != null && g.snapped && (n.current = []), g != null && g.snapped && (r.current = []), x();
        const w = f.activeDrawRef.current;
        if (g && (w == null ? void 0 : w.id) === g.shapeId && w.points) {
          if (!g.snapped && (c == null ? void 0 : c.type) === "pointerup" && Number.isFinite(c.clientX) && Number.isFinite(c.clientY)) {
            const k = f.toPage(c.clientX, c.clientY);
            pi(
              w.points,
              [[k.x, k.y]],
              f.cameraRef.current.z,
              w.type === "draw" ? w.inkStyle : void 0,
              w.pressures,
              [Number.NaN]
            );
          }
          f.pendingDrawsRef.current.push(Wu(w)), f.activeDrawRef.current = null, f.pointers.current.delete(g.pointerId), f.interactionRef.current.kind === "drawing" && f.applyInteraction({ kind: "none" }), d();
        }
        a.current = null, l ? (i.current !== null && cancelAnimationFrame(i.current), b()) : i.current === null && (i.current = requestAnimationFrame(b));
      },
      cancel() {
        var g;
        m(), v(), n.current = [], r.current = [];
        const c = e.current, l = a.current;
        l && ((g = c.activeDrawRef.current) == null ? void 0 : g.id) === l.shapeId && (c.activeDrawRef.current = null, c.pointers.current.delete(l.pointerId), c.interactionRef.current.kind === "drawing" && c.applyInteraction({ kind: "none" }), d()), a.current = null;
      }
    };
  }, []);
  return Wt(() => {
    const m = t.containerRef.current, u = (x) => {
      x.target === m && e.current.pointers.current.has(x.pointerId) && !(m != null && m.hasPointerCapture(x.pointerId)) && p.finish(x);
    }, y = () => {
      p.finish(void 0, !0);
      const x = e.current;
      x.interactionRef.current.kind === "pinch" && x.applyInteraction({ kind: "none" }), x.interactionRef.current.kind === "none" && x.pointers.current.clear();
    }, d = () => {
      document.visibilityState === "hidden" && y();
    }, v = (x) => {
      x.key === "Escape" && a.current && x.target instanceof Node && (m != null && m.contains(x.target)) && (x.preventDefault(), p.cancel());
    };
    return window.addEventListener("pointerrawupdate", p.move), window.addEventListener("blur", y), window.addEventListener("keydown", v), document.addEventListener("visibilitychange", d), m == null || m.addEventListener("lostpointercapture", u), () => {
      window.removeEventListener("pointerrawupdate", p.move), window.removeEventListener("blur", y), window.removeEventListener("keydown", v), document.removeEventListener("visibilitychange", d), m == null || m.removeEventListener("lostpointercapture", u), o.current !== null && cancelAnimationFrame(o.current), i.current !== null && cancelAnimationFrame(i.current), s.current !== null && clearTimeout(s.current), s.current = null, o.current = null, i.current = null, n.current = [], a.current = null;
    };
  }, [p, t.containerRef]), p;
}
function td({ containerRef: t, penModeRef: e, toolRef: n }) {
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
      const x = n.current, b = x === "draw" || x === "highlighter" || x === "eraser", h = y.some((l) => l.touchType === "stylus"), c = u.type === "touchstart" && oo() && x !== "note" && x !== "text" && !(v != null && v.closest('[contenteditable="true"]')) && y.some((l) => {
        const g = l.radiusX || 0;
        return l.clientX - g < 10 || l.clientX + g > ((i == null ? void 0 : i.innerWidth) ?? 1 / 0) - 10;
      });
      if (!(!d && !e.current && !b && !h && !c)) {
        if (u.type === "touchstart")
          for (const l of y)
            Number.isFinite(l.identifier) && a.add(l.identifier);
        u.cancelable && u.preventDefault();
      }
    }, p = (u) => {
      const y = u.target instanceof Node && r.contains(u.target), d = o.activeElement && r.contains(o.activeElement);
      (y || d) && u.cancelable && u.preventDefault();
    }, m = { passive: !1, capture: !0 };
    for (const u of ["touchstart", "touchend", "touchcancel"])
      r.addEventListener(u, s, m);
    for (const u of ["gesturestart", "gesturechange", "gestureend"])
      o.addEventListener(u, p, m);
    return () => {
      for (const u of ["touchstart", "touchend", "touchcancel"])
        r.removeEventListener(u, s, !0);
      for (const u of ["gesturestart", "gesturechange", "gestureend"])
        o.removeEventListener(u, p, !0);
    };
  }, [t, e, n]);
}
const ed = {
  line: "직선",
  circle: "원",
  ellipse: "타원",
  triangle: "삼각형",
  rectangle: "사각형",
  polygon: "다각형"
};
function nd({
  containerRef: t,
  editorRef: e,
  pointers: n,
  interactionRef: r,
  editingIdRef: o,
  cameraRef: i,
  shapesRef: a,
  selectedRef: s,
  toolRef: p,
  penModeRef: m,
  activeColorRef: u,
  drawColorRef: y,
  drawCustomColorRef: d,
  drawStrokeWidth: v,
  drawInkStyle: x,
  eraserSettings: b,
  holdToShape: h = !1,
  objectSnapEnabled: c,
  camera: l,
  shapes: g,
  selected: f,
  isSpaceDown: w,
  textualTypes: k,
  setCamera: C,
  setShapes: S,
  setEditingId: M,
  setEraserPos: z,
  setGuides: N,
  setAnnouncement: I,
  applyInteraction: F,
  selectNow: W,
  beginHistory: _,
  endHistory: j,
  cancelHistory: X,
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
  td({ containerRef: t, penModeRef: m, toolRef: p });
  const ht = Qu({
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
    onShapeRecognized: (T) => I(`도형으로 바꿈: ${ed[T]}`)
  }), L = Ku({
    drawing: ht,
    containerRef: t,
    editorRef: e,
    pointers: n,
    interactionRef: r,
    editingIdRef: o,
    cameraRef: i,
    shapesRef: a,
    selectedRef: s,
    toolRef: p,
    penModeRef: m,
    activeColorRef: u,
    drawColorRef: y,
    drawCustomColorRef: d,
    drawStrokeWidth: v,
    drawInkStyle: x,
    eraserSettings: b,
    camera: l,
    shapes: g,
    selected: f,
    isSpaceDown: w,
    textualTypes: k,
    setShapes: S,
    setEditingId: M,
    applyInteraction: F,
    selectNow: W,
    beginHistory: _,
    cancelHistory: X,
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
  return Ru({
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
    setEraserPos: z,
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
function rd(t) {
  Pu(t);
  const e = ke(() => ({
    get current() {
      return t.toolRef.current === "highlighter" ? "draw" : t.toolRef.current;
    },
    set current(n) {
      t.toolRef.current = n;
    }
  }), [t.toolRef]);
  return Du({ ...t, toolRef: e }), nd(t);
}
function od({
  isDarkMode: t,
  tool: e,
  isSpaceDown: n,
  interaction: r,
  zoom: o
}) {
  const i = n || r.kind === "pan" ? "grabbing" : e === "hand" ? "grab" : e === "draw" || e === "lasso" ? "crosshair" : e === "eraser" ? "cell" : e === "select" ? "default" : "crosshair", a = t ? at.gridDark : at.gridLight, s = 40 * o;
  return { cursor: i, gridColor: a, gridSize: s, strokeColorOf: (m) => m.strokeColor ? In(m) : m.color ? Yt[m.color].border : t ? "var(--canvas-slate-200)" : at.ink };
}
const Ge = { width: 180, height: 120 };
function id({ shapes: t, camera: e, isDarkMode: n, viewSize: r, onCenter: o }) {
  const i = pt(null), a = pt(!1), s = (c) => {
    const l = zt(c);
    return { x: l.minX, y: l.minY, width: l.maxX - l.minX, height: l.maxY - l.minY };
  }, p = t.length > 0 ? t.map(s).reduce((c, l) => ({
    x: Math.min(c.x, l.x),
    y: Math.min(c.y, l.y),
    width: Math.max(c.x + c.width, l.x + l.width) - Math.min(c.x, l.x),
    height: Math.max(c.y + c.height, l.y + l.height) - Math.min(c.y, l.y)
  })) : { x: 0, y: 0, width: 0, height: 0 }, m = {
    x: e.x,
    y: e.y,
    width: r.width / e.z,
    height: r.height / e.z
  }, u = lc(p, m, Ge), y = (c) => {
    const l = i.current;
    if (!l) return null;
    const g = l.getBoundingClientRect(), f = g.width > 0 ? Ge.width / g.width : 1, w = g.height > 0 ? Ge.height / g.height : 1;
    return u.toWorld({
      x: (c.clientX - g.left) * f,
      y: (c.clientY - g.top) * w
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
  }, x = (c) => {
    c.stopPropagation(), a.current = !1;
  }, b = u.toMinimap(m);
  return /* @__PURE__ */ $(
    "div",
    {
      ref: i,
      "data-canvas-minimap": "true",
      role: "presentation",
      className: `absolute z-30 border rounded-lg overflow-hidden shadow-md cursor-crosshair ${n ? "bg-slate-900/90 border-slate-700" : "bg-white/90 border-slate-300"}`,
      style: { right: 12, bottom: 12, width: Ge.width, height: Ge.height },
      onPointerDown: d,
      onPointerMove: v,
      onPointerUp: x,
      onClick: (c) => c.stopPropagation(),
      children: /* @__PURE__ */ B("svg", { width: Ge.width, height: Ge.height, className: "block", children: [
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
const de = 180, Ze = 24, se = 24, Ae = 56;
function ce(t, e, n, r, o, i, a) {
  return { id: t, type: "frame", x: n, y: r, w: o, h: i, text: e, ...a ? { color: a } : {} };
}
function We(t, e, n, r, o = "yellow", i = de) {
  return { id: t, type: "note", x: n, y: r, w: i, h: i, color: o, text: e };
}
function ad() {
  const t = se * 2 + de * 3 + Ze * 2, e = Ae + 64;
  return [
    ce("frame", "회의록", 0, 0, t, e + de + se),
    { id: "title", type: "text", x: se, y: Ae, w: t - se * 2, h: 44, text: "회의 제목 · 날짜 · 참석자" },
    We("agenda", "안건", se, e, "yellow"),
    We("decisions", "결정", se + de + Ze, e, "green"),
    We("actions", "할 일", se + (de + Ze) * 2, e, "blue")
  ];
}
function sd() {
  const t = ["월", "화", "수", "목", "금", "토", "일"], o = se * 2 + 160 * t.length + 16 * (t.length - 1), i = Ae + 48 + 12 + 160 + se, a = [ce("frame", "주간 계획", 0, 0, o, i)];
  return t.forEach((s, p) => {
    const m = se + p * 176;
    a.push({ id: `day-${p}`, type: "rect", x: m, y: Ae, w: 160, h: 48, color: p >= 5 ? "pink" : "grey", text: s }), a.push(We(`plan-${p}`, "", m, Ae + 48 + 12, "yellow", 160));
  }), a;
}
function cd() {
  const t = de + se * 2 + 80, e = Ae + (de + Ze) * 2 + se + 40, n = 40, r = (t - de) / 2;
  return [
    ce("todo", "할 일", 0, 0, t, e),
    ce("doing", "진행 중", t + n, 0, t, e),
    ce("done", "완료", (t + n) * 2, 0, t, e),
    We("todo-1", "예: 자료 조사", r, Ae, "yellow"),
    We("todo-2", "예: 초안 쓰기", r, Ae + de + Ze, "yellow")
  ];
}
function ld() {
  return [
    ce("strengths", "강점 (S)", 0, 0, 400, 320, "green"),
    ce("weaknesses", "약점 (W)", 424, 0, 400, 320, "red"),
    ce("opportunities", "기회 (O)", 0, 344, 400, 320, "blue"),
    ce("threats", "위협 (T)", 424, 344, 400, 320, "peach")
  ];
}
function ud() {
  return [
    ce("keep", "Keep · 계속할 것", 0, 0, 360, 480, "green"),
    ce("problem", "Problem · 문제", 392, 0, 360, 480, "red"),
    ce("try", "Try · 시도할 것", 392 * 2, 0, 360, 480, "blue")
  ];
}
function dd() {
  const i = [
    ["idea-1", 320, -130],
    ["idea-2", 320, 130],
    ["idea-3", -320, -130],
    ["idea-4", -320, 130]
  ], a = [
    { id: "topic", type: "rect", x: -200 / 2, y: -80 / 2, w: 200, h: 80, color: "purple", text: "주제" }
  ];
  return i.forEach(([s, p, m], u) => {
    a.push(We(s, `생각 ${u + 1}`, p - 140 / 2, m - 140 / 2, "yellow", 140)), a.push(cr("topic", s, `link-${u + 1}`));
  }), a;
}
const yd = [
  { id: "meeting", name: "회의록", description: "안건 · 결정 · 할 일 메모가 있는 회의 기록판", build: ad },
  { id: "weekly", name: "주간 계획", description: "월요일부터 일요일까지 요일별 칸", build: sd },
  { id: "kanban", name: "칸반", description: "할 일 · 진행 중 · 완료 세 칸", build: cd },
  { id: "swot", name: "SWOT", description: "강점 · 약점 · 기회 · 위협 2×2", build: ld },
  { id: "kpt", name: "회고 (KPT)", description: "Keep · Problem · Try 세 칸", build: ud },
  { id: "mindmap", name: "마인드맵", description: "가운데 주제와 생각 네 개", build: dd }
], hd = 50, yi = 5;
function bd(t, e = "yellow") {
  return t.replace(/\r\n?/g, `
`).split(`
`).map((r) => r.trim()).filter((r) => r.length > 0).slice(0, hd).map((r, o) => We(
    `line-${o}`,
    r,
    o % yi * (de + Ze),
    Math.floor(o / yi) * (de + Ze),
    e
  ));
}
const Kn = { minRows: 1, maxRows: 20, minCols: 1, maxCols: 10 }, bi = 160, wi = 48;
function ki(t, e, n) {
  return Number.isNaN(t) ? e : Math.min(n, Math.max(e, Math.round(t)));
}
function wd(t, e) {
  const n = ki(t, Kn.minRows, Kn.maxRows), r = ki(e, Kn.minCols, Kn.maxCols), o = [];
  for (let i = 0; i < n; i += 1)
    for (let a = 0; a < r; a += 1)
      o.push({
        id: `cell-${i}-${a}`,
        type: "rect",
        x: a * bi,
        y: i * wi,
        w: bi,
        h: wi,
        groupId: "table",
        color: i === 0 ? "blue" : "grey",
        text: i === 0 ? `제목 ${a + 1}` : ""
      });
  return o;
}
if (typeof document < "u" && !document.querySelector("style[data-invoicex-canvas]")) {
  const t = document.createElement("style");
  t.setAttribute("data-invoicex-canvas", ""), t.textContent = dc, document.head.appendChild(t);
}
const Le = 0.1, ge = 4, Mi = ["note", "card", "text", "rect", "ellipse", "triangle", "diamond", "hexagon", "star", "frame", "arrow"];
function Ia(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function Si(t, e, n) {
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
        return Ia(r);
    }
  });
}
function Fr(t, e, n) {
  return t.map((r) => e.has(r.id) && r.type === "draw" && !r.locked ? { ...r, ...n } : r);
}
function fd(t, e) {
  const n = Math.min(...t.map((s) => s.x)), r = Math.min(...t.map((s) => s.y)), o = Math.max(...t.map((s) => s.x + s.w)), i = Math.max(...t.map((s) => s.y + s.h)), a = Math.max(1, e.split(`
`).length);
  return { x: n, y: r, w: Math.max(120, o - n), h: Math.max(44, Math.min(i - r, a * 40)) };
}
function Bn(t = "s") {
  return `${t}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}
const kd = gs(function({
  boardIdentity: e = "standalone",
  isDarkMode: n,
  tool: r,
  activeColor: o,
  defaultActiveColor: i,
  onActiveColorChange: a,
  drawStrokeWidth: s,
  onDrawStrokeWidthChange: p,
  onToolChange: m,
  onDirty: u,
  onZoomChange: y,
  onSelectionChange: d,
  shapes: v,
  onShapesChange: x,
  peerCursors: b,
  onLocalCursor: h,
  renderDiagram: c,
  onRecognizeHandwriting: l,
  onSaveSelectionImage: g,
  onPresentationChange: f,
  drawInkStyle: w,
  onDrawInkStyleChange: k,
  objectSnapEnabled: C,
  onObjectSnapEnabledChange: S,
  showGrid: M,
  onShowGridChange: z,
  showMinimap: N,
  onShowMinimapChange: I,
  currentUserName: F
}, W) {
  var ko, Mo, So, $o, Co;
  const {
    drawInkStyle: _,
    objectSnapEnabled: j,
    showGrid: X,
    minimapEnabled: tt,
    eraserSettings: ft,
    holdToShape: mt,
    selectInkStyle: rt,
    selectObjectSnap: st,
    selectMinimap: xt,
    selectEraserSettings: A,
    selectHoldToShape: R
  } = tu({
    drawInkStyle: w,
    onDrawInkStyleChange: k,
    objectSnapEnabled: C,
    onObjectSnapEnabledChange: S,
    showGrid: M,
    onShowGridChange: z,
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
    isPenMode: Bt,
    setIsPenMode: Ht,
    penModeRef: Se,
    setActiveColor: Xt,
    activeColorRef: Jt,
    drawColor: Vt,
    setDrawColor: ae,
    drawColorRef: Xe,
    drawCustomColorRef: ze,
    drawCustomColor: fe,
    setDrawCustomColor: $e,
    drawStrokeWidth: Qt,
    setDrawStrokeWidth: _e,
    installedFontFamilies: Je,
    pointers: me,
    past: He,
    future: mn,
    selectNow: jt,
    commit: Tt,
    deleteSelection: P,
    beginHistory: ot,
    endHistory: bt,
    cancelHistory: te,
    toPage: ue,
    viewportCentre: Ce,
    expandToGroups: Ke,
    toolRef: Xn,
    shapesRef: O,
    liveStrokeCanvasRef: it,
    activeDrawRef: ut,
    pendingDrawsRef: vt,
    queuedDrawIdsRef: pe,
    commitDrawBatch: Ye
  } = iu({
    boardIdentity: e,
    tool: r,
    activeColor: o,
    defaultActiveColor: i,
    onActiveColorChange: a,
    controlledShapes: v,
    onShapesChange: x,
    onDirty: u,
    defaultDrawStrokeWidth: s
  }), zn = Q.useRef(s);
  Q.useEffect(() => {
    s === void 0 || zn.current === s || (zn.current = s, _e(s));
  }, [s, _e]);
  const Yn = Q.useRef(p);
  Yn.current = p, Q.useEffect(() => {
    var E;
    (E = Yn.current) == null || E.call(Yn, Qt);
  }, [Qt]);
  const Xa = Q.useRef(null), [ur, dr] = Q.useState(!1), [hr, za] = Q.useState(""), [fr, mr] = Q.useState(-1), ao = Q.useRef(null), pn = Q.useMemo(() => ku(L, hr), [L, hr]);
  Q.useEffect(() => {
    var E;
    ur && ((E = ao.current) == null || E.focus());
  }, [ur]);
  const Ne = () => {
    var U;
    const E = (U = D.current) == null ? void 0 : U.getBoundingClientRect();
    return { width: (E == null ? void 0 : E.width) ?? 0, height: (E == null ? void 0 : E.height) ?? 0 };
  }, so = Q.useCallback((E, U) => {
    if (U.length === 0) return;
    const K = (E % U.length + U.length) % U.length;
    mr(K);
    const ct = U[K];
    jt(/* @__PURE__ */ new Set([ct]));
    const gt = O.current.find((vn) => vn.id === ct);
    if (!gt) return;
    const { width: Nt, height: Dt } = Ne();
    if (Nt <= 0 || Dt <= 0) return;
    const wt = zt(gt), At = Math.min(
      1,
      H.current.z,
      Math.max(Le, Math.min(Nt / (wt.maxX - wt.minX + 160), Dt / (wt.maxY - wt.minY + 160)))
    );
    Y(Lr(
      { x: (wt.minX + wt.maxX) / 2, y: (wt.minY + wt.maxY) / 2 },
      Nt,
      Dt,
      At
    )), q(`${ct}로 이동`);
  }, [H, jt, q, Y, O]), Ya = Q.useCallback((E) => {
    so(fr + E, pn);
  }, [fr, pn, so]), co = Q.useCallback(() => {
    var E;
    dr(!1), (E = D.current) == null || E.focus();
  }, [D]), pr = Q.useCallback(() => {
    const E = wn(O.current), { width: U, height: K } = Ne();
    !E || U <= 0 || K <= 0 || Y(cn(E, U, K, Le, ge));
  }, [Y, O]), xr = Q.useCallback(() => {
    const E = nt.current, U = wn(O.current.filter((gt) => E.has(gt.id))), { width: K, height: ct } = Ne();
    !U || K <= 0 || ct <= 0 || Y(cn(U, K, ct, Le, ge));
  }, [nt, Y, O]), gr = Q.useCallback(() => {
    const { width: E, height: U } = Ne(), K = H.current, ct = K.x + E / 2 / K.z, gt = K.y + U / 2 / K.z;
    Y({ x: ct - E / 2 / ge, y: gt - U / 2 / ge, z: ge });
  }, [H, Y]), Na = Q.useCallback((E) => {
    const U = nt.current, K = O.current, { width: ct, height: gt } = Ne();
    if (K.length === 0 || ct <= 0 || gt <= 0) return;
    const Nt = cn(wn(K), ct, gt, Le, ge).z, Dt = wn(K.filter((vn) => U.has(vn.id))), wt = Dt ? cn(Dt, ct, gt, Le, ge).z : null, At = uc(H.current.z, Nt, wt, E);
    At && (At === "all" ? pr() : At === "selection" ? xr() : gr());
  }, [H, pr, xr, nt, O, gr]), Pa = Q.useCallback((E) => {
    const U = O.current.find((Nt) => Nt.id === E), { width: K, height: ct } = Ne();
    if (!U || K <= 0 || ct <= 0) return;
    const gt = zt(U);
    wu(gt, H.current, K, ct) || Y(Lr(
      { x: (gt.minX + gt.maxX) / 2, y: (gt.minY + gt.maxY) / 2 },
      K,
      ct,
      H.current.z
    ));
  }, [H, Y, O]), Ea = Q.useCallback((E) => {
    const { width: U, height: K } = Ne();
    U <= 0 || K <= 0 || Y(Lr(E, U, K, H.current.z));
  }, [H, Y]), lo = Q.useRef(void 0);
  lo.current = {
    openFind: () => {
      mr(-1), dr(!0);
    },
    fitAll: pr,
    fitSelection: xr,
    zoomMax: gr,
    smartZoom: Na,
    revealShape: Pa
  };
  const [Rt, uo] = Q.useState(!1), [Nn, ho] = Q.useState(0), Ie = Q.useRef(!1), Qe = Q.useRef(0), Be = Q.useRef(null), ee = Q.useRef({
    frames: [],
    restoreCamera: { x: -400, y: -300, z: 1 }
  }), xe = Q.useRef(f);
  xe.current = f;
  const fo = 72, tn = Q.useCallback((E) => {
    var ct;
    const U = O.current.find((gt) => gt.id === E), K = (ct = D.current) == null ? void 0 : ct.getBoundingClientRect();
    !U || !K || K.width <= 0 || K.height <= fo || Y(ka(zt(U), K.width, K.height - fo, Le, ge, 24));
  }, [D, Y, O]), je = Q.useCallback((E) => {
    const U = ee.current.frames;
    if (U.length === 0) return;
    const K = Math.max(0, Math.min(U.length - 1, E));
    Qe.current = K, ho(K), tn(U[K].id), q(`${K + 1} / ${U.length} ${U[K].name}`.trim());
  }, [tn, q]), en = Q.useCallback((E) => {
    je(Qe.current + E);
  }, [je]), La = Q.useCallback((E) => {
    var ct, gt;
    const U = Gr(O.current);
    if (U.length === 0) {
      q("발표할 프레임이 없습니다");
      return;
    }
    let K = 0;
    if (E) {
      const Nt = U.findIndex((Dt) => Dt.id === E);
      Nt >= 0 && (K = Nt);
    }
    if (Ie.current) {
      ee.current.frames = U, je(K);
      return;
    }
    ee.current.frames = U, ee.current.restoreCamera = { ...H.current }, jt(/* @__PURE__ */ new Set()), yt(null), dr(!1), Ie.current = !0, uo(!0), (ct = xe.current) == null || ct.call(xe, !0), je(K), (gt = D.current) == null || gt.focus();
  }, [H, D, je, jt, q, yt, O]), xn = Q.useCallback(() => {
    var E, U;
    Ie.current && (Be.current = null, Ie.current = !1, uo(!1), Y(ee.current.restoreCamera), (E = xe.current) == null || E.call(xe, !1), q("발표를 끝냈습니다"), (U = D.current) == null || U.focus());
  }, [D, q, Y]);
  Q.useEffect(() => {
    var gt;
    if (!Ie.current) return;
    const E = Gr(L);
    if (E.length === 0) {
      xn();
      return;
    }
    const U = (gt = ee.current.frames[Qe.current]) == null ? void 0 : gt.id;
    ee.current.frames = E;
    const K = E.findIndex((Nt) => Nt.id === U), ct = K >= 0 ? K : Math.min(Qe.current, E.length - 1);
    Qe.current = ct, ho(ct), tn(E[ct].id);
  }, [tn, L, xn]), Q.useEffect(() => () => {
    var E;
    Ie.current && (Ie.current = !1, (E = xe.current) == null || E.call(xe, !1));
  }, []);
  const Ta = Q.useCallback(() => Ie.current, []), mo = Q.useRef(void 0);
  mo.current = {
    next: () => en(1),
    previous: () => en(-1),
    first: () => je(0),
    last: () => je(ee.current.frames.length - 1),
    end: xn
  }, Q.useEffect(() => {
    if (!Rt) return;
    const E = () => {
      const ct = ee.current.frames[Qe.current];
      ct && tn(ct.id);
    }, U = D.current, K = typeof ResizeObserver < "u" && U ? new ResizeObserver(E) : null;
    return K && U && K.observe(U), window.addEventListener("resize", E), document.addEventListener("fullscreenchange", E), () => {
      K == null || K.disconnect(), window.removeEventListener("resize", E), document.removeEventListener("fullscreenchange", E);
    };
  }, [D, tn, Rt]);
  const Pn = Q.useRef(/* @__PURE__ */ new Set()), Da = Q.useCallback((E) => {
    if (E.pointerType === "touch") {
      if (Pn.current.add(E.pointerId), Pn.current.size > 1) {
        Be.current = null;
        return;
      }
      Be.current = { pointerId: E.pointerId, startX: E.clientX, startY: E.clientY };
      try {
        E.currentTarget.setPointerCapture(E.pointerId);
      } catch {
      }
    }
  }, []), Fa = Q.useCallback((E) => {
    Pn.current.delete(E.pointerId);
    const U = Be.current;
    if (!U || U.pointerId !== E.pointerId) return;
    Be.current = null;
    const K = E.clientX - U.startX, ct = E.clientY - U.startY;
    Math.abs(K) > 60 && Math.abs(K) > Math.abs(ct) && en(K < 0 ? 1 : -1);
  }, [en]), Oa = Q.useCallback((E) => {
    var U;
    Pn.current.delete(E.pointerId), ((U = Be.current) == null ? void 0 : U.pointerId) === E.pointerId && (Be.current = null);
  }, []);
  we(() => {
    const E = it.current, U = D.current;
    if (!E || !U) return;
    const K = () => {
      const gt = _u(E, U.clientWidth, U.clientHeight, window.devicePixelRatio || 1), Nt = new Set(L.map((Dt) => Dt.id));
      vt.current = vt.current.filter((Dt) => !Nt.has(Dt.id));
      for (const Dt of Nt) pe.current.delete(Dt);
      er(E, vt.current, ut.current, H.current, gt);
    };
    if (K(), typeof ResizeObserver > "u")
      return window.addEventListener("resize", K), () => window.removeEventListener("resize", K);
    const ct = new ResizeObserver(K);
    return ct.observe(U), window.addEventListener("resize", K), () => {
      ct.disconnect(), window.removeEventListener("resize", K);
    };
  }, [ut, G, H, D, it, vt, pe, L]);
  const vr = Cu({
    containerRef: D,
    shapesRef: O,
    clipboardRef: Xa,
    selectedRef: nt,
    commit: Tt,
    deleteSelection: P,
    selectNow: jt,
    setAnnouncement: q,
    createId: Bn,
    viewportCentre: Ce
  }), {
    inspectorSelection: En,
    inspectorShape: gn,
    hoveredShapeId: Aa,
    onContainerPointerMove: Wa,
    onContainerPointerLeave: _a
  } = au({
    containerRef: D,
    camera: G,
    interactionRef: lt,
    toolRef: Xn,
    pointers: me,
    shapesRef: O,
    setCamera: Y,
    minZoom: Le,
    maxZoom: ge,
    shapes: L,
    selected: et,
    editingId: Ct,
    textualTypes: Mi,
    onZoomChange: y,
    onSelectionChange: d,
    onLocalCursor: h,
    toPage: ue
  }), [po, yr] = Q.useState(!1);
  Q.useEffect(() => {
    gn || yr(!1);
  }, [gn]);
  const br = Q.useCallback((E) => {
    const U = new Set(nt.current);
    U.size !== 0 && Tt((K) => Si(K, U, E));
  }, [Tt, nt]), Ha = Q.useCallback((E) => {
    _e(E), br(E);
  }, [br]), Ka = Q.useCallback((E) => {
    ae(E);
    const U = new Set(
      O.current.filter((K) => K.type === "draw" && nt.current.has(K.id)).map((K) => K.id)
    );
    U.size > 0 && Tt((K) => Fr(K, U, { color: E, strokeColor: void 0 }));
  }, [Tt, nt, ae, O]), Ba = Q.useCallback((E) => {
    $e(E);
    const U = new Set(
      O.current.filter((K) => K.type === "draw" && nt.current.has(K.id)).map((K) => K.id)
    );
    U.size > 0 && Tt((K) => Fr(K, U, { strokeColor: E }));
  }, [Tt, nt, $e, O]), [wr, xo] = Q.useState(!1), ja = Q.useCallback(async () => {
    if (!l || wr) return;
    const E = new Set(O.current.filter((K) => K.type === "draw" && !K.locked && nt.current.has(K.id)).map((K) => K.id));
    if (E.size === 0) return;
    const U = O.current.filter((K) => E.has(K.id));
    xo(!0), q("손글씨 인식 중…");
    try {
      const K = await Mn(() => Gn(O.current, E, !1));
      if (!K) {
        q("손글씨 이미지를 만들지 못했습니다");
        return;
      }
      const ct = (await l(K)).trim();
      if (!ct) {
        q("인식된 글자가 없습니다");
        return;
      }
      const gt = { id: Bn(), type: "text", ...fd(U, ct), text: ct };
      Tt((Nt) => [...Nt.filter((Dt) => !E.has(Dt.id)), gt]), jt(/* @__PURE__ */ new Set([gt.id])), q("글자로 변환됨");
    } catch {
      q("손글씨를 인식하지 못했습니다");
    } finally {
      xo(!1);
    }
  }, [Tt, l, wr, jt, nt, q, O]), [kr, go] = Q.useState(!1), Ra = Q.useCallback(async () => {
    if (!g || kr) return;
    const E = new Set(nt.current);
    if (E.size !== 0) {
      go(!0), q("이미지 만드는 중…");
      try {
        const U = await Mn(() => Gn(O.current, E, !1));
        if (!U) {
          q("이미지를 만들지 못했습니다");
          return;
        }
        await g(U), q("이미지로 저장했습니다");
      } catch {
        q("이미지를 저장하지 못했습니다");
      } finally {
        go(!1);
      }
    }
  }, [g, kr, nt, q, O]), Ua = typeof navigator < "u" && typeof ((ko = navigator.clipboard) == null ? void 0 : ko.write) == "function" && typeof ClipboardItem < "u", Ga = Q.useCallback(() => {
    const E = new Set(nt.current);
    if (E.size === 0) return;
    const U = Mn(() => Gn(O.current, E, !1)).then((K) => {
      if (!K) throw new Error("No image");
      return K;
    });
    q("이미지 복사 중…"), navigator.clipboard.write([new ClipboardItem({ "image/png": U })]).then(() => q("이미지를 클립보드에 복사했습니다")).catch(() => q("이미지를 복사하지 못했습니다"));
  }, [nt, q, O]), Ln = Q.useCallback((E, U) => {
    const K = nt.current;
    if (K.size !== 1) return !1;
    const ct = [...K][0], gt = O.current.find((wt) => wt.id === ct);
    if (!gt || gt.locked || !sr(gt.type)) return !1;
    const Nt = E(O.current, gt, Bn);
    return Tt((wt) => [...wt, ...Nt.additions]), jt(/* @__PURE__ */ new Set([Nt.nodeId])), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (wt) => {
      wt();
    })(() => yt(Nt.nodeId)), q(U), !0;
  }, [Tt, jt, nt, q, yt, O]), vo = Q.useCallback(() => Ln(Al, "하위 가지 추가됨"), [Ln]), yo = Q.useCallback(() => Ln(Wl, "같은 단계 추가됨"), [Ln]), {
    onPointerDown: Va,
    onResizeHandleDown: qa,
    onRotateHandleDown: Za,
    onSelectionRotateHandleDown: Ja,
    onConnectHandleDown: Qa,
    onBendHandleDown: ts,
    onOrthogonalSegmentHandleDown: es,
    onArrowEndpointDown: ns
  } = rd({
    ref: W,
    containerRef: D,
    viewActionsRef: lo,
    editorRef: V,
    pointers: me,
    interactionRef: lt,
    cameraRef: H,
    shapesRef: O,
    toolRef: Xn,
    penModeRef: Se,
    activeColorRef: Jt,
    drawColorRef: Xe,
    drawCustomColorRef: ze,
    setDrawColor: ae,
    setActiveColor: Xt,
    drawStrokeWidth: Qt,
    drawInkStyle: _,
    eraserSettings: ft,
    holdToShape: mt,
    objectSnapEnabled: j,
    setSelectedStrokeWidth: br,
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
    selectionActions: vr,
    past: He,
    future: mn,
    beginHistory: ot,
    endHistory: bt,
    cancelHistory: te,
    commit: Tt,
    deleteSelection: P,
    onDirty: u,
    onToolChange: m,
    controlled: ht,
    isDarkMode: n,
    minZoom: Le,
    maxZoom: ge,
    textualTypes: Mi,
    selectedRef: nt,
    editingIdRef: Et,
    setIsSpaceDown: kt,
    viewportCentre: Ce,
    setLocalShapes: Z,
    expandToGroups: Ke,
    toPage: ue,
    createId: Bn,
    addMindMapChild: vo,
    addMindMapSibling: yo,
    liveStrokeCanvasRef: it,
    activeDrawRef: ut,
    pendingDrawsRef: vt,
    queuedDrawIdsRef: pe,
    commitDrawBatch: Ye,
    setIsPenMode: Ht,
    presentingRef: Ie,
    presentationActionsRef: mo,
    startPresentation: La,
    stopPresentation: xn,
    isPresenting: Ta
  }), { cursor: rs, gridColor: os, gridSize: bo, strokeColorOf: is } = od({
    isDarkMode: n,
    tool: r === "highlighter" ? "draw" : r,
    isSpaceDown: Ot,
    interaction: $t,
    zoom: G.z
  }), Mr = (E) => {
    const U = nt.current, K = Et.current, ct = new Set(U);
    if (K && ct.add(K), ct.size === 0) return;
    const gt = "strokeWidth" in E, Nt = Object.keys(E).every((wt) => wt === "color" || wt === "fillColor" || wt === "strokeColor" || wt === "strokeWidth");
    if (En.length > 0 && En.every((wt) => wt.type === "draw") && Nt) {
      const wt = "color" in E ? E.color : void 0, At = "strokeWidth" in E ? E.strokeWidth : void 0;
      Tt((vn) => Fr(vn, ct, {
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
        Tt((At) => Si(At, ct, wt));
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
          return Ia(At);
      }
    }));
  }, {
    commitEditorHtml: as,
    applyFormat: ss,
    applyList: cs,
    onEditorKeyDown: ls,
    applyCustomFontFamily: us
  } = Jl({
    editorRef: V,
    editingId: Ct,
    setShapes: T,
    setAnnouncement: q,
    onDirty: u,
    patchSelected: Mr
  }), { renderEditor: ds, renderShapeBody: hs } = ql({
    camera: G,
    editingId: Ct,
    isDarkMode: n,
    editorRef: V,
    commitEditorHtml: as,
    onEditorKeyDown: ls,
    setShapes: T,
    onDirty: u,
    renderDiagram: c
  }), fs = $t.kind === "marquee" ? $t : null, ms = $t.kind === "lasso" ? $t : null, ps = Q.useCallback(() => {
    var E;
    me.current.clear(), ut.current = null, Ft({ kind: "none" }), er(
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
    me,
    Ht
  ]), { shapeById: wo, visiblePaintOrder: Sr } = Zl({
    containerRef: D,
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
      ref: D,
      onPointerDown: Rt ? Da : Va,
      onPointerUp: Rt ? Fa : void 0,
      onPointerCancel: Rt ? Oa : void 0,
      "data-canvas-presenting": Rt ? "true" : void 0,
      onPointerMove: Rt ? void 0 : Wa,
      onPointerLeave: Rt ? void 0 : _a,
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
        cursor: rs,
        background: n ? at.canvasDark : at.canvasLight,
        backgroundImage: X ? `radial-gradient(${os} 1px, transparent 1px)` : "none",
        backgroundSize: `${bo}px ${bo}px`,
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
            Zc,
            {
              visiblePaintOrder: Sr,
              selected: et,
              shapeById: wo,
              allShapes: O.current,
              camera: G,
              interaction: $t,
              eraserPos: It,
              eraserRadius: eo[ft.size],
              guides: j ? Mt : [],
              marquee: fs,
              lasso: ms,
              strokeColorOf: is
            }
          ),
          /* @__PURE__ */ $("canvas", { style: { zIndex: Sr.length + 1 }, ref: it, "aria-hidden": "true", "data-canvas-live-strokes": "true", className: "absolute inset-0 w-full h-full pointer-events-none" }),
          /* @__PURE__ */ $(
            vl,
            {
              visiblePaintOrder: Sr,
              selected: et,
              editingId: Ct,
              camera: G,
              shapeById: wo,
              allShapes: O.current,
              peerCursors: b,
              hoveredShapeId: Aa,
              dotsEnabled: r === "select" && $t.kind === "none",
              isDarkMode: n,
              renderEditor: ds,
              renderShapeBody: hs,
              setEditingId: yt,
              onBendHandleDown: ts,
              onOrthogonalSegmentHandleDown: es,
              onResizeHandleDown: qa,
              onRotateHandleDown: Za,
              onSelectionRotateHandleDown: Ja,
              onConnectHandleDown: Qa,
              onArrowEndpointDown: ns
            }
          )
        ] }),
        !Rt && gn && (po || !!Ct) && r !== "draw" && r !== "highlighter" && r !== "eraser" && /* @__PURE__ */ $(
          Il,
          {
            shape: gn,
            selection: En,
            selectionActions: vr,
            shapes: L,
            camera: G,
            canvasSize: { width: ((Mo = D.current) == null ? void 0 : Mo.clientWidth) ?? 380, height: ((So = D.current) == null ? void 0 : So.clientHeight) ?? 190 },
            isDarkMode: n,
            editing: !!Ct,
            showPalette: J,
            installedFontFamilies: Je,
            setShowPalette: St,
            setActiveColor: Xt,
            patchSelected: Mr,
            applyFormat: ss,
            applyList: cs,
            applyCustomFontFamily: us,
            onClose: () => yr(!1)
          }
        ),
        !Rt && gn && !po && !Ct && $t.kind === "none" && r !== "draw" && r !== "highlighter" && r !== "eraser" && /* @__PURE__ */ $(
          Ul,
          {
            selection: En,
            selectionActions: vr,
            onConvertInk: l ? ja : void 0,
            convertingInk: wr,
            onSaveImage: g ? Ra : void 0,
            savingImage: kr,
            onCopyImage: Ua ? Ga : void 0,
            addMindMapChild: vo,
            addMindMapSibling: yo,
            currentUserName: F,
            camera: G,
            canvasSize: { width: (($o = D.current) == null ? void 0 : $o.clientWidth) ?? 380, height: ((Co = D.current) == null ? void 0 : Co.clientHeight) ?? 190 },
            isDarkMode: n,
            setActiveColor: Xt,
            patchSelected: Mr,
            onOpenInspector: () => yr(!0)
          }
        ),
        !Rt && Bt && /* @__PURE__ */ $(Gl, { isDarkMode: n, onExit: ps }),
        !Rt && /* @__PURE__ */ $(
          El,
          {
            tool: r,
            activeColor: Vt,
            customColor: fe,
            onSelectCustomColor: Ba,
            drawStrokeWidth: Qt,
            drawInkStyle: _,
            objectSnapEnabled: j,
            onSelectInkStyle: rt,
            onSelectObjectSnap: st,
            isDarkMode: n,
            onSelectColor: Ka,
            onSelectStrokeWidth: Ha,
            onSelectTool: m,
            eraserSettings: ft,
            onSelectEraserSettings: A,
            holdToShape: mt,
            onSelectHoldToShape: R
          }
        ),
        ur && !Rt && /* @__PURE__ */ B(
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
                  ref: ao,
                  "data-canvas-find-input": "true",
                  type: "text",
                  value: hr,
                  onChange: (E) => {
                    za(E.target.value), mr(-1);
                  },
                  onKeyDown: (E) => {
                    E.key === "Enter" ? (E.preventDefault(), Ya(E.shiftKey ? -1 : 1)) : E.key === "Escape" && (E.preventDefault(), co());
                  },
                  placeholder: "찾기",
                  "aria-label": "캔버스에서 찾기",
                  className: `w-56 bg-transparent outline-none text-sm ${n ? "placeholder-slate-500" : "placeholder-slate-400"}`
                }
              ),
              /* @__PURE__ */ $("span", { "data-canvas-find-count": "true", className: "text-xs opacity-60 tabular-nums min-w-8 text-center", children: pn.length === 0 ? "0/0" : `${Math.min(fr + 1, pn.length)}/${pn.length}` }),
              /* @__PURE__ */ $(
                "button",
                {
                  type: "button",
                  onClick: co,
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
            id,
            {
              shapes: L,
              camera: G,
              isDarkMode: n,
              onCenter: Ea,
              viewSize: Ne()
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
                { label: "이전 프레임", title: "이전 (← · PageUp · Shift+Space)", Icon: tc, off: Nn === 0, run: () => en(-1) },
                { label: "다음 프레임", title: "다음 (→ · Space · PageDown)", Icon: ec, off: Nn === ee.current.frames.length - 1, run: () => en(1) }
              ].map(({ label: E, title: U, Icon: K, off: ct, run: gt }, Nt) => {
                var Dt;
                return /* @__PURE__ */ B(Q.Fragment, { children: [
                  Nt === 1 && /* @__PURE__ */ B("span", { className: "px-1 text-sm font-semibold tabular-nums whitespace-nowrap", style: { overflow: "hidden", textOverflow: "ellipsis", maxWidth: "40vw" }, children: [
                    Nn + 1,
                    " / ",
                    ee.current.frames.length,
                    /* @__PURE__ */ B("span", { className: "opacity-70", children: [
                      " ",
                      ((Dt = ee.current.frames[Nn]) == null ? void 0 : Dt.name) ?? ""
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
                  onClick: xn,
                  children: /* @__PURE__ */ $(Fi, { className: "w-4 h-4" })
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
  rr as CANVAS_COLOR_KEYS,
  ye as CANVAS_FONTS,
  yd as CANVAS_TEMPLATES,
  kd as InfiniteCanvas,
  hd as MAX_NOTES_FROM_LINES,
  cc as SHAPE_TOOLS,
  Kn as TABLE_LIMITS,
  Fr as applySelectedDrawStyle,
  Si as applySelectedStrokeWidth,
  vd as diagramTemplate,
  bl as getInspectorGroups,
  fd as inkTextBox,
  no as isDiagramShape,
  bd as notesFromLines,
  wd as tableShapes
};
