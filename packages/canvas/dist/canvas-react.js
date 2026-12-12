import { jsxs as H, Fragment as Bt, jsx as $ } from "react/jsx-runtime";
import J, { useRef as pt, useState as ht, useLayoutEffect as Ce, useEffect as Kt, useMemo as Ie, useCallback as Lt, useImperativeHandle as bs, forwardRef as ws } from "react";
import { Minus as Pi, Plus as Ei, ChevronDown as ks, AlignLeft as Li, AlignCenter as Ti, AlignRight as Di, List as Ms, ListOrdered as Ss, Bold as $s, Italic as Cs, Underline as Is, Group as Fi, Ungroup as zs, Clipboard as Xs, Copy as jr, Lock as Oi, Trash2 as Ai, ChevronsUp as Ys, ArrowUp as _i, ArrowDown as Wi, ChevronsDown as Ns, ClipboardPaste as Ps, RotateCcw as Es, RotateCw as Hi, Undo2 as Ls, GripVertical as Ts, PenTool as Ds, Highlighter as Fs, Eraser as Os, Lasso as As, Settings2 as _s, AlignCenterVertical as Ki, AlignStartVertical as Ws, AlignEndVertical as Hs, AlignStartHorizontal as Ks, AlignCenterHorizontal as Bs, AlignEndHorizontal as js, AlignHorizontalSpaceAround as Rs, AlignVerticalSpaceAround as Us, X as Bi, Link as Gs, Tag as Vs, ThumbsUp as qs, MessageSquare as Zs, LockOpen as Po, MoreHorizontal as Eo, Workflow as Js, Rows as Qs, ScanText as tc, ImageDown as ec, ClipboardCopy as nc, MousePointer2 as rc, ChevronLeft as oc, ChevronRight as ic } from "lucide-react";
import { k as ji, l as mr, r as oo, a as Pt, v as ac, d as Se, s as sc, b as pr, f as ae, t as Lo, j as cc, n as lc, e as Ke, p as uc, C as dc, S as hc, m as fc, q as mc } from "./navigation-CH8x9xx7.js";
const pc = '.invoicex-canvas{position:relative;width:100%;height:100%;min-height:240px;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;outline:none;--canvas-slate-50: #f8fafc;--canvas-slate-100: #f1f5f9;--canvas-slate-200: #e2e8f0;--canvas-slate-300: #cbd5e1;--canvas-slate-400: #94a3b8;--canvas-slate-500: #64748b;--canvas-slate-600: #475569;--canvas-slate-700: #334155;--canvas-slate-800: #1e293b;--canvas-slate-900: #0f172a;--canvas-slate-950: #020617;--canvas-blue-50: #eff6ff;--canvas-blue-500: #3b82f6;--canvas-blue-600: #2563eb;--canvas-white: #fff;--canvas-slate-900-95: rgba(15,23,42,.95);--canvas-slate-900-90: rgba(15,23,42,.9);--canvas-slate-950-60: rgba(2,6,23,.6);--canvas-slate-950-70: rgba(2,6,23,.7);--canvas-white-95: rgba(255,255,255,.95);--canvas-white-90: rgba(255,255,255,.9);--canvas-white-10: rgba(255,255,255,.1);--canvas-blue-600-60: rgba(37,99,235,.6);--canvas-rose-500: #f43f5e;--canvas-rose-500-10: rgba(244,63,94,.1);--canvas-grid-dark: rgba(148,163,184,.16);--canvas-grid-light: rgba(100,116,139,.18);--canvas-shadow-sm: 0 1px 2px rgba(15,23,42,.12);--canvas-shadow-md: 0 4px 6px -1px rgba(15,23,42,.15);--canvas-shadow-lg: 0 10px 15px -3px rgba(15,23,42,.2);--canvas-shadow-xl: 0 20px 25px -5px rgba(15,23,42,.2), 0 8px 10px -6px rgba(15,23,42,.1)}.invoicex-canvas,.invoicex-canvas *,.invoicex-canvas *:before,.invoicex-canvas *:after{box-sizing:border-box}.invoicex-canvas *{-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}.invoicex-canvas input,.invoicex-canvas textarea,.invoicex-canvas [contenteditable=true],.invoicex-canvas [contenteditable=true] *{-webkit-user-select:text;user-select:text}.invoicex-canvas a{-webkit-touch-callout:initial}.invoicex-canvas .absolute{position:absolute}.invoicex-canvas .relative{position:relative}.invoicex-canvas .inset-0{top:0;right:0;bottom:0;left:0}.invoicex-canvas .top-0{top:0}.invoicex-canvas .top-4{top:1rem}.invoicex-canvas .left-0{left:0}.invoicex-canvas .left-1\\/2{left:50%}.invoicex-canvas .right-0{right:0}.invoicex-canvas .right-4{right:1rem}.invoicex-canvas .bottom-0{bottom:0}.invoicex-canvas .bottom-4{bottom:1rem}.invoicex-canvas .right-safe-4{right:max(1rem,env(safe-area-inset-right))}.invoicex-canvas .bottom-safe-4{bottom:max(1rem,env(safe-area-inset-bottom))}.invoicex-canvas .w-full{width:100%}.invoicex-canvas .h-full{height:100%}.invoicex-canvas .w-px{width:1px}.invoicex-canvas .h-px{height:1px}.invoicex-canvas .w-5{width:1.25rem}.invoicex-canvas .h-5{height:1.25rem}.invoicex-canvas .w-6{width:1.5rem}.invoicex-canvas .w-3{width:.75rem}.invoicex-canvas .h-3{height:.75rem}.invoicex-canvas .min-w-8{min-width:2rem}.invoicex-canvas .min-w-9{min-width:2.25rem}.invoicex-canvas .w-56{width:14rem}.invoicex-canvas .w-64{width:16rem}.invoicex-canvas .min-w-6{min-width:1.5rem}.invoicex-canvas .max-h-48{max-height:12rem}.invoicex-canvas .w-7{width:1.75rem}.invoicex-canvas .min-h-11{min-height:2.75rem}.invoicex-canvas .w-24{width:6rem}.invoicex-canvas .flex{display:flex}.invoicex-canvas .inline-flex{display:inline-flex}.invoicex-canvas .flex-1{flex:1 1 0%}.invoicex-canvas .flex-col{flex-direction:column}.invoicex-canvas .flex-wrap{flex-wrap:wrap}.invoicex-canvas .items-center{align-items:center}.invoicex-canvas .items-end{align-items:flex-end}.invoicex-canvas .justify-center{justify-content:center}.invoicex-canvas .justify-between{justify-content:space-between}.invoicex-canvas .gap-0\\.5{gap:.125rem}.invoicex-canvas .gap-1{gap:.25rem}.invoicex-canvas .gap-1\\.5{gap:.375rem}.invoicex-canvas .gap-2{gap:.5rem}.invoicex-canvas .block{display:block}.invoicex-canvas .hidden{display:none}.invoicex-canvas .p-1{padding:.25rem}.invoicex-canvas .p-0\\.5{padding:.125rem}.invoicex-canvas .p-2{padding:.5rem}.invoicex-canvas .p-2\\.5{padding:.625rem}.invoicex-canvas .p-3{padding:.75rem}.invoicex-canvas .p-4{padding:1rem}.invoicex-canvas .px-1{padding-left:.25rem;padding-right:.25rem}.invoicex-canvas .px-1\\.5{padding-left:.375rem;padding-right:.375rem}.invoicex-canvas .px-2{padding-left:.5rem;padding-right:.5rem}.invoicex-canvas .px-2\\.5{padding-left:.625rem;padding-right:.625rem}.invoicex-canvas .px-3{padding-left:.75rem;padding-right:.75rem}.invoicex-canvas .px-3\\.5{padding-left:.875rem;padding-right:.875rem}.invoicex-canvas .py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.invoicex-canvas .py-1{padding-top:.25rem;padding-bottom:.25rem}.invoicex-canvas .py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.invoicex-canvas .py-2{padding-top:.5rem;padding-bottom:.5rem}.invoicex-canvas .pt-1\\.5{padding-top:.375rem}.invoicex-canvas .pt-2{padding-top:.5rem}.invoicex-canvas .pl-2{padding-left:.5rem}.invoicex-canvas .pr-2{padding-right:.5rem}.invoicex-canvas .pr-7{padding-right:1.75rem}.invoicex-canvas .mt-0\\.5{margin-top:.125rem}.invoicex-canvas .mt-1{margin-top:.25rem}.invoicex-canvas .mt-2{margin-top:.5rem}.invoicex-canvas .mb-2{margin-bottom:.5rem}.invoicex-canvas .mr-1{margin-right:.25rem}.invoicex-canvas .right-1\\.5{right:.375rem}.invoicex-canvas .top-10{top:2.5rem}.invoicex-canvas .overflow-hidden{overflow:hidden}.invoicex-canvas .overflow-y-auto{overflow-y:auto}.invoicex-canvas .overflow-visible{overflow:visible}.invoicex-canvas .overflow-x-auto{overflow-x:auto}.invoicex-canvas .whitespace-nowrap{white-space:nowrap}.invoicex-canvas .whitespace-pre-wrap{white-space:pre-wrap}.invoicex-canvas .break-words{overflow-wrap:break-word}.invoicex-canvas .touch-none{touch-action:none}.invoicex-canvas .select-none{user-select:none;-webkit-user-select:none}.invoicex-canvas .pointer-events-none{pointer-events:none}.invoicex-canvas .cursor-pointer{cursor:pointer}.invoicex-canvas .origin-top-left{transform-origin:top left}.invoicex-canvas .-translate-x-1\\/2{transform:translate(-50%)}.invoicex-canvas .object-contain{object-fit:contain}.invoicex-canvas .outline-none{outline:none}.invoicex-canvas .opacity-0{opacity:0}.invoicex-canvas .opacity-40{opacity:.4}.invoicex-canvas .opacity-70{opacity:.7}.invoicex-canvas .opacity-60{opacity:.6}.invoicex-canvas .font-medium{font-weight:500}.invoicex-canvas .font-semibold{font-weight:600}.invoicex-canvas .font-bold{font-weight:700}.invoicex-canvas .uppercase{text-transform:uppercase}.invoicex-canvas .tracking-widest{letter-spacing:.1em}.invoicex-canvas .tracking-wide{letter-spacing:.025em}.invoicex-canvas .text-center{text-align:center}.invoicex-canvas .tabular-nums{font-variant-numeric:tabular-nums}.invoicex-canvas .underline{text-decoration:underline}.invoicex-canvas .italic{font-style:italic}.invoicex-canvas .text-white{color:var(--canvas-white)}.invoicex-canvas .text-slate-100{color:var(--canvas-slate-100)}.invoicex-canvas .text-slate-200{color:var(--canvas-slate-200)}.invoicex-canvas .text-slate-300{color:var(--canvas-slate-300)}.invoicex-canvas .text-slate-400{color:var(--canvas-slate-400)}.invoicex-canvas .text-slate-500{color:var(--canvas-slate-500)}.invoicex-canvas .text-slate-700{color:var(--canvas-slate-700)}.invoicex-canvas .text-slate-800{color:var(--canvas-slate-800)}.invoicex-canvas .text-slate-900{color:var(--canvas-slate-900)}.invoicex-canvas .text-xs{font-size:.75rem;line-height:1rem}.invoicex-canvas .text-sm{font-size:.875rem;line-height:1.25rem}.invoicex-canvas .text-base{font-size:1rem;line-height:1.5rem}.invoicex-canvas .text-\\[10px\\]{font-size:10px;line-height:1.1}.invoicex-canvas .text-\\[11px\\]{font-size:11px;line-height:1.25rem}.invoicex-canvas .bg-white{background-color:var(--canvas-white)}.invoicex-canvas .bg-transparent{background-color:transparent}.invoicex-canvas .bg-blue-600{background-color:var(--canvas-blue-600)}.invoicex-canvas .bg-blue-500{background-color:var(--canvas-blue-500)}.invoicex-canvas .bg-blue-50{background-color:var(--canvas-blue-50)}.invoicex-canvas .bg-slate-50{background-color:var(--canvas-slate-50)}.invoicex-canvas .bg-slate-900\\/95{background-color:var(--canvas-slate-900-95)}.invoicex-canvas .bg-slate-900\\/90{background-color:var(--canvas-slate-900-90)}.invoicex-canvas .bg-slate-950\\/60{background-color:var(--canvas-slate-950-60)}.invoicex-canvas .bg-slate-950\\/70{background-color:var(--canvas-slate-950-70)}.invoicex-canvas .bg-white\\/95{background-color:var(--canvas-white-95)}.invoicex-canvas .bg-white\\/90{background-color:var(--canvas-white-90)}.invoicex-canvas .bg-slate-200{background-color:var(--canvas-slate-200)}.invoicex-canvas .bg-slate-700{background-color:var(--canvas-slate-700)}.invoicex-canvas .bg-slate-800{background-color:var(--canvas-slate-800)}.invoicex-canvas .bg-slate-900{background-color:var(--canvas-slate-900)}.invoicex-canvas .bg-slate-950{background-color:var(--canvas-slate-950)}.invoicex-canvas .border{border-width:1px;border-style:solid}.invoicex-canvas .border-2{border-width:2px;border-style:solid}.invoicex-canvas .border-t{border-top-width:1px;border-top-style:solid}.invoicex-canvas .border-l{border-left-width:1px;border-left-style:solid}.invoicex-canvas .border-r{border-right-width:1px;border-right-style:solid}.invoicex-canvas .border-white\\/10{border-color:var(--canvas-white-10)}.invoicex-canvas .border-slate-200{border-color:var(--canvas-slate-200)}.invoicex-canvas .border-white{border-color:#fff}.invoicex-canvas .border-slate-100{border-color:var(--canvas-slate-100)}.invoicex-canvas .border-slate-300{border-color:var(--canvas-slate-300)}.invoicex-canvas .border-slate-600{border-color:var(--canvas-slate-600)}.invoicex-canvas .border-slate-700{border-color:var(--canvas-slate-700)}.invoicex-canvas .border-blue-600{border-color:var(--canvas-blue-600)}.invoicex-canvas .border-blue-600\\/60{border-color:var(--canvas-blue-600-60)}.invoicex-canvas .rounded{border-radius:.25rem}.invoicex-canvas .rounded-sm{border-radius:.125rem}.invoicex-canvas .rounded-md{border-radius:.375rem}.invoicex-canvas .rounded-lg{border-radius:.5rem}.invoicex-canvas .rounded-xl{border-radius:.75rem}.invoicex-canvas .rounded-2xl{border-radius:1rem}.invoicex-canvas .rounded-full{border-radius:9999px}.invoicex-canvas .shadow-sm{box-shadow:var(--canvas-shadow-sm)}.invoicex-canvas .shadow-md{box-shadow:var(--canvas-shadow-md)}.invoicex-canvas .shadow-lg{box-shadow:var(--canvas-shadow-lg)}.invoicex-canvas .shadow-xl{box-shadow:var(--canvas-shadow-xl)}.invoicex-canvas .z-20{z-index:20}.invoicex-canvas .z-30{z-index:30}.invoicex-canvas .z-40{z-index:40}.invoicex-canvas .z-50{z-index:50}.invoicex-canvas .top-3{top:.75rem}.invoicex-canvas .right-3{right:.75rem}.invoicex-canvas .bottom-3{bottom:.75rem}.invoicex-canvas .cursor-crosshair{cursor:crosshair}.invoicex-canvas .h-7{height:1.75rem}.invoicex-canvas .h-6{height:1.5rem}.invoicex-canvas .text-decoration-underline{text-decoration:underline}.invoicex-canvas .hover\\:bg-blue-500:hover{background-color:var(--canvas-blue-500)}.invoicex-canvas .hover\\:bg-blue-50:hover{background-color:var(--canvas-blue-50)}.invoicex-canvas .hover\\:opacity-100:hover{opacity:1}.invoicex-canvas .hover\\:bg-slate-800:hover:not(:disabled){background-color:var(--canvas-slate-800)}.invoicex-canvas .hover\\:bg-slate-100:hover:not(:disabled){background-color:var(--canvas-slate-100)}.invoicex-canvas .hover\\:bg-slate-50:hover{background-color:var(--canvas-slate-50)}.invoicex-canvas .text-rose-500{color:var(--canvas-rose-500)}.invoicex-canvas .hover\\:bg-rose-500\\/10:hover:not(:disabled){background-color:var(--canvas-rose-500-10)}.invoicex-canvas .disabled\\:opacity-30:disabled{opacity:.3}.invoicex-canvas .disabled\\:cursor-default:disabled{cursor:default}.invoicex-canvas .focus\\:outline-none:focus{outline:none}.invoicex-canvas .focus-visible\\:outline:focus-visible{outline-style:solid}.invoicex-canvas .focus-visible\\:outline-2:focus-visible{outline-width:2px}.invoicex-canvas .focus-visible\\:outline-offset-2:focus-visible{outline-offset:2px}.invoicex-canvas .focus-visible\\:outline-offset-1:focus-visible{outline-offset:1px}.invoicex-canvas .focus-visible\\:outline-blue-500:focus-visible{outline-color:var(--canvas-blue-500)}.invoicex-canvas .focus-visible\\:outline-blue-600:focus-visible{outline-color:var(--canvas-blue-600)}.invoicex-canvas .-inset-0\\.5{top:-.125rem;right:-.125rem;bottom:-.125rem;left:-.125rem}.invoicex-canvas .w-3\\.5{width:.875rem}.invoicex-canvas .h-3\\.5{height:.875rem}.invoicex-canvas .w-4{width:1rem}.invoicex-canvas .h-4{height:1rem}.invoicex-canvas .w-8{width:2rem}.invoicex-canvas .w-10{width:2.5rem}.invoicex-canvas .min-w-10{min-width:2.5rem}.invoicex-canvas .shrink-0{flex-shrink:0}.invoicex-canvas .h-8{height:2rem}.invoicex-canvas .h-10{height:2.5rem}.invoicex-canvas .w-44{width:11rem}.invoicex-canvas .min-w-20{min-width:5rem}.invoicex-canvas .max-w-\\[calc\\(100vw-2rem\\)\\]{max-width:calc(100vw - 2rem)}.invoicex-canvas .leading-none{line-height:1}.invoicex-canvas .appearance-none{-webkit-appearance:none;-moz-appearance:none;appearance:none}.invoicex-canvas .pointer-events-auto{pointer-events:auto}.invoicex-canvas .backdrop-blur-sm{-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.invoicex-canvas .backdrop-blur-md{-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}.invoicex-canvas .transition-all{transition-property:all;transition-duration:.15s}.invoicex-canvas .transition-transform{transition-property:transform;transition-duration:.15s}.invoicex-canvas .transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-duration:.15s}.invoicex-canvas .canvas-color-targets{display:flex;gap:3px;padding:3px;border-radius:8px;background:var(--canvas-slate-100)}.invoicex-canvas .canvas-color-targets button{min-width:48px;height:26px;padding:0 7px;border:0;border-radius:6px;background:transparent;color:var(--canvas-slate-600);font:600 11px/1 inherit;cursor:pointer}.invoicex-canvas .canvas-color-targets button:hover{background:var(--canvas-white);color:var(--canvas-slate-900)}.invoicex-canvas .canvas-color-targets button.is-active{background:var(--canvas-blue-600);color:var(--canvas-white)}.invoicex-canvas .canvas-color-presets{display:flex;flex-wrap:wrap;gap:6px;max-width:286px;padding:2px 1px}.invoicex-canvas .canvas-color-preset{width:20px;height:20px;border:1px solid;border-radius:999px;cursor:pointer}.invoicex-canvas .canvas-color-wheel-trigger{display:inline-flex;width:21px;height:21px;padding:3px;border-radius:999px;background:conic-gradient(from -30deg,#ff3b30,#fc0,#34c759,#00c7be,#007aff,#af52de,#ff2d55,#ff3b30);box-shadow:0 0 0 1px #0f172a24}.invoicex-canvas .canvas-color-wheel-trigger-dot{display:block;width:100%;height:100%;border:1.5px solid var(--canvas-white);border-radius:999px;box-shadow:inset 0 0 0 1px #0f172a29}.invoicex-canvas .canvas-color-preset:focus-visible,.invoicex-canvas .canvas-color-targets button:focus-visible,.invoicex-canvas .canvas-color-hex-input:focus-visible,.invoicex-canvas .canvas-color-wheel-hue:focus-visible,.invoicex-canvas .canvas-color-wheel-sv:focus-visible{outline:2px solid var(--canvas-blue-600);outline-offset:2px}.invoicex-canvas .canvas-color-wheel{display:grid;grid-template-columns:132px 132px;gap:8px;align-items:center}.invoicex-canvas .canvas-color-wheel-hue,.invoicex-canvas .canvas-color-wheel-sv{position:relative;width:132px;height:132px;border-radius:999px;touch-action:none;cursor:crosshair}.invoicex-canvas .canvas-color-wheel-hue{background:conic-gradient(red,#ff0,#0f0,#0ff,#00f,#f0f,red)}.invoicex-canvas .canvas-color-wheel-core{position:absolute;top:23px;right:23px;bottom:23px;left:23px;border:2px solid var(--canvas-white);border-radius:999px;box-shadow:inset 0 0 0 1px #0f172a38,0 1px 3px #0f172a2e}.invoicex-canvas .canvas-color-wheel-hue-marker,.invoicex-canvas .canvas-color-wheel-sv-marker{position:absolute;width:14px;height:14px;border:2px solid var(--canvas-white);border-radius:999px;box-shadow:0 0 0 1px #0f172ab8,0 1px 3px #0f172a47;transform:translate(-50%,-50%);pointer-events:none}.invoicex-canvas .canvas-color-wheel-sv{border-radius:8px;background-image:linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,transparent)}.invoicex-canvas .canvas-color-wheel-sv-marker{left:0;top:0}.invoicex-canvas .canvas-color-wheel-value{grid-column:1 / -1;display:flex;align-items:center;gap:7px;min-height:26px;color:var(--canvas-slate-500);font:700 11px/1 ui-monospace,monospace}.invoicex-canvas .canvas-color-wheel-preview{width:22px;height:22px;border:1px solid var(--canvas-slate-300);border-radius:6px}.invoicex-canvas .canvas-color-hex{grid-column:1 / -1;display:flex;align-items:center;gap:5px;height:30px;padding:0 8px;border:1px solid var(--canvas-slate-200);border-radius:7px;background:var(--canvas-white);color:var(--canvas-slate-500);font:700 11px/1 ui-monospace,monospace}.invoicex-canvas .canvas-color-hex-input{min-width:0;flex:1;height:26px;border:0;outline:0;background:transparent;color:var(--canvas-slate-800);font:inherit;letter-spacing:.08em}.invoicex-canvas .canvas-color-hex-input:focus-visible{outline-offset:-1px}.invoicex-canvas .bg-slate-100{background-color:var(--canvas-slate-100)}.invoicex-canvas .canvas-selection-action-buttons{min-width:0}.invoicex-canvas .canvas-selection-action-buttons>button{flex:0 0 auto}.invoicex-canvas .canvas-rich-text ul,.invoicex-canvas .canvas-rich-text ol{margin:0;padding-left:0;list-style:none}.invoicex-canvas [data-canvas-text-view] ul,.invoicex-canvas [data-canvas-text-view] ol,.invoicex-canvas [data-canvas-text-view] li{pointer-events:none}.invoicex-canvas [data-canvas-text-view] li a{pointer-events:auto}.invoicex-canvas .canvas-rich-text ul>li:before{content:"• "}.invoicex-canvas .canvas-rich-text ul[data-list-style=dash]>li:before{content:"– "}.invoicex-canvas .canvas-rich-text ol{counter-reset:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li{counter-increment:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li:before{content:counter(canvas-list-item) ". "}@media(max-width:400px){.invoicex-canvas .canvas-selection-actions{flex-direction:column;align-items:stretch;gap:.25rem}.invoicex-canvas .canvas-selection-label{padding-left:.25rem}.invoicex-canvas .canvas-selection-action-buttons{flex-wrap:nowrap;gap:.125rem;overflow-x:auto;scrollbar-width:none}.invoicex-canvas .canvas-selection-action-buttons::-webkit-scrollbar{display:none}}@media(max-width:360px){.invoicex-canvas .canvas-selection-action-buttons>button{width:1.75rem;height:1.75rem;flex-basis:1.75rem}}@media(prefers-reduced-motion:reduce){.invoicex-canvas,.invoicex-canvas *,.invoicex-canvas *:before,.invoicex-canvas *:after{scroll-behavior:auto!important;transition-duration:.01ms!important}}:where(.invoicex-canvas) button{border:0 solid;background-color:transparent;font-family:inherit;cursor:pointer}:where(.invoicex-canvas) .bg-current{background-color:currentColor}', st = Object.freeze({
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
}), Ri = 12;
function Rr(t) {
  return t.map((e, n) => `${n === 0 ? "M" : "L"} ${e.x} ${e.y}`).join(" ");
}
function Rn(t, e, n) {
  return !(Math.min(t.x, n.x) > e.x || e.x > Math.max(t.x, n.x) || Math.min(t.y, n.y) > e.y || e.y > Math.max(t.y, n.y));
}
function Un(t, e, n) {
  return (e.y - t.y) * (n.x - e.x) - (e.x - t.x) * (n.y - e.y);
}
function Gn(t, e, n, r) {
  const i = Un(t, e, n), a = Un(t, e, r), s = Un(n, r, t), p = Un(n, r, e);
  return Math.abs(i) < 1e-6 && Rn(t, n, e) || Math.abs(a) < 1e-6 && Rn(t, r, e) || Math.abs(s) < 1e-6 && Rn(n, t, r) || Math.abs(p) < 1e-6 && Rn(n, e, r) ? !0 : i > 0 != a > 0 && s > 0 != p > 0;
}
function xc(t, e, n) {
  const r = Math.min(t.x, e.x), o = Math.max(t.x, e.x), i = Math.min(t.y, e.y), a = Math.max(t.y, e.y);
  if (o < n.minX || r > n.maxX || a < n.minY || i > n.maxY) return !1;
  if (t.x >= n.minX && t.x <= n.maxX && t.y >= n.minY && t.y <= n.maxY || e.x >= n.minX && e.x <= n.maxX && e.y >= n.minY && e.y <= n.maxY) return !0;
  const s = { x: n.minX, y: n.minY }, p = { x: n.maxX, y: n.minY }, m = { x: n.maxX, y: n.maxY }, u = { x: n.minX, y: n.maxY };
  return Gn(t, e, s, p) || Gn(t, e, p, m) || Gn(t, e, m, u) || Gn(t, e, u, s);
}
function gc(t, e) {
  for (let n = 1; n < t.length; n++)
    for (const r of e)
      if (xc(t[n - 1], t[n], r)) return !0;
  return !1;
}
function Ur(t) {
  let e = 0;
  for (let n = 1; n < t.length; n++) e += Math.hypot(t[n].x - t[n - 1].x, t[n].y - t[n - 1].y);
  return e;
}
function io(t) {
  if (t.length === 0) return { x: 0, y: 0 };
  if (t.length === 1) return { x: t[0].x, y: t[0].y };
  const e = Ur(t);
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
function Dn(t, e) {
  return Math.atan2(e.y - t.y, e.x - t.x);
}
function To(t, e, n, r) {
  const o = /* @__PURE__ */ new Set([t, e]), i = Math.min(t, e), a = Math.max(t, e), s = Ri * 1.2;
  for (const p of n) {
    const m = (r === "x" ? p.minX : p.minY) - s, u = (r === "x" ? p.maxX : p.maxY) + s, y = (d) => d >= i - s * 4 && d <= a + s * 4;
    y(m) && o.add(m), y(u) && o.add(u);
  }
  return [...o].sort((p, m) => Math.abs(p - t) - Math.abs(m - t));
}
function Ui(t) {
  const e = [];
  for (const n of t) {
    const r = e[e.length - 1];
    (!r || r.x !== n.x || r.y !== n.y) && e.push(n);
  }
  return e;
}
function Gi(t) {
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
function vc(t, e, n) {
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
  return Gi(r);
}
function yc(t, e, n) {
  const r = t[e], o = t[e + 1];
  if (!r || !o || !Number.isFinite(n) || r.x !== o.x && r.y !== o.y) return [...t];
  const i = r.x === o.x ? [r, { x: n, y: r.y }, { x: n, y: o.y }, o] : [r, { x: r.x, y: n }, { x: o.x, y: n }, o];
  return Gi([
    ...t.slice(0, e),
    ...i,
    ...t.slice(e + 2)
  ]);
}
function Pr(t, e) {
  const n = [], r = [];
  for (const i of t) {
    const a = Ui(i);
    a.length < 2 || (gc(a, e) ? r.push(a) : n.push(a));
  }
  const o = n.length > 0 ? n : r;
  return o.length === 0 ? [] : o.reduce((i, a) => Ur(a) < Ur(i) ? a : i);
}
function Do(t) {
  for (let e = 1; e < t.length; e++) {
    if (t[e - 1].x !== t[e].x) return "x";
    if (t[e - 1].y !== t[e].y) return "y";
  }
}
function mn(t, e, n, r) {
  const o = Math.min(t, e), i = Math.max(t, e), a = Math.max(48, Math.abs(e - t) * 0.35, Ri * 4);
  if (r === "x") {
    if (n === "e") return i + a;
    if (n === "w") return o - a;
  } else {
    if (n === "s") return i + a;
    if (n === "n") return o - a;
  }
  return t <= e ? o - a : i + a;
}
function bc(t, e, n, r, o) {
  const i = (t.x + e.x) / 2, a = (t.y + e.y) / 2;
  if (n === "u") {
    if (r) {
      const p = mn(t.x, e.x, t.side, "x");
      return [t, { x: p, y: t.y }, { x: p, y: e.y }, e];
    }
    const s = mn(t.y, e.y, t.side, "y");
    return [t, { x: t.x, y: s }, { x: e.x, y: s }, e];
  }
  if (n === "zigzag") {
    if (r) {
      const m = mn(t.x, e.x, t.side, "x"), u = mn(t.y, e.y, t.side, "y");
      return o ? [t, { x: m, y: t.y }, { x: m, y: u }, { x: i, y: u }, { x: i, y: e.y }, e] : [t, { x: m, y: t.y }, { x: m, y: u }, { x: e.x, y: u }, e];
    }
    const s = mn(t.y, e.y, t.side, "y"), p = mn(t.x, e.x, t.side, "x");
    return o ? [t, { x: t.x, y: s }, { x: p, y: s }, { x: p, y: e.y }, e] : [t, { x: t.x, y: s }, { x: p, y: s }, { x: p, y: a }, { x: e.x, y: a }, e];
  }
  return [];
}
function Vi(t, e, n = [], r = "elbow", o = []) {
  if (o.length > 0) return vc(t, e, o);
  const i = t.side ?? (Math.abs(e.x - t.x) >= Math.abs(e.y - t.y) ? "e" : "s"), a = e.side ?? (i === "e" || i === "w" ? "w" : "n"), s = i === "e" || i === "w", p = a === "e" || a === "w", m = To(t.x, e.x, n, "x"), u = To(t.y, e.y, n, "y"), y = [];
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
  const d = Pr(y, n);
  if (r === "elbow") return d;
  if (r === "reverse") {
    const b = Do(d), h = Pr(y.filter((c) => Do(c) !== b), n);
    return h.length > 1 ? h : d;
  }
  const v = bc(t, e, r, s, p), x = Pr([v], n);
  return x.length > 1 ? x : d;
}
function qi(t) {
  return t.length < 2 ? 0 : Dn(t[t.length - 2], t[t.length - 1]);
}
const { PI: wc } = Math, Fn = wc + 1e-4, Fo = 0.5, Oo = [1, 1];
function Ao(t, e, n, r = (o) => o) {
  return t * r(0.5 - e * (0.5 - n));
}
const { min: Er } = Math;
function Zi(t, e, n) {
  let r = Er(1, e / n);
  return Er(1, t + (Er(1, 1 - r) - t) * (r * 0.275));
}
function kc(t) {
  return [-t[0], -t[1]];
}
function ze(t, e) {
  return [t[0] + e[0], t[1] + e[1]];
}
function _o(t, e, n) {
  return t[0] = e[0] + n[0], t[1] = e[1] + n[1], t;
}
function Be(t, e) {
  return [t[0] - e[0], t[1] - e[1]];
}
function Gr(t, e, n) {
  return t[0] = e[0] - n[0], t[1] = e[1] - n[1], t;
}
function We(t, e) {
  return [t[0] * e, t[1] * e];
}
function Lr(t, e, n) {
  return t[0] = e[0] * n, t[1] = e[1] * n, t;
}
function Mc(t, e) {
  return [t[0] / e, t[1] / e];
}
function Ji(t) {
  return [t[1], -t[0]];
}
function Tr(t, e) {
  let n = e[0];
  return t[0] = e[1], t[1] = -n, t;
}
function Wo(t, e) {
  return t[0] * e[0] + t[1] * e[1];
}
function Sc(t, e) {
  return t[0] === e[0] && t[1] === e[1];
}
function $c(t) {
  return Math.hypot(t[0], t[1]);
}
function Ho(t, e) {
  let n = t[0] - e[0], r = t[1] - e[1];
  return n * n + r * r;
}
function Qi(t) {
  return Mc(t, $c(t));
}
function Cc(t, e) {
  return Math.hypot(t[1] - e[1], t[0] - e[0]);
}
function ao(t, e, n) {
  let r = Math.sin(n), o = Math.cos(n), i = t[0] - e[0], a = t[1] - e[1], s = i * o - a * r, p = i * r + a * o;
  return [s + e[0], p + e[1]];
}
function Ko(t, e, n, r) {
  let o = Math.sin(r), i = Math.cos(r), a = e[0] - n[0], s = e[1] - n[1], p = a * i - s * o, m = a * o + s * i;
  return t[0] = p + n[0], t[1] = m + n[1], t;
}
function Bo(t, e, n) {
  return ze(t, We(Be(e, t), n));
}
function Ic(t, e, n, r) {
  let o = n[0] - e[0], i = n[1] - e[1];
  return t[0] = e[0] + o * r, t[1] = e[1] + i * r, t;
}
function ta(t, e, n) {
  return ze(t, We(e, n));
}
const Rt = [0, 0], Oe = [0, 0], Ae = [0, 0];
function zc(t, e) {
  let n = ta(t, Qi(Ji(Be(t, ze(t, [1, 1])))), -e), r = [], o = 1 / 13;
  for (let i = o; i <= 1; i += o) r.push(ao(n, t, Fn * 2 * i));
  return r;
}
function Xc(t, e, n) {
  let r = [], o = 1 / n;
  for (let i = o; i <= 1; i += o) r.push(ao(e, t, Fn * i));
  return r;
}
function Yc(t, e, n) {
  let r = Be(e, n), o = We(r, 0.5), i = We(r, 0.51);
  return [Be(t, o), Be(t, i), ze(t, i), ze(t, o)];
}
function Nc(t, e, n, r) {
  let o = [], i = ta(t, e, n), a = 1 / r;
  for (let s = a; s < 1; s += a) o.push(ao(i, t, Fn * 3 * s));
  return o;
}
function Pc(t, e, n) {
  return [ze(t, We(e, n)), ze(t, We(e, n * 0.99)), Be(t, We(e, n * 0.99)), Be(t, We(e, n))];
}
function jo(t, e, n) {
  return t === !1 || t === void 0 ? 0 : t === !0 ? Math.max(e, n) : t;
}
function Ec(t, e, n) {
  return t.slice(0, 10).reduce((r, o) => {
    let i = o.pressure;
    return e && (i = Zi(r, o.distance, n)), (r + i) / 2;
  }, t[0].pressure);
}
function Lc(t, e = {}) {
  let { size: n = 16, smoothing: r = 0.5, thinning: o = 0.5, simulatePressure: i = !0, easing: a = (z) => z, start: s = {}, end: p = {}, last: m = !1 } = e, { cap: u = !0, easing: y = (z) => z * (2 - z) } = s, { cap: d = !0, easing: v = (z) => --z * z * z + 1 } = p;
  if (t.length === 0 || n <= 0) return [];
  let x = t[t.length - 1].runningLength, b = jo(s.taper, n, x), h = jo(p.taper, n, x), c = (n * r) ** 2, l = [], g = [], f = Ec(t, i, n), w = Ao(n, o, t[t.length - 1].pressure, a), k, C = t[0].vector, S = t[0].point, M = S, X = S, N = M, I = !1;
  for (let z = 0; z < t.length; z++) {
    let { pressure: tt } = t[z], { point: ft, vector: mt, distance: ut, runningLength: rt } = t[z], xt = z === t.length - 1;
    if (!xt && x - rt < 3) continue;
    o ? (i && (tt = Zi(f, ut, n)), w = Ao(n, o, tt, a)) : w = n / 2, k === void 0 && (k = w);
    let ct = rt < b ? y(rt / b) : 1, B = x - rt < h ? v((x - rt) / h) : 1;
    w = Math.max(0.01, w * Math.min(ct, B));
    let D = (xt ? t[z] : t[z + 1]).vector, R = xt ? 1 : Wo(mt, D), G = Wo(mt, C) < 0 && !I, it = R !== null && R < 0;
    if (G || it) {
      Tr(Rt, C), Lr(Rt, Rt, w);
      for (let E = 0; E <= 1; E += 0.07692307692307693) Gr(Oe, ft, Rt), Ko(Oe, Oe, ft, Fn * E), X = [Oe[0], Oe[1]], l.push(X), _o(Ae, ft, Rt), Ko(Ae, Ae, ft, Fn * -E), N = [Ae[0], Ae[1]], g.push(N);
      S = X, M = N, it && (I = !0);
      continue;
    }
    if (I = !1, xt) {
      Tr(Rt, mt), Lr(Rt, Rt, w), l.push(Be(ft, Rt)), g.push(ze(ft, Rt));
      continue;
    }
    Ic(Rt, D, mt, R), Tr(Rt, Rt), Lr(Rt, Rt, w), Gr(Oe, ft, Rt), X = [Oe[0], Oe[1]], (z <= 1 || Ho(S, X) > c) && (l.push(X), S = X), _o(Ae, ft, Rt), N = [Ae[0], Ae[1]], (z <= 1 || Ho(M, N) > c) && (g.push(N), M = N), f = tt, C = mt;
  }
  let F = [t[0].point[0], t[0].point[1]], O = t.length > 1 ? [t[t.length - 1].point[0], t[t.length - 1].point[1]] : ze(t[0].point, [1, 1]), A = [], K = [];
  if (t.length === 1) {
    if (!(b || h) || m) return zc(F, k || w);
  } else {
    b || h && t.length === 1 || (u ? A.push(...Xc(F, g[0], 13)) : A.push(...Yc(F, l[0], g[0])));
    let z = Ji(kc(t[t.length - 1].vector));
    h || b && t.length === 1 ? K.push(O) : d ? K.push(...Nc(O, z, w, 29)) : K.push(...Pc(O, z, w));
  }
  return l.concat(K, g.reverse(), A);
}
const Ro = [0, 0];
function Uo(t) {
  return t != null && t >= 0;
}
function Tc(t, e = {}) {
  var d;
  let { streamline: n = 0.5, size: r = 16, last: o = !1 } = e;
  if (t.length === 0) return [];
  let i = 0.15 + (1 - n) * 0.85, a = Array.isArray(t[0]) ? t : t.map(({ x: v, y: x, pressure: b = Fo }) => [v, x, b]);
  if (a.length === 2) {
    let v = a[1];
    a = a.slice(0, -1);
    for (let x = 1; x < 5; x++) a.push(Bo(a[0], v, x / 4));
  }
  a.length === 1 && (a = [...a, [...ze(a[0], Oo), ...a[0].slice(2)]]);
  let s = [{ point: [a[0][0], a[0][1]], pressure: Uo(a[0][2]) ? a[0][2] : 0.25, vector: [...Oo], distance: 0, runningLength: 0 }], p = !1, m = 0, u = s[0], y = a.length - 1;
  for (let v = 1; v < a.length; v++) {
    let x = o && v === y ? [a[v][0], a[v][1]] : Bo(u.point, a[v], i);
    if (Sc(u.point, x)) continue;
    let b = Cc(x, u.point);
    if (m += b, v < y && !p) {
      if (m < r) continue;
      p = !0;
    }
    Gr(Ro, u.point, x), u = { point: x, pressure: Uo(a[v][2]) ? a[v][2] : Fo, vector: Qi(Ro), distance: b, runningLength: m }, s.push(u);
  }
  return s[0].vector = ((d = s[1]) == null ? void 0 : d.vector) || [0, 0], s;
}
function Dc(t, e = {}) {
  return Lc(Tc(t, e), e);
}
var ea = Dc;
function wn(t) {
  if (t.fillColor)
    try {
      return oo(t.fillColor);
    } catch {
      return t.color ? Pt[t.color].bg : Pt.blue.bg;
    }
  return t.color ? Pt[t.color].bg : Pt.blue.bg;
}
function An(t) {
  if (t.strokeColor)
    try {
      return oo(t.strokeColor);
    } catch {
      return t.color ? Pt[t.color].border : "#2563eb";
    }
  return t.color ? Pt[t.color].border : "#2563eb";
}
function na(t) {
  return An(t);
}
function He(t) {
  if (t.textColor)
    try {
      return oo(t.textColor);
    } catch {
      return t.color ? Pt[t.color].text : "#0f172a";
    }
  return t.color ? Pt[t.color].text : "#0f172a";
}
function ra(t, e, n) {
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
function Fc(t) {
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
function Oc(t, e) {
  return e === "highlighter" ? { size: t * 2.5, thinning: 0, smoothing: 0.5, streamline: 0.5, last: !0 } : { size: t, thinning: 0.5, smoothing: 0.62, streamline: 0.62, last: !0 };
}
function nr(t, e) {
  return e === "highlighter" ? t * 1.25 : t / 2;
}
function oa(t, e, n) {
  return t.length < 2 ? [] : ea(t, Oc(e, n));
}
function Go(t, e, n) {
  if (t.length === 0) return "";
  if (t.length === 1) {
    const [p, m] = t[0], u = nr(e, n);
    return `M ${p - u} ${m} A ${u} ${u} 0 1 0 ${p + u} ${m} A ${u} ${u} 0 1 0 ${p - u} ${m} Z`;
  }
  const r = oa(t, e, n);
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
function Ac(t) {
  if (t.length === 0) return "";
  const [e] = t;
  if (t.length <= 2)
    return t.map(([o, i], a) => `${a === 0 ? "M" : "L"} ${o} ${i}`).join(" ");
  let n = `M ${e[0]} ${e[1]}`;
  for (let o = 1; o < t.length - 1; o += 1) {
    const [i, a] = t[o], [s, p] = t[o + 1];
    n += ` Q ${i} ${a} ${Vo(i, s)} ${Vo(a, p)}`;
  }
  const r = t[t.length - 1];
  return `${n} L ${r[0]} ${r[1]}`;
}
function _c(t) {
  return { size: t, thinning: 0.6, smoothing: 0.35, streamline: 0.18, simulatePressure: !1, last: !0 };
}
function ia(t) {
  return t.type === "draw" && t.inkStyle === "raw" && (t.drawMode ?? "pen") === "pen" && Array.isArray(t.pressures) && Array.isArray(t.points) && t.pressures.length === t.points.length && t.points.length >= 2;
}
function aa(t, e, n) {
  return ea(t.map(([r, o], i) => [r, o, e[i]]), _c(n));
}
function Wc(t) {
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
function Hc(t, e, n) {
  return Wc(aa(t, e, n));
}
function Vo(t, e) {
  return Math.round((t + e) / 2 * 1e3) / 1e3;
}
const qo = /* @__PURE__ */ new WeakMap();
function Vr(t, e = 1) {
  if (t.type !== "draw") return { d: "", filled: !1, width: 0, opacity: 1 };
  const n = t.points ?? [], r = t.strokeWidth ?? 3, o = t.drawMode ?? "pen", i = o === "highlighter" ? 0.35 : 1;
  if (t.inkStyle === void 0 && n.length === 1)
    return { d: Fc(n), filled: !1, width: r / e, opacity: i };
  const a = t.inkStyle === "raw", s = n.length > 0 && (n.length === 1 || a && n.every(([m, u]) => m === n[0][0] && u === n[0][1]));
  return !s && ia(t) ? { d: Hc(n, t.pressures, r), filled: !0, width: r, opacity: i } : {
    d: s ? Go([n[0]], r, o) : a ? Ac(n) : Go(n, r, o),
    filled: s || !a,
    width: o === "highlighter" ? r * 2.5 : r,
    opacity: i
  };
}
function sa(t, e = 1) {
  var o;
  if (t.type !== "draw" || t.inkStyle === void 0 && ((o = t.points) == null ? void 0 : o.length) === 1) return Vr(t, e);
  const n = qo.get(t);
  if (n) return n;
  const r = Vr(t);
  return qo.set(t, r), r;
}
function Me(t) {
  return t.replace(/[&<>\"]/g, (e) => e === "&" ? "&amp;" : e === "<" ? "&lt;" : e === ">" ? "&gt;" : "&quot;");
}
function ca(t) {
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
const Zo = /* @__PURE__ */ new WeakMap();
function xr(t) {
  const e = Zo.get(t);
  if (e !== void 0) return e;
  const n = t.html ? mr(t.html) : t.text ? Me(t.text).replace(/\n/g, "<br>") : "";
  return Zo.set(t, n), n;
}
function qr(t) {
  if (t)
    try {
      return ac(t);
    } catch {
      return;
    }
}
function on(t) {
  try {
    return ji(t);
  } catch {
    return null;
  }
}
function Mn(t) {
  return t.html ? ca(t.html).map((e) => e.map((n) => n.text).join("")).join(`
`) : t.text ?? "";
}
const Vn = 12;
function Qt(t) {
  return {
    minX: Math.min(t.x, t.x + t.w),
    minY: Math.min(t.y, t.y + t.h),
    maxX: Math.max(t.x, t.x + t.w),
    maxY: Math.max(t.y, t.y + t.h)
  };
}
function fe(t) {
  return { x: t.x + t.w / 2, y: t.y + t.h / 2 };
}
function Kc(t, e) {
  if (e.length < 3) return !1;
  let n = !1;
  for (let r = 0, o = e.length - 1; r < e.length; o = r++) {
    const i = e[r], a = e[o];
    if (!i || !a) continue;
    if ($e(t.x, t.y, i.x, i.y, a.x, a.y) <= 1e-9)
      return !0;
    i.y > t.y != a.y > t.y && t.x < (a.x - i.x) * (t.y - i.y) / (a.y - i.y) + i.x && (n = !n);
  }
  return n;
}
function Nt(t) {
  const e = t.rotation ?? 0, n = Qt(t);
  if (!e) return n;
  const r = fe(t), o = Math.cos(e), i = Math.sin(e), a = [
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
function sr(t, e, n) {
  const r = t.rotation ?? 0;
  if (!r) return { x: e, y: n };
  const o = fe(t), i = Math.cos(-r), a = Math.sin(-r), s = e - o.x, p = n - o.y;
  return { x: o.x + s * i - p * a, y: o.y + s * a + p * i };
}
function $e(t, e, n, r, o, i) {
  const a = o - n, s = i - r, p = a * a + s * s, m = p === 0 ? 0 : Math.max(0, Math.min(1, ((t - n) * a + (e - r) * s) / p));
  return Math.hypot(t - (n + m * a), e - (r + m * s));
}
function bn(t, e, n, r, o, i) {
  const a = 8 / r;
  if (t.type === "arrow") {
    const m = (t.strokeWidth ?? 2.5) / r / 2 + a, u = xe(t, o ?? /* @__PURE__ */ new Map(), i);
    if (u.routing === "orthogonal" && u.pathPoints && u.pathPoints.length > 1) {
      for (let d = 1; d < u.pathPoints.length; d++) {
        const v = u.pathPoints[d - 1], x = u.pathPoints[d];
        if ($e(e, n, v.x, v.y, x.x, x.y) <= m) return !0;
      }
      return !1;
    }
    if (u.bend === 0) return $e(e, n, u.start.x, u.start.y, u.end.x, u.end.y) <= m;
    let y = u.start;
    for (let d = 1; d <= 16; d++) {
      const v = kn(d / 16, u.start, u.control, u.end);
      if ($e(e, n, y.x, y.y, v.x, v.y) <= m) return !0;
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
      if ($e(e, n, v, x, b, h) <= y) return !0;
    }
    return !1;
  }
  const s = sr(t, e, n), p = Qt(t);
  if (t.type === "frame") {
    const m = s.x >= p.minX - a && s.x <= p.maxX + a && s.y >= p.minY - a && s.y <= p.maxY + a && (s.x <= p.minX + a || s.x >= p.maxX - a || s.y <= p.minY + a || s.y >= p.maxY - a), u = s.x >= p.minX - a && s.x <= p.maxX + a && s.y >= p.minY - 28 / r && s.y <= p.minY;
    return m || u;
  }
  return s.x >= p.minX - a && s.x <= p.maxX + a && s.y >= p.minY - a && s.y <= p.maxY + a;
}
function rn(t, e, n) {
  const r = Qt(t), o = (r.minX + r.maxX) / 2, i = (r.minY + r.maxY) / 2, a = e - o, s = n - i;
  if (a === 0 && s === 0) return { x: o, y: i, side: "e" };
  const p = (r.maxX - r.minX) / 2, m = (r.maxY - r.minY) / 2, u = p === 0 ? 1 / 0 : Math.abs(p / a), y = m === 0 ? 1 / 0 : Math.abs(m / s);
  return u <= y ? { x: o + a * u, y: i + s * u, side: a >= 0 ? "e" : "w" } : { x: o + a * y, y: i + s * y, side: s >= 0 ? "s" : "n" };
}
function Jo(t, e) {
  const n = Qt(t), r = (n.minX + n.maxX) / 2, o = (n.minY + n.maxY) / 2;
  return e === "w" ? { x: n.minX, y: o, side: e } : e === "n" ? { x: r, y: n.minY, side: e } : e === "s" ? { x: r, y: n.maxY, side: e } : { x: n.maxX, y: o, side: "e" };
}
function la(t, e, n, r) {
  const o = /* @__PURE__ */ new Set([e.id, n, r]);
  return t.filter((i) => !o.has(i.id)).map((i) => {
    const a = Nt(i);
    return { minX: a.minX - Vn, minY: a.minY - Vn, maxX: a.maxX + Vn, maxY: a.maxY + Vn };
  }).filter((i) => i.maxX > i.minX && i.maxY > i.minY);
}
function xe(t, e, n = []) {
  const r = t.fromId ? e.get(t.fromId) : void 0, o = t.toId ? e.get(t.toId) : void 0;
  let i = { x: t.x, y: t.y }, a = { x: t.x + t.w, y: t.y + t.h };
  if (r && o) {
    const x = fe(r), b = fe(o);
    i = rn(r, b.x, b.y), a = rn(o, x.x, x.y);
  } else r ? i = rn(r, a.x, a.y) : o && (a = rn(o, i.x, i.y));
  const s = (i.x + a.x) / 2, p = (i.y + a.y) / 2, m = t.bend ?? 0;
  let u = { x: s, y: p };
  if (m !== 0) {
    const x = a.x - i.x, b = a.y - i.y, h = Math.hypot(x, b) || 1;
    u = { x: s + -b / h * m, y: p + x / h * m };
  }
  const y = !!(r || o), d = t.routing ?? (y ? "orthogonal" : m !== 0 ? "curved" : "straight");
  if (d !== "orthogonal") return { start: i, end: a, control: u, bend: m, routing: d };
  r && (i = Jo(r, i.side)), o && (a = Jo(o, a.side));
  const v = la(n, t, r == null ? void 0 : r.id, o == null ? void 0 : o.id);
  return {
    start: i,
    end: a,
    control: u,
    bend: m,
    routing: d,
    pathPoints: Ui(Vi(i, a, v, t.orthogonalVariant, t.orthogonalWaypoints))
  };
}
function kn(t, e, n, r) {
  const o = 1 - t;
  return { x: o * o * e.x + 2 * o * t * n.x + t * t * r.x, y: o * o * e.y + 2 * o * t * n.y + t * t * r.y };
}
function gr(t, e) {
  if (!t || !e) return null;
  const n = Math.max(t.start, e.start), r = Math.min(t.end, e.end);
  return n <= r ? { start: n, end: r } : null;
}
function cr(t, e, n, r) {
  if (Math.abs(e) < 1e-12) return t >= n && t <= r ? { start: 0, end: 1 } : null;
  const o = (n - t) / e, i = (r - t) / e;
  return gr(
    { start: Math.min(o, i), end: Math.max(o, i) },
    { start: 0, end: 1 }
  );
}
function Dr(t, e, n, r) {
  const o = e[0] - t[0], i = e[1] - t[1], a = t[0] - n.x, s = t[1] - n.y, p = o * o + i * i;
  if (p < 1e-12)
    return a * a + s * s <= r * r ? { start: 0, end: 1 } : null;
  const m = 2 * (a * o + s * i), u = a * a + s * s - r * r, y = m * m - 4 * p * u;
  if (y < 0) return null;
  const d = Math.sqrt(y);
  return gr(
    { start: (-m - d) / (2 * p), end: (-m + d) / (2 * p) },
    { start: 0, end: 1 }
  );
}
function Bc(t, e, n, r, o) {
  const i = r.x - n.x, a = r.y - n.y, s = Math.hypot(i, a);
  if (s < 1e-12) return Dr(t, e, n, o);
  const p = i / s, m = a / s, u = e[0] - t[0], y = e[1] - t[1], d = t[0] - n.x, v = t[1] - n.y, x = d * p + v * m, b = u * p + y * m, h = d * -m + v * p, c = u * -m + y * p, g = [
    gr(
      cr(x, b, 0, s),
      cr(h, c, -o, o)
    ),
    Dr(t, e, n, o),
    Dr(t, e, r, o)
  ].filter((f) => f !== null);
  return g.length === 0 ? null : {
    start: Math.min(...g.map((f) => f.start)),
    end: Math.max(...g.map((f) => f.end))
  };
}
function Qo(t, e, n) {
  return [t[0] + (e[0] - t[0]) * n, t[1] + (e[1] - t[1]) * n];
}
function jc(t, e) {
  const n = t[t.length - 1];
  (!n || Math.hypot(e[0] - n[0], e[1] - n[1]) > 1e-9) && t.push([e[0], e[1]]);
}
function Rc(t, e, n, r) {
  let o = n[0][0], i = n[0][1], a = o, s = i;
  for (const [m, u] of n)
    o = Math.min(o, m), i = Math.min(i, u), a = Math.max(a, m), s = Math.max(s, u);
  const p = { ...t, id: e, points: n, x: o, y: i, w: a - o, h: s - i };
  return r && r.length === n.length ? p.pressures = r : delete p.pressures, p;
}
function Uc(t, e) {
  const n = t.slice(0, 480);
  let r = 1, o = `${n}-e${r}`;
  for (; e.has(o); ) o = `${n}-e${++r}`;
  return e.add(o), o;
}
function Pn(t, e, n) {
  return (e.x - t.x) * (n.y - t.y) - (e.y - t.y) * (n.x - t.x);
}
function qn(t, e, n) {
  return Math.abs(Pn(e, n, t)) <= 1e-9 && t.x >= Math.min(e.x, n.x) - 1e-9 && t.x <= Math.max(e.x, n.x) + 1e-9 && t.y >= Math.min(e.y, n.y) - 1e-9 && t.y <= Math.max(e.y, n.y) + 1e-9;
}
function Gc(t, e, n, r) {
  const o = Pn(t, e, n), i = Pn(t, e, r), a = Pn(n, r, t), s = Pn(n, r, e);
  return (o > 0 && i < 0 || o < 0 && i > 0) && (a > 0 && s < 0 || a < 0 && s > 0) ? !0 : Math.abs(o) <= 1e-9 && qn(n, t, e) || Math.abs(i) <= 1e-9 && qn(r, t, e) || Math.abs(a) <= 1e-9 && qn(t, n, r) || Math.abs(s) <= 1e-9 && qn(e, n, r);
}
function ti(t, e, n, r) {
  return Gc(t, e, n, r) ? 0 : Math.min(
    $e(t.x, t.y, n.x, n.y, r.x, r.y),
    $e(e.x, e.y, n.x, n.y, r.x, r.y),
    $e(n.x, n.y, t.x, t.y, e.x, e.y),
    $e(r.x, r.y, t.x, t.y, e.x, e.y)
  );
}
function Zr(t, e, n, r) {
  const o = cr(t.x, e.x - t.x, n.minX - r, n.maxX + r), i = cr(t.y, e.y - t.y, n.minY - r, n.maxY + r);
  return gr(o, i) !== null;
}
function Vc(t, e, n, r, o, i, a) {
  const s = 8 / o;
  if (t.type === "arrow") {
    const x = r + (t.strokeWidth ?? 2.5) / o / 2 + s, b = xe(t, i, a), h = [];
    if (b.routing === "orthogonal" && b.pathPoints && b.pathPoints.length > 1)
      for (let c = 1; c < b.pathPoints.length; c++)
        h.push([b.pathPoints[c - 1], b.pathPoints[c]]);
    else if (b.bend === 0)
      h.push([b.start, b.end]);
    else {
      let c = b.start;
      for (let l = 1; l <= 16; l++) {
        const g = kn(l / 16, b.start, b.control, b.end);
        h.push([c, g]), c = g;
      }
    }
    return h.some(([c, l]) => ti(e, n, c, l) <= x);
  }
  const p = sr(t, e.x, e.y), m = sr(t, n.x, n.y), u = Qt(t);
  if (t.type !== "frame") return Zr(p, m, u, r + s);
  const y = r + s, d = [
    { x: u.minX, y: u.minY },
    { x: u.maxX, y: u.minY },
    { x: u.maxX, y: u.maxY },
    { x: u.minX, y: u.maxY }
  ];
  for (let x = 0; x < d.length; x++)
    if (ti(p, m, d[x], d[(x + 1) % d.length]) <= y) return !0;
  const v = { minX: u.minX, minY: u.minY - 28 / o, maxX: u.maxX, maxY: u.minY };
  return Zr(p, m, v, r);
}
function so(t, e, n, r, o, i = {}) {
  const a = [], s = Math.max(o, 0.1), p = r / s, m = new Set(t.map((y) => y.id)), u = new Map(t.map((y) => [y.id, y]));
  for (const y of t) {
    if (y.locked) {
      a.push(y);
      continue;
    }
    if (y.type !== "draw" || !y.points) {
      if (!i.inkOnly && Vc(y, e, n, p, s, u, t)) continue;
      a.push(y);
      continue;
    }
    const v = (y.drawMode ?? "pen") === "highlighter" ? (y.strokeWidth ?? 3) * 2.5 : y.strokeWidth ?? 3, x = p + v / 2, b = Qt(y);
    if (!Zr(e, n, b, x)) {
      a.push(y);
      continue;
    }
    if (y.points.length === 0) {
      a.push(y);
      continue;
    }
    if (y.points.length === 1) {
      const [C, S] = y.points[0];
      $e(C, S, e.x, e.y, n.x, n.y) > x && a.push(y);
      continue;
    }
    const h = y.pressures && y.pressures.length === y.points.length ? y.pressures : null, c = [];
    let l = { points: [], pressures: [] }, g = !1;
    const f = (C, S) => {
      const M = l.points.length;
      jc(l.points, C), l.points.length > M && l.pressures.push(S);
    }, w = (C, S) => h ? h[C - 1] + (h[C] - h[C - 1]) * S : 0, k = () => {
      l.points.length > 1 && c.push(l), l = { points: [], pressures: [] };
    };
    for (let C = 1; C < y.points.length; C++) {
      const S = y.points[C - 1], M = y.points[C], X = Bc(S, M, e, n, x);
      if (!X) {
        l.points.length === 0 && f(S, w(C, 0)), f(M, w(C, 1));
        continue;
      }
      if (g = !0, i.wholeStroke) break;
      X.start > 1e-9 && (l.points.length === 0 && f(S, w(C, 0)), f(Qo(S, M, X.start), w(C, X.start))), k(), X.end < 1 - 1e-9 && (f(Qo(S, M, X.end), w(C, X.end)), f(M, w(C, 1)));
    }
    if (!g) {
      a.push(y);
      continue;
    }
    i.wholeStroke || (k(), c.forEach((C, S) => {
      const M = S === 0 ? y.id : Uc(y.id, m);
      a.push(Rc(y, M, C.points, h ? C.pressures : void 0));
    }));
  }
  return a;
}
function qc(t, e, n, r, o, i = {}) {
  return so(t, { x: e, y: n }, { x: e, y: n }, r, o, i);
}
function Zc(t, e, n) {
  const r = 6 / n;
  let o = null, i = null;
  const a = [], s = [t.minX, (t.minX + t.maxX) / 2, t.maxX], p = [t.minY, (t.minY + t.maxY) / 2, t.maxY];
  for (const m of e) {
    const u = Nt(m), y = [u.minX, (u.minX + u.maxX) / 2, u.maxX], d = [u.minY, (u.minY + u.maxY) / 2, u.maxY];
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
const Jc = 14, Qc = (t) => t.type === "draw" || t.type === "arrow";
function tl(t) {
  const e = [];
  let n = null;
  return t.forEach((r, o) => {
    if (!Qc(r)) {
      n = null;
      return;
    }
    n || (n = { zIndex: o + 1, shapes: [] }, e.push(n)), n.shapes.push(r);
  }), e;
}
function el({
  visiblePaintOrder: t,
  selected: e,
  shapeById: n,
  allShapes: r,
  camera: o,
  interaction: i,
  eraserPos: a,
  eraserRadius: s = Jc,
  guides: p,
  marquee: m,
  lasso: u,
  strokeColorOf: y
}) {
  const d = `scale(${o.z}) translate(${-o.x}, ${-o.y})`, v = (x) => {
    if (x.type === "draw" && x.points) {
      const O = x.drawMode ?? "pen", A = x.strokeWidth ?? 3, K = y(x), z = sa(x, o.z), tt = e.has(x.id) && /* @__PURE__ */ $(
        "path",
        {
          "data-canvas-selection-halo": x.id,
          d: z.d,
          fill: "none",
          stroke: st.blue,
          strokeOpacity: 0.35,
          strokeWidth: (z.filled ? 0 : z.width) + 6 / o.z,
          strokeLinecap: "round",
          strokeLinejoin: "round"
        },
        `${x.id}-halo`
      );
      return /* @__PURE__ */ H(J.Fragment, { children: [
        tt,
        /* @__PURE__ */ $(
          "path",
          {
            "data-canvas-vector-shape-id": x.id,
            "data-canvas-vector-shape-type": "draw",
            "data-canvas-draw-mode": O,
            "data-canvas-stroke-width": A,
            "data-canvas-ink-style": x.inkStyle ?? "smoothed",
            d: z.d,
            fill: z.filled ? K : "none",
            stroke: z.filled ? "none" : K,
            strokeWidth: z.width,
            strokeOpacity: O === "highlighter" ? 0.35 : void 0,
            fillOpacity: O === "highlighter" ? 0.35 : void 0,
            strokeLinecap: "round",
            strokeLinejoin: "round"
          }
        )
      ] }, x.id);
    }
    if (x.type !== "arrow") return null;
    const b = e.has(x.id) ? st.blue : y(x), h = xe(x, n, r), c = x.strokeWidth ?? 2.5, l = c / o.z, g = Math.max(10, 8 + c * 2), f = Math.max(4, 2 + c), w = g / o.z, k = f / o.z, C = h.routing === "orthogonal" && h.pathPoints ? h.pathPoints : null, S = C && C.length > 1;
    let M, X;
    if (S)
      M = Rr(C), X = qi(C);
    else if (h.routing === "curved") {
      M = `M ${h.start.x} ${h.start.y} Q ${h.control.x} ${h.control.y} ${h.end.x} ${h.end.y}`;
      const O = kn(0.94, h.start, h.control, h.end);
      X = Math.atan2(h.end.y - O.y, h.end.x - O.x);
    } else
      M = `M ${h.start.x} ${h.start.y} L ${h.end.x} ${h.end.y}`, X = Math.atan2(h.end.y - h.start.y, h.end.x - h.start.x);
    const N = S && C.length >= 2 ? Dn(C[0], C[1]) : h.routing === "orthogonal" && h.start.side ? h.start.side === "e" ? 0 : h.start.side === "w" ? Math.PI : h.start.side === "s" ? Math.PI / 2 : -Math.PI / 2 : Dn(h.start, h.end), I = x.strokeStyle === "dashed" ? `${8 / o.z} ${5 / o.z}` : x.strokeStyle === "dotted" ? `${1.5 / o.z} ${4 / o.z}` : void 0, F = (O, A, K, z) => O === "dot" ? /* @__PURE__ */ $("circle", { "data-canvas-arrow-dot-radius": f, cx: A, cy: K, r: k, fill: b }) : O === "none" ? null : /* @__PURE__ */ $(
      "polygon",
      {
        "data-canvas-arrowhead-size": g,
        points: `${A},${K} ${A - w * Math.cos(z - 0.4)},${K - w * Math.sin(z - 0.4)} ${A - w * Math.cos(z + 0.4)},${K - w * Math.sin(z + 0.4)}`,
        fill: b
      }
    );
    return /* @__PURE__ */ H("g", { "data-canvas-vector-shape-id": x.id, "data-canvas-vector-shape-type": "arrow", "data-canvas-routing": h.routing, "data-canvas-stroke-width": c, children: [
      /* @__PURE__ */ $("path", { d: M, fill: "none", stroke: b, strokeWidth: l, strokeLinecap: "round", strokeLinejoin: "round", strokeDasharray: I }),
      F(x.arrowEnd ?? "arrow", h.end.x, h.end.y, X),
      F(x.arrowStart ?? "none", h.start.x, h.start.y, N + Math.PI)
    ] }, x.id);
  };
  return /* @__PURE__ */ H(Bt, { children: [
    tl(t).map((x) => /* @__PURE__ */ $("svg", { "data-canvas-vector-run": "true", className: "absolute inset-0 w-full h-full pointer-events-none overflow-visible", style: { zIndex: x.zIndex }, children: /* @__PURE__ */ $("g", { transform: d, children: x.shapes.map(v) }) }, `run-${x.shapes[0].id}`)),
    /* @__PURE__ */ $("svg", { "data-canvas-vector-overlay": "true", className: "absolute inset-0 w-full h-full pointer-events-none overflow-visible", style: { zIndex: t.length + 2 }, children: /* @__PURE__ */ H("g", { transform: d, children: [
      i.kind === "connect" && i.fromId !== void 0 && i.toX !== void 0 && i.toY !== void 0 && (() => {
        const x = n.get(i.fromId);
        if (!x) return null;
        const b = rn(x, i.toX, i.toY), h = i.hoverId ? n.get(i.hoverId) : null, c = h ? rn(h, b.x, b.y) : { x: i.toX, y: i.toY }, l = h ? Vi(b, c, la(r, { id: "__preview" }, x.id, h.id)) : [b, c];
        return /* @__PURE__ */ H("g", { children: [
          /* @__PURE__ */ $("path", { d: Rr(l), stroke: st.blue, strokeWidth: 2 / o.z, strokeDasharray: `${5 / o.z} ${4 / o.z}` }),
          h ? /* @__PURE__ */ $("rect", { x: Nt(h).minX - 3 / o.z, y: Nt(h).minY - 3 / o.z, width: Nt(h).maxX - Nt(h).minX + 6 / o.z, height: Nt(h).maxY - Nt(h).minY + 6 / o.z, fill: "none", stroke: st.blue, strokeWidth: 2 / o.z, rx: 6 / o.z }) : /* @__PURE__ */ $("circle", { cx: c.x, cy: c.y, r: 5 / o.z, fill: st.blue })
        ] });
      })(),
      a && /* @__PURE__ */ $("circle", { cx: a.x, cy: a.y, r: s / o.z, fill: st.roseSoft, stroke: st.rose, strokeWidth: 1 / o.z }),
      p.map((x, b) => /* @__PURE__ */ $("line", { x1: x.x1, y1: x.y1, x2: x.x2, y2: x.y2, stroke: st.pink, strokeWidth: 1 / o.z, strokeDasharray: `${4 / o.z} ${4 / o.z}` }, `guide-${b}`)),
      m && /* @__PURE__ */ $("rect", { x: Math.min(m.startX, m.curX), y: Math.min(m.startY, m.curY), width: Math.abs(m.curX - m.startX), height: Math.abs(m.curY - m.startY), fill: st.marqueeFill, stroke: st.blue, strokeWidth: 1 / o.z }),
      u && u.points.length > 1 && /* @__PURE__ */ $(
        "polygon",
        {
          "data-canvas-lasso": "true",
          points: u.points.map((x) => `${x.x},${x.y}`).join(" "),
          fill: st.marqueeFill,
          stroke: st.blue,
          strokeWidth: 1.5 / o.z,
          strokeDasharray: `${5 / o.z} ${4 / o.z}`,
          strokeLinejoin: "round"
        }
      )
    ] }) })
  ] });
}
const nl = 0.1, rl = 4, ua = 14, co = { small: 7, medium: ua, large: 28 }, xn = { size: "medium", inkOnly: !0, wholeStroke: !1 }, ol = 4, lr = ["note", "card", "rect", "ellipse", "text", "image", "triangle", "diamond", "hexagon", "star", "frame"], il = ["sans", "serif", "mono", "gothic", "korean", "chosunmyjo", "hdhyundai", "custom"], al = /* @__PURE__ */ new Set([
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
]), sl = [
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
function vr(t) {
  return t.replace(/[\u0000-\u001f\u007f]/g, "").replace(/[{}\\]/g, "").trim().slice(0, 120);
}
function da(t) {
  return al.has(t.trim().toLowerCase());
}
function ha(t) {
  const e = vr(t);
  return e ? da(e) ? e : `"${e.replace(/"/g, '\\"')}"` : "";
}
function cl(t) {
  return vr(t).split(",").map((e) => e.trim()).filter(Boolean).map(ha).filter(Boolean).join(", ");
}
function fa(t) {
  return vr(t).split(",").map((e) => e.trim().replace(/^["']|["']$/g, "")).filter(Boolean).join(", ").slice(0, 120);
}
function Nn(t) {
  return t.split(",").map((e) => vr(e).replace(/^["']|["']$/g, "")).filter(Boolean).filter((e) => !da(e));
}
const rr = Array.from(/* @__PURE__ */ new Set([
  ...sl,
  ...Nn(Se.sans.stack),
  ...Nn(Se.serif.stack),
  ...Nn(Se.mono.stack),
  ...Nn(Se.gothic.stack),
  ...Nn(Se.korean.stack)
]));
function ll() {
  if (typeof document > "u" || !("fonts" in document) || typeof document.fonts.check != "function")
    return rr;
  const t = rr.filter((e) => {
    const n = ha(e);
    return n ? document.fonts.check(`12px ${n}`) : !1;
  });
  return t.length > 0 ? t : rr;
}
const ul = {
  note: 14,
  card: 16,
  text: 20,
  rect: 14,
  ellipse: 14,
  frame: 13,
  arrow: 12
}, dl = 24, hl = 28, ma = 720;
function ce(t) {
  return t.fontSize ?? ul[t.type] ?? 14;
}
function Zt(t) {
  var e;
  if (!t.fontFamily) return Se.sans.stack;
  if (t.fontFamily === "custom") {
    let n = "";
    try {
      n = fa(sc(t.customFontFamily ?? ""));
    } catch {
    }
    return cl(n) || Se.sans.stack;
  }
  return ((e = Se[t.fontFamily]) == null ? void 0 : e.stack) ?? Se.sans.stack;
}
function se(t) {
  return t.textAlign ? t.textAlign : ["note", "rect", "ellipse", "triangle", "diamond", "hexagon", "star"].includes(t.type) ? "center" : "left";
}
function fl(t) {
  return t === "serif" || t === "mono" || t === "sans" || t === "custom" || t === "gothic" || t === "korean" || t === "chosunmyjo" || t === "hdhyundai" ? t : "sans";
}
function ml(t) {
  var e, n, r;
  if ((e = t.html) != null && e.includes('<ul data-list-style="dash">')) return "dash";
  if ((n = t.html) != null && n.includes("<ul>")) return "bullet";
  if ((r = t.html) != null && r.includes("<ol>")) return "number";
}
function pl(t, e) {
  return {
    w: Math.min(ma, Math.max(dl, Math.ceil(t))),
    h: Math.max(hl, Math.ceil(e))
  };
}
function xl(t, e) {
  const n = t.cloneNode(!0);
  n.removeAttribute("id"), n.removeAttribute("role"), n.removeAttribute("aria-label"), n.removeAttribute("aria-multiline"), n.removeAttribute("contenteditable"), n.removeAttribute("data-seeded"), n.innerHTML = mr(t.innerHTML), (n.textContent || "").length === 0 && (n.innerHTML = "&nbsp;"), Object.assign(n.style, {
    position: "absolute",
    left: "-10000px",
    top: "-10000px",
    width: "max-content",
    minWidth: "0",
    maxWidth: `${ma}px`,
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
    fontSize: `${ce(e)}px`,
    fontFamily: Zt(e)
  }), document.body.appendChild(n);
  const r = n.getBoundingClientRect();
  return n.remove(), pl(r.width, r.height);
}
const pa = 11;
function gl(t, e, n, r, o) {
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
const vl = 200, Zn = /* @__PURE__ */ new Map();
function yl(t, e, n, r) {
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
    o.innerHTML = t ? mr(t) : "&nbsp;";
  } catch {
    o.innerHTML = "&nbsp;";
  }
  document.body.appendChild(o);
  const i = o.getBoundingClientRect();
  return o.remove(), { width: i.width, height: i.height };
}
function xa(t) {
  const e = ce(t);
  if (t.type !== "note") return e;
  const n = Math.max(0, t.w - 24), r = Math.max(0, t.h - 24), o = `${t.fontFamily ?? "sans"}|${t.customFontFamily ?? ""}|${t.textAlign ?? ""}|${t.html ?? ""}|${t.text ?? ""}|${t.w}x${t.h}|${e}`, i = Zn.get(o);
  if (i !== void 0) return i;
  const a = Zt(t), s = t.html ? t.html : Me(t.text ?? "").replace(/\n/g, "<br>"), p = gl(
    s,
    { width: n, height: r },
    e,
    pa,
    (m, u, y) => yl(m, a, u, y)
  );
  return Zn.size >= vl && Zn.clear(), Zn.set(o, p), p;
}
const bl = /* @__PURE__ */ new Set(["note", "card", "text", "rect", "ellipse", "triangle", "diamond", "hexagon", "star", "frame", "arrow"]);
function wl(t) {
  var e, n;
  return t.type === "draw" || t.type === "arrow" ? !1 : !!t.link || (t.votes ?? 0) > 0 || (((e = t.comments) == null ? void 0 : e.length) ?? 0) > 0 || (((n = t.tags) == null ? void 0 : n.length) ?? 0) > 0;
}
function kl({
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
  return /* @__PURE__ */ H(Bt, { children: [
    t.map((f, w) => {
      const k = { zIndex: w + 1, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` };
      if (f.type === "draw") return null;
      if (f.type === "arrow") {
        const M = xe(f, o, i), X = M.routing === "orthogonal" && M.pathPoints ? io(M.pathPoints) : M.routing === "curved" ? kn(0.5, M.start, M.control, M.end) : { x: (M.start.x + M.end.x) / 2, y: (M.start.y + M.end.y) / 2 }, N = n === f.id, I = xr(f), F = e.has(f.id), O = Mn(f).trim(), A = I || (F ? "관계 입력" : "");
        return !A && !N ? null : /* @__PURE__ */ $("div", { "data-canvas-paint-id": f.id, className: "absolute top-0 left-0 origin-top-left", style: k, children: /* @__PURE__ */ $("div", { "data-canvas-arrow-label-hit-area": !0, className: "absolute flex items-center justify-center", style: { left: X.x - 90, top: X.y - 18, width: 180, height: 36 }, onDoubleClick: (K) => {
          K.stopPropagation(), d(f.id);
        }, children: (A || N) && /* @__PURE__ */ $(
          "div",
          {
            "data-canvas-arrow-label": "true",
            "aria-label": O ? `관계 설명: ${O}` : "관계 설명 입력",
            title: N ? void 0 : O ? "더블클릭하여 관계 설명 편집" : "더블클릭하여 관계 입력",
            className: `px-3 py-1 rounded-full border-2 shadow-sm ${m ? "bg-slate-900 border-slate-600 text-slate-100" : "bg-white border-slate-300 text-slate-800"}`,
            style: {
              fontSize: ce(f),
              fontFamily: Zt(f),
              maxWidth: "100%",
              minWidth: N ? 120 / r.z : void 0,
              minHeight: N ? 28 / r.z : void 0,
              color: f.textColor
            },
            children: N ? u("text-center whitespace-nowrap") : /* @__PURE__ */ $("span", { dangerouslySetInnerHTML: { __html: A } }, "canvas-view")
          }
        ) }) }, f.id);
      }
      const C = e.has(f.id), S = Qt(f);
      return /* @__PURE__ */ $("div", { "data-canvas-paint-id": f.id, className: "absolute top-0 left-0 origin-top-left", style: k, children: /* @__PURE__ */ $(
        "div",
        {
          "data-canvas-locked": f.locked ? "true" : void 0,
          "data-canvas-shape-id": f.id,
          "data-canvas-shape-type": f.type,
          "data-canvas-selected": C ? "true" : void 0,
          "data-canvas-text-align": se(f),
          "data-canvas-text-color": f.textColor,
          "data-canvas-font-size": ce(f),
          "data-canvas-font-family": f.fontFamily === "custom" ? f.customFontFamily ?? "custom" : f.fontFamily ?? "sans",
          "data-canvas-manual-size": f.manualSize ? "true" : void 0,
          "data-canvas-group-id": f.groupId,
          "data-canvas-list-kind": ml(f),
          onDoubleClick: (M) => {
            M.stopPropagation(), !f.locked && bl.has(f.type) && d(f.id);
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
      const w = Qt(f);
      return /* @__PURE__ */ $("div", { "data-canvas-selection-id": f.id, className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ H("div", { className: "absolute", style: { left: w.minX, top: w.minY, width: w.maxX - w.minX, height: w.maxY - w.minY, transform: f.rotation ? `rotate(${f.rotation}rad)` : void 0, transformOrigin: "center" }, children: [
        /* @__PURE__ */ $("div", { "data-canvas-selection-box": "true", className: "absolute -inset-0.5 pointer-events-none", style: { outline: `${2 / r.z}px solid ${st.blue}` } }),
        /* @__PURE__ */ H(Bt, { children: [
          ["nw", "ne", "sw", "se"].map((k) => /* @__PURE__ */ $("div", { "data-canvas-resize-handle": k, onPointerDown: (C) => b(C, f, k), className: "absolute pointer-events-auto z-20 bg-white border-2 border-blue-600 rounded-sm", style: { width: 10 / r.z, height: 10 / r.z, cursor: `${k}-resize`, left: k.includes("w") ? -5 / r.z : void 0, right: k.includes("e") ? -5 / r.z : void 0, top: k.includes("n") ? -5 / r.z : void 0, bottom: k.includes("s") ? -5 / r.z : void 0 } }, k)),
          /* @__PURE__ */ $("div", { onPointerDown: (k) => h(k, f), "data-canvas-rotate-handle": "shape", title: "드래그해서 회전 (Shift로 15도 단위)", className: "absolute pointer-events-auto z-20 bg-blue-600 rounded-full", style: { width: 16 / r.z, height: 16 / r.z, left: "50%", marginLeft: -8 / r.z, top: -32 / r.z, cursor: "grab", touchAction: "none" } })
        ] })
      ] }) }, `selection-${f.id}`);
    }),
    (e.size > 1 || i.some((f) => f.type === "draw" && e.has(f.id))) && (() => {
      const f = i.filter((C) => e.has(C.id));
      if (f.length === 0) return null;
      const w = f.some((C) => !C.locked), k = f.reduce((C, S) => {
        const M = Nt(S);
        return {
          minX: Math.min(C.minX, M.minX),
          minY: Math.min(C.minY, M.minY),
          maxX: Math.max(C.maxX, M.maxX),
          maxY: Math.max(C.maxY, M.maxY)
        };
      }, Nt(f[0]));
      return /* @__PURE__ */ $("div", { "data-canvas-selection-group": "true", className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ $("div", { className: "absolute", style: { left: k.minX, top: k.minY, width: k.maxX - k.minX, height: k.maxY - k.minY, outline: `${2 / r.z}px solid ${st.blue}` }, children: w && /* @__PURE__ */ $("div", { "data-canvas-rotate-handle": "selection", onPointerDown: c, title: "드래그해서 회전 (Shift로 15도 단위)", className: "absolute pointer-events-auto bg-blue-600 rounded-full", style: { width: 16 / r.z, height: 16 / r.z, left: "50%", marginLeft: -8 / r.z, top: -32 / r.z, cursor: "grab", touchAction: "none" } }) }) });
    })(),
    p !== !1 && t.filter((f) => lr.includes(f.type) && (e.has(f.id) || f.id === s || f.locked)).map((f) => {
      const w = Qt(f), k = w.maxX - w.minX, C = w.maxY - w.minY, S = Math.min(40 / r.z, Math.max(16 / r.z, Math.min(k, C) * 0.6)), M = 10 / r.z;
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
      const w = xe(f, o, i), k = (C, S) => ({
        left: (C.x - r.x) * r.z - S / 2,
        top: (C.y - r.y) * r.z - S / 2
      });
      return /* @__PURE__ */ H(J.Fragment, { children: [
        w.routing === "orthogonal" && w.pathPoints && w.pathPoints.length > 2 ? w.pathPoints.slice(0, -1).map((C, S) => {
          var N;
          const M = (N = w.pathPoints) == null ? void 0 : N[S + 1];
          if (!M) return null;
          const X = { x: (C.x + M.x) / 2, y: (C.y + M.y) / 2 };
          return /* @__PURE__ */ $("div", { "data-canvas-arrow-segment-handle": S, onPointerDown: (I) => x(I, f, S), title: "드래그해서 직각선 구간 이동", className: "absolute z-50 pointer-events-auto rounded-sm bg-white border-2 border-blue-600", style: { zIndex: t.length + 3, width: 12, height: 12, ...k(X, 12), cursor: C.x === M.x ? "ew-resize" : "ns-resize" } }, `segment-${S}`);
        }) : w.routing === "curved" && /* @__PURE__ */ $("div", { "data-canvas-arrow-bend-handle": !0, onPointerDown: (C) => v(C, f), title: "드래그해서 곡선 휘기", className: "absolute z-50 pointer-events-auto rounded-full bg-white border-2 border-blue-600", style: { zIndex: t.length + 3, width: 10, height: 10, left: (w.start.x + w.end.x) / 2 * r.z - r.x * r.z - 5, top: (w.start.y + w.end.y) / 2 * r.z - r.y * r.z - 10, cursor: "grab" } }),
        ["start", "end"].map((C) => {
          const S = C === "start" ? w.start : w.end;
          return /* @__PURE__ */ $("div", { "data-canvas-arrow-endpoint": C, onPointerDown: (M) => g(M, f, C), title: "드래그해서 끝점 이동 (노드 위에 놓으면 연결)", className: "absolute z-50 pointer-events-auto bg-white border-2 border-blue-600 rounded-full", style: { zIndex: t.length + 3, width: 12, height: 12, ...k(S, 12), cursor: "grab" } }, C);
        })
      ] }, `arrow-handles-${f.id}`);
    }),
    i.filter((f) => f.locked).map((f) => {
      const w = Qt(f);
      return /* @__PURE__ */ $("div", { "data-canvas-lock-badge": f.id, title: "잠김", "aria-label": "잠긴 개체", className: "absolute pointer-events-none z-40", style: { zIndex: t.length + 4, left: (w.maxX - r.x) * r.z - 18, top: (w.minY - r.y) * r.z + 2 }, children: /* @__PURE__ */ H("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: m ? "#cbd5e1" : "#475569", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
        /* @__PURE__ */ $("rect", { x: "5", y: "11", width: "14", height: "9", rx: "2", fill: m ? "#1e293b" : "#fff" }),
        /* @__PURE__ */ $("path", { d: "M8 11V7a4 4 0 0 1 8 0v4" })
      ] }) }, `lock-badge-${f.id}`);
    }),
    t.filter(wl).map((f) => {
      var O;
      const w = Qt(f), k = f.votes ?? 0, C = ((O = f.comments) == null ? void 0 : O.length) ?? 0, S = f.tags ?? [], M = S.slice(0, 3), X = S.length - M.length, N = m ? st.slate600 : st.white, I = m ? st.white : st.slate600, F = {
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
      return /* @__PURE__ */ H(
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
                onPointerDown: (A) => A.stopPropagation(),
                onClick: (A) => A.stopPropagation(),
                className: "pointer-events-auto flex items-center justify-center rounded-full shrink-0",
                style: { ...F, width: 22, justifyContent: "center", borderRadius: 999 },
                children: /* @__PURE__ */ H("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                  /* @__PURE__ */ $("path", { d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" }),
                  /* @__PURE__ */ $("path", { d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" })
                ] })
              }
            ),
            k > 0 && /* @__PURE__ */ H("span", { "data-canvas-votes-badge": "true", className: "flex items-center gap-0.5 rounded-full shrink-0", style: { ...F, padding: "0 7px" }, children: [
              /* @__PURE__ */ H("svg", { width: "11", height: "11", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: [
                /* @__PURE__ */ $("path", { d: "M7 10v12" }),
                /* @__PURE__ */ $("path", { d: "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" })
              ] }),
              k
            ] }),
            C > 0 && /* @__PURE__ */ H("span", { "data-canvas-comments-badge": "true", className: "flex items-center gap-0.5 rounded-full shrink-0", style: { ...F, padding: "0 7px" }, children: [
              /* @__PURE__ */ $("svg", { width: "11", height: "11", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ $("path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z" }) }),
              C
            ] }),
            M.map((A) => /* @__PURE__ */ $("span", { "data-canvas-tag-chip": "true", className: "rounded-full px-1.5 shrink-0", style: F, children: A }, A)),
            X > 0 && /* @__PURE__ */ H("span", { "data-canvas-tag-more": "true", className: "rounded-full px-1.5 shrink-0", style: F, children: [
              "+",
              X
            ] })
          ]
        },
        `meta-${f.id}`
      );
    }),
    a == null ? void 0 : a.map((f) => /* @__PURE__ */ H("div", { className: "absolute pointer-events-none z-40", style: { zIndex: t.length + 4, left: (f.x - r.x) * r.z, top: (f.y - r.y) * r.z, transform: "translate(-2px, -2px)" }, children: [
      /* @__PURE__ */ $("svg", { width: "20", height: "24", viewBox: "0 0 20 24", children: /* @__PURE__ */ $("path", { d: "M 1 1 L 1 18 L 6 13 L 9 20 L 12 19 L 9 12 L 15 12 Z", fill: f.color, stroke: st.white, strokeWidth: "1.5", strokeLinejoin: "round" }) }),
      /* @__PURE__ */ $("div", { className: "mt-1 px-1.5 py-0.5 rounded text-[11px] font-medium text-white whitespace-nowrap", style: { background: f.color }, children: f.name })
    ] }, f.id))
  ] });
}
function Ml(t, e, n, r, o) {
  var C;
  const i = pt(null), [a, s] = ht({ width: 380, height: 260 });
  Ce(() => {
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
  const p = a.width, m = a.height, u = e.reduce((S, M) => {
    const X = Nt(M);
    return {
      minX: Math.min(S.minX, X.minX),
      minY: Math.min(S.minY, X.minY),
      maxX: Math.max(S.maxX, X.maxX),
      maxY: Math.max(S.maxY, X.maxY)
    };
  }, Nt(t)), y = (u.minX - r.x) * r.z, d = (u.minY - r.y) * r.z, v = (u.maxX - r.x) * r.z, x = (u.maxY - r.y) * r.z, b = Math.max(8, o.width - p - 8), h = Math.max(8, o.height - m - 8), c = (S, M) => ({ left: Math.min(Math.max(8, S), b), top: Math.min(Math.max(8, M), h) }), l = [
    c((y + v) / 2 - p / 2, d - m - 12),
    c((y + v) / 2 - p / 2, x + 12),
    c((o.width - p) / 2, 12),
    c(y - p - 12, d + (x - d - m) / 2),
    c(v + 12, d + (x - d - m) / 2)
  ], g = n.map((S) => {
    const M = Nt(S);
    return { left: (M.minX - r.x) * r.z, top: (M.minY - r.y) * r.z, right: (M.maxX - r.x) * r.z, bottom: (M.maxY - r.y) * r.z };
  });
  if (t.type === "arrow") {
    const S = xe(t, new Map(n.map((I) => [I.id, I])), n), M = S.routing === "orthogonal" && S.pathPoints ? io(S.pathPoints) : { x: (S.start.x + S.end.x) / 2, y: (S.start.y + S.end.y) / 2 }, X = 180 * r.z, N = 36 * r.z;
    g.push({
      left: (M.x - r.x) * r.z - X / 2,
      top: (M.y - r.y) * r.z - N / 2,
      right: (M.x - r.x) * r.z + X / 2,
      bottom: (M.y - r.y) * r.z + N / 2
    });
  }
  const f = l[0], w = (S, M) => {
    const X = Math.max(0, Math.min(S.left + p, M.right) - Math.max(S.left, M.left)), N = Math.max(0, Math.min(S.top + m, M.bottom) - Math.max(S.top, M.top));
    return X * N;
  }, k = ((C = l.map((S) => ({
    candidate: S,
    overlap: g.reduce((M, X) => M + w(S, X), 0),
    distance: Math.hypot(S.left - f.left, S.top - f.top)
  })).sort((S, M) => S.overlap - M.overlap || S.distance - M.distance)[0]) == null ? void 0 : C.candidate) ?? f;
  return { inspectorRef: i, position: k };
}
function lo(t) {
  var e;
  return t.type === "card" && ((e = t.category) == null ? void 0 : e.toLowerCase()) === "diagram";
}
function Sl(t) {
  const e = t.type === "image" ? [] : ["color"];
  return t.type === "arrow" ? e.push("arrow") : t.type !== "image" && t.type !== "draw" && e.push("text"), e.push("arrange"), lo(t) && e.push("diagram"), e;
}
function $d(t) {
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
const $l = "#3b82f6";
function nn(t, e, n) {
  return Math.min(n, Math.max(e, t));
}
function or(t) {
  return Math.round(nn(t, 0, 255)).toString(16).padStart(2, "0");
}
function Cl(t) {
  const e = t.trim().endsWith("%"), n = Number.parseFloat(t);
  return Number.isFinite(n) ? e ? n * 2.55 : n : 0;
}
function Ln(t) {
  var i, a;
  const e = t.trim().toLowerCase(), n = (i = e.match(/^#([0-9a-f]{3,8})$/i)) == null ? void 0 : i[1];
  if (n)
    return n.length === 3 || n.length === 4 ? `#${n.slice(0, 3).split("").map((s) => `${s}${s}`).join("")}` : `#${n.slice(0, 6)}`;
  const r = (a = e.match(/^rgba?\(([^)]+)\)$/)) == null ? void 0 : a[1];
  if (r) {
    const s = r.split(/[,/\s]+/).filter(Boolean).slice(0, 3).map(Cl);
    if (s.length === 3) return `#${s.map(or).join("")}`;
  }
  return {
    black: "#000000",
    blue: "#0000ff",
    green: "#008000",
    red: "#ff0000",
    white: "#ffffff",
    yellow: "#ffff00"
  }[e] ?? $l;
}
function ei(t) {
  const e = Ln(t).slice(1), n = Number.parseInt(e.slice(0, 2), 16) / 255, r = Number.parseInt(e.slice(2, 4), 16) / 255, o = Number.parseInt(e.slice(4, 6), 16) / 255, i = Math.max(n, r, o), a = Math.min(n, r, o), s = i - a;
  let p = 0;
  return s !== 0 && (i === n ? p = 60 * ((r - o) / s % 6) : i === r ? p = 60 * ((o - n) / s + 2) : p = 60 * ((n - r) / s + 4)), p < 0 && (p += 360), { hue: p, saturation: i === 0 ? 0 : s / i, value: i };
}
function ni({ hue: t, saturation: e, value: n }) {
  const r = (t % 360 + 360) % 360, o = n * e, i = o * (1 - Math.abs(r / 60 % 2 - 1)), a = n - o;
  let s = 0, p = 0, m = 0;
  return r < 60 ? [s, p, m] = [o, i, 0] : r < 120 ? [s, p, m] = [i, o, 0] : r < 180 ? [s, p, m] = [0, o, i] : r < 240 ? [s, p, m] = [0, i, o] : r < 300 ? [s, p, m] = [i, 0, o] : [s, p, m] = [o, 0, i], `#${or((s + a) * 255)}${or((p + a) * 255)}${or((m + a) * 255)}`;
}
function Il(t, e) {
  return Math.abs(t.hue - e.hue) < 0.01 && Math.abs(t.saturation - e.saturation) < 1e-3 && Math.abs(t.value - e.value) < 1e-3;
}
function ga({ value: t, onChange: e }) {
  const [n, r] = ht(() => ei(t)), o = pt(null), i = pt(null), a = pt(null);
  Kt(() => {
    const l = ei(t);
    r((g) => Il(g, l) ? g : l);
  }, [t]);
  const s = (l) => {
    r(l), e(ni(l));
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
      saturation: nn((l.clientX - g.left) / g.width, 0, 1),
      value: nn(1 - (l.clientY - g.top) / g.height, 0, 1)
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
  }, h = ni({ hue: n.hue, saturation: 1, value: 1 }), c = (l) => s({ ...n, hue: (n.hue + l + 360) % 360 });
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
          l.key === "ArrowLeft" && (l.preventDefault(), s({ ...n, saturation: nn(n.saturation - g, 0, 1) })), l.key === "ArrowRight" && (l.preventDefault(), s({ ...n, saturation: nn(n.saturation + g, 0, 1) })), l.key === "ArrowDown" && (l.preventDefault(), s({ ...n, value: nn(n.value - g, 0, 1) })), l.key === "ArrowUp" && (l.preventDefault(), s({ ...n, value: nn(n.value + g, 0, 1) }));
        },
        children: /* @__PURE__ */ $("span", { className: "canvas-color-wheel-sv-marker", style: { left: `${n.saturation * 100}%`, top: `${(1 - n.value) * 100}%` } })
      }
    ),
    /* @__PURE__ */ H("div", { className: "canvas-color-wheel-value", "aria-live": "polite", children: [
      /* @__PURE__ */ $("span", { className: "canvas-color-wheel-preview", style: { background: t }, "aria-hidden": "true" }),
      /* @__PURE__ */ $("span", { children: Ln(t).toUpperCase() })
    ] })
  ] });
}
function zl({ s: t, isDarkMode: e, editing: n, installedFontFamilies: r, patchSelected: o, applyFormat: i, applyList: a, applyCustomFontFamily: s }) {
  const p = ce(t), m = e ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100";
  return /* @__PURE__ */ H(Bt, { children: [
    "      ",
    /* @__PURE__ */ H("div", { className: "flex flex-wrap items-center gap-2 pointer-events-none", children: [
      /* @__PURE__ */ $("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "텍스트" }),
      /* @__PURE__ */ H("label", { title: "글씨 색", className: "pointer-events-auto w-8 h-8 rounded-lg border relative overflow-hidden cursor-pointer flex items-center justify-center text-[11px] font-bold shadow-sm", style: { background: He(t), color: st.white, mixBlendMode: "normal" }, children: [
        /* @__PURE__ */ $("span", { "aria-hidden": "true", children: "A" }),
        /* @__PURE__ */ $("input", { "data-canvas-control": "text-color", type: "color", "aria-label": "글씨 색", value: t.textColor ?? He(t), onChange: (u) => o({ textColor: u.target.value }), className: "absolute inset-0 opacity-0 cursor-pointer" })
      ] }),
      /* @__PURE__ */ H("div", { className: `pointer-events-none flex items-center gap-0.5 px-1 rounded-lg border ${e ? "border-slate-700 bg-slate-950/60" : "border-slate-200 bg-slate-50"}`, children: [
        /* @__PURE__ */ $("span", { className: "px-1 text-[10px] font-medium opacity-60", children: "크기" }),
        /* @__PURE__ */ $("button", { type: "button", title: "글씨 작게", "aria-label": "글씨 작게", onClick: () => o({ fontSize: Math.max(8, p - 2) }), className: `pointer-events-auto w-7 h-7 rounded-md flex items-center justify-center ${m}`, children: /* @__PURE__ */ $(Pi, { className: "w-3.5 h-3.5" }) }),
        /* @__PURE__ */ $("span", { className: "pointer-events-none w-8 text-center text-xs font-semibold tabular-nums", children: p }),
        /* @__PURE__ */ $("button", { type: "button", title: "글씨 크게", "aria-label": "글씨 크게", onClick: () => o({ fontSize: Math.min(96, p + 2) }), className: `pointer-events-auto w-7 h-7 rounded-md flex items-center justify-center ${m}`, children: /* @__PURE__ */ $(Ei, { className: "w-3.5 h-3.5" }) })
      ] }),
      /* @__PURE__ */ H("label", { className: `pointer-events-auto relative flex items-center h-8 rounded-lg border ${e ? "bg-slate-950 border-slate-700" : "bg-white border-slate-200"}`, children: [
        /* @__PURE__ */ $("select", { title: "글꼴", "aria-label": "글꼴", value: t.fontFamily ?? "sans", onChange: (u) => {
          const y = fl(u.target.value);
          o(y === "custom" ? { fontFamily: "custom", customFontFamily: t.customFontFamily } : { fontFamily: y, customFontFamily: void 0 });
        }, className: `h-full min-w-20 appearance-none bg-transparent rounded-lg text-xs font-medium pl-2 pr-7 outline-none ${e ? "text-slate-200" : "text-slate-700"}`, children: il.map((u) => /* @__PURE__ */ $("option", { value: u, className: e ? "bg-slate-900 text-slate-200" : "bg-white text-slate-800", children: Se[u].label }, u)) }),
        /* @__PURE__ */ $(ks, { className: "pointer-events-none absolute right-1.5 w-3.5 h-3.5 opacity-60" })
      ] }),
      t.fontFamily === "custom" && /* @__PURE__ */ H(Bt, { children: [
        /* @__PURE__ */ $("input", { type: "text", list: `canvas-font-families-${t.id}`, title: "폰트 직접입력", "aria-label": "폰트 직접입력", defaultValue: t.customFontFamily ?? "", onBlur: (u) => s(u.target.value), onChange: (u) => u.currentTarget.value && s(u.currentTarget.value), onKeyDown: (u) => {
          u.key === "Enter" && (u.preventDefault(), s(u.currentTarget.value));
        }, onDoubleClick: (u) => u.stopPropagation(), onPointerDown: (u) => u.stopPropagation(), placeholder: "Noto Sans KR", className: `pointer-events-auto h-8 w-44 rounded-lg border px-2 text-xs ${e ? "bg-slate-950 border-slate-700" : "bg-white border-slate-200"}` }),
        /* @__PURE__ */ $("datalist", { id: `canvas-font-families-${t.id}`, children: r.map((u) => /* @__PURE__ */ $("option", { value: u }, u)) })
      ] })
    ] }),
    /* @__PURE__ */ H("div", { className: `flex flex-wrap items-center gap-2 pt-1.5 border-t pointer-events-none ${e ? "border-slate-700" : "border-slate-100"}`, children: [
      /* @__PURE__ */ $("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "문단" }),
      /* @__PURE__ */ $("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [["left", Li, "왼쪽 정렬"], ["center", Ti, "가운데 정렬"], ["right", Di, "오른쪽 정렬"]].map(([u, y, d]) => /* @__PURE__ */ $("button", { type: "button", "aria-label": d, title: d, onClick: () => o({ textAlign: u }), className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${se(t) === u ? "bg-blue-600 text-white shadow-sm" : m}`, children: /* @__PURE__ */ $(y, { className: "w-4 h-4" }) }, u)) }),
      n && /* @__PURE__ */ H(Bt, { children: [
        /* @__PURE__ */ $("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "목록" }),
        /* @__PURE__ */ $("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [["bullet", Ms, "글머리표 목록"], ["dash", null, "대시 목록"], ["number", Ss, "번호 목록"]].map(([u, y, d]) => /* @__PURE__ */ $("button", { type: "button", onClick: () => a(u), "aria-label": d, title: d, className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${m}`, children: y ? /* @__PURE__ */ $(y, { className: "w-4 h-4" }) : /* @__PURE__ */ $("span", { className: "text-base leading-none", children: "–" }) }, u)) }),
        /* @__PURE__ */ $("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [{ cmd: "bold", Icon: $s, label: "굵게" }, { cmd: "italic", Icon: Cs, label: "기울임" }, { cmd: "underline", Icon: Is, label: "밑줄" }].map(({ cmd: u, Icon: y, label: d }) => /* @__PURE__ */ $("button", { type: "button", onClick: () => i(u), "aria-label": d, title: d, className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${m}`, children: /* @__PURE__ */ $(y, { className: "w-4 h-4" }) }, u)) })
      ] })
    ] })
  ] });
}
const Xl = [2, 4, 6, 8], ri = Math.PI / 12;
function Yl(t) {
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
      return va(t);
  }
}
function oi(t) {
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
      return va(t);
  }
}
function va(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function Fr(t) {
  return t.type === "note" || t.type === "card" || t.type === "rect" || t.type === "ellipse" || t.type === "triangle" || t.type === "diamond" || t.type === "hexagon" || t.type === "star";
}
function ii(t) {
  return t.type === "draw" || t.type === "arrow" || t.type === "frame" || t.type === "rect" || t.type === "ellipse" || t.type === "triangle" || t.type === "diamond" || t.type === "hexagon" || t.type === "star";
}
function Nl({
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
  var E;
  const c = a ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100", l = e.length > 1, g = e.some((P) => !!P.groupId), f = t.type === "draw", w = f || ii(t) && !Fr(t) ? "stroke" : Fr(t) ? "fill" : "text", [k, C] = ht(w), [S, M] = ht("");
  Ce(() => C(w), [w, t.id]);
  const X = k === "text" ? He(t) : k === "stroke" ? t.strokeColor ?? (t.color ? Pt[t.color].border : st.ink) : wn(t);
  Ce(() => M(Ln(X).toUpperCase()), [X]);
  const N = Ln(X), I = (P) => {
    d(f || k === "stroke" ? { strokeColor: P } : k === "text" ? { textColor: P } : { fillColor: P });
  }, F = (P) => {
    y(P), d(f || k === "stroke" ? { color: P, strokeColor: void 0 } : k === "text" ? { textColor: Pt[P].text } : { color: P, fillColor: void 0 }), u(!1);
  }, { inspectorRef: O, position: A } = Ml(t, e, r, o, i), K = e.every(Yl), tt = new Set(e.map(oi)).size === 1 ? oi(t) : void 0, ft = Sl(t), mt = t.type === "image" ? "arrange" : t.type === "arrow" ? "arrow" : ft[0] ?? "color", [ut, rt] = ht(mt);
  Ce(() => {
    ft.includes(ut) || rt(mt);
  }, [mt, ft, ut]);
  const xt = t.type === "arrow" && !!((E = t.orthogonalWaypoints) != null && E.length), ct = t.type === "arrow" ? t.arrowStart ?? "none" : "none", B = t.type === "arrow" ? t.arrowEnd ?? "arrow" : "arrow", D = (P, j, Y, W, Q = W) => /* @__PURE__ */ $("button", { type: "button", title: W, "aria-label": Q, onClick: Y, className: `h-7 min-w-9 px-2 rounded text-[11px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 ${j ? "bg-blue-600 text-white" : c}`, children: P }), R = (P, j = "") => /* @__PURE__ */ $("span", { className: `px-1 text-[10px] font-semibold tracking-wide opacity-60 ${j}`, children: P }), G = (P, j, Y, W, Q = !1) => /* @__PURE__ */ $(
    "button",
    {
      type: "button",
      title: j,
      "aria-label": j,
      disabled: !W,
      onClick: Y,
      className: `w-8 h-8 rounded-lg flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default ${Q ? "text-rose-500 hover:bg-rose-500/10" : c}`,
      children: /* @__PURE__ */ $(P, { className: "w-4 h-4" })
    }
  ), it = { color: "색상", text: "텍스트", arrow: "선", arrange: "정렬", diagram: "Diagram" };
  return /* @__PURE__ */ H("div", { ref: O, "data-canvas-inspector": f ? "draw" : "text", className: `absolute z-40 pointer-events-auto flex flex-col gap-1.5 p-2 rounded-xl border shadow-xl backdrop-blur-sm max-w-[calc(100vw-2rem)] ${a ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-200 text-slate-700"}`, style: { left: A.left, top: A.top }, onPointerDown: (P) => {
    P.stopPropagation();
    const j = P.target instanceof Element ? P.target : null;
    j != null && j.closest("input, select, textarea") || P.preventDefault();
  }, onClick: (P) => P.stopPropagation(), children: [
    l ? /* @__PURE__ */ H("div", { className: "flex items-center gap-1 px-1 text-[11px] font-semibold opacity-70", children: [
      /* @__PURE__ */ H("span", { className: "flex-1", children: [
        e.length,
        "개 선택됨"
      ] }),
      h && /* @__PURE__ */ $("button", { type: "button", title: "설정 닫기", "aria-label": "설정 닫기", onClick: h, className: `w-10 h-10 rounded-lg flex items-center justify-center ${c}`, children: "×" })
    ] }) : /* @__PURE__ */ H("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ $("div", { className: "flex flex-wrap items-center gap-1 pointer-events-auto flex-1", role: "tablist", "aria-label": "선택 개체 도구 그룹", children: ft.map((P) => /* @__PURE__ */ $("button", { type: "button", role: "tab", "aria-selected": ut === P, onClick: () => rt(P), className: `h-7 px-2.5 rounded-lg text-[11px] font-semibold transition-colors ${ut === P ? "bg-blue-600 text-white" : c}`, children: it[P] }, P)) }),
      h && /* @__PURE__ */ $("button", { type: "button", title: "설정 닫기", "aria-label": "설정 닫기", onClick: h, className: `w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${c}`, children: "×" })
    ] }),
    /* @__PURE__ */ H("div", { className: "relative flex items-center gap-1.5 pointer-events-none", style: { display: l || ut === "color" ? void 0 : "none" }, children: [
      /* @__PURE__ */ $("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: f ? "그리기" : "색상" }),
      /* @__PURE__ */ $("button", { type: "button", title: f ? "그리기 무지개 컬러휠" : "무지개 컬러휠", "aria-label": f ? "그리기 무지개 컬러휠" : "무지개 컬러휠", onClick: () => u((P) => !P), className: `pointer-events-auto w-8 h-8 rounded-lg border flex items-center justify-center transition-colors ${a ? "border-slate-700 hover:bg-slate-800" : "border-slate-200 hover:bg-slate-50"}`, children: /* @__PURE__ */ $("span", { className: "canvas-color-wheel-trigger", "aria-hidden": "true", children: /* @__PURE__ */ $("span", { className: "canvas-color-wheel-trigger-dot", style: { background: N } }) }) }),
      p && /* @__PURE__ */ H("div", { "data-canvas-color-popover": !0, className: `pointer-events-auto absolute left-0 top-10 z-50 flex flex-col gap-2 p-2.5 rounded-xl border shadow-xl ${a ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`, children: [
        !f && /* @__PURE__ */ H("div", { className: "canvas-color-targets", role: "tablist", "aria-label": "세부 색상 대상", children: [
          Fr(t) && /* @__PURE__ */ $("button", { type: "button", role: "tab", "aria-selected": k === "fill", onClick: () => C("fill"), className: k === "fill" ? "is-active" : "", children: "배경" }),
          ii(t) && /* @__PURE__ */ $("button", { type: "button", role: "tab", "aria-selected": k === "stroke", onClick: () => C("stroke"), className: k === "stroke" ? "is-active" : "", children: "선" }),
          /* @__PURE__ */ $("button", { type: "button", role: "tab", "aria-selected": k === "text", onClick: () => C("text"), className: k === "text" ? "is-active" : "", children: "글씨" })
        ] }),
        /* @__PURE__ */ $("div", { className: "canvas-color-presets", "aria-label": "기본 색상", children: pr.map((P) => /* @__PURE__ */ $("button", { type: "button", title: Pt[P].label, "aria-label": `색 ${Pt[P].label}`, onClick: () => F(P), className: "canvas-color-preset", style: { background: Pt[P].bg, borderColor: Pt[P].border, outline: t.color === P && !t.fillColor && !t.strokeColor ? `2px solid ${st.blue}` : void 0, outlineOffset: 1 } }, P)) }),
        /* @__PURE__ */ $(ga, { value: X, onChange: I }),
        /* @__PURE__ */ H("label", { className: "canvas-color-hex", children: [
          /* @__PURE__ */ $("span", { children: "#" }),
          /* @__PURE__ */ $(
            "input",
            {
              "data-canvas-control": "color-hex",
              type: "text",
              inputMode: "text",
              "aria-label": "HEX 색상",
              value: S.replace(/^#/, ""),
              onChange: (P) => {
                const j = P.currentTarget.value.replace(/[^0-9a-f]/gi, "").slice(0, 6);
                M(`#${j}`.toUpperCase()), j.length === 6 && I(`#${j}`);
              },
              onBlur: () => M(Ln(X).toUpperCase()),
              onPointerDown: (P) => P.stopPropagation(),
              className: "canvas-color-hex-input"
            }
          )
        ] })
      ] })
    ] }),
    !l && ut !== "color" && !f && /* @__PURE__ */ H(Bt, { children: [
      ut === "text" && /* @__PURE__ */ $(zl, { s: t, isDarkMode: a, editing: s, installedFontFamilies: m, patchSelected: d, applyFormat: v, applyList: x, applyCustomFontFamily: b }),
      (ut === "arrange" && t.type === "card" || ut === "arrow" && t.type === "arrow") && /* @__PURE__ */ H("div", { className: `flex flex-wrap items-center gap-2 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
        t.type === "card" && /* @__PURE__ */ H(Bt, { children: [
          /* @__PURE__ */ $("div", { className: `w-px h-6 ${a ? "bg-slate-700" : "bg-slate-200"}` }),
          /* @__PURE__ */ $("input", { type: "text", title: "카드 Type", "aria-label": "카드 Type", value: t.category ?? "", placeholder: "TYPE", onPointerDown: (P) => P.stopPropagation(), onChange: (P) => d({ category: P.target.value.toUpperCase() }), className: `h-7 w-24 rounded text-[11px] px-1.5 border uppercase ${a ? "bg-slate-950 border-slate-700 text-slate-200" : "bg-white border-slate-200 text-slate-700"}` })
        ] }),
        t.type === "arrow" && /* @__PURE__ */ H("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ H("div", { className: "flex items-center gap-1", children: [
            R("경로"),
            D("직선", (t.routing ?? "straight") === "straight", () => d({ routing: "straight", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직선"),
            D("직각", t.routing === "orthogonal", () => d({ routing: "orthogonal", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직각: 자동으로 장애물 회피"),
            D("곡선", (t.routing ?? "") === "curved", () => d({ routing: "curved", bend: t.bend || 60, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "곡선"),
            xt && D("자동", !1, () => d({ routing: "orthogonal", orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직각 경로를 자동으로 다시 계산")
          ] }),
          /* @__PURE__ */ H("div", { className: "flex items-center gap-1", children: [
            R("선"),
            D("—", (t.strokeStyle ?? "solid") === "solid", () => d({ strokeStyle: "solid" }), "실선"),
            D("- -", t.strokeStyle === "dashed", () => d({ strokeStyle: "dashed" }), "파선"),
            D("···", t.strokeStyle === "dotted", () => d({ strokeStyle: "dotted" }), "점선")
          ] }),
          /* @__PURE__ */ H("div", { className: "flex items-center gap-1", children: [
            R("시작"),
            D(ct === "none" ? "○" : ct === "dot" ? "●" : "◀", ct !== "none", () => d({ arrowStart: ct === "none" ? "arrow" : ct === "arrow" ? "dot" : "none" }), "시작점 표식", `시작점 표식: ${ct === "none" ? "없음" : ct === "dot" ? "점" : "화살표"}`)
          ] }),
          /* @__PURE__ */ H("div", { className: "flex items-center gap-1", children: [
            R("끝"),
            D(B === "none" ? "○" : B === "dot" ? "●" : "▶", B !== "none", () => d({ arrowEnd: B === "arrow" ? "dot" : B === "dot" ? "none" : "arrow" }), "끝점 표식", `끝점 표식: ${B === "none" ? "없음" : B === "dot" ? "점" : "화살표"}`)
          ] })
        ] })
      ] }),
      ut === "diagram" && /* @__PURE__ */ $("div", { className: `pt-1.5 border-t text-[11px] opacity-70 ${a ? "border-slate-700" : "border-slate-100"}`, children: "Mermaid 소스는 오른쪽 Diagram 편집기에서 수정할 수 있습니다." })
    ] }),
    (l || ut === "arrange") && /* @__PURE__ */ H("div", { className: "flex flex-wrap items-center gap-1 pointer-events-auto", children: [
      G(Ys, "맨 앞으로", () => n.reorderSelected("front"), !0),
      G(_i, "앞으로", () => n.reorderSelected("forward"), !0),
      G(Wi, "뒤로", () => n.reorderSelected("backward"), !0),
      G(Ns, "맨 뒤로", () => n.reorderSelected("back"), !0)
    ] }),
    K && (l || ut === "color" || ut === "arrow") && /* @__PURE__ */ H("div", { className: `flex flex-wrap items-center gap-1 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
      R("굵기"),
      Xl.map((P) => /* @__PURE__ */ $(J.Fragment, { children: D(String(P), tt === P, () => d({ strokeWidth: P }), `굵기 ${P}`) }, P))
    ] }),
    /* @__PURE__ */ H("div", { className: `canvas-selection-actions flex flex-wrap items-center gap-1 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
      R("선택", "canvas-selection-label"),
      /* @__PURE__ */ H("div", { className: "canvas-selection-action-buttons flex flex-wrap items-center gap-1 pointer-events-auto", children: [
        G(Fi, "그룹 (Ctrl+G)", n.group, l),
        G(zs, "그룹 해제 (Ctrl+Shift+G)", n.ungroup, g),
        G(Xs, "복사 (Ctrl+C)", n.copySelected, !0),
        G(Ps, "붙여넣기 (Ctrl+V)", () => {
          n.pasteClipboard();
        }, !0),
        G(jr, "복제", n.duplicateSelected, !0),
        G(Oi, "잠금/잠금 해제 (⇧⌘L)", n.toggleLocked, !0),
        G(Es, "왼쪽으로 15도 회전", () => n.rotateSelected(-ri), !0),
        G(Hi, "오른쪽으로 15도 회전", () => n.rotateSelected(ri), !0),
        G(Ls, "회전 초기화", () => n.rotateSelected(0), !0),
        G(Ai, "삭제 (Delete)", n.deleteSelected, !0, !0)
      ] })
    ] })
  ] });
}
const Pl = [2, 4, 6, 8], El = ["small", "medium", "large"], ai = { small: "작게", medium: "보통", large: "크게" }, Jn = 28, qt = 36, Ll = [
  { tool: "draw", label: "펜", Icon: Ds },
  { tool: "highlighter", label: "형광펜", Icon: Fs },
  { tool: "eraser", label: "지우개", Icon: Os },
  { tool: "lasso", label: "올가미 선택", Icon: As }
], ya = "chois_canvas_strip_layout", si = { orientation: "horizontal", position: null };
function Tl() {
  try {
    const t = typeof window > "u" ? null : window.localStorage.getItem(ya);
    if (!t) return si;
    const e = JSON.parse(t), n = e.orientation === "vertical" ? "vertical" : "horizontal", r = e.position && Number.isFinite(e.position.x) && Number.isFinite(e.position.y) ? { x: e.position.x, y: e.position.y } : null;
    return { orientation: n, position: r };
  } catch {
    return si;
  }
}
function ci(t) {
  try {
    typeof window < "u" && window.localStorage.setItem(ya, JSON.stringify(t));
  } catch {
  }
}
function Or(t, e, n) {
  return {
    x: Math.round(Math.min(Math.max(8, t.x), Math.max(8, n.width - e.width - 8))),
    y: Math.round(Math.min(Math.max(8, t.y), Math.max(8, n.height - e.height - 8)))
  };
}
function Dl(t) {
  return t === "draw" || t === "highlighter" || t === "eraser" || t === "lasso";
}
function Jr(t, e) {
  return { boxShadow: `0 0 0 2px ${e ? "#0f172a" : "#ffffff"}, 0 0 0 4px ${t}` };
}
function Fl({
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
  const [c, l] = ht(null), [g, f] = ht(Tl), w = pt(null), k = pt(null), C = Dl(t), S = g.orientation === "vertical", M = (E) => {
    f(E), ci(E);
  }, X = () => {
    const E = w.current, P = (E == null ? void 0 : E.offsetParent) ?? (E == null ? void 0 : E.parentElement);
    return !E || !P ? null : { wrapper: E.getBoundingClientRect(), container: P.getBoundingClientRect() };
  };
  Ce(() => {
    if (!C || !g.position) return;
    const E = X();
    if (!E || E.container.width === 0) return;
    const P = Or(g.position, E.wrapper, E.container);
    (P.x !== g.position.x || P.y !== g.position.y) && M({ ...g, position: P });
  });
  const N = (E) => {
    const P = X();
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
  }, I = (E) => {
    const P = k.current;
    if (!P || P.pointerId !== E.pointerId) return;
    const j = X();
    if (!j) return;
    const Y = Or(
      { x: P.originX + E.clientX - P.startX, y: P.originY + E.clientY - P.startY },
      j.wrapper,
      j.container
    );
    f((W) => ({ ...W, position: Y }));
  }, F = (E) => {
    !k.current || k.current.pointerId !== E.pointerId || (k.current = null, f((P) => (ci(P), P)));
  }, O = (E) => {
    const P = E.shiftKey ? 64 : 16, j = { ArrowLeft: [-P, 0], ArrowRight: [P, 0], ArrowUp: [0, -P], ArrowDown: [0, P] }[E.key];
    if (E.key === "Home") {
      E.preventDefault(), M({ ...g, position: null });
      return;
    }
    if (!j) return;
    const Y = X();
    if (!Y) return;
    E.preventDefault();
    const W = g.position ?? { x: Y.wrapper.left - Y.container.left, y: Y.wrapper.top - Y.container.top };
    M({ ...g, position: Or({ x: W.x + j[0], y: W.y + j[1] }, Y.wrapper, Y.container) });
  };
  if (!C) return null;
  const A = g.position ? g.position.x > (typeof window > "u" ? 0 : window.innerWidth / 2) : !0, K = t === "draw" || t === "highlighter", z = t === "eraser", tt = n ?? Pt[e].border, ft = t === "highlighter", mt = K ? c : null, ut = (E) => l((P) => P === E ? null : E), rt = m ? "bg-slate-900/90 border-slate-700 text-slate-200 shadow-slate-950/40" : "bg-white/90 border-slate-200 text-slate-700 shadow-slate-300/40", xt = m ? "hover:bg-slate-800 text-slate-300" : "hover:bg-slate-100 text-slate-700", ct = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500", B = /* @__PURE__ */ $(
    "span",
    {
      "aria-hidden": "true",
      style: { width: S ? 24 : 1, height: S ? 1 : 24, flex: "none", alignSelf: "center", background: m ? "#334155" : "#e2e8f0" }
    }
  ), D = (E, P, j = 0) => S ? { display: "grid", gridTemplateColumns: `repeat(${P}, auto)`, gap: E, padding: j, justifyContent: "center", flex: "none" } : { display: "flex", alignItems: "center", gap: E, padding: j, flex: "none" }, R = { background: "#2563eb", color: "#ffffff" }, G = (E, P, j, Y) => /* @__PURE__ */ $(
    "button",
    {
      type: "button",
      "aria-label": E,
      "aria-pressed": P,
      title: Y,
      onClick: j,
      className: `rounded-lg px-2 py-1 text-xs font-semibold ${ct} ${xt}`,
      style: { minHeight: qt, whiteSpace: "nowrap", flex: "none", ...P ? R : {} },
      children: E
    },
    E
  ), it = ft ? "형광펜 설정" : z ? "지우개 설정" : t === "lasso" ? "올가미 선택" : "펜 설정";
  return /* @__PURE__ */ H(
    "div",
    {
      ref: w,
      "data-canvas-pen-palette": "true",
      "data-canvas-pen-current-color": tt,
      "data-canvas-strip-orientation": g.orientation,
      "data-canvas-strip-moved": g.position ? "true" : void 0,
      className: `absolute z-40 pointer-events-auto${g.position ? "" : " top-4"}`,
      style: g.position ? { left: g.position.x, top: g.position.y, maxWidth: "calc(100% - 16px)", maxHeight: "calc(100% - 16px)", display: "flex", flexDirection: "column" } : S ? { right: 16, maxHeight: "calc(100% - 96px)", display: "flex", flexDirection: "column" } : { left: "50%", transform: "translateX(-50%)", maxWidth: "calc(100% - 32px)", maxHeight: "calc(100% - 96px)", display: "flex", flexDirection: "column" },
      onPointerDown: (E) => E.stopPropagation(),
      onClick: (E) => E.stopPropagation(),
      children: [
        /* @__PURE__ */ H(
          "div",
          {
            role: "toolbar",
            "aria-label": it,
            "aria-orientation": g.orientation,
            className: `border shadow-xl backdrop-blur-md ${rt}`,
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
                  onKeyDown: O,
                  className: `rounded-lg flex items-center justify-center ${ct} ${xt}`,
                  style: { width: S ? qt : 22, height: S ? 22 : qt, flex: "none", cursor: "grab", touchAction: "none" },
                  children: /* @__PURE__ */ $(Ts, { className: "w-4 h-4", "aria-hidden": "true", style: S ? { transform: "rotate(90deg)" } : void 0 })
                }
              ) }),
              d && /* @__PURE__ */ H(Bt, { children: [
                /* @__PURE__ */ $("div", { role: "radiogroup", "aria-label": "필기 도구", style: D(2, 2), children: Ll.map(({ tool: E, label: P, Icon: j }) => {
                  const Y = t === E;
                  return /* @__PURE__ */ $(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": Y,
                      "aria-label": P,
                      title: P,
                      "data-canvas-strip-tool": E,
                      onClick: () => d(E),
                      className: `rounded-lg flex items-center justify-center ${ct} ${xt}`,
                      style: { width: qt, height: qt, flex: "none", ...Y ? R : {} },
                      children: /* @__PURE__ */ $(j, { className: "w-4 h-4", "aria-hidden": "true" })
                    },
                    E
                  );
                }) }),
                B
              ] }),
              K && /* @__PURE__ */ H(Bt, { children: [
                /* @__PURE__ */ H("div", { role: "radiogroup", "aria-label": "펜 색상 선택", style: D(6, 3, 4), children: [
                  pr.map((E) => {
                    const P = Pt[E], j = !n && e === E;
                    return /* @__PURE__ */ $(
                      "button",
                      {
                        type: "button",
                        role: "radio",
                        "aria-checked": j,
                        title: `${P.label} 선택`,
                        "aria-label": P.label,
                        onClick: () => u(E),
                        "data-canvas-pen-color": E,
                        "data-selected": j ? "true" : void 0,
                        className: `rounded-full ${ct}`,
                        style: {
                          width: Jn,
                          height: Jn,
                          flex: "none",
                          backgroundColor: P.border,
                          border: `1px solid ${P.border}`,
                          ...j ? Jr(P.border, m) : {}
                        }
                      },
                      E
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
                      onClick: () => ut("wheel"),
                      className: `relative rounded-full ${ct}`,
                      style: {
                        width: Jn,
                        height: Jn,
                        flex: "none",
                        background: "conic-gradient(#ef4444, #f59e0b, #eab308, #22c55e, #06b6d4, #3b82f6, #8b5cf6, #ec4899, #ef4444)",
                        ...n ? Jr(n, m) : {}
                      },
                      children: n && /* @__PURE__ */ $("span", { className: "absolute rounded-full border-2 border-white", style: { inset: 5, background: n } })
                    }
                  )
                ] }),
                B,
                /* @__PURE__ */ $("div", { role: "group", "aria-label": "두께", style: D(2, 2), children: Pl.map((E) => {
                  const P = o === E;
                  return /* @__PURE__ */ $(
                    "button",
                    {
                      type: "button",
                      title: `두께 ${E}px`,
                      "aria-label": `두께 ${E}px`,
                      "aria-pressed": P,
                      onClick: () => y(E),
                      className: `rounded-lg flex items-center justify-center transition-colors ${ct} ${P ? "bg-blue-600 text-white" : xt}`,
                      style: { width: qt, height: qt },
                      children: /* @__PURE__ */ $(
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
                B,
                /* @__PURE__ */ $(
                  "button",
                  {
                    type: "button",
                    "aria-label": "펜 설정 더 보기",
                    "aria-expanded": mt === "settings",
                    title: "보정 · 개체 정렬",
                    "data-canvas-pen-settings-toggle": "true",
                    onClick: () => ut("settings"),
                    className: `rounded-lg flex items-center justify-center ${ct} ${xt}`,
                    style: { width: qt, height: qt, flex: "none", ...mt === "settings" ? R : {} },
                    children: /* @__PURE__ */ $(_s, { className: "w-4 h-4", "aria-hidden": "true" })
                  }
                )
              ] }),
              z && v && x && /* @__PURE__ */ H(Bt, { children: [
                /* @__PURE__ */ $("div", { role: "radiogroup", "aria-label": "지우개 크기", style: D(2, 1), children: El.map((E) => {
                  const P = v.size === E, j = Math.round(co[E] * 0.8);
                  return /* @__PURE__ */ $(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": P,
                      "aria-label": `지우개 ${ai[E]}`,
                      title: `지우개 ${ai[E]}`,
                      onClick: () => x({ size: E }),
                      className: `rounded-lg flex items-center justify-center ${ct} ${xt}`,
                      style: { width: qt, height: qt, flex: "none", ...P ? R : {} },
                      children: /* @__PURE__ */ $("span", { "aria-hidden": "true", style: { width: j, height: j, borderRadius: 999, border: "1.5px solid currentColor" } })
                    },
                    E
                  );
                }) }),
                B,
                G(
                  "손글씨만",
                  v.inkOnly,
                  () => x({ inkOnly: !v.inkOnly }),
                  "켜면 메모지·도형·이미지는 지우지 않고 손글씨만 지웁니다"
                ),
                G(
                  "획 전체",
                  v.wholeStroke,
                  () => x({ wholeStroke: !v.wholeStroke }),
                  "켜면 닿은 획을 통째로 지웁니다. 끄면 닿은 부분만 지웁니다"
                )
              ] }),
              t === "lasso" && /* @__PURE__ */ $("span", { className: "text-xs font-semibold", style: { whiteSpace: "nowrap", padding: S ? "2px 0" : "0 6px", flex: "none" }, children: "감싸서 선택" }),
              B,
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
                  className: `rounded-lg flex items-center justify-center ${ct} ${xt}`,
                  style: { width: qt, height: qt, flex: "none" },
                  children: /* @__PURE__ */ $(Hi, { className: "w-4 h-4", "aria-hidden": "true" })
                }
              )
            ]
          }
        ),
        mt && /* @__PURE__ */ H(
          "div",
          {
            "data-canvas-pen-color-wheel": mt === "wheel" ? "true" : void 0,
            "data-canvas-pen-settings": mt === "settings" ? "true" : void 0,
            className: `border shadow-xl backdrop-blur-md ${rt}`,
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
              mt === "wheel" && r && /* @__PURE__ */ $(ga, { value: tt, onChange: r }),
              mt === "settings" && /* @__PURE__ */ H(Bt, { children: [
                /* @__PURE__ */ H("div", { role: "group", "aria-label": "새 획 보정", style: { display: "flex", gap: 2 }, children: [
                  G("보정 끔", i === "raw", () => s("raw"), "새로 그리는 획에 적용 · Apple Pencil 필압 반영"),
                  G("보정 켬", i === "smoothed", () => s("smoothed"), "새로 그리는 획에 적용")
                ] }),
                h && /* @__PURE__ */ H(
                  "button",
                  {
                    type: "button",
                    "aria-label": "멈추면 도형",
                    "aria-pressed": !!b,
                    title: "그리고 펜을 잠깐 멈추면 직선·원·사각형·삼각형으로 바꿉니다",
                    className: `rounded-lg px-2 py-1 text-xs font-semibold ${ct} ${xt}`,
                    style: { minHeight: qt, whiteSpace: "nowrap" },
                    onClick: () => h(!b),
                    children: [
                      "멈추면 도형 ",
                      b ? "켬" : "끔"
                    ]
                  }
                ),
                /* @__PURE__ */ H(
                  "button",
                  {
                    type: "button",
                    "aria-label": "개체 정렬",
                    "aria-pressed": a,
                    title: "개체 이동 시 주변 개체에 자동 정렬",
                    className: `rounded-lg px-2 py-1 text-xs font-semibold ${ct} ${xt}`,
                    style: { minHeight: qt, whiteSpace: "nowrap" },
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
const Ol = {
  note: !0,
  card: !0,
  text: !0,
  rect: !0,
  ellipse: !0,
  triangle: !0,
  diamond: !0,
  hexagon: !0,
  star: !0
}, Al = 80, ba = 0.5;
function yr(t) {
  return Ol[t] === !0;
}
function ur(t) {
  return {
    minX: Math.min(t.x, t.x + t.w),
    minY: Math.min(t.y, t.y + t.h),
    maxX: Math.max(t.x, t.x + t.w),
    maxY: Math.max(t.y, t.y + t.h)
  };
}
function _l(t, e) {
  const n = new Map(t.map((o) => [o.id, o])), r = [];
  for (const o of t) {
    if (o.type !== "arrow" || o.fromId !== e || typeof o.toId != "string" || o.toId === e) continue;
    const i = n.get(o.toId);
    i && yr(i.type) && !r.includes(i) && r.push(i);
  }
  return r;
}
function Wl(t, e) {
  const n = new Map(t.map((r) => [r.id, r]));
  for (const r of t) {
    if (r.type !== "arrow" || r.toId !== e || typeof r.fromId != "string" || r.fromId === e) continue;
    const o = n.get(r.fromId);
    if (o && yr(o.type)) return o;
  }
  return null;
}
function wa(t, e, n, r) {
  const o = t.filter((a) => a.type !== "arrow" && a.type !== "draw").map(ur);
  let i = e.y;
  for (let a = 0; a <= o.length; a++) {
    const s = o.find((p) => e.x < p.maxX && e.x + n.w > p.minX && i < p.maxY + r && i + n.h > p.minY - r);
    if (!s) break;
    i = s.maxY + r;
  }
  return { x: e.x, y: i };
}
function ka(t, e, n) {
  const r = ur(e), o = n ?? { w: r.maxX - r.minX, h: r.maxY - r.minY }, i = o.h * ba, a = r.maxX + Al, s = _l(t, e.id).map(ur), p = s.length === 0 ? r.minY : Math.max(...s.map((m) => m.maxY)) + i;
  return wa(t, { x: a, y: p }, o, i);
}
function Hl(t, e) {
  const n = ur(e), r = { w: n.maxX - n.minX, h: n.maxY - n.minY }, o = Wl(t, e.id);
  if (o) return { placement: ka(t, o, r), parent: o };
  const i = r.h * ba;
  return { placement: wa(t, { x: n.minX, y: n.maxY + i }, r, i), parent: null };
}
function uo(t, e, n) {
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
function br(t, e, n) {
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
function Kl(t, e, n) {
  const r = uo(e, ka(t, e), n());
  return { additions: [r, br(e.id, r.id, n())], nodeId: r.id };
}
function Bl(t, e, n) {
  const { placement: r, parent: o } = Hl(t, e), i = uo(e, r, n());
  return { additions: o ? [i, br(o.id, i.id, n())] : [i], nodeId: i.id };
}
const li = 12, Qe = 8;
function jl(t, e, n) {
  const r = (t.minX + t.maxX) / 2, o = t.minY - li - n.height, i = o >= Qe ? "above" : "below", a = i === "above" ? o : t.maxY + li, s = Math.max(Qe, e.width - n.width - Qe), p = Math.max(Qe, e.height - n.height - Qe);
  return {
    placement: i,
    left: Math.min(Math.max(Qe, r - n.width / 2), s),
    top: Math.min(Math.max(Qe, a), p)
  };
}
function Rl(t, e) {
  let n = "";
  for (const r of t) {
    if (n.length + r.length > e) break;
    n += r;
  }
  return n;
}
const Ul = [2, 4, 6, 8], Gl = {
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
function Vl(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function ui(t) {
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
      return Vl(t);
  }
}
const di = [
  { mode: "left", Icon: Ws, label: "왼쪽 맞춤" },
  { mode: "center", Icon: Ki, label: "가운데 맞춤" },
  { mode: "right", Icon: Hs, label: "오른쪽 맞춤" },
  { mode: "top", Icon: Ks, label: "위쪽 맞춤" },
  { mode: "middle", Icon: Bs, label: "중간 맞춤" },
  { mode: "bottom", Icon: js, label: "아래쪽 맞춤" }
], ql = [
  { mode: "horizontal", Icon: Rs, label: "가로 간격 같게" },
  { mode: "vertical", Icon: Us, label: "세로 간격 같게" }
];
function Zl({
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
  var Sn, Gt, Ot;
  const h = pt(null), [c, l] = ht({ width: 320, height: 44 });
  Ce(() => {
    const L = h.current;
    if (!L) return;
    const ot = () => {
      const re = L.getBoundingClientRect(), me = Math.max(1, Math.ceil(re.width)), Pe = Math.max(1, Math.ceil(re.height));
      l((Ge) => Ge.width === me && Ge.height === Pe ? Ge : { width: me, height: Pe });
    };
    if (ot(), typeof ResizeObserver > "u") return;
    const wt = new ResizeObserver(ot);
    return wt.observe(L), () => wt.disconnect();
  }, [t]);
  const g = t.every((L) => !!L.locked), f = t.every((L) => L.type === "draw"), w = t.length === 1 ? t[0] : null, k = t.length > 1, C = t.filter((L) => !L.locked), S = C.length >= 2, M = new Set(C.map((L) => L.groupId ?? L.id)).size >= 3, X = w !== null && Gl[w.type] === !0, N = w !== null && !w.locked && yr(w.type), I = w !== null && !w.locked && w.type !== "draw" && w.type !== "arrow" ? w : null, F = t.every(ui), O = t.reduce(
    (L, ot) => {
      const wt = Nt(ot);
      return {
        minX: Math.min(L.minX, wt.minX),
        minY: Math.min(L.minY, wt.minY),
        maxX: Math.max(L.maxX, wt.maxX),
        maxY: Math.max(L.maxY, wt.maxY)
      };
    },
    Nt(t[0])
  ), A = {
    minX: (O.minX - n.x) * n.z,
    minY: (O.minY - n.y) * n.z,
    maxX: (O.maxX - n.x) * n.z,
    maxY: (O.maxY - n.y) * n.z
  }, K = jl(A, r, c), [z, tt] = ht(!1), [ft, mt] = ht(!1), [ut, rt] = ht(null), [xt, ct] = ht(""), [B, D] = ht(null), [R, G] = ht(""), [it, E] = ht(""), [P, j] = ht(null), Y = t.map((L) => L.id).join("\0");
  Ce(() => {
    tt(!1), mt(!1), rt(null), G(""), E(""), ct(""), D(null), j(null);
  }, [Y]);
  const W = (L) => {
    L === "link" && (ct((I == null ? void 0 : I.link) ?? ""), D(null)), j(null), rt((ot) => ot === L ? null : L);
  }, Q = (L) => L.key === "Enter" && !L.nativeEvent.isComposing && L.keyCode !== 229, et = () => {
    try {
      const L = Lo(xt);
      a({ link: L }), D(null), rt(null);
    } catch {
      D("http 또는 https 주소만 저장할 수 있어요.");
    }
  }, zt = () => {
    const L = I == null ? void 0 : I.link;
    if (!L) return;
    let ot;
    try {
      ot = Lo(L);
    } catch {
      D("열 수 없는 주소예요.");
      return;
    }
    window.open(ot, "_blank", "noopener,noreferrer");
  }, bt = () => {
    const L = R.trim().normalize("NFC"), ot = (I == null ? void 0 : I.tags) ?? [];
    if (L) {
      if (L.length > ae.tagLength) {
        j(`태그는 ${ae.tagLength}자까지예요.`);
        return;
      }
      if (ot.includes(L)) {
        G("");
        return;
      }
      if (ot.length >= ae.tags) {
        j(`태그는 ${ae.tags}개까지예요.`);
        return;
      }
      j(null), a({ tags: [...ot, L] }), G("");
    }
  }, Dt = (L) => {
    const ot = ((I == null ? void 0 : I.tags) ?? []).filter((wt) => wt !== L);
    a({ tags: ot.length > 0 ? ot : void 0 });
  }, It = () => {
    var ot;
    const L = it.trim();
    if (L) {
      if (L.length > ae.commentLength) {
        j(`댓글은 ${ae.commentLength}자까지예요.`);
        return;
      }
      if ((((ot = I == null ? void 0 : I.comments) == null ? void 0 : ot.length) ?? 0) >= ae.comments) {
        j(`댓글은 ${ae.comments}개까지예요. 오래된 댓글을 지운 뒤 다시 써 주세요.`);
        return;
      }
      j(null), a({
        comments: [...(I == null ? void 0 : I.comments) ?? [], {
          id: `c${Date.now().toString(36)}${Math.random().toString(36).slice(2, 9)}`,
          text: L,
          createdAt: (/* @__PURE__ */ new Date()).toISOString(),
          author: b ? Rl(b, ae.commentAuthorLength) : void 0
        }]
      }), E("");
    }
  }, dt = (L) => {
    const ot = ((I == null ? void 0 : I.comments) ?? []).filter((wt) => wt.id !== L);
    a({ comments: ot.length > 0 ? ot : void 0 });
  }, At = (L) => {
    const ot = new Date(L);
    if (Number.isNaN(ot.getTime())) return L;
    const wt = String(ot.getMonth() + 1).padStart(2, "0"), re = String(ot.getDate()).padStart(2, "0"), me = String(ot.getHours()).padStart(2, "0"), Pe = String(ot.getMinutes()).padStart(2, "0");
    return `${wt}.${re} ${me}:${Pe}`;
  }, Wt = o ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100", St = (L, ot, wt, re = {}) => /* @__PURE__ */ $(
    "button",
    {
      type: "button",
      title: L,
      "aria-label": L,
      disabled: re.disabled,
      onClick: ot,
      className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${re.active ? "bg-blue-600 text-white" : Wt}`,
      children: /* @__PURE__ */ $(wt, { className: "w-4 h-4" })
    },
    L
  ), $t = (L, ot, wt, re = !1, me = !1) => /* @__PURE__ */ $(
    "button",
    {
      type: "button",
      title: ot,
      "aria-label": ot,
      disabled: me,
      onClick: wt,
      className: `h-10 min-w-10 px-2 rounded-lg text-[11px] font-bold transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${re ? "bg-blue-600 text-white" : Wt}`,
      children: L
    },
    `${ot}-${L}`
  ), te = (L) => {
    i(L), a(f ? { color: L, strokeColor: void 0 } : { color: L, fillColor: void 0 }), tt(!1);
  }, le = new Set(t.map((L) => (f ? L.strokeColor : L.fillColor) ? null : L.color ?? null)), q = le.size === 1 ? [...le][0] : null, Z = f ? An(t[0]) : wn(t[0]), Ct = w ? ce(w) : 14, Xt = (w == null ? void 0 : w.type) === "arrow" ? w : null, Ft = Xt ? Xt.arrowStart ?? "none" : "none", Ut = Xt ? Xt.arrowEnd ?? "arrow" : "arrow", jt = (Xt == null ? void 0 : Xt.routing) ?? "straight", Xe = new Set(t.filter(ui).map((L) => L.strokeWidth)), Yt = Xe.size === 1 ? [...Xe][0] : void 0, ee = /* @__PURE__ */ H("div", { className: "relative", children: [
    /* @__PURE__ */ $(
      "button",
      {
        type: "button",
        title: "색상",
        "aria-label": "색상",
        disabled: g,
        onClick: () => tt((L) => !L),
        className: `w-10 h-10 rounded-lg flex items-center justify-center disabled:opacity-30 ${Wt}`,
        children: /* @__PURE__ */ $(
          "span",
          {
            "aria-hidden": "true",
            className: "block w-5 h-5 rounded-full border",
            style: {
              background: Z,
              borderColor: o ? st.slate600 : st.slate300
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
        style: { top: K.placement === "above" ? "100%" : void 0, bottom: K.placement === "below" ? "100%" : void 0 },
        children: /* @__PURE__ */ $("div", { className: "canvas-color-presets", "aria-label": "기본 색상", style: { width: 180 }, children: pr.map((L) => {
          const ot = q === L;
          return /* @__PURE__ */ $(
            "button",
            {
              type: "button",
              title: Pt[L].label,
              "aria-label": `색 ${Pt[L].label}`,
              "aria-pressed": ot,
              onClick: () => te(L),
              className: "canvas-color-preset",
              style: {
                background: Pt[L].bg,
                borderColor: Pt[L].border,
                ...ot ? Jr(Pt[L].border, o) : {}
              }
            },
            L
          );
        }) })
      }
    )
  ] }), Jt = S && /* @__PURE__ */ H("div", { className: "relative", children: [
    /* @__PURE__ */ $(
      "button",
      {
        type: "button",
        title: "정렬",
        "aria-label": "정렬",
        onClick: () => mt((L) => !L),
        className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${Wt}`,
        children: /* @__PURE__ */ $(Ki, { className: "w-4 h-4" })
      }
    ),
    ft && /* @__PURE__ */ $(
      "div",
      {
        "data-canvas-align-popover": !0,
        className: `absolute left-0 z-50 p-2 rounded-xl border shadow-xl ${o ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`,
        style: { top: K.placement === "above" ? "100%" : void 0, bottom: K.placement === "below" ? "100%" : void 0 },
        children: /* @__PURE__ */ H("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: [
          /* @__PURE__ */ $("div", { style: { display: "flex", gap: 4 }, children: di.slice(0, 3).map(({ mode: L, Icon: ot, label: wt }) => /* @__PURE__ */ $(
            "button",
            {
              type: "button",
              title: wt,
              "aria-label": wt,
              onClick: () => {
                e.alignSelected(L), mt(!1);
              },
              className: `w-8 h-8 rounded-md flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${Wt}`,
              children: /* @__PURE__ */ $(ot, { className: "w-4 h-4" })
            },
            L
          )) }),
          /* @__PURE__ */ $("div", { style: { display: "flex", gap: 4 }, children: di.slice(3).map(({ mode: L, Icon: ot, label: wt }) => /* @__PURE__ */ $(
            "button",
            {
              type: "button",
              title: wt,
              "aria-label": wt,
              onClick: () => {
                e.alignSelected(L), mt(!1);
              },
              className: `w-8 h-8 rounded-md flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${Wt}`,
              children: /* @__PURE__ */ $(ot, { className: "w-4 h-4" })
            },
            L
          )) }),
          /* @__PURE__ */ $("div", { style: { display: "flex", gap: 4 }, children: ql.map(({ mode: L, Icon: ot, label: wt }) => /* @__PURE__ */ $(
            "button",
            {
              type: "button",
              title: wt,
              "aria-label": wt,
              disabled: !M,
              onClick: () => {
                e.distributeSelected(L), mt(!1);
              },
              className: `w-8 h-8 rounded-md flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${Wt}`,
              children: /* @__PURE__ */ $(ot, { className: "w-4 h-4" })
            },
            L
          )) })
        ] })
      }
    )
  ] }), ue = F && /* @__PURE__ */ $(Bt, { children: Ul.map((L) => $t(
    String(L),
    `굵기 ${L}`,
    () => a({ strokeWidth: L }),
    Yt === L,
    g
  )) }), Le = `absolute z-50 p-2 rounded-xl border shadow-xl ${o ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`, Te = (L) => ({
    top: K.placement === "above" ? "100%" : void 0,
    bottom: K.placement === "below" ? "100%" : void 0,
    ...L === "right" ? { right: 0 } : { left: 0 }
  }), ge = (L) => {
    L.key === "Escape" && (L.stopPropagation(), rt(null));
  }, Ye = {
    width: "100%",
    height: 30,
    padding: "0 8px",
    border: `1px solid ${o ? "#334155" : "#e2e8f0"}`,
    borderRadius: 7,
    background: o ? "#0f172a" : "#ffffff",
    color: o ? "#e2e8f0" : "#0f172a",
    fontSize: 13,
    boxSizing: "border-box"
  }, ne = {
    height: 28,
    padding: "0 10px",
    borderRadius: 6,
    border: `1px solid ${o ? "#334155" : "#e2e8f0"}`,
    background: o ? "#1e293b" : "#ffffff",
    color: o ? "#e2e8f0" : "#0f172a",
    fontSize: 12,
    fontWeight: 600,
    cursor: "pointer"
  }, Ue = I && /* @__PURE__ */ H("div", { className: "relative", children: [
    St("링크", () => W("link"), Gs),
    ut === "link" && /* @__PURE__ */ H("div", { "data-canvas-link-popover": !0, role: "dialog", "aria-label": "링크", className: `${Le} w-56`, style: Te("left"), onKeyDown: ge, children: [
      /* @__PURE__ */ $(
        "input",
        {
          "data-canvas-link-input": !0,
          type: "url",
          autoFocus: !0,
          maxLength: ae.linkLength,
          value: xt,
          placeholder: "https://example.com",
          "aria-label": "링크 주소",
          onChange: (L) => ct(L.target.value),
          onKeyDown: (L) => {
            Q(L) && et();
          },
          style: Ye
        }
      ),
      B && /* @__PURE__ */ $("div", { role: "alert", className: "text-[11px] text-rose-500 mt-1", children: B }),
      /* @__PURE__ */ H("div", { className: "flex gap-1 mt-2", children: [
        /* @__PURE__ */ $("button", { "data-canvas-link-save": !0, type: "button", onClick: et, style: ne, children: "저장" }),
        /* @__PURE__ */ $("button", { "data-canvas-link-open": !0, type: "button", disabled: !I.link, onClick: zt, style: { ...ne, opacity: I.link ? 1 : 0.4 }, children: "열기" }),
        /* @__PURE__ */ $("button", { "data-canvas-link-delete": !0, type: "button", disabled: !I.link, onClick: () => {
          a({ link: void 0 }), rt(null);
        }, style: { ...ne, opacity: I.link ? 1 : 0.4 }, children: "삭제" })
      ] })
    ] })
  ] }), sn = I && /* @__PURE__ */ H("div", { className: "relative", children: [
    St("태그", () => W("tags"), Vs),
    ut === "tags" && /* @__PURE__ */ H("div", { "data-canvas-tags-popover": !0, role: "dialog", "aria-label": "태그", className: `${Le} w-56`, style: Te("left"), onKeyDown: ge, children: [
      (((Sn = I.tags) == null ? void 0 : Sn.length) ?? 0) > 0 && /* @__PURE__ */ $("div", { className: "flex flex-wrap gap-1 mb-2", children: I.tags.map((L) => /* @__PURE__ */ H("span", { className: "flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px]", style: { background: o ? "#334155" : "#e2e8f0", color: o ? "#e2e8f0" : "#0f172a" }, children: [
        L,
        /* @__PURE__ */ $("button", { type: "button", "aria-label": `${L} 태그 삭제`, onClick: () => Dt(L), className: "flex items-center justify-center", style: { cursor: "pointer" }, children: /* @__PURE__ */ $(Bi, { className: "w-3 h-3" }) })
      ] }, L)) }),
      /* @__PURE__ */ $(
        "input",
        {
          "data-canvas-tag-input": !0,
          type: "text",
          autoFocus: !0,
          maxLength: ae.tagLength,
          value: R,
          placeholder: "태그 입력 후 Enter",
          "aria-label": "태그 입력",
          onChange: (L) => G(L.target.value),
          onKeyDown: (L) => {
            Q(L) && bt();
          },
          style: Ye
        }
      ),
      P && /* @__PURE__ */ $("div", { role: "status", className: "text-[11px] text-rose-500 mt-1", children: P })
    ] })
  ] }), ve = I && /* @__PURE__ */ H("div", { className: "relative", children: [
    St("투표", () => W("votes"), qs),
    ut === "votes" && /* @__PURE__ */ H("div", { "data-canvas-votes-popover": !0, role: "dialog", "aria-label": "투표", className: `${Le} flex items-center gap-2`, style: Te("right"), onKeyDown: ge, children: [
      /* @__PURE__ */ $("button", { "data-canvas-vote-minus": !0, type: "button", "aria-label": "투표 줄이기", onClick: () => {
        (I.votes ?? 0) > 0 && a({ votes: (I.votes ?? 0) - 1 });
      }, style: ne, children: /* @__PURE__ */ $(Pi, { className: "w-4 h-4" }) }),
      /* @__PURE__ */ $("span", { "data-canvas-votes-count": "true", role: "status", "aria-live": "polite", "aria-label": `투표 ${I.votes ?? 0}표`, className: "min-w-6 text-center text-sm font-bold tabular-nums", children: I.votes ?? 0 }),
      /* @__PURE__ */ $("button", { "data-canvas-vote-plus": !0, type: "button", "aria-label": "투표 늘리기", onClick: () => {
        (I.votes ?? 0) < ae.votes && a({ votes: (I.votes ?? 0) + 1 });
      }, style: ne, children: /* @__PURE__ */ $(Ei, { className: "w-4 h-4" }) })
    ] })
  ] }), Ne = I && /* @__PURE__ */ H("div", { className: "relative", children: [
    St("댓글", () => W("comments"), Zs),
    ut === "comments" && /* @__PURE__ */ H("div", { "data-canvas-comments-popover": !0, role: "dialog", "aria-label": "댓글", className: `${Le} w-64`, style: Te("right"), onKeyDown: ge, children: [
      /* @__PURE__ */ H("div", { className: "max-h-48 overflow-y-auto flex flex-col gap-2", children: [
        (((Gt = I.comments) == null ? void 0 : Gt.length) ?? 0) === 0 && /* @__PURE__ */ $("div", { className: "text-[11px] opacity-60", children: "아직 댓글이 없어요." }),
        (Ot = I.comments) == null ? void 0 : Ot.map((L) => /* @__PURE__ */ H("div", { "data-canvas-comment": "true", className: "rounded-lg p-2", style: { background: o ? "rgba(148,163,184,0.15)" : "#f1f5f9" }, children: [
          /* @__PURE__ */ H("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ $("span", { className: "text-[11px] font-bold", children: L.author || "익명" }),
            /* @__PURE__ */ $("span", { className: "text-[10px] opacity-60", children: At(L.createdAt) })
          ] }),
          /* @__PURE__ */ $("div", { className: "text-xs whitespace-pre-wrap break-words mt-0.5", children: L.text }),
          /* @__PURE__ */ $("button", { type: "button", "aria-label": `${L.author || "익명"} ${At(L.createdAt)} 댓글 삭제`, onClick: () => dt(L.id), className: "text-[10px] underline opacity-60 hover:opacity-100 mt-1", style: { cursor: "pointer" }, children: "삭제" })
        ] }, L.id))
      ] }),
      /* @__PURE__ */ H("div", { className: "flex gap-1 mt-2", children: [
        /* @__PURE__ */ $(
          "input",
          {
            "data-canvas-comment-input": !0,
            type: "text",
            autoFocus: !0,
            maxLength: ae.commentLength,
            value: it,
            placeholder: "댓글 입력",
            "aria-label": "댓글 입력",
            onChange: (L) => E(L.target.value),
            onKeyDown: (L) => {
              Q(L) && It();
            },
            style: Ye
          }
        ),
        /* @__PURE__ */ $("button", { "data-canvas-comment-submit": !0, type: "button", "aria-label": "댓글 등록", onClick: It, className: "shrink-0", style: ne, children: "등록" })
      ] }),
      P && /* @__PURE__ */ $("div", { role: "status", className: "text-[11px] text-rose-500 mt-1", children: P })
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
      style: { left: K.left, top: K.top },
      onPointerDown: (L) => {
        L.stopPropagation();
        const ot = L.target instanceof Element ? L.target : null;
        ot != null && ot.closest("input, select, textarea") || L.preventDefault();
      },
      onClick: (L) => L.stopPropagation(),
      children: g ? /* @__PURE__ */ H(Bt, { children: [
        St("잠금 해제", e.toggleLocked, Po),
        ee,
        St("복제", () => {
        }, jr, { disabled: !0 }),
        St("자세한 설정", () => {
        }, Eo, { disabled: !0 })
      ] }) : /* @__PURE__ */ H(Bt, { children: [
        ee,
        Jt,
        X && /* @__PURE__ */ H(Bt, { children: [
          $t("−", "글씨 작게", () => a({ fontSize: Math.max(8, Ct - 2) })),
          /* @__PURE__ */ $("span", { className: "w-8 text-center text-xs font-semibold tabular-nums", children: Ct }),
          $t("＋", "글씨 크게", () => a({ fontSize: Math.min(96, Ct + 2) })),
          [
            ["left", Li, "왼쪽 정렬"],
            ["center", Ti, "가운데 정렬"],
            ["right", Di, "오른쪽 정렬"]
          ].map(([L, ot, wt]) => /* @__PURE__ */ $(
            "button",
            {
              type: "button",
              title: wt,
              "aria-label": wt,
              onClick: () => a({ textAlign: L }),
              className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${se(w) === L ? "bg-blue-600 text-white" : Wt}`,
              children: /* @__PURE__ */ $(ot, { className: "w-4 h-4" })
            },
            L
          ))
        ] }),
        N && /* @__PURE__ */ H(Bt, { children: [
          St("하위 가지 추가 (Alt+→)", v, Js),
          St("같은 단계 추가 (Alt+↓)", x, Qs)
        ] }),
        Xt && /* @__PURE__ */ H(Bt, { children: [
          $t("직선", "직선", () => a({ routing: "straight", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), jt === "straight"),
          $t("곡선", "곡선", () => a({ routing: "curved", bend: Xt.bend || 60, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), jt === "curved"),
          $t("꺾임", "꺾임", () => a({ routing: "orthogonal", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), jt === "orthogonal"),
          $t(
            Ft === "none" ? "○" : Ft === "dot" ? "●" : "◀",
            "시작점 표식",
            () => a({ arrowStart: Ft === "none" ? "arrow" : Ft === "arrow" ? "dot" : "none" }),
            Ft !== "none"
          ),
          $t(
            Ut === "none" ? "○" : Ut === "dot" ? "●" : "▶",
            "끝점 표식",
            () => a({ arrowEnd: Ut === "arrow" ? "dot" : Ut === "dot" ? "none" : "arrow" }),
            Ut !== "none"
          )
        ] }),
        ue,
        I && /* @__PURE__ */ H(Bt, { children: [
          Ue,
          sn,
          ve,
          Ne
        ] }),
        p && t.length > 0 && t.every((L) => L.type === "draw") && St(m ? "글자로 변환 중…" : "글자로 변환", p, tc, { disabled: m }),
        St(g ? "잠금 해제" : "잠금", e.toggleLocked, g ? Po : Oi),
        St("복제", e.duplicateSelected, jr),
        u && St(y ? "이미지 만드는 중…" : "이미지로 저장", u, ec, { disabled: y }),
        d && St("이미지로 복사", d, nc),
        St("앞으로", () => e.reorderSelected("forward"), _i),
        St("뒤로", () => e.reorderSelected("backward"), Wi),
        k && St("그룹", e.group, Fi),
        /* @__PURE__ */ $(
          "button",
          {
            type: "button",
            title: "삭제",
            "aria-label": "삭제",
            "data-canvas-floating-delete": "true",
            onClick: e.deleteSelected,
            className: "w-10 h-10 rounded-lg flex items-center justify-center transition-colors text-rose-500 hover:bg-rose-500/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600",
            children: /* @__PURE__ */ $(Ai, { className: "w-4 h-4" })
          }
        ),
        St("자세한 설정", s, Eo)
      ] })
    }
  );
}
function Jl({ isDarkMode: t, onExit: e }) {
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
        /* @__PURE__ */ $(rc, { "aria-hidden": "true", className: "h-4 w-4" }),
        /* @__PURE__ */ $("span", { children: "펜 모드 종료" })
      ]
    }
  );
}
function Ar(t) {
  const e = t.closest("[data-canvas-board-id]");
  return (e == null ? void 0 : e.getAttribute("data-canvas-pen-mode")) === "true" || ["draw", "highlighter", "eraser"].includes((e == null ? void 0 : e.getAttribute("data-canvas-active-tool")) ?? "");
}
function Ql({ category: t, onCommit: e }) {
  const [n, r] = ht(!1), o = pt(null);
  return Kt(() => {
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
        i.pointerType === "pen" || Ar(i.currentTarget) || i.stopPropagation();
      },
      onDoubleClick: (i) => i.stopPropagation(),
      onClick: (i) => {
        n || Ar(i.currentTarget) || r(!0);
      },
      onBlur: (i) => {
        if (!n) return;
        const a = (i.currentTarget.textContent || "").replace(/^\[\s*|\s*\]$/g, "").trim();
        e(a.toUpperCase() || "ENTITY"), r(!1);
      },
      onKeyDown: (i) => {
        !n && (i.key === "Enter" || i.key === " ") ? (i.preventDefault(), i.stopPropagation(), Ar(i.currentTarget) || r(!0)) : n && i.key === "Enter" && (i.preventDefault(), i.stopPropagation(), i.currentTarget.blur());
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
function tu({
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
    const v = Pt[d.color ?? "blue"], x = e === d.id, b = xr(d);
    if (d.type === "frame") {
      const k = d.strokeWidth ?? 2;
      return /* @__PURE__ */ $(
        "div",
        {
          "data-canvas-stroke-width": k,
          className: "w-full h-full rounded",
          style: { border: `${k / t.z}px solid ${n ? st.slate600 : st.slate400}` },
          children: /* @__PURE__ */ $(
            "div",
            {
              "data-canvas-frame-label": d.id,
              className: "absolute font-semibold",
              style: {
                top: -22 / t.z,
                left: 0,
                fontSize: 13 / t.z,
                color: n ? st.slate400 : st.muted
              },
              children: x ? u("", { fontSize: 13 / t.z }) : Mn(d) || "프레임"
            }
          )
        }
      );
    }
    if (d.type === "note") {
      const k = xa(d);
      return /* @__PURE__ */ $(
        "div",
        {
          className: "w-full h-full flex items-center p-3",
          style: {
            background: wn(d),
            color: v.text,
            borderRadius: 2,
            boxShadow: `0 ${3 / t.z}px ${10 / t.z}px rgba(15,23,42,0.18)`
          },
          children: x ? u("font-medium", { color: He(d), fontSize: k, fontFamily: Zt(d), textAlign: se(d) }) : b ? /* @__PURE__ */ $("div", { "data-canvas-text-view": !0, className: "canvas-rich-text w-full font-medium whitespace-pre-wrap break-words overflow-hidden", style: { maxHeight: "100%", color: He(d), fontSize: k, fontFamily: Zt(d), textAlign: se(d) }, dangerouslySetInnerHTML: { __html: b } }, "canvas-view") : /* @__PURE__ */ $("div", { "data-canvas-text-view": !0, className: "canvas-rich-text w-full font-medium whitespace-pre-wrap break-words overflow-hidden", style: { color: He(d), fontSize: k, fontFamily: Zt(d), textAlign: se(d) }, children: /* @__PURE__ */ $("span", { className: "opacity-40", children: "메모 입력..." }) }, "canvas-view")
        }
      );
    }
    if (d.type === "card") {
      const k = d.cardStyle === "glass";
      return lo(d) && p && !x ? /* @__PURE__ */ $("div", { className: "w-full h-full overflow-hidden rounded-2xl", "data-canvas-diagram": !0, children: p(d) }) : /* @__PURE__ */ H(
        "div",
        {
          className: "w-full h-full flex flex-col p-4 rounded-2xl text-white overflow-hidden",
          style: {
            background: k ? st.glassFill : d.fillColor ?? st.slateCard,
            backdropFilter: k ? "blur(12px)" : void 0,
            WebkitBackdropFilter: k ? "blur(12px)" : void 0,
            border: `1px solid ${k ? st.glassBorder : st.darkBorder}`,
            boxShadow: k ? st.glassShadow : st.cardShadow
          },
          children: [
            /* @__PURE__ */ $(
              Ql,
              {
                category: d.category,
                onCommit: (C) => {
                  a((S) => S.map((M) => M.id === d.id ? { ...M, category: C } : M)), s();
                }
              }
            ),
            x ? u("flex-1 font-medium", { color: d.textColor ?? st.white, fontSize: ce(d), fontFamily: Zt(d), textAlign: se(d) }) : /* @__PURE__ */ $("div", { "data-canvas-text-view": !0, className: "canvas-rich-text flex-1 font-medium break-words overflow-hidden", style: { color: d.textColor ?? st.white, fontSize: ce(d), fontFamily: Zt(d), textAlign: se(d) }, dangerouslySetInnerHTML: { __html: b } }, "canvas-view"),
            /* @__PURE__ */ H("div", { className: "text-[11px] text-slate-300 border-t border-white/10 pt-2 mt-1", children: [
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
        style: { color: d.textColor, fontSize: ce(d), fontFamily: Zt(d), textAlign: se(d) }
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
      const k = qr(d.src);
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
    const h = wn(d), c = na(d), l = He(d);
    if (d.type === "triangle" || d.type === "diamond" || d.type === "hexagon" || d.type === "star") {
      const k = d.strokeWidth ?? 2;
      return /* @__PURE__ */ H("div", { className: "relative w-full h-full", children: [
        /* @__PURE__ */ $("svg", { className: "absolute inset-0 w-full h-full pointer-events-none", viewBox: `0 0 ${d.w} ${d.h}`, preserveAspectRatio: "none", children: /* @__PURE__ */ $("polygon", { "data-canvas-stroke-width": k, points: ra(d.type, d.w, d.h), fill: h, stroke: c, strokeWidth: k / t.z, strokeLinejoin: "round" }) }),
        /* @__PURE__ */ $("div", { className: "absolute inset-0 flex items-center justify-center p-3", style: { color: l }, children: x ? u("font-medium", { color: l, fontSize: ce(d), fontFamily: Zt(d), textAlign: se(d) }) : /* @__PURE__ */ $("div", { "data-canvas-text-view": !0, className: "canvas-rich-text font-medium whitespace-pre-wrap break-words overflow-hidden", style: { fontSize: ce(d), fontFamily: Zt(d), textAlign: se(d) }, dangerouslySetInnerHTML: { __html: b } }, "canvas-view") })
      ] });
    }
    const f = qr(d.src), w = d.type === "rect" || d.type === "ellipse" ? d.strokeWidth ?? 2 : 2;
    return /* @__PURE__ */ $(
      "div",
      {
        "data-canvas-stroke-width": w,
        className: `w-full h-full flex items-center justify-center p-3 ${d.type === "ellipse" ? "rounded-full" : "rounded-xl"}`,
        style: { background: h, border: `${w / t.z}px solid ${c}`, color: l },
        children: x ? u("font-medium", { color: l, fontSize: ce(d), fontFamily: Zt(d), textAlign: se(d) }) : /* @__PURE__ */ H("div", { "data-canvas-text-view": !0, className: "canvas-rich-text font-medium whitespace-pre-wrap break-words overflow-hidden", style: { fontSize: ce(d), fontFamily: Zt(d), textAlign: se(d) }, children: [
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
function eu({
  containerRef: t,
  shapesRef: e,
  shapes: n,
  camera: r,
  selected: o,
  editingId: i,
  boardIdentity: a
}) {
  const [s, p] = ht({ width: 0, height: 0 });
  Kt(() => {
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
  const m = Ie(() => new Map(n.map((x) => [x.id, x])), [n]), u = n, y = Ie(() => {
    if (!t.current || s.width <= 0 || s.height <= 0) return null;
    const x = 200 / r.z;
    return {
      minX: r.x - x,
      minY: r.y - x,
      maxX: r.x + s.width / r.z + x,
      maxY: r.y + s.height / r.z + x
    };
  }, [r, t, s]), d = Lt((x) => {
    if (!y) return !1;
    if (x.id === i || o.has(x.id)) return !0;
    if (x.type === "arrow") {
      const h = xe(x, m, e.current), l = (h.routing === "orthogonal" ? h.pathPoints : null) ?? [h.start, h.end], g = Math.min(...l.map((C) => C.x)), f = Math.max(...l.map((C) => C.x)), w = Math.min(...l.map((C) => C.y)), k = Math.max(...l.map((C) => C.y));
      return f >= y.minX && g <= y.maxX && k >= y.minY && w <= y.maxY;
    }
    const b = Nt(x);
    return b.maxX >= y.minX && b.minX <= y.maxX && b.maxY >= y.minY && b.minY <= y.maxY;
  }, [i, o, m, e, y]), v = Ie(
    () => u.filter(d),
    [d, u]
  );
  return { shapeById: m, visiblePaintOrder: v };
}
function nu({
  editorRef: t,
  editingId: e,
  setShapes: n,
  setAnnouncement: r,
  onDirty: o,
  patchSelected: i
}) {
  const a = Lt(() => {
    const v = t.current;
    if (!v || !e) return;
    let x;
    try {
      x = mr(v.innerHTML);
    } catch {
      r("입력 내용이 너무 깊거나 깁니다. 일부 내용을 줄인 뒤 다시 시도해 주세요.");
      return;
    }
    const b = v.scrollHeight;
    n((h) => h.map((c) => {
      if (c.id !== e) return c;
      const l = lo(c) ? { ...c, text: Mn({ ...c, html: x, text: void 0 }), html: void 0 } : { ...c, html: x, text: void 0 };
      if (c.type === "text")
        return c.manualSize ? l : { ...l, ...xl(v, c) };
      if (c.type === "arrow") return l;
      const g = c.type === "note" ? 32 : c.type === "card" ? 96 : (
        // category header + type footer
        (c.type === "frame", 24)
      );
      if (c.type === "note" && xa(l) > pa) return l;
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
    const x = fa(v);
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
const hi = "chois_canvas_ink_style", fi = "chois_canvas_object_snap", mi = "chois_canvas_show_grid", pi = "chois_canvas_show_minimap", Ma = "chois_canvas_eraser", xi = "chois_canvas_hold_to_shape";
function ru() {
  try {
    const t = gn(Ma);
    if (!t) return xn;
    const e = JSON.parse(t);
    return {
      size: e.size === "small" || e.size === "large" || e.size === "medium" ? e.size : xn.size,
      inkOnly: typeof e.inkOnly == "boolean" ? e.inkOnly : xn.inkOnly,
      wholeStroke: typeof e.wholeStroke == "boolean" ? e.wholeStroke : xn.wholeStroke
    };
  } catch {
    return xn;
  }
}
function gn(t) {
  try {
    return typeof window > "u" ? null : window.localStorage.getItem(t);
  } catch {
    return null;
  }
}
function pn(t, e) {
  try {
    typeof window < "u" && window.localStorage.setItem(t, e);
  } catch {
  }
}
function ou(t) {
  const [e, n] = ht(() => gn(hi) === "smoothed" ? "smoothed" : "raw"), [r, o] = ht(() => gn(fi) !== "false"), [i, a] = ht(() => gn(mi) !== "false"), [s, p] = ht(() => gn(pi) !== "false"), m = t.drawInkStyle ?? e, u = t.objectSnapEnabled ?? r, y = t.showGrid ?? i, d = t.showMinimap ?? s;
  Kt(() => pn(hi, m), [m]), Kt(() => pn(fi, String(u)), [u]), Kt(() => pn(mi, String(y)), [y]), Kt(() => pn(pi, String(d)), [d]);
  const [v, x] = ht(() => gn(xi) !== "false");
  Kt(() => pn(xi, String(v)), [v]);
  const [b, h] = ht(ru);
  return Kt(() => pn(Ma, JSON.stringify(b)), [b]), {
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
const Sa = "chois_canvas_pen_memory", iu = [2, 4, 6, 8], au = /^#[0-9a-f]{6}$/i, _r = {
  pen: { color: "ink", strokeWidth: 4 },
  highlighter: { color: "yellow", strokeWidth: 4 }
};
function gi(t, e) {
  if (typeof t != "object" || t === null) return e;
  const n = t, r = typeof n.color == "string" && pr.includes(n.color) ? n.color : e.color, o = iu.includes(n.strokeWidth) ? n.strokeWidth : e.strokeWidth, i = typeof n.customColor == "string" && au.test(n.customColor) ? n.customColor : void 0;
  return i ? { color: r, customColor: i, strokeWidth: o } : { color: r, strokeWidth: o };
}
function su(t) {
  const e = t ? {
    pen: { ..._r.pen, strokeWidth: t },
    highlighter: { ..._r.highlighter, strokeWidth: t }
  } : _r;
  try {
    if (typeof window > "u") return e;
    const n = window.localStorage.getItem(Sa);
    if (!n) return e;
    const r = JSON.parse(n);
    return { pen: gi(r.pen, e.pen), highlighter: gi(r.highlighter, e.highlighter) };
  } catch {
    return e;
  }
}
function cu(t) {
  try {
    typeof window < "u" && window.localStorage.setItem(Sa, JSON.stringify(t));
  } catch {
  }
}
function Cd(t, e) {
  const n = new Map(t.map((a) => [a.id, a])), r = [], o = /* @__PURE__ */ new Set();
  for (const a of e) {
    o.add(a.id);
    const s = n.get(a.id);
    s !== a && (s && JSON.stringify(s) === JSON.stringify(a) || r.push(a));
  }
  const i = t.filter((a) => !o.has(a.id)).map((a) => a.id);
  return { upserts: r, removes: i };
}
function lu(t) {
  return t.upserts.length === 0 && t.removes.length === 0;
}
function ir(t, e) {
  const n = new Set(e.removes), r = /* @__PURE__ */ new Map();
  for (const a of e.upserts) n.has(a.id) || r.set(a.id, a);
  let o = !1;
  const i = [];
  for (const a of t) {
    if (n.has(a.id)) {
      o = !0;
      continue;
    }
    const s = r.get(a.id);
    s ? (r.delete(a.id), s !== a && (o = !0), i.push(s)) : i.push(a);
  }
  for (const a of r.values())
    i.push(a), o = !0;
  return o ? i : t;
}
function uu(t, e) {
  const n = new Set(e);
  if (n.size === 0) return [];
  for (const r of t)
    n.has(r.id) || (r.parentId && n.has(r.parentId) || r.type === "arrow" && (r.fromId && n.has(r.fromId) || r.toId && n.has(r.toId))) && n.add(r.id);
  return [...n];
}
function du(t, e) {
  if (t === e) return !0;
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n += 1) if (t[n] !== e[n]) return !1;
  return !0;
}
function vi(t, e, n, r) {
  const o = t.map((p) => ir(p, e)), i = r === "undo" ? [...o].reverse() : o, a = [];
  let s = n;
  for (const p of i)
    du(p, s) || (a.push(p), s = p);
  return r === "undo" ? a.reverse() : a;
}
const yi = 2e3;
function hu({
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
  const m = pt(null), u = pt(null), [y, d] = ht([]), v = i !== void 0 && a !== void 0, x = pt(/* @__PURE__ */ new WeakMap()), b = Ie(() => {
    const V = x.current;
    return (v ? i ?? [] : y).map((nt) => {
      let at = V.get(nt);
      return at === void 0 && (at = on(nt), V.set(nt, at)), at;
    }).filter((nt) => nt !== null);
  }, [v, i, y]), h = pt(a);
  h.current = a;
  const c = Lt((V) => {
    const nt = h.current;
    if (!nt) {
      d(V);
      return;
    }
    nt(typeof V == "function" ? V : () => V);
  }, []), [l, g] = ht({ x: -400, y: -300, z: 1 }), [f, w] = ht(/* @__PURE__ */ new Set()), [k, C] = ht(null), [S, M] = ht({ kind: "none" }), [X, N] = ht(!1), [I, F] = ht([]), [O, A] = ht(""), [K, z] = ht(!1), [tt, ft] = ht(null), [mt, ut] = ht(!1), [rt, xt] = ht(n ?? r ?? "blue"), ct = n ?? rt, B = pt(o);
  B.current = o;
  const D = Lt((V) => {
    xt((nt) => {
      var gt;
      const at = typeof V == "function" ? V(nt) : V;
      return (gt = B.current) == null || gt.call(B, at), at;
    });
  }, []), [R, G] = ht(rr), it = pt(ct);
  it.current = ct;
  const E = pt([]), P = pt([]), j = pt(null), Y = pt(/* @__PURE__ */ new Map()), W = pt(null), Q = pt(null), et = pt([]), zt = pt(/* @__PURE__ */ new Set()), bt = pt(b), Dt = pt(l), It = pt(e), dt = pt(f), At = pt(k), Wt = pt(!1);
  bt.current = b, Dt.current = l, It.current = e, dt.current = f, At.current = k;
  const St = Lt((V) => {
    var nt;
    Wt.current = V, V && typeof window < "u" && ((nt = window.getSelection()) == null || nt.removeAllRanges()), ut(V);
  }, []), [$t] = ht(() => su(p)), [te, le] = ht($t.pen.color), [q, Z] = ht($t.highlighter.color), Ct = e === "highlighter" ? q : te, Xt = pt(Ct);
  Xt.current = Ct;
  const [Ft, Ut] = ht($t.pen.customColor), [jt, Xe] = ht($t.highlighter.customColor), [Yt, ee] = ht($t.pen.strokeWidth), [Jt, ue] = ht($t.highlighter.strokeWidth), Le = e === "highlighter" ? Jt : Yt, Te = Lt((V) => {
    It.current === "highlighter" ? ue(V) : ee(V);
  }, []);
  Kt(() => {
    cu({
      pen: { color: te, ...Ft ? { customColor: Ft } : {}, strokeWidth: Yt },
      highlighter: {
        color: q,
        ...jt ? { customColor: jt } : {},
        strokeWidth: Jt
      }
    });
  }, [te, Ft, Yt, q, jt, Jt]);
  const ge = e === "highlighter" ? jt : Ft, Ye = pt(ge);
  Ye.current = ge;
  const ne = Lt((V) => {
    It.current === "highlighter" ? (Z(V), Xe(void 0)) : (le(V), Ut(void 0));
  }, []), Ue = Lt((V) => {
    It.current === "highlighter" ? Xe(V) : Ut(V);
  }, []), sn = pt({ kind: "none" }), ve = Lt((V) => {
    sn.current = V, M(V);
  }, []), Ne = Lt((V) => {
    dt.current = V, w(V);
  }, []);
  Ce(() => {
    var nt;
    const V = /* @__PURE__ */ new Set();
    dt.current = V, At.current = null, Y.current.clear(), E.current = [], P.current = [], j.current = null, Q.current = null, et.current = [], zt.current.clear(), Wt.current = !1, ve({ kind: "none" }), w(V), C(null), N(!1), F([]), ft(null), ut(!1), A(""), (nt = m.current) == null || nt.focus();
  }, [ve, t]), Kt(() => {
    let V = !1;
    const nt = () => {
      const gt = ll();
      V || G(gt);
    };
    if (nt(), typeof document > "u" || !("fonts" in document)) return;
    const at = () => nt();
    return document.fonts.addEventListener("loadingdone", at), () => {
      V = !0, document.fonts.removeEventListener("loadingdone", at);
    };
  }, [t]);
  const Gt = (k ? b.find((V) => V.id === k) : void 0) !== void 0;
  Ce(() => {
    if (!k || !Gt) return;
    const V = () => {
      const at = u.current, gt = bt.current.find((cn) => cn.id === k);
      if (!at || !gt || (at.dataset.seeded !== k && (at.innerHTML = xr(gt), at.dataset.seeded = k), document.activeElement === at)) return;
      at.focus();
      const oe = document.createRange();
      oe.selectNodeContents(at), oe.collapse(!1);
      const ye = window.getSelection();
      ye == null || ye.removeAllRanges(), ye == null || ye.addRange(oe);
    };
    V();
    const nt = requestAnimationFrame(V);
    return () => cancelAnimationFrame(nt);
  }, [k, Gt]);
  const Ot = Lt((V) => {
    c((nt) => {
      const at = typeof V == "function" ? V(nt) : V;
      return E.current.push(nt), E.current.length > 100 && E.current.shift(), P.current = [], at;
    }), s();
  }, [s]), L = Lt((V) => {
    if (V.length === 0) return;
    let nt = bt.current;
    for (const at of V)
      E.current.push(nt), nt = [...nt, at];
    E.current.length > 100 && E.current.splice(0, E.current.length - 100), P.current = [], c((at) => [...at, ...V]), s();
  }, [s, c]), ot = Lt((V) => {
    const nt = new Set(bt.current.filter((at) => !at.locked && V.has(at.id)).map((at) => at.id));
    return nt.size === 0 ? !1 : (Ot((at) => at.filter((gt) => nt.has(gt.id) || gt.parentId && nt.has(gt.parentId) ? !1 : gt.type !== "arrow" ? !0 : !(gt.fromId && nt.has(gt.fromId)) && !(gt.toId && nt.has(gt.toId)))), Ne(/* @__PURE__ */ new Set()), A(`${nt.size}개 삭제됨`), !0);
  }, [Ot, Ne]), wt = Lt(() => {
    j.current = bt.current;
  }, []), re = Lt(() => {
    const V = j.current;
    j.current = null, !(!V || V === bt.current) && (E.current.push(V), E.current.length > 100 && E.current.shift(), P.current = [], s());
  }, [s]), me = Lt(() => {
    const V = j.current;
    j.current = null, !(!V || V === bt.current) && (bt.current = V, c(V));
  }, [c]), Pe = Lt((V) => {
    const nt = [], at = [], gt = (kt) => ({ applied: kt, skipped: nt, rejected: at });
    if (!V || typeof V != "object") return gt(0);
    const oe = V, ye = Array.isArray(oe.upserts) ? oe.upserts.slice(0, yi) : [], cn = Array.isArray(oe.removes) ? oe.removes.slice(0, yi) : [], De = At.current, $n = bt.current, ln = new Map($n.map((kt) => [kt.id, kt])), Fe = /* @__PURE__ */ new Map();
    for (const kt of ye) {
      const Tt = on(kt);
      if (!Tt) {
        const Wn = kt && typeof kt == "object" ? kt.id : void 0;
        typeof Wn == "string" && at.push(Wn);
        continue;
      }
      if (Tt.id === De) {
        nt.push(Tt.id);
        continue;
      }
      const qe = ln.get(Tt.id);
      qe && JSON.stringify(qe) === JSON.stringify(Tt) || Fe.set(Tt.id, Tt);
    }
    const un = /* @__PURE__ */ new Set();
    for (const kt of cn)
      if (typeof kt == "string") {
        if (kt === De) {
          nt.push(kt);
          continue;
        }
        un.add(kt);
      }
    const Cn = uu($n, [...un]).filter((kt) => kt !== De), Ve = new Set(Cn);
    for (const kt of Ve) Fe.delete(kt);
    const be = { upserts: [...Fe.values()], removes: Cn };
    if (lu(be)) return gt(0);
    const In = Fe.size + Cn.filter((kt) => ln.has(kt)).length;
    if (In === 0) return gt(0);
    if (bt.current = ir($n, be), c((kt) => {
      const Tt = ir(kt, be);
      return E.current = vi(E.current, be, Tt, "undo"), P.current = vi(P.current, be, Tt, "redo"), j.current && (j.current = ir(j.current, be)), Tt;
    }), Ve.size > 0) {
      const kt = dt.current, Tt = new Set([...kt].filter((qe) => !Ve.has(qe)));
      Tt.size !== kt.size && Ne(Tt);
    }
    return gt(In);
  }, [Ne, c]), Ge = Lt((V, nt) => {
    var oe;
    const at = (oe = m.current) == null ? void 0 : oe.getBoundingClientRect(), gt = Dt.current;
    return at ? { x: (V - at.left) / gt.z + gt.x, y: (nt - at.top) / gt.z + gt.y } : { x: 0, y: 0 };
  }, []), _n = Lt(() => {
    var at;
    const V = (at = m.current) == null ? void 0 : at.getBoundingClientRect(), nt = Dt.current;
    return V ? { x: nt.x + V.width / 2 / nt.z, y: nt.y + V.height / 2 / nt.z } : { x: 0, y: 0 };
  }, []), yt = Lt((V) => {
    const nt = new Set(bt.current.filter((gt) => V.has(gt.id) && gt.groupId).map((gt) => gt.groupId));
    if (nt.size === 0) return V;
    const at = new Set(V);
    for (const gt of bt.current) gt.groupId && nt.has(gt.groupId) && at.add(gt.id);
    return at;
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
    cameraRef: Dt,
    selected: f,
    setSelected: w,
    selectedRef: dt,
    editingId: k,
    setEditingId: C,
    editingIdRef: At,
    interaction: S,
    interactionRef: sn,
    applyInteraction: ve,
    isSpaceDown: X,
    setIsSpaceDown: N,
    guides: I,
    setGuides: F,
    announcement: O,
    setAnnouncement: A,
    showInspectorPalette: K,
    setShowInspectorPalette: z,
    eraserPos: tt,
    setEraserPos: ft,
    isPenMode: mt,
    setIsPenMode: St,
    penModeRef: Wt,
    activeColor: ct,
    setActiveColor: D,
    activeColorRef: it,
    drawColor: Ct,
    setDrawColor: ne,
    drawColorRef: Xt,
    drawCustomColor: ge,
    setDrawCustomColor: Ue,
    drawCustomColorRef: Ye,
    drawStrokeWidth: Le,
    setDrawStrokeWidth: Te,
    installedFontFamilies: R,
    pointers: Y,
    past: E,
    future: P,
    selectNow: Ne,
    commit: Ot,
    deleteSelection: ot,
    beginHistory: wt,
    endHistory: re,
    cancelHistory: me,
    applyRemoteChanges: Pe,
    toPage: Ge,
    viewportCentre: _n,
    expandToGroups: yt,
    toolRef: It,
    shapesRef: bt,
    liveStrokeCanvasRef: W,
    activeDrawRef: Q,
    pendingDrawsRef: et,
    queuedDrawIdsRef: zt,
    commitDrawBatch: L
  };
}
function fu({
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
  Kt(() => {
    v == null || v(e.z);
  }, [e.z, v]), Kt(() => {
    const M = t.current;
    if (!M) return;
    const X = (N) => {
      if (N.preventDefault(), M.dataset.canvasPresenting !== "true")
        if (N.ctrlKey || N.metaKey) {
          const I = M.getBoundingClientRect();
          a((F) => {
            const O = Math.min(p, Math.max(s, F.z * Math.exp(-N.deltaY * 0.01))), A = N.clientX - I.left, K = N.clientY - I.top;
            return { x: F.x + A / F.z - A / O, y: F.y + K / F.z - K / O, z: O };
          });
        } else
          a((I) => ({ ...I, x: I.x + N.deltaX / I.z, y: I.y + N.deltaY / I.z }));
    };
    return M.addEventListener("wheel", X, { passive: !1 }), () => M.removeEventListener("wheel", X);
  }, [t, p, s, a]);
  const c = Ie(() => {
    const M = m.filter((X) => u.has(X.id));
    return {
      count: M.length,
      canGroup: M.length > 1,
      canUngroup: M.some((X) => !!X.groupId),
      isTextual: M.length === 1 && d.includes(M[0].type),
      selectedIds: M.map((X) => X.id)
    };
  }, [u, m, d]);
  Kt(() => {
    x == null || x(c);
  }, [x, c]);
  const l = Ie(() => {
    if (y) {
      const X = m.find((N) => N.id === y);
      return X && X.type !== "image" && X.type !== "draw" ? [X] : [];
    }
    const M = m.filter((X) => u.has(X.id));
    return M.length === 1, M;
  }, [y, u, m]), g = Ie(() => l.length === 0 ? null : l[0] ?? null, [l]), f = pt(0), [w, k] = ht(null);
  return { selectionInfo: c, inspectorSelection: l, inspectorShape: g, hoveredShapeId: w, onContainerPointerMove: (M) => {
    if (r.current === "select" && n.current.kind === "none" && o.current.size === 0 && M.pointerType !== "touch") {
      const X = h(M.clientX, M.clientY), N = i.current, I = new Map(N.map((A) => [A.id, A])), F = [...N].reverse().find((A) => lr.includes(A.type) && bn(A, X.x, X.y, e.z, I, N)), O = (F == null ? void 0 : F.id) ?? null;
      O !== w && k(O);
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
function dr(t, e) {
  const n = new Set(e);
  for (const r of t) r.parentId && e.has(r.parentId) && n.add(r.id);
  return n;
}
const wr = (t) => ({ x: t.x + t.w / 2, y: t.y + t.h / 2 });
function mu(t) {
  const e = [t.x, t.x + t.w], n = [t.y, t.y + t.h], r = t.rotation ?? 0;
  if (!r) return { minX: Math.min(...e), minY: Math.min(...n), maxX: Math.max(...e), maxY: Math.max(...n) };
  const o = wr(t), i = Math.cos(r), a = Math.sin(r), s = [[e[0], n[0]], [e[1], n[0]], [e[1], n[1]], [e[0], n[1]]].map(([p, m]) => vn({ x: p, y: m }, o, i, a));
  return {
    minX: Math.min(...s.map((p) => p.x)),
    minY: Math.min(...s.map((p) => p.y)),
    maxX: Math.max(...s.map((p) => p.x)),
    maxY: Math.max(...s.map((p) => p.y))
  };
}
const vn = (t, e, n, r) => {
  const o = t.x - e.x, i = t.y - e.y;
  return { x: e.x + o * n - i * r, y: e.y + o * r + i * n };
}, Qr = (t) => t.type === "draw" || t.type === "arrow";
function $a(t, e) {
  const n = t.filter((o) => e.has(o.id));
  if (n.length === 0) return null;
  if (n.length === 1 && !Qr(n[0])) return wr(n[0]);
  const r = n.map(mu).reduce((o, i) => ({
    minX: Math.min(o.minX, i.minX),
    minY: Math.min(o.minY, i.minY),
    maxX: Math.max(o.maxX, i.maxX),
    maxY: Math.max(o.maxY, i.maxY)
  }));
  return { x: (r.minX + r.maxX) / 2, y: (r.minY + r.maxY) / 2 };
}
function to(t, e, n, r) {
  const o = dr(t, e), i = Math.cos(n), a = Math.sin(n);
  return t.map((s) => {
    var u;
    if (!o.has(s.id) || s.locked || n === 0) return s;
    if (s.type === "draw" && s.points) {
      const y = s.points.map(([h, c]) => {
        const l = vn({ x: h, y: c }, r, i, a);
        return [l.x, l.y];
      }), d = y.map((h) => h[0]), v = y.map((h) => h[1]), x = Math.min(...d), b = Math.min(...v);
      return { ...s, points: y, x, y: b, w: Math.max(...d) - x, h: Math.max(...v) - b };
    }
    if (s.type === "arrow") {
      if (s.fromId || s.toId) return s;
      const y = vn({ x: s.x, y: s.y }, r, i, a), d = vn({ x: s.x + s.w, y: s.y + s.h }, r, i, a);
      return {
        ...s,
        x: y.x,
        y: y.y,
        w: d.x - y.x,
        h: d.y - y.y,
        orthogonalWaypoints: (u = s.orthogonalWaypoints) == null ? void 0 : u.map((v) => vn(v, r, i, a))
      };
    }
    const p = wr(s), m = vn(p, r, i, a);
    return {
      ...s,
      x: s.x + m.x - p.x,
      y: s.y + m.y - p.y,
      rotation: (s.rotation ?? 0) + n
    };
  });
}
function pu(t, e, n) {
  if (n === 0) {
    let o = t;
    for (const i of t)
      !e.has(i.id) || i.locked || Qr(i) || !i.rotation || (o = to(o, /* @__PURE__ */ new Set([i.id]), -i.rotation, wr(i)));
    return o.map((i) => e.has(i.id) && !Qr(i) && i.rotation !== void 0 && Math.abs(i.rotation) < 1e-9 ? { ...i, rotation: void 0 } : i);
  }
  const r = $a(t, e);
  return r ? to(t, e, n, r) : t;
}
function xu(t, e, n) {
  const r = dr(t, e), o = [...t];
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
const gu = 2048, vu = 480;
function yu(t, e) {
  const n = Math.min(1, vu / Math.max(t, e, 1));
  return { w: Math.max(1, Math.round(t * n)), h: Math.max(1, Math.round(e * n)) };
}
function bu(t) {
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
async function wu() {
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
async function ku(t) {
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
async function Mu(t, e = "붙여넣은 이미지") {
  const n = await ku(t);
  try {
    const r = Math.min(1, gu / Math.max(n.width, n.height, 1)), o = Math.max(1, Math.round(n.width * r)), i = Math.max(1, Math.round(n.height * r)), a = document.createElement("canvas");
    a.width = o, a.height = i;
    const s = a.getContext("2d");
    if (!s) throw new Error("이미지를 그릴 수 없습니다.");
    return s.drawImage(n.source, 0, 0, o, i), { src: t.type === "image/png" ? a.toDataURL("image/png") : a.toDataURL("image/jpeg", 0.9), fileName: e, ...yu(n.width, n.height) };
  } finally {
    n.close();
  }
}
const Ca = (t) => ({
  x: t.x + t.w / 2,
  y: t.y + t.h / 2
});
function Su(t) {
  return {
    minX: Math.min(t.x, t.x + t.w),
    minY: Math.min(t.y, t.y + t.h),
    maxX: Math.max(t.x, t.x + t.w),
    maxY: Math.max(t.y, t.y + t.h)
  };
}
function bi(t) {
  const e = t.rotation ?? 0, n = Su(t);
  if (!e) return n;
  const r = Ca(t), o = Math.cos(e), i = Math.sin(e), a = [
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
function $u(t, e) {
  const n = new Set(e), r = /* @__PURE__ */ new Set();
  for (const o of t) e.has(o.id) && o.groupId && r.add(o.groupId);
  if (r.size === 0) return n;
  for (const o of t) o.groupId && r.has(o.groupId) && n.add(o.id);
  return n;
}
function Ia(t, e) {
  const n = $u(t, e), r = new Map(t.map((d) => [d.id, d])), o = /* @__PURE__ */ new Set();
  for (const d of t) d.locked || o.add(d.id);
  const i = /* @__PURE__ */ new Set();
  for (const d of t) {
    if (d.locked) continue;
    const v = d.parentId !== void 0 && n.has(d.parentId) && o.has(d.parentId);
    (n.has(d.id) || v) && i.add(d.id);
  }
  for (const d of t) {
    if (d.type !== "frame" || d.locked || !n.has(d.id)) continue;
    const v = bi(d);
    for (const x of t) {
      if (x.id === d.id || x.locked || i.has(x.id)) continue;
      const b = Ca(x);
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
      const g = bi(l);
      g.minX < v && (v = g.minX), g.minY < x && (x = g.minY), g.maxX > b && (b = g.maxX), g.maxY > h && (h = g.maxY);
    }
    y.push({ ids: new Set(d), box: { minX: v, minY: x, maxX: b, maxY: h } });
  }
  return y;
}
function za(t, e, n) {
  var r;
  return {
    ...t,
    x: t.x + e,
    y: t.y + n,
    points: (r = t.points) == null ? void 0 : r.map(([o, i]) => [o + e, i + n]),
    ...t.type === "arrow" && t.orthogonalWaypoints ? { orthogonalWaypoints: t.orthogonalWaypoints.map((o) => ({ x: o.x + e, y: o.y + n })) } : {}
  };
}
function Cu(t, e, n) {
  const r = Ia(t, e);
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
    return y ? za(u, y.dx, y.dy) : u;
  });
}
function Iu(t, e, n) {
  const r = Ia(t, e);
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
    return h ? za(b, h.dx, h.dy) : b;
  });
}
function En(t) {
  if (t.length === 0) return null;
  let e = 1 / 0, n = 1 / 0, r = -1 / 0, o = -1 / 0;
  for (const i of t) {
    const a = Nt(i);
    e = Math.min(e, a.minX), n = Math.min(n, a.minY), r = Math.max(r, a.maxX), o = Math.max(o, a.maxY);
  }
  return { minX: e, minY: n, maxX: r, maxY: o };
}
function Xa(t, e, n, r, o, i) {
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
function yn(t, e, n, r, o) {
  return Xa(t, e, n, r, o, 80);
}
function Wr(t, e, n, r) {
  return { x: t.x - e / 2 / r, y: t.y - n / 2 / r, z: r };
}
function zu(t, e, n, r) {
  return t.minX >= e.x && t.maxX <= e.x + n / e.z && t.minY >= e.y && t.maxY <= e.y + r / e.z;
}
const Ya = (t) => ({
  id: "view",
  version: 1,
  shapes: t
});
function eo(t) {
  return t.filter((e) => e.type === "frame").map((e) => ({ id: e.id, name: Mn(e) }));
}
function Xu(t, e) {
  return cc(Ya(t), e);
}
function Yu(t, e, n) {
  return lc(Ya(t), e, n);
}
function Na(t) {
  const e = t.filter((n) => !(n.type === "arrow" && (n.fromId || n.toId)));
  return En(e.length > 0 ? e : t);
}
function Hr(t, e, { dx: n, dy: r, externalRefs: o }) {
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
const Qn = 24, Pa = "choi01-canvas-selection";
function Nu(t) {
  var e;
  return {
    ...t,
    points: (e = t.points) == null ? void 0 : e.map(([n, r]) => [n, r]),
    orthogonalWaypoints: t.type === "arrow" && t.orthogonalWaypoints ? t.orthogonalWaypoints.map((n) => ({ ...n })) : void 0
  };
}
function Pu(t) {
  try {
    const e = JSON.parse(t);
    return !e || typeof e != "object" || !("marker" in e) || e.marker !== Pa || !("shapes" in e) || !Array.isArray(e.shapes) ? null : e.shapes.map((n) => ji(n));
  } catch {
    return null;
  }
}
function Eu({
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
  return Ie(() => {
    const u = () => (m == null ? void 0 : m()) ?? { x: 0, y: 0 }, y = (c, l) => {
      o((g) => [...g, ...c]), e.current = [...e.current, ...c], a(new Set(c.map((g) => g.id))), s(l);
    }, d = async (c) => {
      const l = await Promise.all(c.map((k) => Mu(k).catch(() => null))), g = u();
      let f = g.y;
      const w = [];
      for (const k of l) {
        if (!k) continue;
        const C = on({ id: p(), type: "image", ...k, x: g.x - k.w / 2, y: f - (w.length === 0 ? k.h / 2 : 0) });
        C && (w.push(C), f = C.y + k.h + 32);
      }
      return w.length === 0 ? (s("이미지를 붙여넣지 못했습니다"), !1) : (y(w, String(w.length) + "개 이미지 붙여넣음"), !0);
    }, v = (c) => {
      const l = c.replace(/\r\n?/g, `
`).split(`
`), g = Math.max(...l.map((S) => S.length)), f = Math.min(480, Math.max(120, g * 9 + 24)), w = Math.max(44, l.length * 24 + 20), k = u(), C = on({ id: p(), type: "text", x: k.x - f / 2, y: k.y - w / 2, w: f, h: w, text: c });
      return C ? (y([C], "텍스트 붙여넣음"), !0) : !1;
    }, x = (c) => {
      const l = Hr(c, p, { dx: Qn, dy: Qn, externalRefs: "keep" });
      o((g) => [...g, ...l]), a(new Set(l.map((g) => g.id))), s(String(l.length) + "개 붙여넣음");
    }, b = (c, l) => {
      const g = c.map((C) => on(C)).filter((C) => C !== null), f = Na(g);
      if (!f) return [];
      const w = u(), k = Hr(g, p, {
        dx: w.x - (f.minX + f.maxX) / 2,
        dy: w.y - (f.minY + f.maxY) / 2,
        externalRefs: "drop"
      });
      return y(k, l ?? String(k.length) + "개 추가됨"), k;
    }, h = async (c) => {
      if (c.images.length > 0) return d(c.images);
      const l = c.text ? Pu(c.text) : null;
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
        const c = await wu();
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
        const c = dr(e.current, r.current), l = e.current.filter((f) => c.has(f.id)).map(Nu);
        l.length !== 0 && (n.current = l, typeof navigator < "u" && ((g = navigator.clipboard) != null && g.writeText) && navigator.clipboard.writeText(JSON.stringify({ marker: Pa, shapes: l })).catch(() => {
        }), s(String(l.length) + "개 복사됨"));
      },
      rotateSelected: (c) => {
        const l = r.current;
        l.size !== 0 && (o((g) => pu(g, l, c)), s(c === 0 ? "회전 초기화됨" : "회전됨"));
      },
      alignSelected: (c) => {
        const l = r.current;
        if (l.size < 2) return;
        const g = e.current, f = Cu(g, l, c);
        f !== g && (o(f), s("정렬됨"));
      },
      distributeSelected: (c) => {
        const l = r.current;
        if (l.size < 3) return;
        const g = e.current, f = Iu(g, l, c);
        f !== g && (o(f), s("간격 정렬됨"));
      },
      reorderSelected: (c) => {
        const l = r.current;
        l.size !== 0 && (o((g) => xu(g, l, c)), s("레이어 순서 변경됨"));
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
        const c = dr(e.current, r.current);
        if (c.size === 0) return;
        const l = Hr(
          e.current.filter((g) => c.has(g.id)),
          p,
          { dx: Qn, dy: Qn, externalRefs: "keep" }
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
function Ea(t, e, n = t) {
  if (t.length === 0) return null;
  const r = new Map(n.map((h) => [h.id, h])), o = /* @__PURE__ */ new Map(), i = (h) => {
    const c = o.get(h.id);
    if (c) return c;
    const l = xe(h, r, n);
    return o.set(h.id, l), l;
  }, a = (h) => {
    var g;
    if (h.type !== "arrow") return Nt(h);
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
  if (!Number.isFinite(d) || !Number.isFinite(v) || d > Ke.maxExportDimension || v > Ke.maxExportDimension || d * v > Ke.maxExportPixels) return null;
  const x = (h, c, l, g, f) => {
    const w = h.fontSize ?? l, k = Zt(h), C = ca(xr(h));
    if (C.length === 0) return "";
    const S = Qt(h), M = h.textAlign === "right" ? "end" : h.textAlign === "center" ? "middle" : h.textAlign === "left" ? "start" : f, X = M === "end" ? S.maxX - 12 : M === "middle" ? (S.minX + S.maxX) / 2 : S.minX + 12, N = S.minY + w + 12;
    return C.map((I, F) => {
      const O = I.map((A) => `<tspan style="${[
        A.bold ? "font-weight:700" : `font-weight:${g}`,
        A.italic ? "font-style:italic" : "",
        A.underline ? "text-decoration:underline" : ""
      ].filter(Boolean).join(";")}">${Me(A.text)}</tspan>`).join("");
      return `<text x="${X}" y="${N + F * w * 1.4}" font-family="${Me(k)}" font-size="${w}" fill="${c}" text-anchor="${M}">${O}</text>`;
    }).join("");
  }, b = t.map((h) => {
    const c = Pt[h.color ?? "blue"], l = Qt(h), g = fe(h), f = h.rotation ? ` transform="rotate(${h.rotation * 180 / Math.PI} ${g.x} ${g.y})"` : "", w = h.strokeColor ?? (h.color ? Pt[h.color].border : st.ink);
    if (h.type === "draw" && h.points) {
      const I = sa(h), F = Me(An(h)), O = I.opacity === 1 ? "" : ` stroke-opacity="${I.opacity}" fill-opacity="${I.opacity}"`;
      return `<path d="${I.d}" fill="${I.filled ? F : "none"}" stroke="${I.filled ? "none" : F}" stroke-width="${I.width}"${O} stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    if (h.type === "arrow") {
      const I = i(h), F = h.strokeWidth ?? 2.5, O = Math.max(10, 8 + F * 2), A = Math.max(4, 2 + F), K = I.routing === "orthogonal" && I.pathPoints ? I.pathPoints : null, z = K && K.length > 1, tt = z ? Rr(K) : I.routing === "curved" ? `M ${I.start.x} ${I.start.y} Q ${I.control.x} ${I.control.y} ${I.end.x} ${I.end.y}` : `M ${I.start.x} ${I.start.y} L ${I.end.x} ${I.end.y}`, ft = z ? qi(K) : I.routing === "curved" ? (() => {
        const D = kn(0.94, I.start, I.control, I.end);
        return Math.atan2(I.end.y - D.y, I.end.x - D.x);
      })() : Math.atan2(I.end.y - I.start.y, I.end.x - I.start.x), mt = z ? Dn(K[0], K[1]) : I.routing === "orthogonal" && I.start.side ? I.start.side === "e" ? 0 : I.start.side === "w" ? Math.PI : I.start.side === "s" ? Math.PI / 2 : -Math.PI / 2 : Dn(I.start, I.end), ut = h.strokeStyle === "dashed" ? ' stroke-dasharray="8 5"' : h.strokeStyle === "dotted" ? ' stroke-dasharray="1.5 4"' : "", rt = (D, R, G, it) => {
        if (D === "dot") return `<circle cx="${R}" cy="${G}" r="${A}" fill="${w}"/>`;
        if (D === "none") return "";
        const E = `${R - O * Math.cos(it - 0.4)},${G - O * Math.sin(it - 0.4)}`, P = `${R - O * Math.cos(it + 0.4)},${G - O * Math.sin(it + 0.4)}`;
        return `<polygon points="${R},${G} ${E} ${P}" fill="${w}"/>`;
      }, xt = I.routing === "orthogonal" && I.pathPoints ? io(I.pathPoints) : I.bend === 0 ? { x: (I.start.x + I.end.x) / 2, y: (I.start.y + I.end.y) / 2 } : kn(0.5, I.start, I.control, I.end), ct = Mn(h), B = ct ? `<text x="${xt.x}" y="${xt.y - 6}" text-anchor="middle" font-family="${Me(Zt(h))}" font-size="${h.fontSize ?? 12}" fill="${w}">${Me(ct)}</text>` : "";
      return `<path d="${tt}" fill="none" stroke="${w}" stroke-width="${F}" stroke-linecap="round" stroke-linejoin="round"${ut}/>` + rt(h.arrowEnd ?? "arrow", I.end.x, I.end.y, ft) + rt(h.arrowStart ?? "none", I.start.x, I.start.y, mt + Math.PI) + B;
    }
    if (h.type === "image" && h.src) {
      const I = qr(h.src);
      return I ? `<image href="${Me(I)}" x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}"${f}/>` : "";
    }
    if (h.type === "frame")
      return `<g${f}><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" fill="none" stroke="${st.slate400}" stroke-width="${h.strokeWidth ?? 2}" rx="4"/><text x="${l.minX}" y="${l.minY - 8}" font-family="Inter, system-ui, sans-serif" font-size="13" fill="${st.muted}">${Me(h.text ?? "프레임")}</text></g>`;
    if (h.type === "note")
      return `<g${f}><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" fill="${wn(h)}"/><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="6" fill="${c.border}"/>` + x(h, He(h), 14, "600", "start") + "</g>";
    if (h.type === "card") {
      const I = h.cardStyle === "glass";
      return `<g${f}><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" rx="16" fill="${I ? st.glassFill : st.slateCard}"/><text x="${l.minX + 16}" y="${l.minY + 24}" font-family="Inter, system-ui, sans-serif" font-size="10" fill="${st.slate400}">[ ${Me(h.category ?? "ENTITY")} ]</text>` + x(h, st.white, 16, "700", "start") + "</g>";
    }
    const k = h.type === "rect" || h.type === "ellipse" || h.type === "triangle" || h.type === "diamond" || h.type === "hexagon" || h.type === "star" ? h.strokeWidth ?? 2 : 2, C = wn(h), S = na(h), M = h.type === "triangle" || h.type === "diamond" || h.type === "hexagon" || h.type === "star", X = M ? ra(h.type, l.maxX - l.minX, l.maxY - l.minY).split(" ").map((I) => {
      const [F, O] = I.split(",").map(Number);
      return `${F + l.minX},${O + l.minY}`;
    }).join(" ") : "", N = h.type === "ellipse" ? `<ellipse cx="${(l.minX + l.maxX) / 2}" cy="${(l.minY + l.maxY) / 2}" rx="${(l.maxX - l.minX) / 2}" ry="${(l.maxY - l.minY) / 2}" fill="${C}" stroke="${S}" stroke-width="${k}"/>` : M ? `<polygon points="${X}" fill="${C}" stroke="${S}" stroke-width="${k}" stroke-linejoin="round"/>` : `<rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" rx="12" fill="${C}" stroke="${S}" stroke-width="${k}"/>`;
    return `<g${f}>${N}${x(h, c.text, 14, "700", "middle")}</g>`;
  }).join(`
`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${d}" height="${v}" viewBox="${s - y} ${p - y} ${d} ${v}"><rect x="${s - y}" y="${p - y}" width="${d}" height="${v}" fill="${e ? st.canvasDark : st.canvasLight}"/>` + b + "</svg>";
}
function Lu(t, e) {
  return Ea(t, e);
}
function ar(t, e, n) {
  return Ea(
    t.filter((r) => e.has(r.id)),
    n,
    t
  );
}
async function Tn(t) {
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
  if (!Number.isSafeInteger(p) || !Number.isSafeInteger(m) || p > Ke.maxExportDimension || m > Ke.maxExportDimension || p * m > Ke.maxExportPixels) return null;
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
function Tu(t, e, n) {
  if (t.length < 2) return;
  const r = t.filter(
    (d) => d.type !== "draw" && d.type !== "arrow" && d.type !== "frame" && d.type !== "image"
  );
  if (r.length < 2) return;
  const o = r.map((d, v) => ({
    id: d.id,
    i: v,
    x: fe(d).x,
    // Deterministic jitter breaks the singularity when nodes start at
    // identical positions — otherwise every unit vector is (0, 0) and no
    // force ever separates them.
    y: fe(d).y,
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
function Du(t, {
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
    p = uc(t);
  } catch {
    return;
  }
  e || (n.current = [], r.current = [], o(p.shapes.map(Fu))), i(p.camera), a(/* @__PURE__ */ new Set()), s(null);
}
function Fu(t) {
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
      return Ou(t);
  }
}
function Ou(t) {
  throw new dc(`Unhandled canvas shape type: ${String(t)}.`);
}
const wi = (t) => t === "draw" || t === "highlighter";
function Au({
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
  setEditingId: X,
  setAnnouncement: N,
  createId: I,
  addMindMapChild: F,
  addMindMapSibling: O,
  interactionRef: A,
  activeDrawRef: K,
  pendingDrawsRef: z,
  startPresentation: tt,
  stopPresentation: ft,
  isPresenting: mt,
  applyRemoteChanges: ut
}) {
  const rt = Lt((B) => {
    const D = k(), R = on({
      id: I(),
      x: B.x ?? D.x - B.w / 2,
      y: B.y ?? D.y - B.h / 2,
      ...B
    });
    if (!R) throw new Error("Canvas could not create a valid shape.");
    return g((G) => [...G, R]), f(/* @__PURE__ */ new Set([R.id])), h("select"), N(`${R.type} 추가됨`), R;
  }, [g, I, h, f, N, k]), xt = Lt(() => Lu(n.current, v), [v, n]), ct = Lt(() => ar(
    n.current,
    (r == null ? void 0 : r.current) ?? /* @__PURE__ */ new Set(),
    v
  ), [v, r, n]);
  bs(t, () => ({
    addNote: (B) => {
      rt({ type: "note", w: 180, h: 180, color: B, text: "" }), X(null);
    },
    addCard: (B, D, R, G) => {
      rt({ type: "card", w: 260, h: 150, text: B, category: D, cardStyle: R, color: G });
    },
    addText: () => {
      const B = rt({ type: "text", w: 220, h: 44, text: "" });
      X(B.id);
    },
    addShape: (B, D, R) => {
      rt({
        type: B,
        w: B === "ellipse" ? 220 : 200,
        h: B === "ellipse" ? 110 : 140,
        color: D,
        text: R ?? ""
      });
    },
    addArrow: () => {
      const B = k(), D = { id: I(), type: "arrow", x: B.x - 140, y: B.y, w: 280, h: 0 };
      g((R) => [...R, D]), f(/* @__PURE__ */ new Set([D.id])), h("select");
    },
    addImages: (B) => {
      const D = k();
      let R = D.y;
      const G = B.map((it) => {
        const E = on({ id: I(), type: "image", ...it, x: D.x - it.w / 2, y: R });
        if (!E) throw new Error("Invalid canvas image.");
        return R += it.h + 32, E;
      });
      g((it) => [...it, ...G]), n.current = [...n.current, ...G], f(new Set(G.map((it) => it.id))), X(null), h("select");
    },
    addImage: (B, D, R, G) => {
      rt({ type: "image", w: R, h: G, src: B, fileName: D });
    },
    addFileCard: (B, D, R) => {
      rt({ type: "rect", w: 260, h: 120, color: "purple", text: R, src: D, fileName: B });
    },
    updateShapeText: (B, D) => {
      g((R) => R.map((G) => G.id === B && !G.locked ? { ...G, text: D, html: void 0 } : G));
    },
    setSelectedStrokeWidth: c,
    // While a pen tool is active the "active colour" is the pen colour, so
    // hosts that drive the palette through the handle see the same thing the
    // user sees on the canvas. Other tools keep the note/shape colour.
    setActiveColor: (B) => {
      wi(i.current) ? p(B) : m(B);
    },
    getActiveColor: () => wi(i.current) ? s.current : a.current,
    setTool: h,
    undo: () => {
      const B = u.current.pop();
      B && (y.current.push(n.current), C(B), f(/* @__PURE__ */ new Set()), X(null), l(), N("실행 취소"));
    },
    redo: () => {
      const B = y.current.pop();
      B && (u.current.push(n.current), C(B), f(/* @__PURE__ */ new Set()), X(null), l(), N("다시 실행"));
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
    addMindMapSibling: O,
    insertShapes: (B, D) => {
      var E;
      h("select");
      const R = w.insertShapesAtCentre(B, D == null ? void 0 : D.announcement);
      if (R.length === 0) return [];
      const G = (E = e.current) == null ? void 0 : E.getBoundingClientRect(), it = Na(R);
      return G && it && G.width > 0 && G.height > 0 && M((P) => {
        const j = yn(it, G.width, G.height, x, b);
        return j.z < P.z ? j : P;
      }), R.map((P) => P.id);
    },
    zoomBy: (B) => {
      M((D) => {
        var P;
        const R = (P = e.current) == null ? void 0 : P.getBoundingClientRect(), G = Math.min(b, Math.max(x, D.z * B));
        if (!R) return { ...D, z: G };
        const it = D.x + R.width / 2 / D.z, E = D.y + R.height / 2 / D.z;
        return { x: it - R.width / 2 / G, y: E - R.height / 2 / G, z: G };
      });
    },
    zoomTo: (B) => {
      M((D) => {
        var P;
        const R = (P = e.current) == null ? void 0 : P.getBoundingClientRect(), G = Math.min(b, Math.max(x, B));
        if (!R) return { ...D, z: G };
        const it = D.x + R.width / 2 / D.z, E = D.y + R.height / 2 / D.z;
        return { x: it - R.width / 2 / G, y: E - R.height / 2 / G, z: G };
      });
    },
    resetZoom: () => {
      M((B) => {
        var it;
        const D = (it = e.current) == null ? void 0 : it.getBoundingClientRect();
        if (!D) return { ...B, z: 1 };
        const R = B.x + D.width / 2 / B.z, G = B.y + D.height / 2 / B.z;
        return { x: R - D.width / 2, y: G - D.height / 2, z: 1 };
      });
    },
    zoomToFit: () => {
      var Y;
      const B = n.current, D = (Y = e.current) == null ? void 0 : Y.getBoundingClientRect();
      if (B.length === 0 || !D) return;
      let R = 1 / 0, G = 1 / 0, it = -1 / 0, E = -1 / 0;
      for (const W of B) {
        const Q = Nt(W);
        R = Math.min(R, Q.minX), G = Math.min(G, Q.minY), it = Math.max(it, Q.maxX), E = Math.max(E, Q.maxY);
      }
      const P = 80, j = Math.min(b, Math.max(
        x,
        Math.min(D.width / (it - R + P * 2), D.height / (E - G + P * 2))
      ));
      M({
        x: (R + it) / 2 - D.width / 2 / j,
        y: (G + E) / 2 - D.height / 2 / j,
        z: j
      });
    },
    listFrames: () => eo(n.current),
    startPresentation: tt,
    stopPresentation: ft,
    isPresenting: mt,
    focusShape: (B) => {
      var E;
      const D = n.current.find((P) => P.id === B), R = (E = e.current) == null ? void 0 : E.getBoundingClientRect();
      if (!D || !R) return;
      const G = Nt(D), it = yn(G, R.width, R.height, x, b);
      M({ ...it, z: Math.min(it.z, 1) });
    },
    autoLayout: () => Tu(n.current, g, () => N("자동 배치 완료")),
    exportSvg: xt,
    exportPng: () => Tn(xt),
    exportSvgForSelection: ct,
    exportPngForSelection: () => Tn(ct),
    applyRemoteChanges: ut,
    getSnapshot: () => ({ version: "canvas-v1", shapes: n.current, camera: o.current }),
    isInteracting: () => ((A == null ? void 0 : A.current.kind) ?? "none") !== "none" || !!(K != null && K.current) || ((z == null ? void 0 : z.current.length) ?? 0) > 0,
    loadSnapshot: (B) => Du(B, {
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
    O,
    xt,
    ct,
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
    X,
    S,
    c,
    C,
    N,
    k,
    d,
    tt,
    ft,
    mt,
    ut
  ]);
}
function _u(t) {
  return t.altKey || !t.ctrlKey && !t.metaKey ? null : t.code === "KeyZ" ? t.shiftKey ? "redo" : "undo" : t.code === "KeyY" ? "redo" : null;
}
function Wu(t) {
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
function Hu(t) {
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
function Ku({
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
  presentationActionsRef: X
}) {
  const N = Lt((I, F) => {
    const O = r.current;
    O.size !== 0 && b((A) => A.map((K) => {
      var z;
      return O.has(K.id) && !K.locked ? {
        ...K,
        x: K.x + I,
        y: K.y + F,
        points: (z = K.points) == null ? void 0 : z.map(([tt, ft]) => [tt + I, ft + F])
      } : K;
    }));
  }, [b, r]);
  Kt(() => {
    const I = (z) => {
      const tt = z;
      return !!tt && (tt.tagName === "INPUT" || tt.tagName === "TEXTAREA" || tt.isContentEditable);
    }, F = (z) => z instanceof Element && !!z.closest("input, select, button, textarea, option, label, [data-canvas-control]"), O = (z) => {
      var D, R, G, it, E, P, j, Y, W, Q, et, zt, bt, Dt, It, dt, At, Wt, St, $t, te, le;
      const tt = t.current, ft = document.activeElement, mt = z.target instanceof Node && !!(tt != null && tt.contains(z.target)), ut = !!tt && (ft === tt || tt.contains(ft));
      if (!mt && !ut) return;
      if (M != null && M.current) {
        if (F(z.target) && (z.code === "Space" || z.key === "Enter") || z.key === "Tab" || z.ctrlKey || z.metaKey || z.altKey) return;
        const q = Hu(z);
        if (q) {
          z.preventDefault();
          const Z = X == null ? void 0 : X.current;
          q === "next" ? (D = Z == null ? void 0 : Z.next) == null || D.call(Z) : q === "previous" ? (R = Z == null ? void 0 : Z.previous) == null || R.call(Z) : q === "first" ? (G = Z == null ? void 0 : Z.first) == null || G.call(Z) : q === "last" ? (it = Z == null ? void 0 : Z.last) == null || it.call(Z) : (E = Z == null ? void 0 : Z.end) == null || E.call(Z);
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
          z.preventDefault(), d(null), (P = e.current) == null || P.blur(), (j = t.current) == null || j.focus();
        else if ((z.key === "Delete" || z.key === "Backspace") && !o.current) {
          const q = r.current;
          h(q) && z.preventDefault();
        }
        return;
      }
      const rt = r.current, xt = _u(z);
      if (xt) {
        if (z.preventDefault(), xt === "redo") {
          const q = m.current.pop();
          q && (p.current.push(n.current), v(q), l(), x("다시 실행"));
        } else {
          const q = p.current.pop();
          q && (m.current.push(n.current), v(q), l(), x("실행 취소"));
        }
        c(/* @__PURE__ */ new Set());
        return;
      }
      const ct = z.metaKey || z.ctrlKey;
      if (ct && z.key.toLowerCase() === "c") {
        z.preventDefault(), k.copySelected();
        return;
      }
      if (ct && z.key.toLowerCase() === "v") return;
      if (ct && z.key.toLowerCase() === "d") {
        z.preventDefault(), k.duplicateSelected();
        return;
      }
      if (ct && z.key.toLowerCase() === "g") {
        if (z.preventDefault(), z.shiftKey)
          rt.size > 0 && (b((q) => q.map((Z) => rt.has(Z.id) ? { ...Z, groupId: void 0 } : Z)), x("그룹 해제됨"));
        else if (rt.size > 1) {
          const q = w("g");
          b((Z) => Z.map((Ct) => rt.has(Ct.id) ? { ...Ct, groupId: q } : Ct)), x(`${rt.size}개 그룹화됨`);
        }
        return;
      }
      if (ct && z.shiftKey && z.code === "KeyL") {
        z.preventDefault(), rt.size > 0 && k.toggleLocked();
        return;
      }
      if (ct && z.key.toLowerCase() === "a") {
        z.preventDefault(), c(new Set(n.current.map((q) => q.id))), x(`전체 ${n.current.length}개 선택됨`);
        return;
      }
      if (z.key === "Delete" || z.key === "Backspace") {
        h(rt) && z.preventDefault();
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
        const q = ((Y = n.current.find((Xt) => rt.has(Xt.id))) == null ? void 0 : Y.id) ?? null, Z = Yu(n.current, q, z.shiftKey ? -1 : 1);
        if (!Z) return;
        c(/* @__PURE__ */ new Set([Z])), (Q = (W = f == null ? void 0 : f.current) == null ? void 0 : W.revealShape) == null || Q.call(W, Z);
        const Ct = n.current.find((Xt) => Xt.id === Z);
        Ct && x(`${Ct.type} 선택됨: ${Mn(Ct) || "내용 없음"}`);
        return;
      }
      if ((z.metaKey || z.ctrlKey) && !z.altKey && z.code === "KeyF") {
        z.preventDefault(), (zt = (et = f == null ? void 0 : f.current) == null ? void 0 : et.openFind) == null || zt.call(et);
        return;
      }
      if (z.altKey && !z.metaKey && !z.ctrlKey && z.code === "Digit1") {
        z.preventDefault(), (Dt = (bt = f == null ? void 0 : f.current) == null ? void 0 : bt.fitAll) == null || Dt.call(bt);
        return;
      }
      if (z.altKey && !z.metaKey && !z.ctrlKey && z.code === "Digit2") {
        z.preventDefault(), (dt = (It = f == null ? void 0 : f.current) == null ? void 0 : It.fitSelection) == null || dt.call(It);
        return;
      }
      if (z.altKey && !z.metaKey && !z.ctrlKey && z.code === "Digit3") {
        z.preventDefault(), (Wt = (At = f == null ? void 0 : f.current) == null ? void 0 : At.zoomMax) == null || Wt.call(At);
        return;
      }
      if (!o.current && (z.code === "BracketRight" || z.code === "BracketLeft") && !z.metaKey && !z.ctrlKey && !z.altKey) {
        z.preventDefault(), ($t = (St = f == null ? void 0 : f.current) == null ? void 0 : St.smartZoom) == null || $t.call(St, z.code === "BracketRight" ? 1 : -1);
        return;
      }
      if (z.key === "Enter" && rt.size === 1) {
        const q = n.current.find((Z) => rt.has(Z.id));
        q && !q.locked && u.includes(q.type) && (z.preventDefault(), d(q.id));
        return;
      }
      if (z.key === "Escape") {
        if (i.current.kind === "connect") {
          z.preventDefault(), a({ kind: "none" });
          return;
        }
        if (o.current) {
          z.preventDefault(), d(null), (te = e.current) == null || te.blur(), (le = t.current) == null || le.focus(), g("select");
          return;
        }
        c(/* @__PURE__ */ new Set()), g("select");
        return;
      }
      const B = Wu(z);
      B && (z.preventDefault(), s.current = B, g(B));
    }, A = (z) => {
      const tt = t.current;
      !tt || !(document.activeElement === tt || tt.contains(document.activeElement)) || z.code === "Space" && y(!1);
    }, K = (z) => {
      const tt = t.current;
      if (!tt) return;
      const ft = document.activeElement, mt = ft === tt || tt.contains(ft), ut = z.target instanceof Node && tt.contains(z.target);
      if (!mt && !ut || I(z.target) || I(ft) || F(z.target)) return;
      const rt = bu(z.clipboardData);
      z.preventDefault(), k.pasteContent(rt).then((xt) => {
        xt || x("붙여넣을 내용이 없습니다");
      });
    };
    return window.addEventListener("keydown", O), window.addEventListener("keyup", A), document.addEventListener("paste", K), () => {
      window.removeEventListener("keydown", O), window.removeEventListener("keyup", A), document.removeEventListener("paste", K);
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
function hr(t) {
  return t.pointerType === "pen";
}
function Bu() {
  return typeof navigator < "u" && navigator.maxTouchPoints > 0 ? !0 : typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(any-pointer: coarse)").matches;
}
function ju(t, e) {
  return e && hr(t);
}
function Ru(t, e) {
  return !t || hr(e);
}
function tn(t, e) {
  return [(t[0] - e.x) * e.z, (t[1] - e.y) * e.z];
}
function ki(t, e, n, r, o, i) {
  if (r === "raw") {
    let u = t[t.length - 1];
    for (let y = 0; y < e.length; y++) {
      const d = e[y];
      if (t.length >= Ke.maxDrawPoints) return;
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
    const x = Math.max(1, Math.ceil(v / p)), b = Math.min(x, Ke.maxDrawPoints - t.length);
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
function Uu(t) {
  const e = (t.points ?? []).map(([s, p]) => [s, p]);
  if (e.length === 0) return t;
  let n = e[0][0], r = e[0][1], o = n, i = r;
  for (const [s, p] of e)
    n = Math.min(n, s), r = Math.min(r, p), o = Math.max(o, s), i = Math.max(i, p);
  const a = { ...t, points: e, x: n, y: r, w: o - n, h: i - r };
  return t.pressures && t.pressures.length === e.length ? a.pressures = [...t.pressures] : delete a.pressures, a;
}
function Mi(t, e, n) {
  if (e.type !== "draw") return;
  const r = e.points ?? [];
  if (r.length === 0) return;
  const o = e.strokeWidth ?? 3, i = e.drawMode ?? "pen", a = An(e);
  if (t.save(), t.globalAlpha = i === "highlighter" ? 0.35 : 1, t.fillStyle = a, r.length === 1 && e.inkStyle === void 0) {
    const [u, y] = tn(r[0], n);
    t.beginPath(), t.arc(u, y, Math.max(nr(o, i) * n.z, 0.5), 0, Math.PI * 2), t.fill(), t.restore();
    return;
  }
  if (typeof Path2D == "function") {
    const u = Vr(e);
    t.scale(n.z, n.z), t.translate(-n.x, -n.y);
    const y = new Path2D(u.d);
    u.filled ? t.fill(y) : (t.strokeStyle = a, t.lineWidth = u.width, t.lineCap = "round", t.lineJoin = "round", t.stroke(y)), t.restore();
    return;
  }
  if (r.length === 1 || e.inkStyle === "raw" && r.every(([u, y]) => u === r[0][0] && y === r[0][1])) {
    const [u, y] = tn(r[0], n);
    t.beginPath(), t.arc(u, y, nr(o, i) * n.z, 0, Math.PI * 2), t.fill(), t.restore();
    return;
  }
  if (ia(e)) {
    const u = aa(r, e.pressures, o);
    if (u.length > 0) {
      t.beginPath();
      const [y, d] = tn([u[0][0], u[0][1]], n);
      t.moveTo(y, d);
      for (let v = 1; v < u.length; v++) {
        const [x, b] = tn([u[v][0], u[v][1]], n);
        t.lineTo(x, b);
      }
      t.closePath(), t.fill();
    }
    t.restore();
    return;
  }
  if (e.inkStyle === "raw") {
    t.beginPath();
    const u = r.map((v) => tn(v, n));
    t.moveTo(u[0][0], u[0][1]);
    for (let v = 1; v < u.length - 1; v++) {
      const [x, b] = u[v], [h, c] = u[v + 1];
      t.quadraticCurveTo(x, b, (x + h) / 2, (b + c) / 2);
    }
    const [y, d] = u[u.length - 1];
    t.lineTo(y, d), t.strokeStyle = a, t.lineWidth = nr(o, i) * 2 * n.z, t.lineCap = "round", t.lineJoin = "round", t.stroke(), t.restore();
    return;
  }
  const s = oa(r, o, i);
  if (s.length === 0) {
    t.restore();
    return;
  }
  t.beginPath();
  const [p, m] = tn([s[0][0], s[0][1]], n);
  t.moveTo(p, m);
  for (let u = 1; u < s.length; u++) {
    const [y, d] = tn([s[u][0], s[u][1]], n);
    t.lineTo(y, d);
  }
  t.closePath(), t.fill(), t.restore();
}
function Gu(t, e, n, r) {
  const o = Math.max(1, Math.min(2, r)), i = Math.max(1, Math.round(e * o)), a = Math.max(1, Math.round(n * o));
  return t.width !== i && (t.width = i), t.height !== a && (t.height = a), t.style.width = `${e}px`, t.style.height = `${n}px`, o;
}
function fr(t, e, n, r, o = 1) {
  var s;
  if (!t) return;
  const i = (s = t.getContext) == null ? void 0 : s.call(t, "2d");
  if (!i) return;
  const a = Math.max(1, Math.min(2, o || 1));
  i.setTransform(1, 0, 0, 1, 0, 0), i.clearRect(0, 0, t.width, t.height), i.setTransform(a, 0, 0, a, 0, 0);
  for (const p of e) Mi(i, p, r);
  n && Mi(i, n, r), i.setTransform(1, 0, 0, 1, 0, 0);
}
const Vu = 400;
function qu({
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
  beginHistory: X,
  cancelHistory: N,
  commit: I,
  onToolChange: F,
  expandToGroups: O,
  toPage: A,
  createId: K,
  liveStrokeCanvasRef: z,
  activeDrawRef: tt,
  pendingDrawsRef: ft,
  setIsPenMode: mt
}) {
  const ut = K, rt = pt(null), xt = (Y, W) => {
    var bt;
    const Q = ((bt = e.current) == null ? void 0 : bt.dataset.canvasActiveTool) === "text" ? "text" : m.current;
    if (Q !== "note" && Q !== "text") return;
    const et = A(Y, W);
    if (Q === "text") {
      const Dt = new Map(s.current.map((dt) => [dt.id, dt])), It = [...s.current].reverse().find((dt) => w.includes(dt.type) && bn(dt, et.x, et.y, a.current.z, Dt, s.current));
      if (It) {
        M(/* @__PURE__ */ new Set([It.id])), C(It.id), m.current = "select", F("select");
        return;
      }
    }
    const zt = Q === "note" ? { id: ut(), type: "note", x: et.x - 90, y: et.y - 90, w: 180, h: 180, color: "yellow", text: "" } : { id: ut(), type: "text", x: et.x, y: et.y - 22, w: 220, h: 44, text: "" };
    I((Dt) => [...Dt, zt]), M(/* @__PURE__ */ new Set([zt.id])), C(zt.id), m.current = "select", F("select");
  };
  Kt(() => {
    const Y = (Q) => {
      var et;
      u.current || Q.target instanceof Element && Q.target.closest('[role="textbox"], [data-canvas-inspector], [data-canvas-find], [data-canvas-minimap], [data-canvas-floating-bar]') || (et = e.current) != null && et.contains(Q.target) && xt(Q.clientX, Q.clientY);
    }, W = (Q) => {
      var et;
      u.current && (Q.target instanceof Element && Q.target.closest("[data-canvas-editor]") || (Q.preventDefault(), (et = window.getSelection()) == null || et.removeAllRanges()));
    };
    return window.addEventListener("click", Y, !0), document.addEventListener("selectstart", W, !0), () => {
      window.removeEventListener("click", Y, !0), document.removeEventListener("selectstart", W, !0);
    };
  }, [e, u]);
  const ct = () => {
    const [Y, W] = [...r.current.values()], Q = a.current;
    S({
      kind: "pinch",
      startDist: Math.hypot(W.x - Y.x, W.y - Y.y) || 1,
      startZoom: Q.z,
      startMidX: (Y.x + W.x) / 2,
      startMidY: (Y.y + W.y) / 2,
      camX: Q.x,
      camY: Q.y
    });
  };
  return { onPointerDown: (Y) => {
    var te, le, q;
    let W = m.current;
    const Q = Y.target instanceof Element ? Y.target : Y.currentTarget, et = Y.currentTarget.hasPointerCapture(Y.pointerId) || Q.hasPointerCapture(Y.pointerId);
    if (!u.current && ju(Y, et || Bu()) && (N(), r.current.clear(), tt.current = null, fr(
      z.current,
      ft.current,
      null,
      a.current,
      window.devicePixelRatio || 1
    ), S({ kind: "none" }), W !== "draw" && W !== "highlighter" && W !== "eraser" && (W = "draw", m.current = "draw", F("draw")), mt(!0)), u.current && Y.pointerType === "touch") {
      if (Y.cancelable && Y.preventDefault(), o.current.kind !== "none") return;
      r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY });
      try {
        Y.currentTarget.setPointerCapture(Y.pointerId);
      } catch {
      }
      r.current.size === 2 && ct();
      return;
    }
    if (!Ru(u.current, Y)) {
      Y.cancelable && Y.preventDefault();
      return;
    }
    hr(Y) && o.current.kind === "drawing" && t.finish(), u.current && hr(Y) && (o.current.kind === "none" || o.current.kind === "pinch") && (r.current.clear(), S({ kind: "none" }));
    const zt = Y.target instanceof Element ? Y.target : null, bt = !!(zt != null && zt.closest("[data-canvas-editor]")) && i.current !== null;
    r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY });
    const Dt = o.current;
    if (Dt.kind === "drawing" && Dt.pointerId !== Y.pointerId) {
      r.current.delete(Y.pointerId);
      return;
    }
    !bt && Y.cancelable && Y.preventDefault();
    const It = Y.currentTarget;
    try {
      It.setPointerCapture(Y.pointerId);
    } catch {
    }
    if (r.current.size === 2) {
      ct();
      return;
    }
    if (r.current.size > 2) return;
    if (Y.button === 1 || f || W === "hand" || Y.button === 0 && W === "select" && Y.altKey) {
      S({ kind: "pan", startX: Y.clientX, startY: Y.clientY, camX: c.x, camY: c.y });
      return;
    }
    if (Y.button !== 0) return;
    const dt = A(Y.clientX, Y.clientY), At = p.current;
    if (bt || (C(null), (te = n.current) == null || te.blur(), (le = e.current) == null || le.focus()), W === "draw" || W === "highlighter") {
      const Z = new Map(l.map((Ft) => [Ft.id, Ft])), Ct = [...l].reverse().find((Ft) => Ft.type === "note" && bn(Ft, dt.x, dt.y, c.z, Z, l)), Xt = {
        id: ut(),
        type: "draw",
        x: dt.x,
        y: dt.y,
        w: 0,
        h: 0,
        points: [[dt.x, dt.y]],
        color: d.current,
        ...v.current ? { strokeColor: v.current } : {},
        strokeWidth: x,
        inkStyle: b,
        drawMode: W === "highlighter" ? "highlighter" : "pen",
        ...Ct ? { parentId: Ct.id } : {},
        // Real stylus pressure shapes raw pen ink. Mouse, touch and the
        // highlighter keep an even width, as does smoothed ink.
        ...Y.pointerType === "pen" && Y.pressure > 0 && b === "raw" && W === "draw" ? { pressures: [Math.min(1, Y.pressure)] } : {}
      };
      t.start(Xt, Y);
      return;
    }
    if (W === "arrow" || W === "frame" || hc.includes(W)) {
      const Z = W, Ct = W === "arrow" ? { id: ut(), type: "arrow", x: dt.x, y: dt.y, w: 0, h: 0, color: y.current } : W === "frame" ? { id: ut(), type: "frame", x: dt.x, y: dt.y, w: 0, h: 0, text: "프레임" } : { id: ut(), type: Z, x: dt.x, y: dt.y, w: 0, h: 0, color: y.current, text: "" };
      X(), k((Xt) => [...Xt, Ct]), S({ kind: "creating", id: Ct.id, startX: dt.x, startY: dt.y });
      return;
    }
    if (W === "note" || W === "text") {
      xt(Y.clientX, Y.clientY);
      return;
    }
    if (W === "eraser") {
      X();
      const Z = h ?? xn, Ct = co[Z.size] ?? ua, Xt = { inkOnly: Z.inkOnly, wholeStroke: Z.wholeStroke };
      k((Ft) => qc(Ft, dt.x, dt.y, Ct, c.z, Xt)), S({ kind: "erasing", lastX: dt.x, lastY: dt.y, radius: Ct, ...Xt });
      return;
    }
    if (W === "lasso") {
      rt.current = null, S({
        kind: "lasso",
        points: [{ x: dt.x, y: dt.y }],
        baseSelection: [...At],
        additive: Y.shiftKey
      });
      return;
    }
    const Wt = new Map(l.map((Z) => [Z.id, Z])), St = i.current ? l.find((Z) => Z.id === i.current) : void 0, $t = bt && St ? St : [...l].reverse().find((Z) => bn(Z, dt.x, dt.y, c.z, Wt, l));
    if (!$t)
      rt.current = null;
    else {
      const Z = Date.now(), Ct = !Y.shiftKey && w.includes($t.type) && ((q = rt.current) == null ? void 0 : q.id) === $t.id && Z - rt.current.time < Vu, Xt = Ct && !$t.locked ? $t.id : void 0;
      rt.current = Ct ? null : { id: $t.id, time: Z };
      const Ft = Y.shiftKey ? new Set(At).add($t.id) : At.has($t.id) ? At : /* @__PURE__ */ new Set([$t.id]), Ut = O(Ft);
      M(Ut);
      const jt = /* @__PURE__ */ new Map(), Xe = new Set(l.filter((Yt) => !Yt.locked).map((Yt) => Yt.id));
      for (const Yt of l) {
        if (Yt.locked) continue;
        const ee = Yt.parentId !== void 0 && Ut.has(Yt.parentId) && Xe.has(Yt.parentId);
        (Ut.has(Yt.id) || ee) && jt.set(Yt.id, Yt);
      }
      for (const Yt of l) {
        if (Yt.type !== "frame" || Yt.locked || !Ut.has(Yt.id)) continue;
        const ee = Nt(Yt);
        for (const Jt of l) {
          if (Jt.id === Yt.id || Jt.locked || jt.has(Jt.id)) continue;
          const ue = fe(Jt);
          ue.x >= ee.minX && ue.x <= ee.maxX && ue.y >= ee.minY && ue.y <= ee.maxY && jt.set(Jt.id, Jt);
        }
      }
      if (jt.size === 0) return;
      X(), S({ kind: "move", startX: dt.x, startY: dt.y, origin: jt, editOnReleaseId: Xt });
      return;
    }
    Y.shiftKey || M(/* @__PURE__ */ new Set()), S({
      kind: "marquee",
      startX: dt.x,
      startY: dt.y,
      curX: dt.x,
      curY: dt.y,
      screenStartX: Y.clientX,
      screenStartY: Y.clientY
    });
  }, onResizeHandleDown: (Y, W, Q) => {
    W.locked || (Y.stopPropagation(), r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY }), X(), S({ kind: "resize", id: W.id, handle: Q, start: W }));
  }, onRotateHandleDown: (Y, W) => {
    if (Y.stopPropagation(), W.locked) return;
    r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY });
    const Q = A(Y.clientX, Y.clientY), et = fe(W);
    X(), S({
      kind: "rotate",
      id: W.id,
      startAngle: Math.atan2(Q.y - et.y, Q.x - et.x),
      startRotation: W.rotation ?? 0
    });
  }, onSelectionRotateHandleDown: (Y) => {
    Y.stopPropagation(), Y.cancelable && Y.preventDefault();
    const W = s.current, Q = [...p.current].filter((bt) => W.some((Dt) => Dt.id === bt && !Dt.locked)), et = $a(W, new Set(Q));
    if (!et) return;
    r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY });
    try {
      Y.currentTarget.setPointerCapture(Y.pointerId);
    } catch {
    }
    const zt = A(Y.clientX, Y.clientY);
    X(), S({ kind: "rotate-selection", ids: Q, pivot: et, startAngle: Math.atan2(zt.y - et.y, zt.x - et.x), start: W });
  }, onConnectHandleDown: (Y, W) => {
    Y.stopPropagation(), r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY });
    const Q = A(Y.clientX, Y.clientY);
    S({ kind: "connect", fromId: W.id, toX: Q.x, toY: Q.y, hoverId: null });
  }, onBendHandleDown: (Y, W) => {
    Y.stopPropagation(), !W.locked && (r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY }), X(), S({ kind: "bend", id: W.id }));
  }, onOrthogonalSegmentHandleDown: (Y, W, Q) => {
    Y.stopPropagation(), r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY }), !W.locked && (X(), S({ kind: "orthogonal-segment", id: W.id, segmentIndex: Q }));
  }, onArrowEndpointDown: (Y, W, Q) => {
    Y.stopPropagation(), !W.locked && (r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY }), X(), S({ kind: "arrow-endpoint", id: W.id, endpoint: Q, hoverId: null }));
  } };
}
function Zu({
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
  Kt(() => {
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
            const S = r(f.clientX, f.clientY), M = w.points[w.points.length - 1], X = M && Math.hypot(S.x - M.x, S.y - M.y) > 1e-9 ? [...w.points, S] : w.points, N = X.length >= 3 ? o.current.filter((F) => !F.locked && Kc(fe(F), X)).map((F) => F.id) : [], I = w.additive ? w.baseSelection : [];
            y(d(/* @__PURE__ */ new Set([...I, ...N]))), m(N.length > 0 ? `${N.length}개 올가미 선택됨` : "올가미 안에 선택할 항목이 없습니다");
          }
          u({ kind: "none" });
          return;
        }
        if (w.kind === "erasing") {
          if (f.type === "pointerup") {
            const S = r(f.clientX, f.clientY);
            i((M) => so(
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
          const M = o.current.find((K) => K.id === w.fromId);
          if (u({ kind: "none" }), !M) return;
          const X = { x: w.toX, y: w.toY }, N = fe(M);
          if (!w.hoverId && Math.hypot(X.x - N.x, X.y - N.y) < 30) return;
          const I = [];
          let F = w.hoverId, O = null;
          if (!F) {
            const K = uo(
              M,
              { x: X.x - Math.abs(M.w) / 2, y: X.y - Math.abs(M.h) / 2 },
              l()
            );
            I.push(K), O = K, F = K.id;
          }
          const A = br(M.id, F, l());
          I.push(A), x((K) => [...K, ...I]), O ? (y(/* @__PURE__ */ new Set([O.id])), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (z) => {
            z();
          })(() => a(O.type === "image" ? null : O.id)), m("개체 생성 및 연결됨")) : (y(/* @__PURE__ */ new Set([A.id])), typeof requestAnimationFrame == "function" ? requestAnimationFrame(() => a(A.id)) : a(A.id), m("연결 생성됨"));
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
            const N = Qt(X);
            return { ...X, x: N.minX, y: N.minY, w: N.maxX - N.minX, h: N.maxY - N.minY };
          })), v(), y(/* @__PURE__ */ new Set([w.id])), b("select"), u({ kind: "none" });
          return;
        }
        if ((w.kind === "move" || w.kind === "resize" || w.kind === "rotate" || w.kind === "rotate-selection" || w.kind === "orthogonal-segment" || w.kind === "arrow-endpoint") && v(), w.kind === "move" && w.editOnReleaseId && f.type === "pointerup") {
          const S = r(f.clientX, f.clientY);
          Math.hypot(S.x - w.startX, S.y - w.startY) * n.current.z <= ol && a(w.editOnReleaseId);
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
function ho() {
  return typeof navigator > "u" ? !1 : /iPad|iPhone|iPod/.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
}
function no(t) {
  let e = [];
  if (!ho() && typeof t.getCoalescedEvents == "function")
    try {
      e = t.getCoalescedEvents();
    } catch {
    }
  return [...e, t].filter((n) => Number.isFinite(n.clientX) && Number.isFinite(n.clientY));
}
function Ju({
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
  Kt(() => {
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
        const I = Math.min(rl, Math.max(nl, c.startZoom * (S / c.startDist))), F = c.camX + (c.startMidX - N.left) / c.startZoom, O = c.camY + (c.startMidY - N.top) / c.startZoom;
        a({ x: F - (M - N.left) / I, y: O - (X - N.top) / I, z: I });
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
        const k = no(h).map((M) => v(M.clientX, M.clientY)), C = [{ x: c.lastX, y: c.lastY }, ...k];
        s((M) => {
          let X = M;
          for (let N = 1; N < C.length; N++)
            X = so(X, C[N - 1], C[N], c.radius, l.z, c);
          return X;
        });
        const S = k.at(-1);
        S && (p(S), u({ ...c, lastX: S.x, lastY: S.y }));
        return;
      }
      if (c.kind === "connect") {
        const k = i.current, C = new Map(k.map((M) => [M.id, M])), S = [...k].reverse().find((M) => M.id !== c.fromId && lr.includes(M.type) && bn(M, g.x, g.y, l.z, C, k));
        u({ ...c, toX: g.x, toY: g.y, hoverId: (S == null ? void 0 : S.id) ?? null });
        return;
      }
      if (c.kind === "bend") {
        const k = i.current, C = k.find((A) => A.id === c.id);
        if (!C) return;
        const S = xe(C, new Map(k.map((A) => [A.id, A])), k), M = S.end.x - S.start.x, X = S.end.y - S.start.y, N = Math.hypot(M, X) || 1, I = (S.start.x + S.end.x) / 2, F = (S.start.y + S.end.y) / 2, O = (g.x - I) * (-X / N) + (g.y - F) * (M / N);
        s((A) => A.map((K) => K.id === c.id ? { ...K, bend: O } : K));
        return;
      }
      if (c.kind === "orthogonal-segment") {
        const k = i.current, C = k.find((O) => O.id === c.id);
        if (!C) return;
        const S = xe(C, new Map(k.map((O) => [O.id, O])), k), M = S.routing === "orthogonal" ? S.pathPoints : void 0;
        if (!M || M.length < 2) return;
        const X = M[c.segmentIndex], N = M[c.segmentIndex + 1];
        if (!X || !N) return;
        const I = X.x === N.x ? g.x : g.y, F = yc(M, c.segmentIndex, I);
        s((O) => O.map((A) => A.id === c.id ? { ...A, routing: "orthogonal", orthogonalVariant: void 0, orthogonalWaypoints: F.slice(1, -1).map((K) => ({ x: K.x, y: K.y })) } : A));
        return;
      }
      if (c.kind === "arrow-endpoint") {
        const k = i.current, C = k.find((F) => F.id === c.id);
        if (!C) return;
        const S = new Map(k.map((F) => [F.id, F])), M = xe(C, S, k), X = c.endpoint === "start" ? M.end : M.start, N = [...k].reverse().find((F) => F.id !== C.id && lr.includes(F.type) && bn(F, g.x, g.y, l.z, S, k)), I = N ? rn(N, X.x, X.y) : { x: g.x, y: g.y };
        u({ ...c, hoverId: (N == null ? void 0 : N.id) ?? null }), s((F) => F.map((O) => {
          if (O.id !== C.id) return O;
          const A = c.endpoint === "start" ? I : X, K = c.endpoint === "end" ? I : X;
          return {
            ...O,
            x: A.x,
            y: A.y,
            w: K.x - A.x,
            h: K.y - A.y,
            fromId: c.endpoint === "start" ? N == null ? void 0 : N.id : O.fromId,
            toId: c.endpoint === "end" ? N == null ? void 0 : N.id : O.toId
          };
        }));
        return;
      }
      if (c.kind === "marquee") {
        u({ ...c, curX: g.x, curY: g.y });
        const k = Math.min(c.startX, g.x), C = Math.max(c.startX, g.x), S = Math.min(c.startY, g.y), M = Math.max(c.startY, g.y), X = Math.min(c.screenStartX, h.clientX), N = Math.max(c.screenStartX, h.clientX), I = Math.min(c.screenStartY, h.clientY), F = Math.max(c.screenStartY, h.clientY), O = /* @__PURE__ */ new Map();
        (w = e.current) == null || w.querySelectorAll("[data-canvas-shape-id]").forEach((K) => {
          const z = K.dataset.canvasShapeId;
          z && O.set(z, K.getBoundingClientRect());
        });
        const A = i.current.filter((K) => {
          if (K.locked) return !1;
          const z = O.get(K.id);
          if (z)
            return z.right >= X && z.left <= N && z.bottom >= I && z.top <= F;
          const tt = Nt(K);
          return tt.maxX >= k && tt.minX <= C && tt.maxY >= S && tt.minY <= M;
        }).map((K) => K.id);
        y(d(new Set(A)));
        return;
      }
      if (c.kind === "lasso") {
        const k = 2 / Math.max(l.z, 0.1);
        let C = c.points;
        for (const S of no(h)) {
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
            let I = 1 / 0, F = 1 / 0, O = -1 / 0, A = -1 / 0;
            return S.forEach((K) => {
              const z = Nt({ ...K, x: K.x + k, y: K.y + C });
              I = Math.min(I, z.minX), F = Math.min(F, z.minY), O = Math.max(O, z.maxX), A = Math.max(A, z.maxY);
            }), { minX: I, minY: F, maxX: O, maxY: A };
          })(), X = i.current.filter((I) => !S.has(I.id)), N = Zc(M, X, l.z);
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
            points: (I = N.points) == null ? void 0 : I.map(([F, O]) => [F + k, O + C]),
            ...N.type === "arrow" && N.orthogonalWaypoints ? { orthogonalWaypoints: N.orthogonalWaypoints.map((F) => ({ x: F.x + k, y: F.y + C })) } : {}
          } : X;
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
        const k = i.current.find((X) => X.id === c.id);
        if (!k) return;
        const C = fe(k), S = Math.atan2(g.y - C.y, g.x - C.x);
        let M = c.startRotation + (S - c.startAngle);
        h.shiftKey && (M = Math.round(M / (Math.PI / 12)) * (Math.PI / 12)), s((X) => X.map((N) => N.id === c.id ? { ...N, rotation: M } : N));
        return;
      }
      if (c.kind === "rotate-selection") {
        const { pivot: k } = c;
        let C = Math.atan2(g.y - k.y, g.x - k.x) - c.startAngle;
        h.shiftKey && (C = Math.round(C / (Math.PI / 12)) * (Math.PI / 12));
        const S = new Set(c.ids), M = new Map(to(c.start, S, C, k).filter((X, N) => X !== c.start[N]).map((X) => [X.id, X]));
        s((X) => X.map((N) => M.get(N.id) ?? N));
        return;
      }
      if (c.kind === "resize") {
        const { start: k, handle: C } = c, S = sr(k, g.x, g.y);
        s((M) => M.map((X) => {
          if (X.id !== k.id) return X;
          let { x: N, y: I, w: F, h: O } = k;
          if (C.includes("e") && (F = Math.max(20, S.x - k.x)), C.includes("s") && (O = Math.max(20, S.y - k.y)), C.includes("w")) {
            const A = k.x + k.w;
            N = Math.min(S.x, A - 20), F = A - N;
          }
          if (C.includes("n")) {
            const A = k.y + k.h;
            I = Math.min(S.y, A - 20), O = A - I;
          }
          return { ...X, x: N, y: I, w: F, h: O, manualSize: X.type === "text" ? !0 : X.manualSize };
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
function Qu(t) {
  Ju(t), Zu(t);
}
const td = Math.PI * 2;
function On(t, e) {
  return Math.hypot(t[0] - e[0], t[1] - e[1]);
}
function ed(t) {
  let e = 0;
  for (let n = 1; n < t.length; n++) e += On(t[n - 1], t[n]);
  return e;
}
function fo(t, e, n) {
  const r = n[0] - e[0], o = n[1] - e[1], i = r * r + o * o;
  if (i === 0) return On(t, e);
  const a = Math.max(0, Math.min(1, ((t[0] - e[0]) * r + (t[1] - e[1]) * o) / i));
  return Math.hypot(t[0] - (e[0] + a * r), t[1] - (e[1] + a * o));
}
function ro(t, e) {
  if (t.length < 3) return [...t];
  let n = 0, r = 0;
  for (let a = 1; a < t.length - 1; a++) {
    const s = fo(t[a], t[0], t[t.length - 1]);
    s > n && (n = s, r = a);
  }
  if (n <= e) return [t[0], t[t.length - 1]];
  const o = ro(t.slice(0, r + 1), e), i = ro(t.slice(r), e);
  return [...o.slice(0, -1), ...i];
}
function Si(t, e) {
  let n = 0;
  for (const r of t) {
    let o = 1 / 0;
    for (let i = 0; i < e.length; i++)
      o = Math.min(o, fo(r, e[i], e[(i + 1) % e.length]));
    n += o;
  }
  return n / t.length;
}
function Kr(t, e) {
  const n = [];
  for (let r = 0; r < t.length; r++) {
    const o = t[r], i = t[(r + 1) % t.length], a = Math.max(1, Math.ceil(On(o, i) / e));
    for (let s = 0; s < a; s++) {
      const p = s / a;
      n.push([o[0] + (i[0] - o[0]) * p, o[1] + (i[1] - o[1]) * p]);
    }
  }
  return n.push([t[0][0], t[0][1]]), n;
}
function $i(t, e, n, r, o) {
  const i = [];
  for (let a = 0; a <= o; a++) {
    const s = a / o * td;
    i.push([t + n * Math.cos(s), e + r * Math.sin(s)]);
  }
  return i;
}
function nd(t, e = 24) {
  const n = [];
  for (const S of t) {
    const M = n[n.length - 1];
    (!M || On(M, S) > 0.01) && n.push(S);
  }
  if (n.length < 2) return null;
  let r = 1 / 0, o = 1 / 0, i = -1 / 0, a = -1 / 0;
  for (const [S, M] of n)
    r = Math.min(r, S), o = Math.min(o, M), i = Math.max(i, S), a = Math.max(a, M);
  const s = i - r, p = a - o, m = Math.hypot(s, p);
  if (m < e) return null;
  const u = n[0], y = n[n.length - 1], d = ed(n), v = On(u, y);
  if (v >= m * 0.8 && Math.max(...n.map((M) => fo(M, u, y))) <= Math.max(3, v * 0.07) && d <= v * 1.15)
    return { kind: "line", points: [[u[0], u[1]], [y[0], y[1]]] };
  if (v > Math.max(m * 0.25, 12) || n.length < 8) return null;
  const x = (r + i) / 2, b = (o + a) / 2, h = Math.max(s / 2, 1), c = Math.max(p / 2, 1);
  let l = 0;
  for (const [S, M] of n) {
    const X = Math.hypot((S - x) / h, (M - b) / c);
    l += Math.abs(X - 1) * Math.min(h, c);
  }
  l /= n.length;
  const g = [...n.slice(0, -1), u], f = ro(g, m * 0.09).slice(0, -1), w = f.length, k = w >= 3 ? Si(n, f) : 1 / 0, C = Math.max(2, m / 60);
  if (w >= 3 && w <= 6 && k < l * 0.8 && k <= m * 0.05) {
    if (w === 4) {
      const S = [[r, o], [i, o], [i, a], [r, a]];
      return Si(n, S) <= m * 0.06 ? { kind: "rectangle", points: Kr(S, C) } : { kind: "rectangle", points: Kr(f, C) };
    }
    return { kind: w === 3 ? "triangle" : "polygon", points: Kr(f, C) };
  }
  if (l <= Math.min(h, c) * 0.18 + 2) {
    const S = Math.abs(h - c) <= Math.max(h, c) * 0.15, M = (h + c) / 2;
    return S ? { kind: "circle", points: $i(x, b, M, M, 72) } : { kind: "ellipse", points: $i(x, b, h, c, 72) };
  }
  return null;
}
const rd = 550, od = 6, id = 28;
function ad(t) {
  const e = pt(t);
  e.current = t;
  const n = pt([]), r = pt([]), o = pt(null), i = pt(null), a = pt(null), s = pt(null), p = Ie(() => {
    const m = () => {
      s.current !== null && clearTimeout(s.current), s.current = null;
    }, u = () => {
      var k;
      s.current = null;
      const c = e.current, l = a.current, g = c.activeDrawRef.current;
      if (!c.holdToShape || !l || l.snapped || (g == null ? void 0 : g.id) !== l.shapeId || !g.points) return;
      v(), x();
      const f = Math.max(c.cameraRef.current.z, 0.1), w = nd(g.points, id / f);
      if (w) {
        if (l.snapped = !0, g.pressures && g.pressures.length > 0) {
          const C = g.pressures.reduce((S, M) => S + M, 0) / g.pressures.length;
          g.pressures = w.points.map(() => C);
        }
        g.points = w.points, d(), (k = c.onShapeRecognized) == null || k.call(c, w.kind);
      }
    }, y = (c, l) => {
      const g = a.current;
      !e.current.holdToShape || !g || g.snapped || g.anchor && Math.hypot(c - g.anchor.x, l - g.anchor.y) <= od || (g.anchor = { x: c, y: l }, m(), s.current = setTimeout(u, rd));
    }, d = () => {
      const c = e.current;
      fr(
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
      (l == null ? void 0 : l.id) === ((w = a.current) == null ? void 0 : w.shapeId) && (l != null && l.points) && ki(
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
            if (ho()) return;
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
            for (const w of no(c)) {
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
            ki(
              w.points,
              [[k.x, k.y]],
              f.cameraRef.current.z,
              w.type === "draw" ? w.inkStyle : void 0,
              w.pressures,
              [Number.NaN]
            );
          }
          f.pendingDrawsRef.current.push(Uu(w)), f.activeDrawRef.current = null, f.pointers.current.delete(g.pointerId), f.interactionRef.current.kind === "drawing" && f.applyInteraction({ kind: "none" }), d();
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
  return Kt(() => {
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
function sd({ containerRef: t, penModeRef: e, toolRef: n }) {
  Kt(() => {
    const r = t.current;
    if (!r) return;
    const o = r.ownerDocument, i = o.defaultView, a = /* @__PURE__ */ new Set(), s = (u) => {
      const y = Array.from(u.changedTouches), d = u.type !== "touchstart" && y.some((l) => a.has(l.identifier));
      if (u.type !== "touchstart")
        for (const l of y) a.delete(l.identifier);
      if (u.type === "touchcancel") return;
      const v = u.target instanceof Element ? u.target : null;
      if (v != null && v.closest("button, input, textarea, select, a, [data-canvas-inspector], [data-canvas-pen-palette]")) return;
      const x = n.current, b = x === "draw" || x === "highlighter" || x === "eraser", h = y.some((l) => l.touchType === "stylus"), c = u.type === "touchstart" && ho() && x !== "note" && x !== "text" && !(v != null && v.closest('[contenteditable="true"]')) && y.some((l) => {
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
const cd = {
  line: "직선",
  circle: "원",
  ellipse: "타원",
  triangle: "삼각형",
  rectangle: "사각형",
  polygon: "다각형"
};
function ld({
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
  setEraserPos: X,
  setGuides: N,
  setAnnouncement: I,
  applyInteraction: F,
  selectNow: O,
  beginHistory: A,
  endHistory: K,
  cancelHistory: z,
  commit: tt,
  onToolChange: ft,
  expandToGroups: mt,
  toPage: ut,
  createId: rt,
  liveStrokeCanvasRef: xt,
  activeDrawRef: ct,
  pendingDrawsRef: B,
  queuedDrawIdsRef: D,
  commitDrawBatch: R,
  setIsPenMode: G
}) {
  sd({ containerRef: t, penModeRef: m, toolRef: p });
  const it = ad({
    containerRef: t,
    pointers: n,
    interactionRef: r,
    cameraRef: i,
    toPage: ut,
    applyInteraction: F,
    liveStrokeCanvasRef: xt,
    activeDrawRef: ct,
    pendingDrawsRef: B,
    queuedDrawIdsRef: D,
    commitDrawBatch: R,
    holdToShape: h,
    onShapeRecognized: (P) => I(`도형으로 바꿈: ${cd[P]}`)
  }), E = qu({
    drawing: it,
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
    selectNow: O,
    beginHistory: A,
    cancelHistory: z,
    commit: tt,
    onToolChange: ft,
    expandToGroups: mt,
    toPage: ut,
    createId: rt,
    liveStrokeCanvasRef: xt,
    activeDrawRef: ct,
    pendingDrawsRef: B,
    setIsPenMode: G
  });
  return Qu({
    objectSnapEnabled: c,
    drawing: it,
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
    selectNow: O,
    endHistory: K,
    commit: tt,
    onToolChange: ft,
    expandToGroups: mt,
    toPage: ut,
    createId: rt
  }), E;
}
function ud(t) {
  Au(t);
  const e = Ie(() => ({
    get current() {
      return t.toolRef.current === "highlighter" ? "draw" : t.toolRef.current;
    },
    set current(n) {
      t.toolRef.current = n;
    }
  }), [t.toolRef]);
  return Ku({ ...t, toolRef: e }), ld(t);
}
function dd({
  isDarkMode: t,
  tool: e,
  isSpaceDown: n,
  interaction: r,
  zoom: o
}) {
  const i = n || r.kind === "pan" ? "grabbing" : e === "hand" ? "grab" : e === "draw" || e === "lasso" ? "crosshair" : e === "eraser" ? "cell" : e === "select" ? "default" : "crosshair", a = t ? st.gridDark : st.gridLight, s = 40 * o;
  return { cursor: i, gridColor: a, gridSize: s, strokeColorOf: (m) => m.strokeColor ? An(m) : m.color ? Pt[m.color].border : t ? "var(--canvas-slate-200)" : st.ink };
}
const en = { width: 180, height: 120 };
function hd({ shapes: t, camera: e, isDarkMode: n, viewSize: r, onCenter: o }) {
  const i = pt(null), a = pt(!1), s = (c) => {
    const l = Nt(c);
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
  }, u = fc(p, m, en), y = (c) => {
    const l = i.current;
    if (!l) return null;
    const g = l.getBoundingClientRect(), f = g.width > 0 ? en.width / g.width : 1, w = g.height > 0 ? en.height / g.height : 1;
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
      style: { right: 12, bottom: 12, width: en.width, height: en.height },
      onPointerDown: d,
      onPointerMove: v,
      onPointerUp: x,
      onClick: (c) => c.stopPropagation(),
      children: /* @__PURE__ */ H("svg", { width: en.width, height: en.height, className: "block", children: [
        t.map((c) => {
          const l = s(c), g = u.toMinimap(l), f = c.color ? Pt[c.color].bg : st.marqueeFill;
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
            stroke: st.blue,
            strokeWidth: 1.2
          }
        )
      ] })
    }
  );
}
const pe = 180, an = 24, de = 24, je = 56;
function he(t, e, n, r, o, i, a) {
  return { id: t, type: "frame", x: n, y: r, w: o, h: i, text: e, ...a ? { color: a } : {} };
}
function Re(t, e, n, r, o = "yellow", i = pe) {
  return { id: t, type: "note", x: n, y: r, w: i, h: i, color: o, text: e };
}
function fd() {
  const t = de * 2 + pe * 3 + an * 2, e = je + 64;
  return [
    he("frame", "회의록", 0, 0, t, e + pe + de),
    { id: "title", type: "text", x: de, y: je, w: t - de * 2, h: 44, text: "회의 제목 · 날짜 · 참석자" },
    Re("agenda", "안건", de, e, "yellow"),
    Re("decisions", "결정", de + pe + an, e, "green"),
    Re("actions", "할 일", de + (pe + an) * 2, e, "blue")
  ];
}
function md() {
  const t = ["월", "화", "수", "목", "금", "토", "일"], o = de * 2 + 160 * t.length + 16 * (t.length - 1), i = je + 48 + 12 + 160 + de, a = [he("frame", "주간 계획", 0, 0, o, i)];
  return t.forEach((s, p) => {
    const m = de + p * 176;
    a.push({ id: `day-${p}`, type: "rect", x: m, y: je, w: 160, h: 48, color: p >= 5 ? "pink" : "grey", text: s }), a.push(Re(`plan-${p}`, "", m, je + 48 + 12, "yellow", 160));
  }), a;
}
function pd() {
  const t = pe + de * 2 + 80, e = je + (pe + an) * 2 + de + 40, n = 40, r = (t - pe) / 2;
  return [
    he("todo", "할 일", 0, 0, t, e),
    he("doing", "진행 중", t + n, 0, t, e),
    he("done", "완료", (t + n) * 2, 0, t, e),
    Re("todo-1", "예: 자료 조사", r, je, "yellow"),
    Re("todo-2", "예: 초안 쓰기", r, je + pe + an, "yellow")
  ];
}
function xd() {
  return [
    he("strengths", "강점 (S)", 0, 0, 400, 320, "green"),
    he("weaknesses", "약점 (W)", 424, 0, 400, 320, "red"),
    he("opportunities", "기회 (O)", 0, 344, 400, 320, "blue"),
    he("threats", "위협 (T)", 424, 344, 400, 320, "peach")
  ];
}
function gd() {
  return [
    he("keep", "Keep · 계속할 것", 0, 0, 360, 480, "green"),
    he("problem", "Problem · 문제", 392, 0, 360, 480, "red"),
    he("try", "Try · 시도할 것", 392 * 2, 0, 360, 480, "blue")
  ];
}
function vd() {
  const i = [
    ["idea-1", 320, -130],
    ["idea-2", 320, 130],
    ["idea-3", -320, -130],
    ["idea-4", -320, 130]
  ], a = [
    { id: "topic", type: "rect", x: -200 / 2, y: -80 / 2, w: 200, h: 80, color: "purple", text: "주제" }
  ];
  return i.forEach(([s, p, m], u) => {
    a.push(Re(s, `생각 ${u + 1}`, p - 140 / 2, m - 140 / 2, "yellow", 140)), a.push(br("topic", s, `link-${u + 1}`));
  }), a;
}
const Id = [
  { id: "meeting", name: "회의록", description: "안건 · 결정 · 할 일 메모가 있는 회의 기록판", build: fd },
  { id: "weekly", name: "주간 계획", description: "월요일부터 일요일까지 요일별 칸", build: md },
  { id: "kanban", name: "칸반", description: "할 일 · 진행 중 · 완료 세 칸", build: pd },
  { id: "swot", name: "SWOT", description: "강점 · 약점 · 기회 · 위협 2×2", build: xd },
  { id: "kpt", name: "회고 (KPT)", description: "Keep · Problem · Try 세 칸", build: gd },
  { id: "mindmap", name: "마인드맵", description: "가운데 주제와 생각 네 개", build: vd }
], yd = 50, Ci = 5;
function zd(t, e = "yellow") {
  return t.replace(/\r\n?/g, `
`).split(`
`).map((r) => r.trim()).filter((r) => r.length > 0).slice(0, yd).map((r, o) => Re(
    `line-${o}`,
    r,
    o % Ci * (pe + an),
    Math.floor(o / Ci) * (pe + an),
    e
  ));
}
const tr = { minRows: 1, maxRows: 20, minCols: 1, maxCols: 10 }, Ii = 160, zi = 48;
function Xi(t, e, n) {
  return Number.isNaN(t) ? e : Math.min(n, Math.max(e, Math.round(t)));
}
function Xd(t, e) {
  const n = Xi(t, tr.minRows, tr.maxRows), r = Xi(e, tr.minCols, tr.maxCols), o = [];
  for (let i = 0; i < n; i += 1)
    for (let a = 0; a < r; a += 1)
      o.push({
        id: `cell-${i}-${a}`,
        type: "rect",
        x: a * Ii,
        y: i * zi,
        w: Ii,
        h: zi,
        groupId: "table",
        color: i === 0 ? "blue" : "grey",
        text: i === 0 ? `제목 ${a + 1}` : ""
      });
  return o;
}
if (typeof document < "u" && !document.querySelector("style[data-invoicex-canvas]")) {
  const t = document.createElement("style");
  t.setAttribute("data-invoicex-canvas", ""), t.textContent = pc, document.head.appendChild(t);
}
const _e = 0.1, ke = 4, Yi = ["note", "card", "text", "rect", "ellipse", "triangle", "diamond", "hexagon", "star", "frame", "arrow"];
function La(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function Ni(t, e, n) {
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
        return La(r);
    }
  });
}
function Br(t, e, n) {
  return t.map((r) => e.has(r.id) && r.type === "draw" && !r.locked ? { ...r, ...n } : r);
}
function bd(t, e) {
  const n = Math.min(...t.map((s) => s.x)), r = Math.min(...t.map((s) => s.y)), o = Math.max(...t.map((s) => s.x + s.w)), i = Math.max(...t.map((s) => s.y + s.h)), a = Math.max(1, e.split(`
`).length);
  return { x: n, y: r, w: Math.max(120, o - n), h: Math.max(44, Math.min(i - r, a * 40)) };
}
function er(t = "s") {
  return `${t}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}
const Yd = ws(function({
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
  onShowGridChange: X,
  showMinimap: N,
  onShowMinimapChange: I,
  currentUserName: F
}, O) {
  var Io, zo, Xo, Yo, No;
  const {
    drawInkStyle: A,
    objectSnapEnabled: K,
    showGrid: z,
    minimapEnabled: tt,
    eraserSettings: ft,
    holdToShape: mt,
    selectInkStyle: ut,
    selectObjectSnap: rt,
    selectMinimap: xt,
    selectEraserSettings: ct,
    selectHoldToShape: B
  } = ou({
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
    editorRef: R,
    setLocalShapes: G,
    controlled: it,
    shapes: E,
    setShapes: P,
    camera: j,
    setCamera: Y,
    cameraRef: W,
    selected: Q,
    selectedRef: et,
    editingId: zt,
    setEditingId: bt,
    editingIdRef: Dt,
    interaction: It,
    interactionRef: dt,
    applyInteraction: At,
    isSpaceDown: Wt,
    setIsSpaceDown: St,
    guides: $t,
    setGuides: te,
    announcement: le,
    setAnnouncement: q,
    showInspectorPalette: Z,
    setShowInspectorPalette: Ct,
    eraserPos: Xt,
    setEraserPos: Ft,
    isPenMode: Ut,
    setIsPenMode: jt,
    penModeRef: Xe,
    setActiveColor: Yt,
    activeColorRef: ee,
    drawColor: Jt,
    setDrawColor: ue,
    drawColorRef: Le,
    drawCustomColorRef: Te,
    drawCustomColor: ge,
    setDrawCustomColor: Ye,
    drawStrokeWidth: ne,
    setDrawStrokeWidth: Ue,
    installedFontFamilies: sn,
    pointers: ve,
    past: Ne,
    future: Sn,
    selectNow: Gt,
    commit: Ot,
    deleteSelection: L,
    beginHistory: ot,
    endHistory: wt,
    cancelHistory: re,
    toPage: me,
    viewportCentre: Pe,
    expandToGroups: Ge,
    toolRef: _n,
    shapesRef: yt,
    liveStrokeCanvasRef: V,
    activeDrawRef: nt,
    pendingDrawsRef: at,
    queuedDrawIdsRef: gt,
    commitDrawBatch: oe,
    applyRemoteChanges: ye
  } = hu({
    boardIdentity: e,
    tool: r,
    activeColor: o,
    defaultActiveColor: i,
    onActiveColorChange: a,
    controlledShapes: v,
    onShapesChange: x,
    onDirty: u,
    defaultDrawStrokeWidth: s
  }), cn = J.useRef(s);
  J.useEffect(() => {
    s === void 0 || cn.current === s || (cn.current = s, Ue(s));
  }, [s, Ue]);
  const De = J.useRef(p);
  De.current = p, J.useEffect(() => {
    var T;
    (T = De.current) == null || T.call(De, ne);
  }, [ne]);
  const $n = J.useRef(null), [ln, Fe] = J.useState(!1), [un, Cn] = J.useState(""), [Ve, be] = J.useState(-1), In = J.useRef(null), kt = J.useMemo(() => Xu(E, un), [E, un]);
  J.useEffect(() => {
    var T;
    ln && ((T = In.current) == null || T.focus());
  }, [ln]);
  const Tt = () => {
    var U;
    const T = (U = D.current) == null ? void 0 : U.getBoundingClientRect();
    return { width: (T == null ? void 0 : T.width) ?? 0, height: (T == null ? void 0 : T.height) ?? 0 };
  }, qe = J.useCallback((T, U) => {
    if (U.length === 0) return;
    const _ = (T % U.length + U.length) % U.length;
    be(_);
    const lt = U[_];
    Gt(/* @__PURE__ */ new Set([lt]));
    const vt = yt.current.find((Yn) => Yn.id === lt);
    if (!vt) return;
    const { width: Et, height: _t } = Tt();
    if (Et <= 0 || _t <= 0) return;
    const Mt = Nt(vt), Ht = Math.min(
      1,
      W.current.z,
      Math.max(_e, Math.min(Et / (Mt.maxX - Mt.minX + 160), _t / (Mt.maxY - Mt.minY + 160)))
    );
    Y(Wr(
      { x: (Mt.minX + Mt.maxX) / 2, y: (Mt.minY + Mt.maxY) / 2 },
      Et,
      _t,
      Ht
    )), q(`${lt}로 이동`);
  }, [W, Gt, q, Y, yt]), Wn = J.useCallback((T) => {
    qe(Ve + T, kt);
  }, [Ve, kt, qe]), mo = J.useCallback(() => {
    var T;
    Fe(!1), (T = D.current) == null || T.focus();
  }, [D]), kr = J.useCallback(() => {
    const T = En(yt.current), { width: U, height: _ } = Tt();
    !T || U <= 0 || _ <= 0 || Y(yn(T, U, _, _e, ke));
  }, [Y, yt]), Mr = J.useCallback(() => {
    const T = et.current, U = En(yt.current.filter((vt) => T.has(vt.id))), { width: _, height: lt } = Tt();
    !U || _ <= 0 || lt <= 0 || Y(yn(U, _, lt, _e, ke));
  }, [et, Y, yt]), Sr = J.useCallback(() => {
    const { width: T, height: U } = Tt(), _ = W.current, lt = _.x + T / 2 / _.z, vt = _.y + U / 2 / _.z;
    Y({ x: lt - T / 2 / ke, y: vt - U / 2 / ke, z: ke });
  }, [W, Y]), Ta = J.useCallback((T) => {
    const U = et.current, _ = yt.current, { width: lt, height: vt } = Tt();
    if (_.length === 0 || lt <= 0 || vt <= 0) return;
    const Et = yn(En(_), lt, vt, _e, ke).z, _t = En(_.filter((Yn) => U.has(Yn.id))), Mt = _t ? yn(_t, lt, vt, _e, ke).z : null, Ht = mc(W.current.z, Et, Mt, T);
    Ht && (Ht === "all" ? kr() : Ht === "selection" ? Mr() : Sr());
  }, [W, kr, Mr, et, yt, Sr]), Da = J.useCallback((T) => {
    const U = yt.current.find((Et) => Et.id === T), { width: _, height: lt } = Tt();
    if (!U || _ <= 0 || lt <= 0) return;
    const vt = Nt(U);
    zu(vt, W.current, _, lt) || Y(Wr(
      { x: (vt.minX + vt.maxX) / 2, y: (vt.minY + vt.maxY) / 2 },
      _,
      lt,
      W.current.z
    ));
  }, [W, Y, yt]), Fa = J.useCallback((T) => {
    const { width: U, height: _ } = Tt();
    U <= 0 || _ <= 0 || Y(Wr(T, U, _, W.current.z));
  }, [W, Y]), po = J.useRef(void 0);
  po.current = {
    openFind: () => {
      be(-1), Fe(!0);
    },
    fitAll: kr,
    fitSelection: Mr,
    zoomMax: Sr,
    smartZoom: Ta,
    revealShape: Da
  };
  const [Vt, xo] = J.useState(!1), [Hn, go] = J.useState(0), Ee = J.useRef(!1), dn = J.useRef(0), Ze = J.useRef(null), ie = J.useRef({
    frames: [],
    restoreCamera: { x: -400, y: -300, z: 1 }
  }), we = J.useRef(f);
  we.current = f;
  const vo = 72, hn = J.useCallback((T) => {
    var lt;
    const U = yt.current.find((vt) => vt.id === T), _ = (lt = D.current) == null ? void 0 : lt.getBoundingClientRect();
    !U || !_ || _.width <= 0 || _.height <= vo || Y(Xa(Nt(U), _.width, _.height - vo, _e, ke, 24));
  }, [D, Y, yt]), Je = J.useCallback((T) => {
    const U = ie.current.frames;
    if (U.length === 0) return;
    const _ = Math.max(0, Math.min(U.length - 1, T));
    dn.current = _, go(_), hn(U[_].id), q(`${_ + 1} / ${U.length} ${U[_].name}`.trim());
  }, [hn, q]), fn = J.useCallback((T) => {
    Je(dn.current + T);
  }, [Je]), Oa = J.useCallback((T) => {
    var lt, vt;
    const U = eo(yt.current);
    if (U.length === 0) {
      q("발표할 프레임이 없습니다");
      return;
    }
    let _ = 0;
    if (T) {
      const Et = U.findIndex((_t) => _t.id === T);
      Et >= 0 && (_ = Et);
    }
    if (Ee.current) {
      ie.current.frames = U, Je(_);
      return;
    }
    ie.current.frames = U, ie.current.restoreCamera = { ...W.current }, Gt(/* @__PURE__ */ new Set()), bt(null), Fe(!1), Ee.current = !0, xo(!0), (lt = we.current) == null || lt.call(we, !0), Je(_), (vt = D.current) == null || vt.focus();
  }, [W, D, Je, Gt, q, bt, yt]), zn = J.useCallback(() => {
    var T, U;
    Ee.current && (Ze.current = null, Ee.current = !1, xo(!1), Y(ie.current.restoreCamera), (T = we.current) == null || T.call(we, !1), q("발표를 끝냈습니다"), (U = D.current) == null || U.focus());
  }, [D, q, Y]);
  J.useEffect(() => {
    var vt;
    if (!Ee.current) return;
    const T = eo(E);
    if (T.length === 0) {
      zn();
      return;
    }
    const U = (vt = ie.current.frames[dn.current]) == null ? void 0 : vt.id;
    ie.current.frames = T;
    const _ = T.findIndex((Et) => Et.id === U), lt = _ >= 0 ? _ : Math.min(dn.current, T.length - 1);
    dn.current = lt, go(lt), hn(T[lt].id);
  }, [hn, E, zn]), J.useEffect(() => () => {
    var T;
    Ee.current && (Ee.current = !1, (T = we.current) == null || T.call(we, !1));
  }, []);
  const Aa = J.useCallback(() => Ee.current, []), yo = J.useRef(void 0);
  yo.current = {
    next: () => fn(1),
    previous: () => fn(-1),
    first: () => Je(0),
    last: () => Je(ie.current.frames.length - 1),
    end: zn
  }, J.useEffect(() => {
    if (!Vt) return;
    const T = () => {
      const lt = ie.current.frames[dn.current];
      lt && hn(lt.id);
    }, U = D.current, _ = typeof ResizeObserver < "u" && U ? new ResizeObserver(T) : null;
    return _ && U && _.observe(U), window.addEventListener("resize", T), document.addEventListener("fullscreenchange", T), () => {
      _ == null || _.disconnect(), window.removeEventListener("resize", T), document.removeEventListener("fullscreenchange", T);
    };
  }, [D, hn, Vt]);
  const Kn = J.useRef(/* @__PURE__ */ new Set()), _a = J.useCallback((T) => {
    if (T.pointerType === "touch") {
      if (Kn.current.add(T.pointerId), Kn.current.size > 1) {
        Ze.current = null;
        return;
      }
      Ze.current = { pointerId: T.pointerId, startX: T.clientX, startY: T.clientY };
      try {
        T.currentTarget.setPointerCapture(T.pointerId);
      } catch {
      }
    }
  }, []), Wa = J.useCallback((T) => {
    Kn.current.delete(T.pointerId);
    const U = Ze.current;
    if (!U || U.pointerId !== T.pointerId) return;
    Ze.current = null;
    const _ = T.clientX - U.startX, lt = T.clientY - U.startY;
    Math.abs(_) > 60 && Math.abs(_) > Math.abs(lt) && fn(_ < 0 ? 1 : -1);
  }, [fn]), Ha = J.useCallback((T) => {
    var U;
    Kn.current.delete(T.pointerId), ((U = Ze.current) == null ? void 0 : U.pointerId) === T.pointerId && (Ze.current = null);
  }, []);
  Ce(() => {
    const T = V.current, U = D.current;
    if (!T || !U) return;
    const _ = () => {
      const vt = Gu(T, U.clientWidth, U.clientHeight, window.devicePixelRatio || 1), Et = new Set(E.map((_t) => _t.id));
      at.current = at.current.filter((_t) => !Et.has(_t.id));
      for (const _t of Et) gt.current.delete(_t);
      fr(T, at.current, nt.current, W.current, vt);
    };
    if (_(), typeof ResizeObserver > "u")
      return window.addEventListener("resize", _), () => window.removeEventListener("resize", _);
    const lt = new ResizeObserver(_);
    return lt.observe(U), window.addEventListener("resize", _), () => {
      lt.disconnect(), window.removeEventListener("resize", _);
    };
  }, [nt, j, W, D, V, at, gt, E]);
  const $r = Eu({
    containerRef: D,
    shapesRef: yt,
    clipboardRef: $n,
    selectedRef: et,
    commit: Ot,
    deleteSelection: L,
    selectNow: Gt,
    setAnnouncement: q,
    createId: er,
    viewportCentre: Pe
  }), {
    inspectorSelection: Bn,
    inspectorShape: Xn,
    hoveredShapeId: Ka,
    onContainerPointerMove: Ba,
    onContainerPointerLeave: ja
  } = fu({
    containerRef: D,
    camera: j,
    interactionRef: dt,
    toolRef: _n,
    pointers: ve,
    shapesRef: yt,
    setCamera: Y,
    minZoom: _e,
    maxZoom: ke,
    shapes: E,
    selected: Q,
    editingId: zt,
    textualTypes: Yi,
    onZoomChange: y,
    onSelectionChange: d,
    onLocalCursor: h,
    toPage: me
  }), [bo, Cr] = J.useState(!1);
  J.useEffect(() => {
    Xn || Cr(!1);
  }, [Xn]);
  const Ir = J.useCallback((T) => {
    const U = new Set(et.current);
    U.size !== 0 && Ot((_) => Ni(_, U, T));
  }, [Ot, et]), Ra = J.useCallback((T) => {
    Ue(T), Ir(T);
  }, [Ir]), Ua = J.useCallback((T) => {
    ue(T);
    const U = new Set(
      yt.current.filter((_) => _.type === "draw" && et.current.has(_.id)).map((_) => _.id)
    );
    U.size > 0 && Ot((_) => Br(_, U, { color: T, strokeColor: void 0 }));
  }, [Ot, et, ue, yt]), Ga = J.useCallback((T) => {
    Ye(T);
    const U = new Set(
      yt.current.filter((_) => _.type === "draw" && et.current.has(_.id)).map((_) => _.id)
    );
    U.size > 0 && Ot((_) => Br(_, U, { strokeColor: T }));
  }, [Ot, et, Ye, yt]), [zr, wo] = J.useState(!1), Va = J.useCallback(async () => {
    if (!l || zr) return;
    const T = new Set(yt.current.filter((_) => _.type === "draw" && !_.locked && et.current.has(_.id)).map((_) => _.id));
    if (T.size === 0) return;
    const U = yt.current.filter((_) => T.has(_.id));
    wo(!0), q("손글씨 인식 중…");
    try {
      const _ = await Tn(() => ar(yt.current, T, !1));
      if (!_) {
        q("손글씨 이미지를 만들지 못했습니다");
        return;
      }
      const lt = (await l(_)).trim();
      if (!lt) {
        q("인식된 글자가 없습니다");
        return;
      }
      const vt = { id: er(), type: "text", ...bd(U, lt), text: lt };
      Ot((Et) => [...Et.filter((_t) => !T.has(_t.id)), vt]), Gt(/* @__PURE__ */ new Set([vt.id])), q("글자로 변환됨");
    } catch {
      q("손글씨를 인식하지 못했습니다");
    } finally {
      wo(!1);
    }
  }, [Ot, l, zr, Gt, et, q, yt]), [Xr, ko] = J.useState(!1), qa = J.useCallback(async () => {
    if (!g || Xr) return;
    const T = new Set(et.current);
    if (T.size !== 0) {
      ko(!0), q("이미지 만드는 중…");
      try {
        const U = await Tn(() => ar(yt.current, T, !1));
        if (!U) {
          q("이미지를 만들지 못했습니다");
          return;
        }
        await g(U), q("이미지로 저장했습니다");
      } catch {
        q("이미지를 저장하지 못했습니다");
      } finally {
        ko(!1);
      }
    }
  }, [g, Xr, et, q, yt]), Za = typeof navigator < "u" && typeof ((Io = navigator.clipboard) == null ? void 0 : Io.write) == "function" && typeof ClipboardItem < "u", Ja = J.useCallback(() => {
    const T = new Set(et.current);
    if (T.size === 0) return;
    const U = Tn(() => ar(yt.current, T, !1)).then((_) => {
      if (!_) throw new Error("No image");
      return _;
    });
    q("이미지 복사 중…"), navigator.clipboard.write([new ClipboardItem({ "image/png": U })]).then(() => q("이미지를 클립보드에 복사했습니다")).catch(() => q("이미지를 복사하지 못했습니다"));
  }, [et, q, yt]), jn = J.useCallback((T, U) => {
    const _ = et.current;
    if (_.size !== 1) return !1;
    const lt = [..._][0], vt = yt.current.find((Mt) => Mt.id === lt);
    if (!vt || vt.locked || !yr(vt.type)) return !1;
    const Et = T(yt.current, vt, er);
    return Ot((Mt) => [...Mt, ...Et.additions]), Gt(/* @__PURE__ */ new Set([Et.nodeId])), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (Mt) => {
      Mt();
    })(() => bt(Et.nodeId)), q(U), !0;
  }, [Ot, Gt, et, q, bt, yt]), Mo = J.useCallback(() => jn(Kl, "하위 가지 추가됨"), [jn]), So = J.useCallback(() => jn(Bl, "같은 단계 추가됨"), [jn]), {
    onPointerDown: Qa,
    onResizeHandleDown: ts,
    onRotateHandleDown: es,
    onSelectionRotateHandleDown: ns,
    onConnectHandleDown: rs,
    onBendHandleDown: os,
    onOrthogonalSegmentHandleDown: is,
    onArrowEndpointDown: as
  } = ud({
    ref: O,
    containerRef: D,
    viewActionsRef: po,
    editorRef: R,
    pointers: ve,
    interactionRef: dt,
    cameraRef: W,
    shapesRef: yt,
    toolRef: _n,
    penModeRef: Xe,
    activeColorRef: ee,
    drawColorRef: Le,
    drawCustomColorRef: Te,
    setDrawColor: ue,
    setActiveColor: Yt,
    drawStrokeWidth: ne,
    drawInkStyle: A,
    eraserSettings: ft,
    holdToShape: mt,
    objectSnapEnabled: K,
    setSelectedStrokeWidth: Ir,
    camera: j,
    shapes: E,
    selected: Q,
    isSpaceDown: Wt,
    setCamera: Y,
    setShapes: P,
    setEditingId: bt,
    setEraserPos: Ft,
    setGuides: te,
    setAnnouncement: q,
    applyInteraction: At,
    selectNow: Gt,
    selectionActions: $r,
    past: Ne,
    future: Sn,
    beginHistory: ot,
    endHistory: wt,
    cancelHistory: re,
    commit: Ot,
    deleteSelection: L,
    onDirty: u,
    onToolChange: m,
    controlled: it,
    isDarkMode: n,
    minZoom: _e,
    maxZoom: ke,
    textualTypes: Yi,
    selectedRef: et,
    editingIdRef: Dt,
    setIsSpaceDown: St,
    viewportCentre: Pe,
    setLocalShapes: G,
    expandToGroups: Ge,
    toPage: me,
    createId: er,
    addMindMapChild: Mo,
    addMindMapSibling: So,
    liveStrokeCanvasRef: V,
    activeDrawRef: nt,
    pendingDrawsRef: at,
    queuedDrawIdsRef: gt,
    commitDrawBatch: oe,
    setIsPenMode: jt,
    presentingRef: Ee,
    presentationActionsRef: yo,
    startPresentation: Oa,
    stopPresentation: zn,
    isPresenting: Aa,
    applyRemoteChanges: ye
  }), { cursor: ss, gridColor: cs, gridSize: $o, strokeColorOf: ls } = dd({
    isDarkMode: n,
    tool: r === "highlighter" ? "draw" : r,
    isSpaceDown: Wt,
    interaction: It,
    zoom: j.z
  }), Yr = (T) => {
    const U = et.current, _ = Dt.current, lt = new Set(U);
    if (_ && lt.add(_), lt.size === 0) return;
    const vt = "strokeWidth" in T, Et = Object.keys(T).every((Mt) => Mt === "color" || Mt === "fillColor" || Mt === "strokeColor" || Mt === "strokeWidth");
    if (Bn.length > 0 && Bn.every((Mt) => Mt.type === "draw") && Et) {
      const Mt = "color" in T ? T.color : void 0, Ht = "strokeWidth" in T ? T.strokeWidth : void 0;
      Ot((Yn) => Br(Yn, lt, {
        ...Mt !== void 0 ? { color: Mt } : {},
        ...Ht !== void 0 ? { strokeWidth: Ht } : {},
        // An explicit `strokeColor: undefined` clears the wheel colour.
        ..."strokeColor" in T ? { strokeColor: T.strokeColor } : {}
      }));
      return;
    }
    if (vt) {
      const Mt = T.strokeWidth;
      if (Mt !== void 0 && Object.keys(T).length === 1) {
        Ot((Ht) => Ni(Ht, lt, Mt));
        return;
      }
    }
    Ot((Mt) => Mt.map((Ht) => {
      if (!lt.has(Ht.id) || Ht.locked) return Ht;
      if (!vt) return { ...Ht, ...T };
      switch (Ht.type) {
        case "arrow":
        case "frame":
        case "rect":
        case "ellipse":
        case "triangle":
        case "diamond":
        case "hexagon":
        case "star":
          return { ...Ht, ...T };
        case "note":
        case "card":
        case "text":
        case "image":
          return Ht;
        case "draw":
          return { ...Ht, ...T };
        default:
          return La(Ht);
      }
    }));
  }, {
    commitEditorHtml: us,
    applyFormat: ds,
    applyList: hs,
    onEditorKeyDown: fs,
    applyCustomFontFamily: ms
  } = nu({
    editorRef: R,
    editingId: zt,
    setShapes: P,
    setAnnouncement: q,
    onDirty: u,
    patchSelected: Yr
  }), { renderEditor: ps, renderShapeBody: xs } = tu({
    camera: j,
    editingId: zt,
    isDarkMode: n,
    editorRef: R,
    commitEditorHtml: us,
    onEditorKeyDown: fs,
    setShapes: P,
    onDirty: u,
    renderDiagram: c
  }), gs = It.kind === "marquee" ? It : null, vs = It.kind === "lasso" ? It : null, ys = J.useCallback(() => {
    var T;
    ve.current.clear(), nt.current = null, At({ kind: "none" }), fr(
      V.current,
      at.current,
      null,
      W.current,
      window.devicePixelRatio || 1
    ), jt(!1), m("select"), (T = D.current) == null || T.focus();
  }, [
    nt,
    At,
    W,
    D,
    V,
    m,
    at,
    ve,
    jt
  ]), { shapeById: Co, visiblePaintOrder: Nr } = eu({
    containerRef: D,
    shapesRef: yt,
    shapes: E,
    camera: j,
    selected: Q,
    editingId: zt,
    boardIdentity: e
  });
  return /* @__PURE__ */ H(
    "div",
    {
      ref: D,
      onPointerDown: Vt ? _a : Qa,
      onPointerUp: Vt ? Wa : void 0,
      onPointerCancel: Vt ? Ha : void 0,
      "data-canvas-presenting": Vt ? "true" : void 0,
      onPointerMove: Vt ? void 0 : Ba,
      onPointerLeave: Vt ? void 0 : ja,
      role: "application",
      "data-canvas-board-id": e,
      "data-canvas-active-tool": r,
      "data-canvas-pen-mode": Ut ? "true" : "false",
      "data-canvas-camera-x": j.x,
      "data-canvas-camera-y": j.y,
      "data-canvas-camera-z": j.z,
      "aria-label": "무한 캔버스. Tab으로 개체 이동, Enter로 편집, 방향키로 위치 조정.",
      tabIndex: 0,
      className: "invoicex-canvas absolute inset-0 overflow-hidden touch-none select-none focus:outline-none",
      style: {
        userSelect: "none",
        WebkitUserSelect: "none",
        WebkitTouchCallout: "none",
        cursor: ss,
        background: n ? st.canvasDark : st.canvasLight,
        backgroundImage: z ? `radial-gradient(${cs} 1px, transparent 1px)` : "none",
        backgroundSize: `${$o}px ${$o}px`,
        backgroundPosition: `${-j.x * j.z}px ${-j.y * j.z}px`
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
            children: le
          }
        ),
        /* @__PURE__ */ H("div", { className: "absolute inset-0", style: { isolation: "isolate", zIndex: 0 }, children: [
          /* @__PURE__ */ $(
            el,
            {
              visiblePaintOrder: Nr,
              selected: Q,
              shapeById: Co,
              allShapes: yt.current,
              camera: j,
              interaction: It,
              eraserPos: Xt,
              eraserRadius: co[ft.size],
              guides: K ? $t : [],
              marquee: gs,
              lasso: vs,
              strokeColorOf: ls
            }
          ),
          /* @__PURE__ */ $("canvas", { style: { zIndex: Nr.length + 1 }, ref: V, "aria-hidden": "true", "data-canvas-live-strokes": "true", className: "absolute inset-0 w-full h-full pointer-events-none" }),
          /* @__PURE__ */ $(
            kl,
            {
              visiblePaintOrder: Nr,
              selected: Q,
              editingId: zt,
              camera: j,
              shapeById: Co,
              allShapes: yt.current,
              peerCursors: b,
              hoveredShapeId: Ka,
              dotsEnabled: r === "select" && It.kind === "none",
              isDarkMode: n,
              renderEditor: ps,
              renderShapeBody: xs,
              setEditingId: bt,
              onBendHandleDown: os,
              onOrthogonalSegmentHandleDown: is,
              onResizeHandleDown: ts,
              onRotateHandleDown: es,
              onSelectionRotateHandleDown: ns,
              onConnectHandleDown: rs,
              onArrowEndpointDown: as
            }
          )
        ] }),
        !Vt && Xn && (bo || !!zt) && r !== "draw" && r !== "highlighter" && r !== "eraser" && /* @__PURE__ */ $(
          Nl,
          {
            shape: Xn,
            selection: Bn,
            selectionActions: $r,
            shapes: E,
            camera: j,
            canvasSize: { width: ((zo = D.current) == null ? void 0 : zo.clientWidth) ?? 380, height: ((Xo = D.current) == null ? void 0 : Xo.clientHeight) ?? 190 },
            isDarkMode: n,
            editing: !!zt,
            showPalette: Z,
            installedFontFamilies: sn,
            setShowPalette: Ct,
            setActiveColor: Yt,
            patchSelected: Yr,
            applyFormat: ds,
            applyList: hs,
            applyCustomFontFamily: ms,
            onClose: () => Cr(!1)
          }
        ),
        !Vt && Xn && !bo && !zt && It.kind === "none" && r !== "draw" && r !== "highlighter" && r !== "eraser" && /* @__PURE__ */ $(
          Zl,
          {
            selection: Bn,
            selectionActions: $r,
            onConvertInk: l ? Va : void 0,
            convertingInk: zr,
            onSaveImage: g ? qa : void 0,
            savingImage: Xr,
            onCopyImage: Za ? Ja : void 0,
            addMindMapChild: Mo,
            addMindMapSibling: So,
            currentUserName: F,
            camera: j,
            canvasSize: { width: ((Yo = D.current) == null ? void 0 : Yo.clientWidth) ?? 380, height: ((No = D.current) == null ? void 0 : No.clientHeight) ?? 190 },
            isDarkMode: n,
            setActiveColor: Yt,
            patchSelected: Yr,
            onOpenInspector: () => Cr(!0)
          }
        ),
        !Vt && Ut && /* @__PURE__ */ $(Jl, { isDarkMode: n, onExit: ys }),
        !Vt && /* @__PURE__ */ $(
          Fl,
          {
            tool: r,
            activeColor: Jt,
            customColor: ge,
            onSelectCustomColor: Ga,
            drawStrokeWidth: ne,
            drawInkStyle: A,
            objectSnapEnabled: K,
            onSelectInkStyle: ut,
            onSelectObjectSnap: rt,
            isDarkMode: n,
            onSelectColor: Ua,
            onSelectStrokeWidth: Ra,
            onSelectTool: m,
            eraserSettings: ft,
            onSelectEraserSettings: ct,
            holdToShape: mt,
            onSelectHoldToShape: B
          }
        ),
        ln && !Vt && /* @__PURE__ */ H(
          "div",
          {
            "data-canvas-find": "true",
            className: `absolute z-40 top-3 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 rounded-xl border shadow-lg backdrop-blur-sm ${n ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-300 text-slate-800"}`,
            onPointerDown: (T) => T.stopPropagation(),
            onClick: (T) => T.stopPropagation(),
            children: [
              /* @__PURE__ */ $(
                "input",
                {
                  ref: In,
                  "data-canvas-find-input": "true",
                  type: "text",
                  value: un,
                  onChange: (T) => {
                    Cn(T.target.value), be(-1);
                  },
                  onKeyDown: (T) => {
                    T.key === "Enter" ? (T.preventDefault(), Wn(T.shiftKey ? -1 : 1)) : T.key === "Escape" && (T.preventDefault(), mo());
                  },
                  placeholder: "찾기",
                  "aria-label": "캔버스에서 찾기",
                  className: `w-56 bg-transparent outline-none text-sm ${n ? "placeholder-slate-500" : "placeholder-slate-400"}`
                }
              ),
              /* @__PURE__ */ $("span", { "data-canvas-find-count": "true", className: "text-xs opacity-60 tabular-nums min-w-8 text-center", children: kt.length === 0 ? "0/0" : `${Math.min(Ve + 1, kt.length)}/${kt.length}` }),
              /* @__PURE__ */ $(
                "button",
                {
                  type: "button",
                  onClick: mo,
                  "aria-label": "찾기 닫기",
                  className: "w-6 h-6 rounded text-sm opacity-60 hover:opacity-100",
                  children: "×"
                }
              )
            ]
          }
        ),
        !Vt && /* @__PURE__ */ H("div", { className: "absolute z-30 right-3 bottom-3 flex flex-col items-end gap-1.5", children: [
          tt && E.length > 0 && /* @__PURE__ */ $(
            hd,
            {
              shapes: E,
              camera: j,
              isDarkMode: n,
              onCenter: Fa,
              viewSize: Tt()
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
        Vt && ie.current.frames.length > 0 && /* @__PURE__ */ H(
          "div",
          {
            role: "toolbar",
            "aria-label": "발표 조작",
            "data-canvas-presentation-controls": "true",
            className: `absolute z-50 bottom-4 flex items-center gap-1 px-2 py-1.5 rounded-xl border shadow-xl backdrop-blur-md ${n ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-300 text-slate-800"}`,
            style: { left: "50%", transform: "translateX(-50%)", maxWidth: "calc(100% - 24px)" },
            onPointerDown: (T) => T.stopPropagation(),
            onClick: (T) => T.stopPropagation(),
            children: [
              [
                { label: "이전 프레임", title: "이전 (← · PageUp · Shift+Space)", Icon: oc, off: Hn === 0, run: () => fn(-1) },
                { label: "다음 프레임", title: "다음 (→ · Space · PageDown)", Icon: ic, off: Hn === ie.current.frames.length - 1, run: () => fn(1) }
              ].map(({ label: T, title: U, Icon: _, off: lt, run: vt }, Et) => {
                var _t;
                return /* @__PURE__ */ H(J.Fragment, { children: [
                  Et === 1 && /* @__PURE__ */ H("span", { className: "px-1 text-sm font-semibold tabular-nums whitespace-nowrap", style: { overflow: "hidden", textOverflow: "ellipsis", maxWidth: "40vw" }, children: [
                    Hn + 1,
                    " / ",
                    ie.current.frames.length,
                    /* @__PURE__ */ H("span", { className: "opacity-70", children: [
                      " ",
                      ((_t = ie.current.frames[Hn]) == null ? void 0 : _t.name) ?? ""
                    ] })
                  ] }),
                  /* @__PURE__ */ $(
                    "button",
                    {
                      type: "button",
                      "aria-label": T,
                      title: U,
                      "aria-disabled": lt,
                      className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${n ? "hover:bg-slate-800" : "hover:bg-slate-100"}`,
                      style: lt ? { opacity: 0.35 } : void 0,
                      onClick: () => {
                        lt || vt();
                      },
                      children: /* @__PURE__ */ $(_, { className: "w-4 h-4" })
                    }
                  )
                ] }, T);
              }),
              /* @__PURE__ */ $(
                "button",
                {
                  type: "button",
                  "aria-label": "발표 끝내기",
                  title: "끝내기 (Esc)",
                  className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${n ? "hover:bg-slate-800" : "hover:bg-slate-100"}`,
                  onClick: zn,
                  children: /* @__PURE__ */ $(Bi, { className: "w-4 h-4" })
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
  Pt as CANVAS_COLORS,
  pr as CANVAS_COLOR_KEYS,
  Se as CANVAS_FONTS,
  Id as CANVAS_TEMPLATES,
  Yd as InfiniteCanvas,
  yd as MAX_NOTES_FROM_LINES,
  hc as SHAPE_TOOLS,
  tr as TABLE_LIMITS,
  ir as applyCanvasChanges,
  Br as applySelectedDrawStyle,
  Ni as applySelectedStrokeWidth,
  $d as diagramTemplate,
  Cd as diffCanvasShapes,
  Sl as getInspectorGroups,
  bd as inkTextBox,
  lo as isDiagramShape,
  lu as isEmptyCanvasChanges,
  zd as notesFromLines,
  Xd as tableShapes
};
