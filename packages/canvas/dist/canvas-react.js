import { jsxs as H, Fragment as Bt, jsx as M } from "react/jsx-runtime";
import tt, { useRef as gt, useState as xt, useLayoutEffect as ge, useEffect as Wt, useMemo as Xe, useCallback as Ot, useImperativeHandle as Ys, forwardRef as Ps } from "react";
import { Minus as _i, Plus as Ai, ChevronDown as Es, AlignLeft as Wi, AlignCenter as Hi, AlignRight as Ki, List as Ls, ListOrdered as Ts, Bold as Ds, Italic as Fs, Underline as Os, Group as Bi, Ungroup as _s, Clipboard as As, Copy as qr, Lock as ji, Trash2 as Ri, ChevronsUp as Ws, ArrowUp as Ui, ArrowDown as Gi, ChevronsDown as Hs, ClipboardPaste as Ks, RotateCcw as Bs, RotateCw as Vi, Undo2 as js, GripVertical as Rs, PenTool as qi, Highlighter as Zi, Eraser as Us, Lasso as Gs, Settings2 as Vs, Spline as qs, AlignCenterVertical as Ji, AlignStartVertical as Zs, AlignEndVertical as Js, AlignStartHorizontal as Qs, AlignCenterHorizontal as tc, AlignEndHorizontal as ec, AlignHorizontalSpaceAround as nc, AlignVerticalSpaceAround as rc, X as Qi, Link as oc, Tag as ic, ThumbsUp as ac, MessageSquare as sc, LockOpen as Ao, MoreHorizontal as Wo, Workflow as cc, Rows as lc, ScanText as uc, ImageDown as dc, ClipboardCopy as hc, MousePointer2 as fc, ChevronLeft as pc, ChevronRight as mc } from "lucide-react";
import { k as ta, l as mr, r as uo, a as Lt, v as xc, d as Ce, s as gc, b as xr, f as oe, t as Ho, j as vc, n as yc, e as We, p as bc, C as wc, S as kc, m as Mc, q as Sc } from "./navigation-CH8x9xx7.js";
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
}), ea = 12;
function Zr(t) {
  return t.map((e, n) => `${n === 0 ? "M" : "L"} ${e.x} ${e.y}`).join(" ");
}
function Gn(t, e, n) {
  return !(Math.min(t.x, n.x) > e.x || e.x > Math.max(t.x, n.x) || Math.min(t.y, n.y) > e.y || e.y > Math.max(t.y, n.y));
}
function Vn(t, e, n) {
  return (e.y - t.y) * (n.x - e.x) - (e.x - t.x) * (n.y - e.y);
}
function qn(t, e, n, r) {
  const i = Vn(t, e, n), a = Vn(t, e, r), s = Vn(n, r, t), p = Vn(n, r, e);
  return Math.abs(i) < 1e-6 && Gn(t, n, e) || Math.abs(a) < 1e-6 && Gn(t, r, e) || Math.abs(s) < 1e-6 && Gn(n, t, r) || Math.abs(p) < 1e-6 && Gn(n, e, r) ? !0 : i > 0 != a > 0 && s > 0 != p > 0;
}
function Cc(t, e, n) {
  const r = Math.min(t.x, e.x), o = Math.max(t.x, e.x), i = Math.min(t.y, e.y), a = Math.max(t.y, e.y);
  if (o < n.minX || r > n.maxX || a < n.minY || i > n.maxY) return !1;
  if (t.x >= n.minX && t.x <= n.maxX && t.y >= n.minY && t.y <= n.maxY || e.x >= n.minX && e.x <= n.maxX && e.y >= n.minY && e.y <= n.maxY) return !0;
  const s = { x: n.minX, y: n.minY }, p = { x: n.maxX, y: n.minY }, m = { x: n.maxX, y: n.maxY }, c = { x: n.minX, y: n.maxY };
  return qn(t, e, s, p) || qn(t, e, p, m) || qn(t, e, m, c) || qn(t, e, c, s);
}
function Ic(t, e) {
  for (let n = 1; n < t.length; n++)
    for (const r of e)
      if (Cc(t[n - 1], t[n], r)) return !0;
  return !1;
}
function Jr(t) {
  let e = 0;
  for (let n = 1; n < t.length; n++) e += Math.hypot(t[n].x - t[n - 1].x, t[n].y - t[n - 1].y);
  return e;
}
function ho(t) {
  if (t.length === 0) return { x: 0, y: 0 };
  if (t.length === 1) return { x: t[0].x, y: t[0].y };
  const e = Jr(t);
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
function On(t, e) {
  return Math.atan2(e.y - t.y, e.x - t.x);
}
function Ko(t, e, n, r) {
  const o = /* @__PURE__ */ new Set([t, e]), i = Math.min(t, e), a = Math.max(t, e), s = ea * 1.2;
  for (const p of n) {
    const m = (r === "x" ? p.minX : p.minY) - s, c = (r === "x" ? p.maxX : p.maxY) + s, y = (u) => u >= i - s * 4 && u <= a + s * 4;
    y(m) && o.add(m), y(c) && o.add(c);
  }
  return [...o].sort((p, m) => Math.abs(p - t) - Math.abs(m - t));
}
function na(t) {
  const e = [];
  for (const n of t) {
    const r = e[e.length - 1];
    (!r || r.x !== n.x || r.y !== n.y) && e.push(n);
  }
  return e;
}
function ra(t) {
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
  return ra(r);
}
function zc(t, e, n) {
  const r = t[e], o = t[e + 1];
  if (!r || !o || !Number.isFinite(n) || r.x !== o.x && r.y !== o.y) return [...t];
  const i = r.x === o.x ? [r, { x: n, y: r.y }, { x: n, y: o.y }, o] : [r, { x: r.x, y: n }, { x: o.x, y: n }, o];
  return ra([
    ...t.slice(0, e),
    ...i,
    ...t.slice(e + 2)
  ]);
}
function Tr(t, e) {
  const n = [], r = [];
  for (const i of t) {
    const a = na(i);
    a.length < 2 || (Ic(a, e) ? r.push(a) : n.push(a));
  }
  const o = n.length > 0 ? n : r;
  return o.length === 0 ? [] : o.reduce((i, a) => Jr(a) < Jr(i) ? a : i);
}
function Bo(t) {
  for (let e = 1; e < t.length; e++) {
    if (t[e - 1].x !== t[e].x) return "x";
    if (t[e - 1].y !== t[e].y) return "y";
  }
}
function xn(t, e, n, r) {
  const o = Math.min(t, e), i = Math.max(t, e), a = Math.max(48, Math.abs(e - t) * 0.35, ea * 4);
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
      const p = xn(t.x, e.x, t.side, "x");
      return [t, { x: p, y: t.y }, { x: p, y: e.y }, e];
    }
    const s = xn(t.y, e.y, t.side, "y");
    return [t, { x: t.x, y: s }, { x: e.x, y: s }, e];
  }
  if (n === "zigzag") {
    if (r) {
      const m = xn(t.x, e.x, t.side, "x"), c = xn(t.y, e.y, t.side, "y");
      return o ? [t, { x: m, y: t.y }, { x: m, y: c }, { x: i, y: c }, { x: i, y: e.y }, e] : [t, { x: m, y: t.y }, { x: m, y: c }, { x: e.x, y: c }, e];
    }
    const s = xn(t.y, e.y, t.side, "y"), p = xn(t.x, e.x, t.side, "x");
    return o ? [t, { x: t.x, y: s }, { x: p, y: s }, { x: p, y: e.y }, e] : [t, { x: t.x, y: s }, { x: p, y: s }, { x: p, y: a }, { x: e.x, y: a }, e];
  }
  return [];
}
function oa(t, e, n = [], r = "elbow", o = []) {
  if (o.length > 0) return Xc(t, e, o);
  const i = t.side ?? (Math.abs(e.x - t.x) >= Math.abs(e.y - t.y) ? "e" : "s"), a = e.side ?? (i === "e" || i === "w" ? "w" : "n"), s = i === "e" || i === "w", p = a === "e" || a === "w", m = Ko(t.x, e.x, n, "x"), c = Ko(t.y, e.y, n, "y"), y = [];
  if (s && p) {
    const b = (t.x + e.x) / 2;
    t.y !== e.y && y.push([t, { x: b, y: t.y }, { x: b, y: e.y }, e]);
    for (const f of m) y.push([t, { x: f, y: t.y }, { x: f, y: e.y }, e]);
    for (const f of c) y.push([t, { x: t.x, y: f }, { x: e.x, y: f }, e]);
  } else if (!s && !p) {
    const b = (t.y + e.y) / 2;
    t.x !== e.x && y.push([t, { x: t.x, y: b }, { x: e.x, y: b }, e]);
    for (const f of c) y.push([t, { x: t.x, y: f }, { x: e.x, y: f }, e]);
    for (const f of m) y.push([t, { x: f, y: t.y }, { x: f, y: e.y }, e]);
  } else if (s) {
    y.push([t, { x: e.x, y: t.y }, e]);
    for (const b of c)
      y.push([t, { x: t.x, y: b }, { x: e.x, y: b }, e]), y.push([t, { x: t.x, y: b }, e]);
    for (const b of m) y.push([t, { x: b, y: t.y }, { x: b, y: e.y }, e]);
  } else {
    y.push([t, { x: t.x, y: e.y }, e]);
    for (const b of c)
      y.push([t, { x: t.x, y: b }, e]), y.push([t, { x: t.x, y: b }, { x: e.x, y: b }, e]);
    for (const b of m) y.push([t, { x: b, y: t.y }, { x: b, y: e.y }, e]);
  }
  const u = Tr(y, n);
  if (r === "elbow") return u;
  if (r === "reverse") {
    const b = Bo(u), f = Tr(y.filter((h) => Bo(h) !== b), n);
    return f.length > 1 ? f : u;
  }
  const v = Nc(t, e, r, s, p), x = Tr([v], n);
  return x.length > 1 ? x : u;
}
function ia(t) {
  return t.length < 2 ? 0 : On(t[t.length - 2], t[t.length - 1]);
}
const { PI: Yc } = Math, _n = Yc + 1e-4, jo = 0.5, Ro = [1, 1];
function Uo(t, e, n, r = (o) => o) {
  return t * r(0.5 - e * (0.5 - n));
}
const { min: Dr } = Math;
function aa(t, e, n) {
  let r = Dr(1, e / n);
  return Dr(1, t + (Dr(1, 1 - r) - t) * (r * 0.275));
}
function Pc(t) {
  return [-t[0], -t[1]];
}
function ze(t, e) {
  return [t[0] + e[0], t[1] + e[1]];
}
function Go(t, e, n) {
  return t[0] = e[0] + n[0], t[1] = e[1] + n[1], t;
}
function He(t, e) {
  return [t[0] - e[0], t[1] - e[1]];
}
function Qr(t, e, n) {
  return t[0] = e[0] - n[0], t[1] = e[1] - n[1], t;
}
function _e(t, e) {
  return [t[0] * e, t[1] * e];
}
function Fr(t, e, n) {
  return t[0] = e[0] * n, t[1] = e[1] * n, t;
}
function Ec(t, e) {
  return [t[0] / e, t[1] / e];
}
function sa(t) {
  return [t[1], -t[0]];
}
function Or(t, e) {
  let n = e[0];
  return t[0] = e[1], t[1] = -n, t;
}
function Vo(t, e) {
  return t[0] * e[0] + t[1] * e[1];
}
function Lc(t, e) {
  return t[0] === e[0] && t[1] === e[1];
}
function Tc(t) {
  return Math.hypot(t[0], t[1]);
}
function qo(t, e) {
  let n = t[0] - e[0], r = t[1] - e[1];
  return n * n + r * r;
}
function ca(t) {
  return Ec(t, Tc(t));
}
function Dc(t, e) {
  return Math.hypot(t[1] - e[1], t[0] - e[0]);
}
function fo(t, e, n) {
  let r = Math.sin(n), o = Math.cos(n), i = t[0] - e[0], a = t[1] - e[1], s = i * o - a * r, p = i * r + a * o;
  return [s + e[0], p + e[1]];
}
function Zo(t, e, n, r) {
  let o = Math.sin(r), i = Math.cos(r), a = e[0] - n[0], s = e[1] - n[1], p = a * i - s * o, m = a * o + s * i;
  return t[0] = p + n[0], t[1] = m + n[1], t;
}
function Jo(t, e, n) {
  return ze(t, _e(He(e, t), n));
}
function Fc(t, e, n, r) {
  let o = n[0] - e[0], i = n[1] - e[1];
  return t[0] = e[0] + o * r, t[1] = e[1] + i * r, t;
}
function la(t, e, n) {
  return ze(t, _e(e, n));
}
const Ut = [0, 0], De = [0, 0], Fe = [0, 0];
function Oc(t, e) {
  let n = la(t, ca(sa(He(t, ze(t, [1, 1])))), -e), r = [], o = 1 / 13;
  for (let i = o; i <= 1; i += o) r.push(fo(n, t, _n * 2 * i));
  return r;
}
function _c(t, e, n) {
  let r = [], o = 1 / n;
  for (let i = o; i <= 1; i += o) r.push(fo(e, t, _n * i));
  return r;
}
function Ac(t, e, n) {
  let r = He(e, n), o = _e(r, 0.5), i = _e(r, 0.51);
  return [He(t, o), He(t, i), ze(t, i), ze(t, o)];
}
function Wc(t, e, n, r) {
  let o = [], i = la(t, e, n), a = 1 / r;
  for (let s = a; s < 1; s += a) o.push(fo(i, t, _n * 3 * s));
  return o;
}
function Hc(t, e, n) {
  return [ze(t, _e(e, n)), ze(t, _e(e, n * 0.99)), He(t, _e(e, n * 0.99)), He(t, _e(e, n))];
}
function Qo(t, e, n) {
  return t === !1 || t === void 0 ? 0 : t === !0 ? Math.max(e, n) : t;
}
function Kc(t, e, n) {
  return t.slice(0, 10).reduce((r, o) => {
    let i = o.pressure;
    return e && (i = aa(r, o.distance, n)), (r + i) / 2;
  }, t[0].pressure);
}
function Bc(t, e = {}) {
  let { size: n = 16, smoothing: r = 0.5, thinning: o = 0.5, simulatePressure: i = !0, easing: a = (z) => z, start: s = {}, end: p = {}, last: m = !1 } = e, { cap: c = !0, easing: y = (z) => z * (2 - z) } = s, { cap: u = !0, easing: v = (z) => --z * z * z + 1 } = p;
  if (t.length === 0 || n <= 0) return [];
  let x = t[t.length - 1].runningLength, b = Qo(s.taper, n, x), f = Qo(p.taper, n, x), h = (n * r) ** 2, l = [], g = [], d = Kc(t, i, n), S = Uo(n, o, t[t.length - 1].pressure, a), k, C = t[0].vector, $ = t[0].point, w = $, X = $, N = w, I = !1;
  for (let z = 0; z < t.length; z++) {
    let { pressure: et } = t[z], { point: wt, vector: Mt, distance: vt, runningLength: at } = t[z], ht = z === t.length - 1;
    if (!ht && x - at < 3) continue;
    o ? (i && (et = aa(d, vt, n)), S = Uo(n, o, et, a)) : S = n / 2, k === void 0 && (k = S);
    let kt = at < b ? y(at / b) : 1, $t = x - at < f ? v((x - at) / f) : 1;
    S = Math.max(0.01, S * Math.min(kt, $t));
    let K = (ht ? t[z] : t[z + 1]).vector, U = ht ? 1 : Vo(Mt, K), j = Vo(Mt, C) < 0 && !I, V = U !== null && U < 0;
    if (j || V) {
      Or(Ut, C), Fr(Ut, Ut, S);
      for (let B = 0; B <= 1; B += 0.07692307692307693) Qr(De, wt, Ut), Zo(De, De, wt, _n * B), X = [De[0], De[1]], l.push(X), Go(Fe, wt, Ut), Zo(Fe, Fe, wt, _n * -B), N = [Fe[0], Fe[1]], g.push(N);
      $ = X, w = N, V && (I = !0);
      continue;
    }
    if (I = !1, ht) {
      Or(Ut, Mt), Fr(Ut, Ut, S), l.push(He(wt, Ut)), g.push(ze(wt, Ut));
      continue;
    }
    Fc(Ut, K, Mt, U), Or(Ut, Ut), Fr(Ut, Ut, S), Qr(De, wt, Ut), X = [De[0], De[1]], (z <= 1 || qo($, X) > h) && (l.push(X), $ = X), Go(Fe, wt, Ut), N = [Fe[0], Fe[1]], (z <= 1 || qo(w, N) > h) && (g.push(N), w = N), d = et, C = Mt;
  }
  let D = [t[0].point[0], t[0].point[1]], O = t.length > 1 ? [t[t.length - 1].point[0], t[t.length - 1].point[1]] : ze(t[0].point, [1, 1]), F = [], _ = [];
  if (t.length === 1) {
    if (!(b || f) || m) return Oc(D, k || S);
  } else {
    b || f && t.length === 1 || (c ? F.push(..._c(D, g[0], 13)) : F.push(...Ac(D, l[0], g[0])));
    let z = sa(Pc(t[t.length - 1].vector));
    f || b && t.length === 1 ? _.push(O) : u ? _.push(...Wc(O, z, S, 29)) : _.push(...Hc(O, z, S));
  }
  return l.concat(_, g.reverse(), F);
}
const ti = [0, 0];
function ei(t) {
  return t != null && t >= 0;
}
function jc(t, e = {}) {
  var u;
  let { streamline: n = 0.5, size: r = 16, last: o = !1 } = e;
  if (t.length === 0) return [];
  let i = 0.15 + (1 - n) * 0.85, a = Array.isArray(t[0]) ? t : t.map(({ x: v, y: x, pressure: b = jo }) => [v, x, b]);
  if (a.length === 2) {
    let v = a[1];
    a = a.slice(0, -1);
    for (let x = 1; x < 5; x++) a.push(Jo(a[0], v, x / 4));
  }
  a.length === 1 && (a = [...a, [...ze(a[0], Ro), ...a[0].slice(2)]]);
  let s = [{ point: [a[0][0], a[0][1]], pressure: ei(a[0][2]) ? a[0][2] : 0.25, vector: [...Ro], distance: 0, runningLength: 0 }], p = !1, m = 0, c = s[0], y = a.length - 1;
  for (let v = 1; v < a.length; v++) {
    let x = o && v === y ? [a[v][0], a[v][1]] : Jo(c.point, a[v], i);
    if (Lc(c.point, x)) continue;
    let b = Dc(x, c.point);
    if (m += b, v < y && !p) {
      if (m < r) continue;
      p = !0;
    }
    Qr(ti, c.point, x), c = { point: x, pressure: ei(a[v][2]) ? a[v][2] : jo, vector: ca(ti), distance: b, runningLength: m }, s.push(c);
  }
  return s[0].vector = ((u = s[1]) == null ? void 0 : u.vector) || [0, 0], s;
}
function Rc(t, e = {}) {
  return Bc(jc(t, e), e);
}
var ua = Rc;
function wn(t) {
  if (t.fillColor)
    try {
      return uo(t.fillColor);
    } catch {
      return t.color ? Lt[t.color].bg : Lt.blue.bg;
    }
  return t.color ? Lt[t.color].bg : Lt.blue.bg;
}
function Wn(t) {
  if (t.strokeColor)
    try {
      return uo(t.strokeColor);
    } catch {
      return t.color ? Lt[t.color].border : "#2563eb";
    }
  return t.color ? Lt[t.color].border : "#2563eb";
}
function da(t) {
  return Wn(t);
}
function Ae(t) {
  if (t.textColor)
    try {
      return uo(t.textColor);
    } catch {
      return t.color ? Lt[t.color].text : "#0f172a";
    }
  return t.color ? Lt[t.color].text : "#0f172a";
}
function ha(t, e, n) {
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
        const m = Math.PI / 5 * p - Math.PI / 2, c = p % 2 === 0 ? i : a;
        s.push(`${r + c * Math.cos(m)},${o + c * Math.sin(m)}`);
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
function or(t, e) {
  return e === "highlighter" ? t * 1.25 : t / 2;
}
function fa(t, e, n) {
  return t.length < 2 ? [] : ua(t, Gc(e, n));
}
function to(t, e, n) {
  if (t.length === 0) return "";
  if (t.length === 1) {
    const [p, m] = t[0], c = or(e, n);
    return `M ${p - c} ${m} A ${c} ${c} 0 1 0 ${p + c} ${m} A ${c} ${c} 0 1 0 ${p - c} ${m} Z`;
  }
  const r = fa(t, e, n);
  if (r.length === 0) return "";
  if (r.length < 4)
    return r.reduce(
      (p, [m, c], y) => p + (y === 0 ? `M ${m} ${c}` : ` L ${m} ${c}`),
      ""
    ) + " Z";
  const o = r[0], i = r[1], a = r[2];
  let s = `M ${o[0]} ${o[1]} Q ${i[0]} ${i[1]} ${(i[0] + a[0]) / 2} ${(i[1] + a[1]) / 2} T `;
  for (let p = 2; p < r.length - 1; p += 1) {
    const m = r[p], c = r[p + 1];
    s += `${(m[0] + c[0]) / 2} ${(m[1] + c[1]) / 2} `;
  }
  return `${s}Z`;
}
function pa(t) {
  if (t.length === 0) return "";
  const [e] = t;
  if (t.length <= 2)
    return t.map(([o, i], a) => `${a === 0 ? "M" : "L"} ${o} ${i}`).join(" ");
  let n = `M ${e[0]} ${e[1]}`;
  for (let o = 1; o < t.length - 1; o += 1) {
    const [i, a] = t[o], [s, p] = t[o + 1];
    n += ` Q ${i} ${a} ${ni(i, s)} ${ni(a, p)}`;
  }
  const r = t[t.length - 1];
  return `${n} L ${r[0]} ${r[1]}`;
}
function Vc(t) {
  return { size: t, thinning: 0.6, smoothing: 0.35, streamline: 0.18, simulatePressure: !1, last: !0 };
}
function ma(t) {
  return t.type === "draw" && t.inkStyle === "raw" && (t.drawMode ?? "pen") === "pen" && Array.isArray(t.pressures) && Array.isArray(t.points) && t.pressures.length === t.points.length && t.points.length >= 2;
}
function xa(t, e, n) {
  return ua(t.map(([r, o], i) => [r, o, e[i]]), Vc(n));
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
  return qc(xa(t, e, n));
}
function ni(t, e) {
  return Math.round((t + e) / 2 * 1e3) / 1e3;
}
const ri = /* @__PURE__ */ new WeakMap();
function eo(t, e = 1) {
  if (t.type !== "draw") return { d: "", filled: !1, width: 0, opacity: 1 };
  const n = t.points ?? [], r = t.strokeWidth ?? 3, o = t.drawMode ?? "pen", i = o === "highlighter" ? 0.35 : 1;
  if (t.inkStyle === void 0 && n.length === 1)
    return { d: Uc(n), filled: !1, width: r / e, opacity: i };
  const a = t.inkStyle === "raw", s = n.length > 0 && (n.length === 1 || a && n.every(([m, c]) => m === n[0][0] && c === n[0][1]));
  return !s && ma(t) ? { d: Zc(n, t.pressures, r), filled: !0, width: r, opacity: i } : {
    d: s ? to([n[0]], r, o) : a ? pa(n) : to(n, r, o),
    filled: s || !a,
    width: o === "highlighter" ? r * 2.5 : r,
    opacity: i
  };
}
function ga(t, e = 1) {
  var o;
  if (t.type !== "draw" || t.inkStyle === void 0 && ((o = t.points) == null ? void 0 : o.length) === 1) return eo(t, e);
  const n = ri.get(t);
  if (n) return n;
  const r = eo(t);
  return ri.set(t, r), r;
}
function $e(t) {
  return t.replace(/[&<>\"]/g, (e) => e === "&" ? "&amp;" : e === "<" ? "&lt;" : e === ">" ? "&gt;" : "&quot;");
}
function va(t) {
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
      const p = { bold: i.bold || s.tagName === "B" || s.tagName === "STRONG", italic: i.italic || s.tagName === "I" || s.tagName === "EM", underline: i.underline || s.tagName === "U" }, m = s.tagName === "DIV" || s.tagName === "P" || s.tagName === "LI";
      m && n[n.length - 1].length > 0 && n.push([]), r(s, p), m && n.push([]);
    });
  };
  return r(e.content, { bold: !1, italic: !1, underline: !1 }), n.filter((o) => o.length > 0);
}
const oi = /* @__PURE__ */ new WeakMap();
function gr(t) {
  const e = oi.get(t);
  if (e !== void 0) return e;
  const n = t.html ? mr(t.html) : t.text ? $e(t.text).replace(/\n/g, "<br>") : "";
  return oi.set(t, n), n;
}
function no(t) {
  if (t)
    try {
      return xc(t);
    } catch {
      return;
    }
}
function sn(t) {
  try {
    return ta(t);
  } catch {
    return null;
  }
}
function Mn(t) {
  return t.html ? va(t.html).map((e) => e.map((n) => n.text).join("")).join(`
`) : t.text ?? "";
}
const Zn = 12;
function te(t) {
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
    if (Ie(t.x, t.y, i.x, i.y, a.x, a.y) <= 1e-9)
      return !0;
    i.y > t.y != a.y > t.y && t.x < (a.x - i.x) * (t.y - i.y) / (a.y - i.y) + i.x && (n = !n);
  }
  return n;
}
function Et(t) {
  const e = t.rotation ?? 0, n = te(t);
  if (!e) return n;
  const r = he(t), o = Math.cos(e), i = Math.sin(e), a = [
    [n.minX, n.minY],
    [n.maxX, n.minY],
    [n.maxX, n.maxY],
    [n.minX, n.maxY]
  ].map(([m, c]) => {
    const y = m - r.x, u = c - r.y;
    return [r.x + y * o - u * i, r.y + y * i + u * o];
  }), s = a.map((m) => m[0]), p = a.map((m) => m[1]);
  return { minX: Math.min(...s), minY: Math.min(...p), maxX: Math.max(...s), maxY: Math.max(...p) };
}
function lr(t, e, n) {
  const r = t.rotation ?? 0;
  if (!r) return { x: e, y: n };
  const o = he(t), i = Math.cos(-r), a = Math.sin(-r), s = e - o.x, p = n - o.y;
  return { x: o.x + s * i - p * a, y: o.y + s * a + p * i };
}
function Ie(t, e, n, r, o, i) {
  const a = o - n, s = i - r, p = a * a + s * s, m = p === 0 ? 0 : Math.max(0, Math.min(1, ((t - n) * a + (e - r) * s) / p));
  return Math.hypot(t - (n + m * a), e - (r + m * s));
}
function bn(t, e, n, r, o, i) {
  const a = 8 / r;
  if (t.type === "arrow") {
    const m = (t.strokeWidth ?? 2.5) / r / 2 + a, c = ve(t, o ?? /* @__PURE__ */ new Map(), i);
    if (c.routing === "orthogonal" && c.pathPoints && c.pathPoints.length > 1) {
      for (let u = 1; u < c.pathPoints.length; u++) {
        const v = c.pathPoints[u - 1], x = c.pathPoints[u];
        if (Ie(e, n, v.x, v.y, x.x, x.y) <= m) return !0;
      }
      return !1;
    }
    if (c.bend === 0) return Ie(e, n, c.start.x, c.start.y, c.end.x, c.end.y) <= m;
    let y = c.start;
    for (let u = 1; u <= 16; u++) {
      const v = kn(u / 16, c.start, c.control, c.end);
      if (Ie(e, n, y.x, y.y, v.x, v.y) <= m) return !0;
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
      const [v, x] = t.points[u - 1], [b, f] = t.points[u];
      if (Ie(e, n, v, x, b, f) <= y) return !0;
    }
    return !1;
  }
  const s = lr(t, e, n), p = te(t);
  if (t.type === "frame") {
    const m = s.x >= p.minX - a && s.x <= p.maxX + a && s.y >= p.minY - a && s.y <= p.maxY + a && (s.x <= p.minX + a || s.x >= p.maxX - a || s.y <= p.minY + a || s.y >= p.maxY - a), c = s.x >= p.minX - a && s.x <= p.maxX + a && s.y >= p.minY - 28 / r && s.y <= p.minY;
    return m || c;
  }
  return s.x >= p.minX - a && s.x <= p.maxX + a && s.y >= p.minY - a && s.y <= p.maxY + a;
}
function an(t, e, n) {
  const r = te(t), o = (r.minX + r.maxX) / 2, i = (r.minY + r.maxY) / 2, a = e - o, s = n - i;
  if (a === 0 && s === 0) return { x: o, y: i, side: "e" };
  const p = (r.maxX - r.minX) / 2, m = (r.maxY - r.minY) / 2, c = p === 0 ? 1 / 0 : Math.abs(p / a), y = m === 0 ? 1 / 0 : Math.abs(m / s);
  return c <= y ? { x: o + a * c, y: i + s * c, side: a >= 0 ? "e" : "w" } : { x: o + a * y, y: i + s * y, side: s >= 0 ? "s" : "n" };
}
function ii(t, e) {
  const n = te(t), r = (n.minX + n.maxX) / 2, o = (n.minY + n.maxY) / 2;
  return e === "w" ? { x: n.minX, y: o, side: e } : e === "n" ? { x: r, y: n.minY, side: e } : e === "s" ? { x: r, y: n.maxY, side: e } : { x: n.maxX, y: o, side: "e" };
}
function ya(t, e, n, r) {
  const o = /* @__PURE__ */ new Set([e.id, n, r]);
  return t.filter((i) => !o.has(i.id)).map((i) => {
    const a = Et(i);
    return { minX: a.minX - Zn, minY: a.minY - Zn, maxX: a.maxX + Zn, maxY: a.maxY + Zn };
  }).filter((i) => i.maxX > i.minX && i.maxY > i.minY);
}
function ve(t, e, n = []) {
  const r = t.fromId ? e.get(t.fromId) : void 0, o = t.toId ? e.get(t.toId) : void 0;
  let i = { x: t.x, y: t.y }, a = { x: t.x + t.w, y: t.y + t.h };
  if (r && o) {
    const x = he(r), b = he(o);
    i = an(r, b.x, b.y), a = an(o, x.x, x.y);
  } else r ? i = an(r, a.x, a.y) : o && (a = an(o, i.x, i.y));
  const s = (i.x + a.x) / 2, p = (i.y + a.y) / 2, m = t.bend ?? 0;
  let c = { x: s, y: p };
  if (m !== 0) {
    const x = a.x - i.x, b = a.y - i.y, f = Math.hypot(x, b) || 1;
    c = { x: s + -b / f * m, y: p + x / f * m };
  }
  const y = !!(r || o), u = t.routing ?? (y ? "orthogonal" : m !== 0 ? "curved" : "straight");
  if (u !== "orthogonal") return { start: i, end: a, control: c, bend: m, routing: u };
  r && (i = ii(r, i.side)), o && (a = ii(o, a.side));
  const v = ya(n, t, r == null ? void 0 : r.id, o == null ? void 0 : o.id);
  return {
    start: i,
    end: a,
    control: c,
    bend: m,
    routing: u,
    pathPoints: na(oa(i, a, v, t.orthogonalVariant, t.orthogonalWaypoints))
  };
}
function kn(t, e, n, r) {
  const o = 1 - t;
  return { x: o * o * e.x + 2 * o * t * n.x + t * t * r.x, y: o * o * e.y + 2 * o * t * n.y + t * t * r.y };
}
function vr(t, e) {
  if (!t || !e) return null;
  const n = Math.max(t.start, e.start), r = Math.min(t.end, e.end);
  return n <= r ? { start: n, end: r } : null;
}
function ur(t, e, n, r) {
  if (Math.abs(e) < 1e-12) return t >= n && t <= r ? { start: 0, end: 1 } : null;
  const o = (n - t) / e, i = (r - t) / e;
  return vr(
    { start: Math.min(o, i), end: Math.max(o, i) },
    { start: 0, end: 1 }
  );
}
function _r(t, e, n, r) {
  const o = e[0] - t[0], i = e[1] - t[1], a = t[0] - n.x, s = t[1] - n.y, p = o * o + i * i;
  if (p < 1e-12)
    return a * a + s * s <= r * r ? { start: 0, end: 1 } : null;
  const m = 2 * (a * o + s * i), c = a * a + s * s - r * r, y = m * m - 4 * p * c;
  if (y < 0) return null;
  const u = Math.sqrt(y);
  return vr(
    { start: (-m - u) / (2 * p), end: (-m + u) / (2 * p) },
    { start: 0, end: 1 }
  );
}
function Qc(t, e, n, r, o) {
  const i = r.x - n.x, a = r.y - n.y, s = Math.hypot(i, a);
  if (s < 1e-12) return _r(t, e, n, o);
  const p = i / s, m = a / s, c = e[0] - t[0], y = e[1] - t[1], u = t[0] - n.x, v = t[1] - n.y, x = u * p + v * m, b = c * p + y * m, f = u * -m + v * p, h = c * -m + y * p, g = [
    vr(
      ur(x, b, 0, s),
      ur(f, h, -o, o)
    ),
    _r(t, e, n, o),
    _r(t, e, r, o)
  ].filter((d) => d !== null);
  return g.length === 0 ? null : {
    start: Math.min(...g.map((d) => d.start)),
    end: Math.max(...g.map((d) => d.end))
  };
}
function ai(t, e, n) {
  return [t[0] + (e[0] - t[0]) * n, t[1] + (e[1] - t[1]) * n];
}
function tl(t, e) {
  const n = t[t.length - 1];
  (!n || Math.hypot(e[0] - n[0], e[1] - n[1]) > 1e-9) && t.push([e[0], e[1]]);
}
function el(t, e, n, r) {
  let o = n[0][0], i = n[0][1], a = o, s = i;
  for (const [m, c] of n)
    o = Math.min(o, m), i = Math.min(i, c), a = Math.max(a, m), s = Math.max(s, c);
  const p = { ...t, id: e, points: n, x: o, y: i, w: a - o, h: s - i };
  return r && r.length === n.length ? p.pressures = r : delete p.pressures, p;
}
function nl(t, e) {
  const n = t.slice(0, 480);
  let r = 1, o = `${n}-e${r}`;
  for (; e.has(o); ) o = `${n}-e${++r}`;
  return e.add(o), o;
}
function En(t, e, n) {
  return (e.x - t.x) * (n.y - t.y) - (e.y - t.y) * (n.x - t.x);
}
function Jn(t, e, n) {
  return Math.abs(En(e, n, t)) <= 1e-9 && t.x >= Math.min(e.x, n.x) - 1e-9 && t.x <= Math.max(e.x, n.x) + 1e-9 && t.y >= Math.min(e.y, n.y) - 1e-9 && t.y <= Math.max(e.y, n.y) + 1e-9;
}
function rl(t, e, n, r) {
  const o = En(t, e, n), i = En(t, e, r), a = En(n, r, t), s = En(n, r, e);
  return (o > 0 && i < 0 || o < 0 && i > 0) && (a > 0 && s < 0 || a < 0 && s > 0) ? !0 : Math.abs(o) <= 1e-9 && Jn(n, t, e) || Math.abs(i) <= 1e-9 && Jn(r, t, e) || Math.abs(a) <= 1e-9 && Jn(t, n, r) || Math.abs(s) <= 1e-9 && Jn(e, n, r);
}
function si(t, e, n, r) {
  return rl(t, e, n, r) ? 0 : Math.min(
    Ie(t.x, t.y, n.x, n.y, r.x, r.y),
    Ie(e.x, e.y, n.x, n.y, r.x, r.y),
    Ie(n.x, n.y, t.x, t.y, e.x, e.y),
    Ie(r.x, r.y, t.x, t.y, e.x, e.y)
  );
}
function ro(t, e, n, r) {
  const o = ur(t.x, e.x - t.x, n.minX - r, n.maxX + r), i = ur(t.y, e.y - t.y, n.minY - r, n.maxY + r);
  return vr(o, i) !== null;
}
function ol(t, e, n, r, o, i, a) {
  const s = 8 / o;
  if (t.type === "arrow") {
    const x = r + (t.strokeWidth ?? 2.5) / o / 2 + s, b = ve(t, i, a), f = [];
    if (b.routing === "orthogonal" && b.pathPoints && b.pathPoints.length > 1)
      for (let h = 1; h < b.pathPoints.length; h++)
        f.push([b.pathPoints[h - 1], b.pathPoints[h]]);
    else if (b.bend === 0)
      f.push([b.start, b.end]);
    else {
      let h = b.start;
      for (let l = 1; l <= 16; l++) {
        const g = kn(l / 16, b.start, b.control, b.end);
        f.push([h, g]), h = g;
      }
    }
    return f.some(([h, l]) => si(e, n, h, l) <= x);
  }
  const p = lr(t, e.x, e.y), m = lr(t, n.x, n.y), c = te(t);
  if (t.type !== "frame") return ro(p, m, c, r + s);
  const y = r + s, u = [
    { x: c.minX, y: c.minY },
    { x: c.maxX, y: c.minY },
    { x: c.maxX, y: c.maxY },
    { x: c.minX, y: c.maxY }
  ];
  for (let x = 0; x < u.length; x++)
    if (si(p, m, u[x], u[(x + 1) % u.length]) <= y) return !0;
  const v = { minX: c.minX, minY: c.minY - 28 / o, maxX: c.maxX, maxY: c.minY };
  return ro(p, m, v, r);
}
function po(t, e, n, r, o, i = {}) {
  const a = [], s = Math.max(o, 0.1), p = r / s, m = new Set(t.map((y) => y.id)), c = new Map(t.map((y) => [y.id, y]));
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
    const v = (y.drawMode ?? "pen") === "highlighter" ? (y.strokeWidth ?? 3) * 2.5 : y.strokeWidth ?? 3, x = p + v / 2, b = te(y);
    if (!ro(e, n, b, x)) {
      a.push(y);
      continue;
    }
    if (y.points.length === 0) {
      a.push(y);
      continue;
    }
    if (y.points.length === 1) {
      const [C, $] = y.points[0];
      Ie(C, $, e.x, e.y, n.x, n.y) > x && a.push(y);
      continue;
    }
    const f = y.pressures && y.pressures.length === y.points.length ? y.pressures : null, h = [];
    let l = { points: [], pressures: [] }, g = !1;
    const d = (C, $) => {
      const w = l.points.length;
      tl(l.points, C), l.points.length > w && l.pressures.push($);
    }, S = (C, $) => f ? f[C - 1] + (f[C] - f[C - 1]) * $ : 0, k = () => {
      l.points.length > 1 && h.push(l), l = { points: [], pressures: [] };
    };
    for (let C = 1; C < y.points.length; C++) {
      const $ = y.points[C - 1], w = y.points[C], X = Qc($, w, e, n, x);
      if (!X) {
        l.points.length === 0 && d($, S(C, 0)), d(w, S(C, 1));
        continue;
      }
      if (g = !0, i.wholeStroke) break;
      X.start > 1e-9 && (l.points.length === 0 && d($, S(C, 0)), d(ai($, w, X.start), S(C, X.start))), k(), X.end < 1 - 1e-9 && (d(ai($, w, X.end), S(C, X.end)), d(w, S(C, 1)));
    }
    if (!g) {
      a.push(y);
      continue;
    }
    i.wholeStroke || (k(), h.forEach((C, $) => {
      const w = $ === 0 ? y.id : nl(y.id, m);
      a.push(el(y, w, C.points, f ? C.pressures : void 0));
    }));
  }
  return a;
}
function il(t, e, n, r, o, i = {}) {
  return po(t, { x: e, y: n }, { x: e, y: n }, r, o, i);
}
function al(t, e, n) {
  const r = 6 / n;
  let o = null, i = null;
  const a = [], s = [t.minX, (t.minX + t.maxX) / 2, t.maxX], p = [t.minY, (t.minY + t.maxY) / 2, t.maxY];
  for (const m of e) {
    const c = Et(m), y = [c.minX, (c.minX + c.maxX) / 2, c.maxX], u = [c.minY, (c.minY + c.maxY) / 2, c.maxY];
    for (const v of s) for (const x of y) {
      const b = x - v;
      Math.abs(b) <= r && (!o || Math.abs(b) < Math.abs(o.delta)) && (o = { delta: b, at: x });
    }
    for (const v of p) for (const x of u) {
      const b = x - v;
      Math.abs(b) <= r && (!i || Math.abs(b) < Math.abs(i.delta)) && (i = { delta: b, at: x });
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
  marquee: m,
  lasso: c,
  strokeColorOf: y
}) {
  const u = `scale(${o.z}) translate(${-o.x}, ${-o.y})`, v = (x) => {
    if (x.type === "draw" && x.points) {
      const O = x.drawMode ?? "pen", F = x.strokeWidth ?? 3, _ = y(x), z = ga(x, o.z), et = e.has(x.id) && /* @__PURE__ */ M(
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
      return /* @__PURE__ */ H(tt.Fragment, { children: [
        et,
        /* @__PURE__ */ M(
          "path",
          {
            "data-canvas-vector-shape-id": x.id,
            "data-canvas-vector-shape-type": "draw",
            "data-canvas-draw-mode": O,
            "data-canvas-stroke-width": F,
            "data-canvas-ink-style": x.inkStyle ?? "smoothed",
            d: z.d,
            fill: z.filled ? _ : "none",
            stroke: z.filled ? "none" : _,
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
    const b = e.has(x.id) ? st.blue : y(x), f = ve(x, n, r), h = x.strokeWidth ?? 2.5, l = h / o.z, g = Math.max(10, 8 + h * 2), d = Math.max(4, 2 + h), S = g / o.z, k = d / o.z, C = f.routing === "orthogonal" && f.pathPoints ? f.pathPoints : null, $ = C && C.length > 1;
    let w, X;
    if ($)
      w = Zr(C), X = ia(C);
    else if (f.routing === "curved") {
      w = `M ${f.start.x} ${f.start.y} Q ${f.control.x} ${f.control.y} ${f.end.x} ${f.end.y}`;
      const O = kn(0.94, f.start, f.control, f.end);
      X = Math.atan2(f.end.y - O.y, f.end.x - O.x);
    } else
      w = `M ${f.start.x} ${f.start.y} L ${f.end.x} ${f.end.y}`, X = Math.atan2(f.end.y - f.start.y, f.end.x - f.start.x);
    const N = $ && C.length >= 2 ? On(C[0], C[1]) : f.routing === "orthogonal" && f.start.side ? f.start.side === "e" ? 0 : f.start.side === "w" ? Math.PI : f.start.side === "s" ? Math.PI / 2 : -Math.PI / 2 : On(f.start, f.end), I = x.strokeStyle === "dashed" ? `${8 / o.z} ${5 / o.z}` : x.strokeStyle === "dotted" ? `${1.5 / o.z} ${4 / o.z}` : void 0, D = (O, F, _, z) => O === "dot" ? /* @__PURE__ */ M("circle", { "data-canvas-arrow-dot-radius": d, cx: F, cy: _, r: k, fill: b }) : O === "none" ? null : /* @__PURE__ */ M(
      "polygon",
      {
        "data-canvas-arrowhead-size": g,
        points: `${F},${_} ${F - S * Math.cos(z - 0.4)},${_ - S * Math.sin(z - 0.4)} ${F - S * Math.cos(z + 0.4)},${_ - S * Math.sin(z + 0.4)}`,
        fill: b
      }
    );
    return /* @__PURE__ */ H("g", { "data-canvas-vector-shape-id": x.id, "data-canvas-vector-shape-type": "arrow", "data-canvas-routing": f.routing, "data-canvas-stroke-width": h, children: [
      /* @__PURE__ */ M("path", { d: w, fill: "none", stroke: b, strokeWidth: l, strokeLinecap: "round", strokeLinejoin: "round", strokeDasharray: I }),
      D(x.arrowEnd ?? "arrow", f.end.x, f.end.y, X),
      D(x.arrowStart ?? "none", f.start.x, f.start.y, N + Math.PI)
    ] }, x.id);
  };
  return /* @__PURE__ */ H(Bt, { children: [
    ll(t).map((x) => /* @__PURE__ */ M("svg", { "data-canvas-vector-run": "true", className: "absolute inset-0 w-full h-full pointer-events-none overflow-visible", style: { zIndex: x.zIndex }, children: /* @__PURE__ */ M("g", { transform: u, children: x.shapes.map(v) }) }, `run-${x.shapes[0].id}`)),
    /* @__PURE__ */ M("svg", { "data-canvas-vector-overlay": "true", className: "absolute inset-0 w-full h-full pointer-events-none overflow-visible", style: { zIndex: t.length + 2 }, children: /* @__PURE__ */ H("g", { transform: u, children: [
      i.kind === "connect" && i.fromId !== void 0 && i.toX !== void 0 && i.toY !== void 0 && (() => {
        const x = n.get(i.fromId);
        if (!x) return null;
        const b = an(x, i.toX, i.toY), f = i.hoverId ? n.get(i.hoverId) : null, h = f ? an(f, b.x, b.y) : { x: i.toX, y: i.toY }, l = f ? oa(b, h, ya(r, { id: "__preview" }, x.id, f.id)) : [b, h];
        return /* @__PURE__ */ H("g", { children: [
          /* @__PURE__ */ M("path", { d: Zr(l), stroke: st.blue, strokeWidth: 2 / o.z, strokeDasharray: `${5 / o.z} ${4 / o.z}` }),
          f ? /* @__PURE__ */ M("rect", { x: Et(f).minX - 3 / o.z, y: Et(f).minY - 3 / o.z, width: Et(f).maxX - Et(f).minX + 6 / o.z, height: Et(f).maxY - Et(f).minY + 6 / o.z, fill: "none", stroke: st.blue, strokeWidth: 2 / o.z, rx: 6 / o.z }) : /* @__PURE__ */ M("circle", { cx: h.x, cy: h.y, r: 5 / o.z, fill: st.blue })
        ] });
      })(),
      a && /* @__PURE__ */ M("circle", { cx: a.x, cy: a.y, r: s / o.z, fill: st.roseSoft, stroke: st.rose, strokeWidth: 1 / o.z }),
      p.map((x, b) => /* @__PURE__ */ M("line", { x1: x.x1, y1: x.y1, x2: x.x2, y2: x.y2, stroke: st.pink, strokeWidth: 1 / o.z, strokeDasharray: `${4 / o.z} ${4 / o.z}` }, `guide-${b}`)),
      m && /* @__PURE__ */ M("rect", { x: Math.min(m.startX, m.curX), y: Math.min(m.startY, m.curY), width: Math.abs(m.curX - m.startX), height: Math.abs(m.curY - m.startY), fill: st.marqueeFill, stroke: st.blue, strokeWidth: 1 / o.z }),
      c && c.points.length > 1 && /* @__PURE__ */ M(
        "polygon",
        {
          "data-canvas-lasso": "true",
          points: c.points.map((x) => `${x.x},${x.y}`).join(" "),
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
const dl = 0.1, hl = 4, ba = 14, mo = { small: 7, medium: ba, large: 28 }, gn = { size: "medium", inkOnly: !0, wholeStroke: !1 }, fl = 4, dr = ["note", "card", "rect", "ellipse", "text", "image", "triangle", "diamond", "hexagon", "star", "frame"], pl = ["sans", "serif", "mono", "gothic", "korean", "chosunmyjo", "hdhyundai", "custom"], ml = /* @__PURE__ */ new Set([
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
]), xl = [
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
function yr(t) {
  return t.replace(/[\u0000-\u001f\u007f]/g, "").replace(/[{}\\]/g, "").trim().slice(0, 120);
}
function wa(t) {
  return ml.has(t.trim().toLowerCase());
}
function ka(t) {
  const e = yr(t);
  return e ? wa(e) ? e : `"${e.replace(/"/g, '\\"')}"` : "";
}
function gl(t) {
  return yr(t).split(",").map((e) => e.trim()).filter(Boolean).map(ka).filter(Boolean).join(", ");
}
function Ma(t) {
  return yr(t).split(",").map((e) => e.trim().replace(/^["']|["']$/g, "")).filter(Boolean).join(", ").slice(0, 120);
}
function Pn(t) {
  return t.split(",").map((e) => yr(e).replace(/^["']|["']$/g, "")).filter(Boolean).filter((e) => !wa(e));
}
const ir = Array.from(/* @__PURE__ */ new Set([
  ...xl,
  ...Pn(Ce.sans.stack),
  ...Pn(Ce.serif.stack),
  ...Pn(Ce.mono.stack),
  ...Pn(Ce.gothic.stack),
  ...Pn(Ce.korean.stack)
]));
function vl() {
  if (typeof document > "u" || !("fonts" in document) || typeof document.fonts.check != "function")
    return ir;
  const t = ir.filter((e) => {
    const n = ka(e);
    return n ? document.fonts.check(`12px ${n}`) : !1;
  });
  return t.length > 0 ? t : ir;
}
const yl = {
  note: 14,
  card: 16,
  text: 20,
  rect: 14,
  ellipse: 14,
  frame: 13,
  arrow: 12
}, bl = 24, wl = 28, Sa = 720;
function se(t) {
  return t.fontSize ?? yl[t.type] ?? 14;
}
function Jt(t) {
  var e;
  if (!t.fontFamily) return Ce.sans.stack;
  if (t.fontFamily === "custom") {
    let n = "";
    try {
      n = Ma(gc(t.customFontFamily ?? ""));
    } catch {
    }
    return gl(n) || Ce.sans.stack;
  }
  return ((e = Ce[t.fontFamily]) == null ? void 0 : e.stack) ?? Ce.sans.stack;
}
function ae(t) {
  return t.textAlign ? t.textAlign : ["note", "rect", "ellipse", "triangle", "diamond", "hexagon", "star"].includes(t.type) ? "center" : "left";
}
function kl(t) {
  return t === "serif" || t === "mono" || t === "sans" || t === "custom" || t === "gothic" || t === "korean" || t === "chosunmyjo" || t === "hdhyundai" ? t : "sans";
}
function Ml(t) {
  var e, n, r;
  if ((e = t.html) != null && e.includes('<ul data-list-style="dash">')) return "dash";
  if ((n = t.html) != null && n.includes("<ul>")) return "bullet";
  if ((r = t.html) != null && r.includes("<ol>")) return "number";
}
function Sl(t, e) {
  return {
    w: Math.min(Sa, Math.max(bl, Math.ceil(t))),
    h: Math.max(wl, Math.ceil(e))
  };
}
function $l(t, e) {
  const n = t.cloneNode(!0);
  n.removeAttribute("id"), n.removeAttribute("role"), n.removeAttribute("aria-label"), n.removeAttribute("aria-multiline"), n.removeAttribute("contenteditable"), n.removeAttribute("data-seeded"), n.innerHTML = mr(t.innerHTML), (n.textContent || "").length === 0 && (n.innerHTML = "&nbsp;"), Object.assign(n.style, {
    position: "absolute",
    left: "-10000px",
    top: "-10000px",
    width: "max-content",
    minWidth: "0",
    maxWidth: `${Sa}px`,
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
    fontSize: `${se(e)}px`,
    fontFamily: Jt(e)
  }), document.body.appendChild(n);
  const r = n.getBoundingClientRect();
  return n.remove(), Sl(r.width, r.height);
}
const $a = 11;
function Cl(t, e, n, r, o) {
  const i = Math.max(1, r);
  if (e.width <= 0 || e.height <= 0 || t.trim() === "") return n;
  const a = (m) => {
    const c = o(t, e.width, m);
    return c.width <= e.width && c.height <= e.height;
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
const Il = 200, Qn = /* @__PURE__ */ new Map();
function Xl(t, e, n, r) {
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
function Ca(t) {
  const e = se(t);
  if (t.type !== "note") return e;
  const n = Math.max(0, t.w - 24), r = Math.max(0, t.h - 24), o = `${t.fontFamily ?? "sans"}|${t.customFontFamily ?? ""}|${t.textAlign ?? ""}|${t.html ?? ""}|${t.text ?? ""}|${t.w}x${t.h}|${e}`, i = Qn.get(o);
  if (i !== void 0) return i;
  const a = Jt(t), s = t.html ? t.html : $e(t.text ?? "").replace(/\n/g, "<br>"), p = Cl(
    s,
    { width: n, height: r },
    e,
    $a,
    (m, c, y) => Xl(m, a, c, y)
  );
  return Qn.size >= Il && Qn.clear(), Qn.set(o, p), p;
}
const zl = /* @__PURE__ */ new Set(["note", "card", "text", "rect", "ellipse", "triangle", "diamond", "hexagon", "star", "frame", "arrow"]);
function Nl(t) {
  var e, n;
  return t.type === "draw" || t.type === "arrow" ? !1 : !!t.link || (t.votes ?? 0) > 0 || (((e = t.comments) == null ? void 0 : e.length) ?? 0) > 0 || (((n = t.tags) == null ? void 0 : n.length) ?? 0) > 0;
}
function Yl({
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
  renderEditor: c,
  renderShapeBody: y,
  setEditingId: u,
  onBendHandleDown: v,
  onOrthogonalSegmentHandleDown: x,
  onResizeHandleDown: b,
  onRotateHandleDown: f,
  onSelectionRotateHandleDown: h,
  onConnectHandleDown: l,
  onArrowEndpointDown: g
}) {
  return /* @__PURE__ */ H(Bt, { children: [
    t.map((d, S) => {
      const k = { zIndex: S + 1, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` };
      if (d.type === "draw") return null;
      if (d.type === "arrow") {
        const w = ve(d, o, i), X = w.routing === "orthogonal" && w.pathPoints ? ho(w.pathPoints) : w.routing === "curved" ? kn(0.5, w.start, w.control, w.end) : { x: (w.start.x + w.end.x) / 2, y: (w.start.y + w.end.y) / 2 }, N = n === d.id, I = gr(d), D = e.has(d.id), O = Mn(d).trim(), F = I || (D ? "관계 입력" : "");
        return !F && !N ? null : /* @__PURE__ */ M("div", { "data-canvas-paint-id": d.id, className: "absolute top-0 left-0 origin-top-left", style: k, children: /* @__PURE__ */ M("div", { "data-canvas-arrow-label-hit-area": !0, className: "absolute flex items-center justify-center", style: { left: X.x - 90, top: X.y - 18, width: 180, height: 36 }, onDoubleClick: (_) => {
          _.stopPropagation(), u(d.id);
        }, children: (F || N) && /* @__PURE__ */ M(
          "div",
          {
            "data-canvas-arrow-label": "true",
            "aria-label": O ? `관계 설명: ${O}` : "관계 설명 입력",
            title: N ? void 0 : O ? "더블클릭하여 관계 설명 편집" : "더블클릭하여 관계 입력",
            className: `px-3 py-1 rounded-full border-2 shadow-sm ${m ? "bg-slate-900 border-slate-600 text-slate-100" : "bg-white border-slate-300 text-slate-800"}`,
            style: {
              fontSize: se(d),
              fontFamily: Jt(d),
              maxWidth: "100%",
              minWidth: N ? 120 / r.z : void 0,
              minHeight: N ? 28 / r.z : void 0,
              color: d.textColor
            },
            children: N ? c("text-center whitespace-nowrap") : /* @__PURE__ */ M("span", { dangerouslySetInnerHTML: { __html: F } }, "canvas-view")
          }
        ) }) }, d.id);
      }
      const C = e.has(d.id), $ = te(d);
      return /* @__PURE__ */ M("div", { "data-canvas-paint-id": d.id, className: "absolute top-0 left-0 origin-top-left", style: k, children: /* @__PURE__ */ M(
        "div",
        {
          "data-canvas-locked": d.locked ? "true" : void 0,
          "data-canvas-shape-id": d.id,
          "data-canvas-shape-type": d.type,
          "data-canvas-selected": C ? "true" : void 0,
          "data-canvas-text-align": ae(d),
          "data-canvas-text-color": d.textColor,
          "data-canvas-font-size": se(d),
          "data-canvas-font-family": d.fontFamily === "custom" ? d.customFontFamily ?? "custom" : d.fontFamily ?? "sans",
          "data-canvas-manual-size": d.manualSize ? "true" : void 0,
          "data-canvas-group-id": d.groupId,
          "data-canvas-list-kind": Ml(d),
          onDoubleClick: (w) => {
            w.stopPropagation(), !d.locked && zl.has(d.type) && u(d.id);
          },
          "data-canvas-x": d.x,
          "data-canvas-y": d.y,
          "data-canvas-width": d.w,
          "data-canvas-height": d.h,
          className: "absolute",
          style: { left: $.minX, top: $.minY, width: $.maxX - $.minX, height: $.maxY - $.minY, transform: d.rotation ? `rotate(${d.rotation}rad)` : void 0, transformOrigin: "center" },
          children: y(d)
        }
      ) }, d.id);
    }),
    e.size === 1 && t.filter((d) => d.type !== "draw" && d.type !== "arrow" && !d.locked && e.has(d.id)).map((d) => {
      const S = te(d);
      return /* @__PURE__ */ M("div", { "data-canvas-selection-id": d.id, className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ H("div", { className: "absolute", style: { left: S.minX, top: S.minY, width: S.maxX - S.minX, height: S.maxY - S.minY, transform: d.rotation ? `rotate(${d.rotation}rad)` : void 0, transformOrigin: "center" }, children: [
        /* @__PURE__ */ M("div", { "data-canvas-selection-box": "true", className: "absolute -inset-0.5 pointer-events-none", style: { outline: `${2 / r.z}px solid ${st.blue}` } }),
        /* @__PURE__ */ H(Bt, { children: [
          ["nw", "ne", "sw", "se"].map((k) => /* @__PURE__ */ M("div", { "data-canvas-resize-handle": k, onPointerDown: (C) => b(C, d, k), className: "absolute pointer-events-auto z-20 bg-white border-2 border-blue-600 rounded-sm", style: { width: 10 / r.z, height: 10 / r.z, cursor: `${k}-resize`, left: k.includes("w") ? -5 / r.z : void 0, right: k.includes("e") ? -5 / r.z : void 0, top: k.includes("n") ? -5 / r.z : void 0, bottom: k.includes("s") ? -5 / r.z : void 0 } }, k)),
          /* @__PURE__ */ M("div", { onPointerDown: (k) => f(k, d), "data-canvas-rotate-handle": "shape", title: "드래그해서 회전 (Shift로 15도 단위)", className: "absolute pointer-events-auto z-20 bg-blue-600 rounded-full", style: { width: 16 / r.z, height: 16 / r.z, left: "50%", marginLeft: -8 / r.z, top: -32 / r.z, cursor: "grab", touchAction: "none" } })
        ] })
      ] }) }, `selection-${d.id}`);
    }),
    (e.size > 1 || i.some((d) => d.type === "draw" && e.has(d.id))) && (() => {
      const d = i.filter((C) => e.has(C.id));
      if (d.length === 0) return null;
      const S = d.some((C) => !C.locked), k = d.reduce((C, $) => {
        const w = Et($);
        return {
          minX: Math.min(C.minX, w.minX),
          minY: Math.min(C.minY, w.minY),
          maxX: Math.max(C.maxX, w.maxX),
          maxY: Math.max(C.maxY, w.maxY)
        };
      }, Et(d[0]));
      return /* @__PURE__ */ M("div", { "data-canvas-selection-group": "true", className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ M("div", { className: "absolute", style: { left: k.minX, top: k.minY, width: k.maxX - k.minX, height: k.maxY - k.minY, outline: `${2 / r.z}px solid ${st.blue}` }, children: S && /* @__PURE__ */ M("div", { "data-canvas-rotate-handle": "selection", onPointerDown: h, title: "드래그해서 회전 (Shift로 15도 단위)", className: "absolute pointer-events-auto bg-blue-600 rounded-full", style: { width: 16 / r.z, height: 16 / r.z, left: "50%", marginLeft: -8 / r.z, top: -32 / r.z, cursor: "grab", touchAction: "none" } }) }) });
    })(),
    p !== !1 && t.filter((d) => dr.includes(d.type) && (e.has(d.id) || d.id === s || d.locked)).map((d) => {
      const S = te(d), k = S.maxX - S.minX, C = S.maxY - S.minY, $ = Math.min(40 / r.z, Math.max(16 / r.z, Math.min(k, C) * 0.6)), w = 10 / r.z;
      return /* @__PURE__ */ M("div", { className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ M("div", { className: "absolute", style: { left: S.minX, top: S.minY, width: k, height: C, transform: d.rotation ? `rotate(${d.rotation}rad)` : void 0, transformOrigin: "center" }, children: ["n", "s", "w", "e"].map((X) => {
        const N = X === "n" ? { left: "50%", top: -$ / 2, marginLeft: -$ / 2 } : X === "s" ? { left: "50%", bottom: -$ / 2, marginLeft: -$ / 2 } : X === "w" ? { top: "50%", left: -$ / 2, marginTop: -$ / 2 } : { top: "50%", right: -$ / 2, marginTop: -$ / 2 };
        return /* @__PURE__ */ M(
          "div",
          {
            "data-canvas-connect-dot": X,
            onPointerDown: (I) => l(I, d),
            title: "드래그해서 연결 (관계 생성)",
            className: "absolute pointer-events-auto z-20 flex items-center justify-center",
            style: { ...N, width: $, height: $, cursor: "crosshair" },
            children: /* @__PURE__ */ M("div", { className: "rounded-full bg-blue-600 border-2 border-white shadow-sm", style: { width: w, height: w } })
          },
          `dot-${X}`
        );
      }) }) }, `connect-${d.id}`);
    }),
    e.size === 1 && i.filter((d) => d.type === "arrow" && !d.locked && e.has(d.id)).map((d) => {
      const S = ve(d, o, i), k = (C, $) => ({
        left: (C.x - r.x) * r.z - $ / 2,
        top: (C.y - r.y) * r.z - $ / 2
      });
      return /* @__PURE__ */ H(tt.Fragment, { children: [
        S.routing === "orthogonal" && S.pathPoints && S.pathPoints.length > 2 ? S.pathPoints.slice(0, -1).map((C, $) => {
          var N;
          const w = (N = S.pathPoints) == null ? void 0 : N[$ + 1];
          if (!w) return null;
          const X = { x: (C.x + w.x) / 2, y: (C.y + w.y) / 2 };
          return /* @__PURE__ */ M("div", { "data-canvas-arrow-segment-handle": $, onPointerDown: (I) => x(I, d, $), title: "드래그해서 직각선 구간 이동", className: "absolute z-50 pointer-events-auto rounded-sm bg-white border-2 border-blue-600", style: { zIndex: t.length + 3, width: 12, height: 12, ...k(X, 12), cursor: C.x === w.x ? "ew-resize" : "ns-resize" } }, `segment-${$}`);
        }) : S.routing === "curved" && /* @__PURE__ */ M("div", { "data-canvas-arrow-bend-handle": !0, onPointerDown: (C) => v(C, d), title: "드래그해서 곡선 휘기", className: "absolute z-50 pointer-events-auto rounded-full bg-white border-2 border-blue-600", style: { zIndex: t.length + 3, width: 10, height: 10, left: (S.start.x + S.end.x) / 2 * r.z - r.x * r.z - 5, top: (S.start.y + S.end.y) / 2 * r.z - r.y * r.z - 10, cursor: "grab" } }),
        ["start", "end"].map((C) => {
          const $ = C === "start" ? S.start : S.end;
          return /* @__PURE__ */ M("div", { "data-canvas-arrow-endpoint": C, onPointerDown: (w) => g(w, d, C), title: "드래그해서 끝점 이동 (노드 위에 놓으면 연결)", className: "absolute z-50 pointer-events-auto bg-white border-2 border-blue-600 rounded-full", style: { zIndex: t.length + 3, width: 12, height: 12, ...k($, 12), cursor: "grab" } }, C);
        })
      ] }, `arrow-handles-${d.id}`);
    }),
    i.filter((d) => d.locked).map((d) => {
      const S = te(d);
      return /* @__PURE__ */ M("div", { "data-canvas-lock-badge": d.id, title: "잠김", "aria-label": "잠긴 개체", className: "absolute pointer-events-none z-40", style: { zIndex: t.length + 4, left: (S.maxX - r.x) * r.z - 18, top: (S.minY - r.y) * r.z + 2 }, children: /* @__PURE__ */ H("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: m ? "#cbd5e1" : "#475569", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
        /* @__PURE__ */ M("rect", { x: "5", y: "11", width: "14", height: "9", rx: "2", fill: m ? "#1e293b" : "#fff" }),
        /* @__PURE__ */ M("path", { d: "M8 11V7a4 4 0 0 1 8 0v4" })
      ] }) }, `lock-badge-${d.id}`);
    }),
    t.filter(Nl).map((d) => {
      var O;
      const S = te(d), k = d.votes ?? 0, C = ((O = d.comments) == null ? void 0 : O.length) ?? 0, $ = d.tags ?? [], w = $.slice(0, 3), X = $.length - w.length, N = m ? st.slate600 : st.white, I = m ? st.white : st.slate600, D = {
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
          "data-canvas-shape-badges": d.id,
          className: "absolute z-40 flex items-center gap-1 pointer-events-none",
          style: {
            zIndex: t.length + 4,
            left: (S.maxX - r.x) * r.z - 6,
            top: (S.minY - r.y) * r.z + 6,
            transform: "translateX(-100%)"
          },
          children: [
            d.link && /* @__PURE__ */ M(
              "a",
              {
                href: d.link,
                target: "_blank",
                rel: "noopener noreferrer",
                "data-canvas-link-badge": "true",
                "aria-label": "링크 열기",
                title: "링크 열기",
                onPointerDown: (F) => F.stopPropagation(),
                onClick: (F) => F.stopPropagation(),
                className: "pointer-events-auto flex items-center justify-center rounded-full shrink-0",
                style: { ...D, width: 22, justifyContent: "center", borderRadius: 999 },
                children: /* @__PURE__ */ H("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                  /* @__PURE__ */ M("path", { d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" }),
                  /* @__PURE__ */ M("path", { d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" })
                ] })
              }
            ),
            k > 0 && /* @__PURE__ */ H("span", { "data-canvas-votes-badge": "true", className: "flex items-center gap-0.5 rounded-full shrink-0", style: { ...D, padding: "0 7px" }, children: [
              /* @__PURE__ */ H("svg", { width: "11", height: "11", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: [
                /* @__PURE__ */ M("path", { d: "M7 10v12" }),
                /* @__PURE__ */ M("path", { d: "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" })
              ] }),
              k
            ] }),
            C > 0 && /* @__PURE__ */ H("span", { "data-canvas-comments-badge": "true", className: "flex items-center gap-0.5 rounded-full shrink-0", style: { ...D, padding: "0 7px" }, children: [
              /* @__PURE__ */ M("svg", { width: "11", height: "11", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ M("path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z" }) }),
              C
            ] }),
            w.map((F) => /* @__PURE__ */ M("span", { "data-canvas-tag-chip": "true", className: "rounded-full px-1.5 shrink-0", style: D, children: F }, F)),
            X > 0 && /* @__PURE__ */ H("span", { "data-canvas-tag-more": "true", className: "rounded-full px-1.5 shrink-0", style: D, children: [
              "+",
              X
            ] })
          ]
        },
        `meta-${d.id}`
      );
    }),
    a == null ? void 0 : a.map((d) => /* @__PURE__ */ H("div", { className: "absolute pointer-events-none z-40", style: { zIndex: t.length + 4, left: (d.x - r.x) * r.z, top: (d.y - r.y) * r.z, transform: "translate(-2px, -2px)" }, children: [
      /* @__PURE__ */ M("svg", { width: "20", height: "24", viewBox: "0 0 20 24", children: /* @__PURE__ */ M("path", { d: "M 1 1 L 1 18 L 6 13 L 9 20 L 12 19 L 9 12 L 15 12 Z", fill: d.color, stroke: st.white, strokeWidth: "1.5", strokeLinejoin: "round" }) }),
      /* @__PURE__ */ M("div", { className: "mt-1 px-1.5 py-0.5 rounded text-[11px] font-medium text-white whitespace-nowrap", style: { background: d.color }, children: d.name })
    ] }, d.id))
  ] });
}
function Pl(t, e, n, r, o) {
  var C;
  const i = gt(null), [a, s] = xt({ width: 380, height: 260 });
  ge(() => {
    const $ = i.current;
    if (!$) return;
    const w = () => {
      const N = Math.max(1, Math.ceil($.getBoundingClientRect().width)), I = Math.max(1, Math.ceil($.getBoundingClientRect().height));
      s((D) => D.width === N && D.height === I ? D : { width: N, height: I });
    };
    if (w(), typeof ResizeObserver > "u") return;
    const X = new ResizeObserver(w);
    return X.observe($), () => X.disconnect();
  }, [t, n, e]);
  const p = a.width, m = a.height, c = e.reduce(($, w) => {
    const X = Et(w);
    return {
      minX: Math.min($.minX, X.minX),
      minY: Math.min($.minY, X.minY),
      maxX: Math.max($.maxX, X.maxX),
      maxY: Math.max($.maxY, X.maxY)
    };
  }, Et(t)), y = (c.minX - r.x) * r.z, u = (c.minY - r.y) * r.z, v = (c.maxX - r.x) * r.z, x = (c.maxY - r.y) * r.z, b = Math.max(8, o.width - p - 8), f = Math.max(8, o.height - m - 8), h = ($, w) => ({ left: Math.min(Math.max(8, $), b), top: Math.min(Math.max(8, w), f) }), l = [
    h((y + v) / 2 - p / 2, u - m - 12),
    h((y + v) / 2 - p / 2, x + 12),
    h((o.width - p) / 2, 12),
    h(y - p - 12, u + (x - u - m) / 2),
    h(v + 12, u + (x - u - m) / 2)
  ], g = n.map(($) => {
    const w = Et($);
    return { left: (w.minX - r.x) * r.z, top: (w.minY - r.y) * r.z, right: (w.maxX - r.x) * r.z, bottom: (w.maxY - r.y) * r.z };
  });
  if (t.type === "arrow") {
    const $ = ve(t, new Map(n.map((I) => [I.id, I])), n), w = $.routing === "orthogonal" && $.pathPoints ? ho($.pathPoints) : { x: ($.start.x + $.end.x) / 2, y: ($.start.y + $.end.y) / 2 }, X = 180 * r.z, N = 36 * r.z;
    g.push({
      left: (w.x - r.x) * r.z - X / 2,
      top: (w.y - r.y) * r.z - N / 2,
      right: (w.x - r.x) * r.z + X / 2,
      bottom: (w.y - r.y) * r.z + N / 2
    });
  }
  const d = l[0], S = ($, w) => {
    const X = Math.max(0, Math.min($.left + p, w.right) - Math.max($.left, w.left)), N = Math.max(0, Math.min($.top + m, w.bottom) - Math.max($.top, w.top));
    return X * N;
  }, k = ((C = l.map(($) => ({
    candidate: $,
    overlap: g.reduce((w, X) => w + S($, X), 0),
    distance: Math.hypot($.left - d.left, $.top - d.top)
  })).sort(($, w) => $.overlap - w.overlap || $.distance - w.distance)[0]) == null ? void 0 : C.candidate) ?? d;
  return { inspectorRef: i, position: k };
}
function xo(t) {
  var e;
  return t.type === "card" && ((e = t.category) == null ? void 0 : e.toLowerCase()) === "diagram";
}
function El(t) {
  const e = t.type === "image" ? [] : ["color"];
  return t.type === "arrow" ? e.push("arrow") : t.type !== "image" && t.type !== "draw" && e.push("text"), e.push("arrange"), xo(t) && e.push("diagram"), e;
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
function ar(t) {
  return Math.round(rn(t, 0, 255)).toString(16).padStart(2, "0");
}
function Tl(t) {
  const e = t.trim().endsWith("%"), n = Number.parseFloat(t);
  return Number.isFinite(n) ? e ? n * 2.55 : n : 0;
}
function Tn(t) {
  var i, a;
  const e = t.trim().toLowerCase(), n = (i = e.match(/^#([0-9a-f]{3,8})$/i)) == null ? void 0 : i[1];
  if (n)
    return n.length === 3 || n.length === 4 ? `#${n.slice(0, 3).split("").map((s) => `${s}${s}`).join("")}` : `#${n.slice(0, 6)}`;
  const r = (a = e.match(/^rgba?\(([^)]+)\)$/)) == null ? void 0 : a[1];
  if (r) {
    const s = r.split(/[,/\s]+/).filter(Boolean).slice(0, 3).map(Tl);
    if (s.length === 3) return `#${s.map(ar).join("")}`;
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
function ci(t) {
  const e = Tn(t).slice(1), n = Number.parseInt(e.slice(0, 2), 16) / 255, r = Number.parseInt(e.slice(2, 4), 16) / 255, o = Number.parseInt(e.slice(4, 6), 16) / 255, i = Math.max(n, r, o), a = Math.min(n, r, o), s = i - a;
  let p = 0;
  return s !== 0 && (i === n ? p = 60 * ((r - o) / s % 6) : i === r ? p = 60 * ((o - n) / s + 2) : p = 60 * ((n - r) / s + 4)), p < 0 && (p += 360), { hue: p, saturation: i === 0 ? 0 : s / i, value: i };
}
function li({ hue: t, saturation: e, value: n }) {
  const r = (t % 360 + 360) % 360, o = n * e, i = o * (1 - Math.abs(r / 60 % 2 - 1)), a = n - o;
  let s = 0, p = 0, m = 0;
  return r < 60 ? [s, p, m] = [o, i, 0] : r < 120 ? [s, p, m] = [i, o, 0] : r < 180 ? [s, p, m] = [0, o, i] : r < 240 ? [s, p, m] = [0, i, o] : r < 300 ? [s, p, m] = [i, 0, o] : [s, p, m] = [o, 0, i], `#${ar((s + a) * 255)}${ar((p + a) * 255)}${ar((m + a) * 255)}`;
}
function Dl(t, e) {
  return Math.abs(t.hue - e.hue) < 0.01 && Math.abs(t.saturation - e.saturation) < 1e-3 && Math.abs(t.value - e.value) < 1e-3;
}
function Ia({ value: t, onChange: e }) {
  const [n, r] = xt(() => ci(t)), o = gt(null), i = gt(null), a = gt(null);
  Wt(() => {
    const l = ci(t);
    r((g) => Dl(g, l) ? g : l);
  }, [t]);
  const s = (l) => {
    r(l), e(li(l));
  }, p = (l) => {
    var C;
    const g = (C = o.current) == null ? void 0 : C.getBoundingClientRect();
    if (!g) return;
    const d = l.clientX - (g.left + g.width / 2), S = l.clientY - (g.top + g.height / 2), k = Math.atan2(S, d) * 180 / Math.PI + 90;
    s({ ...n, hue: (k + 360) % 360 });
  }, m = (l) => {
    var d;
    const g = (d = i.current) == null ? void 0 : d.getBoundingClientRect();
    g && s({
      ...n,
      saturation: rn((l.clientX - g.left) / g.width, 0, 1),
      value: rn(1 - (l.clientY - g.top) / g.height, 0, 1)
    });
  }, c = (l, g) => {
    var d, S;
    g.button !== 0 && g.pointerType !== "touch" || (g.preventDefault(), g.stopPropagation(), a.current = l, (S = (d = g.currentTarget).setPointerCapture) == null || S.call(d, g.pointerId), l === "hue" ? p(g) : m(g));
  }, y = (l) => {
    a.current && (l.preventDefault(), a.current === "hue" ? p(l) : m(l));
  }, u = (l) => {
    var g, d;
    a.current = null;
    try {
      (d = (g = l.currentTarget).releasePointerCapture) == null || d.call(g, l.pointerId);
    } catch {
      return;
    }
  }, v = (n.hue - 90) * Math.PI / 180, x = 53, b = {
    left: 66 + Math.cos(v) * x,
    top: 66 + Math.sin(v) * x
  }, f = li({ hue: n.hue, saturation: 1, value: 1 }), h = (l) => s({ ...n, hue: (n.hue + l + 360) % 360 });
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
        onPointerDown: (l) => c("hue", l),
        onPointerMove: y,
        onPointerUp: u,
        onKeyDown: (l) => {
          (l.key === "ArrowLeft" || l.key === "ArrowDown") && (l.preventDefault(), h(-1)), (l.key === "ArrowRight" || l.key === "ArrowUp") && (l.preventDefault(), h(1));
        },
        children: [
          /* @__PURE__ */ M("div", { className: "canvas-color-wheel-core", style: { background: t } }),
          /* @__PURE__ */ M("span", { className: "canvas-color-wheel-hue-marker", style: { left: b.left, top: b.top } })
        ]
      }
    ),
    /* @__PURE__ */ M(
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
        style: { backgroundColor: f },
        onPointerDown: (l) => c("sv", l),
        onPointerMove: y,
        onPointerUp: u,
        onKeyDown: (l) => {
          const g = l.shiftKey ? 0.1 : 0.02;
          l.key === "ArrowLeft" && (l.preventDefault(), s({ ...n, saturation: rn(n.saturation - g, 0, 1) })), l.key === "ArrowRight" && (l.preventDefault(), s({ ...n, saturation: rn(n.saturation + g, 0, 1) })), l.key === "ArrowDown" && (l.preventDefault(), s({ ...n, value: rn(n.value - g, 0, 1) })), l.key === "ArrowUp" && (l.preventDefault(), s({ ...n, value: rn(n.value + g, 0, 1) }));
        },
        children: /* @__PURE__ */ M("span", { className: "canvas-color-wheel-sv-marker", style: { left: `${n.saturation * 100}%`, top: `${(1 - n.value) * 100}%` } })
      }
    ),
    /* @__PURE__ */ H("div", { className: "canvas-color-wheel-value", "aria-live": "polite", children: [
      /* @__PURE__ */ M("span", { className: "canvas-color-wheel-preview", style: { background: t }, "aria-hidden": "true" }),
      /* @__PURE__ */ M("span", { children: Tn(t).toUpperCase() })
    ] })
  ] });
}
function Fl({ s: t, isDarkMode: e, editing: n, installedFontFamilies: r, patchSelected: o, applyFormat: i, applyList: a, applyCustomFontFamily: s }) {
  const p = se(t), m = e ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100";
  return /* @__PURE__ */ H(Bt, { children: [
    "      ",
    /* @__PURE__ */ H("div", { className: "flex flex-wrap items-center gap-2 pointer-events-none", children: [
      /* @__PURE__ */ M("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "텍스트" }),
      /* @__PURE__ */ H("label", { title: "글씨 색", className: "pointer-events-auto w-8 h-8 rounded-lg border relative overflow-hidden cursor-pointer flex items-center justify-center text-[11px] font-bold shadow-sm", style: { background: Ae(t), color: st.white, mixBlendMode: "normal" }, children: [
        /* @__PURE__ */ M("span", { "aria-hidden": "true", children: "A" }),
        /* @__PURE__ */ M("input", { "data-canvas-control": "text-color", type: "color", "aria-label": "글씨 색", value: t.textColor ?? Ae(t), onChange: (c) => o({ textColor: c.target.value }), className: "absolute inset-0 opacity-0 cursor-pointer" })
      ] }),
      /* @__PURE__ */ H("div", { className: `pointer-events-none flex items-center gap-0.5 px-1 rounded-lg border ${e ? "border-slate-700 bg-slate-950/60" : "border-slate-200 bg-slate-50"}`, children: [
        /* @__PURE__ */ M("span", { className: "px-1 text-[10px] font-medium opacity-60", children: "크기" }),
        /* @__PURE__ */ M("button", { type: "button", title: "글씨 작게", "aria-label": "글씨 작게", onClick: () => o({ fontSize: Math.max(8, p - 2) }), className: `pointer-events-auto w-7 h-7 rounded-md flex items-center justify-center ${m}`, children: /* @__PURE__ */ M(_i, { className: "w-3.5 h-3.5" }) }),
        /* @__PURE__ */ M("span", { className: "pointer-events-none w-8 text-center text-xs font-semibold tabular-nums", children: p }),
        /* @__PURE__ */ M("button", { type: "button", title: "글씨 크게", "aria-label": "글씨 크게", onClick: () => o({ fontSize: Math.min(96, p + 2) }), className: `pointer-events-auto w-7 h-7 rounded-md flex items-center justify-center ${m}`, children: /* @__PURE__ */ M(Ai, { className: "w-3.5 h-3.5" }) })
      ] }),
      /* @__PURE__ */ H("label", { className: `pointer-events-auto relative flex items-center h-8 rounded-lg border ${e ? "bg-slate-950 border-slate-700" : "bg-white border-slate-200"}`, children: [
        /* @__PURE__ */ M("select", { title: "글꼴", "aria-label": "글꼴", value: t.fontFamily ?? "sans", onChange: (c) => {
          const y = kl(c.target.value);
          o(y === "custom" ? { fontFamily: "custom", customFontFamily: t.customFontFamily } : { fontFamily: y, customFontFamily: void 0 });
        }, className: `h-full min-w-20 appearance-none bg-transparent rounded-lg text-xs font-medium pl-2 pr-7 outline-none ${e ? "text-slate-200" : "text-slate-700"}`, children: pl.map((c) => /* @__PURE__ */ M("option", { value: c, className: e ? "bg-slate-900 text-slate-200" : "bg-white text-slate-800", children: Ce[c].label }, c)) }),
        /* @__PURE__ */ M(Es, { className: "pointer-events-none absolute right-1.5 w-3.5 h-3.5 opacity-60" })
      ] }),
      t.fontFamily === "custom" && /* @__PURE__ */ H(Bt, { children: [
        /* @__PURE__ */ M("input", { type: "text", list: `canvas-font-families-${t.id}`, title: "폰트 직접입력", "aria-label": "폰트 직접입력", defaultValue: t.customFontFamily ?? "", onBlur: (c) => s(c.target.value), onChange: (c) => c.currentTarget.value && s(c.currentTarget.value), onKeyDown: (c) => {
          c.key === "Enter" && (c.preventDefault(), s(c.currentTarget.value));
        }, onDoubleClick: (c) => c.stopPropagation(), onPointerDown: (c) => c.stopPropagation(), placeholder: "Noto Sans KR", className: `pointer-events-auto h-8 w-44 rounded-lg border px-2 text-xs ${e ? "bg-slate-950 border-slate-700" : "bg-white border-slate-200"}` }),
        /* @__PURE__ */ M("datalist", { id: `canvas-font-families-${t.id}`, children: r.map((c) => /* @__PURE__ */ M("option", { value: c }, c)) })
      ] })
    ] }),
    /* @__PURE__ */ H("div", { className: `flex flex-wrap items-center gap-2 pt-1.5 border-t pointer-events-none ${e ? "border-slate-700" : "border-slate-100"}`, children: [
      /* @__PURE__ */ M("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "문단" }),
      /* @__PURE__ */ M("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [["left", Wi, "왼쪽 정렬"], ["center", Hi, "가운데 정렬"], ["right", Ki, "오른쪽 정렬"]].map(([c, y, u]) => /* @__PURE__ */ M("button", { type: "button", "aria-label": u, title: u, onClick: () => o({ textAlign: c }), className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${ae(t) === c ? "bg-blue-600 text-white shadow-sm" : m}`, children: /* @__PURE__ */ M(y, { className: "w-4 h-4" }) }, c)) }),
      n && /* @__PURE__ */ H(Bt, { children: [
        /* @__PURE__ */ M("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "목록" }),
        /* @__PURE__ */ M("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [["bullet", Ls, "글머리표 목록"], ["dash", null, "대시 목록"], ["number", Ts, "번호 목록"]].map(([c, y, u]) => /* @__PURE__ */ M("button", { type: "button", onClick: () => a(c), "aria-label": u, title: u, className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${m}`, children: y ? /* @__PURE__ */ M(y, { className: "w-4 h-4" }) : /* @__PURE__ */ M("span", { className: "text-base leading-none", children: "–" }) }, c)) }),
        /* @__PURE__ */ M("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [{ cmd: "bold", Icon: Ds, label: "굵게" }, { cmd: "italic", Icon: Fs, label: "기울임" }, { cmd: "underline", Icon: Os, label: "밑줄" }].map(({ cmd: c, Icon: y, label: u }) => /* @__PURE__ */ M("button", { type: "button", onClick: () => i(c), "aria-label": u, title: u, className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${m}`, children: /* @__PURE__ */ M(y, { className: "w-4 h-4" }) }, c)) })
      ] })
    ] })
  ] });
}
const Ol = [2, 4, 6, 8], ui = Math.PI / 12;
function _l(t) {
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
      return Xa(t);
  }
}
function di(t) {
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
      return Xa(t);
  }
}
function Xa(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function Ar(t) {
  return t.type === "note" || t.type === "card" || t.type === "rect" || t.type === "ellipse" || t.type === "triangle" || t.type === "diamond" || t.type === "hexagon" || t.type === "star";
}
function hi(t) {
  return t.type === "draw" || t.type === "arrow" || t.type === "frame" || t.type === "rect" || t.type === "ellipse" || t.type === "triangle" || t.type === "diamond" || t.type === "hexagon" || t.type === "star";
}
function Al({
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
  setShowPalette: c,
  setActiveColor: y,
  patchSelected: u,
  applyFormat: v,
  applyList: x,
  applyCustomFontFamily: b,
  onClose: f
}) {
  var B;
  const h = a ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100", l = e.length > 1, g = e.some((A) => !!A.groupId), d = t.type === "draw", S = d || hi(t) && !Ar(t) ? "stroke" : Ar(t) ? "fill" : "text", [k, C] = xt(S), [$, w] = xt("");
  ge(() => C(S), [S, t.id]);
  const X = k === "text" ? Ae(t) : k === "stroke" ? t.strokeColor ?? (t.color ? Lt[t.color].border : st.ink) : wn(t);
  ge(() => w(Tn(X).toUpperCase()), [X]);
  const N = Tn(X), I = (A) => {
    u(d || k === "stroke" ? { strokeColor: A } : k === "text" ? { textColor: A } : { fillColor: A });
  }, D = (A) => {
    y(A), u(d || k === "stroke" ? { color: A, strokeColor: void 0 } : k === "text" ? { textColor: Lt[A].text } : { color: A, fillColor: void 0 }), c(!1);
  }, { inspectorRef: O, position: F } = Pl(t, e, r, o, i), _ = e.every(_l), et = new Set(e.map(di)).size === 1 ? di(t) : void 0, wt = El(t), Mt = t.type === "image" ? "arrange" : t.type === "arrow" ? "arrow" : wt[0] ?? "color", [vt, at] = xt(Mt);
  ge(() => {
    wt.includes(vt) || at(Mt);
  }, [Mt, wt, vt]);
  const ht = t.type === "arrow" && !!((B = t.orthogonalWaypoints) != null && B.length), kt = t.type === "arrow" ? t.arrowStart ?? "none" : "none", $t = t.type === "arrow" ? t.arrowEnd ?? "arrow" : "arrow", K = (A, Q, Ft, Y, R = Y) => /* @__PURE__ */ M("button", { type: "button", title: Y, "aria-label": R, onClick: Ft, className: `h-7 min-w-9 px-2 rounded text-[11px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 ${Q ? "bg-blue-600 text-white" : h}`, children: A }), U = (A, Q = "") => /* @__PURE__ */ M("span", { className: `px-1 text-[10px] font-semibold tracking-wide opacity-60 ${Q}`, children: A }), j = (A, Q, Ft, Y, R = !1) => /* @__PURE__ */ M(
    "button",
    {
      type: "button",
      title: Q,
      "aria-label": Q,
      disabled: !Y,
      onClick: Ft,
      className: `w-8 h-8 rounded-lg flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default ${R ? "text-rose-500 hover:bg-rose-500/10" : h}`,
      children: /* @__PURE__ */ M(A, { className: "w-4 h-4" })
    }
  ), V = { color: "색상", text: "텍스트", arrow: "선", arrange: "정렬", diagram: "Diagram" };
  return /* @__PURE__ */ H("div", { ref: O, "data-canvas-inspector": d ? "draw" : "text", className: `absolute z-40 pointer-events-auto flex flex-col gap-1.5 p-2 rounded-xl border shadow-xl backdrop-blur-sm max-w-[calc(100vw-2rem)] ${a ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-200 text-slate-700"}`, style: { left: F.left, top: F.top }, onPointerDown: (A) => {
    A.stopPropagation();
    const Q = A.target instanceof Element ? A.target : null;
    Q != null && Q.closest("input, select, textarea") || A.preventDefault();
  }, onClick: (A) => A.stopPropagation(), children: [
    l ? /* @__PURE__ */ H("div", { className: "flex items-center gap-1 px-1 text-[11px] font-semibold opacity-70", children: [
      /* @__PURE__ */ H("span", { className: "flex-1", children: [
        e.length,
        "개 선택됨"
      ] }),
      f && /* @__PURE__ */ M("button", { type: "button", title: "설정 닫기", "aria-label": "설정 닫기", onClick: f, className: `w-10 h-10 rounded-lg flex items-center justify-center ${h}`, children: "×" })
    ] }) : /* @__PURE__ */ H("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ M("div", { className: "flex flex-wrap items-center gap-1 pointer-events-auto flex-1", role: "tablist", "aria-label": "선택 개체 도구 그룹", children: wt.map((A) => /* @__PURE__ */ M("button", { type: "button", role: "tab", "aria-selected": vt === A, onClick: () => at(A), className: `h-7 px-2.5 rounded-lg text-[11px] font-semibold transition-colors ${vt === A ? "bg-blue-600 text-white" : h}`, children: V[A] }, A)) }),
      f && /* @__PURE__ */ M("button", { type: "button", title: "설정 닫기", "aria-label": "설정 닫기", onClick: f, className: `w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${h}`, children: "×" })
    ] }),
    /* @__PURE__ */ H("div", { className: "relative flex items-center gap-1.5 pointer-events-none", style: { display: l || vt === "color" ? void 0 : "none" }, children: [
      /* @__PURE__ */ M("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: d ? "그리기" : "색상" }),
      /* @__PURE__ */ M("button", { type: "button", title: d ? "그리기 무지개 컬러휠" : "무지개 컬러휠", "aria-label": d ? "그리기 무지개 컬러휠" : "무지개 컬러휠", onClick: () => c((A) => !A), className: `pointer-events-auto w-8 h-8 rounded-lg border flex items-center justify-center transition-colors ${a ? "border-slate-700 hover:bg-slate-800" : "border-slate-200 hover:bg-slate-50"}`, children: /* @__PURE__ */ M("span", { className: "canvas-color-wheel-trigger", "aria-hidden": "true", children: /* @__PURE__ */ M("span", { className: "canvas-color-wheel-trigger-dot", style: { background: N } }) }) }),
      p && /* @__PURE__ */ H("div", { "data-canvas-color-popover": !0, className: `pointer-events-auto absolute left-0 top-10 z-50 flex flex-col gap-2 p-2.5 rounded-xl border shadow-xl ${a ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`, children: [
        !d && /* @__PURE__ */ H("div", { className: "canvas-color-targets", role: "tablist", "aria-label": "세부 색상 대상", children: [
          Ar(t) && /* @__PURE__ */ M("button", { type: "button", role: "tab", "aria-selected": k === "fill", onClick: () => C("fill"), className: k === "fill" ? "is-active" : "", children: "배경" }),
          hi(t) && /* @__PURE__ */ M("button", { type: "button", role: "tab", "aria-selected": k === "stroke", onClick: () => C("stroke"), className: k === "stroke" ? "is-active" : "", children: "선" }),
          /* @__PURE__ */ M("button", { type: "button", role: "tab", "aria-selected": k === "text", onClick: () => C("text"), className: k === "text" ? "is-active" : "", children: "글씨" })
        ] }),
        /* @__PURE__ */ M("div", { className: "canvas-color-presets", "aria-label": "기본 색상", children: xr.map((A) => /* @__PURE__ */ M("button", { type: "button", title: Lt[A].label, "aria-label": `색 ${Lt[A].label}`, onClick: () => D(A), className: "canvas-color-preset", style: { background: Lt[A].bg, borderColor: Lt[A].border, outline: t.color === A && !t.fillColor && !t.strokeColor ? `2px solid ${st.blue}` : void 0, outlineOffset: 1 } }, A)) }),
        /* @__PURE__ */ M(Ia, { value: X, onChange: I }),
        /* @__PURE__ */ H("label", { className: "canvas-color-hex", children: [
          /* @__PURE__ */ M("span", { children: "#" }),
          /* @__PURE__ */ M(
            "input",
            {
              "data-canvas-control": "color-hex",
              type: "text",
              inputMode: "text",
              "aria-label": "HEX 색상",
              value: $.replace(/^#/, ""),
              onChange: (A) => {
                const Q = A.currentTarget.value.replace(/[^0-9a-f]/gi, "").slice(0, 6);
                w(`#${Q}`.toUpperCase()), Q.length === 6 && I(`#${Q}`);
              },
              onBlur: () => w(Tn(X).toUpperCase()),
              onPointerDown: (A) => A.stopPropagation(),
              className: "canvas-color-hex-input"
            }
          )
        ] })
      ] })
    ] }),
    !l && vt !== "color" && !d && /* @__PURE__ */ H(Bt, { children: [
      vt === "text" && /* @__PURE__ */ M(Fl, { s: t, isDarkMode: a, editing: s, installedFontFamilies: m, patchSelected: u, applyFormat: v, applyList: x, applyCustomFontFamily: b }),
      (vt === "arrange" && t.type === "card" || vt === "arrow" && t.type === "arrow") && /* @__PURE__ */ H("div", { className: `flex flex-wrap items-center gap-2 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
        t.type === "card" && /* @__PURE__ */ H(Bt, { children: [
          /* @__PURE__ */ M("div", { className: `w-px h-6 ${a ? "bg-slate-700" : "bg-slate-200"}` }),
          /* @__PURE__ */ M("input", { type: "text", title: "카드 Type", "aria-label": "카드 Type", value: t.category ?? "", placeholder: "TYPE", onPointerDown: (A) => A.stopPropagation(), onChange: (A) => u({ category: A.target.value.toUpperCase() }), className: `h-7 w-24 rounded text-[11px] px-1.5 border uppercase ${a ? "bg-slate-950 border-slate-700 text-slate-200" : "bg-white border-slate-200 text-slate-700"}` })
        ] }),
        t.type === "arrow" && /* @__PURE__ */ H("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ H("div", { className: "flex items-center gap-1", children: [
            U("경로"),
            K("직선", (t.routing ?? "straight") === "straight", () => u({ routing: "straight", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직선"),
            K("직각", t.routing === "orthogonal", () => u({ routing: "orthogonal", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직각: 자동으로 장애물 회피"),
            K("곡선", (t.routing ?? "") === "curved", () => u({ routing: "curved", bend: t.bend || 60, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "곡선"),
            ht && K("자동", !1, () => u({ routing: "orthogonal", orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직각 경로를 자동으로 다시 계산")
          ] }),
          /* @__PURE__ */ H("div", { className: "flex items-center gap-1", children: [
            U("선"),
            K("—", (t.strokeStyle ?? "solid") === "solid", () => u({ strokeStyle: "solid" }), "실선"),
            K("- -", t.strokeStyle === "dashed", () => u({ strokeStyle: "dashed" }), "파선"),
            K("···", t.strokeStyle === "dotted", () => u({ strokeStyle: "dotted" }), "점선")
          ] }),
          /* @__PURE__ */ H("div", { className: "flex items-center gap-1", children: [
            U("시작"),
            K(kt === "none" ? "○" : kt === "dot" ? "●" : "◀", kt !== "none", () => u({ arrowStart: kt === "none" ? "arrow" : kt === "arrow" ? "dot" : "none" }), "시작점 표식", `시작점 표식: ${kt === "none" ? "없음" : kt === "dot" ? "점" : "화살표"}`)
          ] }),
          /* @__PURE__ */ H("div", { className: "flex items-center gap-1", children: [
            U("끝"),
            K($t === "none" ? "○" : $t === "dot" ? "●" : "▶", $t !== "none", () => u({ arrowEnd: $t === "arrow" ? "dot" : $t === "dot" ? "none" : "arrow" }), "끝점 표식", `끝점 표식: ${$t === "none" ? "없음" : $t === "dot" ? "점" : "화살표"}`)
          ] })
        ] })
      ] }),
      vt === "diagram" && /* @__PURE__ */ M("div", { className: `pt-1.5 border-t text-[11px] opacity-70 ${a ? "border-slate-700" : "border-slate-100"}`, children: "Mermaid 소스는 오른쪽 Diagram 편집기에서 수정할 수 있습니다." })
    ] }),
    (l || vt === "arrange") && /* @__PURE__ */ H("div", { className: "flex flex-wrap items-center gap-1 pointer-events-auto", children: [
      j(Ws, "맨 앞으로", () => n.reorderSelected("front"), !0),
      j(Ui, "앞으로", () => n.reorderSelected("forward"), !0),
      j(Gi, "뒤로", () => n.reorderSelected("backward"), !0),
      j(Hs, "맨 뒤로", () => n.reorderSelected("back"), !0)
    ] }),
    _ && (l || vt === "color" || vt === "arrow") && /* @__PURE__ */ H("div", { className: `flex flex-wrap items-center gap-1 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
      U("굵기"),
      Ol.map((A) => /* @__PURE__ */ M(tt.Fragment, { children: K(String(A), et === A, () => u({ strokeWidth: A }), `굵기 ${A}`) }, A))
    ] }),
    /* @__PURE__ */ H("div", { className: `canvas-selection-actions flex flex-wrap items-center gap-1 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
      U("선택", "canvas-selection-label"),
      /* @__PURE__ */ H("div", { className: "canvas-selection-action-buttons flex flex-wrap items-center gap-1 pointer-events-auto", children: [
        j(Bi, "그룹 (Ctrl+G)", n.group, l),
        j(_s, "그룹 해제 (Ctrl+Shift+G)", n.ungroup, g),
        j(As, "복사 (Ctrl+C)", n.copySelected, !0),
        j(Ks, "붙여넣기 (Ctrl+V)", () => {
          n.pasteClipboard();
        }, !0),
        j(qr, "복제", n.duplicateSelected, !0),
        j(ji, "잠금/잠금 해제 (⇧⌘L)", n.toggleLocked, !0),
        j(Bs, "왼쪽으로 15도 회전", () => n.rotateSelected(-ui), !0),
        j(Vi, "오른쪽으로 15도 회전", () => n.rotateSelected(ui), !0),
        j(js, "회전 초기화", () => n.rotateSelected(0), !0),
        j(Ri, "삭제 (Delete)", n.deleteSelected, !0, !0)
      ] })
    ] })
  ] });
}
const fi = [2, 4, 6, 8], Wl = ["small", "medium", "large"], pi = { small: "작게", medium: "보통", large: "크게" }, tr = 28, ie = 36, Hl = [
  { tool: "draw", label: "펜", Icon: qi },
  { tool: "highlighter", label: "형광펜", Icon: Zi },
  { tool: "eraser", label: "지우개", Icon: Us },
  { tool: "lasso", label: "올가미 선택", Icon: Gs }
], Kl = [
  { key: "raw", label: "필압 펜", tool: "draw", inkStyle: "raw", Icon: qi },
  { key: "smoothed", label: "매끈한 펜", tool: "draw", inkStyle: "smoothed", Icon: qs },
  { key: "highlighter", label: "형광펜", tool: "highlighter", inkStyle: null, Icon: Zi }
], za = "chois_canvas_strip_layout", mi = { orientation: "horizontal", position: null };
function Bl() {
  try {
    const t = typeof window > "u" ? null : window.localStorage.getItem(za);
    if (!t) return mi;
    const e = JSON.parse(t), n = e.orientation === "vertical" ? "vertical" : "horizontal", r = e.position && Number.isFinite(e.position.x) && Number.isFinite(e.position.y) ? { x: e.position.x, y: e.position.y } : null;
    return { orientation: n, position: r };
  } catch {
    return mi;
  }
}
function xi(t) {
  try {
    typeof window < "u" && window.localStorage.setItem(za, JSON.stringify(t));
  } catch {
  }
}
function Wr(t, e, n) {
  return {
    x: Math.round(Math.min(Math.max(8, t.x), Math.max(8, n.width - e.width - 8))),
    y: Math.round(Math.min(Math.max(8, t.y), Math.max(8, n.height - e.height - 8)))
  };
}
function jl(t) {
  return t === "draw" || t === "highlighter" || t === "eraser" || t === "lasso";
}
function oo(t, e) {
  return { boxShadow: `0 0 0 2px ${e ? "#0f172a" : "#ffffff"}, 0 0 0 4px ${t}` };
}
function Rl({
  tool: t,
  activeColor: e,
  customColor: n,
  onSelectCustomColor: r,
  drawStrokeWidth: o,
  drawInkStyle: i,
  objectSnapEnabled: a,
  onSelectInkStyle: s,
  onSelectObjectSnap: p,
  openPanel: m,
  onOpenPanelChange: c,
  isDarkMode: y,
  onSelectColor: u,
  onSelectStrokeWidth: v,
  onSelectTool: x,
  eraserSettings: b,
  onSelectEraserSettings: f,
  holdToShape: h,
  onSelectHoldToShape: l,
  fastPenInput: g,
  onSelectFastPenInput: d
}) {
  const [S, k] = xt(null), C = m ?? S, $ = (L) => {
    c ? c(L) : k(L);
  }, [w, X] = xt(Bl), N = gt(null), I = gt(null), D = gt(null), O = jl(t), F = w.orientation === "vertical", _ = (L) => {
    X(L), xi(L);
  }, z = () => {
    const L = N.current, T = (L == null ? void 0 : L.offsetParent) ?? (L == null ? void 0 : L.parentElement);
    return !L || !T ? null : { wrapper: L.getBoundingClientRect(), container: T.getBoundingClientRect() };
  };
  ge(() => {
    if (!O || !w.position) return;
    const L = z();
    if (!L || L.container.width === 0) return;
    const T = Wr(w.position, L.wrapper, L.container);
    (T.x !== w.position.x || T.y !== w.position.y) && _({ ...w, position: T });
  });
  const et = (L) => {
    const T = z();
    if (T) {
      L.preventDefault(), D.current = {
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
  }, wt = (L) => {
    const T = D.current;
    if (!T || T.pointerId !== L.pointerId) return;
    const ut = z();
    if (!ut) return;
    const ot = Wr(
      { x: T.originX + L.clientX - T.startX, y: T.originY + L.clientY - T.startY },
      ut.wrapper,
      ut.container
    );
    X((It) => ({ ...It, position: ot }));
  }, Mt = (L) => {
    !D.current || D.current.pointerId !== L.pointerId || (D.current = null, X((T) => (xi(T), T)));
  }, vt = (L) => {
    const T = L.shiftKey ? 64 : 16, ut = { ArrowLeft: [-T, 0], ArrowRight: [T, 0], ArrowUp: [0, -T], ArrowDown: [0, T] }[L.key];
    if (L.key === "Home") {
      L.preventDefault(), _({ ...w, position: null });
      return;
    }
    if (!ut) return;
    const ot = z();
    if (!ot) return;
    L.preventDefault();
    const It = w.position ?? { x: ot.wrapper.left - ot.container.left, y: ot.wrapper.top - ot.container.top };
    _({ ...w, position: Wr({ x: It.x + ut[0], y: It.y + ut[1] }, ot.wrapper, ot.container) });
  }, at = gt(null), ht = O && (t === "draw" || t === "highlighter") && C === "settings";
  if (ge(() => {
    var L;
    ht && ((L = at.current) == null || L.focus());
  }, [ht]), !O) return null;
  const kt = w.position ? w.position.x > (typeof window > "u" ? 0 : window.innerWidth / 2) : !0, $t = t === "draw" || t === "highlighter", K = t === "eraser", U = n ?? Lt[e].border, j = t === "highlighter", V = $t ? C : null, B = (L) => $(C === L ? null : L), A = (L) => {
    var T;
    L.key === "Escape" && (L.stopPropagation(), $(null), (T = I.current) == null || T.focus());
  }, Q = V !== "settings" ? null : (() => {
    const L = o, T = t === "highlighter" ? "highlighter" : "pen", ut = [];
    for (let It = 12; It <= 208; It += 6) ut.push([It, 28 + Math.sin((It - 12) / 36) * 11]);
    const ot = i === "raw";
    return {
      d: ot ? pa(ut) : to(ut, L, T),
      filled: !ot,
      width: T === "highlighter" ? L * 2.5 : L,
      opacity: T === "highlighter" ? 0.35 : 1,
      color: U
    };
  })(), Ft = y ? "bg-slate-900/90 border-slate-700 text-slate-200 shadow-slate-950/40" : "bg-white/90 border-slate-200 text-slate-700 shadow-slate-300/40", Y = y ? "hover:bg-slate-800 text-slate-300" : "hover:bg-slate-100 text-slate-700", R = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500", q = /* @__PURE__ */ M(
    "span",
    {
      "aria-hidden": "true",
      style: { width: F ? 24 : 1, height: F ? 1 : 24, flex: "none", alignSelf: "center", background: y ? "#334155" : "#e2e8f0" }
    }
  ), nt = (L, T, ut = 0) => F ? { display: "grid", gridTemplateColumns: `repeat(${T}, auto)`, gap: L, padding: ut, justifyContent: "center", flex: "none" } : { display: "flex", alignItems: "center", gap: L, padding: ut, flex: "none" }, rt = { background: "#2563eb", color: "#ffffff" }, zt = (L, T, ut, ot) => /* @__PURE__ */ M(
    "button",
    {
      type: "button",
      "aria-label": L,
      "aria-pressed": T,
      title: ot,
      onClick: ut,
      className: `rounded-lg px-2 py-1 text-xs font-semibold ${R} ${Y}`,
      style: { minHeight: ie, whiteSpace: "nowrap", flex: "none", ...T ? rt : {} },
      children: L
    },
    L
  ), ft = j ? "형광펜 설정" : K ? "지우개 설정" : t === "lasso" ? "올가미 선택" : "펜 설정";
  return /* @__PURE__ */ H(
    "div",
    {
      ref: N,
      "data-canvas-pen-palette": "true",
      "data-canvas-pen-current-color": U,
      "data-canvas-strip-orientation": w.orientation,
      "data-canvas-strip-moved": w.position ? "true" : void 0,
      className: `absolute z-40 pointer-events-auto${w.position ? "" : " top-4"}`,
      style: w.position ? { left: w.position.x, top: w.position.y, maxWidth: "calc(100% - 16px)", maxHeight: "calc(100% - 16px)", display: "flex", flexDirection: "column" } : F ? { right: 16, maxHeight: "calc(100% - 96px)", display: "flex", flexDirection: "column" } : { left: "50%", transform: "translateX(-50%)", maxWidth: "calc(100% - 32px)", maxHeight: "calc(100% - 96px)", display: "flex", flexDirection: "column" },
      onPointerDown: (L) => L.stopPropagation(),
      onClick: (L) => L.stopPropagation(),
      children: [
        /* @__PURE__ */ H(
          "div",
          {
            role: "toolbar",
            "aria-label": ft,
            "aria-orientation": w.orientation,
            className: `border shadow-xl backdrop-blur-md ${Ft}`,
            style: {
              display: "flex",
              flexDirection: F ? "column" : "row",
              alignItems: "center",
              gap: 8,
              padding: F ? "10px 6px" : "6px 10px",
              borderRadius: F ? 24 : 999,
              overflowX: F ? "hidden" : "auto",
              overflowY: F ? "auto" : "hidden",
              // Shrinkable inside the flex-column wrapper, so a strip longer than
              // the screen scrolls instead of running off it.
              scrollbarWidth: "none",
              boxSizing: "border-box",
              maxWidth: "100%",
              minHeight: 0,
              minWidth: 0
            },
            children: [
              /* @__PURE__ */ M("div", { style: nt(0, 2), children: /* @__PURE__ */ M(
                "button",
                {
                  type: "button",
                  "aria-label": "필기 막대 이동",
                  title: "끌어서 옮기기 · 두 번 누르면 원래 자리 · 방향키로도 이동",
                  "data-canvas-strip-grip": "true",
                  onPointerDown: et,
                  onPointerMove: wt,
                  onPointerUp: Mt,
                  onPointerCancel: Mt,
                  onDoubleClick: () => _({ ...w, position: null }),
                  onKeyDown: vt,
                  className: `rounded-lg flex items-center justify-center ${R} ${Y}`,
                  style: { width: F ? ie : 22, height: F ? 22 : ie, flex: "none", cursor: "grab", touchAction: "none" },
                  children: /* @__PURE__ */ M(Rs, { className: "w-4 h-4", "aria-hidden": "true", style: F ? { transform: "rotate(90deg)" } : void 0 })
                }
              ) }),
              x && /* @__PURE__ */ H(Bt, { children: [
                /* @__PURE__ */ M("div", { role: "radiogroup", "aria-label": "필기 도구", style: nt(2, 2), children: Hl.map(({ tool: L, label: T, Icon: ut }) => {
                  const ot = t === L;
                  return /* @__PURE__ */ M(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": ot,
                      "aria-label": T,
                      title: T,
                      "data-canvas-strip-tool": L,
                      onClick: () => x(L),
                      className: `rounded-lg flex items-center justify-center ${R} ${Y}`,
                      style: { width: ie, height: ie, flex: "none", ...ot ? rt : {} },
                      children: /* @__PURE__ */ M(ut, { className: "w-4 h-4", "aria-hidden": "true" })
                    },
                    L
                  );
                }) }),
                q
              ] }),
              $t && /* @__PURE__ */ H(Bt, { children: [
                /* @__PURE__ */ H("div", { role: "radiogroup", "aria-label": "펜 색상 선택", style: nt(6, 3, 4), children: [
                  xr.map((L) => {
                    const T = Lt[L], ut = !n && e === L;
                    return /* @__PURE__ */ M(
                      "button",
                      {
                        type: "button",
                        role: "radio",
                        "aria-checked": ut,
                        title: `${T.label} 선택`,
                        "aria-label": T.label,
                        onClick: () => u(L),
                        "data-canvas-pen-color": L,
                        "data-selected": ut ? "true" : void 0,
                        className: `rounded-full ${R}`,
                        style: {
                          width: tr,
                          height: tr,
                          flex: "none",
                          backgroundColor: T.border,
                          border: `1px solid ${T.border}`,
                          ...ut ? oo(T.border, y) : {}
                        }
                      },
                      L
                    );
                  }),
                  r && /* @__PURE__ */ M(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": !!n,
                      "aria-expanded": V === "wheel",
                      title: "직접 색상 고르기",
                      "aria-label": "직접 색상",
                      "data-canvas-pen-custom-color": "true",
                      "data-selected": n ? "true" : void 0,
                      onClick: () => B("wheel"),
                      className: `relative rounded-full ${R}`,
                      style: {
                        width: tr,
                        height: tr,
                        flex: "none",
                        background: "conic-gradient(#ef4444, #f59e0b, #eab308, #22c55e, #06b6d4, #3b82f6, #8b5cf6, #ec4899, #ef4444)",
                        ...n ? oo(n, y) : {}
                      },
                      children: n && /* @__PURE__ */ M("span", { className: "absolute rounded-full border-2 border-white", style: { inset: 5, background: n } })
                    }
                  )
                ] }),
                q,
                /* @__PURE__ */ M("div", { role: "group", "aria-label": "두께", style: nt(2, 2), children: fi.map((L) => {
                  const T = o === L;
                  return /* @__PURE__ */ M(
                    "button",
                    {
                      type: "button",
                      title: `두께 ${L}px`,
                      "aria-label": `두께 ${L}px`,
                      "aria-pressed": T,
                      onClick: () => v(L),
                      className: `rounded-lg flex items-center justify-center transition-colors ${R} ${T ? "bg-blue-600 text-white" : Y}`,
                      style: { width: ie, height: ie },
                      children: /* @__PURE__ */ M(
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
                q,
                /* @__PURE__ */ M(
                  "button",
                  {
                    ref: I,
                    type: "button",
                    "aria-label": "펜 도구",
                    "aria-expanded": V === "settings",
                    title: "펜 도구",
                    "data-canvas-pen-settings-toggle": "true",
                    onClick: () => B("settings"),
                    className: `rounded-lg flex items-center justify-center ${R} ${Y}`,
                    style: { width: ie, height: ie, flex: "none", ...V === "settings" ? rt : {} },
                    children: /* @__PURE__ */ M(Vs, { className: "w-4 h-4", "aria-hidden": "true" })
                  }
                )
              ] }),
              K && b && f && /* @__PURE__ */ H(Bt, { children: [
                /* @__PURE__ */ M("div", { role: "radiogroup", "aria-label": "지우개 크기", style: nt(2, 1), children: Wl.map((L) => {
                  const T = b.size === L, ut = Math.round(mo[L] * 0.8);
                  return /* @__PURE__ */ M(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": T,
                      "aria-label": `지우개 ${pi[L]}`,
                      title: `지우개 ${pi[L]}`,
                      onClick: () => f({ size: L }),
                      className: `rounded-lg flex items-center justify-center ${R} ${Y}`,
                      style: { width: ie, height: ie, flex: "none", ...T ? rt : {} },
                      children: /* @__PURE__ */ M("span", { "aria-hidden": "true", style: { width: ut, height: ut, borderRadius: 999, border: "1.5px solid currentColor" } })
                    },
                    L
                  );
                }) }),
                q,
                zt(
                  "손글씨만",
                  b.inkOnly,
                  () => f({ inkOnly: !b.inkOnly }),
                  "켜면 메모지·도형·이미지는 지우지 않고 손글씨만 지웁니다"
                ),
                zt(
                  "획 전체",
                  b.wholeStroke,
                  () => f({ wholeStroke: !b.wholeStroke }),
                  "켜면 닿은 획을 통째로 지웁니다. 끄면 닿은 부분만 지웁니다"
                )
              ] }),
              t === "lasso" && /* @__PURE__ */ M("span", { className: "text-xs font-semibold", style: { whiteSpace: "nowrap", padding: F ? "2px 0" : "0 6px", flex: "none" }, children: "감싸서 선택" }),
              q,
              /* @__PURE__ */ M(
                "button",
                {
                  type: "button",
                  "aria-label": F ? "가로로 놓기" : "세로로 놓기",
                  title: F ? "필기 막대를 가로로" : "필기 막대를 세로로",
                  "data-canvas-strip-orientation-toggle": "true",
                  onClick: () => {
                    $(null), _({ ...w, orientation: F ? "horizontal" : "vertical" });
                  },
                  className: `rounded-lg flex items-center justify-center ${R} ${Y}`,
                  style: { width: ie, height: ie, flex: "none" },
                  children: /* @__PURE__ */ M(Vi, { className: "w-4 h-4", "aria-hidden": "true" })
                }
              )
            ]
          }
        ),
        V && /* @__PURE__ */ H(
          "div",
          {
            "data-canvas-pen-color-wheel": V === "wheel" ? "true" : void 0,
            "data-canvas-pen-settings": V === "settings" ? "true" : void 0,
            ref: V === "settings" ? at : void 0,
            tabIndex: V === "settings" ? -1 : void 0,
            role: V === "settings" ? "dialog" : void 0,
            "aria-label": V === "settings" ? "펜 도구" : void 0,
            onKeyDown: V === "settings" ? A : void 0,
            className: `border shadow-xl backdrop-blur-md ${Ft}`,
            style: {
              position: "absolute",
              // Below a horizontal strip; beside a vertical one, on the side with room.
              ...F ? kt ? { top: 0, right: "calc(100% + 8px)" } : { top: 0, left: "calc(100% + 8px)" } : { top: "calc(100% + 8px)", left: "50%", transform: "translateX(-50%)" },
              padding: 10,
              borderRadius: 16,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8
            },
            children: [
              V === "wheel" && r && /* @__PURE__ */ M(Ia, { value: U, onChange: r }),
              V === "settings" && /* @__PURE__ */ H(Bt, { children: [
                /* @__PURE__ */ M("span", { role: "heading", "aria-level": 2, className: "text-sm font-semibold", style: { whiteSpace: "nowrap" }, children: "펜 도구" }),
                /* @__PURE__ */ M(
                  "svg",
                  {
                    width: 220,
                    height: 56,
                    viewBox: "0 0 220 56",
                    role: "img",
                    "aria-label": "필기 미리보기",
                    "data-canvas-pen-preview": "true",
                    style: { display: "block" },
                    children: Q && (Q.filled ? /* @__PURE__ */ M("path", { d: Q.d, fill: Q.color, fillOpacity: Q.opacity }) : /* @__PURE__ */ M("path", { d: Q.d, fill: "none", stroke: Q.color, strokeOpacity: Q.opacity, strokeWidth: Q.width, strokeLinecap: "round", strokeLinejoin: "round" }))
                  }
                ),
                /* @__PURE__ */ M("div", { role: "radiogroup", "aria-label": "펜 종류", style: { display: "flex", gap: 8 }, children: Kl.map((L) => {
                  const T = t === "highlighter" ? L.key === "highlighter" : L.key === (i === "smoothed" ? "smoothed" : "raw");
                  return /* @__PURE__ */ H("div", { style: { display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }, children: [
                    /* @__PURE__ */ M(
                      "button",
                      {
                        type: "button",
                        role: "radio",
                        "aria-checked": T,
                        "aria-label": L.label,
                        title: L.label,
                        "data-canvas-pen-kind": L.key,
                        onClick: () => {
                          L.inkStyle === null ? x == null || x("highlighter") : (x == null || x("draw"), s(L.inkStyle));
                        },
                        className: `rounded-full flex items-center justify-center ${R} ${T ? "bg-blue-600 text-white" : Y}`,
                        style: { width: 40, height: 40, flex: "none" },
                        children: /* @__PURE__ */ M(L.Icon, { className: "w-4 h-4", "aria-hidden": "true" })
                      }
                    ),
                    /* @__PURE__ */ M("span", { className: "text-xs", style: { lineHeight: 1, whiteSpace: "nowrap" }, children: L.label })
                  ] }, L.key);
                }) }),
                /* @__PURE__ */ M("div", { role: "radiogroup", "aria-label": "두께", style: { display: "flex", gap: 8 }, children: fi.map((L) => {
                  const T = o === L;
                  return /* @__PURE__ */ H("div", { style: { display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }, children: [
                    /* @__PURE__ */ M(
                      "button",
                      {
                        type: "button",
                        role: "radio",
                        "aria-checked": T,
                        "aria-label": `두께 ${L}px`,
                        title: `두께 ${L}px`,
                        "data-canvas-pen-width": L,
                        onClick: () => v(L),
                        className: `rounded-full flex items-center justify-center ${R} ${Y}`,
                        style: {
                          width: 40,
                          height: 40,
                          flex: "none",
                          ...T ? { boxShadow: `0 0 0 2px ${y ? "#0f172a" : "#ffffff"}, 0 0 0 4px #2563eb` } : {}
                        },
                        children: /* @__PURE__ */ M("span", { className: "rounded-full bg-current", style: { width: L + 4, height: L + 4 } })
                      }
                    ),
                    /* @__PURE__ */ H("span", { className: "text-xs", style: { lineHeight: 1, whiteSpace: "nowrap" }, children: [
                      L,
                      "px"
                    ] })
                  ] }, L);
                }) }),
                l && zt(
                  "멈추면 도형",
                  !!h,
                  () => l(!h),
                  "그리고 펜을 잠깐 멈추면 직선·원·사각형·삼각형으로 바꿉니다"
                ),
                zt(
                  "개체 정렬",
                  a,
                  () => p(!a),
                  "개체 이동 시 주변 개체에 자동 정렬"
                ),
                g !== void 0 && d && zt(
                  "빠른 필기 (실험)",
                  !!g,
                  () => d(!g),
                  "예측 점과 저지연 캔버스로 펜 지연을 줄입니다. 아이패드에서 비교해 보세요."
                )
              ] })
            ]
          }
        )
      ]
    }
  );
}
const Ul = {
  note: !0,
  card: !0,
  text: !0,
  rect: !0,
  ellipse: !0,
  triangle: !0,
  diamond: !0,
  hexagon: !0,
  star: !0
}, Gl = 80, Na = 0.5;
function br(t) {
  return Ul[t] === !0;
}
function hr(t) {
  return {
    minX: Math.min(t.x, t.x + t.w),
    minY: Math.min(t.y, t.y + t.h),
    maxX: Math.max(t.x, t.x + t.w),
    maxY: Math.max(t.y, t.y + t.h)
  };
}
function Vl(t, e) {
  const n = new Map(t.map((o) => [o.id, o])), r = [];
  for (const o of t) {
    if (o.type !== "arrow" || o.fromId !== e || typeof o.toId != "string" || o.toId === e) continue;
    const i = n.get(o.toId);
    i && br(i.type) && !r.includes(i) && r.push(i);
  }
  return r;
}
function ql(t, e) {
  const n = new Map(t.map((r) => [r.id, r]));
  for (const r of t) {
    if (r.type !== "arrow" || r.toId !== e || typeof r.fromId != "string" || r.fromId === e) continue;
    const o = n.get(r.fromId);
    if (o && br(o.type)) return o;
  }
  return null;
}
function Ya(t, e, n, r) {
  const o = t.filter((a) => a.type !== "arrow" && a.type !== "draw").map(hr);
  let i = e.y;
  for (let a = 0; a <= o.length; a++) {
    const s = o.find((p) => e.x < p.maxX && e.x + n.w > p.minX && i < p.maxY + r && i + n.h > p.minY - r);
    if (!s) break;
    i = s.maxY + r;
  }
  return { x: e.x, y: i };
}
function Pa(t, e, n) {
  const r = hr(e), o = n ?? { w: r.maxX - r.minX, h: r.maxY - r.minY }, i = o.h * Na, a = r.maxX + Gl, s = Vl(t, e.id).map(hr), p = s.length === 0 ? r.minY : Math.max(...s.map((m) => m.maxY)) + i;
  return Ya(t, { x: a, y: p }, o, i);
}
function Zl(t, e) {
  const n = hr(e), r = { w: n.maxX - n.minX, h: n.maxY - n.minY }, o = ql(t, e.id);
  if (o) return { placement: Pa(t, o, r), parent: o };
  const i = r.h * Na;
  return { placement: Ya(t, { x: n.minX, y: n.maxY + i }, r, i), parent: null };
}
function go(t, e, n) {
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
function wr(t, e, n) {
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
function Jl(t, e, n) {
  const r = go(e, Pa(t, e), n());
  return { additions: [r, wr(e.id, r.id, n())], nodeId: r.id };
}
function Ql(t, e, n) {
  const { placement: r, parent: o } = Zl(t, e), i = go(e, r, n());
  return { additions: o ? [i, wr(o.id, i.id, n())] : [i], nodeId: i.id };
}
const gi = 12, Qe = 8;
function tu(t, e, n) {
  const r = (t.minX + t.maxX) / 2, o = t.minY - gi - n.height, i = o >= Qe ? "above" : "below", a = i === "above" ? o : t.maxY + gi, s = Math.max(Qe, e.width - n.width - Qe), p = Math.max(Qe, e.height - n.height - Qe);
  return {
    placement: i,
    left: Math.min(Math.max(Qe, r - n.width / 2), s),
    top: Math.min(Math.max(Qe, a), p)
  };
}
function eu(t, e) {
  let n = "";
  for (const r of t) {
    if (n.length + r.length > e) break;
    n += r;
  }
  return n;
}
const nu = [2, 4, 6, 8], ru = {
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
function ou(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function vi(t) {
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
      return ou(t);
  }
}
const yi = [
  { mode: "left", Icon: Zs, label: "왼쪽 맞춤" },
  { mode: "center", Icon: Ji, label: "가운데 맞춤" },
  { mode: "right", Icon: Js, label: "오른쪽 맞춤" },
  { mode: "top", Icon: Qs, label: "위쪽 맞춤" },
  { mode: "middle", Icon: tc, label: "중간 맞춤" },
  { mode: "bottom", Icon: ec, label: "아래쪽 맞춤" }
], iu = [
  { mode: "horizontal", Icon: nc, label: "가로 간격 같게" },
  { mode: "vertical", Icon: rc, label: "세로 간격 같게" }
];
function au({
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
  onSaveImage: c,
  savingImage: y,
  onCopyImage: u,
  addMindMapChild: v,
  addMindMapSibling: x,
  currentUserName: b
}) {
  var je, Re, fe;
  const f = gt(null), [h, l] = xt({ width: 320, height: 44 });
  ge(() => {
    const E = f.current;
    if (!E) return;
    const it = () => {
      const Pt = E.getBoundingClientRect(), pe = Math.max(1, Math.ceil(Pt.width)), Le = Math.max(1, Math.ceil(Pt.height));
      l((Ue) => Ue.width === pe && Ue.height === Le ? Ue : { width: pe, height: Le });
    };
    if (it(), typeof ResizeObserver > "u") return;
    const bt = new ResizeObserver(it);
    return bt.observe(E), () => bt.disconnect();
  }, [t]);
  const g = t.every((E) => !!E.locked), d = t.every((E) => E.type === "draw"), S = t.length === 1 ? t[0] : null, k = t.length > 1, C = t.filter((E) => !E.locked), $ = C.length >= 2, w = new Set(C.map((E) => E.groupId ?? E.id)).size >= 3, X = S !== null && ru[S.type] === !0, N = S !== null && !S.locked && br(S.type), I = S !== null && !S.locked && S.type !== "draw" && S.type !== "arrow" ? S : null, D = t.every(vi), O = t.reduce(
    (E, it) => {
      const bt = Et(it);
      return {
        minX: Math.min(E.minX, bt.minX),
        minY: Math.min(E.minY, bt.minY),
        maxX: Math.max(E.maxX, bt.maxX),
        maxY: Math.max(E.maxY, bt.maxY)
      };
    },
    Et(t[0])
  ), F = {
    minX: (O.minX - n.x) * n.z,
    minY: (O.minY - n.y) * n.z,
    maxX: (O.maxX - n.x) * n.z,
    maxY: (O.maxY - n.y) * n.z
  }, _ = tu(F, r, h), [z, et] = xt(!1), [wt, Mt] = xt(!1), [vt, at] = xt(null), [ht, kt] = xt(""), [$t, K] = xt(null), [U, j] = xt(""), [V, B] = xt(""), [A, Q] = xt(null), Ft = t.map((E) => E.id).join("\0");
  ge(() => {
    et(!1), Mt(!1), at(null), j(""), B(""), kt(""), K(null), Q(null);
  }, [Ft]);
  const Y = (E) => {
    E === "link" && (kt((I == null ? void 0 : I.link) ?? ""), K(null)), Q(null), at((it) => it === E ? null : E);
  }, R = (E) => E.key === "Enter" && !E.nativeEvent.isComposing && E.keyCode !== 229, q = () => {
    try {
      const E = Ho(ht);
      a({ link: E }), K(null), at(null);
    } catch {
      K("http 또는 https 주소만 저장할 수 있어요.");
    }
  }, nt = () => {
    const E = I == null ? void 0 : I.link;
    if (!E) return;
    let it;
    try {
      it = Ho(E);
    } catch {
      K("열 수 없는 주소예요.");
      return;
    }
    window.open(it, "_blank", "noopener,noreferrer");
  }, rt = () => {
    const E = U.trim().normalize("NFC"), it = (I == null ? void 0 : I.tags) ?? [];
    if (E) {
      if (E.length > oe.tagLength) {
        Q(`태그는 ${oe.tagLength}자까지예요.`);
        return;
      }
      if (it.includes(E)) {
        j("");
        return;
      }
      if (it.length >= oe.tags) {
        Q(`태그는 ${oe.tags}개까지예요.`);
        return;
      }
      Q(null), a({ tags: [...it, E] }), j("");
    }
  }, zt = (E) => {
    const it = ((I == null ? void 0 : I.tags) ?? []).filter((bt) => bt !== E);
    a({ tags: it.length > 0 ? it : void 0 });
  }, ft = () => {
    var it;
    const E = V.trim();
    if (E) {
      if (E.length > oe.commentLength) {
        Q(`댓글은 ${oe.commentLength}자까지예요.`);
        return;
      }
      if ((((it = I == null ? void 0 : I.comments) == null ? void 0 : it.length) ?? 0) >= oe.comments) {
        Q(`댓글은 ${oe.comments}개까지예요. 오래된 댓글을 지운 뒤 다시 써 주세요.`);
        return;
      }
      Q(null), a({
        comments: [...(I == null ? void 0 : I.comments) ?? [], {
          id: `c${Date.now().toString(36)}${Math.random().toString(36).slice(2, 9)}`,
          text: E,
          createdAt: (/* @__PURE__ */ new Date()).toISOString(),
          author: b ? eu(b, oe.commentAuthorLength) : void 0
        }]
      }), B("");
    }
  }, L = (E) => {
    const it = ((I == null ? void 0 : I.comments) ?? []).filter((bt) => bt.id !== E);
    a({ comments: it.length > 0 ? it : void 0 });
  }, T = (E) => {
    const it = new Date(E);
    if (Number.isNaN(it.getTime())) return E;
    const bt = String(it.getMonth() + 1).padStart(2, "0"), Pt = String(it.getDate()).padStart(2, "0"), pe = String(it.getHours()).padStart(2, "0"), Le = String(it.getMinutes()).padStart(2, "0");
    return `${bt}.${Pt} ${pe}:${Le}`;
  }, ut = o ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100", ot = (E, it, bt, Pt = {}) => /* @__PURE__ */ M(
    "button",
    {
      type: "button",
      title: E,
      "aria-label": E,
      disabled: Pt.disabled,
      onClick: it,
      className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${Pt.active ? "bg-blue-600 text-white" : ut}`,
      children: /* @__PURE__ */ M(bt, { className: "w-4 h-4" })
    },
    E
  ), It = (E, it, bt, Pt = !1, pe = !1) => /* @__PURE__ */ M(
    "button",
    {
      type: "button",
      title: it,
      "aria-label": it,
      disabled: pe,
      onClick: bt,
      className: `h-10 min-w-10 px-2 rounded-lg text-[11px] font-bold transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${Pt ? "bg-blue-600 text-white" : ut}`,
      children: E
    },
    `${it}-${E}`
  ), _t = (E) => {
    i(E), a(d ? { color: E, strokeColor: void 0 } : { color: E, fillColor: void 0 }), et(!1);
  }, ee = new Set(t.map((E) => (d ? E.strokeColor : E.fillColor) ? null : E.color ?? null)), yt = ee.size === 1 ? [...ee][0] : null, pt = d ? Wn(t[0]) : wn(t[0]), Ct = S ? se(S) : 14, Nt = (S == null ? void 0 : S.type) === "arrow" ? S : null, dt = Nt ? Nt.arrowStart ?? "none" : "none", Ht = Nt ? Nt.arrowEnd ?? "arrow" : "arrow", Vt = (Nt == null ? void 0 : Nt.routing) ?? "straight", ne = new Set(t.filter(vi).map((E) => E.strokeWidth)), Ne = ne.size === 1 ? [...ne][0] : void 0, Tt = /* @__PURE__ */ H("div", { className: "relative", children: [
    /* @__PURE__ */ M(
      "button",
      {
        type: "button",
        title: "색상",
        "aria-label": "색상",
        disabled: g,
        onClick: () => et((E) => !E),
        className: `w-10 h-10 rounded-lg flex items-center justify-center disabled:opacity-30 ${ut}`,
        children: /* @__PURE__ */ M(
          "span",
          {
            "aria-hidden": "true",
            className: "block w-5 h-5 rounded-full border",
            style: {
              background: pt,
              borderColor: o ? st.slate600 : st.slate300
            }
          }
        )
      }
    ),
    z && !g && /* @__PURE__ */ M(
      "div",
      {
        "data-canvas-color-popover": !0,
        className: `absolute left-0 z-50 p-2 rounded-xl border shadow-xl ${o ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`,
        style: { top: _.placement === "above" ? "100%" : void 0, bottom: _.placement === "below" ? "100%" : void 0 },
        children: /* @__PURE__ */ M("div", { className: "canvas-color-presets", "aria-label": "기본 색상", style: { width: 180 }, children: xr.map((E) => {
          const it = yt === E;
          return /* @__PURE__ */ M(
            "button",
            {
              type: "button",
              title: Lt[E].label,
              "aria-label": `색 ${Lt[E].label}`,
              "aria-pressed": it,
              onClick: () => _t(E),
              className: "canvas-color-preset",
              style: {
                background: Lt[E].bg,
                borderColor: Lt[E].border,
                ...it ? oo(Lt[E].border, o) : {}
              }
            },
            E
          );
        }) })
      }
    )
  ] }), Gt = $ && /* @__PURE__ */ H("div", { className: "relative", children: [
    /* @__PURE__ */ M(
      "button",
      {
        type: "button",
        title: "정렬",
        "aria-label": "정렬",
        onClick: () => Mt((E) => !E),
        className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${ut}`,
        children: /* @__PURE__ */ M(Ji, { className: "w-4 h-4" })
      }
    ),
    wt && /* @__PURE__ */ M(
      "div",
      {
        "data-canvas-align-popover": !0,
        className: `absolute left-0 z-50 p-2 rounded-xl border shadow-xl ${o ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`,
        style: { top: _.placement === "above" ? "100%" : void 0, bottom: _.placement === "below" ? "100%" : void 0 },
        children: /* @__PURE__ */ H("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: [
          /* @__PURE__ */ M("div", { style: { display: "flex", gap: 4 }, children: yi.slice(0, 3).map(({ mode: E, Icon: it, label: bt }) => /* @__PURE__ */ M(
            "button",
            {
              type: "button",
              title: bt,
              "aria-label": bt,
              onClick: () => {
                e.alignSelected(E), Mt(!1);
              },
              className: `w-8 h-8 rounded-md flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${ut}`,
              children: /* @__PURE__ */ M(it, { className: "w-4 h-4" })
            },
            E
          )) }),
          /* @__PURE__ */ M("div", { style: { display: "flex", gap: 4 }, children: yi.slice(3).map(({ mode: E, Icon: it, label: bt }) => /* @__PURE__ */ M(
            "button",
            {
              type: "button",
              title: bt,
              "aria-label": bt,
              onClick: () => {
                e.alignSelected(E), Mt(!1);
              },
              className: `w-8 h-8 rounded-md flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${ut}`,
              children: /* @__PURE__ */ M(it, { className: "w-4 h-4" })
            },
            E
          )) }),
          /* @__PURE__ */ M("div", { style: { display: "flex", gap: 4 }, children: iu.map(({ mode: E, Icon: it, label: bt }) => /* @__PURE__ */ M(
            "button",
            {
              type: "button",
              title: bt,
              "aria-label": bt,
              disabled: !w,
              onClick: () => {
                e.distributeSelected(E), Mt(!1);
              },
              className: `w-8 h-8 rounded-md flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${ut}`,
              children: /* @__PURE__ */ M(it, { className: "w-4 h-4" })
            },
            E
          )) })
        ] })
      }
    )
  ] }), ce = D && /* @__PURE__ */ M(Bt, { children: nu.map((E) => It(
    String(E),
    `굵기 ${E}`,
    () => a({ strokeWidth: E }),
    Ne === E,
    g
  )) }), qt = `absolute z-50 p-2 rounded-xl border shadow-xl ${o ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`, Pe = (E) => ({
    top: _.placement === "above" ? "100%" : void 0,
    bottom: _.placement === "below" ? "100%" : void 0,
    ...E === "right" ? { right: 0 } : { left: 0 }
  }), ye = (E) => {
    E.key === "Escape" && (E.stopPropagation(), at(null));
  }, be = {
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
  }, Sn = I && /* @__PURE__ */ H("div", { className: "relative", children: [
    ot("링크", () => Y("link"), oc),
    vt === "link" && /* @__PURE__ */ H("div", { "data-canvas-link-popover": !0, role: "dialog", "aria-label": "링크", className: `${qt} w-56`, style: Pe("left"), onKeyDown: ye, children: [
      /* @__PURE__ */ M(
        "input",
        {
          "data-canvas-link-input": !0,
          type: "url",
          autoFocus: !0,
          maxLength: oe.linkLength,
          value: ht,
          placeholder: "https://example.com",
          "aria-label": "링크 주소",
          onChange: (E) => kt(E.target.value),
          onKeyDown: (E) => {
            R(E) && q();
          },
          style: be
        }
      ),
      $t && /* @__PURE__ */ M("div", { role: "alert", className: "text-[11px] text-rose-500 mt-1", children: $t }),
      /* @__PURE__ */ H("div", { className: "flex gap-1 mt-2", children: [
        /* @__PURE__ */ M("button", { "data-canvas-link-save": !0, type: "button", onClick: q, style: we, children: "저장" }),
        /* @__PURE__ */ M("button", { "data-canvas-link-open": !0, type: "button", disabled: !I.link, onClick: nt, style: { ...we, opacity: I.link ? 1 : 0.4 }, children: "열기" }),
        /* @__PURE__ */ M("button", { "data-canvas-link-delete": !0, type: "button", disabled: !I.link, onClick: () => {
          a({ link: void 0 }), at(null);
        }, style: { ...we, opacity: I.link ? 1 : 0.4 }, children: "삭제" })
      ] })
    ] })
  ] }), ln = I && /* @__PURE__ */ H("div", { className: "relative", children: [
    ot("태그", () => Y("tags"), ic),
    vt === "tags" && /* @__PURE__ */ H("div", { "data-canvas-tags-popover": !0, role: "dialog", "aria-label": "태그", className: `${qt} w-56`, style: Pe("left"), onKeyDown: ye, children: [
      (((je = I.tags) == null ? void 0 : je.length) ?? 0) > 0 && /* @__PURE__ */ M("div", { className: "flex flex-wrap gap-1 mb-2", children: I.tags.map((E) => /* @__PURE__ */ H("span", { className: "flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px]", style: { background: o ? "#334155" : "#e2e8f0", color: o ? "#e2e8f0" : "#0f172a" }, children: [
        E,
        /* @__PURE__ */ M("button", { type: "button", "aria-label": `${E} 태그 삭제`, onClick: () => zt(E), className: "flex items-center justify-center", style: { cursor: "pointer" }, children: /* @__PURE__ */ M(Qi, { className: "w-3 h-3" }) })
      ] }, E)) }),
      /* @__PURE__ */ M(
        "input",
        {
          "data-canvas-tag-input": !0,
          type: "text",
          autoFocus: !0,
          maxLength: oe.tagLength,
          value: U,
          placeholder: "태그 입력 후 Enter",
          "aria-label": "태그 입력",
          onChange: (E) => j(E.target.value),
          onKeyDown: (E) => {
            R(E) && rt();
          },
          style: be
        }
      ),
      A && /* @__PURE__ */ M("div", { role: "status", className: "text-[11px] text-rose-500 mt-1", children: A })
    ] })
  ] }), Ee = I && /* @__PURE__ */ H("div", { className: "relative", children: [
    ot("투표", () => Y("votes"), ac),
    vt === "votes" && /* @__PURE__ */ H("div", { "data-canvas-votes-popover": !0, role: "dialog", "aria-label": "투표", className: `${qt} flex items-center gap-2`, style: Pe("right"), onKeyDown: ye, children: [
      /* @__PURE__ */ M("button", { "data-canvas-vote-minus": !0, type: "button", "aria-label": "투표 줄이기", onClick: () => {
        (I.votes ?? 0) > 0 && a({ votes: (I.votes ?? 0) - 1 });
      }, style: we, children: /* @__PURE__ */ M(_i, { className: "w-4 h-4" }) }),
      /* @__PURE__ */ M("span", { "data-canvas-votes-count": "true", role: "status", "aria-live": "polite", "aria-label": `투표 ${I.votes ?? 0}표`, className: "min-w-6 text-center text-sm font-bold tabular-nums", children: I.votes ?? 0 }),
      /* @__PURE__ */ M("button", { "data-canvas-vote-plus": !0, type: "button", "aria-label": "투표 늘리기", onClick: () => {
        (I.votes ?? 0) < oe.votes && a({ votes: (I.votes ?? 0) + 1 });
      }, style: we, children: /* @__PURE__ */ M(Ai, { className: "w-4 h-4" }) })
    ] })
  ] }), le = I && /* @__PURE__ */ H("div", { className: "relative", children: [
    ot("댓글", () => Y("comments"), sc),
    vt === "comments" && /* @__PURE__ */ H("div", { "data-canvas-comments-popover": !0, role: "dialog", "aria-label": "댓글", className: `${qt} w-64`, style: Pe("right"), onKeyDown: ye, children: [
      /* @__PURE__ */ H("div", { className: "max-h-48 overflow-y-auto flex flex-col gap-2", children: [
        (((Re = I.comments) == null ? void 0 : Re.length) ?? 0) === 0 && /* @__PURE__ */ M("div", { className: "text-[11px] opacity-60", children: "아직 댓글이 없어요." }),
        (fe = I.comments) == null ? void 0 : fe.map((E) => /* @__PURE__ */ H("div", { "data-canvas-comment": "true", className: "rounded-lg p-2", style: { background: o ? "rgba(148,163,184,0.15)" : "#f1f5f9" }, children: [
          /* @__PURE__ */ H("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ M("span", { className: "text-[11px] font-bold", children: E.author || "익명" }),
            /* @__PURE__ */ M("span", { className: "text-[10px] opacity-60", children: T(E.createdAt) })
          ] }),
          /* @__PURE__ */ M("div", { className: "text-xs whitespace-pre-wrap break-words mt-0.5", children: E.text }),
          /* @__PURE__ */ M("button", { type: "button", "aria-label": `${E.author || "익명"} ${T(E.createdAt)} 댓글 삭제`, onClick: () => L(E.id), className: "text-[10px] underline opacity-60 hover:opacity-100 mt-1", style: { cursor: "pointer" }, children: "삭제" })
        ] }, E.id))
      ] }),
      /* @__PURE__ */ H("div", { className: "flex gap-1 mt-2", children: [
        /* @__PURE__ */ M(
          "input",
          {
            "data-canvas-comment-input": !0,
            type: "text",
            autoFocus: !0,
            maxLength: oe.commentLength,
            value: V,
            placeholder: "댓글 입력",
            "aria-label": "댓글 입력",
            onChange: (E) => B(E.target.value),
            onKeyDown: (E) => {
              R(E) && ft();
            },
            style: be
          }
        ),
        /* @__PURE__ */ M("button", { "data-canvas-comment-submit": !0, type: "button", "aria-label": "댓글 등록", onClick: ft, className: "shrink-0", style: we, children: "등록" })
      ] }),
      A && /* @__PURE__ */ M("div", { role: "status", className: "text-[11px] text-rose-500 mt-1", children: A })
    ] })
  ] });
  return /* @__PURE__ */ M(
    "div",
    {
      ref: f,
      "data-canvas-floating-bar": !0,
      role: "toolbar",
      "aria-label": "선택 개체 도구",
      className: `absolute z-40 pointer-events-auto flex items-center gap-1 px-1 rounded-xl border shadow-xl backdrop-blur-sm ${o ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-200 text-slate-700"}`,
      style: { left: _.left, top: _.top },
      onPointerDown: (E) => {
        E.stopPropagation();
        const it = E.target instanceof Element ? E.target : null;
        it != null && it.closest("input, select, textarea") || E.preventDefault();
      },
      onClick: (E) => E.stopPropagation(),
      children: g ? /* @__PURE__ */ H(Bt, { children: [
        ot("잠금 해제", e.toggleLocked, Ao),
        Tt,
        ot("복제", () => {
        }, qr, { disabled: !0 }),
        ot("자세한 설정", () => {
        }, Wo, { disabled: !0 })
      ] }) : /* @__PURE__ */ H(Bt, { children: [
        Tt,
        Gt,
        X && /* @__PURE__ */ H(Bt, { children: [
          It("−", "글씨 작게", () => a({ fontSize: Math.max(8, Ct - 2) })),
          /* @__PURE__ */ M("span", { className: "w-8 text-center text-xs font-semibold tabular-nums", children: Ct }),
          It("＋", "글씨 크게", () => a({ fontSize: Math.min(96, Ct + 2) })),
          [
            ["left", Wi, "왼쪽 정렬"],
            ["center", Hi, "가운데 정렬"],
            ["right", Ki, "오른쪽 정렬"]
          ].map(([E, it, bt]) => /* @__PURE__ */ M(
            "button",
            {
              type: "button",
              title: bt,
              "aria-label": bt,
              onClick: () => a({ textAlign: E }),
              className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${ae(S) === E ? "bg-blue-600 text-white" : ut}`,
              children: /* @__PURE__ */ M(it, { className: "w-4 h-4" })
            },
            E
          ))
        ] }),
        N && /* @__PURE__ */ H(Bt, { children: [
          ot("하위 가지 추가 (Alt+→)", v, cc),
          ot("같은 단계 추가 (Alt+↓)", x, lc)
        ] }),
        Nt && /* @__PURE__ */ H(Bt, { children: [
          It("직선", "직선", () => a({ routing: "straight", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), Vt === "straight"),
          It("곡선", "곡선", () => a({ routing: "curved", bend: Nt.bend || 60, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), Vt === "curved"),
          It("꺾임", "꺾임", () => a({ routing: "orthogonal", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), Vt === "orthogonal"),
          It(
            dt === "none" ? "○" : dt === "dot" ? "●" : "◀",
            "시작점 표식",
            () => a({ arrowStart: dt === "none" ? "arrow" : dt === "arrow" ? "dot" : "none" }),
            dt !== "none"
          ),
          It(
            Ht === "none" ? "○" : Ht === "dot" ? "●" : "▶",
            "끝점 표식",
            () => a({ arrowEnd: Ht === "arrow" ? "dot" : Ht === "dot" ? "none" : "arrow" }),
            Ht !== "none"
          )
        ] }),
        ce,
        I && /* @__PURE__ */ H(Bt, { children: [
          Sn,
          ln,
          Ee,
          le
        ] }),
        p && t.length > 0 && t.every((E) => E.type === "draw") && ot(m ? "글자로 변환 중…" : "글자로 변환", p, uc, { disabled: m }),
        ot(g ? "잠금 해제" : "잠금", e.toggleLocked, g ? Ao : ji),
        ot("복제", e.duplicateSelected, qr),
        c && ot(y ? "이미지 만드는 중…" : "이미지로 저장", c, dc, { disabled: y }),
        u && ot("이미지로 복사", u, hc),
        ot("앞으로", () => e.reorderSelected("forward"), Ui),
        ot("뒤로", () => e.reorderSelected("backward"), Gi),
        k && ot("그룹", e.group, Bi),
        /* @__PURE__ */ M(
          "button",
          {
            type: "button",
            title: "삭제",
            "aria-label": "삭제",
            "data-canvas-floating-delete": "true",
            onClick: e.deleteSelected,
            className: "w-10 h-10 rounded-lg flex items-center justify-center transition-colors text-rose-500 hover:bg-rose-500/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600",
            children: /* @__PURE__ */ M(Ri, { className: "w-4 h-4" })
          }
        ),
        ot("자세한 설정", s, Wo)
      ] })
    }
  );
}
function su({ isDarkMode: t, onExit: e }) {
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
        /* @__PURE__ */ M(fc, { "aria-hidden": "true", className: "h-4 w-4" }),
        /* @__PURE__ */ M("span", { children: "펜 모드 종료" })
      ]
    }
  );
}
function Hr(t) {
  const e = t.closest("[data-canvas-board-id]");
  return (e == null ? void 0 : e.getAttribute("data-canvas-pen-mode")) === "true" || ["draw", "highlighter", "eraser"].includes((e == null ? void 0 : e.getAttribute("data-canvas-active-tool")) ?? "");
}
function cu({ category: t, onCommit: e }) {
  const [n, r] = xt(!1), o = gt(null);
  return Wt(() => {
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
        i.pointerType === "pen" || Hr(i.currentTarget) || i.stopPropagation();
      },
      onDoubleClick: (i) => i.stopPropagation(),
      onClick: (i) => {
        n || Hr(i.currentTarget) || r(!0);
      },
      onBlur: (i) => {
        if (!n) return;
        const a = (i.currentTarget.textContent || "").replace(/^\[\s*|\s*\]$/g, "").trim();
        e(a.toUpperCase() || "ENTITY"), r(!1);
      },
      onKeyDown: (i) => {
        !n && (i.key === "Enter" || i.key === " ") ? (i.preventDefault(), i.stopPropagation(), Hr(i.currentTarget) || r(!0)) : n && i.key === "Enter" && (i.preventDefault(), i.stopPropagation(), i.currentTarget.blur());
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
function lu({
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
  const m = "canvas-rich-text w-full h-full outline-none whitespace-pre-wrap break-words overflow-hidden", c = (u, v) => /* @__PURE__ */ M(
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
      className: `${m} ${u}`,
      style: v
    },
    "canvas-editor"
  );
  return { renderEditor: c, renderShapeBody: (u) => {
    const v = Lt[u.color ?? "blue"], x = e === u.id, b = gr(u);
    if (u.type === "frame") {
      const k = u.strokeWidth ?? 2;
      return /* @__PURE__ */ M(
        "div",
        {
          "data-canvas-stroke-width": k,
          className: "w-full h-full rounded",
          style: { border: `${k / t.z}px solid ${n ? st.slate600 : st.slate400}` },
          children: /* @__PURE__ */ M(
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
              children: x ? c("", { fontSize: 13 / t.z }) : Mn(u) || "프레임"
            }
          )
        }
      );
    }
    if (u.type === "note") {
      const k = Ca(u);
      return /* @__PURE__ */ M(
        "div",
        {
          className: "w-full h-full flex items-center p-3",
          style: {
            background: wn(u),
            color: v.text,
            borderRadius: 2,
            boxShadow: `0 ${3 / t.z}px ${10 / t.z}px rgba(15,23,42,0.18)`
          },
          children: x ? c("font-medium", { color: Ae(u), fontSize: k, fontFamily: Jt(u), textAlign: ae(u) }) : b ? /* @__PURE__ */ M("div", { "data-canvas-text-view": !0, className: "canvas-rich-text w-full font-medium whitespace-pre-wrap break-words overflow-hidden", style: { maxHeight: "100%", color: Ae(u), fontSize: k, fontFamily: Jt(u), textAlign: ae(u) }, dangerouslySetInnerHTML: { __html: b } }, "canvas-view") : /* @__PURE__ */ M("div", { "data-canvas-text-view": !0, className: "canvas-rich-text w-full font-medium whitespace-pre-wrap break-words overflow-hidden", style: { color: Ae(u), fontSize: k, fontFamily: Jt(u), textAlign: ae(u) }, children: /* @__PURE__ */ M("span", { className: "opacity-40", children: "메모 입력..." }) }, "canvas-view")
        }
      );
    }
    if (u.type === "card") {
      const k = u.cardStyle === "glass";
      return xo(u) && p && !x ? /* @__PURE__ */ M("div", { className: "w-full h-full overflow-hidden rounded-2xl", "data-canvas-diagram": !0, children: p(u) }) : /* @__PURE__ */ H(
        "div",
        {
          className: "w-full h-full flex flex-col p-4 rounded-2xl text-white overflow-hidden",
          style: {
            background: k ? st.glassFill : u.fillColor ?? st.slateCard,
            backdropFilter: k ? "blur(12px)" : void 0,
            WebkitBackdropFilter: k ? "blur(12px)" : void 0,
            border: `1px solid ${k ? st.glassBorder : st.darkBorder}`,
            boxShadow: k ? st.glassShadow : st.cardShadow
          },
          children: [
            /* @__PURE__ */ M(
              cu,
              {
                category: u.category,
                onCommit: (C) => {
                  a(($) => $.map((w) => w.id === u.id ? { ...w, category: C } : w)), s();
                }
              }
            ),
            x ? c("flex-1 font-medium", { color: u.textColor ?? st.white, fontSize: se(u), fontFamily: Jt(u), textAlign: ae(u) }) : /* @__PURE__ */ M("div", { "data-canvas-text-view": !0, className: "canvas-rich-text flex-1 font-medium break-words overflow-hidden", style: { color: u.textColor ?? st.white, fontSize: se(u), fontFamily: Jt(u), textAlign: ae(u) }, dangerouslySetInnerHTML: { __html: b } }, "canvas-view"),
            /* @__PURE__ */ H("div", { className: "text-[11px] text-slate-300 border-t border-white/10 pt-2 mt-1", children: [
              "• Type: ",
              u.category || "Entity"
            ] })
          ]
        }
      );
    }
    if (u.type === "text") {
      const k = n ? "text-slate-100" : "text-slate-900", C = {
        className: `canvas-rich-text w-full h-full font-medium whitespace-pre-wrap break-words ${k}`,
        style: { color: u.textColor, fontSize: se(u), fontFamily: Jt(u), textAlign: ae(u) }
      };
      return x ? c(`font-medium ${k}`, C.style) : b ? /* @__PURE__ */ M(
        "div",
        {
          "data-canvas-text-view": !0,
          ...C,
          dangerouslySetInnerHTML: { __html: b }
        },
        "canvas-view"
      ) : /* @__PURE__ */ M("div", { "data-canvas-text-view": !0, ...C, children: /* @__PURE__ */ M("span", { className: "opacity-40", children: "텍스트 입력..." }) }, "canvas-view");
    }
    if (u.type === "image") {
      const k = no(u.src);
      return k ? /* @__PURE__ */ M(
        "img",
        {
          src: k,
          alt: u.fileName || "캔버스 이미지",
          className: "w-full h-full object-contain pointer-events-none rounded-lg",
          draggable: !1
        }
      ) : null;
    }
    const f = wn(u), h = da(u), l = Ae(u);
    if (u.type === "triangle" || u.type === "diamond" || u.type === "hexagon" || u.type === "star") {
      const k = u.strokeWidth ?? 2;
      return /* @__PURE__ */ H("div", { className: "relative w-full h-full", children: [
        /* @__PURE__ */ M("svg", { className: "absolute inset-0 w-full h-full pointer-events-none", viewBox: `0 0 ${u.w} ${u.h}`, preserveAspectRatio: "none", children: /* @__PURE__ */ M("polygon", { "data-canvas-stroke-width": k, points: ha(u.type, u.w, u.h), fill: f, stroke: h, strokeWidth: k / t.z, strokeLinejoin: "round" }) }),
        /* @__PURE__ */ M("div", { className: "absolute inset-0 flex items-center justify-center p-3", style: { color: l }, children: x ? c("font-medium", { color: l, fontSize: se(u), fontFamily: Jt(u), textAlign: ae(u) }) : /* @__PURE__ */ M("div", { "data-canvas-text-view": !0, className: "canvas-rich-text font-medium whitespace-pre-wrap break-words overflow-hidden", style: { fontSize: se(u), fontFamily: Jt(u), textAlign: ae(u) }, dangerouslySetInnerHTML: { __html: b } }, "canvas-view") })
      ] });
    }
    const d = no(u.src), S = u.type === "rect" || u.type === "ellipse" ? u.strokeWidth ?? 2 : 2;
    return /* @__PURE__ */ M(
      "div",
      {
        "data-canvas-stroke-width": S,
        className: `w-full h-full flex items-center justify-center p-3 ${u.type === "ellipse" ? "rounded-full" : "rounded-xl"}`,
        style: { background: f, border: `${S / t.z}px solid ${h}`, color: l },
        children: x ? c("font-medium", { color: l, fontSize: se(u), fontFamily: Jt(u), textAlign: ae(u) }) : /* @__PURE__ */ H("div", { "data-canvas-text-view": !0, className: "canvas-rich-text font-medium whitespace-pre-wrap break-words overflow-hidden", style: { fontSize: se(u), fontFamily: Jt(u), textAlign: ae(u) }, children: [
          /* @__PURE__ */ M("div", { dangerouslySetInnerHTML: { __html: b } }),
          d && /* @__PURE__ */ M(
            "a",
            {
              href: d,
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
function uu({
  containerRef: t,
  shapesRef: e,
  shapes: n,
  camera: r,
  selected: o,
  editingId: i,
  boardIdentity: a
}) {
  const [s, p] = xt({ width: 0, height: 0 });
  Wt(() => {
    const x = t.current;
    if (!x) return;
    let b = -1, f = -1;
    const h = (g = x.clientWidth, d = x.clientHeight) => {
      g === b && d === f || (b = g, f = d, p({ width: g, height: d }));
    };
    if (h(), typeof ResizeObserver < "u") {
      const g = new ResizeObserver((d) => {
        var k;
        const S = (k = d[0]) == null ? void 0 : k.contentRect;
        h((S == null ? void 0 : S.width) ?? x.clientWidth, (S == null ? void 0 : S.height) ?? x.clientHeight);
      });
      return g.observe(x), () => g.disconnect();
    }
    const l = () => h();
    return window.addEventListener("resize", l), () => window.removeEventListener("resize", l);
  }, [a, t]);
  const m = Xe(() => new Map(n.map((x) => [x.id, x])), [n]), c = n, y = Xe(() => {
    if (!t.current || s.width <= 0 || s.height <= 0) return null;
    const x = 200 / r.z;
    return {
      minX: r.x - x,
      minY: r.y - x,
      maxX: r.x + s.width / r.z + x,
      maxY: r.y + s.height / r.z + x
    };
  }, [r, t, s]), u = Ot((x) => {
    if (!y) return !1;
    if (x.id === i || o.has(x.id)) return !0;
    if (x.type === "arrow") {
      const f = ve(x, m, e.current), l = (f.routing === "orthogonal" ? f.pathPoints : null) ?? [f.start, f.end], g = Math.min(...l.map((C) => C.x)), d = Math.max(...l.map((C) => C.x)), S = Math.min(...l.map((C) => C.y)), k = Math.max(...l.map((C) => C.y));
      return d >= y.minX && g <= y.maxX && k >= y.minY && S <= y.maxY;
    }
    const b = Et(x);
    return b.maxX >= y.minX && b.minX <= y.maxX && b.maxY >= y.minY && b.minY <= y.maxY;
  }, [i, o, m, e, y]), v = Xe(
    () => c.filter(u),
    [u, c]
  );
  return { shapeById: m, visiblePaintOrder: v };
}
function du({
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
    let x;
    try {
      x = mr(v.innerHTML);
    } catch {
      r("입력 내용이 너무 깊거나 깁니다. 일부 내용을 줄인 뒤 다시 시도해 주세요.");
      return;
    }
    const b = v.scrollHeight;
    n((f) => f.map((h) => {
      if (h.id !== e) return h;
      const l = xo(h) ? { ...h, text: Mn({ ...h, html: x, text: void 0 }), html: void 0 } : { ...h, html: x, text: void 0 };
      if (h.type === "text")
        return h.manualSize ? l : { ...l, ...$l(v, h) };
      if (h.type === "arrow") return l;
      const g = h.type === "note" ? 32 : h.type === "card" ? 96 : (
        // category header + type footer
        (h.type === "frame", 24)
      );
      if (h.type === "note" && Ca(l) > $a) return l;
      const d = Math.max(h.h, b + g);
      return { ...l, h: d };
    })), o();
  }, [e, o]), s = (v) => {
    var x;
    (x = t.current) == null || x.focus(), document.execCommand("styleWithCSS", !1, "false"), document.execCommand(v), a();
  }, p = () => {
    var f;
    const v = (f = window.getSelection()) == null ? void 0 : f.anchorNode, x = v instanceof Element ? v : v == null ? void 0 : v.parentElement, b = x == null ? void 0 : x.closest("ul, ol");
    return b instanceof HTMLElement ? b : null;
  }, m = (v, x, b) => {
    const f = document.createElement(x);
    for (; v.firstChild; ) f.append(v.firstChild);
    return v.replaceWith(f), f;
  }, c = (v) => {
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
      const x = window.getSelection();
      if (x && x.isCollapsed && x.anchorNode) {
        const b = x.anchorNode, f = b.textContent || "", h = x.anchorOffset, l = f.slice(0, h).trim();
        if (!p()) {
          if (l === "-" || l === "–") {
            v.preventDefault(), b.textContent = f.slice(h), c("dash");
            return;
          }
          if (l === "*") {
            v.preventDefault(), b.textContent = f.slice(h), c("bullet");
            return;
          }
          if (l === "1.") {
            v.preventDefault(), b.textContent = f.slice(h), c("number");
            return;
          }
        }
      }
    }
  }, applyCustomFontFamily: (v) => {
    const x = Ma(v);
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
const bi = "chois_canvas_ink_style", wi = "chois_canvas_object_snap", ki = "chois_canvas_show_grid", Mi = "chois_canvas_show_minimap", Ea = "chois_canvas_eraser", Si = "chois_canvas_hold_to_shape", $i = "chois_canvas_fast_pen_input";
function hu() {
  try {
    const t = on(Ea);
    if (!t) return gn;
    const e = JSON.parse(t);
    return {
      size: e.size === "small" || e.size === "large" || e.size === "medium" ? e.size : gn.size,
      inkOnly: typeof e.inkOnly == "boolean" ? e.inkOnly : gn.inkOnly,
      wholeStroke: typeof e.wholeStroke == "boolean" ? e.wholeStroke : gn.wholeStroke
    };
  } catch {
    return gn;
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
function fu(t) {
  const [e, n] = xt(() => on(bi) === "smoothed" ? "smoothed" : "raw"), [r, o] = xt(() => on(wi) !== "false"), [i, a] = xt(() => on(ki) !== "false"), [s, p] = xt(() => on(Mi) !== "false"), m = t.drawInkStyle ?? e, c = t.objectSnapEnabled ?? r, y = t.showGrid ?? i, u = t.showMinimap ?? s;
  Wt(() => tn(bi, m), [m]), Wt(() => tn(wi, String(c)), [c]), Wt(() => tn(ki, String(y)), [y]), Wt(() => tn(Mi, String(u)), [u]);
  const [v, x] = xt(() => on(Si) !== "false");
  Wt(() => tn(Si, String(v)), [v]);
  const [b, f] = xt(() => on($i) === "true"), h = t.fastPenInput ?? b;
  Wt(() => tn($i, String(h)), [h]);
  const [l, g] = xt(hu);
  return Wt(() => tn(Ea, JSON.stringify(l)), [l]), {
    drawInkStyle: m,
    objectSnapEnabled: c,
    showGrid: y,
    minimapEnabled: u,
    eraserSettings: l,
    holdToShape: v,
    fastPenInput: h,
    selectInkStyle: (X) => {
      var N;
      t.drawInkStyle === void 0 && n(X), (N = t.onDrawInkStyleChange) == null || N.call(t, X);
    },
    selectObjectSnap: (X) => {
      var N;
      t.objectSnapEnabled === void 0 && o(X), (N = t.onObjectSnapEnabledChange) == null || N.call(t, X);
    },
    selectShowGrid: (X) => {
      var N;
      t.showGrid === void 0 && a(X), (N = t.onShowGridChange) == null || N.call(t, X);
    },
    selectMinimap: (X) => {
      var N;
      t.showMinimap === void 0 && p(X), (N = t.onShowMinimapChange) == null || N.call(t, X);
    },
    selectEraserSettings: (X) => g((N) => ({ ...N, ...X })),
    selectHoldToShape: x,
    selectFastPenInput: (X) => {
      var N;
      t.fastPenInput === void 0 && f(X), (N = t.onFastPenInputChange) == null || N.call(t, X);
    }
  };
}
const La = "chois_canvas_pen_memory", pu = [2, 4, 6, 8], mu = /^#[0-9a-f]{6}$/i, Kr = {
  pen: { color: "ink", strokeWidth: 4 },
  highlighter: { color: "yellow", strokeWidth: 4 }
};
function Ci(t, e) {
  if (typeof t != "object" || t === null) return e;
  const n = t, r = typeof n.color == "string" && xr.includes(n.color) ? n.color : e.color, o = pu.includes(n.strokeWidth) ? n.strokeWidth : e.strokeWidth, i = typeof n.customColor == "string" && mu.test(n.customColor) ? n.customColor : void 0;
  return i ? { color: r, customColor: i, strokeWidth: o } : { color: r, strokeWidth: o };
}
function xu(t) {
  const e = t ? {
    pen: { ...Kr.pen, strokeWidth: t },
    highlighter: { ...Kr.highlighter, strokeWidth: t }
  } : Kr;
  try {
    if (typeof window > "u") return e;
    const n = window.localStorage.getItem(La);
    if (!n) return e;
    const r = JSON.parse(n);
    return { pen: Ci(r.pen, e.pen), highlighter: Ci(r.highlighter, e.highlighter) };
  } catch {
    return e;
  }
}
function gu(t) {
  try {
    typeof window < "u" && window.localStorage.setItem(La, JSON.stringify(t));
  } catch {
  }
}
function Td(t, e) {
  const n = new Map(t.map((a) => [a.id, a])), r = [], o = /* @__PURE__ */ new Set();
  for (const a of e) {
    o.add(a.id);
    const s = n.get(a.id);
    s !== a && (s && JSON.stringify(s) === JSON.stringify(a) || r.push(a));
  }
  const i = t.filter((a) => !o.has(a.id)).map((a) => a.id);
  return { upserts: r, removes: i };
}
function vu(t) {
  return t.upserts.length === 0 && t.removes.length === 0;
}
function sr(t, e) {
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
function yu(t, e) {
  const n = new Set(e);
  if (n.size === 0) return [];
  for (const r of t)
    n.has(r.id) || (r.parentId && n.has(r.parentId) || r.type === "arrow" && (r.fromId && n.has(r.fromId) || r.toId && n.has(r.toId))) && n.add(r.id);
  return [...n];
}
function bu(t, e) {
  if (t === e) return !0;
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n += 1) if (t[n] !== e[n]) return !1;
  return !0;
}
function Ii(t, e, n, r) {
  const o = t.map((p) => sr(p, e)), i = r === "undo" ? [...o].reverse() : o, a = [];
  let s = n;
  for (const p of i)
    bu(p, s) || (a.push(p), s = p);
  return r === "undo" ? a.reverse() : a;
}
const Xi = 2e3;
function wu({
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
  const m = gt(null), c = gt(null), [y, u] = xt([]), v = i !== void 0 && a !== void 0, x = gt(/* @__PURE__ */ new WeakMap()), b = Xe(() => {
    const Z = x.current;
    return (v ? i ?? [] : y).map((ct) => {
      let mt = Z.get(ct);
      return mt === void 0 && (mt = sn(ct), Z.set(ct, mt)), mt;
    }).filter((ct) => ct !== null);
  }, [v, i, y]), f = gt(a);
  f.current = a;
  const h = Ot((Z) => {
    const ct = f.current;
    if (!ct) {
      u(Z);
      return;
    }
    ct(typeof Z == "function" ? Z : () => Z);
  }, []), [l, g] = xt({ x: -400, y: -300, z: 1 }), [d, S] = xt(/* @__PURE__ */ new Set()), [k, C] = xt(null), [$, w] = xt({ kind: "none" }), [X, N] = xt(!1), [I, D] = xt([]), [O, F] = xt(""), [_, z] = xt(!1), [et, wt] = xt(null), [Mt, vt] = xt(!1), [at, ht] = xt(n ?? r ?? "blue"), kt = n ?? at, $t = gt(o);
  $t.current = o;
  const K = Ot((Z) => {
    ht((ct) => {
      var J;
      const mt = typeof Z == "function" ? Z(ct) : Z;
      return (J = $t.current) == null || J.call($t, mt), mt;
    });
  }, []), [U, j] = xt(ir), V = gt(kt);
  V.current = kt;
  const B = gt([]), A = gt([]), Q = gt(null), Ft = gt(/* @__PURE__ */ new Map()), Y = gt(null), R = gt(null), q = gt([]), nt = gt(/* @__PURE__ */ new Set()), rt = gt(b), zt = gt(l), ft = gt(e), L = gt(d), T = gt(k), ut = gt(!1);
  rt.current = b, zt.current = l, ft.current = e, L.current = d, T.current = k;
  const ot = Ot((Z) => {
    var ct;
    ut.current = Z, Z && typeof window < "u" && ((ct = window.getSelection()) == null || ct.removeAllRanges()), vt(Z);
  }, []), [It] = xt(() => xu(p)), [_t, ee] = xt(It.pen.color), [yt, pt] = xt(It.highlighter.color), Ct = e === "highlighter" ? yt : _t, Nt = gt(Ct);
  Nt.current = Ct;
  const [dt, Ht] = xt(It.pen.customColor), [Vt, ne] = xt(It.highlighter.customColor), [Ne, Tt] = xt(It.pen.strokeWidth), [Gt, ce] = xt(It.highlighter.strokeWidth), qt = e === "highlighter" ? Gt : Ne, Pe = Ot((Z) => {
    ft.current === "highlighter" ? ce(Z) : Tt(Z);
  }, []);
  Wt(() => {
    gu({
      pen: { color: _t, ...dt ? { customColor: dt } : {}, strokeWidth: Ne },
      highlighter: {
        color: yt,
        ...Vt ? { customColor: Vt } : {},
        strokeWidth: Gt
      }
    });
  }, [_t, dt, Ne, yt, Vt, Gt]);
  const ye = e === "highlighter" ? Vt : dt, be = gt(ye);
  be.current = ye;
  const we = Ot((Z) => {
    ft.current === "highlighter" ? (pt(Z), ne(void 0)) : (ee(Z), Ht(void 0));
  }, []), Sn = Ot((Z) => {
    ft.current === "highlighter" ? ne(Z) : Ht(Z);
  }, []), ln = gt({ kind: "none" }), Ee = Ot((Z) => {
    ln.current = Z, w(Z);
  }, []), le = Ot((Z) => {
    L.current = Z, S(Z);
  }, []);
  ge(() => {
    var ct;
    const Z = /* @__PURE__ */ new Set();
    L.current = Z, T.current = null, Ft.current.clear(), B.current = [], A.current = [], Q.current = null, R.current = null, q.current = [], nt.current.clear(), ut.current = !1, Ee({ kind: "none" }), S(Z), C(null), N(!1), D([]), wt(null), vt(!1), F(""), (ct = m.current) == null || ct.focus();
  }, [Ee, t]), Wt(() => {
    let Z = !1;
    const ct = () => {
      const J = vl();
      Z || j(J);
    };
    if (ct(), typeof document > "u" || !("fonts" in document)) return;
    const mt = () => ct();
    return document.fonts.addEventListener("loadingdone", mt), () => {
      Z = !0, document.fonts.removeEventListener("loadingdone", mt);
    };
  }, [t]);
  const Re = (k ? b.find((Z) => Z.id === k) : void 0) !== void 0;
  ge(() => {
    if (!k || !Re) return;
    const Z = () => {
      const mt = c.current, J = rt.current.find((me) => me.id === k);
      if (!mt || !J || (mt.dataset.seeded !== k && (mt.innerHTML = gr(J), mt.dataset.seeded = k), document.activeElement === mt)) return;
      mt.focus();
      const jt = document.createRange();
      jt.selectNodeContents(mt), jt.collapse(!1);
      const Qt = window.getSelection();
      Qt == null || Qt.removeAllRanges(), Qt == null || Qt.addRange(jt);
    };
    Z();
    const ct = requestAnimationFrame(Z);
    return () => cancelAnimationFrame(ct);
  }, [k, Re]);
  const fe = Ot((Z) => {
    h((ct) => {
      const mt = typeof Z == "function" ? Z(ct) : Z;
      return B.current.push(ct), B.current.length > 100 && B.current.shift(), A.current = [], mt;
    }), s();
  }, [s]), E = Ot((Z) => {
    if (Z.length === 0) return;
    let ct = rt.current;
    for (const mt of Z)
      B.current.push(ct), ct = [...ct, mt];
    B.current.length > 100 && B.current.splice(0, B.current.length - 100), A.current = [], h((mt) => [...mt, ...Z]), s();
  }, [s, h]), it = Ot((Z) => {
    const ct = new Set(rt.current.filter((mt) => !mt.locked && Z.has(mt.id)).map((mt) => mt.id));
    return ct.size === 0 ? !1 : (fe((mt) => mt.filter((J) => ct.has(J.id) || J.parentId && ct.has(J.parentId) ? !1 : J.type !== "arrow" ? !0 : !(J.fromId && ct.has(J.fromId)) && !(J.toId && ct.has(J.toId)))), le(/* @__PURE__ */ new Set()), F(`${ct.size}개 삭제됨`), !0);
  }, [fe, le]), bt = Ot(() => {
    Q.current = rt.current;
  }, []), Pt = Ot(() => {
    const Z = Q.current;
    Q.current = null, !(!Z || Z === rt.current) && (B.current.push(Z), B.current.length > 100 && B.current.shift(), A.current = [], s());
  }, [s]), pe = Ot(() => {
    const Z = Q.current;
    Q.current = null, !(!Z || Z === rt.current) && (rt.current = Z, h(Z));
  }, [h]), Le = Ot((Z) => {
    const ct = [], mt = [], J = (Yt) => ({ applied: Yt, skipped: ct, rejected: mt });
    if (!Z || typeof Z != "object") return J(0);
    const jt = Z, Qt = Array.isArray(jt.upserts) ? jt.upserts.slice(0, Xi) : [], me = Array.isArray(jt.removes) ? jt.removes.slice(0, Xi) : [], Ge = T.current, $n = rt.current, Kn = new Map($n.map((Yt) => [Yt.id, Yt])), Ve = /* @__PURE__ */ new Map();
    for (const Yt of Qt) {
      const Rt = sn(Yt);
      if (!Rt) {
        const hn = Yt && typeof Yt == "object" ? Yt.id : void 0;
        typeof hn == "string" && mt.push(hn);
        continue;
      }
      if (Rt.id === Ge) {
        ct.push(Rt.id);
        continue;
      }
      const dn = Kn.get(Rt.id);
      dn && JSON.stringify(dn) === JSON.stringify(Rt) || Ve.set(Rt.id, Rt);
    }
    const qe = /* @__PURE__ */ new Set();
    for (const Yt of me)
      if (typeof Yt == "string") {
        if (Yt === Ge) {
          ct.push(Yt);
          continue;
        }
        qe.add(Yt);
      }
    const Cn = yu($n, [...qe]).filter((Yt) => Yt !== Ge), In = new Set(Cn);
    for (const Yt of In) Ve.delete(Yt);
    const ke = { upserts: [...Ve.values()], removes: Cn };
    if (vu(ke)) return J(0);
    const un = Ve.size + Cn.filter((Yt) => Kn.has(Yt)).length;
    if (un === 0) return J(0);
    if (rt.current = sr($n, ke), h((Yt) => {
      const Rt = sr(Yt, ke);
      return B.current = Ii(B.current, ke, Rt, "undo"), A.current = Ii(A.current, ke, Rt, "redo"), Q.current && (Q.current = sr(Q.current, ke)), Rt;
    }), In.size > 0) {
      const Yt = L.current, Rt = new Set([...Yt].filter((dn) => !In.has(dn)));
      Rt.size !== Yt.size && le(Rt);
    }
    return J(un);
  }, [le, h]), Ue = Ot((Z, ct) => {
    var jt;
    const mt = (jt = m.current) == null ? void 0 : jt.getBoundingClientRect(), J = zt.current;
    return mt ? { x: (Z - mt.left) / J.z + J.x, y: (ct - mt.top) / J.z + J.y } : { x: 0, y: 0 };
  }, []), Mr = Ot(() => {
    var mt;
    const Z = (mt = m.current) == null ? void 0 : mt.getBoundingClientRect(), ct = zt.current;
    return Z ? { x: ct.x + Z.width / 2 / ct.z, y: ct.y + Z.height / 2 / ct.z } : { x: 0, y: 0 };
  }, []), Hn = Ot((Z) => {
    const ct = new Set(rt.current.filter((J) => Z.has(J.id) && J.groupId).map((J) => J.groupId));
    if (ct.size === 0) return Z;
    const mt = new Set(Z);
    for (const J of rt.current) J.groupId && ct.has(J.groupId) && mt.add(J.id);
    return mt;
  }, []);
  return {
    containerRef: m,
    editorRef: c,
    localShapes: y,
    setLocalShapes: u,
    controlled: v,
    shapes: b,
    setShapes: h,
    camera: l,
    setCamera: g,
    cameraRef: zt,
    selected: d,
    setSelected: S,
    selectedRef: L,
    editingId: k,
    setEditingId: C,
    editingIdRef: T,
    interaction: $,
    interactionRef: ln,
    applyInteraction: Ee,
    isSpaceDown: X,
    setIsSpaceDown: N,
    guides: I,
    setGuides: D,
    announcement: O,
    setAnnouncement: F,
    showInspectorPalette: _,
    setShowInspectorPalette: z,
    eraserPos: et,
    setEraserPos: wt,
    isPenMode: Mt,
    setIsPenMode: ot,
    penModeRef: ut,
    activeColor: kt,
    setActiveColor: K,
    activeColorRef: V,
    drawColor: Ct,
    setDrawColor: we,
    drawColorRef: Nt,
    drawCustomColor: ye,
    setDrawCustomColor: Sn,
    drawCustomColorRef: be,
    drawStrokeWidth: qt,
    setDrawStrokeWidth: Pe,
    installedFontFamilies: U,
    pointers: Ft,
    past: B,
    future: A,
    selectNow: le,
    commit: fe,
    deleteSelection: it,
    beginHistory: bt,
    endHistory: Pt,
    cancelHistory: pe,
    applyRemoteChanges: Le,
    toPage: Ue,
    viewportCentre: Mr,
    expandToGroups: Hn,
    toolRef: ft,
    shapesRef: rt,
    liveStrokeCanvasRef: Y,
    activeDrawRef: R,
    pendingDrawsRef: q,
    queuedDrawIdsRef: nt,
    commitDrawBatch: E
  };
}
function ku({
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
  selected: c,
  editingId: y,
  textualTypes: u,
  onZoomChange: v,
  onSelectionChange: x,
  onLocalCursor: b,
  toPage: f
}) {
  Wt(() => {
    v == null || v(e.z);
  }, [e.z, v]), Wt(() => {
    const w = t.current;
    if (!w) return;
    const X = (N) => {
      if (N.preventDefault(), w.dataset.canvasPresenting !== "true")
        if (N.ctrlKey || N.metaKey) {
          const I = w.getBoundingClientRect();
          a((D) => {
            const O = Math.min(p, Math.max(s, D.z * Math.exp(-N.deltaY * 0.01))), F = N.clientX - I.left, _ = N.clientY - I.top;
            return { x: D.x + F / D.z - F / O, y: D.y + _ / D.z - _ / O, z: O };
          });
        } else
          a((I) => ({ ...I, x: I.x + N.deltaX / I.z, y: I.y + N.deltaY / I.z }));
    };
    return w.addEventListener("wheel", X, { passive: !1 }), () => w.removeEventListener("wheel", X);
  }, [t, p, s, a]);
  const h = Xe(() => {
    const w = m.filter((X) => c.has(X.id));
    return {
      count: w.length,
      canGroup: w.length > 1,
      canUngroup: w.some((X) => !!X.groupId),
      isTextual: w.length === 1 && u.includes(w[0].type),
      selectedIds: w.map((X) => X.id)
    };
  }, [c, m, u]);
  Wt(() => {
    x == null || x(h);
  }, [x, h]);
  const l = Xe(() => {
    if (y) {
      const X = m.find((N) => N.id === y);
      return X && X.type !== "image" && X.type !== "draw" ? [X] : [];
    }
    const w = m.filter((X) => c.has(X.id));
    return w.length === 1, w;
  }, [y, c, m]), g = Xe(() => l.length === 0 ? null : l[0] ?? null, [l]), d = gt(0), [S, k] = xt(null);
  return { selectionInfo: h, inspectorSelection: l, inspectorShape: g, hoveredShapeId: S, onContainerPointerMove: (w) => {
    if (r.current === "select" && n.current.kind === "none" && o.current.size === 0 && w.pointerType !== "touch") {
      const X = f(w.clientX, w.clientY), N = i.current, I = new Map(N.map((F) => [F.id, F])), D = [...N].reverse().find((F) => dr.includes(F.type) && bn(F, X.x, X.y, e.z, I, N)), O = (D == null ? void 0 : D.id) ?? null;
      O !== S && k(O);
    } else S !== null && k(null);
    if (b) {
      const X = performance.now();
      if (X - d.current < 60) return;
      d.current = X, b(f(w.clientX, w.clientY));
    }
  }, onContainerPointerLeave: () => {
    S !== null && k(null), b == null || b(null);
  } };
}
function fr(t, e) {
  const n = new Set(e);
  for (const r of t) r.parentId && e.has(r.parentId) && n.add(r.id);
  return n;
}
const kr = (t) => ({ x: t.x + t.w / 2, y: t.y + t.h / 2 });
function Mu(t) {
  const e = [t.x, t.x + t.w], n = [t.y, t.y + t.h], r = t.rotation ?? 0;
  if (!r) return { minX: Math.min(...e), minY: Math.min(...n), maxX: Math.max(...e), maxY: Math.max(...n) };
  const o = kr(t), i = Math.cos(r), a = Math.sin(r), s = [[e[0], n[0]], [e[1], n[0]], [e[1], n[1]], [e[0], n[1]]].map(([p, m]) => vn({ x: p, y: m }, o, i, a));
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
}, io = (t) => t.type === "draw" || t.type === "arrow";
function Ta(t, e) {
  const n = t.filter((o) => e.has(o.id));
  if (n.length === 0) return null;
  if (n.length === 1 && !io(n[0])) return kr(n[0]);
  const r = n.map(Mu).reduce((o, i) => ({
    minX: Math.min(o.minX, i.minX),
    minY: Math.min(o.minY, i.minY),
    maxX: Math.max(o.maxX, i.maxX),
    maxY: Math.max(o.maxY, i.maxY)
  }));
  return { x: (r.minX + r.maxX) / 2, y: (r.minY + r.maxY) / 2 };
}
function ao(t, e, n, r) {
  const o = fr(t, e), i = Math.cos(n), a = Math.sin(n);
  return t.map((s) => {
    var c;
    if (!o.has(s.id) || s.locked || n === 0) return s;
    if (s.type === "draw" && s.points) {
      const y = s.points.map(([f, h]) => {
        const l = vn({ x: f, y: h }, r, i, a);
        return [l.x, l.y];
      }), u = y.map((f) => f[0]), v = y.map((f) => f[1]), x = Math.min(...u), b = Math.min(...v);
      return { ...s, points: y, x, y: b, w: Math.max(...u) - x, h: Math.max(...v) - b };
    }
    if (s.type === "arrow") {
      if (s.fromId || s.toId) return s;
      const y = vn({ x: s.x, y: s.y }, r, i, a), u = vn({ x: s.x + s.w, y: s.y + s.h }, r, i, a);
      return {
        ...s,
        x: y.x,
        y: y.y,
        w: u.x - y.x,
        h: u.y - y.y,
        orthogonalWaypoints: (c = s.orthogonalWaypoints) == null ? void 0 : c.map((v) => vn(v, r, i, a))
      };
    }
    const p = kr(s), m = vn(p, r, i, a);
    return {
      ...s,
      x: s.x + m.x - p.x,
      y: s.y + m.y - p.y,
      rotation: (s.rotation ?? 0) + n
    };
  });
}
function Su(t, e, n) {
  if (n === 0) {
    let o = t;
    for (const i of t)
      !e.has(i.id) || i.locked || io(i) || !i.rotation || (o = ao(o, /* @__PURE__ */ new Set([i.id]), -i.rotation, kr(i)));
    return o.map((i) => e.has(i.id) && !io(i) && i.rotation !== void 0 && Math.abs(i.rotation) < 1e-9 ? { ...i, rotation: void 0 } : i);
  }
  const r = Ta(t, e);
  return r ? ao(t, e, n, r) : t;
}
function $u(t, e, n) {
  const r = fr(t, e), o = [...t];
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
const Cu = 2048, Iu = 480;
function Xu(t, e) {
  const n = Math.min(1, Iu / Math.max(t, e, 1));
  return { w: Math.max(1, Math.round(t * n)), h: Math.max(1, Math.round(e * n)) };
}
function zu(t) {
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
async function Nu() {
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
async function Yu(t) {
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
async function Pu(t, e = "붙여넣은 이미지") {
  const n = await Yu(t);
  try {
    const r = Math.min(1, Cu / Math.max(n.width, n.height, 1)), o = Math.max(1, Math.round(n.width * r)), i = Math.max(1, Math.round(n.height * r)), a = document.createElement("canvas");
    a.width = o, a.height = i;
    const s = a.getContext("2d");
    if (!s) throw new Error("이미지를 그릴 수 없습니다.");
    return s.drawImage(n.source, 0, 0, o, i), { src: t.type === "image/png" ? a.toDataURL("image/png") : a.toDataURL("image/jpeg", 0.9), fileName: e, ...Xu(n.width, n.height) };
  } finally {
    n.close();
  }
}
const Da = (t) => ({
  x: t.x + t.w / 2,
  y: t.y + t.h / 2
});
function Eu(t) {
  return {
    minX: Math.min(t.x, t.x + t.w),
    minY: Math.min(t.y, t.y + t.h),
    maxX: Math.max(t.x, t.x + t.w),
    maxY: Math.max(t.y, t.y + t.h)
  };
}
function zi(t) {
  const e = t.rotation ?? 0, n = Eu(t);
  if (!e) return n;
  const r = Da(t), o = Math.cos(e), i = Math.sin(e), a = [
    [n.minX, n.minY],
    [n.maxX, n.minY],
    [n.maxX, n.maxY],
    [n.minX, n.maxY]
  ].map(([m, c]) => {
    const y = m - r.x, u = c - r.y;
    return [r.x + y * o - u * i, r.y + y * i + u * o];
  }), s = a.map((m) => m[0]), p = a.map((m) => m[1]);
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
function Fa(t, e) {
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
    const v = zi(u);
    for (const x of t) {
      if (x.id === u.id || x.locked || i.has(x.id)) continue;
      const b = Da(x);
      b.x >= v.minX && b.x <= v.maxX && b.y >= v.minY && b.y <= v.maxY && i.add(x.id);
    }
  }
  if (i.size === 0) return [];
  const a = /* @__PURE__ */ new Map(), s = (u) => {
    const v = a.get(u);
    if (v === void 0)
      return a.set(u, u), u;
    if (v === u) return u;
    const x = s(v);
    return a.set(u, x), x;
  }, p = (u, v) => {
    const x = s(u), b = s(v);
    x !== b && a.set(x, b);
  }, m = /* @__PURE__ */ new Map();
  for (const u of t) {
    if (!i.has(u.id) || !u.groupId) continue;
    const v = m.get(u.groupId);
    v ? v.push(u.id) : m.set(u.groupId, [u.id]);
  }
  for (const u of m.values()) {
    const v = u[0];
    for (let x = 1; x < u.length; x++) p(v, u[x]);
  }
  for (const u of t)
    !i.has(u.id) || u.parentId === void 0 || i.has(u.parentId) && p(u.id, u.parentId);
  const c = /* @__PURE__ */ new Map();
  for (const u of i) {
    const v = s(u), x = c.get(v);
    x ? x.push(u) : c.set(v, [u]);
  }
  const y = [];
  for (const u of c.values()) {
    let v = 1 / 0, x = 1 / 0, b = -1 / 0, f = -1 / 0;
    for (const h of u) {
      const l = r.get(h);
      if (!l) continue;
      const g = zi(l);
      g.minX < v && (v = g.minX), g.minY < x && (x = g.minY), g.maxX > b && (b = g.maxX), g.maxY > f && (f = g.maxY);
    }
    y.push({ ids: new Set(u), box: { minX: v, minY: x, maxX: b, maxY: f } });
  }
  return y;
}
function Oa(t, e, n) {
  var r;
  return {
    ...t,
    x: t.x + e,
    y: t.y + n,
    points: (r = t.points) == null ? void 0 : r.map(([o, i]) => [o + e, i + n]),
    ...t.type === "arrow" && t.orthogonalWaypoints ? { orthogonalWaypoints: t.orthogonalWaypoints.map((o) => ({ x: o.x + e, y: o.y + n })) } : {}
  };
}
function Tu(t, e, n) {
  const r = Fa(t, e);
  if (r.length < 2) return t;
  let o = 1 / 0, i = 1 / 0, a = -1 / 0, s = -1 / 0;
  for (const c of r)
    c.box.minX < o && (o = c.box.minX), c.box.minY < i && (i = c.box.minY), c.box.maxX > a && (a = c.box.maxX), c.box.maxY > s && (s = c.box.maxY);
  const p = { minX: o, minY: i, maxX: a, maxY: s }, m = /* @__PURE__ */ new Map();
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
      for (const v of c.ids) m.set(v, { dx: y, dy: u });
  }
  return m.size === 0 ? t : t.map((c) => {
    const y = m.get(c.id);
    return y ? Oa(c, y.dx, y.dy) : c;
  });
}
function Du(t, e, n) {
  const r = Fa(t, e);
  if (r.length < 3) return t;
  const o = n === "horizontal", i = [...r].sort((b, f) => o ? b.box.minX - f.box.minX : b.box.minY - f.box.minY), a = i[0], s = i[i.length - 1], p = i.slice(1, -1), m = o ? a.box.maxX : a.box.maxY, c = o ? s.box.minX : s.box.minY, y = p.reduce((b, f) => b + (o ? f.box.maxX - f.box.minX : f.box.maxY - f.box.minY), 0), u = (c - m - y) / (i.length - 1), v = /* @__PURE__ */ new Map();
  let x = m + u;
  for (const b of p) {
    const f = x - (o ? b.box.minX : b.box.minY), h = o ? b.box.maxX - b.box.minX : b.box.maxY - b.box.minY, l = o ? { dx: f, dy: 0 } : { dx: 0, dy: f };
    for (const g of b.ids) v.set(g, l);
    x += h + u;
  }
  return v.size === 0 ? t : t.map((b) => {
    const f = v.get(b.id);
    return f ? Oa(b, f.dx, f.dy) : b;
  });
}
function Ln(t) {
  if (t.length === 0) return null;
  let e = 1 / 0, n = 1 / 0, r = -1 / 0, o = -1 / 0;
  for (const i of t) {
    const a = Et(i);
    e = Math.min(e, a.minX), n = Math.min(n, a.minY), r = Math.max(r, a.maxX), o = Math.max(o, a.maxY);
  }
  return { minX: e, minY: n, maxX: r, maxY: o };
}
function _a(t, e, n, r, o, i) {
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
  return _a(t, e, n, r, o, 80);
}
function Br(t, e, n, r) {
  return { x: t.x - e / 2 / r, y: t.y - n / 2 / r, z: r };
}
function Fu(t, e, n, r) {
  return t.minX >= e.x && t.maxX <= e.x + n / e.z && t.minY >= e.y && t.maxY <= e.y + r / e.z;
}
const Aa = (t) => ({
  id: "view",
  version: 1,
  shapes: t
});
function so(t) {
  return t.filter((e) => e.type === "frame").map((e) => ({ id: e.id, name: Mn(e) }));
}
function Ou(t, e) {
  return vc(Aa(t), e);
}
function _u(t, e, n) {
  return yc(Aa(t), e, n);
}
function Wa(t) {
  const e = t.filter((n) => !(n.type === "arrow" && (n.fromId || n.toId)));
  return Ln(e.length > 0 ? e : t);
}
function jr(t, e, { dx: n, dy: r, externalRefs: o }) {
  const i = t.map(() => e()), a = /* @__PURE__ */ new Map();
  t.forEach((m, c) => {
    a.has(m.id) || a.set(m.id, i[c]);
  });
  const s = /* @__PURE__ */ new Map(), p = (m) => {
    if (m)
      return a.get(m) ?? (o === "keep" ? m : void 0);
  };
  return t.map((m, c) => {
    var u;
    let y = m.groupId;
    return y && (s.has(y) || s.set(y, e("g")), y = s.get(y)), {
      ...m,
      id: i[c],
      parentId: p(m.parentId),
      fromId: p(m.fromId),
      toId: p(m.toId),
      x: m.x + n,
      y: m.y + r,
      groupId: y,
      locked: void 0,
      points: (u = m.points) == null ? void 0 : u.map(([v, x]) => [v + n, x + r]),
      orthogonalWaypoints: m.type === "arrow" && m.orthogonalWaypoints ? m.orthogonalWaypoints.map((v) => ({ x: v.x + n, y: v.y + r })) : void 0
    };
  });
}
const er = 24, Ha = "choi01-canvas-selection";
function Au(t) {
  var e;
  return {
    ...t,
    points: (e = t.points) == null ? void 0 : e.map(([n, r]) => [n, r]),
    orthogonalWaypoints: t.type === "arrow" && t.orthogonalWaypoints ? t.orthogonalWaypoints.map((n) => ({ ...n })) : void 0
  };
}
function Wu(t) {
  try {
    const e = JSON.parse(t);
    return !e || typeof e != "object" || !("marker" in e) || e.marker !== Ha || !("shapes" in e) || !Array.isArray(e.shapes) ? null : e.shapes.map((n) => ta(n));
  } catch {
    return null;
  }
}
function Hu({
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
  return Xe(() => {
    const c = () => (m == null ? void 0 : m()) ?? { x: 0, y: 0 }, y = (h, l) => {
      o((g) => [...g, ...h]), e.current = [...e.current, ...h], a(new Set(h.map((g) => g.id))), s(l);
    }, u = async (h) => {
      const l = await Promise.all(h.map((k) => Pu(k).catch(() => null))), g = c();
      let d = g.y;
      const S = [];
      for (const k of l) {
        if (!k) continue;
        const C = sn({ id: p(), type: "image", ...k, x: g.x - k.w / 2, y: d - (S.length === 0 ? k.h / 2 : 0) });
        C && (S.push(C), d = C.y + k.h + 32);
      }
      return S.length === 0 ? (s("이미지를 붙여넣지 못했습니다"), !1) : (y(S, String(S.length) + "개 이미지 붙여넣음"), !0);
    }, v = (h) => {
      const l = h.replace(/\r\n?/g, `
`).split(`
`), g = Math.max(...l.map(($) => $.length)), d = Math.min(480, Math.max(120, g * 9 + 24)), S = Math.max(44, l.length * 24 + 20), k = c(), C = sn({ id: p(), type: "text", x: k.x - d / 2, y: k.y - S / 2, w: d, h: S, text: h });
      return C ? (y([C], "텍스트 붙여넣음"), !0) : !1;
    }, x = (h) => {
      const l = jr(h, p, { dx: er, dy: er, externalRefs: "keep" });
      o((g) => [...g, ...l]), a(new Set(l.map((g) => g.id))), s(String(l.length) + "개 붙여넣음");
    }, b = (h, l) => {
      const g = h.map((C) => sn(C)).filter((C) => C !== null), d = Wa(g);
      if (!d) return [];
      const S = c(), k = jr(g, p, {
        dx: S.x - (d.minX + d.maxX) / 2,
        dy: S.y - (d.minY + d.maxY) / 2,
        externalRefs: "drop"
      });
      return y(k, l ?? String(k.length) + "개 추가됨"), k;
    }, f = async (h) => {
      if (h.images.length > 0) return u(h.images);
      const l = h.text ? Wu(h.text) : null;
      if (l && l.length > 0)
        return x(l), !0;
      if (h.text && h.text.trim()) return v(h.text);
      const g = n.current;
      return g && g.length > 0 ? (x(g), !0) : !1;
    };
    return {
      pasteContent: f,
      insertShapesAtCentre: b,
      pasteClipboard: async () => {
        const h = await Nu();
        if (h && await f(h)) return;
        const l = n.current;
        if (l && l.length > 0) {
          x(l);
          return;
        }
        s("붙여넣을 내용이 없습니다");
      },
      copySelected: () => {
        var g;
        const h = fr(e.current, r.current), l = e.current.filter((d) => h.has(d.id)).map(Au);
        l.length !== 0 && (n.current = l, typeof navigator < "u" && ((g = navigator.clipboard) != null && g.writeText) && navigator.clipboard.writeText(JSON.stringify({ marker: Ha, shapes: l })).catch(() => {
        }), s(String(l.length) + "개 복사됨"));
      },
      rotateSelected: (h) => {
        const l = r.current;
        l.size !== 0 && (o((g) => Su(g, l, h)), s(h === 0 ? "회전 초기화됨" : "회전됨"));
      },
      alignSelected: (h) => {
        const l = r.current;
        if (l.size < 2) return;
        const g = e.current, d = Tu(g, l, h);
        d !== g && (o(d), s("정렬됨"));
      },
      distributeSelected: (h) => {
        const l = r.current;
        if (l.size < 3) return;
        const g = e.current, d = Du(g, l, h);
        d !== g && (o(d), s("간격 정렬됨"));
      },
      reorderSelected: (h) => {
        const l = r.current;
        l.size !== 0 && (o((g) => $u(g, l, h)), s("레이어 순서 변경됨"));
      },
      deleteSelected: () => {
        i(r.current);
      },
      toggleLocked: () => {
        const h = r.current;
        if (h.size === 0) return;
        const l = e.current.filter((g) => h.has(g.id)).every((g) => g.locked);
        o((g) => g.map((d) => h.has(d.id) ? { ...d, locked: !l || void 0 } : d)), s(l ? "잠금 해제됨" : "잠김");
      },
      duplicateSelected: () => {
        const h = fr(e.current, r.current);
        if (h.size === 0) return;
        const l = jr(
          e.current.filter((g) => h.has(g.id)),
          p,
          { dx: er, dy: er, externalRefs: "keep" }
        );
        o((g) => [...g, ...l]), a(new Set(l.map((g) => g.id))), s(`${l.length}개 복제됨`);
      },
      group: () => {
        var g;
        const h = r.current;
        if (h.size < 2) return;
        const l = p("g");
        o((d) => d.map((S) => h.has(S.id) ? { ...S, groupId: l } : S)), s(`${h.size}개 그룹화됨`), (g = t.current) == null || g.focus();
      },
      ungroup: () => {
        var l;
        const h = r.current;
        h.size !== 0 && (o((g) => g.map((d) => h.has(d.id) ? { ...d, groupId: void 0 } : d)), s("그룹 해제됨"), (l = t.current) == null || l.focus());
      }
    };
  }, [n, o, t, p, i, a, r, s, e, m]);
}
function Ka(t, e, n = t) {
  if (t.length === 0) return null;
  const r = new Map(n.map((f) => [f.id, f])), o = /* @__PURE__ */ new Map(), i = (f) => {
    const h = o.get(f.id);
    if (h) return h;
    const l = ve(f, r, n);
    return o.set(f.id, l), l;
  }, a = (f) => {
    var g;
    if (f.type !== "arrow") return Et(f);
    const h = i(f), l = (g = h.pathPoints) != null && g.length ? h.pathPoints : h.routing === "curved" ? [h.start, h.control, h.end] : [h.start, h.end];
    return {
      minX: Math.min(...l.map((d) => d.x)),
      minY: Math.min(...l.map((d) => d.y)),
      maxX: Math.max(...l.map((d) => d.x)),
      maxY: Math.max(...l.map((d) => d.y))
    };
  };
  let s = 1 / 0, p = 1 / 0, m = -1 / 0, c = -1 / 0;
  for (const f of t) {
    const h = a(f);
    s = Math.min(s, h.minX), p = Math.min(p, h.minY), m = Math.max(m, h.maxX), c = Math.max(c, h.maxY);
  }
  const y = 40, u = m - s + y * 2, v = c - p + y * 2;
  if (!Number.isFinite(u) || !Number.isFinite(v) || u > We.maxExportDimension || v > We.maxExportDimension || u * v > We.maxExportPixels) return null;
  const x = (f, h, l, g, d) => {
    const S = f.fontSize ?? l, k = Jt(f), C = va(gr(f));
    if (C.length === 0) return "";
    const $ = te(f), w = f.textAlign === "right" ? "end" : f.textAlign === "center" ? "middle" : f.textAlign === "left" ? "start" : d, X = w === "end" ? $.maxX - 12 : w === "middle" ? ($.minX + $.maxX) / 2 : $.minX + 12, N = $.minY + S + 12;
    return C.map((I, D) => {
      const O = I.map((F) => `<tspan style="${[
        F.bold ? "font-weight:700" : `font-weight:${g}`,
        F.italic ? "font-style:italic" : "",
        F.underline ? "text-decoration:underline" : ""
      ].filter(Boolean).join(";")}">${$e(F.text)}</tspan>`).join("");
      return `<text x="${X}" y="${N + D * S * 1.4}" font-family="${$e(k)}" font-size="${S}" fill="${h}" text-anchor="${w}">${O}</text>`;
    }).join("");
  }, b = t.map((f) => {
    const h = Lt[f.color ?? "blue"], l = te(f), g = he(f), d = f.rotation ? ` transform="rotate(${f.rotation * 180 / Math.PI} ${g.x} ${g.y})"` : "", S = f.strokeColor ?? (f.color ? Lt[f.color].border : st.ink);
    if (f.type === "draw" && f.points) {
      const I = ga(f), D = $e(Wn(f)), O = I.opacity === 1 ? "" : ` stroke-opacity="${I.opacity}" fill-opacity="${I.opacity}"`;
      return `<path d="${I.d}" fill="${I.filled ? D : "none"}" stroke="${I.filled ? "none" : D}" stroke-width="${I.width}"${O} stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    if (f.type === "arrow") {
      const I = i(f), D = f.strokeWidth ?? 2.5, O = Math.max(10, 8 + D * 2), F = Math.max(4, 2 + D), _ = I.routing === "orthogonal" && I.pathPoints ? I.pathPoints : null, z = _ && _.length > 1, et = z ? Zr(_) : I.routing === "curved" ? `M ${I.start.x} ${I.start.y} Q ${I.control.x} ${I.control.y} ${I.end.x} ${I.end.y}` : `M ${I.start.x} ${I.start.y} L ${I.end.x} ${I.end.y}`, wt = z ? ia(_) : I.routing === "curved" ? (() => {
        const K = kn(0.94, I.start, I.control, I.end);
        return Math.atan2(I.end.y - K.y, I.end.x - K.x);
      })() : Math.atan2(I.end.y - I.start.y, I.end.x - I.start.x), Mt = z ? On(_[0], _[1]) : I.routing === "orthogonal" && I.start.side ? I.start.side === "e" ? 0 : I.start.side === "w" ? Math.PI : I.start.side === "s" ? Math.PI / 2 : -Math.PI / 2 : On(I.start, I.end), vt = f.strokeStyle === "dashed" ? ' stroke-dasharray="8 5"' : f.strokeStyle === "dotted" ? ' stroke-dasharray="1.5 4"' : "", at = (K, U, j, V) => {
        if (K === "dot") return `<circle cx="${U}" cy="${j}" r="${F}" fill="${S}"/>`;
        if (K === "none") return "";
        const B = `${U - O * Math.cos(V - 0.4)},${j - O * Math.sin(V - 0.4)}`, A = `${U - O * Math.cos(V + 0.4)},${j - O * Math.sin(V + 0.4)}`;
        return `<polygon points="${U},${j} ${B} ${A}" fill="${S}"/>`;
      }, ht = I.routing === "orthogonal" && I.pathPoints ? ho(I.pathPoints) : I.bend === 0 ? { x: (I.start.x + I.end.x) / 2, y: (I.start.y + I.end.y) / 2 } : kn(0.5, I.start, I.control, I.end), kt = Mn(f), $t = kt ? `<text x="${ht.x}" y="${ht.y - 6}" text-anchor="middle" font-family="${$e(Jt(f))}" font-size="${f.fontSize ?? 12}" fill="${S}">${$e(kt)}</text>` : "";
      return `<path d="${et}" fill="none" stroke="${S}" stroke-width="${D}" stroke-linecap="round" stroke-linejoin="round"${vt}/>` + at(f.arrowEnd ?? "arrow", I.end.x, I.end.y, wt) + at(f.arrowStart ?? "none", I.start.x, I.start.y, Mt + Math.PI) + $t;
    }
    if (f.type === "image" && f.src) {
      const I = no(f.src);
      return I ? `<image href="${$e(I)}" x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}"${d}/>` : "";
    }
    if (f.type === "frame")
      return `<g${d}><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" fill="none" stroke="${st.slate400}" stroke-width="${f.strokeWidth ?? 2}" rx="4"/><text x="${l.minX}" y="${l.minY - 8}" font-family="Inter, system-ui, sans-serif" font-size="13" fill="${st.muted}">${$e(f.text ?? "프레임")}</text></g>`;
    if (f.type === "note")
      return `<g${d}><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" fill="${wn(f)}"/><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="6" fill="${h.border}"/>` + x(f, Ae(f), 14, "600", "start") + "</g>";
    if (f.type === "card") {
      const I = f.cardStyle === "glass";
      return `<g${d}><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" rx="16" fill="${I ? st.glassFill : st.slateCard}"/><text x="${l.minX + 16}" y="${l.minY + 24}" font-family="Inter, system-ui, sans-serif" font-size="10" fill="${st.slate400}">[ ${$e(f.category ?? "ENTITY")} ]</text>` + x(f, st.white, 16, "700", "start") + "</g>";
    }
    const k = f.type === "rect" || f.type === "ellipse" || f.type === "triangle" || f.type === "diamond" || f.type === "hexagon" || f.type === "star" ? f.strokeWidth ?? 2 : 2, C = wn(f), $ = da(f), w = f.type === "triangle" || f.type === "diamond" || f.type === "hexagon" || f.type === "star", X = w ? ha(f.type, l.maxX - l.minX, l.maxY - l.minY).split(" ").map((I) => {
      const [D, O] = I.split(",").map(Number);
      return `${D + l.minX},${O + l.minY}`;
    }).join(" ") : "", N = f.type === "ellipse" ? `<ellipse cx="${(l.minX + l.maxX) / 2}" cy="${(l.minY + l.maxY) / 2}" rx="${(l.maxX - l.minX) / 2}" ry="${(l.maxY - l.minY) / 2}" fill="${C}" stroke="${$}" stroke-width="${k}"/>` : w ? `<polygon points="${X}" fill="${C}" stroke="${$}" stroke-width="${k}" stroke-linejoin="round"/>` : `<rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" rx="12" fill="${C}" stroke="${$}" stroke-width="${k}"/>`;
    return `<g${d}>${N}${x(f, h.text, 14, "700", "middle")}</g>`;
  }).join(`
`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${u}" height="${v}" viewBox="${s - y} ${p - y} ${u} ${v}"><rect x="${s - y}" y="${p - y}" width="${u}" height="${v}" fill="${e ? st.canvasDark : st.canvasLight}"/>` + b + "</svg>";
}
function Ku(t, e) {
  return Ka(t, e);
}
function cr(t, e, n) {
  return Ka(
    t.filter((r) => e.has(r.id)),
    n,
    t
  );
}
async function Dn(t) {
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
  const s = 2, p = r * s, m = o * s;
  if (!Number.isSafeInteger(p) || !Number.isSafeInteger(m) || p > We.maxExportDimension || m > We.maxExportDimension || p * m > We.maxExportPixels) return null;
  const c = document.createElement("canvas");
  c.width = p, c.height = m;
  const y = c.getContext("2d");
  return y ? (y.scale(s, s), y.drawImage(a, 0, 0), new Promise((u) => {
    try {
      c.toBlob((v) => u(v), "image/png");
    } catch {
      u(null);
    }
  })) : null;
}
function Bu(t, e, n) {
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
        const x = 2 * Math.PI * u / o.length;
        o[u].x += Math.cos(x) * 10, o[u].y += Math.sin(x) * 10;
        break;
      }
  const i = new Map(o.map((u) => [u.id, u])), a = [];
  for (const u of t) {
    if (u.type !== "arrow") continue;
    const v = u.fromId ? i.get(u.fromId) : null, x = u.toId ? i.get(u.toId) : null;
    v && x && a.push([v, x]);
  }
  const s = 220, p = s * s, m = 80;
  let c = 400;
  const y = c / m;
  for (let u = 0; u < m; u++) {
    for (let v = 0; v < o.length; v++)
      o[v].vx = 0, o[v].vy = 0;
    for (let v = 0; v < o.length; v++)
      for (let x = v + 1; x < o.length; x++) {
        const b = o[v], f = o[x], h = b.x - f.x, l = b.y - f.y, g = Math.hypot(h, l) || 0.01, d = p / g, S = h / g * d, k = l / g * d;
        b.vx += S, b.vy += k, f.vx -= S, f.vy -= k;
      }
    for (const [v, x] of a) {
      const b = v.x - x.x, f = v.y - x.y, h = Math.hypot(b, f) || 0.01, l = h * h / s, g = b / h * l, d = f / h * l;
      v.vx -= g, v.vy -= d, x.vx += g, x.vy += d;
    }
    for (const v of o) {
      const x = Math.hypot(v.vx, v.vy) || 0.01, b = Math.min(x, c);
      v.x += v.vx / x * b, v.y += v.vy / x * b;
    }
    c = Math.max(0.5, c - y);
  }
  e((u) => u.map((v) => {
    const x = i.get(v.id);
    return x ? { ...v, x: x.x - v.w / 2, y: x.y - v.h / 2 } : v;
  })), n();
}
function ju(t, {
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
  e || (n.current = [], r.current = [], o(p.shapes.map(Ru))), i(p.camera), a(/* @__PURE__ */ new Set()), s(null);
}
function Ru(t) {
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
      return Uu(t);
  }
}
function Uu(t) {
  throw new wc(`Unhandled canvas shape type: ${String(t)}.`);
}
const Rr = (t) => t === "draw" || t === "highlighter";
function Gu({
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
  past: c,
  future: y,
  controlled: u,
  isDarkMode: v,
  minZoom: x,
  maxZoom: b,
  onToolChange: f,
  setSelectedStrokeWidth: h,
  onDirty: l,
  commit: g,
  selectNow: d,
  selectionActions: S,
  viewportCentre: k,
  setShapes: C,
  setLocalShapes: $,
  setCamera: w,
  setEditingId: X,
  setAnnouncement: N,
  setPenPanel: I,
  createId: D,
  addMindMapChild: O,
  addMindMapSibling: F,
  interactionRef: _,
  activeDrawRef: z,
  pendingDrawsRef: et,
  startPresentation: wt,
  stopPresentation: Mt,
  isPresenting: vt,
  applyRemoteChanges: at
}) {
  const ht = Ot((K) => {
    const U = k(), j = sn({
      id: D(),
      x: K.x ?? U.x - K.w / 2,
      y: K.y ?? U.y - K.h / 2,
      ...K
    });
    if (!j) throw new Error("Canvas could not create a valid shape.");
    return g((V) => [...V, j]), d(/* @__PURE__ */ new Set([j.id])), f("select"), N(`${j.type} 추가됨`), j;
  }, [g, D, f, d, N, k]), kt = Ot(() => Ku(n.current, v), [v, n]), $t = Ot(() => cr(
    n.current,
    (r == null ? void 0 : r.current) ?? /* @__PURE__ */ new Set(),
    v
  ), [v, r, n]);
  Ys(t, () => ({
    addNote: (K) => {
      ht({ type: "note", w: 180, h: 180, color: K, text: "" }), X(null);
    },
    addCard: (K, U, j, V) => {
      ht({ type: "card", w: 260, h: 150, text: K, category: U, cardStyle: j, color: V });
    },
    addText: () => {
      const K = ht({ type: "text", w: 220, h: 44, text: "" });
      X(K.id);
    },
    addShape: (K, U, j) => {
      ht({
        type: K,
        w: K === "ellipse" ? 220 : 200,
        h: K === "ellipse" ? 110 : 140,
        color: U,
        text: j ?? ""
      });
    },
    addArrow: () => {
      const K = k(), U = { id: D(), type: "arrow", x: K.x - 140, y: K.y, w: 280, h: 0 };
      g((j) => [...j, U]), d(/* @__PURE__ */ new Set([U.id])), f("select");
    },
    addImages: (K) => {
      const U = k();
      let j = U.y;
      const V = K.map((B) => {
        const A = sn({ id: D(), type: "image", ...B, x: U.x - B.w / 2, y: j });
        if (!A) throw new Error("Invalid canvas image.");
        return j += B.h + 32, A;
      });
      g((B) => [...B, ...V]), n.current = [...n.current, ...V], d(new Set(V.map((B) => B.id))), X(null), f("select");
    },
    addImage: (K, U, j, V) => {
      ht({ type: "image", w: j, h: V, src: K, fileName: U });
    },
    addFileCard: (K, U, j) => {
      ht({ type: "rect", w: 260, h: 120, color: "purple", text: j, src: U, fileName: K });
    },
    updateShapeText: (K, U) => {
      g((j) => j.map((V) => V.id === K && !V.locked ? { ...V, text: U, html: void 0 } : V));
    },
    setSelectedStrokeWidth: h,
    // While a pen tool is active the "active colour" is the pen colour, so
    // hosts that drive the palette through the handle see the same thing the
    // user sees on the canvas. Other tools keep the note/shape colour.
    setActiveColor: (K) => {
      Rr(i.current) ? p(K) : m(K);
    },
    getActiveColor: () => Rr(i.current) ? s.current : a.current,
    setTool: f,
    /**
     * Noteful's pen button: the first tap picks the pen, the second opens its
     * settings. From a non-ink tool it switches to `draw` and opens the panel
     * in one call (never closes it), so the panel always has an ink tool.
     */
    togglePenSettings: () => {
      if (!Rr(i.current)) {
        f("draw"), I("settings");
        return;
      }
      I((K) => K === "settings" ? null : "settings");
    },
    undo: () => {
      const K = c.current.pop();
      K && (y.current.push(n.current), C(K), d(/* @__PURE__ */ new Set()), X(null), l(), N("실행 취소"));
    },
    redo: () => {
      const K = y.current.pop();
      K && (c.current.push(n.current), C(K), d(/* @__PURE__ */ new Set()), X(null), l(), N("다시 실행"));
    },
    copySelected: S.copySelected,
    pasteClipboard: S.pasteClipboard,
    deleteSelected: S.deleteSelected,
    duplicateSelected: S.duplicateSelected,
    rotateSelected: S.rotateSelected,
    group: S.group,
    ungroup: S.ungroup,
    reorderSelected: S.reorderSelected,
    addMindMapChild: O,
    addMindMapSibling: F,
    insertShapes: (K, U) => {
      var A;
      f("select");
      const j = S.insertShapesAtCentre(K, U == null ? void 0 : U.announcement);
      if (j.length === 0) return [];
      const V = (A = e.current) == null ? void 0 : A.getBoundingClientRect(), B = Wa(j);
      return V && B && V.width > 0 && V.height > 0 && w((Q) => {
        const Ft = yn(B, V.width, V.height, x, b);
        return Ft.z < Q.z ? Ft : Q;
      }), j.map((Q) => Q.id);
    },
    zoomBy: (K) => {
      w((U) => {
        var Q;
        const j = (Q = e.current) == null ? void 0 : Q.getBoundingClientRect(), V = Math.min(b, Math.max(x, U.z * K));
        if (!j) return { ...U, z: V };
        const B = U.x + j.width / 2 / U.z, A = U.y + j.height / 2 / U.z;
        return { x: B - j.width / 2 / V, y: A - j.height / 2 / V, z: V };
      });
    },
    zoomTo: (K) => {
      w((U) => {
        var Q;
        const j = (Q = e.current) == null ? void 0 : Q.getBoundingClientRect(), V = Math.min(b, Math.max(x, K));
        if (!j) return { ...U, z: V };
        const B = U.x + j.width / 2 / U.z, A = U.y + j.height / 2 / U.z;
        return { x: B - j.width / 2 / V, y: A - j.height / 2 / V, z: V };
      });
    },
    resetZoom: () => {
      w((K) => {
        var B;
        const U = (B = e.current) == null ? void 0 : B.getBoundingClientRect();
        if (!U) return { ...K, z: 1 };
        const j = K.x + U.width / 2 / K.z, V = K.y + U.height / 2 / K.z;
        return { x: j - U.width / 2, y: V - U.height / 2, z: 1 };
      });
    },
    zoomToFit: () => {
      var Y;
      const K = n.current, U = (Y = e.current) == null ? void 0 : Y.getBoundingClientRect();
      if (K.length === 0 || !U) return;
      let j = 1 / 0, V = 1 / 0, B = -1 / 0, A = -1 / 0;
      for (const R of K) {
        const q = Et(R);
        j = Math.min(j, q.minX), V = Math.min(V, q.minY), B = Math.max(B, q.maxX), A = Math.max(A, q.maxY);
      }
      const Q = 80, Ft = Math.min(b, Math.max(
        x,
        Math.min(U.width / (B - j + Q * 2), U.height / (A - V + Q * 2))
      ));
      w({
        x: (j + B) / 2 - U.width / 2 / Ft,
        y: (V + A) / 2 - U.height / 2 / Ft,
        z: Ft
      });
    },
    listFrames: () => so(n.current),
    startPresentation: wt,
    stopPresentation: Mt,
    isPresenting: vt,
    focusShape: (K) => {
      var A;
      const U = n.current.find((Q) => Q.id === K), j = (A = e.current) == null ? void 0 : A.getBoundingClientRect();
      if (!U || !j) return;
      const V = Et(U), B = yn(V, j.width, j.height, x, b);
      w({ ...B, z: Math.min(B.z, 1) });
    },
    autoLayout: () => Bu(n.current, g, () => N("자동 배치 완료")),
    exportSvg: kt,
    exportPng: () => Dn(kt),
    exportSvgForSelection: $t,
    exportPngForSelection: () => Dn($t),
    applyRemoteChanges: at,
    getSnapshot: () => ({ version: "canvas-v1", shapes: n.current, camera: o.current }),
    isInteracting: () => ((_ == null ? void 0 : _.current.kind) ?? "none") !== "none" || !!(z != null && z.current) || ((et == null ? void 0 : et.current.length) ?? 0) > 0,
    loadSnapshot: (K) => ju(K, {
      controlled: u,
      past: c,
      future: y,
      setLocalShapes: $,
      setCamera: w,
      selectNow: d,
      setEditingId: X
    })
  }), [
    ht,
    O,
    F,
    kt,
    $t,
    g,
    D,
    v,
    b,
    x,
    l,
    f,
    S,
    d,
    w,
    X,
    $,
    h,
    C,
    N,
    k,
    u,
    I,
    wt,
    Mt,
    vt,
    at
  ]);
}
function Vu(t) {
  return t.altKey || !t.ctrlKey && !t.metaKey ? null : t.code === "KeyZ" ? t.shiftKey ? "redo" : "undo" : t.code === "KeyY" ? "redo" : null;
}
function qu(t) {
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
function Zu(t) {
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
function Ju({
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
  textualTypes: c,
  setIsSpaceDown: y,
  setEditingId: u,
  setShapes: v,
  setAnnouncement: x,
  commit: b,
  deleteSelection: f,
  selectNow: h,
  onDirty: l,
  onToolChange: g,
  viewActionsRef: d,
  createId: S,
  selectionActions: k,
  addMindMapChild: C,
  addMindMapSibling: $,
  presentingRef: w,
  presentationActionsRef: X
}) {
  const N = Ot((I, D) => {
    const O = r.current;
    O.size !== 0 && b((F) => F.map((_) => {
      var z;
      return O.has(_.id) && !_.locked ? {
        ..._,
        x: _.x + I,
        y: _.y + D,
        points: (z = _.points) == null ? void 0 : z.map(([et, wt]) => [et + I, wt + D])
      } : _;
    }));
  }, [b, r]);
  Wt(() => {
    const I = (z) => {
      const et = z;
      return !!et && (et.tagName === "INPUT" || et.tagName === "TEXTAREA" || et.isContentEditable);
    }, D = (z) => z instanceof Element && !!z.closest("input, select, button, textarea, option, label, [data-canvas-control]"), O = (z) => {
      var K, U, j, V, B, A, Q, Ft, Y, R, q, nt, rt, zt, ft, L, T, ut, ot, It, _t, ee;
      const et = t.current, wt = document.activeElement, Mt = z.target instanceof Node && !!(et != null && et.contains(z.target)), vt = !!et && (wt === et || et.contains(wt));
      if (!Mt && !vt) return;
      if (w != null && w.current) {
        if (D(z.target) && (z.code === "Space" || z.key === "Enter") || z.key === "Tab" || z.ctrlKey || z.metaKey || z.altKey) return;
        const yt = Zu(z);
        if (yt) {
          z.preventDefault();
          const pt = X == null ? void 0 : X.current;
          yt === "next" ? (K = pt == null ? void 0 : pt.next) == null || K.call(pt) : yt === "previous" ? (U = pt == null ? void 0 : pt.previous) == null || U.call(pt) : yt === "first" ? (j = pt == null ? void 0 : pt.first) == null || j.call(pt) : yt === "last" ? (V = pt == null ? void 0 : pt.last) == null || V.call(pt) : (B = pt == null ? void 0 : pt.end) == null || B.call(pt);
        } else D(z.target) || z.preventDefault();
        return;
      }
      if (D(z.target)) return;
      if (z.code === "Space" && !I(z.target)) {
        y(!0), z.preventDefault();
        return;
      }
      if (I(z.target)) {
        if (z.key === "Escape")
          z.preventDefault(), u(null), (A = e.current) == null || A.blur(), (Q = t.current) == null || Q.focus();
        else if ((z.key === "Delete" || z.key === "Backspace") && !o.current) {
          const yt = r.current;
          f(yt) && z.preventDefault();
        }
        return;
      }
      const at = r.current, ht = Vu(z);
      if (ht) {
        if (z.preventDefault(), ht === "redo") {
          const yt = m.current.pop();
          yt && (p.current.push(n.current), v(yt), l(), x("다시 실행"));
        } else {
          const yt = p.current.pop();
          yt && (m.current.push(n.current), v(yt), l(), x("실행 취소"));
        }
        h(/* @__PURE__ */ new Set());
        return;
      }
      const kt = z.metaKey || z.ctrlKey;
      if (kt && z.key.toLowerCase() === "c") {
        z.preventDefault(), k.copySelected();
        return;
      }
      if (kt && z.key.toLowerCase() === "v") return;
      if (kt && z.key.toLowerCase() === "d") {
        z.preventDefault(), k.duplicateSelected();
        return;
      }
      if (kt && z.key.toLowerCase() === "g") {
        if (z.preventDefault(), z.shiftKey)
          at.size > 0 && (b((yt) => yt.map((pt) => at.has(pt.id) ? { ...pt, groupId: void 0 } : pt)), x("그룹 해제됨"));
        else if (at.size > 1) {
          const yt = S("g");
          b((pt) => pt.map((Ct) => at.has(Ct.id) ? { ...Ct, groupId: yt } : Ct)), x(`${at.size}개 그룹화됨`);
        }
        return;
      }
      if (kt && z.shiftKey && z.code === "KeyL") {
        z.preventDefault(), at.size > 0 && k.toggleLocked();
        return;
      }
      if (kt && z.key.toLowerCase() === "a") {
        z.preventDefault(), h(new Set(n.current.map((yt) => yt.id))), x(`전체 ${n.current.length}개 선택됨`);
        return;
      }
      if (z.key === "Delete" || z.key === "Backspace") {
        f(at) && z.preventDefault();
        return;
      }
      if (z.altKey && !z.metaKey && !z.ctrlKey && (z.code === "ArrowRight" || z.code === "ArrowDown")) {
        if (z.repeat) {
          z.preventDefault();
          return;
        }
        if (z.code === "ArrowRight" ? C() : $()) {
          z.preventDefault();
          return;
        }
      }
      if (z.key.startsWith("Arrow")) {
        z.preventDefault();
        const yt = z.shiftKey ? 10 : 1;
        z.key === "ArrowLeft" && N(-yt, 0), z.key === "ArrowRight" && N(yt, 0), z.key === "ArrowUp" && N(0, -yt), z.key === "ArrowDown" && N(0, yt);
        return;
      }
      if (z.key === "Tab" && !o.current && n.current.length > 0) {
        z.preventDefault();
        const yt = ((Ft = n.current.find((Nt) => at.has(Nt.id))) == null ? void 0 : Ft.id) ?? null, pt = _u(n.current, yt, z.shiftKey ? -1 : 1);
        if (!pt) return;
        h(/* @__PURE__ */ new Set([pt])), (R = (Y = d == null ? void 0 : d.current) == null ? void 0 : Y.revealShape) == null || R.call(Y, pt);
        const Ct = n.current.find((Nt) => Nt.id === pt);
        Ct && x(`${Ct.type} 선택됨: ${Mn(Ct) || "내용 없음"}`);
        return;
      }
      if ((z.metaKey || z.ctrlKey) && !z.altKey && z.code === "KeyF") {
        z.preventDefault(), (nt = (q = d == null ? void 0 : d.current) == null ? void 0 : q.openFind) == null || nt.call(q);
        return;
      }
      if (z.altKey && !z.metaKey && !z.ctrlKey && z.code === "Digit1") {
        z.preventDefault(), (zt = (rt = d == null ? void 0 : d.current) == null ? void 0 : rt.fitAll) == null || zt.call(rt);
        return;
      }
      if (z.altKey && !z.metaKey && !z.ctrlKey && z.code === "Digit2") {
        z.preventDefault(), (L = (ft = d == null ? void 0 : d.current) == null ? void 0 : ft.fitSelection) == null || L.call(ft);
        return;
      }
      if (z.altKey && !z.metaKey && !z.ctrlKey && z.code === "Digit3") {
        z.preventDefault(), (ut = (T = d == null ? void 0 : d.current) == null ? void 0 : T.zoomMax) == null || ut.call(T);
        return;
      }
      if (!o.current && (z.code === "BracketRight" || z.code === "BracketLeft") && !z.metaKey && !z.ctrlKey && !z.altKey) {
        z.preventDefault(), (It = (ot = d == null ? void 0 : d.current) == null ? void 0 : ot.smartZoom) == null || It.call(ot, z.code === "BracketRight" ? 1 : -1);
        return;
      }
      if (z.key === "Enter" && at.size === 1) {
        const yt = n.current.find((pt) => at.has(pt.id));
        yt && !yt.locked && c.includes(yt.type) && (z.preventDefault(), u(yt.id));
        return;
      }
      if (z.key === "Escape") {
        if (i.current.kind === "connect") {
          z.preventDefault(), a({ kind: "none" });
          return;
        }
        if (o.current) {
          z.preventDefault(), u(null), (_t = e.current) == null || _t.blur(), (ee = t.current) == null || ee.focus(), g("select");
          return;
        }
        h(/* @__PURE__ */ new Set()), g("select");
        return;
      }
      const $t = qu(z);
      $t && (z.preventDefault(), s.current = $t, g($t));
    }, F = (z) => {
      const et = t.current;
      !et || !(document.activeElement === et || et.contains(document.activeElement)) || z.code === "Space" && y(!1);
    }, _ = (z) => {
      const et = t.current;
      if (!et) return;
      const wt = document.activeElement, Mt = wt === et || et.contains(wt), vt = z.target instanceof Node && et.contains(z.target);
      if (!Mt && !vt || I(z.target) || I(wt) || D(z.target)) return;
      const at = zu(z.clipboardData);
      z.preventDefault(), k.pasteContent(at).then((ht) => {
        ht || x("붙여넣을 내용이 없습니다");
      });
    };
    return window.addEventListener("keydown", O), window.addEventListener("keyup", F), document.addEventListener("paste", _), () => {
      window.removeEventListener("keydown", O), window.removeEventListener("keyup", F), document.removeEventListener("paste", _);
    };
  }, [
    C,
    $,
    b,
    t,
    S,
    f,
    o,
    e,
    m,
    N,
    l,
    g,
    p,
    h,
    r,
    x,
    u,
    y,
    v,
    k,
    n,
    c,
    s
  ]);
}
function Fn(t) {
  return t.pointerType === "pen";
}
function Qu() {
  return typeof navigator < "u" && navigator.maxTouchPoints > 0 ? !0 : typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(any-pointer: coarse)").matches;
}
function td(t, e) {
  return e && Fn(t);
}
function ed(t, e) {
  return !t || Fn(e);
}
function en(t, e) {
  return [(t[0] - e.x) * e.z, (t[1] - e.y) * e.z];
}
function Ni(t, e, n, r, o, i) {
  if (r === "raw") {
    let c = t[t.length - 1];
    for (let y = 0; y < e.length; y++) {
      const u = e[y];
      if (t.length >= We.maxDrawPoints) return;
      if (!(c && u[0] === c[0] && u[1] === c[1])) {
        if (t.push(u), o) {
          const v = i == null ? void 0 : i[y], x = o.length > 0 ? o[o.length - 1] : 0.5;
          o.push(v !== void 0 && Number.isFinite(v) && v > 0 ? Math.min(1, v) : x);
        }
        c = u;
      }
    }
    return;
  }
  const a = Math.max(n, 0.1), s = 0.05 / a, p = 4 / a;
  let m = t[t.length - 1];
  for (const c of e) {
    if (!m) {
      t.push(c), m = c;
      continue;
    }
    const y = c[0] - m[0], u = c[1] - m[1], v = Math.hypot(y, u);
    if (v < s) continue;
    const x = Math.max(1, Math.ceil(v / p)), b = Math.min(x, We.maxDrawPoints - t.length);
    if (b <= 0) return;
    for (let f = 1; f <= b; f++) {
      const h = [
        m[0] + y * (f / x),
        m[1] + u * (f / x)
      ];
      t.push(h);
    }
    m = t[t.length - 1];
  }
}
function nd(t) {
  const e = (t.points ?? []).map(([s, p]) => [s, p]);
  if (e.length === 0) return t;
  let n = e[0][0], r = e[0][1], o = n, i = r;
  for (const [s, p] of e)
    n = Math.min(n, s), r = Math.min(r, p), o = Math.max(o, s), i = Math.max(i, p);
  const a = { ...t, points: e, x: n, y: r, w: o - n, h: i - r };
  return t.pressures && t.pressures.length === e.length ? a.pressures = [...t.pressures] : delete a.pressures, a;
}
function Ur(t, e, n) {
  if (e.type !== "draw") return;
  const r = e.points ?? [];
  if (r.length === 0) return;
  const o = e.strokeWidth ?? 3, i = e.drawMode ?? "pen", a = Wn(e);
  if (t.save(), t.globalAlpha = i === "highlighter" ? 0.35 : 1, t.fillStyle = a, r.length === 1 && e.inkStyle === void 0) {
    const [c, y] = en(r[0], n);
    t.beginPath(), t.arc(c, y, Math.max(or(o, i) * n.z, 0.5), 0, Math.PI * 2), t.fill(), t.restore();
    return;
  }
  if (typeof Path2D == "function") {
    const c = eo(e);
    t.scale(n.z, n.z), t.translate(-n.x, -n.y);
    const y = new Path2D(c.d);
    c.filled ? t.fill(y) : (t.strokeStyle = a, t.lineWidth = c.width, t.lineCap = "round", t.lineJoin = "round", t.stroke(y)), t.restore();
    return;
  }
  if (r.length === 1 || e.inkStyle === "raw" && r.every(([c, y]) => c === r[0][0] && y === r[0][1])) {
    const [c, y] = en(r[0], n);
    t.beginPath(), t.arc(c, y, or(o, i) * n.z, 0, Math.PI * 2), t.fill(), t.restore();
    return;
  }
  if (ma(e)) {
    const c = xa(r, e.pressures, o);
    if (c.length > 0) {
      t.beginPath();
      const [y, u] = en([c[0][0], c[0][1]], n);
      t.moveTo(y, u);
      for (let v = 1; v < c.length; v++) {
        const [x, b] = en([c[v][0], c[v][1]], n);
        t.lineTo(x, b);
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
      const [x, b] = c[v], [f, h] = c[v + 1];
      t.quadraticCurveTo(x, b, (x + f) / 2, (b + h) / 2);
    }
    const [y, u] = c[c.length - 1];
    t.lineTo(y, u), t.strokeStyle = a, t.lineWidth = or(o, i) * 2 * n.z, t.lineCap = "round", t.lineJoin = "round", t.stroke(), t.restore();
    return;
  }
  const s = fa(r, o, i);
  if (s.length === 0) {
    t.restore();
    return;
  }
  t.beginPath();
  const [p, m] = en([s[0][0], s[0][1]], n);
  t.moveTo(p, m);
  for (let c = 1; c < s.length; c++) {
    const [y, u] = en([s[c][0], s[c][1]], n);
    t.lineTo(y, u);
  }
  t.closePath(), t.fill(), t.restore();
}
function rd(t, e, n, r) {
  const o = Math.max(1, Math.min(2, r)), i = Math.max(1, Math.round(e * o)), a = Math.max(1, Math.round(n * o));
  return t.width !== i && (t.width = i), t.height !== a && (t.height = a), t.style.width = `${e}px`, t.style.height = `${n}px`, o;
}
function pr(t, e, n, r, o = 1, i = null, a = !1) {
  var m, c;
  if (!t) return;
  const s = a ? (m = t.getContext) == null ? void 0 : m.call(t, "2d", { desynchronized: !0 }) : (c = t.getContext) == null ? void 0 : c.call(t, "2d");
  if (!s) return;
  const p = Math.max(1, Math.min(2, o || 1));
  s.setTransform(1, 0, 0, 1, 0, 0), s.clearRect(0, 0, t.width, t.height), s.setTransform(p, 0, 0, p, 0, 0);
  for (const y of e) Ur(s, y, r);
  if (n && Ur(s, n, r), n && n.type === "draw" && i && i.length > 0 && n.points && n.points.length > 0) {
    const y = {
      ...n,
      points: [n.points[n.points.length - 1], ...i],
      pressures: void 0
    };
    Ur(s, y, r);
  }
  s.setTransform(1, 0, 0, 1, 0, 0);
}
const od = 400;
function id({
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
  penModeRef: c,
  activeColorRef: y,
  drawColorRef: u,
  drawCustomColorRef: v,
  drawStrokeWidth: x,
  drawInkStyle: b,
  eraserSettings: f,
  fastPenInput: h,
  camera: l,
  shapes: g,
  selected: d,
  isSpaceDown: S,
  textualTypes: k,
  setShapes: C,
  setEditingId: $,
  applyInteraction: w,
  selectNow: X,
  beginHistory: N,
  cancelHistory: I,
  commit: D,
  onToolChange: O,
  expandToGroups: F,
  toPage: _,
  createId: z,
  liveStrokeCanvasRef: et,
  activeDrawRef: wt,
  pendingDrawsRef: Mt,
  setIsPenMode: vt
}) {
  const at = z, ht = gt(null), kt = (Y, R) => {
    var zt;
    const q = ((zt = e.current) == null ? void 0 : zt.dataset.canvasActiveTool) === "text" ? "text" : m.current;
    if (q !== "note" && q !== "text") return;
    const nt = _(Y, R);
    if (q === "text") {
      const ft = new Map(s.current.map((T) => [T.id, T])), L = [...s.current].reverse().find((T) => k.includes(T.type) && bn(T, nt.x, nt.y, a.current.z, ft, s.current));
      if (L) {
        X(/* @__PURE__ */ new Set([L.id])), $(L.id), m.current = "select", O("select");
        return;
      }
    }
    const rt = q === "note" ? { id: at(), type: "note", x: nt.x - 90, y: nt.y - 90, w: 180, h: 180, color: "yellow", text: "" } : { id: at(), type: "text", x: nt.x, y: nt.y - 22, w: 220, h: 44, text: "" };
    D((ft) => [...ft, rt]), X(/* @__PURE__ */ new Set([rt.id])), $(rt.id), m.current = "select", O("select");
  };
  Wt(() => {
    const Y = (q) => {
      var nt;
      c.current || q.target instanceof Element && q.target.closest('[role="textbox"], [data-canvas-inspector], [data-canvas-find], [data-canvas-minimap], [data-canvas-floating-bar]') || (nt = e.current) != null && nt.contains(q.target) && kt(q.clientX, q.clientY);
    }, R = (q) => {
      var nt;
      c.current && (q.target instanceof Element && q.target.closest("[data-canvas-editor]") || (q.preventDefault(), (nt = window.getSelection()) == null || nt.removeAllRanges()));
    };
    return window.addEventListener("click", Y, !0), document.addEventListener("selectstart", R, !0), () => {
      window.removeEventListener("click", Y, !0), document.removeEventListener("selectstart", R, !0);
    };
  }, [e, c]);
  const $t = () => {
    const [Y, R] = [...r.current.values()], q = a.current;
    w({
      kind: "pinch",
      startDist: Math.hypot(R.x - Y.x, R.y - Y.y) || 1,
      startZoom: q.z,
      startMidX: (Y.x + R.x) / 2,
      startMidY: (Y.y + R.y) / 2,
      camX: q.x,
      camY: q.y
    });
  };
  return { onPointerDown: (Y) => {
    var ee, yt, pt;
    let R = m.current;
    const q = Y.target instanceof Element ? Y.target : Y.currentTarget;
    if (Fn(Y) && i.current !== null && q.closest("[data-canvas-editor]")) return;
    const nt = Y.currentTarget.hasPointerCapture(Y.pointerId) || q.hasPointerCapture(Y.pointerId);
    if (!c.current && td(Y, nt || Qu()) && (I(), r.current.clear(), wt.current = null, pr(
      et.current,
      Mt.current,
      null,
      a.current,
      window.devicePixelRatio || 1,
      null,
      h
    ), w({ kind: "none" }), R !== "draw" && R !== "highlighter" && R !== "eraser" && (R = "draw", m.current = "draw", O("draw")), vt(!0)), c.current && Y.pointerType === "touch") {
      if (Y.cancelable && Y.preventDefault(), o.current.kind !== "none") return;
      r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY });
      try {
        Y.currentTarget.setPointerCapture(Y.pointerId);
      } catch {
      }
      r.current.size === 2 && $t();
      return;
    }
    if (!ed(c.current, Y)) {
      Y.cancelable && Y.preventDefault();
      return;
    }
    Fn(Y) && o.current.kind === "drawing" && t.finish(), c.current && Fn(Y) && (o.current.kind === "none" || o.current.kind === "pinch") && (r.current.clear(), w({ kind: "none" }));
    const rt = Y.target instanceof Element ? Y.target : null, zt = !!(rt != null && rt.closest("[data-canvas-editor]")) && i.current !== null;
    r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY });
    const ft = o.current;
    if (ft.kind === "drawing" && ft.pointerId !== Y.pointerId) {
      r.current.delete(Y.pointerId);
      return;
    }
    !zt && Y.cancelable && Y.preventDefault();
    const L = Y.currentTarget;
    try {
      L.setPointerCapture(Y.pointerId);
    } catch {
    }
    if (r.current.size === 2) {
      $t();
      return;
    }
    if (r.current.size > 2) return;
    if (Y.button === 1 || S || R === "hand" || Y.button === 0 && R === "select" && Y.altKey) {
      w({ kind: "pan", startX: Y.clientX, startY: Y.clientY, camX: l.x, camY: l.y });
      return;
    }
    if (Y.button !== 0) return;
    const T = _(Y.clientX, Y.clientY), ut = p.current;
    if (zt || ($(null), (ee = n.current) == null || ee.blur(), (yt = e.current) == null || yt.focus()), R === "draw" || R === "highlighter") {
      const Ct = new Map(g.map((Ht) => [Ht.id, Ht])), Nt = [...g].reverse().find((Ht) => Ht.type === "note" && bn(Ht, T.x, T.y, l.z, Ct, g)), dt = {
        id: at(),
        type: "draw",
        x: T.x,
        y: T.y,
        w: 0,
        h: 0,
        points: [[T.x, T.y]],
        color: u.current,
        ...v.current ? { strokeColor: v.current } : {},
        strokeWidth: x,
        inkStyle: b,
        drawMode: R === "highlighter" ? "highlighter" : "pen",
        ...Nt ? { parentId: Nt.id } : {},
        // Real stylus pressure shapes raw pen ink. Mouse, touch and the
        // highlighter keep an even width, as does smoothed ink.
        ...Y.pointerType === "pen" && Y.pressure > 0 && b === "raw" && R === "draw" ? { pressures: [Math.min(1, Y.pressure)] } : {}
      };
      t.start(dt, Y);
      return;
    }
    if (R === "arrow" || R === "frame" || kc.includes(R)) {
      const Ct = R, Nt = R === "arrow" ? { id: at(), type: "arrow", x: T.x, y: T.y, w: 0, h: 0, color: y.current } : R === "frame" ? { id: at(), type: "frame", x: T.x, y: T.y, w: 0, h: 0, text: "프레임" } : { id: at(), type: Ct, x: T.x, y: T.y, w: 0, h: 0, color: y.current, text: "" };
      N(), C((dt) => [...dt, Nt]), w({ kind: "creating", id: Nt.id, startX: T.x, startY: T.y });
      return;
    }
    if (R === "note" || R === "text") {
      kt(Y.clientX, Y.clientY);
      return;
    }
    if (R === "eraser") {
      N();
      const Ct = f ?? gn, Nt = mo[Ct.size] ?? ba, dt = { inkOnly: Ct.inkOnly, wholeStroke: Ct.wholeStroke };
      C((Ht) => il(Ht, T.x, T.y, Nt, l.z, dt)), w({ kind: "erasing", lastX: T.x, lastY: T.y, radius: Nt, ...dt });
      return;
    }
    if (R === "lasso") {
      ht.current = null, w({
        kind: "lasso",
        points: [{ x: T.x, y: T.y }],
        baseSelection: [...ut],
        additive: Y.shiftKey
      });
      return;
    }
    const ot = new Map(g.map((Ct) => [Ct.id, Ct])), It = i.current ? g.find((Ct) => Ct.id === i.current) : void 0, _t = zt && It ? It : [...g].reverse().find((Ct) => bn(Ct, T.x, T.y, l.z, ot, g));
    if (!_t)
      ht.current = null;
    else {
      const Ct = Date.now(), Nt = !Y.shiftKey && k.includes(_t.type) && ((pt = ht.current) == null ? void 0 : pt.id) === _t.id && Ct - ht.current.time < od, dt = Nt && !_t.locked ? _t.id : void 0;
      ht.current = Nt ? null : { id: _t.id, time: Ct };
      const Ht = Y.shiftKey ? new Set(ut).add(_t.id) : ut.has(_t.id) ? ut : /* @__PURE__ */ new Set([_t.id]), Vt = F(Ht);
      X(Vt);
      const ne = /* @__PURE__ */ new Map(), Ne = new Set(g.filter((Tt) => !Tt.locked).map((Tt) => Tt.id));
      for (const Tt of g) {
        if (Tt.locked) continue;
        const Gt = Tt.parentId !== void 0 && Vt.has(Tt.parentId) && Ne.has(Tt.parentId);
        (Vt.has(Tt.id) || Gt) && ne.set(Tt.id, Tt);
      }
      for (const Tt of g) {
        if (Tt.type !== "frame" || Tt.locked || !Vt.has(Tt.id)) continue;
        const Gt = Et(Tt);
        for (const ce of g) {
          if (ce.id === Tt.id || ce.locked || ne.has(ce.id)) continue;
          const qt = he(ce);
          qt.x >= Gt.minX && qt.x <= Gt.maxX && qt.y >= Gt.minY && qt.y <= Gt.maxY && ne.set(ce.id, ce);
        }
      }
      if (ne.size === 0) return;
      N(), w({ kind: "move", startX: T.x, startY: T.y, origin: ne, editOnReleaseId: dt });
      return;
    }
    Y.shiftKey || X(/* @__PURE__ */ new Set()), w({
      kind: "marquee",
      startX: T.x,
      startY: T.y,
      curX: T.x,
      curY: T.y,
      screenStartX: Y.clientX,
      screenStartY: Y.clientY
    });
  }, onResizeHandleDown: (Y, R, q) => {
    R.locked || (Y.stopPropagation(), r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY }), N(), w({ kind: "resize", id: R.id, handle: q, start: R }));
  }, onRotateHandleDown: (Y, R) => {
    if (Y.stopPropagation(), R.locked) return;
    r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY });
    const q = _(Y.clientX, Y.clientY), nt = he(R);
    N(), w({
      kind: "rotate",
      id: R.id,
      startAngle: Math.atan2(q.y - nt.y, q.x - nt.x),
      startRotation: R.rotation ?? 0
    });
  }, onSelectionRotateHandleDown: (Y) => {
    Y.stopPropagation(), Y.cancelable && Y.preventDefault();
    const R = s.current, q = [...p.current].filter((zt) => R.some((ft) => ft.id === zt && !ft.locked)), nt = Ta(R, new Set(q));
    if (!nt) return;
    r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY });
    try {
      Y.currentTarget.setPointerCapture(Y.pointerId);
    } catch {
    }
    const rt = _(Y.clientX, Y.clientY);
    N(), w({ kind: "rotate-selection", ids: q, pivot: nt, startAngle: Math.atan2(rt.y - nt.y, rt.x - nt.x), start: R });
  }, onConnectHandleDown: (Y, R) => {
    Y.stopPropagation(), r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY });
    const q = _(Y.clientX, Y.clientY);
    w({ kind: "connect", fromId: R.id, toX: q.x, toY: q.y, hoverId: null });
  }, onBendHandleDown: (Y, R) => {
    Y.stopPropagation(), !R.locked && (r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY }), N(), w({ kind: "bend", id: R.id }));
  }, onOrthogonalSegmentHandleDown: (Y, R, q) => {
    Y.stopPropagation(), r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY }), !R.locked && (N(), w({ kind: "orthogonal-segment", id: R.id, segmentIndex: q }));
  }, onArrowEndpointDown: (Y, R, q) => {
    Y.stopPropagation(), !R.locked && (r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY }), N(), w({ kind: "arrow-endpoint", id: R.id, endpoint: q, hoverId: null }));
  } };
}
function ad({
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
  applyInteraction: c,
  selectNow: y,
  expandToGroups: u,
  endHistory: v,
  commit: x,
  onToolChange: b,
  createId: f,
  drawing: h
}) {
  const l = f;
  Wt(() => {
    const g = (d) => {
      var k, C;
      if (!t.current.delete(d.pointerId)) return;
      try {
        (C = (k = d.target) == null ? void 0 : k.releasePointerCapture) == null || C.call(k, d.pointerId);
      } catch {
      }
      const S = e.current;
      if (S.kind !== "none") {
        if (S.kind === "pinch") {
          t.current.size < 2 && c({ kind: "none" });
          return;
        }
        if (p([]), S.kind === "lasso") {
          if (d.type === "pointerup") {
            const $ = r(d.clientX, d.clientY), w = S.points[S.points.length - 1], X = w && Math.hypot($.x - w.x, $.y - w.y) > 1e-9 ? [...S.points, $] : S.points, N = X.length >= 3 ? o.current.filter((D) => !D.locked && Jc(he(D), X)).map((D) => D.id) : [], I = S.additive ? S.baseSelection : [];
            y(u(/* @__PURE__ */ new Set([...I, ...N]))), m(N.length > 0 ? `${N.length}개 올가미 선택됨` : "올가미 안에 선택할 항목이 없습니다");
          }
          c({ kind: "none" });
          return;
        }
        if (S.kind === "erasing") {
          if (d.type === "pointerup") {
            const $ = r(d.clientX, d.clientY);
            i((w) => po(
              w,
              { x: S.lastX, y: S.lastY },
              $,
              S.radius,
              n.current.z,
              S
            ));
          }
          s(null), v(), c({ kind: "none" });
          return;
        }
        if (S.kind === "connect") {
          const w = o.current.find((_) => _.id === S.fromId);
          if (c({ kind: "none" }), !w) return;
          const X = { x: S.toX, y: S.toY }, N = he(w);
          if (!S.hoverId && Math.hypot(X.x - N.x, X.y - N.y) < 30) return;
          const I = [];
          let D = S.hoverId, O = null;
          if (!D) {
            const _ = go(
              w,
              { x: X.x - Math.abs(w.w) / 2, y: X.y - Math.abs(w.h) / 2 },
              l()
            );
            I.push(_), O = _, D = _.id;
          }
          const F = wr(w.id, D, l());
          I.push(F), x((_) => [..._, ...I]), O ? (y(/* @__PURE__ */ new Set([O.id])), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (z) => {
            z();
          })(() => a(O.type === "image" ? null : O.id)), m("개체 생성 및 연결됨")) : (y(/* @__PURE__ */ new Set([F.id])), typeof requestAnimationFrame == "function" ? requestAnimationFrame(() => a(F.id)) : a(F.id), m("연결 생성됨"));
          return;
        }
        if (S.kind === "bend") {
          v(), c({ kind: "none" });
          return;
        }
        if (S.kind === "drawing") {
          h.finish(d);
          return;
        }
        if (S.kind === "creating") {
          i(($) => $.map((w) => {
            if (w.id !== S.id) return w;
            const X = Math.abs(w.w) < 4 && Math.abs(w.h) < 4 ? {
              ...w,
              w: w.type === "arrow" ? 200 : w.type === "frame" ? 480 : 180,
              h: w.type === "arrow" ? 0 : w.type === "frame" ? 320 : 120
            } : w;
            if (X.type === "arrow") return X;
            const N = te(X);
            return { ...X, x: N.minX, y: N.minY, w: N.maxX - N.minX, h: N.maxY - N.minY };
          })), v(), y(/* @__PURE__ */ new Set([S.id])), b("select"), c({ kind: "none" });
          return;
        }
        if ((S.kind === "move" || S.kind === "resize" || S.kind === "rotate" || S.kind === "rotate-selection" || S.kind === "orthogonal-segment" || S.kind === "arrow-endpoint") && v(), S.kind === "move" && S.editOnReleaseId && d.type === "pointerup") {
          const $ = r(d.clientX, d.clientY);
          Math.hypot($.x - S.startX, $.y - S.startY) * n.current.z <= fl && a(S.editOnReleaseId);
        }
        c({ kind: "none" });
      }
    };
    return window.addEventListener("pointerup", g), window.addEventListener("pointercancel", g), () => {
      window.removeEventListener("pointerup", g), window.removeEventListener("pointercancel", g);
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
function vo() {
  return typeof navigator > "u" ? !1 : /iPad|iPhone|iPod/.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
}
function co(t) {
  let e = [];
  if (!vo() && typeof t.getCoalescedEvents == "function")
    try {
      e = t.getCoalescedEvents();
    } catch {
    }
  return [...e, t].filter((n) => Number.isFinite(n.clientX) && Number.isFinite(n.clientY));
}
function sd({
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
  applyInteraction: c,
  selectNow: y,
  expandToGroups: u,
  toPage: v,
  drawing: x
}) {
  Wt(() => {
    const b = (f) => {
      var d, S;
      if (!n.current.has(f.pointerId)) return;
      n.current.set(f.pointerId, { x: f.clientX, y: f.clientY });
      const h = r.current;
      if (h.kind === "none") return;
      const l = o.current;
      if (h.kind === "pinch") {
        if (n.current.size < 2) return;
        const [k, C] = [...n.current.values()], $ = Math.hypot(C.x - k.x, C.y - k.y) || 1, w = (k.x + C.x) / 2, X = (k.y + C.y) / 2, N = (d = e.current) == null ? void 0 : d.getBoundingClientRect();
        if (!N) return;
        const I = Math.min(hl, Math.max(dl, h.startZoom * ($ / h.startDist))), D = h.camX + (h.startMidX - N.left) / h.startZoom, O = h.camY + (h.startMidY - N.top) / h.startZoom;
        a({ x: D - (w - N.left) / I, y: O - (X - N.top) / I, z: I });
        return;
      }
      if (h.kind === "pan") {
        a({
          x: h.camX - (f.clientX - h.startX) / l.z,
          y: h.camY - (f.clientY - h.startY) / l.z,
          z: l.z
        });
        return;
      }
      const g = v(f.clientX, f.clientY);
      if (h.kind === "erasing") {
        const k = co(f).map((w) => v(w.clientX, w.clientY)), C = [{ x: h.lastX, y: h.lastY }, ...k];
        s((w) => {
          let X = w;
          for (let N = 1; N < C.length; N++)
            X = po(X, C[N - 1], C[N], h.radius, l.z, h);
          return X;
        });
        const $ = k.at(-1);
        $ && (p($), c({ ...h, lastX: $.x, lastY: $.y }));
        return;
      }
      if (h.kind === "connect") {
        const k = i.current, C = new Map(k.map((w) => [w.id, w])), $ = [...k].reverse().find((w) => w.id !== h.fromId && dr.includes(w.type) && bn(w, g.x, g.y, l.z, C, k));
        c({ ...h, toX: g.x, toY: g.y, hoverId: ($ == null ? void 0 : $.id) ?? null });
        return;
      }
      if (h.kind === "bend") {
        const k = i.current, C = k.find((F) => F.id === h.id);
        if (!C) return;
        const $ = ve(C, new Map(k.map((F) => [F.id, F])), k), w = $.end.x - $.start.x, X = $.end.y - $.start.y, N = Math.hypot(w, X) || 1, I = ($.start.x + $.end.x) / 2, D = ($.start.y + $.end.y) / 2, O = (g.x - I) * (-X / N) + (g.y - D) * (w / N);
        s((F) => F.map((_) => _.id === h.id ? { ..._, bend: O } : _));
        return;
      }
      if (h.kind === "orthogonal-segment") {
        const k = i.current, C = k.find((O) => O.id === h.id);
        if (!C) return;
        const $ = ve(C, new Map(k.map((O) => [O.id, O])), k), w = $.routing === "orthogonal" ? $.pathPoints : void 0;
        if (!w || w.length < 2) return;
        const X = w[h.segmentIndex], N = w[h.segmentIndex + 1];
        if (!X || !N) return;
        const I = X.x === N.x ? g.x : g.y, D = zc(w, h.segmentIndex, I);
        s((O) => O.map((F) => F.id === h.id ? { ...F, routing: "orthogonal", orthogonalVariant: void 0, orthogonalWaypoints: D.slice(1, -1).map((_) => ({ x: _.x, y: _.y })) } : F));
        return;
      }
      if (h.kind === "arrow-endpoint") {
        const k = i.current, C = k.find((D) => D.id === h.id);
        if (!C) return;
        const $ = new Map(k.map((D) => [D.id, D])), w = ve(C, $, k), X = h.endpoint === "start" ? w.end : w.start, N = [...k].reverse().find((D) => D.id !== C.id && dr.includes(D.type) && bn(D, g.x, g.y, l.z, $, k)), I = N ? an(N, X.x, X.y) : { x: g.x, y: g.y };
        c({ ...h, hoverId: (N == null ? void 0 : N.id) ?? null }), s((D) => D.map((O) => {
          if (O.id !== C.id) return O;
          const F = h.endpoint === "start" ? I : X, _ = h.endpoint === "end" ? I : X;
          return {
            ...O,
            x: F.x,
            y: F.y,
            w: _.x - F.x,
            h: _.y - F.y,
            fromId: h.endpoint === "start" ? N == null ? void 0 : N.id : O.fromId,
            toId: h.endpoint === "end" ? N == null ? void 0 : N.id : O.toId
          };
        }));
        return;
      }
      if (h.kind === "marquee") {
        c({ ...h, curX: g.x, curY: g.y });
        const k = Math.min(h.startX, g.x), C = Math.max(h.startX, g.x), $ = Math.min(h.startY, g.y), w = Math.max(h.startY, g.y), X = Math.min(h.screenStartX, f.clientX), N = Math.max(h.screenStartX, f.clientX), I = Math.min(h.screenStartY, f.clientY), D = Math.max(h.screenStartY, f.clientY), O = /* @__PURE__ */ new Map();
        (S = e.current) == null || S.querySelectorAll("[data-canvas-shape-id]").forEach((_) => {
          const z = _.dataset.canvasShapeId;
          z && O.set(z, _.getBoundingClientRect());
        });
        const F = i.current.filter((_) => {
          if (_.locked) return !1;
          const z = O.get(_.id);
          if (z)
            return z.right >= X && z.left <= N && z.bottom >= I && z.top <= D;
          const et = Et(_);
          return et.maxX >= k && et.minX <= C && et.maxY >= $ && et.minY <= w;
        }).map((_) => _.id);
        y(u(new Set(F)));
        return;
      }
      if (h.kind === "lasso") {
        const k = 2 / Math.max(l.z, 0.1);
        let C = h.points;
        for (const $ of co(f)) {
          const w = v($.clientX, $.clientY), X = C[C.length - 1];
          (!X || Math.hypot(w.x - X.x, w.y - X.y) >= k) && (C = [...C, w]);
        }
        C !== h.points && c({ ...h, points: C });
        return;
      }
      if (h.kind === "move") {
        let k = g.x - h.startX, C = g.y - h.startY;
        const $ = h.origin;
        if (t) {
          const w = (() => {
            let I = 1 / 0, D = 1 / 0, O = -1 / 0, F = -1 / 0;
            return $.forEach((_) => {
              const z = Et({ ..._, x: _.x + k, y: _.y + C });
              I = Math.min(I, z.minX), D = Math.min(D, z.minY), O = Math.max(O, z.maxX), F = Math.max(F, z.maxY);
            }), { minX: I, minY: D, maxX: O, maxY: F };
          })(), X = i.current.filter((I) => !$.has(I.id)), N = al(w, X, l.z);
          k += N.dx, C += N.dy, m(N.guides);
        } else
          m([]);
        s((w) => w.map((X) => {
          var I;
          const N = $.get(X.id);
          return N ? {
            ...X,
            x: N.x + k,
            y: N.y + C,
            points: (I = N.points) == null ? void 0 : I.map(([D, O]) => [D + k, O + C]),
            ...N.type === "arrow" && N.orthogonalWaypoints ? { orthogonalWaypoints: N.orthogonalWaypoints.map((D) => ({ x: D.x + k, y: D.y + C })) } : {}
          } : X;
        }));
        return;
      }
      if (h.kind === "drawing") {
        if (h.pointerId !== f.pointerId) return;
        x.move(f);
        return;
      }
      if (h.kind === "creating") {
        s((k) => k.map((C) => C.id === h.id ? { ...C, w: g.x - h.startX, h: g.y - h.startY } : C));
        return;
      }
      if (h.kind === "rotate") {
        const k = i.current.find((X) => X.id === h.id);
        if (!k) return;
        const C = he(k), $ = Math.atan2(g.y - C.y, g.x - C.x);
        let w = h.startRotation + ($ - h.startAngle);
        f.shiftKey && (w = Math.round(w / (Math.PI / 12)) * (Math.PI / 12)), s((X) => X.map((N) => N.id === h.id ? { ...N, rotation: w } : N));
        return;
      }
      if (h.kind === "rotate-selection") {
        const { pivot: k } = h;
        let C = Math.atan2(g.y - k.y, g.x - k.x) - h.startAngle;
        f.shiftKey && (C = Math.round(C / (Math.PI / 12)) * (Math.PI / 12));
        const $ = new Set(h.ids), w = new Map(ao(h.start, $, C, k).filter((X, N) => X !== h.start[N]).map((X) => [X.id, X]));
        s((X) => X.map((N) => w.get(N.id) ?? N));
        return;
      }
      if (h.kind === "resize") {
        const { start: k, handle: C } = h, $ = lr(k, g.x, g.y);
        s((w) => w.map((X) => {
          if (X.id !== k.id) return X;
          let { x: N, y: I, w: D, h: O } = k;
          if (C.includes("e") && (D = Math.max(20, $.x - k.x)), C.includes("s") && (O = Math.max(20, $.y - k.y)), C.includes("w")) {
            const F = k.x + k.w;
            N = Math.min($.x, F - 20), D = F - N;
          }
          if (C.includes("n")) {
            const F = k.y + k.h;
            I = Math.min($.y, F - 20), O = F - I;
          }
          return { ...X, x: N, y: I, w: D, h: O, manualSize: X.type === "text" ? !0 : X.manualSize };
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
    x,
    u,
    r,
    t,
    n,
    y,
    i,
    v
  ]);
}
function cd(t) {
  sd(t), ad(t);
}
const ld = Math.PI * 2;
function An(t, e) {
  return Math.hypot(t[0] - e[0], t[1] - e[1]);
}
function ud(t) {
  let e = 0;
  for (let n = 1; n < t.length; n++) e += An(t[n - 1], t[n]);
  return e;
}
function yo(t, e, n) {
  const r = n[0] - e[0], o = n[1] - e[1], i = r * r + o * o;
  if (i === 0) return An(t, e);
  const a = Math.max(0, Math.min(1, ((t[0] - e[0]) * r + (t[1] - e[1]) * o) / i));
  return Math.hypot(t[0] - (e[0] + a * r), t[1] - (e[1] + a * o));
}
function lo(t, e) {
  if (t.length < 3) return [...t];
  let n = 0, r = 0;
  for (let a = 1; a < t.length - 1; a++) {
    const s = yo(t[a], t[0], t[t.length - 1]);
    s > n && (n = s, r = a);
  }
  if (n <= e) return [t[0], t[t.length - 1]];
  const o = lo(t.slice(0, r + 1), e), i = lo(t.slice(r), e);
  return [...o.slice(0, -1), ...i];
}
function Yi(t, e) {
  let n = 0;
  for (const r of t) {
    let o = 1 / 0;
    for (let i = 0; i < e.length; i++)
      o = Math.min(o, yo(r, e[i], e[(i + 1) % e.length]));
    n += o;
  }
  return n / t.length;
}
function Gr(t, e) {
  const n = [];
  for (let r = 0; r < t.length; r++) {
    const o = t[r], i = t[(r + 1) % t.length], a = Math.max(1, Math.ceil(An(o, i) / e));
    for (let s = 0; s < a; s++) {
      const p = s / a;
      n.push([o[0] + (i[0] - o[0]) * p, o[1] + (i[1] - o[1]) * p]);
    }
  }
  return n.push([t[0][0], t[0][1]]), n;
}
function Pi(t, e, n, r, o) {
  const i = [];
  for (let a = 0; a <= o; a++) {
    const s = a / o * ld;
    i.push([t + n * Math.cos(s), e + r * Math.sin(s)]);
  }
  return i;
}
function dd(t, e = 24) {
  const n = [];
  for (const $ of t) {
    const w = n[n.length - 1];
    (!w || An(w, $) > 0.01) && n.push($);
  }
  if (n.length < 2) return null;
  let r = 1 / 0, o = 1 / 0, i = -1 / 0, a = -1 / 0;
  for (const [$, w] of n)
    r = Math.min(r, $), o = Math.min(o, w), i = Math.max(i, $), a = Math.max(a, w);
  const s = i - r, p = a - o, m = Math.hypot(s, p);
  if (m < e) return null;
  const c = n[0], y = n[n.length - 1], u = ud(n), v = An(c, y);
  if (v >= m * 0.8 && Math.max(...n.map((w) => yo(w, c, y))) <= Math.max(3, v * 0.07) && u <= v * 1.15)
    return { kind: "line", points: [[c[0], c[1]], [y[0], y[1]]] };
  if (v > Math.max(m * 0.25, 12) || n.length < 8) return null;
  const x = (r + i) / 2, b = (o + a) / 2, f = Math.max(s / 2, 1), h = Math.max(p / 2, 1);
  let l = 0;
  for (const [$, w] of n) {
    const X = Math.hypot(($ - x) / f, (w - b) / h);
    l += Math.abs(X - 1) * Math.min(f, h);
  }
  l /= n.length;
  const g = [...n.slice(0, -1), c], d = lo(g, m * 0.09).slice(0, -1), S = d.length, k = S >= 3 ? Yi(n, d) : 1 / 0, C = Math.max(2, m / 60);
  if (S >= 3 && S <= 6 && k < l * 0.8 && k <= m * 0.05) {
    if (S === 4) {
      const $ = [[r, o], [i, o], [i, a], [r, a]];
      return Yi(n, $) <= m * 0.06 ? { kind: "rectangle", points: Gr($, C) } : { kind: "rectangle", points: Gr(d, C) };
    }
    return { kind: S === 3 ? "triangle" : "polygon", points: Gr(d, C) };
  }
  if (l <= Math.min(f, h) * 0.18 + 2) {
    const $ = Math.abs(f - h) <= Math.max(f, h) * 0.15, w = (f + h) / 2;
    return $ ? { kind: "circle", points: Pi(x, b, w, w, 72) } : { kind: "ellipse", points: Pi(x, b, f, h, 72) };
  }
  return null;
}
const hd = 550, fd = 6, pd = 28;
function md(t) {
  const e = gt(t);
  e.current = t;
  const n = gt([]), r = gt([]), o = gt([]), i = gt(null), a = gt(null), s = gt(null), p = gt(null), m = Xe(() => {
    const c = () => {
      p.current !== null && clearTimeout(p.current), p.current = null;
    }, y = () => {
      var C;
      p.current = null;
      const l = e.current, g = s.current, d = l.activeDrawRef.current;
      if (!l.holdToShape || !g || g.snapped || (d == null ? void 0 : d.id) !== g.shapeId || !d.points) return;
      x(), b();
      const S = Math.max(l.cameraRef.current.z, 0.1), k = dd(d.points, pd / S);
      if (k) {
        if (g.snapped = !0, o.current = [], d.pressures && d.pressures.length > 0) {
          const $ = d.pressures.reduce((w, X) => w + X, 0) / d.pressures.length;
          d.pressures = k.points.map(() => $);
        }
        d.points = k.points, v(), (C = l.onShapeRecognized) == null || C.call(l, k.kind);
      }
    }, u = (l, g) => {
      const d = s.current;
      !e.current.holdToShape || !d || d.snapped || d.anchor && Math.hypot(l - d.anchor.x, g - d.anchor.y) <= fd || (d.anchor = { x: l, y: g }, c(), p.current = setTimeout(y, hd));
    }, v = () => {
      const l = e.current;
      pr(
        l.liveStrokeCanvasRef.current,
        l.pendingDrawsRef.current,
        l.activeDrawRef.current,
        l.cameraRef.current,
        window.devicePixelRatio || 1,
        o.current,
        l.fastPenInput
      );
    }, x = () => {
      i.current !== null && cancelAnimationFrame(i.current), i.current = null;
    }, b = () => {
      var k;
      const l = e.current, g = l.activeDrawRef.current, d = n.current.splice(0), S = r.current.splice(0);
      (g == null ? void 0 : g.id) === ((k = s.current) == null ? void 0 : k.shapeId) && (g != null && g.points) && Ni(
        g.points,
        d,
        l.cameraRef.current.z,
        g.type === "draw" ? g.inkStyle : void 0,
        g.pressures,
        S
      );
    }, f = () => {
      a.current = null;
      const l = e.current, g = l.pendingDrawsRef.current.filter((d) => !l.queuedDrawIdsRef.current.has(d.id));
      if (g.length !== 0) {
        for (const d of g) l.queuedDrawIdsRef.current.add(d.id);
        l.commitDrawBatch(g);
      }
    };
    return {
      start(l, g) {
        x(), n.current = [], r.current = [], o.current = [], c(), s.current = { shapeId: l.id, pointerId: g.pointerId, raw: !1, anchor: null, snapped: !1 }, e.current.activeDrawRef.current = l, e.current.applyInteraction({ kind: "drawing", id: l.id, pointerId: g.pointerId }), Number.isFinite(g.clientX) && Number.isFinite(g.clientY) && u(g.clientX, g.clientY), v();
      },
      move(l) {
        const g = e.current, d = s.current, S = g.activeDrawRef.current;
        if (!(!d || d.pointerId !== l.pointerId || (S == null ? void 0 : S.id) !== d.shapeId || !S.points || g.interactionRef.current.kind !== "drawing")) {
          if (l.type === "pointerrawupdate") {
            if (vo()) return;
            d.raw = !0;
          } else if (d.raw)
            return;
          if (!d.snapped) {
            if (l.shiftKey) {
              x(), n.current = [], r.current = [], o.current = [];
              const k = g.toPage(l.clientX, l.clientY);
              S.points = [S.points[0], [k.x, k.y]], S.pressures && (S.pressures = [S.pressures[0], S.pressures[S.pressures.length - 1]]), v();
              return;
            }
            o.current = [];
            for (const k of co(l)) {
              const C = g.toPage(k.clientX, k.clientY);
              n.current.push([C.x, C.y]), r.current.push(k.pointerType === "pen" && k.pressure > 0 ? k.pressure : Number.NaN);
            }
            if (g.fastPenInput && l.pointerType === "pen" && typeof l.getPredictedEvents == "function") {
              let k = [];
              try {
                k = l.getPredictedEvents();
              } catch {
                k = [];
              }
              const C = [];
              for (const $ of k) {
                if (!Number.isFinite($.clientX) || !Number.isFinite($.clientY)) continue;
                if (Math.hypot($.clientX - l.clientX, $.clientY - l.clientY) > 24) break;
                const w = g.toPage($.clientX, $.clientY);
                if (C.push([w.x, w.y]), C.length >= 4) break;
              }
              o.current = C;
            }
            Number.isFinite(l.clientX) && Number.isFinite(l.clientY) && u(l.clientX, l.clientY), i.current === null && (i.current = requestAnimationFrame(() => {
              i.current = null, b(), v();
            }));
          }
        }
      },
      finish: (l, g = !1) => {
        const d = s.current;
        if (l && (d == null ? void 0 : d.pointerId) !== l.pointerId) return;
        const S = e.current;
        c(), x(), o.current = [], d != null && d.snapped && (n.current = []), d != null && d.snapped && (r.current = []), b();
        const k = S.activeDrawRef.current;
        if (d && (k == null ? void 0 : k.id) === d.shapeId && k.points) {
          if (!d.snapped && (l == null ? void 0 : l.type) === "pointerup" && Number.isFinite(l.clientX) && Number.isFinite(l.clientY)) {
            const C = S.toPage(l.clientX, l.clientY);
            Ni(
              k.points,
              [[C.x, C.y]],
              S.cameraRef.current.z,
              k.type === "draw" ? k.inkStyle : void 0,
              k.pressures,
              [Number.NaN]
            );
          }
          S.pendingDrawsRef.current.push(nd(k)), S.activeDrawRef.current = null, S.pointers.current.delete(d.pointerId), S.interactionRef.current.kind === "drawing" && S.applyInteraction({ kind: "none" }), v();
        }
        s.current = null, g ? (a.current !== null && cancelAnimationFrame(a.current), f()) : a.current === null && (a.current = requestAnimationFrame(f));
      },
      cancel() {
        var d;
        c(), x(), n.current = [], r.current = [], o.current = [];
        const l = e.current, g = s.current;
        g && ((d = l.activeDrawRef.current) == null ? void 0 : d.id) === g.shapeId && (l.activeDrawRef.current = null, l.pointers.current.delete(g.pointerId), l.interactionRef.current.kind === "drawing" && l.applyInteraction({ kind: "none" }), v()), s.current = null;
      }
    };
  }, []);
  return Wt(() => {
    const c = t.containerRef.current, y = (b) => {
      b.target === c && e.current.pointers.current.has(b.pointerId) && !(c != null && c.hasPointerCapture(b.pointerId)) && m.finish(b);
    }, u = () => {
      m.finish(void 0, !0);
      const b = e.current;
      b.interactionRef.current.kind === "pinch" && b.applyInteraction({ kind: "none" }), b.interactionRef.current.kind === "none" && b.pointers.current.clear();
    }, v = () => {
      document.visibilityState === "hidden" && u();
    }, x = (b) => {
      b.key === "Escape" && s.current && b.target instanceof Node && (c != null && c.contains(b.target)) && (b.preventDefault(), m.cancel());
    };
    return window.addEventListener("pointerrawupdate", m.move), window.addEventListener("blur", u), window.addEventListener("keydown", x), document.addEventListener("visibilitychange", v), c == null || c.addEventListener("lostpointercapture", y), () => {
      window.removeEventListener("pointerrawupdate", m.move), window.removeEventListener("blur", u), window.removeEventListener("keydown", x), document.removeEventListener("visibilitychange", v), c == null || c.removeEventListener("lostpointercapture", y), i.current !== null && cancelAnimationFrame(i.current), a.current !== null && cancelAnimationFrame(a.current), p.current !== null && clearTimeout(p.current), p.current = null, i.current = null, a.current = null, n.current = [], s.current = null;
    };
  }, [m, t.containerRef]), m;
}
function xd({ containerRef: t, penModeRef: e, toolRef: n }) {
  Wt(() => {
    const r = t.current;
    if (!r) return;
    const o = r.ownerDocument, i = o.defaultView, a = /* @__PURE__ */ new Set(), s = (c) => {
      const y = Array.from(c.changedTouches), u = c.type !== "touchstart" && y.some((l) => a.has(l.identifier));
      if (c.type !== "touchstart")
        for (const l of y) a.delete(l.identifier);
      if (c.type === "touchcancel") return;
      const v = c.target instanceof Element ? c.target : null;
      if (v != null && v.closest("button, input, textarea, select, a, [data-canvas-inspector], [data-canvas-pen-palette]")) return;
      const x = n.current, b = x === "draw" || x === "highlighter" || x === "eraser", f = y.some((l) => l.touchType === "stylus"), h = c.type === "touchstart" && vo() && x !== "note" && x !== "text" && !(v != null && v.closest('[contenteditable="true"]')) && y.some((l) => {
        const g = l.radiusX || 0;
        return l.clientX - g < 10 || l.clientX + g > ((i == null ? void 0 : i.innerWidth) ?? 1 / 0) - 10;
      });
      if (!(!u && !e.current && !b && !f && !h)) {
        if (c.type === "touchstart")
          for (const l of y)
            Number.isFinite(l.identifier) && a.add(l.identifier);
        c.cancelable && c.preventDefault();
      }
    }, p = (c) => {
      const y = c.target instanceof Node && r.contains(c.target), u = o.activeElement && r.contains(o.activeElement);
      (y || u) && c.cancelable && c.preventDefault();
    }, m = { passive: !1, capture: !0 };
    for (const c of ["touchstart", "touchend", "touchcancel"])
      r.addEventListener(c, s, m);
    for (const c of ["gesturestart", "gesturechange", "gestureend"])
      o.addEventListener(c, p, m);
    return () => {
      for (const c of ["touchstart", "touchend", "touchcancel"])
        r.removeEventListener(c, s, !0);
      for (const c of ["gesturestart", "gesturechange", "gestureend"])
        o.removeEventListener(c, p, !0);
    };
  }, [t, e, n]);
}
const gd = {
  line: "직선",
  circle: "원",
  ellipse: "타원",
  triangle: "삼각형",
  rectangle: "사각형",
  polygon: "다각형"
};
function vd({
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
  activeColorRef: c,
  drawColorRef: y,
  drawCustomColorRef: u,
  drawStrokeWidth: v,
  drawInkStyle: x,
  eraserSettings: b,
  holdToShape: f = !1,
  fastPenInput: h = !1,
  objectSnapEnabled: l,
  camera: g,
  shapes: d,
  selected: S,
  isSpaceDown: k,
  textualTypes: C,
  setCamera: $,
  setShapes: w,
  setEditingId: X,
  setEraserPos: N,
  setGuides: I,
  setAnnouncement: D,
  applyInteraction: O,
  selectNow: F,
  beginHistory: _,
  endHistory: z,
  cancelHistory: et,
  commit: wt,
  onToolChange: Mt,
  expandToGroups: vt,
  toPage: at,
  createId: ht,
  liveStrokeCanvasRef: kt,
  activeDrawRef: $t,
  pendingDrawsRef: K,
  queuedDrawIdsRef: U,
  commitDrawBatch: j,
  setIsPenMode: V
}) {
  xd({ containerRef: t, penModeRef: m, toolRef: p });
  const B = md({
    containerRef: t,
    pointers: n,
    interactionRef: r,
    cameraRef: i,
    toPage: at,
    applyInteraction: O,
    liveStrokeCanvasRef: kt,
    activeDrawRef: $t,
    pendingDrawsRef: K,
    queuedDrawIdsRef: U,
    commitDrawBatch: j,
    holdToShape: f,
    fastPenInput: h,
    onShapeRecognized: (Q) => D(`도형으로 바꿈: ${gd[Q]}`)
  }), A = id({
    drawing: B,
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
    activeColorRef: c,
    drawColorRef: y,
    drawCustomColorRef: u,
    drawStrokeWidth: v,
    drawInkStyle: x,
    eraserSettings: b,
    fastPenInput: h,
    camera: g,
    shapes: d,
    selected: S,
    isSpaceDown: k,
    textualTypes: C,
    setShapes: w,
    setEditingId: X,
    applyInteraction: O,
    selectNow: F,
    beginHistory: _,
    cancelHistory: et,
    commit: wt,
    onToolChange: Mt,
    expandToGroups: vt,
    toPage: at,
    createId: ht,
    liveStrokeCanvasRef: kt,
    activeDrawRef: $t,
    pendingDrawsRef: K,
    setIsPenMode: V
  });
  return cd({
    objectSnapEnabled: l,
    drawing: B,
    containerRef: t,
    pointers: n,
    interactionRef: r,
    cameraRef: i,
    shapesRef: a,
    setCamera: $,
    setShapes: w,
    setEditingId: X,
    setEraserPos: N,
    setGuides: I,
    setAnnouncement: D,
    applyInteraction: O,
    selectNow: F,
    endHistory: z,
    commit: wt,
    onToolChange: Mt,
    expandToGroups: vt,
    toPage: at,
    createId: ht
  }), A;
}
function yd(t) {
  Gu(t);
  const e = Xe(() => ({
    get current() {
      return t.toolRef.current === "highlighter" ? "draw" : t.toolRef.current;
    },
    set current(n) {
      t.toolRef.current = n;
    }
  }), [t.toolRef]);
  return Ju({ ...t, toolRef: e }), vd(t);
}
function bd({
  isDarkMode: t,
  tool: e,
  isSpaceDown: n,
  interaction: r,
  zoom: o
}) {
  const i = n || r.kind === "pan" ? "grabbing" : e === "hand" ? "grab" : e === "draw" || e === "lasso" ? "crosshair" : e === "eraser" ? "cell" : e === "select" ? "default" : "crosshair", a = t ? st.gridDark : st.gridLight, s = 40 * o;
  return { cursor: i, gridColor: a, gridSize: s, strokeColorOf: (m) => m.strokeColor ? Wn(m) : m.color ? Lt[m.color].border : t ? "var(--canvas-slate-200)" : st.ink };
}
const nn = { width: 180, height: 120 };
function wd({ shapes: t, camera: e, isDarkMode: n, viewSize: r, onCenter: o }) {
  const i = gt(null), a = gt(!1), s = (h) => {
    const l = Et(h);
    return { x: l.minX, y: l.minY, width: l.maxX - l.minX, height: l.maxY - l.minY };
  }, p = t.length > 0 ? t.map(s).reduce((h, l) => ({
    x: Math.min(h.x, l.x),
    y: Math.min(h.y, l.y),
    width: Math.max(h.x + h.width, l.x + l.width) - Math.min(h.x, l.x),
    height: Math.max(h.y + h.height, l.y + l.height) - Math.min(h.y, l.y)
  })) : { x: 0, y: 0, width: 0, height: 0 }, m = {
    x: e.x,
    y: e.y,
    width: r.width / e.z,
    height: r.height / e.z
  }, c = Mc(p, m, nn), y = (h) => {
    const l = i.current;
    if (!l) return null;
    const g = l.getBoundingClientRect(), d = g.width > 0 ? nn.width / g.width : 1, S = g.height > 0 ? nn.height / g.height : 1;
    return c.toWorld({
      x: (h.clientX - g.left) * d,
      y: (h.clientY - g.top) * S
    });
  }, u = (h) => {
    h.stopPropagation(), h.preventDefault(), a.current = !0;
    try {
      h.currentTarget.setPointerCapture(h.pointerId);
    } catch {
    }
    const l = y(h);
    l && o(l);
  }, v = (h) => {
    if (!a.current) return;
    h.stopPropagation();
    const l = y(h);
    l && o(l);
  }, x = (h) => {
    h.stopPropagation(), a.current = !1;
  }, b = c.toMinimap(m);
  return /* @__PURE__ */ M(
    "div",
    {
      ref: i,
      "data-canvas-minimap": "true",
      role: "presentation",
      className: `absolute z-30 border rounded-lg overflow-hidden shadow-md cursor-crosshair ${n ? "bg-slate-900/90 border-slate-700" : "bg-white/90 border-slate-300"}`,
      style: { right: 12, bottom: 12, width: nn.width, height: nn.height },
      onPointerDown: u,
      onPointerMove: v,
      onPointerUp: x,
      onClick: (h) => h.stopPropagation(),
      children: /* @__PURE__ */ H("svg", { width: nn.width, height: nn.height, className: "block", children: [
        t.map((h) => {
          const l = s(h), g = c.toMinimap(l), d = h.color ? Lt[h.color].bg : st.marqueeFill;
          return /* @__PURE__ */ M(
            "rect",
            {
              "data-canvas-minimap-shape": h.id,
              x: g.x,
              y: g.y,
              width: Math.max(1.5, g.width),
              height: Math.max(1.5, g.height),
              fill: d,
              stroke: n ? "#475569" : "#94a3b8",
              strokeWidth: 0.5,
              rx: 1
            },
            h.id
          );
        }),
        /* @__PURE__ */ M(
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
function kd() {
  const t = ue * 2 + xe * 3 + cn * 2, e = Ke + 64;
  return [
    de("frame", "회의록", 0, 0, t, e + xe + ue),
    { id: "title", type: "text", x: ue, y: Ke, w: t - ue * 2, h: 44, text: "회의 제목 · 날짜 · 참석자" },
    Be("agenda", "안건", ue, e, "yellow"),
    Be("decisions", "결정", ue + xe + cn, e, "green"),
    Be("actions", "할 일", ue + (xe + cn) * 2, e, "blue")
  ];
}
function Md() {
  const t = ["월", "화", "수", "목", "금", "토", "일"], o = ue * 2 + 160 * t.length + 16 * (t.length - 1), i = Ke + 48 + 12 + 160 + ue, a = [de("frame", "주간 계획", 0, 0, o, i)];
  return t.forEach((s, p) => {
    const m = ue + p * 176;
    a.push({ id: `day-${p}`, type: "rect", x: m, y: Ke, w: 160, h: 48, color: p >= 5 ? "pink" : "grey", text: s }), a.push(Be(`plan-${p}`, "", m, Ke + 48 + 12, "yellow", 160));
  }), a;
}
function Sd() {
  const t = xe + ue * 2 + 80, e = Ke + (xe + cn) * 2 + ue + 40, n = 40, r = (t - xe) / 2;
  return [
    de("todo", "할 일", 0, 0, t, e),
    de("doing", "진행 중", t + n, 0, t, e),
    de("done", "완료", (t + n) * 2, 0, t, e),
    Be("todo-1", "예: 자료 조사", r, Ke, "yellow"),
    Be("todo-2", "예: 초안 쓰기", r, Ke + xe + cn, "yellow")
  ];
}
function $d() {
  return [
    de("strengths", "강점 (S)", 0, 0, 400, 320, "green"),
    de("weaknesses", "약점 (W)", 424, 0, 400, 320, "red"),
    de("opportunities", "기회 (O)", 0, 344, 400, 320, "blue"),
    de("threats", "위협 (T)", 424, 344, 400, 320, "peach")
  ];
}
function Cd() {
  return [
    de("keep", "Keep · 계속할 것", 0, 0, 360, 480, "green"),
    de("problem", "Problem · 문제", 392, 0, 360, 480, "red"),
    de("try", "Try · 시도할 것", 392 * 2, 0, 360, 480, "blue")
  ];
}
function Id() {
  const i = [
    ["idea-1", 320, -130],
    ["idea-2", 320, 130],
    ["idea-3", -320, -130],
    ["idea-4", -320, 130]
  ], a = [
    { id: "topic", type: "rect", x: -200 / 2, y: -80 / 2, w: 200, h: 80, color: "purple", text: "주제" }
  ];
  return i.forEach(([s, p, m], c) => {
    a.push(Be(s, `생각 ${c + 1}`, p - 140 / 2, m - 140 / 2, "yellow", 140)), a.push(wr("topic", s, `link-${c + 1}`));
  }), a;
}
const Dd = [
  { id: "meeting", name: "회의록", description: "안건 · 결정 · 할 일 메모가 있는 회의 기록판", build: kd },
  { id: "weekly", name: "주간 계획", description: "월요일부터 일요일까지 요일별 칸", build: Md },
  { id: "kanban", name: "칸반", description: "할 일 · 진행 중 · 완료 세 칸", build: Sd },
  { id: "swot", name: "SWOT", description: "강점 · 약점 · 기회 · 위협 2×2", build: $d },
  { id: "kpt", name: "회고 (KPT)", description: "Keep · Problem · Try 세 칸", build: Cd },
  { id: "mindmap", name: "마인드맵", description: "가운데 주제와 생각 네 개", build: Id }
], Xd = 50, Ei = 5;
function Fd(t, e = "yellow") {
  return t.replace(/\r\n?/g, `
`).split(`
`).map((r) => r.trim()).filter((r) => r.length > 0).slice(0, Xd).map((r, o) => Be(
    `line-${o}`,
    r,
    o % Ei * (xe + cn),
    Math.floor(o / Ei) * (xe + cn),
    e
  ));
}
const nr = { minRows: 1, maxRows: 20, minCols: 1, maxCols: 10 }, Li = 160, Ti = 48;
function Di(t, e, n) {
  return Number.isNaN(t) ? e : Math.min(n, Math.max(e, Math.round(t)));
}
function Od(t, e) {
  const n = Di(t, nr.minRows, nr.maxRows), r = Di(e, nr.minCols, nr.maxCols), o = [];
  for (let i = 0; i < n; i += 1)
    for (let a = 0; a < r; a += 1)
      o.push({
        id: `cell-${i}-${a}`,
        type: "rect",
        x: a * Li,
        y: i * Ti,
        w: Li,
        h: Ti,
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
const Oe = 0.1, Se = 4, Fi = ["note", "card", "text", "rect", "ellipse", "triangle", "diamond", "hexagon", "star", "frame", "arrow"];
function Ba(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function Oi(t, e, n) {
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
        return Ba(r);
    }
  });
}
function Vr(t, e, n) {
  return t.map((r) => e.has(r.id) && r.type === "draw" && !r.locked ? { ...r, ...n } : r);
}
function zd(t, e) {
  const n = Math.min(...t.map((s) => s.x)), r = Math.min(...t.map((s) => s.y)), o = Math.max(...t.map((s) => s.x + s.w)), i = Math.max(...t.map((s) => s.y + s.h)), a = Math.max(1, e.split(`
`).length);
  return { x: n, y: r, w: Math.max(120, o - n), h: Math.max(44, Math.min(i - r, a * 40)) };
}
function rr(t = "s") {
  return `${t}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}
const _d = Ps(function({
  boardIdentity: e = "standalone",
  isDarkMode: n,
  tool: r,
  activeColor: o,
  defaultActiveColor: i,
  onActiveColorChange: a,
  drawStrokeWidth: s,
  onDrawStrokeWidthChange: p,
  onToolChange: m,
  onDirty: c,
  onZoomChange: y,
  onSelectionChange: u,
  shapes: v,
  onShapesChange: x,
  peerCursors: b,
  onLocalCursor: f,
  renderDiagram: h,
  onRecognizeHandwriting: l,
  onSaveSelectionImage: g,
  onPresentationChange: d,
  drawInkStyle: S,
  onDrawInkStyleChange: k,
  objectSnapEnabled: C,
  onObjectSnapEnabledChange: $,
  showGrid: w,
  onShowGridChange: X,
  showMinimap: N,
  onShowMinimapChange: I,
  fastPenInput: D,
  onFastPenInputChange: O,
  currentUserName: F
}, _) {
  var To, Do, Fo, Oo, _o;
  const {
    drawInkStyle: z,
    objectSnapEnabled: et,
    showGrid: wt,
    minimapEnabled: Mt,
    eraserSettings: vt,
    holdToShape: at,
    fastPenInput: ht,
    selectInkStyle: kt,
    selectObjectSnap: $t,
    selectMinimap: K,
    selectEraserSettings: U,
    selectHoldToShape: j,
    selectFastPenInput: V
  } = fu({
    drawInkStyle: S,
    onDrawInkStyleChange: k,
    objectSnapEnabled: C,
    onObjectSnapEnabledChange: $,
    showGrid: w,
    onShowGridChange: X,
    showMinimap: N,
    onShowMinimapChange: I,
    fastPenInput: D,
    onFastPenInputChange: O
  }), {
    containerRef: B,
    editorRef: A,
    setLocalShapes: Q,
    controlled: Ft,
    shapes: Y,
    setShapes: R,
    camera: q,
    setCamera: nt,
    cameraRef: rt,
    selected: zt,
    selectedRef: ft,
    editingId: L,
    setEditingId: T,
    editingIdRef: ut,
    interaction: ot,
    interactionRef: It,
    applyInteraction: _t,
    isSpaceDown: ee,
    setIsSpaceDown: yt,
    guides: pt,
    setGuides: Ct,
    announcement: Nt,
    setAnnouncement: dt,
    showInspectorPalette: Ht,
    setShowInspectorPalette: Vt,
    eraserPos: ne,
    setEraserPos: Ne,
    isPenMode: Tt,
    setIsPenMode: Gt,
    penModeRef: ce,
    setActiveColor: qt,
    activeColorRef: Pe,
    drawColor: ye,
    setDrawColor: be,
    drawColorRef: we,
    drawCustomColorRef: Sn,
    drawCustomColor: ln,
    setDrawCustomColor: Ee,
    drawStrokeWidth: le,
    setDrawStrokeWidth: je,
    installedFontFamilies: Re,
    pointers: fe,
    past: E,
    future: it,
    selectNow: bt,
    commit: Pt,
    deleteSelection: pe,
    beginHistory: Le,
    endHistory: Ue,
    cancelHistory: Mr,
    toPage: Hn,
    viewportCentre: Z,
    expandToGroups: ct,
    toolRef: mt,
    shapesRef: J,
    liveStrokeCanvasRef: jt,
    activeDrawRef: Qt,
    pendingDrawsRef: me,
    queuedDrawIdsRef: Ge,
    commitDrawBatch: $n,
    applyRemoteChanges: Kn
  } = wu({
    boardIdentity: e,
    tool: r,
    activeColor: o,
    defaultActiveColor: i,
    onActiveColorChange: a,
    controlledShapes: v,
    onShapesChange: x,
    onDirty: c,
    defaultDrawStrokeWidth: s
  }), Ve = tt.useRef(s);
  tt.useEffect(() => {
    s === void 0 || Ve.current === s || (Ve.current = s, je(s));
  }, [s, je]);
  const qe = tt.useRef(p);
  qe.current = p, tt.useEffect(() => {
    var P;
    (P = qe.current) == null || P.call(qe, le);
  }, [le]);
  const Cn = tt.useRef(null), [In, ke] = tt.useState(null);
  tt.useEffect(() => {
    r !== "draw" && r !== "highlighter" && r !== "eraser" && r !== "lasso" && ke(null);
  }, [r]);
  const [un, Yt] = tt.useState(!1), [Rt, dn] = tt.useState(""), [hn, Sr] = tt.useState(-1), bo = tt.useRef(null), Xn = tt.useMemo(() => Ou(Y, Rt), [Y, Rt]);
  tt.useEffect(() => {
    var P;
    un && ((P = bo.current) == null || P.focus());
  }, [un]);
  const Te = () => {
    var G;
    const P = (G = B.current) == null ? void 0 : G.getBoundingClientRect();
    return { width: (P == null ? void 0 : P.width) ?? 0, height: (P == null ? void 0 : P.height) ?? 0 };
  }, wo = tt.useCallback((P, G) => {
    if (G.length === 0) return;
    const W = (P % G.length + G.length) % G.length;
    Sr(W);
    const lt = G[W];
    bt(/* @__PURE__ */ new Set([lt]));
    const St = J.current.find((Yn) => Yn.id === lt);
    if (!St) return;
    const { width: Dt, height: At } = Te();
    if (Dt <= 0 || At <= 0) return;
    const Xt = Et(St), Kt = Math.min(
      1,
      rt.current.z,
      Math.max(Oe, Math.min(Dt / (Xt.maxX - Xt.minX + 160), At / (Xt.maxY - Xt.minY + 160)))
    );
    nt(Br(
      { x: (Xt.minX + Xt.maxX) / 2, y: (Xt.minY + Xt.maxY) / 2 },
      Dt,
      At,
      Kt
    )), dt(`${lt}로 이동`);
  }, [rt, bt, dt, nt, J]), ja = tt.useCallback((P) => {
    wo(hn + P, Xn);
  }, [hn, Xn, wo]), ko = tt.useCallback(() => {
    var P;
    Yt(!1), (P = B.current) == null || P.focus();
  }, [B]), $r = tt.useCallback(() => {
    const P = Ln(J.current), { width: G, height: W } = Te();
    !P || G <= 0 || W <= 0 || nt(yn(P, G, W, Oe, Se));
  }, [nt, J]), Cr = tt.useCallback(() => {
    const P = ft.current, G = Ln(J.current.filter((St) => P.has(St.id))), { width: W, height: lt } = Te();
    !G || W <= 0 || lt <= 0 || nt(yn(G, W, lt, Oe, Se));
  }, [ft, nt, J]), Ir = tt.useCallback(() => {
    const { width: P, height: G } = Te(), W = rt.current, lt = W.x + P / 2 / W.z, St = W.y + G / 2 / W.z;
    nt({ x: lt - P / 2 / Se, y: St - G / 2 / Se, z: Se });
  }, [rt, nt]), Ra = tt.useCallback((P) => {
    const G = ft.current, W = J.current, { width: lt, height: St } = Te();
    if (W.length === 0 || lt <= 0 || St <= 0) return;
    const Dt = yn(Ln(W), lt, St, Oe, Se).z, At = Ln(W.filter((Yn) => G.has(Yn.id))), Xt = At ? yn(At, lt, St, Oe, Se).z : null, Kt = Sc(rt.current.z, Dt, Xt, P);
    Kt && (Kt === "all" ? $r() : Kt === "selection" ? Cr() : Ir());
  }, [rt, $r, Cr, ft, J, Ir]), Ua = tt.useCallback((P) => {
    const G = J.current.find((Dt) => Dt.id === P), { width: W, height: lt } = Te();
    if (!G || W <= 0 || lt <= 0) return;
    const St = Et(G);
    Fu(St, rt.current, W, lt) || nt(Br(
      { x: (St.minX + St.maxX) / 2, y: (St.minY + St.maxY) / 2 },
      W,
      lt,
      rt.current.z
    ));
  }, [rt, nt, J]), Ga = tt.useCallback((P) => {
    const { width: G, height: W } = Te();
    G <= 0 || W <= 0 || nt(Br(P, G, W, rt.current.z));
  }, [rt, nt]), Mo = tt.useRef(void 0);
  Mo.current = {
    openFind: () => {
      Sr(-1), Yt(!0);
    },
    fitAll: $r,
    fitSelection: Cr,
    zoomMax: Ir,
    smartZoom: Ra,
    revealShape: Ua
  };
  const [Zt, So] = tt.useState(!1), [Bn, $o] = tt.useState(0), Ye = tt.useRef(!1), fn = tt.useRef(0), Ze = tt.useRef(null), re = tt.useRef({
    frames: [],
    restoreCamera: { x: -400, y: -300, z: 1 }
  }), Me = tt.useRef(d);
  Me.current = d;
  const Co = 72, pn = tt.useCallback((P) => {
    var lt;
    const G = J.current.find((St) => St.id === P), W = (lt = B.current) == null ? void 0 : lt.getBoundingClientRect();
    !G || !W || W.width <= 0 || W.height <= Co || nt(_a(Et(G), W.width, W.height - Co, Oe, Se, 24));
  }, [B, nt, J]), Je = tt.useCallback((P) => {
    const G = re.current.frames;
    if (G.length === 0) return;
    const W = Math.max(0, Math.min(G.length - 1, P));
    fn.current = W, $o(W), pn(G[W].id), dt(`${W + 1} / ${G.length} ${G[W].name}`.trim());
  }, [pn, dt]), mn = tt.useCallback((P) => {
    Je(fn.current + P);
  }, [Je]), Va = tt.useCallback((P) => {
    var lt, St;
    const G = so(J.current);
    if (G.length === 0) {
      dt("발표할 프레임이 없습니다");
      return;
    }
    let W = 0;
    if (P) {
      const Dt = G.findIndex((At) => At.id === P);
      Dt >= 0 && (W = Dt);
    }
    if (Ye.current) {
      re.current.frames = G, Je(W);
      return;
    }
    re.current.frames = G, re.current.restoreCamera = { ...rt.current }, bt(/* @__PURE__ */ new Set()), T(null), Yt(!1), Ye.current = !0, So(!0), (lt = Me.current) == null || lt.call(Me, !0), Je(W), (St = B.current) == null || St.focus();
  }, [rt, B, Je, bt, dt, T, J]), zn = tt.useCallback(() => {
    var P, G;
    Ye.current && (Ze.current = null, Ye.current = !1, So(!1), nt(re.current.restoreCamera), (P = Me.current) == null || P.call(Me, !1), dt("발표를 끝냈습니다"), (G = B.current) == null || G.focus());
  }, [B, dt, nt]);
  tt.useEffect(() => {
    var St;
    if (!Ye.current) return;
    const P = so(Y);
    if (P.length === 0) {
      zn();
      return;
    }
    const G = (St = re.current.frames[fn.current]) == null ? void 0 : St.id;
    re.current.frames = P;
    const W = P.findIndex((Dt) => Dt.id === G), lt = W >= 0 ? W : Math.min(fn.current, P.length - 1);
    fn.current = lt, $o(lt), pn(P[lt].id);
  }, [pn, Y, zn]), tt.useEffect(() => () => {
    var P;
    Ye.current && (Ye.current = !1, (P = Me.current) == null || P.call(Me, !1));
  }, []);
  const qa = tt.useCallback(() => Ye.current, []), Io = tt.useRef(void 0);
  Io.current = {
    next: () => mn(1),
    previous: () => mn(-1),
    first: () => Je(0),
    last: () => Je(re.current.frames.length - 1),
    end: zn
  }, tt.useEffect(() => {
    if (!Zt) return;
    const P = () => {
      const lt = re.current.frames[fn.current];
      lt && pn(lt.id);
    }, G = B.current, W = typeof ResizeObserver < "u" && G ? new ResizeObserver(P) : null;
    return W && G && W.observe(G), window.addEventListener("resize", P), document.addEventListener("fullscreenchange", P), () => {
      W == null || W.disconnect(), window.removeEventListener("resize", P), document.removeEventListener("fullscreenchange", P);
    };
  }, [B, pn, Zt]);
  const jn = tt.useRef(/* @__PURE__ */ new Set()), Za = tt.useCallback((P) => {
    if (P.pointerType === "touch") {
      if (jn.current.add(P.pointerId), jn.current.size > 1) {
        Ze.current = null;
        return;
      }
      Ze.current = { pointerId: P.pointerId, startX: P.clientX, startY: P.clientY };
      try {
        P.currentTarget.setPointerCapture(P.pointerId);
      } catch {
      }
    }
  }, []), Ja = tt.useCallback((P) => {
    jn.current.delete(P.pointerId);
    const G = Ze.current;
    if (!G || G.pointerId !== P.pointerId) return;
    Ze.current = null;
    const W = P.clientX - G.startX, lt = P.clientY - G.startY;
    Math.abs(W) > 60 && Math.abs(W) > Math.abs(lt) && mn(W < 0 ? 1 : -1);
  }, [mn]), Qa = tt.useCallback((P) => {
    var G;
    jn.current.delete(P.pointerId), ((G = Ze.current) == null ? void 0 : G.pointerId) === P.pointerId && (Ze.current = null);
  }, []);
  ge(() => {
    const P = jt.current, G = B.current;
    if (!P || !G) return;
    const W = () => {
      const St = rd(P, G.clientWidth, G.clientHeight, window.devicePixelRatio || 1), Dt = new Set(Y.map((At) => At.id));
      me.current = me.current.filter((At) => !Dt.has(At.id));
      for (const At of Dt) Ge.current.delete(At);
      pr(P, me.current, Qt.current, rt.current, St, null, ht);
    };
    if (W(), typeof ResizeObserver > "u")
      return window.addEventListener("resize", W), () => window.removeEventListener("resize", W);
    const lt = new ResizeObserver(W);
    return lt.observe(G), window.addEventListener("resize", W), () => {
      lt.disconnect(), window.removeEventListener("resize", W);
    };
  }, [Qt, q, rt, B, jt, me, Ge, Y, ht]);
  const Xr = Hu({
    containerRef: B,
    shapesRef: J,
    clipboardRef: Cn,
    selectedRef: ft,
    commit: Pt,
    deleteSelection: pe,
    selectNow: bt,
    setAnnouncement: dt,
    createId: rr,
    viewportCentre: Z
  }), {
    inspectorSelection: Rn,
    inspectorShape: Nn,
    hoveredShapeId: ts,
    onContainerPointerMove: es,
    onContainerPointerLeave: ns
  } = ku({
    containerRef: B,
    camera: q,
    interactionRef: It,
    toolRef: mt,
    pointers: fe,
    shapesRef: J,
    setCamera: nt,
    minZoom: Oe,
    maxZoom: Se,
    shapes: Y,
    selected: zt,
    editingId: L,
    textualTypes: Fi,
    onZoomChange: y,
    onSelectionChange: u,
    onLocalCursor: f,
    toPage: Hn
  }), [Xo, zr] = tt.useState(!1);
  tt.useEffect(() => {
    Nn || zr(!1);
  }, [Nn]);
  const Nr = tt.useCallback((P) => {
    const G = new Set(ft.current);
    G.size !== 0 && Pt((W) => Oi(W, G, P));
  }, [Pt, ft]), rs = tt.useCallback((P) => {
    je(P), Nr(P);
  }, [Nr]), os = tt.useCallback((P) => {
    be(P);
    const G = new Set(
      J.current.filter((W) => W.type === "draw" && ft.current.has(W.id)).map((W) => W.id)
    );
    G.size > 0 && Pt((W) => Vr(W, G, { color: P, strokeColor: void 0 }));
  }, [Pt, ft, be, J]), is = tt.useCallback((P) => {
    Ee(P);
    const G = new Set(
      J.current.filter((W) => W.type === "draw" && ft.current.has(W.id)).map((W) => W.id)
    );
    G.size > 0 && Pt((W) => Vr(W, G, { strokeColor: P }));
  }, [Pt, ft, Ee, J]), [Yr, zo] = tt.useState(!1), as = tt.useCallback(async () => {
    if (!l || Yr) return;
    const P = new Set(J.current.filter((W) => W.type === "draw" && !W.locked && ft.current.has(W.id)).map((W) => W.id));
    if (P.size === 0) return;
    const G = J.current.filter((W) => P.has(W.id));
    zo(!0), dt("손글씨 인식 중…");
    try {
      const W = await Dn(() => cr(J.current, P, !1));
      if (!W) {
        dt("손글씨 이미지를 만들지 못했습니다");
        return;
      }
      const lt = (await l(W)).trim();
      if (!lt) {
        dt("인식된 글자가 없습니다");
        return;
      }
      const St = { id: rr(), type: "text", ...zd(G, lt), text: lt };
      Pt((Dt) => [...Dt.filter((At) => !P.has(At.id)), St]), bt(/* @__PURE__ */ new Set([St.id])), dt("글자로 변환됨");
    } catch {
      dt("손글씨를 인식하지 못했습니다");
    } finally {
      zo(!1);
    }
  }, [Pt, l, Yr, bt, ft, dt, J]), [Pr, No] = tt.useState(!1), ss = tt.useCallback(async () => {
    if (!g || Pr) return;
    const P = new Set(ft.current);
    if (P.size !== 0) {
      No(!0), dt("이미지 만드는 중…");
      try {
        const G = await Dn(() => cr(J.current, P, !1));
        if (!G) {
          dt("이미지를 만들지 못했습니다");
          return;
        }
        await g(G), dt("이미지로 저장했습니다");
      } catch {
        dt("이미지를 저장하지 못했습니다");
      } finally {
        No(!1);
      }
    }
  }, [g, Pr, ft, dt, J]), cs = typeof navigator < "u" && typeof ((To = navigator.clipboard) == null ? void 0 : To.write) == "function" && typeof ClipboardItem < "u", ls = tt.useCallback(() => {
    const P = new Set(ft.current);
    if (P.size === 0) return;
    const G = Dn(() => cr(J.current, P, !1)).then((W) => {
      if (!W) throw new Error("No image");
      return W;
    });
    dt("이미지 복사 중…"), navigator.clipboard.write([new ClipboardItem({ "image/png": G })]).then(() => dt("이미지를 클립보드에 복사했습니다")).catch(() => dt("이미지를 복사하지 못했습니다"));
  }, [ft, dt, J]), Un = tt.useCallback((P, G) => {
    const W = ft.current;
    if (W.size !== 1) return !1;
    const lt = [...W][0], St = J.current.find((Xt) => Xt.id === lt);
    if (!St || St.locked || !br(St.type)) return !1;
    const Dt = P(J.current, St, rr);
    return Pt((Xt) => [...Xt, ...Dt.additions]), bt(/* @__PURE__ */ new Set([Dt.nodeId])), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (Xt) => {
      Xt();
    })(() => T(Dt.nodeId)), dt(G), !0;
  }, [Pt, bt, ft, dt, T, J]), Yo = tt.useCallback(() => Un(Jl, "하위 가지 추가됨"), [Un]), Po = tt.useCallback(() => Un(Ql, "같은 단계 추가됨"), [Un]), {
    onPointerDown: us,
    onResizeHandleDown: ds,
    onRotateHandleDown: hs,
    onSelectionRotateHandleDown: fs,
    onConnectHandleDown: ps,
    onBendHandleDown: ms,
    onOrthogonalSegmentHandleDown: xs,
    onArrowEndpointDown: gs
  } = yd({
    ref: _,
    containerRef: B,
    viewActionsRef: Mo,
    editorRef: A,
    pointers: fe,
    interactionRef: It,
    cameraRef: rt,
    shapesRef: J,
    toolRef: mt,
    penModeRef: ce,
    activeColorRef: Pe,
    drawColorRef: we,
    drawCustomColorRef: Sn,
    setDrawColor: be,
    setActiveColor: qt,
    drawStrokeWidth: le,
    drawInkStyle: z,
    eraserSettings: vt,
    holdToShape: at,
    fastPenInput: ht,
    objectSnapEnabled: et,
    setSelectedStrokeWidth: Nr,
    camera: q,
    shapes: Y,
    selected: zt,
    isSpaceDown: ee,
    setCamera: nt,
    setShapes: R,
    setEditingId: T,
    setEraserPos: Ne,
    setGuides: Ct,
    setAnnouncement: dt,
    applyInteraction: _t,
    selectNow: bt,
    selectionActions: Xr,
    past: E,
    future: it,
    beginHistory: Le,
    endHistory: Ue,
    cancelHistory: Mr,
    commit: Pt,
    deleteSelection: pe,
    onDirty: c,
    onToolChange: m,
    controlled: Ft,
    isDarkMode: n,
    minZoom: Oe,
    maxZoom: Se,
    textualTypes: Fi,
    selectedRef: ft,
    editingIdRef: ut,
    setIsSpaceDown: yt,
    viewportCentre: Z,
    setLocalShapes: Q,
    expandToGroups: ct,
    toPage: Hn,
    createId: rr,
    addMindMapChild: Yo,
    addMindMapSibling: Po,
    setPenPanel: ke,
    liveStrokeCanvasRef: jt,
    activeDrawRef: Qt,
    pendingDrawsRef: me,
    queuedDrawIdsRef: Ge,
    commitDrawBatch: $n,
    setIsPenMode: Gt,
    presentingRef: Ye,
    presentationActionsRef: Io,
    startPresentation: Va,
    stopPresentation: zn,
    isPresenting: qa,
    applyRemoteChanges: Kn
  }), { cursor: vs, gridColor: ys, gridSize: Eo, strokeColorOf: bs } = bd({
    isDarkMode: n,
    tool: r === "highlighter" ? "draw" : r,
    isSpaceDown: ee,
    interaction: ot,
    zoom: q.z
  }), Er = (P) => {
    const G = ft.current, W = ut.current, lt = new Set(G);
    if (W && lt.add(W), lt.size === 0) return;
    const St = "strokeWidth" in P, Dt = Object.keys(P).every((Xt) => Xt === "color" || Xt === "fillColor" || Xt === "strokeColor" || Xt === "strokeWidth");
    if (Rn.length > 0 && Rn.every((Xt) => Xt.type === "draw") && Dt) {
      const Xt = "color" in P ? P.color : void 0, Kt = "strokeWidth" in P ? P.strokeWidth : void 0;
      Pt((Yn) => Vr(Yn, lt, {
        ...Xt !== void 0 ? { color: Xt } : {},
        ...Kt !== void 0 ? { strokeWidth: Kt } : {},
        // An explicit `strokeColor: undefined` clears the wheel colour.
        ..."strokeColor" in P ? { strokeColor: P.strokeColor } : {}
      }));
      return;
    }
    if (St) {
      const Xt = P.strokeWidth;
      if (Xt !== void 0 && Object.keys(P).length === 1) {
        Pt((Kt) => Oi(Kt, lt, Xt));
        return;
      }
    }
    Pt((Xt) => Xt.map((Kt) => {
      if (!lt.has(Kt.id) || Kt.locked) return Kt;
      if (!St) return { ...Kt, ...P };
      switch (Kt.type) {
        case "arrow":
        case "frame":
        case "rect":
        case "ellipse":
        case "triangle":
        case "diamond":
        case "hexagon":
        case "star":
          return { ...Kt, ...P };
        case "note":
        case "card":
        case "text":
        case "image":
          return Kt;
        case "draw":
          return { ...Kt, ...P };
        default:
          return Ba(Kt);
      }
    }));
  }, {
    commitEditorHtml: ws,
    applyFormat: ks,
    applyList: Ms,
    onEditorKeyDown: Ss,
    applyCustomFontFamily: $s
  } = du({
    editorRef: A,
    editingId: L,
    setShapes: R,
    setAnnouncement: dt,
    onDirty: c,
    patchSelected: Er
  }), { renderEditor: Cs, renderShapeBody: Is } = lu({
    camera: q,
    editingId: L,
    isDarkMode: n,
    editorRef: A,
    commitEditorHtml: ws,
    onEditorKeyDown: Ss,
    setShapes: R,
    onDirty: c,
    renderDiagram: h
  }), Xs = ot.kind === "marquee" ? ot : null, zs = ot.kind === "lasso" ? ot : null, Ns = tt.useCallback(() => {
    var P;
    fe.current.clear(), Qt.current = null, _t({ kind: "none" }), pr(
      jt.current,
      me.current,
      null,
      rt.current,
      window.devicePixelRatio || 1,
      null,
      ht
    ), Gt(!1), m("select"), (P = B.current) == null || P.focus();
  }, [
    Qt,
    _t,
    rt,
    B,
    ht,
    jt,
    m,
    me,
    fe,
    Gt
  ]), { shapeById: Lo, visiblePaintOrder: Lr } = uu({
    containerRef: B,
    shapesRef: J,
    shapes: Y,
    camera: q,
    selected: zt,
    editingId: L,
    boardIdentity: e
  });
  return /* @__PURE__ */ H(
    "div",
    {
      ref: B,
      onPointerDown: Zt ? Za : us,
      onPointerUp: Zt ? Ja : void 0,
      onPointerCancel: Zt ? Qa : void 0,
      "data-canvas-presenting": Zt ? "true" : void 0,
      onPointerMove: Zt ? void 0 : es,
      onPointerLeave: Zt ? void 0 : ns,
      role: "application",
      "data-canvas-board-id": e,
      "data-canvas-active-tool": r,
      "data-canvas-pen-mode": Tt ? "true" : "false",
      "data-canvas-camera-x": q.x,
      "data-canvas-camera-y": q.y,
      "data-canvas-camera-z": q.z,
      "aria-label": "무한 캔버스. Tab으로 개체 이동, Enter로 편집, 방향키로 위치 조정.",
      tabIndex: 0,
      className: "invoicex-canvas absolute inset-0 overflow-hidden touch-none select-none focus:outline-none",
      style: {
        userSelect: "none",
        WebkitUserSelect: "none",
        WebkitTouchCallout: "none",
        cursor: vs,
        background: n ? st.canvasDark : st.canvasLight,
        backgroundImage: wt ? `radial-gradient(${ys} 1px, transparent 1px)` : "none",
        backgroundSize: `${Eo}px ${Eo}px`,
        backgroundPosition: `${-q.x * q.z}px ${-q.y * q.z}px`
      },
      children: [
        /* @__PURE__ */ M("style", { children: '.invoicex-canvas .canvas-rich-text ul,.invoicex-canvas .canvas-rich-text ol{margin:0;padding-left:0;list-style:none}.invoicex-canvas .canvas-rich-text ul>li::before{content:"• "}.invoicex-canvas .canvas-rich-text ul[data-list-style="dash"]>li::before{content:"– "}.invoicex-canvas .canvas-rich-text ol{counter-reset:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li{counter-increment:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li::before{content:counter(canvas-list-item) ". "}' }),
        /* @__PURE__ */ M(
          "div",
          {
            "aria-live": "polite",
            role: "status",
            className: "absolute w-px h-px overflow-hidden whitespace-nowrap",
            style: { clip: "rect(0 0 0 0)", clipPath: "inset(50%)" },
            children: Nt
          }
        ),
        /* @__PURE__ */ H("div", { className: "absolute inset-0", style: { isolation: "isolate", zIndex: 0 }, children: [
          /* @__PURE__ */ M(
            ul,
            {
              visiblePaintOrder: Lr,
              selected: zt,
              shapeById: Lo,
              allShapes: J.current,
              camera: q,
              interaction: ot,
              eraserPos: ne,
              eraserRadius: mo[vt.size],
              guides: et ? pt : [],
              marquee: Xs,
              lasso: zs,
              strokeColorOf: bs
            }
          ),
          /* @__PURE__ */ M("canvas", { style: { zIndex: Lr.length + 1 }, ref: jt, "aria-hidden": "true", "data-canvas-live-strokes": "true", className: "absolute inset-0 w-full h-full pointer-events-none" }, ht ? "desync" : "sync"),
          /* @__PURE__ */ M(
            Yl,
            {
              visiblePaintOrder: Lr,
              selected: zt,
              editingId: L,
              camera: q,
              shapeById: Lo,
              allShapes: J.current,
              peerCursors: b,
              hoveredShapeId: ts,
              dotsEnabled: r === "select" && ot.kind === "none",
              isDarkMode: n,
              renderEditor: Cs,
              renderShapeBody: Is,
              setEditingId: T,
              onBendHandleDown: ms,
              onOrthogonalSegmentHandleDown: xs,
              onResizeHandleDown: ds,
              onRotateHandleDown: hs,
              onSelectionRotateHandleDown: fs,
              onConnectHandleDown: ps,
              onArrowEndpointDown: gs
            }
          )
        ] }),
        !Zt && Nn && (Xo || !!L) && r !== "draw" && r !== "highlighter" && r !== "eraser" && /* @__PURE__ */ M(
          Al,
          {
            shape: Nn,
            selection: Rn,
            selectionActions: Xr,
            shapes: Y,
            camera: q,
            canvasSize: { width: ((Do = B.current) == null ? void 0 : Do.clientWidth) ?? 380, height: ((Fo = B.current) == null ? void 0 : Fo.clientHeight) ?? 190 },
            isDarkMode: n,
            editing: !!L,
            showPalette: Ht,
            installedFontFamilies: Re,
            setShowPalette: Vt,
            setActiveColor: qt,
            patchSelected: Er,
            applyFormat: ks,
            applyList: Ms,
            applyCustomFontFamily: $s,
            onClose: () => zr(!1)
          }
        ),
        !Zt && Nn && !Xo && !L && ot.kind === "none" && r !== "draw" && r !== "highlighter" && r !== "eraser" && /* @__PURE__ */ M(
          au,
          {
            selection: Rn,
            selectionActions: Xr,
            onConvertInk: l ? as : void 0,
            convertingInk: Yr,
            onSaveImage: g ? ss : void 0,
            savingImage: Pr,
            onCopyImage: cs ? ls : void 0,
            addMindMapChild: Yo,
            addMindMapSibling: Po,
            currentUserName: F,
            camera: q,
            canvasSize: { width: ((Oo = B.current) == null ? void 0 : Oo.clientWidth) ?? 380, height: ((_o = B.current) == null ? void 0 : _o.clientHeight) ?? 190 },
            isDarkMode: n,
            setActiveColor: qt,
            patchSelected: Er,
            onOpenInspector: () => zr(!0)
          }
        ),
        !Zt && Tt && /* @__PURE__ */ M(su, { isDarkMode: n, onExit: Ns }),
        !Zt && /* @__PURE__ */ M(
          Rl,
          {
            tool: r,
            activeColor: ye,
            customColor: ln,
            onSelectCustomColor: is,
            drawStrokeWidth: le,
            drawInkStyle: z,
            objectSnapEnabled: et,
            onSelectInkStyle: kt,
            onSelectObjectSnap: $t,
            openPanel: In,
            onOpenPanelChange: ke,
            isDarkMode: n,
            onSelectColor: os,
            onSelectStrokeWidth: rs,
            onSelectTool: m,
            eraserSettings: vt,
            onSelectEraserSettings: U,
            holdToShape: at,
            onSelectHoldToShape: j,
            fastPenInput: ht,
            onSelectFastPenInput: V
          }
        ),
        un && !Zt && /* @__PURE__ */ H(
          "div",
          {
            "data-canvas-find": "true",
            className: `absolute z-40 top-3 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 rounded-xl border shadow-lg backdrop-blur-sm ${n ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-300 text-slate-800"}`,
            onPointerDown: (P) => P.stopPropagation(),
            onClick: (P) => P.stopPropagation(),
            children: [
              /* @__PURE__ */ M(
                "input",
                {
                  ref: bo,
                  "data-canvas-find-input": "true",
                  type: "text",
                  value: Rt,
                  onChange: (P) => {
                    dn(P.target.value), Sr(-1);
                  },
                  onKeyDown: (P) => {
                    P.key === "Enter" ? (P.preventDefault(), ja(P.shiftKey ? -1 : 1)) : P.key === "Escape" && (P.preventDefault(), ko());
                  },
                  placeholder: "찾기",
                  "aria-label": "캔버스에서 찾기",
                  className: `w-56 bg-transparent outline-none text-sm ${n ? "placeholder-slate-500" : "placeholder-slate-400"}`
                }
              ),
              /* @__PURE__ */ M("span", { "data-canvas-find-count": "true", className: "text-xs opacity-60 tabular-nums min-w-8 text-center", children: Xn.length === 0 ? "0/0" : `${Math.min(hn + 1, Xn.length)}/${Xn.length}` }),
              /* @__PURE__ */ M(
                "button",
                {
                  type: "button",
                  onClick: ko,
                  "aria-label": "찾기 닫기",
                  className: "w-6 h-6 rounded text-sm opacity-60 hover:opacity-100",
                  children: "×"
                }
              )
            ]
          }
        ),
        !Zt && /* @__PURE__ */ H("div", { className: "absolute z-30 right-3 bottom-3 flex flex-col items-end gap-1.5", children: [
          Mt && Y.length > 0 && /* @__PURE__ */ M(
            wd,
            {
              shapes: Y,
              camera: q,
              isDarkMode: n,
              onCenter: Ga,
              viewSize: Te()
            }
          ),
          /* @__PURE__ */ M(
            "button",
            {
              type: "button",
              "data-canvas-minimap-toggle": "true",
              onClick: () => K(!Mt),
              "aria-pressed": Mt,
              title: "미니맵 켜기/끄기",
              className: `h-6 px-2 rounded-md text-[10px] font-semibold border shadow-sm ${n ? "bg-slate-900/90 border-slate-700 text-slate-300 hover:bg-slate-800" : "bg-white/90 border-slate-300 text-slate-600 hover:bg-slate-50"} ${Mt ? "" : "opacity-60"}`,
              children: "미니맵"
            }
          )
        ] }),
        Zt && re.current.frames.length > 0 && /* @__PURE__ */ H(
          "div",
          {
            role: "toolbar",
            "aria-label": "발표 조작",
            "data-canvas-presentation-controls": "true",
            className: `absolute z-50 bottom-4 flex items-center gap-1 px-2 py-1.5 rounded-xl border shadow-xl backdrop-blur-md ${n ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-300 text-slate-800"}`,
            style: { left: "50%", transform: "translateX(-50%)", maxWidth: "calc(100% - 24px)" },
            onPointerDown: (P) => P.stopPropagation(),
            onClick: (P) => P.stopPropagation(),
            children: [
              [
                { label: "이전 프레임", title: "이전 (← · PageUp · Shift+Space)", Icon: pc, off: Bn === 0, run: () => mn(-1) },
                { label: "다음 프레임", title: "다음 (→ · Space · PageDown)", Icon: mc, off: Bn === re.current.frames.length - 1, run: () => mn(1) }
              ].map(({ label: P, title: G, Icon: W, off: lt, run: St }, Dt) => {
                var At;
                return /* @__PURE__ */ H(tt.Fragment, { children: [
                  Dt === 1 && /* @__PURE__ */ H("span", { className: "px-1 text-sm font-semibold tabular-nums whitespace-nowrap", style: { overflow: "hidden", textOverflow: "ellipsis", maxWidth: "40vw" }, children: [
                    Bn + 1,
                    " / ",
                    re.current.frames.length,
                    /* @__PURE__ */ H("span", { className: "opacity-70", children: [
                      " ",
                      ((At = re.current.frames[Bn]) == null ? void 0 : At.name) ?? ""
                    ] })
                  ] }),
                  /* @__PURE__ */ M(
                    "button",
                    {
                      type: "button",
                      "aria-label": P,
                      title: G,
                      "aria-disabled": lt,
                      className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${n ? "hover:bg-slate-800" : "hover:bg-slate-100"}`,
                      style: lt ? { opacity: 0.35 } : void 0,
                      onClick: () => {
                        lt || St();
                      },
                      children: /* @__PURE__ */ M(W, { className: "w-4 h-4" })
                    }
                  )
                ] }, P);
              }),
              /* @__PURE__ */ M(
                "button",
                {
                  type: "button",
                  "aria-label": "발표 끝내기",
                  title: "끝내기 (Esc)",
                  className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${n ? "hover:bg-slate-800" : "hover:bg-slate-100"}`,
                  onClick: zn,
                  children: /* @__PURE__ */ M(Qi, { className: "w-4 h-4" })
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
  Lt as CANVAS_COLORS,
  xr as CANVAS_COLOR_KEYS,
  Ce as CANVAS_FONTS,
  Dd as CANVAS_TEMPLATES,
  _d as InfiniteCanvas,
  Xd as MAX_NOTES_FROM_LINES,
  kc as SHAPE_TOOLS,
  nr as TABLE_LIMITS,
  sr as applyCanvasChanges,
  Vr as applySelectedDrawStyle,
  Oi as applySelectedStrokeWidth,
  Ld as diagramTemplate,
  Td as diffCanvasShapes,
  El as getInspectorGroups,
  zd as inkTextBox,
  xo as isDiagramShape,
  vu as isEmptyCanvasChanges,
  Fd as notesFromLines,
  Od as tableShapes
};
