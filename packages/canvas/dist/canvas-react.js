import { jsxs as B, Fragment as Ht, jsx as M } from "react/jsx-runtime";
import ot, { useRef as xt, useState as gt, useLayoutEffect as pe, useEffect as Wt, useMemo as ze, useCallback as Dt, useImperativeHandle as Fs, forwardRef as As } from "react";
import { AlignStartHorizontal as ji, AlignCenterHorizontal as Ri, AlignEndHorizontal as Ui, Minus as Gi, Plus as Vi, ChevronDown as Os, AlignLeft as qi, AlignCenter as Zi, AlignRight as Ji, List as _s, ListOrdered as Ws, Bold as Ks, Italic as Hs, Underline as Bs, Group as Qi, Ungroup as js, Clipboard as Rs, Copy as Qr, Lock as ta, Trash2 as ea, ChevronsUp as Us, ArrowUp as na, ArrowDown as ra, ChevronsDown as Gs, ClipboardPaste as Vs, RotateCcw as qs, RotateCw as oa, Undo2 as Zs, GripVertical as Js, PenTool as ia, Highlighter as Qs, Eraser as tc, Lasso as ec, Settings2 as nc, Spline as rc, X as po, AlignCenterVertical as aa, AlignStartVertical as oc, AlignEndVertical as ic, AlignHorizontalSpaceAround as ac, AlignVerticalSpaceAround as sc, Link as cc, Tag as lc, ThumbsUp as uc, MessageSquare as dc, LockOpen as Uo, MoreHorizontal as Go, Workflow as fc, Rows as hc, ScanText as pc, ImageDown as mc, ClipboardCopy as xc, MousePointer2 as gc, ChevronLeft as vc, ChevronRight as yc } from "lucide-react";
import { k as sa, l as yr, r as mo, a as Et, v as bc, d as Xe, s as wc, b as br, f as ae, t as Vo, j as kc, n as Mc, e as We, p as Sc, C as $c, S as Cc, m as Ic, q as Xc } from "./navigation-DMCGM2SE.js";
const Yc = "ㅁㅠㅊㅇㄷㄹㅎㅗㅑㅓㅏㅣㅡㅜㅐㅔㅂㄱㄴㅅㅕㅍㅈㅌㅛㅋ";
function fr(t) {
  if (t.code && t.code !== "Unidentified") return t.code;
  const e = t.key.toUpperCase();
  if (/^[A-Z]$/.test(e)) return "Key" + e;
  if (/^[0-9]$/.test(e)) return "Digit" + e;
  if (e === "[" || e === "]") return e === "[" ? "BracketLeft" : "BracketRight";
  if (e === " ") return "Space";
  const n = e.length === 1 ? Yc.indexOf(e) : -1;
  if (n >= 0) return "Key" + String.fromCharCode(65 + n);
  const r = "ㅃㅉㄸㄲㅆㅒㅖ".indexOf(e);
  return e.length === 1 && r >= 0 ? "Key" + "QWERTOP"[r] : "";
}
function zc(t) {
  if (t.isComposing || t.altKey || !t.ctrlKey && !t.metaKey) return null;
  const e = fr(t);
  return e === "KeyZ" ? t.shiftKey ? "redo" : "undo" : e === "KeyY" ? "redo" : null;
}
function Nc(t) {
  if (t.isComposing || t.altKey || t.ctrlKey || t.metaKey) return null;
  switch (fr(t)) {
    case "KeyH":
      return "hand";
    case "KeyE":
      return "eraser";
    case "KeyR":
      return "rect";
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
function Pc(t) {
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
const Ec = '.invoicex-canvas{position:relative;width:100%;height:100%;min-height:240px;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;outline:none;--canvas-slate-50: #f8fafc;--canvas-slate-100: #f1f5f9;--canvas-slate-200: #e2e8f0;--canvas-slate-300: #cbd5e1;--canvas-slate-400: #94a3b8;--canvas-slate-500: #64748b;--canvas-slate-600: #475569;--canvas-slate-700: #334155;--canvas-slate-800: #1e293b;--canvas-slate-900: #0f172a;--canvas-slate-950: #020617;--canvas-blue-50: #eff6ff;--canvas-blue-500: #3b82f6;--canvas-blue-600: #2563eb;--canvas-white: #fff;--canvas-slate-900-95: rgba(15,23,42,.95);--canvas-slate-900-90: rgba(15,23,42,.9);--canvas-slate-950-60: rgba(2,6,23,.6);--canvas-slate-950-70: rgba(2,6,23,.7);--canvas-white-95: rgba(255,255,255,.95);--canvas-white-90: rgba(255,255,255,.9);--canvas-white-10: rgba(255,255,255,.1);--canvas-blue-600-60: rgba(37,99,235,.6);--canvas-rose-500: #f43f5e;--canvas-rose-500-10: rgba(244,63,94,.1);--canvas-grid-dark: rgba(148,163,184,.16);--canvas-grid-light: rgba(100,116,139,.18);--canvas-shadow-sm: 0 1px 2px rgba(15,23,42,.12);--canvas-shadow-md: 0 4px 6px -1px rgba(15,23,42,.15);--canvas-shadow-lg: 0 10px 15px -3px rgba(15,23,42,.2);--canvas-shadow-xl: 0 20px 25px -5px rgba(15,23,42,.2), 0 8px 10px -6px rgba(15,23,42,.1)}.invoicex-canvas,.invoicex-canvas *,.invoicex-canvas *:before,.invoicex-canvas *:after{box-sizing:border-box}.invoicex-canvas *{-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}.invoicex-canvas input,.invoicex-canvas textarea,.invoicex-canvas [contenteditable=true],.invoicex-canvas [contenteditable=true] *{-webkit-user-select:text;user-select:text}.invoicex-canvas a{-webkit-touch-callout:initial}.invoicex-canvas .absolute{position:absolute}.invoicex-canvas .relative{position:relative}.invoicex-canvas .inset-0{top:0;right:0;bottom:0;left:0}.invoicex-canvas .top-0{top:0}.invoicex-canvas .top-4{top:1rem}.invoicex-canvas .left-0{left:0}.invoicex-canvas .left-1\\/2{left:50%}.invoicex-canvas .right-0{right:0}.invoicex-canvas .right-4{right:1rem}.invoicex-canvas .bottom-0{bottom:0}.invoicex-canvas .bottom-4{bottom:1rem}.invoicex-canvas .right-safe-4{right:max(1rem,env(safe-area-inset-right))}.invoicex-canvas .bottom-safe-4{bottom:max(1rem,env(safe-area-inset-bottom))}.invoicex-canvas .w-full{width:100%}.invoicex-canvas .h-full{height:100%}.invoicex-canvas .w-px{width:1px}.invoicex-canvas .h-px{height:1px}.invoicex-canvas .w-5{width:1.25rem}.invoicex-canvas .h-5{height:1.25rem}.invoicex-canvas .w-6{width:1.5rem}.invoicex-canvas .w-3{width:.75rem}.invoicex-canvas .h-3{height:.75rem}.invoicex-canvas .min-w-8{min-width:2rem}.invoicex-canvas .min-w-9{min-width:2.25rem}.invoicex-canvas .w-56{width:14rem}.invoicex-canvas .w-64{width:16rem}.invoicex-canvas .min-w-6{min-width:1.5rem}.invoicex-canvas .max-h-48{max-height:12rem}.invoicex-canvas .w-7{width:1.75rem}.invoicex-canvas .min-h-11{min-height:2.75rem}.invoicex-canvas .w-24{width:6rem}.invoicex-canvas .flex{display:flex}.invoicex-canvas .inline-flex{display:inline-flex}.invoicex-canvas .flex-1{flex:1 1 0%}.invoicex-canvas .flex-col{flex-direction:column}.invoicex-canvas .flex-wrap{flex-wrap:wrap}.invoicex-canvas .items-center{align-items:center}.invoicex-canvas .items-end{align-items:flex-end}.invoicex-canvas .justify-center{justify-content:center}.invoicex-canvas .justify-between{justify-content:space-between}.invoicex-canvas .gap-0\\.5{gap:.125rem}.invoicex-canvas .gap-1{gap:.25rem}.invoicex-canvas .gap-1\\.5{gap:.375rem}.invoicex-canvas .gap-2{gap:.5rem}.invoicex-canvas .block{display:block}.invoicex-canvas .hidden{display:none}.invoicex-canvas .p-1{padding:.25rem}.invoicex-canvas .p-0\\.5{padding:.125rem}.invoicex-canvas .p-2{padding:.5rem}.invoicex-canvas .p-2\\.5{padding:.625rem}.invoicex-canvas .p-3{padding:.75rem}.invoicex-canvas .p-4{padding:1rem}.invoicex-canvas .px-1{padding-left:.25rem;padding-right:.25rem}.invoicex-canvas .px-1\\.5{padding-left:.375rem;padding-right:.375rem}.invoicex-canvas .px-2{padding-left:.5rem;padding-right:.5rem}.invoicex-canvas .px-2\\.5{padding-left:.625rem;padding-right:.625rem}.invoicex-canvas .px-3{padding-left:.75rem;padding-right:.75rem}.invoicex-canvas .px-3\\.5{padding-left:.875rem;padding-right:.875rem}.invoicex-canvas .py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.invoicex-canvas .py-1{padding-top:.25rem;padding-bottom:.25rem}.invoicex-canvas .py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.invoicex-canvas .py-2{padding-top:.5rem;padding-bottom:.5rem}.invoicex-canvas .pt-1\\.5{padding-top:.375rem}.invoicex-canvas .pt-2{padding-top:.5rem}.invoicex-canvas .pl-2{padding-left:.5rem}.invoicex-canvas .pr-2{padding-right:.5rem}.invoicex-canvas .pr-7{padding-right:1.75rem}.invoicex-canvas .mt-0\\.5{margin-top:.125rem}.invoicex-canvas .mt-1{margin-top:.25rem}.invoicex-canvas .mt-2{margin-top:.5rem}.invoicex-canvas .mb-2{margin-bottom:.5rem}.invoicex-canvas .mr-1{margin-right:.25rem}.invoicex-canvas .right-1\\.5{right:.375rem}.invoicex-canvas .top-10{top:2.5rem}.invoicex-canvas .overflow-hidden{overflow:hidden}.invoicex-canvas .overflow-y-auto{overflow-y:auto}.invoicex-canvas .overflow-visible{overflow:visible}.invoicex-canvas .overflow-x-auto{overflow-x:auto}.invoicex-canvas .whitespace-nowrap{white-space:nowrap}.invoicex-canvas .whitespace-pre-wrap{white-space:pre-wrap}.invoicex-canvas .break-words{overflow-wrap:break-word}.invoicex-canvas .touch-none{touch-action:none}.invoicex-canvas .select-none{user-select:none;-webkit-user-select:none}.invoicex-canvas .pointer-events-none{pointer-events:none}.invoicex-canvas .cursor-pointer{cursor:pointer}.invoicex-canvas .origin-top-left{transform-origin:top left}.invoicex-canvas .-translate-x-1\\/2{transform:translate(-50%)}.invoicex-canvas .object-contain{object-fit:contain}.invoicex-canvas .outline-none{outline:none}.invoicex-canvas .opacity-0{opacity:0}.invoicex-canvas .opacity-40{opacity:.4}.invoicex-canvas .opacity-70{opacity:.7}.invoicex-canvas .opacity-60{opacity:.6}.invoicex-canvas .font-medium{font-weight:500}.invoicex-canvas .font-semibold{font-weight:600}.invoicex-canvas .font-bold{font-weight:700}.invoicex-canvas .uppercase{text-transform:uppercase}.invoicex-canvas .tracking-widest{letter-spacing:.1em}.invoicex-canvas .tracking-wide{letter-spacing:.025em}.invoicex-canvas .text-center{text-align:center}.invoicex-canvas .tabular-nums{font-variant-numeric:tabular-nums}.invoicex-canvas .underline{text-decoration:underline}.invoicex-canvas .italic{font-style:italic}.invoicex-canvas .text-white{color:var(--canvas-white)}.invoicex-canvas .text-slate-100{color:var(--canvas-slate-100)}.invoicex-canvas .text-slate-200{color:var(--canvas-slate-200)}.invoicex-canvas .text-slate-300{color:var(--canvas-slate-300)}.invoicex-canvas .text-slate-400{color:var(--canvas-slate-400)}.invoicex-canvas .text-slate-500{color:var(--canvas-slate-500)}.invoicex-canvas .text-slate-700{color:var(--canvas-slate-700)}.invoicex-canvas .text-slate-800{color:var(--canvas-slate-800)}.invoicex-canvas .text-slate-900{color:var(--canvas-slate-900)}.invoicex-canvas .text-xs{font-size:.75rem;line-height:1rem}.invoicex-canvas .text-sm{font-size:.875rem;line-height:1.25rem}.invoicex-canvas .text-base{font-size:1rem;line-height:1.5rem}.invoicex-canvas .text-\\[10px\\]{font-size:10px;line-height:1.1}.invoicex-canvas .text-\\[11px\\]{font-size:11px;line-height:1.25rem}.invoicex-canvas .bg-white{background-color:var(--canvas-white)}.invoicex-canvas .bg-transparent{background-color:transparent}.invoicex-canvas .bg-blue-600{background-color:var(--canvas-blue-600)}.invoicex-canvas .bg-blue-500{background-color:var(--canvas-blue-500)}.invoicex-canvas .bg-blue-50{background-color:var(--canvas-blue-50)}.invoicex-canvas .bg-slate-50{background-color:var(--canvas-slate-50)}.invoicex-canvas .bg-slate-900\\/95{background-color:var(--canvas-slate-900-95)}.invoicex-canvas .bg-slate-900\\/90{background-color:var(--canvas-slate-900-90)}.invoicex-canvas .bg-slate-950\\/60{background-color:var(--canvas-slate-950-60)}.invoicex-canvas .bg-slate-950\\/70{background-color:var(--canvas-slate-950-70)}.invoicex-canvas .bg-white\\/95{background-color:var(--canvas-white-95)}.invoicex-canvas .bg-white\\/90{background-color:var(--canvas-white-90)}.invoicex-canvas .bg-slate-200{background-color:var(--canvas-slate-200)}.invoicex-canvas .bg-slate-700{background-color:var(--canvas-slate-700)}.invoicex-canvas .bg-slate-800{background-color:var(--canvas-slate-800)}.invoicex-canvas .bg-slate-900{background-color:var(--canvas-slate-900)}.invoicex-canvas .bg-slate-950{background-color:var(--canvas-slate-950)}.invoicex-canvas .border{border-width:1px;border-style:solid}.invoicex-canvas .border-2{border-width:2px;border-style:solid}.invoicex-canvas .border-t{border-top-width:1px;border-top-style:solid}.invoicex-canvas .border-l{border-left-width:1px;border-left-style:solid}.invoicex-canvas .border-r{border-right-width:1px;border-right-style:solid}.invoicex-canvas .border-white\\/10{border-color:var(--canvas-white-10)}.invoicex-canvas .border-slate-200{border-color:var(--canvas-slate-200)}.invoicex-canvas .border-white{border-color:#fff}.invoicex-canvas .border-slate-100{border-color:var(--canvas-slate-100)}.invoicex-canvas .border-slate-300{border-color:var(--canvas-slate-300)}.invoicex-canvas .border-slate-600{border-color:var(--canvas-slate-600)}.invoicex-canvas .border-slate-700{border-color:var(--canvas-slate-700)}.invoicex-canvas .border-blue-600{border-color:var(--canvas-blue-600)}.invoicex-canvas .border-blue-600\\/60{border-color:var(--canvas-blue-600-60)}.invoicex-canvas .rounded{border-radius:.25rem}.invoicex-canvas .rounded-sm{border-radius:.125rem}.invoicex-canvas .rounded-md{border-radius:.375rem}.invoicex-canvas .rounded-lg{border-radius:.5rem}.invoicex-canvas .rounded-xl{border-radius:.75rem}.invoicex-canvas .rounded-2xl{border-radius:1rem}.invoicex-canvas .rounded-full{border-radius:9999px}.invoicex-canvas .shadow-sm{box-shadow:var(--canvas-shadow-sm)}.invoicex-canvas .shadow-md{box-shadow:var(--canvas-shadow-md)}.invoicex-canvas .shadow-lg{box-shadow:var(--canvas-shadow-lg)}.invoicex-canvas .shadow-xl{box-shadow:var(--canvas-shadow-xl)}.invoicex-canvas .z-20{z-index:20}.invoicex-canvas .z-30{z-index:30}.invoicex-canvas .z-40{z-index:40}.invoicex-canvas .z-50{z-index:50}.invoicex-canvas .top-3{top:.75rem}.invoicex-canvas .right-3{right:.75rem}.invoicex-canvas .bottom-3{bottom:.75rem}.invoicex-canvas .cursor-crosshair{cursor:crosshair}.invoicex-canvas .h-7{height:1.75rem}.invoicex-canvas .h-6{height:1.5rem}.invoicex-canvas .text-decoration-underline{text-decoration:underline}.invoicex-canvas .hover\\:bg-blue-500:hover{background-color:var(--canvas-blue-500)}.invoicex-canvas .hover\\:bg-blue-50:hover{background-color:var(--canvas-blue-50)}.invoicex-canvas .hover\\:opacity-100:hover{opacity:1}.invoicex-canvas .hover\\:bg-slate-800:hover:not(:disabled){background-color:var(--canvas-slate-800)}.invoicex-canvas .hover\\:bg-slate-100:hover:not(:disabled){background-color:var(--canvas-slate-100)}.invoicex-canvas .hover\\:bg-slate-50:hover{background-color:var(--canvas-slate-50)}.invoicex-canvas .text-rose-500{color:var(--canvas-rose-500)}.invoicex-canvas .hover\\:bg-rose-500\\/10:hover:not(:disabled){background-color:var(--canvas-rose-500-10)}.invoicex-canvas .disabled\\:opacity-30:disabled{opacity:.3}.invoicex-canvas .disabled\\:cursor-default:disabled{cursor:default}.invoicex-canvas .focus\\:outline-none:focus{outline:none}.invoicex-canvas .focus-visible\\:outline:focus-visible{outline-style:solid}.invoicex-canvas .focus-visible\\:outline-2:focus-visible{outline-width:2px}.invoicex-canvas .focus-visible\\:outline-offset-2:focus-visible{outline-offset:2px}.invoicex-canvas .focus-visible\\:outline-offset-1:focus-visible{outline-offset:1px}.invoicex-canvas .focus-visible\\:outline-blue-500:focus-visible{outline-color:var(--canvas-blue-500)}.invoicex-canvas .focus-visible\\:outline-blue-600:focus-visible{outline-color:var(--canvas-blue-600)}.invoicex-canvas .-inset-0\\.5{top:-.125rem;right:-.125rem;bottom:-.125rem;left:-.125rem}.invoicex-canvas .w-3\\.5{width:.875rem}.invoicex-canvas .h-3\\.5{height:.875rem}.invoicex-canvas .w-4{width:1rem}.invoicex-canvas .h-4{height:1rem}.invoicex-canvas .w-8{width:2rem}.invoicex-canvas .w-10{width:2.5rem}.invoicex-canvas .min-w-10{min-width:2.5rem}.invoicex-canvas .shrink-0{flex-shrink:0}.invoicex-canvas .h-8{height:2rem}.invoicex-canvas .h-10{height:2.5rem}.invoicex-canvas .w-44{width:11rem}.invoicex-canvas .min-w-20{min-width:5rem}.invoicex-canvas .max-w-\\[calc\\(100vw-2rem\\)\\]{max-width:calc(100vw - 2rem)}.invoicex-canvas .leading-none{line-height:1}.invoicex-canvas .appearance-none{-webkit-appearance:none;-moz-appearance:none;appearance:none}.invoicex-canvas .pointer-events-auto{pointer-events:auto}.invoicex-canvas .backdrop-blur-sm{-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.invoicex-canvas .backdrop-blur-md{-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}.invoicex-canvas .transition-all{transition-property:all;transition-duration:.15s}.invoicex-canvas .transition-transform{transition-property:transform;transition-duration:.15s}.invoicex-canvas .transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-duration:.15s}.invoicex-canvas .canvas-color-targets{display:flex;gap:3px;padding:3px;border-radius:8px;background:var(--canvas-slate-100)}.invoicex-canvas .canvas-color-targets button{min-width:48px;height:26px;padding:0 7px;border:0;border-radius:6px;background:transparent;color:var(--canvas-slate-600);font:600 11px/1 inherit;cursor:pointer}.invoicex-canvas .canvas-color-targets button:hover{background:var(--canvas-white);color:var(--canvas-slate-900)}.invoicex-canvas .canvas-color-targets button.is-active{background:var(--canvas-blue-600);color:var(--canvas-white)}.invoicex-canvas .canvas-color-presets{display:flex;flex-wrap:wrap;gap:6px;max-width:286px;padding:2px 1px}.invoicex-canvas .canvas-color-preset{width:20px;height:20px;border:1px solid;border-radius:999px;cursor:pointer}.invoicex-canvas .canvas-color-wheel-trigger{display:inline-flex;width:21px;height:21px;padding:3px;border-radius:999px;background:conic-gradient(from -30deg,#ff3b30,#fc0,#34c759,#00c7be,#007aff,#af52de,#ff2d55,#ff3b30);box-shadow:0 0 0 1px #0f172a24}.invoicex-canvas .canvas-color-wheel-trigger-dot{display:block;width:100%;height:100%;border:1.5px solid var(--canvas-white);border-radius:999px;box-shadow:inset 0 0 0 1px #0f172a29}.invoicex-canvas .canvas-color-preset:focus-visible,.invoicex-canvas .canvas-color-targets button:focus-visible,.invoicex-canvas .canvas-color-hex-input:focus-visible,.invoicex-canvas .canvas-color-wheel-hue:focus-visible,.invoicex-canvas .canvas-color-wheel-sv:focus-visible{outline:2px solid var(--canvas-blue-600);outline-offset:2px}.invoicex-canvas .canvas-color-wheel{display:grid;grid-template-columns:132px 132px;gap:8px;align-items:center}.invoicex-canvas .canvas-color-wheel-hue,.invoicex-canvas .canvas-color-wheel-sv{position:relative;width:132px;height:132px;border-radius:999px;touch-action:none;cursor:crosshair}.invoicex-canvas .canvas-color-wheel-hue{background:conic-gradient(red,#ff0,#0f0,#0ff,#00f,#f0f,red)}.invoicex-canvas .canvas-color-wheel-core{position:absolute;top:23px;right:23px;bottom:23px;left:23px;border:2px solid var(--canvas-white);border-radius:999px;box-shadow:inset 0 0 0 1px #0f172a38,0 1px 3px #0f172a2e}.invoicex-canvas .canvas-color-wheel-hue-marker,.invoicex-canvas .canvas-color-wheel-sv-marker{position:absolute;width:14px;height:14px;border:2px solid var(--canvas-white);border-radius:999px;box-shadow:0 0 0 1px #0f172ab8,0 1px 3px #0f172a47;transform:translate(-50%,-50%);pointer-events:none}.invoicex-canvas .canvas-color-wheel-sv{border-radius:8px;background-image:linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,transparent)}.invoicex-canvas .canvas-color-wheel-sv-marker{left:0;top:0}.invoicex-canvas .canvas-color-wheel-value{grid-column:1 / -1;display:flex;align-items:center;gap:7px;min-height:26px;color:var(--canvas-slate-500);font:700 11px/1 ui-monospace,monospace}.invoicex-canvas .canvas-color-wheel-preview{width:22px;height:22px;border:1px solid var(--canvas-slate-300);border-radius:6px}.invoicex-canvas .canvas-color-hex{grid-column:1 / -1;display:flex;align-items:center;gap:5px;height:30px;padding:0 8px;border:1px solid var(--canvas-slate-200);border-radius:7px;background:var(--canvas-white);color:var(--canvas-slate-500);font:700 11px/1 ui-monospace,monospace}.invoicex-canvas .canvas-color-hex-input{min-width:0;flex:1;height:26px;border:0;outline:0;background:transparent;color:var(--canvas-slate-800);font:inherit;letter-spacing:.08em}.invoicex-canvas .canvas-color-hex-input:focus-visible{outline-offset:-1px}.invoicex-canvas .bg-slate-100{background-color:var(--canvas-slate-100)}.invoicex-canvas .canvas-selection-action-buttons{min-width:0}.invoicex-canvas .canvas-selection-action-buttons>button{flex:0 0 auto}.invoicex-canvas .canvas-rich-text ul,.invoicex-canvas .canvas-rich-text ol{margin:0;padding-left:0;list-style:none}.invoicex-canvas [data-canvas-text-view] ul,.invoicex-canvas [data-canvas-text-view] ol,.invoicex-canvas [data-canvas-text-view] li{pointer-events:none}.invoicex-canvas [data-canvas-text-view] li a{pointer-events:auto}.invoicex-canvas .canvas-rich-text ul>li:before{content:"• "}.invoicex-canvas .canvas-rich-text ul[data-list-style=dash]>li:before{content:"– "}.invoicex-canvas .canvas-rich-text ol{counter-reset:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li{counter-increment:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li:before{content:counter(canvas-list-item) ". "}@media(max-width:400px){.invoicex-canvas .canvas-selection-actions{flex-direction:column;align-items:stretch;gap:.25rem}.invoicex-canvas .canvas-selection-label{padding-left:.25rem}.invoicex-canvas .canvas-selection-action-buttons{flex-wrap:nowrap;gap:.125rem;overflow-x:auto;scrollbar-width:none}.invoicex-canvas .canvas-selection-action-buttons::-webkit-scrollbar{display:none}}@media(max-width:360px){.invoicex-canvas .canvas-selection-action-buttons>button{width:1.75rem;height:1.75rem;flex-basis:1.75rem}}@media(prefers-reduced-motion:reduce){.invoicex-canvas,.invoicex-canvas *,.invoicex-canvas *:before,.invoicex-canvas *:after{scroll-behavior:auto!important;transition-duration:.01ms!important}}:where(.invoicex-canvas) button{border:0 solid;background-color:transparent;font-family:inherit;cursor:pointer}:where(.invoicex-canvas) .bg-current{background-color:currentColor}', lt = Object.freeze({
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
}), ca = 12;
function to(t) {
  return t.map((e, n) => `${n === 0 ? "M" : "L"} ${e.x} ${e.y}`).join(" ");
}
function Zn(t, e, n) {
  return !(Math.min(t.x, n.x) > e.x || e.x > Math.max(t.x, n.x) || Math.min(t.y, n.y) > e.y || e.y > Math.max(t.y, n.y));
}
function Jn(t, e, n) {
  return (e.y - t.y) * (n.x - e.x) - (e.x - t.x) * (n.y - e.y);
}
function Qn(t, e, n, r) {
  const i = Jn(t, e, n), a = Jn(t, e, r), s = Jn(n, r, t), f = Jn(n, r, e);
  return Math.abs(i) < 1e-6 && Zn(t, n, e) || Math.abs(a) < 1e-6 && Zn(t, r, e) || Math.abs(s) < 1e-6 && Zn(n, t, r) || Math.abs(f) < 1e-6 && Zn(n, e, r) ? !0 : i > 0 != a > 0 && s > 0 != f > 0;
}
function Tc(t, e, n) {
  const r = Math.min(t.x, e.x), o = Math.max(t.x, e.x), i = Math.min(t.y, e.y), a = Math.max(t.y, e.y);
  if (o < n.minX || r > n.maxX || a < n.minY || i > n.maxY) return !1;
  if (t.x >= n.minX && t.x <= n.maxX && t.y >= n.minY && t.y <= n.maxY || e.x >= n.minX && e.x <= n.maxX && e.y >= n.minY && e.y <= n.maxY) return !0;
  const s = { x: n.minX, y: n.minY }, f = { x: n.maxX, y: n.minY }, m = { x: n.maxX, y: n.maxY }, c = { x: n.minX, y: n.maxY };
  return Qn(t, e, s, f) || Qn(t, e, f, m) || Qn(t, e, m, c) || Qn(t, e, c, s);
}
function Lc(t, e) {
  for (let n = 1; n < t.length; n++)
    for (const r of e)
      if (Tc(t[n - 1], t[n], r)) return !0;
  return !1;
}
function eo(t) {
  let e = 0;
  for (let n = 1; n < t.length; n++) e += Math.hypot(t[n].x - t[n - 1].x, t[n].y - t[n - 1].y);
  return e;
}
function xo(t) {
  if (t.length === 0) return { x: 0, y: 0 };
  if (t.length === 1) return { x: t[0].x, y: t[0].y };
  const e = eo(t);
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
function Wn(t, e) {
  return Math.atan2(e.y - t.y, e.x - t.x);
}
function qo(t, e, n, r) {
  const o = /* @__PURE__ */ new Set([t, e]), i = Math.min(t, e), a = Math.max(t, e), s = ca * 1.2;
  for (const f of n) {
    const m = (r === "x" ? f.minX : f.minY) - s, c = (r === "x" ? f.maxX : f.maxY) + s, v = (l) => l >= i - s * 4 && l <= a + s * 4;
    v(m) && o.add(m), v(c) && o.add(c);
  }
  return [...o].sort((f, m) => Math.abs(f - t) - Math.abs(m - t));
}
function la(t) {
  const e = [];
  for (const n of t) {
    const r = e[e.length - 1];
    (!r || r.x !== n.x || r.y !== n.y) && e.push(n);
  }
  return e;
}
function ua(t) {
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
function Dc(t, e, n) {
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
  return ua(r);
}
function Fc(t, e, n) {
  const r = t[e], o = t[e + 1];
  if (!r || !o || !Number.isFinite(n) || r.x !== o.x && r.y !== o.y) return [...t];
  const i = r.x === o.x ? [r, { x: n, y: r.y }, { x: n, y: o.y }, o] : [r, { x: r.x, y: n }, { x: o.x, y: n }, o];
  return ua([
    ...t.slice(0, e),
    ...i,
    ...t.slice(e + 2)
  ]);
}
function Fr(t, e) {
  const n = [], r = [];
  for (const i of t) {
    const a = la(i);
    a.length < 2 || (Lc(a, e) ? r.push(a) : n.push(a));
  }
  const o = n.length > 0 ? n : r;
  return o.length === 0 ? [] : o.reduce((i, a) => eo(a) < eo(i) ? a : i);
}
function Zo(t) {
  for (let e = 1; e < t.length; e++) {
    if (t[e - 1].x !== t[e].x) return "x";
    if (t[e - 1].y !== t[e].y) return "y";
  }
}
function yn(t, e, n, r) {
  const o = Math.min(t, e), i = Math.max(t, e), a = Math.max(48, Math.abs(e - t) * 0.35, ca * 4);
  if (r === "x") {
    if (n === "e") return i + a;
    if (n === "w") return o - a;
  } else {
    if (n === "s") return i + a;
    if (n === "n") return o - a;
  }
  return t <= e ? o - a : i + a;
}
function Ac(t, e, n, r, o) {
  const i = (t.x + e.x) / 2, a = (t.y + e.y) / 2;
  if (n === "u") {
    if (r) {
      const f = yn(t.x, e.x, t.side, "x");
      return [t, { x: f, y: t.y }, { x: f, y: e.y }, e];
    }
    const s = yn(t.y, e.y, t.side, "y");
    return [t, { x: t.x, y: s }, { x: e.x, y: s }, e];
  }
  if (n === "zigzag") {
    if (r) {
      const m = yn(t.x, e.x, t.side, "x"), c = yn(t.y, e.y, t.side, "y");
      return o ? [t, { x: m, y: t.y }, { x: m, y: c }, { x: i, y: c }, { x: i, y: e.y }, e] : [t, { x: m, y: t.y }, { x: m, y: c }, { x: e.x, y: c }, e];
    }
    const s = yn(t.y, e.y, t.side, "y"), f = yn(t.x, e.x, t.side, "x");
    return o ? [t, { x: t.x, y: s }, { x: f, y: s }, { x: f, y: e.y }, e] : [t, { x: t.x, y: s }, { x: f, y: s }, { x: f, y: a }, { x: e.x, y: a }, e];
  }
  return [];
}
function da(t, e, n = [], r = "elbow", o = []) {
  if (o.length > 0) return Dc(t, e, o);
  const i = t.side ?? (Math.abs(e.x - t.x) >= Math.abs(e.y - t.y) ? "e" : "s"), a = e.side ?? (i === "e" || i === "w" ? "w" : "n"), s = i === "e" || i === "w", f = a === "e" || a === "w", m = qo(t.x, e.x, n, "x"), c = qo(t.y, e.y, n, "y"), v = [];
  if (s && f) {
    const b = (t.x + e.x) / 2;
    t.y !== e.y && v.push([t, { x: b, y: t.y }, { x: b, y: e.y }, e]);
    for (const d of m) v.push([t, { x: d, y: t.y }, { x: d, y: e.y }, e]);
    for (const d of c) v.push([t, { x: t.x, y: d }, { x: e.x, y: d }, e]);
  } else if (!s && !f) {
    const b = (t.y + e.y) / 2;
    t.x !== e.x && v.push([t, { x: t.x, y: b }, { x: e.x, y: b }, e]);
    for (const d of c) v.push([t, { x: t.x, y: d }, { x: e.x, y: d }, e]);
    for (const d of m) v.push([t, { x: d, y: t.y }, { x: d, y: e.y }, e]);
  } else if (s) {
    v.push([t, { x: e.x, y: t.y }, e]);
    for (const b of c)
      v.push([t, { x: t.x, y: b }, { x: e.x, y: b }, e]), v.push([t, { x: t.x, y: b }, e]);
    for (const b of m) v.push([t, { x: b, y: t.y }, { x: b, y: e.y }, e]);
  } else {
    v.push([t, { x: t.x, y: e.y }, e]);
    for (const b of c)
      v.push([t, { x: t.x, y: b }, e]), v.push([t, { x: t.x, y: b }, { x: e.x, y: b }, e]);
    for (const b of m) v.push([t, { x: b, y: t.y }, { x: b, y: e.y }, e]);
  }
  const l = Fr(v, n);
  if (r === "elbow") return l;
  if (r === "reverse") {
    const b = Zo(l), d = Fr(v.filter((g) => Zo(g) !== b), n);
    return d.length > 1 ? d : l;
  }
  const y = Ac(t, e, r, s, f), x = Fr([y], n);
  return x.length > 1 ? x : l;
}
function fa(t) {
  return t.length < 2 ? 0 : Wn(t[t.length - 2], t[t.length - 1]);
}
const { PI: Oc } = Math, Kn = Oc + 1e-4, Jo = 0.5, Qo = [1, 1];
function ti(t, e, n, r = (o) => o) {
  return t * r(0.5 - e * (0.5 - n));
}
const { min: Ar } = Math;
function ha(t, e, n) {
  let r = Ar(1, e / n);
  return Ar(1, t + (Ar(1, 1 - r) - t) * (r * 0.275));
}
function _c(t) {
  return [-t[0], -t[1]];
}
function Ne(t, e) {
  return [t[0] + e[0], t[1] + e[1]];
}
function ei(t, e, n) {
  return t[0] = e[0] + n[0], t[1] = e[1] + n[1], t;
}
function Ke(t, e) {
  return [t[0] - e[0], t[1] - e[1]];
}
function no(t, e, n) {
  return t[0] = e[0] - n[0], t[1] = e[1] - n[1], t;
}
function _e(t, e) {
  return [t[0] * e, t[1] * e];
}
function Or(t, e, n) {
  return t[0] = e[0] * n, t[1] = e[1] * n, t;
}
function Wc(t, e) {
  return [t[0] / e, t[1] / e];
}
function pa(t) {
  return [t[1], -t[0]];
}
function _r(t, e) {
  let n = e[0];
  return t[0] = e[1], t[1] = -n, t;
}
function ni(t, e) {
  return t[0] * e[0] + t[1] * e[1];
}
function Kc(t, e) {
  return t[0] === e[0] && t[1] === e[1];
}
function Hc(t) {
  return Math.hypot(t[0], t[1]);
}
function ri(t, e) {
  let n = t[0] - e[0], r = t[1] - e[1];
  return n * n + r * r;
}
function ma(t) {
  return Wc(t, Hc(t));
}
function Bc(t, e) {
  return Math.hypot(t[1] - e[1], t[0] - e[0]);
}
function go(t, e, n) {
  let r = Math.sin(n), o = Math.cos(n), i = t[0] - e[0], a = t[1] - e[1], s = i * o - a * r, f = i * r + a * o;
  return [s + e[0], f + e[1]];
}
function oi(t, e, n, r) {
  let o = Math.sin(r), i = Math.cos(r), a = e[0] - n[0], s = e[1] - n[1], f = a * i - s * o, m = a * o + s * i;
  return t[0] = f + n[0], t[1] = m + n[1], t;
}
function ii(t, e, n) {
  return Ne(t, _e(Ke(e, t), n));
}
function jc(t, e, n, r) {
  let o = n[0] - e[0], i = n[1] - e[1];
  return t[0] = e[0] + o * r, t[1] = e[1] + i * r, t;
}
function xa(t, e, n) {
  return Ne(t, _e(e, n));
}
const Ut = [0, 0], Fe = [0, 0], Ae = [0, 0];
function Rc(t, e) {
  let n = xa(t, ma(pa(Ke(t, Ne(t, [1, 1])))), -e), r = [], o = 1 / 13;
  for (let i = o; i <= 1; i += o) r.push(go(n, t, Kn * 2 * i));
  return r;
}
function Uc(t, e, n) {
  let r = [], o = 1 / n;
  for (let i = o; i <= 1; i += o) r.push(go(e, t, Kn * i));
  return r;
}
function Gc(t, e, n) {
  let r = Ke(e, n), o = _e(r, 0.5), i = _e(r, 0.51);
  return [Ke(t, o), Ke(t, i), Ne(t, i), Ne(t, o)];
}
function Vc(t, e, n, r) {
  let o = [], i = xa(t, e, n), a = 1 / r;
  for (let s = a; s < 1; s += a) o.push(go(i, t, Kn * 3 * s));
  return o;
}
function qc(t, e, n) {
  return [Ne(t, _e(e, n)), Ne(t, _e(e, n * 0.99)), Ke(t, _e(e, n * 0.99)), Ke(t, _e(e, n))];
}
function ai(t, e, n) {
  return t === !1 || t === void 0 ? 0 : t === !0 ? Math.max(e, n) : t;
}
function Zc(t, e, n) {
  return t.slice(0, 10).reduce((r, o) => {
    let i = o.pressure;
    return e && (i = ha(r, o.distance, n)), (r + i) / 2;
  }, t[0].pressure);
}
function Jc(t, e = {}) {
  let { size: n = 16, smoothing: r = 0.5, thinning: o = 0.5, simulatePressure: i = !0, easing: a = (A) => A, start: s = {}, end: f = {}, last: m = !1 } = e, { cap: c = !0, easing: v = (A) => A * (2 - A) } = s, { cap: l = !0, easing: y = (A) => --A * A * A + 1 } = f;
  if (t.length === 0 || n <= 0) return [];
  let x = t[t.length - 1].runningLength, b = ai(s.taper, n, x), d = ai(f.taper, n, x), g = (n * r) ** 2, u = [], p = [], w = Zc(t, i, n), S = ti(n, o, t[t.length - 1].pressure, a), h, C = t[0].vector, Y = t[0].point, I = Y, k = Y, X = I, $ = !1;
  for (let A = 0; A < t.length; A++) {
    let { pressure: vt } = t[A], { point: z, vector: nt, distance: st, runningLength: St } = t[A], ut = A === t.length - 1;
    if (!ut && x - St < 3) continue;
    o ? (i && (vt = ha(w, st, n)), S = ti(n, o, vt, a)) : S = n / 2, h === void 0 && (h = S);
    let wt = St < b ? v(St / b) : 1, yt = x - St < d ? y((x - St) / d) : 1;
    S = Math.max(0.01, S * Math.min(wt, yt));
    let O = (ut ? t[A] : t[A + 1]).vector, V = ut ? 1 : ni(nt, O), G = ni(nt, C) < 0 && !$, Z = V !== null && V < 0;
    if (G || Z) {
      _r(Ut, C), Or(Ut, Ut, S);
      for (let U = 0; U <= 1; U += 0.07692307692307693) no(Fe, z, Ut), oi(Fe, Fe, z, Kn * U), k = [Fe[0], Fe[1]], u.push(k), ei(Ae, z, Ut), oi(Ae, Ae, z, Kn * -U), X = [Ae[0], Ae[1]], p.push(X);
      Y = k, I = X, Z && ($ = !0);
      continue;
    }
    if ($ = !1, ut) {
      _r(Ut, nt), Or(Ut, Ut, S), u.push(Ke(z, Ut)), p.push(Ne(z, Ut));
      continue;
    }
    jc(Ut, O, nt, V), _r(Ut, Ut), Or(Ut, Ut, S), no(Fe, z, Ut), k = [Fe[0], Fe[1]], (A <= 1 || ri(Y, k) > g) && (u.push(k), Y = k), ei(Ae, z, Ut), X = [Ae[0], Ae[1]], (A <= 1 || ri(I, X) > g) && (p.push(X), I = X), w = vt, C = nt;
  }
  let E = [t[0].point[0], t[0].point[1]], D = t.length > 1 ? [t[t.length - 1].point[0], t[t.length - 1].point[1]] : Ne(t[0].point, [1, 1]), F = [], R = [];
  if (t.length === 1) {
    if (!(b || d) || m) return Rc(E, h || S);
  } else {
    b || d && t.length === 1 || (c ? F.push(...Uc(E, p[0], 13)) : F.push(...Gc(E, u[0], p[0])));
    let A = pa(_c(t[t.length - 1].vector));
    d || b && t.length === 1 ? R.push(D) : l ? R.push(...Vc(D, A, S, 29)) : R.push(...qc(D, A, S));
  }
  return u.concat(R, p.reverse(), F);
}
const si = [0, 0];
function ci(t) {
  return t != null && t >= 0;
}
function Qc(t, e = {}) {
  var l;
  let { streamline: n = 0.5, size: r = 16, last: o = !1 } = e;
  if (t.length === 0) return [];
  let i = 0.15 + (1 - n) * 0.85, a = Array.isArray(t[0]) ? t : t.map(({ x: y, y: x, pressure: b = Jo }) => [y, x, b]);
  if (a.length === 2) {
    let y = a[1];
    a = a.slice(0, -1);
    for (let x = 1; x < 5; x++) a.push(ii(a[0], y, x / 4));
  }
  a.length === 1 && (a = [...a, [...Ne(a[0], Qo), ...a[0].slice(2)]]);
  let s = [{ point: [a[0][0], a[0][1]], pressure: ci(a[0][2]) ? a[0][2] : 0.25, vector: [...Qo], distance: 0, runningLength: 0 }], f = !1, m = 0, c = s[0], v = a.length - 1;
  for (let y = 1; y < a.length; y++) {
    let x = o && y === v ? [a[y][0], a[y][1]] : ii(c.point, a[y], i);
    if (Kc(c.point, x)) continue;
    let b = Bc(x, c.point);
    if (m += b, y < v && !f) {
      if (m < r) continue;
      f = !0;
    }
    no(si, c.point, x), c = { point: x, pressure: ci(a[y][2]) ? a[y][2] : Jo, vector: ma(si), distance: b, runningLength: m }, s.push(c);
  }
  return s[0].vector = ((l = s[1]) == null ? void 0 : l.vector) || [0, 0], s;
}
function tl(t, e = {}) {
  return Jc(Qc(t, e), e);
}
var ga = tl;
function Cn(t) {
  if (t.fillColor)
    try {
      return mo(t.fillColor);
    } catch {
      return t.color ? Et[t.color].bg : Et.blue.bg;
    }
  return t.color ? Et[t.color].bg : Et.blue.bg;
}
function Xn(t) {
  if (t.strokeColor)
    try {
      return mo(t.strokeColor);
    } catch {
      return t.color ? Et[t.color].border : "#2563eb";
    }
  return t.color ? Et[t.color].border : "#2563eb";
}
function va(t) {
  return Xn(t);
}
function Ee(t) {
  if (t.textColor)
    try {
      return mo(t.textColor);
    } catch {
      return t.color ? Et[t.color].text : "#0f172a";
    }
  return t.color ? Et[t.color].text : "#0f172a";
}
function ya(t, e, n) {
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
      for (let f = 0; f < 10; f++) {
        const m = Math.PI / 5 * f - Math.PI / 2, c = f % 2 === 0 ? i : a;
        s.push(`${r + c * Math.cos(m)},${o + c * Math.sin(m)}`);
      }
      return s.join(" ");
    }
    default:
      return "";
  }
}
function el(t) {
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
function nl(t, e) {
  return e === "highlighter" ? { size: t * 2.5, thinning: 0, smoothing: 0.5, streamline: 0.5, last: !0 } : { size: t, thinning: 0.5, smoothing: 0.62, streamline: 0.62, last: !0 };
}
function sr(t, e) {
  return e === "highlighter" ? t * 1.25 : t / 2;
}
function ba(t, e, n) {
  return t.length < 2 ? [] : ga(t, nl(e, n));
}
function ro(t, e, n) {
  if (t.length === 0) return "";
  if (t.length === 1) {
    const [f, m] = t[0], c = sr(e, n);
    return `M ${f - c} ${m} A ${c} ${c} 0 1 0 ${f + c} ${m} A ${c} ${c} 0 1 0 ${f - c} ${m} Z`;
  }
  const r = ba(t, e, n);
  if (r.length === 0) return "";
  if (r.length < 4)
    return r.reduce(
      (f, [m, c], v) => f + (v === 0 ? `M ${m} ${c}` : ` L ${m} ${c}`),
      ""
    ) + " Z";
  const o = r[0], i = r[1], a = r[2];
  let s = `M ${o[0]} ${o[1]} Q ${i[0]} ${i[1]} ${(i[0] + a[0]) / 2} ${(i[1] + a[1]) / 2} T `;
  for (let f = 2; f < r.length - 1; f += 1) {
    const m = r[f], c = r[f + 1];
    s += `${(m[0] + c[0]) / 2} ${(m[1] + c[1]) / 2} `;
  }
  return `${s}Z`;
}
function wa(t) {
  if (t.length === 0) return "";
  const [e] = t;
  if (t.length <= 2)
    return t.map(([o, i], a) => `${a === 0 ? "M" : "L"} ${o} ${i}`).join(" ");
  let n = `M ${e[0]} ${e[1]}`;
  for (let o = 1; o < t.length - 1; o += 1) {
    const [i, a] = t[o], [s, f] = t[o + 1];
    n += ` Q ${i} ${a} ${li(i, s)} ${li(a, f)}`;
  }
  const r = t[t.length - 1];
  return `${n} L ${r[0]} ${r[1]}`;
}
function rl(t) {
  return { size: t, thinning: 0.6, smoothing: 0.35, streamline: 0.18, simulatePressure: !1, last: !0 };
}
function ka(t) {
  return t.type === "draw" && t.inkStyle === "raw" && (t.drawMode ?? "pen") === "pen" && Array.isArray(t.pressures) && Array.isArray(t.points) && t.pressures.length === t.points.length && t.points.length >= 2;
}
function Ma(t, e, n) {
  return ga(t.map(([r, o], i) => [r, o, e[i]]), rl(n));
}
function ol(t) {
  if (t.length === 0) return "";
  if (t.length < 4)
    return t.reduce((i, [a, s], f) => i + (f === 0 ? `M ${a} ${s}` : ` L ${a} ${s}`), "") + " Z";
  const [e, n, r] = t;
  let o = `M ${e[0]} ${e[1]} Q ${n[0]} ${n[1]} ${(n[0] + r[0]) / 2} ${(n[1] + r[1]) / 2} T `;
  for (let i = 2; i < t.length - 1; i += 1) {
    const a = t[i], s = t[i + 1];
    o += `${(a[0] + s[0]) / 2} ${(a[1] + s[1]) / 2} `;
  }
  return `${o}Z`;
}
function il(t, e, n) {
  return ol(Ma(t, e, n));
}
function li(t, e) {
  return Math.round((t + e) / 2 * 1e3) / 1e3;
}
function al(t) {
  const e = t.length - 1;
  if (e < 7 || t[0][0] !== t[e][0] || t[0][1] !== t[e][1]) return null;
  const n = [];
  for (let r = 0; r < e; r++) {
    const [o, i] = t[r === 0 ? e - 1 : r - 1], [a, s] = t[r], [f, m] = t[r + 1], c = (a - o) * (m - s) - (s - i) * (f - a);
    if (!(Math.abs(c) < 1e-6) && (n.push(a + " " + s), n.length > 6))
      return null;
  }
  return n.length >= 3 ? "M " + n.join(" L ") + " Z" : null;
}
const ui = /* @__PURE__ */ new WeakMap();
function oo(t, e = 1) {
  if (t.type !== "draw") return { d: "", filled: !1, width: 0, opacity: 1 };
  const n = t.points ?? [], r = t.strokeWidth ?? 3, o = t.drawMode ?? "pen", i = o === "highlighter" ? 0.35 : 1;
  if (t.inkStyle === void 0 && n.length === 1)
    return { d: el(n), filled: !1, width: r / e, opacity: i };
  const a = al(n);
  if (a) return { d: a, filled: !1, width: o === "highlighter" ? r * 2.5 : r, opacity: i };
  const s = t.inkStyle === "raw", f = n.length > 0 && (n.length === 1 || s && n.every(([c, v]) => c === n[0][0] && v === n[0][1]));
  return !f && ka(t) ? { d: il(n, t.pressures, r), filled: !0, width: r, opacity: i } : {
    d: f ? ro([n[0]], r, o) : s ? wa(n) : ro(n, r, o),
    filled: f || !s,
    width: o === "highlighter" ? r * 2.5 : r,
    opacity: i
  };
}
function vo(t, e = 1) {
  var o;
  if (t.type !== "draw" || t.inkStyle === void 0 && ((o = t.points) == null ? void 0 : o.length) === 1) return oo(t, e);
  const n = ui.get(t);
  if (n) return n;
  const r = oo(t);
  return ui.set(t, r), r;
}
function Ie(t) {
  return t.replace(/[&<>\"]/g, (e) => e === "&" ? "&amp;" : e === "<" ? "&lt;" : e === ">" ? "&gt;" : "&quot;");
}
function Sa(t) {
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
      const f = { bold: i.bold || s.tagName === "B" || s.tagName === "STRONG", italic: i.italic || s.tagName === "I" || s.tagName === "EM", underline: i.underline || s.tagName === "U" }, m = s.tagName === "DIV" || s.tagName === "P" || s.tagName === "LI";
      m && n[n.length - 1].length > 0 && n.push([]), r(s, f), m && n.push([]);
    });
  };
  return r(e.content, { bold: !1, italic: !1, underline: !1 }), n.filter((o) => o.length > 0);
}
const di = /* @__PURE__ */ new WeakMap();
function Bn(t) {
  const e = di.get(t);
  if (e !== void 0) return e;
  const n = t.html ? yr(t.html) : t.text ? Ie(t.text).replace(/\n/g, "<br>") : "";
  return di.set(t, n), n;
}
function io(t) {
  if (t)
    try {
      return bc(t);
    } catch {
      return;
    }
}
function sn(t) {
  try {
    return sa(t);
  } catch {
    return null;
  }
}
function Yn(t) {
  return t.html ? Sa(t.html).map((e) => e.map((n) => n.text).join("")).join(`
`) : t.text ?? "";
}
const tr = 12;
function ce(t) {
  return {
    minX: Math.min(t.x, t.x + t.w),
    minY: Math.min(t.y, t.y + t.h),
    maxX: Math.max(t.x, t.x + t.w),
    maxY: Math.max(t.y, t.y + t.h)
  };
}
function me(t) {
  return { x: t.x + t.w / 2, y: t.y + t.h / 2 };
}
function sl(t, e) {
  if (e.length < 3) return !1;
  let n = !1;
  for (let r = 0, o = e.length - 1; r < e.length; o = r++) {
    const i = e[r], a = e[o];
    if (!i || !a) continue;
    if (Ye(t.x, t.y, i.x, i.y, a.x, a.y) <= 1e-9)
      return !0;
    i.y > t.y != a.y > t.y && t.x < (a.x - i.x) * (t.y - i.y) / (a.y - i.y) + i.x && (n = !n);
  }
  return n;
}
function Tt(t) {
  const e = t.rotation ?? 0, n = ce(t);
  if (!e) return n;
  const r = me(t), o = Math.cos(e), i = Math.sin(e), a = [
    [n.minX, n.minY],
    [n.maxX, n.minY],
    [n.maxX, n.maxY],
    [n.minX, n.maxY]
  ].map(([m, c]) => {
    const v = m - r.x, l = c - r.y;
    return [r.x + v * o - l * i, r.y + v * i + l * o];
  }), s = a.map((m) => m[0]), f = a.map((m) => m[1]);
  return { minX: Math.min(...s), minY: Math.min(...f), maxX: Math.max(...s), maxY: Math.max(...f) };
}
function hr(t, e, n) {
  const r = t.rotation ?? 0;
  if (!r) return { x: e, y: n };
  const o = me(t), i = Math.cos(-r), a = Math.sin(-r), s = e - o.x, f = n - o.y;
  return { x: o.x + s * i - f * a, y: o.y + s * a + f * i };
}
function Ye(t, e, n, r, o, i) {
  const a = o - n, s = i - r, f = a * a + s * s, m = f === 0 ? 0 : Math.max(0, Math.min(1, ((t - n) * a + (e - r) * s) / f));
  return Math.hypot(t - (n + m * a), e - (r + m * s));
}
function Sn(t, e, n, r, o, i) {
  const a = 8 / r;
  if (t.type === "arrow") {
    const m = (t.strokeWidth ?? 2.5) / r / 2 + a, c = we(t, o ?? /* @__PURE__ */ new Map(), i);
    if (c.routing === "orthogonal" && c.pathPoints && c.pathPoints.length > 1) {
      for (let l = 1; l < c.pathPoints.length; l++) {
        const y = c.pathPoints[l - 1], x = c.pathPoints[l];
        if (Ye(e, n, y.x, y.y, x.x, x.y) <= m) return !0;
      }
      return !1;
    }
    if (c.bend === 0) return Ye(e, n, c.start.x, c.start.y, c.end.x, c.end.y) <= m;
    let v = c.start;
    for (let l = 1; l <= 16; l++) {
      const y = In(l / 16, c.start, c.control, c.end);
      if (Ye(e, n, v.x, v.y, y.x, y.y) <= m) return !0;
      v = y;
    }
    return !1;
  }
  if (t.type === "draw" && t.points) {
    const v = ((t.drawMode ?? "pen") === "highlighter" ? (t.strokeWidth ?? 3) * 2.5 : t.strokeWidth ?? 3) / r / 2 + a;
    if (t.points.length === 1) {
      const [l, y] = t.points[0];
      return Math.hypot(e - l, n - y) <= v;
    }
    for (let l = 1; l < t.points.length; l++) {
      const [y, x] = t.points[l - 1], [b, d] = t.points[l];
      if (Ye(e, n, y, x, b, d) <= v) return !0;
    }
    return !1;
  }
  const s = hr(t, e, n), f = ce(t);
  if (t.type === "frame") {
    const m = s.x >= f.minX - a && s.x <= f.maxX + a && s.y >= f.minY - a && s.y <= f.maxY + a && (s.x <= f.minX + a || s.x >= f.maxX - a || s.y <= f.minY + a || s.y >= f.maxY - a), c = s.x >= f.minX - a && s.x <= f.maxX + a && s.y >= f.minY - 28 / r && s.y <= f.minY;
    return m || c;
  }
  return s.x >= f.minX - a && s.x <= f.maxX + a && s.y >= f.minY - a && s.y <= f.maxY + a;
}
function an(t, e, n) {
  const r = ce(t), o = (r.minX + r.maxX) / 2, i = (r.minY + r.maxY) / 2, a = e - o, s = n - i;
  if (a === 0 && s === 0) return { x: o, y: i, side: "e" };
  const f = (r.maxX - r.minX) / 2, m = (r.maxY - r.minY) / 2, c = f === 0 ? 1 / 0 : Math.abs(f / a), v = m === 0 ? 1 / 0 : Math.abs(m / s);
  return c <= v ? { x: o + a * c, y: i + s * c, side: a >= 0 ? "e" : "w" } : { x: o + a * v, y: i + s * v, side: s >= 0 ? "s" : "n" };
}
function fi(t, e) {
  const n = ce(t), r = (n.minX + n.maxX) / 2, o = (n.minY + n.maxY) / 2;
  return e === "w" ? { x: n.minX, y: o, side: e } : e === "n" ? { x: r, y: n.minY, side: e } : e === "s" ? { x: r, y: n.maxY, side: e } : { x: n.maxX, y: o, side: "e" };
}
function $a(t, e, n, r) {
  const o = /* @__PURE__ */ new Set([e.id, n, r]);
  return t.filter((i) => !o.has(i.id)).map((i) => {
    const a = Tt(i);
    return { minX: a.minX - tr, minY: a.minY - tr, maxX: a.maxX + tr, maxY: a.maxY + tr };
  }).filter((i) => i.maxX > i.minX && i.maxY > i.minY);
}
function we(t, e, n = []) {
  const r = t.fromId ? e.get(t.fromId) : void 0, o = t.toId ? e.get(t.toId) : void 0;
  let i = { x: t.x, y: t.y }, a = { x: t.x + t.w, y: t.y + t.h };
  if (r && o) {
    const x = me(r), b = me(o);
    i = an(r, b.x, b.y), a = an(o, x.x, x.y);
  } else r ? i = an(r, a.x, a.y) : o && (a = an(o, i.x, i.y));
  const s = (i.x + a.x) / 2, f = (i.y + a.y) / 2, m = t.bend ?? 0;
  let c = { x: s, y: f };
  if (m !== 0) {
    const x = a.x - i.x, b = a.y - i.y, d = Math.hypot(x, b) || 1;
    c = { x: s + -b / d * m, y: f + x / d * m };
  }
  const v = !!(r || o), l = t.routing ?? (v ? "orthogonal" : m !== 0 ? "curved" : "straight");
  if (l !== "orthogonal") return { start: i, end: a, control: c, bend: m, routing: l };
  r && (i = fi(r, i.side)), o && (a = fi(o, a.side));
  const y = $a(n, t, r == null ? void 0 : r.id, o == null ? void 0 : o.id);
  return {
    start: i,
    end: a,
    control: c,
    bend: m,
    routing: l,
    pathPoints: la(da(i, a, y, t.orthogonalVariant, t.orthogonalWaypoints))
  };
}
function In(t, e, n, r) {
  const o = 1 - t;
  return { x: o * o * e.x + 2 * o * t * n.x + t * t * r.x, y: o * o * e.y + 2 * o * t * n.y + t * t * r.y };
}
function wr(t, e) {
  if (!t || !e) return null;
  const n = Math.max(t.start, e.start), r = Math.min(t.end, e.end);
  return n <= r ? { start: n, end: r } : null;
}
function pr(t, e, n, r) {
  if (Math.abs(e) < 1e-12) return t >= n && t <= r ? { start: 0, end: 1 } : null;
  const o = (n - t) / e, i = (r - t) / e;
  return wr(
    { start: Math.min(o, i), end: Math.max(o, i) },
    { start: 0, end: 1 }
  );
}
function Wr(t, e, n, r) {
  const o = e[0] - t[0], i = e[1] - t[1], a = t[0] - n.x, s = t[1] - n.y, f = o * o + i * i;
  if (f < 1e-12)
    return a * a + s * s <= r * r ? { start: 0, end: 1 } : null;
  const m = 2 * (a * o + s * i), c = a * a + s * s - r * r, v = m * m - 4 * f * c;
  if (v < 0) return null;
  const l = Math.sqrt(v);
  return wr(
    { start: (-m - l) / (2 * f), end: (-m + l) / (2 * f) },
    { start: 0, end: 1 }
  );
}
function cl(t, e, n, r, o) {
  const i = r.x - n.x, a = r.y - n.y, s = Math.hypot(i, a);
  if (s < 1e-12) return Wr(t, e, n, o);
  const f = i / s, m = a / s, c = e[0] - t[0], v = e[1] - t[1], l = t[0] - n.x, y = t[1] - n.y, x = l * f + y * m, b = c * f + v * m, d = l * -m + y * f, g = c * -m + v * f, p = [
    wr(
      pr(x, b, 0, s),
      pr(d, g, -o, o)
    ),
    Wr(t, e, n, o),
    Wr(t, e, r, o)
  ].filter((w) => w !== null);
  return p.length === 0 ? null : {
    start: Math.min(...p.map((w) => w.start)),
    end: Math.max(...p.map((w) => w.end))
  };
}
function hi(t, e, n) {
  return [t[0] + (e[0] - t[0]) * n, t[1] + (e[1] - t[1]) * n];
}
function ll(t, e) {
  const n = t[t.length - 1];
  (!n || Math.hypot(e[0] - n[0], e[1] - n[1]) > 1e-9) && t.push([e[0], e[1]]);
}
function ul(t, e, n, r) {
  let o = n[0][0], i = n[0][1], a = o, s = i;
  for (const [m, c] of n)
    o = Math.min(o, m), i = Math.min(i, c), a = Math.max(a, m), s = Math.max(s, c);
  const f = { ...t, id: e, points: n, x: o, y: i, w: a - o, h: s - i };
  return r && r.length === n.length ? f.pressures = r : delete f.pressures, f;
}
function dl(t, e) {
  const n = t.slice(0, 480);
  let r = 1, o = `${n}-e${r}`;
  for (; e.has(o); ) o = `${n}-e${++r}`;
  return e.add(o), o;
}
function An(t, e, n) {
  return (e.x - t.x) * (n.y - t.y) - (e.y - t.y) * (n.x - t.x);
}
function er(t, e, n) {
  return Math.abs(An(e, n, t)) <= 1e-9 && t.x >= Math.min(e.x, n.x) - 1e-9 && t.x <= Math.max(e.x, n.x) + 1e-9 && t.y >= Math.min(e.y, n.y) - 1e-9 && t.y <= Math.max(e.y, n.y) + 1e-9;
}
function fl(t, e, n, r) {
  const o = An(t, e, n), i = An(t, e, r), a = An(n, r, t), s = An(n, r, e);
  return (o > 0 && i < 0 || o < 0 && i > 0) && (a > 0 && s < 0 || a < 0 && s > 0) ? !0 : Math.abs(o) <= 1e-9 && er(n, t, e) || Math.abs(i) <= 1e-9 && er(r, t, e) || Math.abs(a) <= 1e-9 && er(t, n, r) || Math.abs(s) <= 1e-9 && er(e, n, r);
}
function pi(t, e, n, r) {
  return fl(t, e, n, r) ? 0 : Math.min(
    Ye(t.x, t.y, n.x, n.y, r.x, r.y),
    Ye(e.x, e.y, n.x, n.y, r.x, r.y),
    Ye(n.x, n.y, t.x, t.y, e.x, e.y),
    Ye(r.x, r.y, t.x, t.y, e.x, e.y)
  );
}
function ao(t, e, n, r) {
  const o = pr(t.x, e.x - t.x, n.minX - r, n.maxX + r), i = pr(t.y, e.y - t.y, n.minY - r, n.maxY + r);
  return wr(o, i) !== null;
}
function hl(t, e, n, r, o, i, a) {
  const s = 8 / o;
  if (t.type === "arrow") {
    const x = r + (t.strokeWidth ?? 2.5) / o / 2 + s, b = we(t, i, a), d = [];
    if (b.routing === "orthogonal" && b.pathPoints && b.pathPoints.length > 1)
      for (let g = 1; g < b.pathPoints.length; g++)
        d.push([b.pathPoints[g - 1], b.pathPoints[g]]);
    else if (b.bend === 0)
      d.push([b.start, b.end]);
    else {
      let g = b.start;
      for (let u = 1; u <= 16; u++) {
        const p = In(u / 16, b.start, b.control, b.end);
        d.push([g, p]), g = p;
      }
    }
    return d.some(([g, u]) => pi(e, n, g, u) <= x);
  }
  const f = hr(t, e.x, e.y), m = hr(t, n.x, n.y), c = ce(t);
  if (t.type !== "frame") return ao(f, m, c, r + s);
  const v = r + s, l = [
    { x: c.minX, y: c.minY },
    { x: c.maxX, y: c.minY },
    { x: c.maxX, y: c.maxY },
    { x: c.minX, y: c.maxY }
  ];
  for (let x = 0; x < l.length; x++)
    if (pi(f, m, l[x], l[(x + 1) % l.length]) <= v) return !0;
  const y = { minX: c.minX, minY: c.minY - 28 / o, maxX: c.maxX, maxY: c.minY };
  return ao(f, m, y, r);
}
function yo(t, e, n, r, o, i = {}) {
  const a = [], s = Math.max(o, 0.1), f = r / s, m = new Set(t.map((v) => v.id)), c = new Map(t.map((v) => [v.id, v]));
  for (const v of t) {
    if (v.locked) {
      a.push(v);
      continue;
    }
    if (v.type !== "draw" || !v.points) {
      if (!i.inkOnly && hl(v, e, n, f, s, c, t)) continue;
      a.push(v);
      continue;
    }
    const y = (v.drawMode ?? "pen") === "highlighter" ? (v.strokeWidth ?? 3) * 2.5 : v.strokeWidth ?? 3, x = f + y / 2, b = ce(v);
    if (!ao(e, n, b, x)) {
      a.push(v);
      continue;
    }
    if (v.points.length === 0) {
      a.push(v);
      continue;
    }
    if (v.points.length === 1) {
      const [C, Y] = v.points[0];
      Ye(C, Y, e.x, e.y, n.x, n.y) > x && a.push(v);
      continue;
    }
    const d = v.pressures && v.pressures.length === v.points.length ? v.pressures : null, g = [];
    let u = { points: [], pressures: [] }, p = !1;
    const w = (C, Y) => {
      const I = u.points.length;
      ll(u.points, C), u.points.length > I && u.pressures.push(Y);
    }, S = (C, Y) => d ? d[C - 1] + (d[C] - d[C - 1]) * Y : 0, h = () => {
      u.points.length > 1 && g.push(u), u = { points: [], pressures: [] };
    };
    for (let C = 1; C < v.points.length; C++) {
      const Y = v.points[C - 1], I = v.points[C], k = cl(Y, I, e, n, x);
      if (!k) {
        u.points.length === 0 && w(Y, S(C, 0)), w(I, S(C, 1));
        continue;
      }
      if (p = !0, i.wholeStroke) break;
      k.start > 1e-9 && (u.points.length === 0 && w(Y, S(C, 0)), w(hi(Y, I, k.start), S(C, k.start))), h(), k.end < 1 - 1e-9 && (w(hi(Y, I, k.end), S(C, k.end)), w(I, S(C, 1)));
    }
    if (!p) {
      a.push(v);
      continue;
    }
    i.wholeStroke || (h(), g.forEach((C, Y) => {
      const I = Y === 0 ? v.id : dl(v.id, m);
      a.push(ul(v, I, C.points, d ? C.pressures : void 0));
    }));
  }
  return a;
}
function pl(t, e, n, r, o, i = {}) {
  return yo(t, { x: e, y: n }, { x: e, y: n }, r, o, i);
}
function ml(t, e, n) {
  const r = 6 / n;
  let o = null, i = null;
  const a = [], s = [t.minX, (t.minX + t.maxX) / 2, t.maxX], f = [t.minY, (t.minY + t.maxY) / 2, t.maxY];
  for (const m of e) {
    const c = Tt(m), v = [c.minX, (c.minX + c.maxX) / 2, c.maxX], l = [c.minY, (c.minY + c.maxY) / 2, c.maxY];
    for (const y of s) for (const x of v) {
      const b = x - y;
      Math.abs(b) <= r && (!o || Math.abs(b) < Math.abs(o.delta)) && (o = { delta: b, at: x });
    }
    for (const y of f) for (const x of l) {
      const b = x - y;
      Math.abs(b) <= r && (!i || Math.abs(b) < Math.abs(i.delta)) && (i = { delta: b, at: x });
    }
  }
  return o && a.push({ x1: o.at, y1: t.minY - 1e3, x2: o.at, y2: t.maxY + 1e3 }), i && a.push({ x1: t.minX - 1e3, y1: i.at, x2: t.maxX + 1e3, y2: i.at }), { dx: (o == null ? void 0 : o.delta) ?? 0, dy: (i == null ? void 0 : i.delta) ?? 0, guides: a };
}
const xl = 14, gl = (t) => t.type === "draw" || t.type === "arrow";
function vl(t) {
  const e = [];
  let n = null;
  return t.forEach((r, o) => {
    if (!gl(r)) {
      n = null;
      return;
    }
    n || (n = { zIndex: o + 1, shapes: [] }, e.push(n)), n.shapes.push(r);
  }), e;
}
function yl({
  visiblePaintOrder: t,
  selected: e,
  shapeById: n,
  allShapes: r,
  camera: o,
  interaction: i,
  eraserPos: a,
  eraserRadius: s = xl,
  guides: f,
  marquee: m,
  lasso: c,
  strokeColorOf: v
}) {
  const l = `scale(${o.z}) translate(${-o.x}, ${-o.y})`, y = (x) => {
    if (x.type === "draw" && x.points) {
      const D = x.drawMode ?? "pen", F = x.strokeWidth ?? 3, R = v(x), A = vo(x, o.z), vt = D !== "highlighter" && e.has(x.id) && /* @__PURE__ */ M(
        "path",
        {
          "data-canvas-selection-halo": x.id,
          d: A.d,
          fill: "none",
          stroke: lt.blue,
          strokeOpacity: 0.35,
          strokeWidth: (A.filled ? 0 : A.width) + 6 / o.z,
          strokeLinecap: "round",
          strokeLinejoin: "round"
        },
        `${x.id}-halo`
      );
      return /* @__PURE__ */ B(ot.Fragment, { children: [
        vt,
        /* @__PURE__ */ M(
          "path",
          {
            "data-canvas-vector-shape-id": x.id,
            "data-canvas-vector-shape-type": "draw",
            "data-canvas-draw-mode": D,
            "data-canvas-stroke-width": F,
            "data-canvas-ink-style": x.inkStyle ?? "smoothed",
            d: A.d,
            fill: A.filled ? R : "none",
            stroke: A.filled ? "none" : R,
            strokeWidth: A.width,
            strokeOpacity: D === "highlighter" ? 0.35 : void 0,
            fillOpacity: D === "highlighter" ? 0.35 : void 0,
            strokeLinecap: "round",
            strokeLinejoin: "round"
          }
        )
      ] }, x.id);
    }
    if (x.type !== "arrow") return null;
    const b = e.has(x.id) ? lt.blue : v(x), d = we(x, n, r), g = x.strokeWidth ?? 2.5, u = g / o.z, p = Math.max(10, 8 + g * 2), w = Math.max(4, 2 + g), S = p / o.z, h = w / o.z, C = d.routing === "orthogonal" && d.pathPoints ? d.pathPoints : null, Y = C && C.length > 1;
    let I, k;
    if (Y)
      I = to(C), k = fa(C);
    else if (d.routing === "curved") {
      I = `M ${d.start.x} ${d.start.y} Q ${d.control.x} ${d.control.y} ${d.end.x} ${d.end.y}`;
      const D = In(0.94, d.start, d.control, d.end);
      k = Math.atan2(d.end.y - D.y, d.end.x - D.x);
    } else
      I = `M ${d.start.x} ${d.start.y} L ${d.end.x} ${d.end.y}`, k = Math.atan2(d.end.y - d.start.y, d.end.x - d.start.x);
    const X = Y && C.length >= 2 ? Wn(C[0], C[1]) : d.routing === "orthogonal" && d.start.side ? d.start.side === "e" ? 0 : d.start.side === "w" ? Math.PI : d.start.side === "s" ? Math.PI / 2 : -Math.PI / 2 : Wn(d.start, d.end), $ = x.strokeStyle === "dashed" ? `${8 / o.z} ${5 / o.z}` : x.strokeStyle === "dotted" ? `${1.5 / o.z} ${4 / o.z}` : void 0, E = (D, F, R, A) => D === "dot" ? /* @__PURE__ */ M("circle", { "data-canvas-arrow-dot-radius": w, cx: F, cy: R, r: h, fill: b }) : D === "none" ? null : /* @__PURE__ */ M(
      "polygon",
      {
        "data-canvas-arrowhead-size": p,
        points: `${F},${R} ${F - S * Math.cos(A - 0.4)},${R - S * Math.sin(A - 0.4)} ${F - S * Math.cos(A + 0.4)},${R - S * Math.sin(A + 0.4)}`,
        fill: b
      }
    );
    return /* @__PURE__ */ B("g", { "data-canvas-vector-shape-id": x.id, "data-canvas-vector-shape-type": "arrow", "data-canvas-routing": d.routing, "data-canvas-stroke-width": g, children: [
      /* @__PURE__ */ M("path", { d: I, fill: "none", stroke: b, strokeWidth: u, strokeLinecap: "round", strokeLinejoin: "round", strokeDasharray: $ }),
      E(x.arrowEnd ?? "arrow", d.end.x, d.end.y, k),
      E(x.arrowStart ?? "none", d.start.x, d.start.y, X + Math.PI)
    ] }, x.id);
  };
  return /* @__PURE__ */ B(Ht, { children: [
    vl(t).map((x) => /* @__PURE__ */ M("svg", { "data-canvas-vector-run": "true", className: "absolute inset-0 w-full h-full pointer-events-none overflow-visible", style: { zIndex: x.zIndex }, children: /* @__PURE__ */ M("g", { transform: l, children: x.shapes.map(y) }) }, `run-${x.shapes[0].id}`)),
    /* @__PURE__ */ M("svg", { "data-canvas-vector-overlay": "true", className: "absolute inset-0 w-full h-full pointer-events-none overflow-visible", style: { zIndex: t.length + 2 }, children: /* @__PURE__ */ B("g", { transform: l, children: [
      i.kind === "connect" && i.fromId !== void 0 && i.toX !== void 0 && i.toY !== void 0 && (() => {
        const x = n.get(i.fromId);
        if (!x) return null;
        const b = an(x, i.toX, i.toY), d = i.hoverId ? n.get(i.hoverId) : null, g = d ? an(d, b.x, b.y) : { x: i.toX, y: i.toY }, u = d ? da(b, g, $a(r, { id: "__preview" }, x.id, d.id)) : [b, g];
        return /* @__PURE__ */ B("g", { children: [
          /* @__PURE__ */ M("path", { d: to(u), stroke: lt.blue, strokeWidth: 2 / o.z, strokeDasharray: `${5 / o.z} ${4 / o.z}` }),
          d ? /* @__PURE__ */ M("rect", { x: Tt(d).minX - 3 / o.z, y: Tt(d).minY - 3 / o.z, width: Tt(d).maxX - Tt(d).minX + 6 / o.z, height: Tt(d).maxY - Tt(d).minY + 6 / o.z, fill: "none", stroke: lt.blue, strokeWidth: 2 / o.z, rx: 6 / o.z }) : /* @__PURE__ */ M("circle", { cx: g.x, cy: g.y, r: 5 / o.z, fill: lt.blue })
        ] });
      })(),
      a && /* @__PURE__ */ M("circle", { cx: a.x, cy: a.y, r: s / o.z, fill: lt.roseSoft, stroke: lt.rose, strokeWidth: 1 / o.z }),
      f.map((x, b) => /* @__PURE__ */ M("line", { x1: x.x1, y1: x.y1, x2: x.x2, y2: x.y2, stroke: lt.pink, strokeWidth: 1 / o.z, strokeDasharray: `${4 / o.z} ${4 / o.z}` }, `guide-${b}`)),
      m && /* @__PURE__ */ M("rect", { x: Math.min(m.startX, m.curX), y: Math.min(m.startY, m.curY), width: Math.abs(m.curX - m.startX), height: Math.abs(m.curY - m.startY), fill: lt.marqueeFill, stroke: lt.blue, strokeWidth: 1 / o.z }),
      c && c.points.length > 1 && /* @__PURE__ */ M(
        "polygon",
        {
          "data-canvas-lasso": "true",
          points: c.points.map((x) => `${x.x},${x.y}`).join(" "),
          fill: lt.marqueeFill,
          stroke: lt.blue,
          strokeWidth: 1.5 / o.z,
          strokeDasharray: `${5 / o.z} ${4 / o.z}`,
          strokeLinejoin: "round"
        }
      )
    ] }) })
  ] });
}
const Ca = 32, mi = 12, Qe = 8;
function bl(t, e, n, { hasRotationHandle: r = !1 } = {}) {
  const o = (t.minX + t.maxX) / 2, i = r ? Ca : 0, a = t.minY - i - mi - n.height, s = a >= Qe ? "above" : "below", f = s === "above" ? a : t.maxY + mi, m = Math.max(Qe, e.width - n.width - Qe), c = Math.max(Qe, e.height - n.height - Qe);
  return {
    placement: s,
    left: Math.min(Math.max(Qe, o - n.width / 2), m),
    top: Math.min(Math.max(Qe, f), c)
  };
}
const wl = 0.1, kl = 4, Ia = 14, bo = { small: 7, medium: Ia, large: 28 }, bn = { size: "medium", inkOnly: !0, wholeStroke: !1 }, Ml = 4, mr = ["note", "card", "rect", "ellipse", "text", "image", "triangle", "diamond", "hexagon", "star", "frame"], Sl = ["sans", "serif", "mono", "gothic", "korean", "chosunmyjo", "hdhyundai", "custom"], $l = /* @__PURE__ */ new Set([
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
]), Cl = [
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
function kr(t) {
  return t.replace(/[\u0000-\u001f\u007f]/g, "").replace(/[{}\\]/g, "").trim().slice(0, 120);
}
function Xa(t) {
  return $l.has(t.trim().toLowerCase());
}
function Ya(t) {
  const e = kr(t);
  return e ? Xa(e) ? e : `"${e.replace(/"/g, '\\"')}"` : "";
}
function Il(t) {
  return kr(t).split(",").map((e) => e.trim()).filter(Boolean).map(Ya).filter(Boolean).join(", ");
}
function za(t) {
  return kr(t).split(",").map((e) => e.trim().replace(/^["']|["']$/g, "")).filter(Boolean).join(", ").slice(0, 120);
}
function Fn(t) {
  return t.split(",").map((e) => kr(e).replace(/^["']|["']$/g, "")).filter(Boolean).filter((e) => !Xa(e));
}
const cr = Array.from(/* @__PURE__ */ new Set([
  ...Cl,
  ...Fn(Xe.sans.stack),
  ...Fn(Xe.serif.stack),
  ...Fn(Xe.mono.stack),
  ...Fn(Xe.gothic.stack),
  ...Fn(Xe.korean.stack)
]));
function Xl() {
  if (typeof document > "u" || !("fonts" in document) || typeof document.fonts.check != "function")
    return cr;
  const t = cr.filter((e) => {
    const n = Ya(e);
    return n ? document.fonts.check(`12px ${n}`) : !1;
  });
  return t.length > 0 ? t : cr;
}
const Yl = {
  note: 14,
  card: 16,
  text: 20,
  rect: 14,
  ellipse: 14,
  frame: 13,
  arrow: 12
}, ln = { w: 220, h: 44 }, zl = 24, Nl = 28, Na = 720;
function re(t) {
  return t.fontSize ?? Yl[t.type] ?? 14;
}
function Jt(t) {
  var e;
  if (!t.fontFamily) return Xe.sans.stack;
  if (t.fontFamily === "custom") {
    let n = "";
    try {
      n = za(wc(t.customFontFamily ?? ""));
    } catch {
    }
    return Il(n) || Xe.sans.stack;
  }
  return ((e = Xe[t.fontFamily]) == null ? void 0 : e.stack) ?? Xe.sans.stack;
}
function se(t) {
  return t.textAlign ? t.textAlign : ["note", "rect", "ellipse", "triangle", "diamond", "hexagon", "star"].includes(t.type) ? "center" : "left";
}
function Pl(t) {
  return t === "serif" || t === "mono" || t === "sans" || t === "custom" || t === "gothic" || t === "korean" || t === "chosunmyjo" || t === "hdhyundai" ? t : "sans";
}
function El(t) {
  var e, n, r;
  if ((e = t.html) != null && e.includes('<ul data-list-style="dash">')) return "dash";
  if ((n = t.html) != null && n.includes("<ul>")) return "bullet";
  if ((r = t.html) != null && r.includes("<ol>")) return "number";
}
function Tl(t, e) {
  return {
    w: Math.min(Na, Math.max(zl, Math.ceil(t))),
    h: Math.max(Nl, Math.ceil(e))
  };
}
function Ll(t, e) {
  var i;
  const n = t.cloneNode(!0);
  n.removeAttribute("id"), n.removeAttribute("role"), n.removeAttribute("aria-label"), n.removeAttribute("aria-multiline"), n.removeAttribute("contenteditable"), n.removeAttribute("data-seeded"), n.removeAttribute("data-canvas-editor"), n.innerHTML = yr(t.innerHTML);
  const r = !((i = n.textContent) != null && i.trim());
  n.hasChildNodes() || (n.innerHTML = "&nbsp;"), Object.assign(n.style, {
    position: "absolute",
    left: "-10000px",
    top: "-10000px",
    width: "max-content",
    minWidth: "0",
    maxWidth: `${Na}px`,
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
    fontSize: `${re(e)}px`,
    fontFamily: Jt(e)
  }), (t.closest(".invoicex-canvas") ?? document.body).appendChild(n);
  try {
    const a = n.getBoundingClientRect(), s = Tl(a.width, a.height);
    return r ? { w: Math.max(ln.w, s.w), h: Math.max(ln.h, s.h) } : s;
  } finally {
    n.remove();
  }
}
const Pa = 11;
function Dl(t, e, n, r, o) {
  const i = Math.max(1, r);
  if (e.width <= 0 || e.height <= 0 || t.trim() === "") return n;
  const a = (m) => {
    const c = o(t, e.width, m);
    return c.width <= e.width && c.height <= e.height;
  };
  if (a(n)) return n;
  if (!a(i)) return i;
  let s = i, f = n;
  for (; f - s > 0.5; ) {
    const m = (s + f) / 2;
    a(m) ? s = m : f = m;
  }
  return Math.floor(s * 10) / 10;
}
const Fl = 200, nr = /* @__PURE__ */ new Map();
function Al(t, e, n, r) {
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
    o.innerHTML = t ? yr(t) : "&nbsp;";
  } catch {
    o.innerHTML = "&nbsp;";
  }
  document.body.appendChild(o);
  const i = o.getBoundingClientRect();
  return o.remove(), { width: i.width, height: i.height };
}
function Ea(t) {
  const e = re(t);
  if (t.type !== "note") return e;
  const n = Math.max(0, t.w - 24), r = Math.max(0, t.h - 24), o = `${t.fontFamily ?? "sans"}|${t.customFontFamily ?? ""}|${t.textAlign ?? ""}|${t.html ?? ""}|${t.text ?? ""}|${t.w}x${t.h}|${e}`, i = nr.get(o);
  if (i !== void 0) return i;
  const a = Jt(t), s = t.html ? t.html : Ie(t.text ?? "").replace(/\n/g, "<br>"), f = Dl(
    s,
    { width: n, height: r },
    e,
    Pa,
    (m, c, v) => Al(m, a, c, v)
  );
  return nr.size >= Fl && nr.clear(), nr.set(o, f), f;
}
function Kr(t, e) {
  const n = ce(t);
  return t.type === "text" && t.id === e && !t.manualSize && (n.maxX = Math.max(n.maxX, n.minX + ln.w), n.maxY = Math.max(n.maxY, n.minY + ln.h)), n;
}
const Ol = /* @__PURE__ */ new Set(["note", "card", "text", "rect", "ellipse", "triangle", "diamond", "hexagon", "star", "frame", "arrow"]);
function _l(t) {
  var e, n;
  return t.type === "draw" || t.type === "arrow" ? !1 : !!t.link || (t.votes ?? 0) > 0 || (((e = t.comments) == null ? void 0 : e.length) ?? 0) > 0 || (((n = t.tags) == null ? void 0 : n.length) ?? 0) > 0;
}
function Wl({
  visiblePaintOrder: t,
  selected: e,
  editingId: n,
  camera: r,
  shapeById: o,
  allShapes: i,
  peerCursors: a,
  hoveredShapeId: s,
  dotsEnabled: f,
  selectingArea: m,
  isDarkMode: c,
  renderEditor: v,
  renderShapeBody: l,
  setEditingId: y,
  onBendHandleDown: x,
  onOrthogonalSegmentHandleDown: b,
  onResizeHandleDown: d,
  onRotateHandleDown: g,
  onSelectionRotateHandleDown: u,
  onConnectHandleDown: p,
  onArrowEndpointDown: w
}) {
  const S = {
    width: 36 / r.z,
    height: 36 / r.z,
    left: "50%",
    marginLeft: -18 / r.z,
    top: -42 / r.z,
    background: "radial-gradient(circle closest-side, #2563eb 44%, white 46% 55%, #64748b 57%, transparent 62%)",
    cursor: "grab",
    touchAction: "none"
  };
  return /* @__PURE__ */ B(Ht, { children: [
    t.map((h, C) => {
      const Y = { zIndex: C + 1, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` };
      if (h.type === "draw") return null;
      if (h.type === "arrow") {
        const X = we(h, o, i), $ = X.routing === "orthogonal" && X.pathPoints ? xo(X.pathPoints) : X.routing === "curved" ? In(0.5, X.start, X.control, X.end) : { x: (X.start.x + X.end.x) / 2, y: (X.start.y + X.end.y) / 2 }, E = n === h.id, D = Bn(h), F = e.has(h.id), R = Yn(h).trim(), A = D || (F ? "관계 입력" : "");
        return !A && !E ? null : /* @__PURE__ */ M("div", { "data-canvas-paint-id": h.id, className: "absolute top-0 left-0 origin-top-left", style: Y, children: /* @__PURE__ */ M("div", { "data-canvas-arrow-label-hit-area": !0, className: "absolute flex items-center justify-center", style: { left: $.x - 90, top: $.y - 18, width: 180, height: 36 }, onDoubleClick: (vt) => {
          vt.stopPropagation(), y(h.id);
        }, children: (A || E) && /* @__PURE__ */ M(
          "div",
          {
            "data-canvas-arrow-label": "true",
            "aria-label": R ? `관계 설명: ${R}` : "관계 설명 입력",
            title: E ? void 0 : R ? "더블클릭하여 관계 설명 편집" : "더블클릭하여 관계 입력",
            className: `px-3 py-1 rounded-full border-2 shadow-sm ${c ? "bg-slate-900 border-slate-600 text-slate-100" : "bg-white border-slate-300 text-slate-800"}`,
            style: {
              fontSize: re(h),
              fontFamily: Jt(h),
              maxWidth: "100%",
              minWidth: E ? 120 / r.z : void 0,
              minHeight: E ? 28 / r.z : void 0,
              color: h.textColor
            },
            children: E ? v("text-center whitespace-nowrap") : /* @__PURE__ */ M("span", { dangerouslySetInnerHTML: { __html: A } }, "canvas-view")
          }
        ) }) }, h.id);
      }
      const I = e.has(h.id), k = Kr(h, n);
      return /* @__PURE__ */ M("div", { "data-canvas-paint-id": h.id, className: "absolute top-0 left-0 origin-top-left", style: Y, children: /* @__PURE__ */ M(
        "div",
        {
          "data-canvas-locked": h.locked ? "true" : void 0,
          "data-canvas-shape-id": h.id,
          "data-canvas-shape-type": h.type,
          "data-canvas-selected": I ? "true" : void 0,
          "data-canvas-text-align": se(h),
          "data-canvas-text-color": h.textColor,
          "data-canvas-font-size": re(h),
          "data-canvas-font-family": h.fontFamily === "custom" ? h.customFontFamily ?? "custom" : h.fontFamily ?? "sans",
          "data-canvas-manual-size": h.manualSize ? "true" : void 0,
          "data-canvas-group-id": h.groupId,
          "data-canvas-list-kind": El(h),
          onDoubleClick: (X) => {
            X.stopPropagation(), !h.locked && Ol.has(h.type) && y(h.id);
          },
          "data-canvas-x": h.x,
          "data-canvas-y": h.y,
          "data-canvas-width": h.w,
          "data-canvas-height": h.h,
          className: "absolute",
          style: { left: k.minX, top: k.minY, width: k.maxX - k.minX, height: k.maxY - k.minY, transform: h.rotation ? `rotate(${h.rotation}rad)` : void 0, transformOrigin: "center" },
          children: l(h)
        }
      ) }, h.id);
    }),
    !m && e.size === 1 && t.filter((h) => h.type !== "draw" && h.type !== "arrow" && !h.locked && e.has(h.id)).map((h) => {
      const C = Kr(h, n);
      return /* @__PURE__ */ M("div", { "data-canvas-selection-id": h.id, className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ B("div", { className: "absolute", style: { left: C.minX, top: C.minY, width: C.maxX - C.minX, height: C.maxY - C.minY, transform: h.rotation ? `rotate(${h.rotation}rad)` : void 0, transformOrigin: "center" }, children: [
        /* @__PURE__ */ M("div", { "data-canvas-selection-box": "true", className: "absolute -inset-0.5 pointer-events-none", style: { outline: `${2 / r.z}px solid ${lt.blue}` } }),
        /* @__PURE__ */ B(Ht, { children: [
          ["nw", "ne", "sw", "se"].map((Y) => /* @__PURE__ */ M("div", { "data-canvas-resize-handle": Y, onPointerDown: (I) => d(I, h.type === "text" && h.id === n ? { ...h, w: C.maxX - C.minX, h: C.maxY - C.minY } : h, Y), className: "absolute pointer-events-auto z-20 bg-white border-2 border-blue-600 rounded-sm", style: { width: 10 / r.z, height: 10 / r.z, cursor: `${Y}-resize`, left: Y.includes("w") ? -5 / r.z : void 0, right: Y.includes("e") ? -5 / r.z : void 0, top: Y.includes("n") ? -5 / r.z : void 0, bottom: Y.includes("s") ? -5 / r.z : void 0 } }, Y)),
          /* @__PURE__ */ M("div", { onPointerDown: (Y) => g(Y, h), "data-canvas-rotate-handle": "shape", title: "드래그해서 회전 (Shift로 15도 단위)", className: "absolute pointer-events-auto z-20 bg-blue-600 rounded-full", style: S })
        ] })
      ] }) }, `selection-${h.id}`);
    }),
    !m && (e.size > 1 || i.some((h) => h.type === "draw" && e.has(h.id))) && (() => {
      const h = i.filter((I) => e.has(I.id));
      if (h.length === 0) return null;
      const C = h.some((I) => !I.locked), Y = h.reduce((I, k) => {
        const X = Tt(k);
        return {
          minX: Math.min(I.minX, X.minX),
          minY: Math.min(I.minY, X.minY),
          maxX: Math.max(I.maxX, X.maxX),
          maxY: Math.max(I.maxY, X.maxY)
        };
      }, Tt(h[0]));
      return /* @__PURE__ */ M("div", { "data-canvas-selection-group": "true", className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ M("div", { className: "absolute", style: { left: Y.minX, top: Y.minY, width: Y.maxX - Y.minX, height: Y.maxY - Y.minY, outline: `${2 / r.z}px solid ${lt.blue}` }, children: C && /* @__PURE__ */ M("div", { "data-canvas-rotate-handle": "selection", onPointerDown: u, title: "드래그해서 회전 (Shift로 15도 단위)", className: "absolute pointer-events-auto bg-blue-600 rounded-full", style: S }) }) });
    })(),
    f !== !1 && t.filter((h) => mr.includes(h.type) && (e.has(h.id) || h.id === s || h.locked)).map((h) => {
      const C = Kr(h, n), Y = C.maxX - C.minX, I = C.maxY - C.minY, k = Math.min(40 / r.z, Math.max(16 / r.z, Math.min(Y, I) * 0.6)), X = 10 / r.z;
      return /* @__PURE__ */ M("div", { className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ M("div", { className: "absolute", style: { left: C.minX, top: C.minY, width: Y, height: I, transform: h.rotation ? `rotate(${h.rotation}rad)` : void 0, transformOrigin: "center" }, children: ["n", "s", "w", "e"].map(($) => {
        const E = $ === "n" ? { left: "50%", top: -k / 2, marginLeft: -k / 2 } : $ === "s" ? { left: "50%", bottom: -k / 2, marginLeft: -k / 2 } : $ === "w" ? { top: "50%", left: -k / 2, marginTop: -k / 2 } : { top: "50%", right: -k / 2, marginTop: -k / 2 };
        return /* @__PURE__ */ M(
          "div",
          {
            "data-canvas-connect-dot": $,
            onPointerDown: (D) => p(D, h),
            title: "드래그해서 연결 (관계 생성)",
            className: "absolute pointer-events-auto z-20 flex items-center justify-center",
            style: { ...E, width: k, height: k, cursor: "crosshair" },
            children: /* @__PURE__ */ M("div", { className: "rounded-full bg-blue-600 border-2 border-white shadow-sm", style: { width: X, height: X } })
          },
          `dot-${$}`
        );
      }) }) }, `connect-${h.id}`);
    }),
    e.size === 1 && i.filter((h) => h.type === "arrow" && !h.locked && e.has(h.id)).map((h) => {
      const C = we(h, o, i), Y = (I, k) => ({
        left: (I.x - r.x) * r.z - k / 2,
        top: (I.y - r.y) * r.z - k / 2
      });
      return /* @__PURE__ */ B(ot.Fragment, { children: [
        C.routing === "orthogonal" && C.pathPoints && C.pathPoints.length > 2 ? C.pathPoints.slice(0, -1).map((I, k) => {
          var E;
          const X = (E = C.pathPoints) == null ? void 0 : E[k + 1];
          if (!X) return null;
          const $ = { x: (I.x + X.x) / 2, y: (I.y + X.y) / 2 };
          return /* @__PURE__ */ M("div", { "data-canvas-arrow-segment-handle": k, onPointerDown: (D) => b(D, h, k), title: "드래그해서 직각선 구간 이동", className: "absolute z-50 pointer-events-auto rounded-sm bg-white border-2 border-blue-600", style: { zIndex: t.length + 3, width: 12, height: 12, ...Y($, 12), cursor: I.x === X.x ? "ew-resize" : "ns-resize" } }, `segment-${k}`);
        }) : C.routing === "curved" && /* @__PURE__ */ M("div", { "data-canvas-arrow-bend-handle": !0, onPointerDown: (I) => x(I, h), title: "드래그해서 곡선 휘기", className: "absolute z-50 pointer-events-auto rounded-full bg-white border-2 border-blue-600", style: { zIndex: t.length + 3, width: 10, height: 10, left: (C.start.x + C.end.x) / 2 * r.z - r.x * r.z - 5, top: (C.start.y + C.end.y) / 2 * r.z - r.y * r.z - 10, cursor: "grab" } }),
        ["start", "end"].map((I) => {
          const k = I === "start" ? C.start : C.end;
          return /* @__PURE__ */ M("div", { "data-canvas-arrow-endpoint": I, onPointerDown: (X) => w(X, h, I), title: "드래그해서 끝점 이동 (노드 위에 놓으면 연결)", className: "absolute z-50 pointer-events-auto bg-white border-2 border-blue-600 rounded-full", style: { zIndex: t.length + 3, width: 12, height: 12, ...Y(k, 12), cursor: "grab" } }, I);
        })
      ] }, `arrow-handles-${h.id}`);
    }),
    i.filter((h) => h.locked).map((h) => {
      const C = ce(h);
      return /* @__PURE__ */ M("div", { "data-canvas-lock-badge": h.id, title: "잠김", "aria-label": "잠긴 개체", className: "absolute pointer-events-none z-40", style: { zIndex: t.length + 4, left: (C.maxX - r.x) * r.z - 18, top: (C.minY - r.y) * r.z + 2 }, children: /* @__PURE__ */ B("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: c ? "#cbd5e1" : "#475569", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
        /* @__PURE__ */ M("rect", { x: "5", y: "11", width: "14", height: "9", rx: "2", fill: c ? "#1e293b" : "#fff" }),
        /* @__PURE__ */ M("path", { d: "M8 11V7a4 4 0 0 1 8 0v4" })
      ] }) }, `lock-badge-${h.id}`);
    }),
    t.filter(_l).map((h) => {
      var R;
      const C = ce(h), Y = h.votes ?? 0, I = ((R = h.comments) == null ? void 0 : R.length) ?? 0, k = h.tags ?? [], X = k.slice(0, 3), $ = k.length - X.length, E = c ? lt.slate600 : lt.white, D = c ? lt.white : lt.slate600, F = {
        height: 22,
        display: "flex",
        alignItems: "center",
        background: E,
        color: D,
        fontSize: 12,
        fontWeight: 600,
        lineHeight: 1,
        boxShadow: "0 1px 3px rgba(15,23,42,0.3)"
      };
      return /* @__PURE__ */ B(
        "div",
        {
          "data-canvas-shape-badges": h.id,
          className: "absolute z-40 flex items-center gap-1 pointer-events-none",
          style: {
            zIndex: t.length + 4,
            left: (C.maxX - r.x) * r.z - 6,
            top: (C.minY - r.y) * r.z + 6,
            transform: "translateX(-100%)"
          },
          children: [
            h.link && /* @__PURE__ */ M(
              "a",
              {
                href: h.link,
                target: "_blank",
                rel: "noopener noreferrer",
                "data-canvas-link-badge": "true",
                "aria-label": "링크 열기",
                title: "링크 열기",
                onPointerDown: (A) => A.stopPropagation(),
                onClick: (A) => A.stopPropagation(),
                className: "pointer-events-auto flex items-center justify-center rounded-full shrink-0",
                style: { ...F, width: 22, justifyContent: "center", borderRadius: 999 },
                children: /* @__PURE__ */ B("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                  /* @__PURE__ */ M("path", { d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" }),
                  /* @__PURE__ */ M("path", { d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" })
                ] })
              }
            ),
            Y > 0 && /* @__PURE__ */ B("span", { "data-canvas-votes-badge": "true", className: "flex items-center gap-0.5 rounded-full shrink-0", style: { ...F, padding: "0 7px" }, children: [
              /* @__PURE__ */ B("svg", { width: "11", height: "11", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: [
                /* @__PURE__ */ M("path", { d: "M7 10v12" }),
                /* @__PURE__ */ M("path", { d: "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" })
              ] }),
              Y
            ] }),
            I > 0 && /* @__PURE__ */ B("span", { "data-canvas-comments-badge": "true", className: "flex items-center gap-0.5 rounded-full shrink-0", style: { ...F, padding: "0 7px" }, children: [
              /* @__PURE__ */ M("svg", { width: "11", height: "11", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ M("path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z" }) }),
              I
            ] }),
            X.map((A) => /* @__PURE__ */ M("span", { "data-canvas-tag-chip": "true", className: "rounded-full px-1.5 shrink-0", style: F, children: A }, A)),
            $ > 0 && /* @__PURE__ */ B("span", { "data-canvas-tag-more": "true", className: "rounded-full px-1.5 shrink-0", style: F, children: [
              "+",
              $
            ] })
          ]
        },
        `meta-${h.id}`
      );
    }),
    a == null ? void 0 : a.map((h) => /* @__PURE__ */ B("div", { className: "absolute pointer-events-none z-40", style: { zIndex: t.length + 4, left: (h.x - r.x) * r.z, top: (h.y - r.y) * r.z, transform: "translate(-2px, -2px)" }, children: [
      /* @__PURE__ */ M("svg", { width: "20", height: "24", viewBox: "0 0 20 24", children: /* @__PURE__ */ M("path", { d: "M 1 1 L 1 18 L 6 13 L 9 20 L 12 19 L 9 12 L 15 12 Z", fill: h.color, stroke: lt.white, strokeWidth: "1.5", strokeLinejoin: "round" }) }),
      /* @__PURE__ */ M("div", { className: "mt-1 px-1.5 py-0.5 rounded text-[11px] font-medium text-white whitespace-nowrap", style: { background: h.color }, children: h.name })
    ] }, h.id))
  ] });
}
function Kl(t, e, n, r, o) {
  var I;
  const i = xt(null), [a, s] = gt({ width: 380, height: 260 });
  pe(() => {
    const k = i.current;
    if (!k) return;
    const X = () => {
      const E = Math.max(1, Math.ceil(k.getBoundingClientRect().width)), D = Math.max(1, Math.ceil(k.getBoundingClientRect().height));
      s((F) => F.width === E && F.height === D ? F : { width: E, height: D });
    };
    if (X(), typeof ResizeObserver > "u") return;
    const $ = new ResizeObserver(X);
    return $.observe(k), () => $.disconnect();
  }, [t, n, e]);
  const f = a.width, m = a.height, c = e.reduce((k, X) => {
    const $ = Tt(X);
    return {
      minX: Math.min(k.minX, $.minX),
      minY: Math.min(k.minY, $.minY),
      maxX: Math.max(k.maxX, $.maxX),
      maxY: Math.max(k.maxY, $.maxY)
    };
  }, Tt(t)), v = (c.minX - r.x) * r.z, l = (c.minY - r.y) * r.z, y = (c.maxX - r.x) * r.z, x = (c.maxY - r.y) * r.z, b = (e.length > 1 || t.type !== "arrow") && e.some((k) => !k.locked), d = b ? l - Ca : l, g = Math.max(8, o.width - f - 8), u = Math.max(8, o.height - m - 8), p = (k, X) => ({ left: Math.min(Math.max(8, k), g), top: Math.min(Math.max(8, X), u) }), w = [
    p((v + y) / 2 - f / 2, d - m - 12),
    p((v + y) / 2 - f / 2, x + 12),
    p((o.width - f) / 2, 12),
    p(v - f - 12, l + (x - l - m) / 2),
    p(y + 12, l + (x - l - m) / 2)
  ], S = n.map((k) => {
    const X = Tt(k);
    return { left: (X.minX - r.x) * r.z, top: (X.minY - r.y) * r.z, right: (X.maxX - r.x) * r.z, bottom: (X.maxY - r.y) * r.z };
  });
  if (b && S.push({ left: v, top: d, right: y, bottom: l }), t.type === "arrow") {
    const k = we(t, new Map(n.map((D) => [D.id, D])), n), X = k.routing === "orthogonal" && k.pathPoints ? xo(k.pathPoints) : { x: (k.start.x + k.end.x) / 2, y: (k.start.y + k.end.y) / 2 }, $ = 180 * r.z, E = 36 * r.z;
    S.push({
      left: (X.x - r.x) * r.z - $ / 2,
      top: (X.y - r.y) * r.z - E / 2,
      right: (X.x - r.x) * r.z + $ / 2,
      bottom: (X.y - r.y) * r.z + E / 2
    });
  }
  const h = w[0], C = (k, X) => {
    const $ = Math.max(0, Math.min(k.left + f, X.right) - Math.max(k.left, X.left)), E = Math.max(0, Math.min(k.top + m, X.bottom) - Math.max(k.top, X.top));
    return $ * E;
  }, Y = ((I = w.map((k) => ({
    candidate: k,
    overlap: S.reduce((X, $) => X + C(k, $), 0),
    distance: Math.hypot(k.left - h.left, k.top - h.top)
  })).sort((k, X) => k.overlap - X.overlap || k.distance - X.distance)[0]) == null ? void 0 : I.candidate) ?? h;
  return { inspectorRef: i, position: Y };
}
function wo(t) {
  var e;
  return t.type === "card" && ((e = t.category) == null ? void 0 : e.toLowerCase()) === "diagram";
}
function Hl(t) {
  const e = t.type === "image" ? [] : ["color"];
  return t.type === "arrow" ? e.push("arrow") : t.type !== "image" && t.type !== "draw" && e.push("text"), e.push("arrange"), wo(t) && e.push("diagram"), e;
}
function Kd(t) {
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
const Bl = "#3b82f6";
function rn(t, e, n) {
  return Math.min(n, Math.max(e, t));
}
function lr(t) {
  return Math.round(rn(t, 0, 255)).toString(16).padStart(2, "0");
}
function jl(t) {
  const e = t.trim().endsWith("%"), n = Number.parseFloat(t);
  return Number.isFinite(n) ? e ? n * 2.55 : n : 0;
}
function $n(t) {
  var i, a;
  const e = t.trim().toLowerCase(), n = (i = e.match(/^#([0-9a-f]{3,8})$/i)) == null ? void 0 : i[1];
  if (n)
    return n.length === 3 || n.length === 4 ? `#${n.slice(0, 3).split("").map((s) => `${s}${s}`).join("")}` : `#${n.slice(0, 6)}`;
  const r = (a = e.match(/^rgba?\(([^)]+)\)$/)) == null ? void 0 : a[1];
  if (r) {
    const s = r.split(/[,/\s]+/).filter(Boolean).slice(0, 3).map(jl);
    if (s.length === 3) return `#${s.map(lr).join("")}`;
  }
  return {
    black: "#000000",
    blue: "#0000ff",
    green: "#008000",
    red: "#ff0000",
    white: "#ffffff",
    yellow: "#ffff00"
  }[e] ?? Bl;
}
function xi(t) {
  const e = $n(t).slice(1), n = Number.parseInt(e.slice(0, 2), 16) / 255, r = Number.parseInt(e.slice(2, 4), 16) / 255, o = Number.parseInt(e.slice(4, 6), 16) / 255, i = Math.max(n, r, o), a = Math.min(n, r, o), s = i - a;
  let f = 0;
  return s !== 0 && (i === n ? f = 60 * ((r - o) / s % 6) : i === r ? f = 60 * ((o - n) / s + 2) : f = 60 * ((n - r) / s + 4)), f < 0 && (f += 360), { hue: f, saturation: i === 0 ? 0 : s / i, value: i };
}
function gi({ hue: t, saturation: e, value: n }) {
  const r = (t % 360 + 360) % 360, o = n * e, i = o * (1 - Math.abs(r / 60 % 2 - 1)), a = n - o;
  let s = 0, f = 0, m = 0;
  return r < 60 ? [s, f, m] = [o, i, 0] : r < 120 ? [s, f, m] = [i, o, 0] : r < 180 ? [s, f, m] = [0, o, i] : r < 240 ? [s, f, m] = [0, i, o] : r < 300 ? [s, f, m] = [i, 0, o] : [s, f, m] = [o, 0, i], `#${lr((s + a) * 255)}${lr((f + a) * 255)}${lr((m + a) * 255)}`;
}
function Rl(t, e) {
  return Math.abs(t.hue - e.hue) < 0.01 && Math.abs(t.saturation - e.saturation) < 1e-3 && Math.abs(t.value - e.value) < 1e-3;
}
function Ta({ value: t, onChange: e, onPickWhite: n }) {
  const [r, o] = gt(() => xi(t)), i = xt(null), a = xt(null), s = xt(null);
  Wt(() => {
    const p = xi(t);
    o((w) => Rl(w, p) ? w : p);
  }, [t]);
  const f = (p) => {
    o(p), e(gi(p));
  }, m = (p) => {
    var Y;
    const w = (Y = i.current) == null ? void 0 : Y.getBoundingClientRect();
    if (!w) return;
    const S = p.clientX - (w.left + w.width / 2), h = p.clientY - (w.top + w.height / 2), C = Math.atan2(h, S) * 180 / Math.PI + 90;
    f({ ...r, hue: (C + 360) % 360 });
  }, c = (p) => {
    var S;
    const w = (S = a.current) == null ? void 0 : S.getBoundingClientRect();
    w && f({
      ...r,
      saturation: rn((p.clientX - w.left) / w.width, 0, 1),
      value: rn(1 - (p.clientY - w.top) / w.height, 0, 1)
    });
  }, v = (p, w) => {
    var S, h;
    w.button !== 0 && w.pointerType !== "touch" || (w.preventDefault(), w.stopPropagation(), s.current = p, (h = (S = w.currentTarget).setPointerCapture) == null || h.call(S, w.pointerId), p === "hue" ? m(w) : c(w));
  }, l = (p) => {
    s.current && (p.preventDefault(), s.current === "hue" ? m(p) : c(p));
  }, y = (p) => {
    var w, S;
    s.current = null;
    try {
      (S = (w = p.currentTarget).releasePointerCapture) == null || S.call(w, p.pointerId);
    } catch {
      return;
    }
  }, x = (r.hue - 90) * Math.PI / 180, b = 53, d = {
    left: 66 + Math.cos(x) * b,
    top: 66 + Math.sin(x) * b
  }, g = gi({ hue: r.hue, saturation: 1, value: 1 }), u = (p) => f({ ...r, hue: (r.hue + p + 360) % 360 });
  return /* @__PURE__ */ B("div", { className: "canvas-color-wheel", "data-canvas-color-wheel": !0, children: [
    /* @__PURE__ */ B(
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
        onPointerDown: (p) => v("hue", p),
        onPointerMove: l,
        onPointerUp: y,
        onKeyDown: (p) => {
          (p.key === "ArrowLeft" || p.key === "ArrowDown") && (p.preventDefault(), u(-1)), (p.key === "ArrowRight" || p.key === "ArrowUp") && (p.preventDefault(), u(1));
        },
        children: [
          /* @__PURE__ */ M("div", { className: "canvas-color-wheel-core", style: { background: t } }),
          /* @__PURE__ */ M("span", { className: "canvas-color-wheel-hue-marker", style: { left: d.left, top: d.top } })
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
        onPointerDown: (p) => v("sv", p),
        onPointerMove: l,
        onPointerUp: y,
        onKeyDown: (p) => {
          const w = p.shiftKey ? 0.1 : 0.02;
          p.key === "ArrowLeft" && (p.preventDefault(), f({ ...r, saturation: rn(r.saturation - w, 0, 1) })), p.key === "ArrowRight" && (p.preventDefault(), f({ ...r, saturation: rn(r.saturation + w, 0, 1) })), p.key === "ArrowDown" && (p.preventDefault(), f({ ...r, value: rn(r.value - w, 0, 1) })), p.key === "ArrowUp" && (p.preventDefault(), f({ ...r, value: rn(r.value + w, 0, 1) }));
        },
        children: /* @__PURE__ */ M("span", { className: "canvas-color-wheel-sv-marker", style: { left: `${r.saturation * 100}%`, top: `${(1 - r.value) * 100}%` } })
      }
    ),
    /* @__PURE__ */ B("div", { className: "canvas-color-wheel-value", "aria-live": "polite", children: [
      /* @__PURE__ */ M("span", { className: "canvas-color-wheel-preview", style: { background: t }, "aria-hidden": "true" }),
      /* @__PURE__ */ M("span", { children: $n(t).toUpperCase() }),
      /* @__PURE__ */ M(
        "button",
        {
          type: "button",
          className: "canvas-color-preset",
          "aria-pressed": $n(t) === "#ffffff",
          onClick: () => {
            f({ ...r, saturation: 0, value: 1 }), n == null || n();
          },
          style: { marginInlineStart: "auto", background: "#ffffff", color: "#0f172a", width: "auto", height: 36, paddingInline: 14, fontSize: 13 },
          children: "흰색"
        }
      )
    ] })
  ] });
}
const Ul = [
  ["top", ji, "위쪽 정렬"],
  ["middle", Ri, "세로 가운데 정렬"],
  ["bottom", Ui, "아래쪽 정렬"]
];
function La({ shape: t, patchSelected: e, btn: n, compact: r = !1 }) {
  return t.type !== "text" ? null : /* @__PURE__ */ M("div", { role: "group", "aria-label": "세로 정렬", className: "flex items-center pointer-events-auto", children: Ul.map(([o, i, a]) => {
    const s = (t.verticalAlign ?? "top") === o;
    return /* @__PURE__ */ M(
      "button",
      {
        type: "button",
        title: a,
        "aria-label": a,
        "aria-pressed": s,
        onClick: () => e({ verticalAlign: o }),
        className: `flex items-center justify-center rounded-lg ${r ? "w-8 h-8" : "w-10 h-10"} ${s ? "bg-blue-600 text-white" : n}`,
        children: /* @__PURE__ */ M(i, { className: "w-4 h-4" })
      },
      o
    );
  }) });
}
function Gl({ s: t, isDarkMode: e, editing: n, installedFontFamilies: r, patchSelected: o, applyFormat: i, applyList: a, applyCustomFontFamily: s }) {
  const f = re(t), m = e ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100";
  return /* @__PURE__ */ B(Ht, { children: [
    "      ",
    /* @__PURE__ */ B("div", { className: "flex flex-wrap items-center gap-2 pointer-events-none", children: [
      /* @__PURE__ */ M("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "텍스트" }),
      /* @__PURE__ */ B("label", { title: "글씨 색", className: "pointer-events-auto w-8 h-8 rounded-lg border relative overflow-hidden cursor-pointer flex items-center justify-center text-[11px] font-bold shadow-sm", style: { background: Ee(t), color: lt.white, mixBlendMode: "normal" }, children: [
        /* @__PURE__ */ M("span", { "aria-hidden": "true", children: "A" }),
        /* @__PURE__ */ M("input", { "data-canvas-control": "text-color", type: "color", "aria-label": "글씨 색", value: t.textColor ?? Ee(t), onChange: (c) => o({ textColor: c.target.value }), className: "absolute inset-0 opacity-0 cursor-pointer" })
      ] }),
      /* @__PURE__ */ B("div", { className: `pointer-events-none flex items-center gap-0.5 px-1 rounded-lg border ${e ? "border-slate-700 bg-slate-950/60" : "border-slate-200 bg-slate-50"}`, children: [
        /* @__PURE__ */ M("span", { className: "px-1 text-[10px] font-medium opacity-60", children: "크기" }),
        /* @__PURE__ */ M("button", { type: "button", title: "글씨 작게", "aria-label": "글씨 작게", onClick: () => o({ fontSize: Math.max(8, f - 2) }), className: `pointer-events-auto w-7 h-7 rounded-md flex items-center justify-center ${m}`, children: /* @__PURE__ */ M(Gi, { className: "w-3.5 h-3.5" }) }),
        /* @__PURE__ */ M("span", { className: "pointer-events-none w-8 text-center text-xs font-semibold tabular-nums", children: f }),
        /* @__PURE__ */ M("button", { type: "button", title: "글씨 크게", "aria-label": "글씨 크게", onClick: () => o({ fontSize: Math.min(96, f + 2) }), className: `pointer-events-auto w-7 h-7 rounded-md flex items-center justify-center ${m}`, children: /* @__PURE__ */ M(Vi, { className: "w-3.5 h-3.5" }) })
      ] }),
      /* @__PURE__ */ B("label", { className: `pointer-events-auto relative flex items-center h-8 rounded-lg border ${e ? "bg-slate-950 border-slate-700" : "bg-white border-slate-200"}`, children: [
        /* @__PURE__ */ M("select", { title: "글꼴", "aria-label": "글꼴", value: t.fontFamily ?? "sans", onChange: (c) => {
          const v = Pl(c.target.value);
          o(v === "custom" ? { fontFamily: "custom", customFontFamily: t.customFontFamily } : { fontFamily: v, customFontFamily: void 0 });
        }, className: `h-full min-w-20 appearance-none bg-transparent rounded-lg text-xs font-medium pl-2 pr-7 outline-none ${e ? "text-slate-200" : "text-slate-700"}`, children: Sl.map((c) => /* @__PURE__ */ M("option", { value: c, className: e ? "bg-slate-900 text-slate-200" : "bg-white text-slate-800", children: Xe[c].label }, c)) }),
        /* @__PURE__ */ M(Os, { className: "pointer-events-none absolute right-1.5 w-3.5 h-3.5 opacity-60" })
      ] }),
      t.fontFamily === "custom" && /* @__PURE__ */ B(Ht, { children: [
        /* @__PURE__ */ M("input", { type: "text", list: `canvas-font-families-${t.id}`, title: "폰트 직접입력", "aria-label": "폰트 직접입력", defaultValue: t.customFontFamily ?? "", onBlur: (c) => s(c.target.value), onChange: (c) => c.currentTarget.value && s(c.currentTarget.value), onKeyDown: (c) => {
          c.key === "Enter" && (c.preventDefault(), s(c.currentTarget.value));
        }, onDoubleClick: (c) => c.stopPropagation(), onPointerDown: (c) => c.stopPropagation(), placeholder: "Noto Sans KR", className: `pointer-events-auto h-8 w-44 rounded-lg border px-2 text-xs ${e ? "bg-slate-950 border-slate-700" : "bg-white border-slate-200"}` }),
        /* @__PURE__ */ M("datalist", { id: `canvas-font-families-${t.id}`, children: r.map((c) => /* @__PURE__ */ M("option", { value: c }, c)) })
      ] })
    ] }),
    /* @__PURE__ */ B("div", { className: `flex flex-wrap items-center gap-2 pt-1.5 border-t pointer-events-none ${e ? "border-slate-700" : "border-slate-100"}`, children: [
      /* @__PURE__ */ M("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "문단" }),
      /* @__PURE__ */ M("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [["left", qi, "왼쪽 정렬"], ["center", Zi, "가운데 정렬"], ["right", Ji, "오른쪽 정렬"]].map(([c, v, l]) => /* @__PURE__ */ M("button", { type: "button", "aria-label": l, title: l, onClick: () => o({ textAlign: c }), className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${se(t) === c ? "bg-blue-600 text-white shadow-sm" : m}`, children: /* @__PURE__ */ M(v, { className: "w-4 h-4" }) }, c)) }),
      /* @__PURE__ */ M(La, { shape: t, patchSelected: o, btn: m, compact: !0 }),
      n && /* @__PURE__ */ B(Ht, { children: [
        /* @__PURE__ */ M("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "목록" }),
        /* @__PURE__ */ M("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [["bullet", _s, "글머리표 목록"], ["dash", null, "대시 목록"], ["number", Ws, "번호 목록"]].map(([c, v, l]) => /* @__PURE__ */ M("button", { type: "button", onClick: () => a(c), "aria-label": l, title: l, className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${m}`, children: v ? /* @__PURE__ */ M(v, { className: "w-4 h-4" }) : /* @__PURE__ */ M("span", { className: "text-base leading-none", children: "–" }) }, c)) }),
        /* @__PURE__ */ M("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [{ cmd: "bold", Icon: Ks, label: "굵게" }, { cmd: "italic", Icon: Hs, label: "기울임" }, { cmd: "underline", Icon: Bs, label: "밑줄" }].map(({ cmd: c, Icon: v, label: l }) => /* @__PURE__ */ M("button", { type: "button", onClick: () => i(c), "aria-label": l, title: l, className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${m}`, children: /* @__PURE__ */ M(v, { className: "w-4 h-4" }) }, c)) })
      ] })
    ] })
  ] });
}
const Vl = [2, 4, 6, 8], vi = Math.PI / 12;
function ql(t) {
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
      return Da(t);
  }
}
function yi(t) {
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
      return Da(t);
  }
}
function Da(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function Hr(t) {
  return t.type === "note" || t.type === "card" || t.type === "rect" || t.type === "ellipse" || t.type === "triangle" || t.type === "diamond" || t.type === "hexagon" || t.type === "star";
}
function bi(t) {
  return t.type === "draw" || t.type === "arrow" || t.type === "frame" || t.type === "rect" || t.type === "ellipse" || t.type === "triangle" || t.type === "diamond" || t.type === "hexagon" || t.type === "star";
}
function Zl({
  shape: t,
  selection: e,
  selectionActions: n,
  shapes: r,
  camera: o,
  canvasSize: i,
  isDarkMode: a,
  editing: s,
  showPalette: f,
  installedFontFamilies: m,
  setShowPalette: c,
  setActiveColor: v,
  patchSelected: l,
  applyFormat: y,
  applyList: x,
  applyCustomFontFamily: b,
  onClose: d
}) {
  var U;
  const g = a ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100", u = e.length > 1, p = e.some((W) => !!W.groupId), w = t.type === "draw", S = w || bi(t) && !Hr(t) ? "stroke" : Hr(t) ? "fill" : "text", [h, C] = gt(S), [Y, I] = gt("");
  pe(() => C(S), [S, t.id]);
  const k = h === "text" ? Ee(t) : h === "stroke" ? t.strokeColor ?? (t.color ? Et[t.color].border : lt.ink) : Cn(t);
  pe(() => I($n(k).toUpperCase()), [k]);
  const X = $n(k), $ = (W) => {
    l(w || h === "stroke" ? { strokeColor: W } : h === "text" ? { textColor: W } : { fillColor: W });
  }, E = (W) => {
    v(W), l(w || h === "stroke" ? { color: W, strokeColor: void 0 } : h === "text" ? { textColor: Et[W].text } : { color: W, fillColor: void 0 }), c(!1);
  }, { inspectorRef: D, position: F } = Kl(t, e, r, o, i), R = e.every(ql), vt = new Set(e.map(yi)).size === 1 ? yi(t) : void 0, z = Hl(t), nt = t.type === "image" ? "arrange" : t.type === "arrow" ? "arrow" : z[0] ?? "color", [st, St] = gt(nt);
  pe(() => {
    z.includes(st) || St(nt);
  }, [nt, z, st]);
  const ut = t.type === "arrow" && !!((U = t.orthogonalWaypoints) != null && U.length), wt = t.type === "arrow" ? t.arrowStart ?? "none" : "none", yt = t.type === "arrow" ? t.arrowEnd ?? "arrow" : "arrow", O = (W, ct, Xt, Mt, T = Mt) => /* @__PURE__ */ M("button", { type: "button", title: Mt, "aria-label": T, onClick: Xt, className: `h-7 min-w-9 px-2 rounded text-[11px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 ${ct ? "bg-blue-600 text-white" : g}`, children: W }), V = (W, ct = "") => /* @__PURE__ */ M("span", { className: `px-1 text-[10px] font-semibold tracking-wide opacity-60 ${ct}`, children: W }), G = (W, ct, Xt, Mt, T = !1) => /* @__PURE__ */ M(
    "button",
    {
      type: "button",
      title: ct,
      "aria-label": ct,
      disabled: !Mt,
      onClick: Xt,
      className: `w-8 h-8 rounded-lg flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default ${T ? "text-rose-500 hover:bg-rose-500/10" : g}`,
      children: /* @__PURE__ */ M(W, { className: "w-4 h-4" })
    }
  ), Z = { color: "색상", text: "텍스트", arrow: "선", arrange: "정렬", diagram: "Diagram" };
  return /* @__PURE__ */ B("div", { ref: D, "data-canvas-inspector": w ? "draw" : "text", className: `absolute z-40 pointer-events-auto flex flex-col gap-1.5 p-2 rounded-xl border shadow-xl backdrop-blur-sm max-w-[calc(100vw-2rem)] ${a ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-200 text-slate-700"}`, style: { left: `max(${F.left}px, var(--canvas-selection-inset, 8px))`, top: F.top }, onPointerDown: (W) => {
    W.stopPropagation();
    const ct = W.target instanceof Element ? W.target : null;
    ct != null && ct.closest("input, select, textarea") || W.preventDefault();
  }, onClick: (W) => W.stopPropagation(), children: [
    u ? /* @__PURE__ */ B("div", { className: "flex items-center gap-1 px-1 text-[11px] font-semibold opacity-70", children: [
      /* @__PURE__ */ B("span", { className: "flex-1", children: [
        e.length,
        "개 선택됨"
      ] }),
      d && /* @__PURE__ */ M("button", { type: "button", title: "설정 닫기", "aria-label": "설정 닫기", onClick: d, className: `w-10 h-10 rounded-lg flex items-center justify-center ${g}`, children: "×" })
    ] }) : /* @__PURE__ */ B("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ M("div", { className: "flex flex-wrap items-center gap-1 pointer-events-auto flex-1", role: "tablist", "aria-label": "선택 개체 도구 그룹", children: z.map((W) => /* @__PURE__ */ M("button", { type: "button", role: "tab", "aria-selected": st === W, onClick: () => St(W), className: `h-7 px-2.5 rounded-lg text-[11px] font-semibold transition-colors ${st === W ? "bg-blue-600 text-white" : g}`, children: Z[W] }, W)) }),
      d && /* @__PURE__ */ M("button", { type: "button", title: "설정 닫기", "aria-label": "설정 닫기", onClick: d, className: `w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${g}`, children: "×" })
    ] }),
    /* @__PURE__ */ B("div", { className: "relative flex items-center gap-1.5 pointer-events-none", style: { display: u || st === "color" ? void 0 : "none" }, children: [
      /* @__PURE__ */ M("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: w ? "그리기" : "색상" }),
      /* @__PURE__ */ M("button", { type: "button", title: w ? "그리기 무지개 컬러휠" : "무지개 컬러휠", "aria-label": w ? "그리기 무지개 컬러휠" : "무지개 컬러휠", onClick: () => c((W) => !W), className: `pointer-events-auto w-8 h-8 rounded-lg border flex items-center justify-center transition-colors ${a ? "border-slate-700 hover:bg-slate-800" : "border-slate-200 hover:bg-slate-50"}`, children: /* @__PURE__ */ M("span", { className: "canvas-color-wheel-trigger", "aria-hidden": "true", children: /* @__PURE__ */ M("span", { className: "canvas-color-wheel-trigger-dot", style: { background: X } }) }) }),
      f && /* @__PURE__ */ B("div", { "data-canvas-color-popover": !0, className: `pointer-events-auto absolute left-0 top-10 z-50 flex flex-col gap-2 p-2.5 rounded-xl border shadow-xl ${a ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`, children: [
        !w && /* @__PURE__ */ B("div", { className: "canvas-color-targets", role: "tablist", "aria-label": "세부 색상 대상", children: [
          Hr(t) && /* @__PURE__ */ M("button", { type: "button", role: "tab", "aria-selected": h === "fill", onClick: () => C("fill"), className: h === "fill" ? "is-active" : "", children: "배경" }),
          bi(t) && /* @__PURE__ */ M("button", { type: "button", role: "tab", "aria-selected": h === "stroke", onClick: () => C("stroke"), className: h === "stroke" ? "is-active" : "", children: "선" }),
          /* @__PURE__ */ M("button", { type: "button", role: "tab", "aria-selected": h === "text", onClick: () => C("text"), className: h === "text" ? "is-active" : "", children: "글씨" })
        ] }),
        /* @__PURE__ */ M("div", { className: "canvas-color-presets", "aria-label": "기본 색상", children: br.map((W) => /* @__PURE__ */ M("button", { type: "button", title: Et[W].label, "aria-label": `색 ${Et[W].label}`, onClick: () => E(W), className: "canvas-color-preset", style: { background: Et[W][h === "stroke" ? "border" : h === "text" ? "text" : "bg"], borderColor: Et[W].border, outline: t.color === W && !t.fillColor && !t.strokeColor ? `2px solid ${lt.blue}` : void 0, outlineOffset: 1 } }, W)) }),
        /* @__PURE__ */ M(Ta, { value: k, onChange: $, onPickWhite: () => c(!1) }),
        /* @__PURE__ */ B("label", { className: "canvas-color-hex", children: [
          /* @__PURE__ */ M("span", { children: "#" }),
          /* @__PURE__ */ M(
            "input",
            {
              "data-canvas-control": "color-hex",
              type: "text",
              inputMode: "text",
              "aria-label": "HEX 색상",
              value: Y.replace(/^#/, ""),
              onChange: (W) => {
                const ct = W.currentTarget.value.replace(/[^0-9a-f]/gi, "").slice(0, 6);
                I(`#${ct}`.toUpperCase()), ct.length === 6 && $(`#${ct}`);
              },
              onBlur: () => I($n(k).toUpperCase()),
              onPointerDown: (W) => W.stopPropagation(),
              className: "canvas-color-hex-input"
            }
          )
        ] })
      ] })
    ] }),
    !u && st !== "color" && !w && /* @__PURE__ */ B(Ht, { children: [
      st === "text" && /* @__PURE__ */ M(Gl, { s: t, isDarkMode: a, editing: s, installedFontFamilies: m, patchSelected: l, applyFormat: y, applyList: x, applyCustomFontFamily: b }),
      (st === "arrange" && t.type === "card" || st === "arrow" && t.type === "arrow") && /* @__PURE__ */ B("div", { className: `flex flex-wrap items-center gap-2 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
        t.type === "card" && /* @__PURE__ */ B(Ht, { children: [
          /* @__PURE__ */ M("div", { className: `w-px h-6 ${a ? "bg-slate-700" : "bg-slate-200"}` }),
          /* @__PURE__ */ M("input", { type: "text", title: "카드 Type", "aria-label": "카드 Type", value: t.category ?? "", placeholder: "TYPE", onPointerDown: (W) => W.stopPropagation(), onChange: (W) => l({ category: W.target.value.toUpperCase() }), className: `h-7 w-24 rounded text-[11px] px-1.5 border uppercase ${a ? "bg-slate-950 border-slate-700 text-slate-200" : "bg-white border-slate-200 text-slate-700"}` })
        ] }),
        t.type === "arrow" && /* @__PURE__ */ B("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ B("div", { className: "flex items-center gap-1", children: [
            V("경로"),
            O("직선", (t.routing ?? "straight") === "straight", () => l({ routing: "straight", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직선"),
            O("직각", t.routing === "orthogonal", () => l({ routing: "orthogonal", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직각: 자동으로 장애물 회피"),
            O("곡선", (t.routing ?? "") === "curved", () => l({ routing: "curved", bend: t.bend || 60, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "곡선"),
            ut && O("자동", !1, () => l({ routing: "orthogonal", orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직각 경로를 자동으로 다시 계산")
          ] }),
          /* @__PURE__ */ B("div", { className: "flex items-center gap-1", children: [
            V("선"),
            O("—", (t.strokeStyle ?? "solid") === "solid", () => l({ strokeStyle: "solid" }), "실선"),
            O("- -", t.strokeStyle === "dashed", () => l({ strokeStyle: "dashed" }), "파선"),
            O("···", t.strokeStyle === "dotted", () => l({ strokeStyle: "dotted" }), "점선")
          ] }),
          /* @__PURE__ */ B("div", { className: "flex items-center gap-1", children: [
            V("시작"),
            O(wt === "none" ? "○" : wt === "dot" ? "●" : "◀", wt !== "none", () => l({ arrowStart: wt === "none" ? "arrow" : wt === "arrow" ? "dot" : "none" }), "시작점 표식", `시작점 표식: ${wt === "none" ? "없음" : wt === "dot" ? "점" : "화살표"}`)
          ] }),
          /* @__PURE__ */ B("div", { className: "flex items-center gap-1", children: [
            V("끝"),
            O(yt === "none" ? "○" : yt === "dot" ? "●" : "▶", yt !== "none", () => l({ arrowEnd: yt === "arrow" ? "dot" : yt === "dot" ? "none" : "arrow" }), "끝점 표식", `끝점 표식: ${yt === "none" ? "없음" : yt === "dot" ? "점" : "화살표"}`)
          ] })
        ] })
      ] }),
      st === "diagram" && /* @__PURE__ */ M("div", { className: `pt-1.5 border-t text-[11px] opacity-70 ${a ? "border-slate-700" : "border-slate-100"}`, children: "Mermaid 소스는 오른쪽 Diagram 편집기에서 수정할 수 있습니다." })
    ] }),
    (u || st === "arrange") && /* @__PURE__ */ B("div", { className: "flex flex-wrap items-center gap-1 pointer-events-auto", children: [
      G(Us, "맨 앞으로", () => n.reorderSelected("front"), !0),
      G(na, "앞으로", () => n.reorderSelected("forward"), !0),
      G(ra, "뒤로", () => n.reorderSelected("backward"), !0),
      G(Gs, "맨 뒤로", () => n.reorderSelected("back"), !0)
    ] }),
    R && (u || st === "color" || st === "arrow") && /* @__PURE__ */ B("div", { className: `flex flex-wrap items-center gap-1 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
      V("굵기"),
      Vl.map((W) => /* @__PURE__ */ M(ot.Fragment, { children: O(String(W), vt === W, () => l({ strokeWidth: W }), `굵기 ${W}`) }, W))
    ] }),
    /* @__PURE__ */ B("div", { className: `canvas-selection-actions flex flex-wrap items-center gap-1 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
      V("선택", "canvas-selection-label"),
      /* @__PURE__ */ B("div", { className: "canvas-selection-action-buttons flex flex-wrap items-center gap-1 pointer-events-auto", children: [
        G(Qi, "그룹 (Ctrl+G)", n.group, u),
        G(js, "그룹 해제 (Ctrl+Shift+G)", n.ungroup, p),
        G(Rs, "복사 (Ctrl+C)", n.copySelected, !0),
        G(Vs, "붙여넣기 (Ctrl+V)", () => {
          n.pasteClipboard();
        }, !0),
        G(Qr, "복제", n.duplicateSelected, !0),
        G(ta, "잠금/잠금 해제 (⇧⌘L)", n.toggleLocked, !0),
        G(qs, "왼쪽으로 15도 회전", () => n.rotateSelected(-vi), !0),
        G(oa, "오른쪽으로 15도 회전", () => n.rotateSelected(vi), !0),
        G(Zs, "회전 초기화", () => n.rotateSelected(0), !0),
        G(ea, "삭제 (Delete)", n.deleteSelected, !0, !0)
      ] })
    ] })
  ] });
}
const Jl = [2, 4, 6, 8], Ql = ["small", "medium", "large"], wi = { small: "작게", medium: "보통", large: "크게" }, rr = 28, Zt = 36, tu = [
  { tool: "draw", label: "펜", Icon: ia },
  { tool: "highlighter", label: "형광펜", Icon: Qs },
  { tool: "eraser", label: "지우개", Icon: tc },
  { tool: "lasso", label: "올가미 선택", Icon: ec }
], eu = [
  { key: "raw", label: "필압 펜", Icon: ia },
  { key: "smoothed", label: "매끈한 펜", Icon: rc }
], Fa = "chois_canvas_strip_layout", ki = { orientation: "horizontal", position: null };
function nu() {
  try {
    const t = typeof window > "u" ? null : window.localStorage.getItem(Fa);
    if (!t) return ki;
    const e = JSON.parse(t), n = e.orientation === "vertical" ? "vertical" : "horizontal", r = e.position && Number.isFinite(e.position.x) && Number.isFinite(e.position.y) ? { x: e.position.x, y: e.position.y } : null;
    return { orientation: n, position: r };
  } catch {
    return ki;
  }
}
function Mi(t) {
  try {
    typeof window < "u" && window.localStorage.setItem(Fa, JSON.stringify(t));
  } catch {
  }
}
function Br(t, e, n) {
  return {
    x: Math.round(Math.min(Math.max(8, t.x), Math.max(8, n.width - e.width - 8))),
    y: Math.round(Math.min(Math.max(8, t.y), Math.max(8, n.height - e.height - 8)))
  };
}
function ru(t) {
  return t === "draw" || t === "highlighter" || t === "eraser" || t === "lasso";
}
function so(t, e) {
  return { boxShadow: `0 0 0 2px ${e ? "#0f172a" : "#ffffff"}, 0 0 0 4px ${t}` };
}
function ou({
  tool: t,
  activeColor: e,
  customColor: n,
  onSelectCustomColor: r,
  drawStrokeWidth: o,
  drawInkStyle: i,
  objectSnapEnabled: a,
  onSelectInkStyle: s,
  onSelectObjectSnap: f,
  openPanel: m,
  onOpenPanelChange: c,
  isDarkMode: v,
  onSelectColor: l,
  onSelectStrokeWidth: y,
  onSelectTool: x,
  eraserSettings: b,
  onSelectEraserSettings: d,
  holdToShape: g,
  onSelectHoldToShape: u,
  fastPenInput: p,
  onSelectFastPenInput: w
}) {
  const [S, h] = gt(null), C = m === void 0 ? S : m, Y = (L) => {
    c ? c(L) : h(L);
  }, [I, k] = gt(nu), X = xt(null), $ = xt(null), E = xt(null), D = ru(t), F = I.orientation === "vertical", R = (L) => {
    k(L), Mi(L);
  }, A = () => {
    const L = X.current, q = (L == null ? void 0 : L.offsetParent) ?? (L == null ? void 0 : L.parentElement);
    return !L || !q ? null : { wrapper: L.getBoundingClientRect(), container: q.getBoundingClientRect() };
  };
  pe(() => {
    if (!D || !I.position) return;
    const L = A();
    if (!L || L.container.width === 0) return;
    const q = Br(I.position, L.wrapper, L.container);
    (q.x !== I.position.x || q.y !== I.position.y) && R({ ...I, position: q });
  });
  const vt = (L) => {
    const q = A();
    if (q) {
      L.preventDefault(), E.current = {
        pointerId: L.pointerId,
        startX: L.clientX,
        startY: L.clientY,
        originX: q.wrapper.left - q.container.left,
        originY: q.wrapper.top - q.container.top
      };
      try {
        L.currentTarget.setPointerCapture(L.pointerId);
      } catch {
      }
    }
  }, z = (L) => {
    const q = E.current;
    if (!q || q.pointerId !== L.pointerId) return;
    const at = A();
    if (!at) return;
    const bt = Br(
      { x: q.originX + L.clientX - q.startX, y: q.originY + L.clientY - q.startY },
      at.wrapper,
      at.container
    );
    k((Ot) => ({ ...Ot, position: bt }));
  }, nt = (L) => {
    !E.current || E.current.pointerId !== L.pointerId || (E.current = null, k((q) => (Mi(q), q)));
  }, st = (L) => {
    const q = L.shiftKey ? 64 : 16, at = { ArrowLeft: [-q, 0], ArrowRight: [q, 0], ArrowUp: [0, -q], ArrowDown: [0, q] }[L.key];
    if (L.key === "Home") {
      L.preventDefault(), R({ ...I, position: null });
      return;
    }
    if (!at) return;
    const bt = A();
    if (!bt) return;
    L.preventDefault();
    const Ot = I.position ?? { x: bt.wrapper.left - bt.container.left, y: bt.wrapper.top - bt.container.top };
    R({ ...I, position: Br({ x: Ot.x + at[0], y: Ot.y + at[1] }, bt.wrapper, bt.container) });
  }, St = xt(null), ut = D && (t === "draw" || t === "highlighter") && C === "settings";
  if (pe(() => {
    var L;
    ut && ((L = St.current) == null || L.focus());
  }, [ut]), !D) return null;
  const wt = I.position ? I.position.x > (typeof window > "u" ? 0 : window.innerWidth / 2) : !0, yt = t === "draw" || t === "highlighter", O = t === "eraser", V = n ?? Et[e].border, G = t === "highlighter", Z = yt ? C : null, U = Z === "settings" && !F, W = (L) => Y(C === L ? null : L), ct = () => {
    var L;
    Y(null), (L = $.current) == null || L.focus();
  }, Xt = (L) => {
    L.key === "Escape" && (L.stopPropagation(), ct());
  }, Mt = Z !== "settings" ? null : (() => {
    const L = o, q = t === "highlighter" ? "highlighter" : "pen", at = [];
    for (let Ot = 12; Ot <= 208; Ot += 6) at.push([Ot, 28 + Math.sin((Ot - 12) / 36) * 11]);
    const bt = i === "raw";
    return {
      d: bt ? wa(at) : ro(at, L, q),
      filled: !bt,
      width: q === "highlighter" ? L * 2.5 : L,
      opacity: q === "highlighter" ? 0.35 : 1,
      color: V
    };
  })(), T = v ? "bg-slate-900/90 border-slate-700 text-slate-200 shadow-slate-950/40" : "bg-white/90 border-slate-200 text-slate-700 shadow-slate-300/40", _ = v ? "hover:bg-slate-800 text-slate-300" : "hover:bg-slate-100 text-slate-700", tt = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500", K = /* @__PURE__ */ M(
    "span",
    {
      "aria-hidden": "true",
      style: { width: F ? 24 : 1, height: F ? 1 : 24, flex: "none", alignSelf: "center", background: v ? "#334155" : "#e2e8f0" }
    }
  ), $t = (L, q, at = 0) => F ? { display: "grid", gridTemplateColumns: `repeat(${q}, auto)`, gap: L, padding: at, justifyContent: "center", flex: "none" } : { display: "flex", alignItems: "center", gap: L, padding: at, flex: "none" }, ht = { background: "#2563eb", color: "#ffffff" }, Ct = (L, q, at, bt) => /* @__PURE__ */ M(
    "button",
    {
      type: "button",
      "aria-label": L,
      "aria-pressed": q,
      title: bt,
      onClick: at,
      className: `rounded-lg px-2 py-1 text-xs font-semibold ${tt} ${_}`,
      style: { minHeight: Zt, whiteSpace: "nowrap", flex: "none", ...q ? ht : {} },
      children: L
    },
    L
  ), Nt = G ? "형광펜 설정" : O ? "지우개 설정" : t === "lasso" ? "올가미 선택" : "펜 설정";
  return /* @__PURE__ */ B(
    "div",
    {
      ref: X,
      "data-canvas-pen-palette": "true",
      "data-canvas-pen-current-color": V,
      "data-canvas-strip-orientation": I.orientation,
      "data-canvas-strip-moved": I.position ? "true" : void 0,
      className: `absolute z-40 pointer-events-auto${I.position ? "" : " top-4"}`,
      style: I.position ? { left: I.position.x, top: I.position.y, maxWidth: "calc(100% - 16px)", maxHeight: "calc(100% - 16px)", display: "flex", flexDirection: "column" } : F ? { right: 16, maxHeight: "calc(100% - 96px)", display: "flex", flexDirection: "column" } : { left: "50%", transform: "translateX(-50%)", maxWidth: "calc(100% - 32px)", maxHeight: "calc(100% - 96px)", display: "flex", flexDirection: "column" },
      onPointerDown: (L) => L.stopPropagation(),
      onClick: (L) => L.stopPropagation(),
      children: [
        /* @__PURE__ */ B(
          "div",
          {
            role: "toolbar",
            "aria-label": Nt,
            "aria-orientation": I.orientation,
            className: `border backdrop-blur-md ${U ? "" : "shadow-xl"} ${T}`,
            style: {
              display: "flex",
              flexDirection: F ? "column" : "row",
              alignItems: "center",
              gap: 8,
              padding: F ? "10px 6px" : "6px 10px",
              borderRadius: U ? "22px 22px 0 0" : F ? 24 : 999,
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
              /* @__PURE__ */ M("div", { style: $t(0, 2), children: /* @__PURE__ */ M(
                "button",
                {
                  type: "button",
                  "aria-label": "필기 막대 이동",
                  title: "끌어서 옮기기 · 두 번 누르면 원래 자리 · 방향키로도 이동",
                  "data-canvas-strip-grip": "true",
                  onPointerDown: vt,
                  onPointerMove: z,
                  onPointerUp: nt,
                  onPointerCancel: nt,
                  onDoubleClick: () => R({ ...I, position: null }),
                  onKeyDown: st,
                  className: `rounded-lg flex items-center justify-center ${tt} ${_}`,
                  style: { width: F ? Zt : 22, height: F ? 22 : Zt, flex: "none", cursor: "grab", touchAction: "none" },
                  children: /* @__PURE__ */ M(Js, { className: "w-4 h-4", "aria-hidden": "true", style: F ? { transform: "rotate(90deg)" } : void 0 })
                }
              ) }),
              x && /* @__PURE__ */ B(Ht, { children: [
                /* @__PURE__ */ M("div", { role: "radiogroup", "aria-label": "필기 도구", style: $t(2, 2), children: tu.map(({ tool: L, label: q, Icon: at }) => {
                  const bt = t === L;
                  return /* @__PURE__ */ M(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": bt,
                      "aria-label": q,
                      title: q,
                      "data-canvas-strip-tool": L,
                      onClick: () => {
                        bt && yt ? W("settings") : x(L);
                      },
                      className: `rounded-lg flex items-center justify-center ${tt} ${_}`,
                      style: { width: Zt, height: Zt, flex: "none", ...bt ? ht : {} },
                      children: /* @__PURE__ */ M(at, { className: "w-4 h-4", "aria-hidden": "true" })
                    },
                    L
                  );
                }) }),
                K
              ] }),
              yt && /* @__PURE__ */ B(Ht, { children: [
                /* @__PURE__ */ B("div", { role: "radiogroup", "aria-label": "펜 색상 선택", style: $t(6, 3, 4), children: [
                  br.map((L) => {
                    const q = Et[L], at = !n && e === L;
                    return /* @__PURE__ */ M(
                      "button",
                      {
                        type: "button",
                        role: "radio",
                        "aria-checked": at,
                        title: `${q.label} 선택`,
                        "aria-label": q.label,
                        onClick: () => l(L),
                        "data-canvas-pen-color": L,
                        "data-selected": at ? "true" : void 0,
                        className: `rounded-full ${tt}`,
                        style: {
                          width: rr,
                          height: rr,
                          flex: "none",
                          backgroundColor: q.border,
                          border: v ? "1px solid #ffffff66" : `1px solid ${q.border}`,
                          ...at ? so(v && L === "ink" ? "#e2e8f0" : q.border, v) : {}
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
                      "aria-expanded": Z === "wheel",
                      title: "직접 색상 고르기",
                      "aria-label": "직접 색상",
                      "data-canvas-pen-custom-color": "true",
                      "data-selected": n ? "true" : void 0,
                      onClick: () => W("wheel"),
                      className: `relative rounded-full ${tt}`,
                      style: {
                        width: rr,
                        height: rr,
                        flex: "none",
                        background: "conic-gradient(#ef4444, #f59e0b, #eab308, #22c55e, #06b6d4, #3b82f6, #8b5cf6, #ec4899, #ef4444)",
                        ...n ? so(n, v) : {}
                      },
                      children: n && /* @__PURE__ */ M("span", { className: "absolute rounded-full border-2 border-white", style: { inset: 5, background: n } })
                    }
                  )
                ] }),
                K,
                /* @__PURE__ */ M("div", { role: "group", "aria-label": "두께", style: $t(2, 2), children: Jl.map((L) => {
                  const q = o === L;
                  return /* @__PURE__ */ M(
                    "button",
                    {
                      type: "button",
                      title: `두께 ${L}px`,
                      "aria-label": `두께 ${L}px`,
                      "data-canvas-pen-width": L,
                      "aria-pressed": q,
                      onClick: () => y(L),
                      className: `rounded-lg flex items-center justify-center transition-colors ${tt} ${q ? "bg-blue-600 text-white" : _}`,
                      style: { width: Zt, height: Zt },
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
                K,
                /* @__PURE__ */ M(
                  "button",
                  {
                    ref: $,
                    type: "button",
                    "aria-label": "펜 도구",
                    "aria-expanded": Z === "settings",
                    title: "펜 도구",
                    "data-canvas-pen-settings-toggle": "true",
                    onClick: () => W("settings"),
                    className: `rounded-lg flex items-center justify-center ${tt} ${_}`,
                    style: { width: Zt, height: Zt, flex: "none", ...Z === "settings" ? ht : {} },
                    children: /* @__PURE__ */ M(nc, { className: "w-4 h-4", "aria-hidden": "true" })
                  }
                )
              ] }),
              O && b && d && /* @__PURE__ */ B(Ht, { children: [
                /* @__PURE__ */ M("div", { role: "radiogroup", "aria-label": "지우개 크기", style: $t(2, 1), children: Ql.map((L) => {
                  const q = b.size === L, at = Math.round(bo[L] * 0.8);
                  return /* @__PURE__ */ M(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": q,
                      "aria-label": `지우개 ${wi[L]}`,
                      title: `지우개 ${wi[L]}`,
                      onClick: () => d({ size: L }),
                      className: `rounded-lg flex items-center justify-center ${tt} ${_}`,
                      style: { width: Zt, height: Zt, flex: "none", ...q ? ht : {} },
                      children: /* @__PURE__ */ M("span", { "aria-hidden": "true", style: { width: at, height: at, borderRadius: 999, border: "1.5px solid currentColor" } })
                    },
                    L
                  );
                }) }),
                K,
                Ct(
                  "손글씨만",
                  b.inkOnly,
                  () => d({ inkOnly: !b.inkOnly }),
                  "켜면 메모지·도형·이미지는 지우지 않고 손글씨만 지웁니다"
                ),
                Ct(
                  "획 전체",
                  b.wholeStroke,
                  () => d({ wholeStroke: !b.wholeStroke }),
                  "켜면 닿은 획을 통째로 지웁니다. 끄면 닿은 부분만 지웁니다"
                )
              ] }),
              t === "lasso" && /* @__PURE__ */ M("span", { className: "text-xs font-semibold", style: { whiteSpace: "nowrap", padding: F ? "2px 0" : "0 6px", flex: "none" }, children: "감싸서 선택" }),
              K,
              /* @__PURE__ */ M(
                "button",
                {
                  type: "button",
                  "aria-label": F ? "가로로 놓기" : "세로로 놓기",
                  title: F ? "필기 막대를 가로로" : "필기 막대를 세로로",
                  "data-canvas-strip-orientation-toggle": "true",
                  onClick: () => {
                    Y(null), R({ ...I, orientation: F ? "horizontal" : "vertical" });
                  },
                  className: `rounded-lg flex items-center justify-center ${tt} ${_}`,
                  style: { width: Zt, height: Zt, flex: "none" },
                  children: /* @__PURE__ */ M(oa, { className: "w-4 h-4", "aria-hidden": "true" })
                }
              )
            ]
          }
        ),
        Z && /* @__PURE__ */ B(
          "div",
          {
            "data-canvas-pen-color-wheel": Z === "wheel" ? "true" : void 0,
            "data-canvas-pen-settings": Z === "settings" ? "true" : void 0,
            ref: Z === "settings" ? St : void 0,
            tabIndex: Z === "settings" ? -1 : void 0,
            role: Z === "settings" ? "dialog" : void 0,
            "aria-label": Z === "settings" ? "펜 도구" : void 0,
            onKeyDown: Z === "settings" ? Xt : void 0,
            className: `border shadow-xl backdrop-blur-md ${T}`,
            style: {
              position: "absolute",
              // Below a horizontal strip; beside a vertical one, on the side with room.
              ...U ? { top: "100%", left: 0, right: 0, borderTop: 0, borderRadius: "0 0 22px 22px" } : F ? wt ? { top: 0, right: "calc(100% + 8px)" } : { top: 0, left: "calc(100% + 8px)" } : { top: "calc(100% + 8px)", left: "50%", transform: "translateX(-50%)" },
              padding: 10,
              display: "flex",
              flexDirection: U ? "row" : "column",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              ...U ? {} : { borderRadius: 16 }
            },
            children: [
              Z === "wheel" && r && /* @__PURE__ */ M(Ta, { value: V, onChange: r, onPickWhite: () => Y(null) }),
              Z === "settings" && /* @__PURE__ */ B(Ht, { children: [
                /* @__PURE__ */ B("div", { className: "flex flex-wrap items-center justify-center", style: { gap: 8 }, children: [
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
                      children: Mt && (Mt.filled ? /* @__PURE__ */ M("path", { d: Mt.d, fill: Mt.color, fillOpacity: Mt.opacity }) : /* @__PURE__ */ M("path", { d: Mt.d, fill: "none", stroke: Mt.color, strokeOpacity: Mt.opacity, strokeWidth: Mt.width, strokeLinecap: "round", strokeLinejoin: "round" }))
                    }
                  ),
                  /* @__PURE__ */ M("div", { role: "radiogroup", "aria-label": "획 스타일", style: { display: "flex", gap: 8 }, children: eu.map((L) => {
                    const q = L.key === i;
                    return /* @__PURE__ */ B("div", { style: { display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }, children: [
                      /* @__PURE__ */ M(
                        "button",
                        {
                          type: "button",
                          role: "radio",
                          "aria-checked": q,
                          "aria-label": L.label,
                          title: L.label,
                          "data-canvas-pen-kind": L.key,
                          onClick: () => s(L.key),
                          className: `rounded-full flex items-center justify-center ${tt} ${q ? "bg-blue-600 text-white" : _}`,
                          style: { width: 40, height: 40, flex: "none" },
                          children: /* @__PURE__ */ M(L.Icon, { className: "w-4 h-4", "aria-hidden": "true" })
                        }
                      ),
                      /* @__PURE__ */ M("span", { className: "text-xs", style: { lineHeight: 1, whiteSpace: "nowrap" }, children: L.label })
                    ] }, L.key);
                  }) })
                ] }),
                /* @__PURE__ */ B("div", { className: "flex flex-wrap justify-center", style: { gap: 6, maxWidth: U ? 340 : 220 }, children: [
                  u && Ct(
                    "멈추면 도형",
                    !!g,
                    () => u(!g),
                    "그리고 펜을 잠깐 멈추면 직선·원·사각형·삼각형으로 바꿉니다"
                  ),
                  Ct(
                    "개체 정렬",
                    a,
                    () => f(!a),
                    "개체 이동 시 주변 개체에 자동 정렬"
                  ),
                  p !== void 0 && w && Ct(
                    "빠른 필기 (실험)",
                    !!p,
                    () => w(!p),
                    "예측 점과 저지연 캔버스로 펜 지연을 줄입니다. 아이패드에서 비교해 보세요."
                  )
                ] }),
                /* @__PURE__ */ M(
                  "button",
                  {
                    type: "button",
                    "aria-label": "펜 도구 닫기",
                    onClick: ct,
                    className: `rounded-lg flex items-center justify-center ${tt} ${_}`,
                    style: { width: Zt, height: Zt },
                    children: /* @__PURE__ */ M(po, { className: "w-4 h-4", "aria-hidden": "true" })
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
const iu = {
  note: !0,
  card: !0,
  text: !0,
  rect: !0,
  ellipse: !0,
  triangle: !0,
  diamond: !0,
  hexagon: !0,
  star: !0
}, au = 80, Aa = 0.5;
function Mr(t) {
  return iu[t] === !0;
}
function xr(t) {
  return {
    minX: Math.min(t.x, t.x + t.w),
    minY: Math.min(t.y, t.y + t.h),
    maxX: Math.max(t.x, t.x + t.w),
    maxY: Math.max(t.y, t.y + t.h)
  };
}
function su(t, e) {
  const n = new Map(t.map((o) => [o.id, o])), r = [];
  for (const o of t) {
    if (o.type !== "arrow" || o.fromId !== e || typeof o.toId != "string" || o.toId === e) continue;
    const i = n.get(o.toId);
    i && Mr(i.type) && !r.includes(i) && r.push(i);
  }
  return r;
}
function cu(t, e) {
  const n = new Map(t.map((r) => [r.id, r]));
  for (const r of t) {
    if (r.type !== "arrow" || r.toId !== e || typeof r.fromId != "string" || r.fromId === e) continue;
    const o = n.get(r.fromId);
    if (o && Mr(o.type)) return o;
  }
  return null;
}
function Oa(t, e, n, r) {
  const o = t.filter((a) => a.type !== "arrow" && a.type !== "draw").map(xr);
  let i = e.y;
  for (let a = 0; a <= o.length; a++) {
    const s = o.find((f) => e.x < f.maxX && e.x + n.w > f.minX && i < f.maxY + r && i + n.h > f.minY - r);
    if (!s) break;
    i = s.maxY + r;
  }
  return { x: e.x, y: i };
}
function _a(t, e, n) {
  const r = xr(e), o = n ?? { w: r.maxX - r.minX, h: r.maxY - r.minY }, i = o.h * Aa, a = r.maxX + au, s = su(t, e.id).map(xr), f = s.length === 0 ? r.minY : Math.max(...s.map((m) => m.maxY)) + i;
  return Oa(t, { x: a, y: f }, o, i);
}
function lu(t, e) {
  const n = xr(e), r = { w: n.maxX - n.minX, h: n.maxY - n.minY }, o = cu(t, e.id);
  if (o) return { placement: _a(t, o, r), parent: o };
  const i = r.h * Aa;
  return { placement: Oa(t, { x: n.minX, y: n.maxY + i }, r, i), parent: null };
}
function ko(t, e, n) {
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
function Sr(t, e, n) {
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
function uu(t, e, n) {
  const r = ko(e, _a(t, e), n());
  return { additions: [r, Sr(e.id, r.id, n())], nodeId: r.id };
}
function du(t, e, n) {
  const { placement: r, parent: o } = lu(t, e), i = ko(e, r, n());
  return { additions: o ? [i, Sr(o.id, i.id, n())] : [i], nodeId: i.id };
}
function fu(t, e) {
  let n = "";
  for (const r of t) {
    if (n.length + r.length > e) break;
    n += r;
  }
  return n;
}
const hu = [2, 4, 6, 8], pu = {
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
function mu(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function Si(t) {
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
      return mu(t);
  }
}
const $i = [
  { mode: "left", Icon: oc, label: "왼쪽 맞춤" },
  { mode: "center", Icon: aa, label: "가운데 맞춤" },
  { mode: "right", Icon: ic, label: "오른쪽 맞춤" },
  { mode: "top", Icon: ji, label: "위쪽 맞춤" },
  { mode: "middle", Icon: Ri, label: "중간 맞춤" },
  { mode: "bottom", Icon: Ui, label: "아래쪽 맞춤" }
], xu = [
  { mode: "horizontal", Icon: ac, label: "가로 간격 같게" },
  { mode: "vertical", Icon: sc, label: "세로 간격 같게" }
];
function gu({
  selection: t,
  selectionActions: e,
  camera: n,
  canvasSize: r,
  isDarkMode: o,
  setActiveColor: i,
  patchSelected: a,
  onOpenInspector: s,
  onConvertInk: f,
  convertingInk: m,
  onSaveImage: c,
  savingImage: v,
  onCopyImage: l,
  addMindMapChild: y,
  addMindMapSibling: x,
  currentUserName: b
}) {
  var Re, ve, fn;
  const d = xt(null), [g, u] = gt({ width: 320, height: 44 });
  pe(() => {
    const N = d.current;
    if (!N) return;
    const it = () => {
      const ee = N.getBoundingClientRect(), Me = Math.max(1, Math.ceil(ee.width)), Le = Math.max(1, Math.ceil(ee.height));
      u((Ue) => Ue.width === Me && Ue.height === Le ? Ue : { width: Me, height: Le });
    };
    if (it(), typeof ResizeObserver > "u") return;
    const pt = new ResizeObserver(it);
    return pt.observe(N), () => pt.disconnect();
  }, [t]);
  const p = t.every((N) => !!N.locked), w = t.every((N) => N.type === "draw"), S = t.length === 1 ? t[0] : null, h = t.length > 1, C = t.filter((N) => !N.locked), Y = C.length >= 2, I = new Set(C.map((N) => N.groupId ?? N.id)).size >= 3, k = S !== null && pu[S.type] === !0, X = S !== null && !S.locked && Mr(S.type), $ = S !== null && !S.locked && S.type !== "draw" && S.type !== "arrow" ? S : null, E = t.every(Si), D = t.reduce(
    (N, it) => {
      const pt = Tt(it);
      return {
        minX: Math.min(N.minX, pt.minX),
        minY: Math.min(N.minY, pt.minY),
        maxX: Math.max(N.maxX, pt.maxX),
        maxY: Math.max(N.maxY, pt.maxY)
      };
    },
    Tt(t[0])
  ), F = {
    minX: (D.minX - n.x) * n.z,
    minY: (D.minY - n.y) * n.z,
    maxX: (D.maxX - n.x) * n.z,
    maxY: (D.maxY - n.y) * n.z
  }, R = !p && (h || (S == null ? void 0 : S.type) !== "arrow"), A = bl(F, r, g, { hasRotationHandle: R }), [vt, z] = gt(!1), [nt, st] = gt(!1), [St, ut] = gt(null), [wt, yt] = gt(""), [O, V] = gt(null), [G, Z] = gt(""), [U, W] = gt(""), [ct, Xt] = gt(null), Mt = t.map((N) => N.id).join("\0");
  pe(() => {
    z(!1), st(!1), ut(null), Z(""), W(""), yt(""), V(null), Xt(null);
  }, [Mt]);
  const T = (N) => {
    N === "link" && (yt(($ == null ? void 0 : $.link) ?? ""), V(null)), Xt(null), ut((it) => it === N ? null : N);
  }, _ = (N) => N.key === "Enter" && !N.nativeEvent.isComposing && N.keyCode !== 229, tt = () => {
    try {
      const N = Vo(wt);
      a({ link: N }), V(null), ut(null);
    } catch {
      V("http 또는 https 주소만 저장할 수 있어요.");
    }
  }, K = () => {
    const N = $ == null ? void 0 : $.link;
    if (!N) return;
    let it;
    try {
      it = Vo(N);
    } catch {
      V("열 수 없는 주소예요.");
      return;
    }
    window.open(it, "_blank", "noopener,noreferrer");
  }, $t = () => {
    const N = G.trim().normalize("NFC"), it = ($ == null ? void 0 : $.tags) ?? [];
    if (N) {
      if (N.length > ae.tagLength) {
        Xt(`태그는 ${ae.tagLength}자까지예요.`);
        return;
      }
      if (it.includes(N)) {
        Z("");
        return;
      }
      if (it.length >= ae.tags) {
        Xt(`태그는 ${ae.tags}개까지예요.`);
        return;
      }
      Xt(null), a({ tags: [...it, N] }), Z("");
    }
  }, ht = (N) => {
    const it = (($ == null ? void 0 : $.tags) ?? []).filter((pt) => pt !== N);
    a({ tags: it.length > 0 ? it : void 0 });
  }, Ct = () => {
    var it;
    const N = U.trim();
    if (N) {
      if (N.length > ae.commentLength) {
        Xt(`댓글은 ${ae.commentLength}자까지예요.`);
        return;
      }
      if ((((it = $ == null ? void 0 : $.comments) == null ? void 0 : it.length) ?? 0) >= ae.comments) {
        Xt(`댓글은 ${ae.comments}개까지예요. 오래된 댓글을 지운 뒤 다시 써 주세요.`);
        return;
      }
      Xt(null), a({
        comments: [...($ == null ? void 0 : $.comments) ?? [], {
          id: `c${Date.now().toString(36)}${Math.random().toString(36).slice(2, 9)}`,
          text: N,
          createdAt: (/* @__PURE__ */ new Date()).toISOString(),
          author: b ? fu(b, ae.commentAuthorLength) : void 0
        }]
      }), W("");
    }
  }, Nt = (N) => {
    const it = (($ == null ? void 0 : $.comments) ?? []).filter((pt) => pt.id !== N);
    a({ comments: it.length > 0 ? it : void 0 });
  }, L = (N) => {
    const it = new Date(N);
    if (Number.isNaN(it.getTime())) return N;
    const pt = String(it.getMonth() + 1).padStart(2, "0"), ee = String(it.getDate()).padStart(2, "0"), Me = String(it.getHours()).padStart(2, "0"), Le = String(it.getMinutes()).padStart(2, "0");
    return `${pt}.${ee} ${Me}:${Le}`;
  }, q = o ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100", at = (N, it, pt, ee = {}) => /* @__PURE__ */ M(
    "button",
    {
      type: "button",
      title: N,
      "aria-label": N,
      disabled: ee.disabled,
      onClick: it,
      className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${ee.active ? "bg-blue-600 text-white" : q}`,
      children: /* @__PURE__ */ M(pt, { className: "w-4 h-4" })
    },
    N
  ), bt = (N, it, pt, ee = !1, Me = !1) => /* @__PURE__ */ M(
    "button",
    {
      type: "button",
      title: it,
      "aria-label": it,
      disabled: Me,
      onClick: pt,
      className: `h-10 min-w-10 px-2 rounded-lg text-[11px] font-bold transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${ee ? "bg-blue-600 text-white" : q}`,
      children: N
    },
    `${it}-${N}`
  ), Ot = (N) => {
    i(N), a(w ? { color: N, strokeColor: void 0 } : { color: N, fillColor: void 0 }), z(!1);
  }, Ft = new Set(t.map((N) => (w ? N.strokeColor : N.fillColor) ? null : N.color ?? null)), xe = Ft.size === 1 ? [...Ft][0] : null, oe = w ? Xn(t[0]) : Cn(t[0]), Qt = S ? re(S) : 14, j = (S == null ? void 0 : S.type) === "arrow" ? S : null, rt = j ? j.arrowStart ?? "none" : "none", It = j ? j.arrowEnd ?? "arrow" : "arrow", Pt = (j == null ? void 0 : j.routing) ?? "straight", Bt = new Set(t.filter(Si).map((N) => N.strokeWidth)), le = Bt.size === 1 ? [...Bt][0] : void 0, ue = /* @__PURE__ */ B("div", { className: "relative", children: [
    /* @__PURE__ */ M(
      "button",
      {
        type: "button",
        title: "색상",
        "aria-label": "색상",
        disabled: p,
        onClick: () => z((N) => !N),
        className: `w-10 h-10 rounded-lg flex items-center justify-center disabled:opacity-30 ${q}`,
        children: /* @__PURE__ */ M(
          "span",
          {
            "aria-hidden": "true",
            className: "block w-5 h-5 rounded-full border",
            style: {
              background: oe,
              borderColor: o ? lt.slate600 : lt.slate300
            }
          }
        )
      }
    ),
    vt && !p && /* @__PURE__ */ M(
      "div",
      {
        "data-canvas-color-popover": !0,
        className: `absolute left-0 z-50 p-2 rounded-xl border shadow-xl ${o ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`,
        style: { top: A.placement === "above" ? "100%" : void 0, bottom: A.placement === "below" ? "100%" : void 0 },
        children: /* @__PURE__ */ B("div", { className: "canvas-color-presets", "aria-label": "기본 색상", style: { width: 180 }, children: [
          w && /* @__PURE__ */ M(
            "button",
            {
              type: "button",
              "aria-label": "흰색",
              "aria-pressed": t.every((N) => N.strokeColor === "#ffffff"),
              className: "canvas-color-preset",
              style: { background: "#ffffff", borderColor: "#94a3b8" },
              onClick: () => {
                a({ strokeColor: "#ffffff" }), z(!1);
              }
            }
          ),
          br.map((N) => {
            const it = xe === N;
            return /* @__PURE__ */ M(
              "button",
              {
                type: "button",
                title: Et[N].label,
                "aria-label": `색 ${Et[N].label}`,
                "aria-pressed": it,
                onClick: () => Ot(N),
                className: "canvas-color-preset",
                style: {
                  background: w ? Et[N].border : Et[N].bg,
                  borderColor: Et[N].border,
                  ...it ? so(Et[N].border, o) : {}
                }
              },
              N
            );
          })
        ] })
      }
    )
  ] }), At = Y && /* @__PURE__ */ B("div", { className: "relative", children: [
    /* @__PURE__ */ M(
      "button",
      {
        type: "button",
        title: "정렬",
        "aria-label": "정렬",
        onClick: () => st((N) => !N),
        className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${q}`,
        children: /* @__PURE__ */ M(aa, { className: "w-4 h-4" })
      }
    ),
    nt && /* @__PURE__ */ M(
      "div",
      {
        "data-canvas-align-popover": !0,
        className: `absolute left-0 z-50 p-2 rounded-xl border shadow-xl ${o ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`,
        style: { top: A.placement === "above" ? "100%" : void 0, bottom: A.placement === "below" ? "100%" : void 0 },
        children: /* @__PURE__ */ B("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: [
          /* @__PURE__ */ M("div", { style: { display: "flex", gap: 4 }, children: $i.slice(0, 3).map(({ mode: N, Icon: it, label: pt }) => /* @__PURE__ */ M(
            "button",
            {
              type: "button",
              title: pt,
              "aria-label": pt,
              onClick: () => {
                e.alignSelected(N), st(!1);
              },
              className: `w-8 h-8 rounded-md flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${q}`,
              children: /* @__PURE__ */ M(it, { className: "w-4 h-4" })
            },
            N
          )) }),
          /* @__PURE__ */ M("div", { style: { display: "flex", gap: 4 }, children: $i.slice(3).map(({ mode: N, Icon: it, label: pt }) => /* @__PURE__ */ M(
            "button",
            {
              type: "button",
              title: pt,
              "aria-label": pt,
              onClick: () => {
                e.alignSelected(N), st(!1);
              },
              className: `w-8 h-8 rounded-md flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${q}`,
              children: /* @__PURE__ */ M(it, { className: "w-4 h-4" })
            },
            N
          )) }),
          /* @__PURE__ */ M("div", { style: { display: "flex", gap: 4 }, children: xu.map(({ mode: N, Icon: it, label: pt }) => /* @__PURE__ */ M(
            "button",
            {
              type: "button",
              title: pt,
              "aria-label": pt,
              disabled: !I,
              onClick: () => {
                e.distributeSelected(N), st(!1);
              },
              className: `w-8 h-8 rounded-md flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${q}`,
              children: /* @__PURE__ */ M(it, { className: "w-4 h-4" })
            },
            N
          )) })
        ] })
      }
    )
  ] }), te = E && /* @__PURE__ */ M(Ht, { children: hu.map((N) => bt(
    String(N),
    `굵기 ${N}`,
    () => a({ strokeWidth: N }),
    le === N,
    p
  )) }), Gt = `absolute z-50 p-2 rounded-xl border shadow-xl ${o ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`, Vt = (N) => ({
    top: A.placement === "above" ? "100%" : void 0,
    bottom: A.placement === "below" ? "100%" : void 0,
    ...N === "right" ? { right: 0 } : { left: 0 }
  }), ge = (N) => {
    N.key === "Escape" && (N.stopPropagation(), ut(null));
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
  }, ke = {
    height: 28,
    padding: "0 10px",
    borderRadius: 6,
    border: `1px solid ${o ? "#334155" : "#e2e8f0"}`,
    background: o ? "#1e293b" : "#ffffff",
    color: o ? "#e2e8f0" : "#0f172a",
    fontSize: 12,
    fontWeight: 600,
    cursor: "pointer"
  }, un = $ && /* @__PURE__ */ B("div", { className: "relative", children: [
    at("링크", () => T("link"), cc),
    St === "link" && /* @__PURE__ */ B("div", { "data-canvas-link-popover": !0, role: "dialog", "aria-label": "링크", className: `${Gt} w-56`, style: Vt("left"), onKeyDown: ge, children: [
      /* @__PURE__ */ M(
        "input",
        {
          "data-canvas-link-input": !0,
          type: "url",
          autoFocus: !0,
          maxLength: ae.linkLength,
          value: wt,
          placeholder: "https://example.com",
          "aria-label": "링크 주소",
          onChange: (N) => yt(N.target.value),
          onKeyDown: (N) => {
            _(N) && tt();
          },
          style: je
        }
      ),
      O && /* @__PURE__ */ M("div", { role: "alert", className: "text-[11px] text-rose-500 mt-1", children: O }),
      /* @__PURE__ */ B("div", { className: "flex gap-1 mt-2", children: [
        /* @__PURE__ */ M("button", { "data-canvas-link-save": !0, type: "button", onClick: tt, style: ke, children: "저장" }),
        /* @__PURE__ */ M("button", { "data-canvas-link-open": !0, type: "button", disabled: !$.link, onClick: K, style: { ...ke, opacity: $.link ? 1 : 0.4 }, children: "열기" }),
        /* @__PURE__ */ M("button", { "data-canvas-link-delete": !0, type: "button", disabled: !$.link, onClick: () => {
          a({ link: void 0 }), ut(null);
        }, style: { ...ke, opacity: $.link ? 1 : 0.4 }, children: "삭제" })
      ] })
    ] })
  ] }), Te = $ && /* @__PURE__ */ B("div", { className: "relative", children: [
    at("태그", () => T("tags"), lc),
    St === "tags" && /* @__PURE__ */ B("div", { "data-canvas-tags-popover": !0, role: "dialog", "aria-label": "태그", className: `${Gt} w-56`, style: Vt("left"), onKeyDown: ge, children: [
      (((Re = $.tags) == null ? void 0 : Re.length) ?? 0) > 0 && /* @__PURE__ */ M("div", { className: "flex flex-wrap gap-1 mb-2", children: $.tags.map((N) => /* @__PURE__ */ B("span", { className: "flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px]", style: { background: o ? "#334155" : "#e2e8f0", color: o ? "#e2e8f0" : "#0f172a" }, children: [
        N,
        /* @__PURE__ */ M("button", { type: "button", "aria-label": `${N} 태그 삭제`, onClick: () => ht(N), className: "flex items-center justify-center", style: { cursor: "pointer" }, children: /* @__PURE__ */ M(po, { className: "w-3 h-3" }) })
      ] }, N)) }),
      /* @__PURE__ */ M(
        "input",
        {
          "data-canvas-tag-input": !0,
          type: "text",
          autoFocus: !0,
          maxLength: ae.tagLength,
          value: G,
          placeholder: "태그 입력 후 Enter",
          "aria-label": "태그 입력",
          onChange: (N) => Z(N.target.value),
          onKeyDown: (N) => {
            _(N) && $t();
          },
          style: je
        }
      ),
      ct && /* @__PURE__ */ M("div", { role: "status", className: "text-[11px] text-rose-500 mt-1", children: ct })
    ] })
  ] }), de = $ && /* @__PURE__ */ B("div", { className: "relative", children: [
    at("투표", () => T("votes"), uc),
    St === "votes" && /* @__PURE__ */ B("div", { "data-canvas-votes-popover": !0, role: "dialog", "aria-label": "투표", className: `${Gt} flex items-center gap-2`, style: Vt("right"), onKeyDown: ge, children: [
      /* @__PURE__ */ M("button", { "data-canvas-vote-minus": !0, type: "button", "aria-label": "투표 줄이기", onClick: () => {
        ($.votes ?? 0) > 0 && a({ votes: ($.votes ?? 0) - 1 });
      }, style: ke, children: /* @__PURE__ */ M(Gi, { className: "w-4 h-4" }) }),
      /* @__PURE__ */ M("span", { "data-canvas-votes-count": "true", role: "status", "aria-live": "polite", "aria-label": `투표 ${$.votes ?? 0}표`, className: "min-w-6 text-center text-sm font-bold tabular-nums", children: $.votes ?? 0 }),
      /* @__PURE__ */ M("button", { "data-canvas-vote-plus": !0, type: "button", "aria-label": "투표 늘리기", onClick: () => {
        ($.votes ?? 0) < ae.votes && a({ votes: ($.votes ?? 0) + 1 });
      }, style: ke, children: /* @__PURE__ */ M(Vi, { className: "w-4 h-4" }) })
    ] })
  ] }), dn = $ && /* @__PURE__ */ B("div", { className: "relative", children: [
    at("댓글", () => T("comments"), dc),
    St === "comments" && /* @__PURE__ */ B("div", { "data-canvas-comments-popover": !0, role: "dialog", "aria-label": "댓글", className: `${Gt} w-64`, style: Vt("right"), onKeyDown: ge, children: [
      /* @__PURE__ */ B("div", { className: "max-h-48 overflow-y-auto flex flex-col gap-2", children: [
        (((ve = $.comments) == null ? void 0 : ve.length) ?? 0) === 0 && /* @__PURE__ */ M("div", { className: "text-[11px] opacity-60", children: "아직 댓글이 없어요." }),
        (fn = $.comments) == null ? void 0 : fn.map((N) => /* @__PURE__ */ B("div", { "data-canvas-comment": "true", className: "rounded-lg p-2", style: { background: o ? "rgba(148,163,184,0.15)" : "#f1f5f9" }, children: [
          /* @__PURE__ */ B("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ M("span", { className: "text-[11px] font-bold", children: N.author || "익명" }),
            /* @__PURE__ */ M("span", { className: "text-[10px] opacity-60", children: L(N.createdAt) })
          ] }),
          /* @__PURE__ */ M("div", { className: "text-xs whitespace-pre-wrap break-words mt-0.5", children: N.text }),
          /* @__PURE__ */ M("button", { type: "button", "aria-label": `${N.author || "익명"} ${L(N.createdAt)} 댓글 삭제`, onClick: () => Nt(N.id), className: "text-[10px] underline opacity-60 hover:opacity-100 mt-1", style: { cursor: "pointer" }, children: "삭제" })
        ] }, N.id))
      ] }),
      /* @__PURE__ */ B("div", { className: "flex gap-1 mt-2", children: [
        /* @__PURE__ */ M(
          "input",
          {
            "data-canvas-comment-input": !0,
            type: "text",
            autoFocus: !0,
            maxLength: ae.commentLength,
            value: U,
            placeholder: "댓글 입력",
            "aria-label": "댓글 입력",
            onChange: (N) => W(N.target.value),
            onKeyDown: (N) => {
              _(N) && Ct();
            },
            style: je
          }
        ),
        /* @__PURE__ */ M("button", { "data-canvas-comment-submit": !0, type: "button", "aria-label": "댓글 등록", onClick: Ct, className: "shrink-0", style: ke, children: "등록" })
      ] }),
      ct && /* @__PURE__ */ M("div", { role: "status", className: "text-[11px] text-rose-500 mt-1", children: ct })
    ] })
  ] });
  return /* @__PURE__ */ M(
    "div",
    {
      ref: d,
      "data-canvas-floating-bar": !0,
      role: "toolbar",
      "aria-label": "선택 개체 도구",
      className: `absolute z-40 pointer-events-auto flex items-center gap-1 px-1 rounded-xl border shadow-xl backdrop-blur-sm ${o ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-200 text-slate-700"}`,
      style: { left: `max(${A.left}px, var(--canvas-selection-inset, 8px))`, top: A.top },
      onPointerDown: (N) => {
        N.stopPropagation();
        const it = N.target instanceof Element ? N.target : null;
        it != null && it.closest("input, select, textarea") || N.preventDefault();
      },
      onClick: (N) => N.stopPropagation(),
      children: p ? /* @__PURE__ */ B(Ht, { children: [
        at("잠금 해제", e.toggleLocked, Uo),
        ue,
        at("복제", () => {
        }, Qr, { disabled: !0 }),
        at("자세한 설정", () => {
        }, Go, { disabled: !0 })
      ] }) : /* @__PURE__ */ B(Ht, { children: [
        ue,
        At,
        k && /* @__PURE__ */ B(Ht, { children: [
          bt("−", "글씨 작게", () => a({ fontSize: Math.max(8, Qt - 2) })),
          /* @__PURE__ */ M("span", { className: "w-8 text-center text-xs font-semibold tabular-nums", children: Qt }),
          bt("＋", "글씨 크게", () => a({ fontSize: Math.min(96, Qt + 2) })),
          [
            ["left", qi, "왼쪽 정렬"],
            ["center", Zi, "가운데 정렬"],
            ["right", Ji, "오른쪽 정렬"]
          ].map(([N, it, pt]) => /* @__PURE__ */ M(
            "button",
            {
              type: "button",
              title: pt,
              "aria-label": pt,
              onClick: () => a({ textAlign: N }),
              className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${se(S) === N ? "bg-blue-600 text-white" : q}`,
              children: /* @__PURE__ */ M(it, { className: "w-4 h-4" })
            },
            N
          )),
          /* @__PURE__ */ M(La, { shape: S, patchSelected: a, btn: q })
        ] }),
        X && /* @__PURE__ */ B(Ht, { children: [
          at("하위 가지 추가 (Alt+→)", y, fc),
          at("같은 단계 추가 (Alt+↓)", x, hc)
        ] }),
        j && /* @__PURE__ */ B(Ht, { children: [
          bt("직선", "직선", () => a({ routing: "straight", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), Pt === "straight"),
          bt("곡선", "곡선", () => a({ routing: "curved", bend: j.bend || 60, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), Pt === "curved"),
          bt("꺾임", "꺾임", () => a({ routing: "orthogonal", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), Pt === "orthogonal"),
          bt(
            rt === "none" ? "○" : rt === "dot" ? "●" : "◀",
            "시작점 표식",
            () => a({ arrowStart: rt === "none" ? "arrow" : rt === "arrow" ? "dot" : "none" }),
            rt !== "none"
          ),
          bt(
            It === "none" ? "○" : It === "dot" ? "●" : "▶",
            "끝점 표식",
            () => a({ arrowEnd: It === "arrow" ? "dot" : It === "dot" ? "none" : "arrow" }),
            It !== "none"
          )
        ] }),
        te,
        $ && /* @__PURE__ */ B(Ht, { children: [
          un,
          Te,
          de,
          dn
        ] }),
        f && t.length > 0 && t.every((N) => N.type === "draw") && at(m ? "글자로 변환 중…" : "글자로 변환", f, pc, { disabled: m }),
        at(p ? "잠금 해제" : "잠금", e.toggleLocked, p ? Uo : ta),
        at("복제", e.duplicateSelected, Qr),
        c && at(v ? "이미지 만드는 중…" : "이미지로 저장", c, mc, { disabled: v }),
        l && at("이미지로 복사", l, xc),
        at("앞으로", () => e.reorderSelected("forward"), na),
        at("뒤로", () => e.reorderSelected("backward"), ra),
        h && at("그룹", e.group, Qi),
        /* @__PURE__ */ M(
          "button",
          {
            type: "button",
            title: "삭제",
            "aria-label": "삭제",
            "data-canvas-floating-delete": "true",
            onClick: e.deleteSelected,
            className: "w-10 h-10 rounded-lg flex items-center justify-center transition-colors text-rose-500 hover:bg-rose-500/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600",
            children: /* @__PURE__ */ M(ea, { className: "w-4 h-4" })
          }
        ),
        at("자세한 설정", s, Go)
      ] })
    }
  );
}
function vu({ isDarkMode: t, onExit: e }) {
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
        /* @__PURE__ */ M(gc, { "aria-hidden": "true", className: "h-4 w-4" }),
        /* @__PURE__ */ M("span", { children: "펜 모드 종료" })
      ]
    }
  );
}
function jr(t) {
  const e = t.closest("[data-canvas-board-id]");
  return (e == null ? void 0 : e.getAttribute("data-canvas-pen-mode")) === "true" || ["draw", "highlighter", "eraser"].includes((e == null ? void 0 : e.getAttribute("data-canvas-active-tool")) ?? "");
}
function yu({ category: t, onCommit: e }) {
  const [n, r] = gt(!1), o = xt(null);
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
        i.pointerType === "pen" || jr(i.currentTarget) || i.stopPropagation();
      },
      onDoubleClick: (i) => i.stopPropagation(),
      onClick: (i) => {
        n || jr(i.currentTarget) || r(!0);
      },
      onBlur: (i) => {
        if (!n) return;
        const a = (i.currentTarget.textContent || "").replace(/^\[\s*|\s*\]$/g, "").trim();
        e(a.toUpperCase() || "ENTITY"), r(!1);
      },
      onKeyDown: (i) => {
        !n && (i.key === "Enter" || i.key === " ") ? (i.preventDefault(), i.stopPropagation(), jr(i.currentTarget) || r(!0)) : n && i.key === "Enter" && (i.preventDefault(), i.stopPropagation(), i.currentTarget.blur());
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
function bu({
  camera: t,
  editingId: e,
  isDarkMode: n,
  editorRef: r,
  commitEditorHtml: o,
  onEditorKeyDown: i,
  setShapes: a,
  onDirty: s,
  renderDiagram: f
}) {
  const m = "canvas-rich-text w-full h-full outline-none whitespace-pre-wrap break-words overflow-hidden", c = (l, y) => /* @__PURE__ */ M(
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
      className: `${m} ${l}`,
      style: y
    },
    "canvas-editor"
  );
  return { renderEditor: c, renderShapeBody: (l) => {
    const y = Et[l.color ?? "blue"], x = e === l.id, b = Bn(l);
    if (l.type === "frame") {
      const h = l.strokeWidth ?? 2;
      return /* @__PURE__ */ M(
        "div",
        {
          "data-canvas-stroke-width": h,
          className: "w-full h-full rounded",
          style: { border: `${h / t.z}px solid ${n ? lt.slate600 : lt.slate400}` },
          children: /* @__PURE__ */ M(
            "div",
            {
              "data-canvas-frame-label": l.id,
              className: "absolute font-semibold",
              style: {
                top: -22 / t.z,
                left: 0,
                fontSize: 13 / t.z,
                color: n ? lt.slate400 : lt.muted
              },
              children: x ? c("", { fontSize: 13 / t.z }) : Yn(l) || "프레임"
            }
          )
        }
      );
    }
    if (l.type === "note") {
      const h = Ea(l);
      return /* @__PURE__ */ M(
        "div",
        {
          className: "w-full h-full flex items-center p-3",
          style: {
            background: Cn(l),
            color: y.text,
            borderRadius: 2,
            boxShadow: `0 ${3 / t.z}px ${10 / t.z}px rgba(15,23,42,0.18)`
          },
          children: x ? c("font-medium", { color: Ee(l), fontSize: h, fontFamily: Jt(l), textAlign: se(l) }) : b ? /* @__PURE__ */ M("div", { "data-canvas-text-view": !0, className: "canvas-rich-text w-full font-medium whitespace-pre-wrap break-words overflow-hidden", style: { maxHeight: "100%", color: Ee(l), fontSize: h, fontFamily: Jt(l), textAlign: se(l) }, dangerouslySetInnerHTML: { __html: b } }, "canvas-view") : /* @__PURE__ */ M("div", { "data-canvas-text-view": !0, className: "canvas-rich-text w-full font-medium whitespace-pre-wrap break-words overflow-hidden", style: { color: Ee(l), fontSize: h, fontFamily: Jt(l), textAlign: se(l) }, children: /* @__PURE__ */ M("span", { className: "opacity-40", children: "메모 입력..." }) }, "canvas-view")
        }
      );
    }
    if (l.type === "card") {
      const h = l.cardStyle === "glass";
      return wo(l) && f && !x ? /* @__PURE__ */ M("div", { className: "w-full h-full overflow-hidden rounded-2xl", "data-canvas-diagram": !0, children: f(l) }) : /* @__PURE__ */ B(
        "div",
        {
          className: "w-full h-full flex flex-col p-4 rounded-2xl text-white overflow-hidden",
          style: {
            background: h ? lt.glassFill : l.fillColor ?? lt.slateCard,
            backdropFilter: h ? "blur(12px)" : void 0,
            WebkitBackdropFilter: h ? "blur(12px)" : void 0,
            border: `1px solid ${h ? lt.glassBorder : lt.darkBorder}`,
            boxShadow: h ? lt.glassShadow : lt.cardShadow
          },
          children: [
            /* @__PURE__ */ M(
              yu,
              {
                category: l.category,
                onCommit: (C) => {
                  a((Y) => Y.map((I) => I.id === l.id ? { ...I, category: C } : I)), s();
                }
              }
            ),
            x ? c("flex-1 font-medium", { color: l.textColor ?? lt.white, fontSize: re(l), fontFamily: Jt(l), textAlign: se(l) }) : /* @__PURE__ */ M("div", { "data-canvas-text-view": !0, className: "canvas-rich-text flex-1 font-medium break-words overflow-hidden", style: { color: l.textColor ?? lt.white, fontSize: re(l), fontFamily: Jt(l), textAlign: se(l) }, dangerouslySetInnerHTML: { __html: b } }, "canvas-view"),
            /* @__PURE__ */ B("div", { className: "text-[11px] text-slate-300 border-t border-white/10 pt-2 mt-1", children: [
              "• Type: ",
              l.category || "Entity"
            ] })
          ]
        }
      );
    }
    if (l.type === "text") {
      const h = n ? "text-slate-100" : "text-slate-900", C = {
        className: `canvas-rich-text w-full h-full font-medium whitespace-pre-wrap break-words ${h}`,
        style: {
          color: l.textColor,
          fontSize: re(l),
          fontFamily: Jt(l),
          textAlign: se(l),
          alignContent: l.verticalAlign === "bottom" ? "safe end" : l.verticalAlign === "middle" ? "safe center" : "start"
        }
      };
      return x ? c(`font-medium ${h}`, C.style) : b ? /* @__PURE__ */ M(
        "div",
        {
          "data-canvas-text-view": !0,
          ...C,
          dangerouslySetInnerHTML: { __html: b }
        },
        "canvas-view"
      ) : /* @__PURE__ */ M("div", { "data-canvas-text-view": !0, ...C, children: /* @__PURE__ */ M("span", { className: "opacity-40", children: "텍스트 입력..." }) }, "canvas-view");
    }
    if (l.type === "image") {
      const h = io(l.src);
      return h ? /* @__PURE__ */ M(
        "img",
        {
          src: h,
          alt: l.fileName || "캔버스 이미지",
          className: "w-full h-full object-contain pointer-events-none rounded-lg",
          draggable: !1
        }
      ) : null;
    }
    const d = Cn(l), g = va(l), u = Ee(l);
    if (l.type === "triangle" || l.type === "diamond" || l.type === "hexagon" || l.type === "star") {
      const h = l.strokeWidth ?? 2;
      return /* @__PURE__ */ B("div", { className: "relative w-full h-full", children: [
        /* @__PURE__ */ M("svg", { className: "absolute inset-0 w-full h-full pointer-events-none", viewBox: `0 0 ${l.w} ${l.h}`, preserveAspectRatio: "none", children: /* @__PURE__ */ M("polygon", { "data-canvas-stroke-width": h, points: ya(l.type, l.w, l.h), fill: d, stroke: g, strokeWidth: h / t.z, strokeLinejoin: "round" }) }),
        /* @__PURE__ */ M("div", { className: "absolute inset-0 flex items-center justify-center p-3", style: { color: u }, children: x ? c("font-medium", { color: u, fontSize: re(l), fontFamily: Jt(l), textAlign: se(l) }) : /* @__PURE__ */ M("div", { "data-canvas-text-view": !0, className: "canvas-rich-text font-medium whitespace-pre-wrap break-words overflow-hidden", style: { fontSize: re(l), fontFamily: Jt(l), textAlign: se(l) }, dangerouslySetInnerHTML: { __html: b } }, "canvas-view") })
      ] });
    }
    const w = io(l.src), S = l.type === "rect" || l.type === "ellipse" ? l.strokeWidth ?? 2 : 2;
    return /* @__PURE__ */ M(
      "div",
      {
        "data-canvas-stroke-width": S,
        className: `w-full h-full flex items-center justify-center p-3 ${l.type === "ellipse" ? "rounded-full" : "rounded-xl"}`,
        style: { background: d, border: `${S / t.z}px solid ${g}`, color: u },
        children: x ? c("font-medium", { color: u, fontSize: re(l), fontFamily: Jt(l), textAlign: se(l) }) : /* @__PURE__ */ B("div", { "data-canvas-text-view": !0, className: "canvas-rich-text font-medium whitespace-pre-wrap break-words overflow-hidden", style: { fontSize: re(l), fontFamily: Jt(l), textAlign: se(l) }, children: [
          /* @__PURE__ */ M("div", { dangerouslySetInnerHTML: { __html: b } }),
          w && /* @__PURE__ */ M(
            "a",
            {
              href: w,
              target: "_blank",
              rel: "noreferrer",
              onPointerDown: (h) => h.stopPropagation(),
              className: "block mt-1 text-[11px] underline opacity-70",
              children: "파일 열기"
            }
          )
        ] }, "canvas-view")
      }
    );
  } };
}
function wu({
  containerRef: t,
  shapesRef: e,
  shapes: n,
  camera: r,
  selected: o,
  editingId: i,
  boardIdentity: a
}) {
  const [s, f] = gt({ width: 0, height: 0 });
  Wt(() => {
    const x = t.current;
    if (!x) return;
    let b = -1, d = -1;
    const g = (p = x.clientWidth, w = x.clientHeight) => {
      p === b && w === d || (b = p, d = w, f({ width: p, height: w }));
    };
    if (g(), typeof ResizeObserver < "u") {
      const p = new ResizeObserver((w) => {
        var h;
        const S = (h = w[0]) == null ? void 0 : h.contentRect;
        g((S == null ? void 0 : S.width) ?? x.clientWidth, (S == null ? void 0 : S.height) ?? x.clientHeight);
      });
      return p.observe(x), () => p.disconnect();
    }
    const u = () => g();
    return window.addEventListener("resize", u), () => window.removeEventListener("resize", u);
  }, [a, t]);
  const m = ze(() => new Map(n.map((x) => [x.id, x])), [n]), c = n, v = ze(() => {
    if (!t.current || s.width <= 0 || s.height <= 0) return null;
    const x = 200 / r.z;
    return {
      minX: r.x - x,
      minY: r.y - x,
      maxX: r.x + s.width / r.z + x,
      maxY: r.y + s.height / r.z + x
    };
  }, [r, t, s]), l = Dt((x) => {
    if (!v) return !1;
    if (x.id === i || o.has(x.id)) return !0;
    if (x.type === "arrow") {
      const d = we(x, m, e.current), u = (d.routing === "orthogonal" ? d.pathPoints : null) ?? [d.start, d.end], p = Math.min(...u.map((C) => C.x)), w = Math.max(...u.map((C) => C.x)), S = Math.min(...u.map((C) => C.y)), h = Math.max(...u.map((C) => C.y));
      return w >= v.minX && p <= v.maxX && h >= v.minY && S <= v.maxY;
    }
    const b = Tt(x);
    return b.maxX >= v.minX && b.minX <= v.maxX && b.maxY >= v.minY && b.minY <= v.maxY;
  }, [i, o, m, e, v]), y = ze(
    () => c.filter(l),
    [l, c]
  );
  return { shapeById: m, visiblePaintOrder: y };
}
function ku({
  editorRef: t,
  editingId: e,
  setShapes: n,
  setAnnouncement: r,
  onDirty: o,
  patchSelected: i
}) {
  const a = Dt(() => {
    const y = t.current;
    if (!y || !e) return;
    let x;
    try {
      x = yr(y.innerHTML);
    } catch {
      r("입력 내용이 너무 깊거나 깁니다. 일부 내용을 줄인 뒤 다시 시도해 주세요.");
      return;
    }
    const b = y.scrollHeight;
    n((d) => d.map((g) => {
      if (g.id !== e) return g;
      const u = wo(g) ? { ...g, text: Yn({ ...g, html: x, text: void 0 }), html: void 0 } : { ...g, html: x, text: void 0 };
      if (g.type === "text") {
        if (g.manualSize && x === Bn(g)) return u;
        if (g.manualSize && g.verticalAlign) return { ...u, h: Math.max(g.h, b) };
        const S = Ll(y, g);
        return { ...u, html: x === "<br>" ? "" : x, manualSize: void 0, ...S };
      }
      if (g.type === "arrow") return u;
      const p = g.type === "note" ? 32 : g.type === "card" ? 96 : (
        // category header + type footer
        (g.type === "frame", 24)
      );
      if (g.type === "note" && Ea(u) > Pa) return u;
      const w = Math.max(g.h, b + p);
      return { ...u, h: w };
    })), o();
  }, [e, o]), s = (y) => {
    var x;
    (x = t.current) == null || x.focus(), document.execCommand("styleWithCSS", !1, "false"), document.execCommand(y), a();
  }, f = () => {
    var d;
    const y = (d = window.getSelection()) == null ? void 0 : d.anchorNode, x = y instanceof Element ? y : y == null ? void 0 : y.parentElement, b = x == null ? void 0 : x.closest("ul, ol");
    return b instanceof HTMLElement ? b : null;
  }, m = (y, x, b) => {
    const d = document.createElement(x);
    for (; y.firstChild; ) d.append(y.firstChild);
    return y.replaceWith(d), d;
  }, c = (y) => {
    const x = t.current;
    if (!x) return;
    x.focus();
    const b = f();
    if (y === "number")
      if ((b == null ? void 0 : b.tagName) === "OL")
        b.removeAttribute("data-list-style");
      else if ((b == null ? void 0 : b.tagName) === "UL")
        m(b, "ol");
      else {
        document.execCommand("insertOrderedList");
        const d = f();
        d == null || d.removeAttribute("data-list-style");
      }
    else if ((b == null ? void 0 : b.tagName) === "UL") {
      const d = b.dataset.listStyle;
      y === d ? document.execCommand("insertUnorderedList") : b.dataset.listStyle = y;
    } else {
      (b == null ? void 0 : b.tagName) === "OL" && document.execCommand("insertOrderedList"), document.execCommand("insertUnorderedList");
      const d = f();
      d && (d.dataset.listStyle = y);
    }
    a();
  };
  return { commitEditorHtml: a, applyFormat: s, applyList: c, onEditorKeyDown: (y) => {
    if (y.key === "Tab") {
      y.preventDefault(), document.execCommand(y.shiftKey ? "outdent" : "indent"), a();
      return;
    }
    if (y.key === " ") {
      const x = window.getSelection();
      if (x && x.isCollapsed && x.anchorNode) {
        const b = x.anchorNode, d = b.textContent || "", g = x.anchorOffset, u = d.slice(0, g).trim();
        if (!f()) {
          if (u === "-" || u === "–") {
            y.preventDefault(), b.textContent = d.slice(g), c("dash");
            return;
          }
          if (u === "*") {
            y.preventDefault(), b.textContent = d.slice(g), c("bullet");
            return;
          }
          if (u === "1.") {
            y.preventDefault(), b.textContent = d.slice(g), c("number");
            return;
          }
        }
      }
    }
  }, applyCustomFontFamily: (y) => {
    const x = za(y);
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
const Ci = "chois_canvas_ink_style", Ii = "chois_canvas_object_snap", Xi = "chois_canvas_show_grid", Yi = "chois_canvas_show_minimap", Wa = "chois_canvas_eraser", zi = "chois_canvas_hold_to_shape", Ni = "chois_canvas_fast_pen_input";
function Mu() {
  try {
    const t = on(Wa);
    if (!t) return bn;
    const e = JSON.parse(t);
    return {
      size: e.size === "small" || e.size === "large" || e.size === "medium" ? e.size : bn.size,
      inkOnly: typeof e.inkOnly == "boolean" ? e.inkOnly : bn.inkOnly,
      wholeStroke: typeof e.wholeStroke == "boolean" ? e.wholeStroke : bn.wholeStroke
    };
  } catch {
    return bn;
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
function Su(t) {
  const [e, n] = gt(() => on(Ci) === "smoothed" ? "smoothed" : "raw"), [r, o] = gt(() => on(Ii) !== "false"), [i, a] = gt(() => on(Xi) !== "false"), [s, f] = gt(() => on(Yi) !== "false"), m = t.drawInkStyle ?? e, c = t.objectSnapEnabled ?? r, v = t.showGrid ?? i, l = t.showMinimap ?? s;
  Wt(() => tn(Ci, m), [m]), Wt(() => tn(Ii, String(c)), [c]), Wt(() => tn(Xi, String(v)), [v]), Wt(() => tn(Yi, String(l)), [l]);
  const [y, x] = gt(() => on(zi) !== "false");
  Wt(() => tn(zi, String(y)), [y]);
  const [b, d] = gt(() => on(Ni) === "true"), g = t.fastPenInput ?? b;
  Wt(() => tn(Ni, String(g)), [g]);
  const [u, p] = gt(Mu);
  return Wt(() => tn(Wa, JSON.stringify(u)), [u]), {
    drawInkStyle: m,
    objectSnapEnabled: c,
    showGrid: v,
    minimapEnabled: l,
    eraserSettings: u,
    holdToShape: y,
    fastPenInput: g,
    selectInkStyle: (k) => {
      var X;
      t.drawInkStyle === void 0 && n(k), (X = t.onDrawInkStyleChange) == null || X.call(t, k);
    },
    selectObjectSnap: (k) => {
      var X;
      t.objectSnapEnabled === void 0 && o(k), (X = t.onObjectSnapEnabledChange) == null || X.call(t, k);
    },
    selectShowGrid: (k) => {
      var X;
      t.showGrid === void 0 && a(k), (X = t.onShowGridChange) == null || X.call(t, k);
    },
    selectMinimap: (k) => {
      var X;
      t.showMinimap === void 0 && f(k), (X = t.onShowMinimapChange) == null || X.call(t, k);
    },
    selectEraserSettings: (k) => p((X) => ({ ...X, ...k })),
    selectHoldToShape: x,
    selectFastPenInput: (k) => {
      var X;
      t.fastPenInput === void 0 && d(k), (X = t.onFastPenInputChange) == null || X.call(t, k);
    }
  };
}
const Ka = "chois_canvas_pen_memory", $u = [2, 4, 6, 8], Cu = /^#[0-9a-f]{6}$/i, Rr = {
  pen: { color: "ink", strokeWidth: 4 },
  highlighter: { color: "yellow", strokeWidth: 4 }
};
function Pi(t, e) {
  if (typeof t != "object" || t === null) return e;
  const n = t, r = typeof n.color == "string" && br.includes(n.color) ? n.color : e.color, o = $u.includes(n.strokeWidth) ? n.strokeWidth : e.strokeWidth, i = typeof n.customColor == "string" && Cu.test(n.customColor) ? n.customColor : void 0;
  return i ? { color: r, customColor: i, strokeWidth: o } : { color: r, strokeWidth: o };
}
function Iu(t) {
  const e = t ? {
    pen: { ...Rr.pen, strokeWidth: t },
    highlighter: { ...Rr.highlighter, strokeWidth: t }
  } : Rr;
  try {
    if (typeof window > "u") return e;
    const n = window.localStorage.getItem(Ka);
    if (!n) return e;
    const r = JSON.parse(n);
    return { pen: Pi(r.pen, e.pen), highlighter: Pi(r.highlighter, e.highlighter) };
  } catch {
    return e;
  }
}
function Xu(t) {
  try {
    typeof window < "u" && window.localStorage.setItem(Ka, JSON.stringify(t));
  } catch {
  }
}
function Hd(t, e) {
  const n = new Map(t.map((a) => [a.id, a])), r = [], o = /* @__PURE__ */ new Set();
  for (const a of e) {
    o.add(a.id);
    const s = n.get(a.id);
    s !== a && (s && JSON.stringify(s) === JSON.stringify(a) || r.push(a));
  }
  const i = t.filter((a) => !o.has(a.id)).map((a) => a.id);
  return { upserts: r, removes: i };
}
function Yu(t) {
  return t.upserts.length === 0 && t.removes.length === 0;
}
function ur(t, e) {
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
function zu(t, e) {
  const n = new Set(e);
  if (n.size === 0) return [];
  for (const r of t)
    n.has(r.id) || (r.parentId && n.has(r.parentId) || r.type === "arrow" && (r.fromId && n.has(r.fromId) || r.toId && n.has(r.toId))) && n.add(r.id);
  return [...n];
}
function Nu(t, e) {
  if (t === e) return !0;
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n += 1) if (t[n] !== e[n]) return !1;
  return !0;
}
function Ei(t, e, n, r) {
  const o = t.map((f) => ur(f, e)), i = r === "undo" ? [...o].reverse() : o, a = [];
  let s = n;
  for (const f of i)
    Nu(f, s) || (a.push(f), s = f);
  return r === "undo" ? a.reverse() : a;
}
const Ti = 2e3;
function Pu({
  boardIdentity: t,
  tool: e,
  activeColor: n,
  defaultActiveColor: r,
  onActiveColorChange: o,
  controlledShapes: i,
  onShapesChange: a,
  onDirty: s,
  defaultDrawStrokeWidth: f
}) {
  const m = xt(null), c = xt(null), [v, l] = gt([]), y = i !== void 0 && a !== void 0, x = xt(/* @__PURE__ */ new WeakMap()), b = ze(() => {
    const Q = x.current;
    return (y ? i ?? [] : v).map((dt) => {
      let mt = Q.get(dt);
      return mt === void 0 && (mt = sn(dt), Q.set(dt, mt)), mt;
    }).filter((dt) => dt !== null);
  }, [y, i, v]), d = xt(a);
  d.current = a;
  const g = Dt((Q) => {
    const dt = d.current;
    if (!dt) {
      l(Q);
      return;
    }
    dt(typeof Q == "function" ? Q : () => Q);
  }, []), [u, p] = gt({ x: -400, y: -300, z: 1 }), [w, S] = gt(/* @__PURE__ */ new Set()), [h, C] = gt(null), [Y, I] = gt({ kind: "none" }), [k, X] = gt(!1), [$, E] = gt([]), [D, F] = gt(""), [R, A] = gt(!1), [vt, z] = gt(null), [nt, st] = gt(!1), [St, ut] = gt(n ?? r ?? "blue"), wt = n ?? St, yt = xt(o);
  yt.current = o;
  const O = Dt((Q) => {
    ut((dt) => {
      var et;
      const mt = typeof Q == "function" ? Q(dt) : Q;
      return (et = yt.current) == null || et.call(yt, mt), mt;
    });
  }, []), [V, G] = gt(cr), Z = xt(wt);
  Z.current = wt;
  const U = xt([]), W = xt([]), ct = xt(null), Xt = xt(/* @__PURE__ */ new Map()), Mt = xt(null), T = xt(null), _ = xt([]), tt = xt(/* @__PURE__ */ new Set()), K = xt(b), $t = xt(u), ht = xt(e), Ct = xt(w), Nt = xt(h), L = xt(!1);
  K.current = b, $t.current = u, ht.current = e, Ct.current = w, Nt.current = h;
  const q = Dt((Q) => {
    var dt;
    L.current = Q, Q && typeof window < "u" && ((dt = window.getSelection()) == null || dt.removeAllRanges()), st(Q);
  }, []);
  pe(() => {
    e === "text" && L.current && q(!1);
  }, [e, q]);
  const [at] = gt(() => Iu(f)), [bt, Ot] = gt(at.pen.color), [Ft, xe] = gt(at.highlighter.color), oe = e === "highlighter" ? Ft : bt, Qt = xt(oe);
  Qt.current = oe;
  const [j, rt] = gt(at.pen.customColor), [It, Pt] = gt(at.highlighter.customColor), [Bt, le] = gt(at.pen.strokeWidth), [ue, At] = gt(at.highlighter.strokeWidth), te = e === "highlighter" ? ue : Bt, Gt = Dt((Q) => {
    ht.current === "highlighter" ? At(Q) : le(Q);
  }, []);
  Wt(() => {
    Xu({
      pen: { color: bt, ...j ? { customColor: j } : {}, strokeWidth: Bt },
      highlighter: {
        color: Ft,
        ...It ? { customColor: It } : {},
        strokeWidth: ue
      }
    });
  }, [bt, j, Bt, Ft, It, ue]);
  const Vt = e === "highlighter" ? It : j, ge = xt(Vt);
  ge.current = Vt;
  const je = Dt((Q) => {
    ht.current === "highlighter" ? (xe(Q), Pt(void 0)) : (Ot(Q), rt(void 0));
  }, []), ke = Dt((Q) => {
    ht.current === "highlighter" ? Pt(Q) : rt(Q);
  }, []), un = xt({ kind: "none" }), Te = Dt((Q) => {
    un.current = Q, I(Q);
  }, []), de = Dt((Q) => {
    Ct.current = Q, S(Q);
  }, []);
  pe(() => {
    var dt;
    const Q = /* @__PURE__ */ new Set();
    Ct.current = Q, Nt.current = null, Xt.current.clear(), U.current = [], W.current = [], ct.current = null, T.current = null, _.current = [], tt.current.clear(), L.current = !1, Te({ kind: "none" }), S(Q), C(null), X(!1), E([]), z(null), st(!1), F(""), (dt = m.current) == null || dt.focus();
  }, [Te, t]), Wt(() => {
    let Q = !1;
    const dt = () => {
      const et = Xl();
      Q || G(et);
    };
    if (dt(), typeof document > "u" || !("fonts" in document)) return;
    const mt = () => dt();
    return document.fonts.addEventListener("loadingdone", mt), () => {
      Q = !0, document.fonts.removeEventListener("loadingdone", mt);
    };
  }, [t]);
  const Re = (h ? b.find((Q) => Q.id === h) : void 0) !== void 0;
  pe(() => {
    if (!h || !Re) return;
    const Q = () => {
      const mt = c.current, et = K.current.find((ye) => ye.id === h);
      if (!mt || !et || (mt.dataset.seeded !== h && (mt.innerHTML = Bn(et), mt.dataset.seeded = h), document.activeElement === mt)) return;
      mt.focus();
      const jt = document.createRange();
      jt.selectNodeContents(mt), jt.collapse(!1);
      const ne = window.getSelection();
      ne == null || ne.removeAllRanges(), ne == null || ne.addRange(jt);
    };
    Q();
    const dt = requestAnimationFrame(Q);
    return () => cancelAnimationFrame(dt);
  }, [h, Re]);
  const ve = Dt((Q) => {
    g((dt) => {
      const mt = typeof Q == "function" ? Q(dt) : Q;
      return U.current.push(dt), U.current.length > 100 && U.current.shift(), W.current = [], mt;
    }), s();
  }, [s]), fn = Dt((Q) => {
    if (Q.length === 0) return;
    let dt = K.current;
    for (const mt of Q)
      U.current.push(dt), dt = [...dt, mt];
    U.current.length > 100 && U.current.splice(0, U.current.length - 100), W.current = [], g((mt) => [...mt, ...Q]), s();
  }, [s, g]), N = Dt((Q) => {
    const dt = new Set(K.current.filter((mt) => !mt.locked && Q.has(mt.id)).map((mt) => mt.id));
    return dt.size === 0 ? !1 : (ve((mt) => mt.filter((et) => dt.has(et.id) || et.parentId && dt.has(et.parentId) ? !1 : et.type !== "arrow" ? !0 : !(et.fromId && dt.has(et.fromId)) && !(et.toId && dt.has(et.toId)))), de(/* @__PURE__ */ new Set()), F(`${dt.size}개 삭제됨`), !0);
  }, [ve, de]), it = Dt(() => {
    ct.current = K.current;
  }, []), pt = Dt(() => {
    const Q = ct.current;
    ct.current = null, !(!Q || Q === K.current) && (U.current.push(Q), U.current.length > 100 && U.current.shift(), W.current = [], s());
  }, [s]), ee = Dt(() => {
    const Q = ct.current;
    ct.current = null, !(!Q || Q === K.current) && (K.current = Q, g(Q));
  }, [g]), Me = Dt((Q) => {
    const dt = [], mt = [], et = (zt) => ({ applied: zt, skipped: dt, rejected: mt });
    if (!Q || typeof Q != "object") return et(0);
    const jt = Q, ne = Array.isArray(jt.upserts) ? jt.upserts.slice(0, Ti) : [], ye = Array.isArray(jt.removes) ? jt.removes.slice(0, Ti) : [], Ge = Nt.current, zn = K.current, Rn = new Map(zn.map((zt) => [zt.id, zt])), Ve = /* @__PURE__ */ new Map();
    for (const zt of ne) {
      const Rt = sn(zt);
      if (!Rt) {
        const mn = zt && typeof zt == "object" ? zt.id : void 0;
        typeof mn == "string" && mt.push(mn);
        continue;
      }
      if (Rt.id === Ge) {
        dt.push(Rt.id);
        continue;
      }
      const pn = Rn.get(Rt.id);
      pn && JSON.stringify(pn) === JSON.stringify(Rt) || Ve.set(Rt.id, Rt);
    }
    const qe = /* @__PURE__ */ new Set();
    for (const zt of ye)
      if (typeof zt == "string") {
        if (zt === Ge) {
          dt.push(zt);
          continue;
        }
        qe.add(zt);
      }
    const Nn = zu(zn, [...qe]).filter((zt) => zt !== Ge), Pn = new Set(Nn);
    for (const zt of Pn) Ve.delete(zt);
    const Se = { upserts: [...Ve.values()], removes: Nn };
    if (Yu(Se)) return et(0);
    const hn = Ve.size + Nn.filter((zt) => Rn.has(zt)).length;
    if (hn === 0) return et(0);
    if (K.current = ur(zn, Se), g((zt) => {
      const Rt = ur(zt, Se);
      return U.current = Ei(U.current, Se, Rt, "undo"), W.current = Ei(W.current, Se, Rt, "redo"), ct.current && (ct.current = ur(ct.current, Se)), Rt;
    }), Pn.size > 0) {
      const zt = Ct.current, Rt = new Set([...zt].filter((pn) => !Pn.has(pn)));
      Rt.size !== zt.size && de(Rt);
    }
    return et(hn);
  }, [de, g]), Le = Dt((Q, dt) => {
    var jt;
    const mt = (jt = m.current) == null ? void 0 : jt.getBoundingClientRect(), et = $t.current;
    return mt ? { x: (Q - mt.left) / et.z + et.x, y: (dt - mt.top) / et.z + et.y } : { x: 0, y: 0 };
  }, []), Ue = Dt(() => {
    var mt;
    const Q = (mt = m.current) == null ? void 0 : mt.getBoundingClientRect(), dt = $t.current;
    return Q ? { x: dt.x + Q.width / 2 / dt.z, y: dt.y + Q.height / 2 / dt.z } : { x: 0, y: 0 };
  }, []), jn = Dt((Q) => {
    const dt = new Set(K.current.filter((et) => Q.has(et.id) && et.groupId).map((et) => et.groupId));
    if (dt.size === 0) return Q;
    const mt = new Set(Q);
    for (const et of K.current) et.groupId && dt.has(et.groupId) && mt.add(et.id);
    return mt;
  }, []);
  return {
    containerRef: m,
    editorRef: c,
    localShapes: v,
    setLocalShapes: l,
    controlled: y,
    shapes: b,
    setShapes: g,
    camera: u,
    setCamera: p,
    cameraRef: $t,
    selected: w,
    setSelected: S,
    selectedRef: Ct,
    editingId: h,
    setEditingId: C,
    editingIdRef: Nt,
    interaction: Y,
    interactionRef: un,
    applyInteraction: Te,
    isSpaceDown: k,
    setIsSpaceDown: X,
    guides: $,
    setGuides: E,
    announcement: D,
    setAnnouncement: F,
    showInspectorPalette: R,
    setShowInspectorPalette: A,
    eraserPos: vt,
    setEraserPos: z,
    isPenMode: nt,
    setIsPenMode: q,
    penModeRef: L,
    activeColor: wt,
    setActiveColor: O,
    activeColorRef: Z,
    drawColor: oe,
    setDrawColor: je,
    drawColorRef: Qt,
    drawCustomColor: Vt,
    setDrawCustomColor: ke,
    drawCustomColorRef: ge,
    drawStrokeWidth: te,
    setDrawStrokeWidth: Gt,
    installedFontFamilies: V,
    pointers: Xt,
    past: U,
    future: W,
    selectNow: de,
    commit: ve,
    deleteSelection: N,
    beginHistory: it,
    endHistory: pt,
    cancelHistory: ee,
    applyRemoteChanges: Me,
    toPage: Le,
    viewportCentre: Ue,
    expandToGroups: jn,
    toolRef: ht,
    shapesRef: K,
    liveStrokeCanvasRef: Mt,
    activeDrawRef: T,
    pendingDrawsRef: _,
    queuedDrawIdsRef: tt,
    commitDrawBatch: fn
  };
}
function Eu({
  containerRef: t,
  camera: e,
  interactionRef: n,
  toolRef: r,
  pointers: o,
  shapesRef: i,
  setCamera: a,
  minZoom: s,
  maxZoom: f,
  shapes: m,
  selected: c,
  editingId: v,
  textualTypes: l,
  onZoomChange: y,
  onSelectionChange: x,
  onLocalCursor: b,
  toPage: d
}) {
  Wt(() => {
    y == null || y(e.z);
  }, [e.z, y]), Wt(() => {
    const I = t.current;
    if (!I) return;
    const k = (X) => {
      if (X.preventDefault(), I.dataset.canvasPresenting !== "true")
        if (X.ctrlKey || X.metaKey) {
          const $ = I.getBoundingClientRect();
          a((E) => {
            const D = Math.min(f, Math.max(s, E.z * Math.exp(-X.deltaY * 0.01))), F = X.clientX - $.left, R = X.clientY - $.top;
            return { x: E.x + F / E.z - F / D, y: E.y + R / E.z - R / D, z: D };
          });
        } else
          a(($) => ({ ...$, x: $.x + X.deltaX / $.z, y: $.y + X.deltaY / $.z }));
    };
    return I.addEventListener("wheel", k, { passive: !1 }), () => I.removeEventListener("wheel", k);
  }, [t, f, s, a]);
  const g = ze(() => {
    const I = m.filter((k) => c.has(k.id));
    return {
      count: I.length,
      canGroup: I.length > 1,
      canUngroup: I.some((k) => !!k.groupId),
      isTextual: I.length === 1 && l.includes(I[0].type),
      selectedIds: I.map((k) => k.id)
    };
  }, [c, m, l]);
  Wt(() => {
    x == null || x(g);
  }, [x, g]);
  const u = ze(() => {
    if (v) {
      const k = m.find((X) => X.id === v);
      return k && k.type !== "image" && k.type !== "draw" ? [k] : [];
    }
    const I = m.filter((k) => c.has(k.id));
    return I.length === 1, I;
  }, [v, c, m]), p = ze(() => u.length === 0 ? null : u[0] ?? null, [u]), w = xt(0), [S, h] = gt(null);
  return { selectionInfo: g, inspectorSelection: u, inspectorShape: p, hoveredShapeId: S, onContainerPointerMove: (I) => {
    if (r.current === "select" && n.current.kind === "none" && o.current.size === 0 && I.pointerType !== "touch") {
      const k = d(I.clientX, I.clientY), X = i.current, $ = new Map(X.map((F) => [F.id, F])), E = [...X].reverse().find((F) => mr.includes(F.type) && Sn(F, k.x, k.y, e.z, $, X)), D = (E == null ? void 0 : E.id) ?? null;
      D !== S && h(D);
    } else S !== null && h(null);
    if (b) {
      const k = performance.now();
      if (k - w.current < 60) return;
      w.current = k, b(d(I.clientX, I.clientY));
    }
  }, onContainerPointerLeave: () => {
    S !== null && h(null), b == null || b(null);
  } };
}
function gr(t, e) {
  const n = new Set(e);
  for (const r of t) r.parentId && e.has(r.parentId) && n.add(r.id);
  return n;
}
const $r = (t) => ({ x: t.x + t.w / 2, y: t.y + t.h / 2 });
function Tu(t) {
  const e = [t.x, t.x + t.w], n = [t.y, t.y + t.h], r = t.rotation ?? 0;
  if (!r) return { minX: Math.min(...e), minY: Math.min(...n), maxX: Math.max(...e), maxY: Math.max(...n) };
  const o = $r(t), i = Math.cos(r), a = Math.sin(r), s = [[e[0], n[0]], [e[1], n[0]], [e[1], n[1]], [e[0], n[1]]].map(([f, m]) => wn({ x: f, y: m }, o, i, a));
  return {
    minX: Math.min(...s.map((f) => f.x)),
    minY: Math.min(...s.map((f) => f.y)),
    maxX: Math.max(...s.map((f) => f.x)),
    maxY: Math.max(...s.map((f) => f.y))
  };
}
const wn = (t, e, n, r) => {
  const o = t.x - e.x, i = t.y - e.y;
  return { x: e.x + o * n - i * r, y: e.y + o * r + i * n };
}, co = (t) => t.type === "draw" || t.type === "arrow";
function Ha(t, e) {
  const n = t.filter((o) => e.has(o.id));
  if (n.length === 0) return null;
  if (n.length === 1 && !co(n[0])) return $r(n[0]);
  const r = n.map(Tu).reduce((o, i) => ({
    minX: Math.min(o.minX, i.minX),
    minY: Math.min(o.minY, i.minY),
    maxX: Math.max(o.maxX, i.maxX),
    maxY: Math.max(o.maxY, i.maxY)
  }));
  return { x: (r.minX + r.maxX) / 2, y: (r.minY + r.maxY) / 2 };
}
function lo(t, e, n, r) {
  const o = gr(t, e), i = Math.cos(n), a = Math.sin(n);
  return t.map((s) => {
    var c;
    if (!o.has(s.id) || s.locked || n === 0) return s;
    if (s.type === "draw" && s.points) {
      const v = s.points.map(([d, g]) => {
        const u = wn({ x: d, y: g }, r, i, a);
        return [u.x, u.y];
      }), l = v.map((d) => d[0]), y = v.map((d) => d[1]), x = Math.min(...l), b = Math.min(...y);
      return { ...s, points: v, x, y: b, w: Math.max(...l) - x, h: Math.max(...y) - b };
    }
    if (s.type === "arrow") {
      if (s.fromId || s.toId) return s;
      const v = wn({ x: s.x, y: s.y }, r, i, a), l = wn({ x: s.x + s.w, y: s.y + s.h }, r, i, a);
      return {
        ...s,
        x: v.x,
        y: v.y,
        w: l.x - v.x,
        h: l.y - v.y,
        orthogonalWaypoints: (c = s.orthogonalWaypoints) == null ? void 0 : c.map((y) => wn(y, r, i, a))
      };
    }
    const f = $r(s), m = wn(f, r, i, a);
    return {
      ...s,
      x: s.x + m.x - f.x,
      y: s.y + m.y - f.y,
      rotation: (s.rotation ?? 0) + n
    };
  });
}
function Lu(t, e, n) {
  if (n === 0) {
    let o = t;
    for (const i of t)
      !e.has(i.id) || i.locked || co(i) || !i.rotation || (o = lo(o, /* @__PURE__ */ new Set([i.id]), -i.rotation, $r(i)));
    return o.map((i) => e.has(i.id) && !co(i) && i.rotation !== void 0 && Math.abs(i.rotation) < 1e-9 ? { ...i, rotation: void 0 } : i);
  }
  const r = Ha(t, e);
  return r ? lo(t, e, n, r) : t;
}
function Du(t, e, n) {
  const r = gr(t, e);
  switch (n) {
    case "front":
      return [...t.filter((o) => !r.has(o.id)), ...t.filter((o) => r.has(o.id))];
    case "back":
      return [...t.filter((o) => r.has(o.id)), ...t.filter((o) => !r.has(o.id))];
    case "forward":
    case "backward": {
      const o = t.some((s) => r.has(s.id) && s.type !== "draw"), i = [];
      for (const s of t) {
        const f = i[i.length - 1], m = f == null ? void 0 : f[0];
        o && m && !r.has(m.id) && !r.has(s.id) && s.type === "draw" && (s.parentId === m.id || m.type === "draw" && !m.parentId && !s.parentId) ? f.push(s) : i.push([s]);
      }
      const a = n === "forward" ? 1 : -1;
      for (let s = a === 1 ? i.length - 2 : 1; s >= 0 && s < i.length; s -= a) {
        const f = i[s], m = i[s + a];
        m && r.has(f[0].id) && !r.has(m[0].id) && (i[s] = m, i[s + a] = f);
      }
      return i.flat();
    }
    default: {
      const o = n;
      throw new Error(String(o));
    }
  }
}
const Fu = 2048, Au = 480;
function Ou(t, e) {
  const n = Math.min(1, Au / Math.max(t, e, 1));
  return { w: Math.max(1, Math.round(t * n)), h: Math.max(1, Math.round(e * n)) };
}
function _u(t) {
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
async function Wu() {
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
async function Ku(t) {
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
async function Hu(t, e = "붙여넣은 이미지") {
  const n = await Ku(t);
  try {
    const r = Math.min(1, Fu / Math.max(n.width, n.height, 1)), o = Math.max(1, Math.round(n.width * r)), i = Math.max(1, Math.round(n.height * r)), a = document.createElement("canvas");
    a.width = o, a.height = i;
    const s = a.getContext("2d");
    if (!s) throw new Error("이미지를 그릴 수 없습니다.");
    return s.drawImage(n.source, 0, 0, o, i), { src: t.type === "image/png" ? a.toDataURL("image/png") : a.toDataURL("image/jpeg", 0.9), fileName: e, ...Ou(n.width, n.height) };
  } finally {
    n.close();
  }
}
const Ba = (t) => ({
  x: t.x + t.w / 2,
  y: t.y + t.h / 2
});
function Bu(t) {
  return {
    minX: Math.min(t.x, t.x + t.w),
    minY: Math.min(t.y, t.y + t.h),
    maxX: Math.max(t.x, t.x + t.w),
    maxY: Math.max(t.y, t.y + t.h)
  };
}
function Li(t) {
  const e = t.rotation ?? 0, n = Bu(t);
  if (!e) return n;
  const r = Ba(t), o = Math.cos(e), i = Math.sin(e), a = [
    [n.minX, n.minY],
    [n.maxX, n.minY],
    [n.maxX, n.maxY],
    [n.minX, n.maxY]
  ].map(([m, c]) => {
    const v = m - r.x, l = c - r.y;
    return [r.x + v * o - l * i, r.y + v * i + l * o];
  }), s = a.map((m) => m[0]), f = a.map((m) => m[1]);
  return {
    minX: Math.min(...s),
    minY: Math.min(...f),
    maxX: Math.max(...s),
    maxY: Math.max(...f)
  };
}
function ju(t, e) {
  const n = new Set(e), r = /* @__PURE__ */ new Set();
  for (const o of t) e.has(o.id) && o.groupId && r.add(o.groupId);
  if (r.size === 0) return n;
  for (const o of t) o.groupId && r.has(o.groupId) && n.add(o.id);
  return n;
}
function ja(t, e) {
  const n = ju(t, e), r = new Map(t.map((l) => [l.id, l])), o = /* @__PURE__ */ new Set();
  for (const l of t) l.locked || o.add(l.id);
  const i = /* @__PURE__ */ new Set();
  for (const l of t) {
    if (l.locked) continue;
    const y = l.parentId !== void 0 && n.has(l.parentId) && o.has(l.parentId);
    (n.has(l.id) || y) && i.add(l.id);
  }
  for (const l of t) {
    if (l.type !== "frame" || l.locked || !n.has(l.id)) continue;
    const y = Li(l);
    for (const x of t) {
      if (x.id === l.id || x.locked || i.has(x.id)) continue;
      const b = Ba(x);
      b.x >= y.minX && b.x <= y.maxX && b.y >= y.minY && b.y <= y.maxY && i.add(x.id);
    }
  }
  if (i.size === 0) return [];
  const a = /* @__PURE__ */ new Map(), s = (l) => {
    const y = a.get(l);
    if (y === void 0)
      return a.set(l, l), l;
    if (y === l) return l;
    const x = s(y);
    return a.set(l, x), x;
  }, f = (l, y) => {
    const x = s(l), b = s(y);
    x !== b && a.set(x, b);
  }, m = /* @__PURE__ */ new Map();
  for (const l of t) {
    if (!i.has(l.id) || !l.groupId) continue;
    const y = m.get(l.groupId);
    y ? y.push(l.id) : m.set(l.groupId, [l.id]);
  }
  for (const l of m.values()) {
    const y = l[0];
    for (let x = 1; x < l.length; x++) f(y, l[x]);
  }
  for (const l of t)
    !i.has(l.id) || l.parentId === void 0 || i.has(l.parentId) && f(l.id, l.parentId);
  const c = /* @__PURE__ */ new Map();
  for (const l of i) {
    const y = s(l), x = c.get(y);
    x ? x.push(l) : c.set(y, [l]);
  }
  const v = [];
  for (const l of c.values()) {
    let y = 1 / 0, x = 1 / 0, b = -1 / 0, d = -1 / 0;
    for (const g of l) {
      const u = r.get(g);
      if (!u) continue;
      const p = Li(u);
      p.minX < y && (y = p.minX), p.minY < x && (x = p.minY), p.maxX > b && (b = p.maxX), p.maxY > d && (d = p.maxY);
    }
    v.push({ ids: new Set(l), box: { minX: y, minY: x, maxX: b, maxY: d } });
  }
  return v;
}
function Ra(t, e, n) {
  var r;
  return {
    ...t,
    x: t.x + e,
    y: t.y + n,
    points: (r = t.points) == null ? void 0 : r.map(([o, i]) => [o + e, i + n]),
    ...t.type === "arrow" && t.orthogonalWaypoints ? { orthogonalWaypoints: t.orthogonalWaypoints.map((o) => ({ x: o.x + e, y: o.y + n })) } : {}
  };
}
function Ru(t, e, n) {
  const r = ja(t, e);
  if (r.length < 2) return t;
  let o = 1 / 0, i = 1 / 0, a = -1 / 0, s = -1 / 0;
  for (const c of r)
    c.box.minX < o && (o = c.box.minX), c.box.minY < i && (i = c.box.minY), c.box.maxX > a && (a = c.box.maxX), c.box.maxY > s && (s = c.box.maxY);
  const f = { minX: o, minY: i, maxX: a, maxY: s }, m = /* @__PURE__ */ new Map();
  for (const c of r) {
    let v = 0, l = 0;
    switch (n) {
      case "left":
        v = f.minX - c.box.minX;
        break;
      case "center":
        v = (f.minX + f.maxX) / 2 - (c.box.minX + c.box.maxX) / 2;
        break;
      case "right":
        v = f.maxX - c.box.maxX;
        break;
      case "top":
        l = f.minY - c.box.minY;
        break;
      case "middle":
        l = (f.minY + f.maxY) / 2 - (c.box.minY + c.box.maxY) / 2;
        break;
      case "bottom":
        l = f.maxY - c.box.maxY;
        break;
    }
    if (!(v === 0 && l === 0))
      for (const y of c.ids) m.set(y, { dx: v, dy: l });
  }
  return m.size === 0 ? t : t.map((c) => {
    const v = m.get(c.id);
    return v ? Ra(c, v.dx, v.dy) : c;
  });
}
function Uu(t, e, n) {
  const r = ja(t, e);
  if (r.length < 3) return t;
  const o = n === "horizontal", i = [...r].sort((b, d) => o ? b.box.minX - d.box.minX : b.box.minY - d.box.minY), a = i[0], s = i[i.length - 1], f = i.slice(1, -1), m = o ? a.box.maxX : a.box.maxY, c = o ? s.box.minX : s.box.minY, v = f.reduce((b, d) => b + (o ? d.box.maxX - d.box.minX : d.box.maxY - d.box.minY), 0), l = (c - m - v) / (i.length - 1), y = /* @__PURE__ */ new Map();
  let x = m + l;
  for (const b of f) {
    const d = x - (o ? b.box.minX : b.box.minY), g = o ? b.box.maxX - b.box.minX : b.box.maxY - b.box.minY, u = o ? { dx: d, dy: 0 } : { dx: 0, dy: d };
    for (const p of b.ids) y.set(p, u);
    x += g + l;
  }
  return y.size === 0 ? t : t.map((b) => {
    const d = y.get(b.id);
    return d ? Ra(b, d.dx, d.dy) : b;
  });
}
function kn(t) {
  if (t.length === 0) return null;
  let e = 1 / 0, n = 1 / 0, r = -1 / 0, o = -1 / 0;
  for (const i of t) {
    const a = Tt(i);
    e = Math.min(e, a.minX), n = Math.min(n, a.minY), r = Math.max(r, a.maxX), o = Math.max(o, a.maxY);
  }
  return { minX: e, minY: n, maxX: r, maxY: o };
}
function Ua(t, e, n, r, o, i) {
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
function Mn(t, e, n, r, o) {
  return Ua(t, e, n, r, o, 80);
}
function Ur(t, e, n, r) {
  return { x: t.x - e / 2 / r, y: t.y - n / 2 / r, z: r };
}
function Gu(t, e, n, r) {
  return t.minX >= e.x && t.maxX <= e.x + n / e.z && t.minY >= e.y && t.maxY <= e.y + r / e.z;
}
const Ga = (t) => ({
  id: "view",
  version: 1,
  shapes: t
});
function uo(t) {
  return t.filter((e) => e.type === "frame").map((e) => ({ id: e.id, name: Yn(e) }));
}
function Vu(t, e) {
  return kc(Ga(t), e);
}
function qu(t, e, n) {
  return Mc(Ga(t), e, n);
}
function Va(t) {
  const e = t.filter((n) => !(n.type === "arrow" && (n.fromId || n.toId)));
  return kn(e.length > 0 ? e : t);
}
function Gr(t, e, { dx: n, dy: r, externalRefs: o }) {
  const i = t.map(() => e()), a = /* @__PURE__ */ new Map();
  t.forEach((m, c) => {
    a.has(m.id) || a.set(m.id, i[c]);
  });
  const s = /* @__PURE__ */ new Map(), f = (m) => {
    if (m)
      return a.get(m) ?? (o === "keep" ? m : void 0);
  };
  return t.map((m, c) => {
    var l;
    let v = m.groupId;
    return v && (s.has(v) || s.set(v, e("g")), v = s.get(v)), {
      ...m,
      id: i[c],
      parentId: f(m.parentId),
      fromId: f(m.fromId),
      toId: f(m.toId),
      x: m.x + n,
      y: m.y + r,
      groupId: v,
      locked: void 0,
      points: (l = m.points) == null ? void 0 : l.map(([y, x]) => [y + n, x + r]),
      orthogonalWaypoints: m.type === "arrow" && m.orthogonalWaypoints ? m.orthogonalWaypoints.map((y) => ({ x: y.x + n, y: y.y + r })) : void 0
    };
  });
}
const or = 24, qa = "choi01-canvas-selection";
function Zu(t) {
  var e;
  return {
    ...t,
    points: (e = t.points) == null ? void 0 : e.map(([n, r]) => [n, r]),
    orthogonalWaypoints: t.type === "arrow" && t.orthogonalWaypoints ? t.orthogonalWaypoints.map((n) => ({ ...n })) : void 0
  };
}
function Ju(t) {
  try {
    const e = JSON.parse(t);
    return !e || typeof e != "object" || !("marker" in e) || e.marker !== qa || !("shapes" in e) || !Array.isArray(e.shapes) ? null : e.shapes.map((n) => sa(n));
  } catch {
    return null;
  }
}
function Qu({
  containerRef: t,
  shapesRef: e,
  clipboardRef: n,
  selectedRef: r,
  commit: o,
  deleteSelection: i,
  selectNow: a,
  setAnnouncement: s,
  createId: f,
  viewportCentre: m
}) {
  return ze(() => {
    const c = () => (m == null ? void 0 : m()) ?? { x: 0, y: 0 }, v = (g, u) => {
      o((p) => [...p, ...g]), e.current = [...e.current, ...g], a(new Set(g.map((p) => p.id))), s(u);
    }, l = async (g) => {
      const u = await Promise.all(g.map((h) => Hu(h).catch(() => null))), p = c();
      let w = p.y;
      const S = [];
      for (const h of u) {
        if (!h) continue;
        const C = sn({ id: f(), type: "image", ...h, x: p.x - h.w / 2, y: w - (S.length === 0 ? h.h / 2 : 0) });
        C && (S.push(C), w = C.y + h.h + 32);
      }
      return S.length === 0 ? (s("이미지를 붙여넣지 못했습니다"), !1) : (v(S, String(S.length) + "개 이미지 붙여넣음"), !0);
    }, y = (g) => {
      const u = g.replace(/\r\n?/g, `
`).split(`
`), p = Math.max(...u.map((Y) => Y.length)), w = Math.min(480, Math.max(120, p * 9 + 24)), S = Math.max(44, u.length * 24 + 20), h = c(), C = sn({ id: f(), type: "text", x: h.x - w / 2, y: h.y - S / 2, w, h: S, text: g });
      return C ? (v([C], "텍스트 붙여넣음"), !0) : !1;
    }, x = (g) => {
      const u = Gr(g, f, { dx: or, dy: or, externalRefs: "keep" });
      o((p) => [...p, ...u]), a(new Set(u.map((p) => p.id))), s(String(u.length) + "개 붙여넣음");
    }, b = (g, u) => {
      const p = g.map((C) => sn(C)).filter((C) => C !== null), w = Va(p);
      if (!w) return [];
      const S = c(), h = Gr(p, f, {
        dx: S.x - (w.minX + w.maxX) / 2,
        dy: S.y - (w.minY + w.maxY) / 2,
        externalRefs: "drop"
      });
      return v(h, u ?? String(h.length) + "개 추가됨"), h;
    }, d = async (g) => {
      if (g.images.length > 0) return l(g.images);
      const u = g.text ? Ju(g.text) : null;
      if (u && u.length > 0)
        return x(u), !0;
      if (g.text && g.text.trim()) return y(g.text);
      const p = n.current;
      return p && p.length > 0 ? (x(p), !0) : !1;
    };
    return {
      pasteContent: d,
      insertShapesAtCentre: b,
      pasteClipboard: async () => {
        const g = await Wu();
        if (g && await d(g)) return;
        const u = n.current;
        if (u && u.length > 0) {
          x(u);
          return;
        }
        s("붙여넣을 내용이 없습니다");
      },
      copySelected: () => {
        var p;
        const g = gr(e.current, r.current), u = e.current.filter((w) => g.has(w.id)).map(Zu);
        u.length !== 0 && (n.current = u, typeof navigator < "u" && ((p = navigator.clipboard) != null && p.writeText) && navigator.clipboard.writeText(JSON.stringify({ marker: qa, shapes: u })).catch(() => {
        }), s(String(u.length) + "개 복사됨"));
      },
      rotateSelected: (g) => {
        const u = r.current;
        u.size !== 0 && (o((p) => Lu(p, u, g)), s(g === 0 ? "회전 초기화됨" : "회전됨"));
      },
      alignSelected: (g) => {
        const u = r.current;
        if (u.size < 2) return;
        const p = e.current, w = Ru(p, u, g);
        w !== p && (o(w), s("정렬됨"));
      },
      distributeSelected: (g) => {
        const u = r.current;
        if (u.size < 3) return;
        const p = e.current, w = Uu(p, u, g);
        w !== p && (o(w), s("간격 정렬됨"));
      },
      reorderSelected: (g) => {
        const u = r.current;
        u.size !== 0 && (o((p) => Du(p, u, g)), s("레이어 순서 변경됨"));
      },
      deleteSelected: () => {
        i(r.current);
      },
      toggleLocked: () => {
        const g = r.current;
        if (g.size === 0) return;
        const u = e.current.filter((p) => g.has(p.id)).every((p) => p.locked);
        o((p) => p.map((w) => g.has(w.id) ? { ...w, locked: !u || void 0 } : w)), s(u ? "잠금 해제됨" : "잠김");
      },
      duplicateSelected: () => {
        const g = gr(e.current, r.current);
        if (g.size === 0) return;
        const u = Gr(
          e.current.filter((p) => g.has(p.id)),
          f,
          { dx: or, dy: or, externalRefs: "keep" }
        );
        o((p) => [...p, ...u]), a(new Set(u.map((p) => p.id))), s(`${u.length}개 복제됨`);
      },
      group: () => {
        var p;
        const g = r.current;
        if (g.size < 2) return;
        const u = f("g");
        o((w) => w.map((S) => g.has(S.id) ? { ...S, groupId: u } : S)), s(`${g.size}개 그룹화됨`), (p = t.current) == null || p.focus();
      },
      ungroup: () => {
        var u;
        const g = r.current;
        g.size !== 0 && (o((p) => p.map((w) => g.has(w.id) ? { ...w, groupId: void 0 } : w)), s("그룹 해제됨"), (u = t.current) == null || u.focus());
      }
    };
  }, [n, o, t, f, i, a, r, s, e, m]);
}
function Za(t, e, n = t) {
  if (t.length === 0) return null;
  const r = new Map(n.map((d) => [d.id, d])), o = /* @__PURE__ */ new Map(), i = (d) => {
    const g = o.get(d.id);
    if (g) return g;
    const u = we(d, r, n);
    return o.set(d.id, u), u;
  }, a = (d) => {
    var p;
    if (d.type !== "arrow") return Tt(d);
    const g = i(d), u = (p = g.pathPoints) != null && p.length ? g.pathPoints : g.routing === "curved" ? [g.start, g.control, g.end] : [g.start, g.end];
    return {
      minX: Math.min(...u.map((w) => w.x)),
      minY: Math.min(...u.map((w) => w.y)),
      maxX: Math.max(...u.map((w) => w.x)),
      maxY: Math.max(...u.map((w) => w.y))
    };
  };
  let s = 1 / 0, f = 1 / 0, m = -1 / 0, c = -1 / 0;
  for (const d of t) {
    const g = a(d);
    s = Math.min(s, g.minX), f = Math.min(f, g.minY), m = Math.max(m, g.maxX), c = Math.max(c, g.maxY);
  }
  const v = 40, l = m - s + v * 2, y = c - f + v * 2;
  if (!Number.isFinite(l) || !Number.isFinite(y) || l > We.maxExportDimension || y > We.maxExportDimension || l * y > We.maxExportPixels) return null;
  const x = (d, g, u, p, w) => {
    const S = d.fontSize ?? u, h = Jt(d), C = Sa(Bn(d));
    if (C.length === 0) return "";
    const Y = ce(d), I = d.textAlign === "right" ? "end" : d.textAlign === "center" ? "middle" : d.textAlign === "left" ? "start" : w, k = d.type === "text" ? 0 : 12, X = I === "end" ? Y.maxX - k : I === "middle" ? (Y.minX + Y.maxX) / 2 : Y.minX + k, $ = Math.max(0, Y.maxY - Y.minY - C.length * S * 1.4), E = d.type !== "text" ? k : d.verticalAlign === "bottom" ? $ : d.verticalAlign === "middle" ? $ / 2 : 0, D = Y.minY + S + E;
    return C.map((F, R) => {
      const A = F.map((vt) => `<tspan style="${[
        vt.bold ? "font-weight:700" : `font-weight:${p}`,
        vt.italic ? "font-style:italic" : "",
        vt.underline ? "text-decoration:underline" : ""
      ].filter(Boolean).join(";")}">${Ie(vt.text)}</tspan>`).join("");
      return `<text x="${X}" y="${D + R * S * 1.4}" font-family="${Ie(h)}" font-size="${S}" fill="${g}" text-anchor="${I}">${A}</text>`;
    }).join("");
  }, b = t.map((d) => {
    const g = Et[d.color ?? "blue"], u = ce(d), p = me(d), w = d.rotation ? ` transform="rotate(${d.rotation * 180 / Math.PI} ${p.x} ${p.y})"` : "", S = d.strokeColor ?? (d.color ? Et[d.color].border : lt.ink);
    if (d.type === "draw" && d.points) {
      const $ = vo(d), E = Ie(Xn(d)), D = $.opacity === 1 ? "" : ` stroke-opacity="${$.opacity}" fill-opacity="${$.opacity}"`;
      return `<path d="${$.d}" fill="${$.filled ? E : "none"}" stroke="${$.filled ? "none" : E}" stroke-width="${$.width}"${D} stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    if (d.type === "arrow") {
      const $ = i(d), E = d.strokeWidth ?? 2.5, D = Math.max(10, 8 + E * 2), F = Math.max(4, 2 + E), R = $.routing === "orthogonal" && $.pathPoints ? $.pathPoints : null, A = R && R.length > 1, vt = A ? to(R) : $.routing === "curved" ? `M ${$.start.x} ${$.start.y} Q ${$.control.x} ${$.control.y} ${$.end.x} ${$.end.y}` : `M ${$.start.x} ${$.start.y} L ${$.end.x} ${$.end.y}`, z = A ? fa(R) : $.routing === "curved" ? (() => {
        const O = In(0.94, $.start, $.control, $.end);
        return Math.atan2($.end.y - O.y, $.end.x - O.x);
      })() : Math.atan2($.end.y - $.start.y, $.end.x - $.start.x), nt = A ? Wn(R[0], R[1]) : $.routing === "orthogonal" && $.start.side ? $.start.side === "e" ? 0 : $.start.side === "w" ? Math.PI : $.start.side === "s" ? Math.PI / 2 : -Math.PI / 2 : Wn($.start, $.end), st = d.strokeStyle === "dashed" ? ' stroke-dasharray="8 5"' : d.strokeStyle === "dotted" ? ' stroke-dasharray="1.5 4"' : "", St = (O, V, G, Z) => {
        if (O === "dot") return `<circle cx="${V}" cy="${G}" r="${F}" fill="${S}"/>`;
        if (O === "none") return "";
        const U = `${V - D * Math.cos(Z - 0.4)},${G - D * Math.sin(Z - 0.4)}`, W = `${V - D * Math.cos(Z + 0.4)},${G - D * Math.sin(Z + 0.4)}`;
        return `<polygon points="${V},${G} ${U} ${W}" fill="${S}"/>`;
      }, ut = $.routing === "orthogonal" && $.pathPoints ? xo($.pathPoints) : $.bend === 0 ? { x: ($.start.x + $.end.x) / 2, y: ($.start.y + $.end.y) / 2 } : In(0.5, $.start, $.control, $.end), wt = Yn(d), yt = wt ? `<text x="${ut.x}" y="${ut.y - 6}" text-anchor="middle" font-family="${Ie(Jt(d))}" font-size="${d.fontSize ?? 12}" fill="${S}">${Ie(wt)}</text>` : "";
      return `<path d="${vt}" fill="none" stroke="${S}" stroke-width="${E}" stroke-linecap="round" stroke-linejoin="round"${st}/>` + St(d.arrowEnd ?? "arrow", $.end.x, $.end.y, z) + St(d.arrowStart ?? "none", $.start.x, $.start.y, nt + Math.PI) + yt;
    }
    if (d.type === "image" && d.src) {
      const $ = io(d.src);
      return $ ? `<image href="${Ie($)}" x="${u.minX}" y="${u.minY}" width="${u.maxX - u.minX}" height="${u.maxY - u.minY}"${w}/>` : "";
    }
    if (d.type === "frame")
      return `<g${w}><rect x="${u.minX}" y="${u.minY}" width="${u.maxX - u.minX}" height="${u.maxY - u.minY}" fill="none" stroke="${lt.slate400}" stroke-width="${d.strokeWidth ?? 2}" rx="4"/><text x="${u.minX}" y="${u.minY - 8}" font-family="Inter, system-ui, sans-serif" font-size="13" fill="${lt.muted}">${Ie(d.text ?? "프레임")}</text></g>`;
    if (d.type === "text")
      return `<g${w}>${x(d, Ee(d), re(d), "500", "start")}</g>`;
    if (d.type === "note")
      return `<g${w}><rect x="${u.minX}" y="${u.minY}" width="${u.maxX - u.minX}" height="${u.maxY - u.minY}" fill="${Cn(d)}"/><rect x="${u.minX}" y="${u.minY}" width="${u.maxX - u.minX}" height="6" fill="${g.border}"/>` + x(d, Ee(d), 14, "600", "start") + "</g>";
    if (d.type === "card") {
      const $ = d.cardStyle === "glass";
      return `<g${w}><rect x="${u.minX}" y="${u.minY}" width="${u.maxX - u.minX}" height="${u.maxY - u.minY}" rx="16" fill="${$ ? lt.glassFill : lt.slateCard}"/><text x="${u.minX + 16}" y="${u.minY + 24}" font-family="Inter, system-ui, sans-serif" font-size="10" fill="${lt.slate400}">[ ${Ie(d.category ?? "ENTITY")} ]</text>` + x(d, lt.white, 16, "700", "start") + "</g>";
    }
    const h = d.type === "rect" || d.type === "ellipse" || d.type === "triangle" || d.type === "diamond" || d.type === "hexagon" || d.type === "star" ? d.strokeWidth ?? 2 : 2, C = Cn(d), Y = va(d), I = d.type === "triangle" || d.type === "diamond" || d.type === "hexagon" || d.type === "star", k = I ? ya(d.type, u.maxX - u.minX, u.maxY - u.minY).split(" ").map(($) => {
      const [E, D] = $.split(",").map(Number);
      return `${E + u.minX},${D + u.minY}`;
    }).join(" ") : "", X = d.type === "ellipse" ? `<ellipse cx="${(u.minX + u.maxX) / 2}" cy="${(u.minY + u.maxY) / 2}" rx="${(u.maxX - u.minX) / 2}" ry="${(u.maxY - u.minY) / 2}" fill="${C}" stroke="${Y}" stroke-width="${h}"/>` : I ? `<polygon points="${k}" fill="${C}" stroke="${Y}" stroke-width="${h}" stroke-linejoin="round"/>` : `<rect x="${u.minX}" y="${u.minY}" width="${u.maxX - u.minX}" height="${u.maxY - u.minY}" rx="12" fill="${C}" stroke="${Y}" stroke-width="${h}"/>`;
    return `<g${w}>${X}${x(d, g.text, 14, "700", "middle")}</g>`;
  }).join(`
`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${l}" height="${y}" viewBox="${s - v} ${f - v} ${l} ${y}"><rect x="${s - v}" y="${f - v}" width="${l}" height="${y}" fill="${e ? lt.canvasDark : lt.canvasLight}"/>` + b + "</svg>";
}
function td(t, e) {
  return Za(t, e);
}
function dr(t, e, n) {
  return Za(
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
    await new Promise((l, y) => {
      a.onload = () => l(), a.onerror = () => y(new Error("svg rasterise failed")), a.src = i;
    });
  } catch {
    return null;
  }
  const s = 2, f = r * s, m = o * s;
  if (!Number.isSafeInteger(f) || !Number.isSafeInteger(m) || f > We.maxExportDimension || m > We.maxExportDimension || f * m > We.maxExportPixels) return null;
  const c = document.createElement("canvas");
  c.width = f, c.height = m;
  const v = c.getContext("2d");
  return v ? (v.scale(s, s), v.drawImage(a, 0, 0), new Promise((l) => {
    try {
      c.toBlob((y) => l(y), "image/png");
    } catch {
      l(null);
    }
  })) : null;
}
function ed(t, e, n) {
  if (t.length < 2) return;
  const r = t.filter(
    (l) => l.type !== "draw" && l.type !== "arrow" && l.type !== "frame" && l.type !== "image"
  );
  if (r.length < 2) return;
  const o = r.map((l, y) => ({
    id: l.id,
    i: y,
    x: me(l).x,
    // Deterministic jitter breaks the singularity when nodes start at
    // identical positions — otherwise every unit vector is (0, 0) and no
    // force ever separates them.
    y: me(l).y,
    vx: 0,
    vy: 0
  }));
  for (let l = 0; l < o.length; l++)
    for (let y = 0; y < l; y++)
      if (Math.abs(o[l].x - o[y].x) < 1 && Math.abs(o[l].y - o[y].y) < 1) {
        const x = 2 * Math.PI * l / o.length;
        o[l].x += Math.cos(x) * 10, o[l].y += Math.sin(x) * 10;
        break;
      }
  const i = new Map(o.map((l) => [l.id, l])), a = [];
  for (const l of t) {
    if (l.type !== "arrow") continue;
    const y = l.fromId ? i.get(l.fromId) : null, x = l.toId ? i.get(l.toId) : null;
    y && x && a.push([y, x]);
  }
  const s = 220, f = s * s, m = 80;
  let c = 400;
  const v = c / m;
  for (let l = 0; l < m; l++) {
    for (let y = 0; y < o.length; y++)
      o[y].vx = 0, o[y].vy = 0;
    for (let y = 0; y < o.length; y++)
      for (let x = y + 1; x < o.length; x++) {
        const b = o[y], d = o[x], g = b.x - d.x, u = b.y - d.y, p = Math.hypot(g, u) || 0.01, w = f / p, S = g / p * w, h = u / p * w;
        b.vx += S, b.vy += h, d.vx -= S, d.vy -= h;
      }
    for (const [y, x] of a) {
      const b = y.x - x.x, d = y.y - x.y, g = Math.hypot(b, d) || 0.01, u = g * g / s, p = b / g * u, w = d / g * u;
      y.vx -= p, y.vy -= w, x.vx += p, x.vy += w;
    }
    for (const y of o) {
      const x = Math.hypot(y.vx, y.vy) || 0.01, b = Math.min(x, c);
      y.x += y.vx / x * b, y.y += y.vy / x * b;
    }
    c = Math.max(0.5, c - v);
  }
  e((l) => l.map((y) => {
    const x = i.get(y.id);
    return x ? { ...y, x: x.x - y.w / 2, y: x.y - y.h / 2 } : y;
  })), n();
}
function nd(t, {
  controlled: e,
  past: n,
  future: r,
  setLocalShapes: o,
  setCamera: i,
  selectNow: a,
  setEditingId: s
}) {
  let f;
  try {
    f = Sc(t);
  } catch {
    return;
  }
  e || (n.current = [], r.current = [], o(f.shapes.map(rd))), i(f.camera), a(/* @__PURE__ */ new Set()), s(null);
}
function rd(t) {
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
      return od(t);
  }
}
function od(t) {
  throw new $c(`Unhandled canvas shape type: ${String(t)}.`);
}
const Vr = (t) => t === "draw" || t === "highlighter";
function id({
  ref: t,
  containerRef: e,
  shapesRef: n,
  selectedRef: r,
  cameraRef: o,
  toolRef: i,
  activeColorRef: a,
  drawColorRef: s,
  setDrawColor: f,
  setActiveColor: m,
  past: c,
  future: v,
  controlled: l,
  isDarkMode: y,
  minZoom: x,
  maxZoom: b,
  onToolChange: d,
  setSelectedStrokeWidth: g,
  onDirty: u,
  commit: p,
  selectNow: w,
  selectionActions: S,
  viewportCentre: h,
  setShapes: C,
  setLocalShapes: Y,
  setCamera: I,
  setEditingId: k,
  setAnnouncement: X,
  setPenPanel: $,
  createId: E,
  addMindMapChild: D,
  addMindMapSibling: F,
  interactionRef: R,
  activeDrawRef: A,
  pendingDrawsRef: vt,
  startPresentation: z,
  stopPresentation: nt,
  isPresenting: st,
  applyRemoteChanges: St
}) {
  const ut = Dt((O) => {
    const V = h(), G = sn({
      id: E(),
      x: O.x ?? V.x - O.w / 2,
      y: O.y ?? V.y - O.h / 2,
      ...O
    });
    if (!G) throw new Error("Canvas could not create a valid shape.");
    return p((Z) => [...Z, G]), w(/* @__PURE__ */ new Set([G.id])), d("select"), X(`${G.type} 추가됨`), G;
  }, [p, E, d, w, X, h]), wt = Dt(() => td(n.current, y), [y, n]), yt = Dt(() => dr(
    n.current,
    (r == null ? void 0 : r.current) ?? /* @__PURE__ */ new Set(),
    y
  ), [y, r, n]);
  Fs(t, () => ({
    addNote: (O) => {
      ut({ type: "note", w: 180, h: 180, color: O, text: "" }), k(null);
    },
    addCard: (O, V, G, Z) => {
      ut({ type: "card", w: 260, h: 150, text: O, category: V, cardStyle: G, color: Z });
    },
    addText: () => {
      const O = ut({ type: "text", ...ln, text: "" });
      k(O.id);
    },
    addShape: (O, V, G) => {
      ut({
        type: O,
        w: O === "ellipse" ? 220 : 200,
        h: O === "ellipse" ? 110 : 140,
        color: V,
        text: G ?? ""
      });
    },
    addArrow: () => {
      const O = h(), V = { id: E(), type: "arrow", x: O.x - 140, y: O.y, w: 280, h: 0 };
      p((G) => [...G, V]), w(/* @__PURE__ */ new Set([V.id])), d("select");
    },
    addImages: (O) => {
      const V = h();
      let G = V.y;
      const Z = O.map((U) => {
        const W = sn({ id: E(), type: "image", ...U, x: V.x - U.w / 2, y: G });
        if (!W) throw new Error("Invalid canvas image.");
        return G += U.h + 32, W;
      });
      p((U) => [...U, ...Z]), n.current = [...n.current, ...Z], w(new Set(Z.map((U) => U.id))), k(null), d("select");
    },
    addImage: (O, V, G, Z) => {
      ut({ type: "image", w: G, h: Z, src: O, fileName: V });
    },
    addFileCard: (O, V, G) => {
      ut({ type: "rect", w: 260, h: 120, color: "purple", text: G, src: V, fileName: O });
    },
    updateShapeText: (O, V) => {
      p((G) => G.map((Z) => Z.id === O && !Z.locked ? { ...Z, text: V, html: void 0 } : Z));
    },
    setSelectedStrokeWidth: g,
    // While a pen tool is active the "active colour" is the pen colour, so
    // hosts that drive the palette through the handle see the same thing the
    // user sees on the canvas. Other tools keep the note/shape colour.
    setActiveColor: (O) => {
      Vr(i.current) ? f(O) : m(O);
    },
    getActiveColor: () => Vr(i.current) ? s.current : a.current,
    setTool: d,
    /**
     * Noteful's pen button: the first tap picks the pen, the second opens its
     * settings. From a non-ink tool it switches to `draw` and opens the panel
     * in one call (never closes it), so the panel always has an ink tool.
     */
    togglePenSettings: () => {
      if (!Vr(i.current)) {
        d("draw"), $("settings");
        return;
      }
      $((O) => O === "settings" ? null : "settings");
    },
    undo: () => {
      const O = c.current.pop();
      O && (v.current.push(n.current), C(O), w(/* @__PURE__ */ new Set()), k(null), u(), X("실행 취소"));
    },
    redo: () => {
      const O = v.current.pop();
      O && (c.current.push(n.current), C(O), w(/* @__PURE__ */ new Set()), k(null), u(), X("다시 실행"));
    },
    copySelected: S.copySelected,
    pasteClipboard: S.pasteClipboard,
    deleteSelected: S.deleteSelected,
    duplicateSelected: S.duplicateSelected,
    rotateSelected: S.rotateSelected,
    group: S.group,
    ungroup: S.ungroup,
    reorderSelected: S.reorderSelected,
    addMindMapChild: D,
    addMindMapSibling: F,
    insertShapes: (O, V) => {
      var W;
      d("select");
      const G = S.insertShapesAtCentre(O, V == null ? void 0 : V.announcement);
      if (G.length === 0) return [];
      const Z = (W = e.current) == null ? void 0 : W.getBoundingClientRect(), U = Va(G);
      return Z && U && Z.width > 0 && Z.height > 0 && I((ct) => {
        const Xt = Mn(U, Z.width, Z.height, x, b);
        return Xt.z < ct.z ? Xt : ct;
      }), G.map((ct) => ct.id);
    },
    zoomBy: (O) => {
      I((V) => {
        var ct;
        const G = (ct = e.current) == null ? void 0 : ct.getBoundingClientRect(), Z = Math.min(b, Math.max(x, V.z * O));
        if (!G) return { ...V, z: Z };
        const U = V.x + G.width / 2 / V.z, W = V.y + G.height / 2 / V.z;
        return { x: U - G.width / 2 / Z, y: W - G.height / 2 / Z, z: Z };
      });
    },
    zoomTo: (O) => {
      I((V) => {
        var ct;
        const G = (ct = e.current) == null ? void 0 : ct.getBoundingClientRect(), Z = Math.min(b, Math.max(x, O));
        if (!G) return { ...V, z: Z };
        const U = V.x + G.width / 2 / V.z, W = V.y + G.height / 2 / V.z;
        return { x: U - G.width / 2 / Z, y: W - G.height / 2 / Z, z: Z };
      });
    },
    resetZoom: () => {
      I((O) => {
        var U;
        const V = (U = e.current) == null ? void 0 : U.getBoundingClientRect();
        if (!V) return { ...O, z: 1 };
        const G = O.x + V.width / 2 / O.z, Z = O.y + V.height / 2 / O.z;
        return { x: G - V.width / 2, y: Z - V.height / 2, z: 1 };
      });
    },
    zoomToFit: () => {
      var Mt;
      const O = n.current, V = (Mt = e.current) == null ? void 0 : Mt.getBoundingClientRect();
      if (O.length === 0 || !V) return;
      let G = 1 / 0, Z = 1 / 0, U = -1 / 0, W = -1 / 0;
      for (const T of O) {
        const _ = Tt(T);
        G = Math.min(G, _.minX), Z = Math.min(Z, _.minY), U = Math.max(U, _.maxX), W = Math.max(W, _.maxY);
      }
      const ct = 80, Xt = Math.min(b, Math.max(
        x,
        Math.min(V.width / (U - G + ct * 2), V.height / (W - Z + ct * 2))
      ));
      I({
        x: (G + U) / 2 - V.width / 2 / Xt,
        y: (Z + W) / 2 - V.height / 2 / Xt,
        z: Xt
      });
    },
    listFrames: () => uo(n.current),
    startPresentation: z,
    stopPresentation: nt,
    isPresenting: st,
    focusShape: (O) => {
      var W;
      const V = n.current.find((ct) => ct.id === O), G = (W = e.current) == null ? void 0 : W.getBoundingClientRect();
      if (!V || !G) return;
      const Z = Tt(V), U = Mn(Z, G.width, G.height, x, b);
      I({ ...U, z: Math.min(U.z, 1) });
    },
    autoLayout: () => ed(n.current, p, () => X("자동 배치 완료")),
    exportSvg: wt,
    exportPng: () => On(wt),
    exportSvgForSelection: yt,
    exportPngForSelection: () => On(yt),
    applyRemoteChanges: St,
    getSnapshot: () => ({ version: "canvas-v1", shapes: n.current, camera: o.current }),
    isInteracting: () => ((R == null ? void 0 : R.current.kind) ?? "none") !== "none" || !!(A != null && A.current) || ((vt == null ? void 0 : vt.current.length) ?? 0) > 0,
    loadSnapshot: (O) => nd(O, {
      controlled: l,
      past: c,
      future: v,
      setLocalShapes: Y,
      setCamera: I,
      selectNow: w,
      setEditingId: k
    })
  }), [
    ut,
    D,
    F,
    wt,
    yt,
    p,
    E,
    y,
    b,
    x,
    u,
    d,
    S,
    w,
    I,
    k,
    Y,
    g,
    C,
    X,
    h,
    l,
    $,
    z,
    nt,
    st,
    St
  ]);
}
function ad({
  containerRef: t,
  editorRef: e,
  shapesRef: n,
  selectedRef: r,
  editingIdRef: o,
  interactionRef: i,
  applyInteraction: a,
  toolRef: s,
  keyboardSelectRef: f,
  past: m,
  future: c,
  textualTypes: v,
  setIsSpaceDown: l,
  setEditingId: y,
  setShapes: x,
  setAnnouncement: b,
  commit: d,
  deleteSelection: g,
  selectNow: u,
  onDirty: p,
  onToolChange: w,
  viewActionsRef: S,
  createId: h,
  selectionActions: C,
  addMindMapChild: Y,
  addMindMapSibling: I,
  presentingRef: k,
  presentationActionsRef: X
}) {
  const $ = Dt((E, D) => {
    const F = r.current;
    F.size !== 0 && d((R) => R.map((A) => {
      var vt;
      return F.has(A.id) && !A.locked ? {
        ...A,
        x: A.x + E,
        y: A.y + D,
        points: (vt = A.points) == null ? void 0 : vt.map(([z, nt]) => [z + E, nt + D])
      } : A;
    }));
  }, [d, r]);
  Wt(() => {
    const E = (z) => {
      const nt = z;
      return !!nt && (nt.tagName === "INPUT" || nt.tagName === "TEXTAREA" || nt.isContentEditable);
    }, D = (z) => z instanceof Element && !!z.closest("input, select, button, textarea, option, label, [data-canvas-control]"), F = (z, nt) => {
      const st = z == null ? void 0 : z.closest("[data-canvas-page-shortcuts]");
      return !!st && (nt === document.body || nt instanceof HTMLElement && st.contains(nt) && nt.matches("[data-canvas-tools] button, [data-canvas-pen-palette] button"));
    }, R = (z) => {
      var U, W, ct, Xt, Mt, T, _, tt, K, $t, ht, Ct, Nt, L, q, at, bt, Ot, Ft, xe, oe, Qt;
      if (z.defaultPrevented || z.isComposing) return;
      const nt = fr(z), st = t.current, St = document.activeElement, ut = z.target instanceof Node && !!(st != null && st.contains(z.target)), wt = !!st && (St === st || st.contains(St)), yt = F(st, z.target);
      if (!ut && !wt && !yt) return;
      if (k != null && k.current) {
        if (D(z.target) && (nt === "Space" || z.key === "Enter") || z.key === "Tab" || z.ctrlKey || z.metaKey || z.altKey) return;
        const j = Pc(z);
        if (j) {
          z.preventDefault();
          const rt = X == null ? void 0 : X.current;
          j === "next" ? (U = rt == null ? void 0 : rt.next) == null || U.call(rt) : j === "previous" ? (W = rt == null ? void 0 : rt.previous) == null || W.call(rt) : j === "first" ? (ct = rt == null ? void 0 : rt.first) == null || ct.call(rt) : j === "last" ? (Xt = rt == null ? void 0 : rt.last) == null || Xt.call(rt) : (Mt = rt == null ? void 0 : rt.end) == null || Mt.call(rt);
        } else D(z.target) || z.preventDefault();
        return;
      }
      if (D(z.target) && !yt || yt && z.target !== document.body && (nt === "Space" || z.key === "Enter" || z.key === "Tab" || z.key.startsWith("Arrow"))) return;
      if (nt === "Space" && !E(z.target)) {
        l(!0), z.preventDefault();
        return;
      }
      if (E(z.target)) {
        if (z.key === "Escape")
          z.preventDefault(), y(null), (T = e.current) == null || T.blur(), (_ = t.current) == null || _.focus();
        else if ((z.key === "Delete" || z.key === "Backspace") && !o.current) {
          const j = r.current;
          g(j) && z.preventDefault();
        }
        return;
      }
      const O = r.current, V = zc(z);
      if (V) {
        if (z.preventDefault(), V === "redo") {
          const j = c.current.pop();
          j && (m.current.push(n.current), x(j), p(), b("다시 실행"));
        } else {
          const j = m.current.pop();
          j && (c.current.push(n.current), x(j), p(), b("실행 취소"));
        }
        u(/* @__PURE__ */ new Set());
        return;
      }
      const G = !z.altKey && (z.metaKey || z.ctrlKey);
      if (G && !z.shiftKey && nt === "KeyC") {
        z.preventDefault(), C.copySelected();
        return;
      }
      if (G && nt === "KeyV") return;
      if (G && !z.shiftKey && nt === "KeyD") {
        z.preventDefault(), C.duplicateSelected();
        return;
      }
      if (G && nt === "KeyG") {
        if (z.preventDefault(), z.shiftKey)
          O.size > 0 && (d((j) => j.map((rt) => O.has(rt.id) ? { ...rt, groupId: void 0 } : rt)), b("그룹 해제됨"));
        else if (O.size > 1) {
          const j = h("g");
          d((rt) => rt.map((It) => O.has(It.id) ? { ...It, groupId: j } : It)), b(`${O.size}개 그룹화됨`);
        }
        return;
      }
      if (G && z.shiftKey && nt === "KeyL") {
        z.preventDefault(), O.size > 0 && C.toggleLocked();
        return;
      }
      if (G && !z.shiftKey && nt === "KeyA") {
        z.preventDefault(), u(new Set(n.current.map((j) => j.id))), b(`전체 ${n.current.length}개 선택됨`);
        return;
      }
      if (z.key === "Delete" || z.key === "Backspace") {
        g(O) && z.preventDefault();
        return;
      }
      if (z.altKey && !z.metaKey && !z.ctrlKey && (nt === "ArrowRight" || nt === "ArrowDown")) {
        if (z.repeat) {
          z.preventDefault();
          return;
        }
        if (nt === "ArrowRight" ? Y() : I()) {
          z.preventDefault();
          return;
        }
      }
      if (z.key.startsWith("Arrow")) {
        z.preventDefault();
        const j = z.shiftKey ? 10 : 1;
        z.key === "ArrowLeft" && $(-j, 0), z.key === "ArrowRight" && $(j, 0), z.key === "ArrowUp" && $(0, -j), z.key === "ArrowDown" && $(0, j);
        return;
      }
      if (z.key === "Tab" && !o.current && n.current.length > 0) {
        z.preventDefault();
        const j = ((tt = n.current.find((Pt) => O.has(Pt.id))) == null ? void 0 : tt.id) ?? null, rt = qu(n.current, j, z.shiftKey ? -1 : 1);
        if (!rt) return;
        u(/* @__PURE__ */ new Set([rt])), ($t = (K = S == null ? void 0 : S.current) == null ? void 0 : K.revealShape) == null || $t.call(K, rt);
        const It = n.current.find((Pt) => Pt.id === rt);
        It && b(`${It.type} 선택됨: ${Yn(It) || "내용 없음"}`);
        return;
      }
      if (G && !z.shiftKey && nt === "KeyF") {
        z.preventDefault(), (Ct = (ht = S == null ? void 0 : S.current) == null ? void 0 : ht.openFind) == null || Ct.call(ht);
        return;
      }
      if (z.altKey && !z.metaKey && !z.ctrlKey && nt === "Digit1") {
        z.preventDefault(), (L = (Nt = S == null ? void 0 : S.current) == null ? void 0 : Nt.fitAll) == null || L.call(Nt);
        return;
      }
      if (z.altKey && !z.metaKey && !z.ctrlKey && nt === "Digit2") {
        z.preventDefault(), (at = (q = S == null ? void 0 : S.current) == null ? void 0 : q.fitSelection) == null || at.call(q);
        return;
      }
      if (z.altKey && !z.metaKey && !z.ctrlKey && nt === "Digit3") {
        z.preventDefault(), (Ot = (bt = S == null ? void 0 : S.current) == null ? void 0 : bt.zoomMax) == null || Ot.call(bt);
        return;
      }
      if (!o.current && (nt === "BracketRight" || nt === "BracketLeft") && !z.metaKey && !z.ctrlKey && !z.altKey) {
        z.preventDefault(), (xe = (Ft = S == null ? void 0 : S.current) == null ? void 0 : Ft.smartZoom) == null || xe.call(Ft, nt === "BracketRight" ? 1 : -1);
        return;
      }
      if (z.key === "Enter" && O.size === 1) {
        const j = n.current.find((rt) => O.has(rt.id));
        j && !j.locked && v.includes(j.type) && (z.preventDefault(), y(j.id));
        return;
      }
      if (z.key === "Escape") {
        if (i.current.kind === "connect") {
          z.preventDefault(), a({ kind: "none" });
          return;
        }
        if (o.current) {
          z.preventDefault(), y(null), (oe = e.current) == null || oe.blur(), (Qt = t.current) == null || Qt.focus(), w("select");
          return;
        }
        u(/* @__PURE__ */ new Set()), w("select");
        return;
      }
      const Z = Nc(z);
      Z && (z.preventDefault(), yt && (st == null || st.focus({ preventScroll: !0 })), f.current = Z === "select", s.current = Z, w(Z));
    }, A = (z) => {
      t.current && fr(z) === "Space" && l(!1);
    }, vt = (z) => {
      const nt = t.current;
      if (!nt) return;
      const st = document.activeElement, St = st === nt || nt.contains(st), ut = z.target instanceof Node && nt.contains(z.target), wt = F(nt, z.target);
      if (!St && !ut && !wt || E(z.target) || E(st) || !wt && D(z.target)) return;
      const yt = _u(z.clipboardData);
      z.preventDefault(), C.pasteContent(yt).then((O) => {
        O || b("붙여넣을 내용이 없습니다");
      });
    };
    return window.addEventListener("keydown", R), window.addEventListener("keyup", A), document.addEventListener("paste", vt), () => {
      window.removeEventListener("keydown", R), window.removeEventListener("keyup", A), document.removeEventListener("paste", vt);
    };
  }, [
    Y,
    I,
    d,
    t,
    h,
    g,
    o,
    e,
    c,
    $,
    p,
    w,
    m,
    u,
    r,
    b,
    y,
    l,
    x,
    C,
    n,
    v,
    s,
    f
  ]);
}
function _n(t) {
  return t.pointerType === "pen";
}
function sd() {
  return typeof navigator < "u" && navigator.maxTouchPoints > 0 ? !0 : typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(any-pointer: coarse)").matches;
}
function cd(t, e) {
  return e && _n(t);
}
function ld(t, e) {
  return !t || _n(e);
}
function en(t, e) {
  return [(t[0] - e.x) * e.z, (t[1] - e.y) * e.z];
}
function Di(t, e, n, r, o, i) {
  if (r === "raw") {
    let c = t[t.length - 1];
    for (let v = 0; v < e.length; v++) {
      const l = e[v];
      if (t.length >= We.maxDrawPoints) return;
      if (!(c && l[0] === c[0] && l[1] === c[1])) {
        if (t.push(l), o) {
          const y = i == null ? void 0 : i[v], x = o.length > 0 ? o[o.length - 1] : 0.5;
          o.push(y !== void 0 && Number.isFinite(y) && y > 0 ? Math.min(1, y) : x);
        }
        c = l;
      }
    }
    return;
  }
  const a = Math.max(n, 0.1), s = 0.05 / a, f = 4 / a;
  let m = t[t.length - 1];
  for (const c of e) {
    if (!m) {
      t.push(c), m = c;
      continue;
    }
    const v = c[0] - m[0], l = c[1] - m[1], y = Math.hypot(v, l);
    if (y < s) continue;
    const x = Math.max(1, Math.ceil(y / f)), b = Math.min(x, We.maxDrawPoints - t.length);
    if (b <= 0) return;
    for (let d = 1; d <= b; d++) {
      const g = [
        m[0] + v * (d / x),
        m[1] + l * (d / x)
      ];
      t.push(g);
    }
    m = t[t.length - 1];
  }
}
function ud(t) {
  const e = (t.points ?? []).map(([s, f]) => [s, f]);
  if (e.length === 0) return t;
  let n = e[0][0], r = e[0][1], o = n, i = r;
  for (const [s, f] of e)
    n = Math.min(n, s), r = Math.min(r, f), o = Math.max(o, s), i = Math.max(i, f);
  const a = { ...t, points: e, x: n, y: r, w: o - n, h: i - r };
  return t.pressures && t.pressures.length === e.length ? a.pressures = [...t.pressures] : delete a.pressures, a;
}
function qr(t, e, n) {
  if (e.type !== "draw") return;
  const r = e.points ?? [];
  if (r.length === 0) return;
  const o = e.strokeWidth ?? 3, i = e.drawMode ?? "pen", a = Xn(e);
  if (t.save(), t.globalAlpha = i === "highlighter" ? 0.35 : 1, t.fillStyle = a, r.length === 1 && e.inkStyle === void 0) {
    const [c, v] = en(r[0], n);
    t.beginPath(), t.arc(c, v, Math.max(sr(o, i) * n.z, 0.5), 0, Math.PI * 2), t.fill(), t.restore();
    return;
  }
  if (typeof Path2D == "function") {
    const c = oo(e);
    t.scale(n.z, n.z), t.translate(-n.x, -n.y);
    const v = new Path2D(c.d);
    c.filled ? t.fill(v) : (t.strokeStyle = a, t.lineWidth = c.width, t.lineCap = "round", t.lineJoin = "round", t.stroke(v)), t.restore();
    return;
  }
  if (r.length === 1 || e.inkStyle === "raw" && r.every(([c, v]) => c === r[0][0] && v === r[0][1])) {
    const [c, v] = en(r[0], n);
    t.beginPath(), t.arc(c, v, sr(o, i) * n.z, 0, Math.PI * 2), t.fill(), t.restore();
    return;
  }
  if (ka(e)) {
    const c = Ma(r, e.pressures, o);
    if (c.length > 0) {
      t.beginPath();
      const [v, l] = en([c[0][0], c[0][1]], n);
      t.moveTo(v, l);
      for (let y = 1; y < c.length; y++) {
        const [x, b] = en([c[y][0], c[y][1]], n);
        t.lineTo(x, b);
      }
      t.closePath(), t.fill();
    }
    t.restore();
    return;
  }
  if (e.inkStyle === "raw") {
    t.beginPath();
    const c = r.map((y) => en(y, n));
    t.moveTo(c[0][0], c[0][1]);
    for (let y = 1; y < c.length - 1; y++) {
      const [x, b] = c[y], [d, g] = c[y + 1];
      t.quadraticCurveTo(x, b, (x + d) / 2, (b + g) / 2);
    }
    const [v, l] = c[c.length - 1];
    t.lineTo(v, l), t.strokeStyle = a, t.lineWidth = sr(o, i) * 2 * n.z, t.lineCap = "round", t.lineJoin = "round", t.stroke(), t.restore();
    return;
  }
  const s = ba(r, o, i);
  if (s.length === 0) {
    t.restore();
    return;
  }
  t.beginPath();
  const [f, m] = en([s[0][0], s[0][1]], n);
  t.moveTo(f, m);
  for (let c = 1; c < s.length; c++) {
    const [v, l] = en([s[c][0], s[c][1]], n);
    t.lineTo(v, l);
  }
  t.closePath(), t.fill(), t.restore();
}
function dd(t, e, n, r) {
  const o = Math.max(1, Math.min(2, r)), i = Math.max(1, Math.round(e * o)), a = Math.max(1, Math.round(n * o));
  return t.width !== i && (t.width = i), t.height !== a && (t.height = a), t.style.width = `${e}px`, t.style.height = `${n}px`, o;
}
function vr(t, e, n, r, o = 1, i = null, a = !1) {
  var m, c;
  if (!t) return;
  const s = a ? (m = t.getContext) == null ? void 0 : m.call(t, "2d", { desynchronized: !0 }) : (c = t.getContext) == null ? void 0 : c.call(t, "2d");
  if (!s) return;
  const f = Math.max(1, Math.min(2, o || 1));
  s.setTransform(1, 0, 0, 1, 0, 0), s.clearRect(0, 0, t.width, t.height), s.setTransform(f, 0, 0, f, 0, 0);
  for (const v of e) qr(s, v, r);
  if (n && qr(s, n, r), n && n.type === "draw" && i && i.length > 0 && n.points && n.points.length > 0) {
    const v = {
      ...n,
      points: [n.points[n.points.length - 1], ...i],
      pressures: void 0
    };
    qr(s, v, r);
  }
  s.setTransform(1, 0, 0, 1, 0, 0);
}
const fd = 400;
function hd({
  drawing: t,
  containerRef: e,
  editorRef: n,
  pointers: r,
  interactionRef: o,
  editingIdRef: i,
  cameraRef: a,
  shapesRef: s,
  selectedRef: f,
  toolRef: m,
  keyboardSelectRef: c,
  penModeRef: v,
  activeColorRef: l,
  drawColorRef: y,
  drawCustomColorRef: x,
  drawStrokeWidth: b,
  drawInkStyle: d,
  eraserSettings: g,
  fastPenInput: u,
  camera: p,
  shapes: w,
  selected: S,
  isSpaceDown: h,
  textualTypes: C,
  setShapes: Y,
  setEditingId: I,
  applyInteraction: k,
  selectNow: X,
  beginHistory: $,
  cancelHistory: E,
  commit: D,
  onToolChange: F,
  expandToGroups: R,
  toPage: A,
  createId: vt,
  liveStrokeCanvasRef: z,
  activeDrawRef: nt,
  pendingDrawsRef: st,
  setIsPenMode: St
}) {
  const ut = vt, wt = xt(null), yt = (T, _) => {
    var ht;
    const tt = ((ht = e.current) == null ? void 0 : ht.dataset.canvasActiveTool) === "text" ? "text" : m.current;
    if (tt !== "note" && tt !== "text") return;
    const K = A(T, _);
    if (tt === "text") {
      const Ct = new Map(s.current.map((L) => [L.id, L])), Nt = [...s.current].reverse().find((L) => C.includes(L.type) && Sn(L, K.x, K.y, a.current.z, Ct, s.current));
      if (Nt) {
        X(/* @__PURE__ */ new Set([Nt.id])), I(Nt.id), m.current = "select", F("select");
        return;
      }
    }
    const $t = tt === "note" ? { id: ut(), type: "note", x: K.x - 90, y: K.y - 90, w: 180, h: 180, color: "yellow", text: "" } : { id: ut(), type: "text", x: K.x, y: K.y - ln.h / 2, ...ln, text: "" };
    D((Ct) => [...Ct, $t]), X(/* @__PURE__ */ new Set([$t.id])), I($t.id), m.current = "select", F("select");
  };
  Wt(() => {
    const T = (tt) => {
      var K;
      v.current || tt.target instanceof Element && tt.target.closest('[role="textbox"], [data-canvas-inspector], [data-canvas-find], [data-canvas-minimap], [data-canvas-floating-bar]') || (K = e.current) != null && K.contains(tt.target) && yt(tt.clientX, tt.clientY);
    }, _ = (tt) => {
      var K;
      v.current && (tt.target instanceof Element && tt.target.closest("[data-canvas-editor]") || (tt.preventDefault(), (K = window.getSelection()) == null || K.removeAllRanges()));
    };
    return window.addEventListener("click", T, !0), document.addEventListener("selectstart", _, !0), () => {
      window.removeEventListener("click", T, !0), document.removeEventListener("selectstart", _, !0);
    };
  }, [e, v]);
  const O = () => {
    const [T, _] = [...r.current.values()], tt = a.current;
    k({
      kind: "pinch",
      startDist: Math.hypot(_.x - T.x, _.y - T.y) || 1,
      startZoom: tt.z,
      startMidX: (T.x + _.x) / 2,
      startMidY: (T.y + _.y) / 2,
      camX: tt.x,
      camY: tt.y
    });
  };
  return { onPointerDown: (T) => {
    var xe, oe, Qt;
    let _ = m.current;
    const tt = T.target instanceof Element ? T.target : T.currentTarget;
    if (_n(T) && i.current !== null && tt.closest("[data-canvas-editor]")) return;
    const K = A(T.clientX, T.clientY), $t = f.current;
    let ht;
    if ((_ === "select" || _ === "lasso") && $t.size && !T.shiftKey) {
      const j = w.filter((Bt) => $t.has(Bt.id)), rt = j.find((Bt) => Bt.type === "draw" && !Bt.locked), It = rt && kn(j), Pt = 8 / p.z;
      It && K.x >= It.minX - Pt && K.x <= It.maxX + Pt && K.y >= It.minY - Pt && K.y <= It.maxY + Pt && (ht = rt);
    }
    const Ct = T.currentTarget.hasPointerCapture(T.pointerId) || tt.hasPointerCapture(T.pointerId);
    if (_ !== "text" && !v.current && cd(T, Ct || sd()) && (E(), r.current.clear(), nt.current = null, vr(
      z.current,
      st.current,
      null,
      a.current,
      window.devicePixelRatio || 1,
      null,
      u
    ), k({ kind: "none" }), !c.current && !ht && _ !== "lasso" && _ !== "draw" && _ !== "highlighter" && _ !== "eraser" && _ !== "rect" && _ !== "frame" && _ !== "hand" && (_ = "draw", m.current = "draw", F("draw")), St(!0)), v.current && T.pointerType === "touch") {
      if (T.cancelable && T.preventDefault(), o.current.kind !== "none") return;
      r.current.set(T.pointerId, { x: T.clientX, y: T.clientY });
      try {
        T.currentTarget.setPointerCapture(T.pointerId);
      } catch {
      }
      r.current.size === 2 && O();
      return;
    }
    if (!ld(v.current, T)) {
      T.cancelable && T.preventDefault();
      return;
    }
    _n(T) && o.current.kind === "drawing" && t.finish(), v.current && _n(T) && (o.current.kind === "none" || o.current.kind === "pinch") && (r.current.clear(), k({ kind: "none" }));
    const Nt = T.target instanceof Element ? T.target : null, L = !!(Nt != null && Nt.closest("[data-canvas-editor]")) && i.current !== null;
    r.current.set(T.pointerId, { x: T.clientX, y: T.clientY });
    const q = o.current;
    if (q.kind === "drawing" && q.pointerId !== T.pointerId) {
      r.current.delete(T.pointerId);
      return;
    }
    !L && T.cancelable && T.preventDefault();
    const at = T.currentTarget;
    try {
      at.setPointerCapture(T.pointerId);
    } catch {
    }
    if (r.current.size === 2) {
      O();
      return;
    }
    if (r.current.size > 2) return;
    if (T.button === 1 || h || _ === "hand" || T.button === 0 && _ === "select" && T.altKey) {
      k({ kind: "pan", startX: T.clientX, startY: T.clientY, camX: p.x, camY: p.y });
      return;
    }
    if (T.button !== 0) return;
    if (L || (I(null), (xe = n.current) == null || xe.blur(), (oe = e.current) == null || oe.focus()), _ === "draw" || _ === "highlighter") {
      const j = new Map(w.map((Pt) => [Pt.id, Pt])), rt = [...w].reverse().find((Pt) => Pt.type === "note" && Sn(Pt, K.x, K.y, p.z, j, w)), It = {
        id: ut(),
        type: "draw",
        x: K.x,
        y: K.y,
        w: 0,
        h: 0,
        points: [[K.x, K.y]],
        color: y.current,
        ...x.current ? { strokeColor: x.current } : {},
        strokeWidth: b,
        inkStyle: d,
        drawMode: _ === "highlighter" ? "highlighter" : "pen",
        ...rt ? { parentId: rt.id } : {},
        // Real stylus pressure shapes raw pen ink. Mouse, touch and the
        // highlighter keep an even width, as does smoothed ink.
        ...T.pointerType === "pen" && T.pressure > 0 && d === "raw" && _ === "draw" ? { pressures: [Math.min(1, T.pressure)] } : {}
      };
      t.start(It, T);
      return;
    }
    if (_ === "arrow" || _ === "frame" || Cc.includes(_)) {
      const j = _, rt = _ === "arrow" ? { id: ut(), type: "arrow", x: K.x, y: K.y, w: 0, h: 0, color: l.current } : _ === "frame" ? { id: ut(), type: "frame", x: K.x, y: K.y, w: 0, h: 0, text: "프레임" } : { id: ut(), type: j, x: K.x, y: K.y, w: 0, h: 0, color: l.current, text: "" };
      $(), Y((It) => [...It, rt]), k({ kind: "creating", id: rt.id, startX: K.x, startY: K.y });
      return;
    }
    if (_ === "note" || _ === "text") {
      yt(T.clientX, T.clientY);
      return;
    }
    if (_ === "eraser") {
      $();
      const j = g ?? bn, rt = bo[j.size] ?? Ia, It = { inkOnly: j.inkOnly, wholeStroke: j.wholeStroke };
      Y((Pt) => pl(Pt, K.x, K.y, rt, p.z, It)), k({ kind: "erasing", lastX: K.x, lastY: K.y, radius: rt, ...It });
      return;
    }
    if (_ === "lasso" && !ht) {
      wt.current = null, k({
        kind: "lasso",
        points: [{ x: K.x, y: K.y }],
        baseSelection: [...$t],
        additive: T.shiftKey
      });
      return;
    }
    const bt = new Map(w.map((j) => [j.id, j])), Ot = i.current ? w.find((j) => j.id === i.current) : void 0, Ft = L && Ot ? Ot : ht ?? [...w].reverse().find((j) => Sn(j, K.x, K.y, p.z, bt, w));
    if (!Ft)
      wt.current = null;
    else {
      const j = Date.now(), rt = !T.shiftKey && C.includes(Ft.type) && ((Qt = wt.current) == null ? void 0 : Qt.id) === Ft.id && j - wt.current.time < fd, It = rt && !Ft.locked ? Ft.id : void 0;
      wt.current = rt ? null : { id: Ft.id, time: j };
      const Pt = T.shiftKey ? new Set($t).add(Ft.id) : $t.has(Ft.id) ? $t : /* @__PURE__ */ new Set([Ft.id]), Bt = R(Pt);
      X(Bt);
      const le = /* @__PURE__ */ new Map(), ue = new Set(w.filter((At) => !At.locked).map((At) => At.id));
      for (const At of w) {
        if (At.locked) continue;
        const te = At.parentId !== void 0 && Bt.has(At.parentId) && ue.has(At.parentId);
        (Bt.has(At.id) || te) && le.set(At.id, At);
      }
      for (const At of w) {
        if (At.type !== "frame" || At.locked || !Bt.has(At.id)) continue;
        const te = Tt(At);
        for (const Gt of w) {
          if (Gt.id === At.id || Gt.locked || le.has(Gt.id)) continue;
          const Vt = me(Gt);
          Vt.x >= te.minX && Vt.x <= te.maxX && Vt.y >= te.minY && Vt.y <= te.maxY && le.set(Gt.id, Gt);
        }
      }
      if (le.size === 0) return;
      $(), k({ kind: "move", startX: K.x, startY: K.y, origin: le, editOnReleaseId: It });
      return;
    }
    T.shiftKey || X(/* @__PURE__ */ new Set()), k({
      kind: "marquee",
      startX: K.x,
      startY: K.y,
      curX: K.x,
      curY: K.y,
      screenStartX: T.clientX,
      screenStartY: T.clientY
    });
  }, onResizeHandleDown: (T, _, tt) => {
    _.locked || (T.stopPropagation(), r.current.set(T.pointerId, { x: T.clientX, y: T.clientY }), $(), k({ kind: "resize", id: _.id, handle: tt, start: _ }));
  }, onRotateHandleDown: (T, _) => {
    if (T.stopPropagation(), _.locked) return;
    r.current.set(T.pointerId, { x: T.clientX, y: T.clientY });
    const tt = A(T.clientX, T.clientY), K = me(_);
    $(), k({
      kind: "rotate",
      id: _.id,
      startAngle: Math.atan2(tt.y - K.y, tt.x - K.x),
      startRotation: _.rotation ?? 0
    });
  }, onSelectionRotateHandleDown: (T) => {
    T.stopPropagation(), T.cancelable && T.preventDefault();
    const _ = s.current, tt = [...f.current].filter((ht) => _.some((Ct) => Ct.id === ht && !Ct.locked)), K = Ha(_, new Set(tt));
    if (!K) return;
    r.current.set(T.pointerId, { x: T.clientX, y: T.clientY });
    try {
      T.currentTarget.setPointerCapture(T.pointerId);
    } catch {
    }
    const $t = A(T.clientX, T.clientY);
    $(), k({ kind: "rotate-selection", ids: tt, pivot: K, startAngle: Math.atan2($t.y - K.y, $t.x - K.x), start: _ });
  }, onConnectHandleDown: (T, _) => {
    T.stopPropagation(), r.current.set(T.pointerId, { x: T.clientX, y: T.clientY });
    const tt = A(T.clientX, T.clientY);
    k({ kind: "connect", fromId: _.id, toX: tt.x, toY: tt.y, hoverId: null });
  }, onBendHandleDown: (T, _) => {
    T.stopPropagation(), !_.locked && (r.current.set(T.pointerId, { x: T.clientX, y: T.clientY }), $(), k({ kind: "bend", id: _.id }));
  }, onOrthogonalSegmentHandleDown: (T, _, tt) => {
    T.stopPropagation(), r.current.set(T.pointerId, { x: T.clientX, y: T.clientY }), !_.locked && ($(), k({ kind: "orthogonal-segment", id: _.id, segmentIndex: tt }));
  }, onArrowEndpointDown: (T, _, tt) => {
    T.stopPropagation(), !_.locked && (r.current.set(T.pointerId, { x: T.clientX, y: T.clientY }), $(), k({ kind: "arrow-endpoint", id: _.id, endpoint: tt, hoverId: null }));
  } };
}
function pd({
  pointers: t,
  interactionRef: e,
  cameraRef: n,
  toPage: r,
  shapesRef: o,
  setShapes: i,
  setEditingId: a,
  setEraserPos: s,
  setGuides: f,
  setAnnouncement: m,
  applyInteraction: c,
  selectNow: v,
  expandToGroups: l,
  endHistory: y,
  commit: x,
  onToolChange: b,
  createId: d,
  drawing: g
}) {
  const u = d;
  Wt(() => {
    const p = (w) => {
      var h, C;
      if (!t.current.delete(w.pointerId)) return;
      try {
        (C = (h = w.target) == null ? void 0 : h.releasePointerCapture) == null || C.call(h, w.pointerId);
      } catch {
      }
      const S = e.current;
      if (S.kind !== "none") {
        if (S.kind === "pinch") {
          t.current.size < 2 && c({ kind: "none" });
          return;
        }
        if (f([]), S.kind === "lasso") {
          if (w.type === "pointerup") {
            const Y = r(w.clientX, w.clientY), I = S.points[S.points.length - 1], k = I && Math.hypot(Y.x - I.x, Y.y - I.y) > 1e-9 ? [...S.points, Y] : S.points, X = k.length >= 3 ? o.current.filter((E) => !E.locked && sl(me(E), k)).map((E) => E.id) : [], $ = S.additive ? S.baseSelection : [];
            v(l(/* @__PURE__ */ new Set([...$, ...X]))), m(X.length > 0 ? `${X.length}개 올가미 선택됨` : "올가미 안에 선택할 항목이 없습니다");
          }
          c({ kind: "none" });
          return;
        }
        if (S.kind === "erasing") {
          if (w.type === "pointerup") {
            const Y = r(w.clientX, w.clientY);
            i((I) => yo(
              I,
              { x: S.lastX, y: S.lastY },
              Y,
              S.radius,
              n.current.z,
              S
            ));
          }
          s(null), y(), c({ kind: "none" });
          return;
        }
        if (S.kind === "connect") {
          const I = o.current.find((R) => R.id === S.fromId);
          if (c({ kind: "none" }), !I) return;
          const k = { x: S.toX, y: S.toY }, X = me(I);
          if (!S.hoverId && Math.hypot(k.x - X.x, k.y - X.y) < 30) return;
          const $ = [];
          let E = S.hoverId, D = null;
          if (!E) {
            const R = ko(
              I,
              { x: k.x - Math.abs(I.w) / 2, y: k.y - Math.abs(I.h) / 2 },
              u()
            );
            $.push(R), D = R, E = R.id;
          }
          const F = Sr(I.id, E, u());
          $.push(F), x((R) => [...R, ...$]), D ? (v(/* @__PURE__ */ new Set([D.id])), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (A) => {
            A();
          })(() => a(D.type === "image" ? null : D.id)), m("개체 생성 및 연결됨")) : (v(/* @__PURE__ */ new Set([F.id])), typeof requestAnimationFrame == "function" ? requestAnimationFrame(() => a(F.id)) : a(F.id), m("연결 생성됨"));
          return;
        }
        if (S.kind === "bend") {
          y(), c({ kind: "none" });
          return;
        }
        if (S.kind === "drawing") {
          g.finish(w);
          return;
        }
        if (S.kind === "creating") {
          i((Y) => {
            const I = Y.map(($) => {
              if ($.id !== S.id) return $;
              const E = Math.abs($.w) < 4 && Math.abs($.h) < 4 ? {
                ...$,
                w: $.type === "arrow" ? 200 : $.type === "frame" ? 480 : 180,
                h: $.type === "arrow" ? 0 : $.type === "frame" ? 320 : 120
              } : $;
              if (E.type === "arrow") return E;
              const D = ce(E);
              return { ...E, x: D.minX, y: D.minY, w: D.maxX - D.minX, h: D.maxY - D.minY };
            }), k = I.findIndex(($) => $.id === S.id), X = I[k];
            if ((X == null ? void 0 : X.type) === "rect" && (Math.abs(Y[k].w) >= 4 || Math.abs(Y[k].h) >= 4)) {
              const $ = I.findIndex((E) => {
                if (E.type !== "draw" || E.parentId) return !1;
                const D = ce(E);
                return D.minX >= X.x && D.maxX <= X.x + X.w && D.minY >= X.y && D.maxY <= X.y + X.h;
              });
              $ >= 0 && $ < k && (I.splice(k, 1), I.splice($, 0, X));
            }
            return I;
          }), y(), v(/* @__PURE__ */ new Set([S.id])), b("select"), c({ kind: "none" });
          return;
        }
        if ((S.kind === "move" || S.kind === "resize" || S.kind === "rotate" || S.kind === "rotate-selection" || S.kind === "orthogonal-segment" || S.kind === "arrow-endpoint") && y(), S.kind === "move" && S.editOnReleaseId && w.type === "pointerup") {
          const Y = r(w.clientX, w.clientY);
          Math.hypot(Y.x - S.startX, Y.y - S.startY) * n.current.z <= Ml && a(S.editOnReleaseId);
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
    d,
    g,
    y,
    e,
    b,
    t,
    v,
    l,
    m,
    a,
    f,
    s,
    i,
    o,
    r,
    x
  ]);
}
function Mo() {
  return typeof navigator > "u" ? !1 : /iPad|iPhone|iPod/.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
}
function fo(t) {
  let e = [];
  if (!Mo() && typeof t.getCoalescedEvents == "function")
    try {
      e = t.getCoalescedEvents();
    } catch {
    }
  return [...e, t].filter((n) => Number.isFinite(n.clientX) && Number.isFinite(n.clientY));
}
function md({
  objectSnapEnabled: t,
  containerRef: e,
  pointers: n,
  interactionRef: r,
  cameraRef: o,
  shapesRef: i,
  setCamera: a,
  setShapes: s,
  setEraserPos: f,
  setGuides: m,
  applyInteraction: c,
  selectNow: v,
  expandToGroups: l,
  toPage: y,
  drawing: x
}) {
  Wt(() => {
    const b = (d) => {
      var w, S;
      if (!n.current.has(d.pointerId)) return;
      n.current.set(d.pointerId, { x: d.clientX, y: d.clientY });
      const g = r.current;
      if (g.kind === "none") return;
      const u = o.current;
      if (g.kind === "pinch") {
        if (n.current.size < 2) return;
        const [h, C] = [...n.current.values()], Y = Math.hypot(C.x - h.x, C.y - h.y) || 1, I = (h.x + C.x) / 2, k = (h.y + C.y) / 2, X = (w = e.current) == null ? void 0 : w.getBoundingClientRect();
        if (!X) return;
        const $ = Math.min(kl, Math.max(wl, g.startZoom * (Y / g.startDist))), E = g.camX + (g.startMidX - X.left) / g.startZoom, D = g.camY + (g.startMidY - X.top) / g.startZoom;
        a({ x: E - (I - X.left) / $, y: D - (k - X.top) / $, z: $ });
        return;
      }
      if (g.kind === "pan") {
        a({
          x: g.camX - (d.clientX - g.startX) / u.z,
          y: g.camY - (d.clientY - g.startY) / u.z,
          z: u.z
        });
        return;
      }
      const p = y(d.clientX, d.clientY);
      if (g.kind === "erasing") {
        const h = fo(d).map((I) => y(I.clientX, I.clientY)), C = [{ x: g.lastX, y: g.lastY }, ...h];
        s((I) => {
          let k = I;
          for (let X = 1; X < C.length; X++)
            k = yo(k, C[X - 1], C[X], g.radius, u.z, g);
          return k;
        });
        const Y = h.at(-1);
        Y && (f(Y), c({ ...g, lastX: Y.x, lastY: Y.y }));
        return;
      }
      if (g.kind === "connect") {
        const h = i.current, C = new Map(h.map((I) => [I.id, I])), Y = [...h].reverse().find((I) => I.id !== g.fromId && mr.includes(I.type) && Sn(I, p.x, p.y, u.z, C, h));
        c({ ...g, toX: p.x, toY: p.y, hoverId: (Y == null ? void 0 : Y.id) ?? null });
        return;
      }
      if (g.kind === "bend") {
        const h = i.current, C = h.find((F) => F.id === g.id);
        if (!C) return;
        const Y = we(C, new Map(h.map((F) => [F.id, F])), h), I = Y.end.x - Y.start.x, k = Y.end.y - Y.start.y, X = Math.hypot(I, k) || 1, $ = (Y.start.x + Y.end.x) / 2, E = (Y.start.y + Y.end.y) / 2, D = (p.x - $) * (-k / X) + (p.y - E) * (I / X);
        s((F) => F.map((R) => R.id === g.id ? { ...R, bend: D } : R));
        return;
      }
      if (g.kind === "orthogonal-segment") {
        const h = i.current, C = h.find((D) => D.id === g.id);
        if (!C) return;
        const Y = we(C, new Map(h.map((D) => [D.id, D])), h), I = Y.routing === "orthogonal" ? Y.pathPoints : void 0;
        if (!I || I.length < 2) return;
        const k = I[g.segmentIndex], X = I[g.segmentIndex + 1];
        if (!k || !X) return;
        const $ = k.x === X.x ? p.x : p.y, E = Fc(I, g.segmentIndex, $);
        s((D) => D.map((F) => F.id === g.id ? { ...F, routing: "orthogonal", orthogonalVariant: void 0, orthogonalWaypoints: E.slice(1, -1).map((R) => ({ x: R.x, y: R.y })) } : F));
        return;
      }
      if (g.kind === "arrow-endpoint") {
        const h = i.current, C = h.find((E) => E.id === g.id);
        if (!C) return;
        const Y = new Map(h.map((E) => [E.id, E])), I = we(C, Y, h), k = g.endpoint === "start" ? I.end : I.start, X = [...h].reverse().find((E) => E.id !== C.id && mr.includes(E.type) && Sn(E, p.x, p.y, u.z, Y, h)), $ = X ? an(X, k.x, k.y) : { x: p.x, y: p.y };
        c({ ...g, hoverId: (X == null ? void 0 : X.id) ?? null }), s((E) => E.map((D) => {
          if (D.id !== C.id) return D;
          const F = g.endpoint === "start" ? $ : k, R = g.endpoint === "end" ? $ : k;
          return {
            ...D,
            x: F.x,
            y: F.y,
            w: R.x - F.x,
            h: R.y - F.y,
            fromId: g.endpoint === "start" ? X == null ? void 0 : X.id : D.fromId,
            toId: g.endpoint === "end" ? X == null ? void 0 : X.id : D.toId
          };
        }));
        return;
      }
      if (g.kind === "marquee") {
        c({ ...g, curX: p.x, curY: p.y });
        const h = Math.min(g.startX, p.x), C = Math.max(g.startX, p.x), Y = Math.min(g.startY, p.y), I = Math.max(g.startY, p.y), k = Math.min(g.screenStartX, d.clientX), X = Math.max(g.screenStartX, d.clientX), $ = Math.min(g.screenStartY, d.clientY), E = Math.max(g.screenStartY, d.clientY), D = /* @__PURE__ */ new Map();
        (S = e.current) == null || S.querySelectorAll("[data-canvas-shape-id]").forEach((R) => {
          const A = R.dataset.canvasShapeId;
          A && D.set(A, R.getBoundingClientRect());
        });
        const F = i.current.filter((R) => {
          if (R.locked) return !1;
          const A = D.get(R.id);
          if (A)
            return A.right >= k && A.left <= X && A.bottom >= $ && A.top <= E;
          const vt = Tt(R);
          return vt.maxX >= h && vt.minX <= C && vt.maxY >= Y && vt.minY <= I;
        }).map((R) => R.id);
        v(l(new Set(F)));
        return;
      }
      if (g.kind === "lasso") {
        const h = 2 / Math.max(u.z, 0.1);
        let C = g.points;
        for (const Y of fo(d)) {
          const I = y(Y.clientX, Y.clientY), k = C[C.length - 1];
          (!k || Math.hypot(I.x - k.x, I.y - k.y) >= h) && (C = [...C, I]);
        }
        C !== g.points && c({ ...g, points: C });
        return;
      }
      if (g.kind === "move") {
        let h = p.x - g.startX, C = p.y - g.startY;
        const Y = g.origin;
        if (t) {
          const I = (() => {
            let $ = 1 / 0, E = 1 / 0, D = -1 / 0, F = -1 / 0;
            return Y.forEach((R) => {
              const A = Tt({ ...R, x: R.x + h, y: R.y + C });
              $ = Math.min($, A.minX), E = Math.min(E, A.minY), D = Math.max(D, A.maxX), F = Math.max(F, A.maxY);
            }), { minX: $, minY: E, maxX: D, maxY: F };
          })(), k = i.current.filter(($) => !Y.has($.id)), X = ml(I, k, u.z);
          h += X.dx, C += X.dy, m(X.guides);
        } else
          m([]);
        s((I) => I.map((k) => {
          var $;
          const X = Y.get(k.id);
          return X ? {
            ...k,
            x: X.x + h,
            y: X.y + C,
            points: ($ = X.points) == null ? void 0 : $.map(([E, D]) => [E + h, D + C]),
            ...X.type === "arrow" && X.orthogonalWaypoints ? { orthogonalWaypoints: X.orthogonalWaypoints.map((E) => ({ x: E.x + h, y: E.y + C })) } : {}
          } : k;
        }));
        return;
      }
      if (g.kind === "drawing") {
        if (g.pointerId !== d.pointerId) return;
        x.move(d);
        return;
      }
      if (g.kind === "creating") {
        s((h) => h.map((C) => C.id === g.id ? { ...C, w: p.x - g.startX, h: p.y - g.startY } : C));
        return;
      }
      if (g.kind === "rotate") {
        const h = i.current.find((k) => k.id === g.id);
        if (!h) return;
        const C = me(h), Y = Math.atan2(p.y - C.y, p.x - C.x);
        let I = g.startRotation + (Y - g.startAngle);
        d.shiftKey && (I = Math.round(I / (Math.PI / 12)) * (Math.PI / 12)), s((k) => k.map((X) => X.id === g.id ? { ...X, rotation: I } : X));
        return;
      }
      if (g.kind === "rotate-selection") {
        const { pivot: h } = g;
        let C = Math.atan2(p.y - h.y, p.x - h.x) - g.startAngle;
        d.shiftKey && (C = Math.round(C / (Math.PI / 12)) * (Math.PI / 12));
        const Y = new Set(g.ids), I = new Map(lo(g.start, Y, C, h).filter((k, X) => k !== g.start[X]).map((k) => [k.id, k]));
        s((k) => k.map((X) => I.get(X.id) ?? X));
        return;
      }
      if (g.kind === "resize") {
        const { start: h, handle: C } = g, Y = hr(h, p.x, p.y);
        s((I) => I.map((k) => {
          if (k.id !== h.id) return k;
          let { x: X, y: $, w: E, h: D } = h;
          if (C.includes("e") && (E = Math.max(20, Y.x - h.x)), C.includes("s") && (D = Math.max(20, Y.y - h.y)), C.includes("w")) {
            const F = h.x + h.w;
            X = Math.min(Y.x, F - 20), E = F - X;
          }
          if (C.includes("n")) {
            const F = h.y + h.h;
            $ = Math.min(Y.y, F - 20), D = F - $;
          }
          return { ...k, x: X, y: $, w: E, h: D, manualSize: k.type === "text" ? !0 : k.manualSize };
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
    l,
    r,
    t,
    n,
    v,
    i,
    y
  ]);
}
function xd(t) {
  md(t), pd(t);
}
const gd = Math.PI * 2;
function Hn(t, e) {
  return Math.hypot(t[0] - e[0], t[1] - e[1]);
}
function vd(t) {
  let e = 0;
  for (let n = 1; n < t.length; n++) e += Hn(t[n - 1], t[n]);
  return e;
}
function So(t, e, n) {
  const r = n[0] - e[0], o = n[1] - e[1], i = r * r + o * o;
  if (i === 0) return Hn(t, e);
  const a = Math.max(0, Math.min(1, ((t[0] - e[0]) * r + (t[1] - e[1]) * o) / i));
  return Math.hypot(t[0] - (e[0] + a * r), t[1] - (e[1] + a * o));
}
function ho(t, e) {
  if (t.length < 3) return [...t];
  let n = 0, r = 0;
  for (let a = 1; a < t.length - 1; a++) {
    const s = So(t[a], t[0], t[t.length - 1]);
    s > n && (n = s, r = a);
  }
  if (n <= e) return [t[0], t[t.length - 1]];
  const o = ho(t.slice(0, r + 1), e), i = ho(t.slice(r), e);
  return [...o.slice(0, -1), ...i];
}
function Fi(t, e) {
  let n = 0;
  for (const r of t) {
    let o = 1 / 0;
    for (let i = 0; i < e.length; i++)
      o = Math.min(o, So(r, e[i], e[(i + 1) % e.length]));
    n += o;
  }
  return n / t.length;
}
function Zr(t, e) {
  const n = [];
  for (let r = 0; r < t.length; r++) {
    const o = t[r], i = t[(r + 1) % t.length], a = Math.max(1, Math.ceil(Hn(o, i) / e));
    for (let s = 0; s < a; s++) {
      const f = s / a;
      n.push([o[0] + (i[0] - o[0]) * f, o[1] + (i[1] - o[1]) * f]);
    }
  }
  return n.push([t[0][0], t[0][1]]), n;
}
function Ai(t, e, n, r, o) {
  const i = [];
  for (let a = 0; a <= o; a++) {
    const s = a / o * gd;
    i.push([t + n * Math.cos(s), e + r * Math.sin(s)]);
  }
  return i;
}
function yd(t, e = 24) {
  const n = [];
  for (const Y of t) {
    const I = n[n.length - 1];
    (!I || Hn(I, Y) > 0.01) && n.push(Y);
  }
  if (n.length < 2) return null;
  let r = 1 / 0, o = 1 / 0, i = -1 / 0, a = -1 / 0;
  for (const [Y, I] of n)
    r = Math.min(r, Y), o = Math.min(o, I), i = Math.max(i, Y), a = Math.max(a, I);
  const s = i - r, f = a - o, m = Math.hypot(s, f);
  if (m < e) return null;
  const c = n[0], v = n[n.length - 1], l = vd(n), y = Hn(c, v);
  if (y >= m * 0.8 && Math.max(...n.map((I) => So(I, c, v))) <= Math.max(3, y * 0.07) && l <= y * 1.15)
    return { kind: "line", points: [[c[0], c[1]], [v[0], v[1]]] };
  if (y > Math.max(m * 0.25, 12) || n.length < 8) return null;
  const x = (r + i) / 2, b = (o + a) / 2, d = Math.max(s / 2, 1), g = Math.max(f / 2, 1);
  let u = 0;
  for (const [Y, I] of n) {
    const k = Math.hypot((Y - x) / d, (I - b) / g);
    u += Math.abs(k - 1) * Math.min(d, g);
  }
  u /= n.length;
  const p = [...n.slice(0, -1), c], w = ho(p, m * 0.09).slice(0, -1), S = w.length, h = S >= 3 ? Fi(n, w) : 1 / 0, C = Math.max(2, m / 60);
  if (S >= 3 && S <= 6 && h < u * 0.8 && h <= m * 0.05) {
    if (S === 4) {
      const Y = [[r, o], [i, o], [i, a], [r, a]];
      return Fi(n, Y) <= m * 0.06 ? { kind: "rectangle", points: Zr(Y, C) } : { kind: "rectangle", points: Zr(w, C) };
    }
    return { kind: S === 3 ? "triangle" : "polygon", points: Zr(w, C) };
  }
  if (u <= Math.min(d, g) * 0.18 + 2) {
    const Y = Math.abs(d - g) <= Math.max(d, g) * 0.15, I = (d + g) / 2;
    return Y ? { kind: "circle", points: Ai(x, b, I, I, 72) } : { kind: "ellipse", points: Ai(x, b, d, g, 72) };
  }
  return null;
}
const bd = 550, wd = 6, kd = 28;
function Md(t) {
  const e = xt(t);
  e.current = t;
  const n = xt([]), r = xt([]), o = xt([]), i = xt(null), a = xt(null), s = xt(null), f = xt(null), m = ze(() => {
    const c = () => {
      f.current !== null && clearTimeout(f.current), f.current = null;
    }, v = () => {
      var C;
      f.current = null;
      const u = e.current, p = s.current, w = u.activeDrawRef.current;
      if (!u.holdToShape || !p || p.snapped || (w == null ? void 0 : w.id) !== p.shapeId || !w.points) return;
      x(), b();
      const S = Math.max(u.cameraRef.current.z, 0.1), h = yd(w.points, kd / S);
      if (h) {
        if (p.snapped = !0, o.current = [], w.pressures && w.pressures.length > 0) {
          const Y = w.pressures.reduce((I, k) => I + k, 0) / w.pressures.length;
          w.pressures = h.points.map(() => Y);
        }
        w.points = h.points, y(), (C = u.onShapeRecognized) == null || C.call(u, h.kind);
      }
    }, l = (u, p) => {
      const w = s.current;
      !e.current.holdToShape || !w || w.snapped || w.anchor && Math.hypot(u - w.anchor.x, p - w.anchor.y) <= wd || (w.anchor = { x: u, y: p }, c(), f.current = setTimeout(v, bd));
    }, y = () => {
      const u = e.current;
      vr(
        u.liveStrokeCanvasRef.current,
        u.pendingDrawsRef.current,
        u.activeDrawRef.current,
        u.cameraRef.current,
        window.devicePixelRatio || 1,
        o.current,
        u.fastPenInput
      );
    }, x = () => {
      i.current !== null && cancelAnimationFrame(i.current), i.current = null;
    }, b = () => {
      var h;
      const u = e.current, p = u.activeDrawRef.current, w = n.current.splice(0), S = r.current.splice(0);
      (p == null ? void 0 : p.id) === ((h = s.current) == null ? void 0 : h.shapeId) && (p != null && p.points) && Di(
        p.points,
        w,
        u.cameraRef.current.z,
        p.type === "draw" ? p.inkStyle : void 0,
        p.pressures,
        S
      );
    }, d = () => {
      a.current = null;
      const u = e.current, p = u.pendingDrawsRef.current.filter((w) => !u.queuedDrawIdsRef.current.has(w.id));
      if (p.length !== 0) {
        for (const w of p) u.queuedDrawIdsRef.current.add(w.id);
        u.commitDrawBatch(p);
      }
    };
    return {
      start(u, p) {
        x(), n.current = [], r.current = [], o.current = [], c(), s.current = { shapeId: u.id, pointerId: p.pointerId, raw: !1, anchor: null, snapped: !1 }, e.current.activeDrawRef.current = u, e.current.applyInteraction({ kind: "drawing", id: u.id, pointerId: p.pointerId }), Number.isFinite(p.clientX) && Number.isFinite(p.clientY) && l(p.clientX, p.clientY), y();
      },
      move(u) {
        const p = e.current, w = s.current, S = p.activeDrawRef.current;
        if (!(!w || w.pointerId !== u.pointerId || (S == null ? void 0 : S.id) !== w.shapeId || !S.points || p.interactionRef.current.kind !== "drawing")) {
          if (u.type === "pointerrawupdate") {
            if (Mo()) return;
            w.raw = !0;
          } else if (w.raw)
            return;
          if (!w.snapped) {
            if (u.shiftKey) {
              x(), n.current = [], r.current = [], o.current = [];
              const h = p.toPage(u.clientX, u.clientY);
              S.points = [S.points[0], [h.x, h.y]], S.pressures && (S.pressures = [S.pressures[0], S.pressures[S.pressures.length - 1]]), y();
              return;
            }
            o.current = [];
            for (const h of fo(u)) {
              const C = p.toPage(h.clientX, h.clientY);
              n.current.push([C.x, C.y]), r.current.push(h.pointerType === "pen" && h.pressure > 0 ? h.pressure : Number.NaN);
            }
            if (p.fastPenInput && u.pointerType === "pen" && typeof u.getPredictedEvents == "function") {
              let h = [];
              try {
                h = u.getPredictedEvents();
              } catch {
                h = [];
              }
              const C = [];
              for (const Y of h) {
                if (!Number.isFinite(Y.clientX) || !Number.isFinite(Y.clientY)) continue;
                if (Math.hypot(Y.clientX - u.clientX, Y.clientY - u.clientY) > 24) break;
                const I = p.toPage(Y.clientX, Y.clientY);
                if (C.push([I.x, I.y]), C.length >= 4) break;
              }
              o.current = C;
            }
            Number.isFinite(u.clientX) && Number.isFinite(u.clientY) && l(u.clientX, u.clientY), i.current === null && (i.current = requestAnimationFrame(() => {
              i.current = null, b(), y();
            }));
          }
        }
      },
      finish: (u, p = !1) => {
        const w = s.current;
        if (u && (w == null ? void 0 : w.pointerId) !== u.pointerId) return;
        const S = e.current;
        c(), x(), o.current = [], w != null && w.snapped && (n.current = []), w != null && w.snapped && (r.current = []), b();
        const h = S.activeDrawRef.current;
        if (w && (h == null ? void 0 : h.id) === w.shapeId && h.points) {
          if (!w.snapped && (u == null ? void 0 : u.type) === "pointerup" && Number.isFinite(u.clientX) && Number.isFinite(u.clientY)) {
            const C = S.toPage(u.clientX, u.clientY);
            Di(
              h.points,
              [[C.x, C.y]],
              S.cameraRef.current.z,
              h.type === "draw" ? h.inkStyle : void 0,
              h.pressures,
              [Number.NaN]
            );
          }
          S.pendingDrawsRef.current.push(ud(h)), S.activeDrawRef.current = null, S.pointers.current.delete(w.pointerId), S.interactionRef.current.kind === "drawing" && S.applyInteraction({ kind: "none" }), y();
        }
        s.current = null, p ? (a.current !== null && cancelAnimationFrame(a.current), d()) : a.current === null && (a.current = requestAnimationFrame(d));
      },
      cancel() {
        var w;
        c(), x(), n.current = [], r.current = [], o.current = [];
        const u = e.current, p = s.current;
        p && ((w = u.activeDrawRef.current) == null ? void 0 : w.id) === p.shapeId && (u.activeDrawRef.current = null, u.pointers.current.delete(p.pointerId), u.interactionRef.current.kind === "drawing" && u.applyInteraction({ kind: "none" }), y()), s.current = null;
      }
    };
  }, []);
  return Wt(() => {
    const c = t.containerRef.current, v = (b) => {
      b.target === c && e.current.pointers.current.has(b.pointerId) && !(c != null && c.hasPointerCapture(b.pointerId)) && m.finish(b);
    }, l = () => {
      m.finish(void 0, !0);
      const b = e.current;
      b.interactionRef.current.kind === "pinch" && b.applyInteraction({ kind: "none" }), b.interactionRef.current.kind === "none" && b.pointers.current.clear();
    }, y = () => {
      document.visibilityState === "hidden" && l();
    }, x = (b) => {
      b.key === "Escape" && s.current && b.target instanceof Node && (c != null && c.contains(b.target)) && (b.preventDefault(), m.cancel());
    };
    return window.addEventListener("pointerrawupdate", m.move), window.addEventListener("blur", l), window.addEventListener("keydown", x), document.addEventListener("visibilitychange", y), c == null || c.addEventListener("lostpointercapture", v), () => {
      window.removeEventListener("pointerrawupdate", m.move), window.removeEventListener("blur", l), window.removeEventListener("keydown", x), document.removeEventListener("visibilitychange", y), c == null || c.removeEventListener("lostpointercapture", v), i.current !== null && cancelAnimationFrame(i.current), a.current !== null && cancelAnimationFrame(a.current), f.current !== null && clearTimeout(f.current), f.current = null, i.current = null, a.current = null, n.current = [], s.current = null;
    };
  }, [m, t.containerRef]), m;
}
function Sd({ containerRef: t, penModeRef: e, toolRef: n }) {
  Wt(() => {
    const r = t.current;
    if (!r) return;
    const o = r.ownerDocument, i = o.defaultView, a = /* @__PURE__ */ new Set(), s = (c) => {
      const v = Array.from(c.changedTouches), l = c.type !== "touchstart" && v.some((u) => a.has(u.identifier));
      if (c.type !== "touchstart")
        for (const u of v) a.delete(u.identifier);
      if (c.type === "touchcancel") return;
      const y = c.target instanceof Element ? c.target : null;
      if (y != null && y.closest("button, input, textarea, select, a, [data-canvas-inspector], [data-canvas-pen-palette]")) return;
      const x = n.current, b = x === "draw" || x === "highlighter" || x === "eraser", d = v.some((u) => u.touchType === "stylus"), g = c.type === "touchstart" && Mo() && x !== "note" && x !== "text" && !(y != null && y.closest('[contenteditable="true"]')) && v.some((u) => {
        const p = u.radiusX || 0;
        return u.clientX - p < 10 || u.clientX + p > ((i == null ? void 0 : i.innerWidth) ?? 1 / 0) - 10;
      });
      if (!(!l && !e.current && !b && !d && !g)) {
        if (c.type === "touchstart")
          for (const u of v)
            Number.isFinite(u.identifier) && a.add(u.identifier);
        c.cancelable && c.preventDefault();
      }
    }, f = (c) => {
      const v = c.target instanceof Node && r.contains(c.target), l = o.activeElement && r.contains(o.activeElement);
      (v || l) && c.cancelable && c.preventDefault();
    }, m = { passive: !1, capture: !0 };
    for (const c of ["touchstart", "touchend", "touchcancel"])
      r.addEventListener(c, s, m);
    for (const c of ["gesturestart", "gesturechange", "gestureend"])
      o.addEventListener(c, f, m);
    return () => {
      for (const c of ["touchstart", "touchend", "touchcancel"])
        r.removeEventListener(c, s, !0);
      for (const c of ["gesturestart", "gesturechange", "gestureend"])
        o.removeEventListener(c, f, !0);
    };
  }, [t, e, n]);
}
const $d = {
  line: "직선",
  circle: "원",
  ellipse: "타원",
  triangle: "삼각형",
  rectangle: "사각형",
  polygon: "다각형"
};
function Cd({
  containerRef: t,
  editorRef: e,
  pointers: n,
  interactionRef: r,
  editingIdRef: o,
  cameraRef: i,
  shapesRef: a,
  selectedRef: s,
  toolRef: f,
  keyboardSelectRef: m,
  penModeRef: c,
  activeColorRef: v,
  drawColorRef: l,
  drawCustomColorRef: y,
  drawStrokeWidth: x,
  drawInkStyle: b,
  eraserSettings: d,
  holdToShape: g = !1,
  fastPenInput: u = !1,
  objectSnapEnabled: p,
  camera: w,
  shapes: S,
  selected: h,
  isSpaceDown: C,
  textualTypes: Y,
  setCamera: I,
  setShapes: k,
  setEditingId: X,
  setEraserPos: $,
  setGuides: E,
  setAnnouncement: D,
  applyInteraction: F,
  selectNow: R,
  beginHistory: A,
  endHistory: vt,
  cancelHistory: z,
  commit: nt,
  onToolChange: st,
  expandToGroups: St,
  toPage: ut,
  createId: wt,
  liveStrokeCanvasRef: yt,
  activeDrawRef: O,
  pendingDrawsRef: V,
  queuedDrawIdsRef: G,
  commitDrawBatch: Z,
  setIsPenMode: U
}) {
  Sd({ containerRef: t, penModeRef: c, toolRef: f });
  const W = Md({
    containerRef: t,
    pointers: n,
    interactionRef: r,
    cameraRef: i,
    toPage: ut,
    applyInteraction: F,
    liveStrokeCanvasRef: yt,
    activeDrawRef: O,
    pendingDrawsRef: V,
    queuedDrawIdsRef: G,
    commitDrawBatch: Z,
    holdToShape: g,
    fastPenInput: u,
    onShapeRecognized: (Xt) => D(`도형으로 바꿈: ${$d[Xt]}`)
  }), ct = hd({
    drawing: W,
    containerRef: t,
    editorRef: e,
    pointers: n,
    interactionRef: r,
    editingIdRef: o,
    cameraRef: i,
    shapesRef: a,
    selectedRef: s,
    toolRef: f,
    keyboardSelectRef: m,
    penModeRef: c,
    activeColorRef: v,
    drawColorRef: l,
    drawCustomColorRef: y,
    drawStrokeWidth: x,
    drawInkStyle: b,
    eraserSettings: d,
    fastPenInput: u,
    camera: w,
    shapes: S,
    selected: h,
    isSpaceDown: C,
    textualTypes: Y,
    setShapes: k,
    setEditingId: X,
    applyInteraction: F,
    selectNow: R,
    beginHistory: A,
    cancelHistory: z,
    commit: nt,
    onToolChange: st,
    expandToGroups: St,
    toPage: ut,
    createId: wt,
    liveStrokeCanvasRef: yt,
    activeDrawRef: O,
    pendingDrawsRef: V,
    setIsPenMode: U
  });
  return xd({
    objectSnapEnabled: p,
    drawing: W,
    containerRef: t,
    pointers: n,
    interactionRef: r,
    cameraRef: i,
    shapesRef: a,
    setCamera: I,
    setShapes: k,
    setEditingId: X,
    setEraserPos: $,
    setGuides: E,
    setAnnouncement: D,
    applyInteraction: F,
    selectNow: R,
    endHistory: vt,
    commit: nt,
    onToolChange: st,
    expandToGroups: St,
    toPage: ut,
    createId: wt
  }), ct;
}
function Id(t) {
  id(t);
  const e = xt(!1);
  t.toolRef.current !== "select" && (e.current = !1);
  const n = ze(() => ({
    get current() {
      return t.toolRef.current === "highlighter" ? "draw" : t.toolRef.current;
    },
    set current(r) {
      t.toolRef.current = r;
    }
  }), [t.toolRef]);
  return ad({ ...t, keyboardSelectRef: e, toolRef: n }), Cd({ ...t, keyboardSelectRef: e });
}
function Xd({
  isDarkMode: t,
  tool: e,
  isSpaceDown: n,
  interaction: r,
  zoom: o
}) {
  const i = n || r.kind === "pan" ? "grabbing" : e === "hand" ? "grab" : e === "draw" || e === "lasso" ? "crosshair" : e === "eraser" ? "cell" : e === "select" ? "default" : "crosshair", a = t ? lt.gridDark : lt.gridLight, s = 40 * o;
  return { cursor: i, gridColor: a, gridSize: s, strokeColorOf: (m) => m.strokeColor ? Xn(m) : m.color ? Et[m.color].border : t ? "var(--canvas-slate-200)" : lt.ink };
}
const nn = { width: 180, height: 120 };
function Yd({ shapes: t, camera: e, isDarkMode: n, viewSize: r, onCenter: o }) {
  const i = xt(null), a = xt(!1), s = (u) => {
    const p = Tt(u);
    return { x: p.minX, y: p.minY, width: p.maxX - p.minX, height: p.maxY - p.minY };
  }, f = t.length > 0 ? t.map(s).reduce((u, p) => ({
    x: Math.min(u.x, p.x),
    y: Math.min(u.y, p.y),
    width: Math.max(u.x + u.width, p.x + p.width) - Math.min(u.x, p.x),
    height: Math.max(u.y + u.height, p.y + p.height) - Math.min(u.y, p.y)
  })) : { x: 0, y: 0, width: 0, height: 0 }, m = {
    x: e.x,
    y: e.y,
    width: r.width / e.z,
    height: r.height / e.z
  }, c = Ic(f, m, nn), v = `translate(${c.origin.x} ${c.origin.y}) scale(${c.scale}) translate(${-c.world.x} ${-c.world.y})`, l = (u) => {
    const p = i.current;
    if (!p) return null;
    const w = p.getBoundingClientRect(), S = w.width > 0 ? nn.width / w.width : 1, h = w.height > 0 ? nn.height / w.height : 1;
    return c.toWorld({
      x: (u.clientX - w.left) * S,
      y: (u.clientY - w.top) * h
    });
  }, y = (u) => {
    u.stopPropagation(), u.preventDefault(), a.current = !0;
    try {
      u.currentTarget.setPointerCapture(u.pointerId);
    } catch {
    }
    const p = l(u);
    p && o(p);
  }, x = (u) => {
    if (!a.current) return;
    u.stopPropagation();
    const p = l(u);
    p && o(p);
  }, b = (u) => {
    u.stopPropagation(), a.current = !1;
  }, d = c.toMinimap(m);
  return /* @__PURE__ */ M(
    "div",
    {
      ref: i,
      "data-canvas-minimap": "true",
      role: "presentation",
      className: `absolute z-30 border rounded-lg overflow-hidden shadow-md cursor-crosshair ${n ? "bg-slate-900/90 border-slate-700" : "bg-white/90 border-slate-300"}`,
      style: { right: 12, bottom: 12, width: nn.width, height: nn.height },
      onPointerDown: y,
      onPointerMove: x,
      onPointerUp: b,
      onClick: (u) => u.stopPropagation(),
      children: /* @__PURE__ */ B("svg", { width: nn.width, height: nn.height, className: "block", children: [
        t.map((u) => {
          const p = s(u), w = c.toMinimap(p), S = u.color ? Et[u.color] : void 0;
          if (u.type === "draw") {
            const C = vo(u), Y = Xn(u);
            return /* @__PURE__ */ M(
              "path",
              {
                "data-canvas-minimap-shape": u.id,
                transform: v,
                d: C.d,
                opacity: C.opacity,
                fill: C.filled ? Y : "none",
                stroke: Y,
                strokeWidth: C.filled ? 0.6 : Math.max(0.8, C.width * c.scale),
                vectorEffect: "non-scaling-stroke",
                strokeLinejoin: "round",
                strokeLinecap: "round"
              },
              u.id
            );
          }
          const h = (S == null ? void 0 : S.bg) ?? lt.marqueeFill;
          return /* @__PURE__ */ M(
            "rect",
            {
              "data-canvas-minimap-shape": u.id,
              x: w.x,
              y: w.y,
              width: Math.max(1.5, w.width),
              height: Math.max(1.5, w.height),
              fill: h,
              stroke: n ? "#475569" : "#94a3b8",
              strokeWidth: 0.5,
              rx: 1
            },
            u.id
          );
        }),
        /* @__PURE__ */ M(
          "rect",
          {
            "data-canvas-minimap-view": "true",
            x: d.x,
            y: d.y,
            width: Math.max(2, d.width),
            height: Math.max(2, d.height),
            fill: "none",
            stroke: lt.blue,
            strokeWidth: 1.2
          }
        )
      ] })
    }
  );
}
const be = 180, cn = 24, fe = 24, He = 56;
function he(t, e, n, r, o, i, a) {
  return { id: t, type: "frame", x: n, y: r, w: o, h: i, text: e, ...a ? { color: a } : {} };
}
function Be(t, e, n, r, o = "yellow", i = be) {
  return { id: t, type: "note", x: n, y: r, w: i, h: i, color: o, text: e };
}
function zd() {
  const t = fe * 2 + be * 3 + cn * 2, e = He + 64;
  return [
    he("frame", "회의록", 0, 0, t, e + be + fe),
    { id: "title", type: "text", x: fe, y: He, w: t - fe * 2, h: 44, text: "회의 제목 · 날짜 · 참석자" },
    Be("agenda", "안건", fe, e, "yellow"),
    Be("decisions", "결정", fe + be + cn, e, "green"),
    Be("actions", "할 일", fe + (be + cn) * 2, e, "blue")
  ];
}
function Nd() {
  const t = ["월", "화", "수", "목", "금", "토", "일"], o = fe * 2 + 160 * t.length + 16 * (t.length - 1), i = He + 48 + 12 + 160 + fe, a = [he("frame", "주간 계획", 0, 0, o, i)];
  return t.forEach((s, f) => {
    const m = fe + f * 176;
    a.push({ id: `day-${f}`, type: "rect", x: m, y: He, w: 160, h: 48, color: f >= 5 ? "pink" : "grey", text: s }), a.push(Be(`plan-${f}`, "", m, He + 48 + 12, "yellow", 160));
  }), a;
}
function Pd() {
  const t = be + fe * 2 + 80, e = He + (be + cn) * 2 + fe + 40, n = 40, r = (t - be) / 2;
  return [
    he("todo", "할 일", 0, 0, t, e),
    he("doing", "진행 중", t + n, 0, t, e),
    he("done", "완료", (t + n) * 2, 0, t, e),
    Be("todo-1", "예: 자료 조사", r, He, "yellow"),
    Be("todo-2", "예: 초안 쓰기", r, He + be + cn, "yellow")
  ];
}
function Ed() {
  return [
    he("strengths", "강점 (S)", 0, 0, 400, 320, "green"),
    he("weaknesses", "약점 (W)", 424, 0, 400, 320, "red"),
    he("opportunities", "기회 (O)", 0, 344, 400, 320, "blue"),
    he("threats", "위협 (T)", 424, 344, 400, 320, "peach")
  ];
}
function Td() {
  return [
    he("keep", "Keep · 계속할 것", 0, 0, 360, 480, "green"),
    he("problem", "Problem · 문제", 392, 0, 360, 480, "red"),
    he("try", "Try · 시도할 것", 392 * 2, 0, 360, 480, "blue")
  ];
}
function Ld() {
  const i = [
    ["idea-1", 320, -130],
    ["idea-2", 320, 130],
    ["idea-3", -320, -130],
    ["idea-4", -320, 130]
  ], a = [
    { id: "topic", type: "rect", x: -200 / 2, y: -80 / 2, w: 200, h: 80, color: "purple", text: "주제" }
  ];
  return i.forEach(([s, f, m], c) => {
    a.push(Be(s, `생각 ${c + 1}`, f - 140 / 2, m - 140 / 2, "yellow", 140)), a.push(Sr("topic", s, `link-${c + 1}`));
  }), a;
}
const Bd = [
  { id: "meeting", name: "회의록", description: "안건 · 결정 · 할 일 메모가 있는 회의 기록판", build: zd },
  { id: "weekly", name: "주간 계획", description: "월요일부터 일요일까지 요일별 칸", build: Nd },
  { id: "kanban", name: "칸반", description: "할 일 · 진행 중 · 완료 세 칸", build: Pd },
  { id: "swot", name: "SWOT", description: "강점 · 약점 · 기회 · 위협 2×2", build: Ed },
  { id: "kpt", name: "회고 (KPT)", description: "Keep · Problem · Try 세 칸", build: Td },
  { id: "mindmap", name: "마인드맵", description: "가운데 주제와 생각 네 개", build: Ld }
], Dd = 50, Oi = 5;
function jd(t, e = "yellow") {
  return t.replace(/\r\n?/g, `
`).split(`
`).map((r) => r.trim()).filter((r) => r.length > 0).slice(0, Dd).map((r, o) => Be(
    `line-${o}`,
    r,
    o % Oi * (be + cn),
    Math.floor(o / Oi) * (be + cn),
    e
  ));
}
const ir = { minRows: 1, maxRows: 20, minCols: 1, maxCols: 10 }, _i = 160, Wi = 48;
function Ki(t, e, n) {
  return Number.isNaN(t) ? e : Math.min(n, Math.max(e, Math.round(t)));
}
function Rd(t, e) {
  const n = Ki(t, ir.minRows, ir.maxRows), r = Ki(e, ir.minCols, ir.maxCols), o = [];
  for (let i = 0; i < n; i += 1)
    for (let a = 0; a < r; a += 1)
      o.push({
        id: `cell-${i}-${a}`,
        type: "rect",
        x: a * _i,
        y: i * Wi,
        w: _i,
        h: Wi,
        groupId: "table",
        color: i === 0 ? "blue" : "grey",
        text: i === 0 ? `제목 ${a + 1}` : ""
      });
  return o;
}
if (typeof document < "u" && !document.querySelector("style[data-invoicex-canvas]")) {
  const t = document.createElement("style");
  t.setAttribute("data-invoicex-canvas", ""), t.textContent = Ec, document.head.appendChild(t);
}
const Oe = 0.1, Ce = 4, Hi = ["note", "card", "text", "rect", "ellipse", "triangle", "diamond", "hexagon", "star", "frame", "arrow"];
function Ja(t) {
  throw new Error(`Unhandled canvas shape: ${String(t)}.`);
}
function Bi(t, e, n) {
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
        return Ja(r);
    }
  });
}
function Jr(t, e, n) {
  return t.map((r) => e.has(r.id) && r.type === "draw" && !r.locked ? { ...r, ...n } : r);
}
function Fd(t, e) {
  const n = Math.min(...t.map((s) => s.x)), r = Math.min(...t.map((s) => s.y)), o = Math.max(...t.map((s) => s.x + s.w)), i = Math.max(...t.map((s) => s.y + s.h)), a = Math.max(1, e.split(`
`).length);
  return { x: n, y: r, w: Math.max(120, o - n), h: Math.max(44, Math.min(i - r, a * 40)) };
}
function ar(t = "s") {
  return `${t}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}
const Ud = As(function({
  boardIdentity: e = "standalone",
  isDarkMode: n,
  tool: r,
  activeColor: o,
  defaultActiveColor: i,
  onActiveColorChange: a,
  drawStrokeWidth: s,
  onDrawStrokeWidthChange: f,
  onToolChange: m,
  onDirty: c,
  onZoomChange: v,
  onSelectionChange: l,
  shapes: y,
  onShapesChange: x,
  peerCursors: b,
  onLocalCursor: d,
  renderDiagram: g,
  onRecognizeHandwriting: u,
  onSaveSelectionImage: p,
  onPresentationChange: w,
  drawInkStyle: S,
  onDrawInkStyleChange: h,
  objectSnapEnabled: C,
  onObjectSnapEnabledChange: Y,
  showGrid: I,
  onShowGridChange: k,
  showMinimap: X,
  onShowMinimapChange: $,
  fastPenInput: E,
  onFastPenInputChange: D,
  currentUserName: F
}, R) {
  var Ko, Ho, Bo, jo, Ro;
  const {
    drawInkStyle: A,
    objectSnapEnabled: vt,
    showGrid: z,
    minimapEnabled: nt,
    eraserSettings: st,
    holdToShape: St,
    fastPenInput: ut,
    selectInkStyle: wt,
    selectObjectSnap: yt,
    selectMinimap: O,
    selectEraserSettings: V,
    selectHoldToShape: G,
    selectFastPenInput: Z
  } = Su({
    drawInkStyle: S,
    onDrawInkStyleChange: h,
    objectSnapEnabled: C,
    onObjectSnapEnabledChange: Y,
    showGrid: I,
    onShowGridChange: k,
    showMinimap: X,
    onShowMinimapChange: $,
    fastPenInput: E,
    onFastPenInputChange: D
  }), {
    containerRef: U,
    editorRef: W,
    setLocalShapes: ct,
    controlled: Xt,
    shapes: Mt,
    setShapes: T,
    camera: _,
    setCamera: tt,
    cameraRef: K,
    selected: $t,
    selectedRef: ht,
    editingId: Ct,
    setEditingId: Nt,
    editingIdRef: L,
    interaction: q,
    interactionRef: at,
    applyInteraction: bt,
    isSpaceDown: Ot,
    setIsSpaceDown: Ft,
    guides: xe,
    setGuides: oe,
    announcement: Qt,
    setAnnouncement: j,
    showInspectorPalette: rt,
    setShowInspectorPalette: It,
    eraserPos: Pt,
    setEraserPos: Bt,
    isPenMode: le,
    setIsPenMode: ue,
    penModeRef: At,
    setActiveColor: te,
    activeColorRef: Gt,
    drawColor: Vt,
    setDrawColor: ge,
    drawColorRef: je,
    drawCustomColorRef: ke,
    drawCustomColor: un,
    setDrawCustomColor: Te,
    drawStrokeWidth: de,
    setDrawStrokeWidth: dn,
    installedFontFamilies: Re,
    pointers: ve,
    past: fn,
    future: N,
    selectNow: it,
    commit: pt,
    deleteSelection: ee,
    beginHistory: Me,
    endHistory: Le,
    cancelHistory: Ue,
    toPage: jn,
    viewportCentre: Q,
    expandToGroups: dt,
    toolRef: mt,
    shapesRef: et,
    liveStrokeCanvasRef: jt,
    activeDrawRef: ne,
    pendingDrawsRef: ye,
    queuedDrawIdsRef: Ge,
    commitDrawBatch: zn,
    applyRemoteChanges: Rn
  } = Pu({
    boardIdentity: e,
    tool: r,
    activeColor: o,
    defaultActiveColor: i,
    onActiveColorChange: a,
    controlledShapes: y,
    onShapesChange: x,
    onDirty: c,
    defaultDrawStrokeWidth: s
  }), Ve = ot.useRef(s);
  ot.useEffect(() => {
    s === void 0 || Ve.current === s || (Ve.current = s, dn(s));
  }, [s, dn]);
  const qe = ot.useRef(f);
  qe.current = f, ot.useEffect(() => {
    var P;
    (P = qe.current) == null || P.call(qe, de);
  }, [de]);
  const Nn = ot.useRef(null), [Pn, Se] = ot.useState(null);
  ot.useEffect(() => {
    r !== "draw" && r !== "highlighter" && r !== "eraser" && r !== "lasso" && Se(null);
  }, [r]);
  const [hn, zt] = ot.useState(!1), [Rt, pn] = ot.useState(""), [mn, Cr] = ot.useState(-1), $o = ot.useRef(null), En = ot.useMemo(() => Vu(Mt, Rt), [Mt, Rt]);
  ot.useEffect(() => {
    var P;
    hn && ((P = $o.current) == null || P.focus());
  }, [hn]);
  const De = () => {
    var J;
    const P = (J = U.current) == null ? void 0 : J.getBoundingClientRect();
    return { width: (P == null ? void 0 : P.width) ?? 0, height: (P == null ? void 0 : P.height) ?? 0 };
  }, Co = ot.useCallback((P, J) => {
    if (J.length === 0) return;
    const H = (P % J.length + J.length) % J.length;
    Cr(H);
    const ft = J[H];
    it(/* @__PURE__ */ new Set([ft]));
    const kt = et.current.find((Dn) => Dn.id === ft);
    if (!kt) return;
    const { width: Lt, height: _t } = De();
    if (Lt <= 0 || _t <= 0) return;
    const Yt = Tt(kt), Kt = Math.min(
      1,
      K.current.z,
      Math.max(Oe, Math.min(Lt / (Yt.maxX - Yt.minX + 160), _t / (Yt.maxY - Yt.minY + 160)))
    );
    tt(Ur(
      { x: (Yt.minX + Yt.maxX) / 2, y: (Yt.minY + Yt.maxY) / 2 },
      Lt,
      _t,
      Kt
    )), j(`${ft}로 이동`);
  }, [K, it, j, tt, et]), Qa = ot.useCallback((P) => {
    Co(mn + P, En);
  }, [mn, En, Co]), Io = ot.useCallback(() => {
    var P;
    zt(!1), (P = U.current) == null || P.focus();
  }, [U]), Ir = ot.useCallback(() => {
    const P = kn(et.current), { width: J, height: H } = De();
    !P || J <= 0 || H <= 0 || tt(Mn(P, J, H, Oe, Ce));
  }, [tt, et]), Xr = ot.useCallback(() => {
    const P = ht.current, J = kn(et.current.filter((kt) => P.has(kt.id))), { width: H, height: ft } = De();
    !J || H <= 0 || ft <= 0 || tt(Mn(J, H, ft, Oe, Ce));
  }, [ht, tt, et]), Yr = ot.useCallback(() => {
    const { width: P, height: J } = De(), H = K.current, ft = H.x + P / 2 / H.z, kt = H.y + J / 2 / H.z;
    tt({ x: ft - P / 2 / Ce, y: kt - J / 2 / Ce, z: Ce });
  }, [K, tt]), ts = ot.useCallback((P) => {
    const J = ht.current, H = et.current, { width: ft, height: kt } = De();
    if (H.length === 0 || ft <= 0 || kt <= 0) return;
    const Lt = Mn(kn(H), ft, kt, Oe, Ce).z, _t = kn(H.filter((Dn) => J.has(Dn.id))), Yt = _t ? Mn(_t, ft, kt, Oe, Ce).z : null, Kt = Xc(K.current.z, Lt, Yt, P);
    Kt && (Kt === "all" ? Ir() : Kt === "selection" ? Xr() : Yr());
  }, [K, Ir, Xr, ht, et, Yr]), es = ot.useCallback((P) => {
    const J = et.current.find((Lt) => Lt.id === P), { width: H, height: ft } = De();
    if (!J || H <= 0 || ft <= 0) return;
    const kt = Tt(J);
    Gu(kt, K.current, H, ft) || tt(Ur(
      { x: (kt.minX + kt.maxX) / 2, y: (kt.minY + kt.maxY) / 2 },
      H,
      ft,
      K.current.z
    ));
  }, [K, tt, et]), ns = ot.useCallback((P) => {
    const { width: J, height: H } = De();
    J <= 0 || H <= 0 || tt(Ur(P, J, H, K.current.z));
  }, [K, tt]), Xo = ot.useRef(void 0);
  Xo.current = {
    openFind: () => {
      Cr(-1), zt(!0);
    },
    fitAll: Ir,
    fitSelection: Xr,
    zoomMax: Yr,
    smartZoom: ts,
    revealShape: es
  };
  const [qt, Yo] = ot.useState(!1), [Un, zo] = ot.useState(0), Pe = ot.useRef(!1), xn = ot.useRef(0), Ze = ot.useRef(null), ie = ot.useRef({
    frames: [],
    restoreCamera: { x: -400, y: -300, z: 1 }
  }), $e = ot.useRef(w);
  $e.current = w;
  const No = 72, gn = ot.useCallback((P) => {
    var ft;
    const J = et.current.find((kt) => kt.id === P), H = (ft = U.current) == null ? void 0 : ft.getBoundingClientRect();
    !J || !H || H.width <= 0 || H.height <= No || tt(Ua(Tt(J), H.width, H.height - No, Oe, Ce, 24));
  }, [U, tt, et]), Je = ot.useCallback((P) => {
    const J = ie.current.frames;
    if (J.length === 0) return;
    const H = Math.max(0, Math.min(J.length - 1, P));
    xn.current = H, zo(H), gn(J[H].id), j(`${H + 1} / ${J.length} ${J[H].name}`.trim());
  }, [gn, j]), vn = ot.useCallback((P) => {
    Je(xn.current + P);
  }, [Je]), rs = ot.useCallback((P) => {
    var ft, kt;
    const J = uo(et.current);
    if (J.length === 0) {
      j("발표할 프레임이 없습니다");
      return;
    }
    let H = 0;
    if (P) {
      const Lt = J.findIndex((_t) => _t.id === P);
      Lt >= 0 && (H = Lt);
    }
    if (Pe.current) {
      ie.current.frames = J, Je(H);
      return;
    }
    ie.current.frames = J, ie.current.restoreCamera = { ...K.current }, it(/* @__PURE__ */ new Set()), Nt(null), zt(!1), Pe.current = !0, Yo(!0), (ft = $e.current) == null || ft.call($e, !0), Je(H), (kt = U.current) == null || kt.focus();
  }, [K, U, Je, it, j, Nt, et]), Tn = ot.useCallback(() => {
    var P, J;
    Pe.current && (Ze.current = null, Pe.current = !1, Yo(!1), tt(ie.current.restoreCamera), (P = $e.current) == null || P.call($e, !1), j("발표를 끝냈습니다"), (J = U.current) == null || J.focus());
  }, [U, j, tt]);
  ot.useEffect(() => {
    var kt;
    if (!Pe.current) return;
    const P = uo(Mt);
    if (P.length === 0) {
      Tn();
      return;
    }
    const J = (kt = ie.current.frames[xn.current]) == null ? void 0 : kt.id;
    ie.current.frames = P;
    const H = P.findIndex((Lt) => Lt.id === J), ft = H >= 0 ? H : Math.min(xn.current, P.length - 1);
    xn.current = ft, zo(ft), gn(P[ft].id);
  }, [gn, Mt, Tn]), ot.useEffect(() => () => {
    var P;
    Pe.current && (Pe.current = !1, (P = $e.current) == null || P.call($e, !1));
  }, []);
  const os = ot.useCallback(() => Pe.current, []), Po = ot.useRef(void 0);
  Po.current = {
    next: () => vn(1),
    previous: () => vn(-1),
    first: () => Je(0),
    last: () => Je(ie.current.frames.length - 1),
    end: Tn
  }, ot.useEffect(() => {
    if (!qt) return;
    const P = () => {
      const ft = ie.current.frames[xn.current];
      ft && gn(ft.id);
    }, J = U.current, H = typeof ResizeObserver < "u" && J ? new ResizeObserver(P) : null;
    return H && J && H.observe(J), window.addEventListener("resize", P), document.addEventListener("fullscreenchange", P), () => {
      H == null || H.disconnect(), window.removeEventListener("resize", P), document.removeEventListener("fullscreenchange", P);
    };
  }, [U, gn, qt]);
  const Gn = ot.useRef(/* @__PURE__ */ new Set()), is = ot.useCallback((P) => {
    if (P.pointerType === "touch") {
      if (Gn.current.add(P.pointerId), Gn.current.size > 1) {
        Ze.current = null;
        return;
      }
      Ze.current = { pointerId: P.pointerId, startX: P.clientX, startY: P.clientY };
      try {
        P.currentTarget.setPointerCapture(P.pointerId);
      } catch {
      }
    }
  }, []), as = ot.useCallback((P) => {
    Gn.current.delete(P.pointerId);
    const J = Ze.current;
    if (!J || J.pointerId !== P.pointerId) return;
    Ze.current = null;
    const H = P.clientX - J.startX, ft = P.clientY - J.startY;
    Math.abs(H) > 60 && Math.abs(H) > Math.abs(ft) && vn(H < 0 ? 1 : -1);
  }, [vn]), ss = ot.useCallback((P) => {
    var J;
    Gn.current.delete(P.pointerId), ((J = Ze.current) == null ? void 0 : J.pointerId) === P.pointerId && (Ze.current = null);
  }, []);
  pe(() => {
    const P = jt.current, J = U.current;
    if (!P || !J) return;
    const H = () => {
      const kt = dd(P, J.clientWidth, J.clientHeight, window.devicePixelRatio || 1), Lt = new Set(Mt.map((_t) => _t.id));
      ye.current = ye.current.filter((_t) => !Lt.has(_t.id));
      for (const _t of Lt) Ge.current.delete(_t);
      vr(P, ye.current, ne.current, K.current, kt, null, ut);
    };
    if (H(), typeof ResizeObserver > "u")
      return window.addEventListener("resize", H), () => window.removeEventListener("resize", H);
    const ft = new ResizeObserver(H);
    return ft.observe(J), window.addEventListener("resize", H), () => {
      ft.disconnect(), window.removeEventListener("resize", H);
    };
  }, [ne, _, K, U, jt, ye, Ge, Mt, ut]);
  const zr = Qu({
    containerRef: U,
    shapesRef: et,
    clipboardRef: Nn,
    selectedRef: ht,
    commit: pt,
    deleteSelection: ee,
    selectNow: it,
    setAnnouncement: j,
    createId: ar,
    viewportCentre: Q
  }), {
    inspectorSelection: Vn,
    inspectorShape: Ln,
    hoveredShapeId: cs,
    onContainerPointerMove: ls,
    onContainerPointerLeave: us
  } = Eu({
    containerRef: U,
    camera: _,
    interactionRef: at,
    toolRef: mt,
    pointers: ve,
    shapesRef: et,
    setCamera: tt,
    minZoom: Oe,
    maxZoom: Ce,
    shapes: Mt,
    selected: $t,
    editingId: Ct,
    textualTypes: Hi,
    onZoomChange: v,
    onSelectionChange: l,
    onLocalCursor: d,
    toPage: jn
  }), [Eo, Nr] = ot.useState(!1);
  ot.useEffect(() => {
    Ln || Nr(!1);
  }, [Ln]);
  const Pr = ot.useCallback((P) => {
    const J = new Set(ht.current);
    J.size !== 0 && pt((H) => Bi(H, J, P));
  }, [pt, ht]), ds = ot.useCallback((P) => {
    dn(P), Pr(P);
  }, [Pr]), fs = ot.useCallback((P) => {
    ge(P);
    const J = new Set(
      et.current.filter((H) => H.type === "draw" && ht.current.has(H.id)).map((H) => H.id)
    );
    J.size > 0 && pt((H) => Jr(H, J, { color: P, strokeColor: void 0 }));
  }, [pt, ht, ge, et]), hs = ot.useCallback((P) => {
    Te(P);
    const J = new Set(
      et.current.filter((H) => H.type === "draw" && ht.current.has(H.id)).map((H) => H.id)
    );
    J.size > 0 && pt((H) => Jr(H, J, { strokeColor: P }));
  }, [pt, ht, Te, et]), [Er, To] = ot.useState(!1), ps = ot.useCallback(async () => {
    if (!u || Er) return;
    const P = new Set(et.current.filter((H) => H.type === "draw" && !H.locked && ht.current.has(H.id)).map((H) => H.id));
    if (P.size === 0) return;
    const J = et.current.filter((H) => P.has(H.id));
    To(!0), j("손글씨 인식 중…");
    try {
      const H = await On(() => dr(et.current, P, !1));
      if (!H) {
        j("손글씨 이미지를 만들지 못했습니다");
        return;
      }
      const ft = (await u(H)).trim();
      if (!ft) {
        j("인식된 글자가 없습니다");
        return;
      }
      const kt = { id: ar(), type: "text", ...Fd(J, ft), text: ft };
      pt((Lt) => [...Lt.filter((_t) => !P.has(_t.id)), kt]), it(/* @__PURE__ */ new Set([kt.id])), j("글자로 변환됨");
    } catch {
      j("손글씨를 인식하지 못했습니다");
    } finally {
      To(!1);
    }
  }, [pt, u, Er, it, ht, j, et]), [Tr, Lo] = ot.useState(!1), ms = ot.useCallback(async () => {
    if (!p || Tr) return;
    const P = new Set(ht.current);
    if (P.size !== 0) {
      Lo(!0), j("이미지 만드는 중…");
      try {
        const J = await On(() => dr(et.current, P, !1));
        if (!J) {
          j("이미지를 만들지 못했습니다");
          return;
        }
        await p(J), j("이미지로 저장했습니다");
      } catch {
        j("이미지를 저장하지 못했습니다");
      } finally {
        Lo(!1);
      }
    }
  }, [p, Tr, ht, j, et]), xs = typeof navigator < "u" && typeof ((Ko = navigator.clipboard) == null ? void 0 : Ko.write) == "function" && typeof ClipboardItem < "u", gs = ot.useCallback(() => {
    const P = new Set(ht.current);
    if (P.size === 0) return;
    const J = On(() => dr(et.current, P, !1)).then((H) => {
      if (!H) throw new Error("No image");
      return H;
    });
    j("이미지 복사 중…"), navigator.clipboard.write([new ClipboardItem({ "image/png": J })]).then(() => j("이미지를 클립보드에 복사했습니다")).catch(() => j("이미지를 복사하지 못했습니다"));
  }, [ht, j, et]), qn = ot.useCallback((P, J) => {
    const H = ht.current;
    if (H.size !== 1) return !1;
    const ft = [...H][0], kt = et.current.find((Yt) => Yt.id === ft);
    if (!kt || kt.locked || !Mr(kt.type)) return !1;
    const Lt = P(et.current, kt, ar);
    return pt((Yt) => [...Yt, ...Lt.additions]), it(/* @__PURE__ */ new Set([Lt.nodeId])), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (Yt) => {
      Yt();
    })(() => Nt(Lt.nodeId)), j(J), !0;
  }, [pt, it, ht, j, Nt, et]), Do = ot.useCallback(() => qn(uu, "하위 가지 추가됨"), [qn]), Fo = ot.useCallback(() => qn(du, "같은 단계 추가됨"), [qn]), {
    onPointerDown: vs,
    onResizeHandleDown: ys,
    onRotateHandleDown: bs,
    onSelectionRotateHandleDown: ws,
    onConnectHandleDown: ks,
    onBendHandleDown: Ms,
    onOrthogonalSegmentHandleDown: Ss,
    onArrowEndpointDown: $s
  } = Id({
    ref: R,
    containerRef: U,
    viewActionsRef: Xo,
    editorRef: W,
    pointers: ve,
    interactionRef: at,
    cameraRef: K,
    shapesRef: et,
    toolRef: mt,
    penModeRef: At,
    activeColorRef: Gt,
    drawColorRef: je,
    drawCustomColorRef: ke,
    setDrawColor: ge,
    setActiveColor: te,
    drawStrokeWidth: de,
    drawInkStyle: A,
    eraserSettings: st,
    holdToShape: St,
    fastPenInput: ut,
    objectSnapEnabled: vt,
    setSelectedStrokeWidth: Pr,
    camera: _,
    shapes: Mt,
    selected: $t,
    isSpaceDown: Ot,
    setCamera: tt,
    setShapes: T,
    setEditingId: Nt,
    setEraserPos: Bt,
    setGuides: oe,
    setAnnouncement: j,
    applyInteraction: bt,
    selectNow: it,
    selectionActions: zr,
    past: fn,
    future: N,
    beginHistory: Me,
    endHistory: Le,
    cancelHistory: Ue,
    commit: pt,
    deleteSelection: ee,
    onDirty: c,
    onToolChange: m,
    controlled: Xt,
    isDarkMode: n,
    minZoom: Oe,
    maxZoom: Ce,
    textualTypes: Hi,
    selectedRef: ht,
    editingIdRef: L,
    setIsSpaceDown: Ft,
    viewportCentre: Q,
    setLocalShapes: ct,
    expandToGroups: dt,
    toPage: jn,
    createId: ar,
    addMindMapChild: Do,
    addMindMapSibling: Fo,
    setPenPanel: Se,
    liveStrokeCanvasRef: jt,
    activeDrawRef: ne,
    pendingDrawsRef: ye,
    queuedDrawIdsRef: Ge,
    commitDrawBatch: zn,
    setIsPenMode: ue,
    presentingRef: Pe,
    presentationActionsRef: Po,
    startPresentation: rs,
    stopPresentation: Tn,
    isPresenting: os,
    applyRemoteChanges: Rn
  }), { cursor: Cs, gridColor: Is, gridSize: Ao, strokeColorOf: Xs } = Xd({
    isDarkMode: n,
    tool: r === "highlighter" ? "draw" : r,
    isSpaceDown: Ot,
    interaction: q,
    zoom: _.z
  }), Lr = (P) => {
    const J = ht.current, H = L.current, ft = new Set(J);
    if (H && ft.add(H), ft.size === 0) return;
    const kt = "strokeWidth" in P, Lt = Object.keys(P).every((Yt) => Yt === "color" || Yt === "fillColor" || Yt === "strokeColor" || Yt === "strokeWidth");
    if (Vn.length > 0 && Vn.every((Yt) => Yt.type === "draw") && Lt) {
      const Yt = "color" in P ? P.color : void 0, Kt = "strokeWidth" in P ? P.strokeWidth : void 0;
      pt((Dn) => Jr(Dn, ft, {
        ...Yt !== void 0 ? { color: Yt } : {},
        ...Kt !== void 0 ? { strokeWidth: Kt } : {},
        // An explicit `strokeColor: undefined` clears the wheel colour.
        ..."strokeColor" in P ? { strokeColor: P.strokeColor } : {}
      }));
      return;
    }
    if (kt) {
      const Yt = P.strokeWidth;
      if (Yt !== void 0 && Object.keys(P).length === 1) {
        pt((Kt) => Bi(Kt, ft, Yt));
        return;
      }
    }
    pt((Yt) => Yt.map((Kt) => {
      if (!ft.has(Kt.id) || Kt.locked) return Kt;
      if (!kt) return { ...Kt, ...P };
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
          return Ja(Kt);
      }
    }));
  }, {
    commitEditorHtml: Ys,
    applyFormat: zs,
    applyList: Ns,
    onEditorKeyDown: Ps,
    applyCustomFontFamily: Es
  } = ku({
    editorRef: W,
    editingId: Ct,
    setShapes: T,
    setAnnouncement: j,
    onDirty: c,
    patchSelected: Lr
  }), { renderEditor: Ts, renderShapeBody: Ls } = bu({
    camera: _,
    editingId: Ct,
    isDarkMode: n,
    editorRef: W,
    commitEditorHtml: Ys,
    onEditorKeyDown: Ps,
    setShapes: T,
    onDirty: c,
    renderDiagram: g
  }), Oo = q.kind === "marquee" ? q : null, _o = q.kind === "lasso" ? q : null, Ds = ot.useCallback(() => {
    var P;
    ve.current.clear(), ne.current = null, bt({ kind: "none" }), vr(
      jt.current,
      ye.current,
      null,
      K.current,
      window.devicePixelRatio || 1,
      null,
      ut
    ), ue(!1), m("select"), (P = U.current) == null || P.focus();
  }, [
    ne,
    bt,
    K,
    U,
    ut,
    jt,
    m,
    ye,
    ve,
    ue
  ]), { shapeById: Wo, visiblePaintOrder: Dr } = wu({
    containerRef: U,
    shapesRef: et,
    shapes: Mt,
    camera: _,
    selected: $t,
    editingId: Ct,
    boardIdentity: e
  });
  return /* @__PURE__ */ B(
    "div",
    {
      ref: U,
      onPointerDown: qt ? is : vs,
      onPointerUp: qt ? as : void 0,
      onPointerCancel: qt ? ss : void 0,
      "data-canvas-presenting": qt ? "true" : void 0,
      onPointerMove: qt ? void 0 : ls,
      onPointerLeave: qt ? void 0 : us,
      role: "application",
      "data-canvas-board-id": e,
      "data-canvas-active-tool": r,
      "data-canvas-pen-mode": le ? "true" : "false",
      "data-canvas-camera-x": _.x,
      "data-canvas-camera-y": _.y,
      "data-canvas-camera-z": _.z,
      "aria-label": "무한 캔버스. Tab으로 개체 이동, Enter로 편집, 방향키로 위치 조정.",
      tabIndex: 0,
      className: "invoicex-canvas absolute inset-0 overflow-hidden touch-none select-none focus:outline-none",
      style: {
        userSelect: "none",
        WebkitUserSelect: "none",
        WebkitTouchCallout: "none",
        cursor: Cs,
        background: n ? lt.canvasDark : lt.canvasLight,
        backgroundImage: z ? `radial-gradient(${Is} 1px, transparent 1px)` : "none",
        backgroundSize: `${Ao}px ${Ao}px`,
        backgroundPosition: `${-_.x * _.z}px ${-_.y * _.z}px`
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
            children: Qt
          }
        ),
        /* @__PURE__ */ B("div", { className: "absolute inset-0", style: { isolation: "isolate", zIndex: 0 }, children: [
          /* @__PURE__ */ M(
            yl,
            {
              visiblePaintOrder: Dr,
              selected: $t,
              shapeById: Wo,
              allShapes: et.current,
              camera: _,
              interaction: q,
              eraserPos: Pt,
              eraserRadius: bo[st.size],
              guides: vt ? xe : [],
              marquee: Oo,
              lasso: _o,
              strokeColorOf: Xs
            }
          ),
          /* @__PURE__ */ M("canvas", { style: { zIndex: Dr.length + 1 }, ref: jt, "aria-hidden": "true", "data-canvas-live-strokes": "true", className: "absolute inset-0 w-full h-full pointer-events-none" }, ut ? "desync" : "sync"),
          /* @__PURE__ */ M(
            Wl,
            {
              visiblePaintOrder: Dr,
              selected: $t,
              editingId: Ct,
              camera: _,
              shapeById: Wo,
              allShapes: et.current,
              peerCursors: b,
              hoveredShapeId: cs,
              selectingArea: !!(Oo || _o),
              dotsEnabled: r === "select" && q.kind === "none",
              isDarkMode: n,
              renderEditor: Ts,
              renderShapeBody: Ls,
              setEditingId: Nt,
              onBendHandleDown: Ms,
              onOrthogonalSegmentHandleDown: Ss,
              onResizeHandleDown: ys,
              onRotateHandleDown: bs,
              onSelectionRotateHandleDown: ws,
              onConnectHandleDown: ks,
              onArrowEndpointDown: $s
            }
          )
        ] }),
        !qt && Ln && (Eo || !!Ct) && (r === "select" || r === "lasso") && /* @__PURE__ */ M(
          Zl,
          {
            shape: Ln,
            selection: Vn,
            selectionActions: zr,
            shapes: Mt,
            camera: _,
            canvasSize: { width: ((Ho = U.current) == null ? void 0 : Ho.clientWidth) ?? 380, height: ((Bo = U.current) == null ? void 0 : Bo.clientHeight) ?? 190 },
            isDarkMode: n,
            editing: !!Ct,
            showPalette: rt,
            installedFontFamilies: Re,
            setShowPalette: It,
            setActiveColor: te,
            patchSelected: Lr,
            applyFormat: zs,
            applyList: Ns,
            applyCustomFontFamily: Es,
            onClose: () => Nr(!1)
          }
        ),
        !qt && Ln && !Eo && !Ct && q.kind === "none" && (r === "select" || r === "lasso") && /* @__PURE__ */ M(
          gu,
          {
            selection: Vn,
            selectionActions: zr,
            onConvertInk: u ? ps : void 0,
            convertingInk: Er,
            onSaveImage: p ? ms : void 0,
            savingImage: Tr,
            onCopyImage: xs ? gs : void 0,
            addMindMapChild: Do,
            addMindMapSibling: Fo,
            currentUserName: F,
            camera: _,
            canvasSize: { width: ((jo = U.current) == null ? void 0 : jo.clientWidth) ?? 380, height: ((Ro = U.current) == null ? void 0 : Ro.clientHeight) ?? 190 },
            isDarkMode: n,
            setActiveColor: te,
            patchSelected: Lr,
            onOpenInspector: () => Nr(!0)
          }
        ),
        !qt && le && /* @__PURE__ */ M(vu, { isDarkMode: n, onExit: Ds }),
        !qt && /* @__PURE__ */ M(
          ou,
          {
            tool: r,
            activeColor: Vt,
            customColor: un,
            onSelectCustomColor: hs,
            drawStrokeWidth: de,
            drawInkStyle: A,
            objectSnapEnabled: vt,
            onSelectInkStyle: wt,
            onSelectObjectSnap: yt,
            openPanel: Pn,
            onOpenPanelChange: Se,
            isDarkMode: n,
            onSelectColor: fs,
            onSelectStrokeWidth: ds,
            onSelectTool: m,
            eraserSettings: st,
            onSelectEraserSettings: V,
            holdToShape: St,
            onSelectHoldToShape: G,
            fastPenInput: ut,
            onSelectFastPenInput: Z
          }
        ),
        hn && !qt && /* @__PURE__ */ B(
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
                  ref: $o,
                  "data-canvas-find-input": "true",
                  type: "text",
                  value: Rt,
                  onChange: (P) => {
                    pn(P.target.value), Cr(-1);
                  },
                  onKeyDown: (P) => {
                    P.key === "Enter" ? (P.preventDefault(), Qa(P.shiftKey ? -1 : 1)) : P.key === "Escape" && (P.preventDefault(), Io());
                  },
                  placeholder: "찾기",
                  "aria-label": "캔버스에서 찾기",
                  className: `w-56 bg-transparent outline-none text-sm ${n ? "placeholder-slate-500" : "placeholder-slate-400"}`
                }
              ),
              /* @__PURE__ */ M("span", { "data-canvas-find-count": "true", className: "text-xs opacity-60 tabular-nums min-w-8 text-center", children: En.length === 0 ? "0/0" : `${Math.min(mn + 1, En.length)}/${En.length}` }),
              /* @__PURE__ */ M(
                "button",
                {
                  type: "button",
                  onClick: Io,
                  "aria-label": "찾기 닫기",
                  className: "w-6 h-6 rounded text-sm opacity-60 hover:opacity-100",
                  children: "×"
                }
              )
            ]
          }
        ),
        !qt && /* @__PURE__ */ B("div", { className: "absolute z-30 right-3 bottom-3 flex flex-col items-end gap-1.5", children: [
          nt && Mt.length > 0 && /* @__PURE__ */ M(
            Yd,
            {
              shapes: Mt,
              camera: _,
              isDarkMode: n,
              onCenter: ns,
              viewSize: De()
            }
          ),
          /* @__PURE__ */ M(
            "button",
            {
              type: "button",
              "data-canvas-minimap-toggle": "true",
              onClick: () => O(!nt),
              "aria-pressed": nt,
              title: "미니맵 켜기/끄기",
              className: `h-6 px-2 rounded-md text-[10px] font-semibold border shadow-sm ${n ? "bg-slate-900/90 border-slate-700 text-slate-300 hover:bg-slate-800" : "bg-white/90 border-slate-300 text-slate-600 hover:bg-slate-50"} ${nt ? "" : "opacity-60"}`,
              children: "미니맵"
            }
          )
        ] }),
        qt && ie.current.frames.length > 0 && /* @__PURE__ */ B(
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
                { label: "이전 프레임", title: "이전 (← · PageUp · Shift+Space)", Icon: vc, off: Un === 0, run: () => vn(-1) },
                { label: "다음 프레임", title: "다음 (→ · Space · PageDown)", Icon: yc, off: Un === ie.current.frames.length - 1, run: () => vn(1) }
              ].map(({ label: P, title: J, Icon: H, off: ft, run: kt }, Lt) => {
                var _t;
                return /* @__PURE__ */ B(ot.Fragment, { children: [
                  Lt === 1 && /* @__PURE__ */ B("span", { className: "px-1 text-sm font-semibold tabular-nums whitespace-nowrap", style: { overflow: "hidden", textOverflow: "ellipsis", maxWidth: "40vw" }, children: [
                    Un + 1,
                    " / ",
                    ie.current.frames.length,
                    /* @__PURE__ */ B("span", { className: "opacity-70", children: [
                      " ",
                      ((_t = ie.current.frames[Un]) == null ? void 0 : _t.name) ?? ""
                    ] })
                  ] }),
                  /* @__PURE__ */ M(
                    "button",
                    {
                      type: "button",
                      "aria-label": P,
                      title: J,
                      "aria-disabled": ft,
                      className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${n ? "hover:bg-slate-800" : "hover:bg-slate-100"}`,
                      style: ft ? { opacity: 0.35 } : void 0,
                      onClick: () => {
                        ft || kt();
                      },
                      children: /* @__PURE__ */ M(H, { className: "w-4 h-4" })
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
                  onClick: Tn,
                  children: /* @__PURE__ */ M(po, { className: "w-4 h-4" })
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
  br as CANVAS_COLOR_KEYS,
  Xe as CANVAS_FONTS,
  Bd as CANVAS_TEMPLATES,
  Ud as InfiniteCanvas,
  Dd as MAX_NOTES_FROM_LINES,
  Cc as SHAPE_TOOLS,
  ir as TABLE_LIMITS,
  ur as applyCanvasChanges,
  Jr as applySelectedDrawStyle,
  Bi as applySelectedStrokeWidth,
  fr as canvasKeyCode,
  Kd as diagramTemplate,
  Hd as diffCanvasShapes,
  Hl as getInspectorGroups,
  Fd as inkTextBox,
  wo as isDiagramShape,
  Yu as isEmptyCanvasChanges,
  jd as notesFromLines,
  Rd as tableShapes
};
