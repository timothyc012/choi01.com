import { jsxs as B, Fragment as Ht, jsx as M } from "react/jsx-runtime";
import ot, { useRef as xt, useState as gt, useLayoutEffect as me, useEffect as Wt, useMemo as ze, useCallback as Dt, useImperativeHandle as Fs, forwardRef as As } from "react";
import { AlignStartHorizontal as ji, AlignCenterHorizontal as Ri, AlignEndHorizontal as Ui, Minus as Gi, Plus as Vi, ChevronDown as Os, AlignLeft as qi, AlignCenter as Zi, AlignRight as Ji, List as _s, ListOrdered as Ws, Bold as Ks, Italic as Hs, Underline as Bs, Group as Qi, Ungroup as js, Clipboard as Rs, Copy as to, Lock as ta, Trash2 as ea, ChevronsUp as Us, ArrowUp as na, ArrowDown as ra, ChevronsDown as Gs, ClipboardPaste as Vs, RotateCcw as qs, RotateCw as oa, Undo2 as Zs, GripVertical as Js, PenTool as ia, Highlighter as Qs, Eraser as tc, Lasso as ec, Settings2 as nc, Spline as rc, X as po, AlignCenterVertical as aa, AlignStartVertical as oc, AlignEndVertical as ic, AlignHorizontalSpaceAround as ac, AlignVerticalSpaceAround as sc, Link as cc, Tag as lc, ThumbsUp as uc, MessageSquare as dc, LockOpen as Go, MoreHorizontal as Vo, Workflow as fc, Rows as hc, ScanText as mc, ImageDown as pc, ClipboardCopy as xc, MousePointer2 as gc, ChevronLeft as vc, ChevronRight as yc } from "lucide-react";
import { k as sa, l as br, r as xo, a as Et, v as bc, d as Xe, s as wc, b as wr, f as ae, t as qo, j as kc, n as Mc, e as We, p as Sc, C as $c, S as Cc, m as Ic, q as Xc } from "./navigation-Dm4BkPra.js";
const Yc = "ㅁㅠㅊㅇㄷㄹㅎㅗㅑㅓㅏㅣㅡㅜㅐㅔㅂㄱㄴㅅㅕㅍㅈㅌㅛㅋ";
function hr(t) {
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
  const e = hr(t);
  return e === "KeyZ" ? t.shiftKey ? "redo" : "undo" : e === "KeyY" ? "redo" : null;
}
function Nc(t) {
  if (t.isComposing || t.altKey || t.ctrlKey || t.metaKey) return null;
  switch (hr(t)) {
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
const Ec = '.invoicex-canvas{position:relative;width:100%;height:100%;min-height:240px;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;outline:none;--canvas-slate-50: #f8fafc;--canvas-slate-100: #f1f5f9;--canvas-slate-200: #e2e8f0;--canvas-slate-300: #cbd5e1;--canvas-slate-400: #94a3b8;--canvas-slate-500: #64748b;--canvas-slate-600: #475569;--canvas-slate-700: #334155;--canvas-slate-800: #1e293b;--canvas-slate-900: #0f172a;--canvas-slate-950: #020617;--canvas-blue-50: #eff6ff;--canvas-blue-500: #3b82f6;--canvas-blue-600: #2563eb;--canvas-white: #fff;--canvas-slate-900-95: rgba(15,23,42,.95);--canvas-slate-900-90: rgba(15,23,42,.9);--canvas-slate-950-60: rgba(2,6,23,.6);--canvas-slate-950-70: rgba(2,6,23,.7);--canvas-white-95: rgba(255,255,255,.95);--canvas-white-90: rgba(255,255,255,.9);--canvas-white-10: rgba(255,255,255,.1);--canvas-blue-600-60: rgba(37,99,235,.6);--canvas-rose-500: #f43f5e;--canvas-rose-500-10: rgba(244,63,94,.1);--canvas-grid-dark: rgba(148,163,184,.16);--canvas-grid-light: rgba(100,116,139,.18);--canvas-shadow-sm: 0 1px 2px rgba(15,23,42,.12);--canvas-shadow-md: 0 4px 6px -1px rgba(15,23,42,.15);--canvas-shadow-lg: 0 10px 15px -3px rgba(15,23,42,.2);--canvas-shadow-xl: 0 20px 25px -5px rgba(15,23,42,.2), 0 8px 10px -6px rgba(15,23,42,.1)}.invoicex-canvas,.invoicex-canvas *,.invoicex-canvas *:before,.invoicex-canvas *:after{box-sizing:border-box}.invoicex-canvas *{-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}.invoicex-canvas input,.invoicex-canvas textarea,.invoicex-canvas [contenteditable=true],.invoicex-canvas [contenteditable=true] *{-webkit-user-select:text;user-select:text}.invoicex-canvas a{-webkit-touch-callout:initial}.invoicex-canvas .absolute{position:absolute}.invoicex-canvas .relative{position:relative}.invoicex-canvas .inset-0{top:0;right:0;bottom:0;left:0}.invoicex-canvas .top-0{top:0}.invoicex-canvas .top-4{top:1rem}.invoicex-canvas .left-0{left:0}.invoicex-canvas .left-1\\/2{left:50%}.invoicex-canvas .right-0{right:0}.invoicex-canvas .right-4{right:1rem}.invoicex-canvas .bottom-0{bottom:0}.invoicex-canvas .bottom-4{bottom:1rem}.invoicex-canvas .right-safe-4{right:max(1rem,env(safe-area-inset-right))}.invoicex-canvas .bottom-safe-4{bottom:max(1rem,env(safe-area-inset-bottom))}.invoicex-canvas .w-full{width:100%}.invoicex-canvas .h-full{height:100%}.invoicex-canvas .w-px{width:1px}.invoicex-canvas .h-px{height:1px}.invoicex-canvas .w-5{width:1.25rem}.invoicex-canvas .h-5{height:1.25rem}.invoicex-canvas .w-6{width:1.5rem}.invoicex-canvas .w-3{width:.75rem}.invoicex-canvas .h-3{height:.75rem}.invoicex-canvas .min-w-8{min-width:2rem}.invoicex-canvas .min-w-9{min-width:2.25rem}.invoicex-canvas .w-56{width:14rem}.invoicex-canvas .w-64{width:16rem}.invoicex-canvas .min-w-6{min-width:1.5rem}.invoicex-canvas .max-h-48{max-height:12rem}.invoicex-canvas .w-7{width:1.75rem}.invoicex-canvas .min-h-11{min-height:2.75rem}.invoicex-canvas .w-24{width:6rem}.invoicex-canvas .flex{display:flex}.invoicex-canvas .inline-flex{display:inline-flex}.invoicex-canvas .flex-1{flex:1 1 0%}.invoicex-canvas .flex-col{flex-direction:column}.invoicex-canvas .flex-wrap{flex-wrap:wrap}.invoicex-canvas .items-center{align-items:center}.invoicex-canvas .items-end{align-items:flex-end}.invoicex-canvas .justify-center{justify-content:center}.invoicex-canvas .justify-between{justify-content:space-between}.invoicex-canvas .gap-0\\.5{gap:.125rem}.invoicex-canvas .gap-1{gap:.25rem}.invoicex-canvas .gap-1\\.5{gap:.375rem}.invoicex-canvas .gap-2{gap:.5rem}.invoicex-canvas .block{display:block}.invoicex-canvas .hidden{display:none}.invoicex-canvas .p-1{padding:.25rem}.invoicex-canvas .p-0\\.5{padding:.125rem}.invoicex-canvas .p-2{padding:.5rem}.invoicex-canvas .p-2\\.5{padding:.625rem}.invoicex-canvas .p-3{padding:.75rem}.invoicex-canvas .p-4{padding:1rem}.invoicex-canvas .px-1{padding-left:.25rem;padding-right:.25rem}.invoicex-canvas .px-1\\.5{padding-left:.375rem;padding-right:.375rem}.invoicex-canvas .px-2{padding-left:.5rem;padding-right:.5rem}.invoicex-canvas .px-2\\.5{padding-left:.625rem;padding-right:.625rem}.invoicex-canvas .px-3{padding-left:.75rem;padding-right:.75rem}.invoicex-canvas .px-3\\.5{padding-left:.875rem;padding-right:.875rem}.invoicex-canvas .py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.invoicex-canvas .py-1{padding-top:.25rem;padding-bottom:.25rem}.invoicex-canvas .py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.invoicex-canvas .py-2{padding-top:.5rem;padding-bottom:.5rem}.invoicex-canvas .pt-1\\.5{padding-top:.375rem}.invoicex-canvas .pt-2{padding-top:.5rem}.invoicex-canvas .pl-2{padding-left:.5rem}.invoicex-canvas .pr-2{padding-right:.5rem}.invoicex-canvas .pr-7{padding-right:1.75rem}.invoicex-canvas .mt-0\\.5{margin-top:.125rem}.invoicex-canvas .mt-1{margin-top:.25rem}.invoicex-canvas .mt-2{margin-top:.5rem}.invoicex-canvas .mb-2{margin-bottom:.5rem}.invoicex-canvas .mr-1{margin-right:.25rem}.invoicex-canvas .right-1\\.5{right:.375rem}.invoicex-canvas .top-10{top:2.5rem}.invoicex-canvas .overflow-hidden{overflow:hidden}.invoicex-canvas .overflow-y-auto{overflow-y:auto}.invoicex-canvas .overflow-visible{overflow:visible}.invoicex-canvas .overflow-x-auto{overflow-x:auto}.invoicex-canvas .whitespace-nowrap{white-space:nowrap}.invoicex-canvas .whitespace-pre-wrap{white-space:pre-wrap}.invoicex-canvas .break-words{overflow-wrap:break-word}.invoicex-canvas .touch-none{touch-action:none}.invoicex-canvas .select-none{user-select:none;-webkit-user-select:none}.invoicex-canvas .pointer-events-none{pointer-events:none}.invoicex-canvas .cursor-pointer{cursor:pointer}.invoicex-canvas .origin-top-left{transform-origin:top left}.invoicex-canvas .-translate-x-1\\/2{transform:translate(-50%)}.invoicex-canvas .object-contain{object-fit:contain}.invoicex-canvas .outline-none{outline:none}.invoicex-canvas .opacity-0{opacity:0}.invoicex-canvas .opacity-40{opacity:.4}.invoicex-canvas .opacity-70{opacity:.7}.invoicex-canvas .opacity-60{opacity:.6}.invoicex-canvas .font-medium{font-weight:500}.invoicex-canvas .font-semibold{font-weight:600}.invoicex-canvas .font-bold{font-weight:700}.invoicex-canvas .uppercase{text-transform:uppercase}.invoicex-canvas .tracking-widest{letter-spacing:.1em}.invoicex-canvas .tracking-wide{letter-spacing:.025em}.invoicex-canvas .text-center{text-align:center}.invoicex-canvas .tabular-nums{font-variant-numeric:tabular-nums}.invoicex-canvas .underline{text-decoration:underline}.invoicex-canvas .italic{font-style:italic}.invoicex-canvas .text-white{color:var(--canvas-white)}.invoicex-canvas .text-slate-100{color:var(--canvas-slate-100)}.invoicex-canvas .text-slate-200{color:var(--canvas-slate-200)}.invoicex-canvas .text-slate-300{color:var(--canvas-slate-300)}.invoicex-canvas .text-slate-400{color:var(--canvas-slate-400)}.invoicex-canvas .text-slate-500{color:var(--canvas-slate-500)}.invoicex-canvas .text-slate-700{color:var(--canvas-slate-700)}.invoicex-canvas .text-slate-800{color:var(--canvas-slate-800)}.invoicex-canvas .text-slate-900{color:var(--canvas-slate-900)}.invoicex-canvas .text-xs{font-size:.75rem;line-height:1rem}.invoicex-canvas .text-sm{font-size:.875rem;line-height:1.25rem}.invoicex-canvas .text-base{font-size:1rem;line-height:1.5rem}.invoicex-canvas .text-\\[10px\\]{font-size:10px;line-height:1.1}.invoicex-canvas .text-\\[11px\\]{font-size:11px;line-height:1.25rem}.invoicex-canvas .bg-white{background-color:var(--canvas-white)}.invoicex-canvas .bg-transparent{background-color:transparent}.invoicex-canvas .bg-blue-600{background-color:var(--canvas-blue-600)}.invoicex-canvas .bg-blue-500{background-color:var(--canvas-blue-500)}.invoicex-canvas .bg-blue-50{background-color:var(--canvas-blue-50)}.invoicex-canvas .bg-slate-50{background-color:var(--canvas-slate-50)}.invoicex-canvas .bg-slate-900\\/95{background-color:var(--canvas-slate-900-95)}.invoicex-canvas .bg-slate-900\\/90{background-color:var(--canvas-slate-900-90)}.invoicex-canvas .bg-slate-950\\/60{background-color:var(--canvas-slate-950-60)}.invoicex-canvas .bg-slate-950\\/70{background-color:var(--canvas-slate-950-70)}.invoicex-canvas .bg-white\\/95{background-color:var(--canvas-white-95)}.invoicex-canvas .bg-white\\/90{background-color:var(--canvas-white-90)}.invoicex-canvas .bg-slate-200{background-color:var(--canvas-slate-200)}.invoicex-canvas .bg-slate-700{background-color:var(--canvas-slate-700)}.invoicex-canvas .bg-slate-800{background-color:var(--canvas-slate-800)}.invoicex-canvas .bg-slate-900{background-color:var(--canvas-slate-900)}.invoicex-canvas .bg-slate-950{background-color:var(--canvas-slate-950)}.invoicex-canvas .border{border-width:1px;border-style:solid}.invoicex-canvas .border-2{border-width:2px;border-style:solid}.invoicex-canvas .border-t{border-top-width:1px;border-top-style:solid}.invoicex-canvas .border-l{border-left-width:1px;border-left-style:solid}.invoicex-canvas .border-r{border-right-width:1px;border-right-style:solid}.invoicex-canvas .border-white\\/10{border-color:var(--canvas-white-10)}.invoicex-canvas .border-slate-200{border-color:var(--canvas-slate-200)}.invoicex-canvas .border-white{border-color:#fff}.invoicex-canvas .border-slate-100{border-color:var(--canvas-slate-100)}.invoicex-canvas .border-slate-300{border-color:var(--canvas-slate-300)}.invoicex-canvas .border-slate-600{border-color:var(--canvas-slate-600)}.invoicex-canvas .border-slate-700{border-color:var(--canvas-slate-700)}.invoicex-canvas .border-blue-600{border-color:var(--canvas-blue-600)}.invoicex-canvas .border-blue-600\\/60{border-color:var(--canvas-blue-600-60)}.invoicex-canvas .rounded{border-radius:.25rem}.invoicex-canvas .rounded-sm{border-radius:.125rem}.invoicex-canvas .rounded-md{border-radius:.375rem}.invoicex-canvas .rounded-lg{border-radius:.5rem}.invoicex-canvas .rounded-xl{border-radius:.75rem}.invoicex-canvas .rounded-2xl{border-radius:1rem}.invoicex-canvas .rounded-full{border-radius:9999px}.invoicex-canvas .shadow-sm{box-shadow:var(--canvas-shadow-sm)}.invoicex-canvas .shadow-md{box-shadow:var(--canvas-shadow-md)}.invoicex-canvas .shadow-lg{box-shadow:var(--canvas-shadow-lg)}.invoicex-canvas .shadow-xl{box-shadow:var(--canvas-shadow-xl)}.invoicex-canvas .z-20{z-index:20}.invoicex-canvas .z-30{z-index:30}.invoicex-canvas .z-40{z-index:40}.invoicex-canvas .z-50{z-index:50}.invoicex-canvas .top-3{top:.75rem}.invoicex-canvas .right-3{right:.75rem}.invoicex-canvas .bottom-3{bottom:.75rem}.invoicex-canvas .cursor-crosshair{cursor:crosshair}.invoicex-canvas .h-7{height:1.75rem}.invoicex-canvas .h-6{height:1.5rem}.invoicex-canvas .text-decoration-underline{text-decoration:underline}.invoicex-canvas .hover\\:bg-blue-500:hover{background-color:var(--canvas-blue-500)}.invoicex-canvas .hover\\:bg-blue-50:hover{background-color:var(--canvas-blue-50)}.invoicex-canvas .hover\\:opacity-100:hover{opacity:1}.invoicex-canvas .hover\\:bg-slate-800:hover:not(:disabled){background-color:var(--canvas-slate-800)}.invoicex-canvas .hover\\:bg-slate-100:hover:not(:disabled){background-color:var(--canvas-slate-100)}.invoicex-canvas .hover\\:bg-slate-50:hover{background-color:var(--canvas-slate-50)}.invoicex-canvas .text-rose-500{color:var(--canvas-rose-500)}.invoicex-canvas .hover\\:bg-rose-500\\/10:hover:not(:disabled){background-color:var(--canvas-rose-500-10)}.invoicex-canvas .disabled\\:opacity-30:disabled{opacity:.3}.invoicex-canvas .disabled\\:cursor-default:disabled{cursor:default}.invoicex-canvas .focus\\:outline-none:focus{outline:none}.invoicex-canvas .focus-visible\\:outline:focus-visible{outline-style:solid}.invoicex-canvas .focus-visible\\:outline-2:focus-visible{outline-width:2px}.invoicex-canvas .focus-visible\\:outline-offset-2:focus-visible{outline-offset:2px}.invoicex-canvas .focus-visible\\:outline-offset-1:focus-visible{outline-offset:1px}.invoicex-canvas .focus-visible\\:outline-blue-500:focus-visible{outline-color:var(--canvas-blue-500)}.invoicex-canvas .focus-visible\\:outline-blue-600:focus-visible{outline-color:var(--canvas-blue-600)}.invoicex-canvas .-inset-0\\.5{top:-.125rem;right:-.125rem;bottom:-.125rem;left:-.125rem}.invoicex-canvas .w-3\\.5{width:.875rem}.invoicex-canvas .h-3\\.5{height:.875rem}.invoicex-canvas .w-4{width:1rem}.invoicex-canvas .h-4{height:1rem}.invoicex-canvas .w-8{width:2rem}.invoicex-canvas .w-10{width:2.5rem}.invoicex-canvas .min-w-10{min-width:2.5rem}.invoicex-canvas .shrink-0{flex-shrink:0}.invoicex-canvas .h-8{height:2rem}.invoicex-canvas .h-10{height:2.5rem}.invoicex-canvas .w-44{width:11rem}.invoicex-canvas .min-w-20{min-width:5rem}.invoicex-canvas .max-w-\\[calc\\(100vw-2rem\\)\\]{max-width:calc(100vw - 2rem)}.invoicex-canvas .leading-none{line-height:1}.invoicex-canvas .appearance-none{-webkit-appearance:none;-moz-appearance:none;appearance:none}.invoicex-canvas .pointer-events-auto{pointer-events:auto}.invoicex-canvas .backdrop-blur-sm{-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.invoicex-canvas .backdrop-blur-md{-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}.invoicex-canvas .transition-all{transition-property:all;transition-duration:.15s}.invoicex-canvas .transition-transform{transition-property:transform;transition-duration:.15s}.invoicex-canvas .transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-duration:.15s}.invoicex-canvas .canvas-color-targets{display:flex;gap:3px;padding:3px;border-radius:8px;background:var(--canvas-slate-100)}.invoicex-canvas .canvas-color-targets button{min-width:48px;height:26px;padding:0 7px;border:0;border-radius:6px;background:transparent;color:var(--canvas-slate-600);font:600 11px/1 inherit;cursor:pointer}.invoicex-canvas .canvas-color-targets button:hover{background:var(--canvas-white);color:var(--canvas-slate-900)}.invoicex-canvas .canvas-color-targets button.is-active{background:var(--canvas-blue-600);color:var(--canvas-white)}.invoicex-canvas .canvas-color-presets{display:flex;flex-wrap:wrap;gap:6px;max-width:286px;padding:2px 1px}.invoicex-canvas .canvas-color-preset{width:20px;height:20px;border:1px solid;border-radius:999px;cursor:pointer}.invoicex-canvas .canvas-color-wheel-trigger{display:inline-flex;width:21px;height:21px;padding:3px;border-radius:999px;background:conic-gradient(from -30deg,#ff3b30,#fc0,#34c759,#00c7be,#007aff,#af52de,#ff2d55,#ff3b30);box-shadow:0 0 0 1px #0f172a24}.invoicex-canvas .canvas-color-wheel-trigger-dot{display:block;width:100%;height:100%;border:1.5px solid var(--canvas-white);border-radius:999px;box-shadow:inset 0 0 0 1px #0f172a29}.invoicex-canvas .canvas-color-preset:focus-visible,.invoicex-canvas .canvas-color-targets button:focus-visible,.invoicex-canvas .canvas-color-hex-input:focus-visible,.invoicex-canvas .canvas-color-wheel-hue:focus-visible,.invoicex-canvas .canvas-color-wheel-sv:focus-visible{outline:2px solid var(--canvas-blue-600);outline-offset:2px}.invoicex-canvas .canvas-color-wheel{display:grid;grid-template-columns:132px 132px;gap:8px;align-items:center}.invoicex-canvas .canvas-color-wheel-hue,.invoicex-canvas .canvas-color-wheel-sv{position:relative;width:132px;height:132px;border-radius:999px;touch-action:none;cursor:crosshair}.invoicex-canvas .canvas-color-wheel-hue{background:conic-gradient(red,#ff0,#0f0,#0ff,#00f,#f0f,red)}.invoicex-canvas .canvas-color-wheel-core{position:absolute;top:23px;right:23px;bottom:23px;left:23px;border:2px solid var(--canvas-white);border-radius:999px;box-shadow:inset 0 0 0 1px #0f172a38,0 1px 3px #0f172a2e}.invoicex-canvas .canvas-color-wheel-hue-marker,.invoicex-canvas .canvas-color-wheel-sv-marker{position:absolute;width:14px;height:14px;border:2px solid var(--canvas-white);border-radius:999px;box-shadow:0 0 0 1px #0f172ab8,0 1px 3px #0f172a47;transform:translate(-50%,-50%);pointer-events:none}.invoicex-canvas .canvas-color-wheel-sv{border-radius:8px;background-image:linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,transparent)}.invoicex-canvas .canvas-color-wheel-sv-marker{left:0;top:0}.invoicex-canvas .canvas-color-wheel-value{grid-column:1 / -1;display:flex;align-items:center;gap:7px;min-height:26px;color:var(--canvas-slate-500);font:700 11px/1 ui-monospace,monospace}.invoicex-canvas .canvas-color-wheel-preview{width:22px;height:22px;border:1px solid var(--canvas-slate-300);border-radius:6px}.invoicex-canvas .canvas-color-hex{grid-column:1 / -1;display:flex;align-items:center;gap:5px;height:30px;padding:0 8px;border:1px solid var(--canvas-slate-200);border-radius:7px;background:var(--canvas-white);color:var(--canvas-slate-500);font:700 11px/1 ui-monospace,monospace}.invoicex-canvas .canvas-color-hex-input{min-width:0;flex:1;height:26px;border:0;outline:0;background:transparent;color:var(--canvas-slate-800);font:inherit;letter-spacing:.08em}.invoicex-canvas .canvas-color-hex-input:focus-visible{outline-offset:-1px}.invoicex-canvas .bg-slate-100{background-color:var(--canvas-slate-100)}.invoicex-canvas .canvas-selection-action-buttons{min-width:0}.invoicex-canvas .canvas-selection-action-buttons>button{flex:0 0 auto}.invoicex-canvas .canvas-rich-text ul,.invoicex-canvas .canvas-rich-text ol{margin:0;padding-left:0;list-style:none}.invoicex-canvas [data-canvas-text-view] ul,.invoicex-canvas [data-canvas-text-view] ol,.invoicex-canvas [data-canvas-text-view] li{pointer-events:none}.invoicex-canvas [data-canvas-text-view] li a{pointer-events:auto}.invoicex-canvas .canvas-rich-text ul>li:before{content:"• "}.invoicex-canvas .canvas-rich-text ul[data-list-style=dash]>li:before{content:"– "}.invoicex-canvas .canvas-rich-text ol{counter-reset:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li{counter-increment:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li:before{content:counter(canvas-list-item) ". "}@media(max-width:400px){.invoicex-canvas .canvas-selection-actions{flex-direction:column;align-items:stretch;gap:.25rem}.invoicex-canvas .canvas-selection-label{padding-left:.25rem}.invoicex-canvas .canvas-selection-action-buttons{flex-wrap:nowrap;gap:.125rem;overflow-x:auto;scrollbar-width:none}.invoicex-canvas .canvas-selection-action-buttons::-webkit-scrollbar{display:none}}@media(max-width:360px){.invoicex-canvas .canvas-selection-action-buttons>button{width:1.75rem;height:1.75rem;flex-basis:1.75rem}}@media(prefers-reduced-motion:reduce){.invoicex-canvas,.invoicex-canvas *,.invoicex-canvas *:before,.invoicex-canvas *:after{scroll-behavior:auto!important;transition-duration:.01ms!important}}:where(.invoicex-canvas) button{border:0 solid;background-color:transparent;font-family:inherit;cursor:pointer}:where(.invoicex-canvas) .bg-current{background-color:currentColor}', ut = Object.freeze({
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
function eo(t) {
  return t.map((e, n) => `${n === 0 ? "M" : "L"} ${e.x} ${e.y}`).join(" ");
}
function Jn(t, e, n) {
  return !(Math.min(t.x, n.x) > e.x || e.x > Math.max(t.x, n.x) || Math.min(t.y, n.y) > e.y || e.y > Math.max(t.y, n.y));
}
function Qn(t, e, n) {
  return (e.y - t.y) * (n.x - e.x) - (e.x - t.x) * (n.y - e.y);
}
function tr(t, e, n, r) {
  const i = Qn(t, e, n), a = Qn(t, e, r), s = Qn(n, r, t), f = Qn(n, r, e);
  return Math.abs(i) < 1e-6 && Jn(t, n, e) || Math.abs(a) < 1e-6 && Jn(t, r, e) || Math.abs(s) < 1e-6 && Jn(n, t, r) || Math.abs(f) < 1e-6 && Jn(n, e, r) ? !0 : i > 0 != a > 0 && s > 0 != f > 0;
}
function Tc(t, e, n) {
  const r = Math.min(t.x, e.x), o = Math.max(t.x, e.x), i = Math.min(t.y, e.y), a = Math.max(t.y, e.y);
  if (o < n.minX || r > n.maxX || a < n.minY || i > n.maxY) return !1;
  if (t.x >= n.minX && t.x <= n.maxX && t.y >= n.minY && t.y <= n.maxY || e.x >= n.minX && e.x <= n.maxX && e.y >= n.minY && e.y <= n.maxY) return !0;
  const s = { x: n.minX, y: n.minY }, f = { x: n.maxX, y: n.minY }, p = { x: n.maxX, y: n.maxY }, c = { x: n.minX, y: n.maxY };
  return tr(t, e, s, f) || tr(t, e, f, p) || tr(t, e, p, c) || tr(t, e, c, s);
}
function Lc(t, e) {
  for (let n = 1; n < t.length; n++)
    for (const r of e)
      if (Tc(t[n - 1], t[n], r)) return !0;
  return !1;
}
function no(t) {
  let e = 0;
  for (let n = 1; n < t.length; n++) e += Math.hypot(t[n].x - t[n - 1].x, t[n].y - t[n - 1].y);
  return e;
}
function go(t) {
  if (t.length === 0) return { x: 0, y: 0 };
  if (t.length === 1) return { x: t[0].x, y: t[0].y };
  const e = no(t);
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
function Kn(t, e) {
  return Math.atan2(e.y - t.y, e.x - t.x);
}
function Zo(t, e, n, r) {
  const o = /* @__PURE__ */ new Set([t, e]), i = Math.min(t, e), a = Math.max(t, e), s = ca * 1.2;
  for (const f of n) {
    const p = (r === "x" ? f.minX : f.minY) - s, c = (r === "x" ? f.maxX : f.maxY) + s, v = (u) => u >= i - s * 4 && u <= a + s * 4;
    v(p) && o.add(p), v(c) && o.add(c);
  }
  return [...o].sort((f, p) => Math.abs(f - t) - Math.abs(p - t));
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
function Ar(t, e) {
  const n = [], r = [];
  for (const i of t) {
    const a = la(i);
    a.length < 2 || (Lc(a, e) ? r.push(a) : n.push(a));
  }
  const o = n.length > 0 ? n : r;
  return o.length === 0 ? [] : o.reduce((i, a) => no(a) < no(i) ? a : i);
}
function Jo(t) {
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
      const p = yn(t.x, e.x, t.side, "x"), c = yn(t.y, e.y, t.side, "y");
      return o ? [t, { x: p, y: t.y }, { x: p, y: c }, { x: i, y: c }, { x: i, y: e.y }, e] : [t, { x: p, y: t.y }, { x: p, y: c }, { x: e.x, y: c }, e];
    }
    const s = yn(t.y, e.y, t.side, "y"), f = yn(t.x, e.x, t.side, "x");
    return o ? [t, { x: t.x, y: s }, { x: f, y: s }, { x: f, y: e.y }, e] : [t, { x: t.x, y: s }, { x: f, y: s }, { x: f, y: a }, { x: e.x, y: a }, e];
  }
  return [];
}
function da(t, e, n = [], r = "elbow", o = []) {
  if (o.length > 0) return Dc(t, e, o);
  const i = t.side ?? (Math.abs(e.x - t.x) >= Math.abs(e.y - t.y) ? "e" : "s"), a = e.side ?? (i === "e" || i === "w" ? "w" : "n"), s = i === "e" || i === "w", f = a === "e" || a === "w", p = Zo(t.x, e.x, n, "x"), c = Zo(t.y, e.y, n, "y"), v = [];
  if (s && f) {
    const y = (t.x + e.x) / 2;
    t.y !== e.y && v.push([t, { x: y, y: t.y }, { x: y, y: e.y }, e]);
    for (const d of p) v.push([t, { x: d, y: t.y }, { x: d, y: e.y }, e]);
    for (const d of c) v.push([t, { x: t.x, y: d }, { x: e.x, y: d }, e]);
  } else if (!s && !f) {
    const y = (t.y + e.y) / 2;
    t.x !== e.x && v.push([t, { x: t.x, y }, { x: e.x, y }, e]);
    for (const d of c) v.push([t, { x: t.x, y: d }, { x: e.x, y: d }, e]);
    for (const d of p) v.push([t, { x: d, y: t.y }, { x: d, y: e.y }, e]);
  } else if (s) {
    v.push([t, { x: e.x, y: t.y }, e]);
    for (const y of c)
      v.push([t, { x: t.x, y }, { x: e.x, y }, e]);
    for (const y of p) v.push([t, { x: y, y: t.y }, { x: y, y: e.y }, e]);
  } else {
    v.push([t, { x: t.x, y: e.y }, e]);
    for (const y of c)
      v.push([t, { x: t.x, y }, { x: e.x, y }, e]);
    for (const y of p) v.push([t, { x: y, y: t.y }, { x: y, y: e.y }, e]);
  }
  const u = Ar(v, n);
  if (r === "elbow") return u;
  if (r === "reverse") {
    const y = Jo(u), d = Ar(v.filter((x) => Jo(x) !== y), n);
    return d.length > 1 ? d : u;
  }
  const b = Ac(t, e, r, s, f), g = Ar([b], n);
  return g.length > 1 ? g : u;
}
function fa(t) {
  return t.length < 2 ? 0 : Kn(t[t.length - 2], t[t.length - 1]);
}
const { PI: Oc } = Math, Hn = Oc + 1e-4, Qo = 0.5, ti = [1, 1];
function ei(t, e, n, r = (o) => o) {
  return t * r(0.5 - e * (0.5 - n));
}
const { min: Or } = Math;
function ha(t, e, n) {
  let r = Or(1, e / n);
  return Or(1, t + (Or(1, 1 - r) - t) * (r * 0.275));
}
function _c(t) {
  return [-t[0], -t[1]];
}
function Ne(t, e) {
  return [t[0] + e[0], t[1] + e[1]];
}
function ni(t, e, n) {
  return t[0] = e[0] + n[0], t[1] = e[1] + n[1], t;
}
function Ke(t, e) {
  return [t[0] - e[0], t[1] - e[1]];
}
function ro(t, e, n) {
  return t[0] = e[0] - n[0], t[1] = e[1] - n[1], t;
}
function _e(t, e) {
  return [t[0] * e, t[1] * e];
}
function _r(t, e, n) {
  return t[0] = e[0] * n, t[1] = e[1] * n, t;
}
function Wc(t, e) {
  return [t[0] / e, t[1] / e];
}
function ma(t) {
  return [t[1], -t[0]];
}
function Wr(t, e) {
  let n = e[0];
  return t[0] = e[1], t[1] = -n, t;
}
function ri(t, e) {
  return t[0] * e[0] + t[1] * e[1];
}
function Kc(t, e) {
  return t[0] === e[0] && t[1] === e[1];
}
function Hc(t) {
  return Math.hypot(t[0], t[1]);
}
function oi(t, e) {
  let n = t[0] - e[0], r = t[1] - e[1];
  return n * n + r * r;
}
function pa(t) {
  return Wc(t, Hc(t));
}
function Bc(t, e) {
  return Math.hypot(t[1] - e[1], t[0] - e[0]);
}
function vo(t, e, n) {
  let r = Math.sin(n), o = Math.cos(n), i = t[0] - e[0], a = t[1] - e[1], s = i * o - a * r, f = i * r + a * o;
  return [s + e[0], f + e[1]];
}
function ii(t, e, n, r) {
  let o = Math.sin(r), i = Math.cos(r), a = e[0] - n[0], s = e[1] - n[1], f = a * i - s * o, p = a * o + s * i;
  return t[0] = f + n[0], t[1] = p + n[1], t;
}
function ai(t, e, n) {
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
  let n = xa(t, pa(ma(Ke(t, Ne(t, [1, 1])))), -e), r = [], o = 1 / 13;
  for (let i = o; i <= 1; i += o) r.push(vo(n, t, Hn * 2 * i));
  return r;
}
function Uc(t, e, n) {
  let r = [], o = 1 / n;
  for (let i = o; i <= 1; i += o) r.push(vo(e, t, Hn * i));
  return r;
}
function Gc(t, e, n) {
  let r = Ke(e, n), o = _e(r, 0.5), i = _e(r, 0.51);
  return [Ke(t, o), Ke(t, i), Ne(t, i), Ne(t, o)];
}
function Vc(t, e, n, r) {
  let o = [], i = xa(t, e, n), a = 1 / r;
  for (let s = a; s < 1; s += a) o.push(vo(i, t, Hn * 3 * s));
  return o;
}
function qc(t, e, n) {
  return [Ne(t, _e(e, n)), Ne(t, _e(e, n * 0.99)), Ke(t, _e(e, n * 0.99)), Ke(t, _e(e, n))];
}
function si(t, e, n) {
  return t === !1 || t === void 0 ? 0 : t === !0 ? Math.max(e, n) : t;
}
function Zc(t, e, n) {
  return t.slice(0, 10).reduce((r, o) => {
    let i = o.pressure;
    return e && (i = ha(r, o.distance, n)), (r + i) / 2;
  }, t[0].pressure);
}
function Jc(t, e = {}) {
  let { size: n = 16, smoothing: r = 0.5, thinning: o = 0.5, simulatePressure: i = !0, easing: a = (A) => A, start: s = {}, end: f = {}, last: p = !1 } = e, { cap: c = !0, easing: v = (A) => A * (2 - A) } = s, { cap: u = !0, easing: b = (A) => --A * A * A + 1 } = f;
  if (t.length === 0 || n <= 0) return [];
  let g = t[t.length - 1].runningLength, y = si(s.taper, n, g), d = si(f.taper, n, g), x = (n * r) ** 2, l = [], m = [], w = Zc(t, i, n), S = ei(n, o, t[t.length - 1].pressure, a), h, C = t[0].vector, Y = t[0].point, I = Y, k = Y, X = I, $ = !1;
  for (let A = 0; A < t.length; A++) {
    let { pressure: vt } = t[A], { point: z, vector: nt, distance: st, runningLength: $t } = t[A], dt = A === t.length - 1;
    if (!dt && g - $t < 3) continue;
    o ? (i && (vt = ha(w, st, n)), S = ei(n, o, vt, a)) : S = n / 2, h === void 0 && (h = S);
    let kt = $t < y ? v($t / y) : 1, yt = g - $t < d ? b((g - $t) / d) : 1;
    S = Math.max(0.01, S * Math.min(kt, yt));
    let _ = (dt ? t[A] : t[A + 1]).vector, q = dt ? 1 : ri(nt, _), U = ri(nt, C) < 0 && !$, Z = q !== null && q < 0;
    if (U || Z) {
      Wr(Ut, C), _r(Ut, Ut, S);
      for (let R = 0; R <= 1; R += 0.07692307692307693) ro(Fe, z, Ut), ii(Fe, Fe, z, Hn * R), k = [Fe[0], Fe[1]], l.push(k), ni(Ae, z, Ut), ii(Ae, Ae, z, Hn * -R), X = [Ae[0], Ae[1]], m.push(X);
      Y = k, I = X, Z && ($ = !0);
      continue;
    }
    if ($ = !1, dt) {
      Wr(Ut, nt), _r(Ut, Ut, S), l.push(Ke(z, Ut)), m.push(Ne(z, Ut));
      continue;
    }
    jc(Ut, _, nt, q), Wr(Ut, Ut), _r(Ut, Ut, S), ro(Fe, z, Ut), k = [Fe[0], Fe[1]], (A <= 1 || oi(Y, k) > x) && (l.push(k), Y = k), ni(Ae, z, Ut), X = [Ae[0], Ae[1]], (A <= 1 || oi(I, X) > x) && (m.push(X), I = X), w = vt, C = nt;
  }
  let T = [t[0].point[0], t[0].point[1]], D = t.length > 1 ? [t[t.length - 1].point[0], t[t.length - 1].point[1]] : Ne(t[0].point, [1, 1]), F = [], G = [];
  if (t.length === 1) {
    if (!(y || d) || p) return Rc(T, h || S);
  } else {
    y || d && t.length === 1 || (c ? F.push(...Uc(T, m[0], 13)) : F.push(...Gc(T, l[0], m[0])));
    let A = ma(_c(t[t.length - 1].vector));
    d || y && t.length === 1 ? G.push(D) : u ? G.push(...Vc(D, A, S, 29)) : G.push(...qc(D, A, S));
  }
  return l.concat(G, m.reverse(), F);
}
const ci = [0, 0];
function li(t) {
  return t != null && t >= 0;
}
function Qc(t, e = {}) {
  var u;
  let { streamline: n = 0.5, size: r = 16, last: o = !1 } = e;
  if (t.length === 0) return [];
  let i = 0.15 + (1 - n) * 0.85, a = Array.isArray(t[0]) ? t : t.map(({ x: b, y: g, pressure: y = Qo }) => [b, g, y]);
  if (a.length === 2) {
    let b = a[1];
    a = a.slice(0, -1);
    for (let g = 1; g < 5; g++) a.push(ai(a[0], b, g / 4));
  }
  a.length === 1 && (a = [...a, [...Ne(a[0], ti), ...a[0].slice(2)]]);
  let s = [{ point: [a[0][0], a[0][1]], pressure: li(a[0][2]) ? a[0][2] : 0.25, vector: [...ti], distance: 0, runningLength: 0 }], f = !1, p = 0, c = s[0], v = a.length - 1;
  for (let b = 1; b < a.length; b++) {
    let g = o && b === v ? [a[b][0], a[b][1]] : ai(c.point, a[b], i);
    if (Kc(c.point, g)) continue;
    let y = Bc(g, c.point);
    if (p += y, b < v && !f) {
      if (p < r) continue;
      f = !0;
    }
    ro(ci, c.point, g), c = { point: g, pressure: li(a[b][2]) ? a[b][2] : Qo, vector: pa(ci), distance: y, runningLength: p }, s.push(c);
  }
  return s[0].vector = ((u = s[1]) == null ? void 0 : u.vector) || [0, 0], s;
}
function tl(t, e = {}) {
  return Jc(Qc(t, e), e);
}
var ga = tl;
function In(t) {
  if (t.fillColor)
    try {
      return xo(t.fillColor);
    } catch {
      return t.color ? Et[t.color].bg : Et.blue.bg;
    }
  return t.color ? Et[t.color].bg : Et.blue.bg;
}
function Yn(t) {
  if (t.strokeColor)
    try {
      return xo(t.strokeColor);
    } catch {
      return t.color ? Et[t.color].border : "#2563eb";
    }
  return t.color ? Et[t.color].border : "#2563eb";
}
function va(t) {
  return Yn(t);
}
function Ee(t) {
  if (t.textColor)
    try {
      return xo(t.textColor);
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
        const p = Math.PI / 5 * f - Math.PI / 2, c = f % 2 === 0 ? i : a;
        s.push(`${r + c * Math.cos(p)},${o + c * Math.sin(p)}`);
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
function cr(t, e) {
  return e === "highlighter" ? t * 1.25 : t / 2;
}
function ba(t, e, n) {
  return t.length < 2 ? [] : ga(t, nl(e, n));
}
function oo(t, e, n) {
  if (t.length === 0) return "";
  if (t.length === 1) {
    const [f, p] = t[0], c = cr(e, n);
    return `M ${f - c} ${p} A ${c} ${c} 0 1 0 ${f + c} ${p} A ${c} ${c} 0 1 0 ${f - c} ${p} Z`;
  }
  const r = ba(t, e, n);
  if (r.length === 0) return "";
  if (r.length < 4)
    return r.reduce(
      (f, [p, c], v) => f + (v === 0 ? `M ${p} ${c}` : ` L ${p} ${c}`),
      ""
    ) + " Z";
  const o = r[0], i = r[1], a = r[2];
  let s = `M ${o[0]} ${o[1]} Q ${i[0]} ${i[1]} ${(i[0] + a[0]) / 2} ${(i[1] + a[1]) / 2} T `;
  for (let f = 2; f < r.length - 1; f += 1) {
    const p = r[f], c = r[f + 1];
    s += `${(p[0] + c[0]) / 2} ${(p[1] + c[1]) / 2} `;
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
    n += ` Q ${i} ${a} ${kn(i, s)} ${kn(a, f)}`;
  }
  const r = t[t.length - 1];
  return `${n} L ${r[0]} ${r[1]}`;
}
function rl(t) {
  return { size: t, thinning: 0.2, smoothing: 0.3, streamline: 0, simulatePressure: !1, last: !0 };
}
function ka(t) {
  return t.type === "draw" && t.inkStyle === "raw" && (t.drawMode ?? "pen") === "pen" && Array.isArray(t.pressures) && Array.isArray(t.points) && t.pressures.length === t.points.length && t.points.length >= 2;
}
const ol = 0.5;
function il(t, e) {
  const n = ol / e, r = t.length - 1;
  return t.map((o, i) => {
    if (i === 0 || i === r) return o;
    const a = i > 1 && i < r - 1, s = (v) => {
      const u = t[i - 1][v] + t[i + 1][v];
      return a ? (17 * o[v] + 12 * u - 3 * (t[i - 2][v] + t[i + 2][v])) / 35 : (2 * o[v] + u) / 4;
    }, f = s(0) - o[0], p = s(1) - o[1], c = Math.min(1, n / (Math.hypot(f, p) || 1));
    return [o[0] + f * c, o[1] + p * c];
  });
}
function al(t) {
  return t.map((e, n) => {
    const r = t.slice(Math.max(0, n - 3), n + 4);
    return r.reduce((o, i) => o + i, 0) / r.length;
  });
}
function sl(t, e, n) {
  const r = Math.min(1.5, n / 3), o = [[t[0][0], t[0][1], e[0]]], i = (a, s) => Math.sqrt(Math.hypot(s[0] - a[0], s[1] - a[1])) || 1e-6;
  for (let a = 0; a < t.length - 1; a += 1) {
    const s = t[a], f = t[a + 1], p = t[a - 1], c = t[a + 2], v = Math.min(6, Math.max(1, Math.ceil(Math.hypot(f[0] - s[0], f[1] - s[1]) / r))), u = i(s, f), b = (y, d, x, l) => {
      const m = i(d, x), w = i(x, l);
      return ((x[y] - d[y]) / m - (l[y] - d[y]) / (m + w) + (l[y] - x[y]) / w) * u;
    }, g = (y, d) => {
      const x = f[y] - s[y], l = p ? b(y, p, s, f) : x, m = c ? b(y, s, f, c) : x;
      return s[y] + d * (l + d * (3 * x - 2 * l - m + d * (l + m - 2 * x)));
    };
    for (let y = 1; y < v; y += 1) {
      const d = y / v;
      o.push([g(0, d), g(1, d), e[a] + (e[a + 1] - e[a]) * d]);
    }
    o.push([f[0], f[1], e[a + 1]]);
  }
  return o;
}
function Ma(t, e, n, r = 1) {
  return ga(sl(il(t, r), al(e), n), rl(n));
}
function cl(t) {
  if (t.length === 0) return "";
  if (t.length < 4)
    return t.reduce((i, [a, s], f) => i + (f === 0 ? `M ${a} ${s}` : ` L ${a} ${s}`), "") + " Z";
  const [e, n, r] = t;
  let o = `M ${e[0]} ${e[1]} Q ${n[0]} ${n[1]} ${kn(n[0], r[0])} ${kn(n[1], r[1])} T `;
  for (let i = 2; i < t.length - 1; i += 1) {
    const a = t[i], s = t[i + 1];
    o += `${kn(a[0], s[0])} ${kn(a[1], s[1])} `;
  }
  return `${o}Z`;
}
function ll(t, e, n, r) {
  return cl(Ma(t, e, n, r));
}
function kn(t, e) {
  return Math.round((t + e) / 2 * 1e3) / 1e3;
}
function ul(t) {
  const e = t.length - 1;
  if (e < 7 || t[0][0] !== t[e][0] || t[0][1] !== t[e][1]) return null;
  const n = [];
  for (let r = 0; r < e; r++) {
    const [o, i] = t[r === 0 ? e - 1 : r - 1], [a, s] = t[r], [f, p] = t[r + 1], c = (a - o) * (p - s) - (s - i) * (f - a);
    if (!(Math.abs(c) < 1e-6) && (n.push(a + " " + s), n.length > 6))
      return null;
  }
  return n.length >= 3 ? "M " + n.join(" L ") + " Z" : null;
}
const ui = /* @__PURE__ */ new WeakMap();
function io(t, e = 1) {
  if (t.type !== "draw") return { d: "", filled: !1, width: 0, opacity: 1 };
  const n = t.points ?? [], r = t.strokeWidth ?? 3, o = t.drawMode ?? "pen", i = o === "highlighter" ? 0.35 : 1;
  if (t.inkStyle === void 0 && n.length === 1)
    return { d: el(n), filled: !1, width: r / e, opacity: i };
  const a = ul(n);
  if (a) return { d: a, filled: !1, width: o === "highlighter" ? r * 2.5 : r, opacity: i };
  const s = t.inkStyle === "raw", f = n.length > 0 && (n.length === 1 || s && n.every(([c, v]) => c === n[0][0] && v === n[0][1]));
  return !f && ka(t) ? { d: ll(n, t.pressures, r, t.inkScale), filled: !0, width: r, opacity: i } : {
    d: f ? oo([n[0]], r, o) : s ? wa(n) : oo(n, r, o),
    filled: f || !s,
    width: o === "highlighter" ? r * 2.5 : r,
    opacity: i
  };
}
function yo(t, e = 1) {
  var o;
  if (t.type !== "draw" || t.inkStyle === void 0 && ((o = t.points) == null ? void 0 : o.length) === 1) return io(t, e);
  const n = ui.get(t);
  if (n) return n;
  const r = io(t);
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
      const f = { bold: i.bold || s.tagName === "B" || s.tagName === "STRONG", italic: i.italic || s.tagName === "I" || s.tagName === "EM", underline: i.underline || s.tagName === "U" }, p = s.tagName === "DIV" || s.tagName === "P" || s.tagName === "LI";
      p && n[n.length - 1].length > 0 && n.push([]), r(s, f), p && n.push([]);
    });
  };
  return r(e.content, { bold: !1, italic: !1, underline: !1 }), n.filter((o) => o.length > 0);
}
const di = /* @__PURE__ */ new WeakMap();
function jn(t) {
  const e = di.get(t);
  if (e !== void 0) return e;
  const n = t.html ? br(t.html) : t.text ? Ie(t.text).replace(/\n/g, "<br>") : "";
  return di.set(t, n), n;
}
function ao(t) {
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
function zn(t) {
  return t.html ? Sa(t.html).map((e) => e.map((n) => n.text).join("")).join(`
`) : t.text ?? "";
}
const er = 12;
function ce(t) {
  return {
    minX: Math.min(t.x, t.x + t.w),
    minY: Math.min(t.y, t.y + t.h),
    maxX: Math.max(t.x, t.x + t.w),
    maxY: Math.max(t.y, t.y + t.h)
  };
}
function pe(t) {
  return { x: t.x + t.w / 2, y: t.y + t.h / 2 };
}
function dl(t, e) {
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
  const r = pe(t), o = Math.cos(e), i = Math.sin(e), a = [
    [n.minX, n.minY],
    [n.maxX, n.minY],
    [n.maxX, n.maxY],
    [n.minX, n.maxY]
  ].map(([p, c]) => {
    const v = p - r.x, u = c - r.y;
    return [r.x + v * o - u * i, r.y + v * i + u * o];
  }), s = a.map((p) => p[0]), f = a.map((p) => p[1]);
  return { minX: Math.min(...s), minY: Math.min(...f), maxX: Math.max(...s), maxY: Math.max(...f) };
}
function mr(t, e, n) {
  const r = t.rotation ?? 0;
  if (!r) return { x: e, y: n };
  const o = pe(t), i = Math.cos(-r), a = Math.sin(-r), s = e - o.x, f = n - o.y;
  return { x: o.x + s * i - f * a, y: o.y + s * a + f * i };
}
function Ye(t, e, n, r, o, i) {
  const a = o - n, s = i - r, f = a * a + s * s, p = f === 0 ? 0 : Math.max(0, Math.min(1, ((t - n) * a + (e - r) * s) / f));
  return Math.hypot(t - (n + p * a), e - (r + p * s));
}
function $n(t, e, n, r, o, i) {
  const a = 8 / r;
  if (t.type === "arrow") {
    const p = (t.strokeWidth ?? 2.5) / r / 2 + a, c = we(t, o ?? /* @__PURE__ */ new Map(), i);
    if (c.routing === "orthogonal" && c.pathPoints && c.pathPoints.length > 1) {
      for (let u = 1; u < c.pathPoints.length; u++) {
        const b = c.pathPoints[u - 1], g = c.pathPoints[u];
        if (Ye(e, n, b.x, b.y, g.x, g.y) <= p) return !0;
      }
      return !1;
    }
    if (c.bend === 0) return Ye(e, n, c.start.x, c.start.y, c.end.x, c.end.y) <= p;
    let v = c.start;
    for (let u = 1; u <= 16; u++) {
      const b = Xn(u / 16, c.start, c.control, c.end);
      if (Ye(e, n, v.x, v.y, b.x, b.y) <= p) return !0;
      v = b;
    }
    return !1;
  }
  if (t.type === "draw" && t.points) {
    const v = ((t.drawMode ?? "pen") === "highlighter" ? (t.strokeWidth ?? 3) * 2.5 : t.strokeWidth ?? 3) / r / 2 + a;
    if (t.points.length === 1) {
      const [u, b] = t.points[0];
      return Math.hypot(e - u, n - b) <= v;
    }
    for (let u = 1; u < t.points.length; u++) {
      const [b, g] = t.points[u - 1], [y, d] = t.points[u];
      if (Ye(e, n, b, g, y, d) <= v) return !0;
    }
    return !1;
  }
  const s = mr(t, e, n), f = ce(t);
  if (t.type === "frame") {
    const p = s.x >= f.minX - a && s.x <= f.maxX + a && s.y >= f.minY - a && s.y <= f.maxY + a && (s.x <= f.minX + a || s.x >= f.maxX - a || s.y <= f.minY + a || s.y >= f.maxY - a), c = s.x >= f.minX - a && s.x <= f.maxX + a && s.y >= f.minY - 28 / r && s.y <= f.minY;
    return p || c;
  }
  return s.x >= f.minX - a && s.x <= f.maxX + a && s.y >= f.minY - a && s.y <= f.maxY + a;
}
function an(t, e, n) {
  const r = ce(t), o = (r.minX + r.maxX) / 2, i = (r.minY + r.maxY) / 2, a = e - o, s = n - i;
  if (a === 0 && s === 0) return { x: o, y: i, side: "e" };
  const f = (r.maxX - r.minX) / 2, p = (r.maxY - r.minY) / 2, c = f === 0 ? 1 / 0 : Math.abs(f / a), v = p === 0 ? 1 / 0 : Math.abs(p / s);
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
    return { minX: a.minX - er, minY: a.minY - er, maxX: a.maxX + er, maxY: a.maxY + er };
  }).filter((i) => i.maxX > i.minX && i.maxY > i.minY);
}
function we(t, e, n = []) {
  const r = t.fromId ? e.get(t.fromId) : void 0, o = t.toId ? e.get(t.toId) : void 0;
  let i = { x: t.x, y: t.y }, a = { x: t.x + t.w, y: t.y + t.h };
  if (r && o) {
    const g = pe(r), y = pe(o);
    i = an(r, y.x, y.y), a = an(o, g.x, g.y);
  } else r ? i = an(r, a.x, a.y) : o && (a = an(o, i.x, i.y));
  const s = (i.x + a.x) / 2, f = (i.y + a.y) / 2, p = t.bend ?? 0;
  let c = { x: s, y: f };
  if (p !== 0) {
    const g = a.x - i.x, y = a.y - i.y, d = Math.hypot(g, y) || 1;
    c = { x: s + -y / d * p, y: f + g / d * p };
  }
  const v = !!(r || o), u = t.routing ?? (v ? "orthogonal" : p !== 0 ? "curved" : "straight");
  if (u !== "orthogonal") return { start: i, end: a, control: c, bend: p, routing: u };
  r && (i = fi(r, i.side)), o && (a = fi(o, a.side));
  const b = $a(n, t, r == null ? void 0 : r.id, o == null ? void 0 : o.id);
  return {
    start: i,
    end: a,
    control: c,
    bend: p,
    routing: u,
    pathPoints: la(da(i, a, b, t.orthogonalVariant, t.orthogonalWaypoints))
  };
}
function Xn(t, e, n, r) {
  const o = 1 - t;
  return { x: o * o * e.x + 2 * o * t * n.x + t * t * r.x, y: o * o * e.y + 2 * o * t * n.y + t * t * r.y };
}
function kr(t, e) {
  if (!t || !e) return null;
  const n = Math.max(t.start, e.start), r = Math.min(t.end, e.end);
  return n <= r ? { start: n, end: r } : null;
}
function pr(t, e, n, r) {
  if (Math.abs(e) < 1e-12) return t >= n && t <= r ? { start: 0, end: 1 } : null;
  const o = (n - t) / e, i = (r - t) / e;
  return kr(
    { start: Math.min(o, i), end: Math.max(o, i) },
    { start: 0, end: 1 }
  );
}
function Kr(t, e, n, r) {
  const o = e[0] - t[0], i = e[1] - t[1], a = t[0] - n.x, s = t[1] - n.y, f = o * o + i * i;
  if (f < 1e-12)
    return a * a + s * s <= r * r ? { start: 0, end: 1 } : null;
  const p = 2 * (a * o + s * i), c = a * a + s * s - r * r, v = p * p - 4 * f * c;
  if (v < 0) return null;
  const u = Math.sqrt(v);
  return kr(
    { start: (-p - u) / (2 * f), end: (-p + u) / (2 * f) },
    { start: 0, end: 1 }
  );
}
function fl(t, e, n, r, o) {
  const i = r.x - n.x, a = r.y - n.y, s = Math.hypot(i, a);
  if (s < 1e-12) return Kr(t, e, n, o);
  const f = i / s, p = a / s, c = e[0] - t[0], v = e[1] - t[1], u = t[0] - n.x, b = t[1] - n.y, g = u * f + b * p, y = c * f + v * p, d = u * -p + b * f, x = c * -p + v * f, m = [
    kr(
      pr(g, y, 0, s),
      pr(d, x, -o, o)
    ),
    Kr(t, e, n, o),
    Kr(t, e, r, o)
  ].filter((w) => w !== null);
  return m.length === 0 ? null : {
    start: Math.min(...m.map((w) => w.start)),
    end: Math.max(...m.map((w) => w.end))
  };
}
function hi(t, e, n) {
  return [t[0] + (e[0] - t[0]) * n, t[1] + (e[1] - t[1]) * n];
}
function hl(t, e) {
  const n = t[t.length - 1];
  (!n || Math.hypot(e[0] - n[0], e[1] - n[1]) > 1e-9) && t.push([e[0], e[1]]);
}
function ml(t, e, n, r) {
  let o = n[0][0], i = n[0][1], a = o, s = i;
  for (const [p, c] of n)
    o = Math.min(o, p), i = Math.min(i, c), a = Math.max(a, p), s = Math.max(s, c);
  const f = { ...t, id: e, points: n, x: o, y: i, w: a - o, h: s - i };
  return r && r.length === n.length ? f.pressures = r : delete f.pressures, f;
}
function pl(t, e) {
  const n = t.slice(0, 480);
  let r = 1, o = `${n}-e${r}`;
  for (; e.has(o); ) o = `${n}-e${++r}`;
  return e.add(o), o;
}
function On(t, e, n) {
  return (e.x - t.x) * (n.y - t.y) - (e.y - t.y) * (n.x - t.x);
}
function nr(t, e, n) {
  return Math.abs(On(e, n, t)) <= 1e-9 && t.x >= Math.min(e.x, n.x) - 1e-9 && t.x <= Math.max(e.x, n.x) + 1e-9 && t.y >= Math.min(e.y, n.y) - 1e-9 && t.y <= Math.max(e.y, n.y) + 1e-9;
}
function xl(t, e, n, r) {
  const o = On(t, e, n), i = On(t, e, r), a = On(n, r, t), s = On(n, r, e);
  return (o > 0 && i < 0 || o < 0 && i > 0) && (a > 0 && s < 0 || a < 0 && s > 0) ? !0 : Math.abs(o) <= 1e-9 && nr(n, t, e) || Math.abs(i) <= 1e-9 && nr(r, t, e) || Math.abs(a) <= 1e-9 && nr(t, n, r) || Math.abs(s) <= 1e-9 && nr(e, n, r);
}
function mi(t, e, n, r) {
  return xl(t, e, n, r) ? 0 : Math.min(
    Ye(t.x, t.y, n.x, n.y, r.x, r.y),
    Ye(e.x, e.y, n.x, n.y, r.x, r.y),
    Ye(n.x, n.y, t.x, t.y, e.x, e.y),
    Ye(r.x, r.y, t.x, t.y, e.x, e.y)
  );
}
function so(t, e, n, r) {
  const o = pr(t.x, e.x - t.x, n.minX - r, n.maxX + r), i = pr(t.y, e.y - t.y, n.minY - r, n.maxY + r);
  return kr(o, i) !== null;
}
function gl(t, e, n, r, o, i, a) {
  const s = 8 / o;
  if (t.type === "arrow") {
    const g = r + (t.strokeWidth ?? 2.5) / o / 2 + s, y = we(t, i, a), d = [];
    if (y.routing === "orthogonal" && y.pathPoints && y.pathPoints.length > 1)
      for (let x = 1; x < y.pathPoints.length; x++)
        d.push([y.pathPoints[x - 1], y.pathPoints[x]]);
    else if (y.bend === 0)
      d.push([y.start, y.end]);
    else {
      let x = y.start;
      for (let l = 1; l <= 16; l++) {
        const m = Xn(l / 16, y.start, y.control, y.end);
        d.push([x, m]), x = m;
      }
    }
    return d.some(([x, l]) => mi(e, n, x, l) <= g);
  }
  const f = mr(t, e.x, e.y), p = mr(t, n.x, n.y), c = ce(t);
  if (t.type !== "frame") return so(f, p, c, r + s);
  const v = r + s, u = [
    { x: c.minX, y: c.minY },
    { x: c.maxX, y: c.minY },
    { x: c.maxX, y: c.maxY },
    { x: c.minX, y: c.maxY }
  ];
  for (let g = 0; g < u.length; g++)
    if (mi(f, p, u[g], u[(g + 1) % u.length]) <= v) return !0;
  const b = { minX: c.minX, minY: c.minY - 28 / o, maxX: c.maxX, maxY: c.minY };
  return so(f, p, b, r);
}
function bo(t, e, n, r, o, i = {}) {
  const a = [], s = Math.max(o, 0.1), f = r / s, p = new Set(t.map((v) => v.id)), c = new Map(t.map((v) => [v.id, v]));
  for (const v of t) {
    if (v.locked) {
      a.push(v);
      continue;
    }
    if (v.type !== "draw" || !v.points) {
      if (!i.inkOnly && gl(v, e, n, f, s, c, t)) continue;
      a.push(v);
      continue;
    }
    const b = (v.drawMode ?? "pen") === "highlighter" ? (v.strokeWidth ?? 3) * 2.5 : v.strokeWidth ?? 3, g = f + b / 2, y = ce(v);
    if (!so(e, n, y, g)) {
      a.push(v);
      continue;
    }
    if (v.points.length === 0) {
      a.push(v);
      continue;
    }
    if (v.points.length === 1) {
      const [C, Y] = v.points[0];
      Ye(C, Y, e.x, e.y, n.x, n.y) > g && a.push(v);
      continue;
    }
    const d = v.pressures && v.pressures.length === v.points.length ? v.pressures : null, x = [];
    let l = { points: [], pressures: [] }, m = !1;
    const w = (C, Y) => {
      const I = l.points.length;
      hl(l.points, C), l.points.length > I && l.pressures.push(Y);
    }, S = (C, Y) => d ? d[C - 1] + (d[C] - d[C - 1]) * Y : 0, h = () => {
      l.points.length > 1 && x.push(l), l = { points: [], pressures: [] };
    };
    for (let C = 1; C < v.points.length; C++) {
      const Y = v.points[C - 1], I = v.points[C], k = fl(Y, I, e, n, g);
      if (!k) {
        l.points.length === 0 && w(Y, S(C, 0)), w(I, S(C, 1));
        continue;
      }
      if (m = !0, i.wholeStroke) break;
      k.start > 1e-9 && (l.points.length === 0 && w(Y, S(C, 0)), w(hi(Y, I, k.start), S(C, k.start))), h(), k.end < 1 - 1e-9 && (w(hi(Y, I, k.end), S(C, k.end)), w(I, S(C, 1)));
    }
    if (!m) {
      a.push(v);
      continue;
    }
    i.wholeStroke || (h(), x.forEach((C, Y) => {
      const I = Y === 0 ? v.id : pl(v.id, p);
      a.push(ml(v, I, C.points, d ? C.pressures : void 0));
    }));
  }
  return a;
}
function vl(t, e, n, r, o, i = {}) {
  return bo(t, { x: e, y: n }, { x: e, y: n }, r, o, i);
}
function yl(t, e, n) {
  const r = 6 / n;
  let o = null, i = null;
  const a = [], s = [t.minX, (t.minX + t.maxX) / 2, t.maxX], f = [t.minY, (t.minY + t.maxY) / 2, t.maxY];
  for (const p of e) {
    const c = Tt(p), v = [c.minX, (c.minX + c.maxX) / 2, c.maxX], u = [c.minY, (c.minY + c.maxY) / 2, c.maxY];
    for (const b of s) for (const g of v) {
      const y = g - b;
      Math.abs(y) <= r && (!o || Math.abs(y) < Math.abs(o.delta)) && (o = { delta: y, at: g });
    }
    for (const b of f) for (const g of u) {
      const y = g - b;
      Math.abs(y) <= r && (!i || Math.abs(y) < Math.abs(i.delta)) && (i = { delta: y, at: g });
    }
  }
  return o && a.push({ x1: o.at, y1: t.minY - 1e3, x2: o.at, y2: t.maxY + 1e3 }), i && a.push({ x1: t.minX - 1e3, y1: i.at, x2: t.maxX + 1e3, y2: i.at }), { dx: (o == null ? void 0 : o.delta) ?? 0, dy: (i == null ? void 0 : i.delta) ?? 0, guides: a };
}
const bl = 14, wl = (t) => t.type === "draw" || t.type === "arrow";
function kl(t) {
  const e = [];
  let n = null;
  return t.forEach((r, o) => {
    if (!wl(r)) {
      n = null;
      return;
    }
    n || (n = { zIndex: o + 1, shapes: [] }, e.push(n)), n.shapes.push(r);
  }), e;
}
function Ml({
  visiblePaintOrder: t,
  selected: e,
  shapeById: n,
  allShapes: r,
  camera: o,
  interaction: i,
  eraserPos: a,
  eraserRadius: s = bl,
  guides: f,
  marquee: p,
  lasso: c,
  strokeColorOf: v
}) {
  const u = `scale(${o.z}) translate(${-o.x}, ${-o.y})`, b = (g) => {
    if (g.type === "draw" && g.points) {
      const D = g.drawMode ?? "pen", F = g.strokeWidth ?? 3, G = v(g), A = yo(g, o.z), vt = D !== "highlighter" && e.has(g.id) && /* @__PURE__ */ M(
        "path",
        {
          "data-canvas-selection-halo": g.id,
          d: A.d,
          fill: "none",
          stroke: ut.blue,
          strokeOpacity: 0.35,
          strokeWidth: (A.filled ? 0 : A.width) + 6 / o.z,
          strokeLinecap: "round",
          strokeLinejoin: "round"
        },
        `${g.id}-halo`
      );
      return /* @__PURE__ */ B(ot.Fragment, { children: [
        vt,
        /* @__PURE__ */ M(
          "path",
          {
            "data-canvas-vector-shape-id": g.id,
            "data-canvas-vector-shape-type": "draw",
            "data-canvas-draw-mode": D,
            "data-canvas-stroke-width": F,
            "data-canvas-ink-style": g.inkStyle ?? "smoothed",
            d: A.d,
            fill: A.filled ? G : "none",
            stroke: A.filled ? "none" : G,
            strokeWidth: A.width,
            strokeOpacity: D === "highlighter" ? 0.35 : void 0,
            fillOpacity: D === "highlighter" ? 0.35 : void 0,
            strokeLinecap: "round",
            strokeLinejoin: "round"
          }
        )
      ] }, g.id);
    }
    if (g.type !== "arrow") return null;
    const y = e.has(g.id) ? ut.blue : v(g), d = we(g, n, r), x = g.strokeWidth ?? 2.5, l = x / o.z, m = Math.max(10, 8 + x * 2), w = Math.max(4, 2 + x), S = m / o.z, h = w / o.z, C = d.routing === "orthogonal" && d.pathPoints ? d.pathPoints : null, Y = C && C.length > 1;
    let I, k;
    if (Y)
      I = eo(C), k = fa(C);
    else if (d.routing === "curved") {
      I = `M ${d.start.x} ${d.start.y} Q ${d.control.x} ${d.control.y} ${d.end.x} ${d.end.y}`;
      const D = Xn(0.94, d.start, d.control, d.end);
      k = Math.atan2(d.end.y - D.y, d.end.x - D.x);
    } else
      I = `M ${d.start.x} ${d.start.y} L ${d.end.x} ${d.end.y}`, k = Math.atan2(d.end.y - d.start.y, d.end.x - d.start.x);
    const X = Y && C.length >= 2 ? Kn(C[0], C[1]) : d.routing === "orthogonal" && d.start.side ? d.start.side === "e" ? 0 : d.start.side === "w" ? Math.PI : d.start.side === "s" ? Math.PI / 2 : -Math.PI / 2 : Kn(d.start, d.end), $ = g.strokeStyle === "dashed" ? `${8 / o.z} ${5 / o.z}` : g.strokeStyle === "dotted" ? `${1.5 / o.z} ${4 / o.z}` : void 0, T = (D, F, G, A) => D === "dot" ? /* @__PURE__ */ M("circle", { "data-canvas-arrow-dot-radius": w, cx: F, cy: G, r: h, fill: y }) : D === "none" ? null : /* @__PURE__ */ M(
      "polygon",
      {
        "data-canvas-arrowhead-size": m,
        points: `${F},${G} ${F - S * Math.cos(A - 0.4)},${G - S * Math.sin(A - 0.4)} ${F - S * Math.cos(A + 0.4)},${G - S * Math.sin(A + 0.4)}`,
        fill: y
      }
    );
    return /* @__PURE__ */ B("g", { "data-canvas-vector-shape-id": g.id, "data-canvas-vector-shape-type": "arrow", "data-canvas-routing": d.routing, "data-canvas-stroke-width": x, children: [
      /* @__PURE__ */ M("path", { d: I, fill: "none", stroke: y, strokeWidth: l, strokeLinecap: "round", strokeLinejoin: "round", strokeDasharray: $ }),
      T(g.arrowEnd ?? "arrow", d.end.x, d.end.y, k),
      T(g.arrowStart ?? "none", d.start.x, d.start.y, X + Math.PI)
    ] }, g.id);
  };
  return /* @__PURE__ */ B(Ht, { children: [
    kl(t).map((g) => /* @__PURE__ */ M("svg", { "data-canvas-vector-run": "true", className: "absolute inset-0 w-full h-full pointer-events-none overflow-visible", style: { zIndex: g.zIndex }, children: /* @__PURE__ */ M("g", { transform: u, children: g.shapes.map(b) }) }, `run-${g.shapes[0].id}`)),
    /* @__PURE__ */ M("svg", { "data-canvas-vector-overlay": "true", className: "absolute inset-0 w-full h-full pointer-events-none overflow-visible", style: { zIndex: t.length + 2 }, children: /* @__PURE__ */ B("g", { transform: u, children: [
      i.kind === "connect" && i.fromId !== void 0 && i.toX !== void 0 && i.toY !== void 0 && (() => {
        const g = n.get(i.fromId);
        if (!g) return null;
        const y = an(g, i.toX, i.toY), d = i.hoverId ? n.get(i.hoverId) : null, x = d ? an(d, y.x, y.y) : { x: i.toX, y: i.toY }, l = d ? da(y, x, $a(r, { id: "__preview" }, g.id, d.id)) : [y, x];
        return /* @__PURE__ */ B("g", { children: [
          /* @__PURE__ */ M("path", { d: eo(l), stroke: ut.blue, strokeWidth: 2 / o.z, strokeDasharray: `${5 / o.z} ${4 / o.z}` }),
          d ? /* @__PURE__ */ M("rect", { x: Tt(d).minX - 3 / o.z, y: Tt(d).minY - 3 / o.z, width: Tt(d).maxX - Tt(d).minX + 6 / o.z, height: Tt(d).maxY - Tt(d).minY + 6 / o.z, fill: "none", stroke: ut.blue, strokeWidth: 2 / o.z, rx: 6 / o.z }) : /* @__PURE__ */ M("circle", { cx: x.x, cy: x.y, r: 5 / o.z, fill: ut.blue })
        ] });
      })(),
      a && /* @__PURE__ */ M("circle", { cx: a.x, cy: a.y, r: s / o.z, fill: ut.roseSoft, stroke: ut.rose, strokeWidth: 1 / o.z }),
      f.map((g, y) => /* @__PURE__ */ M("line", { x1: g.x1, y1: g.y1, x2: g.x2, y2: g.y2, stroke: ut.pink, strokeWidth: 1 / o.z, strokeDasharray: `${4 / o.z} ${4 / o.z}` }, `guide-${y}`)),
      p && /* @__PURE__ */ M("rect", { x: Math.min(p.startX, p.curX), y: Math.min(p.startY, p.curY), width: Math.abs(p.curX - p.startX), height: Math.abs(p.curY - p.startY), fill: ut.marqueeFill, stroke: ut.blue, strokeWidth: 1 / o.z }),
      c && c.points.length > 1 && /* @__PURE__ */ M(
        "polygon",
        {
          "data-canvas-lasso": "true",
          points: c.points.map((g) => `${g.x},${g.y}`).join(" "),
          fill: ut.marqueeFill,
          stroke: ut.blue,
          strokeWidth: 1.5 / o.z,
          strokeDasharray: `${5 / o.z} ${4 / o.z}`,
          strokeLinejoin: "round"
        }
      )
    ] }) })
  ] });
}
const Ca = 32, pi = 12, Qe = 8;
function Sl(t, e, n, { hasRotationHandle: r = !1 } = {}) {
  const o = (t.minX + t.maxX) / 2, i = r ? Ca : 0, a = t.minY - i - pi - n.height, s = a >= Qe ? "above" : "below", f = s === "above" ? a : t.maxY + pi, p = Math.max(Qe, e.width - n.width - Qe), c = Math.max(Qe, e.height - n.height - Qe);
  return {
    placement: s,
    left: Math.min(Math.max(Qe, o - n.width / 2), p),
    top: Math.min(Math.max(Qe, f), c)
  };
}
const $l = 0.1, Cl = 4, Ia = 14, wo = { small: 7, medium: Ia, large: 28 }, bn = { size: "medium", inkOnly: !0, wholeStroke: !1 }, Il = 4, xr = ["note", "card", "rect", "ellipse", "text", "image", "triangle", "diamond", "hexagon", "star", "frame"], Xl = ["sans", "serif", "mono", "gothic", "korean", "chosunmyjo", "hdhyundai", "custom"], Yl = /* @__PURE__ */ new Set([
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
]), zl = [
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
function Mr(t) {
  return t.replace(/[\u0000-\u001f\u007f]/g, "").replace(/[{}\\]/g, "").trim().slice(0, 120);
}
function Xa(t) {
  return Yl.has(t.trim().toLowerCase());
}
function Ya(t) {
  const e = Mr(t);
  return e ? Xa(e) ? e : `"${e.replace(/"/g, '\\"')}"` : "";
}
function Nl(t) {
  return Mr(t).split(",").map((e) => e.trim()).filter(Boolean).map(Ya).filter(Boolean).join(", ");
}
function za(t) {
  return Mr(t).split(",").map((e) => e.trim().replace(/^["']|["']$/g, "")).filter(Boolean).join(", ").slice(0, 120);
}
function An(t) {
  return t.split(",").map((e) => Mr(e).replace(/^["']|["']$/g, "")).filter(Boolean).filter((e) => !Xa(e));
}
const lr = Array.from(/* @__PURE__ */ new Set([
  ...zl,
  ...An(Xe.sans.stack),
  ...An(Xe.serif.stack),
  ...An(Xe.mono.stack),
  ...An(Xe.gothic.stack),
  ...An(Xe.korean.stack)
]));
function Pl() {
  if (typeof document > "u" || !("fonts" in document) || typeof document.fonts.check != "function")
    return lr;
  const t = lr.filter((e) => {
    const n = Ya(e);
    return n ? document.fonts.check(`12px ${n}`) : !1;
  });
  return t.length > 0 ? t : lr;
}
const El = {
  note: 14,
  card: 16,
  text: 20,
  rect: 14,
  ellipse: 14,
  frame: 13,
  arrow: 12
}, ln = { w: 220, h: 44 }, Tl = 24, Ll = 28, Na = 720;
function re(t) {
  return t.fontSize ?? El[t.type] ?? 14;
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
    return Nl(n) || Xe.sans.stack;
  }
  return ((e = Xe[t.fontFamily]) == null ? void 0 : e.stack) ?? Xe.sans.stack;
}
function se(t) {
  return t.textAlign ? t.textAlign : ["note", "rect", "ellipse", "triangle", "diamond", "hexagon", "star"].includes(t.type) ? "center" : "left";
}
function Dl(t) {
  return t === "serif" || t === "mono" || t === "sans" || t === "custom" || t === "gothic" || t === "korean" || t === "chosunmyjo" || t === "hdhyundai" ? t : "sans";
}
function Fl(t) {
  var e, n, r;
  if ((e = t.html) != null && e.includes('<ul data-list-style="dash">')) return "dash";
  if ((n = t.html) != null && n.includes("<ul>")) return "bullet";
  if ((r = t.html) != null && r.includes("<ol>")) return "number";
}
function Al(t, e) {
  return {
    w: Math.min(Na, Math.max(Tl, Math.ceil(t))),
    h: Math.max(Ll, Math.ceil(e))
  };
}
function Ol(t, e) {
  var i;
  const n = t.cloneNode(!0);
  n.removeAttribute("id"), n.removeAttribute("role"), n.removeAttribute("aria-label"), n.removeAttribute("aria-multiline"), n.removeAttribute("contenteditable"), n.removeAttribute("data-seeded"), n.removeAttribute("data-canvas-editor"), n.innerHTML = br(t.innerHTML);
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
    const a = n.getBoundingClientRect(), s = Al(a.width, a.height);
    return r ? { w: Math.max(ln.w, s.w), h: Math.max(ln.h, s.h) } : s;
  } finally {
    n.remove();
  }
}
const Pa = 11;
function _l(t, e, n, r, o) {
  const i = Math.max(1, r);
  if (e.width <= 0 || e.height <= 0 || t.trim() === "") return n;
  const a = (p) => {
    const c = o(t, e.width, p);
    return c.width <= e.width && c.height <= e.height;
  };
  if (a(n)) return n;
  if (!a(i)) return i;
  let s = i, f = n;
  for (; f - s > 0.5; ) {
    const p = (s + f) / 2;
    a(p) ? s = p : f = p;
  }
  return Math.floor(s * 10) / 10;
}
const Wl = 200, rr = /* @__PURE__ */ new Map();
function Kl(t, e, n, r) {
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
    o.innerHTML = t ? br(t) : "&nbsp;";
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
  const n = Math.max(0, t.w - 24), r = Math.max(0, t.h - 24), o = `${t.fontFamily ?? "sans"}|${t.customFontFamily ?? ""}|${t.textAlign ?? ""}|${t.html ?? ""}|${t.text ?? ""}|${t.w}x${t.h}|${e}`, i = rr.get(o);
  if (i !== void 0) return i;
  const a = Jt(t), s = t.html ? t.html : Ie(t.text ?? "").replace(/\n/g, "<br>"), f = _l(
    s,
    { width: n, height: r },
    e,
    Pa,
    (p, c, v) => Kl(p, a, c, v)
  );
  return rr.size >= Wl && rr.clear(), rr.set(o, f), f;
}
function Hr(t, e) {
  const n = ce(t);
  return t.type === "text" && t.id === e && !t.manualSize && (n.maxX = Math.max(n.maxX, n.minX + ln.w), n.maxY = Math.max(n.maxY, n.minY + ln.h)), n;
}
const Hl = /* @__PURE__ */ new Set(["note", "card", "text", "rect", "ellipse", "triangle", "diamond", "hexagon", "star", "frame", "arrow"]);
function Bl(t) {
  var e, n;
  return t.type === "draw" || t.type === "arrow" ? !1 : !!t.link || (t.votes ?? 0) > 0 || (((e = t.comments) == null ? void 0 : e.length) ?? 0) > 0 || (((n = t.tags) == null ? void 0 : n.length) ?? 0) > 0;
}
function jl({
  visiblePaintOrder: t,
  selected: e,
  editingId: n,
  camera: r,
  shapeById: o,
  allShapes: i,
  peerCursors: a,
  hoveredShapeId: s,
  dotsEnabled: f,
  selectingArea: p,
  isDarkMode: c,
  renderEditor: v,
  renderShapeBody: u,
  setEditingId: b,
  onBendHandleDown: g,
  onOrthogonalSegmentHandleDown: y,
  onResizeHandleDown: d,
  onRotateHandleDown: x,
  onSelectionRotateHandleDown: l,
  onConnectHandleDown: m,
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
        const X = we(h, o, i), $ = X.routing === "orthogonal" && X.pathPoints ? go(X.pathPoints) : X.routing === "curved" ? Xn(0.5, X.start, X.control, X.end) : { x: (X.start.x + X.end.x) / 2, y: (X.start.y + X.end.y) / 2 }, T = n === h.id, D = jn(h), F = e.has(h.id), G = zn(h).trim(), A = D || (F ? "관계 입력" : "");
        return !A && !T ? null : /* @__PURE__ */ M("div", { "data-canvas-paint-id": h.id, className: "absolute top-0 left-0 origin-top-left", style: Y, children: /* @__PURE__ */ M("div", { "data-canvas-arrow-label-hit-area": !0, className: "absolute flex items-center justify-center", style: { left: $.x - 90, top: $.y - 18, width: 180, height: 36 }, onDoubleClick: (vt) => {
          vt.stopPropagation(), b(h.id);
        }, children: (A || T) && /* @__PURE__ */ M(
          "div",
          {
            "data-canvas-arrow-label": "true",
            "aria-label": G ? `관계 설명: ${G}` : "관계 설명 입력",
            title: T ? void 0 : G ? "더블클릭하여 관계 설명 편집" : "더블클릭하여 관계 입력",
            className: `px-3 py-1 rounded-full border-2 shadow-sm ${c ? "bg-slate-900 border-slate-600 text-slate-100" : "bg-white border-slate-300 text-slate-800"}`,
            style: {
              fontSize: re(h),
              fontFamily: Jt(h),
              maxWidth: "100%",
              minWidth: T ? 120 / r.z : void 0,
              minHeight: T ? 28 / r.z : void 0,
              color: h.textColor
            },
            children: T ? v("text-center whitespace-nowrap") : /* @__PURE__ */ M("span", { dangerouslySetInnerHTML: { __html: A } }, "canvas-view")
          }
        ) }) }, h.id);
      }
      const I = e.has(h.id), k = Hr(h, n);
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
          "data-canvas-list-kind": Fl(h),
          onDoubleClick: (X) => {
            X.stopPropagation(), !h.locked && Hl.has(h.type) && b(h.id);
          },
          "data-canvas-x": h.x,
          "data-canvas-y": h.y,
          "data-canvas-width": h.w,
          "data-canvas-height": h.h,
          className: "absolute",
          style: { left: k.minX, top: k.minY, width: k.maxX - k.minX, height: k.maxY - k.minY, transform: h.rotation ? `rotate(${h.rotation}rad)` : void 0, transformOrigin: "center" },
          children: u(h)
        }
      ) }, h.id);
    }),
    !p && e.size === 1 && t.filter((h) => h.type !== "draw" && h.type !== "arrow" && !h.locked && e.has(h.id)).map((h) => {
      const C = Hr(h, n);
      return /* @__PURE__ */ M("div", { "data-canvas-selection-id": h.id, className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ B("div", { className: "absolute", style: { left: C.minX, top: C.minY, width: C.maxX - C.minX, height: C.maxY - C.minY, transform: h.rotation ? `rotate(${h.rotation}rad)` : void 0, transformOrigin: "center" }, children: [
        /* @__PURE__ */ M("div", { "data-canvas-selection-box": "true", className: "absolute -inset-0.5 pointer-events-none", style: { outline: `${2 / r.z}px solid ${ut.blue}` } }),
        /* @__PURE__ */ B(Ht, { children: [
          ["nw", "ne", "sw", "se"].map((Y) => /* @__PURE__ */ M("div", { "data-canvas-resize-handle": Y, onPointerDown: (I) => d(I, h.type === "text" && h.id === n ? { ...h, w: C.maxX - C.minX, h: C.maxY - C.minY } : h, Y), className: "absolute pointer-events-auto z-20 bg-white border-2 border-blue-600 rounded-sm", style: { width: 10 / r.z, height: 10 / r.z, cursor: `${Y}-resize`, left: Y.includes("w") ? -5 / r.z : void 0, right: Y.includes("e") ? -5 / r.z : void 0, top: Y.includes("n") ? -5 / r.z : void 0, bottom: Y.includes("s") ? -5 / r.z : void 0 } }, Y)),
          /* @__PURE__ */ M("div", { onPointerDown: (Y) => x(Y, h), "data-canvas-rotate-handle": "shape", title: "드래그해서 회전 (Shift로 15도 단위)", className: "absolute pointer-events-auto z-20 bg-blue-600 rounded-full", style: S })
        ] })
      ] }) }, `selection-${h.id}`);
    }),
    !p && (e.size > 1 || i.some((h) => h.type === "draw" && e.has(h.id))) && (() => {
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
      return /* @__PURE__ */ M("div", { "data-canvas-selection-group": "true", className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ M("div", { className: "absolute", style: { left: Y.minX, top: Y.minY, width: Y.maxX - Y.minX, height: Y.maxY - Y.minY, outline: `${2 / r.z}px solid ${ut.blue}` }, children: C && /* @__PURE__ */ M("div", { "data-canvas-rotate-handle": "selection", onPointerDown: l, title: "드래그해서 회전 (Shift로 15도 단위)", className: "absolute pointer-events-auto bg-blue-600 rounded-full", style: S }) }) });
    })(),
    f !== !1 && t.filter((h) => xr.includes(h.type) && (e.has(h.id) || h.id === s || h.locked)).map((h) => {
      const C = Hr(h, n), Y = C.maxX - C.minX, I = C.maxY - C.minY, k = Math.min(40 / r.z, Math.max(16 / r.z, Math.min(Y, I) * 0.6)), X = 10 / r.z;
      return /* @__PURE__ */ M("div", { className: "absolute top-0 left-0 origin-top-left pointer-events-none", style: { zIndex: t.length + 3, transform: `scale(${r.z}) translate(${-r.x}px, ${-r.y}px)` }, children: /* @__PURE__ */ M("div", { className: "absolute", style: { left: C.minX, top: C.minY, width: Y, height: I, transform: h.rotation ? `rotate(${h.rotation}rad)` : void 0, transformOrigin: "center" }, children: ["n", "s", "w", "e"].map(($) => {
        const T = $ === "n" ? { left: "50%", top: -k / 2, marginLeft: -k / 2 } : $ === "s" ? { left: "50%", bottom: -k / 2, marginLeft: -k / 2 } : $ === "w" ? { top: "50%", left: -k / 2, marginTop: -k / 2 } : { top: "50%", right: -k / 2, marginTop: -k / 2 };
        return /* @__PURE__ */ M(
          "div",
          {
            "data-canvas-connect-dot": $,
            onPointerDown: (D) => m(D, h),
            title: "드래그해서 연결 (관계 생성)",
            className: "absolute pointer-events-auto z-20 flex items-center justify-center",
            style: { ...T, width: k, height: k, cursor: "crosshair" },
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
        C.routing === "orthogonal" && C.pathPoints && C.pathPoints.length >= 2 ? C.pathPoints.slice(0, -1).map((I, k) => {
          var T;
          const X = (T = C.pathPoints) == null ? void 0 : T[k + 1];
          if (!X) return null;
          const $ = { x: (I.x + X.x) / 2, y: (I.y + X.y) / 2 };
          return /* @__PURE__ */ M("div", { "data-canvas-arrow-segment-handle": k, onPointerDown: (D) => y(D, h, k), title: "드래그해서 직각선 구간 이동", className: "absolute z-50 pointer-events-auto rounded-sm bg-white border-2 border-blue-600", style: { zIndex: t.length + 3, width: 12, height: 12, ...Y($, 12), cursor: I.x === X.x ? "ew-resize" : "ns-resize" } }, `segment-${k}`);
        }) : C.routing === "curved" && /* @__PURE__ */ M("div", { "data-canvas-arrow-bend-handle": !0, onPointerDown: (I) => g(I, h), title: "드래그해서 곡선 휘기", className: "absolute z-50 pointer-events-auto rounded-full bg-white border-2 border-blue-600", style: { zIndex: t.length + 3, width: 10, height: 10, left: (C.start.x + C.end.x) / 2 * r.z - r.x * r.z - 5, top: (C.start.y + C.end.y) / 2 * r.z - r.y * r.z - 10, cursor: "grab" } }),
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
    t.filter(Bl).map((h) => {
      var G;
      const C = ce(h), Y = h.votes ?? 0, I = ((G = h.comments) == null ? void 0 : G.length) ?? 0, k = h.tags ?? [], X = k.slice(0, 3), $ = k.length - X.length, T = c ? ut.slate600 : ut.white, D = c ? ut.white : ut.slate600, F = {
        height: 22,
        display: "flex",
        alignItems: "center",
        background: T,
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
      /* @__PURE__ */ M("svg", { width: "20", height: "24", viewBox: "0 0 20 24", children: /* @__PURE__ */ M("path", { d: "M 1 1 L 1 18 L 6 13 L 9 20 L 12 19 L 9 12 L 15 12 Z", fill: h.color, stroke: ut.white, strokeWidth: "1.5", strokeLinejoin: "round" }) }),
      /* @__PURE__ */ M("div", { className: "mt-1 px-1.5 py-0.5 rounded text-[11px] font-medium text-white whitespace-nowrap", style: { background: h.color }, children: h.name })
    ] }, h.id))
  ] });
}
function Rl(t, e, n, r, o) {
  var I;
  const i = xt(null), [a, s] = gt({ width: 380, height: 260 });
  me(() => {
    const k = i.current;
    if (!k) return;
    const X = () => {
      const T = Math.max(1, Math.ceil(k.getBoundingClientRect().width)), D = Math.max(1, Math.ceil(k.getBoundingClientRect().height));
      s((F) => F.width === T && F.height === D ? F : { width: T, height: D });
    };
    if (X(), typeof ResizeObserver > "u") return;
    const $ = new ResizeObserver(X);
    return $.observe(k), () => $.disconnect();
  }, [t, n, e]);
  const f = a.width, p = a.height, c = e.reduce((k, X) => {
    const $ = Tt(X);
    return {
      minX: Math.min(k.minX, $.minX),
      minY: Math.min(k.minY, $.minY),
      maxX: Math.max(k.maxX, $.maxX),
      maxY: Math.max(k.maxY, $.maxY)
    };
  }, Tt(t)), v = (c.minX - r.x) * r.z, u = (c.minY - r.y) * r.z, b = (c.maxX - r.x) * r.z, g = (c.maxY - r.y) * r.z, y = (e.length > 1 || t.type !== "arrow") && e.some((k) => !k.locked), d = y ? u - Ca : u, x = Math.max(8, o.width - f - 8), l = Math.max(8, o.height - p - 8), m = (k, X) => ({ left: Math.min(Math.max(8, k), x), top: Math.min(Math.max(8, X), l) }), w = [
    m((v + b) / 2 - f / 2, d - p - 12),
    m((v + b) / 2 - f / 2, g + 12),
    m((o.width - f) / 2, 12),
    m(v - f - 12, u + (g - u - p) / 2),
    m(b + 12, u + (g - u - p) / 2)
  ], S = n.map((k) => {
    const X = Tt(k);
    return { left: (X.minX - r.x) * r.z, top: (X.minY - r.y) * r.z, right: (X.maxX - r.x) * r.z, bottom: (X.maxY - r.y) * r.z };
  });
  if (y && S.push({ left: v, top: d, right: b, bottom: u }), t.type === "arrow") {
    const k = we(t, new Map(n.map((D) => [D.id, D])), n), X = k.routing === "orthogonal" && k.pathPoints ? go(k.pathPoints) : { x: (k.start.x + k.end.x) / 2, y: (k.start.y + k.end.y) / 2 }, $ = 180 * r.z, T = 36 * r.z;
    S.push({
      left: (X.x - r.x) * r.z - $ / 2,
      top: (X.y - r.y) * r.z - T / 2,
      right: (X.x - r.x) * r.z + $ / 2,
      bottom: (X.y - r.y) * r.z + T / 2
    });
  }
  const h = w[0], C = (k, X) => {
    const $ = Math.max(0, Math.min(k.left + f, X.right) - Math.max(k.left, X.left)), T = Math.max(0, Math.min(k.top + p, X.bottom) - Math.max(k.top, X.top));
    return $ * T;
  }, Y = ((I = w.map((k) => ({
    candidate: k,
    overlap: S.reduce((X, $) => X + C(k, $), 0),
    distance: Math.hypot(k.left - h.left, k.top - h.top)
  })).sort((k, X) => k.overlap - X.overlap || k.distance - X.distance)[0]) == null ? void 0 : I.candidate) ?? h;
  return { inspectorRef: i, position: Y };
}
function ko(t) {
  var e;
  return t.type === "card" && ((e = t.category) == null ? void 0 : e.toLowerCase()) === "diagram";
}
function Ul(t) {
  const e = t.type === "image" ? [] : ["color"];
  return t.type === "arrow" ? e.push("arrow") : t.type !== "image" && t.type !== "draw" && e.push("text"), e.push("arrange"), ko(t) && e.push("diagram"), e;
}
function Rd(t) {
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
const Gl = "#3b82f6";
function rn(t, e, n) {
  return Math.min(n, Math.max(e, t));
}
function ur(t) {
  return Math.round(rn(t, 0, 255)).toString(16).padStart(2, "0");
}
function Vl(t) {
  const e = t.trim().endsWith("%"), n = Number.parseFloat(t);
  return Number.isFinite(n) ? e ? n * 2.55 : n : 0;
}
function Cn(t) {
  var i, a;
  const e = t.trim().toLowerCase(), n = (i = e.match(/^#([0-9a-f]{3,8})$/i)) == null ? void 0 : i[1];
  if (n)
    return n.length === 3 || n.length === 4 ? `#${n.slice(0, 3).split("").map((s) => `${s}${s}`).join("")}` : `#${n.slice(0, 6)}`;
  const r = (a = e.match(/^rgba?\(([^)]+)\)$/)) == null ? void 0 : a[1];
  if (r) {
    const s = r.split(/[,/\s]+/).filter(Boolean).slice(0, 3).map(Vl);
    if (s.length === 3) return `#${s.map(ur).join("")}`;
  }
  return {
    black: "#000000",
    blue: "#0000ff",
    green: "#008000",
    red: "#ff0000",
    white: "#ffffff",
    yellow: "#ffff00"
  }[e] ?? Gl;
}
function xi(t) {
  const e = Cn(t).slice(1), n = Number.parseInt(e.slice(0, 2), 16) / 255, r = Number.parseInt(e.slice(2, 4), 16) / 255, o = Number.parseInt(e.slice(4, 6), 16) / 255, i = Math.max(n, r, o), a = Math.min(n, r, o), s = i - a;
  let f = 0;
  return s !== 0 && (i === n ? f = 60 * ((r - o) / s % 6) : i === r ? f = 60 * ((o - n) / s + 2) : f = 60 * ((n - r) / s + 4)), f < 0 && (f += 360), { hue: f, saturation: i === 0 ? 0 : s / i, value: i };
}
function gi({ hue: t, saturation: e, value: n }) {
  const r = (t % 360 + 360) % 360, o = n * e, i = o * (1 - Math.abs(r / 60 % 2 - 1)), a = n - o;
  let s = 0, f = 0, p = 0;
  return r < 60 ? [s, f, p] = [o, i, 0] : r < 120 ? [s, f, p] = [i, o, 0] : r < 180 ? [s, f, p] = [0, o, i] : r < 240 ? [s, f, p] = [0, i, o] : r < 300 ? [s, f, p] = [i, 0, o] : [s, f, p] = [o, 0, i], `#${ur((s + a) * 255)}${ur((f + a) * 255)}${ur((p + a) * 255)}`;
}
function ql(t, e) {
  return Math.abs(t.hue - e.hue) < 0.01 && Math.abs(t.saturation - e.saturation) < 1e-3 && Math.abs(t.value - e.value) < 1e-3;
}
function Ta({ value: t, onChange: e, onPickWhite: n }) {
  const [r, o] = gt(() => xi(t)), i = xt(null), a = xt(null), s = xt(null);
  Wt(() => {
    const m = xi(t);
    o((w) => ql(w, m) ? w : m);
  }, [t]);
  const f = (m) => {
    o(m), e(gi(m));
  }, p = (m) => {
    var Y;
    const w = (Y = i.current) == null ? void 0 : Y.getBoundingClientRect();
    if (!w) return;
    const S = m.clientX - (w.left + w.width / 2), h = m.clientY - (w.top + w.height / 2), C = Math.atan2(h, S) * 180 / Math.PI + 90;
    f({ ...r, hue: (C + 360) % 360 });
  }, c = (m) => {
    var S;
    const w = (S = a.current) == null ? void 0 : S.getBoundingClientRect();
    w && f({
      ...r,
      saturation: rn((m.clientX - w.left) / w.width, 0, 1),
      value: rn(1 - (m.clientY - w.top) / w.height, 0, 1)
    });
  }, v = (m, w) => {
    var S, h;
    w.button !== 0 && w.pointerType !== "touch" || (w.preventDefault(), w.stopPropagation(), s.current = m, (h = (S = w.currentTarget).setPointerCapture) == null || h.call(S, w.pointerId), m === "hue" ? p(w) : c(w));
  }, u = (m) => {
    s.current && (m.preventDefault(), s.current === "hue" ? p(m) : c(m));
  }, b = (m) => {
    var w, S;
    s.current = null;
    try {
      (S = (w = m.currentTarget).releasePointerCapture) == null || S.call(w, m.pointerId);
    } catch {
      return;
    }
  }, g = (r.hue - 90) * Math.PI / 180, y = 53, d = {
    left: 66 + Math.cos(g) * y,
    top: 66 + Math.sin(g) * y
  }, x = gi({ hue: r.hue, saturation: 1, value: 1 }), l = (m) => f({ ...r, hue: (r.hue + m + 360) % 360 });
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
        onPointerDown: (m) => v("hue", m),
        onPointerMove: u,
        onPointerUp: b,
        onKeyDown: (m) => {
          (m.key === "ArrowLeft" || m.key === "ArrowDown") && (m.preventDefault(), l(-1)), (m.key === "ArrowRight" || m.key === "ArrowUp") && (m.preventDefault(), l(1));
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
        style: { backgroundColor: x },
        onPointerDown: (m) => v("sv", m),
        onPointerMove: u,
        onPointerUp: b,
        onKeyDown: (m) => {
          const w = m.shiftKey ? 0.1 : 0.02;
          m.key === "ArrowLeft" && (m.preventDefault(), f({ ...r, saturation: rn(r.saturation - w, 0, 1) })), m.key === "ArrowRight" && (m.preventDefault(), f({ ...r, saturation: rn(r.saturation + w, 0, 1) })), m.key === "ArrowDown" && (m.preventDefault(), f({ ...r, value: rn(r.value - w, 0, 1) })), m.key === "ArrowUp" && (m.preventDefault(), f({ ...r, value: rn(r.value + w, 0, 1) }));
        },
        children: /* @__PURE__ */ M("span", { className: "canvas-color-wheel-sv-marker", style: { left: `${r.saturation * 100}%`, top: `${(1 - r.value) * 100}%` } })
      }
    ),
    /* @__PURE__ */ B("div", { className: "canvas-color-wheel-value", "aria-live": "polite", children: [
      /* @__PURE__ */ M("span", { className: "canvas-color-wheel-preview", style: { background: t }, "aria-hidden": "true" }),
      /* @__PURE__ */ M("span", { children: Cn(t).toUpperCase() }),
      /* @__PURE__ */ M(
        "button",
        {
          type: "button",
          className: "canvas-color-preset",
          "aria-pressed": Cn(t) === "#ffffff",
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
const Zl = [
  ["top", ji, "위쪽 정렬"],
  ["middle", Ri, "세로 가운데 정렬"],
  ["bottom", Ui, "아래쪽 정렬"]
];
function La({ shape: t, patchSelected: e, btn: n, compact: r = !1 }) {
  return t.type !== "text" ? null : /* @__PURE__ */ M("div", { role: "group", "aria-label": "세로 정렬", className: "flex items-center pointer-events-auto", children: Zl.map(([o, i, a]) => {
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
function Jl({ s: t, isDarkMode: e, editing: n, installedFontFamilies: r, patchSelected: o, applyFormat: i, applyList: a, applyCustomFontFamily: s }) {
  const f = re(t), p = e ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100";
  return /* @__PURE__ */ B(Ht, { children: [
    "      ",
    /* @__PURE__ */ B("div", { className: "flex flex-wrap items-center gap-2 pointer-events-none", children: [
      /* @__PURE__ */ M("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "텍스트" }),
      /* @__PURE__ */ B("label", { title: "글씨 색", className: "pointer-events-auto w-8 h-8 rounded-lg border relative overflow-hidden cursor-pointer flex items-center justify-center text-[11px] font-bold shadow-sm", style: { background: Ee(t), color: ut.white, mixBlendMode: "normal" }, children: [
        /* @__PURE__ */ M("span", { "aria-hidden": "true", children: "A" }),
        /* @__PURE__ */ M("input", { "data-canvas-control": "text-color", type: "color", "aria-label": "글씨 색", value: t.textColor ?? Ee(t), onChange: (c) => o({ textColor: c.target.value }), className: "absolute inset-0 opacity-0 cursor-pointer" })
      ] }),
      /* @__PURE__ */ B("div", { className: `pointer-events-none flex items-center gap-0.5 px-1 rounded-lg border ${e ? "border-slate-700 bg-slate-950/60" : "border-slate-200 bg-slate-50"}`, children: [
        /* @__PURE__ */ M("span", { className: "px-1 text-[10px] font-medium opacity-60", children: "크기" }),
        /* @__PURE__ */ M("button", { type: "button", title: "글씨 작게", "aria-label": "글씨 작게", onClick: () => o({ fontSize: Math.max(8, f - 2) }), className: `pointer-events-auto w-7 h-7 rounded-md flex items-center justify-center ${p}`, children: /* @__PURE__ */ M(Gi, { className: "w-3.5 h-3.5" }) }),
        /* @__PURE__ */ M("span", { className: "pointer-events-none w-8 text-center text-xs font-semibold tabular-nums", children: f }),
        /* @__PURE__ */ M("button", { type: "button", title: "글씨 크게", "aria-label": "글씨 크게", onClick: () => o({ fontSize: Math.min(96, f + 2) }), className: `pointer-events-auto w-7 h-7 rounded-md flex items-center justify-center ${p}`, children: /* @__PURE__ */ M(Vi, { className: "w-3.5 h-3.5" }) })
      ] }),
      /* @__PURE__ */ B("label", { className: `pointer-events-auto relative flex items-center h-8 rounded-lg border ${e ? "bg-slate-950 border-slate-700" : "bg-white border-slate-200"}`, children: [
        /* @__PURE__ */ M("select", { title: "글꼴", "aria-label": "글꼴", value: t.fontFamily ?? "sans", onChange: (c) => {
          const v = Dl(c.target.value);
          o(v === "custom" ? { fontFamily: "custom", customFontFamily: t.customFontFamily } : { fontFamily: v, customFontFamily: void 0 });
        }, className: `h-full min-w-20 appearance-none bg-transparent rounded-lg text-xs font-medium pl-2 pr-7 outline-none ${e ? "text-slate-200" : "text-slate-700"}`, children: Xl.map((c) => /* @__PURE__ */ M("option", { value: c, className: e ? "bg-slate-900 text-slate-200" : "bg-white text-slate-800", children: Xe[c].label }, c)) }),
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
      /* @__PURE__ */ M("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [["left", qi, "왼쪽 정렬"], ["center", Zi, "가운데 정렬"], ["right", Ji, "오른쪽 정렬"]].map(([c, v, u]) => /* @__PURE__ */ M("button", { type: "button", "aria-label": u, title: u, onClick: () => o({ textAlign: c }), className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${se(t) === c ? "bg-blue-600 text-white shadow-sm" : p}`, children: /* @__PURE__ */ M(v, { className: "w-4 h-4" }) }, c)) }),
      /* @__PURE__ */ M(La, { shape: t, patchSelected: o, btn: p, compact: !0 }),
      n && /* @__PURE__ */ B(Ht, { children: [
        /* @__PURE__ */ M("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: "목록" }),
        /* @__PURE__ */ M("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [["bullet", _s, "글머리표 목록"], ["dash", null, "대시 목록"], ["number", Ws, "번호 목록"]].map(([c, v, u]) => /* @__PURE__ */ M("button", { type: "button", onClick: () => a(c), "aria-label": u, title: u, className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${p}`, children: v ? /* @__PURE__ */ M(v, { className: "w-4 h-4" }) : /* @__PURE__ */ M("span", { className: "text-base leading-none", children: "–" }) }, c)) }),
        /* @__PURE__ */ M("div", { className: `pointer-events-none flex items-center gap-0.5 p-0.5 rounded-lg ${e ? "bg-slate-950/70" : "bg-slate-50"}`, children: [{ cmd: "bold", Icon: Ks, label: "굵게" }, { cmd: "italic", Icon: Hs, label: "기울임" }, { cmd: "underline", Icon: Bs, label: "밑줄" }].map(({ cmd: c, Icon: v, label: u }) => /* @__PURE__ */ M("button", { type: "button", onClick: () => i(c), "aria-label": u, title: u, className: `pointer-events-auto w-8 h-8 rounded-md flex items-center justify-center ${p}`, children: /* @__PURE__ */ M(v, { className: "w-4 h-4" }) }, c)) })
      ] })
    ] })
  ] });
}
const Ql = [2, 4, 6, 8], vi = Math.PI / 12;
function tu(t) {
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
function Br(t) {
  return t.type === "note" || t.type === "card" || t.type === "rect" || t.type === "ellipse" || t.type === "triangle" || t.type === "diamond" || t.type === "hexagon" || t.type === "star";
}
function bi(t) {
  return t.type === "draw" || t.type === "arrow" || t.type === "frame" || t.type === "rect" || t.type === "ellipse" || t.type === "triangle" || t.type === "diamond" || t.type === "hexagon" || t.type === "star";
}
function eu({
  shape: t,
  selection: e,
  selectionActions: n,
  shapes: r,
  camera: o,
  canvasSize: i,
  isDarkMode: a,
  editing: s,
  showPalette: f,
  installedFontFamilies: p,
  setShowPalette: c,
  setActiveColor: v,
  patchSelected: u,
  applyFormat: b,
  applyList: g,
  applyCustomFontFamily: y,
  onClose: d
}) {
  var R;
  const x = a ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100", l = e.length > 1, m = e.some((K) => !!K.groupId), w = t.type === "draw", S = w || bi(t) && !Br(t) ? "stroke" : Br(t) ? "fill" : "text", [h, C] = gt(S), [Y, I] = gt("");
  me(() => C(S), [S, t.id]);
  const k = h === "text" ? Ee(t) : h === "stroke" ? t.strokeColor ?? (t.color ? Et[t.color].border : ut.ink) : In(t);
  me(() => I(Cn(k).toUpperCase()), [k]);
  const X = Cn(k), $ = (K) => {
    u(w || h === "stroke" ? { strokeColor: K } : h === "text" ? { textColor: K } : { fillColor: K });
  }, T = (K) => {
    v(K), u(w || h === "stroke" ? { color: K, strokeColor: void 0 } : h === "text" ? { textColor: Et[K].text } : { color: K, fillColor: void 0 }), c(!1);
  }, { inspectorRef: D, position: F } = Rl(t, e, r, o, i), G = e.every(tu), vt = new Set(e.map(yi)).size === 1 ? yi(t) : void 0, z = Ul(t), nt = t.type === "image" ? "arrange" : t.type === "arrow" ? "arrow" : z[0] ?? "color", [st, $t] = gt(nt);
  me(() => {
    z.includes(st) || $t(nt);
  }, [nt, z, st]);
  const dt = t.type === "arrow" && !!((R = t.orthogonalWaypoints) != null && R.length), kt = t.type === "arrow" ? t.arrowStart ?? "none" : "none", yt = t.type === "arrow" ? t.arrowEnd ?? "arrow" : "arrow", _ = (K, ct, Xt, St, E = St) => /* @__PURE__ */ M("button", { type: "button", title: St, "aria-label": E, onClick: Xt, className: `h-7 min-w-9 px-2 rounded text-[11px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 ${ct ? "bg-blue-600 text-white" : x}`, children: K }), q = (K, ct = "") => /* @__PURE__ */ M("span", { className: `px-1 text-[10px] font-semibold tracking-wide opacity-60 ${ct}`, children: K }), U = (K, ct, Xt, St, E = !1) => /* @__PURE__ */ M(
    "button",
    {
      type: "button",
      title: ct,
      "aria-label": ct,
      disabled: !St,
      onClick: Xt,
      className: `w-8 h-8 rounded-lg flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default ${E ? "text-rose-500 hover:bg-rose-500/10" : x}`,
      children: /* @__PURE__ */ M(K, { className: "w-4 h-4" })
    }
  ), Z = { color: "색상", text: "텍스트", arrow: "선", arrange: "정렬", diagram: "Diagram" };
  return /* @__PURE__ */ B("div", { ref: D, "data-canvas-inspector": w ? "draw" : "text", className: `absolute z-40 pointer-events-auto flex flex-col gap-1.5 p-2 rounded-xl border shadow-xl backdrop-blur-sm max-w-[calc(100vw-2rem)] ${a ? "bg-slate-900/95 border-slate-700 text-slate-200" : "bg-white/95 border-slate-200 text-slate-700"}`, style: { left: `max(${F.left}px, var(--canvas-selection-inset, 8px))`, top: F.top }, onPointerDown: (K) => {
    K.stopPropagation();
    const ct = K.target instanceof Element ? K.target : null;
    ct != null && ct.closest("input, select, textarea") || K.preventDefault();
  }, onClick: (K) => K.stopPropagation(), children: [
    l ? /* @__PURE__ */ B("div", { className: "flex items-center gap-1 px-1 text-[11px] font-semibold opacity-70", children: [
      /* @__PURE__ */ B("span", { className: "flex-1", children: [
        e.length,
        "개 선택됨"
      ] }),
      d && /* @__PURE__ */ M("button", { type: "button", title: "설정 닫기", "aria-label": "설정 닫기", onClick: d, className: `w-10 h-10 rounded-lg flex items-center justify-center ${x}`, children: "×" })
    ] }) : /* @__PURE__ */ B("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ M("div", { className: "flex flex-wrap items-center gap-1 pointer-events-auto flex-1", role: "tablist", "aria-label": "선택 개체 도구 그룹", children: z.map((K) => /* @__PURE__ */ M("button", { type: "button", role: "tab", "aria-selected": st === K, onClick: () => $t(K), className: `h-7 px-2.5 rounded-lg text-[11px] font-semibold transition-colors ${st === K ? "bg-blue-600 text-white" : x}`, children: Z[K] }, K)) }),
      d && /* @__PURE__ */ M("button", { type: "button", title: "설정 닫기", "aria-label": "설정 닫기", onClick: d, className: `w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${x}`, children: "×" })
    ] }),
    /* @__PURE__ */ B("div", { className: "relative flex items-center gap-1.5 pointer-events-none", style: { display: l || st === "color" ? void 0 : "none" }, children: [
      /* @__PURE__ */ M("span", { className: "pointer-events-none px-1 text-[10px] font-semibold tracking-wide opacity-60", children: w ? "그리기" : "색상" }),
      /* @__PURE__ */ M("button", { type: "button", title: w ? "그리기 무지개 컬러휠" : "무지개 컬러휠", "aria-label": w ? "그리기 무지개 컬러휠" : "무지개 컬러휠", onClick: () => c((K) => !K), className: `pointer-events-auto w-8 h-8 rounded-lg border flex items-center justify-center transition-colors ${a ? "border-slate-700 hover:bg-slate-800" : "border-slate-200 hover:bg-slate-50"}`, children: /* @__PURE__ */ M("span", { className: "canvas-color-wheel-trigger", "aria-hidden": "true", children: /* @__PURE__ */ M("span", { className: "canvas-color-wheel-trigger-dot", style: { background: X } }) }) }),
      f && /* @__PURE__ */ B("div", { "data-canvas-color-popover": !0, className: `pointer-events-auto absolute left-0 top-10 z-50 flex flex-col gap-2 p-2.5 rounded-xl border shadow-xl ${a ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`, children: [
        !w && /* @__PURE__ */ B("div", { className: "canvas-color-targets", role: "tablist", "aria-label": "세부 색상 대상", children: [
          Br(t) && /* @__PURE__ */ M("button", { type: "button", role: "tab", "aria-selected": h === "fill", onClick: () => C("fill"), className: h === "fill" ? "is-active" : "", children: "배경" }),
          bi(t) && /* @__PURE__ */ M("button", { type: "button", role: "tab", "aria-selected": h === "stroke", onClick: () => C("stroke"), className: h === "stroke" ? "is-active" : "", children: "선" }),
          /* @__PURE__ */ M("button", { type: "button", role: "tab", "aria-selected": h === "text", onClick: () => C("text"), className: h === "text" ? "is-active" : "", children: "글씨" })
        ] }),
        /* @__PURE__ */ M("div", { className: "canvas-color-presets", "aria-label": "기본 색상", children: wr.map((K) => /* @__PURE__ */ M("button", { type: "button", title: Et[K].label, "aria-label": `색 ${Et[K].label}`, onClick: () => T(K), className: "canvas-color-preset", style: { background: Et[K][h === "stroke" ? "border" : h === "text" ? "text" : "bg"], borderColor: Et[K].border, outline: t.color === K && !t.fillColor && !t.strokeColor ? `2px solid ${ut.blue}` : void 0, outlineOffset: 1 } }, K)) }),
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
              onChange: (K) => {
                const ct = K.currentTarget.value.replace(/[^0-9a-f]/gi, "").slice(0, 6);
                I(`#${ct}`.toUpperCase()), ct.length === 6 && $(`#${ct}`);
              },
              onBlur: () => I(Cn(k).toUpperCase()),
              onPointerDown: (K) => K.stopPropagation(),
              className: "canvas-color-hex-input"
            }
          )
        ] })
      ] })
    ] }),
    !l && st !== "color" && !w && /* @__PURE__ */ B(Ht, { children: [
      st === "text" && /* @__PURE__ */ M(Jl, { s: t, isDarkMode: a, editing: s, installedFontFamilies: p, patchSelected: u, applyFormat: b, applyList: g, applyCustomFontFamily: y }),
      (st === "arrange" && t.type === "card" || st === "arrow" && t.type === "arrow") && /* @__PURE__ */ B("div", { className: `flex flex-wrap items-center gap-2 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
        t.type === "card" && /* @__PURE__ */ B(Ht, { children: [
          /* @__PURE__ */ M("div", { className: `w-px h-6 ${a ? "bg-slate-700" : "bg-slate-200"}` }),
          /* @__PURE__ */ M("input", { type: "text", title: "카드 Type", "aria-label": "카드 Type", value: t.category ?? "", placeholder: "TYPE", onPointerDown: (K) => K.stopPropagation(), onChange: (K) => u({ category: K.target.value.toUpperCase() }), className: `h-7 w-24 rounded text-[11px] px-1.5 border uppercase ${a ? "bg-slate-950 border-slate-700 text-slate-200" : "bg-white border-slate-200 text-slate-700"}` })
        ] }),
        t.type === "arrow" && /* @__PURE__ */ B("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ B("div", { className: "flex items-center gap-1", children: [
            q("경로"),
            _("직선", (t.routing ?? "straight") === "straight", () => u({ routing: "straight", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직선"),
            _("직각", t.routing === "orthogonal", () => u({ routing: "orthogonal", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직각: 자동으로 장애물 회피"),
            _("곡선", (t.routing ?? "") === "curved", () => u({ routing: "curved", bend: t.bend || 60, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "곡선"),
            dt && _("자동", !1, () => u({ routing: "orthogonal", orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), "직각 경로를 자동으로 다시 계산")
          ] }),
          /* @__PURE__ */ B("div", { className: "flex items-center gap-1", children: [
            q("선"),
            _("—", (t.strokeStyle ?? "solid") === "solid", () => u({ strokeStyle: "solid" }), "실선"),
            _("- -", t.strokeStyle === "dashed", () => u({ strokeStyle: "dashed" }), "파선"),
            _("···", t.strokeStyle === "dotted", () => u({ strokeStyle: "dotted" }), "점선")
          ] }),
          /* @__PURE__ */ B("div", { className: "flex items-center gap-1", children: [
            q("시작"),
            _(kt === "none" ? "○" : kt === "dot" ? "●" : "◀", kt !== "none", () => u({ arrowStart: kt === "none" ? "arrow" : kt === "arrow" ? "dot" : "none" }), "시작점 표식", `시작점 표식: ${kt === "none" ? "없음" : kt === "dot" ? "점" : "화살표"}`)
          ] }),
          /* @__PURE__ */ B("div", { className: "flex items-center gap-1", children: [
            q("끝"),
            _(yt === "none" ? "○" : yt === "dot" ? "●" : "▶", yt !== "none", () => u({ arrowEnd: yt === "arrow" ? "dot" : yt === "dot" ? "none" : "arrow" }), "끝점 표식", `끝점 표식: ${yt === "none" ? "없음" : yt === "dot" ? "점" : "화살표"}`)
          ] })
        ] })
      ] }),
      st === "diagram" && /* @__PURE__ */ M("div", { className: `pt-1.5 border-t text-[11px] opacity-70 ${a ? "border-slate-700" : "border-slate-100"}`, children: "Mermaid 소스는 오른쪽 Diagram 편집기에서 수정할 수 있습니다." })
    ] }),
    (l || st === "arrange") && /* @__PURE__ */ B("div", { className: "flex flex-wrap items-center gap-1 pointer-events-auto", children: [
      U(Us, "맨 앞으로", () => n.reorderSelected("front"), !0),
      U(na, "앞으로", () => n.reorderSelected("forward"), !0),
      U(ra, "뒤로", () => n.reorderSelected("backward"), !0),
      U(Gs, "맨 뒤로", () => n.reorderSelected("back"), !0)
    ] }),
    G && (l || st === "color" || st === "arrow") && /* @__PURE__ */ B("div", { className: `flex flex-wrap items-center gap-1 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
      q("굵기"),
      Ql.map((K) => /* @__PURE__ */ M(ot.Fragment, { children: _(String(K), vt === K, () => u({ strokeWidth: K }), `굵기 ${K}`) }, K))
    ] }),
    /* @__PURE__ */ B("div", { className: `canvas-selection-actions flex flex-wrap items-center gap-1 pt-1.5 border-t pointer-events-auto ${a ? "border-slate-700" : "border-slate-100"}`, children: [
      q("선택", "canvas-selection-label"),
      /* @__PURE__ */ B("div", { className: "canvas-selection-action-buttons flex flex-wrap items-center gap-1 pointer-events-auto", children: [
        U(Qi, "그룹 (Ctrl+G)", n.group, l),
        U(js, "그룹 해제 (Ctrl+Shift+G)", n.ungroup, m),
        U(Rs, "복사 (Ctrl+C)", n.copySelected, !0),
        U(Vs, "붙여넣기 (Ctrl+V)", () => {
          n.pasteClipboard();
        }, !0),
        U(to, "복제", n.duplicateSelected, !0),
        U(ta, "잠금/잠금 해제 (⇧⌘L)", n.toggleLocked, !0),
        U(qs, "왼쪽으로 15도 회전", () => n.rotateSelected(-vi), !0),
        U(oa, "오른쪽으로 15도 회전", () => n.rotateSelected(vi), !0),
        U(Zs, "회전 초기화", () => n.rotateSelected(0), !0),
        U(ea, "삭제 (Delete)", n.deleteSelected, !0, !0)
      ] })
    ] })
  ] });
}
const nu = [2, 4, 6, 8], ru = ["small", "medium", "large"], wi = { small: "작게", medium: "보통", large: "크게" }, or = 28, Zt = 36, ou = [
  { tool: "draw", label: "펜", Icon: ia },
  { tool: "highlighter", label: "형광펜", Icon: Qs },
  { tool: "eraser", label: "지우개", Icon: tc },
  { tool: "lasso", label: "올가미 선택", Icon: ec }
], iu = [
  { key: "raw", label: "필압 펜", Icon: ia },
  { key: "smoothed", label: "매끈한 펜", Icon: rc }
], Fa = "chois_canvas_strip_layout", ki = { orientation: "horizontal", position: null };
function au() {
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
function jr(t, e, n) {
  return {
    x: Math.round(Math.min(Math.max(8, t.x), Math.max(8, n.width - e.width - 8))),
    y: Math.round(Math.min(Math.max(8, t.y), Math.max(8, n.height - e.height - 8)))
  };
}
function su(t) {
  return t === "draw" || t === "highlighter" || t === "eraser" || t === "lasso";
}
function co(t, e) {
  return { boxShadow: `0 0 0 2px ${e ? "#0f172a" : "#ffffff"}, 0 0 0 4px ${t}` };
}
function cu({
  tool: t,
  activeColor: e,
  customColor: n,
  onSelectCustomColor: r,
  drawStrokeWidth: o,
  drawInkStyle: i,
  objectSnapEnabled: a,
  onSelectInkStyle: s,
  onSelectObjectSnap: f,
  openPanel: p,
  onOpenPanelChange: c,
  isDarkMode: v,
  onSelectColor: u,
  onSelectStrokeWidth: b,
  onSelectTool: g,
  eraserSettings: y,
  onSelectEraserSettings: d,
  holdToShape: x,
  onSelectHoldToShape: l,
  fastPenInput: m,
  onSelectFastPenInput: w
}) {
  const [S, h] = gt(null), C = p === void 0 ? S : p, Y = (L) => {
    c ? c(L) : h(L);
  }, [I, k] = gt(au), X = xt(null), $ = xt(null), T = xt(null), D = su(t), F = I.orientation === "vertical", G = (L) => {
    k(L), Mi(L);
  }, A = () => {
    const L = X.current, V = (L == null ? void 0 : L.offsetParent) ?? (L == null ? void 0 : L.parentElement);
    return !L || !V ? null : { wrapper: L.getBoundingClientRect(), container: V.getBoundingClientRect() };
  };
  me(() => {
    if (!D || !I.position) return;
    const L = A();
    if (!L || L.container.width === 0) return;
    const V = jr(I.position, L.wrapper, L.container);
    (V.x !== I.position.x || V.y !== I.position.y) && G({ ...I, position: V });
  });
  const vt = (L) => {
    const V = A();
    if (V) {
      L.preventDefault(), T.current = {
        pointerId: L.pointerId,
        startX: L.clientX,
        startY: L.clientY,
        originX: V.wrapper.left - V.container.left,
        originY: V.wrapper.top - V.container.top
      };
      try {
        L.currentTarget.setPointerCapture(L.pointerId);
      } catch {
      }
    }
  }, z = (L) => {
    const V = T.current;
    if (!V || V.pointerId !== L.pointerId) return;
    const at = A();
    if (!at) return;
    const wt = jr(
      { x: V.originX + L.clientX - V.startX, y: V.originY + L.clientY - V.startY },
      at.wrapper,
      at.container
    );
    k((Ot) => ({ ...Ot, position: wt }));
  }, nt = (L) => {
    !T.current || T.current.pointerId !== L.pointerId || (T.current = null, k((V) => (Mi(V), V)));
  }, st = (L) => {
    const V = L.shiftKey ? 64 : 16, at = { ArrowLeft: [-V, 0], ArrowRight: [V, 0], ArrowUp: [0, -V], ArrowDown: [0, V] }[L.key];
    if (L.key === "Home") {
      L.preventDefault(), G({ ...I, position: null });
      return;
    }
    if (!at) return;
    const wt = A();
    if (!wt) return;
    L.preventDefault();
    const Ot = I.position ?? { x: wt.wrapper.left - wt.container.left, y: wt.wrapper.top - wt.container.top };
    G({ ...I, position: jr({ x: Ot.x + at[0], y: Ot.y + at[1] }, wt.wrapper, wt.container) });
  }, $t = xt(null), dt = D && (t === "draw" || t === "highlighter") && C === "settings";
  if (me(() => {
    var L;
    dt && ((L = $t.current) == null || L.focus());
  }, [dt]), !D) return null;
  const kt = I.position ? I.position.x > (typeof window > "u" ? 0 : window.innerWidth / 2) : !0, yt = t === "draw" || t === "highlighter", _ = t === "eraser", q = n ?? Et[e].border, U = t === "highlighter", Z = yt ? C : null, R = Z === "settings" && !F, K = (L) => Y(C === L ? null : L), ct = () => {
    var L;
    Y(null), (L = $.current) == null || L.focus();
  }, Xt = (L) => {
    L.key === "Escape" && (L.stopPropagation(), ct());
  }, St = Z !== "settings" ? null : (() => {
    const L = o, V = t === "highlighter" ? "highlighter" : "pen", at = [];
    for (let Ot = 12; Ot <= 208; Ot += 6) at.push([Ot, 28 + Math.sin((Ot - 12) / 36) * 11]);
    const wt = i === "raw";
    return {
      d: wt ? wa(at) : oo(at, L, V),
      filled: !wt,
      width: V === "highlighter" ? L * 2.5 : L,
      opacity: V === "highlighter" ? 0.35 : 1,
      color: q
    };
  })(), E = v ? "bg-slate-900/90 border-slate-700 text-slate-200 shadow-slate-950/40" : "bg-white/90 border-slate-200 text-slate-700 shadow-slate-300/40", O = v ? "hover:bg-slate-800 text-slate-300" : "hover:bg-slate-100 text-slate-700", Q = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500", W = /* @__PURE__ */ M(
    "span",
    {
      "aria-hidden": "true",
      style: { width: F ? 24 : 1, height: F ? 1 : 24, flex: "none", alignSelf: "center", background: v ? "#334155" : "#e2e8f0" }
    }
  ), bt = (L, V, at = 0) => F ? { display: "grid", gridTemplateColumns: `repeat(${V}, auto)`, gap: L, padding: at, justifyContent: "center", flex: "none" } : { display: "flex", alignItems: "center", gap: L, padding: at, flex: "none" }, lt = { background: "#2563eb", color: "#ffffff" }, Ct = (L, V, at, wt) => /* @__PURE__ */ M(
    "button",
    {
      type: "button",
      "aria-label": L,
      "aria-pressed": V,
      title: wt,
      onClick: at,
      className: `rounded-lg px-2 py-1 text-xs font-semibold ${Q} ${O}`,
      style: { minHeight: Zt, whiteSpace: "nowrap", flex: "none", ...V ? lt : {} },
      children: L
    },
    L
  ), Yt = U ? "형광펜 설정" : _ ? "지우개 설정" : t === "lasso" ? "올가미 선택" : "펜 설정";
  return /* @__PURE__ */ B(
    "div",
    {
      ref: X,
      "data-canvas-pen-palette": "true",
      "data-canvas-pen-current-color": q,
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
            "aria-label": Yt,
            "aria-orientation": I.orientation,
            className: `border backdrop-blur-md ${R ? "" : "shadow-xl"} ${E}`,
            style: {
              display: "flex",
              flexDirection: F ? "column" : "row",
              alignItems: "center",
              gap: 8,
              padding: F ? "10px 6px" : "6px 10px",
              borderRadius: R ? "22px 22px 0 0" : F ? 24 : 999,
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
              /* @__PURE__ */ M("div", { style: bt(0, 2), children: /* @__PURE__ */ M(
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
                  onDoubleClick: () => G({ ...I, position: null }),
                  onKeyDown: st,
                  className: `rounded-lg flex items-center justify-center ${Q} ${O}`,
                  style: { width: F ? Zt : 22, height: F ? 22 : Zt, flex: "none", cursor: "grab", touchAction: "none" },
                  children: /* @__PURE__ */ M(Js, { className: "w-4 h-4", "aria-hidden": "true", style: F ? { transform: "rotate(90deg)" } : void 0 })
                }
              ) }),
              g && /* @__PURE__ */ B(Ht, { children: [
                /* @__PURE__ */ M("div", { role: "radiogroup", "aria-label": "필기 도구", style: bt(2, 2), children: ou.map(({ tool: L, label: V, Icon: at }) => {
                  const wt = t === L;
                  return /* @__PURE__ */ M(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": wt,
                      "aria-label": V,
                      title: V,
                      "data-canvas-strip-tool": L,
                      onClick: () => {
                        wt && yt ? K("settings") : g(L);
                      },
                      className: `rounded-lg flex items-center justify-center ${Q} ${O}`,
                      style: { width: Zt, height: Zt, flex: "none", ...wt ? lt : {} },
                      children: /* @__PURE__ */ M(at, { className: "w-4 h-4", "aria-hidden": "true" })
                    },
                    L
                  );
                }) }),
                W
              ] }),
              yt && /* @__PURE__ */ B(Ht, { children: [
                /* @__PURE__ */ B("div", { role: "radiogroup", "aria-label": "펜 색상 선택", style: bt(6, 3, 4), children: [
                  wr.map((L) => {
                    const V = Et[L], at = !n && e === L;
                    return /* @__PURE__ */ M(
                      "button",
                      {
                        type: "button",
                        role: "radio",
                        "aria-checked": at,
                        title: `${V.label} 선택`,
                        "aria-label": V.label,
                        onClick: () => u(L),
                        "data-canvas-pen-color": L,
                        "data-selected": at ? "true" : void 0,
                        className: `rounded-full ${Q}`,
                        style: {
                          width: or,
                          height: or,
                          flex: "none",
                          backgroundColor: V.border,
                          border: v ? "1px solid #ffffff66" : `1px solid ${V.border}`,
                          ...at ? co(v && L === "ink" ? "#e2e8f0" : V.border, v) : {}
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
                      onClick: () => K("wheel"),
                      className: `relative rounded-full ${Q}`,
                      style: {
                        width: or,
                        height: or,
                        flex: "none",
                        background: "conic-gradient(#ef4444, #f59e0b, #eab308, #22c55e, #06b6d4, #3b82f6, #8b5cf6, #ec4899, #ef4444)",
                        ...n ? co(n, v) : {}
                      },
                      children: n && /* @__PURE__ */ M("span", { className: "absolute rounded-full border-2 border-white", style: { inset: 5, background: n } })
                    }
                  )
                ] }),
                W,
                /* @__PURE__ */ M("div", { role: "group", "aria-label": "두께", style: bt(2, 2), children: nu.map((L) => {
                  const V = o === L;
                  return /* @__PURE__ */ M(
                    "button",
                    {
                      type: "button",
                      title: `두께 ${L}px`,
                      "aria-label": `두께 ${L}px`,
                      "data-canvas-pen-width": L,
                      "aria-pressed": V,
                      onClick: () => b(L),
                      className: `rounded-lg flex items-center justify-center transition-colors ${Q} ${V ? "bg-blue-600 text-white" : O}`,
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
                W,
                /* @__PURE__ */ M(
                  "button",
                  {
                    ref: $,
                    type: "button",
                    "aria-label": "펜 도구",
                    "aria-expanded": Z === "settings",
                    title: "펜 도구",
                    "data-canvas-pen-settings-toggle": "true",
                    onClick: () => K("settings"),
                    className: `rounded-lg flex items-center justify-center ${Q} ${O}`,
                    style: { width: Zt, height: Zt, flex: "none", ...Z === "settings" ? lt : {} },
                    children: /* @__PURE__ */ M(nc, { className: "w-4 h-4", "aria-hidden": "true" })
                  }
                )
              ] }),
              _ && y && d && /* @__PURE__ */ B(Ht, { children: [
                /* @__PURE__ */ M("div", { role: "radiogroup", "aria-label": "지우개 크기", style: bt(2, 1), children: ru.map((L) => {
                  const V = y.size === L, at = Math.round(wo[L] * 0.8);
                  return /* @__PURE__ */ M(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": V,
                      "aria-label": `지우개 ${wi[L]}`,
                      title: `지우개 ${wi[L]}`,
                      onClick: () => d({ size: L }),
                      className: `rounded-lg flex items-center justify-center ${Q} ${O}`,
                      style: { width: Zt, height: Zt, flex: "none", ...V ? lt : {} },
                      children: /* @__PURE__ */ M("span", { "aria-hidden": "true", style: { width: at, height: at, borderRadius: 999, border: "1.5px solid currentColor" } })
                    },
                    L
                  );
                }) }),
                W,
                Ct(
                  "손글씨만",
                  y.inkOnly,
                  () => d({ inkOnly: !y.inkOnly }),
                  "켜면 메모지·도형·이미지는 지우지 않고 손글씨만 지웁니다"
                ),
                Ct(
                  "획 전체",
                  y.wholeStroke,
                  () => d({ wholeStroke: !y.wholeStroke }),
                  "켜면 닿은 획을 통째로 지웁니다. 끄면 닿은 부분만 지웁니다"
                )
              ] }),
              t === "lasso" && /* @__PURE__ */ M("span", { className: "text-xs font-semibold", style: { whiteSpace: "nowrap", padding: F ? "2px 0" : "0 6px", flex: "none" }, children: "감싸서 선택" }),
              W,
              /* @__PURE__ */ M(
                "button",
                {
                  type: "button",
                  "aria-label": F ? "가로로 놓기" : "세로로 놓기",
                  title: F ? "필기 막대를 가로로" : "필기 막대를 세로로",
                  "data-canvas-strip-orientation-toggle": "true",
                  onClick: () => {
                    Y(null), G({ ...I, orientation: F ? "horizontal" : "vertical" });
                  },
                  className: `rounded-lg flex items-center justify-center ${Q} ${O}`,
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
            ref: Z === "settings" ? $t : void 0,
            tabIndex: Z === "settings" ? -1 : void 0,
            role: Z === "settings" ? "dialog" : void 0,
            "aria-label": Z === "settings" ? "펜 도구" : void 0,
            onKeyDown: Z === "settings" ? Xt : void 0,
            className: `border shadow-xl backdrop-blur-md ${E}`,
            style: {
              position: "absolute",
              // Below a horizontal strip; beside a vertical one, on the side with room.
              ...R ? { top: "100%", left: 0, right: 0, borderTop: 0, borderRadius: "0 0 22px 22px" } : F ? kt ? { top: 0, right: "calc(100% + 8px)" } : { top: 0, left: "calc(100% + 8px)" } : { top: "calc(100% + 8px)", left: "50%", transform: "translateX(-50%)" },
              padding: 10,
              display: "flex",
              flexDirection: R ? "row" : "column",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              ...R ? {} : { borderRadius: 16 }
            },
            children: [
              Z === "wheel" && r && /* @__PURE__ */ M(Ta, { value: q, onChange: r, onPickWhite: () => Y(null) }),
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
                      children: St && (St.filled ? /* @__PURE__ */ M("path", { d: St.d, fill: St.color, fillOpacity: St.opacity }) : /* @__PURE__ */ M("path", { d: St.d, fill: "none", stroke: St.color, strokeOpacity: St.opacity, strokeWidth: St.width, strokeLinecap: "round", strokeLinejoin: "round" }))
                    }
                  ),
                  /* @__PURE__ */ M("div", { role: "radiogroup", "aria-label": "획 스타일", style: { display: "flex", gap: 8 }, children: iu.map((L) => {
                    const V = L.key === i;
                    return /* @__PURE__ */ B("div", { style: { display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }, children: [
                      /* @__PURE__ */ M(
                        "button",
                        {
                          type: "button",
                          role: "radio",
                          "aria-checked": V,
                          "aria-label": L.label,
                          title: L.label,
                          "data-canvas-pen-kind": L.key,
                          onClick: () => s(L.key),
                          className: `rounded-full flex items-center justify-center ${Q} ${V ? "bg-blue-600 text-white" : O}`,
                          style: { width: 40, height: 40, flex: "none" },
                          children: /* @__PURE__ */ M(L.Icon, { className: "w-4 h-4", "aria-hidden": "true" })
                        }
                      ),
                      /* @__PURE__ */ M("span", { className: "text-xs", style: { lineHeight: 1, whiteSpace: "nowrap" }, children: L.label })
                    ] }, L.key);
                  }) })
                ] }),
                /* @__PURE__ */ B("div", { className: "flex flex-wrap justify-center", style: { gap: 6, maxWidth: R ? 340 : 220 }, children: [
                  l && Ct(
                    "멈추면 도형",
                    !!x,
                    () => l(!x),
                    "그리고 펜을 잠깐 멈추면 직선·원·사각형·삼각형으로 바꿉니다"
                  ),
                  Ct(
                    "개체 정렬",
                    a,
                    () => f(!a),
                    "개체 이동 시 주변 개체에 자동 정렬"
                  ),
                  m !== void 0 && w && Ct(
                    "빠른 필기 (실험)",
                    !!m,
                    () => w(!m),
                    "예측 점과 저지연 캔버스로 펜 지연을 줄입니다. 아이패드에서 비교해 보세요."
                  )
                ] }),
                /* @__PURE__ */ M(
                  "button",
                  {
                    type: "button",
                    "aria-label": "펜 도구 닫기",
                    onClick: ct,
                    className: `rounded-lg flex items-center justify-center ${Q} ${O}`,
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
const lu = {
  note: !0,
  card: !0,
  text: !0,
  rect: !0,
  ellipse: !0,
  triangle: !0,
  diamond: !0,
  hexagon: !0,
  star: !0
}, uu = 80, Aa = 0.5;
function Sr(t) {
  return lu[t] === !0;
}
function gr(t) {
  return {
    minX: Math.min(t.x, t.x + t.w),
    minY: Math.min(t.y, t.y + t.h),
    maxX: Math.max(t.x, t.x + t.w),
    maxY: Math.max(t.y, t.y + t.h)
  };
}
function du(t, e) {
  const n = new Map(t.map((o) => [o.id, o])), r = [];
  for (const o of t) {
    if (o.type !== "arrow" || o.fromId !== e || typeof o.toId != "string" || o.toId === e) continue;
    const i = n.get(o.toId);
    i && Sr(i.type) && !r.includes(i) && r.push(i);
  }
  return r;
}
function fu(t, e) {
  const n = new Map(t.map((r) => [r.id, r]));
  for (const r of t) {
    if (r.type !== "arrow" || r.toId !== e || typeof r.fromId != "string" || r.fromId === e) continue;
    const o = n.get(r.fromId);
    if (o && Sr(o.type)) return o;
  }
  return null;
}
function Oa(t, e, n, r) {
  const o = t.filter((a) => a.type !== "arrow" && a.type !== "draw").map(gr);
  let i = e.y;
  for (let a = 0; a <= o.length; a++) {
    const s = o.find((f) => e.x < f.maxX && e.x + n.w > f.minX && i < f.maxY + r && i + n.h > f.minY - r);
    if (!s) break;
    i = s.maxY + r;
  }
  return { x: e.x, y: i };
}
function _a(t, e, n) {
  const r = gr(e), o = n ?? { w: r.maxX - r.minX, h: r.maxY - r.minY }, i = o.h * Aa, a = r.maxX + uu, s = du(t, e.id).map(gr), f = s.length === 0 ? r.minY : Math.max(...s.map((p) => p.maxY)) + i;
  return Oa(t, { x: a, y: f }, o, i);
}
function hu(t, e) {
  const n = gr(e), r = { w: n.maxX - n.minX, h: n.maxY - n.minY }, o = fu(t, e.id);
  if (o) return { placement: _a(t, o, r), parent: o };
  const i = r.h * Aa;
  return { placement: Oa(t, { x: n.minX, y: n.maxY + i }, r, i), parent: null };
}
function Mo(t, e, n) {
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
function $r(t, e, n) {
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
function mu(t, e, n) {
  const r = Mo(e, _a(t, e), n());
  return { additions: [r, $r(e.id, r.id, n())], nodeId: r.id };
}
function pu(t, e, n) {
  const { placement: r, parent: o } = hu(t, e), i = Mo(e, r, n());
  return { additions: o ? [i, $r(o.id, i.id, n())] : [i], nodeId: i.id };
}
function xu(t, e) {
  let n = "";
  for (const r of t) {
    if (n.length + r.length > e) break;
    n += r;
  }
  return n;
}
const gu = [2, 4, 6, 8], vu = {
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
function yu(t) {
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
      return yu(t);
  }
}
const $i = [
  { mode: "left", Icon: oc, label: "왼쪽 맞춤" },
  { mode: "center", Icon: aa, label: "가운데 맞춤" },
  { mode: "right", Icon: ic, label: "오른쪽 맞춤" },
  { mode: "top", Icon: ji, label: "위쪽 맞춤" },
  { mode: "middle", Icon: Ri, label: "중간 맞춤" },
  { mode: "bottom", Icon: Ui, label: "아래쪽 맞춤" }
], bu = [
  { mode: "horizontal", Icon: ac, label: "가로 간격 같게" },
  { mode: "vertical", Icon: sc, label: "세로 간격 같게" }
];
function wu({
  selection: t,
  selectionActions: e,
  camera: n,
  canvasSize: r,
  isDarkMode: o,
  setActiveColor: i,
  patchSelected: a,
  onOpenInspector: s,
  onConvertInk: f,
  convertingInk: p,
  onSaveImage: c,
  savingImage: v,
  onCopyImage: u,
  addMindMapChild: b,
  addMindMapSibling: g,
  currentUserName: y
}) {
  var Re, ve, fn;
  const d = xt(null), [x, l] = gt({ width: 320, height: 44 });
  me(() => {
    const N = d.current;
    if (!N) return;
    const it = () => {
      const ee = N.getBoundingClientRect(), Me = Math.max(1, Math.ceil(ee.width)), Le = Math.max(1, Math.ceil(ee.height));
      l((Ue) => Ue.width === Me && Ue.height === Le ? Ue : { width: Me, height: Le });
    };
    if (it(), typeof ResizeObserver > "u") return;
    const mt = new ResizeObserver(it);
    return mt.observe(N), () => mt.disconnect();
  }, [t]);
  const m = t.every((N) => !!N.locked), w = t.every((N) => N.type === "draw"), S = t.length === 1 ? t[0] : null, h = t.length > 1, C = t.filter((N) => !N.locked), Y = C.length >= 2, I = new Set(C.map((N) => N.groupId ?? N.id)).size >= 3, k = S !== null && vu[S.type] === !0, X = S !== null && !S.locked && Sr(S.type), $ = S !== null && !S.locked && S.type !== "draw" && S.type !== "arrow" ? S : null, T = t.every(Si), D = t.reduce(
    (N, it) => {
      const mt = Tt(it);
      return {
        minX: Math.min(N.minX, mt.minX),
        minY: Math.min(N.minY, mt.minY),
        maxX: Math.max(N.maxX, mt.maxX),
        maxY: Math.max(N.maxY, mt.maxY)
      };
    },
    Tt(t[0])
  ), F = {
    minX: (D.minX - n.x) * n.z,
    minY: (D.minY - n.y) * n.z,
    maxX: (D.maxX - n.x) * n.z,
    maxY: (D.maxY - n.y) * n.z
  }, G = !m && (h || (S == null ? void 0 : S.type) !== "arrow"), A = Sl(F, r, x, { hasRotationHandle: G }), [vt, z] = gt(!1), [nt, st] = gt(!1), [$t, dt] = gt(null), [kt, yt] = gt(""), [_, q] = gt(null), [U, Z] = gt(""), [R, K] = gt(""), [ct, Xt] = gt(null), St = t.map((N) => N.id).join("\0");
  me(() => {
    z(!1), st(!1), dt(null), Z(""), K(""), yt(""), q(null), Xt(null);
  }, [St]);
  const E = (N) => {
    N === "link" && (yt(($ == null ? void 0 : $.link) ?? ""), q(null)), Xt(null), dt((it) => it === N ? null : N);
  }, O = (N) => N.key === "Enter" && !N.nativeEvent.isComposing && N.keyCode !== 229, Q = () => {
    try {
      const N = qo(kt);
      a({ link: N }), q(null), dt(null);
    } catch {
      q("http 또는 https 주소만 저장할 수 있어요.");
    }
  }, W = () => {
    const N = $ == null ? void 0 : $.link;
    if (!N) return;
    let it;
    try {
      it = qo(N);
    } catch {
      q("열 수 없는 주소예요.");
      return;
    }
    window.open(it, "_blank", "noopener,noreferrer");
  }, bt = () => {
    const N = U.trim().normalize("NFC"), it = ($ == null ? void 0 : $.tags) ?? [];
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
  }, lt = (N) => {
    const it = (($ == null ? void 0 : $.tags) ?? []).filter((mt) => mt !== N);
    a({ tags: it.length > 0 ? it : void 0 });
  }, Ct = () => {
    var it;
    const N = R.trim();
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
          author: y ? xu(y, ae.commentAuthorLength) : void 0
        }]
      }), K("");
    }
  }, Yt = (N) => {
    const it = (($ == null ? void 0 : $.comments) ?? []).filter((mt) => mt.id !== N);
    a({ comments: it.length > 0 ? it : void 0 });
  }, L = (N) => {
    const it = new Date(N);
    if (Number.isNaN(it.getTime())) return N;
    const mt = String(it.getMonth() + 1).padStart(2, "0"), ee = String(it.getDate()).padStart(2, "0"), Me = String(it.getHours()).padStart(2, "0"), Le = String(it.getMinutes()).padStart(2, "0");
    return `${mt}.${ee} ${Me}:${Le}`;
  }, V = o ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100", at = (N, it, mt, ee = {}) => /* @__PURE__ */ M(
    "button",
    {
      type: "button",
      title: N,
      "aria-label": N,
      disabled: ee.disabled,
      onClick: it,
      className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${ee.active ? "bg-blue-600 text-white" : V}`,
      children: /* @__PURE__ */ M(mt, { className: "w-4 h-4" })
    },
    N
  ), wt = (N, it, mt, ee = !1, Me = !1) => /* @__PURE__ */ M(
    "button",
    {
      type: "button",
      title: it,
      "aria-label": it,
      disabled: Me,
      onClick: mt,
      className: `h-10 min-w-10 px-2 rounded-lg text-[11px] font-bold transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${ee ? "bg-blue-600 text-white" : V}`,
      children: N
    },
    `${it}-${N}`
  ), Ot = (N) => {
    i(N), a(w ? { color: N, strokeColor: void 0 } : { color: N, fillColor: void 0 }), z(!1);
  }, Ft = new Set(t.map((N) => (w ? N.strokeColor : N.fillColor) ? null : N.color ?? null)), xe = Ft.size === 1 ? [...Ft][0] : null, oe = w ? Yn(t[0]) : In(t[0]), Qt = S ? re(S) : 14, j = (S == null ? void 0 : S.type) === "arrow" ? S : null, rt = j ? j.arrowStart ?? "none" : "none", It = j ? j.arrowEnd ?? "arrow" : "arrow", Pt = (j == null ? void 0 : j.routing) ?? "straight", Bt = new Set(t.filter(Si).map((N) => N.strokeWidth)), le = Bt.size === 1 ? [...Bt][0] : void 0, ue = /* @__PURE__ */ B("div", { className: "relative", children: [
    /* @__PURE__ */ M(
      "button",
      {
        type: "button",
        title: "색상",
        "aria-label": "색상",
        disabled: m,
        onClick: () => z((N) => !N),
        className: `w-10 h-10 rounded-lg flex items-center justify-center disabled:opacity-30 ${V}`,
        children: /* @__PURE__ */ M(
          "span",
          {
            "aria-hidden": "true",
            className: "block w-5 h-5 rounded-full border",
            style: {
              background: oe,
              borderColor: o ? ut.slate600 : ut.slate300
            }
          }
        )
      }
    ),
    vt && !m && /* @__PURE__ */ M(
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
          wr.map((N) => {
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
                  ...it ? co(Et[N].border, o) : {}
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
        className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${V}`,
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
          /* @__PURE__ */ M("div", { style: { display: "flex", gap: 4 }, children: $i.slice(0, 3).map(({ mode: N, Icon: it, label: mt }) => /* @__PURE__ */ M(
            "button",
            {
              type: "button",
              title: mt,
              "aria-label": mt,
              onClick: () => {
                e.alignSelected(N), st(!1);
              },
              className: `w-8 h-8 rounded-md flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${V}`,
              children: /* @__PURE__ */ M(it, { className: "w-4 h-4" })
            },
            N
          )) }),
          /* @__PURE__ */ M("div", { style: { display: "flex", gap: 4 }, children: $i.slice(3).map(({ mode: N, Icon: it, label: mt }) => /* @__PURE__ */ M(
            "button",
            {
              type: "button",
              title: mt,
              "aria-label": mt,
              onClick: () => {
                e.alignSelected(N), st(!1);
              },
              className: `w-8 h-8 rounded-md flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${V}`,
              children: /* @__PURE__ */ M(it, { className: "w-4 h-4" })
            },
            N
          )) }),
          /* @__PURE__ */ M("div", { style: { display: "flex", gap: 4 }, children: bu.map(({ mode: N, Icon: it, label: mt }) => /* @__PURE__ */ M(
            "button",
            {
              type: "button",
              title: mt,
              "aria-label": mt,
              disabled: !I,
              onClick: () => {
                e.distributeSelected(N), st(!1);
              },
              className: `w-8 h-8 rounded-md flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${V}`,
              children: /* @__PURE__ */ M(it, { className: "w-4 h-4" })
            },
            N
          )) })
        ] })
      }
    )
  ] }), te = T && /* @__PURE__ */ M(Ht, { children: gu.map((N) => wt(
    String(N),
    `굵기 ${N}`,
    () => a({ strokeWidth: N }),
    le === N,
    m
  )) }), Gt = `absolute z-50 p-2 rounded-xl border shadow-xl ${o ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`, Vt = (N) => ({
    top: A.placement === "above" ? "100%" : void 0,
    bottom: A.placement === "below" ? "100%" : void 0,
    ...N === "right" ? { right: 0 } : { left: 0 }
  }), ge = (N) => {
    N.key === "Escape" && (N.stopPropagation(), dt(null));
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
    at("링크", () => E("link"), cc),
    $t === "link" && /* @__PURE__ */ B("div", { "data-canvas-link-popover": !0, role: "dialog", "aria-label": "링크", className: `${Gt} w-56`, style: Vt("left"), onKeyDown: ge, children: [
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
          onChange: (N) => yt(N.target.value),
          onKeyDown: (N) => {
            O(N) && Q();
          },
          style: je
        }
      ),
      _ && /* @__PURE__ */ M("div", { role: "alert", className: "text-[11px] text-rose-500 mt-1", children: _ }),
      /* @__PURE__ */ B("div", { className: "flex gap-1 mt-2", children: [
        /* @__PURE__ */ M("button", { "data-canvas-link-save": !0, type: "button", onClick: Q, style: ke, children: "저장" }),
        /* @__PURE__ */ M("button", { "data-canvas-link-open": !0, type: "button", disabled: !$.link, onClick: W, style: { ...ke, opacity: $.link ? 1 : 0.4 }, children: "열기" }),
        /* @__PURE__ */ M("button", { "data-canvas-link-delete": !0, type: "button", disabled: !$.link, onClick: () => {
          a({ link: void 0 }), dt(null);
        }, style: { ...ke, opacity: $.link ? 1 : 0.4 }, children: "삭제" })
      ] })
    ] })
  ] }), Te = $ && /* @__PURE__ */ B("div", { className: "relative", children: [
    at("태그", () => E("tags"), lc),
    $t === "tags" && /* @__PURE__ */ B("div", { "data-canvas-tags-popover": !0, role: "dialog", "aria-label": "태그", className: `${Gt} w-56`, style: Vt("left"), onKeyDown: ge, children: [
      (((Re = $.tags) == null ? void 0 : Re.length) ?? 0) > 0 && /* @__PURE__ */ M("div", { className: "flex flex-wrap gap-1 mb-2", children: $.tags.map((N) => /* @__PURE__ */ B("span", { className: "flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px]", style: { background: o ? "#334155" : "#e2e8f0", color: o ? "#e2e8f0" : "#0f172a" }, children: [
        N,
        /* @__PURE__ */ M("button", { type: "button", "aria-label": `${N} 태그 삭제`, onClick: () => lt(N), className: "flex items-center justify-center", style: { cursor: "pointer" }, children: /* @__PURE__ */ M(po, { className: "w-3 h-3" }) })
      ] }, N)) }),
      /* @__PURE__ */ M(
        "input",
        {
          "data-canvas-tag-input": !0,
          type: "text",
          autoFocus: !0,
          maxLength: ae.tagLength,
          value: U,
          placeholder: "태그 입력 후 Enter",
          "aria-label": "태그 입력",
          onChange: (N) => Z(N.target.value),
          onKeyDown: (N) => {
            O(N) && bt();
          },
          style: je
        }
      ),
      ct && /* @__PURE__ */ M("div", { role: "status", className: "text-[11px] text-rose-500 mt-1", children: ct })
    ] })
  ] }), de = $ && /* @__PURE__ */ B("div", { className: "relative", children: [
    at("투표", () => E("votes"), uc),
    $t === "votes" && /* @__PURE__ */ B("div", { "data-canvas-votes-popover": !0, role: "dialog", "aria-label": "투표", className: `${Gt} flex items-center gap-2`, style: Vt("right"), onKeyDown: ge, children: [
      /* @__PURE__ */ M("button", { "data-canvas-vote-minus": !0, type: "button", "aria-label": "투표 줄이기", onClick: () => {
        ($.votes ?? 0) > 0 && a({ votes: ($.votes ?? 0) - 1 });
      }, style: ke, children: /* @__PURE__ */ M(Gi, { className: "w-4 h-4" }) }),
      /* @__PURE__ */ M("span", { "data-canvas-votes-count": "true", role: "status", "aria-live": "polite", "aria-label": `투표 ${$.votes ?? 0}표`, className: "min-w-6 text-center text-sm font-bold tabular-nums", children: $.votes ?? 0 }),
      /* @__PURE__ */ M("button", { "data-canvas-vote-plus": !0, type: "button", "aria-label": "투표 늘리기", onClick: () => {
        ($.votes ?? 0) < ae.votes && a({ votes: ($.votes ?? 0) + 1 });
      }, style: ke, children: /* @__PURE__ */ M(Vi, { className: "w-4 h-4" }) })
    ] })
  ] }), dn = $ && /* @__PURE__ */ B("div", { className: "relative", children: [
    at("댓글", () => E("comments"), dc),
    $t === "comments" && /* @__PURE__ */ B("div", { "data-canvas-comments-popover": !0, role: "dialog", "aria-label": "댓글", className: `${Gt} w-64`, style: Vt("right"), onKeyDown: ge, children: [
      /* @__PURE__ */ B("div", { className: "max-h-48 overflow-y-auto flex flex-col gap-2", children: [
        (((ve = $.comments) == null ? void 0 : ve.length) ?? 0) === 0 && /* @__PURE__ */ M("div", { className: "text-[11px] opacity-60", children: "아직 댓글이 없어요." }),
        (fn = $.comments) == null ? void 0 : fn.map((N) => /* @__PURE__ */ B("div", { "data-canvas-comment": "true", className: "rounded-lg p-2", style: { background: o ? "rgba(148,163,184,0.15)" : "#f1f5f9" }, children: [
          /* @__PURE__ */ B("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ M("span", { className: "text-[11px] font-bold", children: N.author || "익명" }),
            /* @__PURE__ */ M("span", { className: "text-[10px] opacity-60", children: L(N.createdAt) })
          ] }),
          /* @__PURE__ */ M("div", { className: "text-xs whitespace-pre-wrap break-words mt-0.5", children: N.text }),
          /* @__PURE__ */ M("button", { type: "button", "aria-label": `${N.author || "익명"} ${L(N.createdAt)} 댓글 삭제`, onClick: () => Yt(N.id), className: "text-[10px] underline opacity-60 hover:opacity-100 mt-1", style: { cursor: "pointer" }, children: "삭제" })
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
            value: R,
            placeholder: "댓글 입력",
            "aria-label": "댓글 입력",
            onChange: (N) => K(N.target.value),
            onKeyDown: (N) => {
              O(N) && Ct();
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
      children: m ? /* @__PURE__ */ B(Ht, { children: [
        at("잠금 해제", e.toggleLocked, Go),
        ue,
        at("복제", () => {
        }, to, { disabled: !0 }),
        at("자세한 설정", () => {
        }, Vo, { disabled: !0 })
      ] }) : /* @__PURE__ */ B(Ht, { children: [
        ue,
        At,
        k && /* @__PURE__ */ B(Ht, { children: [
          wt("−", "글씨 작게", () => a({ fontSize: Math.max(8, Qt - 2) })),
          /* @__PURE__ */ M("span", { className: "w-8 text-center text-xs font-semibold tabular-nums", children: Qt }),
          wt("＋", "글씨 크게", () => a({ fontSize: Math.min(96, Qt + 2) })),
          [
            ["left", qi, "왼쪽 정렬"],
            ["center", Zi, "가운데 정렬"],
            ["right", Ji, "오른쪽 정렬"]
          ].map(([N, it, mt]) => /* @__PURE__ */ M(
            "button",
            {
              type: "button",
              title: mt,
              "aria-label": mt,
              onClick: () => a({ textAlign: N }),
              className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${se(S) === N ? "bg-blue-600 text-white" : V}`,
              children: /* @__PURE__ */ M(it, { className: "w-4 h-4" })
            },
            N
          )),
          /* @__PURE__ */ M(La, { shape: S, patchSelected: a, btn: V })
        ] }),
        X && /* @__PURE__ */ B(Ht, { children: [
          at("하위 가지 추가 (Alt+→)", b, fc),
          at("같은 단계 추가 (Alt+↓)", g, hc)
        ] }),
        j && /* @__PURE__ */ B(Ht, { children: [
          wt("직선", "직선", () => a({ routing: "straight", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), Pt === "straight"),
          wt("곡선", "곡선", () => a({ routing: "curved", bend: j.bend || 60, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), Pt === "curved"),
          wt("꺾임", "꺾임", () => a({ routing: "orthogonal", bend: 0, orthogonalVariant: void 0, orthogonalWaypoints: void 0 }), Pt === "orthogonal"),
          wt(
            rt === "none" ? "○" : rt === "dot" ? "●" : "◀",
            "시작점 표식",
            () => a({ arrowStart: rt === "none" ? "arrow" : rt === "arrow" ? "dot" : "none" }),
            rt !== "none"
          ),
          wt(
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
        f && t.length > 0 && t.every((N) => N.type === "draw") && at(p ? "글자로 변환 중…" : "글자로 변환", f, mc, { disabled: p }),
        at(m ? "잠금 해제" : "잠금", e.toggleLocked, m ? Go : ta),
        at("복제", e.duplicateSelected, to),
        c && at(v ? "이미지 만드는 중…" : "이미지로 저장", c, pc, { disabled: v }),
        u && at("이미지로 복사", u, xc),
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
        at("자세한 설정", s, Vo)
      ] })
    }
  );
}
function ku({ isDarkMode: t, onExit: e }) {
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
function Rr(t) {
  const e = t.closest("[data-canvas-board-id]");
  return (e == null ? void 0 : e.getAttribute("data-canvas-pen-mode")) === "true" || ["draw", "highlighter", "eraser"].includes((e == null ? void 0 : e.getAttribute("data-canvas-active-tool")) ?? "");
}
function Mu({ category: t, onCommit: e }) {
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
        i.pointerType === "pen" || Rr(i.currentTarget) || i.stopPropagation();
      },
      onDoubleClick: (i) => i.stopPropagation(),
      onClick: (i) => {
        n || Rr(i.currentTarget) || r(!0);
      },
      onBlur: (i) => {
        if (!n) return;
        const a = (i.currentTarget.textContent || "").replace(/^\[\s*|\s*\]$/g, "").trim();
        e(a.toUpperCase() || "ENTITY"), r(!1);
      },
      onKeyDown: (i) => {
        !n && (i.key === "Enter" || i.key === " ") ? (i.preventDefault(), i.stopPropagation(), Rr(i.currentTarget) || r(!0)) : n && i.key === "Enter" && (i.preventDefault(), i.stopPropagation(), i.currentTarget.blur());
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
function Su({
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
  const p = "canvas-rich-text w-full h-full outline-none whitespace-pre-wrap break-words overflow-hidden", c = (u, b) => /* @__PURE__ */ M(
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
      className: `${p} ${u}`,
      style: b
    },
    "canvas-editor"
  );
  return { renderEditor: c, renderShapeBody: (u) => {
    const b = Et[u.color ?? "blue"], g = e === u.id, y = jn(u);
    if (u.type === "frame") {
      const h = u.strokeWidth ?? 2;
      return /* @__PURE__ */ M(
        "div",
        {
          "data-canvas-stroke-width": h,
          className: "w-full h-full rounded",
          style: { border: `${h / t.z}px solid ${n ? ut.slate600 : ut.slate400}` },
          children: /* @__PURE__ */ M(
            "div",
            {
              "data-canvas-frame-label": u.id,
              className: "absolute font-semibold",
              style: {
                top: -22 / t.z,
                left: 0,
                fontSize: 13 / t.z,
                color: n ? ut.slate400 : ut.muted
              },
              children: g ? c("", { fontSize: 13 / t.z }) : zn(u) || "프레임"
            }
          )
        }
      );
    }
    if (u.type === "note") {
      const h = Ea(u);
      return /* @__PURE__ */ M(
        "div",
        {
          className: "w-full h-full flex items-center p-3",
          style: {
            background: In(u),
            color: b.text,
            borderRadius: 2,
            boxShadow: `0 ${3 / t.z}px ${10 / t.z}px rgba(15,23,42,0.18)`
          },
          children: g ? c("font-medium", { color: Ee(u), fontSize: h, fontFamily: Jt(u), textAlign: se(u) }) : y ? /* @__PURE__ */ M("div", { "data-canvas-text-view": !0, className: "canvas-rich-text w-full font-medium whitespace-pre-wrap break-words overflow-hidden", style: { maxHeight: "100%", color: Ee(u), fontSize: h, fontFamily: Jt(u), textAlign: se(u) }, dangerouslySetInnerHTML: { __html: y } }, "canvas-view") : /* @__PURE__ */ M("div", { "data-canvas-text-view": !0, className: "canvas-rich-text w-full font-medium whitespace-pre-wrap break-words overflow-hidden", style: { color: Ee(u), fontSize: h, fontFamily: Jt(u), textAlign: se(u) }, children: /* @__PURE__ */ M("span", { className: "opacity-40", children: "메모 입력..." }) }, "canvas-view")
        }
      );
    }
    if (u.type === "card") {
      const h = u.cardStyle === "glass";
      return ko(u) && f && !g ? /* @__PURE__ */ M("div", { className: "w-full h-full overflow-hidden rounded-2xl", "data-canvas-diagram": !0, children: f(u) }) : /* @__PURE__ */ B(
        "div",
        {
          className: "w-full h-full flex flex-col p-4 rounded-2xl text-white overflow-hidden",
          style: {
            background: h ? ut.glassFill : u.fillColor ?? ut.slateCard,
            backdropFilter: h ? "blur(12px)" : void 0,
            WebkitBackdropFilter: h ? "blur(12px)" : void 0,
            border: `1px solid ${h ? ut.glassBorder : ut.darkBorder}`,
            boxShadow: h ? ut.glassShadow : ut.cardShadow
          },
          children: [
            /* @__PURE__ */ M(
              Mu,
              {
                category: u.category,
                onCommit: (C) => {
                  a((Y) => Y.map((I) => I.id === u.id ? { ...I, category: C } : I)), s();
                }
              }
            ),
            g ? c("flex-1 font-medium", { color: u.textColor ?? ut.white, fontSize: re(u), fontFamily: Jt(u), textAlign: se(u) }) : /* @__PURE__ */ M("div", { "data-canvas-text-view": !0, className: "canvas-rich-text flex-1 font-medium break-words overflow-hidden", style: { color: u.textColor ?? ut.white, fontSize: re(u), fontFamily: Jt(u), textAlign: se(u) }, dangerouslySetInnerHTML: { __html: y } }, "canvas-view"),
            /* @__PURE__ */ B("div", { className: "text-[11px] text-slate-300 border-t border-white/10 pt-2 mt-1", children: [
              "• Type: ",
              u.category || "Entity"
            ] })
          ]
        }
      );
    }
    if (u.type === "text") {
      const h = n ? "text-slate-100" : "text-slate-900", C = {
        className: `canvas-rich-text w-full h-full font-medium whitespace-pre-wrap break-words ${h}`,
        style: {
          color: u.textColor,
          fontSize: re(u),
          fontFamily: Jt(u),
          textAlign: se(u),
          alignContent: u.verticalAlign === "bottom" ? "safe end" : u.verticalAlign === "middle" ? "safe center" : "start"
        }
      };
      return g ? c(`font-medium ${h}`, C.style) : y ? /* @__PURE__ */ M(
        "div",
        {
          "data-canvas-text-view": !0,
          ...C,
          dangerouslySetInnerHTML: { __html: y }
        },
        "canvas-view"
      ) : /* @__PURE__ */ M("div", { "data-canvas-text-view": !0, ...C, children: /* @__PURE__ */ M("span", { className: "opacity-40", children: "텍스트 입력..." }) }, "canvas-view");
    }
    if (u.type === "image") {
      const h = ao(u.src);
      return h ? /* @__PURE__ */ M(
        "img",
        {
          src: h,
          alt: u.fileName || "캔버스 이미지",
          className: "w-full h-full object-contain pointer-events-none rounded-lg",
          draggable: !1
        }
      ) : null;
    }
    const d = In(u), x = va(u), l = Ee(u);
    if (u.type === "triangle" || u.type === "diamond" || u.type === "hexagon" || u.type === "star") {
      const h = u.strokeWidth ?? 2;
      return /* @__PURE__ */ B("div", { className: "relative w-full h-full", children: [
        /* @__PURE__ */ M("svg", { className: "absolute inset-0 w-full h-full pointer-events-none", viewBox: `0 0 ${u.w} ${u.h}`, preserveAspectRatio: "none", children: /* @__PURE__ */ M("polygon", { "data-canvas-stroke-width": h, points: ya(u.type, u.w, u.h), fill: d, stroke: x, strokeWidth: h / t.z, strokeLinejoin: "round" }) }),
        /* @__PURE__ */ M("div", { className: "absolute inset-0 flex items-center justify-center p-3", style: { color: l }, children: g ? c("font-medium", { color: l, fontSize: re(u), fontFamily: Jt(u), textAlign: se(u) }) : /* @__PURE__ */ M("div", { "data-canvas-text-view": !0, className: "canvas-rich-text font-medium whitespace-pre-wrap break-words overflow-hidden", style: { fontSize: re(u), fontFamily: Jt(u), textAlign: se(u) }, dangerouslySetInnerHTML: { __html: y } }, "canvas-view") })
      ] });
    }
    const w = ao(u.src), S = u.type === "rect" || u.type === "ellipse" ? u.strokeWidth ?? 2 : 2;
    return /* @__PURE__ */ M(
      "div",
      {
        "data-canvas-stroke-width": S,
        className: `w-full h-full flex items-center justify-center p-3 ${u.type === "ellipse" ? "rounded-full" : "rounded-xl"}`,
        style: { background: d, border: `${S / t.z}px solid ${x}`, color: l },
        children: g ? c("font-medium", { color: l, fontSize: re(u), fontFamily: Jt(u), textAlign: se(u) }) : /* @__PURE__ */ B("div", { "data-canvas-text-view": !0, className: "canvas-rich-text font-medium whitespace-pre-wrap break-words overflow-hidden", style: { fontSize: re(u), fontFamily: Jt(u), textAlign: se(u) }, children: [
          /* @__PURE__ */ M("div", { dangerouslySetInnerHTML: { __html: y } }),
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
function $u({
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
    const g = t.current;
    if (!g) return;
    let y = -1, d = -1;
    const x = (m = g.clientWidth, w = g.clientHeight) => {
      m === y && w === d || (y = m, d = w, f({ width: m, height: w }));
    };
    if (x(), typeof ResizeObserver < "u") {
      const m = new ResizeObserver((w) => {
        var h;
        const S = (h = w[0]) == null ? void 0 : h.contentRect;
        x((S == null ? void 0 : S.width) ?? g.clientWidth, (S == null ? void 0 : S.height) ?? g.clientHeight);
      });
      return m.observe(g), () => m.disconnect();
    }
    const l = () => x();
    return window.addEventListener("resize", l), () => window.removeEventListener("resize", l);
  }, [a, t]);
  const p = ze(() => new Map(n.map((g) => [g.id, g])), [n]), c = n, v = ze(() => {
    if (!t.current || s.width <= 0 || s.height <= 0) return null;
    const g = 200 / r.z;
    return {
      minX: r.x - g,
      minY: r.y - g,
      maxX: r.x + s.width / r.z + g,
      maxY: r.y + s.height / r.z + g
    };
  }, [r, t, s]), u = Dt((g) => {
    if (!v) return !1;
    if (g.id === i || o.has(g.id)) return !0;
    if (g.type === "arrow") {
      const d = we(g, p, e.current), l = (d.routing === "orthogonal" ? d.pathPoints : null) ?? [d.start, d.end], m = Math.min(...l.map((C) => C.x)), w = Math.max(...l.map((C) => C.x)), S = Math.min(...l.map((C) => C.y)), h = Math.max(...l.map((C) => C.y));
      return w >= v.minX && m <= v.maxX && h >= v.minY && S <= v.maxY;
    }
    const y = Tt(g);
    return y.maxX >= v.minX && y.minX <= v.maxX && y.maxY >= v.minY && y.minY <= v.maxY;
  }, [i, o, p, e, v]), b = ze(
    () => c.filter(u),
    [u, c]
  );
  return { shapeById: p, visiblePaintOrder: b };
}
function Cu({
  editorRef: t,
  editingId: e,
  setShapes: n,
  setAnnouncement: r,
  onDirty: o,
  patchSelected: i
}) {
  const a = Dt(() => {
    const b = t.current;
    if (!b || !e) return;
    let g;
    try {
      g = br(b.innerHTML);
    } catch {
      r("입력 내용이 너무 깊거나 깁니다. 일부 내용을 줄인 뒤 다시 시도해 주세요.");
      return;
    }
    const y = b.scrollHeight;
    n((d) => d.map((x) => {
      if (x.id !== e) return x;
      const l = ko(x) ? { ...x, text: zn({ ...x, html: g, text: void 0 }), html: void 0 } : { ...x, html: g, text: void 0 };
      if (x.type === "text") {
        if (x.manualSize && g === jn(x)) return l;
        if (x.manualSize && x.verticalAlign) return { ...l, h: Math.max(x.h, y) };
        const S = Ol(b, x);
        return { ...l, html: g === "<br>" ? "" : g, manualSize: void 0, ...S };
      }
      if (x.type === "arrow") return l;
      const m = x.type === "note" ? 32 : x.type === "card" ? 96 : (
        // category header + type footer
        (x.type === "frame", 24)
      );
      if (x.type === "note" && Ea(l) > Pa) return l;
      const w = Math.max(x.h, y + m);
      return { ...l, h: w };
    })), o();
  }, [e, o]), s = (b) => {
    var g;
    (g = t.current) == null || g.focus(), document.execCommand("styleWithCSS", !1, "false"), document.execCommand(b), a();
  }, f = () => {
    var d;
    const b = (d = window.getSelection()) == null ? void 0 : d.anchorNode, g = b instanceof Element ? b : b == null ? void 0 : b.parentElement, y = g == null ? void 0 : g.closest("ul, ol");
    return y instanceof HTMLElement ? y : null;
  }, p = (b, g, y) => {
    const d = document.createElement(g);
    for (; b.firstChild; ) d.append(b.firstChild);
    return b.replaceWith(d), d;
  }, c = (b) => {
    const g = t.current;
    if (!g) return;
    g.focus();
    const y = f();
    if (b === "number")
      if ((y == null ? void 0 : y.tagName) === "OL")
        y.removeAttribute("data-list-style");
      else if ((y == null ? void 0 : y.tagName) === "UL")
        p(y, "ol");
      else {
        document.execCommand("insertOrderedList");
        const d = f();
        d == null || d.removeAttribute("data-list-style");
      }
    else if ((y == null ? void 0 : y.tagName) === "UL") {
      const d = y.dataset.listStyle;
      b === d ? document.execCommand("insertUnorderedList") : y.dataset.listStyle = b;
    } else {
      (y == null ? void 0 : y.tagName) === "OL" && document.execCommand("insertOrderedList"), document.execCommand("insertUnorderedList");
      const d = f();
      d && (d.dataset.listStyle = b);
    }
    a();
  };
  return { commitEditorHtml: a, applyFormat: s, applyList: c, onEditorKeyDown: (b) => {
    if (b.key === "Tab") {
      b.preventDefault(), document.execCommand(b.shiftKey ? "outdent" : "indent"), a();
      return;
    }
    if (b.key === " ") {
      const g = window.getSelection();
      if (g && g.isCollapsed && g.anchorNode) {
        const y = g.anchorNode, d = y.textContent || "", x = g.anchorOffset, l = d.slice(0, x).trim();
        if (!f()) {
          if (l === "-" || l === "–") {
            b.preventDefault(), y.textContent = d.slice(x), c("dash");
            return;
          }
          if (l === "*") {
            b.preventDefault(), y.textContent = d.slice(x), c("bullet");
            return;
          }
          if (l === "1.") {
            b.preventDefault(), y.textContent = d.slice(x), c("number");
            return;
          }
        }
      }
    }
  }, applyCustomFontFamily: (b) => {
    const g = za(b);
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
const Ci = "chois_canvas_ink_style", Ii = "chois_canvas_object_snap", Xi = "chois_canvas_show_grid", Yi = "chois_canvas_show_minimap", Wa = "chois_canvas_eraser", zi = "chois_canvas_hold_to_shape_v2", Ni = "chois_canvas_fast_pen_input_v2";
function Iu() {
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
function Xu(t) {
  const [e, n] = gt(() => on(Ci) === "smoothed" ? "smoothed" : "raw"), [r, o] = gt(() => on(Ii) !== "false"), [i, a] = gt(() => on(Xi) !== "false"), [s, f] = gt(() => on(Yi) !== "false"), p = t.drawInkStyle ?? e, c = t.objectSnapEnabled ?? r, v = t.showGrid ?? i, u = t.showMinimap ?? s;
  Wt(() => tn(Ci, p), [p]), Wt(() => tn(Ii, String(c)), [c]), Wt(() => tn(Xi, String(v)), [v]), Wt(() => tn(Yi, String(u)), [u]);
  const [b, g] = gt(() => on(zi) === "true");
  Wt(() => tn(zi, String(b)), [b]);
  const [y, d] = gt(() => on(Ni) !== "false"), x = t.fastPenInput ?? y;
  Wt(() => tn(Ni, String(x)), [x]);
  const [l, m] = gt(Iu);
  return Wt(() => tn(Wa, JSON.stringify(l)), [l]), {
    drawInkStyle: p,
    objectSnapEnabled: c,
    showGrid: v,
    minimapEnabled: u,
    eraserSettings: l,
    holdToShape: b,
    fastPenInput: x,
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
    selectEraserSettings: (k) => m((X) => ({ ...X, ...k })),
    selectHoldToShape: g,
    selectFastPenInput: (k) => {
      var X;
      t.fastPenInput === void 0 && d(k), (X = t.onFastPenInputChange) == null || X.call(t, k);
    }
  };
}
const Ka = "chois_canvas_pen_memory", Yu = [2, 4, 6, 8], zu = /^#[0-9a-f]{6}$/i, Ur = {
  pen: { color: "ink", strokeWidth: 4 },
  highlighter: { color: "yellow", strokeWidth: 4 }
};
function Pi(t, e) {
  if (typeof t != "object" || t === null) return e;
  const n = t, r = typeof n.color == "string" && wr.includes(n.color) ? n.color : e.color, o = Yu.includes(n.strokeWidth) ? n.strokeWidth : e.strokeWidth, i = typeof n.customColor == "string" && zu.test(n.customColor) ? n.customColor : void 0;
  return i ? { color: r, customColor: i, strokeWidth: o } : { color: r, strokeWidth: o };
}
function Nu(t) {
  const e = t ? {
    pen: { ...Ur.pen, strokeWidth: t },
    highlighter: { ...Ur.highlighter, strokeWidth: t }
  } : Ur;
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
function Pu(t) {
  try {
    typeof window < "u" && window.localStorage.setItem(Ka, JSON.stringify(t));
  } catch {
  }
}
function Ud(t, e) {
  const n = new Map(t.map((a) => [a.id, a])), r = [], o = /* @__PURE__ */ new Set();
  for (const a of e) {
    o.add(a.id);
    const s = n.get(a.id);
    s !== a && (s && JSON.stringify(s) === JSON.stringify(a) || r.push(a));
  }
  const i = t.filter((a) => !o.has(a.id)).map((a) => a.id);
  return { upserts: r, removes: i };
}
function Eu(t) {
  return t.upserts.length === 0 && t.removes.length === 0;
}
function dr(t, e) {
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
function Tu(t, e) {
  const n = new Set(e);
  if (n.size === 0) return [];
  for (const r of t)
    n.has(r.id) || (r.parentId && n.has(r.parentId) || r.type === "arrow" && (r.fromId && n.has(r.fromId) || r.toId && n.has(r.toId))) && n.add(r.id);
  return [...n];
}
function Lu(t, e) {
  if (t === e) return !0;
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n += 1) if (t[n] !== e[n]) return !1;
  return !0;
}
function Ei(t, e, n, r) {
  const o = t.map((f) => dr(f, e)), i = r === "undo" ? [...o].reverse() : o, a = [];
  let s = n;
  for (const f of i)
    Lu(f, s) || (a.push(f), s = f);
  return r === "undo" ? a.reverse() : a;
}
const Ti = 2e3;
function Du({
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
  const p = xt(null), c = xt(null), [v, u] = gt([]), b = i !== void 0 && a !== void 0, g = xt(/* @__PURE__ */ new WeakMap()), y = ze(() => {
    const tt = g.current;
    return (b ? i ?? [] : v).map((ft) => {
      let pt = tt.get(ft);
      return pt === void 0 && (pt = sn(ft), tt.set(ft, pt)), pt;
    }).filter((ft) => ft !== null);
  }, [b, i, v]), d = xt(a);
  d.current = a;
  const x = Dt((tt) => {
    const ft = d.current;
    if (!ft) {
      u(tt);
      return;
    }
    ft(typeof tt == "function" ? tt : () => tt);
  }, []), [l, m] = gt({ x: -400, y: -300, z: 1 }), [w, S] = gt(/* @__PURE__ */ new Set()), [h, C] = gt(null), [Y, I] = gt({ kind: "none" }), [k, X] = gt(!1), [$, T] = gt([]), [D, F] = gt(""), [G, A] = gt(!1), [vt, z] = gt(null), [nt, st] = gt(!1), [$t, dt] = gt(n ?? r ?? "blue"), kt = n ?? $t, yt = xt(o);
  yt.current = o;
  const _ = Dt((tt) => {
    dt((ft) => {
      var et;
      const pt = typeof tt == "function" ? tt(ft) : tt;
      return (et = yt.current) == null || et.call(yt, pt), pt;
    });
  }, []), [q, U] = gt(lr), Z = xt(kt);
  Z.current = kt;
  const R = xt([]), K = xt([]), ct = xt(null), Xt = xt(/* @__PURE__ */ new Map()), St = xt(null), E = xt(null), O = xt([]), Q = xt(/* @__PURE__ */ new Set()), W = xt(y), bt = xt(l), lt = xt(e), Ct = xt(w), Yt = xt(h), L = xt(!1);
  W.current = y, bt.current = l, lt.current = e, Ct.current = w, Yt.current = h;
  const V = Dt((tt) => {
    var ft;
    L.current = tt, tt && typeof window < "u" && ((ft = window.getSelection()) == null || ft.removeAllRanges()), st(tt);
  }, []);
  me(() => {
    e === "text" && L.current && V(!1);
  }, [e, V]);
  const [at] = gt(() => Nu(f)), [wt, Ot] = gt(at.pen.color), [Ft, xe] = gt(at.highlighter.color), oe = e === "highlighter" ? Ft : wt, Qt = xt(oe);
  Qt.current = oe;
  const [j, rt] = gt(at.pen.customColor), [It, Pt] = gt(at.highlighter.customColor), [Bt, le] = gt(at.pen.strokeWidth), [ue, At] = gt(at.highlighter.strokeWidth), te = e === "highlighter" ? ue : Bt, Gt = Dt((tt) => {
    lt.current === "highlighter" ? At(tt) : le(tt);
  }, []);
  Wt(() => {
    Pu({
      pen: { color: wt, ...j ? { customColor: j } : {}, strokeWidth: Bt },
      highlighter: {
        color: Ft,
        ...It ? { customColor: It } : {},
        strokeWidth: ue
      }
    });
  }, [wt, j, Bt, Ft, It, ue]);
  const Vt = e === "highlighter" ? It : j, ge = xt(Vt);
  ge.current = Vt;
  const je = Dt((tt) => {
    lt.current === "highlighter" ? (xe(tt), Pt(void 0)) : (Ot(tt), rt(void 0));
  }, []), ke = Dt((tt) => {
    lt.current === "highlighter" ? Pt(tt) : rt(tt);
  }, []), un = xt({ kind: "none" }), Te = Dt((tt) => {
    un.current = tt, I(tt);
  }, []), de = Dt((tt) => {
    Ct.current = tt, S(tt);
  }, []);
  me(() => {
    var ft;
    const tt = /* @__PURE__ */ new Set();
    Ct.current = tt, Yt.current = null, Xt.current.clear(), R.current = [], K.current = [], ct.current = null, E.current = null, O.current = [], Q.current.clear(), L.current = !1, Te({ kind: "none" }), S(tt), C(null), X(!1), T([]), z(null), st(!1), F(""), (ft = p.current) == null || ft.focus();
  }, [Te, t]), Wt(() => {
    let tt = !1;
    const ft = () => {
      const et = Pl();
      tt || U(et);
    };
    if (ft(), typeof document > "u" || !("fonts" in document)) return;
    const pt = () => ft();
    return document.fonts.addEventListener("loadingdone", pt), () => {
      tt = !0, document.fonts.removeEventListener("loadingdone", pt);
    };
  }, [t]);
  const Re = (h ? y.find((tt) => tt.id === h) : void 0) !== void 0;
  me(() => {
    if (!h || !Re) return;
    const tt = () => {
      const pt = c.current, et = W.current.find((ye) => ye.id === h);
      if (!pt || !et || (pt.dataset.seeded !== h && (pt.innerHTML = jn(et), pt.dataset.seeded = h), document.activeElement === pt)) return;
      pt.focus();
      const jt = document.createRange();
      jt.selectNodeContents(pt), jt.collapse(!1);
      const ne = window.getSelection();
      ne == null || ne.removeAllRanges(), ne == null || ne.addRange(jt);
    };
    tt();
    const ft = requestAnimationFrame(tt);
    return () => cancelAnimationFrame(ft);
  }, [h, Re]);
  const ve = Dt((tt) => {
    x((ft) => {
      const pt = typeof tt == "function" ? tt(ft) : tt;
      return R.current.push(ft), R.current.length > 100 && R.current.shift(), K.current = [], pt;
    }), s();
  }, [s]), fn = Dt((tt) => {
    if (tt.length === 0) return;
    let ft = W.current;
    for (const pt of tt)
      R.current.push(ft), ft = [...ft, pt];
    R.current.length > 100 && R.current.splice(0, R.current.length - 100), K.current = [], x((pt) => [...pt, ...tt]), s();
  }, [s, x]), N = Dt((tt) => {
    const ft = new Set(W.current.filter((pt) => !pt.locked && tt.has(pt.id)).map((pt) => pt.id));
    return ft.size === 0 ? !1 : (ve((pt) => pt.filter((et) => ft.has(et.id) || et.parentId && ft.has(et.parentId) ? !1 : et.type !== "arrow" ? !0 : !(et.fromId && ft.has(et.fromId)) && !(et.toId && ft.has(et.toId)))), de(/* @__PURE__ */ new Set()), F(`${ft.size}개 삭제됨`), !0);
  }, [ve, de]), it = Dt(() => {
    ct.current = W.current;
  }, []), mt = Dt(() => {
    const tt = ct.current;
    ct.current = null, !(!tt || tt === W.current) && (R.current.push(tt), R.current.length > 100 && R.current.shift(), K.current = [], s());
  }, [s]), ee = Dt(() => {
    const tt = ct.current;
    ct.current = null, !(!tt || tt === W.current) && (W.current = tt, x(tt));
  }, [x]), Me = Dt((tt) => {
    const ft = [], pt = [], et = (Nt) => ({ applied: Nt, skipped: ft, rejected: pt });
    if (!tt || typeof tt != "object") return et(0);
    const jt = tt, ne = Array.isArray(jt.upserts) ? jt.upserts.slice(0, Ti) : [], ye = Array.isArray(jt.removes) ? jt.removes.slice(0, Ti) : [], Ge = Yt.current, Nn = W.current, Un = new Map(Nn.map((Nt) => [Nt.id, Nt])), Ve = /* @__PURE__ */ new Map();
    for (const Nt of ne) {
      const Rt = sn(Nt);
      if (!Rt) {
        const pn = Nt && typeof Nt == "object" ? Nt.id : void 0;
        typeof pn == "string" && pt.push(pn);
        continue;
      }
      if (Rt.id === Ge) {
        ft.push(Rt.id);
        continue;
      }
      const mn = Un.get(Rt.id);
      mn && JSON.stringify(mn) === JSON.stringify(Rt) || Ve.set(Rt.id, Rt);
    }
    const qe = /* @__PURE__ */ new Set();
    for (const Nt of ye)
      if (typeof Nt == "string") {
        if (Nt === Ge) {
          ft.push(Nt);
          continue;
        }
        qe.add(Nt);
      }
    const Pn = Tu(Nn, [...qe]).filter((Nt) => Nt !== Ge), En = new Set(Pn);
    for (const Nt of En) Ve.delete(Nt);
    const Se = { upserts: [...Ve.values()], removes: Pn };
    if (Eu(Se)) return et(0);
    const hn = Ve.size + Pn.filter((Nt) => Un.has(Nt)).length;
    if (hn === 0) return et(0);
    if (W.current = dr(Nn, Se), x((Nt) => {
      const Rt = dr(Nt, Se);
      return R.current = Ei(R.current, Se, Rt, "undo"), K.current = Ei(K.current, Se, Rt, "redo"), ct.current && (ct.current = dr(ct.current, Se)), Rt;
    }), En.size > 0) {
      const Nt = Ct.current, Rt = new Set([...Nt].filter((mn) => !En.has(mn)));
      Rt.size !== Nt.size && de(Rt);
    }
    return et(hn);
  }, [de, x]), Le = Dt((tt, ft) => {
    var jt;
    const pt = (jt = p.current) == null ? void 0 : jt.getBoundingClientRect(), et = bt.current;
    return pt ? { x: (tt - pt.left) / et.z + et.x, y: (ft - pt.top) / et.z + et.y } : { x: 0, y: 0 };
  }, []), Ue = Dt(() => {
    var pt;
    const tt = (pt = p.current) == null ? void 0 : pt.getBoundingClientRect(), ft = bt.current;
    return tt ? { x: ft.x + tt.width / 2 / ft.z, y: ft.y + tt.height / 2 / ft.z } : { x: 0, y: 0 };
  }, []), Rn = Dt((tt) => {
    const ft = new Set(W.current.filter((et) => tt.has(et.id) && et.groupId).map((et) => et.groupId));
    if (ft.size === 0) return tt;
    const pt = new Set(tt);
    for (const et of W.current) et.groupId && ft.has(et.groupId) && pt.add(et.id);
    return pt;
  }, []);
  return {
    containerRef: p,
    editorRef: c,
    localShapes: v,
    setLocalShapes: u,
    controlled: b,
    shapes: y,
    setShapes: x,
    camera: l,
    setCamera: m,
    cameraRef: bt,
    selected: w,
    setSelected: S,
    selectedRef: Ct,
    editingId: h,
    setEditingId: C,
    editingIdRef: Yt,
    interaction: Y,
    interactionRef: un,
    applyInteraction: Te,
    isSpaceDown: k,
    setIsSpaceDown: X,
    guides: $,
    setGuides: T,
    announcement: D,
    setAnnouncement: F,
    showInspectorPalette: G,
    setShowInspectorPalette: A,
    eraserPos: vt,
    setEraserPos: z,
    isPenMode: nt,
    setIsPenMode: V,
    penModeRef: L,
    activeColor: kt,
    setActiveColor: _,
    activeColorRef: Z,
    drawColor: oe,
    setDrawColor: je,
    drawColorRef: Qt,
    drawCustomColor: Vt,
    setDrawCustomColor: ke,
    drawCustomColorRef: ge,
    drawStrokeWidth: te,
    setDrawStrokeWidth: Gt,
    installedFontFamilies: q,
    pointers: Xt,
    past: R,
    future: K,
    selectNow: de,
    commit: ve,
    deleteSelection: N,
    beginHistory: it,
    endHistory: mt,
    cancelHistory: ee,
    applyRemoteChanges: Me,
    toPage: Le,
    viewportCentre: Ue,
    expandToGroups: Rn,
    toolRef: lt,
    shapesRef: W,
    liveStrokeCanvasRef: St,
    activeDrawRef: E,
    pendingDrawsRef: O,
    queuedDrawIdsRef: Q,
    commitDrawBatch: fn
  };
}
function Fu({
  containerRef: t,
  camera: e,
  interactionRef: n,
  toolRef: r,
  pointers: o,
  shapesRef: i,
  setCamera: a,
  minZoom: s,
  maxZoom: f,
  shapes: p,
  selected: c,
  editingId: v,
  textualTypes: u,
  onZoomChange: b,
  onSelectionChange: g,
  onLocalCursor: y,
  toPage: d
}) {
  Wt(() => {
    b == null || b(e.z);
  }, [e.z, b]), Wt(() => {
    const I = t.current;
    if (!I) return;
    const k = (X) => {
      if (X.preventDefault(), I.dataset.canvasPresenting !== "true")
        if (X.ctrlKey || X.metaKey) {
          const $ = I.getBoundingClientRect();
          a((T) => {
            const D = Math.min(f, Math.max(s, T.z * Math.exp(-X.deltaY * 0.01))), F = X.clientX - $.left, G = X.clientY - $.top;
            return { x: T.x + F / T.z - F / D, y: T.y + G / T.z - G / D, z: D };
          });
        } else
          a(($) => ({ ...$, x: $.x + X.deltaX / $.z, y: $.y + X.deltaY / $.z }));
    };
    return I.addEventListener("wheel", k, { passive: !1 }), () => I.removeEventListener("wheel", k);
  }, [t, f, s, a]);
  const x = ze(() => {
    const I = p.filter((k) => c.has(k.id));
    return {
      count: I.length,
      canGroup: I.length > 1,
      canUngroup: I.some((k) => !!k.groupId),
      isTextual: I.length === 1 && u.includes(I[0].type),
      selectedIds: I.map((k) => k.id)
    };
  }, [c, p, u]);
  Wt(() => {
    g == null || g(x);
  }, [g, x]);
  const l = ze(() => {
    if (v) {
      const k = p.find((X) => X.id === v);
      return k && k.type !== "image" && k.type !== "draw" ? [k] : [];
    }
    const I = p.filter((k) => c.has(k.id));
    return I.length === 1, I;
  }, [v, c, p]), m = ze(() => l.length === 0 ? null : l[0] ?? null, [l]), w = xt(0), [S, h] = gt(null);
  return { selectionInfo: x, inspectorSelection: l, inspectorShape: m, hoveredShapeId: S, onContainerPointerMove: (I) => {
    if (r.current === "select" && n.current.kind === "none" && o.current.size === 0 && I.pointerType !== "touch") {
      const k = d(I.clientX, I.clientY), X = i.current, $ = new Map(X.map((F) => [F.id, F])), T = [...X].reverse().find((F) => xr.includes(F.type) && $n(F, k.x, k.y, e.z, $, X)), D = (T == null ? void 0 : T.id) ?? null;
      D !== S && h(D);
    } else S !== null && h(null);
    if (y) {
      const k = performance.now();
      if (k - w.current < 60) return;
      w.current = k, y(d(I.clientX, I.clientY));
    }
  }, onContainerPointerLeave: () => {
    S !== null && h(null), y == null || y(null);
  } };
}
function vr(t, e) {
  const n = new Set(e);
  for (const r of t) r.parentId && e.has(r.parentId) && n.add(r.id);
  return n;
}
const Cr = (t) => ({ x: t.x + t.w / 2, y: t.y + t.h / 2 });
function Au(t) {
  const e = [t.x, t.x + t.w], n = [t.y, t.y + t.h], r = t.rotation ?? 0;
  if (!r) return { minX: Math.min(...e), minY: Math.min(...n), maxX: Math.max(...e), maxY: Math.max(...n) };
  const o = Cr(t), i = Math.cos(r), a = Math.sin(r), s = [[e[0], n[0]], [e[1], n[0]], [e[1], n[1]], [e[0], n[1]]].map(([f, p]) => wn({ x: f, y: p }, o, i, a));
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
}, lo = (t) => t.type === "draw" || t.type === "arrow";
function Ha(t, e) {
  const n = t.filter((o) => e.has(o.id));
  if (n.length === 0) return null;
  if (n.length === 1 && !lo(n[0])) return Cr(n[0]);
  const r = n.map(Au).reduce((o, i) => ({
    minX: Math.min(o.minX, i.minX),
    minY: Math.min(o.minY, i.minY),
    maxX: Math.max(o.maxX, i.maxX),
    maxY: Math.max(o.maxY, i.maxY)
  }));
  return { x: (r.minX + r.maxX) / 2, y: (r.minY + r.maxY) / 2 };
}
function uo(t, e, n, r) {
  const o = vr(t, e), i = Math.cos(n), a = Math.sin(n);
  return t.map((s) => {
    var c;
    if (!o.has(s.id) || s.locked || n === 0) return s;
    if (s.type === "draw" && s.points) {
      const v = s.points.map(([d, x]) => {
        const l = wn({ x: d, y: x }, r, i, a);
        return [l.x, l.y];
      }), u = v.map((d) => d[0]), b = v.map((d) => d[1]), g = Math.min(...u), y = Math.min(...b);
      return { ...s, points: v, x: g, y, w: Math.max(...u) - g, h: Math.max(...b) - y };
    }
    if (s.type === "arrow") {
      if (s.fromId || s.toId) return s;
      const v = wn({ x: s.x, y: s.y }, r, i, a), u = wn({ x: s.x + s.w, y: s.y + s.h }, r, i, a);
      return {
        ...s,
        x: v.x,
        y: v.y,
        w: u.x - v.x,
        h: u.y - v.y,
        orthogonalWaypoints: (c = s.orthogonalWaypoints) == null ? void 0 : c.map((b) => wn(b, r, i, a))
      };
    }
    const f = Cr(s), p = wn(f, r, i, a);
    return {
      ...s,
      x: s.x + p.x - f.x,
      y: s.y + p.y - f.y,
      rotation: (s.rotation ?? 0) + n
    };
  });
}
function Ou(t, e, n) {
  if (n === 0) {
    let o = t;
    for (const i of t)
      !e.has(i.id) || i.locked || lo(i) || !i.rotation || (o = uo(o, /* @__PURE__ */ new Set([i.id]), -i.rotation, Cr(i)));
    return o.map((i) => e.has(i.id) && !lo(i) && i.rotation !== void 0 && Math.abs(i.rotation) < 1e-9 ? { ...i, rotation: void 0 } : i);
  }
  const r = Ha(t, e);
  return r ? uo(t, e, n, r) : t;
}
function _u(t, e, n) {
  const r = vr(t, e);
  switch (n) {
    case "front":
      return [...t.filter((o) => !r.has(o.id)), ...t.filter((o) => r.has(o.id))];
    case "back":
      return [...t.filter((o) => r.has(o.id)), ...t.filter((o) => !r.has(o.id))];
    case "forward":
    case "backward": {
      const o = t.some((s) => r.has(s.id) && s.type !== "draw"), i = [];
      for (const s of t) {
        const f = i[i.length - 1], p = f == null ? void 0 : f[0];
        o && p && !r.has(p.id) && !r.has(s.id) && s.type === "draw" && (s.parentId === p.id || p.type === "draw" && !p.parentId && !s.parentId) ? f.push(s) : i.push([s]);
      }
      const a = n === "forward" ? 1 : -1;
      for (let s = a === 1 ? i.length - 2 : 1; s >= 0 && s < i.length; s -= a) {
        const f = i[s], p = i[s + a];
        p && r.has(f[0].id) && !r.has(p[0].id) && (i[s] = p, i[s + a] = f);
      }
      return i.flat();
    }
    default: {
      const o = n;
      throw new Error(String(o));
    }
  }
}
const Wu = 2048, Ku = 480;
function Hu(t, e) {
  const n = Math.min(1, Ku / Math.max(t, e, 1));
  return { w: Math.max(1, Math.round(t * n)), h: Math.max(1, Math.round(e * n)) };
}
function Bu(t) {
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
async function ju() {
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
async function Ru(t) {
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
async function Uu(t, e = "붙여넣은 이미지") {
  const n = await Ru(t);
  try {
    const r = Math.min(1, Wu / Math.max(n.width, n.height, 1)), o = Math.max(1, Math.round(n.width * r)), i = Math.max(1, Math.round(n.height * r)), a = document.createElement("canvas");
    a.width = o, a.height = i;
    const s = a.getContext("2d");
    if (!s) throw new Error("이미지를 그릴 수 없습니다.");
    return s.drawImage(n.source, 0, 0, o, i), { src: t.type === "image/png" ? a.toDataURL("image/png") : a.toDataURL("image/jpeg", 0.9), fileName: e, ...Hu(n.width, n.height) };
  } finally {
    n.close();
  }
}
const Ba = (t) => ({
  x: t.x + t.w / 2,
  y: t.y + t.h / 2
});
function Gu(t) {
  return {
    minX: Math.min(t.x, t.x + t.w),
    minY: Math.min(t.y, t.y + t.h),
    maxX: Math.max(t.x, t.x + t.w),
    maxY: Math.max(t.y, t.y + t.h)
  };
}
function Li(t) {
  const e = t.rotation ?? 0, n = Gu(t);
  if (!e) return n;
  const r = Ba(t), o = Math.cos(e), i = Math.sin(e), a = [
    [n.minX, n.minY],
    [n.maxX, n.minY],
    [n.maxX, n.maxY],
    [n.minX, n.maxY]
  ].map(([p, c]) => {
    const v = p - r.x, u = c - r.y;
    return [r.x + v * o - u * i, r.y + v * i + u * o];
  }), s = a.map((p) => p[0]), f = a.map((p) => p[1]);
  return {
    minX: Math.min(...s),
    minY: Math.min(...f),
    maxX: Math.max(...s),
    maxY: Math.max(...f)
  };
}
function Vu(t, e) {
  const n = new Set(e), r = /* @__PURE__ */ new Set();
  for (const o of t) e.has(o.id) && o.groupId && r.add(o.groupId);
  if (r.size === 0) return n;
  for (const o of t) o.groupId && r.has(o.groupId) && n.add(o.id);
  return n;
}
function ja(t, e) {
  const n = Vu(t, e), r = new Map(t.map((u) => [u.id, u])), o = /* @__PURE__ */ new Set();
  for (const u of t) u.locked || o.add(u.id);
  const i = /* @__PURE__ */ new Set();
  for (const u of t) {
    if (u.locked) continue;
    const b = u.parentId !== void 0 && n.has(u.parentId) && o.has(u.parentId);
    (n.has(u.id) || b) && i.add(u.id);
  }
  for (const u of t) {
    if (u.type !== "frame" || u.locked || !n.has(u.id)) continue;
    const b = Li(u);
    for (const g of t) {
      if (g.id === u.id || g.locked || i.has(g.id)) continue;
      const y = Ba(g);
      y.x >= b.minX && y.x <= b.maxX && y.y >= b.minY && y.y <= b.maxY && i.add(g.id);
    }
  }
  if (i.size === 0) return [];
  const a = /* @__PURE__ */ new Map(), s = (u) => {
    const b = a.get(u);
    if (b === void 0)
      return a.set(u, u), u;
    if (b === u) return u;
    const g = s(b);
    return a.set(u, g), g;
  }, f = (u, b) => {
    const g = s(u), y = s(b);
    g !== y && a.set(g, y);
  }, p = /* @__PURE__ */ new Map();
  for (const u of t) {
    if (!i.has(u.id) || !u.groupId) continue;
    const b = p.get(u.groupId);
    b ? b.push(u.id) : p.set(u.groupId, [u.id]);
  }
  for (const u of p.values()) {
    const b = u[0];
    for (let g = 1; g < u.length; g++) f(b, u[g]);
  }
  for (const u of t)
    !i.has(u.id) || u.parentId === void 0 || i.has(u.parentId) && f(u.id, u.parentId);
  const c = /* @__PURE__ */ new Map();
  for (const u of i) {
    const b = s(u), g = c.get(b);
    g ? g.push(u) : c.set(b, [u]);
  }
  const v = [];
  for (const u of c.values()) {
    let b = 1 / 0, g = 1 / 0, y = -1 / 0, d = -1 / 0;
    for (const x of u) {
      const l = r.get(x);
      if (!l) continue;
      const m = Li(l);
      m.minX < b && (b = m.minX), m.minY < g && (g = m.minY), m.maxX > y && (y = m.maxX), m.maxY > d && (d = m.maxY);
    }
    v.push({ ids: new Set(u), box: { minX: b, minY: g, maxX: y, maxY: d } });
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
function qu(t, e, n) {
  const r = ja(t, e);
  if (r.length < 2) return t;
  let o = 1 / 0, i = 1 / 0, a = -1 / 0, s = -1 / 0;
  for (const c of r)
    c.box.minX < o && (o = c.box.minX), c.box.minY < i && (i = c.box.minY), c.box.maxX > a && (a = c.box.maxX), c.box.maxY > s && (s = c.box.maxY);
  const f = { minX: o, minY: i, maxX: a, maxY: s }, p = /* @__PURE__ */ new Map();
  for (const c of r) {
    let v = 0, u = 0;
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
        u = f.minY - c.box.minY;
        break;
      case "middle":
        u = (f.minY + f.maxY) / 2 - (c.box.minY + c.box.maxY) / 2;
        break;
      case "bottom":
        u = f.maxY - c.box.maxY;
        break;
    }
    if (!(v === 0 && u === 0))
      for (const b of c.ids) p.set(b, { dx: v, dy: u });
  }
  return p.size === 0 ? t : t.map((c) => {
    const v = p.get(c.id);
    return v ? Ra(c, v.dx, v.dy) : c;
  });
}
function Zu(t, e, n) {
  const r = ja(t, e);
  if (r.length < 3) return t;
  const o = n === "horizontal", i = [...r].sort((y, d) => o ? y.box.minX - d.box.minX : y.box.minY - d.box.minY), a = i[0], s = i[i.length - 1], f = i.slice(1, -1), p = o ? a.box.maxX : a.box.maxY, c = o ? s.box.minX : s.box.minY, v = f.reduce((y, d) => y + (o ? d.box.maxX - d.box.minX : d.box.maxY - d.box.minY), 0), u = (c - p - v) / (i.length - 1), b = /* @__PURE__ */ new Map();
  let g = p + u;
  for (const y of f) {
    const d = g - (o ? y.box.minX : y.box.minY), x = o ? y.box.maxX - y.box.minX : y.box.maxY - y.box.minY, l = o ? { dx: d, dy: 0 } : { dx: 0, dy: d };
    for (const m of y.ids) b.set(m, l);
    g += x + u;
  }
  return b.size === 0 ? t : t.map((y) => {
    const d = b.get(y.id);
    return d ? Ra(y, d.dx, d.dy) : y;
  });
}
function Mn(t) {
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
function Sn(t, e, n, r, o) {
  return Ua(t, e, n, r, o, 80);
}
function Gr(t, e, n, r) {
  return { x: t.x - e / 2 / r, y: t.y - n / 2 / r, z: r };
}
function Ju(t, e, n, r) {
  return t.minX >= e.x && t.maxX <= e.x + n / e.z && t.minY >= e.y && t.maxY <= e.y + r / e.z;
}
const Ga = (t) => ({
  id: "view",
  version: 1,
  shapes: t
});
function fo(t) {
  return t.filter((e) => e.type === "frame").map((e) => ({ id: e.id, name: zn(e) }));
}
function Qu(t, e) {
  return kc(Ga(t), e);
}
function td(t, e, n) {
  return Mc(Ga(t), e, n);
}
function Va(t) {
  const e = t.filter((n) => !(n.type === "arrow" && (n.fromId || n.toId)));
  return Mn(e.length > 0 ? e : t);
}
function Vr(t, e, { dx: n, dy: r, externalRefs: o }) {
  const i = t.map(() => e()), a = /* @__PURE__ */ new Map();
  t.forEach((p, c) => {
    a.has(p.id) || a.set(p.id, i[c]);
  });
  const s = /* @__PURE__ */ new Map(), f = (p) => {
    if (p)
      return a.get(p) ?? (o === "keep" ? p : void 0);
  };
  return t.map((p, c) => {
    var u;
    let v = p.groupId;
    return v && (s.has(v) || s.set(v, e("g")), v = s.get(v)), {
      ...p,
      id: i[c],
      parentId: f(p.parentId),
      fromId: f(p.fromId),
      toId: f(p.toId),
      x: p.x + n,
      y: p.y + r,
      groupId: v,
      locked: void 0,
      points: (u = p.points) == null ? void 0 : u.map(([b, g]) => [b + n, g + r]),
      orthogonalWaypoints: p.type === "arrow" && p.orthogonalWaypoints ? p.orthogonalWaypoints.map((b) => ({ x: b.x + n, y: b.y + r })) : void 0
    };
  });
}
const ir = 24, qa = "choi01-canvas-selection";
function ed(t) {
  var e;
  return {
    ...t,
    points: (e = t.points) == null ? void 0 : e.map(([n, r]) => [n, r]),
    orthogonalWaypoints: t.type === "arrow" && t.orthogonalWaypoints ? t.orthogonalWaypoints.map((n) => ({ ...n })) : void 0
  };
}
function nd(t) {
  try {
    const e = JSON.parse(t);
    return !e || typeof e != "object" || !("marker" in e) || e.marker !== qa || !("shapes" in e) || !Array.isArray(e.shapes) ? null : e.shapes.map((n) => sa(n));
  } catch {
    return null;
  }
}
function rd({
  containerRef: t,
  shapesRef: e,
  clipboardRef: n,
  selectedRef: r,
  commit: o,
  deleteSelection: i,
  selectNow: a,
  setAnnouncement: s,
  createId: f,
  viewportCentre: p
}) {
  return ze(() => {
    const c = () => (p == null ? void 0 : p()) ?? { x: 0, y: 0 }, v = (x, l) => {
      o((m) => [...m, ...x]), e.current = [...e.current, ...x], a(new Set(x.map((m) => m.id))), s(l);
    }, u = async (x) => {
      const l = await Promise.all(x.map((h) => Uu(h).catch(() => null))), m = c();
      let w = m.y;
      const S = [];
      for (const h of l) {
        if (!h) continue;
        const C = sn({ id: f(), type: "image", ...h, x: m.x - h.w / 2, y: w - (S.length === 0 ? h.h / 2 : 0) });
        C && (S.push(C), w = C.y + h.h + 32);
      }
      return S.length === 0 ? (s("이미지를 붙여넣지 못했습니다"), !1) : (v(S, String(S.length) + "개 이미지 붙여넣음"), !0);
    }, b = (x) => {
      const l = x.replace(/\r\n?/g, `
`).split(`
`), m = Math.max(...l.map((Y) => Y.length)), w = Math.min(480, Math.max(120, m * 9 + 24)), S = Math.max(44, l.length * 24 + 20), h = c(), C = sn({ id: f(), type: "text", x: h.x - w / 2, y: h.y - S / 2, w, h: S, text: x });
      return C ? (v([C], "텍스트 붙여넣음"), !0) : !1;
    }, g = (x) => {
      const l = Vr(x, f, { dx: ir, dy: ir, externalRefs: "keep" });
      o((m) => [...m, ...l]), a(new Set(l.map((m) => m.id))), s(String(l.length) + "개 붙여넣음");
    }, y = (x, l) => {
      const m = x.map((C) => sn(C)).filter((C) => C !== null), w = Va(m);
      if (!w) return [];
      const S = c(), h = Vr(m, f, {
        dx: S.x - (w.minX + w.maxX) / 2,
        dy: S.y - (w.minY + w.maxY) / 2,
        externalRefs: "drop"
      });
      return v(h, l ?? String(h.length) + "개 추가됨"), h;
    }, d = async (x) => {
      if (x.images.length > 0) return u(x.images);
      const l = x.text ? nd(x.text) : null;
      if (l && l.length > 0)
        return g(l), !0;
      if (x.text && x.text.trim()) return b(x.text);
      const m = n.current;
      return m && m.length > 0 ? (g(m), !0) : !1;
    };
    return {
      pasteContent: d,
      insertShapesAtCentre: y,
      pasteClipboard: async () => {
        const x = await ju();
        if (x && await d(x)) return;
        const l = n.current;
        if (l && l.length > 0) {
          g(l);
          return;
        }
        s("붙여넣을 내용이 없습니다");
      },
      copySelected: () => {
        var m;
        const x = vr(e.current, r.current), l = e.current.filter((w) => x.has(w.id)).map(ed);
        l.length !== 0 && (n.current = l, typeof navigator < "u" && ((m = navigator.clipboard) != null && m.writeText) && navigator.clipboard.writeText(JSON.stringify({ marker: qa, shapes: l })).catch(() => {
        }), s(String(l.length) + "개 복사됨"));
      },
      rotateSelected: (x) => {
        const l = r.current;
        l.size !== 0 && (o((m) => Ou(m, l, x)), s(x === 0 ? "회전 초기화됨" : "회전됨"));
      },
      alignSelected: (x) => {
        const l = r.current;
        if (l.size < 2) return;
        const m = e.current, w = qu(m, l, x);
        w !== m && (o(w), s("정렬됨"));
      },
      distributeSelected: (x) => {
        const l = r.current;
        if (l.size < 3) return;
        const m = e.current, w = Zu(m, l, x);
        w !== m && (o(w), s("간격 정렬됨"));
      },
      reorderSelected: (x) => {
        const l = r.current;
        l.size !== 0 && (o((m) => _u(m, l, x)), s("레이어 순서 변경됨"));
      },
      deleteSelected: () => {
        i(r.current);
      },
      toggleLocked: () => {
        const x = r.current;
        if (x.size === 0) return;
        const l = e.current.filter((m) => x.has(m.id)).every((m) => m.locked);
        o((m) => m.map((w) => x.has(w.id) ? { ...w, locked: !l || void 0 } : w)), s(l ? "잠금 해제됨" : "잠김");
      },
      duplicateSelected: () => {
        const x = vr(e.current, r.current);
        if (x.size === 0) return;
        const l = Vr(
          e.current.filter((m) => x.has(m.id)),
          f,
          { dx: ir, dy: ir, externalRefs: "keep" }
        );
        o((m) => [...m, ...l]), a(new Set(l.map((m) => m.id))), s(`${l.length}개 복제됨`);
      },
      group: () => {
        var m;
        const x = r.current;
        if (x.size < 2) return;
        const l = f("g");
        o((w) => w.map((S) => x.has(S.id) ? { ...S, groupId: l } : S)), s(`${x.size}개 그룹화됨`), (m = t.current) == null || m.focus();
      },
      ungroup: () => {
        var l;
        const x = r.current;
        x.size !== 0 && (o((m) => m.map((w) => x.has(w.id) ? { ...w, groupId: void 0 } : w)), s("그룹 해제됨"), (l = t.current) == null || l.focus());
      }
    };
  }, [n, o, t, f, i, a, r, s, e, p]);
}
function Za(t, e, n = t) {
  if (t.length === 0) return null;
  const r = new Map(n.map((d) => [d.id, d])), o = /* @__PURE__ */ new Map(), i = (d) => {
    const x = o.get(d.id);
    if (x) return x;
    const l = we(d, r, n);
    return o.set(d.id, l), l;
  }, a = (d) => {
    var m;
    if (d.type !== "arrow") return Tt(d);
    const x = i(d), l = (m = x.pathPoints) != null && m.length ? x.pathPoints : x.routing === "curved" ? [x.start, x.control, x.end] : [x.start, x.end];
    return {
      minX: Math.min(...l.map((w) => w.x)),
      minY: Math.min(...l.map((w) => w.y)),
      maxX: Math.max(...l.map((w) => w.x)),
      maxY: Math.max(...l.map((w) => w.y))
    };
  };
  let s = 1 / 0, f = 1 / 0, p = -1 / 0, c = -1 / 0;
  for (const d of t) {
    const x = a(d);
    s = Math.min(s, x.minX), f = Math.min(f, x.minY), p = Math.max(p, x.maxX), c = Math.max(c, x.maxY);
  }
  const v = 40, u = p - s + v * 2, b = c - f + v * 2;
  if (!Number.isFinite(u) || !Number.isFinite(b) || u > We.maxExportDimension || b > We.maxExportDimension || u * b > We.maxExportPixels) return null;
  const g = (d, x, l, m, w) => {
    const S = d.fontSize ?? l, h = Jt(d), C = Sa(jn(d));
    if (C.length === 0) return "";
    const Y = ce(d), I = d.textAlign === "right" ? "end" : d.textAlign === "center" ? "middle" : d.textAlign === "left" ? "start" : w, k = d.type === "text" ? 0 : 12, X = I === "end" ? Y.maxX - k : I === "middle" ? (Y.minX + Y.maxX) / 2 : Y.minX + k, $ = Math.max(0, Y.maxY - Y.minY - C.length * S * 1.4), T = d.type !== "text" ? k : d.verticalAlign === "bottom" ? $ : d.verticalAlign === "middle" ? $ / 2 : 0, D = Y.minY + S + T;
    return C.map((F, G) => {
      const A = F.map((vt) => `<tspan style="${[
        vt.bold ? "font-weight:700" : `font-weight:${m}`,
        vt.italic ? "font-style:italic" : "",
        vt.underline ? "text-decoration:underline" : ""
      ].filter(Boolean).join(";")}">${Ie(vt.text)}</tspan>`).join("");
      return `<text x="${X}" y="${D + G * S * 1.4}" font-family="${Ie(h)}" font-size="${S}" fill="${x}" text-anchor="${I}">${A}</text>`;
    }).join("");
  }, y = t.map((d) => {
    const x = Et[d.color ?? "blue"], l = ce(d), m = pe(d), w = d.rotation ? ` transform="rotate(${d.rotation * 180 / Math.PI} ${m.x} ${m.y})"` : "", S = d.strokeColor ?? (d.color ? Et[d.color].border : ut.ink);
    if (d.type === "draw" && d.points) {
      const $ = yo(d), T = Ie(Yn(d)), D = $.opacity === 1 ? "" : ` stroke-opacity="${$.opacity}" fill-opacity="${$.opacity}"`;
      return `<path d="${$.d}" fill="${$.filled ? T : "none"}" stroke="${$.filled ? "none" : T}" stroke-width="${$.width}"${D} stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    if (d.type === "arrow") {
      const $ = i(d), T = d.strokeWidth ?? 2.5, D = Math.max(10, 8 + T * 2), F = Math.max(4, 2 + T), G = $.routing === "orthogonal" && $.pathPoints ? $.pathPoints : null, A = G && G.length > 1, vt = A ? eo(G) : $.routing === "curved" ? `M ${$.start.x} ${$.start.y} Q ${$.control.x} ${$.control.y} ${$.end.x} ${$.end.y}` : `M ${$.start.x} ${$.start.y} L ${$.end.x} ${$.end.y}`, z = A ? fa(G) : $.routing === "curved" ? (() => {
        const _ = Xn(0.94, $.start, $.control, $.end);
        return Math.atan2($.end.y - _.y, $.end.x - _.x);
      })() : Math.atan2($.end.y - $.start.y, $.end.x - $.start.x), nt = A ? Kn(G[0], G[1]) : $.routing === "orthogonal" && $.start.side ? $.start.side === "e" ? 0 : $.start.side === "w" ? Math.PI : $.start.side === "s" ? Math.PI / 2 : -Math.PI / 2 : Kn($.start, $.end), st = d.strokeStyle === "dashed" ? ' stroke-dasharray="8 5"' : d.strokeStyle === "dotted" ? ' stroke-dasharray="1.5 4"' : "", $t = (_, q, U, Z) => {
        if (_ === "dot") return `<circle cx="${q}" cy="${U}" r="${F}" fill="${S}"/>`;
        if (_ === "none") return "";
        const R = `${q - D * Math.cos(Z - 0.4)},${U - D * Math.sin(Z - 0.4)}`, K = `${q - D * Math.cos(Z + 0.4)},${U - D * Math.sin(Z + 0.4)}`;
        return `<polygon points="${q},${U} ${R} ${K}" fill="${S}"/>`;
      }, dt = $.routing === "orthogonal" && $.pathPoints ? go($.pathPoints) : $.bend === 0 ? { x: ($.start.x + $.end.x) / 2, y: ($.start.y + $.end.y) / 2 } : Xn(0.5, $.start, $.control, $.end), kt = zn(d), yt = kt ? `<text x="${dt.x}" y="${dt.y - 6}" text-anchor="middle" font-family="${Ie(Jt(d))}" font-size="${d.fontSize ?? 12}" fill="${S}">${Ie(kt)}</text>` : "";
      return `<path d="${vt}" fill="none" stroke="${S}" stroke-width="${T}" stroke-linecap="round" stroke-linejoin="round"${st}/>` + $t(d.arrowEnd ?? "arrow", $.end.x, $.end.y, z) + $t(d.arrowStart ?? "none", $.start.x, $.start.y, nt + Math.PI) + yt;
    }
    if (d.type === "image" && d.src) {
      const $ = ao(d.src);
      return $ ? `<image href="${Ie($)}" x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}"${w}/>` : "";
    }
    if (d.type === "frame")
      return `<g${w}><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" fill="none" stroke="${ut.slate400}" stroke-width="${d.strokeWidth ?? 2}" rx="4"/><text x="${l.minX}" y="${l.minY - 8}" font-family="Inter, system-ui, sans-serif" font-size="13" fill="${ut.muted}">${Ie(d.text ?? "프레임")}</text></g>`;
    if (d.type === "text")
      return `<g${w}>${g(d, Ee(d), re(d), "500", "start")}</g>`;
    if (d.type === "note")
      return `<g${w}><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" fill="${In(d)}"/><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="6" fill="${x.border}"/>` + g(d, Ee(d), 14, "600", "start") + "</g>";
    if (d.type === "card") {
      const $ = d.cardStyle === "glass";
      return `<g${w}><rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" rx="16" fill="${$ ? ut.glassFill : ut.slateCard}"/><text x="${l.minX + 16}" y="${l.minY + 24}" font-family="Inter, system-ui, sans-serif" font-size="10" fill="${ut.slate400}">[ ${Ie(d.category ?? "ENTITY")} ]</text>` + g(d, ut.white, 16, "700", "start") + "</g>";
    }
    const h = d.type === "rect" || d.type === "ellipse" || d.type === "triangle" || d.type === "diamond" || d.type === "hexagon" || d.type === "star" ? d.strokeWidth ?? 2 : 2, C = In(d), Y = va(d), I = d.type === "triangle" || d.type === "diamond" || d.type === "hexagon" || d.type === "star", k = I ? ya(d.type, l.maxX - l.minX, l.maxY - l.minY).split(" ").map(($) => {
      const [T, D] = $.split(",").map(Number);
      return `${T + l.minX},${D + l.minY}`;
    }).join(" ") : "", X = d.type === "ellipse" ? `<ellipse cx="${(l.minX + l.maxX) / 2}" cy="${(l.minY + l.maxY) / 2}" rx="${(l.maxX - l.minX) / 2}" ry="${(l.maxY - l.minY) / 2}" fill="${C}" stroke="${Y}" stroke-width="${h}"/>` : I ? `<polygon points="${k}" fill="${C}" stroke="${Y}" stroke-width="${h}" stroke-linejoin="round"/>` : `<rect x="${l.minX}" y="${l.minY}" width="${l.maxX - l.minX}" height="${l.maxY - l.minY}" rx="12" fill="${C}" stroke="${Y}" stroke-width="${h}"/>`;
    return `<g${w}>${X}${g(d, x.text, 14, "700", "middle")}</g>`;
  }).join(`
`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${u}" height="${b}" viewBox="${s - v} ${f - v} ${u} ${b}"><rect x="${s - v}" y="${f - v}" width="${u}" height="${b}" fill="${e ? ut.canvasDark : ut.canvasLight}"/>` + y + "</svg>";
}
function od(t, e) {
  return Za(t, e);
}
function fr(t, e, n) {
  return Za(
    t.filter((r) => e.has(r.id)),
    n,
    t
  );
}
async function _n(t) {
  const e = t();
  if (!e) return null;
  const n = /width="([\d.]+)" height="([\d.]+)"/.exec(e), r = Math.ceil(Number((n == null ? void 0 : n[1]) ?? 1200)), o = Math.ceil(Number((n == null ? void 0 : n[2]) ?? 800)), i = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}`, a = new Image();
  a.crossOrigin = "anonymous";
  try {
    await new Promise((u, b) => {
      a.onload = () => u(), a.onerror = () => b(new Error("svg rasterise failed")), a.src = i;
    });
  } catch {
    return null;
  }
  const s = 2, f = r * s, p = o * s;
  if (!Number.isSafeInteger(f) || !Number.isSafeInteger(p) || f > We.maxExportDimension || p > We.maxExportDimension || f * p > We.maxExportPixels) return null;
  const c = document.createElement("canvas");
  c.width = f, c.height = p;
  const v = c.getContext("2d");
  return v ? (v.scale(s, s), v.drawImage(a, 0, 0), new Promise((u) => {
    try {
      c.toBlob((b) => u(b), "image/png");
    } catch {
      u(null);
    }
  })) : null;
}
function id(t, e, n) {
  if (t.length < 2) return;
  const r = t.filter(
    (u) => u.type !== "draw" && u.type !== "arrow" && u.type !== "frame" && u.type !== "image"
  );
  if (r.length < 2) return;
  const o = r.map((u, b) => ({
    id: u.id,
    i: b,
    x: pe(u).x,
    // Deterministic jitter breaks the singularity when nodes start at
    // identical positions — otherwise every unit vector is (0, 0) and no
    // force ever separates them.
    y: pe(u).y,
    vx: 0,
    vy: 0
  }));
  for (let u = 0; u < o.length; u++)
    for (let b = 0; b < u; b++)
      if (Math.abs(o[u].x - o[b].x) < 1 && Math.abs(o[u].y - o[b].y) < 1) {
        const g = 2 * Math.PI * u / o.length;
        o[u].x += Math.cos(g) * 10, o[u].y += Math.sin(g) * 10;
        break;
      }
  const i = new Map(o.map((u) => [u.id, u])), a = [];
  for (const u of t) {
    if (u.type !== "arrow") continue;
    const b = u.fromId ? i.get(u.fromId) : null, g = u.toId ? i.get(u.toId) : null;
    b && g && a.push([b, g]);
  }
  const s = 220, f = s * s, p = 80;
  let c = 400;
  const v = c / p;
  for (let u = 0; u < p; u++) {
    for (let b = 0; b < o.length; b++)
      o[b].vx = 0, o[b].vy = 0;
    for (let b = 0; b < o.length; b++)
      for (let g = b + 1; g < o.length; g++) {
        const y = o[b], d = o[g], x = y.x - d.x, l = y.y - d.y, m = Math.hypot(x, l) || 0.01, w = f / m, S = x / m * w, h = l / m * w;
        y.vx += S, y.vy += h, d.vx -= S, d.vy -= h;
      }
    for (const [b, g] of a) {
      const y = b.x - g.x, d = b.y - g.y, x = Math.hypot(y, d) || 0.01, l = x * x / s, m = y / x * l, w = d / x * l;
      b.vx -= m, b.vy -= w, g.vx += m, g.vy += w;
    }
    for (const b of o) {
      const g = Math.hypot(b.vx, b.vy) || 0.01, y = Math.min(g, c);
      b.x += b.vx / g * y, b.y += b.vy / g * y;
    }
    c = Math.max(0.5, c - v);
  }
  e((u) => u.map((b) => {
    const g = i.get(b.id);
    return g ? { ...b, x: g.x - b.w / 2, y: g.y - b.h / 2 } : b;
  })), n();
}
function ad(t, {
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
  e || (n.current = [], r.current = [], o(f.shapes.map(sd))), i(f.camera), a(/* @__PURE__ */ new Set()), s(null);
}
function sd(t) {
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
      return cd(t);
  }
}
function cd(t) {
  throw new $c(`Unhandled canvas shape type: ${String(t)}.`);
}
const qr = (t) => t === "draw" || t === "highlighter";
function ld({
  ref: t,
  containerRef: e,
  shapesRef: n,
  selectedRef: r,
  cameraRef: o,
  toolRef: i,
  activeColorRef: a,
  drawColorRef: s,
  setDrawColor: f,
  setActiveColor: p,
  past: c,
  future: v,
  controlled: u,
  isDarkMode: b,
  minZoom: g,
  maxZoom: y,
  onToolChange: d,
  setSelectedStrokeWidth: x,
  onDirty: l,
  commit: m,
  selectNow: w,
  selectionActions: S,
  viewportCentre: h,
  setShapes: C,
  setLocalShapes: Y,
  setCamera: I,
  setEditingId: k,
  setAnnouncement: X,
  setPenPanel: $,
  createId: T,
  addMindMapChild: D,
  addMindMapSibling: F,
  interactionRef: G,
  activeDrawRef: A,
  pendingDrawsRef: vt,
  startPresentation: z,
  stopPresentation: nt,
  isPresenting: st,
  applyRemoteChanges: $t
}) {
  const dt = Dt((_) => {
    const q = h(), U = sn({
      id: T(),
      x: _.x ?? q.x - _.w / 2,
      y: _.y ?? q.y - _.h / 2,
      ..._
    });
    if (!U) throw new Error("Canvas could not create a valid shape.");
    return m((Z) => [...Z, U]), w(/* @__PURE__ */ new Set([U.id])), d("select"), X(`${U.type} 추가됨`), U;
  }, [m, T, d, w, X, h]), kt = Dt(() => od(n.current, b), [b, n]), yt = Dt(() => fr(
    n.current,
    (r == null ? void 0 : r.current) ?? /* @__PURE__ */ new Set(),
    b
  ), [b, r, n]);
  Fs(t, () => ({
    addNote: (_) => {
      dt({ type: "note", w: 180, h: 180, color: _, text: "" }), k(null);
    },
    addCard: (_, q, U, Z) => {
      dt({ type: "card", w: 260, h: 150, text: _, category: q, cardStyle: U, color: Z });
    },
    addText: () => {
      const _ = dt({ type: "text", ...ln, text: "" });
      k(_.id);
    },
    addShape: (_, q, U) => {
      dt({
        type: _,
        w: _ === "ellipse" ? 220 : 200,
        h: _ === "ellipse" ? 110 : 140,
        color: q,
        text: U ?? ""
      });
    },
    addArrow: () => {
      const _ = h(), q = { id: T(), type: "arrow", x: _.x - 140, y: _.y, w: 280, h: 0 };
      m((U) => [...U, q]), w(/* @__PURE__ */ new Set([q.id])), d("select");
    },
    addImages: (_) => {
      const q = h();
      let U = q.y;
      const Z = _.map((R) => {
        const K = sn({ id: T(), type: "image", ...R, x: q.x - R.w / 2, y: U });
        if (!K) throw new Error("Invalid canvas image.");
        return U += R.h + 32, K;
      });
      m((R) => [...R, ...Z]), n.current = [...n.current, ...Z], w(new Set(Z.map((R) => R.id))), k(null), d("select");
    },
    addImage: (_, q, U, Z) => {
      dt({ type: "image", w: U, h: Z, src: _, fileName: q });
    },
    addFileCard: (_, q, U) => {
      dt({ type: "rect", w: 260, h: 120, color: "purple", text: U, src: q, fileName: _ });
    },
    updateShapeText: (_, q) => {
      m((U) => U.map((Z) => Z.id === _ && !Z.locked ? { ...Z, text: q, html: void 0 } : Z));
    },
    setSelectedStrokeWidth: x,
    // While a pen tool is active the "active colour" is the pen colour, so
    // hosts that drive the palette through the handle see the same thing the
    // user sees on the canvas. Other tools keep the note/shape colour.
    setActiveColor: (_) => {
      qr(i.current) ? f(_) : p(_);
    },
    getActiveColor: () => qr(i.current) ? s.current : a.current,
    setTool: d,
    /**
     * Noteful's pen button: the first tap picks the pen, the second opens its
     * settings. From a non-ink tool it switches to `draw` and opens the panel
     * in one call (never closes it), so the panel always has an ink tool.
     */
    togglePenSettings: () => {
      if (!qr(i.current)) {
        d("draw"), $("settings");
        return;
      }
      $((_) => _ === "settings" ? null : "settings");
    },
    undo: () => {
      const _ = c.current.pop();
      _ && (v.current.push(n.current), C(_), w(/* @__PURE__ */ new Set()), k(null), l(), X("실행 취소"));
    },
    redo: () => {
      const _ = v.current.pop();
      _ && (c.current.push(n.current), C(_), w(/* @__PURE__ */ new Set()), k(null), l(), X("다시 실행"));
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
    insertShapes: (_, q) => {
      var K;
      d("select");
      const U = S.insertShapesAtCentre(_, q == null ? void 0 : q.announcement);
      if (U.length === 0) return [];
      const Z = (K = e.current) == null ? void 0 : K.getBoundingClientRect(), R = Va(U);
      return Z && R && Z.width > 0 && Z.height > 0 && I((ct) => {
        const Xt = Sn(R, Z.width, Z.height, g, y);
        return Xt.z < ct.z ? Xt : ct;
      }), U.map((ct) => ct.id);
    },
    zoomBy: (_) => {
      I((q) => {
        var ct;
        const U = (ct = e.current) == null ? void 0 : ct.getBoundingClientRect(), Z = Math.min(y, Math.max(g, q.z * _));
        if (!U) return { ...q, z: Z };
        const R = q.x + U.width / 2 / q.z, K = q.y + U.height / 2 / q.z;
        return { x: R - U.width / 2 / Z, y: K - U.height / 2 / Z, z: Z };
      });
    },
    zoomTo: (_) => {
      I((q) => {
        var ct;
        const U = (ct = e.current) == null ? void 0 : ct.getBoundingClientRect(), Z = Math.min(y, Math.max(g, _));
        if (!U) return { ...q, z: Z };
        const R = q.x + U.width / 2 / q.z, K = q.y + U.height / 2 / q.z;
        return { x: R - U.width / 2 / Z, y: K - U.height / 2 / Z, z: Z };
      });
    },
    resetZoom: () => {
      I((_) => {
        var R;
        const q = (R = e.current) == null ? void 0 : R.getBoundingClientRect();
        if (!q) return { ..._, z: 1 };
        const U = _.x + q.width / 2 / _.z, Z = _.y + q.height / 2 / _.z;
        return { x: U - q.width / 2, y: Z - q.height / 2, z: 1 };
      });
    },
    zoomToFit: () => {
      var St;
      const _ = n.current, q = (St = e.current) == null ? void 0 : St.getBoundingClientRect();
      if (_.length === 0 || !q) return;
      let U = 1 / 0, Z = 1 / 0, R = -1 / 0, K = -1 / 0;
      for (const E of _) {
        const O = Tt(E);
        U = Math.min(U, O.minX), Z = Math.min(Z, O.minY), R = Math.max(R, O.maxX), K = Math.max(K, O.maxY);
      }
      const ct = 80, Xt = Math.min(y, Math.max(
        g,
        Math.min(q.width / (R - U + ct * 2), q.height / (K - Z + ct * 2))
      ));
      I({
        x: (U + R) / 2 - q.width / 2 / Xt,
        y: (Z + K) / 2 - q.height / 2 / Xt,
        z: Xt
      });
    },
    listFrames: () => fo(n.current),
    startPresentation: z,
    stopPresentation: nt,
    isPresenting: st,
    focusShape: (_) => {
      var K;
      const q = n.current.find((ct) => ct.id === _), U = (K = e.current) == null ? void 0 : K.getBoundingClientRect();
      if (!q || !U) return;
      const Z = Tt(q), R = Sn(Z, U.width, U.height, g, y);
      I({ ...R, z: Math.min(R.z, 1) });
    },
    autoLayout: () => id(n.current, m, () => X("자동 배치 완료")),
    exportSvg: kt,
    exportPng: () => _n(kt),
    exportSvgForSelection: yt,
    exportPngForSelection: () => _n(yt),
    applyRemoteChanges: $t,
    getSnapshot: () => ({ version: "canvas-v1", shapes: n.current, camera: o.current }),
    isInteracting: () => ((G == null ? void 0 : G.current.kind) ?? "none") !== "none" || !!(A != null && A.current) || ((vt == null ? void 0 : vt.current.length) ?? 0) > 0,
    loadSnapshot: (_) => ad(_, {
      controlled: u,
      past: c,
      future: v,
      setLocalShapes: Y,
      setCamera: I,
      selectNow: w,
      setEditingId: k
    })
  }), [
    dt,
    D,
    F,
    kt,
    yt,
    m,
    T,
    b,
    y,
    g,
    l,
    d,
    S,
    w,
    I,
    k,
    Y,
    x,
    C,
    X,
    h,
    u,
    $,
    z,
    nt,
    st,
    $t
  ]);
}
function ud({
  containerRef: t,
  editorRef: e,
  shapesRef: n,
  selectedRef: r,
  editingIdRef: o,
  interactionRef: i,
  applyInteraction: a,
  toolRef: s,
  keyboardSelectRef: f,
  past: p,
  future: c,
  textualTypes: v,
  setIsSpaceDown: u,
  setEditingId: b,
  setShapes: g,
  setAnnouncement: y,
  commit: d,
  deleteSelection: x,
  selectNow: l,
  onDirty: m,
  onToolChange: w,
  viewActionsRef: S,
  createId: h,
  selectionActions: C,
  addMindMapChild: Y,
  addMindMapSibling: I,
  presentingRef: k,
  presentationActionsRef: X
}) {
  const $ = Dt((T, D) => {
    const F = r.current;
    F.size !== 0 && d((G) => G.map((A) => {
      var vt;
      return F.has(A.id) && !A.locked ? {
        ...A,
        x: A.x + T,
        y: A.y + D,
        points: (vt = A.points) == null ? void 0 : vt.map(([z, nt]) => [z + T, nt + D])
      } : A;
    }));
  }, [d, r]);
  Wt(() => {
    const T = (z) => {
      const nt = z;
      return !!nt && (nt.tagName === "INPUT" || nt.tagName === "TEXTAREA" || nt.isContentEditable);
    }, D = (z) => z instanceof Element && !!z.closest("input, select, button, textarea, option, label, [data-canvas-control]"), F = (z, nt) => {
      const st = z == null ? void 0 : z.closest("[data-canvas-page-shortcuts]");
      return !!st && (nt === document.body || nt instanceof HTMLElement && st.contains(nt) && nt.matches("[data-canvas-tools] button, [data-canvas-pen-palette] button"));
    }, G = (z) => {
      var R, K, ct, Xt, St, E, O, Q, W, bt, lt, Ct, Yt, L, V, at, wt, Ot, Ft, xe, oe, Qt;
      if (z.defaultPrevented || z.isComposing) return;
      const nt = hr(z), st = t.current, $t = document.activeElement, dt = z.target instanceof Node && !!(st != null && st.contains(z.target)), kt = !!st && ($t === st || st.contains($t)), yt = F(st, z.target);
      if (!dt && !kt && !yt) return;
      if (k != null && k.current) {
        if (D(z.target) && (nt === "Space" || z.key === "Enter") || z.key === "Tab" || z.ctrlKey || z.metaKey || z.altKey) return;
        const j = Pc(z);
        if (j) {
          z.preventDefault();
          const rt = X == null ? void 0 : X.current;
          j === "next" ? (R = rt == null ? void 0 : rt.next) == null || R.call(rt) : j === "previous" ? (K = rt == null ? void 0 : rt.previous) == null || K.call(rt) : j === "first" ? (ct = rt == null ? void 0 : rt.first) == null || ct.call(rt) : j === "last" ? (Xt = rt == null ? void 0 : rt.last) == null || Xt.call(rt) : (St = rt == null ? void 0 : rt.end) == null || St.call(rt);
        } else D(z.target) || z.preventDefault();
        return;
      }
      if (D(z.target) && !yt || yt && z.target !== document.body && (nt === "Space" || z.key === "Enter" || z.key === "Tab" || z.key.startsWith("Arrow"))) return;
      if (nt === "Space" && !T(z.target)) {
        u(!0), z.preventDefault();
        return;
      }
      if (T(z.target)) {
        if (z.key === "Escape")
          z.preventDefault(), b(null), (E = e.current) == null || E.blur(), (O = t.current) == null || O.focus();
        else if ((z.key === "Delete" || z.key === "Backspace") && !o.current) {
          const j = r.current;
          x(j) && z.preventDefault();
        }
        return;
      }
      const _ = r.current, q = zc(z);
      if (q) {
        if (z.preventDefault(), q === "redo") {
          const j = c.current.pop();
          j && (p.current.push(n.current), g(j), m(), y("다시 실행"));
        } else {
          const j = p.current.pop();
          j && (c.current.push(n.current), g(j), m(), y("실행 취소"));
        }
        l(/* @__PURE__ */ new Set());
        return;
      }
      const U = !z.altKey && (z.metaKey || z.ctrlKey);
      if (U && !z.shiftKey && nt === "KeyC") {
        z.preventDefault(), C.copySelected();
        return;
      }
      if (U && nt === "KeyV") return;
      if (U && !z.shiftKey && nt === "KeyD") {
        z.preventDefault(), C.duplicateSelected();
        return;
      }
      if (U && nt === "KeyG") {
        if (z.preventDefault(), z.shiftKey)
          _.size > 0 && (d((j) => j.map((rt) => _.has(rt.id) ? { ...rt, groupId: void 0 } : rt)), y("그룹 해제됨"));
        else if (_.size > 1) {
          const j = h("g");
          d((rt) => rt.map((It) => _.has(It.id) ? { ...It, groupId: j } : It)), y(`${_.size}개 그룹화됨`);
        }
        return;
      }
      if (U && z.shiftKey && nt === "KeyL") {
        z.preventDefault(), _.size > 0 && C.toggleLocked();
        return;
      }
      if (U && !z.shiftKey && nt === "KeyA") {
        z.preventDefault(), l(new Set(n.current.map((j) => j.id))), y(`전체 ${n.current.length}개 선택됨`);
        return;
      }
      if (z.key === "Delete" || z.key === "Backspace") {
        x(_) && z.preventDefault();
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
        const j = ((Q = n.current.find((Pt) => _.has(Pt.id))) == null ? void 0 : Q.id) ?? null, rt = td(n.current, j, z.shiftKey ? -1 : 1);
        if (!rt) return;
        l(/* @__PURE__ */ new Set([rt])), (bt = (W = S == null ? void 0 : S.current) == null ? void 0 : W.revealShape) == null || bt.call(W, rt);
        const It = n.current.find((Pt) => Pt.id === rt);
        It && y(`${It.type} 선택됨: ${zn(It) || "내용 없음"}`);
        return;
      }
      if (U && !z.shiftKey && nt === "KeyF") {
        z.preventDefault(), (Ct = (lt = S == null ? void 0 : S.current) == null ? void 0 : lt.openFind) == null || Ct.call(lt);
        return;
      }
      if (z.altKey && !z.metaKey && !z.ctrlKey && nt === "Digit1") {
        z.preventDefault(), (L = (Yt = S == null ? void 0 : S.current) == null ? void 0 : Yt.fitAll) == null || L.call(Yt);
        return;
      }
      if (z.altKey && !z.metaKey && !z.ctrlKey && nt === "Digit2") {
        z.preventDefault(), (at = (V = S == null ? void 0 : S.current) == null ? void 0 : V.fitSelection) == null || at.call(V);
        return;
      }
      if (z.altKey && !z.metaKey && !z.ctrlKey && nt === "Digit3") {
        z.preventDefault(), (Ot = (wt = S == null ? void 0 : S.current) == null ? void 0 : wt.zoomMax) == null || Ot.call(wt);
        return;
      }
      if (!o.current && (nt === "BracketRight" || nt === "BracketLeft") && !z.metaKey && !z.ctrlKey && !z.altKey) {
        z.preventDefault(), (xe = (Ft = S == null ? void 0 : S.current) == null ? void 0 : Ft.smartZoom) == null || xe.call(Ft, nt === "BracketRight" ? 1 : -1);
        return;
      }
      if (z.key === "Enter" && _.size === 1) {
        const j = n.current.find((rt) => _.has(rt.id));
        j && !j.locked && v.includes(j.type) && (z.preventDefault(), b(j.id));
        return;
      }
      if (z.key === "Escape") {
        if (i.current.kind === "connect") {
          z.preventDefault(), a({ kind: "none" });
          return;
        }
        if (o.current) {
          z.preventDefault(), b(null), (oe = e.current) == null || oe.blur(), (Qt = t.current) == null || Qt.focus(), w("select");
          return;
        }
        l(/* @__PURE__ */ new Set()), w("select");
        return;
      }
      const Z = Nc(z);
      Z && (z.preventDefault(), yt && (st == null || st.focus({ preventScroll: !0 })), f.current = Z === "select", s.current = Z, w(Z));
    }, A = (z) => {
      t.current && hr(z) === "Space" && u(!1);
    }, vt = (z) => {
      const nt = t.current;
      if (!nt) return;
      const st = document.activeElement, $t = st === nt || nt.contains(st), dt = z.target instanceof Node && nt.contains(z.target), kt = F(nt, z.target);
      if (!$t && !dt && !kt || T(z.target) || T(st) || !kt && D(z.target)) return;
      const yt = Bu(z.clipboardData);
      z.preventDefault(), C.pasteContent(yt).then((_) => {
        _ || y("붙여넣을 내용이 없습니다");
      });
    };
    return window.addEventListener("keydown", G), window.addEventListener("keyup", A), document.addEventListener("paste", vt), () => {
      window.removeEventListener("keydown", G), window.removeEventListener("keyup", A), document.removeEventListener("paste", vt);
    };
  }, [
    Y,
    I,
    d,
    t,
    h,
    x,
    o,
    e,
    c,
    $,
    m,
    w,
    p,
    l,
    r,
    y,
    b,
    u,
    g,
    C,
    n,
    v,
    s,
    f
  ]);
}
function Wn(t) {
  return t.pointerType === "pen";
}
function dd() {
  return typeof navigator < "u" && navigator.maxTouchPoints > 0 ? !0 : typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(any-pointer: coarse)").matches;
}
function fd(t, e) {
  return e && Wn(t);
}
function hd(t, e) {
  return !t || Wn(e);
}
function en(t, e) {
  return [(t[0] - e.x) * e.z, (t[1] - e.y) * e.z];
}
function Di(t, e, n, r, o, i) {
  if (r === "raw") {
    let c = t[t.length - 1];
    for (let v = 0; v < e.length; v++) {
      const u = e[v];
      if (t.length >= We.maxDrawPoints) return;
      if (!(c && u[0] === c[0] && u[1] === c[1])) {
        if (t.push(u), o) {
          const b = i == null ? void 0 : i[v], g = o.length > 0 ? o[o.length - 1] : 0.5;
          o.push(b !== void 0 && Number.isFinite(b) && b > 0 ? Math.min(1, b) : g);
        }
        c = u;
      }
    }
    return;
  }
  const a = Math.max(n, 0.1), s = 0.05 / a, f = 4 / a;
  let p = t[t.length - 1];
  for (const c of e) {
    if (!p) {
      t.push(c), p = c;
      continue;
    }
    const v = c[0] - p[0], u = c[1] - p[1], b = Math.hypot(v, u);
    if (b < s) continue;
    const g = Math.max(1, Math.ceil(b / f)), y = Math.min(g, We.maxDrawPoints - t.length);
    if (y <= 0) return;
    for (let d = 1; d <= y; d++) {
      const x = [
        p[0] + v * (d / g),
        p[1] + u * (d / g)
      ];
      t.push(x);
    }
    p = t[t.length - 1];
  }
}
function md(t) {
  const e = (t.points ?? []).map(([s, f]) => [s, f]);
  if (e.length === 0) return t;
  let n = e[0][0], r = e[0][1], o = n, i = r;
  for (const [s, f] of e)
    n = Math.min(n, s), r = Math.min(r, f), o = Math.max(o, s), i = Math.max(i, f);
  const a = { ...t, points: e, x: n, y: r, w: o - n, h: i - r };
  return t.pressures && t.pressures.length === e.length ? a.pressures = [...t.pressures] : delete a.pressures, a;
}
function Zr(t, e, n) {
  if (e.type !== "draw") return;
  const r = e.points ?? [];
  if (r.length === 0) return;
  const o = e.strokeWidth ?? 3, i = e.drawMode ?? "pen", a = Yn(e);
  if (t.save(), t.globalAlpha = i === "highlighter" ? 0.35 : 1, t.fillStyle = a, r.length === 1 && e.inkStyle === void 0) {
    const [c, v] = en(r[0], n);
    t.beginPath(), t.arc(c, v, Math.max(cr(o, i) * n.z, 0.5), 0, Math.PI * 2), t.fill(), t.restore();
    return;
  }
  if (typeof Path2D == "function") {
    const c = io(e);
    t.scale(n.z, n.z), t.translate(-n.x, -n.y);
    const v = new Path2D(c.d);
    c.filled ? t.fill(v) : (t.strokeStyle = a, t.lineWidth = c.width, t.lineCap = "round", t.lineJoin = "round", t.stroke(v)), t.restore();
    return;
  }
  if (r.length === 1 || e.inkStyle === "raw" && r.every(([c, v]) => c === r[0][0] && v === r[0][1])) {
    const [c, v] = en(r[0], n);
    t.beginPath(), t.arc(c, v, cr(o, i) * n.z, 0, Math.PI * 2), t.fill(), t.restore();
    return;
  }
  if (ka(e)) {
    const c = Ma(r, e.pressures, o, e.inkScale);
    if (c.length > 0) {
      t.beginPath();
      const [v, u] = en([c[0][0], c[0][1]], n);
      t.moveTo(v, u);
      for (let b = 1; b < c.length; b++) {
        const [g, y] = en([c[b][0], c[b][1]], n);
        t.lineTo(g, y);
      }
      t.closePath(), t.fill();
    }
    t.restore();
    return;
  }
  if (e.inkStyle === "raw") {
    t.beginPath();
    const c = r.map((b) => en(b, n));
    t.moveTo(c[0][0], c[0][1]);
    for (let b = 1; b < c.length - 1; b++) {
      const [g, y] = c[b], [d, x] = c[b + 1];
      t.quadraticCurveTo(g, y, (g + d) / 2, (y + x) / 2);
    }
    const [v, u] = c[c.length - 1];
    t.lineTo(v, u), t.strokeStyle = a, t.lineWidth = cr(o, i) * 2 * n.z, t.lineCap = "round", t.lineJoin = "round", t.stroke(), t.restore();
    return;
  }
  const s = ba(r, o, i);
  if (s.length === 0) {
    t.restore();
    return;
  }
  t.beginPath();
  const [f, p] = en([s[0][0], s[0][1]], n);
  t.moveTo(f, p);
  for (let c = 1; c < s.length; c++) {
    const [v, u] = en([s[c][0], s[c][1]], n);
    t.lineTo(v, u);
  }
  t.closePath(), t.fill(), t.restore();
}
function pd(t, e, n, r) {
  const o = Math.max(1, Math.min(2, r)), i = Math.max(1, Math.round(e * o)), a = Math.max(1, Math.round(n * o));
  return t.width !== i && (t.width = i), t.height !== a && (t.height = a), t.style.width = `${e}px`, t.style.height = `${n}px`, o;
}
function yr(t, e, n, r, o = 1, i = null, a = !1) {
  var p, c;
  if (!t) return;
  const s = a ? (p = t.getContext) == null ? void 0 : p.call(t, "2d", { desynchronized: !0 }) : (c = t.getContext) == null ? void 0 : c.call(t, "2d");
  if (!s) return;
  const f = Math.max(1, Math.min(2, o || 1));
  s.setTransform(1, 0, 0, 1, 0, 0), s.clearRect(0, 0, t.width, t.height), s.setTransform(f, 0, 0, f, 0, 0);
  for (const v of e) Zr(s, v, r);
  if (n && Zr(s, n, r), n && n.type === "draw" && i && i.length > 0 && n.points && n.points.length > 0) {
    const v = {
      ...n,
      points: [n.points[n.points.length - 1], ...i],
      pressures: void 0
    };
    Zr(s, v, r);
  }
  s.setTransform(1, 0, 0, 1, 0, 0);
}
const xd = 400;
function gd({
  drawing: t,
  containerRef: e,
  editorRef: n,
  pointers: r,
  interactionRef: o,
  editingIdRef: i,
  cameraRef: a,
  shapesRef: s,
  selectedRef: f,
  toolRef: p,
  keyboardSelectRef: c,
  penModeRef: v,
  activeColorRef: u,
  drawColorRef: b,
  drawCustomColorRef: g,
  drawStrokeWidth: y,
  drawInkStyle: d,
  eraserSettings: x,
  fastPenInput: l,
  camera: m,
  shapes: w,
  selected: S,
  isSpaceDown: h,
  textualTypes: C,
  setShapes: Y,
  setEditingId: I,
  applyInteraction: k,
  selectNow: X,
  beginHistory: $,
  cancelHistory: T,
  commit: D,
  onToolChange: F,
  expandToGroups: G,
  toPage: A,
  createId: vt,
  liveStrokeCanvasRef: z,
  activeDrawRef: nt,
  pendingDrawsRef: st,
  setIsPenMode: $t
}) {
  const dt = vt, kt = xt(null), yt = (E, O) => {
    var lt;
    const Q = ((lt = e.current) == null ? void 0 : lt.dataset.canvasActiveTool) === "text" ? "text" : p.current;
    if (Q !== "note" && Q !== "text") return;
    const W = A(E, O);
    if (Q === "text") {
      const Ct = new Map(s.current.map((L) => [L.id, L])), Yt = [...s.current].reverse().find((L) => C.includes(L.type) && $n(L, W.x, W.y, a.current.z, Ct, s.current));
      if (Yt) {
        X(/* @__PURE__ */ new Set([Yt.id])), I(Yt.id), p.current = "select", F("select");
        return;
      }
    }
    const bt = Q === "note" ? { id: dt(), type: "note", x: W.x - 90, y: W.y - 90, w: 180, h: 180, color: "yellow", text: "" } : { id: dt(), type: "text", x: W.x, y: W.y - ln.h / 2, ...ln, text: "" };
    D((Ct) => [...Ct, bt]), X(/* @__PURE__ */ new Set([bt.id])), I(bt.id), p.current = "select", F("select");
  };
  Wt(() => {
    const E = (Q) => {
      var W;
      v.current || Q.target instanceof Element && Q.target.closest('[role="textbox"], [data-canvas-inspector], [data-canvas-find], [data-canvas-minimap], [data-canvas-floating-bar]') || (W = e.current) != null && W.contains(Q.target) && yt(Q.clientX, Q.clientY);
    }, O = (Q) => {
      var W;
      v.current && (Q.target instanceof Element && Q.target.closest("[data-canvas-editor]") || (Q.preventDefault(), (W = window.getSelection()) == null || W.removeAllRanges()));
    };
    return window.addEventListener("click", E, !0), document.addEventListener("selectstart", O, !0), () => {
      window.removeEventListener("click", E, !0), document.removeEventListener("selectstart", O, !0);
    };
  }, [e, v]);
  const _ = () => {
    const [E, O] = [...r.current.values()], Q = a.current;
    k({
      kind: "pinch",
      startDist: Math.hypot(O.x - E.x, O.y - E.y) || 1,
      startZoom: Q.z,
      startMidX: (E.x + O.x) / 2,
      startMidY: (E.y + O.y) / 2,
      camX: Q.x,
      camY: Q.y
    });
  };
  return { onPointerDown: (E) => {
    var xe, oe, Qt;
    let O = p.current;
    const Q = E.target instanceof Element ? E.target : E.currentTarget;
    if (Wn(E) && i.current !== null && Q.closest("[data-canvas-editor]")) return;
    const W = A(E.clientX, E.clientY), bt = f.current;
    let lt;
    if ((O === "select" || O === "lasso") && bt.size && !E.shiftKey) {
      const j = w.filter((Bt) => bt.has(Bt.id)), rt = j.find((Bt) => Bt.type === "draw" && !Bt.locked), It = rt && Mn(j), Pt = 8 / m.z;
      It && W.x >= It.minX - Pt && W.x <= It.maxX + Pt && W.y >= It.minY - Pt && W.y <= It.maxY + Pt && (lt = rt);
    }
    const Ct = E.currentTarget.hasPointerCapture(E.pointerId) || Q.hasPointerCapture(E.pointerId);
    if (O !== "text" && !v.current && fd(E, Ct || dd()) && (T(), r.current.clear(), nt.current = null, yr(
      z.current,
      st.current,
      null,
      a.current,
      window.devicePixelRatio || 1,
      null,
      l
    ), k({ kind: "none" }), !c.current && !lt && O !== "lasso" && O !== "draw" && O !== "highlighter" && O !== "eraser" && O !== "rect" && O !== "frame" && O !== "hand" && (O = "draw", p.current = "draw", F("draw")), $t(!0)), v.current && E.pointerType === "touch") {
      if (E.cancelable && E.preventDefault(), o.current.kind !== "none") return;
      r.current.set(E.pointerId, { x: E.clientX, y: E.clientY });
      try {
        E.currentTarget.setPointerCapture(E.pointerId);
      } catch {
      }
      r.current.size === 2 && _();
      return;
    }
    if (!hd(v.current, E)) {
      E.cancelable && E.preventDefault();
      return;
    }
    Wn(E) && o.current.kind === "drawing" && t.finish(), v.current && Wn(E) && (o.current.kind === "none" || o.current.kind === "pinch") && (r.current.clear(), k({ kind: "none" }));
    const Yt = E.target instanceof Element ? E.target : null, L = !!(Yt != null && Yt.closest("[data-canvas-editor]")) && i.current !== null;
    r.current.set(E.pointerId, { x: E.clientX, y: E.clientY });
    const V = o.current;
    if (V.kind === "drawing" && V.pointerId !== E.pointerId) {
      r.current.delete(E.pointerId);
      return;
    }
    !L && E.cancelable && E.preventDefault();
    const at = E.currentTarget;
    try {
      at.setPointerCapture(E.pointerId);
    } catch {
    }
    if (r.current.size === 2) {
      _();
      return;
    }
    if (r.current.size > 2) return;
    if (E.button === 1 || h || O === "hand" || E.button === 0 && O === "select" && E.altKey) {
      k({ kind: "pan", startX: E.clientX, startY: E.clientY, camX: m.x, camY: m.y });
      return;
    }
    if (E.button !== 0) return;
    if (L || (I(null), (xe = n.current) == null || xe.blur(), (oe = e.current) == null || oe.focus()), O === "draw" || O === "highlighter") {
      const j = new Map(w.map((Pt) => [Pt.id, Pt])), rt = [...w].reverse().find((Pt) => Pt.type === "note" && $n(Pt, W.x, W.y, m.z, j, w)), It = {
        id: dt(),
        type: "draw",
        x: W.x,
        y: W.y,
        w: 0,
        h: 0,
        points: [[W.x, W.y]],
        color: b.current,
        ...g.current ? { strokeColor: g.current } : {},
        strokeWidth: y,
        inkStyle: d,
        drawMode: O === "highlighter" ? "highlighter" : "pen",
        ...rt ? { parentId: rt.id } : {},
        // Real stylus pressure shapes raw pen ink. Mouse, touch and the
        // highlighter keep an even width, as does smoothed ink.
        ...E.pointerType === "pen" && E.pressure > 0 && d === "raw" && O === "draw" ? { pressures: [Math.min(1, E.pressure)], inkScale: Math.min(100, Math.max(0.01, m.z)) } : {}
      };
      t.start(It, E);
      return;
    }
    if (O === "arrow" || O === "frame" || Cc.includes(O)) {
      const j = O, rt = O === "arrow" ? { id: dt(), type: "arrow", x: W.x, y: W.y, w: 0, h: 0, color: u.current } : O === "frame" ? { id: dt(), type: "frame", x: W.x, y: W.y, w: 0, h: 0, text: "프레임" } : { id: dt(), type: j, x: W.x, y: W.y, w: 0, h: 0, color: u.current, text: "" };
      $(), Y((It) => [...It, rt]), k({ kind: "creating", id: rt.id, startX: W.x, startY: W.y });
      return;
    }
    if (O === "note" || O === "text") {
      yt(E.clientX, E.clientY);
      return;
    }
    if (O === "eraser") {
      $();
      const j = x ?? bn, rt = wo[j.size] ?? Ia, It = { inkOnly: j.inkOnly, wholeStroke: j.wholeStroke };
      Y((Pt) => vl(Pt, W.x, W.y, rt, m.z, It)), k({ kind: "erasing", lastX: W.x, lastY: W.y, radius: rt, ...It });
      return;
    }
    if (O === "lasso" && !lt) {
      kt.current = null, k({
        kind: "lasso",
        points: [{ x: W.x, y: W.y }],
        baseSelection: [...bt],
        additive: E.shiftKey
      });
      return;
    }
    const wt = new Map(w.map((j) => [j.id, j])), Ot = i.current ? w.find((j) => j.id === i.current) : void 0, Ft = L && Ot ? Ot : lt ?? [...w].reverse().find((j) => $n(j, W.x, W.y, m.z, wt, w));
    if (!Ft)
      kt.current = null;
    else {
      const j = Date.now(), rt = !E.shiftKey && C.includes(Ft.type) && ((Qt = kt.current) == null ? void 0 : Qt.id) === Ft.id && j - kt.current.time < xd, It = rt && !Ft.locked ? Ft.id : void 0;
      kt.current = rt ? null : { id: Ft.id, time: j };
      const Pt = E.shiftKey ? new Set(bt).add(Ft.id) : bt.has(Ft.id) ? bt : /* @__PURE__ */ new Set([Ft.id]), Bt = G(Pt);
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
          const Vt = pe(Gt);
          Vt.x >= te.minX && Vt.x <= te.maxX && Vt.y >= te.minY && Vt.y <= te.maxY && le.set(Gt.id, Gt);
        }
      }
      if (le.size === 0) return;
      $(), k({ kind: "move", startX: W.x, startY: W.y, origin: le, editOnReleaseId: It });
      return;
    }
    E.shiftKey || X(/* @__PURE__ */ new Set()), k({
      kind: "marquee",
      startX: W.x,
      startY: W.y,
      curX: W.x,
      curY: W.y,
      screenStartX: E.clientX,
      screenStartY: E.clientY
    });
  }, onResizeHandleDown: (E, O, Q) => {
    O.locked || (E.stopPropagation(), r.current.set(E.pointerId, { x: E.clientX, y: E.clientY }), $(), k({ kind: "resize", id: O.id, handle: Q, start: O }));
  }, onRotateHandleDown: (E, O) => {
    if (E.stopPropagation(), O.locked) return;
    r.current.set(E.pointerId, { x: E.clientX, y: E.clientY });
    const Q = A(E.clientX, E.clientY), W = pe(O);
    $(), k({
      kind: "rotate",
      id: O.id,
      startAngle: Math.atan2(Q.y - W.y, Q.x - W.x),
      startRotation: O.rotation ?? 0
    });
  }, onSelectionRotateHandleDown: (E) => {
    E.stopPropagation(), E.cancelable && E.preventDefault();
    const O = s.current, Q = [...f.current].filter((lt) => O.some((Ct) => Ct.id === lt && !Ct.locked)), W = Ha(O, new Set(Q));
    if (!W) return;
    r.current.set(E.pointerId, { x: E.clientX, y: E.clientY });
    try {
      E.currentTarget.setPointerCapture(E.pointerId);
    } catch {
    }
    const bt = A(E.clientX, E.clientY);
    $(), k({ kind: "rotate-selection", ids: Q, pivot: W, startAngle: Math.atan2(bt.y - W.y, bt.x - W.x), start: O });
  }, onConnectHandleDown: (E, O) => {
    E.stopPropagation(), r.current.set(E.pointerId, { x: E.clientX, y: E.clientY });
    const Q = A(E.clientX, E.clientY);
    k({ kind: "connect", fromId: O.id, toX: Q.x, toY: Q.y, hoverId: null });
  }, onBendHandleDown: (E, O) => {
    E.stopPropagation(), !O.locked && (r.current.set(E.pointerId, { x: E.clientX, y: E.clientY }), $(), k({ kind: "bend", id: O.id }));
  }, onOrthogonalSegmentHandleDown: (E, O, Q) => {
    if (E.stopPropagation(), O.locked) return;
    const W = s.current, bt = we(O, new Map(W.map((V) => [V.id, V])), W).pathPoints;
    if (!bt || !bt[Q] || !bt[Q + 1]) return;
    const lt = bt[Q], Ct = bt[Q + 1], Yt = A(E.clientX, E.clientY), L = lt.x === Ct.x ? lt.x - Yt.x : lt.y - Yt.y;
    r.current.set(E.pointerId, { x: E.clientX, y: E.clientY }), $(), k({ kind: "orthogonal-segment", id: O.id, segmentIndex: Q, path: bt, offset: L });
  }, onArrowEndpointDown: (E, O, Q) => {
    E.stopPropagation(), !O.locked && (r.current.set(E.pointerId, { x: E.clientX, y: E.clientY }), $(), k({ kind: "arrow-endpoint", id: O.id, endpoint: Q, hoverId: null }));
  } };
}
function vd({
  pointers: t,
  interactionRef: e,
  cameraRef: n,
  toPage: r,
  shapesRef: o,
  setShapes: i,
  setEditingId: a,
  setEraserPos: s,
  setGuides: f,
  setAnnouncement: p,
  applyInteraction: c,
  selectNow: v,
  expandToGroups: u,
  endHistory: b,
  commit: g,
  onToolChange: y,
  createId: d,
  drawing: x
}) {
  const l = d;
  Wt(() => {
    const m = (w) => {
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
            const Y = r(w.clientX, w.clientY), I = S.points[S.points.length - 1], k = I && Math.hypot(Y.x - I.x, Y.y - I.y) > 1e-9 ? [...S.points, Y] : S.points, X = k.length >= 3 ? o.current.filter((T) => !T.locked && dl(pe(T), k)).map((T) => T.id) : [], $ = S.additive ? S.baseSelection : [];
            v(u(/* @__PURE__ */ new Set([...$, ...X]))), p(X.length > 0 ? `${X.length}개 올가미 선택됨` : "올가미 안에 선택할 항목이 없습니다");
          }
          c({ kind: "none" });
          return;
        }
        if (S.kind === "erasing") {
          if (w.type === "pointerup") {
            const Y = r(w.clientX, w.clientY);
            i((I) => bo(
              I,
              { x: S.lastX, y: S.lastY },
              Y,
              S.radius,
              n.current.z,
              S
            ));
          }
          s(null), b(), c({ kind: "none" });
          return;
        }
        if (S.kind === "connect") {
          const I = o.current.find((G) => G.id === S.fromId);
          if (c({ kind: "none" }), !I) return;
          const k = { x: S.toX, y: S.toY }, X = pe(I);
          if (!S.hoverId && Math.hypot(k.x - X.x, k.y - X.y) < 30) return;
          const $ = [];
          let T = S.hoverId, D = null;
          if (!T) {
            const G = Mo(
              I,
              { x: k.x - Math.abs(I.w) / 2, y: k.y - Math.abs(I.h) / 2 },
              l()
            );
            $.push(G), D = G, T = G.id;
          }
          const F = $r(I.id, T, l());
          $.push(F), g((G) => [...G, ...$]), D ? (v(/* @__PURE__ */ new Set([D.id])), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (A) => {
            A();
          })(() => a(D.type === "image" ? null : D.id)), p("개체 생성 및 연결됨")) : (v(/* @__PURE__ */ new Set([F.id])), typeof requestAnimationFrame == "function" ? requestAnimationFrame(() => a(F.id)) : a(F.id), p("연결 생성됨"));
          return;
        }
        if (S.kind === "bend") {
          b(), c({ kind: "none" });
          return;
        }
        if (S.kind === "drawing") {
          x.finish(w);
          return;
        }
        if (S.kind === "creating") {
          i((Y) => {
            const I = Y.map(($) => {
              if ($.id !== S.id) return $;
              const T = Math.abs($.w) < 4 && Math.abs($.h) < 4 ? {
                ...$,
                w: $.type === "arrow" ? 200 : $.type === "frame" ? 480 : 180,
                h: $.type === "arrow" ? 0 : $.type === "frame" ? 320 : 120
              } : $;
              if (T.type === "arrow") return T;
              const D = ce(T);
              return { ...T, x: D.minX, y: D.minY, w: D.maxX - D.minX, h: D.maxY - D.minY };
            }), k = I.findIndex(($) => $.id === S.id), X = I[k];
            if ((X == null ? void 0 : X.type) === "rect" && (Math.abs(Y[k].w) >= 4 || Math.abs(Y[k].h) >= 4)) {
              const $ = I.findIndex((T) => {
                if (T.type !== "draw" || T.parentId) return !1;
                const D = ce(T);
                return D.minX >= X.x && D.maxX <= X.x + X.w && D.minY >= X.y && D.maxY <= X.y + X.h;
              });
              $ >= 0 && $ < k && (I.splice(k, 1), I.splice($, 0, X));
            }
            return I;
          }), b(), v(/* @__PURE__ */ new Set([S.id])), y("select"), c({ kind: "none" });
          return;
        }
        if ((S.kind === "move" || S.kind === "resize" || S.kind === "rotate" || S.kind === "rotate-selection" || S.kind === "orthogonal-segment" || S.kind === "arrow-endpoint") && b(), S.kind === "move" && S.editOnReleaseId && w.type === "pointerup") {
          const Y = r(w.clientX, w.clientY);
          Math.hypot(Y.x - S.startX, Y.y - S.startY) * n.current.z <= Il && a(S.editOnReleaseId);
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
    d,
    x,
    b,
    e,
    y,
    t,
    v,
    u,
    p,
    a,
    f,
    s,
    i,
    o,
    r,
    g
  ]);
}
function So() {
  return typeof navigator > "u" ? !1 : /iPad|iPhone|iPod/.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
}
function ho(t) {
  let e = [];
  if (!So() && typeof t.getCoalescedEvents == "function")
    try {
      e = t.getCoalescedEvents();
    } catch {
    }
  return [...e, t].filter((n) => Number.isFinite(n.clientX) && Number.isFinite(n.clientY));
}
function yd({
  objectSnapEnabled: t,
  containerRef: e,
  pointers: n,
  interactionRef: r,
  cameraRef: o,
  shapesRef: i,
  setCamera: a,
  setShapes: s,
  setEraserPos: f,
  setGuides: p,
  applyInteraction: c,
  selectNow: v,
  expandToGroups: u,
  toPage: b,
  drawing: g
}) {
  Wt(() => {
    const y = (d) => {
      var w, S;
      if (!n.current.has(d.pointerId)) return;
      n.current.set(d.pointerId, { x: d.clientX, y: d.clientY });
      const x = r.current;
      if (x.kind === "none") return;
      const l = o.current;
      if (x.kind === "pinch") {
        if (n.current.size < 2) return;
        const [h, C] = [...n.current.values()], Y = Math.hypot(C.x - h.x, C.y - h.y) || 1, I = (h.x + C.x) / 2, k = (h.y + C.y) / 2, X = (w = e.current) == null ? void 0 : w.getBoundingClientRect();
        if (!X) return;
        const $ = Math.min(Cl, Math.max($l, x.startZoom * (Y / x.startDist))), T = x.camX + (x.startMidX - X.left) / x.startZoom, D = x.camY + (x.startMidY - X.top) / x.startZoom;
        a({ x: T - (I - X.left) / $, y: D - (k - X.top) / $, z: $ });
        return;
      }
      if (x.kind === "pan") {
        a({
          x: x.camX - (d.clientX - x.startX) / l.z,
          y: x.camY - (d.clientY - x.startY) / l.z,
          z: l.z
        });
        return;
      }
      const m = b(d.clientX, d.clientY);
      if (x.kind === "erasing") {
        const h = ho(d).map((I) => b(I.clientX, I.clientY)), C = [{ x: x.lastX, y: x.lastY }, ...h];
        s((I) => {
          let k = I;
          for (let X = 1; X < C.length; X++)
            k = bo(k, C[X - 1], C[X], x.radius, l.z, x);
          return k;
        });
        const Y = h.at(-1);
        Y && (f(Y), c({ ...x, lastX: Y.x, lastY: Y.y }));
        return;
      }
      if (x.kind === "connect") {
        const h = i.current, C = new Map(h.map((I) => [I.id, I])), Y = [...h].reverse().find((I) => I.id !== x.fromId && xr.includes(I.type) && $n(I, m.x, m.y, l.z, C, h));
        c({ ...x, toX: m.x, toY: m.y, hoverId: (Y == null ? void 0 : Y.id) ?? null });
        return;
      }
      if (x.kind === "bend") {
        const h = i.current, C = h.find((F) => F.id === x.id);
        if (!C) return;
        const Y = we(C, new Map(h.map((F) => [F.id, F])), h), I = Y.end.x - Y.start.x, k = Y.end.y - Y.start.y, X = Math.hypot(I, k) || 1, $ = (Y.start.x + Y.end.x) / 2, T = (Y.start.y + Y.end.y) / 2, D = (m.x - $) * (-k / X) + (m.y - T) * (I / X);
        s((F) => F.map((G) => G.id === x.id ? { ...G, bend: D } : G));
        return;
      }
      if (x.kind === "orthogonal-segment") {
        const { path: h, segmentIndex: C, offset: Y } = x, I = h[C].x === h[C + 1].x, k = Fc(h, C, (I ? m.x : m.y) + Y);
        s((X) => X.map(($) => $.id === x.id ? { ...$, routing: "orthogonal", orthogonalVariant: void 0, orthogonalWaypoints: k.slice(1, -1).map((T) => ({ x: T.x, y: T.y })) } : $));
        return;
      }
      if (x.kind === "arrow-endpoint") {
        const h = i.current, C = h.find((T) => T.id === x.id);
        if (!C) return;
        const Y = new Map(h.map((T) => [T.id, T])), I = we(C, Y, h), k = x.endpoint === "start" ? I.end : I.start, X = [...h].reverse().find((T) => T.id !== C.id && xr.includes(T.type) && $n(T, m.x, m.y, l.z, Y, h)), $ = X ? an(X, k.x, k.y) : { x: m.x, y: m.y };
        c({ ...x, hoverId: (X == null ? void 0 : X.id) ?? null }), s((T) => T.map((D) => {
          if (D.id !== C.id) return D;
          const F = x.endpoint === "start" ? $ : k, G = x.endpoint === "end" ? $ : k;
          return {
            ...D,
            x: F.x,
            y: F.y,
            w: G.x - F.x,
            h: G.y - F.y,
            fromId: x.endpoint === "start" ? X == null ? void 0 : X.id : D.fromId,
            toId: x.endpoint === "end" ? X == null ? void 0 : X.id : D.toId
          };
        }));
        return;
      }
      if (x.kind === "marquee") {
        c({ ...x, curX: m.x, curY: m.y });
        const h = Math.min(x.startX, m.x), C = Math.max(x.startX, m.x), Y = Math.min(x.startY, m.y), I = Math.max(x.startY, m.y), k = Math.min(x.screenStartX, d.clientX), X = Math.max(x.screenStartX, d.clientX), $ = Math.min(x.screenStartY, d.clientY), T = Math.max(x.screenStartY, d.clientY), D = /* @__PURE__ */ new Map();
        (S = e.current) == null || S.querySelectorAll("[data-canvas-shape-id]").forEach((G) => {
          const A = G.dataset.canvasShapeId;
          A && D.set(A, G.getBoundingClientRect());
        });
        const F = i.current.filter((G) => {
          if (G.locked) return !1;
          const A = D.get(G.id);
          if (A)
            return A.right >= k && A.left <= X && A.bottom >= $ && A.top <= T;
          const vt = Tt(G);
          return vt.maxX >= h && vt.minX <= C && vt.maxY >= Y && vt.minY <= I;
        }).map((G) => G.id);
        v(u(new Set(F)));
        return;
      }
      if (x.kind === "lasso") {
        const h = 2 / Math.max(l.z, 0.1);
        let C = x.points;
        for (const Y of ho(d)) {
          const I = b(Y.clientX, Y.clientY), k = C[C.length - 1];
          (!k || Math.hypot(I.x - k.x, I.y - k.y) >= h) && (C = [...C, I]);
        }
        C !== x.points && c({ ...x, points: C });
        return;
      }
      if (x.kind === "move") {
        let h = m.x - x.startX, C = m.y - x.startY;
        const Y = x.origin;
        if (t) {
          const I = (() => {
            let $ = 1 / 0, T = 1 / 0, D = -1 / 0, F = -1 / 0;
            return Y.forEach((G) => {
              const A = Tt({ ...G, x: G.x + h, y: G.y + C });
              $ = Math.min($, A.minX), T = Math.min(T, A.minY), D = Math.max(D, A.maxX), F = Math.max(F, A.maxY);
            }), { minX: $, minY: T, maxX: D, maxY: F };
          })(), k = i.current.filter(($) => !Y.has($.id)), X = yl(I, k, l.z);
          h += X.dx, C += X.dy, p(X.guides);
        } else
          p([]);
        s((I) => I.map((k) => {
          var $;
          const X = Y.get(k.id);
          return X ? {
            ...k,
            x: X.x + h,
            y: X.y + C,
            points: ($ = X.points) == null ? void 0 : $.map(([T, D]) => [T + h, D + C]),
            ...X.type === "arrow" && X.orthogonalWaypoints ? { orthogonalWaypoints: X.orthogonalWaypoints.map((T) => ({ x: T.x + h, y: T.y + C })) } : {}
          } : k;
        }));
        return;
      }
      if (x.kind === "drawing") {
        if (x.pointerId !== d.pointerId) return;
        g.move(d);
        return;
      }
      if (x.kind === "creating") {
        s((h) => h.map((C) => C.id === x.id ? { ...C, w: m.x - x.startX, h: m.y - x.startY } : C));
        return;
      }
      if (x.kind === "rotate") {
        const h = i.current.find((k) => k.id === x.id);
        if (!h) return;
        const C = pe(h), Y = Math.atan2(m.y - C.y, m.x - C.x);
        let I = x.startRotation + (Y - x.startAngle);
        d.shiftKey && (I = Math.round(I / (Math.PI / 12)) * (Math.PI / 12)), s((k) => k.map((X) => X.id === x.id ? { ...X, rotation: I } : X));
        return;
      }
      if (x.kind === "rotate-selection") {
        const { pivot: h } = x;
        let C = Math.atan2(m.y - h.y, m.x - h.x) - x.startAngle;
        d.shiftKey && (C = Math.round(C / (Math.PI / 12)) * (Math.PI / 12));
        const Y = new Set(x.ids), I = new Map(uo(x.start, Y, C, h).filter((k, X) => k !== x.start[X]).map((k) => [k.id, k]));
        s((k) => k.map((X) => I.get(X.id) ?? X));
        return;
      }
      if (x.kind === "resize") {
        const { start: h, handle: C } = x, Y = mr(h, m.x, m.y);
        s((I) => I.map((k) => {
          if (k.id !== h.id) return k;
          let { x: X, y: $, w: T, h: D } = h;
          if (C.includes("e") && (T = Math.max(20, Y.x - h.x)), C.includes("s") && (D = Math.max(20, Y.y - h.y)), C.includes("w")) {
            const F = h.x + h.w;
            X = Math.min(Y.x, F - 20), T = F - X;
          }
          if (C.includes("n")) {
            const F = h.y + h.h;
            $ = Math.min(Y.y, F - 20), D = F - $;
          }
          return { ...k, x: X, y: $, w: T, h: D, manualSize: k.type === "text" ? !0 : k.manualSize };
        }));
      }
    };
    return window.addEventListener("pointermove", y), () => {
      window.removeEventListener("pointermove", y);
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
    v,
    i,
    b
  ]);
}
function bd(t) {
  yd(t), vd(t);
}
const wd = Math.PI * 2;
function Bn(t, e) {
  return Math.hypot(t[0] - e[0], t[1] - e[1]);
}
function kd(t) {
  let e = 0;
  for (let n = 1; n < t.length; n++) e += Bn(t[n - 1], t[n]);
  return e;
}
function $o(t, e, n) {
  const r = n[0] - e[0], o = n[1] - e[1], i = r * r + o * o;
  if (i === 0) return Bn(t, e);
  const a = Math.max(0, Math.min(1, ((t[0] - e[0]) * r + (t[1] - e[1]) * o) / i));
  return Math.hypot(t[0] - (e[0] + a * r), t[1] - (e[1] + a * o));
}
function mo(t, e) {
  if (t.length < 3) return [...t];
  let n = 0, r = 0;
  for (let a = 1; a < t.length - 1; a++) {
    const s = $o(t[a], t[0], t[t.length - 1]);
    s > n && (n = s, r = a);
  }
  if (n <= e) return [t[0], t[t.length - 1]];
  const o = mo(t.slice(0, r + 1), e), i = mo(t.slice(r), e);
  return [...o.slice(0, -1), ...i];
}
function Fi(t, e) {
  let n = 0;
  for (const r of t) {
    let o = 1 / 0;
    for (let i = 0; i < e.length; i++)
      o = Math.min(o, $o(r, e[i], e[(i + 1) % e.length]));
    n += o;
  }
  return n / t.length;
}
function Jr(t, e) {
  const n = [];
  for (let r = 0; r < t.length; r++) {
    const o = t[r], i = t[(r + 1) % t.length], a = Math.max(1, Math.ceil(Bn(o, i) / e));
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
    const s = a / o * wd;
    i.push([t + n * Math.cos(s), e + r * Math.sin(s)]);
  }
  return i;
}
function Md(t, e = 24) {
  const n = [];
  for (const Y of t) {
    const I = n[n.length - 1];
    (!I || Bn(I, Y) > 0.01) && n.push(Y);
  }
  if (n.length < 2) return null;
  let r = 1 / 0, o = 1 / 0, i = -1 / 0, a = -1 / 0;
  for (const [Y, I] of n)
    r = Math.min(r, Y), o = Math.min(o, I), i = Math.max(i, Y), a = Math.max(a, I);
  const s = i - r, f = a - o, p = Math.hypot(s, f);
  if (p < e) return null;
  const c = n[0], v = n[n.length - 1], u = kd(n), b = Bn(c, v);
  if (b >= p * 0.8 && Math.max(...n.map((I) => $o(I, c, v))) <= Math.max(3, b * 0.07) && u <= b * 1.15)
    return { kind: "line", points: [[c[0], c[1]], [v[0], v[1]]] };
  if (b > Math.max(p * 0.25, 12) || n.length < 8) return null;
  const g = (r + i) / 2, y = (o + a) / 2, d = Math.max(s / 2, 1), x = Math.max(f / 2, 1);
  let l = 0;
  for (const [Y, I] of n) {
    const k = Math.hypot((Y - g) / d, (I - y) / x);
    l += Math.abs(k - 1) * Math.min(d, x);
  }
  l /= n.length;
  const m = [...n.slice(0, -1), c], w = mo(m, p * 0.09).slice(0, -1), S = w.length, h = S >= 3 ? Fi(n, w) : 1 / 0, C = Math.max(2, p / 60);
  if (S >= 3 && S <= 6 && h < l * 0.8 && h <= p * 0.05) {
    if (S === 4) {
      const Y = [[r, o], [i, o], [i, a], [r, a]];
      return Fi(n, Y) <= p * 0.06 ? { kind: "rectangle", points: Jr(Y, C) } : { kind: "rectangle", points: Jr(w, C) };
    }
    return { kind: S === 3 ? "triangle" : "polygon", points: Jr(w, C) };
  }
  if (l <= Math.min(d, x) * 0.18 + 2) {
    const Y = Math.abs(d - x) <= Math.max(d, x) * 0.15, I = (d + x) / 2;
    return Y ? { kind: "circle", points: Ai(g, y, I, I, 72) } : { kind: "ellipse", points: Ai(g, y, d, x, 72) };
  }
  return null;
}
const Sd = 550, $d = 6, Cd = 28;
function Id(t) {
  const e = xt(t);
  e.current = t;
  const n = xt([]), r = xt([]), o = xt([]), i = xt(null), a = xt(null), s = xt(null), f = xt(null), p = ze(() => {
    const c = () => {
      f.current !== null && clearTimeout(f.current), f.current = null;
    }, v = () => {
      var C;
      f.current = null;
      const l = e.current, m = s.current, w = l.activeDrawRef.current;
      if (!l.holdToShape || !m || m.snapped || (w == null ? void 0 : w.id) !== m.shapeId || !w.points) return;
      g(), y();
      const S = Math.max(l.cameraRef.current.z, 0.1), h = Md(w.points, Cd / S);
      if (h) {
        if (m.snapped = !0, o.current = [], w.pressures && w.pressures.length > 0) {
          const Y = w.pressures.reduce((I, k) => I + k, 0) / w.pressures.length;
          w.pressures = h.points.map(() => Y);
        }
        w.points = h.points, b(), (C = l.onShapeRecognized) == null || C.call(l, h.kind);
      }
    }, u = (l, m) => {
      const w = s.current;
      !e.current.holdToShape || !w || w.snapped || w.anchor && Math.hypot(l - w.anchor.x, m - w.anchor.y) <= $d || (w.anchor = { x: l, y: m }, c(), f.current = setTimeout(v, Sd));
    }, b = () => {
      const l = e.current;
      yr(
        l.liveStrokeCanvasRef.current,
        l.pendingDrawsRef.current,
        l.activeDrawRef.current,
        l.cameraRef.current,
        window.devicePixelRatio || 1,
        o.current,
        l.fastPenInput
      );
    }, g = () => {
      i.current !== null && cancelAnimationFrame(i.current), i.current = null;
    }, y = () => {
      var h;
      const l = e.current, m = l.activeDrawRef.current, w = n.current.splice(0), S = r.current.splice(0);
      (m == null ? void 0 : m.id) === ((h = s.current) == null ? void 0 : h.shapeId) && (m != null && m.points) && Di(
        m.points,
        w,
        l.cameraRef.current.z,
        m.type === "draw" ? m.inkStyle : void 0,
        m.pressures,
        S
      );
    }, d = () => {
      a.current = null;
      const l = e.current, m = l.pendingDrawsRef.current.filter((w) => !l.queuedDrawIdsRef.current.has(w.id));
      if (m.length !== 0) {
        for (const w of m) l.queuedDrawIdsRef.current.add(w.id);
        l.commitDrawBatch(m);
      }
    };
    return {
      start(l, m) {
        g(), n.current = [], r.current = [], o.current = [], c(), s.current = { shapeId: l.id, pointerId: m.pointerId, raw: !1, anchor: null, snapped: !1 }, e.current.activeDrawRef.current = l, e.current.applyInteraction({ kind: "drawing", id: l.id, pointerId: m.pointerId }), Number.isFinite(m.clientX) && Number.isFinite(m.clientY) && u(m.clientX, m.clientY), b();
      },
      move(l) {
        const m = e.current, w = s.current, S = m.activeDrawRef.current;
        if (!(!w || w.pointerId !== l.pointerId || (S == null ? void 0 : S.id) !== w.shapeId || !S.points || m.interactionRef.current.kind !== "drawing")) {
          if (l.type === "pointerrawupdate") {
            if (So()) return;
            w.raw = !0;
          } else if (w.raw)
            return;
          if (!w.snapped) {
            if (l.shiftKey) {
              g(), n.current = [], r.current = [], o.current = [];
              const h = m.toPage(l.clientX, l.clientY);
              S.points = [S.points[0], [h.x, h.y]], S.pressures && (S.pressures = [S.pressures[0], S.pressures[S.pressures.length - 1]]), b();
              return;
            }
            o.current = [];
            for (const h of ho(l)) {
              const C = m.toPage(h.clientX, h.clientY);
              n.current.push([C.x, C.y]), r.current.push(h.pointerType === "pen" && h.pressure > 0 ? h.pressure : Number.NaN);
            }
            if (m.fastPenInput && l.pointerType === "pen" && typeof l.getPredictedEvents == "function") {
              let h = [];
              try {
                h = l.getPredictedEvents();
              } catch {
                h = [];
              }
              const C = [];
              for (const Y of h) {
                if (!Number.isFinite(Y.clientX) || !Number.isFinite(Y.clientY)) continue;
                if (Math.hypot(Y.clientX - l.clientX, Y.clientY - l.clientY) > 24) break;
                const I = m.toPage(Y.clientX, Y.clientY);
                if (C.push([I.x, I.y]), C.length >= 4) break;
              }
              o.current = C;
            }
            Number.isFinite(l.clientX) && Number.isFinite(l.clientY) && u(l.clientX, l.clientY), i.current === null && (i.current = requestAnimationFrame(() => {
              i.current = null, y(), b();
            }));
          }
        }
      },
      finish: (l, m = !1) => {
        const w = s.current;
        if (l && (w == null ? void 0 : w.pointerId) !== l.pointerId) return;
        const S = e.current;
        c(), g(), o.current = [], w != null && w.snapped && (n.current = []), w != null && w.snapped && (r.current = []), y();
        const h = S.activeDrawRef.current;
        if (w && (h == null ? void 0 : h.id) === w.shapeId && h.points) {
          if (!w.snapped && (l == null ? void 0 : l.type) === "pointerup" && Number.isFinite(l.clientX) && Number.isFinite(l.clientY)) {
            const C = S.toPage(l.clientX, l.clientY);
            Di(
              h.points,
              [[C.x, C.y]],
              S.cameraRef.current.z,
              h.type === "draw" ? h.inkStyle : void 0,
              h.pressures,
              [Number.NaN]
            );
          }
          S.pendingDrawsRef.current.push(md(h)), S.activeDrawRef.current = null, S.pointers.current.delete(w.pointerId), S.interactionRef.current.kind === "drawing" && S.applyInteraction({ kind: "none" }), b();
        }
        s.current = null, m ? (a.current !== null && cancelAnimationFrame(a.current), d()) : a.current === null && (a.current = requestAnimationFrame(d));
      },
      cancel() {
        var w;
        c(), g(), n.current = [], r.current = [], o.current = [];
        const l = e.current, m = s.current;
        m && ((w = l.activeDrawRef.current) == null ? void 0 : w.id) === m.shapeId && (l.activeDrawRef.current = null, l.pointers.current.delete(m.pointerId), l.interactionRef.current.kind === "drawing" && l.applyInteraction({ kind: "none" }), b()), s.current = null;
      }
    };
  }, []);
  return Wt(() => {
    const c = t.containerRef.current, v = (y) => {
      y.target === c && e.current.pointers.current.has(y.pointerId) && !(c != null && c.hasPointerCapture(y.pointerId)) && p.finish(y);
    }, u = () => {
      p.finish(void 0, !0);
      const y = e.current;
      y.interactionRef.current.kind === "pinch" && y.applyInteraction({ kind: "none" }), y.interactionRef.current.kind === "none" && y.pointers.current.clear();
    }, b = () => {
      document.visibilityState === "hidden" && u();
    }, g = (y) => {
      y.key === "Escape" && s.current && y.target instanceof Node && (c != null && c.contains(y.target)) && (y.preventDefault(), p.cancel());
    };
    return window.addEventListener("pointerrawupdate", p.move), window.addEventListener("blur", u), window.addEventListener("keydown", g), document.addEventListener("visibilitychange", b), c == null || c.addEventListener("lostpointercapture", v), () => {
      window.removeEventListener("pointerrawupdate", p.move), window.removeEventListener("blur", u), window.removeEventListener("keydown", g), document.removeEventListener("visibilitychange", b), c == null || c.removeEventListener("lostpointercapture", v), i.current !== null && cancelAnimationFrame(i.current), a.current !== null && cancelAnimationFrame(a.current), f.current !== null && clearTimeout(f.current), f.current = null, i.current = null, a.current = null, n.current = [], s.current = null;
    };
  }, [p, t.containerRef]), p;
}
function Xd({ containerRef: t, penModeRef: e, toolRef: n }) {
  Wt(() => {
    const r = t.current;
    if (!r) return;
    const o = r.ownerDocument, i = o.defaultView, a = /* @__PURE__ */ new Set(), s = (c) => {
      const v = Array.from(c.changedTouches), u = c.type !== "touchstart" && v.some((l) => a.has(l.identifier));
      if (c.type !== "touchstart")
        for (const l of v) a.delete(l.identifier);
      if (c.type === "touchcancel") return;
      const b = c.target instanceof Element ? c.target : null;
      if (b != null && b.closest("button, input, textarea, select, a, [data-canvas-inspector], [data-canvas-pen-palette]")) return;
      const g = n.current, y = g === "draw" || g === "highlighter" || g === "eraser", d = v.some((l) => l.touchType === "stylus"), x = c.type === "touchstart" && So() && g !== "note" && g !== "text" && !(b != null && b.closest('[contenteditable="true"]')) && v.some((l) => {
        const m = l.radiusX || 0;
        return l.clientX - m < 10 || l.clientX + m > ((i == null ? void 0 : i.innerWidth) ?? 1 / 0) - 10;
      });
      if (!(!u && !e.current && !y && !d && !x)) {
        if (c.type === "touchstart")
          for (const l of v)
            Number.isFinite(l.identifier) && a.add(l.identifier);
        c.cancelable && c.preventDefault();
      }
    }, f = (c) => {
      const v = c.target instanceof Node && r.contains(c.target), u = o.activeElement && r.contains(o.activeElement);
      (v || u) && c.cancelable && c.preventDefault();
    }, p = { passive: !1, capture: !0 };
    for (const c of ["touchstart", "touchend", "touchcancel"])
      r.addEventListener(c, s, p);
    for (const c of ["gesturestart", "gesturechange", "gestureend"])
      o.addEventListener(c, f, p);
    return () => {
      for (const c of ["touchstart", "touchend", "touchcancel"])
        r.removeEventListener(c, s, !0);
      for (const c of ["gesturestart", "gesturechange", "gestureend"])
        o.removeEventListener(c, f, !0);
    };
  }, [t, e, n]);
}
const Yd = {
  line: "직선",
  circle: "원",
  ellipse: "타원",
  triangle: "삼각형",
  rectangle: "사각형",
  polygon: "다각형"
};
function zd({
  containerRef: t,
  editorRef: e,
  pointers: n,
  interactionRef: r,
  editingIdRef: o,
  cameraRef: i,
  shapesRef: a,
  selectedRef: s,
  toolRef: f,
  keyboardSelectRef: p,
  penModeRef: c,
  activeColorRef: v,
  drawColorRef: u,
  drawCustomColorRef: b,
  drawStrokeWidth: g,
  drawInkStyle: y,
  eraserSettings: d,
  holdToShape: x = !1,
  fastPenInput: l = !1,
  objectSnapEnabled: m,
  camera: w,
  shapes: S,
  selected: h,
  isSpaceDown: C,
  textualTypes: Y,
  setCamera: I,
  setShapes: k,
  setEditingId: X,
  setEraserPos: $,
  setGuides: T,
  setAnnouncement: D,
  applyInteraction: F,
  selectNow: G,
  beginHistory: A,
  endHistory: vt,
  cancelHistory: z,
  commit: nt,
  onToolChange: st,
  expandToGroups: $t,
  toPage: dt,
  createId: kt,
  liveStrokeCanvasRef: yt,
  activeDrawRef: _,
  pendingDrawsRef: q,
  queuedDrawIdsRef: U,
  commitDrawBatch: Z,
  setIsPenMode: R
}) {
  Xd({ containerRef: t, penModeRef: c, toolRef: f });
  const K = Id({
    containerRef: t,
    pointers: n,
    interactionRef: r,
    cameraRef: i,
    toPage: dt,
    applyInteraction: F,
    liveStrokeCanvasRef: yt,
    activeDrawRef: _,
    pendingDrawsRef: q,
    queuedDrawIdsRef: U,
    commitDrawBatch: Z,
    holdToShape: x,
    fastPenInput: l,
    onShapeRecognized: (Xt) => D(`도형으로 바꿈: ${Yd[Xt]}`)
  }), ct = gd({
    drawing: K,
    containerRef: t,
    editorRef: e,
    pointers: n,
    interactionRef: r,
    editingIdRef: o,
    cameraRef: i,
    shapesRef: a,
    selectedRef: s,
    toolRef: f,
    keyboardSelectRef: p,
    penModeRef: c,
    activeColorRef: v,
    drawColorRef: u,
    drawCustomColorRef: b,
    drawStrokeWidth: g,
    drawInkStyle: y,
    eraserSettings: d,
    fastPenInput: l,
    camera: w,
    shapes: S,
    selected: h,
    isSpaceDown: C,
    textualTypes: Y,
    setShapes: k,
    setEditingId: X,
    applyInteraction: F,
    selectNow: G,
    beginHistory: A,
    cancelHistory: z,
    commit: nt,
    onToolChange: st,
    expandToGroups: $t,
    toPage: dt,
    createId: kt,
    liveStrokeCanvasRef: yt,
    activeDrawRef: _,
    pendingDrawsRef: q,
    setIsPenMode: R
  });
  return bd({
    objectSnapEnabled: m,
    drawing: K,
    containerRef: t,
    pointers: n,
    interactionRef: r,
    cameraRef: i,
    shapesRef: a,
    setCamera: I,
    setShapes: k,
    setEditingId: X,
    setEraserPos: $,
    setGuides: T,
    setAnnouncement: D,
    applyInteraction: F,
    selectNow: G,
    endHistory: vt,
    commit: nt,
    onToolChange: st,
    expandToGroups: $t,
    toPage: dt,
    createId: kt
  }), ct;
}
function Nd(t) {
  ld(t);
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
  return ud({ ...t, keyboardSelectRef: e, toolRef: n }), zd({ ...t, keyboardSelectRef: e });
}
function Pd({
  isDarkMode: t,
  tool: e,
  isSpaceDown: n,
  interaction: r,
  zoom: o
}) {
  const i = n || r.kind === "pan" ? "grabbing" : e === "hand" ? "grab" : e === "draw" || e === "lasso" ? "crosshair" : e === "eraser" ? "cell" : e === "select" ? "default" : "crosshair", a = t ? ut.gridDark : ut.gridLight, s = 40 * o;
  return { cursor: i, gridColor: a, gridSize: s, strokeColorOf: (p) => p.strokeColor ? Yn(p) : p.color ? Et[p.color].border : t ? "var(--canvas-slate-200)" : ut.ink };
}
const nn = { width: 180, height: 120 };
function Ed({ shapes: t, camera: e, isDarkMode: n, viewSize: r, onCenter: o }) {
  const i = xt(null), a = xt(!1), s = (l) => {
    const m = Tt(l);
    return { x: m.minX, y: m.minY, width: m.maxX - m.minX, height: m.maxY - m.minY };
  }, f = t.length > 0 ? t.map(s).reduce((l, m) => ({
    x: Math.min(l.x, m.x),
    y: Math.min(l.y, m.y),
    width: Math.max(l.x + l.width, m.x + m.width) - Math.min(l.x, m.x),
    height: Math.max(l.y + l.height, m.y + m.height) - Math.min(l.y, m.y)
  })) : { x: 0, y: 0, width: 0, height: 0 }, p = {
    x: e.x,
    y: e.y,
    width: r.width / e.z,
    height: r.height / e.z
  }, c = Ic(f, p, nn), v = `translate(${c.origin.x} ${c.origin.y}) scale(${c.scale}) translate(${-c.world.x} ${-c.world.y})`, u = (l) => {
    const m = i.current;
    if (!m) return null;
    const w = m.getBoundingClientRect(), S = w.width > 0 ? nn.width / w.width : 1, h = w.height > 0 ? nn.height / w.height : 1;
    return c.toWorld({
      x: (l.clientX - w.left) * S,
      y: (l.clientY - w.top) * h
    });
  }, b = (l) => {
    l.stopPropagation(), l.preventDefault(), a.current = !0;
    try {
      l.currentTarget.setPointerCapture(l.pointerId);
    } catch {
    }
    const m = u(l);
    m && o(m);
  }, g = (l) => {
    if (!a.current) return;
    l.stopPropagation();
    const m = u(l);
    m && o(m);
  }, y = (l) => {
    l.stopPropagation(), a.current = !1;
  }, d = c.toMinimap(p);
  return /* @__PURE__ */ M(
    "div",
    {
      ref: i,
      "data-canvas-minimap": "true",
      role: "presentation",
      className: `absolute z-30 border rounded-lg overflow-hidden shadow-md cursor-crosshair ${n ? "bg-slate-900/90 border-slate-700" : "bg-white/90 border-slate-300"}`,
      style: { right: 12, bottom: 12, width: nn.width, height: nn.height },
      onPointerDown: b,
      onPointerMove: g,
      onPointerUp: y,
      onClick: (l) => l.stopPropagation(),
      children: /* @__PURE__ */ B("svg", { width: nn.width, height: nn.height, className: "block", children: [
        t.map((l) => {
          const m = s(l), w = c.toMinimap(m), S = l.color ? Et[l.color] : void 0;
          if (l.type === "draw") {
            const C = yo(l), Y = Yn(l);
            return /* @__PURE__ */ M(
              "path",
              {
                "data-canvas-minimap-shape": l.id,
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
              l.id
            );
          }
          const h = (S == null ? void 0 : S.bg) ?? ut.marqueeFill;
          return /* @__PURE__ */ M(
            "rect",
            {
              "data-canvas-minimap-shape": l.id,
              x: w.x,
              y: w.y,
              width: Math.max(1.5, w.width),
              height: Math.max(1.5, w.height),
              fill: h,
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
            x: d.x,
            y: d.y,
            width: Math.max(2, d.width),
            height: Math.max(2, d.height),
            fill: "none",
            stroke: ut.blue,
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
function Td() {
  const t = fe * 2 + be * 3 + cn * 2, e = He + 64;
  return [
    he("frame", "회의록", 0, 0, t, e + be + fe),
    { id: "title", type: "text", x: fe, y: He, w: t - fe * 2, h: 44, text: "회의 제목 · 날짜 · 참석자" },
    Be("agenda", "안건", fe, e, "yellow"),
    Be("decisions", "결정", fe + be + cn, e, "green"),
    Be("actions", "할 일", fe + (be + cn) * 2, e, "blue")
  ];
}
function Ld() {
  const t = ["월", "화", "수", "목", "금", "토", "일"], o = fe * 2 + 160 * t.length + 16 * (t.length - 1), i = He + 48 + 12 + 160 + fe, a = [he("frame", "주간 계획", 0, 0, o, i)];
  return t.forEach((s, f) => {
    const p = fe + f * 176;
    a.push({ id: `day-${f}`, type: "rect", x: p, y: He, w: 160, h: 48, color: f >= 5 ? "pink" : "grey", text: s }), a.push(Be(`plan-${f}`, "", p, He + 48 + 12, "yellow", 160));
  }), a;
}
function Dd() {
  const t = be + fe * 2 + 80, e = He + (be + cn) * 2 + fe + 40, n = 40, r = (t - be) / 2;
  return [
    he("todo", "할 일", 0, 0, t, e),
    he("doing", "진행 중", t + n, 0, t, e),
    he("done", "완료", (t + n) * 2, 0, t, e),
    Be("todo-1", "예: 자료 조사", r, He, "yellow"),
    Be("todo-2", "예: 초안 쓰기", r, He + be + cn, "yellow")
  ];
}
function Fd() {
  return [
    he("strengths", "강점 (S)", 0, 0, 400, 320, "green"),
    he("weaknesses", "약점 (W)", 424, 0, 400, 320, "red"),
    he("opportunities", "기회 (O)", 0, 344, 400, 320, "blue"),
    he("threats", "위협 (T)", 424, 344, 400, 320, "peach")
  ];
}
function Ad() {
  return [
    he("keep", "Keep · 계속할 것", 0, 0, 360, 480, "green"),
    he("problem", "Problem · 문제", 392, 0, 360, 480, "red"),
    he("try", "Try · 시도할 것", 392 * 2, 0, 360, 480, "blue")
  ];
}
function Od() {
  const i = [
    ["idea-1", 320, -130],
    ["idea-2", 320, 130],
    ["idea-3", -320, -130],
    ["idea-4", -320, 130]
  ], a = [
    { id: "topic", type: "rect", x: -200 / 2, y: -80 / 2, w: 200, h: 80, color: "purple", text: "주제" }
  ];
  return i.forEach(([s, f, p], c) => {
    a.push(Be(s, `생각 ${c + 1}`, f - 140 / 2, p - 140 / 2, "yellow", 140)), a.push($r("topic", s, `link-${c + 1}`));
  }), a;
}
const Gd = [
  { id: "meeting", name: "회의록", description: "안건 · 결정 · 할 일 메모가 있는 회의 기록판", build: Td },
  { id: "weekly", name: "주간 계획", description: "월요일부터 일요일까지 요일별 칸", build: Ld },
  { id: "kanban", name: "칸반", description: "할 일 · 진행 중 · 완료 세 칸", build: Dd },
  { id: "swot", name: "SWOT", description: "강점 · 약점 · 기회 · 위협 2×2", build: Fd },
  { id: "kpt", name: "회고 (KPT)", description: "Keep · Problem · Try 세 칸", build: Ad },
  { id: "mindmap", name: "마인드맵", description: "가운데 주제와 생각 네 개", build: Od }
], _d = 50, Oi = 5;
function Vd(t, e = "yellow") {
  return t.replace(/\r\n?/g, `
`).split(`
`).map((r) => r.trim()).filter((r) => r.length > 0).slice(0, _d).map((r, o) => Be(
    `line-${o}`,
    r,
    o % Oi * (be + cn),
    Math.floor(o / Oi) * (be + cn),
    e
  ));
}
const ar = { minRows: 1, maxRows: 20, minCols: 1, maxCols: 10 }, _i = 160, Wi = 48;
function Ki(t, e, n) {
  return Number.isNaN(t) ? e : Math.min(n, Math.max(e, Math.round(t)));
}
function qd(t, e) {
  const n = Ki(t, ar.minRows, ar.maxRows), r = Ki(e, ar.minCols, ar.maxCols), o = [];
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
function Qr(t, e, n) {
  return t.map((r) => e.has(r.id) && r.type === "draw" && !r.locked ? { ...r, ...n } : r);
}
function Wd(t, e) {
  const n = Math.min(...t.map((s) => s.x)), r = Math.min(...t.map((s) => s.y)), o = Math.max(...t.map((s) => s.x + s.w)), i = Math.max(...t.map((s) => s.y + s.h)), a = Math.max(1, e.split(`
`).length);
  return { x: n, y: r, w: Math.max(120, o - n), h: Math.max(44, Math.min(i - r, a * 40)) };
}
function sr(t = "s") {
  return `${t}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}
const Zd = As(function({
  boardIdentity: e = "standalone",
  isDarkMode: n,
  tool: r,
  activeColor: o,
  defaultActiveColor: i,
  onActiveColorChange: a,
  drawStrokeWidth: s,
  onDrawStrokeWidthChange: f,
  onToolChange: p,
  onDirty: c,
  onZoomChange: v,
  onSelectionChange: u,
  shapes: b,
  onShapesChange: g,
  peerCursors: y,
  onLocalCursor: d,
  renderDiagram: x,
  onRecognizeHandwriting: l,
  onSaveSelectionImage: m,
  onPresentationChange: w,
  drawInkStyle: S,
  onDrawInkStyleChange: h,
  objectSnapEnabled: C,
  onObjectSnapEnabledChange: Y,
  showGrid: I,
  onShowGridChange: k,
  showMinimap: X,
  onShowMinimapChange: $,
  fastPenInput: T,
  onFastPenInputChange: D,
  currentUserName: F
}, G) {
  var Ho, Bo, jo, Ro, Uo;
  const {
    drawInkStyle: A,
    objectSnapEnabled: vt,
    showGrid: z,
    minimapEnabled: nt,
    eraserSettings: st,
    holdToShape: $t,
    fastPenInput: dt,
    selectInkStyle: kt,
    selectObjectSnap: yt,
    selectMinimap: _,
    selectEraserSettings: q,
    selectHoldToShape: U,
    selectFastPenInput: Z
  } = Xu({
    drawInkStyle: S,
    onDrawInkStyleChange: h,
    objectSnapEnabled: C,
    onObjectSnapEnabledChange: Y,
    showGrid: I,
    onShowGridChange: k,
    showMinimap: X,
    onShowMinimapChange: $,
    fastPenInput: T,
    onFastPenInputChange: D
  }), {
    containerRef: R,
    editorRef: K,
    setLocalShapes: ct,
    controlled: Xt,
    shapes: St,
    setShapes: E,
    camera: O,
    setCamera: Q,
    cameraRef: W,
    selected: bt,
    selectedRef: lt,
    editingId: Ct,
    setEditingId: Yt,
    editingIdRef: L,
    interaction: V,
    interactionRef: at,
    applyInteraction: wt,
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
    commit: mt,
    deleteSelection: ee,
    beginHistory: Me,
    endHistory: Le,
    cancelHistory: Ue,
    toPage: Rn,
    viewportCentre: tt,
    expandToGroups: ft,
    toolRef: pt,
    shapesRef: et,
    liveStrokeCanvasRef: jt,
    activeDrawRef: ne,
    pendingDrawsRef: ye,
    queuedDrawIdsRef: Ge,
    commitDrawBatch: Nn,
    applyRemoteChanges: Un
  } = Du({
    boardIdentity: e,
    tool: r,
    activeColor: o,
    defaultActiveColor: i,
    onActiveColorChange: a,
    controlledShapes: b,
    onShapesChange: g,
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
  const Pn = ot.useRef(null), [En, Se] = ot.useState(null);
  ot.useEffect(() => {
    r !== "draw" && r !== "highlighter" && r !== "eraser" && r !== "lasso" && Se(null);
  }, [r]);
  const [hn, Nt] = ot.useState(!1), [Rt, mn] = ot.useState(""), [pn, Ir] = ot.useState(-1), Co = ot.useRef(null), Tn = ot.useMemo(() => Qu(St, Rt), [St, Rt]);
  ot.useEffect(() => {
    var P;
    hn && ((P = Co.current) == null || P.focus());
  }, [hn]);
  const De = () => {
    var J;
    const P = (J = R.current) == null ? void 0 : J.getBoundingClientRect();
    return { width: (P == null ? void 0 : P.width) ?? 0, height: (P == null ? void 0 : P.height) ?? 0 };
  }, Io = ot.useCallback((P, J) => {
    if (J.length === 0) return;
    const H = (P % J.length + J.length) % J.length;
    Ir(H);
    const ht = J[H];
    it(/* @__PURE__ */ new Set([ht]));
    const Mt = et.current.find((Fn) => Fn.id === ht);
    if (!Mt) return;
    const { width: Lt, height: _t } = De();
    if (Lt <= 0 || _t <= 0) return;
    const zt = Tt(Mt), Kt = Math.min(
      1,
      W.current.z,
      Math.max(Oe, Math.min(Lt / (zt.maxX - zt.minX + 160), _t / (zt.maxY - zt.minY + 160)))
    );
    Q(Gr(
      { x: (zt.minX + zt.maxX) / 2, y: (zt.minY + zt.maxY) / 2 },
      Lt,
      _t,
      Kt
    )), j(`${ht}로 이동`);
  }, [W, it, j, Q, et]), Qa = ot.useCallback((P) => {
    Io(pn + P, Tn);
  }, [pn, Tn, Io]), Xo = ot.useCallback(() => {
    var P;
    Nt(!1), (P = R.current) == null || P.focus();
  }, [R]), Xr = ot.useCallback(() => {
    const P = Mn(et.current), { width: J, height: H } = De();
    !P || J <= 0 || H <= 0 || Q(Sn(P, J, H, Oe, Ce));
  }, [Q, et]), Yr = ot.useCallback(() => {
    const P = lt.current, J = Mn(et.current.filter((Mt) => P.has(Mt.id))), { width: H, height: ht } = De();
    !J || H <= 0 || ht <= 0 || Q(Sn(J, H, ht, Oe, Ce));
  }, [lt, Q, et]), zr = ot.useCallback(() => {
    const { width: P, height: J } = De(), H = W.current, ht = H.x + P / 2 / H.z, Mt = H.y + J / 2 / H.z;
    Q({ x: ht - P / 2 / Ce, y: Mt - J / 2 / Ce, z: Ce });
  }, [W, Q]), ts = ot.useCallback((P) => {
    const J = lt.current, H = et.current, { width: ht, height: Mt } = De();
    if (H.length === 0 || ht <= 0 || Mt <= 0) return;
    const Lt = Sn(Mn(H), ht, Mt, Oe, Ce).z, _t = Mn(H.filter((Fn) => J.has(Fn.id))), zt = _t ? Sn(_t, ht, Mt, Oe, Ce).z : null, Kt = Xc(W.current.z, Lt, zt, P);
    Kt && (Kt === "all" ? Xr() : Kt === "selection" ? Yr() : zr());
  }, [W, Xr, Yr, lt, et, zr]), es = ot.useCallback((P) => {
    const J = et.current.find((Lt) => Lt.id === P), { width: H, height: ht } = De();
    if (!J || H <= 0 || ht <= 0) return;
    const Mt = Tt(J);
    Ju(Mt, W.current, H, ht) || Q(Gr(
      { x: (Mt.minX + Mt.maxX) / 2, y: (Mt.minY + Mt.maxY) / 2 },
      H,
      ht,
      W.current.z
    ));
  }, [W, Q, et]), ns = ot.useCallback((P) => {
    const { width: J, height: H } = De();
    J <= 0 || H <= 0 || Q(Gr(P, J, H, W.current.z));
  }, [W, Q]), Yo = ot.useRef(void 0);
  Yo.current = {
    openFind: () => {
      Ir(-1), Nt(!0);
    },
    fitAll: Xr,
    fitSelection: Yr,
    zoomMax: zr,
    smartZoom: ts,
    revealShape: es
  };
  const [qt, zo] = ot.useState(!1), [Gn, No] = ot.useState(0), Pe = ot.useRef(!1), xn = ot.useRef(0), Ze = ot.useRef(null), ie = ot.useRef({
    frames: [],
    restoreCamera: { x: -400, y: -300, z: 1 }
  }), $e = ot.useRef(w);
  $e.current = w;
  const Po = 72, gn = ot.useCallback((P) => {
    var ht;
    const J = et.current.find((Mt) => Mt.id === P), H = (ht = R.current) == null ? void 0 : ht.getBoundingClientRect();
    !J || !H || H.width <= 0 || H.height <= Po || Q(Ua(Tt(J), H.width, H.height - Po, Oe, Ce, 24));
  }, [R, Q, et]), Je = ot.useCallback((P) => {
    const J = ie.current.frames;
    if (J.length === 0) return;
    const H = Math.max(0, Math.min(J.length - 1, P));
    xn.current = H, No(H), gn(J[H].id), j(`${H + 1} / ${J.length} ${J[H].name}`.trim());
  }, [gn, j]), vn = ot.useCallback((P) => {
    Je(xn.current + P);
  }, [Je]), rs = ot.useCallback((P) => {
    var ht, Mt;
    const J = fo(et.current);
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
    ie.current.frames = J, ie.current.restoreCamera = { ...W.current }, it(/* @__PURE__ */ new Set()), Yt(null), Nt(!1), Pe.current = !0, zo(!0), (ht = $e.current) == null || ht.call($e, !0), Je(H), (Mt = R.current) == null || Mt.focus();
  }, [W, R, Je, it, j, Yt, et]), Ln = ot.useCallback(() => {
    var P, J;
    Pe.current && (Ze.current = null, Pe.current = !1, zo(!1), Q(ie.current.restoreCamera), (P = $e.current) == null || P.call($e, !1), j("발표를 끝냈습니다"), (J = R.current) == null || J.focus());
  }, [R, j, Q]);
  ot.useEffect(() => {
    var Mt;
    if (!Pe.current) return;
    const P = fo(St);
    if (P.length === 0) {
      Ln();
      return;
    }
    const J = (Mt = ie.current.frames[xn.current]) == null ? void 0 : Mt.id;
    ie.current.frames = P;
    const H = P.findIndex((Lt) => Lt.id === J), ht = H >= 0 ? H : Math.min(xn.current, P.length - 1);
    xn.current = ht, No(ht), gn(P[ht].id);
  }, [gn, St, Ln]), ot.useEffect(() => () => {
    var P;
    Pe.current && (Pe.current = !1, (P = $e.current) == null || P.call($e, !1));
  }, []);
  const os = ot.useCallback(() => Pe.current, []), Eo = ot.useRef(void 0);
  Eo.current = {
    next: () => vn(1),
    previous: () => vn(-1),
    first: () => Je(0),
    last: () => Je(ie.current.frames.length - 1),
    end: Ln
  }, ot.useEffect(() => {
    if (!qt) return;
    const P = () => {
      const ht = ie.current.frames[xn.current];
      ht && gn(ht.id);
    }, J = R.current, H = typeof ResizeObserver < "u" && J ? new ResizeObserver(P) : null;
    return H && J && H.observe(J), window.addEventListener("resize", P), document.addEventListener("fullscreenchange", P), () => {
      H == null || H.disconnect(), window.removeEventListener("resize", P), document.removeEventListener("fullscreenchange", P);
    };
  }, [R, gn, qt]);
  const Vn = ot.useRef(/* @__PURE__ */ new Set()), is = ot.useCallback((P) => {
    if (P.pointerType === "touch") {
      if (Vn.current.add(P.pointerId), Vn.current.size > 1) {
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
    Vn.current.delete(P.pointerId);
    const J = Ze.current;
    if (!J || J.pointerId !== P.pointerId) return;
    Ze.current = null;
    const H = P.clientX - J.startX, ht = P.clientY - J.startY;
    Math.abs(H) > 60 && Math.abs(H) > Math.abs(ht) && vn(H < 0 ? 1 : -1);
  }, [vn]), ss = ot.useCallback((P) => {
    var J;
    Vn.current.delete(P.pointerId), ((J = Ze.current) == null ? void 0 : J.pointerId) === P.pointerId && (Ze.current = null);
  }, []);
  me(() => {
    const P = jt.current, J = R.current;
    if (!P || !J) return;
    const H = () => {
      const Mt = pd(P, J.clientWidth, J.clientHeight, window.devicePixelRatio || 1), Lt = new Set(St.map((_t) => _t.id));
      ye.current = ye.current.filter((_t) => !Lt.has(_t.id));
      for (const _t of Lt) Ge.current.delete(_t);
      yr(P, ye.current, ne.current, W.current, Mt, null, dt);
    };
    if (H(), typeof ResizeObserver > "u")
      return window.addEventListener("resize", H), () => window.removeEventListener("resize", H);
    const ht = new ResizeObserver(H);
    return ht.observe(J), window.addEventListener("resize", H), () => {
      ht.disconnect(), window.removeEventListener("resize", H);
    };
  }, [ne, O, W, R, jt, ye, Ge, St, dt]);
  const Nr = rd({
    containerRef: R,
    shapesRef: et,
    clipboardRef: Pn,
    selectedRef: lt,
    commit: mt,
    deleteSelection: ee,
    selectNow: it,
    setAnnouncement: j,
    createId: sr,
    viewportCentre: tt
  }), {
    inspectorSelection: qn,
    inspectorShape: Dn,
    hoveredShapeId: cs,
    onContainerPointerMove: ls,
    onContainerPointerLeave: us
  } = Fu({
    containerRef: R,
    camera: O,
    interactionRef: at,
    toolRef: pt,
    pointers: ve,
    shapesRef: et,
    setCamera: Q,
    minZoom: Oe,
    maxZoom: Ce,
    shapes: St,
    selected: bt,
    editingId: Ct,
    textualTypes: Hi,
    onZoomChange: v,
    onSelectionChange: u,
    onLocalCursor: d,
    toPage: Rn
  }), [To, Pr] = ot.useState(!1);
  ot.useEffect(() => {
    Dn || Pr(!1);
  }, [Dn]);
  const Er = ot.useCallback((P) => {
    const J = new Set(lt.current);
    J.size !== 0 && mt((H) => Bi(H, J, P));
  }, [mt, lt]), ds = ot.useCallback((P) => {
    dn(P), Er(P);
  }, [Er]), fs = ot.useCallback((P) => {
    ge(P);
    const J = new Set(
      et.current.filter((H) => H.type === "draw" && lt.current.has(H.id)).map((H) => H.id)
    );
    J.size > 0 && mt((H) => Qr(H, J, { color: P, strokeColor: void 0 }));
  }, [mt, lt, ge, et]), hs = ot.useCallback((P) => {
    Te(P);
    const J = new Set(
      et.current.filter((H) => H.type === "draw" && lt.current.has(H.id)).map((H) => H.id)
    );
    J.size > 0 && mt((H) => Qr(H, J, { strokeColor: P }));
  }, [mt, lt, Te, et]), [Tr, Lo] = ot.useState(!1), ms = ot.useCallback(async () => {
    if (!l || Tr) return;
    const P = new Set(et.current.filter((H) => H.type === "draw" && !H.locked && lt.current.has(H.id)).map((H) => H.id));
    if (P.size === 0) return;
    const J = et.current.filter((H) => P.has(H.id));
    Lo(!0), j("손글씨 인식 중…");
    try {
      const H = await _n(() => fr(et.current, P, !1));
      if (!H) {
        j("손글씨 이미지를 만들지 못했습니다");
        return;
      }
      const ht = (await l(H)).trim();
      if (!ht) {
        j("인식된 글자가 없습니다");
        return;
      }
      const Mt = { id: sr(), type: "text", ...Wd(J, ht), text: ht };
      mt((Lt) => [...Lt.filter((_t) => !P.has(_t.id)), Mt]), it(/* @__PURE__ */ new Set([Mt.id])), j("글자로 변환됨");
    } catch {
      j("손글씨를 인식하지 못했습니다");
    } finally {
      Lo(!1);
    }
  }, [mt, l, Tr, it, lt, j, et]), [Lr, Do] = ot.useState(!1), ps = ot.useCallback(async () => {
    if (!m || Lr) return;
    const P = new Set(lt.current);
    if (P.size !== 0) {
      Do(!0), j("이미지 만드는 중…");
      try {
        const J = await _n(() => fr(et.current, P, !1));
        if (!J) {
          j("이미지를 만들지 못했습니다");
          return;
        }
        await m(J), j("이미지로 저장했습니다");
      } catch {
        j("이미지를 저장하지 못했습니다");
      } finally {
        Do(!1);
      }
    }
  }, [m, Lr, lt, j, et]), xs = typeof navigator < "u" && typeof ((Ho = navigator.clipboard) == null ? void 0 : Ho.write) == "function" && typeof ClipboardItem < "u", gs = ot.useCallback(() => {
    const P = new Set(lt.current);
    if (P.size === 0) return;
    const J = _n(() => fr(et.current, P, !1)).then((H) => {
      if (!H) throw new Error("No image");
      return H;
    });
    j("이미지 복사 중…"), navigator.clipboard.write([new ClipboardItem({ "image/png": J })]).then(() => j("이미지를 클립보드에 복사했습니다")).catch(() => j("이미지를 복사하지 못했습니다"));
  }, [lt, j, et]), Zn = ot.useCallback((P, J) => {
    const H = lt.current;
    if (H.size !== 1) return !1;
    const ht = [...H][0], Mt = et.current.find((zt) => zt.id === ht);
    if (!Mt || Mt.locked || !Sr(Mt.type)) return !1;
    const Lt = P(et.current, Mt, sr);
    return mt((zt) => [...zt, ...Lt.additions]), it(/* @__PURE__ */ new Set([Lt.nodeId])), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (zt) => {
      zt();
    })(() => Yt(Lt.nodeId)), j(J), !0;
  }, [mt, it, lt, j, Yt, et]), Fo = ot.useCallback(() => Zn(mu, "하위 가지 추가됨"), [Zn]), Ao = ot.useCallback(() => Zn(pu, "같은 단계 추가됨"), [Zn]), {
    onPointerDown: vs,
    onResizeHandleDown: ys,
    onRotateHandleDown: bs,
    onSelectionRotateHandleDown: ws,
    onConnectHandleDown: ks,
    onBendHandleDown: Ms,
    onOrthogonalSegmentHandleDown: Ss,
    onArrowEndpointDown: $s
  } = Nd({
    ref: G,
    containerRef: R,
    viewActionsRef: Yo,
    editorRef: K,
    pointers: ve,
    interactionRef: at,
    cameraRef: W,
    shapesRef: et,
    toolRef: pt,
    penModeRef: At,
    activeColorRef: Gt,
    drawColorRef: je,
    drawCustomColorRef: ke,
    setDrawColor: ge,
    setActiveColor: te,
    drawStrokeWidth: de,
    drawInkStyle: A,
    eraserSettings: st,
    holdToShape: $t,
    fastPenInput: dt,
    objectSnapEnabled: vt,
    setSelectedStrokeWidth: Er,
    camera: O,
    shapes: St,
    selected: bt,
    isSpaceDown: Ot,
    setCamera: Q,
    setShapes: E,
    setEditingId: Yt,
    setEraserPos: Bt,
    setGuides: oe,
    setAnnouncement: j,
    applyInteraction: wt,
    selectNow: it,
    selectionActions: Nr,
    past: fn,
    future: N,
    beginHistory: Me,
    endHistory: Le,
    cancelHistory: Ue,
    commit: mt,
    deleteSelection: ee,
    onDirty: c,
    onToolChange: p,
    controlled: Xt,
    isDarkMode: n,
    minZoom: Oe,
    maxZoom: Ce,
    textualTypes: Hi,
    selectedRef: lt,
    editingIdRef: L,
    setIsSpaceDown: Ft,
    viewportCentre: tt,
    setLocalShapes: ct,
    expandToGroups: ft,
    toPage: Rn,
    createId: sr,
    addMindMapChild: Fo,
    addMindMapSibling: Ao,
    setPenPanel: Se,
    liveStrokeCanvasRef: jt,
    activeDrawRef: ne,
    pendingDrawsRef: ye,
    queuedDrawIdsRef: Ge,
    commitDrawBatch: Nn,
    setIsPenMode: ue,
    presentingRef: Pe,
    presentationActionsRef: Eo,
    startPresentation: rs,
    stopPresentation: Ln,
    isPresenting: os,
    applyRemoteChanges: Un
  }), { cursor: Cs, gridColor: Is, gridSize: Oo, strokeColorOf: Xs } = Pd({
    isDarkMode: n,
    tool: r === "highlighter" ? "draw" : r,
    isSpaceDown: Ot,
    interaction: V,
    zoom: O.z
  }), Dr = (P) => {
    const J = lt.current, H = L.current, ht = new Set(J);
    if (H && ht.add(H), ht.size === 0) return;
    const Mt = "strokeWidth" in P, Lt = Object.keys(P).every((zt) => zt === "color" || zt === "fillColor" || zt === "strokeColor" || zt === "strokeWidth");
    if (qn.length > 0 && qn.every((zt) => zt.type === "draw") && Lt) {
      const zt = "color" in P ? P.color : void 0, Kt = "strokeWidth" in P ? P.strokeWidth : void 0;
      mt((Fn) => Qr(Fn, ht, {
        ...zt !== void 0 ? { color: zt } : {},
        ...Kt !== void 0 ? { strokeWidth: Kt } : {},
        // An explicit `strokeColor: undefined` clears the wheel colour.
        ..."strokeColor" in P ? { strokeColor: P.strokeColor } : {}
      }));
      return;
    }
    if (Mt) {
      const zt = P.strokeWidth;
      if (zt !== void 0 && Object.keys(P).length === 1) {
        mt((Kt) => Bi(Kt, ht, zt));
        return;
      }
    }
    mt((zt) => zt.map((Kt) => {
      if (!ht.has(Kt.id) || Kt.locked) return Kt;
      if (!Mt) return { ...Kt, ...P };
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
  } = Cu({
    editorRef: K,
    editingId: Ct,
    setShapes: E,
    setAnnouncement: j,
    onDirty: c,
    patchSelected: Dr
  }), { renderEditor: Ts, renderShapeBody: Ls } = Su({
    camera: O,
    editingId: Ct,
    isDarkMode: n,
    editorRef: K,
    commitEditorHtml: Ys,
    onEditorKeyDown: Ps,
    setShapes: E,
    onDirty: c,
    renderDiagram: x
  }), _o = V.kind === "marquee" ? V : null, Wo = V.kind === "lasso" ? V : null, Ds = ot.useCallback(() => {
    var P;
    ve.current.clear(), ne.current = null, wt({ kind: "none" }), yr(
      jt.current,
      ye.current,
      null,
      W.current,
      window.devicePixelRatio || 1,
      null,
      dt
    ), ue(!1), p("select"), (P = R.current) == null || P.focus();
  }, [
    ne,
    wt,
    W,
    R,
    dt,
    jt,
    p,
    ye,
    ve,
    ue
  ]), { shapeById: Ko, visiblePaintOrder: Fr } = $u({
    containerRef: R,
    shapesRef: et,
    shapes: St,
    camera: O,
    selected: bt,
    editingId: Ct,
    boardIdentity: e
  });
  return /* @__PURE__ */ B(
    "div",
    {
      ref: R,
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
      "data-canvas-camera-x": O.x,
      "data-canvas-camera-y": O.y,
      "data-canvas-camera-z": O.z,
      "aria-label": "무한 캔버스. Tab으로 개체 이동, Enter로 편집, 방향키로 위치 조정.",
      tabIndex: 0,
      className: "invoicex-canvas absolute inset-0 overflow-hidden touch-none select-none focus:outline-none",
      style: {
        userSelect: "none",
        WebkitUserSelect: "none",
        WebkitTouchCallout: "none",
        cursor: Cs,
        background: n ? ut.canvasDark : ut.canvasLight,
        backgroundImage: z ? `radial-gradient(${Is} 1px, transparent 1px)` : "none",
        backgroundSize: `${Oo}px ${Oo}px`,
        backgroundPosition: `${-O.x * O.z}px ${-O.y * O.z}px`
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
            Ml,
            {
              visiblePaintOrder: Fr,
              selected: bt,
              shapeById: Ko,
              allShapes: et.current,
              camera: O,
              interaction: V,
              eraserPos: Pt,
              eraserRadius: wo[st.size],
              guides: vt ? xe : [],
              marquee: _o,
              lasso: Wo,
              strokeColorOf: Xs
            }
          ),
          /* @__PURE__ */ M("canvas", { style: { zIndex: Fr.length + 1 }, ref: jt, "aria-hidden": "true", "data-canvas-live-strokes": "true", className: "absolute inset-0 w-full h-full pointer-events-none" }, dt ? "desync" : "sync"),
          /* @__PURE__ */ M(
            jl,
            {
              visiblePaintOrder: Fr,
              selected: bt,
              editingId: Ct,
              camera: O,
              shapeById: Ko,
              allShapes: et.current,
              peerCursors: y,
              hoveredShapeId: cs,
              selectingArea: !!(_o || Wo),
              dotsEnabled: r === "select" && V.kind === "none",
              isDarkMode: n,
              renderEditor: Ts,
              renderShapeBody: Ls,
              setEditingId: Yt,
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
        !qt && Dn && (To || !!Ct) && (r === "select" || r === "lasso") && /* @__PURE__ */ M(
          eu,
          {
            shape: Dn,
            selection: qn,
            selectionActions: Nr,
            shapes: St,
            camera: O,
            canvasSize: { width: ((Bo = R.current) == null ? void 0 : Bo.clientWidth) ?? 380, height: ((jo = R.current) == null ? void 0 : jo.clientHeight) ?? 190 },
            isDarkMode: n,
            editing: !!Ct,
            showPalette: rt,
            installedFontFamilies: Re,
            setShowPalette: It,
            setActiveColor: te,
            patchSelected: Dr,
            applyFormat: zs,
            applyList: Ns,
            applyCustomFontFamily: Es,
            onClose: () => Pr(!1)
          }
        ),
        !qt && Dn && !To && !Ct && V.kind === "none" && (r === "select" || r === "lasso") && /* @__PURE__ */ M(
          wu,
          {
            selection: qn,
            selectionActions: Nr,
            onConvertInk: l ? ms : void 0,
            convertingInk: Tr,
            onSaveImage: m ? ps : void 0,
            savingImage: Lr,
            onCopyImage: xs ? gs : void 0,
            addMindMapChild: Fo,
            addMindMapSibling: Ao,
            currentUserName: F,
            camera: O,
            canvasSize: { width: ((Ro = R.current) == null ? void 0 : Ro.clientWidth) ?? 380, height: ((Uo = R.current) == null ? void 0 : Uo.clientHeight) ?? 190 },
            isDarkMode: n,
            setActiveColor: te,
            patchSelected: Dr,
            onOpenInspector: () => Pr(!0)
          }
        ),
        !qt && le && /* @__PURE__ */ M(ku, { isDarkMode: n, onExit: Ds }),
        !qt && /* @__PURE__ */ M(
          cu,
          {
            tool: r,
            activeColor: Vt,
            customColor: un,
            onSelectCustomColor: hs,
            drawStrokeWidth: de,
            drawInkStyle: A,
            objectSnapEnabled: vt,
            onSelectInkStyle: kt,
            onSelectObjectSnap: yt,
            openPanel: En,
            onOpenPanelChange: Se,
            isDarkMode: n,
            onSelectColor: fs,
            onSelectStrokeWidth: ds,
            onSelectTool: p,
            eraserSettings: st,
            onSelectEraserSettings: q,
            holdToShape: $t,
            onSelectHoldToShape: U,
            fastPenInput: dt,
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
                  ref: Co,
                  "data-canvas-find-input": "true",
                  type: "text",
                  value: Rt,
                  onChange: (P) => {
                    mn(P.target.value), Ir(-1);
                  },
                  onKeyDown: (P) => {
                    P.key === "Enter" ? (P.preventDefault(), Qa(P.shiftKey ? -1 : 1)) : P.key === "Escape" && (P.preventDefault(), Xo());
                  },
                  placeholder: "찾기",
                  "aria-label": "캔버스에서 찾기",
                  className: `w-56 bg-transparent outline-none text-sm ${n ? "placeholder-slate-500" : "placeholder-slate-400"}`
                }
              ),
              /* @__PURE__ */ M("span", { "data-canvas-find-count": "true", className: "text-xs opacity-60 tabular-nums min-w-8 text-center", children: Tn.length === 0 ? "0/0" : `${Math.min(pn + 1, Tn.length)}/${Tn.length}` }),
              /* @__PURE__ */ M(
                "button",
                {
                  type: "button",
                  onClick: Xo,
                  "aria-label": "찾기 닫기",
                  className: "w-6 h-6 rounded text-sm opacity-60 hover:opacity-100",
                  children: "×"
                }
              )
            ]
          }
        ),
        !qt && /* @__PURE__ */ B("div", { className: "absolute z-30 right-3 bottom-3 flex flex-col items-end gap-1.5", children: [
          nt && St.length > 0 && /* @__PURE__ */ M(
            Ed,
            {
              shapes: St,
              camera: O,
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
              onClick: () => _(!nt),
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
                { label: "이전 프레임", title: "이전 (← · PageUp · Shift+Space)", Icon: vc, off: Gn === 0, run: () => vn(-1) },
                { label: "다음 프레임", title: "다음 (→ · Space · PageDown)", Icon: yc, off: Gn === ie.current.frames.length - 1, run: () => vn(1) }
              ].map(({ label: P, title: J, Icon: H, off: ht, run: Mt }, Lt) => {
                var _t;
                return /* @__PURE__ */ B(ot.Fragment, { children: [
                  Lt === 1 && /* @__PURE__ */ B("span", { className: "px-1 text-sm font-semibold tabular-nums whitespace-nowrap", style: { overflow: "hidden", textOverflow: "ellipsis", maxWidth: "40vw" }, children: [
                    Gn + 1,
                    " / ",
                    ie.current.frames.length,
                    /* @__PURE__ */ B("span", { className: "opacity-70", children: [
                      " ",
                      ((_t = ie.current.frames[Gn]) == null ? void 0 : _t.name) ?? ""
                    ] })
                  ] }),
                  /* @__PURE__ */ M(
                    "button",
                    {
                      type: "button",
                      "aria-label": P,
                      title: J,
                      "aria-disabled": ht,
                      className: `w-10 h-10 rounded-lg flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${n ? "hover:bg-slate-800" : "hover:bg-slate-100"}`,
                      style: ht ? { opacity: 0.35 } : void 0,
                      onClick: () => {
                        ht || Mt();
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
                  onClick: Ln,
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
  wr as CANVAS_COLOR_KEYS,
  Xe as CANVAS_FONTS,
  Gd as CANVAS_TEMPLATES,
  Zd as InfiniteCanvas,
  _d as MAX_NOTES_FROM_LINES,
  Cc as SHAPE_TOOLS,
  ar as TABLE_LIMITS,
  dr as applyCanvasChanges,
  Qr as applySelectedDrawStyle,
  Bi as applySelectedStrokeWidth,
  hr as canvasKeyCode,
  Rd as diagramTemplate,
  Ud as diffCanvasShapes,
  Ul as getInspectorGroups,
  Wd as inkTextBox,
  ko as isDiagramShape,
  Eu as isEmptyCanvasChanges,
  Vd as notesFromLines,
  qd as tableShapes
};
