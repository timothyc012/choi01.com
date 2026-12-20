import { jsxs as W, Fragment as Bt, jsx as M } from "react/jsx-runtime";
import tt, { useRef as gt, useState as xt, useLayoutEffect as ve, useEffect as Ht, useMemo as ze, useCallback as At, useImperativeHandle as Ns, forwardRef as Ys } from "react";
import { Minus as Hi, Plus as Ki, ChevronDown as Ps, AlignLeft as Bi, AlignCenter as ji, AlignRight as Ri, List as Es, ListOrdered as Ts, Bold as Ls, Italic as Ds, Underline as Fs, Group as Ui, Ungroup as Os, Clipboard as _s, Copy as qr, Lock as Gi, Trash2 as Vi, ChevronsUp as As, ArrowUp as qi, ArrowDown as Zi, ChevronsDown as Ws, ClipboardPaste as Hs, RotateCcw as Ks, RotateCw as Ji, Undo2 as Bs, GripVertical as js, PenTool as Qi, Highlighter as Rs, Eraser as Us, Lasso as Gs, Settings2 as Vs, Spline as qs, X as uo, AlignCenterVertical as ta, AlignStartVertical as Zs, AlignEndVertical as Js, AlignStartHorizontal as Qs, AlignCenterHorizontal as tc, AlignEndHorizontal as ec, AlignHorizontalSpaceAround as nc, AlignVerticalSpaceAround as rc, Link as oc, Tag as ic, ThumbsUp as ac, MessageSquare as sc, LockOpen as Bo, MoreHorizontal as jo, Workflow as cc, Rows as lc, ScanText as uc, ImageDown as dc, ClipboardCopy as fc, MousePointer2 as hc, ChevronLeft as pc, ChevronRight as mc } from "lucide-react";
import { k as ea, l as gr, r as fo, a as Dt, v as xc, d as Ie, s as gc, b as vr, f as ae, t as Ro, j as vc, n as yc, e as We, p as bc, C as wc, S as kc, m as Mc, q as Sc } from "./navigation-CH8x9xx7.js";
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
}), na = 12;
function Zr(t) {
  return t.map((e, n) => `${n === 0 ? "M" : "L"} ${e.x} ${e.y}`).join(" ");
}
function qn(t, e, n) {
  return !(Math.min(t.x, n.x) > e.x || e.x > Math.max(t.x, n.x) || Math.min(t.y, n.y) > e.y || e.y > Math.max(t.y, n.y));
}
function Zn(t, e, n) {
  return (e.y - t.y) * (n.x - e.x) - (e.x - t.x) * (n.y - e.y);
}
function Jn(t, e, n, r) {
  const i = Zn(t, e, n), a = Zn(t, e, r), s = Zn(n, r, t), d = Zn(n, r, e);
  return Math.abs(i) < 1e-6 && qn(t, n, e) || Math.abs(a) < 1e-6 && qn(t, r, e) || Math.abs(s) < 1e-6 && qn(n, t, r) || Math.abs(d) < 1e-6 && qn(n, e, r) ? !0 : i > 0 != a > 0 && s > 0 != d > 0;
}
function Cc(t, e, n) {
  const r = Math.min(t.x, e.x), o = Math.max(t.x, e.x), i = Math.min(t.y, e.y), a = Math.max(t.y, e.y);
  if (o < n.minX || r > n.maxX || a < n.minY || i > n.maxY) return !1;
  if (t.x >= n.minX && t.x <= n.maxX && t.y >= n.minY && t.y <= n.maxY || e.x >= n.minX && e.x <= n.maxX && e.y >= n.minY && e.y <= n.maxY) return !0;
  const s = { x: n.minX, y: n.minY }, d = { x: n.maxX, y: n.minY }, m = { x: n.maxX, y: n.maxY }, c = { x: n.minX, y: n.maxY };
  return Jn(t, e, s, d) || Jn(t, e, d, m) || Jn(t, e, m, c) || Jn(t, e, c, s);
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
function An(t, e) {
  return Math.atan2(e.y - t.y, e.x - t.x);
}
function Uo(t, e, n, r) {
  const o = /* @__PURE__ */ new Set([t, e]), i = Math.min(t, e), a = Math.max(t, e), s = na * 1.2;
  for (const d of n) {
    const m = (r === "x" ? d.minX : d.minY) - s, c = (r === "x" ? d.maxX : d.maxY) + s, y = (u) => u >= i - s * 4 && u <= a + s * 4;
    y(m) && o.add(m), y(c) && o.add(c);
  }
  return [...o].sort((d, m) => Math.abs(d - t) - Math.abs(m - t));
}
function ra(t) {
  const e = [];
  for (const n of t) {
    const r = e[e.length - 1];
    (!r || r.x !== n.x || r.y !== n.y) && e.push(n);
  }
  return e;
}
function oa(t) {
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
  return oa(r);
}
function zc(t, e, n) {
  const r = t[e], o = t[e + 1];
  if (!r || !o || !Number.isFinite(n) || r.x !== o.x && r.y !== o.y) return [...t];
  const i = r.x === o.x ? [r, { x: n, y: r.y }, { x: n, y: o.y }, o] : [r, { x: r.x, y: n }, { x: o.x, y: n }, o];
  return oa([
    ...t.slice(0, e),
    ...i,
    ...t.slice(e + 2)
  ]);
}
function Lr(t, e) {
  const n = [], r = [];
  for (const i of t) {
    const a = ra(i);
    a.length < 2 || (Ic(a, e) ? r.push(a) : n.push(a));
  }
  const o = n.length > 0 ? n : r;
  return o.length === 0 ? [] : o.reduce((i, a) => Jr(a) < Jr(i) ? a : i);
}
function Go(t) {
  for (let e = 1; e < t.length; e++) {
    if (t[e - 1].x !== t[e].x) return "x";
    if (t[e - 1].y !== t[e].y) return "y";
  }
}
function vn(t, e, n, r) {
  const o = Math.min(t, e), i = Math.max(t, e), a = Math.max(48, Math.abs(e - t) * 0.35, na * 4);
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
      const d = vn(t.x, e.x, t.side, "x");
      return [t, { x: d, y: t.y }, { x: d, y: e.y }, e];
    }
    const s = vn(t.y, e.y, t.side, "y");
    return [t, { x: t.x, y: s }, { x: e.x, y: s }, e];
  }
  if (n === "zigzag") {
    if (r) {
      const m = vn(t.x, e.x, t.side, "x"), c = vn(t.y, e.y, t.side, "y");
      return o ? [t, { x: m, y: t.y }, { x: m, y: c }, { x: i, y: c }, { x: i, y: e.y }, e] : [t, { x: m, y: t.y }, { x: m, y: c }, { x: e.x, y: c }, e];
    }
    const s = vn(t.y, e.y, t.side, "y"), d = vn(t.x, e.x, t.side, "x");
    return o ? [t, { x: t.x, y: s }, { x: d, y: s }, { x: d, y: e.y }, e] : [t, { x: t.x, y: s }, { x: d, y: s }, { x: d, y: a }, { x: e.x, y: a }, e];
  }
  return [];
}
function ia(t, e, n = [], r = "elbow", o = []) {
  if (o.length > 0) return Xc(t, e, o);
  const i = t.side ?? (Math.abs(e.x - t.x) >= Math.abs(e.y - t.y) ? "e" : "s"), a = e.side ?? (i === "e" || i === "w" ? "w" : "n"), s = i === "e" || i === "w", d = a === "e" || a === "w", m = Uo(t.x, e.x, n, "x"), c = Uo(t.y, e.y, n, "y"), y = [];
  if (s && d) {
    const w = (t.x + e.x) / 2;
    t.y !== e.y && y.push([t, { x: w, y: t.y }, { x: w, y: e.y }, e]);
    for (const h of m) y.push([t, { x: h, y: t.y }, { x: h, y: e.y }, e]);
    for (const h of c) y.push([t, { x: t.x, y: h }, { x: e.x, y: h }, e]);
  } else if (!s && !d) {
    const w = (t.y + e.y) / 2;
    t.x !== e.x && y.push([t, { x: t.x, y: w }, { x: e.x, y: w }, e]);
    for (const h of c) y.push([t, { x: t.x, y: h }, { x: e.x, y: h }, e]);
    for (const h of m) y.push([t, { x: h, y: t.y }, { x: h, y: e.y }, e]);
  } else if (s) {
    y.push([t, { x: e.x, y: t.y }, e]);
    for (const w of c)
      y.push([t, { x: t.x, y: w }, { x: e.x, y: w }, e]), y.push([t, { x: t.x, y: w }, e]);
    for (const w of m) y.push([t, { x: w, y: t.y }, { x: w, y: e.y }, e]);
  } else {
    y.push([t, { x: t.x, y: e.y }, e]);
    for (const w of c)
      y.push([t, { x: t.x, y: w }, e]), y.push([t, { x: t.x, y: w }, { x: e.x, y: w }, e]);
    for (const w of m) y.push([t, { x: w, y: t.y }, { x: w, y: e.y }, e]);
  }
  const u = Lr(y, n);
  if (r === "elbow") return u;
  if (r === "reverse") {
    const w = Go(u), h = Lr(y.filter((g) => Go(g) !== w), n);
    return h.length > 1 ? h : u;
  }
  const v = Nc(t, e, r, s, d), x = Lr([v], n);
  return x.length > 1 ? x : u;
}
function aa(t) {
  return t.length < 2 ? 0 : An(t[t.length - 2], t[t.length - 1]);
}
const { PI: Yc } = Math, Wn = Yc + 1e-4, Vo = 0.5, qo = [1, 1];
function Zo(t, e, n, r = (o) => o) {
  return t * r(0.5 - e * (0.5 - n));
}
const { min: Dr } = Math;
function sa(t, e, n) {
  let r = Dr(1, e / n);
  return Dr(1, t + (Dr(1, 1 - r) - t) * (r * 0.275));
}
function Pc(t) {
  return [-t[0], -t[1]];
}
function Ne(t, e) {
  return [t[0] + e[0], t[1] + e[1]];
}
function Jo(t, e, n) {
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
function ca(t) {
  return [t[1], -t[0]];
}
function Or(t, e) {
  let n = e[0];
  return t[0] = e[1], t[1] = -n, t;
}
function Qo(t, e) {
  return t[0] * e[0] + t[1] * e[1];
}
function Tc(t, e) {
  return t[0] === e[0] && t[1] === e[1];
}
function Lc(t) {
  return Math.hypot(t[0], t[1]);
}
function ti(t, e) {
  let n = t[0] - e[0], r = t[1] - e[1];
  return n * n + r * r;
}
function la(t) {
  return Ec(t, Lc(t));
}
function Dc(t, e) {
  return Math.hypot(t[1] - e[1], t[0] - e[0]);
}
function po(t, e, n) {
  let r = Math.sin(n), o = Math.cos(n), i = t[0] - e[0], a = t[1] - e[1], s = i * o - a * r, d = i * r + a * o;
  return [s + e[0], d + e[1]];
}
function ei(t, e, n, r) {
  let o = Math.sin(r), i = Math.cos(r), a = e[0] - n[0], s = e[1] - n[1], d = a * i - s * o, m = a * o + s * i;
  return t[0] = d + n[0], t[1] = m + n[1], t;
}
function ni(t, e, n) {
  return Ne(t, _e(He(e, t), n));
}
function Fc(t, e, n, r) {
  let o = n[0] - e[0], i = n[1] - e[1];
  return t[0] = e[0] + o * r, t[1] = e[1] + i * r, t;
}
function ua(t, e, n) {
  return Ne(t, _e(e, n));
}
const Vt = [0, 0], De = [0, 0], Fe = [0, 0];
function Oc(t, e) {
  let n = ua(t, la(ca(He(t, Ne(t, [1, 1])))), -e), r = [], o = 1 / 13;
  for (let i = o; i <= 1; i += o) r.push(po(n, t, Wn * 2 * i));
  return r;
}
function _c(t, e, n) {
  let r = [], o = 1 / n;
  for (let i = o; i <= 1; i += o) r.push(po(e, t, Wn * i));
  return r;
}
function Ac(t, e, n) {
  let r = He(e, n), o = _e(r, 0.5), i = _e(r, 0.51);
  return [He(t, o), He(t, i), Ne(t, i), Ne(t, o)];
}
function Wc(t, e, n, r) {
  let o = [], i = ua(t, e, n), a = 1 / r;
  for (let s = a; s < 1; s += a) o.push(po(i, t, Wn * 3 * s));
  return o;
}
function Hc(t, e, n) {
  return [Ne(t, _e(e, n)), Ne(t, _e(e, n * 0.99)), He(t, _e(e, n * 0.99)), He(t, _e(e, n))];
}
function ri(t, e, n) {
  return t === !1 || t === void 0 ? 0 : t === !0 ? Math.max(e, n) : t;
}
function Kc(t, e, n) {
  return t.slice(0, 10).reduce((r, o) => {
    let i = o.pressure;
    return e && (i = sa(r, o.distance, n)), (r + i) / 2;
  }, t[0].pressure);
}
function Bc(t, e = {}) {
  let { size: n = 16, smoothing: r = 0.5, thinning: o = 0.5, simulatePressure: i = !0, easing: a = (z) => z, start: s = {}, end: d = {}, last: m = !1 } = e, { cap: c = !0, easing: y = (z) => z * (2 - z) } = s, { cap: u = !0, easing: v = (z) => --z * z * z + 1 } = d;
  if (t.length === 0 || n <= 0) return [];
  let x = t[t.length - 1].runningLength, w = ri(s.taper, n, x), h = ri(d.taper, n, x), g = (n * r) ** 2, l = [], p = [], b = Kc(t, i, n), C = Zo(n, o, t[t.length - 1].pressure, a), f, I = t[0].vector, N = t[0].point, k = N, S = N, X = k, $ = !1;
  for (let z = 0; z < t.length; z++) {
    let { pressure: it } = t[z], { point: vt, vector: $t, distance: yt, runningLength: ct } = t[z], ut = z === t.length - 1;
    if (!ut && x - ct < 3) continue;
    o ? (i && (it = sa(b, yt, n)), C = Zo(n, o, it, a)) : C = n / 2, f === void 0 && (f = C);
    let kt = ct < w ? y(ct / w) : 1, Mt = x - ct < h ? v((x - ct) / h) : 1;
    C = Math.max(0.01, C * Math.min(kt, Mt));
    let H = (ut ? t[z] : t[z + 1]).vector, j = ut ? 1 : Qo($t, H), R = Qo($t, I) < 0 && !$, V = j !== null && j < 0;
    if (R || V) {
      Or(Vt, I), Fr(Vt, Vt, C);
      for (let B = 0; B <= 1; B += 0.07692307692307693) Qr(De, vt, Vt), ei(De, De, vt, Wn * B), S = [De[0], De[1]], l.push(S), Jo(Fe, vt, Vt), ei(Fe, Fe, vt, Wn * -B), X = [Fe[0], Fe[1]], p.push(X);
      N = S, k = X, V && ($ = !0);
      continue;
    }
    if ($ = !1, ut) {
      Or(Vt, $t), Fr(Vt, Vt, C), l.push(He(vt, Vt)), p.push(Ne(vt, Vt));
      continue;
    }
    Fc(Vt, H, $t, j), Or(Vt, Vt), Fr(Vt, Vt, C), Qr(De, vt, Vt), S = [De[0], De[1]], (z <= 1 || ti(N, S) > g) && (l.push(S), N = S), Jo(Fe, vt, Vt), X = [Fe[0], Fe[1]], (z <= 1 || ti(k, X) > g) && (p.push(X), k = X), b = it, I = $t;
  }
  let T = [t[0].point[0], t[0].point[1]], L = t.length > 1 ? [t[t.length - 1].point[0], t[t.length - 1].point[1]] : Ne(t[0].point, [1, 1]), F = [], O = [];
  if (t.length === 1) {
    if (!(w || h) || m) return Oc(T, f || C);
  } else {
    w || h && t.length === 1 || (c ? F.push(..._c(T, p[0], 13)) : F.push(...Ac(T, l[0], p[0])));
    let z = ca(Pc(t[t.length - 1].vector));
    h || w && t.length === 1 ? O.push(L) : u ? O.push(...Wc(L, z, C, 29)) : O.push(...Hc(L, z, C));
  }
  return l.concat(O, p.reverse(), F);
}
const oi = [0, 0];
function ii(t) {
  return t != null && t >= 0;
}
function jc(t, e = {}) {
  var u;
  let { streamline: n = 0.5, size: r = 16, last: o = !1 } = e;
  if (t.length === 0) return [];
  let i = 0.15 + (1 - n) * 0.85, a = Array.isArray(t[0]) ? t : t.map(({ x: v, y: x, pressure: w = Vo }) => [v, x, w]);
  if (a.length === 2) {
    let v = a[1];
    a = a.slice(0, -1);
    for (let x = 1; x < 5; x++) a.push(ni(a[0], v, x / 4));
  }
  a.length === 1 && (a = [...a, [...Ne(a[0], qo), ...a[0].slice(2)]]);
  let s = [{ point: [a[0][0], a[0][1]], pressure: ii(a[0][2]) ? a[0][2] : 0.25, vector: [...qo], distance: 0, runningLength: 0 }], d = !1, m = 0, c = s[0], y = a.length - 1;
  for (let v = 1; v < a.length; v++) {
    let x = o && v === y ? [a[v][0], a[v][1]] : ni(c.point, a[v], i);
    if (Tc(c.point, x)) continue;
    let w = Dc(x, c.point);
    if (m += w, v < y && !d) {
      if (m < r) continue;
      d = !0;
    }
    Qr(oi, c.point, x), c = { point: x, pressure: ii(a[v][2]) ? a[v][2] : Vo, vector: la(oi), distance: w, runningLength: m }, s.push(c);
  }
  return s[0].vector = ((u = s[1]) == null ? void 0 : u.vector) || [0, 0], s;
}
function Rc(t, e = {}) {
  return Bc(jc(t, e), e);
}
var da = Rc;
function $n(t) {
  if (t.fillColor)
    try {
      return fo(t.fillColor);
    } catch {
      return t.color ? Dt[t.color].bg : Dt.blue.bg;
    }
  return t.color ? Dt[t.color].bg : Dt.blue.bg;
}
function In(t) {
  if (t.strokeColor)
    try {
      return fo(t.strokeColor);
    } catch {
      return t.color ? Dt[t.color].border : "#2563eb";
    }
  return t.color ? Dt[t.color].border : "#2563eb";
}
function fa(t) {
  return In(t);
}
function Ae(t) {
  if (t.textColor)
    try {
      return fo(t.textColor);
    } catch {
      return t.color ? Dt[t.color].text : "#0f172a";
    }
  return t.color ? Dt[t.color].text : "#0f172a";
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
      for (let d = 0; d < 10; d++) {
        const m = Math.PI / 5 * d - Math.PI / 2, c = d % 2 === 0 ? i : a;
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
function ar(t, e) {
  return e === "highlighter" ? t * 1.25 : t / 2;
}
function pa(t, e, n) {
  return t.length < 2 ? [] : da(t, Gc(e, n));
}
function to(t, e, n) {
  if (t.length === 0) return "";
  if (t.length === 1) {
    const [d, m] = t[0], c = ar(e, n);
    return `M ${d - c} ${m} A ${c} ${c} 0 1 0 ${d + c} ${m} A ${c} ${c} 0 1 0 ${d - c} ${m} Z`;
  }
  const r = pa(t, e, n);
  if (r.length === 0) return "";
  if (r.length < 4)
    return r.reduce(
      (d, [m, c], y) => d + (y === 0 ? `M ${m} ${c}` : ` L ${m} ${c}`),
      ""
    ) + " Z";
  const o = r[0], i = r[1], a = r[2];
  let s = `M ${o[0]} ${o[1]} Q ${i[0]} ${i[1]} ${(i[0] + a[0]) / 2} ${(i[1] + a[1]) / 2} T `;
  for (let d = 2; d < r.length - 1; d += 1) {
    const m = r[d], c = r[d + 1];
    s += `${(m[0] + c[0]) / 2} ${(m[1] + c[1]) / 2} `;
  }
  return `${s}Z`;
}
function ma(t) {
  if (t.length === 0) return "";
  const [e] = t;
  if (t.length <= 2)
    return t.map(([o, i], a) => `${a === 0 ? "M" : "L"} ${o} ${i}`).join(" ");
  let n = `M ${e[0]} ${e[1]}`;
  for (let o = 1; o < t.length - 1; o += 1) {
    const [i, a] = t[o], [s, d] = t[o + 1];
    n += ` Q ${i} ${a} ${ai(i, s)} ${ai(a, d)}`;
  }
  const r = t[t.length - 1];
  return `${n} L ${r[0]} ${r[1]}`;
}
function Vc(t) {
  return { size: t, thinning: 0.6, smoothing: 0.35, streamline: 0.18, simulatePressure: !1, last: !0 };
}
function xa(t) {
  return t.type === "draw" && t.inkStyle === "raw" && (t.drawMode ?? "pen") === "pen" && Array.isArray(t.pressures) && Array.isArray(t.points) && t.pressures.length === t.points.length && t.points.length >= 2;
}
function ga(t, e, n) {
  return da(t.map(([r, o], i) => [r, o, e[i]]), Vc(n));
}
function qc(t) {
  if (t.length === 0) return "";
  if (t.length < 4)
    return t.reduce((i, [a, s], d) => i + (d === 0 ? `M ${a} ${s}` : ` L ${a} ${s}`), "") + " Z";
  const [e, n, r] = t;
  let o = `M ${e[0]} ${e[1]} Q ${n[0]} ${n[1]} ${(n[0] + r[0]) / 2} ${(n[1] + r[1]) / 2} T `;
  for (let i = 2; i < t.length - 1; i += 1) {
    const a = t[i], s = t[i + 1];
    o += `${(a[0] + s[0]) / 2} ${(a[1] + s[1]) / 2} `;
  }
  return `${o}Z`;
}
function Zc(t, e, n) {
  return qc(ga(t, e, n));
}
function ai(t, e) {
  return Math.round((t + e) / 2 * 1e3) / 1e3;
}
function Jc(t) {
  const e = t.length - 1;
  if (e < 7 || t[0][0] !== t[e][0] || t[0][1] !== t[e][1]) return null;
  const n = [];
  for (let r = 0; r < e; r++) {
    const [o, i] = t[r === 0 ? e - 1 : r - 1], [a, s] = t[r], [d, m] = t[r + 1], c = (a - o) * (m - s) - (s - i) * (d - a);
    if (!(Math.abs(c) < 1e-6) && (n.push(a + " " + s), n.length > 6))
      return null;
  }
  return n.length >= 3 ? "M " + n.join(" L ") + " Z" : null;
}
const si = /* @__PURE__ */ new WeakMap();
function eo(t, e = 1) {
  if (t.type !== "draw") return { d: "", filled: !1, width: 0, opacity: 1 };
  const n = t.points ?? [], r = t.strokeWidth ?? 3, o = t.drawMode ?? "pen", i = o === "highlighter" ? 0.35 : 1;
  if (t.inkStyle === void 0 && n.length === 1)
    return { d: Uc(n), filled: !1, width: r / e, opacity: i };
  const a = Jc(n);
  if (a) return { d: a, filled: !1, width: o === "highlighter" ? r * 2.5 : r, opacity: i };
  const s = t.inkStyle === "raw", d = n.length > 0 && (n.length === 1 || s && n.every(([c, y]) => c === n[0][0] && y === n[0][1]));
  return !d && xa(t) ? { d: Zc(n, t.pressures, r), filled: !0, width: r, opacity: i } : {
    d: d ? to([n[0]], r, o) : s ? ma(n) : to(n, r, o),
    filled: d || !s,
    width: o === "highlighter" ? r * 2.5 : r,
    opacity: i
  };
}
function mo(t, e = 1) {
  var o;
  if (t.type !== "draw" || t.inkStyle === void 0 && ((o = t.points) == null ? void 0 : o.length) === 1) return eo(t, e);
  const n = si.get(t);
  if (n) return n;
  const r = eo(t);
  return si.set(t, r), r;
}
function Ce(t) {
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
      const d = { bold: i.bold || s.tagName === "B" || s.tagName === "STRONG", italic: i.italic || s.tagName === "I" || s.tagName === "EM", underline: i.underline || s.tagName === "U" }, m = s.tagName === "DIV" || s.tagName === "P" || s.tagName === "LI";
      m && n[n.length - 1].length > 0 && n.push([]), r(s, d), m && n.push([]);
    });
  };
  return r(e.content, { bold: !1, italic: !1, underline: !1 }), n.filter((o) => o.length > 0);
}
const ci = /* @__PURE__ */ new WeakMap();
function Kn(t) {
  const e = ci.get(t);
  if (e !== void 0) return e;
  const n = t.html ? gr(t.html) : t.text ? Ce(t.text).replace(/\n/g, "<br>") : "";
  return ci.set(t, n), n;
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
    return ea(t);
  } catch {
    return null;
  }
}
function Xn(t) {
  return t.html ? va(t.html).map((e) => e.map((n) => n.text).join("")).join(`
`) : t.text ?? "";
}
const Qn = 12;
function Qt(t) {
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
function Qc(t, e) {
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
function Ft(t) {
  const e = t.rotation ?? 0, n = Qt(t);
  if (!e) return n;
  const r = he(t), o = Math.cos(e), i = Math.sin(e), a = [
    [n.minX, n.minY],
    [n.maxX, n.minY],
    [n.maxX, n.maxY],
    [n.minX, n.maxY]
  ].map(([m, c]) => {
    const y = m - r.x, u = c - r.y;
    return [r.x + y * o - u * i, r.y + y * i + u * o];
  }), s = a.map((m) => m[0]), d = a.map((m) => m[1]);
  return { minX: Math.min(...s), minY: Math.min(...d), maxX: Math.max(...s), maxY: Math.max(...d) };
}
function dr(t, e, n) {
  const r = t.rotation ?? 0;
  if (!r) return { x: e, y: n };
  const o = he(t), i = Math.cos(-r), a = Math.sin(-r), s = e - o.x, d = n - o.y;
  return { x: o.x + s * i - d * a, y: o.y + s * a + d * i };
}
function Xe(t, e, n, r, o, i) {
  const a = o - n, s = i - r, d = a * a + s * s, m = d === 0 ? 0 : Math.max(0, Math.min(1, ((t - n) * a + (e - r) * s) / d));
  return Math.hypot(t - (n + m * a), e - (r + m * s));
}
function Mn(t, e, n, r, o, i) {
  const a = 8 / r;
  if (t.type === "arrow") {
    const m = (t.strokeWidth ?? 2.5) / r / 2 + a, c = ye(t, o ?? /* @__PURE__ */ new Map(), i);
    if (c.routing === "orthogonal" && c.pathPoints && c.pathPoints.length > 1) {
      for (let u = 1; u < c.pathPoints.length; u++) {
        const v = c.pathPoints[u - 1], x = c.pathPoints[u];
        if (Xe(e, n, v.x, v.y, x.x, x.y) <= m) return !0;
      }
      return !1;
    }
    if (c.bend === 0) return Xe(e, n, c.start.x, c.start.y, c.end.x, c.end.y) <= m;
    let y = c.start;
    for (let u = 1; u <= 16; u++) {
      const v = Cn(u / 16, c.start, c.control, c.end);
      if (Xe(e, n, y.x, y.y, v.x, v.y) <= m) return !0;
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
      const [v, x] = t.points[u - 1], [w, h] = t.points[u];
      if (Xe(e, n, v, x, w, h) <= y) return !0;
    }
    return !1;
  }
  const s = dr(t, e, n), d = Qt(t);
  if (t.type === "frame") {
    const m = s.x >= d.minX - a && s.x <= d.maxX + a && s.y >= d.minY - a && s.y <= d.maxY + a && (s.x <= d.minX + a || s.x >= d.maxX - a || s.y <= d.minY + a || s.y >= d.maxY - a), c = s.x >= d.minX - a && s.x <= d.maxX + a && s.y >= d.minY - 28 / r && s.y <= d.minY;
    return m || c;
  }
  return s.x >= d.minX - a && s.x <= d.maxX + a && s.y >= d.minY - a && s.y <= d.maxY + a;
}
function an(t, e, n) {
  const r = Qt(t), o = (r.minX + r.maxX) / 2, i = (r.minY + r.maxY) / 2, a = e - o, s = n - i;
  if (a === 0 && s === 0) return { x: o, y: i, side: "e" };
  const d = (r.maxX - r.minX) / 2, m = (r.maxY - r.minY) / 2, c = d === 0 ? 1 / 0 : Math.abs(d / a), y = m === 0 ? 1 / 0 : Math.abs(m / s);
  return c <= y ? { x: o + a * c, y: i + s * c, side: a >= 0 ? "e" : "w" } : { x: o + a * y, y: i + s * y, side: s >= 0 ? "s" : "n" };
}
function li(t, e) {
  const n = Qt(t), r = (n.minX + n.maxX) / 2, o = (n.minY + n.maxY) / 2;
  return e === "w" ? { x: n.minX, y: o, side: e } : e === "n" ? { x: r, y: n.minY, side: e } : e === "s" ? { x: r, y: n.maxY, side: e } : { x: n.maxX, y: o, side: "e" };
}
function ya(t, e, n, r) {
  const o = /* @__PURE__ */ new Set([e.id, n, r]);
  return t.filter((i) => !o.has(i.id)).map((i) => {
    const a = Ft(i);
    return { minX: a.minX - Qn, minY: a.minY - Qn, maxX: a.maxX + Qn, maxY: a.maxY + Qn };
  }).filter((i) => i.maxX > i.minX && i.maxY > i.minY);
}
function ye(t, e, n = []) {
  const r = t.fromId ? e.get(t.fromId) : void 0, o = t.toId ? e.get(t.toId) : void 0;
  let i = { x: t.x, y: t.y }, a = { x: t.x + t.w, y: t.y + t.h };
  if (r && o) {
    const x = he(r), w = he(o);
    i = an(r, w.x, w.y), a = an(o, x.x, x.y);
  } else r ? i = an(r, a.x, a.y) : o && (a = an(o, i.x, i.y));
  const s = (i.x + a.x) / 2, d = (i.y + a.y) / 2, m = t.bend ?? 0;
  let c = { x: s, y: d };
  if (m !== 0) {
    const x = a.x - i.x, w = a.y - i.y, h = Math.hypot(x, w) || 1;
    c = { x: s + -w / h * m, y: d + x / h * m };
  }
  const y = !!(r || o), u = t.routing ?? (y ? "orthogonal" : m !== 0 ? "curved" : "straight");
  if (u !== "orthogonal") return { start: i, end: a, control: c, bend: m, routing: u };
  r && (i = li(r, i.side)), o && (a = li(o, a.side));
  const v = ya(n, t, r == null ? void 0 : r.id, o == null ? void 0 : o.id);
  return {
    start: i,
    end: a,
    control: c,
    bend: m,
    routing: u,
    pathPoints: ra(ia(i, a, v, t.orthogonalVariant, t.orthogonalWaypoints))
  };
}
function Cn(t, e, n, r) {
  const o = 1 - t;
  return { x: o * o * e.x + 2 * o * t * n.x + t * t * r.x, y: o * o * e.y + 2 * o * t * n.y + t * t * r.y };
}
function yr(t, e) {
  if (!t || !e) return null;
  const n = Math.max(t.start, e.start), r = Math.min(t.end, e.end);
  return n <= r ? { start: n, end: r } : null;
}
function fr(t, e, n, r) {
  if (Math.abs(e) < 1e-12) return t >= n && t <= r ? { start: 0, end: 1 } : null;
  const o = (n - t) / e, i = (r - t) / e;
  return yr(
    { start: Math.min(o, i), end: Math.max(o, i) },
    { start: 0, end: 1 }
  );
}
function _r(t, e, n, r) {
  const o = e[0] - t[0], i = e[1] - t[1], a = t[0] - n.x, s = t[1] - n.y, d = o * o + i * i;
  if (d < 1e-12)
    return a * a + s * s <= r * r ? { start: 0, end: 1 } : null;
  const m = 2 * (a * o + s * i), c = a * a + s * s - r * r, y = m * m - 4 * d * c;
  if (y < 0) return null;
  const u = Math.sqrt(y);
  return yr(
    { start: (-m - u) / (2 * d), end: (-m + u) / (2 * d) },
    { start: 0, end: 1 }
  );
}
function tl(t, e, n, r, o) {
  const i = r.x - n.x, a = r.y - n.y, s = Math.hypot(i, a);
  if (s < 1e-12) return _r(t, e, n, o);
  const d = i / s, m = a / s, c = e[0] - t[0], y = e[1] - t[1], u = t[0] - n.x, v = t[1] - n.y, x = u * d + v * m, w = c * d + y * m, h = u * -m + v * d, g = c * -m + y * d, p = [
    yr(
      fr(x, w, 0, s),
      fr(h, g, -o, o)
    ),
    _r(t, e, n, o),
    _r(t, e, r, o)
  ].filter((b) => b !== null);
  return p.length === 0 ? null : {
    start: Math.min(...p.map((b) => b.start)),
    end: Math.max(...p.map((b) => b.end))
  };
}
function ui(t, e, n) {
  return [t[0] + (e[0] - t[0]) * n, t[1] + (e[1] - t[1]) * n];
}
function el(t, e) {
  const n = t[t.length - 1];
  (!n || Math.hypot(e[0] - n[0], e[1] - n[1]) > 1e-9) && t.push([e[0], e[1]]);
}
function nl(t, e, n, r) {
  let o = n[0][0], i = n[0][1], a = o, s = i;
  for (const [m, c] of n)
    o = Math.min(o, m), i = Math.min(i, c), a = Math.max(a, m), s = Math.max(s, c);
  const d = { ...t, id: e, points: n, x: o, y: i, w: a - o, h: s - i };
  return r && r.length === n.length ? d.pressures = r : delete d.pressures, d;
}
function rl(t, e) {
  const n = t.slice(0, 480);
  let r = 1, o = `${n}-e${r}`;
  for (; e.has(o); ) o = `${n}-e${++r}`;
  return e.add(o), o;
}
function Fn(t, e, n) {
  return (e.x - t.x) * (n.y - t.y) - (e.y - t.y) * (n.x - t.x);
}
function tr(t, e, n) {
  return Math.abs(Fn(e, n, t)) <= 1e-9 && t.x >= Math.min(e.x, n.x) - 1e-9 && t.x <= Math.max(e.x, n.x) + 1e-9 && t.y >= Math.min(e.y, n.y) - 1e-9 && t.y <= Math.max(e.y, n.y) + 1e-9;
}
function ol(t, e, n, r) {
  const o = Fn(t, e, n), i = Fn(t, e, r), a = Fn(n, r, t), s = Fn(n, r, e);
  return (o > 0 && i < 0 || o < 0 && i > 0) && (a > 0 && s < 0 || a < 0 && s > 0) ? !0 : Math.abs(o) <= 1e-9 && tr(n, t, e) || Math.abs(i) <= 1e-9 && tr(r, t, e) || Math.abs(a) <= 1e-9 && tr(t, n, r) || Math.abs(s) <= 1e-9 && tr(e, n, r);
}
function di(t, e, n, r) {
  return ol(t, e, n, r) ? 0 : Math.min(
    Xe(t.x, t.y, n.x, n.y, r.x, r.y),
    Xe(e.x, e.y, n.x, n.y, r.x, r.y),
    Xe(n.x, n.y, t.x, t.y, e.x, e.y),
    Xe(r.x, r.y, t.x, t.y, e.x, e.y)
  );
}
function ro(t, e, n, r) {
  const o = fr(t.x, e.x - t.x, n.minX - r, n.maxX + r), i = fr(t.y, e.y - t.y, n.minY - r, n.maxY + r);
  return yr(o, i) !== null;
}
function il(t, e, n, r, o, i, a) {
  const s = 8 / o;
  if (t.type === "arrow") {
    const x = r + (t.strokeWidth ?? 2.5) / o / 2 + s, w = ye(t, i, a), h = [];
    if (w.routing === "orthogonal" && w.pathPoints && w.pathPoints.length > 1)
      for (let g = 1; g < w.pathPoints.length; g++)
        h.push([w.pathPoints[g - 1], w.pathPoints[g]]);
    else if (w.bend === 0)
      h.push([w.start, w.end]);
    else {
      let g = w.start;
      for (let l = 1; l <= 16; l++) {
        const p = Cn(l / 16, w.start, w.control, w.end);
        h.push([g, p]), g = p;
      }
    }
    return h.some(([g, l]) => di(e, n, g, l) <= x);
  }
  const d = dr(t, e.x, e.y), m = dr(t, n.x, n.y), c = Qt(t);
  if (t.type !== "frame") return ro(d, m, c, r + s);
  const y = r + s, u = [
    { x: c.minX, y: c.minY },
    { x: c.maxX, y: c.minY },
    { x: c.maxX, y: c.maxY },
    { x: c.minX, y: c.maxY }
  ];
  for (let x = 0; x < u.length; x++)
    if (di(d, m, u[x], u[(x + 1) % u.length]) <= y) return !0;
  const v = { minX: c.minX, minY: c.minY - 28 / o, maxX: c.maxX, maxY: c.minY };
  return ro(d, m, v, r);
}
function xo(t, e, n, r, o, i = {}) {
  const a = [], s = Math.max(o, 0.1), d = r / s, m = new Set(t.map((y) => y.id)), c = new Map(t.map((y) => [y.id, y]));
  for (const y of t) {
    if (y.locked) {
      a.push(y);
      continue;
    }
    if (y.type !== "draw" || !y.points) {
      if (!i.inkOnly && il(y, e, n, d, s, c, t)) continue;
      a.push(y);
      continue;
    }
    const v = (y.drawMode ?? "pen") === "highlighter" ? (y.strokeWidth ?? 3) * 2.5 : y.strokeWidth ?? 3, x = d + v / 2, w = Qt(y);
    if (!ro(e, n, w, x)) {
      a.push(y);
      continue;
    }
    if (y.points.length === 0) {
      a.push(y);
      continue;
    }
    if (y.points.length === 1) {
      const [I, N] = y.points[0];
      Xe(I, N, e.x, e.y, n.x, n.y) > x && a.push(y);
      continue;
    }
    const h = y.pressures && y.pressures.length === y.points.length ? y.pressures : null, g = [];
    let l = { points: [], pressures: [] }, p = !1;
    const b = (I, N) => {
      const k = l.points.length;
      el(l.points, I), l.points.length > k && l.pressures.push(N);
    }, C = (I, N) => h ? h[I - 1] + (h[I] - h[I - 1]) * N : 0, f = () => {
      l.points.length > 1 && g.push(l), l = { points: [], pressures: [] };
    };
    for (let I = 1; I < y.points.length; I++) {
      const N = y.points[I - 1], k = y.points[I], S = tl(N, k, e, n, x);
      if (!S) {
        l.points.length === 0 && b(N, C(I, 0)), b(k, C(I, 1));
        continue;
      }
      if (p = !0, i.wholeStroke) break;
      S.start > 1e-9 && (l.points.length === 0 && b(N, C(I, 0)), b(ui(N, k, S.start), C(I, S.start))), f(), S.end < 1 - 1e-9 && (b(ui(N, k, S.end), C(I, S.end)), b(k, C(I, 1)));
    }
    if (!p) {
      a.push(y);
      continue;
    }
    i.wholeStroke || (f(), g.forEach((I, N) => {
      const k = N === 0 ? y.id : rl(y.id, m);
      a.push(nl(y, k, I.points, h ? I.pressures : void 0));
    }));
  }
  return a;
}
function al(t, e, n, r, o, i = {}) {
  return xo(t, { x: e, y: n }, { x: e, y: n }, r, o, i);
}
function sl(t, e, n) {
  const r = 6 / n;
  let o = null, i = null;
  const a = [], s = [t.minX, (t.minX + t.maxX) / 2, t.maxX], d = [t.minY, (t.minY + t.maxY) / 2, t.maxY];
  for (const m of e) {
    const c = Ft(m), y = [c.minX, (c.minX + c.maxX) / 2, c.maxX], u = [c.minY, (c.minY + c.maxY) / 2, c.maxY];
    for (const v of s) for (const x of y) {
      const w = x - v;
      Math.abs(w) <= r && (!o || Math.abs(w) < Math.abs(o.delta)) && (o = { delta: w, at: x });
    }
    for (const v of d) for (const x of u) {
      const w = x - v;
      Math.abs(w) <= r && (!i || Math.abs(w) < Math.abs(i.delta)) && (i = { delta: w, at: x });
    }
  }
  return o && a.push({ x1: o.at, y1: t.minY - 1e3, x2: o.at, y2: t.maxY + 1e3 }), i && a.push({ x1: t.minX - 1e3, y1: i.at, x2: t.maxX + 1e3, y2: i.at }), { dx: (o == null ? void 0 : o.delta) ?? 0, dy: (i == null ? void 0 : i.delta) ?? 0, guides: a };
}
const cl = 14, ll = (t) => t.type === "draw" || t.type === "arrow";
function ul(t) {
  const e = [];
  let n = null;
  return t.forEach((r, o) => {
    if (!ll(r)) {
      n = null;
      return;
    }
    n || (n = { zIndex: o + 1, shapes: [] }, e.push(n)), n.shapes.push(r);
  }), e;
}
function dl({
  visiblePaintOrder: t,
  selected: e,
  shapeById: n,
  allShapes: r,
  camera: o,
  interaction: i,
  eraserPos: a,
  eraserRadius: s = cl,
  guides: d,
  marquee: m,
  lasso: c,
  strokeColorOf: y
}) {
  const u = `scale(${o.z}) translate(${-o.x}, ${-o.y})`, v = (x) => {
    if (x.type === "draw" && x.points) {
      const L = x.drawMode ?? "pen", F = x.strokeWidth ?? 3, O = y(x), z = mo(x, o.z), it = L !== "highlighter" && e.has(x.id) && /* @__PURE__ */ M(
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
      return /* @__PURE__ */ W(tt.Fragment, { children: [
        it,
        /* @__PURE__ */ M(
          "path",
          {
            "data-canvas-vector-shape-id": x.id,
            "data-canvas-vector-shape-type": "draw",
            "data-canvas-draw-mode": L,
            "data-canvas-stroke-width": F,
            "data-canvas-ink-style": x.inkStyle ?? "smoothed",
            d: z.d,
            fill: z.filled ? O : "none",
            stroke: z.filled ? "none" : O,
            strokeWidth: z.width,
            strokeOpacity: L === "highlighter" ? 0.35 : void 0,
            fillOpacity: L === "highlighter" ? 0.35 : void 0,
            strokeLinecap: "round",
            strokeLinejoin: "round"
          }
        )
      ] }, x.id);
    }
    if (x.type !== "arrow") return null;
    const w = e.has(x.id) ? st.blue : y(x), h = ye(x, n, r), g = x.strokeWidth ?? 2.5, l = g / o.z, p = Math.max(10, 8 + g * 2), b = Math.max(4, 2 + g), C = p / o.z, f = b / o.z, I = h.routing === "orthogonal" && h.pathPoints ? h.pathPoints : null, N = I && I.length > 1;
    let k, S;
    if (N)
      k = Zr(I), S = aa(I);
    else if (h.routing === "curved") {
      k = `M ${h.start.x} ${h.start.y} Q ${h.control.x} ${h.control.y} ${h.end.x} ${h.end.y}`;
      const L = Cn(0.94, h.start, h.control, h.end);
      S = Math.atan2(h.end.y - L.y, h.end.x - L.x);
    } else
      k = `M ${h.start.x} ${h.start.y} L ${h.end.x} ${h.end.y}`, S = Math.atan2(h.end.y - h.start.y, h.end.x - h.start.x);
    const X = N && I.length >= 2 ? An(I[0], I[1]) : h.routing === "orthogonal" && h.start.side ? h.start.side === "e" ? 0 : h.start.side === "w" ? Math.PI : h.start.side === "s" ? Math.PI / 2 : -Math.PI / 2 : An(h.start, h.end), $ = x.strokeStyle === "dashed" ? `${8 / o.z} ${5 / o.z}` : x.strokeStyle === "dotted" ? `${1.5 / o.z} ${4 / o.z}` : void 0, T = (L, F, O, z) => L === "dot" ? /* @__PURE__ */ M("circle", { "data-canvas-arrow-dot-radius": b, cx: F, cy: O, r: f, fill: w }) : L === "none" ? null : /* @__PURE__ */ M(
      "polygon",
      {
        "data-canvas-arrowhead-size": p,
        points: `${F},${O} ${F - C * Math.cos(z - 0.4)},${O - C * Math.sin(z - 0.4)} ${F - C * Math.cos(z + 0.4)},${O - C * Math.sin(z + 0.4)}`,
        fill: w
      }
    );
    return /* @__PURE__ */ W("g", { "data-canvas-vector-shape-id": x.id, "data-canvas-vector-shape-type": "arrow", "data-canvas-routing": h.routing, "data-canvas-stroke-width": g, children: [
      /* @__PURE__ */ M("path", { d: k, fill: "none", stroke: w, strokeWidth: l, strokeLinecap: "round", strokeLinejoin: "round", strokeDasharray: $ }),
      T(x.arrowEnd ?? "arrow", h.end.x, h.end.y, S),
      T(x.arrowStart ?? "none", h.start.x, h.start.y, X + Math.PI)
    ] }, x.id);
  };
  return /* @__PURE__ */ W(Bt, { children: [
    ul(t).map((x) => /* @__PURE__ */ M("svg", { "data-canvas-vector-run": "true", className: "absolute inset-0 w-full h-full pointer-events-none overflow-visible", style: { zIndex: x.zIndex }, children: /* @__PURE__ */ M("g", { transform: u, children: x.shapes.map(v) }) }, `run-${x.shapes[0].id}`)),
    /* @__PURE__ */ M("svg", { "data-canvas-vector-overlay": "true", className: "absolute inset-0 w-full h-full pointer-events-none overflow-visible", style: { zIndex: t.length + 2 }, children: /* @__PURE__ */ W("g", { transform: u, children: [
      i.kind === "connect" && i.fromId !== void 0 && i.toX !== void 0 && i.toY !== void 0 && (() => {
        const x = n.get(i.fromId);
        if (!x) return null;
        const w = an(x, i.toX, i.toY), h = i.hoverId ? n.get(i.hoverId) : null, g = h ? an(h, w.x, w.y) : { x: i.toX, y: i.toY }, l = h ? ia(w, g, ya(r, { id: "__preview" }, x.id, h.id)) : [w, g];
        return /* @__PURE__ */ W("g", { children: [
          /* @__PURE__ */ M("path", { d: Zr(l), stroke: st.blue, strokeWidth: 2 / o.z, strokeDasharray: `${5 / o.z} ${4 / o.z}` }),
          h ? /* @__PURE__ */ M("rect", { x: Ft(h).minX - 3 / o.z, y: Ft(h).minY - 3 / o.z, width: Ft(h).maxX - Ft(h).minX + 6 / o.z, height: Ft(h).maxY - Ft(h).minY + 6 / o.z, fill: "none", stroke: st.blue, strokeWidth: 2 / o.z, rx: 6 / o.z }) : /* @__PURE__ */ M("circle", { cx: g.x, cy: g.y, r: 5 / o.z, fill: st.blue })
        ] });
      })(),
      a && /* @__PURE__ */ M("circle", { cx: a.x, cy: a.y, r: s / o.z, fill: st.roseSoft, stroke: st.rose, strokeWidth: 1 / o.z }),
      d.map((x, w) => /* @__PURE__ */ M("line", { x1: x.x1, y1: x.y1, x2: x.x2, y2: x.y2, stroke: st.pink, strokeWidth: 1 / o.z, strokeDasharray: `${4 / o.z} ${4 / o.z}` }, `guide-${w}`)),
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
const ba = 32, fi = 12, Qe = 8;
function fl(t, e, n, { hasRotationHandle: r = !1 } = {}) {
  const o = (t.minX + t.maxX) / 2, i = r ? ba : 0, a = t.minY - i - fi - n.height, s = a >= Qe ? "above" : "below", d = s === "above" ? a : t.maxY + fi, m = Math.max(Qe, e.width - n.width - Qe), c = Math.max(Qe, e.height - n.height - Qe);
  return {
    placement: s,
    left: Math.min(Math.max(Qe, o - n.width / 2), m),
    top: Math.min(Math.max(Qe, d), c)
  };
}
const hl = 0.1, pl = 4, wa = 14, go = { small: 7, medium: wa, large: 28 }, yn = { size: "medium", inkOnly: !0, wholeStroke: !1 }, ml = 4, hr = ["note", "card", "rect", "ellipse", "text", "image", "triangle", "diamond", "hexagon", "star", "frame"], xl = ["sans", "serif", "mono", "gothic", "korean", "chosunmyjo", "hdhyundai", "custom"], gl = /* @__PURE__ */ new Set([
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
]), vl = [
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
function br(t) {
  return t.replace(/[\u0000-\u001f\u007f]/g, "").replace(/[{}\\]/g, "").trim().slice(0, 120);
}
function ka(t) {
  return gl.has(t.trim().toLowerCase());
}
function Ma(t) {
  const e = br(t);
  return e ? ka(e) ? e : `"${e.replace(/"/g, '\\"')}"` : "";
}
function yl(t) {
  return br(t).split(",").map((e) => e.trim()).filter(Boolean).map(Ma).filter(Boolean).join(", ");
}
function Sa(t) {
  return br(t).split(",").map((e) => e.trim().replace(/^["']|["']$/g, "")).filter(Boolean).join(", ").slice(0, 120);
}
function Dn(t) {
  return t.split(",").map((e) => br(e).replace(/^["']|["']$/g, "")).filter(Boolean).filter((e) => !ka(e));
}
const sr = Array.from(/* @__PURE__ */ new Set([
  ...vl,
  ...Dn(Ie.sans.stack),
  ...Dn(Ie.serif.stack),
  ...Dn(Ie.mono.stack),
  ...Dn(Ie.gothic.stack),
  ...Dn(Ie.korean.stack)
]));
function bl() {
  if (typeof document > "u" || !("fonts" in document) || typeof document.fonts.check != "function")
    return sr;
  const t = sr.filter((e) => {
    const n = Ma(e);
    return n ? document.fonts.check(`12px ${n}`) : !1;
  });
  return t.length > 0 ? t : sr;
}
const wl = {
  note: 14,
  card: 16,
  text: 20,
  rect: 14,
  ellipse: 14,
  frame: 13,
  arrow: 12
}, kl = 24, Ml = 28, $a = 720;
function ce(t) {
  return t.fontSize ?? wl[t.type] ?? 14;
}
function Jt(t) {
  var e;
  if (!t.fontFamily) return Ie.sans.stack;
  if (t.fontFamily === "custom") {
    let n = "";
    try {
      n = Sa(gc(t.customFontFamily ?? ""));
    } catch {
    }
    return yl(n) || Ie.sans.stack;
  }
  return ((e = Ie[t.fontFamily]) == null ? void 0 : e.stack) ?? Ie.sans.stack;
}
function se(t) {
  return t.textAlign ? t.textAlign : ["note", "rect", "ellipse", "triangle", "diamond", "hexagon", "star"].includes(t.type) ? "center" : "left";
}
function Sl(t) {
  return t === "serif" || t === "mono" || t === "sans" || t === "custom" || t === "gothic" || t === "korean" || t === "chosunmyjo" || t === "hdhyundai" ? t : "sans";
}
function $l(t) {
  var e, n, r;
  if ((e = t.html) != null && e.includes('<ul data-list-style="dash">')) return "dash";
  if ((n = t.html) != null && n.includes("<ul>")) return "bullet";
  if ((r = t.html) != null && r.includes("<ol>")) return "number";
}
function Cl(t, e) {
  return {
    w: Math.min($a, Math.max(kl, Math.ceil(t))),
    h: Math.max(Ml, Math.ceil(e))
  };
}
function Il(t, e) {
  const n = t.cloneNode(!0);
  n.removeAttribute("id"), n.removeAttribute("role"), n.removeAttribute("aria-label"), n.removeAttribute("aria-multiline"), n.removeAttribute("contenteditable"), n.removeAttribute("data-seeded"), n.removeAttribute("data-canvas-editor"), n.innerHTML = gr(t.innerHTML), n.hasChildNodes() || (n.innerHTML = "&nbsp;"), Object.assign(n.style, {
    position: "absolute",
    left: "-10000px",
    top: "-10000px",
    width: "max-content",
    minWidth: "0",
    maxWidth: `${$a}px`,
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
    fontFamily: Jt(e)
  }), (t.closest(".invoicex-canvas") ?? document.body).appendChild(n);
  try {
    const o = n.getBoundingClientRect();
    return Cl(o.width, o.height);
  } finally {
    n.remove();
  }
}
const Ca = 11;
function Xl(t, e, n, r, o) {
  const i = Math.max(1, r);
  if (e.width <= 0 || e.height <= 0 || t.trim() === "") return n;
  const a = (m) => {
    const c = o(t, e.width, m);
    return c.width <= e.width && c.height <= e.height;
  };
  if (a(n)) return n;
  if (!a(i)) return i;
  let s = i, d = n;
  for (; d - s > 0.5; ) {
    const m = (s + d) / 2;
    a(m) ? s = m : d = m;
  }
  return Math.floor(s * 10) / 10;
}
const zl = 200, er = /* @__PURE__ */ new Map();
function Nl(t, e, n, r) {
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
function Ia(t) {
  const e = ce(t);
  if (t.type !== "note") return e;
  const n = Math.max(0, t.w - 24), r = Math.max(0, t.h - 24), o = `${t.fontFamily ?? "sans"}|${t.customFontFamily ?? ""}|${t.textAlign ?? ""}|${t.html ?? ""}|${t.text ?? ""}|${t.w}x${t.h}|${e}`, i = er.get(o);
  if (i !== void 0) return i;
  const a = Jt(t), s = t.html ? t.html : Ce(t.text ?? "").replace(/\n/g, "<br>"), d = Xl(
    s,
    { width: n, height: r },
    e,
    Ca,
    (m, c, y) => Nl(m, a, c, y)
  );
  return er.size >= zl && er.clear(), er.set(o, d), d;
}
const Yl = /* @__PURE__ */ new Set(["note", "card", "text", "rect", "ellipse", "triangle", "diamond", "hexagon", "star", "frame", "arrow"]);
function Pl(t) {
  var e, n;
  return t.type === "draw" || t.type === "arrow" ? !1 : !!t.link || (t.votes ?? 0) > 0 || (((e = t.comments) == null ? void 0 : e.length) ?? 0) > 0 || (((n = t.tags) == null ? void 0 : n.length) ?? 0) > 0;
}
function El({
  visiblePaintOrder: t,
  selected: e,
  editingId: n,
  camera: r,
  shapeById: o,
  allShapes: i,
  peerCursors: a,
  hoveredShapeId: s,
  dotsEnabled: d,
  selectingArea: m,
  isDarkMode: c,
  renderEditor: y,
  renderShapeBody: u,
  setEditingId: v,
  onBendHandleDown: x,
  onOrthogonalSegmentHandleDown: w,
  onResizeHandleDown: h,
  onRotateHandleDown: g,
  onSelectionRotateHandleDown: l,
  onConnectHandleDown: p,
  onArrowEndpointDown: b
}) {
  const C = {
    width: 36 / r.z,
    height: 36 / r.z,
    left: "50%",
    marginLeft: -18 / r.z,
    top: -42 / r.z,
    background: "radial-gradient(circle closest-side, #2563eb 44%, white 46% 55%, #64748b 57%, transparent 62%)",
    cursor: "grab",
    touchAction: "none"
  };
  return /* @__PURE__ */ W(Bt, { children: [
    t.map((f, I) => {
      const N = { zIndex: I + 1, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` };
      if (f.type === "draw") return null;
      if (f.type === "arrow") {
        const X = ye(f, o, i), $ = X.routing === "orthogonal" && X.pathPoints ? ho(X.pathPoints) : X.routing === "curved" ? Cn(0.5, X.start, X.control, X.end) : { x: (X.start.x + X.end.x) / 2, y: (X.start.y + X.end.y) / 2 }, T = n === f.id, L = Kn(f), F = e.has(f.id), O = Xn(f).trim(), z = L || (F ? "관계 입력" : "");
        return !z && !T ? null : /* @__PURE__ */ M("div", { "data-canvas-paint-id": f.id, className: "absolute top-0 left-0 origin-top-left", style: N, children: /* @__PURE__ */ M("div", { "data-canvas-arrow-label-hit-area": !0, className: "absolute flex items-center justify-center", style: { left: $.x - 90, top: $.y - 18, width: 180, height: 36 }, onDoubleClick: (it) => {
          it.stopPropagation(), v(f.id);
        }, children: (z || T) && /* @__PURE__ */ M(
          "div",
          {
            "data-canvas-arrow-label": "true",
            "aria-label": O ? `관계 설명: ${O}` : "관계 설명 입력",
            title: T ? void 0 : O ? "더블클릭하여 관계 설명 편집" : "더블클릭하여 관계 입력",
            className: `px-3 py-1 rounded-full border-2 shadow-sm ${c ? "bg-slate-900 border-slate-600 text-slate-100" : "bg-white border-slate-300 text-slate-800"}`,
            style: {
              fontSize: ce(f),
              fontFamily: Jt(f),
              maxWidth: "100%",
              minWidth: T ? 120 / r.z : void 0,
              minHeight: T ? 28 / r.z : void 0,
              color: f.textColor
            },
            children: T ? y("text-center whitespace-nowrap") : /* @__PURE__ */ M("span", { dangerouslySetInnerHTML: { __html: z } }, "canvas-view")
          }
        ) }) }, f.id);
      }
      const k = e.has(f.id), S = Qt(f);
      return /* @__PURE__ */ M("div", { "data-canvas-paint-id": f.id, className: "absolute top-0 left-0 origin-top-left", style: N, children: /* @__PURE__ */ M(
        "div",
        {
          "data-canvas-locked": f.locked ? "true" : void 0,
          "data-canvas-shape-id": f.id,
          "data-canvas-shape-type": f.type,
          "data-canvas-selected": k ? "true" : void 0,
          "data-canvas-text-align": se(f),
          "data-canvas-text-color": f.textColor,
          "data-canvas-font-size": ce(f),
          "data-canvas-font-family": f.fontFamily === "custom" ? f.customFontFamily ?? "custom" : f.fontFamily ?? "sans",
          "data-canvas-manual-size": f.manualSize ? "true" : void 0,
          "data-canvas-group-id": f.groupId,
          "data-canvas-list-kind": $l(f),
          onDoubleClick: (X) => {
            X.stopPropagation(), !f.locked && Yl.has(f.type) && v(f.id);
          },
          "data-canvas-x": f.x,
          "data-canvas-y": f.y,
          "data-canvas-width": f.w,
          "data-canvas-height": f.h,
          className: "absolute",
          style: { left: S.minX, top: S.minY, width: S.maxX - S.minX, height: S.maxY - S.minY, transform: f.rotation ? `rotate(${f.rotation}rad)` : void 0, transformOrigin: "center" },
          children: u(f)
        }
      ) }, f.id);
    }),
    !m && e.size === 1 && t.filter((f) => f.type !== "draw" && f.type !== "arrow" && !f.locked && e.has(f.id)).map((f) => {
      const I = Qt(f);
      return /* @__PURE__ */ M("div", { "data-canvas-selection-id": f.id, className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ W("div", { className: "absolute", style: { left: I.minX, top: I.minY, width: I.maxX - I.minX, height: I.maxY - I.minY, transform: f.rotation ? `rotate(${f.rotation}rad)` : void 0, transformOrigin: "center" }, children: [
        /* @__PURE__ */ M("div", { "data-canvas-selection-box": "true", className: "absolute -inset-0.5 pointer-events-none", style: { outline: `${2 / r.z}px solid ${st.blue}` } }),
        /* @__PURE__ */ W(Bt, { children: [
          ["nw", "ne", "sw", "se"].map((N) => /* @__PURE__ */ M("div", { "data-canvas-resize-handle": N, onPointerDown: (k) => h(k, f, N), className: "absolute pointer-events-auto z-20 bg-white border-2 border-blue-600 rounded-sm", style: { width: 10 / r.z, height: 10 / r.z, cursor: `${N}-resize`, left: N.includes("w") ? -5 / r.z : void 0, right: N.includes("e") ? -5 / r.z : void 0, top: N.includes("n") ? -5 / r.z : void 0, bottom: N.includes("s") ? -5 / r.z : void 0 } }, N)),
          /* @__PURE__ */ M("div", { onPointerDown: (N) => g(N, f), "data-canvas-rotate-handle": "shape", title: "드래그해서 회전 (Shift로 15도 단위)", className: "absolute pointer-events-auto z-20 bg-blue-600 rounded-full", style: C })
        ] })
      ] }) }, `selection-${f.id}`);
    }),
    !m && (e.size > 1 || i.some((f) => f.type === "draw" && e.has(f.id))) && (() => {
      const f = i.filter((k) => e.has(k.id));
      if (f.length === 0) return null;
      const I = f.some((k) => !k.locked), N = f.reduce((k, S) => {
        const X = Ft(S);
        return {
          minX: Math.min(k.minX, X.minX),
          minY: Math.min(k.minY, X.minY),
          maxX: Math.max(k.maxX, X.maxX),
          maxY: Math.max(k.maxY, X.maxY)
        };
      }, Ft(f[0]));
      return /* @__PURE__ */ M("div", { "data-canvas-selection-group": "true", className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ M("div", { className: "absolute", style: { left: N.minX, top: N.minY, width: N.maxX - N.minX, height: N.maxY - N.minY, outline: `${2 / r.z}px solid ${st.blue}` }, children: I && /* @__PURE__ */ M("div", { "data-canvas-rotate-handle": "selection", onPointerDown: l, title: "드래그해서 회전 (Shift로 15도 단위)", className: "absolute pointer-events-auto bg-blue-600 rounded-full", style: C }) }) });
    })(),
    d !== !1 && t.filter((f) => hr.includes(f.type) && (e.has(f.id) || f.id === s || f.locked)).map((f) => {
      const I = Qt(f), N = I.maxX - I.minX, k = I.maxY - I.minY, S = Math.min(40 / r.z, Math.max(16 / r.z, Math.min(N, k) * 0.6)), X = 10 / r.z;
      return /* @__PURE__ */ M("div", { className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ M("div", { className: "absolute", style: { left: I.minX, top: I.minY, width: N, height: k, transform: f.rotation ? `rotate(${f.rotation}rad)` : void 0, transformOrigin: "center" }, children: ["n", "s", "w", "e"].map(($) => {
        const T = $ === "n" ? { left: "50%", top: -S / 2, marginLeft: -S / 2 } : $ === "s" ? { left: "50%", bottom: -S / 2, marginLeft: -S / 2 } : $ === "w" ? { top: "50%", left: -S / 2, marginTop: -S / 2 } : { top: "50%", right: -S / 2, marginTop: -S / 2 };
        return /* @__PURE__ */ M(
          "div",
          {
            "data-canvas-connect-dot": $,
            onPointerDown: (L) => p(L, f),
            title: "드래그해서 연결 (관계 생성)",
            className: "absolute pointer-events-auto z-20 flex items-center justify-center",
            style: { ...T, width: S, height: S, cursor: "crosshair" },
            children: /* @__PURE__ */ M("div", { className: "rounded-full bg-blue-600 border-2 border-white shadow-sm", style: { width: X, height: X } })
          },
          `dot-${$}`
        );
      }) }) }, `connect-${f.id}`);
    }),
    e.size === 1 && i.filter((f) => f.type === "arrow" && !f.locked && e.has(f.id)).map((f) => {
      const I = ye(f, o, i), N = (k, S) => ({
        left: (k.x - r.x) * r.z - S / 2,
        top: (k.y - r.y) * r.z - S / 2
      });
      return /* @__PURE__ */ W(tt.Fragment, { children: [
        I.routing === "orthogonal" && I.pathPoints && I.pathPoints.length > 2 ? I.pathPoints.slice(0, -1).map((k, S) => {
          var T;
          const X = (T = I.pathPoints) == null ? void 0 : T[S + 1];
          if (!X) return null;
          const $ = { x: (k.x + X.x) / 2, y: (k.y + X.y) / 2 };
          return /* @__PURE__ */ M("div", { "data-canvas-arrow-segment-handle": S, onPointerDown: (L) => w(L, f, S), title: "드래그해서 직각선 구간 이동", className: "absolute z-50 pointer-events-auto rounded-sm bg-white border-2 border-blue-600", style: { zIndex: t.length + 3, width: 12, height: 12, ...N($, 12), cursor: k.x === X.x ? "ew-resize" : "ns-resize" } }, `segment-${S}`);
        }) : I.routing === "curved" && /* @__PURE__ */ M("div", { "data-canvas-arrow-bend-handle": !0, onPointerDown: (k) => x(k, f), title: "드래그해서 곡선 휘기", className: "absolute z-50 pointer-events-auto rounded-full bg-white border-2 border-blue-600", style: { zIndex: t.length + 3, width: 10, height: 10, left: (I.start.x + I.end.x) / 2 * r.z - r.x * r.z - 5, top: (I.start.y + I.end.y) / 2 * r.z - r.y * r.z - 10, cursor: "grab" } }),
        ["start", "end"].map((k) => {
          const S = k === "start" ? I.start : I.end;
          return /* @__PURE__ */ M("div", { "data-canvas-arrow-endpoint": k, onPointerDown: (X) => b(X, f, k), title: "드래그해서 끝점 이동 (노드 위에 놓으면 연결)", className: "absolute z-50 pointer-events-auto bg-white border-2 border-blue-600 rounded-full", style: { zIndex: t.length + 3, width: 12, height: 12, ...N(S, 12), cursor: "grab" } }, k);
        })
      ] }, `arrow-handles-${f.id}`);
    }),
    i.filter((f) => f.locked).map((f) => {
      const I = Qt(f);
      return /* @__PURE__ */ M("div", { "data-canvas-lock-badge": f.id, title: "잠김", "aria-label": "잠긴 개체", className: "absolute pointer-events-none z-40", style: { zIndex: t.length + 4, left: (I.maxX - r.x) * r.z - 18, top: (I.minY - r.y) * r.z + 2 }, children: /* @__PURE__ */ W("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: c ? "#cbd5e1" : "#475569", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
        /* @__PURE__ */ M("rect", { x: "5", y: "11", width: "14", height: "9", rx: "2", fill: c ? "#1e293b" : "#fff" }),
        /* @__PURE__ */ M("path", { d: "M8 11V7a4 4 0 0 1 8 0v4" })
      ] }) }, `lock-badge-${f.id}`);
    }),
    t.filter(Pl).map((f) => {
      var O;
      const I = Qt(f), N = f.votes ?? 0, k = ((O = f.comments) == null ? void 0 : O.length) ?? 0, S = f.tags ?? [], X = S.slice(0, 3), $ = S.length - X.length, T = c ? st.slate600 : st.white, L = c ? st.white : st.slate600, F = {
        height: 22,
        display: "flex",
        alignItems: "center",
        background: T,
        color: L,
        fontSize: 12,
        fontWeight: 600,
        lineHeight: 1,
        boxShadow: "0 1px 3px rgba(15,23,42,0.3)"
      };
      return /* @__PURE__ */ W(
        "div",
        {
          "data-canvas-shape-badges": f.id,
          className: "absolute z-40 flex items-center gap-1 pointer-events-none",
          style: {
            zIndex: t.length + 4,
            left: (I.maxX - r.x) * r.z - 6,
            top: (I.minY - r.y) * r.z + 6,
            transform: "translateX(-100%)"
          },
          children: [
            f.link && /* @__PURE__ */ M(
              "a",
              {
                href: f.link,
                target: "_blank",
                rel: "noopener noreferrer",
                "data-canvas-link-badge": "true",
                "aria-label": "링크 열기",
                title: "링크 열기",
                onPointerDown: (z) => z.stopPropagation(),
                onClick: (z) => z.stopPropagation(),
                className: "pointer-events-auto flex items-center justify-center rounded-full shrink-0",
                style: { ...F, width: 22, justifyContent: "center", borderRadius: 999 },
                children: /* @__PURE__ */ W("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                  /* @__PURE__ */ M("path", { d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" }),
                  /* @__PURE__ */ M("path", { d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" })
                ] })
              }
            ),
            N > 0 && /* @__PURE__ */ W("span", { "data-canvas-votes-badge": "true", className: "flex items-center gap-0.5 rounded-full shrink-0", style: { ...F, padding: "0 7px" }, children: [
              /* @__PURE__ */ W("svg", { width: "11", height: "11", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: [
                /* @__PURE__ */ M("path", { d: "M7 10v12" }),
                /* @__PURE__ */ M("path", { d: "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" })
              ] }),
              N
            ] }),
            k > 0 && /* @__PURE__ */ W("span", { "data-canvas-comments-badge": "true", className: "flex items-center gap-0.5 rounded-full shrink-0", style: { ...F, padding: "0 7px" }, children: [
              /* @__PURE__ */ M("svg", { width: "11", height: "11", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ M("path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z" }) }),
              k
            ] }),
            X.map((z) => /* @__PURE__ */ M("span", { "data-canvas-tag-chip": "true", className: "rounded-full px-1.5 shrink-0", style: F, children: z }, z)),
            $ > 0 && /* @__PURE__ */ W("span", { "data-canvas-tag-more": "true", className: "rounded-full px-1.5 shrink-0", style: F, children: [
              "+",
              $
            ] })
          ]
        },
        `meta-${f.id}`
      );
    }),
    a == null ? void 0 : a.map((f) => /* @__PURE__ */ W("div", { className: "absolute pointer-events-none z-40", style: { zIndex: t.length + 4, left: (f.x - r.x) * r.z, top: (f.y - r.y) * r.z, transform: "translate(-2px, -2px)" }, children: [
      /* @__PURE__ */ M("svg", { width: "20", height: "24", viewBox: "0 0 20 24", children: /* @__PURE__ */ M("path", { d: "M 1 1 L 1 18 L 6 13 L 9 20 L 12 19 L 9 12 L 15 12 Z", fill: f.color, stroke: st.white, strokeWidth: "1.5", strokeLinejoin: "round" }) }),
      /* @__PURE__ */ M("div", { className: "mt-1 px-1.5 py-0.5 rounded text-[11px] font-medium text-white whitespace-nowrap", style: { background: f.color }, children: f.name })
    ] }, f.id))
  ] });
}
function Tl(t, e, n, r, o) {
  var k;
  const i = gt(null), [a, s] = xt({ width: 380, height: 260 });
  ve(() => {
    const S = i.current;
    if (!S) return;
    const X = () => {
      const T = Math.max(1, Math.ceil(S.getBoundingClientRect().width)), L = Math.max(1, Math.ceil(S.getBoundingClientRect().height));
      s((F) => F.width === T && F.height === L ? F : { width: T, height: L });
    };
    if (X(), typeof ResizeObserver > "u") return;
    const $ = new ResizeObserver(X);
    return $.observe(S), () => $.disconnect();
  }, [t, n, e]);
  const d = a.width, m = a.height, c = e.reduce((S, X) => {
    const $ = Ft(X);
    return {
      minX: Math.min(S.minX, $.minX),
      minY: Math.min(S.minY, $.minY),
      maxX: Math.max(S.maxX, $.maxX),
      maxY: Math.max(S.maxY, $.maxY)
    };
  }, Ft(t)), y = (c.minX - r.x) * r.z, u = (c.minY - r.y) * r.z, v = (c.maxX - r.x) * r.z, x = (c.maxY - r.y) * r.z, w = (e.length > 1 || t.type !== "arrow") && e.some((S) => !S.locked), h = w ? u - ba : u, g = Math.max(8, o.width - d - 8), l = Math.max(8, o.height - m - 8), p = (S, X) => ({ left: Math.min(Math.max(8, S), g), top: Math.min(Math.max(8, X), l) }), b = [
    p((y + v) / 2 - d / 2, h - m - 12),
    p((y + v) / 2 - d / 2, x + 12),
    p((o.width - d) / 2, 12),
    p(y - d - 12, u + (x - u - m) / 2),
    p(v + 12, u + (x - u - m) / 2)
  ], C = n.map((S) => {
    const X = Ft(S);
    return { left: (X.minX - r.x) * r.z, top: (X.minY - r.y) * r.z, right: (X.maxX - r.x) * r.z, bottom: (X.maxY - r.y) * r.z };
  });
  if (w && C.push({ left: y, top: h, right: v, bottom: u }), t.type === "arrow") {
    const S = ye(t, new Map(n.map((L) => [L.id, L])), n), X = S.routing === "orthogonal" && S.pathPoints ? ho(S.pathPoints) : { x: (S.start.x + S.end.x) / 2, y: (S.start.y + S.end.y) / 2 }, $ = 180 * r.z, T = 36 * r.z;
    C.push({
      left: (X.x - r.x) * r.z - $ / 2,
      top: (X.y - r.y) * r.z - T / 2,
      right: (X.x - r.x) * r.z + $ / 2,
      bottom: (X.y - r.y) * r.z + T / 2
    });
  }
  const f = b[0], I = (S, X) => {
    const $ = Math.max(0, Math.min(S.left + d, X.right) - Math.max(S.left, X.left)), T = Math.max(0, Math.min(S.top + m, X.bottom) - Math.max(S.top, X.top));
    return $ * T;
  }, N = ((k = b.map((S) => ({
    candidate: S,
    overlap: C.reduce((X, $) => X + I(S, $), 0),
    distance: Math.hypot(S.left - f.left, S.top - f.top)
  })).sort((S, X) => S.overlap - X.overlap || S.distance - X.distance)[0]) == null ? void 0 : k.candidate) ?? f;
  return { inspectorRef: i, position: N };
}
function vo(t) {
  var e;
  return t.type === "card" && ((e = t.category) == null ? void 0 : e.toLowerCase()) === "diagram";
}
function Ll(t) {
  const e = t.type === "image" ? [] : ["color"];
  return t.type === "arrow" ? e.push("arrow") : t.type !== "image" && t.type !== "draw" && e.push("text"), e.push("arrange"), vo(t) && e.push("diagram"), e;
}
function Dd(t) {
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
const Dl = "#3b82f6";
function rn(t, e, n) {
  return Math.min(n, Math.max(e, t));
}
function cr(t) {
  return Math.round(rn(t, 0, 255)).toString(16).padStart(2, "0");
}
function Fl(t) {
  const e = t.trim().endsWith("%"), n = Number.parseFloat(t);
  return Number.isFinite(n) ? e ? n * 2.55 : n : 0;
}
function Sn(t) {
  var i, a;
  const e = t.trim().toLowerCase(), n = (i = e.match(/^#([0-9a-f]{3,8})$/i)) == null ? void 0 : i[1];
  if (n)
    return n.length === 3 || n.length === 4 ? `#${n.slice(0, 3).split("").map((s) => `${s}${s}`).join("")}` : `#${n.slice(0, 6)}`;
  const r = (a = e.match(/^rgba?\(([^)]+)\)$/)) == null ? void 0 : a[1];
  if (r) {
    const s = r.split(/[,/\s]+/).filter(Boolean).slice(0, 3).map(Fl);
    if (s.length === 3) return `#${s.map(cr).join("")}`;
  }
  return {
    black: "#000000",
    blue: "#0000ff",
    green: "#008000",
    red: "#ff0000",
    white: "#ffffff",
    yellow: "#ffff00"
  }[e] ?? Dl;
}
function hi(t) {
  const e = Sn(t).slice(1), n = Number.parseInt(e.slice(0, 2), 16) / 255, r = Number.parseInt(e.slice(2, 4), 16) / 255, o = Number.parseInt(e.slice(4, 6), 16) / 255, i = Math.max(n, r, o), a = Math.min(n, r, o), s = i - a;
  let d = 0;
  return s !== 0 && (i === n ? d = 60 * ((r - o) / s % 6) : i === r ? d = 60 * ((o - n) / s + 2) : d = 60 * ((n - r) / s + 4)), d < 0 && (d += 360), { hue: d, saturation: i === 0 ? 0 : s / i, value: i };
}
function pi({ hue: t, saturation: e, value: n }) {
  const r = (t % 360 + 360) % 360, o = n * e, i = o * (1 - Math.abs(r / 60 % 2 - 1)), a = n - o;
  let s = 0, d = 0, m = 0;
  return r < 60 ? [s, d, m] = [o, i, 0] : r < 120 ? [s, d, m] = [i, o, 0] : r < 180 ? [s, d, m] = [0, o, i] : r < 240 ? [s, d, m] = [0, i, o] : r < 300 ? [s, d, m] = [i, 0, o] : [s, d, m] = [o, 0, i], `#${cr((s + a) * 255)}${cr((d + a) * 255)}${cr((m + a) * 255)}`;
}
function Ol(t, e) {
  return Math.abs(t.hue - e.hue) < 0.01 && Math.abs(t.saturation - e.saturation) < 1e-3 && Math.abs(t.value - e.value) < 1e-3;
}
function Xa({ value: t, onChange: e, onPickWhite: n }) {
  const [r, o] = xt(() => hi(t)), i = gt(null), a = gt(null), s = gt(null);
  Ht(() => {
    const p = hi(t);
    o((b) => Ol(b, p) ? b : p);
  }, [t]);
  const d = (p) => {
    o(p), e(pi(p));
  }, m = (p) => {
    var N;
    const b = (N = i.current) == null ? void 0 : N.getBoundingClientRect();
    if (!b) return;
    const C = p.clientX - (b.left + b.width / 2), f = p.clientY - (b.top + b.height / 2), I = Math.atan2(f, C) * 180 / Math.PI + 90;
    d({ ...r, hue: (I + 360) % 360 });
  }, c = (p) => {
    var C;
    const b = (C = a.current) == null ? void 0 : C.getBoundingClientRect();
    b && d({
      ...r,
      saturation: rn((p.clientX - b.left) / b.width, 0, 1),
      value: rn(1 - (p.clientY - b.top) / b.height, 0, 1)
    });
  }, y = (p, b) => {
    var C, f;
    b.button !== 0 && b.pointerType !== "touch" || (b.preventDefault(), b.stopPropagation(), s.current = p, (f = (C = b.currentTarget).setPointerCapture) == null || f.call(C, b.pointerId), p === "hue" ? m(b) : c(b));
  }, u = (p) => {
    s.current && (p.preventDefault(), s.current === "hue" ? m(p) : c(p));
  }, v = (p) => {
    var b, C;
    s.current = null;
    try {
      (C = (b = p.currentTarget).releasePointerCapture) == null || C.call(b, p.pointerId);
    } catch {
      return;
    }
  }, x = (r.hue - 90) * Math.PI / 180, w = 53, h = {
    left: 66 + Math.cos(x) * w,
    top: 66 + Math.sin(x) * w
  }, g = pi({ hue: r.hue, saturation: 1, value: 1 }), l = (p) => d({ ...r, hue: (r.hue + p + 360) % 360 });
  return /* @__PURE__ */ W("div", { className: "canvas-color-wheel", "data-canvas-color-wheel": !0, children: [
    /* @__PURE__ */ W(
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
        onPointerDown: (p) => y("hue", p),
        onPointerMove: u,
        onPointerUp: v,
        onKeyDown: (p) => {
          (p.key === "ArrowLeft" || p.key === "ArrowDown") && (p.preventDefault(), l(-1)), (p.key === "ArrowRight" || p.key === "ArrowUp") && (p.preventDefault(), l(1));
        },
        children: [
          /* @__PURE__ */ M("div", { className: "canvas-color-wheel-core", style: { background: t } }),
          /* @__PURE__ */ M("span", { className: "canvas-color-wheel-hue-marker", style: { left: h.left, top: h.top } })
        ]
      }
    ),
    /* @__PURE__ */ M(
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
        style: { backgroundColor: g },
        onPointerDown: (p) => y("sv", p),
        onPointerMove: u,
        onPointerUp: v,
        onKeyDown: (p) => {
          const b = p.shiftKey ? 0.1 : 0.02;
          p.key === "ArrowLeft" && (p.preventDefault(), d({ ...r, saturation: rn(r.saturation - b, 0, 1) })), p.key === "ArrowRight" && (p.preventDefault(), d({ ...r, saturation: rn(r.saturation + b, 0, 1) })), p.key === "ArrowDown" && (p.preventDefault(), d({ ...r, value: rn(r.value - b, 0, 1) })), p.key === "ArrowUp" && (p.preventDefault(), d({ ...r, value: rn(r.value + b, 0, 1) }));
        },
        children: /* @__PURE__ */ M("span", { className: "canvas-color-wheel-sv-marker", style: { left: `${r.saturation * 100}%`, top: `${(1 - r.value) * 100}%` } })
      }
    ),
    /* @__PURE__ */ W("div", { className: "canvas-color-wheel-value", "aria-live": "polite", children: [
      /* @__PURE__ */ M("span", { className: "canvas-color-wheel-preview", style: { background: t }, "aria-hidden": "true" }),
      /* @__PURE__ */ M("span", { children: Sn(t).toUpperCase() }),
      /* @__PURE__ */ M(
        "button",
        {
          type: "button",
          className: "canvas-color-preset",
          "aria-pressed": Sn(t) === "#ffffff",
          onClick: () => {
            d({ ...r, saturation: 0, value: 1 }), n == null || n();
          },
          style: { marginInlineStart: "auto", background: "#ffffff", color: "#0f172a", width: "auto", height: 36, paddingInline: 14, fontSize: 13 },
          children: "흰색"
        }
      )
    ] })
  ] });
}
function _l({ s: t, isDarkMode: e, editing: n, installedFontFamilies: r, patchSelected: o, applyFormat: i, applyList: a, applyCustomFontFamily: s }) {
  const d = ce(t), m = e ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100";
  return /* @__PURE__ */ W(Bt, { children: [
    "      ",
    /* @__PURE__ */ W("div", { className: "flex flex-wrap items-center gap-2 pointer-events-none", children: [
      /* @__PURE__ */ M("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "텍스트" }),
      /* @__PURE__ */ W("label", { title: "글씨 색", className: "pointer-events-auto w-8 h-8 rounded-lg border relative overflow-hidden cursor-pointer flex items-center justify-center text-[11px] font-bold shadow-sm", style: { background: Ae(t), color: st.white, mixBlendMode: "normal" }, children: [
        /* @__PURE__ */ M("span", { "aria-hidden": "true", children: "A" }),
        /* @__PURE__ */ M("input", { "data-canvas-control": "text-color", type: "color", "aria-label": "글씨 색", value: t.textColor ?? Ae(t), onChange: (c) => o({ textColor: c.target.value }), className: "absolute inset-0 opacity-0 cursor-pointer" })
      ] }),
      /* @__PURE__ */ W("div", { className: `pointer-events-none flex items-center gap-0.5 px-1 rounded-lg border ${e ? "border-slate-700 bg-slate-950/60" : "border-slate-200 bg-slate-50"}`, children: [
        /* @__PURE__ */ M("span", { className: "px-1 text-[10px] font-medium opacity-60", children: "크기" }),
        /* @__PURE__ */ M("button", { type: "button", title: "글씨 작게", "aria-label": "글씨 작게", onClick: () => o({ fontSize: Math.max(8, d - 2) }), className: `pointer-events-auto w-7 h-7 rounded-md flex items-center justify-center ${m}`, children: /* @__PURE__ */ M(Hi, { className: "w-3.5 h-3.5" }) }),
        /* @__PURE__ */ M("span", { className: "pointer-events-none w-8 text-center text-xs font-semibold tabular-nums", children: d }),
        /* @__PURE__ */ M("button", { type: "button", title: "글씨 크게", "aria-label": "글씨 크게", onClick: () => o({ fontSize: Math.min(96, d + 2) }), className: `pointer-events-auto w-7 h-7 rounded-md flex items-center justify-center ${m}`, children: /* @__PURE__ */ M(Ki, { className: "w-3.5 h-3.5" }) })
      ] }),
      /* @__PURE__ */ W("label", { className: `pointer-events-auto relative flex items-center h-8 rounded-lg border ${e ? "bg-slate-950 border-slate-700" : "bg-white border-slate-200"}`, children: [
        /* @__PURE__ */ M("select", { title: "글꼴", "aria-label": "글꼴", value: t.fontFamily ?? "sans", onChange: (c) => {
          const y = Sl(c.target.value);
          o(y === "custom" ? { fontFamily: "custom", customFontFamily: t.customFontFamily } : { fontFamily: y, customFontFamily: void 0 });
        }, className: `h-full min-w-20 appearance-none bg-transparent rounded-lg text-xs font-medium pl-2 pr-7 outline-none ${e ? "text-slate-200" : "text-slate-700"}`, children: xl.map((c) => /* @__PURE__ */ M("option", { value: c, className: e ? "bg-slate-900 text-slate-200" : "bg-white text-slate-800", children: Ie[c].label }, c)) }),
        /* @__PURE__ */ M(Ps, { className: "pointer-events-none absolute right-1.5 w-3.5 h-3.5 opacity-60" })
      ] }),
      t.fontFamily === "custom" && /* @__PURE__ */ W(Bt, { children: [
        /* @__PURE__ */ M("input", { type: "text", list: `canvas-font-families-${t.id}`, title: "폰트 직접입력", "aria-label": "폰트 직접입력", defaultValue: t.customFontFamily ?? "", onBlur: (c) => s(c.target.value), onChange: (c) => c.currentTarget.value && s(c.currentTarget.value), onKeyDown: (c) => {
          c.key === "Enter" && (c.preventDefault(), s(c.currentTarget.value));
        }, onDoubleClick: (c) => c.stopPropagation(), onPointerDown: (c) => c.stopPropagation(), placeholder: "Noto Sans KR", className: `pointer-events-auto h-8 w-44 rounded-lg border px-2 text-xs ${e ? "bg-slate-950 border-slate-700" : "bg-white border-slate-200"}` }),
        /* @__PURE__ */ M("datalist", { id: `canvas-font-families-${t.id}`, children: r.map((c) => /* @__PURE__ */ M("option", { value: c }, c)) })
      ] })
    ] }),
    /* @__PURE__ */ W("div", { className: `flex flex-wrap items-center gap-2 pt-1.5 border-t pointer-events-none ${e ? "border-slate-700" : "border-slate-100"}`, children: [
      /* @__PURE__ */ M("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "문단" }),
      /* @__PURE__ */ M("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [["left", Bi, "왼쪽 정렬"], ["center", ji, "가운데 정렬"], ["right", Ri, "오른쪽 정렬"]].map(([c, y, u]) => /* @__PURE__ */ M("button", { type: "button", "aria-label": u, title: u, onClick: () => o({ textAlign: c }), className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${se(t) === c ? "bg-blue-600 text-white shadow-sm" : m}`, children: /* @__PURE__ */ M(y, { className: "w-4 h-4" }) }, c)) }),
      n && /* @__PURE__ */ W(Bt, { children: [
        /* @__PURE__ */ M("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "목록" }),
        /* @__PURE__ */ M("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [["bullet", Es, "글머리표 목록"], ["dash", null, "대시 목록"], ["number", Ts, "번호 목록"]].map(([c, y, u]) => /* @__PURE__ */ M("button", { type: "button", onClick: () => a(c), "aria-label": u, title: u, className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${m}`, children: y ? /* @__PURE__ */ M(y, { className: "w-4 h-4" }) : /* @__PURE__ */ M("span", { className: "text-base leading-none", children: "–" }) }, c)) }),
        /* @__PURE__ */ M("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [{ cmd: "bold", Icon: Ls, label: "굵게" }, { cmd: "italic", Icon: Ds, label: "기울임" }, { cmd: "underline", Icon: Fs, label: "밑줄" }].map(({ cmd: c, Icon: y, label: u }) => /* @__PURE__ */ M("button", { type: "button", onClick: () => i(c), "aria-label": u, title: u, className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${m}`, children: /* @__PURE__ */ M(y, { className: "w-4 h-4" }) }, c)) })
      ] })
    ] })
  ] });
}
const Al = [2, 4, 6, 8], mi = Math.PI / 12;
function Wl(t) {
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
      return za(t);
  }
}
function xi(t) {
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
      return za(t);
  }
}
function za(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function Ar(t) {
  return t.type === "note" || t.type === "card" || t.type === "rect" || t.type === "ellipse" || t.type === "triangle" || t.type === "diamond" || t.type === "hexagon" || t.type === "star";
}
function gi(t) {
  return t.type === "draw" || t.type === "arrow" || t.type === "frame" || t.type === "rect" || t.type === "ellipse" || t.type === "triangle" || t.type === "diamond" || t.type === "hexagon" || t.type === "star";
}
function Hl({
  shape: t,
  selection: e,
  selectionActions: n,
  shapes: r,
  camera: o,
  canvasSize: i,
  isDarkMode: a,
  editing: s,
  showPalette: d,
  installedFontFamilies: m,
  setShowPalette: c,
  setActiveColor: y,
  patchSelected: u,
  applyFormat: v,
  applyList: x,
  applyCustomFontFamily: w,
  onClose: h
}) {
  var B;
  const g = a ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100", l = e.length > 1, p = e.some((_) => !!_.groupId), b = t.type === "draw", C = b || gi(t) && !Ar(t) ? "stroke" : Ar(t) ? "fill" : "text", [f, I] = xt(C), [N, k] = xt("");
  ve(() => I(C), [C, t.id]);
  const S = f === "text" ? Ae(t) : f === "stroke" ? t.strokeColor ?? (t.color ? Dt[t.color].border : st.ink) : $n(t);
  ve(() => k(Sn(S).toUpperCase()), [S]);
  const X = Sn(S), $ = (_) => {
    u(b || f === "stroke" ? { strokeColor: _ } : f === "text" ? { textColor: _ } : { fillColor: _ });
  }, T = (_) => {
    y(_), u(b || f === "stroke" ? { color: _, strokeColor: void 0 } : f === "text" ? { textColor: Dt[_].text } : { color: _, fillColor: void 0 }), c(!1);
  }, { inspectorRef: L, position: F } = Tl(t, e, r, o, i), O = e.every(Wl), it = new Set(e.map(xi)).size === 1 ? xi(t) : void 0, vt = Ll(t), $t = t.type === "image" ? "arrange" : t.type === "arrow" ? "arrow" : vt[0] ?? "color", [yt, ct] = xt($t);
  ve(() => {
    vt.includes(yt) || ct($t);
  }, [$t, vt, yt]);
  const ut = t.type === "arrow" && !!((B = t.orthogonalWaypoints) != null && B.length), kt = t.type === "arrow" ? t.arrowStart ?? "none" : "none", Mt = t.type === "arrow" ? t.arrowEnd ?? "arrow" : "arrow", H = (_, at, Nt, Y, q = Y) => /* @__PURE__ */ M("button", { type: "button", title: Y, "aria-label": q, onClick: Nt, className: `h-7 min-w-9 px-2 rounded text-[11px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 ${at ? "bg-blue-600 text-white" : g}`, children: _ }), j = (_, at = "") => /* @__PURE__ */ M("span", { className: `px-1 text-[10px] font-semibold tracking-wide opacity-60 ${at}`, children: _ }), R = (_, at, Nt, Y, q = !1) => /* @__PURE__ */ M(
    "button",
    {
      type: "button",
      title: at,
      "aria-label": at,
      disabled: !Y,
      onClick: Nt,
      className: `w-8 h-8 rounded-lg flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default ${q ? "text-rose-500 hover:bg-rose-500/10" : g}`,
      children: /* @__PURE__ */ M(_, { className: "w-4 h-4" })
    }
  ), V = { color: "색상", text: "텍스트", arrow: "선", arrange: "정렬", diagram: "Diagram" };
  return /* @__PURE__ */ W("div", { ref: L, "data-canvas-inspector": b ? "draw" : "text", className: `absolute z-40 pointer-events-auto flex flex-col gap-1.5 p-2 rounded-xl border shadow-xl backdrop-blur-sm max-w-[calc(100vw-2rem)] ${a ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-200 text-slate-700"}`, style: { left: `max(${F.left}px, var(--canvas-selection-inset, 8px))`, top: F.top }, onPointerDown: (_) => {
    _.stopPropagation();
    const at = _.target instanceof Element ? _.target : null;
    at != null && at.closest("input, select, textarea") || _.preventDefault();
  }, onClick: (_) => _.stopPropagation(), children: [
    l ? /* @__PURE__ */ W("div", { className: "flex items-center gap-1 px-1 text-[11px] font-semibold opacity-70", children: [
      /* @__PURE__ */ W("span", { className: "flex-1", children: [
        e.length,
        "개 선택됨"
      ] }),
      h && /* @__PURE__ */ M("button", { type: "button", title: "설정 닫기", "aria-label": "설정 닫기", onClick: h, className: `w-10 h-10 rounded-lg flex items-center justify-center ${g}`, children: "×" })
    ] }) : /* @__PURE__ */ W("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ M("div", { className: "flex flex-wrap items-center gap-1 pointer-events-auto flex-1", role: "tablist", "aria-label": "선택 개체 도구 그룹", children: vt.map((_) => /* @__PURE__ */ M("button", { type: "button", role: "tab", "aria-selected": yt === _, onClick: () => ct(_), className: `h-7 px-2.5 rounded-lg text-[11px] font-semibold transition-colors ${yt === _ ? "bg-blue-600 text-white" : g}`, children: V[_] }, _)) }),
      h && /* @__PURE__ */ M("button", { type: "button", title: "설정 닫기", "aria-label": "설정 닫기", onClick: h, className: `w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${g}`, children: "×" })
    ] }),
    /* @__PURE__ */ W("div", { className: "relative flex items-center gap-1.5 pointer-events-none", style: { display: l || yt === "color" ? void 0 : "none" }, children: [
      /* @__PURE__ */ M("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: b ? "그리기" : "색상" }),
      /* @__PURE__ */ M("button", { type: "button", title: b ? "그리기 무지개 컬러휠" : "무지개 컬러휠", "aria-label": b ? "그리기 무지개 컬러휠" : "무지개 컬러휠", onClick: () => c((_) => !_), className: `pointer-events-auto w-8 h-8 rounded-lg border flex items-center justify-center transition-colors ${a ? "border-slate-700 hover:bg-slate-800" : "border-slate-200 hover:bg-slate-50"}`, children: /* @__PURE__ */ M("span", { className: "canvas-color-wheel-trigger", "aria-hidden": "true", children: /* @__PURE__ */ M("span", { className: "canvas-color-wheel-trigger-dot", style: { background: X } }) }) }),
      d && /* @__PURE__ */ W("div", { "data-canvas-color-popover": !0, className: `pointer-events-auto absolute left-0 top-10 z-50 flex flex-col gap-2 p-2.5 rounded-xl border shadow-xl ${a ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`, children: [
        !b && /* @__PURE__ */ W("div", { className: "canvas-color-targets", role: "tablist", "aria-label": "세부 색상 대상", children: [
          Ar(t) && /* @__PURE__ */ M("button", { type: "button", role: "tab", "aria-selected": f === "fill", onClick: () => I("fill"), className: f === "fill" ? "is-active" : "", children: "배경" }),
          gi(t) && /* @__PURE__ */ M("button", { type: "button", role: "tab", "aria-selected": f === "stroke", onClick: () => I("stroke"), className: f === "stroke" ? "is-active" : "", children: "선" }),
          /* @__PURE__ */ M("button", { type: "button", role: "tab", "aria-selected": f === "text", onClick: () => I("text"), className: f === "text" ? "is-active" : "", children: "글씨" })
        ] }),
        /* @__PURE__ */ M("div", { className: "canvas-color-presets", "aria-label": "기본 색상", children: vr.map((_) => /* @__PURE__ */ M("button", { type: "button", title: Dt[_].label, "aria-label": `색 ${Dt[_].label}`, onClick: () => T(_), className: "canvas-color-preset", style: { background: Dt[_][f === "stroke" ? "border" : f === "text" ? "text" : "bg"], borderColor: Dt[_].border, outline: t.color === _ && !t.fillColor && !t.strokeColor ? `2px solid ${st.blue}` : void 0, outlineOffset: 1 } }, _)) }),
        /* @__PURE__ */ M(Xa, { value: S, onChange: $, onPickWhite: () => c(!1) }),
        /* @__PURE__ */ W("label", { className: "canvas-color-hex", children: [
          /* @__PURE__ */ M("span", { children: "#" }),
          /* @__PURE__ */ M(
            "input",
            {
              "data-canvas-control": "color-hex",
              type: "text",
              inputMode: "text",
              "aria-label": "HEX 색상",
              value: N.replace(/^#/, ""),
              onChange: (_) => {
                const at = _.currentTarget.value.replace(/[^0-9a-f]/gi, "").slice(0, 6);
                k(`#${at}`.toUpperCase()), at.length === 6 && $(`#${at}`);
              },
              onBlur: () => k(Sn(S).toUpperCase()),
              onPointerDown: (_) => _.stopPropagation(),
              className: "canvas-color-hex-input"
            }
          )
        ] })
      ] })
    ] }),
    !l && yt !== "color" && !b && /* @__PURE__ */ W(Bt, { children: [
      yt === "text" && /* @__PURE__ */ M(_l, { s: t, isDarkMode: a, editing: s, installedFontFamilies: m, patchSelected: u, applyFormat: v, applyList: x, applyCustomFontFamily: w }),
      (yt === "arrange" && t.type === "card" || yt === "arrow" && t.type === "arrow") && /* @__PURE__ */ W("div", { className: `flex flex-wrap items-center gap-2 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
        t.type === "card" && /* @__PURE__ */ W(Bt, { children: [
          /* @__PURE__ */ M("div", { className: `w-px h-6 ${a ? "bg-slate-700" : "bg-slate-200"}` }),
          /* @__PURE__ */ M("input", { type: "text", title: "카드 Type", "aria-label": "카드 Type", value: t.category ?? "", placeholder: "TYPE", onPointerDown: (_) => _.stopPropagation(), onChange: (_) => u({ category: _.target.value.toUpperCase() }), className: `h-7 w-24 rounded text-[11px] px-1.5 border uppercase ${a ? "bg-slate-950 border-slate-700 text-slate-200" : "bg-white border-slate-200 text-slate-700"}` })
        ] }),
        t.type === "arrow" && /* @__PURE__ */ W("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ W("div", { className: "flex items-center gap-1", children: [
            j("경로"),
            H("직선", (t.routing ?? "straight") === "straight", () => u({ routing: "straight", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직선"),
            H("직각", t.routing === "orthogonal", () => u({ routing: "orthogonal", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직각: 자동으로 장애물 회피"),
            H("곡선", (t.routing ?? "") === "curved", () => u({ routing: "curved", bend: t.bend || 60, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "곡선"),
            ut && H("자동", !1, () => u({ routing: "orthogonal", orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직각 경로를 자동으로 다시 계산")
          ] }),
          /* @__PURE__ */ W("div", { className: "flex items-center gap-1", children: [
            j("선"),
            H("—", (t.strokeStyle ?? "solid") === "solid", () => u({ strokeStyle: "solid" }), "실선"),
            H("- -", t.strokeStyle === "dashed", () => u({ strokeStyle: "dashed" }), "파선"),
            H("···", t.strokeStyle === "dotted", () => u({ strokeStyle: "dotted" }), "점선")
          ] }),
          /* @__PURE__ */ W("div", { className: "flex items-center gap-1", children: [
            j("시작"),
            H(kt === "none" ? "○" : kt === "dot" ? "●" : "◀", kt !== "none", () => u({ arrowStart: kt === "none" ? "arrow" : kt === "arrow" ? "dot" : "none" }), "시작점 표식", `시작점 표식: ${kt === "none" ? "없음" : kt === "dot" ? "점" : "화살표"}`)
          ] }),
          /* @__PURE__ */ W("div", { className: "flex items-center gap-1", children: [
            j("끝"),
            H(Mt === "none" ? "○" : Mt === "dot" ? "●" : "▶", Mt !== "none", () => u({ arrowEnd: Mt === "arrow" ? "dot" : Mt === "dot" ? "none" : "arrow" }), "끝점 표식", `끝점 표식: ${Mt === "none" ? "없음" : Mt === "dot" ? "점" : "화살표"}`)
          ] })
        ] })
      ] }),
      yt === "diagram" && /* @__PURE__ */ M("div", { className: `pt-1.5 border-t text-[11px] opacity-70 ${a ? "border-slate-700" : "border-slate-100"}`, children: "Mermaid 소스는 오른쪽 Diagram 편집기에서 수정할 수 있습니다." })
    ] }),
    (l || yt === "arrange") && /* @__PURE__ */ W("div", { className: "flex flex-wrap items-center gap-1 pointer-events-auto", children: [
      R(As, "맨 앞으로", () => n.reorderSelected("front"), !0),
      R(qi, "앞으로", () => n.reorderSelected("forward"), !0),
      R(Zi, "뒤로", () => n.reorderSelected("backward"), !0),
      R(Ws, "맨 뒤로", () => n.reorderSelected("back"), !0)
    ] }),
    O && (l || yt === "color" || yt === "arrow") && /* @__PURE__ */ W("div", { className: `flex flex-wrap items-center gap-1 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
      j("굵기"),
      Al.map((_) => /* @__PURE__ */ M(tt.Fragment, { children: H(String(_), it === _, () => u({ strokeWidth: _ }), `굵기 ${_}`) }, _))
    ] }),
    /* @__PURE__ */ W("div", { className: `canvas-selection-actions flex flex-wrap items-center gap-1 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
      j("선택", "canvas-selection-label"),
      /* @__PURE__ */ W("div", { className: "canvas-selection-action-buttons flex flex-wrap items-center gap-1 pointer-events-auto", children: [
        R(Ui, "그룹 (Ctrl+G)", n.group, l),
        R(Os, "그룹 해제 (Ctrl+Shift+G)", n.ungroup, p),
        R(_s, "복사 (Ctrl+C)", n.copySelected, !0),
        R(Hs, "붙여넣기 (Ctrl+V)", () => {
          n.pasteClipboard();
        }, !0),
        R(qr, "복제", n.duplicateSelected, !0),
        R(Gi, "잠금/잠금 해제 (⇧⌘L)", n.toggleLocked, !0),
        R(Ks, "왼쪽으로 15도 회전", () => n.rotateSelected(-mi), !0),
        R(Ji, "오른쪽으로 15도 회전", () => n.rotateSelected(mi), !0),
        R(Bs, "회전 초기화", () => n.rotateSelected(0), !0),
        R(Vi, "삭제 (Delete)", n.deleteSelected, !0, !0)
      ] })
    ] })
  ] });
}
const Kl = [2, 4, 6, 8], Bl = ["small", "medium", "large"], vi = { small: "작게", medium: "보통", large: "크게" }, nr = 28, Zt = 36, jl = [
  { tool: "draw", label: "펜", Icon: Qi },
  { tool: "highlighter", label: "형광펜", Icon: Rs },
  { tool: "eraser", label: "지우개", Icon: Us },
  { tool: "lasso", label: "올가미 선택", Icon: Gs }
], Rl = [
  { key: "raw", label: "필압 펜", Icon: Qi },
  { key: "smoothed", label: "매끈한 펜", Icon: qs }
], Na = "chois_canvas_strip_layout", yi = { orientation: "horizontal", position: null };
function Ul() {
  try {
    const t = typeof window > "u" ? null : window.localStorage.getItem(Na);
    if (!t) return yi;
    const e = JSON.parse(t), n = e.orientation === "vertical" ? "vertical" : "horizontal", r = e.position && Number.isFinite(e.position.x) && Number.isFinite(e.position.y) ? { x: e.position.x, y: e.position.y } : null;
    return { orientation: n, position: r };
  } catch {
    return yi;
  }
}
function bi(t) {
  try {
    typeof window < "u" && window.localStorage.setItem(Na, JSON.stringify(t));
  } catch {
  }
}
function Wr(t, e, n) {
  return {
    x: Math.round(Math.min(Math.max(8, t.x), Math.max(8, n.width - e.width - 8))),
    y: Math.round(Math.min(Math.max(8, t.y), Math.max(8, n.height - e.height - 8)))
  };
}
function Gl(t) {
  return t === "draw" || t === "highlighter" || t === "eraser" || t === "lasso";
}
function oo(t, e) {
  return { boxShadow: `0 0 0 2px ${e ? "#0f172a" : "#ffffff"}, 0 0 0 4px ${t}` };
}
function Vl({
  tool: t,
  activeColor: e,
  customColor: n,
  onSelectCustomColor: r,
  drawStrokeWidth: o,
  drawInkStyle: i,
  objectSnapEnabled: a,
  onSelectInkStyle: s,
  onSelectObjectSnap: d,
  openPanel: m,
  onOpenPanelChange: c,
  isDarkMode: y,
  onSelectColor: u,
  onSelectStrokeWidth: v,
  onSelectTool: x,
  eraserSettings: w,
  onSelectEraserSettings: h,
  holdToShape: g,
  onSelectHoldToShape: l,
  fastPenInput: p,
  onSelectFastPenInput: b
}) {
  const [C, f] = xt(null), I = m === void 0 ? C : m, N = (D) => {
    c ? c(D) : f(D);
  }, [k, S] = xt(Ul), X = gt(null), $ = gt(null), T = gt(null), L = Gl(t), F = k.orientation === "vertical", O = (D) => {
    S(D), bi(D);
  }, z = () => {
    const D = X.current, Z = (D == null ? void 0 : D.offsetParent) ?? (D == null ? void 0 : D.parentElement);
    return !D || !Z ? null : { wrapper: D.getBoundingClientRect(), container: Z.getBoundingClientRect() };
  };
  ve(() => {
    if (!L || !k.position) return;
    const D = z();
    if (!D || D.container.width === 0) return;
    const Z = Wr(k.position, D.wrapper, D.container);
    (Z.x !== k.position.x || Z.y !== k.position.y) && O({ ...k, position: Z });
  });
  const it = (D) => {
    const Z = z();
    if (Z) {
      D.preventDefault(), T.current = {
        pointerId: D.pointerId,
        startX: D.clientX,
        startY: D.clientY,
        originX: Z.wrapper.left - Z.container.left,
        originY: Z.wrapper.top - Z.container.top
      };
      try {
        D.currentTarget.setPointerCapture(D.pointerId);
      } catch {
      }
    }
  }, vt = (D) => {
    const Z = T.current;
    if (!Z || Z.pointerId !== D.pointerId) return;
    const rt = z();
    if (!rt) return;
    const wt = Wr(
      { x: Z.originX + D.clientX - Z.startX, y: Z.originY + D.clientY - Z.startY },
      rt.wrapper,
      rt.container
    );
    S((Pt) => ({ ...Pt, position: wt }));
  }, $t = (D) => {
    !T.current || T.current.pointerId !== D.pointerId || (T.current = null, S((Z) => (bi(Z), Z)));
  }, yt = (D) => {
    const Z = D.shiftKey ? 64 : 16, rt = { ArrowLeft: [-Z, 0], ArrowRight: [Z, 0], ArrowUp: [0, -Z], ArrowDown: [0, Z] }[D.key];
    if (D.key === "Home") {
      D.preventDefault(), O({ ...k, position: null });
      return;
    }
    if (!rt) return;
    const wt = z();
    if (!wt) return;
    D.preventDefault();
    const Pt = k.position ?? { x: wt.wrapper.left - wt.container.left, y: wt.wrapper.top - wt.container.top };
    O({ ...k, position: Wr({ x: Pt.x + rt[0], y: Pt.y + rt[1] }, wt.wrapper, wt.container) });
  }, ct = gt(null), ut = L && (t === "draw" || t === "highlighter") && I === "settings";
  if (ve(() => {
    var D;
    ut && ((D = ct.current) == null || D.focus());
  }, [ut]), !L) return null;
  const kt = k.position ? k.position.x > (typeof window > "u" ? 0 : window.innerWidth / 2) : !0, Mt = t === "draw" || t === "highlighter", H = t === "eraser", j = n ?? Dt[e].border, R = t === "highlighter", V = Mt ? I : null, B = V === "settings" && !F, _ = (D) => N(I === D ? null : D), at = () => {
    var D;
    N(null), (D = $.current) == null || D.focus();
  }, Nt = (D) => {
    D.key === "Escape" && (D.stopPropagation(), at());
  }, Y = V !== "settings" ? null : (() => {
    const D = o, Z = t === "highlighter" ? "highlighter" : "pen", rt = [];
    for (let Pt = 12; Pt <= 208; Pt += 6) rt.push([Pt, 28 + Math.sin((Pt - 12) / 36) * 11]);
    const wt = i === "raw";
    return {
      d: wt ? ma(rt) : to(rt, D, Z),
      filled: !wt,
      width: Z === "highlighter" ? D * 2.5 : D,
      opacity: Z === "highlighter" ? 0.35 : 1,
      color: j
    };
  })(), q = y ? "bg-slate-900/90 border-slate-700 text-slate-200 shadow-slate-950/40" : "bg-white/90 border-slate-200 text-slate-700 shadow-slate-300/40", G = y ? "hover:bg-slate-800 text-slate-300" : "hover:bg-slate-100 text-slate-700", K = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500", nt = /* @__PURE__ */ M(
    "span",
    {
      "aria-hidden": "true",
      style: { width: F ? 24 : 1, height: F ? 1 : 24, flex: "none", alignSelf: "center", background: y ? "#334155" : "#e2e8f0" }
    }
  ), Xt = (D, Z, rt = 0) => F ? { display: "grid", gridTemplateColumns: `repeat(${Z}, auto)`, gap: D, padding: rt, justifyContent: "center", flex: "none" } : { display: "flex", alignItems: "center", gap: D, padding: rt, flex: "none" }, ft = { background: "#2563eb", color: "#ffffff" }, Ct = (D, Z, rt, wt) => /* @__PURE__ */ M(
    "button",
    {
      type: "button",
      "aria-label": D,
      "aria-pressed": Z,
      title: wt,
      onClick: rt,
      className: `rounded-lg px-2 py-1 text-xs font-semibold ${K} ${G}`,
      style: { minHeight: Zt, whiteSpace: "nowrap", flex: "none", ...Z ? ft : {} },
      children: D
    },
    D
  ), Yt = R ? "형광펜 설정" : H ? "지우개 설정" : t === "lasso" ? "올가미 선택" : "펜 설정";
  return /* @__PURE__ */ W(
    "div",
    {
      ref: X,
      "data-canvas-pen-palette": "true",
      "data-canvas-pen-current-color": j,
      "data-canvas-strip-orientation": k.orientation,
      "data-canvas-strip-moved": k.position ? "true" : void 0,
      className: `absolute z-40 pointer-events-auto${k.position ? "" : " top-4"}`,
      style: k.position ? { left: k.position.x, top: k.position.y, maxWidth: "calc(100% - 16px)", maxHeight: "calc(100% - 16px)", display: "flex", flexDirection: "column" } : F ? { right: 16, maxHeight: "calc(100% - 96px)", display: "flex", flexDirection: "column" } : { left: "50%", transform: "translateX(-50%)", maxWidth: "calc(100% - 32px)", maxHeight: "calc(100% - 96px)", display: "flex", flexDirection: "column" },
      onPointerDown: (D) => D.stopPropagation(),
      onClick: (D) => D.stopPropagation(),
      children: [
        /* @__PURE__ */ W(
          "div",
          {
            role: "toolbar",
            "aria-label": Yt,
            "aria-orientation": k.orientation,
            className: `border backdrop-blur-md ${B ? "" : "shadow-xl"} ${q}`,
            style: {
              display: "flex",
              flexDirection: F ? "column" : "row",
              alignItems: "center",
              gap: 8,
              padding: F ? "10px 6px" : "6px 10px",
              borderRadius: B ? "22px 22px 0 0" : F ? 24 : 999,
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
              /* @__PURE__ */ M("div", { style: Xt(0, 2), children: /* @__PURE__ */ M(
                "button",
                {
                  type: "button",
                  "aria-label": "필기 막대 이동",
                  title: "끌어서 옮기기 · 두 번 누르면 원래 자리 · 방향키로도 이동",
                  "data-canvas-strip-grip": "true",
                  onPointerDown: it,
                  onPointerMove: vt,
                  onPointerUp: $t,
                  onPointerCancel: $t,
                  onDoubleClick: () => O({ ...k, position: null }),
                  onKeyDown: yt,
                  className: `rounded-lg flex items-center justify-center ${K} ${G}`,
                  style: { width: F ? Zt : 22, height: F ? 22 : Zt, flex: "none", cursor: "grab", touchAction: "none" },
                  children: /* @__PURE__ */ M(js, { className: "w-4 h-4", "aria-hidden": "true", style: F ? { transform: "rotate(90deg)" } : void 0 })
                }
              ) }),
              x && /* @__PURE__ */ W(Bt, { children: [
                /* @__PURE__ */ M("div", { role: "radiogroup", "aria-label": "필기 도구", style: Xt(2, 2), children: jl.map(({ tool: D, label: Z, Icon: rt }) => {
                  const wt = t === D;
                  return /* @__PURE__ */ M(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": wt,
                      "aria-label": Z,
                      title: Z,
                      "data-canvas-strip-tool": D,
                      onClick: () => {
                        wt && Mt ? _("settings") : x(D);
                      },
                      className: `rounded-lg flex items-center justify-center ${K} ${G}`,
                      style: { width: Zt, height: Zt, flex: "none", ...wt ? ft : {} },
                      children: /* @__PURE__ */ M(rt, { className: "w-4 h-4", "aria-hidden": "true" })
                    },
                    D
                  );
                }) }),
                nt
              ] }),
              Mt && /* @__PURE__ */ W(Bt, { children: [
                /* @__PURE__ */ W("div", { role: "radiogroup", "aria-label": "펜 색상 선택", style: Xt(6, 3, 4), children: [
                  vr.map((D) => {
                    const Z = Dt[D], rt = !n && e === D;
                    return /* @__PURE__ */ M(
                      "button",
                      {
                        type: "button",
                        role: "radio",
                        "aria-checked": rt,
                        title: `${Z.label} 선택`,
                        "aria-label": Z.label,
                        onClick: () => u(D),
                        "data-canvas-pen-color": D,
                        "data-selected": rt ? "true" : void 0,
                        className: `rounded-full ${K}`,
                        style: {
                          width: nr,
                          height: nr,
                          flex: "none",
                          backgroundColor: Z.border,
                          border: y ? "1px solid #ffffff66" : `1px solid ${Z.border}`,
                          ...rt ? oo(y && D === "ink" ? "#e2e8f0" : Z.border, y) : {}
                        }
                      },
                      D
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
                      onClick: () => _("wheel"),
                      className: `relative rounded-full ${K}`,
                      style: {
                        width: nr,
                        height: nr,
                        flex: "none",
                        background: "conic-gradient(#ef4444, #f59e0b, #eab308, #22c55e, #06b6d4, #3b82f6, #8b5cf6, #ec4899, #ef4444)",
                        ...n ? oo(n, y) : {}
                      },
                      children: n && /* @__PURE__ */ M("span", { className: "absolute rounded-full border-2 border-white", style: { inset: 5, background: n } })
                    }
                  )
                ] }),
                nt,
                /* @__PURE__ */ M("div", { role: "group", "aria-label": "두께", style: Xt(2, 2), children: Kl.map((D) => {
                  const Z = o === D;
                  return /* @__PURE__ */ M(
                    "button",
                    {
                      type: "button",
                      title: `두께 ${D}px`,
                      "aria-label": `두께 ${D}px`,
                      "data-canvas-pen-width": D,
                      "aria-pressed": Z,
                      onClick: () => v(D),
                      className: `rounded-lg flex items-center justify-center transition-colors ${K} ${Z ? "bg-blue-600 text-white" : G}`,
                      style: { width: Zt, height: Zt },
                      children: /* @__PURE__ */ M(
                        "span",
                        {
                          className: "rounded-full bg-current",
                          style: { width: `${Math.max(3, D + 1)}px`, height: `${Math.max(3, D + 1)}px` }
                        }
                      )
                    },
                    D
                  );
                }) }),
                nt,
                /* @__PURE__ */ M(
                  "button",
                  {
                    ref: $,
                    type: "button",
                    "aria-label": "펜 도구",
                    "aria-expanded": V === "settings",
                    title: "펜 도구",
                    "data-canvas-pen-settings-toggle": "true",
                    onClick: () => _("settings"),
                    className: `rounded-lg flex items-center justify-center ${K} ${G}`,
                    style: { width: Zt, height: Zt, flex: "none", ...V === "settings" ? ft : {} },
                    children: /* @__PURE__ */ M(Vs, { className: "w-4 h-4", "aria-hidden": "true" })
                  }
                )
              ] }),
              H && w && h && /* @__PURE__ */ W(Bt, { children: [
                /* @__PURE__ */ M("div", { role: "radiogroup", "aria-label": "지우개 크기", style: Xt(2, 1), children: Bl.map((D) => {
                  const Z = w.size === D, rt = Math.round(go[D] * 0.8);
                  return /* @__PURE__ */ M(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": Z,
                      "aria-label": `지우개 ${vi[D]}`,
                      title: `지우개 ${vi[D]}`,
                      onClick: () => h({ size: D }),
                      className: `rounded-lg flex items-center justify-center ${K} ${G}`,
                      style: { width: Zt, height: Zt, flex: "none", ...Z ? ft : {} },
                      children: /* @__PURE__ */ M("span", { "aria-hidden": "true", style: { width: rt, height: rt, borderRadius: 999, border: "1.5px solid currentColor" } })
                    },
                    D
                  );
                }) }),
                nt,
                Ct(
                  "손글씨만",
                  w.inkOnly,
                  () => h({ inkOnly: !w.inkOnly }),
                  "켜면 메모지·도형·이미지는 지우지 않고 손글씨만 지웁니다"
                ),
                Ct(
                  "획 전체",
                  w.wholeStroke,
                  () => h({ wholeStroke: !w.wholeStroke }),
                  "켜면 닿은 획을 통째로 지웁니다. 끄면 닿은 부분만 지웁니다"
                )
              ] }),
              t === "lasso" && /* @__PURE__ */ M("span", { className: "text-xs font-semibold", style: { whiteSpace: "nowrap", padding: F ? "2px 0" : "0 6px", flex: "none" }, children: "감싸서 선택" }),
              nt,
              /* @__PURE__ */ M(
                "button",
                {
                  type: "button",
                  "aria-label": F ? "가로로 놓기" : "세로로 놓기",
                  title: F ? "필기 막대를 가로로" : "필기 막대를 세로로",
                  "data-canvas-strip-orientation-toggle": "true",
                  onClick: () => {
                    N(null), O({ ...k, orientation: F ? "horizontal" : "vertical" });
                  },
                  className: `rounded-lg flex items-center justify-center ${K} ${G}`,
                  style: { width: Zt, height: Zt, flex: "none" },
                  children: /* @__PURE__ */ M(Ji, { className: "w-4 h-4", "aria-hidden": "true" })
                }
              )
            ]
          }
        ),
        V && /* @__PURE__ */ W(
          "div",
          {
            "data-canvas-pen-color-wheel": V === "wheel" ? "true" : void 0,
            "data-canvas-pen-settings": V === "settings" ? "true" : void 0,
            ref: V === "settings" ? ct : void 0,
            tabIndex: V === "settings" ? -1 : void 0,
            role: V === "settings" ? "dialog" : void 0,
            "aria-label": V === "settings" ? "펜 도구" : void 0,
            onKeyDown: V === "settings" ? Nt : void 0,
            className: `border shadow-xl backdrop-blur-md ${q}`,
            style: {
              position: "absolute",
              // Below a horizontal strip; beside a vertical one, on the side with room.
              ...B ? { top: "100%", left: 0, right: 0, borderTop: 0, borderRadius: "0 0 22px 22px" } : F ? kt ? { top: 0, right: "calc(100% + 8px)" } : { top: 0, left: "calc(100% + 8px)" } : { top: "calc(100% + 8px)", left: "50%", transform: "translateX(-50%)" },
              padding: 10,
              display: "flex",
              flexDirection: B ? "row" : "column",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              ...B ? {} : { borderRadius: 16 }
            },
            children: [
              V === "wheel" && r && /* @__PURE__ */ M(Xa, { value: j, onChange: r, onPickWhite: () => N(null) }),
              V === "settings" && /* @__PURE__ */ W(Bt, { children: [
                /* @__PURE__ */ W("div", { className: "flex flex-wrap items-center justify-center", style: { gap: 8 }, children: [
                  /* @__PURE__ */ M(
                    "svg",
                    {
                      width: 150,
                      height: 44,
                      viewBox: "0 0 220 56",
                      role: "img",
                      "aria-label": "필기 미리보기",
                      "data-canvas-pen-preview": "true",
                      style: { display: "block", borderRadius: 8, background: "linear-gradient(90deg, #f8fafc 50%, #1e293b 50%)" },
                      children: Y && (Y.filled ? /* @__PURE__ */ M("path", { d: Y.d, fill: Y.color, fillOpacity: Y.opacity }) : /* @__PURE__ */ M("path", { d: Y.d, fill: "none", stroke: Y.color, strokeOpacity: Y.opacity, strokeWidth: Y.width, strokeLinecap: "round", strokeLinejoin: "round" }))
                    }
                  ),
                  /* @__PURE__ */ M("div", { role: "radiogroup", "aria-label": "획 스타일", style: { display: "flex", gap: 8 }, children: Rl.map((D) => {
                    const Z = D.key === i;
                    return /* @__PURE__ */ W("div", { style: { display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }, children: [
                      /* @__PURE__ */ M(
                        "button",
                        {
                          type: "button",
                          role: "radio",
                          "aria-checked": Z,
                          "aria-label": D.label,
                          title: D.label,
                          "data-canvas-pen-kind": D.key,
                          onClick: () => s(D.key),
                          className: `rounded-full flex items-center justify-center ${K} ${Z ? "bg-blue-600 text-white" : G}`,
                          style: { width: 40, height: 40, flex: "none" },
                          children: /* @__PURE__ */ M(D.Icon, { className: "w-4 h-4", "aria-hidden": "true" })
                        }
                      ),
                      /* @__PURE__ */ M("span", { className: "text-xs", style: { lineHeight: 1, whiteSpace: "nowrap" }, children: D.label })
                    ] }, D.key);
                  }) })
                ] }),
                /* @__PURE__ */ W("div", { className: "flex flex-wrap justify-center", style: { gap: 6, maxWidth: B ? 340 : 220 }, children: [
                  l && Ct(
                    "멈추면 도형",
                    !!g,
                    () => l(!g),
                    "그리고 펜을 잠깐 멈추면 직선·원·사각형·삼각형으로 바꿉니다"
                  ),
                  Ct(
                    "개체 정렬",
                    a,
                    () => d(!a),
                    "개체 이동 시 주변 개체에 자동 정렬"
                  ),
                  p !== void 0 && b && Ct(
                    "빠른 필기 (실험)",
                    !!p,
                    () => b(!p),
                    "예측 점과 저지연 캔버스로 펜 지연을 줄입니다. 아이패드에서 비교해 보세요."
                  )
                ] }),
                /* @__PURE__ */ M(
                  "button",
                  {
                    type: "button",
                    "aria-label": "펜 도구 닫기",
                    onClick: at,
                    className: `rounded-lg flex items-center justify-center ${K} ${G}`,
                    style: { width: Zt, height: Zt },
                    children: /* @__PURE__ */ M(uo, { className: "w-4 h-4", "aria-hidden": "true" })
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
const ql = {
  note: !0,
  card: !0,
  text: !0,
  rect: !0,
  ellipse: !0,
  triangle: !0,
  diamond: !0,
  hexagon: !0,
  star: !0
}, Zl = 80, Ya = 0.5;
function wr(t) {
  return ql[t] === !0;
}
function pr(t) {
  return {
    minX: Math.min(t.x, t.x + t.w),
    minY: Math.min(t.y, t.y + t.h),
    maxX: Math.max(t.x, t.x + t.w),
    maxY: Math.max(t.y, t.y + t.h)
  };
}
function Jl(t, e) {
  const n = new Map(t.map((o) => [o.id, o])), r = [];
  for (const o of t) {
    if (o.type !== "arrow" || o.fromId !== e || typeof o.toId != "string" || o.toId === e) continue;
    const i = n.get(o.toId);
    i && wr(i.type) && !r.includes(i) && r.push(i);
  }
  return r;
}
function Ql(t, e) {
  const n = new Map(t.map((r) => [r.id, r]));
  for (const r of t) {
    if (r.type !== "arrow" || r.toId !== e || typeof r.fromId != "string" || r.fromId === e) continue;
    const o = n.get(r.fromId);
    if (o && wr(o.type)) return o;
  }
  return null;
}
function Pa(t, e, n, r) {
  const o = t.filter((a) => a.type !== "arrow" && a.type !== "draw").map(pr);
  let i = e.y;
  for (let a = 0; a <= o.length; a++) {
    const s = o.find((d) => e.x < d.maxX && e.x + n.w > d.minX && i < d.maxY + r && i + n.h > d.minY - r);
    if (!s) break;
    i = s.maxY + r;
  }
  return { x: e.x, y: i };
}
function Ea(t, e, n) {
  const r = pr(e), o = n ?? { w: r.maxX - r.minX, h: r.maxY - r.minY }, i = o.h * Ya, a = r.maxX + Zl, s = Jl(t, e.id).map(pr), d = s.length === 0 ? r.minY : Math.max(...s.map((m) => m.maxY)) + i;
  return Pa(t, { x: a, y: d }, o, i);
}
function tu(t, e) {
  const n = pr(e), r = { w: n.maxX - n.minX, h: n.maxY - n.minY }, o = Ql(t, e.id);
  if (o) return { placement: Ea(t, o, r), parent: o };
  const i = r.h * Ya;
  return { placement: Pa(t, { x: n.minX, y: n.maxY + i }, r, i), parent: null };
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
function kr(t, e, n) {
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
function eu(t, e, n) {
  const r = yo(e, Ea(t, e), n());
  return { additions: [r, kr(e.id, r.id, n())], nodeId: r.id };
}
function nu(t, e, n) {
  const { placement: r, parent: o } = tu(t, e), i = yo(e, r, n());
  return { additions: o ? [i, kr(o.id, i.id, n())] : [i], nodeId: i.id };
}
function ru(t, e) {
  let n = "";
  for (const r of t) {
    if (n.length + r.length > e) break;
    n += r;
  }
  return n;
}
const ou = [2, 4, 6, 8], iu = {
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
function au(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function wi(t) {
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
      return au(t);
  }
}
const ki = [
  { mode: "left", Icon: Zs, label: "왼쪽 맞춤" },
  { mode: "center", Icon: ta, label: "가운데 맞춤" },
  { mode: "right", Icon: Js, label: "오른쪽 맞춤" },
  { mode: "top", Icon: Qs, label: "위쪽 맞춤" },
  { mode: "middle", Icon: tc, label: "중간 맞춤" },
  { mode: "bottom", Icon: ec, label: "아래쪽 맞춤" }
], su = [
  { mode: "horizontal", Icon: nc, label: "가로 간격 같게" },
  { mode: "vertical", Icon: rc, label: "세로 간격 같게" }
];
function cu({
  selection: t,
  selectionActions: e,
  camera: n,
  canvasSize: r,
  isDarkMode: o,
  setActiveColor: i,
  patchSelected: a,
  onOpenInspector: s,
  onConvertInk: d,
  convertingInk: m,
  onSaveImage: c,
  savingImage: y,
  onCopyImage: u,
  addMindMapChild: v,
  addMindMapSibling: x,
  currentUserName: w
}) {
  var Re, me, dn;
  const h = gt(null), [g, l] = xt({ width: 320, height: 44 });
  ve(() => {
    const P = h.current;
    if (!P) return;
    const et = () => {
      const ne = P.getBoundingClientRect(), ke = Math.max(1, Math.ceil(ne.width)), Te = Math.max(1, Math.ceil(ne.height));
      l((Ue) => Ue.width === ke && Ue.height === Te ? Ue : { width: ke, height: Te });
    };
    if (et(), typeof ResizeObserver > "u") return;
    const pt = new ResizeObserver(et);
    return pt.observe(P), () => pt.disconnect();
  }, [t]);
  const p = t.every((P) => !!P.locked), b = t.every((P) => P.type === "draw"), C = t.length === 1 ? t[0] : null, f = t.length > 1, I = t.filter((P) => !P.locked), N = I.length >= 2, k = new Set(I.map((P) => P.groupId ?? P.id)).size >= 3, S = C !== null && iu[C.type] === !0, X = C !== null && !C.locked && wr(C.type), $ = C !== null && !C.locked && C.type !== "draw" && C.type !== "arrow" ? C : null, T = t.every(wi), L = t.reduce(
    (P, et) => {
      const pt = Ft(et);
      return {
        minX: Math.min(P.minX, pt.minX),
        minY: Math.min(P.minY, pt.minY),
        maxX: Math.max(P.maxX, pt.maxX),
        maxY: Math.max(P.maxY, pt.maxY)
      };
    },
    Ft(t[0])
  ), F = {
    minX: (L.minX - n.x) * n.z,
    minY: (L.minY - n.y) * n.z,
    maxX: (L.maxX - n.x) * n.z,
    maxY: (L.maxY - n.y) * n.z
  }, O = !p && (f || (C == null ? void 0 : C.type) !== "arrow"), z = fl(F, r, g, { hasRotationHandle: O }), [it, vt] = xt(!1), [$t, yt] = xt(!1), [ct, ut] = xt(null), [kt, Mt] = xt(""), [H, j] = xt(null), [R, V] = xt(""), [B, _] = xt(""), [at, Nt] = xt(null), Y = t.map((P) => P.id).join("\0");
  ve(() => {
    vt(!1), yt(!1), ut(null), V(""), _(""), Mt(""), j(null), Nt(null);
  }, [Y]);
  const q = (P) => {
    P === "link" && (Mt(($ == null ? void 0 : $.link) ?? ""), j(null)), Nt(null), ut((et) => et === P ? null : P);
  }, G = (P) => P.key === "Enter" && !P.nativeEvent.isComposing && P.keyCode !== 229, K = () => {
    try {
      const P = Ro(kt);
      a({ link: P }), j(null), ut(null);
    } catch {
      j("http 또는 https 주소만 저장할 수 있어요.");
    }
  }, nt = () => {
    const P = $ == null ? void 0 : $.link;
    if (!P) return;
    let et;
    try {
      et = Ro(P);
    } catch {
      j("열 수 없는 주소예요.");
      return;
    }
    window.open(et, "_blank", "noopener,noreferrer");
  }, Xt = () => {
    const P = R.trim().normalize("NFC"), et = ($ == null ? void 0 : $.tags) ?? [];
    if (P) {
      if (P.length > ae.tagLength) {
        Nt(`태그는 ${ae.tagLength}자까지예요.`);
        return;
      }
      if (et.includes(P)) {
        V("");
        return;
      }
      if (et.length >= ae.tags) {
        Nt(`태그는 ${ae.tags}개까지예요.`);
        return;
      }
      Nt(null), a({ tags: [...et, P] }), V("");
    }
  }, ft = (P) => {
    const et = (($ == null ? void 0 : $.tags) ?? []).filter((pt) => pt !== P);
    a({ tags: et.length > 0 ? et : void 0 });
  }, Ct = () => {
    var et;
    const P = B.trim();
    if (P) {
      if (P.length > ae.commentLength) {
        Nt(`댓글은 ${ae.commentLength}자까지예요.`);
        return;
      }
      if ((((et = $ == null ? void 0 : $.comments) == null ? void 0 : et.length) ?? 0) >= ae.comments) {
        Nt(`댓글은 ${ae.comments}개까지예요. 오래된 댓글을 지운 뒤 다시 써 주세요.`);
        return;
      }
      Nt(null), a({
        comments: [...($ == null ? void 0 : $.comments) ?? [], {
          id: `c${Date.now().toString(36)}${Math.random().toString(36).slice(2, 9)}`,
          text: P,
          createdAt: (/* @__PURE__ */ new Date()).toISOString(),
          author: w ? ru(w, ae.commentAuthorLength) : void 0
        }]
      }), _("");
    }
  }, Yt = (P) => {
    const et = (($ == null ? void 0 : $.comments) ?? []).filter((pt) => pt.id !== P);
    a({ comments: et.length > 0 ? et : void 0 });
  }, D = (P) => {
    const et = new Date(P);
    if (Number.isNaN(et.getTime())) return P;
    const pt = String(et.getMonth() + 1).padStart(2, "0"), ne = String(et.getDate()).padStart(2, "0"), ke = String(et.getHours()).padStart(2, "0"), Te = String(et.getMinutes()).padStart(2, "0");
    return `${pt}.${ne} ${ke}:${Te}`;
  }, Z = o ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100", rt = (P, et, pt, ne = {}) => /* @__PURE__ */ M(
    "button",
    {
      type: "button",
      title: P,
      "aria-label": P,
      disabled: ne.disabled,
      onClick: et,
      className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${ne.active ? "bg-blue-600 text-white" : Z}`,
      children: /* @__PURE__ */ M(pt, { className: "w-4 h-4" })
    },
    P
  ), wt = (P, et, pt, ne = !1, ke = !1) => /* @__PURE__ */ M(
    "button",
    {
      type: "button",
      title: et,
      "aria-label": et,
      disabled: ke,
      onClick: pt,
      className: `h-10 min-w-10 px-2 rounded-lg text-[11px] font-bold transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${ne ? "bg-blue-600 text-white" : Z}`,
      children: P
    },
    `${et}-${P}`
  ), Pt = (P) => {
    i(P), a(b ? { color: P, strokeColor: void 0 } : { color: P, fillColor: void 0 }), vt(!1);
  }, bt = new Set(t.map((P) => (b ? P.strokeColor : P.fillColor) ? null : P.color ?? null)), ht = bt.size === 1 ? [...bt][0] : null, jt = b ? In(t[0]) : $n(t[0]), It = C ? ce(C) : 14, ot = (C == null ? void 0 : C.type) === "arrow" ? C : null, Ot = ot ? ot.arrowStart ?? "none" : "none", Lt = ot ? ot.arrowEnd ?? "arrow" : "arrow", Rt = (ot == null ? void 0 : ot.routing) ?? "straight", te = new Set(t.filter(wi).map((P) => P.strokeWidth)), Pe = te.size === 1 ? [...te][0] : void 0, Tt = /* @__PURE__ */ W("div", { className: "relative", children: [
    /* @__PURE__ */ M(
      "button",
      {
        type: "button",
        title: "색상",
        "aria-label": "색상",
        disabled: p,
        onClick: () => vt((P) => !P),
        className: `w-10 h-10 rounded-lg flex items-center justify-center disabled:opacity-30 ${Z}`,
        children: /* @__PURE__ */ M(
          "span",
          {
            "aria-hidden": "true",
            className: "block w-5 h-5 rounded-full border",
            style: {
              background: jt,
              borderColor: o ? st.slate600 : st.slate300
            }
          }
        )
      }
    ),
    it && !p && /* @__PURE__ */ M(
      "div",
      {
        "data-canvas-color-popover": !0,
        className: `absolute left-0 z-50 p-2 rounded-xl border shadow-xl ${o ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`,
        style: { top: z.placement === "above" ? "100%" : void 0, bottom: z.placement === "below" ? "100%" : void 0 },
        children: /* @__PURE__ */ W("div", { className: "canvas-color-presets", "aria-label": "기본 색상", style: { width: 180 }, children: [
          b && /* @__PURE__ */ M(
            "button",
            {
              type: "button",
              "aria-label": "흰색",
              "aria-pressed": t.every((P) => P.strokeColor === "#ffffff"),
              className: "canvas-color-preset",
              style: { background: "#ffffff", borderColor: "#94a3b8" },
              onClick: () => {
                a({ strokeColor: "#ffffff" }), vt(!1);
              }
            }
          ),
          vr.map((P) => {
            const et = ht === P;
            return /* @__PURE__ */ M(
              "button",
              {
                type: "button",
                title: Dt[P].label,
                "aria-label": `색 ${Dt[P].label}`,
                "aria-pressed": et,
                onClick: () => Pt(P),
                className: "canvas-color-preset",
                style: {
                  background: b ? Dt[P].border : Dt[P].bg,
                  borderColor: Dt[P].border,
                  ...et ? oo(Dt[P].border, o) : {}
                }
              },
              P
            );
          })
        ] })
      }
    )
  ] }), le = N && /* @__PURE__ */ W("div", { className: "relative", children: [
    /* @__PURE__ */ M(
      "button",
      {
        type: "button",
        title: "정렬",
        "aria-label": "정렬",
        onClick: () => yt((P) => !P),
        className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${Z}`,
        children: /* @__PURE__ */ M(ta, { className: "w-4 h-4" })
      }
    ),
    $t && /* @__PURE__ */ M(
      "div",
      {
        "data-canvas-align-popover": !0,
        className: `absolute left-0 z-50 p-2 rounded-xl border shadow-xl ${o ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`,
        style: { top: z.placement === "above" ? "100%" : void 0, bottom: z.placement === "below" ? "100%" : void 0 },
        children: /* @__PURE__ */ W("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: [
          /* @__PURE__ */ M("div", { style: { display: "flex", gap: 4 }, children: ki.slice(0, 3).map(({ mode: P, Icon: et, label: pt }) => /* @__PURE__ */ M(
            "button",
            {
              type: "button",
              title: pt,
              "aria-label": pt,
              onClick: () => {
                e.alignSelected(P), yt(!1);
              },
              className: `w-8 h-8 rounded-md flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${Z}`,
              children: /* @__PURE__ */ M(et, { className: "w-4 h-4" })
            },
            P
          )) }),
          /* @__PURE__ */ M("div", { style: { display: "flex", gap: 4 }, children: ki.slice(3).map(({ mode: P, Icon: et, label: pt }) => /* @__PURE__ */ M(
            "button",
            {
              type: "button",
              title: pt,
              "aria-label": pt,
              onClick: () => {
                e.alignSelected(P), yt(!1);
              },
              className: `w-8 h-8 rounded-md flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${Z}`,
              children: /* @__PURE__ */ M(et, { className: "w-4 h-4" })
            },
            P
          )) }),
          /* @__PURE__ */ M("div", { style: { display: "flex", gap: 4 }, children: su.map(({ mode: P, Icon: et, label: pt }) => /* @__PURE__ */ M(
            "button",
            {
              type: "button",
              title: pt,
              "aria-label": pt,
              disabled: !k,
              onClick: () => {
                e.distributeSelected(P), yt(!1);
              },
              className: `w-8 h-8 rounded-md flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${Z}`,
              children: /* @__PURE__ */ M(et, { className: "w-4 h-4" })
            },
            P
          )) })
        ] })
      }
    )
  ] }), ee = T && /* @__PURE__ */ M(Bt, { children: ou.map((P) => wt(
    String(P),
    `굵기 ${P}`,
    () => a({ strokeWidth: P }),
    Pe === P,
    p
  )) }), oe = `absolute z-50 p-2 rounded-xl border shadow-xl ${o ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`, be = (P) => ({
    top: z.placement === "above" ? "100%" : void 0,
    bottom: z.placement === "below" ? "100%" : void 0,
    ...P === "right" ? { right: 0 } : { left: 0 }
  }), pe = (P) => {
    P.key === "Escape" && (P.stopPropagation(), ut(null));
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
  }, ln = $ && /* @__PURE__ */ W("div", { className: "relative", children: [
    rt("링크", () => q("link"), oc),
    ct === "link" && /* @__PURE__ */ W("div", { "data-canvas-link-popover": !0, role: "dialog", "aria-label": "링크", className: `${oe} w-56`, style: be("left"), onKeyDown: pe, children: [
      /* @__PURE__ */ M(
        "input",
        {
          "data-canvas-link-input": !0,
          type: "url",
          autoFocus: !0,
          maxLength: ae.linkLength,
          value: kt,
          placeholder: "https://example.com",
          "aria-label": "링크 주소",
          onChange: (P) => Mt(P.target.value),
          onKeyDown: (P) => {
            G(P) && K();
          },
          style: je
        }
      ),
      H && /* @__PURE__ */ M("div", { role: "alert", className: "text-[11px] text-rose-500 mt-1", children: H }),
      /* @__PURE__ */ W("div", { className: "flex gap-1 mt-2", children: [
        /* @__PURE__ */ M("button", { "data-canvas-link-save": !0, type: "button", onClick: K, style: we, children: "저장" }),
        /* @__PURE__ */ M("button", { "data-canvas-link-open": !0, type: "button", disabled: !$.link, onClick: nt, style: { ...we, opacity: $.link ? 1 : 0.4 }, children: "열기" }),
        /* @__PURE__ */ M("button", { "data-canvas-link-delete": !0, type: "button", disabled: !$.link, onClick: () => {
          a({ link: void 0 }), ut(null);
        }, style: { ...we, opacity: $.link ? 1 : 0.4 }, children: "삭제" })
      ] })
    ] })
  ] }), Ee = $ && /* @__PURE__ */ W("div", { className: "relative", children: [
    rt("태그", () => q("tags"), ic),
    ct === "tags" && /* @__PURE__ */ W("div", { "data-canvas-tags-popover": !0, role: "dialog", "aria-label": "태그", className: `${oe} w-56`, style: be("left"), onKeyDown: pe, children: [
      (((Re = $.tags) == null ? void 0 : Re.length) ?? 0) > 0 && /* @__PURE__ */ M("div", { className: "flex flex-wrap gap-1 mb-2", children: $.tags.map((P) => /* @__PURE__ */ W("span", { className: "flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px]", style: { background: o ? "#334155" : "#e2e8f0", color: o ? "#e2e8f0" : "#0f172a" }, children: [
        P,
        /* @__PURE__ */ M("button", { type: "button", "aria-label": `${P} 태그 삭제`, onClick: () => ft(P), className: "flex items-center justify-center", style: { cursor: "pointer" }, children: /* @__PURE__ */ M(uo, { className: "w-3 h-3" }) })
      ] }, P)) }),
      /* @__PURE__ */ M(
        "input",
        {
          "data-canvas-tag-input": !0,
          type: "text",
          autoFocus: !0,
          maxLength: ae.tagLength,
          value: R,
          placeholder: "태그 입력 후 Enter",
          "aria-label": "태그 입력",
          onChange: (P) => V(P.target.value),
          onKeyDown: (P) => {
            G(P) && Xt();
          },
          style: je
        }
      ),
      at && /* @__PURE__ */ M("div", { role: "status", className: "text-[11px] text-rose-500 mt-1", children: at })
    ] })
  ] }), ue = $ && /* @__PURE__ */ W("div", { className: "relative", children: [
    rt("투표", () => q("votes"), ac),
    ct === "votes" && /* @__PURE__ */ W("div", { "data-canvas-votes-popover": !0, role: "dialog", "aria-label": "투표", className: `${oe} flex items-center gap-2`, style: be("right"), onKeyDown: pe, children: [
      /* @__PURE__ */ M("button", { "data-canvas-vote-minus": !0, type: "button", "aria-label": "투표 줄이기", onClick: () => {
        ($.votes ?? 0) > 0 && a({ votes: ($.votes ?? 0) - 1 });
      }, style: we, children: /* @__PURE__ */ M(Hi, { className: "w-4 h-4" }) }),
      /* @__PURE__ */ M("span", { "data-canvas-votes-count": "true", role: "status", "aria-live": "polite", "aria-label": `투표 ${$.votes ?? 0}표`, className: "min-w-6 text-center text-sm font-bold tabular-nums", children: $.votes ?? 0 }),
      /* @__PURE__ */ M("button", { "data-canvas-vote-plus": !0, type: "button", "aria-label": "투표 늘리기", onClick: () => {
        ($.votes ?? 0) < ae.votes && a({ votes: ($.votes ?? 0) + 1 });
      }, style: we, children: /* @__PURE__ */ M(Ki, { className: "w-4 h-4" }) })
    ] })
  ] }), un = $ && /* @__PURE__ */ W("div", { className: "relative", children: [
    rt("댓글", () => q("comments"), sc),
    ct === "comments" && /* @__PURE__ */ W("div", { "data-canvas-comments-popover": !0, role: "dialog", "aria-label": "댓글", className: `${oe} w-64`, style: be("right"), onKeyDown: pe, children: [
      /* @__PURE__ */ W("div", { className: "max-h-48 overflow-y-auto flex flex-col gap-2", children: [
        (((me = $.comments) == null ? void 0 : me.length) ?? 0) === 0 && /* @__PURE__ */ M("div", { className: "text-[11px] opacity-60", children: "아직 댓글이 없어요." }),
        (dn = $.comments) == null ? void 0 : dn.map((P) => /* @__PURE__ */ W("div", { "data-canvas-comment": "true", className: "rounded-lg p-2", style: { background: o ? "rgba(148,163,184,0.15)" : "#f1f5f9" }, children: [
          /* @__PURE__ */ W("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ M("span", { className: "text-[11px] font-bold", children: P.author || "익명" }),
            /* @__PURE__ */ M("span", { className: "text-[10px] opacity-60", children: D(P.createdAt) })
          ] }),
          /* @__PURE__ */ M("div", { className: "text-xs whitespace-pre-wrap break-words mt-0.5", children: P.text }),
          /* @__PURE__ */ M("button", { type: "button", "aria-label": `${P.author || "익명"} ${D(P.createdAt)} 댓글 삭제`, onClick: () => Yt(P.id), className: "text-[10px] underline opacity-60 hover:opacity-100 mt-1", style: { cursor: "pointer" }, children: "삭제" })
        ] }, P.id))
      ] }),
      /* @__PURE__ */ W("div", { className: "flex gap-1 mt-2", children: [
        /* @__PURE__ */ M(
          "input",
          {
            "data-canvas-comment-input": !0,
            type: "text",
            autoFocus: !0,
            maxLength: ae.commentLength,
            value: B,
            placeholder: "댓글 입력",
            "aria-label": "댓글 입력",
            onChange: (P) => _(P.target.value),
            onKeyDown: (P) => {
              G(P) && Ct();
            },
            style: je
          }
        ),
        /* @__PURE__ */ M("button", { "data-canvas-comment-submit": !0, type: "button", "aria-label": "댓글 등록", onClick: Ct, className: "shrink-0", style: we, children: "등록" })
      ] }),
      at && /* @__PURE__ */ M("div", { role: "status", className: "text-[11px] text-rose-500 mt-1", children: at })
    ] })
  ] });
  return /* @__PURE__ */ M(
    "div",
    {
      ref: h,
      "data-canvas-floating-bar": !0,
      role: "toolbar",
      "aria-label": "선택 개체 도구",
      className: `absolute z-40 pointer-events-auto flex items-center gap-1 px-1 rounded-xl border shadow-xl backdrop-blur-sm ${o ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-200 text-slate-700"}`,
      style: { left: `max(${z.left}px, var(--canvas-selection-inset, 8px))`, top: z.top },
      onPointerDown: (P) => {
        P.stopPropagation();
        const et = P.target instanceof Element ? P.target : null;
        et != null && et.closest("input, select, textarea") || P.preventDefault();
      },
      onClick: (P) => P.stopPropagation(),
      children: p ? /* @__PURE__ */ W(Bt, { children: [
        rt("잠금 해제", e.toggleLocked, Bo),
        Tt,
        rt("복제", () => {
        }, qr, { disabled: !0 }),
        rt("자세한 설정", () => {
        }, jo, { disabled: !0 })
      ] }) : /* @__PURE__ */ W(Bt, { children: [
        Tt,
        le,
        S && /* @__PURE__ */ W(Bt, { children: [
          wt("−", "글씨 작게", () => a({ fontSize: Math.max(8, It - 2) })),
          /* @__PURE__ */ M("span", { className: "w-8 text-center text-xs font-semibold tabular-nums", children: It }),
          wt("＋", "글씨 크게", () => a({ fontSize: Math.min(96, It + 2) })),
          [
            ["left", Bi, "왼쪽 정렬"],
            ["center", ji, "가운데 정렬"],
            ["right", Ri, "오른쪽 정렬"]
          ].map(([P, et, pt]) => /* @__PURE__ */ M(
            "button",
            {
              type: "button",
              title: pt,
              "aria-label": pt,
              onClick: () => a({ textAlign: P }),
              className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${se(C) === P ? "bg-blue-600 text-white" : Z}`,
              children: /* @__PURE__ */ M(et, { className: "w-4 h-4" })
            },
            P
          ))
        ] }),
        X && /* @__PURE__ */ W(Bt, { children: [
          rt("하위 가지 추가 (Alt+→)", v, cc),
          rt("같은 단계 추가 (Alt+↓)", x, lc)
        ] }),
        ot && /* @__PURE__ */ W(Bt, { children: [
          wt("직선", "직선", () => a({ routing: "straight", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), Rt === "straight"),
          wt("곡선", "곡선", () => a({ routing: "curved", bend: ot.bend || 60, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), Rt === "curved"),
          wt("꺾임", "꺾임", () => a({ routing: "orthogonal", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), Rt === "orthogonal"),
          wt(
            Ot === "none" ? "○" : Ot === "dot" ? "●" : "◀",
            "시작점 표식",
            () => a({ arrowStart: Ot === "none" ? "arrow" : Ot === "arrow" ? "dot" : "none" }),
            Ot !== "none"
          ),
          wt(
            Lt === "none" ? "○" : Lt === "dot" ? "●" : "▶",
            "끝점 표식",
            () => a({ arrowEnd: Lt === "arrow" ? "dot" : Lt === "dot" ? "none" : "arrow" }),
            Lt !== "none"
          )
        ] }),
        ee,
        $ && /* @__PURE__ */ W(Bt, { children: [
          ln,
          Ee,
          ue,
          un
        ] }),
        d && t.length > 0 && t.every((P) => P.type === "draw") && rt(m ? "글자로 변환 중…" : "글자로 변환", d, uc, { disabled: m }),
        rt(p ? "잠금 해제" : "잠금", e.toggleLocked, p ? Bo : Gi),
        rt("복제", e.duplicateSelected, qr),
        c && rt(y ? "이미지 만드는 중…" : "이미지로 저장", c, dc, { disabled: y }),
        u && rt("이미지로 복사", u, fc),
        rt("앞으로", () => e.reorderSelected("forward"), qi),
        rt("뒤로", () => e.reorderSelected("backward"), Zi),
        f && rt("그룹", e.group, Ui),
        /* @__PURE__ */ M(
          "button",
          {
            type: "button",
            title: "삭제",
            "aria-label": "삭제",
            "data-canvas-floating-delete": "true",
            onClick: e.deleteSelected,
            className: "w-10 h-10 rounded-lg flex items-center justify-center transition-colors text-rose-500 hover:bg-rose-500/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600",
            children: /* @__PURE__ */ M(Vi, { className: "w-4 h-4" })
          }
        ),
        rt("자세한 설정", s, jo)
      ] })
    }
  );
}
function lu({ isDarkMode: t, onExit: e }) {
  return /* @__PURE__ */ W(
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
        /* @__PURE__ */ M(hc, { "aria-hidden": "true", className: "h-4 w-4" }),
        /* @__PURE__ */ M("span", { children: "펜 모드 종료" })
      ]
    }
  );
}
function Hr(t) {
  const e = t.closest("[data-canvas-board-id]");
  return (e == null ? void 0 : e.getAttribute("data-canvas-pen-mode")) === "true" || ["draw", "highlighter", "eraser"].includes((e == null ? void 0 : e.getAttribute("data-canvas-active-tool")) ?? "");
}
function uu({ category: t, onCommit: e }) {
  const [n, r] = xt(!1), o = gt(null);
  return Ht(() => {
    var i;
    n && ((i = o.current) == null || i.focus());
  }, [n]), /* @__PURE__ */ W(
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
function du({
  camera: t,
  editingId: e,
  isDarkMode: n,
  editorRef: r,
  commitEditorHtml: o,
  onEditorKeyDown: i,
  setShapes: a,
  onDirty: s,
  renderDiagram: d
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
    const v = Dt[u.color ?? "blue"], x = e === u.id, w = Kn(u);
    if (u.type === "frame") {
      const f = u.strokeWidth ?? 2;
      return /* @__PURE__ */ M(
        "div",
        {
          "data-canvas-stroke-width": f,
          className: "w-full h-full rounded",
          style: { border: `${f / t.z}px solid ${n ? st.slate600 : st.slate400}` },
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
              children: x ? c("", { fontSize: 13 / t.z }) : Xn(u) || "프레임"
            }
          )
        }
      );
    }
    if (u.type === "note") {
      const f = Ia(u);
      return /* @__PURE__ */ M(
        "div",
        {
          className: "w-full h-full flex items-center p-3",
          style: {
            background: $n(u),
            color: v.text,
            borderRadius: 2,
            boxShadow: `0 ${3 / t.z}px ${10 / t.z}px rgba(15,23,42,0.18)`
          },
          children: x ? c("font-medium", { color: Ae(u), fontSize: f, fontFamily: Jt(u), textAlign: se(u) }) : w ? /* @__PURE__ */ M("div", { "data-canvas-text-view": !0, className: "canvas-rich-text w-full font-medium whitespace-pre-wrap break-words overflow-hidden", style: { maxHeight: "100%", color: Ae(u), fontSize: f, fontFamily: Jt(u), textAlign: se(u) }, dangerouslySetInnerHTML: { __html: w } }, "canvas-view") : /* @__PURE__ */ M("div", { "data-canvas-text-view": !0, className: "canvas-rich-text w-full font-medium whitespace-pre-wrap break-words overflow-hidden", style: { color: Ae(u), fontSize: f, fontFamily: Jt(u), textAlign: se(u) }, children: /* @__PURE__ */ M("span", { className: "opacity-40", children: "메모 입력..." }) }, "canvas-view")
        }
      );
    }
    if (u.type === "card") {
      const f = u.cardStyle === "glass";
      return vo(u) && d && !x ? /* @__PURE__ */ M("div", { className: "w-full h-full overflow-hidden rounded-2xl", "data-canvas-diagram": !0, children: d(u) }) : /* @__PURE__ */ W(
        "div",
        {
          className: "w-full h-full flex flex-col p-4 rounded-2xl text-white overflow-hidden",
          style: {
            background: f ? st.glassFill : u.fillColor ?? st.slateCard,
            backdropFilter: f ? "blur(12px)" : void 0,
            WebkitBackdropFilter: f ? "blur(12px)" : void 0,
            border: `1px solid ${f ? st.glassBorder : st.darkBorder}`,
            boxShadow: f ? st.glassShadow : st.cardShadow
          },
          children: [
            /* @__PURE__ */ M(
              uu,
              {
                category: u.category,
                onCommit: (I) => {
                  a((N) => N.map((k) => k.id === u.id ? { ...k, category: I } : k)), s();
                }
              }
            ),
            x ? c("flex-1 font-medium", { color: u.textColor ?? st.white, fontSize: ce(u), fontFamily: Jt(u), textAlign: se(u) }) : /* @__PURE__ */ M("div", { "data-canvas-text-view": !0, className: "canvas-rich-text flex-1 font-medium break-words overflow-hidden", style: { color: u.textColor ?? st.white, fontSize: ce(u), fontFamily: Jt(u), textAlign: se(u) }, dangerouslySetInnerHTML: { __html: w } }, "canvas-view"),
            /* @__PURE__ */ W("div", { className: "text-[11px] text-slate-300 border-t border-white/10 pt-2 mt-1", children: [
              "• Type: ",
              u.category || "Entity"
            ] })
          ]
        }
      );
    }
    if (u.type === "text") {
      const f = n ? "text-slate-100" : "text-slate-900", I = {
        className: `canvas-rich-text w-full h-full font-medium whitespace-pre-wrap break-words ${f}`,
        style: { color: u.textColor, fontSize: ce(u), fontFamily: Jt(u), textAlign: se(u) }
      };
      return x ? c(`font-medium ${f}`, I.style) : w ? /* @__PURE__ */ M(
        "div",
        {
          "data-canvas-text-view": !0,
          ...I,
          dangerouslySetInnerHTML: { __html: w }
        },
        "canvas-view"
      ) : /* @__PURE__ */ M("div", { "data-canvas-text-view": !0, ...I, children: /* @__PURE__ */ M("span", { className: "opacity-40", children: "텍스트 입력..." }) }, "canvas-view");
    }
    if (u.type === "image") {
      const f = no(u.src);
      return f ? /* @__PURE__ */ M(
        "img",
        {
          src: f,
          alt: u.fileName || "캔버스 이미지",
          className: "w-full h-full object-contain pointer-events-none rounded-lg",
          draggable: !1
        }
      ) : null;
    }
    const h = $n(u), g = fa(u), l = Ae(u);
    if (u.type === "triangle" || u.type === "diamond" || u.type === "hexagon" || u.type === "star") {
      const f = u.strokeWidth ?? 2;
      return /* @__PURE__ */ W("div", { className: "relative w-full h-full", children: [
        /* @__PURE__ */ M("svg", { className: "absolute inset-0 w-full h-full pointer-events-none", viewBox: `0 0 ${u.w} ${u.h}`, preserveAspectRatio: "none", children: /* @__PURE__ */ M("polygon", { "data-canvas-stroke-width": f, points: ha(u.type, u.w, u.h), fill: h, stroke: g, strokeWidth: f / t.z, strokeLinejoin: "round" }) }),
        /* @__PURE__ */ M("div", { className: "absolute inset-0 flex items-center justify-center p-3", style: { color: l }, children: x ? c("font-medium", { color: l, fontSize: ce(u), fontFamily: Jt(u), textAlign: se(u) }) : /* @__PURE__ */ M("div", { "data-canvas-text-view": !0, className: "canvas-rich-text font-medium whitespace-pre-wrap break-words overflow-hidden", style: { fontSize: ce(u), fontFamily: Jt(u), textAlign: se(u) }, dangerouslySetInnerHTML: { __html: w } }, "canvas-view") })
      ] });
    }
    const b = no(u.src), C = u.type === "rect" || u.type === "ellipse" ? u.strokeWidth ?? 2 : 2;
    return /* @__PURE__ */ M(
      "div",
      {
        "data-canvas-stroke-width": C,
        className: `w-full h-full flex items-center justify-center p-3 ${u.type === "ellipse" ? "rounded-full" : "rounded-xl"}`,
        style: { background: h, border: `${C / t.z}px solid ${g}`, color: l },
        children: x ? c("font-medium", { color: l, fontSize: ce(u), fontFamily: Jt(u), textAlign: se(u) }) : /* @__PURE__ */ W("div", { "data-canvas-text-view": !0, className: "canvas-rich-text font-medium whitespace-pre-wrap break-words overflow-hidden", style: { fontSize: ce(u), fontFamily: Jt(u), textAlign: se(u) }, children: [
          /* @__PURE__ */ M("div", { dangerouslySetInnerHTML: { __html: w } }),
          b && /* @__PURE__ */ M(
            "a",
            {
              href: b,
              target: "_blank",
              rel: "noreferrer",
              onPointerDown: (f) => f.stopPropagation(),
              className: "block mt-1 text-[11px] underline opacity-70",
              children: "파일 열기"
            }
          )
        ] }, "canvas-view")
      }
    );
  } };
}
function fu({
  containerRef: t,
  shapesRef: e,
  shapes: n,
  camera: r,
  selected: o,
  editingId: i,
  boardIdentity: a
}) {
  const [s, d] = xt({ width: 0, height: 0 });
  Ht(() => {
    const x = t.current;
    if (!x) return;
    let w = -1, h = -1;
    const g = (p = x.clientWidth, b = x.clientHeight) => {
      p === w && b === h || (w = p, h = b, d({ width: p, height: b }));
    };
    if (g(), typeof ResizeObserver < "u") {
      const p = new ResizeObserver((b) => {
        var f;
        const C = (f = b[0]) == null ? void 0 : f.contentRect;
        g((C == null ? void 0 : C.width) ?? x.clientWidth, (C == null ? void 0 : C.height) ?? x.clientHeight);
      });
      return p.observe(x), () => p.disconnect();
    }
    const l = () => g();
    return window.addEventListener("resize", l), () => window.removeEventListener("resize", l);
  }, [a, t]);
  const m = ze(() => new Map(n.map((x) => [x.id, x])), [n]), c = n, y = ze(() => {
    if (!t.current || s.width <= 0 || s.height <= 0) return null;
    const x = 200 / r.z;
    return {
      minX: r.x - x,
      minY: r.y - x,
      maxX: r.x + s.width / r.z + x,
      maxY: r.y + s.height / r.z + x
    };
  }, [r, t, s]), u = At((x) => {
    if (!y) return !1;
    if (x.id === i || o.has(x.id)) return !0;
    if (x.type === "arrow") {
      const h = ye(x, m, e.current), l = (h.routing === "orthogonal" ? h.pathPoints : null) ?? [h.start, h.end], p = Math.min(...l.map((I) => I.x)), b = Math.max(...l.map((I) => I.x)), C = Math.min(...l.map((I) => I.y)), f = Math.max(...l.map((I) => I.y));
      return b >= y.minX && p <= y.maxX && f >= y.minY && C <= y.maxY;
    }
    const w = Ft(x);
    return w.maxX >= y.minX && w.minX <= y.maxX && w.maxY >= y.minY && w.minY <= y.maxY;
  }, [i, o, m, e, y]), v = ze(
    () => c.filter(u),
    [u, c]
  );
  return { shapeById: m, visiblePaintOrder: v };
}
function hu({
  editorRef: t,
  editingId: e,
  setShapes: n,
  setAnnouncement: r,
  onDirty: o,
  patchSelected: i
}) {
  const a = At(() => {
    const v = t.current;
    if (!v || !e) return;
    let x;
    try {
      x = gr(v.innerHTML);
    } catch {
      r("입력 내용이 너무 깊거나 깁니다. 일부 내용을 줄인 뒤 다시 시도해 주세요.");
      return;
    }
    const w = v.scrollHeight;
    n((h) => h.map((g) => {
      if (g.id !== e) return g;
      const l = vo(g) ? { ...g, text: Xn({ ...g, html: x, text: void 0 }), html: void 0 } : { ...g, html: x, text: void 0 };
      if (g.type === "text")
        return g.manualSize && x === Kn(g) ? l : { ...l, manualSize: void 0, ...Il(v, g) };
      if (g.type === "arrow") return l;
      const p = g.type === "note" ? 32 : g.type === "card" ? 96 : (
        // category header + type footer
        (g.type === "frame", 24)
      );
      if (g.type === "note" && Ia(l) > Ca) return l;
      const b = Math.max(g.h, w + p);
      return { ...l, h: b };
    })), o();
  }, [e, o]), s = (v) => {
    var x;
    (x = t.current) == null || x.focus(), document.execCommand("styleWithCSS", !1, "false"), document.execCommand(v), a();
  }, d = () => {
    var h;
    const v = (h = window.getSelection()) == null ? void 0 : h.anchorNode, x = v instanceof Element ? v : v == null ? void 0 : v.parentElement, w = x == null ? void 0 : x.closest("ul, ol");
    return w instanceof HTMLElement ? w : null;
  }, m = (v, x, w) => {
    const h = document.createElement(x);
    for (; v.firstChild; ) h.append(v.firstChild);
    return v.replaceWith(h), h;
  }, c = (v) => {
    const x = t.current;
    if (!x) return;
    x.focus();
    const w = d();
    if (v === "number")
      if ((w == null ? void 0 : w.tagName) === "OL")
        w.removeAttribute("data-list-style");
      else if ((w == null ? void 0 : w.tagName) === "UL")
        m(w, "ol");
      else {
        document.execCommand("insertOrderedList");
        const h = d();
        h == null || h.removeAttribute("data-list-style");
      }
    else if ((w == null ? void 0 : w.tagName) === "UL") {
      const h = w.dataset.listStyle;
      v === h ? document.execCommand("insertUnorderedList") : w.dataset.listStyle = v;
    } else {
      (w == null ? void 0 : w.tagName) === "OL" && document.execCommand("insertOrderedList"), document.execCommand("insertUnorderedList");
      const h = d();
      h && (h.dataset.listStyle = v);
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
        const w = x.anchorNode, h = w.textContent || "", g = x.anchorOffset, l = h.slice(0, g).trim();
        if (!d()) {
          if (l === "-" || l === "–") {
            v.preventDefault(), w.textContent = h.slice(g), c("dash");
            return;
          }
          if (l === "*") {
            v.preventDefault(), w.textContent = h.slice(g), c("bullet");
            return;
          }
          if (l === "1.") {
            v.preventDefault(), w.textContent = h.slice(g), c("number");
            return;
          }
        }
      }
    }
  }, applyCustomFontFamily: (v) => {
    const x = Sa(v);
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
const Mi = "chois_canvas_ink_style", Si = "chois_canvas_object_snap", $i = "chois_canvas_show_grid", Ci = "chois_canvas_show_minimap", Ta = "chois_canvas_eraser", Ii = "chois_canvas_hold_to_shape", Xi = "chois_canvas_fast_pen_input";
function pu() {
  try {
    const t = on(Ta);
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
function mu(t) {
  const [e, n] = xt(() => on(Mi) === "smoothed" ? "smoothed" : "raw"), [r, o] = xt(() => on(Si) !== "false"), [i, a] = xt(() => on($i) !== "false"), [s, d] = xt(() => on(Ci) !== "false"), m = t.drawInkStyle ?? e, c = t.objectSnapEnabled ?? r, y = t.showGrid ?? i, u = t.showMinimap ?? s;
  Ht(() => tn(Mi, m), [m]), Ht(() => tn(Si, String(c)), [c]), Ht(() => tn($i, String(y)), [y]), Ht(() => tn(Ci, String(u)), [u]);
  const [v, x] = xt(() => on(Ii) !== "false");
  Ht(() => tn(Ii, String(v)), [v]);
  const [w, h] = xt(() => on(Xi) === "true"), g = t.fastPenInput ?? w;
  Ht(() => tn(Xi, String(g)), [g]);
  const [l, p] = xt(pu);
  return Ht(() => tn(Ta, JSON.stringify(l)), [l]), {
    drawInkStyle: m,
    objectSnapEnabled: c,
    showGrid: y,
    minimapEnabled: u,
    eraserSettings: l,
    holdToShape: v,
    fastPenInput: g,
    selectInkStyle: (S) => {
      var X;
      t.drawInkStyle === void 0 && n(S), (X = t.onDrawInkStyleChange) == null || X.call(t, S);
    },
    selectObjectSnap: (S) => {
      var X;
      t.objectSnapEnabled === void 0 && o(S), (X = t.onObjectSnapEnabledChange) == null || X.call(t, S);
    },
    selectShowGrid: (S) => {
      var X;
      t.showGrid === void 0 && a(S), (X = t.onShowGridChange) == null || X.call(t, S);
    },
    selectMinimap: (S) => {
      var X;
      t.showMinimap === void 0 && d(S), (X = t.onShowMinimapChange) == null || X.call(t, S);
    },
    selectEraserSettings: (S) => p((X) => ({ ...X, ...S })),
    selectHoldToShape: x,
    selectFastPenInput: (S) => {
      var X;
      t.fastPenInput === void 0 && h(S), (X = t.onFastPenInputChange) == null || X.call(t, S);
    }
  };
}
const La = "chois_canvas_pen_memory", xu = [2, 4, 6, 8], gu = /^#[0-9a-f]{6}$/i, Kr = {
  pen: { color: "ink", strokeWidth: 4 },
  highlighter: { color: "yellow", strokeWidth: 4 }
};
function zi(t, e) {
  if (typeof t != "object" || t === null) return e;
  const n = t, r = typeof n.color == "string" && vr.includes(n.color) ? n.color : e.color, o = xu.includes(n.strokeWidth) ? n.strokeWidth : e.strokeWidth, i = typeof n.customColor == "string" && gu.test(n.customColor) ? n.customColor : void 0;
  return i ? { color: r, customColor: i, strokeWidth: o } : { color: r, strokeWidth: o };
}
function vu(t) {
  const e = t ? {
    pen: { ...Kr.pen, strokeWidth: t },
    highlighter: { ...Kr.highlighter, strokeWidth: t }
  } : Kr;
  try {
    if (typeof window > "u") return e;
    const n = window.localStorage.getItem(La);
    if (!n) return e;
    const r = JSON.parse(n);
    return { pen: zi(r.pen, e.pen), highlighter: zi(r.highlighter, e.highlighter) };
  } catch {
    return e;
  }
}
function yu(t) {
  try {
    typeof window < "u" && window.localStorage.setItem(La, JSON.stringify(t));
  } catch {
  }
}
function Fd(t, e) {
  const n = new Map(t.map((a) => [a.id, a])), r = [], o = /* @__PURE__ */ new Set();
  for (const a of e) {
    o.add(a.id);
    const s = n.get(a.id);
    s !== a && (s && JSON.stringify(s) === JSON.stringify(a) || r.push(a));
  }
  const i = t.filter((a) => !o.has(a.id)).map((a) => a.id);
  return { upserts: r, removes: i };
}
function bu(t) {
  return t.upserts.length === 0 && t.removes.length === 0;
}
function lr(t, e) {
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
function wu(t, e) {
  const n = new Set(e);
  if (n.size === 0) return [];
  for (const r of t)
    n.has(r.id) || (r.parentId && n.has(r.parentId) || r.type === "arrow" && (r.fromId && n.has(r.fromId) || r.toId && n.has(r.toId))) && n.add(r.id);
  return [...n];
}
function ku(t, e) {
  if (t === e) return !0;
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n += 1) if (t[n] !== e[n]) return !1;
  return !0;
}
function Ni(t, e, n, r) {
  const o = t.map((d) => lr(d, e)), i = r === "undo" ? [...o].reverse() : o, a = [];
  let s = n;
  for (const d of i)
    ku(d, s) || (a.push(d), s = d);
  return r === "undo" ? a.reverse() : a;
}
const Yi = 2e3;
function Mu({
  boardIdentity: t,
  tool: e,
  activeColor: n,
  defaultActiveColor: r,
  onActiveColorChange: o,
  controlledShapes: i,
  onShapesChange: a,
  onDirty: s,
  defaultDrawStrokeWidth: d
}) {
  const m = gt(null), c = gt(null), [y, u] = xt([]), v = i !== void 0 && a !== void 0, x = gt(/* @__PURE__ */ new WeakMap()), w = ze(() => {
    const J = x.current;
    return (v ? i ?? [] : y).map((lt) => {
      let mt = J.get(lt);
      return mt === void 0 && (mt = sn(lt), J.set(lt, mt)), mt;
    }).filter((lt) => lt !== null);
  }, [v, i, y]), h = gt(a);
  h.current = a;
  const g = At((J) => {
    const lt = h.current;
    if (!lt) {
      u(J);
      return;
    }
    lt(typeof J == "function" ? J : () => J);
  }, []), [l, p] = xt({ x: -400, y: -300, z: 1 }), [b, C] = xt(/* @__PURE__ */ new Set()), [f, I] = xt(null), [N, k] = xt({ kind: "none" }), [S, X] = xt(!1), [$, T] = xt([]), [L, F] = xt(""), [O, z] = xt(!1), [it, vt] = xt(null), [$t, yt] = xt(!1), [ct, ut] = xt(n ?? r ?? "blue"), kt = n ?? ct, Mt = gt(o);
  Mt.current = o;
  const H = At((J) => {
    ut((lt) => {
      var Q;
      const mt = typeof J == "function" ? J(lt) : J;
      return (Q = Mt.current) == null || Q.call(Mt, mt), mt;
    });
  }, []), [j, R] = xt(sr), V = gt(kt);
  V.current = kt;
  const B = gt([]), _ = gt([]), at = gt(null), Nt = gt(/* @__PURE__ */ new Map()), Y = gt(null), q = gt(null), G = gt([]), K = gt(/* @__PURE__ */ new Set()), nt = gt(w), Xt = gt(l), ft = gt(e), Ct = gt(b), Yt = gt(f), D = gt(!1);
  nt.current = w, Xt.current = l, ft.current = e, Ct.current = b, Yt.current = f;
  const Z = At((J) => {
    var lt;
    D.current = J, J && typeof window < "u" && ((lt = window.getSelection()) == null || lt.removeAllRanges()), yt(J);
  }, []), [rt] = xt(() => vu(d)), [wt, Pt] = xt(rt.pen.color), [bt, ht] = xt(rt.highlighter.color), jt = e === "highlighter" ? bt : wt, It = gt(jt);
  It.current = jt;
  const [ot, Ot] = xt(rt.pen.customColor), [Lt, Rt] = xt(rt.highlighter.customColor), [te, Pe] = xt(rt.pen.strokeWidth), [Tt, le] = xt(rt.highlighter.strokeWidth), ee = e === "highlighter" ? Tt : te, oe = At((J) => {
    ft.current === "highlighter" ? le(J) : Pe(J);
  }, []);
  Ht(() => {
    yu({
      pen: { color: wt, ...ot ? { customColor: ot } : {}, strokeWidth: te },
      highlighter: {
        color: bt,
        ...Lt ? { customColor: Lt } : {},
        strokeWidth: Tt
      }
    });
  }, [wt, ot, te, bt, Lt, Tt]);
  const be = e === "highlighter" ? Lt : ot, pe = gt(be);
  pe.current = be;
  const je = At((J) => {
    ft.current === "highlighter" ? (ht(J), Rt(void 0)) : (Pt(J), Ot(void 0));
  }, []), we = At((J) => {
    ft.current === "highlighter" ? Rt(J) : Ot(J);
  }, []), ln = gt({ kind: "none" }), Ee = At((J) => {
    ln.current = J, k(J);
  }, []), ue = At((J) => {
    Ct.current = J, C(J);
  }, []);
  ve(() => {
    var lt;
    const J = /* @__PURE__ */ new Set();
    Ct.current = J, Yt.current = null, Nt.current.clear(), B.current = [], _.current = [], at.current = null, q.current = null, G.current = [], K.current.clear(), D.current = !1, Ee({ kind: "none" }), C(J), I(null), X(!1), T([]), vt(null), yt(!1), F(""), (lt = m.current) == null || lt.focus();
  }, [Ee, t]), Ht(() => {
    let J = !1;
    const lt = () => {
      const Q = bl();
      J || R(Q);
    };
    if (lt(), typeof document > "u" || !("fonts" in document)) return;
    const mt = () => lt();
    return document.fonts.addEventListener("loadingdone", mt), () => {
      J = !0, document.fonts.removeEventListener("loadingdone", mt);
    };
  }, [t]);
  const Re = (f ? w.find((J) => J.id === f) : void 0) !== void 0;
  ve(() => {
    if (!f || !Re) return;
    const J = () => {
      const mt = c.current, Q = nt.current.find((xe) => xe.id === f);
      if (!mt || !Q || (mt.dataset.seeded !== f && (mt.innerHTML = Kn(Q), mt.dataset.seeded = f), document.activeElement === mt)) return;
      mt.focus();
      const Ut = document.createRange();
      Ut.selectNodeContents(mt), Ut.collapse(!1);
      const re = window.getSelection();
      re == null || re.removeAllRanges(), re == null || re.addRange(Ut);
    };
    J();
    const lt = requestAnimationFrame(J);
    return () => cancelAnimationFrame(lt);
  }, [f, Re]);
  const me = At((J) => {
    g((lt) => {
      const mt = typeof J == "function" ? J(lt) : J;
      return B.current.push(lt), B.current.length > 100 && B.current.shift(), _.current = [], mt;
    }), s();
  }, [s]), dn = At((J) => {
    if (J.length === 0) return;
    let lt = nt.current;
    for (const mt of J)
      B.current.push(lt), lt = [...lt, mt];
    B.current.length > 100 && B.current.splice(0, B.current.length - 100), _.current = [], g((mt) => [...mt, ...J]), s();
  }, [s, g]), P = At((J) => {
    const lt = new Set(nt.current.filter((mt) => !mt.locked && J.has(mt.id)).map((mt) => mt.id));
    return lt.size === 0 ? !1 : (me((mt) => mt.filter((Q) => lt.has(Q.id) || Q.parentId && lt.has(Q.parentId) ? !1 : Q.type !== "arrow" ? !0 : !(Q.fromId && lt.has(Q.fromId)) && !(Q.toId && lt.has(Q.toId)))), ue(/* @__PURE__ */ new Set()), F(`${lt.size}개 삭제됨`), !0);
  }, [me, ue]), et = At(() => {
    at.current = nt.current;
  }, []), pt = At(() => {
    const J = at.current;
    at.current = null, !(!J || J === nt.current) && (B.current.push(J), B.current.length > 100 && B.current.shift(), _.current = [], s());
  }, [s]), ne = At(() => {
    const J = at.current;
    at.current = null, !(!J || J === nt.current) && (nt.current = J, g(J));
  }, [g]), ke = At((J) => {
    const lt = [], mt = [], Q = (Et) => ({ applied: Et, skipped: lt, rejected: mt });
    if (!J || typeof J != "object") return Q(0);
    const Ut = J, re = Array.isArray(Ut.upserts) ? Ut.upserts.slice(0, Yi) : [], xe = Array.isArray(Ut.removes) ? Ut.removes.slice(0, Yi) : [], Ge = Yt.current, zn = nt.current, jn = new Map(zn.map((Et) => [Et.id, Et])), Ve = /* @__PURE__ */ new Map();
    for (const Et of re) {
      const Gt = sn(Et);
      if (!Gt) {
        const pn = Et && typeof Et == "object" ? Et.id : void 0;
        typeof pn == "string" && mt.push(pn);
        continue;
      }
      if (Gt.id === Ge) {
        lt.push(Gt.id);
        continue;
      }
      const hn = jn.get(Gt.id);
      hn && JSON.stringify(hn) === JSON.stringify(Gt) || Ve.set(Gt.id, Gt);
    }
    const qe = /* @__PURE__ */ new Set();
    for (const Et of xe)
      if (typeof Et == "string") {
        if (Et === Ge) {
          lt.push(Et);
          continue;
        }
        qe.add(Et);
      }
    const Nn = wu(zn, [...qe]).filter((Et) => Et !== Ge), Yn = new Set(Nn);
    for (const Et of Yn) Ve.delete(Et);
    const Me = { upserts: [...Ve.values()], removes: Nn };
    if (bu(Me)) return Q(0);
    const fn = Ve.size + Nn.filter((Et) => jn.has(Et)).length;
    if (fn === 0) return Q(0);
    if (nt.current = lr(zn, Me), g((Et) => {
      const Gt = lr(Et, Me);
      return B.current = Ni(B.current, Me, Gt, "undo"), _.current = Ni(_.current, Me, Gt, "redo"), at.current && (at.current = lr(at.current, Me)), Gt;
    }), Yn.size > 0) {
      const Et = Ct.current, Gt = new Set([...Et].filter((hn) => !Yn.has(hn)));
      Gt.size !== Et.size && ue(Gt);
    }
    return Q(fn);
  }, [ue, g]), Te = At((J, lt) => {
    var Ut;
    const mt = (Ut = m.current) == null ? void 0 : Ut.getBoundingClientRect(), Q = Xt.current;
    return mt ? { x: (J - mt.left) / Q.z + Q.x, y: (lt - mt.top) / Q.z + Q.y } : { x: 0, y: 0 };
  }, []), Ue = At(() => {
    var mt;
    const J = (mt = m.current) == null ? void 0 : mt.getBoundingClientRect(), lt = Xt.current;
    return J ? { x: lt.x + J.width / 2 / lt.z, y: lt.y + J.height / 2 / lt.z } : { x: 0, y: 0 };
  }, []), Bn = At((J) => {
    const lt = new Set(nt.current.filter((Q) => J.has(Q.id) && Q.groupId).map((Q) => Q.groupId));
    if (lt.size === 0) return J;
    const mt = new Set(J);
    for (const Q of nt.current) Q.groupId && lt.has(Q.groupId) && mt.add(Q.id);
    return mt;
  }, []);
  return {
    containerRef: m,
    editorRef: c,
    localShapes: y,
    setLocalShapes: u,
    controlled: v,
    shapes: w,
    setShapes: g,
    camera: l,
    setCamera: p,
    cameraRef: Xt,
    selected: b,
    setSelected: C,
    selectedRef: Ct,
    editingId: f,
    setEditingId: I,
    editingIdRef: Yt,
    interaction: N,
    interactionRef: ln,
    applyInteraction: Ee,
    isSpaceDown: S,
    setIsSpaceDown: X,
    guides: $,
    setGuides: T,
    announcement: L,
    setAnnouncement: F,
    showInspectorPalette: O,
    setShowInspectorPalette: z,
    eraserPos: it,
    setEraserPos: vt,
    isPenMode: $t,
    setIsPenMode: Z,
    penModeRef: D,
    activeColor: kt,
    setActiveColor: H,
    activeColorRef: V,
    drawColor: jt,
    setDrawColor: je,
    drawColorRef: It,
    drawCustomColor: be,
    setDrawCustomColor: we,
    drawCustomColorRef: pe,
    drawStrokeWidth: ee,
    setDrawStrokeWidth: oe,
    installedFontFamilies: j,
    pointers: Nt,
    past: B,
    future: _,
    selectNow: ue,
    commit: me,
    deleteSelection: P,
    beginHistory: et,
    endHistory: pt,
    cancelHistory: ne,
    applyRemoteChanges: ke,
    toPage: Te,
    viewportCentre: Ue,
    expandToGroups: Bn,
    toolRef: ft,
    shapesRef: nt,
    liveStrokeCanvasRef: Y,
    activeDrawRef: q,
    pendingDrawsRef: G,
    queuedDrawIdsRef: K,
    commitDrawBatch: dn
  };
}
function Su({
  containerRef: t,
  camera: e,
  interactionRef: n,
  toolRef: r,
  pointers: o,
  shapesRef: i,
  setCamera: a,
  minZoom: s,
  maxZoom: d,
  shapes: m,
  selected: c,
  editingId: y,
  textualTypes: u,
  onZoomChange: v,
  onSelectionChange: x,
  onLocalCursor: w,
  toPage: h
}) {
  Ht(() => {
    v == null || v(e.z);
  }, [e.z, v]), Ht(() => {
    const k = t.current;
    if (!k) return;
    const S = (X) => {
      if (X.preventDefault(), k.dataset.canvasPresenting !== "true")
        if (X.ctrlKey || X.metaKey) {
          const $ = k.getBoundingClientRect();
          a((T) => {
            const L = Math.min(d, Math.max(s, T.z * Math.exp(-X.deltaY * 0.01))), F = X.clientX - $.left, O = X.clientY - $.top;
            return { x: T.x + F / T.z - F / L, y: T.y + O / T.z - O / L, z: L };
          });
        } else
          a(($) => ({ ...$, x: $.x + X.deltaX / $.z, y: $.y + X.deltaY / $.z }));
    };
    return k.addEventListener("wheel", S, { passive: !1 }), () => k.removeEventListener("wheel", S);
  }, [t, d, s, a]);
  const g = ze(() => {
    const k = m.filter((S) => c.has(S.id));
    return {
      count: k.length,
      canGroup: k.length > 1,
      canUngroup: k.some((S) => !!S.groupId),
      isTextual: k.length === 1 && u.includes(k[0].type),
      selectedIds: k.map((S) => S.id)
    };
  }, [c, m, u]);
  Ht(() => {
    x == null || x(g);
  }, [x, g]);
  const l = ze(() => {
    if (y) {
      const S = m.find((X) => X.id === y);
      return S && S.type !== "image" && S.type !== "draw" ? [S] : [];
    }
    const k = m.filter((S) => c.has(S.id));
    return k.length === 1, k;
  }, [y, c, m]), p = ze(() => l.length === 0 ? null : l[0] ?? null, [l]), b = gt(0), [C, f] = xt(null);
  return { selectionInfo: g, inspectorSelection: l, inspectorShape: p, hoveredShapeId: C, onContainerPointerMove: (k) => {
    if (r.current === "select" && n.current.kind === "none" && o.current.size === 0 && k.pointerType !== "touch") {
      const S = h(k.clientX, k.clientY), X = i.current, $ = new Map(X.map((F) => [F.id, F])), T = [...X].reverse().find((F) => hr.includes(F.type) && Mn(F, S.x, S.y, e.z, $, X)), L = (T == null ? void 0 : T.id) ?? null;
      L !== C && f(L);
    } else C !== null && f(null);
    if (w) {
      const S = performance.now();
      if (S - b.current < 60) return;
      b.current = S, w(h(k.clientX, k.clientY));
    }
  }, onContainerPointerLeave: () => {
    C !== null && f(null), w == null || w(null);
  } };
}
function mr(t, e) {
  const n = new Set(e);
  for (const r of t) r.parentId && e.has(r.parentId) && n.add(r.id);
  return n;
}
const Mr = (t) => ({ x: t.x + t.w / 2, y: t.y + t.h / 2 });
function $u(t) {
  const e = [t.x, t.x + t.w], n = [t.y, t.y + t.h], r = t.rotation ?? 0;
  if (!r) return { minX: Math.min(...e), minY: Math.min(...n), maxX: Math.max(...e), maxY: Math.max(...n) };
  const o = Mr(t), i = Math.cos(r), a = Math.sin(r), s = [[e[0], n[0]], [e[1], n[0]], [e[1], n[1]], [e[0], n[1]]].map(([d, m]) => bn({ x: d, y: m }, o, i, a));
  return {
    minX: Math.min(...s.map((d) => d.x)),
    minY: Math.min(...s.map((d) => d.y)),
    maxX: Math.max(...s.map((d) => d.x)),
    maxY: Math.max(...s.map((d) => d.y))
  };
}
const bn = (t, e, n, r) => {
  const o = t.x - e.x, i = t.y - e.y;
  return { x: e.x + o * n - i * r, y: e.y + o * r + i * n };
}, io = (t) => t.type === "draw" || t.type === "arrow";
function Da(t, e) {
  const n = t.filter((o) => e.has(o.id));
  if (n.length === 0) return null;
  if (n.length === 1 && !io(n[0])) return Mr(n[0]);
  const r = n.map($u).reduce((o, i) => ({
    minX: Math.min(o.minX, i.minX),
    minY: Math.min(o.minY, i.minY),
    maxX: Math.max(o.maxX, i.maxX),
    maxY: Math.max(o.maxY, i.maxY)
  }));
  return { x: (r.minX + r.maxX) / 2, y: (r.minY + r.maxY) / 2 };
}
function ao(t, e, n, r) {
  const o = mr(t, e), i = Math.cos(n), a = Math.sin(n);
  return t.map((s) => {
    var c;
    if (!o.has(s.id) || s.locked || n === 0) return s;
    if (s.type === "draw" && s.points) {
      const y = s.points.map(([h, g]) => {
        const l = bn({ x: h, y: g }, r, i, a);
        return [l.x, l.y];
      }), u = y.map((h) => h[0]), v = y.map((h) => h[1]), x = Math.min(...u), w = Math.min(...v);
      return { ...s, points: y, x, y: w, w: Math.max(...u) - x, h: Math.max(...v) - w };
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
    const d = Mr(s), m = bn(d, r, i, a);
    return {
      ...s,
      x: s.x + m.x - d.x,
      y: s.y + m.y - d.y,
      rotation: (s.rotation ?? 0) + n
    };
  });
}
function Cu(t, e, n) {
  if (n === 0) {
    let o = t;
    for (const i of t)
      !e.has(i.id) || i.locked || io(i) || !i.rotation || (o = ao(o, /* @__PURE__ */ new Set([i.id]), -i.rotation, Mr(i)));
    return o.map((i) => e.has(i.id) && !io(i) && i.rotation !== void 0 && Math.abs(i.rotation) < 1e-9 ? { ...i, rotation: void 0 } : i);
  }
  const r = Da(t, e);
  return r ? ao(t, e, n, r) : t;
}
function Iu(t, e, n) {
  const r = mr(t, e);
  switch (n) {
    case "front":
      return [...t.filter((o) => !r.has(o.id)), ...t.filter((o) => r.has(o.id))];
    case "back":
      return [...t.filter((o) => r.has(o.id)), ...t.filter((o) => !r.has(o.id))];
    case "forward":
    case "backward": {
      const o = t.some((s) => r.has(s.id) && s.type !== "draw"), i = [];
      for (const s of t) {
        const d = i[i.length - 1], m = d == null ? void 0 : d[0];
        o && m && !r.has(m.id) && !r.has(s.id) && s.type === "draw" && (s.parentId === m.id || m.type === "draw" && !m.parentId && !s.parentId) ? d.push(s) : i.push([s]);
      }
      const a = n === "forward" ? 1 : -1;
      for (let s = a === 1 ? i.length - 2 : 1; s >= 0 && s < i.length; s -= a) {
        const d = i[s], m = i[s + a];
        m && r.has(d[0].id) && !r.has(m[0].id) && (i[s] = m, i[s + a] = d);
      }
      return i.flat();
    }
    default: {
      const o = n;
      throw new Error(String(o));
    }
  }
}
const Xu = 2048, zu = 480;
function Nu(t, e) {
  const n = Math.min(1, zu / Math.max(t, e, 1));
  return { w: Math.max(1, Math.round(t * n)), h: Math.max(1, Math.round(e * n)) };
}
function Yu(t) {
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
async function Pu() {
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
async function Eu(t) {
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
async function Tu(t, e = "붙여넣은 이미지") {
  const n = await Eu(t);
  try {
    const r = Math.min(1, Xu / Math.max(n.width, n.height, 1)), o = Math.max(1, Math.round(n.width * r)), i = Math.max(1, Math.round(n.height * r)), a = document.createElement("canvas");
    a.width = o, a.height = i;
    const s = a.getContext("2d");
    if (!s) throw new Error("이미지를 그릴 수 없습니다.");
    return s.drawImage(n.source, 0, 0, o, i), { src: t.type === "image/png" ? a.toDataURL("image/png") : a.toDataURL("image/jpeg", 0.9), fileName: e, ...Nu(n.width, n.height) };
  } finally {
    n.close();
  }
}
const Fa = (t) => ({
  x: t.x + t.w / 2,
  y: t.y + t.h / 2
});
function Lu(t) {
  return {
    minX: Math.min(t.x, t.x + t.w),
    minY: Math.min(t.y, t.y + t.h),
    maxX: Math.max(t.x, t.x + t.w),
    maxY: Math.max(t.y, t.y + t.h)
  };
}
function Pi(t) {
  const e = t.rotation ?? 0, n = Lu(t);
  if (!e) return n;
  const r = Fa(t), o = Math.cos(e), i = Math.sin(e), a = [
    [n.minX, n.minY],
    [n.maxX, n.minY],
    [n.maxX, n.maxY],
    [n.minX, n.maxY]
  ].map(([m, c]) => {
    const y = m - r.x, u = c - r.y;
    return [r.x + y * o - u * i, r.y + y * i + u * o];
  }), s = a.map((m) => m[0]), d = a.map((m) => m[1]);
  return {
    minX: Math.min(...s),
    minY: Math.min(...d),
    maxX: Math.max(...s),
    maxY: Math.max(...d)
  };
}
function Du(t, e) {
  const n = new Set(e), r = /* @__PURE__ */ new Set();
  for (const o of t) e.has(o.id) && o.groupId && r.add(o.groupId);
  if (r.size === 0) return n;
  for (const o of t) o.groupId && r.has(o.groupId) && n.add(o.id);
  return n;
}
function Oa(t, e) {
  const n = Du(t, e), r = new Map(t.map((u) => [u.id, u])), o = /* @__PURE__ */ new Set();
  for (const u of t) u.locked || o.add(u.id);
  const i = /* @__PURE__ */ new Set();
  for (const u of t) {
    if (u.locked) continue;
    const v = u.parentId !== void 0 && n.has(u.parentId) && o.has(u.parentId);
    (n.has(u.id) || v) && i.add(u.id);
  }
  for (const u of t) {
    if (u.type !== "frame" || u.locked || !n.has(u.id)) continue;
    const v = Pi(u);
    for (const x of t) {
      if (x.id === u.id || x.locked || i.has(x.id)) continue;
      const w = Fa(x);
      w.x >= v.minX && w.x <= v.maxX && w.y >= v.minY && w.y <= v.maxY && i.add(x.id);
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
  }, d = (u, v) => {
    const x = s(u), w = s(v);
    x !== w && a.set(x, w);
  }, m = /* @__PURE__ */ new Map();
  for (const u of t) {
    if (!i.has(u.id) || !u.groupId) continue;
    const v = m.get(u.groupId);
    v ? v.push(u.id) : m.set(u.groupId, [u.id]);
  }
  for (const u of m.values()) {
    const v = u[0];
    for (let x = 1; x < u.length; x++) d(v, u[x]);
  }
  for (const u of t)
    !i.has(u.id) || u.parentId === void 0 || i.has(u.parentId) && d(u.id, u.parentId);
  const c = /* @__PURE__ */ new Map();
  for (const u of i) {
    const v = s(u), x = c.get(v);
    x ? x.push(u) : c.set(v, [u]);
  }
  const y = [];
  for (const u of c.values()) {
    let v = 1 / 0, x = 1 / 0, w = -1 / 0, h = -1 / 0;
    for (const g of u) {
      const l = r.get(g);
      if (!l) continue;
      const p = Pi(l);
      p.minX < v && (v = p.minX), p.minY < x && (x = p.minY), p.maxX > w && (w = p.maxX), p.maxY > h && (h = p.maxY);
    }
    y.push({ ids: new Set(u), box: { minX: v, minY: x, maxX: w, maxY: h } });
  }
  return y;
}
function _a(t, e, n) {
  var r;
  return {
    ...t,
    x: t.x + e,
    y: t.y + n,
    points: (r = t.points) == null ? void 0 : r.map(([o, i]) => [o + e, i + n]),
    ...t.type === "arrow" && t.orthogonalWaypoints ? { orthogonalWaypoints: t.orthogonalWaypoints.map((o) => ({ x: o.x + e, y: o.y + n })) } : {}
  };
}
function Fu(t, e, n) {
  const r = Oa(t, e);
  if (r.length < 2) return t;
  let o = 1 / 0, i = 1 / 0, a = -1 / 0, s = -1 / 0;
  for (const c of r)
    c.box.minX < o && (o = c.box.minX), c.box.minY < i && (i = c.box.minY), c.box.maxX > a && (a = c.box.maxX), c.box.maxY > s && (s = c.box.maxY);
  const d = { minX: o, minY: i, maxX: a, maxY: s }, m = /* @__PURE__ */ new Map();
  for (const c of r) {
    let y = 0, u = 0;
    switch (n) {
      case "left":
        y = d.minX - c.box.minX;
        break;
      case "center":
        y = (d.minX + d.maxX) / 2 - (c.box.minX + c.box.maxX) / 2;
        break;
      case "right":
        y = d.maxX - c.box.maxX;
        break;
      case "top":
        u = d.minY - c.box.minY;
        break;
      case "middle":
        u = (d.minY + d.maxY) / 2 - (c.box.minY + c.box.maxY) / 2;
        break;
      case "bottom":
        u = d.maxY - c.box.maxY;
        break;
    }
    if (!(y === 0 && u === 0))
      for (const v of c.ids) m.set(v, { dx: y, dy: u });
  }
  return m.size === 0 ? t : t.map((c) => {
    const y = m.get(c.id);
    return y ? _a(c, y.dx, y.dy) : c;
  });
}
function Ou(t, e, n) {
  const r = Oa(t, e);
  if (r.length < 3) return t;
  const o = n === "horizontal", i = [...r].sort((w, h) => o ? w.box.minX - h.box.minX : w.box.minY - h.box.minY), a = i[0], s = i[i.length - 1], d = i.slice(1, -1), m = o ? a.box.maxX : a.box.maxY, c = o ? s.box.minX : s.box.minY, y = d.reduce((w, h) => w + (o ? h.box.maxX - h.box.minX : h.box.maxY - h.box.minY), 0), u = (c - m - y) / (i.length - 1), v = /* @__PURE__ */ new Map();
  let x = m + u;
  for (const w of d) {
    const h = x - (o ? w.box.minX : w.box.minY), g = o ? w.box.maxX - w.box.minX : w.box.maxY - w.box.minY, l = o ? { dx: h, dy: 0 } : { dx: 0, dy: h };
    for (const p of w.ids) v.set(p, l);
    x += g + u;
  }
  return v.size === 0 ? t : t.map((w) => {
    const h = v.get(w.id);
    return h ? _a(w, h.dx, h.dy) : w;
  });
}
function wn(t) {
  if (t.length === 0) return null;
  let e = 1 / 0, n = 1 / 0, r = -1 / 0, o = -1 / 0;
  for (const i of t) {
    const a = Ft(i);
    e = Math.min(e, a.minX), n = Math.min(n, a.minY), r = Math.max(r, a.maxX), o = Math.max(o, a.maxY);
  }
  return { minX: e, minY: n, maxX: r, maxY: o };
}
function Aa(t, e, n, r, o, i) {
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
function kn(t, e, n, r, o) {
  return Aa(t, e, n, r, o, 80);
}
function Br(t, e, n, r) {
  return { x: t.x - e / 2 / r, y: t.y - n / 2 / r, z: r };
}
function _u(t, e, n, r) {
  return t.minX >= e.x && t.maxX <= e.x + n / e.z && t.minY >= e.y && t.maxY <= e.y + r / e.z;
}
const Wa = (t) => ({
  id: "view",
  version: 1,
  shapes: t
});
function so(t) {
  return t.filter((e) => e.type === "frame").map((e) => ({ id: e.id, name: Xn(e) }));
}
function Au(t, e) {
  return vc(Wa(t), e);
}
function Wu(t, e, n) {
  return yc(Wa(t), e, n);
}
function Ha(t) {
  const e = t.filter((n) => !(n.type === "arrow" && (n.fromId || n.toId)));
  return wn(e.length > 0 ? e : t);
}
function jr(t, e, { dx: n, dy: r, externalRefs: o }) {
  const i = t.map(() => e()), a = /* @__PURE__ */ new Map();
  t.forEach((m, c) => {
    a.has(m.id) || a.set(m.id, i[c]);
  });
  const s = /* @__PURE__ */ new Map(), d = (m) => {
    if (m)
      return a.get(m) ?? (o === "keep" ? m : void 0);
  };
  return t.map((m, c) => {
    var u;
    let y = m.groupId;
    return y && (s.has(y) || s.set(y, e("g")), y = s.get(y)), {
      ...m,
      id: i[c],
      parentId: d(m.parentId),
      fromId: d(m.fromId),
      toId: d(m.toId),
      x: m.x + n,
      y: m.y + r,
      groupId: y,
      locked: void 0,
      points: (u = m.points) == null ? void 0 : u.map(([v, x]) => [v + n, x + r]),
      orthogonalWaypoints: m.type === "arrow" && m.orthogonalWaypoints ? m.orthogonalWaypoints.map((v) => ({ x: v.x + n, y: v.y + r })) : void 0
    };
  });
}
const rr = 24, Ka = "choi01-canvas-selection";
function Hu(t) {
  var e;
  return {
    ...t,
    points: (e = t.points) == null ? void 0 : e.map(([n, r]) => [n, r]),
    orthogonalWaypoints: t.type === "arrow" && t.orthogonalWaypoints ? t.orthogonalWaypoints.map((n) => ({ ...n })) : void 0
  };
}
function Ku(t) {
  try {
    const e = JSON.parse(t);
    return !e || typeof e != "object" || !("marker" in e) || e.marker !== Ka || !("shapes" in e) || !Array.isArray(e.shapes) ? null : e.shapes.map((n) => ea(n));
  } catch {
    return null;
  }
}
function Bu({
  containerRef: t,
  shapesRef: e,
  clipboardRef: n,
  selectedRef: r,
  commit: o,
  deleteSelection: i,
  selectNow: a,
  setAnnouncement: s,
  createId: d,
  viewportCentre: m
}) {
  return ze(() => {
    const c = () => (m == null ? void 0 : m()) ?? { x: 0, y: 0 }, y = (g, l) => {
      o((p) => [...p, ...g]), e.current = [...e.current, ...g], a(new Set(g.map((p) => p.id))), s(l);
    }, u = async (g) => {
      const l = await Promise.all(g.map((f) => Tu(f).catch(() => null))), p = c();
      let b = p.y;
      const C = [];
      for (const f of l) {
        if (!f) continue;
        const I = sn({ id: d(), type: "image", ...f, x: p.x - f.w / 2, y: b - (C.length === 0 ? f.h / 2 : 0) });
        I && (C.push(I), b = I.y + f.h + 32);
      }
      return C.length === 0 ? (s("이미지를 붙여넣지 못했습니다"), !1) : (y(C, String(C.length) + "개 이미지 붙여넣음"), !0);
    }, v = (g) => {
      const l = g.replace(/\r\n?/g, `
`).split(`
`), p = Math.max(...l.map((N) => N.length)), b = Math.min(480, Math.max(120, p * 9 + 24)), C = Math.max(44, l.length * 24 + 20), f = c(), I = sn({ id: d(), type: "text", x: f.x - b / 2, y: f.y - C / 2, w: b, h: C, text: g });
      return I ? (y([I], "텍스트 붙여넣음"), !0) : !1;
    }, x = (g) => {
      const l = jr(g, d, { dx: rr, dy: rr, externalRefs: "keep" });
      o((p) => [...p, ...l]), a(new Set(l.map((p) => p.id))), s(String(l.length) + "개 붙여넣음");
    }, w = (g, l) => {
      const p = g.map((I) => sn(I)).filter((I) => I !== null), b = Ha(p);
      if (!b) return [];
      const C = c(), f = jr(p, d, {
        dx: C.x - (b.minX + b.maxX) / 2,
        dy: C.y - (b.minY + b.maxY) / 2,
        externalRefs: "drop"
      });
      return y(f, l ?? String(f.length) + "개 추가됨"), f;
    }, h = async (g) => {
      if (g.images.length > 0) return u(g.images);
      const l = g.text ? Ku(g.text) : null;
      if (l && l.length > 0)
        return x(l), !0;
      if (g.text && g.text.trim()) return v(g.text);
      const p = n.current;
      return p && p.length > 0 ? (x(p), !0) : !1;
    };
    return {
      pasteContent: h,
      insertShapesAtCentre: w,
      pasteClipboard: async () => {
        const g = await Pu();
        if (g && await h(g)) return;
        const l = n.current;
        if (l && l.length > 0) {
          x(l);
          return;
        }
        s("붙여넣을 내용이 없습니다");
      },
      copySelected: () => {
        var p;
        const g = mr(e.current, r.current), l = e.current.filter((b) => g.has(b.id)).map(Hu);
        l.length !== 0 && (n.current = l, typeof navigator < "u" && ((p = navigator.clipboard) != null && p.writeText) && navigator.clipboard.writeText(JSON.stringify({ marker: Ka, shapes: l })).catch(() => {
        }), s(String(l.length) + "개 복사됨"));
      },
      rotateSelected: (g) => {
        const l = r.current;
        l.size !== 0 && (o((p) => Cu(p, l, g)), s(g === 0 ? "회전 초기화됨" : "회전됨"));
      },
      alignSelected: (g) => {
        const l = r.current;
        if (l.size < 2) return;
        const p = e.current, b = Fu(p, l, g);
        b !== p && (o(b), s("정렬됨"));
      },
      distributeSelected: (g) => {
        const l = r.current;
        if (l.size < 3) return;
        const p = e.current, b = Ou(p, l, g);
        b !== p && (o(b), s("간격 정렬됨"));
      },
      reorderSelected: (g) => {
        const l = r.current;
        l.size !== 0 && (o((p) => Iu(p, l, g)), s("레이어 순서 변경됨"));
      },
      deleteSelected: () => {
        i(r.current);
      },
      toggleLocked: () => {
        const g = r.current;
        if (g.size === 0) return;
        const l = e.current.filter((p) => g.has(p.id)).every((p) => p.locked);
        o((p) => p.map((b) => g.has(b.id) ? { ...b, locked: !l || void 0 } : b)), s(l ? "잠금 해제됨" : "잠김");
      },
      duplicateSelected: () => {
        const g = mr(e.current, r.current);
        if (g.size === 0) return;
        const l = jr(
          e.current.filter((p) => g.has(p.id)),
          d,
          { dx: rr, dy: rr, externalRefs: "keep" }
        );
        o((p) => [...p, ...l]), a(new Set(l.map((p) => p.id))), s(`${l.length}개 복제됨`);
      },
      group: () => {
        var p;
        const g = r.current;
        if (g.size < 2) return;
        const l = d("g");
        o((b) => b.map((C) => g.has(C.id) ? { ...C, groupId: l } : C)), s(`${g.size}개 그룹화됨`), (p = t.current) == null || p.focus();
      },
      ungroup: () => {
        var l;
        const g = r.current;
        g.size !== 0 && (o((p) => p.map((b) => g.has(b.id) ? { ...b, groupId: void 0 } : b)), s("그룹 해제됨"), (l = t.current) == null || l.focus());
      }
    };
  }, [n, o, t, d, i, a, r, s, e, m]);
}
function Ba(t, e, n = t) {
  if (t.length === 0) return null;
  const r = new Map(n.map((h) => [h.id, h])), o = /* @__PURE__ */ new Map(), i = (h) => {
    const g = o.get(h.id);
    if (g) return g;
    const l = ye(h, r, n);
    return o.set(h.id, l), l;
  }, a = (h) => {
    var p;
    if (h.type !== "arrow") return Ft(h);
    const g = i(h), l = (p = g.pathPoints) != null && p.length ? g.pathPoints : g.routing === "curved" ? [g.start, g.control, g.end] : [g.start, g.end];
    return {
      minX: Math.min(...l.map((b) => b.x)),
      minY: Math.min(...l.map((b) => b.y)),
      maxX: Math.max(...l.map((b) => b.x)),
      maxY: Math.max(...l.map((b) => b.y))
    };
  };
  let s = 1 / 0, d = 1 / 0, m = -1 / 0, c = -1 / 0;
  for (const h of t) {
    const g = a(h);
    s = Math.min(s, g.minX), d = Math.min(d, g.minY), m = Math.max(m, g.maxX), c = Math.max(c, g.maxY);
  }
  const y = 40, u = m - s + y * 2, v = c - d + y * 2;
  if (!Number.isFinite(u) || !Number.isFinite(v) || u > We.maxExportDimension || v > We.maxExportDimension || u * v > We.maxExportPixels) return null;
  const x = (h, g, l, p, b) => {
    const C = h.fontSize ?? l, f = Jt(h), I = va(Kn(h));
    if (I.length === 0) return "";
    const N = Qt(h), k = h.textAlign === "right" ? "end" : h.textAlign === "center" ? "middle" : h.textAlign === "left" ? "start" : b, S = k === "end" ? N.maxX - 12 : k === "middle" ? (N.minX + N.maxX) / 2 : N.minX + 12, X = N.minY + C + 12;
    return I.map(($, T) => {
      const L = $.map((F) => `<tspan style="${[
        F.bold ? "font-weight:700" : `font-weight:${p}`,
        F.italic ? "font-style:italic" : "",
        F.underline ? "text-decoration:underline" : ""
      ].filter(Boolean).join(";")}">${Ce(F.text)}</tspan>`).join("");
      return `<text x="${S}" y="${X + T * C * 1.4}" font-family="${Ce(f)}" font-size="${C}" fill="${g}" text-anchor="${k}">${L}</text>`;
    }).join("");
  }, w = t.map((h) => {
    const g = Dt[h.color ?? "blue"], l = Qt(h), p = he(h), b = h.rotation ? ` transform="rotate(${h.rotation * 180 / Math.PI} ${p.x} ${p.y})"` : "", C = h.strokeColor ?? (h.color ? Dt[h.color].border : st.ink);
    if (h.type === "draw" && h.points) {
      const $ = mo(h), T = Ce(In(h)), L = $.opacity === 1 ? "" : ` stroke-opacity="${$.opacity}" fill-opacity="${$.opacity}"`;
      return `<path d="${$.d}" fill="${$.filled ? T : "none"}" stroke="${$.filled ? "none" : T}" stroke-width="${$.width}"${L} stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    if (h.type === "arrow") {
      const $ = i(h), T = h.strokeWidth ?? 2.5, L = Math.max(10, 8 + T * 2), F = Math.max(4, 2 + T), O = $.routing === "orthogonal" && $.pathPoints ? $.pathPoints : null, z = O && O.length > 1, it = z ? Zr(O) : $.routing === "curved" ? `M ${$.start.x} ${$.start.y} Q ${$.control.x} ${$.control.y} ${$.end.x} ${$.end.y}` : `M ${$.start.x} ${$.start.y} L ${$.end.x} ${$.end.y}`, vt = z ? aa(O) : $.routing === "curved" ? (() => {
        const H = Cn(0.94, $.start, $.control, $.end);
        return Math.atan2($.end.y - H.y, $.end.x - H.x);
      })() : Math.atan2($.end.y - $.start.y, $.end.x - $.start.x), $t = z ? An(O[0], O[1]) : $.routing === "orthogonal" && $.start.side ? $.start.side === "e" ? 0 : $.start.side === "w" ? Math.PI : $.start.side === "s" ? Math.PI / 2 : -Math.PI / 2 : An($.start, $.end), yt = h.strokeStyle === "dashed" ? ' stroke-dasharray="8 5"' : h.strokeStyle === "dotted" ? ' stroke-dasharray="1.5 4"' : "", ct = (H, j, R, V) => {
        if (H === "dot") return `<circle cx="${j}" cy="${R}" r="${F}" fill="${C}"/>`;
        if (H === "none") return "";
        const B = `${j - L * Math.cos(V - 0.4)},${R - L * Math.sin(V - 0.4)}`, _ = `${j - L * Math.cos(V + 0.4)},${R - L * Math.sin(V + 0.4)}`;
        return `<polygon points="${j},${R} ${B} ${_}" fill="${C}"/>`;
      }, ut = $.routing === "orthogonal" && $.pathPoints ? ho($.pathPoints) : $.bend === 0 ? { x: ($.start.x + $.end.x) / 2, y: ($.start.y + $.end.y) / 2 } : Cn(0.5, $.start, $.control, $.end), kt = Xn(h), Mt = kt ? `<text x="${ut.x}" y="${ut.y - 6}" text-anchor="middle" font-family="${Ce(Jt(h))}" font-size="${h.fontSize ?? 12}" fill="${C}">${Ce(kt)}</text>` : "";
      return `<path d="${it}" fill="none" stroke="${C}" stroke-width="${T}" stroke-linecap="round" stroke-linejoin="round"${yt}/>` + ct(h.arrowEnd ?? "arrow", $.end.x, $.end.y, vt) + ct(h.arrowStart ?? "none", $.start.x, $.start.y, $t + Math.PI) + Mt;
    }
    if (h.type === "image" && h.src) {
      const $ = no(h.src);
      return $ ? `<image href="${Ce($)}" x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}"${b}/>` : "";
    }
    if (h.type === "frame")
      return `<g${b}><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" fill="none" stroke="${st.slate400}" stroke-width="${h.strokeWidth ?? 2}" rx="4"/><text x="${l.minX}" y="${l.minY - 8}" font-family="Inter, system-ui, sans-serif" font-size="13" fill="${st.muted}">${Ce(h.text ?? "프레임")}</text></g>`;
    if (h.type === "note")
      return `<g${b}><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" fill="${$n(h)}"/><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="6" fill="${g.border}"/>` + x(h, Ae(h), 14, "600", "start") + "</g>";
    if (h.type === "card") {
      const $ = h.cardStyle === "glass";
      return `<g${b}><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" rx="16" fill="${$ ? st.glassFill : st.slateCard}"/><text x="${l.minX + 16}" y="${l.minY + 24}" font-family="Inter, system-ui, sans-serif" font-size="10" fill="${st.slate400}">[ ${Ce(h.category ?? "ENTITY")} ]</text>` + x(h, st.white, 16, "700", "start") + "</g>";
    }
    const f = h.type === "rect" || h.type === "ellipse" || h.type === "triangle" || h.type === "diamond" || h.type === "hexagon" || h.type === "star" ? h.strokeWidth ?? 2 : 2, I = $n(h), N = fa(h), k = h.type === "triangle" || h.type === "diamond" || h.type === "hexagon" || h.type === "star", S = k ? ha(h.type, l.maxX - l.minX, l.maxY - l.minY).split(" ").map(($) => {
      const [T, L] = $.split(",").map(Number);
      return `${T + l.minX},${L + l.minY}`;
    }).join(" ") : "", X = h.type === "ellipse" ? `<ellipse cx="${(l.minX + l.maxX) / 2}" cy="${(l.minY + l.maxY) / 2}" rx="${(l.maxX - l.minX) / 2}" ry="${(l.maxY - l.minY) / 2}" fill="${I}" stroke="${N}" stroke-width="${f}"/>` : k ? `<polygon points="${S}" fill="${I}" stroke="${N}" stroke-width="${f}" stroke-linejoin="round"/>` : `<rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" rx="12" fill="${I}" stroke="${N}" stroke-width="${f}"/>`;
    return `<g${b}>${X}${x(h, g.text, 14, "700", "middle")}</g>`;
  }).join(`
`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${u}" height="${v}" viewBox="${s - y} ${d - y} ${u} ${v}"><rect x="${s - y}" y="${d - y}" width="${u}" height="${v}" fill="${e ? st.canvasDark : st.canvasLight}"/>` + w + "</svg>";
}
function ju(t, e) {
  return Ba(t, e);
}
function ur(t, e, n) {
  return Ba(
    t.filter((r) => e.has(r.id)),
    n,
    t
  );
}
async function On(t) {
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
  const s = 2, d = r * s, m = o * s;
  if (!Number.isSafeInteger(d) || !Number.isSafeInteger(m) || d > We.maxExportDimension || m > We.maxExportDimension || d * m > We.maxExportPixels) return null;
  const c = document.createElement("canvas");
  c.width = d, c.height = m;
  const y = c.getContext("2d");
  return y ? (y.scale(s, s), y.drawImage(a, 0, 0), new Promise((u) => {
    try {
      c.toBlob((v) => u(v), "image/png");
    } catch {
      u(null);
    }
  })) : null;
}
function Ru(t, e, n) {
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
  const s = 220, d = s * s, m = 80;
  let c = 400;
  const y = c / m;
  for (let u = 0; u < m; u++) {
    for (let v = 0; v < o.length; v++)
      o[v].vx = 0, o[v].vy = 0;
    for (let v = 0; v < o.length; v++)
      for (let x = v + 1; x < o.length; x++) {
        const w = o[v], h = o[x], g = w.x - h.x, l = w.y - h.y, p = Math.hypot(g, l) || 0.01, b = d / p, C = g / p * b, f = l / p * b;
        w.vx += C, w.vy += f, h.vx -= C, h.vy -= f;
      }
    for (const [v, x] of a) {
      const w = v.x - x.x, h = v.y - x.y, g = Math.hypot(w, h) || 0.01, l = g * g / s, p = w / g * l, b = h / g * l;
      v.vx -= p, v.vy -= b, x.vx += p, x.vy += b;
    }
    for (const v of o) {
      const x = Math.hypot(v.vx, v.vy) || 0.01, w = Math.min(x, c);
      v.x += v.vx / x * w, v.y += v.vy / x * w;
    }
    c = Math.max(0.5, c - y);
  }
  e((u) => u.map((v) => {
    const x = i.get(v.id);
    return x ? { ...v, x: x.x - v.w / 2, y: x.y - v.h / 2 } : v;
  })), n();
}
function Uu(t, {
  controlled: e,
  past: n,
  future: r,
  setLocalShapes: o,
  setCamera: i,
  selectNow: a,
  setEditingId: s
}) {
  let d;
  try {
    d = bc(t);
  } catch {
    return;
  }
  e || (n.current = [], r.current = [], o(d.shapes.map(Gu))), i(d.camera), a(/* @__PURE__ */ new Set()), s(null);
}
function Gu(t) {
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
      return Vu(t);
  }
}
function Vu(t) {
  throw new wc(`Unhandled canvas shape type: ${String(t)}.`);
}
const Rr = (t) => t === "draw" || t === "highlighter";
function qu({
  ref: t,
  containerRef: e,
  shapesRef: n,
  selectedRef: r,
  cameraRef: o,
  toolRef: i,
  activeColorRef: a,
  drawColorRef: s,
  setDrawColor: d,
  setActiveColor: m,
  past: c,
  future: y,
  controlled: u,
  isDarkMode: v,
  minZoom: x,
  maxZoom: w,
  onToolChange: h,
  setSelectedStrokeWidth: g,
  onDirty: l,
  commit: p,
  selectNow: b,
  selectionActions: C,
  viewportCentre: f,
  setShapes: I,
  setLocalShapes: N,
  setCamera: k,
  setEditingId: S,
  setAnnouncement: X,
  setPenPanel: $,
  createId: T,
  addMindMapChild: L,
  addMindMapSibling: F,
  interactionRef: O,
  activeDrawRef: z,
  pendingDrawsRef: it,
  startPresentation: vt,
  stopPresentation: $t,
  isPresenting: yt,
  applyRemoteChanges: ct
}) {
  const ut = At((H) => {
    const j = f(), R = sn({
      id: T(),
      x: H.x ?? j.x - H.w / 2,
      y: H.y ?? j.y - H.h / 2,
      ...H
    });
    if (!R) throw new Error("Canvas could not create a valid shape.");
    return p((V) => [...V, R]), b(/* @__PURE__ */ new Set([R.id])), h("select"), X(`${R.type} 추가됨`), R;
  }, [p, T, h, b, X, f]), kt = At(() => ju(n.current, v), [v, n]), Mt = At(() => ur(
    n.current,
    (r == null ? void 0 : r.current) ?? /* @__PURE__ */ new Set(),
    v
  ), [v, r, n]);
  Ns(t, () => ({
    addNote: (H) => {
      ut({ type: "note", w: 180, h: 180, color: H, text: "" }), S(null);
    },
    addCard: (H, j, R, V) => {
      ut({ type: "card", w: 260, h: 150, text: H, category: j, cardStyle: R, color: V });
    },
    addText: () => {
      const H = ut({ type: "text", w: 220, h: 44, text: "" });
      S(H.id);
    },
    addShape: (H, j, R) => {
      ut({
        type: H,
        w: H === "ellipse" ? 220 : 200,
        h: H === "ellipse" ? 110 : 140,
        color: j,
        text: R ?? ""
      });
    },
    addArrow: () => {
      const H = f(), j = { id: T(), type: "arrow", x: H.x - 140, y: H.y, w: 280, h: 0 };
      p((R) => [...R, j]), b(/* @__PURE__ */ new Set([j.id])), h("select");
    },
    addImages: (H) => {
      const j = f();
      let R = j.y;
      const V = H.map((B) => {
        const _ = sn({ id: T(), type: "image", ...B, x: j.x - B.w / 2, y: R });
        if (!_) throw new Error("Invalid canvas image.");
        return R += B.h + 32, _;
      });
      p((B) => [...B, ...V]), n.current = [...n.current, ...V], b(new Set(V.map((B) => B.id))), S(null), h("select");
    },
    addImage: (H, j, R, V) => {
      ut({ type: "image", w: R, h: V, src: H, fileName: j });
    },
    addFileCard: (H, j, R) => {
      ut({ type: "rect", w: 260, h: 120, color: "purple", text: R, src: j, fileName: H });
    },
    updateShapeText: (H, j) => {
      p((R) => R.map((V) => V.id === H && !V.locked ? { ...V, text: j, html: void 0 } : V));
    },
    setSelectedStrokeWidth: g,
    // While a pen tool is active the "active colour" is the pen colour, so
    // hosts that drive the palette through the handle see the same thing the
    // user sees on the canvas. Other tools keep the note/shape colour.
    setActiveColor: (H) => {
      Rr(i.current) ? d(H) : m(H);
    },
    getActiveColor: () => Rr(i.current) ? s.current : a.current,
    setTool: h,
    /**
     * Noteful's pen button: the first tap picks the pen, the second opens its
     * settings. From a non-ink tool it switches to `draw` and opens the panel
     * in one call (never closes it), so the panel always has an ink tool.
     */
    togglePenSettings: () => {
      if (!Rr(i.current)) {
        h("draw"), $("settings");
        return;
      }
      $((H) => H === "settings" ? null : "settings");
    },
    undo: () => {
      const H = c.current.pop();
      H && (y.current.push(n.current), I(H), b(/* @__PURE__ */ new Set()), S(null), l(), X("실행 취소"));
    },
    redo: () => {
      const H = y.current.pop();
      H && (c.current.push(n.current), I(H), b(/* @__PURE__ */ new Set()), S(null), l(), X("다시 실행"));
    },
    copySelected: C.copySelected,
    pasteClipboard: C.pasteClipboard,
    deleteSelected: C.deleteSelected,
    duplicateSelected: C.duplicateSelected,
    rotateSelected: C.rotateSelected,
    group: C.group,
    ungroup: C.ungroup,
    reorderSelected: C.reorderSelected,
    addMindMapChild: L,
    addMindMapSibling: F,
    insertShapes: (H, j) => {
      var _;
      h("select");
      const R = C.insertShapesAtCentre(H, j == null ? void 0 : j.announcement);
      if (R.length === 0) return [];
      const V = (_ = e.current) == null ? void 0 : _.getBoundingClientRect(), B = Ha(R);
      return V && B && V.width > 0 && V.height > 0 && k((at) => {
        const Nt = kn(B, V.width, V.height, x, w);
        return Nt.z < at.z ? Nt : at;
      }), R.map((at) => at.id);
    },
    zoomBy: (H) => {
      k((j) => {
        var at;
        const R = (at = e.current) == null ? void 0 : at.getBoundingClientRect(), V = Math.min(w, Math.max(x, j.z * H));
        if (!R) return { ...j, z: V };
        const B = j.x + R.width / 2 / j.z, _ = j.y + R.height / 2 / j.z;
        return { x: B - R.width / 2 / V, y: _ - R.height / 2 / V, z: V };
      });
    },
    zoomTo: (H) => {
      k((j) => {
        var at;
        const R = (at = e.current) == null ? void 0 : at.getBoundingClientRect(), V = Math.min(w, Math.max(x, H));
        if (!R) return { ...j, z: V };
        const B = j.x + R.width / 2 / j.z, _ = j.y + R.height / 2 / j.z;
        return { x: B - R.width / 2 / V, y: _ - R.height / 2 / V, z: V };
      });
    },
    resetZoom: () => {
      k((H) => {
        var B;
        const j = (B = e.current) == null ? void 0 : B.getBoundingClientRect();
        if (!j) return { ...H, z: 1 };
        const R = H.x + j.width / 2 / H.z, V = H.y + j.height / 2 / H.z;
        return { x: R - j.width / 2, y: V - j.height / 2, z: 1 };
      });
    },
    zoomToFit: () => {
      var Y;
      const H = n.current, j = (Y = e.current) == null ? void 0 : Y.getBoundingClientRect();
      if (H.length === 0 || !j) return;
      let R = 1 / 0, V = 1 / 0, B = -1 / 0, _ = -1 / 0;
      for (const q of H) {
        const G = Ft(q);
        R = Math.min(R, G.minX), V = Math.min(V, G.minY), B = Math.max(B, G.maxX), _ = Math.max(_, G.maxY);
      }
      const at = 80, Nt = Math.min(w, Math.max(
        x,
        Math.min(j.width / (B - R + at * 2), j.height / (_ - V + at * 2))
      ));
      k({
        x: (R + B) / 2 - j.width / 2 / Nt,
        y: (V + _) / 2 - j.height / 2 / Nt,
        z: Nt
      });
    },
    listFrames: () => so(n.current),
    startPresentation: vt,
    stopPresentation: $t,
    isPresenting: yt,
    focusShape: (H) => {
      var _;
      const j = n.current.find((at) => at.id === H), R = (_ = e.current) == null ? void 0 : _.getBoundingClientRect();
      if (!j || !R) return;
      const V = Ft(j), B = kn(V, R.width, R.height, x, w);
      k({ ...B, z: Math.min(B.z, 1) });
    },
    autoLayout: () => Ru(n.current, p, () => X("자동 배치 완료")),
    exportSvg: kt,
    exportPng: () => On(kt),
    exportSvgForSelection: Mt,
    exportPngForSelection: () => On(Mt),
    applyRemoteChanges: ct,
    getSnapshot: () => ({ version: "canvas-v1", shapes: n.current, camera: o.current }),
    isInteracting: () => ((O == null ? void 0 : O.current.kind) ?? "none") !== "none" || !!(z != null && z.current) || ((it == null ? void 0 : it.current.length) ?? 0) > 0,
    loadSnapshot: (H) => Uu(H, {
      controlled: u,
      past: c,
      future: y,
      setLocalShapes: N,
      setCamera: k,
      selectNow: b,
      setEditingId: S
    })
  }), [
    ut,
    L,
    F,
    kt,
    Mt,
    p,
    T,
    v,
    w,
    x,
    l,
    h,
    C,
    b,
    k,
    S,
    N,
    g,
    I,
    X,
    f,
    u,
    $,
    vt,
    $t,
    yt,
    ct
  ]);
}
function Zu(t) {
  return t.altKey || !t.ctrlKey && !t.metaKey ? null : t.code === "KeyZ" ? t.shiftKey ? "redo" : "undo" : t.code === "KeyY" ? "redo" : null;
}
function Ju(t) {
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
function Qu(t) {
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
function td({
  containerRef: t,
  editorRef: e,
  shapesRef: n,
  selectedRef: r,
  editingIdRef: o,
  interactionRef: i,
  applyInteraction: a,
  toolRef: s,
  past: d,
  future: m,
  textualTypes: c,
  setIsSpaceDown: y,
  setEditingId: u,
  setShapes: v,
  setAnnouncement: x,
  commit: w,
  deleteSelection: h,
  selectNow: g,
  onDirty: l,
  onToolChange: p,
  viewActionsRef: b,
  createId: C,
  selectionActions: f,
  addMindMapChild: I,
  addMindMapSibling: N,
  presentingRef: k,
  presentationActionsRef: S
}) {
  const X = At(($, T) => {
    const L = r.current;
    L.size !== 0 && w((F) => F.map((O) => {
      var z;
      return L.has(O.id) && !O.locked ? {
        ...O,
        x: O.x + $,
        y: O.y + T,
        points: (z = O.points) == null ? void 0 : z.map(([it, vt]) => [it + $, vt + T])
      } : O;
    }));
  }, [w, r]);
  Ht(() => {
    const $ = (z) => {
      const it = z;
      return !!it && (it.tagName === "INPUT" || it.tagName === "TEXTAREA" || it.isContentEditable);
    }, T = (z) => z instanceof Element && !!z.closest("input, select, button, textarea, option, label, [data-canvas-control]"), L = (z) => {
      var H, j, R, V, B, _, at, Nt, Y, q, G, K, nt, Xt, ft, Ct, Yt, D, Z, rt, wt, Pt;
      const it = t.current, vt = document.activeElement, $t = z.target instanceof Node && !!(it != null && it.contains(z.target)), yt = !!it && (vt === it || it.contains(vt));
      if (!$t && !yt) return;
      if (k != null && k.current) {
        if (T(z.target) && (z.code === "Space" || z.key === "Enter") || z.key === "Tab" || z.ctrlKey || z.metaKey || z.altKey) return;
        const bt = Qu(z);
        if (bt) {
          z.preventDefault();
          const ht = S == null ? void 0 : S.current;
          bt === "next" ? (H = ht == null ? void 0 : ht.next) == null || H.call(ht) : bt === "previous" ? (j = ht == null ? void 0 : ht.previous) == null || j.call(ht) : bt === "first" ? (R = ht == null ? void 0 : ht.first) == null || R.call(ht) : bt === "last" ? (V = ht == null ? void 0 : ht.last) == null || V.call(ht) : (B = ht == null ? void 0 : ht.end) == null || B.call(ht);
        } else T(z.target) || z.preventDefault();
        return;
      }
      if (T(z.target)) return;
      if (z.code === "Space" && !$(z.target)) {
        y(!0), z.preventDefault();
        return;
      }
      if ($(z.target)) {
        if (z.key === "Escape")
          z.preventDefault(), u(null), (_ = e.current) == null || _.blur(), (at = t.current) == null || at.focus();
        else if ((z.key === "Delete" || z.key === "Backspace") && !o.current) {
          const bt = r.current;
          h(bt) && z.preventDefault();
        }
        return;
      }
      const ct = r.current, ut = Zu(z);
      if (ut) {
        if (z.preventDefault(), ut === "redo") {
          const bt = m.current.pop();
          bt && (d.current.push(n.current), v(bt), l(), x("다시 실행"));
        } else {
          const bt = d.current.pop();
          bt && (m.current.push(n.current), v(bt), l(), x("실행 취소"));
        }
        g(/* @__PURE__ */ new Set());
        return;
      }
      const kt = z.metaKey || z.ctrlKey;
      if (kt && z.key.toLowerCase() === "c") {
        z.preventDefault(), f.copySelected();
        return;
      }
      if (kt && z.key.toLowerCase() === "v") return;
      if (kt && z.key.toLowerCase() === "d") {
        z.preventDefault(), f.duplicateSelected();
        return;
      }
      if (kt && z.key.toLowerCase() === "g") {
        if (z.preventDefault(), z.shiftKey)
          ct.size > 0 && (w((bt) => bt.map((ht) => ct.has(ht.id) ? { ...ht, groupId: void 0 } : ht)), x("그룹 해제됨"));
        else if (ct.size > 1) {
          const bt = C("g");
          w((ht) => ht.map((jt) => ct.has(jt.id) ? { ...jt, groupId: bt } : jt)), x(`${ct.size}개 그룹화됨`);
        }
        return;
      }
      if (kt && z.shiftKey && z.code === "KeyL") {
        z.preventDefault(), ct.size > 0 && f.toggleLocked();
        return;
      }
      if (kt && z.key.toLowerCase() === "a") {
        z.preventDefault(), g(new Set(n.current.map((bt) => bt.id))), x(`전체 ${n.current.length}개 선택됨`);
        return;
      }
      if (z.key === "Delete" || z.key === "Backspace") {
        h(ct) && z.preventDefault();
        return;
      }
      if (z.altKey && !z.metaKey && !z.ctrlKey && (z.code === "ArrowRight" || z.code === "ArrowDown")) {
        if (z.repeat) {
          z.preventDefault();
          return;
        }
        if (z.code === "ArrowRight" ? I() : N()) {
          z.preventDefault();
          return;
        }
      }
      if (z.key.startsWith("Arrow")) {
        z.preventDefault();
        const bt = z.shiftKey ? 10 : 1;
        z.key === "ArrowLeft" && X(-bt, 0), z.key === "ArrowRight" && X(bt, 0), z.key === "ArrowUp" && X(0, -bt), z.key === "ArrowDown" && X(0, bt);
        return;
      }
      if (z.key === "Tab" && !o.current && n.current.length > 0) {
        z.preventDefault();
        const bt = ((Nt = n.current.find((It) => ct.has(It.id))) == null ? void 0 : Nt.id) ?? null, ht = Wu(n.current, bt, z.shiftKey ? -1 : 1);
        if (!ht) return;
        g(/* @__PURE__ */ new Set([ht])), (q = (Y = b == null ? void 0 : b.current) == null ? void 0 : Y.revealShape) == null || q.call(Y, ht);
        const jt = n.current.find((It) => It.id === ht);
        jt && x(`${jt.type} 선택됨: ${Xn(jt) || "내용 없음"}`);
        return;
      }
      if ((z.metaKey || z.ctrlKey) && !z.altKey && z.code === "KeyF") {
        z.preventDefault(), (K = (G = b == null ? void 0 : b.current) == null ? void 0 : G.openFind) == null || K.call(G);
        return;
      }
      if (z.altKey && !z.metaKey && !z.ctrlKey && z.code === "Digit1") {
        z.preventDefault(), (Xt = (nt = b == null ? void 0 : b.current) == null ? void 0 : nt.fitAll) == null || Xt.call(nt);
        return;
      }
      if (z.altKey && !z.metaKey && !z.ctrlKey && z.code === "Digit2") {
        z.preventDefault(), (Ct = (ft = b == null ? void 0 : b.current) == null ? void 0 : ft.fitSelection) == null || Ct.call(ft);
        return;
      }
      if (z.altKey && !z.metaKey && !z.ctrlKey && z.code === "Digit3") {
        z.preventDefault(), (D = (Yt = b == null ? void 0 : b.current) == null ? void 0 : Yt.zoomMax) == null || D.call(Yt);
        return;
      }
      if (!o.current && (z.code === "BracketRight" || z.code === "BracketLeft") && !z.metaKey && !z.ctrlKey && !z.altKey) {
        z.preventDefault(), (rt = (Z = b == null ? void 0 : b.current) == null ? void 0 : Z.smartZoom) == null || rt.call(Z, z.code === "BracketRight" ? 1 : -1);
        return;
      }
      if (z.key === "Enter" && ct.size === 1) {
        const bt = n.current.find((ht) => ct.has(ht.id));
        bt && !bt.locked && c.includes(bt.type) && (z.preventDefault(), u(bt.id));
        return;
      }
      if (z.key === "Escape") {
        if (i.current.kind === "connect") {
          z.preventDefault(), a({ kind: "none" });
          return;
        }
        if (o.current) {
          z.preventDefault(), u(null), (wt = e.current) == null || wt.blur(), (Pt = t.current) == null || Pt.focus(), p("select");
          return;
        }
        g(/* @__PURE__ */ new Set()), p("select");
        return;
      }
      const Mt = Ju(z);
      Mt && (z.preventDefault(), s.current = Mt, p(Mt));
    }, F = (z) => {
      const it = t.current;
      !it || !(document.activeElement === it || it.contains(document.activeElement)) || z.code === "Space" && y(!1);
    }, O = (z) => {
      const it = t.current;
      if (!it) return;
      const vt = document.activeElement, $t = vt === it || it.contains(vt), yt = z.target instanceof Node && it.contains(z.target);
      if (!$t && !yt || $(z.target) || $(vt) || T(z.target)) return;
      const ct = Yu(z.clipboardData);
      z.preventDefault(), f.pasteContent(ct).then((ut) => {
        ut || x("붙여넣을 내용이 없습니다");
      });
    };
    return window.addEventListener("keydown", L), window.addEventListener("keyup", F), document.addEventListener("paste", O), () => {
      window.removeEventListener("keydown", L), window.removeEventListener("keyup", F), document.removeEventListener("paste", O);
    };
  }, [
    I,
    N,
    w,
    t,
    C,
    h,
    o,
    e,
    m,
    X,
    l,
    p,
    d,
    g,
    r,
    x,
    u,
    y,
    v,
    f,
    n,
    c,
    s
  ]);
}
function _n(t) {
  return t.pointerType === "pen";
}
function ed() {
  return typeof navigator < "u" && navigator.maxTouchPoints > 0 ? !0 : typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(any-pointer: coarse)").matches;
}
function nd(t, e) {
  return e && _n(t);
}
function rd(t, e) {
  return !t || _n(e);
}
function en(t, e) {
  return [(t[0] - e.x) * e.z, (t[1] - e.y) * e.z];
}
function Ei(t, e, n, r, o, i) {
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
  const a = Math.max(n, 0.1), s = 0.05 / a, d = 4 / a;
  let m = t[t.length - 1];
  for (const c of e) {
    if (!m) {
      t.push(c), m = c;
      continue;
    }
    const y = c[0] - m[0], u = c[1] - m[1], v = Math.hypot(y, u);
    if (v < s) continue;
    const x = Math.max(1, Math.ceil(v / d)), w = Math.min(x, We.maxDrawPoints - t.length);
    if (w <= 0) return;
    for (let h = 1; h <= w; h++) {
      const g = [
        m[0] + y * (h / x),
        m[1] + u * (h / x)
      ];
      t.push(g);
    }
    m = t[t.length - 1];
  }
}
function od(t) {
  const e = (t.points ?? []).map(([s, d]) => [s, d]);
  if (e.length === 0) return t;
  let n = e[0][0], r = e[0][1], o = n, i = r;
  for (const [s, d] of e)
    n = Math.min(n, s), r = Math.min(r, d), o = Math.max(o, s), i = Math.max(i, d);
  const a = { ...t, points: e, x: n, y: r, w: o - n, h: i - r };
  return t.pressures && t.pressures.length === e.length ? a.pressures = [...t.pressures] : delete a.pressures, a;
}
function Ur(t, e, n) {
  if (e.type !== "draw") return;
  const r = e.points ?? [];
  if (r.length === 0) return;
  const o = e.strokeWidth ?? 3, i = e.drawMode ?? "pen", a = In(e);
  if (t.save(), t.globalAlpha = i === "highlighter" ? 0.35 : 1, t.fillStyle = a, r.length === 1 && e.inkStyle === void 0) {
    const [c, y] = en(r[0], n);
    t.beginPath(), t.arc(c, y, Math.max(ar(o, i) * n.z, 0.5), 0, Math.PI * 2), t.fill(), t.restore();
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
    t.beginPath(), t.arc(c, y, ar(o, i) * n.z, 0, Math.PI * 2), t.fill(), t.restore();
    return;
  }
  if (xa(e)) {
    const c = ga(r, e.pressures, o);
    if (c.length > 0) {
      t.beginPath();
      const [y, u] = en([c[0][0], c[0][1]], n);
      t.moveTo(y, u);
      for (let v = 1; v < c.length; v++) {
        const [x, w] = en([c[v][0], c[v][1]], n);
        t.lineTo(x, w);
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
      const [x, w] = c[v], [h, g] = c[v + 1];
      t.quadraticCurveTo(x, w, (x + h) / 2, (w + g) / 2);
    }
    const [y, u] = c[c.length - 1];
    t.lineTo(y, u), t.strokeStyle = a, t.lineWidth = ar(o, i) * 2 * n.z, t.lineCap = "round", t.lineJoin = "round", t.stroke(), t.restore();
    return;
  }
  const s = pa(r, o, i);
  if (s.length === 0) {
    t.restore();
    return;
  }
  t.beginPath();
  const [d, m] = en([s[0][0], s[0][1]], n);
  t.moveTo(d, m);
  for (let c = 1; c < s.length; c++) {
    const [y, u] = en([s[c][0], s[c][1]], n);
    t.lineTo(y, u);
  }
  t.closePath(), t.fill(), t.restore();
}
function id(t, e, n, r) {
  const o = Math.max(1, Math.min(2, r)), i = Math.max(1, Math.round(e * o)), a = Math.max(1, Math.round(n * o));
  return t.width !== i && (t.width = i), t.height !== a && (t.height = a), t.style.width = `${e}px`, t.style.height = `${n}px`, o;
}
function xr(t, e, n, r, o = 1, i = null, a = !1) {
  var m, c;
  if (!t) return;
  const s = a ? (m = t.getContext) == null ? void 0 : m.call(t, "2d", { desynchronized: !0 }) : (c = t.getContext) == null ? void 0 : c.call(t, "2d");
  if (!s) return;
  const d = Math.max(1, Math.min(2, o || 1));
  s.setTransform(1, 0, 0, 1, 0, 0), s.clearRect(0, 0, t.width, t.height), s.setTransform(d, 0, 0, d, 0, 0);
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
const ad = 400;
function sd({
  drawing: t,
  containerRef: e,
  editorRef: n,
  pointers: r,
  interactionRef: o,
  editingIdRef: i,
  cameraRef: a,
  shapesRef: s,
  selectedRef: d,
  toolRef: m,
  penModeRef: c,
  activeColorRef: y,
  drawColorRef: u,
  drawCustomColorRef: v,
  drawStrokeWidth: x,
  drawInkStyle: w,
  eraserSettings: h,
  fastPenInput: g,
  camera: l,
  shapes: p,
  selected: b,
  isSpaceDown: C,
  textualTypes: f,
  setShapes: I,
  setEditingId: N,
  applyInteraction: k,
  selectNow: S,
  beginHistory: X,
  cancelHistory: $,
  commit: T,
  onToolChange: L,
  expandToGroups: F,
  toPage: O,
  createId: z,
  liveStrokeCanvasRef: it,
  activeDrawRef: vt,
  pendingDrawsRef: $t,
  setIsPenMode: yt
}) {
  const ct = z, ut = gt(null), kt = (Y, q) => {
    var Xt;
    const G = ((Xt = e.current) == null ? void 0 : Xt.dataset.canvasActiveTool) === "text" ? "text" : m.current;
    if (G !== "note" && G !== "text") return;
    const K = O(Y, q);
    if (G === "text") {
      const ft = new Map(s.current.map((Yt) => [Yt.id, Yt])), Ct = [...s.current].reverse().find((Yt) => f.includes(Yt.type) && Mn(Yt, K.x, K.y, a.current.z, ft, s.current));
      if (Ct) {
        S(/* @__PURE__ */ new Set([Ct.id])), N(Ct.id), m.current = "select", L("select");
        return;
      }
    }
    const nt = G === "note" ? { id: ct(), type: "note", x: K.x - 90, y: K.y - 90, w: 180, h: 180, color: "yellow", text: "" } : { id: ct(), type: "text", x: K.x, y: K.y - 22, w: 220, h: 44, text: "" };
    T((ft) => [...ft, nt]), S(/* @__PURE__ */ new Set([nt.id])), N(nt.id), m.current = "select", L("select");
  };
  Ht(() => {
    const Y = (G) => {
      var K;
      c.current || G.target instanceof Element && G.target.closest('[role="textbox"], [data-canvas-inspector], [data-canvas-find], [data-canvas-minimap], [data-canvas-floating-bar]') || (K = e.current) != null && K.contains(G.target) && kt(G.clientX, G.clientY);
    }, q = (G) => {
      var K;
      c.current && (G.target instanceof Element && G.target.closest("[data-canvas-editor]") || (G.preventDefault(), (K = window.getSelection()) == null || K.removeAllRanges()));
    };
    return window.addEventListener("click", Y, !0), document.addEventListener("selectstart", q, !0), () => {
      window.removeEventListener("click", Y, !0), document.removeEventListener("selectstart", q, !0);
    };
  }, [e, c]);
  const Mt = () => {
    const [Y, q] = [...r.current.values()], G = a.current;
    k({
      kind: "pinch",
      startDist: Math.hypot(q.x - Y.x, q.y - Y.y) || 1,
      startZoom: G.z,
      startMidX: (Y.x + q.x) / 2,
      startMidY: (Y.y + q.y) / 2,
      camX: G.x,
      camY: G.y
    });
  };
  return { onPointerDown: (Y) => {
    var bt, ht, jt;
    let q = m.current;
    const G = Y.target instanceof Element ? Y.target : Y.currentTarget;
    if (_n(Y) && i.current !== null && G.closest("[data-canvas-editor]")) return;
    const K = O(Y.clientX, Y.clientY), nt = d.current;
    let Xt;
    if ((q === "select" || q === "lasso") && nt.size && !Y.shiftKey) {
      const It = p.filter((Rt) => nt.has(Rt.id)), ot = It.find((Rt) => Rt.type === "draw" && !Rt.locked), Ot = ot && wn(It), Lt = 8 / l.z;
      Ot && K.x >= Ot.minX - Lt && K.x <= Ot.maxX + Lt && K.y >= Ot.minY - Lt && K.y <= Ot.maxY + Lt && (Xt = ot);
    }
    const ft = Y.currentTarget.hasPointerCapture(Y.pointerId) || G.hasPointerCapture(Y.pointerId);
    if (!c.current && nd(Y, ft || ed()) && ($(), r.current.clear(), vt.current = null, xr(
      it.current,
      $t.current,
      null,
      a.current,
      window.devicePixelRatio || 1,
      null,
      g
    ), k({ kind: "none" }), !Xt && q !== "lasso" && q !== "draw" && q !== "highlighter" && q !== "eraser" && (q = "draw", m.current = "draw", L("draw")), yt(!0)), c.current && Y.pointerType === "touch") {
      if (Y.cancelable && Y.preventDefault(), o.current.kind !== "none") return;
      r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY });
      try {
        Y.currentTarget.setPointerCapture(Y.pointerId);
      } catch {
      }
      r.current.size === 2 && Mt();
      return;
    }
    if (!rd(c.current, Y)) {
      Y.cancelable && Y.preventDefault();
      return;
    }
    _n(Y) && o.current.kind === "drawing" && t.finish(), c.current && _n(Y) && (o.current.kind === "none" || o.current.kind === "pinch") && (r.current.clear(), k({ kind: "none" }));
    const Ct = Y.target instanceof Element ? Y.target : null, Yt = !!(Ct != null && Ct.closest("[data-canvas-editor]")) && i.current !== null;
    r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY });
    const D = o.current;
    if (D.kind === "drawing" && D.pointerId !== Y.pointerId) {
      r.current.delete(Y.pointerId);
      return;
    }
    !Yt && Y.cancelable && Y.preventDefault();
    const Z = Y.currentTarget;
    try {
      Z.setPointerCapture(Y.pointerId);
    } catch {
    }
    if (r.current.size === 2) {
      Mt();
      return;
    }
    if (r.current.size > 2) return;
    if (Y.button === 1 || C || q === "hand" || Y.button === 0 && q === "select" && Y.altKey) {
      k({ kind: "pan", startX: Y.clientX, startY: Y.clientY, camX: l.x, camY: l.y });
      return;
    }
    if (Y.button !== 0) return;
    if (Yt || (N(null), (bt = n.current) == null || bt.blur(), (ht = e.current) == null || ht.focus()), q === "draw" || q === "highlighter") {
      const It = new Map(p.map((Lt) => [Lt.id, Lt])), ot = [...p].reverse().find((Lt) => Lt.type === "note" && Mn(Lt, K.x, K.y, l.z, It, p)), Ot = {
        id: ct(),
        type: "draw",
        x: K.x,
        y: K.y,
        w: 0,
        h: 0,
        points: [[K.x, K.y]],
        color: u.current,
        ...v.current ? { strokeColor: v.current } : {},
        strokeWidth: x,
        inkStyle: w,
        drawMode: q === "highlighter" ? "highlighter" : "pen",
        ...ot ? { parentId: ot.id } : {},
        // Real stylus pressure shapes raw pen ink. Mouse, touch and the
        // highlighter keep an even width, as does smoothed ink.
        ...Y.pointerType === "pen" && Y.pressure > 0 && w === "raw" && q === "draw" ? { pressures: [Math.min(1, Y.pressure)] } : {}
      };
      t.start(Ot, Y);
      return;
    }
    if (q === "arrow" || q === "frame" || kc.includes(q)) {
      const It = q, ot = q === "arrow" ? { id: ct(), type: "arrow", x: K.x, y: K.y, w: 0, h: 0, color: y.current } : q === "frame" ? { id: ct(), type: "frame", x: K.x, y: K.y, w: 0, h: 0, text: "프레임" } : { id: ct(), type: It, x: K.x, y: K.y, w: 0, h: 0, color: y.current, text: "" };
      X(), I((Ot) => [...Ot, ot]), k({ kind: "creating", id: ot.id, startX: K.x, startY: K.y });
      return;
    }
    if (q === "note" || q === "text") {
      kt(Y.clientX, Y.clientY);
      return;
    }
    if (q === "eraser") {
      X();
      const It = h ?? yn, ot = go[It.size] ?? wa, Ot = { inkOnly: It.inkOnly, wholeStroke: It.wholeStroke };
      I((Lt) => al(Lt, K.x, K.y, ot, l.z, Ot)), k({ kind: "erasing", lastX: K.x, lastY: K.y, radius: ot, ...Ot });
      return;
    }
    if (q === "lasso" && !Xt) {
      ut.current = null, k({
        kind: "lasso",
        points: [{ x: K.x, y: K.y }],
        baseSelection: [...nt],
        additive: Y.shiftKey
      });
      return;
    }
    const rt = new Map(p.map((It) => [It.id, It])), wt = i.current ? p.find((It) => It.id === i.current) : void 0, Pt = Yt && wt ? wt : Xt ?? [...p].reverse().find((It) => Mn(It, K.x, K.y, l.z, rt, p));
    if (!Pt)
      ut.current = null;
    else {
      const It = Date.now(), ot = !Y.shiftKey && f.includes(Pt.type) && ((jt = ut.current) == null ? void 0 : jt.id) === Pt.id && It - ut.current.time < ad, Ot = ot && !Pt.locked ? Pt.id : void 0;
      ut.current = ot ? null : { id: Pt.id, time: It };
      const Lt = Y.shiftKey ? new Set(nt).add(Pt.id) : nt.has(Pt.id) ? nt : /* @__PURE__ */ new Set([Pt.id]), Rt = F(Lt);
      S(Rt);
      const te = /* @__PURE__ */ new Map(), Pe = new Set(p.filter((Tt) => !Tt.locked).map((Tt) => Tt.id));
      for (const Tt of p) {
        if (Tt.locked) continue;
        const le = Tt.parentId !== void 0 && Rt.has(Tt.parentId) && Pe.has(Tt.parentId);
        (Rt.has(Tt.id) || le) && te.set(Tt.id, Tt);
      }
      for (const Tt of p) {
        if (Tt.type !== "frame" || Tt.locked || !Rt.has(Tt.id)) continue;
        const le = Ft(Tt);
        for (const ee of p) {
          if (ee.id === Tt.id || ee.locked || te.has(ee.id)) continue;
          const oe = he(ee);
          oe.x >= le.minX && oe.x <= le.maxX && oe.y >= le.minY && oe.y <= le.maxY && te.set(ee.id, ee);
        }
      }
      if (te.size === 0) return;
      X(), k({ kind: "move", startX: K.x, startY: K.y, origin: te, editOnReleaseId: Ot });
      return;
    }
    Y.shiftKey || S(/* @__PURE__ */ new Set()), k({
      kind: "marquee",
      startX: K.x,
      startY: K.y,
      curX: K.x,
      curY: K.y,
      screenStartX: Y.clientX,
      screenStartY: Y.clientY
    });
  }, onResizeHandleDown: (Y, q, G) => {
    q.locked || (Y.stopPropagation(), r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY }), X(), k({ kind: "resize", id: q.id, handle: G, start: q }));
  }, onRotateHandleDown: (Y, q) => {
    if (Y.stopPropagation(), q.locked) return;
    r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY });
    const G = O(Y.clientX, Y.clientY), K = he(q);
    X(), k({
      kind: "rotate",
      id: q.id,
      startAngle: Math.atan2(G.y - K.y, G.x - K.x),
      startRotation: q.rotation ?? 0
    });
  }, onSelectionRotateHandleDown: (Y) => {
    Y.stopPropagation(), Y.cancelable && Y.preventDefault();
    const q = s.current, G = [...d.current].filter((Xt) => q.some((ft) => ft.id === Xt && !ft.locked)), K = Da(q, new Set(G));
    if (!K) return;
    r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY });
    try {
      Y.currentTarget.setPointerCapture(Y.pointerId);
    } catch {
    }
    const nt = O(Y.clientX, Y.clientY);
    X(), k({ kind: "rotate-selection", ids: G, pivot: K, startAngle: Math.atan2(nt.y - K.y, nt.x - K.x), start: q });
  }, onConnectHandleDown: (Y, q) => {
    Y.stopPropagation(), r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY });
    const G = O(Y.clientX, Y.clientY);
    k({ kind: "connect", fromId: q.id, toX: G.x, toY: G.y, hoverId: null });
  }, onBendHandleDown: (Y, q) => {
    Y.stopPropagation(), !q.locked && (r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY }), X(), k({ kind: "bend", id: q.id }));
  }, onOrthogonalSegmentHandleDown: (Y, q, G) => {
    Y.stopPropagation(), r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY }), !q.locked && (X(), k({ kind: "orthogonal-segment", id: q.id, segmentIndex: G }));
  }, onArrowEndpointDown: (Y, q, G) => {
    Y.stopPropagation(), !q.locked && (r.current.set(Y.pointerId, { x: Y.clientX, y: Y.clientY }), X(), k({ kind: "arrow-endpoint", id: q.id, endpoint: G, hoverId: null }));
  } };
}
function cd({
  pointers: t,
  interactionRef: e,
  cameraRef: n,
  toPage: r,
  shapesRef: o,
  setShapes: i,
  setEditingId: a,
  setEraserPos: s,
  setGuides: d,
  setAnnouncement: m,
  applyInteraction: c,
  selectNow: y,
  expandToGroups: u,
  endHistory: v,
  commit: x,
  onToolChange: w,
  createId: h,
  drawing: g
}) {
  const l = h;
  Ht(() => {
    const p = (b) => {
      var f, I;
      if (!t.current.delete(b.pointerId)) return;
      try {
        (I = (f = b.target) == null ? void 0 : f.releasePointerCapture) == null || I.call(f, b.pointerId);
      } catch {
      }
      const C = e.current;
      if (C.kind !== "none") {
        if (C.kind === "pinch") {
          t.current.size < 2 && c({ kind: "none" });
          return;
        }
        if (d([]), C.kind === "lasso") {
          if (b.type === "pointerup") {
            const N = r(b.clientX, b.clientY), k = C.points[C.points.length - 1], S = k && Math.hypot(N.x - k.x, N.y - k.y) > 1e-9 ? [...C.points, N] : C.points, X = S.length >= 3 ? o.current.filter((T) => !T.locked && Qc(he(T), S)).map((T) => T.id) : [], $ = C.additive ? C.baseSelection : [];
            y(u(/* @__PURE__ */ new Set([...$, ...X]))), m(X.length > 0 ? `${X.length}개 올가미 선택됨` : "올가미 안에 선택할 항목이 없습니다");
          }
          c({ kind: "none" });
          return;
        }
        if (C.kind === "erasing") {
          if (b.type === "pointerup") {
            const N = r(b.clientX, b.clientY);
            i((k) => xo(
              k,
              { x: C.lastX, y: C.lastY },
              N,
              C.radius,
              n.current.z,
              C
            ));
          }
          s(null), v(), c({ kind: "none" });
          return;
        }
        if (C.kind === "connect") {
          const k = o.current.find((O) => O.id === C.fromId);
          if (c({ kind: "none" }), !k) return;
          const S = { x: C.toX, y: C.toY }, X = he(k);
          if (!C.hoverId && Math.hypot(S.x - X.x, S.y - X.y) < 30) return;
          const $ = [];
          let T = C.hoverId, L = null;
          if (!T) {
            const O = yo(
              k,
              { x: S.x - Math.abs(k.w) / 2, y: S.y - Math.abs(k.h) / 2 },
              l()
            );
            $.push(O), L = O, T = O.id;
          }
          const F = kr(k.id, T, l());
          $.push(F), x((O) => [...O, ...$]), L ? (y(/* @__PURE__ */ new Set([L.id])), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (z) => {
            z();
          })(() => a(L.type === "image" ? null : L.id)), m("개체 생성 및 연결됨")) : (y(/* @__PURE__ */ new Set([F.id])), typeof requestAnimationFrame == "function" ? requestAnimationFrame(() => a(F.id)) : a(F.id), m("연결 생성됨"));
          return;
        }
        if (C.kind === "bend") {
          v(), c({ kind: "none" });
          return;
        }
        if (C.kind === "drawing") {
          g.finish(b);
          return;
        }
        if (C.kind === "creating") {
          i((N) => {
            const k = N.map(($) => {
              if ($.id !== C.id) return $;
              const T = Math.abs($.w) < 4 && Math.abs($.h) < 4 ? {
                ...$,
                w: $.type === "arrow" ? 200 : $.type === "frame" ? 480 : 180,
                h: $.type === "arrow" ? 0 : $.type === "frame" ? 320 : 120
              } : $;
              if (T.type === "arrow") return T;
              const L = Qt(T);
              return { ...T, x: L.minX, y: L.minY, w: L.maxX - L.minX, h: L.maxY - L.minY };
            }), S = k.findIndex(($) => $.id === C.id), X = k[S];
            if ((X == null ? void 0 : X.type) === "rect" && (Math.abs(N[S].w) >= 4 || Math.abs(N[S].h) >= 4)) {
              const $ = k.findIndex((T) => {
                if (T.type !== "draw" || T.parentId) return !1;
                const L = Qt(T);
                return L.minX >= X.x && L.maxX <= X.x + X.w && L.minY >= X.y && L.maxY <= X.y + X.h;
              });
              $ >= 0 && $ < S && (k.splice(S, 1), k.splice($, 0, X));
            }
            return k;
          }), v(), y(/* @__PURE__ */ new Set([C.id])), w("select"), c({ kind: "none" });
          return;
        }
        if ((C.kind === "move" || C.kind === "resize" || C.kind === "rotate" || C.kind === "rotate-selection" || C.kind === "orthogonal-segment" || C.kind === "arrow-endpoint") && v(), C.kind === "move" && C.editOnReleaseId && b.type === "pointerup") {
          const N = r(b.clientX, b.clientY);
          Math.hypot(N.x - C.startX, N.y - C.startY) * n.current.z <= ml && a(C.editOnReleaseId);
        }
        c({ kind: "none" });
      }
    };
    return window.addEventListener("pointerup", p), window.addEventListener("pointercancel", p), () => {
      window.removeEventListener("pointerup", p), window.removeEventListener("pointercancel", p);
    };
  }, [
    c,
    n,
    h,
    g,
    v,
    e,
    w,
    t,
    y,
    u,
    m,
    a,
    d,
    s,
    i,
    o,
    r,
    x
  ]);
}
function bo() {
  return typeof navigator > "u" ? !1 : /iPad|iPhone|iPod/.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
}
function co(t) {
  let e = [];
  if (!bo() && typeof t.getCoalescedEvents == "function")
    try {
      e = t.getCoalescedEvents();
    } catch {
    }
  return [...e, t].filter((n) => Number.isFinite(n.clientX) && Number.isFinite(n.clientY));
}
function ld({
  objectSnapEnabled: t,
  containerRef: e,
  pointers: n,
  interactionRef: r,
  cameraRef: o,
  shapesRef: i,
  setCamera: a,
  setShapes: s,
  setEraserPos: d,
  setGuides: m,
  applyInteraction: c,
  selectNow: y,
  expandToGroups: u,
  toPage: v,
  drawing: x
}) {
  Ht(() => {
    const w = (h) => {
      var b, C;
      if (!n.current.has(h.pointerId)) return;
      n.current.set(h.pointerId, { x: h.clientX, y: h.clientY });
      const g = r.current;
      if (g.kind === "none") return;
      const l = o.current;
      if (g.kind === "pinch") {
        if (n.current.size < 2) return;
        const [f, I] = [...n.current.values()], N = Math.hypot(I.x - f.x, I.y - f.y) || 1, k = (f.x + I.x) / 2, S = (f.y + I.y) / 2, X = (b = e.current) == null ? void 0 : b.getBoundingClientRect();
        if (!X) return;
        const $ = Math.min(pl, Math.max(hl, g.startZoom * (N / g.startDist))), T = g.camX + (g.startMidX - X.left) / g.startZoom, L = g.camY + (g.startMidY - X.top) / g.startZoom;
        a({ x: T - (k - X.left) / $, y: L - (S - X.top) / $, z: $ });
        return;
      }
      if (g.kind === "pan") {
        a({
          x: g.camX - (h.clientX - g.startX) / l.z,
          y: g.camY - (h.clientY - g.startY) / l.z,
          z: l.z
        });
        return;
      }
      const p = v(h.clientX, h.clientY);
      if (g.kind === "erasing") {
        const f = co(h).map((k) => v(k.clientX, k.clientY)), I = [{ x: g.lastX, y: g.lastY }, ...f];
        s((k) => {
          let S = k;
          for (let X = 1; X < I.length; X++)
            S = xo(S, I[X - 1], I[X], g.radius, l.z, g);
          return S;
        });
        const N = f.at(-1);
        N && (d(N), c({ ...g, lastX: N.x, lastY: N.y }));
        return;
      }
      if (g.kind === "connect") {
        const f = i.current, I = new Map(f.map((k) => [k.id, k])), N = [...f].reverse().find((k) => k.id !== g.fromId && hr.includes(k.type) && Mn(k, p.x, p.y, l.z, I, f));
        c({ ...g, toX: p.x, toY: p.y, hoverId: (N == null ? void 0 : N.id) ?? null });
        return;
      }
      if (g.kind === "bend") {
        const f = i.current, I = f.find((F) => F.id === g.id);
        if (!I) return;
        const N = ye(I, new Map(f.map((F) => [F.id, F])), f), k = N.end.x - N.start.x, S = N.end.y - N.start.y, X = Math.hypot(k, S) || 1, $ = (N.start.x + N.end.x) / 2, T = (N.start.y + N.end.y) / 2, L = (p.x - $) * (-S / X) + (p.y - T) * (k / X);
        s((F) => F.map((O) => O.id === g.id ? { ...O, bend: L } : O));
        return;
      }
      if (g.kind === "orthogonal-segment") {
        const f = i.current, I = f.find((L) => L.id === g.id);
        if (!I) return;
        const N = ye(I, new Map(f.map((L) => [L.id, L])), f), k = N.routing === "orthogonal" ? N.pathPoints : void 0;
        if (!k || k.length < 2) return;
        const S = k[g.segmentIndex], X = k[g.segmentIndex + 1];
        if (!S || !X) return;
        const $ = S.x === X.x ? p.x : p.y, T = zc(k, g.segmentIndex, $);
        s((L) => L.map((F) => F.id === g.id ? { ...F, routing: "orthogonal", orthogonalVariant: void 0, orthogonalWaypoints: T.slice(1, -1).map((O) => ({ x: O.x, y: O.y })) } : F));
        return;
      }
      if (g.kind === "arrow-endpoint") {
        const f = i.current, I = f.find((T) => T.id === g.id);
        if (!I) return;
        const N = new Map(f.map((T) => [T.id, T])), k = ye(I, N, f), S = g.endpoint === "start" ? k.end : k.start, X = [...f].reverse().find((T) => T.id !== I.id && hr.includes(T.type) && Mn(T, p.x, p.y, l.z, N, f)), $ = X ? an(X, S.x, S.y) : { x: p.x, y: p.y };
        c({ ...g, hoverId: (X == null ? void 0 : X.id) ?? null }), s((T) => T.map((L) => {
          if (L.id !== I.id) return L;
          const F = g.endpoint === "start" ? $ : S, O = g.endpoint === "end" ? $ : S;
          return {
            ...L,
            x: F.x,
            y: F.y,
            w: O.x - F.x,
            h: O.y - F.y,
            fromId: g.endpoint === "start" ? X == null ? void 0 : X.id : L.fromId,
            toId: g.endpoint === "end" ? X == null ? void 0 : X.id : L.toId
          };
        }));
        return;
      }
      if (g.kind === "marquee") {
        c({ ...g, curX: p.x, curY: p.y });
        const f = Math.min(g.startX, p.x), I = Math.max(g.startX, p.x), N = Math.min(g.startY, p.y), k = Math.max(g.startY, p.y), S = Math.min(g.screenStartX, h.clientX), X = Math.max(g.screenStartX, h.clientX), $ = Math.min(g.screenStartY, h.clientY), T = Math.max(g.screenStartY, h.clientY), L = /* @__PURE__ */ new Map();
        (C = e.current) == null || C.querySelectorAll("[data-canvas-shape-id]").forEach((O) => {
          const z = O.dataset.canvasShapeId;
          z && L.set(z, O.getBoundingClientRect());
        });
        const F = i.current.filter((O) => {
          if (O.locked) return !1;
          const z = L.get(O.id);
          if (z)
            return z.right >= S && z.left <= X && z.bottom >= $ && z.top <= T;
          const it = Ft(O);
          return it.maxX >= f && it.minX <= I && it.maxY >= N && it.minY <= k;
        }).map((O) => O.id);
        y(u(new Set(F)));
        return;
      }
      if (g.kind === "lasso") {
        const f = 2 / Math.max(l.z, 0.1);
        let I = g.points;
        for (const N of co(h)) {
          const k = v(N.clientX, N.clientY), S = I[I.length - 1];
          (!S || Math.hypot(k.x - S.x, k.y - S.y) >= f) && (I = [...I, k]);
        }
        I !== g.points && c({ ...g, points: I });
        return;
      }
      if (g.kind === "move") {
        let f = p.x - g.startX, I = p.y - g.startY;
        const N = g.origin;
        if (t) {
          const k = (() => {
            let $ = 1 / 0, T = 1 / 0, L = -1 / 0, F = -1 / 0;
            return N.forEach((O) => {
              const z = Ft({ ...O, x: O.x + f, y: O.y + I });
              $ = Math.min($, z.minX), T = Math.min(T, z.minY), L = Math.max(L, z.maxX), F = Math.max(F, z.maxY);
            }), { minX: $, minY: T, maxX: L, maxY: F };
          })(), S = i.current.filter(($) => !N.has($.id)), X = sl(k, S, l.z);
          f += X.dx, I += X.dy, m(X.guides);
        } else
          m([]);
        s((k) => k.map((S) => {
          var $;
          const X = N.get(S.id);
          return X ? {
            ...S,
            x: X.x + f,
            y: X.y + I,
            points: ($ = X.points) == null ? void 0 : $.map(([T, L]) => [T + f, L + I]),
            ...X.type === "arrow" && X.orthogonalWaypoints ? { orthogonalWaypoints: X.orthogonalWaypoints.map((T) => ({ x: T.x + f, y: T.y + I })) } : {}
          } : S;
        }));
        return;
      }
      if (g.kind === "drawing") {
        if (g.pointerId !== h.pointerId) return;
        x.move(h);
        return;
      }
      if (g.kind === "creating") {
        s((f) => f.map((I) => I.id === g.id ? { ...I, w: p.x - g.startX, h: p.y - g.startY } : I));
        return;
      }
      if (g.kind === "rotate") {
        const f = i.current.find((S) => S.id === g.id);
        if (!f) return;
        const I = he(f), N = Math.atan2(p.y - I.y, p.x - I.x);
        let k = g.startRotation + (N - g.startAngle);
        h.shiftKey && (k = Math.round(k / (Math.PI / 12)) * (Math.PI / 12)), s((S) => S.map((X) => X.id === g.id ? { ...X, rotation: k } : X));
        return;
      }
      if (g.kind === "rotate-selection") {
        const { pivot: f } = g;
        let I = Math.atan2(p.y - f.y, p.x - f.x) - g.startAngle;
        h.shiftKey && (I = Math.round(I / (Math.PI / 12)) * (Math.PI / 12));
        const N = new Set(g.ids), k = new Map(ao(g.start, N, I, f).filter((S, X) => S !== g.start[X]).map((S) => [S.id, S]));
        s((S) => S.map((X) => k.get(X.id) ?? X));
        return;
      }
      if (g.kind === "resize") {
        const { start: f, handle: I } = g, N = dr(f, p.x, p.y);
        s((k) => k.map((S) => {
          if (S.id !== f.id) return S;
          let { x: X, y: $, w: T, h: L } = f;
          if (I.includes("e") && (T = Math.max(20, N.x - f.x)), I.includes("s") && (L = Math.max(20, N.y - f.y)), I.includes("w")) {
            const F = f.x + f.w;
            X = Math.min(N.x, F - 20), T = F - X;
          }
          if (I.includes("n")) {
            const F = f.y + f.h;
            $ = Math.min(N.y, F - 20), L = F - $;
          }
          return { ...S, x: X, y: $, w: T, h: L, manualSize: S.type === "text" ? !0 : S.manualSize };
        }));
      }
    };
    return window.addEventListener("pointermove", w), () => {
      window.removeEventListener("pointermove", w);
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
function ud(t) {
  ld(t), cd(t);
}
const dd = Math.PI * 2;
function Hn(t, e) {
  return Math.hypot(t[0] - e[0], t[1] - e[1]);
}
function fd(t) {
  let e = 0;
  for (let n = 1; n < t.length; n++) e += Hn(t[n - 1], t[n]);
  return e;
}
function wo(t, e, n) {
  const r = n[0] - e[0], o = n[1] - e[1], i = r * r + o * o;
  if (i === 0) return Hn(t, e);
  const a = Math.max(0, Math.min(1, ((t[0] - e[0]) * r + (t[1] - e[1]) * o) / i));
  return Math.hypot(t[0] - (e[0] + a * r), t[1] - (e[1] + a * o));
}
function lo(t, e) {
  if (t.length < 3) return [...t];
  let n = 0, r = 0;
  for (let a = 1; a < t.length - 1; a++) {
    const s = wo(t[a], t[0], t[t.length - 1]);
    s > n && (n = s, r = a);
  }
  if (n <= e) return [t[0], t[t.length - 1]];
  const o = lo(t.slice(0, r + 1), e), i = lo(t.slice(r), e);
  return [...o.slice(0, -1), ...i];
}
function Ti(t, e) {
  let n = 0;
  for (const r of t) {
    let o = 1 / 0;
    for (let i = 0; i < e.length; i++)
      o = Math.min(o, wo(r, e[i], e[(i + 1) % e.length]));
    n += o;
  }
  return n / t.length;
}
function Gr(t, e) {
  const n = [];
  for (let r = 0; r < t.length; r++) {
    const o = t[r], i = t[(r + 1) % t.length], a = Math.max(1, Math.ceil(Hn(o, i) / e));
    for (let s = 0; s < a; s++) {
      const d = s / a;
      n.push([o[0] + (i[0] - o[0]) * d, o[1] + (i[1] - o[1]) * d]);
    }
  }
  return n.push([t[0][0], t[0][1]]), n;
}
function Li(t, e, n, r, o) {
  const i = [];
  for (let a = 0; a <= o; a++) {
    const s = a / o * dd;
    i.push([t + n * Math.cos(s), e + r * Math.sin(s)]);
  }
  return i;
}
function hd(t, e = 24) {
  const n = [];
  for (const N of t) {
    const k = n[n.length - 1];
    (!k || Hn(k, N) > 0.01) && n.push(N);
  }
  if (n.length < 2) return null;
  let r = 1 / 0, o = 1 / 0, i = -1 / 0, a = -1 / 0;
  for (const [N, k] of n)
    r = Math.min(r, N), o = Math.min(o, k), i = Math.max(i, N), a = Math.max(a, k);
  const s = i - r, d = a - o, m = Math.hypot(s, d);
  if (m < e) return null;
  const c = n[0], y = n[n.length - 1], u = fd(n), v = Hn(c, y);
  if (v >= m * 0.8 && Math.max(...n.map((k) => wo(k, c, y))) <= Math.max(3, v * 0.07) && u <= v * 1.15)
    return { kind: "line", points: [[c[0], c[1]], [y[0], y[1]]] };
  if (v > Math.max(m * 0.25, 12) || n.length < 8) return null;
  const x = (r + i) / 2, w = (o + a) / 2, h = Math.max(s / 2, 1), g = Math.max(d / 2, 1);
  let l = 0;
  for (const [N, k] of n) {
    const S = Math.hypot((N - x) / h, (k - w) / g);
    l += Math.abs(S - 1) * Math.min(h, g);
  }
  l /= n.length;
  const p = [...n.slice(0, -1), c], b = lo(p, m * 0.09).slice(0, -1), C = b.length, f = C >= 3 ? Ti(n, b) : 1 / 0, I = Math.max(2, m / 60);
  if (C >= 3 && C <= 6 && f < l * 0.8 && f <= m * 0.05) {
    if (C === 4) {
      const N = [[r, o], [i, o], [i, a], [r, a]];
      return Ti(n, N) <= m * 0.06 ? { kind: "rectangle", points: Gr(N, I) } : { kind: "rectangle", points: Gr(b, I) };
    }
    return { kind: C === 3 ? "triangle" : "polygon", points: Gr(b, I) };
  }
  if (l <= Math.min(h, g) * 0.18 + 2) {
    const N = Math.abs(h - g) <= Math.max(h, g) * 0.15, k = (h + g) / 2;
    return N ? { kind: "circle", points: Li(x, w, k, k, 72) } : { kind: "ellipse", points: Li(x, w, h, g, 72) };
  }
  return null;
}
const pd = 550, md = 6, xd = 28;
function gd(t) {
  const e = gt(t);
  e.current = t;
  const n = gt([]), r = gt([]), o = gt([]), i = gt(null), a = gt(null), s = gt(null), d = gt(null), m = ze(() => {
    const c = () => {
      d.current !== null && clearTimeout(d.current), d.current = null;
    }, y = () => {
      var I;
      d.current = null;
      const l = e.current, p = s.current, b = l.activeDrawRef.current;
      if (!l.holdToShape || !p || p.snapped || (b == null ? void 0 : b.id) !== p.shapeId || !b.points) return;
      x(), w();
      const C = Math.max(l.cameraRef.current.z, 0.1), f = hd(b.points, xd / C);
      if (f) {
        if (p.snapped = !0, o.current = [], b.pressures && b.pressures.length > 0) {
          const N = b.pressures.reduce((k, S) => k + S, 0) / b.pressures.length;
          b.pressures = f.points.map(() => N);
        }
        b.points = f.points, v(), (I = l.onShapeRecognized) == null || I.call(l, f.kind);
      }
    }, u = (l, p) => {
      const b = s.current;
      !e.current.holdToShape || !b || b.snapped || b.anchor && Math.hypot(l - b.anchor.x, p - b.anchor.y) <= md || (b.anchor = { x: l, y: p }, c(), d.current = setTimeout(y, pd));
    }, v = () => {
      const l = e.current;
      xr(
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
    }, w = () => {
      var f;
      const l = e.current, p = l.activeDrawRef.current, b = n.current.splice(0), C = r.current.splice(0);
      (p == null ? void 0 : p.id) === ((f = s.current) == null ? void 0 : f.shapeId) && (p != null && p.points) && Ei(
        p.points,
        b,
        l.cameraRef.current.z,
        p.type === "draw" ? p.inkStyle : void 0,
        p.pressures,
        C
      );
    }, h = () => {
      a.current = null;
      const l = e.current, p = l.pendingDrawsRef.current.filter((b) => !l.queuedDrawIdsRef.current.has(b.id));
      if (p.length !== 0) {
        for (const b of p) l.queuedDrawIdsRef.current.add(b.id);
        l.commitDrawBatch(p);
      }
    };
    return {
      start(l, p) {
        x(), n.current = [], r.current = [], o.current = [], c(), s.current = { shapeId: l.id, pointerId: p.pointerId, raw: !1, anchor: null, snapped: !1 }, e.current.activeDrawRef.current = l, e.current.applyInteraction({ kind: "drawing", id: l.id, pointerId: p.pointerId }), Number.isFinite(p.clientX) && Number.isFinite(p.clientY) && u(p.clientX, p.clientY), v();
      },
      move(l) {
        const p = e.current, b = s.current, C = p.activeDrawRef.current;
        if (!(!b || b.pointerId !== l.pointerId || (C == null ? void 0 : C.id) !== b.shapeId || !C.points || p.interactionRef.current.kind !== "drawing")) {
          if (l.type === "pointerrawupdate") {
            if (bo()) return;
            b.raw = !0;
          } else if (b.raw)
            return;
          if (!b.snapped) {
            if (l.shiftKey) {
              x(), n.current = [], r.current = [], o.current = [];
              const f = p.toPage(l.clientX, l.clientY);
              C.points = [C.points[0], [f.x, f.y]], C.pressures && (C.pressures = [C.pressures[0], C.pressures[C.pressures.length - 1]]), v();
              return;
            }
            o.current = [];
            for (const f of co(l)) {
              const I = p.toPage(f.clientX, f.clientY);
              n.current.push([I.x, I.y]), r.current.push(f.pointerType === "pen" && f.pressure > 0 ? f.pressure : Number.NaN);
            }
            if (p.fastPenInput && l.pointerType === "pen" && typeof l.getPredictedEvents == "function") {
              let f = [];
              try {
                f = l.getPredictedEvents();
              } catch {
                f = [];
              }
              const I = [];
              for (const N of f) {
                if (!Number.isFinite(N.clientX) || !Number.isFinite(N.clientY)) continue;
                if (Math.hypot(N.clientX - l.clientX, N.clientY - l.clientY) > 24) break;
                const k = p.toPage(N.clientX, N.clientY);
                if (I.push([k.x, k.y]), I.length >= 4) break;
              }
              o.current = I;
            }
            Number.isFinite(l.clientX) && Number.isFinite(l.clientY) && u(l.clientX, l.clientY), i.current === null && (i.current = requestAnimationFrame(() => {
              i.current = null, w(), v();
            }));
          }
        }
      },
      finish: (l, p = !1) => {
        const b = s.current;
        if (l && (b == null ? void 0 : b.pointerId) !== l.pointerId) return;
        const C = e.current;
        c(), x(), o.current = [], b != null && b.snapped && (n.current = []), b != null && b.snapped && (r.current = []), w();
        const f = C.activeDrawRef.current;
        if (b && (f == null ? void 0 : f.id) === b.shapeId && f.points) {
          if (!b.snapped && (l == null ? void 0 : l.type) === "pointerup" && Number.isFinite(l.clientX) && Number.isFinite(l.clientY)) {
            const I = C.toPage(l.clientX, l.clientY);
            Ei(
              f.points,
              [[I.x, I.y]],
              C.cameraRef.current.z,
              f.type === "draw" ? f.inkStyle : void 0,
              f.pressures,
              [Number.NaN]
            );
          }
          C.pendingDrawsRef.current.push(od(f)), C.activeDrawRef.current = null, C.pointers.current.delete(b.pointerId), C.interactionRef.current.kind === "drawing" && C.applyInteraction({ kind: "none" }), v();
        }
        s.current = null, p ? (a.current !== null && cancelAnimationFrame(a.current), h()) : a.current === null && (a.current = requestAnimationFrame(h));
      },
      cancel() {
        var b;
        c(), x(), n.current = [], r.current = [], o.current = [];
        const l = e.current, p = s.current;
        p && ((b = l.activeDrawRef.current) == null ? void 0 : b.id) === p.shapeId && (l.activeDrawRef.current = null, l.pointers.current.delete(p.pointerId), l.interactionRef.current.kind === "drawing" && l.applyInteraction({ kind: "none" }), v()), s.current = null;
      }
    };
  }, []);
  return Ht(() => {
    const c = t.containerRef.current, y = (w) => {
      w.target === c && e.current.pointers.current.has(w.pointerId) && !(c != null && c.hasPointerCapture(w.pointerId)) && m.finish(w);
    }, u = () => {
      m.finish(void 0, !0);
      const w = e.current;
      w.interactionRef.current.kind === "pinch" && w.applyInteraction({ kind: "none" }), w.interactionRef.current.kind === "none" && w.pointers.current.clear();
    }, v = () => {
      document.visibilityState === "hidden" && u();
    }, x = (w) => {
      w.key === "Escape" && s.current && w.target instanceof Node && (c != null && c.contains(w.target)) && (w.preventDefault(), m.cancel());
    };
    return window.addEventListener("pointerrawupdate", m.move), window.addEventListener("blur", u), window.addEventListener("keydown", x), document.addEventListener("visibilitychange", v), c == null || c.addEventListener("lostpointercapture", y), () => {
      window.removeEventListener("pointerrawupdate", m.move), window.removeEventListener("blur", u), window.removeEventListener("keydown", x), document.removeEventListener("visibilitychange", v), c == null || c.removeEventListener("lostpointercapture", y), i.current !== null && cancelAnimationFrame(i.current), a.current !== null && cancelAnimationFrame(a.current), d.current !== null && clearTimeout(d.current), d.current = null, i.current = null, a.current = null, n.current = [], s.current = null;
    };
  }, [m, t.containerRef]), m;
}
function vd({ containerRef: t, penModeRef: e, toolRef: n }) {
  Ht(() => {
    const r = t.current;
    if (!r) return;
    const o = r.ownerDocument, i = o.defaultView, a = /* @__PURE__ */ new Set(), s = (c) => {
      const y = Array.from(c.changedTouches), u = c.type !== "touchstart" && y.some((l) => a.has(l.identifier));
      if (c.type !== "touchstart")
        for (const l of y) a.delete(l.identifier);
      if (c.type === "touchcancel") return;
      const v = c.target instanceof Element ? c.target : null;
      if (v != null && v.closest("button, input, textarea, select, a, [data-canvas-inspector], [data-canvas-pen-palette]")) return;
      const x = n.current, w = x === "draw" || x === "highlighter" || x === "eraser", h = y.some((l) => l.touchType === "stylus"), g = c.type === "touchstart" && bo() && x !== "note" && x !== "text" && !(v != null && v.closest('[contenteditable="true"]')) && y.some((l) => {
        const p = l.radiusX || 0;
        return l.clientX - p < 10 || l.clientX + p > ((i == null ? void 0 : i.innerWidth) ?? 1 / 0) - 10;
      });
      if (!(!u && !e.current && !w && !h && !g)) {
        if (c.type === "touchstart")
          for (const l of y)
            Number.isFinite(l.identifier) && a.add(l.identifier);
        c.cancelable && c.preventDefault();
      }
    }, d = (c) => {
      const y = c.target instanceof Node && r.contains(c.target), u = o.activeElement && r.contains(o.activeElement);
      (y || u) && c.cancelable && c.preventDefault();
    }, m = { passive: !1, capture: !0 };
    for (const c of ["touchstart", "touchend", "touchcancel"])
      r.addEventListener(c, s, m);
    for (const c of ["gesturestart", "gesturechange", "gestureend"])
      o.addEventListener(c, d, m);
    return () => {
      for (const c of ["touchstart", "touchend", "touchcancel"])
        r.removeEventListener(c, s, !0);
      for (const c of ["gesturestart", "gesturechange", "gestureend"])
        o.removeEventListener(c, d, !0);
    };
  }, [t, e, n]);
}
const yd = {
  line: "직선",
  circle: "원",
  ellipse: "타원",
  triangle: "삼각형",
  rectangle: "사각형",
  polygon: "다각형"
};
function bd({
  containerRef: t,
  editorRef: e,
  pointers: n,
  interactionRef: r,
  editingIdRef: o,
  cameraRef: i,
  shapesRef: a,
  selectedRef: s,
  toolRef: d,
  penModeRef: m,
  activeColorRef: c,
  drawColorRef: y,
  drawCustomColorRef: u,
  drawStrokeWidth: v,
  drawInkStyle: x,
  eraserSettings: w,
  holdToShape: h = !1,
  fastPenInput: g = !1,
  objectSnapEnabled: l,
  camera: p,
  shapes: b,
  selected: C,
  isSpaceDown: f,
  textualTypes: I,
  setCamera: N,
  setShapes: k,
  setEditingId: S,
  setEraserPos: X,
  setGuides: $,
  setAnnouncement: T,
  applyInteraction: L,
  selectNow: F,
  beginHistory: O,
  endHistory: z,
  cancelHistory: it,
  commit: vt,
  onToolChange: $t,
  expandToGroups: yt,
  toPage: ct,
  createId: ut,
  liveStrokeCanvasRef: kt,
  activeDrawRef: Mt,
  pendingDrawsRef: H,
  queuedDrawIdsRef: j,
  commitDrawBatch: R,
  setIsPenMode: V
}) {
  vd({ containerRef: t, penModeRef: m, toolRef: d });
  const B = gd({
    containerRef: t,
    pointers: n,
    interactionRef: r,
    cameraRef: i,
    toPage: ct,
    applyInteraction: L,
    liveStrokeCanvasRef: kt,
    activeDrawRef: Mt,
    pendingDrawsRef: H,
    queuedDrawIdsRef: j,
    commitDrawBatch: R,
    holdToShape: h,
    fastPenInput: g,
    onShapeRecognized: (at) => T(`도형으로 바꿈: ${yd[at]}`)
  }), _ = sd({
    drawing: B,
    containerRef: t,
    editorRef: e,
    pointers: n,
    interactionRef: r,
    editingIdRef: o,
    cameraRef: i,
    shapesRef: a,
    selectedRef: s,
    toolRef: d,
    penModeRef: m,
    activeColorRef: c,
    drawColorRef: y,
    drawCustomColorRef: u,
    drawStrokeWidth: v,
    drawInkStyle: x,
    eraserSettings: w,
    fastPenInput: g,
    camera: p,
    shapes: b,
    selected: C,
    isSpaceDown: f,
    textualTypes: I,
    setShapes: k,
    setEditingId: S,
    applyInteraction: L,
    selectNow: F,
    beginHistory: O,
    cancelHistory: it,
    commit: vt,
    onToolChange: $t,
    expandToGroups: yt,
    toPage: ct,
    createId: ut,
    liveStrokeCanvasRef: kt,
    activeDrawRef: Mt,
    pendingDrawsRef: H,
    setIsPenMode: V
  });
  return ud({
    objectSnapEnabled: l,
    drawing: B,
    containerRef: t,
    pointers: n,
    interactionRef: r,
    cameraRef: i,
    shapesRef: a,
    setCamera: N,
    setShapes: k,
    setEditingId: S,
    setEraserPos: X,
    setGuides: $,
    setAnnouncement: T,
    applyInteraction: L,
    selectNow: F,
    endHistory: z,
    commit: vt,
    onToolChange: $t,
    expandToGroups: yt,
    toPage: ct,
    createId: ut
  }), _;
}
function wd(t) {
  qu(t);
  const e = ze(() => ({
    get current() {
      return t.toolRef.current === "highlighter" ? "draw" : t.toolRef.current;
    },
    set current(n) {
      t.toolRef.current = n;
    }
  }), [t.toolRef]);
  return td({ ...t, toolRef: e }), bd(t);
}
function kd({
  isDarkMode: t,
  tool: e,
  isSpaceDown: n,
  interaction: r,
  zoom: o
}) {
  const i = n || r.kind === "pan" ? "grabbing" : e === "hand" ? "grab" : e === "draw" || e === "lasso" ? "crosshair" : e === "eraser" ? "cell" : e === "select" ? "default" : "crosshair", a = t ? st.gridDark : st.gridLight, s = 40 * o;
  return { cursor: i, gridColor: a, gridSize: s, strokeColorOf: (m) => m.strokeColor ? In(m) : m.color ? Dt[m.color].border : t ? "var(--canvas-slate-200)" : st.ink };
}
const nn = { width: 180, height: 120 };
function Md({ shapes: t, camera: e, isDarkMode: n, viewSize: r, onCenter: o }) {
  const i = gt(null), a = gt(!1), s = (l) => {
    const p = Ft(l);
    return { x: p.minX, y: p.minY, width: p.maxX - p.minX, height: p.maxY - p.minY };
  }, d = t.length > 0 ? t.map(s).reduce((l, p) => ({
    x: Math.min(l.x, p.x),
    y: Math.min(l.y, p.y),
    width: Math.max(l.x + l.width, p.x + p.width) - Math.min(l.x, p.x),
    height: Math.max(l.y + l.height, p.y + p.height) - Math.min(l.y, p.y)
  })) : { x: 0, y: 0, width: 0, height: 0 }, m = {
    x: e.x,
    y: e.y,
    width: r.width / e.z,
    height: r.height / e.z
  }, c = Mc(d, m, nn), y = `translate(${c.origin.x} ${c.origin.y}) scale(${c.scale}) translate(${-c.world.x} ${-c.world.y})`, u = (l) => {
    const p = i.current;
    if (!p) return null;
    const b = p.getBoundingClientRect(), C = b.width > 0 ? nn.width / b.width : 1, f = b.height > 0 ? nn.height / b.height : 1;
    return c.toWorld({
      x: (l.clientX - b.left) * C,
      y: (l.clientY - b.top) * f
    });
  }, v = (l) => {
    l.stopPropagation(), l.preventDefault(), a.current = !0;
    try {
      l.currentTarget.setPointerCapture(l.pointerId);
    } catch {
    }
    const p = u(l);
    p && o(p);
  }, x = (l) => {
    if (!a.current) return;
    l.stopPropagation();
    const p = u(l);
    p && o(p);
  }, w = (l) => {
    l.stopPropagation(), a.current = !1;
  }, h = c.toMinimap(m);
  return /* @__PURE__ */ M(
    "div",
    {
      ref: i,
      "data-canvas-minimap": "true",
      role: "presentation",
      className: `absolute z-30 border rounded-lg overflow-hidden shadow-md cursor-crosshair ${n ? "bg-slate-900/90 border-slate-700" : "bg-white/90 border-slate-300"}`,
      style: { right: 12, bottom: 12, width: nn.width, height: nn.height },
      onPointerDown: v,
      onPointerMove: x,
      onPointerUp: w,
      onClick: (l) => l.stopPropagation(),
      children: /* @__PURE__ */ W("svg", { width: nn.width, height: nn.height, className: "block", children: [
        t.map((l) => {
          const p = s(l), b = c.toMinimap(p), C = l.color ? Dt[l.color] : void 0;
          if (l.type === "draw") {
            const I = mo(l), N = In(l);
            return /* @__PURE__ */ M(
              "path",
              {
                "data-canvas-minimap-shape": l.id,
                transform: y,
                d: I.d,
                opacity: I.opacity,
                fill: I.filled ? N : "none",
                stroke: N,
                strokeWidth: I.filled ? 0.6 : Math.max(0.8, I.width * c.scale),
                vectorEffect: "non-scaling-stroke",
                strokeLinejoin: "round",
                strokeLinecap: "round"
              },
              l.id
            );
          }
          const f = (C == null ? void 0 : C.bg) ?? st.marqueeFill;
          return /* @__PURE__ */ M(
            "rect",
            {
              "data-canvas-minimap-shape": l.id,
              x: b.x,
              y: b.y,
              width: Math.max(1.5, b.width),
              height: Math.max(1.5, b.height),
              fill: f,
              stroke: n ? "#475569" : "#94a3b8",
              strokeWidth: 0.5,
              rx: 1
            },
            l.id
          );
        }),
        /* @__PURE__ */ M(
          "rect",
          {
            "data-canvas-minimap-view": "true",
            x: h.x,
            y: h.y,
            width: Math.max(2, h.width),
            height: Math.max(2, h.height),
            fill: "none",
            stroke: st.blue,
            strokeWidth: 1.2
          }
        )
      ] })
    }
  );
}
const ge = 180, cn = 24, de = 24, Ke = 56;
function fe(t, e, n, r, o, i, a) {
  return { id: t, type: "frame", x: n, y: r, w: o, h: i, text: e, ...a ? { color: a } : {} };
}
function Be(t, e, n, r, o = "yellow", i = ge) {
  return { id: t, type: "note", x: n, y: r, w: i, h: i, color: o, text: e };
}
function Sd() {
  const t = de * 2 + ge * 3 + cn * 2, e = Ke + 64;
  return [
    fe("frame", "회의록", 0, 0, t, e + ge + de),
    { id: "title", type: "text", x: de, y: Ke, w: t - de * 2, h: 44, text: "회의 제목 · 날짜 · 참석자" },
    Be("agenda", "안건", de, e, "yellow"),
    Be("decisions", "결정", de + ge + cn, e, "green"),
    Be("actions", "할 일", de + (ge + cn) * 2, e, "blue")
  ];
}
function $d() {
  const t = ["월", "화", "수", "목", "금", "토", "일"], o = de * 2 + 160 * t.length + 16 * (t.length - 1), i = Ke + 48 + 12 + 160 + de, a = [fe("frame", "주간 계획", 0, 0, o, i)];
  return t.forEach((s, d) => {
    const m = de + d * 176;
    a.push({ id: `day-${d}`, type: "rect", x: m, y: Ke, w: 160, h: 48, color: d >= 5 ? "pink" : "grey", text: s }), a.push(Be(`plan-${d}`, "", m, Ke + 48 + 12, "yellow", 160));
  }), a;
}
function Cd() {
  const t = ge + de * 2 + 80, e = Ke + (ge + cn) * 2 + de + 40, n = 40, r = (t - ge) / 2;
  return [
    fe("todo", "할 일", 0, 0, t, e),
    fe("doing", "진행 중", t + n, 0, t, e),
    fe("done", "완료", (t + n) * 2, 0, t, e),
    Be("todo-1", "예: 자료 조사", r, Ke, "yellow"),
    Be("todo-2", "예: 초안 쓰기", r, Ke + ge + cn, "yellow")
  ];
}
function Id() {
  return [
    fe("strengths", "강점 (S)", 0, 0, 400, 320, "green"),
    fe("weaknesses", "약점 (W)", 424, 0, 400, 320, "red"),
    fe("opportunities", "기회 (O)", 0, 344, 400, 320, "blue"),
    fe("threats", "위협 (T)", 424, 344, 400, 320, "peach")
  ];
}
function Xd() {
  return [
    fe("keep", "Keep · 계속할 것", 0, 0, 360, 480, "green"),
    fe("problem", "Problem · 문제", 392, 0, 360, 480, "red"),
    fe("try", "Try · 시도할 것", 392 * 2, 0, 360, 480, "blue")
  ];
}
function zd() {
  const i = [
    ["idea-1", 320, -130],
    ["idea-2", 320, 130],
    ["idea-3", -320, -130],
    ["idea-4", -320, 130]
  ], a = [
    { id: "topic", type: "rect", x: -200 / 2, y: -80 / 2, w: 200, h: 80, color: "purple", text: "주제" }
  ];
  return i.forEach(([s, d, m], c) => {
    a.push(Be(s, `생각 ${c + 1}`, d - 140 / 2, m - 140 / 2, "yellow", 140)), a.push(kr("topic", s, `link-${c + 1}`));
  }), a;
}
const Od = [
  { id: "meeting", name: "회의록", description: "안건 · 결정 · 할 일 메모가 있는 회의 기록판", build: Sd },
  { id: "weekly", name: "주간 계획", description: "월요일부터 일요일까지 요일별 칸", build: $d },
  { id: "kanban", name: "칸반", description: "할 일 · 진행 중 · 완료 세 칸", build: Cd },
  { id: "swot", name: "SWOT", description: "강점 · 약점 · 기회 · 위협 2×2", build: Id },
  { id: "kpt", name: "회고 (KPT)", description: "Keep · Problem · Try 세 칸", build: Xd },
  { id: "mindmap", name: "마인드맵", description: "가운데 주제와 생각 네 개", build: zd }
], Nd = 50, Di = 5;
function _d(t, e = "yellow") {
  return t.replace(/\r\n?/g, `
`).split(`
`).map((r) => r.trim()).filter((r) => r.length > 0).slice(0, Nd).map((r, o) => Be(
    `line-${o}`,
    r,
    o % Di * (ge + cn),
    Math.floor(o / Di) * (ge + cn),
    e
  ));
}
const or = { minRows: 1, maxRows: 20, minCols: 1, maxCols: 10 }, Fi = 160, Oi = 48;
function _i(t, e, n) {
  return Number.isNaN(t) ? e : Math.min(n, Math.max(e, Math.round(t)));
}
function Ad(t, e) {
  const n = _i(t, or.minRows, or.maxRows), r = _i(e, or.minCols, or.maxCols), o = [];
  for (let i = 0; i < n; i += 1)
    for (let a = 0; a < r; a += 1)
      o.push({
        id: `cell-${i}-${a}`,
        type: "rect",
        x: a * Fi,
        y: i * Oi,
        w: Fi,
        h: Oi,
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
const Oe = 0.1, $e = 4, Ai = ["note", "card", "text", "rect", "ellipse", "triangle", "diamond", "hexagon", "star", "frame", "arrow"];
function ja(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function Wi(t, e, n) {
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
        return ja(r);
    }
  });
}
function Vr(t, e, n) {
  return t.map((r) => e.has(r.id) && r.type === "draw" && !r.locked ? { ...r, ...n } : r);
}
function Yd(t, e) {
  const n = Math.min(...t.map((s) => s.x)), r = Math.min(...t.map((s) => s.y)), o = Math.max(...t.map((s) => s.x + s.w)), i = Math.max(...t.map((s) => s.y + s.h)), a = Math.max(1, e.split(`
`).length);
  return { x: n, y: r, w: Math.max(120, o - n), h: Math.max(44, Math.min(i - r, a * 40)) };
}
function ir(t = "s") {
  return `${t}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}
const Wd = Ys(function({
  boardIdentity: e = "standalone",
  isDarkMode: n,
  tool: r,
  activeColor: o,
  defaultActiveColor: i,
  onActiveColorChange: a,
  drawStrokeWidth: s,
  onDrawStrokeWidthChange: d,
  onToolChange: m,
  onDirty: c,
  onZoomChange: y,
  onSelectionChange: u,
  shapes: v,
  onShapesChange: x,
  peerCursors: w,
  onLocalCursor: h,
  renderDiagram: g,
  onRecognizeHandwriting: l,
  onSaveSelectionImage: p,
  onPresentationChange: b,
  drawInkStyle: C,
  onDrawInkStyleChange: f,
  objectSnapEnabled: I,
  onObjectSnapEnabledChange: N,
  showGrid: k,
  onShowGridChange: S,
  showMinimap: X,
  onShowMinimapChange: $,
  fastPenInput: T,
  onFastPenInputChange: L,
  currentUserName: F
}, O) {
  var _o, Ao, Wo, Ho, Ko;
  const {
    drawInkStyle: z,
    objectSnapEnabled: it,
    showGrid: vt,
    minimapEnabled: $t,
    eraserSettings: yt,
    holdToShape: ct,
    fastPenInput: ut,
    selectInkStyle: kt,
    selectObjectSnap: Mt,
    selectMinimap: H,
    selectEraserSettings: j,
    selectHoldToShape: R,
    selectFastPenInput: V
  } = mu({
    drawInkStyle: C,
    onDrawInkStyleChange: f,
    objectSnapEnabled: I,
    onObjectSnapEnabledChange: N,
    showGrid: k,
    onShowGridChange: S,
    showMinimap: X,
    onShowMinimapChange: $,
    fastPenInput: T,
    onFastPenInputChange: L
  }), {
    containerRef: B,
    editorRef: _,
    setLocalShapes: at,
    controlled: Nt,
    shapes: Y,
    setShapes: q,
    camera: G,
    setCamera: K,
    cameraRef: nt,
    selected: Xt,
    selectedRef: ft,
    editingId: Ct,
    setEditingId: Yt,
    editingIdRef: D,
    interaction: Z,
    interactionRef: rt,
    applyInteraction: wt,
    isSpaceDown: Pt,
    setIsSpaceDown: bt,
    guides: ht,
    setGuides: jt,
    announcement: It,
    setAnnouncement: ot,
    showInspectorPalette: Ot,
    setShowInspectorPalette: Lt,
    eraserPos: Rt,
    setEraserPos: te,
    isPenMode: Pe,
    setIsPenMode: Tt,
    penModeRef: le,
    setActiveColor: ee,
    activeColorRef: oe,
    drawColor: be,
    setDrawColor: pe,
    drawColorRef: je,
    drawCustomColorRef: we,
    drawCustomColor: ln,
    setDrawCustomColor: Ee,
    drawStrokeWidth: ue,
    setDrawStrokeWidth: un,
    installedFontFamilies: Re,
    pointers: me,
    past: dn,
    future: P,
    selectNow: et,
    commit: pt,
    deleteSelection: ne,
    beginHistory: ke,
    endHistory: Te,
    cancelHistory: Ue,
    toPage: Bn,
    viewportCentre: J,
    expandToGroups: lt,
    toolRef: mt,
    shapesRef: Q,
    liveStrokeCanvasRef: Ut,
    activeDrawRef: re,
    pendingDrawsRef: xe,
    queuedDrawIdsRef: Ge,
    commitDrawBatch: zn,
    applyRemoteChanges: jn
  } = Mu({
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
    s === void 0 || Ve.current === s || (Ve.current = s, un(s));
  }, [s, un]);
  const qe = tt.useRef(d);
  qe.current = d, tt.useEffect(() => {
    var E;
    (E = qe.current) == null || E.call(qe, ue);
  }, [ue]);
  const Nn = tt.useRef(null), [Yn, Me] = tt.useState(null);
  tt.useEffect(() => {
    r !== "draw" && r !== "highlighter" && r !== "eraser" && r !== "lasso" && Me(null);
  }, [r]);
  const [fn, Et] = tt.useState(!1), [Gt, hn] = tt.useState(""), [pn, Sr] = tt.useState(-1), ko = tt.useRef(null), Pn = tt.useMemo(() => Au(Y, Gt), [Y, Gt]);
  tt.useEffect(() => {
    var E;
    fn && ((E = ko.current) == null || E.focus());
  }, [fn]);
  const Le = () => {
    var U;
    const E = (U = B.current) == null ? void 0 : U.getBoundingClientRect();
    return { width: (E == null ? void 0 : E.width) ?? 0, height: (E == null ? void 0 : E.height) ?? 0 };
  }, Mo = tt.useCallback((E, U) => {
    if (U.length === 0) return;
    const A = (E % U.length + U.length) % U.length;
    Sr(A);
    const dt = U[A];
    et(/* @__PURE__ */ new Set([dt]));
    const St = Q.current.find((Ln) => Ln.id === dt);
    if (!St) return;
    const { width: _t, height: Wt } = Le();
    if (_t <= 0 || Wt <= 0) return;
    const zt = Ft(St), Kt = Math.min(
      1,
      nt.current.z,
      Math.max(Oe, Math.min(_t / (zt.maxX - zt.minX + 160), Wt / (zt.maxY - zt.minY + 160)))
    );
    K(Br(
      { x: (zt.minX + zt.maxX) / 2, y: (zt.minY + zt.maxY) / 2 },
      _t,
      Wt,
      Kt
    )), ot(`${dt}로 이동`);
  }, [nt, et, ot, K, Q]), Ra = tt.useCallback((E) => {
    Mo(pn + E, Pn);
  }, [pn, Pn, Mo]), So = tt.useCallback(() => {
    var E;
    Et(!1), (E = B.current) == null || E.focus();
  }, [B]), $r = tt.useCallback(() => {
    const E = wn(Q.current), { width: U, height: A } = Le();
    !E || U <= 0 || A <= 0 || K(kn(E, U, A, Oe, $e));
  }, [K, Q]), Cr = tt.useCallback(() => {
    const E = ft.current, U = wn(Q.current.filter((St) => E.has(St.id))), { width: A, height: dt } = Le();
    !U || A <= 0 || dt <= 0 || K(kn(U, A, dt, Oe, $e));
  }, [ft, K, Q]), Ir = tt.useCallback(() => {
    const { width: E, height: U } = Le(), A = nt.current, dt = A.x + E / 2 / A.z, St = A.y + U / 2 / A.z;
    K({ x: dt - E / 2 / $e, y: St - U / 2 / $e, z: $e });
  }, [nt, K]), Ua = tt.useCallback((E) => {
    const U = ft.current, A = Q.current, { width: dt, height: St } = Le();
    if (A.length === 0 || dt <= 0 || St <= 0) return;
    const _t = kn(wn(A), dt, St, Oe, $e).z, Wt = wn(A.filter((Ln) => U.has(Ln.id))), zt = Wt ? kn(Wt, dt, St, Oe, $e).z : null, Kt = Sc(nt.current.z, _t, zt, E);
    Kt && (Kt === "all" ? $r() : Kt === "selection" ? Cr() : Ir());
  }, [nt, $r, Cr, ft, Q, Ir]), Ga = tt.useCallback((E) => {
    const U = Q.current.find((_t) => _t.id === E), { width: A, height: dt } = Le();
    if (!U || A <= 0 || dt <= 0) return;
    const St = Ft(U);
    _u(St, nt.current, A, dt) || K(Br(
      { x: (St.minX + St.maxX) / 2, y: (St.minY + St.maxY) / 2 },
      A,
      dt,
      nt.current.z
    ));
  }, [nt, K, Q]), Va = tt.useCallback((E) => {
    const { width: U, height: A } = Le();
    U <= 0 || A <= 0 || K(Br(E, U, A, nt.current.z));
  }, [nt, K]), $o = tt.useRef(void 0);
  $o.current = {
    openFind: () => {
      Sr(-1), Et(!0);
    },
    fitAll: $r,
    fitSelection: Cr,
    zoomMax: Ir,
    smartZoom: Ua,
    revealShape: Ga
  };
  const [qt, Co] = tt.useState(!1), [Rn, Io] = tt.useState(0), Ye = tt.useRef(!1), mn = tt.useRef(0), Ze = tt.useRef(null), ie = tt.useRef({
    frames: [],
    restoreCamera: { x: -400, y: -300, z: 1 }
  }), Se = tt.useRef(b);
  Se.current = b;
  const Xo = 72, xn = tt.useCallback((E) => {
    var dt;
    const U = Q.current.find((St) => St.id === E), A = (dt = B.current) == null ? void 0 : dt.getBoundingClientRect();
    !U || !A || A.width <= 0 || A.height <= Xo || K(Aa(Ft(U), A.width, A.height - Xo, Oe, $e, 24));
  }, [B, K, Q]), Je = tt.useCallback((E) => {
    const U = ie.current.frames;
    if (U.length === 0) return;
    const A = Math.max(0, Math.min(U.length - 1, E));
    mn.current = A, Io(A), xn(U[A].id), ot(`${A + 1} / ${U.length} ${U[A].name}`.trim());
  }, [xn, ot]), gn = tt.useCallback((E) => {
    Je(mn.current + E);
  }, [Je]), qa = tt.useCallback((E) => {
    var dt, St;
    const U = so(Q.current);
    if (U.length === 0) {
      ot("발표할 프레임이 없습니다");
      return;
    }
    let A = 0;
    if (E) {
      const _t = U.findIndex((Wt) => Wt.id === E);
      _t >= 0 && (A = _t);
    }
    if (Ye.current) {
      ie.current.frames = U, Je(A);
      return;
    }
    ie.current.frames = U, ie.current.restoreCamera = { ...nt.current }, et(/* @__PURE__ */ new Set()), Yt(null), Et(!1), Ye.current = !0, Co(!0), (dt = Se.current) == null || dt.call(Se, !0), Je(A), (St = B.current) == null || St.focus();
  }, [nt, B, Je, et, ot, Yt, Q]), En = tt.useCallback(() => {
    var E, U;
    Ye.current && (Ze.current = null, Ye.current = !1, Co(!1), K(ie.current.restoreCamera), (E = Se.current) == null || E.call(Se, !1), ot("발표를 끝냈습니다"), (U = B.current) == null || U.focus());
  }, [B, ot, K]);
  tt.useEffect(() => {
    var St;
    if (!Ye.current) return;
    const E = so(Y);
    if (E.length === 0) {
      En();
      return;
    }
    const U = (St = ie.current.frames[mn.current]) == null ? void 0 : St.id;
    ie.current.frames = E;
    const A = E.findIndex((_t) => _t.id === U), dt = A >= 0 ? A : Math.min(mn.current, E.length - 1);
    mn.current = dt, Io(dt), xn(E[dt].id);
  }, [xn, Y, En]), tt.useEffect(() => () => {
    var E;
    Ye.current && (Ye.current = !1, (E = Se.current) == null || E.call(Se, !1));
  }, []);
  const Za = tt.useCallback(() => Ye.current, []), zo = tt.useRef(void 0);
  zo.current = {
    next: () => gn(1),
    previous: () => gn(-1),
    first: () => Je(0),
    last: () => Je(ie.current.frames.length - 1),
    end: En
  }, tt.useEffect(() => {
    if (!qt) return;
    const E = () => {
      const dt = ie.current.frames[mn.current];
      dt && xn(dt.id);
    }, U = B.current, A = typeof ResizeObserver < "u" && U ? new ResizeObserver(E) : null;
    return A && U && A.observe(U), window.addEventListener("resize", E), document.addEventListener("fullscreenchange", E), () => {
      A == null || A.disconnect(), window.removeEventListener("resize", E), document.removeEventListener("fullscreenchange", E);
    };
  }, [B, xn, qt]);
  const Un = tt.useRef(/* @__PURE__ */ new Set()), Ja = tt.useCallback((E) => {
    if (E.pointerType === "touch") {
      if (Un.current.add(E.pointerId), Un.current.size > 1) {
        Ze.current = null;
        return;
      }
      Ze.current = { pointerId: E.pointerId, startX: E.clientX, startY: E.clientY };
      try {
        E.currentTarget.setPointerCapture(E.pointerId);
      } catch {
      }
    }
  }, []), Qa = tt.useCallback((E) => {
    Un.current.delete(E.pointerId);
    const U = Ze.current;
    if (!U || U.pointerId !== E.pointerId) return;
    Ze.current = null;
    const A = E.clientX - U.startX, dt = E.clientY - U.startY;
    Math.abs(A) > 60 && Math.abs(A) > Math.abs(dt) && gn(A < 0 ? 1 : -1);
  }, [gn]), ts = tt.useCallback((E) => {
    var U;
    Un.current.delete(E.pointerId), ((U = Ze.current) == null ? void 0 : U.pointerId) === E.pointerId && (Ze.current = null);
  }, []);
  ve(() => {
    const E = Ut.current, U = B.current;
    if (!E || !U) return;
    const A = () => {
      const St = id(E, U.clientWidth, U.clientHeight, window.devicePixelRatio || 1), _t = new Set(Y.map((Wt) => Wt.id));
      xe.current = xe.current.filter((Wt) => !_t.has(Wt.id));
      for (const Wt of _t) Ge.current.delete(Wt);
      xr(E, xe.current, re.current, nt.current, St, null, ut);
    };
    if (A(), typeof ResizeObserver > "u")
      return window.addEventListener("resize", A), () => window.removeEventListener("resize", A);
    const dt = new ResizeObserver(A);
    return dt.observe(U), window.addEventListener("resize", A), () => {
      dt.disconnect(), window.removeEventListener("resize", A);
    };
  }, [re, G, nt, B, Ut, xe, Ge, Y, ut]);
  const Xr = Bu({
    containerRef: B,
    shapesRef: Q,
    clipboardRef: Nn,
    selectedRef: ft,
    commit: pt,
    deleteSelection: ne,
    selectNow: et,
    setAnnouncement: ot,
    createId: ir,
    viewportCentre: J
  }), {
    inspectorSelection: Gn,
    inspectorShape: Tn,
    hoveredShapeId: es,
    onContainerPointerMove: ns,
    onContainerPointerLeave: rs
  } = Su({
    containerRef: B,
    camera: G,
    interactionRef: rt,
    toolRef: mt,
    pointers: me,
    shapesRef: Q,
    setCamera: K,
    minZoom: Oe,
    maxZoom: $e,
    shapes: Y,
    selected: Xt,
    editingId: Ct,
    textualTypes: Ai,
    onZoomChange: y,
    onSelectionChange: u,
    onLocalCursor: h,
    toPage: Bn
  }), [No, zr] = tt.useState(!1);
  tt.useEffect(() => {
    Tn || zr(!1);
  }, [Tn]);
  const Nr = tt.useCallback((E) => {
    const U = new Set(ft.current);
    U.size !== 0 && pt((A) => Wi(A, U, E));
  }, [pt, ft]), os = tt.useCallback((E) => {
    un(E), Nr(E);
  }, [Nr]), is = tt.useCallback((E) => {
    pe(E);
    const U = new Set(
      Q.current.filter((A) => A.type === "draw" && ft.current.has(A.id)).map((A) => A.id)
    );
    U.size > 0 && pt((A) => Vr(A, U, { color: E, strokeColor: void 0 }));
  }, [pt, ft, pe, Q]), as = tt.useCallback((E) => {
    Ee(E);
    const U = new Set(
      Q.current.filter((A) => A.type === "draw" && ft.current.has(A.id)).map((A) => A.id)
    );
    U.size > 0 && pt((A) => Vr(A, U, { strokeColor: E }));
  }, [pt, ft, Ee, Q]), [Yr, Yo] = tt.useState(!1), ss = tt.useCallback(async () => {
    if (!l || Yr) return;
    const E = new Set(Q.current.filter((A) => A.type === "draw" && !A.locked && ft.current.has(A.id)).map((A) => A.id));
    if (E.size === 0) return;
    const U = Q.current.filter((A) => E.has(A.id));
    Yo(!0), ot("손글씨 인식 중…");
    try {
      const A = await On(() => ur(Q.current, E, !1));
      if (!A) {
        ot("손글씨 이미지를 만들지 못했습니다");
        return;
      }
      const dt = (await l(A)).trim();
      if (!dt) {
        ot("인식된 글자가 없습니다");
        return;
      }
      const St = { id: ir(), type: "text", ...Yd(U, dt), text: dt };
      pt((_t) => [..._t.filter((Wt) => !E.has(Wt.id)), St]), et(/* @__PURE__ */ new Set([St.id])), ot("글자로 변환됨");
    } catch {
      ot("손글씨를 인식하지 못했습니다");
    } finally {
      Yo(!1);
    }
  }, [pt, l, Yr, et, ft, ot, Q]), [Pr, Po] = tt.useState(!1), cs = tt.useCallback(async () => {
    if (!p || Pr) return;
    const E = new Set(ft.current);
    if (E.size !== 0) {
      Po(!0), ot("이미지 만드는 중…");
      try {
        const U = await On(() => ur(Q.current, E, !1));
        if (!U) {
          ot("이미지를 만들지 못했습니다");
          return;
        }
        await p(U), ot("이미지로 저장했습니다");
      } catch {
        ot("이미지를 저장하지 못했습니다");
      } finally {
        Po(!1);
      }
    }
  }, [p, Pr, ft, ot, Q]), ls = typeof navigator < "u" && typeof ((_o = navigator.clipboard) == null ? void 0 : _o.write) == "function" && typeof ClipboardItem < "u", us = tt.useCallback(() => {
    const E = new Set(ft.current);
    if (E.size === 0) return;
    const U = On(() => ur(Q.current, E, !1)).then((A) => {
      if (!A) throw new Error("No image");
      return A;
    });
    ot("이미지 복사 중…"), navigator.clipboard.write([new ClipboardItem({ "image/png": U })]).then(() => ot("이미지를 클립보드에 복사했습니다")).catch(() => ot("이미지를 복사하지 못했습니다"));
  }, [ft, ot, Q]), Vn = tt.useCallback((E, U) => {
    const A = ft.current;
    if (A.size !== 1) return !1;
    const dt = [...A][0], St = Q.current.find((zt) => zt.id === dt);
    if (!St || St.locked || !wr(St.type)) return !1;
    const _t = E(Q.current, St, ir);
    return pt((zt) => [...zt, ..._t.additions]), et(/* @__PURE__ */ new Set([_t.nodeId])), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (zt) => {
      zt();
    })(() => Yt(_t.nodeId)), ot(U), !0;
  }, [pt, et, ft, ot, Yt, Q]), Eo = tt.useCallback(() => Vn(eu, "하위 가지 추가됨"), [Vn]), To = tt.useCallback(() => Vn(nu, "같은 단계 추가됨"), [Vn]), {
    onPointerDown: ds,
    onResizeHandleDown: fs,
    onRotateHandleDown: hs,
    onSelectionRotateHandleDown: ps,
    onConnectHandleDown: ms,
    onBendHandleDown: xs,
    onOrthogonalSegmentHandleDown: gs,
    onArrowEndpointDown: vs
  } = wd({
    ref: O,
    containerRef: B,
    viewActionsRef: $o,
    editorRef: _,
    pointers: me,
    interactionRef: rt,
    cameraRef: nt,
    shapesRef: Q,
    toolRef: mt,
    penModeRef: le,
    activeColorRef: oe,
    drawColorRef: je,
    drawCustomColorRef: we,
    setDrawColor: pe,
    setActiveColor: ee,
    drawStrokeWidth: ue,
    drawInkStyle: z,
    eraserSettings: yt,
    holdToShape: ct,
    fastPenInput: ut,
    objectSnapEnabled: it,
    setSelectedStrokeWidth: Nr,
    camera: G,
    shapes: Y,
    selected: Xt,
    isSpaceDown: Pt,
    setCamera: K,
    setShapes: q,
    setEditingId: Yt,
    setEraserPos: te,
    setGuides: jt,
    setAnnouncement: ot,
    applyInteraction: wt,
    selectNow: et,
    selectionActions: Xr,
    past: dn,
    future: P,
    beginHistory: ke,
    endHistory: Te,
    cancelHistory: Ue,
    commit: pt,
    deleteSelection: ne,
    onDirty: c,
    onToolChange: m,
    controlled: Nt,
    isDarkMode: n,
    minZoom: Oe,
    maxZoom: $e,
    textualTypes: Ai,
    selectedRef: ft,
    editingIdRef: D,
    setIsSpaceDown: bt,
    viewportCentre: J,
    setLocalShapes: at,
    expandToGroups: lt,
    toPage: Bn,
    createId: ir,
    addMindMapChild: Eo,
    addMindMapSibling: To,
    setPenPanel: Me,
    liveStrokeCanvasRef: Ut,
    activeDrawRef: re,
    pendingDrawsRef: xe,
    queuedDrawIdsRef: Ge,
    commitDrawBatch: zn,
    setIsPenMode: Tt,
    presentingRef: Ye,
    presentationActionsRef: zo,
    startPresentation: qa,
    stopPresentation: En,
    isPresenting: Za,
    applyRemoteChanges: jn
  }), { cursor: ys, gridColor: bs, gridSize: Lo, strokeColorOf: ws } = kd({
    isDarkMode: n,
    tool: r === "highlighter" ? "draw" : r,
    isSpaceDown: Pt,
    interaction: Z,
    zoom: G.z
  }), Er = (E) => {
    const U = ft.current, A = D.current, dt = new Set(U);
    if (A && dt.add(A), dt.size === 0) return;
    const St = "strokeWidth" in E, _t = Object.keys(E).every((zt) => zt === "color" || zt === "fillColor" || zt === "strokeColor" || zt === "strokeWidth");
    if (Gn.length > 0 && Gn.every((zt) => zt.type === "draw") && _t) {
      const zt = "color" in E ? E.color : void 0, Kt = "strokeWidth" in E ? E.strokeWidth : void 0;
      pt((Ln) => Vr(Ln, dt, {
        ...zt !== void 0 ? { color: zt } : {},
        ...Kt !== void 0 ? { strokeWidth: Kt } : {},
        // An explicit `strokeColor: undefined` clears the wheel colour.
        ..."strokeColor" in E ? { strokeColor: E.strokeColor } : {}
      }));
      return;
    }
    if (St) {
      const zt = E.strokeWidth;
      if (zt !== void 0 && Object.keys(E).length === 1) {
        pt((Kt) => Wi(Kt, dt, zt));
        return;
      }
    }
    pt((zt) => zt.map((Kt) => {
      if (!dt.has(Kt.id) || Kt.locked) return Kt;
      if (!St) return { ...Kt, ...E };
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
          return ja(Kt);
      }
    }));
  }, {
    commitEditorHtml: ks,
    applyFormat: Ms,
    applyList: Ss,
    onEditorKeyDown: $s,
    applyCustomFontFamily: Cs
  } = hu({
    editorRef: _,
    editingId: Ct,
    setShapes: q,
    setAnnouncement: ot,
    onDirty: c,
    patchSelected: Er
  }), { renderEditor: Is, renderShapeBody: Xs } = du({
    camera: G,
    editingId: Ct,
    isDarkMode: n,
    editorRef: _,
    commitEditorHtml: ks,
    onEditorKeyDown: $s,
    setShapes: q,
    onDirty: c,
    renderDiagram: g
  }), Do = Z.kind === "marquee" ? Z : null, Fo = Z.kind === "lasso" ? Z : null, zs = tt.useCallback(() => {
    var E;
    me.current.clear(), re.current = null, wt({ kind: "none" }), xr(
      Ut.current,
      xe.current,
      null,
      nt.current,
      window.devicePixelRatio || 1,
      null,
      ut
    ), Tt(!1), m("select"), (E = B.current) == null || E.focus();
  }, [
    re,
    wt,
    nt,
    B,
    ut,
    Ut,
    m,
    xe,
    me,
    Tt
  ]), { shapeById: Oo, visiblePaintOrder: Tr } = fu({
    containerRef: B,
    shapesRef: Q,
    shapes: Y,
    camera: G,
    selected: Xt,
    editingId: Ct,
    boardIdentity: e
  });
  return /* @__PURE__ */ W(
    "div",
    {
      ref: B,
      onPointerDown: qt ? Ja : ds,
      onPointerUp: qt ? Qa : void 0,
      onPointerCancel: qt ? ts : void 0,
      "data-canvas-presenting": qt ? "true" : void 0,
      onPointerMove: qt ? void 0 : ns,
      onPointerLeave: qt ? void 0 : rs,
      role: "application",
      "data-canvas-board-id": e,
      "data-canvas-active-tool": r,
      "data-canvas-pen-mode": Pe ? "true" : "false",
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
        cursor: ys,
        background: n ? st.canvasDark : st.canvasLight,
        backgroundImage: vt ? `radial-gradient(${bs} 1px, transparent 1px)` : "none",
        backgroundSize: `${Lo}px ${Lo}px`,
        backgroundPosition: `${-G.x * G.z}px ${-G.y * G.z}px`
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
            children: It
          }
        ),
        /* @__PURE__ */ W("div", { className: "absolute inset-0", style: { isolation: "isolate", zIndex: 0 }, children: [
          /* @__PURE__ */ M(
            dl,
            {
              visiblePaintOrder: Tr,
              selected: Xt,
              shapeById: Oo,
              allShapes: Q.current,
              camera: G,
              interaction: Z,
              eraserPos: Rt,
              eraserRadius: go[yt.size],
              guides: it ? ht : [],
              marquee: Do,
              lasso: Fo,
              strokeColorOf: ws
            }
          ),
          /* @__PURE__ */ M("canvas", { style: { zIndex: Tr.length + 1 }, ref: Ut, "aria-hidden": "true", "data-canvas-live-strokes": "true", className: "absolute inset-0 w-full h-full pointer-events-none" }, ut ? "desync" : "sync"),
          /* @__PURE__ */ M(
            El,
            {
              visiblePaintOrder: Tr,
              selected: Xt,
              editingId: Ct,
              camera: G,
              shapeById: Oo,
              allShapes: Q.current,
              peerCursors: w,
              hoveredShapeId: es,
              selectingArea: !!(Do || Fo),
              dotsEnabled: r === "select" && Z.kind === "none",
              isDarkMode: n,
              renderEditor: Is,
              renderShapeBody: Xs,
              setEditingId: Yt,
              onBendHandleDown: xs,
              onOrthogonalSegmentHandleDown: gs,
              onResizeHandleDown: fs,
              onRotateHandleDown: hs,
              onSelectionRotateHandleDown: ps,
              onConnectHandleDown: ms,
              onArrowEndpointDown: vs
            }
          )
        ] }),
        !qt && Tn && (No || !!Ct) && (r === "select" || r === "lasso") && /* @__PURE__ */ M(
          Hl,
          {
            shape: Tn,
            selection: Gn,
            selectionActions: Xr,
            shapes: Y,
            camera: G,
            canvasSize: { width: ((Ao = B.current) == null ? void 0 : Ao.clientWidth) ?? 380, height: ((Wo = B.current) == null ? void 0 : Wo.clientHeight) ?? 190 },
            isDarkMode: n,
            editing: !!Ct,
            showPalette: Ot,
            installedFontFamilies: Re,
            setShowPalette: Lt,
            setActiveColor: ee,
            patchSelected: Er,
            applyFormat: Ms,
            applyList: Ss,
            applyCustomFontFamily: Cs,
            onClose: () => zr(!1)
          }
        ),
        !qt && Tn && !No && !Ct && Z.kind === "none" && (r === "select" || r === "lasso") && /* @__PURE__ */ M(
          cu,
          {
            selection: Gn,
            selectionActions: Xr,
            onConvertInk: l ? ss : void 0,
            convertingInk: Yr,
            onSaveImage: p ? cs : void 0,
            savingImage: Pr,
            onCopyImage: ls ? us : void 0,
            addMindMapChild: Eo,
            addMindMapSibling: To,
            currentUserName: F,
            camera: G,
            canvasSize: { width: ((Ho = B.current) == null ? void 0 : Ho.clientWidth) ?? 380, height: ((Ko = B.current) == null ? void 0 : Ko.clientHeight) ?? 190 },
            isDarkMode: n,
            setActiveColor: ee,
            patchSelected: Er,
            onOpenInspector: () => zr(!0)
          }
        ),
        !qt && Pe && /* @__PURE__ */ M(lu, { isDarkMode: n, onExit: zs }),
        !qt && /* @__PURE__ */ M(
          Vl,
          {
            tool: r,
            activeColor: be,
            customColor: ln,
            onSelectCustomColor: as,
            drawStrokeWidth: ue,
            drawInkStyle: z,
            objectSnapEnabled: it,
            onSelectInkStyle: kt,
            onSelectObjectSnap: Mt,
            openPanel: Yn,
            onOpenPanelChange: Me,
            isDarkMode: n,
            onSelectColor: is,
            onSelectStrokeWidth: os,
            onSelectTool: m,
            eraserSettings: yt,
            onSelectEraserSettings: j,
            holdToShape: ct,
            onSelectHoldToShape: R,
            fastPenInput: ut,
            onSelectFastPenInput: V
          }
        ),
        fn && !qt && /* @__PURE__ */ W(
          "div",
          {
            "data-canvas-find": "true",
            className: `absolute z-40 top-3 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 rounded-xl border shadow-lg backdrop-blur-sm ${n ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-300 text-slate-800"}`,
            onPointerDown: (E) => E.stopPropagation(),
            onClick: (E) => E.stopPropagation(),
            children: [
              /* @__PURE__ */ M(
                "input",
                {
                  ref: ko,
                  "data-canvas-find-input": "true",
                  type: "text",
                  value: Gt,
                  onChange: (E) => {
                    hn(E.target.value), Sr(-1);
                  },
                  onKeyDown: (E) => {
                    E.key === "Enter" ? (E.preventDefault(), Ra(E.shiftKey ? -1 : 1)) : E.key === "Escape" && (E.preventDefault(), So());
                  },
                  placeholder: "찾기",
                  "aria-label": "캔버스에서 찾기",
                  className: `w-56 bg-transparent outline-none text-sm ${n ? "placeholder-slate-500" : "placeholder-slate-400"}`
                }
              ),
              /* @__PURE__ */ M("span", { "data-canvas-find-count": "true", className: "text-xs opacity-60 tabular-nums min-w-8 text-center", children: Pn.length === 0 ? "0/0" : `${Math.min(pn + 1, Pn.length)}/${Pn.length}` }),
              /* @__PURE__ */ M(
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
        !qt && /* @__PURE__ */ W("div", { className: "absolute z-30 right-3 bottom-3 flex flex-col items-end gap-1.5", children: [
          $t && Y.length > 0 && /* @__PURE__ */ M(
            Md,
            {
              shapes: Y,
              camera: G,
              isDarkMode: n,
              onCenter: Va,
              viewSize: Le()
            }
          ),
          /* @__PURE__ */ M(
            "button",
            {
              type: "button",
              "data-canvas-minimap-toggle": "true",
              onClick: () => H(!$t),
              "aria-pressed": $t,
              title: "미니맵 켜기/끄기",
              className: `h-6 px-2 rounded-md text-[10px] font-semibold border shadow-sm ${n ? "bg-slate-900/90 border-slate-700 text-slate-300 hover:bg-slate-800" : "bg-white/90 border-slate-300 text-slate-600 hover:bg-slate-50"} ${$t ? "" : "opacity-60"}`,
              children: "미니맵"
            }
          )
        ] }),
        qt && ie.current.frames.length > 0 && /* @__PURE__ */ W(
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
                { label: "이전 프레임", title: "이전 (← · PageUp · Shift+Space)", Icon: pc, off: Rn === 0, run: () => gn(-1) },
                { label: "다음 프레임", title: "다음 (→ · Space · PageDown)", Icon: mc, off: Rn === ie.current.frames.length - 1, run: () => gn(1) }
              ].map(({ label: E, title: U, Icon: A, off: dt, run: St }, _t) => {
                var Wt;
                return /* @__PURE__ */ W(tt.Fragment, { children: [
                  _t === 1 && /* @__PURE__ */ W("span", { className: "px-1 text-sm font-semibold tabular-nums whitespace-nowrap", style: { overflow: "hidden", textOverflow: "ellipsis", maxWidth: "40vw" }, children: [
                    Rn + 1,
                    " / ",
                    ie.current.frames.length,
                    /* @__PURE__ */ W("span", { className: "opacity-70", children: [
                      " ",
                      ((Wt = ie.current.frames[Rn]) == null ? void 0 : Wt.name) ?? ""
                    ] })
                  ] }),
                  /* @__PURE__ */ M(
                    "button",
                    {
                      type: "button",
                      "aria-label": E,
                      title: U,
                      "aria-disabled": dt,
                      className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${n ? "hover:bg-slate-800" : "hover:bg-slate-100"}`,
                      style: dt ? { opacity: 0.35 } : void 0,
                      onClick: () => {
                        dt || St();
                      },
                      children: /* @__PURE__ */ M(A, { className: "w-4 h-4" })
                    }
                  )
                ] }, E);
              }),
              /* @__PURE__ */ M(
                "button",
                {
                  type: "button",
                  "aria-label": "발표 끝내기",
                  title: "끝내기 (Esc)",
                  className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${n ? "hover:bg-slate-800" : "hover:bg-slate-100"}`,
                  onClick: En,
                  children: /* @__PURE__ */ M(uo, { className: "w-4 h-4" })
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
  Dt as CANVAS_COLORS,
  vr as CANVAS_COLOR_KEYS,
  Ie as CANVAS_FONTS,
  Od as CANVAS_TEMPLATES,
  Wd as InfiniteCanvas,
  Nd as MAX_NOTES_FROM_LINES,
  kc as SHAPE_TOOLS,
  or as TABLE_LIMITS,
  lr as applyCanvasChanges,
  Vr as applySelectedDrawStyle,
  Wi as applySelectedStrokeWidth,
  Dd as diagramTemplate,
  Fd as diffCanvasShapes,
  Ll as getInspectorGroups,
  Yd as inkTextBox,
  vo as isDiagramShape,
  bu as isEmptyCanvasChanges,
  _d as notesFromLines,
  Ad as tableShapes
};
