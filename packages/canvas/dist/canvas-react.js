import { jsxs as U, Fragment as Dt, jsx as I } from "react/jsx-runtime";
import J, { useRef as ft, useState as gt, useLayoutEffect as le, useEffect as Tt, useMemo as ue, useCallback as Yt, useImperativeHandle as Ja, forwardRef as Qa } from "react";
import { Minus as ts, Plus as es, ChevronDown as ns, AlignLeft as di, AlignCenter as hi, AlignRight as fi, List as rs, ListOrdered as os, Bold as is, Italic as as, Underline as ss, Group as mi, Ungroup as cs, Clipboard as ls, Copy as Cr, Lock as pi, Trash2 as xi, ChevronsUp as us, ArrowUp as gi, ArrowDown as vi, ChevronsDown as ds, ClipboardPaste as hs, RotateCcw as fs, RotateCw as yi, Undo2 as ms, GripVertical as ps, PenTool as xs, Highlighter as gs, Eraser as vs, Lasso as ys, Settings2 as bs, AlignCenterVertical as bi, AlignStartVertical as ws, AlignEndVertical as ks, AlignStartHorizontal as Ms, AlignCenterHorizontal as Ss, AlignEndHorizontal as $s, AlignHorizontalSpaceAround as Is, AlignVerticalSpaceAround as Cs, LockOpen as go, MoreHorizontal as vo, Workflow as Xs, Rows as Ys, ScanText as zs, ImageDown as Ns, ClipboardCopy as Ps, MousePointer2 as Es, ChevronLeft as Ts, ChevronRight as Ls, X as Ds } from "lucide-react";
import { j as wi, k as _n, q as _r, a as St, v as Fs, d as se, s as Os, b as An, h as Ws, n as _s, e as Me, p as As, C as Hs, S as Ks, m as Bs, o as js } from "./navigation-DrxHxKIc.js";
const Rs = '.invoicex-canvas{position:relative;width:100%;height:100%;min-height:240px;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;outline:none;--canvas-slate-50: #f8fafc;--canvas-slate-100: #f1f5f9;--canvas-slate-200: #e2e8f0;--canvas-slate-300: #cbd5e1;--canvas-slate-400: #94a3b8;--canvas-slate-500: #64748b;--canvas-slate-600: #475569;--canvas-slate-700: #334155;--canvas-slate-800: #1e293b;--canvas-slate-900: #0f172a;--canvas-slate-950: #020617;--canvas-blue-50: #eff6ff;--canvas-blue-500: #3b82f6;--canvas-blue-600: #2563eb;--canvas-white: #fff;--canvas-slate-900-95: rgba(15,23,42,.95);--canvas-slate-900-90: rgba(15,23,42,.9);--canvas-slate-950-60: rgba(2,6,23,.6);--canvas-slate-950-70: rgba(2,6,23,.7);--canvas-white-95: rgba(255,255,255,.95);--canvas-white-90: rgba(255,255,255,.9);--canvas-white-10: rgba(255,255,255,.1);--canvas-blue-600-60: rgba(37,99,235,.6);--canvas-rose-500: #f43f5e;--canvas-rose-500-10: rgba(244,63,94,.1);--canvas-grid-dark: rgba(148,163,184,.16);--canvas-grid-light: rgba(100,116,139,.18);--canvas-shadow-sm: 0 1px 2px rgba(15,23,42,.12);--canvas-shadow-md: 0 4px 6px -1px rgba(15,23,42,.15);--canvas-shadow-lg: 0 10px 15px -3px rgba(15,23,42,.2);--canvas-shadow-xl: 0 20px 25px -5px rgba(15,23,42,.2), 0 8px 10px -6px rgba(15,23,42,.1)}.invoicex-canvas,.invoicex-canvas *,.invoicex-canvas *:before,.invoicex-canvas *:after{box-sizing:border-box}.invoicex-canvas *{-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}.invoicex-canvas input,.invoicex-canvas textarea,.invoicex-canvas [contenteditable=true],.invoicex-canvas [contenteditable=true] *{-webkit-user-select:text;user-select:text}.invoicex-canvas a{-webkit-touch-callout:initial}.invoicex-canvas .absolute{position:absolute}.invoicex-canvas .relative{position:relative}.invoicex-canvas .inset-0{top:0;right:0;bottom:0;left:0}.invoicex-canvas .top-0{top:0}.invoicex-canvas .top-4{top:1rem}.invoicex-canvas .left-0{left:0}.invoicex-canvas .left-1\\/2{left:50%}.invoicex-canvas .right-0{right:0}.invoicex-canvas .right-4{right:1rem}.invoicex-canvas .bottom-0{bottom:0}.invoicex-canvas .bottom-4{bottom:1rem}.invoicex-canvas .right-safe-4{right:max(1rem,env(safe-area-inset-right))}.invoicex-canvas .bottom-safe-4{bottom:max(1rem,env(safe-area-inset-bottom))}.invoicex-canvas .w-full{width:100%}.invoicex-canvas .h-full{height:100%}.invoicex-canvas .w-px{width:1px}.invoicex-canvas .h-px{height:1px}.invoicex-canvas .w-5{width:1.25rem}.invoicex-canvas .h-5{height:1.25rem}.invoicex-canvas .w-6{width:1.5rem}.invoicex-canvas .w-7{width:1.75rem}.invoicex-canvas .min-h-11{min-height:2.75rem}.invoicex-canvas .w-24{width:6rem}.invoicex-canvas .flex{display:flex}.invoicex-canvas .inline-flex{display:inline-flex}.invoicex-canvas .flex-1{flex:1 1 0%}.invoicex-canvas .flex-col{flex-direction:column}.invoicex-canvas .flex-wrap{flex-wrap:wrap}.invoicex-canvas .items-center{align-items:center}.invoicex-canvas .justify-center{justify-content:center}.invoicex-canvas .gap-0\\.5{gap:.125rem}.invoicex-canvas .gap-1{gap:.25rem}.invoicex-canvas .gap-1\\.5{gap:.375rem}.invoicex-canvas .gap-2{gap:.5rem}.invoicex-canvas .block{display:block}.invoicex-canvas .hidden{display:none}.invoicex-canvas .p-1{padding:.25rem}.invoicex-canvas .p-0\\.5{padding:.125rem}.invoicex-canvas .p-2{padding:.5rem}.invoicex-canvas .p-3{padding:.75rem}.invoicex-canvas .p-4{padding:1rem}.invoicex-canvas .px-1{padding-left:.25rem;padding-right:.25rem}.invoicex-canvas .px-1\\.5{padding-left:.375rem;padding-right:.375rem}.invoicex-canvas .px-2{padding-left:.5rem;padding-right:.5rem}.invoicex-canvas .px-3{padding-left:.75rem;padding-right:.75rem}.invoicex-canvas .px-3\\.5{padding-left:.875rem;padding-right:.875rem}.invoicex-canvas .py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.invoicex-canvas .py-1{padding-top:.25rem;padding-bottom:.25rem}.invoicex-canvas .py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.invoicex-canvas .py-2{padding-top:.5rem;padding-bottom:.5rem}.invoicex-canvas .pt-1\\.5{padding-top:.375rem}.invoicex-canvas .pt-2{padding-top:.5rem}.invoicex-canvas .pl-2{padding-left:.5rem}.invoicex-canvas .pr-2{padding-right:.5rem}.invoicex-canvas .pr-7{padding-right:1.75rem}.invoicex-canvas .mt-1{margin-top:.25rem}.invoicex-canvas .mb-2{margin-bottom:.5rem}.invoicex-canvas .mr-1{margin-right:.25rem}.invoicex-canvas .right-1\\.5{right:.375rem}.invoicex-canvas .top-10{top:2.5rem}.invoicex-canvas .overflow-hidden{overflow:hidden}.invoicex-canvas .overflow-visible{overflow:visible}.invoicex-canvas .overflow-x-auto{overflow-x:auto}.invoicex-canvas .whitespace-nowrap{white-space:nowrap}.invoicex-canvas .whitespace-pre-wrap{white-space:pre-wrap}.invoicex-canvas .break-words{overflow-wrap:break-word}.invoicex-canvas .touch-none{touch-action:none}.invoicex-canvas .select-none{user-select:none;-webkit-user-select:none}.invoicex-canvas .pointer-events-none{pointer-events:none}.invoicex-canvas .cursor-pointer{cursor:pointer}.invoicex-canvas .origin-top-left{transform-origin:top left}.invoicex-canvas .-translate-x-1\\/2{transform:translate(-50%)}.invoicex-canvas .object-contain{object-fit:contain}.invoicex-canvas .outline-none{outline:none}.invoicex-canvas .opacity-0{opacity:0}.invoicex-canvas .opacity-40{opacity:.4}.invoicex-canvas .opacity-70{opacity:.7}.invoicex-canvas .opacity-60{opacity:.6}.invoicex-canvas .font-medium{font-weight:500}.invoicex-canvas .font-semibold{font-weight:600}.invoicex-canvas .font-bold{font-weight:700}.invoicex-canvas .uppercase{text-transform:uppercase}.invoicex-canvas .tracking-widest{letter-spacing:.1em}.invoicex-canvas .tracking-wide{letter-spacing:.025em}.invoicex-canvas .text-center{text-align:center}.invoicex-canvas .tabular-nums{font-variant-numeric:tabular-nums}.invoicex-canvas .underline{text-decoration:underline}.invoicex-canvas .italic{font-style:italic}.invoicex-canvas .text-white{color:var(--canvas-white)}.invoicex-canvas .text-slate-100{color:var(--canvas-slate-100)}.invoicex-canvas .text-slate-200{color:var(--canvas-slate-200)}.invoicex-canvas .text-slate-300{color:var(--canvas-slate-300)}.invoicex-canvas .text-slate-400{color:var(--canvas-slate-400)}.invoicex-canvas .text-slate-500{color:var(--canvas-slate-500)}.invoicex-canvas .text-slate-700{color:var(--canvas-slate-700)}.invoicex-canvas .text-slate-800{color:var(--canvas-slate-800)}.invoicex-canvas .text-slate-900{color:var(--canvas-slate-900)}.invoicex-canvas .text-xs{font-size:.75rem;line-height:1rem}.invoicex-canvas .text-sm{font-size:.875rem;line-height:1.25rem}.invoicex-canvas .text-base{font-size:1rem;line-height:1.5rem}.invoicex-canvas .text-\\[10px\\]{font-size:10px;line-height:1.1}.invoicex-canvas .text-\\[11px\\]{font-size:11px;line-height:1.25rem}.invoicex-canvas .bg-white{background-color:var(--canvas-white)}.invoicex-canvas .bg-transparent{background-color:transparent}.invoicex-canvas .bg-blue-600{background-color:var(--canvas-blue-600)}.invoicex-canvas .bg-blue-500{background-color:var(--canvas-blue-500)}.invoicex-canvas .bg-blue-50{background-color:var(--canvas-blue-50)}.invoicex-canvas .bg-slate-50{background-color:var(--canvas-slate-50)}.invoicex-canvas .bg-slate-900\\/95{background-color:var(--canvas-slate-900-95)}.invoicex-canvas .bg-slate-900\\/90{background-color:var(--canvas-slate-900-90)}.invoicex-canvas .bg-slate-950\\/60{background-color:var(--canvas-slate-950-60)}.invoicex-canvas .bg-slate-950\\/70{background-color:var(--canvas-slate-950-70)}.invoicex-canvas .bg-white\\/95{background-color:var(--canvas-white-95)}.invoicex-canvas .bg-white\\/90{background-color:var(--canvas-white-90)}.invoicex-canvas .bg-slate-200{background-color:var(--canvas-slate-200)}.invoicex-canvas .bg-slate-700{background-color:var(--canvas-slate-700)}.invoicex-canvas .bg-slate-800{background-color:var(--canvas-slate-800)}.invoicex-canvas .bg-slate-900{background-color:var(--canvas-slate-900)}.invoicex-canvas .bg-slate-950{background-color:var(--canvas-slate-950)}.invoicex-canvas .border{border-width:1px;border-style:solid}.invoicex-canvas .border-2{border-width:2px;border-style:solid}.invoicex-canvas .border-t{border-top-width:1px;border-top-style:solid}.invoicex-canvas .border-l{border-left-width:1px;border-left-style:solid}.invoicex-canvas .border-r{border-right-width:1px;border-right-style:solid}.invoicex-canvas .border-white\\/10{border-color:var(--canvas-white-10)}.invoicex-canvas .border-slate-200{border-color:var(--canvas-slate-200)}.invoicex-canvas .border-slate-100{border-color:var(--canvas-slate-100)}.invoicex-canvas .border-slate-300{border-color:var(--canvas-slate-300)}.invoicex-canvas .border-slate-600{border-color:var(--canvas-slate-600)}.invoicex-canvas .border-slate-700{border-color:var(--canvas-slate-700)}.invoicex-canvas .border-blue-600{border-color:var(--canvas-blue-600)}.invoicex-canvas .border-blue-600\\/60{border-color:var(--canvas-blue-600-60)}.invoicex-canvas .rounded{border-radius:.25rem}.invoicex-canvas .rounded-sm{border-radius:.125rem}.invoicex-canvas .rounded-md{border-radius:.375rem}.invoicex-canvas .rounded-lg{border-radius:.5rem}.invoicex-canvas .rounded-xl{border-radius:.75rem}.invoicex-canvas .rounded-2xl{border-radius:1rem}.invoicex-canvas .rounded-full{border-radius:9999px}.invoicex-canvas .shadow-sm{box-shadow:var(--canvas-shadow-sm)}.invoicex-canvas .shadow-md{box-shadow:var(--canvas-shadow-md)}.invoicex-canvas .shadow-lg{box-shadow:var(--canvas-shadow-lg)}.invoicex-canvas .shadow-xl{box-shadow:var(--canvas-shadow-xl)}.invoicex-canvas .z-40{z-index:40}.invoicex-canvas .z-50{z-index:50}.invoicex-canvas .h-7{height:1.75rem}.invoicex-canvas .h-6{height:1.5rem}.invoicex-canvas .text-decoration-underline{text-decoration:underline}.invoicex-canvas .hover\\:bg-blue-500:hover{background-color:var(--canvas-blue-500)}.invoicex-canvas .hover\\:bg-blue-50:hover{background-color:var(--canvas-blue-50)}.invoicex-canvas .hover\\:bg-slate-800:hover:not(:disabled){background-color:var(--canvas-slate-800)}.invoicex-canvas .hover\\:bg-slate-100:hover:not(:disabled){background-color:var(--canvas-slate-100)}.invoicex-canvas .hover\\:bg-slate-50:hover{background-color:var(--canvas-slate-50)}.invoicex-canvas .text-rose-500{color:var(--canvas-rose-500)}.invoicex-canvas .hover\\:bg-rose-500\\/10:hover:not(:disabled){background-color:var(--canvas-rose-500-10)}.invoicex-canvas .disabled\\:opacity-30:disabled{opacity:.3}.invoicex-canvas .disabled\\:cursor-default:disabled{cursor:default}.invoicex-canvas .focus\\:outline-none:focus{outline:none}.invoicex-canvas .focus-visible\\:outline:focus-visible{outline-style:solid}.invoicex-canvas .focus-visible\\:outline-2:focus-visible{outline-width:2px}.invoicex-canvas .focus-visible\\:outline-offset-2:focus-visible{outline-offset:2px}.invoicex-canvas .focus-visible\\:outline-blue-500:focus-visible{outline-color:var(--canvas-blue-500)}.invoicex-canvas .focus-visible\\:outline-blue-600:focus-visible{outline-color:var(--canvas-blue-600)}.invoicex-canvas .-inset-0\\.5{top:-.125rem;right:-.125rem;bottom:-.125rem;left:-.125rem}.invoicex-canvas .w-3\\.5{width:.875rem}.invoicex-canvas .h-3\\.5{height:.875rem}.invoicex-canvas .w-4{width:1rem}.invoicex-canvas .h-4{height:1rem}.invoicex-canvas .w-8{width:2rem}.invoicex-canvas .w-10{width:2.5rem}.invoicex-canvas .min-w-10{min-width:2.5rem}.invoicex-canvas .shrink-0{flex-shrink:0}.invoicex-canvas .h-8{height:2rem}.invoicex-canvas .h-10{height:2.5rem}.invoicex-canvas .w-44{width:11rem}.invoicex-canvas .min-w-20{min-width:5rem}.invoicex-canvas .max-w-\\[calc\\(100vw-2rem\\)\\]{max-width:calc(100vw - 2rem)}.invoicex-canvas .leading-none{line-height:1}.invoicex-canvas .appearance-none{-webkit-appearance:none;-moz-appearance:none;appearance:none}.invoicex-canvas .pointer-events-auto{pointer-events:auto}.invoicex-canvas .backdrop-blur-sm{-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.invoicex-canvas .backdrop-blur-md{-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}.invoicex-canvas .transition-all{transition-property:all;transition-duration:.15s}.invoicex-canvas .transition-transform{transition-property:transform;transition-duration:.15s}.invoicex-canvas .transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-duration:.15s}.invoicex-canvas .canvas-color-targets{display:flex;gap:3px;padding:3px;border-radius:8px;background:var(--canvas-slate-100)}.invoicex-canvas .canvas-color-targets button{min-width:48px;height:26px;padding:0 7px;border:0;border-radius:6px;background:transparent;color:var(--canvas-slate-600);font:600 11px/1 inherit;cursor:pointer}.invoicex-canvas .canvas-color-targets button:hover{background:var(--canvas-white);color:var(--canvas-slate-900)}.invoicex-canvas .canvas-color-targets button.is-active{background:var(--canvas-blue-600);color:var(--canvas-white)}.invoicex-canvas .canvas-color-presets{display:flex;flex-wrap:wrap;gap:6px;max-width:286px;padding:2px 1px}.invoicex-canvas .canvas-color-preset{width:20px;height:20px;border:1px solid;border-radius:999px;cursor:pointer}.invoicex-canvas .canvas-color-wheel-trigger{display:inline-flex;width:21px;height:21px;padding:3px;border-radius:999px;background:conic-gradient(from -30deg,#ff3b30,#fc0,#34c759,#00c7be,#007aff,#af52de,#ff2d55,#ff3b30);box-shadow:0 0 0 1px #0f172a24}.invoicex-canvas .canvas-color-wheel-trigger-dot{display:block;width:100%;height:100%;border:1.5px solid var(--canvas-white);border-radius:999px;box-shadow:inset 0 0 0 1px #0f172a29}.invoicex-canvas .canvas-color-preset:focus-visible,.invoicex-canvas .canvas-color-targets button:focus-visible,.invoicex-canvas .canvas-color-hex-input:focus-visible,.invoicex-canvas .canvas-color-wheel-hue:focus-visible,.invoicex-canvas .canvas-color-wheel-sv:focus-visible{outline:2px solid var(--canvas-blue-600);outline-offset:2px}.invoicex-canvas .canvas-color-wheel{display:grid;grid-template-columns:132px 132px;gap:8px;align-items:center}.invoicex-canvas .canvas-color-wheel-hue,.invoicex-canvas .canvas-color-wheel-sv{position:relative;width:132px;height:132px;border-radius:999px;touch-action:none;cursor:crosshair}.invoicex-canvas .canvas-color-wheel-hue{background:conic-gradient(red,#ff0,#0f0,#0ff,#00f,#f0f,red)}.invoicex-canvas .canvas-color-wheel-core{position:absolute;top:23px;right:23px;bottom:23px;left:23px;border:2px solid var(--canvas-white);border-radius:999px;box-shadow:inset 0 0 0 1px #0f172a38,0 1px 3px #0f172a2e}.invoicex-canvas .canvas-color-wheel-hue-marker,.invoicex-canvas .canvas-color-wheel-sv-marker{position:absolute;width:14px;height:14px;border:2px solid var(--canvas-white);border-radius:999px;box-shadow:0 0 0 1px #0f172ab8,0 1px 3px #0f172a47;transform:translate(-50%,-50%);pointer-events:none}.invoicex-canvas .canvas-color-wheel-sv{border-radius:8px;background-image:linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,transparent)}.invoicex-canvas .canvas-color-wheel-sv-marker{left:0;top:0}.invoicex-canvas .canvas-color-wheel-value{grid-column:1 / -1;display:flex;align-items:center;gap:7px;min-height:26px;color:var(--canvas-slate-500);font:700 11px/1 ui-monospace,monospace}.invoicex-canvas .canvas-color-wheel-preview{width:22px;height:22px;border:1px solid var(--canvas-slate-300);border-radius:6px}.invoicex-canvas .canvas-color-hex{grid-column:1 / -1;display:flex;align-items:center;gap:5px;height:30px;padding:0 8px;border:1px solid var(--canvas-slate-200);border-radius:7px;background:var(--canvas-white);color:var(--canvas-slate-500);font:700 11px/1 ui-monospace,monospace}.invoicex-canvas .canvas-color-hex-input{min-width:0;flex:1;height:26px;border:0;outline:0;background:transparent;color:var(--canvas-slate-800);font:inherit;letter-spacing:.08em}.invoicex-canvas .canvas-color-hex-input:focus-visible{outline-offset:-1px}.invoicex-canvas .bg-slate-100{background-color:var(--canvas-slate-100)}.invoicex-canvas .canvas-selection-action-buttons{min-width:0}.invoicex-canvas .canvas-selection-action-buttons>button{flex:0 0 auto}.invoicex-canvas .canvas-rich-text ul,.invoicex-canvas .canvas-rich-text ol{margin:0;padding-left:0;list-style:none}.invoicex-canvas [data-canvas-text-view] ul,.invoicex-canvas [data-canvas-text-view] ol,.invoicex-canvas [data-canvas-text-view] li{pointer-events:none}.invoicex-canvas [data-canvas-text-view] li a{pointer-events:auto}.invoicex-canvas .canvas-rich-text ul>li:before{content:"• "}.invoicex-canvas .canvas-rich-text ul[data-list-style=dash]>li:before{content:"– "}.invoicex-canvas .canvas-rich-text ol{counter-reset:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li{counter-increment:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li:before{content:counter(canvas-list-item) ". "}@media(max-width:400px){.invoicex-canvas .canvas-selection-actions{flex-direction:column;align-items:stretch;gap:.25rem}.invoicex-canvas .canvas-selection-label{padding-left:.25rem}.invoicex-canvas .canvas-selection-action-buttons{flex-wrap:nowrap;gap:.125rem;overflow-x:auto;scrollbar-width:none}.invoicex-canvas .canvas-selection-action-buttons::-webkit-scrollbar{display:none}}@media(max-width:360px){.invoicex-canvas .canvas-selection-action-buttons>button{width:1.75rem;height:1.75rem;flex-basis:1.75rem}}@media(prefers-reduced-motion:reduce){.invoicex-canvas,.invoicex-canvas *,.invoicex-canvas *:before,.invoicex-canvas *:after{scroll-behavior:auto!important;transition-duration:.01ms!important}}:where(.invoicex-canvas) button{border:0 solid;background-color:transparent;font-family:inherit;cursor:pointer}:where(.invoicex-canvas) .bg-current{background-color:currentColor}', dt = Object.freeze({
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
}), ki = 12;
function Xr(t) {
  return t.map((e, n) => `${n === 0 ? "M" : "L"} ${e.x} ${e.y}`).join(" ");
}
function bn(t, e, n) {
  return !(Math.min(t.x, n.x) > e.x || e.x > Math.max(t.x, n.x) || Math.min(t.y, n.y) > e.y || e.y > Math.max(t.y, n.y));
}
function wn(t, e, n) {
  return (e.y - t.y) * (n.x - e.x) - (e.x - t.x) * (n.y - e.y);
}
function kn(t, e, n, r) {
  const i = wn(t, e, n), a = wn(t, e, r), s = wn(n, r, t), p = wn(n, r, e);
  return Math.abs(i) < 1e-6 && bn(t, n, e) || Math.abs(a) < 1e-6 && bn(t, r, e) || Math.abs(s) < 1e-6 && bn(n, t, r) || Math.abs(p) < 1e-6 && bn(n, e, r) ? !0 : i > 0 != a > 0 && s > 0 != p > 0;
}
function Us(t, e, n) {
  const r = Math.min(t.x, e.x), o = Math.max(t.x, e.x), i = Math.min(t.y, e.y), a = Math.max(t.y, e.y);
  if (o < n.minX || r > n.maxX || a < n.minY || i > n.maxY) return !1;
  if (t.x >= n.minX && t.x <= n.maxX && t.y >= n.minY && t.y <= n.maxY || e.x >= n.minX && e.x <= n.maxX && e.y >= n.minY && e.y <= n.maxY) return !0;
  const s = { x: n.minX, y: n.minY }, p = { x: n.maxX, y: n.minY }, x = { x: n.maxX, y: n.maxY }, u = { x: n.minX, y: n.maxY };
  return kn(t, e, s, p) || kn(t, e, p, x) || kn(t, e, x, u) || kn(t, e, u, s);
}
function Gs(t, e) {
  for (let n = 1; n < t.length; n++)
    for (const r of e)
      if (Us(t[n - 1], t[n], r)) return !0;
  return !1;
}
function Yr(t) {
  let e = 0;
  for (let n = 1; n < t.length; n++) e += Math.hypot(t[n].x - t[n - 1].x, t[n].y - t[n - 1].y);
  return e;
}
function Ar(t) {
  if (t.length === 0) return { x: 0, y: 0 };
  if (t.length === 1) return { x: t[0].x, y: t[0].y };
  const e = Yr(t);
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
function cn(t, e) {
  return Math.atan2(e.y - t.y, e.x - t.x);
}
function yo(t, e, n, r) {
  const o = /* @__PURE__ */ new Set([t, e]), i = Math.min(t, e), a = Math.max(t, e), s = ki * 1.2;
  for (const p of n) {
    const x = (r === "x" ? p.minX : p.minY) - s, u = (r === "x" ? p.maxX : p.maxY) + s, y = (h) => h >= i - s * 4 && h <= a + s * 4;
    y(x) && o.add(x), y(u) && o.add(u);
  }
  return [...o].sort((p, x) => Math.abs(p - t) - Math.abs(x - t));
}
function Mi(t) {
  const e = [];
  for (const n of t) {
    const r = e[e.length - 1];
    (!r || r.x !== n.x || r.y !== n.y) && e.push(n);
  }
  return e;
}
function Si(t) {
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
function Vs(t, e, n) {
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
  return Si(r);
}
function qs(t, e, n) {
  const r = t[e], o = t[e + 1];
  if (!r || !o || !Number.isFinite(n) || r.x !== o.x && r.y !== o.y) return [...t];
  const i = r.x === o.x ? [r, { x: n, y: r.y }, { x: n, y: o.y }, o] : [r, { x: r.x, y: n }, { x: o.x, y: n }, o];
  return Si([
    ...t.slice(0, e),
    ...i,
    ...t.slice(e + 2)
  ]);
}
function pr(t, e) {
  const n = [], r = [];
  for (const i of t) {
    const a = Mi(i);
    a.length < 2 || (Gs(a, e) ? r.push(a) : n.push(a));
  }
  const o = n.length > 0 ? n : r;
  return o.length === 0 ? [] : o.reduce((i, a) => Yr(a) < Yr(i) ? a : i);
}
function bo(t) {
  for (let e = 1; e < t.length; e++) {
    if (t[e - 1].x !== t[e].x) return "x";
    if (t[e - 1].y !== t[e].y) return "y";
  }
}
function _e(t, e, n, r) {
  const o = Math.min(t, e), i = Math.max(t, e), a = Math.max(48, Math.abs(e - t) * 0.35, ki * 4);
  if (r === "x") {
    if (n === "e") return i + a;
    if (n === "w") return o - a;
  } else {
    if (n === "s") return i + a;
    if (n === "n") return o - a;
  }
  return t <= e ? o - a : i + a;
}
function Zs(t, e, n, r, o) {
  const i = (t.x + e.x) / 2, a = (t.y + e.y) / 2;
  if (n === "u") {
    if (r) {
      const p = _e(t.x, e.x, t.side, "x");
      return [t, { x: p, y: t.y }, { x: p, y: e.y }, e];
    }
    const s = _e(t.y, e.y, t.side, "y");
    return [t, { x: t.x, y: s }, { x: e.x, y: s }, e];
  }
  if (n === "zigzag") {
    if (r) {
      const x = _e(t.x, e.x, t.side, "x"), u = _e(t.y, e.y, t.side, "y");
      return o ? [t, { x, y: t.y }, { x, y: u }, { x: i, y: u }, { x: i, y: e.y }, e] : [t, { x, y: t.y }, { x, y: u }, { x: e.x, y: u }, e];
    }
    const s = _e(t.y, e.y, t.side, "y"), p = _e(t.x, e.x, t.side, "x");
    return o ? [t, { x: t.x, y: s }, { x: p, y: s }, { x: p, y: e.y }, e] : [t, { x: t.x, y: s }, { x: p, y: s }, { x: p, y: a }, { x: e.x, y: a }, e];
  }
  return [];
}
function $i(t, e, n = [], r = "elbow", o = []) {
  if (o.length > 0) return Vs(t, e, o);
  const i = t.side ?? (Math.abs(e.x - t.x) >= Math.abs(e.y - t.y) ? "e" : "s"), a = e.side ?? (i === "e" || i === "w" ? "w" : "n"), s = i === "e" || i === "w", p = a === "e" || a === "w", x = yo(t.x, e.x, n, "x"), u = yo(t.y, e.y, n, "y"), y = [];
  if (s && p) {
    const w = (t.x + e.x) / 2;
    t.y !== e.y && y.push([t, { x: w, y: t.y }, { x: w, y: e.y }, e]);
    for (const d of x) y.push([t, { x: d, y: t.y }, { x: d, y: e.y }, e]);
    for (const d of u) y.push([t, { x: t.x, y: d }, { x: e.x, y: d }, e]);
  } else if (!s && !p) {
    const w = (t.y + e.y) / 2;
    t.x !== e.x && y.push([t, { x: t.x, y: w }, { x: e.x, y: w }, e]);
    for (const d of u) y.push([t, { x: t.x, y: d }, { x: e.x, y: d }, e]);
    for (const d of x) y.push([t, { x: d, y: t.y }, { x: d, y: e.y }, e]);
  } else if (s) {
    y.push([t, { x: e.x, y: t.y }, e]);
    for (const w of u)
      y.push([t, { x: t.x, y: w }, { x: e.x, y: w }, e]), y.push([t, { x: t.x, y: w }, e]);
    for (const w of x) y.push([t, { x: w, y: t.y }, { x: w, y: e.y }, e]);
  } else {
    y.push([t, { x: t.x, y: e.y }, e]);
    for (const w of u)
      y.push([t, { x: t.x, y: w }, e]), y.push([t, { x: t.x, y: w }, { x: e.x, y: w }, e]);
    for (const w of x) y.push([t, { x: w, y: t.y }, { x: w, y: e.y }, e]);
  }
  const h = pr(y, n);
  if (r === "elbow") return h;
  if (r === "reverse") {
    const w = bo(h), d = pr(y.filter((c) => bo(c) !== w), n);
    return d.length > 1 ? d : h;
  }
  const v = Zs(t, e, r, s, p), m = pr([v], n);
  return m.length > 1 ? m : h;
}
function Ii(t) {
  return t.length < 2 ? 0 : cn(t[t.length - 2], t[t.length - 1]);
}
const { PI: Js } = Math, ln = Js + 1e-4, wo = 0.5, ko = [1, 1];
function Mo(t, e, n, r = (o) => o) {
  return t * r(0.5 - e * (0.5 - n));
}
const { min: xr } = Math;
function Ci(t, e, n) {
  let r = xr(1, e / n);
  return xr(1, t + (xr(1, 1 - r) - t) * (r * 0.275));
}
function Qs(t) {
  return [-t[0], -t[1]];
}
function de(t, e) {
  return [t[0] + e[0], t[1] + e[1]];
}
function So(t, e, n) {
  return t[0] = e[0] + n[0], t[1] = e[1] + n[1], t;
}
function Se(t, e) {
  return [t[0] - e[0], t[1] - e[1]];
}
function zr(t, e, n) {
  return t[0] = e[0] - n[0], t[1] = e[1] - n[1], t;
}
function we(t, e) {
  return [t[0] * e, t[1] * e];
}
function gr(t, e, n) {
  return t[0] = e[0] * n, t[1] = e[1] * n, t;
}
function tc(t, e) {
  return [t[0] / e, t[1] / e];
}
function Xi(t) {
  return [t[1], -t[0]];
}
function vr(t, e) {
  let n = e[0];
  return t[0] = e[1], t[1] = -n, t;
}
function $o(t, e) {
  return t[0] * e[0] + t[1] * e[1];
}
function ec(t, e) {
  return t[0] === e[0] && t[1] === e[1];
}
function nc(t) {
  return Math.hypot(t[0], t[1]);
}
function Io(t, e) {
  let n = t[0] - e[0], r = t[1] - e[1];
  return n * n + r * r;
}
function Yi(t) {
  return tc(t, nc(t));
}
function rc(t, e) {
  return Math.hypot(t[1] - e[1], t[0] - e[0]);
}
function Hr(t, e, n) {
  let r = Math.sin(n), o = Math.cos(n), i = t[0] - e[0], a = t[1] - e[1], s = i * o - a * r, p = i * r + a * o;
  return [s + e[0], p + e[1]];
}
function Co(t, e, n, r) {
  let o = Math.sin(r), i = Math.cos(r), a = e[0] - n[0], s = e[1] - n[1], p = a * i - s * o, x = a * o + s * i;
  return t[0] = p + n[0], t[1] = x + n[1], t;
}
function Xo(t, e, n) {
  return de(t, we(Se(e, t), n));
}
function oc(t, e, n, r) {
  let o = n[0] - e[0], i = n[1] - e[1];
  return t[0] = e[0] + o * r, t[1] = e[1] + i * r, t;
}
function zi(t, e, n) {
  return de(t, we(e, n));
}
const Wt = [0, 0], ve = [0, 0], ye = [0, 0];
function ic(t, e) {
  let n = zi(t, Yi(Xi(Se(t, de(t, [1, 1])))), -e), r = [], o = 1 / 13;
  for (let i = o; i <= 1; i += o) r.push(Hr(n, t, ln * 2 * i));
  return r;
}
function ac(t, e, n) {
  let r = [], o = 1 / n;
  for (let i = o; i <= 1; i += o) r.push(Hr(e, t, ln * i));
  return r;
}
function sc(t, e, n) {
  let r = Se(e, n), o = we(r, 0.5), i = we(r, 0.51);
  return [Se(t, o), Se(t, i), de(t, i), de(t, o)];
}
function cc(t, e, n, r) {
  let o = [], i = zi(t, e, n), a = 1 / r;
  for (let s = a; s < 1; s += a) o.push(Hr(i, t, ln * 3 * s));
  return o;
}
function lc(t, e, n) {
  return [de(t, we(e, n)), de(t, we(e, n * 0.99)), Se(t, we(e, n * 0.99)), Se(t, we(e, n))];
}
function Yo(t, e, n) {
  return t === !1 || t === void 0 ? 0 : t === !0 ? Math.max(e, n) : t;
}
function uc(t, e, n) {
  return t.slice(0, 10).reduce((r, o) => {
    let i = o.pressure;
    return e && (i = Ci(r, o.distance, n)), (r + i) / 2;
  }, t[0].pressure);
}
function dc(t, e = {}) {
  let { size: n = 16, smoothing: r = 0.5, thinning: o = 0.5, simulatePressure: i = !0, easing: a = (C) => C, start: s = {}, end: p = {}, last: x = !1 } = e, { cap: u = !0, easing: y = (C) => C * (2 - C) } = s, { cap: h = !0, easing: v = (C) => --C * C * C + 1 } = p;
  if (t.length === 0 || n <= 0) return [];
  let m = t[t.length - 1].runningLength, w = Yo(s.taper, n, m), d = Yo(p.taper, n, m), c = (n * r) ** 2, l = [], g = [], f = uc(t, i, n), b = Mo(n, o, t[t.length - 1].pressure, a), k, $ = t[0].vector, S = t[0].point, M = S, X = S, N = M, Y = !1;
  for (let C = 0; C < t.length; C++) {
    let { pressure: Q } = t[C], { point: st, vector: ot, distance: et, runningLength: ht } = t[C], mt = C === t.length - 1;
    if (!mt && m - ht < 3) continue;
    o ? (i && (Q = Ci(f, et, n)), b = Mo(n, o, Q, a)) : b = n / 2, k === void 0 && (k = b);
    let W = ht < w ? y(ht / w) : 1, F = m - ht < d ? v((m - ht) / d) : 1;
    b = Math.max(0.01, b * Math.min(W, F));
    let K = (mt ? t[C] : t[C + 1]).vector, G = mt ? 1 : $o(ot, K), Z = $o(ot, $) < 0 && !Y, nt = G !== null && G < 0;
    if (Z || nt) {
      vr(Wt, $), gr(Wt, Wt, b);
      for (let T = 0; T <= 1; T += 0.07692307692307693) zr(ve, st, Wt), Co(ve, ve, st, ln * T), X = [ve[0], ve[1]], l.push(X), So(ye, st, Wt), Co(ye, ye, st, ln * -T), N = [ye[0], ye[1]], g.push(N);
      S = X, M = N, nt && (Y = !0);
      continue;
    }
    if (Y = !1, mt) {
      vr(Wt, ot), gr(Wt, Wt, b), l.push(Se(st, Wt)), g.push(de(st, Wt));
      continue;
    }
    oc(Wt, K, ot, G), vr(Wt, Wt), gr(Wt, Wt, b), zr(ve, st, Wt), X = [ve[0], ve[1]], (C <= 1 || Io(S, X) > c) && (l.push(X), S = X), So(ye, st, Wt), N = [ye[0], ye[1]], (C <= 1 || Io(M, N) > c) && (g.push(N), M = N), f = Q, $ = ot;
  }
  let D = [t[0].point[0], t[0].point[1]], O = t.length > 1 ? [t[t.length - 1].point[0], t[t.length - 1].point[1]] : de(t[0].point, [1, 1]), A = [], H = [];
  if (t.length === 1) {
    if (!(w || d) || x) return ic(D, k || b);
  } else {
    w || d && t.length === 1 || (u ? A.push(...ac(D, g[0], 13)) : A.push(...sc(D, l[0], g[0])));
    let C = Xi(Qs(t[t.length - 1].vector));
    d || w && t.length === 1 ? H.push(O) : h ? H.push(...cc(O, C, b, 29)) : H.push(...lc(O, C, b));
  }
  return l.concat(H, g.reverse(), A);
}
const zo = [0, 0];
function No(t) {
  return t != null && t >= 0;
}
function hc(t, e = {}) {
  var h;
  let { streamline: n = 0.5, size: r = 16, last: o = !1 } = e;
  if (t.length === 0) return [];
  let i = 0.15 + (1 - n) * 0.85, a = Array.isArray(t[0]) ? t : t.map(({ x: v, y: m, pressure: w = wo }) => [v, m, w]);
  if (a.length === 2) {
    let v = a[1];
    a = a.slice(0, -1);
    for (let m = 1; m < 5; m++) a.push(Xo(a[0], v, m / 4));
  }
  a.length === 1 && (a = [...a, [...de(a[0], ko), ...a[0].slice(2)]]);
  let s = [{ point: [a[0][0], a[0][1]], pressure: No(a[0][2]) ? a[0][2] : 0.25, vector: [...ko], distance: 0, runningLength: 0 }], p = !1, x = 0, u = s[0], y = a.length - 1;
  for (let v = 1; v < a.length; v++) {
    let m = o && v === y ? [a[v][0], a[v][1]] : Xo(u.point, a[v], i);
    if (ec(u.point, m)) continue;
    let w = rc(m, u.point);
    if (x += w, v < y && !p) {
      if (x < r) continue;
      p = !0;
    }
    zr(zo, u.point, m), u = { point: m, pressure: No(a[v][2]) ? a[v][2] : wo, vector: Yi(zo), distance: w, runningLength: x }, s.push(u);
  }
  return s[0].vector = ((h = s[1]) == null ? void 0 : h.vector) || [0, 0], s;
}
function fc(t, e = {}) {
  return dc(hc(t, e), e);
}
var Ni = fc;
function Re(t) {
  if (t.fillColor)
    try {
      return _r(t.fillColor);
    } catch {
      return t.color ? St[t.color].bg : St.blue.bg;
    }
  return t.color ? St[t.color].bg : St.blue.bg;
}
function hn(t) {
  if (t.strokeColor)
    try {
      return _r(t.strokeColor);
    } catch {
      return t.color ? St[t.color].border : "#2563eb";
    }
  return t.color ? St[t.color].border : "#2563eb";
}
function Pi(t) {
  return hn(t);
}
function ke(t) {
  if (t.textColor)
    try {
      return _r(t.textColor);
    } catch {
      return t.color ? St[t.color].text : "#0f172a";
    }
  return t.color ? St[t.color].text : "#0f172a";
}
function Ei(t, e, n) {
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
function mc(t) {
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
function pc(t, e) {
  return e === "highlighter" ? { size: t * 2.5, thinning: 0, smoothing: 0.5, streamline: 0.5, last: !0 } : { size: t, thinning: 0.5, smoothing: 0.62, streamline: 0.62, last: !0 };
}
function Yn(t, e) {
  return e === "highlighter" ? t * 1.25 : t / 2;
}
function Ti(t, e, n) {
  return t.length < 2 ? [] : Ni(t, pc(e, n));
}
function Po(t, e, n) {
  if (t.length === 0) return "";
  if (t.length === 1) {
    const [p, x] = t[0], u = Yn(e, n);
    return `M ${p - u} ${x} A ${u} ${u} 0 1 0 ${p + u} ${x} A ${u} ${u} 0 1 0 ${p - u} ${x} Z`;
  }
  const r = Ti(t, e, n);
  if (r.length === 0) return "";
  if (r.length < 4)
    return r.reduce(
      (p, [x, u], y) => p + (y === 0 ? `M ${x} ${u}` : ` L ${x} ${u}`),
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
function xc(t) {
  if (t.length === 0) return "";
  const [e] = t;
  if (t.length <= 2)
    return t.map(([o, i], a) => `${a === 0 ? "M" : "L"} ${o} ${i}`).join(" ");
  let n = `M ${e[0]} ${e[1]}`;
  for (let o = 1; o < t.length - 1; o += 1) {
    const [i, a] = t[o], [s, p] = t[o + 1];
    n += ` Q ${i} ${a} ${Eo(i, s)} ${Eo(a, p)}`;
  }
  const r = t[t.length - 1];
  return `${n} L ${r[0]} ${r[1]}`;
}
function gc(t) {
  return { size: t, thinning: 0.6, smoothing: 0.35, streamline: 0.18, simulatePressure: !1, last: !0 };
}
function Li(t) {
  return t.type === "draw" && t.inkStyle === "raw" && (t.drawMode ?? "pen") === "pen" && Array.isArray(t.pressures) && Array.isArray(t.points) && t.pressures.length === t.points.length && t.points.length >= 2;
}
function Di(t, e, n) {
  return Ni(t.map(([r, o], i) => [r, o, e[i]]), gc(n));
}
function vc(t) {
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
function yc(t, e, n) {
  return vc(Di(t, e, n));
}
function Eo(t, e) {
  return Math.round((t + e) / 2 * 1e3) / 1e3;
}
const To = /* @__PURE__ */ new WeakMap();
function Nr(t, e = 1) {
  if (t.type !== "draw") return { d: "", filled: !1, width: 0, opacity: 1 };
  const n = t.points ?? [], r = t.strokeWidth ?? 3, o = t.drawMode ?? "pen", i = o === "highlighter" ? 0.35 : 1;
  if (t.inkStyle === void 0 && n.length === 1)
    return { d: mc(n), filled: !1, width: r / e, opacity: i };
  const a = t.inkStyle === "raw", s = n.length > 0 && (n.length === 1 || a && n.every(([x, u]) => x === n[0][0] && u === n[0][1]));
  return !s && Li(t) ? { d: yc(n, t.pressures, r), filled: !0, width: r, opacity: i } : {
    d: s ? Po([n[0]], r, o) : a ? xc(n) : Po(n, r, o),
    filled: s || !a,
    width: o === "highlighter" ? r * 2.5 : r,
    opacity: i
  };
}
function Fi(t, e = 1) {
  var o;
  if (t.type !== "draw" || t.inkStyle === void 0 && ((o = t.points) == null ? void 0 : o.length) === 1) return Nr(t, e);
  const n = To.get(t);
  if (n) return n;
  const r = Nr(t);
  return To.set(t, r), r;
}
function ae(t) {
  return t.replace(/[&<>\"]/g, (e) => e === "&" ? "&amp;" : e === "<" ? "&lt;" : e === ">" ? "&gt;" : "&quot;");
}
function Oi(t) {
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
const Lo = /* @__PURE__ */ new WeakMap();
function Hn(t) {
  const e = Lo.get(t);
  if (e !== void 0) return e;
  const n = t.html ? _n(t.html) : t.text ? ae(t.text).replace(/\n/g, "<br>") : "";
  return Lo.set(t, n), n;
}
function Pr(t) {
  if (t)
    try {
      return Fs(t);
    } catch {
      return;
    }
}
function un(t) {
  try {
    return wi(t);
  } catch {
    return null;
  }
}
function Ge(t) {
  return t.html ? Oi(t.html).map((e) => e.map((n) => n.text).join("")).join(`
`) : t.text ?? "";
}
const Mn = 12;
function Ut(t) {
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
function bc(t, e) {
  if (e.length < 3) return !1;
  let n = !1;
  for (let r = 0, o = e.length - 1; r < e.length; o = r++) {
    const i = e[r], a = e[o];
    if (!i || !a) continue;
    if (ce(t.x, t.y, i.x, i.y, a.x, a.y) <= 1e-9)
      return !0;
    i.y > t.y != a.y > t.y && t.x < (a.x - i.x) * (t.y - i.y) / (a.y - i.y) + i.x && (n = !n);
  }
  return n;
}
function Mt(t) {
  const e = t.rotation ?? 0, n = Ut(t);
  if (!e) return n;
  const r = qt(t), o = Math.cos(e), i = Math.sin(e), a = [
    [n.minX, n.minY],
    [n.maxX, n.minY],
    [n.maxX, n.maxY],
    [n.minX, n.maxY]
  ].map(([x, u]) => {
    const y = x - r.x, h = u - r.y;
    return [r.x + y * o - h * i, r.y + y * i + h * o];
  }), s = a.map((x) => x[0]), p = a.map((x) => x[1]);
  return { minX: Math.min(...s), minY: Math.min(...p), maxX: Math.max(...s), maxY: Math.max(...p) };
}
function En(t, e, n) {
  const r = t.rotation ?? 0;
  if (!r) return { x: e, y: n };
  const o = qt(t), i = Math.cos(-r), a = Math.sin(-r), s = e - o.x, p = n - o.y;
  return { x: o.x + s * i - p * a, y: o.y + s * a + p * i };
}
function ce(t, e, n, r, o, i) {
  const a = o - n, s = i - r, p = a * a + s * s, x = p === 0 ? 0 : Math.max(0, Math.min(1, ((t - n) * a + (e - r) * s) / p));
  return Math.hypot(t - (n + x * a), e - (r + x * s));
}
function je(t, e, n, r, o, i) {
  const a = 8 / r;
  if (t.type === "arrow") {
    const x = (t.strokeWidth ?? 2.5) / r / 2 + a, u = ee(t, o ?? /* @__PURE__ */ new Map(), i);
    if (u.routing === "orthogonal" && u.pathPoints && u.pathPoints.length > 1) {
      for (let h = 1; h < u.pathPoints.length; h++) {
        const v = u.pathPoints[h - 1], m = u.pathPoints[h];
        if (ce(e, n, v.x, v.y, m.x, m.y) <= x) return !0;
      }
      return !1;
    }
    if (u.bend === 0) return ce(e, n, u.start.x, u.start.y, u.end.x, u.end.y) <= x;
    let y = u.start;
    for (let h = 1; h <= 16; h++) {
      const v = Ue(h / 16, u.start, u.control, u.end);
      if (ce(e, n, y.x, y.y, v.x, v.y) <= x) return !0;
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
      if (ce(e, n, v, m, w, d) <= y) return !0;
    }
    return !1;
  }
  const s = En(t, e, n), p = Ut(t);
  if (t.type === "frame") {
    const x = s.x >= p.minX - a && s.x <= p.maxX + a && s.y >= p.minY - a && s.y <= p.maxY + a && (s.x <= p.minX + a || s.x >= p.maxX - a || s.y <= p.minY + a || s.y >= p.maxY - a), u = s.x >= p.minX - a && s.x <= p.maxX + a && s.y >= p.minY - 28 / r && s.y <= p.minY;
    return x || u;
  }
  return s.x >= p.minX - a && s.x <= p.maxX + a && s.y >= p.minY - a && s.y <= p.maxY + a;
}
function Ee(t, e, n) {
  const r = Ut(t), o = (r.minX + r.maxX) / 2, i = (r.minY + r.maxY) / 2, a = e - o, s = n - i;
  if (a === 0 && s === 0) return { x: o, y: i, side: "e" };
  const p = (r.maxX - r.minX) / 2, x = (r.maxY - r.minY) / 2, u = p === 0 ? 1 / 0 : Math.abs(p / a), y = x === 0 ? 1 / 0 : Math.abs(x / s);
  return u <= y ? { x: o + a * u, y: i + s * u, side: a >= 0 ? "e" : "w" } : { x: o + a * y, y: i + s * y, side: s >= 0 ? "s" : "n" };
}
function Do(t, e) {
  const n = Ut(t), r = (n.minX + n.maxX) / 2, o = (n.minY + n.maxY) / 2;
  return e === "w" ? { x: n.minX, y: o, side: e } : e === "n" ? { x: r, y: n.minY, side: e } : e === "s" ? { x: r, y: n.maxY, side: e } : { x: n.maxX, y: o, side: "e" };
}
function Wi(t, e, n, r) {
  const o = /* @__PURE__ */ new Set([e.id, n, r]);
  return t.filter((i) => !o.has(i.id)).map((i) => {
    const a = Mt(i);
    return { minX: a.minX - Mn, minY: a.minY - Mn, maxX: a.maxX + Mn, maxY: a.maxY + Mn };
  }).filter((i) => i.maxX > i.minX && i.maxY > i.minY);
}
function ee(t, e, n = []) {
  const r = t.fromId ? e.get(t.fromId) : void 0, o = t.toId ? e.get(t.toId) : void 0;
  let i = { x: t.x, y: t.y }, a = { x: t.x + t.w, y: t.y + t.h };
  if (r && o) {
    const m = qt(r), w = qt(o);
    i = Ee(r, w.x, w.y), a = Ee(o, m.x, m.y);
  } else r ? i = Ee(r, a.x, a.y) : o && (a = Ee(o, i.x, i.y));
  const s = (i.x + a.x) / 2, p = (i.y + a.y) / 2, x = t.bend ?? 0;
  let u = { x: s, y: p };
  if (x !== 0) {
    const m = a.x - i.x, w = a.y - i.y, d = Math.hypot(m, w) || 1;
    u = { x: s + -w / d * x, y: p + m / d * x };
  }
  const y = !!(r || o), h = t.routing ?? (y ? "orthogonal" : x !== 0 ? "curved" : "straight");
  if (h !== "orthogonal") return { start: i, end: a, control: u, bend: x, routing: h };
  r && (i = Do(r, i.side)), o && (a = Do(o, a.side));
  const v = Wi(n, t, r == null ? void 0 : r.id, o == null ? void 0 : o.id);
  return {
    start: i,
    end: a,
    control: u,
    bend: x,
    routing: h,
    pathPoints: Mi($i(i, a, v, t.orthogonalVariant, t.orthogonalWaypoints))
  };
}
function Ue(t, e, n, r) {
  const o = 1 - t;
  return { x: o * o * e.x + 2 * o * t * n.x + t * t * r.x, y: o * o * e.y + 2 * o * t * n.y + t * t * r.y };
}
function Kn(t, e) {
  if (!t || !e) return null;
  const n = Math.max(t.start, e.start), r = Math.min(t.end, e.end);
  return n <= r ? { start: n, end: r } : null;
}
function Tn(t, e, n, r) {
  if (Math.abs(e) < 1e-12) return t >= n && t <= r ? { start: 0, end: 1 } : null;
  const o = (n - t) / e, i = (r - t) / e;
  return Kn(
    { start: Math.min(o, i), end: Math.max(o, i) },
    { start: 0, end: 1 }
  );
}
function yr(t, e, n, r) {
  const o = e[0] - t[0], i = e[1] - t[1], a = t[0] - n.x, s = t[1] - n.y, p = o * o + i * i;
  if (p < 1e-12)
    return a * a + s * s <= r * r ? { start: 0, end: 1 } : null;
  const x = 2 * (a * o + s * i), u = a * a + s * s - r * r, y = x * x - 4 * p * u;
  if (y < 0) return null;
  const h = Math.sqrt(y);
  return Kn(
    { start: (-x - h) / (2 * p), end: (-x + h) / (2 * p) },
    { start: 0, end: 1 }
  );
}
function wc(t, e, n, r, o) {
  const i = r.x - n.x, a = r.y - n.y, s = Math.hypot(i, a);
  if (s < 1e-12) return yr(t, e, n, o);
  const p = i / s, x = a / s, u = e[0] - t[0], y = e[1] - t[1], h = t[0] - n.x, v = t[1] - n.y, m = h * p + v * x, w = u * p + y * x, d = h * -x + v * p, c = u * -x + y * p, g = [
    Kn(
      Tn(m, w, 0, s),
      Tn(d, c, -o, o)
    ),
    yr(t, e, n, o),
    yr(t, e, r, o)
  ].filter((f) => f !== null);
  return g.length === 0 ? null : {
    start: Math.min(...g.map((f) => f.start)),
    end: Math.max(...g.map((f) => f.end))
  };
}
function Fo(t, e, n) {
  return [t[0] + (e[0] - t[0]) * n, t[1] + (e[1] - t[1]) * n];
}
function kc(t, e) {
  const n = t[t.length - 1];
  (!n || Math.hypot(e[0] - n[0], e[1] - n[1]) > 1e-9) && t.push([e[0], e[1]]);
}
function Mc(t, e, n, r) {
  let o = n[0][0], i = n[0][1], a = o, s = i;
  for (const [x, u] of n)
    o = Math.min(o, x), i = Math.min(i, u), a = Math.max(a, x), s = Math.max(s, u);
  const p = { ...t, id: e, points: n, x: o, y: i, w: a - o, h: s - i };
  return r && r.length === n.length ? p.pressures = r : delete p.pressures, p;
}
function Sc(t, e) {
  const n = t.slice(0, 480);
  let r = 1, o = `${n}-e${r}`;
  for (; e.has(o); ) o = `${n}-e${++r}`;
  return e.add(o), o;
}
function rn(t, e, n) {
  return (e.x - t.x) * (n.y - t.y) - (e.y - t.y) * (n.x - t.x);
}
function Sn(t, e, n) {
  return Math.abs(rn(e, n, t)) <= 1e-9 && t.x >= Math.min(e.x, n.x) - 1e-9 && t.x <= Math.max(e.x, n.x) + 1e-9 && t.y >= Math.min(e.y, n.y) - 1e-9 && t.y <= Math.max(e.y, n.y) + 1e-9;
}
function $c(t, e, n, r) {
  const o = rn(t, e, n), i = rn(t, e, r), a = rn(n, r, t), s = rn(n, r, e);
  return (o > 0 && i < 0 || o < 0 && i > 0) && (a > 0 && s < 0 || a < 0 && s > 0) ? !0 : Math.abs(o) <= 1e-9 && Sn(n, t, e) || Math.abs(i) <= 1e-9 && Sn(r, t, e) || Math.abs(a) <= 1e-9 && Sn(t, n, r) || Math.abs(s) <= 1e-9 && Sn(e, n, r);
}
function Oo(t, e, n, r) {
  return $c(t, e, n, r) ? 0 : Math.min(
    ce(t.x, t.y, n.x, n.y, r.x, r.y),
    ce(e.x, e.y, n.x, n.y, r.x, r.y),
    ce(n.x, n.y, t.x, t.y, e.x, e.y),
    ce(r.x, r.y, t.x, t.y, e.x, e.y)
  );
}
function Er(t, e, n, r) {
  const o = Tn(t.x, e.x - t.x, n.minX - r, n.maxX + r), i = Tn(t.y, e.y - t.y, n.minY - r, n.maxY + r);
  return Kn(o, i) !== null;
}
function Ic(t, e, n, r, o, i, a) {
  const s = 8 / o;
  if (t.type === "arrow") {
    const m = r + (t.strokeWidth ?? 2.5) / o / 2 + s, w = ee(t, i, a), d = [];
    if (w.routing === "orthogonal" && w.pathPoints && w.pathPoints.length > 1)
      for (let c = 1; c < w.pathPoints.length; c++)
        d.push([w.pathPoints[c - 1], w.pathPoints[c]]);
    else if (w.bend === 0)
      d.push([w.start, w.end]);
    else {
      let c = w.start;
      for (let l = 1; l <= 16; l++) {
        const g = Ue(l / 16, w.start, w.control, w.end);
        d.push([c, g]), c = g;
      }
    }
    return d.some(([c, l]) => Oo(e, n, c, l) <= m);
  }
  const p = En(t, e.x, e.y), x = En(t, n.x, n.y), u = Ut(t);
  if (t.type !== "frame") return Er(p, x, u, r + s);
  const y = r + s, h = [
    { x: u.minX, y: u.minY },
    { x: u.maxX, y: u.minY },
    { x: u.maxX, y: u.maxY },
    { x: u.minX, y: u.maxY }
  ];
  for (let m = 0; m < h.length; m++)
    if (Oo(p, x, h[m], h[(m + 1) % h.length]) <= y) return !0;
  const v = { minX: u.minX, minY: u.minY - 28 / o, maxX: u.maxX, maxY: u.minY };
  return Er(p, x, v, r);
}
function Kr(t, e, n, r, o, i = {}) {
  const a = [], s = Math.max(o, 0.1), p = r / s, x = new Set(t.map((y) => y.id)), u = new Map(t.map((y) => [y.id, y]));
  for (const y of t) {
    if (y.locked) {
      a.push(y);
      continue;
    }
    if (y.type !== "draw" || !y.points) {
      if (!i.inkOnly && Ic(y, e, n, p, s, u, t)) continue;
      a.push(y);
      continue;
    }
    const v = (y.drawMode ?? "pen") === "highlighter" ? (y.strokeWidth ?? 3) * 2.5 : y.strokeWidth ?? 3, m = p + v / 2, w = Ut(y);
    if (!Er(e, n, w, m)) {
      a.push(y);
      continue;
    }
    if (y.points.length === 0) {
      a.push(y);
      continue;
    }
    if (y.points.length === 1) {
      const [$, S] = y.points[0];
      ce($, S, e.x, e.y, n.x, n.y) > m && a.push(y);
      continue;
    }
    const d = y.pressures && y.pressures.length === y.points.length ? y.pressures : null, c = [];
    let l = { points: [], pressures: [] }, g = !1;
    const f = ($, S) => {
      const M = l.points.length;
      kc(l.points, $), l.points.length > M && l.pressures.push(S);
    }, b = ($, S) => d ? d[$ - 1] + (d[$] - d[$ - 1]) * S : 0, k = () => {
      l.points.length > 1 && c.push(l), l = { points: [], pressures: [] };
    };
    for (let $ = 1; $ < y.points.length; $++) {
      const S = y.points[$ - 1], M = y.points[$], X = wc(S, M, e, n, m);
      if (!X) {
        l.points.length === 0 && f(S, b($, 0)), f(M, b($, 1));
        continue;
      }
      if (g = !0, i.wholeStroke) break;
      X.start > 1e-9 && (l.points.length === 0 && f(S, b($, 0)), f(Fo(S, M, X.start), b($, X.start))), k(), X.end < 1 - 1e-9 && (f(Fo(S, M, X.end), b($, X.end)), f(M, b($, 1)));
    }
    if (!g) {
      a.push(y);
      continue;
    }
    i.wholeStroke || (k(), c.forEach(($, S) => {
      const M = S === 0 ? y.id : Sc(y.id, x);
      a.push(Mc(y, M, $.points, d ? $.pressures : void 0));
    }));
  }
  return a;
}
function Cc(t, e, n, r, o, i = {}) {
  return Kr(t, { x: e, y: n }, { x: e, y: n }, r, o, i);
}
function Xc(t, e, n) {
  const r = 6 / n;
  let o = null, i = null;
  const a = [], s = [t.minX, (t.minX + t.maxX) / 2, t.maxX], p = [t.minY, (t.minY + t.maxY) / 2, t.maxY];
  for (const x of e) {
    const u = Mt(x), y = [u.minX, (u.minX + u.maxX) / 2, u.maxX], h = [u.minY, (u.minY + u.maxY) / 2, u.maxY];
    for (const v of s) for (const m of y) {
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
const Yc = 14, zc = (t) => t.type === "draw" || t.type === "arrow";
function Nc(t) {
  const e = [];
  let n = null;
  return t.forEach((r, o) => {
    if (!zc(r)) {
      n = null;
      return;
    }
    n || (n = { zIndex: o + 1, shapes: [] }, e.push(n)), n.shapes.push(r);
  }), e;
}
function Pc({
  visiblePaintOrder: t,
  selected: e,
  shapeById: n,
  allShapes: r,
  camera: o,
  interaction: i,
  eraserPos: a,
  eraserRadius: s = Yc,
  guides: p,
  marquee: x,
  lasso: u,
  strokeColorOf: y
}) {
  const h = `scale(${o.z}) translate(${-o.x}, ${-o.y})`, v = (m) => {
    if (m.type === "draw" && m.points) {
      const O = m.drawMode ?? "pen", A = m.strokeWidth ?? 3, H = y(m), C = Fi(m, o.z), Q = e.has(m.id) && /* @__PURE__ */ I(
        "path",
        {
          "data-canvas-selection-halo": m.id,
          d: C.d,
          fill: "none",
          stroke: dt.blue,
          strokeOpacity: 0.35,
          strokeWidth: (C.filled ? 0 : C.width) + 6 / o.z,
          strokeLinecap: "round",
          strokeLinejoin: "round"
        },
        `${m.id}-halo`
      );
      return /* @__PURE__ */ U(J.Fragment, { children: [
        Q,
        /* @__PURE__ */ I(
          "path",
          {
            "data-canvas-vector-shape-id": m.id,
            "data-canvas-vector-shape-type": "draw",
            "data-canvas-draw-mode": O,
            "data-canvas-stroke-width": A,
            "data-canvas-ink-style": m.inkStyle ?? "smoothed",
            d: C.d,
            fill: C.filled ? H : "none",
            stroke: C.filled ? "none" : H,
            strokeWidth: C.width,
            strokeOpacity: O === "highlighter" ? 0.35 : void 0,
            fillOpacity: O === "highlighter" ? 0.35 : void 0,
            strokeLinecap: "round",
            strokeLinejoin: "round"
          }
        )
      ] }, m.id);
    }
    if (m.type !== "arrow") return null;
    const w = e.has(m.id) ? dt.blue : y(m), d = ee(m, n, r), c = m.strokeWidth ?? 2.5, l = c / o.z, g = Math.max(10, 8 + c * 2), f = Math.max(4, 2 + c), b = g / o.z, k = f / o.z, $ = d.routing === "orthogonal" && d.pathPoints ? d.pathPoints : null, S = $ && $.length > 1;
    let M, X;
    if (S)
      M = Xr($), X = Ii($);
    else if (d.routing === "curved") {
      M = `M ${d.start.x} ${d.start.y} Q ${d.control.x} ${d.control.y} ${d.end.x} ${d.end.y}`;
      const O = Ue(0.94, d.start, d.control, d.end);
      X = Math.atan2(d.end.y - O.y, d.end.x - O.x);
    } else
      M = `M ${d.start.x} ${d.start.y} L ${d.end.x} ${d.end.y}`, X = Math.atan2(d.end.y - d.start.y, d.end.x - d.start.x);
    const N = S && $.length >= 2 ? cn($[0], $[1]) : d.routing === "orthogonal" && d.start.side ? d.start.side === "e" ? 0 : d.start.side === "w" ? Math.PI : d.start.side === "s" ? Math.PI / 2 : -Math.PI / 2 : cn(d.start, d.end), Y = m.strokeStyle === "dashed" ? `${8 / o.z} ${5 / o.z}` : m.strokeStyle === "dotted" ? `${1.5 / o.z} ${4 / o.z}` : void 0, D = (O, A, H, C) => O === "dot" ? /* @__PURE__ */ I("circle", { "data-canvas-arrow-dot-radius": f, cx: A, cy: H, r: k, fill: w }) : O === "none" ? null : /* @__PURE__ */ I(
      "polygon",
      {
        "data-canvas-arrowhead-size": g,
        points: `${A},${H} ${A - b * Math.cos(C - 0.4)},${H - b * Math.sin(C - 0.4)} ${A - b * Math.cos(C + 0.4)},${H - b * Math.sin(C + 0.4)}`,
        fill: w
      }
    );
    return /* @__PURE__ */ U("g", { "data-canvas-vector-shape-id": m.id, "data-canvas-vector-shape-type": "arrow", "data-canvas-routing": d.routing, "data-canvas-stroke-width": c, children: [
      /* @__PURE__ */ I("path", { d: M, fill: "none", stroke: w, strokeWidth: l, strokeLinecap: "round", strokeLinejoin: "round", strokeDasharray: Y }),
      D(m.arrowEnd ?? "arrow", d.end.x, d.end.y, X),
      D(m.arrowStart ?? "none", d.start.x, d.start.y, N + Math.PI)
    ] }, m.id);
  };
  return /* @__PURE__ */ U(Dt, { children: [
    Nc(t).map((m) => /* @__PURE__ */ I("svg", { "data-canvas-vector-run": "true", className: "absolute inset-0 w-full h-full pointer-events-none overflow-visible", style: { zIndex: m.zIndex }, children: /* @__PURE__ */ I("g", { transform: h, children: m.shapes.map(v) }) }, `run-${m.shapes[0].id}`)),
    /* @__PURE__ */ I("svg", { "data-canvas-vector-overlay": "true", className: "absolute inset-0 w-full h-full pointer-events-none overflow-visible", style: { zIndex: t.length + 2 }, children: /* @__PURE__ */ U("g", { transform: h, children: [
      i.kind === "connect" && i.fromId !== void 0 && i.toX !== void 0 && i.toY !== void 0 && (() => {
        const m = n.get(i.fromId);
        if (!m) return null;
        const w = Ee(m, i.toX, i.toY), d = i.hoverId ? n.get(i.hoverId) : null, c = d ? Ee(d, w.x, w.y) : { x: i.toX, y: i.toY }, l = d ? $i(w, c, Wi(r, { id: "__preview" }, m.id, d.id)) : [w, c];
        return /* @__PURE__ */ U("g", { children: [
          /* @__PURE__ */ I("path", { d: Xr(l), stroke: dt.blue, strokeWidth: 2 / o.z, strokeDasharray: `${5 / o.z} ${4 / o.z}` }),
          d ? /* @__PURE__ */ I("rect", { x: Mt(d).minX - 3 / o.z, y: Mt(d).minY - 3 / o.z, width: Mt(d).maxX - Mt(d).minX + 6 / o.z, height: Mt(d).maxY - Mt(d).minY + 6 / o.z, fill: "none", stroke: dt.blue, strokeWidth: 2 / o.z, rx: 6 / o.z }) : /* @__PURE__ */ I("circle", { cx: c.x, cy: c.y, r: 5 / o.z, fill: dt.blue })
        ] });
      })(),
      a && /* @__PURE__ */ I("circle", { cx: a.x, cy: a.y, r: s / o.z, fill: dt.roseSoft, stroke: dt.rose, strokeWidth: 1 / o.z }),
      p.map((m, w) => /* @__PURE__ */ I("line", { x1: m.x1, y1: m.y1, x2: m.x2, y2: m.y2, stroke: dt.pink, strokeWidth: 1 / o.z, strokeDasharray: `${4 / o.z} ${4 / o.z}` }, `guide-${w}`)),
      x && /* @__PURE__ */ I("rect", { x: Math.min(x.startX, x.curX), y: Math.min(x.startY, x.curY), width: Math.abs(x.curX - x.startX), height: Math.abs(x.curY - x.startY), fill: dt.marqueeFill, stroke: dt.blue, strokeWidth: 1 / o.z }),
      u && u.points.length > 1 && /* @__PURE__ */ I(
        "polygon",
        {
          "data-canvas-lasso": "true",
          points: u.points.map((m) => `${m.x},${m.y}`).join(" "),
          fill: dt.marqueeFill,
          stroke: dt.blue,
          strokeWidth: 1.5 / o.z,
          strokeDasharray: `${5 / o.z} ${4 / o.z}`,
          strokeLinejoin: "round"
        }
      )
    ] }) })
  ] });
}
const Ec = 0.1, Tc = 4, _i = 14, Br = { small: 7, medium: _i, large: 28 }, He = { size: "medium", inkOnly: !0, wholeStroke: !1 }, Lc = 4, Ln = ["note", "card", "rect", "ellipse", "text", "image", "triangle", "diamond", "hexagon", "star", "frame"], Dc = ["sans", "serif", "mono", "gothic", "korean", "chosunmyjo", "hdhyundai", "custom"], Fc = /* @__PURE__ */ new Set([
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
]), Oc = [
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
function Bn(t) {
  return t.replace(/[\u0000-\u001f\u007f]/g, "").replace(/[{}\\]/g, "").trim().slice(0, 120);
}
function Ai(t) {
  return Fc.has(t.trim().toLowerCase());
}
function Hi(t) {
  const e = Bn(t);
  return e ? Ai(e) ? e : `"${e.replace(/"/g, '\\"')}"` : "";
}
function Wc(t) {
  return Bn(t).split(",").map((e) => e.trim()).filter(Boolean).map(Hi).filter(Boolean).join(", ");
}
function Ki(t) {
  return Bn(t).split(",").map((e) => e.trim().replace(/^["']|["']$/g, "")).filter(Boolean).join(", ").slice(0, 120);
}
function nn(t) {
  return t.split(",").map((e) => Bn(e).replace(/^["']|["']$/g, "")).filter(Boolean).filter((e) => !Ai(e));
}
const zn = Array.from(/* @__PURE__ */ new Set([
  ...Oc,
  ...nn(se.sans.stack),
  ...nn(se.serif.stack),
  ...nn(se.mono.stack),
  ...nn(se.gothic.stack),
  ...nn(se.korean.stack)
]));
function _c() {
  if (typeof document > "u" || !("fonts" in document) || typeof document.fonts.check != "function")
    return zn;
  const t = zn.filter((e) => {
    const n = Hi(e);
    return n ? document.fonts.check(`12px ${n}`) : !1;
  });
  return t.length > 0 ? t : zn;
}
const Ac = {
  note: 14,
  card: 16,
  text: 20,
  rect: 14,
  ellipse: 14,
  frame: 13,
  arrow: 12
}, Hc = 24, Kc = 28, Bi = 720;
function Rt(t) {
  return t.fontSize ?? Ac[t.type] ?? 14;
}
function Ht(t) {
  var e;
  if (!t.fontFamily) return se.sans.stack;
  if (t.fontFamily === "custom") {
    let n = "";
    try {
      n = Ki(Os(t.customFontFamily ?? ""));
    } catch {
    }
    return Wc(n) || se.sans.stack;
  }
  return ((e = se[t.fontFamily]) == null ? void 0 : e.stack) ?? se.sans.stack;
}
function jt(t) {
  return t.textAlign ? t.textAlign : ["note", "rect", "ellipse", "triangle", "diamond", "hexagon", "star"].includes(t.type) ? "center" : "left";
}
function Bc(t) {
  return t === "serif" || t === "mono" || t === "sans" || t === "custom" || t === "gothic" || t === "korean" || t === "chosunmyjo" || t === "hdhyundai" ? t : "sans";
}
function jc(t) {
  var e, n, r;
  if ((e = t.html) != null && e.includes('<ul data-list-style="dash">')) return "dash";
  if ((n = t.html) != null && n.includes("<ul>")) return "bullet";
  if ((r = t.html) != null && r.includes("<ol>")) return "number";
}
function Rc(t, e) {
  return {
    w: Math.min(Bi, Math.max(Hc, Math.ceil(t))),
    h: Math.max(Kc, Math.ceil(e))
  };
}
function Uc(t, e) {
  const n = t.cloneNode(!0);
  n.removeAttribute("id"), n.removeAttribute("role"), n.removeAttribute("aria-label"), n.removeAttribute("aria-multiline"), n.removeAttribute("contenteditable"), n.removeAttribute("data-seeded"), n.innerHTML = _n(t.innerHTML), (n.textContent || "").length === 0 && (n.innerHTML = "&nbsp;"), Object.assign(n.style, {
    position: "absolute",
    left: "-10000px",
    top: "-10000px",
    width: "max-content",
    minWidth: "0",
    maxWidth: `${Bi}px`,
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
    fontSize: `${Rt(e)}px`,
    fontFamily: Ht(e)
  }), document.body.appendChild(n);
  const r = n.getBoundingClientRect();
  return n.remove(), Rc(r.width, r.height);
}
const ji = 11;
function Gc(t, e, n, r, o) {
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
const Vc = 200, $n = /* @__PURE__ */ new Map();
function qc(t, e, n, r) {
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
    o.innerHTML = t ? _n(t) : "&nbsp;";
  } catch {
    o.innerHTML = "&nbsp;";
  }
  document.body.appendChild(o);
  const i = o.getBoundingClientRect();
  return o.remove(), { width: i.width, height: i.height };
}
function Ri(t) {
  const e = Rt(t);
  if (t.type !== "note") return e;
  const n = Math.max(0, t.w - 24), r = Math.max(0, t.h - 24), o = `${t.fontFamily ?? "sans"}|${t.customFontFamily ?? ""}|${t.textAlign ?? ""}|${t.html ?? ""}|${t.text ?? ""}|${t.w}x${t.h}|${e}`, i = $n.get(o);
  if (i !== void 0) return i;
  const a = Ht(t), s = t.html ? t.html : ae(t.text ?? "").replace(/\n/g, "<br>"), p = Gc(
    s,
    { width: n, height: r },
    e,
    ji,
    (x, u, y) => qc(x, a, u, y)
  );
  return $n.size >= Vc && $n.clear(), $n.set(o, p), p;
}
const Zc = /* @__PURE__ */ new Set(["note", "card", "text", "rect", "ellipse", "triangle", "diamond", "hexagon", "star", "frame", "arrow"]);
function Jc({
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
  return /* @__PURE__ */ U(Dt, { children: [
    t.map((f, b) => {
      const k = { zIndex: b + 1, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` };
      if (f.type === "draw") return null;
      if (f.type === "arrow") {
        const M = ee(f, o, i), X = M.routing === "orthogonal" && M.pathPoints ? Ar(M.pathPoints) : M.routing === "curved" ? Ue(0.5, M.start, M.control, M.end) : { x: (M.start.x + M.end.x) / 2, y: (M.start.y + M.end.y) / 2 }, N = n === f.id, Y = Hn(f), D = e.has(f.id), O = Ge(f).trim(), A = Y || (D ? "관계 입력" : "");
        return !A && !N ? null : /* @__PURE__ */ I("div", { "data-canvas-paint-id": f.id, className: "absolute top-0 left-0 origin-top-left", style: k, children: /* @__PURE__ */ I("div", { "data-canvas-arrow-label-hit-area": !0, className: "absolute flex items-center justify-center", style: { left: X.x - 90, top: X.y - 18, width: 180, height: 36 }, onDoubleClick: (H) => {
          H.stopPropagation(), h(f.id);
        }, children: (A || N) && /* @__PURE__ */ I(
          "div",
          {
            "data-canvas-arrow-label": "true",
            "aria-label": O ? `관계 설명: ${O}` : "관계 설명 입력",
            title: N ? void 0 : O ? "더블클릭하여 관계 설명 편집" : "더블클릭하여 관계 입력",
            className: `px-3 py-1 rounded-full border-2 shadow-sm ${x ? "bg-slate-900 border-slate-600 text-slate-100" : "bg-white border-slate-300 text-slate-800"}`,
            style: {
              fontSize: Rt(f),
              fontFamily: Ht(f),
              maxWidth: "100%",
              minWidth: N ? 120 / r.z : void 0,
              minHeight: N ? 28 / r.z : void 0,
              color: f.textColor
            },
            children: N ? u("text-center whitespace-nowrap") : /* @__PURE__ */ I("span", { dangerouslySetInnerHTML: { __html: A } }, "canvas-view")
          }
        ) }) }, f.id);
      }
      const $ = e.has(f.id), S = Ut(f);
      return /* @__PURE__ */ I("div", { "data-canvas-paint-id": f.id, className: "absolute top-0 left-0 origin-top-left", style: k, children: /* @__PURE__ */ I(
        "div",
        {
          "data-canvas-locked": f.locked ? "true" : void 0,
          "data-canvas-shape-id": f.id,
          "data-canvas-shape-type": f.type,
          "data-canvas-selected": $ ? "true" : void 0,
          "data-canvas-text-align": jt(f),
          "data-canvas-text-color": f.textColor,
          "data-canvas-font-size": Rt(f),
          "data-canvas-font-family": f.fontFamily === "custom" ? f.customFontFamily ?? "custom" : f.fontFamily ?? "sans",
          "data-canvas-manual-size": f.manualSize ? "true" : void 0,
          "data-canvas-group-id": f.groupId,
          "data-canvas-list-kind": jc(f),
          onDoubleClick: (M) => {
            M.stopPropagation(), !f.locked && Zc.has(f.type) && h(f.id);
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
      const b = Ut(f);
      return /* @__PURE__ */ I("div", { "data-canvas-selection-id": f.id, className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ U("div", { className: "absolute", style: { left: b.minX, top: b.minY, width: b.maxX - b.minX, height: b.maxY - b.minY, transform: f.rotation ? `rotate(${f.rotation}rad)` : void 0, transformOrigin: "center" }, children: [
        /* @__PURE__ */ I("div", { "data-canvas-selection-box": "true", className: "absolute -inset-0.5 pointer-events-none", style: { outline: `${2 / r.z}px solid ${dt.blue}` } }),
        /* @__PURE__ */ U(Dt, { children: [
          ["nw", "ne", "sw", "se"].map((k) => /* @__PURE__ */ I("div", { "data-canvas-resize-handle": k, onPointerDown: ($) => w($, f, k), className: "absolute pointer-events-auto z-20 bg-white border-2 border-blue-600 rounded-sm", style: { width: 10 / r.z, height: 10 / r.z, cursor: `${k}-resize`, left: k.includes("w") ? -5 / r.z : void 0, right: k.includes("e") ? -5 / r.z : void 0, top: k.includes("n") ? -5 / r.z : void 0, bottom: k.includes("s") ? -5 / r.z : void 0 } }, k)),
          /* @__PURE__ */ I("div", { onPointerDown: (k) => d(k, f), "data-canvas-rotate-handle": "shape", title: "드래그해서 회전 (Shift로 15도 단위)", className: "absolute pointer-events-auto z-20 bg-blue-600 rounded-full", style: { width: 16 / r.z, height: 16 / r.z, left: "50%", marginLeft: -8 / r.z, top: -32 / r.z, cursor: "grab", touchAction: "none" } })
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
      return /* @__PURE__ */ I("div", { "data-canvas-selection-group": "true", className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ I("div", { className: "absolute", style: { left: k.minX, top: k.minY, width: k.maxX - k.minX, height: k.maxY - k.minY, outline: `${2 / r.z}px solid ${dt.blue}` }, children: b && /* @__PURE__ */ I("div", { "data-canvas-rotate-handle": "selection", onPointerDown: c, title: "드래그해서 회전 (Shift로 15도 단위)", className: "absolute pointer-events-auto bg-blue-600 rounded-full", style: { width: 16 / r.z, height: 16 / r.z, left: "50%", marginLeft: -8 / r.z, top: -32 / r.z, cursor: "grab", touchAction: "none" } }) }) });
    })(),
    p !== !1 && t.filter((f) => Ln.includes(f.type) && (e.has(f.id) || f.id === s || f.locked)).map((f) => {
      const b = Ut(f), k = b.maxX - b.minX, $ = b.maxY - b.minY, S = Math.min(40 / r.z, Math.max(16 / r.z, Math.min(k, $) * 0.6)), M = 10 / r.z;
      return /* @__PURE__ */ I("div", { className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ I("div", { className: "absolute", style: { left: b.minX, top: b.minY, width: k, height: $, transform: f.rotation ? `rotate(${f.rotation}rad)` : void 0, transformOrigin: "center" }, children: ["n", "s", "w", "e"].map((X) => {
        const N = X === "n" ? { left: "50%", top: -S / 2, marginLeft: -S / 2 } : X === "s" ? { left: "50%", bottom: -S / 2, marginLeft: -S / 2 } : X === "w" ? { top: "50%", left: -S / 2, marginTop: -S / 2 } : { top: "50%", right: -S / 2, marginTop: -S / 2 };
        return /* @__PURE__ */ I(
          "div",
          {
            "data-canvas-connect-dot": X,
            onPointerDown: (Y) => l(Y, f),
            title: "드래그해서 연결 (관계 생성)",
            className: "absolute pointer-events-auto z-20 flex items-center justify-center",
            style: { ...N, width: S, height: S, cursor: "crosshair" },
            children: /* @__PURE__ */ I("div", { className: "rounded-full bg-blue-600 border-2 border-white shadow-sm", style: { width: M, height: M } })
          },
          `dot-${X}`
        );
      }) }) }, `connect-${f.id}`);
    }),
    e.size === 1 && i.filter((f) => f.type === "arrow" && !f.locked && e.has(f.id)).map((f) => {
      const b = ee(f, o, i), k = ($, S) => ({
        left: ($.x - r.x) * r.z - S / 2,
        top: ($.y - r.y) * r.z - S / 2
      });
      return /* @__PURE__ */ U(J.Fragment, { children: [
        b.routing === "orthogonal" && b.pathPoints && b.pathPoints.length > 2 ? b.pathPoints.slice(0, -1).map(($, S) => {
          var N;
          const M = (N = b.pathPoints) == null ? void 0 : N[S + 1];
          if (!M) return null;
          const X = { x: ($.x + M.x) / 2, y: ($.y + M.y) / 2 };
          return /* @__PURE__ */ I("div", { "data-canvas-arrow-segment-handle": S, onPointerDown: (Y) => m(Y, f, S), title: "드래그해서 직각선 구간 이동", className: "absolute z-50 pointer-events-auto rounded-sm bg-white border-2 border-blue-600", style: { zIndex: t.length + 3, width: 12, height: 12, ...k(X, 12), cursor: $.x === M.x ? "ew-resize" : "ns-resize" } }, `segment-${S}`);
        }) : b.routing === "curved" && /* @__PURE__ */ I("div", { "data-canvas-arrow-bend-handle": !0, onPointerDown: ($) => v($, f), title: "드래그해서 곡선 휘기", className: "absolute z-50 pointer-events-auto rounded-full bg-white border-2 border-blue-600", style: { zIndex: t.length + 3, width: 10, height: 10, left: (b.start.x + b.end.x) / 2 * r.z - r.x * r.z - 5, top: (b.start.y + b.end.y) / 2 * r.z - r.y * r.z - 10, cursor: "grab" } }),
        ["start", "end"].map(($) => {
          const S = $ === "start" ? b.start : b.end;
          return /* @__PURE__ */ I("div", { "data-canvas-arrow-endpoint": $, onPointerDown: (M) => g(M, f, $), title: "드래그해서 끝점 이동 (노드 위에 놓으면 연결)", className: "absolute z-50 pointer-events-auto bg-white border-2 border-blue-600 rounded-full", style: { zIndex: t.length + 3, width: 12, height: 12, ...k(S, 12), cursor: "grab" } }, $);
        })
      ] }, `arrow-handles-${f.id}`);
    }),
    i.filter((f) => f.locked).map((f) => {
      const b = Ut(f);
      return /* @__PURE__ */ I("div", { "data-canvas-lock-badge": f.id, title: "잠김", "aria-label": "잠긴 개체", className: "absolute pointer-events-none z-40", style: { zIndex: t.length + 4, left: (b.maxX - r.x) * r.z - 18, top: (b.minY - r.y) * r.z + 2 }, children: /* @__PURE__ */ U("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: x ? "#cbd5e1" : "#475569", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
        /* @__PURE__ */ I("rect", { x: "5", y: "11", width: "14", height: "9", rx: "2", fill: x ? "#1e293b" : "#fff" }),
        /* @__PURE__ */ I("path", { d: "M8 11V7a4 4 0 0 1 8 0v4" })
      ] }) }, `lock-badge-${f.id}`);
    }),
    a == null ? void 0 : a.map((f) => /* @__PURE__ */ U("div", { className: "absolute pointer-events-none z-40", style: { zIndex: t.length + 4, left: (f.x - r.x) * r.z, top: (f.y - r.y) * r.z, transform: "translate(-2px, -2px)" }, children: [
      /* @__PURE__ */ I("svg", { width: "20", height: "24", viewBox: "0 0 20 24", children: /* @__PURE__ */ I("path", { d: "M 1 1 L 1 18 L 6 13 L 9 20 L 12 19 L 9 12 L 15 12 Z", fill: f.color, stroke: dt.white, strokeWidth: "1.5", strokeLinejoin: "round" }) }),
      /* @__PURE__ */ I("div", { className: "mt-1 px-1.5 py-0.5 rounded text-[11px] font-medium text-white whitespace-nowrap", style: { background: f.color }, children: f.name })
    ] }, f.id))
  ] });
}
function Qc(t, e, n, r, o) {
  var $;
  const i = ft(null), [a, s] = gt({ width: 380, height: 260 });
  le(() => {
    const S = i.current;
    if (!S) return;
    const M = () => {
      const N = Math.max(1, Math.ceil(S.getBoundingClientRect().width)), Y = Math.max(1, Math.ceil(S.getBoundingClientRect().height));
      s((D) => D.width === N && D.height === Y ? D : { width: N, height: Y });
    };
    if (M(), typeof ResizeObserver > "u") return;
    const X = new ResizeObserver(M);
    return X.observe(S), () => X.disconnect();
  }, [t, n, e]);
  const p = a.width, x = a.height, u = e.reduce((S, M) => {
    const X = Mt(M);
    return {
      minX: Math.min(S.minX, X.minX),
      minY: Math.min(S.minY, X.minY),
      maxX: Math.max(S.maxX, X.maxX),
      maxY: Math.max(S.maxY, X.maxY)
    };
  }, Mt(t)), y = (u.minX - r.x) * r.z, h = (u.minY - r.y) * r.z, v = (u.maxX - r.x) * r.z, m = (u.maxY - r.y) * r.z, w = Math.max(8, o.width - p - 8), d = Math.max(8, o.height - x - 8), c = (S, M) => ({ left: Math.min(Math.max(8, S), w), top: Math.min(Math.max(8, M), d) }), l = [
    c((y + v) / 2 - p / 2, h - x - 12),
    c((y + v) / 2 - p / 2, m + 12),
    c((o.width - p) / 2, 12),
    c(y - p - 12, h + (m - h - x) / 2),
    c(v + 12, h + (m - h - x) / 2)
  ], g = n.map((S) => {
    const M = Mt(S);
    return { left: (M.minX - r.x) * r.z, top: (M.minY - r.y) * r.z, right: (M.maxX - r.x) * r.z, bottom: (M.maxY - r.y) * r.z };
  });
  if (t.type === "arrow") {
    const S = ee(t, new Map(n.map((Y) => [Y.id, Y])), n), M = S.routing === "orthogonal" && S.pathPoints ? Ar(S.pathPoints) : { x: (S.start.x + S.end.x) / 2, y: (S.start.y + S.end.y) / 2 }, X = 180 * r.z, N = 36 * r.z;
    g.push({
      left: (M.x - r.x) * r.z - X / 2,
      top: (M.y - r.y) * r.z - N / 2,
      right: (M.x - r.x) * r.z + X / 2,
      bottom: (M.y - r.y) * r.z + N / 2
    });
  }
  const f = l[0], b = (S, M) => {
    const X = Math.max(0, Math.min(S.left + p, M.right) - Math.max(S.left, M.left)), N = Math.max(0, Math.min(S.top + x, M.bottom) - Math.max(S.top, M.top));
    return X * N;
  }, k = (($ = l.map((S) => ({
    candidate: S,
    overlap: g.reduce((M, X) => M + b(S, X), 0),
    distance: Math.hypot(S.left - f.left, S.top - f.top)
  })).sort((S, M) => S.overlap - M.overlap || S.distance - M.distance)[0]) == null ? void 0 : $.candidate) ?? f;
  return { inspectorRef: i, position: k };
}
function jr(t) {
  var e;
  return t.type === "card" && ((e = t.category) == null ? void 0 : e.toLowerCase()) === "diagram";
}
function tl(t) {
  const e = t.type === "image" ? [] : ["color"];
  return t.type === "arrow" ? e.push("arrow") : t.type !== "image" && t.type !== "draw" && e.push("text"), e.push("arrange"), jr(t) && e.push("diagram"), e;
}
function Ku(t) {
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
const el = "#3b82f6";
function Pe(t, e, n) {
  return Math.min(n, Math.max(e, t));
}
function Nn(t) {
  return Math.round(Pe(t, 0, 255)).toString(16).padStart(2, "0");
}
function nl(t) {
  const e = t.trim().endsWith("%"), n = Number.parseFloat(t);
  return Number.isFinite(n) ? e ? n * 2.55 : n : 0;
}
function an(t) {
  var i, a;
  const e = t.trim().toLowerCase(), n = (i = e.match(/^#([0-9a-f]{3,8})$/i)) == null ? void 0 : i[1];
  if (n)
    return n.length === 3 || n.length === 4 ? `#${n.slice(0, 3).split("").map((s) => `${s}${s}`).join("")}` : `#${n.slice(0, 6)}`;
  const r = (a = e.match(/^rgba?\(([^)]+)\)$/)) == null ? void 0 : a[1];
  if (r) {
    const s = r.split(/[,/\s]+/).filter(Boolean).slice(0, 3).map(nl);
    if (s.length === 3) return `#${s.map(Nn).join("")}`;
  }
  return {
    black: "#000000",
    blue: "#0000ff",
    green: "#008000",
    red: "#ff0000",
    white: "#ffffff",
    yellow: "#ffff00"
  }[e] ?? el;
}
function Wo(t) {
  const e = an(t).slice(1), n = Number.parseInt(e.slice(0, 2), 16) / 255, r = Number.parseInt(e.slice(2, 4), 16) / 255, o = Number.parseInt(e.slice(4, 6), 16) / 255, i = Math.max(n, r, o), a = Math.min(n, r, o), s = i - a;
  let p = 0;
  return s !== 0 && (i === n ? p = 60 * ((r - o) / s % 6) : i === r ? p = 60 * ((o - n) / s + 2) : p = 60 * ((n - r) / s + 4)), p < 0 && (p += 360), { hue: p, saturation: i === 0 ? 0 : s / i, value: i };
}
function _o({ hue: t, saturation: e, value: n }) {
  const r = (t % 360 + 360) % 360, o = n * e, i = o * (1 - Math.abs(r / 60 % 2 - 1)), a = n - o;
  let s = 0, p = 0, x = 0;
  return r < 60 ? [s, p, x] = [o, i, 0] : r < 120 ? [s, p, x] = [i, o, 0] : r < 180 ? [s, p, x] = [0, o, i] : r < 240 ? [s, p, x] = [0, i, o] : r < 300 ? [s, p, x] = [i, 0, o] : [s, p, x] = [o, 0, i], `#${Nn((s + a) * 255)}${Nn((p + a) * 255)}${Nn((x + a) * 255)}`;
}
function rl(t, e) {
  return Math.abs(t.hue - e.hue) < 0.01 && Math.abs(t.saturation - e.saturation) < 1e-3 && Math.abs(t.value - e.value) < 1e-3;
}
function Ui({ value: t, onChange: e }) {
  const [n, r] = gt(() => Wo(t)), o = ft(null), i = ft(null), a = ft(null);
  Tt(() => {
    const l = Wo(t);
    r((g) => rl(g, l) ? g : l);
  }, [t]);
  const s = (l) => {
    r(l), e(_o(l));
  }, p = (l) => {
    var $;
    const g = ($ = o.current) == null ? void 0 : $.getBoundingClientRect();
    if (!g) return;
    const f = l.clientX - (g.left + g.width / 2), b = l.clientY - (g.top + g.height / 2), k = Math.atan2(b, f) * 180 / Math.PI + 90;
    s({ ...n, hue: (k + 360) % 360 });
  }, x = (l) => {
    var f;
    const g = (f = i.current) == null ? void 0 : f.getBoundingClientRect();
    g && s({
      ...n,
      saturation: Pe((l.clientX - g.left) / g.width, 0, 1),
      value: Pe(1 - (l.clientY - g.top) / g.height, 0, 1)
    });
  }, u = (l, g) => {
    var f, b;
    g.button !== 0 && g.pointerType !== "touch" || (g.preventDefault(), g.stopPropagation(), a.current = l, (b = (f = g.currentTarget).setPointerCapture) == null || b.call(f, g.pointerId), l === "hue" ? p(g) : x(g));
  }, y = (l) => {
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
  }, d = _o({ hue: n.hue, saturation: 1, value: 1 }), c = (l) => s({ ...n, hue: (n.hue + l + 360) % 360 });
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
          /* @__PURE__ */ I("div", { className: "canvas-color-wheel-core", style: { background: t } }),
          /* @__PURE__ */ I("span", { className: "canvas-color-wheel-hue-marker", style: { left: w.left, top: w.top } })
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
        style: { backgroundColor: d },
        onPointerDown: (l) => u("sv", l),
        onPointerMove: y,
        onPointerUp: h,
        onKeyDown: (l) => {
          const g = l.shiftKey ? 0.1 : 0.02;
          l.key === "ArrowLeft" && (l.preventDefault(), s({ ...n, saturation: Pe(n.saturation - g, 0, 1) })), l.key === "ArrowRight" && (l.preventDefault(), s({ ...n, saturation: Pe(n.saturation + g, 0, 1) })), l.key === "ArrowDown" && (l.preventDefault(), s({ ...n, value: Pe(n.value - g, 0, 1) })), l.key === "ArrowUp" && (l.preventDefault(), s({ ...n, value: Pe(n.value + g, 0, 1) }));
        },
        children: /* @__PURE__ */ I("span", { className: "canvas-color-wheel-sv-marker", style: { left: `${n.saturation * 100}%`, top: `${(1 - n.value) * 100}%` } })
      }
    ),
    /* @__PURE__ */ U("div", { className: "canvas-color-wheel-value", "aria-live": "polite", children: [
      /* @__PURE__ */ I("span", { className: "canvas-color-wheel-preview", style: { background: t }, "aria-hidden": "true" }),
      /* @__PURE__ */ I("span", { children: an(t).toUpperCase() })
    ] })
  ] });
}
function ol({ s: t, isDarkMode: e, editing: n, installedFontFamilies: r, patchSelected: o, applyFormat: i, applyList: a, applyCustomFontFamily: s }) {
  const p = Rt(t), x = e ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100";
  return /* @__PURE__ */ U(Dt, { children: [
    "      ",
    /* @__PURE__ */ U("div", { className: "flex flex-wrap items-center gap-2 pointer-events-none", children: [
      /* @__PURE__ */ I("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "텍스트" }),
      /* @__PURE__ */ U("label", { title: "글씨 색", className: "pointer-events-auto w-8 h-8 rounded-lg border relative overflow-hidden cursor-pointer flex items-center justify-center text-[11px] font-bold shadow-sm", style: { background: ke(t), color: dt.white, mixBlendMode: "normal" }, children: [
        /* @__PURE__ */ I("span", { "aria-hidden": "true", children: "A" }),
        /* @__PURE__ */ I("input", { "data-canvas-control": "text-color", type: "color", "aria-label": "글씨 색", value: t.textColor ?? ke(t), onChange: (u) => o({ textColor: u.target.value }), className: "absolute inset-0 opacity-0 cursor-pointer" })
      ] }),
      /* @__PURE__ */ U("div", { className: `pointer-events-none flex items-center gap-0.5 px-1 rounded-lg border ${e ? "border-slate-700 bg-slate-950/60" : "border-slate-200 bg-slate-50"}`, children: [
        /* @__PURE__ */ I("span", { className: "px-1 text-[10px] font-medium opacity-60", children: "크기" }),
        /* @__PURE__ */ I("button", { type: "button", title: "글씨 작게", "aria-label": "글씨 작게", onClick: () => o({ fontSize: Math.max(8, p - 2) }), className: `pointer-events-auto w-7 h-7 rounded-md flex items-center justify-center ${x}`, children: /* @__PURE__ */ I(ts, { className: "w-3.5 h-3.5" }) }),
        /* @__PURE__ */ I("span", { className: "pointer-events-none w-8 text-center text-xs font-semibold tabular-nums", children: p }),
        /* @__PURE__ */ I("button", { type: "button", title: "글씨 크게", "aria-label": "글씨 크게", onClick: () => o({ fontSize: Math.min(96, p + 2) }), className: `pointer-events-auto w-7 h-7 rounded-md flex items-center justify-center ${x}`, children: /* @__PURE__ */ I(es, { className: "w-3.5 h-3.5" }) })
      ] }),
      /* @__PURE__ */ U("label", { className: `pointer-events-auto relative flex items-center h-8 rounded-lg border ${e ? "bg-slate-950 border-slate-700" : "bg-white border-slate-200"}`, children: [
        /* @__PURE__ */ I("select", { title: "글꼴", "aria-label": "글꼴", value: t.fontFamily ?? "sans", onChange: (u) => {
          const y = Bc(u.target.value);
          o(y === "custom" ? { fontFamily: "custom", customFontFamily: t.customFontFamily } : { fontFamily: y, customFontFamily: void 0 });
        }, className: `h-full min-w-20 appearance-none bg-transparent rounded-lg text-xs font-medium pl-2 pr-7 outline-none ${e ? "text-slate-200" : "text-slate-700"}`, children: Dc.map((u) => /* @__PURE__ */ I("option", { value: u, className: e ? "bg-slate-900 text-slate-200" : "bg-white text-slate-800", children: se[u].label }, u)) }),
        /* @__PURE__ */ I(ns, { className: "pointer-events-none absolute right-1.5 w-3.5 h-3.5 opacity-60" })
      ] }),
      t.fontFamily === "custom" && /* @__PURE__ */ U(Dt, { children: [
        /* @__PURE__ */ I("input", { type: "text", list: `canvas-font-families-${t.id}`, title: "폰트 직접입력", "aria-label": "폰트 직접입력", defaultValue: t.customFontFamily ?? "", onBlur: (u) => s(u.target.value), onChange: (u) => u.currentTarget.value && s(u.currentTarget.value), onKeyDown: (u) => {
          u.key === "Enter" && (u.preventDefault(), s(u.currentTarget.value));
        }, onDoubleClick: (u) => u.stopPropagation(), onPointerDown: (u) => u.stopPropagation(), placeholder: "Noto Sans KR", className: `pointer-events-auto h-8 w-44 rounded-lg border px-2 text-xs ${e ? "bg-slate-950 border-slate-700" : "bg-white border-slate-200"}` }),
        /* @__PURE__ */ I("datalist", { id: `canvas-font-families-${t.id}`, children: r.map((u) => /* @__PURE__ */ I("option", { value: u }, u)) })
      ] })
    ] }),
    /* @__PURE__ */ U("div", { className: `flex flex-wrap items-center gap-2 pt-1.5 border-t pointer-events-none ${e ? "border-slate-700" : "border-slate-100"}`, children: [
      /* @__PURE__ */ I("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "문단" }),
      /* @__PURE__ */ I("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [["left", di, "왼쪽 정렬"], ["center", hi, "가운데 정렬"], ["right", fi, "오른쪽 정렬"]].map(([u, y, h]) => /* @__PURE__ */ I("button", { type: "button", "aria-label": h, title: h, onClick: () => o({ textAlign: u }), className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${jt(t) === u ? "bg-blue-600 text-white shadow-sm" : x}`, children: /* @__PURE__ */ I(y, { className: "w-4 h-4" }) }, u)) }),
      n && /* @__PURE__ */ U(Dt, { children: [
        /* @__PURE__ */ I("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "목록" }),
        /* @__PURE__ */ I("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [["bullet", rs, "글머리표 목록"], ["dash", null, "대시 목록"], ["number", os, "번호 목록"]].map(([u, y, h]) => /* @__PURE__ */ I("button", { type: "button", onClick: () => a(u), "aria-label": h, title: h, className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${x}`, children: y ? /* @__PURE__ */ I(y, { className: "w-4 h-4" }) : /* @__PURE__ */ I("span", { className: "text-base leading-none", children: "–" }) }, u)) }),
        /* @__PURE__ */ I("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [{ cmd: "bold", Icon: is, label: "굵게" }, { cmd: "italic", Icon: as, label: "기울임" }, { cmd: "underline", Icon: ss, label: "밑줄" }].map(({ cmd: u, Icon: y, label: h }) => /* @__PURE__ */ I("button", { type: "button", onClick: () => i(u), "aria-label": h, title: h, className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${x}`, children: /* @__PURE__ */ I(y, { className: "w-4 h-4" }) }, u)) })
      ] })
    ] })
  ] });
}
const il = [2, 4, 6, 8], Ao = Math.PI / 12;
function al(t) {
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
      return Gi(t);
  }
}
function Ho(t) {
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
      return Gi(t);
  }
}
function Gi(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function br(t) {
  return t.type === "note" || t.type === "card" || t.type === "rect" || t.type === "ellipse" || t.type === "triangle" || t.type === "diamond" || t.type === "hexagon" || t.type === "star";
}
function Ko(t) {
  return t.type === "draw" || t.type === "arrow" || t.type === "frame" || t.type === "rect" || t.type === "ellipse" || t.type === "triangle" || t.type === "diamond" || t.type === "hexagon" || t.type === "star";
}
function sl({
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
  setActiveColor: y,
  patchSelected: h,
  applyFormat: v,
  applyList: m,
  applyCustomFontFamily: w,
  onClose: d
}) {
  var T;
  const c = a ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100", l = e.length > 1, g = e.some((P) => !!P.groupId), f = t.type === "draw", b = f || Ko(t) && !br(t) ? "stroke" : br(t) ? "fill" : "text", [k, $] = gt(b), [S, M] = gt("");
  le(() => $(b), [b, t.id]);
  const X = k === "text" ? ke(t) : k === "stroke" ? t.strokeColor ?? (t.color ? St[t.color].border : dt.ink) : Re(t);
  le(() => M(an(X).toUpperCase()), [X]);
  const N = an(X), Y = (P) => {
    h(f || k === "stroke" ? { strokeColor: P } : k === "text" ? { textColor: P } : { fillColor: P });
  }, D = (P) => {
    y(P), h(f || k === "stroke" ? { color: P, strokeColor: void 0 } : k === "text" ? { textColor: St[P].text } : { color: P, fillColor: void 0 }), u(!1);
  }, { inspectorRef: O, position: A } = Qc(t, e, r, o, i), H = e.every(al), Q = new Set(e.map(Ho)).size === 1 ? Ho(t) : void 0, st = tl(t), ot = t.type === "image" ? "arrange" : t.type === "arrow" ? "arrow" : st[0] ?? "color", [et, ht] = gt(ot);
  le(() => {
    st.includes(et) || ht(ot);
  }, [ot, st, et]);
  const mt = t.type === "arrow" && !!((T = t.orthogonalWaypoints) != null && T.length), W = t.type === "arrow" ? t.arrowStart ?? "none" : "none", F = t.type === "arrow" ? t.arrowEnd ?? "arrow" : "arrow", K = (P, V, z, B, q = B) => /* @__PURE__ */ I("button", { type: "button", title: B, "aria-label": q, onClick: z, className: `h-7 min-w-9 px-2 rounded text-[11px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 ${V ? "bg-blue-600 text-white" : c}`, children: P }), G = (P, V = "") => /* @__PURE__ */ I("span", { className: `px-1 text-[10px] font-semibold tracking-wide opacity-60 ${V}`, children: P }), Z = (P, V, z, B, q = !1) => /* @__PURE__ */ I(
    "button",
    {
      type: "button",
      title: V,
      "aria-label": V,
      disabled: !B,
      onClick: z,
      className: `w-8 h-8 rounded-lg flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default ${q ? "text-rose-500 hover:bg-rose-500/10" : c}`,
      children: /* @__PURE__ */ I(P, { className: "w-4 h-4" })
    }
  ), nt = { color: "색상", text: "텍스트", arrow: "선", arrange: "정렬", diagram: "Diagram" };
  return /* @__PURE__ */ U("div", { ref: O, "data-canvas-inspector": f ? "draw" : "text", className: `absolute z-40 pointer-events-auto flex flex-col gap-1.5 p-2 rounded-xl border shadow-xl backdrop-blur-sm max-w-[calc(100vw-2rem)] ${a ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-200 text-slate-700"}`, style: { left: A.left, top: A.top }, onPointerDown: (P) => {
    P.stopPropagation();
    const V = P.target instanceof Element ? P.target : null;
    V != null && V.closest("input, select, textarea") || P.preventDefault();
  }, onClick: (P) => P.stopPropagation(), children: [
    l ? /* @__PURE__ */ U("div", { className: "flex items-center gap-1 px-1 text-[11px] font-semibold opacity-70", children: [
      /* @__PURE__ */ U("span", { className: "flex-1", children: [
        e.length,
        "개 선택됨"
      ] }),
      d && /* @__PURE__ */ I("button", { type: "button", title: "설정 닫기", "aria-label": "설정 닫기", onClick: d, className: `w-10 h-10 rounded-lg flex items-center justify-center ${c}`, children: "×" })
    ] }) : /* @__PURE__ */ U("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ I("div", { className: "flex flex-wrap items-center gap-1 pointer-events-auto flex-1", role: "tablist", "aria-label": "선택 개체 도구 그룹", children: st.map((P) => /* @__PURE__ */ I("button", { type: "button", role: "tab", "aria-selected": et === P, onClick: () => ht(P), className: `h-7 px-2.5 rounded-lg text-[11px] font-semibold transition-colors ${et === P ? "bg-blue-600 text-white" : c}`, children: nt[P] }, P)) }),
      d && /* @__PURE__ */ I("button", { type: "button", title: "설정 닫기", "aria-label": "설정 닫기", onClick: d, className: `w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${c}`, children: "×" })
    ] }),
    /* @__PURE__ */ U("div", { className: "relative flex items-center gap-1.5 pointer-events-none", style: { display: l || et === "color" ? void 0 : "none" }, children: [
      /* @__PURE__ */ I("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: f ? "그리기" : "색상" }),
      /* @__PURE__ */ I("button", { type: "button", title: f ? "그리기 무지개 컬러휠" : "무지개 컬러휠", "aria-label": f ? "그리기 무지개 컬러휠" : "무지개 컬러휠", onClick: () => u((P) => !P), className: `pointer-events-auto w-8 h-8 rounded-lg border flex items-center justify-center transition-colors ${a ? "border-slate-700 hover:bg-slate-800" : "border-slate-200 hover:bg-slate-50"}`, children: /* @__PURE__ */ I("span", { className: "canvas-color-wheel-trigger", "aria-hidden": "true", children: /* @__PURE__ */ I("span", { className: "canvas-color-wheel-trigger-dot", style: { background: N } }) }) }),
      p && /* @__PURE__ */ U("div", { "data-canvas-color-popover": !0, className: `pointer-events-auto absolute left-0 top-10 z-50 flex flex-col gap-2 p-2.5 rounded-xl border shadow-xl ${a ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`, children: [
        !f && /* @__PURE__ */ U("div", { className: "canvas-color-targets", role: "tablist", "aria-label": "세부 색상 대상", children: [
          br(t) && /* @__PURE__ */ I("button", { type: "button", role: "tab", "aria-selected": k === "fill", onClick: () => $("fill"), className: k === "fill" ? "is-active" : "", children: "배경" }),
          Ko(t) && /* @__PURE__ */ I("button", { type: "button", role: "tab", "aria-selected": k === "stroke", onClick: () => $("stroke"), className: k === "stroke" ? "is-active" : "", children: "선" }),
          /* @__PURE__ */ I("button", { type: "button", role: "tab", "aria-selected": k === "text", onClick: () => $("text"), className: k === "text" ? "is-active" : "", children: "글씨" })
        ] }),
        /* @__PURE__ */ I("div", { className: "canvas-color-presets", "aria-label": "기본 색상", children: An.map((P) => /* @__PURE__ */ I("button", { type: "button", title: St[P].label, "aria-label": `색 ${St[P].label}`, onClick: () => D(P), className: "canvas-color-preset", style: { background: St[P].bg, borderColor: St[P].border, outline: t.color === P && !t.fillColor && !t.strokeColor ? `2px solid ${dt.blue}` : void 0, outlineOffset: 1 } }, P)) }),
        /* @__PURE__ */ I(Ui, { value: X, onChange: Y }),
        /* @__PURE__ */ U("label", { className: "canvas-color-hex", children: [
          /* @__PURE__ */ I("span", { children: "#" }),
          /* @__PURE__ */ I(
            "input",
            {
              "data-canvas-control": "color-hex",
              type: "text",
              inputMode: "text",
              "aria-label": "HEX 색상",
              value: S.replace(/^#/, ""),
              onChange: (P) => {
                const V = P.currentTarget.value.replace(/[^0-9a-f]/gi, "").slice(0, 6);
                M(`#${V}`.toUpperCase()), V.length === 6 && Y(`#${V}`);
              },
              onBlur: () => M(an(X).toUpperCase()),
              onPointerDown: (P) => P.stopPropagation(),
              className: "canvas-color-hex-input"
            }
          )
        ] })
      ] })
    ] }),
    !l && et !== "color" && !f && /* @__PURE__ */ U(Dt, { children: [
      et === "text" && /* @__PURE__ */ I(ol, { s: t, isDarkMode: a, editing: s, installedFontFamilies: x, patchSelected: h, applyFormat: v, applyList: m, applyCustomFontFamily: w }),
      (et === "arrange" && t.type === "card" || et === "arrow" && t.type === "arrow") && /* @__PURE__ */ U("div", { className: `flex flex-wrap items-center gap-2 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
        t.type === "card" && /* @__PURE__ */ U(Dt, { children: [
          /* @__PURE__ */ I("div", { className: `w-px h-6 ${a ? "bg-slate-700" : "bg-slate-200"}` }),
          /* @__PURE__ */ I("input", { type: "text", title: "카드 Type", "aria-label": "카드 Type", value: t.category ?? "", placeholder: "TYPE", onPointerDown: (P) => P.stopPropagation(), onChange: (P) => h({ category: P.target.value.toUpperCase() }), className: `h-7 w-24 rounded text-[11px] px-1.5 border uppercase ${a ? "bg-slate-950 border-slate-700 text-slate-200" : "bg-white border-slate-200 text-slate-700"}` })
        ] }),
        t.type === "arrow" && /* @__PURE__ */ U("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ U("div", { className: "flex items-center gap-1", children: [
            G("경로"),
            K("직선", (t.routing ?? "straight") === "straight", () => h({ routing: "straight", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직선"),
            K("직각", t.routing === "orthogonal", () => h({ routing: "orthogonal", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직각: 자동으로 장애물 회피"),
            K("곡선", (t.routing ?? "") === "curved", () => h({ routing: "curved", bend: t.bend || 60, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "곡선"),
            mt && K("자동", !1, () => h({ routing: "orthogonal", orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직각 경로를 자동으로 다시 계산")
          ] }),
          /* @__PURE__ */ U("div", { className: "flex items-center gap-1", children: [
            G("선"),
            K("—", (t.strokeStyle ?? "solid") === "solid", () => h({ strokeStyle: "solid" }), "실선"),
            K("- -", t.strokeStyle === "dashed", () => h({ strokeStyle: "dashed" }), "파선"),
            K("···", t.strokeStyle === "dotted", () => h({ strokeStyle: "dotted" }), "점선")
          ] }),
          /* @__PURE__ */ U("div", { className: "flex items-center gap-1", children: [
            G("시작"),
            K(W === "none" ? "○" : W === "dot" ? "●" : "◀", W !== "none", () => h({ arrowStart: W === "none" ? "arrow" : W === "arrow" ? "dot" : "none" }), "시작점 표식", `시작점 표식: ${W === "none" ? "없음" : W === "dot" ? "점" : "화살표"}`)
          ] }),
          /* @__PURE__ */ U("div", { className: "flex items-center gap-1", children: [
            G("끝"),
            K(F === "none" ? "○" : F === "dot" ? "●" : "▶", F !== "none", () => h({ arrowEnd: F === "arrow" ? "dot" : F === "dot" ? "none" : "arrow" }), "끝점 표식", `끝점 표식: ${F === "none" ? "없음" : F === "dot" ? "점" : "화살표"}`)
          ] })
        ] })
      ] }),
      et === "diagram" && /* @__PURE__ */ I("div", { className: `pt-1.5 border-t text-[11px] opacity-70 ${a ? "border-slate-700" : "border-slate-100"}`, children: "Mermaid 소스는 오른쪽 Diagram 편집기에서 수정할 수 있습니다." })
    ] }),
    (l || et === "arrange") && /* @__PURE__ */ U("div", { className: "flex flex-wrap items-center gap-1 pointer-events-auto", children: [
      Z(us, "맨 앞으로", () => n.reorderSelected("front"), !0),
      Z(gi, "앞으로", () => n.reorderSelected("forward"), !0),
      Z(vi, "뒤로", () => n.reorderSelected("backward"), !0),
      Z(ds, "맨 뒤로", () => n.reorderSelected("back"), !0)
    ] }),
    H && (l || et === "color" || et === "arrow") && /* @__PURE__ */ U("div", { className: `flex flex-wrap items-center gap-1 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
      G("굵기"),
      il.map((P) => /* @__PURE__ */ I(J.Fragment, { children: K(String(P), Q === P, () => h({ strokeWidth: P }), `굵기 ${P}`) }, P))
    ] }),
    /* @__PURE__ */ U("div", { className: `canvas-selection-actions flex flex-wrap items-center gap-1 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
      G("선택", "canvas-selection-label"),
      /* @__PURE__ */ U("div", { className: "canvas-selection-action-buttons flex flex-wrap items-center gap-1 pointer-events-auto", children: [
        Z(mi, "그룹 (Ctrl+G)", n.group, l),
        Z(cs, "그룹 해제 (Ctrl+Shift+G)", n.ungroup, g),
        Z(ls, "복사 (Ctrl+C)", n.copySelected, !0),
        Z(hs, "붙여넣기 (Ctrl+V)", () => {
          n.pasteClipboard();
        }, !0),
        Z(Cr, "복제", n.duplicateSelected, !0),
        Z(pi, "잠금/잠금 해제 (⇧⌘L)", n.toggleLocked, !0),
        Z(fs, "왼쪽으로 15도 회전", () => n.rotateSelected(-Ao), !0),
        Z(yi, "오른쪽으로 15도 회전", () => n.rotateSelected(Ao), !0),
        Z(ms, "회전 초기화", () => n.rotateSelected(0), !0),
        Z(xi, "삭제 (Delete)", n.deleteSelected, !0, !0)
      ] })
    ] })
  ] });
}
const cl = [2, 4, 6, 8], ll = ["small", "medium", "large"], Bo = { small: "작게", medium: "보통", large: "크게" }, In = 28, At = 36, ul = [
  { tool: "draw", label: "펜", Icon: xs },
  { tool: "highlighter", label: "형광펜", Icon: gs },
  { tool: "eraser", label: "지우개", Icon: vs },
  { tool: "lasso", label: "올가미 선택", Icon: ys }
], Vi = "chois_canvas_strip_layout", jo = { orientation: "horizontal", position: null };
function dl() {
  try {
    const t = typeof window > "u" ? null : window.localStorage.getItem(Vi);
    if (!t) return jo;
    const e = JSON.parse(t), n = e.orientation === "vertical" ? "vertical" : "horizontal", r = e.position && Number.isFinite(e.position.x) && Number.isFinite(e.position.y) ? { x: e.position.x, y: e.position.y } : null;
    return { orientation: n, position: r };
  } catch {
    return jo;
  }
}
function Ro(t) {
  try {
    typeof window < "u" && window.localStorage.setItem(Vi, JSON.stringify(t));
  } catch {
  }
}
function wr(t, e, n) {
  return {
    x: Math.round(Math.min(Math.max(8, t.x), Math.max(8, n.width - e.width - 8))),
    y: Math.round(Math.min(Math.max(8, t.y), Math.max(8, n.height - e.height - 8)))
  };
}
function hl(t) {
  return t === "draw" || t === "highlighter" || t === "eraser" || t === "lasso";
}
function Tr(t, e) {
  return { boxShadow: `0 0 0 2px ${e ? "#0f172a" : "#ffffff"}, 0 0 0 4px ${t}` };
}
function fl({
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
  onSelectStrokeWidth: y,
  onSelectTool: h,
  eraserSettings: v,
  onSelectEraserSettings: m,
  holdToShape: w,
  onSelectHoldToShape: d
}) {
  const [c, l] = gt(null), [g, f] = gt(dl), b = ft(null), k = ft(null), $ = hl(t), S = g.orientation === "vertical", M = (T) => {
    f(T), Ro(T);
  }, X = () => {
    const T = b.current, P = (T == null ? void 0 : T.offsetParent) ?? (T == null ? void 0 : T.parentElement);
    return !T || !P ? null : { wrapper: T.getBoundingClientRect(), container: P.getBoundingClientRect() };
  };
  le(() => {
    if (!$ || !g.position) return;
    const T = X();
    if (!T || T.container.width === 0) return;
    const P = wr(g.position, T.wrapper, T.container);
    (P.x !== g.position.x || P.y !== g.position.y) && M({ ...g, position: P });
  });
  const N = (T) => {
    const P = X();
    if (P) {
      T.preventDefault(), k.current = {
        pointerId: T.pointerId,
        startX: T.clientX,
        startY: T.clientY,
        originX: P.wrapper.left - P.container.left,
        originY: P.wrapper.top - P.container.top
      };
      try {
        T.currentTarget.setPointerCapture(T.pointerId);
      } catch {
      }
    }
  }, Y = (T) => {
    const P = k.current;
    if (!P || P.pointerId !== T.pointerId) return;
    const V = X();
    if (!V) return;
    const z = wr(
      { x: P.originX + T.clientX - P.startX, y: P.originY + T.clientY - P.startY },
      V.wrapper,
      V.container
    );
    f((B) => ({ ...B, position: z }));
  }, D = (T) => {
    !k.current || k.current.pointerId !== T.pointerId || (k.current = null, f((P) => (Ro(P), P)));
  }, O = (T) => {
    const P = T.shiftKey ? 64 : 16, V = { ArrowLeft: [-P, 0], ArrowRight: [P, 0], ArrowUp: [0, -P], ArrowDown: [0, P] }[T.key];
    if (T.key === "Home") {
      T.preventDefault(), M({ ...g, position: null });
      return;
    }
    if (!V) return;
    const z = X();
    if (!z) return;
    T.preventDefault();
    const B = g.position ?? { x: z.wrapper.left - z.container.left, y: z.wrapper.top - z.container.top };
    M({ ...g, position: wr({ x: B.x + V[0], y: B.y + V[1] }, z.wrapper, z.container) });
  };
  if (!$) return null;
  const A = g.position ? g.position.x > (typeof window > "u" ? 0 : window.innerWidth / 2) : !0, H = t === "draw" || t === "highlighter", C = t === "eraser", Q = n ?? St[e].border, st = t === "highlighter", ot = H ? c : null, et = (T) => l((P) => P === T ? null : T), ht = x ? "bg-slate-900/90 border-slate-700 text-slate-200 shadow-slate-950/40" : "bg-white/90 border-slate-200 text-slate-700 shadow-slate-300/40", mt = x ? "hover:bg-slate-800 text-slate-300" : "hover:bg-slate-100 text-slate-700", W = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500", F = /* @__PURE__ */ I(
    "span",
    {
      "aria-hidden": "true",
      style: { width: S ? 24 : 1, height: S ? 1 : 24, flex: "none", alignSelf: "center", background: x ? "#334155" : "#e2e8f0" }
    }
  ), K = (T, P, V = 0) => S ? { display: "grid", gridTemplateColumns: `repeat(${P}, auto)`, gap: T, padding: V, justifyContent: "center", flex: "none" } : { display: "flex", alignItems: "center", gap: T, padding: V, flex: "none" }, G = { background: "#2563eb", color: "#ffffff" }, Z = (T, P, V, z) => /* @__PURE__ */ I(
    "button",
    {
      type: "button",
      "aria-label": T,
      "aria-pressed": P,
      title: z,
      onClick: V,
      className: `rounded-lg px-2 py-1 text-xs font-semibold ${W} ${mt}`,
      style: { minHeight: At, whiteSpace: "nowrap", flex: "none", ...P ? G : {} },
      children: T
    },
    T
  ), nt = st ? "형광펜 설정" : C ? "지우개 설정" : t === "lasso" ? "올가미 선택" : "펜 설정";
  return /* @__PURE__ */ U(
    "div",
    {
      ref: b,
      "data-canvas-pen-palette": "true",
      "data-canvas-pen-current-color": Q,
      "data-canvas-strip-orientation": g.orientation,
      "data-canvas-strip-moved": g.position ? "true" : void 0,
      className: `absolute z-40 pointer-events-auto${g.position ? "" : " top-4"}`,
      style: g.position ? { left: g.position.x, top: g.position.y, maxWidth: "calc(100% - 16px)", maxHeight: "calc(100% - 16px)", display: "flex", flexDirection: "column" } : S ? { right: 16, maxHeight: "calc(100% - 96px)", display: "flex", flexDirection: "column" } : { left: "50%", transform: "translateX(-50%)", maxWidth: "calc(100% - 32px)", maxHeight: "calc(100% - 96px)", display: "flex", flexDirection: "column" },
      onPointerDown: (T) => T.stopPropagation(),
      onClick: (T) => T.stopPropagation(),
      children: [
        /* @__PURE__ */ U(
          "div",
          {
            role: "toolbar",
            "aria-label": nt,
            "aria-orientation": g.orientation,
            className: `border shadow-xl backdrop-blur-md ${ht}`,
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
              /* @__PURE__ */ I("div", { style: K(0, 2), children: /* @__PURE__ */ I(
                "button",
                {
                  type: "button",
                  "aria-label": "필기 막대 이동",
                  title: "끌어서 옮기기 · 두 번 누르면 원래 자리 · 방향키로도 이동",
                  "data-canvas-strip-grip": "true",
                  onPointerDown: N,
                  onPointerMove: Y,
                  onPointerUp: D,
                  onPointerCancel: D,
                  onDoubleClick: () => M({ ...g, position: null }),
                  onKeyDown: O,
                  className: `rounded-lg flex items-center justify-center ${W} ${mt}`,
                  style: { width: S ? At : 22, height: S ? 22 : At, flex: "none", cursor: "grab", touchAction: "none" },
                  children: /* @__PURE__ */ I(ps, { className: "w-4 h-4", "aria-hidden": "true", style: S ? { transform: "rotate(90deg)" } : void 0 })
                }
              ) }),
              h && /* @__PURE__ */ U(Dt, { children: [
                /* @__PURE__ */ I("div", { role: "radiogroup", "aria-label": "필기 도구", style: K(2, 2), children: ul.map(({ tool: T, label: P, Icon: V }) => {
                  const z = t === T;
                  return /* @__PURE__ */ I(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": z,
                      "aria-label": P,
                      title: P,
                      "data-canvas-strip-tool": T,
                      onClick: () => h(T),
                      className: `rounded-lg flex items-center justify-center ${W} ${mt}`,
                      style: { width: At, height: At, flex: "none", ...z ? G : {} },
                      children: /* @__PURE__ */ I(V, { className: "w-4 h-4", "aria-hidden": "true" })
                    },
                    T
                  );
                }) }),
                F
              ] }),
              H && /* @__PURE__ */ U(Dt, { children: [
                /* @__PURE__ */ U("div", { role: "radiogroup", "aria-label": "펜 색상 선택", style: K(6, 3, 4), children: [
                  An.map((T) => {
                    const P = St[T], V = !n && e === T;
                    return /* @__PURE__ */ I(
                      "button",
                      {
                        type: "button",
                        role: "radio",
                        "aria-checked": V,
                        title: `${P.label} 선택`,
                        "aria-label": P.label,
                        onClick: () => u(T),
                        "data-canvas-pen-color": T,
                        "data-selected": V ? "true" : void 0,
                        className: `rounded-full ${W}`,
                        style: {
                          width: In,
                          height: In,
                          flex: "none",
                          backgroundColor: P.border,
                          border: `1px solid ${P.border}`,
                          ...V ? Tr(P.border, x) : {}
                        }
                      },
                      T
                    );
                  }),
                  r && /* @__PURE__ */ I(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": !!n,
                      "aria-expanded": ot === "wheel",
                      title: "직접 색상 고르기",
                      "aria-label": "직접 색상",
                      "data-canvas-pen-custom-color": "true",
                      "data-selected": n ? "true" : void 0,
                      onClick: () => et("wheel"),
                      className: `relative rounded-full ${W}`,
                      style: {
                        width: In,
                        height: In,
                        flex: "none",
                        background: "conic-gradient(#ef4444, #f59e0b, #eab308, #22c55e, #06b6d4, #3b82f6, #8b5cf6, #ec4899, #ef4444)",
                        ...n ? Tr(n, x) : {}
                      },
                      children: n && /* @__PURE__ */ I("span", { className: "absolute rounded-full border-2 border-white", style: { inset: 5, background: n } })
                    }
                  )
                ] }),
                F,
                /* @__PURE__ */ I("div", { role: "group", "aria-label": "두께", style: K(2, 2), children: cl.map((T) => {
                  const P = o === T;
                  return /* @__PURE__ */ I(
                    "button",
                    {
                      type: "button",
                      title: `두께 ${T}px`,
                      "aria-label": `두께 ${T}px`,
                      "aria-pressed": P,
                      onClick: () => y(T),
                      className: `rounded-lg flex items-center justify-center transition-colors ${W} ${P ? "bg-blue-600 text-white" : mt}`,
                      style: { width: At, height: At },
                      children: /* @__PURE__ */ I(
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
                F,
                /* @__PURE__ */ I(
                  "button",
                  {
                    type: "button",
                    "aria-label": "펜 설정 더 보기",
                    "aria-expanded": ot === "settings",
                    title: "보정 · 개체 정렬",
                    "data-canvas-pen-settings-toggle": "true",
                    onClick: () => et("settings"),
                    className: `rounded-lg flex items-center justify-center ${W} ${mt}`,
                    style: { width: At, height: At, flex: "none", ...ot === "settings" ? G : {} },
                    children: /* @__PURE__ */ I(bs, { className: "w-4 h-4", "aria-hidden": "true" })
                  }
                )
              ] }),
              C && v && m && /* @__PURE__ */ U(Dt, { children: [
                /* @__PURE__ */ I("div", { role: "radiogroup", "aria-label": "지우개 크기", style: K(2, 1), children: ll.map((T) => {
                  const P = v.size === T, V = Math.round(Br[T] * 0.8);
                  return /* @__PURE__ */ I(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": P,
                      "aria-label": `지우개 ${Bo[T]}`,
                      title: `지우개 ${Bo[T]}`,
                      onClick: () => m({ size: T }),
                      className: `rounded-lg flex items-center justify-center ${W} ${mt}`,
                      style: { width: At, height: At, flex: "none", ...P ? G : {} },
                      children: /* @__PURE__ */ I("span", { "aria-hidden": "true", style: { width: V, height: V, borderRadius: 999, border: "1.5px solid currentColor" } })
                    },
                    T
                  );
                }) }),
                F,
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
              t === "lasso" && /* @__PURE__ */ I("span", { className: "text-xs font-semibold", style: { whiteSpace: "nowrap", padding: S ? "2px 0" : "0 6px", flex: "none" }, children: "감싸서 선택" }),
              F,
              /* @__PURE__ */ I(
                "button",
                {
                  type: "button",
                  "aria-label": S ? "가로로 놓기" : "세로로 놓기",
                  title: S ? "필기 막대를 가로로" : "필기 막대를 세로로",
                  "data-canvas-strip-orientation-toggle": "true",
                  onClick: () => {
                    l(null), M({ ...g, orientation: S ? "horizontal" : "vertical" });
                  },
                  className: `rounded-lg flex items-center justify-center ${W} ${mt}`,
                  style: { width: At, height: At, flex: "none" },
                  children: /* @__PURE__ */ I(yi, { className: "w-4 h-4", "aria-hidden": "true" })
                }
              )
            ]
          }
        ),
        ot && /* @__PURE__ */ U(
          "div",
          {
            "data-canvas-pen-color-wheel": ot === "wheel" ? "true" : void 0,
            "data-canvas-pen-settings": ot === "settings" ? "true" : void 0,
            className: `border shadow-xl backdrop-blur-md ${ht}`,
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
              ot === "wheel" && r && /* @__PURE__ */ I(Ui, { value: Q, onChange: r }),
              ot === "settings" && /* @__PURE__ */ U(Dt, { children: [
                /* @__PURE__ */ U("div", { role: "group", "aria-label": "새 획 보정", style: { display: "flex", gap: 2 }, children: [
                  Z("보정 끔", i === "raw", () => s("raw"), "새로 그리는 획에 적용 · Apple Pencil 필압 반영"),
                  Z("보정 켬", i === "smoothed", () => s("smoothed"), "새로 그리는 획에 적용")
                ] }),
                d && /* @__PURE__ */ U(
                  "button",
                  {
                    type: "button",
                    "aria-label": "멈추면 도형",
                    "aria-pressed": !!w,
                    title: "그리고 펜을 잠깐 멈추면 직선·원·사각형·삼각형으로 바꿉니다",
                    className: `rounded-lg px-2 py-1 text-xs font-semibold ${W} ${mt}`,
                    style: { minHeight: At, whiteSpace: "nowrap" },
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
                    className: `rounded-lg px-2 py-1 text-xs font-semibold ${W} ${mt}`,
                    style: { minHeight: At, whiteSpace: "nowrap" },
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
const ml = {
  note: !0,
  card: !0,
  text: !0,
  rect: !0,
  ellipse: !0,
  triangle: !0,
  diamond: !0,
  hexagon: !0,
  star: !0
}, pl = 80, qi = 0.5;
function jn(t) {
  return ml[t] === !0;
}
function Dn(t) {
  return {
    minX: Math.min(t.x, t.x + t.w),
    minY: Math.min(t.y, t.y + t.h),
    maxX: Math.max(t.x, t.x + t.w),
    maxY: Math.max(t.y, t.y + t.h)
  };
}
function xl(t, e) {
  const n = new Map(t.map((o) => [o.id, o])), r = [];
  for (const o of t) {
    if (o.type !== "arrow" || o.fromId !== e || typeof o.toId != "string" || o.toId === e) continue;
    const i = n.get(o.toId);
    i && jn(i.type) && !r.includes(i) && r.push(i);
  }
  return r;
}
function gl(t, e) {
  const n = new Map(t.map((r) => [r.id, r]));
  for (const r of t) {
    if (r.type !== "arrow" || r.toId !== e || typeof r.fromId != "string" || r.fromId === e) continue;
    const o = n.get(r.fromId);
    if (o && jn(o.type)) return o;
  }
  return null;
}
function Zi(t, e, n, r) {
  const o = t.filter((a) => a.type !== "arrow" && a.type !== "draw").map(Dn);
  let i = e.y;
  for (let a = 0; a <= o.length; a++) {
    const s = o.find((p) => e.x < p.maxX && e.x + n.w > p.minX && i < p.maxY + r && i + n.h > p.minY - r);
    if (!s) break;
    i = s.maxY + r;
  }
  return { x: e.x, y: i };
}
function Ji(t, e, n) {
  const r = Dn(e), o = n ?? { w: r.maxX - r.minX, h: r.maxY - r.minY }, i = o.h * qi, a = r.maxX + pl, s = xl(t, e.id).map(Dn), p = s.length === 0 ? r.minY : Math.max(...s.map((x) => x.maxY)) + i;
  return Zi(t, { x: a, y: p }, o, i);
}
function vl(t, e) {
  const n = Dn(e), r = { w: n.maxX - n.minX, h: n.maxY - n.minY }, o = gl(t, e.id);
  if (o) return { placement: Ji(t, o, r), parent: o };
  const i = r.h * qi;
  return { placement: Zi(t, { x: n.minX, y: n.maxY + i }, r, i), parent: null };
}
function Rr(t, e, n) {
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
function Ur(t, e, n) {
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
function yl(t, e, n) {
  const r = Rr(e, Ji(t, e), n());
  return { additions: [r, Ur(e.id, r.id, n())], nodeId: r.id };
}
function bl(t, e, n) {
  const { placement: r, parent: o } = vl(t, e), i = Rr(e, r, n());
  return { additions: o ? [i, Ur(o.id, i.id, n())] : [i], nodeId: i.id };
}
const Uo = 12, Ye = 8;
function wl(t, e, n) {
  const r = (t.minX + t.maxX) / 2, o = t.minY - Uo - n.height, i = o >= Ye ? "above" : "below", a = i === "above" ? o : t.maxY + Uo, s = Math.max(Ye, e.width - n.width - Ye), p = Math.max(Ye, e.height - n.height - Ye);
  return {
    placement: i,
    left: Math.min(Math.max(Ye, r - n.width / 2), s),
    top: Math.min(Math.max(Ye, a), p)
  };
}
const kl = [2, 4, 6, 8], Ml = {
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
function Sl(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function Go(t) {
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
      return Sl(t);
  }
}
const Vo = [
  { mode: "left", Icon: ws, label: "왼쪽 맞춤" },
  { mode: "center", Icon: bi, label: "가운데 맞춤" },
  { mode: "right", Icon: ks, label: "오른쪽 맞춤" },
  { mode: "top", Icon: Ms, label: "위쪽 맞춤" },
  { mode: "middle", Icon: Ss, label: "중간 맞춤" },
  { mode: "bottom", Icon: $s, label: "아래쪽 맞춤" }
], $l = [
  { mode: "horizontal", Icon: Is, label: "가로 간격 같게" },
  { mode: "vertical", Icon: Cs, label: "세로 간격 같게" }
];
function Il({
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
  savingImage: y,
  onCopyImage: h,
  addMindMapChild: v,
  addMindMapSibling: m
}) {
  const w = ft(null), [d, c] = gt({ width: 320, height: 44 });
  le(() => {
    const L = w.current;
    if (!L) return;
    const ct = () => {
      const bt = L.getBoundingClientRect(), Ct = Math.max(1, Math.ceil(bt.width)), lt = Math.max(1, Math.ceil(bt.height));
      c((Pt) => Pt.width === Ct && Pt.height === lt ? Pt : { width: Ct, height: lt });
    };
    if (ct(), typeof ResizeObserver > "u") return;
    const rt = new ResizeObserver(ct);
    return rt.observe(L), () => rt.disconnect();
  }, [t]);
  const l = t.every((L) => !!L.locked), g = t.every((L) => L.type === "draw"), f = t.length === 1 ? t[0] : null, b = t.length > 1, k = t.filter((L) => !L.locked), $ = k.length >= 2, S = new Set(k.map((L) => L.groupId ?? L.id)).size >= 3, M = f !== null && Ml[f.type] === !0, X = f !== null && !f.locked && jn(f.type), N = t.every(Go), Y = t.reduce(
    (L, ct) => {
      const rt = Mt(ct);
      return {
        minX: Math.min(L.minX, rt.minX),
        minY: Math.min(L.minY, rt.minY),
        maxX: Math.max(L.maxX, rt.maxX),
        maxY: Math.max(L.maxY, rt.maxY)
      };
    },
    Mt(t[0])
  ), D = {
    minX: (Y.minX - n.x) * n.z,
    minY: (Y.minY - n.y) * n.z,
    maxX: (Y.maxX - n.x) * n.z,
    maxY: (Y.maxY - n.y) * n.z
  }, O = wl(D, r, d), [A, H] = gt(!1), [C, Q] = gt(!1);
  le(() => {
    H(!1), Q(!1);
  }, [t]);
  const st = o ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100", ot = (L, ct, rt, bt = {}) => /* @__PURE__ */ I(
    "button",
    {
      type: "button",
      title: L,
      "aria-label": L,
      disabled: bt.disabled,
      onClick: ct,
      className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${bt.active ? "bg-blue-600 text-white" : st}`,
      children: /* @__PURE__ */ I(rt, { className: "w-4 h-4" })
    },
    L
  ), et = (L, ct, rt, bt = !1, Ct = !1) => /* @__PURE__ */ I(
    "button",
    {
      type: "button",
      title: ct,
      "aria-label": ct,
      disabled: Ct,
      onClick: rt,
      className: `h-10 min-w-10 px-2 rounded-lg text-[11px] font-bold transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${bt ? "bg-blue-600 text-white" : st}`,
      children: L
    },
    `${ct}-${L}`
  ), ht = (L) => {
    i(L), a(g ? { color: L, strokeColor: void 0 } : { color: L, fillColor: void 0 }), H(!1);
  }, mt = new Set(t.map((L) => (g ? L.strokeColor : L.fillColor) ? null : L.color ?? null)), W = mt.size === 1 ? [...mt][0] : null, F = g ? hn(t[0]) : Re(t[0]), K = f ? Rt(f) : 14, G = (f == null ? void 0 : f.type) === "arrow" ? f : null, Z = G ? G.arrowStart ?? "none" : "none", nt = G ? G.arrowEnd ?? "arrow" : "arrow", T = (G == null ? void 0 : G.routing) ?? "straight", P = new Set(t.filter(Go).map((L) => L.strokeWidth)), V = P.size === 1 ? [...P][0] : void 0, z = /* @__PURE__ */ U("div", { className: "relative", children: [
    /* @__PURE__ */ I(
      "button",
      {
        type: "button",
        title: "색상",
        "aria-label": "색상",
        disabled: l,
        onClick: () => H((L) => !L),
        className: `w-10 h-10 rounded-lg flex items-center justify-center disabled:opacity-30 ${st}`,
        children: /* @__PURE__ */ I(
          "span",
          {
            "aria-hidden": "true",
            className: "block w-5 h-5 rounded-full border",
            style: {
              background: F,
              borderColor: o ? dt.slate600 : dt.slate300
            }
          }
        )
      }
    ),
    A && !l && /* @__PURE__ */ I(
      "div",
      {
        "data-canvas-color-popover": !0,
        className: `absolute left-0 z-50 p-2 rounded-xl border shadow-xl ${o ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`,
        style: { top: O.placement === "above" ? "100%" : void 0, bottom: O.placement === "below" ? "100%" : void 0 },
        children: /* @__PURE__ */ I("div", { className: "canvas-color-presets", "aria-label": "기본 색상", style: { width: 180 }, children: An.map((L) => {
          const ct = W === L;
          return /* @__PURE__ */ I(
            "button",
            {
              type: "button",
              title: St[L].label,
              "aria-label": `색 ${St[L].label}`,
              "aria-pressed": ct,
              onClick: () => ht(L),
              className: "canvas-color-preset",
              style: {
                background: St[L].bg,
                borderColor: St[L].border,
                ...ct ? Tr(St[L].border, o) : {}
              }
            },
            L
          );
        }) })
      }
    )
  ] }), B = $ && /* @__PURE__ */ U("div", { className: "relative", children: [
    /* @__PURE__ */ I(
      "button",
      {
        type: "button",
        title: "정렬",
        "aria-label": "정렬",
        onClick: () => Q((L) => !L),
        className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${st}`,
        children: /* @__PURE__ */ I(bi, { className: "w-4 h-4" })
      }
    ),
    C && /* @__PURE__ */ I(
      "div",
      {
        "data-canvas-align-popover": !0,
        className: `absolute left-0 z-50 p-2 rounded-xl border shadow-xl ${o ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`,
        style: { top: O.placement === "above" ? "100%" : void 0, bottom: O.placement === "below" ? "100%" : void 0 },
        children: /* @__PURE__ */ U("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: [
          /* @__PURE__ */ I("div", { style: { display: "flex", gap: 4 }, children: Vo.slice(0, 3).map(({ mode: L, Icon: ct, label: rt }) => /* @__PURE__ */ I(
            "button",
            {
              type: "button",
              title: rt,
              "aria-label": rt,
              onClick: () => {
                e.alignSelected(L), Q(!1);
              },
              className: `w-8 h-8 rounded-md flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${st}`,
              children: /* @__PURE__ */ I(ct, { className: "w-4 h-4" })
            },
            L
          )) }),
          /* @__PURE__ */ I("div", { style: { display: "flex", gap: 4 }, children: Vo.slice(3).map(({ mode: L, Icon: ct, label: rt }) => /* @__PURE__ */ I(
            "button",
            {
              type: "button",
              title: rt,
              "aria-label": rt,
              onClick: () => {
                e.alignSelected(L), Q(!1);
              },
              className: `w-8 h-8 rounded-md flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${st}`,
              children: /* @__PURE__ */ I(ct, { className: "w-4 h-4" })
            },
            L
          )) }),
          /* @__PURE__ */ I("div", { style: { display: "flex", gap: 4 }, children: $l.map(({ mode: L, Icon: ct, label: rt }) => /* @__PURE__ */ I(
            "button",
            {
              type: "button",
              title: rt,
              "aria-label": rt,
              disabled: !S,
              onClick: () => {
                e.distributeSelected(L), Q(!1);
              },
              className: `w-8 h-8 rounded-md flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${st}`,
              children: /* @__PURE__ */ I(ct, { className: "w-4 h-4" })
            },
            L
          )) })
        ] })
      }
    )
  ] }), q = N && /* @__PURE__ */ I(Dt, { children: kl.map((L) => et(
    String(L),
    `굵기 ${L}`,
    () => a({ strokeWidth: L }),
    V === L,
    l
  )) });
  return /* @__PURE__ */ I(
    "div",
    {
      ref: w,
      "data-canvas-floating-bar": !0,
      role: "toolbar",
      "aria-label": "선택 개체 도구",
      className: `absolute z-40 pointer-events-auto flex items-center gap-1 px-1 rounded-xl border shadow-xl backdrop-blur-sm ${o ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-200 text-slate-700"}`,
      style: { left: O.left, top: O.top },
      onPointerDown: (L) => {
        L.stopPropagation();
        const ct = L.target instanceof Element ? L.target : null;
        ct != null && ct.closest("input, select, textarea") || L.preventDefault();
      },
      onClick: (L) => L.stopPropagation(),
      children: l ? /* @__PURE__ */ U(Dt, { children: [
        ot("잠금 해제", e.toggleLocked, go),
        z,
        ot("복제", () => {
        }, Cr, { disabled: !0 }),
        ot("자세한 설정", () => {
        }, vo, { disabled: !0 })
      ] }) : /* @__PURE__ */ U(Dt, { children: [
        z,
        B,
        M && /* @__PURE__ */ U(Dt, { children: [
          et("−", "글씨 작게", () => a({ fontSize: Math.max(8, K - 2) })),
          /* @__PURE__ */ I("span", { className: "w-8 text-center text-xs font-semibold tabular-nums", children: K }),
          et("＋", "글씨 크게", () => a({ fontSize: Math.min(96, K + 2) })),
          [
            ["left", di, "왼쪽 정렬"],
            ["center", hi, "가운데 정렬"],
            ["right", fi, "오른쪽 정렬"]
          ].map(([L, ct, rt]) => /* @__PURE__ */ I(
            "button",
            {
              type: "button",
              title: rt,
              "aria-label": rt,
              onClick: () => a({ textAlign: L }),
              className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${jt(f) === L ? "bg-blue-600 text-white" : st}`,
              children: /* @__PURE__ */ I(ct, { className: "w-4 h-4" })
            },
            L
          ))
        ] }),
        X && /* @__PURE__ */ U(Dt, { children: [
          ot("하위 가지 추가 (Alt+→)", v, Xs),
          ot("같은 단계 추가 (Alt+↓)", m, Ys)
        ] }),
        G && /* @__PURE__ */ U(Dt, { children: [
          et("직선", "직선", () => a({ routing: "straight", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), T === "straight"),
          et("곡선", "곡선", () => a({ routing: "curved", bend: G.bend || 60, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), T === "curved"),
          et("꺾임", "꺾임", () => a({ routing: "orthogonal", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), T === "orthogonal"),
          et(
            Z === "none" ? "○" : Z === "dot" ? "●" : "◀",
            "시작점 표식",
            () => a({ arrowStart: Z === "none" ? "arrow" : Z === "arrow" ? "dot" : "none" }),
            Z !== "none"
          ),
          et(
            nt === "none" ? "○" : nt === "dot" ? "●" : "▶",
            "끝점 표식",
            () => a({ arrowEnd: nt === "arrow" ? "dot" : nt === "dot" ? "none" : "arrow" }),
            nt !== "none"
          )
        ] }),
        q,
        p && t.length > 0 && t.every((L) => L.type === "draw") && ot(x ? "글자로 변환 중…" : "글자로 변환", p, zs, { disabled: x }),
        ot(l ? "잠금 해제" : "잠금", e.toggleLocked, l ? go : pi),
        ot("복제", e.duplicateSelected, Cr),
        u && ot(y ? "이미지 만드는 중…" : "이미지로 저장", u, Ns, { disabled: y }),
        h && ot("이미지로 복사", h, Ps),
        ot("앞으로", () => e.reorderSelected("forward"), gi),
        ot("뒤로", () => e.reorderSelected("backward"), vi),
        b && ot("그룹", e.group, mi),
        /* @__PURE__ */ I(
          "button",
          {
            type: "button",
            title: "삭제",
            "aria-label": "삭제",
            "data-canvas-floating-delete": "true",
            onClick: e.deleteSelected,
            className: "w-10 h-10 rounded-lg flex items-center justify-center transition-colors text-rose-500 hover:bg-rose-500/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600",
            children: /* @__PURE__ */ I(xi, { className: "w-4 h-4" })
          }
        ),
        ot("자세한 설정", s, vo)
      ] })
    }
  );
}
function Cl({ isDarkMode: t, onExit: e }) {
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
        /* @__PURE__ */ I(Es, { "aria-hidden": "true", className: "h-4 w-4" }),
        /* @__PURE__ */ I("span", { children: "펜 모드 종료" })
      ]
    }
  );
}
function kr(t) {
  const e = t.closest("[data-canvas-board-id]");
  return (e == null ? void 0 : e.getAttribute("data-canvas-pen-mode")) === "true" || ["draw", "highlighter", "eraser"].includes((e == null ? void 0 : e.getAttribute("data-canvas-active-tool")) ?? "");
}
function Xl({ category: t, onCommit: e }) {
  const [n, r] = gt(!1), o = ft(null);
  return Tt(() => {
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
        i.pointerType === "pen" || kr(i.currentTarget) || i.stopPropagation();
      },
      onDoubleClick: (i) => i.stopPropagation(),
      onClick: (i) => {
        n || kr(i.currentTarget) || r(!0);
      },
      onBlur: (i) => {
        if (!n) return;
        const a = (i.currentTarget.textContent || "").replace(/^\[\s*|\s*\]$/g, "").trim();
        e(a.toUpperCase() || "ENTITY"), r(!1);
      },
      onKeyDown: (i) => {
        !n && (i.key === "Enter" || i.key === " ") ? (i.preventDefault(), i.stopPropagation(), kr(i.currentTarget) || r(!0)) : n && i.key === "Enter" && (i.preventDefault(), i.stopPropagation(), i.currentTarget.blur());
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
function Yl({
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
  const x = "canvas-rich-text w-full h-full outline-none whitespace-pre-wrap break-words overflow-hidden", u = (h, v) => /* @__PURE__ */ I(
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
    const v = St[h.color ?? "blue"], m = e === h.id, w = Hn(h);
    if (h.type === "frame") {
      const k = h.strokeWidth ?? 2;
      return /* @__PURE__ */ I(
        "div",
        {
          "data-canvas-stroke-width": k,
          className: "w-full h-full rounded",
          style: { border: `${k / t.z}px solid ${n ? dt.slate600 : dt.slate400}` },
          children: /* @__PURE__ */ I(
            "div",
            {
              "data-canvas-frame-label": h.id,
              className: "absolute font-semibold",
              style: {
                top: -22 / t.z,
                left: 0,
                fontSize: 13 / t.z,
                color: n ? dt.slate400 : dt.muted
              },
              children: m ? u("", { fontSize: 13 / t.z }) : Ge(h) || "프레임"
            }
          )
        }
      );
    }
    if (h.type === "note") {
      const k = Ri(h);
      return /* @__PURE__ */ I(
        "div",
        {
          className: "w-full h-full flex items-center p-3",
          style: {
            background: Re(h),
            color: v.text,
            borderRadius: 2,
            boxShadow: `0 ${3 / t.z}px ${10 / t.z}px rgba(15,23,42,0.18)`
          },
          children: m ? u("font-medium", { color: ke(h), fontSize: k, fontFamily: Ht(h), textAlign: jt(h) }) : w ? /* @__PURE__ */ I("div", { "data-canvas-text-view": !0, className: "canvas-rich-text w-full font-medium whitespace-pre-wrap break-words overflow-hidden", style: { maxHeight: "100%", color: ke(h), fontSize: k, fontFamily: Ht(h), textAlign: jt(h) }, dangerouslySetInnerHTML: { __html: w } }, "canvas-view") : /* @__PURE__ */ I("div", { "data-canvas-text-view": !0, className: "canvas-rich-text w-full font-medium whitespace-pre-wrap break-words overflow-hidden", style: { color: ke(h), fontSize: k, fontFamily: Ht(h), textAlign: jt(h) }, children: /* @__PURE__ */ I("span", { className: "opacity-40", children: "메모 입력..." }) }, "canvas-view")
        }
      );
    }
    if (h.type === "card") {
      const k = h.cardStyle === "glass";
      return jr(h) && p && !m ? /* @__PURE__ */ I("div", { className: "w-full h-full overflow-hidden rounded-2xl", "data-canvas-diagram": !0, children: p(h) }) : /* @__PURE__ */ U(
        "div",
        {
          className: "w-full h-full flex flex-col p-4 rounded-2xl text-white overflow-hidden",
          style: {
            background: k ? dt.glassFill : h.fillColor ?? dt.slateCard,
            backdropFilter: k ? "blur(12px)" : void 0,
            WebkitBackdropFilter: k ? "blur(12px)" : void 0,
            border: `1px solid ${k ? dt.glassBorder : dt.darkBorder}`,
            boxShadow: k ? dt.glassShadow : dt.cardShadow
          },
          children: [
            /* @__PURE__ */ I(
              Xl,
              {
                category: h.category,
                onCommit: ($) => {
                  a((S) => S.map((M) => M.id === h.id ? { ...M, category: $ } : M)), s();
                }
              }
            ),
            m ? u("flex-1 font-medium", { color: h.textColor ?? dt.white, fontSize: Rt(h), fontFamily: Ht(h), textAlign: jt(h) }) : /* @__PURE__ */ I("div", { "data-canvas-text-view": !0, className: "canvas-rich-text flex-1 font-medium break-words overflow-hidden", style: { color: h.textColor ?? dt.white, fontSize: Rt(h), fontFamily: Ht(h), textAlign: jt(h) }, dangerouslySetInnerHTML: { __html: w } }, "canvas-view"),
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
        style: { color: h.textColor, fontSize: Rt(h), fontFamily: Ht(h), textAlign: jt(h) }
      };
      return m ? u(`font-medium ${k}`, $.style) : w ? /* @__PURE__ */ I(
        "div",
        {
          "data-canvas-text-view": !0,
          ...$,
          dangerouslySetInnerHTML: { __html: w }
        },
        "canvas-view"
      ) : /* @__PURE__ */ I("div", { "data-canvas-text-view": !0, ...$, children: /* @__PURE__ */ I("span", { className: "opacity-40", children: "텍스트 입력..." }) }, "canvas-view");
    }
    if (h.type === "image") {
      const k = Pr(h.src);
      return k ? /* @__PURE__ */ I(
        "img",
        {
          src: k,
          alt: h.fileName || "캔버스 이미지",
          className: "w-full h-full object-contain pointer-events-none rounded-lg",
          draggable: !1
        }
      ) : null;
    }
    const d = Re(h), c = Pi(h), l = ke(h);
    if (h.type === "triangle" || h.type === "diamond" || h.type === "hexagon" || h.type === "star") {
      const k = h.strokeWidth ?? 2;
      return /* @__PURE__ */ U("div", { className: "relative w-full h-full", children: [
        /* @__PURE__ */ I("svg", { className: "absolute inset-0 w-full h-full pointer-events-none", viewBox: `0 0 ${h.w} ${h.h}`, preserveAspectRatio: "none", children: /* @__PURE__ */ I("polygon", { "data-canvas-stroke-width": k, points: Ei(h.type, h.w, h.h), fill: d, stroke: c, strokeWidth: k / t.z, strokeLinejoin: "round" }) }),
        /* @__PURE__ */ I("div", { className: "absolute inset-0 flex items-center justify-center p-3", style: { color: l }, children: m ? u("font-medium", { color: l, fontSize: Rt(h), fontFamily: Ht(h), textAlign: jt(h) }) : /* @__PURE__ */ I("div", { "data-canvas-text-view": !0, className: "canvas-rich-text font-medium whitespace-pre-wrap break-words overflow-hidden", style: { fontSize: Rt(h), fontFamily: Ht(h), textAlign: jt(h) }, dangerouslySetInnerHTML: { __html: w } }, "canvas-view") })
      ] });
    }
    const f = Pr(h.src), b = h.type === "rect" || h.type === "ellipse" ? h.strokeWidth ?? 2 : 2;
    return /* @__PURE__ */ I(
      "div",
      {
        "data-canvas-stroke-width": b,
        className: `w-full h-full flex items-center justify-center p-3 ${h.type === "ellipse" ? "rounded-full" : "rounded-xl"}`,
        style: { background: d, border: `${b / t.z}px solid ${c}`, color: l },
        children: m ? u("font-medium", { color: l, fontSize: Rt(h), fontFamily: Ht(h), textAlign: jt(h) }) : /* @__PURE__ */ U("div", { "data-canvas-text-view": !0, className: "canvas-rich-text font-medium whitespace-pre-wrap break-words overflow-hidden", style: { fontSize: Rt(h), fontFamily: Ht(h), textAlign: jt(h) }, children: [
          /* @__PURE__ */ I("div", { dangerouslySetInnerHTML: { __html: w } }),
          f && /* @__PURE__ */ I(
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
function zl({
  containerRef: t,
  shapesRef: e,
  shapes: n,
  camera: r,
  selected: o,
  editingId: i,
  boardIdentity: a
}) {
  const [s, p] = gt({ width: 0, height: 0 });
  Tt(() => {
    const m = t.current;
    if (!m) return;
    let w = -1, d = -1;
    const c = (g = m.clientWidth, f = m.clientHeight) => {
      g === w && f === d || (w = g, d = f, p({ width: g, height: f }));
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
  const x = ue(() => new Map(n.map((m) => [m.id, m])), [n]), u = n, y = ue(() => {
    if (!t.current || s.width <= 0 || s.height <= 0) return null;
    const m = 200 / r.z;
    return {
      minX: r.x - m,
      minY: r.y - m,
      maxX: r.x + s.width / r.z + m,
      maxY: r.y + s.height / r.z + m
    };
  }, [r, t, s]), h = Yt((m) => {
    if (!y) return !1;
    if (m.id === i || o.has(m.id)) return !0;
    if (m.type === "arrow") {
      const d = ee(m, x, e.current), l = (d.routing === "orthogonal" ? d.pathPoints : null) ?? [d.start, d.end], g = Math.min(...l.map(($) => $.x)), f = Math.max(...l.map(($) => $.x)), b = Math.min(...l.map(($) => $.y)), k = Math.max(...l.map(($) => $.y));
      return f >= y.minX && g <= y.maxX && k >= y.minY && b <= y.maxY;
    }
    const w = Mt(m);
    return w.maxX >= y.minX && w.minX <= y.maxX && w.maxY >= y.minY && w.minY <= y.maxY;
  }, [i, o, x, e, y]), v = ue(
    () => u.filter(h),
    [h, u]
  );
  return { shapeById: x, visiblePaintOrder: v };
}
function Nl({
  editorRef: t,
  editingId: e,
  setShapes: n,
  setAnnouncement: r,
  onDirty: o,
  patchSelected: i
}) {
  const a = Yt(() => {
    const v = t.current;
    if (!v || !e) return;
    let m;
    try {
      m = _n(v.innerHTML);
    } catch {
      r("입력 내용이 너무 깊거나 깁니다. 일부 내용을 줄인 뒤 다시 시도해 주세요.");
      return;
    }
    const w = v.scrollHeight;
    n((d) => d.map((c) => {
      if (c.id !== e) return c;
      const l = jr(c) ? { ...c, text: Ge({ ...c, html: m, text: void 0 }), html: void 0 } : { ...c, html: m, text: void 0 };
      if (c.type === "text")
        return c.manualSize ? l : { ...l, ...Uc(v, c) };
      if (c.type === "arrow") return l;
      const g = c.type === "note" ? 32 : c.type === "card" ? 96 : (
        // category header + type footer
        (c.type === "frame", 24)
      );
      if (c.type === "note" && Ri(l) > ji) return l;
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
    const m = Ki(v);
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
const qo = "chois_canvas_ink_style", Zo = "chois_canvas_object_snap", Jo = "chois_canvas_show_grid", Qo = "chois_canvas_show_minimap", Qi = "chois_canvas_eraser", ti = "chois_canvas_hold_to_shape";
function Pl() {
  try {
    const t = Ke(Qi);
    if (!t) return He;
    const e = JSON.parse(t);
    return {
      size: e.size === "small" || e.size === "large" || e.size === "medium" ? e.size : He.size,
      inkOnly: typeof e.inkOnly == "boolean" ? e.inkOnly : He.inkOnly,
      wholeStroke: typeof e.wholeStroke == "boolean" ? e.wholeStroke : He.wholeStroke
    };
  } catch {
    return He;
  }
}
function Ke(t) {
  try {
    return typeof window > "u" ? null : window.localStorage.getItem(t);
  } catch {
    return null;
  }
}
function Ae(t, e) {
  try {
    typeof window < "u" && window.localStorage.setItem(t, e);
  } catch {
  }
}
function El(t) {
  const [e, n] = gt(() => Ke(qo) === "smoothed" ? "smoothed" : "raw"), [r, o] = gt(() => Ke(Zo) !== "false"), [i, a] = gt(() => Ke(Jo) !== "false"), [s, p] = gt(() => Ke(Qo) !== "false"), x = t.drawInkStyle ?? e, u = t.objectSnapEnabled ?? r, y = t.showGrid ?? i, h = t.showMinimap ?? s;
  Tt(() => Ae(qo, x), [x]), Tt(() => Ae(Zo, String(u)), [u]), Tt(() => Ae(Jo, String(y)), [y]), Tt(() => Ae(Qo, String(h)), [h]);
  const [v, m] = gt(() => Ke(ti) !== "false");
  Tt(() => Ae(ti, String(v)), [v]);
  const [w, d] = gt(Pl);
  return Tt(() => Ae(Qi, JSON.stringify(w)), [w]), {
    drawInkStyle: x,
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
      t.showMinimap === void 0 && p(k), ($ = t.onShowMinimapChange) == null || $.call(t, k);
    },
    selectEraserSettings: (k) => d(($) => ({ ...$, ...k })),
    selectHoldToShape: m
  };
}
const ta = "chois_canvas_pen_memory", Tl = [2, 4, 6, 8], Ll = /^#[0-9a-f]{6}$/i, Mr = {
  pen: { color: "ink", strokeWidth: 4 },
  highlighter: { color: "yellow", strokeWidth: 4 }
};
function ei(t, e) {
  if (typeof t != "object" || t === null) return e;
  const n = t, r = typeof n.color == "string" && An.includes(n.color) ? n.color : e.color, o = Tl.includes(n.strokeWidth) ? n.strokeWidth : e.strokeWidth, i = typeof n.customColor == "string" && Ll.test(n.customColor) ? n.customColor : void 0;
  return i ? { color: r, customColor: i, strokeWidth: o } : { color: r, strokeWidth: o };
}
function Dl(t) {
  const e = t ? {
    pen: { ...Mr.pen, strokeWidth: t },
    highlighter: { ...Mr.highlighter, strokeWidth: t }
  } : Mr;
  try {
    if (typeof window > "u") return e;
    const n = window.localStorage.getItem(ta);
    if (!n) return e;
    const r = JSON.parse(n);
    return { pen: ei(r.pen, e.pen), highlighter: ei(r.highlighter, e.highlighter) };
  } catch {
    return e;
  }
}
function Fl(t) {
  try {
    typeof window < "u" && window.localStorage.setItem(ta, JSON.stringify(t));
  } catch {
  }
}
function Ol({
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
  const x = ft(null), u = ft(null), [y, h] = gt([]), v = i !== void 0 && a !== void 0, m = ft(/* @__PURE__ */ new WeakMap()), w = ue(() => {
    const R = m.current;
    return (v ? i ?? [] : y).map((it) => {
      let ut = R.get(it);
      return ut === void 0 && (ut = un(it), R.set(it, ut)), ut;
    }).filter((it) => it !== null);
  }, [v, i, y]), d = ft(a);
  d.current = a;
  const c = Yt((R) => {
    const it = d.current;
    if (!it) {
      h(R);
      return;
    }
    it(typeof R == "function" ? R : () => R);
  }, []), [l, g] = gt({ x: -400, y: -300, z: 1 }), [f, b] = gt(/* @__PURE__ */ new Set()), [k, $] = gt(null), [S, M] = gt({ kind: "none" }), [X, N] = gt(!1), [Y, D] = gt([]), [O, A] = gt(""), [H, C] = gt(!1), [Q, st] = gt(null), [ot, et] = gt(!1), [ht, mt] = gt(n ?? r ?? "blue"), W = n ?? ht, F = ft(o);
  F.current = o;
  const K = Yt((R) => {
    mt((it) => {
      var wt;
      const ut = typeof R == "function" ? R(it) : R;
      return (wt = F.current) == null || wt.call(F, ut), ut;
    });
  }, []), [G, Z] = gt(zn), nt = ft(W);
  nt.current = W;
  const T = ft([]), P = ft([]), V = ft(null), z = ft(/* @__PURE__ */ new Map()), B = ft(null), q = ft(null), L = ft([]), ct = ft(/* @__PURE__ */ new Set()), rt = ft(w), bt = ft(l), Ct = ft(e), lt = ft(f), Pt = ft(k), ne = ft(!1);
  rt.current = w, bt.current = l, Ct.current = e, lt.current = f, Pt.current = k;
  const Zt = Yt((R) => {
    var it;
    ne.current = R, R && typeof window < "u" && ((it = window.getSelection()) == null || it.removeAllRanges()), et(R);
  }, []), [zt] = gt(() => Dl(p)), [Jt, yt] = gt(zt.pen.color), [pt, tt] = gt(zt.highlighter.color), $t = e === "highlighter" ? pt : Jt, Ft = ft($t);
  Ft.current = $t;
  const [Ot, Qt] = gt(zt.pen.customColor), [Gt, me] = gt(zt.highlighter.customColor), [Xt, re] = gt(zt.pen.strokeWidth), [Kt, pe] = gt(zt.highlighter.strokeWidth), Un = e === "highlighter" ? Kt : Xt, Gn = Yt((R) => {
    Ct.current === "highlighter" ? pe(R) : re(R);
  }, []);
  Tt(() => {
    Fl({
      pen: { color: Jt, ...Ot ? { customColor: Ot } : {}, strokeWidth: Xt },
      highlighter: {
        color: pt,
        ...Gt ? { customColor: Gt } : {},
        strokeWidth: Kt
      }
    });
  }, [Jt, Ot, Xt, pt, Gt, Kt]);
  const Te = e === "highlighter" ? Gt : Ot, $e = ft(Te);
  $e.current = Te;
  const Ve = Yt((R) => {
    Ct.current === "highlighter" ? (tt(R), me(void 0)) : (yt(R), Qt(void 0));
  }, []), Vn = Yt((R) => {
    Ct.current === "highlighter" ? me(R) : Qt(R);
  }, []), Ie = ft({ kind: "none" }), qe = Yt((R) => {
    Ie.current = R, M(R);
  }, []), Ze = Yt((R) => {
    lt.current = R, b(R);
  }, []);
  le(() => {
    var it;
    const R = /* @__PURE__ */ new Set();
    lt.current = R, Pt.current = null, z.current.clear(), T.current = [], P.current = [], V.current = null, q.current = null, L.current = [], ct.current.clear(), ne.current = !1, qe({ kind: "none" }), b(R), $(null), N(!1), D([]), st(null), et(!1), A(""), (it = x.current) == null || it.focus();
  }, [qe, t]), Tt(() => {
    let R = !1;
    const it = () => {
      const wt = _c();
      R || Z(wt);
    };
    if (it(), typeof document > "u" || !("fonts" in document)) return;
    const ut = () => it();
    return document.fonts.addEventListener("loadingdone", ut), () => {
      R = !0, document.fonts.removeEventListener("loadingdone", ut);
    };
  }, [t]);
  const Lt = (k ? w.find((R) => R.id === k) : void 0) !== void 0;
  le(() => {
    if (!k || !Lt) return;
    const R = () => {
      const ut = u.current, wt = rt.current.find((De) => De.id === k);
      if (!ut || !wt || (ut.dataset.seeded !== k && (ut.innerHTML = Hn(wt), ut.dataset.seeded = k), document.activeElement === ut)) return;
      ut.focus();
      const xe = document.createRange();
      xe.selectNodeContents(ut), xe.collapse(!1);
      const he = window.getSelection();
      he == null || he.removeAllRanges(), he == null || he.addRange(xe);
    };
    R();
    const it = requestAnimationFrame(R);
    return () => cancelAnimationFrame(it);
  }, [k, Lt]);
  const Le = Yt((R) => {
    c((it) => {
      const ut = typeof R == "function" ? R(it) : R;
      return T.current.push(it), T.current.length > 100 && T.current.shift(), P.current = [], ut;
    }), s();
  }, [s]), qn = Yt((R) => {
    if (R.length === 0) return;
    let it = rt.current;
    for (const ut of R)
      T.current.push(it), it = [...it, ut];
    T.current.length > 100 && T.current.splice(0, T.current.length - 100), P.current = [], c((ut) => [...ut, ...R]), s();
  }, [s, c]), Zn = Yt((R) => {
    const it = new Set(rt.current.filter((ut) => !ut.locked && R.has(ut.id)).map((ut) => ut.id));
    return it.size === 0 ? !1 : (Le((ut) => ut.filter((wt) => it.has(wt.id) || wt.parentId && it.has(wt.parentId) ? !1 : wt.type !== "arrow" ? !0 : !(wt.fromId && it.has(wt.fromId)) && !(wt.toId && it.has(wt.toId)))), Ze(/* @__PURE__ */ new Set()), A(`${it.size}개 삭제됨`), !0);
  }, [Le, Ze]), Jn = Yt(() => {
    V.current = rt.current;
  }, []), fn = Yt(() => {
    const R = V.current;
    V.current = null, !(!R || R === rt.current) && (T.current.push(R), T.current.length > 100 && T.current.shift(), P.current = [], s());
  }, [s]), mn = Yt(() => {
    const R = V.current;
    V.current = null, !(!R || R === rt.current) && (rt.current = R, c(R));
  }, [c]), Qn = Yt((R, it) => {
    var xe;
    const ut = (xe = x.current) == null ? void 0 : xe.getBoundingClientRect(), wt = bt.current;
    return ut ? { x: (R - ut.left) / wt.z + wt.x, y: (it - ut.top) / wt.z + wt.y } : { x: 0, y: 0 };
  }, []), pn = Yt(() => {
    var ut;
    const R = (ut = x.current) == null ? void 0 : ut.getBoundingClientRect(), it = bt.current;
    return R ? { x: it.x + R.width / 2 / it.z, y: it.y + R.height / 2 / it.z } : { x: 0, y: 0 };
  }, []), vt = Yt((R) => {
    const it = new Set(rt.current.filter((wt) => R.has(wt.id) && wt.groupId).map((wt) => wt.groupId));
    if (it.size === 0) return R;
    const ut = new Set(R);
    for (const wt of rt.current) wt.groupId && it.has(wt.groupId) && ut.add(wt.id);
    return ut;
  }, []);
  return {
    containerRef: x,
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
    selectedRef: lt,
    editingId: k,
    setEditingId: $,
    editingIdRef: Pt,
    interaction: S,
    interactionRef: Ie,
    applyInteraction: qe,
    isSpaceDown: X,
    setIsSpaceDown: N,
    guides: Y,
    setGuides: D,
    announcement: O,
    setAnnouncement: A,
    showInspectorPalette: H,
    setShowInspectorPalette: C,
    eraserPos: Q,
    setEraserPos: st,
    isPenMode: ot,
    setIsPenMode: Zt,
    penModeRef: ne,
    activeColor: W,
    setActiveColor: K,
    activeColorRef: nt,
    drawColor: $t,
    setDrawColor: Ve,
    drawColorRef: Ft,
    drawCustomColor: Te,
    setDrawCustomColor: Vn,
    drawCustomColorRef: $e,
    drawStrokeWidth: Un,
    setDrawStrokeWidth: Gn,
    installedFontFamilies: G,
    pointers: z,
    past: T,
    future: P,
    selectNow: Ze,
    commit: Le,
    deleteSelection: Zn,
    beginHistory: Jn,
    endHistory: fn,
    cancelHistory: mn,
    toPage: Qn,
    viewportCentre: pn,
    expandToGroups: vt,
    toolRef: Ct,
    shapesRef: rt,
    liveStrokeCanvasRef: B,
    activeDrawRef: q,
    pendingDrawsRef: L,
    queuedDrawIdsRef: ct,
    commitDrawBatch: qn
  };
}
function Wl({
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
  editingId: y,
  textualTypes: h,
  onZoomChange: v,
  onSelectionChange: m,
  onLocalCursor: w,
  toPage: d
}) {
  Tt(() => {
    v == null || v(e.z);
  }, [e.z, v]), Tt(() => {
    const M = t.current;
    if (!M) return;
    const X = (N) => {
      if (N.preventDefault(), M.dataset.canvasPresenting !== "true")
        if (N.ctrlKey || N.metaKey) {
          const Y = M.getBoundingClientRect();
          a((D) => {
            const O = Math.min(p, Math.max(s, D.z * Math.exp(-N.deltaY * 0.01))), A = N.clientX - Y.left, H = N.clientY - Y.top;
            return { x: D.x + A / D.z - A / O, y: D.y + H / D.z - H / O, z: O };
          });
        } else
          a((Y) => ({ ...Y, x: Y.x + N.deltaX / Y.z, y: Y.y + N.deltaY / Y.z }));
    };
    return M.addEventListener("wheel", X, { passive: !1 }), () => M.removeEventListener("wheel", X);
  }, [t, p, s, a]);
  const c = ue(() => {
    const M = x.filter((X) => u.has(X.id));
    return {
      count: M.length,
      canGroup: M.length > 1,
      canUngroup: M.some((X) => !!X.groupId),
      isTextual: M.length === 1 && h.includes(M[0].type),
      selectedIds: M.map((X) => X.id)
    };
  }, [u, x, h]);
  Tt(() => {
    m == null || m(c);
  }, [m, c]);
  const l = ue(() => {
    if (y) {
      const X = x.find((N) => N.id === y);
      return X && X.type !== "image" && X.type !== "draw" ? [X] : [];
    }
    const M = x.filter((X) => u.has(X.id));
    return M.length === 1, M;
  }, [y, u, x]), g = ue(() => l.length === 0 ? null : l[0] ?? null, [l]), f = ft(0), [b, k] = gt(null);
  return { selectionInfo: c, inspectorSelection: l, inspectorShape: g, hoveredShapeId: b, onContainerPointerMove: (M) => {
    if (r.current === "select" && n.current.kind === "none" && o.current.size === 0 && M.pointerType !== "touch") {
      const X = d(M.clientX, M.clientY), N = i.current, Y = new Map(N.map((A) => [A.id, A])), D = [...N].reverse().find((A) => Ln.includes(A.type) && je(A, X.x, X.y, e.z, Y, N)), O = (D == null ? void 0 : D.id) ?? null;
      O !== b && k(O);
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
function Fn(t, e) {
  const n = new Set(e);
  for (const r of t) r.parentId && e.has(r.parentId) && n.add(r.id);
  return n;
}
const Rn = (t) => ({ x: t.x + t.w / 2, y: t.y + t.h / 2 });
function _l(t) {
  const e = [t.x, t.x + t.w], n = [t.y, t.y + t.h], r = t.rotation ?? 0;
  if (!r) return { minX: Math.min(...e), minY: Math.min(...n), maxX: Math.max(...e), maxY: Math.max(...n) };
  const o = Rn(t), i = Math.cos(r), a = Math.sin(r), s = [[e[0], n[0]], [e[1], n[0]], [e[1], n[1]], [e[0], n[1]]].map(([p, x]) => Be({ x: p, y: x }, o, i, a));
  return {
    minX: Math.min(...s.map((p) => p.x)),
    minY: Math.min(...s.map((p) => p.y)),
    maxX: Math.max(...s.map((p) => p.x)),
    maxY: Math.max(...s.map((p) => p.y))
  };
}
const Be = (t, e, n, r) => {
  const o = t.x - e.x, i = t.y - e.y;
  return { x: e.x + o * n - i * r, y: e.y + o * r + i * n };
}, Lr = (t) => t.type === "draw" || t.type === "arrow";
function ea(t, e) {
  const n = t.filter((o) => e.has(o.id));
  if (n.length === 0) return null;
  if (n.length === 1 && !Lr(n[0])) return Rn(n[0]);
  const r = n.map(_l).reduce((o, i) => ({
    minX: Math.min(o.minX, i.minX),
    minY: Math.min(o.minY, i.minY),
    maxX: Math.max(o.maxX, i.maxX),
    maxY: Math.max(o.maxY, i.maxY)
  }));
  return { x: (r.minX + r.maxX) / 2, y: (r.minY + r.maxY) / 2 };
}
function Dr(t, e, n, r) {
  const o = Fn(t, e), i = Math.cos(n), a = Math.sin(n);
  return t.map((s) => {
    var u;
    if (!o.has(s.id) || s.locked || n === 0) return s;
    if (s.type === "draw" && s.points) {
      const y = s.points.map(([d, c]) => {
        const l = Be({ x: d, y: c }, r, i, a);
        return [l.x, l.y];
      }), h = y.map((d) => d[0]), v = y.map((d) => d[1]), m = Math.min(...h), w = Math.min(...v);
      return { ...s, points: y, x: m, y: w, w: Math.max(...h) - m, h: Math.max(...v) - w };
    }
    if (s.type === "arrow") {
      if (s.fromId || s.toId) return s;
      const y = Be({ x: s.x, y: s.y }, r, i, a), h = Be({ x: s.x + s.w, y: s.y + s.h }, r, i, a);
      return {
        ...s,
        x: y.x,
        y: y.y,
        w: h.x - y.x,
        h: h.y - y.y,
        orthogonalWaypoints: (u = s.orthogonalWaypoints) == null ? void 0 : u.map((v) => Be(v, r, i, a))
      };
    }
    const p = Rn(s), x = Be(p, r, i, a);
    return {
      ...s,
      x: s.x + x.x - p.x,
      y: s.y + x.y - p.y,
      rotation: (s.rotation ?? 0) + n
    };
  });
}
function Al(t, e, n) {
  if (n === 0) {
    let o = t;
    for (const i of t)
      !e.has(i.id) || i.locked || Lr(i) || !i.rotation || (o = Dr(o, /* @__PURE__ */ new Set([i.id]), -i.rotation, Rn(i)));
    return o.map((i) => e.has(i.id) && !Lr(i) && i.rotation !== void 0 && Math.abs(i.rotation) < 1e-9 ? { ...i, rotation: void 0 } : i);
  }
  const r = ea(t, e);
  return r ? Dr(t, e, n, r) : t;
}
function Hl(t, e, n) {
  const r = Fn(t, e), o = [...t];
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
const Kl = 2048, Bl = 480;
function jl(t, e) {
  const n = Math.min(1, Bl / Math.max(t, e, 1));
  return { w: Math.max(1, Math.round(t * n)), h: Math.max(1, Math.round(e * n)) };
}
function Rl(t) {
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
async function Ul() {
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
async function Gl(t) {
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
async function Vl(t, e = "붙여넣은 이미지") {
  const n = await Gl(t);
  try {
    const r = Math.min(1, Kl / Math.max(n.width, n.height, 1)), o = Math.max(1, Math.round(n.width * r)), i = Math.max(1, Math.round(n.height * r)), a = document.createElement("canvas");
    a.width = o, a.height = i;
    const s = a.getContext("2d");
    if (!s) throw new Error("이미지를 그릴 수 없습니다.");
    return s.drawImage(n.source, 0, 0, o, i), { src: t.type === "image/png" ? a.toDataURL("image/png") : a.toDataURL("image/jpeg", 0.9), fileName: e, ...jl(n.width, n.height) };
  } finally {
    n.close();
  }
}
const na = (t) => ({
  x: t.x + t.w / 2,
  y: t.y + t.h / 2
});
function ql(t) {
  return {
    minX: Math.min(t.x, t.x + t.w),
    minY: Math.min(t.y, t.y + t.h),
    maxX: Math.max(t.x, t.x + t.w),
    maxY: Math.max(t.y, t.y + t.h)
  };
}
function ni(t) {
  const e = t.rotation ?? 0, n = ql(t);
  if (!e) return n;
  const r = na(t), o = Math.cos(e), i = Math.sin(e), a = [
    [n.minX, n.minY],
    [n.maxX, n.minY],
    [n.maxX, n.maxY],
    [n.minX, n.maxY]
  ].map(([x, u]) => {
    const y = x - r.x, h = u - r.y;
    return [r.x + y * o - h * i, r.y + y * i + h * o];
  }), s = a.map((x) => x[0]), p = a.map((x) => x[1]);
  return {
    minX: Math.min(...s),
    minY: Math.min(...p),
    maxX: Math.max(...s),
    maxY: Math.max(...p)
  };
}
function Zl(t, e) {
  const n = new Set(e), r = /* @__PURE__ */ new Set();
  for (const o of t) e.has(o.id) && o.groupId && r.add(o.groupId);
  if (r.size === 0) return n;
  for (const o of t) o.groupId && r.has(o.groupId) && n.add(o.id);
  return n;
}
function ra(t, e) {
  const n = Zl(t, e), r = new Map(t.map((h) => [h.id, h])), o = /* @__PURE__ */ new Set();
  for (const h of t) h.locked || o.add(h.id);
  const i = /* @__PURE__ */ new Set();
  for (const h of t) {
    if (h.locked) continue;
    const v = h.parentId !== void 0 && n.has(h.parentId) && o.has(h.parentId);
    (n.has(h.id) || v) && i.add(h.id);
  }
  for (const h of t) {
    if (h.type !== "frame" || h.locked || !n.has(h.id)) continue;
    const v = ni(h);
    for (const m of t) {
      if (m.id === h.id || m.locked || i.has(m.id)) continue;
      const w = na(m);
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
  const y = [];
  for (const h of u.values()) {
    let v = 1 / 0, m = 1 / 0, w = -1 / 0, d = -1 / 0;
    for (const c of h) {
      const l = r.get(c);
      if (!l) continue;
      const g = ni(l);
      g.minX < v && (v = g.minX), g.minY < m && (m = g.minY), g.maxX > w && (w = g.maxX), g.maxY > d && (d = g.maxY);
    }
    y.push({ ids: new Set(h), box: { minX: v, minY: m, maxX: w, maxY: d } });
  }
  return y;
}
function oa(t, e, n) {
  var r;
  return {
    ...t,
    x: t.x + e,
    y: t.y + n,
    points: (r = t.points) == null ? void 0 : r.map(([o, i]) => [o + e, i + n]),
    ...t.type === "arrow" && t.orthogonalWaypoints ? { orthogonalWaypoints: t.orthogonalWaypoints.map((o) => ({ x: o.x + e, y: o.y + n })) } : {}
  };
}
function Jl(t, e, n) {
  const r = ra(t, e);
  if (r.length < 2) return t;
  let o = 1 / 0, i = 1 / 0, a = -1 / 0, s = -1 / 0;
  for (const u of r)
    u.box.minX < o && (o = u.box.minX), u.box.minY < i && (i = u.box.minY), u.box.maxX > a && (a = u.box.maxX), u.box.maxY > s && (s = u.box.maxY);
  const p = { minX: o, minY: i, maxX: a, maxY: s }, x = /* @__PURE__ */ new Map();
  for (const u of r) {
    let y = 0, h = 0;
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
        h = p.minY - u.box.minY;
        break;
      case "middle":
        h = (p.minY + p.maxY) / 2 - (u.box.minY + u.box.maxY) / 2;
        break;
      case "bottom":
        h = p.maxY - u.box.maxY;
        break;
    }
    if (!(y === 0 && h === 0))
      for (const v of u.ids) x.set(v, { dx: y, dy: h });
  }
  return x.size === 0 ? t : t.map((u) => {
    const y = x.get(u.id);
    return y ? oa(u, y.dx, y.dy) : u;
  });
}
function Ql(t, e, n) {
  const r = ra(t, e);
  if (r.length < 3) return t;
  const o = n === "horizontal", i = [...r].sort((w, d) => o ? w.box.minX - d.box.minX : w.box.minY - d.box.minY), a = i[0], s = i[i.length - 1], p = i.slice(1, -1), x = o ? a.box.maxX : a.box.maxY, u = o ? s.box.minX : s.box.minY, y = p.reduce((w, d) => w + (o ? d.box.maxX - d.box.minX : d.box.maxY - d.box.minY), 0), h = (u - x - y) / (i.length - 1), v = /* @__PURE__ */ new Map();
  let m = x + h;
  for (const w of p) {
    const d = m - (o ? w.box.minX : w.box.minY), c = o ? w.box.maxX - w.box.minX : w.box.maxY - w.box.minY, l = o ? { dx: d, dy: 0 } : { dx: 0, dy: d };
    for (const g of w.ids) v.set(g, l);
    m += c + h;
  }
  return v.size === 0 ? t : t.map((w) => {
    const d = v.get(w.id);
    return d ? oa(w, d.dx, d.dy) : w;
  });
}
const Vt = 24, ia = "choi01-canvas-selection";
function ri(t) {
  var e;
  return {
    ...t,
    points: (e = t.points) == null ? void 0 : e.map(([n, r]) => [n, r]),
    orthogonalWaypoints: t.type === "arrow" && t.orthogonalWaypoints ? t.orthogonalWaypoints.map((n) => ({ ...n })) : void 0
  };
}
function tu(t) {
  try {
    const e = JSON.parse(t);
    return !e || typeof e != "object" || !("marker" in e) || e.marker !== ia || !("shapes" in e) || !Array.isArray(e.shapes) ? null : e.shapes.map((n) => wi(n));
  } catch {
    return null;
  }
}
function eu({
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
  return ue(() => {
    const u = () => (x == null ? void 0 : x()) ?? { x: 0, y: 0 }, y = (d, c) => {
      o((l) => [...l, ...d]), e.current = [...e.current, ...d], a(new Set(d.map((l) => l.id))), s(c);
    }, h = async (d) => {
      const c = await Promise.all(d.map((b) => Vl(b).catch(() => null))), l = u();
      let g = l.y;
      const f = [];
      for (const b of c) {
        if (!b) continue;
        const k = un({ id: p(), type: "image", ...b, x: l.x - b.w / 2, y: g - (f.length === 0 ? b.h / 2 : 0) });
        k && (f.push(k), g = k.y + b.h + 32);
      }
      return f.length === 0 ? (s("이미지를 붙여넣지 못했습니다"), !1) : (y(f, String(f.length) + "개 이미지 붙여넣음"), !0);
    }, v = (d) => {
      const c = d.replace(/\r\n?/g, `
`).split(`
`), l = Math.max(...c.map(($) => $.length)), g = Math.min(480, Math.max(120, l * 9 + 24)), f = Math.max(44, c.length * 24 + 20), b = u(), k = un({ id: p(), type: "text", x: b.x - g / 2, y: b.y - f / 2, w: g, h: f, text: d });
      return k ? (y([k], "텍스트 붙여넣음"), !0) : !1;
    }, m = (d) => {
      const c = new Map(d.map((f) => [f.id, p()])), l = /* @__PURE__ */ new Map(), g = d.map((f) => {
        var k;
        let b = f.groupId;
        return b && (l.has(b) || l.set(b, p("g")), b = l.get(b)), {
          ...ri(f),
          id: c.get(f.id) ?? p(),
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
      const c = d.text ? tu(d.text) : null;
      if (c && c.length > 0)
        return m(c), !0;
      if (d.text && d.text.trim()) return v(d.text);
      const l = n.current;
      return l && l.length > 0 ? (m(l), !0) : !1;
    };
    return {
      pasteContent: w,
      pasteClipboard: async () => {
        const d = await Ul();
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
        const d = Fn(e.current, r.current), c = e.current.filter((g) => d.has(g.id)).map(ri);
        c.length !== 0 && (n.current = c, typeof navigator < "u" && ((l = navigator.clipboard) != null && l.writeText) && navigator.clipboard.writeText(JSON.stringify({ marker: ia, shapes: c })).catch(() => {
        }), s(String(c.length) + "개 복사됨"));
      },
      rotateSelected: (d) => {
        const c = r.current;
        c.size !== 0 && (o((l) => Al(l, c, d)), s(d === 0 ? "회전 초기화됨" : "회전됨"));
      },
      alignSelected: (d) => {
        const c = r.current;
        if (c.size < 2) return;
        const l = e.current, g = Jl(l, c, d);
        g !== l && (o(g), s("정렬됨"));
      },
      distributeSelected: (d) => {
        const c = r.current;
        if (c.size < 3) return;
        const l = e.current, g = Ql(l, c, d);
        g !== l && (o(g), s("간격 정렬됨"));
      },
      reorderSelected: (d) => {
        const c = r.current;
        c.size !== 0 && (o((l) => Hl(l, c, d)), s("레이어 순서 변경됨"));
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
        const d = Fn(e.current, r.current);
        if (d.size === 0) return;
        const c = [], l = /* @__PURE__ */ new Map(), g = new Map(e.current.filter((b) => d.has(b.id)).map((b) => [b.id, p()]));
        for (const b of e.current) {
          if (!d.has(b.id)) continue;
          let k = b.groupId;
          k && (l.has(k) || l.set(k, p("g")), k = l.get(k)), c.push({
            ...b,
            id: g.get(b.id) ?? p(),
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
function Cn(t) {
  if (t.length === 0) return null;
  let e = 1 / 0, n = 1 / 0, r = -1 / 0, o = -1 / 0;
  for (const i of t) {
    const a = Mt(i);
    e = Math.min(e, a.minX), n = Math.min(n, a.minY), r = Math.max(r, a.maxX), o = Math.max(o, a.maxY);
  }
  return { minX: e, minY: n, maxX: r, maxY: o };
}
function aa(t, e, n, r, o, i) {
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
function on(t, e, n, r, o) {
  return aa(t, e, n, r, o, 80);
}
function Sr(t, e, n, r) {
  return { x: t.x - e / 2 / r, y: t.y - n / 2 / r, z: r };
}
function nu(t, e, n, r) {
  return t.minX >= e.x && t.maxX <= e.x + n / e.z && t.minY >= e.y && t.maxY <= e.y + r / e.z;
}
const sa = (t) => ({
  id: "view",
  version: 1,
  shapes: t
});
function Fr(t) {
  return t.filter((e) => e.type === "frame").map((e) => ({ id: e.id, name: Ge(e) }));
}
function ru(t, e) {
  return Ws(sa(t), e);
}
function ou(t, e, n) {
  return _s(sa(t), e, n);
}
function ca(t, e, n = t) {
  if (t.length === 0) return null;
  const r = new Map(n.map((d) => [d.id, d])), o = /* @__PURE__ */ new Map(), i = (d) => {
    const c = o.get(d.id);
    if (c) return c;
    const l = ee(d, r, n);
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
  let s = 1 / 0, p = 1 / 0, x = -1 / 0, u = -1 / 0;
  for (const d of t) {
    const c = a(d);
    s = Math.min(s, c.minX), p = Math.min(p, c.minY), x = Math.max(x, c.maxX), u = Math.max(u, c.maxY);
  }
  const y = 40, h = x - s + y * 2, v = u - p + y * 2;
  if (!Number.isFinite(h) || !Number.isFinite(v) || h > Me.maxExportDimension || v > Me.maxExportDimension || h * v > Me.maxExportPixels) return null;
  const m = (d, c, l, g, f) => {
    const b = d.fontSize ?? l, k = Ht(d), $ = Oi(Hn(d));
    if ($.length === 0) return "";
    const S = Ut(d), M = d.textAlign === "right" ? "end" : d.textAlign === "center" ? "middle" : d.textAlign === "left" ? "start" : f, X = M === "end" ? S.maxX - 12 : M === "middle" ? (S.minX + S.maxX) / 2 : S.minX + 12, N = S.minY + b + 12;
    return $.map((Y, D) => {
      const O = Y.map((A) => `<tspan style="${[
        A.bold ? "font-weight:700" : `font-weight:${g}`,
        A.italic ? "font-style:italic" : "",
        A.underline ? "text-decoration:underline" : ""
      ].filter(Boolean).join(";")}">${ae(A.text)}</tspan>`).join("");
      return `<text x="${X}" y="${N + D * b * 1.4}" font-family="${ae(k)}" font-size="${b}" fill="${c}" text-anchor="${M}">${O}</text>`;
    }).join("");
  }, w = t.map((d) => {
    const c = St[d.color ?? "blue"], l = Ut(d), g = qt(d), f = d.rotation ? ` transform="rotate(${d.rotation * 180 / Math.PI} ${g.x} ${g.y})"` : "", b = d.strokeColor ?? (d.color ? St[d.color].border : dt.ink);
    if (d.type === "draw" && d.points) {
      const Y = Fi(d), D = ae(hn(d)), O = Y.opacity === 1 ? "" : ` stroke-opacity="${Y.opacity}" fill-opacity="${Y.opacity}"`;
      return `<path d="${Y.d}" fill="${Y.filled ? D : "none"}" stroke="${Y.filled ? "none" : D}" stroke-width="${Y.width}"${O} stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    if (d.type === "arrow") {
      const Y = i(d), D = d.strokeWidth ?? 2.5, O = Math.max(10, 8 + D * 2), A = Math.max(4, 2 + D), H = Y.routing === "orthogonal" && Y.pathPoints ? Y.pathPoints : null, C = H && H.length > 1, Q = C ? Xr(H) : Y.routing === "curved" ? `M ${Y.start.x} ${Y.start.y} Q ${Y.control.x} ${Y.control.y} ${Y.end.x} ${Y.end.y}` : `M ${Y.start.x} ${Y.start.y} L ${Y.end.x} ${Y.end.y}`, st = C ? Ii(H) : Y.routing === "curved" ? (() => {
        const K = Ue(0.94, Y.start, Y.control, Y.end);
        return Math.atan2(Y.end.y - K.y, Y.end.x - K.x);
      })() : Math.atan2(Y.end.y - Y.start.y, Y.end.x - Y.start.x), ot = C ? cn(H[0], H[1]) : Y.routing === "orthogonal" && Y.start.side ? Y.start.side === "e" ? 0 : Y.start.side === "w" ? Math.PI : Y.start.side === "s" ? Math.PI / 2 : -Math.PI / 2 : cn(Y.start, Y.end), et = d.strokeStyle === "dashed" ? ' stroke-dasharray="8 5"' : d.strokeStyle === "dotted" ? ' stroke-dasharray="1.5 4"' : "", ht = (K, G, Z, nt) => {
        if (K === "dot") return `<circle cx="${G}" cy="${Z}" r="${A}" fill="${b}"/>`;
        if (K === "none") return "";
        const T = `${G - O * Math.cos(nt - 0.4)},${Z - O * Math.sin(nt - 0.4)}`, P = `${G - O * Math.cos(nt + 0.4)},${Z - O * Math.sin(nt + 0.4)}`;
        return `<polygon points="${G},${Z} ${T} ${P}" fill="${b}"/>`;
      }, mt = Y.routing === "orthogonal" && Y.pathPoints ? Ar(Y.pathPoints) : Y.bend === 0 ? { x: (Y.start.x + Y.end.x) / 2, y: (Y.start.y + Y.end.y) / 2 } : Ue(0.5, Y.start, Y.control, Y.end), W = Ge(d), F = W ? `<text x="${mt.x}" y="${mt.y - 6}" text-anchor="middle" font-family="${ae(Ht(d))}" font-size="${d.fontSize ?? 12}" fill="${b}">${ae(W)}</text>` : "";
      return `<path d="${Q}" fill="none" stroke="${b}" stroke-width="${D}" stroke-linecap="round" stroke-linejoin="round"${et}/>` + ht(d.arrowEnd ?? "arrow", Y.end.x, Y.end.y, st) + ht(d.arrowStart ?? "none", Y.start.x, Y.start.y, ot + Math.PI) + F;
    }
    if (d.type === "image" && d.src) {
      const Y = Pr(d.src);
      return Y ? `<image href="${ae(Y)}" x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}"${f}/>` : "";
    }
    if (d.type === "frame")
      return `<g${f}><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" fill="none" stroke="${dt.slate400}" stroke-width="${d.strokeWidth ?? 2}" rx="4"/><text x="${l.minX}" y="${l.minY - 8}" font-family="Inter, system-ui, sans-serif" font-size="13" fill="${dt.muted}">${ae(d.text ?? "프레임")}</text></g>`;
    if (d.type === "note")
      return `<g${f}><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" fill="${Re(d)}"/><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="6" fill="${c.border}"/>` + m(d, ke(d), 14, "600", "start") + "</g>";
    if (d.type === "card") {
      const Y = d.cardStyle === "glass";
      return `<g${f}><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" rx="16" fill="${Y ? dt.glassFill : dt.slateCard}"/><text x="${l.minX + 16}" y="${l.minY + 24}" font-family="Inter, system-ui, sans-serif" font-size="10" fill="${dt.slate400}">[ ${ae(d.category ?? "ENTITY")} ]</text>` + m(d, dt.white, 16, "700", "start") + "</g>";
    }
    const k = d.type === "rect" || d.type === "ellipse" || d.type === "triangle" || d.type === "diamond" || d.type === "hexagon" || d.type === "star" ? d.strokeWidth ?? 2 : 2, $ = Re(d), S = Pi(d), M = d.type === "triangle" || d.type === "diamond" || d.type === "hexagon" || d.type === "star", X = M ? Ei(d.type, l.maxX - l.minX, l.maxY - l.minY).split(" ").map((Y) => {
      const [D, O] = Y.split(",").map(Number);
      return `${D + l.minX},${O + l.minY}`;
    }).join(" ") : "", N = d.type === "ellipse" ? `<ellipse cx="${(l.minX + l.maxX) / 2}" cy="${(l.minY + l.maxY) / 2}" rx="${(l.maxX - l.minX) / 2}" ry="${(l.maxY - l.minY) / 2}" fill="${$}" stroke="${S}" stroke-width="${k}"/>` : M ? `<polygon points="${X}" fill="${$}" stroke="${S}" stroke-width="${k}" stroke-linejoin="round"/>` : `<rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" rx="12" fill="${$}" stroke="${S}" stroke-width="${k}"/>`;
    return `<g${f}>${N}${m(d, c.text, 14, "700", "middle")}</g>`;
  }).join(`
`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${h}" height="${v}" viewBox="${s - y} ${p - y} ${h} ${v}"><rect x="${s - y}" y="${p - y}" width="${h}" height="${v}" fill="${e ? dt.canvasDark : dt.canvasLight}"/>` + w + "</svg>";
}
function iu(t, e) {
  return ca(t, e);
}
function Pn(t, e, n) {
  return ca(
    t.filter((r) => e.has(r.id)),
    n,
    t
  );
}
async function sn(t) {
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
  if (!Number.isSafeInteger(p) || !Number.isSafeInteger(x) || p > Me.maxExportDimension || x > Me.maxExportDimension || p * x > Me.maxExportPixels) return null;
  const u = document.createElement("canvas");
  u.width = p, u.height = x;
  const y = u.getContext("2d");
  return y ? (y.scale(s, s), y.drawImage(a, 0, 0), new Promise((h) => {
    try {
      u.toBlob((v) => h(v), "image/png");
    } catch {
      h(null);
    }
  })) : null;
}
function au(t, e, n) {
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
  const s = 220, p = s * s, x = 80;
  let u = 400;
  const y = u / x;
  for (let h = 0; h < x; h++) {
    for (let v = 0; v < o.length; v++)
      o[v].vx = 0, o[v].vy = 0;
    for (let v = 0; v < o.length; v++)
      for (let m = v + 1; m < o.length; m++) {
        const w = o[v], d = o[m], c = w.x - d.x, l = w.y - d.y, g = Math.hypot(c, l) || 0.01, f = p / g, b = c / g * f, k = l / g * f;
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
function su(t, {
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
    p = As(t);
  } catch {
    return;
  }
  e || (n.current = [], r.current = [], o(p.shapes.map(cu))), i(p.camera), a(/* @__PURE__ */ new Set()), s(null);
}
function cu(t) {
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
      return lu(t);
  }
}
function lu(t) {
  throw new Hs(`Unhandled canvas shape type: ${String(t)}.`);
}
const oi = (t) => t === "draw" || t === "highlighter";
function uu({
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
  setAnnouncement: N,
  createId: Y,
  addMindMapChild: D,
  addMindMapSibling: O,
  interactionRef: A,
  activeDrawRef: H,
  pendingDrawsRef: C,
  startPresentation: Q,
  stopPresentation: st,
  isPresenting: ot
}) {
  const et = Yt((W) => {
    const F = k(), K = un({
      id: Y(),
      x: W.x ?? F.x - W.w / 2,
      y: W.y ?? F.y - W.h / 2,
      ...W
    });
    if (!K) throw new Error("Canvas could not create a valid shape.");
    return g((G) => [...G, K]), f(/* @__PURE__ */ new Set([K.id])), d("select"), N(`${K.type} 추가됨`), K;
  }, [g, Y, d, f, N, k]), ht = Yt(() => iu(n.current, v), [v, n]), mt = Yt(() => Pn(
    n.current,
    (r == null ? void 0 : r.current) ?? /* @__PURE__ */ new Set(),
    v
  ), [v, r, n]);
  Ja(t, () => ({
    addNote: (W) => {
      et({ type: "note", w: 180, h: 180, color: W, text: "" }), X(null);
    },
    addCard: (W, F, K, G) => {
      et({ type: "card", w: 260, h: 150, text: W, category: F, cardStyle: K, color: G });
    },
    addText: () => {
      const W = et({ type: "text", w: 220, h: 44, text: "" });
      X(W.id);
    },
    addShape: (W, F, K) => {
      et({
        type: W,
        w: W === "ellipse" ? 220 : 200,
        h: W === "ellipse" ? 110 : 140,
        color: F,
        text: K ?? ""
      });
    },
    addArrow: () => {
      const W = k(), F = { id: Y(), type: "arrow", x: W.x - 140, y: W.y, w: 280, h: 0 };
      g((K) => [...K, F]), f(/* @__PURE__ */ new Set([F.id])), d("select");
    },
    addImages: (W) => {
      const F = k();
      let K = F.y;
      const G = W.map((Z) => {
        const nt = un({ id: Y(), type: "image", ...Z, x: F.x - Z.w / 2, y: K });
        if (!nt) throw new Error("Invalid canvas image.");
        return K += Z.h + 32, nt;
      });
      g((Z) => [...Z, ...G]), n.current = [...n.current, ...G], f(new Set(G.map((Z) => Z.id))), X(null), d("select");
    },
    addImage: (W, F, K, G) => {
      et({ type: "image", w: K, h: G, src: W, fileName: F });
    },
    addFileCard: (W, F, K) => {
      et({ type: "rect", w: 260, h: 120, color: "purple", text: K, src: F, fileName: W });
    },
    updateShapeText: (W, F) => {
      g((K) => K.map((G) => G.id === W && !G.locked ? { ...G, text: F, html: void 0 } : G));
    },
    setSelectedStrokeWidth: c,
    // While a pen tool is active the "active colour" is the pen colour, so
    // hosts that drive the palette through the handle see the same thing the
    // user sees on the canvas. Other tools keep the note/shape colour.
    setActiveColor: (W) => {
      oi(i.current) ? p(W) : x(W);
    },
    getActiveColor: () => oi(i.current) ? s.current : a.current,
    setTool: d,
    undo: () => {
      const W = u.current.pop();
      W && (y.current.push(n.current), $(W), f(/* @__PURE__ */ new Set()), X(null), l(), N("실행 취소"));
    },
    redo: () => {
      const W = y.current.pop();
      W && (u.current.push(n.current), $(W), f(/* @__PURE__ */ new Set()), X(null), l(), N("다시 실행"));
    },
    copySelected: b.copySelected,
    pasteClipboard: b.pasteClipboard,
    deleteSelected: b.deleteSelected,
    duplicateSelected: b.duplicateSelected,
    rotateSelected: b.rotateSelected,
    group: b.group,
    ungroup: b.ungroup,
    reorderSelected: b.reorderSelected,
    addMindMapChild: D,
    addMindMapSibling: O,
    zoomBy: (W) => {
      M((F) => {
        var T;
        const K = (T = e.current) == null ? void 0 : T.getBoundingClientRect(), G = Math.min(w, Math.max(m, F.z * W));
        if (!K) return { ...F, z: G };
        const Z = F.x + K.width / 2 / F.z, nt = F.y + K.height / 2 / F.z;
        return { x: Z - K.width / 2 / G, y: nt - K.height / 2 / G, z: G };
      });
    },
    zoomTo: (W) => {
      M((F) => {
        var T;
        const K = (T = e.current) == null ? void 0 : T.getBoundingClientRect(), G = Math.min(w, Math.max(m, W));
        if (!K) return { ...F, z: G };
        const Z = F.x + K.width / 2 / F.z, nt = F.y + K.height / 2 / F.z;
        return { x: Z - K.width / 2 / G, y: nt - K.height / 2 / G, z: G };
      });
    },
    resetZoom: () => {
      M((W) => {
        var Z;
        const F = (Z = e.current) == null ? void 0 : Z.getBoundingClientRect();
        if (!F) return { ...W, z: 1 };
        const K = W.x + F.width / 2 / W.z, G = W.y + F.height / 2 / W.z;
        return { x: K - F.width / 2, y: G - F.height / 2, z: 1 };
      });
    },
    zoomToFit: () => {
      var V;
      const W = n.current, F = (V = e.current) == null ? void 0 : V.getBoundingClientRect();
      if (W.length === 0 || !F) return;
      let K = 1 / 0, G = 1 / 0, Z = -1 / 0, nt = -1 / 0;
      for (const z of W) {
        const B = Mt(z);
        K = Math.min(K, B.minX), G = Math.min(G, B.minY), Z = Math.max(Z, B.maxX), nt = Math.max(nt, B.maxY);
      }
      const T = 80, P = Math.min(w, Math.max(
        m,
        Math.min(F.width / (Z - K + T * 2), F.height / (nt - G + T * 2))
      ));
      M({
        x: (K + Z) / 2 - F.width / 2 / P,
        y: (G + nt) / 2 - F.height / 2 / P,
        z: P
      });
    },
    listFrames: () => Fr(n.current),
    startPresentation: Q,
    stopPresentation: st,
    isPresenting: ot,
    focusShape: (W) => {
      var nt;
      const F = n.current.find((T) => T.id === W), K = (nt = e.current) == null ? void 0 : nt.getBoundingClientRect();
      if (!F || !K) return;
      const G = Mt(F), Z = on(G, K.width, K.height, m, w);
      M({ ...Z, z: Math.min(Z.z, 1) });
    },
    autoLayout: () => au(n.current, g, () => N("자동 배치 완료")),
    exportSvg: ht,
    exportPng: () => sn(ht),
    exportSvgForSelection: mt,
    exportPngForSelection: () => sn(mt),
    getSnapshot: () => ({ version: "canvas-v1", shapes: n.current, camera: o.current }),
    isInteracting: () => ((A == null ? void 0 : A.current.kind) ?? "none") !== "none" || !!(H != null && H.current) || ((C == null ? void 0 : C.current.length) ?? 0) > 0,
    loadSnapshot: (W) => su(W, {
      controlled: h,
      past: u,
      future: y,
      setLocalShapes: S,
      setCamera: M,
      selectNow: f,
      setEditingId: X
    })
  }), [
    et,
    D,
    O,
    ht,
    mt,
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
    N,
    k,
    h,
    Q,
    st,
    ot
  ]);
}
function du(t) {
  return t.altKey || !t.ctrlKey && !t.metaKey ? null : t.code === "KeyZ" ? t.shiftKey ? "redo" : "undo" : t.code === "KeyY" ? "redo" : null;
}
function hu(t) {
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
function fu(t) {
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
function mu({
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
  addMindMapSibling: S,
  presentingRef: M,
  presentationActionsRef: X
}) {
  const N = Yt((Y, D) => {
    const O = r.current;
    O.size !== 0 && w((A) => A.map((H) => {
      var C;
      return O.has(H.id) && !H.locked ? {
        ...H,
        x: H.x + Y,
        y: H.y + D,
        points: (C = H.points) == null ? void 0 : C.map(([Q, st]) => [Q + Y, st + D])
      } : H;
    }));
  }, [w, r]);
  Tt(() => {
    const Y = (C) => {
      const Q = C;
      return !!Q && (Q.tagName === "INPUT" || Q.tagName === "TEXTAREA" || Q.isContentEditable);
    }, D = (C) => C instanceof Element && !!C.closest("input, select, button, textarea, option, label, [data-canvas-control]"), O = (C) => {
      var K, G, Z, nt, T, P, V, z, B, q, L, ct, rt, bt, Ct, lt, Pt, ne, Zt, zt, Jt, yt;
      const Q = t.current, st = document.activeElement, ot = C.target instanceof Node && !!(Q != null && Q.contains(C.target)), et = !!Q && (st === Q || Q.contains(st));
      if (!ot && !et) return;
      if (M != null && M.current) {
        if (D(C.target) && (C.code === "Space" || C.key === "Enter") || C.key === "Tab" || C.ctrlKey || C.metaKey || C.altKey) return;
        const pt = fu(C);
        if (pt) {
          C.preventDefault();
          const tt = X == null ? void 0 : X.current;
          pt === "next" ? (K = tt == null ? void 0 : tt.next) == null || K.call(tt) : pt === "previous" ? (G = tt == null ? void 0 : tt.previous) == null || G.call(tt) : pt === "first" ? (Z = tt == null ? void 0 : tt.first) == null || Z.call(tt) : pt === "last" ? (nt = tt == null ? void 0 : tt.last) == null || nt.call(tt) : (T = tt == null ? void 0 : tt.end) == null || T.call(tt);
        } else D(C.target) || C.preventDefault();
        return;
      }
      if (D(C.target)) return;
      if (C.code === "Space" && !Y(C.target)) {
        y(!0), C.preventDefault();
        return;
      }
      if (Y(C.target)) {
        if (C.key === "Escape")
          C.preventDefault(), h(null), (P = e.current) == null || P.blur(), (V = t.current) == null || V.focus();
        else if ((C.key === "Delete" || C.key === "Backspace") && !o.current) {
          const pt = r.current;
          d(pt) && C.preventDefault();
        }
        return;
      }
      const ht = r.current, mt = du(C);
      if (mt) {
        if (C.preventDefault(), mt === "redo") {
          const pt = x.current.pop();
          pt && (p.current.push(n.current), v(pt), l(), m("다시 실행"));
        } else {
          const pt = p.current.pop();
          pt && (x.current.push(n.current), v(pt), l(), m("실행 취소"));
        }
        c(/* @__PURE__ */ new Set());
        return;
      }
      const W = C.metaKey || C.ctrlKey;
      if (W && C.key.toLowerCase() === "c") {
        C.preventDefault(), k.copySelected();
        return;
      }
      if (W && C.key.toLowerCase() === "v") return;
      if (W && C.key.toLowerCase() === "d") {
        C.preventDefault(), k.duplicateSelected();
        return;
      }
      if (W && C.key.toLowerCase() === "g") {
        if (C.preventDefault(), C.shiftKey)
          ht.size > 0 && (w((pt) => pt.map((tt) => ht.has(tt.id) ? { ...tt, groupId: void 0 } : tt)), m("그룹 해제됨"));
        else if (ht.size > 1) {
          const pt = b("g");
          w((tt) => tt.map(($t) => ht.has($t.id) ? { ...$t, groupId: pt } : $t)), m(`${ht.size}개 그룹화됨`);
        }
        return;
      }
      if (W && C.shiftKey && C.code === "KeyL") {
        C.preventDefault(), ht.size > 0 && k.toggleLocked();
        return;
      }
      if (W && C.key.toLowerCase() === "a") {
        C.preventDefault(), c(new Set(n.current.map((pt) => pt.id))), m(`전체 ${n.current.length}개 선택됨`);
        return;
      }
      if (C.key === "Delete" || C.key === "Backspace") {
        d(ht) && C.preventDefault();
        return;
      }
      if (C.altKey && !C.metaKey && !C.ctrlKey && (C.code === "ArrowRight" || C.code === "ArrowDown")) {
        if (C.repeat) {
          C.preventDefault();
          return;
        }
        if (C.code === "ArrowRight" ? $() : S()) {
          C.preventDefault();
          return;
        }
      }
      if (C.key.startsWith("Arrow")) {
        C.preventDefault();
        const pt = C.shiftKey ? 10 : 1;
        C.key === "ArrowLeft" && N(-pt, 0), C.key === "ArrowRight" && N(pt, 0), C.key === "ArrowUp" && N(0, -pt), C.key === "ArrowDown" && N(0, pt);
        return;
      }
      if (C.key === "Tab" && !o.current && n.current.length > 0) {
        C.preventDefault();
        const pt = ((z = n.current.find((Ft) => ht.has(Ft.id))) == null ? void 0 : z.id) ?? null, tt = ou(n.current, pt, C.shiftKey ? -1 : 1);
        if (!tt) return;
        c(/* @__PURE__ */ new Set([tt])), (q = (B = f == null ? void 0 : f.current) == null ? void 0 : B.revealShape) == null || q.call(B, tt);
        const $t = n.current.find((Ft) => Ft.id === tt);
        $t && m(`${$t.type} 선택됨: ${Ge($t) || "내용 없음"}`);
        return;
      }
      if ((C.metaKey || C.ctrlKey) && !C.altKey && C.code === "KeyF") {
        C.preventDefault(), (ct = (L = f == null ? void 0 : f.current) == null ? void 0 : L.openFind) == null || ct.call(L);
        return;
      }
      if (C.altKey && !C.metaKey && !C.ctrlKey && C.code === "Digit1") {
        C.preventDefault(), (bt = (rt = f == null ? void 0 : f.current) == null ? void 0 : rt.fitAll) == null || bt.call(rt);
        return;
      }
      if (C.altKey && !C.metaKey && !C.ctrlKey && C.code === "Digit2") {
        C.preventDefault(), (lt = (Ct = f == null ? void 0 : f.current) == null ? void 0 : Ct.fitSelection) == null || lt.call(Ct);
        return;
      }
      if (C.altKey && !C.metaKey && !C.ctrlKey && C.code === "Digit3") {
        C.preventDefault(), (ne = (Pt = f == null ? void 0 : f.current) == null ? void 0 : Pt.zoomMax) == null || ne.call(Pt);
        return;
      }
      if (!o.current && (C.code === "BracketRight" || C.code === "BracketLeft") && !C.metaKey && !C.ctrlKey && !C.altKey) {
        C.preventDefault(), (zt = (Zt = f == null ? void 0 : f.current) == null ? void 0 : Zt.smartZoom) == null || zt.call(Zt, C.code === "BracketRight" ? 1 : -1);
        return;
      }
      if (C.key === "Enter" && ht.size === 1) {
        const pt = n.current.find((tt) => ht.has(tt.id));
        pt && !pt.locked && u.includes(pt.type) && (C.preventDefault(), h(pt.id));
        return;
      }
      if (C.key === "Escape") {
        if (i.current.kind === "connect") {
          C.preventDefault(), a({ kind: "none" });
          return;
        }
        if (o.current) {
          C.preventDefault(), h(null), (Jt = e.current) == null || Jt.blur(), (yt = t.current) == null || yt.focus(), g("select");
          return;
        }
        c(/* @__PURE__ */ new Set()), g("select");
        return;
      }
      const F = hu(C);
      F && (C.preventDefault(), s.current = F, g(F));
    }, A = (C) => {
      const Q = t.current;
      !Q || !(document.activeElement === Q || Q.contains(document.activeElement)) || C.code === "Space" && y(!1);
    }, H = (C) => {
      const Q = t.current;
      if (!Q) return;
      const st = document.activeElement, ot = st === Q || Q.contains(st), et = C.target instanceof Node && Q.contains(C.target);
      if (!ot && !et || Y(C.target) || Y(st) || D(C.target)) return;
      const ht = Rl(C.clipboardData);
      C.preventDefault(), k.pasteContent(ht).then((mt) => {
        mt || m("붙여넣을 내용이 없습니다");
      });
    };
    return window.addEventListener("keydown", O), window.addEventListener("keyup", A), document.addEventListener("paste", H), () => {
      window.removeEventListener("keydown", O), window.removeEventListener("keyup", A), document.removeEventListener("paste", H);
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
    x,
    N,
    l,
    g,
    p,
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
function On(t) {
  return t.pointerType === "pen";
}
function pu() {
  return typeof navigator < "u" && navigator.maxTouchPoints > 0 ? !0 : typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(any-pointer: coarse)").matches;
}
function xu(t, e) {
  return e && On(t);
}
function gu(t, e) {
  return !t || On(e);
}
function ze(t, e) {
  return [(t[0] - e.x) * e.z, (t[1] - e.y) * e.z];
}
function ii(t, e, n, r, o, i) {
  if (r === "raw") {
    let u = t[t.length - 1];
    for (let y = 0; y < e.length; y++) {
      const h = e[y];
      if (t.length >= Me.maxDrawPoints) return;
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
  const a = Math.max(n, 0.1), s = 0.05 / a, p = 4 / a;
  let x = t[t.length - 1];
  for (const u of e) {
    if (!x) {
      t.push(u), x = u;
      continue;
    }
    const y = u[0] - x[0], h = u[1] - x[1], v = Math.hypot(y, h);
    if (v < s) continue;
    const m = Math.max(1, Math.ceil(v / p)), w = Math.min(m, Me.maxDrawPoints - t.length);
    if (w <= 0) return;
    for (let d = 1; d <= w; d++) {
      const c = [
        x[0] + y * (d / m),
        x[1] + h * (d / m)
      ];
      t.push(c);
    }
    x = t[t.length - 1];
  }
}
function vu(t) {
  const e = (t.points ?? []).map(([s, p]) => [s, p]);
  if (e.length === 0) return t;
  let n = e[0][0], r = e[0][1], o = n, i = r;
  for (const [s, p] of e)
    n = Math.min(n, s), r = Math.min(r, p), o = Math.max(o, s), i = Math.max(i, p);
  const a = { ...t, points: e, x: n, y: r, w: o - n, h: i - r };
  return t.pressures && t.pressures.length === e.length ? a.pressures = [...t.pressures] : delete a.pressures, a;
}
function ai(t, e, n) {
  if (e.type !== "draw") return;
  const r = e.points ?? [];
  if (r.length === 0) return;
  const o = e.strokeWidth ?? 3, i = e.drawMode ?? "pen", a = hn(e);
  if (t.save(), t.globalAlpha = i === "highlighter" ? 0.35 : 1, t.fillStyle = a, r.length === 1 && e.inkStyle === void 0) {
    const [u, y] = ze(r[0], n);
    t.beginPath(), t.arc(u, y, Math.max(Yn(o, i) * n.z, 0.5), 0, Math.PI * 2), t.fill(), t.restore();
    return;
  }
  if (typeof Path2D == "function") {
    const u = Nr(e);
    t.scale(n.z, n.z), t.translate(-n.x, -n.y);
    const y = new Path2D(u.d);
    u.filled ? t.fill(y) : (t.strokeStyle = a, t.lineWidth = u.width, t.lineCap = "round", t.lineJoin = "round", t.stroke(y)), t.restore();
    return;
  }
  if (r.length === 1 || e.inkStyle === "raw" && r.every(([u, y]) => u === r[0][0] && y === r[0][1])) {
    const [u, y] = ze(r[0], n);
    t.beginPath(), t.arc(u, y, Yn(o, i) * n.z, 0, Math.PI * 2), t.fill(), t.restore();
    return;
  }
  if (Li(e)) {
    const u = Di(r, e.pressures, o);
    if (u.length > 0) {
      t.beginPath();
      const [y, h] = ze([u[0][0], u[0][1]], n);
      t.moveTo(y, h);
      for (let v = 1; v < u.length; v++) {
        const [m, w] = ze([u[v][0], u[v][1]], n);
        t.lineTo(m, w);
      }
      t.closePath(), t.fill();
    }
    t.restore();
    return;
  }
  if (e.inkStyle === "raw") {
    t.beginPath();
    const u = r.map((v) => ze(v, n));
    t.moveTo(u[0][0], u[0][1]);
    for (let v = 1; v < u.length - 1; v++) {
      const [m, w] = u[v], [d, c] = u[v + 1];
      t.quadraticCurveTo(m, w, (m + d) / 2, (w + c) / 2);
    }
    const [y, h] = u[u.length - 1];
    t.lineTo(y, h), t.strokeStyle = a, t.lineWidth = Yn(o, i) * 2 * n.z, t.lineCap = "round", t.lineJoin = "round", t.stroke(), t.restore();
    return;
  }
  const s = Ti(r, o, i);
  if (s.length === 0) {
    t.restore();
    return;
  }
  t.beginPath();
  const [p, x] = ze([s[0][0], s[0][1]], n);
  t.moveTo(p, x);
  for (let u = 1; u < s.length; u++) {
    const [y, h] = ze([s[u][0], s[u][1]], n);
    t.lineTo(y, h);
  }
  t.closePath(), t.fill(), t.restore();
}
function yu(t, e, n, r) {
  const o = Math.max(1, Math.min(2, r)), i = Math.max(1, Math.round(e * o)), a = Math.max(1, Math.round(n * o));
  return t.width !== i && (t.width = i), t.height !== a && (t.height = a), t.style.width = `${e}px`, t.style.height = `${n}px`, o;
}
function Wn(t, e, n, r, o = 1) {
  var s;
  if (!t) return;
  const i = (s = t.getContext) == null ? void 0 : s.call(t, "2d");
  if (!i) return;
  const a = Math.max(1, Math.min(2, o || 1));
  i.setTransform(1, 0, 0, 1, 0, 0), i.clearRect(0, 0, t.width, t.height), i.setTransform(a, 0, 0, a, 0, 0);
  for (const p of e) ai(i, p, r);
  n && ai(i, n, r), i.setTransform(1, 0, 0, 1, 0, 0);
}
const bu = 400;
function wu({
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
  cancelHistory: N,
  commit: Y,
  onToolChange: D,
  expandToGroups: O,
  toPage: A,
  createId: H,
  liveStrokeCanvasRef: C,
  activeDrawRef: Q,
  pendingDrawsRef: st,
  setIsPenMode: ot
}) {
  const et = H, ht = ft(null), mt = (z, B) => {
    var rt;
    const q = ((rt = e.current) == null ? void 0 : rt.dataset.canvasActiveTool) === "text" ? "text" : x.current;
    if (q !== "note" && q !== "text") return;
    const L = A(z, B);
    if (q === "text") {
      const bt = new Map(s.current.map((lt) => [lt.id, lt])), Ct = [...s.current].reverse().find((lt) => b.includes(lt.type) && je(lt, L.x, L.y, a.current.z, bt, s.current));
      if (Ct) {
        M(/* @__PURE__ */ new Set([Ct.id])), $(Ct.id), x.current = "select", D("select");
        return;
      }
    }
    const ct = q === "note" ? { id: et(), type: "note", x: L.x - 90, y: L.y - 90, w: 180, h: 180, color: "yellow", text: "" } : { id: et(), type: "text", x: L.x, y: L.y - 22, w: 220, h: 44, text: "" };
    Y((bt) => [...bt, ct]), M(/* @__PURE__ */ new Set([ct.id])), $(ct.id), x.current = "select", D("select");
  };
  Tt(() => {
    const z = (q) => {
      var L;
      u.current || q.target instanceof Element && q.target.closest('[role="textbox"], [data-canvas-inspector], [data-canvas-find], [data-canvas-minimap], [data-canvas-floating-bar]') || (L = e.current) != null && L.contains(q.target) && mt(q.clientX, q.clientY);
    }, B = (q) => {
      var L;
      u.current && (q.target instanceof Element && q.target.closest("[data-canvas-editor]") || (q.preventDefault(), (L = window.getSelection()) == null || L.removeAllRanges()));
    };
    return window.addEventListener("click", z, !0), document.addEventListener("selectstart", B, !0), () => {
      window.removeEventListener("click", z, !0), document.removeEventListener("selectstart", B, !0);
    };
  }, [e, u]);
  const W = () => {
    const [z, B] = [...r.current.values()], q = a.current;
    S({
      kind: "pinch",
      startDist: Math.hypot(B.x - z.x, B.y - z.y) || 1,
      startZoom: q.z,
      startMidX: (z.x + B.x) / 2,
      startMidY: (z.y + B.y) / 2,
      camX: q.x,
      camY: q.y
    });
  };
  return { onPointerDown: (z) => {
    var Jt, yt, pt;
    let B = x.current;
    const q = z.target instanceof Element ? z.target : z.currentTarget, L = z.currentTarget.hasPointerCapture(z.pointerId) || q.hasPointerCapture(z.pointerId);
    if (!u.current && xu(z, L || pu()) && (N(), r.current.clear(), Q.current = null, Wn(
      C.current,
      st.current,
      null,
      a.current,
      window.devicePixelRatio || 1
    ), S({ kind: "none" }), B !== "draw" && B !== "highlighter" && B !== "eraser" && (B = "draw", x.current = "draw", D("draw")), ot(!0)), u.current && z.pointerType === "touch") {
      if (z.cancelable && z.preventDefault(), o.current.kind !== "none") return;
      r.current.set(z.pointerId, { x: z.clientX, y: z.clientY });
      try {
        z.currentTarget.setPointerCapture(z.pointerId);
      } catch {
      }
      r.current.size === 2 && W();
      return;
    }
    if (!gu(u.current, z)) {
      z.cancelable && z.preventDefault();
      return;
    }
    On(z) && o.current.kind === "drawing" && t.finish(), u.current && On(z) && (o.current.kind === "none" || o.current.kind === "pinch") && (r.current.clear(), S({ kind: "none" }));
    const ct = z.target instanceof Element ? z.target : null, rt = !!(ct != null && ct.closest("[data-canvas-editor]")) && i.current !== null;
    r.current.set(z.pointerId, { x: z.clientX, y: z.clientY });
    const bt = o.current;
    if (bt.kind === "drawing" && bt.pointerId !== z.pointerId) {
      r.current.delete(z.pointerId);
      return;
    }
    !rt && z.cancelable && z.preventDefault();
    const Ct = z.currentTarget;
    try {
      Ct.setPointerCapture(z.pointerId);
    } catch {
    }
    if (r.current.size === 2) {
      W();
      return;
    }
    if (r.current.size > 2) return;
    if (z.button === 1 || f || B === "hand" || z.button === 0 && B === "select" && z.altKey) {
      S({ kind: "pan", startX: z.clientX, startY: z.clientY, camX: c.x, camY: c.y });
      return;
    }
    if (z.button !== 0) return;
    const lt = A(z.clientX, z.clientY), Pt = p.current;
    if (rt || ($(null), (Jt = n.current) == null || Jt.blur(), (yt = e.current) == null || yt.focus()), B === "draw" || B === "highlighter") {
      const tt = new Map(l.map((Ot) => [Ot.id, Ot])), $t = [...l].reverse().find((Ot) => Ot.type === "note" && je(Ot, lt.x, lt.y, c.z, tt, l)), Ft = {
        id: et(),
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
        drawMode: B === "highlighter" ? "highlighter" : "pen",
        ...$t ? { parentId: $t.id } : {},
        // Real stylus pressure shapes raw pen ink. Mouse, touch and the
        // highlighter keep an even width, as does smoothed ink.
        ...z.pointerType === "pen" && z.pressure > 0 && w === "raw" && B === "draw" ? { pressures: [Math.min(1, z.pressure)] } : {}
      };
      t.start(Ft, z);
      return;
    }
    if (B === "arrow" || B === "frame" || Ks.includes(B)) {
      const tt = B, $t = B === "arrow" ? { id: et(), type: "arrow", x: lt.x, y: lt.y, w: 0, h: 0, color: y.current } : B === "frame" ? { id: et(), type: "frame", x: lt.x, y: lt.y, w: 0, h: 0, text: "프레임" } : { id: et(), type: tt, x: lt.x, y: lt.y, w: 0, h: 0, color: y.current, text: "" };
      X(), k((Ft) => [...Ft, $t]), S({ kind: "creating", id: $t.id, startX: lt.x, startY: lt.y });
      return;
    }
    if (B === "note" || B === "text") {
      mt(z.clientX, z.clientY);
      return;
    }
    if (B === "eraser") {
      X();
      const tt = d ?? He, $t = Br[tt.size] ?? _i, Ft = { inkOnly: tt.inkOnly, wholeStroke: tt.wholeStroke };
      k((Ot) => Cc(Ot, lt.x, lt.y, $t, c.z, Ft)), S({ kind: "erasing", lastX: lt.x, lastY: lt.y, radius: $t, ...Ft });
      return;
    }
    if (B === "lasso") {
      ht.current = null, S({
        kind: "lasso",
        points: [{ x: lt.x, y: lt.y }],
        baseSelection: [...Pt],
        additive: z.shiftKey
      });
      return;
    }
    const ne = new Map(l.map((tt) => [tt.id, tt])), Zt = i.current ? l.find((tt) => tt.id === i.current) : void 0, zt = rt && Zt ? Zt : [...l].reverse().find((tt) => je(tt, lt.x, lt.y, c.z, ne, l));
    if (!zt)
      ht.current = null;
    else {
      const tt = Date.now(), $t = !z.shiftKey && b.includes(zt.type) && ((pt = ht.current) == null ? void 0 : pt.id) === zt.id && tt - ht.current.time < bu, Ft = $t && !zt.locked ? zt.id : void 0;
      ht.current = $t ? null : { id: zt.id, time: tt };
      const Ot = z.shiftKey ? new Set(Pt).add(zt.id) : Pt.has(zt.id) ? Pt : /* @__PURE__ */ new Set([zt.id]), Qt = O(Ot);
      M(Qt);
      const Gt = /* @__PURE__ */ new Map(), me = new Set(l.filter((Xt) => !Xt.locked).map((Xt) => Xt.id));
      for (const Xt of l) {
        if (Xt.locked) continue;
        const re = Xt.parentId !== void 0 && Qt.has(Xt.parentId) && me.has(Xt.parentId);
        (Qt.has(Xt.id) || re) && Gt.set(Xt.id, Xt);
      }
      for (const Xt of l) {
        if (Xt.type !== "frame" || Xt.locked || !Qt.has(Xt.id)) continue;
        const re = Mt(Xt);
        for (const Kt of l) {
          if (Kt.id === Xt.id || Kt.locked || Gt.has(Kt.id)) continue;
          const pe = qt(Kt);
          pe.x >= re.minX && pe.x <= re.maxX && pe.y >= re.minY && pe.y <= re.maxY && Gt.set(Kt.id, Kt);
        }
      }
      if (Gt.size === 0) return;
      X(), S({ kind: "move", startX: lt.x, startY: lt.y, origin: Gt, editOnReleaseId: Ft });
      return;
    }
    z.shiftKey || M(/* @__PURE__ */ new Set()), S({
      kind: "marquee",
      startX: lt.x,
      startY: lt.y,
      curX: lt.x,
      curY: lt.y,
      screenStartX: z.clientX,
      screenStartY: z.clientY
    });
  }, onResizeHandleDown: (z, B, q) => {
    B.locked || (z.stopPropagation(), r.current.set(z.pointerId, { x: z.clientX, y: z.clientY }), X(), S({ kind: "resize", id: B.id, handle: q, start: B }));
  }, onRotateHandleDown: (z, B) => {
    if (z.stopPropagation(), B.locked) return;
    r.current.set(z.pointerId, { x: z.clientX, y: z.clientY });
    const q = A(z.clientX, z.clientY), L = qt(B);
    X(), S({
      kind: "rotate",
      id: B.id,
      startAngle: Math.atan2(q.y - L.y, q.x - L.x),
      startRotation: B.rotation ?? 0
    });
  }, onSelectionRotateHandleDown: (z) => {
    z.stopPropagation(), z.cancelable && z.preventDefault();
    const B = s.current, q = [...p.current].filter((rt) => B.some((bt) => bt.id === rt && !bt.locked)), L = ea(B, new Set(q));
    if (!L) return;
    r.current.set(z.pointerId, { x: z.clientX, y: z.clientY });
    try {
      z.currentTarget.setPointerCapture(z.pointerId);
    } catch {
    }
    const ct = A(z.clientX, z.clientY);
    X(), S({ kind: "rotate-selection", ids: q, pivot: L, startAngle: Math.atan2(ct.y - L.y, ct.x - L.x), start: B });
  }, onConnectHandleDown: (z, B) => {
    z.stopPropagation(), r.current.set(z.pointerId, { x: z.clientX, y: z.clientY });
    const q = A(z.clientX, z.clientY);
    S({ kind: "connect", fromId: B.id, toX: q.x, toY: q.y, hoverId: null });
  }, onBendHandleDown: (z, B) => {
    z.stopPropagation(), !B.locked && (r.current.set(z.pointerId, { x: z.clientX, y: z.clientY }), X(), S({ kind: "bend", id: B.id }));
  }, onOrthogonalSegmentHandleDown: (z, B, q) => {
    z.stopPropagation(), r.current.set(z.pointerId, { x: z.clientX, y: z.clientY }), !B.locked && (X(), S({ kind: "orthogonal-segment", id: B.id, segmentIndex: q }));
  }, onArrowEndpointDown: (z, B, q) => {
    z.stopPropagation(), !B.locked && (r.current.set(z.pointerId, { x: z.clientX, y: z.clientY }), X(), S({ kind: "arrow-endpoint", id: B.id, endpoint: q, hoverId: null }));
  } };
}
function ku({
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
  selectNow: y,
  expandToGroups: h,
  endHistory: v,
  commit: m,
  onToolChange: w,
  createId: d,
  drawing: c
}) {
  const l = d;
  Tt(() => {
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
        if (p([]), b.kind === "lasso") {
          if (f.type === "pointerup") {
            const S = r(f.clientX, f.clientY), M = b.points[b.points.length - 1], X = M && Math.hypot(S.x - M.x, S.y - M.y) > 1e-9 ? [...b.points, S] : b.points, N = X.length >= 3 ? o.current.filter((D) => !D.locked && bc(qt(D), X)).map((D) => D.id) : [], Y = b.additive ? b.baseSelection : [];
            y(h(/* @__PURE__ */ new Set([...Y, ...N]))), x(N.length > 0 ? `${N.length}개 올가미 선택됨` : "올가미 안에 선택할 항목이 없습니다");
          }
          u({ kind: "none" });
          return;
        }
        if (b.kind === "erasing") {
          if (f.type === "pointerup") {
            const S = r(f.clientX, f.clientY);
            i((M) => Kr(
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
          const M = o.current.find((H) => H.id === b.fromId);
          if (u({ kind: "none" }), !M) return;
          const X = { x: b.toX, y: b.toY }, N = qt(M);
          if (!b.hoverId && Math.hypot(X.x - N.x, X.y - N.y) < 30) return;
          const Y = [];
          let D = b.hoverId, O = null;
          if (!D) {
            const H = Rr(
              M,
              { x: X.x - Math.abs(M.w) / 2, y: X.y - Math.abs(M.h) / 2 },
              l()
            );
            Y.push(H), O = H, D = H.id;
          }
          const A = Ur(M.id, D, l());
          Y.push(A), m((H) => [...H, ...Y]), O ? (y(/* @__PURE__ */ new Set([O.id])), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (C) => {
            C();
          })(() => a(O.type === "image" ? null : O.id)), x("개체 생성 및 연결됨")) : (y(/* @__PURE__ */ new Set([A.id])), typeof requestAnimationFrame == "function" ? requestAnimationFrame(() => a(A.id)) : a(A.id), x("연결 생성됨"));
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
            const N = Ut(X);
            return { ...X, x: N.minX, y: N.minY, w: N.maxX - N.minX, h: N.maxY - N.minY };
          })), v(), y(/* @__PURE__ */ new Set([b.id])), w("select"), u({ kind: "none" });
          return;
        }
        if ((b.kind === "move" || b.kind === "resize" || b.kind === "rotate" || b.kind === "rotate-selection" || b.kind === "orthogonal-segment" || b.kind === "arrow-endpoint") && v(), b.kind === "move" && b.editOnReleaseId && f.type === "pointerup") {
          const S = r(f.clientX, f.clientY);
          Math.hypot(S.x - b.startX, S.y - b.startY) * n.current.z <= Lc && a(b.editOnReleaseId);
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
function Gr() {
  return typeof navigator > "u" ? !1 : /iPad|iPhone|iPod/.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
}
function Or(t) {
  let e = [];
  if (!Gr() && typeof t.getCoalescedEvents == "function")
    try {
      e = t.getCoalescedEvents();
    } catch {
    }
  return [...e, t].filter((n) => Number.isFinite(n.clientX) && Number.isFinite(n.clientY));
}
function Mu({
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
  selectNow: y,
  expandToGroups: h,
  toPage: v,
  drawing: m
}) {
  Tt(() => {
    const w = (d) => {
      var f, b;
      if (!n.current.has(d.pointerId)) return;
      n.current.set(d.pointerId, { x: d.clientX, y: d.clientY });
      const c = r.current;
      if (c.kind === "none") return;
      const l = o.current;
      if (c.kind === "pinch") {
        if (n.current.size < 2) return;
        const [k, $] = [...n.current.values()], S = Math.hypot($.x - k.x, $.y - k.y) || 1, M = (k.x + $.x) / 2, X = (k.y + $.y) / 2, N = (f = e.current) == null ? void 0 : f.getBoundingClientRect();
        if (!N) return;
        const Y = Math.min(Tc, Math.max(Ec, c.startZoom * (S / c.startDist))), D = c.camX + (c.startMidX - N.left) / c.startZoom, O = c.camY + (c.startMidY - N.top) / c.startZoom;
        a({ x: D - (M - N.left) / Y, y: O - (X - N.top) / Y, z: Y });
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
        const k = Or(d).map((M) => v(M.clientX, M.clientY)), $ = [{ x: c.lastX, y: c.lastY }, ...k];
        s((M) => {
          let X = M;
          for (let N = 1; N < $.length; N++)
            X = Kr(X, $[N - 1], $[N], c.radius, l.z, c);
          return X;
        });
        const S = k.at(-1);
        S && (p(S), u({ ...c, lastX: S.x, lastY: S.y }));
        return;
      }
      if (c.kind === "connect") {
        const k = i.current, $ = new Map(k.map((M) => [M.id, M])), S = [...k].reverse().find((M) => M.id !== c.fromId && Ln.includes(M.type) && je(M, g.x, g.y, l.z, $, k));
        u({ ...c, toX: g.x, toY: g.y, hoverId: (S == null ? void 0 : S.id) ?? null });
        return;
      }
      if (c.kind === "bend") {
        const k = i.current, $ = k.find((A) => A.id === c.id);
        if (!$) return;
        const S = ee($, new Map(k.map((A) => [A.id, A])), k), M = S.end.x - S.start.x, X = S.end.y - S.start.y, N = Math.hypot(M, X) || 1, Y = (S.start.x + S.end.x) / 2, D = (S.start.y + S.end.y) / 2, O = (g.x - Y) * (-X / N) + (g.y - D) * (M / N);
        s((A) => A.map((H) => H.id === c.id ? { ...H, bend: O } : H));
        return;
      }
      if (c.kind === "orthogonal-segment") {
        const k = i.current, $ = k.find((O) => O.id === c.id);
        if (!$) return;
        const S = ee($, new Map(k.map((O) => [O.id, O])), k), M = S.routing === "orthogonal" ? S.pathPoints : void 0;
        if (!M || M.length < 2) return;
        const X = M[c.segmentIndex], N = M[c.segmentIndex + 1];
        if (!X || !N) return;
        const Y = X.x === N.x ? g.x : g.y, D = qs(M, c.segmentIndex, Y);
        s((O) => O.map((A) => A.id === c.id ? { ...A, routing: "orthogonal", orthogonalVariant: void 0, orthogonalWaypoints: D.slice(1, -1).map((H) => ({ x: H.x, y: H.y })) } : A));
        return;
      }
      if (c.kind === "arrow-endpoint") {
        const k = i.current, $ = k.find((D) => D.id === c.id);
        if (!$) return;
        const S = new Map(k.map((D) => [D.id, D])), M = ee($, S, k), X = c.endpoint === "start" ? M.end : M.start, N = [...k].reverse().find((D) => D.id !== $.id && Ln.includes(D.type) && je(D, g.x, g.y, l.z, S, k)), Y = N ? Ee(N, X.x, X.y) : { x: g.x, y: g.y };
        u({ ...c, hoverId: (N == null ? void 0 : N.id) ?? null }), s((D) => D.map((O) => {
          if (O.id !== $.id) return O;
          const A = c.endpoint === "start" ? Y : X, H = c.endpoint === "end" ? Y : X;
          return {
            ...O,
            x: A.x,
            y: A.y,
            w: H.x - A.x,
            h: H.y - A.y,
            fromId: c.endpoint === "start" ? N == null ? void 0 : N.id : O.fromId,
            toId: c.endpoint === "end" ? N == null ? void 0 : N.id : O.toId
          };
        }));
        return;
      }
      if (c.kind === "marquee") {
        u({ ...c, curX: g.x, curY: g.y });
        const k = Math.min(c.startX, g.x), $ = Math.max(c.startX, g.x), S = Math.min(c.startY, g.y), M = Math.max(c.startY, g.y), X = Math.min(c.screenStartX, d.clientX), N = Math.max(c.screenStartX, d.clientX), Y = Math.min(c.screenStartY, d.clientY), D = Math.max(c.screenStartY, d.clientY), O = /* @__PURE__ */ new Map();
        (b = e.current) == null || b.querySelectorAll("[data-canvas-shape-id]").forEach((H) => {
          const C = H.dataset.canvasShapeId;
          C && O.set(C, H.getBoundingClientRect());
        });
        const A = i.current.filter((H) => {
          if (H.locked) return !1;
          const C = O.get(H.id);
          if (C)
            return C.right >= X && C.left <= N && C.bottom >= Y && C.top <= D;
          const Q = Mt(H);
          return Q.maxX >= k && Q.minX <= $ && Q.maxY >= S && Q.minY <= M;
        }).map((H) => H.id);
        y(h(new Set(A)));
        return;
      }
      if (c.kind === "lasso") {
        const k = 2 / Math.max(l.z, 0.1);
        let $ = c.points;
        for (const S of Or(d)) {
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
            let Y = 1 / 0, D = 1 / 0, O = -1 / 0, A = -1 / 0;
            return S.forEach((H) => {
              const C = Mt({ ...H, x: H.x + k, y: H.y + $ });
              Y = Math.min(Y, C.minX), D = Math.min(D, C.minY), O = Math.max(O, C.maxX), A = Math.max(A, C.maxY);
            }), { minX: Y, minY: D, maxX: O, maxY: A };
          })(), X = i.current.filter((Y) => !S.has(Y.id)), N = Xc(M, X, l.z);
          k += N.dx, $ += N.dy, x(N.guides);
        } else
          x([]);
        s((M) => M.map((X) => {
          var Y;
          const N = S.get(X.id);
          return N ? {
            ...X,
            x: N.x + k,
            y: N.y + $,
            points: (Y = N.points) == null ? void 0 : Y.map(([D, O]) => [D + k, O + $]),
            ...N.type === "arrow" && N.orthogonalWaypoints ? { orthogonalWaypoints: N.orthogonalWaypoints.map((D) => ({ x: D.x + k, y: D.y + $ })) } : {}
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
        d.shiftKey && (M = Math.round(M / (Math.PI / 12)) * (Math.PI / 12)), s((X) => X.map((N) => N.id === c.id ? { ...N, rotation: M } : N));
        return;
      }
      if (c.kind === "rotate-selection") {
        const { pivot: k } = c;
        let $ = Math.atan2(g.y - k.y, g.x - k.x) - c.startAngle;
        d.shiftKey && ($ = Math.round($ / (Math.PI / 12)) * (Math.PI / 12));
        const S = new Set(c.ids), M = new Map(Dr(c.start, S, $, k).filter((X, N) => X !== c.start[N]).map((X) => [X.id, X]));
        s((X) => X.map((N) => M.get(N.id) ?? N));
        return;
      }
      if (c.kind === "resize") {
        const { start: k, handle: $ } = c, S = En(k, g.x, g.y);
        s((M) => M.map((X) => {
          if (X.id !== k.id) return X;
          let { x: N, y: Y, w: D, h: O } = k;
          if ($.includes("e") && (D = Math.max(20, S.x - k.x)), $.includes("s") && (O = Math.max(20, S.y - k.y)), $.includes("w")) {
            const A = k.x + k.w;
            N = Math.min(S.x, A - 20), D = A - N;
          }
          if ($.includes("n")) {
            const A = k.y + k.h;
            Y = Math.min(S.y, A - 20), O = A - Y;
          }
          return { ...X, x: N, y: Y, w: D, h: O, manualSize: X.type === "text" ? !0 : X.manualSize };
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
function Su(t) {
  Mu(t), ku(t);
}
const $u = Math.PI * 2;
function dn(t, e) {
  return Math.hypot(t[0] - e[0], t[1] - e[1]);
}
function Iu(t) {
  let e = 0;
  for (let n = 1; n < t.length; n++) e += dn(t[n - 1], t[n]);
  return e;
}
function Vr(t, e, n) {
  const r = n[0] - e[0], o = n[1] - e[1], i = r * r + o * o;
  if (i === 0) return dn(t, e);
  const a = Math.max(0, Math.min(1, ((t[0] - e[0]) * r + (t[1] - e[1]) * o) / i));
  return Math.hypot(t[0] - (e[0] + a * r), t[1] - (e[1] + a * o));
}
function Wr(t, e) {
  if (t.length < 3) return [...t];
  let n = 0, r = 0;
  for (let a = 1; a < t.length - 1; a++) {
    const s = Vr(t[a], t[0], t[t.length - 1]);
    s > n && (n = s, r = a);
  }
  if (n <= e) return [t[0], t[t.length - 1]];
  const o = Wr(t.slice(0, r + 1), e), i = Wr(t.slice(r), e);
  return [...o.slice(0, -1), ...i];
}
function si(t, e) {
  let n = 0;
  for (const r of t) {
    let o = 1 / 0;
    for (let i = 0; i < e.length; i++)
      o = Math.min(o, Vr(r, e[i], e[(i + 1) % e.length]));
    n += o;
  }
  return n / t.length;
}
function $r(t, e) {
  const n = [];
  for (let r = 0; r < t.length; r++) {
    const o = t[r], i = t[(r + 1) % t.length], a = Math.max(1, Math.ceil(dn(o, i) / e));
    for (let s = 0; s < a; s++) {
      const p = s / a;
      n.push([o[0] + (i[0] - o[0]) * p, o[1] + (i[1] - o[1]) * p]);
    }
  }
  return n.push([t[0][0], t[0][1]]), n;
}
function ci(t, e, n, r, o) {
  const i = [];
  for (let a = 0; a <= o; a++) {
    const s = a / o * $u;
    i.push([t + n * Math.cos(s), e + r * Math.sin(s)]);
  }
  return i;
}
function Cu(t, e = 24) {
  const n = [];
  for (const S of t) {
    const M = n[n.length - 1];
    (!M || dn(M, S) > 0.01) && n.push(S);
  }
  if (n.length < 2) return null;
  let r = 1 / 0, o = 1 / 0, i = -1 / 0, a = -1 / 0;
  for (const [S, M] of n)
    r = Math.min(r, S), o = Math.min(o, M), i = Math.max(i, S), a = Math.max(a, M);
  const s = i - r, p = a - o, x = Math.hypot(s, p);
  if (x < e) return null;
  const u = n[0], y = n[n.length - 1], h = Iu(n), v = dn(u, y);
  if (v >= x * 0.8 && Math.max(...n.map((M) => Vr(M, u, y))) <= Math.max(3, v * 0.07) && h <= v * 1.15)
    return { kind: "line", points: [[u[0], u[1]], [y[0], y[1]]] };
  if (v > Math.max(x * 0.25, 12) || n.length < 8) return null;
  const m = (r + i) / 2, w = (o + a) / 2, d = Math.max(s / 2, 1), c = Math.max(p / 2, 1);
  let l = 0;
  for (const [S, M] of n) {
    const X = Math.hypot((S - m) / d, (M - w) / c);
    l += Math.abs(X - 1) * Math.min(d, c);
  }
  l /= n.length;
  const g = [...n.slice(0, -1), u], f = Wr(g, x * 0.09).slice(0, -1), b = f.length, k = b >= 3 ? si(n, f) : 1 / 0, $ = Math.max(2, x / 60);
  if (b >= 3 && b <= 6 && k < l * 0.8 && k <= x * 0.05) {
    if (b === 4) {
      const S = [[r, o], [i, o], [i, a], [r, a]];
      return si(n, S) <= x * 0.06 ? { kind: "rectangle", points: $r(S, $) } : { kind: "rectangle", points: $r(f, $) };
    }
    return { kind: b === 3 ? "triangle" : "polygon", points: $r(f, $) };
  }
  if (l <= Math.min(d, c) * 0.18 + 2) {
    const S = Math.abs(d - c) <= Math.max(d, c) * 0.15, M = (d + c) / 2;
    return S ? { kind: "circle", points: ci(m, w, M, M, 72) } : { kind: "ellipse", points: ci(m, w, d, c, 72) };
  }
  return null;
}
const Xu = 550, Yu = 6, zu = 28;
function Nu(t) {
  const e = ft(t);
  e.current = t;
  const n = ft([]), r = ft([]), o = ft(null), i = ft(null), a = ft(null), s = ft(null), p = ue(() => {
    const x = () => {
      s.current !== null && clearTimeout(s.current), s.current = null;
    }, u = () => {
      var k;
      s.current = null;
      const c = e.current, l = a.current, g = c.activeDrawRef.current;
      if (!c.holdToShape || !l || l.snapped || (g == null ? void 0 : g.id) !== l.shapeId || !g.points) return;
      v(), m();
      const f = Math.max(c.cameraRef.current.z, 0.1), b = Cu(g.points, zu / f);
      if (b) {
        if (l.snapped = !0, g.pressures && g.pressures.length > 0) {
          const $ = g.pressures.reduce((S, M) => S + M, 0) / g.pressures.length;
          g.pressures = b.points.map(() => $);
        }
        g.points = b.points, h(), (k = c.onShapeRecognized) == null || k.call(c, b.kind);
      }
    }, y = (c, l) => {
      const g = a.current;
      !e.current.holdToShape || !g || g.snapped || g.anchor && Math.hypot(c - g.anchor.x, l - g.anchor.y) <= Yu || (g.anchor = { x: c, y: l }, x(), s.current = setTimeout(u, Xu));
    }, h = () => {
      const c = e.current;
      Wn(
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
      (l == null ? void 0 : l.id) === ((b = a.current) == null ? void 0 : b.shapeId) && (l != null && l.points) && ii(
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
        v(), n.current = [], r.current = [], x(), a.current = { shapeId: c.id, pointerId: l.pointerId, raw: !1, anchor: null, snapped: !1 }, e.current.activeDrawRef.current = c, e.current.applyInteraction({ kind: "drawing", id: c.id, pointerId: l.pointerId }), Number.isFinite(l.clientX) && Number.isFinite(l.clientY) && y(l.clientX, l.clientY), h();
      },
      move(c) {
        const l = e.current, g = a.current, f = l.activeDrawRef.current;
        if (!(!g || g.pointerId !== c.pointerId || (f == null ? void 0 : f.id) !== g.shapeId || !f.points || l.interactionRef.current.kind !== "drawing")) {
          if (c.type === "pointerrawupdate") {
            if (Gr()) return;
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
            for (const b of Or(c)) {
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
        x(), v(), g != null && g.snapped && (n.current = []), g != null && g.snapped && (r.current = []), m();
        const b = f.activeDrawRef.current;
        if (g && (b == null ? void 0 : b.id) === g.shapeId && b.points) {
          if (!g.snapped && (c == null ? void 0 : c.type) === "pointerup" && Number.isFinite(c.clientX) && Number.isFinite(c.clientY)) {
            const k = f.toPage(c.clientX, c.clientY);
            ii(
              b.points,
              [[k.x, k.y]],
              f.cameraRef.current.z,
              b.type === "draw" ? b.inkStyle : void 0,
              b.pressures,
              [Number.NaN]
            );
          }
          f.pendingDrawsRef.current.push(vu(b)), f.activeDrawRef.current = null, f.pointers.current.delete(g.pointerId), f.interactionRef.current.kind === "drawing" && f.applyInteraction({ kind: "none" }), h();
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
  return Tt(() => {
    const x = t.containerRef.current, u = (m) => {
      m.target === x && e.current.pointers.current.has(m.pointerId) && !(x != null && x.hasPointerCapture(m.pointerId)) && p.finish(m);
    }, y = () => {
      p.finish(void 0, !0);
      const m = e.current;
      m.interactionRef.current.kind === "pinch" && m.applyInteraction({ kind: "none" }), m.interactionRef.current.kind === "none" && m.pointers.current.clear();
    }, h = () => {
      document.visibilityState === "hidden" && y();
    }, v = (m) => {
      m.key === "Escape" && a.current && m.target instanceof Node && (x != null && x.contains(m.target)) && (m.preventDefault(), p.cancel());
    };
    return window.addEventListener("pointerrawupdate", p.move), window.addEventListener("blur", y), window.addEventListener("keydown", v), document.addEventListener("visibilitychange", h), x == null || x.addEventListener("lostpointercapture", u), () => {
      window.removeEventListener("pointerrawupdate", p.move), window.removeEventListener("blur", y), window.removeEventListener("keydown", v), document.removeEventListener("visibilitychange", h), x == null || x.removeEventListener("lostpointercapture", u), o.current !== null && cancelAnimationFrame(o.current), i.current !== null && cancelAnimationFrame(i.current), s.current !== null && clearTimeout(s.current), s.current = null, o.current = null, i.current = null, n.current = [], a.current = null;
    };
  }, [p, t.containerRef]), p;
}
function Pu({ containerRef: t, penModeRef: e, toolRef: n }) {
  Tt(() => {
    const r = t.current;
    if (!r) return;
    const o = r.ownerDocument, i = o.defaultView, a = /* @__PURE__ */ new Set(), s = (u) => {
      const y = Array.from(u.changedTouches), h = u.type !== "touchstart" && y.some((l) => a.has(l.identifier));
      if (u.type !== "touchstart")
        for (const l of y) a.delete(l.identifier);
      if (u.type === "touchcancel") return;
      const v = u.target instanceof Element ? u.target : null;
      if (v != null && v.closest("button, input, textarea, select, a, [data-canvas-inspector], [data-canvas-pen-palette]")) return;
      const m = n.current, w = m === "draw" || m === "highlighter" || m === "eraser", d = y.some((l) => l.touchType === "stylus"), c = u.type === "touchstart" && Gr() && m !== "note" && m !== "text" && !(v != null && v.closest('[contenteditable="true"]')) && y.some((l) => {
        const g = l.radiusX || 0;
        return l.clientX - g < 10 || l.clientX + g > ((i == null ? void 0 : i.innerWidth) ?? 1 / 0) - 10;
      });
      if (!(!h && !e.current && !w && !d && !c)) {
        if (u.type === "touchstart")
          for (const l of y)
            Number.isFinite(l.identifier) && a.add(l.identifier);
        u.cancelable && u.preventDefault();
      }
    }, p = (u) => {
      const y = u.target instanceof Node && r.contains(u.target), h = o.activeElement && r.contains(o.activeElement);
      (y || h) && u.cancelable && u.preventDefault();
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
const Eu = {
  line: "직선",
  circle: "원",
  ellipse: "타원",
  triangle: "삼각형",
  rectangle: "사각형",
  polygon: "다각형"
};
function Tu({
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
  setGuides: N,
  setAnnouncement: Y,
  applyInteraction: D,
  selectNow: O,
  beginHistory: A,
  endHistory: H,
  cancelHistory: C,
  commit: Q,
  onToolChange: st,
  expandToGroups: ot,
  toPage: et,
  createId: ht,
  liveStrokeCanvasRef: mt,
  activeDrawRef: W,
  pendingDrawsRef: F,
  queuedDrawIdsRef: K,
  commitDrawBatch: G,
  setIsPenMode: Z
}) {
  Pu({ containerRef: t, penModeRef: x, toolRef: p });
  const nt = Nu({
    containerRef: t,
    pointers: n,
    interactionRef: r,
    cameraRef: i,
    toPage: et,
    applyInteraction: D,
    liveStrokeCanvasRef: mt,
    activeDrawRef: W,
    pendingDrawsRef: F,
    queuedDrawIdsRef: K,
    commitDrawBatch: G,
    holdToShape: d,
    onShapeRecognized: (P) => Y(`도형으로 바꿈: ${Eu[P]}`)
  }), T = wu({
    drawing: nt,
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
    applyInteraction: D,
    selectNow: O,
    beginHistory: A,
    cancelHistory: C,
    commit: Q,
    onToolChange: st,
    expandToGroups: ot,
    toPage: et,
    createId: ht,
    liveStrokeCanvasRef: mt,
    activeDrawRef: W,
    pendingDrawsRef: F,
    setIsPenMode: Z
  });
  return Su({
    objectSnapEnabled: c,
    drawing: nt,
    containerRef: t,
    pointers: n,
    interactionRef: r,
    cameraRef: i,
    shapesRef: a,
    setCamera: $,
    setShapes: S,
    setEditingId: M,
    setEraserPos: X,
    setGuides: N,
    setAnnouncement: Y,
    applyInteraction: D,
    selectNow: O,
    endHistory: H,
    commit: Q,
    onToolChange: st,
    expandToGroups: ot,
    toPage: et,
    createId: ht
  }), T;
}
function Lu(t) {
  uu(t);
  const e = ue(() => ({
    get current() {
      return t.toolRef.current === "highlighter" ? "draw" : t.toolRef.current;
    },
    set current(n) {
      t.toolRef.current = n;
    }
  }), [t.toolRef]);
  return mu({ ...t, toolRef: e }), Tu(t);
}
function Du({
  isDarkMode: t,
  tool: e,
  isSpaceDown: n,
  interaction: r,
  zoom: o
}) {
  const i = n || r.kind === "pan" ? "grabbing" : e === "hand" ? "grab" : e === "draw" || e === "lasso" ? "crosshair" : e === "eraser" ? "cell" : e === "select" ? "default" : "crosshair", a = t ? dt.gridDark : dt.gridLight, s = 40 * o;
  return { cursor: i, gridColor: a, gridSize: s, strokeColorOf: (x) => x.strokeColor ? hn(x) : x.color ? St[x.color].border : t ? "var(--canvas-slate-200)" : dt.ink };
}
const Ne = { width: 180, height: 120 };
function Fu({ shapes: t, camera: e, isDarkMode: n, viewSize: r, onCenter: o }) {
  const i = ft(null), a = ft(!1), s = (c) => {
    const l = Mt(c);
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
  }, u = Bs(p, x, Ne), y = (c) => {
    const l = i.current;
    if (!l) return null;
    const g = l.getBoundingClientRect(), f = g.width > 0 ? Ne.width / g.width : 1, b = g.height > 0 ? Ne.height / g.height : 1;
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
  }, w = u.toMinimap(x);
  return /* @__PURE__ */ I(
    "div",
    {
      ref: i,
      "data-canvas-minimap": "true",
      role: "presentation",
      className: `absolute z-30 border rounded-lg overflow-hidden shadow-md cursor-crosshair ${n ? "bg-slate-900/90 border-slate-700" : "bg-white/90 border-slate-300"}`,
      style: { right: 12, bottom: 12, width: Ne.width, height: Ne.height },
      onPointerDown: h,
      onPointerMove: v,
      onPointerUp: m,
      onClick: (c) => c.stopPropagation(),
      children: /* @__PURE__ */ U("svg", { width: Ne.width, height: Ne.height, className: "block", children: [
        t.map((c) => {
          const l = s(c), g = u.toMinimap(l), f = c.color ? St[c.color].bg : dt.marqueeFill;
          return /* @__PURE__ */ I(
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
        /* @__PURE__ */ I(
          "rect",
          {
            "data-canvas-minimap-view": "true",
            x: w.x,
            y: w.y,
            width: Math.max(2, w.width),
            height: Math.max(2, w.height),
            fill: "none",
            stroke: dt.blue,
            strokeWidth: 1.2
          }
        )
      ] })
    }
  );
}
if (typeof document < "u" && !document.querySelector("style[data-invoicex-canvas]")) {
  const t = document.createElement("style");
  t.setAttribute("data-invoicex-canvas", ""), t.textContent = Rs, document.head.appendChild(t);
}
const be = 0.1, ie = 4, li = ["note", "card", "text", "rect", "ellipse", "triangle", "diamond", "hexagon", "star", "frame", "arrow"];
function la(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function ui(t, e, n) {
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
        return la(r);
    }
  });
}
function Ir(t, e, n) {
  return t.map((r) => e.has(r.id) && r.type === "draw" && !r.locked ? { ...r, ...n } : r);
}
function Ou(t, e) {
  const n = Math.min(...t.map((s) => s.x)), r = Math.min(...t.map((s) => s.y)), o = Math.max(...t.map((s) => s.x + s.w)), i = Math.max(...t.map((s) => s.y + s.h)), a = Math.max(1, e.split(`
`).length);
  return { x: n, y: r, w: Math.max(120, o - n), h: Math.max(44, Math.min(i - r, a * 40)) };
}
function Xn(t = "s") {
  return `${t}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}
const Bu = Qa(function({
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
  onZoomChange: y,
  onSelectionChange: h,
  shapes: v,
  onShapesChange: m,
  peerCursors: w,
  onLocalCursor: d,
  renderDiagram: c,
  onRecognizeHandwriting: l,
  onSaveSelectionImage: g,
  onPresentationChange: f,
  drawInkStyle: b,
  onDrawInkStyleChange: k,
  objectSnapEnabled: $,
  onObjectSnapEnabledChange: S,
  showGrid: M,
  onShowGridChange: X,
  showMinimap: N,
  onShowMinimapChange: Y
}, D) {
  var ho, fo, mo, po, xo;
  const {
    drawInkStyle: O,
    objectSnapEnabled: A,
    showGrid: H,
    minimapEnabled: C,
    eraserSettings: Q,
    holdToShape: st,
    selectInkStyle: ot,
    selectObjectSnap: et,
    selectMinimap: ht,
    selectEraserSettings: mt,
    selectHoldToShape: W
  } = El({
    drawInkStyle: b,
    onDrawInkStyleChange: k,
    objectSnapEnabled: $,
    onObjectSnapEnabledChange: S,
    showGrid: M,
    onShowGridChange: X,
    showMinimap: N,
    onShowMinimapChange: Y
  }), {
    containerRef: F,
    editorRef: K,
    setLocalShapes: G,
    controlled: Z,
    shapes: nt,
    setShapes: T,
    camera: P,
    setCamera: V,
    cameraRef: z,
    selected: B,
    selectedRef: q,
    editingId: L,
    setEditingId: ct,
    editingIdRef: rt,
    interaction: bt,
    interactionRef: Ct,
    applyInteraction: lt,
    isSpaceDown: Pt,
    setIsSpaceDown: ne,
    guides: Zt,
    setGuides: zt,
    announcement: Jt,
    setAnnouncement: yt,
    showInspectorPalette: pt,
    setShowInspectorPalette: tt,
    eraserPos: $t,
    setEraserPos: Ft,
    isPenMode: Ot,
    setIsPenMode: Qt,
    penModeRef: Gt,
    setActiveColor: me,
    activeColorRef: Xt,
    drawColor: re,
    setDrawColor: Kt,
    drawColorRef: pe,
    drawCustomColorRef: Un,
    drawCustomColor: Gn,
    setDrawCustomColor: Te,
    drawStrokeWidth: $e,
    setDrawStrokeWidth: Ve,
    installedFontFamilies: Vn,
    pointers: Ie,
    past: qe,
    future: Ze,
    selectNow: te,
    commit: Lt,
    deleteSelection: Le,
    beginHistory: qn,
    endHistory: Zn,
    cancelHistory: Jn,
    toPage: fn,
    viewportCentre: mn,
    expandToGroups: Qn,
    toolRef: pn,
    shapesRef: vt,
    liveStrokeCanvasRef: R,
    activeDrawRef: it,
    pendingDrawsRef: ut,
    queuedDrawIdsRef: wt,
    commitDrawBatch: xe
  } = Ol({
    boardIdentity: e,
    tool: r,
    activeColor: o,
    defaultActiveColor: i,
    onActiveColorChange: a,
    controlledShapes: v,
    onShapesChange: m,
    onDirty: u,
    defaultDrawStrokeWidth: s
  }), he = J.useRef(s);
  J.useEffect(() => {
    s === void 0 || he.current === s || (he.current = s, Ve(s));
  }, [s, Ve]);
  const De = J.useRef(p);
  De.current = p, J.useEffect(() => {
    var E;
    (E = De.current) == null || E.call(De, $e);
  }, [$e]);
  const ua = J.useRef(null), [tr, er] = J.useState(!1), [nr, da] = J.useState(""), [rr, or] = J.useState(-1), qr = J.useRef(null), Je = J.useMemo(() => ru(nt, nr), [nt, nr]);
  J.useEffect(() => {
    var E;
    tr && ((E = qr.current) == null || E.focus());
  }, [tr]);
  const ge = () => {
    var j;
    const E = (j = F.current) == null ? void 0 : j.getBoundingClientRect();
    return { width: (E == null ? void 0 : E.width) ?? 0, height: (E == null ? void 0 : E.height) ?? 0 };
  }, Zr = J.useCallback((E, j) => {
    if (j.length === 0) return;
    const _ = (E % j.length + j.length) % j.length;
    or(_);
    const at = j[_];
    te(/* @__PURE__ */ new Set([at]));
    const xt = vt.current.find((en) => en.id === at);
    if (!xt) return;
    const { width: It, height: Nt } = ge();
    if (It <= 0 || Nt <= 0) return;
    const kt = Mt(xt), Et = Math.min(
      1,
      z.current.z,
      Math.max(be, Math.min(It / (kt.maxX - kt.minX + 160), Nt / (kt.maxY - kt.minY + 160)))
    );
    V(Sr(
      { x: (kt.minX + kt.maxX) / 2, y: (kt.minY + kt.maxY) / 2 },
      It,
      Nt,
      Et
    )), yt(`${at}로 이동`);
  }, [z, te, yt, V, vt]), ha = J.useCallback((E) => {
    Zr(rr + E, Je);
  }, [rr, Je, Zr]), Jr = J.useCallback(() => {
    var E;
    er(!1), (E = F.current) == null || E.focus();
  }, [F]), ir = J.useCallback(() => {
    const E = Cn(vt.current), { width: j, height: _ } = ge();
    !E || j <= 0 || _ <= 0 || V(on(E, j, _, be, ie));
  }, [V, vt]), ar = J.useCallback(() => {
    const E = q.current, j = Cn(vt.current.filter((xt) => E.has(xt.id))), { width: _, height: at } = ge();
    !j || _ <= 0 || at <= 0 || V(on(j, _, at, be, ie));
  }, [q, V, vt]), sr = J.useCallback(() => {
    const { width: E, height: j } = ge(), _ = z.current, at = _.x + E / 2 / _.z, xt = _.y + j / 2 / _.z;
    V({ x: at - E / 2 / ie, y: xt - j / 2 / ie, z: ie });
  }, [z, V]), fa = J.useCallback((E) => {
    const j = q.current, _ = vt.current, { width: at, height: xt } = ge();
    if (_.length === 0 || at <= 0 || xt <= 0) return;
    const It = on(Cn(_), at, xt, be, ie).z, Nt = Cn(_.filter((en) => j.has(en.id))), kt = Nt ? on(Nt, at, xt, be, ie).z : null, Et = js(z.current.z, It, kt, E);
    Et && (Et === "all" ? ir() : Et === "selection" ? ar() : sr());
  }, [z, ir, ar, q, vt, sr]), ma = J.useCallback((E) => {
    const j = vt.current.find((It) => It.id === E), { width: _, height: at } = ge();
    if (!j || _ <= 0 || at <= 0) return;
    const xt = Mt(j);
    nu(xt, z.current, _, at) || V(Sr(
      { x: (xt.minX + xt.maxX) / 2, y: (xt.minY + xt.maxY) / 2 },
      _,
      at,
      z.current.z
    ));
  }, [z, V, vt]), pa = J.useCallback((E) => {
    const { width: j, height: _ } = ge();
    j <= 0 || _ <= 0 || V(Sr(E, j, _, z.current.z));
  }, [z, V]), Qr = J.useRef(void 0);
  Qr.current = {
    openFind: () => {
      or(-1), er(!0);
    },
    fitAll: ir,
    fitSelection: ar,
    zoomMax: sr,
    smartZoom: fa,
    revealShape: ma
  };
  const [_t, to] = J.useState(!1), [xn, eo] = J.useState(0), fe = J.useRef(!1), Fe = J.useRef(0), Ce = J.useRef(null), Bt = J.useRef({
    frames: [],
    restoreCamera: { x: -400, y: -300, z: 1 }
  }), oe = J.useRef(f);
  oe.current = f;
  const no = 72, Oe = J.useCallback((E) => {
    var at;
    const j = vt.current.find((xt) => xt.id === E), _ = (at = F.current) == null ? void 0 : at.getBoundingClientRect();
    !j || !_ || _.width <= 0 || _.height <= no || V(aa(Mt(j), _.width, _.height - no, be, ie, 24));
  }, [F, V, vt]), Xe = J.useCallback((E) => {
    const j = Bt.current.frames;
    if (j.length === 0) return;
    const _ = Math.max(0, Math.min(j.length - 1, E));
    Fe.current = _, eo(_), Oe(j[_].id), yt(`${_ + 1} / ${j.length} ${j[_].name}`.trim());
  }, [Oe, yt]), We = J.useCallback((E) => {
    Xe(Fe.current + E);
  }, [Xe]), xa = J.useCallback((E) => {
    var at, xt;
    const j = Fr(vt.current);
    if (j.length === 0) {
      yt("발표할 프레임이 없습니다");
      return;
    }
    let _ = 0;
    if (E) {
      const It = j.findIndex((Nt) => Nt.id === E);
      It >= 0 && (_ = It);
    }
    if (fe.current) {
      Bt.current.frames = j, Xe(_);
      return;
    }
    Bt.current.frames = j, Bt.current.restoreCamera = { ...z.current }, te(/* @__PURE__ */ new Set()), ct(null), er(!1), fe.current = !0, to(!0), (at = oe.current) == null || at.call(oe, !0), Xe(_), (xt = F.current) == null || xt.focus();
  }, [z, F, Xe, te, yt, ct, vt]), Qe = J.useCallback(() => {
    var E, j;
    fe.current && (Ce.current = null, fe.current = !1, to(!1), V(Bt.current.restoreCamera), (E = oe.current) == null || E.call(oe, !1), yt("발표를 끝냈습니다"), (j = F.current) == null || j.focus());
  }, [F, yt, V]);
  J.useEffect(() => {
    var xt;
    if (!fe.current) return;
    const E = Fr(nt);
    if (E.length === 0) {
      Qe();
      return;
    }
    const j = (xt = Bt.current.frames[Fe.current]) == null ? void 0 : xt.id;
    Bt.current.frames = E;
    const _ = E.findIndex((It) => It.id === j), at = _ >= 0 ? _ : Math.min(Fe.current, E.length - 1);
    Fe.current = at, eo(at), Oe(E[at].id);
  }, [Oe, nt, Qe]), J.useEffect(() => () => {
    var E;
    fe.current && (fe.current = !1, (E = oe.current) == null || E.call(oe, !1));
  }, []);
  const ga = J.useCallback(() => fe.current, []), ro = J.useRef(void 0);
  ro.current = {
    next: () => We(1),
    previous: () => We(-1),
    first: () => Xe(0),
    last: () => Xe(Bt.current.frames.length - 1),
    end: Qe
  }, J.useEffect(() => {
    if (!_t) return;
    const E = () => {
      const at = Bt.current.frames[Fe.current];
      at && Oe(at.id);
    }, j = F.current, _ = typeof ResizeObserver < "u" && j ? new ResizeObserver(E) : null;
    return _ && j && _.observe(j), window.addEventListener("resize", E), document.addEventListener("fullscreenchange", E), () => {
      _ == null || _.disconnect(), window.removeEventListener("resize", E), document.removeEventListener("fullscreenchange", E);
    };
  }, [F, Oe, _t]);
  const gn = J.useRef(/* @__PURE__ */ new Set()), va = J.useCallback((E) => {
    if (E.pointerType === "touch") {
      if (gn.current.add(E.pointerId), gn.current.size > 1) {
        Ce.current = null;
        return;
      }
      Ce.current = { pointerId: E.pointerId, startX: E.clientX, startY: E.clientY };
      try {
        E.currentTarget.setPointerCapture(E.pointerId);
      } catch {
      }
    }
  }, []), ya = J.useCallback((E) => {
    gn.current.delete(E.pointerId);
    const j = Ce.current;
    if (!j || j.pointerId !== E.pointerId) return;
    Ce.current = null;
    const _ = E.clientX - j.startX, at = E.clientY - j.startY;
    Math.abs(_) > 60 && Math.abs(_) > Math.abs(at) && We(_ < 0 ? 1 : -1);
  }, [We]), ba = J.useCallback((E) => {
    var j;
    gn.current.delete(E.pointerId), ((j = Ce.current) == null ? void 0 : j.pointerId) === E.pointerId && (Ce.current = null);
  }, []);
  le(() => {
    const E = R.current, j = F.current;
    if (!E || !j) return;
    const _ = () => {
      const xt = yu(E, j.clientWidth, j.clientHeight, window.devicePixelRatio || 1), It = new Set(nt.map((Nt) => Nt.id));
      ut.current = ut.current.filter((Nt) => !It.has(Nt.id));
      for (const Nt of It) wt.current.delete(Nt);
      Wn(E, ut.current, it.current, z.current, xt);
    };
    if (_(), typeof ResizeObserver > "u")
      return window.addEventListener("resize", _), () => window.removeEventListener("resize", _);
    const at = new ResizeObserver(_);
    return at.observe(j), window.addEventListener("resize", _), () => {
      at.disconnect(), window.removeEventListener("resize", _);
    };
  }, [it, P, z, F, R, ut, wt, nt]);
  const cr = eu({
    containerRef: F,
    shapesRef: vt,
    clipboardRef: ua,
    selectedRef: q,
    commit: Lt,
    deleteSelection: Le,
    selectNow: te,
    setAnnouncement: yt,
    createId: Xn,
    viewportCentre: mn
  }), {
    inspectorSelection: vn,
    inspectorShape: tn,
    hoveredShapeId: wa,
    onContainerPointerMove: ka,
    onContainerPointerLeave: Ma
  } = Wl({
    containerRef: F,
    camera: P,
    interactionRef: Ct,
    toolRef: pn,
    pointers: Ie,
    shapesRef: vt,
    setCamera: V,
    minZoom: be,
    maxZoom: ie,
    shapes: nt,
    selected: B,
    editingId: L,
    textualTypes: li,
    onZoomChange: y,
    onSelectionChange: h,
    onLocalCursor: d,
    toPage: fn
  }), [oo, lr] = J.useState(!1);
  J.useEffect(() => {
    tn || lr(!1);
  }, [tn]);
  const ur = J.useCallback((E) => {
    const j = new Set(q.current);
    j.size !== 0 && Lt((_) => ui(_, j, E));
  }, [Lt, q]), Sa = J.useCallback((E) => {
    Ve(E), ur(E);
  }, [ur]), $a = J.useCallback((E) => {
    Kt(E);
    const j = new Set(
      vt.current.filter((_) => _.type === "draw" && q.current.has(_.id)).map((_) => _.id)
    );
    j.size > 0 && Lt((_) => Ir(_, j, { color: E, strokeColor: void 0 }));
  }, [Lt, q, Kt, vt]), Ia = J.useCallback((E) => {
    Te(E);
    const j = new Set(
      vt.current.filter((_) => _.type === "draw" && q.current.has(_.id)).map((_) => _.id)
    );
    j.size > 0 && Lt((_) => Ir(_, j, { strokeColor: E }));
  }, [Lt, q, Te, vt]), [dr, io] = J.useState(!1), Ca = J.useCallback(async () => {
    if (!l || dr) return;
    const E = new Set(vt.current.filter((_) => _.type === "draw" && !_.locked && q.current.has(_.id)).map((_) => _.id));
    if (E.size === 0) return;
    const j = vt.current.filter((_) => E.has(_.id));
    io(!0), yt("손글씨 인식 중…");
    try {
      const _ = await sn(() => Pn(vt.current, E, !1));
      if (!_) {
        yt("손글씨 이미지를 만들지 못했습니다");
        return;
      }
      const at = (await l(_)).trim();
      if (!at) {
        yt("인식된 글자가 없습니다");
        return;
      }
      const xt = { id: Xn(), type: "text", ...Ou(j, at), text: at };
      Lt((It) => [...It.filter((Nt) => !E.has(Nt.id)), xt]), te(/* @__PURE__ */ new Set([xt.id])), yt("글자로 변환됨");
    } catch {
      yt("손글씨를 인식하지 못했습니다");
    } finally {
      io(!1);
    }
  }, [Lt, l, dr, te, q, yt, vt]), [hr, ao] = J.useState(!1), Xa = J.useCallback(async () => {
    if (!g || hr) return;
    const E = new Set(q.current);
    if (E.size !== 0) {
      ao(!0), yt("이미지 만드는 중…");
      try {
        const j = await sn(() => Pn(vt.current, E, !1));
        if (!j) {
          yt("이미지를 만들지 못했습니다");
          return;
        }
        await g(j), yt("이미지로 저장했습니다");
      } catch {
        yt("이미지를 저장하지 못했습니다");
      } finally {
        ao(!1);
      }
    }
  }, [g, hr, q, yt, vt]), Ya = typeof navigator < "u" && typeof ((ho = navigator.clipboard) == null ? void 0 : ho.write) == "function" && typeof ClipboardItem < "u", za = J.useCallback(() => {
    const E = new Set(q.current);
    if (E.size === 0) return;
    const j = sn(() => Pn(vt.current, E, !1)).then((_) => {
      if (!_) throw new Error("No image");
      return _;
    });
    yt("이미지 복사 중…"), navigator.clipboard.write([new ClipboardItem({ "image/png": j })]).then(() => yt("이미지를 클립보드에 복사했습니다")).catch(() => yt("이미지를 복사하지 못했습니다"));
  }, [q, yt, vt]), yn = J.useCallback((E, j) => {
    const _ = q.current;
    if (_.size !== 1) return !1;
    const at = [..._][0], xt = vt.current.find((kt) => kt.id === at);
    if (!xt || xt.locked || !jn(xt.type)) return !1;
    const It = E(vt.current, xt, Xn);
    return Lt((kt) => [...kt, ...It.additions]), te(/* @__PURE__ */ new Set([It.nodeId])), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (kt) => {
      kt();
    })(() => ct(It.nodeId)), yt(j), !0;
  }, [Lt, te, q, yt, ct, vt]), so = J.useCallback(() => yn(yl, "하위 가지 추가됨"), [yn]), co = J.useCallback(() => yn(bl, "같은 단계 추가됨"), [yn]), {
    onPointerDown: Na,
    onResizeHandleDown: Pa,
    onRotateHandleDown: Ea,
    onSelectionRotateHandleDown: Ta,
    onConnectHandleDown: La,
    onBendHandleDown: Da,
    onOrthogonalSegmentHandleDown: Fa,
    onArrowEndpointDown: Oa
  } = Lu({
    ref: D,
    containerRef: F,
    viewActionsRef: Qr,
    editorRef: K,
    pointers: Ie,
    interactionRef: Ct,
    cameraRef: z,
    shapesRef: vt,
    toolRef: pn,
    penModeRef: Gt,
    activeColorRef: Xt,
    drawColorRef: pe,
    drawCustomColorRef: Un,
    setDrawColor: Kt,
    setActiveColor: me,
    drawStrokeWidth: $e,
    drawInkStyle: O,
    eraserSettings: Q,
    holdToShape: st,
    objectSnapEnabled: A,
    setSelectedStrokeWidth: ur,
    camera: P,
    shapes: nt,
    selected: B,
    isSpaceDown: Pt,
    setCamera: V,
    setShapes: T,
    setEditingId: ct,
    setEraserPos: Ft,
    setGuides: zt,
    setAnnouncement: yt,
    applyInteraction: lt,
    selectNow: te,
    selectionActions: cr,
    past: qe,
    future: Ze,
    beginHistory: qn,
    endHistory: Zn,
    cancelHistory: Jn,
    commit: Lt,
    deleteSelection: Le,
    onDirty: u,
    onToolChange: x,
    controlled: Z,
    isDarkMode: n,
    minZoom: be,
    maxZoom: ie,
    textualTypes: li,
    selectedRef: q,
    editingIdRef: rt,
    setIsSpaceDown: ne,
    viewportCentre: mn,
    setLocalShapes: G,
    expandToGroups: Qn,
    toPage: fn,
    createId: Xn,
    addMindMapChild: so,
    addMindMapSibling: co,
    liveStrokeCanvasRef: R,
    activeDrawRef: it,
    pendingDrawsRef: ut,
    queuedDrawIdsRef: wt,
    commitDrawBatch: xe,
    setIsPenMode: Qt,
    presentingRef: fe,
    presentationActionsRef: ro,
    startPresentation: xa,
    stopPresentation: Qe,
    isPresenting: ga
  }), { cursor: Wa, gridColor: _a, gridSize: lo, strokeColorOf: Aa } = Du({
    isDarkMode: n,
    tool: r === "highlighter" ? "draw" : r,
    isSpaceDown: Pt,
    interaction: bt,
    zoom: P.z
  }), fr = (E) => {
    const j = q.current, _ = rt.current, at = new Set(j);
    if (_ && at.add(_), at.size === 0) return;
    const xt = "strokeWidth" in E, It = Object.keys(E).every((kt) => kt === "color" || kt === "fillColor" || kt === "strokeColor" || kt === "strokeWidth");
    if (vn.length > 0 && vn.every((kt) => kt.type === "draw") && It) {
      const kt = "color" in E ? E.color : void 0, Et = "strokeWidth" in E ? E.strokeWidth : void 0;
      Lt((en) => Ir(en, at, {
        ...kt !== void 0 ? { color: kt } : {},
        ...Et !== void 0 ? { strokeWidth: Et } : {},
        // An explicit `strokeColor: undefined` clears the wheel colour.
        ..."strokeColor" in E ? { strokeColor: E.strokeColor } : {}
      }));
      return;
    }
    if (xt) {
      const kt = E.strokeWidth;
      if (kt !== void 0 && Object.keys(E).length === 1) {
        Lt((Et) => ui(Et, at, kt));
        return;
      }
    }
    Lt((kt) => kt.map((Et) => {
      if (!at.has(Et.id) || Et.locked) return Et;
      if (!xt) return { ...Et, ...E };
      switch (Et.type) {
        case "arrow":
        case "frame":
        case "rect":
        case "ellipse":
        case "triangle":
        case "diamond":
        case "hexagon":
        case "star":
          return { ...Et, ...E };
        case "note":
        case "card":
        case "text":
        case "image":
          return Et;
        case "draw":
          return { ...Et, ...E };
        default:
          return la(Et);
      }
    }));
  }, {
    commitEditorHtml: Ha,
    applyFormat: Ka,
    applyList: Ba,
    onEditorKeyDown: ja,
    applyCustomFontFamily: Ra
  } = Nl({
    editorRef: K,
    editingId: L,
    setShapes: T,
    setAnnouncement: yt,
    onDirty: u,
    patchSelected: fr
  }), { renderEditor: Ua, renderShapeBody: Ga } = Yl({
    camera: P,
    editingId: L,
    isDarkMode: n,
    editorRef: K,
    commitEditorHtml: Ha,
    onEditorKeyDown: ja,
    setShapes: T,
    onDirty: u,
    renderDiagram: c
  }), Va = bt.kind === "marquee" ? bt : null, qa = bt.kind === "lasso" ? bt : null, Za = J.useCallback(() => {
    var E;
    Ie.current.clear(), it.current = null, lt({ kind: "none" }), Wn(
      R.current,
      ut.current,
      null,
      z.current,
      window.devicePixelRatio || 1
    ), Qt(!1), x("select"), (E = F.current) == null || E.focus();
  }, [
    it,
    lt,
    z,
    F,
    R,
    x,
    ut,
    Ie,
    Qt
  ]), { shapeById: uo, visiblePaintOrder: mr } = zl({
    containerRef: F,
    shapesRef: vt,
    shapes: nt,
    camera: P,
    selected: B,
    editingId: L,
    boardIdentity: e
  });
  return /* @__PURE__ */ U(
    "div",
    {
      ref: F,
      onPointerDown: _t ? va : Na,
      onPointerUp: _t ? ya : void 0,
      onPointerCancel: _t ? ba : void 0,
      "data-canvas-presenting": _t ? "true" : void 0,
      onPointerMove: _t ? void 0 : ka,
      onPointerLeave: _t ? void 0 : Ma,
      role: "application",
      "data-canvas-board-id": e,
      "data-canvas-active-tool": r,
      "data-canvas-pen-mode": Ot ? "true" : "false",
      "data-canvas-camera-x": P.x,
      "data-canvas-camera-y": P.y,
      "data-canvas-camera-z": P.z,
      "aria-label": "무한 캔버스. Tab으로 개체 이동, Enter로 편집, 방향키로 위치 조정.",
      tabIndex: 0,
      className: "invoicex-canvas absolute inset-0 overflow-hidden touch-none select-none focus:outline-none",
      style: {
        userSelect: "none",
        WebkitUserSelect: "none",
        WebkitTouchCallout: "none",
        cursor: Wa,
        background: n ? dt.canvasDark : dt.canvasLight,
        backgroundImage: H ? `radial-gradient(${_a} 1px, transparent 1px)` : "none",
        backgroundSize: `${lo}px ${lo}px`,
        backgroundPosition: `${-P.x * P.z}px ${-P.y * P.z}px`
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
            children: Jt
          }
        ),
        /* @__PURE__ */ U("div", { className: "absolute inset-0", style: { isolation: "isolate", zIndex: 0 }, children: [
          /* @__PURE__ */ I(
            Pc,
            {
              visiblePaintOrder: mr,
              selected: B,
              shapeById: uo,
              allShapes: vt.current,
              camera: P,
              interaction: bt,
              eraserPos: $t,
              eraserRadius: Br[Q.size],
              guides: A ? Zt : [],
              marquee: Va,
              lasso: qa,
              strokeColorOf: Aa
            }
          ),
          /* @__PURE__ */ I("canvas", { style: { zIndex: mr.length + 1 }, ref: R, "aria-hidden": "true", "data-canvas-live-strokes": "true", className: "absolute inset-0 w-full h-full pointer-events-none" }),
          /* @__PURE__ */ I(
            Jc,
            {
              visiblePaintOrder: mr,
              selected: B,
              editingId: L,
              camera: P,
              shapeById: uo,
              allShapes: vt.current,
              peerCursors: w,
              hoveredShapeId: wa,
              dotsEnabled: r === "select" && bt.kind === "none",
              isDarkMode: n,
              renderEditor: Ua,
              renderShapeBody: Ga,
              setEditingId: ct,
              onBendHandleDown: Da,
              onOrthogonalSegmentHandleDown: Fa,
              onResizeHandleDown: Pa,
              onRotateHandleDown: Ea,
              onSelectionRotateHandleDown: Ta,
              onConnectHandleDown: La,
              onArrowEndpointDown: Oa
            }
          )
        ] }),
        !_t && tn && (oo || !!L) && r !== "draw" && r !== "highlighter" && r !== "eraser" && /* @__PURE__ */ I(
          sl,
          {
            shape: tn,
            selection: vn,
            selectionActions: cr,
            shapes: nt,
            camera: P,
            canvasSize: { width: ((fo = F.current) == null ? void 0 : fo.clientWidth) ?? 380, height: ((mo = F.current) == null ? void 0 : mo.clientHeight) ?? 190 },
            isDarkMode: n,
            editing: !!L,
            showPalette: pt,
            installedFontFamilies: Vn,
            setShowPalette: tt,
            setActiveColor: me,
            patchSelected: fr,
            applyFormat: Ka,
            applyList: Ba,
            applyCustomFontFamily: Ra,
            onClose: () => lr(!1)
          }
        ),
        !_t && tn && !oo && !L && bt.kind === "none" && r !== "draw" && r !== "highlighter" && r !== "eraser" && /* @__PURE__ */ I(
          Il,
          {
            selection: vn,
            selectionActions: cr,
            onConvertInk: l ? Ca : void 0,
            convertingInk: dr,
            onSaveImage: g ? Xa : void 0,
            savingImage: hr,
            onCopyImage: Ya ? za : void 0,
            addMindMapChild: so,
            addMindMapSibling: co,
            camera: P,
            canvasSize: { width: ((po = F.current) == null ? void 0 : po.clientWidth) ?? 380, height: ((xo = F.current) == null ? void 0 : xo.clientHeight) ?? 190 },
            isDarkMode: n,
            setActiveColor: me,
            patchSelected: fr,
            onOpenInspector: () => lr(!0)
          }
        ),
        !_t && Ot && /* @__PURE__ */ I(Cl, { isDarkMode: n, onExit: Za }),
        !_t && /* @__PURE__ */ I(
          fl,
          {
            tool: r,
            activeColor: re,
            customColor: Gn,
            onSelectCustomColor: Ia,
            drawStrokeWidth: $e,
            drawInkStyle: O,
            objectSnapEnabled: A,
            onSelectInkStyle: ot,
            onSelectObjectSnap: et,
            isDarkMode: n,
            onSelectColor: $a,
            onSelectStrokeWidth: Sa,
            onSelectTool: x,
            eraserSettings: Q,
            onSelectEraserSettings: mt,
            holdToShape: st,
            onSelectHoldToShape: W
          }
        ),
        tr && !_t && /* @__PURE__ */ U(
          "div",
          {
            "data-canvas-find": "true",
            className: `absolute z-40 top-3 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 rounded-xl border shadow-lg backdrop-blur-sm ${n ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-300 text-slate-800"}`,
            onPointerDown: (E) => E.stopPropagation(),
            onClick: (E) => E.stopPropagation(),
            children: [
              /* @__PURE__ */ I(
                "input",
                {
                  ref: qr,
                  "data-canvas-find-input": "true",
                  type: "text",
                  value: nr,
                  onChange: (E) => {
                    da(E.target.value), or(-1);
                  },
                  onKeyDown: (E) => {
                    E.key === "Enter" ? (E.preventDefault(), ha(E.shiftKey ? -1 : 1)) : E.key === "Escape" && (E.preventDefault(), Jr());
                  },
                  placeholder: "찾기",
                  "aria-label": "캔버스에서 찾기",
                  className: `w-56 bg-transparent outline-none text-sm ${n ? "placeholder-slate-500" : "placeholder-slate-400"}`
                }
              ),
              /* @__PURE__ */ I("span", { "data-canvas-find-count": "true", className: "text-xs opacity-60 tabular-nums min-w-8 text-center", children: Je.length === 0 ? "0/0" : `${Math.min(rr + 1, Je.length)}/${Je.length}` }),
              /* @__PURE__ */ I(
                "button",
                {
                  type: "button",
                  onClick: Jr,
                  "aria-label": "찾기 닫기",
                  className: "w-6 h-6 rounded text-sm opacity-60 hover:opacity-100",
                  children: "×"
                }
              )
            ]
          }
        ),
        !_t && /* @__PURE__ */ U("div", { className: "absolute z-30 right-3 bottom-3 flex flex-col items-end gap-1.5", children: [
          C && nt.length > 0 && /* @__PURE__ */ I(
            Fu,
            {
              shapes: nt,
              camera: P,
              isDarkMode: n,
              onCenter: pa,
              viewSize: ge()
            }
          ),
          /* @__PURE__ */ I(
            "button",
            {
              type: "button",
              "data-canvas-minimap-toggle": "true",
              onClick: () => ht(!C),
              "aria-pressed": C,
              title: "미니맵 켜기/끄기",
              className: `h-6 px-2 rounded-md text-[10px] font-semibold border shadow-sm ${n ? "bg-slate-900/90 border-slate-700 text-slate-300 hover:bg-slate-800" : "bg-white/90 border-slate-300 text-slate-600 hover:bg-slate-50"} ${C ? "" : "opacity-60"}`,
              children: "미니맵"
            }
          )
        ] }),
        _t && Bt.current.frames.length > 0 && /* @__PURE__ */ U(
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
                { label: "이전 프레임", title: "이전 (← · PageUp · Shift+Space)", Icon: Ts, off: xn === 0, run: () => We(-1) },
                { label: "다음 프레임", title: "다음 (→ · Space · PageDown)", Icon: Ls, off: xn === Bt.current.frames.length - 1, run: () => We(1) }
              ].map(({ label: E, title: j, Icon: _, off: at, run: xt }, It) => {
                var Nt;
                return /* @__PURE__ */ U(J.Fragment, { children: [
                  It === 1 && /* @__PURE__ */ U("span", { className: "px-1 text-sm font-semibold tabular-nums whitespace-nowrap", style: { overflow: "hidden", textOverflow: "ellipsis", maxWidth: "40vw" }, children: [
                    xn + 1,
                    " / ",
                    Bt.current.frames.length,
                    /* @__PURE__ */ U("span", { className: "opacity-70", children: [
                      " ",
                      ((Nt = Bt.current.frames[xn]) == null ? void 0 : Nt.name) ?? ""
                    ] })
                  ] }),
                  /* @__PURE__ */ I(
                    "button",
                    {
                      type: "button",
                      "aria-label": E,
                      title: j,
                      "aria-disabled": at,
                      className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${n ? "hover:bg-slate-800" : "hover:bg-slate-100"}`,
                      style: at ? { opacity: 0.35 } : void 0,
                      onClick: () => {
                        at || xt();
                      },
                      children: /* @__PURE__ */ I(_, { className: "w-4 h-4" })
                    }
                  )
                ] }, E);
              }),
              /* @__PURE__ */ I(
                "button",
                {
                  type: "button",
                  "aria-label": "발표 끝내기",
                  title: "끝내기 (Esc)",
                  className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${n ? "hover:bg-slate-800" : "hover:bg-slate-100"}`,
                  onClick: Qe,
                  children: /* @__PURE__ */ I(Ds, { className: "w-4 h-4" })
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
  St as CANVAS_COLORS,
  An as CANVAS_COLOR_KEYS,
  se as CANVAS_FONTS,
  Bu as InfiniteCanvas,
  Ks as SHAPE_TOOLS,
  Ir as applySelectedDrawStyle,
  ui as applySelectedStrokeWidth,
  Ku as diagramTemplate,
  tl as getInspectorGroups,
  Ou as inkTextBox,
  jr as isDiagramShape
};
