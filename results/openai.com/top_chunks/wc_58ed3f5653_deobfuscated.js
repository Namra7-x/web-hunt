(globalThis.TURBOPACK ||= []).push([typeof document == "object" ? document.currentScript : undefined, 564423, e => {
  "use strict";

  e.s(["ZodStringFormat", () => ao, "any", () => aN, "array", () => aL, "boolean", () => aO, "custom", () => il, "discriminatedUnion", () => aG, "enum", () => aQ, "instanceof", () => iu, "lazy", () => io, "literal", () => a1, "never", () => aF, "null", () => aj, "number", () => aS, "object", () => aV, "record", () => aY, "strictObject", () => aB, "string", () => ai, "union", () => aJ, "unknown", () => aC], 849881);
  var t;
  var r;
  var n;
  var a;
  var i;
  var o;
  var s;
  var l;
  var u;
  var c;
  var d;
  var p;
  var f;
  var h;
  var m;
  var y;
  var g;
  var v;
  var _;
  var b;
  var w;
  var k;
  var z;
  var E;
  var I;
  var x;
  var S;
  var T = e.i(792082);
  var A = e.i(138914);
  var P = e.i(669860);
  var O = e.i(735579);
  var $ = "vercel.ai.error";
  var j = Symbol.for($);
  var Z = class e extends Error {
    constructor({
      name: e,
      message: t,
      cause: r
    }) {
      super(t);
      this[a] = true;
      this.name = e;
      this.cause = r;
    }
    static isInstance(t) {
      return e.hasMarker(t, $);
    }
    static hasMarker(e, t) {
      let r = Symbol.for(t);
      return e != null && typeof e == "object" && r in e && typeof e[r] == "boolean" && e[r] === true;
    }
  };
  a = j;
  var N = Z;
  var R = "AI_APICallError";
  var C = `vercel.ai.error.${R}`;
  var M = Symbol.for(C);
  var F = class extends N {
    constructor({
      message: e,
      url: t,
      requestBodyValues: r,
      statusCode: n,
      responseHeaders: a,
      responseBody: o,
      cause: s,
      isRetryable: l = n != null && (n === 408 || n === 409 || n === 429 || n >= 500),
      data: u
    }) {
      super({
        name: R,
        message: e,
        cause: s
      });
      this[i] = true;
      this.url = t;
      this.requestBodyValues = r;
      this.statusCode = n;
      this.responseHeaders = a;
      this.responseBody = o;
      this.isRetryable = l;
      this.data = u;
    }
    static isInstance(e) {
      return N.hasMarker(e, C);
    }
  };
  i = M;
  var D = "AI_EmptyResponseBodyError";
  var L = `vercel.ai.error.${D}`;
  var U = Symbol.for(L);
  var V = class extends N {
    constructor({
      message: e = "Empty response body"
    } = {}) {
      super({
        name: D,
        message: e
      });
      this[o] = true;
    }
    static isInstance(e) {
      return N.hasMarker(e, L);
    }
  };
  function B(e) {
    if (e == null) {
      return "unknown error";
    } else if (typeof e == "string") {
      return e;
    } else if (e instanceof Error) {
      return e.message;
    } else {
      return JSON.stringify(e);
    }
  }
  o = U;
  var K = "AI_InvalidArgumentError";
  var J = `vercel.ai.error.${K}`;
  var W = Symbol.for(J);
  var G = class extends N {
    constructor({
      message: e,
      cause: t,
      argument: r
    }) {
      super({
        name: K,
        message: e,
        cause: t
      });
      this[s] = true;
      this.argument = r;
    }
    static isInstance(e) {
      return N.hasMarker(e, J);
    }
  };
  s = W;
  Symbol.for("vercel.ai.error.AI_InvalidPromptError");
  Symbol.for("vercel.ai.error.AI_InvalidResponseDataError");
  var q = "AI_JSONParseError";
  var H = `vercel.ai.error.${q}`;
  var Y = Symbol.for(H);
  var X = class extends N {
    constructor({
      text: e,
      cause: t
    }) {
      super({
        name: q,
        message: `JSON parsing failed: Text: ${e}.
Error message: ${B(t)}`,
        cause: t
      });
      this[l] = true;
      this.text = e;
    }
    static isInstance(e) {
      return N.hasMarker(e, H);
    }
  };
  l = Y;
  Symbol.for("vercel.ai.error.AI_LoadAPIKeyError");
  Symbol.for("vercel.ai.error.AI_LoadSettingError");
  Symbol.for("vercel.ai.error.AI_NoContentGeneratedError");
  Symbol.for("vercel.ai.error.AI_NoSuchModelError");
  Symbol.for("vercel.ai.error.AI_TooManyEmbeddingValuesForCallError");
  var Q = "AI_TypeValidationError";
  var ee = `vercel.ai.error.${Q}`;
  var et = Symbol.for(ee);
  var er = class e extends N {
    constructor({
      value: e,
      cause: t
    }) {
      super({
        name: Q,
        message: `Type validation failed: Value: ${JSON.stringify(e)}.
Error message: ${B(t)}`,
        cause: t
      });
      this[u] = true;
      this.value = e;
    }
    static isInstance(e) {
      return N.hasMarker(e, ee);
    }
    static wrap({
      value: t,
      cause: r
    }) {
      if (e.isInstance(r) && r.value === t) {
        return r;
      } else {
        return new e({
          value: t,
          cause: r
        });
      }
    }
  };
  u = et;
  Symbol.for("vercel.ai.error.AI_UnsupportedFunctionalityError");
  class en extends Error {
    constructor(e, t) {
      super(e);
      this.name = "ParseError";
      this.type = t.type;
      this.field = t.field;
      this.value = t.value;
      this.line = t.line;
    }
  }
  function ea(e) {}
  function ei(e, t, r) {
    return r === 100 && e.charCodeAt(t + 1) === 97 && e.charCodeAt(t + 2) === 116 && e.charCodeAt(t + 3) === 97 && e.charCodeAt(t + 4) === 58;
  }
  function eo(e, t, r) {
    return r === 101 && e.charCodeAt(t + 1) === 118 && e.charCodeAt(t + 2) === 101 && e.charCodeAt(t + 3) === 110 && e.charCodeAt(t + 4) === 116 && e.charCodeAt(t + 5) === 58;
  }
  class es extends TransformStream {
    constructor({
      onError: e,
      onRetry: t,
      onComment: r
    } = {}) {
      let n;
      super({
        start(a) {
          n = function (e) {
            if (typeof e == "function") {
              throw TypeError("`callbacks` must be an object, got a function instead. Did you mean `{onEvent: fn}`?");
            }
            let {
              onEvent: t = ea,
              onError: r = ea,
              onRetry: n = ea,
              onComment: a
            } = e;
            let i = [];
            let o = true;
            let s;
            let l = "";
            let u = 0;
            let c;
            function d(e) {
              let r = 0;
              if (e.indexOf("\r") === -1) {
                let n = e.indexOf(`
`, r);
                while (n !== -1) {
                  if (r === n) {
                    if (u > 0) {
                      t({
                        id: s,
                        event: c,
                        data: l
                      });
                    }
                    s = undefined;
                    l = "";
                    u = 0;
                    c = undefined;
                    r = n + 1;
                    n = e.indexOf(`
`, r);
                    continue;
                  }
                  let a = e.charCodeAt(r);
                  if (ei(e, r, a)) {
                    let a = e.charCodeAt(r + 5) === 32 ? r + 6 : r + 5;
                    let i = e.slice(a, n);
                    if (u === 0 && e.charCodeAt(n + 1) === 10) {
                      t({
                        id: s,
                        event: c,
                        data: i
                      });
                      s = undefined;
                      l = "";
                      c = undefined;
                      r = n + 2;
                      n = e.indexOf(`
`, r);
                      continue;
                    }
                    l = u === 0 ? i : `${l}
${i}`;
                    u++;
                  } else if (eo(e, r, a)) {
                    c = e.slice(e.charCodeAt(r + 6) === 32 ? r + 7 : r + 6, n) || undefined;
                  } else {
                    p(e, r, n);
                  }
                  r = n + 1;
                  n = e.indexOf(`
`, r);
                }
                return e.slice(r);
              }
              while (r < e.length) {
                let t = e.indexOf("\r", r);
                let n = e.indexOf(`
`, r);
                let a = -1;
                if (t !== -1 && n !== -1) {
                  a = t < n ? t : n;
                } else if (t !== -1) {
                  a = t === e.length - 1 ? -1 : t;
                } else if (n !== -1) {
                  a = n;
                }
                if (a === -1) {
                  break;
                }
                p(e, r, a);
                r = a + 1;
                if (e.charCodeAt(r - 1) === 13 && e.charCodeAt(r) === 10) {
                  r++;
                }
              }
              return e.slice(r);
            }
            function p(e, r, n) {
              if (r === n) {
                if (u > 0) {
                  t({
                    id: s,
                    event: c,
                    data: l
                  });
                }
                s = undefined;
                l = "";
                u = 0;
                c = undefined;
                return;
              }
              let i = e.charCodeAt(r);
              if (ei(e, r, i)) {
                let t = e.charCodeAt(r + 5) === 32 ? r + 6 : r + 5;
                let a = e.slice(t, n);
                l = u === 0 ? a : `${l}
${a}`;
                u++;
                return;
              }
              if (eo(e, r, i)) {
                c = e.slice(e.charCodeAt(r + 6) === 32 ? r + 7 : r + 6, n) || undefined;
                return;
              }
              if (i === 105 && e.charCodeAt(r + 1) === 100 && e.charCodeAt(r + 2) === 58) {
                let t = e.slice(e.charCodeAt(r + 3) === 32 ? r + 4 : r + 3, n);
                s = t.includes("\0") ? undefined : t;
                return;
              }
              if (i === 58) {
                if (a) {
                  a(e.slice(r, n).slice(e.charCodeAt(r + 1) === 32 ? 2 : 1));
                }
                return;
              }
              let o = e.slice(r, n);
              let d = o.indexOf(":");
              if (d === -1) {
                f(o, "", o);
                return;
              }
              let p = o.slice(0, d);
              let h = o.charCodeAt(d + 1) === 32 ? 2 : 1;
              f(p, o.slice(d + h), o);
            }
            function f(e, t, a) {
              switch (e) {
                case "event":
                  c = t || undefined;
                  break;
                case "data":
                  l = u === 0 ? t : `${l}
${t}`;
                  u++;
                  break;
                case "id":
                  s = t.includes("\0") ? undefined : t;
                  break;
                case "retry":
                  if (/^\d+$/.test(t)) {
                    n(parseInt(t, 10));
                  } else {
                    r(new en(`Invalid \`retry\` value: "${t}"`, {
                      type: "invalid-retry",
                      value: t,
                      line: a
                    }));
                  }
                  break;
                default:
                  r(new en(`Unknown field "${e.length > 20 ? `${e.slice(0, 20)}…` : e}"`, {
                    type: "unknown-field",
                    field: e,
                    value: t,
                    line: a
                  }));
              }
            }
            return {
              feed: function (e) {
                if (o) {
                  o = false;
                  if (e.charCodeAt(0) === 239 && e.charCodeAt(1) === 187 && e.charCodeAt(2) === 191) {
                    e = e.slice(3);
                  }
                }
                if (i.length === 0) {
                  let t = d(e);
                  if (t !== "") {
                    i.push(t);
                  }
                  return;
                }
                if (e.indexOf(`
`) === -1 && e.indexOf("\r") === -1) {
                  i.push(e);
                  return;
                }
                i.push(e);
                let t = i.join("");
                i.length = 0;
                let r = d(t);
                if (r !== "") {
                  i.push(r);
                }
              },
              reset: function (e = {}) {
                if (e.consume && i.length > 0) {
                  let e = i.join("");
                  p(e, 0, e.length);
                }
                o = true;
                s = undefined;
                l = "";
                u = 0;
                c = undefined;
                i.length = 0;
              }
            };
          }({
            onEvent: e => {
              a.enqueue(e);
            },
            onError(t) {
              if (e === "terminate") {
                a.error(t);
              } else if (typeof e == "function") {
                e(t);
              }
            },
            onRetry: t,
            onComment: r
          });
        },
        transform(e) {
          n.feed(e);
        }
      });
    }
  }
  function el(e, t, r) {
    function n(r, n) {
      var a;
      Object.defineProperty(r, "_zod", {
        value: r._zod ?? {},
        enumerable: false
      });
      (a = r._zod).traits ?? (a.traits = new Set());
      r._zod.traits.add(e);
      t(r, n);
      for (let i in o.prototype) {
        if (!(i in r)) {
          Object.defineProperty(r, i, {
            value: o.prototype[i].bind(r)
          });
        }
      }
      r._zod.constr = o;
      r._zod.def = n;
    }
    let a = r?.Parent ?? Object;
    class i extends a {}
    function o(e) {
      var t;
      let a = r?.Parent ? new i() : this;
      n(a, e);
      (t = a._zod).deferred ?? (t.deferred = []);
      for (let r of a._zod.deferred) {
        r();
      }
      return a;
    }
    Object.defineProperty(i, "name", {
      value: e
    });
    Object.defineProperty(o, "init", {
      value: n
    });
    Object.defineProperty(o, Symbol.hasInstance, {
      value: t => !!r?.Parent && t instanceof r.Parent || t?._zod?.traits?.has(e)
    });
    Object.defineProperty(o, "name", {
      value: e
    });
    return o;
  }
  Object.freeze({
    status: "aborted"
  });
  Symbol("zod_brand");
  class eu extends Error {
    constructor() {
      super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
    }
  }
  let ec = {};
  function ed(e) {
    if (e) {
      Object.assign(ec, e);
    }
    return ec;
  }
  function ep(e) {
    let t = Object.values(e).filter(e => typeof e == "number");
    return Object.entries(e).filter(([e, r]) => t.indexOf(+e) === -1).map(([e, t]) => t);
  }
  function ef(e, t) {
    if (typeof t == "bigint") {
      return t.toString();
    } else {
      return t;
    }
  }
  function eh(e) {
    return {
      get value() {
        {
          let t = e();
          Object.defineProperty(this, "value", {
            value: t
          });
          return t;
        }
      }
    };
  }
  function em(e) {
    return e == null;
  }
  function ey(e) {
    let t = +!!e.startsWith("^");
    let r = e.endsWith("$") ? e.length - 1 : e.length;
    return e.slice(t, r);
  }
  function eg(e, t) {
    let r = (e.toString().split(".")[1] || "").length;
    let n = (t.toString().split(".")[1] || "").length;
    let a = r > n ? r : n;
    return Number.parseInt(e.toFixed(a).replace(".", "")) % Number.parseInt(t.toFixed(a).replace(".", "")) / 10 ** a;
  }
  function ev(e, t, r) {
    Object.defineProperty(e, t, {
      get() {
        {
          let n = r();
          e[t] = n;
          return n;
        }
      },
      set(r) {
        Object.defineProperty(e, t, {
          value: r
        });
      },
      configurable: true
    });
  }
  function e_(e, t, r) {
    Object.defineProperty(e, t, {
      value: r,
      writable: true,
      enumerable: true,
      configurable: true
    });
  }
  function eb(e) {
    return JSON.stringify(e);
  }
  let ew = Error.captureStackTrace ? Error.captureStackTrace : (...e) => {};
  function ek(e) {
    return typeof e == "object" && e !== null && !Array.isArray(e);
  }
  let ez = eh(() => {
    if (typeof navigator !== "undefined" && navigator?.userAgent?.includes("Cloudflare")) {
      return false;
    }
    try {
      Function("");
      return true;
    } catch (e) {
      return false;
    }
  });
  function eE(e) {
    if (ek(e) === false) {
      return false;
    }
    let t = e.constructor;
    if (t === undefined) {
      return true;
    }
    let r = t.prototype;
    return ek(r) !== false && Object.prototype.hasOwnProperty.call(r, "isPrototypeOf") !== false;
  }
  let eI = new Set(["string", "number", "symbol"]);
  let ex = new Set(["string", "number", "bigint", "boolean", "symbol", "undefined"]);
  function eS(e) {
    return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  function eT(e, t, r) {
    let n = new e._zod.constr(t ?? e._zod.def);
    if (!t || r?.parent) {
      n._zod.parent = e;
    }
    return n;
  }
  function eA(e) {
    if (!e) {
      return {};
    }
    if (typeof e == "string") {
      return {
        error: () => e
      };
    }
    if (e?.message !== undefined) {
      if (e?.error !== undefined) {
        throw Error("Cannot specify both `message` and `error` params");
      }
      e.error = e.message;
    }
    delete e.message;
    if (typeof e.error == "string") {
      return {
        ...e,
        error: () => e.error
      };
    } else {
      return e;
    }
  }
  function eP(e) {
    return Object.keys(e).filter(t => e[t]._zod.optin === "optional" && e[t]._zod.optout === "optional");
  }
  let eO = {
    safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
    int32: [-2147483648, 2147483647],
    uint32: [0, 4294967295],
    float32: [-3.4028234663852886e+38, 3.4028234663852886e+38],
    float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
  };
  let e$ = {
    int64: [BigInt("-9223372036854775808"), BigInt("9223372036854775807")],
    uint64: [BigInt(0), BigInt("18446744073709551615")]
  };
  function ej(e, t = 0) {
    for (let r = t; r < e.issues.length; r++) {
      if (e.issues[r]?.continue !== true) {
        return true;
      }
    }
    return false;
  }
  function eZ(e, t) {
    return t.map(t => {
      t.path ??= [];
      t.path.unshift(e);
      return t;
    });
  }
  function eN(e) {
    if (typeof e == "string") {
      return e;
    } else {
      return e?.message;
    }
  }
  function eR(e, t, r) {
    let n = {
      ...e,
      path: e.path ?? []
    };
    if (!e.message) {
      n.message = eN(e.inst?._zod.def?.error?.(e)) ?? eN(t?.error?.(e)) ?? eN(r.customError?.(e)) ?? eN(r.localeError?.(e)) ?? "Invalid input";
    }
    delete n.inst;
    delete n.continue;
    if (!t?.reportInput) {
      delete n.input;
    }
    return n;
  }
  function eC(e) {
    if (e instanceof Set) {
      return "set";
    } else if (e instanceof Map) {
      return "map";
    } else if (e instanceof File) {
      return "file";
    } else {
      return "unknown";
    }
  }
  function eM(e) {
    if (Array.isArray(e)) {
      return "array";
    } else if (typeof e == "string") {
      return "string";
    } else {
      return "unknown";
    }
  }
  function eF(...e) {
    let [t, r, n] = e;
    if (typeof t == "string") {
      return {
        message: t,
        code: "custom",
        input: r,
        inst: n
      };
    } else {
      return {
        ...t
      };
    }
  }
  e.s(["BIGINT_FORMAT_RANGES", 0, e$, "NUMBER_FORMAT_RANGES", 0, eO, "aborted", 0, ej, "allowsEval", 0, ez, "assignProp", 0, e_, "cached", 0, eh, "captureStackTrace", 0, ew, "cleanRegex", 0, ey, "clone", 0, eT, "defineLazy", 0, ev, "esc", 0, eb, "escapeRegex", 0, eS, "extend", 0, function (e, t) {
    if (!eE(t)) {
      throw Error("Invalid input to extend: expected a plain object");
    }
    let r = {
      ...e._zod.def,
      get shape() {
        let r = {
          ...e._zod.def.shape,
          ...t
        };
        e_(this, "shape", r);
        return r;
      },
      checks: []
    };
    return eT(e, r);
  }, "finalizeIssue", 0, eR, "floatSafeRemainder", 0, eg, "getEnumValues", 0, ep, "getLengthableOrigin", 0, eM, "getSizableOrigin", 0, eC, "isObject", 0, ek, "isPlainObject", 0, eE, "issue", 0, eF, "jsonStringifyReplacer", 0, ef, "merge", 0, function (e, t) {
    return eT(e, {
      ...e._zod.def,
      get shape() {
        let r = {
          ...e._zod.def.shape,
          ...t._zod.def.shape
        };
        e_(this, "shape", r);
        return r;
      },
      catchall: t._zod.def.catchall,
      checks: []
    });
  }, "normalizeParams", 0, eA, "nullish", 0, em, "omit", 0, function (e, t) {
    let r = {
      ...e._zod.def.shape
    };
    let n = e._zod.def;
    for (let e in t) {
      if (!(e in n.shape)) {
        throw Error(`Unrecognized key: "${e}"`);
      }
      if (t[e]) {
        delete r[e];
      }
    }
    return eT(e, {
      ...e._zod.def,
      shape: r,
      checks: []
    });
  }, "optionalKeys", 0, eP, "partial", 0, function (e, t, r) {
    let n = t._zod.def.shape;
    let a = {
      ...n
    };
    if (r) {
      for (let t in r) {
        if (!(t in n)) {
          throw Error(`Unrecognized key: "${t}"`);
        }
        if (r[t]) {
          a[t] = e ? new e({
            type: "optional",
            innerType: n[t]
          }) : n[t];
        }
      }
    } else {
      for (let t in n) {
        a[t] = e ? new e({
          type: "optional",
          innerType: n[t]
        }) : n[t];
      }
    }
    return eT(t, {
      ...t._zod.def,
      shape: a,
      checks: []
    });
  }, "pick", 0, function (e, t) {
    let r = {};
    let n = e._zod.def;
    for (let e in t) {
      if (!(e in n.shape)) {
        throw Error(`Unrecognized key: "${e}"`);
      }
      if (t[e]) {
        r[e] = n.shape[e];
      }
    }
    return eT(e, {
      ...e._zod.def,
      shape: r,
      checks: []
    });
  }, "prefixIssues", 0, eZ, "primitiveTypes", 0, ex, "propertyKeyTypes", 0, eI, "required", 0, function (e, t, r) {
    let n = t._zod.def.shape;
    let a = {
      ...n
    };
    if (r) {
      for (let t in r) {
        if (!(t in a)) {
          throw Error(`Unrecognized key: "${t}"`);
        }
        if (r[t]) {
          a[t] = new e({
            type: "nonoptional",
            innerType: n[t]
          });
        }
      }
    } else {
      for (let t in n) {
        a[t] = new e({
          type: "nonoptional",
          innerType: n[t]
        });
      }
    }
    return eT(t, {
      ...t._zod.def,
      shape: a,
      checks: []
    });
  }], 876940);
  let eD = (e, t) => {
    e.name = "$ZodError";
    Object.defineProperty(e, "_zod", {
      value: e._zod,
      enumerable: false
    });
    Object.defineProperty(e, "issues", {
      value: t,
      enumerable: false
    });
    Object.defineProperty(e, "message", {
      get: () => JSON.stringify(t, ef, 2),
      enumerable: true
    });
    Object.defineProperty(e, "toString", {
      value: () => e.message,
      enumerable: false
    });
  };
  let eL = el("$ZodError", eD);
  let eU = el("$ZodError", eD, {
    Parent: Error
  });
  let eV = e => (t, r, n) => {
    let a = n ? {
      ...n,
      async: false
    } : {
      async: false
    };
    let i = t._zod.run({
      value: r,
      issues: []
    }, a);
    if (i instanceof Promise) {
      throw new eu();
    }
    if (i.issues.length) {
      return {
        success: false,
        error: new (e ?? eL)(i.issues.map(e => eR(e, a, ed())))
      };
    } else {
      return {
        success: true,
        data: i.value
      };
    }
  };
  let eB = eV(eU);
  let eK = e => async (t, r, n) => {
    let a = n ? Object.assign(n, {
      async: true
    }) : {
      async: true
    };
    let i = t._zod.run({
      value: r,
      issues: []
    }, a);
    if (i instanceof Promise) {
      i = await i;
    }
    if (i.issues.length) {
      return {
        success: false,
        error: new e(i.issues.map(e => eR(e, a, ed())))
      };
    } else {
      return {
        success: true,
        data: i.value
      };
    }
  };
  let eJ = eK(eU);
  let eW = el("ZodError", (e, t) => {
    eL.init(e, t);
    e.name = "ZodError";
    Object.defineProperties(e, {
      format: {
        value: t => {
          let r;
          let n;
          let a;
          r = t || function (e) {
            return e.message;
          };
          n = {
            _errors: []
          };
          (a = e => {
            for (let t of e.issues) {
              if (t.code === "invalid_union" && t.errors.length) {
                t.errors.map(e => a({
                  issues: e
                }));
              } else if (t.code === "invalid_key") {
                a({
                  issues: t.issues
                });
              } else if (t.code === "invalid_element") {
                a({
                  issues: t.issues
                });
              } else if (t.path.length === 0) {
                n._errors.push(r(t));
              } else {
                let e = n;
                let a = 0;
                while (a < t.path.length) {
                  let n = t.path[a];
                  if (a === t.path.length - 1) {
                    e[n] = e[n] || {
                      _errors: []
                    };
                    e[n]._errors.push(r(t));
                  } else {
                    e[n] = e[n] || {
                      _errors: []
                    };
                  }
                  e = e[n];
                  a++;
                }
              }
            }
          })(e);
          return n;
        }
      },
      flatten: {
        value: t => function (e, t = e => e.message) {
          let r = {};
          let n = [];
          for (let a of e.issues) {
            if (a.path.length > 0) {
              r[a.path[0]] = r[a.path[0]] || [];
              r[a.path[0]].push(t(a));
            } else {
              n.push(t(a));
            }
          }
          return {
            formErrors: n,
            fieldErrors: r
          };
        }(e, t)
      },
      addIssue: {
        value: t => e.issues.push(t)
      },
      addIssues: {
        value: t => e.issues.push(...t)
      },
      isEmpty: {
        get: () => e.issues.length === 0
      }
    });
  }, {
    Parent: Error
  });
  e.s(["ZodRealError", 0, eW], 386625);
  let eG = (e, t, r, n) => {
    let a = r ? Object.assign(r, {
      async: false
    }) : {
      async: false
    };
    let i = e._zod.run({
      value: t,
      issues: []
    }, a);
    if (i instanceof Promise) {
      throw new eu();
    }
    if (i.issues.length) {
      let e = new (n?.Err ?? eW)(i.issues.map(e => eR(e, a, ed())));
      ew(e, n?.callee);
      throw e;
    }
    return i.value;
  };
  let eq = async (e, t, r, n) => {
    let a = r ? Object.assign(r, {
      async: true
    }) : {
      async: true
    };
    let i = e._zod.run({
      value: t,
      issues: []
    }, a);
    if (i instanceof Promise) {
      i = await i;
    }
    if (i.issues.length) {
      let e = new (n?.Err ?? eW)(i.issues.map(e => eR(e, a, ed())));
      ew(e, n?.callee);
      throw e;
    }
    return i.value;
  };
  let eH = eV(eW);
  let eY = eK(eW);
  e.s(["parse", 0, eG, "parseAsync", 0, eq, "safeParse", 0, eH, "safeParseAsync", 0, eY], 641631);
  Symbol("ZodOutput");
  Symbol("ZodInput");
  class eX {
    constructor() {
      this._map = new Map();
      this._idmap = new Map();
    }
    add(e, ...t) {
      let r = t[0];
      this._map.set(e, r);
      if (r && typeof r == "object" && "id" in r) {
        if (this._idmap.has(r.id)) {
          throw Error(`ID ${r.id} already exists in the registry`);
        }
        this._idmap.set(r.id, e);
      }
      return this;
    }
    clear() {
      this._map = new Map();
      this._idmap = new Map();
      return this;
    }
    remove(e) {
      let t = this._map.get(e);
      if (t && typeof t == "object" && "id" in t) {
        this._idmap.delete(t.id);
      }
      this._map.delete(e);
      return this;
    }
    get(e) {
      let t = e._zod.parent;
      if (t) {
        let r = {
          ...(this.get(t) ?? {})
        };
        delete r.id;
        return {
          ...r,
          ...this._map.get(e)
        };
      }
      return this._map.get(e);
    }
    has(e) {
      return this._map.has(e);
    }
  }
  let eQ = new eX();
  class e0 {
    constructor(e) {
      this.counter = 0;
      this.metadataRegistry = e?.metadata ?? eQ;
      this.target = e?.target ?? "draft-2020-12";
      this.unrepresentable = e?.unrepresentable ?? "throw";
      this.override = e?.override ?? (() => {});
      this.io = e?.io ?? "output";
      this.seen = new Map();
    }
    process(e, t = {
      path: [],
      schemaPath: []
    }) {
      var r;
      let n = e._zod.def;
      let a = this.seen.get(e);
      if (a) {
        a.count++;
        if (t.schemaPath.includes(e)) {
          a.cycle = t.path;
        }
        return a.schema;
      }
      let i = {
        schema: {},
        count: 1,
        cycle: undefined,
        path: t.path
      };
      this.seen.set(e, i);
      let o = e._zod.toJSONSchema?.();
      if (o) {
        i.schema = o;
      } else {
        let r = {
          ...t,
          schemaPath: [...t.schemaPath, e],
          path: t.path
        };
        let a = e._zod.parent;
        if (a) {
          i.ref = a;
          this.process(a, r);
          this.seen.get(a).isParent = true;
        } else {
          let t = i.schema;
          switch (n.type) {
            case "string":
              {
                t.type = "string";
                let {
                  minimum: r,
                  maximum: n,
                  format: a,
                  patterns: o,
                  contentEncoding: s
                } = e._zod.bag;
                if (typeof r == "number") {
                  t.minLength = r;
                }
                if (typeof n == "number") {
                  t.maxLength = n;
                }
                if (a) {
                  t.format = {
                    guid: "uuid",
                    url: "uri",
                    datetime: "date-time",
                    json_string: "json-string",
                    regex: ""
                  }[a] ?? a;
                  if (t.format === "") {
                    delete t.format;
                  }
                }
                if (s) {
                  t.contentEncoding = s;
                }
                if (o && o.size > 0) {
                  let e = [...o];
                  if (e.length === 1) {
                    t.pattern = e[0].source;
                  } else if (e.length > 1) {
                    i.schema.allOf = [...e.map(e => ({
                      ...(this.target === "draft-7" ? {
                        type: "string"
                      } : {}),
                      pattern: e.source
                    }))];
                  }
                }
                break;
              }
            case "number":
              {
                let {
                  minimum: r,
                  maximum: n,
                  format: a,
                  multipleOf: i,
                  exclusiveMaximum: o,
                  exclusiveMinimum: s
                } = e._zod.bag;
                if (typeof a == "string" && a.includes("int")) {
                  t.type = "integer";
                } else {
                  t.type = "number";
                }
                if (typeof s == "number") {
                  t.exclusiveMinimum = s;
                }
                if (typeof r == "number") {
                  t.minimum = r;
                  if (typeof s == "number") {
                    if (s >= r) {
                      delete t.minimum;
                    } else {
                      delete t.exclusiveMinimum;
                    }
                  }
                }
                if (typeof o == "number") {
                  t.exclusiveMaximum = o;
                }
                if (typeof n == "number") {
                  t.maximum = n;
                  if (typeof o == "number") {
                    if (o <= n) {
                      delete t.maximum;
                    } else {
                      delete t.exclusiveMaximum;
                    }
                  }
                }
                if (typeof i == "number") {
                  t.multipleOf = i;
                }
                break;
              }
            case "boolean":
            case "success":
              t.type = "boolean";
              break;
            case "bigint":
              if (this.unrepresentable === "throw") {
                throw Error("BigInt cannot be represented in JSON Schema");
              }
              break;
            case "symbol":
              if (this.unrepresentable === "throw") {
                throw Error("Symbols cannot be represented in JSON Schema");
              }
              break;
            case "null":
              t.type = "null";
              break;
            case "any":
            case "unknown":
              break;
            case "undefined":
              if (this.unrepresentable === "throw") {
                throw Error("Undefined cannot be represented in JSON Schema");
              }
              break;
            case "void":
              if (this.unrepresentable === "throw") {
                throw Error("Void cannot be represented in JSON Schema");
              }
              break;
            case "never":
              t.not = {};
              break;
            case "date":
              if (this.unrepresentable === "throw") {
                throw Error("Date cannot be represented in JSON Schema");
              }
              break;
            case "array":
              {
                let {
                  minimum: a,
                  maximum: i
                } = e._zod.bag;
                if (typeof a == "number") {
                  t.minItems = a;
                }
                if (typeof i == "number") {
                  t.maxItems = i;
                }
                t.type = "array";
                t.items = this.process(n.element, {
                  ...r,
                  path: [...r.path, "items"]
                });
                break;
              }
            case "object":
              {
                t.type = "object";
                t.properties = {};
                let e = n.shape;
                for (let n in e) {
                  t.properties[n] = this.process(e[n], {
                    ...r,
                    path: [...r.path, "properties", n]
                  });
                }
                let a = new Set([...new Set(Object.keys(e))].filter(e => {
                  let t = n.shape[e]._zod;
                  if (this.io === "input") {
                    return t.optin === undefined;
                  } else {
                    return t.optout === undefined;
                  }
                }));
                if (a.size > 0) {
                  t.required = Array.from(a);
                }
                if (n.catchall?._zod.def.type === "never") {
                  t.additionalProperties = false;
                } else if (n.catchall) {
                  if (n.catchall) {
                    t.additionalProperties = this.process(n.catchall, {
                      ...r,
                      path: [...r.path, "additionalProperties"]
                    });
                  }
                } else if (this.io === "output") {
                  t.additionalProperties = false;
                }
                break;
              }
            case "union":
              t.anyOf = n.options.map((e, t) => this.process(e, {
                ...r,
                path: [...r.path, "anyOf", t]
              }));
              break;
            case "intersection":
              {
                let e = this.process(n.left, {
                  ...r,
                  path: [...r.path, "allOf", 0]
                });
                let a = this.process(n.right, {
                  ...r,
                  path: [...r.path, "allOf", 1]
                });
                let i = e => "allOf" in e && Object.keys(e).length === 1;
                t.allOf = [...(i(e) ? e.allOf : [e]), ...(i(a) ? a.allOf : [a])];
                break;
              }
            case "tuple":
              {
                t.type = "array";
                let a = n.items.map((e, t) => this.process(e, {
                  ...r,
                  path: [...r.path, "prefixItems", t]
                }));
                if (this.target === "draft-2020-12") {
                  t.prefixItems = a;
                } else {
                  t.items = a;
                }
                if (n.rest) {
                  let e = this.process(n.rest, {
                    ...r,
                    path: [...r.path, "items"]
                  });
                  if (this.target === "draft-2020-12") {
                    t.items = e;
                  } else {
                    t.additionalItems = e;
                  }
                }
                if (n.rest) {
                  t.items = this.process(n.rest, {
                    ...r,
                    path: [...r.path, "items"]
                  });
                }
                let {
                  minimum: i,
                  maximum: o
                } = e._zod.bag;
                if (typeof i == "number") {
                  t.minItems = i;
                }
                if (typeof o == "number") {
                  t.maxItems = o;
                }
                break;
              }
            case "record":
              t.type = "object";
              t.propertyNames = this.process(n.keyType, {
                ...r,
                path: [...r.path, "propertyNames"]
              });
              t.additionalProperties = this.process(n.valueType, {
                ...r,
                path: [...r.path, "additionalProperties"]
              });
              break;
            case "map":
              if (this.unrepresentable === "throw") {
                throw Error("Map cannot be represented in JSON Schema");
              }
              break;
            case "set":
              if (this.unrepresentable === "throw") {
                throw Error("Set cannot be represented in JSON Schema");
              }
              break;
            case "enum":
              {
                let e = ep(n.entries);
                if (e.every(e => typeof e == "number")) {
                  t.type = "number";
                }
                if (e.every(e => typeof e == "string")) {
                  t.type = "string";
                }
                t.enum = e;
                break;
              }
            case "literal":
              {
                let e = [];
                for (let t of n.values) {
                  if (t === undefined) {
                    if (this.unrepresentable === "throw") {
                      throw Error("Literal `undefined` cannot be represented in JSON Schema");
                    }
                  } else if (typeof t == "bigint") {
                    if (this.unrepresentable === "throw") {
                      throw Error("BigInt literals cannot be represented in JSON Schema");
                    } else {
                      e.push(Number(t));
                    }
                  } else {
                    e.push(t);
                  }
                }
                if (e.length === 0) ;else if (e.length === 1) {
                  let r = e[0];
                  t.type = r === null ? "null" : typeof r;
                  t.const = r;
                } else {
                  if (e.every(e => typeof e == "number")) {
                    t.type = "number";
                  }
                  if (e.every(e => typeof e == "string")) {
                    t.type = "string";
                  }
                  if (e.every(e => typeof e == "boolean")) {
                    t.type = "string";
                  }
                  if (e.every(e => e === null)) {
                    t.type = "null";
                  }
                  t.enum = e;
                }
                break;
              }
            case "file":
              {
                let r = {
                  type: "string",
                  format: "binary",
                  contentEncoding: "binary"
                };
                let {
                  minimum: n,
                  maximum: a,
                  mime: i
                } = e._zod.bag;
                if (n !== undefined) {
                  r.minLength = n;
                }
                if (a !== undefined) {
                  r.maxLength = a;
                }
                if (i) {
                  if (i.length === 1) {
                    r.contentMediaType = i[0];
                    Object.assign(t, r);
                  } else {
                    t.anyOf = i.map(e => ({
                      ...r,
                      contentMediaType: e
                    }));
                  }
                } else {
                  Object.assign(t, r);
                }
                break;
              }
            case "transform":
              if (this.unrepresentable === "throw") {
                throw Error("Transforms cannot be represented in JSON Schema");
              }
              break;
            case "nullable":
              t.anyOf = [this.process(n.innerType, r), {
                type: "null"
              }];
              break;
            case "nonoptional":
            case "promise":
            case "optional":
              this.process(n.innerType, r);
              i.ref = n.innerType;
              break;
            case "default":
              this.process(n.innerType, r);
              i.ref = n.innerType;
              t.default = JSON.parse(JSON.stringify(n.defaultValue));
              break;
            case "prefault":
              this.process(n.innerType, r);
              i.ref = n.innerType;
              if (this.io === "input") {
                t._prefault = JSON.parse(JSON.stringify(n.defaultValue));
              }
              break;
            case "catch":
              {
                let e;
                this.process(n.innerType, r);
                i.ref = n.innerType;
                try {
                  e = n.catchValue(undefined);
                } catch {
                  throw Error("Dynamic catch values are not supported in JSON Schema");
                }
                t.default = e;
                break;
              }
            case "nan":
              if (this.unrepresentable === "throw") {
                throw Error("NaN cannot be represented in JSON Schema");
              }
              break;
            case "template_literal":
              {
                let r = e._zod.pattern;
                if (!r) {
                  throw Error("Pattern not found in template literal");
                }
                t.type = "string";
                t.pattern = r.source;
                break;
              }
            case "pipe":
              {
                let e = this.io === "input" ? n.in._zod.def.type === "transform" ? n.out : n.in : n.out;
                this.process(e, r);
                i.ref = e;
                break;
              }
            case "readonly":
              this.process(n.innerType, r);
              i.ref = n.innerType;
              t.readOnly = true;
              break;
            case "lazy":
              {
                let t = e._zod.innerType;
                this.process(t, r);
                i.ref = t;
                break;
              }
            case "custom":
              if (this.unrepresentable === "throw") {
                throw Error("Custom types cannot be represented in JSON Schema");
              }
          }
        }
      }
      let s = this.metadataRegistry.get(e);
      if (s) {
        Object.assign(i.schema, s);
      }
      if (this.io === "input" && function e(t, r) {
        let n = r ?? {
          seen: new Set()
        };
        if (n.seen.has(t)) {
          return false;
        }
        n.seen.add(t);
        let a = t._zod.def;
        switch (a.type) {
          case "string":
          case "number":
          case "bigint":
          case "boolean":
          case "date":
          case "symbol":
          case "undefined":
          case "null":
          case "any":
          case "unknown":
          case "never":
          case "void":
          case "literal":
          case "enum":
          case "nan":
          case "file":
          case "template_literal":
          case "custom":
          case "success":
          case "catch":
            return false;
          case "array":
            return e(a.element, n);
          case "object":
            for (let t in a.shape) {
              if (e(a.shape[t], n)) {
                return true;
              }
            }
            return false;
          case "union":
            for (let t of a.options) {
              if (e(t, n)) {
                return true;
              }
            }
            return false;
          case "intersection":
            return e(a.left, n) || e(a.right, n);
          case "tuple":
            for (let t of a.items) {
              if (e(t, n)) {
                return true;
              }
            }
            if (a.rest && e(a.rest, n)) {
              return true;
            }
            return false;
          case "record":
          case "map":
            return e(a.keyType, n) || e(a.valueType, n);
          case "set":
            return e(a.valueType, n);
          case "promise":
          case "optional":
          case "nonoptional":
          case "nullable":
          case "readonly":
          case "default":
          case "prefault":
            return e(a.innerType, n);
          case "lazy":
            return e(a.getter(), n);
          case "transform":
            return true;
          case "pipe":
            return e(a.in, n) || e(a.out, n);
        }
        throw Error(`Unknown schema type: ${a.type}`);
      }(e)) {
        delete i.schema.examples;
        delete i.schema.default;
      }
      if (this.io === "input" && i.schema._prefault) {
        (r = i.schema).default ?? (r.default = i.schema._prefault);
      }
      delete i.schema._prefault;
      return this.seen.get(e).schema;
    }
    emit(e, t) {
      let r = {
        cycles: t?.cycles ?? "ref",
        reused: t?.reused ?? "inline",
        external: t?.external ?? undefined
      };
      let n = this.seen.get(e);
      if (!n) {
        throw Error("Unprocessed schema. This is a bug in Zod.");
      }
      let a = e => {
        let t = this.target === "draft-2020-12" ? "$defs" : "definitions";
        if (r.external) {
          let n = r.external.registry.get(e[0])?.id;
          let a = r.external.uri ?? (e => e);
          if (n) {
            return {
              ref: a(n)
            };
          }
          let i = e[1].defId ?? e[1].schema.id ?? `schema${this.counter++}`;
          e[1].defId = i;
          return {
            defId: i,
            ref: `${a("__shared")}#/${t}/${i}`
          };
        }
        if (e[1] === n) {
          return {
            ref: "#"
          };
        }
        let a = `#/${t}/`;
        let i = e[1].schema.id ?? `__schema${this.counter++}`;
        return {
          defId: i,
          ref: a + i
        };
      };
      let i = e => {
        if (e[1].schema.$ref) {
          return;
        }
        let t = e[1];
        let {
          ref: r,
          defId: n
        } = a(e);
        t.def = {
          ...t.schema
        };
        if (n) {
          t.defId = n;
        }
        let i = t.schema;
        for (let e in i) {
          delete i[e];
        }
        i.$ref = r;
      };
      if (r.cycles === "throw") {
        for (let e of this.seen.entries()) {
          let t = e[1];
          if (t.cycle) {
            throw Error(`Cycle detected: #/${t.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
          }
        }
      }
      for (let t of this.seen.entries()) {
        let n = t[1];
        if (e === t[0]) {
          i(t);
          continue;
        }
        if (r.external) {
          let n = r.external.registry.get(t[0])?.id;
          if (e !== t[0] && n) {
            i(t);
            continue;
          }
        }
        if (this.metadataRegistry.get(t[0])?.id || n.cycle || n.count > 1 && r.reused === "ref") {
          i(t);
          continue;
        }
      }
      let o = (e, t) => {
        let r = this.seen.get(e);
        let n = r.def ?? r.schema;
        let a = {
          ...n
        };
        if (r.ref === null) {
          return;
        }
        let i = r.ref;
        r.ref = null;
        if (i) {
          o(i, t);
          let e = this.seen.get(i).schema;
          if (e.$ref && t.target === "draft-7") {
            n.allOf = n.allOf ?? [];
            n.allOf.push(e);
          } else {
            Object.assign(n, e);
            Object.assign(n, a);
          }
        }
        if (!r.isParent) {
          this.override({
            zodSchema: e,
            jsonSchema: n,
            path: r.path ?? []
          });
        }
      };
      for (let e of [...this.seen.entries()].reverse()) {
        o(e[0], {
          target: this.target
        });
      }
      let s = {};
      if (this.target === "draft-2020-12") {
        s.$schema = "https://json-schema.org/draft/2020-12/schema";
      } else if (this.target === "draft-7") {
        s.$schema = "http://json-schema.org/draft-07/schema#";
      } else {
        console.warn(`Invalid target: ${this.target}`);
      }
      if (r.external?.uri) {
        let t = r.external.registry.get(e)?.id;
        if (!t) {
          throw Error("Schema is missing an `id` property");
        }
        s.$id = r.external.uri(t);
      }
      Object.assign(s, n.def);
      let l = r.external?.defs ?? {};
      for (let e of this.seen.entries()) {
        let t = e[1];
        if (t.def && t.defId) {
          l[t.defId] = t.def;
        }
      }
      if (!r.external) {
        if (Object.keys(l).length > 0) {
          if (this.target === "draft-2020-12") {
            s.$defs = l;
          } else {
            s.definitions = l;
          }
        }
      }
      try {
        return JSON.parse(JSON.stringify(s));
      } catch (e) {
        throw Error("Error converting schema to JSON.");
      }
    }
  }
  var e1 = e.i(480);
  function e2(...e) {
    return e.reduce((e, t) => ({
      ...e,
      ...(t ?? {})
    }), {});
  }
  function e9(e) {
    return Object.fromEntries([...e.headers]);
  }
  var e4 = ({
    prefix: e,
    size: t = 16,
    alphabet: r = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
    separator: n = "-"
  } = {}) => {
    let a = () => {
      let e = r.length;
      let n = Array(t);
      for (let a = 0; a < t; a++) {
        n[a] = r[Math.random() * e | 0];
      }
      return n.join("");
    };
    if (e == null) {
      return a;
    }
    if (r.includes(n)) {
      throw new G({
        argument: "separator",
        message: `The separator "${n}" must not be part of the alphabet "${r}".`
      });
    }
    return () => `${e}${n}${a()}`;
  };
  function e6(e) {
    return (e instanceof Error || e instanceof DOMException) && (e.name === "AbortError" || e.name === "ResponseAborted" || e.name === "TimeoutError");
  }
  e4();
  var e5 = ["fetch failed", "failed to fetch"];
  function e3({
    error: e,
    url: t,
    requestBodyValues: r
  }) {
    if (e6(e)) {
      return e;
    }
    if (e instanceof TypeError && e5.includes(e.message.toLowerCase())) {
      let n = e.cause;
      if (n != null) {
        return new F({
          message: `Cannot connect to API: ${n.message}`,
          cause: n,
          url: t,
          requestBodyValues: r,
          isRetryable: true
        });
      }
    }
    return e;
  }
  function e8(e = globalThis) {
    var t;
    var r;
    var n;
    if (e.window) {
      return "runtime/browser";
    } else if ((t = e.navigator) == null ? undefined : t.userAgent) {
      return `runtime/${e.navigator.userAgent.toLowerCase()}`;
    } else if ((n = (r = e.process) == null ? undefined : r.versions) == null ? undefined : n.node) {
      return `runtime/node.js/${e.process.version.substring(0)}`;
    } else if (e.EdgeRuntime) {
      return "runtime/vercel-edge";
    } else {
      return "runtime/unknown";
    }
  }
  function e7(e, ...t) {
    let r = new Headers(function (e) {
      if (e == null) {
        return {};
      }
      let t = {};
      if (e instanceof Headers) {
        e.forEach((e, r) => {
          t[r.toLowerCase()] = e;
        });
      } else {
        if (!Array.isArray(e)) {
          e = Object.entries(e);
        }
        for (let [r, n] of e) {
          if (n != null) {
            t[r.toLowerCase()] = n;
          }
        }
      }
      return t;
    }(e));
    let n = r.get("user-agent") || "";
    r.set("user-agent", [n, ...t].filter(Boolean).join(" "));
    return Object.fromEntries(r.entries());
  }
  var te = "3.0.19";
  var tt = () => globalThis.fetch;
  var tr = async ({
    url: e,
    headers: t = {},
    successfulResponseHandler: r,
    failedResponseHandler: n,
    abortSignal: a,
    fetch: i = tt()
  }) => {
    try {
      let o = await i(e, {
        method: "GET",
        headers: e7(t, `ai-sdk/provider-utils/${te}`, e8()),
        signal: a
      });
      let s = e9(o);
      if (!o.ok) {
        let t;
        try {
          t = await n({
            response: o,
            url: e,
            requestBodyValues: {}
          });
        } catch (t) {
          if (e6(t) || F.isInstance(t)) {
            throw t;
          }
          throw new F({
            message: "Failed to process error response",
            cause: t,
            statusCode: o.status,
            url: e,
            responseHeaders: s,
            requestBodyValues: {}
          });
        }
        throw t.value;
      }
      try {
        return await r({
          response: o,
          url: e,
          requestBodyValues: {}
        });
      } catch (t) {
        if (t instanceof Error && (e6(t) || F.isInstance(t))) {
          throw t;
        }
        throw new F({
          message: "Failed to process successful response",
          cause: t,
          statusCode: o.status,
          url: e,
          responseHeaders: s,
          requestBodyValues: {}
        });
      }
    } catch (t) {
      throw e3({
        error: t,
        url: e,
        requestBodyValues: {}
      });
    }
  };
  function tn({
    settingValue: e,
    environmentVariableName: t
  }) {
    if (typeof e == "string") {
      return e;
    } else if (e != null || O.default === undefined) {
      return undefined;
    } else if ((e = O.default.env[t]) != null && typeof e == "string") {
      return e;
    } else {
      return undefined;
    }
  }
  var ta = /"__proto__"\s*:/;
  var ti = /"constructor"\s*:/;
  function to(e) {
    let t = JSON.parse(e);
    if (t === null || typeof t != "object" || ta.test(e) === false && ti.test(e) === false) {
      return t;
    } else {
      return function (e) {
        let t = [e];
        while (t.length) {
          let e = t;
          t = [];
          for (let r of e) {
            if (Object.prototype.hasOwnProperty.call(r, "__proto__") || Object.prototype.hasOwnProperty.call(r, "constructor") && Object.prototype.hasOwnProperty.call(r.constructor, "prototype")) {
              throw SyntaxError("Object contains forbidden prototype property");
            }
            for (let e in r) {
              let n = r[e];
              if (n && typeof n == "object") {
                t.push(n);
              }
            }
          }
        }
        return e;
      }(t);
    }
  }
  function ts(e) {
    let {
      stackTraceLimit: t
    } = Error;
    try {
      Error.stackTraceLimit = 0;
    } catch (t) {
      return to(e);
    }
    try {
      return to(e);
    } finally {
      Error.stackTraceLimit = t;
    }
  }
  var tl = Symbol.for("vercel.ai.validator");
  function tu(e) {
    let t;
    return () => {
      if (t == null) {
        t = e();
      }
      return t;
    };
  }
  async function tc({
    value: e,
    schema: t
  }) {
    let r = await td({
      value: e,
      schema: t
    });
    if (!r.success) {
      throw er.wrap({
        value: e,
        cause: r.error
      });
    }
    return r.value;
  }
  async function td({
    value: e,
    schema: t
  }) {
    var r;
    let n = typeof t == "object" && t !== null && tl in t && t[tl] === true && "validate" in t ? t : typeof t == "function" ? t() : (r = t, {
      [tl]: true,
      validate: async e => {
        let t = await r["~standard"].validate(e);
        if (t.issues == null) {
          return {
            success: true,
            value: t.value
          };
        } else {
          return {
            success: false,
            error: new er({
              value: e,
              cause: t.issues
            })
          };
        }
      }
    });
    try {
      if (n.validate == null) {
        return {
          success: true,
          value: e,
          rawValue: e
        };
      }
      let t = await n.validate(e);
      if (t.success) {
        return {
          success: true,
          value: t.value,
          rawValue: e
        };
      }
      return {
        success: false,
        error: er.wrap({
          value: e,
          cause: t.error
        }),
        rawValue: e
      };
    } catch (t) {
      return {
        success: false,
        error: er.wrap({
          value: e,
          cause: t
        }),
        rawValue: e
      };
    }
  }
  async function tp({
    text: e,
    schema: t
  }) {
    try {
      let r = ts(e);
      if (t == null) {
        return r;
      }
      return tc({
        value: r,
        schema: t
      });
    } catch (t) {
      if (X.isInstance(t) || er.isInstance(t)) {
        throw t;
      }
      throw new X({
        text: e,
        cause: t
      });
    }
  }
  async function tf({
    text: e,
    schema: t
  }) {
    try {
      let r = ts(e);
      if (t == null) {
        return {
          success: true,
          value: r,
          rawValue: r
        };
      }
      return await td({
        value: r,
        schema: t
      });
    } catch (t) {
      return {
        success: false,
        error: X.isInstance(t) ? t : new X({
          text: e,
          cause: t
        }),
        rawValue: undefined
      };
    }
  }
  var th = () => globalThis.fetch;
  var tm = async ({
    url: e,
    headers: t,
    body: r,
    failedResponseHandler: n,
    successfulResponseHandler: a,
    abortSignal: i,
    fetch: o
  }) => ty({
    url: e,
    headers: {
      "Content-Type": "application/json",
      ...t
    },
    body: {
      content: JSON.stringify(r),
      values: r
    },
    failedResponseHandler: n,
    successfulResponseHandler: a,
    abortSignal: i,
    fetch: o
  });
  var ty = async ({
    url: e,
    headers: t = {},
    body: r,
    successfulResponseHandler: n,
    failedResponseHandler: a,
    abortSignal: i,
    fetch: o = th()
  }) => {
    try {
      let s = await o(e, {
        method: "POST",
        headers: e7(t, `ai-sdk/provider-utils/${te}`, e8()),
        body: r.content,
        signal: i
      });
      let l = e9(s);
      if (!s.ok) {
        let t;
        try {
          t = await a({
            response: s,
            url: e,
            requestBodyValues: r.values
          });
        } catch (t) {
          if (e6(t) || F.isInstance(t)) {
            throw t;
          }
          throw new F({
            message: "Failed to process error response",
            cause: t,
            statusCode: s.status,
            url: e,
            responseHeaders: l,
            requestBodyValues: r.values
          });
        }
        throw t.value;
      }
      try {
        return await n({
          response: s,
          url: e,
          requestBodyValues: r.values
        });
      } catch (t) {
        if (t instanceof Error && (e6(t) || F.isInstance(t))) {
          throw t;
        }
        throw new F({
          message: "Failed to process successful response",
          cause: t,
          statusCode: s.status,
          url: e,
          responseHeaders: l,
          requestBodyValues: r.values
        });
      }
    } catch (t) {
      throw e3({
        error: t,
        url: e,
        requestBodyValues: r.values
      });
    }
  };
  async function tg(e) {
    if (typeof e == "function") {
      e = e();
    }
    return Promise.resolve(e);
  }
  var tv = ({
    errorSchema: e,
    errorToMessage: t,
    isRetryable: r
  }) => async ({
    response: n,
    url: a,
    requestBodyValues: i
  }) => {
    let o = await n.text();
    let s = e9(n);
    if (o.trim() === "") {
      return {
        responseHeaders: s,
        value: new F({
          message: n.statusText,
          url: a,
          requestBodyValues: i,
          statusCode: n.status,
          responseHeaders: s,
          responseBody: o,
          isRetryable: r == null ? undefined : r(n)
        })
      };
    }
    try {
      let l = await tp({
        text: o,
        schema: e
      });
      return {
        responseHeaders: s,
        value: new F({
          message: t(l),
          url: a,
          requestBodyValues: i,
          statusCode: n.status,
          responseHeaders: s,
          responseBody: o,
          data: l,
          isRetryable: r == null ? undefined : r(n, l)
        })
      };
    } catch (e) {
      return {
        responseHeaders: s,
        value: new F({
          message: n.statusText,
          url: a,
          requestBodyValues: i,
          statusCode: n.status,
          responseHeaders: s,
          responseBody: o,
          isRetryable: r == null ? undefined : r(n)
        })
      };
    }
  };
  var t_ = e => async ({
    response: t,
    url: r,
    requestBodyValues: n
  }) => {
    let a = await t.text();
    let i = await tf({
      text: a,
      schema: e
    });
    let o = e9(t);
    if (!i.success) {
      throw new F({
        message: "Invalid JSON response",
        cause: i.error,
        statusCode: t.status,
        responseHeaders: o,
        responseBody: a,
        url: r,
        requestBodyValues: n
      });
    }
    return {
      responseHeaders: o,
      value: i.value,
      rawValue: i.rawValue
    };
  };
  var tb = Symbol("Let zodToJsonSchema decide on which parser to use");
  var tw = {
    name: undefined,
    $refStrategy: "root",
    basePath: ["#"],
    effectStrategy: "input",
    pipeStrategy: "all",
    dateStrategy: "format:date-time",
    mapStrategy: "entries",
    removeAdditionalStrategy: "passthrough",
    allowedAdditionalProperties: true,
    rejectedAdditionalProperties: false,
    definitionPath: "definitions",
    strictUnions: false,
    definitions: {},
    errorMessages: false,
    patternStrategy: "escape",
    applyRegexFlags: false,
    emailStrategy: "format:email",
    base64Strategy: "contentEncoding:base64",
    nameStrategy: "ref"
  };
  function tk(e, t) {
    return tV(e.type._def, t);
  }
  var tz = undefined;
  var tE = /^[cC][^\s-]{8,}$/;
  var tI = /^[0-9a-z]+$/;
  var tx = /^[0-9A-HJKMNP-TV-Z]{26}$/;
  var tS = /^(?!\.)(?!.*\.\.)([a-zA-Z0-9_'+\-\.]*)[a-zA-Z0-9_+-]@([a-zA-Z0-9][a-zA-Z0-9\-]*\.)+[a-zA-Z]{2,}$/;
  var tT = () => {
    if (tz === undefined) {
      tz = RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u");
    }
    return tz;
  };
  var tA = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/;
  var tP = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
  var tO = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/;
  var t$ = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/;
  var tj = /^[a-zA-Z0-9_-]{21}$/;
  var tZ = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/;
  function tN(e, t) {
    let r = {
      type: "string"
    };
    if (e.checks) {
      for (let n of e.checks) {
        switch (n.kind) {
          case "min":
            r.minLength = typeof r.minLength == "number" ? Math.max(r.minLength, n.value) : n.value;
            break;
          case "max":
            r.maxLength = typeof r.maxLength == "number" ? Math.min(r.maxLength, n.value) : n.value;
            break;
          case "email":
            switch (t.emailStrategy) {
              case "format:email":
                tM(r, "email", n.message, t);
                break;
              case "format:idn-email":
                tM(r, "idn-email", n.message, t);
                break;
              case "pattern:zod":
                tF(r, tS, n.message, t);
            }
            break;
          case "url":
            tM(r, "uri", n.message, t);
            break;
          case "uuid":
            tM(r, "uuid", n.message, t);
            break;
          case "regex":
            tF(r, n.regex, n.message, t);
            break;
          case "cuid":
            tF(r, tE, n.message, t);
            break;
          case "cuid2":
            tF(r, tI, n.message, t);
            break;
          case "startsWith":
            tF(r, RegExp(`^${tR(n.value, t)}`), n.message, t);
            break;
          case "endsWith":
            tF(r, RegExp(`${tR(n.value, t)}$`), n.message, t);
            break;
          case "datetime":
            tM(r, "date-time", n.message, t);
            break;
          case "date":
            tM(r, "date", n.message, t);
            break;
          case "time":
            tM(r, "time", n.message, t);
            break;
          case "duration":
            tM(r, "duration", n.message, t);
            break;
          case "length":
            r.minLength = typeof r.minLength == "number" ? Math.max(r.minLength, n.value) : n.value;
            r.maxLength = typeof r.maxLength == "number" ? Math.min(r.maxLength, n.value) : n.value;
            break;
          case "includes":
            tF(r, RegExp(tR(n.value, t)), n.message, t);
            break;
          case "ip":
            if (n.version !== "v6") {
              tM(r, "ipv4", n.message, t);
            }
            if (n.version !== "v4") {
              tM(r, "ipv6", n.message, t);
            }
            break;
          case "base64url":
            tF(r, t$, n.message, t);
            break;
          case "jwt":
            tF(r, tZ, n.message, t);
            break;
          case "cidr":
            if (n.version !== "v6") {
              tF(r, tA, n.message, t);
            }
            if (n.version !== "v4") {
              tF(r, tP, n.message, t);
            }
            break;
          case "emoji":
            tF(r, tT(), n.message, t);
            break;
          case "ulid":
            tF(r, tx, n.message, t);
            break;
          case "base64":
            switch (t.base64Strategy) {
              case "format:binary":
                tM(r, "binary", n.message, t);
                break;
              case "contentEncoding:base64":
                r.contentEncoding = "base64";
                break;
              case "pattern:zod":
                tF(r, tO, n.message, t);
            }
            break;
          case "nanoid":
            tF(r, tj, n.message, t);
        }
      }
    }
    return r;
  }
  function tR(e, t) {
    if (t.patternStrategy === "escape") {
      return function (e) {
        let t = "";
        for (let r = 0; r < e.length; r++) {
          if (!tC.has(e[r])) {
            t += "\\";
          }
          t += e[r];
        }
        return t;
      }(e);
    } else {
      return e;
    }
  }
  var tC = new Set("ABCDEFGHIJKLMNOPQRSTUVXYZabcdefghijklmnopqrstuvxyz0123456789");
  function tM(e, t, r, n) {
    var a;
    if (e.format || ((a = e.anyOf) == null ? undefined : a.some(e => e.format))) {
      e.anyOf ||= [];
      if (e.format) {
        e.anyOf.push({
          format: e.format
        });
        delete e.format;
      }
      e.anyOf.push({
        format: t,
        ...(r && n.errorMessages && {
          errorMessage: {
            format: r
          }
        })
      });
    } else {
      e.format = t;
    }
  }
  function tF(e, t, r, n) {
    var a;
    if (e.pattern || ((a = e.allOf) == null ? undefined : a.some(e => e.pattern))) {
      e.allOf ||= [];
      if (e.pattern) {
        e.allOf.push({
          pattern: e.pattern
        });
        delete e.pattern;
      }
      e.allOf.push({
        pattern: tD(t, n),
        ...(r && n.errorMessages && {
          errorMessage: {
            pattern: r
          }
        })
      });
    } else {
      e.pattern = tD(t, n);
    }
  }
  function tD(e, t) {
    var r;
    if (!t.applyRegexFlags || !e.flags) {
      return e.source;
    }
    let n = {
      i: e.flags.includes("i"),
      m: e.flags.includes("m"),
      s: e.flags.includes("s")
    };
    let a = n.i ? e.source.toLowerCase() : e.source;
    let i = "";
    let o = false;
    let s = false;
    let l = false;
    for (let e = 0; e < a.length; e++) {
      if (o) {
        i += a[e];
        o = false;
        continue;
      }
      if (n.i) {
        if (s) {
          if (a[e].match(/[a-z]/)) {
            if (l) {
              i += a[e];
              i += `${a[e - 2]}-${a[e]}`.toUpperCase();
              l = false;
            } else if (a[e + 1] === "-" && ((r = a[e + 2]) == null ? undefined : r.match(/[a-z]/))) {
              i += a[e];
              l = true;
            } else {
              i += `${a[e]}${a[e].toUpperCase()}`;
            }
            continue;
          }
        } else if (a[e].match(/[a-z]/)) {
          i += `[${a[e]}${a[e].toUpperCase()}]`;
          continue;
        }
      }
      if (n.m) {
        if (a[e] === "^") {
          i += `(^|(?<=[\r
]))`;
          continue;
        } else if (a[e] === "$") {
          i += `($|(?=[\r
]))`;
          continue;
        }
      }
      if (n.s && a[e] === ".") {
        i += s ? `${a[e]}\r
` : `[${a[e]}\r
]`;
        continue;
      }
      i += a[e];
      if (a[e] === "\\") {
        o = true;
      } else if (s && a[e] === "]") {
        s = false;
      } else if (!s && a[e] === "[") {
        s = true;
      }
    }
    try {
      new RegExp(i);
    } catch (r) {
      console.warn(`Could not convert regex pattern at ${t.currentPath.join("/")} to a flag-independent form! Falling back to the flag-ignorant source`);
      return e.source;
    }
    return i;
  }
  function tL(e, t) {
    var n;
    var a;
    var i;
    var o;
    var s;
    let l = {
      type: "object",
      additionalProperties: tV(e.valueType._def, {
        ...t,
        currentPath: [...t.currentPath, "additionalProperties"]
      }) ?? t.allowedAdditionalProperties
    };
    if (((n = e.keyType) == null ? undefined : n._def.typeName) === e1.ZodFirstPartyTypeKind.ZodString && ((a = e.keyType._def.checks) == null ? undefined : a.length)) {
      let {
        type: r,
        ...n
      } = tN(e.keyType._def, t);
      return {
        ...l,
        propertyNames: n
      };
    }
    if (((i = e.keyType) == null ? undefined : i._def.typeName) === e1.ZodFirstPartyTypeKind.ZodEnum) {
      return {
        ...l,
        propertyNames: {
          enum: e.keyType._def.values
        }
      };
    }
    if (((o = e.keyType) == null ? undefined : o._def.typeName) === e1.ZodFirstPartyTypeKind.ZodBranded && e.keyType._def.type._def.typeName === e1.ZodFirstPartyTypeKind.ZodString && ((s = e.keyType._def.type._def.checks) == null ? undefined : s.length)) {
      let {
        type: r,
        ...n
      } = tk(e.keyType._def, t);
      return {
        ...l,
        propertyNames: n
      };
    }
    return l;
  }
  var tU = {
    ZodString: "string",
    ZodNumber: "number",
    ZodBigInt: "integer",
    ZodBoolean: "boolean",
    ZodNull: "null"
  };
  function tV(e, t, r = false) {
    var n;
    let a = t.seen.get(e);
    if (t.override) {
      let i = (n = t.override) == null ? undefined : n.call(t, e, t, a, r);
      if (i !== tb) {
        return i;
      }
    }
    if (a && !r) {
      let e = tB(a, t);
      if (e !== undefined) {
        return e;
      }
    }
    let i = {
      def: e,
      path: t.currentPath,
      jsonSchema: undefined
    };
    t.seen.set(e, i);
    let o = ((e, t, r) => {
      var n;
      var a;
      var i;
      var o;
      var s;
      var l;
      switch (t) {
        case e1.ZodFirstPartyTypeKind.ZodString:
          return tN(e, r);
        case e1.ZodFirstPartyTypeKind.ZodNumber:
          let u = {
            type: "number"
          };
          if (!e.checks) {
            return u;
          }
          for (let t of e.checks) {
            switch (t.kind) {
              case "int":
                u.type = "integer";
                break;
              case "min":
                if (t.inclusive) {
                  u.minimum = t.value;
                } else {
                  u.exclusiveMinimum = t.value;
                }
                break;
              case "max":
                if (t.inclusive) {
                  u.maximum = t.value;
                } else {
                  u.exclusiveMaximum = t.value;
                }
                break;
              case "multipleOf":
                u.multipleOf = t.value;
            }
          }
          return u;
        case e1.ZodFirstPartyTypeKind.ZodObject:
          return function (e, t) {
            let r = {
              type: "object",
              properties: {}
            };
            let n = [];
            let a = e.shape();
            for (let e in a) {
              let i = a[e];
              if (i === undefined || i._def === undefined) {
                continue;
              }
              let o = function (e) {
                try {
                  return e.isOptional();
                } catch (e) {
                  return true;
                }
              }(i);
              let s = tV(i._def, {
                ...t,
                currentPath: [...t.currentPath, "properties", e],
                propertyPath: [...t.currentPath, "properties", e]
              });
              if (s !== undefined) {
                r.properties[e] = s;
                if (!o) {
                  n.push(e);
                }
              }
            }
            if (n.length) {
              r.required = n;
            }
            let i = function (e, t) {
              if (e.catchall._def.typeName !== "ZodNever") {
                return tV(e.catchall._def, {
                  ...t,
                  currentPath: [...t.currentPath, "additionalProperties"]
                });
              }
              switch (e.unknownKeys) {
                case "passthrough":
                  return t.allowedAdditionalProperties;
                case "strict":
                  return t.rejectedAdditionalProperties;
                case "strip":
                  if (t.removeAdditionalStrategy === "strict") {
                    return t.allowedAdditionalProperties;
                  } else {
                    return t.rejectedAdditionalProperties;
                  }
              }
            }(e, t);
            if (i !== undefined) {
              r.additionalProperties = i;
            }
            return r;
          }(e, r);
        case e1.ZodFirstPartyTypeKind.ZodBigInt:
          let c = {
            type: "integer",
            format: "int64"
          };
          if (!e.checks) {
            return c;
          }
          for (let t of e.checks) {
            switch (t.kind) {
              case "min":
                if (t.inclusive) {
                  c.minimum = t.value;
                } else {
                  c.exclusiveMinimum = t.value;
                }
                break;
              case "max":
                if (t.inclusive) {
                  c.maximum = t.value;
                } else {
                  c.exclusiveMaximum = t.value;
                }
                break;
              case "multipleOf":
                c.multipleOf = t.value;
            }
          }
          return c;
        case e1.ZodFirstPartyTypeKind.ZodBoolean:
          return {
            type: "boolean"
          };
        case e1.ZodFirstPartyTypeKind.ZodDate:
          return function e(t, r, n) {
            let a = n ?? r.dateStrategy;
            if (Array.isArray(a)) {
              return {
                anyOf: a.map((n, a) => e(t, r, n))
              };
            }
            switch (a) {
              case "string":
              case "format:date-time":
                return {
                  type: "string",
                  format: "date-time"
                };
              case "format:date":
                return {
                  type: "string",
                  format: "date"
                };
              case "integer":
                var i = t;
                let o = {
                  type: "integer",
                  format: "unix-time"
                };
                for (let e of i.checks) {
                  switch (e.kind) {
                    case "min":
                      o.minimum = e.value;
                      break;
                    case "max":
                      o.maximum = e.value;
                  }
                }
                return o;
            }
          }(e, r);
        case e1.ZodFirstPartyTypeKind.ZodUndefined:
          return {
            not: {}
          };
        case e1.ZodFirstPartyTypeKind.ZodNull:
          return {
            type: "null"
          };
        case e1.ZodFirstPartyTypeKind.ZodArray:
          let d;
          d = {
            type: "array"
          };
          if (((i = e.type) == null ? undefined : i._def) && ((s = (o = e.type) == null ? undefined : o._def) == null ? undefined : s.typeName) !== e1.ZodFirstPartyTypeKind.ZodAny) {
            d.items = tV(e.type._def, {
              ...r,
              currentPath: [...r.currentPath, "items"]
            });
          }
          if (e.minLength) {
            d.minItems = e.minLength.value;
          }
          if (e.maxLength) {
            d.maxItems = e.maxLength.value;
          }
          if (e.exactLength) {
            d.minItems = e.exactLength.value;
            d.maxItems = e.exactLength.value;
          }
          return d;
        case e1.ZodFirstPartyTypeKind.ZodUnion:
        case e1.ZodFirstPartyTypeKind.ZodDiscriminatedUnion:
          let p;
          let f = e.options instanceof Map ? Array.from(e.options.values()) : e.options;
          if (f.every(e => e._def.typeName in tU && (!e._def.checks || !e._def.checks.length))) {
            let e = f.reduce((e, t) => {
              let r = tU[t._def.typeName];
              if (r && !e.includes(r)) {
                return [...e, r];
              } else {
                return e;
              }
            }, []);
            return {
              type: e.length > 1 ? e : e[0]
            };
          }
          if (f.every(e => e._def.typeName === "ZodLiteral" && !e.description)) {
            let e = f.reduce((e, t) => {
              let r = typeof t._def.value;
              switch (r) {
                case "string":
                case "number":
                case "boolean":
                  return [...e, r];
                case "bigint":
                  return [...e, "integer"];
                case "object":
                  if (t._def.value === null) {
                    return [...e, "null"];
                  }
                default:
                  return e;
              }
            }, []);
            if (e.length === f.length) {
              let t = e.filter((e, t, r) => r.indexOf(e) === t);
              return {
                type: t.length > 1 ? t : t[0],
                enum: f.reduce((e, t) => e.includes(t._def.value) ? e : [...e, t._def.value], [])
              };
            }
          } else if (f.every(e => e._def.typeName === "ZodEnum")) {
            return {
              type: "string",
              enum: f.reduce((e, t) => [...e, ...t._def.values.filter(t => !e.includes(t))], [])
            };
          }
          n = e;
          a = r;
          if ((p = (n.options instanceof Map ? Array.from(n.options.values()) : n.options).map((e, t) => tV(e._def, {
            ...a,
            currentPath: [...a.currentPath, "anyOf", `${t}`]
          })).filter(e => !!e && (!a.strictUnions || typeof e == "object" && Object.keys(e).length > 0))).length) {
            return {
              anyOf: p
            };
          } else {
            return undefined;
          }
        case e1.ZodFirstPartyTypeKind.ZodIntersection:
          let h;
          let m;
          h = [tV(e.left._def, {
            ...r,
            currentPath: [...r.currentPath, "allOf", "0"]
          }), tV(e.right._def, {
            ...r,
            currentPath: [...r.currentPath, "allOf", "1"]
          })].filter(e => e);
          m = [];
          h.forEach(e => {
            if ((!("type" in e) || e.type !== "string") && "allOf" in e) {
              m.push(...e.allOf);
            } else {
              let t = e;
              if ("additionalProperties" in e && e.additionalProperties === false) {
                let {
                  additionalProperties: r,
                  ...n
                } = e;
                t = n;
              }
              m.push(t);
            }
          });
          if (m.length) {
            return {
              allOf: m
            };
          } else {
            return undefined;
          }
        case e1.ZodFirstPartyTypeKind.ZodTuple:
          if (e.rest) {
            return {
              type: "array",
              minItems: e.items.length,
              items: e.items.map((e, t) => tV(e._def, {
                ...r,
                currentPath: [...r.currentPath, "items", `${t}`]
              })).reduce((e, t) => t === undefined ? e : [...e, t], []),
              additionalItems: tV(e.rest._def, {
                ...r,
                currentPath: [...r.currentPath, "additionalItems"]
              })
            };
          } else {
            return {
              type: "array",
              minItems: e.items.length,
              maxItems: e.items.length,
              items: e.items.map((e, t) => tV(e._def, {
                ...r,
                currentPath: [...r.currentPath, "items", `${t}`]
              })).reduce((e, t) => t === undefined ? e : [...e, t], [])
            };
          }
        case e1.ZodFirstPartyTypeKind.ZodRecord:
          return tL(e, r);
        case e1.ZodFirstPartyTypeKind.ZodLiteral:
          let y;
          if ((y = typeof e.value) != "bigint" && y !== "number" && y !== "boolean" && y !== "string") {
            return {
              type: Array.isArray(e.value) ? "array" : "object"
            };
          } else {
            return {
              type: y === "bigint" ? "integer" : y,
              const: e.value
            };
          }
        case e1.ZodFirstPartyTypeKind.ZodEnum:
          return {
            type: "string",
            enum: Array.from(e.values)
          };
        case e1.ZodFirstPartyTypeKind.ZodNativeEnum:
          let g;
          let v;
          let _;
          g = e.values;
          return {
            type: (_ = Array.from(new Set((v = Object.keys(e.values).filter(e => typeof g[g[e]] != "number").map(e => g[e])).map(e => typeof e)))).length === 1 ? _[0] === "string" ? "string" : "number" : ["string", "number"],
            enum: v
          };
        case e1.ZodFirstPartyTypeKind.ZodNullable:
          if (["ZodString", "ZodNumber", "ZodBigInt", "ZodBoolean", "ZodNull"].includes(e.innerType._def.typeName) && (!e.innerType._def.checks || !e.innerType._def.checks.length)) {
            return {
              type: [tU[e.innerType._def.typeName], "null"]
            };
          }
          let b = tV(e.innerType._def, {
            ...r,
            currentPath: [...r.currentPath, "anyOf", "0"]
          });
          return b && {
            anyOf: [b, {
              type: "null"
            }]
          };
        case e1.ZodFirstPartyTypeKind.ZodOptional:
          if (r.currentPath.toString() === ((l = r.propertyPath) == null ? undefined : l.toString())) {
            return tV(e.innerType._def, r);
          }
          let w = tV(e.innerType._def, {
            ...r,
            currentPath: [...r.currentPath, "anyOf", "1"]
          });
          if (w) {
            return {
              anyOf: [{
                not: {}
              }, w]
            };
          } else {
            return {};
          }
        case e1.ZodFirstPartyTypeKind.ZodMap:
          if (r.mapStrategy === "record") {
            return tL(e, r);
          }
          return {
            type: "array",
            maxItems: 125,
            items: {
              type: "array",
              items: [tV(e.keyType._def, {
                ...r,
                currentPath: [...r.currentPath, "items", "items", "0"]
              }) || {}, tV(e.valueType._def, {
                ...r,
                currentPath: [...r.currentPath, "items", "items", "1"]
              }) || {}],
              minItems: 2,
              maxItems: 2
            }
          };
        case e1.ZodFirstPartyTypeKind.ZodSet:
          let k;
          k = {
            type: "array",
            uniqueItems: true,
            items: tV(e.valueType._def, {
              ...r,
              currentPath: [...r.currentPath, "items"]
            })
          };
          if (e.minSize) {
            k.minItems = e.minSize.value;
          }
          if (e.maxSize) {
            k.maxItems = e.maxSize.value;
          }
          return k;
        case e1.ZodFirstPartyTypeKind.ZodLazy:
          return () => e.getter()._def;
        case e1.ZodFirstPartyTypeKind.ZodPromise:
          return tV(e.type._def, r);
        case e1.ZodFirstPartyTypeKind.ZodNaN:
        case e1.ZodFirstPartyTypeKind.ZodNever:
          return {
            not: {}
          };
        case e1.ZodFirstPartyTypeKind.ZodEffects:
          if (r.effectStrategy === "input") {
            return tV(e.schema._def, r);
          } else {
            return {};
          }
        case e1.ZodFirstPartyTypeKind.ZodAny:
        case e1.ZodFirstPartyTypeKind.ZodUnknown:
          return {};
        case e1.ZodFirstPartyTypeKind.ZodDefault:
          return {
            ...tV(e.innerType._def, r),
            default: e.defaultValue()
          };
        case e1.ZodFirstPartyTypeKind.ZodBranded:
          return tk(e, r);
        case e1.ZodFirstPartyTypeKind.ZodReadonly:
        case e1.ZodFirstPartyTypeKind.ZodCatch:
          return tV(e.innerType._def, r);
        case e1.ZodFirstPartyTypeKind.ZodPipeline:
          if (r.pipeStrategy === "input") {
            return tV(e.in._def, r);
          }
          if (r.pipeStrategy === "output") {
            return tV(e.out._def, r);
          }
          let z = tV(e.in._def, {
            ...r,
            currentPath: [...r.currentPath, "allOf", "0"]
          });
          let E = tV(e.out._def, {
            ...r,
            currentPath: [...r.currentPath, "allOf", z ? "1" : "0"]
          });
          return {
            allOf: [z, E].filter(e => e !== undefined)
          };
        case e1.ZodFirstPartyTypeKind.ZodFunction:
        case e1.ZodFirstPartyTypeKind.ZodVoid:
        case e1.ZodFirstPartyTypeKind.ZodSymbol:
        default:
          return;
      }
    })(e, e.typeName, t);
    let s = typeof o == "function" ? tV(o(), t) : o;
    if (s) {
      tK(e, t, s);
    }
    if (t.postProcess) {
      let r = t.postProcess(s, e, t);
      i.jsonSchema = s;
      return r;
    }
    i.jsonSchema = s;
    return s;
  }
  var tB = (e, t) => {
    switch (t.$refStrategy) {
      case "root":
        return {
          $ref: e.path.join("/")
        };
      case "relative":
        return {
          $ref: ((e, t) => {
            let r = 0;
            for (; r < e.length && r < t.length && e[r] === t[r]; r++);
            return [(e.length - r).toString(), ...t.slice(r)].join("/");
          })(t.currentPath, e.path)
        };
      case "none":
      case "seen":
        if (e.path.length < t.currentPath.length && e.path.every((e, r) => t.currentPath[r] === e)) {
          console.warn(`Recursive reference detected at ${t.currentPath.join("/")}! Defaulting to any`);
          return {};
        }
        if (t.$refStrategy === "seen") {
          return {};
        } else {
          return undefined;
        }
    }
  };
  var tK = (e, t, r) => {
    if (e.description) {
      r.description = e.description;
    }
    return r;
  };
  function tJ(e, t) {
    var r;
    var n;
    let a;
    if ("_zod" in e) {
      let n;
      n = (r = t == null ? undefined : t.useReferences) != null && r;
      return tG(() => function e(t) {
        if (t.type === "object") {
          t.additionalProperties = false;
          let r = t.properties;
          if (r != null) {
            for (let t in r) {
              r[t] = e(r[t]);
            }
          }
        }
        if (t.type === "array" && t.items != null) {
          if (Array.isArray(t.items)) {
            t.items = t.items.map(t => e(t));
          } else {
            t.items = e(t.items);
          }
        }
        return t;
      }(function (e, t) {
        if (e instanceof eX) {
          let r = new e0(t);
          let n = {};
          for (let t of e._idmap.entries()) {
            let [e, n] = t;
            r.process(n);
          }
          let a = {};
          let i = {
            registry: e,
            uri: t?.uri,
            defs: n
          };
          for (let n of e._idmap.entries()) {
            let [e, o] = n;
            a[e] = r.emit(o, {
              ...t,
              external: i
            });
          }
          if (Object.keys(n).length > 0) {
            a.__shared = {
              [r.target === "draft-2020-12" ? "$defs" : "definitions"]: n
            };
          }
          return {
            schemas: a
          };
        }
        let r = new e0(t);
        r.process(e);
        return r.emit(e, t);
      }(e, {
        target: "draft-7",
        io: "input",
        reused: n ? "ref" : "inline"
      })), {
        validate: async t => {
          let r = await eY(e, t);
          if (r.success) {
            return {
              success: true,
              value: r.data
            };
          } else {
            return {
              success: false,
              error: r.error
            };
          }
        }
      });
    }
    a = (n = t == null ? undefined : t.useReferences) != null && n;
    return tG(() => ((e, t) => {
      let n;
      let a;
      a = (n = typeof t == "string" ? {
        ...tw,
        name: t
      } : {
        ...tw,
        ...t
      }).name !== undefined ? [...n.basePath, n.definitionPath, n.name] : n.basePath;
      let i = {
        ...n,
        currentPath: a,
        propertyPath: undefined,
        seen: new Map(Object.entries(n.definitions).map(([e, t]) => [t._def, {
          def: t._def,
          path: [...n.basePath, n.definitionPath, e],
          jsonSchema: undefined
        }]))
      };
      let o = typeof t == "object" && t.definitions ? Object.entries(t.definitions).reduce((e, [t, r]) => {
        return {
          ...e,
          [t]: tV(r._def, {
            ...i,
            currentPath: [...i.basePath, i.definitionPath, t]
          }, true) ?? {}
        };
      }, {}) : undefined;
      let s = typeof t == "string" ? t : (t == null ? undefined : t.nameStrategy) === "title" || t == null ? undefined : t.name;
      let l = tV(e._def, s === undefined ? i : {
        ...i,
        currentPath: [...i.basePath, i.definitionPath, s]
      }, false) ?? {};
      let u = typeof t == "object" && t.name !== undefined && t.nameStrategy === "title" ? t.name : undefined;
      if (u !== undefined) {
        l.title = u;
      }
      let c = s === undefined ? o ? {
        ...l,
        [i.definitionPath]: o
      } : l : {
        $ref: [...(i.$refStrategy === "relative" ? [] : i.basePath), i.definitionPath, s].join("/"),
        [i.definitionPath]: {
          ...o,
          [s]: l
        }
      };
      c.$schema = "http://json-schema.org/draft-07/schema#";
      return c;
    })(e, {
      $refStrategy: a ? "root" : "none"
    }), {
      validate: async t => {
        let r = await e.safeParseAsync(t);
        if (r.success) {
          return {
            success: true,
            value: r.data
          };
        } else {
          return {
            success: false,
            error: r.error
          };
        }
      }
    });
  }
  var tW = Symbol.for("vercel.ai.schema");
  function tG(e, {
    validate: t
  } = {}) {
    return {
      [tW]: true,
      _type: undefined,
      [tl]: true,
      get jsonSchema() {
        if (typeof e == "function") {
          e = e();
        }
        return e;
      },
      validate: t
    };
  }
  function tq(e) {
    if (e == null) {
      return tG({
        properties: {},
        additionalProperties: false
      });
    } else if (typeof e == "object" && e !== null && tW in e && e[tW] === true && "jsonSchema" in e && "validate" in e) {
      return e;
    } else if (typeof e == "function") {
      return e();
    } else {
      return tJ(e);
    }
  }
  var {
    btoa: tH,
    atob: tY
  } = globalThis;
  let tX = /^[cC][^\s-]{8,}$/;
  let tQ = /^[0-9a-z]+$/;
  let t0 = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/;
  let t1 = /^[0-9a-vA-V]{20}$/;
  let t2 = /^[A-Za-z0-9]{27}$/;
  let t9 = /^[a-zA-Z0-9_-]{21}$/;
  let t4 = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/;
  let t6 = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/;
  let t5 = e => e ? RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/;
  let t3 = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
  let t8 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
  let t7 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})$/;
  let re = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/;
  let rt = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
  let rr = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/;
  let rn = /^[A-Za-z0-9_-]*$/;
  let ra = /^([a-zA-Z0-9-]+\.)*[a-zA-Z0-9-]+$/;
  let ri = /^\+(?:[0-9]){6,14}[0-9]$/;
  let ro = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
  let rs = RegExp(`^${ro}$`);
  function rl(e) {
    let t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
    if (typeof e.precision == "number") {
      if (e.precision === -1) {
        return `${t}`;
      } else if (e.precision === 0) {
        return `${t}:[0-5]\\d`;
      } else {
        return `${t}:[0-5]\\d\\.\\d{${e.precision}}`;
      }
    } else {
      return `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
    }
  }
  let ru = /^\d+n?$/;
  let rc = /^\d+$/;
  let rd = /^-?\d+(?:\.\d+)?/i;
  let rp = /true|false/i;
  let rf = /null/i;
  let rh = /undefined/i;
  let rm = /^[^A-Z]*$/;
  let ry = /^[^a-z]*$/;
  let rg = el("$ZodCheck", (e, t) => {
    var r;
    e._zod ??= {};
    e._zod.def = t;
    (r = e._zod).onattach ?? (r.onattach = []);
  });
  let rv = {
    number: "number",
    bigint: "bigint",
    object: "date"
  };
  let r_ = el("$ZodCheckLessThan", (e, t) => {
    rg.init(e, t);
    let r = rv[typeof t.value];
    e._zod.onattach.push(e => {
      let r = e._zod.bag;
      let n = (t.inclusive ? r.maximum : r.exclusiveMaximum) ?? Infinity;
      if (t.value < n) {
        if (t.inclusive) {
          r.maximum = t.value;
        } else {
          r.exclusiveMaximum = t.value;
        }
      }
    });
    e._zod.check = n => {
      if (!(t.inclusive ? n.value <= t.value : n.value < t.value)) {
        n.issues.push({
          origin: r,
          code: "too_big",
          maximum: t.value,
          input: n.value,
          inclusive: t.inclusive,
          inst: e,
          continue: !t.abort
        });
      }
    };
  });
  let rb = el("$ZodCheckGreaterThan", (e, t) => {
    rg.init(e, t);
    let r = rv[typeof t.value];
    e._zod.onattach.push(e => {
      let r = e._zod.bag;
      let n = (t.inclusive ? r.minimum : r.exclusiveMinimum) ?? -Infinity;
      if (t.value > n) {
        if (t.inclusive) {
          r.minimum = t.value;
        } else {
          r.exclusiveMinimum = t.value;
        }
      }
    });
    e._zod.check = n => {
      if (!(t.inclusive ? n.value >= t.value : n.value > t.value)) {
        n.issues.push({
          origin: r,
          code: "too_small",
          minimum: t.value,
          input: n.value,
          inclusive: t.inclusive,
          inst: e,
          continue: !t.abort
        });
      }
    };
  });
  let rw = el("$ZodCheckMultipleOf", (e, t) => {
    rg.init(e, t);
    e._zod.onattach.push(e => {
      var r;
      (r = e._zod.bag).multipleOf ?? (r.multipleOf = t.value);
    });
    e._zod.check = r => {
      if (typeof r.value != typeof t.value) {
        throw Error("Cannot mix number and bigint in multiple_of check.");
      }
      if (!(typeof r.value == "bigint" ? r.value % t.value === BigInt(0) : eg(r.value, t.value) === 0)) {
        r.issues.push({
          origin: typeof r.value,
          code: "not_multiple_of",
          divisor: t.value,
          input: r.value,
          inst: e,
          continue: !t.abort
        });
      }
    };
  });
  let rk = el("$ZodCheckNumberFormat", (e, t) => {
    rg.init(e, t);
    t.format = t.format || "float64";
    let r = t.format?.includes("int");
    let n = r ? "int" : "number";
    let [a, i] = eO[t.format];
    e._zod.onattach.push(e => {
      let n = e._zod.bag;
      n.format = t.format;
      n.minimum = a;
      n.maximum = i;
      if (r) {
        n.pattern = rc;
      }
    });
    e._zod.check = o => {
      let s = o.value;
      if (r) {
        if (!Number.isInteger(s)) {
          o.issues.push({
            expected: n,
            format: t.format,
            code: "invalid_type",
            input: s,
            inst: e
          });
          return;
        }
        if (!Number.isSafeInteger(s)) {
          if (s > 0) {
            o.issues.push({
              input: s,
              code: "too_big",
              maximum: Number.MAX_SAFE_INTEGER,
              note: "Integers must be within the safe integer range.",
              inst: e,
              origin: n,
              continue: !t.abort
            });
          } else {
            o.issues.push({
              input: s,
              code: "too_small",
              minimum: Number.MIN_SAFE_INTEGER,
              note: "Integers must be within the safe integer range.",
              inst: e,
              origin: n,
              continue: !t.abort
            });
          }
          return;
        }
      }
      if (s < a) {
        o.issues.push({
          origin: "number",
          input: s,
          code: "too_small",
          minimum: a,
          inclusive: true,
          inst: e,
          continue: !t.abort
        });
      }
      if (s > i) {
        o.issues.push({
          origin: "number",
          input: s,
          code: "too_big",
          maximum: i,
          inst: e
        });
      }
    };
  });
  let rz = el("$ZodCheckBigIntFormat", (e, t) => {
    rg.init(e, t);
    let [r, n] = e$[t.format];
    e._zod.onattach.push(e => {
      let a = e._zod.bag;
      a.format = t.format;
      a.minimum = r;
      a.maximum = n;
    });
    e._zod.check = a => {
      let i = a.value;
      if (i < r) {
        a.issues.push({
          origin: "bigint",
          input: i,
          code: "too_small",
          minimum: r,
          inclusive: true,
          inst: e,
          continue: !t.abort
        });
      }
      if (i > n) {
        a.issues.push({
          origin: "bigint",
          input: i,
          code: "too_big",
          maximum: n,
          inst: e
        });
      }
    };
  });
  let rE = el("$ZodCheckMaxSize", (e, t) => {
    var r;
    rg.init(e, t);
    (r = e._zod.def).when ?? (r.when = e => {
      let t = e.value;
      return !em(t) && t.size !== undefined;
    });
    e._zod.onattach.push(e => {
      let r = e._zod.bag.maximum ?? Infinity;
      if (t.maximum < r) {
        e._zod.bag.maximum = t.maximum;
      }
    });
    e._zod.check = r => {
      let n = r.value;
      if (!(n.size <= t.maximum)) {
        r.issues.push({
          origin: eC(n),
          code: "too_big",
          maximum: t.maximum,
          input: n,
          inst: e,
          continue: !t.abort
        });
      }
    };
  });
  let rI = el("$ZodCheckMinSize", (e, t) => {
    var r;
    rg.init(e, t);
    (r = e._zod.def).when ?? (r.when = e => {
      let t = e.value;
      return !em(t) && t.size !== undefined;
    });
    e._zod.onattach.push(e => {
      let r = e._zod.bag.minimum ?? -Infinity;
      if (t.minimum > r) {
        e._zod.bag.minimum = t.minimum;
      }
    });
    e._zod.check = r => {
      let n = r.value;
      if (!(n.size >= t.minimum)) {
        r.issues.push({
          origin: eC(n),
          code: "too_small",
          minimum: t.minimum,
          input: n,
          inst: e,
          continue: !t.abort
        });
      }
    };
  });
  (e, t) => {
    var r;
    rg.init(e, t);
    (r = e._zod.def).when ?? (r.when = e => {
      let t = e.value;
      return !em(t) && t.size !== undefined;
    });
    e._zod.onattach.push(e => {
      let r = e._zod.bag;
      r.minimum = t.size;
      r.maximum = t.size;
      r.size = t.size;
    });
    e._zod.check = r => {
      let n = r.value;
      let a = n.size;
      if (a === t.size) {
        return;
      }
      let i = a > t.size;
      r.issues.push({
        origin: eC(n),
        ...(i ? {
          code: "too_big",
          maximum: t.size
        } : {
          code: "too_small",
          minimum: t.size
        }),
        inclusive: true,
        exact: true,
        input: r.value,
        inst: e,
        continue: !t.abort
      });
    };
  };
  let rx = el("$ZodCheckMaxLength", (e, t) => {
    var r;
    rg.init(e, t);
    (r = e._zod.def).when ?? (r.when = e => {
      let t = e.value;
      return !em(t) && t.length !== undefined;
    });
    e._zod.onattach.push(e => {
      let r = e._zod.bag.maximum ?? Infinity;
      if (t.maximum < r) {
        e._zod.bag.maximum = t.maximum;
      }
    });
    e._zod.check = r => {
      let n = r.value;
      if (n.length <= t.maximum) {
        return;
      }
      let a = eM(n);
      r.issues.push({
        origin: a,
        code: "too_big",
        maximum: t.maximum,
        inclusive: true,
        input: n,
        inst: e,
        continue: !t.abort
      });
    };
  });
  let rS = el("$ZodCheckMinLength", (e, t) => {
    var r;
    rg.init(e, t);
    (r = e._zod.def).when ?? (r.when = e => {
      let t = e.value;
      return !em(t) && t.length !== undefined;
    });
    e._zod.onattach.push(e => {
      let r = e._zod.bag.minimum ?? -Infinity;
      if (t.minimum > r) {
        e._zod.bag.minimum = t.minimum;
      }
    });
    e._zod.check = r => {
      let n = r.value;
      if (n.length >= t.minimum) {
        return;
      }
      let a = eM(n);
      r.issues.push({
        origin: a,
        code: "too_small",
        minimum: t.minimum,
        inclusive: true,
        input: n,
        inst: e,
        continue: !t.abort
      });
    };
  });
  let rT = el("$ZodCheckLengthEquals", (e, t) => {
    var r;
    rg.init(e, t);
    (r = e._zod.def).when ?? (r.when = e => {
      let t = e.value;
      return !em(t) && t.length !== undefined;
    });
    e._zod.onattach.push(e => {
      let r = e._zod.bag;
      r.minimum = t.length;
      r.maximum = t.length;
      r.length = t.length;
    });
    e._zod.check = r => {
      let n = r.value;
      let a = n.length;
      if (a === t.length) {
        return;
      }
      let i = eM(n);
      let o = a > t.length;
      r.issues.push({
        origin: i,
        ...(o ? {
          code: "too_big",
          maximum: t.length
        } : {
          code: "too_small",
          minimum: t.length
        }),
        inclusive: true,
        exact: true,
        input: r.value,
        inst: e,
        continue: !t.abort
      });
    };
  });
  let rA = el("$ZodCheckStringFormat", (e, t) => {
    var r;
    var n;
    rg.init(e, t);
    e._zod.onattach.push(e => {
      let r = e._zod.bag;
      r.format = t.format;
      if (t.pattern) {
        r.patterns ??= new Set();
        r.patterns.add(t.pattern);
      }
    });
    if (t.pattern) {
      (r = e._zod).check ?? (r.check = r => {
        t.pattern.lastIndex = 0;
        if (!t.pattern.test(r.value)) {
          r.issues.push({
            origin: "string",
            code: "invalid_format",
            format: t.format,
            input: r.value,
            ...(t.pattern ? {
              pattern: t.pattern.toString()
            } : {}),
            inst: e,
            continue: !t.abort
          });
        }
      });
    } else {
      (n = e._zod).check ?? (n.check = () => {});
    }
  });
  let rP = el("$ZodCheckRegex", (e, t) => {
    rA.init(e, t);
    e._zod.check = r => {
      t.pattern.lastIndex = 0;
      if (!t.pattern.test(r.value)) {
        r.issues.push({
          origin: "string",
          code: "invalid_format",
          format: "regex",
          input: r.value,
          pattern: t.pattern.toString(),
          inst: e,
          continue: !t.abort
        });
      }
    };
  });
  let rO = el("$ZodCheckLowerCase", (e, t) => {
    t.pattern ??= rm;
    rA.init(e, t);
  });
  let r$ = el("$ZodCheckUpperCase", (e, t) => {
    t.pattern ??= ry;
    rA.init(e, t);
  });
  let rj = el("$ZodCheckIncludes", (e, t) => {
    rg.init(e, t);
    let r = eS(t.includes);
    let n = new RegExp(typeof t.position == "number" ? `^.{${t.position}}${r}` : r);
    t.pattern = n;
    e._zod.onattach.push(e => {
      let t = e._zod.bag;
      t.patterns ??= new Set();
      t.patterns.add(n);
    });
    e._zod.check = r => {
      if (!r.value.includes(t.includes, t.position)) {
        r.issues.push({
          origin: "string",
          code: "invalid_format",
          format: "includes",
          includes: t.includes,
          input: r.value,
          inst: e,
          continue: !t.abort
        });
      }
    };
  });
  let rZ = el("$ZodCheckStartsWith", (e, t) => {
    rg.init(e, t);
    let r = RegExp(`^${eS(t.prefix)}.*`);
    t.pattern ??= r;
    e._zod.onattach.push(e => {
      let t = e._zod.bag;
      t.patterns ??= new Set();
      t.patterns.add(r);
    });
    e._zod.check = r => {
      if (!r.value.startsWith(t.prefix)) {
        r.issues.push({
          origin: "string",
          code: "invalid_format",
          format: "starts_with",
          prefix: t.prefix,
          input: r.value,
          inst: e,
          continue: !t.abort
        });
      }
    };
  });
  let rN = el("$ZodCheckEndsWith", (e, t) => {
    rg.init(e, t);
    let r = RegExp(`.*${eS(t.suffix)}$`);
    t.pattern ??= r;
    e._zod.onattach.push(e => {
      let t = e._zod.bag;
      t.patterns ??= new Set();
      t.patterns.add(r);
    });
    e._zod.check = r => {
      if (!r.value.endsWith(t.suffix)) {
        r.issues.push({
          origin: "string",
          code: "invalid_format",
          format: "ends_with",
          suffix: t.suffix,
          input: r.value,
          inst: e,
          continue: !t.abort
        });
      }
    };
  });
  (e, t) => {
    rg.init(e, t);
    let r = new Set(t.mime);
    e._zod.onattach.push(e => {
      e._zod.bag.mime = t.mime;
    });
    e._zod.check = n => {
      if (!r.has(n.value.type)) {
        n.issues.push({
          code: "invalid_value",
          values: t.mime,
          input: n.value.type,
          inst: e
        });
      }
    };
  };
  let rR = el("$ZodCheckOverwrite", (e, t) => {
    rg.init(e, t);
    e._zod.check = e => {
      e.value = t.tx(e.value);
    };
  });
  class rC {
    constructor(e = []) {
      this.content = [];
      this.indent = 0;
      if (this) {
        this.args = e;
      }
    }
    indented(e) {
      this.indent += 1;
      e(this);
      this.indent -= 1;
    }
    write(e) {
      if (typeof e == "function") {
        e(this, {
          execution: "sync"
        });
        e(this, {
          execution: "async"
        });
        return;
      }
      let t = e.split("\n").filter(e => e);
      let r = Math.min(...t.map(e => e.length - e.trimStart().length));
      for (let e of t.map(e => e.slice(r)).map(e => " ".repeat(this.indent * 2) + e)) {
        this.content.push(e);
      }
    }
    compile() {
      return Function(...this?.args, [...(this?.content ?? [""]).map(e => `  ${e}`)].join("\n"));
    }
  }
  let rM = {
    major: 4,
    minor: 0,
    patch: 0
  };
  let rF = el("$ZodType", (e, t) => {
    var r;
    e ??= {};
    e._zod.def = t;
    e._zod.bag = e._zod.bag || {};
    e._zod.version = rM;
    let n = [...(e._zod.def.checks ?? [])];
    if (e._zod.traits.has("$ZodCheck")) {
      n.unshift(e);
    }
    for (let t of n) {
      for (let r of t._zod.onattach) {
        r(e);
      }
    }
    if (n.length === 0) {
      (r = e._zod).deferred ?? (r.deferred = []);
      e._zod.deferred?.push(() => {
        e._zod.run = e._zod.parse;
      });
    } else {
      let t = (e, t, r) => {
        let n;
        let a = ej(e);
        for (let i of t) {
          if (i._zod.def.when) {
            if (!i._zod.def.when(e)) {
              continue;
            }
          } else if (a) {
            continue;
          }
          let t = e.issues.length;
          let o = i._zod.check(e);
          if (o instanceof Promise && r?.async === false) {
            throw new eu();
          }
          if (n || o instanceof Promise) {
            n = (n ?? Promise.resolve()).then(async () => {
              await o;
              if (e.issues.length !== t) {
                a ||= ej(e, t);
              }
            });
          } else {
            if (e.issues.length === t) {
              continue;
            }
            a ||= ej(e, t);
          }
        }
        if (n) {
          return n.then(() => e);
        } else {
          return e;
        }
      };
      e._zod.run = (r, a) => {
        let i = e._zod.parse(r, a);
        if (i instanceof Promise) {
          if (a.async === false) {
            throw new eu();
          }
          return i.then(e => t(e, n, a));
        }
        return t(i, n, a);
      };
    }
    e["~standard"] = {
      validate: t => {
        try {
          let r = eB(e, t);
          if (r.success) {
            return {
              value: r.data
            };
          } else {
            return {
              issues: r.error?.issues
            };
          }
        } catch (r) {
          return eJ(e, t).then(e => e.success ? {
            value: e.data
          } : {
            issues: e.error?.issues
          });
        }
      },
      vendor: "zod",
      version: 1
    };
  });
  let rD = el("$ZodString", (e, t) => {
    var r;
    let n;
    rF.init(e, t);
    e._zod.pattern = [...(e?._zod.bag?.patterns ?? [])].pop() ?? (n = (r = e._zod.bag) ? `[\\s\\S]{${r?.minimum ?? 0},${r?.maximum ?? ""}}` : "[\\s\\S]*", RegExp(`^${n}$`));
    e._zod.parse = (r, n) => {
      if (t.coerce) {
        try {
          r.value = String(r.value);
        } catch (e) {}
      }
      if (typeof r.value != "string") {
        r.issues.push({
          expected: "string",
          code: "invalid_type",
          input: r.value,
          inst: e
        });
      }
      return r;
    };
  });
  let rL = el("$ZodStringFormat", (e, t) => {
    rA.init(e, t);
    rD.init(e, t);
  });
  let rU = el("$ZodGUID", (e, t) => {
    t.pattern ??= t6;
    rL.init(e, t);
  });
  let rV = el("$ZodUUID", (e, t) => {
    if (t.version) {
      let e = {
        v1: 1,
        v2: 2,
        v3: 3,
        v4: 4,
        v5: 5,
        v6: 6,
        v7: 7,
        v8: 8
      }[t.version];
      if (e === undefined) {
        throw Error(`Invalid UUID version: "${t.version}"`);
      }
      t.pattern ??= t5(e);
    } else {
      t.pattern ??= t5();
    }
    rL.init(e, t);
  });
  let rB = el("$ZodEmail", (e, t) => {
    t.pattern ??= t3;
    rL.init(e, t);
  });
  let rK = el("$ZodURL", (e, t) => {
    rL.init(e, t);
    e._zod.check = r => {
      try {
        let n = r.value;
        let a = new URL(n);
        let i = a.href;
        if (t.hostname) {
          t.hostname.lastIndex = 0;
          if (!t.hostname.test(a.hostname)) {
            r.issues.push({
              code: "invalid_format",
              format: "url",
              note: "Invalid hostname",
              pattern: ra.source,
              input: r.value,
              inst: e,
              continue: !t.abort
            });
          }
        }
        if (t.protocol) {
          t.protocol.lastIndex = 0;
          if (!t.protocol.test(a.protocol.endsWith(":") ? a.protocol.slice(0, -1) : a.protocol)) {
            r.issues.push({
              code: "invalid_format",
              format: "url",
              note: "Invalid protocol",
              pattern: t.protocol.source,
              input: r.value,
              inst: e,
              continue: !t.abort
            });
          }
        }
        if (!n.endsWith("/") && i.endsWith("/")) {
          r.value = i.slice(0, -1);
        } else {
          r.value = i;
        }
        return;
      } catch (n) {
        r.issues.push({
          code: "invalid_format",
          format: "url",
          input: r.value,
          inst: e,
          continue: !t.abort
        });
      }
    };
  });
  let rJ = el("$ZodEmoji", (e, t) => {
    t.pattern ??= RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u");
    rL.init(e, t);
  });
  let rW = el("$ZodNanoID", (e, t) => {
    t.pattern ??= t9;
    rL.init(e, t);
  });
  let rG = el("$ZodCUID", (e, t) => {
    t.pattern ??= tX;
    rL.init(e, t);
  });
  let rq = el("$ZodCUID2", (e, t) => {
    t.pattern ??= tQ;
    rL.init(e, t);
  });
  let rH = el("$ZodULID", (e, t) => {
    t.pattern ??= t0;
    rL.init(e, t);
  });
  let rY = el("$ZodXID", (e, t) => {
    t.pattern ??= t1;
    rL.init(e, t);
  });
  let rX = el("$ZodKSUID", (e, t) => {
    t.pattern ??= t2;
    rL.init(e, t);
  });
  let rQ = el("$ZodISODateTime", (e, t) => {
    let r;
    let n;
    let a;
    t.pattern ?? (r = rl({
      precision: t.precision
    }), n = ["Z"], t.local && n.push(""), t.offset && n.push("([+-]\\d{2}:\\d{2})"), a = `${r}(?:${n.join("|")})`, t.pattern = RegExp(`^${ro}T(?:${a})$`));
    rL.init(e, t);
  });
  let r0 = el("$ZodISODate", (e, t) => {
    t.pattern ??= rs;
    rL.init(e, t);
  });
  let r1 = el("$ZodISOTime", (e, t) => {
    t.pattern ??= RegExp(`^${rl(t)}$`);
    rL.init(e, t);
  });
  let r2 = el("$ZodISODuration", (e, t) => {
    t.pattern ??= t4;
    rL.init(e, t);
  });
  let r9 = el("$ZodIPv4", (e, t) => {
    t.pattern ??= t8;
    rL.init(e, t);
    e._zod.onattach.push(e => {
      e._zod.bag.format = "ipv4";
    });
  });
  let r4 = el("$ZodIPv6", (e, t) => {
    t.pattern ??= t7;
    rL.init(e, t);
    e._zod.onattach.push(e => {
      e._zod.bag.format = "ipv6";
    });
    e._zod.check = r => {
      try {
        new URL(`http://[${r.value}]`);
      } catch {
        r.issues.push({
          code: "invalid_format",
          format: "ipv6",
          input: r.value,
          inst: e,
          continue: !t.abort
        });
      }
    };
  });
  let r6 = el("$ZodCIDRv4", (e, t) => {
    t.pattern ??= re;
    rL.init(e, t);
  });
  let r5 = el("$ZodCIDRv6", (e, t) => {
    t.pattern ??= rt;
    rL.init(e, t);
    e._zod.check = r => {
      let [n, a] = r.value.split("/");
      try {
        if (!a) {
          throw Error();
        }
        let e = Number(a);
        if (`${e}` !== a || e < 0 || e > 128) {
          throw Error();
        }
        new URL(`http://[${n}]`);
      } catch {
        r.issues.push({
          code: "invalid_format",
          format: "cidrv6",
          input: r.value,
          inst: e,
          continue: !t.abort
        });
      }
    };
  });
  function r3(e) {
    if (e === "") {
      return true;
    }
    if (e.length % 4 != 0) {
      return false;
    }
    try {
      atob(e);
      return true;
    } catch {
      return false;
    }
  }
  let r8 = el("$ZodBase64", (e, t) => {
    t.pattern ??= rr;
    rL.init(e, t);
    e._zod.onattach.push(e => {
      e._zod.bag.contentEncoding = "base64";
    });
    e._zod.check = r => {
      if (!r3(r.value)) {
        r.issues.push({
          code: "invalid_format",
          format: "base64",
          input: r.value,
          inst: e,
          continue: !t.abort
        });
      }
    };
  });
  let r7 = el("$ZodBase64URL", (e, t) => {
    t.pattern ??= rn;
    rL.init(e, t);
    e._zod.onattach.push(e => {
      e._zod.bag.contentEncoding = "base64url";
    });
    e._zod.check = r => {
      if (!function (e) {
        if (!rn.test(e)) {
          return false;
        }
        let t = e.replace(/[-_]/g, e => e === "-" ? "+" : "/");
        return r3(t.padEnd(Math.ceil(t.length / 4) * 4, "="));
      }(r.value)) {
        r.issues.push({
          code: "invalid_format",
          format: "base64url",
          input: r.value,
          inst: e,
          continue: !t.abort
        });
      }
    };
  });
  let ne = el("$ZodE164", (e, t) => {
    t.pattern ??= ri;
    rL.init(e, t);
  });
  let nt = el("$ZodJWT", (e, t) => {
    rL.init(e, t);
    e._zod.check = r => {
      if (!function (e, t = null) {
        try {
          let r = e.split(".");
          if (r.length !== 3) {
            return false;
          }
          let [n] = r;
          if (!n) {
            return false;
          }
          let a = JSON.parse(atob(n));
          if ("typ" in a && a?.typ !== "JWT" || !a.alg || t && (!("alg" in a) || a.alg !== t)) {
            return false;
          }
          return true;
        } catch {
          return false;
        }
      }(r.value, t.alg)) {
        r.issues.push({
          code: "invalid_format",
          format: "jwt",
          input: r.value,
          inst: e,
          continue: !t.abort
        });
      }
    };
  });
  (e, t) => {
    rL.init(e, t);
    e._zod.check = r => {
      if (!t.fn(r.value)) {
        r.issues.push({
          code: "invalid_format",
          format: t.format,
          input: r.value,
          inst: e,
          continue: !t.abort
        });
      }
    };
  };
  let nr = el("$ZodNumber", (e, t) => {
    rF.init(e, t);
    e._zod.pattern = e._zod.bag.pattern ?? rd;
    e._zod.parse = (r, n) => {
      if (t.coerce) {
        try {
          r.value = Number(r.value);
        } catch (e) {}
      }
      let a = r.value;
      if (typeof a == "number" && !Number.isNaN(a) && Number.isFinite(a)) {
        return r;
      }
      let i = typeof a == "number" ? Number.isNaN(a) ? "NaN" : Number.isFinite(a) ? undefined : "Infinity" : undefined;
      r.issues.push({
        expected: "number",
        code: "invalid_type",
        input: a,
        inst: e,
        ...(i ? {
          received: i
        } : {})
      });
      return r;
    };
  });
  let nn = el("$ZodNumber", (e, t) => {
    rk.init(e, t);
    nr.init(e, t);
  });
  let na = el("$ZodBoolean", (e, t) => {
    rF.init(e, t);
    e._zod.pattern = rp;
    e._zod.parse = (r, n) => {
      if (t.coerce) {
        try {
          r.value = !!r.value;
        } catch (e) {}
      }
      let a = r.value;
      if (typeof a != "boolean") {
        r.issues.push({
          expected: "boolean",
          code: "invalid_type",
          input: a,
          inst: e
        });
      }
      return r;
    };
  });
  let ni = el("$ZodBigInt", (e, t) => {
    rF.init(e, t);
    e._zod.pattern = ru;
    e._zod.parse = (r, n) => {
      if (t.coerce) {
        try {
          r.value = BigInt(r.value);
        } catch (e) {}
      }
      if (typeof r.value != "bigint") {
        r.issues.push({
          expected: "bigint",
          code: "invalid_type",
          input: r.value,
          inst: e
        });
      }
      return r;
    };
  });
  (e, t) => {
    rz.init(e, t);
    ni.init(e, t);
  };
  let no = el("$ZodNull", (e, t) => {
    rF.init(e, t);
    e._zod.pattern = rf;
    e._zod.values = new Set([null]);
    e._zod.parse = (t, r) => {
      let n = t.value;
      if (n !== null) {
        t.issues.push({
          expected: "null",
          code: "invalid_type",
          input: n,
          inst: e
        });
      }
      return t;
    };
  });
  let ns = el("$ZodAny", (e, t) => {
    rF.init(e, t);
    e._zod.parse = e => e;
  });
  let nl = el("$ZodUnknown", (e, t) => {
    rF.init(e, t);
    e._zod.parse = e => e;
  });
  let nu = el("$ZodNever", (e, t) => {
    rF.init(e, t);
    e._zod.parse = (t, r) => {
      t.issues.push({
        expected: "never",
        code: "invalid_type",
        input: t.value,
        inst: e
      });
      return t;
    };
  });
  function nc(e, t, r) {
    if (e.issues.length) {
      t.issues.push(...eZ(r, e.issues));
    }
    t.value[r] = e.value;
  }
  (e, t) => {
    rF.init(e, t);
    e._zod.parse = (t, r) => {
      let n = t.value;
      if (n !== undefined) {
        t.issues.push({
          expected: "void",
          code: "invalid_type",
          input: n,
          inst: e
        });
      }
      return t;
    };
  };
  (e, t) => {
    rF.init(e, t);
    e._zod.parse = (r, n) => {
      if (t.coerce) {
        try {
          r.value = new Date(r.value);
        } catch (e) {}
      }
      let a = r.value;
      let i = a instanceof Date;
      if (!i || !!Number.isNaN(a.getTime())) {
        r.issues.push({
          expected: "date",
          code: "invalid_type",
          input: a,
          ...(i ? {
            received: "Invalid Date"
          } : {}),
          inst: e
        });
      }
      return r;
    };
  };
  let nd = el("$ZodArray", (e, t) => {
    rF.init(e, t);
    e._zod.parse = (r, n) => {
      let a = r.value;
      if (!Array.isArray(a)) {
        r.issues.push({
          expected: "array",
          code: "invalid_type",
          input: a,
          inst: e
        });
        return r;
      }
      r.value = Array(a.length);
      let i = [];
      for (let e = 0; e < a.length; e++) {
        let o = a[e];
        let s = t.element._zod.run({
          value: o,
          issues: []
        }, n);
        if (s instanceof Promise) {
          i.push(s.then(t => nc(t, r, e)));
        } else {
          nc(s, r, e);
        }
      }
      if (i.length) {
        return Promise.all(i).then(() => r);
      } else {
        return r;
      }
    };
  });
  function np(e, t, r) {
    if (e.issues.length) {
      t.issues.push(...eZ(r, e.issues));
    }
    t.value[r] = e.value;
  }
  function nf(e, t, r, n) {
    if (e.issues.length) {
      if (n[r] === undefined) {
        if (r in n) {
          t.value[r] = undefined;
        } else {
          t.value[r] = e.value;
        }
      } else {
        t.issues.push(...eZ(r, e.issues));
      }
    } else if (e.value === undefined) {
      if (r in n) {
        t.value[r] = undefined;
      }
    } else {
      t.value[r] = e.value;
    }
  }
  let nh = el("$ZodObject", (e, t) => {
    let r;
    let n;
    rF.init(e, t);
    let a = eh(() => {
      let e = Object.keys(t.shape);
      for (let r of e) {
        if (!(t.shape[r] instanceof rF)) {
          throw Error(`Invalid element at key "${r}": expected a Zod schema`);
        }
      }
      let r = eP(t.shape);
      return {
        shape: t.shape,
        keys: e,
        keySet: new Set(e),
        numKeys: e.length,
        optionalKeys: new Set(r)
      };
    });
    ev(e._zod, "propValues", () => {
      let e = t.shape;
      let r = {};
      for (let t in e) {
        let n = e[t]._zod;
        if (n.values) {
          r[t] ??= new Set();
          for (let e of n.values) {
            r[t].add(e);
          }
        }
      }
      return r;
    });
    let i = !ec.jitless;
    let o = i && ez.value;
    let s = t.catchall;
    e._zod.parse = (l, u) => {
      n ??= a.value;
      let c = l.value;
      if (!ek(c)) {
        l.issues.push({
          expected: "object",
          code: "invalid_type",
          input: c,
          inst: e
        });
        return l;
      }
      let d = [];
      if (i && o && u?.async === false && u.jitless !== true) {
        r ||= (e => {
          let t = new rC(["shape", "payload", "ctx"]);
          let r = a.value;
          let n = e => {
            let t = eb(e);
            return `shape[${t}]._zod.run({ value: input[${t}], issues: [] }, ctx)`;
          };
          t.write("const input = payload.value;");
          let i = Object.create(null);
          let o = 0;
          for (let e of r.keys) {
            i[e] = `key_${o++}`;
          }
          t.write("const newResult = {}");
          for (let e of r.keys) {
            if (r.optionalKeys.has(e)) {
              let r = i[e];
              t.write(`const ${r} = ${n(e)};`);
              let a = eb(e);
              t.write(`
        if (${r}.issues.length) {
          if (input[${a}] === undefined) {
            if (${a} in input) {
              newResult[${a}] = undefined;
            }
          } else {
            payload.issues = payload.issues.concat(
              ${r}.issues.map((iss) => ({
                ...iss,
                path: iss.path ? [${a}, ...iss.path] : [${a}],
              }))
            );
          }
        } else if (${r}.value === undefined) {
          if (${a} in input) newResult[${a}] = undefined;
        } else {
          newResult[${a}] = ${r}.value;
        }
        `);
            } else {
              let r = i[e];
              t.write(`const ${r} = ${n(e)};`);
              t.write(`
          if (${r}.issues.length) payload.issues = payload.issues.concat(${r}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${eb(e)}, ...iss.path] : [${eb(e)}]
          })));`);
              t.write(`newResult[${eb(e)}] = ${r}.value`);
            }
          }
          t.write("payload.value = newResult;");
          t.write("return payload;");
          let s = t.compile();
          return (t, r) => s(e, t, r);
        })(t.shape);
        l = r(l, u);
      } else {
        l.value = {};
        let e = n.shape;
        for (let t of n.keys) {
          let r = e[t];
          let n = r._zod.run({
            value: c[t],
            issues: []
          }, u);
          let a = r._zod.optin === "optional" && r._zod.optout === "optional";
          if (n instanceof Promise) {
            d.push(n.then(e => a ? nf(e, l, t, c) : np(e, l, t)));
          } else if (a) {
            nf(n, l, t, c);
          } else {
            np(n, l, t);
          }
        }
      }
      if (!s) {
        if (d.length) {
          return Promise.all(d).then(() => l);
        } else {
          return l;
        }
      }
      let p = [];
      let f = n.keySet;
      let h = s._zod;
      let m = h.def.type;
      for (let e of Object.keys(c)) {
        if (f.has(e)) {
          continue;
        }
        if (m === "never") {
          p.push(e);
          continue;
        }
        let t = h.run({
          value: c[e],
          issues: []
        }, u);
        if (t instanceof Promise) {
          d.push(t.then(t => np(t, l, e)));
        } else {
          np(t, l, e);
        }
      }
      if (p.length) {
        l.issues.push({
          code: "unrecognized_keys",
          keys: p,
          input: c,
          inst: e
        });
      }
      if (d.length) {
        return Promise.all(d).then(() => l);
      } else {
        return l;
      }
    };
  });
  function nm(e, t, r, n) {
    for (let r of e) {
      if (r.issues.length === 0) {
        t.value = r.value;
        return t;
      }
    }
    t.issues.push({
      code: "invalid_union",
      input: t.value,
      inst: r,
      errors: e.map(e => e.issues.map(e => eR(e, n, ed())))
    });
    return t;
  }
  let ny = el("$ZodUnion", (e, t) => {
    rF.init(e, t);
    ev(e._zod, "optin", () => t.options.some(e => e._zod.optin === "optional") ? "optional" : undefined);
    ev(e._zod, "optout", () => t.options.some(e => e._zod.optout === "optional") ? "optional" : undefined);
    ev(e._zod, "values", () => {
      if (t.options.every(e => e._zod.values)) {
        return new Set(t.options.flatMap(e => Array.from(e._zod.values)));
      }
    });
    ev(e._zod, "pattern", () => {
      if (t.options.every(e => e._zod.pattern)) {
        let e = t.options.map(e => e._zod.pattern);
        return RegExp(`^(${e.map(e => ey(e.source)).join("|")})$`);
      }
    });
    e._zod.parse = (r, n) => {
      let a = false;
      let i = [];
      for (let e of t.options) {
        let t = e._zod.run({
          value: r.value,
          issues: []
        }, n);
        if (t instanceof Promise) {
          i.push(t);
          a = true;
        } else {
          if (t.issues.length === 0) {
            return t;
          }
          i.push(t);
        }
      }
      if (a) {
        return Promise.all(i).then(t => nm(t, r, e, n));
      } else {
        return nm(i, r, e, n);
      }
    };
  });
  let ng = el("$ZodDiscriminatedUnion", (e, t) => {
    ny.init(e, t);
    let r = e._zod.parse;
    ev(e._zod, "propValues", () => {
      let e = {};
      for (let r of t.options) {
        let n = r._zod.propValues;
        if (!n || Object.keys(n).length === 0) {
          throw Error(`Invalid discriminated union option at index "${t.options.indexOf(r)}"`);
        }
        for (let [t, r] of Object.entries(n)) {
          e[t] ||= new Set();
          for (let n of r) {
            e[t].add(n);
          }
        }
      }
      return e;
    });
    let n = eh(() => {
      let e = t.options;
      let r = new Map();
      for (let n of e) {
        let e = n._zod.propValues[t.discriminator];
        if (!e || e.size === 0) {
          throw Error(`Invalid discriminated union option at index "${t.options.indexOf(n)}"`);
        }
        for (let t of e) {
          if (r.has(t)) {
            throw Error(`Duplicate discriminator value "${String(t)}"`);
          }
          r.set(t, n);
        }
      }
      return r;
    });
    e._zod.parse = (a, i) => {
      let o = a.value;
      if (!ek(o)) {
        a.issues.push({
          code: "invalid_type",
          expected: "object",
          input: o,
          inst: e
        });
        return a;
      }
      let s = n.value.get(o?.[t.discriminator]);
      if (s) {
        return s._zod.run(a, i);
      } else if (t.unionFallback) {
        return r(a, i);
      } else {
        a.issues.push({
          code: "invalid_union",
          errors: [],
          note: "No matching discriminator",
          input: o,
          path: [t.discriminator],
          inst: e
        });
        return a;
      }
    };
  });
  let nv = el("$ZodIntersection", (e, t) => {
    rF.init(e, t);
    e._zod.parse = (e, r) => {
      let n = e.value;
      let a = t.left._zod.run({
        value: n,
        issues: []
      }, r);
      let i = t.right._zod.run({
        value: n,
        issues: []
      }, r);
      if (a instanceof Promise || i instanceof Promise) {
        return Promise.all([a, i]).then(([t, r]) => n_(e, t, r));
      } else {
        return n_(e, a, i);
      }
    };
  });
  function n_(e, t, r) {
    if (t.issues.length) {
      e.issues.push(...t.issues);
    }
    if (r.issues.length) {
      e.issues.push(...r.issues);
    }
    if (ej(e)) {
      return e;
    }
    let n = function e(t, r) {
      if (t === r || t instanceof Date && r instanceof Date && +t == +r) {
        return {
          valid: true,
          data: t
        };
      }
      if (eE(t) && eE(r)) {
        let n = Object.keys(r);
        let a = Object.keys(t).filter(e => n.indexOf(e) !== -1);
        let i = {
          ...t,
          ...r
        };
        for (let n of a) {
          let a = e(t[n], r[n]);
          if (!a.valid) {
            return {
              valid: false,
              mergeErrorPath: [n, ...a.mergeErrorPath]
            };
          }
          i[n] = a.data;
        }
        return {
          valid: true,
          data: i
        };
      }
      if (Array.isArray(t) && Array.isArray(r)) {
        if (t.length !== r.length) {
          return {
            valid: false,
            mergeErrorPath: []
          };
        }
        let n = [];
        for (let a = 0; a < t.length; a++) {
          let i = e(t[a], r[a]);
          if (!i.valid) {
            return {
              valid: false,
              mergeErrorPath: [a, ...i.mergeErrorPath]
            };
          }
          n.push(i.data);
        }
        return {
          valid: true,
          data: n
        };
      }
      return {
        valid: false,
        mergeErrorPath: []
      };
    }(t.value, r.value);
    if (!n.valid) {
      throw Error(`Unmergable intersection. Error path: ${JSON.stringify(n.mergeErrorPath)}`);
    }
    e.value = n.data;
    return e;
  }
  function nb(e, t, r) {
    if (e.issues.length) {
      t.issues.push(...eZ(r, e.issues));
    }
    t.value[r] = e.value;
  }
  (e, t) => {
    rF.init(e, t);
    let r = t.items;
    let n = r.length - [...r].reverse().findIndex(e => e._zod.optin !== "optional");
    e._zod.parse = (a, i) => {
      let o = a.value;
      if (!Array.isArray(o)) {
        a.issues.push({
          input: o,
          inst: e,
          expected: "tuple",
          code: "invalid_type"
        });
        return a;
      }
      a.value = [];
      let s = [];
      if (!t.rest) {
        let t = o.length > r.length;
        let i = o.length < n - 1;
        if (t || i) {
          a.issues.push({
            input: o,
            inst: e,
            origin: "array",
            ...(t ? {
              code: "too_big",
              maximum: r.length
            } : {
              code: "too_small",
              minimum: r.length
            })
          });
          return a;
        }
      }
      let l = -1;
      for (let e of r) {
        if (++l >= o.length && l >= n) {
          continue;
        }
        let t = e._zod.run({
          value: o[l],
          issues: []
        }, i);
        if (t instanceof Promise) {
          s.push(t.then(e => nb(e, a, l)));
        } else {
          nb(t, a, l);
        }
      }
      if (t.rest) {
        for (let e of o.slice(r.length)) {
          l++;
          let r = t.rest._zod.run({
            value: e,
            issues: []
          }, i);
          if (r instanceof Promise) {
            s.push(r.then(e => nb(e, a, l)));
          } else {
            nb(r, a, l);
          }
        }
      }
      if (s.length) {
        return Promise.all(s).then(() => a);
      } else {
        return a;
      }
    };
  };
  let nw = el("$ZodRecord", (e, t) => {
    rF.init(e, t);
    e._zod.parse = (r, n) => {
      let a = r.value;
      if (!eE(a)) {
        r.issues.push({
          expected: "record",
          code: "invalid_type",
          input: a,
          inst: e
        });
        return r;
      }
      let i = [];
      if (t.keyType._zod.values) {
        let o;
        let s = t.keyType._zod.values;
        r.value = {};
        for (let e of s) {
          if (typeof e == "string" || typeof e == "number" || typeof e == "symbol") {
            let o = t.valueType._zod.run({
              value: a[e],
              issues: []
            }, n);
            if (o instanceof Promise) {
              i.push(o.then(t => {
                if (t.issues.length) {
                  r.issues.push(...eZ(e, t.issues));
                }
                r.value[e] = t.value;
              }));
            } else {
              if (o.issues.length) {
                r.issues.push(...eZ(e, o.issues));
              }
              r.value[e] = o.value;
            }
          }
        }
        for (let e in a) {
          if (!s.has(e)) {
            (o = o ?? []).push(e);
          }
        }
        if (o && o.length > 0) {
          r.issues.push({
            code: "unrecognized_keys",
            input: a,
            inst: e,
            keys: o
          });
        }
      } else {
        r.value = {};
        for (let o of Reflect.ownKeys(a)) {
          if (o === "__proto__") {
            continue;
          }
          let s = t.keyType._zod.run({
            value: o,
            issues: []
          }, n);
          if (s instanceof Promise) {
            throw Error("Async schemas not supported in object keys currently");
          }
          if (s.issues.length) {
            r.issues.push({
              origin: "record",
              code: "invalid_key",
              issues: s.issues.map(e => eR(e, n, ed())),
              input: o,
              path: [o],
              inst: e
            });
            r.value[s.value] = s.value;
            continue;
          }
          let l = t.valueType._zod.run({
            value: a[o],
            issues: []
          }, n);
          if (l instanceof Promise) {
            i.push(l.then(e => {
              if (e.issues.length) {
                r.issues.push(...eZ(o, e.issues));
              }
              r.value[s.value] = e.value;
            }));
          } else {
            if (l.issues.length) {
              r.issues.push(...eZ(o, l.issues));
            }
            r.value[s.value] = l.value;
          }
        }
      }
      if (i.length) {
        return Promise.all(i).then(() => r);
      } else {
        return r;
      }
    };
  });
  function nk(e, t, r, n, a, i, o) {
    if (e.issues.length) {
      if (eI.has(typeof n)) {
        r.issues.push(...eZ(n, e.issues));
      } else {
        r.issues.push({
          origin: "map",
          code: "invalid_key",
          input: a,
          inst: i,
          issues: e.issues.map(e => eR(e, o, ed()))
        });
      }
    }
    if (t.issues.length) {
      if (eI.has(typeof n)) {
        r.issues.push(...eZ(n, t.issues));
      } else {
        r.issues.push({
          origin: "map",
          code: "invalid_element",
          input: a,
          inst: i,
          key: n,
          issues: t.issues.map(e => eR(e, o, ed()))
        });
      }
    }
    r.value.set(e.value, t.value);
  }
  function nz(e, t) {
    if (e.issues.length) {
      t.issues.push(...e.issues);
    }
    t.value.add(e.value);
  }
  (e, t) => {
    rF.init(e, t);
    e._zod.parse = (r, n) => {
      let a = r.value;
      if (!(a instanceof Map)) {
        r.issues.push({
          expected: "map",
          code: "invalid_type",
          input: a,
          inst: e
        });
        return r;
      }
      let i = [];
      r.value = new Map();
      for (let [o, s] of a) {
        let l = t.keyType._zod.run({
          value: o,
          issues: []
        }, n);
        let u = t.valueType._zod.run({
          value: s,
          issues: []
        }, n);
        if (l instanceof Promise || u instanceof Promise) {
          i.push(Promise.all([l, u]).then(([t, i]) => {
            nk(t, i, r, o, a, e, n);
          }));
        } else {
          nk(l, u, r, o, a, e, n);
        }
      }
      if (i.length) {
        return Promise.all(i).then(() => r);
      } else {
        return r;
      }
    };
  };
  (e, t) => {
    rF.init(e, t);
    e._zod.parse = (r, n) => {
      let a = r.value;
      if (!(a instanceof Set)) {
        r.issues.push({
          input: a,
          inst: e,
          expected: "set",
          code: "invalid_type"
        });
        return r;
      }
      let i = [];
      r.value = new Set();
      for (let e of a) {
        let a = t.valueType._zod.run({
          value: e,
          issues: []
        }, n);
        if (a instanceof Promise) {
          i.push(a.then(e => nz(e, r)));
        } else {
          nz(a, r);
        }
      }
      if (i.length) {
        return Promise.all(i).then(() => r);
      } else {
        return r;
      }
    };
  };
  let nE = el("$ZodEnum", (e, t) => {
    rF.init(e, t);
    let r = ep(t.entries);
    e._zod.values = new Set(r);
    e._zod.pattern = RegExp(`^(${r.filter(e => eI.has(typeof e)).map(e => typeof e == "string" ? eS(e) : e.toString()).join("|")})$`);
    e._zod.parse = (t, n) => {
      let a = t.value;
      if (!e._zod.values.has(a)) {
        t.issues.push({
          code: "invalid_value",
          values: r,
          input: a,
          inst: e
        });
      }
      return t;
    };
  });
  let nI = el("$ZodLiteral", (e, t) => {
    rF.init(e, t);
    e._zod.values = new Set(t.values);
    e._zod.pattern = RegExp(`^(${t.values.map(e => typeof e == "string" ? eS(e) : e ? e.toString() : String(e)).join("|")})$`);
    e._zod.parse = (r, n) => {
      let a = r.value;
      if (!e._zod.values.has(a)) {
        r.issues.push({
          code: "invalid_value",
          values: t.values,
          input: a,
          inst: e
        });
      }
      return r;
    };
  });
  (e, t) => {
    rF.init(e, t);
    e._zod.parse = (t, r) => {
      let n = t.value;
      if (!(n instanceof File)) {
        t.issues.push({
          expected: "file",
          code: "invalid_type",
          input: n,
          inst: e
        });
      }
      return t;
    };
  };
  let nx = el("$ZodTransform", (e, t) => {
    rF.init(e, t);
    e._zod.parse = (e, r) => {
      let n = t.transform(e.value, e);
      if (r.async) {
        return (n instanceof Promise ? n : Promise.resolve(n)).then(t => {
          e.value = t;
          return e;
        });
      }
      if (n instanceof Promise) {
        throw new eu();
      }
      e.value = n;
      return e;
    };
  });
  let nS = el("$ZodOptional", (e, t) => {
    rF.init(e, t);
    e._zod.optin = "optional";
    e._zod.optout = "optional";
    ev(e._zod, "values", () => t.innerType._zod.values ? new Set([...t.innerType._zod.values, undefined]) : undefined);
    ev(e._zod, "pattern", () => {
      let e = t.innerType._zod.pattern;
      if (e) {
        return RegExp(`^(${ey(e.source)})?$`);
      } else {
        return undefined;
      }
    });
    e._zod.parse = (e, r) => t.innerType._zod.optin === "optional" ? t.innerType._zod.run(e, r) : e.value === undefined ? e : t.innerType._zod.run(e, r);
  });
  let nT = el("$ZodNullable", (e, t) => {
    rF.init(e, t);
    ev(e._zod, "optin", () => t.innerType._zod.optin);
    ev(e._zod, "optout", () => t.innerType._zod.optout);
    ev(e._zod, "pattern", () => {
      let e = t.innerType._zod.pattern;
      if (e) {
        return RegExp(`^(${ey(e.source)}|null)$`);
      } else {
        return undefined;
      }
    });
    ev(e._zod, "values", () => t.innerType._zod.values ? new Set([...t.innerType._zod.values, null]) : undefined);
    e._zod.parse = (e, r) => e.value === null ? e : t.innerType._zod.run(e, r);
  });
  let nA = el("$ZodDefault", (e, t) => {
    rF.init(e, t);
    e._zod.optin = "optional";
    ev(e._zod, "values", () => t.innerType._zod.values);
    e._zod.parse = (e, r) => {
      if (e.value === undefined) {
        e.value = t.defaultValue;
        return e;
      }
      let n = t.innerType._zod.run(e, r);
      if (n instanceof Promise) {
        return n.then(e => nP(e, t));
      } else {
        return nP(n, t);
      }
    };
  });
  function nP(e, t) {
    if (e.value === undefined) {
      e.value = t.defaultValue;
    }
    return e;
  }
  let nO = el("$ZodPrefault", (e, t) => {
    rF.init(e, t);
    e._zod.optin = "optional";
    ev(e._zod, "values", () => t.innerType._zod.values);
    e._zod.parse = (e, r) => {
      if (e.value === undefined) {
        e.value = t.defaultValue;
      }
      return t.innerType._zod.run(e, r);
    };
  });
  let n$ = el("$ZodNonOptional", (e, t) => {
    rF.init(e, t);
    ev(e._zod, "values", () => {
      let e = t.innerType._zod.values;
      if (e) {
        return new Set([...e].filter(e => e !== undefined));
      } else {
        return undefined;
      }
    });
    e._zod.parse = (r, n) => {
      let a = t.innerType._zod.run(r, n);
      if (a instanceof Promise) {
        return a.then(t => nj(t, e));
      } else {
        return nj(a, e);
      }
    };
  });
  function nj(e, t) {
    if (!e.issues.length && e.value === undefined) {
      e.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: e.value,
        inst: t
      });
    }
    return e;
  }
  (e, t) => {
    rF.init(e, t);
    e._zod.parse = (e, r) => {
      let n = t.innerType._zod.run(e, r);
      if (n instanceof Promise) {
        return n.then(t => {
          e.value = t.issues.length === 0;
          return e;
        });
      } else {
        e.value = n.issues.length === 0;
        return e;
      }
    };
  };
  let nZ = el("$ZodCatch", (e, t) => {
    rF.init(e, t);
    e._zod.optin = "optional";
    ev(e._zod, "optout", () => t.innerType._zod.optout);
    ev(e._zod, "values", () => t.innerType._zod.values);
    e._zod.parse = (e, r) => {
      let n = t.innerType._zod.run(e, r);
      if (n instanceof Promise) {
        return n.then(n => {
          e.value = n.value;
          if (n.issues.length) {
            e.value = t.catchValue({
              ...e,
              error: {
                issues: n.issues.map(e => eR(e, r, ed()))
              },
              input: e.value
            });
            e.issues = [];
          }
          return e;
        });
      } else {
        e.value = n.value;
        if (n.issues.length) {
          e.value = t.catchValue({
            ...e,
            error: {
              issues: n.issues.map(e => eR(e, r, ed()))
            },
            input: e.value
          });
          e.issues = [];
        }
        return e;
      }
    };
  });
  (e, t) => {
    rF.init(e, t);
    e._zod.parse = (t, r) => {
      if (typeof t.value != "number" || !Number.isNaN(t.value)) {
        t.issues.push({
          input: t.value,
          inst: e,
          expected: "nan",
          code: "invalid_type"
        });
      }
      return t;
    };
  };
  let nN = el("$ZodPipe", (e, t) => {
    rF.init(e, t);
    ev(e._zod, "values", () => t.in._zod.values);
    ev(e._zod, "optin", () => t.in._zod.optin);
    ev(e._zod, "optout", () => t.out._zod.optout);
    e._zod.parse = (e, r) => {
      let n = t.in._zod.run(e, r);
      if (n instanceof Promise) {
        return n.then(e => nR(e, t, r));
      } else {
        return nR(n, t, r);
      }
    };
  });
  function nR(e, t, r) {
    if (ej(e)) {
      return e;
    } else {
      return t.out._zod.run({
        value: e.value,
        issues: e.issues
      }, r);
    }
  }
  let nC = el("$ZodReadonly", (e, t) => {
    rF.init(e, t);
    ev(e._zod, "propValues", () => t.innerType._zod.propValues);
    ev(e._zod, "values", () => t.innerType._zod.values);
    ev(e._zod, "optin", () => t.innerType._zod.optin);
    ev(e._zod, "optout", () => t.innerType._zod.optout);
    e._zod.parse = (e, r) => {
      let n = t.innerType._zod.run(e, r);
      if (n instanceof Promise) {
        return n.then(nM);
      } else {
        return nM(n);
      }
    };
  });
  function nM(e) {
    e.value = Object.freeze(e.value);
    return e;
  }
  (e, t) => {
    rF.init(e, t);
    let r = [];
    for (let e of t.parts) {
      if (e instanceof rF) {
        if (!e._zod.pattern) {
          throw Error(`Invalid template literal part, no pattern found: ${[...e._zod.traits].shift()}`);
        }
        let t = e._zod.pattern instanceof RegExp ? e._zod.pattern.source : e._zod.pattern;
        if (!t) {
          throw Error(`Invalid template literal part: ${e._zod.traits}`);
        }
        let n = +!!t.startsWith("^");
        let a = t.endsWith("$") ? t.length - 1 : t.length;
        r.push(t.slice(n, a));
      } else if (e === null || ex.has(typeof e)) {
        r.push(eS(`${e}`));
      } else {
        throw Error(`Invalid template literal part: ${e}`);
      }
    }
    e._zod.pattern = RegExp(`^${r.join("")}$`);
    e._zod.parse = (t, r) => {
      if (typeof t.value != "string") {
        t.issues.push({
          input: t.value,
          inst: e,
          expected: "template_literal",
          code: "invalid_type"
        });
      } else {
        e._zod.pattern.lastIndex = 0;
        if (!e._zod.pattern.test(t.value)) {
          t.issues.push({
            input: t.value,
            inst: e,
            code: "invalid_format",
            format: "template_literal",
            pattern: e._zod.pattern.source
          });
        }
      }
      return t;
    };
  };
  (e, t) => {
    rF.init(e, t);
    e._zod.parse = (e, r) => Promise.resolve(e.value).then(e => t.innerType._zod.run({
      value: e,
      issues: []
    }, r));
  };
  let nF = el("$ZodLazy", (e, t) => {
    rF.init(e, t);
    ev(e._zod, "innerType", () => t.getter());
    ev(e._zod, "pattern", () => e._zod.innerType._zod.pattern);
    ev(e._zod, "propValues", () => e._zod.innerType._zod.propValues);
    ev(e._zod, "optin", () => e._zod.innerType._zod.optin);
    ev(e._zod, "optout", () => e._zod.innerType._zod.optout);
    e._zod.parse = (t, r) => e._zod.innerType._zod.run(t, r);
  });
  let nD = el("$ZodCustom", (e, t) => {
    rg.init(e, t);
    rF.init(e, t);
    e._zod.parse = (e, t) => e;
    e._zod.check = r => {
      let n = r.value;
      let a = t.fn(n);
      if (a instanceof Promise) {
        return a.then(t => nL(t, r, n, e));
      }
      nL(a, r, n, e);
    };
  });
  function nL(e, t, r, n) {
    if (!e) {
      let e = {
        code: "custom",
        input: r,
        inst: n,
        path: [...(n._zod.def.path ?? [])],
        continue: !n._zod.def.abort
      };
      if (n._zod.def.params) {
        e.params = n._zod.def.params;
      }
      t.issues.push(eF(e));
    }
  }
  function nU(e, t) {
    return new e({
      type: "string",
      format: "guid",
      check: "string_format",
      abort: false,
      ...eA(t)
    });
  }
  function nV(e, t) {
    return new r_({
      check: "less_than",
      ...eA(t),
      value: e,
      inclusive: false
    });
  }
  function nB(e, t) {
    return new r_({
      check: "less_than",
      ...eA(t),
      value: e,
      inclusive: true
    });
  }
  function nK(e, t) {
    return new rb({
      check: "greater_than",
      ...eA(t),
      value: e,
      inclusive: false
    });
  }
  function nJ(e, t) {
    return new rb({
      check: "greater_than",
      ...eA(t),
      value: e,
      inclusive: true
    });
  }
  function nW(e, t) {
    return new rw({
      check: "multiple_of",
      ...eA(t),
      value: e
    });
  }
  function nG(e, t) {
    return new rx({
      check: "max_length",
      ...eA(t),
      maximum: e
    });
  }
  function nq(e, t) {
    return new rS({
      check: "min_length",
      ...eA(t),
      minimum: e
    });
  }
  function nH(e, t) {
    return new rT({
      check: "length_equals",
      ...eA(t),
      length: e
    });
  }
  function nY(e) {
    return new rR({
      check: "overwrite",
      tx: e
    });
  }
  var nX = e.i(876940);
  var nX = nX;
  var nQ = nX;
  var n0 = nX;
  var n1 = nX;
  var n2 = nX;
  var n9 = nX;
  var n4 = nX;
  var n6 = nX;
  var n5 = nX;
  var n3 = nX;
  let n8 = el("ZodISODateTime", (e, t) => {
    rQ.init(e, t);
    ao.init(e, t);
  });
  let n7 = el("ZodISODate", (e, t) => {
    r0.init(e, t);
    ao.init(e, t);
  });
  let ae = el("ZodISOTime", (e, t) => {
    r1.init(e, t);
    ao.init(e, t);
  });
  let at = el("ZodISODuration", (e, t) => {
    r2.init(e, t);
    ao.init(e, t);
  });
  let ar = el("ZodType", (e, t) => {
    rF.init(e, t);
    e.def = t;
    Object.defineProperty(e, "_def", {
      value: t
    });
    e.check = (...r) => e.clone({
      ...t,
      checks: [...(t.checks ?? []), ...r.map(e => typeof e == "function" ? {
        _zod: {
          check: e,
          def: {
            check: "custom"
          },
          onattach: []
        }
      } : e)]
    });
    e.clone = (t, r) => eT(e, t, r);
    e.brand = () => e;
    e.register = (t, r) => {
      t.add(e, r);
      return e;
    };
    e.parse = (t, r) => eG(e, t, r, {
      callee: e.parse
    });
    e.safeParse = (t, r) => eH(e, t, r);
    e.parseAsync = async (t, r) => eq(e, t, r, {
      callee: e.parseAsync
    });
    e.safeParseAsync = async (t, r) => eY(e, t, r);
    e.spa = e.safeParseAsync;
    e.refine = (t, r) => e.check(function (e, t = {}) {
      return new is({
        type: "custom",
        check: "custom",
        fn: e,
        ...eA(t)
      });
    }(t, r));
    e.superRefine = t => {
      var r;
      var n;
      let a;
      let i;
      return e.check((r = t, n = e => {
        e.addIssue = t => {
          if (typeof t == "string") {
            e.issues.push(n3.issue(t, e.value, i._zod.def));
          } else {
            if (t.fatal) {
              t.continue = false;
            }
            t.code ??= "custom";
            t.input ??= e.value;
            t.inst ??= i;
            t.continue ??= !i._zod.def.abort;
            e.issues.push(n3.issue(t));
          }
        };
        return r(e.value, e);
      }, (a = new rg({
        check: "custom"
      }))._zod.check = n, i = a));
    };
    e.overwrite = t => e.check(nY(t));
    e.optional = () => a4(e);
    e.nullable = () => a5(e);
    e.nullish = () => a4(a5(e));
    e.nonoptional = t => {
      var r;
      var n;
      r = e;
      n = t;
      return new a7({
        type: "nonoptional",
        innerType: r,
        ...n5.normalizeParams(n)
      });
    };
    e.array = () => aL(e);
    e.or = t => aJ([e, t]);
    e.and = t => new aq({
      type: "intersection",
      left: e,
      right: t
    });
    e.transform = t => ir(e, new a2({
      type: "transform",
      transform: t
    }));
    e.default = t => {
      var r;
      var n;
      r = e;
      n = t;
      return new a3({
        type: "default",
        innerType: r,
        get defaultValue() {
          if (typeof n == "function") {
            return n();
          } else {
            return n;
          }
        }
      });
    };
    e.prefault = t => {
      var r;
      var n;
      r = e;
      n = t;
      return new a8({
        type: "prefault",
        innerType: r,
        get defaultValue() {
          if (typeof n == "function") {
            return n();
          } else {
            return n;
          }
        }
      });
    };
    e.catch = t => {
      var r;
      return new ie({
        type: "catch",
        innerType: e,
        catchValue: typeof (r = t) == "function" ? r : () => r
      });
    };
    e.pipe = t => ir(e, t);
    e.readonly = () => new ia({
      type: "readonly",
      innerType: e
    });
    e.describe = t => {
      let r = e.clone();
      eQ.add(r, {
        description: t
      });
      return r;
    };
    Object.defineProperty(e, "description", {
      get: () => eQ.get(e)?.description,
      configurable: true
    });
    e.meta = (...t) => {
      if (t.length === 0) {
        return eQ.get(e);
      }
      let r = e.clone();
      eQ.add(r, t[0]);
      return r;
    };
    e.isOptional = () => e.safeParse(undefined).success;
    e.isNullable = () => e.safeParse(null).success;
    return e;
  });
  let an = el("_ZodString", (e, t) => {
    rD.init(e, t);
    ar.init(e, t);
    let r = e._zod.bag;
    e.format = r.format ?? null;
    e.minLength = r.minimum ?? null;
    e.maxLength = r.maximum ?? null;
    e.regex = (...t) => e.check(function (e, t) {
      return new rP({
        check: "string_format",
        format: "regex",
        ...eA(t),
        pattern: e
      });
    }(...t));
    e.includes = (...t) => e.check(function (e, t) {
      return new rj({
        check: "string_format",
        format: "includes",
        ...eA(t),
        includes: e
      });
    }(...t));
    e.startsWith = (...t) => e.check(function (e, t) {
      return new rZ({
        check: "string_format",
        format: "starts_with",
        ...eA(t),
        prefix: e
      });
    }(...t));
    e.endsWith = (...t) => e.check(function (e, t) {
      return new rN({
        check: "string_format",
        format: "ends_with",
        ...eA(t),
        suffix: e
      });
    }(...t));
    e.min = (...t) => e.check(nq(...t));
    e.max = (...t) => e.check(nG(...t));
    e.length = (...t) => e.check(nH(...t));
    e.nonempty = (...t) => e.check(nq(1, ...t));
    e.lowercase = t => e.check(new rO({
      check: "string_format",
      format: "lowercase",
      ...eA(t)
    }));
    e.uppercase = t => e.check(new r$({
      check: "string_format",
      format: "uppercase",
      ...eA(t)
    }));
    e.trim = () => e.check(nY(e => e.trim()));
    e.normalize = (...t) => e.check(function (e) {
      return nY(t => t.normalize(e));
    }(...t));
    e.toLowerCase = () => e.check(nY(e => e.toLowerCase()));
    e.toUpperCase = () => e.check(nY(e => e.toUpperCase()));
  });
  let aa = el("ZodString", (e, t) => {
    rD.init(e, t);
    an.init(e, t);
    e.email = t => e.check(new as({
      type: "string",
      format: "email",
      check: "string_format",
      abort: false,
      ...eA(t)
    }));
    e.url = t => e.check(new ac({
      type: "string",
      format: "url",
      check: "string_format",
      abort: false,
      ...eA(t)
    }));
    e.jwt = t => e.check(new aI({
      type: "string",
      format: "jwt",
      check: "string_format",
      abort: false,
      ...eA(t)
    }));
    e.emoji = t => e.check(new ad({
      type: "string",
      format: "emoji",
      check: "string_format",
      abort: false,
      ...eA(t)
    }));
    e.guid = t => e.check(nU(al, t));
    e.uuid = t => e.check(new au({
      type: "string",
      format: "uuid",
      check: "string_format",
      abort: false,
      ...eA(t)
    }));
    e.uuidv4 = t => e.check(new au({
      type: "string",
      format: "uuid",
      check: "string_format",
      abort: false,
      version: "v4",
      ...eA(t)
    }));
    e.uuidv6 = t => e.check(new au({
      type: "string",
      format: "uuid",
      check: "string_format",
      abort: false,
      version: "v6",
      ...eA(t)
    }));
    e.uuidv7 = t => e.check(new au({
      type: "string",
      format: "uuid",
      check: "string_format",
      abort: false,
      version: "v7",
      ...eA(t)
    }));
    e.nanoid = t => e.check(new ap({
      type: "string",
      format: "nanoid",
      check: "string_format",
      abort: false,
      ...eA(t)
    }));
    e.guid = t => e.check(nU(al, t));
    e.cuid = t => e.check(new af({
      type: "string",
      format: "cuid",
      check: "string_format",
      abort: false,
      ...eA(t)
    }));
    e.cuid2 = t => e.check(new ah({
      type: "string",
      format: "cuid2",
      check: "string_format",
      abort: false,
      ...eA(t)
    }));
    e.ulid = t => e.check(new am({
      type: "string",
      format: "ulid",
      check: "string_format",
      abort: false,
      ...eA(t)
    }));
    e.base64 = t => e.check(new ak({
      type: "string",
      format: "base64",
      check: "string_format",
      abort: false,
      ...eA(t)
    }));
    e.base64url = t => e.check(new az({
      type: "string",
      format: "base64url",
      check: "string_format",
      abort: false,
      ...eA(t)
    }));
    e.xid = t => e.check(new ay({
      type: "string",
      format: "xid",
      check: "string_format",
      abort: false,
      ...eA(t)
    }));
    e.ksuid = t => e.check(new ag({
      type: "string",
      format: "ksuid",
      check: "string_format",
      abort: false,
      ...eA(t)
    }));
    e.ipv4 = t => e.check(new av({
      type: "string",
      format: "ipv4",
      check: "string_format",
      abort: false,
      ...eA(t)
    }));
    e.ipv6 = t => e.check(new a_({
      type: "string",
      format: "ipv6",
      check: "string_format",
      abort: false,
      ...eA(t)
    }));
    e.cidrv4 = t => e.check(new ab({
      type: "string",
      format: "cidrv4",
      check: "string_format",
      abort: false,
      ...eA(t)
    }));
    e.cidrv6 = t => e.check(new aw({
      type: "string",
      format: "cidrv6",
      check: "string_format",
      abort: false,
      ...eA(t)
    }));
    e.e164 = t => e.check(new aE({
      type: "string",
      format: "e164",
      check: "string_format",
      abort: false,
      ...eA(t)
    }));
    e.datetime = t => e.check(new n8({
      type: "string",
      format: "datetime",
      check: "string_format",
      offset: false,
      local: false,
      precision: null,
      ...eA(t)
    }));
    e.date = t => e.check(new n7({
      type: "string",
      format: "date",
      check: "string_format",
      ...eA(t)
    }));
    e.time = t => e.check(new ae({
      type: "string",
      format: "time",
      check: "string_format",
      precision: null,
      ...eA(t)
    }));
    e.duration = t => e.check(new at({
      type: "string",
      format: "duration",
      check: "string_format",
      ...eA(t)
    }));
  });
  function ai(e) {
    return new aa({
      type: "string",
      ...eA(e)
    });
  }
  let ao = el("ZodStringFormat", (e, t) => {
    rL.init(e, t);
    an.init(e, t);
  });
  let as = el("ZodEmail", (e, t) => {
    rB.init(e, t);
    ao.init(e, t);
  });
  let al = el("ZodGUID", (e, t) => {
    rU.init(e, t);
    ao.init(e, t);
  });
  let au = el("ZodUUID", (e, t) => {
    rV.init(e, t);
    ao.init(e, t);
  });
  let ac = el("ZodURL", (e, t) => {
    rK.init(e, t);
    ao.init(e, t);
  });
  let ad = el("ZodEmoji", (e, t) => {
    rJ.init(e, t);
    ao.init(e, t);
  });
  let ap = el("ZodNanoID", (e, t) => {
    rW.init(e, t);
    ao.init(e, t);
  });
  let af = el("ZodCUID", (e, t) => {
    rG.init(e, t);
    ao.init(e, t);
  });
  let ah = el("ZodCUID2", (e, t) => {
    rq.init(e, t);
    ao.init(e, t);
  });
  let am = el("ZodULID", (e, t) => {
    rH.init(e, t);
    ao.init(e, t);
  });
  let ay = el("ZodXID", (e, t) => {
    rY.init(e, t);
    ao.init(e, t);
  });
  let ag = el("ZodKSUID", (e, t) => {
    rX.init(e, t);
    ao.init(e, t);
  });
  let av = el("ZodIPv4", (e, t) => {
    r9.init(e, t);
    ao.init(e, t);
  });
  let a_ = el("ZodIPv6", (e, t) => {
    r4.init(e, t);
    ao.init(e, t);
  });
  let ab = el("ZodCIDRv4", (e, t) => {
    r6.init(e, t);
    ao.init(e, t);
  });
  let aw = el("ZodCIDRv6", (e, t) => {
    r5.init(e, t);
    ao.init(e, t);
  });
  let ak = el("ZodBase64", (e, t) => {
    r8.init(e, t);
    ao.init(e, t);
  });
  let az = el("ZodBase64URL", (e, t) => {
    r7.init(e, t);
    ao.init(e, t);
  });
  let aE = el("ZodE164", (e, t) => {
    ne.init(e, t);
    ao.init(e, t);
  });
  let aI = el("ZodJWT", (e, t) => {
    nt.init(e, t);
    ao.init(e, t);
  });
  let ax = el("ZodNumber", (e, t) => {
    nr.init(e, t);
    ar.init(e, t);
    e.gt = (t, r) => e.check(nK(t, r));
    e.gte = (t, r) => e.check(nJ(t, r));
    e.min = (t, r) => e.check(nJ(t, r));
    e.lt = (t, r) => e.check(nV(t, r));
    e.lte = (t, r) => e.check(nB(t, r));
    e.max = (t, r) => e.check(nB(t, r));
    e.int = t => e.check(aA(t));
    e.safe = t => e.check(aA(t));
    e.positive = t => e.check(nK(0, t));
    e.nonnegative = t => e.check(nJ(0, t));
    e.negative = t => e.check(nV(0, t));
    e.nonpositive = t => e.check(nB(0, t));
    e.multipleOf = (t, r) => e.check(nW(t, r));
    e.step = (t, r) => e.check(nW(t, r));
    e.finite = () => e;
    let r = e._zod.bag;
    e.minValue = Math.max(r.minimum ?? -Infinity, r.exclusiveMinimum ?? -Infinity) ?? null;
    e.maxValue = Math.min(r.maximum ?? Infinity, r.exclusiveMaximum ?? Infinity) ?? null;
    e.isInt = (r.format ?? "").includes("int") || Number.isSafeInteger(r.multipleOf ?? 0.5);
    e.isFinite = true;
    e.format = r.format ?? null;
  });
  function aS(e) {
    return new ax({
      type: "number",
      checks: [],
      ...eA(e)
    });
  }
  let aT = el("ZodNumberFormat", (e, t) => {
    nn.init(e, t);
    ax.init(e, t);
  });
  function aA(e) {
    return new aT({
      type: "number",
      check: "number_format",
      abort: false,
      format: "safeint",
      ...eA(e)
    });
  }
  let aP = el("ZodBoolean", (e, t) => {
    na.init(e, t);
    ar.init(e, t);
  });
  function aO(e) {
    return new aP({
      type: "boolean",
      ...eA(e)
    });
  }
  (e, t) => {
    ni.init(e, t);
    ar.init(e, t);
    e.gte = (t, r) => e.check(nJ(t, r));
    e.min = (t, r) => e.check(nJ(t, r));
    e.gt = (t, r) => e.check(nK(t, r));
    e.gte = (t, r) => e.check(nJ(t, r));
    e.min = (t, r) => e.check(nJ(t, r));
    e.lt = (t, r) => e.check(nV(t, r));
    e.lte = (t, r) => e.check(nB(t, r));
    e.max = (t, r) => e.check(nB(t, r));
    e.positive = t => e.check(nK(BigInt(0), t));
    e.negative = t => e.check(nV(BigInt(0), t));
    e.nonpositive = t => e.check(nB(BigInt(0), t));
    e.nonnegative = t => e.check(nJ(BigInt(0), t));
    e.multipleOf = (t, r) => e.check(nW(t, r));
    let r = e._zod.bag;
    e.minValue = r.minimum ?? null;
    e.maxValue = r.maximum ?? null;
    e.format = r.format ?? null;
  };
  let a$ = el("ZodNull", (e, t) => {
    no.init(e, t);
    ar.init(e, t);
  });
  function aj(e) {
    return new a$({
      type: "null",
      ...eA(e)
    });
  }
  let aZ = el("ZodAny", (e, t) => {
    ns.init(e, t);
    ar.init(e, t);
  });
  function aN() {
    return new aZ({
      type: "any"
    });
  }
  let aR = el("ZodUnknown", (e, t) => {
    nl.init(e, t);
    ar.init(e, t);
  });
  function aC() {
    return new aR({
      type: "unknown"
    });
  }
  let aM = el("ZodNever", (e, t) => {
    nu.init(e, t);
    ar.init(e, t);
  });
  function aF(e) {
    return new aM({
      type: "never",
      ...eA(e)
    });
  }
  let aD = el("ZodArray", (e, t) => {
    nd.init(e, t);
    ar.init(e, t);
    e.element = t.element;
    e.min = (t, r) => e.check(nq(t, r));
    e.nonempty = t => e.check(nq(1, t));
    e.max = (t, r) => e.check(nG(t, r));
    e.length = (t, r) => e.check(nH(t, r));
    e.unwrap = () => e.element;
  });
  function aL(e, t) {
    return new aD({
      type: "array",
      element: e,
      ...eA(t)
    });
  }
  let aU = el("ZodObject", (e, t) => {
    nh.init(e, t);
    ar.init(e, t);
    nX.defineLazy(e, "shape", () => t.shape);
    e.keyof = () => aQ(Object.keys(e._zod.def.shape));
    e.catchall = t => e.clone({
      ...e._zod.def,
      catchall: t
    });
    e.passthrough = () => e.clone({
      ...e._zod.def,
      catchall: aC()
    });
    e.loose = () => e.clone({
      ...e._zod.def,
      catchall: aC()
    });
    e.strict = () => e.clone({
      ...e._zod.def,
      catchall: aF()
    });
    e.strip = () => e.clone({
      ...e._zod.def,
      catchall: undefined
    });
    e.extend = t => nQ.extend(e, t);
    e.merge = t => n0.merge(e, t);
    e.pick = t => n1.pick(e, t);
    e.omit = t => n2.omit(e, t);
    e.partial = (...t) => n9.partial(a9, e, t[0]);
    e.required = (...t) => n4.required(a7, e, t[0]);
  });
  function aV(e, t) {
    return new aU({
      type: "object",
      get shape() {
        n6.assignProp(this, "shape", {
          ...e
        });
        return this.shape;
      },
      ...n5.normalizeParams(t)
    });
  }
  function aB(e, t) {
    return new aU({
      type: "object",
      get shape() {
        n6.assignProp(this, "shape", {
          ...e
        });
        return this.shape;
      },
      catchall: aF(),
      ...n5.normalizeParams(t)
    });
  }
  let aK = el("ZodUnion", (e, t) => {
    ny.init(e, t);
    ar.init(e, t);
    e.options = t.options;
  });
  function aJ(e, t) {
    return new aK({
      type: "union",
      options: e,
      ...n5.normalizeParams(t)
    });
  }
  let aW = el("ZodDiscriminatedUnion", (e, t) => {
    aK.init(e, t);
    ng.init(e, t);
  });
  function aG(e, t, r) {
    return new aW({
      type: "union",
      options: t,
      discriminator: e,
      ...n5.normalizeParams(r)
    });
  }
  let aq = el("ZodIntersection", (e, t) => {
    nv.init(e, t);
    ar.init(e, t);
  });
  let aH = el("ZodRecord", (e, t) => {
    nw.init(e, t);
    ar.init(e, t);
    e.keyType = t.keyType;
    e.valueType = t.valueType;
  });
  function aY(e, t, r) {
    return new aH({
      type: "record",
      keyType: e,
      valueType: t,
      ...n5.normalizeParams(r)
    });
  }
  let aX = el("ZodEnum", (e, t) => {
    nE.init(e, t);
    ar.init(e, t);
    e.enum = t.entries;
    e.options = Object.values(t.entries);
    let r = new Set(Object.keys(t.entries));
    e.extract = (e, n) => {
      let a = {};
      for (let n of e) {
        if (r.has(n)) {
          a[n] = t.entries[n];
        } else {
          throw Error(`Key ${n} not found in enum`);
        }
      }
      return new aX({
        ...t,
        checks: [],
        ...n5.normalizeParams(n),
        entries: a
      });
    };
    e.exclude = (e, n) => {
      let a = {
        ...t.entries
      };
      for (let t of e) {
        if (r.has(t)) {
          delete a[t];
        } else {
          throw Error(`Key ${t} not found in enum`);
        }
      }
      return new aX({
        ...t,
        checks: [],
        ...n5.normalizeParams(n),
        entries: a
      });
    };
  });
  function aQ(e, t) {
    return new aX({
      type: "enum",
      entries: Array.isArray(e) ? Object.fromEntries(e.map(e => [e, e])) : e,
      ...n5.normalizeParams(t)
    });
  }
  let a0 = el("ZodLiteral", (e, t) => {
    nI.init(e, t);
    ar.init(e, t);
    e.values = new Set(t.values);
    Object.defineProperty(e, "value", {
      get() {
        if (t.values.length > 1) {
          throw Error("This schema contains multiple valid literal values. Use `.values` instead.");
        }
        return t.values[0];
      }
    });
  });
  function a1(e, t) {
    return new a0({
      type: "literal",
      values: Array.isArray(e) ? e : [e],
      ...n5.normalizeParams(t)
    });
  }
  let a2 = el("ZodTransform", (e, t) => {
    nx.init(e, t);
    ar.init(e, t);
    e._zod.parse = (r, n) => {
      r.addIssue = n => {
        if (typeof n == "string") {
          r.issues.push(n3.issue(n, r.value, t));
        } else {
          if (n.fatal) {
            n.continue = false;
          }
          n.code ??= "custom";
          n.input ??= r.value;
          n.inst ??= e;
          n.continue ??= true;
          r.issues.push(n3.issue(n));
        }
      };
      let a = t.transform(r.value, r);
      if (a instanceof Promise) {
        return a.then(e => {
          r.value = e;
          return r;
        });
      } else {
        r.value = a;
        return r;
      }
    };
  });
  let a9 = el("ZodOptional", (e, t) => {
    nS.init(e, t);
    ar.init(e, t);
    e.unwrap = () => e._zod.def.innerType;
  });
  function a4(e) {
    return new a9({
      type: "optional",
      innerType: e
    });
  }
  let a6 = el("ZodNullable", (e, t) => {
    nT.init(e, t);
    ar.init(e, t);
    e.unwrap = () => e._zod.def.innerType;
  });
  function a5(e) {
    return new a6({
      type: "nullable",
      innerType: e
    });
  }
  let a3 = el("ZodDefault", (e, t) => {
    nA.init(e, t);
    ar.init(e, t);
    e.unwrap = () => e._zod.def.innerType;
    e.removeDefault = e.unwrap;
  });
  let a8 = el("ZodPrefault", (e, t) => {
    nO.init(e, t);
    ar.init(e, t);
    e.unwrap = () => e._zod.def.innerType;
  });
  let a7 = el("ZodNonOptional", (e, t) => {
    n$.init(e, t);
    ar.init(e, t);
    e.unwrap = () => e._zod.def.innerType;
  });
  let ie = el("ZodCatch", (e, t) => {
    nZ.init(e, t);
    ar.init(e, t);
    e.unwrap = () => e._zod.def.innerType;
    e.removeCatch = e.unwrap;
  });
  let it = el("ZodPipe", (e, t) => {
    nN.init(e, t);
    ar.init(e, t);
    e.in = t.in;
    e.out = t.out;
  });
  function ir(e, t) {
    return new it({
      type: "pipe",
      in: e,
      out: t
    });
  }
  let ia = el("ZodReadonly", (e, t) => {
    nC.init(e, t);
    ar.init(e, t);
  });
  let ii = el("ZodLazy", (e, t) => {
    nF.init(e, t);
    ar.init(e, t);
    e.unwrap = () => e._zod.def.getter();
  });
  function io(e) {
    return new ii({
      type: "lazy",
      getter: e
    });
  }
  let is = el("ZodCustom", (e, t) => {
    nD.init(e, t);
    ar.init(e, t);
  });
  function il(e, t) {
    var r;
    let n;
    r = e ?? (() => true);
    (n = eA(t)).abort ?? (n.abort = true);
    return new is({
      type: "custom",
      check: "custom",
      fn: r,
      ...n
    });
  }
  function iu(e, t = {
    error: `Input not instance of ${e.name}`
  }) {
    let r = new is({
      type: "custom",
      check: "custom",
      fn: t => t instanceof e,
      abort: true,
      ...n5.normalizeParams(t)
    });
    r._zod.bag.Class = e;
    return r;
  }
  e.i(849881);
  e.s([], 372614);
  e.i(372614);
  e.i(386625);
  e.i(641631);
  e.s([], 244646);
  e.i(244646);
  e.s(["any", 0, aN, "array", 0, aL, "boolean", 0, aO, "custom", 0, il, "discriminatedUnion", 0, aG, "enum", 0, aQ, "instanceof", 0, iu, "lazy", 0, io, "literal", 0, a1, "never", 0, aF, "null", 0, aj, "number", 0, aS, "object", 0, aV, "record", 0, aY, "strictObject", 0, aB, "string", 0, ai, "union", 0, aJ, "unknown", 0, aC], 411650);
  var ic = e.i(411650);
  var ic = ic;
  var id = ic;
  var ip = ic;
  var ih = ic;
  var im = ic;
  var iy = ic;
  var ig = ic;
  var iv = ic;
  var i_ = ic;
  var ib = ic;
  var iw = e.i(560773);
  var ik = Symbol.for("vercel.ai.gateway.error");
  var iz = class e extends (d = Error, c = ik, d) {
    constructor({
      message: e,
      statusCode: t = 500,
      cause: r
    }) {
      super(e);
      this[c] = true;
      this.statusCode = t;
      this.cause = r;
    }
    static isInstance(t) {
      return e.hasMarker(t);
    }
    static hasMarker(e) {
      return typeof e == "object" && e !== null && ik in e && e[ik] === true;
    }
  };
  var iE = "GatewayAuthenticationError";
  var iI = Symbol.for(`vercel.ai.gateway.error.${iE}`);
  var ix = class e extends (f = iz, p = iI, f) {
    constructor({
      message: e = "Authentication failed",
      statusCode: t = 401,
      cause: r
    } = {}) {
      super({
        message: e,
        statusCode: t,
        cause: r
      });
      this[p] = true;
      this.name = iE;
      this.type = "authentication_error";
    }
    static isInstance(e) {
      return iz.hasMarker(e) && iI in e;
    }
    static createContextualError({
      apiKeyProvided: t,
      oidcTokenProvided: r,
      message: n = "Authentication failed",
      statusCode: a = 401,
      cause: i
    }) {
      return new e({
        message: t ? `AI Gateway authentication failed: Invalid API key.

Create a new API key: https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai%2Fapi-keys

Provide via 'apiKey' option or 'AI_GATEWAY_API_KEY' environment variable.` : r ? `AI Gateway authentication failed: Invalid OIDC token.

Run 'npx vercel link' to link your project, then 'vc env pull' to fetch the token.

Alternatively, use an API key: https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai%2Fapi-keys` : `AI Gateway authentication failed: No authentication provided.

Option 1 - API key:
Create an API key: https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai%2Fapi-keys
Provide via 'apiKey' option or 'AI_GATEWAY_API_KEY' environment variable.

Option 2 - OIDC token:
Run 'npx vercel link' to link your project, then 'vc env pull' to fetch the token.`,
        statusCode: a,
        cause: i
      });
    }
  };
  var iS = "GatewayInvalidRequestError";
  var iT = Symbol.for(`vercel.ai.gateway.error.${iS}`);
  var iA = class extends (m = iz, h = iT, m) {
    constructor({
      message: e = "Invalid request",
      statusCode: t = 400,
      cause: r
    } = {}) {
      super({
        message: e,
        statusCode: t,
        cause: r
      });
      this[h] = true;
      this.name = iS;
      this.type = "invalid_request_error";
    }
    static isInstance(e) {
      return iz.hasMarker(e) && iT in e;
    }
  };
  var iP = "GatewayRateLimitError";
  var iO = Symbol.for(`vercel.ai.gateway.error.${iP}`);
  var i$ = class extends (g = iz, y = iO, g) {
    constructor({
      message: e = "Rate limit exceeded",
      statusCode: t = 429,
      cause: r
    } = {}) {
      super({
        message: e,
        statusCode: t,
        cause: r
      });
      this[y] = true;
      this.name = iP;
      this.type = "rate_limit_exceeded";
    }
    static isInstance(e) {
      return iz.hasMarker(e) && iO in e;
    }
  };
  var ij = "GatewayModelNotFoundError";
  var iZ = Symbol.for(`vercel.ai.gateway.error.${ij}`);
  var iN = tu(() => tJ(ic.object({
    modelId: id.string()
  })));
  var iR = class extends (_ = iz, v = iZ, _) {
    constructor({
      message: e = "Model not found",
      statusCode: t = 404,
      modelId: r,
      cause: n
    } = {}) {
      super({
        message: e,
        statusCode: t,
        cause: n
      });
      this[v] = true;
      this.name = ij;
      this.type = "model_not_found";
      this.modelId = r;
    }
    static isInstance(e) {
      return iz.hasMarker(e) && iZ in e;
    }
  };
  var iC = "GatewayInternalServerError";
  var iM = Symbol.for(`vercel.ai.gateway.error.${iC}`);
  var iF = class extends (w = iz, b = iM, w) {
    constructor({
      message: e = "Internal server error",
      statusCode: t = 500,
      cause: r
    } = {}) {
      super({
        message: e,
        statusCode: t,
        cause: r
      });
      this[b] = true;
      this.name = iC;
      this.type = "internal_server_error";
    }
    static isInstance(e) {
      return iz.hasMarker(e) && iM in e;
    }
  };
  var iD = "GatewayResponseError";
  var iL = Symbol.for(`vercel.ai.gateway.error.${iD}`);
  var iU = class extends (z = iz, k = iL, z) {
    constructor({
      message: e = "Invalid response from Gateway",
      statusCode: t = 502,
      response: r,
      validationError: n,
      cause: a
    } = {}) {
      super({
        message: e,
        statusCode: t,
        cause: a
      });
      this[k] = true;
      this.name = iD;
      this.type = "response_error";
      this.response = r;
      this.validationError = n;
    }
    static isInstance(e) {
      return iz.hasMarker(e) && iL in e;
    }
  };
  async function iV({
    response: e,
    statusCode: t,
    defaultMessage: r = "Gateway request failed",
    cause: n,
    authMethod: a
  }) {
    let i = await td({
      value: e,
      schema: iB
    });
    if (!i.success) {
      return new iU({
        message: `Invalid error response format: ${r}`,
        statusCode: t,
        response: e,
        validationError: i.error,
        cause: n
      });
    }
    let o = i.value;
    let s = o.error.type;
    let l = o.error.message;
    switch (s) {
      case "authentication_error":
        return ix.createContextualError({
          apiKeyProvided: a === "api-key",
          oidcTokenProvided: a === "oidc",
          statusCode: t,
          cause: n
        });
      case "invalid_request_error":
        return new iA({
          message: l,
          statusCode: t,
          cause: n
        });
      case "rate_limit_exceeded":
        return new i$({
          message: l,
          statusCode: t,
          cause: n
        });
      case "model_not_found":
        {
          let e = await td({
            value: o.error.param,
            schema: iN
          });
          return new iR({
            message: l,
            statusCode: t,
            modelId: e.success ? e.value.modelId : undefined,
            cause: n
          });
        }
      default:
        return new iF({
          message: l,
          statusCode: t,
          cause: n
        });
    }
  }
  var iB = tu(() => tJ(ic.object({
    error: ic.object({
      message: id.string(),
      type: id.string().nullish(),
      param: ip.unknown().nullish(),
      code: ih.union([id.string(), im.number()]).nullish()
    })
  })));
  function iK(e, t) {
    if (iz.isInstance(e)) {
      return e;
    } else if (F.isInstance(e)) {
      return iV({
        response: function (e) {
          if (e.data !== undefined) {
            return e.data;
          }
          if (e.responseBody != null) {
            try {
              return JSON.parse(e.responseBody);
            } catch (t) {
              return e.responseBody;
            }
          }
          return {};
        }(e),
        statusCode: e.statusCode ?? 500,
        defaultMessage: "Gateway request failed",
        cause: e,
        authMethod: t
      });
    } else {
      return iV({
        response: {},
        statusCode: 500,
        defaultMessage: e instanceof Error ? `Gateway request failed: ${e.message}` : "Unknown Gateway error",
        cause: e,
        authMethod: t
      });
    }
  }
  var iJ = "ai-gateway-auth-method";
  async function iW(e) {
    let t = await td({
      value: e[iJ],
      schema: iG
    });
    if (t.success) {
      return t.value;
    } else {
      return undefined;
    }
  }
  var iG = tu(() => tJ(ih.union([iy.literal("api-key"), iy.literal("oidc")])));
  var iq = class {
    constructor(e) {
      this.config = e;
    }
    async getAvailableModels() {
      try {
        let {
          value: e
        } = await tr({
          url: `${this.config.baseURL}/config`,
          headers: await tg(this.config.headers()),
          successfulResponseHandler: t_(iH),
          failedResponseHandler: tv({
            errorSchema: ig.any(),
            errorToMessage: e => e
          }),
          fetch: this.config.fetch
        });
        return e;
      } catch (e) {
        throw await iK(e);
      }
    }
    async getCredits() {
      try {
        let e = new URL(this.config.baseURL);
        let {
          value: t
        } = await tr({
          url: `${e.origin}/v1/credits`,
          headers: await tg(this.config.headers()),
          successfulResponseHandler: t_(iY),
          failedResponseHandler: tv({
            errorSchema: ig.any(),
            errorToMessage: e => e
          }),
          fetch: this.config.fetch
        });
        return t;
      } catch (e) {
        throw await iK(e);
      }
    }
  };
  var iH = tu(() => tJ(ic.object({
    models: iv.array(ic.object({
      id: id.string(),
      name: id.string(),
      description: id.string().nullish(),
      pricing: ic.object({
        input: id.string(),
        output: id.string(),
        input_cache_read: id.string().nullish(),
        input_cache_write: id.string().nullish()
      }).transform(({
        input: e,
        output: t,
        input_cache_read: r,
        input_cache_write: n
      }) => ({
        input: e,
        output: t,
        ...(r ? {
          cachedInputTokens: r
        } : {}),
        ...(n ? {
          cacheCreationInputTokens: n
        } : {})
      })).nullish(),
      specification: ic.object({
        specificationVersion: iy.literal("v2"),
        provider: id.string(),
        modelId: id.string()
      }),
      modelType: i_.enum(["language", "embedding", "image"]).nullish()
    }))
  })));
  var iY = tu(() => tJ(ic.object({
    balance: id.string(),
    total_used: id.string()
  }).transform(({
    balance: e,
    total_used: t
  }) => ({
    balance: e,
    totalUsed: t
  }))));
  var iX = class {
    constructor(e, t) {
      this.modelId = e;
      this.config = t;
      this.specificationVersion = "v2";
      this.supportedUrls = {
        "*/*": [/.*/]
      };
    }
    get provider() {
      return this.config.provider;
    }
    async getArgs(e) {
      let {
        abortSignal: t,
        ...r
      } = e;
      return {
        args: this.maybeEncodeFileParts(r),
        warnings: []
      };
    }
    async doGenerate(e) {
      let {
        args: t,
        warnings: r
      } = await this.getArgs(e);
      let {
        abortSignal: n
      } = e;
      let a = await tg(this.config.headers());
      try {
        let {
          responseHeaders: i,
          value: o,
          rawValue: s
        } = await tm({
          url: this.getUrl(),
          headers: e2(a, e.headers, this.getModelConfigHeaders(this.modelId, false), await tg(this.config.o11yHeaders)),
          body: t,
          successfulResponseHandler: t_(ig.any()),
          failedResponseHandler: tv({
            errorSchema: ig.any(),
            errorToMessage: e => e
          }),
          ...(n && {
            abortSignal: n
          }),
          fetch: this.config.fetch
        });
        return {
          ...o,
          request: {
            body: t
          },
          response: {
            headers: i,
            body: s
          },
          warnings: r
        };
      } catch (e) {
        throw await iK(e, await iW(a));
      }
    }
    async doStream(e) {
      let {
        args: t,
        warnings: r
      } = await this.getArgs(e);
      let {
        abortSignal: n
      } = e;
      let a = await tg(this.config.headers());
      try {
        let i;
        let {
          value: o,
          responseHeaders: s
        } = await tm({
          url: this.getUrl(),
          headers: e2(a, e.headers, this.getModelConfigHeaders(this.modelId, true), await tg(this.config.o11yHeaders)),
          body: t,
          successfulResponseHandler: (i = ig.any(), async ({
            response: e
          }) => {
            let t = e9(e);
            if (e.body == null) {
              throw new V({});
            }
            return {
              responseHeaders: t,
              value: function ({
                stream: e,
                schema: t
              }) {
                return e.pipeThrough(new TextDecoderStream()).pipeThrough(new es()).pipeThrough(new TransformStream({
                  async transform({
                    data: e
                  }, r) {
                    if (e !== "[DONE]") {
                      r.enqueue(await tf({
                        text: e,
                        schema: t
                      }));
                    }
                  }
                }));
              }({
                stream: e.body,
                schema: i
              })
            };
          }),
          failedResponseHandler: tv({
            errorSchema: ig.any(),
            errorToMessage: e => e
          }),
          ...(n && {
            abortSignal: n
          }),
          fetch: this.config.fetch
        });
        return {
          stream: o.pipeThrough(new TransformStream({
            start(e) {
              if (r.length > 0) {
                e.enqueue({
                  type: "stream-start",
                  warnings: r
                });
              }
            },
            transform(t, r) {
              if (t.success) {
                let n = t.value;
                if (n.type !== "raw" || e.includeRawChunks) {
                  if (n.type === "response-metadata" && n.timestamp && typeof n.timestamp == "string") {
                    n.timestamp = new Date(n.timestamp);
                  }
                  r.enqueue(n);
                }
              } else {
                r.error(t.error);
              }
            }
          })),
          request: {
            body: t
          },
          response: {
            headers: s
          }
        };
      } catch (e) {
        throw await iK(e, await iW(a));
      }
    }
    isFilePart(e) {
      return e && typeof e == "object" && "type" in e && e.type === "file";
    }
    maybeEncodeFileParts(e) {
      for (let t of e.prompt) {
        for (let e of t.content) {
          if (this.isFilePart(e) && e.data instanceof Uint8Array) {
            let t = Uint8Array.from(e.data);
            let r = P.Buffer.from(t).toString("base64");
            e.data = new URL(`data:${e.mediaType || "application/octet-stream"};base64,${r}`);
          }
        }
      }
      return e;
    }
    getUrl() {
      return `${this.config.baseURL}/language-model`;
    }
    getModelConfigHeaders(e, t) {
      return {
        "ai-language-model-specification-version": "2",
        "ai-language-model-id": e,
        "ai-language-model-streaming": String(t)
      };
    }
  };
  var iQ = class {
    constructor(e, t) {
      this.modelId = e;
      this.config = t;
      this.specificationVersion = "v2";
      this.maxEmbeddingsPerCall = 2048;
      this.supportsParallelCalls = true;
    }
    get provider() {
      return this.config.provider;
    }
    async doEmbed({
      values: e,
      headers: t,
      abortSignal: r,
      providerOptions: n
    }) {
      let i = await tg(this.config.headers());
      try {
        let {
          responseHeaders: o,
          value: s,
          rawValue: l
        } = await tm({
          url: this.getUrl(),
          headers: e2(i, t ?? {}, this.getModelConfigHeaders(), await tg(this.config.o11yHeaders)),
          body: {
            input: e.length === 1 ? e[0] : e,
            ...(n ? {
              providerOptions: n
            } : {})
          },
          successfulResponseHandler: t_(i0),
          failedResponseHandler: tv({
            errorSchema: ig.any(),
            errorToMessage: e => e
          }),
          ...(r && {
            abortSignal: r
          }),
          fetch: this.config.fetch
        });
        return {
          embeddings: s.embeddings,
          usage: s.usage ?? undefined,
          providerMetadata: s.providerMetadata,
          response: {
            headers: o,
            body: l
          }
        };
      } catch (e) {
        throw await iK(e, await iW(i));
      }
    }
    getUrl() {
      return `${this.config.baseURL}/embedding-model`;
    }
    getModelConfigHeaders() {
      return {
        "ai-embedding-model-specification-version": "2",
        "ai-model-id": this.modelId
      };
    }
  };
  var i0 = tu(() => tJ(ic.object({
    embeddings: iv.array(iv.array(im.number())),
    usage: ic.object({
      tokens: im.number()
    }).nullish(),
    providerMetadata: ib.record(id.string(), ib.record(id.string(), ip.unknown())).optional()
  })));
  var i1 = class {
    constructor(e, t) {
      this.modelId = e;
      this.config = t;
      this.specificationVersion = "v2";
      this.maxImagesPerCall = Number.MAX_SAFE_INTEGER;
    }
    get provider() {
      return this.config.provider;
    }
    async doGenerate({
      prompt: e,
      n: t,
      size: r,
      aspectRatio: n,
      seed: a,
      providerOptions: i,
      headers: o,
      abortSignal: s
    }) {
      let u = await tg(this.config.headers());
      try {
        let {
          responseHeaders: c,
          value: d,
          rawValue: p
        } = await tm({
          url: this.getUrl(),
          headers: e2(u, o ?? {}, this.getModelConfigHeaders(), await tg(this.config.o11yHeaders)),
          body: {
            prompt: e,
            n: t,
            ...(r && {
              size: r
            }),
            ...(n && {
              aspectRatio: n
            }),
            ...(a && {
              seed: a
            }),
            ...(i && {
              providerOptions: i
            })
          },
          successfulResponseHandler: t_(i9),
          failedResponseHandler: tv({
            errorSchema: ig.any(),
            errorToMessage: e => e
          }),
          ...(s && {
            abortSignal: s
          }),
          fetch: this.config.fetch
        });
        return {
          images: d.images,
          warnings: d.warnings ?? [],
          providerMetadata: d.providerMetadata,
          response: {
            timestamp: new Date(),
            modelId: this.modelId,
            headers: c
          }
        };
      } catch (e) {
        throw iK(e, await iW(u));
      }
    }
    getUrl() {
      return `${this.config.baseURL}/image-model`;
    }
    getModelConfigHeaders() {
      return {
        "ai-image-model-specification-version": "2",
        "ai-model-id": this.modelId
      };
    }
  };
  var i2 = ic.object({
    images: iv.array(ip.unknown()).optional()
  }).catchall(ip.unknown());
  var i9 = ic.object({
    images: iv.array(id.string()),
    warnings: iv.array(ic.object({
      type: iy.literal("other"),
      message: id.string()
    })).optional(),
    providerMetadata: ib.record(id.string(), i2).optional()
  });
  async function i4() {
    var e;
    if ((e = (0, iw.getContext)().headers) == null) {
      return undefined;
    } else {
      return e["x-vercel-id"];
    }
  }
  async function i6(e) {
    let t = tn({
      settingValue: e.apiKey,
      environmentVariableName: "AI_GATEWAY_API_KEY"
    });
    if (t) {
      return {
        token: t,
        authMethod: "api-key"
      };
    }
    try {
      return {
        token: await (0, iw.getVercelOidcToken)(),
        authMethod: "oidc"
      };
    } catch (e) {
      return null;
    }
  }
  (function (e = {}) {
    var n;
    let a = null;
    let i = null;
    let o = e.metadataCacheRefreshMillis ?? 300000;
    let s = 0;
    let l = ((n = e.baseURL) == null ? undefined : n.replace(/\/$/, "")) ?? "https://ai-gateway.vercel.sh/v1/ai";
    let u = async () => {
      let t = await i6(e);
      if (t) {
        return e7({
          Authorization: `Bearer ${t.token}`,
          "ai-gateway-protocol-version": "0.0.1",
          [iJ]: t.authMethod,
          ...e.headers
        }, "ai-sdk/gateway/2.0.21");
      }
      throw ix.createContextualError({
        apiKeyProvided: false,
        oidcTokenProvided: false,
        statusCode: 401
      });
    };
    let c = () => {
      let e = tn({
        settingValue: undefined,
        environmentVariableName: "VERCEL_DEPLOYMENT_ID"
      });
      let t = tn({
        settingValue: undefined,
        environmentVariableName: "VERCEL_ENV"
      });
      let r = tn({
        settingValue: undefined,
        environmentVariableName: "VERCEL_REGION"
      });
      return async () => {
        let n = await i4();
        return {
          ...(e && {
            "ai-o11y-deployment-id": e
          }),
          ...(t && {
            "ai-o11y-environment": t
          }),
          ...(r && {
            "ai-o11y-region": r
          }),
          ...(n && {
            "ai-o11y-request-id": n
          })
        };
      };
    };
    let d = t => new iX(t, {
      provider: "gateway",
      baseURL: l,
      headers: u,
      fetch: e.fetch,
      o11yHeaders: c()
    });
    let p = async () => new iq({
      baseURL: l,
      headers: u,
      fetch: e.fetch
    }).getCredits().catch(async e => {
      throw await iK(e, await iW(await u()));
    });
    let f = function (e) {
      if (new.target) {
        throw Error("The Gateway Provider model function cannot be called with the new keyword.");
      }
      return d(e);
    };
    f.getAvailableModels = async () => {
      var t;
      var r;
      let c = ((r = (t = e._internal) == null ? undefined : t.currentDate) == null ? undefined : r.call(t).getTime()) ?? Date.now();
      if (!a || c - s > o) {
        s = c;
        a = new iq({
          baseURL: l,
          headers: u,
          fetch: e.fetch
        }).getAvailableModels().then(e => {
          i = e;
          return e;
        }).catch(async e => {
          throw await iK(e, await iW(await u()));
        });
      }
      if (i) {
        return Promise.resolve(i);
      } else {
        return a;
      }
    };
    f.getCredits = p;
    f.imageModel = t => new i1(t, {
      provider: "gateway",
      baseURL: l,
      headers: u,
      fetch: e.fetch,
      o11yHeaders: c()
    });
    f.languageModel = d;
    f.textEmbeddingModel = t => new iQ(t, {
      provider: "gateway",
      baseURL: l,
      headers: u,
      fetch: e.fetch,
      o11yHeaders: c()
    });
  })();
  var ih = ic;
  var id = ic;
  var i5 = ic;
  var i3 = ic;
  var iv = ic;
  var ic = ic;
  var iy = ic;
  var ib = ic;
  var i8 = ic;
  var i7 = ic;
  var im = ic;
  var oe = ic;
  var ip = ic;
  var ot = ic;
  var or = typeof globalThis == "object" ? globalThis : typeof self == "object" ? self : typeof window == "object" ? window : e.g;
  var on = "1.9.0";
  var oa = /^(\d+)\.(\d+)\.(\d+)(-(.+))?$/;
  var oi = function (e) {
    var t = new Set([e]);
    var r = new Set();
    var n = e.match(oa);
    if (!n) {
      return function () {
        return false;
      };
    }
    var a = {
      major: +n[1],
      minor: +n[2],
      patch: +n[3],
      prerelease: n[4]
    };
    if (a.prerelease != null) {
      return function (t) {
        return t === e;
      };
    }
    function i(e) {
      r.add(e);
      return false;
    }
    return function (e) {
      if (t.has(e)) {
        return true;
      }
      if (r.has(e)) {
        return false;
      }
      var n = e.match(oa);
      if (!n) {
        return i(e);
      }
      var o = {
        major: +n[1],
        minor: +n[2],
        patch: +n[3],
        prerelease: n[4]
      };
      if (o.prerelease != null || a.major !== o.major) {
        return i(e);
      }
      if (a.major === 0) {
        if (a.minor === o.minor && a.patch <= o.patch) {
          t.add(e);
          return true;
        } else {
          return i(e);
        }
      }
      if (a.minor <= o.minor) {
        t.add(e);
        return true;
      } else {
        return i(e);
      }
    };
  }(on);
  var oo = Symbol.for("opentelemetry.js.api." + on.split(".")[0]);
  function os(e, t, r, n = false) {
    var i = or[oo] = or[oo] ?? {
      version: on
    };
    if (!n && i[e]) {
      var o = Error("@opentelemetry/api: Attempted duplicate registration of API: " + e);
      r.error(o.stack || o.message);
      return false;
    }
    if (i.version !== on) {
      var o = Error("@opentelemetry/api: Registration of version v" + i.version + " for " + e + " does not match previously registered API v" + on);
      r.error(o.stack || o.message);
      return false;
    }
    i[e] = t;
    r.debug("@opentelemetry/api: Registered a global for " + e + " v" + on + ".");
    return true;
  }
  function ol(e) {
    var t;
    var r;
    var n = (t = or[oo]) == null ? undefined : t.version;
    if (n && oi(n)) {
      if ((r = or[oo]) == null) {
        return undefined;
      } else {
        return r[e];
      }
    }
  }
  function ou(e, t) {
    t.debug("@opentelemetry/api: Unregistering a global for " + e + " v" + on + ".");
    var r = or[oo];
    if (r) {
      delete r[e];
    }
  }
  var oc = new function e(t) {
    var r = this;
    r._currentContext = t ? new Map(t) : new Map();
    r.getValue = function (e) {
      return r._currentContext.get(e);
    };
    r.setValue = function (t, n) {
      var a = new e(r._currentContext);
      a._currentContext.set(t, n);
      return a;
    };
    r.deleteValue = function (t) {
      var n = new e(r._currentContext);
      n._currentContext.delete(t);
      return n;
    };
  }();
  function od(e, t) {
    var r = typeof Symbol == "function" && e[Symbol.iterator];
    if (!r) {
      return e;
    }
    var n;
    var a;
    var i = r.call(e);
    var o = [];
    try {
      while ((t === undefined || t-- > 0) && !(n = i.next()).done) {
        o.push(n.value);
      }
    } catch (e) {
      a = {
        error: e
      };
    } finally {
      try {
        if (n && !n.done && (r = i.return)) {
          r.call(i);
        }
      } finally {
        if (a) {
          throw a.error;
        }
      }
    }
    return o;
  }
  function op(e, t, r) {
    if (r || arguments.length == 2) {
      var n;
      for (var a = 0, i = t.length; a < i; a++) {
        if (!!n || !(a in t)) {
          n ||= Array.prototype.slice.call(t, 0, a);
          n[a] = t[a];
        }
      }
    }
    return e.concat(n || Array.prototype.slice.call(t));
  }
  var of = function () {
    function e() {}
    e.prototype.active = function () {
      return oc;
    };
    e.prototype.with = function (e, t, r) {
      var n = [];
      for (var a = 3; a < arguments.length; a++) {
        n[a - 3] = arguments[a];
      }
      return t.call.apply(t, op([r], od(n), false));
    };
    e.prototype.bind = function (e, t) {
      return t;
    };
    e.prototype.enable = function () {
      return this;
    };
    e.prototype.disable = function () {
      return this;
    };
    return e;
  }();
  function oh(e, t) {
    var r = typeof Symbol == "function" && e[Symbol.iterator];
    if (!r) {
      return e;
    }
    var n;
    var a;
    var i = r.call(e);
    var o = [];
    try {
      while ((t === undefined || t-- > 0) && !(n = i.next()).done) {
        o.push(n.value);
      }
    } catch (e) {
      a = {
        error: e
      };
    } finally {
      try {
        if (n && !n.done && (r = i.return)) {
          r.call(i);
        }
      } finally {
        if (a) {
          throw a.error;
        }
      }
    }
    return o;
  }
  function om(e, t, r) {
    if (r || arguments.length == 2) {
      var n;
      for (var a = 0, i = t.length; a < i; a++) {
        if (!!n || !(a in t)) {
          n ||= Array.prototype.slice.call(t, 0, a);
          n[a] = t[a];
        }
      }
    }
    return e.concat(n || Array.prototype.slice.call(t));
  }
  var oy = function () {
    function e(e) {
      this._namespace = e.namespace || "DiagComponentLogger";
    }
    e.prototype.debug = function () {
      var e = [];
      for (var t = 0; t < arguments.length; t++) {
        e[t] = arguments[t];
      }
      return og("debug", this._namespace, e);
    };
    e.prototype.error = function () {
      var e = [];
      for (var t = 0; t < arguments.length; t++) {
        e[t] = arguments[t];
      }
      return og("error", this._namespace, e);
    };
    e.prototype.info = function () {
      var e = [];
      for (var t = 0; t < arguments.length; t++) {
        e[t] = arguments[t];
      }
      return og("info", this._namespace, e);
    };
    e.prototype.warn = function () {
      var e = [];
      for (var t = 0; t < arguments.length; t++) {
        e[t] = arguments[t];
      }
      return og("warn", this._namespace, e);
    };
    e.prototype.verbose = function () {
      var e = [];
      for (var t = 0; t < arguments.length; t++) {
        e[t] = arguments[t];
      }
      return og("verbose", this._namespace, e);
    };
    return e;
  }();
  function og(e, t, r) {
    var n = ol("diag");
    if (n) {
      r.unshift(t);
      return n[e].apply(n, om([], oh(r), false));
    }
  }
  (t = E ||= {})[t.NONE = 0] = "NONE";
  t[t.ERROR = 30] = "ERROR";
  t[t.WARN = 50] = "WARN";
  t[t.INFO = 60] = "INFO";
  t[t.DEBUG = 70] = "DEBUG";
  t[t.VERBOSE = 80] = "VERBOSE";
  t[t.ALL = 9999] = "ALL";
  function ov(e, t) {
    var r = typeof Symbol == "function" && e[Symbol.iterator];
    if (!r) {
      return e;
    }
    var n;
    var a;
    var i = r.call(e);
    var o = [];
    try {
      while ((t === undefined || t-- > 0) && !(n = i.next()).done) {
        o.push(n.value);
      }
    } catch (e) {
      a = {
        error: e
      };
    } finally {
      try {
        if (n && !n.done && (r = i.return)) {
          r.call(i);
        }
      } finally {
        if (a) {
          throw a.error;
        }
      }
    }
    return o;
  }
  function o_(e, t, r) {
    if (r || arguments.length == 2) {
      var n;
      for (var a = 0, i = t.length; a < i; a++) {
        if (!!n || !(a in t)) {
          n ||= Array.prototype.slice.call(t, 0, a);
          n[a] = t[a];
        }
      }
    }
    return e.concat(n || Array.prototype.slice.call(t));
  }
  var ob = function () {
    function e() {
      function e(e) {
        return function () {
          var t = [];
          for (var r = 0; r < arguments.length; r++) {
            t[r] = arguments[r];
          }
          var n = ol("diag");
          if (n) {
            return n[e].apply(n, o_([], ov(t), false));
          }
        };
      }
      var t = this;
      t.setLogger = function (e, r = {
        logLevel: E.INFO
      }) {
        if (e === t) {
          var o = Error("Cannot use diag as the logger for itself. Please use a DiagLogger implementation like ConsoleDiagLogger or a custom implementation");
          t.error(o.stack ?? o.message);
          return false;
        }
        if (typeof r == "number") {
          r = {
            logLevel: r
          };
        }
        var s = ol("diag");
        var l = function (e, t) {
          function r(r, n) {
            var a = t[r];
            if (typeof a == "function" && e >= n) {
              return a.bind(t);
            } else {
              return function () {};
            }
          }
          if (e < E.NONE) {
            e = E.NONE;
          } else if (e > E.ALL) {
            e = E.ALL;
          }
          t = t || {};
          return {
            error: r("error", E.ERROR),
            warn: r("warn", E.WARN),
            info: r("info", E.INFO),
            debug: r("debug", E.DEBUG),
            verbose: r("verbose", E.VERBOSE)
          };
        }(r.logLevel ?? E.INFO, e);
        if (s && !r.suppressOverrideMessage) {
          var u = Error().stack ?? "<failed to generate stacktrace>";
          s.warn("Current logger will be overwritten from " + u);
          l.warn("Current logger will overwrite one already registered from " + u);
        }
        return os("diag", l, t, true);
      };
      t.disable = function () {
        ou("diag", t);
      };
      t.createComponentLogger = function (e) {
        return new oy(e);
      };
      t.verbose = e("verbose");
      t.debug = e("debug");
      t.info = e("info");
      t.warn = e("warn");
      t.error = e("error");
    }
    e.instance = function () {
      this._instance ||= new e();
      return this._instance;
    };
    return e;
  }();
  function ow(e, t) {
    var r = typeof Symbol == "function" && e[Symbol.iterator];
    if (!r) {
      return e;
    }
    var n;
    var a;
    var i = r.call(e);
    var o = [];
    try {
      while ((t === undefined || t-- > 0) && !(n = i.next()).done) {
        o.push(n.value);
      }
    } catch (e) {
      a = {
        error: e
      };
    } finally {
      try {
        if (n && !n.done && (r = i.return)) {
          r.call(i);
        }
      } finally {
        if (a) {
          throw a.error;
        }
      }
    }
    return o;
  }
  function ok(e, t, r) {
    if (r || arguments.length == 2) {
      var n;
      for (var a = 0, i = t.length; a < i; a++) {
        if (!!n || !(a in t)) {
          n ||= Array.prototype.slice.call(t, 0, a);
          n[a] = t[a];
        }
      }
    }
    return e.concat(n || Array.prototype.slice.call(t));
  }
  var oz = "context";
  var oE = new of();
  var oI = function () {
    function e() {}
    e.getInstance = function () {
      this._instance ||= new e();
      return this._instance;
    };
    e.prototype.setGlobalContextManager = function (e) {
      return os(oz, e, ob.instance());
    };
    e.prototype.active = function () {
      return this._getContextManager().active();
    };
    e.prototype.with = function (e, t, r) {
      var n;
      var a = [];
      for (var i = 3; i < arguments.length; i++) {
        a[i - 3] = arguments[i];
      }
      return (n = this._getContextManager()).with.apply(n, ok([e, t, r], ow(a), false));
    };
    e.prototype.bind = function (e, t) {
      return this._getContextManager().bind(e, t);
    };
    e.prototype._getContextManager = function () {
      return ol(oz) || oE;
    };
    e.prototype.disable = function () {
      this._getContextManager().disable();
      ou(oz, ob.instance());
    };
    return e;
  }();
  (r = I ||= {})[r.NONE = 0] = "NONE";
  r[r.SAMPLED = 1] = "SAMPLED";
  var ox = "0000000000000000";
  var oS = "00000000000000000000000000000000";
  var oT = {
    traceId: oS,
    spanId: ox,
    traceFlags: I.NONE
  };
  var oA = function () {
    function e(e = oT) {
      this._spanContext = e;
    }
    e.prototype.spanContext = function () {
      return this._spanContext;
    };
    e.prototype.setAttribute = function (e, t) {
      return this;
    };
    e.prototype.setAttributes = function (e) {
      return this;
    };
    e.prototype.addEvent = function (e, t) {
      return this;
    };
    e.prototype.addLink = function (e) {
      return this;
    };
    e.prototype.addLinks = function (e) {
      return this;
    };
    e.prototype.setStatus = function (e) {
      return this;
    };
    e.prototype.updateName = function (e) {
      return this;
    };
    e.prototype.end = function (e) {};
    e.prototype.isRecording = function () {
      return false;
    };
    e.prototype.recordException = function (e, t) {};
    return e;
  }();
  var oP = Symbol.for("OpenTelemetry Context Key SPAN");
  function oO(e) {
    return e.getValue(oP) || undefined;
  }
  function o$() {
    return oO(oI.getInstance().active());
  }
  function oj(e, t) {
    return e.setValue(oP, t);
  }
  function oZ(e) {
    return e.deleteValue(oP);
  }
  function oN(e, t) {
    return oj(e, new oA(t));
  }
  function oR(e) {
    var t;
    if ((t = oO(e)) == null) {
      return undefined;
    } else {
      return t.spanContext();
    }
  }
  var oC = /^([0-9a-f]{32})$/i;
  var oM = /^[0-9a-f]{16}$/i;
  function oF(e) {
    var t;
    var r;
    t = e.traceId;
    return oC.test(t) && t !== oS && (r = e.spanId, oM.test(r) && r !== ox);
  }
  function oD(e) {
    return new oA(e);
  }
  var oL = oI.getInstance();
  var oU = function () {
    function e() {}
    e.prototype.startSpan = function (e, t, r = oL.active()) {
      if (t == null ? undefined : t.root) {
        return new oA();
      }
      var n;
      var a = r && oR(r);
      if (typeof (n = a) == "object" && typeof n.spanId == "string" && typeof n.traceId == "string" && typeof n.traceFlags == "number" && oF(a)) {
        return new oA(a);
      } else {
        return new oA();
      }
    };
    e.prototype.startActiveSpan = function (e, t, r, n) {
      if (!(arguments.length < 2)) {
        if (arguments.length == 2) {
          o = t;
        } else if (arguments.length == 3) {
          a = t;
          o = r;
        } else {
          a = t;
          i = r;
          o = n;
        }
        var a;
        var i;
        var o;
        var s = i ?? oL.active();
        var l = this.startSpan(e, a, s);
        var u = oj(s, l);
        return oL.with(u, o, undefined, l);
      }
    };
    return e;
  }();
  var oV = new oU();
  var oB = function () {
    function e(e, t, r, n) {
      this._provider = e;
      this.name = t;
      this.version = r;
      this.options = n;
    }
    e.prototype.startSpan = function (e, t, r) {
      return this._getTracer().startSpan(e, t, r);
    };
    e.prototype.startActiveSpan = function (e, t, r, n) {
      var a = this._getTracer();
      return Reflect.apply(a.startActiveSpan, a, arguments);
    };
    e.prototype._getTracer = function () {
      if (this._delegate) {
        return this._delegate;
      }
      var e = this._provider.getDelegateTracer(this.name, this.version, this.options);
      if (e) {
        this._delegate = e;
        return this._delegate;
      } else {
        return oV;
      }
    };
    return e;
  }();
  var oK = new (function () {
    function e() {}
    e.prototype.getTracer = function (e, t, r) {
      return new oU();
    };
    return e;
  }())();
  var oJ = function () {
    function e() {}
    e.prototype.getTracer = function (e, t, r) {
      return this.getDelegateTracer(e, t, r) ?? new oB(this, e, t, r);
    };
    e.prototype.getDelegate = function () {
      return this._delegate ?? oK;
    };
    e.prototype.setDelegate = function (e) {
      this._delegate = e;
    };
    e.prototype.getDelegateTracer = function (e, t, r) {
      var n;
      if ((n = this._delegate) == null) {
        return undefined;
      } else {
        return n.getTracer(e, t, r);
      }
    };
    return e;
  }();
  var oW = "trace";
  (function () {
    function e() {
      this._proxyTracerProvider = new oJ();
      this.wrapSpanContext = oD;
      this.isSpanContextValid = oF;
      this.deleteSpan = oZ;
      this.getSpan = oO;
      this.getActiveSpan = o$;
      this.getSpanContext = oR;
      this.setSpan = oj;
      this.setSpanContext = oN;
    }
    e.getInstance = function () {
      this._instance ||= new e();
      return this._instance;
    };
    e.prototype.setGlobalTracerProvider = function (e) {
      var t = os(oW, this._proxyTracerProvider, ob.instance());
      if (t) {
        this._proxyTracerProvider.setDelegate(e);
      }
      return t;
    };
    e.prototype.getTracerProvider = function () {
      return ol(oW) || this._proxyTracerProvider;
    };
    e.prototype.getTracer = function (e, t) {
      return this.getTracerProvider().getTracer(e, t);
    };
    e.prototype.disable = function () {
      ou(oW, ob.instance());
      this._proxyTracerProvider = new oJ();
    };
    return e;
  })().getInstance();
  (n = x ||= {})[n.UNSET = 0] = "UNSET";
  n[n.OK = 1] = "OK";
  n[n.ERROR = 2] = "ERROR";
  var oG = ic;
  var i_ = ic;
  var oq = ic;
  var oH = Object.defineProperty;
  Symbol.for("vercel.ai.error.AI_NoOutputSpecifiedError");
  Symbol.for("vercel.ai.error.AI_InvalidArgumentError");
  Symbol.for("vercel.ai.error.AI_InvalidStreamPartError");
  Symbol.for("vercel.ai.error.AI_InvalidToolInputError");
  Symbol.for("vercel.ai.error.AI_NoImageGeneratedError");
  var oY = "AI_NoObjectGeneratedError";
  var oX = `vercel.ai.error.${oY}`;
  var oQ = Symbol.for(oX);
  var o0 = class extends N {
    constructor({
      message: e = "No object generated.",
      cause: t,
      text: r,
      response: n,
      usage: a,
      finishReason: i
    }) {
      super({
        name: oY,
        message: e,
        cause: t
      });
      this[S] = true;
      this.text = r;
      this.response = n;
      this.usage = a;
      this.finishReason = i;
    }
    static isInstance(e) {
      return N.hasMarker(e, oX);
    }
  };
  S = oQ;
  Symbol.for("vercel.ai.error.AI_NoOutputGeneratedError");
  Symbol.for("vercel.ai.error.AI_NoSuchToolError");
  Symbol.for("vercel.ai.error.AI_ToolCallRepairError");
  Symbol.for("vercel.ai.error.AI_InvalidDataContentError");
  Symbol.for("vercel.ai.error.AI_InvalidMessageRoleError");
  Symbol.for("vercel.ai.error.AI_MessageConversionError");
  Symbol.for("vercel.ai.error.AI_DownloadError");
  Symbol.for("vercel.ai.error.AI_RetryError");
  var o1 = ih.union([id.string(), i5.instanceof(Uint8Array), i5.instanceof(ArrayBuffer), i3.custom(e => {
    var t;
    var r;
    return (r = (t = globalThis.Buffer) == null ? undefined : t.isBuffer(e)) != null && r;
  }, {
    message: "Must be a Buffer"
  })]);
  var o2 = i8.lazy(() => ih.union([i7.null(), id.string(), im.number(), oe.boolean(), ib.record(id.string(), o2), iv.array(o2)]));
  var o9 = ib.record(id.string(), ib.record(id.string(), o2));
  var o4 = ic.object({
    type: iy.literal("text"),
    text: id.string(),
    providerOptions: o9.optional()
  });
  var o6 = ic.object({
    type: iy.literal("image"),
    image: ih.union([o1, i5.instanceof(URL)]),
    mediaType: id.string().optional(),
    providerOptions: o9.optional()
  });
  var o5 = ic.object({
    type: iy.literal("file"),
    data: ih.union([o1, i5.instanceof(URL)]),
    filename: id.string().optional(),
    mediaType: id.string(),
    providerOptions: o9.optional()
  });
  var o3 = ic.object({
    type: iy.literal("reasoning"),
    text: id.string(),
    providerOptions: o9.optional()
  });
  var o8 = ic.object({
    type: iy.literal("tool-call"),
    toolCallId: id.string(),
    toolName: id.string(),
    input: ip.unknown(),
    providerOptions: o9.optional(),
    providerExecuted: oe.boolean().optional()
  });
  var o7 = ot.discriminatedUnion("type", [ic.object({
    type: iy.literal("text"),
    value: id.string()
  }), ic.object({
    type: iy.literal("json"),
    value: o2
  }), ic.object({
    type: iy.literal("error-text"),
    value: id.string()
  }), ic.object({
    type: iy.literal("error-json"),
    value: o2
  }), ic.object({
    type: iy.literal("content"),
    value: iv.array(ih.union([ic.object({
      type: iy.literal("text"),
      text: id.string()
    }), ic.object({
      type: iy.literal("media"),
      data: id.string(),
      mediaType: id.string()
    })]))
  })]);
  var se = ic.object({
    type: iy.literal("tool-result"),
    toolCallId: id.string(),
    toolName: id.string(),
    output: o7,
    providerOptions: o9.optional()
  });
  var st = ic.object({
    role: iy.literal("system"),
    content: id.string(),
    providerOptions: o9.optional()
  });
  var sr = ic.object({
    role: iy.literal("user"),
    content: ih.union([id.string(), iv.array(ih.union([o4, o6, o5]))]),
    providerOptions: o9.optional()
  });
  var sn = ic.object({
    role: iy.literal("assistant"),
    content: ih.union([id.string(), iv.array(ih.union([o4, o5, o3, o8, se]))]),
    providerOptions: o9.optional()
  });
  var sa = ic.object({
    role: iy.literal("tool"),
    content: iv.array(se),
    providerOptions: o9.optional()
  });
  async function si(e) {
    if (e === undefined) {
      return {
        value: undefined,
        state: "undefined-input"
      };
    }
    let t = await tf({
      text: e
    });
    if (t.success) {
      return {
        value: t.value,
        state: "successful-parse"
      };
    } else if ((t = await tf({
      text: function (e) {
        let t = ["ROOT"];
        let r = -1;
        let n = null;
        function a(e, a, i) {
          switch (e) {
            case "\"":
              r = a;
              t.pop();
              t.push(i);
              t.push("INSIDE_STRING");
              break;
            case "f":
            case "t":
            case "n":
              r = a;
              n = a;
              t.pop();
              t.push(i);
              t.push("INSIDE_LITERAL");
              break;
            case "-":
              t.pop();
              t.push(i);
              t.push("INSIDE_NUMBER");
              break;
            case "0":
            case "1":
            case "2":
            case "3":
            case "4":
            case "5":
            case "6":
            case "7":
            case "8":
            case "9":
              r = a;
              t.pop();
              t.push(i);
              t.push("INSIDE_NUMBER");
              break;
            case "{":
              r = a;
              t.pop();
              t.push(i);
              t.push("INSIDE_OBJECT_START");
              break;
            case "[":
              r = a;
              t.pop();
              t.push(i);
              t.push("INSIDE_ARRAY_START");
          }
        }
        function i(e, n) {
          switch (e) {
            case ",":
              t.pop();
              t.push("INSIDE_OBJECT_AFTER_COMMA");
              break;
            case "}":
              r = n;
              t.pop();
          }
        }
        function o(e, n) {
          switch (e) {
            case ",":
              t.pop();
              t.push("INSIDE_ARRAY_AFTER_COMMA");
              break;
            case "]":
              r = n;
              t.pop();
          }
        }
        for (let s = 0; s < e.length; s++) {
          let l = e[s];
          switch (t[t.length - 1]) {
            case "ROOT":
              a(l, s, "FINISH");
              break;
            case "INSIDE_OBJECT_START":
              switch (l) {
                case "\"":
                  t.pop();
                  t.push("INSIDE_OBJECT_KEY");
                  break;
                case "}":
                  r = s;
                  t.pop();
              }
              break;
            case "INSIDE_OBJECT_AFTER_COMMA":
              if (l === "\"") {
                t.pop();
                t.push("INSIDE_OBJECT_KEY");
              }
              break;
            case "INSIDE_OBJECT_KEY":
              if (l === "\"") {
                t.pop();
                t.push("INSIDE_OBJECT_AFTER_KEY");
              }
              break;
            case "INSIDE_OBJECT_AFTER_KEY":
              if (l === ":") {
                t.pop();
                t.push("INSIDE_OBJECT_BEFORE_VALUE");
              }
              break;
            case "INSIDE_OBJECT_BEFORE_VALUE":
              a(l, s, "INSIDE_OBJECT_AFTER_VALUE");
              break;
            case "INSIDE_OBJECT_AFTER_VALUE":
              i(l, s);
              break;
            case "INSIDE_STRING":
              switch (l) {
                case "\"":
                  t.pop();
                  r = s;
                  break;
                case "\\":
                  t.push("INSIDE_STRING_ESCAPE");
                  break;
                default:
                  r = s;
              }
              break;
            case "INSIDE_ARRAY_START":
              if (l === "]") {
                r = s;
                t.pop();
              } else {
                r = s;
                a(l, s, "INSIDE_ARRAY_AFTER_VALUE");
              }
              break;
            case "INSIDE_ARRAY_AFTER_VALUE":
              switch (l) {
                case ",":
                  t.pop();
                  t.push("INSIDE_ARRAY_AFTER_COMMA");
                  break;
                case "]":
                  r = s;
                  t.pop();
                  break;
                default:
                  r = s;
              }
              break;
            case "INSIDE_ARRAY_AFTER_COMMA":
              a(l, s, "INSIDE_ARRAY_AFTER_VALUE");
              break;
            case "INSIDE_STRING_ESCAPE":
              t.pop();
              r = s;
              break;
            case "INSIDE_NUMBER":
              switch (l) {
                case "0":
                case "1":
                case "2":
                case "3":
                case "4":
                case "5":
                case "6":
                case "7":
                case "8":
                case "9":
                  r = s;
                  break;
                case "e":
                case "E":
                case "-":
                case ".":
                  break;
                case ",":
                  t.pop();
                  if (t[t.length - 1] === "INSIDE_ARRAY_AFTER_VALUE") {
                    o(l, s);
                  }
                  if (t[t.length - 1] === "INSIDE_OBJECT_AFTER_VALUE") {
                    i(l, s);
                  }
                  break;
                case "}":
                  t.pop();
                  if (t[t.length - 1] === "INSIDE_OBJECT_AFTER_VALUE") {
                    i(l, s);
                  }
                  break;
                case "]":
                  t.pop();
                  if (t[t.length - 1] === "INSIDE_ARRAY_AFTER_VALUE") {
                    o(l, s);
                  }
                  break;
                default:
                  t.pop();
              }
              break;
            case "INSIDE_LITERAL":
              {
                let a = e.substring(n, s + 1);
                if ("false".startsWith(a) || "true".startsWith(a) || "null".startsWith(a)) {
                  r = s;
                } else {
                  t.pop();
                  if (t[t.length - 1] === "INSIDE_OBJECT_AFTER_VALUE") {
                    i(l, s);
                  } else if (t[t.length - 1] === "INSIDE_ARRAY_AFTER_VALUE") {
                    o(l, s);
                  }
                }
              }
          }
        }
        let s = e.slice(0, r + 1);
        for (let r = t.length - 1; r >= 0; r--) {
          switch (t[r]) {
            case "INSIDE_STRING":
              s += "\"";
              break;
            case "INSIDE_OBJECT_KEY":
            case "INSIDE_OBJECT_AFTER_KEY":
            case "INSIDE_OBJECT_AFTER_COMMA":
            case "INSIDE_OBJECT_START":
            case "INSIDE_OBJECT_BEFORE_VALUE":
            case "INSIDE_OBJECT_AFTER_VALUE":
              s += "}";
              break;
            case "INSIDE_ARRAY_START":
            case "INSIDE_ARRAY_AFTER_COMMA":
            case "INSIDE_ARRAY_AFTER_VALUE":
              s += "]";
              break;
            case "INSIDE_LITERAL":
              {
                let t = e.substring(n, e.length);
                if ("true".startsWith(t)) {
                  s += "true".slice(t.length);
                } else if ("false".startsWith(t)) {
                  s += "false".slice(t.length);
                } else if ("null".startsWith(t)) {
                  s += "null".slice(t.length);
                }
              }
          }
        }
        return s;
      }(e)
    })).success) {
      return {
        value: t.value,
        state: "repaired-parse"
      };
    } else {
      return {
        value: undefined,
        state: "failed-parse"
      };
    }
  }
  ih.union([st, sr, sn, sa]);
  e4({
    prefix: "aitxt",
    size: 24
  });
  TransformStream;
  tu(() => tJ(ih.union([oG.strictObject({
    type: iy.literal("text-start"),
    id: id.string(),
    providerMetadata: o9.optional()
  }), oG.strictObject({
    type: iy.literal("text-delta"),
    id: id.string(),
    delta: id.string(),
    providerMetadata: o9.optional()
  }), oG.strictObject({
    type: iy.literal("text-end"),
    id: id.string(),
    providerMetadata: o9.optional()
  }), oG.strictObject({
    type: iy.literal("error"),
    errorText: id.string()
  }), oG.strictObject({
    type: iy.literal("tool-input-start"),
    toolCallId: id.string(),
    toolName: id.string(),
    providerExecuted: oe.boolean().optional(),
    dynamic: oe.boolean().optional()
  }), oG.strictObject({
    type: iy.literal("tool-input-delta"),
    toolCallId: id.string(),
    inputTextDelta: id.string()
  }), oG.strictObject({
    type: iy.literal("tool-input-available"),
    toolCallId: id.string(),
    toolName: id.string(),
    input: ip.unknown(),
    providerExecuted: oe.boolean().optional(),
    providerMetadata: o9.optional(),
    dynamic: oe.boolean().optional()
  }), oG.strictObject({
    type: iy.literal("tool-input-error"),
    toolCallId: id.string(),
    toolName: id.string(),
    input: ip.unknown(),
    providerExecuted: oe.boolean().optional(),
    providerMetadata: o9.optional(),
    dynamic: oe.boolean().optional(),
    errorText: id.string()
  }), oG.strictObject({
    type: iy.literal("tool-output-available"),
    toolCallId: id.string(),
    output: ip.unknown(),
    providerExecuted: oe.boolean().optional(),
    dynamic: oe.boolean().optional(),
    preliminary: oe.boolean().optional()
  }), oG.strictObject({
    type: iy.literal("tool-output-error"),
    toolCallId: id.string(),
    errorText: id.string(),
    providerExecuted: oe.boolean().optional(),
    dynamic: oe.boolean().optional()
  }), oG.strictObject({
    type: iy.literal("reasoning-start"),
    id: id.string(),
    providerMetadata: o9.optional()
  }), oG.strictObject({
    type: iy.literal("reasoning-delta"),
    id: id.string(),
    delta: id.string(),
    providerMetadata: o9.optional()
  }), oG.strictObject({
    type: iy.literal("reasoning-end"),
    id: id.string(),
    providerMetadata: o9.optional()
  }), oG.strictObject({
    type: iy.literal("source-url"),
    sourceId: id.string(),
    url: id.string(),
    title: id.string().optional(),
    providerMetadata: o9.optional()
  }), oG.strictObject({
    type: iy.literal("source-document"),
    sourceId: id.string(),
    mediaType: id.string(),
    title: id.string(),
    filename: id.string().optional(),
    providerMetadata: o9.optional()
  }), oG.strictObject({
    type: iy.literal("file"),
    url: id.string(),
    mediaType: id.string(),
    providerMetadata: o9.optional()
  }), oG.strictObject({
    type: i3.custom(e => typeof e == "string" && e.startsWith("data-"), {
      message: "Type must start with \"data-\""
    }),
    id: id.string().optional(),
    data: ip.unknown(),
    transient: oe.boolean().optional()
  }), oG.strictObject({
    type: iy.literal("start-step")
  }), oG.strictObject({
    type: iy.literal("finish-step")
  }), oG.strictObject({
    type: iy.literal("start"),
    messageId: id.string().optional(),
    messageMetadata: ip.unknown().optional()
  }), oG.strictObject({
    type: iy.literal("finish"),
    finishReason: i_.enum(["stop", "length", "content-filter", "tool-calls", "error", "other", "unknown"]).optional(),
    messageMetadata: ip.unknown().optional()
  }), oG.strictObject({
    type: iy.literal("abort")
  }), oG.strictObject({
    type: iy.literal("message-metadata"),
    messageMetadata: ip.unknown()
  })])));
  e4({
    prefix: "aitxt",
    size: 24
  });
  e4({
    prefix: "aiobj",
    size: 24
  });
  e4({
    prefix: "aiobj",
    size: 24
  });
  var so = {};
  var ss = {
    object: () => sc,
    text: () => su
  };
  for (var sl in ss) {
    oH(so, sl, {
      get: ss[sl],
      enumerable: true
    });
  }
  var su = () => ({
    type: "text",
    responseFormat: {
      type: "text"
    },
    parsePartial: async ({
      text: e
    }) => ({
      partial: e
    }),
    parseOutput: async ({
      text: e
    }) => e
  });
  var sc = ({
    schema: e
  }) => {
    let t = tq(e);
    return {
      type: "object",
      responseFormat: {
        type: "json",
        schema: t.jsonSchema
      },
      async parsePartial({
        text: e
      }) {
        let t = await si(e);
        switch (t.state) {
          case "failed-parse":
          case "undefined-input":
            return;
          case "repaired-parse":
          case "successful-parse":
            return {
              partial: t.value
            };
          default:
            {
              let e = t.state;
              throw Error(`Unsupported parse state: ${e}`);
            }
        }
      },
      async parseOutput({
        text: e
      }, r) {
        let n = await tf({
          text: e
        });
        if (!n.success) {
          throw new o0({
            message: "No object generated: could not parse the response.",
            cause: n.error,
            text: e,
            response: r.response,
            usage: r.usage,
            finishReason: r.finishReason
          });
        }
        let a = await td({
          value: n.value,
          schema: t
        });
        if (!a.success) {
          throw new o0({
            message: "No object generated: response did not match schema.",
            cause: a.error,
            text: e,
            response: r.response,
            usage: r.usage,
            finishReason: r.finishReason
          });
        }
        return a.value;
      }
    };
  };
  Symbol.for("vercel.ai.error.AI_NoSuchProviderError");
  tu(() => tJ(iv.array(ic.object({
    id: id.string(),
    role: i_.enum(["system", "user", "assistant"]),
    metadata: ip.unknown().optional(),
    parts: iv.array(ih.union([ic.object({
      type: iy.literal("text"),
      text: id.string(),
      state: i_.enum(["streaming", "done"]).optional(),
      providerMetadata: o9.optional()
    }), ic.object({
      type: iy.literal("reasoning"),
      text: id.string(),
      state: i_.enum(["streaming", "done"]).optional(),
      providerMetadata: o9.optional()
    }), ic.object({
      type: iy.literal("source-url"),
      sourceId: id.string(),
      url: id.string(),
      title: id.string().optional(),
      providerMetadata: o9.optional()
    }), ic.object({
      type: iy.literal("source-document"),
      sourceId: id.string(),
      mediaType: id.string(),
      title: id.string(),
      filename: id.string().optional(),
      providerMetadata: o9.optional()
    }), ic.object({
      type: iy.literal("file"),
      mediaType: id.string(),
      filename: id.string().optional(),
      url: id.string(),
      providerMetadata: o9.optional()
    }), ic.object({
      type: iy.literal("step-start")
    }), ic.object({
      type: id.string().startsWith("data-"),
      id: id.string().optional(),
      data: ip.unknown()
    }), ic.object({
      type: iy.literal("dynamic-tool"),
      toolName: id.string(),
      toolCallId: id.string(),
      state: iy.literal("input-streaming"),
      input: ip.unknown().optional(),
      providerExecuted: oe.boolean().optional(),
      output: oq.never().optional(),
      errorText: oq.never().optional()
    }), ic.object({
      type: iy.literal("dynamic-tool"),
      toolName: id.string(),
      toolCallId: id.string(),
      state: iy.literal("input-available"),
      input: ip.unknown(),
      providerExecuted: oe.boolean().optional(),
      output: oq.never().optional(),
      errorText: oq.never().optional(),
      callProviderMetadata: o9.optional()
    }), ic.object({
      type: iy.literal("dynamic-tool"),
      toolName: id.string(),
      toolCallId: id.string(),
      state: iy.literal("output-available"),
      input: ip.unknown(),
      providerExecuted: oe.boolean().optional(),
      output: ip.unknown(),
      errorText: oq.never().optional(),
      callProviderMetadata: o9.optional(),
      preliminary: oe.boolean().optional()
    }), ic.object({
      type: iy.literal("dynamic-tool"),
      toolName: id.string(),
      toolCallId: id.string(),
      state: iy.literal("output-error"),
      input: ip.unknown(),
      providerExecuted: oe.boolean().optional(),
      output: oq.never().optional(),
      errorText: id.string(),
      callProviderMetadata: o9.optional()
    }), ic.object({
      type: id.string().startsWith("tool-"),
      toolCallId: id.string(),
      state: iy.literal("input-streaming"),
      providerExecuted: oe.boolean().optional(),
      input: ip.unknown().optional(),
      output: oq.never().optional(),
      errorText: oq.never().optional(),
      approval: oq.never().optional()
    }), ic.object({
      type: id.string().startsWith("tool-"),
      toolCallId: id.string(),
      state: iy.literal("input-available"),
      providerExecuted: oe.boolean().optional(),
      input: ip.unknown(),
      output: oq.never().optional(),
      errorText: oq.never().optional(),
      callProviderMetadata: o9.optional(),
      approval: oq.never().optional()
    }), ic.object({
      type: id.string().startsWith("tool-"),
      toolCallId: id.string(),
      state: iy.literal("approval-requested"),
      input: ip.unknown(),
      providerExecuted: oe.boolean().optional(),
      output: oq.never().optional(),
      errorText: oq.never().optional(),
      callProviderMetadata: o9.optional(),
      approval: ic.object({
        id: id.string(),
        approved: oq.never().optional(),
        reason: oq.never().optional()
      })
    }), ic.object({
      type: id.string().startsWith("tool-"),
      toolCallId: id.string(),
      state: iy.literal("approval-responded"),
      input: ip.unknown(),
      providerExecuted: oe.boolean().optional(),
      output: oq.never().optional(),
      errorText: oq.never().optional(),
      callProviderMetadata: o9.optional(),
      approval: ic.object({
        id: id.string(),
        approved: oe.boolean(),
        reason: id.string().optional()
      })
    }), ic.object({
      type: id.string().startsWith("tool-"),
      toolCallId: id.string(),
      state: iy.literal("output-available"),
      providerExecuted: oe.boolean().optional(),
      input: ip.unknown(),
      output: ip.unknown(),
      errorText: oq.never().optional(),
      callProviderMetadata: o9.optional(),
      preliminary: oe.boolean().optional(),
      approval: ic.object({
        id: id.string(),
        approved: iy.literal(true),
        reason: id.string().optional()
      }).optional()
    }), ic.object({
      type: id.string().startsWith("tool-"),
      toolCallId: id.string(),
      state: iy.literal("output-error"),
      providerExecuted: oe.boolean().optional(),
      input: ip.unknown(),
      output: oq.never().optional(),
      errorText: id.string(),
      callProviderMetadata: o9.optional(),
      approval: ic.object({
        id: id.string(),
        approved: iy.literal(true),
        reason: id.string().optional()
      }).optional()
    }), ic.object({
      type: id.string().startsWith("tool-"),
      toolCallId: id.string(),
      state: iy.literal("output-denied"),
      providerExecuted: oe.boolean().optional(),
      input: ip.unknown(),
      output: oq.never().optional(),
      errorText: oq.never().optional(),
      callProviderMetadata: o9.optional(),
      approval: ic.object({
        id: id.string(),
        approved: iy.literal(false),
        reason: id.string().optional()
      })
    })])).nonempty("Message must contain at least one part")
  })).nonempty("Messages array must not be empty")));
  e.i(561030);
  var sd = e.i(338554);
  new WeakMap();
  new WeakMap();
  new WeakMap();
  new WeakMap();
  new WeakMap();
  new WeakMap();
  new WeakMap();
  new WeakMap();
  new WeakMap();
  new WeakMap();
  function sp({
    api: e,
    id: t,
    schema: r,
    initialValue: n,
    fetch: a,
    onError: i,
    onFinish: o,
    headers: s,
    credentials: l
  }) {
    let u = (0, A.useId)();
    let {
      data: c,
      mutate: d
    } = (0, sd.f)([e, t ?? u], null, {
      fallbackData: n
    });
    let [p, f] = (0, A.useState)(undefined);
    let [h, m] = (0, A.useState)(false);
    let y = (0, A.useRef)(null);
    let g = (0, A.useCallback)(() => {
      var e;
      try {
        if ((e = y.current) != null) {
          e.abort();
        }
      } catch (e) {} finally {
        m(false);
        y.current = null;
      }
    }, []);
    let v = () => {
      f(undefined);
      m(false);
      d(undefined);
    };
    return {
      submit: async t => {
        try {
          let i;
          v();
          m(true);
          let u = new AbortController();
          y.current = u;
          let c = a ?? fetch;
          let p = await c(e, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              ...s
            },
            credentials: l,
            signal: u.signal,
            body: JSON.stringify(t)
          });
          if (!p.ok) {
            throw Error((await p.text()) ?? "Failed to fetch the response.");
          }
          if (p.body == null) {
            throw Error("The response body is empty.");
          }
          let f = "";
          await p.body.pipeThrough(new TextDecoderStream()).pipeTo(new WritableStream({
            async write(e) {
              f += e;
              let {
                value: t
              } = await si(f);
              if (!function e(t, r) {
                if (t === r) {
                  return true;
                }
                if (t == null || r == null) {
                  return false;
                }
                if (typeof t != "object" && typeof r != "object") {
                  return t === r;
                }
                if (t.constructor !== r.constructor) {
                  return false;
                }
                if (t instanceof Date && r instanceof Date) {
                  return t.getTime() === r.getTime();
                }
                if (Array.isArray(t)) {
                  if (t.length !== r.length) {
                    return false;
                  }
                  for (let n = 0; n < t.length; n++) {
                    if (!e(t[n], r[n])) {
                      return false;
                    }
                  }
                  return true;
                }
                let n = Object.keys(t);
                let a = Object.keys(r);
                if (n.length !== a.length) {
                  return false;
                }
                for (let i of n) {
                  if (!a.includes(i) || !e(t[i], r[i])) {
                    return false;
                  }
                }
                return true;
              }(i, t)) {
                i = t;
                d(t);
              }
            },
            async close() {
              m(false);
              y.current = null;
              if (o != null) {
                let e = await td({
                  value: i,
                  schema: tq(r)
                });
                o(e.success ? {
                  object: e.value,
                  error: undefined
                } : {
                  object: undefined,
                  error: e.error
                });
              }
            }
          }));
        } catch (e) {
          if (e6(e)) {
            return;
          }
          if (i && e instanceof Error) {
            i(e);
          }
          m(false);
          f(e instanceof Error ? e : Error(String(e)));
        }
      },
      object: c,
      error: p,
      isLoading: h,
      stop: g,
      clear: () => {
        g();
        v();
      }
    };
  }
  var sf = e.i(239071);
  var sh = e.i(20403);
  var sm = e.i(395458);
  var sy = e.i(966951);
  var sy = sy;
  var sg = e.i(248455);
  var sv = e.i(632948);
  var s_ = e.i(464615);
  let sb = sf.z.enum(["appsPage", "partnerPage"]);
  let sw = sh.z.object({
    text: sm.z.string(),
    preview: sm.z.string().optional(),
    coverUrl: sm.z.string().optional(),
    publicationDate: sm.z.string().optional(),
    category: sm.z.string().optional()
  });
  let sk = sy.discriminatedUnion("external", [sw.extend({
    entryType: sb.optional(),
    external: sg.z.literal(false),
    slug: sm.z.string()
  }), sw.extend({
    external: sg.z.literal(true),
    externalUrl: sm.z.string().url()
  })]);
  let sz = sh.z.object({
    links_and_previews: sv.z.array(sk.nullable().catch(null)).refine(e => !e.length || e.some(e => e !== null)).transform(e => e.filter(e => e !== null))
  });
  let sE = sh.z.object({
    out_of_scope: s_.z.boolean().optional(),
    follow_up: s_.z.boolean().optional(),
    text_content: sm.z.string(),
    media: sv.z.array(sh.z.object({
      url: sm.z.string(),
      alt: sm.z.string()
    })).optional(),
    links_and_previews: sv.z.array(sk).optional(),
    see_more: sm.z.string().optional()
  });
  sE.pick({
    out_of_scope: true,
    follow_up: true,
    text_content: true,
    see_more: true
  });
  var sI = e.i(503144);
  var sx = e.i(669848);
  var sS = e.i(526490);
  let sT = "hybrid_canonical";
  let sA = (0, A.createContext)({
    query: "",
    getChatResponse: () => {},
    logSearchResultClicked: () => {},
    loading: false
  });
  function _Component({
    api: e,
    request: t
  }) {
    let {
      object: r,
      submit: n,
      isLoading: a,
      stop: i
    } = sp({
      api: e,
      schema: sE,
      onFinish: ({
        object: e
      }) => t.onFinish(e),
      onError: () => t.onFinish(undefined)
    });
    let o = (0, A.useEffectEvent)(() => {
      n({
        query: t.query,
        messages: []
      });
    });
    (0, A.useEffect)(() => {
      let e = false;
      queueMicrotask(() => {
        if (!e && !t.controller.signal.aborted) {
          o();
        }
      });
      return () => {
        e = true;
        i();
      };
    }, [t, i]);
    (0, A.useEffect)(() => {
      if (a && r) {
        t.onProgress(r);
      }
    }, [a, r, t]);
    return null;
  }
  e.s(["ChatGPTProvider", 0, function ({
    children: e,
    locale: t
  }) {
    let [r, n] = (0, A.useState)();
    let [a, i] = (0, A.useState)();
    let [o, s] = (0, A.useState)(false);
    let [l, u] = (0, A.useState)();
    let c = (0, A.useRef)(undefined);
    let d = (0, A.useRef)(undefined);
    let p = `/backend/chat/v1/?locale=${encodeURIComponent(t)}`;
    let f = `/backend/chat/v1/sources/?locale=${encodeURIComponent(t)}`;
    let h = (0, A.useCallback)((e, t) => {
      if (e && e === c.current?.id && e !== d.current) {
        d.current = e;
        sx.f.logSearchResultClicked({
          metadata: {
            resultPosition: t.toString(),
            searchRequestId: e,
            searchVariant: sT
          }
        });
      }
    }, []);
    (0, A.useEffect)(() => () => c.current?.controller.abort(), []);
    return <sA.Provider value={{
      query: r?.query ?? "",
      searchRequestId: r?.id,
      sources: l,
      answer: a,
      getChatResponse: e => {
        let t;
        if (!e.trim() || e.length > sS.f) {
          return;
        }
        c.current?.controller.abort();
        let r = new AbortController();
        let a = (0, sI.f)();
        let o = Date.now();
        let l = 0;
        let d = false;
        let p = {
          id: a,
          query: e,
          controller: r,
          onProgress: e => {
            if (!r.signal.aborted && !d) {
              i(e);
            }
          },
          onFinish: e => {
            if (!r.signal.aborted && !d) {
              d = true;
              s(false);
              i(e);
              if (e) {
                sx.f.logSearchResultsGenerated({
                  queryIntent: e.out_of_scope ? "generic" : "openai",
                  metadata: {
                    numResults: (e.links_and_previews?.length ?? l).toString(),
                    followUp: (e.follow_up ?? false).toString(),
                    answerLatencyMs: (Date.now() - o).toString(),
                    searchRequestId: a,
                    searchVariant: sT,
                    sourceLatencyMs: t?.toString()
                  }
                });
              }
            }
          }
        };
        c.current = p;
        n(p);
        i(undefined);
        s(true);
        u({
          links: [],
          status: "loading"
        });
        sx.f.logSearchQuerySubmitted({
          surface: "advanced-search",
          metadata: {
            query: "",
            searchRequestId: a,
            searchVariant: sT
          }
        });
        fetch(f, {
          body: JSON.stringify({
            query: e
          }),
          headers: {
            "Content-Type": "application/json"
          },
          method: "POST",
          signal: r.signal
        }).then(async e => {
          if (!e.ok) {
            throw Error("Search sources request failed");
          }
          let n = sz.parse(await e.json());
          if (!r.signal.aborted) {
            t = Date.now() - o;
            l = n.links_and_previews.length;
            u({
              links: n.links_and_previews,
              status: "ready"
            });
          }
        }).catch(() => {
          if (!r.signal.aborted) {
            u({
              links: [],
              status: "error"
            });
          }
        });
      },
      logSearchResultClicked: h,
      loading: o
    }}>{r && o && <_Component api={p} request={r} key={r.id} />}{e}</sA.Provider>;
  }, "useChatGPTContext", 0, function () {
    return (0, A.useContext)(sA);
  }], 564423);
}, 199258, (e, t, r) => {
  "use strict";

  var n = Object.defineProperty;
  var a = Object.getOwnPropertyDescriptor;
  var i = Object.getOwnPropertyNames;
  var o = Object.prototype.hasOwnProperty;
  var s = {};
  var l = {
    SYMBOL_FOR_REQ_CONTEXT: () => c,
    getContext: () => d
  };
  for (var u in l) {
    n(s, u, {
      get: l[u],
      enumerable: true
    });
  }
  t.exports = ((e, t, r) => {
    if (t && typeof t == "object" || typeof t == "function") {
      for (let s of i(t)) {
        if (!o.call(e, s) && s !== undefined) {
          n(e, s, {
            get: () => t[s],
            enumerable: !(r = a(t, s)) || r.enumerable
          });
        }
      }
    }
    return e;
  })(n({}, "__esModule", {
    value: true
  }), s);
  let c = Symbol.for("@vercel/request-context");
  function d() {
    let e = globalThis;
    return e[c]?.get?.() ?? {};
  }
}, 560773, (e, t, r) => {
  "use strict";

  var n = Object.defineProperty;
  var a = Object.getOwnPropertyDescriptor;
  var i = Object.getOwnPropertyNames;
  var o = Object.prototype.hasOwnProperty;
  var s = {};
  var l = {
    getContext: () => c.getContext,
    getVercelOidcToken: () => d,
    getVercelOidcTokenSync: () => p
  };
  for (var u in l) {
    n(s, u, {
      get: l[u],
      enumerable: true
    });
  }
  t.exports = ((e, t, r) => {
    if (t && typeof t == "object" || typeof t == "function") {
      for (let s of i(t)) {
        if (!o.call(e, s) && s !== undefined) {
          n(e, s, {
            get: () => t[s],
            enumerable: !(r = a(t, s)) || r.enumerable
          });
        }
      }
    }
    return e;
  })(n({}, "__esModule", {
    value: true
  }), s);
  var c = e.r(199258);
  async function d() {
    return "";
  }
  function p() {
    return "";
  }
}, 561030, (e, t, r) => {
  t.exports = function (e, t) {
    let r;
    if (typeof e != "function") {
      throw TypeError(`Expected the first argument to be a \`function\`, got \`${typeof e}\`.`);
    }
    let n = 0;
    return function (...a) {
      clearTimeout(r);
      let i = Date.now();
      let o = t - (i - n);
      if (o <= 0) {
        n = i;
        e.apply(this, a);
      } else {
        r = setTimeout(() => {
          n = Date.now();
          e.apply(this, a);
        }, o);
      }
    };
  };
}]);