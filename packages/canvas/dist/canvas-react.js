import { jsxs as A, Fragment as Bt, jsx as S } from "react/jsx-runtime";
import Q, { useRef as yt, useState as vt, useLayoutEffect as ge, useEffect as Wt, useMemo as ze, useCallback as Ot, useImperativeHandle as Ns, forwardRef as Ys } from "react";
import { Minus as Ai, Plus as Wi, ChevronDown as Ps, AlignLeft as Hi, AlignCenter as Ki, AlignRight as Bi, List as Es, ListOrdered as Ts, Bold as Ls, Italic as Ds, Underline as Fs, Group as ji, Ungroup as Os, Clipboard as _s, Copy as Zr, Lock as Ri, Trash2 as Ui, ChevronsUp as As, ArrowUp as Gi, ArrowDown as Vi, ChevronsDown as Ws, ClipboardPaste as Hs, RotateCcw as Ks, RotateCw as qi, Undo2 as Bs, GripVertical as js, PenTool as Zi, Highlighter as Rs, Eraser as Us, Lasso as Gs, Settings2 as Vs, Spline as qs, X as ho, AlignCenterVertical as Ji, AlignStartVertical as Zs, AlignEndVertical as Js, AlignStartHorizontal as Qs, AlignCenterHorizontal as tc, AlignEndHorizontal as ec, AlignHorizontalSpaceAround as nc, AlignVerticalSpaceAround as rc, Link as oc, Tag as ic, ThumbsUp as ac, MessageSquare as sc, LockOpen as Ho, MoreHorizontal as Ko, Workflow as cc, Rows as lc, ScanText as uc, ImageDown as dc, ClipboardCopy as hc, MousePointer2 as fc, ChevronLeft as pc, ChevronRight as mc } from "lucide-react";
import { k as Qi, l as gr, r as fo, a as Et, v as xc, d as Ie, s as gc, b as vr, f as oe, t as Bo, j as vc, n as yc, e as We, p as bc, C as wc, S as kc, m as Mc, q as Sc } from "./navigation-CH8x9xx7.js";
const $c = '.invoicex-canvas{position:relative;width:100%;height:100%;min-height:240px;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;outline:none;--canvas-slate-50: #f8fafc;--canvas-slate-100: #f1f5f9;--canvas-slate-200: #e2e8f0;--canvas-slate-300: #cbd5e1;--canvas-slate-400: #94a3b8;--canvas-slate-500: #64748b;--canvas-slate-600: #475569;--canvas-slate-700: #334155;--canvas-slate-800: #1e293b;--canvas-slate-900: #0f172a;--canvas-slate-950: #020617;--canvas-blue-50: #eff6ff;--canvas-blue-500: #3b82f6;--canvas-blue-600: #2563eb;--canvas-white: #fff;--canvas-slate-900-95: rgba(15,23,42,.95);--canvas-slate-900-90: rgba(15,23,42,.9);--canvas-slate-950-60: rgba(2,6,23,.6);--canvas-slate-950-70: rgba(2,6,23,.7);--canvas-white-95: rgba(255,255,255,.95);--canvas-white-90: rgba(255,255,255,.9);--canvas-white-10: rgba(255,255,255,.1);--canvas-blue-600-60: rgba(37,99,235,.6);--canvas-rose-500: #f43f5e;--canvas-rose-500-10: rgba(244,63,94,.1);--canvas-grid-dark: rgba(148,163,184,.16);--canvas-grid-light: rgba(100,116,139,.18);--canvas-shadow-sm: 0 1px 2px rgba(15,23,42,.12);--canvas-shadow-md: 0 4px 6px -1px rgba(15,23,42,.15);--canvas-shadow-lg: 0 10px 15px -3px rgba(15,23,42,.2);--canvas-shadow-xl: 0 20px 25px -5px rgba(15,23,42,.2), 0 8px 10px -6px rgba(15,23,42,.1)}.invoicex-canvas,.invoicex-canvas *,.invoicex-canvas *:before,.invoicex-canvas *:after{box-sizing:border-box}.invoicex-canvas *{-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}.invoicex-canvas input,.invoicex-canvas textarea,.invoicex-canvas [contenteditable=true],.invoicex-canvas [contenteditable=true] *{-webkit-user-select:text;user-select:text}.invoicex-canvas a{-webkit-touch-callout:initial}.invoicex-canvas .absolute{position:absolute}.invoicex-canvas .relative{position:relative}.invoicex-canvas .inset-0{top:0;right:0;bottom:0;left:0}.invoicex-canvas .top-0{top:0}.invoicex-canvas .top-4{top:1rem}.invoicex-canvas .left-0{left:0}.invoicex-canvas .left-1\\/2{left:50%}.invoicex-canvas .right-0{right:0}.invoicex-canvas .right-4{right:1rem}.invoicex-canvas .bottom-0{bottom:0}.invoicex-canvas .bottom-4{bottom:1rem}.invoicex-canvas .right-safe-4{right:max(1rem,env(safe-area-inset-right))}.invoicex-canvas .bottom-safe-4{bottom:max(1rem,env(safe-area-inset-bottom))}.invoicex-canvas .w-full{width:100%}.invoicex-canvas .h-full{height:100%}.invoicex-canvas .w-px{width:1px}.invoicex-canvas .h-px{height:1px}.invoicex-canvas .w-5{width:1.25rem}.invoicex-canvas .h-5{height:1.25rem}.invoicex-canvas .w-6{width:1.5rem}.invoicex-canvas .w-3{width:.75rem}.invoicex-canvas .h-3{height:.75rem}.invoicex-canvas .min-w-8{min-width:2rem}.invoicex-canvas .min-w-9{min-width:2.25rem}.invoicex-canvas .w-56{width:14rem}.invoicex-canvas .w-64{width:16rem}.invoicex-canvas .min-w-6{min-width:1.5rem}.invoicex-canvas .max-h-48{max-height:12rem}.invoicex-canvas .w-7{width:1.75rem}.invoicex-canvas .min-h-11{min-height:2.75rem}.invoicex-canvas .w-24{width:6rem}.invoicex-canvas .flex{display:flex}.invoicex-canvas .inline-flex{display:inline-flex}.invoicex-canvas .flex-1{flex:1 1 0%}.invoicex-canvas .flex-col{flex-direction:column}.invoicex-canvas .flex-wrap{flex-wrap:wrap}.invoicex-canvas .items-center{align-items:center}.invoicex-canvas .items-end{align-items:flex-end}.invoicex-canvas .justify-center{justify-content:center}.invoicex-canvas .justify-between{justify-content:space-between}.invoicex-canvas .gap-0\\.5{gap:.125rem}.invoicex-canvas .gap-1{gap:.25rem}.invoicex-canvas .gap-1\\.5{gap:.375rem}.invoicex-canvas .gap-2{gap:.5rem}.invoicex-canvas .block{display:block}.invoicex-canvas .hidden{display:none}.invoicex-canvas .p-1{padding:.25rem}.invoicex-canvas .p-0\\.5{padding:.125rem}.invoicex-canvas .p-2{padding:.5rem}.invoicex-canvas .p-2\\.5{padding:.625rem}.invoicex-canvas .p-3{padding:.75rem}.invoicex-canvas .p-4{padding:1rem}.invoicex-canvas .px-1{padding-left:.25rem;padding-right:.25rem}.invoicex-canvas .px-1\\.5{padding-left:.375rem;padding-right:.375rem}.invoicex-canvas .px-2{padding-left:.5rem;padding-right:.5rem}.invoicex-canvas .px-2\\.5{padding-left:.625rem;padding-right:.625rem}.invoicex-canvas .px-3{padding-left:.75rem;padding-right:.75rem}.invoicex-canvas .px-3\\.5{padding-left:.875rem;padding-right:.875rem}.invoicex-canvas .py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.invoicex-canvas .py-1{padding-top:.25rem;padding-bottom:.25rem}.invoicex-canvas .py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.invoicex-canvas .py-2{padding-top:.5rem;padding-bottom:.5rem}.invoicex-canvas .pt-1\\.5{padding-top:.375rem}.invoicex-canvas .pt-2{padding-top:.5rem}.invoicex-canvas .pl-2{padding-left:.5rem}.invoicex-canvas .pr-2{padding-right:.5rem}.invoicex-canvas .pr-7{padding-right:1.75rem}.invoicex-canvas .mt-0\\.5{margin-top:.125rem}.invoicex-canvas .mt-1{margin-top:.25rem}.invoicex-canvas .mt-2{margin-top:.5rem}.invoicex-canvas .mb-2{margin-bottom:.5rem}.invoicex-canvas .mr-1{margin-right:.25rem}.invoicex-canvas .right-1\\.5{right:.375rem}.invoicex-canvas .top-10{top:2.5rem}.invoicex-canvas .overflow-hidden{overflow:hidden}.invoicex-canvas .overflow-y-auto{overflow-y:auto}.invoicex-canvas .overflow-visible{overflow:visible}.invoicex-canvas .overflow-x-auto{overflow-x:auto}.invoicex-canvas .whitespace-nowrap{white-space:nowrap}.invoicex-canvas .whitespace-pre-wrap{white-space:pre-wrap}.invoicex-canvas .break-words{overflow-wrap:break-word}.invoicex-canvas .touch-none{touch-action:none}.invoicex-canvas .select-none{user-select:none;-webkit-user-select:none}.invoicex-canvas .pointer-events-none{pointer-events:none}.invoicex-canvas .cursor-pointer{cursor:pointer}.invoicex-canvas .origin-top-left{transform-origin:top left}.invoicex-canvas .-translate-x-1\\/2{transform:translate(-50%)}.invoicex-canvas .object-contain{object-fit:contain}.invoicex-canvas .outline-none{outline:none}.invoicex-canvas .opacity-0{opacity:0}.invoicex-canvas .opacity-40{opacity:.4}.invoicex-canvas .opacity-70{opacity:.7}.invoicex-canvas .opacity-60{opacity:.6}.invoicex-canvas .font-medium{font-weight:500}.invoicex-canvas .font-semibold{font-weight:600}.invoicex-canvas .font-bold{font-weight:700}.invoicex-canvas .uppercase{text-transform:uppercase}.invoicex-canvas .tracking-widest{letter-spacing:.1em}.invoicex-canvas .tracking-wide{letter-spacing:.025em}.invoicex-canvas .text-center{text-align:center}.invoicex-canvas .tabular-nums{font-variant-numeric:tabular-nums}.invoicex-canvas .underline{text-decoration:underline}.invoicex-canvas .italic{font-style:italic}.invoicex-canvas .text-white{color:var(--canvas-white)}.invoicex-canvas .text-slate-100{color:var(--canvas-slate-100)}.invoicex-canvas .text-slate-200{color:var(--canvas-slate-200)}.invoicex-canvas .text-slate-300{color:var(--canvas-slate-300)}.invoicex-canvas .text-slate-400{color:var(--canvas-slate-400)}.invoicex-canvas .text-slate-500{color:var(--canvas-slate-500)}.invoicex-canvas .text-slate-700{color:var(--canvas-slate-700)}.invoicex-canvas .text-slate-800{color:var(--canvas-slate-800)}.invoicex-canvas .text-slate-900{color:var(--canvas-slate-900)}.invoicex-canvas .text-xs{font-size:.75rem;line-height:1rem}.invoicex-canvas .text-sm{font-size:.875rem;line-height:1.25rem}.invoicex-canvas .text-base{font-size:1rem;line-height:1.5rem}.invoicex-canvas .text-\\[10px\\]{font-size:10px;line-height:1.1}.invoicex-canvas .text-\\[11px\\]{font-size:11px;line-height:1.25rem}.invoicex-canvas .bg-white{background-color:var(--canvas-white)}.invoicex-canvas .bg-transparent{background-color:transparent}.invoicex-canvas .bg-blue-600{background-color:var(--canvas-blue-600)}.invoicex-canvas .bg-blue-500{background-color:var(--canvas-blue-500)}.invoicex-canvas .bg-blue-50{background-color:var(--canvas-blue-50)}.invoicex-canvas .bg-slate-50{background-color:var(--canvas-slate-50)}.invoicex-canvas .bg-slate-900\\/95{background-color:var(--canvas-slate-900-95)}.invoicex-canvas .bg-slate-900\\/90{background-color:var(--canvas-slate-900-90)}.invoicex-canvas .bg-slate-950\\/60{background-color:var(--canvas-slate-950-60)}.invoicex-canvas .bg-slate-950\\/70{background-color:var(--canvas-slate-950-70)}.invoicex-canvas .bg-white\\/95{background-color:var(--canvas-white-95)}.invoicex-canvas .bg-white\\/90{background-color:var(--canvas-white-90)}.invoicex-canvas .bg-slate-200{background-color:var(--canvas-slate-200)}.invoicex-canvas .bg-slate-700{background-color:var(--canvas-slate-700)}.invoicex-canvas .bg-slate-800{background-color:var(--canvas-slate-800)}.invoicex-canvas .bg-slate-900{background-color:var(--canvas-slate-900)}.invoicex-canvas .bg-slate-950{background-color:var(--canvas-slate-950)}.invoicex-canvas .border{border-width:1px;border-style:solid}.invoicex-canvas .border-2{border-width:2px;border-style:solid}.invoicex-canvas .border-t{border-top-width:1px;border-top-style:solid}.invoicex-canvas .border-l{border-left-width:1px;border-left-style:solid}.invoicex-canvas .border-r{border-right-width:1px;border-right-style:solid}.invoicex-canvas .border-white\\/10{border-color:var(--canvas-white-10)}.invoicex-canvas .border-slate-200{border-color:var(--canvas-slate-200)}.invoicex-canvas .border-white{border-color:#fff}.invoicex-canvas .border-slate-100{border-color:var(--canvas-slate-100)}.invoicex-canvas .border-slate-300{border-color:var(--canvas-slate-300)}.invoicex-canvas .border-slate-600{border-color:var(--canvas-slate-600)}.invoicex-canvas .border-slate-700{border-color:var(--canvas-slate-700)}.invoicex-canvas .border-blue-600{border-color:var(--canvas-blue-600)}.invoicex-canvas .border-blue-600\\/60{border-color:var(--canvas-blue-600-60)}.invoicex-canvas .rounded{border-radius:.25rem}.invoicex-canvas .rounded-sm{border-radius:.125rem}.invoicex-canvas .rounded-md{border-radius:.375rem}.invoicex-canvas .rounded-lg{border-radius:.5rem}.invoicex-canvas .rounded-xl{border-radius:.75rem}.invoicex-canvas .rounded-2xl{border-radius:1rem}.invoicex-canvas .rounded-full{border-radius:9999px}.invoicex-canvas .shadow-sm{box-shadow:var(--canvas-shadow-sm)}.invoicex-canvas .shadow-md{box-shadow:var(--canvas-shadow-md)}.invoicex-canvas .shadow-lg{box-shadow:var(--canvas-shadow-lg)}.invoicex-canvas .shadow-xl{box-shadow:var(--canvas-shadow-xl)}.invoicex-canvas .z-20{z-index:20}.invoicex-canvas .z-30{z-index:30}.invoicex-canvas .z-40{z-index:40}.invoicex-canvas .z-50{z-index:50}.invoicex-canvas .top-3{top:.75rem}.invoicex-canvas .right-3{right:.75rem}.invoicex-canvas .bottom-3{bottom:.75rem}.invoicex-canvas .cursor-crosshair{cursor:crosshair}.invoicex-canvas .h-7{height:1.75rem}.invoicex-canvas .h-6{height:1.5rem}.invoicex-canvas .text-decoration-underline{text-decoration:underline}.invoicex-canvas .hover\\:bg-blue-500:hover{background-color:var(--canvas-blue-500)}.invoicex-canvas .hover\\:bg-blue-50:hover{background-color:var(--canvas-blue-50)}.invoicex-canvas .hover\\:opacity-100:hover{opacity:1}.invoicex-canvas .hover\\:bg-slate-800:hover:not(:disabled){background-color:var(--canvas-slate-800)}.invoicex-canvas .hover\\:bg-slate-100:hover:not(:disabled){background-color:var(--canvas-slate-100)}.invoicex-canvas .hover\\:bg-slate-50:hover{background-color:var(--canvas-slate-50)}.invoicex-canvas .text-rose-500{color:var(--canvas-rose-500)}.invoicex-canvas .hover\\:bg-rose-500\\/10:hover:not(:disabled){background-color:var(--canvas-rose-500-10)}.invoicex-canvas .disabled\\:opacity-30:disabled{opacity:.3}.invoicex-canvas .disabled\\:cursor-default:disabled{cursor:default}.invoicex-canvas .focus\\:outline-none:focus{outline:none}.invoicex-canvas .focus-visible\\:outline:focus-visible{outline-style:solid}.invoicex-canvas .focus-visible\\:outline-2:focus-visible{outline-width:2px}.invoicex-canvas .focus-visible\\:outline-offset-2:focus-visible{outline-offset:2px}.invoicex-canvas .focus-visible\\:outline-offset-1:focus-visible{outline-offset:1px}.invoicex-canvas .focus-visible\\:outline-blue-500:focus-visible{outline-color:var(--canvas-blue-500)}.invoicex-canvas .focus-visible\\:outline-blue-600:focus-visible{outline-color:var(--canvas-blue-600)}.invoicex-canvas .-inset-0\\.5{top:-.125rem;right:-.125rem;bottom:-.125rem;left:-.125rem}.invoicex-canvas .w-3\\.5{width:.875rem}.invoicex-canvas .h-3\\.5{height:.875rem}.invoicex-canvas .w-4{width:1rem}.invoicex-canvas .h-4{height:1rem}.invoicex-canvas .w-8{width:2rem}.invoicex-canvas .w-10{width:2.5rem}.invoicex-canvas .min-w-10{min-width:2.5rem}.invoicex-canvas .shrink-0{flex-shrink:0}.invoicex-canvas .h-8{height:2rem}.invoicex-canvas .h-10{height:2.5rem}.invoicex-canvas .w-44{width:11rem}.invoicex-canvas .min-w-20{min-width:5rem}.invoicex-canvas .max-w-\\[calc\\(100vw-2rem\\)\\]{max-width:calc(100vw - 2rem)}.invoicex-canvas .leading-none{line-height:1}.invoicex-canvas .appearance-none{-webkit-appearance:none;-moz-appearance:none;appearance:none}.invoicex-canvas .pointer-events-auto{pointer-events:auto}.invoicex-canvas .backdrop-blur-sm{-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.invoicex-canvas .backdrop-blur-md{-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}.invoicex-canvas .transition-all{transition-property:all;transition-duration:.15s}.invoicex-canvas .transition-transform{transition-property:transform;transition-duration:.15s}.invoicex-canvas .transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-duration:.15s}.invoicex-canvas .canvas-color-targets{display:flex;gap:3px;padding:3px;border-radius:8px;background:var(--canvas-slate-100)}.invoicex-canvas .canvas-color-targets button{min-width:48px;height:26px;padding:0 7px;border:0;border-radius:6px;background:transparent;color:var(--canvas-slate-600);font:600 11px/1 inherit;cursor:pointer}.invoicex-canvas .canvas-color-targets button:hover{background:var(--canvas-white);color:var(--canvas-slate-900)}.invoicex-canvas .canvas-color-targets button.is-active{background:var(--canvas-blue-600);color:var(--canvas-white)}.invoicex-canvas .canvas-color-presets{display:flex;flex-wrap:wrap;gap:6px;max-width:286px;padding:2px 1px}.invoicex-canvas .canvas-color-preset{width:20px;height:20px;border:1px solid;border-radius:999px;cursor:pointer}.invoicex-canvas .canvas-color-wheel-trigger{display:inline-flex;width:21px;height:21px;padding:3px;border-radius:999px;background:conic-gradient(from -30deg,#ff3b30,#fc0,#34c759,#00c7be,#007aff,#af52de,#ff2d55,#ff3b30);box-shadow:0 0 0 1px #0f172a24}.invoicex-canvas .canvas-color-wheel-trigger-dot{display:block;width:100%;height:100%;border:1.5px solid var(--canvas-white);border-radius:999px;box-shadow:inset 0 0 0 1px #0f172a29}.invoicex-canvas .canvas-color-preset:focus-visible,.invoicex-canvas .canvas-color-targets button:focus-visible,.invoicex-canvas .canvas-color-hex-input:focus-visible,.invoicex-canvas .canvas-color-wheel-hue:focus-visible,.invoicex-canvas .canvas-color-wheel-sv:focus-visible{outline:2px solid var(--canvas-blue-600);outline-offset:2px}.invoicex-canvas .canvas-color-wheel{display:grid;grid-template-columns:132px 132px;gap:8px;align-items:center}.invoicex-canvas .canvas-color-wheel-hue,.invoicex-canvas .canvas-color-wheel-sv{position:relative;width:132px;height:132px;border-radius:999px;touch-action:none;cursor:crosshair}.invoicex-canvas .canvas-color-wheel-hue{background:conic-gradient(red,#ff0,#0f0,#0ff,#00f,#f0f,red)}.invoicex-canvas .canvas-color-wheel-core{position:absolute;top:23px;right:23px;bottom:23px;left:23px;border:2px solid var(--canvas-white);border-radius:999px;box-shadow:inset 0 0 0 1px #0f172a38,0 1px 3px #0f172a2e}.invoicex-canvas .canvas-color-wheel-hue-marker,.invoicex-canvas .canvas-color-wheel-sv-marker{position:absolute;width:14px;height:14px;border:2px solid var(--canvas-white);border-radius:999px;box-shadow:0 0 0 1px #0f172ab8,0 1px 3px #0f172a47;transform:translate(-50%,-50%);pointer-events:none}.invoicex-canvas .canvas-color-wheel-sv{border-radius:8px;background-image:linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,transparent)}.invoicex-canvas .canvas-color-wheel-sv-marker{left:0;top:0}.invoicex-canvas .canvas-color-wheel-value{grid-column:1 / -1;display:flex;align-items:center;gap:7px;min-height:26px;color:var(--canvas-slate-500);font:700 11px/1 ui-monospace,monospace}.invoicex-canvas .canvas-color-wheel-preview{width:22px;height:22px;border:1px solid var(--canvas-slate-300);border-radius:6px}.invoicex-canvas .canvas-color-hex{grid-column:1 / -1;display:flex;align-items:center;gap:5px;height:30px;padding:0 8px;border:1px solid var(--canvas-slate-200);border-radius:7px;background:var(--canvas-white);color:var(--canvas-slate-500);font:700 11px/1 ui-monospace,monospace}.invoicex-canvas .canvas-color-hex-input{min-width:0;flex:1;height:26px;border:0;outline:0;background:transparent;color:var(--canvas-slate-800);font:inherit;letter-spacing:.08em}.invoicex-canvas .canvas-color-hex-input:focus-visible{outline-offset:-1px}.invoicex-canvas .bg-slate-100{background-color:var(--canvas-slate-100)}.invoicex-canvas .canvas-selection-action-buttons{min-width:0}.invoicex-canvas .canvas-selection-action-buttons>button{flex:0 0 auto}.invoicex-canvas .canvas-rich-text ul,.invoicex-canvas .canvas-rich-text ol{margin:0;padding-left:0;list-style:none}.invoicex-canvas [data-canvas-text-view] ul,.invoicex-canvas [data-canvas-text-view] ol,.invoicex-canvas [data-canvas-text-view] li{pointer-events:none}.invoicex-canvas [data-canvas-text-view] li a{pointer-events:auto}.invoicex-canvas .canvas-rich-text ul>li:before{content:"• "}.invoicex-canvas .canvas-rich-text ul[data-list-style=dash]>li:before{content:"– "}.invoicex-canvas .canvas-rich-text ol{counter-reset:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li{counter-increment:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li:before{content:counter(canvas-list-item) ". "}@media(max-width:400px){.invoicex-canvas .canvas-selection-actions{flex-direction:column;align-items:stretch;gap:.25rem}.invoicex-canvas .canvas-selection-label{padding-left:.25rem}.invoicex-canvas .canvas-selection-action-buttons{flex-wrap:nowrap;gap:.125rem;overflow-x:auto;scrollbar-width:none}.invoicex-canvas .canvas-selection-action-buttons::-webkit-scrollbar{display:none}}@media(max-width:360px){.invoicex-canvas .canvas-selection-action-buttons>button{width:1.75rem;height:1.75rem;flex-basis:1.75rem}}@media(prefers-reduced-motion:reduce){.invoicex-canvas,.invoicex-canvas *,.invoicex-canvas *:before,.invoicex-canvas *:after{scroll-behavior:auto!important;transition-duration:.01ms!important}}:where(.invoicex-canvas) button{border:0 solid;background-color:transparent;font-family:inherit;cursor:pointer}:where(.invoicex-canvas) .bg-current{background-color:currentColor}', st = Object.freeze({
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
}), ta = 12;
function Jr(t) {
  return t.map((e, n) => `${n === 0 ? "M" : "L"} ${e.x} ${e.y}`).join(" ");
}
function Vn(t, e, n) {
  return !(Math.min(t.x, n.x) > e.x || e.x > Math.max(t.x, n.x) || Math.min(t.y, n.y) > e.y || e.y > Math.max(t.y, n.y));
}
function qn(t, e, n) {
  return (e.y - t.y) * (n.x - e.x) - (e.x - t.x) * (n.y - e.y);
}
function Zn(t, e, n, r) {
  const i = qn(t, e, n), a = qn(t, e, r), s = qn(n, r, t), p = qn(n, r, e);
  return Math.abs(i) < 1e-6 && Vn(t, n, e) || Math.abs(a) < 1e-6 && Vn(t, r, e) || Math.abs(s) < 1e-6 && Vn(n, t, r) || Math.abs(p) < 1e-6 && Vn(n, e, r) ? !0 : i > 0 != a > 0 && s > 0 != p > 0;
}
function Cc(t, e, n) {
  const r = Math.min(t.x, e.x), o = Math.max(t.x, e.x), i = Math.min(t.y, e.y), a = Math.max(t.y, e.y);
  if (o < n.minX || r > n.maxX || a < n.minY || i > n.maxY) return !1;
  if (t.x >= n.minX && t.x <= n.maxX && t.y >= n.minY && t.y <= n.maxY || e.x >= n.minX && e.x <= n.maxX && e.y >= n.minY && e.y <= n.maxY) return !0;
  const s = { x: n.minX, y: n.minY }, p = { x: n.maxX, y: n.minY }, x = { x: n.maxX, y: n.maxY }, c = { x: n.minX, y: n.maxY };
  return Zn(t, e, s, p) || Zn(t, e, p, x) || Zn(t, e, x, c) || Zn(t, e, c, s);
}
function Ic(t, e) {
  for (let n = 1; n < t.length; n++)
    for (const r of e)
      if (Cc(t[n - 1], t[n], r)) return !0;
  return !1;
}
function Qr(t) {
  let e = 0;
  for (let n = 1; n < t.length; n++) e += Math.hypot(t[n].x - t[n - 1].x, t[n].y - t[n - 1].y);
  return e;
}
function po(t) {
  if (t.length === 0) return { x: 0, y: 0 };
  if (t.length === 1) return { x: t[0].x, y: t[0].y };
  const e = Qr(t);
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
function _n(t, e) {
  return Math.atan2(e.y - t.y, e.x - t.x);
}
function jo(t, e, n, r) {
  const o = /* @__PURE__ */ new Set([t, e]), i = Math.min(t, e), a = Math.max(t, e), s = ta * 1.2;
  for (const p of n) {
    const x = (r === "x" ? p.minX : p.minY) - s, c = (r === "x" ? p.maxX : p.maxY) + s, y = (u) => u >= i - s * 4 && u <= a + s * 4;
    y(x) && o.add(x), y(c) && o.add(c);
  }
  return [...o].sort((p, x) => Math.abs(p - t) - Math.abs(x - t));
}
function ea(t) {
  const e = [];
  for (const n of t) {
    const r = e[e.length - 1];
    (!r || r.x !== n.x || r.y !== n.y) && e.push(n);
  }
  return e;
}
function na(t) {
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
function Xc(t, e, n) {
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
  return na(r);
}
function zc(t, e, n) {
  const r = t[e], o = t[e + 1];
  if (!r || !o || !Number.isFinite(n) || r.x !== o.x && r.y !== o.y) return [...t];
  const i = r.x === o.x ? [r, { x: n, y: r.y }, { x: n, y: o.y }, o] : [r, { x: r.x, y: n }, { x: o.x, y: n }, o];
  return na([
    ...t.slice(0, e),
    ...i,
    ...t.slice(e + 2)
  ]);
}
function Dr(t, e) {
  const n = [], r = [];
  for (const i of t) {
    const a = ea(i);
    a.length < 2 || (Ic(a, e) ? r.push(a) : n.push(a));
  }
  const o = n.length > 0 ? n : r;
  return o.length === 0 ? [] : o.reduce((i, a) => Qr(a) < Qr(i) ? a : i);
}
function Ro(t) {
  for (let e = 1; e < t.length; e++) {
    if (t[e - 1].x !== t[e].x) return "x";
    if (t[e - 1].y !== t[e].y) return "y";
  }
}
function vn(t, e, n, r) {
  const o = Math.min(t, e), i = Math.max(t, e), a = Math.max(48, Math.abs(e - t) * 0.35, ta * 4);
  if (r === "x") {
    if (n === "e") return i + a;
    if (n === "w") return o - a;
  } else {
    if (n === "s") return i + a;
    if (n === "n") return o - a;
  }
  return t <= e ? o - a : i + a;
}
function Nc(t, e, n, r, o) {
  const i = (t.x + e.x) / 2, a = (t.y + e.y) / 2;
  if (n === "u") {
    if (r) {
      const p = vn(t.x, e.x, t.side, "x");
      return [t, { x: p, y: t.y }, { x: p, y: e.y }, e];
    }
    const s = vn(t.y, e.y, t.side, "y");
    return [t, { x: t.x, y: s }, { x: e.x, y: s }, e];
  }
  if (n === "zigzag") {
    if (r) {
      const x = vn(t.x, e.x, t.side, "x"), c = vn(t.y, e.y, t.side, "y");
      return o ? [t, { x, y: t.y }, { x, y: c }, { x: i, y: c }, { x: i, y: e.y }, e] : [t, { x, y: t.y }, { x, y: c }, { x: e.x, y: c }, e];
    }
    const s = vn(t.y, e.y, t.side, "y"), p = vn(t.x, e.x, t.side, "x");
    return o ? [t, { x: t.x, y: s }, { x: p, y: s }, { x: p, y: e.y }, e] : [t, { x: t.x, y: s }, { x: p, y: s }, { x: p, y: a }, { x: e.x, y: a }, e];
  }
  return [];
}
function ra(t, e, n = [], r = "elbow", o = []) {
  if (o.length > 0) return Xc(t, e, o);
  const i = t.side ?? (Math.abs(e.x - t.x) >= Math.abs(e.y - t.y) ? "e" : "s"), a = e.side ?? (i === "e" || i === "w" ? "w" : "n"), s = i === "e" || i === "w", p = a === "e" || a === "w", x = jo(t.x, e.x, n, "x"), c = jo(t.y, e.y, n, "y"), y = [];
  if (s && p) {
    const b = (t.x + e.x) / 2;
    t.y !== e.y && y.push([t, { x: b, y: t.y }, { x: b, y: e.y }, e]);
    for (const f of x) y.push([t, { x: f, y: t.y }, { x: f, y: e.y }, e]);
    for (const f of c) y.push([t, { x: t.x, y: f }, { x: e.x, y: f }, e]);
  } else if (!s && !p) {
    const b = (t.y + e.y) / 2;
    t.x !== e.x && y.push([t, { x: t.x, y: b }, { x: e.x, y: b }, e]);
    for (const f of c) y.push([t, { x: t.x, y: f }, { x: e.x, y: f }, e]);
    for (const f of x) y.push([t, { x: f, y: t.y }, { x: f, y: e.y }, e]);
  } else if (s) {
    y.push([t, { x: e.x, y: t.y }, e]);
    for (const b of c)
      y.push([t, { x: t.x, y: b }, { x: e.x, y: b }, e]), y.push([t, { x: t.x, y: b }, e]);
    for (const b of x) y.push([t, { x: b, y: t.y }, { x: b, y: e.y }, e]);
  } else {
    y.push([t, { x: t.x, y: e.y }, e]);
    for (const b of c)
      y.push([t, { x: t.x, y: b }, e]), y.push([t, { x: t.x, y: b }, { x: e.x, y: b }, e]);
    for (const b of x) y.push([t, { x: b, y: t.y }, { x: b, y: e.y }, e]);
  }
  const u = Dr(y, n);
  if (r === "elbow") return u;
  if (r === "reverse") {
    const b = Ro(u), f = Dr(y.filter((h) => Ro(h) !== b), n);
    return f.length > 1 ? f : u;
  }
  const v = Nc(t, e, r, s, p), g = Dr([v], n);
  return g.length > 1 ? g : u;
}
function oa(t) {
  return t.length < 2 ? 0 : _n(t[t.length - 2], t[t.length - 1]);
}
const { PI: Yc } = Math, An = Yc + 1e-4, Uo = 0.5, Go = [1, 1];
function Vo(t, e, n, r = (o) => o) {
  return t * r(0.5 - e * (0.5 - n));
}
const { min: Fr } = Math;
function ia(t, e, n) {
  let r = Fr(1, e / n);
  return Fr(1, t + (Fr(1, 1 - r) - t) * (r * 0.275));
}
function Pc(t) {
  return [-t[0], -t[1]];
}
function Ne(t, e) {
  return [t[0] + e[0], t[1] + e[1]];
}
function qo(t, e, n) {
  return t[0] = e[0] + n[0], t[1] = e[1] + n[1], t;
}
function He(t, e) {
  return [t[0] - e[0], t[1] - e[1]];
}
function to(t, e, n) {
  return t[0] = e[0] - n[0], t[1] = e[1] - n[1], t;
}
function _e(t, e) {
  return [t[0] * e, t[1] * e];
}
function Or(t, e, n) {
  return t[0] = e[0] * n, t[1] = e[1] * n, t;
}
function Ec(t, e) {
  return [t[0] / e, t[1] / e];
}
function aa(t) {
  return [t[1], -t[0]];
}
function _r(t, e) {
  let n = e[0];
  return t[0] = e[1], t[1] = -n, t;
}
function Zo(t, e) {
  return t[0] * e[0] + t[1] * e[1];
}
function Tc(t, e) {
  return t[0] === e[0] && t[1] === e[1];
}
function Lc(t) {
  return Math.hypot(t[0], t[1]);
}
function Jo(t, e) {
  let n = t[0] - e[0], r = t[1] - e[1];
  return n * n + r * r;
}
function sa(t) {
  return Ec(t, Lc(t));
}
function Dc(t, e) {
  return Math.hypot(t[1] - e[1], t[0] - e[0]);
}
function mo(t, e, n) {
  let r = Math.sin(n), o = Math.cos(n), i = t[0] - e[0], a = t[1] - e[1], s = i * o - a * r, p = i * r + a * o;
  return [s + e[0], p + e[1]];
}
function Qo(t, e, n, r) {
  let o = Math.sin(r), i = Math.cos(r), a = e[0] - n[0], s = e[1] - n[1], p = a * i - s * o, x = a * o + s * i;
  return t[0] = p + n[0], t[1] = x + n[1], t;
}
function ti(t, e, n) {
  return Ne(t, _e(He(e, t), n));
}
function Fc(t, e, n, r) {
  let o = n[0] - e[0], i = n[1] - e[1];
  return t[0] = e[0] + o * r, t[1] = e[1] + i * r, t;
}
function ca(t, e, n) {
  return Ne(t, _e(e, n));
}
const Vt = [0, 0], De = [0, 0], Fe = [0, 0];
function Oc(t, e) {
  let n = ca(t, sa(aa(He(t, Ne(t, [1, 1])))), -e), r = [], o = 1 / 13;
  for (let i = o; i <= 1; i += o) r.push(mo(n, t, An * 2 * i));
  return r;
}
function _c(t, e, n) {
  let r = [], o = 1 / n;
  for (let i = o; i <= 1; i += o) r.push(mo(e, t, An * i));
  return r;
}
function Ac(t, e, n) {
  let r = He(e, n), o = _e(r, 0.5), i = _e(r, 0.51);
  return [He(t, o), He(t, i), Ne(t, i), Ne(t, o)];
}
function Wc(t, e, n, r) {
  let o = [], i = ca(t, e, n), a = 1 / r;
  for (let s = a; s < 1; s += a) o.push(mo(i, t, An * 3 * s));
  return o;
}
function Hc(t, e, n) {
  return [Ne(t, _e(e, n)), Ne(t, _e(e, n * 0.99)), He(t, _e(e, n * 0.99)), He(t, _e(e, n))];
}
function ei(t, e, n) {
  return t === !1 || t === void 0 ? 0 : t === !0 ? Math.max(e, n) : t;
}
function Kc(t, e, n) {
  return t.slice(0, 10).reduce((r, o) => {
    let i = o.pressure;
    return e && (i = ia(r, o.distance, n)), (r + i) / 2;
  }, t[0].pressure);
}
function Bc(t, e = {}) {
  let { size: n = 16, smoothing: r = 0.5, thinning: o = 0.5, simulatePressure: i = !0, easing: a = (X) => X, start: s = {}, end: p = {}, last: x = !1 } = e, { cap: c = !0, easing: y = (X) => X * (2 - X) } = s, { cap: u = !0, easing: v = (X) => --X * X * X + 1 } = p;
  if (t.length === 0 || n <= 0) return [];
  let g = t[t.length - 1].runningLength, b = ei(s.taper, n, g), f = ei(p.taper, n, g), h = (n * r) ** 2, d = [], m = [], l = Kc(t, i, n), k = Vo(n, o, t[t.length - 1].pressure, a), w, C = t[0].vector, N = t[0].point, M = N, $ = N, z = M, I = !1;
  for (let X = 0; X < t.length; X++) {
    let { pressure: it } = t[X], { point: bt, vector: Ct, distance: wt, runningLength: lt } = t[X], dt = X === t.length - 1;
    if (!dt && g - lt < 3) continue;
    o ? (i && (it = ia(l, wt, n)), k = Vo(n, o, it, a)) : k = n / 2, w === void 0 && (w = k);
    let Mt = lt < b ? y(lt / b) : 1, St = g - lt < f ? v((g - lt) / f) : 1;
    k = Math.max(0.01, k * Math.min(Mt, St));
    let H = (dt ? t[X] : t[X + 1]).vector, B = dt ? 1 : Zo(Ct, H), j = Zo(Ct, C) < 0 && !I, G = B !== null && B < 0;
    if (j || G) {
      _r(Vt, C), Or(Vt, Vt, k);
      for (let K = 0; K <= 1; K += 0.07692307692307693) to(De, bt, Vt), Qo(De, De, bt, An * K), $ = [De[0], De[1]], d.push($), qo(Fe, bt, Vt), Qo(Fe, Fe, bt, An * -K), z = [Fe[0], Fe[1]], m.push(z);
      N = $, M = z, G && (I = !0);
      continue;
    }
    if (I = !1, dt) {
      _r(Vt, Ct), Or(Vt, Vt, k), d.push(He(bt, Vt)), m.push(Ne(bt, Vt));
      continue;
    }
    Fc(Vt, H, Ct, B), _r(Vt, Vt), Or(Vt, Vt, k), to(De, bt, Vt), $ = [De[0], De[1]], (X <= 1 || Jo(N, $) > h) && (d.push($), N = $), qo(Fe, bt, Vt), z = [Fe[0], Fe[1]], (X <= 1 || Jo(M, z) > h) && (m.push(z), M = z), l = it, C = Ct;
  }
  let L = [t[0].point[0], t[0].point[1]], F = t.length > 1 ? [t[t.length - 1].point[0], t[t.length - 1].point[1]] : Ne(t[0].point, [1, 1]), D = [], W = [];
  if (t.length === 1) {
    if (!(b || f) || x) return Oc(L, w || k);
  } else {
    b || f && t.length === 1 || (c ? D.push(..._c(L, m[0], 13)) : D.push(...Ac(L, d[0], m[0])));
    let X = aa(Pc(t[t.length - 1].vector));
    f || b && t.length === 1 ? W.push(F) : u ? W.push(...Wc(F, X, k, 29)) : W.push(...Hc(F, X, k));
  }
  return d.concat(W, m.reverse(), D);
}
const ni = [0, 0];
function ri(t) {
  return t != null && t >= 0;
}
function jc(t, e = {}) {
  var u;
  let { streamline: n = 0.5, size: r = 16, last: o = !1 } = e;
  if (t.length === 0) return [];
  let i = 0.15 + (1 - n) * 0.85, a = Array.isArray(t[0]) ? t : t.map(({ x: v, y: g, pressure: b = Uo }) => [v, g, b]);
  if (a.length === 2) {
    let v = a[1];
    a = a.slice(0, -1);
    for (let g = 1; g < 5; g++) a.push(ti(a[0], v, g / 4));
  }
  a.length === 1 && (a = [...a, [...Ne(a[0], Go), ...a[0].slice(2)]]);
  let s = [{ point: [a[0][0], a[0][1]], pressure: ri(a[0][2]) ? a[0][2] : 0.25, vector: [...Go], distance: 0, runningLength: 0 }], p = !1, x = 0, c = s[0], y = a.length - 1;
  for (let v = 1; v < a.length; v++) {
    let g = o && v === y ? [a[v][0], a[v][1]] : ti(c.point, a[v], i);
    if (Tc(c.point, g)) continue;
    let b = Dc(g, c.point);
    if (x += b, v < y && !p) {
      if (x < r) continue;
      p = !0;
    }
    to(ni, c.point, g), c = { point: g, pressure: ri(a[v][2]) ? a[v][2] : Uo, vector: sa(ni), distance: b, runningLength: x }, s.push(c);
  }
  return s[0].vector = ((u = s[1]) == null ? void 0 : u.vector) || [0, 0], s;
}
function Rc(t, e = {}) {
  return Bc(jc(t, e), e);
}
var la = Rc;
function Sn(t) {
  if (t.fillColor)
    try {
      return fo(t.fillColor);
    } catch {
      return t.color ? Et[t.color].bg : Et.blue.bg;
    }
  return t.color ? Et[t.color].bg : Et.blue.bg;
}
function Hn(t) {
  if (t.strokeColor)
    try {
      return fo(t.strokeColor);
    } catch {
      return t.color ? Et[t.color].border : "#2563eb";
    }
  return t.color ? Et[t.color].border : "#2563eb";
}
function ua(t) {
  return Hn(t);
}
function Ae(t) {
  if (t.textColor)
    try {
      return fo(t.textColor);
    } catch {
      return t.color ? Et[t.color].text : "#0f172a";
    }
  return t.color ? Et[t.color].text : "#0f172a";
}
function da(t, e, n) {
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
        const x = Math.PI / 5 * p - Math.PI / 2, c = p % 2 === 0 ? i : a;
        s.push(`${r + c * Math.cos(x)},${o + c * Math.sin(x)}`);
      }
      return s.join(" ");
    }
    default:
      return "";
  }
}
function Uc(t) {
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
function Gc(t, e) {
  return e === "highlighter" ? { size: t * 2.5, thinning: 0, smoothing: 0.5, streamline: 0.5, last: !0 } : { size: t, thinning: 0.5, smoothing: 0.62, streamline: 0.62, last: !0 };
}
function ir(t, e) {
  return e === "highlighter" ? t * 1.25 : t / 2;
}
function ha(t, e, n) {
  return t.length < 2 ? [] : la(t, Gc(e, n));
}
function eo(t, e, n) {
  if (t.length === 0) return "";
  if (t.length === 1) {
    const [p, x] = t[0], c = ir(e, n);
    return `M ${p - c} ${x} A ${c} ${c} 0 1 0 ${p + c} ${x} A ${c} ${c} 0 1 0 ${p - c} ${x} Z`;
  }
  const r = ha(t, e, n);
  if (r.length === 0) return "";
  if (r.length < 4)
    return r.reduce(
      (p, [x, c], y) => p + (y === 0 ? `M ${x} ${c}` : ` L ${x} ${c}`),
      ""
    ) + " Z";
  const o = r[0], i = r[1], a = r[2];
  let s = `M ${o[0]} ${o[1]} Q ${i[0]} ${i[1]} ${(i[0] + a[0]) / 2} ${(i[1] + a[1]) / 2} T `;
  for (let p = 2; p < r.length - 1; p += 1) {
    const x = r[p], c = r[p + 1];
    s += `${(x[0] + c[0]) / 2} ${(x[1] + c[1]) / 2} `;
  }
  return `${s}Z`;
}
function fa(t) {
  if (t.length === 0) return "";
  const [e] = t;
  if (t.length <= 2)
    return t.map(([o, i], a) => `${a === 0 ? "M" : "L"} ${o} ${i}`).join(" ");
  let n = `M ${e[0]} ${e[1]}`;
  for (let o = 1; o < t.length - 1; o += 1) {
    const [i, a] = t[o], [s, p] = t[o + 1];
    n += ` Q ${i} ${a} ${oi(i, s)} ${oi(a, p)}`;
  }
  const r = t[t.length - 1];
  return `${n} L ${r[0]} ${r[1]}`;
}
function Vc(t) {
  return { size: t, thinning: 0.6, smoothing: 0.35, streamline: 0.18, simulatePressure: !1, last: !0 };
}
function pa(t) {
  return t.type === "draw" && t.inkStyle === "raw" && (t.drawMode ?? "pen") === "pen" && Array.isArray(t.pressures) && Array.isArray(t.points) && t.pressures.length === t.points.length && t.points.length >= 2;
}
function ma(t, e, n) {
  return la(t.map(([r, o], i) => [r, o, e[i]]), Vc(n));
}
function qc(t) {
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
function Zc(t, e, n) {
  return qc(ma(t, e, n));
}
function oi(t, e) {
  return Math.round((t + e) / 2 * 1e3) / 1e3;
}
const ii = /* @__PURE__ */ new WeakMap();
function no(t, e = 1) {
  if (t.type !== "draw") return { d: "", filled: !1, width: 0, opacity: 1 };
  const n = t.points ?? [], r = t.strokeWidth ?? 3, o = t.drawMode ?? "pen", i = o === "highlighter" ? 0.35 : 1;
  if (t.inkStyle === void 0 && n.length === 1)
    return { d: Uc(n), filled: !1, width: r / e, opacity: i };
  const a = t.inkStyle === "raw", s = n.length > 0 && (n.length === 1 || a && n.every(([x, c]) => x === n[0][0] && c === n[0][1]));
  return !s && pa(t) ? { d: Zc(n, t.pressures, r), filled: !0, width: r, opacity: i } : {
    d: s ? eo([n[0]], r, o) : a ? fa(n) : eo(n, r, o),
    filled: s || !a,
    width: o === "highlighter" ? r * 2.5 : r,
    opacity: i
  };
}
function xa(t, e = 1) {
  var o;
  if (t.type !== "draw" || t.inkStyle === void 0 && ((o = t.points) == null ? void 0 : o.length) === 1) return no(t, e);
  const n = ii.get(t);
  if (n) return n;
  const r = no(t);
  return ii.set(t, r), r;
}
function Ce(t) {
  return t.replace(/[&<>\"]/g, (e) => e === "&" ? "&amp;" : e === "<" ? "&lt;" : e === ">" ? "&gt;" : "&quot;");
}
function ga(t) {
  const e = document.createElement("template");
  e.innerHTML = t;
  const n = [[]], r = (o, i) => {
    o.childNodes.forEach((a) => {
      if (a.nodeType === Node.TEXT_NODE) {
        const c = a.textContent ?? "";
        c && n[n.length - 1].push({ text: c, ...i });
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
const ai = /* @__PURE__ */ new WeakMap();
function yr(t) {
  const e = ai.get(t);
  if (e !== void 0) return e;
  const n = t.html ? gr(t.html) : t.text ? Ce(t.text).replace(/\n/g, "<br>") : "";
  return ai.set(t, n), n;
}
function ro(t) {
  if (t)
    try {
      return xc(t);
    } catch {
      return;
    }
}
function sn(t) {
  try {
    return Qi(t);
  } catch {
    return null;
  }
}
function Cn(t) {
  return t.html ? ga(t.html).map((e) => e.map((n) => n.text).join("")).join(`
`) : t.text ?? "";
}
const Jn = 12;
function ne(t) {
  return {
    minX: Math.min(t.x, t.x + t.w),
    minY: Math.min(t.y, t.y + t.h),
    maxX: Math.max(t.x, t.x + t.w),
    maxY: Math.max(t.y, t.y + t.h)
  };
}
function he(t) {
  return { x: t.x + t.w / 2, y: t.y + t.h / 2 };
}
function Jc(t, e) {
  if (e.length < 3) return !1;
  let n = !1;
  for (let r = 0, o = e.length - 1; r < e.length; o = r++) {
    const i = e[r], a = e[o];
    if (!i || !a) continue;
    if (Xe(t.x, t.y, i.x, i.y, a.x, a.y) <= 1e-9)
      return !0;
    i.y > t.y != a.y > t.y && t.x < (a.x - i.x) * (t.y - i.y) / (a.y - i.y) + i.x && (n = !n);
  }
  return n;
}
function Tt(t) {
  const e = t.rotation ?? 0, n = ne(t);
  if (!e) return n;
  const r = he(t), o = Math.cos(e), i = Math.sin(e), a = [
    [n.minX, n.minY],
    [n.maxX, n.minY],
    [n.maxX, n.maxY],
    [n.minX, n.maxY]
  ].map(([x, c]) => {
    const y = x - r.x, u = c - r.y;
    return [r.x + y * o - u * i, r.y + y * i + u * o];
  }), s = a.map((x) => x[0]), p = a.map((x) => x[1]);
  return { minX: Math.min(...s), minY: Math.min(...p), maxX: Math.max(...s), maxY: Math.max(...p) };
}
function ur(t, e, n) {
  const r = t.rotation ?? 0;
  if (!r) return { x: e, y: n };
  const o = he(t), i = Math.cos(-r), a = Math.sin(-r), s = e - o.x, p = n - o.y;
  return { x: o.x + s * i - p * a, y: o.y + s * a + p * i };
}
function Xe(t, e, n, r, o, i) {
  const a = o - n, s = i - r, p = a * a + s * s, x = p === 0 ? 0 : Math.max(0, Math.min(1, ((t - n) * a + (e - r) * s) / p));
  return Math.hypot(t - (n + x * a), e - (r + x * s));
}
function kn(t, e, n, r, o, i) {
  const a = 8 / r;
  if (t.type === "arrow") {
    const x = (t.strokeWidth ?? 2.5) / r / 2 + a, c = ve(t, o ?? /* @__PURE__ */ new Map(), i);
    if (c.routing === "orthogonal" && c.pathPoints && c.pathPoints.length > 1) {
      for (let u = 1; u < c.pathPoints.length; u++) {
        const v = c.pathPoints[u - 1], g = c.pathPoints[u];
        if (Xe(e, n, v.x, v.y, g.x, g.y) <= x) return !0;
      }
      return !1;
    }
    if (c.bend === 0) return Xe(e, n, c.start.x, c.start.y, c.end.x, c.end.y) <= x;
    let y = c.start;
    for (let u = 1; u <= 16; u++) {
      const v = $n(u / 16, c.start, c.control, c.end);
      if (Xe(e, n, y.x, y.y, v.x, v.y) <= x) return !0;
      y = v;
    }
    return !1;
  }
  if (t.type === "draw" && t.points) {
    const y = ((t.drawMode ?? "pen") === "highlighter" ? (t.strokeWidth ?? 3) * 2.5 : t.strokeWidth ?? 3) / r / 2 + a;
    if (t.points.length === 1) {
      const [u, v] = t.points[0];
      return Math.hypot(e - u, n - v) <= y;
    }
    for (let u = 1; u < t.points.length; u++) {
      const [v, g] = t.points[u - 1], [b, f] = t.points[u];
      if (Xe(e, n, v, g, b, f) <= y) return !0;
    }
    return !1;
  }
  const s = ur(t, e, n), p = ne(t);
  if (t.type === "frame") {
    const x = s.x >= p.minX - a && s.x <= p.maxX + a && s.y >= p.minY - a && s.y <= p.maxY + a && (s.x <= p.minX + a || s.x >= p.maxX - a || s.y <= p.minY + a || s.y >= p.maxY - a), c = s.x >= p.minX - a && s.x <= p.maxX + a && s.y >= p.minY - 28 / r && s.y <= p.minY;
    return x || c;
  }
  return s.x >= p.minX - a && s.x <= p.maxX + a && s.y >= p.minY - a && s.y <= p.maxY + a;
}
function an(t, e, n) {
  const r = ne(t), o = (r.minX + r.maxX) / 2, i = (r.minY + r.maxY) / 2, a = e - o, s = n - i;
  if (a === 0 && s === 0) return { x: o, y: i, side: "e" };
  const p = (r.maxX - r.minX) / 2, x = (r.maxY - r.minY) / 2, c = p === 0 ? 1 / 0 : Math.abs(p / a), y = x === 0 ? 1 / 0 : Math.abs(x / s);
  return c <= y ? { x: o + a * c, y: i + s * c, side: a >= 0 ? "e" : "w" } : { x: o + a * y, y: i + s * y, side: s >= 0 ? "s" : "n" };
}
function si(t, e) {
  const n = ne(t), r = (n.minX + n.maxX) / 2, o = (n.minY + n.maxY) / 2;
  return e === "w" ? { x: n.minX, y: o, side: e } : e === "n" ? { x: r, y: n.minY, side: e } : e === "s" ? { x: r, y: n.maxY, side: e } : { x: n.maxX, y: o, side: "e" };
}
function va(t, e, n, r) {
  const o = /* @__PURE__ */ new Set([e.id, n, r]);
  return t.filter((i) => !o.has(i.id)).map((i) => {
    const a = Tt(i);
    return { minX: a.minX - Jn, minY: a.minY - Jn, maxX: a.maxX + Jn, maxY: a.maxY + Jn };
  }).filter((i) => i.maxX > i.minX && i.maxY > i.minY);
}
function ve(t, e, n = []) {
  const r = t.fromId ? e.get(t.fromId) : void 0, o = t.toId ? e.get(t.toId) : void 0;
  let i = { x: t.x, y: t.y }, a = { x: t.x + t.w, y: t.y + t.h };
  if (r && o) {
    const g = he(r), b = he(o);
    i = an(r, b.x, b.y), a = an(o, g.x, g.y);
  } else r ? i = an(r, a.x, a.y) : o && (a = an(o, i.x, i.y));
  const s = (i.x + a.x) / 2, p = (i.y + a.y) / 2, x = t.bend ?? 0;
  let c = { x: s, y: p };
  if (x !== 0) {
    const g = a.x - i.x, b = a.y - i.y, f = Math.hypot(g, b) || 1;
    c = { x: s + -b / f * x, y: p + g / f * x };
  }
  const y = !!(r || o), u = t.routing ?? (y ? "orthogonal" : x !== 0 ? "curved" : "straight");
  if (u !== "orthogonal") return { start: i, end: a, control: c, bend: x, routing: u };
  r && (i = si(r, i.side)), o && (a = si(o, a.side));
  const v = va(n, t, r == null ? void 0 : r.id, o == null ? void 0 : o.id);
  return {
    start: i,
    end: a,
    control: c,
    bend: x,
    routing: u,
    pathPoints: ea(ra(i, a, v, t.orthogonalVariant, t.orthogonalWaypoints))
  };
}
function $n(t, e, n, r) {
  const o = 1 - t;
  return { x: o * o * e.x + 2 * o * t * n.x + t * t * r.x, y: o * o * e.y + 2 * o * t * n.y + t * t * r.y };
}
function br(t, e) {
  if (!t || !e) return null;
  const n = Math.max(t.start, e.start), r = Math.min(t.end, e.end);
  return n <= r ? { start: n, end: r } : null;
}
function dr(t, e, n, r) {
  if (Math.abs(e) < 1e-12) return t >= n && t <= r ? { start: 0, end: 1 } : null;
  const o = (n - t) / e, i = (r - t) / e;
  return br(
    { start: Math.min(o, i), end: Math.max(o, i) },
    { start: 0, end: 1 }
  );
}
function Ar(t, e, n, r) {
  const o = e[0] - t[0], i = e[1] - t[1], a = t[0] - n.x, s = t[1] - n.y, p = o * o + i * i;
  if (p < 1e-12)
    return a * a + s * s <= r * r ? { start: 0, end: 1 } : null;
  const x = 2 * (a * o + s * i), c = a * a + s * s - r * r, y = x * x - 4 * p * c;
  if (y < 0) return null;
  const u = Math.sqrt(y);
  return br(
    { start: (-x - u) / (2 * p), end: (-x + u) / (2 * p) },
    { start: 0, end: 1 }
  );
}
function Qc(t, e, n, r, o) {
  const i = r.x - n.x, a = r.y - n.y, s = Math.hypot(i, a);
  if (s < 1e-12) return Ar(t, e, n, o);
  const p = i / s, x = a / s, c = e[0] - t[0], y = e[1] - t[1], u = t[0] - n.x, v = t[1] - n.y, g = u * p + v * x, b = c * p + y * x, f = u * -x + v * p, h = c * -x + y * p, m = [
    br(
      dr(g, b, 0, s),
      dr(f, h, -o, o)
    ),
    Ar(t, e, n, o),
    Ar(t, e, r, o)
  ].filter((l) => l !== null);
  return m.length === 0 ? null : {
    start: Math.min(...m.map((l) => l.start)),
    end: Math.max(...m.map((l) => l.end))
  };
}
function ci(t, e, n) {
  return [t[0] + (e[0] - t[0]) * n, t[1] + (e[1] - t[1]) * n];
}
function tl(t, e) {
  const n = t[t.length - 1];
  (!n || Math.hypot(e[0] - n[0], e[1] - n[1]) > 1e-9) && t.push([e[0], e[1]]);
}
function el(t, e, n, r) {
  let o = n[0][0], i = n[0][1], a = o, s = i;
  for (const [x, c] of n)
    o = Math.min(o, x), i = Math.min(i, c), a = Math.max(a, x), s = Math.max(s, c);
  const p = { ...t, id: e, points: n, x: o, y: i, w: a - o, h: s - i };
  return r && r.length === n.length ? p.pressures = r : delete p.pressures, p;
}
function nl(t, e) {
  const n = t.slice(0, 480);
  let r = 1, o = `${n}-e${r}`;
  for (; e.has(o); ) o = `${n}-e${++r}`;
  return e.add(o), o;
}
function Ln(t, e, n) {
  return (e.x - t.x) * (n.y - t.y) - (e.y - t.y) * (n.x - t.x);
}
function Qn(t, e, n) {
  return Math.abs(Ln(e, n, t)) <= 1e-9 && t.x >= Math.min(e.x, n.x) - 1e-9 && t.x <= Math.max(e.x, n.x) + 1e-9 && t.y >= Math.min(e.y, n.y) - 1e-9 && t.y <= Math.max(e.y, n.y) + 1e-9;
}
function rl(t, e, n, r) {
  const o = Ln(t, e, n), i = Ln(t, e, r), a = Ln(n, r, t), s = Ln(n, r, e);
  return (o > 0 && i < 0 || o < 0 && i > 0) && (a > 0 && s < 0 || a < 0 && s > 0) ? !0 : Math.abs(o) <= 1e-9 && Qn(n, t, e) || Math.abs(i) <= 1e-9 && Qn(r, t, e) || Math.abs(a) <= 1e-9 && Qn(t, n, r) || Math.abs(s) <= 1e-9 && Qn(e, n, r);
}
function li(t, e, n, r) {
  return rl(t, e, n, r) ? 0 : Math.min(
    Xe(t.x, t.y, n.x, n.y, r.x, r.y),
    Xe(e.x, e.y, n.x, n.y, r.x, r.y),
    Xe(n.x, n.y, t.x, t.y, e.x, e.y),
    Xe(r.x, r.y, t.x, t.y, e.x, e.y)
  );
}
function oo(t, e, n, r) {
  const o = dr(t.x, e.x - t.x, n.minX - r, n.maxX + r), i = dr(t.y, e.y - t.y, n.minY - r, n.maxY + r);
  return br(o, i) !== null;
}
function ol(t, e, n, r, o, i, a) {
  const s = 8 / o;
  if (t.type === "arrow") {
    const g = r + (t.strokeWidth ?? 2.5) / o / 2 + s, b = ve(t, i, a), f = [];
    if (b.routing === "orthogonal" && b.pathPoints && b.pathPoints.length > 1)
      for (let h = 1; h < b.pathPoints.length; h++)
        f.push([b.pathPoints[h - 1], b.pathPoints[h]]);
    else if (b.bend === 0)
      f.push([b.start, b.end]);
    else {
      let h = b.start;
      for (let d = 1; d <= 16; d++) {
        const m = $n(d / 16, b.start, b.control, b.end);
        f.push([h, m]), h = m;
      }
    }
    return f.some(([h, d]) => li(e, n, h, d) <= g);
  }
  const p = ur(t, e.x, e.y), x = ur(t, n.x, n.y), c = ne(t);
  if (t.type !== "frame") return oo(p, x, c, r + s);
  const y = r + s, u = [
    { x: c.minX, y: c.minY },
    { x: c.maxX, y: c.minY },
    { x: c.maxX, y: c.maxY },
    { x: c.minX, y: c.maxY }
  ];
  for (let g = 0; g < u.length; g++)
    if (li(p, x, u[g], u[(g + 1) % u.length]) <= y) return !0;
  const v = { minX: c.minX, minY: c.minY - 28 / o, maxX: c.maxX, maxY: c.minY };
  return oo(p, x, v, r);
}
function xo(t, e, n, r, o, i = {}) {
  const a = [], s = Math.max(o, 0.1), p = r / s, x = new Set(t.map((y) => y.id)), c = new Map(t.map((y) => [y.id, y]));
  for (const y of t) {
    if (y.locked) {
      a.push(y);
      continue;
    }
    if (y.type !== "draw" || !y.points) {
      if (!i.inkOnly && ol(y, e, n, p, s, c, t)) continue;
      a.push(y);
      continue;
    }
    const v = (y.drawMode ?? "pen") === "highlighter" ? (y.strokeWidth ?? 3) * 2.5 : y.strokeWidth ?? 3, g = p + v / 2, b = ne(y);
    if (!oo(e, n, b, g)) {
      a.push(y);
      continue;
    }
    if (y.points.length === 0) {
      a.push(y);
      continue;
    }
    if (y.points.length === 1) {
      const [C, N] = y.points[0];
      Xe(C, N, e.x, e.y, n.x, n.y) > g && a.push(y);
      continue;
    }
    const f = y.pressures && y.pressures.length === y.points.length ? y.pressures : null, h = [];
    let d = { points: [], pressures: [] }, m = !1;
    const l = (C, N) => {
      const M = d.points.length;
      tl(d.points, C), d.points.length > M && d.pressures.push(N);
    }, k = (C, N) => f ? f[C - 1] + (f[C] - f[C - 1]) * N : 0, w = () => {
      d.points.length > 1 && h.push(d), d = { points: [], pressures: [] };
    };
    for (let C = 1; C < y.points.length; C++) {
      const N = y.points[C - 1], M = y.points[C], $ = Qc(N, M, e, n, g);
      if (!$) {
        d.points.length === 0 && l(N, k(C, 0)), l(M, k(C, 1));
        continue;
      }
      if (m = !0, i.wholeStroke) break;
      $.start > 1e-9 && (d.points.length === 0 && l(N, k(C, 0)), l(ci(N, M, $.start), k(C, $.start))), w(), $.end < 1 - 1e-9 && (l(ci(N, M, $.end), k(C, $.end)), l(M, k(C, 1)));
    }
    if (!m) {
      a.push(y);
      continue;
    }
    i.wholeStroke || (w(), h.forEach((C, N) => {
      const M = N === 0 ? y.id : nl(y.id, x);
      a.push(el(y, M, C.points, f ? C.pressures : void 0));
    }));
  }
  return a;
}
function il(t, e, n, r, o, i = {}) {
  return xo(t, { x: e, y: n }, { x: e, y: n }, r, o, i);
}
function al(t, e, n) {
  const r = 6 / n;
  let o = null, i = null;
  const a = [], s = [t.minX, (t.minX + t.maxX) / 2, t.maxX], p = [t.minY, (t.minY + t.maxY) / 2, t.maxY];
  for (const x of e) {
    const c = Tt(x), y = [c.minX, (c.minX + c.maxX) / 2, c.maxX], u = [c.minY, (c.minY + c.maxY) / 2, c.maxY];
    for (const v of s) for (const g of y) {
      const b = g - v;
      Math.abs(b) <= r && (!o || Math.abs(b) < Math.abs(o.delta)) && (o = { delta: b, at: g });
    }
    for (const v of p) for (const g of u) {
      const b = g - v;
      Math.abs(b) <= r && (!i || Math.abs(b) < Math.abs(i.delta)) && (i = { delta: b, at: g });
    }
  }
  return o && a.push({ x1: o.at, y1: t.minY - 1e3, x2: o.at, y2: t.maxY + 1e3 }), i && a.push({ x1: t.minX - 1e3, y1: i.at, x2: t.maxX + 1e3, y2: i.at }), { dx: (o == null ? void 0 : o.delta) ?? 0, dy: (i == null ? void 0 : i.delta) ?? 0, guides: a };
}
const sl = 14, cl = (t) => t.type === "draw" || t.type === "arrow";
function ll(t) {
  const e = [];
  let n = null;
  return t.forEach((r, o) => {
    if (!cl(r)) {
      n = null;
      return;
    }
    n || (n = { zIndex: o + 1, shapes: [] }, e.push(n)), n.shapes.push(r);
  }), e;
}
function ul({
  visiblePaintOrder: t,
  selected: e,
  shapeById: n,
  allShapes: r,
  camera: o,
  interaction: i,
  eraserPos: a,
  eraserRadius: s = sl,
  guides: p,
  marquee: x,
  lasso: c,
  strokeColorOf: y
}) {
  const u = `scale(${o.z}) translate(${-o.x}, ${-o.y})`, v = (g) => {
    if (g.type === "draw" && g.points) {
      const F = g.drawMode ?? "pen", D = g.strokeWidth ?? 3, W = y(g), X = xa(g, o.z), it = F !== "highlighter" && e.has(g.id) && /* @__PURE__ */ S(
        "path",
        {
          "data-canvas-selection-halo": g.id,
          d: X.d,
          fill: "none",
          stroke: st.blue,
          strokeOpacity: 0.35,
          strokeWidth: (X.filled ? 0 : X.width) + 6 / o.z,
          strokeLinecap: "round",
          strokeLinejoin: "round"
        },
        `${g.id}-halo`
      );
      return /* @__PURE__ */ A(Q.Fragment, { children: [
        it,
        /* @__PURE__ */ S(
          "path",
          {
            "data-canvas-vector-shape-id": g.id,
            "data-canvas-vector-shape-type": "draw",
            "data-canvas-draw-mode": F,
            "data-canvas-stroke-width": D,
            "data-canvas-ink-style": g.inkStyle ?? "smoothed",
            d: X.d,
            fill: X.filled ? W : "none",
            stroke: X.filled ? "none" : W,
            strokeWidth: X.width,
            strokeOpacity: F === "highlighter" ? 0.35 : void 0,
            fillOpacity: F === "highlighter" ? 0.35 : void 0,
            strokeLinecap: "round",
            strokeLinejoin: "round"
          }
        )
      ] }, g.id);
    }
    if (g.type !== "arrow") return null;
    const b = e.has(g.id) ? st.blue : y(g), f = ve(g, n, r), h = g.strokeWidth ?? 2.5, d = h / o.z, m = Math.max(10, 8 + h * 2), l = Math.max(4, 2 + h), k = m / o.z, w = l / o.z, C = f.routing === "orthogonal" && f.pathPoints ? f.pathPoints : null, N = C && C.length > 1;
    let M, $;
    if (N)
      M = Jr(C), $ = oa(C);
    else if (f.routing === "curved") {
      M = `M ${f.start.x} ${f.start.y} Q ${f.control.x} ${f.control.y} ${f.end.x} ${f.end.y}`;
      const F = $n(0.94, f.start, f.control, f.end);
      $ = Math.atan2(f.end.y - F.y, f.end.x - F.x);
    } else
      M = `M ${f.start.x} ${f.start.y} L ${f.end.x} ${f.end.y}`, $ = Math.atan2(f.end.y - f.start.y, f.end.x - f.start.x);
    const z = N && C.length >= 2 ? _n(C[0], C[1]) : f.routing === "orthogonal" && f.start.side ? f.start.side === "e" ? 0 : f.start.side === "w" ? Math.PI : f.start.side === "s" ? Math.PI / 2 : -Math.PI / 2 : _n(f.start, f.end), I = g.strokeStyle === "dashed" ? `${8 / o.z} ${5 / o.z}` : g.strokeStyle === "dotted" ? `${1.5 / o.z} ${4 / o.z}` : void 0, L = (F, D, W, X) => F === "dot" ? /* @__PURE__ */ S("circle", { "data-canvas-arrow-dot-radius": l, cx: D, cy: W, r: w, fill: b }) : F === "none" ? null : /* @__PURE__ */ S(
      "polygon",
      {
        "data-canvas-arrowhead-size": m,
        points: `${D},${W} ${D - k * Math.cos(X - 0.4)},${W - k * Math.sin(X - 0.4)} ${D - k * Math.cos(X + 0.4)},${W - k * Math.sin(X + 0.4)}`,
        fill: b
      }
    );
    return /* @__PURE__ */ A("g", { "data-canvas-vector-shape-id": g.id, "data-canvas-vector-shape-type": "arrow", "data-canvas-routing": f.routing, "data-canvas-stroke-width": h, children: [
      /* @__PURE__ */ S("path", { d: M, fill: "none", stroke: b, strokeWidth: d, strokeLinecap: "round", strokeLinejoin: "round", strokeDasharray: I }),
      L(g.arrowEnd ?? "arrow", f.end.x, f.end.y, $),
      L(g.arrowStart ?? "none", f.start.x, f.start.y, z + Math.PI)
    ] }, g.id);
  };
  return /* @__PURE__ */ A(Bt, { children: [
    ll(t).map((g) => /* @__PURE__ */ S("svg", { "data-canvas-vector-run": "true", className: "absolute inset-0 w-full h-full pointer-events-none overflow-visible", style: { zIndex: g.zIndex }, children: /* @__PURE__ */ S("g", { transform: u, children: g.shapes.map(v) }) }, `run-${g.shapes[0].id}`)),
    /* @__PURE__ */ S("svg", { "data-canvas-vector-overlay": "true", className: "absolute inset-0 w-full h-full pointer-events-none overflow-visible", style: { zIndex: t.length + 2 }, children: /* @__PURE__ */ A("g", { transform: u, children: [
      i.kind === "connect" && i.fromId !== void 0 && i.toX !== void 0 && i.toY !== void 0 && (() => {
        const g = n.get(i.fromId);
        if (!g) return null;
        const b = an(g, i.toX, i.toY), f = i.hoverId ? n.get(i.hoverId) : null, h = f ? an(f, b.x, b.y) : { x: i.toX, y: i.toY }, d = f ? ra(b, h, va(r, { id: "__preview" }, g.id, f.id)) : [b, h];
        return /* @__PURE__ */ A("g", { children: [
          /* @__PURE__ */ S("path", { d: Jr(d), stroke: st.blue, strokeWidth: 2 / o.z, strokeDasharray: `${5 / o.z} ${4 / o.z}` }),
          f ? /* @__PURE__ */ S("rect", { x: Tt(f).minX - 3 / o.z, y: Tt(f).minY - 3 / o.z, width: Tt(f).maxX - Tt(f).minX + 6 / o.z, height: Tt(f).maxY - Tt(f).minY + 6 / o.z, fill: "none", stroke: st.blue, strokeWidth: 2 / o.z, rx: 6 / o.z }) : /* @__PURE__ */ S("circle", { cx: h.x, cy: h.y, r: 5 / o.z, fill: st.blue })
        ] });
      })(),
      a && /* @__PURE__ */ S("circle", { cx: a.x, cy: a.y, r: s / o.z, fill: st.roseSoft, stroke: st.rose, strokeWidth: 1 / o.z }),
      p.map((g, b) => /* @__PURE__ */ S("line", { x1: g.x1, y1: g.y1, x2: g.x2, y2: g.y2, stroke: st.pink, strokeWidth: 1 / o.z, strokeDasharray: `${4 / o.z} ${4 / o.z}` }, `guide-${b}`)),
      x && /* @__PURE__ */ S("rect", { x: Math.min(x.startX, x.curX), y: Math.min(x.startY, x.curY), width: Math.abs(x.curX - x.startX), height: Math.abs(x.curY - x.startY), fill: st.marqueeFill, stroke: st.blue, strokeWidth: 1 / o.z }),
      c && c.points.length > 1 && /* @__PURE__ */ S(
        "polygon",
        {
          "data-canvas-lasso": "true",
          points: c.points.map((g) => `${g.x},${g.y}`).join(" "),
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
const hr = 32, ui = 12, Qe = 8;
function dl(t, e, n, { hasRotationHandle: r = !1 } = {}) {
  const o = (t.minX + t.maxX) / 2, i = r ? hr : 0, a = t.minY - i - ui - n.height, s = a >= Qe ? "above" : "below", p = s === "above" ? a : t.maxY + ui, x = Math.max(Qe, e.width - n.width - Qe), c = Math.max(Qe, e.height - n.height - Qe);
  return {
    placement: s,
    left: Math.min(Math.max(Qe, o - n.width / 2), x),
    top: Math.min(Math.max(Qe, p), c)
  };
}
const hl = 0.1, fl = 4, ya = 14, go = { small: 7, medium: ya, large: 28 }, yn = { size: "medium", inkOnly: !0, wholeStroke: !1 }, pl = 4, fr = ["note", "card", "rect", "ellipse", "text", "image", "triangle", "diamond", "hexagon", "star", "frame"], ml = ["sans", "serif", "mono", "gothic", "korean", "chosunmyjo", "hdhyundai", "custom"], xl = /* @__PURE__ */ new Set([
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
]), gl = [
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
function wr(t) {
  return t.replace(/[\u0000-\u001f\u007f]/g, "").replace(/[{}\\]/g, "").trim().slice(0, 120);
}
function ba(t) {
  return xl.has(t.trim().toLowerCase());
}
function wa(t) {
  const e = wr(t);
  return e ? ba(e) ? e : `"${e.replace(/"/g, '\\"')}"` : "";
}
function vl(t) {
  return wr(t).split(",").map((e) => e.trim()).filter(Boolean).map(wa).filter(Boolean).join(", ");
}
function ka(t) {
  return wr(t).split(",").map((e) => e.trim().replace(/^["']|["']$/g, "")).filter(Boolean).join(", ").slice(0, 120);
}
function Tn(t) {
  return t.split(",").map((e) => wr(e).replace(/^["']|["']$/g, "")).filter(Boolean).filter((e) => !ba(e));
}
const ar = Array.from(/* @__PURE__ */ new Set([
  ...gl,
  ...Tn(Ie.sans.stack),
  ...Tn(Ie.serif.stack),
  ...Tn(Ie.mono.stack),
  ...Tn(Ie.gothic.stack),
  ...Tn(Ie.korean.stack)
]));
function yl() {
  if (typeof document > "u" || !("fonts" in document) || typeof document.fonts.check != "function")
    return ar;
  const t = ar.filter((e) => {
    const n = wa(e);
    return n ? document.fonts.check(`12px ${n}`) : !1;
  });
  return t.length > 0 ? t : ar;
}
const bl = {
  note: 14,
  card: 16,
  text: 20,
  rect: 14,
  ellipse: 14,
  frame: 13,
  arrow: 12
}, wl = 24, kl = 28, Ma = 720;
function ae(t) {
  return t.fontSize ?? bl[t.type] ?? 14;
}
function Jt(t) {
  var e;
  if (!t.fontFamily) return Ie.sans.stack;
  if (t.fontFamily === "custom") {
    let n = "";
    try {
      n = ka(gc(t.customFontFamily ?? ""));
    } catch {
    }
    return vl(n) || Ie.sans.stack;
  }
  return ((e = Ie[t.fontFamily]) == null ? void 0 : e.stack) ?? Ie.sans.stack;
}
function ie(t) {
  return t.textAlign ? t.textAlign : ["note", "rect", "ellipse", "triangle", "diamond", "hexagon", "star"].includes(t.type) ? "center" : "left";
}
function Ml(t) {
  return t === "serif" || t === "mono" || t === "sans" || t === "custom" || t === "gothic" || t === "korean" || t === "chosunmyjo" || t === "hdhyundai" ? t : "sans";
}
function Sl(t) {
  var e, n, r;
  if ((e = t.html) != null && e.includes('<ul data-list-style="dash">')) return "dash";
  if ((n = t.html) != null && n.includes("<ul>")) return "bullet";
  if ((r = t.html) != null && r.includes("<ol>")) return "number";
}
function $l(t, e) {
  return {
    w: Math.min(Ma, Math.max(wl, Math.ceil(t))),
    h: Math.max(kl, Math.ceil(e))
  };
}
function Cl(t, e) {
  const n = t.cloneNode(!0);
  n.removeAttribute("id"), n.removeAttribute("role"), n.removeAttribute("aria-label"), n.removeAttribute("aria-multiline"), n.removeAttribute("contenteditable"), n.removeAttribute("data-seeded"), n.innerHTML = gr(t.innerHTML), (n.textContent || "").length === 0 && (n.innerHTML = "&nbsp;"), Object.assign(n.style, {
    position: "absolute",
    left: "-10000px",
    top: "-10000px",
    width: "max-content",
    minWidth: "0",
    maxWidth: `${Ma}px`,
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
    fontSize: `${ae(e)}px`,
    fontFamily: Jt(e)
  }), document.body.appendChild(n);
  const r = n.getBoundingClientRect();
  return n.remove(), $l(r.width, r.height);
}
const Sa = 11;
function Il(t, e, n, r, o) {
  const i = Math.max(1, r);
  if (e.width <= 0 || e.height <= 0 || t.trim() === "") return n;
  const a = (x) => {
    const c = o(t, e.width, x);
    return c.width <= e.width && c.height <= e.height;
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
const Xl = 200, tr = /* @__PURE__ */ new Map();
function zl(t, e, n, r) {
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
    o.innerHTML = t ? gr(t) : "&nbsp;";
  } catch {
    o.innerHTML = "&nbsp;";
  }
  document.body.appendChild(o);
  const i = o.getBoundingClientRect();
  return o.remove(), { width: i.width, height: i.height };
}
function $a(t) {
  const e = ae(t);
  if (t.type !== "note") return e;
  const n = Math.max(0, t.w - 24), r = Math.max(0, t.h - 24), o = `${t.fontFamily ?? "sans"}|${t.customFontFamily ?? ""}|${t.textAlign ?? ""}|${t.html ?? ""}|${t.text ?? ""}|${t.w}x${t.h}|${e}`, i = tr.get(o);
  if (i !== void 0) return i;
  const a = Jt(t), s = t.html ? t.html : Ce(t.text ?? "").replace(/\n/g, "<br>"), p = Il(
    s,
    { width: n, height: r },
    e,
    Sa,
    (x, c, y) => zl(x, a, c, y)
  );
  return tr.size >= Xl && tr.clear(), tr.set(o, p), p;
}
const Nl = /* @__PURE__ */ new Set(["note", "card", "text", "rect", "ellipse", "triangle", "diamond", "hexagon", "star", "frame", "arrow"]);
function Yl(t) {
  var e, n;
  return t.type === "draw" || t.type === "arrow" ? !1 : !!t.link || (t.votes ?? 0) > 0 || (((e = t.comments) == null ? void 0 : e.length) ?? 0) > 0 || (((n = t.tags) == null ? void 0 : n.length) ?? 0) > 0;
}
function Pl({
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
  renderEditor: c,
  renderShapeBody: y,
  setEditingId: u,
  onBendHandleDown: v,
  onOrthogonalSegmentHandleDown: g,
  onResizeHandleDown: b,
  onRotateHandleDown: f,
  onSelectionRotateHandleDown: h,
  onConnectHandleDown: d,
  onArrowEndpointDown: m
}) {
  return /* @__PURE__ */ A(Bt, { children: [
    t.map((l, k) => {
      const w = { zIndex: k + 1, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` };
      if (l.type === "draw") return null;
      if (l.type === "arrow") {
        const M = ve(l, o, i), $ = M.routing === "orthogonal" && M.pathPoints ? po(M.pathPoints) : M.routing === "curved" ? $n(0.5, M.start, M.control, M.end) : { x: (M.start.x + M.end.x) / 2, y: (M.start.y + M.end.y) / 2 }, z = n === l.id, I = yr(l), L = e.has(l.id), F = Cn(l).trim(), D = I || (L ? "관계 입력" : "");
        return !D && !z ? null : /* @__PURE__ */ S("div", { "data-canvas-paint-id": l.id, className: "absolute top-0 left-0 origin-top-left", style: w, children: /* @__PURE__ */ S("div", { "data-canvas-arrow-label-hit-area": !0, className: "absolute flex items-center justify-center", style: { left: $.x - 90, top: $.y - 18, width: 180, height: 36 }, onDoubleClick: (W) => {
          W.stopPropagation(), u(l.id);
        }, children: (D || z) && /* @__PURE__ */ S(
          "div",
          {
            "data-canvas-arrow-label": "true",
            "aria-label": F ? `관계 설명: ${F}` : "관계 설명 입력",
            title: z ? void 0 : F ? "더블클릭하여 관계 설명 편집" : "더블클릭하여 관계 입력",
            className: `px-3 py-1 rounded-full border-2 shadow-sm ${x ? "bg-slate-900 border-slate-600 text-slate-100" : "bg-white border-slate-300 text-slate-800"}`,
            style: {
              fontSize: ae(l),
              fontFamily: Jt(l),
              maxWidth: "100%",
              minWidth: z ? 120 / r.z : void 0,
              minHeight: z ? 28 / r.z : void 0,
              color: l.textColor
            },
            children: z ? c("text-center whitespace-nowrap") : /* @__PURE__ */ S("span", { dangerouslySetInnerHTML: { __html: D } }, "canvas-view")
          }
        ) }) }, l.id);
      }
      const C = e.has(l.id), N = ne(l);
      return /* @__PURE__ */ S("div", { "data-canvas-paint-id": l.id, className: "absolute top-0 left-0 origin-top-left", style: w, children: /* @__PURE__ */ S(
        "div",
        {
          "data-canvas-locked": l.locked ? "true" : void 0,
          "data-canvas-shape-id": l.id,
          "data-canvas-shape-type": l.type,
          "data-canvas-selected": C ? "true" : void 0,
          "data-canvas-text-align": ie(l),
          "data-canvas-text-color": l.textColor,
          "data-canvas-font-size": ae(l),
          "data-canvas-font-family": l.fontFamily === "custom" ? l.customFontFamily ?? "custom" : l.fontFamily ?? "sans",
          "data-canvas-manual-size": l.manualSize ? "true" : void 0,
          "data-canvas-group-id": l.groupId,
          "data-canvas-list-kind": Sl(l),
          onDoubleClick: (M) => {
            M.stopPropagation(), !l.locked && Nl.has(l.type) && u(l.id);
          },
          "data-canvas-x": l.x,
          "data-canvas-y": l.y,
          "data-canvas-width": l.w,
          "data-canvas-height": l.h,
          className: "absolute",
          style: { left: N.minX, top: N.minY, width: N.maxX - N.minX, height: N.maxY - N.minY, transform: l.rotation ? `rotate(${l.rotation}rad)` : void 0, transformOrigin: "center" },
          children: y(l)
        }
      ) }, l.id);
    }),
    e.size === 1 && t.filter((l) => l.type !== "draw" && l.type !== "arrow" && !l.locked && e.has(l.id)).map((l) => {
      const k = ne(l);
      return /* @__PURE__ */ S("div", { "data-canvas-selection-id": l.id, className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ A("div", { className: "absolute", style: { left: k.minX, top: k.minY, width: k.maxX - k.minX, height: k.maxY - k.minY, transform: l.rotation ? `rotate(${l.rotation}rad)` : void 0, transformOrigin: "center" }, children: [
        /* @__PURE__ */ S("div", { "data-canvas-selection-box": "true", className: "absolute -inset-0.5 pointer-events-none", style: { outline: `${2 / r.z}px solid ${st.blue}` } }),
        /* @__PURE__ */ A(Bt, { children: [
          ["nw", "ne", "sw", "se"].map((w) => /* @__PURE__ */ S("div", { "data-canvas-resize-handle": w, onPointerDown: (C) => b(C, l, w), className: "absolute pointer-events-auto z-20 bg-white border-2 border-blue-600 rounded-sm", style: { width: 10 / r.z, height: 10 / r.z, cursor: `${w}-resize`, left: w.includes("w") ? -5 / r.z : void 0, right: w.includes("e") ? -5 / r.z : void 0, top: w.includes("n") ? -5 / r.z : void 0, bottom: w.includes("s") ? -5 / r.z : void 0 } }, w)),
          /* @__PURE__ */ S("div", { onPointerDown: (w) => f(w, l), "data-canvas-rotate-handle": "shape", title: "드래그해서 회전 (Shift로 15도 단위)", className: "absolute pointer-events-auto z-20 bg-blue-600 rounded-full", style: { width: 16 / r.z, height: 16 / r.z, left: "50%", marginLeft: -8 / r.z, top: -hr / r.z, cursor: "grab", touchAction: "none" } })
        ] })
      ] }) }, `selection-${l.id}`);
    }),
    (e.size > 1 || i.some((l) => l.type === "draw" && e.has(l.id))) && (() => {
      const l = i.filter((C) => e.has(C.id));
      if (l.length === 0) return null;
      const k = l.some((C) => !C.locked), w = l.reduce((C, N) => {
        const M = Tt(N);
        return {
          minX: Math.min(C.minX, M.minX),
          minY: Math.min(C.minY, M.minY),
          maxX: Math.max(C.maxX, M.maxX),
          maxY: Math.max(C.maxY, M.maxY)
        };
      }, Tt(l[0]));
      return /* @__PURE__ */ S("div", { "data-canvas-selection-group": "true", className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ S("div", { className: "absolute", style: { left: w.minX, top: w.minY, width: w.maxX - w.minX, height: w.maxY - w.minY, outline: `${2 / r.z}px solid ${st.blue}` }, children: k && /* @__PURE__ */ S("div", { "data-canvas-rotate-handle": "selection", onPointerDown: h, title: "드래그해서 회전 (Shift로 15도 단위)", className: "absolute pointer-events-auto bg-blue-600 rounded-full", style: { width: 16 / r.z, height: 16 / r.z, left: "50%", marginLeft: -8 / r.z, top: -hr / r.z, cursor: "grab", touchAction: "none" } }) }) });
    })(),
    p !== !1 && t.filter((l) => fr.includes(l.type) && (e.has(l.id) || l.id === s || l.locked)).map((l) => {
      const k = ne(l), w = k.maxX - k.minX, C = k.maxY - k.minY, N = Math.min(40 / r.z, Math.max(16 / r.z, Math.min(w, C) * 0.6)), M = 10 / r.z;
      return /* @__PURE__ */ S("div", { className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ S("div", { className: "absolute", style: { left: k.minX, top: k.minY, width: w, height: C, transform: l.rotation ? `rotate(${l.rotation}rad)` : void 0, transformOrigin: "center" }, children: ["n", "s", "w", "e"].map(($) => {
        const z = $ === "n" ? { left: "50%", top: -N / 2, marginLeft: -N / 2 } : $ === "s" ? { left: "50%", bottom: -N / 2, marginLeft: -N / 2 } : $ === "w" ? { top: "50%", left: -N / 2, marginTop: -N / 2 } : { top: "50%", right: -N / 2, marginTop: -N / 2 };
        return /* @__PURE__ */ S(
          "div",
          {
            "data-canvas-connect-dot": $,
            onPointerDown: (I) => d(I, l),
            title: "드래그해서 연결 (관계 생성)",
            className: "absolute pointer-events-auto z-20 flex items-center justify-center",
            style: { ...z, width: N, height: N, cursor: "crosshair" },
            children: /* @__PURE__ */ S("div", { className: "rounded-full bg-blue-600 border-2 border-white shadow-sm", style: { width: M, height: M } })
          },
          `dot-${$}`
        );
      }) }) }, `connect-${l.id}`);
    }),
    e.size === 1 && i.filter((l) => l.type === "arrow" && !l.locked && e.has(l.id)).map((l) => {
      const k = ve(l, o, i), w = (C, N) => ({
        left: (C.x - r.x) * r.z - N / 2,
        top: (C.y - r.y) * r.z - N / 2
      });
      return /* @__PURE__ */ A(Q.Fragment, { children: [
        k.routing === "orthogonal" && k.pathPoints && k.pathPoints.length > 2 ? k.pathPoints.slice(0, -1).map((C, N) => {
          var z;
          const M = (z = k.pathPoints) == null ? void 0 : z[N + 1];
          if (!M) return null;
          const $ = { x: (C.x + M.x) / 2, y: (C.y + M.y) / 2 };
          return /* @__PURE__ */ S("div", { "data-canvas-arrow-segment-handle": N, onPointerDown: (I) => g(I, l, N), title: "드래그해서 직각선 구간 이동", className: "absolute z-50 pointer-events-auto rounded-sm bg-white border-2 border-blue-600", style: { zIndex: t.length + 3, width: 12, height: 12, ...w($, 12), cursor: C.x === M.x ? "ew-resize" : "ns-resize" } }, `segment-${N}`);
        }) : k.routing === "curved" && /* @__PURE__ */ S("div", { "data-canvas-arrow-bend-handle": !0, onPointerDown: (C) => v(C, l), title: "드래그해서 곡선 휘기", className: "absolute z-50 pointer-events-auto rounded-full bg-white border-2 border-blue-600", style: { zIndex: t.length + 3, width: 10, height: 10, left: (k.start.x + k.end.x) / 2 * r.z - r.x * r.z - 5, top: (k.start.y + k.end.y) / 2 * r.z - r.y * r.z - 10, cursor: "grab" } }),
        ["start", "end"].map((C) => {
          const N = C === "start" ? k.start : k.end;
          return /* @__PURE__ */ S("div", { "data-canvas-arrow-endpoint": C, onPointerDown: (M) => m(M, l, C), title: "드래그해서 끝점 이동 (노드 위에 놓으면 연결)", className: "absolute z-50 pointer-events-auto bg-white border-2 border-blue-600 rounded-full", style: { zIndex: t.length + 3, width: 12, height: 12, ...w(N, 12), cursor: "grab" } }, C);
        })
      ] }, `arrow-handles-${l.id}`);
    }),
    i.filter((l) => l.locked).map((l) => {
      const k = ne(l);
      return /* @__PURE__ */ S("div", { "data-canvas-lock-badge": l.id, title: "잠김", "aria-label": "잠긴 개체", className: "absolute pointer-events-none z-40", style: { zIndex: t.length + 4, left: (k.maxX - r.x) * r.z - 18, top: (k.minY - r.y) * r.z + 2 }, children: /* @__PURE__ */ A("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: x ? "#cbd5e1" : "#475569", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
        /* @__PURE__ */ S("rect", { x: "5", y: "11", width: "14", height: "9", rx: "2", fill: x ? "#1e293b" : "#fff" }),
        /* @__PURE__ */ S("path", { d: "M8 11V7a4 4 0 0 1 8 0v4" })
      ] }) }, `lock-badge-${l.id}`);
    }),
    t.filter(Yl).map((l) => {
      var F;
      const k = ne(l), w = l.votes ?? 0, C = ((F = l.comments) == null ? void 0 : F.length) ?? 0, N = l.tags ?? [], M = N.slice(0, 3), $ = N.length - M.length, z = x ? st.slate600 : st.white, I = x ? st.white : st.slate600, L = {
        height: 22,
        display: "flex",
        alignItems: "center",
        background: z,
        color: I,
        fontSize: 12,
        fontWeight: 600,
        lineHeight: 1,
        boxShadow: "0 1px 3px rgba(15,23,42,0.3)"
      };
      return /* @__PURE__ */ A(
        "div",
        {
          "data-canvas-shape-badges": l.id,
          className: "absolute z-40 flex items-center gap-1 pointer-events-none",
          style: {
            zIndex: t.length + 4,
            left: (k.maxX - r.x) * r.z - 6,
            top: (k.minY - r.y) * r.z + 6,
            transform: "translateX(-100%)"
          },
          children: [
            l.link && /* @__PURE__ */ S(
              "a",
              {
                href: l.link,
                target: "_blank",
                rel: "noopener noreferrer",
                "data-canvas-link-badge": "true",
                "aria-label": "링크 열기",
                title: "링크 열기",
                onPointerDown: (D) => D.stopPropagation(),
                onClick: (D) => D.stopPropagation(),
                className: "pointer-events-auto flex items-center justify-center rounded-full shrink-0",
                style: { ...L, width: 22, justifyContent: "center", borderRadius: 999 },
                children: /* @__PURE__ */ A("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                  /* @__PURE__ */ S("path", { d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" }),
                  /* @__PURE__ */ S("path", { d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" })
                ] })
              }
            ),
            w > 0 && /* @__PURE__ */ A("span", { "data-canvas-votes-badge": "true", className: "flex items-center gap-0.5 rounded-full shrink-0", style: { ...L, padding: "0 7px" }, children: [
              /* @__PURE__ */ A("svg", { width: "11", height: "11", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: [
                /* @__PURE__ */ S("path", { d: "M7 10v12" }),
                /* @__PURE__ */ S("path", { d: "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" })
              ] }),
              w
            ] }),
            C > 0 && /* @__PURE__ */ A("span", { "data-canvas-comments-badge": "true", className: "flex items-center gap-0.5 rounded-full shrink-0", style: { ...L, padding: "0 7px" }, children: [
              /* @__PURE__ */ S("svg", { width: "11", height: "11", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ S("path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z" }) }),
              C
            ] }),
            M.map((D) => /* @__PURE__ */ S("span", { "data-canvas-tag-chip": "true", className: "rounded-full px-1.5 shrink-0", style: L, children: D }, D)),
            $ > 0 && /* @__PURE__ */ A("span", { "data-canvas-tag-more": "true", className: "rounded-full px-1.5 shrink-0", style: L, children: [
              "+",
              $
            ] })
          ]
        },
        `meta-${l.id}`
      );
    }),
    a == null ? void 0 : a.map((l) => /* @__PURE__ */ A("div", { className: "absolute pointer-events-none z-40", style: { zIndex: t.length + 4, left: (l.x - r.x) * r.z, top: (l.y - r.y) * r.z, transform: "translate(-2px, -2px)" }, children: [
      /* @__PURE__ */ S("svg", { width: "20", height: "24", viewBox: "0 0 20 24", children: /* @__PURE__ */ S("path", { d: "M 1 1 L 1 18 L 6 13 L 9 20 L 12 19 L 9 12 L 15 12 Z", fill: l.color, stroke: st.white, strokeWidth: "1.5", strokeLinejoin: "round" }) }),
      /* @__PURE__ */ S("div", { className: "mt-1 px-1.5 py-0.5 rounded text-[11px] font-medium text-white whitespace-nowrap", style: { background: l.color }, children: l.name })
    ] }, l.id))
  ] });
}
function El(t, e, n, r, o) {
  var M;
  const i = yt(null), [a, s] = vt({ width: 380, height: 260 });
  ge(() => {
    const $ = i.current;
    if (!$) return;
    const z = () => {
      const L = Math.max(1, Math.ceil($.getBoundingClientRect().width)), F = Math.max(1, Math.ceil($.getBoundingClientRect().height));
      s((D) => D.width === L && D.height === F ? D : { width: L, height: F });
    };
    if (z(), typeof ResizeObserver > "u") return;
    const I = new ResizeObserver(z);
    return I.observe($), () => I.disconnect();
  }, [t, n, e]);
  const p = a.width, x = a.height, c = e.reduce(($, z) => {
    const I = Tt(z);
    return {
      minX: Math.min($.minX, I.minX),
      minY: Math.min($.minY, I.minY),
      maxX: Math.max($.maxX, I.maxX),
      maxY: Math.max($.maxY, I.maxY)
    };
  }, Tt(t)), y = (c.minX - r.x) * r.z, u = (c.minY - r.y) * r.z, v = (c.maxX - r.x) * r.z, g = (c.maxY - r.y) * r.z, b = (e.length > 1 || t.type !== "arrow") && e.some(($) => !$.locked), f = b ? u - hr : u, h = Math.max(8, o.width - p - 8), d = Math.max(8, o.height - x - 8), m = ($, z) => ({ left: Math.min(Math.max(8, $), h), top: Math.min(Math.max(8, z), d) }), l = [
    m((y + v) / 2 - p / 2, f - x - 12),
    m((y + v) / 2 - p / 2, g + 12),
    m((o.width - p) / 2, 12),
    m(y - p - 12, u + (g - u - x) / 2),
    m(v + 12, u + (g - u - x) / 2)
  ], k = n.map(($) => {
    const z = Tt($);
    return { left: (z.minX - r.x) * r.z, top: (z.minY - r.y) * r.z, right: (z.maxX - r.x) * r.z, bottom: (z.maxY - r.y) * r.z };
  });
  if (b && k.push({ left: y, top: f, right: v, bottom: u }), t.type === "arrow") {
    const $ = ve(t, new Map(n.map((F) => [F.id, F])), n), z = $.routing === "orthogonal" && $.pathPoints ? po($.pathPoints) : { x: ($.start.x + $.end.x) / 2, y: ($.start.y + $.end.y) / 2 }, I = 180 * r.z, L = 36 * r.z;
    k.push({
      left: (z.x - r.x) * r.z - I / 2,
      top: (z.y - r.y) * r.z - L / 2,
      right: (z.x - r.x) * r.z + I / 2,
      bottom: (z.y - r.y) * r.z + L / 2
    });
  }
  const w = l[0], C = ($, z) => {
    const I = Math.max(0, Math.min($.left + p, z.right) - Math.max($.left, z.left)), L = Math.max(0, Math.min($.top + x, z.bottom) - Math.max($.top, z.top));
    return I * L;
  }, N = ((M = l.map(($) => ({
    candidate: $,
    overlap: k.reduce((z, I) => z + C($, I), 0),
    distance: Math.hypot($.left - w.left, $.top - w.top)
  })).sort(($, z) => $.overlap - z.overlap || $.distance - z.distance)[0]) == null ? void 0 : M.candidate) ?? w;
  return { inspectorRef: i, position: N };
}
function vo(t) {
  var e;
  return t.type === "card" && ((e = t.category) == null ? void 0 : e.toLowerCase()) === "diagram";
}
function Tl(t) {
  const e = t.type === "image" ? [] : ["color"];
  return t.type === "arrow" ? e.push("arrow") : t.type !== "image" && t.type !== "draw" && e.push("text"), e.push("arrange"), vo(t) && e.push("diagram"), e;
}
function Ld(t) {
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
const Ll = "#3b82f6";
function rn(t, e, n) {
  return Math.min(n, Math.max(e, t));
}
function sr(t) {
  return Math.round(rn(t, 0, 255)).toString(16).padStart(2, "0");
}
function Dl(t) {
  const e = t.trim().endsWith("%"), n = Number.parseFloat(t);
  return Number.isFinite(n) ? e ? n * 2.55 : n : 0;
}
function Mn(t) {
  var i, a;
  const e = t.trim().toLowerCase(), n = (i = e.match(/^#([0-9a-f]{3,8})$/i)) == null ? void 0 : i[1];
  if (n)
    return n.length === 3 || n.length === 4 ? `#${n.slice(0, 3).split("").map((s) => `${s}${s}`).join("")}` : `#${n.slice(0, 6)}`;
  const r = (a = e.match(/^rgba?\(([^)]+)\)$/)) == null ? void 0 : a[1];
  if (r) {
    const s = r.split(/[,/\s]+/).filter(Boolean).slice(0, 3).map(Dl);
    if (s.length === 3) return `#${s.map(sr).join("")}`;
  }
  return {
    black: "#000000",
    blue: "#0000ff",
    green: "#008000",
    red: "#ff0000",
    white: "#ffffff",
    yellow: "#ffff00"
  }[e] ?? Ll;
}
function di(t) {
  const e = Mn(t).slice(1), n = Number.parseInt(e.slice(0, 2), 16) / 255, r = Number.parseInt(e.slice(2, 4), 16) / 255, o = Number.parseInt(e.slice(4, 6), 16) / 255, i = Math.max(n, r, o), a = Math.min(n, r, o), s = i - a;
  let p = 0;
  return s !== 0 && (i === n ? p = 60 * ((r - o) / s % 6) : i === r ? p = 60 * ((o - n) / s + 2) : p = 60 * ((n - r) / s + 4)), p < 0 && (p += 360), { hue: p, saturation: i === 0 ? 0 : s / i, value: i };
}
function hi({ hue: t, saturation: e, value: n }) {
  const r = (t % 360 + 360) % 360, o = n * e, i = o * (1 - Math.abs(r / 60 % 2 - 1)), a = n - o;
  let s = 0, p = 0, x = 0;
  return r < 60 ? [s, p, x] = [o, i, 0] : r < 120 ? [s, p, x] = [i, o, 0] : r < 180 ? [s, p, x] = [0, o, i] : r < 240 ? [s, p, x] = [0, i, o] : r < 300 ? [s, p, x] = [i, 0, o] : [s, p, x] = [o, 0, i], `#${sr((s + a) * 255)}${sr((p + a) * 255)}${sr((x + a) * 255)}`;
}
function Fl(t, e) {
  return Math.abs(t.hue - e.hue) < 0.01 && Math.abs(t.saturation - e.saturation) < 1e-3 && Math.abs(t.value - e.value) < 1e-3;
}
function Ca({ value: t, onChange: e, onPickWhite: n }) {
  const [r, o] = vt(() => di(t)), i = yt(null), a = yt(null), s = yt(null);
  Wt(() => {
    const m = di(t);
    o((l) => Fl(l, m) ? l : m);
  }, [t]);
  const p = (m) => {
    o(m), e(hi(m));
  }, x = (m) => {
    var N;
    const l = (N = i.current) == null ? void 0 : N.getBoundingClientRect();
    if (!l) return;
    const k = m.clientX - (l.left + l.width / 2), w = m.clientY - (l.top + l.height / 2), C = Math.atan2(w, k) * 180 / Math.PI + 90;
    p({ ...r, hue: (C + 360) % 360 });
  }, c = (m) => {
    var k;
    const l = (k = a.current) == null ? void 0 : k.getBoundingClientRect();
    l && p({
      ...r,
      saturation: rn((m.clientX - l.left) / l.width, 0, 1),
      value: rn(1 - (m.clientY - l.top) / l.height, 0, 1)
    });
  }, y = (m, l) => {
    var k, w;
    l.button !== 0 && l.pointerType !== "touch" || (l.preventDefault(), l.stopPropagation(), s.current = m, (w = (k = l.currentTarget).setPointerCapture) == null || w.call(k, l.pointerId), m === "hue" ? x(l) : c(l));
  }, u = (m) => {
    s.current && (m.preventDefault(), s.current === "hue" ? x(m) : c(m));
  }, v = (m) => {
    var l, k;
    s.current = null;
    try {
      (k = (l = m.currentTarget).releasePointerCapture) == null || k.call(l, m.pointerId);
    } catch {
      return;
    }
  }, g = (r.hue - 90) * Math.PI / 180, b = 53, f = {
    left: 66 + Math.cos(g) * b,
    top: 66 + Math.sin(g) * b
  }, h = hi({ hue: r.hue, saturation: 1, value: 1 }), d = (m) => p({ ...r, hue: (r.hue + m + 360) % 360 });
  return /* @__PURE__ */ A("div", { className: "canvas-color-wheel", "data-canvas-color-wheel": !0, children: [
    /* @__PURE__ */ A(
      "div",
      {
        ref: i,
        className: "canvas-color-wheel-hue",
        role: "slider",
        "aria-label": "색상 색상환",
        "aria-valuemin": 0,
        "aria-valuemax": 360,
        "aria-valuenow": Math.round(r.hue),
        tabIndex: 0,
        onPointerDown: (m) => y("hue", m),
        onPointerMove: u,
        onPointerUp: v,
        onKeyDown: (m) => {
          (m.key === "ArrowLeft" || m.key === "ArrowDown") && (m.preventDefault(), d(-1)), (m.key === "ArrowRight" || m.key === "ArrowUp") && (m.preventDefault(), d(1));
        },
        children: [
          /* @__PURE__ */ S("div", { className: "canvas-color-wheel-core", style: { background: t } }),
          /* @__PURE__ */ S("span", { className: "canvas-color-wheel-hue-marker", style: { left: f.left, top: f.top } })
        ]
      }
    ),
    /* @__PURE__ */ S(
      "div",
      {
        ref: a,
        className: "canvas-color-wheel-sv",
        role: "slider",
        "aria-label": "채도와 밝기",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(r.saturation * r.value * 100),
        tabIndex: 0,
        style: { backgroundColor: h },
        onPointerDown: (m) => y("sv", m),
        onPointerMove: u,
        onPointerUp: v,
        onKeyDown: (m) => {
          const l = m.shiftKey ? 0.1 : 0.02;
          m.key === "ArrowLeft" && (m.preventDefault(), p({ ...r, saturation: rn(r.saturation - l, 0, 1) })), m.key === "ArrowRight" && (m.preventDefault(), p({ ...r, saturation: rn(r.saturation + l, 0, 1) })), m.key === "ArrowDown" && (m.preventDefault(), p({ ...r, value: rn(r.value - l, 0, 1) })), m.key === "ArrowUp" && (m.preventDefault(), p({ ...r, value: rn(r.value + l, 0, 1) }));
        },
        children: /* @__PURE__ */ S("span", { className: "canvas-color-wheel-sv-marker", style: { left: `${r.saturation * 100}%`, top: `${(1 - r.value) * 100}%` } })
      }
    ),
    /* @__PURE__ */ A("div", { className: "canvas-color-wheel-value", "aria-live": "polite", children: [
      /* @__PURE__ */ S("span", { className: "canvas-color-wheel-preview", style: { background: t }, "aria-hidden": "true" }),
      /* @__PURE__ */ S("span", { children: Mn(t).toUpperCase() }),
      /* @__PURE__ */ S(
        "button",
        {
          type: "button",
          className: "canvas-color-preset",
          "aria-pressed": Mn(t) === "#ffffff",
          onClick: () => {
            p({ ...r, saturation: 0, value: 1 }), n == null || n();
          },
          style: { marginInlineStart: "auto", background: "#ffffff", color: "#0f172a", width: "auto", height: 36, paddingInline: 14, fontSize: 13 },
          children: "흰색"
        }
      )
    ] })
  ] });
}
function Ol({ s: t, isDarkMode: e, editing: n, installedFontFamilies: r, patchSelected: o, applyFormat: i, applyList: a, applyCustomFontFamily: s }) {
  const p = ae(t), x = e ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100";
  return /* @__PURE__ */ A(Bt, { children: [
    "      ",
    /* @__PURE__ */ A("div", { className: "flex flex-wrap items-center gap-2 pointer-events-none", children: [
      /* @__PURE__ */ S("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "텍스트" }),
      /* @__PURE__ */ A("label", { title: "글씨 색", className: "pointer-events-auto w-8 h-8 rounded-lg border relative overflow-hidden cursor-pointer flex items-center justify-center text-[11px] font-bold shadow-sm", style: { background: Ae(t), color: st.white, mixBlendMode: "normal" }, children: [
        /* @__PURE__ */ S("span", { "aria-hidden": "true", children: "A" }),
        /* @__PURE__ */ S("input", { "data-canvas-control": "text-color", type: "color", "aria-label": "글씨 색", value: t.textColor ?? Ae(t), onChange: (c) => o({ textColor: c.target.value }), className: "absolute inset-0 opacity-0 cursor-pointer" })
      ] }),
      /* @__PURE__ */ A("div", { className: `pointer-events-none flex items-center gap-0.5 px-1 rounded-lg border ${e ? "border-slate-700 bg-slate-950/60" : "border-slate-200 bg-slate-50"}`, children: [
        /* @__PURE__ */ S("span", { className: "px-1 text-[10px] font-medium opacity-60", children: "크기" }),
        /* @__PURE__ */ S("button", { type: "button", title: "글씨 작게", "aria-label": "글씨 작게", onClick: () => o({ fontSize: Math.max(8, p - 2) }), className: `pointer-events-auto w-7 h-7 rounded-md flex items-center justify-center ${x}`, children: /* @__PURE__ */ S(Ai, { className: "w-3.5 h-3.5" }) }),
        /* @__PURE__ */ S("span", { className: "pointer-events-none w-8 text-center text-xs font-semibold tabular-nums", children: p }),
        /* @__PURE__ */ S("button", { type: "button", title: "글씨 크게", "aria-label": "글씨 크게", onClick: () => o({ fontSize: Math.min(96, p + 2) }), className: `pointer-events-auto w-7 h-7 rounded-md flex items-center justify-center ${x}`, children: /* @__PURE__ */ S(Wi, { className: "w-3.5 h-3.5" }) })
      ] }),
      /* @__PURE__ */ A("label", { className: `pointer-events-auto relative flex items-center h-8 rounded-lg border ${e ? "bg-slate-950 border-slate-700" : "bg-white border-slate-200"}`, children: [
        /* @__PURE__ */ S("select", { title: "글꼴", "aria-label": "글꼴", value: t.fontFamily ?? "sans", onChange: (c) => {
          const y = Ml(c.target.value);
          o(y === "custom" ? { fontFamily: "custom", customFontFamily: t.customFontFamily } : { fontFamily: y, customFontFamily: void 0 });
        }, className: `h-full min-w-20 appearance-none bg-transparent rounded-lg text-xs font-medium pl-2 pr-7 outline-none ${e ? "text-slate-200" : "text-slate-700"}`, children: ml.map((c) => /* @__PURE__ */ S("option", { value: c, className: e ? "bg-slate-900 text-slate-200" : "bg-white text-slate-800", children: Ie[c].label }, c)) }),
        /* @__PURE__ */ S(Ps, { className: "pointer-events-none absolute right-1.5 w-3.5 h-3.5 opacity-60" })
      ] }),
      t.fontFamily === "custom" && /* @__PURE__ */ A(Bt, { children: [
        /* @__PURE__ */ S("input", { type: "text", list: `canvas-font-families-${t.id}`, title: "폰트 직접입력", "aria-label": "폰트 직접입력", defaultValue: t.customFontFamily ?? "", onBlur: (c) => s(c.target.value), onChange: (c) => c.currentTarget.value && s(c.currentTarget.value), onKeyDown: (c) => {
          c.key === "Enter" && (c.preventDefault(), s(c.currentTarget.value));
        }, onDoubleClick: (c) => c.stopPropagation(), onPointerDown: (c) => c.stopPropagation(), placeholder: "Noto Sans KR", className: `pointer-events-auto h-8 w-44 rounded-lg border px-2 text-xs ${e ? "bg-slate-950 border-slate-700" : "bg-white border-slate-200"}` }),
        /* @__PURE__ */ S("datalist", { id: `canvas-font-families-${t.id}`, children: r.map((c) => /* @__PURE__ */ S("option", { value: c }, c)) })
      ] })
    ] }),
    /* @__PURE__ */ A("div", { className: `flex flex-wrap items-center gap-2 pt-1.5 border-t pointer-events-none ${e ? "border-slate-700" : "border-slate-100"}`, children: [
      /* @__PURE__ */ S("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "문단" }),
      /* @__PURE__ */ S("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [["left", Hi, "왼쪽 정렬"], ["center", Ki, "가운데 정렬"], ["right", Bi, "오른쪽 정렬"]].map(([c, y, u]) => /* @__PURE__ */ S("button", { type: "button", "aria-label": u, title: u, onClick: () => o({ textAlign: c }), className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${ie(t) === c ? "bg-blue-600 text-white shadow-sm" : x}`, children: /* @__PURE__ */ S(y, { className: "w-4 h-4" }) }, c)) }),
      n && /* @__PURE__ */ A(Bt, { children: [
        /* @__PURE__ */ S("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "목록" }),
        /* @__PURE__ */ S("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [["bullet", Es, "글머리표 목록"], ["dash", null, "대시 목록"], ["number", Ts, "번호 목록"]].map(([c, y, u]) => /* @__PURE__ */ S("button", { type: "button", onClick: () => a(c), "aria-label": u, title: u, className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${x}`, children: y ? /* @__PURE__ */ S(y, { className: "w-4 h-4" }) : /* @__PURE__ */ S("span", { className: "text-base leading-none", children: "–" }) }, c)) }),
        /* @__PURE__ */ S("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [{ cmd: "bold", Icon: Ls, label: "굵게" }, { cmd: "italic", Icon: Ds, label: "기울임" }, { cmd: "underline", Icon: Fs, label: "밑줄" }].map(({ cmd: c, Icon: y, label: u }) => /* @__PURE__ */ S("button", { type: "button", onClick: () => i(c), "aria-label": u, title: u, className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${x}`, children: /* @__PURE__ */ S(y, { className: "w-4 h-4" }) }, c)) })
      ] })
    ] })
  ] });
}
const _l = [2, 4, 6, 8], fi = Math.PI / 12;
function Al(t) {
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
      return Ia(t);
  }
}
function pi(t) {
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
      return Ia(t);
  }
}
function Ia(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function Wr(t) {
  return t.type === "note" || t.type === "card" || t.type === "rect" || t.type === "ellipse" || t.type === "triangle" || t.type === "diamond" || t.type === "hexagon" || t.type === "star";
}
function mi(t) {
  return t.type === "draw" || t.type === "arrow" || t.type === "frame" || t.type === "rect" || t.type === "ellipse" || t.type === "triangle" || t.type === "diamond" || t.type === "hexagon" || t.type === "star";
}
function Wl({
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
  setShowPalette: c,
  setActiveColor: y,
  patchSelected: u,
  applyFormat: v,
  applyList: g,
  applyCustomFontFamily: b,
  onClose: f
}) {
  var K;
  const h = a ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100", d = e.length > 1, m = e.some((O) => !!O.groupId), l = t.type === "draw", k = l || mi(t) && !Wr(t) ? "stroke" : Wr(t) ? "fill" : "text", [w, C] = vt(k), [N, M] = vt("");
  ge(() => C(k), [k, t.id]);
  const $ = w === "text" ? Ae(t) : w === "stroke" ? t.strokeColor ?? (t.color ? Et[t.color].border : st.ink) : Sn(t);
  ge(() => M(Mn($).toUpperCase()), [$]);
  const z = Mn($), I = (O) => {
    u(l || w === "stroke" ? { strokeColor: O } : w === "text" ? { textColor: O } : { fillColor: O });
  }, L = (O) => {
    y(O), u(l || w === "stroke" ? { color: O, strokeColor: void 0 } : w === "text" ? { textColor: Et[O].text } : { color: O, fillColor: void 0 }), c(!1);
  }, { inspectorRef: F, position: D } = El(t, e, r, o, i), W = e.every(Al), it = new Set(e.map(pi)).size === 1 ? pi(t) : void 0, bt = Tl(t), Ct = t.type === "image" ? "arrange" : t.type === "arrow" ? "arrow" : bt[0] ?? "color", [wt, lt] = vt(Ct);
  ge(() => {
    bt.includes(wt) || lt(Ct);
  }, [Ct, bt, wt]);
  const dt = t.type === "arrow" && !!((K = t.orthogonalWaypoints) != null && K.length), Mt = t.type === "arrow" ? t.arrowStart ?? "none" : "none", St = t.type === "arrow" ? t.arrowEnd ?? "arrow" : "arrow", H = (O, rt, Nt, Y, q = Y) => /* @__PURE__ */ S("button", { type: "button", title: Y, "aria-label": q, onClick: Nt, className: `h-7 min-w-9 px-2 rounded text-[11px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 ${rt ? "bg-blue-600 text-white" : h}`, children: O }), B = (O, rt = "") => /* @__PURE__ */ S("span", { className: `px-1 text-[10px] font-semibold tracking-wide opacity-60 ${rt}`, children: O }), j = (O, rt, Nt, Y, q = !1) => /* @__PURE__ */ S(
    "button",
    {
      type: "button",
      title: rt,
      "aria-label": rt,
      disabled: !Y,
      onClick: Nt,
      className: `w-8 h-8 rounded-lg flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default ${q ? "text-rose-500 hover:bg-rose-500/10" : h}`,
      children: /* @__PURE__ */ S(O, { className: "w-4 h-4" })
    }
  ), G = { color: "색상", text: "텍스트", arrow: "선", arrange: "정렬", diagram: "Diagram" };
  return /* @__PURE__ */ A("div", { ref: F, "data-canvas-inspector": l ? "draw" : "text", className: `absolute z-40 pointer-events-auto flex flex-col gap-1.5 p-2 rounded-xl border shadow-xl backdrop-blur-sm max-w-[calc(100vw-2rem)] ${a ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-200 text-slate-700"}`, style: { left: D.left, top: D.top }, onPointerDown: (O) => {
    O.stopPropagation();
    const rt = O.target instanceof Element ? O.target : null;
    rt != null && rt.closest("input, select, textarea") || O.preventDefault();
  }, onClick: (O) => O.stopPropagation(), children: [
    d ? /* @__PURE__ */ A("div", { className: "flex items-center gap-1 px-1 text-[11px] font-semibold opacity-70", children: [
      /* @__PURE__ */ A("span", { className: "flex-1", children: [
        e.length,
        "개 선택됨"
      ] }),
      f && /* @__PURE__ */ S("button", { type: "button", title: "설정 닫기", "aria-label": "설정 닫기", onClick: f, className: `w-10 h-10 rounded-lg flex items-center justify-center ${h}`, children: "×" })
    ] }) : /* @__PURE__ */ A("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ S("div", { className: "flex flex-wrap items-center gap-1 pointer-events-auto flex-1", role: "tablist", "aria-label": "선택 개체 도구 그룹", children: bt.map((O) => /* @__PURE__ */ S("button", { type: "button", role: "tab", "aria-selected": wt === O, onClick: () => lt(O), className: `h-7 px-2.5 rounded-lg text-[11px] font-semibold transition-colors ${wt === O ? "bg-blue-600 text-white" : h}`, children: G[O] }, O)) }),
      f && /* @__PURE__ */ S("button", { type: "button", title: "설정 닫기", "aria-label": "설정 닫기", onClick: f, className: `w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${h}`, children: "×" })
    ] }),
    /* @__PURE__ */ A("div", { className: "relative flex items-center gap-1.5 pointer-events-none", style: { display: d || wt === "color" ? void 0 : "none" }, children: [
      /* @__PURE__ */ S("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: l ? "그리기" : "색상" }),
      /* @__PURE__ */ S("button", { type: "button", title: l ? "그리기 무지개 컬러휠" : "무지개 컬러휠", "aria-label": l ? "그리기 무지개 컬러휠" : "무지개 컬러휠", onClick: () => c((O) => !O), className: `pointer-events-auto w-8 h-8 rounded-lg border flex items-center justify-center transition-colors ${a ? "border-slate-700 hover:bg-slate-800" : "border-slate-200 hover:bg-slate-50"}`, children: /* @__PURE__ */ S("span", { className: "canvas-color-wheel-trigger", "aria-hidden": "true", children: /* @__PURE__ */ S("span", { className: "canvas-color-wheel-trigger-dot", style: { background: z } }) }) }),
      p && /* @__PURE__ */ A("div", { "data-canvas-color-popover": !0, className: `pointer-events-auto absolute left-0 top-10 z-50 flex flex-col gap-2 p-2.5 rounded-xl border shadow-xl ${a ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`, children: [
        !l && /* @__PURE__ */ A("div", { className: "canvas-color-targets", role: "tablist", "aria-label": "세부 색상 대상", children: [
          Wr(t) && /* @__PURE__ */ S("button", { type: "button", role: "tab", "aria-selected": w === "fill", onClick: () => C("fill"), className: w === "fill" ? "is-active" : "", children: "배경" }),
          mi(t) && /* @__PURE__ */ S("button", { type: "button", role: "tab", "aria-selected": w === "stroke", onClick: () => C("stroke"), className: w === "stroke" ? "is-active" : "", children: "선" }),
          /* @__PURE__ */ S("button", { type: "button", role: "tab", "aria-selected": w === "text", onClick: () => C("text"), className: w === "text" ? "is-active" : "", children: "글씨" })
        ] }),
        /* @__PURE__ */ S("div", { className: "canvas-color-presets", "aria-label": "기본 색상", children: vr.map((O) => /* @__PURE__ */ S("button", { type: "button", title: Et[O].label, "aria-label": `색 ${Et[O].label}`, onClick: () => L(O), className: "canvas-color-preset", style: { background: Et[O][w === "stroke" ? "border" : w === "text" ? "text" : "bg"], borderColor: Et[O].border, outline: t.color === O && !t.fillColor && !t.strokeColor ? `2px solid ${st.blue}` : void 0, outlineOffset: 1 } }, O)) }),
        /* @__PURE__ */ S(Ca, { value: $, onChange: I, onPickWhite: () => c(!1) }),
        /* @__PURE__ */ A("label", { className: "canvas-color-hex", children: [
          /* @__PURE__ */ S("span", { children: "#" }),
          /* @__PURE__ */ S(
            "input",
            {
              "data-canvas-control": "color-hex",
              type: "text",
              inputMode: "text",
              "aria-label": "HEX 색상",
              value: N.replace(/^#/, ""),
              onChange: (O) => {
                const rt = O.currentTarget.value.replace(/[^0-9a-f]/gi, "").slice(0, 6);
                M(`#${rt}`.toUpperCase()), rt.length === 6 && I(`#${rt}`);
              },
              onBlur: () => M(Mn($).toUpperCase()),
              onPointerDown: (O) => O.stopPropagation(),
              className: "canvas-color-hex-input"
            }
          )
        ] })
      ] })
    ] }),
    !d && wt !== "color" && !l && /* @__PURE__ */ A(Bt, { children: [
      wt === "text" && /* @__PURE__ */ S(Ol, { s: t, isDarkMode: a, editing: s, installedFontFamilies: x, patchSelected: u, applyFormat: v, applyList: g, applyCustomFontFamily: b }),
      (wt === "arrange" && t.type === "card" || wt === "arrow" && t.type === "arrow") && /* @__PURE__ */ A("div", { className: `flex flex-wrap items-center gap-2 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
        t.type === "card" && /* @__PURE__ */ A(Bt, { children: [
          /* @__PURE__ */ S("div", { className: `w-px h-6 ${a ? "bg-slate-700" : "bg-slate-200"}` }),
          /* @__PURE__ */ S("input", { type: "text", title: "카드 Type", "aria-label": "카드 Type", value: t.category ?? "", placeholder: "TYPE", onPointerDown: (O) => O.stopPropagation(), onChange: (O) => u({ category: O.target.value.toUpperCase() }), className: `h-7 w-24 rounded text-[11px] px-1.5 border uppercase ${a ? "bg-slate-950 border-slate-700 text-slate-200" : "bg-white border-slate-200 text-slate-700"}` })
        ] }),
        t.type === "arrow" && /* @__PURE__ */ A("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ A("div", { className: "flex items-center gap-1", children: [
            B("경로"),
            H("직선", (t.routing ?? "straight") === "straight", () => u({ routing: "straight", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직선"),
            H("직각", t.routing === "orthogonal", () => u({ routing: "orthogonal", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직각: 자동으로 장애물 회피"),
            H("곡선", (t.routing ?? "") === "curved", () => u({ routing: "curved", bend: t.bend || 60, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "곡선"),
            dt && H("자동", !1, () => u({ routing: "orthogonal", orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직각 경로를 자동으로 다시 계산")
          ] }),
          /* @__PURE__ */ A("div", { className: "flex items-center gap-1", children: [
            B("선"),
            H("—", (t.strokeStyle ?? "solid") === "solid", () => u({ strokeStyle: "solid" }), "실선"),
            H("- -", t.strokeStyle === "dashed", () => u({ strokeStyle: "dashed" }), "파선"),
            H("···", t.strokeStyle === "dotted", () => u({ strokeStyle: "dotted" }), "점선")
          ] }),
          /* @__PURE__ */ A("div", { className: "flex items-center gap-1", children: [
            B("시작"),
            H(Mt === "none" ? "○" : Mt === "dot" ? "●" : "◀", Mt !== "none", () => u({ arrowStart: Mt === "none" ? "arrow" : Mt === "arrow" ? "dot" : "none" }), "시작점 표식", `시작점 표식: ${Mt === "none" ? "없음" : Mt === "dot" ? "점" : "화살표"}`)
          ] }),
          /* @__PURE__ */ A("div", { className: "flex items-center gap-1", children: [
            B("끝"),
            H(St === "none" ? "○" : St === "dot" ? "●" : "▶", St !== "none", () => u({ arrowEnd: St === "arrow" ? "dot" : St === "dot" ? "none" : "arrow" }), "끝점 표식", `끝점 표식: ${St === "none" ? "없음" : St === "dot" ? "점" : "화살표"}`)
          ] })
        ] })
      ] }),
      wt === "diagram" && /* @__PURE__ */ S("div", { className: `pt-1.5 border-t text-[11px] opacity-70 ${a ? "border-slate-700" : "border-slate-100"}`, children: "Mermaid 소스는 오른쪽 Diagram 편집기에서 수정할 수 있습니다." })
    ] }),
    (d || wt === "arrange") && /* @__PURE__ */ A("div", { className: "flex flex-wrap items-center gap-1 pointer-events-auto", children: [
      j(As, "맨 앞으로", () => n.reorderSelected("front"), !0),
      j(Gi, "앞으로", () => n.reorderSelected("forward"), !0),
      j(Vi, "뒤로", () => n.reorderSelected("backward"), !0),
      j(Ws, "맨 뒤로", () => n.reorderSelected("back"), !0)
    ] }),
    W && (d || wt === "color" || wt === "arrow") && /* @__PURE__ */ A("div", { className: `flex flex-wrap items-center gap-1 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
      B("굵기"),
      _l.map((O) => /* @__PURE__ */ S(Q.Fragment, { children: H(String(O), it === O, () => u({ strokeWidth: O }), `굵기 ${O}`) }, O))
    ] }),
    /* @__PURE__ */ A("div", { className: `canvas-selection-actions flex flex-wrap items-center gap-1 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
      B("선택", "canvas-selection-label"),
      /* @__PURE__ */ A("div", { className: "canvas-selection-action-buttons flex flex-wrap items-center gap-1 pointer-events-auto", children: [
        j(ji, "그룹 (Ctrl+G)", n.group, d),
        j(Os, "그룹 해제 (Ctrl+Shift+G)", n.ungroup, m),
        j(_s, "복사 (Ctrl+C)", n.copySelected, !0),
        j(Hs, "붙여넣기 (Ctrl+V)", () => {
          n.pasteClipboard();
        }, !0),
        j(Zr, "복제", n.duplicateSelected, !0),
        j(Ri, "잠금/잠금 해제 (⇧⌘L)", n.toggleLocked, !0),
        j(Ks, "왼쪽으로 15도 회전", () => n.rotateSelected(-fi), !0),
        j(qi, "오른쪽으로 15도 회전", () => n.rotateSelected(fi), !0),
        j(Bs, "회전 초기화", () => n.rotateSelected(0), !0),
        j(Ui, "삭제 (Delete)", n.deleteSelected, !0, !0)
      ] })
    ] })
  ] });
}
const Hl = [2, 4, 6, 8], Kl = ["small", "medium", "large"], xi = { small: "작게", medium: "보통", large: "크게" }, er = 28, Zt = 36, Bl = [
  { tool: "draw", label: "펜", Icon: Zi },
  { tool: "highlighter", label: "형광펜", Icon: Rs },
  { tool: "eraser", label: "지우개", Icon: Us },
  { tool: "lasso", label: "올가미 선택", Icon: Gs }
], jl = [
  { key: "raw", label: "필압 펜", Icon: Zi },
  { key: "smoothed", label: "매끈한 펜", Icon: qs }
], Xa = "chois_canvas_strip_layout", gi = { orientation: "horizontal", position: null };
function Rl() {
  try {
    const t = typeof window > "u" ? null : window.localStorage.getItem(Xa);
    if (!t) return gi;
    const e = JSON.parse(t), n = e.orientation === "vertical" ? "vertical" : "horizontal", r = e.position && Number.isFinite(e.position.x) && Number.isFinite(e.position.y) ? { x: e.position.x, y: e.position.y } : null;
    return { orientation: n, position: r };
  } catch {
    return gi;
  }
}
function vi(t) {
  try {
    typeof window < "u" && window.localStorage.setItem(Xa, JSON.stringify(t));
  } catch {
  }
}
function Hr(t, e, n) {
  return {
    x: Math.round(Math.min(Math.max(8, t.x), Math.max(8, n.width - e.width - 8))),
    y: Math.round(Math.min(Math.max(8, t.y), Math.max(8, n.height - e.height - 8)))
  };
}
function Ul(t) {
  return t === "draw" || t === "highlighter" || t === "eraser" || t === "lasso";
}
function io(t, e) {
  return { boxShadow: `0 0 0 2px ${e ? "#0f172a" : "#ffffff"}, 0 0 0 4px ${t}` };
}
function Gl({
  tool: t,
  activeColor: e,
  customColor: n,
  onSelectCustomColor: r,
  drawStrokeWidth: o,
  drawInkStyle: i,
  objectSnapEnabled: a,
  onSelectInkStyle: s,
  onSelectObjectSnap: p,
  openPanel: x,
  onOpenPanelChange: c,
  isDarkMode: y,
  onSelectColor: u,
  onSelectStrokeWidth: v,
  onSelectTool: g,
  eraserSettings: b,
  onSelectEraserSettings: f,
  holdToShape: h,
  onSelectHoldToShape: d,
  fastPenInput: m,
  onSelectFastPenInput: l
}) {
  const [k, w] = vt(null), C = x === void 0 ? k : x, N = (T) => {
    c ? c(T) : w(T);
  }, [M, $] = vt(Rl), z = yt(null), I = yt(null), L = yt(null), F = Ul(t), D = M.orientation === "vertical", W = (T) => {
    $(T), vi(T);
  }, X = () => {
    const T = z.current, V = (T == null ? void 0 : T.offsetParent) ?? (T == null ? void 0 : T.parentElement);
    return !T || !V ? null : { wrapper: T.getBoundingClientRect(), container: V.getBoundingClientRect() };
  };
  ge(() => {
    if (!F || !M.position) return;
    const T = X();
    if (!T || T.container.width === 0) return;
    const V = Hr(M.position, T.wrapper, T.container);
    (V.x !== M.position.x || V.y !== M.position.y) && W({ ...M, position: V });
  });
  const it = (T) => {
    const V = X();
    if (V) {
      T.preventDefault(), L.current = {
        pointerId: T.pointerId,
        startX: T.clientX,
        startY: T.clientY,
        originX: V.wrapper.left - V.container.left,
        originY: V.wrapper.top - V.container.top
      };
      try {
        T.currentTarget.setPointerCapture(T.pointerId);
      } catch {
      }
    }
  }, bt = (T) => {
    const V = L.current;
    if (!V || V.pointerId !== T.pointerId) return;
    const nt = X();
    if (!nt) return;
    const pt = Hr(
      { x: V.originX + T.clientX - V.startX, y: V.originY + T.clientY - V.startY },
      nt.wrapper,
      nt.container
    );
    $((_t) => ({ ..._t, position: pt }));
  }, Ct = (T) => {
    !L.current || L.current.pointerId !== T.pointerId || (L.current = null, $((V) => (vi(V), V)));
  }, wt = (T) => {
    const V = T.shiftKey ? 64 : 16, nt = { ArrowLeft: [-V, 0], ArrowRight: [V, 0], ArrowUp: [0, -V], ArrowDown: [0, V] }[T.key];
    if (T.key === "Home") {
      T.preventDefault(), W({ ...M, position: null });
      return;
    }
    if (!nt) return;
    const pt = X();
    if (!pt) return;
    T.preventDefault();
    const _t = M.position ?? { x: pt.wrapper.left - pt.container.left, y: pt.wrapper.top - pt.container.top };
    W({ ...M, position: Hr({ x: _t.x + nt[0], y: _t.y + nt[1] }, pt.wrapper, pt.container) });
  }, lt = yt(null), dt = F && (t === "draw" || t === "highlighter") && C === "settings";
  if (ge(() => {
    var T;
    dt && ((T = lt.current) == null || T.focus());
  }, [dt]), !F) return null;
  const Mt = M.position ? M.position.x > (typeof window > "u" ? 0 : window.innerWidth / 2) : !0, St = t === "draw" || t === "highlighter", H = t === "eraser", B = n ?? Et[e].border, j = t === "highlighter", G = St ? C : null, K = G === "settings" && !D, O = (T) => N(C === T ? null : T), rt = () => {
    var T;
    N(null), (T = I.current) == null || T.focus();
  }, Nt = (T) => {
    T.key === "Escape" && (T.stopPropagation(), rt());
  }, Y = G !== "settings" ? null : (() => {
    const T = o, V = t === "highlighter" ? "highlighter" : "pen", nt = [];
    for (let _t = 12; _t <= 208; _t += 6) nt.push([_t, 28 + Math.sin((_t - 12) / 36) * 11]);
    const pt = i === "raw";
    return {
      d: pt ? fa(nt) : eo(nt, T, V),
      filled: !pt,
      width: V === "highlighter" ? T * 2.5 : T,
      opacity: V === "highlighter" ? 0.35 : 1,
      color: B
    };
  })(), q = y ? "bg-slate-900/90 border-slate-700 text-slate-200 shadow-slate-950/40" : "bg-white/90 border-slate-200 text-slate-700 shadow-slate-300/40", U = y ? "hover:bg-slate-800 text-slate-300" : "hover:bg-slate-100 text-slate-700", tt = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500", ot = /* @__PURE__ */ S(
    "span",
    {
      "aria-hidden": "true",
      style: { width: D ? 24 : 1, height: D ? 1 : 24, flex: "none", alignSelf: "center", background: y ? "#334155" : "#e2e8f0" }
    }
  ), Yt = (T, V, nt = 0) => D ? { display: "grid", gridTemplateColumns: `repeat(${V}, auto)`, gap: T, padding: nt, justifyContent: "center", flex: "none" } : { display: "flex", alignItems: "center", gap: T, padding: nt, flex: "none" }, ft = { background: "#2563eb", color: "#ffffff" }, Xt = (T, V, nt, pt) => /* @__PURE__ */ S(
    "button",
    {
      type: "button",
      "aria-label": T,
      "aria-pressed": V,
      title: pt,
      onClick: nt,
      className: `rounded-lg px-2 py-1 text-xs font-semibold ${tt} ${U}`,
      style: { minHeight: Zt, whiteSpace: "nowrap", flex: "none", ...V ? ft : {} },
      children: T
    },
    T
  ), at = j ? "형광펜 설정" : H ? "지우개 설정" : t === "lasso" ? "올가미 선택" : "펜 설정";
  return /* @__PURE__ */ A(
    "div",
    {
      ref: z,
      "data-canvas-pen-palette": "true",
      "data-canvas-pen-current-color": B,
      "data-canvas-strip-orientation": M.orientation,
      "data-canvas-strip-moved": M.position ? "true" : void 0,
      className: `absolute z-40 pointer-events-auto${M.position ? "" : " top-4"}`,
      style: M.position ? { left: M.position.x, top: M.position.y, maxWidth: "calc(100% - 16px)", maxHeight: "calc(100% - 16px)", display: "flex", flexDirection: "column" } : D ? { right: 16, maxHeight: "calc(100% - 96px)", display: "flex", flexDirection: "column" } : { left: "50%", transform: "translateX(-50%)", maxWidth: "calc(100% - 32px)", maxHeight: "calc(100% - 96px)", display: "flex", flexDirection: "column" },
      onPointerDown: (T) => T.stopPropagation(),
      onClick: (T) => T.stopPropagation(),
      children: [
        /* @__PURE__ */ A(
          "div",
          {
            role: "toolbar",
            "aria-label": at,
            "aria-orientation": M.orientation,
            className: `border backdrop-blur-md ${K ? "" : "shadow-xl"} ${q}`,
            style: {
              display: "flex",
              flexDirection: D ? "column" : "row",
              alignItems: "center",
              gap: 8,
              padding: D ? "10px 6px" : "6px 10px",
              borderRadius: K ? "22px 22px 0 0" : D ? 24 : 999,
              overflowX: D ? "hidden" : "auto",
              overflowY: D ? "auto" : "hidden",
              // Shrinkable inside the flex-column wrapper, so a strip longer than
              // the screen scrolls instead of running off it.
              scrollbarWidth: "none",
              boxSizing: "border-box",
              maxWidth: "100%",
              minHeight: 0,
              minWidth: 0
            },
            children: [
              /* @__PURE__ */ S("div", { style: Yt(0, 2), children: /* @__PURE__ */ S(
                "button",
                {
                  type: "button",
                  "aria-label": "필기 막대 이동",
                  title: "끌어서 옮기기 · 두 번 누르면 원래 자리 · 방향키로도 이동",
                  "data-canvas-strip-grip": "true",
                  onPointerDown: it,
                  onPointerMove: bt,
                  onPointerUp: Ct,
                  onPointerCancel: Ct,
                  onDoubleClick: () => W({ ...M, position: null }),
                  onKeyDown: wt,
                  className: `rounded-lg flex items-center justify-center ${tt} ${U}`,
                  style: { width: D ? Zt : 22, height: D ? 22 : Zt, flex: "none", cursor: "grab", touchAction: "none" },
                  children: /* @__PURE__ */ S(js, { className: "w-4 h-4", "aria-hidden": "true", style: D ? { transform: "rotate(90deg)" } : void 0 })
                }
              ) }),
              g && /* @__PURE__ */ A(Bt, { children: [
                /* @__PURE__ */ S("div", { role: "radiogroup", "aria-label": "필기 도구", style: Yt(2, 2), children: Bl.map(({ tool: T, label: V, Icon: nt }) => {
                  const pt = t === T;
                  return /* @__PURE__ */ S(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": pt,
                      "aria-label": V,
                      title: V,
                      "data-canvas-strip-tool": T,
                      onClick: () => {
                        pt && St ? O("settings") : g(T);
                      },
                      className: `rounded-lg flex items-center justify-center ${tt} ${U}`,
                      style: { width: Zt, height: Zt, flex: "none", ...pt ? ft : {} },
                      children: /* @__PURE__ */ S(nt, { className: "w-4 h-4", "aria-hidden": "true" })
                    },
                    T
                  );
                }) }),
                ot
              ] }),
              St && /* @__PURE__ */ A(Bt, { children: [
                /* @__PURE__ */ A("div", { role: "radiogroup", "aria-label": "펜 색상 선택", style: Yt(6, 3, 4), children: [
                  vr.map((T) => {
                    const V = Et[T], nt = !n && e === T;
                    return /* @__PURE__ */ S(
                      "button",
                      {
                        type: "button",
                        role: "radio",
                        "aria-checked": nt,
                        title: `${V.label} 선택`,
                        "aria-label": V.label,
                        onClick: () => u(T),
                        "data-canvas-pen-color": T,
                        "data-selected": nt ? "true" : void 0,
                        className: `rounded-full ${tt}`,
                        style: {
                          width: er,
                          height: er,
                          flex: "none",
                          backgroundColor: V.border,
                          border: y ? "1px solid #ffffff66" : `1px solid ${V.border}`,
                          ...nt ? io(y && T === "ink" ? "#e2e8f0" : V.border, y) : {}
                        }
                      },
                      T
                    );
                  }),
                  r && /* @__PURE__ */ S(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": !!n,
                      "aria-expanded": G === "wheel",
                      title: "직접 색상 고르기",
                      "aria-label": "직접 색상",
                      "data-canvas-pen-custom-color": "true",
                      "data-selected": n ? "true" : void 0,
                      onClick: () => O("wheel"),
                      className: `relative rounded-full ${tt}`,
                      style: {
                        width: er,
                        height: er,
                        flex: "none",
                        background: "conic-gradient(#ef4444, #f59e0b, #eab308, #22c55e, #06b6d4, #3b82f6, #8b5cf6, #ec4899, #ef4444)",
                        ...n ? io(n, y) : {}
                      },
                      children: n && /* @__PURE__ */ S("span", { className: "absolute rounded-full border-2 border-white", style: { inset: 5, background: n } })
                    }
                  )
                ] }),
                ot,
                /* @__PURE__ */ S("div", { role: "group", "aria-label": "두께", style: Yt(2, 2), children: Hl.map((T) => {
                  const V = o === T;
                  return /* @__PURE__ */ S(
                    "button",
                    {
                      type: "button",
                      title: `두께 ${T}px`,
                      "aria-label": `두께 ${T}px`,
                      "data-canvas-pen-width": T,
                      "aria-pressed": V,
                      onClick: () => v(T),
                      className: `rounded-lg flex items-center justify-center transition-colors ${tt} ${V ? "bg-blue-600 text-white" : U}`,
                      style: { width: Zt, height: Zt },
                      children: /* @__PURE__ */ S(
                        "span",
                        {
                          className: "rounded-full bg-current",
                          style: { width: `${Math.max(3, T + 1)}px`, height: `${Math.max(3, T + 1)}px` }
                        }
                      )
                    },
                    T
                  );
                }) }),
                ot,
                /* @__PURE__ */ S(
                  "button",
                  {
                    ref: I,
                    type: "button",
                    "aria-label": "펜 도구",
                    "aria-expanded": G === "settings",
                    title: "펜 도구",
                    "data-canvas-pen-settings-toggle": "true",
                    onClick: () => O("settings"),
                    className: `rounded-lg flex items-center justify-center ${tt} ${U}`,
                    style: { width: Zt, height: Zt, flex: "none", ...G === "settings" ? ft : {} },
                    children: /* @__PURE__ */ S(Vs, { className: "w-4 h-4", "aria-hidden": "true" })
                  }
                )
              ] }),
              H && b && f && /* @__PURE__ */ A(Bt, { children: [
                /* @__PURE__ */ S("div", { role: "radiogroup", "aria-label": "지우개 크기", style: Yt(2, 1), children: Kl.map((T) => {
                  const V = b.size === T, nt = Math.round(go[T] * 0.8);
                  return /* @__PURE__ */ S(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": V,
                      "aria-label": `지우개 ${xi[T]}`,
                      title: `지우개 ${xi[T]}`,
                      onClick: () => f({ size: T }),
                      className: `rounded-lg flex items-center justify-center ${tt} ${U}`,
                      style: { width: Zt, height: Zt, flex: "none", ...V ? ft : {} },
                      children: /* @__PURE__ */ S("span", { "aria-hidden": "true", style: { width: nt, height: nt, borderRadius: 999, border: "1.5px solid currentColor" } })
                    },
                    T
                  );
                }) }),
                ot,
                Xt(
                  "손글씨만",
                  b.inkOnly,
                  () => f({ inkOnly: !b.inkOnly }),
                  "켜면 메모지·도형·이미지는 지우지 않고 손글씨만 지웁니다"
                ),
                Xt(
                  "획 전체",
                  b.wholeStroke,
                  () => f({ wholeStroke: !b.wholeStroke }),
                  "켜면 닿은 획을 통째로 지웁니다. 끄면 닿은 부분만 지웁니다"
                )
              ] }),
              t === "lasso" && /* @__PURE__ */ S("span", { className: "text-xs font-semibold", style: { whiteSpace: "nowrap", padding: D ? "2px 0" : "0 6px", flex: "none" }, children: "감싸서 선택" }),
              ot,
              /* @__PURE__ */ S(
                "button",
                {
                  type: "button",
                  "aria-label": D ? "가로로 놓기" : "세로로 놓기",
                  title: D ? "필기 막대를 가로로" : "필기 막대를 세로로",
                  "data-canvas-strip-orientation-toggle": "true",
                  onClick: () => {
                    N(null), W({ ...M, orientation: D ? "horizontal" : "vertical" });
                  },
                  className: `rounded-lg flex items-center justify-center ${tt} ${U}`,
                  style: { width: Zt, height: Zt, flex: "none" },
                  children: /* @__PURE__ */ S(qi, { className: "w-4 h-4", "aria-hidden": "true" })
                }
              )
            ]
          }
        ),
        G && /* @__PURE__ */ A(
          "div",
          {
            "data-canvas-pen-color-wheel": G === "wheel" ? "true" : void 0,
            "data-canvas-pen-settings": G === "settings" ? "true" : void 0,
            ref: G === "settings" ? lt : void 0,
            tabIndex: G === "settings" ? -1 : void 0,
            role: G === "settings" ? "dialog" : void 0,
            "aria-label": G === "settings" ? "펜 도구" : void 0,
            onKeyDown: G === "settings" ? Nt : void 0,
            className: `border shadow-xl backdrop-blur-md ${q}`,
            style: {
              position: "absolute",
              // Below a horizontal strip; beside a vertical one, on the side with room.
              ...K ? { top: "100%", left: 0, right: 0, borderTop: 0, borderRadius: "0 0 22px 22px" } : D ? Mt ? { top: 0, right: "calc(100% + 8px)" } : { top: 0, left: "calc(100% + 8px)" } : { top: "calc(100% + 8px)", left: "50%", transform: "translateX(-50%)" },
              padding: 10,
              display: "flex",
              flexDirection: K ? "row" : "column",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              ...K ? {} : { borderRadius: 16 }
            },
            children: [
              G === "wheel" && r && /* @__PURE__ */ S(Ca, { value: B, onChange: r, onPickWhite: () => N(null) }),
              G === "settings" && /* @__PURE__ */ A(Bt, { children: [
                /* @__PURE__ */ A("div", { className: "flex flex-wrap items-center justify-center", style: { gap: 8 }, children: [
                  /* @__PURE__ */ S(
                    "svg",
                    {
                      width: 150,
                      height: 44,
                      viewBox: "0 0 220 56",
                      role: "img",
                      "aria-label": "필기 미리보기",
                      "data-canvas-pen-preview": "true",
                      style: { display: "block", borderRadius: 8, background: "linear-gradient(90deg, #f8fafc 50%, #1e293b 50%)" },
                      children: Y && (Y.filled ? /* @__PURE__ */ S("path", { d: Y.d, fill: Y.color, fillOpacity: Y.opacity }) : /* @__PURE__ */ S("path", { d: Y.d, fill: "none", stroke: Y.color, strokeOpacity: Y.opacity, strokeWidth: Y.width, strokeLinecap: "round", strokeLinejoin: "round" }))
                    }
                  ),
                  /* @__PURE__ */ S("div", { role: "radiogroup", "aria-label": "획 스타일", style: { display: "flex", gap: 8 }, children: jl.map((T) => {
                    const V = T.key === i;
                    return /* @__PURE__ */ A("div", { style: { display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }, children: [
                      /* @__PURE__ */ S(
                        "button",
                        {
                          type: "button",
                          role: "radio",
                          "aria-checked": V,
                          "aria-label": T.label,
                          title: T.label,
                          "data-canvas-pen-kind": T.key,
                          onClick: () => s(T.key),
                          className: `rounded-full flex items-center justify-center ${tt} ${V ? "bg-blue-600 text-white" : U}`,
                          style: { width: 40, height: 40, flex: "none" },
                          children: /* @__PURE__ */ S(T.Icon, { className: "w-4 h-4", "aria-hidden": "true" })
                        }
                      ),
                      /* @__PURE__ */ S("span", { className: "text-xs", style: { lineHeight: 1, whiteSpace: "nowrap" }, children: T.label })
                    ] }, T.key);
                  }) })
                ] }),
                /* @__PURE__ */ A("div", { className: "flex flex-wrap justify-center", style: { gap: 6, maxWidth: K ? 340 : 220 }, children: [
                  d && Xt(
                    "멈추면 도형",
                    !!h,
                    () => d(!h),
                    "그리고 펜을 잠깐 멈추면 직선·원·사각형·삼각형으로 바꿉니다"
                  ),
                  Xt(
                    "개체 정렬",
                    a,
                    () => p(!a),
                    "개체 이동 시 주변 개체에 자동 정렬"
                  ),
                  m !== void 0 && l && Xt(
                    "빠른 필기 (실험)",
                    !!m,
                    () => l(!m),
                    "예측 점과 저지연 캔버스로 펜 지연을 줄입니다. 아이패드에서 비교해 보세요."
                  )
                ] }),
                /* @__PURE__ */ S(
                  "button",
                  {
                    type: "button",
                    "aria-label": "펜 도구 닫기",
                    onClick: rt,
                    className: `rounded-lg flex items-center justify-center ${tt} ${U}`,
                    style: { width: Zt, height: Zt },
                    children: /* @__PURE__ */ S(ho, { className: "w-4 h-4", "aria-hidden": "true" })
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
const Vl = {
  note: !0,
  card: !0,
  text: !0,
  rect: !0,
  ellipse: !0,
  triangle: !0,
  diamond: !0,
  hexagon: !0,
  star: !0
}, ql = 80, za = 0.5;
function kr(t) {
  return Vl[t] === !0;
}
function pr(t) {
  return {
    minX: Math.min(t.x, t.x + t.w),
    minY: Math.min(t.y, t.y + t.h),
    maxX: Math.max(t.x, t.x + t.w),
    maxY: Math.max(t.y, t.y + t.h)
  };
}
function Zl(t, e) {
  const n = new Map(t.map((o) => [o.id, o])), r = [];
  for (const o of t) {
    if (o.type !== "arrow" || o.fromId !== e || typeof o.toId != "string" || o.toId === e) continue;
    const i = n.get(o.toId);
    i && kr(i.type) && !r.includes(i) && r.push(i);
  }
  return r;
}
function Jl(t, e) {
  const n = new Map(t.map((r) => [r.id, r]));
  for (const r of t) {
    if (r.type !== "arrow" || r.toId !== e || typeof r.fromId != "string" || r.fromId === e) continue;
    const o = n.get(r.fromId);
    if (o && kr(o.type)) return o;
  }
  return null;
}
function Na(t, e, n, r) {
  const o = t.filter((a) => a.type !== "arrow" && a.type !== "draw").map(pr);
  let i = e.y;
  for (let a = 0; a <= o.length; a++) {
    const s = o.find((p) => e.x < p.maxX && e.x + n.w > p.minX && i < p.maxY + r && i + n.h > p.minY - r);
    if (!s) break;
    i = s.maxY + r;
  }
  return { x: e.x, y: i };
}
function Ya(t, e, n) {
  const r = pr(e), o = n ?? { w: r.maxX - r.minX, h: r.maxY - r.minY }, i = o.h * za, a = r.maxX + ql, s = Zl(t, e.id).map(pr), p = s.length === 0 ? r.minY : Math.max(...s.map((x) => x.maxY)) + i;
  return Na(t, { x: a, y: p }, o, i);
}
function Ql(t, e) {
  const n = pr(e), r = { w: n.maxX - n.minX, h: n.maxY - n.minY }, o = Jl(t, e.id);
  if (o) return { placement: Ya(t, o, r), parent: o };
  const i = r.h * za;
  return { placement: Na(t, { x: n.minX, y: n.maxY + i }, r, i), parent: null };
}
function yo(t, e, n) {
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
function Mr(t, e, n) {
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
function tu(t, e, n) {
  const r = yo(e, Ya(t, e), n());
  return { additions: [r, Mr(e.id, r.id, n())], nodeId: r.id };
}
function eu(t, e, n) {
  const { placement: r, parent: o } = Ql(t, e), i = yo(e, r, n());
  return { additions: o ? [i, Mr(o.id, i.id, n())] : [i], nodeId: i.id };
}
function nu(t, e) {
  let n = "";
  for (const r of t) {
    if (n.length + r.length > e) break;
    n += r;
  }
  return n;
}
const ru = [2, 4, 6, 8], ou = {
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
function iu(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function yi(t) {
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
      return iu(t);
  }
}
const bi = [
  { mode: "left", Icon: Zs, label: "왼쪽 맞춤" },
  { mode: "center", Icon: Ji, label: "가운데 맞춤" },
  { mode: "right", Icon: Js, label: "오른쪽 맞춤" },
  { mode: "top", Icon: Qs, label: "위쪽 맞춤" },
  { mode: "middle", Icon: tc, label: "중간 맞춤" },
  { mode: "bottom", Icon: ec, label: "아래쪽 맞춤" }
], au = [
  { mode: "horizontal", Icon: nc, label: "가로 간격 같게" },
  { mode: "vertical", Icon: rc, label: "세로 간격 같게" }
];
function su({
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
  onSaveImage: c,
  savingImage: y,
  onCopyImage: u,
  addMindMapChild: v,
  addMindMapSibling: g,
  currentUserName: b
}) {
  var Re, pe, dn;
  const f = yt(null), [h, d] = vt({ width: 320, height: 44 });
  ge(() => {
    const P = f.current;
    if (!P) return;
    const et = () => {
      const te = P.getBoundingClientRect(), ke = Math.max(1, Math.ceil(te.width)), Te = Math.max(1, Math.ceil(te.height));
      d((Ue) => Ue.width === ke && Ue.height === Te ? Ue : { width: ke, height: Te });
    };
    if (et(), typeof ResizeObserver > "u") return;
    const xt = new ResizeObserver(et);
    return xt.observe(P), () => xt.disconnect();
  }, [t]);
  const m = t.every((P) => !!P.locked), l = t.every((P) => P.type === "draw"), k = t.length === 1 ? t[0] : null, w = t.length > 1, C = t.filter((P) => !P.locked), N = C.length >= 2, M = new Set(C.map((P) => P.groupId ?? P.id)).size >= 3, $ = k !== null && ou[k.type] === !0, z = k !== null && !k.locked && kr(k.type), I = k !== null && !k.locked && k.type !== "draw" && k.type !== "arrow" ? k : null, L = t.every(yi), F = t.reduce(
    (P, et) => {
      const xt = Tt(et);
      return {
        minX: Math.min(P.minX, xt.minX),
        minY: Math.min(P.minY, xt.minY),
        maxX: Math.max(P.maxX, xt.maxX),
        maxY: Math.max(P.maxY, xt.maxY)
      };
    },
    Tt(t[0])
  ), D = {
    minX: (F.minX - n.x) * n.z,
    minY: (F.minY - n.y) * n.z,
    maxX: (F.maxX - n.x) * n.z,
    maxY: (F.maxY - n.y) * n.z
  }, W = !m && (w || (k == null ? void 0 : k.type) !== "arrow"), X = dl(D, r, h, { hasRotationHandle: W }), [it, bt] = vt(!1), [Ct, wt] = vt(!1), [lt, dt] = vt(null), [Mt, St] = vt(""), [H, B] = vt(null), [j, G] = vt(""), [K, O] = vt(""), [rt, Nt] = vt(null), Y = t.map((P) => P.id).join("\0");
  ge(() => {
    bt(!1), wt(!1), dt(null), G(""), O(""), St(""), B(null), Nt(null);
  }, [Y]);
  const q = (P) => {
    P === "link" && (St((I == null ? void 0 : I.link) ?? ""), B(null)), Nt(null), dt((et) => et === P ? null : P);
  }, U = (P) => P.key === "Enter" && !P.nativeEvent.isComposing && P.keyCode !== 229, tt = () => {
    try {
      const P = Bo(Mt);
      a({ link: P }), B(null), dt(null);
    } catch {
      B("http 또는 https 주소만 저장할 수 있어요.");
    }
  }, ot = () => {
    const P = I == null ? void 0 : I.link;
    if (!P) return;
    let et;
    try {
      et = Bo(P);
    } catch {
      B("열 수 없는 주소예요.");
      return;
    }
    window.open(et, "_blank", "noopener,noreferrer");
  }, Yt = () => {
    const P = j.trim().normalize("NFC"), et = (I == null ? void 0 : I.tags) ?? [];
    if (P) {
      if (P.length > oe.tagLength) {
        Nt(`태그는 ${oe.tagLength}자까지예요.`);
        return;
      }
      if (et.includes(P)) {
        G("");
        return;
      }
      if (et.length >= oe.tags) {
        Nt(`태그는 ${oe.tags}개까지예요.`);
        return;
      }
      Nt(null), a({ tags: [...et, P] }), G("");
    }
  }, ft = (P) => {
    const et = ((I == null ? void 0 : I.tags) ?? []).filter((xt) => xt !== P);
    a({ tags: et.length > 0 ? et : void 0 });
  }, Xt = () => {
    var et;
    const P = K.trim();
    if (P) {
      if (P.length > oe.commentLength) {
        Nt(`댓글은 ${oe.commentLength}자까지예요.`);
        return;
      }
      if ((((et = I == null ? void 0 : I.comments) == null ? void 0 : et.length) ?? 0) >= oe.comments) {
        Nt(`댓글은 ${oe.comments}개까지예요. 오래된 댓글을 지운 뒤 다시 써 주세요.`);
        return;
      }
      Nt(null), a({
        comments: [...(I == null ? void 0 : I.comments) ?? [], {
          id: `c${Date.now().toString(36)}${Math.random().toString(36).slice(2, 9)}`,
          text: P,
          createdAt: (/* @__PURE__ */ new Date()).toISOString(),
          author: b ? nu(b, oe.commentAuthorLength) : void 0
        }]
      }), O("");
    }
  }, at = (P) => {
    const et = ((I == null ? void 0 : I.comments) ?? []).filter((xt) => xt.id !== P);
    a({ comments: et.length > 0 ? et : void 0 });
  }, T = (P) => {
    const et = new Date(P);
    if (Number.isNaN(et.getTime())) return P;
    const xt = String(et.getMonth() + 1).padStart(2, "0"), te = String(et.getDate()).padStart(2, "0"), ke = String(et.getHours()).padStart(2, "0"), Te = String(et.getMinutes()).padStart(2, "0");
    return `${xt}.${te} ${ke}:${Te}`;
  }, V = o ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100", nt = (P, et, xt, te = {}) => /* @__PURE__ */ S(
    "button",
    {
      type: "button",
      title: P,
      "aria-label": P,
      disabled: te.disabled,
      onClick: et,
      className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${te.active ? "bg-blue-600 text-white" : V}`,
      children: /* @__PURE__ */ S(xt, { className: "w-4 h-4" })
    },
    P
  ), pt = (P, et, xt, te = !1, ke = !1) => /* @__PURE__ */ S(
    "button",
    {
      type: "button",
      title: et,
      "aria-label": et,
      disabled: ke,
      onClick: xt,
      className: `h-10 min-w-10 px-2 rounded-lg text-[11px] font-bold transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${te ? "bg-blue-600 text-white" : V}`,
      children: P
    },
    `${et}-${P}`
  ), _t = (P) => {
    i(P), a(l ? { color: P, strokeColor: void 0 } : { color: P, fillColor: void 0 }), bt(!1);
  }, kt = new Set(t.map((P) => (l ? P.strokeColor : P.fillColor) ? null : P.color ?? null)), mt = kt.size === 1 ? [...kt][0] : null, It = l ? Hn(t[0]) : Sn(t[0]), Dt = k ? ae(k) : 14, ct = (k == null ? void 0 : k.type) === "arrow" ? k : null, Ht = ct ? ct.arrowStart ?? "none" : "none", Ut = ct ? ct.arrowEnd ?? "arrow" : "arrow", Qt = (ct == null ? void 0 : ct.routing) ?? "straight", ye = new Set(t.filter(yi).map((P) => P.strokeWidth)), Ft = ye.size === 1 ? [...ye][0] : void 0, Gt = /* @__PURE__ */ A("div", { className: "relative", children: [
    /* @__PURE__ */ S(
      "button",
      {
        type: "button",
        title: "색상",
        "aria-label": "색상",
        disabled: m,
        onClick: () => bt((P) => !P),
        className: `w-10 h-10 rounded-lg flex items-center justify-center disabled:opacity-30 ${V}`,
        children: /* @__PURE__ */ S(
          "span",
          {
            "aria-hidden": "true",
            className: "block w-5 h-5 rounded-full border",
            style: {
              background: It,
              borderColor: o ? st.slate600 : st.slate300
            }
          }
        )
      }
    ),
    it && !m && /* @__PURE__ */ S(
      "div",
      {
        "data-canvas-color-popover": !0,
        className: `absolute left-0 z-50 p-2 rounded-xl border shadow-xl ${o ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`,
        style: { top: X.placement === "above" ? "100%" : void 0, bottom: X.placement === "below" ? "100%" : void 0 },
        children: /* @__PURE__ */ A("div", { className: "canvas-color-presets", "aria-label": "기본 색상", style: { width: 180 }, children: [
          l && /* @__PURE__ */ S(
            "button",
            {
              type: "button",
              "aria-label": "흰색",
              "aria-pressed": t.every((P) => P.strokeColor === "#ffffff"),
              className: "canvas-color-preset",
              style: { background: "#ffffff", borderColor: "#94a3b8" },
              onClick: () => {
                a({ strokeColor: "#ffffff" }), bt(!1);
              }
            }
          ),
          vr.map((P) => {
            const et = mt === P;
            return /* @__PURE__ */ S(
              "button",
              {
                type: "button",
                title: Et[P].label,
                "aria-label": `색 ${Et[P].label}`,
                "aria-pressed": et,
                onClick: () => _t(P),
                className: "canvas-color-preset",
                style: {
                  background: l ? Et[P].border : Et[P].bg,
                  borderColor: Et[P].border,
                  ...et ? io(Et[P].border, o) : {}
                }
              },
              P
            );
          })
        ] })
      }
    )
  ] }), se = N && /* @__PURE__ */ A("div", { className: "relative", children: [
    /* @__PURE__ */ S(
      "button",
      {
        type: "button",
        title: "정렬",
        "aria-label": "정렬",
        onClick: () => wt((P) => !P),
        className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${V}`,
        children: /* @__PURE__ */ S(Ji, { className: "w-4 h-4" })
      }
    ),
    Ct && /* @__PURE__ */ S(
      "div",
      {
        "data-canvas-align-popover": !0,
        className: `absolute left-0 z-50 p-2 rounded-xl border shadow-xl ${o ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`,
        style: { top: X.placement === "above" ? "100%" : void 0, bottom: X.placement === "below" ? "100%" : void 0 },
        children: /* @__PURE__ */ A("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: [
          /* @__PURE__ */ S("div", { style: { display: "flex", gap: 4 }, children: bi.slice(0, 3).map(({ mode: P, Icon: et, label: xt }) => /* @__PURE__ */ S(
            "button",
            {
              type: "button",
              title: xt,
              "aria-label": xt,
              onClick: () => {
                e.alignSelected(P), wt(!1);
              },
              className: `w-8 h-8 rounded-md flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${V}`,
              children: /* @__PURE__ */ S(et, { className: "w-4 h-4" })
            },
            P
          )) }),
          /* @__PURE__ */ S("div", { style: { display: "flex", gap: 4 }, children: bi.slice(3).map(({ mode: P, Icon: et, label: xt }) => /* @__PURE__ */ S(
            "button",
            {
              type: "button",
              title: xt,
              "aria-label": xt,
              onClick: () => {
                e.alignSelected(P), wt(!1);
              },
              className: `w-8 h-8 rounded-md flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${V}`,
              children: /* @__PURE__ */ S(et, { className: "w-4 h-4" })
            },
            P
          )) }),
          /* @__PURE__ */ S("div", { style: { display: "flex", gap: 4 }, children: au.map(({ mode: P, Icon: et, label: xt }) => /* @__PURE__ */ S(
            "button",
            {
              type: "button",
              title: xt,
              "aria-label": xt,
              disabled: !M,
              onClick: () => {
                e.distributeSelected(P), wt(!1);
              },
              className: `w-8 h-8 rounded-md flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${V}`,
              children: /* @__PURE__ */ S(et, { className: "w-4 h-4" })
            },
            P
          )) })
        ] })
      }
    )
  ] }), ce = L && /* @__PURE__ */ S(Bt, { children: ru.map((P) => pt(
    String(P),
    `굵기 ${P}`,
    () => a({ strokeWidth: P }),
    Ft === P,
    m
  )) }), Pe = `absolute z-50 p-2 rounded-xl border shadow-xl ${o ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`, be = (P) => ({
    top: X.placement === "above" ? "100%" : void 0,
    bottom: X.placement === "below" ? "100%" : void 0,
    ...P === "right" ? { right: 0 } : { left: 0 }
  }), fe = (P) => {
    P.key === "Escape" && (P.stopPropagation(), dt(null));
  }, je = {
    width: "100%",
    height: 30,
    padding: "0 8px",
    border: `1px solid ${o ? "#334155" : "#e2e8f0"}`,
    borderRadius: 7,
    background: o ? "#0f172a" : "#ffffff",
    color: o ? "#e2e8f0" : "#0f172a",
    fontSize: 13,
    boxSizing: "border-box"
  }, we = {
    height: 28,
    padding: "0 10px",
    borderRadius: 6,
    border: `1px solid ${o ? "#334155" : "#e2e8f0"}`,
    background: o ? "#1e293b" : "#ffffff",
    color: o ? "#e2e8f0" : "#0f172a",
    fontSize: 12,
    fontWeight: 600,
    cursor: "pointer"
  }, ln = I && /* @__PURE__ */ A("div", { className: "relative", children: [
    nt("링크", () => q("link"), oc),
    lt === "link" && /* @__PURE__ */ A("div", { "data-canvas-link-popover": !0, role: "dialog", "aria-label": "링크", className: `${Pe} w-56`, style: be("left"), onKeyDown: fe, children: [
      /* @__PURE__ */ S(
        "input",
        {
          "data-canvas-link-input": !0,
          type: "url",
          autoFocus: !0,
          maxLength: oe.linkLength,
          value: Mt,
          placeholder: "https://example.com",
          "aria-label": "링크 주소",
          onChange: (P) => St(P.target.value),
          onKeyDown: (P) => {
            U(P) && tt();
          },
          style: je
        }
      ),
      H && /* @__PURE__ */ S("div", { role: "alert", className: "text-[11px] text-rose-500 mt-1", children: H }),
      /* @__PURE__ */ A("div", { className: "flex gap-1 mt-2", children: [
        /* @__PURE__ */ S("button", { "data-canvas-link-save": !0, type: "button", onClick: tt, style: we, children: "저장" }),
        /* @__PURE__ */ S("button", { "data-canvas-link-open": !0, type: "button", disabled: !I.link, onClick: ot, style: { ...we, opacity: I.link ? 1 : 0.4 }, children: "열기" }),
        /* @__PURE__ */ S("button", { "data-canvas-link-delete": !0, type: "button", disabled: !I.link, onClick: () => {
          a({ link: void 0 }), dt(null);
        }, style: { ...we, opacity: I.link ? 1 : 0.4 }, children: "삭제" })
      ] })
    ] })
  ] }), Ee = I && /* @__PURE__ */ A("div", { className: "relative", children: [
    nt("태그", () => q("tags"), ic),
    lt === "tags" && /* @__PURE__ */ A("div", { "data-canvas-tags-popover": !0, role: "dialog", "aria-label": "태그", className: `${Pe} w-56`, style: be("left"), onKeyDown: fe, children: [
      (((Re = I.tags) == null ? void 0 : Re.length) ?? 0) > 0 && /* @__PURE__ */ S("div", { className: "flex flex-wrap gap-1 mb-2", children: I.tags.map((P) => /* @__PURE__ */ A("span", { className: "flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px]", style: { background: o ? "#334155" : "#e2e8f0", color: o ? "#e2e8f0" : "#0f172a" }, children: [
        P,
        /* @__PURE__ */ S("button", { type: "button", "aria-label": `${P} 태그 삭제`, onClick: () => ft(P), className: "flex items-center justify-center", style: { cursor: "pointer" }, children: /* @__PURE__ */ S(ho, { className: "w-3 h-3" }) })
      ] }, P)) }),
      /* @__PURE__ */ S(
        "input",
        {
          "data-canvas-tag-input": !0,
          type: "text",
          autoFocus: !0,
          maxLength: oe.tagLength,
          value: j,
          placeholder: "태그 입력 후 Enter",
          "aria-label": "태그 입력",
          onChange: (P) => G(P.target.value),
          onKeyDown: (P) => {
            U(P) && Yt();
          },
          style: je
        }
      ),
      rt && /* @__PURE__ */ S("div", { role: "status", className: "text-[11px] text-rose-500 mt-1", children: rt })
    ] })
  ] }), le = I && /* @__PURE__ */ A("div", { className: "relative", children: [
    nt("투표", () => q("votes"), ac),
    lt === "votes" && /* @__PURE__ */ A("div", { "data-canvas-votes-popover": !0, role: "dialog", "aria-label": "투표", className: `${Pe} flex items-center gap-2`, style: be("right"), onKeyDown: fe, children: [
      /* @__PURE__ */ S("button", { "data-canvas-vote-minus": !0, type: "button", "aria-label": "투표 줄이기", onClick: () => {
        (I.votes ?? 0) > 0 && a({ votes: (I.votes ?? 0) - 1 });
      }, style: we, children: /* @__PURE__ */ S(Ai, { className: "w-4 h-4" }) }),
      /* @__PURE__ */ S("span", { "data-canvas-votes-count": "true", role: "status", "aria-live": "polite", "aria-label": `투표 ${I.votes ?? 0}표`, className: "min-w-6 text-center text-sm font-bold tabular-nums", children: I.votes ?? 0 }),
      /* @__PURE__ */ S("button", { "data-canvas-vote-plus": !0, type: "button", "aria-label": "투표 늘리기", onClick: () => {
        (I.votes ?? 0) < oe.votes && a({ votes: (I.votes ?? 0) + 1 });
      }, style: we, children: /* @__PURE__ */ S(Wi, { className: "w-4 h-4" }) })
    ] })
  ] }), un = I && /* @__PURE__ */ A("div", { className: "relative", children: [
    nt("댓글", () => q("comments"), sc),
    lt === "comments" && /* @__PURE__ */ A("div", { "data-canvas-comments-popover": !0, role: "dialog", "aria-label": "댓글", className: `${Pe} w-64`, style: be("right"), onKeyDown: fe, children: [
      /* @__PURE__ */ A("div", { className: "max-h-48 overflow-y-auto flex flex-col gap-2", children: [
        (((pe = I.comments) == null ? void 0 : pe.length) ?? 0) === 0 && /* @__PURE__ */ S("div", { className: "text-[11px] opacity-60", children: "아직 댓글이 없어요." }),
        (dn = I.comments) == null ? void 0 : dn.map((P) => /* @__PURE__ */ A("div", { "data-canvas-comment": "true", className: "rounded-lg p-2", style: { background: o ? "rgba(148,163,184,0.15)" : "#f1f5f9" }, children: [
          /* @__PURE__ */ A("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ S("span", { className: "text-[11px] font-bold", children: P.author || "익명" }),
            /* @__PURE__ */ S("span", { className: "text-[10px] opacity-60", children: T(P.createdAt) })
          ] }),
          /* @__PURE__ */ S("div", { className: "text-xs whitespace-pre-wrap break-words mt-0.5", children: P.text }),
          /* @__PURE__ */ S("button", { type: "button", "aria-label": `${P.author || "익명"} ${T(P.createdAt)} 댓글 삭제`, onClick: () => at(P.id), className: "text-[10px] underline opacity-60 hover:opacity-100 mt-1", style: { cursor: "pointer" }, children: "삭제" })
        ] }, P.id))
      ] }),
      /* @__PURE__ */ A("div", { className: "flex gap-1 mt-2", children: [
        /* @__PURE__ */ S(
          "input",
          {
            "data-canvas-comment-input": !0,
            type: "text",
            autoFocus: !0,
            maxLength: oe.commentLength,
            value: K,
            placeholder: "댓글 입력",
            "aria-label": "댓글 입력",
            onChange: (P) => O(P.target.value),
            onKeyDown: (P) => {
              U(P) && Xt();
            },
            style: je
          }
        ),
        /* @__PURE__ */ S("button", { "data-canvas-comment-submit": !0, type: "button", "aria-label": "댓글 등록", onClick: Xt, className: "shrink-0", style: we, children: "등록" })
      ] }),
      rt && /* @__PURE__ */ S("div", { role: "status", className: "text-[11px] text-rose-500 mt-1", children: rt })
    ] })
  ] });
  return /* @__PURE__ */ S(
    "div",
    {
      ref: f,
      "data-canvas-floating-bar": !0,
      role: "toolbar",
      "aria-label": "선택 개체 도구",
      className: `absolute z-40 pointer-events-auto flex items-center gap-1 px-1 rounded-xl border shadow-xl backdrop-blur-sm ${o ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-200 text-slate-700"}`,
      style: { left: X.left, top: X.top },
      onPointerDown: (P) => {
        P.stopPropagation();
        const et = P.target instanceof Element ? P.target : null;
        et != null && et.closest("input, select, textarea") || P.preventDefault();
      },
      onClick: (P) => P.stopPropagation(),
      children: m ? /* @__PURE__ */ A(Bt, { children: [
        nt("잠금 해제", e.toggleLocked, Ho),
        Gt,
        nt("복제", () => {
        }, Zr, { disabled: !0 }),
        nt("자세한 설정", () => {
        }, Ko, { disabled: !0 })
      ] }) : /* @__PURE__ */ A(Bt, { children: [
        Gt,
        se,
        $ && /* @__PURE__ */ A(Bt, { children: [
          pt("−", "글씨 작게", () => a({ fontSize: Math.max(8, Dt - 2) })),
          /* @__PURE__ */ S("span", { className: "w-8 text-center text-xs font-semibold tabular-nums", children: Dt }),
          pt("＋", "글씨 크게", () => a({ fontSize: Math.min(96, Dt + 2) })),
          [
            ["left", Hi, "왼쪽 정렬"],
            ["center", Ki, "가운데 정렬"],
            ["right", Bi, "오른쪽 정렬"]
          ].map(([P, et, xt]) => /* @__PURE__ */ S(
            "button",
            {
              type: "button",
              title: xt,
              "aria-label": xt,
              onClick: () => a({ textAlign: P }),
              className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${ie(k) === P ? "bg-blue-600 text-white" : V}`,
              children: /* @__PURE__ */ S(et, { className: "w-4 h-4" })
            },
            P
          ))
        ] }),
        z && /* @__PURE__ */ A(Bt, { children: [
          nt("하위 가지 추가 (Alt+→)", v, cc),
          nt("같은 단계 추가 (Alt+↓)", g, lc)
        ] }),
        ct && /* @__PURE__ */ A(Bt, { children: [
          pt("직선", "직선", () => a({ routing: "straight", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), Qt === "straight"),
          pt("곡선", "곡선", () => a({ routing: "curved", bend: ct.bend || 60, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), Qt === "curved"),
          pt("꺾임", "꺾임", () => a({ routing: "orthogonal", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), Qt === "orthogonal"),
          pt(
            Ht === "none" ? "○" : Ht === "dot" ? "●" : "◀",
            "시작점 표식",
            () => a({ arrowStart: Ht === "none" ? "arrow" : Ht === "arrow" ? "dot" : "none" }),
            Ht !== "none"
          ),
          pt(
            Ut === "none" ? "○" : Ut === "dot" ? "●" : "▶",
            "끝점 표식",
            () => a({ arrowEnd: Ut === "arrow" ? "dot" : Ut === "dot" ? "none" : "arrow" }),
            Ut !== "none"
          )
        ] }),
        ce,
        I && /* @__PURE__ */ A(Bt, { children: [
          ln,
          Ee,
          le,
          un
        ] }),
        p && t.length > 0 && t.every((P) => P.type === "draw") && nt(x ? "글자로 변환 중…" : "글자로 변환", p, uc, { disabled: x }),
        nt(m ? "잠금 해제" : "잠금", e.toggleLocked, m ? Ho : Ri),
        nt("복제", e.duplicateSelected, Zr),
        c && nt(y ? "이미지 만드는 중…" : "이미지로 저장", c, dc, { disabled: y }),
        u && nt("이미지로 복사", u, hc),
        nt("앞으로", () => e.reorderSelected("forward"), Gi),
        nt("뒤로", () => e.reorderSelected("backward"), Vi),
        w && nt("그룹", e.group, ji),
        /* @__PURE__ */ S(
          "button",
          {
            type: "button",
            title: "삭제",
            "aria-label": "삭제",
            "data-canvas-floating-delete": "true",
            onClick: e.deleteSelected,
            className: "w-10 h-10 rounded-lg flex items-center justify-center transition-colors text-rose-500 hover:bg-rose-500/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600",
            children: /* @__PURE__ */ S(Ui, { className: "w-4 h-4" })
          }
        ),
        nt("자세한 설정", s, Ko)
      ] })
    }
  );
}
function cu({ isDarkMode: t, onExit: e }) {
  return /* @__PURE__ */ A(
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
        /* @__PURE__ */ S(fc, { "aria-hidden": "true", className: "h-4 w-4" }),
        /* @__PURE__ */ S("span", { children: "펜 모드 종료" })
      ]
    }
  );
}
function Kr(t) {
  const e = t.closest("[data-canvas-board-id]");
  return (e == null ? void 0 : e.getAttribute("data-canvas-pen-mode")) === "true" || ["draw", "highlighter", "eraser"].includes((e == null ? void 0 : e.getAttribute("data-canvas-active-tool")) ?? "");
}
function lu({ category: t, onCommit: e }) {
  const [n, r] = vt(!1), o = yt(null);
  return Wt(() => {
    var i;
    n && ((i = o.current) == null || i.focus());
  }, [n]), /* @__PURE__ */ A(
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
        i.pointerType === "pen" || Kr(i.currentTarget) || i.stopPropagation();
      },
      onDoubleClick: (i) => i.stopPropagation(),
      onClick: (i) => {
        n || Kr(i.currentTarget) || r(!0);
      },
      onBlur: (i) => {
        if (!n) return;
        const a = (i.currentTarget.textContent || "").replace(/^\[\s*|\s*\]$/g, "").trim();
        e(a.toUpperCase() || "ENTITY"), r(!1);
      },
      onKeyDown: (i) => {
        !n && (i.key === "Enter" || i.key === " ") ? (i.preventDefault(), i.stopPropagation(), Kr(i.currentTarget) || r(!0)) : n && i.key === "Enter" && (i.preventDefault(), i.stopPropagation(), i.currentTarget.blur());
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
function uu({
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
  const x = "canvas-rich-text w-full h-full outline-none whitespace-pre-wrap break-words overflow-hidden", c = (u, v) => /* @__PURE__ */ S(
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
      onDoubleClick: (g) => g.stopPropagation(),
      onKeyDown: i,
      className: `${x} ${u}`,
      style: v
    },
    "canvas-editor"
  );
  return { renderEditor: c, renderShapeBody: (u) => {
    const v = Et[u.color ?? "blue"], g = e === u.id, b = yr(u);
    if (u.type === "frame") {
      const w = u.strokeWidth ?? 2;
      return /* @__PURE__ */ S(
        "div",
        {
          "data-canvas-stroke-width": w,
          className: "w-full h-full rounded",
          style: { border: `${w / t.z}px solid ${n ? st.slate600 : st.slate400}` },
          children: /* @__PURE__ */ S(
            "div",
            {
              "data-canvas-frame-label": u.id,
              className: "absolute font-semibold",
              style: {
                top: -22 / t.z,
                left: 0,
                fontSize: 13 / t.z,
                color: n ? st.slate400 : st.muted
              },
              children: g ? c("", { fontSize: 13 / t.z }) : Cn(u) || "프레임"
            }
          )
        }
      );
    }
    if (u.type === "note") {
      const w = $a(u);
      return /* @__PURE__ */ S(
        "div",
        {
          className: "w-full h-full flex items-center p-3",
          style: {
            background: Sn(u),
            color: v.text,
            borderRadius: 2,
            boxShadow: `0 ${3 / t.z}px ${10 / t.z}px rgba(15,23,42,0.18)`
          },
          children: g ? c("font-medium", { color: Ae(u), fontSize: w, fontFamily: Jt(u), textAlign: ie(u) }) : b ? /* @__PURE__ */ S("div", { "data-canvas-text-view": !0, className: "canvas-rich-text w-full font-medium whitespace-pre-wrap break-words overflow-hidden", style: { maxHeight: "100%", color: Ae(u), fontSize: w, fontFamily: Jt(u), textAlign: ie(u) }, dangerouslySetInnerHTML: { __html: b } }, "canvas-view") : /* @__PURE__ */ S("div", { "data-canvas-text-view": !0, className: "canvas-rich-text w-full font-medium whitespace-pre-wrap break-words overflow-hidden", style: { color: Ae(u), fontSize: w, fontFamily: Jt(u), textAlign: ie(u) }, children: /* @__PURE__ */ S("span", { className: "opacity-40", children: "메모 입력..." }) }, "canvas-view")
        }
      );
    }
    if (u.type === "card") {
      const w = u.cardStyle === "glass";
      return vo(u) && p && !g ? /* @__PURE__ */ S("div", { className: "w-full h-full overflow-hidden rounded-2xl", "data-canvas-diagram": !0, children: p(u) }) : /* @__PURE__ */ A(
        "div",
        {
          className: "w-full h-full flex flex-col p-4 rounded-2xl text-white overflow-hidden",
          style: {
            background: w ? st.glassFill : u.fillColor ?? st.slateCard,
            backdropFilter: w ? "blur(12px)" : void 0,
            WebkitBackdropFilter: w ? "blur(12px)" : void 0,
            border: `1px solid ${w ? st.glassBorder : st.darkBorder}`,
            boxShadow: w ? st.glassShadow : st.cardShadow
          },
          children: [
            /* @__PURE__ */ S(
              lu,
              {
                category: u.category,
                onCommit: (C) => {
                  a((N) => N.map((M) => M.id === u.id ? { ...M, category: C } : M)), s();
                }
              }
            ),
            g ? c("flex-1 font-medium", { color: u.textColor ?? st.white, fontSize: ae(u), fontFamily: Jt(u), textAlign: ie(u) }) : /* @__PURE__ */ S("div", { "data-canvas-text-view": !0, className: "canvas-rich-text flex-1 font-medium break-words overflow-hidden", style: { color: u.textColor ?? st.white, fontSize: ae(u), fontFamily: Jt(u), textAlign: ie(u) }, dangerouslySetInnerHTML: { __html: b } }, "canvas-view"),
            /* @__PURE__ */ A("div", { className: "text-[11px] text-slate-300 border-t border-white/10 pt-2 mt-1", children: [
              "• Type: ",
              u.category || "Entity"
            ] })
          ]
        }
      );
    }
    if (u.type === "text") {
      const w = n ? "text-slate-100" : "text-slate-900", C = {
        className: `canvas-rich-text w-full h-full font-medium whitespace-pre-wrap break-words ${w}`,
        style: { color: u.textColor, fontSize: ae(u), fontFamily: Jt(u), textAlign: ie(u) }
      };
      return g ? c(`font-medium ${w}`, C.style) : b ? /* @__PURE__ */ S(
        "div",
        {
          "data-canvas-text-view": !0,
          ...C,
          dangerouslySetInnerHTML: { __html: b }
        },
        "canvas-view"
      ) : /* @__PURE__ */ S("div", { "data-canvas-text-view": !0, ...C, children: /* @__PURE__ */ S("span", { className: "opacity-40", children: "텍스트 입력..." }) }, "canvas-view");
    }
    if (u.type === "image") {
      const w = ro(u.src);
      return w ? /* @__PURE__ */ S(
        "img",
        {
          src: w,
          alt: u.fileName || "캔버스 이미지",
          className: "w-full h-full object-contain pointer-events-none rounded-lg",
          draggable: !1
        }
      ) : null;
    }
    const f = Sn(u), h = ua(u), d = Ae(u);
    if (u.type === "triangle" || u.type === "diamond" || u.type === "hexagon" || u.type === "star") {
      const w = u.strokeWidth ?? 2;
      return /* @__PURE__ */ A("div", { className: "relative w-full h-full", children: [
        /* @__PURE__ */ S("svg", { className: "absolute inset-0 w-full h-full pointer-events-none", viewBox: `0 0 ${u.w} ${u.h}`, preserveAspectRatio: "none", children: /* @__PURE__ */ S("polygon", { "data-canvas-stroke-width": w, points: da(u.type, u.w, u.h), fill: f, stroke: h, strokeWidth: w / t.z, strokeLinejoin: "round" }) }),
        /* @__PURE__ */ S("div", { className: "absolute inset-0 flex items-center justify-center p-3", style: { color: d }, children: g ? c("font-medium", { color: d, fontSize: ae(u), fontFamily: Jt(u), textAlign: ie(u) }) : /* @__PURE__ */ S("div", { "data-canvas-text-view": !0, className: "canvas-rich-text font-medium whitespace-pre-wrap break-words overflow-hidden", style: { fontSize: ae(u), fontFamily: Jt(u), textAlign: ie(u) }, dangerouslySetInnerHTML: { __html: b } }, "canvas-view") })
      ] });
    }
    const l = ro(u.src), k = u.type === "rect" || u.type === "ellipse" ? u.strokeWidth ?? 2 : 2;
    return /* @__PURE__ */ S(
      "div",
      {
        "data-canvas-stroke-width": k,
        className: `w-full h-full flex items-center justify-center p-3 ${u.type === "ellipse" ? "rounded-full" : "rounded-xl"}`,
        style: { background: f, border: `${k / t.z}px solid ${h}`, color: d },
        children: g ? c("font-medium", { color: d, fontSize: ae(u), fontFamily: Jt(u), textAlign: ie(u) }) : /* @__PURE__ */ A("div", { "data-canvas-text-view": !0, className: "canvas-rich-text font-medium whitespace-pre-wrap break-words overflow-hidden", style: { fontSize: ae(u), fontFamily: Jt(u), textAlign: ie(u) }, children: [
          /* @__PURE__ */ S("div", { dangerouslySetInnerHTML: { __html: b } }),
          l && /* @__PURE__ */ S(
            "a",
            {
              href: l,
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
function du({
  containerRef: t,
  shapesRef: e,
  shapes: n,
  camera: r,
  selected: o,
  editingId: i,
  boardIdentity: a
}) {
  const [s, p] = vt({ width: 0, height: 0 });
  Wt(() => {
    const g = t.current;
    if (!g) return;
    let b = -1, f = -1;
    const h = (m = g.clientWidth, l = g.clientHeight) => {
      m === b && l === f || (b = m, f = l, p({ width: m, height: l }));
    };
    if (h(), typeof ResizeObserver < "u") {
      const m = new ResizeObserver((l) => {
        var w;
        const k = (w = l[0]) == null ? void 0 : w.contentRect;
        h((k == null ? void 0 : k.width) ?? g.clientWidth, (k == null ? void 0 : k.height) ?? g.clientHeight);
      });
      return m.observe(g), () => m.disconnect();
    }
    const d = () => h();
    return window.addEventListener("resize", d), () => window.removeEventListener("resize", d);
  }, [a, t]);
  const x = ze(() => new Map(n.map((g) => [g.id, g])), [n]), c = n, y = ze(() => {
    if (!t.current || s.width <= 0 || s.height <= 0) return null;
    const g = 200 / r.z;
    return {
      minX: r.x - g,
      minY: r.y - g,
      maxX: r.x + s.width / r.z + g,
      maxY: r.y + s.height / r.z + g
    };
  }, [r, t, s]), u = Ot((g) => {
    if (!y) return !1;
    if (g.id === i || o.has(g.id)) return !0;
    if (g.type === "arrow") {
      const f = ve(g, x, e.current), d = (f.routing === "orthogonal" ? f.pathPoints : null) ?? [f.start, f.end], m = Math.min(...d.map((C) => C.x)), l = Math.max(...d.map((C) => C.x)), k = Math.min(...d.map((C) => C.y)), w = Math.max(...d.map((C) => C.y));
      return l >= y.minX && m <= y.maxX && w >= y.minY && k <= y.maxY;
    }
    const b = Tt(g);
    return b.maxX >= y.minX && b.minX <= y.maxX && b.maxY >= y.minY && b.minY <= y.maxY;
  }, [i, o, x, e, y]), v = ze(
    () => c.filter(u),
    [u, c]
  );
  return { shapeById: x, visiblePaintOrder: v };
}
function hu({
  editorRef: t,
  editingId: e,
  setShapes: n,
  setAnnouncement: r,
  onDirty: o,
  patchSelected: i
}) {
  const a = Ot(() => {
    const v = t.current;
    if (!v || !e) return;
    let g;
    try {
      g = gr(v.innerHTML);
    } catch {
      r("입력 내용이 너무 깊거나 깁니다. 일부 내용을 줄인 뒤 다시 시도해 주세요.");
      return;
    }
    const b = v.scrollHeight;
    n((f) => f.map((h) => {
      if (h.id !== e) return h;
      const d = vo(h) ? { ...h, text: Cn({ ...h, html: g, text: void 0 }), html: void 0 } : { ...h, html: g, text: void 0 };
      if (h.type === "text")
        return h.manualSize ? d : { ...d, ...Cl(v, h) };
      if (h.type === "arrow") return d;
      const m = h.type === "note" ? 32 : h.type === "card" ? 96 : (
        // category header + type footer
        (h.type === "frame", 24)
      );
      if (h.type === "note" && $a(d) > Sa) return d;
      const l = Math.max(h.h, b + m);
      return { ...d, h: l };
    })), o();
  }, [e, o]), s = (v) => {
    var g;
    (g = t.current) == null || g.focus(), document.execCommand("styleWithCSS", !1, "false"), document.execCommand(v), a();
  }, p = () => {
    var f;
    const v = (f = window.getSelection()) == null ? void 0 : f.anchorNode, g = v instanceof Element ? v : v == null ? void 0 : v.parentElement, b = g == null ? void 0 : g.closest("ul, ol");
    return b instanceof HTMLElement ? b : null;
  }, x = (v, g, b) => {
    const f = document.createElement(g);
    for (; v.firstChild; ) f.append(v.firstChild);
    return v.replaceWith(f), f;
  }, c = (v) => {
    const g = t.current;
    if (!g) return;
    g.focus();
    const b = p();
    if (v === "number")
      if ((b == null ? void 0 : b.tagName) === "OL")
        b.removeAttribute("data-list-style");
      else if ((b == null ? void 0 : b.tagName) === "UL")
        x(b, "ol");
      else {
        document.execCommand("insertOrderedList");
        const f = p();
        f == null || f.removeAttribute("data-list-style");
      }
    else if ((b == null ? void 0 : b.tagName) === "UL") {
      const f = b.dataset.listStyle;
      v === f ? document.execCommand("insertUnorderedList") : b.dataset.listStyle = v;
    } else {
      (b == null ? void 0 : b.tagName) === "OL" && document.execCommand("insertOrderedList"), document.execCommand("insertUnorderedList");
      const f = p();
      f && (f.dataset.listStyle = v);
    }
    a();
  };
  return { commitEditorHtml: a, applyFormat: s, applyList: c, onEditorKeyDown: (v) => {
    if (v.key === "Tab") {
      v.preventDefault(), document.execCommand(v.shiftKey ? "outdent" : "indent"), a();
      return;
    }
    if (v.key === " ") {
      const g = window.getSelection();
      if (g && g.isCollapsed && g.anchorNode) {
        const b = g.anchorNode, f = b.textContent || "", h = g.anchorOffset, d = f.slice(0, h).trim();
        if (!p()) {
          if (d === "-" || d === "–") {
            v.preventDefault(), b.textContent = f.slice(h), c("dash");
            return;
          }
          if (d === "*") {
            v.preventDefault(), b.textContent = f.slice(h), c("bullet");
            return;
          }
          if (d === "1.") {
            v.preventDefault(), b.textContent = f.slice(h), c("number");
            return;
          }
        }
      }
    }
  }, applyCustomFontFamily: (v) => {
    const g = ka(v);
    if (!g) {
      i({
        fontFamily: "sans",
        customFontFamily: void 0
      });
      return;
    }
    i({
      fontFamily: "custom",
      customFontFamily: g
    });
  } };
}
const wi = "chois_canvas_ink_style", ki = "chois_canvas_object_snap", Mi = "chois_canvas_show_grid", Si = "chois_canvas_show_minimap", Pa = "chois_canvas_eraser", $i = "chois_canvas_hold_to_shape", Ci = "chois_canvas_fast_pen_input";
function fu() {
  try {
    const t = on(Pa);
    if (!t) return yn;
    const e = JSON.parse(t);
    return {
      size: e.size === "small" || e.size === "large" || e.size === "medium" ? e.size : yn.size,
      inkOnly: typeof e.inkOnly == "boolean" ? e.inkOnly : yn.inkOnly,
      wholeStroke: typeof e.wholeStroke == "boolean" ? e.wholeStroke : yn.wholeStroke
    };
  } catch {
    return yn;
  }
}
function on(t) {
  try {
    return typeof window > "u" ? null : window.localStorage.getItem(t);
  } catch {
    return null;
  }
}
function tn(t, e) {
  try {
    typeof window < "u" && window.localStorage.setItem(t, e);
  } catch {
  }
}
function pu(t) {
  const [e, n] = vt(() => on(wi) === "smoothed" ? "smoothed" : "raw"), [r, o] = vt(() => on(ki) !== "false"), [i, a] = vt(() => on(Mi) !== "false"), [s, p] = vt(() => on(Si) !== "false"), x = t.drawInkStyle ?? e, c = t.objectSnapEnabled ?? r, y = t.showGrid ?? i, u = t.showMinimap ?? s;
  Wt(() => tn(wi, x), [x]), Wt(() => tn(ki, String(c)), [c]), Wt(() => tn(Mi, String(y)), [y]), Wt(() => tn(Si, String(u)), [u]);
  const [v, g] = vt(() => on($i) !== "false");
  Wt(() => tn($i, String(v)), [v]);
  const [b, f] = vt(() => on(Ci) === "true"), h = t.fastPenInput ?? b;
  Wt(() => tn(Ci, String(h)), [h]);
  const [d, m] = vt(fu);
  return Wt(() => tn(Pa, JSON.stringify(d)), [d]), {
    drawInkStyle: x,
    objectSnapEnabled: c,
    showGrid: y,
    minimapEnabled: u,
    eraserSettings: d,
    holdToShape: v,
    fastPenInput: h,
    selectInkStyle: ($) => {
      var z;
      t.drawInkStyle === void 0 && n($), (z = t.onDrawInkStyleChange) == null || z.call(t, $);
    },
    selectObjectSnap: ($) => {
      var z;
      t.objectSnapEnabled === void 0 && o($), (z = t.onObjectSnapEnabledChange) == null || z.call(t, $);
    },
    selectShowGrid: ($) => {
      var z;
      t.showGrid === void 0 && a($), (z = t.onShowGridChange) == null || z.call(t, $);
    },
    selectMinimap: ($) => {
      var z;
      t.showMinimap === void 0 && p($), (z = t.onShowMinimapChange) == null || z.call(t, $);
    },
    selectEraserSettings: ($) => m((z) => ({ ...z, ...$ })),
    selectHoldToShape: g,
    selectFastPenInput: ($) => {
      var z;
      t.fastPenInput === void 0 && f($), (z = t.onFastPenInputChange) == null || z.call(t, $);
    }
  };
}
const Ea = "chois_canvas_pen_memory", mu = [2, 4, 6, 8], xu = /^#[0-9a-f]{6}$/i, Br = {
  pen: { color: "ink", strokeWidth: 4 },
  highlighter: { color: "yellow", strokeWidth: 4 }
};
function Ii(t, e) {
  if (typeof t != "object" || t === null) return e;
  const n = t, r = typeof n.color == "string" && vr.includes(n.color) ? n.color : e.color, o = mu.includes(n.strokeWidth) ? n.strokeWidth : e.strokeWidth, i = typeof n.customColor == "string" && xu.test(n.customColor) ? n.customColor : void 0;
  return i ? { color: r, customColor: i, strokeWidth: o } : { color: r, strokeWidth: o };
}
function gu(t) {
  const e = t ? {
    pen: { ...Br.pen, strokeWidth: t },
    highlighter: { ...Br.highlighter, strokeWidth: t }
  } : Br;
  try {
    if (typeof window > "u") return e;
    const n = window.localStorage.getItem(Ea);
    if (!n) return e;
    const r = JSON.parse(n);
    return { pen: Ii(r.pen, e.pen), highlighter: Ii(r.highlighter, e.highlighter) };
  } catch {
    return e;
  }
}
function vu(t) {
  try {
    typeof window < "u" && window.localStorage.setItem(Ea, JSON.stringify(t));
  } catch {
  }
}
function Dd(t, e) {
  const n = new Map(t.map((a) => [a.id, a])), r = [], o = /* @__PURE__ */ new Set();
  for (const a of e) {
    o.add(a.id);
    const s = n.get(a.id);
    s !== a && (s && JSON.stringify(s) === JSON.stringify(a) || r.push(a));
  }
  const i = t.filter((a) => !o.has(a.id)).map((a) => a.id);
  return { upserts: r, removes: i };
}
function yu(t) {
  return t.upserts.length === 0 && t.removes.length === 0;
}
function cr(t, e) {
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
function bu(t, e) {
  const n = new Set(e);
  if (n.size === 0) return [];
  for (const r of t)
    n.has(r.id) || (r.parentId && n.has(r.parentId) || r.type === "arrow" && (r.fromId && n.has(r.fromId) || r.toId && n.has(r.toId))) && n.add(r.id);
  return [...n];
}
function wu(t, e) {
  if (t === e) return !0;
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n += 1) if (t[n] !== e[n]) return !1;
  return !0;
}
function Xi(t, e, n, r) {
  const o = t.map((p) => cr(p, e)), i = r === "undo" ? [...o].reverse() : o, a = [];
  let s = n;
  for (const p of i)
    wu(p, s) || (a.push(p), s = p);
  return r === "undo" ? a.reverse() : a;
}
const zi = 2e3;
function ku({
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
  const x = yt(null), c = yt(null), [y, u] = vt([]), v = i !== void 0 && a !== void 0, g = yt(/* @__PURE__ */ new WeakMap()), b = ze(() => {
    const Z = g.current;
    return (v ? i ?? [] : y).map((ut) => {
      let gt = Z.get(ut);
      return gt === void 0 && (gt = sn(ut), Z.set(ut, gt)), gt;
    }).filter((ut) => ut !== null);
  }, [v, i, y]), f = yt(a);
  f.current = a;
  const h = Ot((Z) => {
    const ut = f.current;
    if (!ut) {
      u(Z);
      return;
    }
    ut(typeof Z == "function" ? Z : () => Z);
  }, []), [d, m] = vt({ x: -400, y: -300, z: 1 }), [l, k] = vt(/* @__PURE__ */ new Set()), [w, C] = vt(null), [N, M] = vt({ kind: "none" }), [$, z] = vt(!1), [I, L] = vt([]), [F, D] = vt(""), [W, X] = vt(!1), [it, bt] = vt(null), [Ct, wt] = vt(!1), [lt, dt] = vt(n ?? r ?? "blue"), Mt = n ?? lt, St = yt(o);
  St.current = o;
  const H = Ot((Z) => {
    dt((ut) => {
      var J;
      const gt = typeof Z == "function" ? Z(ut) : Z;
      return (J = St.current) == null || J.call(St, gt), gt;
    });
  }, []), [B, j] = vt(ar), G = yt(Mt);
  G.current = Mt;
  const K = yt([]), O = yt([]), rt = yt(null), Nt = yt(/* @__PURE__ */ new Map()), Y = yt(null), q = yt(null), U = yt([]), tt = yt(/* @__PURE__ */ new Set()), ot = yt(b), Yt = yt(d), ft = yt(e), Xt = yt(l), at = yt(w), T = yt(!1);
  ot.current = b, Yt.current = d, ft.current = e, Xt.current = l, at.current = w;
  const V = Ot((Z) => {
    var ut;
    T.current = Z, Z && typeof window < "u" && ((ut = window.getSelection()) == null || ut.removeAllRanges()), wt(Z);
  }, []), [nt] = vt(() => gu(p)), [pt, _t] = vt(nt.pen.color), [kt, mt] = vt(nt.highlighter.color), It = e === "highlighter" ? kt : pt, Dt = yt(It);
  Dt.current = It;
  const [ct, Ht] = vt(nt.pen.customColor), [Ut, Qt] = vt(nt.highlighter.customColor), [ye, Ft] = vt(nt.pen.strokeWidth), [Gt, se] = vt(nt.highlighter.strokeWidth), ce = e === "highlighter" ? Gt : ye, Pe = Ot((Z) => {
    ft.current === "highlighter" ? se(Z) : Ft(Z);
  }, []);
  Wt(() => {
    vu({
      pen: { color: pt, ...ct ? { customColor: ct } : {}, strokeWidth: ye },
      highlighter: {
        color: kt,
        ...Ut ? { customColor: Ut } : {},
        strokeWidth: Gt
      }
    });
  }, [pt, ct, ye, kt, Ut, Gt]);
  const be = e === "highlighter" ? Ut : ct, fe = yt(be);
  fe.current = be;
  const je = Ot((Z) => {
    ft.current === "highlighter" ? (mt(Z), Qt(void 0)) : (_t(Z), Ht(void 0));
  }, []), we = Ot((Z) => {
    ft.current === "highlighter" ? Qt(Z) : Ht(Z);
  }, []), ln = yt({ kind: "none" }), Ee = Ot((Z) => {
    ln.current = Z, M(Z);
  }, []), le = Ot((Z) => {
    Xt.current = Z, k(Z);
  }, []);
  ge(() => {
    var ut;
    const Z = /* @__PURE__ */ new Set();
    Xt.current = Z, at.current = null, Nt.current.clear(), K.current = [], O.current = [], rt.current = null, q.current = null, U.current = [], tt.current.clear(), T.current = !1, Ee({ kind: "none" }), k(Z), C(null), z(!1), L([]), bt(null), wt(!1), D(""), (ut = x.current) == null || ut.focus();
  }, [Ee, t]), Wt(() => {
    let Z = !1;
    const ut = () => {
      const J = yl();
      Z || j(J);
    };
    if (ut(), typeof document > "u" || !("fonts" in document)) return;
    const gt = () => ut();
    return document.fonts.addEventListener("loadingdone", gt), () => {
      Z = !0, document.fonts.removeEventListener("loadingdone", gt);
    };
  }, [t]);
  const Re = (w ? b.find((Z) => Z.id === w) : void 0) !== void 0;
  ge(() => {
    if (!w || !Re) return;
    const Z = () => {
      const gt = c.current, J = ot.current.find((me) => me.id === w);
      if (!gt || !J || (gt.dataset.seeded !== w && (gt.innerHTML = yr(J), gt.dataset.seeded = w), document.activeElement === gt)) return;
      gt.focus();
      const jt = document.createRange();
      jt.selectNodeContents(gt), jt.collapse(!1);
      const ee = window.getSelection();
      ee == null || ee.removeAllRanges(), ee == null || ee.addRange(jt);
    };
    Z();
    const ut = requestAnimationFrame(Z);
    return () => cancelAnimationFrame(ut);
  }, [w, Re]);
  const pe = Ot((Z) => {
    h((ut) => {
      const gt = typeof Z == "function" ? Z(ut) : Z;
      return K.current.push(ut), K.current.length > 100 && K.current.shift(), O.current = [], gt;
    }), s();
  }, [s]), dn = Ot((Z) => {
    if (Z.length === 0) return;
    let ut = ot.current;
    for (const gt of Z)
      K.current.push(ut), ut = [...ut, gt];
    K.current.length > 100 && K.current.splice(0, K.current.length - 100), O.current = [], h((gt) => [...gt, ...Z]), s();
  }, [s, h]), P = Ot((Z) => {
    const ut = new Set(ot.current.filter((gt) => !gt.locked && Z.has(gt.id)).map((gt) => gt.id));
    return ut.size === 0 ? !1 : (pe((gt) => gt.filter((J) => ut.has(J.id) || J.parentId && ut.has(J.parentId) ? !1 : J.type !== "arrow" ? !0 : !(J.fromId && ut.has(J.fromId)) && !(J.toId && ut.has(J.toId)))), le(/* @__PURE__ */ new Set()), D(`${ut.size}개 삭제됨`), !0);
  }, [pe, le]), et = Ot(() => {
    rt.current = ot.current;
  }, []), xt = Ot(() => {
    const Z = rt.current;
    rt.current = null, !(!Z || Z === ot.current) && (K.current.push(Z), K.current.length > 100 && K.current.shift(), O.current = [], s());
  }, [s]), te = Ot(() => {
    const Z = rt.current;
    rt.current = null, !(!Z || Z === ot.current) && (ot.current = Z, h(Z));
  }, [h]), ke = Ot((Z) => {
    const ut = [], gt = [], J = (Pt) => ({ applied: Pt, skipped: ut, rejected: gt });
    if (!Z || typeof Z != "object") return J(0);
    const jt = Z, ee = Array.isArray(jt.upserts) ? jt.upserts.slice(0, zi) : [], me = Array.isArray(jt.removes) ? jt.removes.slice(0, zi) : [], Ge = at.current, In = ot.current, Bn = new Map(In.map((Pt) => [Pt.id, Pt])), Ve = /* @__PURE__ */ new Map();
    for (const Pt of ee) {
      const Rt = sn(Pt);
      if (!Rt) {
        const pn = Pt && typeof Pt == "object" ? Pt.id : void 0;
        typeof pn == "string" && gt.push(pn);
        continue;
      }
      if (Rt.id === Ge) {
        ut.push(Rt.id);
        continue;
      }
      const fn = Bn.get(Rt.id);
      fn && JSON.stringify(fn) === JSON.stringify(Rt) || Ve.set(Rt.id, Rt);
    }
    const qe = /* @__PURE__ */ new Set();
    for (const Pt of me)
      if (typeof Pt == "string") {
        if (Pt === Ge) {
          ut.push(Pt);
          continue;
        }
        qe.add(Pt);
      }
    const Xn = bu(In, [...qe]).filter((Pt) => Pt !== Ge), zn = new Set(Xn);
    for (const Pt of zn) Ve.delete(Pt);
    const Me = { upserts: [...Ve.values()], removes: Xn };
    if (yu(Me)) return J(0);
    const hn = Ve.size + Xn.filter((Pt) => Bn.has(Pt)).length;
    if (hn === 0) return J(0);
    if (ot.current = cr(In, Me), h((Pt) => {
      const Rt = cr(Pt, Me);
      return K.current = Xi(K.current, Me, Rt, "undo"), O.current = Xi(O.current, Me, Rt, "redo"), rt.current && (rt.current = cr(rt.current, Me)), Rt;
    }), zn.size > 0) {
      const Pt = Xt.current, Rt = new Set([...Pt].filter((fn) => !zn.has(fn)));
      Rt.size !== Pt.size && le(Rt);
    }
    return J(hn);
  }, [le, h]), Te = Ot((Z, ut) => {
    var jt;
    const gt = (jt = x.current) == null ? void 0 : jt.getBoundingClientRect(), J = Yt.current;
    return gt ? { x: (Z - gt.left) / J.z + J.x, y: (ut - gt.top) / J.z + J.y } : { x: 0, y: 0 };
  }, []), Ue = Ot(() => {
    var gt;
    const Z = (gt = x.current) == null ? void 0 : gt.getBoundingClientRect(), ut = Yt.current;
    return Z ? { x: ut.x + Z.width / 2 / ut.z, y: ut.y + Z.height / 2 / ut.z } : { x: 0, y: 0 };
  }, []), Kn = Ot((Z) => {
    const ut = new Set(ot.current.filter((J) => Z.has(J.id) && J.groupId).map((J) => J.groupId));
    if (ut.size === 0) return Z;
    const gt = new Set(Z);
    for (const J of ot.current) J.groupId && ut.has(J.groupId) && gt.add(J.id);
    return gt;
  }, []);
  return {
    containerRef: x,
    editorRef: c,
    localShapes: y,
    setLocalShapes: u,
    controlled: v,
    shapes: b,
    setShapes: h,
    camera: d,
    setCamera: m,
    cameraRef: Yt,
    selected: l,
    setSelected: k,
    selectedRef: Xt,
    editingId: w,
    setEditingId: C,
    editingIdRef: at,
    interaction: N,
    interactionRef: ln,
    applyInteraction: Ee,
    isSpaceDown: $,
    setIsSpaceDown: z,
    guides: I,
    setGuides: L,
    announcement: F,
    setAnnouncement: D,
    showInspectorPalette: W,
    setShowInspectorPalette: X,
    eraserPos: it,
    setEraserPos: bt,
    isPenMode: Ct,
    setIsPenMode: V,
    penModeRef: T,
    activeColor: Mt,
    setActiveColor: H,
    activeColorRef: G,
    drawColor: It,
    setDrawColor: je,
    drawColorRef: Dt,
    drawCustomColor: be,
    setDrawCustomColor: we,
    drawCustomColorRef: fe,
    drawStrokeWidth: ce,
    setDrawStrokeWidth: Pe,
    installedFontFamilies: B,
    pointers: Nt,
    past: K,
    future: O,
    selectNow: le,
    commit: pe,
    deleteSelection: P,
    beginHistory: et,
    endHistory: xt,
    cancelHistory: te,
    applyRemoteChanges: ke,
    toPage: Te,
    viewportCentre: Ue,
    expandToGroups: Kn,
    toolRef: ft,
    shapesRef: ot,
    liveStrokeCanvasRef: Y,
    activeDrawRef: q,
    pendingDrawsRef: U,
    queuedDrawIdsRef: tt,
    commitDrawBatch: dn
  };
}
function Mu({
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
  selected: c,
  editingId: y,
  textualTypes: u,
  onZoomChange: v,
  onSelectionChange: g,
  onLocalCursor: b,
  toPage: f
}) {
  Wt(() => {
    v == null || v(e.z);
  }, [e.z, v]), Wt(() => {
    const M = t.current;
    if (!M) return;
    const $ = (z) => {
      if (z.preventDefault(), M.dataset.canvasPresenting !== "true")
        if (z.ctrlKey || z.metaKey) {
          const I = M.getBoundingClientRect();
          a((L) => {
            const F = Math.min(p, Math.max(s, L.z * Math.exp(-z.deltaY * 0.01))), D = z.clientX - I.left, W = z.clientY - I.top;
            return { x: L.x + D / L.z - D / F, y: L.y + W / L.z - W / F, z: F };
          });
        } else
          a((I) => ({ ...I, x: I.x + z.deltaX / I.z, y: I.y + z.deltaY / I.z }));
    };
    return M.addEventListener("wheel", $, { passive: !1 }), () => M.removeEventListener("wheel", $);
  }, [t, p, s, a]);
  const h = ze(() => {
    const M = x.filter(($) => c.has($.id));
    return {
      count: M.length,
      canGroup: M.length > 1,
      canUngroup: M.some(($) => !!$.groupId),
      isTextual: M.length === 1 && u.includes(M[0].type),
      selectedIds: M.map(($) => $.id)
    };
  }, [c, x, u]);
  Wt(() => {
    g == null || g(h);
  }, [g, h]);
  const d = ze(() => {
    if (y) {
      const $ = x.find((z) => z.id === y);
      return $ && $.type !== "image" && $.type !== "draw" ? [$] : [];
    }
    const M = x.filter(($) => c.has($.id));
    return M.length === 1, M;
  }, [y, c, x]), m = ze(() => d.length === 0 ? null : d[0] ?? null, [d]), l = yt(0), [k, w] = vt(null);
  return { selectionInfo: h, inspectorSelection: d, inspectorShape: m, hoveredShapeId: k, onContainerPointerMove: (M) => {
    if (r.current === "select" && n.current.kind === "none" && o.current.size === 0 && M.pointerType !== "touch") {
      const $ = f(M.clientX, M.clientY), z = i.current, I = new Map(z.map((D) => [D.id, D])), L = [...z].reverse().find((D) => fr.includes(D.type) && kn(D, $.x, $.y, e.z, I, z)), F = (L == null ? void 0 : L.id) ?? null;
      F !== k && w(F);
    } else k !== null && w(null);
    if (b) {
      const $ = performance.now();
      if ($ - l.current < 60) return;
      l.current = $, b(f(M.clientX, M.clientY));
    }
  }, onContainerPointerLeave: () => {
    k !== null && w(null), b == null || b(null);
  } };
}
function mr(t, e) {
  const n = new Set(e);
  for (const r of t) r.parentId && e.has(r.parentId) && n.add(r.id);
  return n;
}
const Sr = (t) => ({ x: t.x + t.w / 2, y: t.y + t.h / 2 });
function Su(t) {
  const e = [t.x, t.x + t.w], n = [t.y, t.y + t.h], r = t.rotation ?? 0;
  if (!r) return { minX: Math.min(...e), minY: Math.min(...n), maxX: Math.max(...e), maxY: Math.max(...n) };
  const o = Sr(t), i = Math.cos(r), a = Math.sin(r), s = [[e[0], n[0]], [e[1], n[0]], [e[1], n[1]], [e[0], n[1]]].map(([p, x]) => bn({ x: p, y: x }, o, i, a));
  return {
    minX: Math.min(...s.map((p) => p.x)),
    minY: Math.min(...s.map((p) => p.y)),
    maxX: Math.max(...s.map((p) => p.x)),
    maxY: Math.max(...s.map((p) => p.y))
  };
}
const bn = (t, e, n, r) => {
  const o = t.x - e.x, i = t.y - e.y;
  return { x: e.x + o * n - i * r, y: e.y + o * r + i * n };
}, ao = (t) => t.type === "draw" || t.type === "arrow";
function Ta(t, e) {
  const n = t.filter((o) => e.has(o.id));
  if (n.length === 0) return null;
  if (n.length === 1 && !ao(n[0])) return Sr(n[0]);
  const r = n.map(Su).reduce((o, i) => ({
    minX: Math.min(o.minX, i.minX),
    minY: Math.min(o.minY, i.minY),
    maxX: Math.max(o.maxX, i.maxX),
    maxY: Math.max(o.maxY, i.maxY)
  }));
  return { x: (r.minX + r.maxX) / 2, y: (r.minY + r.maxY) / 2 };
}
function so(t, e, n, r) {
  const o = mr(t, e), i = Math.cos(n), a = Math.sin(n);
  return t.map((s) => {
    var c;
    if (!o.has(s.id) || s.locked || n === 0) return s;
    if (s.type === "draw" && s.points) {
      const y = s.points.map(([f, h]) => {
        const d = bn({ x: f, y: h }, r, i, a);
        return [d.x, d.y];
      }), u = y.map((f) => f[0]), v = y.map((f) => f[1]), g = Math.min(...u), b = Math.min(...v);
      return { ...s, points: y, x: g, y: b, w: Math.max(...u) - g, h: Math.max(...v) - b };
    }
    if (s.type === "arrow") {
      if (s.fromId || s.toId) return s;
      const y = bn({ x: s.x, y: s.y }, r, i, a), u = bn({ x: s.x + s.w, y: s.y + s.h }, r, i, a);
      return {
        ...s,
        x: y.x,
        y: y.y,
        w: u.x - y.x,
        h: u.y - y.y,
        orthogonalWaypoints: (c = s.orthogonalWaypoints) == null ? void 0 : c.map((v) => bn(v, r, i, a))
      };
    }
    const p = Sr(s), x = bn(p, r, i, a);
    return {
      ...s,
      x: s.x + x.x - p.x,
      y: s.y + x.y - p.y,
      rotation: (s.rotation ?? 0) + n
    };
  });
}
function $u(t, e, n) {
  if (n === 0) {
    let o = t;
    for (const i of t)
      !e.has(i.id) || i.locked || ao(i) || !i.rotation || (o = so(o, /* @__PURE__ */ new Set([i.id]), -i.rotation, Sr(i)));
    return o.map((i) => e.has(i.id) && !ao(i) && i.rotation !== void 0 && Math.abs(i.rotation) < 1e-9 ? { ...i, rotation: void 0 } : i);
  }
  const r = Ta(t, e);
  return r ? so(t, e, n, r) : t;
}
function Cu(t, e, n) {
  const r = mr(t, e), o = [...t];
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
const Iu = 2048, Xu = 480;
function zu(t, e) {
  const n = Math.min(1, Xu / Math.max(t, e, 1));
  return { w: Math.max(1, Math.round(t * n)), h: Math.max(1, Math.round(e * n)) };
}
function Nu(t) {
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
async function Yu() {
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
async function Pu(t) {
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
async function Eu(t, e = "붙여넣은 이미지") {
  const n = await Pu(t);
  try {
    const r = Math.min(1, Iu / Math.max(n.width, n.height, 1)), o = Math.max(1, Math.round(n.width * r)), i = Math.max(1, Math.round(n.height * r)), a = document.createElement("canvas");
    a.width = o, a.height = i;
    const s = a.getContext("2d");
    if (!s) throw new Error("이미지를 그릴 수 없습니다.");
    return s.drawImage(n.source, 0, 0, o, i), { src: t.type === "image/png" ? a.toDataURL("image/png") : a.toDataURL("image/jpeg", 0.9), fileName: e, ...zu(n.width, n.height) };
  } finally {
    n.close();
  }
}
const La = (t) => ({
  x: t.x + t.w / 2,
  y: t.y + t.h / 2
});
function Tu(t) {
  return {
    minX: Math.min(t.x, t.x + t.w),
    minY: Math.min(t.y, t.y + t.h),
    maxX: Math.max(t.x, t.x + t.w),
    maxY: Math.max(t.y, t.y + t.h)
  };
}
function Ni(t) {
  const e = t.rotation ?? 0, n = Tu(t);
  if (!e) return n;
  const r = La(t), o = Math.cos(e), i = Math.sin(e), a = [
    [n.minX, n.minY],
    [n.maxX, n.minY],
    [n.maxX, n.maxY],
    [n.minX, n.maxY]
  ].map(([x, c]) => {
    const y = x - r.x, u = c - r.y;
    return [r.x + y * o - u * i, r.y + y * i + u * o];
  }), s = a.map((x) => x[0]), p = a.map((x) => x[1]);
  return {
    minX: Math.min(...s),
    minY: Math.min(...p),
    maxX: Math.max(...s),
    maxY: Math.max(...p)
  };
}
function Lu(t, e) {
  const n = new Set(e), r = /* @__PURE__ */ new Set();
  for (const o of t) e.has(o.id) && o.groupId && r.add(o.groupId);
  if (r.size === 0) return n;
  for (const o of t) o.groupId && r.has(o.groupId) && n.add(o.id);
  return n;
}
function Da(t, e) {
  const n = Lu(t, e), r = new Map(t.map((u) => [u.id, u])), o = /* @__PURE__ */ new Set();
  for (const u of t) u.locked || o.add(u.id);
  const i = /* @__PURE__ */ new Set();
  for (const u of t) {
    if (u.locked) continue;
    const v = u.parentId !== void 0 && n.has(u.parentId) && o.has(u.parentId);
    (n.has(u.id) || v) && i.add(u.id);
  }
  for (const u of t) {
    if (u.type !== "frame" || u.locked || !n.has(u.id)) continue;
    const v = Ni(u);
    for (const g of t) {
      if (g.id === u.id || g.locked || i.has(g.id)) continue;
      const b = La(g);
      b.x >= v.minX && b.x <= v.maxX && b.y >= v.minY && b.y <= v.maxY && i.add(g.id);
    }
  }
  if (i.size === 0) return [];
  const a = /* @__PURE__ */ new Map(), s = (u) => {
    const v = a.get(u);
    if (v === void 0)
      return a.set(u, u), u;
    if (v === u) return u;
    const g = s(v);
    return a.set(u, g), g;
  }, p = (u, v) => {
    const g = s(u), b = s(v);
    g !== b && a.set(g, b);
  }, x = /* @__PURE__ */ new Map();
  for (const u of t) {
    if (!i.has(u.id) || !u.groupId) continue;
    const v = x.get(u.groupId);
    v ? v.push(u.id) : x.set(u.groupId, [u.id]);
  }
  for (const u of x.values()) {
    const v = u[0];
    for (let g = 1; g < u.length; g++) p(v, u[g]);
  }
  for (const u of t)
    !i.has(u.id) || u.parentId === void 0 || i.has(u.parentId) && p(u.id, u.parentId);
  const c = /* @__PURE__ */ new Map();
  for (const u of i) {
    const v = s(u), g = c.get(v);
    g ? g.push(u) : c.set(v, [u]);
  }
  const y = [];
  for (const u of c.values()) {
    let v = 1 / 0, g = 1 / 0, b = -1 / 0, f = -1 / 0;
    for (const h of u) {
      const d = r.get(h);
      if (!d) continue;
      const m = Ni(d);
      m.minX < v && (v = m.minX), m.minY < g && (g = m.minY), m.maxX > b && (b = m.maxX), m.maxY > f && (f = m.maxY);
    }
    y.push({ ids: new Set(u), box: { minX: v, minY: g, maxX: b, maxY: f } });
  }
  return y;
}
function Fa(t, e, n) {
  var r;
  return {
    ...t,
    x: t.x + e,
    y: t.y + n,
    points: (r = t.points) == null ? void 0 : r.map(([o, i]) => [o + e, i + n]),
    ...t.type === "arrow" && t.orthogonalWaypoints ? { orthogonalWaypoints: t.orthogonalWaypoints.map((o) => ({ x: o.x + e, y: o.y + n })) } : {}
  };
}
function Du(t, e, n) {
  const r = Da(t, e);
  if (r.length < 2) return t;
  let o = 1 / 0, i = 1 / 0, a = -1 / 0, s = -1 / 0;
  for (const c of r)
    c.box.minX < o && (o = c.box.minX), c.box.minY < i && (i = c.box.minY), c.box.maxX > a && (a = c.box.maxX), c.box.maxY > s && (s = c.box.maxY);
  const p = { minX: o, minY: i, maxX: a, maxY: s }, x = /* @__PURE__ */ new Map();
  for (const c of r) {
    let y = 0, u = 0;
    switch (n) {
      case "left":
        y = p.minX - c.box.minX;
        break;
      case "center":
        y = (p.minX + p.maxX) / 2 - (c.box.minX + c.box.maxX) / 2;
        break;
      case "right":
        y = p.maxX - c.box.maxX;
        break;
      case "top":
        u = p.minY - c.box.minY;
        break;
      case "middle":
        u = (p.minY + p.maxY) / 2 - (c.box.minY + c.box.maxY) / 2;
        break;
      case "bottom":
        u = p.maxY - c.box.maxY;
        break;
    }
    if (!(y === 0 && u === 0))
      for (const v of c.ids) x.set(v, { dx: y, dy: u });
  }
  return x.size === 0 ? t : t.map((c) => {
    const y = x.get(c.id);
    return y ? Fa(c, y.dx, y.dy) : c;
  });
}
function Fu(t, e, n) {
  const r = Da(t, e);
  if (r.length < 3) return t;
  const o = n === "horizontal", i = [...r].sort((b, f) => o ? b.box.minX - f.box.minX : b.box.minY - f.box.minY), a = i[0], s = i[i.length - 1], p = i.slice(1, -1), x = o ? a.box.maxX : a.box.maxY, c = o ? s.box.minX : s.box.minY, y = p.reduce((b, f) => b + (o ? f.box.maxX - f.box.minX : f.box.maxY - f.box.minY), 0), u = (c - x - y) / (i.length - 1), v = /* @__PURE__ */ new Map();
  let g = x + u;
  for (const b of p) {
    const f = g - (o ? b.box.minX : b.box.minY), h = o ? b.box.maxX - b.box.minX : b.box.maxY - b.box.minY, d = o ? { dx: f, dy: 0 } : { dx: 0, dy: f };
    for (const m of b.ids) v.set(m, d);
    g += h + u;
  }
  return v.size === 0 ? t : t.map((b) => {
    const f = v.get(b.id);
    return f ? Fa(b, f.dx, f.dy) : b;
  });
}
function Dn(t) {
  if (t.length === 0) return null;
  let e = 1 / 0, n = 1 / 0, r = -1 / 0, o = -1 / 0;
  for (const i of t) {
    const a = Tt(i);
    e = Math.min(e, a.minX), n = Math.min(n, a.minY), r = Math.max(r, a.maxX), o = Math.max(o, a.maxY);
  }
  return { minX: e, minY: n, maxX: r, maxY: o };
}
function Oa(t, e, n, r, o, i) {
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
function wn(t, e, n, r, o) {
  return Oa(t, e, n, r, o, 80);
}
function jr(t, e, n, r) {
  return { x: t.x - e / 2 / r, y: t.y - n / 2 / r, z: r };
}
function Ou(t, e, n, r) {
  return t.minX >= e.x && t.maxX <= e.x + n / e.z && t.minY >= e.y && t.maxY <= e.y + r / e.z;
}
const _a = (t) => ({
  id: "view",
  version: 1,
  shapes: t
});
function co(t) {
  return t.filter((e) => e.type === "frame").map((e) => ({ id: e.id, name: Cn(e) }));
}
function _u(t, e) {
  return vc(_a(t), e);
}
function Au(t, e, n) {
  return yc(_a(t), e, n);
}
function Aa(t) {
  const e = t.filter((n) => !(n.type === "arrow" && (n.fromId || n.toId)));
  return Dn(e.length > 0 ? e : t);
}
function Rr(t, e, { dx: n, dy: r, externalRefs: o }) {
  const i = t.map(() => e()), a = /* @__PURE__ */ new Map();
  t.forEach((x, c) => {
    a.has(x.id) || a.set(x.id, i[c]);
  });
  const s = /* @__PURE__ */ new Map(), p = (x) => {
    if (x)
      return a.get(x) ?? (o === "keep" ? x : void 0);
  };
  return t.map((x, c) => {
    var u;
    let y = x.groupId;
    return y && (s.has(y) || s.set(y, e("g")), y = s.get(y)), {
      ...x,
      id: i[c],
      parentId: p(x.parentId),
      fromId: p(x.fromId),
      toId: p(x.toId),
      x: x.x + n,
      y: x.y + r,
      groupId: y,
      locked: void 0,
      points: (u = x.points) == null ? void 0 : u.map(([v, g]) => [v + n, g + r]),
      orthogonalWaypoints: x.type === "arrow" && x.orthogonalWaypoints ? x.orthogonalWaypoints.map((v) => ({ x: v.x + n, y: v.y + r })) : void 0
    };
  });
}
const nr = 24, Wa = "choi01-canvas-selection";
function Wu(t) {
  var e;
  return {
    ...t,
    points: (e = t.points) == null ? void 0 : e.map(([n, r]) => [n, r]),
    orthogonalWaypoints: t.type === "arrow" && t.orthogonalWaypoints ? t.orthogonalWaypoints.map((n) => ({ ...n })) : void 0
  };
}
function Hu(t) {
  try {
    const e = JSON.parse(t);
    return !e || typeof e != "object" || !("marker" in e) || e.marker !== Wa || !("shapes" in e) || !Array.isArray(e.shapes) ? null : e.shapes.map((n) => Qi(n));
  } catch {
    return null;
  }
}
function Ku({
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
  return ze(() => {
    const c = () => (x == null ? void 0 : x()) ?? { x: 0, y: 0 }, y = (h, d) => {
      o((m) => [...m, ...h]), e.current = [...e.current, ...h], a(new Set(h.map((m) => m.id))), s(d);
    }, u = async (h) => {
      const d = await Promise.all(h.map((w) => Eu(w).catch(() => null))), m = c();
      let l = m.y;
      const k = [];
      for (const w of d) {
        if (!w) continue;
        const C = sn({ id: p(), type: "image", ...w, x: m.x - w.w / 2, y: l - (k.length === 0 ? w.h / 2 : 0) });
        C && (k.push(C), l = C.y + w.h + 32);
      }
      return k.length === 0 ? (s("이미지를 붙여넣지 못했습니다"), !1) : (y(k, String(k.length) + "개 이미지 붙여넣음"), !0);
    }, v = (h) => {
      const d = h.replace(/\r\n?/g, `
`).split(`
`), m = Math.max(...d.map((N) => N.length)), l = Math.min(480, Math.max(120, m * 9 + 24)), k = Math.max(44, d.length * 24 + 20), w = c(), C = sn({ id: p(), type: "text", x: w.x - l / 2, y: w.y - k / 2, w: l, h: k, text: h });
      return C ? (y([C], "텍스트 붙여넣음"), !0) : !1;
    }, g = (h) => {
      const d = Rr(h, p, { dx: nr, dy: nr, externalRefs: "keep" });
      o((m) => [...m, ...d]), a(new Set(d.map((m) => m.id))), s(String(d.length) + "개 붙여넣음");
    }, b = (h, d) => {
      const m = h.map((C) => sn(C)).filter((C) => C !== null), l = Aa(m);
      if (!l) return [];
      const k = c(), w = Rr(m, p, {
        dx: k.x - (l.minX + l.maxX) / 2,
        dy: k.y - (l.minY + l.maxY) / 2,
        externalRefs: "drop"
      });
      return y(w, d ?? String(w.length) + "개 추가됨"), w;
    }, f = async (h) => {
      if (h.images.length > 0) return u(h.images);
      const d = h.text ? Hu(h.text) : null;
      if (d && d.length > 0)
        return g(d), !0;
      if (h.text && h.text.trim()) return v(h.text);
      const m = n.current;
      return m && m.length > 0 ? (g(m), !0) : !1;
    };
    return {
      pasteContent: f,
      insertShapesAtCentre: b,
      pasteClipboard: async () => {
        const h = await Yu();
        if (h && await f(h)) return;
        const d = n.current;
        if (d && d.length > 0) {
          g(d);
          return;
        }
        s("붙여넣을 내용이 없습니다");
      },
      copySelected: () => {
        var m;
        const h = mr(e.current, r.current), d = e.current.filter((l) => h.has(l.id)).map(Wu);
        d.length !== 0 && (n.current = d, typeof navigator < "u" && ((m = navigator.clipboard) != null && m.writeText) && navigator.clipboard.writeText(JSON.stringify({ marker: Wa, shapes: d })).catch(() => {
        }), s(String(d.length) + "개 복사됨"));
      },
      rotateSelected: (h) => {
        const d = r.current;
        d.size !== 0 && (o((m) => $u(m, d, h)), s(h === 0 ? "회전 초기화됨" : "회전됨"));
      },
      alignSelected: (h) => {
        const d = r.current;
        if (d.size < 2) return;
        const m = e.current, l = Du(m, d, h);
        l !== m && (o(l), s("정렬됨"));
      },
      distributeSelected: (h) => {
        const d = r.current;
        if (d.size < 3) return;
        const m = e.current, l = Fu(m, d, h);
        l !== m && (o(l), s("간격 정렬됨"));
      },
      reorderSelected: (h) => {
        const d = r.current;
        d.size !== 0 && (o((m) => Cu(m, d, h)), s("레이어 순서 변경됨"));
      },
      deleteSelected: () => {
        i(r.current);
      },
      toggleLocked: () => {
        const h = r.current;
        if (h.size === 0) return;
        const d = e.current.filter((m) => h.has(m.id)).every((m) => m.locked);
        o((m) => m.map((l) => h.has(l.id) ? { ...l, locked: !d || void 0 } : l)), s(d ? "잠금 해제됨" : "잠김");
      },
      duplicateSelected: () => {
        const h = mr(e.current, r.current);
        if (h.size === 0) return;
        const d = Rr(
          e.current.filter((m) => h.has(m.id)),
          p,
          { dx: nr, dy: nr, externalRefs: "keep" }
        );
        o((m) => [...m, ...d]), a(new Set(d.map((m) => m.id))), s(`${d.length}개 복제됨`);
      },
      group: () => {
        var m;
        const h = r.current;
        if (h.size < 2) return;
        const d = p("g");
        o((l) => l.map((k) => h.has(k.id) ? { ...k, groupId: d } : k)), s(`${h.size}개 그룹화됨`), (m = t.current) == null || m.focus();
      },
      ungroup: () => {
        var d;
        const h = r.current;
        h.size !== 0 && (o((m) => m.map((l) => h.has(l.id) ? { ...l, groupId: void 0 } : l)), s("그룹 해제됨"), (d = t.current) == null || d.focus());
      }
    };
  }, [n, o, t, p, i, a, r, s, e, x]);
}
function Ha(t, e, n = t) {
  if (t.length === 0) return null;
  const r = new Map(n.map((f) => [f.id, f])), o = /* @__PURE__ */ new Map(), i = (f) => {
    const h = o.get(f.id);
    if (h) return h;
    const d = ve(f, r, n);
    return o.set(f.id, d), d;
  }, a = (f) => {
    var m;
    if (f.type !== "arrow") return Tt(f);
    const h = i(f), d = (m = h.pathPoints) != null && m.length ? h.pathPoints : h.routing === "curved" ? [h.start, h.control, h.end] : [h.start, h.end];
    return {
      minX: Math.min(...d.map((l) => l.x)),
      minY: Math.min(...d.map((l) => l.y)),
      maxX: Math.max(...d.map((l) => l.x)),
      maxY: Math.max(...d.map((l) => l.y))
    };
  };
  let s = 1 / 0, p = 1 / 0, x = -1 / 0, c = -1 / 0;
  for (const f of t) {
    const h = a(f);
    s = Math.min(s, h.minX), p = Math.min(p, h.minY), x = Math.max(x, h.maxX), c = Math.max(c, h.maxY);
  }
  const y = 40, u = x - s + y * 2, v = c - p + y * 2;
  if (!Number.isFinite(u) || !Number.isFinite(v) || u > We.maxExportDimension || v > We.maxExportDimension || u * v > We.maxExportPixels) return null;
  const g = (f, h, d, m, l) => {
    const k = f.fontSize ?? d, w = Jt(f), C = ga(yr(f));
    if (C.length === 0) return "";
    const N = ne(f), M = f.textAlign === "right" ? "end" : f.textAlign === "center" ? "middle" : f.textAlign === "left" ? "start" : l, $ = M === "end" ? N.maxX - 12 : M === "middle" ? (N.minX + N.maxX) / 2 : N.minX + 12, z = N.minY + k + 12;
    return C.map((I, L) => {
      const F = I.map((D) => `<tspan style="${[
        D.bold ? "font-weight:700" : `font-weight:${m}`,
        D.italic ? "font-style:italic" : "",
        D.underline ? "text-decoration:underline" : ""
      ].filter(Boolean).join(";")}">${Ce(D.text)}</tspan>`).join("");
      return `<text x="${$}" y="${z + L * k * 1.4}" font-family="${Ce(w)}" font-size="${k}" fill="${h}" text-anchor="${M}">${F}</text>`;
    }).join("");
  }, b = t.map((f) => {
    const h = Et[f.color ?? "blue"], d = ne(f), m = he(f), l = f.rotation ? ` transform="rotate(${f.rotation * 180 / Math.PI} ${m.x} ${m.y})"` : "", k = f.strokeColor ?? (f.color ? Et[f.color].border : st.ink);
    if (f.type === "draw" && f.points) {
      const I = xa(f), L = Ce(Hn(f)), F = I.opacity === 1 ? "" : ` stroke-opacity="${I.opacity}" fill-opacity="${I.opacity}"`;
      return `<path d="${I.d}" fill="${I.filled ? L : "none"}" stroke="${I.filled ? "none" : L}" stroke-width="${I.width}"${F} stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    if (f.type === "arrow") {
      const I = i(f), L = f.strokeWidth ?? 2.5, F = Math.max(10, 8 + L * 2), D = Math.max(4, 2 + L), W = I.routing === "orthogonal" && I.pathPoints ? I.pathPoints : null, X = W && W.length > 1, it = X ? Jr(W) : I.routing === "curved" ? `M ${I.start.x} ${I.start.y} Q ${I.control.x} ${I.control.y} ${I.end.x} ${I.end.y}` : `M ${I.start.x} ${I.start.y} L ${I.end.x} ${I.end.y}`, bt = X ? oa(W) : I.routing === "curved" ? (() => {
        const H = $n(0.94, I.start, I.control, I.end);
        return Math.atan2(I.end.y - H.y, I.end.x - H.x);
      })() : Math.atan2(I.end.y - I.start.y, I.end.x - I.start.x), Ct = X ? _n(W[0], W[1]) : I.routing === "orthogonal" && I.start.side ? I.start.side === "e" ? 0 : I.start.side === "w" ? Math.PI : I.start.side === "s" ? Math.PI / 2 : -Math.PI / 2 : _n(I.start, I.end), wt = f.strokeStyle === "dashed" ? ' stroke-dasharray="8 5"' : f.strokeStyle === "dotted" ? ' stroke-dasharray="1.5 4"' : "", lt = (H, B, j, G) => {
        if (H === "dot") return `<circle cx="${B}" cy="${j}" r="${D}" fill="${k}"/>`;
        if (H === "none") return "";
        const K = `${B - F * Math.cos(G - 0.4)},${j - F * Math.sin(G - 0.4)}`, O = `${B - F * Math.cos(G + 0.4)},${j - F * Math.sin(G + 0.4)}`;
        return `<polygon points="${B},${j} ${K} ${O}" fill="${k}"/>`;
      }, dt = I.routing === "orthogonal" && I.pathPoints ? po(I.pathPoints) : I.bend === 0 ? { x: (I.start.x + I.end.x) / 2, y: (I.start.y + I.end.y) / 2 } : $n(0.5, I.start, I.control, I.end), Mt = Cn(f), St = Mt ? `<text x="${dt.x}" y="${dt.y - 6}" text-anchor="middle" font-family="${Ce(Jt(f))}" font-size="${f.fontSize ?? 12}" fill="${k}">${Ce(Mt)}</text>` : "";
      return `<path d="${it}" fill="none" stroke="${k}" stroke-width="${L}" stroke-linecap="round" stroke-linejoin="round"${wt}/>` + lt(f.arrowEnd ?? "arrow", I.end.x, I.end.y, bt) + lt(f.arrowStart ?? "none", I.start.x, I.start.y, Ct + Math.PI) + St;
    }
    if (f.type === "image" && f.src) {
      const I = ro(f.src);
      return I ? `<image href="${Ce(I)}" x="${d.minX}" y="${d.minY}" width="${d.maxX - d.minX}" height="${d.maxY - d.minY}"${l}/>` : "";
    }
    if (f.type === "frame")
      return `<g${l}><rect x="${d.minX}" y="${d.minY}" width="${d.maxX - d.minX}" height="${d.maxY - d.minY}" fill="none" stroke="${st.slate400}" stroke-width="${f.strokeWidth ?? 2}" rx="4"/><text x="${d.minX}" y="${d.minY - 8}" font-family="Inter, system-ui, sans-serif" font-size="13" fill="${st.muted}">${Ce(f.text ?? "프레임")}</text></g>`;
    if (f.type === "note")
      return `<g${l}><rect x="${d.minX}" y="${d.minY}" width="${d.maxX - d.minX}" height="${d.maxY - d.minY}" fill="${Sn(f)}"/><rect x="${d.minX}" y="${d.minY}" width="${d.maxX - d.minX}" height="6" fill="${h.border}"/>` + g(f, Ae(f), 14, "600", "start") + "</g>";
    if (f.type === "card") {
      const I = f.cardStyle === "glass";
      return `<g${l}><rect x="${d.minX}" y="${d.minY}" width="${d.maxX - d.minX}" height="${d.maxY - d.minY}" rx="16" fill="${I ? st.glassFill : st.slateCard}"/><text x="${d.minX + 16}" y="${d.minY + 24}" font-family="Inter, system-ui, sans-serif" font-size="10" fill="${st.slate400}">[ ${Ce(f.category ?? "ENTITY")} ]</text>` + g(f, st.white, 16, "700", "start") + "</g>";
    }
    const w = f.type === "rect" || f.type === "ellipse" || f.type === "triangle" || f.type === "diamond" || f.type === "hexagon" || f.type === "star" ? f.strokeWidth ?? 2 : 2, C = Sn(f), N = ua(f), M = f.type === "triangle" || f.type === "diamond" || f.type === "hexagon" || f.type === "star", $ = M ? da(f.type, d.maxX - d.minX, d.maxY - d.minY).split(" ").map((I) => {
      const [L, F] = I.split(",").map(Number);
      return `${L + d.minX},${F + d.minY}`;
    }).join(" ") : "", z = f.type === "ellipse" ? `<ellipse cx="${(d.minX + d.maxX) / 2}" cy="${(d.minY + d.maxY) / 2}" rx="${(d.maxX - d.minX) / 2}" ry="${(d.maxY - d.minY) / 2}" fill="${C}" stroke="${N}" stroke-width="${w}"/>` : M ? `<polygon points="${$}" fill="${C}" stroke="${N}" stroke-width="${w}" stroke-linejoin="round"/>` : `<rect x="${d.minX}" y="${d.minY}" width="${d.maxX - d.minX}" height="${d.maxY - d.minY}" rx="12" fill="${C}" stroke="${N}" stroke-width="${w}"/>`;
    return `<g${l}>${z}${g(f, h.text, 14, "700", "middle")}</g>`;
  }).join(`
`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${u}" height="${v}" viewBox="${s - y} ${p - y} ${u} ${v}"><rect x="${s - y}" y="${p - y}" width="${u}" height="${v}" fill="${e ? st.canvasDark : st.canvasLight}"/>` + b + "</svg>";
}
function Bu(t, e) {
  return Ha(t, e);
}
function lr(t, e, n) {
  return Ha(
    t.filter((r) => e.has(r.id)),
    n,
    t
  );
}
async function Fn(t) {
  const e = t();
  if (!e) return null;
  const n = /width="([\d.]+)" height="([\d.]+)"/.exec(e), r = Math.ceil(Number((n == null ? void 0 : n[1]) ?? 1200)), o = Math.ceil(Number((n == null ? void 0 : n[2]) ?? 800)), i = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}`, a = new Image();
  a.crossOrigin = "anonymous";
  try {
    await new Promise((u, v) => {
      a.onload = () => u(), a.onerror = () => v(new Error("svg rasterise failed")), a.src = i;
    });
  } catch {
    return null;
  }
  const s = 2, p = r * s, x = o * s;
  if (!Number.isSafeInteger(p) || !Number.isSafeInteger(x) || p > We.maxExportDimension || x > We.maxExportDimension || p * x > We.maxExportPixels) return null;
  const c = document.createElement("canvas");
  c.width = p, c.height = x;
  const y = c.getContext("2d");
  return y ? (y.scale(s, s), y.drawImage(a, 0, 0), new Promise((u) => {
    try {
      c.toBlob((v) => u(v), "image/png");
    } catch {
      u(null);
    }
  })) : null;
}
function ju(t, e, n) {
  if (t.length < 2) return;
  const r = t.filter(
    (u) => u.type !== "draw" && u.type !== "arrow" && u.type !== "frame" && u.type !== "image"
  );
  if (r.length < 2) return;
  const o = r.map((u, v) => ({
    id: u.id,
    i: v,
    x: he(u).x,
    // Deterministic jitter breaks the singularity when nodes start at
    // identical positions — otherwise every unit vector is (0, 0) and no
    // force ever separates them.
    y: he(u).y,
    vx: 0,
    vy: 0
  }));
  for (let u = 0; u < o.length; u++)
    for (let v = 0; v < u; v++)
      if (Math.abs(o[u].x - o[v].x) < 1 && Math.abs(o[u].y - o[v].y) < 1) {
        const g = 2 * Math.PI * u / o.length;
        o[u].x += Math.cos(g) * 10, o[u].y += Math.sin(g) * 10;
        break;
      }
  const i = new Map(o.map((u) => [u.id, u])), a = [];
  for (const u of t) {
    if (u.type !== "arrow") continue;
    const v = u.fromId ? i.get(u.fromId) : null, g = u.toId ? i.get(u.toId) : null;
    v && g && a.push([v, g]);
  }
  const s = 220, p = s * s, x = 80;
  let c = 400;
  const y = c / x;
  for (let u = 0; u < x; u++) {
    for (let v = 0; v < o.length; v++)
      o[v].vx = 0, o[v].vy = 0;
    for (let v = 0; v < o.length; v++)
      for (let g = v + 1; g < o.length; g++) {
        const b = o[v], f = o[g], h = b.x - f.x, d = b.y - f.y, m = Math.hypot(h, d) || 0.01, l = p / m, k = h / m * l, w = d / m * l;
        b.vx += k, b.vy += w, f.vx -= k, f.vy -= w;
      }
    for (const [v, g] of a) {
      const b = v.x - g.x, f = v.y - g.y, h = Math.hypot(b, f) || 0.01, d = h * h / s, m = b / h * d, l = f / h * d;
      v.vx -= m, v.vy -= l, g.vx += m, g.vy += l;
    }
    for (const v of o) {
      const g = Math.hypot(v.vx, v.vy) || 0.01, b = Math.min(g, c);
      v.x += v.vx / g * b, v.y += v.vy / g * b;
    }
    c = Math.max(0.5, c - y);
  }
  e((u) => u.map((v) => {
    const g = i.get(v.id);
    return g ? { ...v, x: g.x - v.w / 2, y: g.y - v.h / 2 } : v;
  })), n();
}
function Ru(t, {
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
    p = bc(t);
  } catch {
    return;
  }
  e || (n.current = [], r.current = [], o(p.shapes.map(Uu))), i(p.camera), a(/* @__PURE__ */ new Set()), s(null);
}
function Uu(t) {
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
      return Gu(t);
  }
}
function Gu(t) {
  throw new wc(`Unhandled canvas shape type: ${String(t)}.`);
}
const Ur = (t) => t === "draw" || t === "highlighter";
function Vu({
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
  past: c,
  future: y,
  controlled: u,
  isDarkMode: v,
  minZoom: g,
  maxZoom: b,
  onToolChange: f,
  setSelectedStrokeWidth: h,
  onDirty: d,
  commit: m,
  selectNow: l,
  selectionActions: k,
  viewportCentre: w,
  setShapes: C,
  setLocalShapes: N,
  setCamera: M,
  setEditingId: $,
  setAnnouncement: z,
  setPenPanel: I,
  createId: L,
  addMindMapChild: F,
  addMindMapSibling: D,
  interactionRef: W,
  activeDrawRef: X,
  pendingDrawsRef: it,
  startPresentation: bt,
  stopPresentation: Ct,
  isPresenting: wt,
  applyRemoteChanges: lt
}) {
  const dt = Ot((H) => {
    const B = w(), j = sn({
      id: L(),
      x: H.x ?? B.x - H.w / 2,
      y: H.y ?? B.y - H.h / 2,
      ...H
    });
    if (!j) throw new Error("Canvas could not create a valid shape.");
    return m((G) => [...G, j]), l(/* @__PURE__ */ new Set([j.id])), f("select"), z(`${j.type} 추가됨`), j;
  }, [m, L, f, l, z, w]), Mt = Ot(() => Bu(n.current, v), [v, n]), St = Ot(() => lr(
    n.current,
    (r == null ? void 0 : r.current) ?? /* @__PURE__ */ new Set(),
    v
  ), [v, r, n]);
  Ns(t, () => ({
    addNote: (H) => {
      dt({ type: "note", w: 180, h: 180, color: H, text: "" }), $(null);
    },
    addCard: (H, B, j, G) => {
      dt({ type: "card", w: 260, h: 150, text: H, category: B, cardStyle: j, color: G });
    },
    addText: () => {
      const H = dt({ type: "text", w: 220, h: 44, text: "" });
      $(H.id);
    },
    addShape: (H, B, j) => {
      dt({
        type: H,
        w: H === "ellipse" ? 220 : 200,
        h: H === "ellipse" ? 110 : 140,
        color: B,
        text: j ?? ""
      });
    },
    addArrow: () => {
      const H = w(), B = { id: L(), type: "arrow", x: H.x - 140, y: H.y, w: 280, h: 0 };
      m((j) => [...j, B]), l(/* @__PURE__ */ new Set([B.id])), f("select");
    },
    addImages: (H) => {
      const B = w();
      let j = B.y;
      const G = H.map((K) => {
        const O = sn({ id: L(), type: "image", ...K, x: B.x - K.w / 2, y: j });
        if (!O) throw new Error("Invalid canvas image.");
        return j += K.h + 32, O;
      });
      m((K) => [...K, ...G]), n.current = [...n.current, ...G], l(new Set(G.map((K) => K.id))), $(null), f("select");
    },
    addImage: (H, B, j, G) => {
      dt({ type: "image", w: j, h: G, src: H, fileName: B });
    },
    addFileCard: (H, B, j) => {
      dt({ type: "rect", w: 260, h: 120, color: "purple", text: j, src: B, fileName: H });
    },
    updateShapeText: (H, B) => {
      m((j) => j.map((G) => G.id === H && !G.locked ? { ...G, text: B, html: void 0 } : G));
    },
    setSelectedStrokeWidth: h,
    // While a pen tool is active the "active colour" is the pen colour, so
    // hosts that drive the palette through the handle see the same thing the
    // user sees on the canvas. Other tools keep the note/shape colour.
    setActiveColor: (H) => {
      Ur(i.current) ? p(H) : x(H);
    },
    getActiveColor: () => Ur(i.current) ? s.current : a.current,
    setTool: f,
    /**
     * Noteful's pen button: the first tap picks the pen, the second opens its
     * settings. From a non-ink tool it switches to `draw` and opens the panel
     * in one call (never closes it), so the panel always has an ink tool.
     */
    togglePenSettings: () => {
      if (!Ur(i.current)) {
        f("draw"), I("settings");
        return;
      }
      I((H) => H === "settings" ? null : "settings");
    },
    undo: () => {
      const H = c.current.pop();
      H && (y.current.push(n.current), C(H), l(/* @__PURE__ */ new Set()), $(null), d(), z("실행 취소"));
    },
    redo: () => {
      const H = y.current.pop();
      H && (c.current.push(n.current), C(H), l(/* @__PURE__ */ new Set()), $(null), d(), z("다시 실행"));
    },
    copySelected: k.copySelected,
    pasteClipboard: k.pasteClipboard,
    deleteSelected: k.deleteSelected,
    duplicateSelected: k.duplicateSelected,
    rotateSelected: k.rotateSelected,
    group: k.group,
    ungroup: k.ungroup,
    reorderSelected: k.reorderSelected,
    addMindMapChild: F,
    addMindMapSibling: D,
    insertShapes: (H, B) => {
      var O;
      f("select");
      const j = k.insertShapesAtCentre(H, B == null ? void 0 : B.announcement);
      if (j.length === 0) return [];
      const G = (O = e.current) == null ? void 0 : O.getBoundingClientRect(), K = Aa(j);
      return G && K && G.width > 0 && G.height > 0 && M((rt) => {
        const Nt = wn(K, G.width, G.height, g, b);
        return Nt.z < rt.z ? Nt : rt;
      }), j.map((rt) => rt.id);
    },
    zoomBy: (H) => {
      M((B) => {
        var rt;
        const j = (rt = e.current) == null ? void 0 : rt.getBoundingClientRect(), G = Math.min(b, Math.max(g, B.z * H));
        if (!j) return { ...B, z: G };
        const K = B.x + j.width / 2 / B.z, O = B.y + j.height / 2 / B.z;
        return { x: K - j.width / 2 / G, y: O - j.height / 2 / G, z: G };
      });
    },
    zoomTo: (H) => {
      M((B) => {
        var rt;
        const j = (rt = e.current) == null ? void 0 : rt.getBoundingClientRect(), G = Math.min(b, Math.max(g, H));
        if (!j) return { ...B, z: G };
        const K = B.x + j.width / 2 / B.z, O = B.y + j.height / 2 / B.z;
        return { x: K - j.width / 2 / G, y: O - j.height / 2 / G, z: G };
      });
    },
    resetZoom: () => {
      M((H) => {
        var K;
        const B = (K = e.current) == null ? void 0 : K.getBoundingClientRect();
        if (!B) return { ...H, z: 1 };
        const j = H.x + B.width / 2 / H.z, G = H.y + B.height / 2 / H.z;
        return { x: j - B.width / 2, y: G - B.height / 2, z: 1 };
      });
    },
    zoomToFit: () => {
      var Y;
      const H = n.current, B = (Y = e.current) == null ? void 0 : Y.getBoundingClientRect();
      if (H.length === 0 || !B) return;
      let j = 1 / 0, G = 1 / 0, K = -1 / 0, O = -1 / 0;
      for (const q of H) {
        const U = Tt(q);
        j = Math.min(j, U.minX), G = Math.min(G, U.minY), K = Math.max(K, U.maxX), O = Math.max(O, U.maxY);
      }
      const rt = 80, Nt = Math.min(b, Math.max(
        g,
        Math.min(B.width / (K - j + rt * 2), B.height / (O - G + rt * 2))
      ));
      M({
        x: (j + K) / 2 - B.width / 2 / Nt,
        y: (G + O) / 2 - B.height / 2 / Nt,
        z: Nt
      });
    },
    listFrames: () => co(n.current),
    startPresentation: bt,
    stopPresentation: Ct,
    isPresenting: wt,
    focusShape: (H) => {
      var O;
      const B = n.current.find((rt) => rt.id === H), j = (O = e.current) == null ? void 0 : O.getBoundingClientRect();
      if (!B || !j) return;
      const G = Tt(B), K = wn(G, j.width, j.height, g, b);
      M({ ...K, z: Math.min(K.z, 1) });
    },
    autoLayout: () => ju(n.current, m, () => z("자동 배치 완료")),
    exportSvg: Mt,
    exportPng: () => Fn(Mt),
    exportSvgForSelection: St,
    exportPngForSelection: () => Fn(St),
    applyRemoteChanges: lt,
    getSnapshot: () => ({ version: "canvas-v1", shapes: n.current, camera: o.current }),
    isInteracting: () => ((W == null ? void 0 : W.current.kind) ?? "none") !== "none" || !!(X != null && X.current) || ((it == null ? void 0 : it.current.length) ?? 0) > 0,
    loadSnapshot: (H) => Ru(H, {
      controlled: u,
      past: c,
      future: y,
      setLocalShapes: N,
      setCamera: M,
      selectNow: l,
      setEditingId: $
    })
  }), [
    dt,
    F,
    D,
    Mt,
    St,
    m,
    L,
    v,
    b,
    g,
    d,
    f,
    k,
    l,
    M,
    $,
    N,
    h,
    C,
    z,
    w,
    u,
    I,
    bt,
    Ct,
    wt,
    lt
  ]);
}
function qu(t) {
  return t.altKey || !t.ctrlKey && !t.metaKey ? null : t.code === "KeyZ" ? t.shiftKey ? "redo" : "undo" : t.code === "KeyY" ? "redo" : null;
}
function Zu(t) {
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
function Ju(t) {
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
function Qu({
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
  textualTypes: c,
  setIsSpaceDown: y,
  setEditingId: u,
  setShapes: v,
  setAnnouncement: g,
  commit: b,
  deleteSelection: f,
  selectNow: h,
  onDirty: d,
  onToolChange: m,
  viewActionsRef: l,
  createId: k,
  selectionActions: w,
  addMindMapChild: C,
  addMindMapSibling: N,
  presentingRef: M,
  presentationActionsRef: $
}) {
  const z = Ot((I, L) => {
    const F = r.current;
    F.size !== 0 && b((D) => D.map((W) => {
      var X;
      return F.has(W.id) && !W.locked ? {
        ...W,
        x: W.x + I,
        y: W.y + L,
        points: (X = W.points) == null ? void 0 : X.map(([it, bt]) => [it + I, bt + L])
      } : W;
    }));
  }, [b, r]);
  Wt(() => {
    const I = (X) => {
      const it = X;
      return !!it && (it.tagName === "INPUT" || it.tagName === "TEXTAREA" || it.isContentEditable);
    }, L = (X) => X instanceof Element && !!X.closest("input, select, button, textarea, option, label, [data-canvas-control]"), F = (X) => {
      var H, B, j, G, K, O, rt, Nt, Y, q, U, tt, ot, Yt, ft, Xt, at, T, V, nt, pt, _t;
      const it = t.current, bt = document.activeElement, Ct = X.target instanceof Node && !!(it != null && it.contains(X.target)), wt = !!it && (bt === it || it.contains(bt));
      if (!Ct && !wt) return;
      if (M != null && M.current) {
        if (L(X.target) && (X.code === "Space" || X.key === "Enter") || X.key === "Tab" || X.ctrlKey || X.metaKey || X.altKey) return;
        const kt = Ju(X);
        if (kt) {
          X.preventDefault();
          const mt = $ == null ? void 0 : $.current;
          kt === "next" ? (H = mt == null ? void 0 : mt.next) == null || H.call(mt) : kt === "previous" ? (B = mt == null ? void 0 : mt.previous) == null || B.call(mt) : kt === "first" ? (j = mt == null ? void 0 : mt.first) == null || j.call(mt) : kt === "last" ? (G = mt == null ? void 0 : mt.last) == null || G.call(mt) : (K = mt == null ? void 0 : mt.end) == null || K.call(mt);
        } else L(X.target) || X.preventDefault();
        return;
      }
      if (L(X.target)) return;
      if (X.code === "Space" && !I(X.target)) {
        y(!0), X.preventDefault();
        return;
      }
      if (I(X.target)) {
        if (X.key === "Escape")
          X.preventDefault(), u(null), (O = e.current) == null || O.blur(), (rt = t.current) == null || rt.focus();
        else if ((X.key === "Delete" || X.key === "Backspace") && !o.current) {
          const kt = r.current;
          f(kt) && X.preventDefault();
        }
        return;
      }
      const lt = r.current, dt = qu(X);
      if (dt) {
        if (X.preventDefault(), dt === "redo") {
          const kt = x.current.pop();
          kt && (p.current.push(n.current), v(kt), d(), g("다시 실행"));
        } else {
          const kt = p.current.pop();
          kt && (x.current.push(n.current), v(kt), d(), g("실행 취소"));
        }
        h(/* @__PURE__ */ new Set());
        return;
      }
      const Mt = X.metaKey || X.ctrlKey;
      if (Mt && X.key.toLowerCase() === "c") {
        X.preventDefault(), w.copySelected();
        return;
      }
      if (Mt && X.key.toLowerCase() === "v") return;
      if (Mt && X.key.toLowerCase() === "d") {
        X.preventDefault(), w.duplicateSelected();
        return;
      }
      if (Mt && X.key.toLowerCase() === "g") {
        if (X.preventDefault(), X.shiftKey)
          lt.size > 0 && (b((kt) => kt.map((mt) => lt.has(mt.id) ? { ...mt, groupId: void 0 } : mt)), g("그룹 해제됨"));
        else if (lt.size > 1) {
          const kt = k("g");
          b((mt) => mt.map((It) => lt.has(It.id) ? { ...It, groupId: kt } : It)), g(`${lt.size}개 그룹화됨`);
        }
        return;
      }
      if (Mt && X.shiftKey && X.code === "KeyL") {
        X.preventDefault(), lt.size > 0 && w.toggleLocked();
        return;
      }
      if (Mt && X.key.toLowerCase() === "a") {
        X.preventDefault(), h(new Set(n.current.map((kt) => kt.id))), g(`전체 ${n.current.length}개 선택됨`);
        return;
      }
      if (X.key === "Delete" || X.key === "Backspace") {
        f(lt) && X.preventDefault();
        return;
      }
      if (X.altKey && !X.metaKey && !X.ctrlKey && (X.code === "ArrowRight" || X.code === "ArrowDown")) {
        if (X.repeat) {
          X.preventDefault();
          return;
        }
        if (X.code === "ArrowRight" ? C() : N()) {
          X.preventDefault();
          return;
        }
      }
      if (X.key.startsWith("Arrow")) {
        X.preventDefault();
        const kt = X.shiftKey ? 10 : 1;
        X.key === "ArrowLeft" && z(-kt, 0), X.key === "ArrowRight" && z(kt, 0), X.key === "ArrowUp" && z(0, -kt), X.key === "ArrowDown" && z(0, kt);
        return;
      }
      if (X.key === "Tab" && !o.current && n.current.length > 0) {
        X.preventDefault();
        const kt = ((Nt = n.current.find((Dt) => lt.has(Dt.id))) == null ? void 0 : Nt.id) ?? null, mt = Au(n.current, kt, X.shiftKey ? -1 : 1);
        if (!mt) return;
        h(/* @__PURE__ */ new Set([mt])), (q = (Y = l == null ? void 0 : l.current) == null ? void 0 : Y.revealShape) == null || q.call(Y, mt);
        const It = n.current.find((Dt) => Dt.id === mt);
        It && g(`${It.type} 선택됨: ${Cn(It) || "내용 없음"}`);
        return;
      }
      if ((X.metaKey || X.ctrlKey) && !X.altKey && X.code === "KeyF") {
        X.preventDefault(), (tt = (U = l == null ? void 0 : l.current) == null ? void 0 : U.openFind) == null || tt.call(U);
        return;
      }
      if (X.altKey && !X.metaKey && !X.ctrlKey && X.code === "Digit1") {
        X.preventDefault(), (Yt = (ot = l == null ? void 0 : l.current) == null ? void 0 : ot.fitAll) == null || Yt.call(ot);
        return;
      }
      if (X.altKey && !X.metaKey && !X.ctrlKey && X.code === "Digit2") {
        X.preventDefault(), (Xt = (ft = l == null ? void 0 : l.current) == null ? void 0 : ft.fitSelection) == null || Xt.call(ft);
        return;
      }
      if (X.altKey && !X.metaKey && !X.ctrlKey && X.code === "Digit3") {
        X.preventDefault(), (T = (at = l == null ? void 0 : l.current) == null ? void 0 : at.zoomMax) == null || T.call(at);
        return;
      }
      if (!o.current && (X.code === "BracketRight" || X.code === "BracketLeft") && !X.metaKey && !X.ctrlKey && !X.altKey) {
        X.preventDefault(), (nt = (V = l == null ? void 0 : l.current) == null ? void 0 : V.smartZoom) == null || nt.call(V, X.code === "BracketRight" ? 1 : -1);
        return;
      }
      if (X.key === "Enter" && lt.size === 1) {
        const kt = n.current.find((mt) => lt.has(mt.id));
        kt && !kt.locked && c.includes(kt.type) && (X.preventDefault(), u(kt.id));
        return;
      }
      if (X.key === "Escape") {
        if (i.current.kind === "connect") {
          X.preventDefault(), a({ kind: "none" });
          return;
        }
        if (o.current) {
          X.preventDefault(), u(null), (pt = e.current) == null || pt.blur(), (_t = t.current) == null || _t.focus(), m("select");
          return;
        }
        h(/* @__PURE__ */ new Set()), m("select");
        return;
      }
      const St = Zu(X);
      St && (X.preventDefault(), s.current = St, m(St));
    }, D = (X) => {
      const it = t.current;
      !it || !(document.activeElement === it || it.contains(document.activeElement)) || X.code === "Space" && y(!1);
    }, W = (X) => {
      const it = t.current;
      if (!it) return;
      const bt = document.activeElement, Ct = bt === it || it.contains(bt), wt = X.target instanceof Node && it.contains(X.target);
      if (!Ct && !wt || I(X.target) || I(bt) || L(X.target)) return;
      const lt = Nu(X.clipboardData);
      X.preventDefault(), w.pasteContent(lt).then((dt) => {
        dt || g("붙여넣을 내용이 없습니다");
      });
    };
    return window.addEventListener("keydown", F), window.addEventListener("keyup", D), document.addEventListener("paste", W), () => {
      window.removeEventListener("keydown", F), window.removeEventListener("keyup", D), document.removeEventListener("paste", W);
    };
  }, [
    C,
    N,
    b,
    t,
    k,
    f,
    o,
    e,
    x,
    z,
    d,
    m,
    p,
    h,
    r,
    g,
    u,
    y,
    v,
    w,
    n,
    c,
    s
  ]);
}
function On(t) {
  return t.pointerType === "pen";
}
function td() {
  return typeof navigator < "u" && navigator.maxTouchPoints > 0 ? !0 : typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(any-pointer: coarse)").matches;
}
function ed(t, e) {
  return e && On(t);
}
function nd(t, e) {
  return !t || On(e);
}
function en(t, e) {
  return [(t[0] - e.x) * e.z, (t[1] - e.y) * e.z];
}
function Yi(t, e, n, r, o, i) {
  if (r === "raw") {
    let c = t[t.length - 1];
    for (let y = 0; y < e.length; y++) {
      const u = e[y];
      if (t.length >= We.maxDrawPoints) return;
      if (!(c && u[0] === c[0] && u[1] === c[1])) {
        if (t.push(u), o) {
          const v = i == null ? void 0 : i[y], g = o.length > 0 ? o[o.length - 1] : 0.5;
          o.push(v !== void 0 && Number.isFinite(v) && v > 0 ? Math.min(1, v) : g);
        }
        c = u;
      }
    }
    return;
  }
  const a = Math.max(n, 0.1), s = 0.05 / a, p = 4 / a;
  let x = t[t.length - 1];
  for (const c of e) {
    if (!x) {
      t.push(c), x = c;
      continue;
    }
    const y = c[0] - x[0], u = c[1] - x[1], v = Math.hypot(y, u);
    if (v < s) continue;
    const g = Math.max(1, Math.ceil(v / p)), b = Math.min(g, We.maxDrawPoints - t.length);
    if (b <= 0) return;
    for (let f = 1; f <= b; f++) {
      const h = [
        x[0] + y * (f / g),
        x[1] + u * (f / g)
      ];
      t.push(h);
    }
    x = t[t.length - 1];
  }
}
function rd(t) {
  const e = (t.points ?? []).map(([s, p]) => [s, p]);
  if (e.length === 0) return t;
  let n = e[0][0], r = e[0][1], o = n, i = r;
  for (const [s, p] of e)
    n = Math.min(n, s), r = Math.min(r, p), o = Math.max(o, s), i = Math.max(i, p);
  const a = { ...t, points: e, x: n, y: r, w: o - n, h: i - r };
  return t.pressures && t.pressures.length === e.length ? a.pressures = [...t.pressures] : delete a.pressures, a;
}
function Gr(t, e, n) {
  if (e.type !== "draw") return;
  const r = e.points ?? [];
  if (r.length === 0) return;
  const o = e.strokeWidth ?? 3, i = e.drawMode ?? "pen", a = Hn(e);
  if (t.save(), t.globalAlpha = i === "highlighter" ? 0.35 : 1, t.fillStyle = a, r.length === 1 && e.inkStyle === void 0) {
    const [c, y] = en(r[0], n);
    t.beginPath(), t.arc(c, y, Math.max(ir(o, i) * n.z, 0.5), 0, Math.PI * 2), t.fill(), t.restore();
    return;
  }
  if (typeof Path2D == "function") {
    const c = no(e);
    t.scale(n.z, n.z), t.translate(-n.x, -n.y);
    const y = new Path2D(c.d);
    c.filled ? t.fill(y) : (t.strokeStyle = a, t.lineWidth = c.width, t.lineCap = "round", t.lineJoin = "round", t.stroke(y)), t.restore();
    return;
  }
  if (r.length === 1 || e.inkStyle === "raw" && r.every(([c, y]) => c === r[0][0] && y === r[0][1])) {
    const [c, y] = en(r[0], n);
    t.beginPath(), t.arc(c, y, ir(o, i) * n.z, 0, Math.PI * 2), t.fill(), t.restore();
    return;
  }
  if (pa(e)) {
    const c = ma(r, e.pressures, o);
    if (c.length > 0) {
      t.beginPath();
      const [y, u] = en([c[0][0], c[0][1]], n);
      t.moveTo(y, u);
      for (let v = 1; v < c.length; v++) {
        const [g, b] = en([c[v][0], c[v][1]], n);
        t.lineTo(g, b);
      }
      t.closePath(), t.fill();
    }
    t.restore();
    return;
  }
  if (e.inkStyle === "raw") {
    t.beginPath();
    const c = r.map((v) => en(v, n));
    t.moveTo(c[0][0], c[0][1]);
    for (let v = 1; v < c.length - 1; v++) {
      const [g, b] = c[v], [f, h] = c[v + 1];
      t.quadraticCurveTo(g, b, (g + f) / 2, (b + h) / 2);
    }
    const [y, u] = c[c.length - 1];
    t.lineTo(y, u), t.strokeStyle = a, t.lineWidth = ir(o, i) * 2 * n.z, t.lineCap = "round", t.lineJoin = "round", t.stroke(), t.restore();
    return;
  }
  const s = ha(r, o, i);
  if (s.length === 0) {
    t.restore();
    return;
  }
  t.beginPath();
  const [p, x] = en([s[0][0], s[0][1]], n);
  t.moveTo(p, x);
  for (let c = 1; c < s.length; c++) {
    const [y, u] = en([s[c][0], s[c][1]], n);
    t.lineTo(y, u);
  }
  t.closePath(), t.fill(), t.restore();
}
function od(t, e, n, r) {
  const o = Math.max(1, Math.min(2, r)), i = Math.max(1, Math.round(e * o)), a = Math.max(1, Math.round(n * o));
  return t.width !== i && (t.width = i), t.height !== a && (t.height = a), t.style.width = `${e}px`, t.style.height = `${n}px`, o;
}
function xr(t, e, n, r, o = 1, i = null, a = !1) {
  var x, c;
  if (!t) return;
  const s = a ? (x = t.getContext) == null ? void 0 : x.call(t, "2d", { desynchronized: !0 }) : (c = t.getContext) == null ? void 0 : c.call(t, "2d");
  if (!s) return;
  const p = Math.max(1, Math.min(2, o || 1));
  s.setTransform(1, 0, 0, 1, 0, 0), s.clearRect(0, 0, t.width, t.height), s.setTransform(p, 0, 0, p, 0, 0);
  for (const y of e) Gr(s, y, r);
  if (n && Gr(s, n, r), n && n.type === "draw" && i && i.length > 0 && n.points && n.points.length > 0) {
    const y = {
      ...n,
      points: [n.points[n.points.length - 1], ...i],
      pressures: void 0
    };
    Gr(s, y, r);
  }
  s.setTransform(1, 0, 0, 1, 0, 0);
}
const id = 400;
function ad({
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
  penModeRef: c,
  activeColorRef: y,
  drawColorRef: u,
  drawCustomColorRef: v,
  drawStrokeWidth: g,
  drawInkStyle: b,
  eraserSettings: f,
  fastPenInput: h,
  camera: d,
  shapes: m,
  selected: l,
  isSpaceDown: k,
  textualTypes: w,
  setShapes: C,
  setEditingId: N,
  applyInteraction: M,
  selectNow: $,
  beginHistory: z,
  cancelHistory: I,
  commit: L,
  onToolChange: F,
  expandToGroups: D,
  toPage: W,
  createId: X,
  liveStrokeCanvasRef: it,
  activeDrawRef: bt,
  pendingDrawsRef: Ct,
  setIsPenMode: wt
}) {
  const lt = X, dt = yt(null), Mt = (Y, q) => {
    var Yt;
    const U = ((Yt = e.current) == null ? void 0 : Yt.dataset.canvasActiveTool) === "text" ? "text" : x.current;
    if (U !== "note" && U !== "text") return;
    const tt = W(Y, q);
    if (U === "text") {
      const ft = new Map(s.current.map((at) => [at.id, at])), Xt = [...s.current].reverse().find((at) => w.includes(at.type) && kn(at, tt.x, tt.y, a.current.z, ft, s.current));
      if (Xt) {
        $(/* @__PURE__ */ new Set([Xt.id])), N(Xt.id), x.current = "select", F("select");
        return;
      }
    }
    const ot = U === "note" ? { id: lt(), type: "note", x: tt.x - 90, y: tt.y - 90, w: 180, h: 180, color: "yellow", text: "" } : { id: lt(), type: "text", x: tt.x, y: tt.y - 22, w: 220, h: 44, text: "" };
    L((ft) => [...ft, ot]), $(/* @__PURE__ */ new Set([ot.id])), N(ot.id), x.current = "select", F("select");
  };
  Wt(() => {
    const Y = (U) => {
      var tt;
      c.current || U.target instanceof Element && U.target.closest('[role="textbox"], [data-canvas-inspector], [data-canvas-find], [data-canvas-minimap], [data-canvas-floating-bar]') || (tt = e.current) != null && tt.contains(U.target) && Mt(U.clientX, U.clientY);
    }, q = (U) => {
      var tt;
      c.current && (U.target instanceof Element && U.target.closest("[data-canvas-editor]") || (U.preventDefault(), (tt = window.getSelection()) == null || tt.removeAllRanges()));
    };
    return window.addEventListener("click", Y, !0), document.addEventListener("selectstart", q, !0), () => {
      window.removeEventListener("click", Y, !0), document.removeEventListener("selectstart", q, !0);
    };
  }, [e, c]);
  const St = () => {
    const [Y, q] = [...r.current.values()], U = a.current;
    M({
      kind: "pinch",
      startDist: Math.hypot(q.x - Y.x, q.y - Y.y) || 1,
      startZoom: U.z,
      startMidX: (Y.x + q.x) / 2,
      startMidY: (Y.y + q.y) / 2,
      camX: U.x,
      camY: U.y
    });
  };
  return { onPointerDown: (Y) => {
    var _t, kt, mt;
    let q = x.current;
    const U = Y.target instanceof Element ? Y.target : Y.currentTarget;
    if (On(Y) && i.current !== null && U.closest("[data-canvas-editor]")) return;
    const tt = Y.currentTarget.hasPointerCapture(Y.pointerId) || U.hasPointerCapture(Y.pointerId);
    if (!c.current && ed(Y, tt || td()) && (I(), r.current.clear(), bt.current = null, xr(
      it.current,
      Ct.current,
      null,
      a.current,
      window.devicePixelRatio || 1,
      null,
      h
    ), M({ kind: "none" }), q !== "draw" && q !== "highlighter" && q !== "eraser" && (q = "draw", x.current = "draw", F("draw")), wt(!0)), c.current && Y.pointerType === "touch") {
      if (Y.cancelable && Y.preventDefault(), o.current.kind !== "none") return;
      r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY });
      try {
        Y.currentTarget.setPointerCapture(Y.pointerId);
      } catch {
      }
      r.current.size === 2 && St();
      return;
    }
    if (!nd(c.current, Y)) {
      Y.cancelable && Y.preventDefault();
      return;
    }
    On(Y) && o.current.kind === "drawing" && t.finish(), c.current && On(Y) && (o.current.kind === "none" || o.current.kind === "pinch") && (r.current.clear(), M({ kind: "none" }));
    const ot = Y.target instanceof Element ? Y.target : null, Yt = !!(ot != null && ot.closest("[data-canvas-editor]")) && i.current !== null;
    r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY });
    const ft = o.current;
    if (ft.kind === "drawing" && ft.pointerId !== Y.pointerId) {
      r.current.delete(Y.pointerId);
      return;
    }
    !Yt && Y.cancelable && Y.preventDefault();
    const Xt = Y.currentTarget;
    try {
      Xt.setPointerCapture(Y.pointerId);
    } catch {
    }
    if (r.current.size === 2) {
      St();
      return;
    }
    if (r.current.size > 2) return;
    if (Y.button === 1 || k || q === "hand" || Y.button === 0 && q === "select" && Y.altKey) {
      M({ kind: "pan", startX: Y.clientX, startY: Y.clientY, camX: d.x, camY: d.y });
      return;
    }
    if (Y.button !== 0) return;
    const at = W(Y.clientX, Y.clientY), T = p.current;
    if (Yt || (N(null), (_t = n.current) == null || _t.blur(), (kt = e.current) == null || kt.focus()), q === "draw" || q === "highlighter") {
      const It = new Map(m.map((Ht) => [Ht.id, Ht])), Dt = [...m].reverse().find((Ht) => Ht.type === "note" && kn(Ht, at.x, at.y, d.z, It, m)), ct = {
        id: lt(),
        type: "draw",
        x: at.x,
        y: at.y,
        w: 0,
        h: 0,
        points: [[at.x, at.y]],
        color: u.current,
        ...v.current ? { strokeColor: v.current } : {},
        strokeWidth: g,
        inkStyle: b,
        drawMode: q === "highlighter" ? "highlighter" : "pen",
        ...Dt ? { parentId: Dt.id } : {},
        // Real stylus pressure shapes raw pen ink. Mouse, touch and the
        // highlighter keep an even width, as does smoothed ink.
        ...Y.pointerType === "pen" && Y.pressure > 0 && b === "raw" && q === "draw" ? { pressures: [Math.min(1, Y.pressure)] } : {}
      };
      t.start(ct, Y);
      return;
    }
    if (q === "arrow" || q === "frame" || kc.includes(q)) {
      const It = q, Dt = q === "arrow" ? { id: lt(), type: "arrow", x: at.x, y: at.y, w: 0, h: 0, color: y.current } : q === "frame" ? { id: lt(), type: "frame", x: at.x, y: at.y, w: 0, h: 0, text: "프레임" } : { id: lt(), type: It, x: at.x, y: at.y, w: 0, h: 0, color: y.current, text: "" };
      z(), C((ct) => [...ct, Dt]), M({ kind: "creating", id: Dt.id, startX: at.x, startY: at.y });
      return;
    }
    if (q === "note" || q === "text") {
      Mt(Y.clientX, Y.clientY);
      return;
    }
    if (q === "eraser") {
      z();
      const It = f ?? yn, Dt = go[It.size] ?? ya, ct = { inkOnly: It.inkOnly, wholeStroke: It.wholeStroke };
      C((Ht) => il(Ht, at.x, at.y, Dt, d.z, ct)), M({ kind: "erasing", lastX: at.x, lastY: at.y, radius: Dt, ...ct });
      return;
    }
    if (q === "lasso") {
      dt.current = null, M({
        kind: "lasso",
        points: [{ x: at.x, y: at.y }],
        baseSelection: [...T],
        additive: Y.shiftKey
      });
      return;
    }
    const V = new Map(m.map((It) => [It.id, It])), nt = i.current ? m.find((It) => It.id === i.current) : void 0, pt = Yt && nt ? nt : [...m].reverse().find((It) => kn(It, at.x, at.y, d.z, V, m));
    if (!pt)
      dt.current = null;
    else {
      const It = Date.now(), Dt = !Y.shiftKey && w.includes(pt.type) && ((mt = dt.current) == null ? void 0 : mt.id) === pt.id && It - dt.current.time < id, ct = Dt && !pt.locked ? pt.id : void 0;
      dt.current = Dt ? null : { id: pt.id, time: It };
      const Ht = Y.shiftKey ? new Set(T).add(pt.id) : T.has(pt.id) ? T : /* @__PURE__ */ new Set([pt.id]), Ut = D(Ht);
      $(Ut);
      const Qt = /* @__PURE__ */ new Map(), ye = new Set(m.filter((Ft) => !Ft.locked).map((Ft) => Ft.id));
      for (const Ft of m) {
        if (Ft.locked) continue;
        const Gt = Ft.parentId !== void 0 && Ut.has(Ft.parentId) && ye.has(Ft.parentId);
        (Ut.has(Ft.id) || Gt) && Qt.set(Ft.id, Ft);
      }
      for (const Ft of m) {
        if (Ft.type !== "frame" || Ft.locked || !Ut.has(Ft.id)) continue;
        const Gt = Tt(Ft);
        for (const se of m) {
          if (se.id === Ft.id || se.locked || Qt.has(se.id)) continue;
          const ce = he(se);
          ce.x >= Gt.minX && ce.x <= Gt.maxX && ce.y >= Gt.minY && ce.y <= Gt.maxY && Qt.set(se.id, se);
        }
      }
      if (Qt.size === 0) return;
      z(), M({ kind: "move", startX: at.x, startY: at.y, origin: Qt, editOnReleaseId: ct });
      return;
    }
    Y.shiftKey || $(/* @__PURE__ */ new Set()), M({
      kind: "marquee",
      startX: at.x,
      startY: at.y,
      curX: at.x,
      curY: at.y,
      screenStartX: Y.clientX,
      screenStartY: Y.clientY
    });
  }, onResizeHandleDown: (Y, q, U) => {
    q.locked || (Y.stopPropagation(), r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY }), z(), M({ kind: "resize", id: q.id, handle: U, start: q }));
  }, onRotateHandleDown: (Y, q) => {
    if (Y.stopPropagation(), q.locked) return;
    r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY });
    const U = W(Y.clientX, Y.clientY), tt = he(q);
    z(), M({
      kind: "rotate",
      id: q.id,
      startAngle: Math.atan2(U.y - tt.y, U.x - tt.x),
      startRotation: q.rotation ?? 0
    });
  }, onSelectionRotateHandleDown: (Y) => {
    Y.stopPropagation(), Y.cancelable && Y.preventDefault();
    const q = s.current, U = [...p.current].filter((Yt) => q.some((ft) => ft.id === Yt && !ft.locked)), tt = Ta(q, new Set(U));
    if (!tt) return;
    r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY });
    try {
      Y.currentTarget.setPointerCapture(Y.pointerId);
    } catch {
    }
    const ot = W(Y.clientX, Y.clientY);
    z(), M({ kind: "rotate-selection", ids: U, pivot: tt, startAngle: Math.atan2(ot.y - tt.y, ot.x - tt.x), start: q });
  }, onConnectHandleDown: (Y, q) => {
    Y.stopPropagation(), r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY });
    const U = W(Y.clientX, Y.clientY);
    M({ kind: "connect", fromId: q.id, toX: U.x, toY: U.y, hoverId: null });
  }, onBendHandleDown: (Y, q) => {
    Y.stopPropagation(), !q.locked && (r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY }), z(), M({ kind: "bend", id: q.id }));
  }, onOrthogonalSegmentHandleDown: (Y, q, U) => {
    Y.stopPropagation(), r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY }), !q.locked && (z(), M({ kind: "orthogonal-segment", id: q.id, segmentIndex: U }));
  }, onArrowEndpointDown: (Y, q, U) => {
    Y.stopPropagation(), !q.locked && (r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY }), z(), M({ kind: "arrow-endpoint", id: q.id, endpoint: U, hoverId: null }));
  } };
}
function sd({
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
  applyInteraction: c,
  selectNow: y,
  expandToGroups: u,
  endHistory: v,
  commit: g,
  onToolChange: b,
  createId: f,
  drawing: h
}) {
  const d = f;
  Wt(() => {
    const m = (l) => {
      var w, C;
      if (!t.current.delete(l.pointerId)) return;
      try {
        (C = (w = l.target) == null ? void 0 : w.releasePointerCapture) == null || C.call(w, l.pointerId);
      } catch {
      }
      const k = e.current;
      if (k.kind !== "none") {
        if (k.kind === "pinch") {
          t.current.size < 2 && c({ kind: "none" });
          return;
        }
        if (p([]), k.kind === "lasso") {
          if (l.type === "pointerup") {
            const N = r(l.clientX, l.clientY), M = k.points[k.points.length - 1], $ = M && Math.hypot(N.x - M.x, N.y - M.y) > 1e-9 ? [...k.points, N] : k.points, z = $.length >= 3 ? o.current.filter((L) => !L.locked && Jc(he(L), $)).map((L) => L.id) : [], I = k.additive ? k.baseSelection : [];
            y(u(/* @__PURE__ */ new Set([...I, ...z]))), x(z.length > 0 ? `${z.length}개 올가미 선택됨` : "올가미 안에 선택할 항목이 없습니다");
          }
          c({ kind: "none" });
          return;
        }
        if (k.kind === "erasing") {
          if (l.type === "pointerup") {
            const N = r(l.clientX, l.clientY);
            i((M) => xo(
              M,
              { x: k.lastX, y: k.lastY },
              N,
              k.radius,
              n.current.z,
              k
            ));
          }
          s(null), v(), c({ kind: "none" });
          return;
        }
        if (k.kind === "connect") {
          const M = o.current.find((W) => W.id === k.fromId);
          if (c({ kind: "none" }), !M) return;
          const $ = { x: k.toX, y: k.toY }, z = he(M);
          if (!k.hoverId && Math.hypot($.x - z.x, $.y - z.y) < 30) return;
          const I = [];
          let L = k.hoverId, F = null;
          if (!L) {
            const W = yo(
              M,
              { x: $.x - Math.abs(M.w) / 2, y: $.y - Math.abs(M.h) / 2 },
              d()
            );
            I.push(W), F = W, L = W.id;
          }
          const D = Mr(M.id, L, d());
          I.push(D), g((W) => [...W, ...I]), F ? (y(/* @__PURE__ */ new Set([F.id])), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (X) => {
            X();
          })(() => a(F.type === "image" ? null : F.id)), x("개체 생성 및 연결됨")) : (y(/* @__PURE__ */ new Set([D.id])), typeof requestAnimationFrame == "function" ? requestAnimationFrame(() => a(D.id)) : a(D.id), x("연결 생성됨"));
          return;
        }
        if (k.kind === "bend") {
          v(), c({ kind: "none" });
          return;
        }
        if (k.kind === "drawing") {
          h.finish(l);
          return;
        }
        if (k.kind === "creating") {
          i((N) => N.map((M) => {
            if (M.id !== k.id) return M;
            const $ = Math.abs(M.w) < 4 && Math.abs(M.h) < 4 ? {
              ...M,
              w: M.type === "arrow" ? 200 : M.type === "frame" ? 480 : 180,
              h: M.type === "arrow" ? 0 : M.type === "frame" ? 320 : 120
            } : M;
            if ($.type === "arrow") return $;
            const z = ne($);
            return { ...$, x: z.minX, y: z.minY, w: z.maxX - z.minX, h: z.maxY - z.minY };
          })), v(), y(/* @__PURE__ */ new Set([k.id])), b("select"), c({ kind: "none" });
          return;
        }
        if ((k.kind === "move" || k.kind === "resize" || k.kind === "rotate" || k.kind === "rotate-selection" || k.kind === "orthogonal-segment" || k.kind === "arrow-endpoint") && v(), k.kind === "move" && k.editOnReleaseId && l.type === "pointerup") {
          const N = r(l.clientX, l.clientY);
          Math.hypot(N.x - k.startX, N.y - k.startY) * n.current.z <= pl && a(k.editOnReleaseId);
        }
        c({ kind: "none" });
      }
    };
    return window.addEventListener("pointerup", m), window.addEventListener("pointercancel", m), () => {
      window.removeEventListener("pointerup", m), window.removeEventListener("pointercancel", m);
    };
  }, [
    c,
    n,
    f,
    h,
    v,
    e,
    b,
    t,
    y,
    u,
    x,
    a,
    p,
    s,
    i,
    o,
    r,
    g
  ]);
}
function bo() {
  return typeof navigator > "u" ? !1 : /iPad|iPhone|iPod/.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
}
function lo(t) {
  let e = [];
  if (!bo() && typeof t.getCoalescedEvents == "function")
    try {
      e = t.getCoalescedEvents();
    } catch {
    }
  return [...e, t].filter((n) => Number.isFinite(n.clientX) && Number.isFinite(n.clientY));
}
function cd({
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
  applyInteraction: c,
  selectNow: y,
  expandToGroups: u,
  toPage: v,
  drawing: g
}) {
  Wt(() => {
    const b = (f) => {
      var l, k;
      if (!n.current.has(f.pointerId)) return;
      n.current.set(f.pointerId, { x: f.clientX, y: f.clientY });
      const h = r.current;
      if (h.kind === "none") return;
      const d = o.current;
      if (h.kind === "pinch") {
        if (n.current.size < 2) return;
        const [w, C] = [...n.current.values()], N = Math.hypot(C.x - w.x, C.y - w.y) || 1, M = (w.x + C.x) / 2, $ = (w.y + C.y) / 2, z = (l = e.current) == null ? void 0 : l.getBoundingClientRect();
        if (!z) return;
        const I = Math.min(fl, Math.max(hl, h.startZoom * (N / h.startDist))), L = h.camX + (h.startMidX - z.left) / h.startZoom, F = h.camY + (h.startMidY - z.top) / h.startZoom;
        a({ x: L - (M - z.left) / I, y: F - ($ - z.top) / I, z: I });
        return;
      }
      if (h.kind === "pan") {
        a({
          x: h.camX - (f.clientX - h.startX) / d.z,
          y: h.camY - (f.clientY - h.startY) / d.z,
          z: d.z
        });
        return;
      }
      const m = v(f.clientX, f.clientY);
      if (h.kind === "erasing") {
        const w = lo(f).map((M) => v(M.clientX, M.clientY)), C = [{ x: h.lastX, y: h.lastY }, ...w];
        s((M) => {
          let $ = M;
          for (let z = 1; z < C.length; z++)
            $ = xo($, C[z - 1], C[z], h.radius, d.z, h);
          return $;
        });
        const N = w.at(-1);
        N && (p(N), c({ ...h, lastX: N.x, lastY: N.y }));
        return;
      }
      if (h.kind === "connect") {
        const w = i.current, C = new Map(w.map((M) => [M.id, M])), N = [...w].reverse().find((M) => M.id !== h.fromId && fr.includes(M.type) && kn(M, m.x, m.y, d.z, C, w));
        c({ ...h, toX: m.x, toY: m.y, hoverId: (N == null ? void 0 : N.id) ?? null });
        return;
      }
      if (h.kind === "bend") {
        const w = i.current, C = w.find((D) => D.id === h.id);
        if (!C) return;
        const N = ve(C, new Map(w.map((D) => [D.id, D])), w), M = N.end.x - N.start.x, $ = N.end.y - N.start.y, z = Math.hypot(M, $) || 1, I = (N.start.x + N.end.x) / 2, L = (N.start.y + N.end.y) / 2, F = (m.x - I) * (-$ / z) + (m.y - L) * (M / z);
        s((D) => D.map((W) => W.id === h.id ? { ...W, bend: F } : W));
        return;
      }
      if (h.kind === "orthogonal-segment") {
        const w = i.current, C = w.find((F) => F.id === h.id);
        if (!C) return;
        const N = ve(C, new Map(w.map((F) => [F.id, F])), w), M = N.routing === "orthogonal" ? N.pathPoints : void 0;
        if (!M || M.length < 2) return;
        const $ = M[h.segmentIndex], z = M[h.segmentIndex + 1];
        if (!$ || !z) return;
        const I = $.x === z.x ? m.x : m.y, L = zc(M, h.segmentIndex, I);
        s((F) => F.map((D) => D.id === h.id ? { ...D, routing: "orthogonal", orthogonalVariant: void 0, orthogonalWaypoints: L.slice(1, -1).map((W) => ({ x: W.x, y: W.y })) } : D));
        return;
      }
      if (h.kind === "arrow-endpoint") {
        const w = i.current, C = w.find((L) => L.id === h.id);
        if (!C) return;
        const N = new Map(w.map((L) => [L.id, L])), M = ve(C, N, w), $ = h.endpoint === "start" ? M.end : M.start, z = [...w].reverse().find((L) => L.id !== C.id && fr.includes(L.type) && kn(L, m.x, m.y, d.z, N, w)), I = z ? an(z, $.x, $.y) : { x: m.x, y: m.y };
        c({ ...h, hoverId: (z == null ? void 0 : z.id) ?? null }), s((L) => L.map((F) => {
          if (F.id !== C.id) return F;
          const D = h.endpoint === "start" ? I : $, W = h.endpoint === "end" ? I : $;
          return {
            ...F,
            x: D.x,
            y: D.y,
            w: W.x - D.x,
            h: W.y - D.y,
            fromId: h.endpoint === "start" ? z == null ? void 0 : z.id : F.fromId,
            toId: h.endpoint === "end" ? z == null ? void 0 : z.id : F.toId
          };
        }));
        return;
      }
      if (h.kind === "marquee") {
        c({ ...h, curX: m.x, curY: m.y });
        const w = Math.min(h.startX, m.x), C = Math.max(h.startX, m.x), N = Math.min(h.startY, m.y), M = Math.max(h.startY, m.y), $ = Math.min(h.screenStartX, f.clientX), z = Math.max(h.screenStartX, f.clientX), I = Math.min(h.screenStartY, f.clientY), L = Math.max(h.screenStartY, f.clientY), F = /* @__PURE__ */ new Map();
        (k = e.current) == null || k.querySelectorAll("[data-canvas-shape-id]").forEach((W) => {
          const X = W.dataset.canvasShapeId;
          X && F.set(X, W.getBoundingClientRect());
        });
        const D = i.current.filter((W) => {
          if (W.locked) return !1;
          const X = F.get(W.id);
          if (X)
            return X.right >= $ && X.left <= z && X.bottom >= I && X.top <= L;
          const it = Tt(W);
          return it.maxX >= w && it.minX <= C && it.maxY >= N && it.minY <= M;
        }).map((W) => W.id);
        y(u(new Set(D)));
        return;
      }
      if (h.kind === "lasso") {
        const w = 2 / Math.max(d.z, 0.1);
        let C = h.points;
        for (const N of lo(f)) {
          const M = v(N.clientX, N.clientY), $ = C[C.length - 1];
          (!$ || Math.hypot(M.x - $.x, M.y - $.y) >= w) && (C = [...C, M]);
        }
        C !== h.points && c({ ...h, points: C });
        return;
      }
      if (h.kind === "move") {
        let w = m.x - h.startX, C = m.y - h.startY;
        const N = h.origin;
        if (t) {
          const M = (() => {
            let I = 1 / 0, L = 1 / 0, F = -1 / 0, D = -1 / 0;
            return N.forEach((W) => {
              const X = Tt({ ...W, x: W.x + w, y: W.y + C });
              I = Math.min(I, X.minX), L = Math.min(L, X.minY), F = Math.max(F, X.maxX), D = Math.max(D, X.maxY);
            }), { minX: I, minY: L, maxX: F, maxY: D };
          })(), $ = i.current.filter((I) => !N.has(I.id)), z = al(M, $, d.z);
          w += z.dx, C += z.dy, x(z.guides);
        } else
          x([]);
        s((M) => M.map(($) => {
          var I;
          const z = N.get($.id);
          return z ? {
            ...$,
            x: z.x + w,
            y: z.y + C,
            points: (I = z.points) == null ? void 0 : I.map(([L, F]) => [L + w, F + C]),
            ...z.type === "arrow" && z.orthogonalWaypoints ? { orthogonalWaypoints: z.orthogonalWaypoints.map((L) => ({ x: L.x + w, y: L.y + C })) } : {}
          } : $;
        }));
        return;
      }
      if (h.kind === "drawing") {
        if (h.pointerId !== f.pointerId) return;
        g.move(f);
        return;
      }
      if (h.kind === "creating") {
        s((w) => w.map((C) => C.id === h.id ? { ...C, w: m.x - h.startX, h: m.y - h.startY } : C));
        return;
      }
      if (h.kind === "rotate") {
        const w = i.current.find(($) => $.id === h.id);
        if (!w) return;
        const C = he(w), N = Math.atan2(m.y - C.y, m.x - C.x);
        let M = h.startRotation + (N - h.startAngle);
        f.shiftKey && (M = Math.round(M / (Math.PI / 12)) * (Math.PI / 12)), s(($) => $.map((z) => z.id === h.id ? { ...z, rotation: M } : z));
        return;
      }
      if (h.kind === "rotate-selection") {
        const { pivot: w } = h;
        let C = Math.atan2(m.y - w.y, m.x - w.x) - h.startAngle;
        f.shiftKey && (C = Math.round(C / (Math.PI / 12)) * (Math.PI / 12));
        const N = new Set(h.ids), M = new Map(so(h.start, N, C, w).filter(($, z) => $ !== h.start[z]).map(($) => [$.id, $]));
        s(($) => $.map((z) => M.get(z.id) ?? z));
        return;
      }
      if (h.kind === "resize") {
        const { start: w, handle: C } = h, N = ur(w, m.x, m.y);
        s((M) => M.map(($) => {
          if ($.id !== w.id) return $;
          let { x: z, y: I, w: L, h: F } = w;
          if (C.includes("e") && (L = Math.max(20, N.x - w.x)), C.includes("s") && (F = Math.max(20, N.y - w.y)), C.includes("w")) {
            const D = w.x + w.w;
            z = Math.min(N.x, D - 20), L = D - z;
          }
          if (C.includes("n")) {
            const D = w.y + w.h;
            I = Math.min(N.y, D - 20), F = D - I;
          }
          return { ...$, x: z, y: I, w: L, h: F, manualSize: $.type === "text" ? !0 : $.manualSize };
        }));
      }
    };
    return window.addEventListener("pointermove", b), () => {
      window.removeEventListener("pointermove", b);
    };
  }, [
    c,
    o,
    e,
    g,
    u,
    r,
    t,
    n,
    y,
    i,
    v
  ]);
}
function ld(t) {
  cd(t), sd(t);
}
const ud = Math.PI * 2;
function Wn(t, e) {
  return Math.hypot(t[0] - e[0], t[1] - e[1]);
}
function dd(t) {
  let e = 0;
  for (let n = 1; n < t.length; n++) e += Wn(t[n - 1], t[n]);
  return e;
}
function wo(t, e, n) {
  const r = n[0] - e[0], o = n[1] - e[1], i = r * r + o * o;
  if (i === 0) return Wn(t, e);
  const a = Math.max(0, Math.min(1, ((t[0] - e[0]) * r + (t[1] - e[1]) * o) / i));
  return Math.hypot(t[0] - (e[0] + a * r), t[1] - (e[1] + a * o));
}
function uo(t, e) {
  if (t.length < 3) return [...t];
  let n = 0, r = 0;
  for (let a = 1; a < t.length - 1; a++) {
    const s = wo(t[a], t[0], t[t.length - 1]);
    s > n && (n = s, r = a);
  }
  if (n <= e) return [t[0], t[t.length - 1]];
  const o = uo(t.slice(0, r + 1), e), i = uo(t.slice(r), e);
  return [...o.slice(0, -1), ...i];
}
function Pi(t, e) {
  let n = 0;
  for (const r of t) {
    let o = 1 / 0;
    for (let i = 0; i < e.length; i++)
      o = Math.min(o, wo(r, e[i], e[(i + 1) % e.length]));
    n += o;
  }
  return n / t.length;
}
function Vr(t, e) {
  const n = [];
  for (let r = 0; r < t.length; r++) {
    const o = t[r], i = t[(r + 1) % t.length], a = Math.max(1, Math.ceil(Wn(o, i) / e));
    for (let s = 0; s < a; s++) {
      const p = s / a;
      n.push([o[0] + (i[0] - o[0]) * p, o[1] + (i[1] - o[1]) * p]);
    }
  }
  return n.push([t[0][0], t[0][1]]), n;
}
function Ei(t, e, n, r, o) {
  const i = [];
  for (let a = 0; a <= o; a++) {
    const s = a / o * ud;
    i.push([t + n * Math.cos(s), e + r * Math.sin(s)]);
  }
  return i;
}
function hd(t, e = 24) {
  const n = [];
  for (const N of t) {
    const M = n[n.length - 1];
    (!M || Wn(M, N) > 0.01) && n.push(N);
  }
  if (n.length < 2) return null;
  let r = 1 / 0, o = 1 / 0, i = -1 / 0, a = -1 / 0;
  for (const [N, M] of n)
    r = Math.min(r, N), o = Math.min(o, M), i = Math.max(i, N), a = Math.max(a, M);
  const s = i - r, p = a - o, x = Math.hypot(s, p);
  if (x < e) return null;
  const c = n[0], y = n[n.length - 1], u = dd(n), v = Wn(c, y);
  if (v >= x * 0.8 && Math.max(...n.map((M) => wo(M, c, y))) <= Math.max(3, v * 0.07) && u <= v * 1.15)
    return { kind: "line", points: [[c[0], c[1]], [y[0], y[1]]] };
  if (v > Math.max(x * 0.25, 12) || n.length < 8) return null;
  const g = (r + i) / 2, b = (o + a) / 2, f = Math.max(s / 2, 1), h = Math.max(p / 2, 1);
  let d = 0;
  for (const [N, M] of n) {
    const $ = Math.hypot((N - g) / f, (M - b) / h);
    d += Math.abs($ - 1) * Math.min(f, h);
  }
  d /= n.length;
  const m = [...n.slice(0, -1), c], l = uo(m, x * 0.09).slice(0, -1), k = l.length, w = k >= 3 ? Pi(n, l) : 1 / 0, C = Math.max(2, x / 60);
  if (k >= 3 && k <= 6 && w < d * 0.8 && w <= x * 0.05) {
    if (k === 4) {
      const N = [[r, o], [i, o], [i, a], [r, a]];
      return Pi(n, N) <= x * 0.06 ? { kind: "rectangle", points: Vr(N, C) } : { kind: "rectangle", points: Vr(l, C) };
    }
    return { kind: k === 3 ? "triangle" : "polygon", points: Vr(l, C) };
  }
  if (d <= Math.min(f, h) * 0.18 + 2) {
    const N = Math.abs(f - h) <= Math.max(f, h) * 0.15, M = (f + h) / 2;
    return N ? { kind: "circle", points: Ei(g, b, M, M, 72) } : { kind: "ellipse", points: Ei(g, b, f, h, 72) };
  }
  return null;
}
const fd = 550, pd = 6, md = 28;
function xd(t) {
  const e = yt(t);
  e.current = t;
  const n = yt([]), r = yt([]), o = yt([]), i = yt(null), a = yt(null), s = yt(null), p = yt(null), x = ze(() => {
    const c = () => {
      p.current !== null && clearTimeout(p.current), p.current = null;
    }, y = () => {
      var C;
      p.current = null;
      const d = e.current, m = s.current, l = d.activeDrawRef.current;
      if (!d.holdToShape || !m || m.snapped || (l == null ? void 0 : l.id) !== m.shapeId || !l.points) return;
      g(), b();
      const k = Math.max(d.cameraRef.current.z, 0.1), w = hd(l.points, md / k);
      if (w) {
        if (m.snapped = !0, o.current = [], l.pressures && l.pressures.length > 0) {
          const N = l.pressures.reduce((M, $) => M + $, 0) / l.pressures.length;
          l.pressures = w.points.map(() => N);
        }
        l.points = w.points, v(), (C = d.onShapeRecognized) == null || C.call(d, w.kind);
      }
    }, u = (d, m) => {
      const l = s.current;
      !e.current.holdToShape || !l || l.snapped || l.anchor && Math.hypot(d - l.anchor.x, m - l.anchor.y) <= pd || (l.anchor = { x: d, y: m }, c(), p.current = setTimeout(y, fd));
    }, v = () => {
      const d = e.current;
      xr(
        d.liveStrokeCanvasRef.current,
        d.pendingDrawsRef.current,
        d.activeDrawRef.current,
        d.cameraRef.current,
        window.devicePixelRatio || 1,
        o.current,
        d.fastPenInput
      );
    }, g = () => {
      i.current !== null && cancelAnimationFrame(i.current), i.current = null;
    }, b = () => {
      var w;
      const d = e.current, m = d.activeDrawRef.current, l = n.current.splice(0), k = r.current.splice(0);
      (m == null ? void 0 : m.id) === ((w = s.current) == null ? void 0 : w.shapeId) && (m != null && m.points) && Yi(
        m.points,
        l,
        d.cameraRef.current.z,
        m.type === "draw" ? m.inkStyle : void 0,
        m.pressures,
        k
      );
    }, f = () => {
      a.current = null;
      const d = e.current, m = d.pendingDrawsRef.current.filter((l) => !d.queuedDrawIdsRef.current.has(l.id));
      if (m.length !== 0) {
        for (const l of m) d.queuedDrawIdsRef.current.add(l.id);
        d.commitDrawBatch(m);
      }
    };
    return {
      start(d, m) {
        g(), n.current = [], r.current = [], o.current = [], c(), s.current = { shapeId: d.id, pointerId: m.pointerId, raw: !1, anchor: null, snapped: !1 }, e.current.activeDrawRef.current = d, e.current.applyInteraction({ kind: "drawing", id: d.id, pointerId: m.pointerId }), Number.isFinite(m.clientX) && Number.isFinite(m.clientY) && u(m.clientX, m.clientY), v();
      },
      move(d) {
        const m = e.current, l = s.current, k = m.activeDrawRef.current;
        if (!(!l || l.pointerId !== d.pointerId || (k == null ? void 0 : k.id) !== l.shapeId || !k.points || m.interactionRef.current.kind !== "drawing")) {
          if (d.type === "pointerrawupdate") {
            if (bo()) return;
            l.raw = !0;
          } else if (l.raw)
            return;
          if (!l.snapped) {
            if (d.shiftKey) {
              g(), n.current = [], r.current = [], o.current = [];
              const w = m.toPage(d.clientX, d.clientY);
              k.points = [k.points[0], [w.x, w.y]], k.pressures && (k.pressures = [k.pressures[0], k.pressures[k.pressures.length - 1]]), v();
              return;
            }
            o.current = [];
            for (const w of lo(d)) {
              const C = m.toPage(w.clientX, w.clientY);
              n.current.push([C.x, C.y]), r.current.push(w.pointerType === "pen" && w.pressure > 0 ? w.pressure : Number.NaN);
            }
            if (m.fastPenInput && d.pointerType === "pen" && typeof d.getPredictedEvents == "function") {
              let w = [];
              try {
                w = d.getPredictedEvents();
              } catch {
                w = [];
              }
              const C = [];
              for (const N of w) {
                if (!Number.isFinite(N.clientX) || !Number.isFinite(N.clientY)) continue;
                if (Math.hypot(N.clientX - d.clientX, N.clientY - d.clientY) > 24) break;
                const M = m.toPage(N.clientX, N.clientY);
                if (C.push([M.x, M.y]), C.length >= 4) break;
              }
              o.current = C;
            }
            Number.isFinite(d.clientX) && Number.isFinite(d.clientY) && u(d.clientX, d.clientY), i.current === null && (i.current = requestAnimationFrame(() => {
              i.current = null, b(), v();
            }));
          }
        }
      },
      finish: (d, m = !1) => {
        const l = s.current;
        if (d && (l == null ? void 0 : l.pointerId) !== d.pointerId) return;
        const k = e.current;
        c(), g(), o.current = [], l != null && l.snapped && (n.current = []), l != null && l.snapped && (r.current = []), b();
        const w = k.activeDrawRef.current;
        if (l && (w == null ? void 0 : w.id) === l.shapeId && w.points) {
          if (!l.snapped && (d == null ? void 0 : d.type) === "pointerup" && Number.isFinite(d.clientX) && Number.isFinite(d.clientY)) {
            const C = k.toPage(d.clientX, d.clientY);
            Yi(
              w.points,
              [[C.x, C.y]],
              k.cameraRef.current.z,
              w.type === "draw" ? w.inkStyle : void 0,
              w.pressures,
              [Number.NaN]
            );
          }
          k.pendingDrawsRef.current.push(rd(w)), k.activeDrawRef.current = null, k.pointers.current.delete(l.pointerId), k.interactionRef.current.kind === "drawing" && k.applyInteraction({ kind: "none" }), v();
        }
        s.current = null, m ? (a.current !== null && cancelAnimationFrame(a.current), f()) : a.current === null && (a.current = requestAnimationFrame(f));
      },
      cancel() {
        var l;
        c(), g(), n.current = [], r.current = [], o.current = [];
        const d = e.current, m = s.current;
        m && ((l = d.activeDrawRef.current) == null ? void 0 : l.id) === m.shapeId && (d.activeDrawRef.current = null, d.pointers.current.delete(m.pointerId), d.interactionRef.current.kind === "drawing" && d.applyInteraction({ kind: "none" }), v()), s.current = null;
      }
    };
  }, []);
  return Wt(() => {
    const c = t.containerRef.current, y = (b) => {
      b.target === c && e.current.pointers.current.has(b.pointerId) && !(c != null && c.hasPointerCapture(b.pointerId)) && x.finish(b);
    }, u = () => {
      x.finish(void 0, !0);
      const b = e.current;
      b.interactionRef.current.kind === "pinch" && b.applyInteraction({ kind: "none" }), b.interactionRef.current.kind === "none" && b.pointers.current.clear();
    }, v = () => {
      document.visibilityState === "hidden" && u();
    }, g = (b) => {
      b.key === "Escape" && s.current && b.target instanceof Node && (c != null && c.contains(b.target)) && (b.preventDefault(), x.cancel());
    };
    return window.addEventListener("pointerrawupdate", x.move), window.addEventListener("blur", u), window.addEventListener("keydown", g), document.addEventListener("visibilitychange", v), c == null || c.addEventListener("lostpointercapture", y), () => {
      window.removeEventListener("pointerrawupdate", x.move), window.removeEventListener("blur", u), window.removeEventListener("keydown", g), document.removeEventListener("visibilitychange", v), c == null || c.removeEventListener("lostpointercapture", y), i.current !== null && cancelAnimationFrame(i.current), a.current !== null && cancelAnimationFrame(a.current), p.current !== null && clearTimeout(p.current), p.current = null, i.current = null, a.current = null, n.current = [], s.current = null;
    };
  }, [x, t.containerRef]), x;
}
function gd({ containerRef: t, penModeRef: e, toolRef: n }) {
  Wt(() => {
    const r = t.current;
    if (!r) return;
    const o = r.ownerDocument, i = o.defaultView, a = /* @__PURE__ */ new Set(), s = (c) => {
      const y = Array.from(c.changedTouches), u = c.type !== "touchstart" && y.some((d) => a.has(d.identifier));
      if (c.type !== "touchstart")
        for (const d of y) a.delete(d.identifier);
      if (c.type === "touchcancel") return;
      const v = c.target instanceof Element ? c.target : null;
      if (v != null && v.closest("button, input, textarea, select, a, [data-canvas-inspector], [data-canvas-pen-palette]")) return;
      const g = n.current, b = g === "draw" || g === "highlighter" || g === "eraser", f = y.some((d) => d.touchType === "stylus"), h = c.type === "touchstart" && bo() && g !== "note" && g !== "text" && !(v != null && v.closest('[contenteditable="true"]')) && y.some((d) => {
        const m = d.radiusX || 0;
        return d.clientX - m < 10 || d.clientX + m > ((i == null ? void 0 : i.innerWidth) ?? 1 / 0) - 10;
      });
      if (!(!u && !e.current && !b && !f && !h)) {
        if (c.type === "touchstart")
          for (const d of y)
            Number.isFinite(d.identifier) && a.add(d.identifier);
        c.cancelable && c.preventDefault();
      }
    }, p = (c) => {
      const y = c.target instanceof Node && r.contains(c.target), u = o.activeElement && r.contains(o.activeElement);
      (y || u) && c.cancelable && c.preventDefault();
    }, x = { passive: !1, capture: !0 };
    for (const c of ["touchstart", "touchend", "touchcancel"])
      r.addEventListener(c, s, x);
    for (const c of ["gesturestart", "gesturechange", "gestureend"])
      o.addEventListener(c, p, x);
    return () => {
      for (const c of ["touchstart", "touchend", "touchcancel"])
        r.removeEventListener(c, s, !0);
      for (const c of ["gesturestart", "gesturechange", "gestureend"])
        o.removeEventListener(c, p, !0);
    };
  }, [t, e, n]);
}
const vd = {
  line: "직선",
  circle: "원",
  ellipse: "타원",
  triangle: "삼각형",
  rectangle: "사각형",
  polygon: "다각형"
};
function yd({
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
  activeColorRef: c,
  drawColorRef: y,
  drawCustomColorRef: u,
  drawStrokeWidth: v,
  drawInkStyle: g,
  eraserSettings: b,
  holdToShape: f = !1,
  fastPenInput: h = !1,
  objectSnapEnabled: d,
  camera: m,
  shapes: l,
  selected: k,
  isSpaceDown: w,
  textualTypes: C,
  setCamera: N,
  setShapes: M,
  setEditingId: $,
  setEraserPos: z,
  setGuides: I,
  setAnnouncement: L,
  applyInteraction: F,
  selectNow: D,
  beginHistory: W,
  endHistory: X,
  cancelHistory: it,
  commit: bt,
  onToolChange: Ct,
  expandToGroups: wt,
  toPage: lt,
  createId: dt,
  liveStrokeCanvasRef: Mt,
  activeDrawRef: St,
  pendingDrawsRef: H,
  queuedDrawIdsRef: B,
  commitDrawBatch: j,
  setIsPenMode: G
}) {
  gd({ containerRef: t, penModeRef: x, toolRef: p });
  const K = xd({
    containerRef: t,
    pointers: n,
    interactionRef: r,
    cameraRef: i,
    toPage: lt,
    applyInteraction: F,
    liveStrokeCanvasRef: Mt,
    activeDrawRef: St,
    pendingDrawsRef: H,
    queuedDrawIdsRef: B,
    commitDrawBatch: j,
    holdToShape: f,
    fastPenInput: h,
    onShapeRecognized: (rt) => L(`도형으로 바꿈: ${vd[rt]}`)
  }), O = ad({
    drawing: K,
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
    activeColorRef: c,
    drawColorRef: y,
    drawCustomColorRef: u,
    drawStrokeWidth: v,
    drawInkStyle: g,
    eraserSettings: b,
    fastPenInput: h,
    camera: m,
    shapes: l,
    selected: k,
    isSpaceDown: w,
    textualTypes: C,
    setShapes: M,
    setEditingId: $,
    applyInteraction: F,
    selectNow: D,
    beginHistory: W,
    cancelHistory: it,
    commit: bt,
    onToolChange: Ct,
    expandToGroups: wt,
    toPage: lt,
    createId: dt,
    liveStrokeCanvasRef: Mt,
    activeDrawRef: St,
    pendingDrawsRef: H,
    setIsPenMode: G
  });
  return ld({
    objectSnapEnabled: d,
    drawing: K,
    containerRef: t,
    pointers: n,
    interactionRef: r,
    cameraRef: i,
    shapesRef: a,
    setCamera: N,
    setShapes: M,
    setEditingId: $,
    setEraserPos: z,
    setGuides: I,
    setAnnouncement: L,
    applyInteraction: F,
    selectNow: D,
    endHistory: X,
    commit: bt,
    onToolChange: Ct,
    expandToGroups: wt,
    toPage: lt,
    createId: dt
  }), O;
}
function bd(t) {
  Vu(t);
  const e = ze(() => ({
    get current() {
      return t.toolRef.current === "highlighter" ? "draw" : t.toolRef.current;
    },
    set current(n) {
      t.toolRef.current = n;
    }
  }), [t.toolRef]);
  return Qu({ ...t, toolRef: e }), yd(t);
}
function wd({
  isDarkMode: t,
  tool: e,
  isSpaceDown: n,
  interaction: r,
  zoom: o
}) {
  const i = n || r.kind === "pan" ? "grabbing" : e === "hand" ? "grab" : e === "draw" || e === "lasso" ? "crosshair" : e === "eraser" ? "cell" : e === "select" ? "default" : "crosshair", a = t ? st.gridDark : st.gridLight, s = 40 * o;
  return { cursor: i, gridColor: a, gridSize: s, strokeColorOf: (x) => x.strokeColor ? Hn(x) : x.color ? Et[x.color].border : t ? "var(--canvas-slate-200)" : st.ink };
}
const nn = { width: 180, height: 120 };
function kd({ shapes: t, camera: e, isDarkMode: n, viewSize: r, onCenter: o }) {
  const i = yt(null), a = yt(!1), s = (h) => {
    const d = Tt(h);
    return { x: d.minX, y: d.minY, width: d.maxX - d.minX, height: d.maxY - d.minY };
  }, p = t.length > 0 ? t.map(s).reduce((h, d) => ({
    x: Math.min(h.x, d.x),
    y: Math.min(h.y, d.y),
    width: Math.max(h.x + h.width, d.x + d.width) - Math.min(h.x, d.x),
    height: Math.max(h.y + h.height, d.y + d.height) - Math.min(h.y, d.y)
  })) : { x: 0, y: 0, width: 0, height: 0 }, x = {
    x: e.x,
    y: e.y,
    width: r.width / e.z,
    height: r.height / e.z
  }, c = Mc(p, x, nn), y = (h) => {
    const d = i.current;
    if (!d) return null;
    const m = d.getBoundingClientRect(), l = m.width > 0 ? nn.width / m.width : 1, k = m.height > 0 ? nn.height / m.height : 1;
    return c.toWorld({
      x: (h.clientX - m.left) * l,
      y: (h.clientY - m.top) * k
    });
  }, u = (h) => {
    h.stopPropagation(), h.preventDefault(), a.current = !0;
    try {
      h.currentTarget.setPointerCapture(h.pointerId);
    } catch {
    }
    const d = y(h);
    d && o(d);
  }, v = (h) => {
    if (!a.current) return;
    h.stopPropagation();
    const d = y(h);
    d && o(d);
  }, g = (h) => {
    h.stopPropagation(), a.current = !1;
  }, b = c.toMinimap(x);
  return /* @__PURE__ */ S(
    "div",
    {
      ref: i,
      "data-canvas-minimap": "true",
      role: "presentation",
      className: `absolute z-30 border rounded-lg overflow-hidden shadow-md cursor-crosshair ${n ? "bg-slate-900/90 border-slate-700" : "bg-white/90 border-slate-300"}`,
      style: { right: 12, bottom: 12, width: nn.width, height: nn.height },
      onPointerDown: u,
      onPointerMove: v,
      onPointerUp: g,
      onClick: (h) => h.stopPropagation(),
      children: /* @__PURE__ */ A("svg", { width: nn.width, height: nn.height, className: "block", children: [
        t.map((h) => {
          const d = s(h), m = c.toMinimap(d), l = h.color ? Et[h.color] : void 0, k = h.type === "draw" ? h.strokeColor ?? (l == null ? void 0 : l.border) ?? st.ink : (l == null ? void 0 : l.bg) ?? st.marqueeFill;
          return /* @__PURE__ */ S(
            "rect",
            {
              "data-canvas-minimap-shape": h.id,
              x: m.x,
              y: m.y,
              width: Math.max(1.5, m.width),
              height: Math.max(1.5, m.height),
              fill: k,
              stroke: n ? "#475569" : "#94a3b8",
              strokeWidth: 0.5,
              rx: 1
            },
            h.id
          );
        }),
        /* @__PURE__ */ S(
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
const xe = 180, cn = 24, ue = 24, Ke = 56;
function de(t, e, n, r, o, i, a) {
  return { id: t, type: "frame", x: n, y: r, w: o, h: i, text: e, ...a ? { color: a } : {} };
}
function Be(t, e, n, r, o = "yellow", i = xe) {
  return { id: t, type: "note", x: n, y: r, w: i, h: i, color: o, text: e };
}
function Md() {
  const t = ue * 2 + xe * 3 + cn * 2, e = Ke + 64;
  return [
    de("frame", "회의록", 0, 0, t, e + xe + ue),
    { id: "title", type: "text", x: ue, y: Ke, w: t - ue * 2, h: 44, text: "회의 제목 · 날짜 · 참석자" },
    Be("agenda", "안건", ue, e, "yellow"),
    Be("decisions", "결정", ue + xe + cn, e, "green"),
    Be("actions", "할 일", ue + (xe + cn) * 2, e, "blue")
  ];
}
function Sd() {
  const t = ["월", "화", "수", "목", "금", "토", "일"], o = ue * 2 + 160 * t.length + 16 * (t.length - 1), i = Ke + 48 + 12 + 160 + ue, a = [de("frame", "주간 계획", 0, 0, o, i)];
  return t.forEach((s, p) => {
    const x = ue + p * 176;
    a.push({ id: `day-${p}`, type: "rect", x, y: Ke, w: 160, h: 48, color: p >= 5 ? "pink" : "grey", text: s }), a.push(Be(`plan-${p}`, "", x, Ke + 48 + 12, "yellow", 160));
  }), a;
}
function $d() {
  const t = xe + ue * 2 + 80, e = Ke + (xe + cn) * 2 + ue + 40, n = 40, r = (t - xe) / 2;
  return [
    de("todo", "할 일", 0, 0, t, e),
    de("doing", "진행 중", t + n, 0, t, e),
    de("done", "완료", (t + n) * 2, 0, t, e),
    Be("todo-1", "예: 자료 조사", r, Ke, "yellow"),
    Be("todo-2", "예: 초안 쓰기", r, Ke + xe + cn, "yellow")
  ];
}
function Cd() {
  return [
    de("strengths", "강점 (S)", 0, 0, 400, 320, "green"),
    de("weaknesses", "약점 (W)", 424, 0, 400, 320, "red"),
    de("opportunities", "기회 (O)", 0, 344, 400, 320, "blue"),
    de("threats", "위협 (T)", 424, 344, 400, 320, "peach")
  ];
}
function Id() {
  return [
    de("keep", "Keep · 계속할 것", 0, 0, 360, 480, "green"),
    de("problem", "Problem · 문제", 392, 0, 360, 480, "red"),
    de("try", "Try · 시도할 것", 392 * 2, 0, 360, 480, "blue")
  ];
}
function Xd() {
  const i = [
    ["idea-1", 320, -130],
    ["idea-2", 320, 130],
    ["idea-3", -320, -130],
    ["idea-4", -320, 130]
  ], a = [
    { id: "topic", type: "rect", x: -200 / 2, y: -80 / 2, w: 200, h: 80, color: "purple", text: "주제" }
  ];
  return i.forEach(([s, p, x], c) => {
    a.push(Be(s, `생각 ${c + 1}`, p - 140 / 2, x - 140 / 2, "yellow", 140)), a.push(Mr("topic", s, `link-${c + 1}`));
  }), a;
}
const Fd = [
  { id: "meeting", name: "회의록", description: "안건 · 결정 · 할 일 메모가 있는 회의 기록판", build: Md },
  { id: "weekly", name: "주간 계획", description: "월요일부터 일요일까지 요일별 칸", build: Sd },
  { id: "kanban", name: "칸반", description: "할 일 · 진행 중 · 완료 세 칸", build: $d },
  { id: "swot", name: "SWOT", description: "강점 · 약점 · 기회 · 위협 2×2", build: Cd },
  { id: "kpt", name: "회고 (KPT)", description: "Keep · Problem · Try 세 칸", build: Id },
  { id: "mindmap", name: "마인드맵", description: "가운데 주제와 생각 네 개", build: Xd }
], zd = 50, Ti = 5;
function Od(t, e = "yellow") {
  return t.replace(/\r\n?/g, `
`).split(`
`).map((r) => r.trim()).filter((r) => r.length > 0).slice(0, zd).map((r, o) => Be(
    `line-${o}`,
    r,
    o % Ti * (xe + cn),
    Math.floor(o / Ti) * (xe + cn),
    e
  ));
}
const rr = { minRows: 1, maxRows: 20, minCols: 1, maxCols: 10 }, Li = 160, Di = 48;
function Fi(t, e, n) {
  return Number.isNaN(t) ? e : Math.min(n, Math.max(e, Math.round(t)));
}
function _d(t, e) {
  const n = Fi(t, rr.minRows, rr.maxRows), r = Fi(e, rr.minCols, rr.maxCols), o = [];
  for (let i = 0; i < n; i += 1)
    for (let a = 0; a < r; a += 1)
      o.push({
        id: `cell-${i}-${a}`,
        type: "rect",
        x: a * Li,
        y: i * Di,
        w: Li,
        h: Di,
        groupId: "table",
        color: i === 0 ? "blue" : "grey",
        text: i === 0 ? `제목 ${a + 1}` : ""
      });
  return o;
}
if (typeof document < "u" && !document.querySelector("style[data-invoicex-canvas]")) {
  const t = document.createElement("style");
  t.setAttribute("data-invoicex-canvas", ""), t.textContent = $c, document.head.appendChild(t);
}
const Oe = 0.1, $e = 4, Oi = ["note", "card", "text", "rect", "ellipse", "triangle", "diamond", "hexagon", "star", "frame", "arrow"];
function Ka(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function _i(t, e, n) {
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
        return Ka(r);
    }
  });
}
function qr(t, e, n) {
  return t.map((r) => e.has(r.id) && r.type === "draw" && !r.locked ? { ...r, ...n } : r);
}
function Nd(t, e) {
  const n = Math.min(...t.map((s) => s.x)), r = Math.min(...t.map((s) => s.y)), o = Math.max(...t.map((s) => s.x + s.w)), i = Math.max(...t.map((s) => s.y + s.h)), a = Math.max(1, e.split(`
`).length);
  return { x: n, y: r, w: Math.max(120, o - n), h: Math.max(44, Math.min(i - r, a * 40)) };
}
function or(t = "s") {
  return `${t}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}
const Ad = Ys(function({
  boardIdentity: e = "standalone",
  isDarkMode: n,
  tool: r,
  activeColor: o,
  defaultActiveColor: i,
  onActiveColorChange: a,
  drawStrokeWidth: s,
  onDrawStrokeWidthChange: p,
  onToolChange: x,
  onDirty: c,
  onZoomChange: y,
  onSelectionChange: u,
  shapes: v,
  onShapesChange: g,
  peerCursors: b,
  onLocalCursor: f,
  renderDiagram: h,
  onRecognizeHandwriting: d,
  onSaveSelectionImage: m,
  onPresentationChange: l,
  drawInkStyle: k,
  onDrawInkStyleChange: w,
  objectSnapEnabled: C,
  onObjectSnapEnabledChange: N,
  showGrid: M,
  onShowGridChange: $,
  showMinimap: z,
  onShowMinimapChange: I,
  fastPenInput: L,
  onFastPenInputChange: F,
  currentUserName: D
}, W) {
  var Fo, Oo, _o, Ao, Wo;
  const {
    drawInkStyle: X,
    objectSnapEnabled: it,
    showGrid: bt,
    minimapEnabled: Ct,
    eraserSettings: wt,
    holdToShape: lt,
    fastPenInput: dt,
    selectInkStyle: Mt,
    selectObjectSnap: St,
    selectMinimap: H,
    selectEraserSettings: B,
    selectHoldToShape: j,
    selectFastPenInput: G
  } = pu({
    drawInkStyle: k,
    onDrawInkStyleChange: w,
    objectSnapEnabled: C,
    onObjectSnapEnabledChange: N,
    showGrid: M,
    onShowGridChange: $,
    showMinimap: z,
    onShowMinimapChange: I,
    fastPenInput: L,
    onFastPenInputChange: F
  }), {
    containerRef: K,
    editorRef: O,
    setLocalShapes: rt,
    controlled: Nt,
    shapes: Y,
    setShapes: q,
    camera: U,
    setCamera: tt,
    cameraRef: ot,
    selected: Yt,
    selectedRef: ft,
    editingId: Xt,
    setEditingId: at,
    editingIdRef: T,
    interaction: V,
    interactionRef: nt,
    applyInteraction: pt,
    isSpaceDown: _t,
    setIsSpaceDown: kt,
    guides: mt,
    setGuides: It,
    announcement: Dt,
    setAnnouncement: ct,
    showInspectorPalette: Ht,
    setShowInspectorPalette: Ut,
    eraserPos: Qt,
    setEraserPos: ye,
    isPenMode: Ft,
    setIsPenMode: Gt,
    penModeRef: se,
    setActiveColor: ce,
    activeColorRef: Pe,
    drawColor: be,
    setDrawColor: fe,
    drawColorRef: je,
    drawCustomColorRef: we,
    drawCustomColor: ln,
    setDrawCustomColor: Ee,
    drawStrokeWidth: le,
    setDrawStrokeWidth: un,
    installedFontFamilies: Re,
    pointers: pe,
    past: dn,
    future: P,
    selectNow: et,
    commit: xt,
    deleteSelection: te,
    beginHistory: ke,
    endHistory: Te,
    cancelHistory: Ue,
    toPage: Kn,
    viewportCentre: Z,
    expandToGroups: ut,
    toolRef: gt,
    shapesRef: J,
    liveStrokeCanvasRef: jt,
    activeDrawRef: ee,
    pendingDrawsRef: me,
    queuedDrawIdsRef: Ge,
    commitDrawBatch: In,
    applyRemoteChanges: Bn
  } = ku({
    boardIdentity: e,
    tool: r,
    activeColor: o,
    defaultActiveColor: i,
    onActiveColorChange: a,
    controlledShapes: v,
    onShapesChange: g,
    onDirty: c,
    defaultDrawStrokeWidth: s
  }), Ve = Q.useRef(s);
  Q.useEffect(() => {
    s === void 0 || Ve.current === s || (Ve.current = s, un(s));
  }, [s, un]);
  const qe = Q.useRef(p);
  qe.current = p, Q.useEffect(() => {
    var E;
    (E = qe.current) == null || E.call(qe, le);
  }, [le]);
  const Xn = Q.useRef(null), [zn, Me] = Q.useState(null);
  Q.useEffect(() => {
    r !== "draw" && r !== "highlighter" && r !== "eraser" && r !== "lasso" && Me(null);
  }, [r]);
  const [hn, Pt] = Q.useState(!1), [Rt, fn] = Q.useState(""), [pn, $r] = Q.useState(-1), ko = Q.useRef(null), Nn = Q.useMemo(() => _u(Y, Rt), [Y, Rt]);
  Q.useEffect(() => {
    var E;
    hn && ((E = ko.current) == null || E.focus());
  }, [hn]);
  const Le = () => {
    var R;
    const E = (R = K.current) == null ? void 0 : R.getBoundingClientRect();
    return { width: (E == null ? void 0 : E.width) ?? 0, height: (E == null ? void 0 : E.height) ?? 0 };
  }, Mo = Q.useCallback((E, R) => {
    if (R.length === 0) return;
    const _ = (E % R.length + R.length) % R.length;
    $r(_);
    const ht = R[_];
    et(/* @__PURE__ */ new Set([ht]));
    const $t = J.current.find((En) => En.id === ht);
    if (!$t) return;
    const { width: Lt, height: At } = Le();
    if (Lt <= 0 || At <= 0) return;
    const zt = Tt($t), Kt = Math.min(
      1,
      ot.current.z,
      Math.max(Oe, Math.min(Lt / (zt.maxX - zt.minX + 160), At / (zt.maxY - zt.minY + 160)))
    );
    tt(jr(
      { x: (zt.minX + zt.maxX) / 2, y: (zt.minY + zt.maxY) / 2 },
      Lt,
      At,
      Kt
    )), ct(`${ht}로 이동`);
  }, [ot, et, ct, tt, J]), Ba = Q.useCallback((E) => {
    Mo(pn + E, Nn);
  }, [pn, Nn, Mo]), So = Q.useCallback(() => {
    var E;
    Pt(!1), (E = K.current) == null || E.focus();
  }, [K]), Cr = Q.useCallback(() => {
    const E = Dn(J.current), { width: R, height: _ } = Le();
    !E || R <= 0 || _ <= 0 || tt(wn(E, R, _, Oe, $e));
  }, [tt, J]), Ir = Q.useCallback(() => {
    const E = ft.current, R = Dn(J.current.filter(($t) => E.has($t.id))), { width: _, height: ht } = Le();
    !R || _ <= 0 || ht <= 0 || tt(wn(R, _, ht, Oe, $e));
  }, [ft, tt, J]), Xr = Q.useCallback(() => {
    const { width: E, height: R } = Le(), _ = ot.current, ht = _.x + E / 2 / _.z, $t = _.y + R / 2 / _.z;
    tt({ x: ht - E / 2 / $e, y: $t - R / 2 / $e, z: $e });
  }, [ot, tt]), ja = Q.useCallback((E) => {
    const R = ft.current, _ = J.current, { width: ht, height: $t } = Le();
    if (_.length === 0 || ht <= 0 || $t <= 0) return;
    const Lt = wn(Dn(_), ht, $t, Oe, $e).z, At = Dn(_.filter((En) => R.has(En.id))), zt = At ? wn(At, ht, $t, Oe, $e).z : null, Kt = Sc(ot.current.z, Lt, zt, E);
    Kt && (Kt === "all" ? Cr() : Kt === "selection" ? Ir() : Xr());
  }, [ot, Cr, Ir, ft, J, Xr]), Ra = Q.useCallback((E) => {
    const R = J.current.find((Lt) => Lt.id === E), { width: _, height: ht } = Le();
    if (!R || _ <= 0 || ht <= 0) return;
    const $t = Tt(R);
    Ou($t, ot.current, _, ht) || tt(jr(
      { x: ($t.minX + $t.maxX) / 2, y: ($t.minY + $t.maxY) / 2 },
      _,
      ht,
      ot.current.z
    ));
  }, [ot, tt, J]), Ua = Q.useCallback((E) => {
    const { width: R, height: _ } = Le();
    R <= 0 || _ <= 0 || tt(jr(E, R, _, ot.current.z));
  }, [ot, tt]), $o = Q.useRef(void 0);
  $o.current = {
    openFind: () => {
      $r(-1), Pt(!0);
    },
    fitAll: Cr,
    fitSelection: Ir,
    zoomMax: Xr,
    smartZoom: ja,
    revealShape: Ra
  };
  const [qt, Co] = Q.useState(!1), [jn, Io] = Q.useState(0), Ye = Q.useRef(!1), mn = Q.useRef(0), Ze = Q.useRef(null), re = Q.useRef({
    frames: [],
    restoreCamera: { x: -400, y: -300, z: 1 }
  }), Se = Q.useRef(l);
  Se.current = l;
  const Xo = 72, xn = Q.useCallback((E) => {
    var ht;
    const R = J.current.find(($t) => $t.id === E), _ = (ht = K.current) == null ? void 0 : ht.getBoundingClientRect();
    !R || !_ || _.width <= 0 || _.height <= Xo || tt(Oa(Tt(R), _.width, _.height - Xo, Oe, $e, 24));
  }, [K, tt, J]), Je = Q.useCallback((E) => {
    const R = re.current.frames;
    if (R.length === 0) return;
    const _ = Math.max(0, Math.min(R.length - 1, E));
    mn.current = _, Io(_), xn(R[_].id), ct(`${_ + 1} / ${R.length} ${R[_].name}`.trim());
  }, [xn, ct]), gn = Q.useCallback((E) => {
    Je(mn.current + E);
  }, [Je]), Ga = Q.useCallback((E) => {
    var ht, $t;
    const R = co(J.current);
    if (R.length === 0) {
      ct("발표할 프레임이 없습니다");
      return;
    }
    let _ = 0;
    if (E) {
      const Lt = R.findIndex((At) => At.id === E);
      Lt >= 0 && (_ = Lt);
    }
    if (Ye.current) {
      re.current.frames = R, Je(_);
      return;
    }
    re.current.frames = R, re.current.restoreCamera = { ...ot.current }, et(/* @__PURE__ */ new Set()), at(null), Pt(!1), Ye.current = !0, Co(!0), (ht = Se.current) == null || ht.call(Se, !0), Je(_), ($t = K.current) == null || $t.focus();
  }, [ot, K, Je, et, ct, at, J]), Yn = Q.useCallback(() => {
    var E, R;
    Ye.current && (Ze.current = null, Ye.current = !1, Co(!1), tt(re.current.restoreCamera), (E = Se.current) == null || E.call(Se, !1), ct("발표를 끝냈습니다"), (R = K.current) == null || R.focus());
  }, [K, ct, tt]);
  Q.useEffect(() => {
    var $t;
    if (!Ye.current) return;
    const E = co(Y);
    if (E.length === 0) {
      Yn();
      return;
    }
    const R = ($t = re.current.frames[mn.current]) == null ? void 0 : $t.id;
    re.current.frames = E;
    const _ = E.findIndex((Lt) => Lt.id === R), ht = _ >= 0 ? _ : Math.min(mn.current, E.length - 1);
    mn.current = ht, Io(ht), xn(E[ht].id);
  }, [xn, Y, Yn]), Q.useEffect(() => () => {
    var E;
    Ye.current && (Ye.current = !1, (E = Se.current) == null || E.call(Se, !1));
  }, []);
  const Va = Q.useCallback(() => Ye.current, []), zo = Q.useRef(void 0);
  zo.current = {
    next: () => gn(1),
    previous: () => gn(-1),
    first: () => Je(0),
    last: () => Je(re.current.frames.length - 1),
    end: Yn
  }, Q.useEffect(() => {
    if (!qt) return;
    const E = () => {
      const ht = re.current.frames[mn.current];
      ht && xn(ht.id);
    }, R = K.current, _ = typeof ResizeObserver < "u" && R ? new ResizeObserver(E) : null;
    return _ && R && _.observe(R), window.addEventListener("resize", E), document.addEventListener("fullscreenchange", E), () => {
      _ == null || _.disconnect(), window.removeEventListener("resize", E), document.removeEventListener("fullscreenchange", E);
    };
  }, [K, xn, qt]);
  const Rn = Q.useRef(/* @__PURE__ */ new Set()), qa = Q.useCallback((E) => {
    if (E.pointerType === "touch") {
      if (Rn.current.add(E.pointerId), Rn.current.size > 1) {
        Ze.current = null;
        return;
      }
      Ze.current = { pointerId: E.pointerId, startX: E.clientX, startY: E.clientY };
      try {
        E.currentTarget.setPointerCapture(E.pointerId);
      } catch {
      }
    }
  }, []), Za = Q.useCallback((E) => {
    Rn.current.delete(E.pointerId);
    const R = Ze.current;
    if (!R || R.pointerId !== E.pointerId) return;
    Ze.current = null;
    const _ = E.clientX - R.startX, ht = E.clientY - R.startY;
    Math.abs(_) > 60 && Math.abs(_) > Math.abs(ht) && gn(_ < 0 ? 1 : -1);
  }, [gn]), Ja = Q.useCallback((E) => {
    var R;
    Rn.current.delete(E.pointerId), ((R = Ze.current) == null ? void 0 : R.pointerId) === E.pointerId && (Ze.current = null);
  }, []);
  ge(() => {
    const E = jt.current, R = K.current;
    if (!E || !R) return;
    const _ = () => {
      const $t = od(E, R.clientWidth, R.clientHeight, window.devicePixelRatio || 1), Lt = new Set(Y.map((At) => At.id));
      me.current = me.current.filter((At) => !Lt.has(At.id));
      for (const At of Lt) Ge.current.delete(At);
      xr(E, me.current, ee.current, ot.current, $t, null, dt);
    };
    if (_(), typeof ResizeObserver > "u")
      return window.addEventListener("resize", _), () => window.removeEventListener("resize", _);
    const ht = new ResizeObserver(_);
    return ht.observe(R), window.addEventListener("resize", _), () => {
      ht.disconnect(), window.removeEventListener("resize", _);
    };
  }, [ee, U, ot, K, jt, me, Ge, Y, dt]);
  const zr = Ku({
    containerRef: K,
    shapesRef: J,
    clipboardRef: Xn,
    selectedRef: ft,
    commit: xt,
    deleteSelection: te,
    selectNow: et,
    setAnnouncement: ct,
    createId: or,
    viewportCentre: Z
  }), {
    inspectorSelection: Un,
    inspectorShape: Pn,
    hoveredShapeId: Qa,
    onContainerPointerMove: ts,
    onContainerPointerLeave: es
  } = Mu({
    containerRef: K,
    camera: U,
    interactionRef: nt,
    toolRef: gt,
    pointers: pe,
    shapesRef: J,
    setCamera: tt,
    minZoom: Oe,
    maxZoom: $e,
    shapes: Y,
    selected: Yt,
    editingId: Xt,
    textualTypes: Oi,
    onZoomChange: y,
    onSelectionChange: u,
    onLocalCursor: f,
    toPage: Kn
  }), [No, Nr] = Q.useState(!1);
  Q.useEffect(() => {
    Pn || Nr(!1);
  }, [Pn]);
  const Yr = Q.useCallback((E) => {
    const R = new Set(ft.current);
    R.size !== 0 && xt((_) => _i(_, R, E));
  }, [xt, ft]), ns = Q.useCallback((E) => {
    un(E), Yr(E);
  }, [Yr]), rs = Q.useCallback((E) => {
    fe(E);
    const R = new Set(
      J.current.filter((_) => _.type === "draw" && ft.current.has(_.id)).map((_) => _.id)
    );
    R.size > 0 && xt((_) => qr(_, R, { color: E, strokeColor: void 0 }));
  }, [xt, ft, fe, J]), os = Q.useCallback((E) => {
    Ee(E);
    const R = new Set(
      J.current.filter((_) => _.type === "draw" && ft.current.has(_.id)).map((_) => _.id)
    );
    R.size > 0 && xt((_) => qr(_, R, { strokeColor: E }));
  }, [xt, ft, Ee, J]), [Pr, Yo] = Q.useState(!1), is = Q.useCallback(async () => {
    if (!d || Pr) return;
    const E = new Set(J.current.filter((_) => _.type === "draw" && !_.locked && ft.current.has(_.id)).map((_) => _.id));
    if (E.size === 0) return;
    const R = J.current.filter((_) => E.has(_.id));
    Yo(!0), ct("손글씨 인식 중…");
    try {
      const _ = await Fn(() => lr(J.current, E, !1));
      if (!_) {
        ct("손글씨 이미지를 만들지 못했습니다");
        return;
      }
      const ht = (await d(_)).trim();
      if (!ht) {
        ct("인식된 글자가 없습니다");
        return;
      }
      const $t = { id: or(), type: "text", ...Nd(R, ht), text: ht };
      xt((Lt) => [...Lt.filter((At) => !E.has(At.id)), $t]), et(/* @__PURE__ */ new Set([$t.id])), ct("글자로 변환됨");
    } catch {
      ct("손글씨를 인식하지 못했습니다");
    } finally {
      Yo(!1);
    }
  }, [xt, d, Pr, et, ft, ct, J]), [Er, Po] = Q.useState(!1), as = Q.useCallback(async () => {
    if (!m || Er) return;
    const E = new Set(ft.current);
    if (E.size !== 0) {
      Po(!0), ct("이미지 만드는 중…");
      try {
        const R = await Fn(() => lr(J.current, E, !1));
        if (!R) {
          ct("이미지를 만들지 못했습니다");
          return;
        }
        await m(R), ct("이미지로 저장했습니다");
      } catch {
        ct("이미지를 저장하지 못했습니다");
      } finally {
        Po(!1);
      }
    }
  }, [m, Er, ft, ct, J]), ss = typeof navigator < "u" && typeof ((Fo = navigator.clipboard) == null ? void 0 : Fo.write) == "function" && typeof ClipboardItem < "u", cs = Q.useCallback(() => {
    const E = new Set(ft.current);
    if (E.size === 0) return;
    const R = Fn(() => lr(J.current, E, !1)).then((_) => {
      if (!_) throw new Error("No image");
      return _;
    });
    ct("이미지 복사 중…"), navigator.clipboard.write([new ClipboardItem({ "image/png": R })]).then(() => ct("이미지를 클립보드에 복사했습니다")).catch(() => ct("이미지를 복사하지 못했습니다"));
  }, [ft, ct, J]), Gn = Q.useCallback((E, R) => {
    const _ = ft.current;
    if (_.size !== 1) return !1;
    const ht = [..._][0], $t = J.current.find((zt) => zt.id === ht);
    if (!$t || $t.locked || !kr($t.type)) return !1;
    const Lt = E(J.current, $t, or);
    return xt((zt) => [...zt, ...Lt.additions]), et(/* @__PURE__ */ new Set([Lt.nodeId])), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (zt) => {
      zt();
    })(() => at(Lt.nodeId)), ct(R), !0;
  }, [xt, et, ft, ct, at, J]), Eo = Q.useCallback(() => Gn(tu, "하위 가지 추가됨"), [Gn]), To = Q.useCallback(() => Gn(eu, "같은 단계 추가됨"), [Gn]), {
    onPointerDown: ls,
    onResizeHandleDown: us,
    onRotateHandleDown: ds,
    onSelectionRotateHandleDown: hs,
    onConnectHandleDown: fs,
    onBendHandleDown: ps,
    onOrthogonalSegmentHandleDown: ms,
    onArrowEndpointDown: xs
  } = bd({
    ref: W,
    containerRef: K,
    viewActionsRef: $o,
    editorRef: O,
    pointers: pe,
    interactionRef: nt,
    cameraRef: ot,
    shapesRef: J,
    toolRef: gt,
    penModeRef: se,
    activeColorRef: Pe,
    drawColorRef: je,
    drawCustomColorRef: we,
    setDrawColor: fe,
    setActiveColor: ce,
    drawStrokeWidth: le,
    drawInkStyle: X,
    eraserSettings: wt,
    holdToShape: lt,
    fastPenInput: dt,
    objectSnapEnabled: it,
    setSelectedStrokeWidth: Yr,
    camera: U,
    shapes: Y,
    selected: Yt,
    isSpaceDown: _t,
    setCamera: tt,
    setShapes: q,
    setEditingId: at,
    setEraserPos: ye,
    setGuides: It,
    setAnnouncement: ct,
    applyInteraction: pt,
    selectNow: et,
    selectionActions: zr,
    past: dn,
    future: P,
    beginHistory: ke,
    endHistory: Te,
    cancelHistory: Ue,
    commit: xt,
    deleteSelection: te,
    onDirty: c,
    onToolChange: x,
    controlled: Nt,
    isDarkMode: n,
    minZoom: Oe,
    maxZoom: $e,
    textualTypes: Oi,
    selectedRef: ft,
    editingIdRef: T,
    setIsSpaceDown: kt,
    viewportCentre: Z,
    setLocalShapes: rt,
    expandToGroups: ut,
    toPage: Kn,
    createId: or,
    addMindMapChild: Eo,
    addMindMapSibling: To,
    setPenPanel: Me,
    liveStrokeCanvasRef: jt,
    activeDrawRef: ee,
    pendingDrawsRef: me,
    queuedDrawIdsRef: Ge,
    commitDrawBatch: In,
    setIsPenMode: Gt,
    presentingRef: Ye,
    presentationActionsRef: zo,
    startPresentation: Ga,
    stopPresentation: Yn,
    isPresenting: Va,
    applyRemoteChanges: Bn
  }), { cursor: gs, gridColor: vs, gridSize: Lo, strokeColorOf: ys } = wd({
    isDarkMode: n,
    tool: r === "highlighter" ? "draw" : r,
    isSpaceDown: _t,
    interaction: V,
    zoom: U.z
  }), Tr = (E) => {
    const R = ft.current, _ = T.current, ht = new Set(R);
    if (_ && ht.add(_), ht.size === 0) return;
    const $t = "strokeWidth" in E, Lt = Object.keys(E).every((zt) => zt === "color" || zt === "fillColor" || zt === "strokeColor" || zt === "strokeWidth");
    if (Un.length > 0 && Un.every((zt) => zt.type === "draw") && Lt) {
      const zt = "color" in E ? E.color : void 0, Kt = "strokeWidth" in E ? E.strokeWidth : void 0;
      xt((En) => qr(En, ht, {
        ...zt !== void 0 ? { color: zt } : {},
        ...Kt !== void 0 ? { strokeWidth: Kt } : {},
        // An explicit `strokeColor: undefined` clears the wheel colour.
        ..."strokeColor" in E ? { strokeColor: E.strokeColor } : {}
      }));
      return;
    }
    if ($t) {
      const zt = E.strokeWidth;
      if (zt !== void 0 && Object.keys(E).length === 1) {
        xt((Kt) => _i(Kt, ht, zt));
        return;
      }
    }
    xt((zt) => zt.map((Kt) => {
      if (!ht.has(Kt.id) || Kt.locked) return Kt;
      if (!$t) return { ...Kt, ...E };
      switch (Kt.type) {
        case "arrow":
        case "frame":
        case "rect":
        case "ellipse":
        case "triangle":
        case "diamond":
        case "hexagon":
        case "star":
          return { ...Kt, ...E };
        case "note":
        case "card":
        case "text":
        case "image":
          return Kt;
        case "draw":
          return { ...Kt, ...E };
        default:
          return Ka(Kt);
      }
    }));
  }, {
    commitEditorHtml: bs,
    applyFormat: ws,
    applyList: ks,
    onEditorKeyDown: Ms,
    applyCustomFontFamily: Ss
  } = hu({
    editorRef: O,
    editingId: Xt,
    setShapes: q,
    setAnnouncement: ct,
    onDirty: c,
    patchSelected: Tr
  }), { renderEditor: $s, renderShapeBody: Cs } = uu({
    camera: U,
    editingId: Xt,
    isDarkMode: n,
    editorRef: O,
    commitEditorHtml: bs,
    onEditorKeyDown: Ms,
    setShapes: q,
    onDirty: c,
    renderDiagram: h
  }), Is = V.kind === "marquee" ? V : null, Xs = V.kind === "lasso" ? V : null, zs = Q.useCallback(() => {
    var E;
    pe.current.clear(), ee.current = null, pt({ kind: "none" }), xr(
      jt.current,
      me.current,
      null,
      ot.current,
      window.devicePixelRatio || 1,
      null,
      dt
    ), Gt(!1), x("select"), (E = K.current) == null || E.focus();
  }, [
    ee,
    pt,
    ot,
    K,
    dt,
    jt,
    x,
    me,
    pe,
    Gt
  ]), { shapeById: Do, visiblePaintOrder: Lr } = du({
    containerRef: K,
    shapesRef: J,
    shapes: Y,
    camera: U,
    selected: Yt,
    editingId: Xt,
    boardIdentity: e
  });
  return /* @__PURE__ */ A(
    "div",
    {
      ref: K,
      onPointerDown: qt ? qa : ls,
      onPointerUp: qt ? Za : void 0,
      onPointerCancel: qt ? Ja : void 0,
      "data-canvas-presenting": qt ? "true" : void 0,
      onPointerMove: qt ? void 0 : ts,
      onPointerLeave: qt ? void 0 : es,
      role: "application",
      "data-canvas-board-id": e,
      "data-canvas-active-tool": r,
      "data-canvas-pen-mode": Ft ? "true" : "false",
      "data-canvas-camera-x": U.x,
      "data-canvas-camera-y": U.y,
      "data-canvas-camera-z": U.z,
      "aria-label": "무한 캔버스. Tab으로 개체 이동, Enter로 편집, 방향키로 위치 조정.",
      tabIndex: 0,
      className: "invoicex-canvas absolute inset-0 overflow-hidden touch-none select-none focus:outline-none",
      style: {
        userSelect: "none",
        WebkitUserSelect: "none",
        WebkitTouchCallout: "none",
        cursor: gs,
        background: n ? st.canvasDark : st.canvasLight,
        backgroundImage: bt ? `radial-gradient(${vs} 1px, transparent 1px)` : "none",
        backgroundSize: `${Lo}px ${Lo}px`,
        backgroundPosition: `${-U.x * U.z}px ${-U.y * U.z}px`
      },
      children: [
        /* @__PURE__ */ S("style", { children: '.invoicex-canvas .canvas-rich-text ul,.invoicex-canvas .canvas-rich-text ol{margin:0;padding-left:0;list-style:none}.invoicex-canvas .canvas-rich-text ul>li::before{content:"• "}.invoicex-canvas .canvas-rich-text ul[data-list-style="dash"]>li::before{content:"– "}.invoicex-canvas .canvas-rich-text ol{counter-reset:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li{counter-increment:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li::before{content:counter(canvas-list-item) ". "}' }),
        /* @__PURE__ */ S(
          "div",
          {
            "aria-live": "polite",
            role: "status",
            className: "absolute w-px h-px overflow-hidden whitespace-nowrap",
            style: { clip: "rect(0 0 0 0)", clipPath: "inset(50%)" },
            children: Dt
          }
        ),
        /* @__PURE__ */ A("div", { className: "absolute inset-0", style: { isolation: "isolate", zIndex: 0 }, children: [
          /* @__PURE__ */ S(
            ul,
            {
              visiblePaintOrder: Lr,
              selected: Yt,
              shapeById: Do,
              allShapes: J.current,
              camera: U,
              interaction: V,
              eraserPos: Qt,
              eraserRadius: go[wt.size],
              guides: it ? mt : [],
              marquee: Is,
              lasso: Xs,
              strokeColorOf: ys
            }
          ),
          /* @__PURE__ */ S("canvas", { style: { zIndex: Lr.length + 1 }, ref: jt, "aria-hidden": "true", "data-canvas-live-strokes": "true", className: "absolute inset-0 w-full h-full pointer-events-none" }, dt ? "desync" : "sync"),
          /* @__PURE__ */ S(
            Pl,
            {
              visiblePaintOrder: Lr,
              selected: Yt,
              editingId: Xt,
              camera: U,
              shapeById: Do,
              allShapes: J.current,
              peerCursors: b,
              hoveredShapeId: Qa,
              dotsEnabled: r === "select" && V.kind === "none",
              isDarkMode: n,
              renderEditor: $s,
              renderShapeBody: Cs,
              setEditingId: at,
              onBendHandleDown: ps,
              onOrthogonalSegmentHandleDown: ms,
              onResizeHandleDown: us,
              onRotateHandleDown: ds,
              onSelectionRotateHandleDown: hs,
              onConnectHandleDown: fs,
              onArrowEndpointDown: xs
            }
          )
        ] }),
        !qt && Pn && (No || !!Xt) && r !== "draw" && r !== "highlighter" && r !== "eraser" && /* @__PURE__ */ S(
          Wl,
          {
            shape: Pn,
            selection: Un,
            selectionActions: zr,
            shapes: Y,
            camera: U,
            canvasSize: { width: ((Oo = K.current) == null ? void 0 : Oo.clientWidth) ?? 380, height: ((_o = K.current) == null ? void 0 : _o.clientHeight) ?? 190 },
            isDarkMode: n,
            editing: !!Xt,
            showPalette: Ht,
            installedFontFamilies: Re,
            setShowPalette: Ut,
            setActiveColor: ce,
            patchSelected: Tr,
            applyFormat: ws,
            applyList: ks,
            applyCustomFontFamily: Ss,
            onClose: () => Nr(!1)
          }
        ),
        !qt && Pn && !No && !Xt && V.kind === "none" && r !== "draw" && r !== "highlighter" && r !== "eraser" && /* @__PURE__ */ S(
          su,
          {
            selection: Un,
            selectionActions: zr,
            onConvertInk: d ? is : void 0,
            convertingInk: Pr,
            onSaveImage: m ? as : void 0,
            savingImage: Er,
            onCopyImage: ss ? cs : void 0,
            addMindMapChild: Eo,
            addMindMapSibling: To,
            currentUserName: D,
            camera: U,
            canvasSize: { width: ((Ao = K.current) == null ? void 0 : Ao.clientWidth) ?? 380, height: ((Wo = K.current) == null ? void 0 : Wo.clientHeight) ?? 190 },
            isDarkMode: n,
            setActiveColor: ce,
            patchSelected: Tr,
            onOpenInspector: () => Nr(!0)
          }
        ),
        !qt && Ft && /* @__PURE__ */ S(cu, { isDarkMode: n, onExit: zs }),
        !qt && /* @__PURE__ */ S(
          Gl,
          {
            tool: r,
            activeColor: be,
            customColor: ln,
            onSelectCustomColor: os,
            drawStrokeWidth: le,
            drawInkStyle: X,
            objectSnapEnabled: it,
            onSelectInkStyle: Mt,
            onSelectObjectSnap: St,
            openPanel: zn,
            onOpenPanelChange: Me,
            isDarkMode: n,
            onSelectColor: rs,
            onSelectStrokeWidth: ns,
            onSelectTool: x,
            eraserSettings: wt,
            onSelectEraserSettings: B,
            holdToShape: lt,
            onSelectHoldToShape: j,
            fastPenInput: dt,
            onSelectFastPenInput: G
          }
        ),
        hn && !qt && /* @__PURE__ */ A(
          "div",
          {
            "data-canvas-find": "true",
            className: `absolute z-40 top-3 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 rounded-xl border shadow-lg backdrop-blur-sm ${n ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-300 text-slate-800"}`,
            onPointerDown: (E) => E.stopPropagation(),
            onClick: (E) => E.stopPropagation(),
            children: [
              /* @__PURE__ */ S(
                "input",
                {
                  ref: ko,
                  "data-canvas-find-input": "true",
                  type: "text",
                  value: Rt,
                  onChange: (E) => {
                    fn(E.target.value), $r(-1);
                  },
                  onKeyDown: (E) => {
                    E.key === "Enter" ? (E.preventDefault(), Ba(E.shiftKey ? -1 : 1)) : E.key === "Escape" && (E.preventDefault(), So());
                  },
                  placeholder: "찾기",
                  "aria-label": "캔버스에서 찾기",
                  className: `w-56 bg-transparent outline-none text-sm ${n ? "placeholder-slate-500" : "placeholder-slate-400"}`
                }
              ),
              /* @__PURE__ */ S("span", { "data-canvas-find-count": "true", className: "text-xs opacity-60 tabular-nums min-w-8 text-center", children: Nn.length === 0 ? "0/0" : `${Math.min(pn + 1, Nn.length)}/${Nn.length}` }),
              /* @__PURE__ */ S(
                "button",
                {
                  type: "button",
                  onClick: So,
                  "aria-label": "찾기 닫기",
                  className: "w-6 h-6 rounded text-sm opacity-60 hover:opacity-100",
                  children: "×"
                }
              )
            ]
          }
        ),
        !qt && /* @__PURE__ */ A("div", { className: "absolute z-30 right-3 bottom-3 flex flex-col items-end gap-1.5", children: [
          Ct && Y.length > 0 && /* @__PURE__ */ S(
            kd,
            {
              shapes: Y,
              camera: U,
              isDarkMode: n,
              onCenter: Ua,
              viewSize: Le()
            }
          ),
          /* @__PURE__ */ S(
            "button",
            {
              type: "button",
              "data-canvas-minimap-toggle": "true",
              onClick: () => H(!Ct),
              "aria-pressed": Ct,
              title: "미니맵 켜기/끄기",
              className: `h-6 px-2 rounded-md text-[10px] font-semibold border shadow-sm ${n ? "bg-slate-900/90 border-slate-700 text-slate-300 hover:bg-slate-800" : "bg-white/90 border-slate-300 text-slate-600 hover:bg-slate-50"} ${Ct ? "" : "opacity-60"}`,
              children: "미니맵"
            }
          )
        ] }),
        qt && re.current.frames.length > 0 && /* @__PURE__ */ A(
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
                { label: "이전 프레임", title: "이전 (← · PageUp · Shift+Space)", Icon: pc, off: jn === 0, run: () => gn(-1) },
                { label: "다음 프레임", title: "다음 (→ · Space · PageDown)", Icon: mc, off: jn === re.current.frames.length - 1, run: () => gn(1) }
              ].map(({ label: E, title: R, Icon: _, off: ht, run: $t }, Lt) => {
                var At;
                return /* @__PURE__ */ A(Q.Fragment, { children: [
                  Lt === 1 && /* @__PURE__ */ A("span", { className: "px-1 text-sm font-semibold tabular-nums whitespace-nowrap", style: { overflow: "hidden", textOverflow: "ellipsis", maxWidth: "40vw" }, children: [
                    jn + 1,
                    " / ",
                    re.current.frames.length,
                    /* @__PURE__ */ A("span", { className: "opacity-70", children: [
                      " ",
                      ((At = re.current.frames[jn]) == null ? void 0 : At.name) ?? ""
                    ] })
                  ] }),
                  /* @__PURE__ */ S(
                    "button",
                    {
                      type: "button",
                      "aria-label": E,
                      title: R,
                      "aria-disabled": ht,
                      className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${n ? "hover:bg-slate-800" : "hover:bg-slate-100"}`,
                      style: ht ? { opacity: 0.35 } : void 0,
                      onClick: () => {
                        ht || $t();
                      },
                      children: /* @__PURE__ */ S(_, { className: "w-4 h-4" })
                    }
                  )
                ] }, E);
              }),
              /* @__PURE__ */ S(
                "button",
                {
                  type: "button",
                  "aria-label": "발표 끝내기",
                  title: "끝내기 (Esc)",
                  className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${n ? "hover:bg-slate-800" : "hover:bg-slate-100"}`,
                  onClick: Yn,
                  children: /* @__PURE__ */ S(ho, { className: "w-4 h-4" })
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
  Et as CANVAS_COLORS,
  vr as CANVAS_COLOR_KEYS,
  Ie as CANVAS_FONTS,
  Fd as CANVAS_TEMPLATES,
  Ad as InfiniteCanvas,
  zd as MAX_NOTES_FROM_LINES,
  kc as SHAPE_TOOLS,
  rr as TABLE_LIMITS,
  cr as applyCanvasChanges,
  qr as applySelectedDrawStyle,
  _i as applySelectedStrokeWidth,
  Ld as diagramTemplate,
  Dd as diffCanvasShapes,
  Tl as getInspectorGroups,
  Nd as inkTextBox,
  vo as isDiagramShape,
  yu as isEmptyCanvasChanges,
  Od as notesFromLines,
  _d as tableShapes
};
