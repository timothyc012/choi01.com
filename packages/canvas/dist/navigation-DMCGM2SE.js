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
}, Rt = [
  "rect",
  "ellipse",
  "triangle",
  "diamond",
  "hexagon",
  "star"
], Ht = {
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
}, Ut = Object.keys($);
function T(t) {
  var e, o;
  const n = t ?? ((o = (e = globalThis.crypto) == null ? void 0 : e.randomUUID) == null ? void 0 : o.call(e));
  if (!n)
    throw new r("Canvas shape IDs require a cryptographically secure random UUID.");
  if (n.trim().length === 0)
    throw new r("Canvas shape IDs cannot be empty.");
  return n;
}
class r extends Error {
  constructor(n) {
    super(n), this.code = "CANVAS_VALIDATION_ERROR", this.name = "CanvasValidationError";
  }
}
const E = /* @__PURE__ */ new Set(["b", "strong", "i", "em", "u", "br", "div", "p", "ul", "ol", "li"]), D = /* @__PURE__ */ new Set(["http:", "https:", "blob:"]), P = /^(?:#[0-9a-f]{3,8}|(?:rgb|hsl)a?\([0-9.%\s,/+\-]+\)|[a-z][a-z0-9-]{0,31})$/i, z = 8;
function R(t) {
  if (!t) return "";
  if (t.length > h.maxHtmlLength)
    throw new r("Canvas rich text is too long.");
  return typeof document < "u" ? V(t) : X(t);
}
function H(t) {
  const n = t.trim();
  if (!n) throw new r("Canvas asset URLs cannot be empty.");
  if (n.startsWith("data:")) {
    const a = n.indexOf(","), s = n.slice(0, a), i = n.slice(a + 1);
    if (n.length <= 32 * 1024 * 1024 && ["data:image/png;base64", "data:image/jpeg;base64", "data:image/webp;base64"].includes(s) && i.length > 0 && i.length % 4 === 0 && /^[A-Za-z0-9+/]+={0,2}$/.test(i)) return n;
    throw new r("Canvas embedded assets must be bounded base64 PNG, JPEG, or WebP images.");
  }
  if (n.startsWith("/") || n.startsWith("./") || n.startsWith("../"))
    throw new r("Canvas asset URLs must use an explicit HTTP(S) or blob origin.");
  let e;
  try {
    e = new URL(n);
  } catch {
    throw new r("Canvas asset URLs must be absolute HTTP(S)/blob URLs or relative paths.");
  }
  if (!D.has(e.protocol))
    throw new r(`Canvas asset URL protocol is not supported: ${e.protocol}`);
  const o = F(U(e.pathname));
  if ((e.protocol === "http:" || e.protocol === "https:") && (o === "/api" || o.startsWith("/api/")))
    throw new r("Canvas asset URLs cannot target application API routes.");
  return e.toString();
}
function U(t) {
  let n = t;
  for (let e = 0; e < z; e += 1) {
    let o;
    try {
      o = decodeURIComponent(n);
    } catch {
      throw new r("Canvas asset URLs cannot contain malformed escapes.");
    }
    if (o === n) return n;
    n = o;
  }
  throw new r("Canvas asset URLs contain too many encoded path layers.");
}
function F(t) {
  const n = t.replace(/[\\/]+/g, "/").split("/"), e = [];
  for (const o of n)
    if (!(!o || o === ".")) {
      if (o === "..") {
        e.pop();
        continue;
      }
      e.push(o);
    }
  return `/${e.join("/")}`.toLowerCase();
}
function W(t) {
  const n = N.linkLength, e = t.trim();
  if (!e) throw new r("Canvas links cannot be empty.");
  if (e.length > n) throw new r(`Canvas links cannot exceed ${n} characters.`);
  let o;
  try {
    o = new URL(e);
  } catch {
    throw new r("Canvas links must be absolute HTTP(S) URLs.");
  }
  if (o.protocol !== "http:" && o.protocol !== "https:")
    throw new r("Canvas links must use HTTP(S).");
  const a = o.toString();
  if (a.length > n) throw new r(`Canvas links cannot exceed ${n} characters.`);
  return a;
}
function j(t) {
  const n = t.trim();
  if (!n || n.length > 64 || !P.test(n))
    throw new r("Canvas colors must be simple CSS color values.");
  return n;
}
function G(t) {
  if (/[{};<>\\]/.test(t))
    throw new r("Canvas font families must contain font names only.");
  const n = t.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, 120);
  if (!n || n.includes("url(") || n.includes("/*"))
    throw new r("Canvas font families must contain font names only.");
  return n;
}
function V(t) {
  const n = document.createElement("template");
  return n.innerHTML = t, y(n.content, void 0, 0);
}
function y(t, n, e = 0) {
  if (e > h.maxHtmlDepth)
    throw new r("Canvas rich text nesting is too deep.");
  let o = "";
  return t.childNodes.forEach((a) => {
    if (a.nodeType === Node.TEXT_NODE) {
      o += k(a.textContent ?? "");
      return;
    }
    if (a.nodeType !== Node.ELEMENT_NODE) return;
    const s = a;
    if (!E.has(s.tagName.toLowerCase())) {
      o += y(s, void 0, e + 1);
      return;
    }
    const i = s.tagName.toLowerCase();
    if (i === "br") {
      o += "<br>";
      return;
    }
    const c = (n === "ul" || n === "ol") && (i === "ul" || i === "ol");
    c && (o += "<li>");
    const l = i === "ul" && s.dataset.listStyle === "dash" ? ' data-list-style="dash"' : "";
    o += `<${i}${l}>${y(s, i, e + 1)}</${i}>`, c && (o += "</li>");
  }), o;
}
function X(t) {
  var s;
  const n = /<!--[\s\S]*?-->|<\/?[a-z][^>]*>|[^<]+/gi;
  let e = "", o;
  const a = [];
  for (; (o = n.exec(t)) !== null; ) {
    const i = o[0];
    if (i.startsWith("<!--")) continue;
    if (!i.startsWith("<")) {
      e += k(i);
      continue;
    }
    const c = /^<\/?\s*([a-z0-9]+)[^>]*>$/i.exec(i);
    if (!c) continue;
    const l = c[1].toLowerCase();
    if (!E.has(l)) continue;
    if (l === "br") {
      i.startsWith("</") || (e += "<br>");
      continue;
    }
    if (i.startsWith("</")) {
      e += `</${l}>`;
      const v = a.pop();
      v != null && v.wrapsNestedList && (e += "</li>");
      continue;
    }
    const d = (s = a.at(-1)) == null ? void 0 : s.tag;
    if (a.length >= h.maxHtmlDepth)
      throw new r("Canvas rich text nesting is too deep.");
    const x = (d === "ul" || d === "ol") && (l === "ul" || l === "ol");
    x && (e += "<li>");
    const _ = l === "ul" && /data-list-style\s*=\s*["']dash["']/i.test(i) ? ' data-list-style="dash"' : "";
    e += `<${l}${_}>`, a.push({ tag: l, wrapsNestedList: x });
  }
  return e;
}
function k(t) {
  return t.replace(/[&<>\"]/g, (n) => n === "&" ? "&amp;" : n === "<" ? "&lt;" : n === ">" ? "&gt;" : "&quot;");
}
function Ft(t = {}) {
  return {
    id: t.id ?? "local-document",
    version: 1,
    shapes: [...t.shapes ?? []]
  };
}
function Wt(t, n) {
  switch (n.type) {
    case "createShapes":
      return { ...t, shapes: [...t.shapes, ...n.shapes] };
    case "moveShapes": {
      const e = new Set(n.ids), o = new Set(t.shapes.filter((a) => !a.locked).map((a) => a.id));
      return {
        ...t,
        shapes: t.shapes.map(
          (a) => !a.locked && (e.has(a.id) || a.parentId !== void 0 && e.has(a.parentId) && o.has(a.parentId)) ? { ...a, x: a.x + n.dx, y: a.y + n.dy } : a
        )
      };
    }
    case "deleteShapes": {
      const e = new Set(t.shapes.filter((o) => !o.locked && n.ids.includes(o.id)).map((o) => o.id));
      return {
        ...t,
        shapes: t.shapes.filter((o) => e.has(o.id) || o.parentId && e.has(o.parentId) ? !1 : o.type !== "arrow" ? !0 : !(o.fromId && e.has(o.fromId)) && !(o.toId && e.has(o.toId)))
      };
    }
    case "lockShapes": {
      const e = new Set(n.ids);
      return {
        ...t,
        shapes: t.shapes.map(
          (o) => e.has(o.id) ? { ...o, locked: n.locked || void 0 } : o
        )
      };
    }
    default:
      return $t(n);
  }
}
function jt(t, n) {
  return {
    version: "canvas-v1",
    shapes: [...t.shapes],
    camera: { ...n }
  };
}
function Gt(t) {
  if (!p(t)) throw new r("Canvas shape must be an object.");
  return I(t);
}
function Vt(t) {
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
  const n = K(t.camera);
  return {
    version: "canvas-v1",
    shapes: t.shapes.map(I),
    camera: n
  };
}
function K(t) {
  const n = u(t, "x", "camera", h.coordinate), e = u(t, "y", "camera", h.coordinate), o = u(t, "z", "camera", h.cameraZoomMax);
  if (o < h.cameraZoomMin)
    throw new r("Canvas camera zoom is below the supported minimum.");
  return { x: n, y: e, z: o };
}
function I(t) {
  if (!p(t)) throw new r("Canvas shape must be an object.");
  const n = t.id, e = t.type;
  if (typeof n != "string" || n.trim().length === 0)
    throw new r("Canvas shape ID must be a non-empty string.");
  if (n.length > h.maxShortStringLength)
    throw new r("Canvas shape ID is too long.");
  if (typeof e != "string" || !Lt.has(e))
    throw new r(`Unsupported canvas shape type: ${String(e)}.`);
  const o = u(t, "x", "shape", h.coordinate), a = u(t, "y", "shape", h.coordinate), s = u(t, "w", "shape", h.coordinate), i = u(t, "h", "shape", h.coordinate), c = Z(t, n, o, a, s, i);
  if (e !== "draw" && m(t, "inkStyle", e), e === "draw") {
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
      pressures: Ct(t, l.length)
    };
  }
  if (xt(t, e), e === "arrow")
    return m(t, "drawMode", e), g(t), {
      ...c,
      type: "arrow",
      strokeWidth: S(t),
      fromId: M(t, "fromId"),
      toId: M(t, "toId"),
      bend: C(t, "bend", h.coordinate),
      routing: At(t, "routing"),
      orthogonalVariant: Mt(t, "orthogonalVariant"),
      orthogonalWaypoints: Ot(t, "orthogonalWaypoints"),
      arrowStart: O(t, "arrowStart"),
      arrowEnd: O(t, "arrowEnd")
    };
  if (e === "image")
    return m(t, "strokeWidth", e), m(t, "drawMode", e), g(t), { ...c, type: "image" };
  if (!kt(e))
    throw new r(`Unsupported canvas shape type: ${e}.`);
  return m(t, "drawMode", e), g(t), It(e) ? { ...c, type: e, strokeWidth: S(t) } : (m(t, "strokeWidth", e), { ...c, type: e });
}
function Z(t, n, e, o, a, s) {
  return {
    id: T(n),
    x: e,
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
function B(t, n) {
  const e = t[n], o = typeof e == "string" && e.startsWith("data:") ? e : f(t, n);
  return o === void 0 ? void 0 : H(o);
}
function Y(t, n) {
  const e = f(t, n);
  return e === void 0 ? void 0 : R(e);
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
  const n = t.link;
  if (typeof n == "string")
    try {
      return W(n);
    } catch {
      return;
    }
}
function it(t) {
  const n = t.tags;
  if (!Array.isArray(n)) return;
  const e = /* @__PURE__ */ new Set(), o = [];
  for (const a of n) {
    if (typeof a != "string") continue;
    const s = a.trim().normalize("NFC");
    if (!(s.length < at || s.length > J) && !e.has(s) && (e.add(s), o.push(s), o.length === q))
      break;
  }
  return o.length > 0 ? o : void 0;
}
function ct(t) {
  const n = t.votes;
  if (!(typeof n != "number" || !Number.isFinite(n)))
    return Math.min(Q, Math.max(0, Math.trunc(n)));
}
function lt(t) {
  const n = t.comments;
  if (!Array.isArray(n)) return;
  const e = [], o = /* @__PURE__ */ new Set();
  for (const a of n) {
    if (!p(a)) continue;
    const s = a.id;
    if (typeof s != "string" || s.length === 0 || s.length > ot || o.has(s)) continue;
    const i = a.text;
    if (typeof i != "string" || i.trim().length === 0 || i.length > et) continue;
    const c = a.createdAt;
    if (typeof c != "string" || !rt.test(c) || !Number.isFinite(Date.parse(c))) continue;
    const l = a.author, d = typeof l == "string" && l.length > 0 && l.length <= nt ? l : void 0;
    if (o.add(s), e.push({ id: s, text: i, createdAt: c, author: d }), e.length === tt) break;
  }
  return e.length > 0 ? e : void 0;
}
function ht(t) {
  if (t.length > h.maxDrawPoints)
    throw new r(`Draw shapes cannot contain more than ${h.maxDrawPoints} points.`);
  return t.map((n) => {
    if (!Array.isArray(n) || n.length !== 2)
      throw new r("Draw points must contain two coordinates.");
    const [e, o] = n;
    if (typeof e != "number" || !Number.isFinite(e) || Math.abs(e) > h.coordinate || typeof o != "number" || !Number.isFinite(o) || Math.abs(o) > h.coordinate)
      throw new r("Draw point coordinates must be finite numbers.");
    return [e, o];
  });
}
function u(t, n, e, o) {
  const a = t[n];
  if (typeof a != "number" || !Number.isFinite(a) || Math.abs(a) > o)
    throw new r(`Canvas ${e} ${n} must be a finite number within supported limits.`);
  return a;
}
function dt(t, n) {
  return C(t, n, h.coordinate);
}
function C(t, n, e) {
  const o = t[n];
  if (o !== void 0) {
    if (typeof o != "number" || !Number.isFinite(o) || Math.abs(o) > e)
      throw new r(`Canvas shape ${n} must be a finite number within supported limits.`);
    return o;
  }
}
function f(t, n) {
  const e = t[n];
  if (e === void 0) return;
  if (typeof e != "string") throw new r(`Canvas shape ${n} must be a string.`);
  const o = n === "html" ? h.maxHtmlLength : n === "text" || n === "category" ? h.maxTextLength : h.maxShortStringLength;
  if (e.length > o) throw new r(`Canvas shape ${n} is too long.`);
  return e;
}
function ft(t, n) {
  const e = C(t, n, h.fontSizeMax);
  if (e !== void 0 && e < h.fontSizeMin)
    throw new r(`Canvas shape ${n} is below the supported minimum.`);
  return e;
}
function b(t, n) {
  const e = f(t, n);
  return e === void 0 ? void 0 : j(e);
}
function ut(t, n) {
  const e = f(t, n);
  return e === void 0 ? void 0 : G(e);
}
function A(t, n) {
  const e = t[n];
  if (e !== void 0) {
    if (typeof e != "boolean") throw new r(`Canvas shape ${n} must be a boolean.`);
    return e;
  }
}
function M(t, n) {
  const e = f(t, n);
  return e === void 0 ? void 0 : T(e);
}
function mt(t, n) {
  const e = t[n];
  if (e !== void 0) {
    if (typeof e != "string" || !_t(e))
      throw new r(`Canvas shape ${n} is not a supported color.`);
    return e;
  }
}
function pt(t, n) {
  const e = t[n];
  if (e !== void 0) {
    if (e !== "sans" && e !== "serif" && e !== "mono" && e !== "gothic" && e !== "korean" && e !== "chosunmyjo" && e !== "hdhyundai" && e !== "custom")
      throw new r(`Canvas shape ${n} is not a supported font.`);
    return e;
  }
}
function gt(t) {
  if (t === void 0 || t === "top" || t === "middle" || t === "bottom") return t;
  throw new r("Canvas shape verticalAlign is invalid.");
}
function wt(t, n) {
  const e = t[n];
  if (e !== void 0) {
    if (e !== "left" && e !== "center" && e !== "right")
      throw new r(`Canvas shape ${n} is invalid.`);
    return e;
  }
}
function vt(t, n) {
  const e = t[n];
  if (e !== void 0) {
    if (e !== "solid" && e !== "glass") throw new r(`Canvas shape ${n} is invalid.`);
    return e;
  }
}
function bt(t, n) {
  const e = t[n];
  if (e !== void 0) {
    if (e !== "solid" && e !== "dashed" && e !== "dotted")
      throw new r(`Canvas shape ${n} is invalid.`);
    return e;
  }
}
function S(t) {
  const n = t.strokeWidth;
  if (n !== void 0) {
    if (n !== 2 && n !== 4 && n !== 6 && n !== 8)
      throw new r("Canvas shape strokeWidth must be one of 2, 4, 6, or 8.");
    return n;
  }
}
function St(t) {
  const n = t.drawMode;
  if (n !== void 0) {
    if (n !== "pen" && n !== "highlighter")
      throw new r("Canvas drawMode must be pen or highlighter.");
    return n;
  }
}
function yt(t) {
  const n = t.inkStyle;
  if (n !== void 0) {
    if (n !== "raw" && n !== "smoothed")
      throw new r("Canvas inkStyle must be raw or smoothed.");
    return n;
  }
}
function m(t, n, e) {
  if (Object.prototype.hasOwnProperty.call(t, n))
    throw new r(`Canvas shape ${n} is not supported on ${e}.`);
}
function Ct(t, n) {
  const e = t.pressures;
  return !Array.isArray(e) || e.length !== n ? void 0 : e.every((a) => typeof a == "number" && Number.isFinite(a) && a >= 0 && a <= 1) ? e.slice() : void 0;
}
function xt(t, n) {
  if (Object.prototype.hasOwnProperty.call(t, "pressures"))
    throw new r(`Canvas shape pressures is not supported on ${n}.`);
}
function g(t) {
  if (Object.prototype.hasOwnProperty.call(t, "pressure"))
    throw new r("Canvas shapes do not support pressure data.");
}
function At(t, n) {
  const e = t[n];
  if (e !== void 0) {
    if (e !== "straight" && e !== "curved" && e !== "orthogonal")
      throw new r(`Canvas shape ${n} is invalid.`);
    return e;
  }
}
function Mt(t, n) {
  const e = t[n];
  if (e !== void 0) {
    if (e !== "elbow" && e !== "reverse" && e !== "u" && e !== "zigzag")
      throw new r(`Canvas shape ${n} is invalid.`);
    return e;
  }
}
function Ot(t, n) {
  const e = t[n];
  if (e !== void 0) {
    if (!Array.isArray(e) || e.length > 100)
      throw new r(`Canvas shape ${n} must be an array of at most 100 points.`);
    return e.map((o) => {
      if (!p(o)) throw new r(`Canvas shape ${n} points must be objects.`);
      const a = u(o, "x", n, h.coordinate), s = u(o, "y", n, h.coordinate);
      return { x: a, y: s };
    });
  }
}
function O(t, n) {
  const e = t[n];
  if (e !== void 0) {
    if (e !== "none" && e !== "arrow" && e !== "dot")
      throw new r(`Canvas shape ${n} is invalid.`);
    return e;
  }
}
function p(t) {
  return typeof t == "object" && t !== null;
}
const Lt = /* @__PURE__ */ new Set([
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
]), Nt = /* @__PURE__ */ new Set([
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
]), Tt = /* @__PURE__ */ new Set([
  "frame",
  "rect",
  "ellipse",
  "triangle",
  "diamond",
  "hexagon",
  "star"
]), Et = /* @__PURE__ */ new Set(["yellow", "pink", "purple", "blue", "green", "peach", "grey", "brand", "ink", "red"]);
function kt(t) {
  return Nt.has(t);
}
function It(t) {
  return Tt.has(t);
}
function _t(t) {
  return Et.has(t);
}
function $t(t) {
  throw new r(`Unhandled canvas command: ${String(t)}.`);
}
function Dt(t) {
  return t.replace(/<[^>]*>/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&nbsp;/g, " ");
}
function L(t) {
  return t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}
function Xt(t, n) {
  const e = L(n.trim());
  if (e.length === 0) return [];
  const o = [];
  for (const a of t.shapes) {
    const s = a.type !== "draw" && a.type !== "arrow";
    [
      a.text,
      a.html ? Dt(a.html) : void 0,
      a.fileName,
      a.category,
      ...s ? a.tags ?? [] : [],
      ...s ? (a.comments ?? []).map((c) => c.text) : []
    ].some((c) => c !== void 0 && L(c).includes(e)) && o.push(a.id);
  }
  return o;
}
function Pt(t) {
  const n = Math.min(t.x, t.x + t.w), e = Math.max(t.x, t.x + t.w), o = Math.min(t.y, t.y + t.h), a = Math.max(t.y, t.y + t.h);
  return { row: Math.floor((o + a) / 2 / 24), col: (n + e) / 2 };
}
function Kt(t, n, e) {
  const o = t.shapes.filter((a) => a.type !== "arrow").map((a) => ({ shape: a, rank: Pt(a) })).sort((a, s) => a.rank.row - s.rank.row || a.rank.col - s.rank.col || String(a.shape.id).localeCompare(String(s.shape.id)));
  if (o.length === 0) return null;
  if (n !== null) {
    const a = o.findIndex((s) => s.shape.id === n);
    if (a >= 0) {
      const s = e < 0 ? -1 : 1;
      return o[(a + s + o.length) % o.length].shape.id;
    }
  }
  return e < 0 ? o[o.length - 1].shape.id : o[0].shape.id;
}
const w = 1e-4;
function Zt(t, n, e, o) {
  var c;
  const a = [{ zoom: n, target: "all" }];
  e !== null && a.push({ zoom: e, target: "selection" }), a.push({ zoom: 1, target: "actual" });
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
function zt(t, n) {
  const e = Math.min(t.x, n.x), o = Math.min(t.y, n.y);
  return {
    x: e,
    y: o,
    width: Math.max(t.x + t.width, n.x + n.width) - e,
    height: Math.max(t.y + t.height, n.y + n.height) - o
  };
}
function Bt(t, n, e) {
  const o = zt(t, n), a = {
    x: o.x - o.width * 0.1,
    y: o.y - o.height * 0.1,
    width: o.width * 1.2,
    height: o.height * 1.2
  }, s = Math.min(e.width / Math.max(1, a.width), e.height / Math.max(1, a.height)), i = {
    x: (e.width - a.width * s) / 2,
    y: (e.height - a.height * s) / 2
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
  Rt as S,
  $ as a,
  Ut as b,
  T as c,
  Ht as d,
  h as e,
  N as f,
  Wt as g,
  Ft as h,
  p as i,
  Xt as j,
  Gt as k,
  R as l,
  Bt as m,
  Kt as n,
  jt as o,
  Vt as p,
  Zt as q,
  j as r,
  G as s,
  W as t,
  H as v
};
