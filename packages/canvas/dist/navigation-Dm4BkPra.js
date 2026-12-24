const h = {
  coordinate: 1e9,
  cameraZoomMin: 0.05,
  cameraZoomMax: 16,
  fontSizeMin: 1,
  fontSizeMax: 512,
  maxShapes: 1e4,
  maxDrawPoints: 5e4,
  maxExportDimension: 16384,
  maxExportPixels: 67108864,
  maxHtmlLength: 2e5,
  maxHtmlDepth: 256,
  maxTextLength: 1e5,
  maxShortStringLength: 512
}, N = {
  linkLength: 2048,
  tags: 10,
  tagLength: 30,
  votes: 999,
  comments: 100,
  commentLength: 1e3,
  commentAuthorLength: 60,
  commentIdLength: 64
}, Ht = [
  "rect",
  "ellipse",
  "triangle",
  "diamond",
  "hexagon",
  "star"
], Ut = {
  sans: { label: "고딕", stack: 'ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans KR", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif' },
  serif: { label: "명조", stack: 'ui-serif, "AppleMyungjo", "Noto Serif KR", "Noto Serif", "Batang", "Times New Roman", serif' },
  mono: { label: "모노", stack: 'ui-monospace, "SFMono-Regular", "JetBrains Mono", "D2Coding", "Consolas", "Courier New", monospace' },
  gothic: { label: "Gothic", stack: '"Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", "Pretendard", "Nanum Gothic", "Gulim", ui-sans-serif, sans-serif' },
  korean: { label: "Korean", stack: '"AppleMyungjo", "Noto Serif KR", "Noto Serif", "Batang", "Gungsuh", "GungsuhChe", ui-serif, serif' },
  chosunmyjo: { label: "조선일보명조", stack: '"조선일보명조", "AppleMyungjo", "Noto Serif KR", "Noto Serif", "NanumMyeongjo", ui-serif, serif' },
  hdhyundai: { label: "HD현대체", stack: '"HD현대체", "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", ui-sans-serif, sans-serif' },
  custom: { label: "직접입력", stack: "sans-serif" }
}, $ = {
  yellow: { bg: "#fef08a", border: "#facc15", text: "#854d0e", label: "노랑" },
  pink: { bg: "#fbcfe8", border: "#f472b6", text: "#9d174d", label: "분홍" },
  purple: { bg: "#e9d5ff", border: "#c084fc", text: "#6b21a8", label: "보라" },
  blue: { bg: "#bae6fd", border: "#38bdf8", text: "#0369a1", label: "하늘" },
  green: { bg: "#bbf7d0", border: "#4ade80", text: "#15803d", label: "연두" },
  peach: { bg: "#fed7aa", border: "#fb923c", text: "#9a3412", label: "살구" },
  grey: { bg: "#e2e8f0", border: "#94a3b8", text: "#334155", label: "회색" },
  brand: { bg: "#e6f0ff", border: "#003087", text: "#003087", label: "브랜드" },
  red: { bg: "#fecaca", border: "#ef4444", text: "#991b1b", label: "빨강" },
  ink: { bg: "#1e293b", border: "#0f172a", text: "#f8fafc", label: "먹" }
}, Ft = Object.keys($);
function T(t) {
  var n, o;
  const e = t ?? ((o = (n = globalThis.crypto) == null ? void 0 : n.randomUUID) == null ? void 0 : o.call(n));
  if (!e)
    throw new r("Canvas shape IDs require a cryptographically secure random UUID.");
  if (e.trim().length === 0)
    throw new r("Canvas shape IDs cannot be empty.");
  return e;
}
class r extends Error {
  constructor(e) {
    super(e), this.code = "CANVAS_VALIDATION_ERROR", this.name = "CanvasValidationError";
  }
}
const k = /* @__PURE__ */ new Set(["b", "strong", "i", "em", "u", "br", "div", "p", "ul", "ol", "li"]), D = /* @__PURE__ */ new Set(["http:", "https:", "blob:"]), P = /^(?:#[0-9a-f]{3,8}|(?:rgb|hsl)a?\([0-9.%\s,/+\-]+\)|[a-z][a-z0-9-]{0,31})$/i, z = 8;
function R(t) {
  if (!t) return "";
  if (t.length > h.maxHtmlLength)
    throw new r("Canvas rich text is too long.");
  return typeof document < "u" ? V(t) : X(t);
}
function H(t) {
  const e = t.trim();
  if (!e) throw new r("Canvas asset URLs cannot be empty.");
  if (e.startsWith("data:")) {
    const a = e.indexOf(","), s = e.slice(0, a), i = e.slice(a + 1);
    if (e.length <= 32 * 1024 * 1024 && ["data:image/png;base64", "data:image/jpeg;base64", "data:image/webp;base64"].includes(s) && i.length > 0 && i.length % 4 === 0 && /^[A-Za-z0-9+/]+={0,2}$/.test(i)) return e;
    throw new r("Canvas embedded assets must be bounded base64 PNG, JPEG, or WebP images.");
  }
  if (e.startsWith("/") || e.startsWith("./") || e.startsWith("../"))
    throw new r("Canvas asset URLs must use an explicit HTTP(S) or blob origin.");
  let n;
  try {
    n = new URL(e);
  } catch {
    throw new r("Canvas asset URLs must be absolute HTTP(S)/blob URLs or relative paths.");
  }
  if (!D.has(n.protocol))
    throw new r(`Canvas asset URL protocol is not supported: ${n.protocol}`);
  const o = F(U(n.pathname));
  if ((n.protocol === "http:" || n.protocol === "https:") && (o === "/api" || o.startsWith("/api/")))
    throw new r("Canvas asset URLs cannot target application API routes.");
  return n.toString();
}
function U(t) {
  let e = t;
  for (let n = 0; n < z; n += 1) {
    let o;
    try {
      o = decodeURIComponent(e);
    } catch {
      throw new r("Canvas asset URLs cannot contain malformed escapes.");
    }
    if (o === e) return e;
    e = o;
  }
  throw new r("Canvas asset URLs contain too many encoded path layers.");
}
function F(t) {
  const e = t.replace(/[\\/]+/g, "/").split("/"), n = [];
  for (const o of e)
    if (!(!o || o === ".")) {
      if (o === "..") {
        n.pop();
        continue;
      }
      n.push(o);
    }
  return `/${n.join("/")}`.toLowerCase();
}
function W(t) {
  const e = N.linkLength, n = t.trim();
  if (!n) throw new r("Canvas links cannot be empty.");
  if (n.length > e) throw new r(`Canvas links cannot exceed ${e} characters.`);
  let o;
  try {
    o = new URL(n);
  } catch {
    throw new r("Canvas links must be absolute HTTP(S) URLs.");
  }
  if (o.protocol !== "http:" && o.protocol !== "https:")
    throw new r("Canvas links must use HTTP(S).");
  const a = o.toString();
  if (a.length > e) throw new r(`Canvas links cannot exceed ${e} characters.`);
  return a;
}
function j(t) {
  const e = t.trim();
  if (!e || e.length > 64 || !P.test(e))
    throw new r("Canvas colors must be simple CSS color values.");
  return e;
}
function G(t) {
  if (/[{};<>\\]/.test(t))
    throw new r("Canvas font families must contain font names only.");
  const e = t.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, 120);
  if (!e || e.includes("url(") || e.includes("/*"))
    throw new r("Canvas font families must contain font names only.");
  return e;
}
function V(t) {
  const e = document.createElement("template");
  return e.innerHTML = t, y(e.content, void 0, 0);
}
function y(t, e, n = 0) {
  if (n > h.maxHtmlDepth)
    throw new r("Canvas rich text nesting is too deep.");
  let o = "";
  return t.childNodes.forEach((a) => {
    if (a.nodeType === Node.TEXT_NODE) {
      o += E(a.textContent ?? "");
      return;
    }
    if (a.nodeType !== Node.ELEMENT_NODE) return;
    const s = a;
    if (!k.has(s.tagName.toLowerCase())) {
      o += y(s, void 0, n + 1);
      return;
    }
    const i = s.tagName.toLowerCase();
    if (i === "br") {
      o += "<br>";
      return;
    }
    const c = (e === "ul" || e === "ol") && (i === "ul" || i === "ol");
    c && (o += "<li>");
    const l = i === "ul" && s.dataset.listStyle === "dash" ? ' data-list-style="dash"' : "";
    o += `<${i}${l}>${y(s, i, n + 1)}</${i}>`, c && (o += "</li>");
  }), o;
}
function X(t) {
  var s;
  const e = /<!--[\s\S]*?-->|<\/?[a-z][^>]*>|[^<]+/gi;
  let n = "", o;
  const a = [];
  for (; (o = e.exec(t)) !== null; ) {
    const i = o[0];
    if (i.startsWith("<!--")) continue;
    if (!i.startsWith("<")) {
      n += E(i);
      continue;
    }
    const c = /^<\/?\s*([a-z0-9]+)[^>]*>$/i.exec(i);
    if (!c) continue;
    const l = c[1].toLowerCase();
    if (!k.has(l)) continue;
    if (l === "br") {
      i.startsWith("</") || (n += "<br>");
      continue;
    }
    if (i.startsWith("</")) {
      n += `</${l}>`;
      const v = a.pop();
      v != null && v.wrapsNestedList && (n += "</li>");
      continue;
    }
    const d = (s = a.at(-1)) == null ? void 0 : s.tag;
    if (a.length >= h.maxHtmlDepth)
      throw new r("Canvas rich text nesting is too deep.");
    const x = (d === "ul" || d === "ol") && (l === "ul" || l === "ol");
    x && (n += "<li>");
    const _ = l === "ul" && /data-list-style\s*=\s*["']dash["']/i.test(i) ? ' data-list-style="dash"' : "";
    n += `<${l}${_}>`, a.push({ tag: l, wrapsNestedList: x });
  }
  return n;
}
function E(t) {
  return t.replace(/[&<>\"]/g, (e) => e === "&" ? "&amp;" : e === "<" ? "&lt;" : e === ">" ? "&gt;" : "&quot;");
}
function Wt(t = {}) {
  return {
    id: t.id ?? "local-document",
    version: 1,
    shapes: [...t.shapes ?? []]
  };
}
function jt(t, e) {
  switch (e.type) {
    case "createShapes":
      return { ...t, shapes: [...t.shapes, ...e.shapes] };
    case "moveShapes": {
      const n = new Set(e.ids), o = new Set(t.shapes.filter((a) => !a.locked).map((a) => a.id));
      return {
        ...t,
        shapes: t.shapes.map(
          (a) => !a.locked && (n.has(a.id) || a.parentId !== void 0 && n.has(a.parentId) && o.has(a.parentId)) ? { ...a, x: a.x + e.dx, y: a.y + e.dy } : a
        )
      };
    }
    case "deleteShapes": {
      const n = new Set(t.shapes.filter((o) => !o.locked && e.ids.includes(o.id)).map((o) => o.id));
      return {
        ...t,
        shapes: t.shapes.filter((o) => n.has(o.id) || o.parentId && n.has(o.parentId) ? !1 : o.type !== "arrow" ? !0 : !(o.fromId && n.has(o.fromId)) && !(o.toId && n.has(o.toId)))
      };
    }
    case "lockShapes": {
      const n = new Set(e.ids);
      return {
        ...t,
        shapes: t.shapes.map(
          (o) => n.has(o.id) ? { ...o, locked: e.locked || void 0 } : o
        )
      };
    }
    default:
      return Dt(e);
  }
}
function Gt(t, e) {
  return {
    version: "canvas-v1",
    shapes: [...t.shapes],
    camera: { ...e }
  };
}
function Vt(t) {
  if (!p(t)) throw new r("Canvas shape must be an object.");
  return I(t);
}
function Xt(t) {
  if (!p(t))
    throw new r("Canvas snapshot must be an object.");
  if (t.version !== "canvas-v1")
    throw new r(`Unsupported canvas snapshot version: ${String(t.version)}.`);
  if (!Array.isArray(t.shapes))
    throw new r("Canvas snapshot shapes must be an array.");
  if (t.shapes.length > h.maxShapes)
    throw new r(`Canvas snapshots cannot contain more than ${h.maxShapes} shapes.`);
  if (!p(t.camera))
    throw new r("Canvas snapshot camera must be an object.");
  const e = K(t.camera);
  return {
    version: "canvas-v1",
    shapes: t.shapes.map(I),
    camera: e
  };
}
function K(t) {
  const e = u(t, "x", "camera", h.coordinate), n = u(t, "y", "camera", h.coordinate), o = u(t, "z", "camera", h.cameraZoomMax);
  if (o < h.cameraZoomMin)
    throw new r("Canvas camera zoom is below the supported minimum.");
  return { x: e, y: n, z: o };
}
function I(t) {
  if (!p(t)) throw new r("Canvas shape must be an object.");
  const e = t.id, n = t.type;
  if (typeof e != "string" || e.trim().length === 0)
    throw new r("Canvas shape ID must be a non-empty string.");
  if (e.length > h.maxShortStringLength)
    throw new r("Canvas shape ID is too long.");
  if (typeof n != "string" || !Nt.has(n))
    throw new r(`Unsupported canvas shape type: ${String(n)}.`);
  const o = u(t, "x", "shape", h.coordinate), a = u(t, "y", "shape", h.coordinate), s = u(t, "w", "shape", h.coordinate), i = u(t, "h", "shape", h.coordinate), c = Z(t, e, o, a, s, i);
  if (n !== "draw" && m(t, "inkStyle", n), n === "draw") {
    if (!Array.isArray(t.points)) throw new r("Draw shapes require points.");
    g(t);
    const l = ht(t.points);
    return {
      ...c,
      type: "draw",
      points: l,
      strokeWidth: S(t),
      drawMode: St(t),
      inkStyle: yt(t),
      pressures: Ct(t, l.length),
      inkScale: xt(t)
    };
  }
  if (At(t, n), n === "arrow")
    return m(t, "drawMode", n), g(t), {
      ...c,
      type: "arrow",
      strokeWidth: S(t),
      fromId: M(t, "fromId"),
      toId: M(t, "toId"),
      bend: C(t, "bend", h.coordinate),
      routing: Mt(t, "routing"),
      orthogonalVariant: Ot(t, "orthogonalVariant"),
      orthogonalWaypoints: Lt(t, "orthogonalWaypoints"),
      arrowStart: O(t, "arrowStart"),
      arrowEnd: O(t, "arrowEnd")
    };
  if (n === "image")
    return m(t, "strokeWidth", n), m(t, "drawMode", n), g(t), { ...c, type: "image" };
  if (!It(n))
    throw new r(`Unsupported canvas shape type: ${n}.`);
  return m(t, "drawMode", n), g(t), _t(n) ? { ...c, type: n, strokeWidth: S(t) } : (m(t, "strokeWidth", n), { ...c, type: n });
}
function Z(t, e, n, o, a, s) {
  return {
    id: T(e),
    x: n,
    y: o,
    w: a,
    h: s,
    // false is the default; it parses but is never written back out.
    locked: A(t, "locked") || void 0,
    rotation: dt(t, "rotation"),
    groupId: f(t, "groupId"),
    parentId: f(t, "parentId"),
    html: Y(t, "html"),
    text: f(t, "text"),
    color: mt(t, "color"),
    src: B(t, "src"),
    fileName: f(t, "fileName"),
    category: f(t, "category"),
    cardStyle: vt(t, "cardStyle"),
    fontSize: ft(t, "fontSize"),
    fontFamily: pt(t, "fontFamily"),
    customFontFamily: ut(t, "customFontFamily"),
    textAlign: wt(t, "textAlign"),
    verticalAlign: gt(t.verticalAlign),
    manualSize: A(t, "manualSize"),
    fillColor: b(t, "fillColor"),
    strokeColor: b(t, "strokeColor"),
    textColor: b(t, "textColor"),
    strokeStyle: bt(t, "strokeStyle"),
    // Shape metadata is decoration: a bad value drops that field, never the
    // whole shape, mirroring the `pressures` rule for ink.
    link: st(t),
    tags: it(t),
    votes: ct(t),
    comments: lt(t)
  };
}
function B(t, e) {
  const n = t[e], o = typeof n == "string" && n.startsWith("data:") ? n : f(t, e);
  return o === void 0 ? void 0 : H(o);
}
function Y(t, e) {
  const n = f(t, e);
  return n === void 0 ? void 0 : R(n);
}
const {
  tags: q,
  tagLength: J,
  votes: Q,
  comments: tt,
  commentLength: et,
  commentAuthorLength: nt,
  commentIdLength: ot
} = N, at = 1, rt = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d{1,9})?)?(Z|[+-]\d{2}:\d{2})$/;
function st(t) {
  const e = t.link;
  if (typeof e == "string")
    try {
      return W(e);
    } catch {
      return;
    }
}
function it(t) {
  const e = t.tags;
  if (!Array.isArray(e)) return;
  const n = /* @__PURE__ */ new Set(), o = [];
  for (const a of e) {
    if (typeof a != "string") continue;
    const s = a.trim().normalize("NFC");
    if (!(s.length < at || s.length > J) && !n.has(s) && (n.add(s), o.push(s), o.length === q))
      break;
  }
  return o.length > 0 ? o : void 0;
}
function ct(t) {
  const e = t.votes;
  if (!(typeof e != "number" || !Number.isFinite(e)))
    return Math.min(Q, Math.max(0, Math.trunc(e)));
}
function lt(t) {
  const e = t.comments;
  if (!Array.isArray(e)) return;
  const n = [], o = /* @__PURE__ */ new Set();
  for (const a of e) {
    if (!p(a)) continue;
    const s = a.id;
    if (typeof s != "string" || s.length === 0 || s.length > ot || o.has(s)) continue;
    const i = a.text;
    if (typeof i != "string" || i.trim().length === 0 || i.length > et) continue;
    const c = a.createdAt;
    if (typeof c != "string" || !rt.test(c) || !Number.isFinite(Date.parse(c))) continue;
    const l = a.author, d = typeof l == "string" && l.length > 0 && l.length <= nt ? l : void 0;
    if (o.add(s), n.push({ id: s, text: i, createdAt: c, author: d }), n.length === tt) break;
  }
  return n.length > 0 ? n : void 0;
}
function ht(t) {
  if (t.length > h.maxDrawPoints)
    throw new r(`Draw shapes cannot contain more than ${h.maxDrawPoints} points.`);
  return t.map((e) => {
    if (!Array.isArray(e) || e.length !== 2)
      throw new r("Draw points must contain two coordinates.");
    const [n, o] = e;
    if (typeof n != "number" || !Number.isFinite(n) || Math.abs(n) > h.coordinate || typeof o != "number" || !Number.isFinite(o) || Math.abs(o) > h.coordinate)
      throw new r("Draw point coordinates must be finite numbers.");
    return [n, o];
  });
}
function u(t, e, n, o) {
  const a = t[e];
  if (typeof a != "number" || !Number.isFinite(a) || Math.abs(a) > o)
    throw new r(`Canvas ${n} ${e} must be a finite number within supported limits.`);
  return a;
}
function dt(t, e) {
  return C(t, e, h.coordinate);
}
function C(t, e, n) {
  const o = t[e];
  if (o !== void 0) {
    if (typeof o != "number" || !Number.isFinite(o) || Math.abs(o) > n)
      throw new r(`Canvas shape ${e} must be a finite number within supported limits.`);
    return o;
  }
}
function f(t, e) {
  const n = t[e];
  if (n === void 0) return;
  if (typeof n != "string") throw new r(`Canvas shape ${e} must be a string.`);
  const o = e === "html" ? h.maxHtmlLength : e === "text" || e === "category" ? h.maxTextLength : h.maxShortStringLength;
  if (n.length > o) throw new r(`Canvas shape ${e} is too long.`);
  return n;
}
function ft(t, e) {
  const n = C(t, e, h.fontSizeMax);
  if (n !== void 0 && n < h.fontSizeMin)
    throw new r(`Canvas shape ${e} is below the supported minimum.`);
  return n;
}
function b(t, e) {
  const n = f(t, e);
  return n === void 0 ? void 0 : j(n);
}
function ut(t, e) {
  const n = f(t, e);
  return n === void 0 ? void 0 : G(n);
}
function A(t, e) {
  const n = t[e];
  if (n !== void 0) {
    if (typeof n != "boolean") throw new r(`Canvas shape ${e} must be a boolean.`);
    return n;
  }
}
function M(t, e) {
  const n = f(t, e);
  return n === void 0 ? void 0 : T(n);
}
function mt(t, e) {
  const n = t[e];
  if (n !== void 0) {
    if (typeof n != "string" || !$t(n))
      throw new r(`Canvas shape ${e} is not a supported color.`);
    return n;
  }
}
function pt(t, e) {
  const n = t[e];
  if (n !== void 0) {
    if (n !== "sans" && n !== "serif" && n !== "mono" && n !== "gothic" && n !== "korean" && n !== "chosunmyjo" && n !== "hdhyundai" && n !== "custom")
      throw new r(`Canvas shape ${e} is not a supported font.`);
    return n;
  }
}
function gt(t) {
  if (t === void 0 || t === "top" || t === "middle" || t === "bottom") return t;
  throw new r("Canvas shape verticalAlign is invalid.");
}
function wt(t, e) {
  const n = t[e];
  if (n !== void 0) {
    if (n !== "left" && n !== "center" && n !== "right")
      throw new r(`Canvas shape ${e} is invalid.`);
    return n;
  }
}
function vt(t, e) {
  const n = t[e];
  if (n !== void 0) {
    if (n !== "solid" && n !== "glass") throw new r(`Canvas shape ${e} is invalid.`);
    return n;
  }
}
function bt(t, e) {
  const n = t[e];
  if (n !== void 0) {
    if (n !== "solid" && n !== "dashed" && n !== "dotted")
      throw new r(`Canvas shape ${e} is invalid.`);
    return n;
  }
}
function S(t) {
  const e = t.strokeWidth;
  if (e !== void 0) {
    if (e !== 2 && e !== 4 && e !== 6 && e !== 8)
      throw new r("Canvas shape strokeWidth must be one of 2, 4, 6, or 8.");
    return e;
  }
}
function St(t) {
  const e = t.drawMode;
  if (e !== void 0) {
    if (e !== "pen" && e !== "highlighter")
      throw new r("Canvas drawMode must be pen or highlighter.");
    return e;
  }
}
function yt(t) {
  const e = t.inkStyle;
  if (e !== void 0) {
    if (e !== "raw" && e !== "smoothed")
      throw new r("Canvas inkStyle must be raw or smoothed.");
    return e;
  }
}
function m(t, e, n) {
  if (Object.prototype.hasOwnProperty.call(t, e))
    throw new r(`Canvas shape ${e} is not supported on ${n}.`);
}
function Ct(t, e) {
  const n = t.pressures;
  return !Array.isArray(n) || n.length !== e ? void 0 : n.every((a) => typeof a == "number" && Number.isFinite(a) && a >= 0 && a <= 1) ? n.slice() : void 0;
}
function xt(t) {
  const e = t.inkScale;
  return typeof e == "number" && e >= 0.01 && e <= 100 ? e : void 0;
}
function At(t, e) {
  if (Object.prototype.hasOwnProperty.call(t, "pressures"))
    throw new r(`Canvas shape pressures is not supported on ${e}.`);
}
function g(t) {
  if (Object.prototype.hasOwnProperty.call(t, "pressure"))
    throw new r("Canvas shapes do not support pressure data.");
}
function Mt(t, e) {
  const n = t[e];
  if (n !== void 0) {
    if (n !== "straight" && n !== "curved" && n !== "orthogonal")
      throw new r(`Canvas shape ${e} is invalid.`);
    return n;
  }
}
function Ot(t, e) {
  const n = t[e];
  if (n !== void 0) {
    if (n !== "elbow" && n !== "reverse" && n !== "u" && n !== "zigzag")
      throw new r(`Canvas shape ${e} is invalid.`);
    return n;
  }
}
function Lt(t, e) {
  const n = t[e];
  if (n !== void 0) {
    if (!Array.isArray(n) || n.length > 100)
      throw new r(`Canvas shape ${e} must be an array of at most 100 points.`);
    return n.map((o) => {
      if (!p(o)) throw new r(`Canvas shape ${e} points must be objects.`);
      const a = u(o, "x", e, h.coordinate), s = u(o, "y", e, h.coordinate);
      return { x: a, y: s };
    });
  }
}
function O(t, e) {
  const n = t[e];
  if (n !== void 0) {
    if (n !== "none" && n !== "arrow" && n !== "dot")
      throw new r(`Canvas shape ${e} is invalid.`);
    return n;
  }
}
function p(t) {
  return typeof t == "object" && t !== null;
}
const Nt = /* @__PURE__ */ new Set([
  "note",
  "card",
  "text",
  "arrow",
  "draw",
  "image",
  "frame",
  "rect",
  "ellipse",
  "triangle",
  "diamond",
  "hexagon",
  "star"
]), Tt = /* @__PURE__ */ new Set([
  "note",
  "card",
  "text",
  "frame",
  "rect",
  "ellipse",
  "triangle",
  "diamond",
  "hexagon",
  "star"
]), kt = /* @__PURE__ */ new Set([
  "frame",
  "rect",
  "ellipse",
  "triangle",
  "diamond",
  "hexagon",
  "star"
]), Et = /* @__PURE__ */ new Set(["yellow", "pink", "purple", "blue", "green", "peach", "grey", "brand", "ink", "red"]);
function It(t) {
  return Tt.has(t);
}
function _t(t) {
  return kt.has(t);
}
function $t(t) {
  return Et.has(t);
}
function Dt(t) {
  throw new r(`Unhandled canvas command: ${String(t)}.`);
}
function Pt(t) {
  return t.replace(/<[^>]*>/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&nbsp;/g, " ");
}
function L(t) {
  return t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}
function Kt(t, e) {
  const n = L(e.trim());
  if (n.length === 0) return [];
  const o = [];
  for (const a of t.shapes) {
    const s = a.type !== "draw" && a.type !== "arrow";
    [
      a.text,
      a.html ? Pt(a.html) : void 0,
      a.fileName,
      a.category,
      ...s ? a.tags ?? [] : [],
      ...s ? (a.comments ?? []).map((c) => c.text) : []
    ].some((c) => c !== void 0 && L(c).includes(n)) && o.push(a.id);
  }
  return o;
}
function zt(t) {
  const e = Math.min(t.x, t.x + t.w), n = Math.max(t.x, t.x + t.w), o = Math.min(t.y, t.y + t.h), a = Math.max(t.y, t.y + t.h);
  return { row: Math.floor((o + a) / 2 / 24), col: (e + n) / 2 };
}
function Zt(t, e, n) {
  const o = t.shapes.filter((a) => a.type !== "arrow").map((a) => ({ shape: a, rank: zt(a) })).sort((a, s) => a.rank.row - s.rank.row || a.rank.col - s.rank.col || String(a.shape.id).localeCompare(String(s.shape.id)));
  if (o.length === 0) return null;
  if (e !== null) {
    const a = o.findIndex((s) => s.shape.id === e);
    if (a >= 0) {
      const s = n < 0 ? -1 : 1;
      return o[(a + s + o.length) % o.length].shape.id;
    }
  }
  return n < 0 ? o[o.length - 1].shape.id : o[0].shape.id;
}
const w = 1e-4;
function Bt(t, e, n, o) {
  var c;
  const a = [{ zoom: e, target: "all" }];
  n !== null && a.push({ zoom: n, target: "selection" }), a.push({ zoom: 1, target: "actual" });
  const s = { selection: 0, all: 1, actual: 2 };
  a.sort((l, d) => Math.abs(l.zoom - d.zoom) <= w ? s[l.target] - s[d.target] : l.zoom - d.zoom);
  const i = [];
  for (const l of a) {
    const d = i[i.length - 1];
    d && Math.abs(d.zoom - l.zoom) <= w || i.push(l);
  }
  if (o > 0) return ((c = i.find((l) => l.zoom > t + w)) == null ? void 0 : c.target) ?? null;
  if (o < 0) {
    for (let l = i.length - 1; l >= 0; l--)
      if (i[l].zoom < t - w) return i[l].target;
  }
  return null;
}
function Rt(t, e) {
  const n = Math.min(t.x, e.x), o = Math.min(t.y, e.y);
  return {
    x: n,
    y: o,
    width: Math.max(t.x + t.width, e.x + e.width) - n,
    height: Math.max(t.y + t.height, e.y + e.height) - o
  };
}
function Yt(t, e, n) {
  const o = Rt(t, e), a = {
    x: o.x - o.width * 0.1,
    y: o.y - o.height * 0.1,
    width: o.width * 1.2,
    height: o.height * 1.2
  }, s = Math.min(n.width / Math.max(1, a.width), n.height / Math.max(1, a.height)), i = {
    x: (n.width - a.width * s) / 2,
    y: (n.height - a.height * s) / 2
  };
  return {
    world: a,
    scale: s,
    origin: i,
    toMinimap: (c) => ({
      x: i.x + (c.x - a.x) * s,
      y: i.y + (c.y - a.y) * s,
      width: c.width * s,
      height: c.height * s
    }),
    toWorld: (c) => ({
      x: a.x + (c.x - i.x) / s,
      y: a.y + (c.y - i.y) / s
    })
  };
}
export {
  r as C,
  Ht as S,
  $ as a,
  Ft as b,
  T as c,
  Ut as d,
  h as e,
  N as f,
  jt as g,
  Wt as h,
  p as i,
  Kt as j,
  Vt as k,
  R as l,
  Yt as m,
  Zt as n,
  Gt as o,
  Xt as p,
  Bt as q,
  j as r,
  G as s,
  W as t,
  H as v
};
