function e(...e) {
  let [t, n, a] = cn.styleq(e);
  let r = {};
  if (t != null && t !== "") {
    r.className = t;
  }
  if (n != null && Object.keys(n).length > 0) {
    r.style = n;
  }
  if (a != null && a !== "") {
    r["data-style-src"] = a;
  }
  return r;
}
function t(...t) {
  let {
    className: n,
    style: a,
    "data-style-src": r
  } = e.apply(this, t);
  let i = {};
  if (n != null) {
    i.class = n;
  }
  if (a != null) {
    i.style = Object.entries(a).map(([e, t]) => e.startsWith("--") ? `${e}:${t}` : `${(e => e.startsWith("--") ? e : e.replace(/([A-Z])/g, "-$1").toLowerCase())(e)}:${t}`).join(";");
  }
  if (r != null) {
    i["data-style-src"] = r;
  }
  return i;
}
function n(e) {
  if (e.button === 0) {
    e.preventDefault();
  }
}
function a(e, t) {
  let n = e.getAll(t);
  if (n.length === 1) {
    return n[0];
  } else {
    return null;
  }
}
function r(e) {
  return e === "/" || /^\/(?:images|maps\/restaurants|use-cases\/recipes-cooking|finances|codex(?:\/enterprise)?|translate|voice|health|pricing|business(?:\/enterprise)?|explore\/team\/ads-credits|writing(?:\/(?:grammar|sentence-rewriter|mla-citation|spell-checker|essay-checker|apa-citation))?)\/?$/.test(e);
}
function i(e, t = false) {
  if (!e.has("c_kwid")) {
    return null;
  }
  let n = a(e, "c_id");
  if (!n || (t ? !/^[1-9][0-9]{0,19}$/.test(n) : !function (e) {
    return e === "24467518710" || e === "24467833332";
  }(n))) {
    return null;
  }
  let r = a(e, "c_kwid");
  let i = a(e, "c_agid");
  if (r && /^kwd-[0-9]{1,124}$/.test(r) && i && /^[0-9]{1,128}$/.test(i)) {
    return {
      keywordId: r,
      campaignId: n,
      adGroupId: i
    };
  } else {
    return null;
  }
}
function o(e) {
  let t = a(e, oi);
  if (t === "v4" || t === "v4_signed_in") {
    return i(e, true);
  } else if (t === "v2" || t === "v2_signed_in") {
    return i(e);
  } else {
    return null;
  }
}
function s(e) {
  return e === "/translate/" || /^\/ask\/[a-z0-9-]+\/[a-z0-9-]+\/[0-9]+\/$/.test(e);
}
function l(e) {
  return e === "/" || e === "/images" || e === "/images/" || s(e);
}
function d(e) {
  if (a(e.searchParams, oi) === "v4_control") {
    return r(e.pathname) && i(e.searchParams, true) !== null;
  } else {
    return e.pathname === "/" && a(e.searchParams, oi) === "control" && i(e.searchParams) !== null;
  }
}
function u(e) {
  return (!a(e.searchParams, oi)?.startsWith("v4") || e.pathname === "/") && l(e.pathname) && o(e.searchParams) !== null;
}
function c(e, t) {
  if (o(e)) {
    for (let n of ["c_id", "c_agid", "c_kwid", oi]) {
      t.set(n, e.get(n));
    }
    t.set("no_universal_links", "1");
  }
}
function m(e) {
  let t = e.searchParams;
  if (!t.has("c_kwid")) {
    return null;
  }
  let n = a(t, "utm_source") === "google" && a(t, "utm_medium") === "paid_search" && r(e.pathname) && !t.has("paid_web") && !t.has(si) && !t.has("auth_callback_url") && !t.has("auth_modal") && (!t.has("no_universal_links") || a(t, "no_universal_links") === "1");
  let o = (n || e.pathname === "/") && i(t, n);
  if (!o || [oi, "_data", "_routes", "document_proof", "prompt_carryover", "next", "surface", "promoCode", "force_web_unauth", "vnext"].some(e => t.has(e)) || t.has("gad_campaignid") && a(t, "gad_campaignid") !== o.campaignId || t.has("utm_source") && a(t, "utm_source") !== "google" || t.has("utm_medium") && !["paid_search", "paidsearch_nonbrand"].includes(a(t, "utm_medium"))) {
    return null;
  } else if (n) {
    return {
      ...o,
      v4: e.pathname === "/" ? "home" : "public"
    };
  } else {
    return o;
  }
}
function p(e) {
  if (a(e.searchParams, oi) === "v4_control" && d(e)) {
    let t = new URLSearchParams();
    for (let n of ["c_id", "c_agid", "c_kwid", oi]) {
      t.set(n, e.searchParams.get(n));
    }
    t.set("no_universal_links", "1");
    return t;
  }
  if (!u(e)) {
    return null;
  }
  let t = new URL("https://chatgpt.com/");
  for (let [n, a] of e.searchParams) {
    if (["mfr", "prompt", "mode"].includes(n)) {
      t.searchParams.append(n, a);
    }
  }
  if (t.search && !function (e, t = false) {
    if (typeof e != "string") {
      return null;
    }
    let n;
    try {
      n = new URL(e);
    } catch {
      return null;
    }
    if (n.origin !== "https://chatgpt.com" || n.username || n.password || n.hash) {
      return null;
    }
    if (n.pathname !== "/") {
      if (n.search) {
        return null;
      } else if (n.pathname === "/images/" || n.pathname === "/translate/" || /^\/ask\/[a-z0-9]+(?:-[a-z0-9]+)*\/[a-z0-9]+(?:-[a-z0-9]+)*\/[1-9][0-9]{11}\/$/.test(n.pathname)) {
        return n.href;
      } else {
        return null;
      }
    }
    let r = n.searchParams;
    if (!a(r, "prompt")?.trim() && (!t || r.has("prompt")) || a(r, "mode") !== "default" || r.has("mfr") && !/^p\.[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(a(r, "mfr") ?? "")) {
      return null;
    }
    for (let e of r.keys()) {
      if (!["mfr", "prompt", "mode"].includes(e)) {
        return null;
      }
    }
    return n.href;
  }(t.href, true)) {
    if (t.searchParams.has("mfr")) {
      return null;
    }
    t.search = "";
  }
  c(e.searchParams, t.searchParams);
  let n = t.searchParams.has("mfr");
  let r = a(e.searchParams, oi)?.startsWith("v4") ? "v4" : "v2";
  t.searchParams.set(oi, n ? r + "_signed_in" : r);
  if (r === "v4") {
    t.searchParams.set("slm", "1");
    t.searchParams.set("locale", "en-US");
  }
  if (n) {
    t.searchParams.set("mweb_fallback", "1");
  }
  return t.searchParams;
}
function g(e, t, n) {
  if (e === "campaign_default") {
    return `/${t.search}&${oi}=control`;
  }
  if (e === "campaign_default_v4") {
    let e = t.searchParams.has("no_universal_links") ? "" : "&no_universal_links=1";
    return t.pathname + t.search + "&paid_search_landing=v4_control" + e;
  }
  let a = new URL(e);
  for (let [e, n] of t.searchParams) {
    if (/^(?:utm_|c_|gad_)/i.test(e) || /^(?:gclid|gbraid|wbraid|gclsrc|dclid|fbclid|rdt_cid|ttclid|li_fat_id|msclkid|oppref|im_ref)$/i.test(e)) {
      a.searchParams.append(e, n);
    }
  }
  let r = n && a.searchParams.has("mfr");
  let i = function (e) {
    return e === "campaign_default_v4" || e.startsWith("https://chatgpt.com/?mfr=p.") && e.endsWith("&slm=1");
  }(e) ? "v4" : "v2";
  a.searchParams.set(oi, r ? i + "_signed_in" : i);
  a.searchParams.set("no_universal_links", "1");
  if (r) {
    a.searchParams.set("mweb_fallback", "1");
  }
  return a.pathname + a.search;
}
function h(e) {
  let t = e.searchParams;
  if (a(t, "paid_web") !== "1" || a(t, "no_universal_links") !== "1") {
    return false;
  }
  let n = Array.from(t.keys()).length;
  if (n === 2) {
    return s(e.pathname) || v(e.pathname);
  }
  if (n === 4 && e.pathname === "/" && a(t, "auth_modal") === "1") {
    let e = a(t, "auth_callback_url");
    if (!e?.startsWith("/unauth-mweb/paid-web/return?")) {
      return false;
    }
    let n = new URLSearchParams(e.slice(29));
    return Array.from(n.keys()).length === 4 && a(n, si) === "/" && a(n, "paid_web") === "1" && a(n, "no_universal_links") === "1" && a(n, "acquisition_imagegen_carryover") === "submit";
  }
  return n === 3 && (e.pathname === "/translate/" ? /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(a(t, "translate_draft") ?? "") : e.pathname === "/" && a(t, "acquisition_imagegen_carryover") === "submit");
}
function f(e) {
  return u(e) || h(e) || a(e.searchParams, oi) === "v4_control" && d(e);
}
function v(e) {
  return /^\/s\/[im]_[0-9a-f]{32}$/.test(e);
}
function b(e) {
  if (m(e)) {
    return e.pathname + e.search + "&paid_search_landing=auth_return" + e.hash;
  } else if (f(e)) {
    return w(e);
  } else {
    return null;
  }
}
function y(e) {
  if (f(e)) {
    return w(e);
  } else {
    return e.pathname + e.search + e.hash;
  }
}
function w(e) {
  let t = new URL(e);
  t.searchParams.set(si, e.pathname === "/images" ? "/images/" : e.pathname);
  t.searchParams.set("no_universal_links", "1");
  t.pathname = "/unauth-mweb/paid-web/return";
  return t.pathname + t.search + t.hash;
}
function k(e) {
  if (e.pathname !== "/unauth-mweb/paid-web/return") {
    return null;
  }
  let t = a(e.searchParams, si);
  if (!t || !l(t) && !v(t) && !r(t)) {
    return null;
  }
  let n = new URLSearchParams(e.search);
  n.delete(si);
  let i = new URL(t, e.origin);
  i.search = n.toString();
  if (a(n, oi) === "v4_control" && d(i)) {
    i.searchParams.set("no_universal_links", "1");
    i.hash = e.hash;
    return i;
  } else if (u(i)) {
    i.hash = e.hash;
    i.searchParams.set("no_universal_links", "1");
    return i;
  } else if (h(i)) {
    return i;
  } else {
    return null;
  }
}
function _(e, t) {
  if (e.location.pathname !== "/unauth-mweb/paid-web/return") {
    return;
  }
  let n = k(new URL(e.location.href));
  if (!n) {
    return;
  }
  let a = n.pathname + n.search + n.hash;
  t?.(n);
  e.history.replaceState(e.history.state, "", a);
}
function S(e, t, n) {
  if (!t) {
    return;
  }
  let u = new URL(e.location.href);
  let c = k(u);
  let p = t => {
    n?.(new URL(t, u));
    e.history.replaceState(e.history.state, "", t);
  };
  if (t === "campaign_default") {
    t = g(t, u, false);
  }
  if (c && h(c) && new URL(t, u).pathname === c.pathname) {
    p(c.pathname + c.search);
    return;
  }
  if (s(t)) {
    if (c?.pathname === t) {
      p(t + c.search + u.hash);
      return;
    }
    if (u.pathname !== "/" || !i(u.searchParams)) {
      return;
    }
    t = g(new URL(t, u).href, u, false);
  }
  if (!t.includes(oi)) {
    return;
  }
  let f = new URL(t, u);
  let v = a(f.searchParams, oi)?.startsWith("v4") === true;
  let b = i(u.searchParams, v);
  let y = d(f);
  let w = y ? i(f.searchParams, v) : o(f.searchParams);
  if (b && w && u.origin === f.origin && b.campaignId === w.campaignId && b.adGroupId === w.adGroupId && b.keywordId === w.keywordId && (l(f.pathname) || v && y && r(f.pathname)) && (u.pathname === "/unauth-mweb/paid-web/return" || (u.pathname === "/" || v && r(u.pathname)) && !u.searchParams.has(oi))) {
    if (y) {
      if (v && c && d(c)) {
        p(c.pathname + c.search + c.hash);
      } else if (m(u)) {
        p(g(v ? "campaign_default_v4" : "campaign_default", u, false) + u.hash);
      }
    } else {
      f.searchParams.delete("lightweight_authenticated");
      p((f.pathname === "/images" ? "/images/" : f.pathname) + f.search + u.hash);
    }
  }
}
function A(e) {
  if (e.type !== "image_inline" || e.isHidden || !Array.isArray(e.data.asset_pointer_links)) {
    return;
  }
  let t = (e => {
    if (typeof e != "string" || e.length > 2048) {
      return;
    }
    let t = /^(?:file-service|sediment):\/\/([A-Za-z0-9_.#-]+)$/.exec(e)?.[1];
    let n = t?.replaceAll("#", "*") ?? e;
    if ((t || /^file[-_][A-Za-z0-9_-]+$/.test(n)) && Fi(n)) {
      return n;
    } else {
      return undefined;
    }
  })(e.data.asset_pointer_links[0]);
  if (!t) {
    return;
  }
  let n = Ui(e.data.clicked_from_title);
  return {
    fileId: t,
    alt: n ?? Ui(e.alt) ?? "",
    ...(n ? {
      title: n
    } : {})
  };
}
function I(e) {
  return typeof e == "object" && !!e && !Array.isArray(e);
}
function x(e) {
  return typeof e == "number" && Number.isSafeInteger(e) && e > 0;
}
function E(e) {
  return typeof e == "number" && Number.isSafeInteger(e) && e >= 0;
}
function L(e) {
  if (e === "APP_ENTRY_AUTH_HISTORY_AUTH_STATE_LOGGED_IN" || e === "APP_ENTRY_AUTH_HISTORY_AUTH_STATE_LOGGED_OUT") {
    return e;
  } else {
    return undefined;
  }
}
function P(e) {
  if (e === "APP_ENTRY_AUTH_HISTORY_LOGOUT_REASON_LOGOUT" || e === "APP_ENTRY_AUTH_HISTORY_LOGOUT_REASON_EXPIRED_SESSION" || e === "APP_ENTRY_AUTH_HISTORY_LOGOUT_REASON_ACCOUNT_SWITCH") {
    return e;
  } else {
    return undefined;
  }
}
function R(e) {
  if (e) {
    try {
      return function ({
        rawHistory: e,
        isLoggedOut: t,
        now: n = Date.now()
      }) {
        if (!t || !x(n)) {
          return;
        }
        let a = function (e, t) {
          if (!I(e)) {
            return {};
          }
          let {
            lastSignInAt: n,
            lastLogoutAt: a,
            authStateBeforeLogout: r,
            lastLogoutReason: i
          } = e;
          let o = {};
          if (x(n) && n <= t) {
            o.lastSignInAt = n;
          }
          if (x(a) && a <= t) {
            o.lastLogoutAt = a;
            let e = L(r);
            let t = P(i);
            if (e) {
              o.authStateBeforeLogout = e;
            }
            if (t) {
              o.lastLogoutReason = t;
            }
          }
          return o;
        }(function (e) {
          if (e !== undefined) {
            try {
              return JSON.parse(e);
            } catch {
              return;
            }
          }
        }(e), n);
        return function (e) {
          if (!I(e)) {
            return;
          }
          let {
            lastSignInAgeSeconds: t,
            lastLogoutAgeSeconds: n,
            authStateBeforeLogout: a,
            lastLogoutReason: r
          } = e;
          let i = {};
          if (E(t)) {
            i.lastSignInAgeSeconds = t;
          }
          if (E(n)) {
            i.lastLogoutAgeSeconds = n;
            let e = L(a);
            let t = P(r);
            if (e) {
              i.authStateBeforeLogout = e;
            }
            if (t) {
              i.lastLogoutReason = t;
            }
          }
          if (Object.keys(i).length) {
            return i;
          } else {
            return undefined;
          }
        }({
          lastSignInAgeSeconds: a.lastSignInAt === undefined ? undefined : Math.floor((n - a.lastSignInAt) / 1000),
          lastLogoutAgeSeconds: a.lastLogoutAt === undefined ? undefined : Math.floor((n - a.lastLogoutAt) / 1000),
          authStateBeforeLogout: a.authStateBeforeLogout,
          lastLogoutReason: a.lastLogoutReason
        });
      }({
        rawHistory: globalThis.localStorage.getItem("oai-client-auth-history") ?? undefined,
        isLoggedOut: e
      });
    } catch {
      return;
    }
  }
}
function C(e) {
  let t = e.getAll(os);
  if (t.length === 1) {
    return function (e) {
      if (typeof e == "string" && e.length > 0 && e === e.trim() && e.length <= 128) {
        return e;
      } else {
        return null;
      }
    }(t[0]);
  } else {
    return null;
  }
}
function M(e) {
  let t = e.getAll(ss);
  if (t.length !== 1) {
    return null;
  }
  let n = t[0];
  if (n.length > 0 && n === n.trim() && n.length <= 128) {
    return n;
  } else {
    return null;
  }
}
function T(e) {
  return e.origin === location.origin || (e.origin === "https://chatgpt.com" || e.origin === "https://chatgpt-staging.com") && location.protocol === "https:" && location.hostname.endsWith("." + e.hostname);
}
function D(e) {
  let t;
  let n = e.match(/((?:https?|[\w-]+-extension):\/\/[^\s()]+?):(\d+):(\d+)\)?$/);
  if (!n?.[1]) {
    return "unknown";
  }
  try {
    t = new URL(n[1]);
  } catch {
    return "unknown";
  }
  if (t.protocol.endsWith("-extension:")) {
    return "extension";
  }
  if (!T(t) && t.origin !== "https://cdn.oaistatic.com") {
    return "unknown";
  }
  let a = /^\/(?:(?:cdn|unauth-mweb)\/)?assets\/(?:[\w.-]+\/)*([\w.-]{1,128}\.m?js)$/.exec(t.pathname);
  if (a) {
    return a[1] + ":" + n[2] + ":" + n[3];
  } else {
    return "unknown";
  }
}
const j = (e, t = new URL(import.meta.url).searchParams.get("worker_version")) => {
  e = new URL(e, import.meta.url);
  if (t) {
    e.searchParams.set("worker_version", t);
  }
  return e.href;
};
const O = (e, t = O, n = t.f ||= [j("/unauth-mweb/assets/application-frame-runtime-modules-D3sKgkNp.js"), j("/unauth-mweb/assets/a-2cBJfu5m.js"), j("/unauth-mweb/assets/a-CZHVRI5D.js"), j("/unauth-mweb/assets/octane-signals-engine-BsDBLFb9.js"), j("/unauth-mweb/assets/composer-presentation-create-DrherMTb.js"), j("/unauth-mweb/assets/rolldown-runtime-DjuSH0wF.js"), j("/unauth-mweb/assets/a-BzfB_5YW.js"), j("/unauth-mweb/assets/a-CCNZVJxu.js"), j("/unauth-mweb/assets/a-D0NuCh9j.js"), j("/unauth-mweb/assets/a-CJD1jrTH.js"), j("/unauth-mweb/assets/a-BBFGqSGX.js"), j("/unauth-mweb/assets/a-PDlUUPny.js"), j("/unauth-mweb/assets/a-BWyGF7Iv.js"), j("/unauth-mweb/assets/a-CrAV2G0Y.js"), j("/unauth-mweb/assets/a-Dc8Oy-kU.js"), j("/unauth-mweb/assets/native-image-attachment-actions-CAnVDxiQ.js"), j("/unauth-mweb/assets/a-lQeTpSW_.js"), j("/unauth-mweb/assets/a-DzZbxeDr.js"), j("/unauth-mweb/assets/analytics-ces-envelope-DoJLyYdC.js"), j("/unauth-mweb/assets/analytics-ces-fetch-CAPvEXF9.js"), j("/unauth-mweb/assets/a-BxUqAyNn.js"), j("/unauth-mweb/assets/a-BT2wNuzi.js"), j("/unauth-mweb/assets/a-B63XZ9dC.js"), j("/unauth-mweb/assets/a-DPL8V-Pw.js"), j("/unauth-mweb/assets/a-DXAgZ6jZ.js"), j("/unauth-mweb/assets/a-URpYrhPz.js"), j("/unauth-mweb/assets/a-CSZNjhUz.js"), j("/unauth-mweb/assets/a-DMAVrf-g.js"), j("/unauth-mweb/assets/a-C1ZL-hlU.js"), j("/unauth-mweb/assets/a-ChW-AX-J.js"), j("/unauth-mweb/assets/a-D6WkutSi.js"), j("/unauth-mweb/assets/a-BLhfelQl.js"), j("/unauth-mweb/assets/a-BmdlVvpt.js"), j("/unauth-mweb/assets/a-DZ0T6lZj.js"), j("/unauth-mweb/assets/a-D-5ngdzQ.js"), j("/unauth-mweb/assets/a-mIm0mpJV.js"), j("/unauth-mweb/assets/octane-frame-send-DX6-6jYr.js"), j("/unauth-mweb/assets/a-Dznx4J52.js"), j("/unauth-mweb/assets/a-CLODCf0f.js"), j("/unauth-mweb/assets/a-ib_kpUOq.js"), j("/unauth-mweb/assets/a-BZXcyGvz.js"), j("/unauth-mweb/assets/a-Br2clC3y.js"), j("/unauth-mweb/assets/a-BmWf41g0.js"), j("/unauth-mweb/assets/a-jF5RbYMf.js"), j("/unauth-mweb/assets/a-DuSuHG37.js"), j("/unauth-mweb/assets/a-CPaAaCUS.js"), j("/unauth-mweb/assets/a-D61AKPvA.js"), j("/unauth-mweb/assets/a-CwFuZz11.js"), j("/unauth-mweb/assets/a-B4NtdSMS.js"), j("/unauth-mweb/assets/a-NgRDkjBQ.js"), j("/unauth-mweb/assets/a-mz_K2mgV.js"), j("/unauth-mweb/assets/a-C_jEI1Yo.js"), j("/unauth-mweb/assets/a-DQsY_QRn.js"), j("/unauth-mweb/assets/a-C5x76U72.js"), j("/unauth-mweb/assets/a-DL2MW0A8.js"), j("/unauth-mweb/assets/a-dFjeUrO-.js"), j("/unauth-mweb/assets/a-EbcMeT1U.js"), j("/unauth-mweb/assets/a-BhuEpHGn.js"), j("/unauth-mweb/assets/a-C1SLWNWv.js"), j("/unauth-mweb/assets/a-hhy-WSRA.js"), j("/unauth-mweb/assets/a-BvpilUvZ.js"), j("/unauth-mweb/assets/toast-signals-BzP5_ubF.js"), j("/unauth-mweb/assets/application-presentation-runtime-bb549WMS.js"), j("/unauth-mweb/assets/a-JKnvxmU2.js"), j("/unauth-mweb/assets/a-BR_Fp343.js"), j("/unauth-mweb/assets/analytics-B1vF5pVm.js"), j("/unauth-mweb/assets/a-ClnmwR__.js"), j("/unauth-mweb/assets/a-DGoWkFmX.js"), j("/unauth-mweb/assets/a-B9Vu-c09.js"), j("/unauth-mweb/assets/a-BX3XXeij.js"), j("/unauth-mweb/assets/a-iEC4UnyR.js"), j("/unauth-mweb/assets/a-DmXnxW_z.js"), j("/unauth-mweb/assets/a-CgbbIryE.js"), j("/unauth-mweb/assets/a-DUlhmOrX.js"), j("/unauth-mweb/assets/a-CACoaStm.js"), j("/unauth-mweb/assets/a-DHR2SDoq.js"), j("/unauth-mweb/assets/a-hrtZ9Xvp.js"), j("/unauth-mweb/assets/a-BboBeWn8.js"), j("/unauth-mweb/assets/a-D29CehiZ.js"), j("/unauth-mweb/assets/a-CYcLhFWo.js"), j("/unauth-mweb/assets/a-BIAJCpaP.js"), j("/unauth-mweb/assets/a-B1pcKxv1.js"), j("/unauth-mweb/assets/a-DMcxHMJt.js"), j("/unauth-mweb/assets/a-3Y_Dkj1e.js"), j("/unauth-mweb/assets/a-D2j98n42.js"), j("/unauth-mweb/assets/a-BlGbLOW0.js"), j("/unauth-mweb/assets/a-DPQ5V_g_.js"), j("/unauth-mweb/assets/a-D_9C2MuN.js"), j("/unauth-mweb/assets/a-D71TvS34.js"), j("/unauth-mweb/assets/a-DmIZ-LfY.js"), j("/unauth-mweb/assets/a-r8IZK5Hh.js"), j("/unauth-mweb/assets/a-CUyeW-Kg.js"), j("/unauth-mweb/assets/a-DNZNBgC4.js"), j("/unauth-mweb/assets/a-Byh3oMIB.js"), j("/unauth-mweb/assets/client-polyfills-XzX7eIvk.js"), j("/unauth-mweb/assets/a-CQxD9Esp.js"), j("/unauth-mweb/assets/a-Clu7Dk0J.js"), j("/unauth-mweb/assets/a-B1jB5A7_.js"), j("/unauth-mweb/assets/a-B-NpjE6U.js"), j("/unauth-mweb/assets/a-CkACMWtA.js"), j("/unauth-mweb/assets/a-BaeCpnEt.js"), j("/unauth-mweb/assets/client-loader-BkGmi796.js"), j("/unauth-mweb/assets/a-DZ2-al5u.js"), j("/unauth-mweb/assets/a-CNMwlzxB.js"), j("/unauth-mweb/assets/a-BPpFpyOi.js"), j("/unauth-mweb/assets/a-D7bjqlU6.js"), j("/unauth-mweb/assets/a-BXX64_2j.js"), j("/unauth-mweb/assets/a-CZ6jUU7h.js"), j("/unauth-mweb/assets/a-wMoRpFse.js"), j("/unauth-mweb/assets/conversation-prepare-client-DWKx_FBQ.js"), j("/unauth-mweb/assets/a-BX0RSTbj.js"), j("/unauth-mweb/assets/a-C6XoKAp8.js"), j("/unauth-mweb/assets/a-DmhwqS_J.js"), j("/unauth-mweb/assets/a-BdxqMmJj.js"), j("/unauth-mweb/assets/application-document-root-CFu3FQ4e.js"), j("/unauth-mweb/assets/a-Ba4JXab2.js"), j("/unauth-mweb/assets/a-BCrY7H04.js")]) => e.map(e => n[e]);
import { a as $, r as q } from "./rolldown-runtime-DjuSH0wF.js";
import { Pt as N, d as B } from "./octane-signals-engine-BsDBLFb9.js";
import { Et as z, H, P as F, t as U } from "./a-CZHVRI5D.js";
import { a as W, r as V, t as K } from "./a-Dc8Oy-kU.js";
import { c as Z, n as G, o as J, r as X, s as Q } from "./a-CJD1jrTH.js";
var Y = Symbol.for("openai.lightweight-web.application.frame-context");
var ee = e => e[Y];
var te = {
  get: ee,
  delete: e => delete e[Y]
};
var ne = e => {
  e.discarded = true;
  e.lifetime.abort();
  e.initialComposer?.dispose();
  e.attachments?.dispose();
  e.releaseDictationStart?.();
  e.dictationStart = undefined;
  e.bindDictationStart = undefined;
  e.releaseDictationStart = undefined;
  e.composerIntent = undefined;
  e.assistantFollowup = undefined;
  e.dilFollowup = undefined;
  e.translationReplay = undefined;
};
var ae = e => {
  let t = ee(e);
  if (t) {
    return t;
  }
  let n = {
    lifetime: new AbortController(),
    discarded: false,
    discard: () => {
      if (n.discard) {
        n.discard = undefined;
        ne(n);
        n.intent = undefined;
        e.defaultView?.removeEventListener("pagehide", a);
        n.disposePresentation?.();
        if (n.composer) {
          queueMicrotask(n.composer.dispose);
        }
      }
    }
  };
  e[Y] = n;
  let a = e => {
    if (!e.persisted) {
      n.discard?.();
    }
  };
  e.defaultView?.addEventListener("pagehide", a);
  return n;
};
var re = (e, t) => {
  let n = ae(e.ownerDocument ?? e);
  if (!n.discarded) {
    if (n.composer) {
      n.composer.patch(t, {
        flushDOM: false
      });
    } else {
      n.composerIntent = {
        ...n.composerIntent,
        ...t
      };
    }
  }
};
var ie = (e, t) => {
  let n = ae(e.ownerDocument ?? e);
  if (n.discarded) {
    return;
  }
  let a = Object.freeze({
    ...t
  });
  re(e, {
    pendingSubmit: a
  });
  return () => {
    if (!n.discarded) {
      if ((n.composer ? n.composer.scope.get(n.composer.pendingSubmit$) : n.composerIntent?.pendingSubmit) === a) {
        re(e, {
          pendingSubmit: null
        });
      }
    }
  };
};
var oe = e => {
  let t = ee(e.ownerDocument ?? e);
  if (t?.discarded) {
    return undefined;
  } else {
    return t?.composer;
  }
};
var se = (e, {
  phase: t,
  ...n
}) => e.commit(() => {
  if (t) {
    e.presentation.setPhase(t);
  }
  e.view.patch(n);
});
var le = (e, t) => {
  let n = e.ownerDocument ?? e;
  let a = ee(n)?.frame;
  if (!a) {
    let e = n.querySelector?.("body > script[id=\"__OCTANE_APPLICATION_FRAME__\"][type=\"application/json\"]")?.textContent;
    if (!e || e.trim() === "null") {
      return false;
    }
  }
  let r = ae(n);
  if (r.discarded) {
    return true;
  }
  r.intent = {
    ...r.intent,
    ...t
  };
  if (a) {
    let e = a.view.getSnapshot();
    let n = Object.entries(t);
    if (n.length > 0 && n.every(([t, n]) => (t === "documentScrollStart" || t === "documentScrollHeight") && e[t] === n)) {
      return true;
    }
    se(a, t);
  }
  return true;
};
var de = e => ee(e.ownerDocument ?? e)?.frame;
var ue = (e, t) => {
  let n = de(e);
  let a = n?.view.getSnapshot().conversationSurface;
  let r = a ?? n?.initial.conversationSurface;
  return !!n && !!r && !(n.view.adopted && a && typeof t.id == "string" && t.id === a.id && Object.keys(t).every(e => e === "id") || n.commit(() => n.view.patch({
    conversationSurface: {
      ...r,
      ...("id" in t && t.id !== r.id ? {
        conversationManagement: undefined
      } : {}),
      ...t
    }
  })), 0);
};
var ce = e => {
  let t = de(e);
  return !!t?.refs.main?.current?.isConnected && !!t.refs.layout?.current?.isConnected;
};
var me = e => {
  let t = ee(e);
  if (t && !t.discarded) {
    ne(t);
    t.composer?.retire();
  }
};
var pe = () => Reflect.get(document, Symbol.for("openai.lightweight-web.browser-document-identity"));
var ge = () => {
  try {
    return window.localStorage.getItem("oai/session-change-revision.v1");
  } catch {
    return;
  }
};
var he = {
  revision: undefined
};
var fe = () => {
  let e = ge();
  let t = ve();
  return t === undefined || e === undefined || e === t;
};
var ve = () => (() => {
  if (typeof document === "undefined") {
    return he;
  }
  let e = Symbol.for("openai.lightweight-web.session.change-revision");
  let t = Reflect.get(document, e);
  if (t) {
    return t;
  }
  let n = {
    revision: ge()
  };
  Reflect.set(document, e, n);
  return n;
})().revision;
var be = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
var ye = e => typeof e == "string" && be.test(e);
var we = e => {
  let t = null;
  for (let n of (e ?? "").split(";")) {
    let e = n.indexOf("=");
    if (e < 0) {
      if (n.trim() === "oai-client-session-epoch") {
        return;
      }
      continue;
    }
    if (n.slice(0, e).trim() !== "oai-client-session-epoch") {
      continue;
    }
    let a = n.slice(e + 1).trim();
    if (t !== null || !ye(a)) {
      return;
    }
    t = a;
  }
  return t;
};
var ke = e => {
  if (typeof e != "object" || !e || Array.isArray(e)) {
    return false;
  }
  let t = e;
  return t.mode === "anonymous" && (t.sessionEpoch === null || ye(t.sessionEpoch));
};
var _e = e => {
  if (e && !(e.length > 256)) {
    try {
      let t = JSON.parse(e);
      if (ke(t)) {
        return Ie(t);
      }
    } catch {}
  }
};
var Se = () => {
  try {
    return _e(document.documentElement.getAttribute("data-conversation-retry-owner"));
  } catch {
    return;
  }
};
var Ae = e => {
  try {
    let t = Se();
    return ke(e) && t?.mode === e.mode && t.sessionEpoch === e.sessionEpoch && fe() && we(document.cookie) === e.sessionEpoch;
  } catch {
    return false;
  }
};
var Ie = e => ({
  ...e
});
var xe = Symbol.for("openai.lightweight-web.composer.signal-owner");
var Ee = Symbol.for("openai.lightweight-web.composer.native-write-revision");
var Le = () => Reflect.get(document, xe);
var Pe = () => {
  let e = Le();
  Reflect.deleteProperty(document, Ee);
  if (e) {
    try {
      e.dispose();
    } finally {
      Reflect.deleteProperty(document, xe);
    }
  }
};
var Re = () => {
  let e = e => {
    if (!e.persisted) {
      Pe();
    }
  };
  window.addEventListener("pagehide", e);
  return () => window.removeEventListener("pagehide", e);
};
var Ce = () => {
  let e = Le();
  if (!e) {
    throw Error("Initialize document signals before using the composer draft.");
  }
  return e;
};
var Me = {
  getSnapshot: () => Ce().getSnapshot(),
  replace: e => Ce().replace(e),
  subscribe: e => Ce().subscribe(e)
};
var Te = e => {
  let t = Le();
  if (!t || t.lastGuestEditRevision === undefined) {
    return false;
  }
  let n = t.getSnapshot();
  return t.lastGuestEditRevision === n.revision && e === n.value;
};
var De = () => Le()?.getSnapshot().revision ?? Reflect.get(document, Ee) ?? 0;
var je = e => Ce().bindControl(e);
var Oe = e => Le()?.releaseControl(e);
var $e = e => Ce().readControl(e);
var qe = () => Le()?.flushPendingDraft?.() ?? true;
N(1);
var Ne;
var Be;
var ze = z("g:7dd8b5ce", "");
var He = z("g:a8f9463a", {
  status: "idle",
  intent: "draft",
  limitReached: false
});
var Fe = z("g:e3f6fcf1", false);
var Ue = () => {
  if (Le()) {
    return false;
  }
  let e = B({
    scopeKey: "composer-draft-receipts"
  });
  let t = new Map();
  let n = new Set();
  let a = new Set();
  let r = document.querySelector("[data-mobile-composer-prompt]");
  let i = De();
  if (r && i > 0) {
    ze.set(r.value);
  }
  let o;
  let s = e.signal$("revision", i + (r ? H(r)?.snapshot.editRevision ?? 0 : 0));
  let l = e.signal$("source", ze);
  let d = e.derived$("snapshot", () => Object.freeze({
    value: l.get().get(),
    revision: e.get(s)
  }));
  let u = s.get();
  let c = false;
  let m = () => {
    if (o) {
      o.pending = false;
      o.callbacks.cancel();
    }
  };
  let p = () => {
    if (!o?.pending || c) {
      return true;
    }
    let e = o;
    c = true;
    try {
      if (s.get() < u) {
        s.set(u);
      }
      return !!e.callbacks.flush() && (o === e && (e.pending = false), true);
    } finally {
      c = false;
    }
  };
  return (e => !Le() && (Reflect.set(document, xe, e), true))({
    attachProjection: e => {
      p();
      m();
      let t = {
        callbacks: e,
        pending: false
      };
      o = t;
      return {
        markDirty: () => {
          if (o === t) {
            t.pending = true;
            u = Math.max(u, s.get()) + 1;
          }
        },
        isPending: () => o === t && t.pending,
        flush: () => o !== t || p(),
        dispose: () => {
          if (o === t) {
            m();
            o = undefined;
          }
        }
      };
    },
    flushPendingDraft: p,
    hasPendingDraft: () => o?.pending === true,
    dispose: () => {
      p();
      for (let e of a) {
        e();
      }
      a.clear();
      for (let e of t.values()) {
        e.dispose?.();
      }
      t.clear();
      for (let e of n) {
        e();
      }
      n.clear();
      e.dispose();
    },
    onRetire: e => {
      a.add(e);
      return () => a.delete(e);
    },
    adoptInitialSource: t => {
      if (l.get() === ze) {
        p();
        e.batch(() => {
          t.set(ze.get());
          l.set(t);
        });
      }
    },
    bindSource: t => {
      if (l.get() !== t) {
        p();
        m();
        e.batch(() => {
          l.set(t);
          s.set(s.get() + 1);
        });
      }
    },
    adoptControl: (e, n) => {
      t.get(e)?.dispose?.();
      t.delete(e);
      let a = {
        bind: n,
        dispose: n()
      };
      t.set(e, a);
      return () => {
        if (t.get(e) === a) {
          t.delete(e);
          a.dispose?.();
        }
      };
    },
    bindControl: e => {
      let n = t.get(e);
      if (!n?.dispose) {
        if (n?.bind) {
          n.dispose = n.bind();
        } else {
          let n = F(e, "value", l.get());
          t.set(e, {
            dispose: n,
            control: n
          });
        }
      }
    },
    getControlLease: e => t.get(e)?.control,
    releaseControl: e => {
      let n = t.get(e);
      n?.dispose?.();
      if (n?.bind) {
        n.dispose = undefined;
      } else {
        t.delete(e);
      }
    },
    readControl: e => H(e)?.snapshot ?? null,
    getSnapshot: () => {
      let t = e.get(d);
      if (o?.pending && u > t.revision) {
        return {
          value: t.value,
          revision: u
        };
      } else {
        return t;
      }
    },
    replace: t => {
      if (!c) {
        m();
      }
      e.batch(() => {
        l.get().set(t.value);
        e.set(s, t.revision);
      });
    },
    subscribe: e => {
      let t = s.subscribe(e);
      n.add(t);
      return () => {
        n.delete(t);
        t();
      };
    }
  });
};
var We = "web-mobile-conversation-state-change";
var Ve = new Set();
var Ke = false;
var Ze = false;
var Ge = () => document.querySelector("input[name=\"conversationState\"]");
var Je = (e, t) => Object.freeze({
  revision: t,
  ...(e === undefined ? {} : {
    serialized: e
  })
});
var Xe = () => {
  for (let e of Array.from(Ve)) {
    if (Ve.has(e)) {
      try {
        e();
      } catch (e) {
        queueMicrotask(() => {
          throw e;
        });
      }
    }
  }
};
var Qe = e => Ne ? (Ne.serialized === e || (Ne = Je(e, Ne.revision + 1), Xe()), Ne) : Ne = Je(e, 0);
var Ye = () => Qe(typeof document === "undefined" ? undefined : Ge()?.value);
var et = () => {
  if (!Ke && typeof document !== "undefined") {
    document.addEventListener(We, () => {
      if (!Ze) {
        Ye();
      }
    });
    Ke = true;
  }
};
var tt = {
  getSnapshot: () => {
    et();
    return Ye();
  },
  subscribe: e => {
    et();
    Ye();
    Ve.add(e);
    return () => Ve.delete(e);
  }
};
var nt = () => tt.getSnapshot().serialized;
var at = e => {
  if (typeof document === "undefined") {
    return false;
  }
  et();
  let t = Ge();
  return !!t && (Qe(t.value), t.value = e, t.setAttribute("value", e), Ne?.serialized !== e && (Ne = Je(e, (Ne?.revision ?? 0) + 1), Xe()), (() => {
    Ze = true;
    try {
      document.dispatchEvent(new Event(We));
    } finally {
      Ze = false;
    }
  })(), true);
};
var rt = e => {
  let t = nt();
  return t !== undefined && at(e(t));
};
var it = e => {
  if (typeof e != "object" || !e || !("sharedSource" in e) || !e.sharedSource || !("sharedPolicy" in e)) {
    return;
  }
  let t = e.sharedPolicy;
  if (typeof t == "object" && t && "canContinue" in t && t.canContinue === false && "notice" in t && (t.notice === "read_only" || t.notice === "slack")) {
    return {
      canContinue: false,
      notice: t.notice
    };
  } else {
    return undefined;
  }
};
var ot = e => {
  if (!e || e.length > 8192 || st(e)) {
    return false;
  }
  try {
    let t = new URL(e);
    return t.protocol === "http:" || t.protocol === "https:" || t.protocol === "mailto:" || (t.protocol === "tel:" || t.protocol === "sms:") && t.searchParams.getAll("oai_link_source").includes("model_response_hotline");
  } catch {
    return false;
  }
};
var st = e => {
  for (let t = 0; t < e.length; t += 1) {
    let n = e.charCodeAt(t);
    if (n <= 31 || n === 127) {
      return true;
    }
  }
  return false;
};
var lt = e => typeof e == "object" && !!e && !Array.isArray(e);
var dt = e => typeof e == "object" && !!e;
var ut = e => {
  try {
    let t = JSON.parse(e);
    if (dt(t)) {
      return t;
    } else {
      return undefined;
    }
  } catch {
    return;
  }
};
var ct = e => typeof e?.backendConversationId == "string" && (e => e === "health" || e === "finance")(e.composerDisclosure) ? {
  conversationId: e.backendConversationId,
  kind: e.composerDisclosure
} : undefined;
var mt = ({
  startVoiceHref: e,
  startVoiceLabel: t
}) => e != null && t != null ? {
  href: e,
  label: t
} : undefined;
var pt = e => ({
  action: e.action,
  android: e.android,
  addAttachmentActionsLabel: e.addAttachmentActionsLabel,
  addFilesLabel: e.addFilesLabel,
  addFilesMode: e.addFilesMode,
  attachmentPickerMode: e.attachmentPickerMode,
  addPhotosLabel: e.addPhotosLabel,
  authDialogId: e.authDialogId ?? "mobile-auth-dialog",
  cameraLabel: e.cameraLabel,
  defaultHome: e.defaultHome,
  emptyComposerHelpEnabled: e.emptyComposerHelpEnabled,
  emptyComposerHelpDelayMs: e.emptyComposerHelpDelayMs,
  defaultValue: e.composerDefaultValue,
  desktopActions: e.desktopComposerActions,
  filesLabel: e.filesLabel,
  fileDragTitle: e.fileDragTitle,
  hidden: e.promptLanding != null,
  homepageRetry: e.homepageRetry,
  imageHintAuthGate: e.imageHintAuthGate,
  initialAutoSend: e.initialAutoSend,
  isLanding: !e.isConversation,
  imagesLanding: e.imagesLanding,
  landingLayout: e.isConversation || e.staticLanding != null ? "conversation" : e.homepageMaxxingLanding == null ? e.imagesLanding || e.imageDiscoveryLanding != null || e.shoppingHome != null ? "images" : "standard" : "homepage",
  photosLabel: e.photosLabel,
  photosAndFilesLabel: e.photosAndFilesLabel,
  promptLabel: e.promptLabel,
  promptPlaceholder: e.promptPlaceholder,
  sharedReadOnlyLabels: e.sharedReadOnlyLabels,
  sendLabel: e.sendLabel,
  serializedConversationState: e.serializedConversationState,
  sessionId: e.sessionId,
  searchImageShare: e.searchImageShare,
  shellKind: e.shellKind,
  startDictationLabel: e.startDictationLabel,
  expandedComposerLabel: e.expandedComposerLabel,
  startVoiceHref: e.startVoiceHref,
  startVoiceLabel: e.startVoiceLabel,
  stopLabel: e.stopLabel,
  submissionStatusLabels: e.submissionStatusLabels
});
var gt = q({
  createUuid: () => ht,
  isUuidV4: () => ft
});
var ht = () => {
  let e = crypto;
  if (e.randomUUID) {
    return e.randomUUID();
  }
  let t = e.getRandomValues(new Uint8Array(30));
  let n = 0;
  return "00000000-0000-4000-8000-000000000000".replace(/0/g, () => (t[n++] & 15).toString(16));
};
var ft = e => typeof e == "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(e);
var vt = ["q", "m"];
var bt = [...vt, "disable_auto_send"];
var yt = [...vt, "query", "prompt"];
var wt = (e, t) => {
  for (let n of t) {
    let t = e.get(n);
    if (t?.trim()) {
      return t;
    }
  }
};
var kt = e => wt(e, yt);
var _t = (e, t) => {
  let n = new URLSearchParams(e);
  let a = new URLSearchParams(t.replace(/^#/, ""));
  for (let e of bt) {
    if (a.has(e)) {
      n.delete(e);
      for (let t of a.getAll(e)) {
        n.append(e, t);
      }
    }
  }
  return n;
};
var St = (e, {
  suppressed: t = false
} = {}) => {
  if (!t && !e.has("disable_auto_send")) {
    return wt(e, e.has("q") || e.has("m") ? vt : ["query"]);
  }
};
var At = (e, t = []) => {
  if (!e || e === "#" || e === "#new-chat") {
    return true;
  }
  let n = new URLSearchParams(e.slice(1)).keys().next().value;
  if (n === "q" || n === "m" || n === "disable_auto_send") {
    return true;
  }
  try {
    let n = decodeURIComponent(e.slice(1));
    return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(n) || document.getElementById(n) !== null || t.some(e => e.id === n);
  } catch {
    return false;
  }
};
var It = Symbol.for("openai.lightweight-web.composer.pending-navigation");
var xt = () => {
  Reflect.deleteProperty(document, It);
  try {
    window.sessionStorage.removeItem("oai/apps/lightweight-web/composerDraft/pendingNavigation/v1");
  } catch {}
  try {
    window.sessionStorage.removeItem("oai/apps/web-mobile/composerDraft/pendingNavigation/v1");
  } catch {}
};
var Et = e => typeof e == "function";
var Lt = e => e ? e.defaultView?.__webMobilePreHydrationState : typeof window === "undefined" ? undefined : window.__webMobilePreHydrationState;
var Pt = (e, {
  flush: t = "sync",
  ownerDocument: n
} = {}) => ({
  delete: a => Lt(n)?.delete(e, a, t === "sync"),
  getSnapshot: t => Lt(n)?.getSnapshot(e, t),
  merge: (a, r) => Lt(n)?.merge(e, a, r, t === "sync"),
  replace: (a, r) => Lt(n)?.replace(e, a, r, t === "sync"),
  subscribe: (t, a) => Lt(n)?.subscribe(e, t, a) ?? (() => {})
});
var Rt = ({
  flush: e,
  initialValue: t,
  key: n,
  namespace: a,
  ownerDocument: r
}) => {
  let i = Pt(a, {
    flush: e,
    ownerDocument: r
  });
  let o = () => {
    let e = i.getSnapshot(n);
    if (e === undefined) {
      return t;
    } else {
      return e;
    }
  };
  o.adopt = e => {
    let o = Lt(r);
    return !!o?.adopt && (i.getSnapshot(n) === undefined && i.replace(n, t), o.adopt(a, n, e));
  };
  o.clear = () => i.delete(n);
  o.set = e => i.replace(n, Et(e) ? e(o()) : e);
  o.subscribe = e => i.subscribe(n, e);
  if (Lt(r) && i.getSnapshot(n) === undefined) {
    i.replace(n, t);
  }
  return o;
};
var Ct = (e, t, n) => Rt({
  initialValue: t,
  key: e,
  namespace: "dil",
  ...n
});
var Mt = (e, {
  removeWhen: t,
  serialize: n,
  storageEnabled: a,
  storageKey: r
}, i = false) => {
  if (a?.() !== false) {
    try {
      let a = typeof r == "function" ? r() : r;
      if (t(e)) {
        window.localStorage.removeItem(a);
        return;
      }
      let o = n(e);
      if (i || window.localStorage.getItem(a) !== o) {
        window.localStorage.setItem(a, o);
      }
    } catch {}
  }
};
var Tt = "oai/apps/lightweight-web/composerDraft/owner.v2";
var Dt = Symbol.for("openai.lightweight-web.composer.storage-owner-unavailable");
var jt = "oai/apps/lightweight-web/composerDraft/v1";
var Ot = Symbol.for("openai.lightweight-web.composer.storage");
var $t = Symbol.for("openai.lightweight-web.composer.storage-identity");
var qt = Symbol.for("openai.lightweight-web.composer.storage-invalidation");
var Nt = (e, t, n) => {
  let a = e.getItem(t);
  if (a != null) {
    try {
      e.removeItem(n);
    } catch {}
    return a;
  }
  let r = e.getItem(n);
  if (r == null) {
    return null;
  }
  try {
    e.setItem(t, r);
    e.removeItem(n);
  } catch {}
  return r;
};
var Bt = () => {
  try {
    let e = Se();
    let t = JSON.stringify([e?.mode ?? "unknown", e?.sessionEpoch ?? null, ge() ?? null]);
    if (Reflect.get(document, Ot) === jt) {
      if (Reflect.get(document, $t) !== t) {
        window.localStorage.setItem(Tt, t);
        Reflect.set(document, $t, t);
      }
      return jt;
    }
    let n = window.localStorage.getItem(Tt);
    if (n !== t && n !== null) {
      window.localStorage.removeItem(jt);
      window.localStorage.removeItem("oai/apps/web-mobile/composerDraft/v1");
      window.localStorage.removeItem("oai/apps/lightweight-web/composerRichDraft/v1");
    }
    window.localStorage.setItem(Tt, t);
    if (Nt(window.localStorage, jt, "oai/apps/web-mobile/composerDraft/v1") != null && window.localStorage.getItem(jt) == null) {
      return "oai/apps/web-mobile/composerDraft/v1";
    }
    Reflect.set(document, Ot, jt);
    Reflect.set(document, $t, t);
  } catch {
    Reflect.set(document, Dt, true);
    return jt;
  }
  return jt;
};
var zt = {
  removeWhen: e => e.length === 0 || e.length > 131072,
  serialize: e => e,
  storageEnabled: () => {
    Bt();
    return Reflect.get(document, Dt) !== true;
  },
  storageKey: Bt
};
var Ht = ((e, {
  initialValue: t,
  parse: n,
  removeWhen: a,
  serialize: r,
  storageEnabled: i,
  storageKey: o,
  source: s,
  ...l
}) => {
  let d = s ? Object.assign(() => s.getSnapshot(), {
    set: s.replace,
    subscribe: s.subscribe,
    adopt: () => false
  }) : Rt({
    initialValue: Object.freeze({
      value: t,
      revision: 0
    }),
    key: e,
    namespace: "local-storage",
    ...l
  });
  let u = () => typeof o == "function" ? o() : o;
  let c = () => {
    if (i?.() !== false) {
      try {
        let e = window.localStorage.getItem(u());
        if (e == null) {
          return undefined;
        } else {
          return n(e);
        }
      } catch {
        return;
      }
    }
  };
  let m = {
    removeWhen: a,
    serialize: r,
    storageEnabled: i,
    storageKey: o
  };
  let p = (e, t = false) => Mt(e, m, t);
  let g = (e, t = true) => {
    let n = d();
    let a = Et(e) ? e(n.value) : e;
    let r = Object.freeze({
      value: a,
      revision: n.revision + 1
    });
    d.set(r);
    if (t && d().revision === r.revision) {
      p(a, s !== undefined || !Object.is(n.value, a));
    }
    return r.revision;
  };
  let h = () => d().value;
  h.adopt = d.adopt;
  h.clear = () => g(t);
  h.getSnapshot = d;
  h.persist = p;
  h.readStored = c;
  h.restore = (e, n = () => true) => {
    let a = d();
    if (!Object.is(a.value, t)) {
      if (s && a.revision === 0) {
        p(a.value);
      }
      return a.value;
    }
    let r = n(e) ? c() : undefined;
    let i = r === undefined ? e : r;
    g(i);
    return i;
  };
  h.save = () => {
    let e;
    let {
      value: n,
      revision: a
    } = d();
    let o = r(n);
    let s = u();
    let l = false;
    p(n);
    return {
      clear: () => d().revision === a && (e = g(t, false), d().revision === e),
      commit: () => {
        if (d().revision !== e) {
          return false;
        }
        l = true;
        if (i?.() === false) {
          return true;
        }
        try {
          return window.localStorage.getItem(s) === o && (window.localStorage.removeItem(s), true);
        } catch {
          return false;
        }
      },
      restore: () => {
        if (l || d().revision !== e) {
          return false;
        }
        let t = g(n);
        return d().revision === t;
      },
      serializedValue: o,
      storageKey: s,
      value: n
    };
  };
  h.set = g;
  h.subscribe = d.subscribe;
  return h;
})("composer-draft", {
  ...zt,
  flush: "sync",
  initialValue: "",
  parse: e => e.length <= 131072 ? e : undefined,
  source: Me
});
var Ft = Symbol.for("openai.lightweight-web.composer.native-draft-persistence");
var Ut = (e = Le()) => e ? Reflect.get(e, Ft) : undefined;
var Wt = () => {
  let e = Le();
  return e?.documentOnlyPrefillRevision !== undefined && !!qe() && Le() === e && e.getSnapshot().revision === e.documentOnlyPrefillRevision && !(Ht.set("", false), delete e.documentOnlyPrefillRevision, 0);
};
var Vt = (e, t, n, a) => {
  qe();
  Ut()?.cancel();
  let r = Ht.save();
  return {
    ...r,
    restore: () => !!r.restore() && (r.value.length === 0 && a && Ht.set(a), true),
    ...(n ? {
      operationId: n
    } : {}),
    submittedPrompt: e,
    userMessageCount: t
  };
};
var Kt = "oai/apps/noAuthPromptPendingDraft";
var Zt = 600000;
var Gt = e => typeof e == "object" && !!e;
var Jt = e => {
  if (!qe()) {
    return e;
  }
  let t;
  let {
    value: n,
    revision: a
  } = Ht.getSnapshot();
  if (Le()?.documentOnlyPrefillRevision === a || n.length === 0 && !Te(n) || n.length > 131072) {
    return e;
  }
  try {
    t = ht();
    for (let e = window.localStorage.length - 1; e >= 0; e--) {
      let t = window.localStorage.key(e);
      if (t != null && t.startsWith(`${Kt}/`)) {
        try {
          let e = JSON.parse(window.localStorage.getItem(t) ?? "null");
          if (!Gt(e) || e.owner === undefined && (typeof e.createdAtMs != "number" || Date.now() - e.createdAtMs > Zt)) {
            window.localStorage.removeItem(t);
          }
        } catch {}
      }
    }
    window.localStorage.setItem(`${Kt}/${t}`, JSON.stringify({
      id: t,
      revision: 0,
      createdAtMs: Date.now(),
      content: n
    }));
  } catch {
    return e;
  }
  let r = new URL(e, window.location.origin);
  r.searchParams.set("prompt_carryover", t);
  return `${r.pathname}${r.search}${r.hash}`;
};
var Xt = {
  landing: "data-landing",
  optimistic: "data-mobile-submit-optimistic",
  submitting: "data-submitting"
};
var Qt = (e, t, n) => {
  if (e) {
    if (t === "landing" || t === "optimistic" || t === "submitting") {
      e.toggleAttribute(Xt[t], n);
    }
    re(e, {
      [t]: n
    });
  }
};
var Yt = e => {
  let t;
  let n;
  return {
    schedule: () => {
      if (t === undefined && n === undefined) {
        t = requestAnimationFrame(() => {
          t = requestAnimationFrame(() => {
            t = undefined;
            n = window.setTimeout(() => {
              n = undefined;
              e();
            }, 0);
          });
        });
      }
    },
    cancel: () => {
      if (t !== undefined) {
        cancelAnimationFrame(t);
      }
      if (n !== undefined) {
        window.clearTimeout(n);
      }
      t = undefined;
      n = undefined;
    }
  };
};
var en = q({
  loadPresentationStyles: () => nn
});
var tn = /^\/unauth-mweb\/assets\/stylex-remaining-(?:(?:modern|legacy)-)?[A-Za-z0-9_-]{8}\.css$/u;
var nn = async (e = document) => {
  let t = new Set();
  await Promise.all((e => [...e.head.querySelectorAll("link[rel=\"stylesheet\"], link[as=\"style\"]")].filter(t => {
    let n = new URL(t.href, e.baseURI).pathname;
    return tn.test(n);
  }))(e).map(n => {
    let a = new URL(n.href, e.baseURI);
    let r = `${a.origin}${a.pathname}`;
    if (!t.has(r)) {
      t.add(r);
      return W(n, e);
    }
  }));
};
var an = Symbol.for("openai.lightweight-web.early-auth-intent");
var rn = () => {
  let e = Reflect.get(document, an);
  if (!e) {
    e = {};
    Reflect.set(document, an, e);
  }
  return e;
};
var on = e => rn().isBlocked?.() === true || rn().handoffPending?.() === true || rn().queuedGooglePending?.(e) === true;
var sn = e => {
  rn().handoffPending = e;
};
var ln = () => rn().required === true || rn().presentation?.().pending === true;
var dn = e => {
  rn().presentation = e;
};
var un = {};
var cn = function () {
  function e(e) {
    var n;
    var a;
    var r;
    if (e != null) {
      n = e.disableCache === true;
      a = e.disableMix === true;
      r = e.transform;
    }
    return function () {
      var e = [];
      var i = "";
      var o = null;
      var s = "";
      var l = n ? null : t;
      var d = Array(arguments.length);
      for (var u = 0; u < arguments.length; u++) {
        d[u] = arguments[u];
      }
      while (d.length > 0) {
        var c = d.pop();
        if (c != null && c !== false) {
          if (Array.isArray(c)) {
            for (var m = 0; m < c.length; m++) {
              d.push(c[m]);
            }
          } else {
            var p = r == null ? c : r(c);
            if (p.$$css != null) {
              var g = "";
              if (l != null && l.has(p)) {
                var h = l.get(p);
                if (h != null) {
                  g = h[0];
                  s = h[2];
                  e.push.apply(e, h[1]);
                  l = h[3];
                }
              } else {
                var f = [];
                for (var v in p) {
                  var b = p[v];
                  if (v === "$$css") {
                    var y = p[v];
                    if (y !== true) {
                      s = s ? y + "; " + s : y;
                    }
                  } else if (typeof b == "string" || b === null) {
                    if (!e.includes(v)) {
                      e.push(v);
                      if (l != null) {
                        f.push(v);
                      }
                      if (typeof b == "string") {
                        g += g ? " " + b : b;
                      }
                    }
                  } else {
                    console.error(`styleq: ${v} typeof ${String(b)} is not "string" or "null".`);
                  }
                }
                if (l != null) {
                  var w = new WeakMap();
                  l.set(p, [g, f, s, w]);
                  l = w;
                }
              }
              if (g) {
                i = i ? g + " " + i : g;
              }
            } else if (a) {
              o ??= {};
              o = Object.assign({}, p, o);
            } else {
              var k = null;
              for (var _ in p) {
                var S = p[_];
                if (S !== undefined) {
                  if (!e.includes(_)) {
                    if (S != null) {
                      o ??= {};
                      k ??= {};
                      k[_] = S;
                    }
                    e.push(_);
                    l = null;
                  }
                }
              }
              if (k != null) {
                o = Object.assign(k, o);
              }
            }
          }
        }
      }
      return [i, o, s];
    };
  }
  if (Be) {
    return un;
  }
  Be = 1;
  Object.defineProperty(un, "__esModule", {
    value: true
  });
  un.styleq = undefined;
  var t = new WeakMap();
  (un.styleq = e()).factory = e;
  return un;
}();
Object.freeze({});
var mn;
var pn;
var gn;
var hn;
var fn;
var vn;
var bn;
var yn;
var wn;
var kn;
var _n;
var Sn;
var An;
var In;
var xn;
var En;
var Ln;
var Pn;
var Rn;
var Cn = e => {
  let t = document.documentElement.getAttribute("data-conversation-state-settled");
  if (t !== null) {
    return t === "complete";
  }
  if (document.readyState !== "complete" || document.documentElement.hasAttribute("data-conversation-stream-active") || document.querySelector("[data-message-streaming], [data-conversation-stream-anchor]") != null) {
    return false;
  }
  let n = e.elements.namedItem("conversationState");
  if (!(n instanceof HTMLInputElement)) {
    return false;
  }
  try {
    let e = JSON.parse(n.value);
    return typeof e.backendConversationId == "string" && Array.isArray(e.messages) && (e.messages.some(({
      role: e
    }) => e === "user") && e.messages.some(({
      role: e
    }) => e === "assistant") || typeof e.parentMessageId == "string" && typeof e.userMessageCount == "number" && e.userMessageCount > 0 && document.querySelector("[data-conversation-transcript] [data-message-role=\"assistant\"]:not([data-message-streaming]):not([data-conversation-recovery])") != null);
  } catch {
    return false;
  }
};
var Mn = e => `/unauth-mweb${e}`;
var Tn = new WeakMap();
var Dn = e => e?.match(/\S+/g) ?? [];
var jn = (e, t) => {
  if (!e || !t) {
    return e ?? undefined;
  }
  let n = document.createElement("div").style;
  n.cssText = t;
  let a = [...n];
  n.cssText = e;
  for (let e of a) {
    n.removeProperty(e);
  }
  return n.cssText || undefined;
};
var On = (e, t, n) => {
  if (e.getAttribute(t) !== n) {
    if (n === null) {
      e.removeAttribute(t);
    } else {
      e.setAttribute(t, n);
    }
  }
};
var $n = (e, t, n) => On(e, t, n || null);
var qn = (e, t) => {
  Tn.delete(e);
  $n(e, "class", t.class);
  $n(e, "style", t.style);
};
var Nn = (e, n, a, r = false) => {
  let i = t(n);
  let o = Tn.get(e);
  if (o) {
    ((e, t) => {
      let n = new Set(Dn(e.getAttribute("class")));
      let a = e.getAttribute("style");
      let r = a ?? undefined;
      for (let e of t.managed.values()) {
        for (let a of Dn(e.class)) {
          if (!t.baselineClassNames.has(a)) {
            n.delete(a);
          }
        }
        r = jn(r, e.style);
      }
      t.baselineClassNames = n;
      t.baselineStyle = r;
      if (r || a === null) {
        t.baselineStylePresent = a !== null;
      }
    })(e, o);
  }
  let s = o ?? ((e, t) => {
    let n = e.getAttribute("style");
    return {
      baselineClassNames: new Set(Dn(e.getAttribute("class"))),
      baselineStyle: jn(n, t.style),
      baselineStylePresent: n !== null,
      managed: new Map()
    };
  })(e, i);
  Tn.set(e, s);
  let l = JSON.stringify(i);
  if (r || !a && !s.managed.has(l)) {
    for (let e of Dn(i.class)) {
      s.baselineClassNames.delete(e);
    }
  }
  if (a) {
    s.managed.set(l, i);
  } else {
    s.baselineStyle = jn(s.baselineStyle, i.style);
    s.managed.delete(l);
  }
  ((e, t) => {
    let n = new Set(t.baselineClassNames);
    let a = t.baselineStyle ? [t.baselineStyle] : [];
    for (let e of t.managed.values()) {
      for (let t of Dn(e.class)) {
        n.add(t);
      }
      if (e.style) {
        a.push(e.style);
      }
    }
    $n(e, "class", [...n].join(" "));
    let r = a.join(";");
    On(e, "style", r || t.baselineStylePresent ? r : null);
  })(e, s);
  return Dn(i.class);
};
var Bn = (e, t) => Nn(e, t, true);
var zn = (e, t) => Nn(e, t, false);
var Hn = (e, t, n) => Nn(e, t, n, true);
var Fn = e => e.status === "error";
var Un = (e, t) => e && t.some(Fn);
var Wn = (e, t, n, a, r) => {
  if (!e.hasAttribute("data-landing")) {
    return false;
  }
  let i = n.filter(e => Fn(e) && (!a || a.includes(e.id)));
  if (!i.length) {
    return false;
  }
  if (r) {
    t.clear();
    for (let e of i) {
      r(e.id);
    }
  } else {
    t.show({
      visible: false
    });
  }
  return true;
};
var Vn = {
  nativeInput: {
    kSiTet: "x119va0p x1ec2aru",
    $$css: true
  },
  loading: {
    kkrTdU: "xky4qsq",
    kSiTet: "x1hc1fzr",
    $$css: true
  }
};
var Kn = {
  k1xSpc: "xwz0xwf",
  kumcoG: "xqketvx",
  $$css: true
};
var Zn = {
  kuDDbn: "",
  kE3dHu: "",
  kP0aTx: "",
  kpe85a: "",
  $$css: true
};
var Gn = {
  kE3dHu: "",
  kpe85a: "",
  $$css: true
};
var Jn = {
  kE3dHu: "",
  kpe85a: "",
  $$css: true
};
var Xn = {
  root: {
    kGNEyG: "x6s0dn4",
    kaIpWk: "xgwjoxm",
    krdFHd: null,
    kfmiAY: null,
    kVL7Gh: null,
    kT0f0o: null,
    kIxVMA: null,
    ksF3WI: null,
    kqGeR4: null,
    kYm2EN: null,
    ksu8eU: "x1y0btm7",
    kJRH4f: null,
    kVhnKS: null,
    k4WBpm: null,
    k8ry5P: null,
    kSWEuD: null,
    kDUl1X: null,
    kPef9Z: null,
    kfdmCh: null,
    kMzoRj: "x16hnadc",
    kjGldf: null,
    k2ei4v: null,
    kZ1KPB: null,
    ke9TFa: null,
    kWqL5O: null,
    kLoX6v: null,
    kEafiO: null,
    kt9PQ7: null,
    kB7OPa: "x9f619",
    kkrTdU: "x1ypdohk",
    k1xSpc: "x3nfvp2",
    kVVagm: "xln7xf2",
    kMv6JI: null,
    kQqvRs: null,
    kKX8nH: null,
    kjAs5C: null,
    kLnEks: null,
    kK6Wou: null,
    k7vxuK: null,
    kg1b5M: null,
    kXP6Bh: null,
    kcqcaj: null,
    kgjsQD: null,
    kGuDYH: "xcy5xrn",
    k63SB2: "x2kyeu0",
    kOIVth: "xc0rdgb",
    khm7nJ: null,
    k1C7PZ: null,
    kjj79g: "xl56j7k",
    kb6lSQ: "x6etvmv",
    kLWn49: "x3sjsqj",
    ks0D6T: "x193iq5w",
    kAzted: "xtc8aji",
    k7Eaqz: "xj0wd6c",
    k8WAf4: "xt970qd",
    kLKAdn: null,
    kGO01o: null,
    kg3NbH: "x1rlenzs",
    kuDDbn: null,
    kE3dHu: null,
    kP0aTx: null,
    kpe85a: null,
    kVAEAm: "x1n2onr6",
    k9WMMc: "x2b8uid",
    kxwWH2: "x1b2iylo",
    kzeHkT: "xwgcxoh",
    kybGjl: "x1hl2dhg",
    k1TLXF: null,
    kMnn75: null,
    kmVMDM: null,
    kNySMw: null,
    kfSwDN: "x87ps6o",
    $$css: true
  },
  smallSizing: {
    kGuDYH: "x1g8blff",
    kLWn49: "x6vnghh",
    kg3NbH: "x1y4ykdf",
    kuDDbn: null,
    kE3dHu: null,
    kP0aTx: null,
    kpe85a: null,
    $$css: true
  },
  largeSizing: {
    kGuDYH: "xj9pnyy",
    kLWn49: "xs89ywd",
    kAzted: "x1hk6hpy",
    kg3NbH: "xuu2mfx",
    kuDDbn: null,
    kE3dHu: null,
    kP0aTx: null,
    kpe85a: null,
    $$css: true
  },
  compactRadius: {
    kPB484: "xg5hff",
    kCyh2J: null,
    kgXx4x: null,
    kKGWhT: null,
    kBjukC: null,
    kGBI9E: null,
    ks091d: null,
    kLSKZI: null,
    k9BEaU: null,
    kaIpWk: "xymaag",
    krdFHd: null,
    kfmiAY: null,
    kVL7Gh: null,
    kT0f0o: null,
    kIxVMA: null,
    ksF3WI: null,
    kqGeR4: null,
    kYm2EN: null,
    $$css: true
  },
  mediumRadius: {
    kPB484: "xfnf468",
    kCyh2J: null,
    kgXx4x: null,
    kKGWhT: null,
    kBjukC: null,
    kGBI9E: null,
    ks091d: null,
    kLSKZI: null,
    k9BEaU: null,
    kaIpWk: "x1ypoz51",
    krdFHd: null,
    kfmiAY: null,
    kVL7Gh: null,
    kT0f0o: null,
    kIxVMA: null,
    ksF3WI: null,
    kqGeR4: null,
    kYm2EN: null,
    $$css: true
  },
  largeRadius: {
    kPB484: "x1qz5vtk",
    kCyh2J: null,
    kgXx4x: null,
    kKGWhT: null,
    kBjukC: null,
    kGBI9E: null,
    ks091d: null,
    kLSKZI: null,
    k9BEaU: null,
    kaIpWk: "x1z0qz0h",
    krdFHd: null,
    kfmiAY: null,
    kVL7Gh: null,
    kT0f0o: null,
    kIxVMA: null,
    ksF3WI: null,
    kqGeR4: null,
    kYm2EN: null,
    $$css: true
  },
  disabled: {
    kkrTdU: "x1h6gzvc",
    kSiTet: "x119va0p",
    $$css: true
  },
  iconOnly: {
    kzqmXN: "xy5k6zg",
    kjj79g: "xl56j7k",
    kmVPX3: "x1717udv",
    kg3NbH: null,
    kuDDbn: null,
    kE3dHu: null,
    kP0aTx: null,
    kpe85a: null,
    k8WAf4: null,
    kLKAdn: null,
    kGO01o: null,
    $$css: true
  },
  balanced: e => [Kn, {
    "--x-gridTemplateColumns": `minmax(${e}, 1fr) minmax(0, auto) minmax(${e}, 1fr)` == null ? undefined : `minmax(${e}, 1fr) minmax(0, auto) minmax(${e}, 1fr)`
  }],
  balancedPadding: e => [Zn, e !== undefined && {
    kg3NbH: e == null ? "" : "x30g6up",
    $$css: true
  }, {
    "--x-paddingInline": (e => typeof e == "number" ? e + "px" : e ?? undefined)(e)
  }],
  largeIconOnly: {
    kzqmXN: "x1p0ldi2",
    $$css: true
  },
  leadingStart: e => [Gn, e !== undefined && {
    kZCmMZ: e == null ? "" : "xnvo3vl",
    $$css: true
  }, {
    "--x-paddingInlineStart": (e => typeof e == "number" ? e + "px" : e ?? undefined)(e)
  }],
  leadingEnd: e => [Jn, e !== undefined && {
    kwRFfy: e == null ? "" : "x120eax6",
    $$css: true
  }, {
    "--x-paddingInlineEnd": (e => typeof e == "number" ? e + "px" : e ?? undefined)(e)
  }],
  small: {
    kPB484: "x1ysdz2l",
    kCyh2J: null,
    kgXx4x: null,
    kKGWhT: null,
    kBjukC: null,
    kGBI9E: null,
    ks091d: null,
    kLSKZI: null,
    k9BEaU: null,
    kj4x2v: "x1fo1fc9",
    kTMd9S: null,
    k4QOOl: null,
    ktumvE: null,
    kVNi9J: null,
    krR4Wo: null,
    koaTer: null,
    k2L7bE: null,
    kjBTDo: null,
    k5Ohv7: "xdsxg0b",
    kq563T: null,
    kE69TF: null,
    kUmSqE: null,
    kH0AeE: null,
    kgb78d: null,
    ky2A9Y: null,
    kg8CZY: null,
    kTJRYx: null,
    ktNmms: "xulogpc",
    kgeoSG: "x1cpjm7i",
    kGOzcv: "xd2we1g",
    k96MEf: null,
    k5Ofw7: null,
    kpsdNU: "xm4btww",
    kSJ0CW: null,
    koaPKo: null,
    k75S9Q: null,
    kLBHJ3: null,
    km8f2m: "xkk1bqk",
    kEoFBp: "x1hmns74",
    kxmVGU: "xy5mcqj",
    kWkggS: "xjbqb8w",
    kVAM5u: "x9r1u3d",
    kzOINU: null,
    kGJrpR: null,
    kaZRDh: null,
    kBCPoo: null,
    k26BEO: null,
    k5QoK5: null,
    kLZC3w: null,
    kL6WhQ: null,
    kGVxlE: "x1gnnqk1",
    kHBbk8: "xc8icb0",
    kI3sdo: "xk2swo9",
    kjBf7l: null,
    kInvED: null,
    k3XXqK: null,
    kMeerF: null,
    $$css: true
  },
  smallIconOnly: {
    kpsdNU: "x13pyp85",
    kSJ0CW: null,
    koaPKo: null,
    k75S9Q: null,
    kLBHJ3: null,
    $$css: true
  },
  smallOffsetBlockStart: {
    keoZOQ: "x2o9gfy",
    $$css: true
  },
  smallOffsetBlockEnd: {
    k1K539: "xqu4r30",
    $$css: true
  },
  smallOffsetInline: {
    kUOVxO: "x1564jqx",
    keTefX: null,
    koQZXg: null,
    k71WvV: null,
    km5ZXQ: null,
    $$css: true
  },
  focus: {
    kI3sdo: "x15lsfg0 x31jatw",
    kjBf7l: null,
    k3XXqK: null,
    kMeerF: null,
    kInvED: "x1t0122k",
    $$css: true
  },
  smallFocus: {
    k98a6d: "x1txhlq7 xtg4hg7",
    kReMTQ: null,
    kqCv23: null,
    k1a9Or: null,
    kRVq68: "x1o0wn7w",
    $$css: true
  },
  accentFocus: {
    kI3sdo: "xnnka5z x31jatw",
    kjBf7l: null,
    kInvED: null,
    k3XXqK: null,
    kMeerF: null,
    $$css: true
  },
  smallAccentFocus: {
    k98a6d: "x137k8mq xtg4hg7",
    kReMTQ: null,
    kRVq68: null,
    kqCv23: null,
    k1a9Or: null,
    $$css: true
  },
  dangerFocus: {
    kI3sdo: "x1r79xfx x31jatw",
    kjBf7l: null,
    k3XXqK: null,
    kMeerF: null,
    kInvED: "x1t0122k",
    $$css: true
  },
  smallDangerFocus: {
    k98a6d: "xpscb4q xtg4hg7",
    kReMTQ: null,
    kqCv23: null,
    k1a9Or: null,
    kRVq68: "x1o0wn7w",
    $$css: true
  }
};
var Qn = {
  secondary: {
    kMwMTN: "x7ihgcz",
    kLkRvE: "xygpwid",
    kfXFYZ: "xud4znv xl65fg8",
    kOhkq7: null,
    kKDLH4: null,
    k6d8aP: null,
    kLZeVa: null,
    kSMQRv: null,
    kOqiFM: null,
    kwknyK: null,
    k1cwP5: null,
    $$css: true
  },
  primary: {
    kMwMTN: "xhe3qfq",
    kLkRvE: "x180vltr",
    kfXFYZ: "x18jze9m xl65fg8",
    kOhkq7: null,
    kKDLH4: null,
    k6d8aP: null,
    kLZeVa: null,
    kSMQRv: null,
    kOqiFM: null,
    kwknyK: null,
    k1cwP5: null,
    $$css: true
  },
  ghost: {
    kMwMTN: "xbs2zpe",
    kLkRvE: "xhe84ma",
    kfXFYZ: "xhkbipy xl65fg8",
    kOhkq7: null,
    kKDLH4: null,
    k6d8aP: null,
    kLZeVa: null,
    kSMQRv: null,
    kOqiFM: null,
    kwknyK: null,
    k1cwP5: null,
    $$css: true
  },
  "accent-theme": {
    kMwMTN: "xgrdywr",
    kLkRvE: "xnd0znu",
    kfXFYZ: "xzxfomb xl65fg8",
    kOhkq7: null,
    kKDLH4: null,
    k6d8aP: null,
    kLZeVa: null,
    kSMQRv: null,
    kOqiFM: null,
    kwknyK: null,
    k1cwP5: null,
    $$css: true
  },
  destructive: {
    kMwMTN: "x1u5m5bi",
    kLkRvE: "x1cl5k5f",
    kfXFYZ: "x880air xl65fg8",
    kOhkq7: null,
    kKDLH4: null,
    k6d8aP: null,
    kLZeVa: null,
    kSMQRv: null,
    kOqiFM: null,
    kwknyK: null,
    k1cwP5: null,
    $$css: true
  },
  "sec-destructive": {
    kMwMTN: "x1bwzpxl",
    kLkRvE: "x1p58mzm",
    kfXFYZ: "x1sepr99 xl65fg8",
    kOhkq7: null,
    kKDLH4: null,
    k6d8aP: null,
    kLZeVa: null,
    kSMQRv: null,
    kOqiFM: null,
    kwknyK: null,
    k1cwP5: null,
    $$css: true
  },
  "danger-soft": {
    kMwMTN: "x1bwzpxl",
    kLkRvE: "x11uavyd",
    kfXFYZ: "xhkbipy xl65fg8",
    kOhkq7: null,
    kKDLH4: null,
    k6d8aP: null,
    kLZeVa: null,
    kSMQRv: null,
    kOqiFM: null,
    kwknyK: null,
    k1cwP5: null,
    $$css: true
  },
  "danger-ghost": {
    kMwMTN: "x1bwzpxl",
    kLkRvE: "x1p58mzm",
    kfXFYZ: "xhkbipy xl65fg8",
    kOhkq7: null,
    kKDLH4: null,
    k6d8aP: null,
    kLZeVa: null,
    kSMQRv: null,
    kOqiFM: null,
    kwknyK: null,
    k1cwP5: null,
    $$css: true
  }
};
var Yn = {
  secondary: {
    kMwMTN: "xbs2zpe x1bhcspo",
    kVAM5u: "x1215fxi xmnqt3w",
    kzOINU: null,
    kGJrpR: null,
    kaZRDh: null,
    kBCPoo: null,
    k26BEO: null,
    k5QoK5: null,
    kLZC3w: null,
    kL6WhQ: null,
    kfXFYZ: "x1ke6tka xj617po",
    kOhkq7: null,
    kKDLH4: null,
    k6d8aP: null,
    kLZeVa: null,
    kSMQRv: null,
    kOqiFM: null,
    kwknyK: null,
    k1cwP5: null,
    $$css: true
  },
  primary: {
    kMwMTN: "xhe3qfq x1bhcspo",
    kVAM5u: "x12bl7f6 xmnqt3w",
    kzOINU: null,
    kGJrpR: null,
    kaZRDh: null,
    kBCPoo: null,
    k26BEO: null,
    k5QoK5: null,
    kLZC3w: null,
    kL6WhQ: null,
    kfXFYZ: "x18jze9m xj617po",
    kOhkq7: null,
    kKDLH4: null,
    k6d8aP: null,
    kLZeVa: null,
    kSMQRv: null,
    kOqiFM: null,
    kwknyK: null,
    k1cwP5: null,
    $$css: true
  },
  ghost: {
    kMwMTN: "xbs2zpe x1bhcspo",
    kVAM5u: "x9r1u3d xmnqt3w",
    kzOINU: null,
    kGJrpR: null,
    kaZRDh: null,
    kBCPoo: null,
    k26BEO: null,
    k5QoK5: null,
    kLZC3w: null,
    kL6WhQ: null,
    kfXFYZ: "xhkbipy xj617po",
    kOhkq7: null,
    kKDLH4: null,
    k6d8aP: null,
    kLZeVa: null,
    kSMQRv: null,
    kOqiFM: null,
    kwknyK: null,
    k1cwP5: null,
    $$css: true
  },
  "accent-theme": {
    kMwMTN: "xgrdywr x1bhcspo",
    kVAM5u: "xs2r7l3 xmnqt3w",
    kzOINU: null,
    kGJrpR: null,
    kaZRDh: null,
    kBCPoo: null,
    k26BEO: null,
    k5QoK5: null,
    kLZC3w: null,
    kL6WhQ: null,
    kfXFYZ: "xzxfomb xj617po",
    kOhkq7: null,
    kKDLH4: null,
    k6d8aP: null,
    kLZeVa: null,
    kSMQRv: null,
    kOqiFM: null,
    kwknyK: null,
    k1cwP5: null,
    $$css: true
  },
  destructive: {
    kMwMTN: "x1u5m5bi x1bhcspo",
    kVAM5u: "x1wbcnub xmnqt3w",
    kzOINU: null,
    kGJrpR: null,
    kaZRDh: null,
    kBCPoo: null,
    k26BEO: null,
    k5QoK5: null,
    kLZC3w: null,
    kL6WhQ: null,
    kfXFYZ: "x880air xj617po",
    kOhkq7: null,
    kKDLH4: null,
    k6d8aP: null,
    kLZeVa: null,
    kSMQRv: null,
    kOqiFM: null,
    kwknyK: null,
    k1cwP5: null,
    $$css: true
  },
  "sec-destructive": {
    kMwMTN: "x1bwzpxl x1bhcspo",
    kVAM5u: "xbpb61e xmnqt3w",
    kzOINU: null,
    kGJrpR: null,
    kaZRDh: null,
    kBCPoo: null,
    k26BEO: null,
    k5QoK5: null,
    kLZC3w: null,
    kL6WhQ: null,
    kfXFYZ: "x1sepr99 xj617po",
    kOhkq7: null,
    kKDLH4: null,
    k6d8aP: null,
    kLZeVa: null,
    kSMQRv: null,
    kOqiFM: null,
    kwknyK: null,
    k1cwP5: null,
    $$css: true
  },
  "danger-soft": {
    kMwMTN: "x1bwzpxl x1bhcspo",
    kVAM5u: "x9r1u3d xmnqt3w",
    kzOINU: null,
    kGJrpR: null,
    kaZRDh: null,
    kBCPoo: null,
    k26BEO: null,
    k5QoK5: null,
    kLZC3w: null,
    kL6WhQ: null,
    kfXFYZ: "xhkbipy xj617po",
    kOhkq7: null,
    kKDLH4: null,
    k6d8aP: null,
    kLZeVa: null,
    kSMQRv: null,
    kOqiFM: null,
    kwknyK: null,
    k1cwP5: null,
    $$css: true
  },
  "danger-ghost": {
    kMwMTN: "x1bwzpxl x1bhcspo",
    kVAM5u: "x9r1u3d xmnqt3w",
    kzOINU: null,
    kGJrpR: null,
    kaZRDh: null,
    kBCPoo: null,
    k26BEO: null,
    k5QoK5: null,
    kLZC3w: null,
    kL6WhQ: null,
    kfXFYZ: "xhkbipy xj617po",
    kOhkq7: null,
    kKDLH4: null,
    k6d8aP: null,
    kLZeVa: null,
    kSMQRv: null,
    kOqiFM: null,
    kwknyK: null,
    k1cwP5: null,
    $$css: true
  }
};
var ea = {
  secondary: {
    kLkRvE: "xygpwid xklgdbc xj6z9z8",
    $$css: true
  },
  primary: {
    kLkRvE: "x180vltr x186mkyv x57k7be",
    $$css: true
  },
  ghost: {
    kLkRvE: "xhe84ma xcuo91f x9jqm76",
    $$css: true
  },
  "accent-theme": {
    kLkRvE: "xnd0znu x16kweod x6mqgmx",
    $$css: true
  },
  destructive: {
    kLkRvE: "x1cl5k5f x1tyy2v0 x140exi4",
    $$css: true
  },
  "sec-destructive": {
    kLkRvE: "x1p58mzm x19sum6w x11laxcx",
    $$css: true
  },
  "danger-soft": {
    kLkRvE: "x11uavyd x19sum6w x6sv824",
    $$css: true
  },
  "danger-ghost": {
    kLkRvE: "x1p58mzm xeoudon x11laxcx",
    $$css: true
  }
};
var ta = {
  root: {
    "--xcq1n3d": "x15etkwq",
    "--xtgn5wi": "x1tjujs8",
    "--x1mvlsag": "x1cjws6x",
    $$css: true
  }
};
var na = {
  base: {
    kysU6D: "xjyslct",
    kB7OPa: "x9f619",
    kogj98: "x1ghz6dp",
    kUOVxO: null,
    keTefX: null,
    koQZXg: null,
    k71WvV: null,
    km5ZXQ: null,
    kqGvvJ: null,
    keoZOQ: null,
    k1K539: null,
    k8WAf4: "x1i0c2qr",
    kLKAdn: null,
    kGO01o: null,
    kg3NbH: "x1slqkjk",
    kuDDbn: null,
    kE3dHu: null,
    kP0aTx: null,
    kpe85a: null,
    kMzoRj: "xc342km",
    kjGldf: null,
    k2ei4v: null,
    kZ1KPB: null,
    ke9TFa: null,
    kWqL5O: null,
    kLoX6v: null,
    kEafiO: null,
    kt9PQ7: null,
    ksu8eU: "x1y0btm7",
    kJRH4f: null,
    kVhnKS: null,
    k4WBpm: null,
    k8ry5P: null,
    kSWEuD: null,
    kDUl1X: null,
    kPef9Z: null,
    kfdmCh: null,
    kVAM5u: "x9r1u3d",
    kzOINU: null,
    kGJrpR: null,
    kaZRDh: null,
    kBCPoo: null,
    k26BEO: null,
    k5QoK5: null,
    kLZC3w: null,
    kL6WhQ: null,
    kaIpWk: "xvv2y0p",
    krdFHd: null,
    kfmiAY: null,
    kVL7Gh: null,
    kT0f0o: null,
    kIxVMA: null,
    ksF3WI: null,
    kqGeR4: null,
    kYm2EN: null,
    kWkggS: "x1i9wv1f",
    kMwMTN: "x9rsmjy",
    kMv6JI: "xjb2p0i",
    kGuDYH: "x1qlqyl8",
    k63SB2: "x1pd3egz",
    kLWn49: "x15bjb6t",
    kb6lSQ: "x4gjf66",
    k9WMMc: "x16tdsg8",
    kkrTdU: "x1ypdohk xtgyt42",
    kI3sdo: "x1hw4du4 xtpzvfm",
    kjBf7l: null,
    k3XXqK: null,
    kMeerF: null,
    kInvED: "xb9p8yy",
    $$css: true
  }
};
var aa = Symbol.for("openai.lightweight-web.composer-suggestion-inputs");
var ra = Symbol.for("openai.lightweight-web.composer.prompt-context");
var ia = (e, t) => typeof document === "undefined" ? undefined : Reflect.get(document, ra)?.(e, t);
var oa = (e, t) => e._messageMetadata ?? ia(e, t)?.messageMetadata ?? e.querySelector("[name=\"messageMetadata\"]")?.value ?? "{}";
var sa = (e, t) => {
  if (!e) {
    return;
  }
  if (typeof e.requestSubmit == "function") {
    return e.requestSubmit(t ?? undefined);
  }
  if (t?.matches("button,input") && t.form === e) {
    return t.click();
  }
  let n = document.createElement("button");
  n.hidden = true;
  e.append(n);
  n.click();
  n.remove();
};
var la = (e, t = e.querySelector("[data-mobile-composer-prompt]")) => document.documentElement.hasAttribute("data-conversation-gated") || ln() || t?.disabled === true || e.matches("[inert], [data-conversation-navigation-pending], [data-octane-initial-submitting], [data-octane-followup-loading], [data-octane-followup-submitting], [data-octane-native-image-upload-pending], [data-octane-dictation-transcript-pending]");
var da = (e, t, n, a, r) => {
  let i = e.querySelector("[data-composer-submit]");
  let o = e.elements.namedItem("imageAttachments");
  let s = o != null && o instanceof HTMLInputElement ? o.value : null;
  let l = e.elements.namedItem("fileAttachments");
  let d = l != null && l instanceof HTMLInputElement ? l.value : null;
  let u = !!s && s !== "[]" || !!d && d !== "[]";
  let c = r?.action;
  let m = r?.phase ?? c;
  let p = m ? m === "stop" : i?.hasAttribute("data-stop-generating") === true;
  let g = m === "stop-requested";
  let h = i?.hasAttribute("data-octane-image-hint-auth-submit") ? "button" : m ? p || g ? "button" : "submit" : i?.type ?? "submit";
  let f = (p ? i?.dataset.stopLabel : m === "send" || g ? i?.dataset.sendLabel : undefined) ?? i?.getAttribute("aria-label") ?? undefined;
  let v = !p && !g && !n && !u;
  let b = a != null && Un(e.hasAttribute("data-landing"), a.images);
  let y = !p && (r?.conversationReady === false || e.hasAttribute("data-conversation-async-pending") || la(e, t) || r?.authReady !== true && i?.hasAttribute("data-octane-image-hint-auth-submit") === true && document.documentElement.dataset.octaneHomeBehaviorReady !== "1" || r?.isQueued?.() || e.matches("[data-octane-pre-behavior-submitting], [data-octane-followup-error]") || a?.hasPendingUpload === true || ia(e, t.value)?.requiresImage === true && !u || e.hasAttribute("data-octane-conversation-followup") && a != null && s != null && s !== a.serializedReadyAttachments);
  return {
    action: p ? "stop" : "send",
    type: h,
    label: f,
    hasText: n,
    hasAttachments: u,
    canSubmit: h === "submit" && !p && !y && !b && !v,
    loading: false,
    disabled: g || e.hasAttribute("data-conversation-navigation-pending") || (p ? c !== "stop" && (e.hasAttribute("data-octane-followup-stopping") || e.hasAttribute("data-streaming") && (e.hasAttribute("inert") || document.documentElement.hasAttribute("data-conversation-gated"))) : y || b),
    disabledOnlyByFailedImage: h === "submit" && b && !y,
    visuallyDisabled: v
  };
};
var ua = Symbol.for("openai.lightweight-web.composer.submit-presenter");
var ca = e => typeof Reflect.get(e, ua) == "function";
var ma = (e, t) => {
  Reflect.set(e, ua, t);
  return () => {
    if (Reflect.get(e, ua) === t) {
      Reflect.deleteProperty(e, ua);
    }
  };
};
var pa = (e, n, a, r) => {
  let i = da(e, n, n.value.trim().length > 0, a, r);
  ((e, n) => {
    e.toggleAttribute("data-has-text", n.hasText);
    let a = e.querySelector("[data-composer-submit]");
    if (!a) {
      return;
    }
    a.toggleAttribute("data-stop-generating", n.action === "stop");
    a.type = n.type;
    if (n.label !== undefined) {
      a.setAttribute("aria-label", n.label);
    }
    a.disabled = n.disabled;
    let r = a.querySelector("[data-composer-loading-icon]");
    if (r) {
      r.hidden = !n.loading;
    }
    for (let [e, r] of Object.entries(t(fa(!n.disabled && !n.visuallyDisabled, false, n.loading)))) {
      a.setAttribute(e, r);
    }
    a.toggleAttribute("data-visually-disabled", n.visuallyDisabled);
    if (n.loading) {
      a.setAttribute("aria-busy", "true");
    } else {
      a.removeAttribute("aria-busy");
    }
    if (n.disabled || n.visuallyDisabled) {
      a.setAttribute("aria-disabled", "true");
    } else {
      a.removeAttribute("aria-disabled");
    }
    (e => {
      let t = e.hasAttribute("data-stop-generating");
      let n = e.querySelector("[data-composer-send-icon]");
      let a = e.querySelector("[data-composer-stop-icon]");
      let r = e.querySelector("[data-composer-loading-icon]");
      if (n) {
        n.hidden = t || r?.hidden === false;
      }
      if (a) {
        a.hidden = !t;
      }
    })(a);
  })(e, i);
  return i;
};
var ga = (e, t, n, a) => ha(e, a) || pa(e, t, n, {
  phase: a
});
var ha = (e, t) => Reflect.get(e, ua)?.(t);
var fa = (e, t = false, n = false) => [na.base, Xn.root, Xn.smallSizing, Qn["accent-theme"], !e && Yn["accent-theme"], Xn.smallFocus, Xn.smallAccentFocus, e && ea["accent-theme"], Xn.small, Xn.iconOnly, Xn.smallIconOnly, Xn.smallOffsetBlockStart, Xn.smallOffsetBlockEnd, Xn.smallOffsetInline, !e && Xn.disabled, ta.root, t && Vn.nativeInput, n && Vn.loading];
var va = e => {
  let t = e.getAll("mfr_locale");
  if (t.length) {
    if (t.length === 1 && (e => {
      if (e.length > 64) {
        return false;
      }
      let t = e.toLowerCase();
      if (/[^a-z0-9-]/.test(t)) {
        return false;
      }
      let n = t.indexOf("-u-");
      let a = n < 0 ? t : t.slice(0, n);
      if (!/^[a-z]{2,3}(?:-[a-z0-9]{2,8}){0,3}$/.test(a)) {
        return false;
      }
      if (n < 0) {
        return true;
      }
      let r = new Set();
      for (let e of t.slice(n + 3).split("-")) {
        if (e.length === 2) {
          if (!/^[a-z0-9][a-z]$/.test(e) || r.has(e)) {
            return false;
          }
          r.add(e);
        } else if (e.length < 3 || e.length > 8) {
          return false;
        }
      }
      return true;
    })(t[0])) {
      return t[0];
    } else {
      return null;
    }
  }
};
var ba = e => e === undefined ? wa.base : wa.measured(e);
var ya = {
  kZKoxP: "xt7dq6l xoblkqa",
  $$css: true
};
var wa = {
  base: {
    kZKoxP: "xt7dq6l x1skl475",
    $$css: true
  },
  measured: e => [ya, {
    "--x-1ax8dtk": (e => typeof e == "number" ? e + "px" : e ?? undefined)(`min(12rem, ${e}px)`)
  }]
};
var ka = new WeakMap();
var _a = e => {
  let t = oe(e);
  if (t?.getSnapshot().lexicalActive) {
    return;
  }
  let n = e.querySelector("[data-mobile-composer-prompt]");
  if (!t || !n) {
    return;
  }
  let a = t.readMeasurementLayout();
  let r = ka.get(n);
  let i = [Sa.promptBase, a.wrapsOnMobile && Sa.promptWrapping, a.expanded ? a.wrapsOnMobile ? Sa.wrappedExpandedTextarea : Sa.expandedTextarea : Sa.collapsedTextarea];
  if (r) {
    if (i.some((e, t) => e !== r[t])) {
      Hn(n, r, false);
    }
  } else {
    for (let e of [Sa.promptBase, Sa.promptWrapping, Sa.collapsedTextarea, Sa.expandedTextarea, Sa.wrappedExpandedTextarea]) {
      Hn(n, e, false);
    }
  }
  Hn(n, i, true);
  ka.set(n, i);
};
var Sa = {
  promptBase: {
    kOwNse: "x5f5z56",
    kzqmXN: "xh8yej3",
    k7Eaqz: "x1437eax",
    $$css: true
  },
  promptWrapping: {
    kCS8Yb: "x16lq2jo x1g5mdgq",
    kzQI83: "x1pc4ac5",
    kmuXW: "xe89y8i",
    kzqmXN: "xh8yej3 xd5f95o x4bv24n xahz968",
    ks0D6T: "x1y6ojn2",
    k7Eaqz: "x17v7jyy x1437eax",
    kOwNse: "x5f5z56 x4y0igp x1mg1nh6 xca4nqw",
    $$css: true
  },
  expandedTextarea: {
    keoZOQ: "x1a024ua x13jfaoy xyk0yxf xt0phtr xztw0kj x1fsa39p x6nueds",
    kGO01o: "x32akso x1f7anam x2qsmq2 x18xjlld",
    $$css: true
  },
  wrappedExpandedTextarea: {
    keoZOQ: "x1a024ua x13jfaoy",
    kGO01o: "x32akso x1pg38t6",
    $$css: true
  },
  collapsedTextarea: {
    keoZOQ: "xdj266r",
    kGO01o: "x18d9i69",
    $$css: true
  }
};
var Aa = Symbol.for("openai.lightweight-web.composer.textarea-sizing-style");
var Ia = (e, t) => {
  Hn(e, Reflect.get(e, Aa) ?? ba(), false);
  let n = ba(t);
  Hn(e, n, true);
  Reflect.set(e, Aa, n);
};
var xa = e => e != null && oe(e)?.getSnapshot().searchSelectionVisible === true && window.matchMedia("(min-width: 48rem)").matches;
var Ea = new WeakMap();
var La = new WeakSet();
var Pa = Symbol.for("openai.lightweight-web.composer.textarea-size-receipt");
var Ra = e => Reflect.get(e, Pa);
var Ca = (e, t) => {
  if (!CSS.supports("field-sizing", "content") || typeof ResizeObserver != "function") {
    return () => {};
  }
  Ra(e)?.dispose();
  let n;
  let a = e.form;
  let r = {
    dirty: true,
    controlsWrapped: false,
    dispose: () => {
      i.disconnect();
      n?.();
      if (Ra(e) === r) {
        Reflect.deleteProperty(e, Pa);
      }
    }
  };
  let i = new ResizeObserver(i => {
    let o = false;
    for (let t of i) {
      if (t.target === e && t.contentRect.height > 1) {
        let e = t.contentRect.height;
        o ||= e !== r.height;
        r.height = e;
      } else if (t.target === a && t.contentRect.width > 0) {
        let {
          width: e,
          height: n
        } = t.contentRect;
        o ||= e !== r.formWidth || n !== r.formHeight;
        r.formWidth = e;
        r.formHeight = n;
      }
    }
    if (o) {
      r.dirty = true;
      if (a && !oe(a)?.getSnapshot().lexicalActive) {
        n = $a(e, "native", t, true);
      }
    }
  });
  Reflect.set(e, Pa, r);
  i.observe(e);
  if (a) {
    i.observe(a);
  }
  return r.dispose;
};
var Ma = (e, t, n, a) => {
  let r = e.form;
  if (!n && a?.height !== undefined && !a.dirty) {
    return a.height > (a.lineHeight ?? 24) * 1.5 || !t && a.controlsWrapped;
  }
  let i = getComputedStyle(e);
  let o = Number.parseFloat(i.lineHeight) || 24;
  let s = n || a?.height === undefined ? e.clientHeight - (Number.parseFloat(i.paddingTop) || 0) - (Number.parseFloat(i.paddingBottom) || 0) : a.height;
  let l = false;
  if (r && !t && s <= o * 1.5) {
    let t = getComputedStyle(r);
    if (t.display === "flex" && t.flexWrap === "wrap") {
      let t = e.closest("[data-mobile-composer-primary]");
      let n = r.querySelector("[data-mobile-composer-action-field]");
      if (t && n) {
        let e = t.getBoundingClientRect();
        let a = n.getBoundingClientRect();
        l = e.height > 0 && a.height > 0 && e.bottom <= a.top;
      }
    }
  }
  if (a) {
    a.height = s;
    a.lineHeight = o;
    a.controlsWrapped = l;
    a.dirty = false;
  }
  return s > o * 1.5 || l;
};
var Ta = Symbol.for("openai.lightweight-web.composer.textarea-sizing");
var Da = e => Reflect.get(e, Ta);
var ja = (e, t) => {
  if (Da(e) === t) {
    Reflect.deleteProperty(e, Ta);
  }
};
var Oa = (e, t, n) => {
  let a = Ra(e);
  let r = e.form;
  let i = r && oe(r);
  let o = () => {
    let e = i?.readMeasurementLayout();
    return `${n}:${xa(r)}:${e?.expanded}:${e?.wrapsOnMobile}`;
  };
  if (!a || a.published !== o()) {
    for (let e of t) {
      e(n);
    }
    if (r && !CSS.supports("field-sizing", "content")) {
      _a(r);
    }
    if (a) {
      a.published = o();
    }
  }
};
var $a = (e, t, n, a = false) => {
  let r = e.value.length;
  let i = Ea.get(e);
  Ea.set(e, r);
  let o = i === undefined || r < i;
  let s = Da(e);
  let l = s?.running ? undefined : s;
  let d = e.value.length !== 0 && (!!e.value.includes("\n") || null);
  let u = d === true && !CSS.supports("field-sizing", "content");
  if (d !== null && !u && !a) {
    if (d) {
      La.add(e);
    } else {
      La.delete(e);
    }
    if (l?.frame !== undefined) {
      window.cancelAnimationFrame(l.frame);
    }
    if (l) {
      l.running = true;
    }
    l?.callbacks.set(t, n);
    try {
      Oa(e, l?.callbacks.values() ?? [n], d);
      if (d === false) {
        if (!CSS.supports("field-sizing", "content")) {
          Ia(e);
        }
      }
    } finally {
      if (l) {
        ja(e, l);
      }
    }
    return () => {};
  }
  let c = l ?? {
    callbacks: new Map(),
    allowCollapse: false
  };
  c.allowCollapse ||= o;
  Reflect.set(e, Ta, c);
  c.callbacks.set(t, n);
  try {
    if (d === true && !a) {
      Oa(e, c.callbacks.values(), true);
    }
    if (c.frame === undefined) {
      c.run = () => {
        if (Da(e) === c) {
          c.running = true;
          try {
            if (!e.isConnected) {
              return;
            }
            let t = ((e, t, n = false) => {
              let a = CSS.supports("field-sizing", "content");
              if (e.value.length === 0) {
                if (!a) {
                  Ia(e);
                }
                return false;
              }
              if (a && (e.value.includes("\n") || La.has(e) && !t)) {
                return true;
              }
              let r = e.form;
              let i = r ? oe(r) : undefined;
              let o = i?.getSnapshot().expanded === true;
              if (a) {
                let a = o && t;
                let r = Ma(e, o, n || a, Ra(e));
                if (r || !a) {
                  return r;
                }
              }
              let s = getComputedStyle(e);
              let l = () => !!e.value.includes("\n") || e.scrollHeight - Number.parseFloat(s.paddingTop) - Number.parseFloat(s.paddingBottom) > Number.parseFloat(s.lineHeight) * 1.5;
              if (!a && La.has(e) && !t) {
                let t = e.scrollTop;
                try {
                  Ia(e);
                  Ia(e, e.scrollHeight);
                } finally {
                  e.scrollTop = t;
                }
                return true;
              }
              let d = i?.canMeasureExpandedLocally() === true;
              let u = e => {
                if (i && d) {
                  i.setMeasurementExpanded(e);
                } else if (i) {
                  i.patch({
                    expanded: e
                  });
                } else {
                  Qt(r, "expanded", e);
                }
              };
              let c = e.scrollTop;
              try {
                if (!a) {
                  Ia(e);
                }
                let t = i?.readMeasurementLayout();
                if (o && !a && t?.defaultHome && t.wrapsOnMobile && La.has(e) && l()) {
                  Ia(e, e.scrollHeight);
                  return true;
                }
                if (!e.value.includes("\n")) {
                  u(false);
                  if (r && !a) {
                    _a(r);
                  }
                }
                if (a) {
                  return Ma(e, i?.readMeasurementLayout().expanded === true, true);
                }
                let n = l();
                u(n || xa(r));
                if (r) {
                  _a(r);
                }
                Ia(e, e.scrollHeight);
                return n;
              } finally {
                try {
                  if (i && d) {
                    i.setMeasurementExpanded(undefined);
                  } else {
                    u(o);
                  }
                  if (r && !a) {
                    _a(r);
                  }
                } finally {
                  e.scrollTop = c;
                }
              }
            })(e, c.allowCollapse, c.forceMeasure);
            if (t) {
              La.add(e);
            } else {
              La.delete(e);
            }
            Oa(e, c.callbacks.values(), t);
          } finally {
            ja(e, c);
          }
        }
      };
      let t = window.requestAnimationFrame(c.run);
      if (Da(e) === c) {
        c.frame = t;
      }
    }
  } catch (t) {
    if (c.frame !== undefined) {
      window.cancelAnimationFrame(c.frame);
    }
    ja(e, c);
    throw t;
  }
  return () => {
    if (Da(e) === c && c.callbacks.get(t) === n) {
      c.callbacks.delete(t);
      if (c.callbacks.size === 0) {
        if (c.frame !== undefined) {
          window.cancelAnimationFrame(c.frame);
        }
        ja(e, c);
      }
    }
  };
};
var qa = Symbol.for("openai.lightweight-web.composer.presentation");
var Na = e => {
  let t = Reflect.get(e, qa);
  return !!t && (t(e), true);
};
var Ba = e => typeof e == "object" && !!e;
var za = () => {
  try {
    let e = Nt(window.sessionStorage, "oai/apps/lightweight-web/composerDraft/pendingNavigation/v1", "oai/apps/web-mobile/composerDraft/pendingNavigation/v1");
    if (e == null) {
      Reflect.deleteProperty(document, It);
    } else {
      Reflect.set(document, It, true);
    }
    if (!e) {
      return;
    }
    let t = JSON.parse(e);
    if (!Ba(t) || typeof t.expectedStoredDraft != "string" || t.operationId !== undefined && typeof t.operationId != "string" || typeof t.storageKey != "string" || typeof t.submittedPrompt != "string" || typeof t.userMessageCount != "number" || !Number.isFinite(t.userMessageCount)) {
      xt();
      return;
    }
    let n = t.storageKey === "oai/apps/web-mobile/composerDraft/v1" ? Bt() : t.storageKey;
    return {
      expectedStoredDraft: t.expectedStoredDraft,
      ...(t.operationId ? {
        operationId: t.operationId
      } : {}),
      storageKey: n,
      submittedPrompt: t.submittedPrompt,
      userMessageCount: t.userMessageCount
    };
  } catch {
    return;
  }
};
var Ha = (e = false) => {
  let t = za();
  if (!t) {
    return true;
  }
  let n = false;
  try {
    let e = nt();
    let a = e ? JSON.parse(e) : undefined;
    let r = Ba(a) && Array.isArray(a.messages) ? [...a.messages].reverse().find(e => Ba(e) && e.role === "user") : undefined;
    n = Ba(a) && !a.sharedSource && typeof a.userMessageCount == "number" && a.userMessageCount > t.userMessageCount && Ba(r) && r.content === t.submittedPrompt;
  } catch {}
  if (!n && !e) {
    return false;
  }
  let a = n && t.expectedStoredDraft.trim() === t.submittedPrompt && (({
    expectedStoredDraft: e,
    storageKey: t
  }) => {
    try {
      if (window.localStorage.getItem(t) === e) {
        window.localStorage.removeItem(t);
        return true;
      }
    } catch {}
    return false;
  })(t);
  xt();
  let r = document.querySelector("[data-mobile-composer-prompt]");
  if (a && !Le()?.hasPendingDraft?.() && (Le() ? Ht() : r?.value) === t.expectedStoredDraft) {
    if (Le()) {
      Ht.set("");
    } else {
      Reflect.set(document, Ee, De() + 1);
      (e => {
        if (!Le()) {
          Mt(e, zt);
        }
      })("");
    }
    if (r) {
      if (r.value === t.expectedStoredDraft) {
        r.value = "";
      }
      Na(r);
    }
  }
  return true;
};
var Fa = Symbol.for("openai.lightweight-web.composer.image-draft-retirement");
var Ua = e => {
  let t = Reflect.get(e, Fa);
  if (t) {
    return t();
  }
  try {
    let t = e.elements.namedItem("imageAttachments");
    return (!(t instanceof HTMLInputElement) || !t.value || t.value === "[]") && window.sessionStorage.getItem("oai/apps/lightweight-web/composerImageDraft/presence/v1") == null;
  } catch {
    return false;
  }
};
var Wa = {
  attachmentsLabel: "",
  hasPendingUpload: false,
  images: [],
  lockedImageIds: [],
  serializedPendingUploads: "[]",
  serializedReadyAttachments: "[]"
};
var Va = {
  current: {
    input: {
      runtimeSnapshot: Wa,
      isSelectionPending: false
    },
    snapshot: Wa
  }
};
var Ka = new Set();
var Za = () => mn;
var Ga = ({
  runtimeSnapshot: e,
  isSelectionPending: t
}) => t && !e.hasPendingUpload ? {
  ...e,
  hasPendingUpload: true
} : e;
var Ja = () => {
  for (let e of Ka) {
    e();
  }
};
var Xa = e => {
  let t = Va.current;
  if ("publish" in t) {
    t.publish(e, Ja);
  } else {
    Va.current = {
      input: e,
      snapshot: Ga(e)
    };
    Ja();
  }
};
var Qa = () => Va.current.snapshot;
var Ya = e => {
  Ka.add(e);
  return () => Ka.delete(e);
};
var er = e => {
  Xa({
    ...Va.current.input,
    runtimeSnapshot: e
  });
};
var tr = e => {
  let t = Va.current.input;
  return t.isSelectionPending !== e && (mn = e ? De() : undefined, Xa({
    ...t,
    isSelectionPending: e
  }), true);
};
var nr = Symbol.for("openai.lightweight-web.composer.submission-status");
var ar = {
  get: e => Reflect.get(e, nr),
  has: e => Reflect.has(e, nr),
  set: (e, t) => Reflect.set(e, nr, t),
  delete: e => Reflect.deleteProperty(e, nr)
};
var rr = {
  asyncPending: "data-conversation-async-pending",
  initialSubmitting: "data-octane-initial-submitting",
  followupLoading: "data-octane-followup-loading",
  followupSubmitting: "data-octane-followup-submitting",
  preBehaviorSubmitting: "data-octane-pre-behavior-submitting",
  followupError: "data-octane-followup-error",
  stopping: "data-octane-followup-stopping",
  streaming: "data-streaming",
  dictationPending: "data-octane-dictation-transcript-pending",
  navigationPending: "data-conversation-navigation-pending"
};
var ir = (e, t, n, a) => {
  if (!e) {
    return;
  }
  let r = rr[t];
  if (n && a !== undefined) {
    e.setAttribute(r, a);
  } else {
    e.toggleAttribute(r, n);
  }
  re(e, {
    [t]: n
  });
};
var or = (e, t) => {
  e.readOnly = t;
  re(e, {
    promptReadOnly: t
  });
};
var sr = {
  stopped: "Chat stopped unexpectedly",
  verification: "An error occurred during verification, please try again.",
  retry: "Retry"
};
var lr = (e = sr, t = false) => ({
  visible: false,
  message: e.stopped,
  retryLabel: e.retry,
  retryVisible: false,
  freshRetry: t
});
var dr = (e, t) => {
  if (!ar.has(e)) {
    return;
  }
  let n;
  let a;
  let r = {};
  let i = () => e.isConnected !== false && ar.get(e)?.getSnapshot().owner === r;
  let o = () => {
    n?.();
    n = undefined;
    a?.();
    a = undefined;
  };
  let s = () => {
    if (t?.conversationRecovery !== false && i()) {
      if (ar.get(e)?.getSnapshot()?.visible) {
        Promise.all([K(() => import(j("./octane-frame-send-DX6-6jYr.js")).then(e => e.C), [], import.meta.url), K(() => import(j("./native-initial-landing-presentation-DrqnSiPu.js")).then(e => e.n), [], import.meta.url)]).then(async ([t, r]) => {
          if (!i() || (t.getLiveConversationTranscript(e.ownerDocument) || (await t.whenConversationTranscriptReady(e.ownerDocument)), !i())) {
            return;
          }
          let o = ar.get(e)?.getSnapshot();
          let s = t.getLiveConversationTranscript(e.ownerDocument);
          let l = s?.templates?.recoveries?.failed;
          if (!o?.visible || !s || !l) {
            return;
          }
          n?.();
          a ??= r.beginOctaneInitialLandingPresentation(e.ownerDocument, e).restore;
          let d = {
            ...l,
            status: "failed",
            lead: o.message,
            retry: {
              label: o.retryLabel,
              description: o.retryLabel,
              disabled: !o.retryVisible || !o.onRetry
            }
          };
          let u = s.setRetryHandler(() => {
            if (!i()) {
              return;
            }
            let t = ar.get(e)?.getSnapshot();
            if (t?.visible && t.retryVisible) {
              t.onRetry?.();
            }
          });
          n = () => {
            u();
            s.model.update(e => e.recovery?.presentation === d ? {
              ...e,
              recovery: undefined
            } : e);
          };
          await s.commit(() => {
            if (i()) {
              s.model.update(e => ({
                ...e,
                recovery: {
                  targetKey: null,
                  presentation: d
                }
              }));
            }
          });
        }).catch(() => {});
      } else {
        o();
      }
    }
  };
  return {
    isCurrent: i,
    show: (t = {}) => {
      let n = ar.get(e);
      if (n && e.isConnected !== false) {
        n.publish({
          ...n.getSnapshot(),
          owner: r,
          visible: true,
          freshRetry: false,
          retryVisible: false,
          onRetry: undefined,
          dismissOnComposerAction: false,
          ...t,
          onClear: o
        });
        s();
      }
    },
    update: t => {
      let n = ar.get(e);
      if (n && i()) {
        n.publish({
          ...n.getSnapshot(),
          ...t
        });
        s();
      }
    },
    clear: () => {
      o();
      let t = ar.get(e);
      if (t && i()) {
        t.publish({
          ...t.getSnapshot(),
          owner: undefined,
          visible: false,
          retryVisible: false,
          freshRetry: false,
          onRetry: undefined,
          onClear: undefined
        });
      }
    }
  };
};
var ur = (e, t = false) => {
  let n = ar.get(e);
  if (n) {
    return n;
  }
  if (!t) {
    return;
  }
  let a;
  let r;
  let i;
  let o;
  let s = lr();
  let l = () => {
    r?.dispose({
      preserveDOM: true
    });
    r = undefined;
  };
  let d = {
    nativeOnly: true,
    bindNativePresentation: e => {
      r ??= e({
        getSnapshot: () => i?.getSnapshot() ?? s,
        subscribe: e => {
          a = e;
          return () => {
            a = undefined;
            o?.();
            o = undefined;
            i = undefined;
          };
        }
      });
    },
    adoptNativePresentation: e => {
      if (!r) {
        return;
      }
      i = e;
      o = e.subscribe(() => a?.());
      r.refresh();
      let t = r;
      r = undefined;
      return t;
    },
    releaseNativeBindings: l,
    getSnapshot: () => s,
    publish: e => {
      s = e;
      try {
        a?.();
      } catch {
        l();
      }
    },
    setApplicationOwned: () => {}
  };
  ar.set(e, d);
  return d;
};
var cr = {
  id: "d:858ff1d8",
  root: {
    html: "<div data-composer-submission-status=\"\"><span aria-live=\"polite\" role=\"status\"><!--[b;d:858ff1d8;0;t--><!--]--></span><button data-composer-submission-retry=\"\" data-radius=\"compact\" data-size=\"small\" data-variant=\"ghost\" data-w-component=\"button\" type=\"button\"><!--[b;d:858ff1d8;1;t--><!--]--></button></div>",
    ns: 0,
    nodes: [[-1, "element", "div", 0, 2], [0, "element", "span", 0, 1], [1, "region", "0"], [0, "element", "button", 0, 1], [3, "region", "1"]],
    bindings: [[0, "aria", "data-retry-label"], [0, "boolean", "hidden"], [3, "aria", "data-r"], [3, "boolean", "hidden"]],
    project: ([e]) => [e.retryLabel, !e.visible || e.presentationReady === false, e.freshRetry ? "" : undefined, !e.retryVisible],
    regions: [{
      node: 2,
      kind: "text",
      read: ([e]) => e.message,
      signal: true
    }, {
      node: 4,
      kind: "text",
      read: ([e]) => e.retryLabel,
      signal: true
    }],
    signalIndices: [0, 2],
    initializers: [[0, "class", "class"], [0, "styleAttribute", "style"], [0, "aria", "data-octane-native-sentinel-status"], [0, "aria", "data-octane-native-dictation-status"], [3, "class", "class"], [3, "styleAttribute", "style"]],
    initialize: ([e]) => {
      let n = t(e.statusSx);
      let a = t(e.retrySx);
      return [n?.class, n?.style, e.kind === "dictation" ? undefined : "", e.kind === "dictation" ? "" : undefined, a?.class, a?.style];
    },
    activate: (e, t) => G(e, t, [{
      node: 3,
      kind: "event",
      name: "mousedown",
      read: ([e]) => n
    }, {
      node: 3,
      kind: "event",
      name: "click",
      capture: true,
      read: ([e]) => e.onRetry
    }]),
    handoff: "structural",
    createHandoff: Q
  },
  adopt: X,
  mount: Z,
  initialOperations: J,
  connectSignal: U
};
var mr = Symbol.for("openai.lightweight-web.octane-binding-diagnostic");
var pr = (e, t, n) => {
  try {
    if (!e || typeof e != "object" || !(e => {
      let t = Object.getOwnPropertyDescriptor(e, "message")?.value;
      return typeof t == "string" && (t.startsWith("Minified Octane error #318;") || t === "DOM bindings cannot adopt a mismatched static element topology.");
    })(e) || Object.getOwnPropertyDescriptor(e, mr)) {
      return;
    }
    let a = [];
    let r = false;
    let i = (e, t) => {
      let n = e.nodeType === 1 ? 1 : e.nodeType === 3 ? 2 : e.nodeType === 8 ? 3 : 0;
      let o = 0;
      let s = 0;
      if (n === 1) {
        let t = e;
        o = ["div", "span", "button", "svg", "use", "font"].indexOf(t.localName) + 1;
        s = ["http://www.w3.org/1999/xhtml", "http://www.w3.org/2000/svg", "http://www.w3.org/1998/Math/MathML"].indexOf(t.namespaceURI ?? "") + 1;
      }
      let l = 0;
      if (n === 2) {
        let t = e;
        let n = t.substringData(0, 128);
        l = typeof n != "string" || n.length > 128 ? 3 : /[^\t\n\f\r ]/.test(n) ? 2 : t.length === n.length ? 1 : 3;
      }
      a.push(`${t}${n}${o}${s}${l}`);
      let d = e.firstChild;
      if (t === 6) {
        r ||= d !== null;
      } else {
        while (d) {
          if (a.length === 32) {
            r = true;
            break;
          }
          i(d, t + 1);
          d = d.nextSibling;
        }
      }
    };
    i(t, 0);
    Object.defineProperty(e, mr, {
      value: `1:${n}:${+!!r}:${a.join(",")}`
    });
  } catch {}
};
var gr = (e, t) => e.querySelector((e => `body > script[id="${e}"][type="application/json"]`)(t));
var hr = (e = document) => gr(e, "__WEB_MOBILE_DATA__");
var fr = ["__WEB_MOBILE_DATA__", "contentful-page-props", "classic-page-data"];
var vr = e => {
  let t = gr(e, "__OCTANE_APPLICATION_FRAME__");
  if (!t?.textContent) {
    throw Error("Application frame description is missing");
  }
  return JSON.parse(t.textContent);
};
var br = e => {
  let t = gr(e, "__OCTANE_HOME_PROPS__")?.textContent;
  if (!t) {
    return null;
  }
  let n = JSON.parse(t);
  if (!n) {
    return null;
  }
  let a = gr(e, "__OCTANE_APPLICATION_FRAME__") ? vr(e) : null;
  if (!a) {
    if (!("isConversation" in n)) {
      throw Error("Home shell route signal seed is missing");
    }
    return n;
  }
  let r = n;
  let i = a.conversationSurface;
  let o = r.conversationLabel ?? i?.label;
  let s = r.privacyNotice ?? i?.privacyNotice;
  if (o === undefined) {
    throw Error("Home shell route signal seed is incomplete");
  }
  return {
    ...r,
    ...(a.cookieConsent ? {
      cookieConsent: a.cookieConsent
    } : {}),
    conversationLabel: o,
    privacyNotice: s,
    ...(r.conversationId === undefined && i?.kind === "conversation" && i.id !== undefined ? {
      conversationId: i.id
    } : {}),
    ...(r.conversationTitle === undefined && i?.shareTitle !== undefined ? {
      conversationTitle: i.shareTitle
    } : {}),
    isConversation: "isConversation" in n ? n.isConversation : a.presentation.phase === "conversation" && !a.staticLanding
  };
};
var yr = /\b(?:Android|iPad|iPhone|iPod)\b/i;
var wr = () => yr.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
var kr = e => !e.defaultPrevented && e.key === "Enter" && !e.altKey && !e.shiftKey && !e.isComposing && e.keyCode !== 229 && (e.metaKey || e.ctrlKey || (() => {
  if (typeof window === "undefined") {
    return false;
  }
  let e = navigator.userAgent;
  return e.includes("Windows NT") || e.includes("Windows_NT") || !wr() && window.matchMedia?.("(pointer: fine)").matches === true;
})());
var _r = () => {
  if (typeof window === "undefined") {
    return false;
  }
  let e = navigator.userAgent;
  let t = wr();
  let n = /^((?!chrome|android).)*safari/i.test(e);
  return !t && !n;
};
var Sr = e => e.has("shopping") || e.has("shopping_landing_version");
var Ar = (e, t) => e.getAll("shopping").length === 1 && e.get("shopping") === "1" && e.getAll("shopping_landing_version").length === 1 && e.get("shopping_landing_version") === "v2" && t === "Help me get started with shopping.";
var Ir = Symbol.for("openai.lightweight-web.retained-conversation-transcripts");
var xr = e => Reflect.get(e, Ir);
var Er = e => xr(e)?.selected;
var Lr = e => e.phase !== "retired" && e.phase !== "failed" && !e.identity.signal.aborted;
var Pr = (e, t) => !!Lr(e) && (e.continuationState = t, true);
var Rr = e => {
  let t = xr(e);
  if (t) {
    return t;
  }
  let n = {
    nextId: 0,
    retained: new Set(),
    listeners: new Set(),
    retainedListeners: new Set()
  };
  Object.defineProperty(e, Ir, {
    value: n,
    configurable: true
  });
  return n;
};
var Cr = (e, t) => {
  let n = Rr(e).listeners;
  n.add(t);
  return () => n.delete(t);
};
var Mr = (e, t) => {
  let n = Rr(e).retainedListeners;
  n.add(t);
  return () => n.delete(t);
};
var Tr = e => {
  for (let t of xr(e)?.retainedListeners ?? []) {
    t();
  }
};
var Dr = (e, t) => JSON.stringify(["source-root", e, t]);
var jr = e => {
  let t = Er(e);
  if (!t || t.phase === "retired" || t.phase === "failed" || !t.identity.current()) {
    return;
  }
  let n = t.model?.getSnapshot() ?? t.seed;
  if (!n || n.backendConversationId || n.streaming || n.recovery || n.rows.length !== 1) {
    return;
  }
  let a = n.rows[0];
  let r = a.sourceOwner?.getSnapshot();
  let i = r?.resourcePolicySource ?? r?.source ?? a.source;
  if (a.frame.role === "assistant" && !a.frame.isRevoked && i?.modelFirstLanding && i.messageId === a.frame.id && i.status === "complete") {
    return i;
  } else {
    return undefined;
  }
};
var Or = (e, t) => {
  if (!t) {
    return;
  }
  let n;
  let a = jr(e);
  let r = Er(e);
  if (!a?.dil || a.dil.status === "failed" || !r?.model) {
    return;
  }
  try {
    n = JSON.parse(t);
  } catch {
    return;
  }
  let i = {
    ...a,
    dil: {
      ...a.dil,
      viewState: n
    }
  };
  let o = r.model.getSnapshot()?.rows[0];
  r.model.update(e => ({
    ...e,
    rows: e.rows.map(e => e === o ? {
      ...e,
      source: i
    } : e)
  }));
  o?.sourceOwner?.update(i);
};
var $r = ["hints", "system_hints"];
var qr = new Map([["image", "picture_v2"], ["picture_v2", "picture_v2"], ["search", "search"]]);
var Nr = e => {
  let t = new Set();
  for (let n of $r) {
    for (let a of e.getAll(n)) {
      for (let e of a.split(",")) {
        let n = e.trim().toLowerCase();
        let a = qr.get(n);
        if (a) {
          t.add(a);
        }
      }
    }
  }
  return [...t];
};
var Br = ({
  searchSelected: e,
  messageMetadata: t
}) => {
  if (t) {
    try {
      let e = JSON.parse(t);
      if (typeof e == "object" && e && !Array.isArray(e) && "followups_v2_followup_source" in e && e.followups_v2_followup_source === "place-nearby-search") {
        return "search";
      }
    } catch {}
  }
  if (e) {
    return "search";
  } else {
    return "auto";
  }
};
var zr = (e, t, n) => Wr(e, t === "search", n);
var Hr = e => !!e && !!Nr(new URL(e, "https://chatgpt.com").searchParams).includes("search") && "implicit";
var Fr = (e, t) => e !== false && (e === "explicit" || !t || new URL(t, "https://chatgpt.com").searchParams.get("trending_search") !== "1");
var Ur = e => e !== "implicit" && e;
var Wr = (e, t, n = "https://chatgpt.com") => {
  if (!e) {
    return e;
  }
  let a = new URL(e, n);
  let r = new Set(Nr(a.searchParams));
  if (t) {
    r.add("search");
  } else {
    r.delete("search");
    a.searchParams.delete("trending_search");
  }
  a.searchParams.delete("hints");
  a.searchParams.delete("system_hints");
  if (r.size > 0) {
    a.searchParams.set("hints", [...r].join(","));
  }
  return `${a.pathname}${a.search}${a.hash}`;
};
var Vr = (e, t) => Object.freeze({
  ...e,
  searchIntent: t?.searchIntent ?? e.searchIntent,
  ...(t ? {
    modelFirstLandingViewState: t.modelFirstLandingViewState
  } : {})
});
var Kr = e => {
  try {
    let t = JSON.parse(e);
    if (typeof t != "object" || !t || Array.isArray(t)) {
      return e;
    }
    let n = t;
    if ("entity_followup" in n) {
      delete n.entity_followup;
      return JSON.stringify(n);
    } else {
      return e;
    }
  } catch {
    return e;
  }
};
var Zr = (e, t, n, a, r = true) => {
  if (t === undefined) {
    qe();
  }
  let i = oe(e);
  let o = i?.submissionChoices$?.get();
  let s = t ?? o?.prompt ?? e.querySelector("[data-mobile-composer-prompt]")?.value ?? "";
  let l = n ?? oa(e, s);
  if (r) {
    l = Kr(l);
  }
  let d = r ? i?.entityTarget$?.get() : undefined;
  if (d) {
    try {
      let e = JSON.parse(l);
      if (typeof e == "object" && e && !Array.isArray(e)) {
        let {
          origin: t,
          ...n
        } = d;
        l = JSON.stringify({
          ...e,
          entity_followup: n
        });
      }
    } catch {}
  }
  let u = ee(e.ownerDocument);
  let c = u?.translationReplay;
  if (!u?.discarded && c?.isCurrent() && s.startsWith(c.value.promptPrefix) && (c.kind === "translationFileSubmission" || s.includes("\n\n"))) {
    try {
      let e = JSON.parse(l);
      if (typeof e == "object" && e && !Array.isArray(e)) {
        l = JSON.stringify({
          ...e,
          [c.kind]: c.value
        });
      }
    } catch {}
  }
  let m = (e => {
    let t = jr(e);
    if (!t?.dil || t.dil.status === "failed") {
      return;
    }
    let n = Pt("dil", {
      ownerDocument: e
    }).getSnapshot(`v2:${Dr(undefined, t.messageId)}`);
    if (!n) {
      return;
    }
    let a = JSON.stringify(n);
    if (new TextEncoder().encode(a).byteLength <= 262144) {
      return a;
    } else {
      return undefined;
    }
  })(e.ownerDocument);
  return Object.freeze({
    prompt: s,
    ...(e.hasAttribute("data-logged-out") && s.trim() && Te(s) ? {
      guestAuthoredDraft: true
    } : {}),
    ...(s === "Help me get started with shopping." && (i?.layout$.get().landing ?? e.hasAttribute("data-landing")) && Ar(new URL(e.action, e.ownerDocument.baseURI).searchParams, s) ? {
      hideUserMessage: true
    } : {}),
    messageMetadata: l,
    searchIntent: Br({
      searchSelected: (o?.searchIntent ?? Hr(e.action)) !== false,
      messageMetadata: l
    }),
    ...(d ? {
      entityTarget: d
    } : {}),
    imageAttachments: a ?? o?.imageAttachments ?? e.querySelector("[name=\"imageAttachments\"]")?.value ?? "[]",
    ...(m ? {
      modelFirstLandingViewState: m
    } : {})
  });
};
var Gr = e => e._q?.take();
var Jr = 5000;
var Xr = (e, t = globalThis.location?.href) => JSON.stringify([e.action, t, e.elements?.namedItem("imageAttachments")?.value ?? "[]", e.elements?.namedItem("pendingImageUploads")?.value ?? "[]", e.elements?.namedItem("fileAttachments")?.value ?? "[]", e.elements?.namedItem("attachmentModel")?.value ?? "", e.elements?.namedItem("pendingFileUploads")?.value ?? "[]"]);
var Qr = (e, t) => {
  let n = e._q;
  let a = n?.pending;
  if (!n || n.inline || !a?.isCurrent(e) || t.origin !== location.origin) {
    return;
  }
  let r = Xr(e, t.href);
  n.pending = {
    ...a,
    isCurrent: t => t === e && Xr(e) === r
  };
};
var Yr = (e, t, n) => {
  let a = e._p;
  let r = Xr(e);
  let i = Zr(e, a ?? t.value);
  let o = oe(e)?.captureSearchTurn();
  return {
    acceptedSend: i,
    ...(o ? {
      searchTurn: o
    } : {}),
    isCurrent: t => t === e && Xr(e) === r,
    occurredAt: new Date().toISOString(),
    ...(a == null ? {
      draft: {
        messageMetadata: i.messageMetadata
      }
    } : {
      directDraft: {}
    }),
    prompt: i.prompt,
    ...(n != null && {
      submitter: n
    })
  };
};
var ei = e => !!e.hasAttribute("data-octane-native-draft-handoff") && (e.hasAttribute("data-landing") ? document.documentElement.dataset.octaneHomeBehaviorReady !== "1" : !!e.hasAttribute("data-octane-conversation-followup") && document.documentElement.dataset.octaneConversationBehaviorReady !== "1");
var ti = e => {
  let t = e.form;
  if (t && !t.hasAttribute("data-octane-lexical-active")) {
    $a(e, "native", n => {
      if (e.form === t && !t.hasAttribute("data-octane-lexical-active")) {
        Qt(t, "expanded", n || xa(t));
      }
    });
  }
};
var ni = (e, t, n, a) => {
  ti(e);
  let r = e.form;
  let i = (r ? oe(r) : undefined)?.landingVisibility;
  if (r) {
    i?.refresh(r);
  }
  let o = document.querySelector("[data-empty-composer-help]");
  let s = document.querySelector("[data-trending-slot]");
  let l = s?.hasAttribute("data-trending-while-typing") === true;
  if (s && !s.hasAttribute("data-octane-bindings") && !i?.owns(s, "slot")) {
    s.hidden = !a || t && !l || n;
  }
  if (o && !o.hasAttribute("data-octane-bindings") && !i?.owns(o, "help")) {
    o.hidden = !a || t && (!l || !s?.hasAttribute("data-trending-with-help")) || n || (e => {
      let t = new URLSearchParams(e.slice(1));
      return !!t.get("q")?.trim() || !!t.get("m")?.trim();
    })(window.location.hash) || ln() || document.getElementById("mobile-auth-dialog")?.hasAttribute("open") === true || o.disabled;
  }
};
var ai = (e, n) => {
  let a = e.form;
  if (a && n) {
    re(a, {
      phase: n
    });
  }
  let r = a && (n ? ga(a, e, Qa(), n) : ha(a));
  let i = (e => e?.matches("[data-landing]:not([data-octane-initial-submitting]):not([data-octane-followup-submitting])") === true)(a);
  if (r) {
    ni(e, r.hasText, r.hasAttachments, i);
  } else {
    ((e, n, a) => {
      let r = e.form;
      let i = r?.querySelector("[data-composer-submit]");
      let o = e.value.trim().length > 0;
      let s = r?.elements.namedItem("imageAttachments");
      let l = s instanceof HTMLInputElement && s.value !== "[]";
      if (r) {
        r.toggleAttribute("data-has-text", o);
      }
      ni(e, o, l, n);
      if (i && r && !i.hasAttribute("data-stop-generating")) {
        let n = !o && !l;
        i.disabled = !a && n || i.hasAttribute("data-octane-image-hint-auth-submit") && document.documentElement.dataset.octaneHomeBehaviorReady !== "1" || r.hasAttribute("data-octane-native-image-upload-pending") || r.hasAttribute("data-octane-initial-submitting") || r.hasAttribute("data-octane-followup-error") || r.hasAttribute("inert") || e.disabled || e.readOnly || document.documentElement.hasAttribute("data-conversation-gated");
        qn(i, t(fa(!i.disabled && !n)));
        if (a) {
          i.toggleAttribute("data-visually-disabled", n);
          if (n) {
            i.setAttribute("aria-disabled", "true");
          } else {
            i.removeAttribute("aria-disabled");
          }
        }
      }
    })(e, i, a?.hasAttribute("data-octane-native-draft-handoff") === true);
  }
};
var ri = e => {
  let t = document.querySelector("[data-mobile-composer-prompt]");
  let n = Ht();
  if (t && !t.defaultValue && $e(t)?.editRevision === 0 && n && t.value === n && e.includes(n) && !new URL(location.href).searchParams.has("prompt_carryover") && za() === undefined && !document.documentElement.hasAttribute("data-conversation-submit-transition") && performance.getEntriesByType("navigation")[0]?.type === "navigate") {
    Ht.clear();
    ai(t);
  }
};
var ii = (e, t) => {
  if (it(ut(tt.getSnapshot().serialized ?? ""))) {
    return;
  }
  if (Reflect.get(document, qt) !== true) {
    Reflect.set(document, qt, true);
    window.addEventListener("storage", ({
      key: e
    }) => {
      if (e == null || e === jt || e === "oai/apps/web-mobile/composerDraft/v1") {
        Ut()?.cancel();
        Reflect.deleteProperty(document, Ot);
      }
    });
  }
  let n = document.querySelector("[data-mobile-composer-prompt]");
  let a = n != null && (() => {
    let e = Symbol.for("openai.lightweight-web.composer.new-chat");
    if (Reflect.get(document, e)) {
      return true;
    }
    if (window.location.hash !== "#new-chat") {
      return false;
    }
    Reflect.set(document, e, true);
    try {
      window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    } catch {}
    Ht.clear();
    return true;
  })();
  let r = false;
  try {
    let e = n?.form?.getAttribute("action");
    if (e && document.querySelector("[data-static-landing]")) {
      let t = new URL(e, window.location.href).searchParams;
      let n = performance.getEntriesByType("navigation")[0];
      r = (t.get("paid_creative_model_first_catalog_source") === "kv" && t.has("paid_creative_model_first_assistant_message_id") || t.has("mfr") && t.has("model_first_landing_assistant_message_id")) && n instanceof PerformanceNavigationTiming && n.type === "navigate";
    }
  } catch {}
  let i = n && $e(n).editRevision > 0 ? n.value : undefined;
  if (n && i !== undefined) {
    je(n);
  }
  if (i !== undefined || a) {
    xt();
    if (i !== undefined) {
      Ht.set(i);
    }
  }
  let o = a || Ha();
  if (!n) {
    return;
  }
  ((e, t) => {
    Reflect.set(e, qa, t);
  })(n, ai);
  if (n.form != null) {
    ((e, t, n) => {
      if (!ei(e)) {
        return () => {};
      }
      let a = e;
      let r = a._q;
      if (r != null && !r.inline) {
        return r.dispose;
      }
      let i;
      let o;
      let s;
      let l;
      let d;
      let u = r?.take();
      let c = r?.expired;
      let m = e.hasAttribute("data-landing") && !e.hasAttribute("data-logged-out") ? c : undefined;
      let p = ma(e, a => {
        if (a !== undefined) {
          i = a;
        }
        return pa(e, t, undefined, {
          ...n,
          phase: i
        });
      });
      let g = 0;
      let h = false;
      let f = false;
      let v = () => {};
      let b = (a, r, i, o = false) => {
        let s = (e => {
          ur(e, true);
          return dr(e, {
            conversationRecovery: false
          });
        })(e);
        if (!s) {
          return;
        }
        v();
        let l;
        let d = () => {
          s.clear();
          e.removeEventListener("submit", u, true);
          v = () => {};
        };
        let u = () => {
          if (da(e, t, t.value.trim().length > 0, undefined, n).canSubmit) {
            d();
          }
        };
        if (r) {
          l = r => {
            let i = e.querySelector("button[data-composer-submit]");
            if (r != null && (!r.isTrusted || r.defaultPrevented) || !s.isCurrent() || !e.isConnected || document.querySelector("[data-mobile-composer]") !== e || !a(e) || o && !ei(e) || t.form !== e || !i || i.form !== e) {
              return;
            }
            let l = oe(e);
            if ((l?.formRef.current !== e || l.flushPendingDraft?.() !== false) && !i.disabled && da(e, t, t.value.trim().length > 0, undefined, n).canSubmit) {
              d();
              sa(e, i);
            }
          };
          e.addEventListener("submit", u, true);
        }
        s.show({
          ...(i && {
            message: i
          }),
          retryVisible: r,
          onRetry: l
        });
        v = d;
      };
      let y = () => {
        clearTimeout(s);
        s = undefined;
        globalThis.removeEventListener?.("error", k, true);
      };
      let w = n => {
        let a = o.pending;
        if (!a) {
          return;
        }
        y();
        o.pending = undefined;
        d?.(n);
        d = undefined;
        let r = e;
        if (l != null && r._p === l) {
          delete r._p;
          if (!f && !t.value) {
            t.value = l;
            t.dispatchEvent(new Event("input", {
              bubbles: true
            }));
          }
        }
        l = undefined;
        ir(e, "preBehaviorSubmitting", false);
        ga(e, t);
        if ((n === "aged_out" || n === "runtime_failed") && (b(a.isCurrent, n === "aged_out"), e.hasAttribute("data-landing"))) {
          let t = e.querySelector("[data-octane-native-sentinel-status]");
          let a = ur(e);
          if (t && a?.bindNativePresentation) {
            try {
              let r = br(e.ownerDocument)?.submissionStatusLabels;
              if (r) {
                a.publish({
                  ...a.getSnapshot(),
                  message: n === "runtime_failed" ? r.stopped : r.verification,
                  retryLabel: r.retry
                });
              }
              a.bindNativePresentation(e => ((e, t) => {
                try {
                  return cr.adopt(e, cr, t, undefined);
                } catch (t) {
                  pr(t, e, 1);
                  throw t;
                }
              })(t, e));
            } catch {}
          }
        }
      };
      let k = e => {
        if (typeof HTMLScriptElement !== "undefined" && e.target instanceof HTMLScriptElement && e.target.hasAttribute("data-web-mobile-required-module")) {
          h = true;
          w("runtime_failed");
        }
      };
      let _ = () => {
        if (o.release) {
          delete o.release;
          e.removeEventListener("keydown", I);
          if (o.pending === null) {
            e.removeEventListener("submit", x);
            delete a._q;
          }
        }
      };
      let S = () => {
        if (o.pending === null) {
          return;
        }
        if (o.pending && performance.now() >= g) {
          w("aged_out");
        }
        y();
        let n = o.pending;
        d = undefined;
        o.pending = null;
        t.removeEventListener("input", A);
        ir(e, "preBehaviorSubmitting", false);
        p();
        ga(e, t);
        if (!o.release) {
          e.removeEventListener("submit", x);
          delete a._q;
        }
        return n;
      };
      o = {
        ...(m && {
          expired: m
        }),
        dispose: () => {
          w("context_changed");
          v();
          S();
          _();
        },
        release: _,
        take: S
      };
      let A = () => {
        f = true;
        let e = o.pending?.draft ?? o.pending?.directDraft;
        if (e) {
          e.edited = true;
        }
      };
      let I = a => {
        if (a.target !== t || t.form !== e || e.hasAttribute("data-landing") && !a.ctrlKey && !a.metaKey || !ei(e) || !kr(a)) {
          return;
        }
        let r = e.querySelector("button[data-composer-submit]");
        if (r && r.form === e) {
          a.preventDefault();
          if (!r.disabled && da(e, t, t.value.trim().length > 0, undefined, n).canSubmit) {
            sa(e, r);
          }
        }
      };
      let x = a => {
        if (a.defaultPrevented || !ei(e) || (a.preventDefault(), o.pending !== undefined)) {
          return;
        }
        let r = e._p;
        if (!da(e, t, (r ?? t.value).trim().length > 0, undefined, n).canSubmit) {
          return;
        }
        v();
        let i = typeof SubmitEvent !== "undefined" && a instanceof SubmitEvent && typeof HTMLElement !== "undefined" && a.submitter instanceof HTMLElement ? a.submitter : undefined;
        let u = false;
        let c = t => {
          if (!u) {
            u = true;
            try {
              if (performance.getEntriesByName("web-mobile-pre-behavior-submission", "mark").length) {
                return;
              }
              performance.mark("web-mobile-pre-behavior-submission", {
                detail: {
                  outcome: t,
                  surface: e.hasAttribute("data-landing") ? "home" : "conversation"
                }
              });
            } catch {}
          }
        };
        d = c;
        o.pending = {
          ...Yr(e, t, i),
          settle: e => c(e ? "adopted" : "context_changed")
        };
        f = false;
        l = r;
        g = performance.now() + Jr;
        ir(e, "preBehaviorSubmitting", true);
        ga(e, t);
        if (h) {
          w("runtime_failed");
        } else {
          globalThis.addEventListener?.("error", k, true);
          s = setTimeout(() => w("aged_out"), Jr);
        }
      };
      a._q = o;
      e.addEventListener("submit", x);
      e.addEventListener("keydown", I);
      t.addEventListener("input", A);
      if (u) {
        o.pending = u;
        f = u.draft?.edited === true || u.directDraft?.edited === true;
        l = e._p;
        g = (u.capturedAt ?? performance.now()) + Jr;
        ir(e, "preBehaviorSubmitting", true);
        ga(e, t);
        globalThis.addEventListener?.("error", k, true);
        s = setTimeout(() => w("aged_out"), Math.max(0, g - performance.now()));
      } else if (c?.isCurrent(e) && !m) {
        b(c.isCurrent, true, sr.verification, true);
      }
      o.dispose;
    })(n.form, n, e);
  }
  let s = new URL(window.location.href).searchParams.has("prompt_carryover");
  let l = (() => {
    let e = new URL(window.location.href);
    let t = (e => {
      let t = e.getAll("prompt_carryover");
      let n = t[0];
      if (t.length === 1 && n && /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(n)) {
        return n;
      }
    })(e.searchParams);
    if (!t) {
      return;
    }
    let n = `${Kt}/${t}`;
    try {
      let a = window.localStorage.getItem(n);
      let r = a ? JSON.parse(a) : undefined;
      if (!Gt(r) || r.id !== t || r.owner !== undefined || typeof r.content != "string" || r.content.length > 131072 || typeof r.createdAtMs != "number" || Date.now() - r.createdAtMs < 0 || Date.now() - r.createdAtMs > Zt) {
        return;
      }
      let i = Le();
      return {
        content: r.content,
        retire: () => {
          if (Le() === i && window.location.href === e.href) {
            try {
              if (window.localStorage.getItem(n) !== a) {
                return;
              }
              let t = Ht.getSnapshot();
              Ht.persist(t.value);
              if (window.localStorage.getItem(Bt()) !== (t.value === "" ? null : t.value) || Ht.getSnapshot().revision !== t.revision) {
                return;
              }
              let r = new URL(e);
              r.searchParams.delete("prompt_carryover");
              let i = new URLSearchParams(r.hash.slice(1));
              for (let e of yt) {
                r.searchParams.delete(e);
                if (i.has(e)) {
                  i.delete(e);
                  r.hash = i.toString();
                }
              }
              if (window.localStorage.getItem(n) === a) {
                window.localStorage.removeItem(n);
              }
              window.history.replaceState(window.history.state, "", `${r.pathname}${r.search}${r.hash}`);
            } catch {}
          }
        }
      };
    } catch {
      return;
    }
  })();
  let d = o ? undefined : za();
  let u = a ? undefined : Ht.readStored();
  if (r && i === undefined && !s && d === undefined) {
    Ht.clear();
    u = undefined;
  }
  let c = i ?? (s ? l?.content ?? u ?? "" : n.value || u || "");
  let m = i === undefined && !s && document.documentElement.hasAttribute("data-conversation-submit-transition") && d !== undefined && d.expectedStoredDraft === c && d.submittedPrompt === c.trim() && u === c && Ht() === "";
  let p = Ht.getSnapshot();
  let g = () => {
    if (!m && i === undefined && p.revision === 0 && p.value !== c) {
      Ht.set(c);
    }
    let e = m ? "" : Ht.restore(c, () => false);
    let t = n.form && Reflect.get(n.form, Symbol.for("openai.lightweight-web.ultra-light.help-recovery"));
    if (typeof t == "function") {
      t(p, Ht.getSnapshot());
    }
    if (n.value !== e) {
      n.value = e;
    }
    je(n);
    ai(n);
    (e => {
      let t = Da(e);
      if (t && !t.running) {
        if (t.frame !== undefined) {
          window.cancelAnimationFrame(t.frame);
        }
        t.forceMeasure = true;
        t.run?.();
      }
    })(n);
    let a = Le();
    if (a && p.revision === 0 && c === "" && e === "") {
      a.emptyInitialRestoration = {
        prompt: n,
        revision: a.getSnapshot().revision
      };
    }
    l?.retire();
  };
  if (!t || i !== undefined || s || d || n.value !== "" || c === "") {
    g();
  } else {
    let e = Le();
    je(n);
    let a = () => {
      if (n.isConnected && Le() === e && Ht.getSnapshot().revision === p.revision && n.value === "") {
        g();
      }
    };
    t(n).then(a, a);
  }
  if (!o) {
    let e = Ht.getSnapshot().revision;
    document.addEventListener("web-mobile-conversation-state-settled", () => {
      if (!Ha()) {
        if (m && Ht.getSnapshot().revision === e && n.value === "" && Ht() === "" && Ht.readStored() === c) {
          n.value = Ht.restore(c, () => false);
          ai(n);
        }
        Ha(true);
      }
    }, {
      once: true
    });
  }
  (e => {
    let t = e.form;
    if (t?.hasAttribute("data-octane-native-draft-handoff")) {
      t.addEventListener("submit", n => {
        if (n.defaultPrevented || t.hasAttribute("data-octane-followup-captured-submit")) {
          return;
        }
        let a = (t._p ?? e.value).trim();
        let r = (e => {
          let t = e.elements.namedItem("conversationState");
          if (t instanceof HTMLInputElement) {
            try {
              let e = JSON.parse(t.value);
              if ((e => typeof e == "object" && !!e)(e) && typeof e.userMessageCount == "number" && Number.isSafeInteger(e.userMessageCount) && e.userMessageCount >= 0) {
                return e.userMessageCount;
              }
            } catch {}
          }
        })(t);
        if (a.length === 0 || r === undefined || t.hasAttribute("inert") || document.documentElement.hasAttribute("data-conversation-gated")) {
          return;
        }
        if (Ht() !== e.value) {
          Ht.set(e.value);
        }
        let i = Vt(a, r);
        (({
          serializedValue: e,
          storageKey: t,
          operationId: n,
          submittedPrompt: a,
          userMessageCount: r
        }) => {
          try {
            window.sessionStorage.setItem("oai/apps/lightweight-web/composerDraft/pendingNavigation/v1", JSON.stringify({
              expectedStoredDraft: e,
              ...(n ? {
                operationId: n
              } : {}),
              storageKey: t,
              submittedPrompt: a,
              userMessageCount: r
            }));
            Reflect.set(document, It, true);
            window.sessionStorage.removeItem("oai/apps/web-mobile/composerDraft/pendingNavigation/v1");
          } catch {}
        })(i);
        window.addEventListener("pageshow", () => (e => {
          let t = za();
          return t?.expectedStoredDraft === e.serializedValue && t.operationId === e.operationId && t.storageKey === e.storageKey && t.submittedPrompt === e.submittedPrompt && t.userMessageCount === e.userMessageCount && (xt(), true);
        })(i), {
          once: true
        });
      });
    }
  })(n);
  let h = Yt(() => {
    if (n.isConnected) {
      ai(n);
    }
  });
  Le()?.onRetire(h.cancel);
  n.addEventListener("input", e => {
    if (e.target === n) {
      ((e, t) => {
        if (Reflect.get(document, It) === true) {
          xt();
        }
        if (!t.isTrusted) {
          Ht.set(e.value);
          return;
        }
        let n = Le();
        let a = e.value;
        let r = n.getSnapshot().revision + 1;
        let i = (e => {
          let t = Ut(e);
          if (t) {
            return t;
          }
          let n;
          let a;
          let r;
          let i = Se();
          let o = () => {
            clearTimeout(a);
            clearTimeout(r);
            a = undefined;
            r = undefined;
            n = undefined;
          };
          let s = () => {
            let t = n;
            o();
            if (!t || Le() !== e || (i ? !Ae(i) : Se() !== undefined)) {
              return;
            }
            let a = e.getSnapshot();
            if (a.revision === t.revision && a.value === t.value) {
              Ht.persist(t.value);
            }
          };
          let l = {
            schedule: e => {
              n = e;
              clearTimeout(a);
              a = setTimeout(s, 200);
              r ??= setTimeout(s, 1000);
            },
            flush: s,
            cancel: o
          };
          Reflect.set(e, Ft, l);
          let d = e.subscribe(() => {
            let t = e.getSnapshot();
            if (t.revision !== l.writingRevision && (!n || t.revision !== n.revision || t.value !== n.value)) {
              o();
            }
          });
          let u = e.onRetire(() => {
            s();
            d();
            u();
            Reflect.deleteProperty(e, Ft);
          });
          return l;
        })(n);
        let o = i.writingRevision;
        i.writingRevision = r;
        try {
          Ht.set(a, false);
        } finally {
          i.writingRevision = o;
        }
        if (Le() !== n) {
          return;
        }
        let s = n.getSnapshot();
        if (s.revision === r && s.value === a) {
          if (e.form?.hasAttribute("data-logged-out")) {
            n.lastGuestEditRevision = r;
          }
          i.schedule(s);
        }
      })(n, e);
      h.schedule();
    }
  });
  window.addEventListener("pagehide", e => {
    h.cancel();
    Ut()?.flush();
    if (!e.persisted) {
      Oe(n);
    }
  });
  let f = n.form;
  let v = f?.querySelector("[data-r]");
  if (f?.hasAttribute("data-landing") && !f.hasAttribute("data-octane-conversation-followup") && v) {
    let e = window.location.pathname;
    let t = we(document.cookie);
    let a = document.documentElement.getAttribute("data-conversation-retry-owner");
    v.addEventListener("click", r => {
      if (!r.isTrusted || r.defaultPrevented || v.hidden || t === undefined) {
        return;
      }
      let i;
      let o = f.querySelector("[data-octane-native-sentinel-status]");
      let s = f.querySelector("[data-composer-submit]");
      let l = Qa();
      try {
        i = new URL(f.action);
      } catch {
        return;
      }
      let d = () => (() => {
        let e = ar.get(f)?.getSnapshot();
        return e === undefined || e.visible && (e.retryVisible || e.owner === undefined) && (e.freshRetry || e.onRetry === undefined);
      })() && o?.hidden === false && o.contains(v) && v.isConnected && f.isConnected && f.hasAttribute("data-landing") && !f.hasAttribute("data-octane-conversation-followup") && document.querySelector("[data-mobile-composer]") === f && n.form === f && f.querySelector("[data-mobile-composer-prompt]") === n && !n.disabled && !n.readOnly && !f.hasAttribute("inert") && !f.hasAttribute("data-octane-initial-submitting") && !f.hasAttribute("data-octane-native-image-upload-pending") && f.elements.namedItem("imageAttachments")?.value === "[]" && f.elements.namedItem("pendingImageUploads")?.value === "[]" && !l.hasPendingUpload && l.images.length === 0 && Qa() === l && !Reflect.has(f, Symbol.for("openai.lightweight-web.composer.image-draft-retirement")) && !document.documentElement.hasAttribute("data-conversation-gated") && !ln() && s?.type === "submit" && f.method === "post" && f.action === i.href && i.origin === window.location.origin && i.pathname === Mn("/conversation") && !i.hash && window.location.pathname === e && we(document.cookie) === t && document.documentElement.getAttribute("data-conversation-retry-owner") === a;
      if (d()) {
        try {
          let t = n.value;
          Ht.set(t);
          if ((t === "" ? window.localStorage.getItem(Bt()) !== null : Ht.readStored() !== t) || !Ua(f) || !d() || n.value !== t) {
            return;
          }
          window.location.assign(e);
        } catch {}
      }
    });
  }
  if (f?.hasAttribute("data-logged-out")) {
    let e = window.matchMedia("(min-width: 48rem)");
    let t = () => {
      if (n.isConnected && n.form === f) {
        if (f.hasAttribute("data-logged-out")) {
          ti(n);
        }
      } else {
        e.removeEventListener("change", t);
      }
    };
    e.addEventListener("change", t);
  }
};
var oi = "paid_search_landing";
var si = "paid_landing_path";
var li = ur;
var di = e => li(e)?.getSnapshot();
var ui = (e, t) => {
  let n = li(e);
  let a = n?.getSnapshot();
  if (n && a && (a === t || t.owner !== undefined && a.owner === t.owner)) {
    a.onClear?.();
    n.publish({
      ...a,
      owner: undefined,
      visible: false,
      retryVisible: false,
      freshRetry: false,
      onRetry: undefined,
      onClear: undefined
    });
  }
};
var ci = e => {
  li(e, true);
  return dr(e);
};
var mi = e => {
  let t = null;
  for (let n of e.split(";")) {
    let e = n.indexOf("=");
    if ((e < 0 ? n : n.slice(0, e)).trim() === "_account" && (e < 0 || t !== null || (t = n.slice(e + 1).trimEnd(), !t))) {
      return;
    }
  }
  return t;
};
var pi = () => new DOMException("Document identity changed", "AbortError");
var gi = () => {
  let e = pe();
  if (e) {
    return e;
  }
  let t = document;
  let n = Se();
  ve();
  let a = document.cookie;
  let r = we(a);
  let i = mi(a);
  let o = new AbortController();
  let {
    signal: s
  } = o;
  let l = () => o.abort(pi());
  let d = () => {
    if (s.aborted || t !== document) {
      return false;
    }
    let e = document.cookie;
    return i !== undefined && i === mi(e) && r !== undefined && r === we(e) && fe() && (n ? Ae(n) : document.documentElement.getAttribute("data-conversation-retry-owner") === null);
  };
  let u = () => {
    if (!d()) {
      l();
    }
  };
  for (let e of ["storage", "focus", "pageshow"]) {
    window.addEventListener(e, u, {
      signal: s
    });
  }
  document.addEventListener("visibilitychange", u, {
    signal: s
  });
  let c = Reflect.get(window, "cookieStore");
  if (c instanceof EventTarget) {
    c.addEventListener("change", u, {
      signal: s
    });
  }
  (() => {
    try {
      let e = Symbol.for("openai.lightweight-web.session.broadcast-channel");
      let t = Reflect.get(document, e);
      if (t) {
        return t;
      }
      let n = new window.BroadcastChannel("session");
      Reflect.set(document, e, n);
      return n;
    } catch {
      return;
    }
  })()?.addEventListener("message", ({
    data: e
  }) => {
    if (e === "session-changed" || e === "refresh") {
      l();
    }
  }, {
    signal: s
  });
  let m = {
    identity: n,
    selection: i ?? undefined,
    current: d,
    retire: l,
    signal: s,
    requestSignal: s
  };
  u();
  Reflect.set(document, Symbol.for("openai.lightweight-web.browser-document-identity"), m);
  return m;
};
var hi = (e, t) => typeof e == "string" && e.length <= t && ![...e].some(e => {
  let t = e.charCodeAt(0);
  return t < 32 && t !== 9 && t !== 10 && t !== 13 || t === 127;
}) && e.trim() || undefined;
var fi = (e, t = Date.now()) => {
  if (!(e => typeof e == "object" && !!e && !Array.isArray(e))(e) || typeof e.name != "string" || !["gpt-5-auto", "gpt-5-1-auto", "gpt-5-2-auto", "gpt-5-3-auto", "gpt-5-5-auto", "gpt-5-6-auto", "gpt-6-auto"].includes(e.name) || typeof e.resetsAfter != "string" || e.resetsAfter.length > 64 || !Number.isFinite(Date.parse(e.resetsAfter)) || Date.parse(e.resetsAfter) <= t) {
    return;
  }
  let n = hi(e.description, 4096);
  if (!n) {
    return;
  }
  let a = hi(e.title, 512);
  if (e.purchaseAction == null) {
    return {
      name: e.name,
      description: n,
      ...(a ? {
        title: a
      } : {}),
      resetsAfter: e.resetsAfter
    };
  } else {
    return undefined;
  }
};
var vi = q({
  parseConversationInteractiveState: () => _i
});
var bi = e => typeof e == "object" && !!e && !Array.isArray(e);
var yi = e => typeof e == "string" && e.length > 0 && e.length <= 256 && /^[A-Za-z0-9_-]+$/.test(e);
var wi = (e, t) => typeof e == "string" && e.trim() && e.length <= t ? e.trim() : undefined;
var ki = e => Array.isArray(e) && e.length <= 16 && e.every(e => bi(e) && wi(e.label, 120) && Array.isArray(e.values) && e.values.length <= 16 && e.values.every(e => typeof e == "string" && e.length <= 512)) && JSON.stringify(e).length <= 9000;
var _i = e => {
  if (!bi(e)) {
    return;
  }
  let {
    kind: t,
    conversationId: n,
    messageId: a,
    targetMessageId: r,
    title: i,
    description: o,
    recipient: s,
    allowTargetMessageId: l,
    denyTargetMessageId: d,
    requestId: u,
    fields: c,
    disclosure: m,
    connectionRequired: p,
    supported: g
  } = e;
  if (t !== "approval" && t !== "form" || !yi(n) || !yi(a) || !yi(r) || !wi(i, 240) || typeof o != "string" || o.length > 1024 || !wi(s, 256) || typeof g != "boolean" || p !== undefined && (p !== true || t !== "approval" || g) || l !== undefined && !yi(l) || d !== undefined && !yi(d) || u !== undefined && !yi(u) && (typeof u != "number" || !Number.isSafeInteger(u) || !(u >= 0)) || t === "form" && u === undefined || t === "approval" && g && !bi(m) || m !== undefined && (!bi(m) || !wi(m.connector, 1024) || m.operation !== undefined && !wi(m.operation, 240) || m.parameters !== undefined && (typeof m.parameters != "string" || m.parameters.length > 8192) || !ki(m.sensitiveData) || !ki(m.suspiciousData)) || c !== undefined && (!Array.isArray(c) || c.length > 8 || !c.every(e => bi(e) && typeof e.name == "string" && /^[A-Za-z_][A-Za-z0-9_]{0,63}$/.test(e.name) && wi(e.label, 120) && ["boolean", "number", "select", "text", "textarea"].includes(e.type) && typeof e.required == "boolean" && (e.integer === undefined || e.integer === true && e.type === "number") && (e.options === undefined || Array.isArray(e.options) && e.options.length <= 12 && e.options.every(e => wi(e, 120))) && ((e, t, n, a, r) => t === undefined || (e === "boolean" ? typeof t == "boolean" : e === "number" ? typeof t == "number" && Number.isFinite(t) && (!a || Number.isSafeInteger(t)) : typeof t == "string" && t.length <= (e === "textarea" ? 4000 : e === "text" ? 2048 : 120) && (!r || !!t.trim()) && (e !== "select" || n?.includes(t) === true)))(e.type, e.default, Array.isArray(e.options) ? e.options : undefined, e.integer === true, e.required === true)))) {
    return undefined;
  } else {
    return e;
  }
};
var Si = e => {
  if (typeof e != "string" || !e || /[\p{Cc}]/u.test(e)) {
    return false;
  }
  if (!e.includes("://")) {
    return /^[A-Za-z0-9][A-Za-z0-9_-]*$/.test(e);
  }
  try {
    let t = new URL(e);
    return t.protocol === "https:" && !t.username && !t.password;
  } catch {
    return false;
  }
};
var Ai = e => Array.isArray(e) && e.every(Si);
var Ii = e => Array.isArray(e) && e.every(e => typeof e == "string" && e.trim().length > 0);
var xi = e => Array.isArray(e) && e.every(Ai);
var Ei = (e, t) => typeof e == "number" && Number.isInteger(e) && e > 0 && e <= t;
var Li = e => {
  if (!Array.isArray(e) || e.length > 10) {
    throw Error("Invalid conversation image attachments");
  }
  return e.map(e => {
    if (typeof e != "object" || !e || Array.isArray(e) || typeof e.fileId != "string" || e.fileId.length === 0 || e.fileId.length > 256 || typeof e.name != "string" || e.name.length === 0 || e.name.length > 1024 || typeof e.mimeType != "string" || !e.mimeType.startsWith("image/") || e.mimeType.length > 256 || !Ei(e.size, 536870912) || !Ei(e.width, 65535) || !Ei(e.height, 65535)) {
      throw Error("Invalid conversation image attachment");
    }
    return {
      fileId: e.fileId,
      height: e.height,
      mimeType: e.mimeType,
      name: e.name,
      size: e.size,
      width: e.width
    };
  });
};
var Pi = e => {
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    throw Error("Invalid conversation image attachments");
  }
  return Li(t);
};
var Ri = Object.freeze("am.ar.bg-BG.bn-BD.bs-BA.ca-ES.cs-CZ.da-DK.de-DE.el-GR.en-US.es-419.es-ES.et-EE.fa.fi-FI.fr-CA.fr-FR.gu-IN.hi-IN.hr-HR.hu-HU.hy-AM.id-ID.is-IS.it-IT.ja-JP.ka-GE.kk.kn-IN.ko-KR.lt.lv-LV.mk-MK.ml.mn.mr-IN.ms-MY.my-MM.nb-NO.nl-NL.pa.pl-PL.pt-BR.pt-PT.ro-RO.ru-RU.sk-SK.sl-SI.so-SO.sq-AL.sr-RS.sv-SE.sw-TZ.ta-IN.te-IN.th-TH.tl.tr-TR.uk-UA.ur.vi-VN.zh-CN.zh-HK.zh-TW".split("."));
var Ci = Object.freeze({
  am: "አማርኛ",
  ar: "العربية",
  "bg-BG": "български",
  "bn-BD": "বাংলা",
  "bs-BA": "bosanski",
  "ca-ES": "català",
  "cs-CZ": "čeština",
  "da-DK": "dansk",
  "de-DE": "Deutsch",
  "el-GR": "Ελληνικά",
  "en-US": "English (US)",
  "es-419": "español (Latinoamérica)",
  "es-ES": "español (España)",
  "et-EE": "eesti",
  fa: "فارسی",
  "fi-FI": "suomi",
  "fr-CA": "français (Canada)",
  "fr-FR": "français (France)",
  "gu-IN": "ગુજરાતી",
  "hi-IN": "हिन्दी",
  "hr-HR": "hrvatski",
  "hu-HU": "magyar",
  "hy-AM": "հայերեն",
  "id-ID": "Indonesia",
  "is-IS": "íslenska",
  "it-IT": "italiano",
  "ja-JP": "日本語",
  "ka-GE": "ქართული",
  kk: "қазақ тілі",
  "kn-IN": "ಕನ್ನಡ",
  "ko-KR": "한국어",
  lt: "lietuvių",
  "lv-LV": "latviešu",
  "mk-MK": "македонски",
  ml: "മലയാളം",
  mn: "монгол",
  "mr-IN": "मराठी",
  "ms-MY": "Bahasa Melayu",
  "my-MM": "မြန်မာ",
  "nb-NO": "norsk bokmål",
  "nl-NL": "Nederlands",
  pa: "ਪੰਜਾਬੀ",
  "pl-PL": "polski",
  "pt-BR": "português (Brasil)",
  "pt-PT": "português (Portugal)",
  "ro-RO": "română",
  "ru-RU": "русский",
  "sk-SK": "slovenčina",
  "sl-SI": "slovenščina",
  "so-SO": "Soomaali",
  "sq-AL": "shqip",
  "sr-RS": "српски",
  "sv-SE": "svenska",
  "sw-TZ": "Kiswahili",
  "ta-IN": "தமிழ்",
  "te-IN": "తెలుగు",
  "th-TH": "ไทย",
  tl: "Tagalog",
  "tr-TR": "Türkçe",
  "uk-UA": "українська",
  ur: "اردو",
  "vi-VN": "Tiếng Việt",
  "zh-CN": "简体中文",
  "zh-HK": "繁體中文（香港）",
  "zh-TW": "繁體中文（台灣）"
});
var Mi = Object.freeze(["ar", "fa", "ur"]);
var Ti = [...Ri, "hi-Latn"].sort();
var Di = e => e === "hi-Latn" ? "Hinglish" : Ci[e];
var ji = e => {
  if (e === "en-US") {
    return "en-US";
  }
  let t = e.replaceAll("_", "-").toLowerCase();
  if (/^hi-latn(?:-|$)/.test(t)) {
    try {
      new Intl.Locale(t);
      return "hi-Latn";
    } catch {
      return null;
    }
  }
  if (t === "pa-arab" || t.startsWith("pa-arab-")) {
    return null;
  }
  if (t.startsWith("es-") && t !== "es-es" && t !== "es-419") {
    return "es-419";
  }
  let n = (() => {
    if (pn) {
      return pn;
    }
    let e = new Map();
    for (let t of Ti) {
      e.set(t.toLowerCase(), t);
    }
    for (let t of Ti) {
      let n = new Intl.Locale(t).language.toLowerCase();
      e.set(n, e.get(n) ?? t);
    }
    e.set("es", "es-ES");
    e.set("fr", "fr-FR");
    e.set("bn-in", "bn-BD");
    e.set("en-in", "en-US");
    e.set("ml-in", "ml");
    e.set("pa-guru", "pa");
    e.set("pa-guru-in", "pa");
    e.set("pt-ao", "pt-PT");
    e.set("pt-ch", "pt-PT");
    e.set("pt-cv", "pt-PT");
    e.set("pt-fr", "pt-PT");
    e.set("pt-gq", "pt-PT");
    e.set("pt-gw", "pt-PT");
    e.set("pt-lu", "pt-PT");
    e.set("pt-mo", "pt-PT");
    e.set("pt-mz", "pt-PT");
    e.set("pt-st", "pt-PT");
    e.set("pt-tl", "pt-PT");
    e.set("ur-in", "ur");
    e.set("zh-hant", "zh-TW");
    e.set("zh-hant-tw", "zh-TW");
    e.set("zh-hant-hk", "zh-HK");
    return pn = e;
  })();
  let a = n.get(t);
  if (a) {
    return a;
  }
  let r = null;
  let i = 0;
  for (let [e, a] of n) {
    if (e.length > i && t[e.length] === "-" && t.startsWith(e)) {
      i = e.length;
      r = a;
    }
  }
  return r;
};
var Oi = e => {
  let t = /^\/([^/]+)\/?$/.exec(e);
  if (t) {
    return ji(t[1] ?? "");
  } else {
    return null;
  }
};
var $i = e => e === "/" || Oi(e) !== null;
var qi = e => e !== "hi-Latn" && Mi.includes(e) ? "rtl" : "ltr";
var Ni = (e, t, n) => {
  if (e !== "contextual" || typeof t != "string" || typeof n != "string") {
    return {};
  }
  let a = t.trim();
  let r = n.replaceAll("_", "-").toLowerCase();
  let i = Ti.find(e => e.toLowerCase() === r);
  if (!a || Array.from(a).length > 140 || /[\p{Cc}\p{Zl}\p{Zp}]/u.test(a) || !i) {
    return {};
  } else {
    return {
      contextualBody: a,
      contextualBodyLocale: i
    };
  }
};
var Bi = e => {
  if (typeof e != "object" || !e) {
    return;
  }
  let t = e;
  if (t.variant !== "default" && t.variant !== "contextual" || t.ctaVariant != null && t.ctaVariant !== "control" && t.ctaVariant !== "google_first" || t.removeTitlePeriod != null && typeof t.removeTitlePeriod != "boolean" || t.intentSubtype != null && t.intentSubtype !== "create" && t.intentSubtype !== "edit") {
    return undefined;
  } else {
    return {
      ...Ni(t.variant, t.contextualBody, t.contextualBodyLocale),
      ...(t.ctaVariant === "control" || t.ctaVariant === "google_first" ? {
        ctaVariant: t.ctaVariant
      } : {}),
      ...(typeof t.removeTitlePeriod == "boolean" ? {
        removeTitlePeriod: t.removeTitlePeriod
      } : {}),
      ...(t.intentSubtype === "create" || t.intentSubtype === "edit" ? {
        intentSubtype: t.intentSubtype
      } : {}),
      variant: t.variant
    };
  }
};
var zi = ({
  contextualBody: e,
  contextualBodyLocale: t,
  ctaVariant: n,
  removeTitlePeriod: a,
  intentSubtype: r,
  variant: i
}) => ({
  ...Ni(i, e, t),
  ...(n ? {
    ctaVariant: n
  } : {}),
  ...(typeof a == "boolean" ? {
    removeTitlePeriod: a
  } : {}),
  ...(r ? {
    intentSubtype: r
  } : {}),
  variant: i
});
var Hi = e => typeof e == "string" && /^[A-Za-z0-9_-]{1,256}$/.test(e);
var Fi = e => /^[A-Za-z0-9_-]{1,256}$/.test(e) || e.length <= 2048 && /^[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)*(?:\*[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)*){1,2}$/.test(e);
var Ui = e => typeof e == "string" && e.trim() && e.length <= 4096 ? e.trim() : undefined;
var Wi = q({
  MAX_CONVERSATION_STATE_LENGTH: () => 262144,
  MAX_USER_MESSAGE_COUNT: () => 1000000,
  MAX_VISIBLE_MESSAGES: () => 24,
  acceptConversationRecipientId: () => no,
  clearDismissOnSendBeacons: () => To,
  createEmptyConversationState: () => Qi,
  getConversationId: () => Vi,
  getConversationTitle: () => so,
  getSharedConversationPresentationSource: () => ao,
  hasConversationGateAuthHandoff: () => Gi,
  hasMarkdownUserMessageFormat: () => Zi,
  isInitialConversationState: () => Yi,
  parseConversationImageAttachments: () => Pi,
  parseConversationState: () => eo,
  serializeConversationState: () => to
});
var Vi = e => {
  let t = e.match(/^\/u?c\/([^/]+)$/);
  if (t) {
    return decodeURIComponent(t[1]);
  } else {
    return null;
  }
};
var Ki = e => e === "file" || e === "image";
var Zi = (e, t) => {
  if (typeof e != "object" || !e || Array.isArray(e)) {
    return false;
  }
  let n = e;
  let a = n.serialization_metadata;
  if (typeof a != "object" || !a || Array.isArray(a)) {
    return false;
  }
  let r = a;
  return r.render_format === "markdown" && (r.custom_symbol_offsets === undefined || Array.isArray(r.custom_symbol_offsets) && (r.custom_symbol_offsets.length === 0 || ((e, t, n) => {
    if (!Array.isArray(e) || e.length === 0 || e.length > 8 || !n) {
      return false;
    }
    let a = t.system_hints;
    if (!Array.isArray(a)) {
      return false;
    }
    let r = 0;
    return e.every(e => {
      if (typeof e != "object" || !e || Array.isArray(e)) {
        return false;
      }
      let t = e;
      let i = t.startIndex ?? t.start_index;
      let o = t.endIndex ?? t.end_index;
      if (t.symbol !== "ecosystemMention" || typeof t.id != "string" || t.id.length > 256 || !/^(?:connector:[^\s]+|plugin:[^\s]+|plugin_[^@\s]+@[^@\s]+)$/u.test(t.id) || !a.includes(t.id) || !Number.isSafeInteger(i) || !Number.isSafeInteger(o)) {
        return false;
      }
      let s = i;
      let l = o;
      if (s < r || l <= s + 1 || l > n.length) {
        return false;
      }
      let d = n.slice(s, l);
      return !!d.startsWith("@") && !(d.length > 81) && !/[\r\n]/u.test(d) && !(r = l, 0);
    });
  })(r.custom_symbol_offsets, n, t)));
};
var Gi = e => e?.kind === "force_login" || e?.authAction !== "none" && (e?.authAction != null || e?.kind === "forbidden" || e?.kind === "rate_limited");
var Ji = 16384;
var Xi = 8192;
var Qi = () => ({
  messages: [],
  parentMessageId: "client-created-root",
  userMessageCount: 0
});
var Yi = e => e.backendConversationId == null && (e.sharedSource != null || e.emailContinuation != null || e.messages.length === 0 && e.parentMessageId === "client-created-root" && e.userMessageCount === 0);
var eo = e => {
  if (!e || e.length > 262144) {
    throw Error("Invalid conversation state");
  }
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    throw Error("Invalid conversation state");
  }
  if (!Mo(t) || !Co(t.parentMessageId) || !Array.isArray(t.messages) || typeof t.userMessageCount != "number" || !Number.isSafeInteger(t.userMessageCount) || t.userMessageCount < 0 || t.userMessageCount > 1000000) {
    throw Error("Invalid conversation state");
  }
  if (t.messages.length > 24) {
    throw Error("Conversation state contains too many messages");
  }
  let n = t.messages.map(co);
  if (t.workOrigin != null || t.workSelection != null || t.composerThinkingHint != null) {
    throw Error("Account conversation controls are unavailable");
  }
  let a;
  let r = t.backendConversationId;
  if (t.emailContinuation !== undefined) {
    let e = t.emailContinuation;
    if (!Mo(e) || Object.keys(e).length !== 2 || typeof e.envelope != "string" || e.envelope.length > 6000 || !/^v[12]\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]{43}$/.test(e.envelope) || typeof e.messageIdSeed != "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(e.messageIdSeed) || r != null || t.sharedSource != null) {
      throw Error("Invalid email continuation state");
    }
    a = {
      envelope: e.envelope,
      messageIdSeed: e.messageIdSeed
    };
  }
  if (r != null && !Co(r)) {
    throw Error("Invalid backend conversation ID");
  }
  if (r != null && t.sharedSource != null) {
    throw Error("Invalid shared conversation source");
  }
  let i = t.interactiveRequest == null ? undefined : Mo(t.interactiveRequest) && (t.interactiveRequest.kind === "approval" || t.interactiveRequest.kind === "form") && Co(t.interactiveRequest.conversationId) && Co(t.interactiveRequest.messageId) ? t.interactiveRequest : undefined;
  if (t.interactiveRequest != null && (!i || i.conversationId !== r || i.messageId !== t.parentMessageId)) {
    throw Error("Invalid conversation interactive request");
  }
  let o = t.asyncStatus;
  if (o != null && (typeof o != "number" || !Number.isInteger(o) || o < 1 || o > 7 || !r)) {
    throw Error("Invalid conversation async status");
  }
  let s = t.sharedSource == null ? undefined : io(t.sharedSource);
  let l = t.sharedPresentationSource == null ? undefined : ro(t.sharedPresentationSource);
  if (l && r == null) {
    throw Error("Invalid shared conversation presentation");
  }
  let d = t.sharedPolicy;
  if (d != null && (!s || !Mo(d) || d.canContinue !== false || d.notice !== "read_only" && d.notice !== "slack")) {
    throw Error("Invalid shared conversation policy");
  }
  return {
    ...(a ? {
      emailContinuation: a
    } : {}),
    ...(d ? {
      sharedPolicy: {
        canContinue: false,
        notice: d.notice
      }
    } : {}),
    ...(o ? {
      asyncStatus: o
    } : {}),
    ...(typeof r == "string" ? {
      backendConversationId: r
    } : {}),
    ...(t.fileUploadLimit == null ? {} : {
      fileUploadLimit: oo(t.fileUploadLimit)
    }),
    ...(i ? {
      interactiveRequest: i
    } : {}),
    messages: n,
    parentMessageId: t.parentMessageId,
    ...(t.safety == null ? {} : {
      safety: fo(t.safety)
    }),
    ...(s ? {
      sharedSource: s
    } : {}),
    ...(l ? {
      sharedPresentationSource: l
    } : {}),
    userMessageCount: t.userMessageCount
  };
};
var to = e => JSON.stringify({
  ...(!e.backendConversationId && e.emailContinuation ? {
    emailContinuation: e.emailContinuation
  } : {}),
  ...(e.sharedSource && e.sharedPolicy ? {
    sharedPolicy: e.sharedPolicy
  } : {}),
  ...(e.asyncStatus ? {
    asyncStatus: e.asyncStatus
  } : {}),
  ...(e.backendConversationId ? {
    backendConversationId: e.backendConversationId
  } : e.sharedSource ? {
    sharedSource: e.sharedSource
  } : {}),
  ...(e.fileUploadLimit ? {
    fileUploadLimit: e.fileUploadLimit
  } : {}),
  ...(e.interactiveRequest ? {
    interactiveRequest: e.interactiveRequest
  } : {}),
  ...(e.backendConversationId && e.sharedPresentationSource ? {
    sharedPresentationSource: e.sharedPresentationSource
  } : {}),
  messages: e.messages.filter(e => !e.isHidden).slice(-24).map(lo),
  parentMessageId: e.parentMessageId,
  ...(e.safety ? {
    safety: e.safety
  } : {}),
  userMessageCount: e.userMessageCount
});
var no = (e, t) => {
  if (!Co(t)) {
    throw Error("Invalid backend conversation ID");
  }
  let n = ao(e);
  let a = {
    ...e,
    backendConversationId: t,
    ...(n ? {
      sharedPresentationSource: n
    } : {})
  };
  delete a.sharedSource;
  delete a.sharedPolicy;
  delete a.emailContinuation;
  return a;
};
var ao = e => e.sharedPresentationSource ?? (!e.sharedSource || e.sharedSource.kind === "post" && e.sharedSource.id.startsWith("p_") ? undefined : {
  ...e.sharedSource,
  snapshotParentMessageId: e.parentMessageId
});
var ro = e => {
  if (!Mo(e) || !Co(e.snapshotParentMessageId)) {
    throw Error("Invalid shared conversation presentation");
  }
  let t = io(e);
  if (t.kind === "post" && t.id.startsWith("p_")) {
    throw Error("Prompt shares have no original conversation presentation");
  }
  return {
    ...t,
    snapshotParentMessageId: e.snapshotParentMessageId
  };
};
var io = e => {
  if (!Mo(e) || !Co(e.id) || e.kind !== "conversation" && e.kind !== "post" || e.kind === "post" && !/^[imtwp]_[0-9a-f]{32}$/.test(e.id)) {
    throw Error("Invalid shared conversation source");
  }
  if (e.kind === "post" && e.id.startsWith("m_") && e.viewedImageHash != null) {
    if (typeof e.viewedImageHash != "string" || !/^[a-f0-9]{64}$/.test(e.viewedImageHash)) {
      throw Error("Invalid shared image snapshot");
    }
    return {
      kind: "post",
      id: e.id,
      viewedImageHash: e.viewedImageHash
    };
  }
  return {
    kind: e.kind,
    id: e.id
  };
};
var oo = e => {
  if (!Mo(e) || typeof e.remaining != "number" || !Number.isSafeInteger(e.remaining) || e.remaining < 0 || e.remaining > 1000000 || e.resetAfter != null && (typeof e.resetAfter != "string" || e.resetAfter.length === 0 || e.resetAfter.length > 256)) {
    throw Error("Invalid file upload limit");
  }
  return {
    remaining: e.remaining,
    ...(typeof e.resetAfter == "string" ? {
      resetAfter: e.resetAfter
    } : {})
  };
};
var so = e => {
  let t = e.find(e => e.role === "user" && !e.isHidden)?.content.trim();
  if (t) {
    if (t.length > 48) {
      return `${t.slice(0, 45)}...`;
    } else {
      return t;
    }
  } else {
    return "New chat";
  }
};
var lo = e => {
  let t = Lo(e.approvedUrls, e.content);
  return {
    ...(t.length ? {
      approvedUrls: t
    } : {}),
    ...(e.attachments?.length ? {
      attachments: e.attachments.map(go)
    } : {}),
    ...(e.role === "user" && e.imagePickerFileId ? {
      imagePickerFileId: e.imagePickerFileId
    } : {}),
    content: e.content,
    ...(e.role === "user" && e.entityTarget ? {
      entityTarget: e.entityTarget
    } : {}),
    ...(e.promptEditingDisabled ? {
      promptEditingDisabled: true
    } : {}),
    ...(e.createdAt == null ? {} : {
      createdAt: e.createdAt
    }),
    ...(e.generatedImage ? {
      generatedImage: uo(e.generatedImage)
    } : {}),
    id: e.id,
    ...(e.role === "user" && e.maskedUploads?.length ? {
      maskedUploads: e.maskedUploads
    } : {}),
    ...(e.imageGenTombstone ? {
      imageGenTombstone: zi(e.imageGenTombstone)
    } : {}),
    ...(e.intervention ? {
      intervention: e.intervention
    } : {}),
    ...(e.reasoningSummary ? {
      reasoningSummary: e.reasoningSummary
    } : {}),
    ...(e.reasoningItems?.length ? {
      reasoningItems: e.reasoningItems
    } : {}),
    ...(e.reasoningItemIcons?.some(e => e.length) ? {
      reasoningItemIcons: e.reasoningItemIcons
    } : {}),
    ...(e.reasoningKeepInline === true ? {
      reasoningKeepInline: true
    } : {}),
    ...(e.role === "user" && e.renderFormat === "markdown" ? {
      renderFormat: "markdown"
    } : {}),
    role: e.role
  };
};
var uo = e => ({
  alt: e.alt,
  assetPointer: e.assetPointer,
  fileId: e.fileId,
  ...(e.generationId ? {
    generationId: e.generationId
  } : {}),
  height: e.height,
  ...(e.title === undefined ? {} : {
    title: e.title
  }),
  ...(e.watermarkedFileId === undefined ? {} : {
    watermarkedFileId: e.watermarkedFileId
  }),
  width: e.width
});
var co = e => {
  if (!Mo(e) || !Co(e.id) || e.role !== "assistant" && e.role !== "user" || e.generatedImage != null && e.role !== "assistant" || e.imagePickerFileId != null && (e.role !== "user" || typeof e.imagePickerFileId != "string" || !Fi(e.imagePickerFileId) || e.attachments != null || e.fileAttachmentNames != null || e.maskedUploads != null) || e.entityTarget != null && (e.role !== "user" || typeof e.entityTarget != "string" || !e.entityTarget.trim() || e.entityTarget.length > 4096) || e.maskedUploads != null && (e.role !== "user" || !Array.isArray(e.maskedUploads) || e.maskedUploads.length === 0 || !e.maskedUploads.every(Ki)) || e.reasoningItems != null && (e.role !== "assistant" || !Ii(e.reasoningItems)) || e.reasoningItemIcons != null && (e.role !== "assistant" || !xi(e.reasoningItemIcons) || !Array.isArray(e.reasoningItems) || e.reasoningItemIcons.length !== e.reasoningItems.length) || e.reasoningKeepInline != null && (e.role !== "assistant" || e.reasoningKeepInline !== true) || e.imageGenTombstone != null && (e.role !== "assistant" || e.content !== "" || e.generatedImage != null || Bi(e.imageGenTombstone) == null) || typeof e.content != "string" || e.createdAt != null && (typeof e.createdAt != "number" || !Number.isFinite(e.createdAt) || e.createdAt < 0 || e.createdAt > 8640000000000000) || e.content.length > 131072) {
    throw Error("Invalid conversation message");
  }
  let t = Bi(e.imageGenTombstone);
  return {
    ...(e.approvedUrls == null ? {} : {
      approvedUrls: Eo(e.approvedUrls, e.content)
    }),
    ...(e.attachments == null ? {} : {
      attachments: Li(e.attachments)
    }),
    ...(typeof e.imagePickerFileId == "string" ? {
      imagePickerFileId: e.imagePickerFileId
    } : {}),
    content: e.content,
    ...(typeof e.entityTarget == "string" ? {
      entityTarget: e.entityTarget
    } : {}),
    ...(e.promptEditingDisabled === true ? {
      promptEditingDisabled: true
    } : {}),
    ...(typeof e.createdAt == "number" ? {
      createdAt: e.createdAt
    } : {}),
    ...(e.generatedImage == null ? {} : {
      generatedImage: mo(e.generatedImage)
    }),
    id: e.id,
    ...(Array.isArray(e.maskedUploads) ? {
      maskedUploads: e.maskedUploads
    } : {}),
    ...(t ? {
      hideActions: true,
      imageGenTombstone: t
    } : {}),
    ...(e.intervention == null ? {} : {
      intervention: ho(e.intervention)
    }),
    ...(e.reasoningSummary == null ? {} : {
      reasoningSummary: po(e.reasoningSummary)
    }),
    ...(Ii(e.reasoningItems) ? {
      reasoningItems: e.reasoningItems.map(e => e.trim())
    } : {}),
    ...(xi(e.reasoningItemIcons) ? {
      reasoningItemIcons: e.reasoningItemIcons
    } : {}),
    ...(e.reasoningKeepInline === true ? {
      reasoningKeepInline: true
    } : {}),
    ...(e.role === "user" && e.renderFormat === "markdown" ? {
      renderFormat: "markdown"
    } : {}),
    role: e.role
  };
};
var mo = e => {
  if (!Mo(e) || typeof e.alt != "string" || e.alt.length > 1024 || typeof e.assetPointer != "string" || !/^sediment:\/\/file[-_][A-Za-z0-9_-]+$/.test(e.assetPointer) || !Co(e.fileId) || e.fileId !== e.assetPointer.slice(11) || typeof e.height != "number" || !Number.isSafeInteger(e.height) || e.height <= 0 || e.height > 65535 || e.title != null && (typeof e.title != "string" || e.title.length > 1024) || e.watermarkedFileId != null && (typeof e.watermarkedFileId != "string" || e.watermarkedFileId.length > 256 || !/^[A-Za-z0-9_-]+#file[-_][A-Za-z0-9_-]+#wm$/.test(e.watermarkedFileId)) || typeof e.width != "number" || !Number.isSafeInteger(e.width) || e.width <= 0 || e.width > 65535) {
    throw Error("Invalid generated conversation image");
  }
  return {
    alt: e.alt,
    assetPointer: e.assetPointer,
    fileId: e.fileId,
    ...(Hi(e.generationId) ? {
      generationId: e.generationId
    } : {}),
    height: e.height,
    ...(typeof e.title == "string" ? {
      title: e.title
    } : {}),
    ...(typeof e.watermarkedFileId == "string" ? {
      watermarkedFileId: e.watermarkedFileId
    } : {}),
    width: e.width
  };
};
var po = e => {
  if (typeof e != "string" || e.trim().length === 0) {
    throw Error("Invalid conversation reasoning summary");
  }
  return e.trim();
};
var go = ({
  fileId: e,
  height: t,
  mimeType: n,
  name: a,
  size: r,
  width: i
}) => ({
  fileId: e,
  height: t,
  mimeType: n,
  name: a,
  size: r,
  width: i
});
var ho = e => {
  if (!Mo(e)) {
    throw Error("Invalid message intervention");
  }
  let t = e.metadata;
  if (t != null && !Mo(t)) {
    throw Error("Invalid moderation metadata");
  }
  let n = t?.protectionType;
  if (n != null && n !== "bio" && n !== "cyber" && n !== "wellbeing") {
    throw Error("Invalid moderation protection type");
  }
  return {
    ...(e.blocked === true ? {
      blocked: true
    } : {}),
    ...(e.disclaimers == null ? {} : {
      disclaimers: xo(e.disclaimers, 8, Ji)
    }),
    ...(e.flagged === true ? {
      flagged: true
    } : {}),
    ...(t ? {
      metadata: {
        ...(t.modelIncompatibility === true ? {
          modelIncompatibility: true
        } : {}),
        ...(n ? {
          protectionType: n
        } : {}),
        ...(t.safetyLimited === true ? {
          safetyLimited: true
        } : {}),
        ...(typeof t.safetyPluginBlockReason == "string" ? {
          safetyPluginBlockReason: Po(t.safetyPluginBlockReason, Ji)
        } : {})
      }
    } : {}),
    ...(typeof e.notice == "string" ? {
      notice: Po(e.notice, Ji)
    } : {})
  };
};
var fo = e => {
  if (!Mo(e)) {
    throw Error("Invalid conversation safety state");
  }
  let t = fi(e.modelLimitNotice);
  return {
    ...(t ? {
      modelLimitNotice: t
    } : {}),
    ...(e.beacons == null ? {} : {
      beacons: ko(e.beacons)
    }),
    ...(e.crisis == null ? {} : {
      crisis: bo(e.crisis)
    }),
    ...(e.dismissedInterventionIds == null ? {} : {
      dismissedInterventionIds: Io(e.dismissedInterventionIds, 32)
    }),
    ...(e.gate == null ? {} : {
      gate: vo(e.gate)
    })
  };
};
var vo = e => {
  if (!Mo(e) || !Ro(e.kind) || typeof e.title != "string") {
    throw Error("Invalid conversation gate");
  }
  let t = e.learnMore;
  if (t != null && (!Mo(t) || typeof t.href != "string" || typeof t.label != "string")) {
    throw Error("Invalid conversation gate learn-more action");
  }
  return {
    ...(e.authAction === "primary" || e.authAction === "secondary" || e.authAction === "none" ? {
      authAction: e.authAction
    } : {}),
    ...(typeof e.body == "string" ? {
      body: Po(e.body, Ji)
    } : {}),
    kind: e.kind,
    ...(Mo(t) ? {
      learnMore: {
        href: Po(t.href, Xi),
        label: Po(t.label, Ji)
      }
    } : {}),
    ...(typeof e.retryAfter == "string" ? {
      retryAfter: Po(e.retryAfter, Ji)
    } : {}),
    ...(e.retryable === true ? {
      retryable: true
    } : {}),
    ...(e.kind === "stream_error" && e.retryable === true && Mo(e.requirementsRecovery) && typeof e.requirementsRecovery.automaticRetryAllowed == "boolean" ? {
      requirementsRecovery: {
        automaticRetryAllowed: e.requirementsRecovery.automaticRetryAllowed
      }
    } : {}),
    title: Po(e.title, Ji)
  };
};
var bo = e => {
  if (!Mo(e) || !Co(e.id) || typeof e.title != "string" || typeof e.text != "string" || !Array.isArray(e.resources) || e.resources.length > 16) {
    throw Error("Invalid crisis intervention");
  }
  return {
    id: e.id,
    resources: e.resources.map(yo),
    text: Po(e.text, Ji),
    title: Po(e.title, Ji)
  };
};
var yo = e => {
  if (!Mo(e) || typeof e.name != "string" || !Array.isArray(e.actions) || e.actions.length > 8) {
    throw Error("Invalid crisis resource");
  }
  return {
    actions: e.actions.map(wo),
    ...(typeof e.description == "string" ? {
      description: Po(e.description, Ji)
    } : {}),
    name: Po(e.name, Ji)
  };
};
var wo = e => {
  if (!Mo(e) || e.kind !== "call" && e.kind !== "chat" && e.kind !== "text" && e.kind !== "url" || typeof e.href != "string" || typeof e.label != "string") {
    throw Error("Invalid crisis resource action");
  }
  return {
    href: Po(e.href, Xi),
    kind: e.kind,
    label: Po(e.label, Ji)
  };
};
var ko = e => {
  if (!Array.isArray(e) || e.length > 8) {
    throw Error("Invalid Beacon interventions");
  }
  return e.map(_o);
};
var _o = e => {
  if (!Mo(e) || !Co(e.id) || e.placement !== "banner" && e.placement !== "modal" || typeof e.title != "string" || !Array.isArray(e.actions) || e.actions.length > 8) {
    throw Error("Invalid Beacon intervention");
  }
  return {
    actions: e.actions.map(Ao),
    ...(typeof e.appInstallDeepLinkId == "string" ? {
      appInstallDeepLinkId: Po(e.appInstallDeepLinkId, 256)
    } : {}),
    ...(e.appInstallHandoffEligible === true ? {
      appInstallHandoffEligible: true
    } : {}),
    ...(typeof e.appInstallSingularSubcampaign == "string" && e.appInstallSingularSubcampaign.length <= 64 ? {
      appInstallSingularSubcampaign: e.appInstallSingularSubcampaign
    } : {}),
    ...(e.placement !== "banner" || e.bannerDesign !== "default" && e.bannerDesign !== "composer" && e.bannerDesign !== "eyebrow_composer" ? {} : {
      bannerDesign: e.bannerDesign
    }),
    beaconId: Co(e.beaconId) ? e.beaconId : e.id,
    trackingId: typeof e.trackingId == "string" ? e.trackingId : undefined,
    ...(typeof e.beaconName == "string" && e.beaconName.length <= 256 ? {
      beaconName: e.beaconName
    } : {}),
    ...(typeof e.description == "string" ? {
      description: Po(e.description, Ji)
    } : {}),
    ...(e.descriptionFormat === "markdown" ? {
      descriptionFormat: "markdown"
    } : {}),
    ...(e.dismissOnSend === true ? {
      dismissOnSend: true
    } : {}),
    id: e.id,
    ...(typeof e.imageAlt == "string" ? {
      imageAlt: Po(e.imageAlt, Ji)
    } : {}),
    ...(typeof e.imageUrl == "string" ? {
      imageUrl: Po(e.imageUrl, Xi)
    } : {}),
    ...(typeof e.imageUrlDark == "string" ? {
      imageUrlDark: Po(e.imageUrlDark, Xi)
    } : {}),
    ...(e.placement === "banner" && e.informationalLink != null ? {
      informationalLink: So(e.informationalLink)
    } : {}),
    placement: e.placement,
    showTiming: e.showTiming === "wait_until_conversation_refresh" ? "wait_until_conversation_refresh" : "immediate",
    title: Po(e.title, Ji)
  };
};
var So = e => {
  if (!Mo(e) || !Co(e.id) || typeof e.label != "string" || !e.label.trim() || typeof e.url != "string" || !e.url.startsWith("https:") || !ot(e.url)) {
    throw Error("Invalid Beacon informational link");
  }
  return {
    id: Po(e.id, 256),
    label: Po(e.label, Ji),
    url: Po(e.url, Xi)
  };
};
var Ao = e => {
  if (!Mo(e) || !Co(e.id) || e.kind !== "dismiss" && e.kind !== "open_url" && e.kind !== "open_local_url" || typeof e.label != "string" || e.style !== "primary" && e.style !== "secondary") {
    throw Error("Invalid Beacon action");
  }
  if ((e.kind === "open_url" || e.kind === "open_local_url") && typeof e.url != "string") {
    throw Error("Invalid Beacon URL action");
  }
  return {
    ...(e.appearance === "blue" ? {
      appearance: "blue"
    } : {}),
    id: e.id,
    kind: e.kind,
    label: Po(e.label, Ji),
    style: e.style,
    ...(typeof e.url == "string" ? {
      url: Po(e.url, Xi)
    } : {})
  };
};
var Io = (e, t) => {
  if (!Array.isArray(e) || e.length > t || !e.every(Co)) {
    throw Error("Invalid intervention identifiers");
  }
  return [...new Set(e)];
};
var xo = (e, t, n) => {
  if (!Array.isArray(e) || e.length > t) {
    throw Error("Invalid conversation state list");
  }
  return [...new Set(e.map(e => Po(e, n)))];
};
var Eo = (e, t) => {
  if (!Array.isArray(e) || e.length > 256) {
    throw Error("Invalid conversation state list");
  }
  return Lo(e.map(e => Po(e, Xi)), t);
};
var Lo = (e, t) => [...new Set(e ?? [])].map(e => ({
  approvedUrl: e,
  index: t.indexOf(e)
})).filter(({
  index: e
}) => e !== -1).sort((e, t) => e.index - t.index).slice(0, 64).map(({
  approvedUrl: e
}) => e);
var Po = (e, t) => {
  if (typeof e != "string" || e.length > t) {
    throw Error("Invalid conversation state value");
  }
  return e;
};
var Ro = e => e === "conversation_disabled" || e === "forbidden" || e === "force_login" || e === "rate_limited" || e === "send_blocked" || e === "stream_error";
var Co = e => typeof e == "string" && e.length > 0 && e.length <= 256;
var Mo = e => typeof e == "object" && !!e && !Array.isArray(e);
var To = e => {
  let t = e.safety?.beacons;
  if (e.safety?.modelLimitNotice || t?.some(e => e.dismissOnSend)) {
    return {
      ...e,
      safety: {
        ...e.safety,
        beacons: t?.filter(e => !e.dismissOnSend),
        modelLimitNotice: undefined
      }
    };
  } else {
    return e;
  }
};
var Do = new WeakMap();
var jo = e => gn?.[0] === e ? gn[1] : undefined;
var Oo = (e, t, n) => {
  let a = gn;
  gn = t === undefined ? undefined : [e, t];
  try {
    n();
  } finally {
    gn = a;
  }
};
var $o = (e, t) => {
  if (t >= 0 && t < Infinity && t < (Do.get(e) ?? Infinity)) {
    Do.set(e, t);
  }
};
var qo = (e, t) => {
  let n = Do.get(e) ?? t;
  Do.delete(e);
  return n;
};
var No = e => Do.delete(e);
var Bo = () => typeof HTMLElement !== "undefined" && "popover" in HTMLElement.prototype && typeof HTMLElement.prototype.showPopover == "function" && typeof CSS !== "undefined" && typeof CSS.supports == "function" && CSS.supports("selector(:popover-open)");
var zo = e => {
  try {
    return e.matches(":popover-open");
  } catch {
    return e.hasAttribute("popover") && getComputedStyle(e).display !== "none";
  }
};
var Ho = e => {
  if (e?.isConnected && e.hasAttribute("popover") && typeof e.hidePopover == "function" && zo(e)) {
    try {
      e.hidePopover();
    } catch (e) {
      if (!(e instanceof DOMException) || e.name !== "InvalidStateError" && e.name !== "NotSupportedError") {
        throw e;
      }
    }
  }
};
var Fo = Symbol.for("openai.lightweight-web.composer.automatic-focus");
var Uo = ["pointerdown", "keydown", "beforeinput", "input", "blur"];
var Wo = e => e[Fo]?.();
var Vo = (e, t) => {
  let n = e.querySelector("[data-mobile-composer-prompt]");
  let a = e.querySelector("#mobile-shell-sidebar-popover");
  if (n != null && !n.disabled && n.closest("[hidden],[inert]") == null && e.querySelector("[data-sidebar-open]") == null && (a == null || !zo(a))) {
    Wo(n);
    n.focus(t);
  }
};
var Ko = e => {
  let t = e.ownerDocument.defaultView;
  if (t == null) {
    return;
  }
  let n = t => {
    if (t.code !== "Space" && t.key !== "Enter" && (!t.metaKey || t.key === "v") && !(e => e != null && (["INPUT", "TEXTAREA", "SELECT"].includes(e.tagName) || !!e.getAttribute("contenteditable")))(e.ownerDocument.activeElement)) {
      e.focus();
    }
  };
  t.addEventListener("keypress", n);
  return () => t.removeEventListener("keypress", n);
};
var Zo = e => {
  if (!e) {
    return false;
  }
  let t = document.documentElement;
  let n = t.getAttribute("data-privacy-consent-action");
  let a = t.getAttribute("data-privacy-consent-analytics");
  let r = n === "accept" || n === "reject";
  let i = n === "resolved";
  return n !== "pending" && !e.globalPrivacyControlEnabled && t.getAttribute("data-privacy-consent-gpc") !== "true" && (r ? a === "true" : i ? a === "true" || a === "default" : e.consent.analytics ?? !e.isConsentRequired) && !document.querySelector("dialog[data-cookie-consent][open]");
};
var Go = (e = document.cookie) => {
  let t = e?.match(/(?:^|;\s*)oai-did=([^;]*)/)?.[1];
  if (t) {
    try {
      let e = decodeURIComponent(t);
      if (e.length <= 256) {
        return e;
      } else {
        return undefined;
      }
    } catch {
      return;
    }
  }
};
var Jo = e => {
  hn = e;
  if (typeof document !== "undefined") {
    Reflect.set(document, Symbol.for("openai.lightweight-web.page-session-id"), e);
  }
};
var Xo = () => {
  let e = typeof document === "undefined" ? hn : Reflect.get(document, Symbol.for("openai.lightweight-web.page-session-id")) ?? hn;
  if (e === undefined && typeof document !== "undefined") {
    let t = hr();
    if (t) {
      try {
        let n = JSON.parse(t.textContent ?? "null");
        if ((n?.kind === "home" || n?.kind === "conversation") && typeof n.sessionId == "string" && n.sessionId) {
          e = n.sessionId;
        }
      } catch {}
    }
  }
  if (!e) {
    throw Error("Page session has not been initialized");
  }
  return {
    "OAI-Session-Id": e
  };
};
var Qo = () => fn?.has(Go() ?? "") ?? false;
var Yo = e => {
  let t = Go();
  if (!t || fn?.has(t)) {
    return;
  }
  (fn ??= new Set()).add(t);
  let n = {
    kind: "prepare_refresh_opportunity",
    reason: e,
    occurredAt: new Date().toISOString()
  };
  let a = document;
  let r = Se();
  let i = JSON.stringify(Xo());
  let o = location.href;
  let s = () => {
    if (document === a && Go() === t && JSON.stringify(Xo()) === i && JSON.stringify(Se()) === JSON.stringify(r) && (!r || Ae(r))) {
      try {
        vn?.(n, o);
      } catch {}
    }
  };
  if (vn) {
    s();
  } else {
    (bn ??= []).push(s);
  }
};
var es = Symbol.for("openai.lightweight-web.shared-reply-recovery-reporting");
var ts = () => {
  let e = Reflect.get(document, es);
  if (!e) {
    e = {
      pending: [],
      reported: new Set()
    };
    Reflect.set(document, es, e);
  }
  return e;
};
var ns = e => {
  let t = new Set();
  return (n, a) => {
    try {
      let r = ts();
      let i = e.operationId ? r.reported : t;
      let o = `${e.transport}:${e.operationId ?? "unknown"}:${n}:${a}`;
      if (i.has(o) || i.size >= 512) {
        return;
      }
      i.add(o);
      let s = {
        ...e,
        documentBuild: "prod-f7b9425146b125904a7ffbf0bd29aff4356b36f5",
        kind: "shared_reply_recovery",
        stage: n,
        reason: a,
        occurredAt: new Date().toISOString()
      };
      if (r.report) {
        r.report(s);
      } else if (r.pending.length < 32) {
        r.pending.push(s);
      }
    } catch {}
  };
};
var as = (e, t) => {
  let n;
  let a = false;
  K(() => import(j("./shared-reply-recovery-availability-CCrPldJ8.js")).then(r => {
    if (!a) {
      n = r.observeSharedReplyRecoveryAvailability(e, t);
    }
  }), [], import.meta.url).catch(() => {});
  return () => {
    a = true;
    n?.();
  };
};
var rs = e => /[\u0000-\u001f\u007f]/.test(e);
var is = "c_id";
var os = "c_crid";
var ss = "c_agid";
var ls = "c_kwid";
var ds = (e, t, {
  includeCampaignId: n = false
} = {}) => {
  if (n) {
    let n = function (e) {
      let t = e.getAll(is);
      if (t.length !== 1) {
        return null;
      }
      let n = t[0];
      if (n.length > 0 && n === n.trim() && n.length <= 160) {
        return n;
      } else {
        return null;
      }
    }(t);
    if (n != null) {
      e.set(is, n);
    }
  }
  let a = C(t);
  if (a != null) {
    e.set(os, a);
  }
  let r = M(t);
  if (r != null) {
    e.set(ss, r);
  }
  if (t.getAll("utm_source").join() === "google" && ["paid_search", "paidsearch_nonbrand"].includes(t.getAll("utm_medium").join())) {
    let n = function (e) {
      let t = e.getAll(ls);
      if (t.length === 1 && /^kwd-[0-9]{1,124}$/.test(t[0])) {
        return t[0];
      } else {
        return null;
      }
    }(t);
    if (n != null) {
      e.set(ls, n);
    }
  }
};
var us = e => e.toLowerCase().replace(/\.+$/, "");
var cs = (e, t) => {
  if (e) {
    try {
      let n = new URL(e);
      if (n.protocol !== "http:" && n.protocol !== "https:") {
        return;
      }
      let a = us(n.hostname);
      if ((e => e.length <= 253 && !e.startsWith(".") && !e.endsWith(".") && /^[a-z0-9.-]+$/.test(e))(a) && a !== us(t.hostname)) {
        return a;
      } else {
        return undefined;
      }
    } catch {
      return;
    }
  }
};
var ms = e => e && !rs(e) ? e : undefined;
var ps = (e, t, n, a) => {
  let r = t => ((e, t, n = 256) => {
    let a = e.getAll(t);
    if (a.length !== 1) {
      return;
    }
    let r = a[0]?.trim();
    if (r && r.length <= n && !rs(r)) {
      return r;
    } else {
      return undefined;
    }
  })(e.searchParams, t);
  let i = e.pathname || "/";
  let o = r("utm_source");
  let s = r("utm_medium");
  let l = r("utm_campaign");
  let d = r("utm_content");
  let u = r("utm_term");
  let c = ms(C(e.searchParams));
  let m = ms(M(e.searchParams));
  let p = r("notification_id");
  let g = r("notification_channel_id");
  let h = r("entry_id");
  let f = r("deep_link_id");
  return {
    schemaVersion: 1,
    capturedAt: t.toISOString(),
    webSurface: "lightweight_web",
    pathname: i.slice(0, 2048),
    ...(o ? {
      utmSource: o
    } : {}),
    ...(s ? {
      utmMedium: s
    } : {}),
    ...(l ? {
      utmCampaign: l
    } : {}),
    ...(d ? {
      utmContent: d
    } : {}),
    ...(u ? {
      utmTerm: u
    } : {}),
    ...(c ? {
      campaignCreativeId: c
    } : {}),
    ...(m ? {
      adGroupId: m
    } : {}),
    ...(p ? {
      notificationId: p
    } : {}),
    ...(g ? {
      notificationChannelId: g
    } : {}),
    ...(h ? {
      entryId: h
    } : {}),
    ...(f ? {
      deepLinkId: f
    } : {}),
    ...(a ? {
      referrerHostname: a
    } : {}),
    clickIdParameterNames: n.sort()
  };
};
var gs = e => e === "slow-2g" || e === "2g" || e === "3g" || e === "4g";
var hs = () => {
  let e = navigator.connection?.effectiveType;
  if (gs(e)) {
    return e;
  } else {
    return "unknown";
  }
};
var fs = () => ({
  "x-web-mobile-connectivity-effective-type": hs()
});
var vs = () => {
  let e = navigator.connection?.saveData;
  if (e === true) {
    return "on";
  } else if (e === false) {
    return "off";
  } else {
    return "unknown";
  }
};
var bs = () => "octane";
var ys = () => ({
  "x-web-mobile-document-renderer": "octane"
});
var ws = ["gclid", "gbraid", "fbclid", "rdt_cid", "ttclid", "li_fat_id", "msclkid", "oppref", "im_ref", "wbraid"];
var ks = e => ws.filter(t => {
  let n = e.get(t);
  return n != null && n.trim().length > 0;
});
var _s = new Set([...yt, "account_selector", "login_hint", "historysearchquery", "iab_origin_stable_id", "iab_handoff_id", "google_handoff", "iab_content"]);
var Ss = new Set([..._s, ...ws]);
var As = /^[A-Za-z0-9][A-Za-z0-9._:-]{0,63}$/;
var Is = /^[A-Za-z0-9._-]{1,2048}$/u;
var xs = e => {
  if (typeof e != "string") {
    return;
  }
  let t = e.trim();
  if (As.test(t)) {
    return t;
  } else {
    return undefined;
  }
};
var Es = () => {
  let e = document.documentElement.dataset.workerVersionOverride;
  if (e) {
    return {
      "Cloudflare-Workers-Version-Overrides": e
    };
  } else {
    return {};
  }
};
var Ls = () => {
  let e = xs(document.documentElement.dataset.workerVersionId);
  let t = document.documentElement.dataset.conversationDocumentAffinity;
  return {
    ...(e ? {
      "X-Web-Mobile-Document-Worker-Version": e
    } : {}),
    ...(t && Is.test(t) ? {
      "X-Web-Mobile-Conversation-Document-Affinity": t
    } : {})
  };
};
var Ps = (e = document.cookie, t = Se() ?? null, n = false, a = false) => {
  let r = Go(e);
  let i = mi(e);
  let o = we(e);
  if (!!n && !(t ? !Ae(t) : document.documentElement.getAttribute("data-conversation-retry-owner") !== null) && o !== undefined && i !== undefined && (!a || i === null || !(i.length > 4096)) && !!r && !(r.length > 256)) {
    return {
      document,
      owner: t ?? undefined,
      sessionEpoch: o,
      deviceId: r,
      selectedAccount: i
    };
  }
};
var Rs = e => e.document === document && (e.owner ? Ae(e.owner) : document.documentElement.getAttribute("data-conversation-retry-owner") === null) && e.sessionEpoch === we(document.cookie) && e.deviceId === Go() && e.selectedAccount === mi(document.cookie);
var Cs = () => ({
  ...fs(),
  "x-web-mobile-document-renderer": "octane",
  ...Xo()
});
var Ms = (e, t, n, a = Cs()) => Ts(e, t, n, a);
var Ts = (e, t, n, a) => fetch(Mn(e), {
  body: t,
  credentials: "include",
  headers: {
    "content-type": "application/json",
    ...a,
    ...Ls(),
    ...Es()
  },
  keepalive: true,
  method: "POST",
  ...n
}).catch(() => {});
var Ds = (e = window.location.href, t) => {
  let n = new URL(e);
  n.hash = "";
  for (let [e] of n.searchParams) {
    if (t.has(e.toLowerCase())) {
      n.searchParams.set(e, "<redacted>");
    }
  }
  return n.href;
};
var js = (e, t = false) => !document.prerendering && (t || document.visibilityState === "visible") && e.pageViewInteractionSeen !== false;
var Os = (e, t = false) => {
  if (e.pageViewInteractionSeen === true) {
    if (!t) {
      return;
    }
    if (e.lastReportedLocationKey !== undefined) {
      e.pageViewOnReady?.(true);
      return;
    }
  }
  e.pageViewInteractionSeen = true;
  e.pageViewNotify?.(t);
  let n = e.pageViewInteractionCallbacks;
  if (n) {
    delete e.pageViewInteractionCallbacks;
    for (let e of n) {
      e();
    }
  }
};
var $s = (e, t) => {
  if (e.lastReportedLocationKey !== undefined) {
    e.lastReportedLocationKey = `${t.pathname}${t.search}${t.hash}`;
  }
};
var qs = e => {
  if (!e) {
    return "";
  }
  try {
    return Ds(e, _s);
  } catch {
    return "";
  }
};
var Ns = () => document._lightweightWebPageView ??= {};
var Bs = () => Ns().initialEntryUrl ??= performance.getEntriesByType?.("navigation")[0]?.name || window.location.href;
var zs = () => {
  Bs();
  return Ns().clientState ??= {};
};
var Hs = (e, t, n, a) => {
  let r = new URL(e);
  return {
    ...ps(r, new Date(n), ks(r.searchParams), cs(t, r)),
    authHistory: R(a === false),
    navigation: true
  };
};
var Fs = (e, t, n, a) => {
  let r = t?.auth?.isAuthenticated;
  let i = e.pageViewAnonymousId ??= ht();
  let o = Ns();
  let s = e.pageViewEntry ??= {
    context: n === "non_entry_response" ? null : n,
    url: a ?? Bs()
  };
  if (t?.auth && t.privacy && (t.analytics?.sidebarSchemaReady || t.analytics?.anonymous) && !o.analytics) {
    o.analytics = {
      page: {
        auth: {
          isAuthenticated: t.auth.isAuthenticated,
          coreWebOrigin: t.auth.coreWebOrigin
        },
        privacy: t.privacy,
        analytics: t.analytics && {
          ...t.analytics
        },
        conversationRetryOwner: t.conversationRetryOwner && {
          ...t.conversationRetryOwner
        }
      },
      receipt: Ps(document.cookie, t.conversationRetryOwner ?? null, t.auth.isAuthenticated === false && t.analytics?.anonymous === true)
    };
  }
  let l = {
    track(e, t) {
      let n = t.appEntryInstanceId ? e => {
        K(async () => {
          let {
            reportAppEntryTransportFailure: e
          } = await Promise.resolve().then(() => mu);
          return {
            reportAppEntryTransportFailure: e
          };
        }, undefined, import.meta.url).then(({
          reportAppEntryTransportFailure: t
        }) => t("initial", e)).catch(() => {});
      } : undefined;
      try {
        let e = Ms("/events/page-view", JSON.stringify({
          anonymousId: i,
          ...t
        }));
        if (n) {
          e?.then(e => {
            if (e) {
              if (!e.ok) {
                n("transport_http");
              }
            } else {
              n("transport_error");
            }
          });
        }
      } catch {
        n?.("transport_error");
      }
    }
  };
  let d = t => {
    if (document.prerendering) {
      return;
    }
    e.onRoute?.();
    let n = window.location;
    let a = `${n.pathname}${n.search}${n.hash}`;
    let i = js(e, t === true);
    let d = i ? qs(n.href) : "";
    let u = e.pageViewRestorePending;
    let c = u || e.lastReportedLocationKey !== a;
    if (i && (!d || !c)) {
      return;
    }
    if (e.suppressedConversationCanonicalPath === n.pathname && (delete e.suppressedConversationCanonicalPath, !u)) {
      if (i || e.lastReportedLocationKey !== undefined) {
        e.lastReportedLocationKey = a;
      }
      return;
    }
    if (!i) {
      return;
    }
    let m = e.lastReportedLocationKey === undefined;
    delete e.pageViewRestorePending;
    e.lastReportedLocationKey = a;
    let p = Math.max(Date.now(), (e.lastReportedOccurrenceMs ?? -Infinity) + 1);
    e.lastReportedOccurrenceMs = p;
    let g = new Date(p).toISOString();
    let h = qs(document.referrer);
    if (c) {
      let t = m && s.context !== null && s.url && s.url.length <= 16384 && (s.context !== undefined || ((e, t) => {
        try {
          let n = new URL(e);
          return n.origin === t && !n.username && !n.password;
        } catch {
          return false;
        }
      })(s.url, n.origin)) ? s.context === undefined || Array.from(new URL(s.url).searchParams.keys()).some(e => e.toLowerCase() === "historysearchquery") ? qs(s.url) : s.url : undefined;
      l.track("page_view", {
        isDocumentEntry: m,
        occurredAt: g,
        referrer: h,
        url: d,
        ...(t && t.length <= 16384 ? {
          appEntryInstanceId: e.documentAppEntryInstanceId ??= ht(),
          entryContext: s.context === undefined ? Hs(s.url, h, p, o.analytics?.page.auth.isAuthenticated ?? r) : s.context,
          entryUrl: t
        } : m ? {
          entrySkipped: s.context === null ? "form_response" : "entry_url"
        } : {})
      });
    }
  };
  o.report = d;
  if (!e.pageViewReportingInstalled) {
    for (let e of ["pushState", "replaceState"]) {
      let t = window.history[e];
      window.history[e] = function (...e) {
        t.apply(this, e);
        o.report?.();
      };
    }
    let t = () => o.report?.();
    window.navigation?.addEventListener("currententrychange", t);
    window.addEventListener("hashchange", t);
    window.addEventListener("popstate", t);
    let n = (t = false) => {
      o.report?.(t);
      e.pageViewOnReady?.(t);
    };
    e.pageViewNotify = n;
    document.addEventListener("visibilitychange", () => n());
    document.addEventListener("prerenderingchange", () => n(), {
      once: true
    });
    window.addEventListener("pageshow", t => {
      if (t.persisted) {
        e.pageViewRestorePending = true;
        n();
      }
    });
    e.pageViewReportingInstalled = true;
  }
  d();
  return i;
};
var Us = {
  privacy: "ces",
  retry: "retryable-once"
};
var Ws = {
  user_facing_error_shown: Us,
  ask_user_details_clicked: Us,
  ask_user_details_enabled_impression: Us,
  ask_user_details_impression: Us,
  followup_content_reference_clicked: Us,
  followup_content_reference_shown: Us,
  product_card_shown: Us,
  conversation_turn_finished: Us,
  conversation_turn_started: Us,
  conversation_turn_terminal_error: Us,
  dictation_session_summary: Us,
  dictation_started: Us,
  math_block_client_fallback_rendered: Us,
  math_block_edited: Us,
  math_block_hidden: Us,
  math_block_render_exception: Us,
  math_block_rendered: Us,
  math_block_shown: Us,
  math_block_thumbnail_rendered: Us,
  math_block_widget_action: Us,
  native_app_install_detection_result: {
    privacy: "analytics-consent",
    retry: "retryable-once"
  },
  no_auth_followup_cta_rendered: Us,
  no_auth_image_gen_inline_upsell_shown: {
    privacy: "ces",
    retry: "retryable-once"
  },
  photo_upload_action_clicked: Us,
  photo_upload_action_enabled_impression: Us,
  photo_upload_action_impression: Us,
  photo_upload_camera_clicked: Us,
  photo_upload_camera_shown: Us,
  places_map_ready: Us,
  seo_composer_replay: Us,
  shared_reply_recovery: Us,
  system_share_flow: Us
};
var Vs = e => Ws[e.kind];
var Ks = [3, 5, 10];
var Zs = new WeakMap();
var Gs = [];
var Js = new WeakSet();
var Xs = new WeakSet();
var Qs = new WeakSet();
var Ys = new WeakSet();
var el = [];
var tl = e => {
  let t;
  let n;
  let a = () => n ??= e().then(e => {
    t = e.reportCesBusinessEvent;
  }, () => {
    n = undefined;
  });
  return {
    prepare: a,
    report(...e) {
      if (t) {
        t(...e);
      } else {
        a().then(() => t?.(...e));
      }
    }
  };
};
var nl = tl(() => K(() => import(j("./analytics-ces-app-install-CsojEtHD.js")), [], import.meta.url));
var al = tl(() => K(() => import(j("./analytics-ces-math-blocks-C0ZVvm1s.js")), [], import.meta.url));
var rl = tl(() => K(() => import(j("./analytics-ces-business-context-B6MZmWWn.js")), [], import.meta.url));
var il = rl.prepare;
var ol = e => {
  if (wn) {
    e();
  } else {
    el.push(e);
  }
};
var sl = (e, t) => {
  Js.add(e);
  try {
    ((e, t) => {
      if (e.ownerDocument.activeElement === e) {
        return;
      }
      Wo(e);
      let n = () => {
        delete e[Fo];
        for (let t of Uo) {
          e.removeEventListener(t, n);
        }
      };
      e[Fo] = n;
      for (let t of Uo) {
        e.addEventListener(t, n);
      }
      try {
        e.focus(t);
      } finally {
        if (e.ownerDocument.activeElement !== e) {
          n();
        }
      }
    })(e, t);
  } finally {
    Js.delete(e);
  }
};
var ll = e => e.kind === "conversation_turn_finished" || e.kind === "conversation_turn_started" || e.kind === "conversation_turn_terminal_error";
var dl = e => {
  let {
    kind: t
  } = e;
  if (t === "user_facing_error_shown" || t === "seo_composer_replay" || t === "followup_content_reference_clicked" || t === "followup_content_reference_shown" || t === "entity_anchor_shown" || t === "beacon_clicked" || t === "beacon_dismissed" || t === "beacon_shown" || t === "pwa_install_completed" || t === "native_app_install_detection_result" || t === "assistant_widget_fallback" || t === "google_one_tap_lifecycle" || t === "google_one_tap_configuration" || t === "google_one_tap_login" || t === "auth_phone_field_shown" || t === "auth_inline_signup_progress" || t === "page_engagement" || t.startsWith("explore_first_reply_") || t.endsWith("_recovery") || t === "no_auth_recent_chat_card_shown" || t === "no_auth_recent_chat_card_clicked" || t.startsWith("ask_user_details_") || t.startsWith("photo_upload_") || t === "paid_iab_browser_handoff" || t.startsWith("shopping_") || t.endsWith("_ready")) {
    return t;
  } else {
    return ll(e) || t === "content_reference_sheet_interaction" || t === "auth_entrypoint_intent" || t.startsWith("shared_") || t === "no_auth_image_gen_inline_upsell_clicked" || t === "no_auth_image_gen_inline_upsell_shown" || t === "no_auth_soft_rate_limit_modal_shown" || t === "no_auth_soft_rate_limit_modal_stay_logged_out_clicked" || t.startsWith("math_block_") || t === "auth_input_started" || t === "auth_log_back_action" || t === "auth_one_tap_entrypoint_opened" || t === "auth_page_loaded" || t === "auth_entrypoint_opened" && (e.action === "page_loaded" || e.action === "continue_with_social" || e.action === "welcome_back_modal_auto_shown" || e.entryPoint === "chat_stage_sidebar" || e.entryPoint === "login_modal" || e.entryElement === "deep_research" || e.entryElement === "search_chats" || e.entryElement === "image_gen_google_sign_in") || t === "auth_handoff_started" && (e.page !== undefined || e.savedAccount === true || e.provider === "microsoft" || e.origin === "image_gen_inline_upsell" || e.origin === "beacon_inline_upsell") || t === "conversation_turn_censored" && e.censorReason === "hidden_transport_error" || t === "generated_image_downloaded" || t === "generated_image_viewed" || t === "ultra_light_homepage_exposure_eligible" || t === "homepage_maxxing_card_clicked" || t === "homepage_maxxing_selection_rendered" || t === "sidebar_menu_item_clicked" || t === "sidebar_more_clicked" || "score" in e;
  }
};
var ul = e => e.kind !== "auth_inline_signup_progress" && !e.kind.startsWith("explore_first_reply_") || Zo(Ns().analytics?.page.privacy);
var cl = () => {
  clearTimeout(yn);
  yn = undefined;
  if (!Gs.length) {
    return;
  }
  let e = new Map();
  for (let [t, n] of Gs.splice(0)) {
    if (!ul(t)) {
      continue;
    }
    let a = JSON.stringify(ll(t) ? [n[0], t.turnSessionId] : [n, dl(t)]);
    let r = e.get(a);
    if (r) {
      r[0].push(t);
    } else {
      e.set(a, [[t], n]);
    }
  }
  for (let [t, [n, a, r]] of e.values()) {
    if (n === undefined) {
      continue;
    }
    let e = JSON.stringify({
      anonymousId: n,
      events: t
    });
    Ms("/events/business", e, {
      keepalive: new Blob([e]).size <= 61440,
      referrer: r
    }, a);
  }
};
var ml = e => {
  let {
    kind: t
  } = e;
  return t === "paid_iab_browser_handoff" && e.stage === "clicked" || t === "native_app_install_detection_result" || t === "assistant_widget_fallback" || t === "followup_content_reference_clicked" || t === "homepage_maxxing_card_clicked" || t === "no_auth_recent_chat_card_shown" || t === "no_auth_recent_chat_card_clicked" || t === "pwa_install_completed" || t === "attachment_button_clicked" || t === "conversation_turn_finished" || t === "conversation_turn_terminal_error" || t === "no_auth_image_gen_inline_upsell_clicked" || t === "no_auth_image_gen_inline_upsell_shown" || t === "auth_entrypoint_opened" || t === "auth_handoff_started" || t === "auth_one_tap_entrypoint_opened" || t === "ultra_light_homepage_exposure_eligible" || t === "google_one_tap_configuration" || t === "google_one_tap_login" || t === "google_one_tap_lifecycle" && e.stage !== "attempted";
};
var pl = (e, t = false, n, a) => {
  if (ul(e)) {
    switch (e.kind) {
      case "client_hydrated":
      case "composer_focused":
      case "composer_input_started":
      case "conversation_submitted":
      case "conversation_sentinel_completed":
      case "conversation_request_started":
      case "conversation_response_started":
      case "conversation_first_content":
        e = {
          ...e,
          occurredAt: e.occurredAt ?? new Date().toISOString()
        };
    }
    if (!wn) {
      throw Error("Metrics not initialized");
    }
    if (Vs(e)) {
      if (!t && (ml(e) || document.visibilityState === "hidden")) {
        cl();
      }
      let a = Ns().analytics;
      let r = a?.receipt && Rs(a.receipt) ? Ps(document.cookie, a.receipt.owner ?? null, a.page.auth.isAuthenticated === false && a.page.analytics?.anonymous === true) : undefined;
      if (r) {
        let t = wn;
        let a = Ds(n, Ss);
        let i = Date.now();
        (e.kind === "native_app_install_detection_result" ? nl : e.kind.startsWith("math_block_") ? al : rl).report(e, r, t, a, i);
      }
      if (e.kind !== "shared_content_viewed" && e.kind !== "shared_prompt_landed" && e.kind !== "dictation_started" && e.kind !== "followup_content_reference_clicked" && e.kind !== "followup_content_reference_shown" && (e.kind !== "user_facing_error_shown" || !["conversation_failed", "conversation_service_unavailable", "shared_source_unavailable"].includes(e.presentation))) {
        return;
      }
    }
    if (Gs.length === 256) {
      cl();
    }
    Gs.push([e, [wn, Cs(), Ds(n, Ss)]]);
    if (!t) {
      if (ml(e) || document.visibilityState === "hidden") {
        cl();
      } else if (yn === undefined) {
        yn = setTimeout(cl, 5000);
      }
    }
  }
};
var gl = {
  track: (e, t, n) => {
    let a = typeof e == "string" ? {
      ...t,
      kind: e
    } : e;
    let r = typeof e == "string" ? n : t;
    pl(a, r?.deferFlush, r?.sourceUrl);
  }
};
var hl = new WeakMap();
var fl = e => {
  let t = hl.get(e);
  if (!t) {
    t = kn ?? new Date().toISOString();
    hl.set(e, t);
  }
  return t;
};
var vl = (e, t) => {
  let n = kn;
  kn = fl(e);
  try {
    t();
  } finally {
    kn = n;
  }
};
var bl = e => wn !== undefined;
var yl = e => {
  let t = e.target;
  if (!(t instanceof Element)) {
    return;
  }
  let n = t.closest("[data-mobile-composer]");
  if (!n) {
    return;
  }
  let a = e.type === "input";
  let r = t.matches("[data-mobile-composer-prompt]");
  if (a) {
    if (!(t instanceof HTMLTextAreaElement) || !t.value.trim()) {
      return;
    }
  } else if (!r || Js.has(t)) {
    return;
  }
  kl(n, a, r && t instanceof HTMLTextAreaElement && (!a || e.isTrusted === true || (e => Reflect.get(e, aa) === true)(e)));
};
var wl = (e, t, n) => {
  if (bl() && t.trim()) {
    kl(e, true, n.isTrusted === true);
  }
};
var kl = (e, t, n) => {
  let a = Zs.get(document);
  if (a && n) {
    a.composerFocused = true;
    a.composerInputStarted ||= t;
  }
  if (t && Qs.has(e)) {
    return;
  }
  let r = e.hasAttribute("data-landing") ? "initial" : "followup";
  if (!Xs.has(e)) {
    Xs.add(e);
    pl({
      kind: "composer_focused",
      streamType: r
    });
  }
  if (t) {
    Qs.add(e);
    pl({
      kind: "composer_input_started",
      streamType: r
    });
  }
};
var _l = e => {
  if (on(e) || e.button !== 0 || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || !(e.target instanceof Element)) {
    return;
  }
  let t = e.target.closest("[data-image-gen-tombstone-action]");
  if (t instanceof HTMLButtonElement && !t.disabled) {
    (e => {
      let t = e.closest("[data-image-gen-tombstone][data-image-gen-tombstone-variant]");
      let n = e.getAttribute("data-image-gen-tombstone-action");
      let a = t?.getAttribute("data-image-gen-tombstone-variant");
      if (t != null && (n === "google" || n === "login" || n === "login_or_signup" || n === "signup") && (a === "contextual" || a === "default") && e.getAttribute("command") === "show-modal" && e.getAttribute("commandfor") === "mobile-auth-dialog" && e.getAttribute("data-mobile-auth-entry-action") === (n === "google" ? "login" : n) && e.getAttribute("data-mobile-auth-entry-point") === "img_gen_no_auth_inline_upsell" && e.getAttribute("data-mobile-auth-entry-trigger") === "cta") {
        pl({
          action: n,
          kind: "no_auth_image_gen_inline_upsell_clicked",
          variant: `image_gen_login_tombstone_${a}`
        });
      }
    })(t);
  }
};
var Sl = (e, t, n = false) => {
  wn = e;
  nl.prepare();
  (e => {
    let t = ts();
    t.report = e;
    for (let n of t.pending.splice(0)) {
      try {
        e(n);
      } catch {}
    }
  })(e => {
    if (bl()) {
      gl.track(e);
    }
  });
  let a = document;
  a.__beaconImpressionReport = pl;
  a.__beaconImpressions?.initialize(pl);
  let r = document;
  r.__homepageMaxxingReport = pl;
  r.__homepageMaxxingTelemetry?.initialize(pl);
  let i = document.__webMobileInput;
  if (typeof i?.adopt == "function") {
    i.adopt((e, a) => ((e, t, n, a) => {
      let r = wn;
      if (!r || !n) {
        return;
      }
      let i = () => {
        if (wn === r && !document.querySelector("dialog[data-cookie-consent][open]") && js(n, a) && (a && t.firstFocus && !Xs.has(t.firstFocus.form) && (Xs.add(t.firstFocus.form), pl({
          kind: "composer_focused",
          streamType: "initial",
          occurredAt: new Date(t.firstFocus.at).toISOString(),
          ...(t.firstFocus.focusMs === undefined ? {} : {
            focusMs: t.firstFocus.focusMs
          })
        }, false, undefined, t.firstFocus.captured)), e.form)) {
          for (let [n, r, i] of [["composer_focused", e.focusedAt, Xs], ["composer_input_started", e.inputAt, Qs]]) {
            if (r !== undefined && !i.has(e.form)) {
              i.add(e.form);
              pl({
                kind: n,
                streamType: "initial",
                occurredAt: new Date(r).toISOString(),
                ...(a && n === "composer_input_started" && t.inputMs !== undefined ? {
                  inputMs: t.inputMs
                } : {})
              }, false, undefined, t.inputCaptured);
            }
          }
          e.focusReported = Xs.has(e.form);
          e.inputReported = Qs.has(e.form);
        }
      };
      e.report = i;
      if (n.pageViewInteractionSeen === false) {
        (n.pageViewInteractionCallbacks ??= new Set()).add(i);
      }
      i();
      document.addEventListener("visibilitychange", i);
      document.addEventListener("close", () => {
        if (a && t.firstFocus && !Xs.has(t.firstFocus.form)) {
          i();
        }
      }, true);
    })(e, a, t, n), n);
  }
  if (!Ys.has(window)) {
    Ys.add(window);
    let e = false;
    let t = n => {
      if (n.isTrusted && !e) {
        e = true;
        window.removeEventListener("appinstalled", t);
        pl({
          kind: "pwa_install_completed"
        });
      }
    };
    window.addEventListener("appinstalled", t);
  }
  document.addEventListener("focusin", yl);
  document.addEventListener("input", yl);
  document.addEventListener("click", _l, true);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      cl();
    }
  });
  window.addEventListener("pagehide", cl);
  document.addEventListener("freeze", cl);
  for (let e of el.splice(0)) {
    e();
  }
  (() => {
    vn = (e, t) => {
      cl();
      pl(e, true, t);
      cl();
    };
    let e = bn;
    bn = undefined;
    for (let t of e ?? []) {
      t();
    }
  })();
};
var Al = new WeakMap();
var Il = "web-mobile-composer-preload";
var xl = new WeakMap();
var El = e => {
  Al.set(e, null);
};
var Ll = e => {
  let t = e.ownerDocument;
  let n = Al.get(e);
  if (!n?.[0] || !n[1]) {
    return;
  }
  let a;
  let r = xl.get(e)?.() === true;
  if (Al.has(t) && !r) {
    return;
  }
  try {
    a = t.querySelector("dialog:modal");
  } catch {
    a = t.querySelector("dialog[open]");
  }
  if (a && !a.contains(e)) {
    return;
  }
  let i = e.querySelector("[data-mobile-composer-prompt]");
  let o = e.querySelector("[data-composer-submit]");
  if (!e.isConnected || !i || !o || i.disabled || i.readOnly || [i, o].some(t => t.form !== e || t.closest("[hidden],[inert]") || !t.getClientRects().length || getComputedStyle(t).visibility !== "visible") || (r && e.dispatchEvent(new Event(Il, {
    bubbles: true
  })), Al.has(t))) {
    return;
  }
  Al.set(t, null);
  let s = {
    kind: "core_composer_ready",
    occurredAt: new Date().toISOString()
  };
  let l = t.prerendering ? gi() : undefined;
  let d = () => ol(() => {
    if (!l || l.current()) {
      gl.track(s);
    }
  });
  if (l) {
    t.addEventListener("prerenderingchange", d, {
      once: true,
      signal: l.signal
    });
  } else {
    d();
  }
};
var Pl = (e, t) => {
  let n = Al.get(e) ?? [0, 0];
  Al.set(e, n);
  n[t]++;
  Ll(e);
  return () => {
    n &&= void n[t]--;
  };
};
var Rl = {};
var Cl = new WeakMap();
var Ml = e => e && Cl.get(e)?.getNativeCompositionState() || "idle";
var Tl = e => Ml(e) !== "idle";
var Dl = (e, t) => {
  if (e) {
    Cl.get(e)?.handleNativeComposition(t);
  }
};
var jl = (e, t, n) => {
  let a = e.querySelector("[data-mobile-composer]");
  let r = a?.querySelector("[data-mobile-composer-prompt]");
  let i = a?.querySelector("button[data-composer-submit]");
  let o = a?.querySelector("[data-start-dictation]");
  let s = a?.closest("[data-mobile-shell]");
  if (!a || !r || !i || i.form !== a || Cl.has(a)) {
    return () => {};
  }
  let l;
  let d;
  let u;
  let c;
  let m = false;
  let p = i.hasAttribute("data-stop-generating") ? "stop" : i.type === "button" && document.documentElement.hasAttribute("data-conversation-stop-requested") ? "stop-requested" : undefined;
  let g = {
    get action() {
      if (d) {
        return "stop";
      } else {
        return undefined;
      }
    },
    get phase() {
      return p;
    },
    isQueued: () => m,
    get authReady() {
      return !i.hasAttribute("data-octane-image-hint-auth-submit") || document.documentElement.dataset.octaneHomeBehaviorReady === "1";
    },
    get conversationReady() {
      return Fe.get();
    }
  };
  let h = () => {
    let e = oe(a);
    re(a, {
      phase: e?.attached ? e.getSnapshot().phase : p ?? (d ? "stop" : "send"),
      provisionalStop: d !== undefined,
      queued: m,
      authReady: g.authReady
    });
    let t = u ? u.refresh() : e?.attached ? e.scope.get(e.submit$) : pa(a, r, Qa(), g);
    _a(a);
    if (oe(a)) {
      Ll(a);
      return t;
    }
    let n = oe(a)?.getSnapshot().dictationActive ?? a.hasAttribute("data-dictation-active");
    let i = t.hasText || a.hasAttribute("data-expanded") || t.hasAttachments || a.hasAttribute("data-has-status") || a.hasAttribute("data-streaming") || a.hasAttribute("data-octane-native-image-upload-pending") || a.hasAttribute("data-octane-initial-submitting") || a.hasAttribute("data-octane-followup-loading") || a.hasAttribute("data-octane-followup-submitting");
    let l = s?.hasAttribute("data-default-home") === true && !n && !i && s?.hasAttribute("data-new-conversation") === true && !s.hasAttribute("data-initial-auto-send");
    if (!n) {
      if (o && !o.hasAttribute("data-octane-bindings")) {
        o.hidden = false;
        Hn(o, Ol.mobileIdleDictation, l);
        Hn(o, Ol.visibleDictation, !l);
      }
    }
    Ll(a);
    return t;
  };
  let f = e => {
    p = e;
    oe(a)?.patch({
      phase: e
    }, {
      flushDOM: false
    });
  };
  let v = ma(a, e => {
    if (e !== undefined) {
      f(e);
    }
    return h();
  });
  let b = () => {
    u ??= Rl.install?.(a, r, g, h);
    if (u) {
      H.disconnect();
    }
  };
  let y = "idle";
  let w = new Set();
  let k = e => {
    if (e !== y) {
      y = e;
      for (let e of w) {
        e();
      }
    }
  };
  let _ = Yt(() => {
    if (!R.signal.aborted && a.isConnected) {
      S();
    }
  });
  let S = () => {
    _.cancel();
    a.dispatchEvent(new Event("octane-composer-refresh"));
  };
  let A = e => {
    if (d && a.isConnected) {
      e.preventDefault();
      e.returnValue = "";
    }
  };
  let I = () => {
    oe(a)?.releaseSubmissionAdmission();
    window.removeEventListener("beforeunload", A);
    d = undefined;
    m = false;
    f("send");
    h();
    S();
  };
  let x = () => {
    let e = d;
    if (e) {
      I();
      e();
    }
  };
  let E = () => {
    let e = oe(a);
    return !!a._p || e?.formRef.current !== a || e.flushPendingDraft?.() !== false;
  };
  let L = () => {
    if (r.form !== a || i.form !== a || !E()) {
      return false;
    }
    oe(a)?.flush();
    let e = h();
    let t = oe(a);
    if (t?.attached) {
      return t.canSubmit$.get();
    } else {
      return e.canSubmit;
    }
  };
  let P = (e, n = false) => {
    if (!e.defaultPrevented && (n || e.target === r) && kr(e)) {
      e.preventDefault();
      if (L()) {
        let n = () => {
          if (!E()) {
            return;
          }
          let e = oe(a);
          if (e?.attached) {
            e.submitConversation();
          } else {
            if (!a.hasAttribute("data-octane-conversation-followup")) {
              m = true;
              h();
            }
            sa(a);
          }
        };
        if (!e.isTrusted || !t?.(e, n)) {
          n();
        }
      } else if (e.isTrusted && a.hasAttribute("data-landing")) {
        a.hasAttribute("data-octane-conversation-followup");
      }
    }
  };
  let R = new AbortController();
  let C = {
    signal: R.signal
  };
  a.addEventListener("octane-composer-refresh", h, C);
  S();
  r.addEventListener("input", e => {
    if (e.isTrusted) {
      r._octaneTrustedInput = true;
      if ("isComposing" in e && e.isComposing === true) {
        k("composing");
      } else if (y === "pending-input") {
        k("idle");
      }
    }
    _.schedule();
  }, C);
  let M;
  let T = new WeakSet();
  let D = e => {
    if (e.target === r) {
      if (e.type === "compositionstart") {
        if (e.isTrusted) {
          k("composing");
        }
      } else if (e.type === "compositionend") {
        if (y === "composing") {
          k(r.ownerDocument.activeElement === r ? "pending-input" : "idle");
        }
      } else {
        if (e.type !== "focusout") {
          return;
        }
        if (r.ownerDocument.activeElement === r) {
          return;
        }
        if (y === "pending-input") {
          k("idle");
        }
      }
      u?.handleNativeComposition?.(e);
    }
  };
  let j = e => {
    T.add(e);
    D(e);
  };
  let O = ["compositionstart", "compositionend", "focusout"];
  let $ = oe(a)?.attached === true;
  let q = false;
  let N = () => {
    if (!q) {
      q = true;
      for (let e of O) {
        r.addEventListener(e, j, C);
      }
    }
  };
  if (!$) {
    N();
  }
  i.addEventListener("pointerdown", e => {
    l = e.pointerType;
  }, C);
  i.addEventListener("mousedown", e => {
    if (e.button === 0 && i.type === "submit" && a.closest("[data-ios-viewport]") && l === "touch" && r.form === a && i.form === a && document.activeElement === r) {
      e.preventDefault();
    }
  }, C);
  i.addEventListener("click", e => {
    if (d) {
      e.preventDefault();
      e.stopImmediatePropagation();
      return x();
    }
    if (!E()) {
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }
    oe(a)?.flush();
    let n = h();
    if (n.visuallyDisabled) {
      e.preventDefault();
      e.stopPropagation();
    } else if (!e.defaultPrevented && e.isTrusted && e.button === 0 && n.canSubmit && t?.(e, () => {
      e.preventDefault();
      let t = oe(a);
      if (t?.attached) {
        t.submitConversation();
      } else if (L()) {
        sa(a, i);
      }
    })) {
      e.preventDefault();
    }
  }, C);
  a.addEventListener("keydown", P, C);
  a._q?.release?.();
  window.addEventListener("pageshow", e => {
    if (e.persisted) {
      m = false;
      h();
    }
  }, C);
  window.addEventListener("pagehide", () => {
    _.cancel();
    x();
  }, C);
  window.addEventListener("popstate", x, C);
  document.addEventListener("web-mobile-safety-gate-change", h, C);
  document.addEventListener("close", h, {
    ...C,
    capture: true
  });
  let B = Pl(a, 0);
  let z = n ? ((e, t, n) => {
    let a = e.ownerDocument;
    let r = () => {
      let n = a.activeElement;
      return a.visibilityState !== "hidden" && !a.prerendering && !Reflect.has(t, Fo) && (n === t || !!n && e.contains(n) && n.closest("[data-octane-lexical-host]") != null);
    };
    let i = t => {
      if (t.isTrusted && r()) {
        Ll(e);
      }
    };
    let o = ["focusin", "pointerdown", "keydown", "input"];
    let s = () => {
      if (xl.get(e) === r) {
        xl.delete(e);
      }
      for (let t of o) {
        e.removeEventListener(t, i);
      }
      e.removeEventListener(Il, l);
      a.removeEventListener("visibilitychange", i);
    };
    let l = () => {
      s();
      n();
    };
    xl.set(e, r);
    for (let t of o) {
      e.addEventListener(t, i);
    }
    a.addEventListener("visibilitychange", i);
    e.addEventListener(Il, l);
    Ll(e);
    return s;
  })(a, r, n) : undefined;
  let H = new MutationObserver(h);
  if (!oe(a)) {
    H.observe(a, {
      attributes: true
    });
  }
  let F = () => {
    if (!R.signal.aborted) {
      _.cancel();
      R.abort();
      if (M !== undefined) {
        window.clearTimeout(M);
      }
      c?.();
      z?.();
      B();
      Cl.delete(a);
      for (let e of w) {
        e();
      }
      w.clear();
      v();
      u?.dispose();
      H.disconnect();
    }
  };
  Cl.set(a, {
    adopt: b,
    claim: e => {
      oe(a)?.reserveSubmissionAdmission();
      d = e;
      window.addEventListener("beforeunload", A, C);
      f("stop");
      S();
    },
    stop: () => !!d && !R.signal.aborted && !(x(), 0),
    handleNativeComposition: e => {
      if (e.target === r) {
        if (!T.delete(e)) {
          D(e);
        }
      }
    },
    handleRichKeyDown: e => P(e, true),
    getNativeCompositionState: () => y,
    subscribeComposition: e => {
      w.add(e);
      return () => w.delete(e);
    },
    refresh: S,
    release: I,
    setApplicationOwned: e => {
      (e => {
        if (e !== $) {
          $ = e;
          if (M !== undefined) {
            window.clearTimeout(M);
            M = undefined;
          }
          if (e) {
            M = window.setTimeout(() => {
              M = undefined;
              for (let e of O) {
                r.removeEventListener(e, j);
              }
              q = false;
              T = new WeakSet();
            }, 0);
          } else {
            N();
          }
        }
      })(e);
      u?.setApplicationOwned?.(e);
    }
  });
  c = Le()?.onRetire(() => {
    x();
    F();
  });
  b();
  return F;
};
var Ol = {
  mobileIdleDictation: {
    k1xSpc: "xrvj5dj x1kd3hbs x96im66",
    $$css: true
  },
  visibleDictation: {
    k1xSpc: "xrvj5dj x1kd3hbs",
    $$css: true
  }
};
var $l = e => {
  let t = e.querySelector("[data-mobile-composer]");
  if (t) {
    return Cl.get(t);
  } else {
    return undefined;
  }
};
var ql = e => $l(e)?.refresh();
var Nl = e => $l(e)?.release();
var Bl = (e, t) => $l(e)?.claim(t);
var zl = e => Cl.get(e)?.stop() ?? false;
var Hl = (e, t) => Cl.get(e)?.handleRichKeyDown(t);
var Fl = Symbol.for("openai.lightweight-web.octane.submission-diagnostics");
var Ul = () => {
  try {
    return document[Fl];
  } catch {
    return;
  }
};
var Wl = (e, t, n) => {
  let a;
  try {
    a = Ul()?.replay(e, t);
  } catch {}
  try {
    return n();
  } finally {
    try {
      a?.();
    } catch {}
  }
};
var Vl = (e, t) => {
  if (!e?.dismissedInterventionIds?.length) {
    return t;
  }
  let n = [...new Set([...(t?.dismissedInterventionIds ?? []), ...e.dismissedInterventionIds])].slice(-32);
  return {
    ...t,
    dismissedInterventionIds: n,
    ...(t?.beacons ? {
      beacons: t.beacons.filter(e => !n.includes(e.id))
    } : {})
  };
};
var Kl = (e, t) => {
  if (!e || !t || e === t) {
    return t;
  }
  let n = JSON.parse(e);
  if (!n.safety?.dismissedInterventionIds?.length) {
    return t;
  }
  let a = JSON.parse(t);
  if (n.backendConversationId && a.backendConversationId && n.backendConversationId !== a.backendConversationId) {
    return t;
  } else {
    a.safety = Vl(n.safety, a.safety);
    return JSON.stringify(a);
  }
};
var Zl = e => {
  if (!e || Lr(e)) {
    if (e?.continuationState) {
      return e.continuationState;
    }
    if (!e || e.phase === "early" && Er(e.ownerDocument) === e) {
      return nt();
    }
  }
};
var Gl = e => {
  let t = Zl(e);
  if (t) {
    return eo(t).safety;
  } else {
    return undefined;
  }
};
var Jl = (e = Er(document)) => Gl(e)?.gate != null;
var Xl = () => {
  let e = Gl(Er(document))?.gate;
  return e != null && (e.kind === "force_login" || e.kind === "forbidden" || e.kind === "rate_limited" || e.authAction != null);
};
var Ql = (e, t) => {
  let n = Zl(e);
  if (!n) {
    return false;
  }
  let a = eo(n);
  let r = t(a.safety ?? {}, a);
  if (!r) {
    return false;
  }
  a.safety = r;
  let i = to(a);
  if (e?.continuationState$) {
    e.continuationState$.set(i);
  } else if (e) {
    Pr(e, i);
  }
  if (!e || Er(e.ownerDocument) === e) {
    at(e?.continuationState ?? i);
  }
  return true;
};
var Yl = (e, t, n) => Ql(e, (e, a) => n && a.backendConversationId && a.backendConversationId !== n ? undefined : Vl(e, eo(to({
  ...a,
  safety: t
})).safety) ?? {});
var ed = (e, t) => Ql(e, e => {
  if (e.beacons?.some(e => e.id === t) && !e.dismissedInterventionIds?.includes(t)) {
    return {
      ...e,
      beacons: e.beacons.filter(e => e.id !== t),
      dismissedInterventionIds: [...(e.dismissedInterventionIds ?? []), t].slice(-32)
    };
  }
});
var td = e => Ql(e, e => {
  if (!e.beacons?.length) {
    return;
  }
  let t = new Set(e.dismissedInterventionIds);
  let n = e.beacons.filter(e => e.placement === "banner" && !e.dismissOnSend || (t.add(e.id), false));
  if (n.length !== e.beacons.length) {
    return {
      ...e,
      beacons: n,
      dismissedInterventionIds: [...t].slice(-32)
    };
  } else {
    return undefined;
  }
});
var nd = (e, t = Er(document)) => Ql(t, t => ({
  ...t,
  gate: e
}));
var ad = e => Ql(e, ({
  gate: e,
  ...t
}) => e?.kind === "stream_error" && e.retryable && e.requirementsRecovery ? t : undefined);
var rd = () => window.__webMobileSafety?.sync();
var id = e => {
  let t;
  let n = () => {
    t?.();
    t = Er(document)?.continuationState$?.subscribe(e) ?? tt.subscribe(e);
    e();
  };
  let a = Rr(document).listeners;
  a.add(n);
  n();
  return () => {
    a.delete(n);
    t?.();
  };
};
var od = (e, t) => {
  try {
    if (Object(e) === e) {
      return Reflect.get(e, t);
    } else {
      return undefined;
    }
  } catch {
    return;
  }
};
var sd = e => typeof e == "string" && /dynamically imported module|importing a module script|loading (?:css )?chunk|chunkloaderror|module script failed/i.test(e);
var ld = (e, t = 0) => {
  if (t >= 2) {
    return;
  }
  let n = od(e, "cause");
  if (n == null || n === e) {
    return;
  }
  let a = typeof n == "string" ? n : od(n, "message");
  if (sd(a)) {
    return a;
  } else {
    return ld(n, t + 1);
  }
};
var dd = (e, t, n = 0) => {
  let a = od(e, "name");
  let r = typeof a == "string" ? a : undefined;
  let i = od(e, "message");
  let o = (t?.message ?? (typeof i == "string" ? i : typeof e == "string" ? e : undefined))?.match(/^\s*(AbortError|Error|NetworkError|ReferenceError|TimeoutError|TypeError)\s*:/i)?.[1];
  let s = false;
  for (let e of [r, t?.errorName, o]) {
    switch (e?.toLowerCase()) {
      case "aborterror":
        return "abort_error";
      case "networkerror":
        return "network_error";
      case "referenceerror":
        return "reference_error";
      case "timeouterror":
        return "timeout_error";
      case "typeerror":
        return "type_error";
      case "error":
        s = true;
    }
  }
  if (n < 2) {
    let t = od(e, "cause");
    if (t !== e && t != null) {
      let e = dd(t, undefined, n + 1);
      if (e !== "unknown") {
        return e;
      }
    }
  }
  if (s) {
    return "error";
  } else {
    return "unknown";
  }
};
var ud = (e, t, n) => {
  let a = `${n ?? ""} ${t ?? ""}`.toLowerCase();
  if (/cannot read (?:properties|property) of (?:undefined|null)|(?:undefined|null) is not an object|(?:undefined|null) has no properties|cannot access (?:a )?property/.test(a)) {
    return "nullish_property_access";
  } else if (/is not a function|cannot call|undefined is not callable|null is not callable/.test(a)) {
    return "nullish_method_call";
  } else if (/insertbefore|removechild|appendchild|replacechild|insertadjacent|hierarchyrequesterror|notfounderror|node was not found|not a child/.test(a)) {
    return "dom_mutation";
  } else if (/chunkloaderror|loading (?:css )?chunk|dynamically imported module|importing a module script|module script failed/.test(a)) {
    return "dynamic_import";
  } else if (e === "network_error" || /failed to fetch|load failed|network request failed|network connection was lost|fetch api cannot load/.test(a)) {
    return "network_fetch";
  } else if (e === "timeout_error" || /timed? out|timeout/.test(a)) {
    return "timeout";
  } else if (e === "unknown" && a.trim().length === 0) {
    return "unknown";
  } else {
    return "other";
  }
};
var cd = ["extension", "runtime.", "message port", "a listener indicated an asynchronous response by returning true, but the message channel closed before a response was received", "receiving end", "resizeobserver", "__firefox__", "__gcrweb", "webkit-masked-url", "cross-origin frame", "scope not defined for url", "script error", "autofillcallbackhandler", "java object is gone", "iabjs://", "webkit.messagehandlers", "transition was aborted", "ethereum", "window.onorientationchange", "htmlout is not defined", "swbrowser", "xbrowser", "zalojsv2", "webviewjavascriptbridge", "callwebview", "reading 'document'", "queryselector('video').pause", "reading 'offsettop'", "ad loading process exceeded the timeout period set by the developer", "variable: darkreader", "variable: gmo", "kuyin is not defined", "setting 'controlslist'", "variable: pausevideos", "variable: symbrowser_modifyanchortagwithtarget", "onready is not defined", "unselectall is not defined", "baiwebsearchdetectionlistener", "queryselector('button[aria-label*=\"search\"]').addeventlistener"];
var md = e => {
  let t = e.toLowerCase();
  return cd.some(e => t.includes(e));
};
var pd = e => typeof e == "string" ? md(e) : typeof e == "object" && !!e && ["message", "stack", "fileName", "filename", "sourceURL"].map(t => od(e, t)).some(e => typeof e == "string" && md(e));
var gd = e => pd(e) || pd(e.error);
var hd = e => e == null || (e => od(e, "name") === "AbortError")(e) || pd(e);
var fd = ["initial_composer_runtime", "home_accepted_turn", "conversation_accepted_turn"];
var vd = new WeakMap();
var bd = e => {
  let t = vd.get(e);
  if (!t) {
    t = {};
    vd.set(e, t);
  }
  return t;
};
var yd = (e, t) => {
  let n = bd(e);
  n.release?.();
  n.idle = t;
  let a = t.subscribe(() => n.resume?.());
  let r = () => {
    if (n.release === r) {
      a();
      n.idle = undefined;
      n.release = undefined;
      n.retire?.();
    }
  };
  n.release = r;
  n.resume?.();
  return r;
};
var wd = "oai/apps/lightweightWebDynamicImportReload";
var kd = "oai/apps/lightweightWebApplicationReload";
var _d = "oai/apps/lightweightWebClientStartupReload";
var Sd = "oai/apps/lightweightWebClientStartupStorageTest";
var Ad = 15000;
var Id = e => {
  let t = e.defaultView;
  if (t?.document === e) {
    return t.__webMobilePostStartupApplicationRecovery;
  } else {
    return undefined;
  }
};
var xd = (e, t) => Ld(e, t);
var Ed = (e, t) => {
  let n = e.defaultView;
  if (!fd.includes(t) || !n || n.document !== e || n.__webMobileStartupRecovery || !n.__webMobilePostStartupDynamicImportRecovery || Id(e)) {
    return false;
  }
  let a = e.documentElement.dataset.build;
  if (!a || a === "unknown") {
    return false;
  }
  try {
    if (n.sessionStorage.getItem(wd) === a) {
      return false;
    }
  } catch {
    return false;
  }
  return Ld(e, undefined, true);
};
var Ld = (e, t, n = false) => {
  let a = e.defaultView;
  if (!a || a.document !== e) {
    return false;
  }
  let r = Id(e);
  if (r) {
    return r(t);
  }
  let i = a.__webMobileStartupRecovery?.claimRecovery ?? a.__webMobilePostStartupDynamicImportRecovery?.claimRecovery;
  if (!i) {
    return false;
  }
  let o = e => {
    try {
      let t = new URL(e ?? a.location.href, a.location.href);
      if (t.origin === a.location.origin) {
        t.hash = "";
        return t;
      } else {
        return undefined;
      }
    } catch {
      return;
    }
  };
  let s = o(t);
  if (!s) {
    return false;
  }
  let l = s;
  let d = e.documentElement.dataset.build ?? "unknown";
  let u = 0;
  let c = false;
  try {
    let e = a.sessionStorage.getItem(kd);
    if (d === "unknown" || e === d) {
      u = a.performance.now() + Ad;
    } else if (e) {
      let t = JSON.parse(e);
      if (typeof t == "object" && t && "build" in t && t.build === d && "retryAfter" in t && typeof t.retryAfter == "number" && Number.isFinite(t.retryAfter)) {
        u = a.performance.now() + Math.min(Math.max(t.retryAfter - Date.now(), 0), Ad);
      }
    }
    a.sessionStorage.setItem(Sd, "1");
    a.sessionStorage.removeItem(Sd);
  } catch {
    c = true;
    u = a.performance.now() + Ad;
  }
  let m;
  let p;
  let g;
  let h = bd(e);
  let f = () => !n || h.idle?.getSnapshot().idle === true;
  let v = false;
  let b = false;
  let y = false;
  let w = () => {
    g &&= void a.removeEventListener("pageswap", g);
  };
  let k = Symbol.for("openai.lightweight-web.account-switch.transaction");
  let _ = () => Reflect.has(e, k);
  let S = () => {
    if (b || !y) {
      return;
    }
    if (!f()) {
      v = true;
      m?.stop();
      return;
    }
    if (_()) {
      v = true;
      return;
    }
    let e = u - a.performance.now();
    if (e > 0) {
      p = a.setTimeout(() => {
        p = undefined;
        S();
      }, e);
    } else {
      m ??= i(A);
      m?.start();
    }
  };
  let A = () => {
    if (b || !y) {
      return;
    }
    if (!f()) {
      v = true;
      m?.stop();
      return;
    }
    if (_()) {
      v = true;
      return;
    }
    if (e.visibilityState !== "visible") {
      m?.start();
      return;
    }
    try {
      if (n) {
        if (a.sessionStorage.getItem(wd) === d) {
          return;
        }
        a.sessionStorage.setItem(wd, d);
      } else {
        a.sessionStorage.setItem(kd, JSON.stringify({
          build: d,
          retryAfter: Date.now() + Ad
        }));
      }
      a.sessionStorage.setItem(_d, d);
      try {
        a.sessionStorage.removeItem("oai/apps/webMobileClientStartupReload");
      } catch {}
    } catch {
      if (n) {
        return;
      }
      if (!c) {
        c = true;
        u = a.performance.now() + Ad;
        S();
        return;
      }
    }
    if (n) {
      y = false;
      try {
        a.location.reload();
      } catch {}
      return;
    }
    let t = l.href;
    let r = e => {
      g = undefined;
      if (!b && e.activation?.entry.url === t && e.viewTransition) {
        e.viewTransition.ready.catch(() => {});
        e.viewTransition.skipTransition();
      }
    };
    try {
      a.addEventListener("pageswap", r, {
        once: true
      });
      g = r;
    } catch {}
    try {
      a.location.replace(t);
    } catch {
      w();
      y = false;
      try {
        if (a.sessionStorage.getItem(_d) === d) {
          a.sessionStorage.removeItem(_d);
        }
      } catch {}
    }
  };
  if (!n && (m = i(A), !m)) {
    return false;
  }
  let I = Object.assign(e => {
    if (b) {
      return false;
    }
    if (e !== undefined) {
      let t = o(e);
      if (!t) {
        return false;
      }
      l = t;
    }
    let t = n;
    n = false;
    if (t) {
      m?.stop();
    }
    if (!y || t) {
      y = true;
      S();
    }
    return true;
  }, {
    cancel: () => {
      b = true;
      if (p !== undefined) {
        a.clearTimeout(p);
      }
      w();
      m?.stop();
    },
    resume: () => {
      if (v && !b) {
        v = false;
        a.queueMicrotask(S);
      }
    }
  });
  a.__webMobilePostStartupApplicationRecovery = I;
  if (n) {
    h.resume = () => {
      if (n) {
        S();
      }
    };
    h.retire = () => {
      if (n) {
        y = false;
        if (p !== undefined) {
          a.clearTimeout(p);
        }
        m?.stop();
      }
    };
    y = true;
    S();
    return true;
  } else {
    return I();
  }
};
var Pd = (e, t) => {
  try {
    let n = new URL(e);
    let a = n.origin !== t || n.username || n.password || n.search || n.hash ? undefined : /^\/unauth-mweb\/assets\/(?:legacy-)?([A-Za-z0-9_-]+)-[A-Za-z0-9_-]{8}\.js$/u.exec(n.pathname)?.[1];
    if (a) {
      return {
        href: n.href,
        name: a
      };
    } else {
      return undefined;
    }
  } catch {
    return;
  }
};
var Rd = (e, t) => {
  try {
    let n = performance.now();
    let a = performance.getEntriesByType("resource");
    if (!Number.isFinite(n) || a.length > 256) {
      return {
        resourceHttp: "unknown",
        observedScriptResources: "unknown"
      };
    }
    let r;
    let i;
    let o;
    let s = 0;
    let l = false;
    let d = false;
    for (let u of a) {
      if (u.initiatorType !== "script" && u.initiatorType !== "link") {
        continue;
      }
      let a = Pd(u.name, e);
      if (!a) {
        continue;
      }
      s++;
      let c = u.responseStatus;
      if (typeof c == "number" && !!Number.isInteger(c) && !(c < 400) && !(c >= 600) && typeof u.responseEnd == "number" && !!Number.isFinite(u.responseEnd) && !(u.responseEnd <= 0) && !(u.responseEnd > n)) {
        if (a.href === t) {
          l ||= r !== undefined && r !== c;
          r = c;
        }
        if (n - u.responseEnd <= 30000) {
          d ||= i !== undefined && (i !== a.href || o !== c);
          i = a.href;
          o = c;
        }
      }
    }
    let u = r ?? o;
    let c = "unknown";
    if (!l && u !== undefined) {
      c = r === undefined && d ? "page_observed_multiple" : `${r === undefined ? "page_observed" : "matched"}_${u === 403 ? "403" : u === 404 ? "404" : u < 500 ? "other_4xx" : "5xx"}`;
    }
    return {
      resourceHttp: c,
      observedScriptCount: s,
      observedScriptResources: s === 0 ? "0" : s <= 10 ? "1_10" : s <= 30 ? "11_30" : s <= 60 ? "31_60" : "over_60"
    };
  } catch {
    return {
      resourceHttp: "unknown",
      observedScriptResources: "unknown"
    };
  }
};
var Cd = () => {
  let e = "unknown";
  let t = "unknown";
  try {
    if (typeof navigator.onLine == "boolean") {
      e = navigator.onLine ? "online" : "offline";
    }
  } catch {}
  try {
    if (document.visibilityState === "visible" || document.visibilityState === "hidden") {
      t = document.visibilityState;
    }
  } catch {}
  return {
    online: e,
    visibility: t
  };
};
var Md = new Set();
var Td = 0;
var Dd = new WeakMap();
var jd = (e, t) => {
  if ((typeof e != "object" || !e) && typeof e != "function") {
    return;
  }
  let n = Dd.get(e);
  Dd.set(e, n === undefined || n === t ? t : null);
};
var Od = e => {
  let t = e;
  for (let e = 0; e <= 2; e++) {
    if ((typeof t != "object" || !t) && typeof t != "function") {
      return;
    }
    let e = Dd.get(t);
    if (e !== undefined) {
      return e ?? undefined;
    }
    t = od(t, "cause");
  }
};
var $d = e => {
  let t = Od(e);
  return fd.find(e => e === t);
};
var qd = (e, t) => {
  if (typeof window === "undefined") {
    return t();
  }
  let n;
  if (!Md.has(e)) {
    Md.add(e);
    try {
      if (Math.random() < 0.01) {
        let t;
        try {
          t = Rd(location.origin, undefined).observedScriptCount;
        } catch {}
        let {
          online: a,
          visibility: r
        } = Cd();
        let i = Ls();
        n = {
          url: Mn("/events/statsc/flush"),
          headers: {
            "content-type": "application/json",
            "x-web-mobile-document-renderer": "octane",
            ...i,
            ...Es()
          },
          workerVersionId: i["X-Web-Mobile-Document-Worker-Version"],
          buildVersion: xs(document.documentElement.dataset.build),
          tags: {
            client_import_callsite: e,
            client_import_sample: "first_per_site_1pct",
            client_import_pre_script_resources: t === undefined ? "unknown" : t === 0 ? "0" : t <= 10 ? "1_10" : t <= 30 ? "11_30" : t <= 60 ? "31_60" : t <= 100 ? "61_100" : t <= 150 ? "101_150" : "over_150",
            client_import_pre_active: Td === 0 ? "0" : Td === 1 ? "1" : Td <= 3 ? "2_3" : Td <= 7 ? "4_7" : "8_plus",
            client_import_online: a,
            client_import_visibility: r
          }
        };
      }
    } catch {}
  }
  Td++;
  let a = e => {
    Td--;
    if (n) {
      ((e, t) => {
        try {
          fetch(e.url, {
            method: "POST",
            credentials: "include",
            keepalive: true,
            headers: e.headers,
            body: JSON.stringify({
              client_type: "web-mobile",
              counters: [{
                metric: "client.import_attempt",
                namespace: "web_mobile",
                value: 1,
                tags: {
                  ...e.tags,
                  client_import_outcome: t,
                  worker_version_id: e.workerVersionId,
                  document_build: e.buildVersion
                }
              }],
              histograms: []
            })
          }).catch(() => {});
        } catch {}
      })(n, e);
    }
  };
  try {
    return t().then(e => {
      a("success");
      return e;
    }, t => {
      jd(t, e);
      a("failure");
      throw t;
    });
  } catch (t) {
    jd(t, e);
    a("failure");
    throw t;
  }
};
var Nd = (e, t) => {
  let n = Od(e);
  let a = typeof e == "string" ? e : od(e, "message");
  let r = sd(a) ? a : ld(e) ?? (sd(t) ? t : undefined);
  if (!r && !n) {
    return;
  }
  let i = "unknown";
  let o = "unknown";
  let s = "unknown";
  try {
    let e = location.origin;
    let t = /^(?:TypeError:\s*)?(?:Failed to fetch dynamically imported module|error loading dynamically imported module):\s*(https?:\/\/\S+)$/iu.exec(r ?? "")?.[1];
    let n = t ? Pd(t, e) : undefined;
    i = (e => {
      switch (e) {
        case "home-composer":
        case "native-initial-composer-sentinel-runtime":
          return "initial_composer";
        case "native-composer-accepted-turn":
          return "accepted_turn";
        case "native-home-interaction-loaders":
          return "home_interactions";
        case "native-cold-feature-bootstrap":
          return "cold_features";
        case "client-fatal-error":
          return "fatal_reporter";
        case "octane-shell-shared":
          return "shared_shell";
        default:
          if (e) {
            return "other_first_party_js";
          } else {
            return "unknown";
          }
      }
    })(n?.name);
    ({
      resourceHttp: o,
      observedScriptResources: s
    } = Rd(e, n?.href));
  } catch {}
  return {
    ...(n ? {
      callSite: n
    } : {}),
    assetFamily: i,
    resourceHttp: o,
    observedScriptResources: s,
    ...Cd()
  };
};
var Bd = 0;
var zd = e => {
  _n ??= new Map();
  let t = _n.get(e) ?? {};
  _n.set(e, t);
  return t;
};
var Hd = (e, t) => {
  let n = zd(e);
  return n.readyPromise ??= (n.error || n.automaticRetryRequested ? t() : t().catch(() => {
    n.automaticRetryRequested = true;
    return t();
  })).catch(e => {
    n.readyPromise = undefined;
    throw e;
  });
};
var Fd = e => import(e);
var Ud = () => {
  if (!Sn) {
    let e = (() => {
      try {
        let e;
        let t = /^\/unauth-mweb\/assets\/(?:legacy-)?recoverable-module-runtime-[\w-]{8}\.js$/u;
        e = import.meta.resolve("web-mobile:module-recovery");
        if (!e.startsWith(location.origin) || !t.test(e.slice(location.origin.length))) {
          return;
        }
        let n = `${e}#module_retry=${++Bd}`;
        if (import.meta.resolve(n) === n) {
          return n;
        } else {
          return undefined;
        }
      } catch {
        return;
      }
    })();
    Sn = (e ? Fd(e) : K(() => import(j("./recoverable-module-runtime-DnoxkKrP.js")), [], import.meta.url)).catch(e => {
      Sn = undefined;
      throw e;
    });
  }
  return Sn;
};
var Wd = (e, t) => {
  let n = zd(e);
  return n.promise ??= (n.error ? Ud().then(a => a.retryModule(e, t, n, Fd, gl.track)) : t()).catch(e => {
    if (!n.terminal) {
      n.promise = undefined;
    }
    n.error ??= e;
    throw e;
  });
};
var Vd = () => Wd("application-frame-runtime-modules", async () => qd("application_frame", () => K(() => import(j("./application-frame-runtime-modules-D3sKgkNp.js")), O([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61]), import.meta.url)));
var Kd = q({
  getApplicationDocumentActivation: () => Gd
});
var Zd = new WeakMap();
var Gd = (e, t) => {
  let n = Zd.get(e);
  if (n) {
    return n;
  }
  let a = gi();
  let r = ((e, t) => e.prerendering ? new Promise((n, a) => {
    let r = () => {
      e.removeEventListener("prerenderingchange", i);
      t?.removeEventListener("abort", o);
    };
    let i = () => {
      r();
      n();
    };
    let o = () => {
      r();
      a(t?.reason);
    };
    e.addEventListener("prerenderingchange", i, {
      once: true
    });
    t?.addEventListener("abort", o, {
      once: true
    });
  }) : Promise.resolve())(e).then(() => {
    if (!a.current() || t?.retired) {
      e.defaultView.location.replace(e.URL);
      throw new DOMException("Speculative document identity expired", "AbortError");
    }
  });
  let i = {
    ready: r
  };
  Zd.set(e, i);
  r.catch(() => {});
  return i;
};
var Jd = e => Gd(e).ready;
var Xd = (e, t) => {
  (function (e) {
    let t = e.defaultView;
    if (!t?.location.search) {
      return;
    }
    let n = new URL(t.location.href);
    if (!n.searchParams.has("c_kwid") || !fr.some(t => {
      let n = gr(e, t)?.textContent;
      if (!n) {
        return false;
      }
      try {
        return JSON.parse(n)?.retainEntryHistory === true;
      } catch {
        return false;
      }
    })) {
      return;
    }
    let a = e => $s(zs(), e);
    if (n.pathname === "/unauth-mweb/paid-web/return") {
      _(t, a);
    } else {
      S(t, g("campaign_default_v4", n, false), a);
    }
  })(e);
  let n = ae(e);
  return async a => {
    if (!e.prerendering && e.documentElement.hasAttribute("data-web-mobile-speculative-document")) {
      await Jd(e);
    }
    return a.runWithParsedApplicationDocument(e, n, () => t(a));
  };
};
var Qd = (e, t, n) => Wd(e, async () => {
  if (typeof Promise.withResolvers != "function") {
    await K(() => import(j("./with-resolvers-B0PXBnl8.js")).then(e => $(e.default, 1)), [], import.meta.url);
  }
  let e = qd("application_presentation", t);
  n?.();
  return e;
});
var Yd = (e, t, n) => {
  let a = Xd(e, t => t.hydrateApplicationPage(e, n));
  let r = Qd("application-document-root", () => K(() => import(j("./application-document-root-CFu3FQ4e.js")), [], import.meta.url));
  return Promise.all([r, t]).then(([e]) => a(e));
};
var eu = e => Qd("application-presentation-runtime", () => K(() => import(j("./application-presentation-runtime-bb549WMS.js")).then(e => e.t), O([62, 5, 63, 14, 64, 32, 3, 2, 11, 12, 33, 13, 34, 35, 36, 37, 38, 39, 21, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 16, 65, 22, 17, 18, 19, 20, 23, 66, 67, 56, 68, 69, 70, 26, 51, 25, 71, 72, 73, 74, 75, 76, 77, 78, 6, 8, 79, 80, 81, 82, 83, 84, 24, 85, 7, 57, 86, 87, 88, 89, 90, 91, 31, 10, 15, 27, 28, 29, 30, 92, 93, 94, 95, 96, 97, 53, 98, 99, 100, 58, 59, 60, 61, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116]), import.meta.url), e);
var tu = (e = document) => {
  let t = Xd(e, t => t.createApplicationPresentation(e));
  return eu().then(t);
};
var nu = (e = document, t) => {
  let n;
  let a = Xd(e, t => t.createApplicationPresentationForStartup(e, n));
  let r = () => !e.prerendering && !e.documentElement.hasAttribute("data-web-mobile-speculative-document") && !ae(e).discarded && t?.();
  return eu(() => {
    if (r()) {
      n = Vd();
      n.catch(() => {});
      K(async () => {
        let {
          prewarmStartupMessages: e
        } = await import(j("./client-loader-BkGmi796.js")).then(e => e.t);
        return {
          prewarmStartupMessages: e
        };
      }, [], import.meta.url).then(({
        prewarmStartupMessages: t
      }) => {
        if (r()) {
          return t(e.documentElement.lang);
        }
      }).catch(() => {});
    }
  }).then(a, () => {});
};
var au = e => typeof e == "object" && !!e && !Array.isArray(e);
var ru = (e, t) => {
  let n = (e => {
    let t;
    let n = e?.elements.namedItem("conversationState");
    if (!(n instanceof HTMLInputElement)) {
      return;
    }
    try {
      t = JSON.parse(n.value);
    } catch {
      return;
    }
    if (!au(t) || !au(t.fileUploadLimit)) {
      return;
    }
    let a = t.fileUploadLimit.remaining;
    if (typeof a != "number" || !Number.isSafeInteger(a) || a < 0) {
      return;
    }
    let r = t.fileUploadLimit.resetAfter;
    return {
      remaining: a,
      ...(typeof r == "string" && r.length > 0 && r.length <= 256 ? {
        resetAfter: r
      } : {})
    };
  })(e);
  if (!n || Date.parse(n.resetAfter ?? "") <= Date.now()) {
    return t;
  } else {
    return Math.min(t, n.remaining);
  }
};
var iu = false;
var ou = () => {
  iu = true;
  return Wd("native-mobile-sidebar-controller", () => {
    let e = An;
    An = undefined;
    return e ?? K(() => import(j("./native-mobile-sidebar-controller-CJNWvuy6.js")), [], import.meta.url);
  });
};
var su = e => e === null ? "non_entry_response" : e !== undefined ? {
  ...e,
  authHistory: R(true)
} : undefined;
var lu = [[/^conversations\/?$/, "CONV-02", "/conversations"], [/^conversation\/[^/]+\/stream_status\/?$/, "CONV-05", "/conversation/{id}/stream_status"], [/^conversation\/(?!__stream_items\/?$)[^/]+\/?$/, "CONV-03", "/conversation/{id}"], [/^conversations\/(?!search\/?$|sidebar\/?$)[^/]+\/?$/, "CONV-26", "/conversations/{id}"], [/^conversations\/[^/]+\/messages\/?$/, "CONV-26", "/conversations/{id}/messages"]];
var du = {
  cfRay: "document_cf_ray",
  edgeColo: "document_edge_colo",
  requestId: "document_request_id",
  sampled: "document_trace_sampled"
};
var uu = e => ({
  track: (t, n, a) => typeof t == "string" ? e({
    ...n,
    kind: t
  }, a) : e(t, n)
});
var cu = e => uu((t, n) => {
  let {
    kind: a,
    ...r
  } = t;
  return e({
    name: a,
    payload: r,
    occurredAt: n != null && "occurredAt" in n && typeof n.occurredAt == "string" ? n.occurredAt : "occurredAt" in r && typeof r.occurredAt == "string" ? r.occurredAt : new Date().toISOString(),
    options: n
  });
});
var mu = q({
  reportAppEntryTransportFailure: () => pu
});
var pu = (e, t) => {
  try {
    console.warn("lightweight_web_app_entry_transport_failed", e, t);
    fetch(Mn("/events/statsc/flush"), {
      method: "POST",
      credentials: "omit",
      keepalive: true,
      referrer: "",
      referrerPolicy: "no-referrer",
      headers: {
        "content-type": "application/json"
      },
      body: JSON.stringify({
        client_type: "web-mobile",
        counters: [{
          metric: "app_entry.delivery_failure.count",
          namespace: "web_mobile",
          value: 1,
          tags: {
            entry_kind: e,
            stage: t
          }
        }],
        histograms: []
      })
    }).catch(() => {});
  } catch {}
};
var gu = () => document.visibilityState === "visible" && document.hasFocus();
var hu = (e, t, n) => {
  if (e.appEntryLifecycleReportingInstalled) {
    return;
  }
  e.wasPageForegrounded = gu();
  e.wasDocumentHiddenForAppEntry = false;
  let a = e.wasPageForegrounded;
  let r = () => {
    let r = gu();
    if (r !== e.wasPageForegrounded) {
      e.wasPageForegrounded = r;
      if (r && e.wasDocumentHiddenForAppEntry && e.pageViewInteractionSeen !== false && n()) {
        (e => {
          let t = Mn("/events/app-entry");
          try {
            fetch(t, {
              body: JSON.stringify({
                anonymousId: e,
                appEntryInstanceId: ht(),
                occurredAt: new Date().toISOString()
              }),
              credentials: "include",
              headers: {
                "content-type": "application/json",
                ...fs(),
                ...Xo()
              },
              keepalive: true,
              method: "POST"
            }).then(e => {
              if (!e.ok) {
                pu("foreground", "transport_http");
              }
            }, () => pu("foreground", "transport_error"));
          } catch {
            pu("foreground", "transport_error");
          }
        })(t);
      }
      if (r) {
        e.wasDocumentHiddenForAppEntry = false;
        a = true;
      }
    }
  };
  let i = () => {
    if (a) {
      e.wasDocumentHiddenForAppEntry = true;
    }
    e.wasPageForegrounded = false;
  };
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      i();
    }
    r();
  });
  window.addEventListener("focus", r);
  window.addEventListener("blur", r);
  window.addEventListener("pagehide", i);
  window.addEventListener("pageshow", r);
  e.appEntryLifecycleReportingInstalled = true;
};
var fu = (e, t) => {
  let n = gi().current;
  if (e.lastReportedLocationKey !== undefined) {
    hu(e, t, n);
    return;
  }
  let a = e.pageViewOnReady;
  let r = (i = false) => {
    a?.(i);
    if (e.lastReportedLocationKey !== undefined) {
      if (e.pageViewOnReady === r) {
        if (a) {
          e.pageViewOnReady = a;
        } else {
          delete e.pageViewOnReady;
        }
      }
      hu(e, t, n);
    }
  };
  e.pageViewOnReady = r;
};
var vu = e => {
  xn = e;
};
var bu = () => xn?.();
var yu = q({
  sendClientErrorReport: () => _u
});
var wu = Mn("/events/client-fatal-error");
var ku = cu(({
  payload: e,
  options: t
}) => {
  let n = t?.onRejected;
  try {
    let t = xs(document.documentElement.dataset.build);
    let a = "octane";
    let r = xs(document.documentElement.dataset.workerVersionId);
    let i = JSON.stringify({
      ...e,
      ...(t ? {
        buildVersion: t
      } : {}),
      ...(a === "unknown" ? {} : {
        renderer: a
      }),
      ...(r && /^[a-f\d]{8}-[a-f\d]{4}-[a-f\d]{4}-[a-f\d]{4}-[a-f\d]{12}$/i.test(r) ? {
        workerVersionId: r
      } : {})
    });
    let o = Es();
    if (Object.keys(o).length === 0) {
      let e = false;
      try {
        e = navigator.sendBeacon(wu, new Blob([i], {
          type: "application/json"
        }));
      } catch {}
      if (e) {
        return;
      }
    }
    fetch(wu, {
      body: i,
      credentials: "include",
      headers: {
        "content-type": "application/json",
        ...Ls(),
        ...o
      },
      keepalive: true,
      method: "POST"
    }).then(e => {
      if ([400, 403, 413].includes(e.status)) {
        n?.();
      }
    }).catch(() => {});
  } catch {
    n?.();
  }
});
var _u = (e, t) => ku.track("client_fatal_error", e, {
  onRejected: t
});
var Su = (e, t, n) => {
  let a = dd(e);
  if (a === "abort_error") {
    return;
  }
  let r = od(e, "message");
  let i = od(e, "name");
  try {
    _u({
      source: "handled_failure",
      reportKind: "handled",
      operation: t,
      errorClass: a,
      errorFamily: ud(a, typeof r == "string" ? r : undefined, typeof i == "string" ? i : undefined),
      failureReason: "unknown",
      ...(t === "image_upload_startup" ? {
        uploadStartupStage: n?.uploadStartupStage,
        uploadCssFailureReason: n?.uploadCssFailureReason
      } : {})
    });
  } catch {}
};
var Au = (e, t = Sl, n = zs()) => {
  function a(e) {
    if (e.isTrusted) {
      l ??= performance.now();
      document.removeEventListener("pointerdown", a, true);
      document.removeEventListener("keydown", a, true);
      document.removeEventListener("touchstart", a, true);
      if (n.pageViewInteractionSeen === false) {
        d();
      }
    }
  }
  let r = false;
  let i = e => {
    let t = "event" in e ? e.event : undefined;
    let n = "reason" in e ? e.reason : t?.type === "error" ? t.error : t.reason;
    let a = od(n, "message");
    let i = od(n, "name");
    let l = typeof a == "string" ? a : typeof n == "string" ? n : t?.type === "error" ? t.message : undefined;
    let d = typeof i == "string" ? i : undefined;
    let u = dd(n, {
      message: l,
      errorName: d
    });
    let c = () => {
      let e = $d(n);
      if (e && (ud(u, l, d) === "dynamic_import" || ld(n))) {
        Ed(document, e);
      }
    };
    if (r) {
      c();
      return;
    }
    r = true;
    let m = Nd(n, l);
    qd("fatal_reporter", () => K(() => import(j("./client-fatal-error-BWzxoPIM.js")), [], import.meta.url)).then(t => {
      window.removeEventListener("error", o);
      window.removeEventListener("unhandledrejection", s);
      window.__webMobileReportClientFatalRejection = t.reportClientFatalRejection;
      t.installClientFatalErrorListeners();
      if ("event" in e) {
        t.reportClientFatalEvent(e.event, m ?? null);
      } else {
        t.reportClientFatalRejection(e.reason, m ?? null);
      }
    }, e => {
      let n = ud(u, l, d);
      let a = dd(e);
      let i = od(e, "message");
      let o = od(e, "name");
      let s = ud(a, typeof e == "string" ? e : typeof i == "string" ? i : undefined, typeof o == "string" ? o : undefined);
      _u({
        source: t?.type === "error" ? "window_error" : "unhandled_rejection",
        reportKind: "fatal",
        reporterMode: "fallback",
        errorClass: u,
        originalErrorFamily: n,
        reporterImportErrorClass: a,
        reporterImportErrorFamily: s,
        ...(m ? {
          importDiagnostic: m
        } : {}),
        failureReason: "unknown",
        message: `client_reporter_import_rejected original_error_class=${u} original_error_family=${n} import_error_class=${a} import_error_family=${s}`
      }, () => {
        r = false;
      });
      c();
    }).catch(() => {});
  };
  let o = e => {
    if (!gd(e)) {
      i({
        event: e
      });
    }
  };
  let s = e => {
    if (!hd(e.reason)) {
      i({
        event: e
      });
    }
  };
  window.__webMobileReportClientFatalRejection = e => {
    if (!hd(e)) {
      i({
        reason: e
      });
    }
  };
  window.addEventListener("error", o);
  window.addEventListener("unhandledrejection", s);
  Jo(e.sessionId);
  if (n.pageViewInteractionSeen === undefined && /\b(?:HeyTap|Oppo)Browser\//i.test(navigator.userAgent)) {
    n.pageViewInteractionSeen = false;
  }
  let l;
  let d = () => {
    let e = () => {
      Os(n, true);
      cl();
    };
    window.addEventListener("pagehide", e, {
      once: true
    });
    document.addEventListener("visibilitychange", e, {
      once: true
    });
    document.addEventListener("freeze", e, {
      once: true
    });
    Os(n);
  };
  document.addEventListener("pointerdown", a, true);
  document.addEventListener("keydown", a, true);
  if (n.pageViewInteractionSeen === false) {
    document.addEventListener("touchstart", a, true);
  }
  En?.();
  En = undefined;
  if ("privacy" in e) {
    En = function (e, t, n) {
      if (globalThis.performance?.getEntriesByType?.("navigation")[0]?.serverTiming?.some(({
        name: e
      }) => e === "conv-trace")) {
        return function (e, t) {
          let n = window.fetch;
          let a = {
            eligible: t => navigator.doNotTrack !== "1" && (!("globalPrivacyControl" in navigator) || navigator.globalPrivacyControl !== true) && e(t),
            send: t
          };
          In = a;
          let r = (e, t) => {
            let r;
            try {
              let n = typeof e == "object" && "url" in e ? e : undefined;
              if (In === a && (t?.method ?? n?.method ?? "GET").toUpperCase() === "GET") {
                let i = function (e) {
                  let t = new URL(e, document.baseURI);
                  if (!T(t)) {
                    return;
                  }
                  let n = /^\/(?:(backend-api|backend-anon)\/)?(conversations?(?:\/.*)?)$/.exec(t.pathname);
                  if (!n?.[2] || !n[1]) {
                    return;
                  }
                  let a = n[2];
                  let r = lu.find(([e]) => e.test(a));
                  if (r) {
                    return {
                      workflow: r[1],
                      route_template: r[2],
                      prefix: n[1]
                    };
                  } else {
                    return undefined;
                  }
                }(n?.url ?? String(e));
                if (i?.prefix && a.eligible(i.workflow)) {
                  let e = function (e) {
                    if (!e) {
                      return false;
                    }
                    if (!Array.isArray(e) && Symbol.iterator in e) {
                      try {
                        return !!Headers.prototype.get.call(e, "oai-device-id") || !!Headers.prototype.get.call(e, "oai-did");
                      } catch {
                        return;
                      }
                    }
                    let t = new Headers(e);
                    return !!t.get("oai-device-id") || !!t.get("oai-did");
                  }(t?.headers ?? n?.headers);
                  if (e !== undefined) {
                    r = function (e, t, n) {
                      let a = function (e) {
                        let t = (e?.split("\n").filter(e => /^\s*at\s|@/.test(e)) ?? []).slice(1, 25).map(D);
                        let n = t.includes("extension");
                        return {
                          caller: [...new Set(t.filter(e => e !== "extension" && e !== "unknown"))].slice(0, 8).join(" > ") || "unknown",
                          extension_frame_observed: n
                        };
                      }(Error().stack);
                      let r = 0;
                      return i => {
                        let o = n.observation_point === "api_client" ? ++r : undefined;
                        try {
                          if (In !== e || !e.eligible(t.workflow)) {
                            return;
                          }
                          let r = i.redirected ? null : i.headers.get("x-oai-request-id");
                          let s = (e => typeof e == "string" && /^[\w-]{1,128}$/.test(e))(r) ? r : undefined;
                          if (n.observation_point === "api_client" && !s) {
                            return;
                          }
                          e.send({
                            workflow: t.workflow,
                            route_template: t.route_template,
                            ...n,
                            ...a,
                            http_status: i.status,
                            request_attempt: o,
                            server_request_id: s
                          });
                        } catch {}
                      };
                    }(a, i, {
                      observation_point: "window_fetch",
                      api_prefix: i.prefix,
                      has_device_header: e
                    });
                  }
                }
              }
            } catch {}
            let i = n.call(window, e, t);
            if (!r) {
              return i;
            }
            let o = r;
            return i.then(e => {
              o(e);
              return e;
            });
          };
          window.fetch = r;
          return () => {
            if (In === a) {
              In = undefined;
            }
            if (window.fetch === r) {
              window.fetch = n;
            }
          };
        }(t, e => {
          fetch(Mn("/events/business"), {
            method: "POST",
            mode: "same-origin",
            credentials: "same-origin",
            referrerPolicy: "no-referrer",
            keepalive: true,
            headers: {
              "content-type": "application/json"
            },
            body: JSON.stringify({
              format: "guest_conversation_request",
              web_frontend: "lightweight_web",
              client_build: xs(n),
              ...e
            })
          }).catch(() => {});
        });
      } else {
        return () => {};
      }
    }(0, () => (pe()?.current() ?? true) && Zo(e.privacy), document.documentElement.dataset.build);
  }
  let u;
  let c;
  let m;
  let p;
  let g = Fs(n, e, su(e.entryContext));
  fu(n, g);
  if (n.pageViewInteractionSeen === false && navigator.userActivation?.isActive === true) {
    d();
  }
  t(g, n);
  if (e.kind !== "home" || e.conversationState.messages.length) {
    il();
  }
  if (e.kind === "conversation" && e.conversation?.sharedContent?.source.kind === "conversation") {
    Promise.all([K(() => import(j("./analytics-B1vF5pVm.js")).then(e => e.n), [], import.meta.url), K(() => import(j("./share-receive-performance-DcvrP1wA.js")), [], import.meta.url)]).then(([{
      analytics: e
    }, {
      setShareReceivePerformanceReporter: t
    }]) => {
      t(({
        payload: t,
        occurredAt: n
      }) => e.track("ChatgptPerformanceLightweightShareReceiveLoad", t, {
        occurredAt: n
      }));
    }).catch(() => {});
  }
  (e => {
    if (Zs.has(document) || (Zs.set(document, undefined), Math.random() >= 0.1)) {
      return;
    }
    let t = {
      composerFocused: false,
      composerInputStarted: false
    };
    Zs.set(document, t);
    let n;
    let a;
    let r;
    let i;
    let o;
    let s = 0;
    let l = false;
    let d = 0;
    let u = (e, n = false) => {
      pl({
        ...t,
        kind: "page_engagement",
        milestone: e,
        visibleDurationMs: Math.min(86399999, Math.round(d))
      }, n, r);
    };
    let c = m => {
      let p = m?.type;
      if (p === "pagehide") {
        l = true;
      } else if (p === "pageshow") {
        l = false;
      }
      let g = !l && js(e);
      let h = g && a !== undefined && a !== e.lastReportedOccurrenceMs && n !== e.lastReportedLocationKey;
      let f = h || p === "pagehide" ? "exit" : g ? undefined : "hidden";
      let v = performance.now();
      if (i !== undefined) {
        d += v - i;
        let e = Ks[s];
        while (e !== undefined && e * 1000 <= d) {
          u(`${e}s`, f !== undefined);
          e = Ks[++s];
        }
        if (f) {
          u(f, true);
          cl();
        }
      }
      clearTimeout(o);
      i = undefined;
      if (h) {
        t.composerFocused = false;
        t.composerInputStarted = false;
        s = 0;
        a = undefined;
        d = 0;
      }
      if (!g || e.lastReportedOccurrenceMs === undefined) {
        return;
      }
      i = v;
      if (a === undefined) {
        n = e.lastReportedLocationKey;
        a = e.lastReportedOccurrenceMs;
        r = window.location.href;
        u("load");
      }
      let b = Ks[s];
      if (b !== undefined) {
        o = setTimeout(c, b * 1000 - d);
      }
    };
    let m = e.onRoute;
    e.onRoute = () => {
      m?.();
      queueMicrotask(c);
    };
    document.addEventListener("visibilitychange", c, true);
    document.addEventListener("visibilitychange", c);
    window.addEventListener("pagehide", c, true);
    window.addEventListener("pageshow", c);
    c();
  })(n);
  window.addEventListener("web-mobile-sentinel-force-login", e => {
    nd({
      body: e instanceof CustomEvent && typeof e.detail == "string" ? e.detail : "Sign in is required to continue.",
      kind: "force_login",
      title: "Sign in to continue"
    });
  });
  K(() => import(j("./native-telemetry-D4RYZMGI.js")).then(a => {
    p = a.installOctaneNativeTelemetry(e, t, n, () => l, () => c, () => m);
    if (u) {
      p.markBehaviorReady(u);
    }
  }), [], import.meta.url).catch(() => {});
  return {
    markBehaviorReady: () => {
      if (!u) {
        u = new Date().toISOString();
        l ??= performance.now();
        c = performance.now();
        window.setTimeout(() => {
          m = performance.now();
        }, 0);
        p?.markBehaviorReady(u);
      }
    },
    suppressCanonicalPageView: e => $s(n, e)
  };
};
var Iu = e => /\b(?:iPhone|iPad|iPod)\b/i.test(e.userAgent) || e.platform === "MacIntel" && e.maxTouchPoints > 1;
var xu = () => {
  let e;
  let t;
  let n;
  let a = new AbortController();
  let r = 0;
  let i = false;
  let o = false;
  let s = new Set();
  let l = {
    form: {
      current: null
    },
    trigger: {
      current: null
    },
    menu: {
      current: null
    },
    files: {
      current: null
    },
    photos: {
      current: null
    },
    camera: {
      current: null
    }
  };
  let d = () => {
    t?.();
    t = a.signal.aborted || i && (!l.menu.current || o) ? undefined : n?.();
  };
  let u = e => {
    let t = e === "composer" ? i : o;
    for (let n of s) {
      if (n.target === e) {
        if (t || a.signal.aborted) {
          n.release?.();
          n.release = undefined;
        } else {
          n.release ??= n.bind();
        }
      }
    }
  };
  return {
    refs: l,
    signal: a.signal,
    captureSelection: () => {
      let e = r;
      return () => !a.signal.aborted && e === r;
    },
    clearSelections: () => {
      r++;
      e?.clearSelections?.();
    },
    get attached() {
      return i;
    },
    get menuAttached() {
      return o;
    },
    get actions() {
      return e;
    },
    setActions: t => a.signal.aborted ? () => {} : (e = t, () => {
      if (e === t) {
        e = undefined;
      }
    }),
    bindNative: e => a.signal.aborted ? () => {} : (n = e, d(), () => {
      if (n === e) {
        t?.();
        t = undefined;
        n = undefined;
      }
    }),
    registerPresentationBindings: (e, t) => {
      if (a.signal.aborted) {
        return () => {};
      }
      let n = {
        target: e,
        bind: t,
        release: (e === "composer" ? i : o) ? undefined : t()
      };
      s.add(n);
      return () => {
        n.release?.();
        n.release = undefined;
        s.delete(n);
      };
    },
    attach: () => a.signal.aborted ? () => {} : (i = true, d(), u("composer"), () => {
      i = false;
      d();
      u("composer");
    }),
    attachMenu: () => a.signal.aborted ? () => {} : (o = true, d(), u("menu"), () => {
      o = false;
      d();
      u("menu");
    }),
    dispose: () => {
      a.abort();
      t?.();
      t = undefined;
      n = undefined;
      for (let e of s) {
        e.release?.();
        e.release = undefined;
      }
      s.clear();
      e = undefined;
      i = false;
      o = false;
    }
  };
};
var Eu = e => {
  let t = ae(e);
  return t.attachments ??= xu();
};
var Lu = e => {
  let t = e.dataset.imagePickerInputId ?? e.dataset.octaneNativeImagePickerInputId;
  let n = t ? e.ownerDocument.getElementById(t) : null;
  let a = (n instanceof HTMLInputElement ? n.dataset.octaneNativeImagePickerSource : undefined) ?? e.dataset.octaneNativeImagePickerSource;
  if (a === "files" || a === "photos" || a === "camera") {
    return a;
  } else {
    return undefined;
  }
};
var Pu = e => {
  let t = Eu(e.ownerDocument);
  let {
    refs: n
  } = t;
  n.form.current = e;
  n.trigger.current = e.querySelector("[data-octane-native-image-menu-trigger]");
  n.menu.current = e.querySelector("#octane-mobile-composer-actions-popover");
  for (let t of e.querySelectorAll("input[data-octane-native-image-picker-source]")) {
    let e = Lu(t);
    if (e) {
      n[e].current = t;
    }
  }
  t.bindNative(() => {
    let a = new AbortController();
    e.addEventListener("click", e => {
      if (!(e.target instanceof Element)) {
        return;
      }
      let a = e.target.closest("button");
      if (a instanceof HTMLButtonElement && !a.disabled && !(n.menu.current?.contains(a) ? t.menuAttached : t.attached)) {
        if (a === n.trigger.current) {
          t.actions?.open(e);
        } else if (a.matches("[data-octane-web-search-toggle], [data-octane-web-search-pill]")) {
          t.actions?.toggleSearch?.(e);
        } else if (a.matches("[data-octane-composer-auth-tool]")) {
          t.actions?.closeMenu?.();
        } else {
          let n = Lu(a);
          if (n) {
            t.actions?.pick(n, e);
          }
        }
      }
    }, {
      signal: a.signal
    });
    e.addEventListener("mousedown", e => {
      if (!t.attached && e.target instanceof Node && n.trigger.current?.contains(e.target)) {
        t.actions?.preserveFocus?.(e);
      }
    }, {
      signal: a.signal
    });
    e.addEventListener("change", e => {
      if (t.attached || !(e.target instanceof HTMLInputElement)) {
        return;
      }
      let a = Lu(e.target);
      if (a && e.target === n[a].current) {
        t.actions?.select(a);
      }
    }, {
      capture: true,
      signal: a.signal
    });
    e.addEventListener("paste", e => {
      if (!t.attached) {
        t.actions?.paste(e);
      }
    }, {
      capture: true,
      signal: a.signal
    });
    return () => a.abort();
  });
  return t;
};
var Ru = e => {
  if (!e) {
    return [];
  }
  let t = Array.from(e.files);
  if (t.length > 0) {
    return t;
  } else {
    return Array.from(e.items).flatMap(e => {
      let t = e.kind === "file" ? e.getAsFile() : null;
      if (t) {
        return [t];
      } else {
        return [];
      }
    });
  }
};
var Cu = e => e != null && (e.files.length > 0 || Array.from(e.types).includes("Files"));
var Mu = {
  xswmg4s: "xswmg4s",
  $$css: true
};
var Tu = {
  x1jpzg1f: "x1jpzg1f",
  $$css: true
};
var Du = {
  x1ghu8rb: "x1ghu8rb",
  $$css: true
};
var ju = {
  xrqfhx3: "xrqfhx3",
  $$css: true
};
var Ou = {
  xt3xqzr: "xt3xqzr",
  $$css: true
};
var $u = {
  x1ag1kke: "x1ag1kke",
  $$css: true
};
var qu = {
  x12z0gml: "x12z0gml",
  $$css: true
};
var Nu = {
  x1ezwhzs: "x1ezwhzs",
  $$css: true
};
var Bu = {
  x1odzlw: "x1odzlw",
  $$css: true
};
var zu = {
  x1rzcoeh: "x1rzcoeh",
  $$css: true
};
var Hu = {
  xv9vkqu: "xv9vkqu",
  $$css: true
};
var Fu = {
  x1rjud4f: "x1rjud4f",
  $$css: true
};
var Uu = {
  x19pufzu: "x19pufzu",
  $$css: true
};
var Wu = {
  x1akn1hg: "x1akn1hg",
  $$css: true
};
var Vu = {
  xq2ey6j: "xq2ey6j",
  $$css: true
};
var Ku = {
  x1m74cky: "x1m74cky",
  $$css: true
};
var Zu = {
  xex8gn0: "xex8gn0",
  $$css: true
};
var Gu = {
  x1tw8sh2: "x1tw8sh2",
  $$css: true
};
var Ju = {
  xzyc9d7: "xzyc9d7",
  $$css: true
};
var Xu = {
  x37rq94: "x37rq94",
  $$css: true
};
var Qu = {
  x1r80a1p: "x1r80a1p",
  $$css: true
};
var Yu = {
  x1bea20h: "x1bea20h",
  $$css: true
};
var ec = {
  xndw08s: "xndw08s",
  $$css: true
};
var tc = {
  xxwiwo5: "xxwiwo5",
  $$css: true
};
var nc = e => {
  let t = e.hasAttribute("data-sidebar-open");
  let n = e.hasAttribute("data-sidebar-gesture-popover");
  Hn(e, ec, t);
  Hn(e, tc, t && !n);
  let a = e.closest("[data-mobile-shell]");
  if (a) {
    Hn(a, Yu, n);
  }
};
var ac = (e, t) => {
  let n = de(e);
  if (n) {
    n.commit(() => n.view.patch({
      sidebarOpen: t
    }));
  } else {
    le(e, {
      sidebarOpen: t
    });
    e.toggleAttribute("data-sidebar-open", t);
    nc(e);
  }
};
var rc = (e, t) => {
  let n = de(e);
  if (n) {
    n.commit(() => n.view.patch({
      sidebarGestureActive: t
    }));
  } else {
    le(e, {
      sidebarGestureActive: t
    });
    e.toggleAttribute("data-sidebar-gesture-popover", t);
    nc(e);
  }
};
var ic = e => {
  if (!le(e, {
    initialDetailOpen: false
  })) {
    e.removeAttribute("data-initial-detail-open");
    Hn(e, Qu, false);
  }
};
var oc = e => {
  let t = Math.max(e.scrollWidth - e.clientWidth, 0);
  if (getComputedStyle(e).direction === "rtl") {
    return -t;
  } else {
    return t;
  }
};
var sc = e => e.scrollWidth - e.clientWidth > 1 && Math.abs(e.scrollLeft) <= 1;
var lc = e => e != null && Bo() && typeof e.showPopover == "function" && typeof e.hidePopover == "function";
var dc = e => e.registerPresentationBindings("composer", () => {
  if (!e.refs.trigger.current?.hasAttribute("popovertarget") && Iu(navigator)) {
    return () => {};
  }
  let t;
  let n = false;
  K(async () => {
    let {
      retainAnchorPositioningPolyfill: e
    } = await import(j("./client-polyfills-XzX7eIvk.js")).then(e => e.t);
    return {
      retainAnchorPositioningPolyfill: e
    };
  }, [], import.meta.url).then(({
    retainAnchorPositioningPolyfill: a
  }) => {
    if (n) {
      return;
    }
    let r = a(e.refs.menu.current);
    t = r.release;
    return r.ready;
  }).catch(() => {});
  return () => {
    n = true;
    t?.();
  };
});
var uc = e => {
  if (e == null) {
    return null;
  }
  let t = e.querySelector("#octane-mobile-composer-actions-popover");
  if (!Iu(navigator) && lc(t)) {
    return null;
  }
  let n = e.querySelector("input[type=\"file\"][data-octane-native-image-picker-source=\"photos\"]");
  if ((t => t instanceof HTMLInputElement && t.form === e && t.type === "file" && t.dataset.octaneNativeImagePickerSource === "photos")(n)) {
    return n;
  } else {
    return null;
  }
};
var cc = ({
  hasNativeImagePicker: e,
  pickerMode: t
}) => e && t !== "native" ? "octane-mobile-composer-actions-popover" : undefined;
var mc = e => {
  let t = e?.headers;
  let n = t?.get("sec-ch-ua-mobile")?.trim();
  return {
    mobileClientHint: n === "?1" || n !== "?0" && undefined,
    platformClientHint: t?.get("sec-ch-ua-platform")?.replace(/^"|"$/g, ""),
    userAgent: t?.get("user-agent") ?? ""
  };
};
var pc = e => /\b(?:iPhone|iPad|iPod)\b/i.test(e.userAgent) || e.platform === "MacIntel" && e.maxTouchPoints > 1;
var gc = ({
  mobileClientHint: e,
  platformClientHint: t,
  userAgent: n,
  platform: a,
  maxTouchPoints: r = 0
}) => e === true || t === "Android" || t === "iOS" || !!/ipad|tablet|kindle|silk|playbook|android(?!.*mobile)/i.test(n) || a === "MacIntel" && !!(r > 1) || e !== false && /android|iphone|ipod|mobile|crios|fxios|edgios|opios/i.test(n);
var hc = e => {
  let t;
  let n;
  let a;
  let r = e.ownerDocument;
  let i = function () {
    let e = performance.now();
    let t = ht();
    let n = gc({
      userAgent: navigator.userAgent,
      platform: navigator.platform,
      maxTouchPoints: navigator.maxTouchPoints
    });
    let a = false;
    return r => {
      if (!a) {
        a = true;
        try {
          (e => {
            K(async () => {
              let {
                analytics: e
              } = await import(j("./analytics-B1vF5pVm.js")).then(e => e.n);
              return {
                analytics: e
              };
            }, [], import.meta.url).then(({
              analytics: t
            }) => t.track("ChatgptDictationStartupOutcome", e)).catch(() => {});
          })({
            attemptId: t,
            webClient: "lightweight_web",
            webDeviceClass: n ? "mobile_web" : "desktop_web",
            surface: "chatgpt_composer",
            trigger: n ? "tap" : "click",
            outcome: r,
            ...(r === "ready" ? {
              readySignalKind: "ui_ready",
              readyElapsedMs: performance.now() - e
            } : {})
          });
        } catch {}
      }
    };
  }();
  let o = r.defaultView;
  let s = ae(r);
  let l = de(e);
  let d = o?.location.href;
  let u = e.action;
  let c = r.documentElement.getAttribute("data-conversation-retry-owner");
  let m = l?.presentation.getSnapshot().phase;
  let p = l?.view.getSnapshot().conversationSurface?.id;
  let g = l?.view.getSnapshot().conversationHidden;
  let h = new AbortController();
  let f = new AbortController();
  let v = {
    signal: f.signal
  };
  let b = false;
  let y = () => {
    f.abort();
    t?.();
    n?.();
    a?.();
  };
  let w = () => {
    if (!b) {
      b = true;
      i("cancelled");
      h.abort();
      y();
    }
  };
  let k = () => {
    let t = !b && !s.discarded && !s.lifetime.signal.aborted && e.isConnected && !s.composer?.getSnapshot().inert && !s.composer?.getSnapshot().navigationPending && r.documentElement.getAttribute("data-conversation-retry-owner") === c && o?.location.href === d && e.action === u && (!l || !l.presentation.retired && l.presentation.getSnapshot().phase === m && l.view.getSnapshot().conversationSurface?.id === p && l.view.getSnapshot().conversationHidden === g);
    if (!t) {
      w();
    }
    return t;
  };
  let _ = () => {
    k();
  };
  o?.addEventListener("pagehide", w, v);
  o?.addEventListener("popstate", _, v);
  s.lifetime.signal.addEventListener("abort", w, v);
  t = l?.presentation.subscribe(_);
  n = l?.view.subscribe(_);
  a = s.composer?.controls$.subscribe(_);
  return {
    dispose: w,
    isCurrent: k,
    settle: () => {
      if (!b) {
        b = true;
        y();
      }
    },
    reportStartup: i,
    signal: h.signal
  };
};
var fc = false;
var vc = async e => {
  if (fc || Ln?.getTracks().some(e => e.readyState === "live")) {
    throw new DOMException("Microphone is already in use", "NotReadableError");
  }
  fc = true;
  try {
    let t = await (e => {
      let t = t => e() ? navigator.mediaDevices.getUserMedia({
        audio: {
          ...(t ? {
            deviceId: {
              exact: t
            }
          } : {}),
          channelCount: 1,
          sampleRate: 4000
        }
      }) : Promise.reject(new DOMException("Dictation attempt retired", "AbortError"));
      if (typeof navigator.mediaDevices.enumerateDevices == "function") {
        return (async () => {
          let e = (await navigator.mediaDevices.enumerateDevices()).filter(e => e.kind === "audioinput");
          let t = e.find(e => e.deviceId === "default");
          let n = e.some(e => e.label.toLowerCase().includes("iphone"));
          return e.find(e => n && !e.label.toLowerCase().includes("iphone") || !n && t && e.deviceId === t.deviceId)?.deviceId ?? e[0]?.deviceId;
        })().then(t, () => t());
      } else {
        return t();
      }
    })(e);
    if (!e()) {
      t.getTracks().forEach(e => e.stop());
      throw new DOMException("Dictation attempt retired", "AbortError");
    }
    Ln = t;
    return t;
  } finally {
    fc = false;
  }
};
var bc = new WeakMap();
var yc = e => e.isTrusted || e.target != null && (bc.has(e.target) || Reflect.get(e.target, Symbol.for("openai.lightweight-web.native-cold-feature-click")) === true);
var wc = e => {
  let t = e.closest("[data-octane-settings-open-sidebar]");
  return () => t == null || t.isConnected && t.hasAttribute("data-octane-settings-open-sidebar") && !t.matches(":disabled") && !t.closest("[hidden], [inert]") && t.closest("[data-settings-page]")?.matches("dialog[open], [data-octane-settings-delivery]") === true;
};
var kc = e => {
  if (e[2] !== document || e[9] === undefined || e[10] === undefined) {
    return false;
  }
  let t = e[2].cookie;
  return mi(t) === e[9] && we(t) === e[10] && (e[4] ? Ae(e[4]) : Se() === undefined);
};
var _c = new WeakMap();
var Sc = (e, t) => {
  let n = e.target && _c.get(e.target);
  if (n) {
    return n;
  }
  let a = [];
  for (let e = t; e; e = e.parentElement) {
    let t = {
      ...e.dataset
    };
    a.push([e.id, t, e, e instanceof HTMLAnchorElement ? e.href : undefined]);
  }
  let r = document.cookie;
  return [t, a[0][1], document, window.location.href, Se(), yc(e), Date.now(), e.isTrusted ? e.type : undefined, a, mi(r), we(r)];
};
var Ac = new WeakMap();
var Ic = Infinity;
var xc = e => e.querySelector("[data-octane-shell-layout]")?.matches("[data-testid=\"mobile-app-shell-fallback\"]") && !CSS.supports("animation-timeline: scroll()") ? null : e.querySelector("[data-testid=mobile-app-shell-scroll-container]");
var Ec = e => Bo() && typeof e?.showPopover == "function" && zo(e);
var Lc = e => e.matches("[data-octane-followup-loading], [data-octane-followup-submitting]") || !!e.querySelector("[data-stop-generating]");
var Pc = (e, t) => {
  oe(e)?.mobileProductPopoverReady$.set(true);
};
var Rc = e => !Pn || e?.isTrusted && e.timeStamp > Ic ? (Ic = Infinity, Pn = Wd("native-cold-feature-bootstrap", () => qd("cold_features", () => K(() => import(j("./native-cold-feature-bootstrap-K6TjneS8.js")), [], import.meta.url))).catch(e => {
  Ic = new Event("error").timeStamp;
  try {
    let t = window.__webMobileReportClientFatalRejection;
    if (t) {
      Promise.resolve(t(e)).catch(() => {});
    } else {
      globalThis.reportError(e);
    }
  } catch {}
  throw e;
})) : Pn;
var Cc = e => {
  let t = Ac.get(e);
  if (t) {
    return t;
  }
  let n;
  let a;
  let r;
  let i = [];
  let o = [];
  let s = false;
  let l = () => !!e.querySelector("[data-desktop-layout]");
  let d = xc(e);
  let u = d?.closest("[data-initial-detail-open]");
  if (d && u) {
    d.scrollTo({
      behavior: "instant",
      left: oc(d)
    });
    window.setTimeout(() => ic(u));
  }
  let c = e => e instanceof Element && !e.closest("[data-canonical-dil-root], [data-assistant-interactive-map], [data-assistant-static-map-featured-track], [data-assistant-image-gallery], [data-assistant-image-carousel], [data-assistant-nav-list-carousel], [data-user-image-gallery], [data-carousel]");
  let m = new AbortController();
  let p = (e, t) => {
    d?.addEventListener(e, t, {
      capture: true,
      passive: true,
      signal: m.signal
    });
  };
  let g = (e, t, n, r) => {
    let i;
    p(e, e => {
      let t = n(e);
      if (e.isTrusted && t && !l()) {
        s = false;
        a = undefined;
        i = c(e.target) ? t : undefined;
      }
    });
    p(t, e => {
      if (!e.isTrusted || !i || !c(e.target)) {
        return;
      }
      let t = r(e, i);
      if (!t) {
        return;
      }
      let n = Math.abs(t.clientX - i.clientX);
      if (n > 6 && n > Math.abs(t.clientY - i.clientY)) {
        s = true;
        a = e;
      }
    });
  };
  g("pointerdown", "pointermove", e => e.button === 0 ? e : undefined, (e, t) => e.pointerId === t.pointerId ? e : undefined);
  g("touchstart", "touchmove", e => e.changedTouches[0], (e, t) => Array.from(e.changedTouches).find(e => e.identifier === t.identifier));
  p("wheel", e => {
    if (e.isTrusted && !l() && c(e.target) && Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      s = true;
      a = e;
    }
  });
  let h = "a[data-octane-navigation-item=\"new_chat\"], a[data-mobile-new-chat], [data-assistant-interactive-map-expand], [data-octane-product-card-header-trigger], [data-assistant-nav-list-trigger], [data-assistant-businesses-map-trigger], [data-assistant-map-trigger], [data-assistant-entity-metadata-trigger], [data-assistant-product-trigger], [data-assistant-sources-trigger], [data-assistant-entity-trigger], [data-octane-korean-company-information-trigger], [data-desktop-sidebar-toggle], [data-sidebar-trigger], [data-octane-settings-open-sidebar]";
  let f = t => {
    let {
      target: n
    } = t;
    let r = t.type === "scrollend" || t.type === "scrollsnapchange";
    if (t.defaultPrevented || !yc(t) && (!s || n !== d || !r) || !(n instanceof Element) || !e.contains(n) || n.closest("[data-canonical-dil-root]")) {
      return;
    }
    let o = !(t instanceof MouseEvent) || !t.button && !t.altKey && !t.ctrlKey && !t.metaKey && !t.shiftKey;
    if (t.type === "keydown") {
      let e = n.closest(h);
      if (!(t instanceof KeyboardEvent) || t.key !== "Enter" && t.key !== " " || t.altKey || t.ctrlKey || t.metaKey || e == null || !(e instanceof HTMLButtonElement) && (!(e instanceof HTMLAnchorElement) || t.key !== "Enter") && e.getAttribute("role") !== "button") {
        return;
      }
    } else if (r) {
      if (n !== d || l() || !s) {
        return;
      }
    } else if (n.closest(h) == null) {
      return;
    }
    if (n.closest("a[data-mobile-new-chat], a[data-octane-navigation-item=\"new_chat\"]") && !document.getElementById("mobile-new-chat-dialog")) {
      return;
    }
    let u = n.closest("[data-assistant-sources-trigger]");
    let c = u && o ? Sc(t, u) : undefined;
    fl(t);
    i.push([t, n, c, wc(n)]);
    t.preventDefault();
    t.stopImmediatePropagation();
    let m = r ? a : t;
    a = undefined;
    y(m).catch(() => {});
  };
  let v = t => {
    for (let n of ["click", "keydown"]) {
      e[t](n, f, true);
    }
    for (let e of ["scrollend", "scrollsnapchange"]) {
      d?.[t](e, f, true);
    }
  };
  v("addEventListener");
  if (d && !("onscrollend" in window)) {
    K(() => import(j("./client-polyfills-XzX7eIvk.js")).then(e => e.t).then(e => e.ensureScrollEndPolyfill()), [], import.meta.url).then(() => {
      if (!m.signal.aborted) {
        d.removeEventListener("scrollend", f, true);
        d.addEventListener("scrollend", f, true);
      }
    }).catch(() => {});
  }
  let b = (t = false) => {
    v("removeEventListener");
    if (!t) {
      m.abort();
    }
    for (let n of i.splice(0)) {
      let [a, r, i, o] = n;
      if (e.isConnected && r.isConnected && e.contains(r) && o()) {
        if (a instanceof MouseEvent || a instanceof KeyboardEvent) {
          if (t && r.closest("[data-sidebar-trigger][popovertarget]")) {
            continue;
          }
          if (a.isTrusted) {
            bc.set(r, undefined);
          }
          if (i) {
            _c.set(r, i);
          }
          try {
            vl(a, () => {
              if (a instanceof MouseEvent) {
                let e = new MouseEvent(a.type, a);
                r.dispatchEvent(e);
              } else if (r instanceof HTMLElement) {
                r.click();
              }
            });
          } finally {
            bc.delete(r);
            _c.delete(r);
          }
        } else {
          r.dispatchEvent(new Event(a.type, {
            bubbles: true,
            cancelable: true
          }));
        }
      }
    }
    if (t && e.isConnected) {
      v("addEventListener");
    }
  };
  let y = t => {
    if (t && yc(t) && !l() && (s || t.target instanceof Element && e.contains(t.target) && t.target.closest("[data-sidebar-trigger][popovertarget], [data-octane-settings-open-sidebar]"))) {
      if (!iu) {
        iu = true;
        (An = K(() => import(j("./native-mobile-sidebar-controller-CJNWvuy6.js")), [], import.meta.url)).catch(() => {});
      }
    }
    return r ??= Promise.all([Rc(t), nn(e.ownerDocument)]).then(([t]) => {
      if (e.isConnected) {
        n = t;
        for (let e of o.splice(0)) {
          e(t);
        }
        queueMicrotask(b);
      } else {
        b();
      }
    }).catch(e => {
      r = undefined;
      a = undefined;
      if (s && d?.closest("[data-testid=\"mobile-app-shell-fallback\"]")) {
        s = false;
        d.scrollTo({
          behavior: "instant",
          left: oc(d)
        });
      }
      b(!n);
      throw e;
    });
  };
  let w = {
    hasPendingSidebarGesture: () => s,
    install: e => {
      if (n) {
        e(n);
      } else {
        o.push(e);
      }
    },
    request: y
  };
  Ac.set(e, w);
  e.setAttribute("data-octane-cold-picker-ready", "");
  queueMicrotask(() => e.dispatchEvent(new Event("web-mobile-composer-image-picker-ready", {
    bubbles: true
  })));
  return w;
};
var Mc = (e, t, n) => {
  let a;
  let r = Cc(e);
  let i = xc(e);
  let o = i?.closest("[data-initial-detail-open]");
  let s = false;
  let l = () => {
    if (s) {
      return true;
    }
    if (o && !i?.querySelector(":scope > [data-swipe-gesture-track] > [data-swipe-initial-snap-point]")) {
      return false;
    }
    s = true;
    a?.();
    let n = e.querySelector("[data-octane-sidebar-popover]");
    if (o == null || !r.hasPendingSidebarGesture() && !o.hasAttribute("data-sidebar-open") && e.querySelector("[data-sidebar-trigger]")?.getAttribute("aria-expanded") !== "true" && !Ec(n)) {
      if (i && o) {
        i.scrollTo({
          behavior: "instant",
          left: oc(i)
        });
      }
      ((e, t) => {
        let n = de(e);
        if (!n) {
          return;
        }
        let a = n.view.getSnapshot();
        if (a.shellKind !== "desktop") {
          let n = xc(e);
          let r = e.querySelector("[data-octane-sidebar-popover]");
          le(e, {
            sidebarOpen: t.sidebarTriggerMode === "default" && (!!Ec(r) || !!n && !!sc(n) && (!!CSS.supports("scroll-initial-target: nearest") || !a.initialDetailOpen))
          });
          return;
        }
        let r = a.sidebarCollapsed;
        e.querySelectorAll("[data-desktop-sidebar-toggle]").forEach(e => {
          e.disabled = false;
          e.hidden = false;
          e.setAttribute("aria-expanded", String(!r));
          e.setAttribute("aria-label", r ? t.openSidebarLabel : t.closeSidebarLabel);
          let n = r ? e.dataset.sidebarHiddenIcon : e.dataset.sidebarIcon;
          if (n != null) {
            e.querySelector("svg use")?.setAttribute("href", n);
          }
        });
      })(e, t);
    }
    if (o) {
      setTimeout(() => ic(o));
    }
    return true;
  };
  if (!l() && n) {
    let t = () => {
      if (e.isConnected && i && e.contains(i)) {
        l();
      } else {
        s = true;
        a?.();
      }
    };
    a = n(t);
    t();
    if (s) {
      a();
    }
  }
  if (!t.deferMobileWordmarkUpsellPresentation) {
    Pc(e);
  }
  let d;
  let u = false;
  r.install(n => {
    d = n.installOctaneColdSidebarFeatures(e, {
      ...t,
      preserveInitialScrollPosition: r.hasPendingSidebarGesture()
    });
    if (u) {
      d.revealMobileWordmarkUpsell();
    }
  });
  let c = e.querySelector("[data-octane-sidebar-popover]");
  if (e.querySelector("[data-desktop-layout]") || t.sidebarTriggerMode === "default" && Ec(c)) {
    r.request().catch(() => {});
  }
  return {
    revealMobileWordmarkUpsell: () => {
      u = true;
      if (d) {
        d.revealMobileWordmarkUpsell();
      } else {
        Pc(e);
      }
    }
  };
};
var Tc = e => {
  let t = Cc(e);
  t.install(t => t.installOctaneColdComposerPresentation(e));
  let n = Qa();
  let a = e.querySelector("[data-mobile-composer]");
  let r = a?.elements.namedItem("imageAttachments");
  if (n.images.length > 0 || n.hasPendingUpload || n.statusMessage || a?.hasAttribute("data-octane-native-image-upload-pending") === true || r instanceof HTMLInputElement && r.value !== "[]") {
    t.request().catch(() => {});
  }
};
var Dc = (e, t, n) => {
  let a = Cc(e);
  a.install(a => a.installOctaneColdAuxiliaryControllers(e, t, n));
  let r = e.querySelector("[data-mobile-composer]");
  let i = r?.querySelector("[data-start-dictation]");
  if (r && i) {
    let n = r.querySelector("[data-mobile-composer-prompt]");
    let a = ae(r.ownerDocument);
    if (a.discarded) {
      return;
    }
    let o;
    let s = false;
    a.dictationStart = l => {
      let d = a.composer?.formRef.current ?? r;
      let u = l.currentTarget instanceof HTMLButtonElement ? l.currentTarget : i;
      if (a.discarded || s || !l.isTrusted || l.defaultPrevented || l.button !== 0 || l.altKey || l.ctrlKey || l.metaKey || l.shiftKey || u.disabled || u.hidden || !d.isConnected || ln() || (a.composer ? a.composer.isDictationStartBlocked() : n?.disabled === true || n?.readOnly === true || r.matches("[inert], [data-conversation-navigation-pending], [data-octane-native-image-upload-pending], [data-octane-dictation-transcript-pending]")) || document.documentElement.hasAttribute("data-conversation-gated") || document.querySelector(window.matchMedia("(min-width: 48rem)").matches ? "dialog[open]:not([data-cookie-consent])" : "dialog[open]")) {
        return;
      }
      let c = hc(d);
      let m = typeof navigator.mediaDevices?.getUserMedia == "function" && typeof MediaRecorder !== "undefined" ? vc(c.isCurrent) : undefined;
      m?.catch(() => {});
      l.preventDefault();
      s = true;
      o = c;
      let p = false;
      let g = () => {
        if (!p) {
          p = true;
          (e => {
            e?.then(e => e.getTracks().forEach(e => e.stop()), () => {});
          })(m);
        }
      };
      let h = () => {
        g();
        if (o === c) {
          o = undefined;
          s = false;
        }
      };
      c.signal.addEventListener("abort", h, {
        once: true
      });
      Wd("native-dictation-loader-controller", () => K(() => import(j("./native-dictation-loader-controller-CzAh_T9_.js")).then(e => e.t), [], import.meta.url)).then(({
        installOctaneNativeDictationLoader: n
      }) => {
        if (o === c && c.isCurrent()) {
          c.signal.removeEventListener("abort", h);
          n(e, t, {
            microphone: m,
            attempt: c
          });
        } else {
          g();
          c.dispose();
        }
      }).catch(() => {
        g();
        c.reportStartup("failed");
        c.dispose();
      }).finally(() => {
        c.signal.removeEventListener("abort", h);
        if (o === c) {
          o = undefined;
          s = false;
        }
      });
    };
    a.bindDictationStart = () => {
      let e = e => {
        if (!a.composer?.dictationActions?.onStart) {
          a.dictationStart?.(e);
        }
      };
      i.addEventListener("click", e);
      return () => i.removeEventListener("click", e);
    };
    a.releaseDictationStart?.();
    a.releaseDictationStart = a.composer ? a.composer.registerNativeBindings(a.bindDictationStart) : a.bindDictationStart();
  }
  if (e.querySelector("[data-octane-korean-company-information-trigger]")) {
    a.request().catch(() => {});
  }
};
var jc = (e, t, n) => {
  let a = e.querySelector("[data-mobile-composer]");
  if (!a) {
    return;
  }
  let r = Pu(a);
  if (r.signal.aborted) {
    return;
  }
  let {
    refs: i
  } = r;
  let o = new AbortController();
  let s = dc(r);
  o.signal.addEventListener("abort", s, {
    once: true
  });
  let l;
  let d;
  let u = window.matchMedia("(min-width: 48rem)");
  let c = () => i.form.current;
  let m = () => {
    let e = c();
    if (!e?.isConnected || r.signal.aborted) {
      return true;
    }
    let t = oe(e)?.getSnapshot();
    if (t) {
      return t.inert || t.gated || t.promptDisabled || t.navigationPending || t.initialSubmitting || t.followupLoading || t.followupSubmitting || t.dictationPending || t.phase !== "send" || Qa().hasPendingUpload || ln() || !!document.querySelector(u.matches ? "dialog[open]:not([data-cookie-consent])" : "dialog[open]");
    } else {
      return !((e, t = true) => !la(e) && !Lc(e) && !document.querySelector(t ? "dialog[open]:not([data-cookie-consent])" : "dialog[open]"))(e, u.matches);
    }
  };
  let p = false;
  let g = false;
  let h = () => {
    if (d) {
      tr(false);
    }
    d?.onQueued?.(undefined);
    d = undefined;
  };
  let f = () => {
    h();
    o.abort();
  };
  r.signal.addEventListener("abort", f, {
    once: true,
    signal: o.signal
  });
  let v = () => {
    let r = "module";
    return l ??= Promise.all([Wd("native-image-upload-loader-controller", () => K(() => import(j("./native-image-upload-loader-controller-C9Qj9-Wr.js")), [], import.meta.url)), nn(a.ownerDocument)]).then(([a]) => {
      if (c()?.isConnected && !o.signal.aborted) {
        r = "install_exception";
        if (!a.installOctaneNativeImageUploadLoader(e, t, n, d, g)) {
          r = "install_unavailable";
          throw Error("Native image upload unavailable");
        }
        d = undefined;
        p = true;
        o.abort();
      }
    }).catch(e => {
      l = undefined;
      if (r !== "module") {
        g = false;
      }
      if (d) {
        tr(false);
      }
      if (d && d.isCurrent?.() !== false && c()?.isConnected && !o.signal.aborted && !m()) {
        let t = V(e);
        Su(e, "image_upload_startup", {
          uploadStartupStage: t ? "presentation_css" : r,
          ...(t ? {
            uploadCssFailureReason: t
          } : {})
        });
      }
      d?.onQueued?.(undefined);
      d = undefined;
    });
  };
  let b = () => {
    Ho(i.menu.current);
    n({
      action: "login_or_signup",
      entryPoint: "file_upload_no_auth_inline_upsell",
      entryTrigger: "automatic"
    });
  };
  let y = (e, t) => {
    if (!t() || o.signal.aborted || m()) {
      return false;
    }
    let n = i[e].current;
    let a = c();
    if (!a || !n || n.disabled) {
      return false;
    }
    let r = ru(a, 4);
    let s = Qa().images.length;
    try {
      let e = a.elements.namedItem("imageAttachments");
      let t = e instanceof HTMLInputElement ? JSON.parse(e.value) : undefined;
      if (Array.isArray(t)) {
        s = Math.max(s, t.length);
      }
    } catch {}
    if (s >= r) {
      b();
      return true;
    } else {
      n.click();
      Ho(i.menu.current);
      v();
      return true;
    }
  };
  let w = (e, t) => {
    if ((e => !e.defaultPrevented && e.button === 0 && !e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey && !m())(t)) {
      t.preventDefault();
      y(e, () => true);
    }
  };
  let k = (e, t, n = false, a) => {
    if (m() || e.length === 0 || a?.() === false || !tr(true)) {
      return false;
    }
    let i;
    let o = new Promise(e => {
      i = e;
    });
    let s = r.captureSelection();
    d = {
      files: e,
      source: t,
      requiresDocumentCheck: n,
      isCurrent: () => s() && a?.() !== false,
      onQueued: i
    };
    v();
    return o;
  };
  let _ = r.setActions({
    clearSelections: h,
    requestPicker: y,
    requestMenu: (e, t) => {
      if (e === "photos") {
        return y(e, t);
      }
      let n = i.menu.current;
      return !!t() && !o.signal.aborted && !r.signal.aborted && !!c()?.isConnected && !Jl() && !!i[e].current && !!lc(n) && (i.trigger.current?.focus({
        preventScroll: true
      }), n.showPopover(), zo(n));
    },
    queue: async (e, t) => (await k(e, "files", false, t)) || undefined,
    queueFiles: (e, t, n) => {
      let a = Qa();
      return !(a.images.length > 0) && !a.hasPendingUpload && k(e, t, true, n);
    },
    open: e => {
      if (!e.defaultPrevented && e.button === 0) {
        if (o.signal.aborted || r.signal.aborted || !c()?.isConnected || i.trigger.current?.disabled || Jl()) {
          e.preventDefault();
        } else {
          gl.track("attachment_button_clicked");
          if (uc(c())) {
            w("photos", e);
          }
        }
      }
    },
    preserveFocus: e => {
      if (e.button === 0 && !u.matches && i.trigger.current?.hasAttribute("popovertarget")) {
        e.preventDefault();
      }
    },
    pick: w,
    select: e => {
      let t = i[e].current;
      if (!t) {
        return;
      }
      let n = [...(t.files ?? [])];
      t.value = "";
      k(n, e, e === "files");
    },
    paste: e => {
      let t = e.clipboardData;
      if (!t || t.getData("text/plain")) {
        return;
      }
      let n = Ru(t).filter(e => e.type.startsWith("image/"));
      if (n.length !== 0 && !m()) {
        e.preventDefault();
        k(n, "files");
      }
    },
    toggleSearch: e => {
      if (!m()) {
        e.preventDefault();
        g = !g;
        v();
      }
    },
    closeMenu: () => Ho(i.menu.current)
  });
  o.signal.addEventListener("abort", _, {
    once: true
  });
  a.addEventListener("submit", () => queueMicrotask(() => {
    if (Lc(a)) {
      g = false;
    }
  }), {
    capture: true,
    signal: o.signal
  });
  let S = e => {
    let t = e.dataTransfer;
    if (!p && u.matches && Cu(t)) {
      e.preventDefault();
      if (m()) {
        t.dropEffect = "none";
      } else if (e.type === "drop") {
        k([...t.files], "files", true);
      } else {
        t.dropEffect = "copy";
        v();
      }
    }
  };
  for (let e of ["dragenter", "dragover", "drop"]) {
    document.addEventListener(e, S, {
      capture: true,
      signal: o.signal
    });
  }
  window.addEventListener("pagehide", () => {
    f();
    window.addEventListener("pageshow", () => {
      if (c()?.isConnected && !r.signal.aborted) {
        jc(e, t, n);
      }
    }, {
      once: true
    });
  }, {
    once: true,
    signal: o.signal
  });
  let [A] = performance.getEntriesByType("navigation");
  let I = false;
  try {
    I = sessionStorage.getItem("oai/apps/lightweight-web/composerImageDraft/presence/v1") != null;
  } catch {}
  if (typeof PerformanceNavigationTiming !== "undefined" && A instanceof PerformanceNavigationTiming && (A.type === "reload" || A.type === "back_forward" || I)) {
    K(async () => {
      let {
        restoreOctaneImageDraft: e
      } = await import(j("./native-image-draft-recovery-Cag3vION.js"));
      return {
        restoreOctaneImageDraft: e
      };
    }, [], import.meta.url).then(({
      restoreOctaneImageDraft: e
    }) => e(a, t, v)).catch(() => {});
  }
};
var Oc = ["continue_with_social", "login", "login_or_signup", "page_loaded", "signup", "welcome_back_modal_auto_shown"];
var $c = ["automatic", "cta"];
var qc = ["deep_research", "image_gen_google_sign_in", "images_trending_page_try_it", "new_chat_footer", "new_chat_inline", "search_chats"];
var Nc = ["404_page", "auth_login_page", "chat_stage_login_banner", "chat_stage_sidebar", "file_upload_no_auth_inline_upsell", "img_gen_no_auth_inline_upsell", "login_modal", "mobile_bottom_sheet", "mobile_chat_stage_header", "new_chat_modal", "no_auth_soft_rate_limit_modal", "plus_menu_option_add_files", "sidebar_bottom_unit", "sidebar_hover_card"];
var Bc = ["connected_apps_access", "conversation_history_search", "data_analysis_execution", "deep_research", "document_analysis", "file_generation_download", "health_experience", "image_generation", "interactive_app_creation", "interactive_study", "personalized_advice", "professional_assistance", "response_personalization", "saved_memory", "scheduled_tasks", "step_by_step_guidance", "voice_conversation", "writing_assistance"];
var zc = e => typeof e == "string" && /^[\w-]{1,256}$/.test(e);
var Hc = e => Bc.includes(e);
var Fc = () => {
  let e;
  let t;
  let n = new AbortController();
  let a = {
    capture: true,
    signal: n.signal
  };
  let r = ["pointerover", "focusin", "pointerdown", "pointermove", "pointerup", "pointercancel", "contextmenu", "beforetoggle", "toggle"];
  let i = a => {
    if (!a.isTrusted) {
      return;
    }
    let {
      type: r
    } = a;
    if (r === "focusin" || r === "pointer" + (a.pointerType === "touch" ? "down" : "over")) {
      let i = a.target instanceof Element && a.target.closest("[data-oai-tooltip]");
      if (!i || r === "focusin" && e?.type === "pointerdown") {
        return;
      }
      e = a;
      t ??= Promise.all([K(() => import(j("./tooltip-runtime-DKwNxu5G.js")), [], import.meta.url), nn(i.ownerDocument)]).then(([{
        installAnchoredTooltips: t
      }]) => {
        t({
          initialEvent: e
        });
        n.abort();
        e = undefined;
      }).catch(() => {
        n.abort();
        e = undefined;
      });
    } else if (e && (a.newState === "open" || e.type === "pointerdown" && (r !== "pointermove" || (a.clientX - e.clientX) ** 2 + (a.clientY - e.clientY) ** 2 > 100))) {
      e = undefined;
    }
  };
  for (let e of r) {
    document.addEventListener(e, i, a);
  }
  window.addEventListener("scroll", i, a);
};
var Uc = [undefined, false, false, undefined];
var Wc = (e, t, n) => {
  let a = e === "initial" && t === undefined && undefined;
  if (a) {
    undefined[1] = false;
  }
  Uc[0] = e;
  Uc[1] = false;
  Uc[2] = false;
  Uc[3] = {
    streamType: e
  };
  if (!a) {
    gl.track("conversation_submitted", {
      streamType: e,
      occurredAt: n
    });
  }
};
var Vc = Symbol.for("web-mobile.beacon-auth");
var Kc = e => {
  let t = e.getAll("mweb_source");
  return t.length === 1 && t[0] === "translate";
};
var Zc = e => typeof e == "string" && e.length > 0 && e.length <= 256 && /^[A-Za-z0-9_-]+$/.test(e);
var Gc = e => (e => typeof e == "object" && !!e && !Array.isArray(e))(e) && Zc(e.conversationId) && (e.profile === undefined || e.profile === "translate") && (e.lastCompletedMessageId === undefined || e.profile === "translate" && Zc(e.lastCompletedMessageId)) && typeof e.autoResume == "boolean" && typeof e.expiresAtMs == "number" && Number.isFinite(e.expiresAtMs) && typeof e.proof == "string" && /^[A-Za-z0-9_-]{43}$/.test(e.proof);
var Jc = () => {
  try {
    window.localStorage.removeItem("oai/apps/noAuthRecentChatPointer.v1");
  } catch {}
};
var Xc = (e = Date.now()) => {
  let t;
  try {
    let e = window.localStorage.getItem("oai/apps/noAuthRecentChatPointer.v1");
    t = e ? JSON.parse(e) : undefined;
  } catch {
    Jc();
    return;
  }
  if (Gc(t) && !(t.expiresAtMs <= e)) {
    return t;
  }
  if (t !== undefined) {
    Jc();
  }
};
var Qc = (e, t) => {
  if (!t || !Zc(e)) {
    return;
  }
  let n = {
    conversationId: e,
    ...t
  };
  if (Gc(n)) {
    if (n.profile) {
      try {
        ((e, t) => {
          let n = window.navigation;
          let a = n?.currentEntry?.getState();
          window.history.replaceState(t, "", undefined);
          if (a !== undefined) {
            n?.updateCurrentEntry({
              state: a
            });
          }
        })(0, {
          ...window.history.state,
          translateChatPointer: n
        });
      } catch {}
    }
    try {
      window.localStorage.setItem("oai/apps/noAuthRecentChatPointer.v1", JSON.stringify(n));
    } catch {
      Jc();
      return;
    }
  }
};
var Yc = (e = Date.now()) => {
  let t = new URLSearchParams(window.location.search);
  if (!Kc(t)) {
    return;
  }
  for (let t of [window.navigation?.currentEntry?.getState()?.translateChatPointer, window.history.state?.translateChatPointer]) {
    if (Gc(t) && t.profile === "translate" && t.expiresAtMs > e) {
      return t;
    }
  }
  let n = /^\/uc\/([^/]+)$/.exec(window.location.pathname)?.[1];
  let a = t.getAll("translate_chat_message");
  let r = a.length === 0 || a.length === 1 && Zc(a[0]);
  let i = t.getAll("noauth_recent_chat");
  let o = i.length === 1 && /^(\d{1,16})\.([A-Za-z0-9_-]{43})$/.exec(i[0]);
  let s = o ? Number(o[1]) : 0;
  if (Zc(n) && o && r && Number.isSafeInteger(s) && s > e) {
    return {
      conversationId: n,
      profile: "translate",
      autoResume: false,
      expiresAtMs: s,
      proof: o[2],
      ...(a.length === 1 ? {
        lastCompletedMessageId: a[0]
      } : {})
    };
  }
  let l = Xc(e);
  if (l?.profile === "translate") {
    return l;
  } else {
    return undefined;
  }
};
var em = "data-mobile-auth-entry-beacon-benefit-id";
var tm = "data-mobile-auth-entry-beacon-id";
var nm = new WeakMap();
var am = new WeakSet();
var rm = {
  action: "login_or_signup",
  entryPoint: "mobile_bottom_sheet",
  entryTrigger: "automatic"
};
var im = e => e?.entryTrigger === "cta" && !e.urlIntent && (!e.conversationHandoffSource || e.conversationHandoffSource === "no_auth_login_upsell_banner") && (e.action === "login" || e.action === "signup") && (e.beaconId === "no_auth_login_upsell_banner" || !e.beaconId && e.entryPoint === "mobile_chat_stage_header");
var om = ({
  action: e,
  beaconBenefitId: t,
  beaconId: n,
  entryElement: a,
  entryPoint: r,
  entryTrigger: i
}) => ({
  "data-mobile-auth-entry-action": e,
  ...(zc(n) && {
    [tm]: n,
    ...(n === "no_auth_login_upsell_banner" && typeof t == "string" && t.length > 0 && {
      [em]: t
    })
  }),
  ...(a && {
    "data-mobile-auth-entry-element": a
  }),
  "data-mobile-auth-entry-point": r,
  "data-mobile-auth-entry-trigger": i
});
var sm = e => {
  let t = nm.get(e);
  if (t) {
    return t;
  }
  let n = e.getAttribute("data-mobile-auth-entry-action");
  let a = e.getAttribute(em);
  let r = e.getAttribute(tm) ?? e.closest("[data-beacon-id]")?.getAttribute("data-beacon-id");
  let i = e.getAttribute("data-beacon-action-id");
  let o = e.getAttribute("data-mobile-auth-entry-element");
  let s = e.getAttribute("data-mobile-auth-entry-point");
  let l = e.getAttribute("data-mobile-auth-entry-trigger");
  if ((e => typeof e == "string" && Oc.includes(e))(n) && (o === null || (e => typeof e == "string" && qc.includes(e))(o)) && (e => typeof e == "string" && Nc.includes(e))(s) && (e => typeof e == "string" && $c.includes(e))(l)) {
    return {
      action: n,
      ...(zc(r) && {
        beaconId: r,
        ...(r === "no_auth_login_upsell_banner" && typeof a == "string" && a.length > 0 && {
          beaconBenefitId: a
        })
      }),
      ...(i && {
        cta: i
      }),
      ...(o && {
        entryElement: o
      }),
      entryPoint: s,
      entryTrigger: l
    };
  } else {
    return undefined;
  }
};
var lm = (e, t) => {
  nm.set(e, t);
};
var dm = e => {
  if (!(e instanceof Element)) {
    return false;
  }
  let t = e.closest("[data-canonical-dil-root]");
  if (!t) {
    return true;
  }
  let n = e.closest("[data-canonical-dil-host]");
  return n instanceof HTMLElement && n.isConnected && t.contains(n) && am.has(n);
};
var um = e => {
  (Rn ??= new Set()).add(e);
  return () => Rn?.delete(e);
};
var cm = e => e.match(/(?:^|;)\s*(oai-client-auth-info=[^;]*)/)?.[1]?.trimEnd();
var mm = Symbol.for("openai.lightweight-web.android-google-tombstone-continuation");
var pm = (e, t, n, a, r, i) => {
  try {
    let o = {
      namespace: "web_mobile",
      tags: {
        source: e,
        mode: t,
        stage: n,
        outcome: a,
        frontend: "lightweight",
        ...(i && {
          cache_state: i
        })
      }
    };
    Ms("/events/statsc/flush", JSON.stringify({
      client_type: "web-mobile",
      counters: [{
        ...o,
        metric: "conversation_handoff.client.events",
        value: 1
      }],
      histograms: r === undefined ? [] : [{
        ...o,
        metric: "conversation_handoff.client.duration_ms",
        values: [r]
      }]
    }));
  } catch {}
};
var gm = () => K(async () => {
  let {
    loadLocalizedModule: e
  } = await import(j("./client-loader-BkGmi796.js")).then(e => e.t);
  return {
    loadLocalizedModule: e
  };
}, [], import.meta.url).then(({
  loadLocalizedModule: e
}) => e("deferred.auth", () => Wd("native-generic-auth-controller", () => K(() => import(j("./native-generic-auth-controller-FJwsAbZp.js")), [], import.meta.url))));
var hm = Symbol.for("openai.lightweight-web.dialog.backdrop-sx");
var fm = () => false;
var vm = (e, t) => typeof HTMLElement !== "undefined" && e instanceof HTMLElement && e.localName === "dialog" && (t !== undefined && Reflect.set(e, hm, t), "showModal" in e && typeof e.showModal == "function" && "close" in e && typeof e.close == "function");
N(1);
var bm;
var ym = z("g:61a158d6", {
  pending: false,
  ready: false,
  requested: false,
  revision: 0,
  intentRevision: 0
});
var wm = () => ym.get();
var km = {
  getSnapshot$: wm,
  subscribe: e => ym.subscribe(e)
};
var _m = e => {
  dn(wm);
  let t = wm();
  if (t.pending !== e) {
    ym.set({
      ...t,
      pending: e,
      requested: t.requested || e,
      revision: t.revision + 1
    });
  }
};
var Sm = () => {
  let e = wm().owner;
  if (e?.dialog.isConnected && e.dialog.open && e.isBeaconPanel?.()) {
    return e.dialog;
  } else {
    return undefined;
  }
};
var Am = e => {
  let t = wm().owner;
  if (t?.dialog.isConnected && t.dialog.open && t.isBeaconPanel?.()) {
    return t.readAuthPanelContext$?.(e) ?? null;
  } else {
    return null;
  }
};
var Im = () => {
  let e = wm();
  let t = e.intentRevision + 1;
  ym.set({
    ...e,
    intentRevision: t,
    preparation: undefined
  });
  return t;
};
var xm = e => {
  ym.set(t => ({
    ...t,
    preparation: e
  }));
  let t = false;
  return () => {
    if (t) {
      return;
    }
    t = true;
    let n = wm();
    if (n.preparation === e) {
      ym.set({
        ...n,
        preparation: undefined
      });
    }
  };
};
var Em = e => {
  let t = wm();
  let n = t.owner;
  return n?.dialog === e && !!e.isConnected && !(t.requested || ym.set({
    ...t,
    requested: true,
    revision: t.revision + 1
  }), e.open || (n.show ? n.show() : e.showModal()), n.onOpen?.(), 0);
};
var Lm = (e, t, n, a) => {
  let r = document.getElementById("mobile-auth-dialog");
  if (!vm(r, [Pm.base, Pm.desktopModal])) {
    return false;
  }
  let i = r;
  let o = t ?? sm(i) ?? rm;
  let s = Sm();
  if (s) {
    if (im(o)) {
      s.focus({
        preventScroll: true
      });
      return true;
    }
    ym.get().owner?.closeForReplacement?.();
  }
  lm(i, o);
  let l = Im();
  let d = () => {
    if ((o.urlIntent || o.conversationHandoffSource) && sm(i) === o) {
      nm.delete(i);
    }
  };
  bm?.();
  if (i.open && !o.urlIntent && !o.conversationHandoffSource) {
    return true;
  }
  let u = e => {
    let t = i.open;
    let n = Em(i);
    if (!n && e && !i.open) {
      i.showModal();
    }
    if (!t && i.open && a) {
      queueMicrotask(a);
    }
    return n;
  };
  try {
    if (u(false)) {
      return true;
    }
  } catch {
    d();
    return false;
  }
  let c = i.ownerDocument;
  let m = location.href;
  let p = cm(c.cookie ?? "");
  let g = km.getSnapshot$();
  let h = new AbortController();
  let f = {
    signal: h.signal
  };
  let v = {
    ...f,
    capture: true
  };
  let b = false;
  let y = false;
  let w = e => {
    let t = !b && !y;
    b = true;
    if (bm === w) {
      bm = undefined;
      if (e !== false && (e?.type !== "pagehide" || e.persisted)) {
        _m(false);
      }
      (e => document[Vc]?.(e))()?.();
    }
    h.abort();
    if (t) {
      d();
      n?.(e);
    }
  };
  let k = () => {
    if (b || l !== ym.get().intentRevision || bm !== w || c !== document || m !== location.href || p !== cm(c.cookie ?? "") || !km.getSnapshot$().pending) {
      w();
    } else {
      if (!i.isConnected) {
        let e = km.getSnapshot$();
        let t = e.owner?.dialog;
        if (!e.ready || e.revision <= g.revision || !t?.isConnected || t.ownerDocument !== c || c.getElementById("mobile-auth-dialog") !== t) {
          w();
          return;
        }
        d();
        i = t;
        lm(i, o);
      }
      y = true;
      w();
      try {
        u(true);
      } catch {}
    }
  };
  bm = w;
  window.addEventListener("pagehide", w, v);
  window.addEventListener("popstate", w, f);
  window.addEventListener("hashchange", w, f);
  window.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      w();
    }
  }, v);
  c.addEventListener("beforetoggle", e => {
    if (e.target !== i && e.target instanceof HTMLDialogElement && e.newState === "open") {
      w();
    }
  }, v);
  i.addEventListener("close", w, f);
  _m(true);
  e().then(k, () => {
    if (!b) {
      K(() => import(j("./auth-icon-sprite-BidT2Svl.js")).then(e => e.t).then(e => e.installAuthIconSprite()), [], import.meta.url).catch(() => {});
    }
    k();
  });
  return true;
};
var Pm = {
  base: {
    kWkggS: "x1drep4u",
    kSiTet: "xv5mp61",
    $$css: true
  },
  desktopModal: {
    kWkggS: "xeibjj7",
    kSiTet: "x18ap70s",
    $$css: true
  }
};
var Rm = {
  narrow: "@media not all and (min-width: 800.01px), (pointer: coarse)",
  wide: "@media (min-width: 800.01px) and (pointer: fine), (min-width: 800.01px) and (pointer: none)",
  wideViewport: "@media (width > 800px)"
};
var Cm = Rm.wide.slice(7);
var Mm = q({
  installOctaneNativeAuthDialog: () => Hm,
  openOctaneNativeAuthDialog: () => $m,
  prepareOctaneAuthDialogForEntry: () => Om,
  prepareOctaneNativeAuthDialog: () => jm
});
var Tm = () => Promise.all([tu(document), gm(), nn(document)]).then(async ([e, t]) => {
  await e.prepareAuthDialog();
  return t;
});
var Dm = () => K(() => import(j("./image-gen-composer-replay-BoeUAmX2.js")).then(e => e.n), [], import.meta.url);
var jm = Tm;
var Om = async (e, t, n, a) => {
  let r = Tm().then(() => true, () => false);
  let i = e.conversationHandoffSource === "no_auth_login_upsell_banner" && e.entryTrigger === "cta" && (e.action === "signup" || e.action === "login") && !t.closest("[data-app-shell][data-mobile-shell]:not([data-mobile-shell=\"desktop\"])") && window.matchMedia?.(Cm);
  if (i && i.matches) {
    let [t, a] = await Promise.all([r, K(async () => {
      let {
        decideBeaconAuthSidePanel: e
      } = await import(j("./beacon-side-panel.client-BSlTp3eM.js")).then(e => e.t);
      return {
        decideBeaconAuthSidePanel: e
      };
    }, [], import.meta.url).then(({
      decideBeaconAuthSidePanel: e
    }) => n() && i.matches ? e() : undefined).catch(() => {})]);
    if (a !== undefined) {
      return {
        ...e,
        freshChatAfterAuth: true,
        ...(t && a.sidePanel && i.matches && {
          beaconSidePanel: true,
          beaconPanelModelContextDeviceId: a.modelContextDeviceId
        })
      };
    }
  }
  let o = e.conversationHandoffSource;
  if (!o || e.preparedConversationHandoff || !n()) {
    await r;
    return e;
  }
  let [, s] = await Promise.all([r, K(async () => {
    let {
      prepareConversationHandoff: e
    } = await import(j("./conversation-handoff-preparation-Cf2iLMlZ.js")).then(e => e.t);
    return {
      prepareConversationHandoff: e
    };
  }, [], import.meta.url).then(({
    prepareConversationHandoff: e
  }) => e(o, "click", a)).catch(() => ({
    mode: "none"
  }))]);
  return {
    ...e,
    preparedConversationHandoff: {
      ...s,
      ...(s.observation && {
        observation: {
          ...s.observation,
          authStartedAt: Date.now()
        }
      })
    }
  };
};
var $m = (e, t, n) => Lm(Tm, e, t, n);
var qm = e => e.closest("[data-conversation-inline-beacon][data-beacon-prompt-carryover]")?.dataset.beaconId === "logged_out_image_generation_banner";
var Nm = e => {
  let t = e.closest("[data-image-gen-tombstone][data-image-gen-tombstone-variant]");
  let n = e.getAttribute("data-image-gen-tombstone-action");
  return (t?.dataset.imageGenTombstoneVariant === "default" || t?.dataset.imageGenTombstoneVariant === "contextual") && (n === "google" || n === "login" || n === "signup" || n === "login_or_signup") && e.getAttribute("data-mobile-auth-entry-action") === (n === "google" ? "login" : n) && e.getAttribute("data-mobile-auth-entry-point") === "img_gen_no_auth_inline_upsell" && e.getAttribute("data-mobile-auth-entry-trigger") === "cta";
};
var Bm = e => Nm(e) && e.getAttribute("data-image-gen-tombstone-action") === "google";
var zm = (e, t) => {
  if (!(t instanceof Element)) {
    return;
  }
  let n = t.closest("button[command=\"show-modal\"][commandfor=\"mobile-auth-dialog\"]");
  if (n instanceof HTMLButtonElement && !n.disabled && (e.contains(n) || (e => {
    let t = document.getElementById("web-mobile-safety");
    let n = e.closest("[data-conversation-gate-panel]");
    return !!t?.isConnected && e.hasAttribute("data-safety-auth") && n !== e && t.contains(n);
  })(n)) && dm(n)) {
    return n;
  } else {
    return undefined;
  }
};
var Hm = (e, t) => {
  let n;
  let a = document;
  let r = false;
  let i = false;
  let o = () => {
    i = false;
    window.removeEventListener("pageshow", s);
  };
  let s = e => {
    if (e.persisted) {
      o();
    }
  };
  let l = document.getElementById("mobile-auth-dialog");
  if (vm(l) && l.open) {
    K(() => import(j("./auth-icon-sprite-BidT2Svl.js")).then(e => e.t).then(e => e.installAuthIconSprite()), [], import.meta.url).catch(() => {});
    Tm().catch(() => {});
  }
  let d = (e, i, o = () => true) => {
    let s = i?.stageImageGenComposerReplayFromBeaconAction(e);
    if (s && i && vm(l)) {
      i.clearImageGenComposerReplayWhenDialogCloses(l);
    }
    let d = sm(e) ?? {
      ...rm,
      entryTrigger: "cta"
    };
    let u = d.entryTrigger === "cta" ? d.entryPoint === "chat_stage_login_banner" ? "chat_stage_login_banner" : d.beaconId === "no_auth_login_upsell_banner" && e.closest("[data-conversation-inline-beacon]")?.dataset.beaconId === "no_auth_login_upsell_banner" ? "no_auth_login_upsell_banner" : Nm(e) ? "img_gen_no_auth_inline_upsell" : undefined : undefined;
    let c = n => {
      let {
        preparedConversationHandoff: a
      } = n;
      let r = e => {
        if (u && a?.observation) {
          pm(u, a.mode, e === "success" ? "auth_start" : "cancel", e);
        }
      };
      if (!o()) {
        r("cancelled");
        return;
      }
      let l = Lm(Tm, ((e, t, n) => e.entryElement != null || e.entryPoint !== "sidebar_hover_card" || n == null || t !== "deep_research" && t !== "search_chats" ? e : {
        ...e,
        entryElement: t
      })(n, e.dataset.octaneNavigationItem, t), ...(a?.observation ? [() => r("cancelled")] : []));
      r(l ? "success" : "cancelled");
      if (s && i && !l) {
        i.clearImageGenComposerReplayAuthState();
      }
    };
    if (u) {
      let t = performance.now();
      let i = xm(o);
      let s = a.getElementById("mobile-auth-dialog");
      if (vm(s) && s.open && ym.get().owner?.dialog !== s) {
        n = s;
        s.close();
      }
      Om({
        ...d,
        conversationHandoffSource: u
      }, e, o, t).then(c).finally(() => {
        if (!r) {
          i();
        }
      });
    } else {
      c(d);
    }
  };
  let u = t => {
    let n = performance.now();
    let l = Im();
    let u = location.href;
    let c = cm(a.cookie ?? "");
    i = true;
    window.addEventListener("pageshow", s);
    let m = () => !r && l === ym.get().intentRevision && a === document && u === location.href && c === cm(a.cookie ?? "") && t.isConnected;
    let p = () => m() && zm(e, t) === t && Bm(t);
    let g = xm(m);
    let h = K(async () => {
      let {
        prepareConversationHandoff: e
      } = await import(j("./conversation-handoff-preparation-Cf2iLMlZ.js")).then(e => e.t);
      return {
        prepareConversationHandoff: e
      };
    }, [], import.meta.url).then(({
      prepareConversationHandoff: e
    }) => e("img_gen_no_auth_inline_upsell", "click", n)).catch(() => ({
      mode: "none"
    }));
    Promise.all([Tm(), h]).then(([e, n]) => {
      let a = {
        ...n,
        ...(n.observation && {
          observation: {
            ...n.observation,
            authStartedAt: Date.now()
          }
        })
      };
      let r = p() && e.startOctaneNativeGoogleSignIn(t, m, o, a);
      if (n.observation) {
        pm("img_gen_no_auth_inline_upsell", n.mode, r ? "auth_start" : "cancel", r ? "success" : "cancelled");
      }
      if (!r) {
        o();
        g();
        if (p()) {
          d(t, undefined, m);
        }
      }
    }).catch(() => {
      o();
      g();
      if (p()) {
        d(t, undefined, m);
      }
    }).finally(() => {
      if (!r) {
        g();
      }
    });
  };
  let c = e => {
    if (on()) {
      return;
    }
    let t = Sm();
    if (t && im(sm(e))) {
      t.focus({
        preventScroll: true
      });
    } else if (Bm(e)) {
      u(e);
    } else {
      (e => {
        let t = Im();
        let n = location.href;
        let i = cm(a.cookie ?? "");
        let o = () => !r && t === ym.get().intentRevision && e.isConnected && a === document && n === location.href && i === cm(a.cookie ?? "");
        if (qm(e)) {
          Dm().then(t => {
            if (o()) {
              d(e, t, o);
            }
          }).catch(() => {
            if (o()) {
              d(e, undefined, o);
            }
          });
        } else {
          d(e, undefined, o);
        }
      })(e);
    }
  };
  let m = t => {
    let n = zm(e, t.target);
    if (n) {
      Tm().catch(() => {});
      if (qm(n)) {
        Dm().catch(() => {});
      }
    }
  };
  let p = t => {
    if (t.defaultPrevented || t.button !== 0 || t.altKey || t.ctrlKey || t.metaKey || t.shiftKey) {
      return;
    }
    let n = zm(e, t.target);
    if (n) {
      t.preventDefault();
      c(n);
    }
  };
  document.addEventListener("click", p);
  let g = zm(e, (() => {
    let e = rn();
    let t = e.take;
    e.take = undefined;
    return t?.();
  })() ?? null);
  if (g) {
    c(g);
  }
  let h = (e => {
    let t = (() => {
      let e = Reflect.get(document, mm);
      if (e) {
        return e;
      }
      let t = {};
      Reflect.set(document, mm, t);
      return t;
    })();
    t.resume = e;
    let n = t.pending?.take();
    if (n) {
      e(n);
    }
    return () => {
      if (t.resume === e) {
        t.resume = undefined;
      }
    };
  })(t => {
    if (zm(e, t) === t) {
      c(t);
    }
  });
  let f = (e => {
    let t = rn();
    t.request = e;
    t.isBlocked = () => i;
    if (t.required) {
      t.required = false;
      e();
    }
    return () => {
      if (t.request === e) {
        t.request = undefined;
        t.isBlocked = undefined;
        t.presentation = undefined;
      }
      t.required = false;
    };
  })(() => {
    if (!on()) {
      $m();
    }
  });
  let v = e => {
    if (e?.type !== "pagehide" || e.persisted) {
      Im();
    }
  };
  let b = e => {
    if (e.target === n) {
      n = undefined;
      ym.set(t => ({
        ...t,
        ignoredCloseEvent: e
      }));
    } else if (e.target === a.getElementById("mobile-auth-dialog") && ym.get().owner?.dialog !== e.target) {
      v();
    }
  };
  let y = [["pointerdown", m], ["focusin", m], ["keydown", e => {
    if (e.key === "Escape" && !Sm()) {
      v();
    }
  }], ["beforetoggle", e => {
    if (vm(e.target) && e.target !== a.getElementById("mobile-auth-dialog") && !Sm() && e.newState === "open") {
      v();
    }
  }]];
  for (let [e, t] of y) {
    a.addEventListener(e, t, true);
  }
  l?.addEventListener("close", b, true);
  let w = e => {
    v(e);
    if (!e.persisted) {
      r = true;
      o();
      f();
      h?.();
      for (let [e, t] of y) {
        a.removeEventListener(e, t, true);
      }
      l?.removeEventListener("close", b, true);
      document.removeEventListener("click", p);
      window.removeEventListener("pagehide", w, true);
    }
  };
  window.addEventListener("pagehide", w, true);
  let k = (() => {
    document.documentElement.toggleAttribute("data-beacon-auth-client-ready", true);
    let e = document.querySelector("[data-beacon-action][data-beacon-auth-pending]");
    let t = e?.getAttribute("data-beacon-auth-fallback-timer");
    if (t != null) {
      window.clearTimeout(Number(t));
    }
    e?.removeAttribute("data-beacon-auth-fallback-timer");
    e?.removeAttribute("data-beacon-auth-pending");
    return e ?? undefined;
  })();
  let _ = k ? zm(e, k) : undefined;
  if (_) {
    if (vm(l) && l.open) {
      let e = sm(_);
      if (e) {
        lm(l, e);
      }
    }
    c(_);
  }
};
var Fm = () => {
  let {
    signal: e
  } = ae(document).lifetime;
  if (e.aborted) {
    return;
  }
  let t;
  let n = false;
  let a = () => {
    t?.cancelScheduled?.();
    t = undefined;
  };
  let r = () => {
    a();
    e.removeEventListener("abort", r);
    window.removeEventListener("beforeunload", a);
    window.removeEventListener("pagehide", o);
    window.removeEventListener("pageshow", s);
    window.removeEventListener("pointerdown", l, true);
    window.removeEventListener("keydown", l, true);
  };
  let i = () => {
    if (e.aborted || n || t) {
      return;
    }
    let a = {};
    t = a;
    let i = () => t === a && !e.aborted;
    let o = () => {
      a.cancelScheduled = undefined;
      if (i()) {
        K(async () => {
          let {
            installOctaneNativeComposerDraftState: e
          } = await import(j("./native-composer-draft-bootstrap-DjJ5528p.js"));
          return {
            installOctaneNativeComposerDraftState: e
          };
        }, [], import.meta.url).then(({
          installOctaneNativeComposerDraftState: e
        }) => {
          if (i()) {
            e();
          }
        }).catch(e => {
          if (i()) {
            console.warn(e);
          }
        }).finally(() => {
          if (i()) {
            r();
          }
        });
      }
    };
    if (typeof window.requestIdleCallback == "function") {
      let e = window.requestIdleCallback(o, {
        timeout: 2000
      });
      a.cancelScheduled = () => window.cancelIdleCallback(e);
    } else {
      let e = window.setTimeout(o, 1500);
      a.cancelScheduled = () => window.clearTimeout(e);
    }
  };
  let o = e => {
    n = true;
    if (e.persisted) {
      a();
    } else {
      r();
    }
  };
  let s = () => {
    n = false;
    i();
  };
  let l = e => {
    if (e.isTrusted) {
      i();
    }
  };
  window.addEventListener("beforeunload", a);
  window.addEventListener("pagehide", o);
  window.addEventListener("pageshow", s);
  window.addEventListener("pointerdown", l, true);
  window.addEventListener("keydown", l, true);
  e.addEventListener("abort", r, {
    once: true
  });
  i();
};
var Um = Symbol.for("openai.lightweight-web.octane.early-shell-intent");
var Wm = () => Reflect.get(document, Um);
var Vm = e => {
  let t = e;
  let n = t.hasAttribute?.("data-initial-auto-send") === true ? t : e.querySelector("[data-initial-auto-send]");
  if (!le(e, {
    phase: "home",
    initialAutoSend: false
  })) {
    n?.removeAttribute?.("data-initial-auto-send");
  }
  e.querySelectorAll?.("[data-initial-auto-send-turn]").forEach(e => e.remove());
};
var Km = (e, t) => e.querySelector("[data-initial-auto-send-turn] [data-user-message-copy]")?.textContent === t;
export { wc as $, ga as $a, zr as $i, cl as $n, nt as $o, qo as $r, ou as $t, dm as A, sr as Aa, di as Ai, nd as An, Vt as Ao, vs as Ar, ue as As, qu as At, Kc as B, tr as Ba, u as Bi, Hl as Bn, _t as Bo, Xo as Br, xu as Bt, gm as C, gr as Ca, vi as Ci, Yl as Cn, nn as Co, ws as Cr, se as Cs, Bu as Ct, nm as D, ur as Da, mi as Di, Xl as Dn, Jt as Do, fs as Dr, ce as Ds, Uu as Dt, rm as E, n as Ea, pi as Ei, Gl as En, Qt as Eo, hs as Er, oe as Es, Fu as Et, Jc as F, Qa as Fa, p as Fi, Ul as Fn, yt as Fo, rs as Fr, Xu as Ft, xc as G, xa as Ga, Qr as Gi, ql as Gn, dt as Go, Vo as Gr, _u as Gt, Wc as H, Ua as Ha, ii as Hi, Tl as Hn, gt as Ho, Go as Hr, Au as Ht, Zc as I, Za as Ia, o as Ii, Wl as In, St as Io, ns as Ir, Yu as It, jc as J, va as Ja, Vr as Ji, Pl as Jn, st as Jo, Ho as Jr, fu as Jt, Dc as K, Ca as Ka, Gr as Ki, Nl as Kn, ut as Ko, Ko as Kr, bu as Kt, Xc as L, Va as La, y as Li, Bl as Ln, wt as Lo, as as Lr, Ru as Lt, um as M, or as Ma, _ as Mi, rd as Mn, Ct as Mo, ds as Mr, re as Ms, Zu as Mt, Rn as N, ar as Na, c as Ni, Kl as Nn, xt as No, M as Nr, Gu as Nt, sm as O, dr as Oa, ui as Oi, Jl as On, Wt as Oo, bs as Or, ee as Os, Wu as Ot, am as P, Wa as Pa, b as Pi, Fl as Pn, vt as Po, C as Pr, Ju as Pt, kc as Q, da as Qa, Hr as Qi, fl as Qn, tt as Qo, $o as Qr, su as Qt, Yc as R, Ga as Ra, k as Ri, Ml as Rn, kt as Ro, Qo as Rr, Cu as Rt, vm as S, vr as Sa, Ai as Si, gd as Sn, on as So, xs as Sr, te as Ss, Nu as St, cm as T, pr as Ta, gi as Ti, ed as Tn, Yt as To, ks as Tr, ae as Ts, Hu as Tt, Fc as U, za as Ua, ai as Ui, Cl as Un, mt as Uo, Zo as Ur, yu as Ut, Uc as V, Ya as Va, ri as Vi, jl as Vn, ht as Vo, Jo as Vr, Eu as Vt, Hc as W, Na as Wa, Yr as Wi, Rl as Wn, pt as Wo, Fo as Wr, Su as Wt, Ec as X, ca as Xa, Wr as Xi, El as Xn, ot as Xo, No as Xr, uu as Xt, Mc as Y, la as Ya, Kr as Yi, Ll as Yn, lt as Yo, zo as Yr, cu as Yt, Sc as Z, ma as Za, Ur as Zi, gl as Zn, it as Zo, jo as Zr, du as Zt, ym as _, Ar as _a, Ri as _i, ud as _n, t as _o, Ts as _r, _e as _s, Tu as _t, Hm as a, Dr as aa, Yi as ai, Jd as an, Yn as ao, vl as ar, ze as as, pc as at, Em as b, kr as ba, xi as bi, sd as bn, dn as bo, Ls as br, ge as bs, Ou as bt, jm as c, Pr as ca, Fi as ci, Ud as cn, Vn as co, ol as cr, De as cs, uc as ct, bm as d, Tr as da, Ti as di, $d as dn, qn as do, Ns as dr, Oe as ds, oc as dt, Br as ea, Oo as ei, ru as en, oa as eo, sl as er, rt as es, yc as et, Lm as f, xr as fa, qi as fi, qd as fn, Bn as fo, Fs as fr, Pe as fs, sc as ft, Am as g, Sr as ga, ji as gi, dd as gn, Cn as go, Ms as gr, fe as gs, Mu as gt, Sm as h, Mr as ha, $i as hi, Ed as hn, Mn as ho, Ds as hr, Ae as hs, ac as ht, Fm as i, Nr as ia, ao as ii, Kd as in, ea as io, il as ir, He as is, mc as it, lm as j, ir as ja, S as ji, id as jn, Rt as jo, gs as jr, le as js, Ku as jt, om as k, lr as ka, ci as ki, td as kn, Ht as ko, ys as kr, me as ks, Vu as kt, Cm as l, Rr as la, Hi as li, Hd as ln, Wn as lo, Vs as lr, Re as ls, cc as lt, xm as m, Cr as ma, Di as mi, xd as mn, Hn as mo, Os as mr, ke as ms, rc as mt, Vm as n, qr as na, Wi as ni, nu as nn, na as no, Sl as nr, Ue as ns, vc as nt, Mm as o, jr as oa, eo as oi, Vd as on, Qn as oo, pl as or, qe as os, gc as ot, Im as p, Er as pa, Oi as pi, yd as pn, zn as po, js as pr, Se as ps, ic as pt, Tc as q, _a as qa, Zr as qi, zl as qn, ct as qo, Bo as qr, vu as qt, Wm as r, $r as ra, Qi as ri, Yd as rn, ta as ro, ul as rr, Fe as rs, hc as rt, $m as s, Or as sa, to as si, Wd as sn, Xn as so, wl as sr, Le as ss, dc as st, Km as t, Fr as ta, no as ti, tu as tn, sa as to, bl as tr, at as ts, bc as tt, Rm as u, Lr as ua, A as ui, Nd as un, Un as uo, zs as ur, $e as us, lc as ut, km as v, _r as va, Li as vi, ld as vn, e as vo, Ps as vr, we as vs, Du as vt, pm as w, hr as wa, fi as wi, ad as wn, en as wo, Ss as wr, de as ws, zu as wt, fm as x, br as xa, Ii as xi, hd as xn, ln as xo, Es as xr, ie as xs, $u as xt, _m as y, wr as ya, Pi as yi, od as yn, sn as yo, Rs as yr, pe as ys, ju as yt, Qc as z, er as za, d as zi, Dl as zn, At as zo, Yo as zr, Pu as zt };