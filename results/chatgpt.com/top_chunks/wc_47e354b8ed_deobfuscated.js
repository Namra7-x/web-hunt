//# allFunctionsCalledOnLoad
/*! LICENSE: 577284.bf149dd709.js.LICENSE.txt */
export const __rspack_esm_ids = [577284];
export const __webpack_modules__ = {
  Pm8e: function (a, b, c) {
    let d;
    c.d(b, {
      a: () => ae,
      b: () => ah,
      c: () => af,
      d: () => ai,
      e: () => ag
    });
    var e = c("mAOE");
    var f = c("alUj");
    var g = c("niyd");
    c("SjT6");
    var h = c("LwKP");
    var i = c("xIlt");
    var j = c("AApV");
    var k = c("X1mr");
    var l = c("sIex");
    var m = c("ZWS5");
    var n = c("g5B3");
    var o = c("ibLK");
    var p = c("yC2B");
    var q = c("aPiO");
    var r = c("rHrT");
    var s = c("pCJ7");
    let t = `// Classic inline script: observe only the initial Page's preview boundary.
(() => {
  if (window.__codexPageSsrStream) {
    return;
  }

  /** @type {string | undefined} */
  let key;
  /** @type {HTMLElement | null | undefined} */
  let owner;
  /** @type {Element | undefined} */
  let target;
  /** @type {Element | null | undefined} */
  let preview;
  /** @type {MutationObserver | undefined} */
  let observer;
  /** @type {number | undefined} */
  let timeout;
  /** @type {import("../../metrics/browser-ssr-preview").PreviewOutcome | undefined} */
  let outcome;
  /** @type {import("../../metrics/browser-ssr-preview").StreamArtifactClass | undefined} */
  let artifactClass;
  let reported = false;
  /** @type {((outcome: import("../../metrics/browser-ssr-preview").PreviewOutcome, artifact: import("../../metrics/browser-ssr-preview").StreamArtifactClass) => void) | undefined} */
  let report;

  /** @param {MutationRecord[]} records */
  function collect(records) {
    if (!preview || !owner?.isConnected) {
      return;
    }
    for (const record of records) {
      if (record.target === owner && [...record.addedNodes].includes(preview)) {
        finish(owner.closest("[hidden]") ? "unknown" : "inserted");
        return;
      }
    }
  }

  /** @param {import("../../metrics/browser-ssr-preview").PreviewOutcome} value */
  function finish(value) {
    if (outcome || key === undefined) {
      return;
    }
    outcome = value;
    observer?.disconnect();
    observer = undefined;
    owner = undefined;
    target = undefined;
    preview = undefined;
    publish();
  }

  function publish() {
    if (!outcome || !artifactClass) {
      return;
    }
    window.clearTimeout(timeout);
    window.removeEventListener("pagehide", end, true);
    if (!reported && report) {
      reported = true;
      report(outcome, artifactClass);
    }
  }

  function end() {
    if (observer) {
      collect(observer.takeRecords());
    }
    if (artifactClass == null) {
      artifactClass = "unknown";
    }
    finish("unknown");
    publish();
  }

  window.__codexPageSsrStream = {
    subscribe(callback) {
      report = callback;
      publish();
    },
    classify(value) {
      if (artifactClass != null || reported) {
        return;
      }
      artifactClass = value;
      if (value === "non_page") {
        finish("unknown");
      }
      publish();
    },
    mark(script) {
      if (!script || outcome) {
        return;
      }
      const markerKey = script.dataset.pageSsrBoundary;
      const stage = script.dataset.pageSsrStage;
      if (stage === "start") {
        if (key !== undefined) {
          return;
        }
        key = markerKey;
        owner = script.parentElement;
        timeout = window.setTimeout(end, 60_000);
        // Settle before the existing CES transport's normal-phase exit flush.
        window.addEventListener("pagehide", end, true);
        if (artifactClass === "non_page") {
          finish("unknown");
        }
        return;
      }
      if (key === undefined || markerKey !== key) {
        return;
      }
      if (stage === "empty") {
        finish(
          owner?.isConnected && !owner.closest("[hidden]")
            ? "no_preview"
            : "unknown",
        );
        return;
      }
      if (stage === "fallback") {
        const candidate = script.previousElementSibling;
        // Discover this boundary's actual template. React IDs are not a contract.
        if (
          script.parentElement !== owner ||
          candidate?.tagName !== "TEMPLATE" ||
          !candidate.id ||
          document.getElementById(candidate.id) !== candidate
        ) {
          finish("unknown");
          return;
        }
        target = candidate;
        return;
      }
      if (stage !== "preview") {
        return;
      }
      preview = script.previousElementSibling;
      if (!preview?.hasAttribute("data-page-ssr-snapshot")) {
        finish("unknown");
        return;
      }
      // The Page renderer produced this fragment, even if metadata is unavailable.
      artifactClass = "page";
      if (!target) {
        finish(
          script.parentElement === owner &&
            owner?.isConnected &&
            !owner.closest("[hidden]")
            ? "already_in_shell"
            : "unknown",
        );
        return;
      }
      // An outer stream may still discard this connected, hidden subtree.
      if (!owner?.isConnected || owner.closest("[hidden]")) {
        finish("unknown");
        return;
      }
      const current = document.getElementById(target.id);
      if (current == null) {
        // Absence at this fragment's arrival, not proof of React's later reveal.
        finish("arrived_missing_placeholder");
        return;
      }
      if (current !== target || target.parentElement !== owner) {
        finish("unknown");
        return;
      }
      try {
        observer = new MutationObserver(collect);
        observer.observe(owner, { childList: true });
      } catch {
        finish("unknown");
      }
    },
  };
})();

// Classic inline script: install before the streamed Page content can paint.
(() => {
  if (window.__codexPageSsrPaint) {
    return;
  }
  document.documentElement.dataset.pageSsrStyleMode =
    document.head.querySelector("link[data-page-ssr-style]")
      ? "critical"
      : "standard";

  /** @type {number | null} */
  let earliest = null;
  let cutoff = Infinity;
  let finished = false;
  /** @type {PerformanceObserver | undefined} */
  let observer;
  /** @type {number | undefined} */
  let timeout;
  /** @type {number | undefined} */
  let drainTimeout;
  /** @type {(value: number | null) => void} */
  let resolveResult = () => {};
  /** @type {Promise<number | null>} */
  const result = new Promise((resolve) => {
    resolveResult = resolve;
  });

  /** @param {Array<PerformanceEntry & { renderTime?: number, identifier?: string, intersectionRect?: { width: number, height: number } }>} entries */
  function collect(entries) {
    if (finished) {
      return;
    }
    for (const entry of entries) {
      const time = entry.renderTime;
      if (
        entry.identifier === "codex-page-ssr-content" &&
        typeof time === "number" &&
        Number.isFinite(time) &&
        time > 0 &&
        time < cutoff &&
        (entry.intersectionRect?.width ?? 0) > 0 &&
        (entry.intersectionRect?.height ?? 0) > 0
      ) {
        earliest = earliest == null ? time : Math.min(earliest, time);
        startDrain();
      }
    }
  }

  function startDrain() {
    if (!finished && drainTimeout === undefined) {
      // Delivery can lag paint. Later signals must not extend this window.
      drainTimeout = window.setTimeout(finish, 100);
    }
  }

  function finish() {
    if (finished) {
      return earliest != null && earliest < cutoff ? earliest : null;
    }
    if (observer) {
      try {
        collect(observer.takeRecords());
      } catch {
        // A failing timing API must not prevent teardown or fallback reporting.
      }
    }
    finished = true;
    try {
      observer?.disconnect();
    } catch {
      // Still release the collector's timers, listeners and result.
    }
    observer = undefined;
    window.clearTimeout(timeout);
    window.clearTimeout(drainTimeout);
    document.removeEventListener("visibilitychange", onVisibilityChange);
    window.removeEventListener("pagehide", onPageHide);
    resolveResult(earliest != null && earliest < cutoff ? earliest : null);
    return earliest != null && earliest < cutoff ? earliest : null;
  }

  function onPageHide() {
    cutoff = Math.min(cutoff, performance.now());
    finish();
  }

  function onVisibilityChange() {
    if (document.visibilityState === "hidden") {
      onPageHide();
    }
  }

  window.__codexPageSsrPaint = {
    result,
    get pending() {
      return !finished && earliest == null;
    },
    finish() {
      cutoff = Math.min(cutoff, performance.now());
      return finish();
    },
    /** @param {number} atMs */
    seal(atMs) {
      // Match the owner's epoch clock after a fallback's relative-time round trip.
      if (
        finished ||
        !Number.isFinite(atMs) ||
        atMs < 0 ||
        performance.timeOrigin + atMs >
          performance.timeOrigin + performance.now()
      ) {
        return;
      }
      cutoff = Math.min(cutoff, atMs);
      startDrain();
    },
  };

  try {
    if (
      document.visibilityState === "hidden" ||
      typeof PerformanceObserver === "undefined" ||
      !PerformanceObserver.supportedEntryTypes?.includes("element")
    ) {
      finish();
      return;
    }
    observer = new PerformanceObserver((list) => collect(list.getEntries()));
    observer.observe({ type: "element", buffered: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("pagehide", onPageHide);
    timeout = window.setTimeout(finish, 60_000);
  } catch {
    finish();
  }
})();
`;
    var u = c("cGnG");
    var v = c("hEJC");
    var w = c("kErH");
    var x = c("esXD");
    var y = c("YUHX");
    var z = c("pt8I");
    var A = c("ECAJ");
    var B = c("cH1B");
    var C = c("cX6x");
    var D = c("YzYj");
    var E = c("jZDY");
    var F = c("Bzmb");
    var G = c("YGYV");
    let H = `(() => {// Resolve OS appearance before styles paint without a blocking network request.
// Hydration preserves this seed until AppearanceProvider takes over.
/** @param {string} browserThemeCacheKey */
// oxlint-disable-next-line no-unused-vars -- The raw source is called by browser-theme-bootstrap.ts when constructing the inline script.
function initializeBrowserTheme(browserThemeCacheKey) {
  const root = document.documentElement;
  const preference = root.dataset.appearanceMode;
  if (preference === "light" || preference === "dark") {
    root.dataset.theme = preference;
  } else {
    root.dataset.theme = window.matchMedia("(prefers-color-scheme: dark)")
      .matches
      ? "dark"
      : "light";
  }
  try {
    const themes = JSON.parse(
      window.localStorage.getItem(browserThemeCacheKey),
    );
    const mode = themes?.[root.dataset.theme];
    if (
      typeof themes?.css === "string" &&
      (typeof mode === "boolean" ||
        (typeof mode?.preset === "string" &&
          typeof mode.chatGpt === "boolean")) &&
      // The origin-wide cache may belong to a different user or workspace.
      themes.accountId === (root.dataset.themeAccountId ?? null) &&
      themes.userId === (root.dataset.themeUserId ?? null)
    ) {
      document.querySelector("style[data-codex-app-themes]").textContent =
        root.dataset.theme === themes.variant
          ? themes.css
          : (themes.alternateCss ?? themes.css);
      if (typeof mode !== "boolean") {
        root.dataset.appearancePreset = mode.preset;
      }
      root.classList.toggle(
        "chatgpt-theme",
        typeof mode === "boolean" ? mode : mode.chatGpt === true,
      );
    }
  } catch {
    // Unavailable storage or an invalid cache leaves the default palette intact.
  }
}

initializeBrowserTheme(${JSON.stringify(G.a)});})();`;
    var I = c("wY5q");
    var J = c("YfZW");
    function K() {
      let a;
      let b = (0, g.c)(2);
      let c = (0, j.useContext)(e.c);
      if (c == null) {
        throw Error("Classic route navigation requires a data router");
      }
      let {
        router: f
      } = c;
      if (b[0] !== f) {
        a = a => {
          let b;
          d = f;
          b = f.subscribe(a);
          return () => {
            b();
            if (d === f) {
              d = undefined;
            }
          };
        };
        b[0] = f;
        b[1] = a;
      } else {
        a = b[1];
      }
      let h = a;
      (0, j.useSyncExternalStore)(h, L, L);
      return null;
    }
    function L() {
      return null;
    }
    var M = c("LLCb");
    function N(a) {
      let b;
      let c;
      let d;
      let h;
      let i;
      let k = (0, g.c)(44);
      let {
        nonce: l,
        deferPageRoutes: m,
        deferDirectPage: n
      } = a;
      let o = (0, j.useContext)(e.d);
      let p = (0, M.a)();
      if (n && o?.matches.some(Q)) {
        let a;
        let b;
        let c;
        let d;
        let g;
        if (k[0] === Symbol.for("react.memo_cache_sentinel")) {
          a = [];
          k[0] = a;
        } else {
          a = k[0];
        }
        if (k[1] !== o) {
          b = {
            ...o,
            matches: a
          };
          k[1] = o;
          k[2] = b;
        } else {
          b = k[2];
        }
        if (k[3] !== o.matches) {
          c = JSON.stringify(o.matches.map(P));
          k[3] = o.matches;
          k[4] = c;
        } else {
          c = k[4];
        }
        if (k[5] !== l || k[6] !== c) {
          d = <e.u nonce={l} data-deferred-direct-page-routes={c} />;
          k[5] = l;
          k[6] = c;
          k[7] = d;
        } else {
          d = k[7];
        }
        if (k[8] !== b || k[9] !== d) {
          g = <e.d.Provider value={b}>{d}</e.d.Provider>;
          k[8] = b;
          k[9] = d;
          k[10] = g;
        } else {
          g = k[10];
        }
        return g;
      }
      if (m && o) {
        let _Component;
        let _Component2;
        let c;
        let d;
        let g;
        let h;
        let i;
        if (k[11] !== l || k[12] !== o) {
          let f;
          let [h, ...i] = o.matches;
          _Component2 = e.d.Provider;
          if (k[18] !== h) {
            f = [h];
            k[18] = h;
            k[19] = f;
          } else {
            f = k[19];
          }
          if (k[20] !== o || k[21] !== f) {
            g = {
              ...o,
              matches: f
            };
            k[20] = o;
            k[21] = f;
            k[22] = g;
          } else {
            g = k[22];
          }
          _Component = e.u;
          c = l;
          d = JSON.stringify(i.map(O));
          k[11] = l;
          k[12] = o;
          k[13] = _Component;
          k[14] = _Component2;
          k[15] = c;
          k[16] = d;
          k[17] = g;
        } else {
          _Component = k[13];
          _Component2 = k[14];
          c = k[15];
          d = k[16];
          g = k[17];
        }
        if (k[23] !== _Component || k[24] !== c || k[25] !== d) {
          h = <_Component nonce={c} data-deferred-page-routes={d} />;
          k[23] = _Component;
          k[24] = c;
          k[25] = d;
          k[26] = h;
        } else {
          h = k[26];
        }
        if (k[27] !== _Component2 || k[28] !== g || k[29] !== h) {
          i = <_Component2 value={g}>{h}</_Component2>;
          k[27] = _Component2;
          k[28] = g;
          k[29] = h;
          k[30] = i;
        } else {
          i = k[30];
        }
        return i;
      }
      if (o == null || p == null) {
        let a;
        if (k[31] !== l) {
          a = <e.u nonce={l} />;
          k[31] = l;
          k[32] = a;
        } else {
          a = k[32];
        }
        return a;
      }
      if (k[33] === Symbol.for("react.memo_cache_sentinel")) {
        b = [];
        k[33] = b;
      } else {
        b = k[33];
      }
      if (k[34] !== o) {
        c = {
          ...o,
          matches: b
        };
        k[34] = o;
        k[35] = c;
      } else {
        c = k[35];
      }
      if (k[36] !== p) {
        d = JSON.stringify(p);
        k[36] = p;
        k[37] = d;
      } else {
        d = k[37];
      }
      if (k[38] !== l || k[39] !== d) {
        h = <e.u nonce={l} data-deferred-home-routes={d} />;
        k[38] = l;
        k[39] = d;
        k[40] = h;
      } else {
        h = k[40];
      }
      if (k[41] !== c || k[42] !== h) {
        i = <e.d.Provider value={c}>{h}</e.d.Provider>;
        k[41] = c;
        k[42] = h;
        k[43] = i;
      } else {
        i = k[43];
      }
      return i;
    }
    function O(a) {
      let {
        route: b
      } = a;
      return b.id;
    }
    function P(a) {
      let {
        route: b
      } = a;
      return b.id;
    }
    function Q(a) {
      let {
        route: b
      } = a;
      return b.id === "space-page.route";
    }
    var R = c("eAav");
    let S = `
(() => {
  const envelope = new URLSearchParams(location.hash.slice(1)).get("email_handoff");
  history.replaceState(history.state, "", location.pathname);
  if (envelope && envelope.length <= 6000) {
    window.__emailContinuationEnvelope = envelope;
  }
})();
`;
    var T = c("OCwh");
    var U = c.p + "assets/favicon-48x48.7d42b2e65f.png";
    var V = c.p + "assets/favicon-180x180.9e0103ce69.png";
    var W = c.p + "assets/favicon-dark.cdf009c235.svg";
    var X = c.p + "assets/favicon-light.2e21f504de.svg";
    var Y = c.p + "assets/favicon.6a33781f61.svg";
    var Z = c("tQ31");
    var $ = c.n(Z);
    var _ = c("B2pg");
    var aa = c("t7G8");
    let ab = $()(function (a) {
      return (0, aa.b)({
        light: (0, _.f)((0, _.e)(undefined, "light"), "light", undefined, true, a),
        dark: (0, _.f)((0, _.e)(undefined, "dark"), "dark", undefined, true, a)
      });
    });
    var ac = c("cXss");
    var ad = c("H4Yu");
    let ae = (0, e.mb)(function () {
      let a;
      let b;
      let c;
      let d = (0, g.c)(4);
      let h = (0, e.hb)();
      if (d[0] !== h) {
        a = () => (0, ac.b)(h);
        b = [h];
        d[0] = h;
        d[1] = a;
        d[2] = b;
      } else {
        a = d[1];
        b = d[2];
      }
      (0, j.useLayoutEffect)(a, b);
      if (d[3] === Symbol.for("react.memo_cache_sentinel")) {
        c = <ad.a />;
        d[3] = c;
      } else {
        c = d[3];
      }
      return c;
    });
    let af = [a => {
      let {
        request: b,
        pattern: c
      } = a;
      let f = d?.state;
      let g = d?.window;
      let h = f?.navigation;
      if (f == null || g == null || h?.state !== "loading" || b.method !== "GET" || h.formMethod != null && h.formMethod !== "GET" || (0, e.A)(h.location) === (0, e.A)(f.location)) {
        return;
      }
      let i = new URL((0, e.A)(h.location), g.location.href);
      let j = new URL(b.url);
      let l = i.origin === "https://gov.chatgpt-staging.com";
      if (j.origin !== i.origin || j.pathname !== i.pathname || j.search !== i.search || i.origin !== "https://chatgpt.com" && !l || g.top !== g.self || function (a, b) {
        if (a.pathname !== "/rosalind/application" || a.pathname !== b.pathname || a.hash !== b.hash) {
          return false;
        }
        let c = new URLSearchParams(a.search);
        let d = new URLSearchParams(b.search);
        return c.get("application_type") !== d.get("application_type") && (c.delete("application_type"), d.delete("application_type"), c.toString() === d.toString());
      }(f.location, i)) {
        return;
      }
      let m = (0, k.getClientBootstrap)();
      let {
        dynamic_configs: n
      } = m.statsigPayload;
      let o = n["3298833837"];
      let p = i.pathname.replace(/\/$/, "").replace(/(?:\/_)?\.data$/, "");
      let q = l || m.isFedrampCompliantWorkspace === true;
      if (d?.basename === "/" && c === "codex/cloud/settings/policies" && (q || (0, I.a)("_account_is_fedramp") === "true") || /^\/rosalind\/application(?:\/status)?$/.test(p) || (0, J.b)(i.pathname, o?.value, i.search, q)) {
        if (h.historyAction === e.a.Pop) {
          g.location.replace(i.href);
          return new Promise((a, c) => {
            b.signal.addEventListener("abort", () => c(new DOMException("Navigation aborted", "AbortError")), {
              once: true
            });
          });
        } else {
          return (0, e.O)(i.href);
        }
      }
    }];
    let ag = a => {
      let {
        location: b
      } = a;
      return [{
        title: (0, v.f)(b.pathname) ? u.a : "ChatGPT"
      }];
    };
    function ah(a) {
      let b;
      let c;
      let d;
      let j;
      let l;
      let u;
      let v;
      let w;
      let x;
      let y;
      let G;
      let I;
      let J;
      let K;
      let L;
      let M;
      let O;
      let P;
      let Q;
      let Z;
      let $;
      let _;
      let aa;
      let ac;
      let ad;
      let ae;
      let af;
      let ag;
      let ah;
      let ai;
      let aj;
      let al;
      let am;
      let an;
      let ao;
      let ap;
      let aq;
      let ar;
      let as;
      let at;
      let au;
      let av;
      let aw;
      let ax;
      let ay = (0, g.c)(137);
      let {
        children: az
      } = a;
      let aA = (0, i.y)(R.a).value;
      let {
        pathname: aB
      } = (0, e._)();
      let {
        pageRouteDownloads: aC
      } = aA;
      if (ay[0] !== aA.themeAccountId || ay[1] !== aA.themeUserId || ay[2] !== aB) {
        b = aA.themeUserId != null && aA.themeAccountId != null && /^\/checkout\/(?:openai_llc|openai_ie)\/cs_[A-Za-z0-9_]+\/?$/.test(aB) && (0, C.d)("1883649599")?.value.checkout_loading_perf_enabled === true;
        ay[0] = aA.themeAccountId;
        ay[1] = aA.themeUserId;
        ay[2] = aB;
        ay[3] = b;
      } else {
        b = ay[3];
      }
      let aD = b;
      if (ay[4] !== aB) {
        c = (0, F.b)(aB);
        ay[4] = aB;
        ay[5] = c;
      } else {
        c = ay[5];
      }
      let aE = c;
      let aF = (0, C.d)("72216192")?.value.enable_i18n === true ? (0, r.a)(aA.locale) : undefined;
      let aG = aF == null ? undefined : q.a[`../locales/${aF.locale}.json`];
      if (ay[6] === Symbol.for("react.memo_cache_sentinel")) {
        d = /^\/email\/continue\/?$/;
        ay[6] = d;
      } else {
        d = ay[6];
      }
      if (ay[7] !== aB) {
        j = d.test(aB);
        ay[7] = aB;
        ay[8] = j;
      } else {
        j = ay[8];
      }
      let aH = j;
      if (ay[9] === Symbol.for("react.memo_cache_sentinel")) {
        l = /^\/email\/setup\/?$/;
        ay[9] = l;
      } else {
        l = ay[9];
      }
      if (ay[10] !== aB) {
        u = l.test(aB);
        ay[10] = aB;
        ay[11] = u;
      } else {
        u = ay[11];
      }
      let aI = u;
      let aJ = ["/office/excel", "/office/word", "/office/powerpoint"].includes(aB);
      let aK = "origin";
      if (aH || aI || aE) {
        aK = "no-referrer";
      } else if (aJ) {
        aK = "same-origin";
      }
      let aL = (0, E.a)();
      let aM = (0, o.a)("(prefers-color-scheme: dark)");
      let aN = Y;
      if (aL) {
        aN = aM ? W : X;
      }
      let aO = aA.themeClassName ?? "chatgpt-theme";
      let aP = aA.locale;
      if (ay[12] !== aA.locale) {
        v = (0, p.a)(aA.locale);
        ay[12] = aA.locale;
        ay[13] = v;
      } else {
        v = ay[13];
      }
      let aQ = aA.pageStartupArm;
      let aR = aA.slidesSsrArm;
      let aS = aA.appearanceTheme === "dark" ? "dark" : "light";
      let aT = aA.themePreset ?? "codex";
      let aU = aA.appearanceTheme;
      let aV = aA.themeAccountId;
      let aW = aA.themeUserId;
      let aX = aA.isIos;
      let aY = aA.release;
      let aZ = aA.clientRevision;
      if (ay[14] === Symbol.for("react.memo_cache_sentinel")) {
        w = (0, m.a)() || undefined;
        x = (0, s.a)();
        ay[14] = w;
        ay[15] = x;
      } else {
        w = ay[14];
        x = ay[15];
      }
      let a$ = aA.jsProfilingEnabled || undefined;
      let a_ = aA.preservePagePreview || undefined;
      if (ay[16] !== aK) {
        y = <meta name="referrer" content={aK} />;
        ay[16] = aK;
        ay[17] = y;
      } else {
        y = ay[17];
      }
      if (ay[18] !== aA.scriptNonce || ay[19] !== aH) {
        G = aH ? <script nonce={aA.scriptNonce} dangerouslySetInnerHTML={{
          __html: S
        }} /> : null;
        ay[18] = aA.scriptNonce;
        ay[19] = aH;
        ay[20] = G;
      } else {
        G = ay[20];
      }
      if (ay[21] !== aA.scriptNonce || ay[22] !== aI) {
        I = aI ? <script nonce={aA.scriptNonce} dangerouslySetInnerHTML={{
          __html: T.a
        }} /> : null;
        ay[21] = aA.scriptNonce;
        ay[22] = aI;
        ay[23] = I;
      } else {
        I = ay[23];
      }
      if (ay[24] !== aA.scriptNonce || ay[25] !== aE) {
        J = aE ? <script nonce={aA.scriptNonce} dangerouslySetInnerHTML={{
          __html: F.a
        }} /> : null;
        ay[24] = aA.scriptNonce;
        ay[25] = aE;
        ay[26] = J;
      } else {
        J = ay[26];
      }
      if (ay[27] !== aA.scriptNonce) {
        K = <meta property="csp-nonce" nonce={aA.scriptNonce} />;
        ay[27] = aA.scriptNonce;
        ay[28] = K;
      } else {
        K = ay[28];
      }
      if (ay[29] === Symbol.for("react.memo_cache_sentinel")) {
        L = <meta charSet="UTF-8" />;
        ay[29] = L;
      } else {
        L = ay[29];
      }
      if (ay[30] !== aA.scriptNonce || ay[31] !== aA.themeAccountId) {
        M = aA.themeAccountId != null && !(0, k.getClientBootstrap)().isBrowserSideChat && <script nonce={aA.scriptNonce} suppressHydrationWarning={true}>{z.d}</script>;
        ay[30] = aA.scriptNonce;
        ay[31] = aA.themeAccountId;
        ay[32] = M;
      } else {
        M = ay[32];
      }
      if (ay[33] !== aA.scriptNonce || ay[34] !== aA.streamPageRoutes || ay[35] !== aC) {
        O = aC && <script nonce={aA.scriptNonce} data-page-route-downloads={aC} data-page-streamed-downloads={aA.streamPageRoutes || undefined} dangerouslySetInnerHTML={{
          __html: "// Classic head script. Start before the shell or client bootstrap has to parse.\n(() => {\n  const script = document.currentScript;\n  if (!(script instanceof HTMLScriptElement)) {\n    return;\n  }\n\n  window.__codexPageRouteDownloads = new Promise((resolve) => {\n    const streamed = script.hasAttribute(\"data-page-streamed-downloads\");\n    let released = false;\n    let framePending = false;\n    /** @type {MutationObserver | undefined} */\n    let observer;\n    /** @type {number | undefined} */\n    let timer;\n\n    /** @param {Window[\"__codexPageRouteRelease\"]} [reason] */\n    function release(reason = \"fallback\") {\n      if (released) {\n        return;\n      }\n      released = true;\n      resolve();\n      window.clearTimeout(timer);\n      observer?.disconnect();\n      if (streamed) {\n        delete window.__codexReleaseCachedRoutes;\n        window.__codexPageRouteRelease = reason;\n        performance.mark?.(\"page.startup.routes_released\");\n      }\n      // Hints start the downloads even while the browser entry is still loading.\n      // The entry imports from the original router manifest if hints fail.\n      for (const href of JSON.parse(\n        script.dataset.pageRouteDownloads ?? \"[]\",\n      )) {\n        const link = document.createElement(\"link\");\n        link.rel = \"modulepreload\";\n        link.nonce = script.nonce;\n        link.href = href;\n        document.head.append(link);\n      }\n    }\n\n    /** @param {Element} preview */\n    function afterReveal(preview) {\n      // React streams into a hidden container before executing its reveal.\n      if (preview.closest(\"[hidden]\") || framePending) {\n        return;\n      }\n      if (document.hidden || !window.requestAnimationFrame) {\n        release(\"preview\");\n        return;\n      }\n      framePending = true;\n      // Resume in a task after rAF. Its callbacks run before paint.\n      window.requestAnimationFrame(() =>\n        window.setTimeout(() => release(\"preview\"), 0),\n      );\n    }\n\n    function check() {\n      const preview = document.querySelector(\"[data-page-ssr-snapshot]\");\n      if (streamed && preview && !preview.hasAttribute(\"data-page-ssr-slide\")) {\n        afterReveal(preview);\n        return;\n      }\n      // The original schedule releases on hidden markup. A missing boundary\n      // or an explicit empty result releases either schedule immediately.\n      if (\n        preview ||\n        document.querySelector('script[data-page-ssr-stage=\"empty\"]') ||\n        (document.getElementById(\"client-bootstrap\") &&\n          !document.querySelector('script[data-page-ssr-stage=\"start\"]'))\n      ) {\n        release();\n      }\n    }\n\n    try {\n      if (streamed) {\n        window.__codexReleaseCachedRoutes = () => release(\"warm\");\n      }\n      // Start the bound at the first head bytes, without blocking headers or\n      // depending on the browser entry, grant or a successful React reveal.\n      timer = window.setTimeout(\n        () => release(\"deadline\"),\n        streamed ? 700 : 250,\n      );\n      observer = new MutationObserver(check);\n      observer.observe(document.documentElement, {\n        childList: true,\n        subtree: true,\n      });\n      check();\n    } catch {\n      release();\n    }\n  });\n})();\n"
        }} />;
        ay[33] = aA.scriptNonce;
        ay[34] = aA.streamPageRoutes;
        ay[35] = aC;
        ay[36] = O;
      } else {
        O = ay[36];
      }
      let a0 = `width=device-width, initial-scale=1${aA.isIos ? ", maximum-scale=1" : ""}, viewport-fit=cover, interactive-widget=resizes-content`;
      if (ay[37] !== a0) {
        P = <meta name="viewport" content={a0} />;
        ay[37] = a0;
        ay[38] = P;
      } else {
        P = ay[38];
      }
      if (ay[39] === Symbol.for("react.memo_cache_sentinel")) {
        Q = <e.j />;
        ay[39] = Q;
      } else {
        Q = ay[39];
      }
      if (ay[40] !== aA.cspOriginConstrainedScriptNonce || ay[41] !== aD) {
        Z = aD ? <link rel="preload" as="script" href={n.a} nonce={(0, k.getClientBootstrap)({
          optional: true
        })?.cspOriginConstrainedScriptNonce} /> : null;
        ay[40] = aA.cspOriginConstrainedScriptNonce;
        ay[41] = aD;
        ay[42] = Z;
      } else {
        Z = ay[42];
      }
      if (ay[43] !== aG) {
        $ = aG == null ? null : <link rel="preload" as="fetch" href={aG} crossOrigin="anonymous" fetchPriority="low" />;
        ay[43] = aG;
        ay[44] = $;
      } else {
        $ = ay[44];
      }
      if (ay[45] === Symbol.for("react.memo_cache_sentinel")) {
        _ = <style>@layer properties, theme, base, components, utilities;</style>;
        ay[45] = _;
      } else {
        _ = ay[45];
      }
      if (ay[46] !== aA.scriptNonce) {
        aa = <e.h nonce={aA.scriptNonce} />;
        ay[46] = aA.scriptNonce;
        ay[47] = aa;
      } else {
        aa = ay[47];
      }
      if (ay[48] !== aA.appThemesCss) {
        ac = aA.appThemesCss ?? ab((0, C.c)("3085093835")?.value === true);
        ay[48] = aA.appThemesCss;
        ay[49] = ac;
      } else {
        ac = ay[49];
      }
      if (ay[50] !== ac) {
        ad = <style data-codex-app-themes="">{ac}</style>;
        ay[50] = ac;
        ay[51] = ad;
      } else {
        ad = ay[51];
      }
      if (ay[52] !== aA.scriptNonce) {
        ae = <script nonce={aA.scriptNonce} suppressHydrationWarning={true}>{H}</script>;
        ay[52] = aA.scriptNonce;
        ay[53] = ae;
      } else {
        ae = ay[53];
      }
      let a1 = aN;
      if (ay[54] !== a1) {
        af = <link rel="icon" href={a1} type="image/svg+xml" />;
        ay[54] = a1;
        ay[55] = af;
      } else {
        af = ay[55];
      }
      if (ay[56] !== null) {
        ag = <f.Fragment><link rel="icon" href={U} type="image/png" sizes="48x48" /><link rel="apple-touch-icon" href={V} sizes="180x180" /></f.Fragment>;
        ay[56] = null;
        ay[57] = ag;
      } else {
        ag = ay[57];
      }
      if (ay[58] !== y || ay[59] !== G || ay[60] !== I || ay[61] !== J || ay[62] !== K || ay[63] !== M || ay[64] !== O || ay[65] !== P || ay[66] !== Z || ay[67] !== $ || ay[68] !== aa || ay[69] !== ad || ay[70] !== ae || ay[71] !== af || ay[72] !== ag) {
        ah = <head>{y}{G}{I}{J}{K}{L}{M}{O}{P}{Q}{Z}{$}{_}{aa}{ad}{ae}{af}{ag}</head>;
        ay[58] = y;
        ay[59] = G;
        ay[60] = I;
        ay[61] = J;
        ay[62] = K;
        ay[63] = M;
        ay[64] = O;
        ay[65] = P;
        ay[66] = Z;
        ay[67] = $;
        ay[68] = aa;
        ay[69] = ad;
        ay[70] = ae;
        ay[71] = af;
        ay[72] = ag;
        ay[73] = ah;
      } else {
        ah = ay[73];
      }
      if (ay[74] === Symbol.for("react.memo_cache_sentinel")) {
        ai = (0, k.getClientBootstrap)().isBrowserSideChat || undefined;
        ay[74] = ai;
      } else {
        ai = ay[74];
      }
      let a2 = aA.mobileWebHandoffEnabled ?? undefined;
      if (ay[75] !== aA.mobileWebHandoffEnabled) {
        aj = aA.mobileWebHandoffEnabled ? (0, k.getClientBootstrap)().auth.provider : undefined;
        ay[75] = aA.mobileWebHandoffEnabled;
        ay[76] = aj;
      } else {
        aj = ay[76];
      }
      if (ay[77] === Symbol.for("react.memo_cache_sentinel")) {
        al = <span data-radix-focus-start="" style={{
          display: "contents"
        }} />;
        ay[77] = al;
      } else {
        al = ay[77];
      }
      if (ay[78] !== aA.scriptNonce || ay[79] !== aB) {
        am = aB.startsWith("/space/") ? <script nonce={aA.scriptNonce} dangerouslySetInnerHTML={{
          __html: t
        }} /> : null;
        ay[78] = aA.scriptNonce;
        ay[79] = aB;
        ay[80] = am;
      } else {
        am = ay[80];
      }
      if (ay[81] === Symbol.for("react.memo_cache_sentinel")) {
        an = {
          __html: h.a
        };
        ay[81] = an;
      } else {
        an = ay[81];
      }
      if (ay[82] !== aA.scriptNonce) {
        ao = <script nonce={aA.scriptNonce} dangerouslySetInnerHTML={an} />;
        ay[82] = aA.scriptNonce;
        ay[83] = ao;
      } else {
        ao = ay[83];
      }
      if (ay[84] !== aA.scriptNonce || ay[85] !== aB) {
        ap = aB === "/invite" || aB === "/invite/" ? <script nonce={aA.scriptNonce} dangerouslySetInnerHTML={{
          __html: B.a
        }} /> : null;
        ay[84] = aA.scriptNonce;
        ay[85] = aB;
        ay[86] = ap;
      } else {
        ap = ay[86];
      }
      if (ay[87] !== aA.mobileWebHandoffEnabled || ay[88] !== aA.scriptNonce) {
        aq = aA.mobileWebHandoffEnabled == null ? null : <script nonce={aA.scriptNonce} dangerouslySetInnerHTML={{
          __html: A.a
        }} />;
        ay[87] = aA.mobileWebHandoffEnabled;
        ay[88] = aA.scriptNonce;
        ay[89] = aq;
      } else {
        aq = ay[89];
      }
      if (ay[90] !== az) {
        ar = <div id="root">{az}</div>;
        ay[90] = az;
        ay[91] = ar;
      } else {
        ar = ay[91];
      }
      if (ay[92] !== aA.scriptNonce || ay[93] !== ar) {
        as = <D.a value={aA.scriptNonce}>{ar}</D.a>;
        ay[92] = aA.scriptNonce;
        ay[93] = ar;
        ay[94] = as;
      } else {
        as = ay[94];
      }
      if (ay[95] !== aA.clientBootstrapJson) {
        at = {
          __html: aA.clientBootstrapJson
        };
        ay[95] = aA.clientBootstrapJson;
        ay[96] = at;
      } else {
        at = ay[96];
      }
      if (ay[97] !== aA.scriptNonce || ay[98] !== at) {
        au = <script id="client-bootstrap" nonce={aA.scriptNonce} type="application/json" dangerouslySetInnerHTML={at} />;
        ay[97] = aA.scriptNonce;
        ay[98] = at;
        ay[99] = au;
      } else {
        au = ay[99];
      }
      let a3 = aC != null;
      if (ay[100] !== aA.deferDirectPage || ay[101] !== aA.scriptNonce || ay[102] !== a3) {
        av = <N nonce={aA.scriptNonce} deferDirectPage={aA.deferDirectPage} deferPageRoutes={a3} />;
        ay[100] = aA.deferDirectPage;
        ay[101] = aA.scriptNonce;
        ay[102] = a3;
        ay[103] = av;
      } else {
        av = ay[103];
      }
      if (ay[104] !== a2 || ay[105] !== aj || ay[106] !== am || ay[107] !== ao || ay[108] !== ap || ay[109] !== aq || ay[110] !== as || ay[111] !== au || ay[112] !== av) {
        aw = <body ref={ak} data-browser-side-chat={ai} data-mobile-web-handoff-enabled={a2} data-mobile-web-handoff-provider={aj}>{al}{am}{ao}{ap}{aq}{as}{au}{av}</body>;
        ay[104] = a2;
        ay[105] = aj;
        ay[106] = am;
        ay[107] = ao;
        ay[108] = ap;
        ay[109] = aq;
        ay[110] = as;
        ay[111] = au;
        ay[112] = av;
        ay[113] = aw;
      } else {
        aw = ay[113];
      }
      if (ay[114] !== aA.appearanceTheme || ay[115] !== aA.basename || ay[116] !== aA.clientRevision || ay[117] !== aA.codexBackendApiUrl || ay[118] !== aA.deployment || ay[119] !== aA.isIos || ay[120] !== aA.locale || ay[121] !== aA.pageLoadId || ay[122] !== aA.pageStartupArm || ay[123] !== aA.release || ay[124] !== aA.slidesSsrArm || ay[125] !== aA.themeAccountId || ay[126] !== aA.themeUserId || ay[127] !== aA.webDeployment || ay[128] !== aS || ay[129] !== aT || ay[130] !== a$ || ay[131] !== a_ || ay[132] !== ah || ay[133] !== aw || ay[134] !== aO || ay[135] !== v) {
        ax = <html className={aO} lang={aP} dir={v} data-page-startup={aQ} data-slides-ssr-arm={aR} data-theme={aS} data-appearance-preset={aT} data-appearance-mode={aU} data-theme-account-id={aV} data-theme-user-id={aW} data-ios={aX} data-build={aY} data-client-build-revision={aZ} data-icon-sprite-url={w} data-codex-cli-version={x} data-router-basename={aA.basename} data-deployment={aA.deployment} data-web-deployment={aA.webDeployment} data-codex-backend-api-url={aA.codexBackendApiUrl} data-page-load-id={aA.pageLoadId} data-jsp={a$} data-page-ssr-preserve-preview={a_} data-codex-window-type="browser" data-window-type="browser" data-codex-pricing-overlay-ready="1" suppressHydrationWarning={true}>{ah}{aw}</html>;
        ay[114] = aA.appearanceTheme;
        ay[115] = aA.basename;
        ay[116] = aA.clientRevision;
        ay[117] = aA.codexBackendApiUrl;
        ay[118] = aA.deployment;
        ay[119] = aA.isIos;
        ay[120] = aA.locale;
        ay[121] = aA.pageLoadId;
        ay[122] = aA.pageStartupArm;
        ay[123] = aA.release;
        ay[124] = aA.slidesSsrArm;
        ay[125] = aA.themeAccountId;
        ay[126] = aA.themeUserId;
        ay[127] = aA.webDeployment;
        ay[128] = aS;
        ay[129] = aT;
        ay[130] = a$;
        ay[131] = a_;
        ay[132] = ah;
        ay[133] = aw;
        ay[134] = aO;
        ay[135] = v;
        ay[136] = ax;
      } else {
        ax = ay[136];
      }
      return ax;
    }
    var ai = (0, e.lb)(function () {
      let a;
      let b;
      let c;
      let d;
      let h;
      let i;
      let k;
      let m = (0, g.c)(13);
      let {
        key: n
      } = (0, e._)();
      let o = (0, e.ab)();
      if (m[0] !== o) {
        a = o.some(aj);
        m[0] = o;
        m[1] = a;
      } else {
        a = m[1];
      }
      let p = a;
      let q = (0, j.useContext)(l.b);
      let r = (0, j.useContext)(e.c)?.router;
      if (m[2] !== r) {
        b = () => r && (0, x.d)(r, undefined, true);
        c = [r];
        m[2] = r;
        m[3] = b;
        m[4] = c;
      } else {
        b = m[3];
        c = m[4];
      }
      (0, j.useLayoutEffect)(b, c);
      if (m[5] !== q) {
        d = () => {
          q?.getInput();
        };
        m[5] = q;
        m[6] = d;
      } else {
        d = m[6];
      }
      if (m[7] !== q || m[8] !== n) {
        h = [q, n];
        m[7] = q;
        m[8] = n;
        m[9] = h;
      } else {
        h = m[9];
      }
      (0, j.useLayoutEffect)(d, h);
      if (m[10] === Symbol.for("react.memo_cache_sentinel")) {
        i = <K />;
        m[10] = i;
      } else {
        i = m[10];
      }
      if (m[11] !== p) {
        k = <y.b value={true}>{i}{p ? <e.n /> : <w.i><e.n /></w.i>}</y.b>;
        m[11] = p;
        m[12] = k;
      } else {
        k = m[12];
      }
      return k;
    });
    function aj(a) {
      let {
        handle: b
      } = a;
      return typeof b == "object" && b != null && "providesRouteInteraction" in b && b.providesRouteInteraction === true;
    }
    function ak(a) {
      if (a == null) {
        return;
      }
      let b = window.visualViewport;
      let c = () => {
        a.toggleAttribute("data-contain-pane-overscroll", (b?.scale ?? 1) <= 1);
      };
      c();
      b?.addEventListener("resize", c);
      return () => b?.removeEventListener("resize", c);
    }
  },
  bvFy: function () {},
  ZRER: function (a, b) {
    b.a = {
      ghostSecondaryPillBackground: "mV3Y7oR5",
      accent: "uZ0SiiuW",
      conversationAccent: "UvCyDGDc",
      accentSubtle: "jm2vVC2d",
      limitedOutline: "_z1HTx9C",
      surfaceTint: "pscqPof_"
    };
  },
  MdCq: function (a, b, c) {
    var d = c("eeDu");
    var e = {
      childContextTypes: true,
      contextType: true,
      contextTypes: true,
      defaultProps: true,
      displayName: true,
      getDefaultProps: true,
      getDerivedStateFromError: true,
      getDerivedStateFromProps: true,
      mixins: true,
      propTypes: true,
      type: true
    };
    var f = {
      name: true,
      length: true,
      prototype: true,
      caller: true,
      callee: true,
      arguments: true,
      arity: true
    };
    var g = {
      $$typeof: true,
      compare: true,
      defaultProps: true,
      displayName: true,
      propTypes: true,
      type: true
    };
    var h = {};
    function i(a) {
      if (d.isMemo(a)) {
        return g;
      } else {
        return h[a.$$typeof] || e;
      }
    }
    h[d.ForwardRef] = {
      $$typeof: true,
      render: true,
      defaultProps: true,
      displayName: true,
      propTypes: true
    };
    h[d.Memo] = g;
    var j = Object.defineProperty;
    var k = Object.getOwnPropertyNames;
    var l = Object.getOwnPropertySymbols;
    var m = Object.getOwnPropertyDescriptor;
    var n = Object.getPrototypeOf;
    var o = Object.prototype;
    a.exports = function a(b, c, d) {
      if (typeof c != "string") {
        if (o) {
          var e = n(c);
          if (e && e !== o) {
            a(b, e, d);
          }
        }
        var g = k(c);
        if (l) {
          g = g.concat(l(c));
        }
        var h = i(b);
        var p = i(c);
        for (var q = 0; q < g.length; ++q) {
          var r = g[q];
          if (!f[r] && (!d || !d[r]) && (!p || !p[r]) && (!h || !h[r])) {
            var s = m(c, r);
            try {
              j(b, r, s);
            } catch (a) {}
          }
        }
      }
      return b;
    };
  },
  H5Qk: function (a, b, c) {
    c.d(b, {
      a: () => p,
      b: () => s,
      c: () => r,
      d: () => q,
      e: () => o,
      f: () => n
    });
    var d;
    var e;
    var f;
    var g;
    var h = c("SRbQ");
    var i = c("AApV");
    var j = c("VsZQ");
    (d = f ||= {}).formatDate = "FormattedDate";
    d.formatTime = "FormattedTime";
    d.formatNumber = "FormattedNumber";
    d.formatList = "FormattedList";
    d.formatDisplayName = "FormattedDisplayName";
    (e = g ||= {}).formatDate = "FormattedDateParts";
    e.formatTime = "FormattedTimeParts";
    e.formatNumber = "FormattedNumberParts";
    e.formatList = "FormattedListParts";
    function k(a) {
      var b = (0, j.a)();
      var c = a.value;
      var d = a.children;
      var e = (0, h.e)(a, ["value", "children"]);
      return d(b.formatNumberToParts(c, e));
    }
    function l(a) {
      function b(b) {
        var c = (0, j.a)();
        var d = b.value;
        var e = b.children;
        var f = (0, h.e)(b, ["value", "children"]);
        var g = typeof d == "string" ? new Date(d || 0) : d;
        return e(a === "formatDate" ? c.formatDateToParts(g, f) : c.formatTimeToParts(g, f));
      }
      b.displayName = g[a];
      return b;
    }
    function m(a) {
      function b(b) {
        var c = (0, j.a)();
        var d = b.value;
        var e = b.children;
        var f = (0, h.e)(b, ["value", "children"]);
        var g = c[a](d, f);
        if (typeof e == "function") {
          return e(g);
        }
        var k = c.textComponent || i.Fragment;
        return i.createElement(k, null, g);
      }
      b.displayName = f[a];
      return b;
    }
    function n(a) {
      return a;
    }
    function o(a) {
      return a;
    }
    k.displayName = "FormattedNumberParts";
    k.displayName = "FormattedNumberParts";
    var p = m("formatDate");
    var q = m("formatTime");
    var r = m("formatNumber");
    var s = m("formatList");
    m("formatDisplayName");
    l("formatDate");
    l("formatTime");
  },
  ZHbY: function (a, b, c) {
    c("MdCq");
    var d = c("AApV");
    var e = typeof window === "undefined" || window.__REACT_INTL_BYPASS_GLOBAL_CONTEXT__ ? d.createContext(null) : window.__REACT_INTL_CONTEXT__ ||= d.createContext(null);
    e.Consumer;
    var f = e.Provider;
    c.d(b, {}, {
      a: e,
      b: f
    });
  },
  Uokk: function (a, b, c) {
    var d = c("SRbQ");
    var e = c("AApV");
    var f = c("v2ts");
    var g = c("VsZQ");
    function h(a) {
      var b = (0, g.a)();
      var c = b.formatMessage;
      var d = b.textComponent;
      var f = d === undefined ? e.Fragment : d;
      var h = a.id;
      var i = a.description;
      var j = a.defaultMessage;
      var k = a.values;
      var l = a.children;
      var m = a.tagName;
      var n = m === undefined ? f : m;
      var o = c({
        id: h,
        description: i,
        defaultMessage: j
      }, k, {
        ignoreTag: a.ignoreTag
      });
      if (typeof l == "function") {
        return l(Array.isArray(o) ? o : [o]);
      } else if (n) {
        return e.createElement(n, null, o);
      } else {
        return e.createElement(e.Fragment, null, o);
      }
    }
    h.displayName = "FormattedMessage";
    var i = e.memo(h, function (a, b) {
      var c = a.values;
      var e = (0, d.e)(a, ["values"]);
      var g = b.values;
      var h = (0, d.e)(b, ["values"]);
      return (0, f.e)(g, c) && (0, f.e)(e, h);
    });
    i.displayName = "MemoizedFormattedMessage";
    b.a = i;
  },
  VXJF: function (a, b, c) {
    var d = c("SRbQ");
    var e = c("lzVd");
    var f = c("AApV");
    var g = c("v2ts");
    var h = c("imHq");
    var i = c("ZHbY");
    function j(a) {
      return {
        locale: a.locale,
        timeZone: a.timeZone,
        fallbackOnEmptyString: a.fallbackOnEmptyString,
        formats: a.formats,
        textComponent: a.textComponent,
        messages: a.messages,
        defaultLocale: a.defaultLocale,
        defaultFormats: a.defaultFormats,
        onError: a.onError,
        onWarn: a.onWarn,
        wrapRichTextChunksInFragment: a.wrapRichTextChunksInFragment,
        defaultRichTextElements: a.defaultRichTextElements
      };
    }
    b.a = function (a) {
      function b() {
        var b = a !== null && a.apply(this, arguments) || this;
        b.cache = (0, e.c)();
        b.state = {
          cache: b.cache,
          intl: (0, h.a)(j(b.props), b.cache),
          prevConfig: j(b.props)
        };
        return b;
      }
      (0, d.c)(b, a);
      b.getDerivedStateFromProps = function (a, b) {
        var c = b.prevConfig;
        var d = b.cache;
        var e = j(a);
        if ((0, g.e)(c, e)) {
          return null;
        } else {
          return {
            intl: (0, h.a)(e, d),
            prevConfig: e
          };
        }
      };
      b.prototype.render = function () {
        (0, g.d)(this.state.intl);
        return f.createElement(i.b, {
          value: this.state.intl
        }, this.props.children);
      };
      b.displayName = "IntlProvider";
      b.defaultProps = g.a;
      return b;
    }(f.PureComponent);
  },
  VsZQ: function (a, b, c) {
    var d = c("AApV");
    var e = c("v2ts");
    var f = c("ZHbY");
    c.d(b, {}, {
      a: function () {
        var a = d.useContext(f.a);
        (0, e.d)(a);
        return a;
      }
    });
  },
  vilO: function (a, b) {
    var c = typeof Symbol == "function" && Symbol.for;
    var d = c ? Symbol.for("react.element") : 60103;
    var e = c ? Symbol.for("react.portal") : 60106;
    var f = c ? Symbol.for("react.fragment") : 60107;
    var g = c ? Symbol.for("react.strict_mode") : 60108;
    var h = c ? Symbol.for("react.profiler") : 60114;
    var i = c ? Symbol.for("react.provider") : 60109;
    var j = c ? Symbol.for("react.context") : 60110;
    var k = c ? Symbol.for("react.async_mode") : 60111;
    var l = c ? Symbol.for("react.concurrent_mode") : 60111;
    var m = c ? Symbol.for("react.forward_ref") : 60112;
    var n = c ? Symbol.for("react.suspense") : 60113;
    var o = c ? Symbol.for("react.suspense_list") : 60120;
    var p = c ? Symbol.for("react.memo") : 60115;
    var q = c ? Symbol.for("react.lazy") : 60116;
    var r = c ? Symbol.for("react.block") : 60121;
    var s = c ? Symbol.for("react.fundamental") : 60117;
    var t = c ? Symbol.for("react.responder") : 60118;
    var u = c ? Symbol.for("react.scope") : 60119;
    function v(a) {
      if (typeof a == "object" && a !== null) {
        var b = a.$$typeof;
        switch (b) {
          case d:
            switch (a = a.type) {
              case k:
              case l:
              case f:
              case h:
              case g:
              case n:
                return a;
              default:
                switch (a = a && a.$$typeof) {
                  case j:
                  case m:
                  case q:
                  case p:
                  case i:
                    return a;
                  default:
                    return b;
                }
            }
          case e:
            return b;
        }
      }
    }
    function w(a) {
      return v(a) === l;
    }
    b.AsyncMode = k;
    b.ConcurrentMode = l;
    b.ContextConsumer = j;
    b.ContextProvider = i;
    b.Element = d;
    b.ForwardRef = m;
    b.Fragment = f;
    b.Lazy = q;
    b.Memo = p;
    b.Portal = e;
    b.Profiler = h;
    b.StrictMode = g;
    b.Suspense = n;
    b.isAsyncMode = function (a) {
      return w(a) || v(a) === k;
    };
    b.isConcurrentMode = w;
    b.isContextConsumer = function (a) {
      return v(a) === j;
    };
    b.isContextProvider = function (a) {
      return v(a) === i;
    };
    b.isElement = function (a) {
      return typeof a == "object" && a !== null && a.$$typeof === d;
    };
    b.isForwardRef = function (a) {
      return v(a) === m;
    };
    b.isFragment = function (a) {
      return v(a) === f;
    };
    b.isLazy = function (a) {
      return v(a) === q;
    };
    b.isMemo = function (a) {
      return v(a) === p;
    };
    b.isPortal = function (a) {
      return v(a) === e;
    };
    b.isProfiler = function (a) {
      return v(a) === h;
    };
    b.isStrictMode = function (a) {
      return v(a) === g;
    };
    b.isSuspense = function (a) {
      return v(a) === n;
    };
    b.isValidElementType = function (a) {
      return typeof a == "string" || typeof a == "function" || a === f || a === l || a === h || a === g || a === n || a === o || typeof a == "object" && a !== null && (a.$$typeof === q || a.$$typeof === p || a.$$typeof === i || a.$$typeof === j || a.$$typeof === m || a.$$typeof === s || a.$$typeof === t || a.$$typeof === u || a.$$typeof === r);
    };
    b.typeOf = v;
  },
  eeDu: function (a, b, c) {
    a.exports = c("vilO");
  },
  F2qa: function (a, b, c) {
    a.exports = c.p + "assets/fallen-pet.6711e7a4c7.avif";
  },
  g8S4: function (a, b, c) {
    var d = c("alUj");
    c("AApV");
    b.a = a => <svg width={24} height={24} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...a}><path opacity={0.3} d="M18 12C18 8.68629 15.3137 6 12 6C8.68629 6 6 8.68629 6 12C6 15.3137 8.68629 18 12 18C15.3137 18 18 15.3137 18 12ZM20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12C4 7.58172 7.58172 4 12 4C16.4183 4 20 7.58172 20 12Z" fill="currentColor" /><path d="M12 4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12H6C6 15.3137 8.68629 18 12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6V4Z" fill="currentColor" /></svg>;
  },
  v8gE: function (a, b, c) {
    var d = c("alUj");
    var e = c("niyd");
    var f = c("AApV");
    let g = (0, f.createContext)(null);
    let h = typeof window === "undefined" ? f.useEffect : f.useLayoutEffect;
    function i() {
      return (0, f.useContext)(g);
    }
    function _Component3(a) {
      (function (a) {
        let b;
        let c;
        let d;
        let g;
        let j;
        let k;
        let l = (0, e.c)(13);
        let {
          active: m,
          name: n,
          description: o,
          startTime: p,
          metadata: q
        } = a;
        let r = m === undefined || m;
        let s = i();
        let t = (0, f.useRef)(q);
        let u = (0, f.useRef)(null);
        if (l[0] !== q) {
          b = () => {
            t.current = q;
          };
          c = [q];
          l[0] = q;
          l[1] = b;
          l[2] = c;
        } else {
          b = l[1];
          c = l[2];
        }
        h(b, c);
        if (l[3] !== r || l[4] !== o || l[5] !== n || l[6] !== s || l[7] !== p) {
          d = () => {
            if (!r || !s?.interactionId || !s.tracer.isActive(s.interactionId)) {
              return;
            }
            let {
              tracer: a,
              interactionId: b,
              sectionPath: c
            } = s;
            let d = a.addHold(b, {
              name: n,
              description: o,
              startTime: p,
              metadata: t.current,
              sectionPath: c
            });
            u.current = {
              tracer: a,
              interactionId: b,
              holdId: d
            };
            return () => {
              u.current = null;
              a.releaseHold(b, d);
            };
          };
          g = [s, r, n, o, p];
          l[3] = r;
          l[4] = o;
          l[5] = n;
          l[6] = s;
          l[7] = p;
          l[8] = d;
          l[9] = g;
        } else {
          d = l[8];
          g = l[9];
        }
        h(d, g);
        if (l[10] !== q) {
          j = () => {
            let a = u.current;
            if (a && q && a.tracer.isActive(a.interactionId)) {
              a.tracer.addMetadata(a, q);
            }
          };
          k = [q];
          l[10] = q;
          l[11] = j;
          l[12] = k;
        } else {
          j = l[11];
          k = l[12];
        }
        h(j, k);
      })(a);
      return null;
    }
    c.d(b, {}, {
      a: function (a) {
        let b;
        let c;
        let f = (0, e.c)(6);
        let {
          name: h,
          children: j
        } = a;
        let k = i();
        if (f[0] !== h || f[1] !== k) {
          b = k ? {
            ...k,
            sectionPath: [...k.sectionPath, h]
          } : null;
          f[0] = h;
          f[1] = k;
          f[2] = b;
        } else {
          b = f[2];
        }
        let l = b;
        if (f[3] !== j || f[4] !== l) {
          c = <g.Provider value={l}>{j}</g.Provider>;
          f[3] = j;
          f[4] = l;
          f[5] = c;
        } else {
          c = f[5];
        }
        return c;
      },
      b: _Component3,
      c: function (a) {
        let b;
        let c;
        let d = (0, e.c)(5);
        let {
          name: g,
          active: j
        } = a;
        let k = i();
        let l = (0, f.useRef)(null);
        if (d[0] !== j || d[1] !== g || d[2] !== k) {
          b = () => {
            let a = k?.interactionId;
            if (!a) {
              return;
            }
            if (l.current?.id !== a || l.current.tracer !== k.tracer) {
              l.current = {
                tracer: k.tracer,
                id: a,
                settled: false
              };
            }
            if (!j) {
              l.current.settled = true;
              return;
            }
            if (l.current.settled || !k.tracer.isActive(a)) {
              return;
            }
            let b = k.tracer.addHold(a, {
              name: g,
              sectionPath: k.sectionPath
            });
            return () => {
              k.tracer.releaseHold(a, b);
            };
          };
          c = [k, g, j];
          d[0] = j;
          d[1] = g;
          d[2] = k;
          d[3] = b;
          d[4] = c;
        } else {
          b = d[3];
          c = d[4];
        }
        h(b, c);
        return null;
      },
      d: function (a) {
        let b;
        let c;
        let f = (0, e.c)(10);
        let {
          tracer: h,
          interactionId: j,
          children: k
        } = a;
        let l = i();
        a: {
          let a;
          if (h) {
            let a;
            let c;
            let d = j ?? null;
            if (f[0] === Symbol.for("react.memo_cache_sentinel")) {
              a = [];
              f[0] = a;
            } else {
              a = f[0];
            }
            if (f[1] !== d || f[2] !== h) {
              c = {
                tracer: h,
                interactionId: d,
                sectionPath: a
              };
              f[1] = d;
              f[2] = h;
              f[3] = c;
            } else {
              c = f[3];
            }
            b = c;
            break a;
          }
          if (f[4] !== j || f[5] !== l) {
            a = l && j !== undefined ? {
              ...l,
              interactionId: j,
              sectionPath: []
            } : l;
            f[4] = j;
            f[5] = l;
            f[6] = a;
          } else {
            a = f[6];
          }
          b = a;
        }
        let m = b;
        if (f[7] !== k || f[8] !== m) {
          c = <g.Provider value={m}>{k}</g.Provider>;
          f[7] = k;
          f[8] = m;
          f[9] = c;
        } else {
          c = f[9];
        }
        return c;
      },
      e: function (a) {
        let b;
        let c;
        let g;
        let h = (0, e.c)(9);
        let {
          name: i,
          description: k,
          fallback: l,
          children: m
        } = a;
        if (h[0] !== k || h[1] !== i) {
          b = <_Component3 name={i} description={k} />;
          h[0] = k;
          h[1] = i;
          h[2] = b;
        } else {
          b = h[2];
        }
        if (h[3] !== l || h[4] !== b) {
          c = <d.Fragment>{b}{l}</d.Fragment>;
          h[3] = l;
          h[4] = b;
          h[5] = c;
        } else {
          c = h[5];
        }
        if (h[6] !== m || h[7] !== c) {
          g = <f.Suspense fallback={c}>{m}</f.Suspense>;
          h[6] = m;
          h[7] = c;
          h[8] = g;
        } else {
          g = h[8];
        }
        return g;
      },
      f: i
    });
  },
  qVBf: function (a, b, c) {
    c.d(b, {}, {
      a: {
        dark: {
          accent: "#339cff",
          contrast: 60,
          fonts: {
            code: null,
            ui: null
          },
          ink: "#ffffff",
          opaqueWindows: false,
          semanticColors: {
            diffAdded: "#40c977",
            diffRemoved: "#fa423e",
            skill: "#ad7bf9"
          },
          surface: "#181818"
        },
        light: {
          accent: "#339cff",
          contrast: 45,
          fonts: {
            code: null,
            ui: null
          },
          ink: "#1a1c1f",
          opaqueWindows: false,
          semanticColors: {
            diffAdded: "#00a240",
            diffRemoved: "#ba2623",
            skill: "#924ff7"
          },
          surface: "#ffffff"
        }
      }
    });
  },
  R754: function (a, b, c) {
    var d = c("Z4Nz");
    var e = c("rrMK");
    var f = c("MR1J");
    let g = "#000000";
    let h = "#ffffff";
    function i(a, b, c) {
      return (0, e.b)((0, e.a)((0, e.d)(a), (0, e.d)(b), c));
    }
    function j(a, b) {
      let c = (0, f.b)((0, e.d)(a)) + 0.05;
      let d = (0, f.b)(typeof b == "string" ? (0, e.d)(b) : b) + 0.05;
      return Math.max(c, d) / Math.min(c, d);
    }
    function k(a, b) {
      return Math.abs((0, d.a)((0, e.d)(a), typeof b == "string" ? (0, e.d)(b) : b));
    }
    function l(a) {
      if (k(g, a) > k(h, a)) {
        return g;
      } else {
        return h;
      }
    }
    function m(a, b) {
      if (b && j(b, a) >= 4.5) {
        return b;
      }
      let c = l(a);
      if (j(c, a) >= 4.5) {
        return c;
      } else if (c === g) {
        return h;
      } else {
        return g;
      }
    }
    let n = [0.25, 0.4, 0.55, 0.75, 1];
    let o = [0.5, 0.65, 0.75, 0.9, 1];
    function p(a) {
      return q(a, [a.surface], a.link);
    }
    function q(a, b, c) {
      let {
        accent: d,
        surface: e,
        foreground: f,
        ring: l
      } = a;
      let m = a => Math.min(...b.map(b => j(a, b)));
      let p = a => Math.min(...b.map(b => k(a, b)));
      let q = c?.foreground ?? d;
      let r = n.map(a => i(q, g, a));
      let s = o.map(a => i(q, h, a));
      let t = [q, ...(p(g) > p(h) ? [...r, ...s] : [...s, ...r]), ...(f ? [f] : [])].filter(a => m(a) >= 4.5);
      let u = c && m(c.foreground) >= 4.5 ? c.foreground : t.find(a => p(a) >= 60) ?? t.reduce((a, b) => p(b) > p(a) ? b : a);
      let v = t.slice(t.indexOf(u) + 1).find(a => a !== u) ?? t.find(a => a !== u);
      let w = c?.hover && m(c.hover) >= 4.5 ? c.hover : v ?? u;
      let x = l ?? d;
      return {
        "--color-text-accent": u,
        "--color-text-accent-hover": w,
        "--color-ring-accent": j(x, e) >= 3 ? x : u
      };
    }
    function r(a) {
      let {
        accent: b,
        surface: c
      } = a;
      let d = (a, b) => (0, e.a)((0, e.d)(c), (0, e.d)(a), b);
      let f = a => [c, ...[0.1, 0.17, 0.25].map(b => d(a, b))];
      let i = [b, g].find(a => j(a, c) >= 1.1 && [g, h].some(b => f(a).every(a => j(b, a) >= 4.5))) ?? h;
      let k = q(a, f(i));
      let l = k["--color-text-accent"];
      return {
        ...k,
        "--color-text-accent-soft": l,
        "--color-border-accent-outline": j(c, d(b, 0.45)) >= 3 ? s(b, 45) : l,
        ...t(i),
        ...(a.link && {
          ...p(a),
          ...u(l, k["--color-text-accent-hover"])
        })
      };
    }
    function s(a, b) {
      return `color-mix(in srgb, ${a} ${b}%, transparent)`;
    }
    function t(a) {
      return {
        "--color-background-accent-soft-alpha": s(a, 10),
        "--color-background-accent-soft-alpha-hover": s(a, 17),
        "--color-background-accent-soft-alpha-active": s(a, 25)
      };
    }
    function u(a, b) {
      return {
        "--color-border-accent-outline-hover": a,
        "--color-text-accent-ghost": a,
        "--color-text-accent-ghost-hover": b,
        "--color-text-accent-outline": a,
        "--color-text-accent-outline-hover": b
      };
    }
    let v = {
      ...u("var(--color-text-accent)", "var(--color-text-accent-hover)"),
      "--color-background-accent-ghost-hover": "var(--color-background-accent-soft-alpha-hover)",
      "--color-background-accent-ghost-active": "var(--color-background-accent-soft-alpha-active)",
      "--color-background-accent-outline-hover": "var(--color-background-accent-soft-alpha-hover)",
      "--color-background-accent-outline-active": "var(--color-background-accent-soft-alpha-active)",
      "--color-background-accent-soft-alt": "var(--color-background-accent-soft-alpha)",
      "--color-border-accent-soft-alt": "var(--color-border-accent-outline)",
      "--color-text-accent-soft-alt": "var(--color-text-accent-soft)",
      "--checkbox-checked-background-color": "var(--color-background-accent-solid)",
      "--checkbox-checked-mark-color": "var(--color-text-accent-solid)",
      "--switch-track-color-checked": "var(--color-background-accent-solid)",
      "--switch-thumb-color-checked": "var(--color-text-accent-solid)",
      "--switch-track-color-checked-disabled": "color-mix(in srgb, var(--switch-track-color-checked) 50%, transparent)"
    };
    c.d(b, {}, {
      a: v,
      b: function (a) {
        return {
          "--color-accent": a.accent,
          "--color-text-on-accent": m(a.accent),
          ...function (a, b) {
            let c = b?.background ?? a;
            let d = b ? m(c, b.foreground) : l(a);
            let n = (0, f.b)((0, e.d)(d)) <= (0, f.b)((0, e.d)(c)) ? h : g;
            let o = c;
            for (let a = 1; j(d, o) < 4.5; a++) {
              o = i(c, n, a / 100);
            }
            let p = k(o, n) < 3;
            if (p && j(d, i(o, d, 0.24)) < 4.5) {
              d = m(o);
            }
            let q = p ? d : n;
            let r = i(c, q, 0.12);
            let s = r !== o && j(d, r) >= 4.5 ? c : o;
            let t = i(s, q, 0.12);
            let u = i(s, q, 0.24);
            if (b?.hover && b.hover.toLowerCase() !== o.toLowerCase() && j(d, b.hover) >= 4.5) {
              let a = b.hover.toLowerCase();
              let c = [i(a, q, 0.12), u, i(a, o, 0.5), t].find(b => b !== a && b !== o.toLowerCase() && j(d, b) >= 4.5);
              if (c) {
                t = a;
                u = c;
              }
            }
            return {
              "--color-background-accent-solid": o,
              "--color-background-accent-solid-hover": t,
              "--color-background-accent-solid-active": u,
              "--color-text-accent-solid": d
            };
          }(a.accent, a.solid),
          ...v,
          ...r(a)
        };
      },
      c: p,
      d: r,
      e: function () {
        return {
          "--color-accent": "var(--blue-400)",
          "--color-text-on-accent": "var(--black)",
          "--color-background-accent-solid": "var(--color-background-neutral-solid)",
          "--color-background-accent-solid-hover": "light-dark(var(--gray-700), var(--gray-900))",
          "--color-background-accent-solid-active": "light-dark(var(--gray-600), var(--gray-850))",
          "--color-text-accent-solid": "var(--color-text-neutral-solid)",
          "--color-background-accent-soft-alpha": "var(--color-background-neutral-soft-alpha)",
          "--color-background-accent-soft-alpha-hover": "var(--color-background-secondary-soft-alpha-hover)",
          "--color-background-accent-soft-alpha-active": "var(--color-background-secondary-soft-alpha-active)",
          "--color-background-accent-soft-alt": "var(--alpha-05)",
          "--color-border-accent-soft-alt": "var(--alpha-06)",
          "--color-text-accent-soft": "var(--color-text-emphasis)",
          "--color-text-accent-soft-alt": "var(--color-text-emphasis)",
          "--color-background-accent-outline-hover": "var(--color-background-secondary-outline-hover)",
          "--color-background-accent-outline-active": "var(--color-background-secondary-outline-active)",
          "--color-border-accent-outline": "var(--color-border-secondary-outline)",
          "--color-border-accent-outline-hover": "var(--color-border-secondary-outline-hover)",
          "--color-text-accent-outline": "var(--color-text-emphasis)",
          "--color-text-accent-outline-hover": "var(--color-text-emphasis)",
          "--color-background-accent-ghost-hover": "var(--color-background-secondary-ghost-hover)",
          "--color-background-accent-ghost-active": "var(--color-background-secondary-ghost-active)",
          "--color-text-accent-ghost": "var(--color-text)",
          "--color-text-accent-ghost-hover": "var(--color-text)",
          "--color-text-accent": "light-dark(var(--blue-500), var(--blue-300))",
          "--color-text-accent-hover": "light-dark(var(--blue-800), var(--blue-400))",
          "--color-ring-accent": "light-dark(var(--blue-500), var(--blue-400))",
          "--checkbox-checked-background-color": "var(--gray-900)",
          "--checkbox-checked-mark-color": "var(--gray-0)",
          "--switch-track-color-checked": "var(--blue-400)",
          "--switch-thumb-color-checked": "var(--switch-thumb-color)",
          "--switch-track-color-checked-disabled": "color-mix(in srgb, var(--switch-track-color-checked) 50%, transparent)"
        };
      },
      f: t
    });
  },
  Z4Nz: function (a, b, c) {
    function d(a) {
      let b = (a.red / 255) ** 2.4 * 0.2126729 + (a.green / 255) ** 2.4 * 0.7151522 + (a.blue / 255) ** 2.4 * 0.072175;
      if (b >= 0.022) {
        return b;
      } else {
        return b + (0.022 - b) ** 1.414;
      }
    }
    c.d(b, {}, {
      a: function (a, b) {
        let c = d(a);
        let e = d(b);
        if (Math.abs(e - c) < 0.0005) {
          return 0;
        }
        let f = e > c ? (e ** 0.56 - c ** 0.57) * 1.14 : (e ** 0.65 - c ** 0.62) * 1.14;
        if (Math.abs(f) < 0.1) {
          return 0;
        } else {
          return (f > 0 ? f - 0.027 : f + 0.027) * 100;
        }
      }
    });
  },
  TpwM: function (a, b, c) {
    c.d(b, {
      a: () => u,
      b: () => t,
      c: () => v,
      d: () => w,
      e: () => s
    });
    var d = c("jtJ9");
    var e = c("R754");
    let f = {
      light: {
        surface: "#f5f5f5",
        foreground: "#0d0d0d"
      },
      dark: {
        surface: "#0e0e0e",
        foreground: "#fcfcfc"
      }
    };
    function g(a) {
      let b = a => a <= 0.04045 ? a / 12.92 : ((a + 0.055) / 1.055) ** 2.4;
      let c = b(Number.parseInt(a.slice(1, 3), 16) / 255);
      let d = b(Number.parseInt(a.slice(3, 5), 16) / 255);
      let e = b(Number.parseInt(a.slice(5, 7), 16) / 255);
      let f = Math.cbrt(c * 0.4122214708 + d * 0.5363325363 + e * 0.0514459929);
      let g = Math.cbrt(c * 0.2119034982 + d * 0.6806995451 + e * 0.1073969566);
      let h = Math.cbrt(c * 0.0883024619 + d * 0.2817188376 + e * 0.6299787005);
      return {
        l: f * 0.2104542553 + g * 0.793617785 - h * 0.0040720468,
        a: f * 1.9779984951 - g * 2.428592205 + h * 0.4505937099,
        b: f * 0.0259040371 + g * 0.7827717662 - h * 0.808675766
      };
    }
    let h = [["info", "blue"], ["danger", "red"], ["success", "green"], ["warning", "orange"], ["caution", "yellow"], ["discovery", "purple"]];
    var i = c("rrMK");
    let j = {
      blue: {
        25: "#f6fafe",
        50: "#e8f3fe",
        200: "#63a8f8",
        300: "#539af8",
        400: "#3a83f7",
        500: "#2c67c5",
        600: "#1f4e94",
        700: "#173e76",
        800: "#133463",
        900: "#0c274a"
      },
      green: {
        25: "#effaf3",
        50: "#def3e5",
        200: "#83d197",
        300: "#6bc67f",
        400: "#53b559",
        500: "#48a04c",
        600: "#3a843f",
        700: "#2c6732",
        800: "#1f4e25",
        900: "#14361a"
      },
      yellow: {
        25: "#fefbee",
        50: "#fdf6dc",
        200: "#f9dc78",
        300: "#f8d45d",
        400: "#f6c543",
        500: "#d9a337",
        600: "#b8802b",
        700: "#95611f",
        800: "#734615",
        900: "#51300c"
      },
      pink: {
        25: "#fef8fb",
        50: "#fdedf4",
        200: "#f8a6c8",
        300: "#f68ebc",
        400: "#f077af",
        500: "#cf6194",
        600: "#ab4f7a",
        700: "#873e60",
        800: "#663049",
        900: "#462132"
      },
      orange: {
        25: "#fdf5f1",
        50: "#fbe8db",
        200: "#f1a275",
        300: "#ef8b57",
        400: "#ee7c37",
        500: "#d25e28",
        600: "#ac4f23",
        700: "#87401d",
        800: "#653218",
        900: "#45240d"
      },
      purple: {
        25: "#f8f5fd",
        50: "#ede5fc",
        200: "#b897f4",
        300: "#a67df2",
        400: "#8952ee",
        500: "#7849d1",
        600: "#643cae",
        700: "#4e2f88",
        800: "#3b2366",
        900: "#291947"
      }
    };
    let {
      blue: k,
      green: l,
      yellow: m,
      pink: n,
      orange: o,
      purple: p
    } = j;
    let q = {
      blue: [k[500], k[600], k[700], "#ffffff"],
      green: [l[600], l[700], l[800], "#ffffff"],
      yellow: [m[400], m[300], m[200], "#000000"],
      pink: [n[600], n[700], n[800], "#ffffff"],
      orange: [o[600], o[700], o[800], "#ffffff"],
      purple: [p[400], p[500], p[600], "#ffffff"]
    };
    let r = {
      ...q,
      yellow: [m[500], m[400], m[300], "#000000"],
      purple: [p[500], p[600], p[700], "#ffffff"]
    };
    function s(a) {
      return a === "default" || a === "black";
    }
    function t(a, b) {
      let c = !(arguments.length > 2) || arguments[2] === undefined || arguments[2];
      let d = b === "dark";
      let e = s(a);
      let f = j[e ? "blue" : a];
      let g = 500;
      if (a === "yellow") {
        g = d ? 400 : 600;
      } else if (d && (a === "pink" || a === "orange")) {
        g = 400;
      }
      let h = `${f[300]}59`;
      if (d) {
        h = e ? `${f[200]}66` : `${f[400]}${a === "yellow" ? "80" : "99"}`;
      }
      let i = f[d ? 700 : 50];
      let k = f[d ? 25 : 900];
      if (e || !c) {
        i = d ? "rgb(50 50 50 / 85%)" : "rgb(233 233 233 / 50%)";
        k = d ? "#ffffff" : "#0d0d0d";
      }
      let l = a === "blue" || d && a !== "pink" ? 500 : 400;
      return {
        accent: f[a === "purple" ? 300 : 400],
        text: f[g],
        soft: f[d ? 800 : 50],
        submitBackground: e ? d ? "#ffffff" : "#000000" : f[l],
        submitText: e && d ? "#000000" : "#ffffff",
        userMessageBackground: i,
        userMessageText: k,
        selection: h,
        attributionHighlight: e ? d ? "#734615" : "#fcefbe" : h
      };
    }
    function u(a) {
      let {
        theme: b,
        variant: c
      } = a;
      let d = a.effectiveAccountAccent ?? w(b.accent, "blue");
      let k = d == null || s(d) ? "blue" : d;
      let l = function (a) {
        let {
          theme: b,
          preset: c,
          selected: d
        } = a;
        let f = b.accentSource === "chatgpt";
        let g = f && d != null && !s(d) ? d : undefined;
        let h = c.accentSource === "custom";
        let i = b.surface !== c.surface || b.ink !== c.ink || b.contrast !== c.contrast;
        let k = {
          accent: b.accent,
          surface: a.surface,
          foreground: b.ink
        };
        if (!f && (b.accent.toLowerCase() !== c.accent.toLowerCase() || !h && b.accentSource === "custom")) {
          return {
            variables: (0, e.b)(k),
            personalized: true,
            editedSurface: i
          };
        }
        let l = g != null || h && !f;
        let m = i || g != null && h;
        let n = {};
        if (g != null) {
          n = function (a, b) {
            let c = !(arguments.length > 2) || arguments[2] === undefined || arguments[2];
            if (s(a)) {
              return {};
            }
            let d = b === "dark";
            let f = t(a, b);
            let {
              accent: g
            } = f;
            let h = j[a];
            let i = a === "purple" ? 500 : a === "blue" ? 600 : 700;
            let k = a === "purple" ? 600 : a === "blue" ? 700 : 800;
            let l = h[d ? 200 : i];
            let [m, n, o, p] = (d ? r : q)[a];
            return {
              "--color-accent": g,
              "--color-text-on-accent": "#000000",
              "--color-background-accent-solid": m,
              "--color-background-accent-solid-hover": n,
              "--color-background-accent-solid-active": o,
              "--color-text-accent-solid": p,
              "--color-text-accent": l,
              "--color-text-accent-hover": h[d ? 50 : k],
              "--color-text-accent-soft": d || a !== "purple" ? l : h[600],
              "--color-ring-accent": d || a === "blue" ? g : l,
              "--color-border-accent-outline": l,
              ...(0, e.f)(g),
              ...e.a,
              ...(c && {
                "--link-primary-text-color": f.text,
                "--link-primary-text-color-hover": f.text
              })
            };
          }(g, a.variant, !m);
        } else if (!l) {
          if (h) {
            n = (0, e.e)();
          }
          if (a.defaultAccent != null) {
            n["--color-accent"] = a.defaultAccent;
          }
        }
        if (m) {
          Object.assign(n, l ? (0, e.d)(k) : (0, e.c)(k));
        }
        return {
          variables: n,
          personalized: l,
          editedSurface: i
        };
      }(a);
      Object.assign(l.variables, function (a, b, c) {
        let d = f[c];
        if (a.toLowerCase() === d.surface && b.toLowerCase() === d.foreground) {
          return {
            "--content-chromatic-channels": "l a b",
            "--content-neutral-channels": "l a b"
          };
        }
        let e = g(a);
        let h = g(b);
        let i = g(d.surface);
        let j = g(d.foreground);
        let k = `clamp(0, (l - ${i.l.toFixed(8)}) / ${(j.l - i.l).toFixed(8)}, 1)`;
        let l = a => {
          let b = e[a] - i[a];
          let c = h[a] - j[a];
          return `${(b * 0.12).toFixed(8)} + ${k} * ${((c - b) * 0.12).toFixed(8)}`;
        };
        let m = `clamp(0, l + clamp(-0.015, ${l("l")}, 0.015), 1)`;
        let n = Math.min(1.03, Math.max(0.97, 1 + (Math.abs(h.l - e.l) - Math.abs(j.l - i.l)) * 0.1)).toFixed(8);
        let o = l("a");
        let p = l("b");
        let q = `min(1, 0.01 / max(hypot((${o}), (${p})), 0.00000001))`;
        return {
          "--content-chromatic-channels": `${m} calc(a * ${n}) calc(b * ${n})`,
          "--content-neutral-channels": `${m} calc(a * ${n} + (${o}) * ${q}) calc(b * ${n} + (${p}) * ${q})`
        };
      }(a.contentSurface, b.ink, c), {
        "--color-chart-sequential-1": `var(--${k}-${c === "light" ? 75 : 800})`,
        "--color-chart-sequential-2": `var(--${k}-${c === "light" ? 200 : 600})`,
        "--color-chart-sequential-3": `var(--${k}-400)`,
        "--color-chart-sequential-4": `var(--${k}-${c === "light" ? 600 : 200})`
      });
      if (l.editedSurface && b.palette) {
        Object.assign(l.variables, function (a, b) {
          let {
            appearance: c,
            surface: d,
            foreground: e,
            palette: f
          } = a;
          let g = {};
          if (f == null) {
            return g;
          }
          let j = (0, i.d)(d);
          if (b === "custom-surface-text" && (0, i.f)(c, j)) {
            return g;
          }
          let k = (0, i.d)(e);
          for (let [a, d] of h) {
            let e = f[d];
            if (e == null) {
              continue;
            }
            let h = (0, i.d)(e);
            if (b === "palette") {
              Object.assign(g, (0, i.c)(a, d, h, c));
            }
            g[`--color-text-${a}`] = (0, i.e)(a, d, h, c, j, k);
          }
          return g;
        }({
          appearance: c,
          surface: a.surface,
          foreground: b.ink,
          palette: b.palette
        }, "custom-surface-text"));
      }
      return l;
    }
    function v(a, b) {
      return t(a, b).submitBackground;
    }
    function w(a, b) {
      let c = a.trim();
      if (!/^#[0-9a-fA-F]{6}$/.test(c)) {
        return null;
      }
      let e = x(c);
      let f = (e[0] + e[1] + e[2]) / 3;
      let g = y(e, [f, f, f]);
      let h = null;
      let i = Infinity;
      for (let a of d.b) {
        let c = a === "default" ? b : a;
        let d = s(c);
        let f = g;
        if (!d) {
          f = Infinity;
          let a = null;
          for (let b of Object.values(j[c])) {
            let c = x(b);
            if (a != null) {
              f = Math.min(f, function (a, b, c) {
                let d = [c[0] - b[0], c[1] - b[1], c[2] - b[2]];
                let e = Math.min(1, Math.max(0, ((a[0] - b[0]) * d[0] + (a[1] - b[1]) * d[1] + (a[2] - b[2]) * d[2]) / (d[0] ** 2 + d[1] ** 2 + d[2] ** 2)));
                return y(a, [b[0] + e * d[0], b[1] + e * d[1], b[2] + e * d[2]]);
              }(e, a, c));
            }
            a = c;
          }
        }
        let k = h === "default" && a !== "default";
        if (f < i || f === i && k) {
          h = a;
          i = f;
        }
      }
      return h;
    }
    function x(a) {
      return [Number.parseInt(a.slice(1, 3), 16), Number.parseInt(a.slice(3, 5), 16), Number.parseInt(a.slice(5, 7), 16)];
    }
    function y(a, b) {
      return (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2;
    }
  },
  rrMK: function (a, b, c) {
    var d = c("Z4Nz");
    let e = {
      red: 0,
      green: 0,
      blue: 0
    };
    let f = {
      red: 255,
      green: 255,
      blue: 255
    };
    let g = [25, 50, 75, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950, 1000];
    let h = {
      info: [500, 200, 600, 300],
      danger: [700, 500, 600, 400],
      success: [700, 400, 600, 400],
      warning: [700, 500, 700, 400],
      caution: [700, 500, 800, 400],
      discovery: [700, 500, 600, 200]
    };
    let i = {
      info: 400,
      danger: 500,
      warning: 500,
      caution: 600,
      discovery: 400
    };
    function j(a, b) {
      if (b < 400) {
        return o(a, f, (400 - b) / 400);
      } else {
        return o(a, e, (b - 400) / 625);
      }
    }
    function k(a) {
      let {
        red: b,
        green: c,
        blue: d
      } = a;
      return "#" + [b, c, d].map(a => Math.round(a).toString(16).padStart(2, "0")).join("");
    }
    function l(a, b, c) {
      if (typeof a == "number") {
        return `var(--${b}-${a})`;
      } else if (a === "ink") {
        return k(c);
      } else {
        return `var(--${a})`;
      }
    }
    function m(a, b, c, h, i, k) {
      let l = i ? g.filter(a => a <= c).reverse() : g.filter(a => a >= c);
      let m = c;
      let n = -1;
      for (let c of [...l, "ink", "black", "white"]) {
        let g = typeof c == "number" ? j(a, c) : {
          ink: b,
          black: e,
          white: f
        }[c];
        let i = Math.min(...(k ? [...h, o(j(a, 75), g, 0.1168)] : h).map(a => Math.abs((0, d.a)(g, a))));
        if (i >= 60) {
          return c;
        }
        if (i > n) {
          m = c;
          n = i;
        }
      }
      return m;
    }
    let n = {
      light: {
        red: 239,
        green: 241,
        blue: 199
      },
      dark: {
        red: 52,
        green: 53,
        blue: 65
      }
    };
    function o(a, b, c) {
      return {
        red: a.red + (b.red - a.red) * c,
        green: a.green + (b.green - a.green) * c,
        blue: a.blue + (b.blue - a.blue) * c
      };
    }
    c.d(b, {}, {
      a: o,
      b: k,
      c: function (a, b, c, n) {
        let p = {};
        for (let a of g) {
          p[`--${b}-${a}`] = k(j(c, a));
        }
        let q = a => `var(--${b}-${a})`;
        function r(a) {
          let b = j(c, a);
          let g = Math.abs((0, d.a)(e, b)) > Math.abs((0, d.a)(f, b));
          let h = g ? Math.min(b.red, b.green, b.blue) > 223 : Math.max(b.red, b.green, b.blue) < 32;
          let i = a + (g ? -200 : 200);
          let l = h ? o(b, g ? e : f, 0.12) : j(c, i);
          return {
            text: g ? "var(--black)" : "var(--white)",
            active: h ? k(l) : q(i),
            hover: k(o(b, l, 0.5))
          };
        }
        let s = `--color-background-${a}`;
        let t = `--color-text-${a}`;
        let u = r(a === "success" ? 500 : i[a]);
        let v = a === "success" ? r(600) : u;
        let w = a => u[a] === v[a] ? u[a] : `light-dark(${u[a]}, ${v[a]})`;
        p[`${t}-solid`] = w("text");
        p[`${s}-solid-active`] = w("active");
        p[`${s}-solid-hover`] = w("hover");
        let x = j(c, 75);
        let y = m(c, e, h[a][n === "dark" ? 3 : 2], [j(c, 50), x], false, true);
        let z = typeof y == "number" ? j(c, y) : y === "white" ? f : e;
        let A = o(x, z, 0.04);
        p[`${t}-soft`] = l(y, b, e);
        p[`${s}-soft-hover`] = k(A);
        p[`${s}-soft-active`] = k(o(A, z, 0.08));
        p[`${s}-soft-alpha-active`] = `color-mix(in srgb, ${q(400)} 25%, transparent)`;
        p[`${s}-soft-alpha-hover`] = `color-mix(in srgb, var(--${b}-a50), var(${s}-soft-alpha-active))`;
        for (let a of ["outline", "ghost"]) {
          p[`${s}-${a}-active`] = `var(${s}-soft-alpha-active)`;
          p[`${t}-${a}`] = `var(${t})`;
          p[`${t}-${a}-hover`] = `var(${t})`;
        }
        p[`${t}-soft-alpha`] = `var(${t})`;
        p[`${t}-surface`] = `var(${t})`;
        return p;
      },
      d: function (a) {
        if (!/^#[\da-f]{6}$/i.test(a)) {
          throw TypeError("Semantic palette colors must be opaque #rrggbb values");
        }
        return {
          red: Number.parseInt(a.slice(1, 3), 16),
          green: Number.parseInt(a.slice(3, 5), 16),
          blue: Number.parseInt(a.slice(5, 7), 16)
        };
      },
      e: function (a, b, c, d, e, f) {
        let g = d === "dark";
        return l(m(c, f, h[a][+!!g], [e, o(e, c, 0.25)], g, false), b, f);
      },
      f: function (a, b) {
        let c = n[a];
        if (a === "light") {
          return b.red >= c.red && b.green >= c.green && b.blue >= c.blue;
        } else {
          return b.red <= c.red && b.green <= c.green && b.blue <= c.blue;
        }
      }
    });
  },
  MR1J: function (a, b, c) {
    c.d(b, {
      a: () => m,
      b: () => t
    });
    let d = {
      accent: "#339cff",
      contrast: 60,
      fonts: {
        code: null,
        ui: null
      },
      ink: "#ffffff",
      opaqueWindows: false,
      semanticColors: {
        diffAdded: "#40c977",
        diffRemoved: "#fa423e",
        skill: "#ad7bf9"
      },
      surface: "#181818"
    };
    let e = {
      accent: "#339cff",
      contrast: 45,
      fonts: {
        code: null,
        ui: null
      },
      ink: "#1a1c1f",
      opaqueWindows: false,
      semanticColors: {
        diffAdded: "#00a240",
        diffRemoved: "#ba2623",
        skill: "#924ff7"
      },
      surface: "#ffffff"
    };
    let f = {
      blue: 0,
      green: 0,
      red: 0
    };
    let g = {
      blue: 255,
      green: 255,
      red: 255
    };
    let h = {
      dark: d.contrast,
      light: e.contrast
    };
    let i = {
      dark: 0.16,
      light: 0.04
    };
    let j = {
      dark: 0.0015,
      light: 0.0012
    };
    let k = {
      dark: 0.03,
      light: 0.18
    };
    let l = {
      dark: 0.03,
      light: 0.008
    };
    function m(a, b) {
      var c;
      var e;
      var m;
      var r;
      var t;
      var u;
      var x;
      var y;
      var z;
      var A;
      var B;
      var C;
      var D;
      let E;
      let F;
      let G;
      let H;
      let I;
      let J;
      let K;
      let L;
      let M;
      let N;
      let O;
      let P;
      let Q;
      let R;
      let S;
      let T;
      let U;
      let V;
      let W;
      let X;
      let Y;
      let Z;
      c = a;
      e = b;
      m = c.contrast;
      F = (E = h[e]) / 100;
      G = m / 100 + (m - E) / 60 * 0.7;
      J = m <= E ? G : F + (G - F) * 2;
      K = n(c.surface);
      L = n(c.ink);
      M = n(c.accent);
      N = e === "light" ? q(K, g, 0.12) : q(K, L, 0.07);
      r = c;
      t = K;
      u = L;
      H = h[x = e];
      I = i[x] + (r.contrast - H) * j[x];
      O = x === "light" ? p(t, u, I) : p(t, f, I);
      let $ = {
        accent: M,
        contrast: J,
        editorBackground: N,
        ink: L,
        surface: K,
        surfaceUnder: O,
        theme: c,
        variant: e
      };
      let _ = b === "light" ? (P = 0.04 + (y = $).contrast * 0.02, Q = q(y.surface, g, 0.09 + y.contrast * 0.04), R = q(y.surface, g, 0.08 + y.contrast * 0.08), S = q(y.surface, g, 0.16 + y.contrast * 0.12), {
        accentBackground: p(y.surface, y.accent, 0.11 + y.contrast * 0.04),
        accentBackgroundActive: p(y.surface, y.accent, 0.13 + y.contrast * 0.05),
        accentBackgroundHover: p(y.surface, y.accent, 0.12 + y.contrast * 0.045),
        border: o(y.ink, 0.06 + y.contrast * 0.04),
        borderFocus: y.theme.accent,
        borderHeavy: o(y.ink, 0.09 + y.contrast * 0.06),
        borderLight: o(y.ink, 0.04 + y.contrast * 0.02),
        buttonPrimaryBackground: y.theme.ink,
        buttonPrimaryBackgroundActive: o(y.ink, 0.1 + y.contrast * 0.12),
        buttonPrimaryBackgroundHover: o(y.ink, 0.05 + y.contrast * 0.06),
        buttonPrimaryBackgroundInactive: o(y.ink, 0.18 + y.contrast * 0.14),
        buttonSecondaryBackground: o(y.ink, P),
        buttonSecondaryBackgroundActive: o(y.ink, 0.03 + y.contrast * 0.02),
        buttonSecondaryBackgroundHover: o(y.ink, 0.04 + y.contrast * 0.03),
        buttonSecondaryBackgroundInactive: o(y.ink, 0.01 + y.contrast * 0.02),
        buttonTertiaryBackground: o(y.ink, 0),
        buttonTertiaryBackgroundActive: o(y.ink, 0.16 + y.contrast * 0.08),
        buttonTertiaryBackgroundHover: o(y.ink, 0.08 + y.contrast * 0.04),
        controlBackground: o(Q, 0.96),
        controlBackgroundOpaque: w(Q),
        elevatedPrimary: o(S, 0.96),
        elevatedPrimaryOpaque: w(S),
        elevatedSecondary: o(R, 0.96),
        elevatedSecondaryOpaque: w(R),
        elevatedTertiaryOpaque: p(R, y.ink, P),
        iconAccent: y.theme.accent,
        iconPrimary: y.theme.ink,
        iconSecondary: o(y.ink, 0.65 + y.contrast * 0.1),
        iconTertiary: o(y.ink, 0.45 + y.contrast * 0.1),
        simpleScrim: o(f, 0.08 + y.contrast * 0.04),
        textAccent: y.theme.accent,
        textButtonPrimary: y.theme.surface,
        textButtonSecondary: y.theme.ink,
        textButtonTertiary: o(y.ink, 0.45 + y.contrast * 0.1),
        textForeground: y.theme.ink,
        textForegroundSecondary: o(y.ink, 0.65 + y.contrast * 0.1),
        textForegroundTertiary: o(y.ink, 0.45 + y.contrast * 0.1)
      }) : (U = q((z = $).surface, z.ink, 0.06 + z.contrast * 0.05), V = q(z.accent, g, 0.3 + z.contrast * 0.15), W = q(z.surface, f, 0.38 + z.contrast * 0.12), X = q(z.surface, z.ink, 0.08 + z.contrast * 0.08), {
        accentBackground: p(f, z.accent, 0.2 + z.contrast * 0.08),
        accentBackgroundActive: p(f, z.accent, 0.22 + z.contrast * 0.12),
        accentBackgroundHover: p(f, z.accent, 0.21 + z.contrast * 0.1),
        border: o(z.ink, 0.06 + z.contrast * 0.04),
        borderFocus: o(V, 0.7 + z.contrast * 0.1),
        borderHeavy: o(z.ink, 0.12 + z.contrast * 0.06),
        borderLight: o(z.ink, 0.03 + z.contrast * 0.02),
        buttonPrimaryBackground: w(W),
        buttonPrimaryBackgroundActive: o(z.ink, 0.07 + z.contrast * 0.05),
        buttonPrimaryBackgroundHover: o(z.ink, 0.04 + z.contrast * 0.03),
        buttonPrimaryBackgroundInactive: o(z.ink, 0.02 + z.contrast * 0.02),
        buttonSecondaryBackground: o(z.ink, 0.04 + z.contrast * 0.02),
        buttonSecondaryBackgroundActive: o(z.ink, 0.09 + z.contrast * 0.05),
        buttonSecondaryBackgroundHover: o(z.ink, 0.06 + z.contrast * 0.03),
        buttonSecondaryBackgroundInactive: o(z.ink, 0.02 + z.contrast * 0.03),
        buttonTertiaryBackground: o(z.ink, 0.02 + z.contrast * 0.015),
        buttonTertiaryBackgroundActive: o(z.ink, 0.07 + z.contrast * 0.05),
        buttonTertiaryBackgroundHover: o(z.ink, 0.05 + z.contrast * 0.03),
        controlBackground: o(U, 0.96),
        controlBackgroundOpaque: w(U),
        elevatedPrimary: o(X, 0.96),
        elevatedPrimaryOpaque: w(X),
        elevatedSecondary: o(z.ink, 0.02 + z.contrast * 0.02),
        elevatedSecondaryOpaque: p(z.surface, z.ink, 0.04 + z.contrast * 0.05),
        elevatedTertiaryOpaque: w(z.editorBackground),
        iconAccent: w(V),
        iconPrimary: o(z.ink, 0.82 + z.contrast * 0.14),
        iconSecondary: o(z.ink, 0.65 + z.contrast * 0.1),
        iconTertiary: o(z.ink, 0.45 + z.contrast * 0.1),
        simpleScrim: o(z.ink, 0.08 + z.contrast * 0.04),
        textAccent: w(V),
        textButtonPrimary: w(W),
        textButtonSecondary: p(z.ink, z.surface, 0.7 + z.contrast * 0.1),
        textButtonTertiary: o(z.ink, 0.45 + z.contrast * 0.1),
        textForeground: (A = z.theme, T = d, A.accent === T.accent && A.contrast === T.contrast && A.fonts.code === T.fonts.code && A.fonts.codeFace == null && A.fonts.ui === T.fonts.ui && A.fonts.uiFace == null && A.fonts.content == null && A.fonts.contentFace == null && A.ink === T.ink && A.opaqueWindows === T.opaqueWindows && A.semanticColors.diffAdded === T.semanticColors.diffAdded && A.semanticColors.diffRemoved === T.semanticColors.diffRemoved && A.surface === T.surface) ? "var(--gray-fixed-150)" : z.theme.ink,
        textForegroundSecondary: o(z.ink, 0.65 + z.contrast * 0.1),
        textForegroundTertiary: o(z.ink, 0.42 + z.contrast * 0.13)
      });
      return {
        variables: (B = $, C = _, Y = q(B.surface, B.ink, 0.02 + B.contrast * 0.02), {
          "--color-background-composer-primary": "var(--color-background-primary-solid)",
          "--color-text-composer-primary": "var(--color-text-primary-solid)",
          "--color-background-user-message": "color-mix(in oklab, var(--color-text) 5%, transparent)",
          "--color-text-user-message": "var(--color-text)",
          "--color-background-text-selection": "var(--app-color-background-accent-active)",
          "--color-background-attribution-highlight": "var(--app-color-background-accent-active)",
          "--codex-base-accent": B.theme.accent,
          "--codex-base-contrast": String(B.theme.contrast),
          "--codex-base-ink": B.theme.ink,
          "--codex-base-surface": B.theme.surface,
          "--app-color-background-accent": C.accentBackground,
          "--app-color-background-accent-active": C.accentBackgroundActive,
          "--app-color-background-accent-hover": C.accentBackgroundHover,
          "--app-color-background-application-menu": v(Y),
          "--app-color-background-button-primary": C.buttonPrimaryBackground,
          "--app-color-background-button-primary-active": C.buttonPrimaryBackgroundActive,
          "--app-color-background-button-primary-hover": C.buttonPrimaryBackgroundHover,
          "--app-color-background-button-primary-inactive": C.buttonPrimaryBackgroundInactive,
          "--app-color-background-button-secondary": C.buttonSecondaryBackground,
          "--app-color-background-button-secondary-active": C.buttonSecondaryBackgroundActive,
          "--app-color-background-button-secondary-hover": C.buttonSecondaryBackgroundHover,
          "--app-color-background-button-secondary-inactive": C.buttonSecondaryBackgroundInactive,
          "--app-color-background-button-tertiary": C.buttonTertiaryBackground,
          "--app-color-background-button-tertiary-active": C.buttonTertiaryBackgroundActive,
          "--app-color-background-button-tertiary-hover": C.buttonTertiaryBackgroundHover,
          "--color-background-callout-surface": C.elevatedPrimary,
          "--app-color-background-control": C.controlBackground,
          "--color-background-control-opaque": C.controlBackgroundOpaque,
          "--color-background-composer-action-bar": B.variant === "light" ? B.surfaceUnder : C.elevatedSecondaryOpaque,
          "--app-color-background-editor-opaque": w(B.editorBackground),
          "--app-color-background-elevated-primary": C.elevatedPrimary,
          "--app-color-background-elevated-primary-opaque": C.elevatedPrimaryOpaque,
          "--app-color-background-elevated-secondary": C.elevatedSecondary,
          "--app-color-background-elevated-secondary-opaque": C.elevatedSecondaryOpaque,
          "--app-color-background-elevated-tertiary-opaque": C.elevatedTertiaryOpaque,
          "--color-background-mode-toggle-track": B.variant === "light" ? B.surfaceUnder : C.buttonTertiaryBackgroundHover,
          "--color-background-mode-toggle-selected": B.variant === "dark" ? C.controlBackgroundOpaque : `color-mix(in oklab, ${C.controlBackground} 90%, transparent)`,
          "--color-background-panel": (Z = (D = B).variant === "light" ? g : D.ink, p(D.surface, Z, k[D.variant] + D.contrast * l[D.variant])),
          "--app-color-background-surface": B.theme.surface,
          "--app-color-background-surface-under": B.surfaceUnder,
          "--app-color-border": C.border,
          "--app-color-border-application-menu-separator": B.variant === "dark" ? p(Y, B.ink, 0.28) : C.borderHeavy,
          "--app-color-border-focus": C.borderFocus,
          "--app-color-border-heavy": C.borderHeavy,
          "--app-color-border-light": C.borderLight,
          "--color-border-mode-toggle-selected": C.border,
          "--app-color-decoration-added": B.theme.semanticColors.diffAdded,
          "--app-color-decoration-deleted": B.theme.semanticColors.diffRemoved,
          "--app-color-editor-added": o(n(B.theme.semanticColors.diffAdded), B.variant === "light" ? 0.15 : 0.23),
          "--app-color-editor-deleted": o(n(B.theme.semanticColors.diffRemoved), B.variant === "light" ? 0.15 : 0.23),
          "--app-color-icon-accent": C.iconAccent,
          "--app-color-icon-primary": C.iconPrimary,
          "--app-color-icon-secondary": C.iconSecondary,
          "--app-color-icon-tertiary": C.iconTertiary,
          "--app-color-simple-scrim": C.simpleScrim,
          "--app-color-text-accent": C.textAccent,
          "--app-color-text-on-accent": w(s(B.accent)),
          "--app-color-text-button-primary": C.textButtonPrimary,
          "--app-color-text-button-secondary": C.textButtonSecondary,
          "--app-color-text-button-tertiary": C.textButtonTertiary,
          "--app-color-foreground-application-menu": B.variant === "dark" ? p(Y, B.ink, 0.875) : C.textForeground,
          "--app-color-text-foreground": C.textForeground,
          "--app-color-text-foreground-secondary": C.textForegroundSecondary,
          "--app-color-text-foreground-tertiary": C.textForegroundTertiary,
          "--color-text-mode-toggle-inactive": `color-mix(in oklab, ${C.textForeground} 80%, transparent)`,
          "--shadow-mode-toggle-selected": "var(--shadow-md)"
        }),
        surfaceUnder: $.surfaceUnder,
        accentBackground: _.accentBackground,
        accentBackgroundActive: _.accentBackgroundActive,
        onAccentForeground: w(s($.accent))
      };
    }
    function n(a) {
      let b = a.slice(1);
      return {
        blue: Number.parseInt(b.slice(4, 6), 16),
        green: Number.parseInt(b.slice(2, 4), 16),
        red: Number.parseInt(b.slice(0, 2), 16)
      };
    }
    function o(a, b) {
      return `rgba(${a.red}, ${a.green}, ${a.blue}, ${Math.min(1, Math.max(0, b)).toFixed(3).replace(/0+$/, "").replace(/\.$/, "")})`;
    }
    function p(a, b, c) {
      return v(q(a, b, c));
    }
    function q(a, b, c) {
      let d = Math.min(1, Math.max(0, c));
      return {
        blue: r(a.blue, b.blue, d),
        green: r(a.green, b.green, d),
        red: r(a.red, b.red, d)
      };
    }
    function r(a, b, c) {
      return Math.round(a + (b - a) * c);
    }
    function s(a) {
      if (a.blue > a.red && a.blue > a.green) {
        let b = a.blue - Math.min(a.red, a.green);
        let c = ((a.red - a.green) / b + 4) * 60;
        if (b / a.blue >= 0.8 && c >= 205 && c <= 212 || b / a.blue >= 0.6 && c >= 218 && c <= 233 && t(a) <= 0.21) {
          return g;
        }
      }
      if (t(a) > 0.179) {
        return f;
      } else {
        return g;
      }
    }
    function t(a) {
      return u(a.red) * 0.2126 + u(a.green) * 0.7152 + u(a.blue) * 0.0722;
    }
    function u(a) {
      let b = a / 255;
      if (b <= 0.04045) {
        return b / 12.92;
      } else {
        return ((b + 0.055) / 1.055) ** 2.4;
      }
    }
    function v(a) {
      return `#${x(a.red)}${x(a.green)}${x(a.blue)}`;
    }
    function w(a) {
      return `rgb(${a.red}, ${a.green}, ${a.blue})`;
    }
    function x(a) {
      return a.toString(16).padStart(2, "0");
    }
  },
  jtJ9: function (a, b, c) {
    c.d(b, {}, {
      a: {
        blue: "var(--brand-blue-400)",
        green: "var(--brand-green-400)",
        yellow: "var(--brand-yellow-400)",
        pink: "var(--brand-pink-400)",
        orange: "var(--brand-orange-400)",
        purple: "var(--brand-purple-400)",
        black: "var(--black)"
      },
      b: ["default", "blue", "green", "yellow", "pink", "orange", "purple", "black"]
    });
  },
  lf1q: function (a, b, c) {
    var d = c("qVBf");
    var e = c("m8yg");
    let f = ["code", "content", "ui"];
    function g(a, b) {
      if (a == null) {
        return b;
      }
      let c = a.trim();
      if (/^#[0-9a-fA-F]{6}$/.test(c)) {
        return c.toLowerCase();
      } else {
        return b;
      }
    }
    c.d(b, {
      a: () => 100,
      b: () => 0
    }, {
      c: function (a, b, c, h) {
        var i;
        var j;
        var k;
        var l;
        let m = c === "browser" ? e.a[b] : d.a[b];
        let n = a ?? {};
        let o = {
          accent: g(n.accent, m.accent),
          accentSource: n.accentSource ?? ((c === "browser" || c === "electron") && (a == null || n.contrast === m.contrast && n.ink === m.ink && n.surface === m.surface && n.accent === m.accent) ? "chatgpt" : undefined),
          contrast: (i = n.contrast, j = m.contrast, i == null || Number.isNaN(i) ? j : Math.min(100, Math.max(0, Math.round(i)))),
          fonts: function (a) {
            let b = {
              code: null,
              ui: null
            };
            if (a == null) {
              return b;
            }
            for (let c of f) {
              let d = a[c];
              if (d == null) {
                continue;
              }
              let e = d.trim() || null;
              b[c] = e;
              let f = `${c}Face`;
              if (e != null && a[f] != null) {
                b[f] = a[f];
              }
            }
            return b;
          }(n.fonts),
          ink: g(n.ink, m.ink),
          opaqueWindows: n.opaqueWindows ?? m.opaqueWindows,
          semanticColors: (k = n.semanticColors ?? {}, l = m.semanticColors, {
            diffAdded: g(k.diffAdded, l.diffAdded),
            diffRemoved: g(k.diffRemoved, l.diffRemoved),
            skill: g(k.skill, l.skill)
          }),
          surface: g(n.surface, m.surface)
        };
        if (o.accentSource === "chatgpt" && (c === "browser" || c === "electron" && h != null)) {
          return {
            ...o,
            accent: h ?? e.a[b].accent
          };
        } else {
          return o;
        }
      },
      d: function (a, b) {
        let c = a.fonts;
        if (b.fonts != null) {
          c = {
            ...c,
            ...b.fonts
          };
          for (let a of f) {
            let d = `${a}Face`;
            if (b.fonts[a] !== undefined && b.fonts[d] === undefined) {
              delete c[d];
            }
          }
        }
        return {
          ...a,
          ...b,
          accentSource: b.accentSource ?? (b.accent == null ? a.accentSource : "custom"),
          fonts: c,
          semanticColors: {
            ...a.semanticColors,
            ...b.semanticColors
          }
        };
      }
    });
  },
  OWDU: function (a, b, c) {
    c.d(b, {
      a: () => g,
      b: () => h,
      c: () => i
    });
    var d = c("qVBf");
    var e = {
      absolutely: {
        light: {
          accent: "#cc7d5e",
          ink: "#2d2d2b",
          semanticColors: {
            diffAdded: "#00c853",
            diffRemoved: "#ff5f38"
          },
          surface: "#f9f9f7"
        },
        dark: {
          accent: "#cc7d5e",
          ink: "#f9f9f7",
          semanticColors: {
            diffAdded: "#00c853",
            diffRemoved: "#ff5f38"
          },
          surface: "#2d2d2b"
        }
      },
      ayu: {
        dark: {
          accent: "#e6b450",
          ink: "#bfbdb6",
          semanticColors: {
            diffAdded: "#70bf56",
            diffRemoved: "#f26d78"
          },
          surface: "#10141c"
        }
      },
      catppuccin: {
        light: {
          accent: "#8839ef",
          ink: "#4c4f69",
          semanticColors: {
            diffAdded: "#40a02b",
            diffRemoved: "#d20f39"
          },
          surface: "#eff1f5",
          palette: {
            blue: "#1e66f5",
            green: "#40a02b",
            orange: "#fe640b",
            purple: "#8839ef",
            red: "#d20f39",
            yellow: "#df8e1d"
          }
        },
        dark: {
          accent: "#cba6f7",
          ink: "#cdd6f4",
          semanticColors: {
            diffAdded: "#a6e3a1",
            diffRemoved: "#f38ba8"
          },
          surface: "#1e1e2e",
          palette: {
            blue: "#89b4fa",
            green: "#a6e3a1",
            orange: "#fab387",
            purple: "#cba6f7",
            red: "#f38ba8",
            yellow: "#f9e2af"
          }
        }
      },
      codex: {},
      dracula: {
        dark: {
          accent: "#ff79c6",
          ink: "#f8f8f2",
          semanticColors: {
            diffAdded: "#50fa7b",
            diffRemoved: "#ff5555"
          },
          surface: "#282a36"
        }
      },
      everforest: {
        light: {
          accent: "#93b259",
          ink: "#5c6a72",
          semanticColors: {
            diffAdded: "#8da101",
            diffRemoved: "#f85552"
          },
          surface: "#fdf6e3",
          palette: {
            blue: "#3a94c5",
            green: "#8da101",
            orange: "#f57d26",
            purple: "#df69ba",
            red: "#f85552",
            yellow: "#dfa000"
          }
        },
        dark: {
          accent: "#a7c080",
          ink: "#d3c6aa",
          semanticColors: {
            diffAdded: "#a7c080",
            diffRemoved: "#e67e80"
          },
          surface: "#2d353b",
          palette: {
            blue: "#7fbbb3",
            green: "#a7c080",
            orange: "#e69875",
            purple: "#d699b6",
            red: "#e67e80",
            yellow: "#dbbc7f"
          }
        }
      },
      github: {
        light: {
          accent: "#0969da",
          ink: "#1f2328",
          semanticColors: {
            diffAdded: "#1a7f37",
            diffRemoved: "#cf222e"
          },
          surface: "#ffffff"
        },
        dark: {
          accent: "#1f6feb",
          ink: "#e6edf3",
          semanticColors: {
            diffAdded: "#3fb950",
            diffRemoved: "#f85149"
          },
          surface: "#0d1117"
        }
      },
      gruvbox: {
        light: {
          accent: "#458588",
          ink: "#3c3836",
          semanticColors: {
            diffAdded: "#3c3836",
            diffRemoved: "#cc241d"
          },
          surface: "#fbf1c7"
        },
        dark: {
          accent: "#458588",
          ink: "#ebdbb2",
          semanticColors: {
            diffAdded: "#ebdbb2",
            diffRemoved: "#cc241d"
          },
          surface: "#282828"
        }
      },
      linear: {
        light: {
          accent: "#5e6ad2",
          ink: "#1b1b1b",
          semanticColors: {
            diffAdded: "#52a450",
            diffRemoved: "#c94446"
          },
          surface: "#fcfcfd",
          fonts: {
            ui: "Inter"
          },
          opaqueWindows: true
        },
        dark: {
          accent: "#606acc",
          ink: "#e3e4e6",
          semanticColors: {
            diffAdded: "#69c967",
            diffRemoved: "#ff7e78"
          },
          surface: "#0f0f11",
          fonts: {
            ui: "Inter"
          },
          opaqueWindows: true
        }
      },
      lobster: {
        dark: {
          accent: "#ff5c5c",
          ink: "#e4e4e7",
          semanticColors: {
            diffAdded: "#22c55e",
            diffRemoved: "#ff5c5c"
          },
          surface: "#111827",
          fonts: {
            ui: "Satoshi"
          }
        }
      },
      material: {
        dark: {
          accent: "#80cbc4",
          ink: "#eeffff",
          semanticColors: {
            diffAdded: "#c3e88d",
            diffRemoved: "#f07178"
          },
          surface: "#212121"
        }
      },
      matrix: {
        dark: {
          accent: "#1eff5a",
          ink: "#b8ffca",
          semanticColors: {
            diffAdded: "#1eff5a"
          },
          surface: "#040805",
          fonts: {
            code: null,
            ui: "ui-monospace, \"SFMono-Regular\", \"SF Mono\", Menlo, Consolas, \"Liberation Mono\", monospace"
          },
          opaqueWindows: true
        }
      },
      monokai: {
        dark: {
          accent: "#99947c",
          ink: "#f8f8f2",
          semanticColors: {
            diffAdded: "#86b42b",
            diffRemoved: "#c4265e"
          },
          surface: "#272822"
        }
      },
      "night-owl": {
        dark: {
          accent: "#44596b",
          ink: "#d6deeb",
          semanticColors: {
            diffAdded: "#c5e478",
            diffRemoved: "#ef5350"
          },
          surface: "#011627"
        }
      },
      nord: {
        dark: {
          accent: "#88c0d0",
          ink: "#d8dee9",
          semanticColors: {
            diffAdded: "#a3be8c",
            diffRemoved: "#bf616a"
          },
          surface: "#2e3440",
          palette: {
            blue: "#81a1c1",
            green: "#a3be8c",
            orange: "#d08770",
            purple: "#b48ead",
            red: "#bf616a",
            yellow: "#ebcb8b"
          }
        }
      },
      notion: {
        light: {
          accent: "#3183d8",
          ink: "#37352f",
          semanticColors: {
            diffAdded: "#008000",
            diffRemoved: "#a31515"
          },
          surface: "#ffffff",
          fonts: {
            code: null,
            ui: null
          },
          opaqueWindows: true
        },
        dark: {
          accent: "#3183d8",
          ink: "#d9d9d8",
          semanticColors: {
            diffAdded: "#4ec9b0"
          },
          surface: "#191919",
          fonts: {
            code: null,
            ui: null
          },
          opaqueWindows: true
        }
      },
      og: {
        dark: {
          accent: "#10a37f",
          ink: "#d1d5db",
          semanticColors: {
            diffAdded: "#65c99a",
            diffRemoved: "#f28b82"
          },
          surface: "#343541",
          fonts: {
            code: null,
            content: "Arial, sans-serif",
            ui: "Arial, sans-serif"
          },
          opaqueWindows: true
        }
      },
      one: {
        light: {
          accent: "#526fff",
          ink: "#383a42",
          semanticColors: {
            diffAdded: "#3bba54",
            diffRemoved: "#e45649"
          },
          surface: "#fafafa"
        },
        dark: {
          accent: "#4d78cc",
          ink: "#abb2bf",
          semanticColors: {
            diffAdded: "#8cc265",
            diffRemoved: "#e05561"
          },
          surface: "#282c34"
        }
      },
      oscurange: {
        dark: {
          accent: "#f9b98c",
          ink: "#e6e6e6",
          surface: "#0b0b0f"
        }
      },
      proof: {
        light: {
          accent: "#3d755d",
          ink: "#2f312d",
          semanticColors: {
            diffAdded: "#3d755d"
          },
          surface: "#f5f3ed",
          fonts: {
            code: null,
            ui: null
          },
          opaqueWindows: false
        }
      },
      raycast: {
        light: {
          accent: "#ff6363",
          ink: "#030303",
          semanticColors: {
            diffAdded: "#006b4f",
            diffRemoved: "#b12424"
          },
          surface: "#ffffff",
          fonts: {
            code: "\"Jetbrains Mono\"",
            ui: "Inter"
          },
          opaqueWindows: false
        },
        dark: {
          accent: "#ff6363",
          ink: "#fefefe",
          semanticColors: {
            diffAdded: "#59d499",
            diffRemoved: "#ff6363"
          },
          surface: "#101010",
          fonts: {
            code: "\"Jetbrains Mono\"",
            ui: "Inter"
          },
          opaqueWindows: false
        }
      },
      "rose-pine": {
        light: {
          accent: "#d7827e",
          ink: "#575279",
          semanticColors: {
            diffAdded: "#56949f",
            diffRemoved: "#797593"
          },
          surface: "#faf4ed",
          palette: {
            blue: "#56949f",
            green: "#286983",
            orange: "#d7827e",
            purple: "#907aa9",
            red: "#b4637a",
            yellow: "#ea9d34"
          }
        },
        dark: {
          accent: "#ea9a97",
          ink: "#e0def4",
          semanticColors: {
            diffAdded: "#9ccfd8",
            diffRemoved: "#908caa"
          },
          surface: "#232136",
          palette: {
            blue: "#9ccfd8",
            green: "#3e8fb0",
            orange: "#ea9a97",
            purple: "#c4a7e7",
            red: "#eb6f92",
            yellow: "#f6c177"
          }
        }
      },
      sentry: {
        dark: {
          accent: "#7055f6",
          ink: "#e6dff9",
          semanticColors: {
            diffAdded: "#8ee6d7"
          },
          surface: "#2d2935",
          fonts: {
            code: null,
            ui: null
          }
        }
      },
      solarized: {
        light: {
          accent: "#b58900",
          ink: "#657b83",
          semanticColors: {
            diffAdded: "#859900",
            diffRemoved: "#dc322f"
          },
          surface: "#fdf6e3"
        },
        dark: {
          accent: "#d30102",
          ink: "#839496",
          semanticColors: {
            diffAdded: "#859900",
            diffRemoved: "#dc322f"
          },
          surface: "#002b36"
        }
      },
      temple: {
        dark: {
          accent: "#e4f222",
          ink: "#c7e6da",
          surface: "#02120c"
        }
      },
      "tokyo-night": {
        dark: {
          accent: "#3d59a1",
          ink: "#a9b1d6",
          semanticColors: {
            diffAdded: "#449dab",
            diffRemoved: "#914c54"
          },
          surface: "#1a1b26",
          palette: {
            blue: "#7aa2f7",
            green: "#41a6b5",
            orange: "#ff9e64",
            purple: "#9d7cd8",
            red: "#f7768e",
            yellow: "#e0af68"
          }
        }
      },
      vercel: {
        light: {
          accent: "#006aff",
          ink: "#171717",
          semanticColors: {
            diffAdded: "#28A948",
            diffRemoved: "#EB001D"
          },
          surface: "#ffffff",
          contrast: 40,
          fonts: {
            code: "\"Geist Mono\", ui-monospace, \"SFMono-Regular\"",
            ui: "Geist, Inter"
          },
          opaqueWindows: true
        },
        dark: {
          accent: "#006efe",
          ink: "#ededed",
          semanticColors: {
            diffAdded: "#00AD3A",
            diffRemoved: "#F13342"
          },
          surface: "#000000",
          contrast: 50,
          fonts: {
            code: "\"Geist Mono\", ui-monospace, \"SFMono-Regular\"",
            ui: "Geist, Inter"
          },
          opaqueWindows: true
        }
      },
      "vscode-plus": {
        light: {
          accent: "#007acc",
          ink: "#000000",
          semanticColors: {
            diffAdded: "#008000",
            diffRemoved: "#ee0000"
          },
          surface: "#ffffff"
        },
        dark: {
          accent: "#007acc",
          ink: "#d4d4d4",
          semanticColors: {
            diffAdded: "#369432",
            diffRemoved: "#f44747"
          },
          surface: "#1e1e1e"
        }
      },
      xcode: {
        light: {
          accent: "#0e0eff",
          ink: "#000000",
          semanticColors: {
            diffRemoved: "#c41a16"
          },
          surface: "#ffffff",
          fonts: {
            code: "\"SFMono-Regular\""
          }
        },
        dark: {
          accent: "#5482ff",
          ink: "#ffffff",
          semanticColors: {
            diffAdded: "#67b7a4",
            diffRemoved: "#fc6a5d"
          },
          surface: "#1f1f24",
          fonts: {
            code: "\"SFMono-Medium\""
          }
        }
      }
    };
    var f = c("lf1q");
    function g(a = "codex", b, c) {
      let g = e[a]?.[b];
      if (g == null) {
        let {
          accent: a,
          accentSource: d,
          ink: e,
          semanticColors: g,
          surface: h
        } = (0, f.c)(undefined, b, c);
        return {
          accent: a,
          accentSource: d,
          ink: e,
          semanticColors: g,
          surface: h
        };
      }
      let {
        palette: h,
        ...i
      } = g;
      return {
        ...i,
        accentSource: "custom",
        semanticColors: {
          ...d.a[b].semanticColors,
          ...i.semanticColors
        }
      };
    }
    function h(a, b, c, d = "codex", g) {
      let h = a == null ? e[d]?.[b] : undefined;
      return (0, f.c)(a ?? (h && {
        accent: h.accent,
        accentSource: "custom",
        contrast: h.contrast,
        ink: h.ink,
        semanticColors: h.semanticColors,
        surface: h.surface
      }), b, c, g);
    }
    function i(a, b, c) {
      let d;
      let f = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : "codex";
      let g = arguments.length > 4 ? arguments[4] : undefined;
      return {
        ...h(a, b, c, f, g),
        presetId: f,
        palette: (d = e[f], (d?.[b] ?? d?.[b === "light" ? "dark" : "light"])?.palette)
      };
    }
  },
  m8yg: function (a, b, c) {
    var d = c("qVBf");
    let e = {
      light: {
        accent: "#3a83f7",
        accentSource: "chatgpt",
        contrast: 45,
        fonts: {
          code: null,
          ui: null
        },
        ink: "#0d0d0d",
        opaqueWindows: true,
        semanticColors: d.a.light.semanticColors,
        surface: "#fcfcfc"
      },
      dark: {
        accent: "#3a83f7",
        accentSource: "chatgpt",
        contrast: 60,
        fonts: {
          code: null,
          ui: null
        },
        ink: "#ededed",
        opaqueWindows: true,
        semanticColors: d.a.dark.semanticColors,
        surface: "#000000"
      }
    };
    c.d(b, {}, {
      a: e
    });
  },
  pBZz: function (a, b, c) {
    let d;
    function e(a) {
      try {
        d?.(a);
      } catch {}
    }
    c.d(b, {}, {
      a: function (a, b) {
        let c = c => {
          if (/^\/spaces?(?:\/|$)/u.test(b() ?? "")) {
            a.count("codex_pages", "app_recovery_screen", {
              surface: c
            });
            a.flush?.({
              keepalive: true
            });
          }
        };
        d = c;
        return () => {
          if (d === c) {
            d = undefined;
          }
        };
      },
      b: function () {
        e("shared_page_viewer");
      },
      c: function () {
        e("app");
      }
    });
  },
  OCwh: function (a, b, c) {
    let d = `
(() => {
  const key = "finserv-email-setup";
  const token = location.hash.slice(1);
  history.replaceState(history.state, "", location.pathname + location.search);
  try {
    if (/^[A-Za-z0-9_-]{1,512}\\.[A-Za-z0-9_-]{43}$/.test(token)) {
      sessionStorage.setItem(key, JSON.stringify({token, expires: Date.now() + 1800000}));
    } else if (token) {
      sessionStorage.removeItem(key);
      return;
    }
    const saved = JSON.parse(sessionStorage.getItem(key) || "null");
    if (saved && saved.expires > Date.now() && typeof saved.token === "string") {
      window.__finservEmailSetupToken = saved.token;
      if (typeof saved.workspaceId === "string") {
        window.__finservEmailSetupWorkspace = saved.workspaceId;
      }
    } else {
      sessionStorage.removeItem(key);
    }
  } catch {
    if (/^[A-Za-z0-9_-]{1,512}\\.[A-Za-z0-9_-]{43}$/.test(token)) {
      window.__finservEmailSetupToken = token;
    }
  }
})();
`;
    c.d(b, {}, {
      a: d,
      b: function () {
        delete window.__finservEmailSetupToken;
        delete window.__finservEmailSetupWorkspace;
        try {
          sessionStorage.removeItem("finserv-email-setup");
        } catch {}
      },
      c: function (a) {
        let b = "finserv-email-setup";
        let c = JSON.parse(sessionStorage.getItem(b) ?? "null");
        if (c?.token === window.__finservEmailSetupToken && c?.token) {
          sessionStorage.setItem(b, JSON.stringify({
            ...c,
            workspaceId: a
          }));
        }
      }
    });
  },
  LLCb: function (a, b, c) {
    var d = c("niyd");
    var e = c("AApV");
    var f = c("mAOE");
    function g(a) {
      let {
        route: b
      } = a;
      return b.id;
    }
    c("X1mr");
    c.d(b, {}, {
      a: function () {
        let a;
        let b;
        let c = (0, d.c)(4);
        let h = (0, e.useContext)(f.d);
        let i = (0, e.useContext)(f.f);
        if (c[0] !== h) {
          a = () => {
            if (h == null) {
              return null;
            }
            let {
              pathname: a,
              search: b,
              key: c
            } = h.location;
            if (window.document.querySelector("script[data-deferred-home-routes]") != null) {
              return c;
            } else {
              return null;
            }
          };
          c[0] = h;
          c[1] = a;
        } else {
          a = c[1];
        }
        let [j] = (0, e.useState)(a);
        if (h == null || h.location.key !== j || i == null || typeof i.manifest.sri == "object" || h.matches.some(a => {
          let {
            route: b
          } = a;
          let c = i.manifest.routes[b.id];
          return c == null || !c.module.startsWith("/") || c.module.startsWith("//") || c.clientActionModule != null || c.clientLoaderModule != null || c.clientMiddlewareModule != null || c.hydrateFallbackModule != null;
        })) {
          return null;
        } else {
          if (c[2] !== h.matches) {
            b = h.matches.map(g);
            c[2] = h.matches;
            c[3] = b;
          } else {
            b = c[3];
          }
          return b;
        }
      }
    });
  },
  DNTV: function (a, b, c) {
    var d = c("on57");
    var e = c("L4lx");
    var f = c("ZRER");
    let g = {
      limited: "relative border-transparent text-tertiary not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover data-[state=open]:bg-secondary-ghost-hover",
      activity: "border-transparent bg-activity-control text-activity-control not-disabled:not-aria-disabled:hover:bg-activity-control-hover not-disabled:not-aria-disabled:hover:text-activity-control-active not-disabled:not-aria-disabled:data-[native-hovered=true]:bg-activity-control-hover not-disabled:not-aria-disabled:data-[native-hovered=true]:text-activity-control-active aria-pressed:bg-activity-control-hover aria-pressed:text-activity-control-active",
      activityStop: "border-transparent bg-activity-control text-activity-control not-disabled:not-aria-disabled:hover:bg-activity-stop-hover not-disabled:not-aria-disabled:hover:text-activity-control-active not-disabled:not-aria-disabled:data-[native-hovered=true]:bg-activity-stop-hover not-disabled:not-aria-disabled:data-[native-hovered=true]:text-activity-control-active",
      accent: (0, d.b)(f.a.accent, "border-transparent"),
      accentAction: (0, d.b)("border-transparent bg-(--color-background-accent-action) text-(color:--color-text-accent-action)", "not-disabled:not-aria-disabled:hover:bg-(--color-background-accent-action-hover) data-[state=open]:bg-(--color-background-accent-action-hover)", "not-disabled:not-aria-disabled:active:bg-(--color-background-accent-action-active)"),
      accentInverse: (0, d.b)(f.a.accent, "border-transparent"),
      accentSubtle: (0, d.b)(f.a.accentSubtle, "border-transparent"),
      conversationAccentSubtle: (0, d.b)(f.a.accentSubtle, f.a.conversationAccent, "border-transparent"),
      headerUpgrade: "border-transparent bg-transparent text-text-header-upgrade not-disabled:not-aria-disabled:hover:bg-background-header-upgrade-hover focus-visible:bg-background-header-upgrade-hover data-[state=open]:bg-background-header-upgrade-hover",
      upgrade: "border-transparent bg-[light-dark(var(--blue-a25),--alpha(var(--blue-100)/15%))] text-[color:light-dark(var(--blue-500),var(--blue-50))] not-disabled:not-aria-disabled:hover:bg-[light-dark(--alpha(var(--blue-400)/9%),--alpha(var(--blue-100)/20%))] data-[state=open]:bg-[light-dark(--alpha(var(--blue-400)/9%),--alpha(var(--blue-100)/20%))]",
      upgradeAccent: "border-transparent bg-[light-dark(--alpha(var(--blue-400)/9%),--alpha(var(--blue-100)/15%))] text-[color:light-dark(var(--chatgpt-blue-400),var(--chatgpt-blue-200))] not-disabled:not-aria-disabled:hover:bg-[light-dark(var(--blue-a50),--alpha(var(--blue-100)/20%))] data-[state=open]:bg-[light-dark(var(--blue-a50),--alpha(var(--blue-100)/20%))]",
      composerPrimary: "bg-composer-primary not-disabled:not-aria-disabled:hover:bg-background-composer-primary/90 data-[state=open]:bg-background-composer-primary/90 text-composer-primary border-transparent",
      composerSurface: "border-transparent bg-(--color-background-primary-soft)/90 text-default shadow-(--elevation-composer) dark:bg-surface-elevated dark:shadow-(--elevation-composer-dark) not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover data-[state=open]:bg-secondary-ghost-hover light:[:where(:root[data-codex-os=win32].electron-opaque)_&]:bg-(--color-background-primary-soft) forced-colors:shadow-none forced-colors:outline forced-colors:outline-[CanvasText]",
      cardAction: "border-subtle bg-surface-card text-default not-disabled:not-aria-disabled:active:opacity-80",
      danger: "bg-danger-soft-alpha not-disabled:not-aria-disabled:hover:bg-danger-soft-alpha-hover text-danger-soft-alpha border-transparent",
      dangerSolid: "bg-danger-solid not-disabled:not-aria-disabled:hover:bg-danger-solid/90 text-danger-solid border-transparent",
      dangerOutline: "border-danger bg-transparent text-danger not-disabled:not-aria-disabled:hover:bg-danger-solid/10",
      ghost: "text-tertiary not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover data-[state=open]:bg-secondary-ghost-hover border-transparent",
      disclosure: "border-transparent bg-transparent text-tertiary",
      blockAction: "text-tertiary not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover not-disabled:not-aria-disabled:hover:text-default data-[state=open]:bg-secondary-ghost-hover border-transparent",
      ghostAccent: "text-accent not-disabled:not-aria-disabled:hover:bg-background-accent-ghost-hover data-[state=open]:bg-background-accent-ghost-hover border-transparent",
      ghostSubtle: "text-default not-disabled:not-aria-disabled:hover:bg-background-neutral-soft-alpha data-[state=open]:bg-background-neutral-soft-alpha border-0",
      ghostAccentSubtle: "text-accent not-disabled:not-aria-disabled:hover:bg-background-accent-soft-alpha data-[state=open]:bg-background-accent-soft-alpha border-0",
      ghostOutline: "border-transparent text-tertiary not-disabled:not-aria-disabled:hover:border-default not-disabled:not-aria-disabled:hover:bg-surface not-disabled:not-aria-disabled:hover:text-default not-disabled:not-aria-disabled:hover:shadow-sm data-[state=open]:border-default data-[state=open]:bg-surface data-[state=open]:text-default data-[state=open]:shadow-sm",
      ghostSecondary: "text-secondary not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover data-[state=open]:bg-secondary-ghost-hover border-transparent",
      ghostSecondaryPillBackground: f.a.ghostSecondaryPillBackground,
      ghostDanger: "border-transparent text-default not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover not-disabled:not-aria-disabled:hover:text-danger focus-visible:bg-secondary-ghost-hover focus-visible:text-danger",
      outlineActive: "border-default bg-text/10 not-disabled:not-aria-disabled:hover:bg-text/15 data-[state=open]:bg-text/15 border",
      ghostActive: "text-default not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover data-[state=open]:bg-secondary-ghost-hover aria-pressed:bg-secondary-ghost-hover border-transparent",
      toolbar: "text-(--color-text-toolbar-action) not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover data-[state=open]:bg-secondary-ghost-hover border-transparent",
      ghostMuted: "not-disabled:not-aria-disabled:hover:bg-transparent data-[state=open]:bg-transparent hover:text-default border-transparent",
      ghostUserMessage: "text-user-message not-disabled:not-aria-disabled:hover:bg-transparent data-[state=open]:bg-transparent border-transparent",
      ghostTertiary: "text-tertiary not-disabled:not-aria-disabled:hover:bg-transparent data-[state=open]:bg-transparent not-disabled:not-aria-disabled:hover:text-default border-transparent",
      mediaSolid: "border-transparent bg-media-foreground text-media-background not-disabled:not-aria-disabled:hover:bg-media-foreground/90 data-[state=open]:bg-media-foreground/90",
      mediaSubtle: "border-media-foreground/20 bg-media-control-background text-media-foreground not-disabled:not-aria-disabled:hover:bg-media-control-hover data-[state=open]:bg-media-control-hover",
      mediaOverlay: "border-transparent bg-media-control-background text-media-foreground not-disabled:not-aria-disabled:hover:bg-media-control-hover focus:bg-media-control-hover data-[state=open]:bg-media-control-hover",
      mediaTranslucent: "border-transparent bg-media-background/20 text-media-foreground backdrop-blur-md backdrop-brightness-75 not-disabled:not-aria-disabled:hover:bg-media-background/30 focus-visible:bg-media-background/30 data-[state=open]:bg-media-background/30",
      imageSurface: "border-transparent bg-surface text-default not-disabled:not-aria-disabled:hover:bg-surface focus-visible:bg-surface data-[state=open]:bg-surface",
      outline: "border-default bg-background-neutral-soft-alpha not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover data-[state=open]:bg-secondary-ghost-hover border",
      field: "border-default bg-primary-soft text-default not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover data-[state=open]:bg-secondary-ghost-hover",
      mapSurface: "relative isolate border-transparent bg-surface text-default ring-1 ring-border after:pointer-events-none after:absolute after:inset-0 after:-z-10 after:rounded-[inherit] not-disabled:not-aria-disabled:hover:after:bg-secondary-ghost-hover data-[state=open]:after:bg-secondary-ghost-hover not-disabled:not-aria-disabled:aria-pressed:hover:after:bg-current/10 aria-pressed:bg-primary-solid aria-pressed:text-primary-solid",
      outlineSurface: "border-default bg-surface not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover data-[state=open]:bg-secondary-ghost-hover border",
      outlineSurfaceRaised: (0, d.b)(f.a.surfaceTint, "border-default bg-surface text-default shadow-sm border-hairline"),
      outlineCard: "border-button-outline bg-surface-card text-button-outline not-disabled:not-aria-disabled:hover:bg-button-outline-hover data-[state=open]:bg-button-outline-hover not-disabled:not-aria-disabled:active:opacity-80",
      conversationFollowup: "border-default bg-surface text-default shadow-sm not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover data-[state=open]:bg-secondary-ghost-hover border",
      conversationPill: "border-subtle bg-surface-card text-default shadow-card not-disabled:not-aria-disabled:hover:border-transparent not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover data-[state=open]:border-transparent data-[state=open]:bg-secondary-ghost-hover dark:border-default dark:shadow-none",
      selectTrigger: "border-default bg-surface not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover data-[state=open]:bg-surface-elevated-secondary data-[state=open]:rounded-t-2xl data-[state=open]:rounded-b-none data-[state=open]:border-b-transparent border",
      outlineGhost: "border-default bg-transparent text-default not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover data-[state=open]:bg-secondary-ghost-hover",
      outlineGhostInset: "border-transparent bg-transparent text-default inset-ring-1 inset-ring-(--color-border) not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover data-[state=open]:bg-secondary-ghost-hover",
      outlineGhostMuted: "border-default bg-transparent text-tertiary not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover data-[state=open]:bg-secondary-ghost-hover",
      outlineSubtle: "border-subtle bg-transparent text-secondary not-disabled:not-aria-disabled:hover:bg-secondary-soft data-[state=open]:bg-secondary-soft",
      surveyCard: "border-subtle bg-transparent text-default not-disabled:not-aria-disabled:not-aria-pressed:hover:bg-secondary-soft aria-pressed:bg-secondary-ghost-hover",
      selectionTile: "relative border-default bg-surface text-default not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover after:pointer-events-none after:absolute after:-inset-px after:rounded-[inherit] after:[corner-shape:inherit] aria-pressed:border-text aria-pressed:after:inset-ring-2 aria-pressed:after:inset-ring-text",
      primary: "border-default bg-primary-solid not-disabled:not-aria-disabled:hover:bg-primary-solid-hover data-[state=open]:bg-primary-solid-hover text-primary-solid",
      solidNeutral: "border-default bg-neutral-solid not-disabled:not-aria-disabled:hover:bg-text/80 data-[state=open]:bg-text/80 text-neutral-solid",
      chatgptPrimary: "border-transparent bg-primary-solid bg-clip-padding text-primary-solid not-disabled:not-aria-disabled:hover:bg-primary-solid-hover focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-text",
      shareDestination: "border-transparent bg-transparent text-secondary not-disabled:not-aria-disabled:hover:bg-transparent [&>.share-destination-icon]:bg-text/5 [&>.share-destination-icon]:text-default not-disabled:not-aria-disabled:hover:[&>.share-destination-icon]:bg-text/10 not-disabled:not-aria-disabled:active:[&>.share-destination-icon]:bg-text/10",
      secondary: "text-default bg-text/5 not-disabled:not-aria-disabled:hover:bg-text/10 data-[state=open]:bg-text/10 border-transparent",
      secondarySurface: (0, d.b)(f.a.surfaceTint, "border-default bg-surface text-default"),
      elevatedSurface: (0, d.b)(f.a.surfaceTint, "border-default bg-surface-elevated text-default"),
      tertiarySurface: "border-transparent bg-surface-tertiary text-default not-disabled:not-aria-disabled:hover:bg-surface-elevated data-[state=open]:bg-surface-elevated",
      tinted: "bg-current/10 not-disabled:not-aria-disabled:hover:bg-current/15 data-[state=open]:bg-current/15 border-transparent",
      choiceSelected: "border-transparent bg-neutral-solid bg-clip-padding text-neutral-solid not-disabled:not-aria-disabled:hover:bg-neutral-solid-hover focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-text",
      segmentedSelected: "text-default bg-segmented-selected not-disabled:not-aria-disabled:hover:bg-segmented-selected-hover data-[state=open]:bg-segmented-selected-hover border-transparent",
      segmentedInsetSelected: "border-transparent bg-surface text-default shadow-sm not-disabled:not-aria-disabled:hover:bg-surface not-disabled:not-aria-disabled:active:bg-surface data-[state=open]:bg-surface",
      segmentedFormSelected: "border-transparent bg-transparent text-default forced-colors:z-20 forced-colors:outline forced-colors:outline-[Highlight]",
      segmentedFormUnselected: "border-transparent bg-transparent text-secondary not-disabled:not-aria-disabled:hover:text-default data-[state=open]:text-default",
      segmentedFieldSelected: "border-transparent bg-surface text-default inset-ring-1 inset-ring-(--color-border) not-disabled:not-aria-disabled:hover:bg-surface not-disabled:not-aria-disabled:active:bg-surface data-[state=open]:bg-surface dark:border-default dark:bg-surface-elevated-secondary dark:bg-clip-padding dark:inset-ring-0 dark:not-disabled:not-aria-disabled:hover:bg-surface-elevated-secondary dark:not-disabled:not-aria-disabled:active:bg-surface-elevated-secondary dark:data-[state=open]:bg-surface-elevated-secondary"
    };
    let h = {
      catalogAction: "h-9 shrink-0 px-3.75 py-0 text-sm leading-none font-medium",
      catalogBack: "h-7 shrink-0 gap-1.5 px-2.25 py-0 text-sm leading-none font-medium",
      onboardingAction: "h-11.5 justify-center px-4 py-2 text-onboarding-body leading-4 font-medium",
      activityOption: "px-4 py-2 text-[14px] leading-4 font-medium",
      auth: "min-h-13 justify-center gap-2 px-5 py-3 text-base leading-6 font-medium",
      authUpsell: "min-h-11 justify-center gap-1.5 px-4 py-2 text-form-body font-medium",
      giftCard: "h-12 justify-center px-6 text-base leading-[26px] font-medium",
      compact: "h-6 px-2 py-0 text-xs leading-4",
      cardAction: "h-7 min-h-7 shrink-0 justify-center px-3 py-0 text-sm leading-5 font-medium pointer-coarse:min-h-10",
      composer: "h-token-button-composer px-(--padding-button-composer-inline,calc(var(--spacing)*2)) py-0 text-(length:--text-button-composer,var(--text-sm)) leading-(--line-height-button-composer,18px)",
      composerDictation: "h-(--spacing-token-button-composer) shrink-0 gap-0 border-0 p-0",
      composerWithBadge: "h-token-button-composer ps-2 pe-[calc((var(--spacing-token-button-composer)-var(--spacing)*5)/2-1px)] py-0 text-sm leading-[18px]",
      composerAuxiliary: "h-token-button-composer px-2 py-0 text-sm leading-[18px]",
      composerPermissions: "h-token-button-composer min-w-token-button-composer justify-center px-1.5 py-0 text-sm leading-[18px]",
      composerSm: "h-token-button-composer-sm px-1.5 py-0 text-sm leading-[18px]",
      composerSmLabel: "h-token-button-composer-sm px-2.5 py-0 text-sm leading-[18px]",
      default: "px-2 py-0.5 text-sm leading-[18px]",
      secondaryAction: "min-h-8.5 shrink-0 justify-center px-3 py-0 text-control-label",
      actionSm: "min-h-7 shrink-0 justify-center px-2.5 py-0 text-xs leading-4 font-medium pointer-coarse:min-h-10",
      sidebarOffer: "min-h-9 shrink-0 justify-center px-4 py-0 text-xs leading-5 font-medium pointer-coarse:min-h-10",
      dialog: "min-h-9 px-3 text-sm font-medium",
      dialogAction: "min-h-9 shrink-0 px-4 text-sm font-medium",
      formAction: "min-h-10.5 shrink-0 justify-center px-4 py-2 text-sm leading-5 font-medium",
      entityAction: "min-h-9 shrink-0 justify-center px-5 text-sm font-medium",
      businessProfileAction: "min-h-9 shrink-0 justify-center px-5 py-0 text-entity-action",
      responsiveDialogAction: "min-h-12 w-full shrink-0 justify-center px-6 py-3 text-base leading-6 font-medium sm:min-h-9 sm:w-auto sm:px-4 sm:py-0 sm:text-sm sm:leading-normal",
      modalPrimary: "min-h-12 justify-center border-0 px-6 py-3 text-[17px] leading-6 font-medium tracking-[-0.44px]",
      pageAction: "h-8 shrink-0 px-4 py-0 text-sm font-medium browser:h-9",
      addAction: "h-9 shrink-0 justify-center gap-1.5 border-0 ps-2 pe-4 py-0 text-sm leading-5 font-normal tracking-[-0.15px]",
      formDisclosure: "min-h-12 justify-start gap-1 border-0 px-3.5 py-0 text-form-body font-normal motion-safe:transition-[min-height] motion-safe:duration-relaxed motion-safe:ease-enter-snappy aria-expanded:min-h-10.5",
      formValue: "min-h-10 gap-2 border-0 px-0 py-0 text-form-body font-normal",
      entityRowAction: "min-h-9 shrink-0 justify-center gap-1.5 px-3 py-0 text-onboarding-body font-medium",
      recoveryAction: "min-h-9 shrink-0 justify-center px-3 text-sm leading-5 font-medium",
      panelAction: "min-h-12 shrink-0 justify-center px-8 text-sm leading-5 font-medium",
      detailAction: "min-h-10 justify-center px-4 text-base font-medium",
      setupAction: "min-h-11 justify-center px-5 text-sm font-medium",
      beaconAction: "min-h-11 justify-center px-4 text-sm font-medium",
      responsiveBeaconAction: "min-h-14 justify-center px-5 text-base font-semibold sm:min-h-11 sm:px-4 sm:text-sm sm:font-medium",
      takeoverHeroAction: "min-h-11 justify-center px-4 text-document leading-5 font-medium",
      expressiveBeaconAction: "min-h-9 justify-center px-5 text-document leading-5 font-medium",
      promotionalAction: "min-h-11.5 justify-center border-0 px-4 py-3.25 text-onboarding-body font-medium",
      promotionalLink: "min-h-9 justify-center border-0 px-0 py-2 text-onboarding-body font-semibold tracking-announcement-body underline decoration-from-font [text-underline-position:from-font]",
      workNux: "min-h-11 min-w-29 justify-center px-6 text-sm font-medium",
      workPopover: "min-h-8 justify-center px-3 text-sm font-normal",
      beaconCarousel: "h-9 min-w-30 justify-center px-4 text-sm font-medium",
      conversationFollowup: "h-10 shrink-0 px-4 py-0 text-sm leading-5",
      conversationFollowupStacked: "min-h-10 w-fit max-w-full shrink-0 justify-start px-4 py-2 text-start text-sm leading-5 [overflow-wrap:anywhere]",
      suggestedQuestion: "min-h-11 max-w-full gap-2 px-4 py-2 text-onboarding-body font-normal",
      conversationPill: "min-h-12 gap-1.5 px-4 py-3 text-base leading-5.5 font-medium",
      conversationPillAction: "min-h-9 px-3 py-0 text-base leading-5.5 font-medium",
      actionChip: "min-h-9 gap-1.5 border-0 py-2 ps-4 pe-2.5 text-[14px] leading-5 font-normal tracking-[-0.14px]",
      actionChipWithIcon: "min-h-11 gap-2 border-0 py-2 ps-2 pe-7 text-[14px] leading-5 font-normal tracking-[-0.14px] has-[>svg:last-child]:pe-2",
      paginationDot: "h-6 w-3.5 shrink-0 justify-center border-0 p-0",
      paginationSegment: "h-6 w-6 min-w-0 max-w-6 shrink justify-center border-0 p-0",
      dialogGhost: "min-h-9 gap-1.5 px-3 text-sm leading-5",
      messageChip: "min-h-(--height-token-message) gap-1.5 px-3 text-sm leading-5",
      avatarGroup: "h-full border-0 px-1 text-sm leading-5",
      avatarGroupAction: "h-full border-0 ps-0 pe-3 text-sm leading-5",
      entityHeader: "size-9 shrink-0 justify-center border-0 p-0 pointer-coarse:min-h-10 pointer-coarse:min-w-10",
      dragHandle: "h-7 w-6 shrink-0 justify-center p-0",
      formatToolbar: "h-7 border-0 px-1.5 py-0 text-sm leading-5",
      formatToolbarIcon: "size-7 shrink-0 justify-center border-0 p-0",
      field: "h-8 min-w-0 px-2 py-0 text-sm leading-4.5",
      fieldControl: "h-full w-8 shrink-0 justify-center border-0 p-0",
      fieldSegment: "h-8 min-w-0 justify-center border-0 px-2 py-0 text-sm leading-4.5 dark:border",
      icon: "electron:p-1 button-icon flex items-center justify-center p-0.5",
      iconCircle: "flex size-8 items-center justify-center p-0",
      iconCircleLg: "flex size-9 items-center justify-center p-0",
      iconTouch: "flex size-11 shrink-0 items-center justify-center p-0",
      iconCircleSm: "flex size-5 items-center justify-center p-0",
      iconLarge: "flex size-16 items-center justify-center p-0",
      iconMd: "flex size-5 items-center justify-center p-0.5 [&>svg]:icon-2xs",
      iconSm: "flex h-4 w-4 items-center justify-center p-0.5 [&>svg]:icon-2xs",
      imageToolbar: "h-9 gap-1.5 border-0 px-2 py-0 text-sm leading-5",
      imageAction: "h-9 justify-center border-0 px-3 py-0 text-sm leading-4.5 font-medium",
      imageActionIcon: "size-7 justify-center border-0 p-1",
      floatingAction: "h-14 justify-center overflow-clip border-0 px-6 py-0 text-sm leading-5 font-medium shadow-widget-inline",
      inline: "border-0 p-0",
      inputIcon: "size-9 justify-center border-0 p-0",
      inputSegment: "h-full w-10 shrink-0 justify-center border-e-border p-0",
      inputSelect: "h-full min-w-28 shrink-0 gap-2 border-0 px-3 text-sm",
      inputControl: "h-10 shrink-0 px-4 py-0 text-sm leading-5",
      formField: "h-9.5 min-w-0 px-3 py-2 text-sm leading-5 font-normal aria-invalid:border-text-danger aria-invalid:ring-2 aria-invalid:ring-text-danger/20",
      large: "px-5 py-2 text-base leading-[18px]",
      medium: "px-4 py-1.5 text-base leading-[18px]",
      menuRow: "h-7 px-2 py-0 text-xs leading-4",
      settingsSelect: "h-9 px-2 py-1 text-sm leading-none",
      settingsOption: "min-h-9 gap-2 px-2 py-2 text-sm leading-5",
      settingsAction: "h-7 px-2 py-0 text-base leading-5",
      shareDestination: "min-w-20 flex-col gap-3 border-0 p-0 text-xs max-sm:min-w-0",
      surveyOption: "gap-3 border-0 p-4 text-base leading-6 font-normal",
      surveyCard: "gap-3 p-4 text-sm leading-5 font-normal",
      selectionTile: "h-16 min-w-0 flex-col justify-center px-2 py-2 text-xs leading-4 font-normal",
      imageTile: "relative h-16 min-w-0 w-full justify-center overflow-hidden p-0",
      tabStripAction: "h-[calc(var(--spacing-token-button-composer)+6px)] px-2 py-0 text-base leading-[18px]",
      toolbar: "button-toolbar py-0 text-sm leading-[18px]",
      toolbarLabel: "button-toolbar py-0 text-sm leading-[18px]",
      conversationTitle: "h-(--spacing-token-button-composer) gap-1.5 border-0 px-conversation-title-inline py-0 text-conversation-title leading-5 font-[510]",
      headerUpsell: "h-8.5 px-3 py-0 text-sm leading-5 font-medium pointer-coarse:h-10"
    };
    let i = new Set(["auth", "authUpsell", "conversationFollowupStacked", "selectionTile", "settingsOption", "surveyCard", "surveyOption"]);
    let j = new Set(["toolbar", "compact", "medium", "dialogGhost"]);
    let k = new Set(["ghost", "ghostActive", "toolbar"]);
    let l = new Set(["actionChip", "actionChipWithIcon", "addAction", "authUpsell", "composerDictation", "conversationPill", "entityRowAction", "headerUpsell", "settingsOption", "suggestedQuestion", "surveyCard"]);
    let m = {
      full: "rounded-full",
      messageBubble: "rounded-[var(--message-bubble-radius,var(--radius-full))]",
      extraLarge: "rounded-2xl",
      large: "rounded-lg",
      small: "rounded-md"
    };
    c.d(b, {}, {
      a: function (a) {
        let {
          uniform: b = false,
          uniformAtMobile: c = false,
          unstyled: f = false,
          allowShrink: n = false,
          color: o = "primary",
          contentLayout: p = "default",
          radius: q = "default",
          size: r = "default",
          focusRing: s,
          disabledAppearance: t = "dimmed",
          className: u,
          sizingLabels: v
        } = a;
        let w = r === "default" || r === "compact";
        let x = s !== "surface" && s !== "native";
        let y = b && j.has(r) ? "rounded-lg" : (0, d.b)(e.a[r], w && "[[data-settings-panel]_&]:rounded-button-toolbar");
        return (0, d.b)("no-drag cursor-interaction items-center select-none disabled:cursor-default aria-disabled:cursor-default", s === "surface" && "focus:outline-none focus-visible:bg-secondary-ghost-hover forced-colors:focus-visible:bg-[Highlight] forced-colors:focus-visible:text-[HighlightText] forced-colors:focus-visible:forced-color-adjust-none", s === "native" && "focus-visible:outline-auto", x && o !== "chatgptPrimary" && o !== "choiceSelected" && "focus:outline-hidden", t === "dimmed" && (o === "cardAction" ? "disabled:opacity-50 aria-disabled:opacity-50" : "disabled:opacity-40 aria-disabled:opacity-40"), s !== "none" && x && "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0", i.has(r) ? "whitespace-normal" : "whitespace-nowrap", p === "balanced" ? "grid grid-cols-[1fr_auto_1fr]" : "flex", !f && [r !== "addAction" && "border", !l.has(r) && "gap-1", r === "headerUpsell" && "gap-0.75", q === "default" ? y : m[q], g[o === "segmentedInsetSelected" && r === "fieldSegment" ? "segmentedFieldSelected" : o], k.has(o) && "[[data-control-group]_&]:not-disabled:not-aria-disabled:active:bg-secondary-ghost-active", h[r], w && "[[data-settings-panel]_&]:button-toolbar [[data-settings-panel]_&]:py-0 [[data-settings-panel]_&]:text-sm [[data-settings-panel]_&]:leading-[18px]", r === "entityHeader" && o === "ghostActive" && "group-data-[transparent=true]/entity-header:not-disabled:not-aria-disabled:hover:bg-surface group-data-[transparent=true]/entity-header:focus-visible:bg-surface group-data-[transparent=true]/entity-header:data-[state=open]:bg-surface", p === "dropdown" && "pe-1"], (r === "fieldSegment" || s === "inset" || s == null && (r === "inputSegment" || r === "fieldControl")) && "focus-visible:ring-inset", n && "min-w-0", v != null && "min-w-0 max-w-full", b && "aspect-square shrink-0 items-center justify-center !px-0", c && "browser:max-md:aspect-square browser:max-md:shrink-0 browser:max-md:justify-center browser:max-md:!px-0", u);
      }
    });
  },
  L4lx: function (a, b, c) {
    c.d(b, {}, {
      a: {
        catalogAction: "rounded-full",
        catalogBack: "rounded-lg",
        onboardingAction: "rounded-full",
        activityOption: "rounded-full",
        auth: "rounded-full",
        authUpsell: "rounded-full",
        giftCard: "rounded-full",
        compact: "rounded-button-action",
        cardAction: "rounded-full",
        default: "rounded-full",
        secondaryAction: "rounded-full",
        actionSm: "rounded-full",
        sidebarOffer: "rounded-full",
        dialog: "rounded-full",
        dialogAction: "rounded-full",
        formAction: "rounded-full",
        entityAction: "rounded-full",
        businessProfileAction: "rounded-full",
        responsiveDialogAction: "rounded-full",
        modalPrimary: "rounded-full",
        pageAction: "rounded-full",
        addAction: "rounded-full",
        formDisclosure: "rounded-xl",
        formValue: "rounded-md",
        recoveryAction: "rounded-full",
        panelAction: "rounded-full",
        detailAction: "rounded-full",
        setupAction: "rounded-full",
        beaconAction: "rounded-full",
        responsiveBeaconAction: "rounded-full",
        expressiveBeaconAction: "rounded-full",
        takeoverHeroAction: "rounded-full",
        promotionalAction: "rounded-full",
        promotionalLink: "rounded-full",
        workNux: "rounded-full",
        workPopover: "rounded-full",
        beaconCarousel: "rounded-full",
        conversationFollowup: "rounded-full",
        conversationFollowupStacked: "rounded-full",
        suggestedQuestion: "rounded-full",
        conversationPill: "rounded-full",
        conversationPillAction: "rounded-full",
        actionChip: "rounded-full",
        actionChipWithIcon: "rounded-full",
        paginationDot: "rounded-full",
        paginationSegment: "rounded-full",
        dialogGhost: "rounded-button-action",
        messageChip: "rounded-button-action",
        avatarGroup: "rounded-full",
        avatarGroupAction: "rounded-full",
        entityHeader: "rounded-xl",
        entityRowAction: "rounded-full",
        dragHandle: "rounded-lg",
        formatToolbar: "rounded-md",
        formatToolbarIcon: "rounded-md",
        field: "rounded-lg",
        fieldControl: "rounded-none",
        fieldSegment: "rounded-lg",
        icon: "rounded-full electron:rounded-md",
        iconCircle: "rounded-full",
        iconCircleLg: "rounded-full",
        iconTouch: "rounded-full",
        iconCircleSm: "rounded-full",
        iconLarge: "rounded-2xl",
        iconMd: "rounded-md",
        iconSm: "rounded-md",
        inputSegment: "rounded-none",
        inputSelect: "rounded-none",
        inputControl: "rounded-xl",
        formField: "rounded-lg",
        imageToolbar: "rounded-full",
        imageAction: "rounded-lg",
        imageActionIcon: "rounded-full",
        floatingAction: "rounded-full",
        inline: "rounded-none",
        inputIcon: "rounded-s-lg rounded-e-none",
        large: "rounded-full",
        medium: "rounded-button-action",
        menuRow: "rounded-lg",
        settingsSelect: "rounded-md",
        settingsOption: "rounded-lg",
        settingsAction: "rounded-button-action",
        composer: "rounded-full",
        composerDictation: "rounded-full",
        composerWithBadge: "rounded-full",
        composerAuxiliary: "rounded-full",
        composerPermissions: "rounded-full",
        composerSm: "rounded-full",
        composerSmLabel: "rounded-full",
        shareDestination: "rounded-full",
        surveyOption: "rounded-lg",
        surveyCard: "rounded-xl",
        selectionTile: "rounded-xl",
        imageTile: "rounded-xl",
        tabStripAction: "rounded-lg",
        toolbar: "rounded-button-toolbar",
        toolbarLabel: "rounded-lg",
        conversationTitle: "rounded-[8px]",
        headerUpsell: "rounded-lg"
      }
    });
  },
  ygO2: function (a, b, c) {
    var d = c("alUj");
    var e = c("niyd");
    var f = c("on57");
    var g = c("AApV");
    var h = c("mAOE");
    var i = c("DNTV");
    var j = c("RFM5");
    var k = c("ZRER");
    function _Component4(a) {
      let b;
      let c;
      let h;
      let l;
      let m;
      let n;
      let o;
      let p;
      let q;
      let r;
      let s;
      let t;
      let u;
      let v;
      let w;
      let x;
      let y;
      let z;
      let A;
      let B;
      let C;
      let D;
      let E = (0, e.c)(67);
      if (E[0] !== a) {
        ({
          uniform: v,
          uniformAtMobile: w,
          unstyled: x,
          allowShrink: b,
          color: q,
          contentLayout: r,
          radius: o,
          size: s,
          focusRing: m,
          disabled: t,
          disabledAppearance: l,
          className: h,
          children: c,
          sizingLabels: p,
          loading: u,
          ...n
        } = a);
        E[0] = a;
        E[1] = b;
        E[2] = c;
        E[3] = h;
        E[4] = l;
        E[5] = m;
        E[6] = n;
        E[7] = o;
        E[8] = p;
        E[9] = q;
        E[10] = r;
        E[11] = s;
        E[12] = t;
        E[13] = u;
        E[14] = v;
        E[15] = w;
        E[16] = x;
      } else {
        b = E[1];
        c = E[2];
        h = E[3];
        l = E[4];
        m = E[5];
        n = E[6];
        o = E[7];
        p = E[8];
        q = E[9];
        r = E[10];
        s = E[11];
        t = E[12];
        u = E[13];
        v = E[14];
        w = E[15];
        x = E[16];
      }
      let F = q === undefined ? "primary" : q;
      let G = r === undefined ? "default" : r;
      let H = s === undefined ? "default" : s;
      let I = t !== undefined && t;
      let J = u !== undefined && u;
      if (E[17] !== b || E[18] !== c || E[19] !== h || E[20] !== F || E[21] !== G || E[22] !== I || E[23] !== l || E[24] !== m || E[25] !== J || E[26] !== n || E[27] !== o || E[28] !== H || E[29] !== p || E[30] !== v || E[31] !== w || E[32] !== x) {
        A = Symbol.for("react.early_return_sentinel");
        a: {
          let a;
          let e;
          let q;
          let r;
          y = (0, i.a)({
            color: F,
            contentLayout: G,
            focusRing: m,
            radius: o,
            size: H,
            disabledAppearance: l,
            className: h,
            uniform: v,
            uniformAtMobile: w,
            unstyled: x,
            allowShrink: b,
            sizingLabels: p
          });
          let s = H === "imageActionIcon" || H === "floatingAction" ? "icon" : "icon-xxs";
          if (E[36] !== s) {
            a = <j.a className={s} />;
            E[36] = s;
            E[37] = a;
          } else {
            a = E[37];
          }
          let t = a;
          if (E[38] !== F || E[39] !== x) {
            e = x || F !== "limited" ? null : <svg className={k.a.limitedOutline} aria-hidden={true} focusable="false"><rect x="0.5" y="0.5" width="calc(100% - 1px)" height="calc(100% - 1px)" rx="calc(var(--spacing-token-button-composer) / 2 - 0.5px)" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" /></svg>;
            E[38] = F;
            E[39] = x;
            E[40] = e;
          } else {
            e = E[40];
          }
          let u = J && t;
          let B = J && H === "icon" ? null : c;
          if (E[41] !== u || E[42] !== B || E[43] !== e) {
            q = <d.Fragment>{e}{u}{B}</d.Fragment>;
            E[41] = u;
            E[42] = B;
            E[43] = e;
            E[44] = q;
          } else {
            q = E[44];
          }
          let C = q;
          if (E[45] !== p || E[46] !== t || E[47] !== C) {
            r = p == null ? C : <span className="grid min-w-0 text-center whitespace-normal">{g.Children.map(p, a => <span className="invisible col-start-1 row-start-1 flex min-w-0 items-center justify-center gap-1" aria-hidden={true}>{t}<span className="min-w-0 break-words">{a}</span></span>)}<span className="col-start-1 row-start-1 flex min-w-0 items-center justify-center gap-1">{C}</span></span>;
            E[45] = p;
            E[46] = t;
            E[47] = C;
            E[48] = r;
          } else {
            r = E[48];
          }
          z = r;
          if (n.as === "a") {
            let a;
            let b;
            let c;
            let {
              as: e,
              renderLink: g,
              href: h,
              onClick: i,
              onAuxClick: j,
              onKeyDown: k,
              tabIndex: l,
              ...m
            } = n;
            let o = I || J;
            if (E[49] !== o || E[50] !== i) {
              a = a => {
                if (o) {
                  a.preventDefault();
                } else {
                  i?.(a);
                }
              };
              E[49] = o;
              E[50] = i;
              E[51] = a;
            } else {
              a = E[51];
            }
            if (E[52] !== o || E[53] !== j) {
              b = a => {
                if (o) {
                  a.preventDefault();
                } else {
                  j?.(a);
                }
              };
              E[52] = o;
              E[53] = j;
              E[54] = b;
            } else {
              b = E[54];
            }
            if (E[55] !== o || E[56] !== k) {
              c = a => {
                if (o) {
                  if (a.key === "Enter" || a.key === " ") {
                    a.preventDefault();
                  }
                } else {
                  k?.(a);
                }
              };
              E[55] = o;
              E[56] = k;
              E[57] = c;
            } else {
              c = E[57];
            }
            let p = {
              ...m,
              className: (0, f.b)(y, "button-link"),
              href: o ? undefined : h,
              role: o ? "link" : m.role,
              "aria-disabled": o || m["aria-disabled"],
              tabIndex: o ? -1 : l,
              children: z,
              onClick: a,
              onAuxClick: b,
              onKeyDown: c
            };
            A = g == null || o ? <a {...p}>{z}</a> : g(p);
            break a;
          }
        }
        E[17] = b;
        E[18] = c;
        E[19] = h;
        E[20] = F;
        E[21] = G;
        E[22] = I;
        E[23] = l;
        E[24] = m;
        E[25] = J;
        E[26] = n;
        E[27] = o;
        E[28] = H;
        E[29] = p;
        E[30] = v;
        E[31] = w;
        E[32] = x;
        E[33] = y;
        E[34] = z;
        E[35] = A;
      } else {
        y = E[33];
        z = E[34];
        A = E[35];
      }
      if (A !== Symbol.for("react.early_return_sentinel")) {
        return A;
      }
      if (E[58] !== n) {
        let {
          as: a,
          type: b,
          ...c
        } = n;
        C = b;
        B = c;
        E[58] = n;
        E[59] = B;
        E[60] = C;
      } else {
        B = E[59];
        C = E[60];
      }
      let K = C ?? "button";
      let L = I || J;
      if (E[61] !== y || E[62] !== z || E[63] !== B || E[64] !== K || E[65] !== L) {
        D = <button type={K} className={y} disabled={L} {...B}>{z}</button>;
        E[61] = y;
        E[62] = z;
        E[63] = B;
        E[64] = K;
        E[65] = L;
        E[66] = D;
      } else {
        D = E[66];
      }
      return D;
    }
    c("bvFy");
    c.d(b, {}, {
      a: function (a) {
        let b;
        let c = (0, e.c)(2);
        if (c[0] !== a) {
          b = <_Component4 {...a} />;
          c[0] = a;
          c[1] = b;
        } else {
          b = c[1];
        }
        return b;
      },
      b: function (a) {
        let b;
        let c = (0, e.c)(26);
        if (a.to != null) {
          let b;
          let e;
          let f;
          let g;
          let i;
          let j;
          let k;
          let m;
          let n;
          let o;
          let p;
          let q;
          if (c[0] !== a) {
            ({
              to: n,
              state: m,
              replace: k,
              relative: i,
              reloadDocument: j,
              preventScrollReset: g,
              viewTransition: o,
              discover: e,
              prefetch: f,
              ...b
            } = a);
            c[0] = a;
            c[1] = b;
            c[2] = e;
            c[3] = f;
            c[4] = g;
            c[5] = i;
            c[6] = j;
            c[7] = k;
            c[8] = m;
            c[9] = n;
            c[10] = o;
          } else {
            b = c[1];
            e = c[2];
            f = c[3];
            g = c[4];
            i = c[5];
            j = c[6];
            k = c[7];
            m = c[8];
            n = c[9];
            o = c[10];
          }
          if (c[11] !== e || c[12] !== f || c[13] !== g || c[14] !== i || c[15] !== j || c[16] !== k || c[17] !== m || c[18] !== n || c[19] !== o) {
            p = a => <h.g {...a} to={n} state={m} replace={k} relative={i} reloadDocument={j} preventScrollReset={g} viewTransition={o} discover={e} prefetch={f} />;
            c[11] = e;
            c[12] = f;
            c[13] = g;
            c[14] = i;
            c[15] = j;
            c[16] = k;
            c[17] = m;
            c[18] = n;
            c[19] = o;
            c[20] = p;
          } else {
            p = c[20];
          }
          if (c[21] !== b || c[22] !== p) {
            q = <_Component4 {...b} as="a" renderLink={p} />;
            c[21] = b;
            c[22] = p;
            c[23] = q;
          } else {
            q = c[23];
          }
          return q;
        }
        if (c[24] !== a) {
          b = <_Component4 {...a} as="a" />;
          c[24] = a;
          c[25] = b;
        } else {
          b = c[25];
        }
        return b;
      }
    });
  },
  aqd9: function (a, b, c) {
    let d = new WeakMap();
    let e = "--decorative-animation-play-state";
    c.d(b, {}, {
      a: function (a, b) {
        let c;
        if (a == null) {
          return;
        }
        if (typeof IntersectionObserver === "undefined") {
          b?.(true);
          return;
        }
        let f = a.ownerDocument;
        let g = d.get(f);
        if (g == null) {
          c = new Map();
          g = {
            observer: new IntersectionObserver(a => {
              for (let b of a) {
                c.get(b.target)?.(b.isIntersecting);
              }
            }),
            targets: c
          };
          d.set(f, g);
        }
        let h = c => {
          if (c) {
            a.style.removeProperty(e);
          } else {
            a.style.setProperty(e, "paused");
          }
          b?.(c);
        };
        h(false);
        g.targets.set(a, h);
        g.observer.observe(a);
        return () => {
          g.targets.delete(a);
          g.observer.unobserve(a);
          a.style.removeProperty(e);
          if (g.targets.size === 0) {
            g.observer.disconnect();
            d.delete(f);
          }
        };
      }
    });
  },
  ZWS5: function (a, b, c) {
    c.d(b, {}, {
      a: function () {
        if (typeof document === "undefined") {
          return "";
        } else {
          return document.documentElement?.dataset.iconSpriteUrl ?? "";
        }
      },
      b: function (a) {
        return a;
      },
      c: function (a) {
        if ("kind" in a && a.kind === "inline") {
          return a.preset;
        } else {
          return a;
        }
      }
    });
  },
  Bbed: function (a, b, c) {
    var d = c("alUj");
    var e = c("niyd");
    var f = c("AApV");
    var g = c("rBG6");
    var h = c("OKQq");
    function i(a) {
      return a().catch(async b => {
        if ((0, h.a)(b)) {
          throw b;
        }
        await new Promise(a => setTimeout(a, 200));
        return a();
      });
    }
    c.d(b, {}, {
      a: function (a) {
        let b;
        let c;
        let h;
        let {
          fallback: j = null,
          suspendToParent: k = false,
          errorFallback: l = null,
          propagateLoadError: m = false
        } = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
        function n() {
          if (b == null) {
            b = Promise.resolve().then(a).then(a => {
              c = a;
              return a;
            }).catch(a => {
              b = undefined;
              throw a;
            });
          }
          return b;
        }
        function o() {
          if (c == null) {
            return n().then(() => undefined);
          }
        }
        let p = (0, f.lazy)(async () => {
          try {
            return {
              default: await i(n)
            };
          } catch (a) {
            if (m) {
              throw a;
            }
            (0, g.b)(a instanceof Error ? a : Error("Failed to load lazy component", {
              cause: a
            }), {
              tags: {
                operation: "lazy-component-load"
              }
            });
            return {
              default: function (b) {
                if (typeof l == "function") {
                  return l(b, a);
                } else {
                  return l;
                }
              }
            };
          }
        });
        function q() {
          return c ?? p;
        }
        return Object.assign(function (a) {
          let b;
          let c;
          let g = (0, e.c)(6);
          let [_Component5] = (0, f.useState)(q);
          if (g[0] !== _Component5 || g[1] !== a) {
            b = <_Component5 {...a} />;
            g[0] = _Component5;
            g[1] = a;
            g[2] = b;
          } else {
            b = g[2];
          }
          let i = b;
          if (g[3] !== i || g[4] !== a) {
            c = k ? i : <f.Suspense fallback={typeof j == "function" ? j(a) : j}>{i}</f.Suspense>;
            g[3] = i;
            g[4] = a;
            g[5] = c;
          } else {
            c = g[5];
          }
          return c;
        }, {
          isLoaded: () => c != null,
          preload: o,
          prefetch: () => {
            if (h == null) {
              h = Promise.resolve(o()).catch(() => undefined);
            }
            return h;
          }
        });
      },
      b: i
    });
  },
  RFM5: function (a, b, c) {
    var d = c("alUj");
    var e = c("niyd");
    var f = c("on57");
    var g = c("g8S4");
    var h = c("aqd9");
    function i(a) {
      return j(a, true);
    }
    function j(a, b = false) {
      if (a == null) {
        return;
      }
      let c = a.ownerDocument;
      let d = false;
      let e = () => d && a.isConnected && !c.hidden;
      let f = () => {
        if (b) {
          a.style.animationPlayState = e() ? "running" : "paused";
        }
        if (e()) {
          queueMicrotask(() => {
            if (!e()) {
              return;
            }
            let b = a.getAnimations().find(a => a instanceof CSSAnimation && a.animationName === "spin");
            if (b?.playState === "running") {
              b.ready.then(() => {
                if (e() && !b.pending && b.playState === "running") {
                  b.startTime = 0;
                }
              }, () => {});
            }
          });
        }
      };
      let g = b => {
        if (b.target === a && b.animationName === "spin") {
          f();
        }
      };
      let i = (0, h.a)(a, a => {
        d = a;
        f();
      });
      c.addEventListener("visibilitychange", f);
      a.addEventListener("animationstart", g);
      return () => {
        d = false;
        i?.();
        if (b) {
          a.style.removeProperty("animation-play-state");
        }
        c.removeEventListener("visibilitychange", f);
        a.removeEventListener("animationstart", g);
      };
    }
    c.d(b, {}, {
      a: function (a) {
        let b;
        let c;
        let h;
        let k = (0, e.c)(11);
        let {
          as: l,
          Icon: m,
          iconAriaHidden: n,
          className: o,
          containerClassName: p,
          animateWhileUnfocused: q
        } = a;
        let _Component7 = l === undefined ? "div" : l;
        let _Component6 = m ?? g.a;
        let t = q !== undefined && q ? i : j;
        if (k[0] !== p) {
          b = (0, f.b)("inline-flex h-fit w-fit items-center justify-center leading-none contain-layout contain-paint contain-style motion-safe:animate-spin", p);
          k[0] = p;
          k[1] = b;
        } else {
          b = k[1];
        }
        if (k[2] !== _Component6 || k[3] !== o || k[4] !== n) {
          c = <_Component6 className={o} aria-hidden={n} />;
          k[2] = _Component6;
          k[3] = o;
          k[4] = n;
          k[5] = c;
        } else {
          c = k[5];
        }
        if (k[6] !== _Component7 || k[7] !== t || k[8] !== b || k[9] !== c) {
          h = <_Component7 ref={t} data-loading-indicator="" className={b}>{c}</_Component7>;
          k[6] = _Component7;
          k[7] = t;
          k[8] = b;
          k[9] = c;
          k[10] = h;
        } else {
          h = k[10];
        }
        return h;
      }
    });
  },
  ZiSI: function (a, b, c) {
    var d = c("alUj");
    var e = c("on57");
    var f = c("AApV");
    var g = c("Uokk");
    c("IO5C");
    var h = c("F2qa");
    c.d(b, {}, {
      a: function (a) {
        let {
          title: b = <g.a id="appServerCrash.recoveryTitle" defaultMessage="ChatGPT hit a snag" />,
          description: c = <p className="text-base text-secondary"><g.a id="errorRecovery.retryDescription" defaultMessage="Something went wrong. Try again to continue" /></p>,
          actions: i,
          compact: j = false,
          embedded: k = false,
          illustration: l = h,
          details: m,
          onRecoveryMount: n
        } = a;
        (0, f.useLayoutEffect)(() => {
          n?.();
        }, [n, false]);
        let o = j ? {
          heading: "h2",
          padding: "p-4",
          artwork: "size-20",
          gap: "gap-1",
          title: "text-base",
          action: "pt-2"
        } : {
          heading: "h1",
          padding: "p-6",
          artwork: "size-40 -translate-x-2",
          gap: "gap-3",
          title: "text-xl",
          action: "pt-4"
        };
        let _Component8 = o.heading;
        return <div className={(0, e.b)("flex size-full overflow-auto", !k && "bg-surface-recovery")}><div className={(0, e.b)("m-auto flex w-full max-w-4xl flex-col items-center gap-2 text-center", !k && "min-h-full", o.padding)}><div className={(0, e.b)("flex items-end", !k && "flex-1 basis-0")}><img className={(0, e.b)("object-contain select-none", o.artwork)} src={l} alt="" draggable={false} /></div><div className={(0, e.b)("flex max-w-md shrink-0 flex-col select-none", o.gap)} role="alert"><_Component8 className={(0, e.b)("font-semibold text-default", k && "text-balance", o.title)}>{b}</_Component8><div className={(0, e.b)("flex flex-col gap-3", k ? "text-center" : "text-start")}>{c}</div></div><div className={(0, e.b)("flex flex-col items-center gap-6", !k && "flex-1 basis-0")}><div className={(0, e.b)("flex flex-wrap items-center justify-center gap-3", o.action)}>{i}</div>{m}</div></div></div>;
      }
    });
  },
  H4Yu: function (a, b, c) {
    var d = c("alUj");
    var e = c("niyd");
    var f = c("AApV");
    var g = c("Uokk");
    var h = c("VXJF");
    var i = c("pBZz");
    c("rHrT");
    var j = c("WFY2");
    var k = c("ygO2");
    var l = c("ZiSI");
    var m = c("tlEu");
    function n() {}
    c.d(b, {}, {
      a: function (a) {
        let b;
        let c;
        let o;
        let p;
        let q;
        let r;
        let s;
        let t = (0, e.c)(15);
        let {
          appHostDisconnected: u
        } = a;
        let v = u !== undefined && u;
        let [w, x] = (0, f.useState)(false);
        if (t[0] !== v) {
          b = v ? <p className="text-base text-secondary"><g.a id="errorRecovery.appHostDisconnected" defaultMessage="This window lost its connection to the desktop app. Reload the window to reconnect." /></p> : undefined;
          t[0] = v;
          t[1] = b;
        } else {
          b = t[1];
        }
        if (t[2] !== v) {
          c = () => {
            x(true);
            j.a.info(v ? "desktop_recovery.reload_requested" : "root_error_boundary.retry");
            let a = new URL(m.b.getCurrentUrl());
            if (!v && a.protocol === "https:") {
              a.searchParams.set(m.a, Date.now().toString());
              m.b.replace(a.toString());
              return;
            }
            m.b.reload();
          };
          o = v ? <g.a id="errorRecovery.reloadWindow" defaultMessage="Reload window" /> : <g.a id="codex.errorBoundary.goHome" defaultMessage="Try again" />;
          t[2] = v;
          t[3] = c;
          t[4] = o;
        } else {
          c = t[3];
          o = t[4];
        }
        if (t[5] !== w || t[6] !== c || t[7] !== o) {
          p = <k.a size="large" loading={w} onClick={c}>{o}</k.a>;
          t[5] = w;
          t[6] = c;
          t[7] = o;
          t[8] = p;
        } else {
          p = t[8];
        }
        if (t[9] === Symbol.for("react.memo_cache_sentinel")) {
          q = false;
          t[9] = q;
        } else {
          q = t[9];
        }
        if (t[10] !== p) {
          r = <d.Fragment>{p}{q}</d.Fragment>;
          t[10] = p;
          t[11] = r;
        } else {
          r = t[11];
        }
        if (t[12] !== b || t[13] !== r) {
          s = <h.a defaultLocale="en-US" locale="en-US" onError={n}><l.a onRecoveryMount={i.c} description={b} actions={r} /></h.a>;
          t[12] = b;
          t[13] = r;
          t[14] = s;
        } else {
          s = t[14];
        }
        return s;
      }
    });
  },
  g5B3: function (a, b, c) {
    var d = c("ho10");
    var e = c("X1mr");
    var f = c("hZax");
    let g = "https://js.stripe.com/basil/stripe.js";
    c.d(b, {}, {
      a: g,
      b: function (a) {
        if ((0, f.d)(a, "1883649599", {
          disableExposureLog: true
        }).get("checkout_loading_perf_enabled", false)) {
          (0, d.preload)(g, {
            as: "script",
            nonce: (0, e.c)()
          });
        }
      }
    });
  },
  ibLK: function (a, b, c) {
    var d = c("niyd");
    var e = c("AApV");
    var f = c("jZDY");
    c.d(b, {}, {
      a: function (a) {
        let b;
        let c;
        let g;
        let h = (0, d.c)(5);
        let i = (0, f.a)();
        if (h[0] !== a) {
          b = () => a != null && typeof window !== "undefined" && typeof window.matchMedia == "function" && window.matchMedia(a).matches;
          h[0] = a;
          h[1] = b;
        } else {
          b = h[1];
        }
        let [j, k] = (0, e.useState)(b);
        if (h[2] !== a) {
          c = () => {
            if (a == null || typeof window === "undefined" || typeof window.matchMedia != "function") {
              return;
            }
            let b = window.matchMedia(a);
            k(b.matches);
            let c = a => {
              k(a.matches);
            };
            if (typeof b.addEventListener == "function") {
              b.addEventListener("change", c);
              return () => {
                b.removeEventListener("change", c);
              };
            } else {
              b.addListener(c);
              return () => {
                b.removeListener(c);
              };
            }
          };
          g = [a];
          h[2] = a;
          h[3] = c;
          h[4] = g;
        } else {
          c = h[3];
          g = h[4];
        }
        (0, e.useEffect)(c, g);
        return a != null && i && j;
      }
    });
  },
  OKQq: function (a, b, c) {
    c.d(b, {}, {
      a: function (a) {
        return (typeof a == "object" && a != null || typeof a == "function") && globalThis.__codexImportRetry?.failedImports.has(a) === true;
      }
    });
  },
  yC2B: function (a, b, c) {
    c.d(b, {}, {
      a: function (a) {
        let b = new Intl.Locale(a);
        if ((b.getTextInfo?.().direction ?? b.textInfo?.direction) === "rtl") {
          return "rtl";
        } else {
          return "ltr";
        }
      }
    });
  },
  v4LA: function (a, b, c) {
    var d = c("alUj");
    var e = c("niyd");
    var f = c("AApV");
    c.d(b, {}, {
      a: function (a) {
        let b;
        let c;
        let g;
        let h = () => {
          if (b == null) {
            b = Promise.resolve().then(a).then(a => ({
              default: a
            })).catch(a => {
              b = undefined;
              throw a;
            });
          }
          return b;
        };
        let i = (0, f.lazy)(h);
        function j() {
          return c ?? i;
        }
        return Object.assign(function (a) {
          let b;
          let c = (0, e.c)(3);
          let [_Component9] = (0, f.useState)(j);
          if (c[0] !== _Component9 || c[1] !== a) {
            b = <_Component9 {...a} />;
            c[0] = _Component9;
            c[1] = a;
            c[2] = b;
          } else {
            b = c[2];
          }
          return b;
        }, {
          prefetch: () => {
            if (g == null) {
              g = h().then(a => {
                let {
                  default: b
                } = a;
                c = b;
              }).catch(a => {
                g = undefined;
                throw a;
              });
            }
            return g;
          }
        });
      }
    });
  },
  Q9li: function (a, b, c) {
    let d = (0, c("H5Qk").f)({
      meetings: {
        id: "libraryNext.filters.meetings",
        defaultMessage: "Meetings"
      },
      pages: {
        id: "libraryNext.filters.pages",
        defaultMessage: "Pages"
      },
      uploaded: {
        id: "libraryNext.filters.uploaded",
        defaultMessage: "Uploaded"
      },
      generated: {
        id: "libraryNext.filters.generated",
        defaultMessage: "Generated"
      },
      images: {
        id: "libraryNext.filters.images",
        defaultMessage: "Images"
      },
      documents: {
        id: "libraryNext.filters.documents",
        defaultMessage: "Documents"
      },
      spreadsheets: {
        id: "libraryNext.filters.spreadsheets",
        defaultMessage: "Spreadsheets"
      },
      presentations: {
        id: "libraryNext.filters.presentations",
        defaultMessage: "Presentations"
      },
      pdfs: {
        id: "libraryNext.filters.pdfs",
        defaultMessage: "PDFs"
      }
    });
    c.d(b, {}, {
      a: d
    });
  },
  pCJ7: function (a, b, c) {
    c.d(b, {}, {
      a: function () {
        let a = document.documentElement.dataset.codexCliVersion;
        if (a == null) {
          throw Error("Missing Codex CLI version in browser document");
        }
        return a;
      }
    });
  },
  LwKP: function (a, b, c) {
    let d = "oai-epic-launch-changed";
    let e = `
(() => {
  const key = "oai-epic-native-launch";
  let launch = null;
  try { launch = JSON.parse(sessionStorage.getItem(key) || "null"); } catch {}
  function save() {
    try {
      if (launch) sessionStorage.setItem(key, JSON.stringify(launch));
      else sessionStorage.removeItem(key);
    } catch { launch = null; }
  }
  function capture() {
    const fragment = window.location.hash;
    if (!fragment) return;
    window.history.replaceState(window.history.state, "", "/epic/launch");
    const params = new URLSearchParams(fragment.slice(1));
    const snapshot = params.get("snapshot");
    const workspace = params.get("workspace_id");
    launch = Array.from(params).length === (workspace ? 2 : 1) && (!workspace || /^[A-Za-z0-9_-]{1,128}$/.test(workspace)) && snapshot &&
      /^[A-Za-z0-9_-]{80,16384}={0,2}$/.test(snapshot)
      ? { snapshot, workspace, id: crypto.randomUUID(), messageId: null, draftId: null } : null;
    save();
  }
  if (window.location.pathname === "/epic/launch") capture();
  function pending() {
    return launch && !launch.draftId && new URLSearchParams(window.location.search).get("epic_launch") === launch.id
      ? launch.snapshot : null;
  }
  window.__oaiEpicNativeLaunch = {
    get: () => launch?.snapshot ?? null,
    workspace: () => launch?.workspace ?? null,
    destination: () => launch ? "/?surface=work&epic_launch=" + launch.id : "/epic/launch",
    pending,
    ownsMessage: (messageId) => launch?.messageId === messageId,
    metadata: (messageId, draftId) => {
      if (!launch) return;
      if (draftId != null) {
        if (launch.draftId ? launch.draftId !== draftId : !pending()) return;
        launch.draftId = draftId;
      } else if (launch.messageId !== messageId) return;
      const changed = launch.messageId !== messageId;
      launch.messageId = messageId;
      save();
      if (changed) window.dispatchEvent(new Event("${d}"));
      return launch ? { epic_launch_snapshot: launch.snapshot } : undefined;
    },
    claimAttachmentNotification: (expected) => {
      if (!launch || launch.snapshot !== expected || launch.attachmentNotified) return false;
      launch.attachmentNotified = true;
      save();
      return true;
    },
    clear: (expected) => {
      if (launch?.snapshot === expected || launch?.messageId === expected) {
        launch = null;
        save();
        window.dispatchEvent(new Event("${d}"));
      }
    }
  };
  window.addEventListener("hashchange", () => {
    if (window.location.pathname !== "/epic/launch" || !window.location.hash) return;
    capture();
    window.dispatchEvent(new Event("${d}"));
  });
})();
`;
    c.d(b, {}, {
      a: e,
      b: d,
      c: "/epic/launch"
    });
  },
  W0bA: function (a, b, c) {
    var d = c("v4LA");
    var e = c("tr2K");
    let f = (0, d.a)(async () => {
      (0, e.c)("editor_import_started");
      let {
        PageEditorContent: a
      } = await Promise.all([c.e(680612), c.e(878089), c.e(403331), c.e(577284), c.e(736201), c.e(593424), c.e(602065), c.e(344106), c.e(505159), c.e(412512), c.e(405789), c.e(264022), c.e(425075), c.e(569553), c.e(446194), c.e(490057), c.e(92262), c.e(321957), c.e(985828), c.e(854102), c.e(673131), c.e(989490), c.e(886701), c.e(666723), c.e(901368), c.e(457410), c.e(353230), c.e(741934), c.e(652500), c.e(877652), c.e(366127), c.e(277177), c.e(929380), c.e(879055), c.e(750221), c.e(730958), c.e(503379), c.e(164460), c.e(556872), c.e(145573), c.e(328912), c.e(869590), c.e(62441), c.e(285539), c.e(543588), c.e(531161), c.e(17983), c.e(887192), c.e(704615), c.e(789927), c.e(305383), c.e(762592), c.e(633784), c.e(936023), c.e(13232), c.e(706328), c.e(543362), c.e(257536), c.e(233836), c.e(924465), c.e(852567), c.e(73866), c.e(633440), c.e(947653), c.e(566019), c.e(405227), c.e(946007), c.e(69512), c.e(438350), c.e(363930)]).then(() => c("Q2s9"));
      (0, e.c)("editor_import_completed");
      return a;
    });
    let g = (0, d.a)(async () => (await Promise.all([c.e(680612), c.e(878089), c.e(403331), c.e(577284), c.e(736201), c.e(593424), c.e(602065), c.e(344106), c.e(505159), c.e(412512), c.e(405789), c.e(264022), c.e(425075), c.e(569553), c.e(446194), c.e(92262), c.e(321957), c.e(985828), c.e(989490), c.e(886701), c.e(666723), c.e(901368), c.e(457410), c.e(353230), c.e(741934), c.e(366127), c.e(277177), c.e(929380), c.e(581663), c.e(879055), c.e(164460), c.e(556872), c.e(145573), c.e(328912), c.e(869590), c.e(62441), c.e(285539), c.e(543588), c.e(531161), c.e(17983), c.e(887192), c.e(704615), c.e(789927), c.e(305383), c.e(762592), c.e(633784), c.e(13232), c.e(706328), c.e(543362), c.e(431822), c.e(924465), c.e(160975), c.e(566019), c.e(303560)]).then(() => c("Fmgq"))).SitePage);
    c.d(b, {}, {
      a: f,
      b: g,
      c: function () {
        Promise.all([Promise.all([c.e(680612), c.e(878089), c.e(403331), c.e(577284), c.e(736201), c.e(593424), c.e(602065), c.e(344106), c.e(505159), c.e(412512), c.e(405789), c.e(264022), c.e(425075), c.e(569553), c.e(418851), c.e(109308), c.e(399565), c.e(446194), c.e(490057), c.e(92262), c.e(547039), c.e(321957), c.e(985828), c.e(673131), c.e(989490), c.e(248911), c.e(832242), c.e(886701), c.e(666723), c.e(901368), c.e(457410), c.e(353230), c.e(927633), c.e(430031), c.e(741934), c.e(427461), c.e(828333), c.e(366127), c.e(277177), c.e(929380), c.e(524231), c.e(581663), c.e(948299), c.e(160608), c.e(879055), c.e(40970), c.e(723083), c.e(164460), c.e(556872), c.e(145573), c.e(328912), c.e(869590), c.e(62441), c.e(285539), c.e(543588), c.e(531161), c.e(17983), c.e(887192), c.e(704615), c.e(789927), c.e(305383), c.e(762592), c.e(633784), c.e(412992), c.e(13232), c.e(706328), c.e(543362), c.e(548464), c.e(257536), c.e(88635), c.e(431822), c.e(233836), c.e(924465), c.e(160975), c.e(852567), c.e(461549), c.e(566019), c.e(705900), c.e(405227), c.e(795883), c.e(167400)]).then(() => c("GEJe")), Promise.all([c.e(680612), c.e(878089), c.e(403331), c.e(577284), c.e(736201), c.e(593424), c.e(602065), c.e(344106), c.e(505159), c.e(412512), c.e(405789), c.e(264022), c.e(425075), c.e(569553), c.e(446194), c.e(92262), c.e(321957), c.e(985828), c.e(989490), c.e(886701), c.e(666723), c.e(901368), c.e(457410), c.e(353230), c.e(741934), c.e(366127), c.e(277177), c.e(929380), c.e(581663), c.e(879055), c.e(556872), c.e(145573), c.e(328912), c.e(869590), c.e(62441), c.e(285539), c.e(543588), c.e(531161), c.e(17983), c.e(887192), c.e(704615), c.e(789927), c.e(305383), c.e(762592), c.e(633784), c.e(13232), c.e(543362), c.e(431822), c.e(924465), c.e(160975), c.e(106526)]).then(() => c("urej")).then(a => {
          let {
            LazyPageArtifactEditor: b
          } = a;
          return b.prefetch();
        }), Promise.all([c.e(680612), c.e(878089), c.e(403331), c.e(577284), c.e(736201), c.e(593424), c.e(602065), c.e(344106), c.e(505159), c.e(412512), c.e(405789), c.e(264022), c.e(425075), c.e(569553), c.e(854102), c.e(673131), c.e(886701), c.e(652500), c.e(877652), c.e(257536), c.e(852567), c.e(73866), c.e(430186), c.e(14192)]).then(() => c("N4Mu")), Promise.all([c.e(878089), c.e(577284), c.e(593424), c.e(602065), c.e(344106), c.e(505159), c.e(412512), c.e(405789), c.e(264022), c.e(425075), c.e(886701)]).then(() => c("e71N")).then(a => {
          let {
            VisualizationDirectiveRenderer: b
          } = a;
          return b.prefetch();
        }), window.electronBridge != null ? Promise.all([Promise.all([c.e(680612), c.e(878089), c.e(403331), c.e(577284), c.e(736201), c.e(593424), c.e(602065), c.e(344106), c.e(505159), c.e(412512), c.e(405789), c.e(264022), c.e(425075), c.e(569553), c.e(854102), c.e(673131), c.e(886701), c.e(652500), c.e(877652), c.e(257536), c.e(852567), c.e(73866), c.e(430186), c.e(428018)]).then(() => c("JJcD")), Promise.all([c.e(878089), c.e(403331), c.e(577284), c.e(593424), c.e(602065), c.e(344106), c.e(505159), c.e(412512), c.e(405789), c.e(264022), c.e(425075), c.e(418851), c.e(109308), c.e(399565), c.e(886701)]).then(() => c("QTsd")).then(a => {
          let {
            SharedVisualizationFramesGate: b
          } = a;
          return b.prefetch();
        })]) : undefined]).catch(() => undefined);
      },
      d: function () {
        f.prefetch().catch(() => undefined);
      }
    });
  },
  qPPq: function (a, b, c) {
    class d extends Error {
      reason;
      constructor(a, b) {
        super(`page_generation_${a}`, b);
        this.reason = a;
        this.name = "PageGenerationError";
      }
    }
    c.d(b, {}, {
      a: class extends d {
        constructor() {
          super("changed");
        }
      },
      b: d,
      c: class extends Error {
        constructor() {
          super("page_generation_task_uncertain");
          this.name = "PageGenerationTaskUncertainError";
        }
      },
      d: class extends d {
        conversationId;
        constructor(a) {
          super("not-sent");
          this.conversationId = a;
        }
      }
    });
  },
  cGnG: function (a, b, c) {
    var d = c("H5Qk");
    var e = c("Q9li");
    let f = (0, d.e)({
      id: "space.list.title",
      defaultMessage: "Space"
    });
    let g = (0, d.f)({
      search: {
        id: "space.directory.search",
        defaultMessage: "Search spaces"
      },
      noMatches: {
        id: "space.directory.noMatches",
        defaultMessage: "No matching spaces"
      }
    });
    let h = {
      ...(0, d.f)({
        pages: {
          id: "space.list.pagesTab",
          defaultMessage: "Pages"
        },
        presentations: {
          id: "space.home.slidesTitle",
          defaultMessage: "Slides"
        },
        spreadsheets: {
          id: "space.home.artifactTabs.sheets",
          defaultMessage: "Sheets"
        },
        sites: {
          id: "codex.space.sites.title",
          defaultMessage: "Sites"
        }
      }),
      images: e.a.images
    };
    c.d(b, {}, {
      a: "ChatGPT Space",
      b: f,
      c: g,
      d: h
    });
  },
  ZunA: function (a, b, c) {
    c.d(b, {
      a: () => j,
      b: () => i,
      c: () => n,
      d: () => m,
      e: () => l,
      f: () => k
    });
    var d = c("qPPq");
    var e = c("rKAD");
    var f = c("jny9");
    class g {
      pageId;
      hostSessionId;
      transport;
      preview = null;
      freshRootSelection = true;
      canPreviewVisit(a) {
        return this.freshRootSelection && this.snapshot.status === "connected" && this.snapshot.connection.navigation?.visitId === a;
      }
      selectionHint = null;
      get pendingSelection() {
        return this.selectionHint;
      }
      snapshot = {
        status: "connecting"
      };
      listeners = new Set();
      messages = new Set();
      incoming = new Map();
      completed = new Set();
      viewedOperations = new Set();
      pending = new Map();
      unsubscribe;
      connection = null;
      authentication = null;
      auth = null;
      generation = new AbortController();
      attachmentId;
      prewarmAttachments = null;
      navigation;
      commentSaveRecoveries = new Map();
      constructor(a, b, c, d = null) {
        this.pageId = a;
        this.hostSessionId = b;
        this.transport = c;
        this.navigation = {
          composerAvailable: false,
          history: a === e.h ? [] : [{
            pageId: a,
            blockId: d,
            key: crypto.randomUUID()
          }],
          visitId: crypto.randomUUID(),
          active: a !== e.h
        };
        this.unsubscribe = c.subscribe(this.receive);
      }
      getSnapshot = () => this.snapshot;
      getNavigation = () => this.navigation;
      publishPrewarmReady() {
        if (this.pageId === e.h && this.prewarmAttachments == null && this.snapshot.status === "connected" && this.auth != null) {
          this.prewarmAttachments = new Set();
          this.publish({
            type: "lifecycle",
            status: "prewarmReady"
          });
        }
      }
      getPageVisit(a) {
        if (this.navigation.active && this.navigation.history.at(-1)?.pageId === a) {
          return this.navigation.visitId;
        } else {
          return undefined;
        }
      }
      getPageViewOperation(a) {
        if (a === e.h || this.transport.platform === "ios" && this.pageId !== e.h && a !== this.pageId) {
          return;
        }
        let b = this.snapshot;
        let c = this.getPageVisit(a);
        if (b.status !== "connected" || c == null || this.auth == null) {
          return "pending";
        }
        if ((this.transport.platform === "android" || this.pageId === e.h) && (a !== (b.connection.navigation?.history[0]?.pageId ?? this.pageId) || this.navigation.history.length !== 1)) {
          return;
        }
        let d = b.connection.context.pageOpenOperationId;
        if (d == null) {
          return;
        }
        let f = this.generation;
        return {
          id: d,
          claim: () => this.generation === f && this.getPageVisit(a) === c && !this.viewedOperations.has(d) && (this.viewedOperations.add(d), true)
        };
      }
      openPage(a, b, c) {
        if (!this.supports("pageNavigation")) {
          return false;
        }
        if (!this.navigation.active || c !== this.navigation.visitId) {
          return true;
        }
        let d = e.j.safeParse({
          pageId: a,
          blockId: b,
          key: crypto.randomUUID()
        });
        return !!d.success && this.navigation.history.length !== 100 && (this.changeNavigation([...this.navigation.history, d.data]), true);
      }
      recoverComment(a, b, c) {
        let d = {
          type: "commentSaveUnconfirmed",
          submittedCommentBody: c
        };
        if (this.pageId !== a || a === e.h || this.transport.platform !== "ios" && (this.snapshot.status !== "connected" || this.supports("pageNavigation") || this.getPageVisit(a) !== b)) {
          this.publishPage(a, b, d);
        } else {
          this.publish(d);
        }
      }
      publishPage(a, b, c, d) {
        return b != null && this.getPageVisit(a) === b && this.preview?.allowsLifecycle(a, b, c) !== false && this.publish({
          ...c,
          visitId: b
        }, d);
      }
      captureCommentSaveRecovery(a, b, c) {
        let d = this.navigation.history[0]?.key;
        return () => {
          if (this.transport.platform !== "android") {
            this.recoverComment(a, c, b);
          } else if (this.navigation.history[0]?.key === d) {
            this.recoverCommentSave(a, b);
          }
        };
      }
      recoverCommentSave(a, b) {
        if (this.snapshot.status === "closed") {
          return;
        }
        let c = {
          type: "commentSaveUnconfirmed",
          submittedCommentBody: b
        };
        if (a === this.pageId && (this.transport.platform !== "android" || this.navigation.active)) {
          this.publish(c);
        } else if (this.transport.platform === "android" && !this.publishPage(a, this.getPageVisit(a), c)) {
          this.commentSaveRecoveries.set(a, [...(this.commentSaveRecoveries.get(a) ?? []), b]);
        }
      }
      changeNavigation(a) {
        for (let a of this.incoming.values()) {
          a.abort();
        }
        for (let a of this.pending.values()) {
          if (a.visitId != null) {
            a.abort();
          }
        }
        this.navigation = {
          history: a,
          visitId: crypto.randomUUID(),
          active: true,
          composerAvailable: false
        };
        if (this.snapshot.status === "connected") {
          this.snapshot = {
            status: "connected",
            connection: {
              ...this.snapshot.connection,
              context: {
                ...this.snapshot.connection.context,
                bottomOverlayInset: 0
              }
            }
          };
        }
        this.publish({
          type: "navigation",
          history: a,
          visitId: this.navigation.visitId
        });
        this.notify();
        this.replay("navigation");
      }
      replay(a) {
        for (let b of this.messages) {
          b({
            protocolVersion: 1,
            type: "resume",
            reason: a,
            pageId: this.pageId,
            hostSessionId: this.hostSessionId,
            visitId: this.navigation.visitId
          });
        }
        let b = this.navigation.history.at(-1)?.pageId;
        if (b != null) {
          let a = this.commentSaveRecoveries.get(b) ?? [];
          this.commentSaveRecoveries.delete(b);
          for (let c of a) {
            this.recoverCommentSave(b, c);
          }
        }
      }
      subscribe = a => {
        this.listeners.add(a);
        return () => {
          this.listeners.delete(a);
        };
      };
      subscribeMessages(a) {
        this.messages.add(a);
        return () => {
          this.messages.delete(a);
        };
      }
      acceptCommands(a, b, c, d, e = this.pageId) {
        let f = true;
        let g = new Set();
        let h = this.subscribeMessages(h => {
          if (h.type !== a || h.requestId == null || h.sessionId !== b) {
            return;
          }
          let i = this.getPageVisit(e);
          let j = h.requestId;
          if (this.completed.has(j) || this.incoming.has(j)) {
            return;
          }
          let k = a => {
            this.publishPage(e, i, {
              type: "result",
              requestId: j,
              sessionId: b,
              ...(typeof a == "string" ? {
                outcome: a
              } : a)
            });
          };
          if (i == null || this.supports("pageNavigation") && h.visitId !== i || this.incoming.size >= 16) {
            k("cancelled");
            return;
          }
          let l = c.safeParse(h);
          if (!l.success) {
            k("unsupported");
            return;
          }
          let m = new AbortController();
          this.incoming.set(j, m);
          this.completed.add(j);
          if (this.completed.size > 100) {
            let a = this.completed.values().next().value;
            if (a != null) {
              this.completed.delete(a);
            }
          }
          let n = false;
          let o = a => {
            if (!n) {
              n = true;
              clearTimeout(p);
              this.incoming.delete(j);
              g.delete(j);
              k(a);
            }
          };
          let p = setTimeout(() => m.abort(), 60000);
          m.signal.addEventListener("abort", () => o("cancelled"), {
            once: true
          });
          try {
            let a = d(l.data, m.signal);
            if (typeof a == "string" || "outcome" in a) {
              o(a);
            } else {
              if (f) {
                g.add(j);
              } else {
                m.abort();
              }
              a.then(o, () => o("error"));
            }
          } catch {
            o("error");
          }
        });
        return () => {
          f = false;
          h();
          for (let a of g) {
            this.incoming.get(a)?.abort();
          }
        };
      }
      supports(a) {
        return this.snapshot.status === "connected" && this.snapshot.connection.capabilities.includes(a);
      }
      getAuth() {
        return this.auth;
      }
      connect() {
        if (this.connection != null) {
          return this.connection;
        }
        let a = this.generation;
        let b = this.attachmentId;
        let c = this.transport.platform === "android";
        let d = a => {
          switch (a) {
            case "pageBottomScrollInset":
            case "nativePageAndroidCommentSelectionMenu":
            case "nativePageSelectionQuote":
            case "nativePageAndroidCommentSheet":
              return c;
            case "nativePageCommentSheet":
              return !c;
            case "nativePageAndroidSelectionMenu":
              return false;
            default:
              return true;
          }
        };
        this.connection = this.request("connect", c ? e.d : e.d.extend({
          context: e.e.omit({
            bottomOverlayInset: true
          }).transform(a => ({
            ...a,
            bottomOverlayInset: 0
          }))
        }), {
          capabilities: [...e.c, "documentCollaborators", ...(this.transport.platform === "ios" && this.pageId === e.h && b == null ? ["selectionPrefetch"] : []), ...(this.transport.platform === "android" ? ["pageBottomScrollInset"] : [])].filter(d)
        }, 5000).then(async g => {
          if (a !== this.generation || g.platform !== this.transport.platform || this.snapshot.status === "closed") {
            throw Error("Native host connection is unavailable");
          }
          if (this.pageId === e.h && (!g.capabilities.includes("pageNavigation") || g.attachmentId !== b || (b == null ? g.navigation != null : g.navigation == null))) {
            throw Error("Native Page shell connection is unavailable");
          }
          let h = this.snapshot.status === "connecting" ? this.snapshot.previousConnection : null;
          if (h != null && (h.context.accountId !== g.context.accountId || h.context.userId !== g.context.userId || h.context.accountUserId !== g.context.accountUserId)) {
            throw Error("Native host identity changed");
          }
          if (this.pageId === e.h && g.navigation != null) {
            let b = this.preview?.selectionPrefetch.beforeCookieCheck(g);
            let c = await (0, f.checkBrowserPagePrewarmSession)(g.context, a.signal);
            if (a !== this.generation) {
              throw Error("Native host attachment changed");
            }
            if (!c) {
              this.publish({
                type: "lifecycle",
                status: "failed",
                visitId: g.navigation.visitId
              });
              throw Error("Prewarmed Page authentication changed");
            }
            b?.();
          }
          g.capabilities = g.capabilities.filter(d);
          if (!c) {
            g.context.bottomOverlayInset = 0;
          }
          this.freshRootSelection = this.freshRootSelection && (g.platform === "ios" || (0, e.m)(g)) && (h == null || g.attachmentId === b) && g.navigation?.history.length === 1 && g.navigation.history[0]?.key !== h?.navigation?.history[0]?.key;
          this.attachmentId = g.attachmentId;
          if (this.pageId !== e.h && g.capabilities.includes("pageNavigation") && g.navigation != null) {
            if (this.navigation.history[0]?.key !== g.navigation.history[0]?.key) {
              this.commentSaveRecoveries.clear();
            }
            this.navigation = {
              ...g.navigation,
              active: this.navigation.active,
              composerAvailable: false
            };
          }
          this.snapshot = {
            status: "connected",
            connection: g
          };
          this.notify();
          return g;
        }).catch(b => {
          if (a === this.generation) {
            this.close();
          }
          throw b;
        });
        return this.connection;
      }
      authenticate(a = false) {
        if (this.authentication != null) {
          return this.authentication;
        }
        if (!a && this.auth != null) {
          return Promise.resolve(this.auth);
        }
        let b = this.generation;
        this.authentication = this.connect().then(async c => {
          let {
            context: d
          } = c;
          if (b !== this.generation) {
            throw Error("Native host attachment changed");
          }
          let f = await this.request("session", e.b, {
            force: a
          });
          if (b !== this.generation) {
            throw Error("Native host attachment changed");
          }
          if (f.accountId !== d.accountId || f.userId !== d.userId) {
            this.close();
            throw Error("Native host identity changed");
          }
          this.auth = f;
          this.notify();
          return f;
        }).finally(() => {
          if (b === this.generation) {
            this.authentication = null;
          }
        });
        return this.authentication;
      }
      request(a, b, c = {}, d = 15000, e, f) {
        if (this.snapshot.status === "closed" || !this.navigation.active && a !== "connect" && a !== "session" || f?.aborted || this.pending.size >= 16) {
          return Promise.reject(Error("Native host request is unavailable"));
        }
        let g = crypto.randomUUID();
        return new Promise((h, i) => {
          let j = () => {
            if (m != null) {
              clearTimeout(m);
            }
            f?.removeEventListener("abort", l);
            this.pending.delete(g);
          };
          let k = () => {
            j();
            i(Error("Native host request was cancelled"));
          };
          let l = () => {
            k();
            try {
              this.publish({
                type: "cancel",
                requestId: g
              });
            } catch {}
          };
          let m = d == null ? undefined : setTimeout(l, d);
          f?.addEventListener("abort", l, {
            once: true
          });
          this.pending.set(g, {
            visitId: e,
            abort: l,
            cancel: k,
            receive: a => {
              let c = b.safeParse(a);
              if (!c.success) {
                if (a.type === "result") {
                  k();
                }
                return;
              }
              j();
              h(c.data);
            }
          });
          try {
            this.publish({
              ...c,
              type: a,
              requestId: g,
              visitId: e
            });
          } catch {
            k();
          }
        });
      }
      publish(a, b) {
        if (this.snapshot.status === "closed") {
          return false;
        }
        let c = JSON.stringify({
          ...a,
          protocolVersion: 1,
          pageId: this.pageId,
          hostSessionId: this.hostSessionId,
          attachmentId: this.attachmentId
        });
        return (b == null || !(c.length > b)) && (this.transport.send(c), true);
      }
      close() {
        if (this.snapshot.status !== "closed") {
          this.invalidateAttachment();
          for (let a of this.incoming.values()) {
            a.abort();
          }
          for (let a of this.pending.values()) {
            a.abort();
          }
          this.selectionHint = null;
          this.snapshot = {
            status: "closed"
          };
          this.navigation = {
            ...this.navigation,
            active: false,
            composerAvailable: false
          };
          this.pending.clear();
          this.commentSaveRecoveries.clear();
          this.auth = null;
          this.unsubscribe();
          this.messages.clear();
          this.notify();
        }
      }
      invalidateAttachment() {
        let a = this.generation;
        this.generation = new AbortController();
        a.abort();
      }
      notify() {
        for (let a of this.listeners) {
          a();
        }
      }
      receive = a => {
        let b;
        if (this.snapshot.status === "closed" || a.length > 1048576) {
          return;
        }
        try {
          b = JSON.parse(a);
        } catch {
          return;
        }
        let c = e.f.safeParse(b);
        if (!c.success) {
          return;
        }
        let d = c.data;
        if (d.pageId !== this.pageId || d.hostSessionId !== this.hostSessionId) {
          return;
        }
        if (d.type === "prepareSelection") {
          if (this.transport.platform !== "ios" || this.pageId !== e.h || d.attachmentId != null || d.visitId != null) {
            return;
          }
          let a = e.i.safeParse(d.selection);
          if (!a.success) {
            return;
          }
          let {
            cancelled: b,
            ...c
          } = a.data;
          if (b) {
            if ((0, e.l)(this.selectionHint, c)) {
              this.selectionHint = null;
              this.preview?.selectionPrefetch.clear();
            }
          } else if (this.snapshot.status === "connected" && this.attachmentId == null && this.supports("selectionPrefetch") && !(0, e.l)(this.selectionHint, c)) {
            this.selectionHint = c;
            this.preview?.selectionPrefetch.prepare(c, this.snapshot.connection.context);
          }
          return;
        }
        if (d.type === "cancel") {
          if (d.requestId != null) {
            this.incoming.get(d.requestId)?.abort();
          }
          return;
        }
        if (d.type === "resume") {
          if (this.pageId === e.h) {
            let a = d.attachmentId;
            if (this.prewarmAttachments == null || a == null || a.length === 0 || this.prewarmAttachments.has(a)) {
              return;
            }
            this.prewarmAttachments.add(a);
            if (this.selectionHint?.attachmentId !== a) {
              this.selectionHint = null;
              this.preview?.selectionPrefetch.clear();
            }
          }
          let a = this.snapshot.status === "connected" ? this.snapshot.connection : this.snapshot.previousConnection;
          let b = this.auth;
          this.invalidateAttachment();
          this.auth = null;
          this.authentication = null;
          for (let a of this.incoming.values()) {
            a.abort();
          }
          for (let a of this.pending.values()) {
            a.cancel();
          }
          this.freshRootSelection = true;
          this.attachmentId = d.attachmentId;
          this.navigation = {
            ...this.navigation,
            active: false,
            composerAvailable: false
          };
          this.connection = null;
          this.snapshot = {
            status: "connecting",
            previousConnection: a
          };
          this.notify();
          let c = this.generation;
          this.connect().then(async a => {
            if (c !== this.generation) {
              throw Error("Native host attachment changed");
            }
            if (b != null) {
              this.auth = b;
            } else {
              await this.authenticate();
            }
            if (c !== this.generation) {
              return;
            }
            let d = this.pageId === e.h ? a.navigation : this.navigation;
            if (d == null) {
              this.close();
            } else {
              this.navigation = {
                ...d,
                active: true,
                composerAvailable: this.navigation.composerAvailable
              };
              this.notify();
              this.selectionHint = null;
              this.preview?.selectionPrefetch.clear();
              this.replay("reattachment");
            }
          }).catch(() => {});
          return;
        }
        if (this.attachmentId != null && d.attachmentId !== this.attachmentId) {
          return;
        }
        if (d.type === "hostViewport") {
          if (this.snapshot.status !== "connected" || !this.supports("pageBottomScrollInset") || this.supports("pageNavigation") && d.visitId !== this.navigation.visitId) {
            return;
          }
          let a = e.e.shape.bottomOverlayInset.unwrap().safeParse(d.bottomOverlayInset);
          if (a.success && a.data !== this.snapshot.connection.context.bottomOverlayInset) {
            this.snapshot = {
              status: "connected",
              connection: {
                ...this.snapshot.connection,
                context: {
                  ...this.snapshot.connection.context,
                  bottomOverlayInset: a.data
                }
              }
            };
            this.notify();
          }
          return;
        }
        if (d.type === "composerAvailability") {
          let a = this.pageId !== e.h || this.navigation.active || this.snapshot.status !== "connected" ? this.navigation.visitId : this.snapshot.connection.navigation?.visitId;
          if (this.supports("nativePageComposer") && (!this.supports("pageNavigation") || d.visitId === a) && typeof d.available == "boolean" && d.available !== this.navigation.composerAvailable) {
            this.navigation = {
              ...this.navigation,
              composerAvailable: d.available
            };
            this.notify();
          }
          return;
        }
        if (d.type === "hostAppearance" && this.snapshot.status === "connected") {
          let a = e.e.shape.theme.safeParse(d.theme);
          if (a.success && a.data !== this.snapshot.connection.context.theme) {
            this.snapshot = {
              status: "connected",
              connection: {
                ...this.snapshot.connection,
                context: {
                  ...this.snapshot.connection.context,
                  theme: a.data
                }
              }
            };
            this.notify();
          }
          return;
        }
        if (d.type === "suspend") {
          this.freshRootSelection = false;
        }
        let f = this.pageId === e.h && this.attachmentId != null && !this.navigation.active;
        if (d.type === "suspend" && (f || this.supports("pageNavigation"))) {
          if (f) {
            this.invalidateAttachment();
          }
          this.selectionHint = null;
          this.preview?.selectionPrefetch.clear();
          for (let a of this.incoming.values()) {
            a.abort();
          }
          for (let a of this.pending.values()) {
            a.cancel();
          }
          this.navigation = {
            ...this.navigation,
            active: false,
            composerAvailable: false
          };
          this.notify();
          return;
        }
        if (d.type === "back" && this.supports("pageNavigation") && d.requestId != null) {
          if (this.completed.has(d.requestId)) {
            return;
          }
          this.completed.add(d.requestId);
          if (this.completed.size > 100) {
            let a = this.completed.values().next().value;
            if (a != null) {
              this.completed.delete(a);
            }
          }
          let a = this.navigation.active && d.visitId === this.navigation.visitId && this.navigation.history.length > 1;
          if (a) {
            this.changeNavigation(this.navigation.history.slice(0, -1));
          }
          this.publish({
            type: "result",
            requestId: d.requestId,
            outcome: a ? "handled" : "cancelled"
          });
          return;
        }
        if (d.requestId != null) {
          this.pending.get(d.requestId)?.receive(d);
        }
        if (this.snapshot.status === "connected") {
          for (let a of this.messages) {
            a(d);
          }
        }
      };
    }
    let h = null;
    function i() {
      if (typeof window === "undefined") {
        return null;
      }
      let a = new URLSearchParams(window.location.search);
      let b = a.get("native_session");
      let c = /^\/mobile-page\/(page_[a-f0-9]{32}|prewarm)$/.exec(window.location.pathname)?.[1];
      if (a.get("mobile_embed") !== "1" || b == null || c == null) {
        return null;
      }
      if (h != null && (h.pageId !== c || h.hostSessionId !== b)) {
        h.close();
        h = null;
      }
      if (h == null) {
        let a = function (a) {
          let b = a.PageNative;
          if (b != null) {
            return {
              platform: "android",
              send: a => b.postMessage(a),
              subscribe(a) {
                let c = b => a(b.data);
                b.onmessage = c;
                return () => {
                  if (b.onmessage === c) {
                    b.onmessage = null;
                  }
                };
              }
            };
          }
          let c = a.webkit?.messageHandlers?.PageNative;
          if (c == null) {
            return null;
          } else {
            return {
              platform: "ios",
              send: a => c.postMessage(a),
              subscribe: b => {
                a.receivePageNativeMessage = b;
                return () => {
                  if (a.receivePageNativeMessage === b) {
                    delete a.receivePageNativeMessage;
                  }
                };
              }
            };
          }
        }(window);
        if (a == null) {
          return null;
        }
        let d = new g(c, b, a, c === e.h ? null : window.location.hash.slice(1) || null);
        h = d;
        window.addEventListener("pagehide", () => {
          d.close();
          if (h === d) {
            h = null;
          }
        }, {
          once: true
        });
      }
      if (h.getSnapshot().status === "closed") {
        return null;
      } else {
        return h;
      }
    }
    function j() {
      let a = i();
      let b = a?.getSnapshot();
      let c = a?.getAuth();
      if (a != null && b?.status === "connected" && c != null) {
        return {
          ...b.connection.context,
          ...c,
          pageId: a.pageId,
          hostSessionId: a.hostSessionId
        };
      } else {
        return null;
      }
    }
    function k(a, b) {
      return a.subscribeMessages(a => {
        if (a.type === "resume") {
          b();
        }
      });
    }
    function l(a, b) {
      let c;
      let d = i();
      if (d?.getPageVisit(a) == null) {
        return () => {};
      }
      let e = document.createElement("canvas");
      e.width = e.height = 1;
      let f = e.getContext("2d");
      let g = () => {
        if (f == null) {
          return;
        }
        f.clearRect(0, 0, 1, 1);
        f.fillStyle = getComputedStyle(document.documentElement).backgroundColor;
        f.fillRect(0, 0, 1, 1);
        f.fillStyle = getComputedStyle(document.body).backgroundColor;
        f.fillRect(0, 0, 1, 1);
        let [e, g, h, i] = f.getImageData(0, 0, 1, 1).data;
        if (i !== 255) {
          return;
        }
        let j = e * 65536 + g * 256 + h;
        if (j !== c) {
          c = j;
          d.publishPage(a, b, {
            type: "appearance",
            backgroundRgb: j
          });
        }
      };
      let h = new MutationObserver(g);
      let j = {
        attributes: true,
        attributeFilter: ["class", "style", "data-theme", "data-mobile-page-platform"]
      };
      h.observe(document.documentElement, j);
      h.observe(document.body, j);
      let l = k(d, () => {
        c = undefined;
        g();
      });
      g();
      return () => {
        h.disconnect();
        l();
      };
    }
    async function m(a, b, c, f) {
      if (a.getPageVisit(b) !== c || !a.supports("nativePagePrompt") || !a.getNavigation().composerAvailable) {
        throw new d.b("unavailable");
      }
      let {
        outcome: g
      } = await a.request("startPrompt", e.k, {
        prompt: f
      }, undefined, c);
      if (g === "draftConflict") {
        throw new d.a();
      }
      if (g !== "handled") {
        throw new d.b("not-sent");
      }
    }
    async function n(a, b, c) {
      if (a != null && (a.getSnapshot().status !== "connected" || c == null || !a.getNavigation().active || c !== a.getNavigation().visitId)) {
        return "cancelled";
      }
      if (a == null || !a.supports(b.kind === "file" ? "files" : "navigation")) {
        return "unsupported";
      }
      try {
        return (await a.request("open", e.g, {
          target: b
        }, 60000, c)).outcome;
      } catch {
        if (a.getSnapshot().status === "closed") {
          return "cancelled";
        } else {
          return "error";
        }
      }
    }
  },
  rKAD: function (a, b, c) {
    var d = c("lAQI");
    let e = d.G({
      accountId: d.M().min(1),
      accountUserId: d.M().min(1),
      userId: d.M().min(1),
      appVersion: d.M().min(1),
      pageOpenOperationId: d.U().optional().catch(undefined),
      theme: d.p(["light", "dark"]),
      locale: d.M().min(1),
      bottomOverlayInset: d.F().nonnegative().default(0)
    });
    let f = d.G({
      protocolVersion: d.A(1),
      type: d.M(),
      pageId: d.M(),
      hostSessionId: d.M(),
      requestId: d.M().optional(),
      attachmentId: d.M().optional(),
      visitId: d.M().optional()
    }).loose();
    let g = d.G({
      pageId: d.M().regex(/^page_[a-f0-9]{32}$/),
      blockId: d.M().nullable().default(null),
      key: d.M().min(1)
    });
    let h = d.G({
      pageId: g.shape.pageId,
      attachmentId: d.M().min(1).max(128),
      visitId: d.M().min(1).max(128)
    }).extend({
      cancelled: d.A(true).optional()
    });
    let i = d.G({
      history: d.g(g).min(1).max(100),
      visitId: d.M().min(1)
    });
    let j = d.G({
      type: d.A("connected"),
      platform: d.p(["android", "ios"]),
      capabilities: d.g(d.M()),
      context: e,
      attachmentId: d.M().optional(),
      navigation: i.optional()
    });
    let k = d.G({
      type: d.A("session"),
      accountId: d.M().min(1),
      userId: d.M().min(1)
    });
    let l = d.G({
      type: d.A("result"),
      outcome: d.p(["handled", "unsupported", "error", "cancelled"])
    });
    let m = d.m("outcome", [l.extend({
      outcome: d.A("handled"),
      actionId: d.M().min(1)
    }), l.extend({
      outcome: d.p(["cancelled", "unsupported", "error"])
    })]);
    let n = l.extend({
      outcome: l.shape.outcome.or(d.A("draftConflict"))
    });
    c.d(b, {}, {
      a: m,
      b: k,
      c: ["loading", "readableContent", "pageNavigation", "spaceNavigation", "navigation", "files", "pageControls", "nativeDashboardData", "composerContext", "sheetsComposerContext", "sheetsComposerSelectionEvents", "nativePageComposer", "nativePagePrompt", "nativePageSelectionMenu", "nativePageAndroidCommentSelectionMenu", "nativePageAndroidCommentSheet", "nativePageSelectionAskInChat", "nativePageSelectionQuote", "nativePageImageSelectionMenu", "imagePreviewVisibility", "nativePageTitleSymbolPicker", "nativePageCommentSheet", "nativePageCommentMenu", "commentLinkReferences", "nativePageBlockMenu", "nativePageInsertMenu", "nativePageSketch", "nativePageSketchRecovery", "nativePageSketchUpload", "appearance"],
      d: j,
      e: e,
      f: f,
      g: l,
      h: "prewarm",
      i: h,
      j: g,
      k: n,
      l: function (a, b) {
        return a?.pageId === b.pageId && a.visitId === b.visitId && a.attachmentId === b.attachmentId;
      },
      m: function (a) {
        return a.platform === "android" && a.capabilities.includes("readableContent") && a.capabilities.includes("pageNavigation") && !!a.attachmentId && a.navigation != null;
      }
    });
  },
  kErH: function (a, b, c) {
    var d = c("alUj");
    var e = c("niyd");
    var f = c("v8gE");
    var g = c("AApV");
    var h = c("mAOE");
    var i = c("H4jP");
    c("uRcn");
    var j = c("YUHX");
    var k = c("L6b2");
    let l = () => null;
    let m = (0, g.createContext)(null);
    let n = g.Suspense;
    let o = f.c;
    c.d(b, {}, {
      a: function (a) {
        let b;
        let c;
        let h;
        let j = (0, e.c)(9);
        let {
          children: k,
          primary: l
        } = a;
        let n = (0, g.useContext)(m);
        let o = l ? n?.composerId : null;
        let p = o ? i.a?.tracer : undefined;
        let q = l ? n : null;
        if (j[0] !== k) {
          b = <f.a name="composer">{k}</f.a>;
          j[0] = k;
          j[1] = b;
        } else {
          b = j[1];
        }
        if (j[2] !== q || j[3] !== b) {
          c = <m.Provider value={q}>{b}</m.Provider>;
          j[2] = q;
          j[3] = b;
          j[4] = c;
        } else {
          c = j[4];
        }
        if (j[5] !== o || j[6] !== p || j[7] !== c) {
          h = <f.d tracer={p} interactionId={o}>{c}</f.d>;
          j[5] = o;
          j[6] = p;
          j[7] = c;
          j[8] = h;
        } else {
          h = j[8];
        }
        return h;
      },
      b: function (a) {
        let b;
        let c;
        let d = (0, e.c)(8);
        let {
          element: h,
          editable: j
        } = a;
        let k = (0, f.f)();
        if (d[0] !== j || d[1] !== h || d[2] !== k?.interactionId) {
          b = () => {
            let a = k?.interactionId;
            if (!a || !j || !i.a?.tracer.isActive(a)) {
              return;
            }
            let b = true;
            let c = null;
            let d = i.a.tracer.subscribe(b => {
              let {
                kind: d,
                interaction: e
              } = b;
              if (d === "interaction-ended" && e.id === a) {
                c?.disconnect();
              }
            });
            let e = () => !!b && !!i.a?.tracer.isActive(a) && !!h.isConnected && h.getAttribute("contenteditable") === "true" && h.closest("[inert], [hidden]") == null && (c?.disconnect(), i.a.composerReady(a), true);
            queueMicrotask(() => {
              if (!!b && !!i.a?.tracer.isActive(a) && !e()) {
                c = new MutationObserver(e);
                for (let a = h; a != null; a = a.parentElement) {
                  c.observe(a, {
                    attributes: true,
                    attributeFilter: ["inert", "hidden", "contenteditable"]
                  });
                }
              }
            });
            return () => {
              b = false;
              c?.disconnect();
              d();
            };
          };
          d[0] = j;
          d[1] = h;
          d[2] = k?.interactionId;
          d[3] = b;
        } else {
          b = d[3];
        }
        if (d[4] !== j || d[5] !== h || d[6] !== k) {
          c = [k, h, j];
          d[4] = j;
          d[5] = h;
          d[6] = k;
          d[7] = c;
        } else {
          c = d[7];
        }
        (0, g.useLayoutEffect)(b, c);
        return null;
      },
      c: function (a) {
        let b;
        let c;
        let d = (0, e.c)(5);
        let {
          ready: f,
          failed: h
        } = a;
        let j = (0, g.useContext)(m)?.id;
        if (d[0] !== h || d[1] !== j || d[2] !== f) {
          b = () => {
            if (j) {
              if (h) {
                i.a?.end(j, "failed", "route_error");
              } else if (f) {
                i.a?.contentReady(j);
              }
            }
          };
          c = [j, f, h];
          d[0] = h;
          d[1] = j;
          d[2] = f;
          d[3] = b;
          d[4] = c;
        } else {
          b = d[3];
          c = d[4];
        }
        (0, g.useLayoutEffect)(b, c);
        return null;
      },
      d: o,
      e: function (a) {
        let b;
        let c;
        let d = (0, e.c)(6);
        let {
          region: f,
          ready: h,
          failed: j
        } = a;
        let k = j !== undefined && j;
        let l = (0, g.useContext)(m)?.id;
        if (d[0] !== k || d[1] !== l || d[2] !== h || d[3] !== f) {
          b = () => {
            if (l && h) {
              i.a?.regionReady(l, f, k);
            }
          };
          c = [l, f, h, k];
          d[0] = k;
          d[1] = l;
          d[2] = h;
          d[3] = f;
          d[4] = b;
          d[5] = c;
        } else {
          b = d[4];
          c = d[5];
        }
        (0, g.useLayoutEffect)(b, c);
        return null;
      },
      f: n,
      g: function (a) {
        let b;
        let c;
        let g = (0, e.c)(3);
        if (g[0] === Symbol.for("react.memo_cache_sentinel")) {
          b = <f.b name="route redirect" />;
          g[0] = b;
        } else {
          b = g[0];
        }
        if (g[1] !== a) {
          c = <d.Fragment>{b}<h.l {...a} /></d.Fragment>;
          g[1] = a;
          g[2] = c;
        } else {
          c = g[2];
        }
        return c;
      },
      h: function (a) {
        let b;
        let c;
        let h;
        let i;
        let m = (0, e.c)(9);
        let {
          destinationKey: n,
          children: o
        } = a;
        if (m[0] !== n) {
          b = () => (0, k.b)(n);
          m[0] = n;
          m[1] = b;
        } else {
          b = m[1];
        }
        let p = b;
        let q = (0, g.useContext)(j.a);
        let r = (0, g.useSyncExternalStore)(k.g, p, l);
        let s = r?.locationKey == null || q?.id === r.id ? r : null;
        if (m[2] !== s) {
          c = () => s?.commit();
          h = [s];
          m[2] = s;
          m[3] = c;
          m[4] = h;
        } else {
          c = m[3];
          h = m[4];
        }
        (0, g.useLayoutEffect)(c, h);
        let t = s?.tracer;
        let u = n == null ? null : s?.id;
        if (m[5] !== o || m[6] !== t || m[7] !== u) {
          i = <f.d tracer={t} interactionId={u}>{o}</f.d>;
          m[5] = o;
          m[6] = t;
          m[7] = u;
          m[8] = i;
        } else {
          i = m[8];
        }
        return i;
      },
      i: function (a) {
        let b;
        let c;
        let i;
        let m;
        let n;
        let o = (0, e.c)(12);
        let {
          children: p
        } = a;
        let {
          pathname: q,
          key: r
        } = (0, h._)();
        if (o[0] !== q) {
          b = () => (0, k.c)(q);
          o[0] = q;
          o[1] = b;
        } else {
          b = o[1];
        }
        let s = (0, g.useSyncExternalStore)(k.g, b, l);
        let t = s?.locationKey == null || s.locationKey === r ? s : null;
        let u = (0, g.useContext)(j.a)?.id;
        let v = t?.commitAtRoute && t.id !== u ? t : null;
        if (o[2] !== v) {
          c = () => v?.commit();
          i = [v];
          o[2] = v;
          o[3] = c;
          o[4] = i;
        } else {
          c = o[3];
          i = o[4];
        }
        (0, g.useLayoutEffect)(c, i);
        let w = v?.tracer;
        let x = v?.id;
        if (o[5] !== p || o[6] !== w || o[7] !== x) {
          m = <f.d tracer={w} interactionId={x}>{p}</f.d>;
          o[5] = p;
          o[6] = w;
          o[7] = x;
          o[8] = m;
        } else {
          m = o[8];
        }
        if (o[9] !== t || o[10] !== m) {
          n = <j.a.Provider value={t}>{m}</j.a.Provider>;
          o[9] = t;
          o[10] = m;
          o[11] = n;
        } else {
          n = o[11];
        }
        return n;
      }
    });
  },
  YUHX: function (a, b, c) {
    c("v8gE");
    var d = c("AApV");
    let e = (0, d.createContext)(null);
    let f = (0, d.createContext)(false);
    c.d(b, {}, {
      a: e,
      b: f,
      c: () => null
    });
  },
  TpZC: function (a, b, c) {
    var d = c("WFY2");
    c.d(b, {}, {
      a: function (a) {
        if (a != null) {
          Promise.resolve(a).catch(a => {
            d.a.warning("Desktop action failed", {
              safe: {},
              sensitive: {
                error: a
              }
            });
          });
        }
      }
    });
  },
  pt8I: function (a, b, c) {
    var d = c("ymNn");
    let e = `window.__codexSidebarLayout=(${function (a, b) {
      let c = (a, b) => {
        let c = b.querySelector("[data-initial-dot-name]");
        if (c && typeof a == "string" && a.trim()) {
          c.textContent = a.trim() === "dot" ? "Dot" : a;
        }
        b.hidden = false;
      };
      return new Promise(d => {
        let e = setTimeout(() => d(undefined), 250);
        let f = f => {
          clearTimeout(e);
          let g = a => {
            if (f && Object.hasOwn(f, a)) {
              return f[a];
            }
            try {
              return JSON.parse(localStorage.getItem("codex:persisted-atom:" + a) ?? "null");
            } catch {
              return;
            }
          };
          let h = (a, b) => a != null && typeof a == "object" ? Reflect.get(a, b) : undefined;
          let {
            themeAccountId: i,
            themeUserId: j
          } = document.documentElement.dataset;
          let k = i && j ? JSON.stringify([i, j]) : undefined;
          let l = k ? h(g("sidebar-customization-snapshots-v2"), k) : undefined;
          let m = k && h(g("sidebar-shortcut-overflow-v2"), k);
          let n = k && g("cloud-aeon-profiles-v1:" + k);
          let o = n != null && typeof n == "object" ? Object.values(n).find(a => {
            let b = h(a, "profile");
            return h(a, "status") === "available" && h(b, "is_primary") === true && h(b, "scope") === "personal" && h(b, "status") === "active";
          }) : undefined;
          let p = h(l, "pinOverrides");
          if (l == null && i) {
            let a = g("inline-sidebar-customization-state-by-account-id-v2");
            if (h(a, "version") === 2) {
              p = h(h(a, "visibilityByAccountId"), i);
            }
          }
          let q = h(g("sidebar-custom-sections-v3"), i ?? "");
          let r = h(q, "sectionOrder");
          let s = g("projectless-sidebar-chats-first-v1");
          let t = g("sidebar-visible-recents-sections");
          let u = h(h(t, "projects"), "chatgpt");
          let v = g("sidebar-collapsed-sections-v1");
          let w = h(v, "pinned");
          let x = i ? h(g("chatgpt-sidebar-state-v2"), i) : undefined;
          let y = a => Array.isArray(a) ? a.length : undefined;
          let z = y(h(x, "pinnedConversations"));
          let A = y(h(x, "pinnedProjects"));
          let B = (z ?? 0) + (A ?? 0);
          d({
            showPrimaryDot: o == null ? undefined : c.bind(null, h(h(o, "profile"), "display_name")),
            ...a(p, m, b),
            order: Array.isArray(r) ? r.filter(a => a === "pinned" || a === "chats" || a === "threads") : [],
            recentsFirst: typeof s == "boolean" ? s : undefined,
            list: g("chatgpt-work-flat-project-sidebar-mode-v2") === "list",
            pinned: h(t, "pinned") !== false,
            pinnedCollapsed: typeof w == "boolean" ? w : B === 0,
            pinnedRows: B > 0 || z != null && A != null ? B : undefined,
            projects: typeof u == "boolean" ? u : undefined,
            chatsCollapsed: h(v, "chats") === true,
            projectsCollapsed: h(v, "threads") === true
          });
        };
        try {
          let a = indexedDB.open("codex-browser-host");
          a.onupgradeneeded = () => a.transaction?.abort();
          a.onblocked = a.onerror = () => f();
          a.onsuccess = () => {
            let b = a.result;
            try {
              let a = b.transaction("records").objectStore("records").get("codex.browser.persistedAtomState");
              a.onsuccess = () => f(a.result);
              a.onerror = () => f();
            } catch {
              f();
            } finally {
              b.close();
            }
          };
        } catch {
          f();
        }
      });
    }.toString()})(${d.a.toString()},8);`;
    let f = `(${async function (a, b) {
      let c = await b;
      if (c != null) {
        if (c.hiddenShortcuts.includes("builtin:orbit")) {
          a.hidden = true;
          return;
        }
        if (a.hasAttribute("data-has-primary-dot")) {
          a.hidden = false;
        }
        c.showPrimaryDot?.(a);
      }
    }.toString()})(document.currentScript.parentElement, window.__codexSidebarLayout);`;
    let g = `(${async function (a, b) {
      if (!b) {
        return;
      }
      a.style.visibility = "hidden";
      let c = await b;
      a.style.visibility = "";
      if (!c) {
        return;
      }
      let d = a.dataset.unifiedRecents === "true";
      let e = (d ? c.projects : undefined) ?? !c.list;
      let f = c.recentsFirst ?? a.dataset.recentsFirst === "true";
      let g = [...(c.order.includes("pinned") ? [] : ["pinned"]), ...c.order, ...(f ? ["chats", "threads"] : ["threads", "chats"])];
      for (let b of a.querySelectorAll("[data-section]")) {
        let a = b.dataset.section;
        if (a) {
          b.style.order = String(g.indexOf(a));
          if (a === "pinned") {
            let {
              pinnedRows: a
            } = c;
            if (!a || d && c.pinned === false) {
              continue;
            }
            b.hidden = false;
            b.toggleAttribute("open", !c.pinnedCollapsed);
            b.dataset.appActionSidebarSectionCollapsed = String(c.pinnedCollapsed);
            b.querySelector("summary")?.addEventListener("click", () => {
              b.dataset.toggled = "";
              b.dataset.appActionSidebarSectionCollapsed = String(b.hasAttribute("open"));
            });
            b.querySelectorAll("[data-pin-row]").forEach((b, c) => {
              b.hidden = c >= a;
            });
            continue;
          }
          b.hidden = a === "threads" && !e;
          b.toggleAttribute("data-collapsed", a === "chats" && c.chatsCollapsed || a === "threads" && c.projectsCollapsed);
        }
      }
    }.toString()})(document.currentScript.parentElement, window.__codexSidebarLayout);`;
    let h = `(${async function (a, b) {
      if (!a || !b) {
        return;
      }
      let c = "[data-initial-shortcuts] ~ ";
      a.insertRule(c + "* { visibility: hidden }");
      let {
        hiddenShortcuts: d,
        explicitShortcuts: e
      } = (await b) ?? {
        hiddenShortcuts: [],
        explicitShortcuts: []
      };
      a.deleteRule(0);
      for (let b of e ? ["[data-sidebar-destination]" + e.map(a => `:not([data-sidebar-destination="${a}"])`).join("")] : d.map(a => `[data-sidebar-destination="${a}"]`)) {
        a.insertRule(`${c}${b}, ${c}:has(> ${b}) { display: none }`);
      }
    }.toString()})(document.currentScript.previousElementSibling.sheet, window.__codexSidebarLayout);`;
    c.d(b, {}, {
      a: f,
      b: g,
      c: h,
      d: e
    });
  },
  ymNn: function (a, b, c) {
    c.d(b, {}, {
      a: function (a, b, c) {
        let d = a && typeof a == "object" ? a : {};
        let e = Object.keys(d);
        let f = /^builtin:[a-z0-9-]{1,40}$/;
        let g = e.filter(a => f.test(a) && Reflect.get(d, a) === false);
        if (b && typeof b == "object") {
          let a = Reflect.get(b, "pinOverrides");
          let c = Reflect.get(b, "ids");
          if (a && typeof a == "object" && Array.isArray(c) && Object.keys(a).length === e.length && e.every(b => Reflect.get(a, b) === Reflect.get(d, b))) {
            for (let a of c) {
              if (typeof a == "string" && f.test(a) && Reflect.get(d, a) == null) {
                g.push(a);
              }
            }
            return {
              hiddenShortcuts: g
            };
          }
        }
        let h = e.filter(a => a !== "builtin:orbit" && Reflect.get(d, a) === true);
        return {
          hiddenShortcuts: g,
          explicitShortcuts: h.length >= c ? h.filter(a => f.test(a)) : undefined
        };
      }
    });
  },
  IO5C: function (a, b, c) {
    c("GaA7");
    c("TpZC");
    c.d(b, {}, {
      a: function () {
        return false;
      },
      b: function (a) {
        return a.state?.restoredDesktopRoute === true && a.pathname.startsWith("/c/");
      },
      c: function () {}
    });
  },
  hZax: function (a, b, c) {
    var d = c("niyd");
    var e = c("AIYU");
    var f = c("xIlt");
    var g = c("AApV");
    var h = c("OMIV");
    let i = (0, g.createContext)(false);
    function j() {
      l();
      return (0, e.useStatsigClient)();
    }
    function k(a, b, c) {
      return a.getLayer(b, c);
    }
    function l(a) {
      (0, g.useContext)(i);
    }
    c.d(b, {}, {
      a: i,
      b: function (a, b) {
        return a.checkGate(b);
      },
      c: function (a, b, c) {
        return a.getExperiment(b, c);
      },
      d: k,
      e: function (a, b) {
        let c;
        let e = (0, d.c)(4);
        let {
          getDynamicConfig: f
        } = j();
        if (e[0] !== a || e[1] !== f || e[2] !== b) {
          c = f(a, b);
          e[0] = a;
          e[1] = f;
          e[2] = b;
          e[3] = c;
        } else {
          c = e[3];
        }
        return c;
      },
      f: function (a) {
        let b;
        let c = (0, d.c)(2);
        l(typeof a == "string");
        if (c[0] !== a) {
          b = typeof a == "boolean" ? a : {
            cache: "signal",
            resolve: (b, c) => h.e.resolve(b, c, a),
            scope: h.e.scope
          };
          c[0] = a;
          c[1] = b;
        } else {
          b = c[1];
        }
        return (0, f.z)(b);
      },
      g: function (a) {
        l();
        return (0, f.x)(h.h, a);
      },
      h: j,
      i: function () {
        return j().client;
      },
      j: function (a, b) {
        let c;
        let e = (0, d.c)(8);
        let {
          client: f,
          getLayer: g
        } = j();
        if (e[4] !== f || e[5] !== a || e[6] !== b) {
          c = k(f, a, b);
          e[4] = f;
          e[5] = a;
          e[6] = b;
          e[7] = c;
        } else {
          c = e[7];
        }
        return c;
      },
      k: function () {
        return j().isLoading;
      },
      l: function () {
        l();
        return (0, e.useStatsigUser)().user;
      }
    });
  },
  t7G8: function (a, b, c) {
    function d(a) {
      return `@layer theme {${["light", "dark"].map(b => {
        let c = Object.entries(a[b]).map(a => {
          let [b, c] = a;
          return `${b}:${c};`;
        }).join("\n");
        return `${b === "light" ? ":root:not([data-theme]), [data-theme=\"\"], [data-theme=\"light\"]" : "[data-theme=\"dark\"]"} {${c}}`;
      }).join("\n")}}`;
    }
    c.d(b, {}, {
      a: function (a, b) {
        let c = d(b);
        let e = a.head.querySelector("style[data-codex-app-themes]");
        if (e == null) {
          (e = a.createElement("style")).dataset.codexAppThemes = "";
          a.head.append(e);
        }
        if (e.textContent !== c) {
          e.textContent = c;
        }
        return c;
      },
      b: d
    });
  },
  B2pg: function (a, b, c) {
    c.d(b, {
      a: () => n.a,
      b: () => n.b,
      c: () => t,
      d: () => u,
      e: () => q,
      f: () => s,
      g: () => r
    });
    var d = c("R754");
    var e = c("TpwM");
    var f = c("MR1J");
    var g = c("OWDU");
    var h = c("t7G8");
    var i = c("YGYV");
    var j = c("X3Ue");
    var k = c("lJ2N");
    let l = {
      850: "#dcdcdc",
      950: "var(--gray-fixed-75)",
      975: "var(--gray-fixed-50)"
    };
    function m(a, b) {
      return `color-mix(in oklab, ${a}, oklab(from var(--wallpaper-average-color, ${a}) none a b / none) ${b}%)`;
    }
    var n = c("lf1q");
    let o = {
      "--app-color-text-foreground-tertiary": "var(--color-text-secondary)",
      "--app-color-text-button-tertiary": "var(--color-text-secondary)",
      "--app-color-icon-tertiary": "var(--app-color-icon-secondary)",
      "--color-border-button-outline": "var(--gray-fixed-400)",
      "--app-color-border-focus": "var(--app-color-text-foreground)",
      "--color-ring": "var(--app-color-text-foreground)"
    };
    let p = new WeakMap();
    function q(a, b, c, d) {
      return (0, g.b)(a, b, "browser", d, c == null ? undefined : (0, e.b)(c, b).accent);
    }
    function r(a, b, c = "codex", d) {
      return (0, g.c)(a, b, "browser", c, d == null ? undefined : (0, e.b)(d, b).accent);
    }
    function s(a, b, c) {
      let g = !(arguments.length > 3) || arguments[3] === undefined || arguments[3];
      let h = arguments.length > 4 && arguments[4] !== undefined && arguments[4];
      let i = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : c;
      if (arguments.length > 6) {
        arguments[6];
      }
      let k = void a.accentSource;
      let l = a.accentSource === "chatgpt" ? (0, e.b)(c ?? "default", b, g) : null;
      let m = (0, e.e)(c ?? "default") || c === "blue";
      let n = l == null ? a : {
        ...a,
        accent: l.accent
      };
      let o = (0, f.a)(n, b);
      let p = v(a, b);
      let r = {
        ...o.variables,
        "--sidebar-upgrade-rest-background": b === "light" && l != null && (0, e.e)(i ?? "default") && p ? "color-mix(in srgb, var(--blue-400) 9%, var(--white))" : "var(--codex-theme-accent-background-subtle)",
        "--sidebar-upgrade-glass-ink": l != null && m ? "var(--color-text-chat-accent-blue)" : "color-mix(in srgb, var(--codex-theme-accent-color) 46%, var(--white))",
        "--app-color-text-secondary": "initial",
        "--app-color-text-primary-solid": "initial",
        "--app-color-background-card": "initial",
        "--app-color-ads-background-secondary": "initial",
        "--app-color-ads-background-secondary-press": "initial",
        "--app-color-ads-border-medium": "initial",
        "--app-color-ads-text-primary": "initial",
        ...(p ? (0, j.b)(b) : {}),
        "--color-image-generation-accent": "var(--color-accent)",
        "--color-image-generation-text": "var(--color-text-accent)",
        "--color-image-generation-foreground": "var(--color-text-on-accent)",
        ...(h ? {
          "--app-color-background-shell": b === "light" && p ? "var(--color-surface-tertiary)" : "var(--app-color-background-surface-under)",
          "--app-shell-window-radius": "16px",
          "--app-shell-sidebar-popover-radius": "14px",
          "--suggestion-menu-border-width": "0px",
          "--suggestion-menu-shadow": "var(--elevation-composer)",
          "--popover-overlay-ring-width": "0px",
          "--shadow-popover-overlay": "var(--elevation-composer)",
          "--model-picker-overlay-shadow": "var(--elevation-composer)",
          "--model-picker-ring-width": "0px",
          "--color-background-home-suggestion-hover": "var(--color-background-composer-action-bar)"
        } : {}),
        ...(h && b === "dark" ? {
          "--app-color-background-card": "var(--color-background-composer-surface)",
          "--app-color-background-elevated-primary": "var(--color-background-composer-surface)",
          "--app-color-background-application-menu": "var(--color-background-composer-surface)",
          "--color-surface-elevated-secondary": "var(--color-background-composer-surface)",
          "--color-background-home-suggestion-hover": "var(--color-background-composer-action-bar)",
          "--color-background-panel": "var(--app-color-background-surface)",
          "--color-background-composer-action-bar": "var(--app-color-background-elevated-primary-opaque)",
          "--color-background-mode-toggle-track": "var(--app-color-background-elevated-primary-opaque)",
          "--color-background-mode-toggle-selected": "var(--color-background-composer-surface)",
          "--app-shell-sidebar-popover-background": "var(--color-background-composer-surface)",
          "--color-background-composer-surface": "var(--color-background-control-opaque)",
          "--app-shell-sidebar-divider": "var(--color-border)",
          "--app-shell-sidebar-popover-border": "var(--color-border-subtle)",
          "--color-border-overlay": "var(--color-border-strong)",
          "--shadow-dropdown-overlay": "var(--elevation-composer-dark), var(--shadow-xl)",
          "--dropdown-overlay-ring-width": "0px",
          "--suggestion-menu-border-width": "0px",
          "--suggestion-menu-shadow": "var(--elevation-composer-dark)",
          "--shadow-popover-overlay": "var(--elevation-composer-dark)",
          "--model-picker-overlay-shadow": "inset 0 0 1px 0 var(--color-border-strong), var(--shadow-xl)",
          "--model-picker-background": "var(--app-color-background-elevated-secondary-opaque)",
          "--app-shell-page-surface-shadow": "0 0 0 0.5px var(--color-border)",
          ...(p ? {
            "--app-color-background-primary-inverse": "#0e0e0e",
            "--app-color-background-surface": "var(--app-color-background-primary-inverse)",
            "--app-color-background-surface-under": "var(--app-color-background-primary-inverse)",
            "--color-background-panel": "var(--app-color-background-primary-inverse)",
            "--color-background-mode-toggle-selected": "var(--gray-200)",
            "--app-color-background-slate-elevated": "#212121",
            "--app-shell-sidebar-popover-background": "var(--app-color-background-slate-elevated)",
            "--color-background-composer-surface": "var(--gray-200)",
            "--app-shell-sidebar-divider": "var(--alpha-10)",
            "--model-picker-overlay-shadow": "inset 0 0 1px 0 var(--alpha-25), var(--shadow-xl)",
            "--model-picker-background": "var(--gray-300)",
            "--app-color-background-shell": "#000000",
            "--app-shell-page-surface-shadow": "0 0 0 0.5px rgb(255 255 255 / 15%)"
          } : {})
        } : {})
      };
      let s = r["--app-color-background-primary-inverse"] ?? a.surface;
      let t = (0, e.a)({
        theme: n,
        preset: q(undefined, b, undefined, a.presetId),
        variant: b,
        surface: s,
        selected: i,
        effectiveAccountAccent: l == null ? undefined : c ?? "default",
        contentSurface: p ? a.surface : o.surfaceUnder,
        defaultAccent: undefined
      });
      Object.assign(r, t.variables);
      if (l == null || t.personalized) {
        r["--color-unread"] = "var(--color-accent)";
      }
      if (t.personalized || k != null) {
        r["--color-button-accent"] = "var(--color-background-accent-solid)";
        r["--color-button-accent-hover"] = "var(--color-background-accent-solid-hover)";
        r["--color-button-accent-active"] = "var(--color-background-accent-solid-active)";
        r["--color-token-on-accent"] = "var(--color-text-accent-solid)";
        r["--legacy-accent-link"] = "initial";
      } else if (t.editedSurface) {
        r["--legacy-accent-link"] = "var(--color-text-accent)";
      }
      if (k != null) {
        var u;
        var w;
        let a;
        let b;
        let c;
        return {
          ...r,
          ...(u = k, w = g, a = `var(--color-chat-accent-${u})`, b = `var(--color-text-chat-accent-${u})`, c = `var(--color-text-on-chat-accent-${u}, var(--color-text-on-chat-accent))`, {
            ...d.a,
            ...(0, d.f)(a),
            "--codex-base-accent": a,
            "--color-accent": a,
            "--color-text-on-accent": c,
            "--color-background-accent-solid": a,
            "--color-background-accent-solid-hover": "var(--mobile-accent-action-hover)",
            "--color-background-accent-solid-active": "var(--mobile-accent-action-active)",
            "--color-text-accent-solid": c,
            "--color-text-accent": b,
            "--color-text-accent-hover": "var(--mobile-accent-text-hover)",
            "--color-text-accent-soft": b,
            "--color-ring-accent": b,
            "--color-border-accent-outline": b,
            "--link-primary-text-color": b,
            "--link-primary-text-color-hover": "var(--mobile-accent-text-hover)",
            "--app-color-background-accent": "var(--color-background-accent-soft-alpha)",
            "--app-color-background-accent-hover": "var(--color-background-accent-soft-alpha-hover)",
            "--app-color-background-accent-active": "var(--color-background-accent-soft-alpha-active)",
            "--app-color-border-focus": b,
            "--app-color-icon-accent": b,
            "--app-color-text-accent": b,
            "--color-background-composer-primary": a,
            "--color-text-composer-primary": c,
            "--color-background-text-selection": "var(--color-background-accent-soft-alpha-active)",
            "--color-background-attribution-highlight": "var(--color-background-accent-soft-alpha-hover)",
            "--sidebar-upgrade-glass-ink": b,
            "--upgrade-promotion-foreground": b,
            "--user-message-background-luminance": "initial",
            ...(w && {
              "--color-background-user-message": "var(--color-background-accent-soft-alpha)",
              "--color-text-user-message": b
            })
          })
        };
      }
      let x = l?.userMessageBackground ?? o.accentBackground;
      r["--user-message-background-luminance"] = String(function (a, b) {
        let c = a => [Number.parseInt(a.slice(1, 3), 16), Number.parseInt(a.slice(3, 5), 16), Number.parseInt(a.slice(5, 7), 16)];
        let d = /^rgb\((\d+) (\d+) (\d+) \/ (\d+)%\)$/.exec(a);
        let [e, g, h] = d ? [Number(d[1]), Number(d[2]), Number(d[3])] : c(a);
        let i = Math.round((d ? Number(d[4]) / 100 : 1) * 255) / 255;
        if (i === 1) {
          return (0, f.b)({
            red: e,
            green: g,
            blue: h
          });
        }
        let [j, k, l] = c(b);
        let m = (a, b) => Math.round(b + i * (a - b));
        return (0, f.b)({
          red: m(e, j),
          green: m(g, k),
          blue: m(h, l)
        });
      }(x, a.surface));
      return {
        ...r,
        "--color-background-composer-primary": l?.submitBackground ?? a.accent,
        "--color-text-composer-primary": l?.submitText ?? "var(--color-text-on-accent)",
        "--color-background-user-message": x,
        "--color-text-user-message": l?.userMessageText ?? a.ink,
        "--color-background-text-selection": l?.selection ?? o.accentBackgroundActive,
        "--color-background-attribution-highlight": l?.attributionHighlight ?? o.accentBackgroundActive,
        ...(l == null ? {} : {
          "--app-color-background-accent": l.soft,
          "--app-color-background-accent-active": l.soft,
          "--app-color-background-accent-hover": l.soft,
          "--app-color-border-focus": l.accent,
          "--app-color-icon-accent": l.text,
          "--app-color-text-accent": l.text,
          "--upgrade-promotion-foreground": b === "light" && m ? "var(--codex-theme-accent-color)" : "var(--codex-theme-accent-text)"
        })
      };
    }
    function t(a, b, c, d) {
      let e = !(arguments.length > 4) || arguments[4] === undefined || arguments[4];
      a.dataset.theme = c;
      if (a === a.ownerDocument.documentElement) {
        a.dataset.appearancePreset = b.presetId ?? "codex";
      }
      a.classList.toggle("chatgpt-theme", v(b, c));
      let f = s(b, c, d, e);
      for (let b of Object.keys(p.get(a) ?? {})) {
        if (!(b in f)) {
          a.style.removeProperty(b);
        }
      }
      (0, k.a)(a, f);
      p.set(a, f);
      return f;
    }
    function u(a, b, c, d) {
      let e = !(arguments.length > 4) || arguments[4] === undefined || arguments[4];
      let f = arguments.length > 5 && arguments[5] !== undefined && arguments[5];
      let {
        selectedChatGptAccent: g = d,
        mobileColor: j,
        cacheBrowserTheme: k = true,
        wallpaperTint: n = false,
        highContrast: p = false
      } = arguments.length > 6 && arguments[6] !== undefined ? arguments[6] : {};
      let q = a.documentElement;
      q.dataset.theme = c;
      q.dataset.accentSource = b[c].accentSource ?? "custom";
      let t = b[c].presetId ?? "codex";
      q.dataset.appearancePreset = t;
      let u = v(b[c], c);
      function w(a) {
        function c(c) {
          let h = b[c];
          let i = s((h.presetId ?? "codex") === a ? h : r(undefined, c, a, d), c, d, e, f, g, j);
          if (n && a === "codex") {
            (function (a, b) {
              let c = b === "dark" ? 2 : 1.25;
              a["--wallpaper-tint-enabled"] = "true";
              a["--wallpaper-rail-icon-color"] = m("var(--color-text-secondary-ghost)", 6.25);
              a["--wallpaper-chrome-fill"] = m(a[b === "light" ? "--app-color-background-surface-under" : "--app-color-background-editor-opaque"], 2.5);
              let d = m(a["--app-color-background-surface"], 2.5);
              a["--app-shell-sidebar-docked-background"] = `color-mix(in srgb, ${d} 50%, transparent)`;
              a["--wallpaper-sidebar-text"] = m("var(--app-color-text-foreground)", 6.25);
              if (a["--app-color-text-secondary"] === "initial") {
                a["--app-color-text-secondary"] = `color-mix(in srgb, ${a["--app-color-text-foreground"]} 65%, transparent)`;
              }
              for (let b of ["--app-color-text-secondary", "--app-color-text-foreground-secondary", "--app-color-text-foreground-tertiary"]) {
                a[b] = m(a[b], 6.25);
              }
              for (let [d, e] of Object.entries(a)) {
                if (/^--app-color-background-(editor|elevated|control|surface-under|button-tertiary)/.test(d) || d === "--color-background-composer-action-bar" || d === "--color-background-callout-surface" || b === "dark" && (d === "--app-color-background-surface" || d === "--color-background-control-opaque")) {
                  a[d] = m(e, c);
                }
              }
              for (let d of [0, 25, 50, 75, 100, 150, 200, 250, 300, 350, 400, 450, 500, 550, 600, 650, 700, 750, 800, 850, 900, 925, 950, 975, 1000]) {
                let e = `var(--gray-fixed-${d})`;
                if (b === "dark") {
                  e = l[d] ?? `var(--gray-fixed-${1000 - d})`;
                }
                a[`--gray-${d}`] = m(e, c);
              }
            })(i, c);
          }
          if (p) {
            Object.assign(i, o);
          }
          return i;
        }
        return {
          light: c("light"),
          dark: c("dark")
        };
      }
      q.classList.toggle("chatgpt-theme", u);
      let x = w(t);
      let y = (0, h.a)(a, x);
      if (k) {
        try {
          let d = b[c === "light" ? "dark" : "light"].presetId ?? "codex";
          a.defaultView?.localStorage.setItem(i.a, JSON.stringify({
            accountId: q.dataset.themeAccountId ?? null,
            userId: q.dataset.themeUserId ?? null,
            css: y,
            accountAccent: g ?? null,
            alternateCss: d === t ? undefined : (0, h.b)(w(d)),
            variant: c,
            light: {
              preset: b.light.presetId ?? "codex",
              chatGpt: v(b.light, "light")
            },
            dark: {
              preset: b.dark.presetId ?? "codex",
              chatGpt: v(b.dark, "dark")
            }
          }));
        } catch {}
      }
      return x;
    }
    function v(a, b) {
      let c = j.a[b];
      return a.contrast === c.contrast && a.ink === c.ink && a.surface === c.surface;
    }
  },
  YGYV: function (a, b, c) {
    var d = c("jtJ9");
    let e = "codex.browser.appThemes.v1";
    function f(a) {
      let {
        dataset: b
      } = a.documentElement;
      try {
        let c = a.defaultView?.localStorage.getItem(e);
        let d = c == null ? null : JSON.parse(c);
        if (d?.accountId === (b.themeAccountId ?? null) && d.userId === (b.themeUserId ?? null)) {
          return d;
        } else {
          return null;
        }
      } catch {
        return null;
      }
    }
    c.d(b, {}, {
      a: e,
      b: function (a, b) {
        let c = a.documentElement;
        if (c.dataset.theme === b) {
          return;
        }
        c.dataset.theme = b;
        let d = f(a);
        let e = d?.[b];
        let g = a.querySelector("style[data-codex-app-themes]");
        if (g == null || typeof d?.css != "string" || typeof e != "boolean" && (typeof e?.preset != "string" || typeof e.chatGpt != "boolean")) {
          return;
        }
        let h = d.variant !== b && typeof d.alternateCss == "string" ? d.alternateCss : d.css;
        if (g.textContent !== h) {
          g.textContent = h;
        }
        if (typeof e != "boolean") {
          c.dataset.appearancePreset = e.preset;
        }
        c.classList.toggle("chatgpt-theme", typeof e == "boolean" ? e : e.chatGpt);
      },
      c: function (a, b) {
        if (typeof document === "undefined" || b == null) {
          return null;
        }
        let {
          dataset: c
        } = document.documentElement;
        if (c.themeAccountId !== a || c.themeUserId !== b) {
          return null;
        }
        let e = f(document);
        if (e == null) {
          return null;
        }
        if (e.accountAccent !== undefined) {
          return d.b.find(a => a === e.accountAccent) ?? null;
        }
        let g = document.querySelector("style[data-codex-app-themes]")?.textContent;
        if (g != null && (g === e.css || g === e.alternateCss)) {
          return undefined;
        } else {
          return null;
        }
      }
    });
  },
  X3Ue: function (a, b, c) {
    var d = c("m8yg");
    c.d(b, {
      a: () => d.a
    }, {
      b: function (a) {
        let b = (b, c) => a === "dark" ? c : b;
        let c = d.a[a];
        let e = b("#5d5d5d", "#cdcdcd");
        let f = b("#8f8f8f", "#afafaf");
        let g = b(c.ink, "#ffffff");
        let h = b("#ffffff", "#303030");
        let i = b("#ffffff", "#1b1b1b");
        let j = b("#f3f3f3", "#303030");
        let k = b("#0000000d", "#ffffff1a");
        let l = b("#0000001a", "#ffffff0d");
        let m = b("#0000001a", "#ffffff26");
        let n = b("#00000026", "#ffffff33");
        let o = b("rgb(0 0 0 / 15%)", "rgb(255 255 255 / 15%)");
        let p = b("#0000000d", "#ffffff0d");
        let q = b("#ffffff", "#0d0d0d");
        return {
          "--app-color-text-secondary": e,
          "--app-color-text-primary-solid": q,
          "--app-color-background-application-menu": i,
          "--app-color-background-button-primary": c.ink,
          "--app-color-background-button-primary-active": b("#000000e5", "#ffffffe5"),
          "--app-color-background-button-primary-hover": b("#000000cc", "#ffffffcc"),
          "--app-color-background-button-primary-inactive": c.ink,
          "--app-color-background-button-secondary": j,
          "--app-color-background-button-secondary-active": l,
          "--app-color-background-button-secondary-hover": k,
          "--app-color-background-button-secondary-inactive": "transparent",
          "--app-color-background-button-tertiary": "transparent",
          "--app-color-background-button-tertiary-active": l,
          "--app-color-background-button-tertiary-hover": k,
          "--color-background-callout-surface": b("#f3f3f3", "#414141"),
          "--color-background-security-recommendation": "#f6f6f6",
          "--app-color-ads-background-secondary": b("#e8e8e8", "#303030"),
          "--app-color-ads-background-secondary-press": b("rgb(0 0 0 / 5%)", "rgb(255 255 255 / 5%)"),
          "--app-color-ads-border-medium": o,
          "--app-color-ads-text-primary": b("#0d0d0d", "#ffffff"),
          "--app-color-background-control": h,
          "--color-background-control-opaque": h,
          "--color-background-composer-action-bar": j,
          "--app-color-background-editor-opaque": b("#f9f9f9", "#212121"),
          "--app-color-background-elevated-primary": i,
          "--app-color-background-elevated-primary-opaque": i,
          "--app-color-background-elevated-secondary": j,
          "--app-color-background-elevated-secondary-opaque": j,
          "--app-color-background-elevated-tertiary-opaque": b(j, "#212121"),
          "--color-background-mode-toggle-track": b("rgb(13 13 13 / 3%)", "#131313"),
          "--color-background-mode-toggle-selected": i,
          "--color-background-panel": c.surface,
          "--app-color-background-surface": c.surface,
          "--app-color-background-card": b("#ffffff", "#212121"),
          "--app-color-background-surface-under": c.surface,
          "--app-color-border": m,
          "--app-color-border-application-menu-separator": m,
          "--app-color-border-heavy": n,
          "--app-color-border-light": p,
          "--color-border-button-outline": o,
          "--color-background-button-outline-hover": b("#f9f9f9", "#2f2f2f"),
          "--color-text-button-outline": g,
          "--color-border-mode-toggle-selected": b(m, "transparent"),
          "--app-color-foreground-application-menu": c.ink,
          "--app-color-icon-primary": c.ink,
          "--app-color-icon-secondary": e,
          "--app-color-icon-tertiary": f,
          "--app-color-simple-scrim": "#00000080",
          "--app-color-text-button-primary": q,
          "--app-color-text-button-secondary": c.ink,
          "--app-color-text-button-tertiary": f,
          "--app-color-text-foreground": c.ink,
          "--app-color-text-foreground-secondary": e,
          "--app-color-text-foreground-tertiary": f,
          "--color-text-mode-toggle-inactive": e,
          "--color-text-mode-toggle-primary": g,
          "--shadow-mode-toggle-selected": b("0 1px 6px 0 rgb(0 0 0 / 5%)", "none")
        };
      }
    });
  },
  lJ2N: function (a, b, c) {
    c.d(b, {}, {
      a: function (a, b) {
        for (let [c, d] of Object.entries(b)) {
          if (d == null) {
            if (a.style.getPropertyValue(c).length > 0) {
              a.style.removeProperty(c);
            }
            continue;
          }
          if (a.style.getPropertyValue(c) !== d) {
            a.style.setProperty(c, d);
          }
        }
      }
    });
  },
  YzYj: function (a, b, c) {
    let d = (0, c("AApV").createContext)(undefined);
    c.d(b, {}, {
      a: d
    });
  },
  jZDY: function (a, b, c) {
    var d = c("AApV");
    let e = () => () => {};
    let f = () => true;
    let g = () => false;
    c.d(b, {}, {
      a: function () {
        return (0, d.useSyncExternalStore)(e, f, g);
      }
    });
  },
  jLdQ: function (a, b, c) {
    b._resolveDeltasResponse = undefined;
    let d = c("oiJW");
    function e(a, b) {
      if (a != null) {
        a.forEach(a => {
          delete b[a];
        });
      }
    }
    b._resolveDeltasResponse = function (a, b) {
      var c;
      var f;
      var g;
      let h = (0, d._typedJsonParse)(b, "checksum", "DeltasEvaluationResponse");
      if (!h) {
        return {
          hadBadDeltaChecksum: true
        };
      }
      e((c = a, f = h, g = Object.assign(Object.assign(Object.assign({}, c), f), {
        feature_gates: Object.assign(Object.assign({}, c.feature_gates), f.feature_gates),
        layer_configs: Object.assign(Object.assign({}, c.layer_configs), f.layer_configs),
        dynamic_configs: Object.assign(Object.assign({}, c.dynamic_configs), f.dynamic_configs)
      })).deleted_gates, g.feature_gates);
      delete g.deleted_gates;
      e(g.deleted_configs, g.dynamic_configs);
      delete g.deleted_configs;
      e(g.deleted_layers, g.layer_configs);
      delete g.deleted_layers;
      let i = g;
      let j = (0, d._DJB2Object)({
        feature_gates: i.feature_gates,
        dynamic_configs: i.dynamic_configs,
        layer_configs: i.layer_configs
      }, 2);
      if (j !== h.checksumV2) {
        return {
          hadBadDeltaChecksum: true,
          badChecksum: j,
          badMergedConfigs: i,
          badFullResponse: h.deltas_full_response
        };
      } else {
        return JSON.stringify(i);
      }
    };
  },
  gZ97: function (a, b, c) {
    let d = c("oiJW");
    let e = c("aOQt");
    let f = c("gGKX");
    function g(a) {
      return {
        feature_gates: new Set(a.feature_gates),
        dynamic_configs: new Set([...a.dynamic_configs, ...a.experiments]),
        layer_configs: new Set(a.layer_configs)
      };
    }
    function h() {
      return {
        feature_gates: new Map(),
        dynamic_configs: new Map(),
        layer_configs: new Map()
      };
    }
    function i(a, b, c, d, e, f) {
      let g = k(b);
      a.forEach(a => {
        if (l(g, a)) {
          return;
        }
        let b = d(a);
        c.set(a, {
          result: b,
          details: b ? e : f
        });
      });
    }
    function j(a, b) {
      let c = k(b);
      a.forEach((b, d) => {
        if (l(c, d)) {
          a.delete(d);
        }
      });
    }
    function k(a) {
      let b = new Set(a);
      a.forEach(a => b.add((0, d._DJB2)(a)));
      return b;
    }
    function l(a, b) {
      return a.has(b) || a.has((0, d._DJB2)(b));
    }
    b.default = class {
      constructor(a, b, c = false) {
        this._sdkKey = a;
        this._options = b;
        this._liveValuesEnabled = c;
        this._valuesForExternalUse = null;
        this._values = null;
        this._source = "Uninitialized";
        this._lcut = 0;
        this._receivedAt = 0;
        this._bootstrapMetadata = null;
        this._warnings = new Set();
        this._liveState = null;
      }
      reset() {
        this._values = null;
        this._valuesForExternalUse = null;
        this._source = "Loading";
        this._lcut = 0;
        this._receivedAt = 0;
        this._loadedAt = undefined;
        this._bootstrapMetadata = null;
        this._warnings.clear();
        this._resetLiveValues();
      }
      finalize() {
        if (!this._values) {
          this._source = "NoValues";
        }
      }
      getValues() {
        return this._valuesForExternalUse;
      }
      setValues(a, b, c) {
        if (!a) {
          return false;
        }
        let i = (0, d._typedJsonParse)(a.data, "has_updates", "EvaluationResponse");
        if (i == null) {
          return false;
        }
        this._source = a.source;
        if ((i == null ? undefined : i.has_updates) !== true || (i.time ?? 0) < this._lcut) {
          return true;
        }
        this._valuesForExternalUse = (0, d._typedJsonParse)(a.data, "has_updates", "EvaluationResponse");
        this._lcut = i.time;
        this._receivedAt = a.receivedAt;
        let j = c ?? Date.now();
        this._loadedAt = j;
        if (i.response_format === "init-v2") {
          this._values = new f.V2InitializeContainer(i);
          this._resetLiveValues();
        } else {
          this._values = new e.V1InitializeContainer(i);
          let c = this._liveState;
          if ((c == null ? undefined : c.cursor) == null || i.time >= c.lcut) {
            this._seedLiveValues(i, a, b, j);
          }
        }
        this._bootstrapMetadata = this._extractBootstrapMetadata(a.source, i);
        if (a.source && i.user) {
          this._setWarningState(b, i);
        }
        d.SDKFlags.setFlags(this._sdkKey, i.sdk_flags ?? {});
        return true;
      }
      getWarnings() {
        if (this._warnings.size !== 0) {
          return Array.from(this._warnings);
        }
      }
      getGate(a) {
        let b = this._liveState;
        if (b && this._isLiveName(b.entityNames.feature_gates, a)) {
          let c = b.values.getGate(a);
          return this._getLiveDetailedStoreResult(c, b);
        }
        let c = b ? this._getRetainedLiveValue(b.retainedValues.feature_gates, a) : undefined;
        if (c) {
          return this._getRetainedLiveDetailedStoreResult(c);
        }
        let d = this._values ? this._values.getGate(a) : null;
        return this._getDetailedStoreResult(d);
      }
      getConfig(a) {
        let b = this._liveState;
        if (b && this._isLiveName(b.entityNames.dynamic_configs, a)) {
          let c = b.values.getConfig(a);
          return this._getLiveDetailedStoreResult(c, b);
        }
        let c = b ? this._getRetainedLiveValue(b.retainedValues.dynamic_configs, a) : undefined;
        if (c) {
          return this._getRetainedLiveDetailedStoreResult(c);
        }
        let d = this._values ? this._values.getConfig(a) : null;
        return this._getDetailedStoreResult(d);
      }
      getConfigList() {
        var a;
        var c;
        let e = this._liveState;
        if (!e) {
          return ((a = this._values) == null ? undefined : a.getConfigList()) ?? [];
        }
        let f = e.entityNames.dynamic_configs;
        let g = new Set(e.retainedValues.dynamic_configs.keys());
        let h = k(f);
        let i = k(g);
        let j = ((c = this._values) == null ? undefined : c.getConfigList().filter(a => !l(h, a) && !l(i, a))) ?? [];
        let m = e.values.getConfigList().filter(a => f.has(a));
        return [...new Set([...j, ...m, ...g])];
      }
      getLayer(a) {
        let b = this._liveState;
        if (b && this._isLiveName(b.entityNames.layer_configs, a)) {
          let c = b.values.getLayer(a);
          return this._getLiveDetailedStoreResult(c, b);
        }
        let c = b ? this._getRetainedLiveValue(b.retainedValues.layer_configs, a) : undefined;
        if (c) {
          return this._getRetainedLiveDetailedStoreResult(c);
        }
        let d = this._values ? this._values.getLayer(a) : null;
        return this._getDetailedStoreResult(d);
      }
      getParamStore(a) {
        let b = this._values ? this._values.getParamStore(a) : null;
        return this._getDetailedStoreResult(b);
      }
      getSource() {
        return this._source;
      }
      getExposureMapping() {
        var a;
        if ((a = this._values) == null) {
          return undefined;
        } else {
          return a.getExposureMapping();
        }
      }
      getLiveCursor() {
        let a = this._liveState;
        if ((a == null ? undefined : a.cursor) == null) {
          return {};
        } else {
          return Object.assign({
            sinceTime: a.lcut,
            previousDerivedFields: a.cursor.previousDerivedFields
          }, a.cursor.fullChecksum == null ? {} : {
            fullChecksum: a.cursor.fullChecksum
          });
        }
      }
      advanceLiveCursor(a) {
        let b = this._liveState;
        return (b == null ? undefined : b.cursor) != null && !!Number.isFinite(a) && !(a < b.lcut) && (b.lcut = a, true);
      }
      setLiveValues(a, b) {
        var c;
        var d;
        if (!this._liveValuesEnabled) {
          return false;
        }
        let f = this._liveState;
        if ((f == null ? undefined : f.cursor) != null && a.time < f.lcut) {
          return false;
        }
        let i = g(a.live_entity_names);
        let k = (f == null ? undefined : f.cursor) != null ? this._retainDroppedLiveValues(f, i) : h();
        c = k;
        d = i;
        j(c.feature_gates, d.feature_gates);
        j(c.dynamic_configs, d.dynamic_configs);
        j(c.layer_configs, d.layer_configs);
        this._liveState = {
          values: new e.V1InitializeContainer(a),
          entityNames: i,
          retainedValues: k,
          source: "Network",
          lcut: a.time,
          receivedAt: b,
          loadedAt: b,
          cursor: {
            previousDerivedFields: a.derived_fields,
            fullChecksum: a.full_checksum
          }
        };
        return true;
      }
      _extractBootstrapMetadata(a, b) {
        if (a !== "Bootstrap") {
          return null;
        }
        let c = {};
        if (b.user) {
          c.user = b.user;
        }
        if (b.sdkInfo) {
          c.generatorSDKInfo = b.sdkInfo;
        }
        c.lcut = b.time;
        return c;
      }
      _getDetailedStoreResult(a) {
        return {
          result: a,
          details: this._getDetails(a == null)
        };
      }
      _getLiveDetailedStoreResult(a, b) {
        return {
          result: a,
          details: this._getLiveDetails(a == null, b)
        };
      }
      _getRetainedLiveDetailedStoreResult(a) {
        let b = Object.assign({}, a.details);
        b.warnings &&= [...b.warnings];
        return {
          result: a.result,
          details: b
        };
      }
      _retainDroppedLiveValues(a, b) {
        var c;
        let d = {
          feature_gates: new Map((c = a.retainedValues).feature_gates),
          dynamic_configs: new Map(c.dynamic_configs),
          layer_configs: new Map(c.layer_configs)
        };
        let e = this._getLiveDetails(false, a);
        let f = this._getLiveDetails(true, a);
        i(a.entityNames.feature_gates, b.feature_gates, d.feature_gates, b => a.values.getGate(b), e, f);
        i(a.entityNames.dynamic_configs, b.dynamic_configs, d.dynamic_configs, b => a.values.getConfig(b), e, f);
        i(a.entityNames.layer_configs, b.layer_configs, d.layer_configs, b => a.values.getLayer(b), e, f);
        return d;
      }
      _getRetainedLiveValue(a, b) {
        return a.get(b) ?? a.get((0, d._DJB2)(b));
      }
      _seedLiveValues(a, b, c, f) {
        if (!this._liveValuesEnabled || a.has_updates !== true || !("live_entity_names" in a) || a.live_entity_names == null) {
          this._resetLiveValues();
          return;
        }
        let i = b.fullUserHash != null && b.fullUserHash === (0, d._getFullUserHash)(c);
        this._liveState = {
          values: new e.V1InitializeContainer(a),
          entityNames: g(a.live_entity_names),
          retainedValues: h(),
          source: b.source,
          lcut: a.time,
          receivedAt: b.receivedAt,
          loadedAt: f,
          cursor: i ? {
            previousDerivedFields: a.derived_fields
          } : null
        };
      }
      _resetLiveValues() {
        this._liveState = null;
      }
      _isLiveName(a, b) {
        return a.has(b) || a.has((0, d._DJB2)(b));
      }
      _setWarningState(a, b) {
        var c;
        var e;
        var f;
        let g = d.StableID.get(this._sdkKey);
        if (((c = a.customIDs) == null ? undefined : c.stableID) !== g && (((e = a.customIDs) == null ? undefined : e.stableID) || g)) {
          this._warnings.add("StableIDMismatch");
          return;
        }
        if ("user" in b) {
          let c = b.user;
          let e = Object.assign(Object.assign({}, a), {
            analyticsOnlyMetadata: undefined,
            privateAttributes: undefined
          });
          if ((f = this._options) == null ? undefined : f.disableStableID) {
            e = Object.assign(Object.assign({}, e), {
              customIDs: Object.assign(Object.assign({}, e.customIDs), {
                stableID: undefined
              })
            });
            c = Object.assign(Object.assign({}, c), {
              customIDs: Object.assign(Object.assign({}, c.customIDs), {
                stableID: undefined
              })
            });
          }
          if ((0, d._getFullUserHash)(e) !== (0, d._getFullUserHash)(c)) {
            this._warnings.add("PartialUserMatch");
          }
        }
      }
      getCurrentSourceDetails() {
        if (this._source === "Uninitialized" || this._source === "NoValues") {
          return {
            reason: this._source
          };
        }
        let a = {
          reason: this._source,
          lcut: this._lcut,
          receivedAt: this._receivedAt
        };
        if (this._loadedAt != null) {
          a.loadedAt = this._loadedAt;
        }
        if (this._warnings.size > 0) {
          a.warnings = Array.from(this._warnings);
        }
        return a;
      }
      _getDetails(a) {
        var c;
        let d = this.getCurrentSourceDetails();
        let e = d.reason;
        let f = d.warnings ?? [];
        if (this._source === "Bootstrap" && f.length > 0) {
          e += f[0];
        }
        if (e !== "Uninitialized" && e !== "NoValues") {
          e = `${e}:${a ? "Unrecognized" : "Recognized"}`;
        }
        let g = this._source === "Bootstrap" && (c = this._bootstrapMetadata) != null ? c : undefined;
        if (g) {
          d.bootstrapMetadata = g;
        }
        return Object.assign(Object.assign({}, d), {
          reason: e
        });
      }
      _getLiveDetails(a, b) {
        if (b.source === "Uninitialized" || b.source === "NoValues") {
          return {
            reason: b.source
          };
        }
        let c = {
          reason: b.source,
          lcut: b.lcut,
          receivedAt: b.receivedAt,
          loadedAt: b.loadedAt
        };
        let d = Array.from(this._warnings);
        if (d.length > 0) {
          c.warnings = d;
        }
        let e = c.reason;
        if (b.source === "Bootstrap" && d.length > 0) {
          e += d[0];
        }
        c.reason = `${e}:${a ? "Unrecognized" : "Recognized"}`;
        if (b.source === "Bootstrap" && this._bootstrapMetadata) {
          c.bootstrapMetadata = this._bootstrapMetadata;
        }
        return c;
      }
    };
  },
  tF6v: function (a, b, c) {
    var d = this && this.__awaiter || function (a, b, c, d) {
      return new (c ||= Promise)(function (e, f) {
        function g(a) {
          try {
            i(d.next(a));
          } catch (a) {
            f(a);
          }
        }
        function h(a) {
          try {
            i(d.throw(a));
          } catch (a) {
            f(a);
          }
        }
        function i(a) {
          var b;
          if (a.done) {
            e(a.value);
          } else {
            ((b = a.value) instanceof c ? b : new c(function (a) {
              a(b);
            })).then(g, h);
          }
        }
        i((d = d.apply(a, b || [])).next());
      });
    };
    Object.defineProperty(b, "__esModule", {
      value: true
    });
    let e = c("oiJW");
    let f = c("jLdQ");
    class g extends e.NetworkCore {
      constructor(a, b) {
        super(a, b);
        let c = a == null ? undefined : a.networkConfig;
        this._option = a;
        this._initializeUrlConfig = new e.UrlConfiguration(e.Endpoint._initialize, c == null ? undefined : c.initializeUrl, c == null ? undefined : c.api, c == null ? undefined : c.initializeFallbackUrls);
      }
      fetchEvaluations(a, b, c, f, g, h) {
        return d(this, undefined, undefined, function* () {
          var d;
          var i;
          var k;
          var l;
          let n = b ? (0, e._typedJsonParse)(b, "has_updates", "InitializeResponse") : null;
          let o = {
            user: f,
            hash: ((i = (d = this._option) == null ? undefined : d.networkConfig) == null ? undefined : i.initializeHashAlgorithm) ?? "djb2",
            deltasResponseRequested: false,
            full_checksum: null
          };
          if (n == null ? undefined : n.has_updates) {
            let a = (n == null ? undefined : n.hash_used) !== (((l = (k = this._option) == null ? undefined : k.networkConfig) == null ? undefined : l.initializeHashAlgorithm) ?? "djb2");
            o = Object.assign(Object.assign({}, o), {
              sinceTime: g && !a ? n.time : 0,
              previousDerivedFields: "derived_fields" in n && g ? n.derived_fields : {},
              deltasResponseRequested: true,
              full_checksum: n.full_checksum,
              partialUserMatchSinceTime: a ? 0 : n.time
            });
          }
          return this._fetchEvaluations(a, n, o, c, this._getInitializeDeadline(e.Endpoint._initialize), h);
        });
      }
      fetchLiveEvaluations(a, b, c, f, g, h) {
        return d(this, undefined, undefined, function* () {
          var d;
          var i;
          var k;
          let l = Object.assign({
            responseMode: "live_overlay",
            user: b,
            hash: ((i = (d = this._option) == null ? undefined : d.networkConfig) == null ? undefined : i.initializeHashAlgorithm) ?? "djb2",
            sinceTime: c,
            previousDerivedFields: f
          }, h == null ? {} : {
            full_checksum: h
          });
          let m = yield this.post({
            sdkKey: a,
            urlConfig: this._initializeUrlConfig,
            data: l,
            retries: 2,
            isStatsigEncodable: true,
            priority: g,
            skipInitTracking: true
          });
          if ((m == null ? undefined : m.code) === 204) {
            let a = function (a) {
              if (a == null || a.trim() === "") {
                return null;
              }
              let b = Number(a);
              if (Number.isFinite(b) && b >= 0) {
                return b;
              } else {
                return null;
              }
            }((k = m.headers) == null ? undefined : k.get("x-statsig-live-overlay-lcut"));
            if (a == null) {
              return {
                hasUpdates: false
              };
            } else {
              return {
                hasUpdates: false,
                lcut: a
              };
            }
          }
          if ((m == null ? undefined : m.code) !== 200 || m.body == null) {
            return null;
          }
          let n = (0, e._typedJsonParse)(m.body, "response_mode", "LiveOverlayResponse");
          if ((n == null ? undefined : n.response_mode) !== "live_overlay") {
            return null;
          } else {
            return {
              hasUpdates: true,
              values: n
            };
          }
        });
      }
      _fetchEvaluations(a, b, c, e, g, h) {
        return d(this, undefined, undefined, function* () {
          var i;
          let j = yield this._post({
            sdkKey: a,
            urlConfig: this._initializeUrlConfig,
            data: c,
            retries: 2,
            isStatsigEncodable: true,
            priority: e,
            _diagnosticsMarkers: h
          }, g);
          if ((j == null ? undefined : j.code) === 204) {
            return "{\"has_updates\": false}";
          }
          if ((j == null ? undefined : j.code) !== 200) {
            return (j == null ? undefined : j.body) ?? null;
          }
          if ((b == null ? undefined : b.has_updates) !== true || ((i = j.body) == null ? undefined : i.includes("\"is_delta\":true")) !== true || c.deltasResponseRequested !== true) {
            return j.body;
          }
          let k = (0, f._resolveDeltasResponse)(b, j.body);
          if (typeof k == "string") {
            return k;
          } else {
            return this._fetchEvaluations(a, b, Object.assign(Object.assign(Object.assign({}, c), k), {
              deltasResponseRequested: false
            }), e, g, h);
          }
        });
      }
    }
    b.default = g;
  },
  Wt9e: function (a, b, c) {
    b._makeParamStoreGetter = undefined;
    let d = c("oiJW");
    let e = {
      disableExposureLog: true
    };
    function f(a) {
      return a == null || a.disableExposureLog === false;
    }
    function g(a, b) {
      return b != null && !(0, d._isTypeMatch)(a, b);
    }
    b._makeParamStoreGetter = function (a, b, c) {
      return (h, i) => {
        if (b == null) {
          return i;
        }
        let j = b[h];
        if (j == null || i != null && (0, d._typeOf)(i) !== j.param_type) {
          return i;
        }
        switch (j.ref_type) {
          case "static":
            return j.value;
          case "gate":
            if (a.getFeatureGate(j.gate_name, f(c) ? undefined : e).value) {
              return j.pass_value;
            } else {
              return j.fail_value;
            }
          case "dynamic_config":
            let k;
            if (g(k = a.getDynamicConfig(j.config_name, f(c) ? undefined : e).get(j.param_name), i)) {
              return i;
            } else {
              return k;
            }
          case "experiment":
            let l;
            if (g(l = a.getExperiment(j.experiment_name, f(c) ? undefined : e).get(j.param_name), i)) {
              return i;
            } else {
              return l;
            }
          case "layer":
            let m;
            if (g(m = a.getLayer(j.layer_name, f(c) ? undefined : e).get(j.param_name), i)) {
              return i;
            } else {
              return m;
            }
          default:
            return i;
        }
      };
    };
  },
  L9hk: function (a, b, c) {
    var d = this && this.__awaiter || function (a, b, c, d) {
      return new (c ||= Promise)(function (e, f) {
        function g(a) {
          try {
            i(d.next(a));
          } catch (a) {
            f(a);
          }
        }
        function h(a) {
          try {
            i(d.throw(a));
          } catch (a) {
            f(a);
          }
        }
        function i(a) {
          var b;
          if (a.done) {
            e(a.value);
          } else {
            ((b = a.value) instanceof c ? b : new c(function (a) {
              a(b);
            })).then(g, h);
          }
        }
        i((d = d.apply(a, b || [])).next());
      });
    };
    Object.defineProperty(b, "__esModule", {
      value: true
    });
    let e = c("oiJW");
    let f = c("gZ97");
    let g = c("tF6v");
    let h = c("Wt9e");
    let i = c("ucJL");
    class j extends e.StatsigClientBase {
      static instance(a) {
        let b = (0, e._getStatsigGlobal)().instance(a);
        if (b instanceof j) {
          return b;
        } else {
          e.Log.warn((0, e._isServerEnv)() ? "StatsigClient.instance is not supported in server environments" : "Unable to find StatsigClient instance");
          return new j(a ?? "", {});
        }
      }
      constructor(a, b, c = null) {
        e.SDKType._setClientType(a, "javascript-client");
        let j = new g.default(c, a => {
          this.$emt(a);
        });
        super(a, (c == null ? undefined : c.dataAdapter) ?? new i.StatsigEvaluationsDataAdapter(), j, c);
        this._possibleFirstTouchMetadata = {};
        this._liveValuesAutoRefreshTimer = null;
        this.getFeatureGate = this._memoize(e.MemoPrefix._gate, this._getFeatureGateImpl.bind(this));
        this.getDynamicConfig = this._memoize(e.MemoPrefix._dynamicConfig, this._getDynamicConfigImpl.bind(this));
        this.getExperiment = this._memoize(e.MemoPrefix._experiment, this._getExperimentImpl.bind(this));
        this.getConfigList = this._memoize(e.MemoPrefix._configList, this._getConfigListImpl.bind(this));
        this.getLayer = this._memoize(e.MemoPrefix._layer, this._getLayerImpl.bind(this));
        this.getParameterStore = this._memoize(e.MemoPrefix._paramStore, this._getParameterStoreImpl.bind(this));
        this._liveValuesAutoRefreshIntervalMs = (c == null ? undefined : c.enableLiveValuesAutoRefresh) === true ? 600000 : undefined;
        this._store = new f.default(a, c ?? null, this._liveValuesAutoRefreshIntervalMs != null);
        this._network = j;
        this._usesDefaultDataAdapter = (c == null ? undefined : c.dataAdapter) == null;
        this._user = this._configureUser(b, c);
        this._sdkInstanceID = (0, e.getUUID)();
        this._contextHandle = new e.PrecomputedEvaluationsContextHandle(a, () => this._options, () => this._errorBoundary, () => this._store.getValues(), () => this._user, () => this._sdkInstanceID);
        for (let g of (c == null ? undefined : c.plugins) ?? []) {
          g.bind(this);
        }
      }
      initializeSync(a) {
        if (this.loadingStatus !== "Uninitialized") {
          return (0, e.createUpdateDetails)(true, this._store.getSource(), -1, null, null, ["MultipleInitializations", ...(this._store.getWarnings() ?? [])]);
        }
        this._logger.start();
        let c = this.updateUserSync(this._user, a);
        this._startLiveValuesAutoRefresh();
        return c;
      }
      initializeAsync(a) {
        return d(this, undefined, undefined, function* () {
          if (this._initializePromise) {
            return this._initializePromise;
          }
          let b = this._initializeAsyncImpl(a).then(a => this._getInitializeResult(a, this._store.getSource()));
          this._initializePromise = b;
          let c = yield b;
          if (this._initializePromise === b) {
            this._startLiveValuesAutoRefresh();
          }
          return c;
        });
      }
      updateUserSync(a, b) {
        let c;
        let d = performance.now();
        try {
          c = this._updateUserSyncImpl(a, b, d);
        } catch (b) {
          let a = b instanceof Error ? b : Error(String(b));
          c = this._createErrorUpdateDetails(a, d);
        }
        return this._getInitializeResult(c, this._store.getSource());
      }
      _updateUserSyncImpl(a, b, c) {
        let f = [...(this._store.getWarnings() ?? [])];
        this._resetForUser(a);
        let g = this.dataAdapter.getDataSync(this._user);
        if (g == null) {
          f.push("NoCachedValues");
        }
        this._store.setValues(g, this._user);
        this._finalizeUpdate(g);
        let h = b == null ? undefined : b.disableBackgroundCacheRefresh;
        if (h !== true && (h != null || (g == null ? undefined : g.source) !== "Bootstrap")) {
          this._runPostUpdate(g ?? null, this._user);
        }
        return (0, e.createUpdateDetails)(true, this._store.getSource(), performance.now() - c, this._errorBoundary.getLastSeenErrorAndReset(), this._network.getLastUsedInitUrlAndReset(), f);
      }
      updateUserAsync(a, b) {
        return d(this, undefined, undefined, function* () {
          let c;
          let d = performance.now();
          try {
            c = yield this._updateUserAsyncImpl(a, b, "update_user");
          } catch (b) {
            let a = b instanceof Error ? b : Error(String(b));
            c = this._createErrorUpdateDetails(a, d);
          }
          return this._getInitializeResult(c, this._store.getSource());
        });
      }
      refreshValuesAsync(a) {
        return d(this, undefined, undefined, function* () {
          let b;
          let c = performance.now();
          try {
            b = yield this._refreshValuesAsyncImpl(a);
          } catch (d) {
            let a = d instanceof Error ? d : Error(String(d));
            b = this._createErrorUpdateDetails(a, c);
          }
          return this._getInitializeResult(b, this._store.getSource());
        });
      }
      _updateUserAsyncImpl(a, b, c) {
        return d(this, undefined, undefined, function* () {
          this._resetForUser(a);
          let d = this._user;
          let f = [];
          e.Diagnostics._markInitOverallStart(f, c);
          let g = this.dataAdapter.getDataSync(d);
          this._store.setValues(g, this._user);
          this._setStatus("Loading", g);
          g = yield this.dataAdapter.getDataAsync(g, d, this._getDataOptions(b, f));
          return this._completeNetworkUpdate(g, d, f, c);
        });
      }
      _refreshValuesAsyncImpl(a) {
        return d(this, undefined, undefined, function* () {
          let b = "refresh_values";
          let c = this._user;
          let d = [];
          e.Diagnostics._markInitOverallStart(d, b);
          let f = this.dataAdapter.getDataSync(c);
          let g = yield this.dataAdapter.getDataAsync(f, c, this._getDataOptions(a, d));
          return this._completeNetworkUpdate(g, c, d, b);
        });
      }
      _completeNetworkUpdate(a, b, c, d) {
        let f = this._options.legacyInitializeResult === true;
        if (b !== this._user) {
          e.Diagnostics._enqueueInitOutcome(b, this._logger, d, {
            reason: "superseded",
            returnedSuccess: !f
          }, c);
          return (0, e.createUpdateDetails)(false, this._store.getSource(), -1, f ? Error(d === "refresh_values" ? "User changed during refresh" : "User changed during update") : null, this._network.getLastUsedInitUrlAndReset(), f ? undefined : ["Superseded"]);
        }
        let g = false;
        if (a != null) {
          e.Diagnostics._markInitProcessStart(c, d);
          g = this._store.setValues(a, this._user, a.receivedAt);
          e.Diagnostics._markInitProcessEnd(c, {
            success: g
          }, d);
        }
        this._finalizeUpdate(a);
        if (!g) {
          this._errorBoundary.attachErrorIfNoneExists(e.UPDATE_DETAIL_ERROR_MESSAGES.NO_NETWORK_DATA);
          if (d !== "refresh_values") {
            this.$emt({
              name: "initialization_failure"
            });
          }
        }
        e.Diagnostics._markInitOverallEnd(c, g, this._store.getCurrentSourceDetails(), d, g || !f);
        let h = e.Diagnostics._enqueueDiagnosticsEvent(b, this._logger, c, this._options, d);
        return this._createNetworkUpdateDetails(g, h);
      }
      getContext() {
        let a = (0, e._cloneObject)("StatsigUser", this._user);
        if (a == null) {
          e.Log.error("Failed to clone user");
          a = {};
        }
        return {
          sdkKey: this._sdkKey,
          options: this._options,
          values: this._store.getValues(),
          user: a,
          errorBoundary: this._errorBoundary,
          session: e.StatsigSession.get(this._sdkKey),
          stableID: e.StableID.get(this._sdkKey),
          sdkInstanceID: this._sdkInstanceID
        };
      }
      getContextHandle() {
        return this._contextHandle;
      }
      checkGate(a, b) {
        return this.getFeatureGate(a, b).value;
      }
      logEvent(a, b, c) {
        let d = typeof a == "string" ? {
          eventName: a,
          value: b,
          metadata: c
        } : a;
        this.$emt({
          name: "log_event_called",
          event: d
        });
        this._logger.enqueue(Object.assign(Object.assign({}, d), {
          user: this._user,
          time: Date.now()
        }));
      }
      logEventForUser(a, b) {
        this.$emt({
          name: "log_event_called",
          event: a
        });
        this._logger.enqueue(Object.assign(Object.assign({}, a), {
          user: (0, e._normalizeUser)(b, this._options),
          time: Date.now()
        }));
      }
      updateUserWithAnalyticsOnlyMetadata(a) {
        this._user = this._configureUser(Object.assign(Object.assign({}, this._user), {
          analyticsOnlyMetadata: a
        }), this._options);
      }
      _primeReadyRipcord() {
        this.$on("error", () => {
          if (this.loadingStatus === "Loading") {
            this._finalizeUpdate(null);
          }
        });
      }
      _initializeAsyncImpl(a) {
        return d(this, undefined, undefined, function* () {
          let b = performance.now();
          if (!e.Storage.isReady()) {
            yield e.Storage.isReadyResolver();
          }
          this._logger.start();
          try {
            return yield this._updateUserAsyncImpl(this._user, a, "initialize");
          } catch (c) {
            let a = c instanceof Error ? c : Error(String(c));
            return this._createErrorUpdateDetails(a, b);
          }
        });
      }
      _createNetworkUpdateDetails(a, b) {
        let c = !a && this._options.legacyInitializeResult !== true;
        let d = this._store.getWarnings();
        let f = this._errorBoundary.getLastSeenErrorAndReset();
        return (0, e.createUpdateDetails)(a, this._store.getSource(), b, c ? null : f, this._network.getLastUsedInitUrlAndReset(), c ? [...(d ?? []), "NoNetworkValues"] : d);
      }
      _createErrorUpdateDetails(a, b) {
        return (0, e.createUpdateDetails)(false, this._store.getSource(), performance.now() - b, a, null, [...(this._store.getWarnings() ?? [])]);
      }
      _finalizeUpdate(a) {
        this._store.finalize();
        this._setStatus("Ready", a);
      }
      _getDataOptions(a, b) {
        if (this._usesDefaultDataAdapter) {
          return Object.assign(Object.assign({}, a), {
            _diagnosticsMarkers: b
          });
        } else {
          return a;
        }
      }
      _runPostUpdate(a, b) {
        this.dataAdapter.getDataAsync(a, b, {
          priority: "low"
        }).catch(a => {
          e.Log.error("An error occurred after update.", a);
        });
      }
      _refreshLiveValuesAsyncImpl() {
        return d(this, undefined, undefined, function* () {
          let a = this._user;
          let b = this._store.getValues();
          let c = this._store.getLiveCursor();
          let d = yield this._network.fetchLiveEvaluations(this._sdkKey, a, c.sinceTime, c.previousDerivedFields, "low", c.fullChecksum);
          if (a === this._user && b === this._store.getValues() && this.loadingStatus === "Ready" && d != null) {
            if (d.hasUpdates !== true) {
              if (d.lcut != null) {
                this._store.advanceLiveCursor(d.lcut);
              }
              return;
            }
            if (this._store.setLiveValues(d.values, Date.now())) {
              this._setStatus("Ready", null);
            }
          }
        });
      }
      _startLiveValuesAutoRefresh() {
        let a = this._getLiveValuesAutoRefreshIntervalMs();
        if (a == null || this.loadingStatus === "Uninitialized" || this._liveValuesAutoRefreshTimer != null) {
          return;
        }
        let b = false;
        this._liveValuesAutoRefreshTimer = setInterval(() => {
          var a;
          let c = (a = (0, e._getStatsigGlobal)().instances) == null ? undefined : a[this._sdkKey];
          if (!(0, e._isServerEnv)() && c instanceof j && c !== this && c.loadingStatus === "Ready") {
            this._stopLiveValuesAutoRefresh();
          } else if (this.loadingStatus === "Ready" && !b) {
            b = true;
            this._refreshLiveValuesAsyncImpl().catch(a => {
              e.Log.error("An error occurred during live values refresh.", a);
            }).finally(() => {
              b = false;
            });
          }
        }, a);
      }
      _getLiveValuesAutoRefreshIntervalMs() {
        var a;
        if (this._liveValuesAutoRefreshIntervalMs == null) {
          return;
        }
        let b = this._store.getValues();
        let c = (a = b == null ? undefined : b.sdk_configs) == null ? undefined : a.live_values_auto_refresh_interval_seconds;
        if (typeof c != "number" || !Number.isFinite(c) || c <= 0) {
          return 600000;
        } else {
          return c * 1000;
        }
      }
      _stopLiveValuesAutoRefresh() {
        if (this._liveValuesAutoRefreshTimer != null) {
          clearInterval(this._liveValuesAutoRefreshTimer);
          this._liveValuesAutoRefreshTimer = null;
        }
      }
      _resetForUser(a) {
        this._logger.reset();
        this._store.reset();
        this._user = this._configureUser(a, this._options);
      }
      shutdown() {
        let a = Object.create(null, {
          shutdown: {
            get: () => super.shutdown
          }
        });
        return d(this, undefined, undefined, function* () {
          this._stopLiveValuesAutoRefresh();
          yield a.shutdown.call(this);
        });
      }
      _configureUser(a, b) {
        var c;
        var d;
        var f;
        let g = (0, e._normalizeUser)(a, b);
        let h = (c = g.customIDs) == null ? undefined : c.stableID;
        if (h) {
          let a = (f = (d = this.storageProvider).isReadyResolver) == null ? undefined : f.call(d);
          if (a) {
            a.then(() => e.StableID.setOverride(h, this._sdkKey), () => e.StableID.setOverride(h, this._sdkKey));
          } else {
            e.StableID.setOverride(h, this._sdkKey);
          }
        }
        if (Object.keys(this._possibleFirstTouchMetadata).length > 0) {
          g.analyticsOnlyMetadata = Object.assign(Object.assign({}, g.analyticsOnlyMetadata), this._possibleFirstTouchMetadata);
        }
        return g;
      }
      _getFeatureGateImpl(a, b) {
        var c;
        var d;
        let {
          result: f,
          details: g
        } = this._store.getGate(a);
        this._checkUserHasIdForEvaluation(f == null ? undefined : f.id_type, a, "Gate");
        this._checkInitializationStatus(g.reason);
        let h = (0, e._makeFeatureGate)(a, g, f);
        let i = (d = (c = this.overrideAdapter) == null ? undefined : c.getGateOverride) == null ? undefined : d.call(c, h, this._user, b);
        let j = i ?? h;
        this._enqueueExposure(a, (0, e._createGateExposure)(this._user, j, this._store.getExposureMapping()), b);
        this.$emt({
          name: "gate_evaluation",
          gate: j
        });
        return j;
      }
      _getDynamicConfigImpl(a, b) {
        var c;
        var d;
        let {
          result: f,
          details: g
        } = this._store.getConfig(a);
        this._checkUserHasIdForEvaluation(f == null ? undefined : f.id_type, a, "Dynamic config");
        this._checkInitializationStatus(g.reason);
        let h = (0, e._makeDynamicConfig)(a, g, f);
        let i = (d = (c = this.overrideAdapter) == null ? undefined : c.getDynamicConfigOverride) == null ? undefined : d.call(c, h, this._user, b);
        let j = i ?? h;
        this._enqueueExposure(a, (0, e._createConfigExposure)(this._user, j, this._store.getExposureMapping()), b);
        this.$emt({
          name: "dynamic_config_evaluation",
          dynamicConfig: j
        });
        return j;
      }
      _getExperimentImpl(a, b) {
        var c;
        var f;
        var g;
        let {
          result: h,
          details: i
        } = this._store.getConfig(a);
        this._checkUserHasIdForEvaluation(h == null ? undefined : h.id_type, a, "Experiment");
        this._checkInitializationStatus(i.reason);
        let j = (0, e._makeExperiment)(a, i, h);
        if (j.__evaluation != null) {
          j.__evaluation.secondary_exposures = (0, e._mapExposures)(((c = j.__evaluation) == null ? undefined : c.secondary_exposures) ?? [], this._store.getExposureMapping());
        }
        let k = (g = (f = this.overrideAdapter) == null ? undefined : f.getExperimentOverride) == null ? undefined : g.call(f, j, this._user, b);
        let l = k ?? j;
        this._enqueueExposure(a, (0, e._createConfigExposure)(this._user, l, this._store.getExposureMapping()), b);
        this.$emt({
          name: "experiment_evaluation",
          experiment: l
        });
        return l;
      }
      _getConfigListImpl() {
        return this._store.getConfigList();
      }
      _getLayerImpl(a, b) {
        var c;
        var d;
        let {
          result: g,
          details: h
        } = this._store.getLayer(a);
        let i = (0, e._makeLayer)(a, h, g);
        let j = (d = (c = this.overrideAdapter) == null ? undefined : c.getLayerOverride) == null ? undefined : d.call(c, i, this._user, b);
        if (b == null ? undefined : b.disableExposureLog) {
          this._logger.incrementNonExposureCount(a);
        }
        let k = (0, e._mergeOverride)(i, j, (j == null ? undefined : j.__value) ?? i.__value, c => {
          if (b == null || !b.disableExposureLog) {
            this._enqueueExposure(a, (0, e._createLayerParameterExposure)(this._user, k, c, this._store.getExposureMapping()), b);
          }
        });
        this.$emt({
          name: "layer_evaluation",
          layer: k
        });
        return k;
      }
      _getParameterStoreImpl(a, b) {
        var c;
        var d;
        let {
          result: e,
          details: f
        } = this._store.getParamStore(a);
        this._logger.incrementNonExposureCount(a);
        let g = {
          name: a,
          details: f,
          __configuration: e,
          get: (0, h._makeParamStoreGetter)(this, e, b)
        };
        let i = (d = (c = this.overrideAdapter) == null ? undefined : c.getParamStoreOverride) == null ? undefined : d.call(c, g, b);
        if (i != null) {
          g.__configuration = i.config;
          g.details = i.details;
          g.get = (0, h._makeParamStoreGetter)(this, i.config, b);
        }
        return g;
      }
      _checkUserHasIdForEvaluation(a, b, c) {
        if (a) {
          if (!(0, e._getUnitIDFromUser)(this._user, a)) {
            e.Log.warn(`The user does not have the required id_type "${a}" for ${c} "${b}"`);
          }
        }
      }
      _checkInitializationStatus(a) {
        if (a === "Uninitialized" || a.startsWith("Loading")) {
          e.Log.warn(`SDK initialization has not completed. Reason: ${a}`);
        }
      }
    }
    b.default = j;
  },
  ucJL: function (a, b, c) {
    var d = this && this.__awaiter || function (a, b, c, d) {
      return new (c ||= Promise)(function (e, f) {
        function g(a) {
          try {
            i(d.next(a));
          } catch (a) {
            f(a);
          }
        }
        function h(a) {
          try {
            i(d.throw(a));
          } catch (a) {
            f(a);
          }
        }
        function i(a) {
          var b;
          if (a.done) {
            e(a.value);
          } else {
            ((b = a.value) instanceof c ? b : new c(function (a) {
              a(b);
            })).then(g, h);
          }
        }
        i((d = d.apply(a, b || [])).next());
      });
    };
    Object.defineProperty(b, "__esModule", {
      value: true
    });
    b.StatsigEvaluationsDataAdapter = undefined;
    let e = c("oiJW");
    let f = c("tF6v");
    class g extends e.DataAdapterCore {
      constructor() {
        super("EvaluationsDataAdapter", "evaluations");
        this._network = null;
        this._options = null;
      }
      attach(a, b, c) {
        super.attach(a, b, c);
        if (c !== null && c instanceof f.default) {
          this._network = c;
        } else {
          this._network = new f.default(b ?? {});
        }
      }
      getDataAsync(a, b, c) {
        return this._getDataAsyncImpl(a, (0, e._normalizeUser)(b, this._options), c);
      }
      prefetchData(a, b) {
        return this._prefetchDataImpl(a, b);
      }
      setData(a) {
        let b = (0, e._typedJsonParse)(a, "has_updates", "data");
        if (b && "user" in b) {
          super.setData(a, b.user);
        } else {
          e.Log.error("StatsigUser not found. You may be using an older server SDK version. Please upgrade your SDK or use setDataLegacy.");
        }
      }
      setDataLegacy(a, b) {
        super.setData(a, b);
      }
      _fetchFromNetwork(a, b, c, e) {
        return d(this, undefined, undefined, function* () {
          var d;
          let f = yield (d = this._network) == null ? undefined : d.fetchEvaluations(this._getSdkKey(), a, c == null ? undefined : c.priority, b, e, c == null ? undefined : c._diagnosticsMarkers);
          return f ?? null;
        });
      }
      _getCacheKey(a) {
        var b;
        let c = (0, e._getStorageKey)(this._getSdkKey(), a, (b = this._options) == null ? undefined : b.customUserCacheKeyFunc);
        return `${e.DataAdapterCachePrefix}.${this._cacheSuffix}.${c}`;
      }
      _isCachedResultValidFor204(a, b) {
        return a.fullUserHash != null && a.fullUserHash === (0, e._getFullUserHash)(b);
      }
    }
    b.StatsigEvaluationsDataAdapter = g;
  },
  aOQt: function (a, b, c) {
    b.V1InitializeContainer = undefined;
    let d = c("oiJW");
    b.V1InitializeContainer = class {
      constructor(a) {
        this._values = a;
      }
      getGate(a) {
        return this._getResultFromLookup(this._values.feature_gates, a);
      }
      getConfig(a) {
        return this._getResultFromLookup(this._values.dynamic_configs, a);
      }
      getLayer(a) {
        return this._getResultFromLookup(this._values.layer_configs, a);
      }
      getParamStore(a) {
        return this._getResultFromLookup(this._values.param_stores, a);
      }
      getConfigList() {
        return Object.keys(this._values.dynamic_configs);
      }
      getExposureMapping() {
        return this._values.exposures;
      }
      _getResultFromLookup(a, b) {
        var e;
        if (a && (e = a[b] ?? a[(0, d._DJB2)(b)]) != null) {
          return e;
        } else {
          return null;
        }
      }
    };
  },
  gGKX: function (a, b, c) {
    b.V2InitializeContainer = undefined;
    let d = c("oiJW");
    function e(a) {
      if (a == null) {
        return undefined;
      } else {
        return String(a);
      }
    }
    b.V2InitializeContainer = class {
      constructor(a) {
        this._values = a;
      }
      getGate(a) {
        let f = this._getResultFromLookup(this._values.feature_gates, a);
        if (f) {
          return {
            name: a,
            value: f.v === true,
            rule_id: f.r ?? "default",
            secondary_exposures: f.s ?? [],
            id_type: f.i ?? "",
            version: e(f.version)
          };
        } else {
          return null;
        }
      }
      getConfig(a) {
        let g = this._getResultFromLookup(this._values.dynamic_configs, a);
        if (g) {
          return {
            name: a,
            value: this._values.values[g.v] ?? {},
            rule_id: g.r,
            secondary_exposures: g.s ?? [],
            id_type: g.i ?? "",
            is_user_in_experiment: g.ue === true,
            passed: g.p === true,
            group_name: g.gn ?? undefined,
            is_experiment_active: g.ea === true,
            group: g.r,
            is_device_based: g.i === "stableID",
            version: e(g.version)
          };
        } else {
          return null;
        }
      }
      getLayer(a) {
        let i = this._getResultFromLookup(this._values.layer_configs, a);
        if (i) {
          return {
            name: a,
            value: this._values.values[i.v] ?? {},
            rule_id: i.r,
            secondary_exposures: i.s ?? [],
            is_user_in_experiment: i.ue === true,
            group_name: i.gn ?? undefined,
            is_experiment_active: i.ea === true,
            group: i.r,
            is_device_based: i.i === "stableID",
            allocated_experiment_name: i.ae ?? "",
            explicit_parameters: i.ep ?? [],
            undelegated_secondary_exposures: i.us ?? [],
            parameter_rule_ids: i.pr,
            version: e(i.version)
          };
        } else {
          return null;
        }
      }
      getParamStore(a) {
        return this._getResultFromLookup(this._values.param_stores, a);
      }
      getConfigList() {
        return Object.keys(this._values.dynamic_configs);
      }
      getExposureMapping() {
        return this._values.exposures;
      }
      _getResultFromLookup(a, b) {
        var e;
        if (a && (e = a[b] ?? a[(0, d._DJB2)(b)]) != null) {
          return e;
        } else {
          return null;
        }
      }
    };
  },
  gzDm: function (a, b, c) {
    var d = this && this.__createBinding || (Object.create ? function (a, b, c, d = c) {
      var e = Object.getOwnPropertyDescriptor(b, c);
      if (!e || ("get" in e ? !b.__esModule : e.writable || e.configurable)) {
        e = {
          enumerable: true,
          get: function () {
            return b[c];
          }
        };
      }
      Object.defineProperty(a, d, e);
    } : function (a, b, c, d = c) {
      a[d] = b[c];
    });
    var e = this && this.__exportStar || function (a, b) {
      for (var c in a) {
        if (c !== "default" && !Object.prototype.hasOwnProperty.call(b, c)) {
          d(b, a, c);
        }
      }
    };
    Object.defineProperty(b, "__esModule", {
      value: true
    });
    b.StatsigClient = undefined;
    let f = c("oiJW");
    let g = c("L9hk");
    b.StatsigClient = g.default;
    e(c("oiJW"), b);
    b.default = Object.assign((0, f._getStatsigGlobal)(), {
      StatsigClient: g.default
    });
  },
  rAkH: function (a, b, c) {
    b.isNoopClient = b.NoopEvaluationsClient = undefined;
    let d = c("oiJW");
    let e = {
      success: true,
      error: null,
      warnings: ["NoClient"],
      duration: 0,
      source: "Uninitialized",
      sourceUrl: null
    };
    let f = () => {};
    let g = () => e;
    let h = () => Promise.resolve();
    let i = () => Promise.resolve(e);
    let j = {
      reason: "Error:NoClient"
    };
    let k = a => (...b) => {
      let c = typeof b[0] == "string" ? b[0] : b[1];
      switch (a) {
        case "gate":
          return (0, d._makeFeatureGate)(c, j, null);
        case "config":
          return (0, d._makeDynamicConfig)(c, j, null);
        case "layer":
          return (0, d._makeLayer)(c, j, null);
        case "param_store":
          return {
            name: c
          };
      }
    };
    let l = {
      sdkKey: "",
      options: {},
      values: null,
      user: {
        userID: ""
      },
      errorBoundary: {},
      session: {
        data: {
          sessionID: "",
          startTime: 0,
          lastUpdate: 0
        },
        sdkKey: "",
        lastPersistedAt: 0,
        storageKey: ""
      },
      stableID: "",
      storageProvider: d.Storage,
      sdkInstanceID: ""
    };
    let m = new d.PrecomputedEvaluationsContextHandle("", () => ({}), () => ({}), () => null, () => ({
      userID: ""
    }), () => "");
    b.NoopEvaluationsClient = {
      isNoop: true,
      loadingStatus: "Uninitialized",
      initializeSync: g,
      initializeAsync: i,
      shutdown: h,
      flush: h,
      updateRuntimeOptions: f,
      updateUserSync: g,
      updateUserAsync: i,
      refreshValuesAsync: i,
      getContext: () => Object.assign({}, l),
      getContextHandle: () => m,
      checkGate: () => false,
      getFeatureGate: k("gate"),
      getDynamicConfig: k("config"),
      getExperiment: k("config"),
      getLayer: k("layer"),
      getParameterStore: k("param_store"),
      logEvent: f,
      logEventForUser: f,
      on: f,
      off: f,
      $on: f,
      $emt: f,
      dataAdapter: {
        attach: f,
        getDataSync: () => null,
        getDataAsync: () => Promise.resolve(null),
        setData: f,
        setDataLegacy: f,
        prefetchData: h
      }
    };
    b.isNoopClient = function (a) {
      return "isNoop" in a;
    };
  },
  oRsm: function (a, b, c) {
    let d = c("AApV");
    let e = c("rAkH");
    b.default = (0, d.createContext)({
      renderVersion: 0,
      client: e.NoopEvaluationsClient,
      isLoading: true
    });
  },
  YVdL: function (a, b, c) {
    b.StatsigProvider = undefined;
    let d = c("alUj");
    let e = c("oiJW");
    let f = c("AApV");
    let g = c("oRsm");
    let h = c("bOWb");
    function i(a) {
      let [b, c] = (0, f.useState)(0);
      let e = (0, h.useClientAsyncInit)(a.sdkKey, a.user, a.options).client;
      let [i, j] = (0, f.useState)(!l(e));
      k(e, c, j);
      let m = (0, f.useMemo)(() => ({
        renderVersion: b,
        client: e,
        isLoading: i
      }), [b, e, i]);
      return <g.default.Provider value={m}>{a.loadingComponent != null && m.isLoading ? a.loadingComponent : a.children}</g.default.Provider>;
    }
    function j(a) {
      let [b, c] = (0, f.useState)(0);
      let e = a.client;
      let [h, i] = (0, f.useState)(!l(e));
      k(e, c, i);
      let j = (0, f.useMemo)(() => ({
        renderVersion: b,
        client: e,
        isLoading: h
      }), [b, e, h]);
      return <g.default.Provider value={j}>{a.loadingComponent != null && j.isLoading ? a.loadingComponent : a.children}</g.default.Provider>;
    }
    function k(a, b, c) {
      (0, f.useEffect)(() => {
        let d = () => {
          b(a => a + 1);
          c(!l(a));
        };
        e.SDKType._setBindingType("react");
        a.$on("values_updated", d);
        return () => {
          a.flush().catch(a => e.Log.error("An error occurred during flush", a));
          a.off("values_updated", d);
        };
      }, [a, b]);
    }
    function l(a) {
      return "isNoop" in a || a.loadingStatus === "Ready";
    }
    b.StatsigProvider = function (a) {
      if ("client" in a) {
        if ("sdkKey" in a || "user" in a) {
          e.Log.warn("Both client and configuration props (sdkKey, user) were provided to StatsigProvider. The client prop will be used and the configuration props will be ignored.");
        }
        return (0, d.jsx)(j, Object.assign({}, a));
      } else {
        return (0, d.jsx)(i, Object.assign({}, a));
      }
    };
  },
  AIYU: function (a, b, c) {
    var d = this && this.__createBinding || (Object.create ? function (a, b, c, d = c) {
      var e = Object.getOwnPropertyDescriptor(b, c);
      if (!e || ("get" in e ? !b.__esModule : e.writable || e.configurable)) {
        e = {
          enumerable: true,
          get: function () {
            return b[c];
          }
        };
      }
      Object.defineProperty(a, d, e);
    } : function (a, b, c, d = c) {
      a[d] = b[c];
    });
    var e = this && this.__exportStar || function (a, b) {
      for (var c in a) {
        if (c !== "default" && !Object.prototype.hasOwnProperty.call(b, c)) {
          d(b, a, c);
        }
      }
    };
    Object.defineProperty(b, "__esModule", {
      value: true
    });
    b.useStatsigUser = b.useStatsigInternalClientFactoryBootstrap = b.useStatsigInternalClientFactoryAsync = b.useStatsigClient = b.useParameterStore = b.useLayer = b.useGateValue = b.useFeatureGate = b.useExperiment = b.useDynamicConfig = b.useClientBootstrapInit = b.useClientAsyncInit = b.StatsigProvider = b.StatsigContext = undefined;
    let f = c("oiJW");
    let g = c("oRsm");
    b.StatsigContext = g.default;
    let h = c("YVdL");
    Object.defineProperty(b, "StatsigProvider", {
      enumerable: true,
      get: function () {
        return h.StatsigProvider;
      }
    });
    let i = c("bOWb");
    Object.defineProperty(b, "useClientAsyncInit", {
      enumerable: true,
      get: function () {
        return i.useClientAsyncInit;
      }
    });
    let j = c("mBV3");
    Object.defineProperty(b, "useClientBootstrapInit", {
      enumerable: true,
      get: function () {
        return j.useClientBootstrapInit;
      }
    });
    let k = c("l9pT");
    b.useDynamicConfig = k.default;
    let l = c("AKgh");
    b.useExperiment = l.default;
    let m = c("bkn8");
    b.useFeatureGate = m.default;
    let n = c("fc45");
    b.useGateValue = n.default;
    let o = c("YG51");
    b.useLayer = o.default;
    let p = c("SiF8");
    b.useParameterStore = p.default;
    let q = c("YiHs");
    Object.defineProperty(b, "useStatsigClient", {
      enumerable: true,
      get: function () {
        return q.useStatsigClient;
      }
    });
    let r = c("QVEb");
    Object.defineProperty(b, "useStatsigInternalClientFactoryAsync", {
      enumerable: true,
      get: function () {
        return r.useStatsigInternalClientFactoryAsync;
      }
    });
    let s = c("fHcF");
    Object.defineProperty(b, "useStatsigInternalClientFactoryBootstrap", {
      enumerable: true,
      get: function () {
        return s.useStatsigInternalClientFactoryBootstrap;
      }
    });
    let t = c("g4FL");
    Object.defineProperty(b, "useStatsigUser", {
      enumerable: true,
      get: function () {
        return t.useStatsigUser;
      }
    });
    e(c("gzDm"), b);
    Object.assign((0, f._getStatsigGlobal)(), {
      StatsigContext: g.default,
      StatsigProvider: h.StatsigProvider,
      useClientAsyncInit: i.useClientAsyncInit,
      useClientBootstrapInit: j.useClientBootstrapInit,
      useDynamicConfig: k.default,
      useExperiment: l.default,
      useFeatureGate: m.default,
      useGateValue: n.default,
      useLayer: o.default,
      useParameterStore: p.default,
      useStatsigClient: q.useStatsigClient,
      useStatsigInternalClientFactoryAsync: r.useStatsigInternalClientFactoryAsync,
      useStatsigInternalClientFactoryBootstrap: s.useStatsigInternalClientFactoryBootstrap,
      useStatsigUser: t.useStatsigUser
    });
  },
  bOWb: function (a, b, c) {
    b.useClientAsyncInit = undefined;
    let d = c("gzDm");
    let e = c("QVEb");
    b.useClientAsyncInit = function (a, b, c = null) {
      return (0, e.useStatsigInternalClientFactoryAsync)(a => new d.StatsigClient(a.sdkKey, a.initialUser, a.statsigOptions), {
        sdkKey: a,
        initialUser: b,
        statsigOptions: c
      });
    };
  },
  mBV3: function (a, b, c) {
    b.useClientBootstrapInit = undefined;
    let d = c("gzDm");
    let e = c("fHcF");
    b.useClientBootstrapInit = function (a, b, c, f = null, g) {
      return (0, e.useStatsigInternalClientFactoryBootstrap)(a => new d.StatsigClient(a.sdkKey, a.initialUser, a.statsigOptions), {
        sdkKey: a,
        initialUser: b,
        initialValues: c,
        statsigOptions: f,
        useLegacyFormat: g
      });
    };
  },
  l9pT: function (a, b, c) {
    let d = c("oiJW");
    let e = c("AApV");
    let f = c("rAkH");
    let g = c("oRsm");
    b.default = function (a, b) {
      let {
        client: c,
        renderVersion: h
      } = (0, e.useContext)(g.default);
      return (0, e.useMemo)(() => (0, f.isNoopClient)(c) ? (d.Log.warn(`useDynamicConfig hook failed to find a valid StatsigClient for dynamic config '${a}'.`), f.NoopEvaluationsClient.getDynamicConfig(a, b)) : c.getDynamicConfig(a, b), [a, c, h, ...(b ? Object.values(b) : [])]);
    };
  },
  AKgh: function (a, b, c) {
    let d = c("oiJW");
    let e = c("AApV");
    let f = c("rAkH");
    let g = c("oRsm");
    b.default = function (a, b) {
      let {
        client: c,
        renderVersion: h
      } = (0, e.useContext)(g.default);
      return (0, e.useMemo)(() => (0, f.isNoopClient)(c) ? (d.Log.warn(`useExperiment hook failed to find a valid Statsig client for experiment '${a}'.`), f.NoopEvaluationsClient.getExperiment(a, b)) : c.getExperiment(a, b), [a, c, h, ...(b ? Object.values(b) : [])]);
    };
  },
  bkn8: function (a, b, c) {
    let d = c("oiJW");
    let e = c("AApV");
    let f = c("rAkH");
    let g = c("oRsm");
    b.default = function (a, b) {
      let {
        client: c,
        renderVersion: h
      } = (0, e.useContext)(g.default);
      return (0, e.useMemo)(() => (0, f.isNoopClient)(c) ? (d.Log.warn(`useFeatureGate hook failed to find a valid StatsigClient for gate '${a}'.`), f.NoopEvaluationsClient.getFeatureGate(a, b)) : c.getFeatureGate(a, b), [a, c, h, ...(b ? Object.values(b) : [])]);
    };
  },
  fc45: function (a, b, c) {
    let d = c("oiJW");
    let e = c("AApV");
    let f = c("rAkH");
    let g = c("oRsm");
    b.default = function (a, b) {
      let {
        client: c,
        renderVersion: h
      } = (0, e.useContext)(g.default);
      return (0, e.useMemo)(() => (0, f.isNoopClient)(c) ? (d.Log.warn(`useGateValue hook failed to find a valid StatsigClient for gate '${a}'.`), f.NoopEvaluationsClient.checkGate(a, b)) : c.checkGate(a, b), [a, c, h, ...(b ? Object.values(b) : [])]);
    };
  },
  YG51: function (a, b, c) {
    let d = c("oiJW");
    let e = c("AApV");
    let f = c("rAkH");
    let g = c("oRsm");
    b.default = function (a, b) {
      let {
        client: c,
        renderVersion: h
      } = (0, e.useContext)(g.default);
      return (0, e.useMemo)(() => (0, f.isNoopClient)(c) ? (d.Log.warn(`useLayer hook failed to find a valid Statsig client for layer '${a}'.`), f.NoopEvaluationsClient.getLayer(a, b)) : c.getLayer(a, b), [a, c, h, ...(b ? Object.values(b) : [])]);
    };
  },
  SiF8: function (a, b, c) {
    let d = c("oiJW");
    let e = c("AApV");
    let f = c("rAkH");
    let g = c("oRsm");
    b.default = function (a, b) {
      let {
        client: c,
        renderVersion: h
      } = (0, e.useContext)(g.default);
      return (0, e.useMemo)(() => (0, f.isNoopClient)(c) ? (d.Log.warn(`useParameterStore hook failed to find a valid StatsigClient for parameter store '${a}'.`), f.NoopEvaluationsClient.getParameterStore(a, b)) : c.getParameterStore(a, b), [a, c, h, ...(b ? Object.values(b) : [])]);
    };
  },
  YiHs: function (a, b, c) {
    b.useStatsigClient = undefined;
    let d = c("oiJW");
    let e = c("AApV");
    let f = c("rAkH");
    let g = c("oRsm");
    b.useStatsigClient = function () {
      let {
        client: a,
        renderVersion: b,
        isLoading: c
      } = (0, e.useContext)(g.default);
      let h = (0, e.useMemo)(() => (0, f.isNoopClient)(a) ? (d.Log.warn("Attempting to retrieve a StatsigClient but none was set."), f.NoopEvaluationsClient) : a, [a, b]);
      let i = [h, b];
      let j = (0, e.useCallback)((a, b) => h.checkGate(a, b), i);
      let k = (0, e.useCallback)((a, b) => h.getFeatureGate(a, b), i);
      let l = (0, e.useCallback)((a, b) => h.getDynamicConfig(a, b), i);
      let m = (0, e.useCallback)((a, b) => h.getExperiment(a, b), i);
      let n = (0, e.useCallback)((a, b) => h.getLayer(a, b), i);
      let o = (0, e.useCallback)((a, b) => h.getParameterStore(a, b), i);
      let p = (0, e.useCallback)((a, b, c) => typeof a == "string" ? h.logEvent(a, b, c) : h.logEvent(a), i);
      let q = (0, e.useCallback)((a, b) => {
        h.logEventForUser(a, b);
      }, i);
      return (0, e.useMemo)(() => ({
        client: h,
        checkGate: j,
        getFeatureGate: k,
        getDynamicConfig: l,
        getExperiment: m,
        getLayer: n,
        getParameterStore: o,
        logEvent: p,
        logEventForUser: q,
        isLoading: c
      }), [h, j, k, l, m, n, o, p, q, c]);
    };
  },
  QVEb: function (a, b, c) {
    b.useStatsigInternalClientFactoryAsync = undefined;
    let d = c("oiJW");
    let e = c("AApV");
    b.useStatsigInternalClientFactoryAsync = function (a, b) {
      let c = (0, e.useMemo)(() => {
        return (0, d._getInstance)(b.sdkKey) ?? a(b);
      }, []);
      let [f, g] = (0, e.useState)(c.loadingStatus !== "Ready");
      (0, e.useMemo)(() => {
        if (c.loadingStatus !== "Ready") {
          c.initializeAsync().catch(d.Log.error).finally(() => g(false));
        }
      }, []);
      return {
        client: c,
        isLoading: f
      };
    };
  },
  fHcF: function (a, b, c) {
    b.useStatsigInternalClientFactoryBootstrap = undefined;
    let d = c("oiJW");
    let e = c("AApV");
    b.useStatsigInternalClientFactoryBootstrap = function (a, b) {
      let c = (0, e.useRef)((0, d._getInstance)(b.sdkKey));
      return (0, e.useMemo)(() => {
        if (c.current) {
          return c.current;
        }
        let d = a(b);
        c.current = d;
        if (b.useLegacyFormat) {
          d.dataAdapter.setDataLegacy(b.initialValues, b.initialUser);
        } else {
          d.dataAdapter.setData(b.initialValues);
        }
        d.initializeSync();
        return d;
      }, []);
    };
  },
  g4FL: function (a, b, c) {
    b.useStatsigUser = undefined;
    let d = c("AApV");
    let e = c("oRsm");
    let f = c("YiHs");
    function g(a) {
      return a.getContextHandle().user;
    }
    b.useStatsigUser = function () {
      let {
        client: a
      } = (0, f.useStatsigClient)();
      let {
        renderVersion: b
      } = (0, d.useContext)(e.default);
      return {
        user: (0, d.useMemo)(() => g(a), [a, b]),
        updateUserSync: (0, d.useCallback)(b => {
          if (typeof b == "function") {
            b = b(g(a));
          }
          return a.updateUserSync(b);
        }, [a]),
        updateUserAsync: (0, d.useCallback)(b => {
          if (typeof b == "function") {
            b = b(g(a));
          }
          return a.updateUserAsync(b);
        }, [a])
      };
    };
  }
};