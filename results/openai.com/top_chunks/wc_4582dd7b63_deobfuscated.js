(globalThis.TURBOPACK ||= []).push([typeof document == "object" ? document.currentScript : undefined, 296092, e => {
  "use strict";

  var t = e.i(792082);
  var n = e.i(7284);
  var r = e.i(138914);
  let _Component4 = ({
    children: e,
    className: r,
    reserveHeaderSpace: i = true,
    transparentHeader: o = false
  }) => <div data-page-content={true} className={(0, n.q)("[--page-top-gap:0px] [--page-top-space:calc(var(--sticky-top)+var(--page-top-gap))] md:[--page-top-gap:calc(var(--spacing)*12)]", i ? "pt-(--page-top-space) [--sticky-top:var(--header-h)]" : "[--sticky-top:0px]", r, {
    "[--transparent-header-content-overlap:var(--sticky-top)]": o
  })}>{e}</div>;
  var o = e.i(285898);
  var s = e.i(555495);
  var a = e.i(505934);
  var l = e.i(823227);
  var u = e.i(560092);
  let _Component3 = ({
    children: e,
    className: i
  }) => {
    let o = (0, r.useRef)(null);
    let c = (0, r.useRef)(null);
    let [d, h] = (0, r.useState)(u.G.SITE_TITLE);
    (0, r.useEffect)(() => {
      h(document.title);
      c?.current?.focus({
        preventScroll: true
      });
      if (s.f.getInitConfiguration()) {
        s.f.setGlobalContextProperty("web20", true);
      }
    }, []);
    return <l.p.Provider value={o}><main id="main" tabIndex={-1} className={(0, n.q)("@container relative z-1 outline-none", i)} ref={o}><a.f ref={c} message={d} />{e}</main></l.p.Provider>;
  };
  var d = e.i(38341);
  var h = e.i(33586);
  var f = e.i(360261);
  var p = e.i(417990);
  var g = e.i(545367);
  var v = e.i(233033);
  var _ = e.i(71840);
  let _Component = ({
    socialLinks: e
  }) => <t.Fragment>{e?.map(({
      url: e,
      icon: n
    }) => <_.default url={e} icon={n} key={n} />)}</t.Fragment>;
  let y = new Date().getFullYear();
  let b = `OpenAI \xa9 2015–${y}`;
  let _Component2 = ({
    locale: e,
    nav: n,
    localeOptions: r
  }) => <footer className="@container relative z-1 mt-30 mb-8"><div className="max-w-container mb-16 px-6 pt-12 text-nav-header @md:mb-20 @md:px-8"><div className="flex flex-col @md:flex-row @md:gap-6">{n.items.map(e => <div className="mt-11 flex w-full flex-col gap-11 first:mt-0 @md:mt-0 @md:gap-10" key={e.id}>{e.items?.map(e => <div className="flex flex-col justify-between" key={e.id}><span className="text-primary-60" role="heading" aria-level={2}>{e.label}</span><ul className="mt-4 flex flex-col gap-5 @md:mt-3 @md:gap-4" role="list">{e.items?.map(e => {
                let n = e.page?.slug ?? e.url;
                if (n) {
                  return <li role="listitem" key={e.id}><p.default href={n} external={e.external} label={e.label} analyticsIdentifier={e.analyticsIdentifier} contentfulDebugAttributes={e.contentfulDebugAttributes} /></li>;
                } else {
                  return null;
                }
              })}</ul></div>)}</div>)}</div></div><div className="max-w-container flex w-full flex-col items-center gap-8 px-6 @md:flex-row @md:items-center @md:justify-between @md:gap-6"><div className="flex justify-between gap-6 @md:w-auto @md:justify-start @md:gap-4 @lg:gap-6"><_Component socialLinks={n.socialLinks?.map(({
          icon: e,
          url: t
        }) => ({
          icon: e,
          url: t
        }))} /></div><div className="flex flex-wrap justify-center gap-2"><span className="text-nav-header">{b}</span><v.default /></div><g.default selectedLocale={e} localeOptions={r} /></div></footer>;
  var S = e.i(548649);
  function E({
    isNotFound: e,
    localeOptions: n,
    footerNav: r,
    locale: i,
    pageFlags: o
  }) {
    let s = e ? "mini" : function ({
      isMinimal: e,
      useMiniFooter: t
    }) {
      if (t) {
        return "mini";
      } else if (e) {
        return "none";
      } else {
        return "full";
      }
    }(o);
    if (s === "mini") {
      return <S.default locale={i} localeOptions={n} hideLogo={!e && o.hideFooterBlossom} linkCopyright={!e && o.linkFooterCopyright} />;
    } else if (s === "full" && r) {
      return <_Component2 locale={i} nav={r} localeOptions={n} />;
    } else {
      return null;
    }
  }
  e.s(["default", 0, function ({
    children: e,
    header: s,
    locale: a,
    localeOptions: l,
    footerNav: u
  }) {
    let p = (0, f.f)();
    let [g, v] = (0, r.useState)(false);
    let _ = (0, n.q)({
      "flex flex-1 flex-col": g
    });
    let m = <t.Fragment>{p.isMinimal ? <main className={_}>{e}</main> : <_Component3 className={_}>{e}</_Component3>}<E locale={a} localeOptions={l} footerNav={u} pageFlags={p} isNotFound={g} /></t.Fragment>;
    return <h.f.Provider value={v}><div className={(0, n.q)(d.default.shell, {
        contents: !g,
        "flex min-h-svh flex-col [--mini-footer-margin-top-md:0px] [--mini-footer-margin-top:0px]": g
      })}>{p.isMinimal ? m : <t.Fragment>{s}<_Component4 className={_} reserveHeaderSpace={!p.hasHeaderSubnav} transparentHeader={p.transparentHeader}><o.default />{m}</_Component4></t.Fragment>}</div></h.f.Provider>;
  }], 296092);
}, 555102, e => {
  "use strict";

  let t;
  var n = e.i(792082);
  var r = e.i(757253);
  var i = e.i(138914);
  var o = e.i(695351);
  var s = e.i(335186);
  var a = e.i(595364);
  var l = e.i(400451);
  var u = e.i(560092);
  var c = e.i(778359);
  var d = e.i(641600);
  var h = e.i(385814);
  let f = ["gclid", "gbraid", "fbclid", "li_fat_id", "rdt_cid"];
  let p = "ads-click-handoff";
  function g() {
    return !navigator.globalPrivacyControl && d.f.getCookie(c.f.MarketingConsent, {
      forceRefresh: true
    }) === "agreed";
  }
  function v(e) {
    let t = new URLSearchParams(e);
    if (!l.Y.some(([e]) => t.has(e)) && !l.T.some(([e]) => t.has(e))) {
      return;
    }
    let n = new URLSearchParams();
    for (let e of f) {
      let r = t.getAll(e);
      let [i] = r;
      if (r.length === 1 && !!i && !(i.length > 256) && i.trim() === i && !/\p{Cc}/u.test(i)) {
        if (e !== "gbraid" || !n.has("gclid")) {
          n.set(e, i);
        }
      }
    }
    let r = t.getAll("oppref");
    let i = e.replace(/^\?/, "").split("&").find(e => e.startsWith("oppref="))?.slice(7);
    let o = n.toString();
    if (i && i.length <= 512 && r.length === 1 && r[0].trim() && !/\p{Cc}/u.test(r[0])) {
      return o + (o ? "&" : "") + "oppref=" + i;
    } else {
      return o;
    }
  }
  function _(e) {
    if (!e.persisted) {
      t = undefined;
    }
  }
  let _Component5 = () => {
    let e;
    let n;
    let m = (0, r.useSearchParams)();
    e = (0, a.U)();
    n = (0, r.useSearchParams)();
    (0, i.useEffect)(() => {
      if (!(0, h.G)(location.pathname)) {
        t = undefined;
        return;
      }
      let e = () => {
        t = g() ? v(location.search) ?? t : undefined;
      };
      t ??= function () {
        try {
          let e = sessionStorage.getItem(p);
          if (!e || (sessionStorage.removeItem(p), !document.referrer || !g())) {
            return;
          }
          let t = new URL(document.referrer);
          let {
            from: n,
            to: r,
            expires: i,
            clicks: o
          } = JSON.parse(e);
          if (t.origin === location.origin && t.pathname === n && (0, h.G)(n) && r === location.pathname && i > Date.now() && typeof o == "string") {
            return v(o);
          }
        } catch {}
      }();
      e();
      let n = n => {
        if (n.button !== +(n.type === "auxclick") || n.defaultPrevented || !(n.target instanceof Element)) {
          return;
        }
        let r = n.target.closest("a[href]");
        if (!(r instanceof HTMLAnchorElement) || !(0, h.G)(location.pathname)) {
          return;
        }
        let i = (0, h.N)(r.href);
        if (i && i.searchParams.get(u.n) === (0, l.$)()) {
          e();
          if (!t) {
            return;
          }
          for (let e of [...f, "oppref"]) {
            i.searchParams.delete(e);
          }
          i.search += "&" + t;
          let n = r.href;
          r.href = i.href;
          window.setTimeout(() => {
            if (r.href === i.href) {
              r.href = n;
            }
          }, 0);
          return;
        }
        if (n.type === "click" && !n.metaKey && !n.ctrlKey && !n.shiftKey && !n.altKey && (!r.target || r.target === "_self") && r.origin === location.origin && (0, h.G)(r.pathname) && (e(), t)) {
          try {
            sessionStorage.setItem(p, JSON.stringify({
              from: location.pathname,
              to: r.pathname,
              expires: Date.now() + 30000,
              clicks: t
            }));
          } catch {}
        }
      };
      window.addEventListener("pagehide", _);
      window.addEventListener(o.f, e);
      document.addEventListener("click", n);
      document.addEventListener("auxclick", n);
      return () => {
        window.removeEventListener("pagehide", _);
        window.removeEventListener(o.f, e);
        document.removeEventListener("click", n);
        document.removeEventListener("auxclick", n);
      };
    }, [e, n]);
    (0, i.useEffect)(() => {
      let e = () => {
        if (d.f.getCookie(c.f.MarketingConsent) === "agreed") {
          s.f.setAdAttributionCookies(m);
        }
      };
      e();
      window.addEventListener(o.f, e);
      return () => {
        window.removeEventListener(o.f, e);
      };
    }, [m]);
    return null;
  };
  e.s(["default", 0, function () {
    return <i.Suspense><_Component5 /></i.Suspense>;
  }], 555102);
}, 695477, e => {
  "use strict";

  var t = e.i(138914);
  var n = e.i(767698);
  e.s(["default", 0, function () {
    t.default.useEffect(() => {
      e.A(846657).then(e => e.default(t.default, n.default, 1000)).catch(() => {});
    }, []);
    return null;
  }]);
}, 595617, e => {
  "use strict";

  let t;
  var n;
  var r;
  var o = e.i(138914);
  e.i(724377);
  var s = e.i(138231);
  var a = e.i(884543);
  var l = e.i(824627);
  var u = e.i(735579);
  function c() {
    if (u.default !== undefined && u.default.env) {
      return u.default.env;
    } else {
      return {};
    }
  }
  var d = e.i(683235);
  var h = e.i(50114);
  function f(e, t, n, r) {
    var o = [e, t, n, r];
    var s = (0, h.d)(e) ? e.event : e;
    if (!s || !(0, h.Z)(s)) {
      throw Error("Event missing");
    }
    var a = (0, h.d)(e) ? e.properties ?? {} : (0, h.d)(t) ? t : {};
    var l = {};
    if (!(0, h.U)(n)) {
      l = n ?? {};
    }
    if ((0, h.d)(e) && !(0, h.U)(t)) {
      l = t ?? {};
    }
    return [s, a, l, o.find(h.U)];
  }
  function p(e, t, n, r, i) {
    var o;
    var s;
    var a = null;
    var l = null;
    var u = [e, t, n, r, i];
    var c = u.filter(h.Z);
    if (c.length === 1) {
      l = (0, h.Z)(u[1]) ? u[1] : c[0];
      a = null;
    } else if (c.length === 2) {
      if (typeof u[0] == "string") {
        a = u[0];
      }
      if (typeof u[1] == "string") {
        l = u[1];
      }
    }
    var d = u.find(h.U);
    var f = u.filter(h.d);
    if (f.length === 1) {
      if ((0, h.d)(u[2])) {
        s = {};
        o = u[2];
      } else if ((0, h.d)(u[3])) {
        o = {};
        s = u[3];
      } else {
        o = f[0];
        s = {};
      }
    } else if (f.length === 2) {
      o = f[0];
      s = f[1];
    }
    return [a, l, o ??= {}, s ??= {}, d];
  }
  function g(e) {
    return function () {
      var i = [];
      for (var o = 0; o < arguments.length; o++) {
        i[o] = arguments[o];
      }
      var s = {};
      var a = ["callback", "options", "traits", "id"];
      for (var l = 0; l < i.length; l++) {
        var u = i[l];
        var c = a.pop();
        if (c === "id") {
          if ((0, h.Z)(u) || (0, h.H)(u)) {
            s.id = u.toString();
            continue;
          }
          if (u == null) {
            continue;
          }
          c = a.pop();
        }
        if ((c === "traits" || c === "options") && (u == null || (0, h.d)(u))) {
          s[c] = u;
        }
        if ((0, h.U)(u)) {
          s.callback = u;
          break;
        }
      }
      return [s.id ?? e.id(), s.traits ?? {}, s.options ?? {}, s.callback];
    };
  }
  function v(e, t, n, r) {
    if ((0, h.H)(e)) {
      e = e.toString();
    }
    if ((0, h.H)(t)) {
      t = t.toString();
    }
    var i = [e, t, n, r];
    var o = i.filter(h.Z);
    var s = o[0];
    var a = s === undefined ? e : s;
    var l = o[1];
    var u = i.filter(h.d)[0];
    return [a, l === undefined ? null : l, u === undefined ? {} : u, i.find(h.U)];
  }
  var _ = e.i(156854);
  var m = e.i(631770);
  var y = e.i(255269);
  var b = e.i(329888);
  var w = e.i(808982);
  function S(e, t, n, r, i, o) {
    return {
      __t: "bpc",
      c: t,
      p: r,
      u: e,
      s: n,
      t: i,
      r: o
    };
  }
  var E = Object.keys(S("", "", "", "", "", ""));
  function k(e) {
    var t = e.indexOf("#");
    if (t === -1) {
      return e;
    } else {
      return e.slice(0, t);
    }
  }
  function C(e) {
    try {
      return new URL(e).pathname;
    } catch (t) {
      if (e[0] === "/") {
        return e;
      } else {
        return "/" + e;
      }
    }
  }
  function I(e) {
    var t = e.c;
    var n = e.p;
    var r = e.s;
    var i = e.u;
    var o = e.r;
    var s = e.t;
    var a = t ? C(t) : n;
    var l = t ? t.indexOf("?") > -1 ? t : t + r : k(i);
    return {
      path: a,
      referrer: o,
      search: r,
      title: s,
      url: l
    };
  }
  function x() {
    var e = document.querySelector("link[rel='canonical']");
    return S(location.href, e && e.getAttribute("href") || undefined, location.search, location.pathname, document.title, document.referrer);
  }
  function M(e, t = I(x())) {
    var n;
    var r;
    var i;
    var o = e.context;
    if (e.type === "page") {
      i = e.properties && (n = e.properties, r = Object.keys(t), Object.assign.apply(Object, (0, l.p)([{}], r.map(function (e) {
        var t;
        if (n && Object.prototype.hasOwnProperty.call(n, e)) {
          (t = {})[e] = n[e];
          return t;
        }
      }), false)));
      e.properties = (0, l.u)((0, l.u)((0, l.u)({}, t), e.properties), e.name ? {
        name: e.name
      } : {});
    }
    o.page = (0, l.u)((0, l.u)((0, l.u)({}, t), i), o.page);
  }
  var L = e.i(163007);
  var D = function (e) {
    function t(t, n) {
      var r = e.call(this, `${t} ${n}`) || this;
      r.field = t;
      return r;
    }
    (0, l.w)(t, e);
    return t;
  }(Error);
  var O = "is not a string";
  var P = "is not an object";
  function R(e) {
    this.settings = e;
    this.createMessageId = e.createMessageId;
    this.onEventMethodCall = e.onEventMethodCall ?? function () {};
    this.onFinishedEvent = e.onFinishedEvent ?? function () {};
  }
  var j = function (e) {
    function t(t) {
      var n = e.call(this, {
        createMessageId: function () {
          return `ajs-next-${Date.now()}-${(0, w.f)()}`;
        },
        onEventMethodCall: function (e) {
          var t = e.options;
          n.maybeUpdateAnonId(t);
        },
        onFinishedEvent: function (e) {
          n.addIdentity(e);
          return e;
        }
      }) || this;
      n.user = t;
      return n;
    }
    (0, l.w)(t, e);
    t.prototype.maybeUpdateAnonId = function (e) {
      if (e == null ? undefined : e.anonymousId) {
        this.user.anonymousId(e.anonymousId);
      }
    };
    t.prototype.addIdentity = function (e) {
      if (this.user.id()) {
        e.userId = this.user.id();
      }
      if (this.user.anonymousId()) {
        e.anonymousId = this.user.anonymousId();
      }
    };
    t.prototype.track = function (t, n, r, i, o) {
      var s = e.prototype.track.call(this, t, n, r, i);
      M(s, o);
      return s;
    };
    t.prototype.page = function (t, n, r, i, o, s) {
      var a = e.prototype.page.call(this, t, n, r, i, o);
      M(a, s);
      return a;
    };
    t.prototype.screen = function (t, n, r, i, o, s) {
      var a = e.prototype.screen.call(this, t, n, r, i, o);
      M(a, s);
      return a;
    };
    t.prototype.identify = function (t, n, r, i, o) {
      var s = e.prototype.identify.call(this, t, n, r, i);
      M(s, o);
      return s;
    };
    t.prototype.group = function (t, n, r, i, o) {
      var s = e.prototype.group.call(this, t, n, r, i);
      M(s, o);
      return s;
    };
    t.prototype.alias = function (t, n, r, i, o) {
      var s = e.prototype.alias.call(this, t, n, r, i);
      M(s, o);
      return s;
    };
    return t;
  }(function () {
    function e(e) {
      this.settings = new R(e);
    }
    e.prototype.track = function (e, t, n, r) {
      this.settings.onEventMethodCall({
        type: "track",
        options: n
      });
      return this.normalize((0, l.u)((0, l.u)({}, this.baseEvent()), {
        event: e,
        type: "track",
        properties: t ?? {},
        options: (0, l.u)({}, n),
        integrations: (0, l.u)({}, r)
      }));
    };
    e.prototype.page = function (e, t, n, r, i) {
      this.settings.onEventMethodCall({
        type: "page",
        options: r
      });
      var s = {
        type: "page",
        properties: (0, l.u)({}, n),
        options: (0, l.u)({}, r),
        integrations: (0, l.u)({}, i)
      };
      if (e !== null) {
        s.category = e;
        s.properties = s.properties ?? {};
        s.properties.category = e;
      }
      if (t !== null) {
        s.name = t;
      }
      return this.normalize((0, l.u)((0, l.u)({}, this.baseEvent()), s));
    };
    e.prototype.screen = function (e, t, n, r, i) {
      this.settings.onEventMethodCall({
        type: "screen",
        options: r
      });
      var o = {
        type: "screen",
        properties: (0, l.u)({}, n),
        options: (0, l.u)({}, r),
        integrations: (0, l.u)({}, i)
      };
      if (e !== null) {
        o.category = e;
      }
      if (t !== null) {
        o.name = t;
      }
      return this.normalize((0, l.u)((0, l.u)({}, this.baseEvent()), o));
    };
    e.prototype.identify = function (e, t, n, r) {
      this.settings.onEventMethodCall({
        type: "identify",
        options: n
      });
      return this.normalize((0, l.u)((0, l.u)({}, this.baseEvent()), {
        type: "identify",
        userId: e,
        traits: t ?? {},
        options: (0, l.u)({}, n),
        integrations: r
      }));
    };
    e.prototype.group = function (e, t, n, r) {
      this.settings.onEventMethodCall({
        type: "group",
        options: n
      });
      return this.normalize((0, l.u)((0, l.u)({}, this.baseEvent()), {
        type: "group",
        traits: t ?? {},
        options: (0, l.u)({}, n),
        integrations: (0, l.u)({}, r),
        groupId: e
      }));
    };
    e.prototype.alias = function (e, t, n, r) {
      this.settings.onEventMethodCall({
        type: "alias",
        options: n
      });
      var i = {
        userId: e,
        type: "alias",
        options: (0, l.u)({}, n),
        integrations: (0, l.u)({}, r)
      };
      if (t !== null) {
        i.previousId = t;
      }
      if (e === undefined) {
        return this.normalize((0, l.u)((0, l.u)({}, i), this.baseEvent()));
      } else {
        return this.normalize((0, l.u)((0, l.u)({}, this.baseEvent()), i));
      }
    };
    e.prototype.baseEvent = function () {
      return {
        integrations: {},
        options: {}
      };
    };
    e.prototype.context = function (e) {
      var n = ["userId", "anonymousId", "timestamp", "messageId"];
      delete e.integrations;
      var r = Object.keys(e);
      var i = e.context ?? {};
      var o = {};
      r.forEach(function (t) {
        if (t !== "context") {
          if (n.includes(t)) {
            (0, L.f)(o, t, e[t]);
          } else {
            (0, L.f)(i, t, e[t]);
          }
        }
      });
      return [i, o];
    };
    e.prototype.normalize = function (e) {
      var t;
      var r;
      var i = Object.keys(e.integrations ?? {}).reduce(function (t, n) {
        var r;
        var i;
        return (0, l.u)((0, l.u)({}, t), ((r = {})[n] = !!((i = e.integrations) == null ? undefined : i[n]), r));
      }, {});
      t = e.options || {};
      e.options = Object.keys(t).filter(function (e) {
        return function (e, t) {
          return t !== undefined;
        }(e, t[e]);
      }).reduce(function (e, n) {
        e[n] = t[n];
        return e;
      }, {});
      var o = (0, l.u)((0, l.u)({}, i), (r = e.options) == null ? undefined : r.integrations);
      var s = e.options ? this.context(e.options) : [];
      var a = s[0];
      var u = s[1];
      var c = e.options;
      var d = (0, l.z)(e, ["options"]);
      var f = (0, l.u)((0, l.u)((0, l.u)((0, l.u)({
        timestamp: new Date()
      }, d), {
        context: a,
        integrations: o
      }), u), {
        messageId: c.messageId || this.settings.createMessageId()
      });
      this.settings.onFinishedEvent(f);
      (function (e) {
        if (!(0, h.u)(e)) {
          throw new D("Event", "is nil");
        }
        if (typeof e != "object") {
          throw new D("Event", P);
        }
        if (!(0, h.Z)(e.type)) {
          throw new D(".type", O);
        }
        if (!(0, h.Z)(e.messageId)) {
          throw new D(".messageId", O);
        }
        if (e.type === "track") {
          if (!(0, h.Z)(e.event)) {
            throw new D(".event", O);
          }
          if (!(0, h.d)(e.properties)) {
            throw new D(".properties", P);
          }
        }
        if (["group", "identify"].includes(e.type)) {
          (function (e) {
            if (!(0, h.d)(e.traits)) {
              throw new D(".traits", P);
            }
          })(e);
        }
      })(f);
      return f;
    };
    return e;
  }());
  function A(e) {
    return "addMiddleware" in e && e.type === "destination";
  }
  var F = e.i(660669);
  var T = e.i(891509);
  var U = e.i(843728);
  function N() {
    var e;
    var t;
    var n = 0;
    return {
      done: function () {
        return e;
      },
      run: function (r) {
        var i = r();
        if (typeof i == "object" && i !== null && "then" in i && typeof i.then == "function") {
          if (++n == 1) {
            e = new Promise(function (e) {
              return t = e;
            });
          }
          i.finally(function () {
            return --n == 0 && t();
          });
        }
        return i;
      }
    };
  }
  var B = e.i(328814);
  var q = function (e) {
    function t(t) {
      return e.call(this, typeof t == "string" ? new F.f(4, t) : t) || this;
    }
    (0, l.w)(t, e);
    t.prototype.flush = function () {
      return (0, l.W)(this, undefined, undefined, function () {
        return (0, l.t)(this, function (t) {
          if ((0, _.H)()) {
            return [2, []];
          } else {
            return [2, e.prototype.flush.call(this)];
          }
        });
      });
    };
    return t;
  }(function (e) {
    function t(t) {
      var n = e.call(this) || this;
      n.criticalTasks = N();
      n.plugins = [];
      n.failedInitializations = [];
      n.flushing = false;
      n.queue = t;
      n.queue.on(T.R, function () {
        n.scheduleFlush(0);
      });
      return n;
    }
    (0, l.w)(t, e);
    t.prototype.register = function (e, t, n) {
      return (0, l.W)(this, undefined, undefined, function () {
        var r;
        var i;
        var o = this;
        return (0, l.t)(this, function (s) {
          switch (s.label) {
            case 0:
              this.plugins.push(t);
              r = function (n) {
                o.failedInitializations.push(t.name);
                o.emit("initialization_failure", t);
                console.warn(t.name, n);
                e.log("warn", "Failed to load destination", {
                  plugin: t.name,
                  error: n
                });
                o.plugins = o.plugins.filter(function (e) {
                  return e !== t;
                });
              };
              if (t.type !== "destination" || t.name === "Segment.io") {
                return [3, 1];
              }
              t.load(e, n).catch(r);
              return [3, 4];
            case 1:
              s.trys.push([1, 3,, 4]);
              return [4, t.load(e, n)];
            case 2:
              s.sent();
              return [3, 4];
            case 3:
              i = s.sent();
              r(i);
              return [3, 4];
            case 4:
              return [2];
          }
        });
      });
    };
    t.prototype.deregister = function (e, t, n) {
      return (0, l.W)(this, undefined, undefined, function () {
        var r;
        return (0, l.t)(this, function (i) {
          switch (i.label) {
            case 0:
              i.trys.push([0, 3,, 4]);
              if (!t.unload) {
                return [3, 2];
              }
              return [4, Promise.resolve(t.unload(e, n))];
            case 1:
              i.sent();
              i.label = 2;
            case 2:
              this.plugins = this.plugins.filter(function (e) {
                return e.name !== t.name;
              });
              return [3, 4];
            case 3:
              r = i.sent();
              e.log("warn", "Failed to unload destination", {
                plugin: t.name,
                error: r
              });
              return [3, 4];
            case 4:
              return [2];
          }
        });
      });
    };
    t.prototype.dispatch = function (e) {
      return (0, l.W)(this, undefined, undefined, function () {
        var t;
        return (0, l.t)(this, function (n) {
          e.log("debug", "Dispatching");
          e.stats.increment("message_dispatched");
          this.queue.push(e);
          t = this.subscribeToDelivery(e);
          this.scheduleFlush(0);
          return [2, t];
        });
      });
    };
    t.prototype.subscribeToDelivery = function (e) {
      return (0, l.W)(this, undefined, undefined, function () {
        var t = this;
        return (0, l.t)(this, function (n) {
          return [2, new Promise(function (n) {
            function r(i, o) {
              if (i.isSame(e)) {
                t.off("flush", r);
                n(i);
              }
            }
            t.on("flush", r);
          })];
        });
      });
    };
    t.prototype.dispatchSingle = function (e) {
      return (0, l.W)(this, undefined, undefined, function () {
        var t = this;
        return (0, l.t)(this, function (n) {
          e.log("debug", "Dispatching");
          e.stats.increment("message_dispatched");
          this.queue.updateAttempts(e);
          e.attempts = 1;
          return [2, this.deliver(e).catch(function (n) {
            if (t.enqueuRetry(n, e)) {
              return t.subscribeToDelivery(e);
            } else {
              e.setFailedDelivery({
                reason: n
              });
              return e;
            }
          })];
        });
      });
    };
    t.prototype.isEmpty = function () {
      return this.queue.length === 0;
    };
    t.prototype.scheduleFlush = function (e) {
      var t = this;
      if (e === undefined) {
        e = 500;
      }
      if (!this.flushing) {
        this.flushing = true;
        setTimeout(function () {
          t.flush().then(function () {
            setTimeout(function () {
              t.flushing = false;
              if (t.queue.length) {
                t.scheduleFlush(0);
              }
            }, 0);
          });
        }, e);
      }
    };
    t.prototype.deliver = function (e) {
      return (0, l.W)(this, undefined, undefined, function () {
        var n;
        var r;
        var i;
        var o;
        var s;
        return (0, l.t)(this, function (a) {
          switch (a.label) {
            case 0:
              return [4, this.criticalTasks.done()];
            case 1:
              a.sent();
              n = Date.now();
              a.label = 2;
            case 2:
              a.trys.push([2, 4,, 5]);
              return [4, this.flushOne(e)];
            case 3:
              e = a.sent();
              r = Date.now() - n;
              if (i = e.failedDelivery()) {
                o = i.reason instanceof Error ? i.reason : Error(String(i.reason ?? "Unknown delivery failure"));
                e.log("error", "Failed to deliver", o);
                this.emit("delivery_failure", e, o);
                e.stats.increment("delivery_failed");
                return [2, e];
              }
              this.emit("delivery_success", e);
              e.stats.gauge("delivered", r);
              e.log("debug", "Delivered", e.event);
              return [2, e];
            case 4:
              o = s = a.sent();
              e.log("error", "Failed to deliver", o);
              this.emit("delivery_failure", e, o);
              e.stats.increment("delivery_failed");
              throw s;
            case 5:
              return [2];
          }
        });
      });
    };
    t.prototype.enqueuRetry = function (e, t) {
      return (!(e instanceof U.a) || !!e.retry) && this.queue.pushWithBackoff(t);
    };
    t.prototype.flush = function () {
      return (0, l.W)(this, undefined, undefined, function () {
        var e;
        var t;
        var n;
        return (0, l.t)(this, function (r) {
          switch (r.label) {
            case 0:
              if (this.queue.length === 0 || !(e = this.queue.pop())) {
                return [2, []];
              }
              e.attempts = this.queue.getAttempts(e);
              r.label = 1;
            case 1:
              r.trys.push([1, 3,, 4]);
              return [4, this.deliver(e)];
            case 2:
              t = !(e = r.sent()).failedDelivery();
              this.emit("flush", e, t);
              return [3, 4];
            case 3:
              n = r.sent();
              if (!this.enqueuRetry(n, e)) {
                e.setFailedDelivery({
                  reason: n
                });
                this.emit("flush", e, false);
              }
              return [2, []];
            case 4:
              return [2, [e]];
          }
        });
      });
    };
    t.prototype.isReady = function () {
      return true;
    };
    t.prototype.availableExtensions = function (e) {
      var t;
      var n;
      t = "type";
      n = {};
      this.plugins.filter(function (t) {
        if (t.type !== "destination" && t.name !== "Segment.io") {
          return true;
        }
        var n;
        var o = undefined;
        if ((n = t.alternativeNames) != null) {
          n.forEach(function (t) {
            if (e[t] !== undefined) {
              o = e[t];
            }
          });
        }
        return e[t.name] ?? o ?? (t.name === "Segment.io" || e.All) !== false;
      }).forEach(function (e) {
        var i = undefined;
        if (typeof t == "string") {
          var o = e[t];
          i = typeof o != "string" ? JSON.stringify(o) : o;
        } else if (t instanceof Function) {
          i = t(e);
        }
        if (i !== undefined) {
          n[i] = (0, l.p)((0, l.p)([], n[i] ?? [], true), [e], false);
        }
      });
      var r = n;
      var i = r.before;
      var o = r.enrichment;
      var s = r.destination;
      var a = r.after;
      return {
        before: i === undefined ? [] : i,
        enrichment: o === undefined ? [] : o,
        destinations: s === undefined ? [] : s,
        after: a === undefined ? [] : a
      };
    };
    t.prototype.flushOne = function (e) {
      return (0, l.W)(this, undefined, undefined, function () {
        var r;
        var i;
        var o;
        var s;
        var a;
        var u;
        var c;
        var d;
        var h;
        var f;
        var p;
        var g;
        var v;
        return (0, l.t)(this, function (l) {
          switch (l.label) {
            case 0:
              if (!this.isReady()) {
                throw Error("Not ready");
              }
              if (e.attempts > 1) {
                this.emit("delivery_retry", e);
              }
              i = (r = this.availableExtensions(e.event.integrations ?? {})).before;
              o = r.enrichment;
              s = 0;
              a = i;
              l.label = 1;
            case 1:
              if (!(s < a.length)) {
                return [3, 4];
              }
              u = a[s];
              return [4, (0, B.B)(e, u)];
            case 2:
              if ((c = l.sent()) instanceof U.W) {
                e = c;
              }
              this.emit("message_enriched", e, u);
              l.label = 3;
            case 3:
              s++;
              return [3, 1];
            case 4:
              d = 0;
              h = o;
              l.label = 5;
            case 5:
              if (!(d < h.length)) {
                return [3, 8];
              }
              f = h[d];
              return [4, (0, B.R)(e, f)];
            case 6:
              if ((c = l.sent()) instanceof U.W) {
                e = c;
              }
              this.emit("message_enriched", e, f);
              l.label = 7;
            case 7:
              d++;
              return [3, 5];
            case 8:
              g = (p = this.availableExtensions(e.event.integrations ?? {})).destinations;
              v = p.after;
              return [4, new Promise(function (t, n) {
                setTimeout(function () {
                  Promise.all(g.map(function (t) {
                    return (0, B.R)(e, t);
                  })).then(t).catch(n);
                }, 0);
              })];
            case 9:
              l.sent();
              e.stats.increment("message_delivered");
              this.emit("message_delivered", e);
              return [4, Promise.all(v.map(function (t) {
                return (0, B.R)(e, t);
              }))];
            case 10:
              l.sent();
              return [2, e];
          }
        });
      });
    };
    return t;
  }(b.f));
  function K(e) {
    var t = e.constructor.prototype;
    for (var n = 0, r = Object.getOwnPropertyNames(t); n < r.length; n++) {
      var i = r[n];
      if (i !== "constructor") {
        var o = Object.getOwnPropertyDescriptor(e.constructor.prototype, i);
        if (o && typeof o.value == "function") {
          e[i] = e[i].bind(e);
        }
      }
    }
    return e;
  }
  function z(e, t, n, r) {
    console.warn(`${e.constructor.name}: Can't ${t} key "${n}" | Err: ${r}`);
  }
  var W = function () {
    function e(e) {
      this.stores = e;
    }
    e.prototype.get = function (e) {
      var t = null;
      for (var n = 0, r = this.stores; n < r.length; n++) {
        var i = r[n];
        try {
          if ((t = i.get(e)) != null) {
            return t;
          }
        } catch (t) {
          z(i, "get", e, t);
        }
      }
      return null;
    };
    e.prototype.set = function (e, t) {
      this.stores.forEach(function (n) {
        try {
          n.set(e, t);
        } catch (t) {
          z(n, "set", e, t);
        }
      });
    };
    e.prototype.clear = function (e) {
      this.stores.forEach(function (t) {
        try {
          t.remove(e);
        } catch (n) {
          z(t, "remove", e, n);
        }
      });
    };
    e.prototype.getAndSync = function (e) {
      var t = this.get(e);
      var n = typeof t == "number" ? t.toString() : t;
      this.set(e, n);
      return n;
    };
    return e;
  }();
  var $ = function () {
    function e() {
      this.cache = {};
    }
    e.prototype.get = function (e) {
      return this.cache[e] ?? null;
    };
    e.prototype.set = function (e, t) {
      this.cache[e] = t;
    };
    e.prototype.remove = function (e) {
      delete this.cache[e];
    };
    return e;
  }();
  var H = {
    Cookie: "cookie",
    LocalStorage: "localStorage",
    Memory: "memory"
  };
  function V(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) {
        e[r] = n[r];
      }
    }
    return e;
  }
  var G = function e(t, n) {
    function r(e, r, i) {
      if (typeof document !== "undefined") {
        if (typeof (i = V({}, n, i)).expires == "number") {
          i.expires = new Date(Date.now() + i.expires * 86400000);
        }
        i.expires &&= i.expires.toUTCString();
        e = encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent).replace(/[()]/g, escape);
        var o = "";
        for (var s in i) {
          if (i[s]) {
            o += "; " + s;
            if (i[s] !== true) {
              o += "=" + i[s].split(";")[0];
            }
          }
        }
        return document.cookie = e + "=" + t.write(r, e) + o;
      }
    }
    return Object.create({
      set: r,
      get: function (e) {
        if (typeof document !== "undefined" && (!arguments.length || e)) {
          for (var n = document.cookie ? document.cookie.split("; ") : [], r = {}, i = 0; i < n.length; i++) {
            var o = n[i].split("=");
            var s = o.slice(1).join("=");
            try {
              var a = decodeURIComponent(o[0]);
              r[a] = t.read(s, a);
              if (e === a) {
                break;
              }
            } catch (e) {}
          }
          if (e) {
            return r[e];
          } else {
            return r;
          }
        }
      },
      remove: function (e, t) {
        r(e, "", V({}, t, {
          expires: -1
        }));
      },
      withAttributes: function (t) {
        return e(this.converter, V({}, this.attributes, t));
      },
      withConverter: function (t) {
        return e(V({}, this.converter, t), this.attributes);
      }
    }, {
      attributes: {
        value: Object.freeze(n)
      },
      converter: {
        value: Object.freeze(t)
      }
    });
  }({
    read: function (e) {
      if (e[0] === "\"") {
        e = e.slice(1, -1);
      }
      return e.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
    },
    write: function (e) {
      return encodeURIComponent(e).replace(/%(2[346BF]|3[AC-F]|40|5[BDE]|60|7[BCD])/g, decodeURIComponent);
    }
  }, {
    path: "/"
  });
  function J(e) {
    var t = function (e) {
      try {
        return new URL(e);
      } catch (e) {
        return;
      }
    }(e);
    if (t) {
      for (var n = function (e) {
          var t = e.hostname.split(".");
          var n = t[t.length - 1];
          var r = [];
          if (t.length === 4 && parseInt(n, 10) > 0 || t.length <= 1) {
            return r;
          }
          for (var i = t.length - 2; i >= 0; --i) {
            r.push(t.slice(i).join("."));
          }
          return r;
        }(t), r = 0; r < n.length; ++r) {
        var i = "__tld__";
        var o = n[r];
        var s = {
          domain: "." + o
        };
        try {
          G.set(i, "1", s);
          if (G.get(i)) {
            G.remove(i, s);
            return o;
          }
        } catch (e) {
          return;
        }
      }
    }
  }
  var Q = function () {
    function e(t = e.defaults) {
      this.options = (0, l.u)((0, l.u)({}, e.defaults), t);
    }
    Object.defineProperty(e, "defaults", {
      get: function () {
        return {
          maxage: 365,
          domain: J(window.location.href),
          path: "/",
          sameSite: "Lax"
        };
      },
      enumerable: false,
      configurable: true
    });
    e.prototype.opts = function () {
      return {
        sameSite: this.options.sameSite,
        expires: this.options.maxage,
        domain: this.options.domain,
        path: this.options.path,
        secure: this.options.secure
      };
    };
    e.prototype.get = function (e) {
      try {
        var n = G.get(e);
        if (n == null) {
          return null;
        }
        try {
          return JSON.parse(n) ?? null;
        } catch (e) {
          return n ?? null;
        }
      } catch (e) {
        return null;
      }
    };
    e.prototype.set = function (e, t) {
      if (typeof t == "string") {
        G.set(e, t, this.opts());
      } else if (t === null) {
        G.remove(e, this.opts());
      } else {
        G.set(e, JSON.stringify(t), this.opts());
      }
    };
    e.prototype.remove = function (e) {
      return G.remove(e, this.opts());
    };
    return e;
  }();
  var X = function () {
    function e() {}
    e.prototype.localStorageWarning = function (e, t) {
      console.warn(`Unable to access ${e}, localStorage may be ${t}`);
    };
    e.prototype.get = function (e) {
      try {
        var n = localStorage.getItem(e);
        if (n === null) {
          return null;
        }
        try {
          return JSON.parse(n) ?? null;
        } catch (e) {
          return n ?? null;
        }
      } catch (t) {
        this.localStorageWarning(e, "unavailable");
        return null;
      }
    };
    e.prototype.set = function (e, t) {
      try {
        localStorage.setItem(e, JSON.stringify(t));
      } catch (t) {
        this.localStorageWarning(e, "full");
      }
    };
    e.prototype.remove = function (e) {
      try {
        return localStorage.removeItem(e);
      } catch (t) {
        this.localStorageWarning(e, "unavailable");
      }
    };
    return e;
  }();
  function Y(e) {
    return e && e.stores && Array.isArray(e.stores) && e.stores.every(function (e) {
      return Object.values(H).includes(e);
    });
  }
  function Z(e) {
    return e.map(function (e) {
      var t;
      var n;
      if (typeof e == "object" && e.name !== undefined) {
        t = e.name;
        n = e.settings;
      } else {
        t = e;
      }
      switch (t) {
        case H.Cookie:
          return new Q(n);
        case H.LocalStorage:
          return new X();
        case H.Memory:
          return new $();
        default:
          throw Error(`Unknown Store Type: ${e}`);
      }
    });
  }
  function ee(e, t) {
    return e.map(function (e) {
      if (t && e === H.Cookie) {
        return {
          name: e,
          settings: t
        };
      } else {
        return e;
      }
    });
  }
  var et = {
    persist: true,
    cookie: {
      key: "ajs_user_id",
      oldKey: "ajs_user"
    },
    localStorage: {
      key: "ajs_user_traits"
    }
  };
  var en = function () {
    function e(e = et, t) {
      var n;
      var i;
      var s = this;
      this.options = {};
      this.id = function (e) {
        if (s.options.disable) {
          return null;
        }
        var t = s.identityStore.getAndSync(s.idKey);
        if (e !== undefined) {
          s.identityStore.set(s.idKey, e);
          if (e !== t && t !== null && e !== null) {
            s.anonymousId(null);
          }
        }
        var n = s.identityStore.getAndSync(s.idKey);
        if (n) {
          return n;
        }
        var r = s.legacyUserStore.get(et.cookie.oldKey);
        if (r) {
          if (typeof r == "object") {
            return r.id;
          } else {
            return r;
          }
        } else {
          return null;
        }
      };
      this.anonymousId = function (e) {
        var n;
        if (s.options.disable) {
          return null;
        }
        if (e === undefined) {
          var r = s.identityStore.getAndSync(s.anonKey) ?? ((n = s.legacySIO()) == null ? undefined : n[0]);
          if (r) {
            return r;
          }
        }
        if (e === null) {
          s.identityStore.set(s.anonKey, null);
        } else {
          s.identityStore.set(s.anonKey, e ?? (0, w.f)());
        }
        return s.identityStore.getAndSync(s.anonKey);
      };
      this.traits = function (e) {
        if (!s.options.disable) {
          if (e === null) {
            e = {};
          }
          if (e) {
            s.traitsStore.set(s.traitsKey, e ?? {});
          }
          return s.traitsStore.get(s.traitsKey) ?? {};
        }
      };
      this.options = (0, l.u)((0, l.u)({}, et), e);
      this.cookieOptions = t;
      this.idKey = ((n = e.cookie) == null ? undefined : n.key) ?? et.cookie.key;
      this.traitsKey = ((i = e.localStorage) == null ? undefined : i.key) ?? et.localStorage.key;
      this.anonKey = "ajs_anonymous_id";
      this.identityStore = this.createStorage(this.options, t);
      this.legacyUserStore = this.createStorage(this.options, t, function (e) {
        return e === H.Cookie;
      });
      this.traitsStore = this.createStorage(this.options, t, function (e) {
        return e !== H.Cookie;
      });
      var a = this.legacyUserStore.get(et.cookie.oldKey);
      if (a && typeof a == "object") {
        if (a.id) {
          this.id(a.id);
        }
        if (a.traits) {
          this.traits(a.traits);
        }
      }
      K(this);
    }
    e.prototype.legacySIO = function () {
      var e = this.legacyUserStore.get("_sio");
      if (!e) {
        return null;
      }
      var t = e.split("----");
      return [t[0], t[1]];
    };
    e.prototype.identify = function (e, t) {
      if (!this.options.disable) {
        t = t ?? {};
        var n = this.id();
        if (n === null || n === e) {
          t = (0, l.u)((0, l.u)({}, this.traits()), t);
        }
        if (e) {
          this.id(e);
        }
        this.traits(t);
      }
    };
    e.prototype.logout = function () {
      this.anonymousId(null);
      this.id(null);
      this.traits({});
    };
    e.prototype.reset = function () {
      this.logout();
      this.identityStore.clear(this.idKey);
      this.identityStore.clear(this.anonKey);
      this.traitsStore.clear(this.traitsKey);
    };
    e.prototype.load = function () {
      return new e(this.options, this.cookieOptions);
    };
    e.prototype.save = function () {
      return true;
    };
    e.prototype.createStorage = function (e, t, n) {
      var r = [H.LocalStorage, H.Cookie, H.Memory];
      if (e.disable) {
        return new W([]);
      } else if (e.persist) {
        if (e.storage !== undefined && e.storage !== null && Y(e.storage)) {
          r = e.storage.stores;
        }
        if (e.localStorageFallbackDisabled) {
          r = r.filter(function (e) {
            return e !== H.LocalStorage;
          });
        }
        if (n) {
          r = r.filter(n);
        }
        return new W(Z(ee(r, t)));
      } else {
        return new W([new $()]);
      }
    };
    e.defaults = et;
    return e;
  }();
  var er = {
    persist: true,
    cookie: {
      key: "ajs_group_id"
    },
    localStorage: {
      key: "ajs_group_properties"
    }
  };
  var ei = function (e) {
    function t(t = er, n) {
      var r = e.call(this, (0, l.u)((0, l.u)({}, er), t), n) || this;
      r.anonymousId = function (e) {};
      K(r);
      return r;
    }
    (0, l.w)(t, e);
    return t;
  }(en);
  var eo = e.i(845487);
  var es = e.i(825515);
  var ea = e.i(594483);
  var el = e.i(526752);
  function eu(e, t, n) {
    n.getAndRemove(e).forEach(function (e) {
      e_(t, e).catch(console.error);
    });
  }
  var ec = eu.bind(undefined, "on");
  var ed = eu.bind(undefined, "setAnonymousId");
  function eh(e, t) {
    Object.keys(t.calls).forEach(function (n) {
      t.getAndRemove(n).forEach(function (t) {
        setTimeout(function () {
          e_(e, t).catch(console.error);
        }, 0);
      });
    });
  }
  function ef(e) {
    if (ep(e)) {
      return I(e.pop());
    }
  }
  function ep(e) {
    var t = e[e.length - 1];
    if (Object.prototype.toString.call(t).slice(8, -1).toLowerCase() !== "object" || t.__t !== "bpc") {
      return false;
    }
    for (var n in t) {
      if (!E.includes(n)) {
        return false;
      }
    }
    return true;
  }
  function eg(e, t, n = function () {}, r = console.error) {
    this.method = e;
    this.resolve = n;
    this.reject = r;
    this.called = false;
    this.args = t;
  }
  var ev = function () {
    function e() {
      var e = [];
      for (var t = 0; t < arguments.length; t++) {
        e[t] = arguments[t];
      }
      this._callMap = {};
      this.add.apply(this, e);
    }
    Object.defineProperty(e.prototype, "calls", {
      get: function () {
        this._pushSnippetWindowBuffer();
        return this._callMap;
      },
      set: function (e) {
        this._callMap = e;
      },
      enumerable: false,
      configurable: true
    });
    e.prototype.get = function (e) {
      return this.calls[e] ?? [];
    };
    e.prototype.getAndRemove = function (e) {
      var t = this.get(e);
      this.calls[e] = [];
      return t;
    };
    e.prototype.add = function () {
      var e = this;
      var t = [];
      for (var n = 0; n < arguments.length; n++) {
        t[n] = arguments[n];
      }
      t.forEach(function (t) {
        if (["track", "screen", "alias", "group", "page", "identify"].includes(t.method) && !ep(t.args)) {
          t.args = (0, l.p)((0, l.p)([], t.args, true), [x()], false);
        }
        if (e.calls[t.method]) {
          e.calls[t.method].push(t);
        } else {
          e.calls[t.method] = [t];
        }
      });
    };
    e.prototype.clear = function () {
      this._pushSnippetWindowBuffer();
      this.calls = {};
    };
    e.prototype.toArray = function () {
      var e;
      return (e = []).concat.apply(e, Object.values(this.calls));
    };
    e.prototype._pushSnippetWindowBuffer = function () {
      if ((0, el.f)() !== "npm") {
        var e = (0, ea.k)();
        if (Array.isArray(e)) {
          var t = e.splice(0, e.length).map(function (e) {
            return new eg(e[0], e.slice(1));
          });
          this.add.apply(this, t);
        }
      }
    };
    return e;
  }();
  function e_(e, t) {
    return (0, l.W)(this, undefined, undefined, function () {
      var n;
      var r;
      return (0, l.t)(this, function (i) {
        switch (i.label) {
          case 0:
            var o;
            i.trys.push([0, 3,, 4]);
            if (t.called) {
              return [2, undefined];
            }
            t.called = true;
            if (typeof (o = n = e[t.method].apply(e, t.args)) != "object" || o === null || !("then" in o) || typeof o.then != "function") {
              return [3, 2];
            }
            return [4, n];
          case 1:
            i.sent();
            i.label = 2;
          case 2:
            t.resolve(n);
            return [3, 4];
          case 3:
            r = i.sent();
            t.reject(r);
            return [3, 4];
          case 4:
            return [2];
        }
      });
    });
  }
  var em = function () {
    function e(e) {
      var t = this;
      this.trackSubmit = this._createMethod("trackSubmit");
      this.trackClick = this._createMethod("trackClick");
      this.trackLink = this._createMethod("trackLink");
      this.pageView = this._createMethod("pageview");
      this.identify = this._createMethod("identify");
      this.reset = this._createMethod("reset");
      this.group = this._createMethod("group");
      this.track = this._createMethod("track");
      this.ready = this._createMethod("ready");
      this.alias = this._createMethod("alias");
      this.debug = this._createChainableMethod("debug");
      this.page = this._createMethod("page");
      this.once = this._createChainableMethod("once");
      this.off = this._createChainableMethod("off");
      this.on = this._createChainableMethod("on");
      this.addSourceMiddleware = this._createMethod("addSourceMiddleware");
      this.setAnonymousId = this._createMethod("setAnonymousId");
      this.addDestinationMiddleware = this._createMethod("addDestinationMiddleware");
      this.screen = this._createMethod("screen");
      this.register = this._createMethod("register");
      this.deregister = this._createMethod("deregister");
      this.user = this._createMethod("user");
      this.VERSION = eo.f;
      this._preInitBuffer = new ev();
      this._promise = e(this._preInitBuffer);
      this._promise.then(function (e) {
        var n = e[0];
        var r = e[1];
        t.instance = n;
        t.ctx = r;
      }).catch(function () {});
    }
    e.prototype.then = function () {
      var e;
      var t = [];
      for (var n = 0; n < arguments.length; n++) {
        t[n] = arguments[n];
      }
      return (e = this._promise).then.apply(e, t);
    };
    e.prototype.catch = function () {
      var e;
      var t = [];
      for (var n = 0; n < arguments.length; n++) {
        t[n] = arguments[n];
      }
      return (e = this._promise).catch.apply(e, t);
    };
    e.prototype.finally = function () {
      var e;
      var t = [];
      for (var n = 0; n < arguments.length; n++) {
        t[n] = arguments[n];
      }
      return (e = this._promise).finally.apply(e, t);
    };
    e.prototype._createMethod = function (e) {
      var t = this;
      return function () {
        var n;
        var r = [];
        for (var i = 0; i < arguments.length; i++) {
          r[i] = arguments[i];
        }
        if (t.instance) {
          return Promise.resolve((n = t.instance)[e].apply(n, r));
        } else {
          return new Promise(function (n, i) {
            t._preInitBuffer.add(new eg(e, r, n, i));
          });
        }
      };
    };
    e.prototype._createChainableMethod = function (e) {
      var t = this;
      return function () {
        var n;
        var r = [];
        for (var i = 0; i < arguments.length; i++) {
          r[i] = arguments[i];
        }
        if (t.instance) {
          (n = t.instance)[e].apply(n, r);
        } else {
          t._preInitBuffer.add(new eg(e, r));
        }
        return t;
      };
    };
    return e;
  }();
  var ey = e.i(566015);
  var eb = e.i(634129);
  function ew(e) {
    var t = false;
    window.addEventListener("pagehide", function () {
      if (!t) {
        e(t = true);
      }
    });
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState == "hidden") {
        if (t) {
          return;
        }
        t = true;
      } else {
        t = false;
      }
      e(t);
    });
  }
  var eS = function (e) {
    function t(t, n, r = false) {
      var i = e.call(this, t) || this;
      i.retryTimeout = n;
      i.isRetryableWithoutCount = r;
      i.name = "RateLimitError";
      return i;
    }
    (0, l.w)(t, e);
    return t;
  }(Error);
  function eE(e) {
    return (0, l.u)({
      "Content-Type": "text/plain"
    }, typeof e == "function" ? e() : e);
  }
  var ek = {
    408: "retry",
    410: "retry",
    429: "retry",
    460: "retry",
    501: "drop",
    505: "drop",
    511: "drop"
  };
  function eC(e, t, n, r) {
    return Math.min(Math.max(e ?? t, n), r);
  }
  function eI(e, t) {
    if (e.status !== 429) {
      return null;
    }
    var n;
    var r = (n = e.headers) == null ? undefined : n.get("Retry-After");
    if (!r) {
      return null;
    }
    var i = parseInt(r, 10);
    if (Number.isNaN(i)) {
      return null;
    } else {
      return {
        retryAfterMs: Math.max(0, Math.min(i, t.maxRetryInterval)) * 1000,
        fromHeader: true
      };
    }
  }
  function ex(e, t) {
    var n = t.statusCodeOverrides[String(e)];
    return n || (e >= 500 ? t.default5xxBehavior : e >= 400 ? t.default4xxBehavior : "drop");
  }
  function eM(e, t) {
    var n;
    var r;
    var s = e || t ? {
      rateLimitConfig: (0, l.u)((0, l.u)({}, e == null ? undefined : e.rateLimitConfig), t == null ? undefined : t.rateLimitConfig),
      backoffConfig: (0, l.u)((0, l.u)((0, l.u)({}, e == null ? undefined : e.backoffConfig), t == null ? undefined : t.backoffConfig), {
        statusCodeOverrides: (0, l.u)((0, l.u)({}, (n = e == null ? undefined : e.backoffConfig) == null ? undefined : n.statusCodeOverrides), (r = t == null ? undefined : t.backoffConfig) == null ? undefined : r.statusCodeOverrides)
      })
    } : undefined;
    var a = s == null ? undefined : s.rateLimitConfig;
    var u = s == null ? undefined : s.backoffConfig;
    return {
      rateLimitConfig: {
        maxRetryCount: eC(a == null ? undefined : a.maxRetryCount, 10, 0, 100),
        maxRetryInterval: eC(a == null ? undefined : a.maxRetryInterval, 300, 0.1, 86400),
        maxRateLimitDuration: eC(a == null ? undefined : a.maxRateLimitDuration, 43200, 10, 86400)
      },
      backoffConfig: {
        maxRetryCount: eC(u == null ? undefined : u.maxRetryCount, 10, 0, 100),
        baseBackoffInterval: eC(u == null ? undefined : u.baseBackoffInterval, 0.5, 0.1, 300),
        maxBackoffInterval: eC(u == null ? undefined : u.maxBackoffInterval, 60, 0.1, 86400),
        maxTotalBackoffDuration: eC(u == null ? undefined : u.maxTotalBackoffDuration, 43200, 60, 604800),
        jitterPercent: eC(u == null ? undefined : u.jitterPercent, 10, 0, 100),
        default4xxBehavior: (u == null ? undefined : u.default4xxBehavior) ?? "drop",
        default5xxBehavior: (u == null ? undefined : u.default5xxBehavior) ?? "retry",
        statusCodeOverrides: (0, l.u)((0, l.u)({}, ek), u == null ? undefined : u.statusCodeOverrides)
      }
    };
  }
  function eL(e) {
    return (encodeURI(JSON.stringify(e)).split(/%..|./).length - 1) / 1024;
  }
  var eD = e.i(409799);
  function eO(e, t, n, r) {
    var i = this;
    if (!e) {
      setTimeout(function () {
        return (0, l.W)(i, undefined, undefined, function () {
          var e;
          var i;
          return (0, l.t)(this, function (o) {
            switch (o.label) {
              case 0:
                e = true;
                return [4, function (e, t) {
                  return (0, l.W)(this, undefined, undefined, function () {
                    var n;
                    var r = this;
                    return (0, l.t)(this, function (i) {
                      switch (i.label) {
                        case 0:
                          n = [];
                          if ((0, _.H)()) {
                            return [2, t];
                          }
                          return [4, (0, eD.f)(function () {
                            return t.length > 0 && !(0, _.H)();
                          }, function () {
                            return (0, l.W)(r, undefined, undefined, function () {
                              var r;
                              return (0, l.t)(this, function (i) {
                                switch (i.label) {
                                  case 0:
                                    if (!(r = t.pop())) {
                                      return [2];
                                    }
                                    return [4, (0, B.R)(r, e)];
                                  case 1:
                                    if (!(i.sent() instanceof m.f)) {
                                      n.push(r);
                                    }
                                    return [2];
                                }
                              });
                            });
                          })];
                        case 1:
                          i.sent();
                          n.map(function (e) {
                            return t.pushWithBackoff(e);
                          });
                          return [2, t];
                      }
                    });
                  });
                }(n, t)];
              case 1:
                i = o.sent();
                e = false;
                if (t.todo > 0) {
                  r(e, i, n, r);
                }
                return [2];
            }
          });
        });
      }, Math.random() * 500 + 100);
    }
  }
  var eP = e.i(128275);
  function eR(e) {
    return e.name === "Segment.io";
  }
  var ej = "This is being deprecated and will be not be available in future releases of Analytics JS";
  var eA = (0, es.f)();
  var eF = eA == null ? undefined : eA.analytics;
  var eT = function () {
    function e(e, t) {
      this.timeout = 300;
      this._getSegmentPluginMetadata = function () {
        var e;
        if ((e = t.plugins.find(eR)) == null) {
          return undefined;
        } else {
          return e.metadata;
        }
      };
      this.writeKey = e.writeKey;
      this.cdnSettings = e.cdnSettings ?? {
        integrations: {
          "Segment.io": {
            apiKey: ""
          }
        }
      };
      this.cdnURL = e.cdnURL;
    }
    Object.defineProperty(e.prototype, "apiHost", {
      get: function () {
        var e;
        var t;
        if ((t = (e = this._getSegmentPluginMetadata) == null ? undefined : e.call(this)) == null) {
          return undefined;
        } else {
          return t.apiHost;
        }
      },
      enumerable: false,
      configurable: true
    });
    return e;
  }();
  function eU() {
    console.warn(ej);
  }
  var eN = function (t) {
    function n(e, n, r, i, o) {
      var s;
      var a;
      var u;
      var c;
      var d;
      var f = this;
      (f = t.call(this) || this)._debug = false;
      f.initialized = false;
      f.user = function () {
        return f._user;
      };
      f.init = f.initialize.bind(f);
      f.log = eU;
      f.addIntegrationMiddleware = eU;
      f.listeners = eU;
      f.addEventListener = eU;
      f.removeAllListeners = eU;
      f.removeListener = eU;
      f.removeEventListener = eU;
      f.hasListeners = eU;
      f.add = eU;
      f.addIntegration = eU;
      var p = n == null ? undefined : n.cookie;
      var g = (d = n == null ? undefined : n.disableClientPersistence) != null && d;
      f.queue = r ?? (s = `${e.writeKey}:event-queue`, (a = n == null ? undefined : n.retryQueue) === undefined && (a = false), (u = g) === undefined && (u = false), c = a ? 10 : 1, new q(u ? new T.Y(c, []) : new F.f(c, s)));
      f.settings = new eT(e, f.queue);
      var v = n == null ? undefined : n.storage;
      f._universalStorage = f.createStore(g, v, p);
      f._user = i ?? new en((0, l.u)({
        persist: !g,
        storage: n == null ? undefined : n.storage
      }, n == null ? undefined : n.user), p).load();
      f._group = o ?? new ei((0, l.u)({
        persist: !g,
        storage: n == null ? undefined : n.storage
      }, n == null ? undefined : n.group), p).load();
      f.eventFactory = new j(f._user);
      f.integrations = (n == null ? undefined : n.integrations) ?? {};
      f.options = n ?? {};
      K(f);
      return f;
    }
    (0, l.w)(n, t);
    n.prototype.createStore = function (e, t, n) {
      return new W(e ? [new $()] : t && Y(t) ? Z(ee(t.stores, n)) : Z([H.LocalStorage, {
        name: H.Cookie,
        settings: n
      }, H.Memory]));
    };
    Object.defineProperty(n.prototype, "storage", {
      get: function () {
        return this._universalStorage;
      },
      enumerable: false,
      configurable: true
    });
    n.prototype.track = function () {
      var e = [];
      for (var t = 0; t < arguments.length; t++) {
        e[t] = arguments[t];
      }
      return (0, l.W)(this, undefined, undefined, function () {
        var t;
        var n;
        var r;
        var i;
        var o;
        var s;
        var a;
        var u = this;
        return (0, l.t)(this, function (l) {
          t = ef(e);
          r = (n = f.apply(undefined, e))[0];
          i = n[1];
          o = n[2];
          s = n[3];
          a = this.eventFactory.track(r, i, o, this.integrations, t);
          return [2, this._dispatch(a, s).then(function (e) {
            u.emit("track", r, e.event.properties, e.event.options);
            return e;
          })];
        });
      });
    };
    n.prototype.page = function () {
      var e = [];
      for (var t = 0; t < arguments.length; t++) {
        e[t] = arguments[t];
      }
      return (0, l.W)(this, undefined, undefined, function () {
        var t;
        var n;
        var r;
        var i;
        var o;
        var s;
        var a;
        var u;
        var c = this;
        return (0, l.t)(this, function (l) {
          t = ef(e);
          r = (n = p.apply(undefined, e))[0];
          i = n[1];
          o = n[2];
          s = n[3];
          a = n[4];
          u = this.eventFactory.page(r, i, o, s, this.integrations, t);
          return [2, this._dispatch(u, a).then(function (e) {
            c.emit("page", r, i, e.event.properties, e.event.options);
            return e;
          })];
        });
      });
    };
    n.prototype.identify = function () {
      var e = [];
      for (var t = 0; t < arguments.length; t++) {
        e[t] = arguments[t];
      }
      return (0, l.W)(this, undefined, undefined, function () {
        var t;
        var n;
        var r;
        var i;
        var o;
        var s;
        var a;
        var u = this;
        return (0, l.t)(this, function (l) {
          t = ef(e);
          r = (n = g(this._user).apply(undefined, e))[0];
          i = n[1];
          o = n[2];
          s = n[3];
          this._user.identify(r, i);
          a = this.eventFactory.identify(this._user.id(), this._user.traits(), o, this.integrations, t);
          return [2, this._dispatch(a, s).then(function (e) {
            u.emit("identify", e.event.userId, e.event.traits, e.event.options);
            return e;
          })];
        });
      });
    };
    n.prototype.group = function () {
      var e = this;
      var t = [];
      for (var n = 0; n < arguments.length; n++) {
        t[n] = arguments[n];
      }
      var r = ef(t);
      if (t.length === 0) {
        return this._group;
      }
      var i = g(this._group).apply(undefined, t);
      var o = i[0];
      var s = i[1];
      var a = i[2];
      var l = i[3];
      this._group.identify(o, s);
      var u = this._group.id();
      var c = this._group.traits();
      var d = this.eventFactory.group(u, c, a, this.integrations, r);
      return this._dispatch(d, l).then(function (t) {
        e.emit("group", t.event.groupId, t.event.traits, t.event.options);
        return t;
      });
    };
    n.prototype.alias = function () {
      var e = [];
      for (var t = 0; t < arguments.length; t++) {
        e[t] = arguments[t];
      }
      return (0, l.W)(this, undefined, undefined, function () {
        var t;
        var n;
        var r;
        var i;
        var o;
        var s;
        var a;
        var u = this;
        return (0, l.t)(this, function (l) {
          t = ef(e);
          r = (n = v.apply(undefined, e))[0];
          i = n[1];
          o = n[2];
          s = n[3];
          a = this.eventFactory.alias(r, i, o, this.integrations, t);
          return [2, this._dispatch(a, s).then(function (e) {
            u.emit("alias", r, i, e.event.options);
            return e;
          })];
        });
      });
    };
    n.prototype.screen = function () {
      var e = [];
      for (var t = 0; t < arguments.length; t++) {
        e[t] = arguments[t];
      }
      return (0, l.W)(this, undefined, undefined, function () {
        var t;
        var n;
        var r;
        var i;
        var o;
        var s;
        var a;
        var u;
        var c = this;
        return (0, l.t)(this, function (l) {
          t = ef(e);
          r = (n = p.apply(undefined, e))[0];
          i = n[1];
          o = n[2];
          s = n[3];
          a = n[4];
          u = this.eventFactory.screen(r, i, o, s, this.integrations, t);
          return [2, this._dispatch(u, a).then(function (e) {
            c.emit("screen", r, i, e.event.properties, e.event.options);
            return e;
          })];
        });
      });
    };
    n.prototype.trackClick = function () {
      var t = [];
      for (var n = 0; n < arguments.length; n++) {
        t[n] = arguments[n];
      }
      return (0, l.W)(this, undefined, undefined, function () {
        var n;
        return (0, l.t)(this, function (r) {
          switch (r.label) {
            case 0:
              return [4, e.A(857112)];
            case 1:
              return [2, (n = r.sent().link).call.apply(n, (0, l.p)([this], t, false))];
          }
        });
      });
    };
    n.prototype.trackLink = function () {
      var t = [];
      for (var n = 0; n < arguments.length; n++) {
        t[n] = arguments[n];
      }
      return (0, l.W)(this, undefined, undefined, function () {
        var n;
        return (0, l.t)(this, function (r) {
          switch (r.label) {
            case 0:
              return [4, e.A(857112)];
            case 1:
              return [2, (n = r.sent().link).call.apply(n, (0, l.p)([this], t, false))];
          }
        });
      });
    };
    n.prototype.trackSubmit = function () {
      var t = [];
      for (var n = 0; n < arguments.length; n++) {
        t[n] = arguments[n];
      }
      return (0, l.W)(this, undefined, undefined, function () {
        var n;
        return (0, l.t)(this, function (r) {
          switch (r.label) {
            case 0:
              return [4, e.A(857112)];
            case 1:
              return [2, (n = r.sent().form).call.apply(n, (0, l.p)([this], t, false))];
          }
        });
      });
    };
    n.prototype.trackForm = function () {
      var t = [];
      for (var n = 0; n < arguments.length; n++) {
        t[n] = arguments[n];
      }
      return (0, l.W)(this, undefined, undefined, function () {
        var n;
        return (0, l.t)(this, function (r) {
          switch (r.label) {
            case 0:
              return [4, e.A(857112)];
            case 1:
              return [2, (n = r.sent().form).call.apply(n, (0, l.p)([this], t, false))];
          }
        });
      });
    };
    n.prototype.register = function () {
      var e = [];
      for (var t = 0; t < arguments.length; t++) {
        e[t] = arguments[t];
      }
      return (0, l.W)(this, undefined, undefined, function () {
        var t;
        var n = this;
        return (0, l.t)(this, function (r) {
          switch (r.label) {
            case 0:
              t = m.f.system();
              return [4, Promise.all(e.map(function (e) {
                return n.queue.register(t, e, n);
              }))];
            case 1:
              r.sent();
              return [2, t];
          }
        });
      });
    };
    n.prototype.deregister = function () {
      var e = [];
      for (var t = 0; t < arguments.length; t++) {
        e[t] = arguments[t];
      }
      return (0, l.W)(this, undefined, undefined, function () {
        var t;
        var n = this;
        return (0, l.t)(this, function (r) {
          switch (r.label) {
            case 0:
              t = m.f.system();
              return [4, Promise.all(e.map(function (e) {
                var r = n.queue.plugins.find(function (t) {
                  return t.name === e;
                });
                if (r) {
                  return n.queue.deregister(t, r, n);
                }
                t.log("warn", `plugin ${e} not found`);
              }))];
            case 1:
              r.sent();
              return [2, t];
          }
        });
      });
    };
    n.prototype.debug = function (e) {
      if (e === false && localStorage.getItem("debug")) {
        localStorage.removeItem("debug");
      }
      this._debug = e;
      return this;
    };
    n.prototype.reset = function () {
      this._user.reset();
      this._group.reset();
      this.emit("reset");
    };
    n.prototype.timeout = function (e) {
      this.settings.timeout = e;
    };
    n.prototype._dispatch = function (e, t) {
      return (0, l.W)(this, undefined, undefined, function () {
        var n;
        return (0, l.t)(this, function (r) {
          (n = new m.f(e)).stats.increment("analytics_js.invoke", 1, [e.type]);
          if ((0, _.H)() && !this.options.retryQueue) {
            return [2, n];
          } else {
            return [2, function (e, t, n, r) {
              return (0, l.W)(this, undefined, undefined, function () {
                var i;
                var o;
                return (0, l.t)(this, function (s) {
                  switch (s.label) {
                    case 0:
                      n.emit("dispatch_start", e);
                      i = Date.now();
                      if (!t.isEmpty()) {
                        return [3, 2];
                      }
                      return [4, t.dispatchSingle(e)];
                    case 1:
                      o = s.sent();
                      return [3, 4];
                    case 2:
                      return [4, t.dispatch(e)];
                    case 3:
                      o = s.sent();
                      s.label = 4;
                    case 4:
                      var a;
                      if (!(r == null ? undefined : r.callback)) {
                        return [3, 6];
                      }
                      return [4, (0, y.D)(o, r.callback, (a = i, Math.max((r.timeout ?? 300) - (Date.now() - a), 0)))];
                    case 5:
                      o = s.sent();
                      s.label = 6;
                    case 6:
                      if (r == null ? undefined : r.debug) {
                        o.flush();
                      }
                      return [2, o];
                  }
                });
              });
            }(n, this.queue, this, {
              callback: t,
              debug: this._debug,
              timeout: this.settings.timeout
            })];
          }
        });
      });
    };
    n.prototype.addSourceMiddleware = function (t) {
      return (0, l.W)(this, undefined, undefined, function () {
        var n = this;
        return (0, l.t)(this, function (r) {
          switch (r.label) {
            case 0:
              return [4, this.queue.criticalTasks.run(function () {
                return (0, l.W)(n, undefined, undefined, function () {
                  var n;
                  var r;
                  var i;
                  return (0, l.t)(this, function (o) {
                    switch (o.label) {
                      case 0:
                        return [4, e.A(243539)];
                      case 1:
                        n = o.sent().sourceMiddlewarePlugin;
                        r = {};
                        this.queue.plugins.forEach(function (e) {
                          if (e.type === "destination") {
                            return r[e.name] = true;
                          }
                        });
                        i = n(t, r);
                        return [4, this.register(i)];
                      case 2:
                        o.sent();
                        return [2];
                    }
                  });
                });
              })];
            case 1:
              r.sent();
              return [2, this];
          }
        });
      });
    };
    n.prototype.addDestinationMiddleware = function (e) {
      var t = [];
      for (var n = 1; n < arguments.length; n++) {
        t[n - 1] = arguments[n];
      }
      this.queue.plugins.filter(A).forEach(function (n) {
        if (e === "*" || n.name.toLowerCase() === e.toLowerCase()) {
          n.addMiddleware.apply(n, t);
        }
      });
      return Promise.resolve(this);
    };
    n.prototype.setAnonymousId = function (e) {
      return this._user.anonymousId(e);
    };
    n.prototype.queryString = function (t) {
      return (0, l.W)(this, undefined, undefined, function () {
        return (0, l.t)(this, function (n) {
          switch (n.label) {
            case 0:
              if (this.options.useQueryString === false) {
                return [2, []];
              }
              return [4, e.A(227699)];
            case 1:
              return [2, (0, n.sent().queryString)(this, t)];
          }
        });
      });
    };
    n.prototype.use = function (e) {
      e(this);
      return this;
    };
    n.prototype.ready = function (e = function (e) {
      return e;
    }) {
      return (0, l.W)(this, undefined, undefined, function () {
        return (0, l.t)(this, function (t) {
          return [2, Promise.all(this.queue.plugins.map(function (e) {
            if (e.ready) {
              return e.ready();
            } else {
              return Promise.resolve();
            }
          })).then(function (t) {
            e(t);
            return t;
          })];
        });
      });
    };
    n.prototype.noConflict = function () {
      console.warn(ej);
      (0, ea.s)(eF ?? this);
      return this;
    };
    n.prototype.normalize = function (e) {
      console.warn(ej);
      return this.eventFactory.normalize(e);
    };
    Object.defineProperty(n.prototype, "failedInitializations", {
      get: function () {
        console.warn(ej);
        return this.queue.failedInitializations;
      },
      enumerable: false,
      configurable: true
    });
    Object.defineProperty(n.prototype, "VERSION", {
      get: function () {
        return eo.f;
      },
      enumerable: false,
      configurable: true
    });
    n.prototype.initialize = function (e, t) {
      return (0, l.W)(this, undefined, undefined, function () {
        return (0, l.t)(this, function (e) {
          console.warn(ej);
          return [2, Promise.resolve(this)];
        });
      });
    };
    n.prototype.pageview = function (e) {
      return (0, l.W)(this, undefined, undefined, function () {
        return (0, l.t)(this, function (t) {
          switch (t.label) {
            case 0:
              console.warn(ej);
              return [4, this.page({
                path: e
              })];
            case 1:
              t.sent();
              return [2, this];
          }
        });
      });
    };
    Object.defineProperty(n.prototype, "plugins", {
      get: function () {
        console.warn(ej);
        return this._plugins ?? {};
      },
      enumerable: false,
      configurable: true
    });
    Object.defineProperty(n.prototype, "Integrations", {
      get: function () {
        console.warn(ej);
        return this.queue.plugins.filter(function (e) {
          return e.type === "destination";
        }).reduce(function (e, t) {
          var n = `${t.name.toLowerCase().replace(".", "").split(" ").join("-")}Integration`;
          var r = window[n];
          if (!r) {
            return e;
          }
          var i = r.Integration;
          if (i) {
            e[t.name] = i;
          } else {
            e[t.name] = r;
          }
          return e;
        }, {});
      },
      enumerable: false,
      configurable: true
    });
    n.prototype.push = function (e) {
      var t = e.shift();
      if (!t || this[t]) {
        this[t].apply(this, e);
      }
    };
    return n;
  }(b.f);
  var eB = function (e) {
    function t() {
      var t = e.call(this, {
        writeKey: ""
      }, {
        disableClientPersistence: true
      }) || this;
      t.initialized = true;
      return t;
    }
    (0, l.w)(t, e);
    return t;
  }(eN);
  var eq = e.i(102463);
  var eK = e.i(522927);
  var ez = e.i(406124);
  function eW(e) {
    try {
      var t = new URLSearchParams();
      Object.entries(e).forEach(function (e) {
        var n = e[0];
        var r = e[1];
        if (Array.isArray(r)) {
          r.forEach(function (e) {
            return t.append(n, e);
          });
        } else {
          t.append(n, r);
        }
      });
      return t.toString();
    } catch (e) {
      return "";
    }
  }
  var e$ = new function () {
    var e = this;
    this.name = "Page Enrichment";
    this.type = "before";
    this.version = "0.1.0";
    this.isLoaded = function () {
      return true;
    };
    this.load = function (t, n) {
      return (0, l.W)(e, undefined, undefined, function () {
        var e;
        return (0, l.t)(this, function (t) {
          switch (t.label) {
            case 0:
              this.instance = n;
              t.label = 1;
            case 1:
              t.trys.push([1, 3,, 4]);
              e = this;
              return [4, function (e) {
                return (0, l.W)(this, undefined, undefined, function () {
                  var t;
                  return (0, l.t)(this, function (n) {
                    if (t = navigator.userAgentData) {
                      if (e) {
                        return [2, t.getHighEntropyValues(e).catch(function () {
                          return t.toJSON();
                        })];
                      } else {
                        return [2, t.toJSON()];
                      }
                    } else {
                      return [2, undefined];
                    }
                  });
                });
              }(this.instance.options.highEntropyValuesClientHints)];
            case 2:
              e.userAgentData = t.sent();
              return [3, 4];
            case 3:
              t.sent();
              return [3, 4];
            case 4:
              return [2, Promise.resolve()];
          }
        });
      });
    };
    this.enrich = function (t) {
      var n;
      var o;
      var s;
      var a;
      var u;
      var c = t.event.context;
      var d = c.page.search || "";
      var h = typeof d == "object" ? eW(d) : d;
      c.userAgent = navigator.userAgent;
      c.userAgentData = e.userAgentData;
      var f = navigator.userLanguage || navigator.language;
      if (c.locale === undefined && f !== undefined) {
        c.locale = f;
      }
      if (c.library == null) {
        c.library = {
          name: "analytics.js",
          version: `${(0, el.f)() === "web" ? "next" : "npm:next"}-${eo.f}`
        };
      }
      if (h && !c.campaign) {
        if ((n = h).startsWith("?")) {
          n = n.substring(1);
        }
        c.campaign = (n = n.replace(/\?/g, "&")).split("&").reduce(function (e, t) {
          var n = t.split("=");
          var r = n[0];
          var i = n[1];
          if (r.includes("utm_") && r.length > 4) {
            var o = r.slice(4);
            if (o === "campaign") {
              o = "name";
            }
            e[o] = (0, ez.f)(i === undefined ? "" : i);
          }
          return e;
        }, {});
      }
      var p = function () {
        var e = G.get("_ga");
        if (e && e.startsWith("amp")) {
          return e;
        }
      }();
      if (p) {
        c.amp = {
          id: p
        };
      }
      s = (o = new W((u = e.instance.options.disableClientPersistence) != null && u ? [] : [new Q(function () {
        if (r) {
          return r;
        }
        var e = J(window.location.href);
        r = {
          expires: 31536000000,
          secure: false,
          path: "/"
        };
        if (e) {
          r.domain = e;
        }
        return r;
      }())])).get("s:context.referrer");
      if (a = function (e) {
        var t = {
          btid: "dataxu",
          urid: "millennial-media"
        };
        if (e.startsWith("?")) {
          e = e.substring(1);
        }
        for (var n = (e = e.replace(/\?/g, "&")).split("&"), r = 0; r < n.length; r++) {
          var i = n[r].split("=");
          var o = i[0];
          var s = i[1];
          if (t[o]) {
            return {
              id: s,
              type: t[o]
            };
          }
        }
      }(h) ?? s) {
        if (c) {
          c.referrer = (0, l.u)((0, l.u)({}, c.referrer), a);
        }
        o.set("s:context.referrer", a);
      }
      try {
        c.timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      } catch (e) {}
      return t;
    };
    this.track = this.enrich;
    this.identify = this.enrich;
    this.page = this.enrich;
    this.group = this.enrich;
    this.alias = this.enrich;
    this.screen = this.enrich;
  }();
  var eH = e.i(705262);
  var eV = e.i(61231);
  var eG = e.i(74589);
  var eJ = function () {
    function e(e, t) {
      this.version = "1.0.0";
      this.alternativeNames = [];
      this.loadPromise = (0, eK.f)();
      this.middleware = [];
      this.alias = this._createMethod("alias");
      this.group = this._createMethod("group");
      this.identify = this._createMethod("identify");
      this.page = this._createMethod("page");
      this.screen = this._createMethod("screen");
      this.track = this._createMethod("track");
      this.action = t;
      this.name = e;
      this.type = t.type;
      this.alternativeNames.push(t.name);
    }
    e.prototype.addMiddleware = function () {
      var e;
      var t = [];
      for (var n = 0; n < arguments.length; n++) {
        t[n] = arguments[n];
      }
      if (this.type === "destination") {
        (e = this.middleware).push.apply(e, t);
      }
    };
    e.prototype.transform = function (e) {
      return (0, l.W)(this, undefined, undefined, function () {
        var t;
        return (0, l.t)(this, function (n) {
          switch (n.label) {
            case 0:
              return [4, (0, eV.applyDestinationMiddleware)(this.name, e.event, this.middleware)];
            case 1:
              if ((t = n.sent()) === null) {
                e.cancel(new U.a({
                  retry: false,
                  reason: "dropped by destination middleware"
                }));
              }
              return [2, new m.f(t)];
          }
        });
      });
    };
    e.prototype._createMethod = function (e) {
      var t = this;
      return function (n) {
        return (0, l.W)(t, undefined, undefined, function () {
          var t;
          var r;
          return (0, l.t)(this, function (i) {
            switch (i.label) {
              case 0:
                if (!this.action[e]) {
                  return [2, n];
                }
                t = n;
                if (this.type !== "destination") {
                  return [3, 2];
                }
                return [4, this.transform(n)];
              case 1:
                t = i.sent();
                i.label = 2;
              case 2:
                i.trys.push([2, 5,, 6]);
                return [4, this.ready()];
              case 3:
                if (!i.sent()) {
                  throw Error("Something prevented the destination from getting ready");
                }
                (0, eG.f)(n, {
                  integrationName: this.action.name,
                  methodName: e,
                  type: "action"
                });
                return [4, this.action[e](t)];
              case 4:
                i.sent();
                return [3, 6];
              case 5:
                r = i.sent();
                (0, eG.f)(n, {
                  integrationName: this.action.name,
                  methodName: e,
                  type: "action",
                  didError: true
                });
                throw r;
              case 6:
                return [2, n];
            }
          });
        });
      };
    };
    e.prototype.isLoaded = function () {
      return this.action.isLoaded();
    };
    e.prototype.ready = function () {
      return (0, l.W)(this, undefined, undefined, function () {
        return (0, l.t)(this, function (e) {
          switch (e.label) {
            case 0:
              e.trys.push([0, 2,, 3]);
              return [4, this.loadPromise.promise];
            case 1:
              e.sent();
              return [2, true];
            case 2:
              e.sent();
              return [2, false];
            case 3:
              return [2];
          }
        });
      });
    };
    e.prototype.load = function (e, t) {
      return (0, l.W)(this, undefined, undefined, function () {
        var n;
        var r;
        var i;
        var o;
        return (0, l.t)(this, function (s) {
          switch (s.label) {
            case 0:
              if (this.loadPromise.isSettled()) {
                return [2, this.loadPromise.promise];
              }
              s.label = 1;
            case 1:
              s.trys.push([1, 3,, 4]);
              (0, eG.f)(e, {
                integrationName: this.action.name,
                methodName: "load",
                type: "action"
              });
              n = this.action.load(e, t);
              i = (r = this.loadPromise).resolve;
              return [4, n];
            case 2:
              i.apply(r, [s.sent()]);
              return [2, n];
            case 3:
              o = s.sent();
              (0, eG.f)(e, {
                integrationName: this.action.name,
                methodName: "load",
                type: "action",
                didError: true
              });
              this.loadPromise.reject(o);
              throw o;
            case 4:
              return [2];
          }
        });
      });
    };
    e.prototype.unload = function (e, t) {
      var n;
      var r;
      if ((r = (n = this.action).unload) == null) {
        return undefined;
      } else {
        return r.call(n, e, t);
      }
    };
    return e;
  }();
  var eQ = (0, es.f)();
  var eX = eQ.__SEGMENT_INSPECTOR__ ??= {};
  function eY(e) {
    var t;
    if ((t = eX.attach) == null) {
      return undefined;
    } else {
      return t.call(eX, e);
    }
  }
  var eZ = e.i(245428);
  function e0() {
    var n = window.location.hash ?? "";
    var r = window.location.search ?? "";
    if (r.length) {
      return r;
    } else {
      return n.replace(/(?=#).*(?=\?)/, "");
    }
  }
  var e1 = function (t) {
    function n() {
      var n = this;
      var r = (0, eK.f)();
      var i = r.promise;
      var o = r.resolve;
      (n = t.call(this, function (t) {
        return i.then(function (n) {
          return function (t, n, r) {
            var o;
            var s;
            var a;
            var f;
            var g;
            if (n === undefined) {
              n = {};
            }
            return (0, l.W)(this, undefined, undefined, function () {
              var v;
              var y;
              var b;
              var w;
              var S;
              var E;
              var k;
              var C;
              var I;
              var x;
              return (0, l.t)(this, function (M) {
                switch (M.label) {
                  case 0:
                    if (n.disable === true) {
                      return [2, [new eB(), m.f.system()]];
                    }
                    if (n.globalAnalyticsKey) {
                      (0, ea.F)(n.globalAnalyticsKey);
                    }
                    if (t.cdnURL) {
                      (0, d.O)(t.cdnURL);
                    }
                    if (n.initialPageview) {
                      r.add(new eg("page", []));
                    }
                    v = e0();
                    y = t.cdnURL ?? (0, d._)();
                    if ((o = t.cdnSettings) == null) {
                      return [3, 1];
                    }
                    w = o;
                    return [3, 3];
                  case 1:
                    var L;
                    var D;
                    return [4, (L = t.writeKey, D = y, (0, eb.f)(`${D}/v1/projects/${L}/settings`).then(function (e) {
                      if (e.ok) {
                        return e.json();
                      } else {
                        return e.text().then(function (e) {
                          throw Error(e);
                        });
                      }
                    }).catch(function (e) {
                      console.error(e.message);
                      throw e;
                    }))];
                  case 2:
                    w = M.sent();
                    M.label = 3;
                  case 3:
                    b = w;
                    if (n.updateCDNSettings) {
                      b = n.updateCDNSettings(b);
                    }
                    if (typeof n.disable != "function") {
                      return [3, 5];
                    }
                    return [4, n.disable(b)];
                  case 4:
                    if (M.sent()) {
                      return [2, [new eB(), m.f.system()]];
                    }
                    M.label = 5;
                  case 5:
                    S = (a = (s = b.integrations["Segment.io"]) == null ? undefined : s.retryQueue) == null || a;
                    n = (0, l.u)({
                      retryQueue: S
                    }, n);
                    eY(E = new eN((0, l.u)((0, l.u)({}, t), {
                      cdnSettings: b,
                      cdnURL: y
                    }), n));
                    k = t.plugins ?? [];
                    C = t.classicIntegrations ?? [];
                    I = (f = n.integrations) == null ? undefined : f["Segment.io"];
                    eZ.f.initRemoteMetrics((0, l.u)((0, l.u)({}, b.metrics), {
                      host: (I == null ? undefined : I.apiHost) ?? ((g = b.metrics) == null ? undefined : g.host),
                      protocol: I == null ? undefined : I.protocol
                    }));
                    return [4, function (t, n, r, i, o, s, a) {
                      var u;
                      var h;
                      if (o === undefined) {
                        o = [];
                      }
                      return (0, l.W)(this, undefined, undefined, function () {
                        var p;
                        var g;
                        var v;
                        var y;
                        var b;
                        var w;
                        var S;
                        var E;
                        var k;
                        var C;
                        var I;
                        var x;
                        var M;
                        var L;
                        var D = this;
                        return (0, l.t)(this, function (O) {
                          var P;
                          var R;
                          switch (O.label) {
                            case 0:
                              ed(r, a);
                              ec(r, a);
                              p = o == null ? undefined : o.filter(function (e) {
                                return typeof e == "object";
                              });
                              g = o == null ? undefined : o.filter(function (e) {
                                return typeof e == "function" && typeof e.pluginName == "string";
                              });
                              if (c().NODE_ENV === "test" || !((((R = (P = n.middlewareSettings) == null ? undefined : P.routingRules) == null ? undefined : R.length) ?? 0) > 0)) {
                                return [3, 2];
                              }
                              return [4, e.A(56813).then(function (e) {
                                return e.tsubMiddleware(n.middlewareSettings.routingRules);
                              })];
                            case 1:
                              y = O.sent();
                              return [3, 3];
                            case 2:
                              y = undefined;
                              O.label = 3;
                            case 3:
                              v = y;
                              if ((c().NODE_ENV === "test" || !(Object.keys(n.integrations).length > 1)) && !(s.length > 0)) {
                                return [3, 5];
                              }
                              return [4, e.A(592947).then(function (e) {
                                return e.ajsDestinations(t, n, r.integrations, i, v, s);
                              })];
                            case 4:
                              w = O.sent();
                              return [3, 6];
                            case 5:
                              w = [];
                              O.label = 6;
                            case 6:
                              b = w;
                              if (!n.legacyVideoPluginsEnabled) {
                                return [3, 8];
                              }
                              return [4, e.A(544854).then(function (e) {
                                return e.loadLegacyVideoPlugins(r);
                              })];
                            case 7:
                              O.sent();
                              O.label = 8;
                            case 8:
                              if (!((u = i.plan) == null ? undefined : u.track)) {
                                return [3, 10];
                              }
                              return [4, e.A(741192).then(function (e) {
                                var t;
                                return e.schemaFilter((t = i.plan) == null ? undefined : t.track, n);
                              })];
                            case 9:
                              E = O.sent();
                              return [3, 11];
                            case 10:
                              E = undefined;
                              O.label = 11;
                            case 11:
                              S = E;
                              k = (0, eq.f)(n, i);
                              return [4, function (e, t, n, r, i, o) {
                                var s;
                                return (0, l.W)(this, undefined, undefined, function () {
                                  var c;
                                  var h;
                                  var f = this;
                                  return (0, l.t)(this, function (p) {
                                    switch (p.label) {
                                      case 0:
                                        c = [];
                                        h = ((s = e.middlewareSettings) == null ? undefined : s.routingRules) ?? [];
                                        return [4, Promise.all((e.remotePlugins ?? []).map(function (e) {
                                          return (0, l.W)(f, undefined, undefined, function () {
                                            var s;
                                            var a;
                                            var u;
                                            var f;
                                            var p;
                                            var g;
                                            return (0, l.t)(this, function (v) {
                                              switch (v.label) {
                                                case 0:
                                                  var _;
                                                  var y;
                                                  _ = t[e.creationName];
                                                  y = t[e.name];
                                                  if (t.All === false && !_ && !y || _ === false || y === false || 0) {
                                                    return [2];
                                                  }
                                                  v.label = 1;
                                                case 1:
                                                  v.trys.push([1, 6,, 7]);
                                                  if (a = o == null ? undefined : o.find(function (t) {
                                                    return t.pluginName === e.name;
                                                  })) {
                                                    return [3, 3];
                                                  }
                                                  return [4, function (e, t) {
                                                    return (0, l.W)(this, undefined, undefined, function () {
                                                      var n;
                                                      var r;
                                                      var i;
                                                      var o;
                                                      var s;
                                                      var a;
                                                      return (0, l.t)(this, function (l) {
                                                        switch (l.label) {
                                                          case 0:
                                                            l.trys.push([0, 9,, 10]);
                                                            n = RegExp("https://cdn.segment.(com|build)");
                                                            r = (0, d._)();
                                                            if (!t) {
                                                              return [3, 6];
                                                            }
                                                            o = (i = e.url.split("/"))[i.length - 2];
                                                            s = e.url.replace(o, btoa(o).replace(/=/g, ""));
                                                            l.label = 1;
                                                          case 1:
                                                            l.trys.push([1, 3,, 5]);
                                                            return [4, (0, eH.q)(s.replace(n, r))];
                                                          case 2:
                                                          case 4:
                                                            l.sent();
                                                            return [3, 5];
                                                          case 3:
                                                            l.sent();
                                                            return [4, (0, eH.q)(e.url.replace(n, r))];
                                                          case 5:
                                                            return [3, 8];
                                                          case 6:
                                                            return [4, (0, eH.q)(e.url.replace(n, r))];
                                                          case 7:
                                                            l.sent();
                                                            l.label = 8;
                                                          case 8:
                                                            if (typeof window[e.libraryName] == "function") {
                                                              return [2, window[e.libraryName]];
                                                            }
                                                            return [3, 10];
                                                          case 9:
                                                            a = l.sent();
                                                            console.error("Failed to create PluginFactory", e);
                                                            throw a;
                                                          case 10:
                                                            return [2];
                                                        }
                                                      });
                                                    });
                                                  }(e, r == null ? undefined : r.obfuscate)];
                                                case 2:
                                                  a = v.sent();
                                                  v.label = 3;
                                                case 3:
                                                  if (!(s = a)) {
                                                    return [3, 5];
                                                  }
                                                  u = n[e.name];
                                                  return [4, s((0, l.u)((0, l.u)({}, e.settings), u))];
                                                case 4:
                                                  (function (e) {
                                                    if (!Array.isArray(e)) {
                                                      throw Error("Not a valid list of plugins");
                                                    }
                                                    var t = ["load", "isLoaded", "name", "version", "type"];
                                                    e.forEach(function (e) {
                                                      t.forEach(function (t) {
                                                        if (e[t] === undefined) {
                                                          throw Error(`Plugin: ${e.name ?? "unknown"} missing required function ${t}`);
                                                        }
                                                      });
                                                    });
                                                  })(p = Array.isArray(f = v.sent()) ? f : [f]);
                                                  g = h.filter(function (t) {
                                                    return t.destinationName === e.creationName;
                                                  });
                                                  p.forEach(function (t) {
                                                    var n = new eJ(e.creationName, t);
                                                    if (g.length && i) {
                                                      n.addMiddleware(i);
                                                    }
                                                    c.push(n);
                                                  });
                                                  v.label = 5;
                                                case 5:
                                                  return [3, 7];
                                                case 6:
                                                  console.warn("Failed to load Remote Plugin", v.sent());
                                                  (0, eG.f)(m.f.system(), {
                                                    integrationName: e.name,
                                                    methodName: "load",
                                                    type: "action",
                                                    didError: true
                                                  });
                                                  return [3, 7];
                                                case 7:
                                                  return [2];
                                              }
                                            });
                                          });
                                        }))];
                                      case 1:
                                        p.sent();
                                        return [2, c.filter(Boolean)];
                                    }
                                  });
                                });
                              }(n, r.integrations, k, i, v, g).catch(function (e) {
                                console.error("Failed to load remote plugins", e);
                                return [];
                              })];
                            case 12:
                              C = O.sent();
                              I = (0, l.p)((0, l.p)([e$], b, true), C, true);
                              if (S) {
                                I.push(S);
                              }
                              if (((h = i.integrations) == null ? undefined : h.All) === false && !i.integrations["Segment.io"] || i.integrations && i.integrations["Segment.io"] === false) {
                                return [3, 14];
                              }
                              M = (x = I).push;
                              return [4, function (e, t, n) {
                                window.addEventListener("pagehide", function () {
                                  c.push.apply(c, Array.from(d));
                                  d.clear();
                                });
                                var r;
                                var a;
                                var u = (t == null ? undefined : t.apiKey) ?? "";
                                var c = e.options.disableClientPersistence ? new T.Y(e.queue.queue.maxAttempts, []) : new F.f(e.queue.queue.maxAttempts, `${u}:dest-Segment.io`);
                                var d = new Set();
                                var h = new WeakMap();
                                var f = (t == null ? undefined : t.apiHost) ?? eP.f;
                                var p = (t == null ? undefined : t.protocol) ?? "https";
                                var g = `${p}://${f}`;
                                var v = (a = n == null ? undefined : n["Segment.io"]) == null ? undefined : a.httpConfig;
                                var y = eM(t == null ? undefined : t.httpConfig, v);
                                if (e.options.retryQueue !== false) {
                                  c.maxAttempts = y.backoffConfig.maxRetryCount;
                                }
                                var b = t == null ? undefined : t.deliveryStrategy;
                                var w = b && "strategy" in b && b.strategy === "batching" ? function (e, t, n, r = "https") {
                                  var s;
                                  var a = [];
                                  var u = false;
                                  var c = (t == null ? undefined : t.size) ?? 10;
                                  var d = (t == null ? undefined : t.timeout) ?? 5000;
                                  var h = n ?? eM();
                                  var f = 0;
                                  var p = 0;
                                  var g = false;
                                  var v = false;
                                  var _ = 0;
                                  var y = 0;
                                  var b = 0;
                                  function w(n, i) {
                                    if (n.length !== 0) {
                                      var o;
                                      var s = (o = n[0]) == null ? undefined : o.writeKey;
                                      var a = n.map(function (e) {
                                        e.sentAt;
                                        return (0, l.z)(e, ["sentAt"]);
                                      });
                                      var c = eE(t == null ? undefined : t.headers);
                                      if (i > 0) {
                                        c["X-Retry-Count"] = String(i);
                                      }
                                      if (s) {
                                        var d = btoa(s + ":");
                                        c.Authorization = `Basic ${d}`;
                                      }
                                      var f = e.startsWith("http://") || e.startsWith("https://") ? "" : `${r}://`;
                                      return (0, eb.f)(`${f}${e}/b`, {
                                        credentials: t == null ? undefined : t.credentials,
                                        keepalive: (t == null ? undefined : t.keepalive) || u,
                                        headers: c,
                                        method: "post",
                                        body: JSON.stringify({
                                          writeKey: s,
                                          batch: a,
                                          sentAt: new Date().toISOString()
                                        }),
                                        priority: t == null ? undefined : t.priority
                                      }).then(function (e) {
                                        var t = e.status;
                                        if (!(t < 400)) {
                                          var n = ex(t, h.backoffConfig);
                                          if (n !== "drop") {
                                            var r = eI(e, h.rateLimitConfig);
                                            if (r) {
                                              throw new eS(`Rate limit exceeded: ${t}`, r.retryAfterMs, r.fromHeader);
                                            }
                                          }
                                          if (n === "retry") {
                                            throw Error(`Retryable error: ${t}`);
                                          }
                                        }
                                      });
                                    }
                                  }
                                  function S() {
                                    if (a.length > 0) {
                                      k(1);
                                    }
                                  }
                                  function E(e) {
                                    var n;
                                    if (e === undefined) {
                                      e = 1;
                                    }
                                    return (0, l.W)(this, undefined, undefined, function () {
                                      var r;
                                      var i;
                                      var o;
                                      var s;
                                      return (0, l.t)(this, function (u) {
                                        if (!g) {
                                          p = 0;
                                          _ = 0;
                                          y = 0;
                                          b = 0;
                                        }
                                        g = false;
                                        v = true;
                                        if (a.length) {
                                          i = (r = function (e) {
                                            var t = [];
                                            for (var n = 0; n < e.length; n++) {
                                              var r = e[n];
                                              var i = (0, l.p)((0, l.p)([], t, true), [r], false);
                                              if (t.length > 0 && eL(i) >= 450) {
                                                return {
                                                  batch: t,
                                                  remaining: e.slice(n)
                                                };
                                              }
                                              t.push(r);
                                            }
                                            return {
                                              batch: t,
                                              remaining: []
                                            };
                                          }(a)).batch;
                                          o = r.remaining;
                                          if (i.length === 0) {
                                            v = false;
                                            return [2];
                                          } else {
                                            a = o;
                                            s = p;
                                            p += 1;
                                            return [2, (n = w(i, s)) == null ? undefined : n.then(function (e) {
                                              if (a.length > 0) {
                                                k(1);
                                              }
                                              return e;
                                            }).catch(function (n) {
                                              m.f.system().log("error", "Error sending batch", n);
                                              var r = (t == null ? undefined : t.maxRetries) ?? h.backoffConfig.maxRetryCount;
                                              var o = n.name === "RateLimitError";
                                              var s = o && n.isRetryableWithoutCount;
                                              if (!s && !(e <= r)) {
                                                return S();
                                              }
                                              if (s) {
                                                if (++_ > h.rateLimitConfig.maxRetryCount) {
                                                  return S();
                                                }
                                                var u = n.retryTimeout;
                                                b += u;
                                                var c = h.rateLimitConfig.maxRateLimitDuration * 1000;
                                                if (b > c) {
                                                  return S();
                                                }
                                                f = u;
                                              }
                                              if (!o) {
                                                v = e;
                                                p = Math.max(0, Math.min((w = h.backoffConfig).baseBackoffInterval * 1000 * Math.pow(2, v - 1), w.maxBackoffInterval * 1000) * (1 + (Math.random() - 0.5) * 2 * (w.jitterPercent / 100)));
                                                y += p;
                                                var p;
                                                var v;
                                                var w;
                                                var E = h.backoffConfig.maxTotalBackoffDuration * 1000;
                                                if (y > E) {
                                                  return S();
                                                }
                                              }
                                              a = (0, l.p)((0, l.p)([], i, true), a, true);
                                              i.forEach(function (t) {
                                                if ("_metadata" in t) {
                                                  t._metadata = (0, l.u)((0, l.u)({}, t._metadata), {
                                                    retryCount: e
                                                  });
                                                }
                                              });
                                              g = true;
                                              k(s ? e : e + 1, p);
                                            }).finally(function () {
                                              v = false;
                                            })];
                                          }
                                        } else {
                                          v = false;
                                          return [2];
                                        }
                                      });
                                    });
                                  }
                                  function k(e = 1, t) {
                                    if (!s) {
                                      s = setTimeout(function () {
                                        s = undefined;
                                        E(e).catch(console.error);
                                      }, f || t || d);
                                      f = 0;
                                    }
                                  }
                                  ew(function (e) {
                                    if ((u = e) && a.length) {
                                      var t;
                                      var n;
                                      Promise.all((t = [], n = 0, a.forEach(function (e) {
                                        if (eL(t[n]) >= 64) {
                                          n++;
                                        }
                                        if (t[n]) {
                                          t[n].push(e);
                                        } else {
                                          t[n] = [e];
                                        }
                                      }), t).map(function (e) {
                                        return w(e, 0);
                                      })).catch(console.error);
                                    }
                                  });
                                  return {
                                    dispatch: function (e, n, r) {
                                      return (0, l.W)(this, undefined, undefined, function () {
                                        return (0, l.t)(this, function (e) {
                                          a.push(n);
                                          if (g) {
                                            return [2];
                                          }
                                          if (a.length >= c || eL(a) >= 450 || (t == null ? undefined : t.keepalive) && eL(a) >= 54 || u) {
                                            return [2, v ? k() : E()];
                                          } else {
                                            return [2, k()];
                                          }
                                        });
                                      });
                                    }
                                  };
                                }(f, b.config, y, p) : (r = b == null ? undefined : b.config, {
                                  dispatch: function (e, t, n) {
                                    var i = eE(r == null ? undefined : r.headers);
                                    var o = t == null ? undefined : t.writeKey;
                                    if (o) {
                                      var s = btoa(o + ":");
                                      i.Authorization = `Basic ${s}`;
                                    }
                                    if (n) {
                                      i["X-Retry-Count"] = String(n);
                                    }
                                    return (0, eb.f)(e, {
                                      credentials: r == null ? undefined : r.credentials,
                                      keepalive: r == null ? undefined : r.keepalive,
                                      headers: i,
                                      method: "post",
                                      body: JSON.stringify(t),
                                      priority: r == null ? undefined : r.priority
                                    }).then(function (e) {
                                      var t = e.status;
                                      if (!(t < 400)) {
                                        var n = y ?? eM();
                                        var r = ex(t, n.backoffConfig);
                                        if (r !== "drop") {
                                          var i = eI(e, n.rateLimitConfig);
                                          if (i) {
                                            throw new eS(`Rate limit exceeded: ${t}`, i.retryAfterMs, i.fromHeader);
                                          }
                                        }
                                        if (r === "retry") {
                                          throw Error(`Retryable error: ${t}`);
                                        }
                                        var o = Error(`Non-retryable error: ${t}`);
                                        o.name = "NonRetryableError";
                                        throw o;
                                      }
                                    });
                                  }
                                });
                                function S(r) {
                                  return (0, l.W)(this, undefined, undefined, function () {
                                    var i;
                                    var o;
                                    var s;
                                    var a;
                                    return (0, l.t)(this, function (u) {
                                      var f;
                                      var S;
                                      if ((0, _.H)()) {
                                        c.push(r);
                                        eO(false, c, E, eO);
                                        return [2, r];
                                      } else {
                                        d.add(r);
                                        i = r.event.type.charAt(0);
                                        o = (0, ey.f)(r.event).json();
                                        if (r.event.type === "track") {
                                          delete o.traits;
                                        }
                                        if (r.event.type === "alias") {
                                          f = o;
                                          S = e.user();
                                          f.previousId = f.previousId ?? f.from ?? S.id() ?? S.anonymousId();
                                          f.userId = f.userId ?? f.to;
                                          delete f.from;
                                          delete f.to;
                                          o = f;
                                        }
                                        if ((s = c.getAttempts(r)) >= c.maxAttempts) {
                                          d.delete(r);
                                          a = Error(`Retry attempts exhausted (${s}/${c.maxAttempts})`);
                                          r.setFailedDelivery({
                                            reason: a
                                          });
                                          e.emit("error", {
                                            code: "delivery_failure",
                                            reason: a,
                                            ctx: r
                                          });
                                          return [2, r];
                                        } else {
                                          return [2, w.dispatch(`${g}/${i}`, function (e, t, n, r, i) {
                                            var s = e.user();
                                            delete t.options;
                                            t.writeKey = n == null ? undefined : n.apiKey;
                                            t.userId = t.userId || s.id();
                                            t.anonymousId = t.anonymousId || s.anonymousId();
                                            t.sentAt = new Date();
                                            var a = e.queue.failedInitializations || [];
                                            if (a.length > 0) {
                                              t._metadata = {
                                                failedInitializations: a
                                              };
                                            }
                                            if (i != null) {
                                              if (i.attempts > 1) {
                                                t._metadata = (0, l.u)((0, l.u)({}, t._metadata), {
                                                  retryCount: i.attempts
                                                });
                                              }
                                              i.attempts++;
                                            }
                                            var u = [];
                                            var c = [];
                                            for (var d in r) {
                                              var h = r[d];
                                              if (d === "Segment.io") {
                                                u.push(d);
                                              }
                                              if (h.bundlingStatus === "bundled") {
                                                u.push(d);
                                              }
                                              if (h.bundlingStatus === "unbundled") {
                                                c.push(d);
                                              }
                                            }
                                            for (var f = 0, p = (n == null ? undefined : n.unbundledIntegrations) || []; f < p.length; f++) {
                                              var g = p[f];
                                              if (!c.includes(g)) {
                                                c.push(g);
                                              }
                                            }
                                            var v = (n == null ? undefined : n.maybeBundledConfigIds) ?? {};
                                            var _ = [];
                                            u.sort().forEach(function (e) {
                                              (v[e] ?? []).forEach(function (e) {
                                                _.push(e);
                                              });
                                            });
                                            if ((n == null ? undefined : n.addBundledMetadata) !== false) {
                                              t._metadata = (0, l.u)((0, l.u)({}, t._metadata), {
                                                bundled: u.sort(),
                                                unbundled: c.sort(),
                                                bundledIds: _
                                              });
                                            }
                                            return t;
                                          }(e, o, t, n, r), s).then(function () {
                                            return r;
                                          }).catch(function (t) {
                                            r.log("error", "Error sending event", t);
                                            if (t.name === "RateLimitError") {
                                              var i = (h.get(r) ?? 0) + 1;
                                              h.set(r, i);
                                              if (i > y.rateLimitConfig.maxRetryCount) {
                                                r.setFailedDelivery({
                                                  reason: t
                                                });
                                                e.emit("error", {
                                                  code: "delivery_failure",
                                                  reason: t,
                                                  ctx: r
                                                });
                                              } else {
                                                var o = t.retryTimeout;
                                                c.pushWithDelay(r, o);
                                              }
                                            } else if (t.name === "NonRetryableError") {
                                              r.setFailedDelivery({
                                                reason: t
                                              });
                                              e.emit("error", {
                                                code: "delivery_failure",
                                                reason: t,
                                                ctx: r
                                              });
                                            } else {
                                              c.pushWithBackoff(r);
                                            }
                                            eO(false, c, E, eO);
                                            return r;
                                          }).finally(function () {
                                            d.delete(r);
                                          })];
                                        }
                                      }
                                    });
                                  });
                                }
                                var E = {
                                  metadata: {
                                    writeKey: u,
                                    apiHost: f,
                                    protocol: p
                                  },
                                  name: "Segment.io",
                                  type: "destination",
                                  version: "0.1.0",
                                  isLoaded: function () {
                                    return true;
                                  },
                                  load: function () {
                                    return Promise.resolve();
                                  },
                                  track: S,
                                  identify: S,
                                  page: S,
                                  alias: S,
                                  group: S,
                                  screen: S
                                };
                                if (c.todo) {
                                  eO(false, c, E, eO);
                                }
                                return E;
                              }(r, k["Segment.io"], n.integrations)];
                            case 13:
                              M.apply(x, [O.sent()]);
                              O.label = 14;
                            case 14:
                              return [4, r.register.apply(r, (0, l.p)((0, l.p)([], I, false), p, false))];
                            case 15:
                              L = O.sent();
                              return [4, (0, l.W)(undefined, undefined, undefined, function () {
                                var e;
                                var t;
                                return (0, l.t)(this, function (n) {
                                  switch (n.label) {
                                    case 0:
                                      e = 0;
                                      t = a.getAndRemove("register");
                                      n.label = 1;
                                    case 1:
                                      if (!(e < t.length)) {
                                        return [3, 4];
                                      }
                                      return [4, e_(r, t[e]).catch(console.error)];
                                    case 2:
                                      n.sent();
                                      n.label = 3;
                                    case 3:
                                      e++;
                                      return [3, 1];
                                    case 4:
                                      return [2];
                                  }
                                });
                              })];
                            case 16:
                              O.sent();
                              if (!Object.entries(n.enabledMiddleware ?? {}).some(function (e) {
                                return e[1];
                              })) {
                                return [3, 18];
                              }
                              return [4, e.A(347359).then(function (e) {
                                var t = e.remoteMiddlewares;
                                return (0, l.W)(D, undefined, undefined, function () {
                                  return (0, l.t)(this, function (e) {
                                    switch (e.label) {
                                      case 0:
                                        return [4, t(L, n, i.obfuscate)];
                                      case 1:
                                        return [2, Promise.all(e.sent().map(function (e) {
                                          return r.addSourceMiddleware(e);
                                        }))];
                                    }
                                  });
                                });
                              })];
                            case 17:
                              O.sent();
                              O.label = 18;
                            case 18:
                              return [4, (0, l.W)(undefined, undefined, undefined, function () {
                                var e;
                                var t;
                                return (0, l.t)(this, function (n) {
                                  switch (n.label) {
                                    case 0:
                                      e = 0;
                                      t = a.getAndRemove("addSourceMiddleware");
                                      n.label = 1;
                                    case 1:
                                      if (!(e < t.length)) {
                                        return [3, 4];
                                      }
                                      return [4, e_(r, t[e]).catch(console.error)];
                                    case 2:
                                      n.sent();
                                      n.label = 3;
                                    case 3:
                                      e++;
                                      return [3, 1];
                                    case 4:
                                      return [2];
                                  }
                                });
                              })];
                            case 19:
                              O.sent();
                              return [2, L];
                          }
                        });
                      });
                    }(t.writeKey, b, E, n, k, C, r)];
                  case 6:
                    x = M.sent();
                    E.initialized = true;
                    E.emit("initialize", t, n);
                    return [4, function (e, t, n) {
                      return (0, l.W)(this, undefined, undefined, function () {
                        return (0, l.t)(this, function (r) {
                          switch (r.label) {
                            case 0:
                              var i;
                              var o;
                              return [4, (i = e, o = t, (0, l.W)(undefined, undefined, undefined, function () {
                                return (0, l.t)(this, function (e) {
                                  switch (e.label) {
                                    case 0:
                                      if (!o.includes("ajs_")) {
                                        return [3, 2];
                                      }
                                      return [4, i.queryString(o).catch(console.error)];
                                    case 1:
                                      e.sent();
                                      e.label = 2;
                                    case 2:
                                      return [2];
                                  }
                                });
                              }))];
                            case 1:
                              r.sent();
                              eh(e, n);
                              return [2];
                          }
                        });
                      });
                    }(E, v, r)];
                  case 7:
                    M.sent();
                    return [2, [E, x]];
                }
              });
            });
          }(n[0], n[1], t);
        });
      }) || this)._resolveLoadStart = function (e, t) {
        return o([e, t]);
      };
      return n;
    }
    (0, l.w)(n, t);
    n.prototype.load = function (e, t = {}) {
      this._resolveLoadStart(e, t);
      return this;
    };
    n.load = function (e, t = {}) {
      return new n().load(e, t);
    };
    n.standalone = function (e, t) {
      return n.load({
        writeKey: e
      }, t).then(function (e) {
        return e[0];
      });
    };
    return n;
  }(em);
  var e2 = e.i(503144);
  var e4 = e.i(72046);
  var e3 = e.i(927172);
  var e5 = e.i(485638);
  let e9 = "__protobuf_structured_event__";
  let e8 = "openai.buf.dev/openai/protobuf-analytics-events/protobuf_analytics_events.v1.AppEntryReceived";
  let e6 = "openai.buf.dev/openai/protobuf-analytics-events/protobuf_analytics_events.v1.ChatgptWebPixelServerConversion";
  let e7 = {
    DotcomPageViewed: "openai.buf.dev/openai/protobuf-analytics-events/protobuf_analytics_events.v1.DotcomPageViewed",
    DotcomLinkClicked: "openai.buf.dev/openai/protobuf-analytics-events/protobuf_analytics_events.v1.DotcomLinkClicked",
    DotcomComponentVisibilityChanged: "openai.buf.dev/openai/protobuf-analytics-events/protobuf_analytics_events.v1.DotcomComponentVisibilityChanged",
    DotcomPlaybackProgressed: "openai.buf.dev/openai/protobuf-analytics-events/protobuf_analytics_events.v1.DotcomPlaybackProgressed",
    DotcomComponentInteracted: "openai.buf.dev/openai/protobuf-analytics-events/protobuf_analytics_events.v1.DotcomComponentInteracted"
  };
  let te = new Set(Object.values(e7));
  var tt = e.i(778359);
  var tn = e.i(641600);
  var tr = e.i(426993);
  var ti = e.i(560092);
  let to = ti.Z.ONE_YEAR;
  function ts() {
    let e;
    let t = tn.f.getCookie(tt.f.DeviceId);
    if (t && (0, tr.f)(t)) {
      return t;
    }
    let n = (0, e2.f)();
    tn.f.setCookie(tt.f.DeviceId, n, (e = {
      maxAge: to
    }, window.location.hostname.endsWith("openai.com") && (e.domain = ".openai.com"), e));
    return n;
  }
  var ta = e.i(707157);
  let tl = new class {
    analytics;
    appName;
    appVersion;
    deviceId;
    browserLocale;
    locale;
    options;
    settings;
    structuredEventGuards = new Map();
    constructor({
      appName: e,
      appVersion: t,
      deviceId: n,
      browserLocale: r,
      locale: i,
      options: o,
      settings: s
    }) {
      var a;
      var l;
      this.analytics = new e1();
      this.appName = e;
      this.appVersion = t;
      this.deviceId = n;
      this.browserLocale = r;
      this.locale = i;
      this.options = o;
      this.settings = s;
      this.analytics.addSourceMiddleware((a = this, l = this.structuredEventGuards, ({
        payload: e,
        next: t
      }) => {
        let n = e.obj.context?.locale;
        e.obj.context = {
          ...e.obj.context,
          ...a.getExtraContext(),
          ...(n && {
            locale: n
          })
        };
        let r = e.obj.properties?.eventParams?.["@type"];
        let i = r === e6;
        let o = te.has(r);
        if (e.obj.event === e9 && (r === e8 || i || o)) {
          let t = e.obj.properties?.eventId;
          if (i && (navigator.onLine === false || typeof t != "string" || !l.get(t)?.())) {
            return;
          }
          let n = i || o ? "https://openai.com/" : e.obj.properties?.eventParams?.entryUrl;
          if (typeof n == "string") {
            let t = new URL(n);
            e.obj.context.page = {
              url: t.toString(),
              path: t.pathname,
              search: t.search,
              referrer: "",
              title: ""
            };
          }
          delete e.obj.context.campaign;
          delete e.obj.context.referrer;
          delete e.obj.context.amp;
        }
        t(e);
      }));
      this.analytics.load(this.settings, this.options).catch(e => {});
      this.analytics.ready(() => {});
    }
    track(e, t, n, r) {
      if (this.analytics) {
        let i = r?.page ?? (0, e4.a)();
        this.analytics.track(e, {
          ...t,
          canonicalPath: i.canonicalPath
        }, {
          ...(n === undefined ? {} : {
            timestamp: new Date(n)
          }),
          page: i,
          ...((r?.locale ?? this.locale) && {
            context: {
              locale: r?.locale ?? this.locale
            }
          })
        });
      }
    }
    trackStructuredEvent(e, t, n, r, i) {
      let o = "pixelKey" in e;
      return this.sendStructuredEvent(e, o ? e6 : e8, o ? "https://openai.com/" : e.entryUrl, t, n, r, i);
    }
    trackDotcomEvent(e, t, n, r) {
      return this.sendStructuredEvent(t, e7[e], "https://openai.com/", undefined, n, r);
    }
    sendStructuredEvent(e, t, n, r, i, o, s) {
      if (!this.analytics || !this.deviceId || !this.appName || !this.appVersion) {
        return;
      }
      let a = new URL(n);
      let l = {
        url: a.toString(),
        path: a.pathname,
        search: a.search,
        referrer: "",
        title: ""
      };
      let u = {
        eventId: s ?? (0, e2.f)(),
        eventCreatedAt: new Date(i ?? Date.now()).toISOString(),
        eventType: "web",
        userParams: {
          userId: "",
          deviceId: this.deviceId,
          dotcomDeviceId: this.deviceId,
          authStatus: "logged_out"
        },
        deviceParams: {},
        eventParams: {
          ...e,
          "@type": t
        },
        clientMetadata: {
          name: this.appName,
          version: this.appVersion
        }
      };
      if (r) {
        this.structuredEventGuards.set(u.eventId, r);
      }
      try {
        return this.analytics.track(e9, u, {
          ...(i === undefined ? {} : {
            timestamp: new Date(i)
          }),
          context: {
            page: l,
            ...((o?.locale ?? this.locale) && {
              locale: o?.locale ?? this.locale
            })
          }
        }).catch(() => {}).finally(() => this.structuredEventGuards.delete(u.eventId));
      } catch {
        this.structuredEventGuards.delete(u.eventId);
      }
    }
    trackPageView({
      metadata: {
        previousPathname: e,
        isBusinessIp2: t
      }
    }, n, r) {
      let i = {
        ...(r?.page ?? (0, e4.a)()),
        isBusinessIp2: String(t),
        referrer: r?.referrer ?? (0, e5.h)(e)
      };
      this.analytics?.page(undefined, i, {
        ...(n === undefined ? {} : {
          timestamp: new Date(n)
        }),
        page: i,
        ...((r?.locale ?? this.locale) && {
          context: {
            locale: r?.locale ?? this.locale
          }
        })
      });
    }
    setLocale(e) {
      this.locale = e;
    }
    getExtraContext() {
      return {
        app_name: this.appName,
        app_version: this.appVersion,
        browser_locale: this.browserLocale,
        device_id: this.deviceId,
        ...(this.locale && {
          locale: this.locale
        })
      };
    }
  }({
    appName: "openaicom",
    appVersion: "ec677754e32821b90dfdafecd64d11d15a479957".substring(0, 7),
    deviceId: ts(),
    browserLocale: a.h,
    locale: (0, ta.R)(tn.f.getCookie(tt.f.Locale, {
      forceRefresh: true
    })),
    options: a.i,
    settings: a.E
  });
  var tu = e.i(293409);
  let tc = window.location.hostname;
  let td = "https://ab.chatgpt.com/v1";
  let th = `${td}/initialize`;
  let tf = `${td}/rgstr`;
  let tp = {};
  if (!tp[(n = a.A).clientName]) {
    tp[n.clientName] = (({
      clientName: e,
      clientApiKey: t,
      environment: n
    }) => {
      if (!t) {
        if (!(0, e3.q)()) {
          console.log(`[${e}] Skipping Statsig client SDK initialization because there is no API key configured.`);
        }
        return null;
      }
      let r = ts();
      let i = new tu.StatsigClient(t, {
        country: tn.f.getCookie(tt.f.Country),
        locale: (0, ta.R)(tn.f.getCookie(tt.f.Locale, {
          forceRefresh: true
        })),
        custom: {
          host: tc
        },
        customIDs: {
          dotcom_device_id: r,
          stableID: r
        }
      }, {
        environment: {
          tier: n
        },
        includeCurrentPageUrlWithEvents: true,
        networkConfig: {
          initializeUrl: th,
          logEventUrl: tf,
          preventAllNetworkTraffic: false
        },
        loggingBufferMaxSize: 1
      });
      i.on("pre_logs_flushed", ({
        events: e
      }) => {
        for (let t of e) {
          let e = t.metadata;
          if (!e || typeof e != "object" || !("__dotcomOccurrenceUrl" in e) || typeof e.__dotcomOccurrenceUrl != "string") {
            continue;
          }
          let {
            __dotcomOccurrenceUrl: n,
            ...r
          } = e;
          let i = t.statsigMetadata;
          t.statsigMetadata = {
            ...(i && typeof i == "object" ? i : {}),
            currentPage: n
          };
          t.metadata = r;
        }
      });
      i.initializeAsync();
      return i;
    })(n);
  }
  let tg = tp[n.clientName];
  var tv = e.i(695351);
  var t_ = e.i(226224);
  let tm = ["/ccm/", "/measurement/", "/pagead/", "/rmkt/", "/travel/"];
  let ty = new Set(["ad.doubleclick.net", "adservice.google.com", "google.com", "googleads.g.doubleclick.net", "pagead2.googlesyndication.com", "www.google.com", "www.googleadservices.com", "www.googletagmanager.com"]);
  let tb = [["url", t_.f.pageContext.page_location], ["dl", t_.f.pageContext.page_location], ["ref", t_.f.pageContext.page_referrer], ["dr", t_.f.pageContext.page_referrer], ["top", "redacted"], ["tiba", t_.f.pageContext.page_title], ["dt", t_.f.pageContext.page_title]];
  let tw = e => ty.has(e.hostname) && tm.some(t => e.pathname.includes(t));
  let tS = e => {
    if (!tw(e) || !tb.some(([t]) => e.searchParams.has(t))) {
      return e;
    }
    let t = new URL(e);
    for (let [e, n] of tb) {
      if (t.searchParams.has(e)) {
        t.searchParams.set(e, n);
      }
    }
    return t;
  };
  let tE = e => {
    try {
      if (!tm.some(t => e.includes(t)) || !tb.some(([t]) => e.includes(`${t}=`))) {
        return e;
      }
      let t = new URL(e, window.location.href);
      let n = tS(t);
      if (n === t) {
        return e;
      } else {
        return n.toString();
      }
    } catch {
      return e;
    }
  };
  let tk = e => !!e && typeof e == "object";
  let tC = e => {
    let t;
    if (!tk(e) || !tk(e.params)) {
      return e;
    }
    let n = e.params.url;
    if (typeof n != "string") {
      return e;
    }
    try {
      t = new URL(n, window.location.href);
    } catch {
      return e;
    }
    if (!tw(t)) {
      return e;
    }
    let r = {
      ...e.params,
      url: tE(n)
    };
    if ("referer" in e.params) {
      r.referer = t_.f.pageContext.page_location;
    }
    if ("soReferrer" in e.params) {
      r.soReferrer = t_.f.pageContext.page_location;
    }
    return {
      ...e,
      params: r
    };
  };
  let tI = e => {
    let t = Object.getOwnPropertyDescriptor(e.prototype, "src");
    let n = t?.set;
    if (n) {
      Object.defineProperty(e.prototype, "src", {
        ...t,
        set(e) {
          n.call(this, typeof e == "string" ? tE(e) : e);
        }
      });
    }
  };
  let tx = "google-ads-tag";
  let tM = `https://www.googletagmanager.com/gtag/js?id=${t_.f.accountId}`;
  let tL = {
    allow_ad_personalization_signals: false,
    conversion_linker: false,
    restricted_data_processing: true,
    send_page_view: false
  };
  let tD = {
    analytics_storage: "denied",
    ad_personalization: "denied",
    ad_storage: "denied",
    ad_user_data: "denied"
  };
  let tO = false;
  let tP = () => {
    let e;
    e = tn.f.getCookie(tt.f.MarketingConsent) === "agreed" ? "granted" : "denied";
    let t = {
      ...tD,
      ad_personalization: e === "granted" && tn.f.getCookie(tt.f.PersonalizedMarketingConsent) === "agreed" ? "granted" : "denied",
      ad_storage: e,
      ad_user_data: e
    };
    window.gtag?.("consent", "update", t);
    if (t.ad_storage === "denied") {
      document.getElementById(tx)?.remove();
    }
  };
  var tR = e.i(504889);
  let tj = ["/tr", "/privacy_sandbox/pixel/register/trigger"];
  let tA = [["dl", "https://openai.com/"], ["rl", "https://openai.com/referrer-redacted"], ["cd[dl]", "https://openai.com/"], ["cd[rl]", "https://openai.com/referrer-redacted"]];
  let tF = e => {
    try {
      let t = new URL(e.toString(), window.location.href);
      let n = t.hostname.toLowerCase();
      let r = t.pathname.toLowerCase().replace(/\/+$/, "") || "/";
      return (n === "facebook.com" || n.endsWith(".facebook.com") || n === "instagram.com" || n.endsWith(".instagram.com")) && tj.some(e => r === e || r.startsWith(`${e}/`));
    } catch {
      return false;
    }
  };
  let tT = e => {
    let t = false;
    for (let [n, r] of tA) {
      if (e.has(n)) {
        e.set(n, r);
        t = true;
      }
    }
    return t;
  };
  let tU = e => {
    if (!tF(e)) {
      return null;
    }
    let t = new URL(e.toString(), window.location.href);
    if (tT(t.searchParams)) {
      return t;
    } else {
      return null;
    }
  };
  let tN = e => tU(e)?.toString() ?? e;
  let tB = e => typeof e == "string" || e instanceof URLSearchParams || typeof FormData !== "undefined" && e instanceof FormData;
  let tq = (e, t) => tF(e) && tB(t) ? (e => {
    if (typeof e == "string") {
      let t = new URLSearchParams(e);
      if (tT(t)) {
        return t.toString();
      } else {
        return e;
      }
    }
    if (e instanceof URLSearchParams) {
      let t = new URLSearchParams(e);
      if (tT(t)) {
        return t;
      } else {
        return e;
      }
    }
    let t = new FormData();
    e.forEach((e, n) => t.append(n, e));
    if (tT(t)) {
      return t;
    } else {
      return e;
    }
  })(t) : t;
  let tK = e => typeof e == "string" || e instanceof URL ? e : typeof Request !== "undefined" && e instanceof Request ? e.url : null;
  let tz = async e => {
    if (!e.headers.get("content-type")?.toLowerCase().startsWith("multipart/form-data")) {
      return e.clone().text();
    }
    let t = await e.clone().formData();
    let n = new FormData();
    t.forEach((e, t) => n.append(t, e));
    return n;
  };
  let tW = "meta-pixel";
  let t$ = false;
  let tH = false;
  let tV = () => tn.f.getCookie(tt.f.MarketingConsent) === "agreed";
  let tG = () => {
    let e = Reflect.get(window, "fbq");
    if (typeof e == "function") {
      return e;
    } else {
      return null;
    }
  };
  let tJ = () => {
    if (tV()) {
      return;
    }
    let e = tG();
    if (e) {
      e.queue = e.queue.filter(e => e[0] !== "trackSingleCustom");
      if (e.callMethod) {
        e("consent", "revoke");
      }
    }
    document.getElementById(tW)?.remove();
  };
  var tQ = e.i(868523);
  let tX = "https://openai.com/";
  let tY = "no-referrer";
  let tZ = ["url", "href"];
  let t0 = ["/collect", "/attribution_trigger", "/wa"];
  let t1 = () => false;
  let t2 = (e, t) => Object.prototype.hasOwnProperty.call(e, t);
  let t4 = e => {
    try {
      let t = new URL(e.toString(), window.location.href);
      let n = t.hostname.toLowerCase();
      let r = t.pathname.toLowerCase().replace(/\/+$/, "") || "/";
      let i = n === "ads.linkedin.com" || n.endsWith(".ads.linkedin.com");
      let o = n === "linkedin.com" || n.endsWith(".linkedin.com");
      let s = n === "licdn.com" || n.endsWith(".licdn.com");
      let a = t0.some(e => r === e || r.startsWith(`${e}/`));
      let l = o && (r === "/px/li_sync" || r.startsWith("/px/li_sync/")) && t.searchParams.has("redirect");
      let u = s && r.includes("error") && tZ.some(e => t.searchParams.has(e));
      if (l || u || i && (a || tZ.some(e => t.searchParams.has(e)))) {
        return t;
      } else {
        return null;
      }
    } catch {
      return null;
    }
  };
  let t3 = (e, t = 0) => {
    let n = t4(e);
    if (!n) {
      return e;
    }
    let r = false;
    let i = n.searchParams.get("redirect");
    if (i && t < 3) {
      let e = t3(i, t + 1).toString();
      if (e !== i) {
        n.searchParams.set("redirect", e);
        r = true;
      }
    }
    let o = n.pathname.toLowerCase().replace(/\/+$/, "") || "/";
    let s = o === "/collect" || o.startsWith("/collect/") || o === "/attribution_trigger" || o.startsWith("/attribution_trigger/");
    for (let e of tZ) {
      if (n.searchParams.has(e) || e === "url" && s) {
        n.searchParams.set(e, tX);
        r = true;
      }
    }
    if (r) {
      if (e instanceof URL) {
        return n;
      } else {
        return n.toString();
      }
    } else {
      return e;
    }
  };
  let t5 = e => {
    let t = false;
    for (let n of tZ) {
      if (e.has(n)) {
        e.set(n, tX);
        t = true;
      }
    }
    let n = e.get("redirect");
    if (typeof n == "string") {
      let r = t3(n).toString();
      if (r !== n) {
        e.set("redirect", r);
        t = true;
      }
    }
    return t;
  };
  let t9 = e => {
    if (Array.isArray(e)) {
      return e.reduce((e, t) => t9(t) || e, false);
    }
    if (!e || typeof e != "object" || !!Array.isArray(e)) {
      return false;
    }
    let t = false;
    for (let n of tZ) {
      if (t2(e, n)) {
        e[n] = tX;
        t = true;
      }
    }
    if (typeof e.redirect == "string") {
      let n = t3(e.redirect).toString();
      if (n !== e.redirect) {
        e.redirect = n;
        t = true;
      }
    }
    return Object.values(e).reduce((e, t) => t9(t) || e, t);
  };
  let t8 = (e, t = false) => {
    try {
      let t = JSON.parse(e);
      if (t9(t)) {
        return JSON.stringify(t);
      } else {
        return e;
      }
    } catch {
      if (t) {
        throw Error("Unable to sanitize LinkedIn gzip body");
      }
      return e;
    }
  };
  let t6 = e => t4(e)?.searchParams.get("fmt");
  let t7 = e => {
    try {
      return atob(e);
    } catch {
      return null;
    }
  };
  let ne = (e, t) => {
    let n = t.trim();
    if (n.startsWith("{") || n.startsWith("[")) {
      return t8(t);
    }
    if (t6(e) === "b") {
      let e = t7(t);
      if (e == null) {
        return t;
      }
      let n = t8(e);
      if (n === e) {
        return t;
      } else {
        return btoa(n);
      }
    }
    let r = new URLSearchParams(t);
    if (t5(r)) {
      return r.toString();
    } else {
      return t;
    }
  };
  let nt = async e => {
    if (typeof CompressionStream === "undefined" || typeof DecompressionStream === "undefined") {
      throw Error("Unable to sanitize LinkedIn gzip body");
    }
    try {
      let t = t7(e);
      if (t == null) {
        throw Error("Invalid base64");
      }
      let n = Uint8Array.from(t, e => e.charCodeAt(0));
      let r = new Response(n).body;
      if (!r) {
        throw Error("Missing gzip body");
      }
      let i = await new Response(r.pipeThrough(new DecompressionStream("gzip"))).text();
      let o = t8(i, true);
      if (o === i) {
        return e;
      }
      let s = new Response(o).body;
      if (!s) {
        throw Error("Missing rewritten body");
      }
      let a = new Uint8Array(await new Response(s.pipeThrough(new CompressionStream("gzip"))).arrayBuffer());
      return btoa(String.fromCharCode(...a));
    } catch {
      throw Error("Unable to sanitize LinkedIn gzip body");
    }
  };
  let nn = async (e, t) => {
    if (t == null) {
      return t;
    }
    if (typeof t == "string") {
      if (t6(e) === "g") {
        return nt(t);
      } else {
        return ne(e, t);
      }
    }
    if (t instanceof URLSearchParams) {
      let e = new URLSearchParams(t);
      if (t5(e)) {
        return e;
      } else {
        return t;
      }
    }
    if (typeof FormData !== "undefined" && t instanceof FormData) {
      let e = new FormData();
      t.forEach((t, n) => e.append(n, t));
      if (t5(e)) {
        return e;
      } else {
        return t;
      }
    }
    if (typeof Blob !== "undefined" && t instanceof Blob) {
      try {
        let n = await t.text();
        let r = t6(e) === "g" ? await nt(n) : ne(e, n);
        if (r === n) {
          return t;
        } else {
          return new Blob([r], {
            type: t.type
          });
        }
      } catch {
        if (t6(e) === "g") {
          throw Error("Unable to sanitize LinkedIn gzip body");
        }
        return t;
      }
    }
    if (t6(e) === "g") {
      throw Error("Unable to sanitize LinkedIn gzip body");
    }
    return t;
  };
  let nr = e => typeof e == "string" || e instanceof URL ? e : typeof Request !== "undefined" && e instanceof Request ? e.url : null;
  let ni = e => !!e && t1() && !!t4(e);
  let no = async e => {
    if (!e.headers.get("content-type")?.toLowerCase().startsWith("multipart/form-data")) {
      return e.clone().text();
    }
    let t = await e.clone().formData();
    let n = new FormData();
    t.forEach((e, t) => n.append(t, e));
    return n;
  };
  let ns = async (e, t) => {
    let n = nr(e);
    if (!n || !t4(n)) {
      return {
        input: e,
        init: t
      };
    }
    let r = !!t && t2(t, "body");
    let i = typeof Request !== "undefined" && e instanceof Request ? e : null;
    let o = r ? t.body : i?.body ? await no(i) : undefined;
    let s = await nn(n, o);
    let a = t3(n);
    let l = new Headers(t?.headers ?? i?.headers);
    if (s instanceof FormData) {
      l.delete("content-type");
    }
    let u = {
      ...t,
      referrerPolicy: tY
    };
    if (r && !i) {
      u.headers = l;
    }
    if (i) {
      return {
        input: new Request(a, {
          body: s,
          cache: t?.cache ?? i.cache,
          credentials: t?.credentials ?? i.credentials,
          headers: l,
          integrity: t?.integrity ?? i.integrity,
          keepalive: t?.keepalive ?? i.keepalive,
          method: t?.method ?? i.method,
          mode: t?.mode ?? i.mode,
          redirect: t?.redirect ?? i.redirect,
          referrerPolicy: tY,
          signal: t?.signal ?? i.signal
        }),
        init: {
          referrerPolicy: tY
        }
      };
    } else {
      return {
        input: a,
        init: r ? {
          ...u,
          body: s
        } : u
      };
    }
  };
  let na = false;
  let nl = false;
  let nu = () => tn.f.getCookie(tt.f.MarketingConsent) === "agreed";
  let nc = () => {
    if (nu()) {
      return;
    }
    nl = true;
    let e = window;
    if (e.lintrk?.q) {
      e.lintrk.q = [];
    }
    document.getElementById(tQ.f.scriptId)?.remove();
  };
  var nd = e.i(662914);
  let nh = new Set(["bat.bing.com", "bat.bing.net"]);
  let nf = ["/action", "/actionp", "/action-err"];
  let np = [["p", "https://openai.com/"], ["r", ""]];
  let ng = e => {
    try {
      let t;
      let n = new URL(e.toString(), window.location.href);
      if (nh.has(n.hostname.toLowerCase()) && (t = n.pathname.toLowerCase().replace(/\/+$/, "") || "/", nf.some(e => t === e || t.startsWith(`${e}/`)))) {
        return n;
      } else {
        return null;
      }
    } catch {
      return null;
    }
  };
  let nv = e => {
    let t = false;
    for (let [n, r] of np) {
      if (e.has(n)) {
        e.set(n, r);
        t = true;
      }
    }
    return t;
  };
  let n_ = e => {
    let t = ng(e);
    if (t && nv(t.searchParams)) {
      return t;
    } else {
      return null;
    }
  };
  let nm = e => n_(e)?.toString() ?? e;
  let ny = e => typeof e == "string" || e instanceof URLSearchParams || typeof FormData !== "undefined" && e instanceof FormData;
  let nb = (e, t) => ng(e) && ny(t) ? (e => {
    if (typeof e == "string") {
      let t = new URLSearchParams(e);
      if (nv(t)) {
        return t.toString();
      } else {
        return e;
      }
    }
    if (e instanceof URLSearchParams) {
      let t = new URLSearchParams(e);
      if (nv(t)) {
        return t;
      } else {
        return e;
      }
    }
    let t = new FormData();
    e.forEach((e, n) => t.append(n, e));
    if (nv(t)) {
      return t;
    } else {
      return e;
    }
  })(t) : t;
  let nw = async e => {
    if (!e.headers.get("content-type")?.toLowerCase().startsWith("multipart/form-data")) {
      return e.clone().text();
    }
    let t = await e.clone().formData();
    let n = new FormData();
    t.forEach((e, t) => n.append(t, e));
    return n;
  };
  let nS = "bing-uet";
  let nE = false;
  let nk = false;
  let nC = false;
  let nI = () => !!window.uetq && !Array.isArray(window.uetq);
  let nx = () => {
    let e = tn.f.getCookie(tt.f.MarketingConsent) === "agreed" ? "granted" : "denied";
    window.uetq?.push("consent", "update", {
      ad_storage: e
    });
    if (e === "denied") {
      document.getElementById(nS)?.remove();
    }
  };
  let nM = () => {
    if (tn.f.getCookie(tt.f.MarketingConsent) !== "agreed" || nI() || typeof window.UET != "function") {
      return;
    }
    let e = window.uetq;
    if (!e) {
      return;
    }
    let t = new window.UET({
      disableAutoPageView: true,
      enableAutoSpaTracking: false,
      q: e,
      ti: nd.f.tagId
    });
    t.push("pageLoad");
    window.uetq = t;
    nC = true;
  };
  var nL = e.i(366349);
  let nD = {
    google: "pioneer",
    meta: "maverick",
    bing: "wayfinder",
    linkedIn: "seeker"
  };
  let nO = e => {
    let t = tn.f.getCookie(e, {
      forceRefresh: true
    });
    return t === "agreed" || t !== "rejected" && undefined;
  };
  var nP = e.i(414934);
  let nR = {
    business: "selfserve-business-start",
    enterprise: "enterprise-form-fill",
    "api-enterprise": "enterprise-api-form-fill"
  };
  let nj = async n => {
    let {
      provider: r,
      conversionType: i,
      destination: o,
      mappedEventName: s,
      clickId: a
    } = n;
    let l = (0, nP.f)(n);
    let u = () => (0, nP.B)(n);
    try {
      if (!u()) {
        return;
      }
      let c = t ||= fetch("/backend/marketing-eligibility/", {
        cache: "no-store"
      }).then(async e => {
        if (!e.ok) {
          throw Error("Marketing eligibility is unavailable");
        }
        return await e.json();
      }).catch(e => {
        t = undefined;
        throw e;
      });
      let d = await c;
      let h = d?.providers?.[r]?.[nR[i]]?.[o];
      if (typeof h?.webEnabled != "boolean" || h.mappedEventName !== s) {
        if (t === c) {
          t = undefined;
        }
        return;
      }
      if (!a && h.marketingEligibleNonAttributed !== true || !u()) {
        return;
      }
      if (h.shadowEnabled === true) {
        try {
          let t = e => {
            if (u()) {
              return tl.trackStructuredEvent((({
                provider: e,
                pixelKey: t,
                destination: n,
                mappedEventName: r,
                clickId: i,
                piiAllowed: o,
                hashes: s
              }) => {
                let a = o === true && e === "google" && t === "enterprise-form-fill";
                return {
                  pixelKey: t,
                  pixelEventId: `pevt_v1_${(0, nL.f)(`${(0, e2.f)()}:${nD[e]}:${t}`, "f25ad872-2f0b-4e64-a55b-fc49b1f8dfb4")}`,
                  platform: nD[e],
                  adClickId: i || undefined,
                  eventSourceUrl: "https://openai.com/",
                  referrerUrl: "",
                  consentAnalytics: nO(tt.f.AnalyticsConsent),
                  consentMarketing: true,
                  consentPersonalization: nO(tt.f.PersonalizedMarketingConsent),
                  payloadSchemaVersion: "chatgpt_web_pixel_server_conversion_v4",
                  pixelEventIdVersion: "pevt_v1",
                  dataSourceToEvent: {
                    [n]: JSON.stringify({
                      mapped_event_name: r,
                      s2s_enabled: true,
                      pii_allowed: a
                    })
                  },
                  ...(e === "meta" ? {
                    limitedDataUse: true
                  } : {}),
                  ...(a ? s : {})
                };
              })({
                provider: r,
                pixelKey: nR[i],
                destination: o,
                mappedEventName: s,
                clickId: a,
                piiAllowed: h.piiAllowed === true,
                hashes: e
              }), u, n.timestamp);
            }
          };
          let c = r === "google" && i === "enterprise" && h.piiAllowed === true && (l?.email || l?.phone) ? e.A(757129).then(({
            hashGoogleConversionIdentifiers: e
          }) => u() ? t(e(l)) : undefined, () => t()) : t();
          c?.catch(() => {});
        } catch {}
      }
      if (h.webEnabled) {
        return (e => {
          let {
            provider: t,
            destination: n,
            mappedEventName: r,
            clickId: i
          } = e;
          switch (t) {
            case "google":
              {
                var o;
                let e = `${n}/${r}`;
                o = {
                  send_to: e,
                  gclid: i
                };
                if (tn.f.getCookie(tt.f.MarketingConsent) === "agreed") {
                  (() => {
                    let e;
                    if (!window.__openaiGoogleAdsRequestSanitizationInstalled) {
                      window.__openaiGoogleAdsRequestSanitizationInstalled = true;
                      if (typeof window.fetch == "function") {
                        let e = window.fetch.bind(window);
                        window.fetch = (t, n) => e((e => {
                          if (typeof e == "string") {
                            return tE(e);
                          }
                          if (e instanceof URL) {
                            return tS(e);
                          }
                          if (typeof Request !== "undefined" && e instanceof Request) {
                            let t = tE(e.url);
                            if (t === e.url) {
                              return e;
                            } else {
                              return new Request(t, e);
                            }
                          }
                          return e;
                        })(t), n);
                      }
                      if (typeof navigator.sendBeacon == "function") {
                        let e = navigator.sendBeacon.bind(navigator);
                        navigator.sendBeacon = (t, n) => e(typeof t == "string" ? tE(t) : tS(t), n);
                      }
                      if (typeof XMLHttpRequest !== "undefined") {
                        let e = XMLHttpRequest.prototype.open;
                        XMLHttpRequest.prototype.open = function (t, n, ...r) {
                          return Reflect.apply(e, this, [t, typeof n == "string" ? tE(n) : tS(n), ...r]);
                        };
                      }
                      (() => {
                        if (typeof ServiceWorker === "undefined") {
                          return;
                        }
                        let e = ServiceWorker.prototype.postMessage;
                        ServiceWorker.prototype.postMessage = function (t, n) {
                          return Reflect.apply(e, this, [(e => {
                            if (!tk(e)) {
                              return e;
                            }
                            if ("command" in e) {
                              let t = tC(e.command);
                              if (t === e.command) {
                                return e;
                              } else {
                                return {
                                  ...e,
                                  command: t
                                };
                              }
                            }
                            return tC(e);
                          })(t), n]);
                        };
                      })();
                      if (typeof HTMLIFrameElement !== "undefined") {
                        tI(HTMLIFrameElement);
                      }
                      if (typeof HTMLImageElement !== "undefined") {
                        tI(HTMLImageElement);
                      }
                      if (typeof HTMLScriptElement !== "undefined") {
                        tI(HTMLScriptElement);
                      }
                    }
                    let t = !!window.gtag && window.dataLayer?.some(([e]) => e === "js") === true;
                    e = window.dataLayer ?? [];
                    window.dataLayer = e;
                    window.gtag = window.gtag ?? function () {
                      e.push(arguments);
                    };
                    let n = window.gtag;
                    if (t) {
                      tP();
                    } else {
                      window.addEventListener(tv.f, tP);
                      n("consent", "default", tD);
                      tP();
                      n("js", new Date());
                      n("set", "page_location", t_.f.pageContext.page_location);
                      n("set", "page_referrer", t_.f.pageContext.page_referrer);
                      n("set", "page_title", t_.f.pageContext.page_title);
                      n("set", "ignore_referrer", t_.f.pageContext.ignore_referrer);
                      n("config", t_.f.accountId, tL);
                    }
                    (() => {
                      if (tO || document.getElementById(tx)) {
                        return;
                      }
                      let e = document.createElement("script");
                      e.id = tx;
                      e.async = true;
                      e.src = tM;
                      e.addEventListener("load", () => {
                        tO = true;
                      }, {
                        once: true
                      });
                      document.head.appendChild(e);
                    })();
                    return n;
                  })()("event", "conversion", o);
                }
                return e;
              }
            case "linkedIn":
              (({
                conversionId: e,
                liFatId: t
              }) => {
                if (!nu() || tn.f.getCookie(tt.f.LinkedInFatId) !== t) {
                  return;
                }
                (e => {
                  let t = window;
                  let n = !!t.__openaiLinkedInRequestSanitizationInstalled;
                  if (e || !n) {
                    t1 = e ?? (() => false);
                  }
                  if (!n) {
                    t.__openaiLinkedInRequestSanitizationInstalled = true;
                    if (typeof window.fetch == "function") {
                      let e = window.fetch.bind(window);
                      window.fetch = (t, n) => ni(nr(t)) ? Promise.resolve(new Response(null, {
                        status: 204
                      })) : ns(t, n).then(({
                        input: t,
                        init: n
                      }) => ni(nr(t)) ? new Response(null, {
                        status: 204
                      }) : e(t, n));
                    }
                    if (typeof navigator.sendBeacon == "function") {
                      let e = navigator.sendBeacon.bind(navigator);
                      navigator.sendBeacon = (t, n) => !t4(t) && e(t, n);
                    }
                    if (typeof XMLHttpRequest !== "undefined") {
                      let e = XMLHttpRequest.prototype.open;
                      XMLHttpRequest.prototype.open = function (t, n, ...r) {
                        if (t4(n)) {
                          this.__openaiLinkedInRequestUrl = n;
                        } else {
                          delete this.__openaiLinkedInRequestUrl;
                        }
                        return Reflect.apply(e, this, [t, t3(n), ...r]);
                      };
                      let t = XMLHttpRequest.prototype.send;
                      XMLHttpRequest.prototype.send = function (e) {
                        if (this.__openaiLinkedInRequestUrl) {
                          this.abort();
                          return;
                        } else {
                          return Reflect.apply(t, this, [e]);
                        }
                      };
                    }
                    if (typeof HTMLImageElement !== "undefined") {
                      (() => {
                        let e = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, "src");
                        let t = e?.set;
                        if (!t) {
                          return;
                        }
                        let n = (e, t) => t4(t) ? (e.referrerPolicy = tY, t3(t).toString()) : t;
                        Object.defineProperty(HTMLImageElement.prototype, "src", {
                          ...e,
                          set(e) {
                            if (!ni(e)) {
                              t.call(this, n(this, e));
                            }
                          }
                        });
                        let r = HTMLImageElement.prototype.setAttribute;
                        HTMLImageElement.prototype.setAttribute = function (e, t) {
                          if (e.toLowerCase() !== "src" || !ni(t)) {
                            return Reflect.apply(r, this, [e, e.toLowerCase() === "src" ? n(this, t) : t]);
                          }
                        };
                        let i = HTMLImageElement.prototype.setAttributeNS;
                        HTMLImageElement.prototype.setAttributeNS = function (e, t, r) {
                          if (t.toLowerCase() !== "src" || !ni(r)) {
                            return Reflect.apply(i, this, [e, t, t.toLowerCase() === "src" ? n(this, r) : r]);
                          }
                        };
                      })();
                    }
                    (() => {
                      let e = window.webkit?.messageHandlers?.LIPixli;
                      if (e?.postMessage && !e.__openaiLinkedInInAppSanitizationInstalled) {
                        try {
                          let t = e.postMessage;
                          e.postMessage = function (e) {
                            if (typeof e != "string" && !(e instanceof URL) || !ni(e)) {
                              return Reflect.apply(t, this, [typeof e == "string" || e instanceof URL ? t3(e) : e]);
                            }
                          };
                          e.__openaiLinkedInInAppSanitizationInstalled = true;
                        } catch {
                          return;
                        }
                      }
                    })();
                  }
                })(() => nl || !nu());
                (() => {
                  let e = window;
                  let {
                    partnerId: t
                  } = tQ.f;
                  e._linkedin_partner_id = t;
                  e._linkedin_data_partner_id = t;
                  e._linkedin_data_partner_ids = [t];
                })();
                let n = (() => {
                  let e = window;
                  if (e.lintrk) {
                    return e.lintrk;
                  }
                  let t = (e, n) => t.q?.push([e, n]);
                  t.q = [];
                  e.lintrk = t;
                  return t;
                })();
                if (nu()) {
                  nl = false;
                  if (!na) {
                    window.addEventListener(tv.f, nc);
                    na = true;
                  }
                  (e => {
                    if (!e.q || document.getElementById(tQ.f.scriptId)) {
                      return;
                    }
                    let t = document.createElement("script");
                    t.id = tQ.f.scriptId;
                    t.async = true;
                    t.src = tQ.f.scriptSrc;
                    t.addEventListener("error", () => t.remove(), {
                      once: true
                    });
                    document.head.appendChild(t);
                  })(n);
                  n("track", {
                    conversion_id: e
                  });
                }
              })({
                conversionId: Number(r),
                liFatId: i
              });
              return r;
            case "bing":
              if (!i) {
                return;
              }
              (({
                conversionId: e,
                msclkid: t
              }) => {
                if (tn.f.getCookie(tt.f.MarketingConsent) === "agreed") {
                  let n;
                  tn.f.setCookie(tt.f.BingUETMSCLKID, `_uet${t}`, {
                    path: "/"
                  });
                  ((() => {
                    let e = window;
                    if (!e.__openaiBingAdsRequestSanitizationInstalled) {
                      e.__openaiBingAdsRequestSanitizationInstalled = true;
                      if (typeof window.fetch == "function") {
                        let e = window.fetch.bind(window);
                        let t = (t, n) => e((e => {
                          if (typeof e == "string") {
                            return nm(e);
                          }
                          if (e instanceof URL) {
                            return n_(e) ?? e;
                          }
                          if (typeof Request !== "undefined" && e instanceof Request) {
                            let t = nm(e.url);
                            if (t === e.url) {
                              return e;
                            } else {
                              return new Request(t, e);
                            }
                          }
                          return e;
                        })(t), ((e, t) => {
                          let n = typeof e == "string" || e instanceof URL ? e : typeof Request !== "undefined" && e instanceof Request ? e.url : null;
                          if (!n || !ny(t?.body)) {
                            return t;
                          }
                          let r = nb(n, t.body);
                          if (r !== t.body && ny(r)) {
                            return {
                              ...t,
                              body: r
                            };
                          } else {
                            return t;
                          }
                        })(t, n));
                        window.fetch = (e, n) => typeof Request !== "undefined" && e instanceof Request && e.body && n?.body == null && ng(e.url) ? nw(e).then(r => {
                          if (!(r instanceof FormData)) {
                            return t(e, {
                              ...n,
                              body: r
                            });
                          }
                          let i = new Headers(n?.headers ?? e.headers);
                          i.delete("content-type");
                          return t(e, {
                            ...n,
                            body: r,
                            headers: i
                          });
                        }) : t(e, n);
                      }
                      if (typeof navigator.sendBeacon == "function") {
                        let e = navigator.sendBeacon.bind(navigator);
                        navigator.sendBeacon = (t, n) => {
                          let r = nb(t, n);
                          return e(typeof t == "string" ? nm(t) : n_(t) ?? t, ny(r) ? r : n);
                        };
                      }
                      if (typeof XMLHttpRequest !== "undefined") {
                        let e = XMLHttpRequest.prototype.open;
                        XMLHttpRequest.prototype.open = function (t, n, ...r) {
                          if (ng(n)) {
                            this.__openaiBingAdsRequestUrl = n;
                          } else {
                            delete this.__openaiBingAdsRequestUrl;
                          }
                          return Reflect.apply(e, this, [t, typeof n == "string" ? nm(n) : n_(n) ?? n, ...r]);
                        };
                        let t = XMLHttpRequest.prototype.send;
                        XMLHttpRequest.prototype.send = function (e) {
                          let n = this.__openaiBingAdsRequestUrl;
                          return Reflect.apply(t, this, [n ? nb(n, e) : e]);
                        };
                      }
                      if (typeof HTMLImageElement !== "undefined") {
                        (() => {
                          let e = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, "src");
                          let t = e?.set;
                          if (!t) {
                            return;
                          }
                          Object.defineProperty(HTMLImageElement.prototype, "src", {
                            ...e,
                            set(e) {
                              t.call(this, nm(e));
                            }
                          });
                          let n = HTMLImageElement.prototype.setAttribute;
                          HTMLImageElement.prototype.setAttribute = function (e, t) {
                            return Reflect.apply(n, this, [e, e.toLowerCase() === "src" ? nm(t) : t]);
                          };
                          let r = HTMLImageElement.prototype.setAttributeNS;
                          HTMLImageElement.prototype.setAttributeNS = function (e, t, n) {
                            return Reflect.apply(r, this, [e, t, t.toLowerCase() === "src" ? nm(n) : n]);
                          };
                        })();
                      }
                    }
                  })(), n = window.uetq ?? [], window.uetq = n, !nk && (n.push("consent", "default", {
                    ad_storage: "denied"
                  }), nk = true, nx()), !nE && (window.addEventListener(tv.f, nx), nE = true), n).push("event", e);
                  (() => {
                    if (nC || nI()) {
                      return;
                    }
                    if (document.getElementById(nS)) {
                      return nM();
                    }
                    let e = document.createElement("script");
                    e.id = nS;
                    e.async = true;
                    e.src = "https://bat.bing.com/bat.js";
                    e.addEventListener("load", nM, {
                      once: true
                    });
                    document.head.appendChild(e);
                  })();
                }
              })({
                conversionId: r,
                msclkid: i
              });
              return r;
            case "meta":
              if (i) {
                tn.f.setCookie(tt.f.MetaFBC, `fb.1.${Date.now()}.${i}`, {
                  path: "/",
                  maxAge: ti.Z.ONE_DAY
                });
              }
              (({
                conversionId: e,
                fbclid: t
              }) => {
                let n;
                if (!tV()) {
                  return;
                }
                (() => {
                  let e = window;
                  if (!e.__openaiMetaAdsRequestSanitizationInstalled) {
                    let t;
                    let n;
                    let r;
                    let i;
                    let o;
                    let s;
                    if (typeof window.fetch == "function") {
                      let e = window.fetch.bind(window);
                      let t = (t, n) => e((e => {
                        if (typeof e == "string") {
                          return tN(e);
                        }
                        if (e instanceof URL) {
                          return tU(e) ?? e;
                        }
                        if (typeof Request !== "undefined" && e instanceof Request) {
                          let t = tN(e.url);
                          if (t === e.url) {
                            return e;
                          } else {
                            return new Request(t, e);
                          }
                        }
                        return e;
                      })(t), ((e, t) => {
                        let n = tK(e);
                        if (!n || !tB(t?.body)) {
                          return t;
                        }
                        let r = tq(n, t.body);
                        if (r === t.body || !tB(r)) {
                          return t;
                        }
                        if (!(r instanceof FormData)) {
                          return {
                            ...t,
                            body: r
                          };
                        }
                        let i = new Headers(t.headers ?? (typeof Request !== "undefined" && e instanceof Request ? e.headers : undefined));
                        i.delete("content-type");
                        return {
                          ...t,
                          body: r,
                          headers: i
                        };
                      })(t, n));
                      window.fetch = (e, n) => {
                        let r = tK(e);
                        if (r && tF(r) && n?.body != null && !tB(n.body)) {
                          return Promise.reject(Error("Unsupported Meta Ads request body"));
                        } else if (typeof Request !== "undefined" && e instanceof Request && e.body && n?.body == null && tF(e.url)) {
                          return tz(e).then(r => {
                            if (!(r instanceof FormData)) {
                              return t(e, {
                                ...n,
                                body: r
                              });
                            }
                            let i = new Headers(n?.headers ?? e.headers);
                            i.delete("content-type");
                            return t(e, {
                              ...n,
                              body: r,
                              headers: i
                            });
                          });
                        } else {
                          return t(e, n);
                        }
                      };
                    }
                    if (typeof navigator.sendBeacon == "function") {
                      let e = navigator.sendBeacon.bind(navigator);
                      navigator.sendBeacon = (t, n) => {
                        if (tF(t) && n != null && !tB(n)) {
                          return false;
                        }
                        let r = tq(t, n);
                        return e(typeof t == "string" ? tN(t) : tU(t) ?? t, tB(r) ? r : n);
                      };
                    }
                    if (typeof XMLHttpRequest !== "undefined") {
                      let e = XMLHttpRequest.prototype.open;
                      XMLHttpRequest.prototype.open = function (t, n, ...r) {
                        if (tF(n)) {
                          this.__openaiMetaAdsRequestUrl = n;
                        } else {
                          delete this.__openaiMetaAdsRequestUrl;
                        }
                        return Reflect.apply(e, this, [t, typeof n == "string" ? tN(n) : tU(n) ?? n, ...r]);
                      };
                      let t = XMLHttpRequest.prototype.send;
                      XMLHttpRequest.prototype.send = function (e) {
                        let n = this.__openaiMetaAdsRequestUrl;
                        if (!n || e == null || tB(e)) {
                          return Reflect.apply(t, this, [n ? tq(n, e) : e]);
                        }
                      };
                    }
                    if (typeof HTMLFormElement !== "undefined") {
                      t = Object.getOwnPropertyDescriptor(HTMLFormElement.prototype, "action");
                      if (n = t?.set) {
                        Object.defineProperty(HTMLFormElement.prototype, "action", {
                          ...t,
                          set(e) {
                            n.call(this, tN(e));
                          }
                        });
                      }
                      r = HTMLFormElement.prototype.setAttribute;
                      HTMLFormElement.prototype.setAttribute = function (e, t) {
                        return Reflect.apply(r, this, [e, e.toLowerCase() === "action" ? tN(t) : t]);
                      };
                      i = HTMLFormElement.prototype.setAttributeNS;
                      HTMLFormElement.prototype.setAttributeNS = function (e, t, n) {
                        return Reflect.apply(i, this, [e, t, t.toLowerCase() === "action" ? tN(n) : n]);
                      };
                      o = new Map(tA);
                      s = HTMLFormElement.prototype.submit;
                      HTMLFormElement.prototype.submit = function () {
                        if (tF(this.action)) {
                          for (let e of Array.from(this.elements)) {
                            if (!(e instanceof HTMLInputElement)) {
                              continue;
                            }
                            let t = o.get(e.name);
                            if (t) {
                              e.value = t;
                            }
                          }
                        }
                        return Reflect.apply(s, this, []);
                      };
                    }
                    if (typeof HTMLImageElement !== "undefined") {
                      (() => {
                        let e = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, "src");
                        let t = e?.set;
                        if (!t) {
                          return;
                        }
                        Object.defineProperty(HTMLImageElement.prototype, "src", {
                          ...e,
                          set(e) {
                            t.call(this, tN(e));
                          }
                        });
                        let n = HTMLImageElement.prototype.setAttribute;
                        HTMLImageElement.prototype.setAttribute = function (e, t) {
                          return Reflect.apply(n, this, [e, e.toLowerCase() === "src" ? tN(t) : t]);
                        };
                        let r = HTMLImageElement.prototype.setAttributeNS;
                        HTMLImageElement.prototype.setAttributeNS = function (e, t, n) {
                          return Reflect.apply(r, this, [e, t, t.toLowerCase() === "src" ? tN(n) : n]);
                        };
                      })();
                    }
                    e.__openaiMetaAdsRequestSanitizationInstalled = true;
                  }
                })();
                let r = tG() ?? ((n = function () {
                  let e = arguments;
                  if (n.callMethod) {
                    Reflect.apply(n.callMethod, n, e);
                  } else {
                    n.queue.push(e);
                  }
                }).push = n, n.loaded = true, n.version = "2.0", n.queue = [], Reflect.set(window, "fbq", n), Reflect.get(window, "_fbq") || Reflect.set(window, "_fbq", n), n);
                if (!tH) {
                  r.disablePushState = true;
                  r("set", "autoConfig", "false", tR.f.pixelId);
                  r("dataProcessingOptions", ["LDU"], 0, 0);
                  r("init", tR.f.pixelId);
                  tH = true;
                }
                if (tV()) {
                  if (!t$) {
                    window.addEventListener(tv.f, tJ);
                    t$ = true;
                  }
                  if (r.callMethod) {
                    r("consent", "grant");
                  }
                  r("trackSingleCustom", tR.f.pixelId, e, {
                    ...(t ? {
                      fbclid: t
                    } : {}),
                    dl: "https://openai.com/",
                    rl: "https://openai.com/referrer-redacted"
                  });
                  (e => {
                    if (e.callMethod || document.getElementById(tW)) {
                      return;
                    }
                    let t = document.createElement("script");
                    t.id = tW;
                    t.async = true;
                    t.src = "https://connect.facebook.net/en_US/fbevents.js";
                    t.addEventListener("error", () => t.remove(), {
                      once: true
                    });
                    document.head.appendChild(t);
                  })(r);
                }
              })({
                conversionId: r,
                fbclid: i
              });
              return r;
          }
        })(n);
      }
    } catch {}
  };
  let nA = e => {
    let t = e[0];
    if (!t) {
      return;
    }
    let n = e.map(({
      hashedExperimentName: e
    }) => e);
    return fetch(`${t.origin}/backend/exp/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        hashedExperimentNames: n
      }),
      keepalive: true
    }).then(e => e.json()).then(({
      ok: e
    }) => {}).catch(() => undefined);
  };
  let nF = {
    maxSize: 50,
    canInclude: (e, t) => e.type === "experiment.exposure" && t.type === "experiment.exposure" && e.origin === t.origin,
    consume: e => nA(e.filter(e => e.type === "experiment.exposure"))
  };
  let nT = e => {
    switch (e.type) {
      case "marketing.conversion":
        return nj(e);
      case "experiment.exposure":
        return nA([e]);
      case "analytics.event":
        (e => {
          let {
            segment: t,
            timestamp: n,
            context: r,
            nextLocale: i
          } = e;
          try {
            switch (t?.kind) {
              case "track":
                tl.track(t.eventName, t.properties, n, r);
                break;
              case "page":
                tl.trackPageView(t.properties, n, {
                  ...r,
                  referrer: t.referrer
                });
                break;
              case "structured":
                tl.trackStructuredEvent(t.payload, undefined, n, r, t.eventId);
            }
          } catch {}
          try {
            let t = {
              time: n,
              ...e.statsig,
              metadata: {
                canonicalPath: r.page.canonicalPath,
                ...e.statsig.metadata,
                __dotcomOccurrenceUrl: r.page.url.split(/[?#]/)[0]
              }
            };
            tg?.logEvent(t);
          } catch {}
          if (e.dotcom) {
            try {
              tl.trackDotcomEvent(e.dotcom.name, e.dotcom.payload, n, r);
            } catch {}
          }
          if (i) {
            try {
              tg?.updateUserSync({
                ...tg.getContext().user,
                locale: i
              });
            } catch {}
            try {
              tl.setLocale(i);
            } catch {}
          }
        })(e);
        return;
    }
  };
  e.s(["default", 0, () => {
    (0, o.useEffect)(() => {
      let e = new AbortController();
      s.m.setWaitForBlockingItems(true);
      let t = () => {
        var t;
        t = e.signal;
        s.m.drain(nT, {
          signal: t,
          batch: nF
        });
      };
      let n = true;
      let r = false;
      let i = false;
      let o = () => r || document.visibilityState === "hidden";
      let a = s.m.subscribe(() => {
        if (o() && !i) {
          i = true;
          queueMicrotask(() => {
            i = false;
            if (n && o()) {
              t();
            }
          });
        }
      });
      let l = () => {
        r = false;
        s.m.setWaitForBlockingItems(true);
      };
      let u = () => {
        if (document.visibilityState === "hidden") {
          t();
        } else {
          l();
        }
      };
      let c = () => {
        r = true;
        s.m.setWaitForBlockingItems(false);
        t();
      };
      let d = window.setInterval(t, 100);
      document.addEventListener("visibilitychange", u);
      window.addEventListener("pagehide", c);
      window.addEventListener("pageshow", l);
      t();
      return () => {
        n = false;
        a();
        e.abort();
        window.clearInterval(d);
        document.removeEventListener("visibilitychange", u);
        window.removeEventListener("pagehide", c);
        window.removeEventListener("pageshow", l);
      };
    }, []);
    return null;
  }], 595617);
}, 331281, e => {
  "use strict";

  var t = e.i(792082);
  var n = e.i(22074);
  var r = e.i(7284);
  var i = e.i(138914);
  var o = e.i(610963);
  var s = e.i(453214);
  var a = e.i(168185);
  var l = e.i(148527);
  var u = e.i(798874);
  var c = e.i(221992);
  var d = e.i(517172);
  var h = e.i(560092);
  var f = e.i(778359);
  var p = e.i(641600);
  e.i(927172);
  let g = new Set([...h.E, "CH", "GB", "CA", "BR", "CO", "EC", "KR", "MX", "TH", "AD", "ID", "IN", "JP", "MC", "ME", "SG", "ZA", "AI", "AW", "AX", "BL", "BM", "BQ", "BV", "CW", "FK", "FO", "GG", "GI", "GL", "GS", "IM", "IO", "JE", "KY", "MS", "NC", "PF", "PM", "PN", "SH", "SJ", "SM", "SX", "TC", "TF", "VA", "VG", "WF", "AL", "MD", "MK", "RS", "VN"]);
  let v = (0, n.W)({
    cookieBannerTitle: {
      id: "nqiqjy",
      defaultMessage: [{
        type: 0,
        value: "We use cookies to help this site function, understand service usage, and support marketing efforts. Visit "
      }, {
        type: 8,
        value: "link",
        children: [{
          type: 0,
          value: "Manage Cookies"
        }]
      }, {
        type: 0,
        value: " to change preferences anytime. View our "
      }, {
        type: 8,
        value: "a",
        children: [{
          type: 0,
          value: "Cookie Policy"
        }]
      }, {
        type: 0,
        value: " for more info."
      }]
    }
  });
  let _ = () => {
    let e = (0, d.f)();
    let n = (0, u.f)();
    let h = (0, c.f)("3157804138");
    let [_, m] = (0, i.useState)(false);
    let [y, b] = (0, i.useState)(false);
    let w = p.f.getCookie(f.f.Country);
    let S = n.getAnalyticsConsentCookie() || n.getMarketingConsentCookie();
    let E = h ? n.getPersonalizedMarketingConsentCookie() : undefined;
    let k = S || E;
    let C = (0, i.useMemo)(() => w && !g.has(w) && !k, [w, k]);
    let I = (0, i.useCallback)(() => {
      if (!n.analyticsCookiesConsentEnabled()) {
        n.updateAnalyticsConsentCookie("agreed");
      }
      if (!n.marketingCookiesConsentEnabled()) {
        n.updateMarketingConsentCookie("agreed");
      }
      if (h && !n.personalizedMarketingCookiesConsentEnabled()) {
        n.updatePersonalizedMarketingConsentCookie("agreed");
      }
      m(false);
    }, [n, h]);
    (0, i.useEffect)(() => {
      if (C) {
        I();
      } else if (!k) {
        m(true);
      }
    }, [I, C, k]);
    (0, i.useEffect)(() => {
      n.syncConsentFromCookies();
    }, [n]);
    if (_) {
      return <div role="dialog" aria-labelledby="cookieConsentTitle" aria-describedby="cookieConsentDesc" className={(0, r.q)("fixed inset-x-0 bottom-0 flex flex-col gap-5 bg-tertiary-80 p-5 backdrop-blur-3xl md:flex-row md:items-center md:justify-between md:p-6", l.J)}><div className="flex max-w-[840px] flex-col gap-2"><p id="cookieConsentTitle" className="text-p text-pretty">{e.formatMessage({
              id: "o6eYYI",
              defaultMessage: [{
                type: 0,
                value: "We use cookies"
              }]
            })}</p><p id="cookieConsentDesc" className="text-p2 text-primary-60">{e.formatMessage(v.cookieBannerTitle, {
              a: e => <s.default href="/policies/cookie-policy/" className="underline">{e}</s.default>,
              link: e => <button onClick={() => {
                b(true);
              }} type="button" className="underline">{e}</button>
            })}</p></div><div className="flex shrink-0 flex-col gap-2 md:flex-row"><a.f trigger={<o.default variant="primary-button" className="w-full md:w-auto" onClick={() => b(true)}>{e.formatMessage({
              id: "QHqzqJ",
              defaultMessage: [{
                type: 0,
                value: "Manage Cookies"
              }]
            })}</o.default>} open={y} onClose={function () {
            b(false);
            if (p.f.getCookie(f.f.AnalyticsConsent) || p.f.getCookie(f.f.MarketingConsent) || h && p.f.getCookie(f.f.PersonalizedMarketingConsent)) {
              m(false);
            }
          }} /><o.default onClick={() => {
            n.updateAnalyticsConsentCookie("rejected");
            n.updateMarketingConsentCookie("rejected");
            if (h) {
              n.updatePersonalizedMarketingConsentCookie("rejected");
            }
            m(false);
          }} variant="primary-button" className="w-full md:w-auto">{e.formatMessage({
              id: "NNJhlQ",
              defaultMessage: [{
                type: 0,
                value: "Reject non-essential"
              }]
            })}</o.default><o.default onClick={I} variant="primary-button" className="w-full md:w-auto">{e.formatMessage({
              id: "hhXtNI",
              defaultMessage: [{
                type: 0,
                value: "Accept all"
              }]
            })}</o.default></div></div>;
    } else {
      return null;
    }
  };
  e.s(["default", 0, function () {
    return <_ />;
  }]);
}, 850845, e => {
  "use strict";

  var t = e.i(724206);
  e.s(["default", 0, ({
    hasServerConsent: e
  }) => {
    (0, t.I)(e);
    return null;
  }]);
}, 61048, e => {
  "use strict";

  e.s(["default", 0, ({
    children: e
  }) => e]);
}, 202759, e => {
  "use strict";

  var t = e.i(138914);
  e.s(["default", 0, () => {
    let e = (0, t.useRef)(undefined);
    (0, t.useEffect)(() => {
      e.current = new ResizeObserver(() => {
        document.documentElement.style.setProperty("--document-width", `${document.body.offsetWidth}px`);
      });
      e.current.observe(document.body);
      return () => {
        e.current?.disconnect();
      };
    }, []);
    return null;
  }]);
}, 372988, e => {
  "use strict";

  var t = e.i(792082);
  var n = e.i(138914);
  var r = e.i(595364);
  e.i(385814);
  var i = e.i(485638);
  e.s(["default", 0, function ({
    effectiveLocale: o
  }) {
    let [_Component6, a] = (0, n.useState)(null);
    let l = (0, r.U)();
    let u = (0, i.t)(l).path;
    let c = u === "/careers" || u.startsWith("/careers/");
    (0, n.useEffect)(() => {
      if (!c || !("modelContext" in document) && !("modelContext" in navigator)) {
        return;
      }
      let t = true;
      e.A(435996).then(({
        default: e
      }) => {
        if (t) {
          a(() => e);
        }
      });
      return () => {
        t = false;
      };
    }, [c]);
    if (c && _Component6) {
      return <_Component6 effectiveLocale={o} />;
    } else {
      return null;
    }
  }]);
}, 684583, e => {
  "use strict";

  var t = e.i(792082);
  var n = e.i(138914);
  e.s(["default", 0, function ({
    effectiveLocale: r
  }) {
    let [_Component7, o] = (0, n.useState)(null);
    (0, n.useEffect)(() => {
      if (!("modelContext" in document) && !("modelContext" in navigator)) {
        return;
      }
      let t = true;
      e.A(203039).then(({
        default: e
      }) => {
        if (t) {
          o(() => e);
        }
      });
      return () => {
        t = false;
      };
    }, []);
    if (_Component7) {
      return <_Component7 effectiveLocale={r} />;
    } else {
      return null;
    }
  }]);
}, 764224, e => {
  "use strict";

  var t = e.i(792082);
  var n = e.i(757253);
  var r = e.i(517172);
  var i = e.i(206772);
  e.s(["default", 0, function () {
    let e = (0, r.f)();
    let o = (0, n.useSelectedLayoutSegment)();
    if (o !== "supply" && o !== "supply-session") {
      return null;
    }
    let s = e.formatMessage({
      id: "MwKJzr",
      defaultMessage: [{
        type: 0,
        value: "Shopping cart"
      }]
    });
    return <t.Fragment><dialog id={i.w} aria-busy="true" aria-label={s} aria-modal="true" className="fixed inset-y-0 inset-s-auto inset-e-[calc(100%-100vw)] m-0 h-full max-h-none w-screen max-w-[600px] overflow-visible border-0 bg-background p-0 text-primary-100 shadow-2xl outline-none backdrop:bg-primary-12 backdrop:backdrop-blur before:pointer-events-none before:absolute before:inset-y-0 before:inset-s-0 before:w-px before:-translate-inline-full before:bg-primary-100 before:content-[''] md:backdrop:backdrop-blur-lg rtl:inset-e-0" suppressHydrationWarning={true} tabIndex={-1} /><script>{i.b}</script></t.Fragment>;
  }]);
}, 670921, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n._getInstance = n._getStatsigGlobalFlag = n._getStatsigGlobal = undefined;
  let s = e.r(723620);
  n._getStatsigGlobal = () => {
    try {
      if (typeof __STATSIG__ !== "undefined") {
        return __STATSIG__;
      } else {
        return d;
      }
    } catch (e) {
      return d;
    }
  };
  n._getStatsigGlobalFlag = e => (0, n._getStatsigGlobal)()[e];
  n._getInstance = e => {
    let t = (0, n._getStatsigGlobal)();
    if (e) {
      return t.instances && t.instances[e];
    } else {
      if (t.instances && Object.keys(t.instances).length > 1) {
        s.Log.warn("Call made to Statsig global instance without an SDK key but there is more than one client instance. If you are using mulitple clients, please specify the SDK key.");
      }
      return t.firstInstance;
    }
  };
  let a = "__STATSIG__";
  let l = typeof window !== "undefined" ? window : {};
  let u = e.g;
  let c = typeof globalThis !== "undefined" ? globalThis : {};
  let d = l[a] ?? u[a] ?? c[a] ?? {
    instance: n._getInstance
  };
  l[a] = d;
  u[a] = d;
  c[a] = d;
}, 553966, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n.BatchQueue = undefined;
  let r = e.r(859915);
  let i = e.r(146924);
  n.BatchQueue = class {
    constructor(e = i.EventRetryConstants.DEFAULT_BATCH_SIZE) {
      this._batches = [];
      this._batchSize = e;
    }
    batchSize() {
      return this._batchSize;
    }
    requeueBatch(e) {
      return this._enqueueBatch(e);
    }
    hasFullBatch() {
      return this._batches.some(e => e.events.length >= this._batchSize);
    }
    takeNextBatch() {
      return this._batches.shift();
    }
    takeAllBatches() {
      let e = this._batches;
      this._batches = [];
      return e;
    }
    createBatches(e) {
      let t = 0;
      let n = 0;
      while (t < e.length) {
        let i = e.slice(t, t + this._batchSize);
        n += this._enqueueBatch(new r.EventBatch(i));
        t += this._batchSize;
      }
      return n;
    }
    _enqueueBatch(e) {
      this._batches.push(e);
      let t = 0;
      while (this._batches.length > i.EventRetryConstants.MAX_PENDING_BATCHES) {
        let e = this._batches.shift();
        if (e) {
          t += e.events.length;
        }
      }
      return t;
    }
  };
}, 349047, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n._getStorageKey = n._getUserStorageKey = undefined;
  let r = e.r(682818);
  function i(e, t, n) {
    if (n) {
      return n(e, t);
    }
    let o = t && t.customIDs ? t.customIDs : {};
    let s = [`uid:${(t == null ? undefined : t.userID) ?? ""}`, `cids:${Object.keys(o).sort((e, t) => e.localeCompare(t)).map(e => `${e}-${o[e]}`).join(",")}`, `k:${e}`];
    return (0, r._DJB2)(s.join("|"));
  }
  n._getUserStorageKey = i;
  n._getStorageKey = function (e, t, n) {
    if (t) {
      return i(e, t, n);
    } else {
      return (0, r._DJB2)(`k:${e}`);
    }
  };
}, 150976, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n.PrecomputedEvaluationsContextHandle = undefined;
  let r = e.r(723620);
  let i = e.r(395302);
  let o = e.r(219446);
  let s = e.r(931353);
  n.PrecomputedEvaluationsContextHandle = class {
    constructor(e, t, n, r, i, o) {
      this._sdkKey = e;
      this._getOptions = t;
      this._getErrorBoundary = n;
      this._getValues = r;
      this._getUser = i;
      this._getSdkInstanceID = o;
    }
    get sdkKey() {
      return this._sdkKey;
    }
    get options() {
      return this._getOptions();
    }
    get errorBoundary() {
      return this._getErrorBoundary();
    }
    get values() {
      return this._getValues();
    }
    get user() {
      let e = (0, i._cloneObject)("StatsigUser", this._getUser());
      if (e == null) {
        r.Log.error("Failed to clone user");
        e = {};
      }
      return e;
    }
    getSession(e = true) {
      return o.StatsigSession.get(this._sdkKey, e);
    }
    get stableID() {
      return s.StableID.get(this._sdkKey);
    }
    get sdkInstanceID() {
      return this._getSdkInstanceID();
    }
    toContext(e = true) {
      return {
        sdkKey: this.sdkKey,
        options: this.options,
        values: this.values,
        user: this.user,
        errorBoundary: this.errorBoundary,
        session: this.getSession(e),
        stableID: this.stableID,
        sdkInstanceID: this.sdkInstanceID
      };
    }
  };
}, 242640, (e, t, n) => {
  "use strict";

  var r = e.e && e.e.__awaiter || function (e, t, n, r) {
    return new (n ||= Promise)(function (i, o) {
      function s(e) {
        try {
          l(r.next(e));
        } catch (e) {
          o(e);
        }
      }
      function a(e) {
        try {
          l(r.throw(e));
        } catch (e) {
          o(e);
        }
      }
      function l(e) {
        var t;
        if (e.done) {
          i(e.value);
        } else {
          ((t = e.value) instanceof n ? t : new n(function (e) {
            e(t);
          })).then(s, a);
        }
      }
      l((r = r.apply(e, t || [])).next());
    });
  };
  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n._makeDataAdapterResult = n.DataAdapterCore = undefined;
  let i = e.r(723620);
  let o = e.r(931353);
  let s = e.r(363894);
  let a = e.r(878948);
  let l = e.r(753172);
  function u(e, t, n, r) {
    return {
      source: e,
      data: t,
      receivedAt: Date.now(),
      stableID: n,
      fullUserHash: (0, s._getFullUserHash)(r)
    };
  }
  n.DataAdapterCore = class {
    constructor(e, t) {
      this._adapterName = e;
      this._cacheSuffix = t;
      this._options = null;
      this._sdkKey = null;
      this._cacheLimit = 10;
      this._lastModifiedStoreKey = `statsig.last_modified_time.${t}`;
      this._inMemoryCache = new c();
    }
    attach(e, t, n) {
      this._sdkKey = e;
      this._options = t;
    }
    getDataSync(e) {
      let t = e && (0, s._normalizeUser)(e, this._options);
      let n = this._getCacheKey(t);
      let r = this._inMemoryCache.get(n, t);
      if (r && this._getIsCacheValueValid(r)) {
        return r;
      }
      let i = this._loadFromCache(n);
      if (i && this._getIsCacheValueValid(i)) {
        this._inMemoryCache.add(n, i, this._cacheLimit);
        return this._inMemoryCache.get(n, t);
      } else {
        return null;
      }
    }
    setData(e, t) {
      let n = t && (0, s._normalizeUser)(t, this._options);
      let r = this._getCacheKey(n);
      this._inMemoryCache.add(r, u("Bootstrap", e, null, n), this._cacheLimit);
    }
    _getIsCacheValueValid(e) {
      return e.stableID == null || e.stableID === o.StableID.get(this._getSdkKey());
    }
    _getDataAsyncImpl(e, t, n) {
      return r(this, undefined, undefined, function* () {
        if (!a.Storage.isReady()) {
          yield a.Storage.isReadyResolver();
        }
        let r = e ?? this.getDataSync(t);
        let o = [this._fetchAndPrepFromNetwork(r, t, n)];
        if (n == null ? undefined : n.timeoutMs) {
          o.push(new Promise(e => setTimeout(e, n.timeoutMs)).then(() => {
            i.Log.debug("Fetching latest value timed out");
            return null;
          }));
        }
        return yield Promise.race(o);
      });
    }
    _prefetchDataImpl(e, t) {
      return r(this, undefined, undefined, function* () {
        let n = e && (0, s._normalizeUser)(e, this._options);
        let r = this._getCacheKey(n);
        let i = yield this._getDataAsyncImpl(null, n, t);
        if (i) {
          this._inMemoryCache.add(r, Object.assign(Object.assign({}, i), {
            source: "Prefetch"
          }), this._cacheLimit);
        }
      });
    }
    _fetchAndPrepFromNetwork(e, t, n) {
      return r(this, undefined, undefined, function* () {
        let s = (e == null ? undefined : e.data) ?? null;
        let a = e != null && this._isCachedResultValidFor204(e, t);
        let c = yield this._fetchFromNetwork(s, t, n, a);
        if (!c) {
          i.Log.debug("No response returned for latest value");
          return null;
        }
        let d = (0, l._typedJsonParse)(c, "has_updates", "Response");
        let h = this._getSdkKey();
        let f = o.StableID.get(h);
        let p = null;
        if ((d == null ? undefined : d.has_updates) === true) {
          p = u("Network", c, f, t);
        } else {
          if (!s || (d == null ? undefined : d.has_updates) !== false) {
            return null;
          }
          p = u("NetworkNotModified", s, f, t);
        }
        let g = this._getCacheKey(t);
        this._inMemoryCache.add(g, p, this._cacheLimit);
        this._writeToCache(g, p);
        return p;
      });
    }
    _getSdkKey() {
      return this._sdkKey ?? (i.Log.error(`${this._adapterName} is not attached to a Client`), "");
    }
    _loadFromCache(e) {
      var t;
      let n = (t = a.Storage.getItem) == null ? undefined : t.call(a.Storage, e);
      if (n == null) {
        return null;
      }
      let r = (0, l._typedJsonParse)(n, "source", "Cached Result");
      if (r) {
        return Object.assign(Object.assign({}, r), {
          source: "Cache"
        });
      } else {
        return null;
      }
    }
    _writeToCache(e, t) {
      let n = JSON.stringify(t);
      for (let t = 0; t < 8; t++) {
        try {
          a.Storage.setItem(e, n);
          break;
        } catch (t) {
          if (!(t instanceof Error) || !t.toString().includes("QuotaExceededError") && !t.toString().includes("QUOTA_EXCEEDED_ERR") || this._cacheLimit <= 1) {
            throw t;
          }
          this._cacheLimit = Math.ceil(this._cacheLimit / 2);
          this._runLocalStorageCacheEviction(e, this._cacheLimit - 1);
        }
      }
      this._runLocalStorageCacheEviction(e);
    }
    _runLocalStorageCacheEviction(e, t = this._cacheLimit) {
      let r = (0, a._getObjectFromStorage)(this._lastModifiedStoreKey) ?? {};
      r[e] = Date.now();
      for (let n of d(r, t)) {
        delete r[n];
        a.Storage.removeItem(n);
      }
      (0, a._setObjectInStorage)(this._lastModifiedStoreKey, r);
    }
  };
  n._makeDataAdapterResult = u;
  class c {
    constructor() {
      this._data = {};
    }
    get(e, t) {
      var n;
      let r = this._data[e];
      let o = r == null ? undefined : r.stableID;
      let s = (n = t == null ? undefined : t.customIDs) == null ? undefined : n.stableID;
      if (s && o && s !== o) {
        i.Log.warn("'StatsigUser.customIDs.stableID' mismatch");
        return null;
      } else {
        return r;
      }
    }
    add(e, t, n) {
      for (let e of d(this._data, n - 1)) {
        delete this._data[e];
      }
      this._data[e] = t;
    }
    merge(e) {
      this._data = Object.assign(Object.assign({}, this._data), e);
    }
  }
  function d(e, t) {
    let n = Object.keys(e);
    if (n.length <= t) {
      return [];
    } else if (t === 0) {
      return n;
    } else {
      return n.sort((t, n) => {
        let r = e[t];
        let i = e[n];
        if (typeof r == "object" && typeof i == "object") {
          return r.receivedAt - i.receivedAt;
        } else {
          return r - i;
        }
      }).slice(0, n.length - t);
    }
  }
}, 47895, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n.Diagnostics = undefined;
  let r = new Map();
  let i = "start";
  function o(e, t, n, r) {
    return Object.assign({
      key: n,
      action: t,
      step: r,
      timestamp: Date.now()
    }, e);
  }
  function s(e, t) {
    let i = r.get(e) ?? [];
    i.push(t);
    r.set(e, i);
  }
  function a(e, t) {
    if (t in e) {
      return e[t];
    }
  }
  n.Diagnostics = {
    _getMarkers: e => r.get(e),
    _markInitOverallStart: e => {
      s(e, o({}, i, "overall"));
    },
    _markInitOverallEnd: (e, t, n) => {
      s(e, o({
        success: t,
        error: t ? undefined : {
          name: "InitializeError",
          message: "Failed to initialize"
        },
        evaluationDetails: n
      }, "end", "overall"));
    },
    _markInitNetworkReqStart: (e, t) => {
      s(e, o(t, i, "initialize", "network_request"));
    },
    _markInitNetworkReqEnd: (e, t) => {
      s(e, o(t, "end", "initialize", "network_request"));
    },
    _markInitProcessStart: e => {
      s(e, o({}, i, "initialize", "process"));
    },
    _markInitProcessEnd: (e, t) => {
      s(e, o(t, "end", "initialize", "process"));
    },
    _clearMarkers: e => {
      r.delete(e);
    },
    _formatError(e) {
      if (e && typeof e == "object") {
        return {
          code: a(e, "code"),
          name: a(e, "name"),
          message: a(e, "message")
        };
      }
    },
    _getDiagnosticsData(e, t, r, i) {
      var o;
      return {
        success: (e == null ? undefined : e.ok) === true,
        statusCode: e == null ? undefined : e.status,
        sdkRegion: (o = e == null ? undefined : e.headers) == null ? undefined : o.get("x-statsig-region"),
        isDelta: r.includes("\"is_delta\":true") === true || undefined,
        attempt: t,
        error: n.Diagnostics._formatError(i)
      };
    },
    _enqueueDiagnosticsEvent(e, t, r, i) {
      let o = n.Diagnostics._getMarkers(r);
      if (o == null || o.length <= 0) {
        return -1;
      }
      let s = o[o.length - 1].timestamp - o[0].timestamp;
      n.Diagnostics._clearMarkers(r);
      let a = {
        eventName: "statsig::diagnostics",
        user: e,
        value: null,
        metadata: {
          context: "initialize",
          markers: o.slice(),
          statsigOptions: i
        },
        time: Date.now()
      };
      t.enqueue(a);
      return s;
    }
  };
}, 181912, (e, t, n) => {
  "use strict";

  var r = e.e && e.e.__awaiter || function (e, t, n, r) {
    return new (n ||= Promise)(function (i, o) {
      function s(e) {
        try {
          l(r.next(e));
        } catch (e) {
          o(e);
        }
      }
      function a(e) {
        try {
          l(r.throw(e));
        } catch (e) {
          o(e);
        }
      }
      function l(e) {
        var t;
        if (e.done) {
          i(e.value);
        } else {
          ((t = e.value) instanceof n ? t : new n(function (e) {
            e(t);
          })).then(s, a);
        }
      }
      l((r = r.apply(e, t || [])).next());
    });
  };
  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n._fetchTxtRecords = undefined;
  let i = new Uint8Array([0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 13, 102, 101, 97, 116, 117, 114, 101, 97, 115, 115, 101, 116, 115, 3, 111, 114, 103, 0, 0, 16, 0, 1]);
  let o = ["i", "e", "d"];
  n._fetchTxtRecords = function (e) {
    return r(this, undefined, undefined, function* () {
      let t = yield e("https://cloudflare-dns.com/dns-query", {
        method: "POST",
        headers: {
          "Content-Type": "application/dns-message",
          Accept: "application/dns-message"
        },
        body: i
      });
      if (!t.ok) {
        let e = Error("Failed to fetch TXT records from DNS");
        e.name = "DnsTxtFetchError";
        throw e;
      }
      return function (e) {
        let t = e.findIndex((t, n) => n < 200 && String.fromCharCode(t) === "=" && o.includes(String.fromCharCode(e[n - 1])));
        if (t === -1) {
          let e = Error("Failed to parse TXT records from DNS");
          e.name = "DnsTxtParseError";
          throw e;
        }
        let n = "";
        for (let r = t - 1; r < e.length; r++) {
          n += String.fromCharCode(e[r]);
        }
        return n.split(",");
      }(new Uint8Array(yield t.arrayBuffer()));
    });
  };
}, 428671, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
}, 665367, (e, t, n) => {
  "use strict";

  var r = e.e && e.e.__awaiter || function (e, t, n, r) {
    return new (n ||= Promise)(function (i, o) {
      function s(e) {
        try {
          l(r.next(e));
        } catch (e) {
          o(e);
        }
      }
      function a(e) {
        try {
          l(r.throw(e));
        } catch (e) {
          o(e);
        }
      }
      function l(e) {
        var t;
        if (e.done) {
          i(e.value);
        } else {
          ((t = e.value) instanceof n ? t : new n(function (e) {
            e(t);
          })).then(s, a);
        }
      }
      l((r = r.apply(e, t || [])).next());
    });
  };
  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n.ErrorBoundary = n.EXCEPTION_ENDPOINT = undefined;
  let i = e.r(723620);
  let o = e.r(193949);
  let s = e.r(522845);
  n.EXCEPTION_ENDPOINT = "https://statsigapi.net/v1/sdk_exception";
  let a = "[Statsig] UnknownError";
  function l(e) {
    if (e instanceof Error) {
      return e;
    } else if (typeof e == "string") {
      return Error(e);
    } else {
      return Error("An unknown error occurred.");
    }
  }
  n.ErrorBoundary = class {
    constructor(e, t, n, r) {
      this._sdkKey = e;
      this._options = t;
      this._emitter = n;
      this._lastSeenError = r;
      this._seen = new Set();
    }
    wrap(e, t) {
      try {
        (function (e) {
          let t = new Set();
          let n = Object.getPrototypeOf(e);
          while (n && n !== Object.prototype) {
            Object.getOwnPropertyNames(n).filter(e => typeof (n == null ? undefined : n[e]) == "function").forEach(e => t.add(e));
            n = Object.getPrototypeOf(n);
          }
          return Array.from(t);
        })(e).forEach(n => {
          let r = e[n];
          if (!("$EB" in r)) {
            e[n] = (...i) => this._capture(t ? `${t}:${n}` : n, () => r.apply(e, i));
            e[n].$EB = true;
          }
        });
      } catch (e) {
        this._onError("eb:wrap", e);
      }
    }
    logError(e, t) {
      this._onError(e, t);
    }
    logDroppedEvents(e, t, n) {
      let r = {
        eventCount: String(e),
        reason: t
      };
      if (n) {
        Object.keys(n).forEach(e => {
          r[e] = String(n[e]);
        });
      }
      this._onError("statsig::log_event_dropped_event_count", Error(t), true, r);
    }
    logEventRequestFailure(e, t, n, r, i, o, s, a, l) {
      let u = {
        eventCount: String(e),
        flushType: n,
        statusCode: String(r),
        reason: t,
        retries: String(i)
      };
      if (o) {
        u.failurePath = o;
      }
      if (typeof s == "string" && s.length > 0) {
        u.failureErrorMessage = s;
      }
      if (typeof a == "string" && a.length > 0) {
        u.failureDiagnosticBucket = a;
      }
      if (l) {
        Object.keys(l).forEach(e => {
          let t = l[e];
          if (t.length > 0) {
            u[`failureDiagnostic_${e}`] = t;
          }
        });
      }
      this._onError("statsig::log_event_failed", Error(t), true, u);
    }
    getLastSeenErrorAndReset() {
      let e = this._lastSeenError;
      this._lastSeenError = undefined;
      return e ?? null;
    }
    attachErrorIfNoneExists(e) {
      this._lastSeenError ||= l(e);
    }
    _capture(e, t) {
      try {
        let n = t();
        if (n && n instanceof Promise) {
          return n.catch(t => this._onError(e, t));
        }
        return n;
      } catch (t) {
        this._onError(e, t);
        return null;
      }
    }
    _onError(e, t, u = false, c) {
      try {
        i.Log.warn(`Caught error in ${e}`, {
          error: t
        });
        r(this, undefined, undefined, function* () {
          var r;
          var i;
          var d;
          var h;
          var g;
          let v = t || Error(a);
          let _ = v instanceof Error;
          let m = _ ? v.name : "No Name";
          let y = l(v);
          this._lastSeenError = y;
          if (!u && this._seen.has(m)) {
            return;
          }
          this._seen.add(m);
          if ((i = (r = this._options) == null ? undefined : r.networkConfig) == null ? undefined : i.preventAllNetworkTraffic) {
            if ((d = this._emitter) != null) {
              d.call(this, {
                name: "error",
                error: t,
                tag: e
              });
            }
            return;
          }
          let b = o.SDKType._get(this._sdkKey);
          let w = s.StatsigMetadataProvider.get();
          let S = Object.assign(Object.assign({
            tag: e,
            exception: m,
            info: _ ? v.stack : function (e) {
              try {
                return JSON.stringify(e);
              } catch (e) {
                return a;
              }
            }(v),
            statsigOptions: function (e) {
              if (!e) {
                return {};
              }
              let t = {};
              Object.keys(e).forEach(n => {
                let r = e[n];
                switch (typeof r) {
                  case "number":
                  case "bigint":
                  case "boolean":
                    t[String(n)] = r;
                    break;
                  case "string":
                    if (r.length < 50) {
                      t[String(n)] = r;
                    } else {
                      t[String(n)] = "set";
                    }
                    break;
                  case "object":
                    if (n === "environment") {
                      t.environment = r;
                    } else if (n === "networkConfig") {
                      t.networkConfig = r;
                    } else {
                      t[String(n)] = r != null ? "set" : "unset";
                    }
                }
              });
              return t;
            }(this._options)
          }, Object.assign(Object.assign({}, w), {
            sdkType: b
          })), c ?? {});
          let E = (h = this._options) == null ? undefined : h.networkConfig;
          let k = (E == null ? undefined : E.networkOverrideFunc) ?? fetch;
          yield k((E == null ? undefined : E.sdkExceptionUrl) ?? n.EXCEPTION_ENDPOINT, {
            method: "POST",
            headers: {
              "STATSIG-API-KEY": this._sdkKey,
              "STATSIG-SDK-TYPE": String(b),
              "STATSIG-SDK-VERSION": String(w.sdkVersion),
              "Content-Type": "application/json"
            },
            body: JSON.stringify(S)
          });
          if ((g = this._emitter) != null) {
            g.call(this, {
              name: "error",
              error: t,
              tag: e
            });
          }
        }).then(() => {}).catch(() => {});
      } catch (e) {}
    }
  };
}, 536134, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
}, 39663, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
}, 859915, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n.EventBatch = undefined;
  n.EventBatch = class {
    constructor(e) {
      this.attempts = 0;
      this.createdAt = Date.now();
      this.events = e;
    }
    incrementAttempts() {
      this.attempts++;
    }
  };
}, 335243, (e, t, n) => {
  "use strict";

  var r = e.e && e.e.__awaiter || function (e, t, n, r) {
    return new (n ||= Promise)(function (i, o) {
      function s(e) {
        try {
          l(r.next(e));
        } catch (e) {
          o(e);
        }
      }
      function a(e) {
        try {
          l(r.throw(e));
        } catch (e) {
          o(e);
        }
      }
      function l(e) {
        var t;
        if (e.done) {
          i(e.value);
        } else {
          ((t = e.value) instanceof n ? t : new n(function (e) {
            e(t);
          })).then(s, a);
        }
      }
      l((r = r.apply(e, t || [])).next());
    });
  };
  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n.EventLogger = undefined;
  let i = e.r(553966);
  let o = e.r(349047);
  let s = e.r(146924);
  let a = e.r(245719);
  let l = e.r(682818);
  let u = e.r(723620);
  let c = e.r(579992);
  let d = e.r(415482);
  let h = e.r(395302);
  let f = e.r(910198);
  let p = e.r(560413);
  let g = e.r(878948);
  let v = e.r(893194);
  let _ = e.r(785980);
  let m = {};
  n.EventLogger = class e {
    static _safeFlushAndForget(e) {
      var t;
      if ((t = m[e]) != null) {
        t.flush().catch(() => {});
      }
    }
    constructor(e, t, n, r, i) {
      this._sdkKey = e;
      this._emitter = t;
      this._network = n;
      this._options = r;
      this._errorBoundary = i;
      this._pendingEvents = null;
      this._batchQueue = null;
      this._flushCoordinator = null;
      this._lastExposureTimeMap = {};
      this._nonExposedChecks = {};
      this._isShuttingDown = false;
      this._storageKey = null;
      this._pendingCompressionMode = null;
      this._loggingEnabled = (r == null ? undefined : r.loggingEnabled) ?? ((r == null ? undefined : r.disableLogging) === true ? p.LoggingEnabledOption.disabled : p.LoggingEnabledOption.browserOnly);
      if ((r == null ? undefined : r.loggingEnabled) && r.disableLogging !== undefined) {
        u.Log.warn("Detected both loggingEnabled and disableLogging options. loggingEnabled takes precedence - please remove disableLogging.");
      }
      let s = r == null ? undefined : r.networkConfig;
      this._logEventUrlConfig = new v.UrlConfiguration(c.Endpoint._rgstr, s == null ? undefined : s.logEventUrl, s == null ? undefined : s.api, s == null ? undefined : s.logEventFallbackUrls);
    }
    setLogEventCompressionMode(e) {
      if (this._flushCoordinator) {
        this._flushCoordinator.setLogEventCompressionMode(e);
      } else {
        this._pendingCompressionMode = e;
      }
    }
    setLoggingEnabled(e) {
      let t = this._loggingEnabled === "disabled";
      let n = e !== "disabled";
      this._loggingEnabled = e;
      if (this._flushCoordinator) {
        this._flushCoordinator.setLoggingEnabled(e);
      }
      if (t && n) {
        let e = this._loadStoredEvents();
        u.Log.debug(`Loaded ${e.length} stored event(s) from storage`);
        if (e.length > 0) {
          e.forEach(e => {
            this._initFlushCoordinator().addEvent(e);
          });
          this.flush().catch(e => {
            u.Log.warn("Failed to flush events after enabling logging:", e);
          });
        }
      }
    }
    enqueue(e) {
      var t;
      if (!this._shouldLogEvent(e)) {
        return;
      }
      let n = this._normalizeEvent(e);
      if (this._loggingEnabled === "disabled") {
        this._storeEventToStorage(n);
      } else {
        this._initFlushCoordinator().addEvent(n);
        if ((t = this._flushCoordinator) != null) {
          t.checkQuickFlush();
        }
      }
    }
    incrementNonExposureCount(e) {
      let n = this._nonExposedChecks[e] ?? 0;
      this._nonExposedChecks[e] = n + 1;
    }
    reset() {
      this.flush().catch(() => {});
      this._lastExposureTimeMap = {};
    }
    start() {
      var t;
      let n = (0, h._isServerEnv)();
      if (n && ((t = this._options) == null ? undefined : t.loggingEnabled) !== "always") {
        return;
      }
      let r = this._initFlushCoordinator();
      m[this._sdkKey] = this;
      if (!n) {
        (0, _._subscribeToVisiblityChanged)(t => {
          if (t === "background") {
            e._safeFlushAndForget(this._sdkKey);
          } else if (t === "foreground") {
            r.startScheduledFlushCycle();
          }
        });
      }
      r.loadAndRetryShutdownFailedEvents().catch(e => {
        u.Log.warn("Failed to load failed shutdown events:", e);
      });
      r.startScheduledFlushCycle();
    }
    stop() {
      return r(this, undefined, undefined, function* () {
        this._isShuttingDown = true;
        if (this._flushCoordinator) {
          yield this._flushCoordinator.processShutdown();
        }
        delete m[this._sdkKey];
        this._flushCoordinator = null;
        this._pendingEvents = null;
        this._batchQueue = null;
      });
    }
    flush() {
      return r(this, undefined, undefined, function* () {
        if (this._flushCoordinator) {
          return this._flushCoordinator.processManualFlush();
        }
      });
    }
    appendAndResetNonExposedChecks() {
      if (Object.keys(this._nonExposedChecks).length === 0) {
        return;
      }
      let e = Object.assign({}, this._nonExposedChecks);
      this._nonExposedChecks = {};
      let t = this._normalizeEvent({
        eventName: "statsig::non_exposed_checks",
        user: null,
        time: Date.now(),
        metadata: {
          checks: e
        }
      });
      if (this._flushCoordinator) {
        this._flushCoordinator.addEvent(t);
      }
    }
    _shouldLogEvent(e) {
      var t;
      if (((t = this._options) == null ? undefined : t.loggingEnabled) !== "always" && (0, h._isServerEnv)()) {
        return false;
      }
      if (!(0, f._isExposureEvent)(e)) {
        return true;
      }
      let n = e.user ? e.user : {
        statsigEnvironment: undefined
      };
      let r = (0, o._getUserStorageKey)(this._sdkKey, n);
      let i = e.metadata ? e.metadata : {};
      let s = [e.eventName, r, i.gate, i.config, i.ruleID, i.allocatedExperiment, i.parameterName, String(i.isExplicitParameter), i.reason].join("|");
      let a = this._lastExposureTimeMap[s];
      let l = Date.now();
      return (!a || !(l - a < 600000)) && (Object.keys(this._lastExposureTimeMap).length > 1000 && (this._lastExposureTimeMap = {}), this._lastExposureTimeMap[s] = l, true);
    }
    _getCurrentPageUrl() {
      var e;
      if (((e = this._options) == null ? undefined : e.includeCurrentPageUrlWithEvents) !== false) {
        return (0, h._getCurrentPageUrlSafe)();
      }
    }
    _getStorageKey() {
      this._storageKey ||= `statsig.pending_events.${(0, l._DJB2)(this._sdkKey)}`;
      return this._storageKey;
    }
    _initFlushCoordinator() {
      var e;
      if (this._flushCoordinator) {
        return this._flushCoordinator;
      }
      let n = ((e = this._options) == null ? undefined : e.loggingBufferMaxSize) ?? s.EventRetryConstants.DEFAULT_BATCH_SIZE;
      this._pendingEvents = new d.PendingEvents(n);
      this._batchQueue = new i.BatchQueue(n);
      this._flushCoordinator = new a.FlushCoordinator(this._batchQueue, this._pendingEvents, () => this.appendAndResetNonExposedChecks(), this._sdkKey, this._network, this._emitter, this._logEventUrlConfig, this._options, this._loggingEnabled, this._errorBoundary);
      if (this._pendingCompressionMode) {
        this._flushCoordinator.setLogEventCompressionMode(this._pendingCompressionMode);
        this._pendingCompressionMode = null;
      }
      return this._flushCoordinator;
    }
    _storeEventToStorage(e) {
      let t = this._getStorageKey();
      try {
        let n = this._getEventsFromStorage(t);
        n.push(e);
        if (n.length > s.EventRetryConstants.MAX_LOCAL_STORAGE) {
          n = n.slice(-s.EventRetryConstants.MAX_LOCAL_STORAGE);
        }
        (0, g._setObjectInStorage)(t, n);
      } catch (e) {
        u.Log.warn("Unable to save events to storage");
      }
    }
    _getEventsFromStorage(e) {
      try {
        let t = (0, g._getObjectFromStorage)(e);
        if (Array.isArray(t)) {
          return t;
        }
        return [];
      } catch (e) {
        return [];
      }
    }
    _loadStoredEvents() {
      let e = this._getStorageKey();
      let t = this._getEventsFromStorage(e);
      if (t.length > 0) {
        g.Storage.removeItem(e);
      }
      return t;
    }
    _normalizeEvent(e) {
      if (e.user) {
        e.user = Object.assign({}, e.user);
        delete e.user.privateAttributes;
      }
      let t = {};
      let n = this._getCurrentPageUrl();
      if (n) {
        t.statsigMetadata = {
          currentPage: n
        };
      }
      return Object.assign(Object.assign({}, e), t);
    }
  };
}, 146924, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n.EventRetryConstants = undefined;
  n.EventRetryConstants = {
    MAX_RETRY_ATTEMPTS: 8,
    DEFAULT_BATCH_SIZE: 100,
    MAX_PENDING_BATCHES: 40,
    TICK_INTERVAL_MS: 1000,
    QUICK_FLUSH_WINDOW_MS: 200,
    MAX_LOCAL_STORAGE: 500,
    get MAX_QUEUED_EVENTS() {
      return this.DEFAULT_BATCH_SIZE * this.MAX_PENDING_BATCHES;
    }
  };
}, 541642, (e, t, n) => {
  "use strict";

  var r = e.e && e.e.__awaiter || function (e, t, n, r) {
    return new (n ||= Promise)(function (i, o) {
      function s(e) {
        try {
          l(r.next(e));
        } catch (e) {
          o(e);
        }
      }
      function a(e) {
        try {
          l(r.throw(e));
        } catch (e) {
          o(e);
        }
      }
      function l(e) {
        var t;
        if (e.done) {
          i(e.value);
        } else {
          ((t = e.value) instanceof n ? t : new n(function (e) {
            e(t);
          })).then(s, a);
        }
      }
      l((r = r.apply(e, t || [])).next());
    });
  };
  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n.EventSender = undefined;
  let i = e.r(723620);
  let o = e.r(579992);
  let s = e.r(193949);
  let a = e.r(522845);
  let l = e.r(785980);
  n.EventSender = class {
    constructor(e, t, n, r, i) {
      this._sdkKey = e;
      this._network = t;
      this._emitter = n;
      this._options = i;
      this._logEventUrlConfig = r;
    }
    setLogEventCompressionMode(e) {
      this._network.setLogEventCompressionMode(e);
    }
    sendBatch(e) {
      return r(this, undefined, undefined, function* () {
        var t;
        var n;
        let o = "event_sender_unexpected_exception";
        let s = {};
        try {
          let r = (0, l._isUnloading)() && this._network.isBeaconSupported() && ((n = (t = this._options) == null ? undefined : t.networkConfig) == null ? undefined : n.networkOverrideFunc) == null;
          o = "event_sender_pre_logs_flushed_emitter_exception";
          this._emitter({
            name: "pre_logs_flushed",
            events: e.events
          });
          o = r ? "event_sender_unexpected_exception" : "event_sender_post_exception";
          let i = r ? this._sendEventsViaBeacon(e, s) : yield this._sendEventsViaPost(e, s);
          if (i.success) {
            o = "event_sender_logs_flushed_emitter_exception";
            this._emitter({
              name: "logs_flushed",
              events: e.events
            });
            return i;
          }
          return Object.assign(Object.assign(Object.assign({
            success: false,
            statusCode: i.statusCode,
            failurePath: i.failurePath
          }, i.failureErrorMessage ? {
            failureErrorMessage: i.failureErrorMessage
          } : {}), i.failureDiagnosticBucket ? {
            failureDiagnosticBucket: i.failureDiagnosticBucket
          } : {}), i.failureDiagnosticMetadata ? {
            failureDiagnosticMetadata: i.failureDiagnosticMetadata
          } : {});
        } catch (e) {
          i.Log.warn("Failed to send batch:", e);
          return Object.assign(Object.assign(Object.assign({
            success: false,
            statusCode: -1,
            failurePath: s.path ?? o
          }, s.errorMessage ? {
            failureErrorMessage: s.errorMessage
          } : {}), s.diagnosticBucket ? {
            failureDiagnosticBucket: s.diagnosticBucket
          } : {}), s.diagnosticMetadata ? {
            failureDiagnosticMetadata: s.diagnosticMetadata
          } : {});
        }
      });
    }
    _sendEventsViaPost(e, t) {
      return r(this, undefined, undefined, function* () {
        let i = yield this._network.post(this._getRequestData(e), t);
        let o = (i == null ? undefined : i.code) ?? -1;
        if (o === -1) {
          return Object.assign(Object.assign(Object.assign({
            success: false,
            statusCode: -1,
            failurePath: t.path ?? (i === undefined ? "event_sender_post_returned_undefined" : "event_sender_post_returned_null")
          }, t.errorMessage ? {
            failureErrorMessage: t.errorMessage
          } : {}), t.diagnosticBucket ? {
            failureDiagnosticBucket: t.diagnosticBucket
          } : {}), t.diagnosticMetadata ? {
            failureDiagnosticMetadata: t.diagnosticMetadata
          } : {});
        } else {
          return {
            success: o >= 200 && o < 300,
            statusCode: o
          };
        }
      });
    }
    _sendEventsViaBeacon(e, t) {
      let r = this._network.beacon(this._getRequestData(e), t);
      return Object.assign(Object.assign(Object.assign({
        success: r,
        statusCode: r ? 200 : -1,
        failurePath: r ? undefined : t.path ?? "beacon_send_false"
      }, !r && t.errorMessage ? {
        failureErrorMessage: t.errorMessage
      } : {}), !r && t.diagnosticBucket ? {
        failureDiagnosticBucket: t.diagnosticBucket
      } : {}), !r && t.diagnosticMetadata ? {
        failureDiagnosticMetadata: t.diagnosticMetadata
      } : {});
    }
    _getRequestData(e) {
      return {
        sdkKey: this._sdkKey,
        data: {
          events: e.events
        },
        urlConfig: this._logEventUrlConfig,
        retries: 3,
        preserveFailedStatusCode: true,
        isCompressable: true,
        params: {
          [o.NetworkParam.EventCount]: String(e.events.length)
        },
        headers: {
          "statsig-event-count": String(e.events.length),
          "statsig-retry-count": String(e.attempts),
          "statsig-sdk-type": s.SDKType._get(this._sdkKey),
          "statsig-sdk-version": a.SDK_VERSION
        },
        credentials: "same-origin"
      };
    }
  };
}, 245719, (e, t, n) => {
  "use strict";

  var r = e.e && e.e.__awaiter || function (e, t, n, r) {
    return new (n ||= Promise)(function (i, o) {
      function s(e) {
        try {
          l(r.next(e));
        } catch (e) {
          o(e);
        }
      }
      function a(e) {
        try {
          l(r.throw(e));
        } catch (e) {
          o(e);
        }
      }
      function l(e) {
        var t;
        if (e.done) {
          i(e.value);
        } else {
          ((t = e.value) instanceof n ? t : new n(function (e) {
            e(t);
          })).then(s, a);
        }
      }
      l((r = r.apply(e, t || [])).next());
    });
  };
  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n.FlushCoordinator = undefined;
  let i = e.r(146924);
  let o = e.r(541642);
  let s = e.r(675947);
  let a = e.r(909964);
  let l = e.r(682818);
  let u = e.r(723620);
  let c = e.r(544476);
  let d = e.r(395302);
  let h = e.r(219446);
  let f = e.r(560413);
  let p = e.r(878948);
  let g = new Set(["network_request_timed_out_no_response", "network_request_exception_no_response", "event_sender_post_returned_null", "event_sender_post_returned_undefined", "event_sender_post_exception"]);
  n.FlushCoordinator = class {
    constructor(e, t, n, r, i, a, l, u, c, d) {
      this._cooldownTimer = null;
      this._maxIntervalTimer = null;
      this._hasRunQuickFlush = false;
      this._currentFlushPromise = null;
      this._creationTime = Date.now();
      this._isShuttingDown = false;
      this._storageKey = null;
      this._flushInterval = new s.FlushInterval();
      this._batchQueue = e;
      this._pendingEvents = t;
      this._onPrepareFlush = n;
      this._errorBoundary = d;
      this._sdkKey = r;
      this._loggingEnabled = c;
      this._eventSender = new o.EventSender(r, i, a, l, u);
    }
    setLoggingEnabled(e) {
      this._loggingEnabled = e;
    }
    setLogEventCompressionMode(e) {
      this._eventSender.setLogEventCompressionMode(e);
    }
    startScheduledFlushCycle() {
      this._scheduleNextFlush();
    }
    stopScheduledFlushCycle() {
      this._clearAllTimers();
    }
    addEvent(e) {
      this._pendingEvents.addToPendingEventsQueue(e);
      if (!this._currentFlushPromise && this._pendingEvents.hasEventsForFullBatch()) {
        this.processLimitFlush();
      }
    }
    processManualFlush() {
      return r(this, undefined, undefined, function* () {
        if (this._currentFlushPromise) {
          yield this._currentFlushPromise;
        }
        this._currentFlushPromise = this._executeFlush(a.FlushTypeValues.Manual).finally(() => {
          this._currentFlushPromise = null;
          this._scheduleNextFlush();
        });
        return this._currentFlushPromise;
      });
    }
    processShutdown() {
      return r(this, undefined, undefined, function* () {
        this._isShuttingDown = true;
        this._clearAllTimers();
        if (this._currentFlushPromise) {
          yield this._currentFlushPromise;
        }
        this._currentFlushPromise = this._executeFlush(a.FlushTypeValues.Shutdown).catch(e => {
          u.Log.error(`Error during shutdown flush: ${e}`);
        }).finally(() => {
          this._currentFlushPromise = null;
        });
        return this._currentFlushPromise;
      });
    }
    _executeFlush(e) {
      return r(this, undefined, undefined, function* () {
        this._clearAllTimers();
        try {
          this._prepareQueueForFlush(e);
          let t = this._batchQueue.takeAllBatches();
          if (t.length === 0) {
            return;
          }
          yield Promise.all(t.map(t => this._processOneBatch(t, e)));
        } finally {
          if (!this._isShuttingDown) {
            this._scheduleNextFlush();
          }
        }
      });
    }
    checkQuickFlush() {
      if (!this._hasRunQuickFlush && !(Date.now() - this._creationTime > i.EventRetryConstants.QUICK_FLUSH_WINDOW_MS)) {
        this._hasRunQuickFlush = true;
        setTimeout(() => {
          this.processManualFlush().catch(e => {
            u.Log.warn("Quick flush failed:", e);
          });
        }, i.EventRetryConstants.QUICK_FLUSH_WINDOW_MS);
      }
    }
    _attemptScheduledFlush() {
      let e;
      if (this._currentFlushPromise) {
        this._scheduleNextFlush();
        return;
      }
      let t = this.containsAtLeastOneFullBatch();
      let n = this._flushInterval.hasReachedMaxInterval();
      if (t || n) {
        this._flushInterval.markFlushAttempt();
        e = t ? a.FlushTypeValues.ScheduledFullBatch : a.FlushTypeValues.ScheduledMaxTime;
        this._currentFlushPromise = this._processNextBatch(e).then(() => {}).catch(e => {
          u.Log.error("Error during scheduled flush:", e);
        }).finally(() => {
          this._currentFlushPromise = null;
          this._scheduleNextFlush();
        });
      } else {
        this._scheduleNoopPollTick();
      }
    }
    processLimitFlush() {
      if (!!this._flushInterval.hasCompletelyRecoveredFromBackoff() && !this._currentFlushPromise) {
        this._currentFlushPromise = this._processLimitFlushInternal().catch(e => {
          u.Log.error("Error during limit flush", e);
        }).finally(() => {
          this._currentFlushPromise = null;
          this._scheduleNextFlush();
        });
      }
    }
    _processLimitFlushInternal() {
      return r(this, undefined, undefined, function* () {
        if (yield this._processNextBatch(a.FlushTypeValues.Limit)) {
          while (this._flushInterval.hasCompletelyRecoveredFromBackoff() && this.containsAtLeastOneFullBatch() && (yield this._processNextBatch(a.FlushTypeValues.Limit)));
        }
      });
    }
    _scheduleNextFlush() {
      this._clearAllTimers();
      if (this._isShuttingDown) {
        return;
      }
      let e = Math.max(0, this._flushInterval.getTimeUntilNextFlush());
      this._cooldownTimer = setTimeout(() => {
        this._cooldownTimer = null;
        h.StatsigSession.checkForIdleSession(this._sdkKey);
        this._attemptScheduledFlush();
      }, e);
      let t = Math.max(0, this._flushInterval.getTimeTillMaxInterval());
      this._maxIntervalTimer = setTimeout(() => {
        this._maxIntervalTimer = null;
        h.StatsigSession.checkForIdleSession(this._sdkKey);
        this._attemptScheduledFlush();
      }, t);
    }
    _clearAllTimers() {
      if (this._cooldownTimer !== null) {
        clearTimeout(this._cooldownTimer);
        this._cooldownTimer = null;
      }
      if (this._maxIntervalTimer !== null) {
        clearTimeout(this._maxIntervalTimer);
        this._maxIntervalTimer = null;
      }
    }
    _scheduleNoopPollTick() {
      this._clearAllTimers();
      if (this._isShuttingDown) {
        return;
      }
      this._cooldownTimer = setTimeout(() => {
        this._cooldownTimer = null;
        h.StatsigSession.checkForIdleSession(this._sdkKey);
        this._attemptScheduledFlush();
      }, i.EventRetryConstants.TICK_INTERVAL_MS);
      let e = Math.max(0, this._flushInterval.getTimeTillMaxInterval());
      this._maxIntervalTimer = setTimeout(() => {
        this._maxIntervalTimer = null;
        h.StatsigSession.checkForIdleSession(this._sdkKey);
        this._attemptScheduledFlush();
      }, e);
    }
    _processNextBatch(e) {
      return r(this, undefined, undefined, function* () {
        this._prepareQueueForFlush(e);
        let t = this._batchQueue.takeNextBatch();
        return !!t && this._processOneBatch(t, e);
      });
    }
    _processOneBatch(e, t) {
      return r(this, undefined, undefined, function* () {
        if (this._loggingEnabled !== f.LoggingEnabledOption.always && (0, d._isServerEnv)()) {
          this._flushInterval.adjustForSuccess();
          return true;
        }
        let n = yield this._eventSender.sendBatch(e);
        if (n.success) {
          this._flushInterval.adjustForSuccess();
          return true;
        } else {
          this._flushInterval.adjustForFailure();
          this._handleFailure(e, t, n.statusCode, n.failurePath, n.failureErrorMessage, n.failureDiagnosticBucket, n.failureDiagnosticMetadata);
          return false;
        }
      });
    }
    _prepareQueueForFlush(e) {
      this._onPrepareFlush();
      let t = this.convertPendingEventsToBatches();
      if (t > 0) {
        u.Log.warn(`Dropped ${t} events`);
        this._errorBoundary.logDroppedEvents(t, "Batch queue limit reached during batching", {
          loggingInterval: this._flushInterval.getCurrentIntervalMs(),
          batchSize: this._batchQueue.batchSize(),
          maxPendingBatches: i.EventRetryConstants.MAX_PENDING_BATCHES,
          flushType: e,
          retries: "dropped before batching"
        });
      }
    }
    containsAtLeastOneFullBatch() {
      return this._pendingEvents.hasEventsForFullBatch() || this._batchQueue.hasFullBatch();
    }
    convertPendingEventsToBatches() {
      if (this._pendingEvents.isEmpty()) {
        return 0;
      }
      let e = this._pendingEvents.takeAll();
      return this._batchQueue.createBatches(e);
    }
    _isRetryableBatch(e, t) {
      return !!c.RETRYABLE_CODES.has(e) || e === -1 && !!t && !!g.has(t);
    }
    _handleFailure(e, t, n, r, o, s, l) {
      if (t === a.FlushTypeValues.Shutdown) {
        u.Log.warn(`${t} flush failed during shutdown. ${e.events.length} event(s) will be saved to storage for retry in next session.`);
        this._saveShutdownFailedEventsToStorage(e.events);
        return;
      }
      if (!this._isRetryableBatch(n, r)) {
        u.Log.warn(`${t} flush failed after ${e.attempts} attempt(s). ${e.events.length} event(s) will be dropped. Non-retryable error: ${n}`);
        this._errorBoundary.logEventRequestFailure(e.events.length, "non-retryable error", t, n, e.attempts, r, o, s, l);
        return;
      }
      if (e.attempts >= i.EventRetryConstants.MAX_RETRY_ATTEMPTS) {
        u.Log.warn(`${t} flush failed after ${e.attempts} attempt(s). ${e.events.length} event(s) will be dropped.`);
        this._errorBoundary.logEventRequestFailure(e.events.length, "max retry attempts exceeded", t, n, e.attempts, r, o, s, l);
        return;
      }
      e.incrementAttempts();
      let c = this._batchQueue.requeueBatch(e);
      if (c > 0) {
        u.Log.warn(`Failed to requeue batch : dropped ${c} events due to full queue`);
        this._errorBoundary.logDroppedEvents(c, "Batch queue limit reached during requeue", {
          loggingInterval: this._flushInterval.getCurrentIntervalMs(),
          batchSize: this._batchQueue.batchSize(),
          maxPendingBatches: i.EventRetryConstants.MAX_PENDING_BATCHES,
          flushType: t,
          retries: e.attempts
        });
      }
    }
    loadAndRetryShutdownFailedEvents() {
      return r(this, undefined, undefined, function* () {
        let e = this._getStorageKey();
        try {
          if (!p.Storage.isReady()) {
            yield p.Storage.isReadyResolver();
          }
          let t = this._getShutdownFailedEventsFromStorage(e);
          if (t.length === 0) {
            return;
          }
          u.Log.debug(`Loading ${t.length} failed shutdown event(s) from storage for retry`);
          p.Storage.removeItem(e);
          t.forEach(e => {
            this.addEvent(e);
          });
          yield this.processManualFlush();
        } catch (e) {
          u.Log.warn("Failed to load and retry failed shutdown events:", e);
        }
      });
    }
    _getStorageKey() {
      this._storageKey ||= `statsig.failed_shutdown_events.${(0, l._DJB2)(this._sdkKey)}`;
      return this._storageKey;
    }
    _saveShutdownFailedEventsToStorage(e) {
      let t = this._getStorageKey();
      try {
        let n = [...this._getShutdownFailedEventsFromStorage(t), ...e];
        if (n.length > i.EventRetryConstants.MAX_LOCAL_STORAGE) {
          n = n.slice(-i.EventRetryConstants.MAX_LOCAL_STORAGE);
        }
        (0, p._setObjectInStorage)(t, n);
        u.Log.debug(`Saved ${e.length} failed shutdown event(s) to storage (total stored: ${n.length})`);
      } catch (e) {
        u.Log.warn("Unable to save failed shutdown events to storage:", e);
      }
    }
    _getShutdownFailedEventsFromStorage(e) {
      try {
        let t = (0, p._getObjectFromStorage)(e);
        if (Array.isArray(t)) {
          return t;
        }
        return [];
      } catch (e) {
        return [];
      }
    }
  };
}, 675947, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n.FlushInterval = undefined;
  n.FlushInterval = class {
    constructor() {
      this._currentIntervalMs = 1000;
      this._lastFlushAttemptTime = Date.now();
    }
    getCurrentIntervalMs() {
      return this._currentIntervalMs;
    }
    markFlushAttempt() {
      this._lastFlushAttemptTime = Date.now();
    }
    getTimeSinceLastAttempt() {
      return Date.now() - this._lastFlushAttemptTime;
    }
    hasReachedMaxInterval() {
      return this.getTimeSinceLastAttempt() >= 60000;
    }
    getTimeTillMaxInterval() {
      return 60000 - this.getTimeSinceLastAttempt();
    }
    hasCompletelyRecoveredFromBackoff() {
      return this._currentIntervalMs <= 1000;
    }
    adjustForSuccess() {
      let e = this._currentIntervalMs;
      if (e !== 1000) {
        this._currentIntervalMs = Math.max(1000, Math.floor(e / 2));
      }
    }
    adjustForFailure() {
      let e = this._currentIntervalMs;
      this._currentIntervalMs = Math.min(60000, e * 2);
    }
    getTimeUntilNextFlush() {
      return this.getCurrentIntervalMs() - this.getTimeSinceLastAttempt();
    }
  };
}, 909964, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n.FlushTypeValues = undefined;
  n.FlushTypeValues = {
    ScheduledMaxTime: "scheduled:max_time",
    ScheduledFullBatch: "scheduled:full_batch",
    Limit: "limit",
    Manual: "manual",
    Shutdown: "shutdown"
  };
}, 682818, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n._getSortedObject = n._DJB2Object = n._DJB2 = undefined;
  let r = e.r(979875);
  n._DJB2 = e => {
    let t = 0;
    for (let n = 0; n < e.length; n++) {
      t = (t << 5) - t + e.charCodeAt(n);
      t &= t;
    }
    return String(t >>> 0);
  };
  n._DJB2Object = (e, t) => (0, n._DJB2)(JSON.stringify((0, n._getSortedObject)(e, t)));
  n._getSortedObject = (e, t) => {
    if (e == null) {
      return null;
    }
    let i = Object.keys(e).sort();
    let o = {};
    i.forEach(i => {
      let s = e[i];
      if (t === 0 || (0, r._typeOf)(s) !== "object") {
        o[i] = s;
        return;
      }
      o[i] = (0, n._getSortedObject)(s, t != null ? t - 1 : t);
    });
    return o;
  };
}, 632805, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
}, 723620, (e, t, n) => {
  "use strict";

  function r(e) {
    e.unshift("[Statsig]");
    return e;
  }
  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n.Log = n.LogLevel = undefined;
  n.LogLevel = {
    None: 0,
    Error: 1,
    Warn: 2,
    Info: 3,
    Debug: 4
  };
  class i {
    static info(...e) {
      if (i.level >= n.LogLevel.Info) {
        console.info("  INFO ", ...r(e));
      }
    }
    static debug(...e) {
      if (i.level >= n.LogLevel.Debug) {
        console.debug(" DEBUG ", ...r(e));
      }
    }
    static warn(...e) {
      if (i.level >= n.LogLevel.Warn) {
        console.warn("  WARN ", ...r(e));
      }
    }
    static error(...e) {
      if (i.level >= n.LogLevel.Error) {
        console.error(" ERROR ", ...r(e));
      }
    }
  }
  n.Log = i;
  i.level = n.LogLevel.Warn;
}, 572953, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n.createMemoKey = n.MemoPrefix = undefined;
  n.MemoPrefix = {
    _gate: "g",
    _dynamicConfig: "c",
    _experiment: "e",
    _configList: "cl",
    _layer: "l",
    _paramStore: "p"
  };
  let r = new Set([]);
  let i = new Set(["userPersistedValues"]);
  n.createMemoKey = function (e, t, n) {
    let o = `${e}|${t}`;
    if (!n) {
      return o;
    }
    for (let e of Object.keys(n)) {
      if (i.has(e)) {
        return;
      }
      if (r.has(e)) {
        o += `|${e}=true`;
      } else {
        o += `|${e}=${n[e]}`;
      }
    }
    return o;
  };
}, 579992, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n.NetworkParam = n.NetworkDefault = n.Endpoint = undefined;
  n.Endpoint = {
    _initialize: "initialize",
    _rgstr: "rgstr",
    _download_config_specs: "download_config_specs"
  };
  n.NetworkDefault = {
    [n.Endpoint._rgstr]: "https://prodregistryv2.org/v1",
    [n.Endpoint._initialize]: "https://featureassets.org/v1",
    [n.Endpoint._download_config_specs]: "https://api.statsigcdn.com/v1"
  };
  n.NetworkParam = {
    EventCount: "ec",
    SdkKey: "k",
    SdkType: "st",
    SdkVersion: "sv",
    Time: "t",
    SessionID: "sid",
    StatsigEncoded: "se",
    IsGzipped: "gz"
  };
}, 544476, (e, t, n) => {
  "use strict";

  var r = e.e && e.e.__awaiter || function (e, t, n, r) {
    return new (n ||= Promise)(function (i, o) {
      function s(e) {
        try {
          l(r.next(e));
        } catch (e) {
          o(e);
        }
      }
      function a(e) {
        try {
          l(r.throw(e));
        } catch (e) {
          o(e);
        }
      }
      function l(e) {
        var t;
        if (e.done) {
          i(e.value);
        } else {
          ((t = e.value) instanceof n ? t : new n(function (e) {
            e(t);
          })).then(s, a);
        }
      }
      l((r = r.apply(e, t || [])).next());
    });
  };
  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n.NetworkCore = n.RETRYABLE_CODES = undefined;
  e.r(670921);
  let i = e.r(670921);
  let o = e.r(47895);
  let s = e.r(723620);
  let a = e.r(579992);
  let l = e.r(471260);
  let u = e.r(214312);
  let c = e.r(193949);
  let d = e.r(395302);
  let h = e.r(219446);
  let f = e.r(931353);
  let p = e.r(426343);
  let g = e.r(522845);
  let v = e.r(560413);
  let _ = e.r(785980);
  n.RETRYABLE_CODES = new Set([408, 500, 502, 503, 504, 522, 524, 599]);
  n.NetworkCore = class {
    constructor(e, t) {
      this._emitter = t;
      this._errorBoundary = null;
      this._timeout = 10000;
      this._netConfig = {};
      this._options = {};
      this._leakyBucket = {};
      this._lastUsedInitUrl = null;
      if (e) {
        this._options = e;
      }
      if (this._options.networkConfig) {
        this._netConfig = this._options.networkConfig;
      }
      if (this._netConfig.networkTimeoutMs) {
        this._timeout = this._netConfig.networkTimeoutMs;
      }
      this._fallbackResolver = new l.NetworkFallbackResolver(this._options);
      this.setLogEventCompressionMode(this._getLogEventCompressionMode(e));
    }
    setLogEventCompressionMode(e) {
      this._options.logEventCompressionMode = e;
    }
    setErrorBoundary(e) {
      this._errorBoundary = e;
      this._errorBoundary.wrap(this);
      this._errorBoundary.wrap(this._fallbackResolver);
      this._fallbackResolver.setErrorBoundary(e);
    }
    isBeaconSupported() {
      return typeof navigator !== "undefined" && typeof navigator.sendBeacon == "function";
    }
    getLastUsedInitUrlAndReset() {
      let e = this._lastUsedInitUrl;
      this._lastUsedInitUrl = null;
      return e;
    }
    beacon(e, t) {
      if (!m(e)) {
        if (t) {
          t.path = "beacon_invalid_sdk_key";
        }
        return false;
      }
      let n = this._getInternalRequestArgs("POST", e);
      let r = this._getPopulatedURL(n);
      let i = navigator;
      try {
        let e = i.sendBeacon.bind(i)(r, n.body);
        if (!e && t) {
          t.path = "beacon_send_false";
        }
        return e;
      } catch (e) {
        if (t) {
          t.path = "beacon_send_exception";
        }
        throw e;
      }
    }
    post(e, t) {
      return r(this, undefined, undefined, function* () {
        let n = this._getInternalRequestArgs("POST", e);
        this._tryEncodeBody(n);
        yield this._tryToCompressBody(n);
        return this._sendRequest(n, t);
      });
    }
    get(e) {
      let t = this._getInternalRequestArgs("GET", e);
      return this._sendRequest(t);
    }
    _sendRequest(e, t) {
      return r(this, undefined, undefined, function* () {
        var u;
        var c;
        var h;
        var f;
        var g;
        var v;
        var y;
        var S;
        var E;
        var k;
        var C;
        var M;
        var L;
        var D;
        var O;
        if (!m(e)) {
          if (t) {
            t.path = "network_invalid_sdk_key";
          }
          return null;
        }
        if (this._netConfig.preventAllNetworkTraffic) {
          if (t) {
            t.path = "network_prevent_all_network_traffic";
          }
          return null;
        }
        let {
          method: P,
          body: R,
          retries: j,
          attempt: A
        } = e;
        let F = e.urlConfig.endpoint;
        if (this._isRateLimited(F)) {
          s.Log.warn(`Request to ${F} was blocked because you are making requests too frequently.`);
          if (t) {
            t.path = "network_rate_limited";
          }
          return null;
        }
        let T = A ?? 1;
        let U = false;
        let N = this._getPopulatedURL(e);
        let B = Date.now();
        let q = null;
        let K = (0, _._isUnloading)();
        try {
          let t;
          let n = {
            method: P,
            body: R,
            headers: Object.assign({}, e.headers),
            priority: e.priority,
            keepalive: K
          };
          h = e;
          f = T;
          if (h.urlConfig.endpoint === a.Endpoint._initialize) {
            o.Diagnostics._markInitNetworkReqStart(h.sdkKey, {
              attempt: f
            });
          }
          let r = this._leakyBucket[F];
          if (r) {
            r.lastRequestTime = Date.now();
            this._leakyBucket[F] = r;
          }
          let s = this._netConfig.networkOverrideFunc ?? fetch;
          if (!(q = yield Promise.race([s(N, n).finally(() => clearTimeout(t)), new Promise((e, n) => {
            t = setTimeout(() => {
              U = true;
              n(Error(`Timeout of ${this._timeout}ms expired.`));
            }, this._timeout);
          })])).ok) {
            let e = yield q.text().catch(() => "No Text");
            let t = Error(`NetworkError: ${N} ${e}`);
            t.name = "NetworkError";
            throw t;
          }
          let l = yield q.text();
          w(e, q, T, l);
          this._fallbackResolver.tryBumpExpiryTime(e.sdkKey, e.urlConfig);
          return {
            body: l,
            code: q.status
          };
        } catch (a) {
          let i = typeof (g = a) == "string" ? g : g instanceof Error ? `${g.name}: ${g.message}` : "Unknown Error";
          v = i ?? "";
          y = U;
          let o = v.includes("Timeout") || y;
          w(e, q, T, "", a);
          if (yield this._fallbackResolver.tryFetchUpdatedFallbackInfo(e.sdkKey, e.urlConfig, i, o)) {
            e.fallbackUrl = this._fallbackResolver.getActiveFallbackUrl(e.sdkKey, e.urlConfig);
          }
          if (!j || T > j || !n.RETRYABLE_CODES.has((q == null ? undefined : q.status) ?? 500)) {
            if ((u = this._emitter) != null) {
              u.call(this, {
                name: "error",
                error: a,
                tag: p.ErrorTag.NetworkError,
                requestArgs: e
              });
            }
            let n = `A networking error occurred during ${P} request to ${N}.`;
            s.Log.error(n, i, a);
            if ((c = this._errorBoundary) != null) {
              c.attachErrorIfNoneExists(n);
            }
            if (e.preserveFailedStatusCode && q != null) {
              return {
                body: null,
                code: q.status
              };
            }
            if (q == null && t) {
              t.path = o ? "network_request_timed_out_no_response" : "network_request_exception_no_response";
              if (i) {
                t.errorMessage = i;
              }
              try {
                let n;
                let r;
                let i;
                let s;
                let a;
                let l;
                let u;
                let c;
                let h;
                let f;
                let p;
                let g;
                let v;
                S = e;
                E = N;
                k = o;
                C = Date.now() - B;
                n = (0, d._getWindowSafe)();
                r = n == null ? undefined : n.document;
                i = typeof navigator !== "undefined" ? navigator : null;
                s = (0, _._isUnloading)();
                a = i && typeof i.onLine == "boolean" ? String(i.onLine) : "unknown";
                l = (r == null ? undefined : r.visibilityState) ?? "unknown";
                u = Object.keys(S.headers ?? {}).length > 0;
                L = E;
                c = !(D = (M = n == null ? undefined : n.location) == null ? undefined : M.origin) || !L.startsWith(`${D}/`) && !L.startsWith(`${D}?`) && L !== D;
                h = S.urlConfig.customUrl != null;
                f = S.fallbackUrl != null;
                p = b(C, [250, 1000, 5000, 10000]);
                g = b((O = S.body) == null ? 0 : typeof O == "string" ? O.length : O instanceof Uint8Array ? O.byteLength : typeof Blob !== "undefined" && O instanceof Blob ? O.size : -1, [16384, 65536, 262144, 1048576]);
                v = "unknown_no_response";
                if (k) {
                  v = "timeout";
                } else if (a === "false") {
                  v = "browser_offline";
                } else if (s) {
                  v = "page_unloading";
                } else if (l === "hidden") {
                  v = "page_hidden";
                } else if (c && u) {
                  v = "cross_origin_custom_headers_preflight_risk";
                } else if (h || f) {
                  v = "custom_url_no_response";
                } else if (C < 250) {
                  v = "immediate_network_rejection";
                }
                let m = {
                  bucket: v,
                  metadata: {
                    elapsedMsBucket: p,
                    bodySizeBucket: g,
                    online: a,
                    visibilityState: l,
                    isUnloading: String(s),
                    crossOrigin: String(c),
                    hasCustomUrl: String(h)
                  }
                };
                t.diagnosticBucket = m.bucket;
                t.diagnosticMetadata = m.metadata;
              } catch (e) {}
            }
            return null;
          }
          yield function (e) {
            return r(this, undefined, undefined, function* () {
              yield new Promise(t => setTimeout(t, Math.min(e * e * 500, 30000)));
            });
          }(T);
          return this._sendRequest(Object.assign(Object.assign({}, e), {
            retries: j,
            attempt: T + 1
          }), t);
        }
      });
    }
    _getLogEventCompressionMode(e) {
      let t = e == null ? undefined : e.logEventCompressionMode;
      if (!t && (e == null ? undefined : e.disableCompression) === true) {
        t = v.LogEventCompressionMode.Disabled;
      }
      t ||= v.LogEventCompressionMode.Enabled;
      return t;
    }
    _isRateLimited(e) {
      let n = Date.now();
      let r = this._leakyBucket[e] ?? {
        count: 0,
        lastRequestTime: n
      };
      let i = Math.floor((n - r.lastRequestTime) * 0.05);
      r.count = Math.max(0, r.count - i);
      return r.count >= 50 || (r.count += 1, r.lastRequestTime = n, this._leakyBucket[e] = r, false);
    }
    _getPopulatedURL(e) {
      let n = e.fallbackUrl ?? e.urlConfig.getUrl();
      if (e.urlConfig.endpoint === a.Endpoint._initialize || e.urlConfig.endpoint === a.Endpoint._download_config_specs) {
        this._lastUsedInitUrl = n;
      }
      let r = Object.assign({
        [a.NetworkParam.SdkKey]: e.sdkKey,
        [a.NetworkParam.SdkType]: c.SDKType._get(e.sdkKey),
        [a.NetworkParam.SdkVersion]: g.SDK_VERSION,
        [a.NetworkParam.Time]: String(Date.now()),
        [a.NetworkParam.SessionID]: h.SessionID.get(e.sdkKey)
      }, e.params);
      let i = Object.keys(r).map(e => `${encodeURIComponent(e)}=${encodeURIComponent(r[e])}`).join("&");
      return `${n}${i ? `?${i}` : ""}`;
    }
    _tryEncodeBody(e) {
      let n = (0, d._getWindowSafe)();
      let r = e.body;
      if (e.isStatsigEncodable && !this._options.disableStatsigEncoding && typeof r == "string" && (0, i._getStatsigGlobalFlag)("no-encode") == null && (n == null ? undefined : n.btoa)) {
        try {
          e.body = n.btoa(r).split("").reverse().join("");
          e.params = Object.assign(Object.assign({}, e.params ?? {}), {
            [a.NetworkParam.StatsigEncoded]: "1"
          });
        } catch (t) {
          s.Log.warn(`Request encoding failed for ${e.urlConfig.getUrl()}`, t);
        }
      }
    }
    _tryToCompressBody(e) {
      return r(this, undefined, undefined, function* () {
        let n = e.body;
        if (typeof n == "string" && function (e, t) {
          if (!e.isCompressable || (0, i._getStatsigGlobalFlag)("no-compress") != null || typeof CompressionStream === "undefined" || typeof TextEncoder === "undefined") {
            return false;
          }
          let n = e.urlConfig.customUrl != null || e.urlConfig.fallbackUrls != null;
          let r = u.SDKFlags.get(e.sdkKey, "enable_log_event_compression") === true;
          switch (t.logEventCompressionMode) {
            case v.LogEventCompressionMode.Disabled:
              return false;
            case v.LogEventCompressionMode.Enabled:
              if (n && !r) {
                return false;
              }
              return true;
            case v.LogEventCompressionMode.Forced:
              return true;
            default:
              return false;
          }
        }(e, this._options)) {
          try {
            let r;
            let i = new TextEncoder().encode(n);
            let o = new CompressionStream("gzip");
            let l = o.writable.getWriter();
            l.write(i).catch(s.Log.error);
            l.close().catch(s.Log.error);
            let u = o.readable.getReader();
            let c = [];
            while (!(r = yield u.read()).done) {
              c.push(r.value);
            }
            let d = c.reduce((e, t) => e + t.length, 0);
            let h = new Uint8Array(d);
            let f = 0;
            for (let e of c) {
              h.set(e, f);
              f += e.length;
            }
            e.body = h;
            e.params = Object.assign(Object.assign({}, e.params ?? {}), {
              [a.NetworkParam.IsGzipped]: "1"
            });
          } catch (t) {
            s.Log.warn(`Request compression failed for ${e.urlConfig.getUrl()}`, t);
          }
        }
      });
    }
    _getInternalRequestArgs(e, t) {
      let n = this._fallbackResolver.getActiveFallbackUrl(t.sdkKey, t.urlConfig);
      let r = Object.assign(Object.assign({}, t), {
        method: e,
        fallbackUrl: n
      });
      if ("data" in t) {
        y(r, t.data);
      }
      return r;
    }
  };
  let m = e => !!e.sdkKey || (s.Log.warn("Unable to make request without an SDK key"), false);
  let y = (e, t) => {
    let {
      sdkKey: n,
      fallbackUrl: r
    } = e;
    let i = f.StableID.get(n);
    let o = h.SessionID.get(n);
    let s = c.SDKType._get(n);
    e.body = JSON.stringify(Object.assign(Object.assign({}, t), {
      statsigMetadata: Object.assign(Object.assign({}, g.StatsigMetadataProvider.get()), {
        stableID: i,
        sessionID: o,
        sdkType: s,
        fallbackUrl: r
      })
    }));
  };
  function b(e, t) {
    if (e < 0) {
      return "unknown";
    }
    for (let n of t) {
      if (e < n) {
        return `<${n}`;
      }
    }
    return `>=${t[t.length - 1]}`;
  }
  function w(e, t, n, r, i) {
    if (e.urlConfig.endpoint === a.Endpoint._initialize) {
      o.Diagnostics._markInitNetworkReqEnd(e.sdkKey, o.Diagnostics._getDiagnosticsData(t, n, r, i));
    }
  }
}, 471260, (e, t, n) => {
  "use strict";

  var r = e.e && e.e.__awaiter || function (e, t, n, r) {
    return new (n ||= Promise)(function (i, o) {
      function s(e) {
        try {
          l(r.next(e));
        } catch (e) {
          o(e);
        }
      }
      function a(e) {
        try {
          l(r.throw(e));
        } catch (e) {
          o(e);
        }
      }
      function l(e) {
        var t;
        if (e.done) {
          i(e.value);
        } else {
          ((t = e.value) instanceof n ? t : new n(function (e) {
            e(t);
          })).then(s, a);
        }
      }
      l((r = r.apply(e, t || [])).next());
    });
  };
  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n._isDomainFailure = n.NetworkFallbackResolver = undefined;
  let i = e.r(181912);
  let o = e.r(682818);
  let s = e.r(723620);
  let a = e.r(878948);
  function l(e, t) {
    let r = (e == null ? undefined : e.toLowerCase()) ?? "";
    return t || r.includes("uncaught exception") || r.includes("failed to fetch") || r.includes("networkerror when attempting to fetch resource");
  }
  function u(e) {
    return `statsig.network_fallback.${(0, o._DJB2)(e)}`;
  }
  function c(e, t) {
    let n = u(e);
    if (t && Object.keys(t).length !== 0) {
      a.Storage.setItem(n, JSON.stringify(t));
    } else {
      a.Storage.removeItem(n);
    }
  }
  n.NetworkFallbackResolver = class {
    constructor(e) {
      var t;
      this._fallbackInfo = null;
      this._errorBoundary = null;
      this._dnsQueryCooldowns = {};
      this._networkOverrideFunc = (t = e.networkConfig) == null ? undefined : t.networkOverrideFunc;
    }
    setErrorBoundary(e) {
      this._errorBoundary = e;
    }
    tryBumpExpiryTime(e, t) {
      var n;
      let r = (n = this._fallbackInfo) == null ? undefined : n[t.endpoint];
      if (r) {
        r.expiryTime = Date.now() + 604800000;
        c(e, Object.assign(Object.assign({}, this._fallbackInfo), {
          [t.endpoint]: r
        }));
      }
    }
    getActiveFallbackUrl(e, t) {
      if (t.customUrl != null && t.fallbackUrls != null) {
        return null;
      }
      let i = this._fallbackInfo;
      if (i == null) {
        i = function (e) {
          let t = u(e);
          let n = a.Storage.getItem(t);
          if (!n) {
            return null;
          }
          try {
            return JSON.parse(n);
          } catch (e) {
            s.Log.error("Failed to parse FallbackInfo");
            return null;
          }
        }(e) ?? {};
        this._fallbackInfo = i;
      }
      let o = i[t.endpoint];
      if (!o || Date.now() > (o.expiryTime ?? 0) || t.getChecksum() !== o.urlConfigChecksum) {
        delete i[t.endpoint];
        this._fallbackInfo = i;
        c(e, this._fallbackInfo);
        return null;
      } else if (o.url) {
        return o.url;
      } else {
        return null;
      }
    }
    tryFetchUpdatedFallbackInfo(e, t, n, i) {
      return r(this, undefined, undefined, function* () {
        var r;
        var o;
        try {
          if (!l(n, i)) {
            return false;
          }
          let o = t.customUrl == null && t.fallbackUrls == null ? yield this._tryFetchFallbackUrlsFromNetwork(t) : t.fallbackUrls;
          let s = this._pickNewFallbackUrl((r = this._fallbackInfo) == null ? undefined : r[t.endpoint], o);
          if (!s) {
            return false;
          }
          this._updateFallbackInfoWithNewUrl(e, t, s);
          return true;
        } catch (e) {
          if ((o = this._errorBoundary) != null) {
            o.logError("tryFetchUpdatedFallbackInfo", e);
          }
          return false;
        }
      });
    }
    _updateFallbackInfoWithNewUrl(e, t, n) {
      var r;
      var i;
      var o;
      let s = {
        urlConfigChecksum: t.getChecksum(),
        url: n,
        expiryTime: Date.now() + 604800000,
        previous: []
      };
      let a = t.endpoint;
      let l = (r = this._fallbackInfo) == null ? undefined : r[a];
      if (l) {
        s.previous.push(...l.previous);
      }
      if (s.previous.length > 10) {
        s.previous = [];
      }
      let u = (o = (i = this._fallbackInfo) == null ? undefined : i[a]) == null ? undefined : o.url;
      if (u != null) {
        s.previous.push(u);
      }
      this._fallbackInfo = Object.assign(Object.assign({}, this._fallbackInfo), {
        [a]: s
      });
      c(e, this._fallbackInfo);
    }
    _tryFetchFallbackUrlsFromNetwork(e) {
      return r(this, undefined, undefined, function* () {
        let n = this._dnsQueryCooldowns[e.endpoint];
        if (n && Date.now() < n) {
          return null;
        }
        this._dnsQueryCooldowns[e.endpoint] = Date.now() + 14400000;
        let r = [];
        let o = yield (0, i._fetchTxtRecords)(this._networkOverrideFunc ?? fetch);
        let s = function (e) {
          try {
            return new URL(e).pathname;
          } catch (e) {
            return null;
          }
        }(e.defaultUrl);
        for (let t of o) {
          if (!t.startsWith(e.endpointDnsKey + "=")) {
            continue;
          }
          let n = t.split("=");
          if (n.length > 1) {
            let e = n[1];
            if (e.endsWith("/")) {
              e = e.slice(0, -1);
            }
            r.push(`https://${e}${s}`);
          }
        }
        return r;
      });
    }
    _pickNewFallbackUrl(e, t) {
      if (t == null) {
        return null;
      }
      let r = new Set((e == null ? undefined : e.previous) ?? []);
      let i = e == null ? undefined : e.url;
      let o = null;
      for (let e of t) {
        let t = e.endsWith("/") ? e.slice(0, -1) : e;
        if (!r.has(e) && t !== i) {
          o = t;
          break;
        }
      }
      return o;
    }
  };
  n._isDomainFailure = l;
}, 654075, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
}, 573786, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
}, 415482, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n.PendingEvents = undefined;
  let r = e.r(723620);
  n.PendingEvents = class {
    constructor(e) {
      this._pendingEvents = [];
      this._batchSize = e;
    }
    addToPendingEventsQueue(e) {
      this._pendingEvents.push(e);
      r.Log.debug("Enqueued Event:", e);
    }
    hasEventsForFullBatch() {
      return this._pendingEvents.length >= this._batchSize;
    }
    takeAll() {
      let e = this._pendingEvents;
      this._pendingEvents = [];
      return e;
    }
    isEmpty() {
      return this._pendingEvents.length === 0;
    }
  };
}, 214312, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n.SDKFlags = undefined;
  let r = {};
  n.SDKFlags = {
    setFlags: (e, t) => {
      r[e] = t;
    },
    get: (e, t) => {
      var n;
      var i;
      return (i = (n = r[e]) == null ? undefined : n[t]) != null && i;
    }
  };
}, 193949, (e, t, n) => {
  "use strict";

  let r;
  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n.SDKType = undefined;
  let i = {};
  n.SDKType = {
    _get: e => {
      return (i[e] ?? "js-mono") + (r ?? "");
    },
    _setClientType(e, t) {
      i[e] = t;
    },
    _setBindingType(e) {
      if (!r || r === "-react") {
        r = "-" + e;
      }
    }
  };
}, 395302, (e, t, n) => {
  "use strict";

  var r = e.i(735579);
  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n._cloneObject = n._getUnloadEvent = n._getCurrentPageUrlSafe = n._addDocumentEventListenerSafe = n._addWindowEventListenerSafe = n._isServerEnv = n._getDocumentSafe = n._getWindowSafe = undefined;
  let i = e.r(723620);
  n._getWindowSafe = () => typeof window !== "undefined" ? window : null;
  n._getDocumentSafe = () => {
    let t = (0, n._getWindowSafe)();
    return (t == null ? undefined : t.document) ?? null;
  };
  n._isServerEnv = () => {
    if ((0, n._getDocumentSafe)() !== null) {
      return false;
    }
    let e = r.default !== undefined && r.default.versions != null && r.default.versions.node != null;
    return typeof EdgeRuntime == "string" || e;
  };
  n._addWindowEventListenerSafe = (e, t) => {
    let r = (0, n._getWindowSafe)();
    if (typeof (r == null ? undefined : r.addEventListener) == "function") {
      r.addEventListener(e, t);
    }
  };
  n._addDocumentEventListenerSafe = (e, t) => {
    let r = (0, n._getDocumentSafe)();
    if (typeof (r == null ? undefined : r.addEventListener) == "function") {
      r.addEventListener(e, t);
    }
  };
  n._getCurrentPageUrlSafe = () => {
    var e;
    try {
      if ((e = (0, n._getWindowSafe)()) == null) {
        return undefined;
      } else {
        return e.location.href.split(/[?#]/)[0];
      }
    } catch (e) {
      return;
    }
  };
  n._getUnloadEvent = () => {
    let e = (0, n._getWindowSafe)();
    if (e && "onpagehide" in e) {
      return "pagehide";
    } else {
      return "beforeunload";
    }
  };
  n._cloneObject = (e, t) => {
    try {
      return JSON.parse(JSON.stringify(t));
    } catch (t) {
      i.Log.error(`Failed to clone object ${e}`);
      return null;
    }
  };
}, 219446, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n.StatsigSession = n.SessionID = undefined;
  let r = e.r(349047);
  let i = e.r(723620);
  let o = e.r(878948);
  let s = e.r(599869);
  let a = e.r(785980);
  let l = {};
  function u(e) {
    var t;
    let n = e.data;
    let r = function ({
      lastUpdate: e
    }) {
      return Date.now() - e > 1800000;
    }(n) || function ({
      startTime: e
    }) {
      return Date.now() - e > 14400000;
    }(n);
    if (r) {
      e.data = h();
      if ((t = __STATSIG__ == null ? undefined : __STATSIG__.instance(e.sdkKey)) != null) {
        t.$emt({
          name: "session_expired"
        });
      }
    }
    return r;
  }
  function c(e) {
    return `statsig.session_id.${(0, r._getStorageKey)(e)}`;
  }
  function d(e) {
    try {
      (0, o._setObjectInStorage)(e.storageKey, e.data);
      e.lastPersistedAt = Date.now();
    } catch (e) {
      i.Log.warn("Failed to save SessionID");
    }
  }
  function h() {
    return {
      sessionID: (0, s.getUUID)(),
      startTime: Date.now(),
      lastUpdate: Date.now()
    };
  }
  (0, a._subscribeToVisiblityChanged)(e => {
    if (e === "background") {
      Object.values(l).forEach(e => d(e));
    }
  });
  n.SessionID = {
    get: e => n.StatsigSession.get(e).data.sessionID
  };
  n.StatsigSession = {
    get: (e, t = true) => {
      var n;
      var r;
      var i;
      let s;
      if (l[e] == null) {
        l[e] = function (e) {
          let t = c(e);
          let n = (0, o._getObjectFromStorage)(t);
          if (n && n.sessionID && n.startTime && n.lastUpdate) {
            return {
              data: n,
              sdkKey: e,
              lastPersistedAt: 0,
              storageKey: t
            };
          } else {
            return {
              data: h(),
              sdkKey: e,
              lastPersistedAt: 0,
              storageKey: t
            };
          }
        }(e);
      }
      n = l[e];
      r = t;
      s = Date.now();
      if (u(n)) {
        d(n);
      } else if (r) {
        n.data.lastUpdate = s;
        i = n;
        if (Date.now() - i.lastPersistedAt > 15000) {
          d(i);
        }
      }
      return n;
    },
    overrideInitialSessionID: (e, t) => {
      let n = Date.now();
      let r = {
        data: {
          sessionID: e,
          startTime: n,
          lastUpdate: n
        },
        sdkKey: t,
        lastPersistedAt: Date.now(),
        storageKey: c(t)
      };
      d(r);
      l[t] = r;
    },
    checkForIdleSession: e => {
      let t = l[e];
      if (t) {
        if (u(t)) {
          d(t);
        }
      }
    }
  };
}, 276678, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n._fastApproxSizeOf = undefined;
  n._fastApproxSizeOf = (e, t) => {
    let r = 0;
    let i = Object.keys(e);
    for (let o = 0; o < i.length; o++) {
      let s = i[o];
      let a = e[s];
      r += s.length;
      if (typeof a == "object" && a !== null) {
        r += (0, n._fastApproxSizeOf)(a, t) + 2;
      } else {
        r += String(a).length + 1;
      }
      if (r >= t) {
        break;
      }
    }
    return r;
  };
}, 931353, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n.getCookieName = n.StableID = undefined;
  let r = e.r(349047);
  let i = e.r(723620);
  let o = e.r(395302);
  let s = e.r(878948);
  let a = e.r(599869);
  let l = {};
  let u = {};
  let c = {};
  function d(e) {
    return `statsig.stable_id.${(0, r._getStorageKey)(e)}`;
  }
  function h(e, t) {
    let n = d(t);
    try {
      (0, s._setObjectInStorage)(n, e);
    } catch (e) {
      i.Log.warn("Failed to save StableID to storage");
    }
  }
  function f(e, t) {
    if (!u[t] || (0, o._getDocumentSafe)() == null) {
      return;
    }
    let n = new Date();
    n.setFullYear(n.getFullYear() + 1);
    document.cookie = `${p(t)}=${encodeURIComponent(e)}; expires=${n.toUTCString()}; path=/`;
  }
  function p(e) {
    return `statsig.stable_id.${(0, r._getStorageKey)(e)}`;
  }
  n.StableID = {
    cookiesEnabled: false,
    randomID: Math.random().toString(36),
    get: e => {
      let t;
      if (c[e]) {
        return null;
      }
      if (l[e] != null) {
        return l[e];
      }
      let n = null;
      if ((n = function (e) {
        if (!u[e] || (0, o._getDocumentSafe)() == null) {
          return null;
        }
        for (let t of document.cookie.split(";")) {
          let [n, r] = t.trim().split("=");
          if (n === p(e)) {
            return decodeURIComponent(r);
          }
        }
        return null;
      }(e)) != null) {
        l[e] = n;
        h(n, e);
      } else {
        if ((t = d(e), n = (0, s._getObjectFromStorage)(t)) == null) {
          n = (0, a.getUUID)();
        }
        h(n, e);
        f(n, e);
        l[e] = n;
      }
      return n;
    },
    setOverride: (e, t) => {
      l[t] = e;
      h(e, t);
      f(e, t);
    },
    _setCookiesEnabled: (e, t) => {
      u[e] = t;
    },
    _setDisabled: (e, t) => {
      c[e] = t;
    }
  };
  n.getCookieName = p;
}, 439859, (e, t, n) => {
  "use strict";

  var r = e.e && e.e.__awaiter || function (e, t, n, r) {
    return new (n ||= Promise)(function (i, o) {
      function s(e) {
        try {
          l(r.next(e));
        } catch (e) {
          o(e);
        }
      }
      function a(e) {
        try {
          l(r.throw(e));
        } catch (e) {
          o(e);
        }
      }
      function l(e) {
        var t;
        if (e.done) {
          i(e.value);
        } else {
          ((t = e.value) instanceof n ? t : new n(function (e) {
            e(t);
          })).then(s, a);
        }
      }
      l((r = r.apply(e, t || [])).next());
    });
  };
  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n.StatsigClientBase = undefined;
  e.r(670921);
  let i = e.r(670921);
  let o = e.r(665367);
  let s = e.r(335243);
  let a = e.r(723620);
  let l = e.r(572953);
  let u = e.r(395302);
  let c = e.r(219446);
  let d = e.r(931353);
  let h = e.r(560413);
  let f = e.r(878948);
  n.StatsigClientBase = class {
    constructor(e, t, n, r) {
      var h;
      var p;
      var g;
      this.loadingStatus = "Uninitialized";
      this._initializePromise = null;
      this._listeners = {};
      let v = this.$emt.bind(this);
      if ((r == null ? undefined : r.logLevel) != null) {
        a.Log.level = r.logLevel;
      }
      if (r == null ? undefined : r.disableStorage) {
        f.Storage._setDisabled(true);
      }
      if (r == null ? undefined : r.initialSessionID) {
        c.StatsigSession.overrideInitialSessionID(r.initialSessionID, e);
      }
      if (r == null ? undefined : r.storageProvider) {
        f.Storage._setProvider(r.storageProvider);
      }
      if (r == null ? undefined : r.enableCookies) {
        d.StableID._setCookiesEnabled(e, r.enableCookies);
      }
      if (r == null ? undefined : r.disableStableID) {
        d.StableID._setDisabled(e, true);
      }
      this._sdkKey = e;
      this._options = r ?? {};
      this._memoCache = {};
      this.overrideAdapter = (r == null ? undefined : r.overrideAdapter) ?? null;
      this._errorBoundary = new o.ErrorBoundary(e, r, v);
      this._logger = new s.EventLogger(e, v, n, r, this._errorBoundary);
      this._errorBoundary.wrap(this);
      this._errorBoundary.wrap(t);
      this._errorBoundary.wrap(this._logger);
      n.setErrorBoundary(this._errorBoundary);
      this.dataAdapter = t;
      this.dataAdapter.attach(e, r, n);
      this.storageProvider = f.Storage;
      if ((g = (p = (h = this.overrideAdapter) == null ? undefined : h.loadFromStorage) == null ? undefined : p.call(h)) != null) {
        g.catch(e => this._errorBoundary.logError("OA::loadFromStorage", e));
      }
      this._primeReadyRipcord();
      (function (e, t) {
        if ((0, u._isServerEnv)()) {
          return;
        }
        let r = (0, i._getStatsigGlobal)();
        let o = r.instances ?? {};
        if (o[e] != null) {
          a.Log.warn("Creating multiple Statsig clients with the same SDK key can lead to unexpected behavior. Multi-instance support requires different SDK keys.");
        }
        o[e] = t;
        r.firstInstance ||= t;
        r.instances = o;
        __STATSIG__ = r;
      })(e, this);
    }
    updateRuntimeOptions(e) {
      if (e.loggingEnabled) {
        this._options.loggingEnabled = e.loggingEnabled;
        this._logger.setLoggingEnabled(e.loggingEnabled);
      } else if (e.disableLogging != null) {
        this._options.disableLogging = e.disableLogging;
        this._logger.setLoggingEnabled(e.disableLogging ? "disabled" : "browser-only");
      }
      if (e.disableStorage != null) {
        this._options.disableStorage = e.disableStorage;
        f.Storage._setDisabled(e.disableStorage);
      }
      if (e.enableCookies != null) {
        this._options.enableCookies = e.enableCookies;
        d.StableID._setCookiesEnabled(this._sdkKey, e.enableCookies);
      }
      if (e.logEventCompressionMode) {
        this._logger.setLogEventCompressionMode(e.logEventCompressionMode);
      } else if (e.disableCompression) {
        this._logger.setLogEventCompressionMode(h.LogEventCompressionMode.Disabled);
      }
    }
    flush() {
      return this._logger.flush();
    }
    shutdown() {
      return r(this, undefined, undefined, function* () {
        this.$emt({
          name: "pre_shutdown"
        });
        this._setStatus("Uninitialized", null);
        this._initializePromise = null;
        yield this._logger.stop();
      });
    }
    on(e, t) {
      this._listeners[e] ||= [];
      this._listeners[e].push(t);
    }
    off(e, t) {
      if (this._listeners[e]) {
        let n = this._listeners[e].indexOf(t);
        if (n !== -1) {
          this._listeners[e].splice(n, 1);
        }
      }
    }
    $on(e, t) {
      t.__isInternal = true;
      this.on(e, t);
    }
    $emt(e) {
      var t;
      let n = t => {
        try {
          t(e);
        } catch (n) {
          if (t.__isInternal === true) {
            this._errorBoundary.logError(`__emit:${e.name}`, n);
            return;
          }
          a.Log.error("An error occurred in a StatsigClientEvent listener. This is not an issue with Statsig.", e);
        }
      };
      if (this._listeners[e.name]) {
        this._listeners[e.name].forEach(e => n(e));
      }
      if ((t = this._listeners["*"]) != null) {
        t.forEach(n);
      }
    }
    _setStatus(e, t) {
      this.loadingStatus = e;
      this._memoCache = {};
      this.$emt({
        name: "values_updated",
        status: e,
        values: t
      });
    }
    _enqueueExposure(e, t, n) {
      if ((n == null ? undefined : n.disableExposureLog) === true) {
        this._logger.incrementNonExposureCount(e);
      } else {
        this._logger.enqueue(t);
      }
    }
    _memoize(e, t) {
      return (n, r) => {
        if (this._options.disableEvaluationMemoization) {
          return t(n, r);
        }
        let i = (0, l.createMemoKey)(e, n, r);
        if (i) {
          if (!(i in this._memoCache)) {
            if (Object.keys(this._memoCache).length >= 3000) {
              this._memoCache = {};
            }
            this._memoCache[i] = t(n, r);
          }
          return this._memoCache[i];
        } else {
          return t(n, r);
        }
      };
    }
  };
}, 426343, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n.ErrorTag = undefined;
  n.ErrorTag = {
    NetworkError: "NetworkError"
  };
}, 138625, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n.DataAdapterCachePrefix = undefined;
  n.DataAdapterCachePrefix = "statsig.cached";
}, 910198, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n._createLayerParameterExposure = n._createConfigExposure = n._mapExposures = n._createGateExposure = n._isExposureEvent = undefined;
  let r = "statsig::config_exposure";
  let i = "statsig::gate_exposure";
  let o = "statsig::layer_exposure";
  let s = (e, t, n, r, i) => {
    if (n.bootstrapMetadata) {
      r.bootstrapMetadata = n.bootstrapMetadata;
    }
    return {
      eventName: e,
      user: t,
      value: null,
      metadata: l(n, r),
      secondaryExposures: i,
      time: Date.now()
    };
  };
  function a(e, t) {
    return e.map(e => typeof e == "string" ? (t ?? {})[e] : e).filter(e => e != null);
  }
  n._isExposureEvent = ({
    eventName: e
  }) => e === i || e === r || e === o;
  n._createGateExposure = (e, t, n) => {
    var r;
    var o;
    let u = {
      gate: t.name,
      gateValue: String(t.value),
      ruleID: t.ruleID
    };
    if (((r = t.__evaluation) == null ? undefined : r.version) != null) {
      u.configVersion = t.__evaluation.version;
    }
    return s(i, e, t.details, u, a(((o = t.__evaluation) == null ? undefined : o.secondary_exposures) ?? [], n));
  };
  n._mapExposures = a;
  n._createConfigExposure = (e, t, n) => {
    var i;
    var o;
    var l;
    let c = {
      config: t.name,
      ruleID: t.ruleID
    };
    if (((i = t.__evaluation) == null ? undefined : i.version) != null) {
      c.configVersion = t.__evaluation.version;
    }
    if (((o = t.__evaluation) == null ? undefined : o.passed) != null) {
      c.rulePassed = String(t.__evaluation.passed);
    }
    return s(r, e, t.details, c, a(((l = t.__evaluation) == null ? undefined : l.secondary_exposures) ?? [], n));
  };
  n._createLayerParameterExposure = (e, t, n, r) => {
    var i;
    var d;
    var f;
    let p = t.__evaluation;
    let g = ((i = p == null ? undefined : p.explicit_parameters) == null ? undefined : i.includes(n)) === true;
    let v = "";
    let _ = (p == null ? undefined : p.undelegated_secondary_exposures) ?? [];
    if (g) {
      v = p.allocated_experiment_name ?? "";
      _ = p.secondary_exposures ?? [];
    }
    let m = (d = t.__evaluation) == null ? undefined : d.parameter_rule_ids;
    let y = {
      config: t.name,
      parameterName: n,
      ruleID: (m == null ? undefined : m[n]) ?? t.ruleID,
      allocatedExperiment: v,
      isExplicitParameter: String(g)
    };
    if (((f = t.__evaluation) == null ? undefined : f.version) != null) {
      y.configVersion = t.__evaluation.version;
    }
    return s(o, e, t.details, y, a(_, r));
  };
  let l = (e, t) => {
    t.reason = e.reason;
    if (e.lcut) {
      t.lcut = String(e.lcut);
    }
    if (e.receivedAt) {
      t.receivedAt = String(e.receivedAt);
    }
    return t;
  };
}, 522845, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n.StatsigMetadataProvider = n.SDK_VERSION = undefined;
  n.SDK_VERSION = "3.33.1";
  let r = {
    sdkVersion: n.SDK_VERSION,
    sdkType: "js-mono"
  };
  n.StatsigMetadataProvider = {
    get: () => r,
    add: e => {
      r = Object.assign(Object.assign({}, r), e);
    }
  };
}, 560413, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n.LoggingEnabledOption = n.LogEventCompressionMode = undefined;
  n.LogEventCompressionMode = {
    Disabled: "d",
    Enabled: "e",
    Forced: "f"
  };
  n.LoggingEnabledOption = {
    disabled: "disabled",
    browserOnly: "browser-only",
    always: "always"
  };
}, 247143, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
}, 450592, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n._makeTypedGet = n._mergeOverride = n._makeLayer = n._makeExperiment = n._makeDynamicConfig = n._makeFeatureGate = undefined;
  let r = e.r(723620);
  let i = e.r(979875);
  function o(e, t, n, r) {
    return {
      name: e,
      details: t,
      ruleID: (n == null ? undefined : n.rule_id) ?? "",
      __evaluation: n,
      value: r
    };
  }
  function s(e, t, n) {
    let s = (n == null ? undefined : n.value) ?? {};
    return Object.assign(Object.assign({}, o(e, t, n, s)), {
      idType: (n == null ? undefined : n.id_type) ?? null,
      get: a(e, n == null ? undefined : n.value)
    });
  }
  function a(e, t, n) {
    return (o, s) => {
      let l = (t == null ? undefined : t[o]) ?? null;
      if (l == null) {
        return s ?? null;
      } else if (s == null || (0, i._isTypeMatch)(l, s)) {
        if (n != null) {
          n(o);
        }
        return l;
      } else {
        r.Log.warn(`Parameter type mismatch. '${e}.${o}' was found to be type '${typeof l}' but fallback/return type is '${typeof s}'. See https://docs.statsig.com/client/javascript-sdk/#typed-getters`);
        return s ?? null;
      }
    };
  }
  n._makeFeatureGate = function (e, t, n) {
    return Object.assign(Object.assign({}, o(e, t, n, (n == null ? undefined : n.value) === true)), {
      idType: (n == null ? undefined : n.id_type) ?? null
    });
  };
  n._makeDynamicConfig = s;
  n._makeExperiment = function (e, t, n) {
    return Object.assign(Object.assign({}, s(e, t, n)), {
      groupName: (n == null ? undefined : n.group_name) ?? null
    });
  };
  n._makeLayer = function (e, t, n, r) {
    return Object.assign(Object.assign({}, o(e, t, n, undefined)), {
      get: a(e, n == null ? undefined : n.value, r),
      groupName: (n == null ? undefined : n.group_name) ?? null,
      __value: (n == null ? undefined : n.value) ?? {}
    });
  };
  n._mergeOverride = function (e, t, n, r) {
    return Object.assign(Object.assign(Object.assign({}, e), t), {
      get: a(e.name, n, r)
    });
  };
  n._makeTypedGet = a;
}, 810415, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
}, 752071, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n.UPDATE_DETAIL_ERROR_MESSAGES = n.createUpdateDetails = undefined;
  n.createUpdateDetails = (e, t, n, r, i, o) => ({
    duration: n,
    source: t,
    success: e,
    error: r,
    sourceUrl: i,
    warnings: o
  });
  n.UPDATE_DETAIL_ERROR_MESSAGES = {
    NO_NETWORK_DATA: "No data was returned from the network. This may be due to a network timeout if a timeout value was specified in the options or ad blocker error."
  };
}, 363894, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n._getUnitIDFromUser = n._getFullUserHash = n._normalizeUser = undefined;
  let r = e.r(682818);
  let i = e.r(723620);
  let o = e.r(395302);
  n._normalizeUser = function (e, t, n) {
    let r = (0, o._cloneObject)("StatsigUser", e);
    if (r == null) {
      i.Log.error("Failed to clone user");
      return {
        statsigEnvironment: undefined
      };
    } else {
      if (t != null && t.environment != null) {
        r.statsigEnvironment = t.environment;
      } else if (n != null) {
        r.statsigEnvironment = {
          tier: n
        };
      }
      return r;
    }
  };
  n._getFullUserHash = function (e) {
    if (e) {
      return (0, r._DJB2Object)(e);
    } else {
      return null;
    }
  };
  n._getUnitIDFromUser = function (e, t) {
    var n;
    var i;
    if (typeof t != "string") {
      return e.userID;
    }
    let o = t.toLowerCase();
    if (o !== "userid") {
      return ((n = e.customIDs) == null ? undefined : n[t]) ?? ((i = e.customIDs) == null ? undefined : i[o]);
    } else {
      return e.userID;
    }
  };
}, 878948, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n._setObjectInStorage = n._getObjectFromStorage = n.Storage = undefined;
  let r = e.r(723620);
  let i = e.r(395302);
  let o = {};
  let s = {
    isReady: () => true,
    isReadyResolver: () => null,
    getProviderName: () => "InMemory",
    getItem: e => o[e] ? o[e] : null,
    setItem: (e, t) => {
      o[e] = t;
    },
    removeItem: e => {
      delete o[e];
    },
    getAllKeys: () => Object.keys(o)
  };
  let a = null;
  try {
    let e = (0, i._getWindowSafe)();
    if (e && e.localStorage && typeof e.localStorage.getItem == "function") {
      a = {
        isReady: () => true,
        isReadyResolver: () => null,
        getProviderName: () => "LocalStorage",
        getItem: t => e.localStorage.getItem(t),
        setItem: (t, n) => e.localStorage.setItem(t, n),
        removeItem: t => e.localStorage.removeItem(t),
        getAllKeys: () => Object.keys(e.localStorage)
      };
    }
  } catch (e) {
    r.Log.warn("Failed to setup localStorageProvider.");
  }
  let l = a ?? s;
  let u = l;
  function c(e) {
    try {
      return e();
    } catch (e) {
      if (e instanceof Error && e.name === "SecurityError") {
        n.Storage._setProvider(s);
        return null;
      }
      throw e;
    }
  }
  n.Storage = {
    isReady: () => u.isReady(),
    isReadyResolver: () => u.isReadyResolver(),
    getProviderName: () => u.getProviderName(),
    getItem: e => c(() => u.getItem(e)),
    setItem: (e, t) => c(() => u.setItem(e, t)),
    removeItem: e => u.removeItem(e),
    getAllKeys: () => u.getAllKeys(),
    _setProvider: e => {
      l = e;
      u = e;
    },
    _setDisabled: e => {
      u = e ? s : l;
    }
  };
  n._getObjectFromStorage = function (e) {
    let t = n.Storage.getItem(e);
    try {
      return JSON.parse(t ?? "null");
    } catch (t) {
      r.Log.error(`Failed to parse value for key "${e}"`);
      return null;
    }
  };
  n._setObjectInStorage = function (e, t) {
    n.Storage.setItem(e, JSON.stringify(t));
  };
}, 753172, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n._typedJsonParse = undefined;
  let r = e.r(723620);
  n._typedJsonParse = function (e, t, n) {
    try {
      let n = JSON.parse(e);
      if (n && typeof n == "object" && t in n) {
        return n;
      }
    } catch (e) {}
    r.Log.error(`Failed to parse ${n}`);
    return null;
  };
}, 979875, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n._isTypeMatch = n._typeOf = undefined;
  n._typeOf = function (e) {
    if (Array.isArray(e)) {
      return "array";
    } else {
      return typeof e;
    }
  };
  n._isTypeMatch = function (e, t) {
    let n = e => Array.isArray(e) ? "array" : e === null ? "null" : typeof e;
    return n(e) === n(t);
  };
}, 599869, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n.getUUID = undefined;
  n.getUUID = function () {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID == "function") {
      return crypto.randomUUID();
    }
    let e = new Date().getTime();
    let t = typeof performance !== "undefined" && performance.now && performance.now() * 1000 || 0;
    let n = "89ab"[Math.floor(Math.random() * 4)];
    return `xxxxxxxx-xxxx-4xxx-${n}xxx-xxxxxxxxxxxx`.replace(/[xy]/g, n => {
      let r = Math.random() * 16;
      if (e > 0) {
        r = (e + r) % 16 | 0;
        e = Math.floor(e / 16);
      } else {
        r = (t + r) % 16 | 0;
        t = Math.floor(t / 16);
      }
      return (n === "x" ? r : r & 7 | 8).toString(16);
    });
  };
}, 893194, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n.UrlConfiguration = undefined;
  let r = e.r(682818);
  let i = e.r(579992);
  let o = {
    [i.Endpoint._initialize]: "i",
    [i.Endpoint._rgstr]: "e",
    [i.Endpoint._download_config_specs]: "d"
  };
  n.UrlConfiguration = class {
    constructor(e, t, n, r) {
      this.customUrl = null;
      this.fallbackUrls = null;
      this.endpoint = e;
      this.endpointDnsKey = o[e];
      if (t) {
        this.customUrl = t;
      }
      if (!t && n) {
        this.customUrl = n.endsWith("/") ? `${n}${e}` : `${n}/${e}`;
      }
      if (r) {
        this.fallbackUrls = r;
      }
      let s = i.NetworkDefault[e];
      this.defaultUrl = `${s}/${e}`;
    }
    getUrl() {
      return this.customUrl ?? this.defaultUrl;
    }
    getChecksum() {
      let t = (this.fallbackUrls ?? []).sort().join(",");
      return (0, r._DJB2)(this.customUrl + t);
    }
  };
}, 785980, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n._notifyVisibilityChanged = n._subscribeToVisiblityChanged = n._isUnloading = n._isCurrentlyVisible = undefined;
  let r = e.r(395302);
  let i = "foreground";
  let o = "background";
  let s = [];
  let a = i;
  let l = false;
  n._isCurrentlyVisible = () => a === i;
  n._isUnloading = () => l;
  n._subscribeToVisiblityChanged = e => {
    s.unshift(e);
  };
  n._notifyVisibilityChanged = e => {
    if (e !== a) {
      a = e;
      s.forEach(t => t(e));
    }
  };
  (0, r._addWindowEventListenerSafe)("focus", () => {
    l = false;
    (0, n._notifyVisibilityChanged)(i);
  });
  (0, r._addWindowEventListenerSafe)("blur", () => (0, n._notifyVisibilityChanged)(o));
  (0, r._addDocumentEventListenerSafe)("visibilitychange", () => {
    (0, n._notifyVisibilityChanged)(document.visibilityState === "visible" ? i : o);
  });
  (0, r._addWindowEventListenerSafe)((0, r._getUnloadEvent)(), () => {
    l = true;
    (0, n._notifyVisibilityChanged)(o);
  });
}, 328493, (e, t, n) => {
  "use strict";

  var r = e.e && e.e.__createBinding || (Object.create ? function (e, t, n, r = n) {
    var i = Object.getOwnPropertyDescriptor(t, n);
    if (!i || ("get" in i ? !t.__esModule : i.writable || i.configurable)) {
      i = {
        enumerable: true,
        get: function () {
          return t[n];
        }
      };
    }
    Object.defineProperty(e, r, i);
  } : function (e, t, n, r = n) {
    e[r] = t[n];
  });
  var i = e.e && e.e.__exportStar || function (e, t) {
    for (var n in e) {
      if (n !== "default" && !Object.prototype.hasOwnProperty.call(t, n)) {
        r(t, e, n);
      }
    }
  };
  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n.Storage = n.Log = n.EventLogger = n.Diagnostics = undefined;
  e.r(670921);
  let o = e.r(670921);
  let s = e.r(47895);
  Object.defineProperty(n, "Diagnostics", {
    enumerable: true,
    get: function () {
      return s.Diagnostics;
    }
  });
  let a = e.r(335243);
  Object.defineProperty(n, "EventLogger", {
    enumerable: true,
    get: function () {
      return a.EventLogger;
    }
  });
  let l = e.r(723620);
  Object.defineProperty(n, "Log", {
    enumerable: true,
    get: function () {
      return l.Log;
    }
  });
  let u = e.r(522845);
  let c = e.r(878948);
  Object.defineProperty(n, "Storage", {
    enumerable: true,
    get: function () {
      return c.Storage;
    }
  });
  i(e.r(670921), n);
  i(e.r(349047), n);
  i(e.r(150976), n);
  i(e.r(242640), n);
  i(e.r(47895), n);
  i(e.r(428671), n);
  i(e.r(665367), n);
  i(e.r(536134), n);
  i(e.r(39663), n);
  i(e.r(682818), n);
  i(e.r(632805), n);
  i(e.r(723620), n);
  i(e.r(572953), n);
  i(e.r(579992), n);
  i(e.r(544476), n);
  i(e.r(654075), n);
  i(e.r(573786), n);
  i(e.r(395302), n);
  i(e.r(193949), n);
  i(e.r(219446), n);
  i(e.r(276678), n);
  i(e.r(931353), n);
  i(e.r(439859), n);
  i(e.r(426343), n);
  i(e.r(138625), n);
  i(e.r(910198), n);
  i(e.r(522845), n);
  i(e.r(560413), n);
  i(e.r(247143), n);
  i(e.r(450592), n);
  i(e.r(810415), n);
  i(e.r(363894), n);
  i(e.r(878948), n);
  i(e.r(753172), n);
  i(e.r(979875), n);
  i(e.r(893194), n);
  i(e.r(599869), n);
  i(e.r(785980), n);
  i(e.r(752071), n);
  i(e.r(214312), n);
  Object.assign((0, o._getStatsigGlobal)(), {
    Log: l.Log,
    SDK_VERSION: u.SDK_VERSION
  });
}, 513909, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n._resolveDeltasResponse = undefined;
  let r = e.r(328493);
  function i(e, t) {
    if (e != null) {
      e.forEach(e => {
        delete t[e];
      });
    }
  }
  n._resolveDeltasResponse = function (e, t) {
    var n;
    var o;
    var s;
    let a = (0, r._typedJsonParse)(t, "checksum", "DeltasEvaluationResponse");
    if (!a) {
      return {
        hadBadDeltaChecksum: true
      };
    }
    i((n = e, o = a, s = Object.assign(Object.assign(Object.assign({}, n), o), {
      feature_gates: Object.assign(Object.assign({}, n.feature_gates), o.feature_gates),
      layer_configs: Object.assign(Object.assign({}, n.layer_configs), o.layer_configs),
      dynamic_configs: Object.assign(Object.assign({}, n.dynamic_configs), o.dynamic_configs)
    })).deleted_gates, s.feature_gates);
    delete s.deleted_gates;
    i(s.deleted_configs, s.dynamic_configs);
    delete s.deleted_configs;
    i(s.deleted_layers, s.layer_configs);
    delete s.deleted_layers;
    let l = s;
    let u = (0, r._DJB2Object)({
      feature_gates: l.feature_gates,
      dynamic_configs: l.dynamic_configs,
      layer_configs: l.layer_configs
    }, 2);
    if (u !== a.checksumV2) {
      return {
        hadBadDeltaChecksum: true,
        badChecksum: u,
        badMergedConfigs: l,
        badFullResponse: a.deltas_full_response
      };
    } else {
      return JSON.stringify(l);
    }
  };
}, 34641, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
  let r = e.r(328493);
  let i = e.r(842943);
  let o = e.r(598703);
  n.default = class {
    constructor(e, t) {
      this._sdkKey = e;
      this._options = t;
      this._valuesForExternalUse = null;
      this._values = null;
      this._source = "Uninitialized";
      this._lcut = 0;
      this._receivedAt = 0;
      this._bootstrapMetadata = null;
      this._warnings = new Set();
    }
    reset() {
      this._values = null;
      this._valuesForExternalUse = null;
      this._source = "Loading";
      this._lcut = 0;
      this._receivedAt = 0;
      this._bootstrapMetadata = null;
      this._warnings.clear();
    }
    finalize() {
      if (!this._values) {
        this._source = "NoValues";
      }
    }
    getValues() {
      return this._valuesForExternalUse;
    }
    setValues(e, t) {
      if (!e) {
        return false;
      }
      let a = (0, r._typedJsonParse)(e.data, "has_updates", "EvaluationResponse");
      return a != null && (this._source = e.source, (a == null ? undefined : a.has_updates) !== true || (a.time ?? 0) < this._lcut || (this._valuesForExternalUse = (0, r._typedJsonParse)(e.data, "has_updates", "EvaluationResponse"), this._lcut = a.time, this._receivedAt = e.receivedAt, a.response_format === "init-v2" ? this._values = new o.V2InitializeContainer(a) : this._values = new i.V1InitializeContainer(a), this._bootstrapMetadata = this._extractBootstrapMetadata(e.source, a), e.source && a.user && this._setWarningState(t, a), r.SDKFlags.setFlags(this._sdkKey, a.sdk_flags ?? {}), true));
    }
    getWarnings() {
      if (this._warnings.size !== 0) {
        return Array.from(this._warnings);
      }
    }
    getGate(e) {
      let t = this._values ? this._values.getGate(e) : null;
      return this._getDetailedStoreResult(t);
    }
    getConfig(e) {
      let t = this._values ? this._values.getConfig(e) : null;
      return this._getDetailedStoreResult(t);
    }
    getConfigList() {
      if (this._values) {
        return this._values.getConfigList();
      } else {
        return [];
      }
    }
    getLayer(e) {
      let t = this._values ? this._values.getLayer(e) : null;
      return this._getDetailedStoreResult(t);
    }
    getParamStore(e) {
      let t = this._values ? this._values.getParamStore(e) : null;
      return this._getDetailedStoreResult(t);
    }
    getSource() {
      return this._source;
    }
    getExposureMapping() {
      var e;
      if ((e = this._values) == null) {
        return undefined;
      } else {
        return e.getExposureMapping();
      }
    }
    _extractBootstrapMetadata(e, t) {
      if (e !== "Bootstrap") {
        return null;
      }
      let n = {};
      if (t.user) {
        n.user = t.user;
      }
      if (t.sdkInfo) {
        n.generatorSDKInfo = t.sdkInfo;
      }
      n.lcut = t.time;
      return n;
    }
    _getDetailedStoreResult(e) {
      return {
        result: e,
        details: this._getDetails(e == null)
      };
    }
    _setWarningState(e, t) {
      var n;
      var i;
      var o;
      let s = r.StableID.get(this._sdkKey);
      if (((n = e.customIDs) == null ? undefined : n.stableID) !== s && (((i = e.customIDs) == null ? undefined : i.stableID) || s)) {
        this._warnings.add("StableIDMismatch");
        return;
      }
      if ("user" in t) {
        let n = t.user;
        let i = Object.assign(Object.assign({}, e), {
          analyticsOnlyMetadata: undefined,
          privateAttributes: undefined
        });
        if ((o = this._options) == null ? undefined : o.disableStableID) {
          i = Object.assign(Object.assign({}, i), {
            customIDs: Object.assign(Object.assign({}, i.customIDs), {
              stableID: undefined
            })
          });
          n = Object.assign(Object.assign({}, n), {
            customIDs: Object.assign(Object.assign({}, n.customIDs), {
              stableID: undefined
            })
          });
        }
        if ((0, r._getFullUserHash)(i) !== (0, r._getFullUserHash)(n)) {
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
      let e = {
        reason: this._source,
        lcut: this._lcut,
        receivedAt: this._receivedAt
      };
      if (this._warnings.size > 0) {
        e.warnings = Array.from(this._warnings);
      }
      return e;
    }
    _getDetails(e) {
      var n;
      let r = this.getCurrentSourceDetails();
      let i = r.reason;
      let o = r.warnings ?? [];
      if (this._source === "Bootstrap" && o.length > 0) {
        i += o[0];
      }
      if (i !== "Uninitialized" && i !== "NoValues") {
        i = `${i}:${e ? "Unrecognized" : "Recognized"}`;
      }
      let s = this._source === "Bootstrap" && (n = this._bootstrapMetadata) != null ? n : undefined;
      if (s) {
        r.bootstrapMetadata = s;
      }
      return Object.assign(Object.assign({}, r), {
        reason: i
      });
    }
  };
}, 494359, (e, t, n) => {
  "use strict";

  var r = e.e && e.e.__awaiter || function (e, t, n, r) {
    return new (n ||= Promise)(function (i, o) {
      function s(e) {
        try {
          l(r.next(e));
        } catch (e) {
          o(e);
        }
      }
      function a(e) {
        try {
          l(r.throw(e));
        } catch (e) {
          o(e);
        }
      }
      function l(e) {
        var t;
        if (e.done) {
          i(e.value);
        } else {
          ((t = e.value) instanceof n ? t : new n(function (e) {
            e(t);
          })).then(s, a);
        }
      }
      l((r = r.apply(e, t || [])).next());
    });
  };
  Object.defineProperty(n, "__esModule", {
    value: true
  });
  let i = e.r(328493);
  let o = e.r(513909);
  class s extends i.NetworkCore {
    constructor(e, t) {
      super(e, t);
      let n = e == null ? undefined : e.networkConfig;
      this._option = e;
      this._initializeUrlConfig = new i.UrlConfiguration(i.Endpoint._initialize, n == null ? undefined : n.initializeUrl, n == null ? undefined : n.api, n == null ? undefined : n.initializeFallbackUrls);
    }
    fetchEvaluations(e, t, n, o, s) {
      return r(this, undefined, undefined, function* () {
        var r;
        var a;
        var u;
        var c;
        let h = t ? (0, i._typedJsonParse)(t, "has_updates", "InitializeResponse") : null;
        let f = {
          user: o,
          hash: ((a = (r = this._option) == null ? undefined : r.networkConfig) == null ? undefined : a.initializeHashAlgorithm) ?? "djb2",
          deltasResponseRequested: false,
          full_checksum: null
        };
        if (h == null ? undefined : h.has_updates) {
          let e = (h == null ? undefined : h.hash_used) !== (((c = (u = this._option) == null ? undefined : u.networkConfig) == null ? undefined : c.initializeHashAlgorithm) ?? "djb2");
          f = Object.assign(Object.assign({}, f), {
            sinceTime: s && !e ? h.time : 0,
            previousDerivedFields: "derived_fields" in h && s ? h.derived_fields : {},
            deltasResponseRequested: true,
            full_checksum: h.full_checksum,
            partialUserMatchSinceTime: e ? 0 : h.time
          });
        }
        return this._fetchEvaluations(e, h, f, n);
      });
    }
    _fetchEvaluations(e, t, n, i) {
      return r(this, undefined, undefined, function* () {
        var s;
        let a = yield this.post({
          sdkKey: e,
          urlConfig: this._initializeUrlConfig,
          data: n,
          retries: 2,
          isStatsigEncodable: true,
          priority: i
        });
        if ((a == null ? undefined : a.code) === 204) {
          return "{\"has_updates\": false}";
        }
        if ((a == null ? undefined : a.code) !== 200) {
          return (a == null ? undefined : a.body) ?? null;
        }
        if ((t == null ? undefined : t.has_updates) !== true || ((s = a.body) == null ? undefined : s.includes("\"is_delta\":true")) !== true || n.deltasResponseRequested !== true) {
          return a.body;
        }
        let l = (0, o._resolveDeltasResponse)(t, a.body);
        if (typeof l == "string") {
          return l;
        } else {
          return this._fetchEvaluations(e, t, Object.assign(Object.assign(Object.assign({}, n), l), {
            deltasResponseRequested: false
          }), i);
        }
      });
    }
  }
  n.default = s;
}, 850783, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n._makeParamStoreGetter = undefined;
  let r = e.r(328493);
  let i = {
    disableExposureLog: true
  };
  function o(e) {
    return e == null || e.disableExposureLog === false;
  }
  function s(e, t) {
    return t != null && !(0, r._isTypeMatch)(e, t);
  }
  n._makeParamStoreGetter = function (e, t, n) {
    return (a, l) => {
      if (t == null) {
        return l;
      }
      let u = t[a];
      if (u == null || l != null && (0, r._typeOf)(l) !== u.param_type) {
        return l;
      }
      switch (u.ref_type) {
        case "static":
          return u.value;
        case "gate":
          if (e.getFeatureGate(u.gate_name, o(n) ? undefined : i).value) {
            return u.pass_value;
          } else {
            return u.fail_value;
          }
        case "dynamic_config":
          let c;
          if (s(c = e.getDynamicConfig(u.config_name, o(n) ? undefined : i).get(u.param_name), l)) {
            return l;
          } else {
            return c;
          }
        case "experiment":
          let d;
          if (s(d = e.getExperiment(u.experiment_name, o(n) ? undefined : i).get(u.param_name), l)) {
            return l;
          } else {
            return d;
          }
        case "layer":
          let h;
          if (s(h = e.getLayer(u.layer_name, o(n) ? undefined : i).get(u.param_name), l)) {
            return l;
          } else {
            return h;
          }
        default:
          return l;
      }
    };
  };
}, 985918, (e, t, n) => {
  "use strict";

  var r = e.e && e.e.__awaiter || function (e, t, n, r) {
    return new (n ||= Promise)(function (i, o) {
      function s(e) {
        try {
          l(r.next(e));
        } catch (e) {
          o(e);
        }
      }
      function a(e) {
        try {
          l(r.throw(e));
        } catch (e) {
          o(e);
        }
      }
      function l(e) {
        var t;
        if (e.done) {
          i(e.value);
        } else {
          ((t = e.value) instanceof n ? t : new n(function (e) {
            e(t);
          })).then(s, a);
        }
      }
      l((r = r.apply(e, t || [])).next());
    });
  };
  Object.defineProperty(n, "__esModule", {
    value: true
  });
  let i = e.r(328493);
  let o = e.r(34641);
  let s = e.r(494359);
  let a = e.r(850783);
  let l = e.r(823188);
  class u extends i.StatsigClientBase {
    static instance(e) {
      let t = (0, i._getStatsigGlobal)().instance(e);
      if (t instanceof u) {
        return t;
      } else {
        i.Log.warn((0, i._isServerEnv)() ? "StatsigClient.instance is not supported in server environments" : "Unable to find StatsigClient instance");
        return new u(e ?? "", {});
      }
    }
    constructor(e, t, n = null) {
      i.SDKType._setClientType(e, "javascript-client");
      let u = new s.default(n, e => {
        this.$emt(e);
      });
      super(e, (n == null ? undefined : n.dataAdapter) ?? new l.StatsigEvaluationsDataAdapter(), u, n);
      this._possibleFirstTouchMetadata = {};
      this.getFeatureGate = this._memoize(i.MemoPrefix._gate, this._getFeatureGateImpl.bind(this));
      this.getDynamicConfig = this._memoize(i.MemoPrefix._dynamicConfig, this._getDynamicConfigImpl.bind(this));
      this.getExperiment = this._memoize(i.MemoPrefix._experiment, this._getExperimentImpl.bind(this));
      this.getConfigList = this._memoize(i.MemoPrefix._configList, this._getConfigListImpl.bind(this));
      this.getLayer = this._memoize(i.MemoPrefix._layer, this._getLayerImpl.bind(this));
      this.getParameterStore = this._memoize(i.MemoPrefix._paramStore, this._getParameterStoreImpl.bind(this));
      this._store = new o.default(e, n ?? null);
      this._network = u;
      this._user = this._configureUser(t, n);
      this._sdkInstanceID = (0, i.getUUID)();
      this._contextHandle = new i.PrecomputedEvaluationsContextHandle(e, () => this._options, () => this._errorBoundary, () => this._store.getValues(), () => this._user, () => this._sdkInstanceID);
      for (let s of (n == null ? undefined : n.plugins) ?? []) {
        s.bind(this);
      }
    }
    initializeSync(e) {
      if (this.loadingStatus !== "Uninitialized") {
        return (0, i.createUpdateDetails)(true, this._store.getSource(), -1, null, null, ["MultipleInitializations", ...(this._store.getWarnings() ?? [])]);
      } else {
        this._logger.start();
        return this.updateUserSync(this._user, e);
      }
    }
    initializeAsync(e) {
      return r(this, undefined, undefined, function* () {
        this._initializePromise ||= this._initializeAsyncImpl(e);
        return this._initializePromise;
      });
    }
    updateUserSync(e, t) {
      let n = performance.now();
      try {
        return this._updateUserSyncImpl(e, t, n);
      } catch (t) {
        let e = t instanceof Error ? t : Error(String(t));
        return this._createErrorUpdateDetails(e, n);
      }
    }
    _updateUserSyncImpl(e, t, n) {
      let o = [...(this._store.getWarnings() ?? [])];
      this._resetForUser(e);
      let s = this.dataAdapter.getDataSync(this._user);
      if (s == null) {
        o.push("NoCachedValues");
      }
      this._store.setValues(s, this._user);
      this._finalizeUpdate(s);
      let a = t == null ? undefined : t.disableBackgroundCacheRefresh;
      if (a !== true && (a != null || (s == null ? undefined : s.source) !== "Bootstrap")) {
        this._runPostUpdate(s ?? null, this._user);
      }
      return (0, i.createUpdateDetails)(true, this._store.getSource(), performance.now() - n, this._errorBoundary.getLastSeenErrorAndReset(), this._network.getLastUsedInitUrlAndReset(), o);
    }
    updateUserAsync(e, t) {
      return r(this, undefined, undefined, function* () {
        let n = performance.now();
        try {
          return yield this._updateUserAsyncImpl(e, t);
        } catch (t) {
          let e = t instanceof Error ? t : Error(String(t));
          return this._createErrorUpdateDetails(e, n);
        }
      });
    }
    _updateUserAsyncImpl(e, t) {
      return r(this, undefined, undefined, function* () {
        this._resetForUser(e);
        let n = this._user;
        i.Diagnostics._markInitOverallStart(this._sdkKey);
        let r = this.dataAdapter.getDataSync(n);
        this._store.setValues(r, this._user);
        this._setStatus("Loading", r);
        r = yield this.dataAdapter.getDataAsync(r, n, t);
        if (n !== this._user) {
          return (0, i.createUpdateDetails)(false, this._store.getSource(), -1, Error("User changed during update"), this._network.getLastUsedInitUrlAndReset());
        }
        let o = false;
        if (r != null) {
          i.Diagnostics._markInitProcessStart(this._sdkKey);
          o = this._store.setValues(r, this._user);
          i.Diagnostics._markInitProcessEnd(this._sdkKey, {
            success: o
          });
        }
        this._finalizeUpdate(r);
        if (!o) {
          this._errorBoundary.attachErrorIfNoneExists(i.UPDATE_DETAIL_ERROR_MESSAGES.NO_NETWORK_DATA);
          this.$emt({
            name: "initialization_failure"
          });
        }
        i.Diagnostics._markInitOverallEnd(this._sdkKey, o, this._store.getCurrentSourceDetails());
        let s = i.Diagnostics._enqueueDiagnosticsEvent(this._user, this._logger, this._sdkKey, this._options);
        return (0, i.createUpdateDetails)(o, this._store.getSource(), s, this._errorBoundary.getLastSeenErrorAndReset(), this._network.getLastUsedInitUrlAndReset(), this._store.getWarnings());
      });
    }
    getContext() {
      let e = (0, i._cloneObject)("StatsigUser", this._user);
      if (e == null) {
        i.Log.error("Failed to clone user");
        e = {};
      }
      return {
        sdkKey: this._sdkKey,
        options: this._options,
        values: this._store.getValues(),
        user: e,
        errorBoundary: this._errorBoundary,
        session: i.StatsigSession.get(this._sdkKey),
        stableID: i.StableID.get(this._sdkKey),
        sdkInstanceID: this._sdkInstanceID
      };
    }
    getContextHandle() {
      return this._contextHandle;
    }
    checkGate(e, t) {
      return this.getFeatureGate(e, t).value;
    }
    logEvent(e, t, n) {
      let r = typeof e == "string" ? {
        eventName: e,
        value: t,
        metadata: n
      } : e;
      this.$emt({
        name: "log_event_called",
        event: r
      });
      this._logger.enqueue(Object.assign(Object.assign({}, r), {
        user: this._user,
        time: Date.now()
      }));
    }
    updateUserWithAnalyticsOnlyMetadata(e) {
      this._user = this._configureUser(Object.assign(Object.assign({}, this._user), {
        analyticsOnlyMetadata: e
      }), this._options);
    }
    _primeReadyRipcord() {
      this.$on("error", () => {
        if (this.loadingStatus === "Loading") {
          this._finalizeUpdate(null);
        }
      });
    }
    _initializeAsyncImpl(e) {
      return r(this, undefined, undefined, function* () {
        if (!i.Storage.isReady()) {
          yield i.Storage.isReadyResolver();
        }
        this._logger.start();
        return this.updateUserAsync(this._user, e);
      });
    }
    _createErrorUpdateDetails(e, t) {
      return (0, i.createUpdateDetails)(false, this._store.getSource(), performance.now() - t, e, null, [...(this._store.getWarnings() ?? [])]);
    }
    _finalizeUpdate(e) {
      this._store.finalize();
      this._setStatus("Ready", e);
    }
    _runPostUpdate(e, t) {
      this.dataAdapter.getDataAsync(e, t, {
        priority: "low"
      }).catch(e => {
        i.Log.error("An error occurred after update.", e);
      });
    }
    _resetForUser(e) {
      this._logger.reset();
      this._store.reset();
      this._user = this._configureUser(e, this._options);
    }
    _configureUser(e, t) {
      var n;
      var r;
      var o;
      let s = (0, i._normalizeUser)(e, t);
      let a = (n = s.customIDs) == null ? undefined : n.stableID;
      if (a) {
        let e = (o = (r = this.storageProvider).isReadyResolver) == null ? undefined : o.call(r);
        if (e) {
          e.then(() => i.StableID.setOverride(a, this._sdkKey), () => i.StableID.setOverride(a, this._sdkKey));
        } else {
          i.StableID.setOverride(a, this._sdkKey);
        }
      }
      if (Object.keys(this._possibleFirstTouchMetadata).length > 0) {
        s.analyticsOnlyMetadata = Object.assign(Object.assign({}, s.analyticsOnlyMetadata), this._possibleFirstTouchMetadata);
      }
      return s;
    }
    _getFeatureGateImpl(e, t) {
      var n;
      var r;
      let {
        result: o,
        details: s
      } = this._store.getGate(e);
      this._checkUserHasIdForEvaluation(o == null ? undefined : o.id_type, e, "Gate");
      this._checkInitializationStatus(s.reason);
      let a = (0, i._makeFeatureGate)(e, s, o);
      let l = (r = (n = this.overrideAdapter) == null ? undefined : n.getGateOverride) == null ? undefined : r.call(n, a, this._user, t);
      let u = l ?? a;
      this._enqueueExposure(e, (0, i._createGateExposure)(this._user, u, this._store.getExposureMapping()), t);
      this.$emt({
        name: "gate_evaluation",
        gate: u
      });
      return u;
    }
    _getDynamicConfigImpl(e, t) {
      var n;
      var r;
      let {
        result: o,
        details: s
      } = this._store.getConfig(e);
      this._checkUserHasIdForEvaluation(o == null ? undefined : o.id_type, e, "Dynamic config");
      this._checkInitializationStatus(s.reason);
      let a = (0, i._makeDynamicConfig)(e, s, o);
      let l = (r = (n = this.overrideAdapter) == null ? undefined : n.getDynamicConfigOverride) == null ? undefined : r.call(n, a, this._user, t);
      let u = l ?? a;
      this._enqueueExposure(e, (0, i._createConfigExposure)(this._user, u, this._store.getExposureMapping()), t);
      this.$emt({
        name: "dynamic_config_evaluation",
        dynamicConfig: u
      });
      return u;
    }
    _getExperimentImpl(e, t) {
      var n;
      var o;
      var s;
      let {
        result: a,
        details: l
      } = this._store.getConfig(e);
      this._checkUserHasIdForEvaluation(a == null ? undefined : a.id_type, e, "Experiment");
      this._checkInitializationStatus(l.reason);
      let u = (0, i._makeExperiment)(e, l, a);
      if (u.__evaluation != null) {
        u.__evaluation.secondary_exposures = (0, i._mapExposures)(((n = u.__evaluation) == null ? undefined : n.secondary_exposures) ?? [], this._store.getExposureMapping());
      }
      let c = (s = (o = this.overrideAdapter) == null ? undefined : o.getExperimentOverride) == null ? undefined : s.call(o, u, this._user, t);
      let d = c ?? u;
      this._enqueueExposure(e, (0, i._createConfigExposure)(this._user, d, this._store.getExposureMapping()), t);
      this.$emt({
        name: "experiment_evaluation",
        experiment: d
      });
      return d;
    }
    _getConfigListImpl() {
      return this._store.getConfigList();
    }
    _getLayerImpl(e, t) {
      var n;
      var r;
      let {
        result: s,
        details: a
      } = this._store.getLayer(e);
      let l = (0, i._makeLayer)(e, a, s);
      let u = (r = (n = this.overrideAdapter) == null ? undefined : n.getLayerOverride) == null ? undefined : r.call(n, l, this._user, t);
      if (t == null ? undefined : t.disableExposureLog) {
        this._logger.incrementNonExposureCount(e);
      }
      let c = (0, i._mergeOverride)(l, u, (u == null ? undefined : u.__value) ?? l.__value, n => {
        if (t == null || !t.disableExposureLog) {
          this._enqueueExposure(e, (0, i._createLayerParameterExposure)(this._user, c, n, this._store.getExposureMapping()), t);
        }
      });
      this.$emt({
        name: "layer_evaluation",
        layer: c
      });
      return c;
    }
    _getParameterStoreImpl(e, t) {
      var n;
      var r;
      let {
        result: i,
        details: o
      } = this._store.getParamStore(e);
      this._logger.incrementNonExposureCount(e);
      let s = {
        name: e,
        details: o,
        __configuration: i,
        get: (0, a._makeParamStoreGetter)(this, i, t)
      };
      let l = (r = (n = this.overrideAdapter) == null ? undefined : n.getParamStoreOverride) == null ? undefined : r.call(n, s, t);
      if (l != null) {
        s.__configuration = l.config;
        s.details = l.details;
        s.get = (0, a._makeParamStoreGetter)(this, l.config, t);
      }
      return s;
    }
    _checkUserHasIdForEvaluation(e, t, n) {
      if (e) {
        if (!(0, i._getUnitIDFromUser)(this._user, e)) {
          i.Log.warn(`The user does not have the required id_type "${e}" for ${n} "${t}"`);
        }
      }
    }
    _checkInitializationStatus(e) {
      if (e === "Uninitialized" || e.startsWith("Loading")) {
        i.Log.warn(`SDK initialization has not completed. Reason: ${e}`);
      }
    }
  }
  n.default = u;
}, 823188, (e, t, n) => {
  "use strict";

  var r = e.e && e.e.__awaiter || function (e, t, n, r) {
    return new (n ||= Promise)(function (i, o) {
      function s(e) {
        try {
          l(r.next(e));
        } catch (e) {
          o(e);
        }
      }
      function a(e) {
        try {
          l(r.throw(e));
        } catch (e) {
          o(e);
        }
      }
      function l(e) {
        var t;
        if (e.done) {
          i(e.value);
        } else {
          ((t = e.value) instanceof n ? t : new n(function (e) {
            e(t);
          })).then(s, a);
        }
      }
      l((r = r.apply(e, t || [])).next());
    });
  };
  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n.StatsigEvaluationsDataAdapter = undefined;
  let i = e.r(328493);
  let o = e.r(494359);
  class s extends i.DataAdapterCore {
    constructor() {
      super("EvaluationsDataAdapter", "evaluations");
      this._network = null;
      this._options = null;
    }
    attach(e, t, n) {
      super.attach(e, t, n);
      if (n !== null && n instanceof o.default) {
        this._network = n;
      } else {
        this._network = new o.default(t ?? {});
      }
    }
    getDataAsync(e, t, n) {
      return this._getDataAsyncImpl(e, (0, i._normalizeUser)(t, this._options), n);
    }
    prefetchData(e, t) {
      return this._prefetchDataImpl(e, t);
    }
    setData(e) {
      let t = (0, i._typedJsonParse)(e, "has_updates", "data");
      if (t && "user" in t) {
        super.setData(e, t.user);
      } else {
        i.Log.error("StatsigUser not found. You may be using an older server SDK version. Please upgrade your SDK or use setDataLegacy.");
      }
    }
    setDataLegacy(e, t) {
      super.setData(e, t);
    }
    _fetchFromNetwork(e, t, n, i) {
      return r(this, undefined, undefined, function* () {
        var r;
        let o = yield (r = this._network) == null ? undefined : r.fetchEvaluations(this._getSdkKey(), e, n == null ? undefined : n.priority, t, i);
        return o ?? null;
      });
    }
    _getCacheKey(e) {
      var t;
      let n = (0, i._getStorageKey)(this._getSdkKey(), e, (t = this._options) == null ? undefined : t.customUserCacheKeyFunc);
      return `${i.DataAdapterCachePrefix}.${this._cacheSuffix}.${n}`;
    }
    _isCachedResultValidFor204(e, t) {
      return e.fullUserHash != null && e.fullUserHash === (0, i._getFullUserHash)(t);
    }
  }
  n.StatsigEvaluationsDataAdapter = s;
}, 842943, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n.V1InitializeContainer = undefined;
  let r = e.r(328493);
  n.V1InitializeContainer = class {
    constructor(e) {
      this._values = e;
    }
    getGate(e) {
      return this._getResultFromLookup(this._values.feature_gates, e);
    }
    getConfig(e) {
      return this._getResultFromLookup(this._values.dynamic_configs, e);
    }
    getLayer(e) {
      return this._getResultFromLookup(this._values.layer_configs, e);
    }
    getParamStore(e) {
      return this._getResultFromLookup(this._values.param_stores, e);
    }
    getConfigList() {
      return Object.keys(this._values.dynamic_configs);
    }
    getExposureMapping() {
      return this._values.exposures;
    }
    _getResultFromLookup(e, t) {
      var i;
      if (e && (i = e[t] ?? e[(0, r._DJB2)(t)]) != null) {
        return i;
      } else {
        return null;
      }
    }
  };
}, 598703, (e, t, n) => {
  "use strict";

  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n.V2InitializeContainer = undefined;
  let r = e.r(328493);
  n.V2InitializeContainer = class {
    constructor(e) {
      this._values = e;
    }
    getGate(e) {
      let i = this._getResultFromLookup(this._values.feature_gates, e);
      if (i) {
        return {
          name: e,
          value: i.v === true,
          rule_id: i.r ?? "default",
          secondary_exposures: i.s ?? [],
          id_type: i.i ?? ""
        };
      } else {
        return null;
      }
    }
    getConfig(e) {
      let o = this._getResultFromLookup(this._values.dynamic_configs, e);
      if (o) {
        return {
          name: e,
          value: this._values.values[o.v] ?? {},
          rule_id: o.r,
          secondary_exposures: o.s ?? [],
          id_type: o.i ?? "",
          is_user_in_experiment: o.ue === true,
          passed: o.p === true,
          group_name: o.gn ?? undefined,
          is_experiment_active: o.ea === true,
          group: o.r,
          is_device_based: o.i === "stableID"
        };
      } else {
        return null;
      }
    }
    getLayer(e) {
      let a = this._getResultFromLookup(this._values.layer_configs, e);
      if (a) {
        return {
          name: e,
          value: this._values.values[a.v] ?? {},
          rule_id: a.r,
          secondary_exposures: a.s ?? [],
          is_user_in_experiment: a.ue === true,
          group_name: a.gn ?? undefined,
          is_experiment_active: a.ea === true,
          group: a.r,
          is_device_based: a.i === "stableID",
          allocated_experiment_name: a.ae ?? "",
          explicit_parameters: a.ep ?? [],
          undelegated_secondary_exposures: a.us ?? [],
          parameter_rule_ids: a.pr
        };
      } else {
        return null;
      }
    }
    getParamStore(e) {
      return this._getResultFromLookup(this._values.param_stores, e);
    }
    getConfigList() {
      return Object.keys(this._values.dynamic_configs);
    }
    getExposureMapping() {
      return this._values.exposures;
    }
    _getResultFromLookup(e, t) {
      var i;
      if (e && (i = e[t] ?? e[(0, r._DJB2)(t)]) != null) {
        return i;
      } else {
        return null;
      }
    }
  };
}, 293409, (e, t, n) => {
  "use strict";

  var r = e.e && e.e.__createBinding || (Object.create ? function (e, t, n, r = n) {
    var i = Object.getOwnPropertyDescriptor(t, n);
    if (!i || ("get" in i ? !t.__esModule : i.writable || i.configurable)) {
      i = {
        enumerable: true,
        get: function () {
          return t[n];
        }
      };
    }
    Object.defineProperty(e, r, i);
  } : function (e, t, n, r = n) {
    e[r] = t[n];
  });
  var i = e.e && e.e.__exportStar || function (e, t) {
    for (var n in e) {
      if (n !== "default" && !Object.prototype.hasOwnProperty.call(t, n)) {
        r(t, e, n);
      }
    }
  };
  Object.defineProperty(n, "__esModule", {
    value: true
  });
  n.StatsigClient = undefined;
  let o = e.r(328493);
  let s = e.r(985918);
  n.StatsigClient = s.default;
  i(e.r(328493), n);
  n.default = Object.assign((0, o._getStatsigGlobal)(), {
    StatsigClient: s.default
  });
}, 783429, e => {
  "use strict";

  var t = e.i(735579);
  var n = e.i(138914);
  var r = e.i(757253);
  function i() {
    return false;
  }
  function o(e) {
    return RegExp(`/${e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?=[/?#]|$)`);
  }
  function s(e) {
    (0, n.useEffect)(() => {
      var t;
      if (e.beforeSend) {
        if ((t = window.si) != null) {
          t.call(window, "beforeSend", e.beforeSend);
        }
      }
    }, [e.beforeSend]);
    let r = (0, n.useRef)(null);
    (0, n.useEffect)(() => {
      if (r.current) {
        if (e.route) {
          r.current(e.route);
        }
      } else {
        let n = function (e = {}) {
          var t;
          if (typeof window === "undefined" || e.route === null) {
            return null;
          }
          window.si ||= function (...e) {
            (window.siq = window.siq || []).push(e);
          };
          let n = e.scriptSrc ? e.scriptSrc : i() ? "https://va.vercel-scripts.com/v1/speed-insights/script.debug.js" : e.dsn ? "https://va.vercel-scripts.com/v1/speed-insights/script.js" : e.basePath ? `${e.basePath}/speed-insights/script.js` : "/_vercel/speed-insights/script.js";
          if (document.head.querySelector(`script[src*="${n}"]`)) {
            return null;
          }
          if (e.beforeSend) {
            if ((t = window.si) != null) {
              t.call(window, "beforeSend", e.beforeSend);
            }
          }
          let r = document.createElement("script");
          r.src = n;
          r.defer = true;
          r.dataset.sdkn = "@vercel/speed-insights" + (e.framework ? `/${e.framework}` : "");
          r.dataset.sdkv = "1.3.1";
          if (e.sampleRate) {
            r.dataset.sampleRate = e.sampleRate.toString();
          }
          if (e.route) {
            r.dataset.route = e.route;
          }
          if (e.endpoint) {
            r.dataset.endpoint = e.endpoint;
          } else if (e.basePath) {
            r.dataset.endpoint = `${e.basePath}/speed-insights/vitals`;
          }
          if (e.dsn) {
            r.dataset.dsn = e.dsn;
          }
          if (i() && e.debug === false) {
            r.dataset.debug = "false";
          }
          r.onerror = () => {
            console.log(`[Vercel Speed Insights] Failed to load script from ${n}. Please check if any content blockers are enabled and try again.`);
          };
          document.head.appendChild(r);
          return {
            setRoute: e => {
              r.dataset.route = e ?? undefined;
            }
          };
        }({
          framework: e.framework ?? "react",
          basePath: e.basePath ?? function () {
            if (t.default !== undefined && t.default.env !== undefined) {
              return t.default.env.REACT_APP_VERCEL_OBSERVABILITY_BASEPATH;
            }
          }(),
          ...e
        });
        if (n) {
          r.current = n.setRoute;
        }
      }
    }, [e.route]);
    return null;
  }
  function a(e) {
    let i = (() => {
      let e = (0, r.useParams)();
      let t = (0, r.useSearchParams)() || new URLSearchParams();
      let n = (0, r.usePathname)();
      if (!e) {
        return null;
      }
      let i = Object.keys(e).length ? e : Object.fromEntries(t.entries());
      if (!n || !i) {
        return n;
      }
      let s = n;
      try {
        let e = Object.entries(i);
        for (let [t, n] of e) {
          if (!Array.isArray(n)) {
            let e = o(n);
            if (e.test(s)) {
              s = s.replace(e, `/[${t}]`);
            }
          }
        }
        for (let [t, n] of e) {
          if (Array.isArray(n)) {
            let e = o(n.join("/"));
            if (e.test(s)) {
              s = s.replace(e, `/[...${t}]`);
            }
          }
        }
        return s;
      } catch (e) {
        return n;
      }
    })();
    return n.default.createElement(s, {
      route: i,
      ...e,
      framework: "next",
      basePath: function () {
        if (t.default !== undefined && t.default.env !== undefined) {
          return t.default.env.NEXT_PUBLIC_VERCEL_OBSERVABILITY_BASEPATH;
        }
      }()
    });
  }
  e.s(["SpeedInsights", 0, function (e) {
    return n.default.createElement(n.Suspense, {
      fallback: null
    }, n.default.createElement(a, {
      ...e
    }));
  }]);
}, 489682, e => {
  "use strict";

  e.i(114592);
  e.S([649485, "DotcomChartThemeProvider,t"]);
}]);