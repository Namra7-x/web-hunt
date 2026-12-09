"use strict";

(() => {
  var xt = "#visitor_id=";
  function Ze() {
    let {
      hash: e,
      origin: n,
      pathname: t,
      search: o
    } = window.location;
    if (e.startsWith(xt)) {
      try {
        History.prototype.replaceState.call(window.history, window.history.state, "", `${n}${t}${o}`);
      } catch {}
    }
  }
  var Pt = /claude(nest|gov)?\/([^ ]+)/i;
  function Xe(e) {
    return Pt.test(e) && /\bElectron\//.test(e);
  }
  var Qe = "anthropic-consent-preferences";
  var tn = ["analytics", "marketing"];
  var en = {
    analytics: "none",
    marketing: "none"
  };
  var Re = {
    analytics: "refused",
    marketing: "refused"
  };
  function Nt(e) {
    let n;
    try {
      n = decodeURIComponent(e);
    } catch {
      return en;
    }
    if (n === "") {
      return en;
    }
    let t;
    try {
      t = JSON.parse(n);
    } catch {
      return Re;
    }
    if (typeof t != "object" || t === null) {
      return Re;
    }
    let o = t;
    let r = s => {
      let i = Reflect.get(o, s);
      if (i === true) {
        return "granted";
      } else if (i === false) {
        return "refused";
      } else {
        return "unset";
      }
    };
    return {
      analytics: r("analytics"),
      marketing: r("marketing")
    };
  }
  function on(e) {
    return e.split(";").filter(n => n.includes(Qe)).map(n => n.trim().split("=")).filter(([n]) => n === Qe).map(([, n]) => n);
  }
  function Dt(e) {
    return on(e).map(n => n === undefined ? Re : Nt(n));
  }
  function Mt(e) {
    if (e === undefined) {
      return false;
    }
    try {
      let n = JSON.parse(decodeURIComponent(e));
      return typeof n == "object" && n !== null && tn.every(t => typeof Reflect.get(n, t) == "boolean");
    } catch {
      return false;
    }
  }
  function Ft(e) {
    if (e === "unset") {
      return "refused";
    } else {
      return e;
    }
  }
  function Gt(e) {
    return tn.every(n => e[n] === "granted" || e[n] === "refused");
  }
  function nn(e, n) {
    if (e.length < 2) {
      if (e[0]) {
        return Ft(e[0][n]);
      } else {
        return "none";
      }
    } else if (e.every(t => Gt(t) && t[n] === "granted")) {
      return "granted";
    } else {
      return "refused";
    }
  }
  function rn(e) {
    let n = on(e);
    return n.length >= 2 && !n.every(Mt);
  }
  function sn(e) {
    let n = Dt(e);
    if (!(n.length < 2)) {
      return JSON.stringify({
        analytics: nn(n, "analytics") === "granted",
        marketing: nn(n, "marketing") === "granted"
      });
    }
  }
  var an = new Set(["AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "IS", "LI", "NO", "RE", "GP", "MQ", "GF", "YT", "BL", "MF", "PM", "WF", "PF", "NC", "AW", "CW", "SX", "FO", "GL", "AX", "GB", "UK", "AI", "BM", "IO", "VG", "KY", "FK", "GI", "MS", "PN", "SH", "TC", "GG", "JE", "IM", "CA", "BR", "IN", "CH", "KR"]);
  var dn = ["AD", "AE", "AF", "AG", "AI", "AL", "AM", "AO", "AQ", "AR", "AS", "AT", "AU", "AW", "AX", "AZ", "BA", "BB", "BD", "BE", "BF", "BG", "BH", "BI", "BJ", "BL", "BM", "BN", "BO", "BQ", "BR", "BS", "BT", "BV", "BW", "BY", "BZ", "CA", "CC", "CD", "CF", "CG", "CH", "CI", "CK", "CL", "CM", "CN", "CO", "CR", "CU", "CV", "CW", "CX", "CY", "CZ", "DE", "DJ", "DK", "DM", "DO", "DZ", "EC", "EE", "EG", "EH", "ER", "ES", "ET", "FI", "FJ", "FK", "FM", "FO", "FR", "GA", "GB", "GD", "GE", "GF", "GG", "GH", "GI", "GL", "GM", "GN", "GP", "GQ", "GR", "GS", "GT", "GU", "GW", "GY", "HK", "HM", "HN", "HR", "HT", "HU", "ID", "IE", "IL", "IM", "IN", "IO", "IQ", "IR", "IS", "IT", "JE", "JM", "JO", "JP", "KE", "KG", "KH", "KI", "KM", "KN", "KP", "KR", "KW", "KY", "KZ", "LA", "LB", "LC", "LI", "LK", "LR", "LS", "LT", "LU", "LV", "LY", "MA", "MC", "MD", "ME", "MF", "MG", "MH", "MK", "ML", "MM", "MN", "MO", "MP", "MQ", "MR", "MS", "MT", "MU", "MV", "MW", "MX", "MY", "MZ", "NA", "NC", "NE", "NF", "NG", "NI", "NL", "NO", "NP", "NR", "NU", "NZ", "OM", "PA", "PE", "PF", "PG", "PH", "PK", "PL", "PM", "PN", "PR", "PS", "PT", "PW", "PY", "QA", "RE", "RO", "RS", "RU", "RW", "SA", "SB", "SC", "SD", "SE", "SG", "SH", "SI", "SJ", "SK", "SL", "SM", "SN", "SO", "SR", "SS", "ST", "SV", "SX", "SY", "SZ", "TC", "TD", "TF", "TG", "TH", "TJ", "TK", "TL", "TM", "TN", "TO", "TR", "TT", "TV", "TW", "TZ", "UA", "UG", "UM", "US", "UY", "UZ", "VA", "VC", "VE", "VG", "VI", "VN", "VU", "WF", "WS", "XK", "YE", "YT", "ZA", "ZM", "ZW"];
  var Ut = new Set(dn);
  function Bt(e) {
    return e == null || !Ut.has(e.toUpperCase());
  }
  function ne(e) {
    return e == null || Bt(e) || an.has(e.toUpperCase());
  }
  function te() {
    if (typeof crypto.randomUUID === "undefined") {
      return `10000000-1000-4000-8000-${100000000000}`.replace(/[018]/g, e => {
        let n = parseInt(e);
        return (n ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> n / 4).toString(16);
      });
    } else {
      return crypto.randomUUID();
    }
  }
  var ln = "__signInRestartSeed";
  var cn = "__signInTooOld";
  var oe = "__signInHopping";
  var un = "signin:hopped-from";
  var O = "__signInEarlyPresses";
  var x = "signin:early-press-held";
  var pn = "__signInSlowStart";
  var gn = "signin:leaving";
  var K = "signin:carried-email";
  var re = /^\/(?:login(?:\/(?:(?:popup|app)-google-auth|apple-callback|sso-providers))?|magic-link|sso-callback(?:\/(?:desktop-app|android|ios))?)\/?$/;
  var fn = "data-signin-script";
  var mn = "data-signin-sections-script";
  var _n = "__signInRan";
  var $ = "__signInBooted";
  var hn = "__signInRequest";
  var vn = "__signInAccepted";
  var se = "__signInMoving";
  var Sn = "__signInLeftEmail";
  var Ie = "__signInPutBackEmail";
  var yn = "__signInNoTwin";
  var g = {
    phoneCard: "signin-app-card",
    desktopDownload: "signin-desktop-download",
    downloadMac: "signin-download-mac",
    downloadWindows: "signin-download-windows",
    chooser: "signin-chooser",
    chooserWait: "signin-chooser-wait",
    linkSheetIn: "signin-link-sheet-in",
    consentBanner: "signin-consent",
    consentAnswered: "signin-consent-answered",
    codeBanner: "signin-code-banner",
    guestPass: "signin-guest-pass",
    invite: "signin-invite",
    inviteGreeting: "signin-invite-greeting",
    artifactInvite: "signin-artifact-invite",
    emailInvite: "signin-email-invite",
    connector: "signin-connector",
    connectorDesktop: "signin-connector-desktop",
    displayFont: "signin-display-font",
    appeal: "signin-appeal"
  };
  var wn = {
    emailFieldId: "email",
    stepAttribute: "data-step",
    errorSlotAttribute: "data-slot",
    googleButtonAttribute: "data-lab-google",
    legalLineId: "si-legal-line",
    inviteGreetingTemplateId: "signin-invite-greeting"
  };
  function Ae(e) {
    let n;
    try {
      n = new URL(e, "http://example.com");
    } catch {
      return "/";
    }
    let t = n.pathname.replace(/\\/g, "/").replace(/^\/+/, "/");
    if (t.startsWith("/") && new URL(t, "http://example.com").pathname === t) {
      return t + n.search;
    } else {
      return "/";
    }
  }
  var Ht = /(iphone|ipad|ipod|android|mobile|webos)/i;
  function Wt(e) {
    let n = e.userAgent;
    if (/iP(ad|hone|od)/.test(n) || n.includes("Mac") && e.touch) {
      return "ios";
    } else if (/Android/.test(n)) {
      return "android";
    } else {
      return null;
    }
  }
  function Kt(e) {
    return /FBAN|FBAV|Instagram|Twitter|LinkedInApp|Slack/i.test(e) || /iP(ad|hone|od)/.test(e) && /AppleWebKit/.test(e) && !/Safari/.test(e) || /; wv\)/.test(e);
  }
  function $t(e) {
    return e.includes("Safari") && !/Chrome|CriOS|FxiOS|EdgiOS|OPiOS|OPT\/|DuckDuckGo/.test(e);
  }
  function Vt(e) {
    let n = new URLSearchParams(e);
    let t = n.get("plan");
    if (t === "free" || t === "pro" || t === "max") {
      return t;
    }
    let o = n.get("returnTo");
    if (!o) {
      return null;
    }
    let r = /^\/upgrade\/(pro|max)\b/.exec(o);
    if (r) {
      if (r[1] === "pro") {
        return "pro";
      } else {
        return "max";
      }
    }
    if (o.startsWith("/upgrade?")) {
      let s = new URLSearchParams(o.split("?")[1]).get("recommendedPlan");
      if (s === "pro" || s === "max") {
        return s;
      } else {
        return null;
      }
    }
    return null;
  }
  function bn(e) {
    if (!e) {
      return 0;
    }
    try {
      let n = JSON.parse(e);
      if (Array.isArray(n)) {
        return Math.min(n.filter(t => typeof t?.email == "string" && t.email.includes("@")).length, 10);
      } else {
        return 0;
      }
    } catch {
      return 0;
    }
  }
  function qt(e) {
    if (!e) {
      return false;
    }
    try {
      let n = JSON.parse(e)?.promotionId;
      return n === "claude_code_guest_pass" || n === "claude_code_guest_pass_a47c";
    } catch {
      return false;
    }
  }
  function zt(e) {
    if (!e) {
      return null;
    }
    try {
      let n = new URL(e, "https://claude.ai");
      if (n.origin !== "https://claude.ai") {
        return null;
      }
      let t = decodeURIComponent(n.pathname);
      if (decodeURIComponent(t) !== t || t.split("/").length !== n.pathname.split("/").length || t.includes("\\") || t.includes(";") || /[\x00-\x1f\x7f\u2028\u2029]/.test(t) || t.split("/").some(r => r === "." || r === "..") || !/^\/api\/organizations\/[^/;]+\/mcp\/start-auth\/[^/;]+\/?$/.test(t)) {
        return null;
      }
      let o = n.searchParams.get("product_surface") ?? "";
      return {
        fromDesktopApp: o === "cowork" || o.startsWith("claude-desktop")
      };
    } catch {
      return null;
    }
  }
  function Yt(e) {
    return e !== null && /^\/duet-invite\/[A-Za-z0-9_-]{1,64}\/?(?:\?|$)/i.test(Ae(e));
  }
  function jt(e) {
    return e !== null && /^\/artifacts\/invite\/[0-9a-f-]{36}\/?\?(?:[^#]*&)?invited=1(?:[&#]|$)/i.test(Ae(e));
  }
  var Jt = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+(?:xn--[a-z0-9-]{1,59}|[a-z]{2,})$/;
  var Zt = 253;
  function Xt(e) {
    if (!e) {
      return null;
    }
    let n = e.trim().toLowerCase();
    if (n.length <= Zt && Jt.test(n)) {
      return n;
    } else {
      return null;
    }
  }
  function Qt(e) {
    let n = new URLSearchParams(e.search);
    return e.pathname === "/login" && !n.has("email") && !n.has("force_login") && Xt(n.get("sso_domain")) === null && n.get("sso") !== "true" && e.appleLoginError === null && bn(e.rememberedAccounts) > 0;
  }
  var En = "anthropic-consent-preferences";
  function eo(e) {
    return (e.consentCookieUnreadable || ne(e.country) && !e.consentCookie) && !e.gpc;
  }
  function q(e, n) {
    for (let t of e.split(";")) {
      let o = t.indexOf("=");
      if (o > 0 && t.slice(0, o).replace(/^[ \t]+|[ \t]+$/g, "") === n) {
        return t.slice(o + 1);
      }
    }
    return null;
  }
  function no(e) {
    if (rn(e)) {
      return true;
    }
    let n = e.split(";").map(o => o.trim().split("=")).find(([o]) => o === En);
    if (n === undefined) {
      return false;
    }
    let t;
    try {
      t = decodeURIComponent(n[1]);
    } catch {
      return false;
    }
    try {
      let o = t === "" ? {} : JSON.parse(t);
      return typeof o != "object" || o === null || Array.isArray(o);
    } catch {
      return true;
    }
  }
  function to(e) {
    try {
      return decodeURIComponent(q(e, En) ?? "") || null;
    } catch {
      return null;
    }
  }
  function V(e, n) {
    try {
      return window[e].getItem(n);
    } catch {
      return null;
    }
  }
  function oo() {
    try {
      let e = q(document.cookie, "promo");
      if (e === null) {
        return null;
      } else {
        return decodeURIComponent(e);
      }
    } catch {
      return null;
    }
  }
  function ie() {
    let e = document.head.dataset;
    return {
      country: e.ionIpCountry ?? null,
      gpc: "ionGpcDetected" in e || !!navigator.globalPrivacyControl
    };
  }
  function ro() {
    return {
      storedLocale: V("localStorage", "spa:locale"),
      localeCookie: q(document.cookie, "signin-locale"),
      documentLocale: document.documentElement.lang
    };
  }
  function so({
    storedLocale: e,
    localeCookie: n,
    documentLocale: t
  }) {
    if (e === null) {
      if (n === null) {
        return null;
      } else {
        return "";
      }
    } else if (e !== t && e !== n && /^[A-Za-z]{2,3}(?:-[A-Za-z0-9]{2,8})*$/.test(e)) {
      return e;
    } else {
      return null;
    }
  }
  function kn() {
    return {
      ...ro(),
      appealPage: document.documentElement.classList.contains(g.appeal),
      userAgent: navigator.userAgent,
      touch: "ontouchend" in document,
      rememberedAccounts: V("localStorage", "rememberedAccounts"),
      promotionCookie: oo(),
      appleLoginError: V("sessionStorage", "apple_login_error"),
      appSaidGreetingOn: Date.now() - Number.parseInt(V("sessionStorage", "signin:invite-greeting") ?? "", 10) < 60000,
      joinPageSentHere: Math.abs(Date.now() - Number(/^(\d+) one_page$/.exec(V("sessionStorage", "signin:email-invite-page") ?? "")?.[1])) < 3600000,
      consentCookie: to(document.cookie),
      consentCookieUnreadable: no(document.cookie),
      ...ie(),
      pathname: location.pathname,
      search: location.search
    };
  }
  var Rn = e => {
    let n = e.userAgent;
    let t = Ht.test(n);
    let o = Wt(e);
    let r = [];
    let s = new URLSearchParams(e.search).get("returnTo");
    let i = s?.includes("/oauth/authorize") === true;
    let l = i ? null : zt(s);
    let a = !i && Yt(s);
    if (a) {
      r.push(g.invite);
    }
    if (/^\/claude-duet-waitlist\/?(\?|$)/i.test(s ?? "")) {
      r.push("si-wj");
    }
    let c = !a && !e.appealPage && qt(e.promotionCookie);
    if (c) {
      r.push(g.guestPass);
    }
    let h = !i && !c && jt(s);
    if (h) {
      r.push(g.artifactInvite);
    }
    let y = e.joinPageSentHere && !c && e.pathname === "/login" && s === "/join";
    if (y) {
      r.push(g.emailInvite);
    }
    let f = !e.appealPage && !c && !i && l === null && !a && !h && !y;
    if (t && o !== null && !Kt(n) && !$t(n) && f && Vt(e.search) === null && new URLSearchParams(e.search).get("via") !== "open_on_web") {
      r.push(g.phoneCard);
    }
    if (!t && o === null && f) {
      r.push(g.desktopDownload);
      if (/macintosh/i.test(n)) {
        r.push(g.downloadMac);
      } else if (/windows/i.test(n)) {
        r.push(g.downloadWindows);
      }
    }
    if (l !== null) {
      r.push(l.fromDesktopApp ? g.connectorDesktop : g.connector);
    }
    if (s?.startsWith("/code") && !s.includes("/code/share/") && !/^\/code\/(?:artifact|frame)\//.test(s)) {
      r.push(g.codeBanner);
    }
    let d = Qt(e);
    if (d) {
      r.push(new URLSearchParams(e.search).get("reauth") === "1" ? g.chooserWait : g.chooser);
    }
    if (eo(e)) {
      r.push(g.consentBanner);
    }
    return {
      reloadLocale: so(e),
      rootClasses: r,
      greetsInvite: a && e.appSaidGreetingOn,
      chooserRows: d ? bn(e.rememberedAccounts) : 0
    };
  };
  function In() {
    let e = t => {
      let o = document.getElementById(wn.inviteGreetingTemplateId);
      if (o instanceof HTMLTemplateElement && (t || o.nextSibling !== null)) {
        n.disconnect();
        document.documentElement.classList.add(g.inviteGreeting);
        o.replaceWith(o.content);
      }
    };
    let n = new MutationObserver(() => e(false));
    n.observe(document.documentElement, {
      childList: true,
      subtree: true
    });
    document.addEventListener("DOMContentLoaded", () => {
      e(true);
      n.disconnect();
    }, {
      once: true
    });
  }
  function An(e = window) {
    let n = [];
    e[O] = n;
    e.document.addEventListener("keydown", t => {
      if (t.key === "Enter" && t.repeat && t.target?.closest?.("[data-form=\"email\"]")) {
        t.preventDefault();
      }
    }, true);
    e.document.addEventListener("submit", t => {
      if (e[O] !== n) {
        return;
      }
      t.preventDefault();
      let o = t.target;
      let r = o?.querySelector?.("#email");
      let s = r && (r.value.trim() || new URLSearchParams(e.location.search).get("email"));
      if (s && !n.some(({
        kind: i
      }) => i === "email")) {
        n.push({
          kind: "email",
          email: s
        });
        o?.querySelector("#continue")?.setAttribute("busy", "");
        e.dispatchEvent(new Event(x));
      }
    }, true);
    e.document.addEventListener("click", ({
      target: t,
      timeStamp: o
    }) => {
      let r = t?.closest?.("[data-consent] [data-action],#google,#apple");
      let s = r?.id === "google" || r?.id === "apple" ? "method" : "consent";
      if (!!r && e[O] === n && !n.some(i => i.kind === s && (s === "method" || i.button === r))) {
        n.push(s === "method" ? {
          kind: s,
          button: r,
          at: o
        } : {
          kind: s,
          button: r
        });
        if (s === "method" || r.dataset.action === "consent-customize") {
          r.closest("cds-button")?.setAttribute("busy", "");
          e.dispatchEvent(new Event(x));
        } else {
          e.document.documentElement.classList.remove(g.consentBanner);
        }
      }
    }, true);
  }
  var Tn = "df447632-9210-4ee5-a49a-348e4fa17665";
  var Ln = "pub71869dceb5b70dba6123af9ca357d1f9";
  var Cn = "browser-intake-us5-datadoghq.com";
  var Te = "claude-ai";
  function Oe(e) {
    if (e.gpc || ce === null) {
      return false;
    }
    let n = sn(e.cookies) ?? q(e.cookies, "anthropic-consent-preferences");
    if (n) {
      try {
        return JSON.parse(decodeURIComponent(n))?.analytics === true;
      } catch {
        return false;
      }
    }
    return !ne(e.country);
  }
  var de = {
    outcome: "failure",
    platform: "web",
    entry_document: "signin-plain",
    document_variant: "signin-plain",
    variant: "signin_boot"
  };
  var ce = {};
  function xe(e) {
    ce = e;
  }
  var On = "signin-failed-loads";
  var io = 3600000;
  var Le;
  function Nn() {
    if (Le === undefined) {
      try {
        let [e = 0, n = 0] = (localStorage.getItem(On) ?? "").split(",").map(Number);
        let t = Date.now() - n;
        let o = e > 0 && t >= 0 && t < io ? Math.min(Math.trunc(e), 3) : 0;
        localStorage.setItem(On, `${o + 1},${Date.now()}`);
        Le = o;
      } catch {}
    }
  }
  function ue(e) {
    return {
      error_type: e === "module_failed" ? "chunk_load" : "render_crash",
      error_code: `signin_${e}`
    };
  }
  function ao(e) {
    return JSON.stringify({
      events: [{
        event_type: "HealthMetricEvent",
        event_data: {
          event_id: e.id(),
          event_timestamp: new Date(e.now).toISOString(),
          action: "app.crash",
          surface: "app",
          outcome: de.outcome,
          variant: de.variant,
          ...ue(e.kind),
          app_version: e.buildId,
          platform: ce?.platform ?? de.platform,
          first_party_host: e.page.hostname === "claude.ai",
          is_automation: e.automated
        }
      }]
    });
  }
  function Dn(e, n, t) {
    let {
      pathname: o
    } = e.page;
    let r = re.test(o);
    return {
      url: `https://${Cn}/api/v2/rum?ddsource=browser&dd-api-key=${Ln}&dd-evp-origin=browser&dd-request-id=${e.id()}&ddtags=${encodeURIComponent(`service:${Te},version:${e.buildId},env:${e.env}`)}`,
      body: JSON.stringify({
        date: e.now,
        source: "browser",
        service: Te,
        version: e.buildId,
        application: {
          id: Tn
        },
        session: {
          id: e.sessionId,
          type: "user"
        },
        view: {
          id: e.viewId,
          url: e.page.origin + (r ? o : ""),
          name: r ? o : "/unknown",
          in_foreground: !e.hidden || !document.hidden
        },
        _dd: {
          format_version: 2
        },
        ...n,
        context: {
          ...de,
          ...ce,
          is_automation: e.automated,
          own_address: r,
          fetched_at: e.fetchedAt,
          earlier_failed_loads: Le,
          ...e.marks,
          ...e.delivery,
          page_hidden: e.hidden,
          seconds_since_load: e.secondsSinceLoad,
          ...t
        }
      })
    };
  }
  function pe(e, n, t) {
    return Dn(e, {
      type: "action",
      action: {
        id: e.id(),
        type: "custom",
        target: {
          name: n
        }
      }
    }, t);
  }
  function lo(e) {
    return pe(e, "app.crash", {
      ...ue(e.kind),
      ...e.detail
    });
  }
  function co(e, n) {
    return pe(e, "app.boot_stalled", {
      press_held: n.pressHeld,
      host_answered: n.hostAnswered,
      why: n.why
    });
  }
  function uo({
    kind: e,
    sessionId: n,
    viewId: t
  }, o) {
    return pe({
      ...le(),
      sessionId: n,
      viewId: t
    }, "app.crash_recovery", {
      ...ue(e),
      recovery: o
    });
  }
  function po(e) {
    let n = e.kind === "module_failed";
    let t = ue(e.kind);
    return Dn(e, {
      type: "error",
      usr: {
        anonymous_id: e.id()
      },
      error: {
        id: e.id(),
        message: t.error_code,
        type: e.detail.error_name,
        source: "source",
        handling: "unhandled"
      }
    }, {
      ...t,
      ...e.detail,
      source: n || !re.test(e.page.pathname) ? "signin_boot" : "global_error_boundary",
      is_chunk_load_error: n,
      error_category: n ? "chunk_load" : "render"
    });
  }
  function P(e) {
    return !/^\/login\/(?:popup|app)-google-auth\/?$/.test(location.pathname) && new URLSearchParams(location.search).get("reauth") !== "1" && !("ionSessionCredential" in document.head.dataset) && !/(?:^|;\s*)sessionKey(?:V3)?LC=/.test(e.cookies) && Oe(e);
  }
  function go() {
    try {
      let e = new URL(J()?.name ?? "").pathname;
      return /^\/(login|magic-link|sso-callback|oauth\/(?:authorize|device))\/?$/.exec(e)?.[1]?.replace(/\W/g, "_") ?? (re.test(e) ? "return" : "other");
    } catch {
      return "unknown";
    }
  }
  function J() {
    return performance.getEntriesByType("navigation")[0];
  }
  function fo() {
    try {
      let e = J()?.nextHopProtocol;
      if (e) {
        return {
          document_protocol: /^(h2|h3|http\/1\.1)$/.test(e) ? e : "other"
        };
      } else {
        return {};
      }
    } catch {
      return {};
    }
  }
  function le() {
    let {
      buildId: e,
      env: n
    } = document.documentElement.dataset;
    let {
      ionSigninReason: t,
      ionSigninCaptchaHint: o
    } = document.head.dataset;
    return {
      now: Date.now(),
      id: te,
      sessionId: te(),
      viewId: te(),
      page: location,
      buildId: e ?? "unknown",
      env: n || "production",
      automated: navigator.webdriver,
      hidden: document.hidden,
      secondsSinceLoad: Math.round(performance.now() / 1000),
      fetchedAt: go(),
      marks: {
        ...(t === "organization" && {
          login_assigned_reason: t
        }),
        ...((o === "hint" || o === "no_hint") && {
          login_captcha_hint_arm: o
        })
      },
      delivery: fo()
    };
  }
  function mo(e) {
    return fetch(e.url, {
      method: "POST",
      body: e.body,
      keepalive: true,
      mode: "no-cors"
    }).then(() => true, () => false);
  }
  var z = mo;
  function _o(e, n) {
    if (P(n)) {
      Nn();
      z(lo(e));
      z(po(e));
      fetch("/api/event_logging/v2/batch?for=boot-crash", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-service-name": "claude_ai_web"
        },
        body: ao(e),
        credentials: "include",
        keepalive: true
      }).catch(() => {});
      return true;
    } else {
      return false;
    }
  }
  function Y(e) {
    return e.slice(0, e.lastIndexOf("/") + 1);
  }
  function xn(e, n) {
    return e !== "" && Y(e) === Y(n);
  }
  function ho(e) {
    if (e instanceof SyntaxError) {
      return /^.*\n\s+at JSON\.parse \(<anonymous>\)\n\s+at (?:[^/\n]*? \()?(\S*)/.exec(Pe(e).replace(e.message, ""))?.[1];
    } else {
      return undefined;
    }
  }
  function Pe(e) {
    try {
      return String(e?.stack || e);
    } catch {
      return "";
    }
  }
  function Mn(e) {
    try {
      let {
        stack: n,
        message: t
      } = e;
      if (typeof n == "string") {
        return n.replace(String(t), "");
      } else {
        return "";
      }
    } catch {
      return "";
    }
  }
  function vo(e, n) {
    return Pe(e).includes(Y(n));
  }
  function j(e, n, t = "") {
    let o = Y(n);
    let r = t && o + t.split(":")[0];
    return /^[\w.-]{1,21}-[\w-]{8}\.js(?::\d+:\d+)?/.exec(e.split(/[\s(@]/).find(s => s.startsWith(o) && (!r || !s.startsWith(r)))?.slice(o.length) ?? "")?.[0];
  }
  function So(e) {
    let n = Array.from(document.querySelectorAll("script[src],link[rel=\"modulepreload\"]"), ({
      src: s,
      href: i
    }) => s || i);
    let t = performance.getEntriesByType("resource").filter(({
      name: s,
      initiatorType: i
    }) => i !== "fetch" && n.includes(s));
    let o = t.find(({
      name: s,
      initiatorType: i,
      responseStatus: l
    }) => (l > 399 || l === 0 && i === "script") && j(s, e) !== undefined);
    let r = t.filter(({
      name: s
    }) => s === e);
    return {
      script_status: (r.find(({
        initiatorType: s,
        responseStatus: i
      }) => s !== "other" || i > 0) ?? r[0])?.responseStatus,
      ...(r.length > 0 && {
        script_bytes: Math.max(...r.map(s => s.decodedBodySize || 0)),
        script_wire_bytes: Math.max(...r.map(s => s.encodedBodySize || 0))
      }),
      lost_file: o && j(o.name, e),
      lost_status: o?.responseStatus
    };
  }
  function yo(e, n, t) {
    let o = e;
    let r = j(n, t);
    let s = o?.crashName ?? o?.name;
    return {
      error_name: typeof s == "string" ? /^[A-Za-z]{0,35}Error$/.exec(s)?.[0] : undefined,
      error_at: r,
      error_called_from: r && j(Mn(e), t, r)
    };
  }
  function wo() {
    let e = J();
    let {
      referrer: n
    } = document;
    let t = n.startsWith(location.origin + "/") ? "own" : "other";
    return `${e?.type}/${n ? t : "none"}/${Math.min(e?.redirectCount ?? 0, 2)}/${Math.min(history.length, 3)}`;
  }
  function Fn(e, n) {
    let t = performance.now();
    let o;
    try {
      if (P(e())) {
        o = le();
        Nn();
        z(co(o, n)).then(r => {
          o = r ? o : undefined;
        });
      }
    } catch {}
    return r => {
      try {
        if (o !== undefined && P(e())) {
          let {
            sessionId: s,
            viewId: i
          } = o;
          z(pe({
            ...le(),
            sessionId: s,
            viewId: i
          }, "app.boot_stall_ended", {
            press_held: n.pressHeld,
            why: n.why,
            ending: r,
            seconds_shown: Math.round((performance.now() - t) / 1000)
          }));
        }
      } catch {}
    };
  }
  function b() {
    return document.querySelector(`script[${fn}]`);
  }
  function Z() {
    return Reflect.get(window, _n) !== undefined;
  }
  function Pn(e) {
    let n = document.querySelector(`script[${mn}]`)?.src;
    return !!n && e.startsWith(n);
  }
  function bo(e, n) {
    let t = xn(e.filename, n) ? `${e.filename}:${e.lineno}:${e.colno}` : ho(e.error) ?? "";
    if (xn(t, n)) {
      return t;
    } else {
      return undefined;
    }
  }
  var Eo = 30000;
  var ko = 2000;
  var Ne = 0;
  var Ce;
  var ae;
  function N() {
    Ne = performance.now() + Eo;
  }
  function I() {
    return Math.max(0, Ne - performance.now());
  }
  function De(e, n = 0) {
    let t = I() > 0;
    let o = r => {
      clearTimeout(ae);
      let s = I();
      t ||= r === true || s > 0;
      if (s) {
        ae = setTimeout(o, s);
        return;
      }
      Ce = undefined;
      e(t);
    };
    Ce = o;
    if (n) {
      clearTimeout(ae);
      ae = setTimeout(o, n);
    } else {
      o();
    }
  }
  function Gn(e, n, t = () => {}) {
    let o = window;
    let r = document.hidden;
    let s = 0;
    let i = 0;
    let l = false;
    let a = (d, u, _, m, p) => {
      let S = o[$];
      let H = l ? false : S?.(m);
      if (H === false) {
        return;
      }
      l = true;
      let C;
      try {
        let W = {};
        try {
          W = {
            ...So(_),
            ...(p !== undefined && yo(m, p, _)),
            script_ran: Z(),
            foreign_errors: Math.min(i, 3),
            opened: wo(),
            ready_state: document.readyState,
            hidden_at_start: r
          };
        } catch {}
        C = {
          ...le(),
          kind: S === undefined ? d : "after_start",
          detail: {
            ...W,
            heard_by: u,
            stuck_reason: H,
            page_was_leaving: false
          }
        };
      } catch {}
      t(S === undefined);
      De(W => {
        let Ee;
        try {
          if (C !== undefined) {
            Object.assign(C.detail, {
              page_was_leaving: W,
              lost_elements: s,
              hidden_at_send: document.hidden,
              seconds_held: Math.round((Date.now() - C.now) / 1000),
              started_at_send: o[$] !== undefined
            });
            Ee = _o(C, e()) ? C : undefined;
          }
        } catch {}
        let Je;
        n(W, ke => {
          try {
            if (Ee && ke !== Je && P(e())) {
              Je = ke;
              z(uo(Ee, ke));
            }
          } catch {}
        });
      }, ko);
    };
    let c = d => {
      let u = d.target instanceof Element ? d.target.closest("a[href]") : null;
      if (!u || d.defaultPrevented || d.metaKey || d.ctrlKey || d.shiftKey || d.altKey || !/^(?:_self)?$/.test(u.target)) {
        return;
      }
      let [_, m] = u.href.split("#");
      if (m === undefined || _ !== location.href.split("#")[0]) {
        N();
      }
    };
    let h = d => {
      if (d.persisted) {
        Ne = 0;
        Ce?.(true);
      }
    };
    let y = d => {
      s += +!(d instanceof ErrorEvent);
      let u = b()?.src ?? "";
      if (d.target === (b() ?? document)) {
        a("module_failed", d.isTrusted ? "script_tag" : "never_started", u);
      } else if (d instanceof ErrorEvent) {
        let _ = u === "" ? undefined : bo(d, u);
        if (_ === undefined || Pn(_)) {
          i += 1;
        } else {
          a("boot_threw", "window_error", u, d.error, _);
        }
      }
    };
    let f = d => {
      let u = b()?.src ?? "";
      if (u !== "" && vo(d.reason, u)) {
        let _ = d.reason;
        try {
          _ = _.first ?? _;
        } catch {}
        let m = j(Mn(_), u);
        if (m !== undefined && Pn(Y(u) + m)) {
          i += 1;
        } else {
          a("boot_threw", "rejection", u, _, Pe(_));
        }
      } else {
        i += 1;
      }
    };
    addEventListener("error", y, true);
    addEventListener("unhandledrejection", f);
    addEventListener("click", c);
    addEventListener("pageshow", h);
    for (let d of ["beforeunload", "pagehide", gn]) {
      addEventListener(d, N);
    }
  }
  var Ro = "claude-sign-in";
  var Un = "__signInHeldPress";
  var Bn = window;
  function Hn() {
    document.addEventListener("click", ({
      target: e
    }) => {
      if (Bn[Un] !== null && e instanceof Element && !e.closest("[data-toasts], [data-consent]")) {
        Bn[Un] = e.closest(Ro) ? undefined : e;
      }
    }, true);
  }
  function Wn() {
    let e = new AbortController();
    let n = {
      capture: true,
      signal: e.signal
    };
    let t = true;
    let o = null;
    let r = -Infinity;
    let s = () => {
      o = null;
      r = -Infinity;
    };
    let i = (l, a, c) => {
      if (t && l instanceof HTMLElement && l.matches(":target")) {
        t = false;
        if (!a && !l.contains(o)) {
          l.blur();
          if (c instanceof HTMLElement) {
            c.focus();
          }
        }
        history.replaceState(history.state, "", location.origin + location.pathname + location.search);
      }
    };
    document.addEventListener("focusin", ({
      target: l,
      relatedTarget: a,
      timeStamp: c
    }) => {
      let h = c - r < 100;
      r = -Infinity;
      i(l, h, a);
    }, n);
    document.addEventListener("pointerdown", ({
      target: l
    }) => {
      o = l instanceof Node ? l : null;
    }, n);
    document.addEventListener("pointercancel", s, n);
    window.addEventListener("blur", s, {
      signal: e.signal
    });
    document.addEventListener("keydown", ({
      key: l,
      timeStamp: a
    }) => {
      o = null;
      r = l === "Tab" ? a : -Infinity;
    }, n);
    window.addEventListener("hashchange", () => {
      t = true;
      s();
      i(document.activeElement);
    }, n);
    i(document.activeElement);
    return () => e.abort();
  }
  var Kn = "data-ion-signin-fonts";
  var $n = "cf_challenge_fragment";
  var Vn = 300000;
  var Io = 1800000;
  function qn(e) {
    return e.replace(/=[^&]*/g, "");
  }
  function zn() {
    try {
      let e = sessionStorage.getItem($n);
      if (e === null) {
        return false;
      }
      sessionStorage.removeItem($n);
      let n = JSON.parse(e);
      if (typeof n != "object" || n === null) {
        return false;
      }
      let t = n;
      let {
        pathname: o,
        search: r,
        hash: s
      } = location;
      let i = t.search;
      if (t.path !== o + r || typeof t.hash != "string" || !/^(?:#\S+)?$/.test(t.hash) || typeof t.at != "number" || i !== undefined && (typeof i != "string" || !/^\?\S+$/.test(i) || qn(i) !== qn(r))) {
        return false;
      }
      let l = Date.now() - t.at;
      if (l > (i === undefined ? Vn : Io)) {
        return false;
      }
      let a = s.length > 1 || l > Vn ? s : t.hash;
      if (i === undefined || i === r) {
        history.replaceState(history.state, "", o + r + a);
        return false;
      } else {
        N();
        location.replace(o + i + a);
        return true;
      }
    } catch {
      return false;
    }
  }
  var ge = "signin-locale";
  var Me = "signin:locale-reloaded";
  var Yn = "signin-hand-over";
  var fe = "signin-reloaded";
  var Fe = "signin:reloaded";
  var jn = "signin:handed-over";
  var Jn = "signin:sections-failed";
  var me = "no_bridge";
  function Ao(e) {
    let n;
    try {
      n = JSON.parse(e);
    } catch {
      return true;
    }
    return (typeof n != "object" || n === null) && String(n) === e;
  }
  var To = /[\p{Cc}\u2028\u2029\ufffd]/u;
  var Lo = 8000;
  function Ge(e) {
    return e === "/oauth/authorize" || e === "/oauth/device";
  }
  function Zn(e, n) {
    let t = new URLSearchParams(n);
    let o = new Set();
    for (let [a, c] of t) {
      if (o.has(a) || a === "" || a === "prompt" || a === "attempt" || a === "cold" || a === "returnTo" || /client_secret|%|^\?|^\d+$/i.test(a) || To.test(a + c) || !Ao(c)) {
        return null;
      }
      o.add(a);
    }
    let r = new URLSearchParams();
    let s = t.get("login_hint") ?? "";
    let i = t.get("login_method") ?? "";
    if (s !== "") {
      r.set("email", s);
    }
    if (i === "") {
      r.set("selectAccount", "true");
    } else {
      r.set("force_login", i);
    }
    r.set("from", "logout");
    t.delete("login_hint");
    t.delete("login_method");
    r.set("returnTo", `${e}?${t}`);
    let l = `/login?${r}`;
    if (l.length > Lo) {
      return null;
    } else {
      return l;
    }
  }
  var Co = 60000;
  function Xn(e) {
    let n = e.sessionStorage.getItem(K);
    e.sessionStorage.removeItem(K);
    try {
      let t = JSON.parse(n ?? "{}");
      let {
        email: o,
        at: r,
        focus: s
      } = typeof t == "object" && t !== null ? {
        ...t
      } : {};
      let i = typeof r == "number" ? e.now() - r : Number.NaN;
      if (typeof o == "string" && !/[\r\n]/.test(o) && i >= 0 && i < Co) {
        return {
          email: o,
          focus: s === true
        };
      } else {
        return null;
      }
    } catch {
      return null;
    }
  }
  var Oo = "__crashReportBoot";
  function xo(e) {
    return (typeof e == "object" || typeof e == "function") && e !== null && !(e instanceof Element);
  }
  function Qn(e) {
    try {
      let n = window;
      let t = n.crashReport;
      if (typeof t?.initialize != "function" || (n.desktopManagedConfig ?? n.desktopEnterpriseConfig)?.disableEssentialTelemetry) {
        return;
      }
      let o = false;
      let r = "signin_head";
      let s = false;
      let i = new Map();
      let l = document.hidden ? 1 : 0;
      let a = (p, S) => {
        try {
          if (!o) {
            return;
          }
          let H = S();
          if (H === undefined) {
            t.delete(p);
          } else {
            t.set(p, H);
          }
        } catch {}
      };
      let c = () => a("boot", () => {
        let {
          prerendering: p
        } = document;
        let [S] = performance.getEntriesByType("navigation");
        return `${r}.${Math.round(performance.now())}.0.0.0.${S === undefined ? "" : p || (S.activationStart ?? 0) > 0 ? "prerender" : S.type}.${l}.0.`;
      });
      let h = () => {
        s = true;
        i.forEach((p, S) => a(S, () => {}));
        i.clear();
      };
      let y = () => {
        try {
          if (!s && !e()) {
            h();
          }
        } catch {
          h();
        }
        return !s;
      };
      let f = (p, S) => {
        if (S !== undefined && y()) {
          i.set(p, S);
          a(p, () => S);
        }
      };
      let d = () => f("embedded_host", xo(n.chrome?.webview) ? "webview2" : undefined);
      n[Oo] = {
        ready: Promise.resolve(t.initialize(1024)).then(() => {
          o = true;
          c();
          i.forEach((p, S) => a(S, () => p));
          return true;
        }, () => false),
        note(p) {
          r = p;
          c();
          d();
        },
        forget: () => {},
        state: f,
        drop: h
      };
      addEventListener("pageshow", y);
      document.addEventListener("visibilitychange", y);
      let {
        deviceMemory: u,
        hardwareConcurrency: _
      } = navigator;
      f("signin_document", document.head.dataset.ionSigninDocument);
      f("device", `${u ?? ""},${_ ?? ""},,,,0`);
      d();
      let {
        ionServedAt: m = ""
      } = document.head.dataset;
      f("served_at", /^\d{13}$/.test(m) ? m : undefined);
    } catch {}
  }
  var Po = ["__as_handoff", "__cc_handoff", "__eo_handoff", "__ich_handoff", "lc_post", "lc_trip"];
  function et(e) {
    for (let n of Po) {
      e.removeItem(n);
    }
  }
  var No = 60000;
  function nt(e) {
    try {
      return e(sessionStorage);
    } catch {
      throw new Error("storage_unavailable");
    }
  }
  function tt(e, {
    keep: n,
    leaving: t
  }) {
    let [o, r] = (nt(i => i.getItem(Me)) ?? "").split(" ");
    if ((o !== e || !(Date.now() - Number(r) <= No)) && !(nt(i => {
      i.setItem(Me, `${e} ${Date.now()}`);
      n?.(i);
    }), document.cookie = `${ge}=${e}; Path=/; Max-Age=${e ? 31536000 : 0}; SameSite=Lax; Secure`, (document.cookie.split("; ").find(i => i.startsWith(`${ge}=`))?.slice(ge.length + 1) ?? "") !== e)) {
      t();
      location.reload();
    }
  }
  function D(e, n) {
    return true;
  }
  var ot = 6000;
  var B = 10000;
  var Do = 60000;
  var Ue = 300000;
  var Mo = 10000;
  var rt = "signin:first-referrer";
  function We(e) {
    if (e.getItem(rt) === null && ut()) {
      e.setItem(rt, document.referrer);
    }
  }
  function ut() {
    return Oe({
      cookies: document.cookie,
      ...ie()
    });
  }
  var pt = 60;
  function Ke(e) {
    return document.cookie.split("; ").some(n => n.startsWith(`${e}=`));
  }
  function gt(e) {
    try {
      return e();
    } catch {
      return false;
    }
  }
  var Fo = gt(() => Ke(fe) || /^[0-9]{1,9}$/.test(new URLSearchParams(location.search).get("attempt") ?? ""));
  var ls = gt(() => Ke(Yn));
  function $e() {
    try {
      et(sessionStorage);
    } catch {}
  }
  $e();
  window.addEventListener("pageshow", ({
    persisted: e
  }) => {
    if (e) {
      $e();
    }
  });
  document.addEventListener("prerenderingchange", $e);
  Reflect.set(window, yn, true);
  var E = () => {};
  function ft(e) {
    return Number(e) + pt * 1000 - Date.now();
  }
  function mt() {
    try {
      return ft(sessionStorage.getItem(Fe));
    } catch {
      return -1;
    }
  }
  function Go() {
    try {
      return ft(sessionStorage.getItem(jn));
    } catch {
      return -1;
    }
  }
  var Ve = () => {};
  function T() {
    Reflect.set(window, se, performance.now());
    window.addEventListener("pageshow", ({
      persisted: e
    }) => {
      if (e) {
        Reflect.set(window, se, undefined);
      }
    });
    N();
  }
  var U = new Set();
  function Uo({
    target: e
  }) {
    if (e instanceof HTMLLinkElement && e.matches("[rel=modulepreload][crossorigin=\"\"]")) {
      U.add(e.href);
    } else if (e instanceof HTMLScriptElement && e.matches("[type=module][src][crossorigin=\"\"]")) {
      U.add(e.src);
    }
  }
  function Bo(e) {
    return qe();
  }
  var st = true;
  function Ho() {
    return qe();
  }
  function qe() {
    if (Fo || mt() >= 0 || (document.cookie = `${fe}=1; Path=/; Max-Age=${pt}; SameSite=Lax; Secure`, !Ke(fe))) {
      return false;
    }
    try {
      sessionStorage.setItem(Fe, String(Date.now()));
      We(sessionStorage);
    } catch {}
    Se();
    addEventListener("pagehide", Se, {
      once: true
    });
    E("reloaded");
    T();
    Ve();
    let e = new URL(location.href);
    let n = ze(e.search);
    e.search = `${n}${n ? "&" : "?"}attempt=2`;
    location.replace(e);
    return true;
  }
  var we = "Can’t reach Claude. Check your connection. ";
  var Wo = "Part of this page didn’t load. ";
  var A = "This page didn’t finish loading. ";
  var Ko = "This is taking longer than usual. ";
  var v;
  var _e = false;
  var G = false;
  var X;
  var M = B;
  var he = false;
  function $o() {
    try {
      let e = new URL(b()?.src || "/", location.href);
      if (e.origin !== location.origin && navigator.onLine && J()?.transferSize) {
        return `Couldn\u2019t finish loading. Check your connection and try again. If it keeps happening, ask your IT team to allow ${e.host}. `;
      }
    } catch {}
    return we;
  }
  function _t() {
    return document.getElementById("js-cannot-start")?.hidden === false;
  }
  var Vo = new Set(["attempt", me, "ahead"]);
  function ze(e) {
    return e.replace(/(^\?|&)([^&=]*)(=[^&]*)?(?=&|$)/g, (n, t, o) => Vo.has([...new URLSearchParams(`&${o}=`).keys()][0] ?? "") ? "" : n).replace(/^&(?!\?)|^(?=&)/, "?").replace(/^\?$/, "");
  }
  function qo() {
    let e = new URL(location.href);
    let n = ze(e.search);
    if (n !== e.search) {
      e.search = n;
      history.replaceState(history.state, "", e);
    }
  }
  var ht = () => {};
  function it(e) {
    let n = document.querySelector("a[href=\"/\"]")?.getBoundingClientRect();
    if (n === undefined) {
      return;
    }
    let {
      dir: t,
      clientWidth: o
    } = document.documentElement;
    let r = t === "rtl";
    let s = r ? o - n.left : n.right;
    if (s < innerWidth / 2 && s > e.getBoundingClientRect().left) {
      let i = `${Math.ceil(s)}px`;
      e.style.left = r ? "auto" : i;
      e.style.right = r ? i : "";
      e.style.transform = "none";
      e.style.maxWidth = `calc(100% - ${i} - .5rem)`;
    }
  }
  function w(e, n) {
    if (R()?.some(({
      kind: o
    }) => o === "consent")) {
      document.documentElement.classList.add(g.consentBanner);
    }
    if (_t()) {
      be();
      return;
    }
    if (v !== undefined) {
      let o = v.firstChild;
      if (n !== undefined && o.data !== n) {
        o.data = n;
        it(v);
      }
      return;
    }
    v = document.createElement("div");
    v.lang = "en";
    v.dir = "ltr";
    v.setAttribute("role", "alert");
    v.style.cssText = "position:fixed;top:.5rem;left:50%;transform:translateX(-50%);box-sizing:border-box;width:max-content;max-width:calc(100% - 1rem);z-index:11;padding:.5rem 1rem;border-radius:.5rem;box-shadow:var(--si-banner-ring);background:var(--neutral-30,Canvas);color:var(--text-primary,CanvasText);text-align:center;font:500 .875rem/1.25rem var(--cds-font-sans,system-ui,sans-serif)";
    v.textContent = n ?? we;
    let t = v.appendChild(document.createElement("button"));
    t.type = "button";
    t.textContent = "Try again";
    t.style.cssText = "border:0;background:none;color:inherit;font:inherit;text-decoration:underline;cursor:pointer";
    t.addEventListener("click", () => {
      ht();
      e();
    });
    if (!L()) {
      zo();
    }
    if (D("page", "sign_in_unreachable_strip")) {
      (document.body ?? document.documentElement).append(v);
      it(v);
    }
  }
  function zo() {
    let e = Reflect.get(window, ln);
    let n = o => Object(o).state === "hold";
    if (!n(e?.latest())) {
      at();
      return;
    }
    let t = true;
    e?.follow(o => {
      if (t && !n(o)) {
        t = false;
        if (v !== undefined) {
          at();
          v.parentNode?.append(v);
        }
      }
    });
  }
  function at() {
    try {
      let {
        electronWindowControl: e
      } = window;
      e?.show?.();
      e?.focus?.();
    } catch {}
  }
  function be() {
    v?.remove();
    v = undefined;
  }
  function R() {
    return window[O];
  }
  function Yo() {
    return Array.isArray(R());
  }
  function Ye() {
    return R()?.some(({
      kind: e
    }) => e === "email" || e === "code") ?? false;
  }
  function L() {
    return window[$] !== undefined;
  }
  function dt() {
    return he && true && !L() && R() !== null;
  }
  function jo() {
    (b() ?? document).dispatchEvent(new Event("error"));
  }
  function ve() {
    let e = document.querySelector("#email");
    if (e) {
      return e.value || (e[Sn] ?? "");
    } else {
      return undefined;
    }
  }
  var vt;
  function Se() {
    try {
      sessionStorage.setItem(K, JSON.stringify({
        email: ve() ?? vt,
        at: Date.now(),
        focus: document.activeElement?.id === "email"
      }));
    } catch {}
  }
  function Jo() {
    try {
      let e = Xn({
        sessionStorage,
        now: Date.now
      });
      if (!e?.email) {
        return;
      }
      vt = e.email;
      let n = new MutationObserver(() => {
        let t = document.querySelector("#email");
        if (t) {
          n.disconnect();
          if (t.value === "") {
            t.value = e.email;
            window[Ie] = {
              email: t.value,
              focus: e.focus
            };
          }
        }
      });
      n.observe(document, {
        childList: true,
        subtree: true
      });
      addEventListener("DOMContentLoaded", () => n.disconnect());
    } catch {}
  }
  function Zo() {
    return !L() && R() !== null && !Ye() && ve() === Reflect.get(Object(Reflect.get(window, Ie)), "email");
  }
  function Xo() {
    if (Zo()) {
      return false;
    } else {
      return _e && (!G || L() || R() === null) && (Ye() || !!ve() && ve() !== new URLSearchParams(location.search).get("email"));
    }
  }
  function St() {
    return L() && document.querySelector("[data-step=\"sent\"][data-active], [data-step=\"code\"][data-active]") !== null;
  }
  function yt(e, n, t) {
    let o = new AbortController();
    setTimeout(() => o.abort(), B);
    fetch(e, {
      method: "HEAD",
      cache: "no-store",
      signal: o.signal
    }).then(n, () => t(o.signal.aborted));
  }
  function je() {
    if (!Bo("try_again")) {
      Se();
      addEventListener("pagehide", Se, {
        once: true
      });
      T();
      Ve();
      location.reload();
    }
  }
  function Qo() {
    T();
    location.reload();
  }
  function lt(e = "/login") {
    T();
    location.assign(e);
  }
  function er(e, n, t) {
    let o = performance.now();
    let r;
    let s;
    let i = false;
    let l = false;
    let a;
    let c = 0;
    let h = m => {
      a?.(m);
      a = undefined;
    };
    let y = () => L() || R() === null || he && true;
    let f = () => {
      let m = performance.now();
      if (s === "refused" || s === "timed_out") {
        return [$o(), s];
      } else if (r !== undefined && m - r >= Mo) {
        return [Ko, "press"];
      } else if (m - o >= Do) {
        return [we, "limit"];
      } else {
        return undefined;
      }
    };
    let d = () => {
      let [m, p] = f() ?? [];
      if (p !== undefined && !n() && !y() && !I()) {
        i = true;
        w(e, m);
        if (!l) {
          l = true;
          Reflect.set(window, pn, p);
          a = t({
            hostAnswered: s === "answered",
            why: p
          });
          ht = () => h("try_again");
          addEventListener("pagehide", () => h(n() || dt() ? "failed" : y() ? "started" : "left"));
        }
      }
    };
    let u = () => {
      if (n()) {
        h("failed");
        return;
      }
      if (dt()) {
        c += 1;
        if (c >= 2 && document.visibilityState !== "hidden") {
          h("failed");
          jo();
          return;
        }
        setTimeout(u, 1000);
        return;
      }
      if (y()) {
        if (i) {
          be();
          i = false;
        }
        h("started");
        return;
      }
      if (document.visibilityState === "hidden") {
        o = performance.now();
        r &&= o;
      } else {
        d();
      }
      setTimeout(u, 1000);
    };
    let _ = () => {
      if (n() || y()) {
        return;
      }
      if (document.visibilityState === "hidden") {
        setTimeout(_, 1000);
        return;
      }
      let m = p => {
        s = p;
        d();
        setTimeout(_, B);
      };
      yt(b()?.src || "/", () => m("answered"), p => m(p ? "timed_out" : "refused"));
    };
    document.addEventListener("load", ({
      target: m
    }) => {
      if (m === b()) {
        he = true;
        if (!Z()) {
          c = 1;
          u();
        }
      }
    }, true);
    setTimeout(u, ot);
    setTimeout(_, ot);
    addEventListener(x, () => {
      r = performance.now();
    });
  }
  function wt() {
    document.addEventListener("visibilitychange", ye, {
      once: true
    });
    clearTimeout(X);
    X = setTimeout(ye, M);
  }
  function ye() {
    if (document.hidden || I()) {
      wt();
    } else if (!L()) {
      F();
    }
  }
  var nr = 30000;
  var tr = 10000;
  function ct() {
    let e = t => {
      let o = Reflect.get(window, t);
      if (typeof o == "number") {
        return performance.now() - o;
      } else {
        return Infinity;
      }
    };
    if (e(hn) < nr) {
      return "wait";
    }
    let n = e(vn);
    if (n !== Infinity) {
      if (n < tr) {
        return "wait";
      } else {
        return "stay";
      }
    }
  }
  var Be = () => false;
  var k = je;
  function or() {
    let e = R();
    if (e) {
      e.length = 0;
      for (let n of document.querySelectorAll("[busy]")) {
        n.removeAttribute("busy");
      }
      addEventListener(x, k);
    }
  }
  var rr = 2000;
  function sr() {
    let e = true;
    let n = () => {
      if (e) {
        e = false;
        bt();
      }
    };
    setTimeout(n, rr);
    let t = [...U];
    U.clear();
    Promise.all(t.map(o => fetch(o, {
      mode: "cors",
      credentials: "same-origin",
      cache: "reload"
    }).then(r => r.arrayBuffer()).catch(() => {}))).then(n);
  }
  function F() {
    if (U.size > 0) {
      sr();
    } else {
      bt();
    }
  }
  function bt() {
    De(e => {
      clearTimeout(X);
      document.removeEventListener("visibilitychange", ye);
      removeEventListener("online", F);
      if (Be()) {
        w(k, A);
        return;
      }
      _e ||= e;
      let n = ct();
      if (n === "wait") {
        E("held_for_sign_in");
        X = setTimeout(F, 1000);
        return;
      }
      if (n === "stay") {
        w(k, A);
        E("kept_sign_in");
        return;
      }
      let t = o => () => {
        if (I() || ct() || Be()) {
          F();
        } else {
          o();
        }
      };
      yt("/login", t(() => {
        if (_t()) {
          be();
          E("kept_out_of_date");
        } else if (St()) {
          w(Qo, A);
          E("kept_code_step");
        } else if (Xo()) {
          w(k, A);
          E("kept_input");
        } else {
          let o = 0;
          if (Ho()) {
            setTimeout(w, B, k, A);
            o = M;
            M = Math.min(M * 2, Ue);
          } else {
            w(k, A);
            E("could_not_hand_over");
            if (G) {
              let s = document.documentElement;
              s.classList.add("signin-app-leaving", "signin-app-stuck");
              s.classList.remove("signin-app-held");
              if (document.activeElement?.closest(".si-desk")) {
                v?.querySelector("button")?.focus();
              }
              or();
            }
          }
          let r = Math.max(mt(), Go());
          if (G && r >= 0) {
            X = setTimeout(ye, Math.min(Math.max(r + 1, o), Ue));
          }
        }
      }), t(() => {
        w(k, we);
        E("no_answer");
        addEventListener("online", F, {
          once: true
        });
        if (G) {
          wt();
          M = Math.min(M * 2, Ue);
        }
      }));
    });
  }
  function ir(e) {
    if (!("CSSLayerBlockRule" in globalThis)) {
      return true;
    }
    if (!e) {
      return false;
    }
    try {
      new RegExp("(?<=a)b");
      return false;
    } catch {
      return true;
    }
  }
  function ar() {
    Reflect.set(window, cn, true);
    window.__ml_hop_pending = true;
    new MutationObserver(() => {
      for (let e of document.querySelectorAll("body > *")) {
        if (e.id !== "js-cannot-start") {
          e.style.display = "none";
        } else if (e.hidden) {
          e.textContent = "This page can’t be shown because your browser or device software is out of date.";
          e.lang = "en";
          e.dir = "ltr";
          e.hidden = false;
        }
      }
    }).observe(document, {
      childList: true,
      subtree: true
    });
  }
  var He = false;
  var Et = false;
  function dr({
    target: e
  }) {
    if (!Yo() && e instanceof HTMLFormElement && e.checkValidity()) {
      Et = true;
      if (!He) {
        be();
      }
    }
  }
  function kt({
    oneLoad: e = false,
    restoring: n = false,
    entersApp: t = false,
    spent: o = () => false,
    strandedByReload: r = () => false,
    reloadsFirst: s = true,
    quiet: i
  } = {}) {
    st = s;
    if (!e && !n && ir(t)) {
      ar();
      return;
    }
    qo();
    addEventListener("error", Uo, true);
    if (!n) {
      Jo();
    }
    addEventListener("load", () => {
      he = true;
    });
    let l = -Infinity;
    let a = () => {
      if (o()) {
        lt("/login?from=logout&reauth=1");
      } else if (performance.now() - l < B) {
        T();
        location.reload();
      } else if ((!e || !r()) && st && !Z() && qe()) {
        l = performance.now();
      } else if (e) {
        lt();
      } else {
        je();
      }
    };
    Be = o;
    k = a;
    let c = e ? () => w(a) : F;
    let h = () => ({
      cookies: document.cookie,
      ...ie()
    });
    if (!i) {
      Qn(() => P(h()));
    }
    Gn(h, (f, d) => {
      E = d;
      _e ||= f;
      c();
    }, f => {
      He = true;
      _e = f;
      G = f && !Z();
      if (G) {
        let d = b()?.src;
        if (d) {
          U.add(d);
        }
      }
    });
    er(a, () => He, f => Fn(h, {
      pressHeld: Ye(),
      ...f
    }));
    document.addEventListener("submit", dr, true);
    let y = () => {
      let f = I();
      if (f) {
        setTimeout(y, f);
      } else if (!Et && !St() && v === undefined) {
        w(a, Wo);
      }
    };
    addEventListener(Jn, y);
  }
  function Rt(e, n) {
    try {
      if (ut()) {
        sessionStorage.setItem(un, `${n} ${Date.now()}`);
      }
      We(sessionStorage);
    } catch {}
    return It(e);
  }
  function It(e) {
    Reflect.set(window, oe, true);
    try {
      T();
      location.replace(e);
    } catch {
      Reflect.set(window, oe, undefined);
      Reflect.set(window, se, undefined);
      return false;
    }
    setTimeout(w, B, je, A);
    return true;
  }
  function lr(e) {
    Ve();
    let n = new URL(location.href);
    let t = ze(n.search);
    n.search = e ? t : `${t}${t ? "&" : "?"}${me}=1`;
    return n.href;
  }
  function At() {
    return new URLSearchParams(location.search).has(me);
  }
  function Tt(e) {
    let n = !e && It(lr(true));
    Reflect.set(window, oe, true);
    return n;
  }
  function Lt(e) {
    tt(e, {
      keep: We,
      leaving: T
    });
  }
  function cr(e) {
    let n;
    try {
      let t = JSON.parse(localStorage.getItem("LSS-userThemeMode") ?? "null");
      n = t !== null && typeof t == "object" && "value" in t ? t.value : t;
    } catch {}
    if (n === "light" || n === "dark") {
      return n;
    } else if (e === "system") {
      return e;
    } else if (matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    } else {
      return "light";
    }
  }
  function Ct() {
    let {
      dataset: e
    } = document.documentElement;
    try {
      e.mode = cr(e.mode);
    } catch {}
    let n = e.mode;
    if (n === "dark" || n === "light") {
      for (let t of document.head.querySelectorAll("meta[name=\"theme-color\"]")) {
        if (t.getAttribute("media")?.includes(n)) {
          t.removeAttribute("media");
        } else {
          t.remove();
        }
      }
    }
  }
  function ur() {
    return D("web.toast", "cookie_consent_banner");
  }
  function Ot(e) {
    return [...e.filter(n => n === g.consentBanner ? ur() : n !== g.codeBanner || D("page", "sign_in_code_strip")), ...(D("page", "sign_in_invite_strip") ? [] : ["signin-no-invite-strip"])];
  }
  var pr = 3000;
  if (document.documentElement.hasAttribute(Kn)) {
    setTimeout(() => document.querySelector("link[rel=\"expect\"]")?.remove(), pr);
  }
  var Q = zn();
  var ee = false;
  if (At() && window.claudeAppBindings) {
    xe(null);
    ee = Tt(Q);
  } else if (Xe(navigator.userAgent)) {
    xe({
      platform: "desktop"
    });
  }
  Ze();
  try {
    if (!ee && Ge(location.pathname)) {
      let e = Zn(location.pathname, location.search);
      if (e !== null) {
        let n = location.pathname;
        let t = n === "/oauth/device" && location.hash.length > 1;
        try {
          history.replaceState(history.state, "", e);
        } catch {}
        ee = (t || Ge(location.pathname)) && !Q && Rt(e, n);
      }
    }
    if (!ee) {
      kt({
        restoring: Q,
        entersApp: true
      });
    }
    Ct();
  } catch {}
  try {
    let e = Rn(kn());
    document.documentElement.classList.add(...Ot(e.rootClasses));
    document.documentElement.style.setProperty("--signin-chooser-rows", String(e.chooserRows));
    if (e.greetsInvite) {
      In();
    }
    if (e.reloadLocale !== null && !Q && !ee) {
      Lt(e.reloadLocale);
    }
  } catch {}
  try {
    Wn();
  } catch {}
  try {
    An();
    Hn();
  } catch {}
})();
performance.mark("signin-head-end");