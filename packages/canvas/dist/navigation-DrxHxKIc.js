const c = {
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
}, xt = [
  "rect",
  "ellipse",
  "triangle",
  "diamond",
  "hexagon",
  "star"
], Ct = {
  sans: { label: "고딕", stack: 'ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans KR", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif' },
  serif: { label: "명조", stack: 'ui-serif, "AppleMyungjo", "Noto Serif KR", "Noto Serif", "Batang", "Times New Roman", serif' },
  mono: { label: "모노", stack: 'ui-monospace, "SFMono-Regular", "JetBrains Mono", "D2Coding", "Consolas", "Courier New", monospace' },
  gothic: { label: "Gothic", stack: '"Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", "Pretendard", "Nanum Gothic", "Gulim", ui-sans-serif, sans-serif' },
  korean: { label: "Korean", stack: '"AppleMyungjo", "Noto Serif KR", "Noto Serif", "Batang", "Gungsuh", "GungsuhChe", ui-serif, serif' },
  chosunmyjo: { label: "조선일보명조", stack: '"조선일보명조", "AppleMyungjo", "Noto Serif KR", "Noto Serif", "NanumMyeongjo", ui-serif, serif' },
  hdhyundai: { label: "HD현대체", stack: '"HD현대체", "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", ui-sans-serif, sans-serif' },
  custom: { label: "직접입력", stack: "sans-serif" }
}, k = {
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
}, Ot = Object.keys(k);
function L(t) {
  var e, o;
  const a = t ?? ((o = (e = globalThis.crypto) == null ? void 0 : e.randomUUID) == null ? void 0 : o.call(e));
  if (!a)
    throw new r("Canvas shape IDs require a cryptographically secure random UUID.");
  if (a.trim().length === 0)
    throw new r("Canvas shape IDs cannot be empty.");
  return a;
}
class r extends Error {
  constructor(a) {
    super(a), this.code = "CANVAS_VALIDATION_ERROR", this.name = "CanvasValidationError";
  }
}
const $ = /* @__PURE__ */ new Set(["b", "strong", "i", "em", "u", "br", "div", "p", "ul", "ol", "li"]), z = /* @__PURE__ */ new Set(["http:", "https:", "blob:"]), P = /^(?:#[0-9a-f]{3,8}|(?:rgb|hsl)a?\([0-9.%\s,/+\-]+\)|[a-z][a-z0-9-]{0,31})$/i, T = 8;
function R(t) {
  if (!t) return "";
  if (t.length > c.maxHtmlLength)
    throw new r("Canvas rich text is too long.");
  return typeof document < "u" ? H(t) : G(t);
}
function W(t) {
  const a = t.trim();
  if (!a) throw new r("Canvas asset URLs cannot be empty.");
  if (a.startsWith("data:")) {
    const n = a.indexOf(","), s = a.slice(0, n), i = a.slice(n + 1);
    if (a.length <= 32 * 1024 * 1024 && ["data:image/png;base64", "data:image/jpeg;base64", "data:image/webp;base64"].includes(s) && i.length > 0 && i.length % 4 === 0 && /^[A-Za-z0-9+/]+={0,2}$/.test(i)) return a;
    throw new r("Canvas embedded assets must be bounded base64 PNG, JPEG, or WebP images.");
  }
  if (a.startsWith("/") || a.startsWith("./") || a.startsWith("../"))
    throw new r("Canvas asset URLs must use an explicit HTTP(S) or blob origin.");
  let e;
  try {
    e = new URL(a);
  } catch {
    throw new r("Canvas asset URLs must be absolute HTTP(S)/blob URLs or relative paths.");
  }
  if (!z.has(e.protocol))
    throw new r(`Canvas asset URL protocol is not supported: ${e.protocol}`);
  const o = F(_(e.pathname));
  if ((e.protocol === "http:" || e.protocol === "https:") && (o === "/api" || o.startsWith("/api/")))
    throw new r("Canvas asset URLs cannot target application API routes.");
  return e.toString();
}
function _(t) {
  let a = t;
  for (let e = 0; e < T; e += 1) {
    let o;
    try {
      o = decodeURIComponent(a);
    } catch {
      throw new r("Canvas asset URLs cannot contain malformed escapes.");
    }
    if (o === a) return a;
    a = o;
  }
  throw new r("Canvas asset URLs contain too many encoded path layers.");
}
function F(t) {
  const a = t.replace(/[\\/]+/g, "/").split("/"), e = [];
  for (const o of a)
    if (!(!o || o === ".")) {
      if (o === "..") {
        e.pop();
        continue;
      }
      e.push(o);
    }
  return `/${e.join("/")}`.toLowerCase();
}
function U(t) {
  const a = t.trim();
  if (!a || a.length > 64 || !P.test(a))
    throw new r("Canvas colors must be simple CSS color values.");
  return a;
}
function j(t) {
  if (/[{};<>\\]/.test(t))
    throw new r("Canvas font families must contain font names only.");
  const a = t.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, 120);
  if (!a || a.includes("url(") || a.includes("/*"))
    throw new r("Canvas font families must contain font names only.");
  return a;
}
function H(t) {
  const a = document.createElement("template");
  return a.innerHTML = t, y(a.content, void 0, 0);
}
function y(t, a, e = 0) {
  if (e > c.maxHtmlDepth)
    throw new r("Canvas rich text nesting is too deep.");
  let o = "";
  return t.childNodes.forEach((n) => {
    if (n.nodeType === Node.TEXT_NODE) {
      o += D(n.textContent ?? "");
      return;
    }
    if (n.nodeType !== Node.ELEMENT_NODE) return;
    const s = n;
    if (!$.has(s.tagName.toLowerCase())) {
      o += y(s, void 0, e + 1);
      return;
    }
    const i = s.tagName.toLowerCase();
    if (i === "br") {
      o += "<br>";
      return;
    }
    const d = (a === "ul" || a === "ol") && (i === "ul" || i === "ol");
    d && (o += "<li>");
    const l = i === "ul" && s.dataset.listStyle === "dash" ? ' data-list-style="dash"' : "";
    o += `<${i}${l}>${y(s, i, e + 1)}</${i}>`, d && (o += "</li>");
  }), o;
}
function G(t) {
  var s;
  const a = /<!--[\s\S]*?-->|<\/?[a-z][^>]*>|[^<]+/gi;
  let e = "", o;
  const n = [];
  for (; (o = a.exec(t)) !== null; ) {
    const i = o[0];
    if (i.startsWith("<!--")) continue;
    if (!i.startsWith("<")) {
      e += D(i);
      continue;
    }
    const d = /^<\/?\s*([a-z0-9]+)[^>]*>$/i.exec(i);
    if (!d) continue;
    const l = d[1].toLowerCase();
    if (!$.has(l)) continue;
    if (l === "br") {
      i.startsWith("</") || (e += "<br>");
      continue;
    }
    if (i.startsWith("</")) {
      e += `</${l}>`;
      const v = n.pop();
      v != null && v.wrapsNestedList && (e += "</li>");
      continue;
    }
    const f = (s = n.at(-1)) == null ? void 0 : s.tag;
    if (n.length >= c.maxHtmlDepth)
      throw new r("Canvas rich text nesting is too deep.");
    const C = (f === "ul" || f === "ol") && (l === "ul" || l === "ol");
    C && (e += "<li>");
    const I = l === "ul" && /data-list-style\s*=\s*["']dash["']/i.test(i) ? ' data-list-style="dash"' : "";
    e += `<${l}${I}>`, n.push({ tag: l, wrapsNestedList: C });
  }
  return e;
}
function D(t) {
  return t.replace(/[&<>\"]/g, (a) => a === "&" ? "&amp;" : a === "<" ? "&lt;" : a === ">" ? "&gt;" : "&quot;");
}
function At(t = {}) {
  return {
    id: t.id ?? "local-document",
    version: 1,
    shapes: [...t.shapes ?? []]
  };
}
function Mt(t, a) {
  switch (a.type) {
    case "createShapes":
      return { ...t, shapes: [...t.shapes, ...a.shapes] };
    case "moveShapes": {
      const e = new Set(a.ids), o = new Set(t.shapes.filter((n) => !n.locked).map((n) => n.id));
      return {
        ...t,
        shapes: t.shapes.map(
          (n) => !n.locked && (e.has(n.id) || n.parentId !== void 0 && e.has(n.parentId) && o.has(n.parentId)) ? { ...n, x: n.x + a.dx, y: n.y + a.dy } : n
        )
      };
    }
    case "deleteShapes": {
      const e = new Set(t.shapes.filter((o) => !o.locked && a.ids.includes(o.id)).map((o) => o.id));
      return {
        ...t,
        shapes: t.shapes.filter((o) => e.has(o.id) || o.parentId && e.has(o.parentId) ? !1 : o.type !== "arrow" ? !0 : !(o.fromId && e.has(o.fromId)) && !(o.toId && e.has(o.toId)))
      };
    }
    case "lockShapes": {
      const e = new Set(a.ids);
      return {
        ...t,
        shapes: t.shapes.map(
          (o) => e.has(o.id) ? { ...o, locked: a.locked || void 0 } : o
        )
      };
    }
    default:
      return vt(a);
  }
}
function Nt(t, a) {
  return {
    version: "canvas-v1",
    shapes: [...t.shapes],
    camera: { ...a }
  };
}
function Lt(t) {
  if (!p(t)) throw new r("Canvas shape must be an object.");
  return E(t);
}
function $t(t) {
  if (!p(t))
    throw new r("Canvas snapshot must be an object.");
  if (t.version !== "canvas-v1")
    throw new r(`Unsupported canvas snapshot version: ${String(t.version)}.`);
  if (!Array.isArray(t.shapes))
    throw new r("Canvas snapshot shapes must be an array.");
  if (t.shapes.length > c.maxShapes)
    throw new r(`Canvas snapshots cannot contain more than ${c.maxShapes} shapes.`);
  if (!p(t.camera))
    throw new r("Canvas snapshot camera must be an object.");
  const a = V(t.camera);
  return {
    version: "canvas-v1",
    shapes: t.shapes.map(E),
    camera: a
  };
}
function V(t) {
  const a = u(t, "x", "camera", c.coordinate), e = u(t, "y", "camera", c.coordinate), o = u(t, "z", "camera", c.cameraZoomMax);
  if (o < c.cameraZoomMin)
    throw new r("Canvas camera zoom is below the supported minimum.");
  return { x: a, y: e, z: o };
}
function E(t) {
  if (!p(t)) throw new r("Canvas shape must be an object.");
  const a = t.id, e = t.type;
  if (typeof a != "string" || a.trim().length === 0)
    throw new r("Canvas shape ID must be a non-empty string.");
  if (a.length > c.maxShortStringLength)
    throw new r("Canvas shape ID is too long.");
  if (typeof e != "string" || !ht.has(e))
    throw new r(`Unsupported canvas shape type: ${String(e)}.`);
  const o = u(t, "x", "shape", c.coordinate), n = u(t, "y", "shape", c.coordinate), s = u(t, "w", "shape", c.coordinate), i = u(t, "h", "shape", c.coordinate), d = K(t, a, o, n, s, i);
  if (e !== "draw" && m(t, "inkStyle", e), e === "draw") {
    if (!Array.isArray(t.points)) throw new r("Draw shapes require points.");
    w(t);
    const l = Y(t.points);
    return {
      ...d,
      type: "draw",
      points: l,
      strokeWidth: S(t),
      drawMode: nt(t),
      inkStyle: rt(t),
      pressures: st(t, l.length)
    };
  }
  if (it(t, e), e === "arrow")
    return m(t, "drawMode", e), w(t), {
      ...d,
      type: "arrow",
      strokeWidth: S(t),
      fromId: A(t, "fromId"),
      toId: A(t, "toId"),
      bend: x(t, "bend", c.coordinate),
      routing: lt(t, "routing"),
      orthogonalVariant: ct(t, "orthogonalVariant"),
      orthogonalWaypoints: dt(t, "orthogonalWaypoints"),
      arrowStart: M(t, "arrowStart"),
      arrowEnd: M(t, "arrowEnd")
    };
  if (e === "image")
    return m(t, "strokeWidth", e), m(t, "drawMode", e), w(t), { ...d, type: "image" };
  if (!pt(e))
    throw new r(`Unsupported canvas shape type: ${e}.`);
  return m(t, "drawMode", e), w(t), wt(e) ? { ...d, type: e, strokeWidth: S(t) } : (m(t, "strokeWidth", e), { ...d, type: e });
}
function K(t, a, e, o, n, s) {
  return {
    id: L(a),
    x: e,
    y: o,
    w: n,
    h: s,
    // false is the default; it parses but is never written back out.
    locked: O(t, "locked") || void 0,
    rotation: q(t, "rotation"),
    groupId: h(t, "groupId"),
    parentId: h(t, "parentId"),
    html: Z(t, "html"),
    text: h(t, "text"),
    color: Q(t, "color"),
    src: B(t, "src"),
    fileName: h(t, "fileName"),
    category: h(t, "category"),
    cardStyle: at(t, "cardStyle"),
    fontSize: X(t, "fontSize"),
    fontFamily: tt(t, "fontFamily"),
    customFontFamily: J(t, "customFontFamily"),
    textAlign: et(t, "textAlign"),
    manualSize: O(t, "manualSize"),
    fillColor: b(t, "fillColor"),
    strokeColor: b(t, "strokeColor"),
    textColor: b(t, "textColor"),
    strokeStyle: ot(t, "strokeStyle")
  };
}
function B(t, a) {
  const e = t[a], o = typeof e == "string" && e.startsWith("data:") ? e : h(t, a);
  return o === void 0 ? void 0 : W(o);
}
function Z(t, a) {
  const e = h(t, a);
  return e === void 0 ? void 0 : R(e);
}
function Y(t) {
  if (t.length > c.maxDrawPoints)
    throw new r(`Draw shapes cannot contain more than ${c.maxDrawPoints} points.`);
  return t.map((a) => {
    if (!Array.isArray(a) || a.length !== 2)
      throw new r("Draw points must contain two coordinates.");
    const [e, o] = a;
    if (typeof e != "number" || !Number.isFinite(e) || Math.abs(e) > c.coordinate || typeof o != "number" || !Number.isFinite(o) || Math.abs(o) > c.coordinate)
      throw new r("Draw point coordinates must be finite numbers.");
    return [e, o];
  });
}
function u(t, a, e, o) {
  const n = t[a];
  if (typeof n != "number" || !Number.isFinite(n) || Math.abs(n) > o)
    throw new r(`Canvas ${e} ${a} must be a finite number within supported limits.`);
  return n;
}
function q(t, a) {
  return x(t, a, c.coordinate);
}
function x(t, a, e) {
  const o = t[a];
  if (o !== void 0) {
    if (typeof o != "number" || !Number.isFinite(o) || Math.abs(o) > e)
      throw new r(`Canvas shape ${a} must be a finite number within supported limits.`);
    return o;
  }
}
function h(t, a) {
  const e = t[a];
  if (e === void 0) return;
  if (typeof e != "string") throw new r(`Canvas shape ${a} must be a string.`);
  const o = a === "html" ? c.maxHtmlLength : a === "text" || a === "category" ? c.maxTextLength : c.maxShortStringLength;
  if (e.length > o) throw new r(`Canvas shape ${a} is too long.`);
  return e;
}
function X(t, a) {
  const e = x(t, a, c.fontSizeMax);
  if (e !== void 0 && e < c.fontSizeMin)
    throw new r(`Canvas shape ${a} is below the supported minimum.`);
  return e;
}
function b(t, a) {
  const e = h(t, a);
  return e === void 0 ? void 0 : U(e);
}
function J(t, a) {
  const e = h(t, a);
  return e === void 0 ? void 0 : j(e);
}
function O(t, a) {
  const e = t[a];
  if (e !== void 0) {
    if (typeof e != "boolean") throw new r(`Canvas shape ${a} must be a boolean.`);
    return e;
  }
}
function A(t, a) {
  const e = h(t, a);
  return e === void 0 ? void 0 : L(e);
}
function Q(t, a) {
  const e = t[a];
  if (e !== void 0) {
    if (typeof e != "string" || !gt(e))
      throw new r(`Canvas shape ${a} is not a supported color.`);
    return e;
  }
}
function tt(t, a) {
  const e = t[a];
  if (e !== void 0) {
    if (e !== "sans" && e !== "serif" && e !== "mono" && e !== "gothic" && e !== "korean" && e !== "chosunmyjo" && e !== "hdhyundai" && e !== "custom")
      throw new r(`Canvas shape ${a} is not a supported font.`);
    return e;
  }
}
function et(t, a) {
  const e = t[a];
  if (e !== void 0) {
    if (e !== "left" && e !== "center" && e !== "right")
      throw new r(`Canvas shape ${a} is invalid.`);
    return e;
  }
}
function at(t, a) {
  const e = t[a];
  if (e !== void 0) {
    if (e !== "solid" && e !== "glass") throw new r(`Canvas shape ${a} is invalid.`);
    return e;
  }
}
function ot(t, a) {
  const e = t[a];
  if (e !== void 0) {
    if (e !== "solid" && e !== "dashed" && e !== "dotted")
      throw new r(`Canvas shape ${a} is invalid.`);
    return e;
  }
}
function S(t) {
  const a = t.strokeWidth;
  if (a !== void 0) {
    if (a !== 2 && a !== 4 && a !== 6 && a !== 8)
      throw new r("Canvas shape strokeWidth must be one of 2, 4, 6, or 8.");
    return a;
  }
}
function nt(t) {
  const a = t.drawMode;
  if (a !== void 0) {
    if (a !== "pen" && a !== "highlighter")
      throw new r("Canvas drawMode must be pen or highlighter.");
    return a;
  }
}
function rt(t) {
  const a = t.inkStyle;
  if (a !== void 0) {
    if (a !== "raw" && a !== "smoothed")
      throw new r("Canvas inkStyle must be raw or smoothed.");
    return a;
  }
}
function m(t, a, e) {
  if (Object.prototype.hasOwnProperty.call(t, a))
    throw new r(`Canvas shape ${a} is not supported on ${e}.`);
}
function st(t, a) {
  const e = t.pressures;
  return !Array.isArray(e) || e.length !== a ? void 0 : e.every((n) => typeof n == "number" && Number.isFinite(n) && n >= 0 && n <= 1) ? e.slice() : void 0;
}
function it(t, a) {
  if (Object.prototype.hasOwnProperty.call(t, "pressures"))
    throw new r(`Canvas shape pressures is not supported on ${a}.`);
}
function w(t) {
  if (Object.prototype.hasOwnProperty.call(t, "pressure"))
    throw new r("Canvas shapes do not support pressure data.");
}
function lt(t, a) {
  const e = t[a];
  if (e !== void 0) {
    if (e !== "straight" && e !== "curved" && e !== "orthogonal")
      throw new r(`Canvas shape ${a} is invalid.`);
    return e;
  }
}
function ct(t, a) {
  const e = t[a];
  if (e !== void 0) {
    if (e !== "elbow" && e !== "reverse" && e !== "u" && e !== "zigzag")
      throw new r(`Canvas shape ${a} is invalid.`);
    return e;
  }
}
function dt(t, a) {
  const e = t[a];
  if (e !== void 0) {
    if (!Array.isArray(e) || e.length > 100)
      throw new r(`Canvas shape ${a} must be an array of at most 100 points.`);
    return e.map((o) => {
      if (!p(o)) throw new r(`Canvas shape ${a} points must be objects.`);
      const n = u(o, "x", a, c.coordinate), s = u(o, "y", a, c.coordinate);
      return { x: n, y: s };
    });
  }
}
function M(t, a) {
  const e = t[a];
  if (e !== void 0) {
    if (e !== "none" && e !== "arrow" && e !== "dot")
      throw new r(`Canvas shape ${a} is invalid.`);
    return e;
  }
}
function p(t) {
  return typeof t == "object" && t !== null;
}
const ht = /* @__PURE__ */ new Set([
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
]), ft = /* @__PURE__ */ new Set([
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
]), ut = /* @__PURE__ */ new Set([
  "frame",
  "rect",
  "ellipse",
  "triangle",
  "diamond",
  "hexagon",
  "star"
]), mt = /* @__PURE__ */ new Set(["yellow", "pink", "purple", "blue", "green", "peach", "grey", "brand", "ink", "red"]);
function pt(t) {
  return ft.has(t);
}
function wt(t) {
  return ut.has(t);
}
function gt(t) {
  return mt.has(t);
}
function vt(t) {
  throw new r(`Unhandled canvas command: ${String(t)}.`);
}
function bt(t) {
  return t.replace(/<[^>]*>/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&nbsp;/g, " ");
}
function N(t) {
  return t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}
function Dt(t, a) {
  const e = N(a.trim());
  if (e.length === 0) return [];
  const o = [];
  for (const n of t.shapes)
    [n.text, n.html ? bt(n.html) : void 0, n.fileName, n.category].some((i) => i !== void 0 && N(i).includes(e)) && o.push(n.id);
  return o;
}
function St(t) {
  const a = Math.min(t.x, t.x + t.w), e = Math.max(t.x, t.x + t.w), o = Math.min(t.y, t.y + t.h), n = Math.max(t.y, t.y + t.h);
  return { row: Math.floor((o + n) / 2 / 24), col: (a + e) / 2 };
}
function Et(t, a, e) {
  const o = t.shapes.filter((n) => n.type !== "arrow").map((n) => ({ shape: n, rank: St(n) })).sort((n, s) => n.rank.row - s.rank.row || n.rank.col - s.rank.col || String(n.shape.id).localeCompare(String(s.shape.id)));
  if (o.length === 0) return null;
  if (a !== null) {
    const n = o.findIndex((s) => s.shape.id === a);
    if (n >= 0) {
      const s = e < 0 ? -1 : 1;
      return o[(n + s + o.length) % o.length].shape.id;
    }
  }
  return e < 0 ? o[o.length - 1].shape.id : o[0].shape.id;
}
const g = 1e-4;
function It(t, a, e, o) {
  var d;
  const n = [{ zoom: a, target: "all" }];
  e !== null && n.push({ zoom: e, target: "selection" }), n.push({ zoom: 1, target: "actual" });
  const s = { selection: 0, all: 1, actual: 2 };
  n.sort((l, f) => Math.abs(l.zoom - f.zoom) <= g ? s[l.target] - s[f.target] : l.zoom - f.zoom);
  const i = [];
  for (const l of n) {
    const f = i[i.length - 1];
    f && Math.abs(f.zoom - l.zoom) <= g || i.push(l);
  }
  if (o > 0) return ((d = i.find((l) => l.zoom > t + g)) == null ? void 0 : d.target) ?? null;
  if (o < 0) {
    for (let l = i.length - 1; l >= 0; l--)
      if (i[l].zoom < t - g) return i[l].target;
  }
  return null;
}
function yt(t, a) {
  const e = Math.min(t.x, a.x), o = Math.min(t.y, a.y);
  return {
    x: e,
    y: o,
    width: Math.max(t.x + t.width, a.x + a.width) - e,
    height: Math.max(t.y + t.height, a.y + a.height) - o
  };
}
function kt(t, a, e) {
  const o = yt(t, a), n = {
    x: o.x - o.width * 0.1,
    y: o.y - o.height * 0.1,
    width: o.width * 1.2,
    height: o.height * 1.2
  }, s = Math.min(e.width / Math.max(1, n.width), e.height / Math.max(1, n.height)), i = {
    x: (e.width - n.width * s) / 2,
    y: (e.height - n.height * s) / 2
  };
  return {
    world: n,
    scale: s,
    origin: i,
    toMinimap: (d) => ({
      x: i.x + (d.x - n.x) * s,
      y: i.y + (d.y - n.y) * s,
      width: d.width * s,
      height: d.height * s
    }),
    toWorld: (d) => ({
      x: n.x + (d.x - i.x) / s,
      y: n.y + (d.y - i.y) / s
    })
  };
}
export {
  r as C,
  xt as S,
  k as a,
  Ot as b,
  L as c,
  Ct as d,
  c as e,
  Mt as f,
  At as g,
  Dt as h,
  p as i,
  Lt as j,
  R as k,
  Nt as l,
  kt as m,
  Et as n,
  It as o,
  $t as p,
  U as q,
  j as s,
  W as v
};
