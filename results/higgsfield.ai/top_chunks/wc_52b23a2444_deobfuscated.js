(function () {
  try {
    var e = typeof window != "undefined" ? window : typeof global != "undefined" ? global : typeof globalThis != "undefined" ? globalThis : typeof self != "undefined" ? self : {};
    var n = new e.Error().stack;
    if (n) {
      e._posthogChunkIds = e._posthogChunkIds || {};
      e._posthogChunkIds[n] = "e519a75d-5e79-599f-9b16-60998be98c91";
    }
  } catch (e) {}
})();
import { a as e, l as t, n, o as r, s as i } from "./548e0f3a-ogOdE30g8Jc45kfx.js";
import { An as _Component28, C_ as o, Ci as _Component1, D_ as c, E_ as l, O_ as u, S_ as d, Si as _Component9, T_ as _Component3, Xg as m, Yg as h, gi as g, jn as _, mi as _Component4, om as y, sm as b, vi as _Component8, w_ as S, wi as C, y_ as _Component17 } from "./548e0f3a-wIfO_G6sjLnSEeQP.js";
import { Bs as T, Cs as E, Cu as D, Ec as O, Gs as k, Ks as A, Ls as j, Ml as M, Rs as N, Tc as P, Ws as F, au as I, cl as L, dc as R, hs as z, iu as _Component37, jl as _Component38, ll as B, ol as V, sl as H, uc as ne, wu as U, zs as re } from "./548e0f3a-9OhfilZuttPNF4ze.js";
import { Ct as ie, Ht as W, Pt as G, S as K, St as ae, _ as oe, bt as se, ft as ce, pt as le, vt as ue, wt as de, xt as q, yt as fe } from "./548e0f3a-eeRrzOaCLHmgub4m.js";
import { $D as pe, $E as me, $b as he, $y as ge, Ai as _e, BD as ve, Bb as ye, Bo as be, Cg as xe, Ci as Se, Cn as Ce, Cu as we, Di as Te, Ei as Ee, Fm as De, Fr as Oe, GD as ke, Hr as Ae, Ht as je, Ic as Me, Ix as Ne, Ji as Pe, Jr as Fe, Kb as Ie, Kc as Le, Ki as Re, Kr as ze, LD as Be, Lm as Ve, Lx as He, MD as Ue, Mi as We, Mx as Ge, Ni as Ke, Nr as qe, Oi as Je, Pc as Ye, Px as Xe, QE as Ze, Qc as Qe, Qi as $e, Qs as et, Rf as tt, Rm as nt, Ru as rt, Sr as it, Ti as at, UD as ot, Ub as st, Ui as ct, Ur as lt, Vm as ut, Vt as _Component27, Wb as ft, Wi as pt, Xb as mt, Xi as ht, Xr as gt, Xt as _t, Yi as vt, Yr as yt, Yt as _Component19, Yu as xt, Zb as St, Zi as Ct, Zr as wt, _ as Tt, _b as Et, aD as Dt, ag as Ot, al as kt, am as At, br as jt, c as Mt, ci as Nt, cl as Pt, d as Ft, dl as It, eD as Lt, eb as Rt, ec as zt, el as Bt, em as Vt, ey as Ht, fl as Ut, fx as Wt, g as Gt, gT as Kt, gx as qt, hE as Jt, hT as Yt, ia as Xt, il as Zt, im as Qt, l as $t, lD as en, li as tn, lm as nn, mi as rn, ml as an, mx as on, nl as sn, nm as cn, nx as ln, ny as un, oi as dn, ol as fn, ox as pn, pE as mn, pi as hn, pl as gn, px as _n, qi as vn, qr as yn, ra as bn, rg as xn, rl as Sn, rm as Cn, ry as wn, s as Tn, sD as En, sg as Dn, si as On, sl as kn, sm as An, tO as jn, ta as Mn, tl as Nn, ty as Pn, u as Fn, uD as In, ul as Ln, v as Rn, vb as zn, wi as Bn, wn as Vn, xg as Hn, yr as Un, zD as Wn, zb as Gn, zf as Kn, zo as qn } from "./548e0f3a-LOeisSIGXTx--B9C.js";
import { $M as Jn, AD as Yn, Ap as Xn, BE as Zn, Cj as Qn, DA as $n, DM as er, ED as tr, FE as nr, FN as rr, FR as ir, GN as ar, GP as or, HE as sr, ID as cr, IN as lr, JN as _Component12, JO as dr, JP as fr, JV as pr, KE as mr, KN as hr, LD as gr, LN as _r, LR as vr, NE as yr, NV as br, OE as xr, PN as Sr, PR as Cr, QM as wr, QT as Tr, RN as Er, SM as Dr, TD as Or, TM as kr, Tp as Ar, UE as jr, UM as Mr, UR as Nr, WM as Pr, WR as Fr, XO as Ir, YN as Lr, YV as Rr, ZV as zr, Zz as Br, _D as Vr, _M as Hr, _c as Ur, aD as Wr, af as Gr, bM as Kr, cM as qr, dP as Jr, dp as Yr, fP as Xr, gM as Zr, hD as Qr, iP as $r, ic as ei, jp as ti, kE as ni, lP as ri, mN as ii, nN as ai, nP as oi, oD as si, oP as ci, qE as li, qR as ui, qV as di, rN as fi, rP as _Component, rf as mi, wD as hi, wR as gi, wj as _i, xj as vi, yN as yi, yc as bi, zE as xi, zV as Si } from "./548e0f3a-lepmbEkEMaeZbgqc.js";
import { ct as Ci, lt as _Component2 } from "./548e0f3a-bOKFtdRQZCswkG5m.js";
import { BC as Ti, UC as Ei, UH as Di, VH as Oi, cm as ki, um as Ai } from "./548e0f3a-u8g20kgKA2Q8YIYT.js";
import { a as ji, f as Mi, h as Ni, i as Pi, m as Fi, o as Ii, p as Li, r as Ri } from "./548e0f3a-SCZhs71oJMGQWmcq.js";
import { a as zi, n as Bi, o as Vi, r as Hi, s as Ui } from "./548e0f3a-4AEIxJPKkdsiC1CF.js";
import { i as Wi, n as Gi } from "./548e0f3a-2aoLJcVWfPRYaRvQ.js";
import { $ as Ki, G as qi, U as Ji, W as Yi, X as Xi, Y as Zi, bt as Qi, xt as $i } from "./548e0f3a-vEag9qGy_61AwgQH.js";
import { ci as ea, li as ta } from "./548e0f3a-PeaH7ir6MPpb0wrg.js";
import "./548e0f3a-pfUb252KT6B6SEKN.js";
import "./548e0f3a-MbnDvS0zxsMfRq4Q.js";
import "./548e0f3a--YWpbPNAMlGbokIQ.js";
import "./548e0f3a-rxswobWHHFt_sthU.js";
import { Ot as na, Tt as ra, X as ia, ct as aa, et as oa, gt as sa, ht as ca, mt as la, vt as ua } from "./548e0f3a-_iwSAjSgmngahikk.js";
import "./548e0f3a-3vaCTa4JQhy4g_tl.js";
import { N as da, T as fa } from "./548e0f3a-wRxAd2TP79YeS9NQ.js";
import { C as pa, b as ma, x as ha, y as ga } from "./548e0f3a-zwabkfdAP0F601Wi.js";
import { n as _a, t as _Component35 } from "./548e0f3a-jbX-2meZ7KqdCxA6.js";
import { a as ya, l as ba, o as xa } from "./548e0f3a-4u4VhRoxEuJqM7wD.js";
import { O as Sa, t as Ca } from "./548e0f3a-u53Tzj5bC7yH36ey.js";
import { i as wa, s as Ta } from "./548e0f3a-6UQ1lrfW6l70h-fX.js";
import { l as Ea } from "./548e0f3a-hXUtvfkW9ejj5o7n.js";
import { i as Da, n as Oa, t as _Component5 } from "./548e0f3a-YvjznRYmMC4VpGnt.js";
import { c as Aa, l as ja, s as Ma } from "./548e0f3a-5i3eLFMcvh7FaTUi.js";
import { o as Na, u as Pa } from "./548e0f3a-cEMrJhM_MQPRJk1J.js";
import { a as Fa, i as Ia } from "./548e0f3a-9MPlgZr0mz6TeSMU.js";
import { n as La, t as Ra } from "./548e0f3a-2abkKjhlU4a9mVKt.js";
import { n as za, r as Ba, t as Va } from "./548e0f3a-RtX5H_o0n70xe9CM.js";
import { n as Ha, t as Ua } from "./548e0f3a-FK1gBjkROP9D-ZZ3.js";
import { n as Wa, r as Ga, t as Ka } from "./548e0f3a-5GJhuDhrV8z1_cyC.js";
import "./548e0f3a-ufSmRMEaMhaqSDcO.js";
import { a as qa, i as Ja, n as Ya, r as Xa, t as Za } from "./548e0f3a-1rvIwZ5oTrM61una.js";
import { d as Qa, h as $a, u as eo } from "./548e0f3a-cUhPVIpKpoWvxMOH.js";
import { n as to, t as no } from "./548e0f3a-X2kc7tSPVAyi23Rg.js";
import { A as ro, B as io, C as _Component29, D as oo, E as so, F as co, G as lo, H as uo, I as fo, K as po, M as mo, O as ho, P as go, R as _o, S as vo, T as yo, U as bo, V as xo, W as So, _ as Co, a as wo, c as To, f as Eo, g as Do, h as Oo, j as ko, k as Ao, l as jo, m as Mo, n as No, o as Po, p as Fo, r as Io, s as Lo, t as Ro, u as zo, v as Bo, w as Vo, x as Ho, y as Uo, z as Wo } from "./548e0f3a-cp5bS2YRHNFnkHyF.js";
e(`use-polling-cTzHuaHR`, e => {
  function t(e, t, n, r = true, a) {
    let o = (0, i.useRef)(null);
    let s = (0, i.useRef)(e);
    let c = (0, i.useRef)(t);
    s.current = e;
    c.current = t;
    (0, i.useEffect)(() => {
      if (!r) {
        var e;
        if ((e = o.current) != null) {
          e.abort();
        }
        o.current = null;
        return;
      }
      let t = true;
      let i = async () => {
        var e;
        if ((e = o.current) != null) {
          e.abort();
        }
        let n = new AbortController();
        o.current = n;
        try {
          let e = await s.current(n);
          if (!t || n.signal.aborted) {
            return;
          }
          c.current(e);
        } catch (e) {}
      };
      i();
      let a = setInterval(() => {
        i();
      }, n);
      return () => {
        var e;
        t = false;
        clearInterval(a);
        if ((e = o.current) != null) {
          e.abort();
        }
      };
    }, [n, r, a]);
  }
  var i;
  function a() {
    return (a = n(() => {
      i = W();
    }))();
  }
  r(e, {
    n: () => t,
    t: () => a
  });
});
e(`plus-x1S-9UaQ`, e => {
  var t;
  var i;
  function a() {
    return (a = n(() => {
      u();
      t = G();
      const Component = `path`;
      i = c(20)(<Component fill={`currentColor`} d={`M9.16602 9.16602V4.16602H10.8327V9.16602H15.8327V10.8327H10.8327V15.8327H9.16602V10.8327H4.16602V9.16602H9.16602Z`} />);
    }))();
  }
  r(e, {
    n: () => a,
    t: () => i
  });
});
e(`consent-cache-YqbdWFMl`, e => {
  function t(e, t) {
    var n;
    var r;
    var i;
    var a;
    if (!e) {
      return e;
    }
    let o = (n = e.consents) == null ? undefined : n.terms_of_use;
    return {
      ...e,
      consents: {
        ...e.consents,
        enabled: (r = (i = e.consents) == null ? undefined : i.enabled) == null || r,
        terms_of_use: {
          required_version: t,
          accepted_version: (a = o == null ? undefined : o.accepted_version) == null ? 0 : a,
          is_accepted: false
        }
      }
    };
  }
  function i(e, t) {
    Kr().setQueryData(Jt(e), e => e && {
      ...e,
      consents: t
    });
  }
  function a(e) {
    Kr().setQueriesData({
      queryKey: [Hr, `user`]
    }, n => t(n, e));
  }
  function o() {
    return (o = n(() => {
      Dr();
      Zr();
      mn();
    }))();
  }
  r(e, {
    n: () => a,
    r: () => i,
    t: () => o
  });
});
e(`terms-of-use-consent-required-_oND9vJ2`, e => {
  function t() {
    i.revision += 1;
  }
  var i;
  function a() {
    return (a = n(() => {
      se();
      i = q({
        revision: 0
      });
    }))();
  }
  r(e, {
    n: () => t,
    r: () => i,
    t: () => a
  });
});
e(`use-consent-required-error-handler-jI0_uGWk`, e => {
  var t = i(`consent-cache-YqbdWFMl`);
  var a = i(`terms-of-use-consent-required-_oND9vJ2`);
  function o() {
    return (0, s.useCallback)(e => {
      (0, t.n)(e);
      (0, a.n)();
    }, []);
  }
  var s;
  function c() {
    return (c = n(() => {
      s = W();
      t.t();
      a.t();
    }))();
  }
  function l() {
    return (l = n(() => {
      c();
    }))();
  }
  function u() {
    let e = o();
    return (0, d.useCallback)(t => {
      let n = vt.fromError(t);
      if (n) {
        e(n.requiredVersion);
        return true;
      } else {
        return false;
      }
    }, [e]);
  }
  var d;
  function f() {
    return (f = n(() => {
      ht();
      l();
      d = W();
    }))();
  }
  r(e, {
    n: () => u,
    t: () => f
  });
});
e(`media-status-api-mokpqdqY`, e => {
  async function t(e, t) {
    let n = t ? fi(ai(t)) : fi();
    let r = await fetch(Jn(`/media/status`), {
      method: `POST`,
      headers: n,
      body: JSON.stringify({
        candidates: e
      })
    });
    await Mr.assert(r);
    return (await r.json()).results;
  }
  function i() {
    return (i = n(() => {
      yi();
    }))();
  }
  r(e, {
    n: () => i,
    t: () => t
  });
});
e(`deleted-input-media-store-hVmD3EQt`, e => {
  function t(e, t) {
    let n = t.filter((n, r) => n && !e.includes(n) && t.indexOf(n) === r);
    if (n.length === 0) {
      return null;
    } else {
      return [...e, ...n];
    }
  }
  function i(e, t) {
    if (t.some(t => e.nsfwIds.includes(t))) {
      return `nsfw`;
    } else if (t.some(t => e.ids.includes(t))) {
      return `deleted`;
    } else {
      return null;
    }
  }
  var a;
  var o;
  function s() {
    return (s = n(() => {
      kr();
      se();
      a = q({
        ids: [],
        nsfwIds: []
      });
      o = {
        markDeleted: e => {
          let n = t(a.ids, e);
          if (n) {
            a.ids = n;
          }
        },
        markNsfw: e => {
          let n = t(a.nsfwIds, e);
          if (n) {
            a.nsfwIds = n;
          }
        },
        isDeleted: e => !!e && a.ids.includes(e),
        isNsfw: e => !!e && a.nsfwIds.includes(e),
        reset: () => {
          a.ids = [];
          a.nsfwIds = [];
        }
      };
      er(o.reset);
    }))();
  }
  r(e, {
    i: () => s,
    n: () => a,
    r: () => i,
    t: () => o
  });
});
e(`input-media-status-probe-uYxku0_v`, e => {
  var t = i(`media-status-api-mokpqdqY`);
  var a = i(`deleted-input-media-store-hVmD3EQt`);
  function o(e) {
    if (!e.id || typeof e.url == `string` && e.url.startsWith(`blob:`)) {
      return false;
    } else {
      return e.type === `media_input` || e.type === `video_input` || e.type.endsWith(`_job`);
    }
  }
  function s(e) {
    let t = new Set();
    let n = [];
    for (let r of e) {
      if (o(r) && !t.has(r.id)) {
        t.add(r.id);
        n.push({
          id: r.id,
          type: r.type
        });
      }
    }
    return n.sort((e, t) => e.id.localeCompare(t.id));
  }
  function c(e) {
    return e.map(e => `${e.type}:${e.id}`).join(`,`);
  }
  async function l(e, n) {
    if (e.length === 0) {
      return y;
    }
    try {
      let r = n ? await n() : br();
      let i = await (0, t.t)([...e], r);
      let o = e => i.filter(t => t.status === e).map(e => e.id);
      let s = {
        deletedIds: o(`deleted`),
        nsfwIds: o(`nsfw`)
      };
      a.t.markDeleted(s.deletedIds);
      a.t.markNsfw(s.nsfwIds);
      return s;
    } catch (e) {
      return y;
    }
  }
  function u(e, t, n) {
    if (t.length === 0) {
      b.delete(e);
    } else {
      b.set(e, {
        candidates: t,
        getToken: n
      });
    }
  }
  function d(e) {
    b.delete(e);
  }
  function f() {
    return b.size > 0;
  }
  async function p(e) {
    var t;
    let n = [...b.values()];
    return l(s(n.flatMap(e => e.candidates)), e == null ? (t = n.find(e => e.getToken)) == null ? undefined : t.getToken : e);
  }
  async function m(e, t, n) {
    if (!f()) {
      e();
      return;
    }
    let r = new Promise(e => setTimeout(() => e(y), x));
    let {
      deletedIds: i,
      nsfwIds: a
    } = await Promise.race([p(t), r]);
    if (a.length > 0) {
      _(n);
    } else if (i.length > 0) {
      g(n);
    } else {
      e();
    }
  }
  function h({
    silent: e = false,
    onError: t
  } = {}) {
    if (e) {
      p();
    } else {
      m(() => g(t), undefined, t);
    }
  }
  function g(e) {
    (e == null ? K.warning : e)(D._({
      id: `NPGSj6`
    }), {
      toastId: S
    });
  }
  function _(e) {
    (e == null ? K.warning : e)(D._({
      id: `rK2LVL`
    }), {
      toastId: `input-media-nsfw`
    });
  }
  var v;
  var y;
  var b;
  var x;
  var S;
  function C() {
    return (C = n(() => {
      t.n();
      a.i();
      Si();
      U();
      oe();
      v = [`input-media-deleted-probe`];
      y = {
        deletedIds: [],
        nsfwIds: []
      };
      b = new Map();
      x = 1500;
      S = `input-media-deleted`;
    }))();
  }
  r(e, {
    a: () => l,
    c: () => g,
    i: () => c,
    l: () => s,
    n: () => h,
    o: () => u,
    r: () => C,
    s: () => m,
    t: () => v,
    u: () => d
  });
});
e(`silient-error-7peE5FrS`, e => {
  var t;
  function i() {
    return (i = n(() => {
      He();
      t = class extends Ne {
        constructor(e, t) {
          super(e, t);
          this.name = `NetworkConnectionError`;
        }
      };
    }))();
  }
  var a;
  function o() {
    return (o = n(() => {
      a = class extends Error {
        constructor(e, t, n) {
          super(t, n);
          this.name = `SilentError`;
          this.reason = e;
        }
      };
    }))();
  }
  r(e, {
    i: () => i,
    n: () => o,
    r: () => t,
    t: () => a
  });
});
e(`use-plan-set-key-IbJ3Q2C2`, e => {
  function t() {
    var e;
    var t;
    let {
      user: n,
      isLoaded: r
    } = E();
    let s = Xr().get(`fpr`);
    let c = (0, i.useSyncExternalStore)(nn, An, a);
    let l = (0, i.useSyncExternalStore)(o, () => true, () => false);
    let u = cn(n) ? (e = (t = Qt(n == null ? undefined : n.unsafeMetadata)) == null ? At(c) : t) == null ? Cn(s) : e : null;
    let d = u == null ? undefined : u.path;
    let f = u == null ? undefined : u.planSetKey;
    return {
      offer: (0, i.useMemo)(() => d && f ? {
        path: d,
        planSetKey: f
      } : null, [d, f]),
      isResolving: !l || !r
    };
  }
  var i;
  var a;
  var o;
  function s() {
    return (s = n(() => {
      $n();
      ci();
      i = W();
      Vt();
      a = () => null;
      o = () => () => {};
    }))();
  }
  function c() {
    var e;
    var n;
    var r;
    let i = t();
    let [a, o] = (0, u.useState)(null);
    (0, u.useEffect)(() => {
      let e = l(Ji);
      o({
        tier: Zi(e) ? e : `T3`,
        isMobile: Br() !== `desktop`
      });
    }, []);
    return {
      planSetKey: (e = (n = i.offer) == null ? undefined : n.planSetKey) == null ? a ? Xi(a.tier, a.isMobile) : `default` : e,
      tier: (r = a == null ? undefined : a.tier) == null ? `T3` : r,
      isResolving: a === null || i.isResolving
    };
  }
  function l(e) {
    if (typeof document > `u`) {
      return null;
    }
    let t = encodeURIComponent(e);
    let n = document.cookie.split(`; `).find(e => e.startsWith(`${t}=`));
    if (n) {
      return decodeURIComponent(n.slice(t.length + 1));
    } else {
      return null;
    }
  }
  var u;
  function d() {
    return (d = n(() => {
      s();
      u = W();
      qi();
      Yi();
    }))();
  }
  r(e, {
    i: () => t,
    n: () => c,
    r: () => s,
    t: () => d
  });
});
e(`use-subscriptions-v2-query-2dgL8wPG`, e => {
  var t = i(`use-plan-set-key-IbJ3Q2C2`);
  function a() {
    return (a = n(() => {
      Ot();
    }))();
  }
  function o(e) {
    return e.plan_type === `secret`;
  }
  function s(e) {
    let t = e.offer;
    return (t == null ? undefined : t.type) === `secret`;
  }
  function c(e, t) {
    var n;
    var r;
    let i = e.filter(e => o(e) && e.billing_period === t);
    if ((n = (r = i.find(s)) == null ? i[0] : r) == null) {
      return null;
    } else {
      return n;
    }
  }
  async function l(e, t = false, n) {
    try {
      let r = new URLSearchParams({
        plan_set_key: e,
        with_localization: String(t)
      });
      if (n != null && n.promoLinkCode) {
        r.set(xn, n.promoLinkCode);
      }
      let i = Jn(`/subscriptions/v2/plans?${r.toString()}`);
      let a = await gr(i, {
        method: `GET`,
        signal: n == null ? undefined : n.signal
      });
      if (!a.ok) {
        let e = Error(`HTTP error! Status: ${a.status} on ${i}`);
        e.status = a.status;
        throw e;
      }
      let s = await a.json();
      let l = Array.isArray(s.plans) ? s.plans : [];
      return {
        plans: l.filter(e => {
          let t = e.plan_type;
          return t !== `free_trial` && t !== `trial` && !o(e);
        }),
        country_code: s.country_code,
        special_offer: s.special_offer,
        secret_plan: c(l, `annual`),
        secret_plan_monthly: c(l, `monthly`)
      };
    } catch (e) {
      console.error(`Error fetching v2 subscription plans:`, e);
      throw e;
    }
  }
  function u() {
    return (u = n(() => {
      a();
      yi();
      cr();
    }))();
  }
  function d(e, t, n = false) {
    return [..._, e, t == null ? `anonymous` : t, n];
  }
  function f(e, t, n = false) {
    return F({
      queryKey: d(e, t, n),
      queryFn: ({
        signal: r
      }) => {
        var i;
        var a;
        return l(e, n, {
          signal: r,
          promoLinkCode: t || (i = (a = Dn()) == null ? undefined : a.code) == null ? null : i
        });
      }
    });
  }
  function p(e) {
    var n;
    let {
      userId: r,
      isLoaded: i
    } = z();
    let {
      planSetKey: a,
      tier: o,
      isResolving: s
    } = (0, t.n)();
    return {
      ...A({
        ...f(a, r, true),
        select: (0, g.useCallback)(e => e.plans, []),
        enabled: i && !s && ((n = e == null ? undefined : e.enabled) == null || n)
      }),
      planSetKey: a,
      tier: o,
      isPlanSetResolving: s
    };
  }
  function m(e) {
    var n;
    let {
      userId: r,
      isLoaded: i
    } = z();
    let {
      planSetKey: a,
      isResolving: o
    } = (0, t.n)();
    return A({
      ...f(a, r, true),
      select: (0, g.useCallback)(e => {
        var t;
        if ((t = e.country_code) == null) {
          return null;
        } else {
          return t;
        }
      }, []),
      enabled: i && !o && ((n = e == null ? undefined : e.enabled) == null || n)
    });
  }
  function h(e) {
    var n;
    let {
      userId: r,
      isLoaded: i
    } = z();
    let {
      planSetKey: a,
      tier: o,
      isResolving: s
    } = (0, t.n)();
    return {
      ...A({
        ...f(a, r, true),
        select: (0, g.useCallback)(e => Ki(e.plans, e.country_code, e.special_offer), []),
        enabled: i && !s && ((n = e == null ? undefined : e.enabled) == null || n)
      }),
      planSetKey: a,
      tier: o,
      isPlanSetResolving: s
    };
  }
  var g;
  var _;
  function v() {
    return (v = n(() => {
      Ot();
      u();
      $n();
      k();
      g = W();
      t.t();
      _ = [`subscriptions-v2`];
    }))();
  }
  r(e, {
    a: () => m,
    i: () => f,
    n: () => v,
    o: () => h,
    r: () => d,
    s: () => p,
    t: () => _
  });
});
e(`two-day-offer-config-ctB-L4Os`, e => {
  var t;
  var i;
  var a;
  var o;
  var s;
  var c;
  var l;
  var u;
  var d;
  var f;
  function p() {
    return (p = n(() => {
      t = new Set([`tier_1`, `tier_2`, `tier_3`, `upgrade_premium`]);
      i = new Set([`tier_1`, `tier_2`, `tier_3`]);
      a = new Set([`tier_1_active`, `tier_2_active`, `tier_3_active`]);
      o = `two-day-offer:open`;
      s = {
        gpt: [`gpt`, `text2image_gpt`, `gpt_image`, `gpt_image2`, `gpt_image_2`, `gpt-image2`, `gpt-image-2`, `imagegen_2_0`, `imagegen2_0`, `imageGpt`],
        imageGpt: [`imageGpt`, `gpt`, `text2image_gpt`, `gpt_image`, `gpt_image2`, `gpt_image_2`, `gpt-image2`, `gpt-image-2`, `imagegen_2_0`, `imagegen2_0`],
        imagegen_2_0: [`imagegen_2_0`, `imagegen2_0`, `gpt`, `text2image_gpt`, `gpt_image`, `gpt_image2`, `gpt_image_2`, `gpt-image2`, `gpt-image-2`, `imageGpt`],
        nano_banana_2: [`nano_banana_2`, `nano_banana2`, `nanoBanana2`, `nanoBananaProQuality`],
        nanoBanana2: [`nanoBanana2`, `nano_banana_2`, `nano_banana2`],
        nanoBananaProQuality: [`nanoBananaProQuality`, `nano_banana_2`, `nano_banana_pro`, `nano_banana_pro_quality`, `nano_banana_2_pro`],
        nanoBanana2Relight: [`nanoBanana2Relight`, `nano_banana_2_relight`],
        nanoBananaFlash: [`nanoBananaFlash`, `nano_banana_flash`],
        nanoBananaFlashQuality: [`nanoBananaFlashQuality`, `nano_banana_flash`],
        seedance_2_0: [`seedance_2_0`, `seedance_2_0_fast`, `seedance2_0`, `seedance-2-0`],
        seedance_2_0_fast: [`seedance_2_0_fast`, `seedance_2_0`, `seedance2_0`, `seedance-2-0`],
        kling3_0: [`kling3_0`, `kling_3_0`, `kling-3-0`],
        "kling-3-motion-control": [`kling-3-motion-control`, `kling3_motion_control`, `kling3_0_motion_control`, `kling_motion_control_3`],
        kling_o3_flf: [`kling_o3_flf`, `kling-omni-flf`, `kling_omni_flf`, `kling_omni_3`, `kling_o3`],
        kling_o3_image_reference: [`kling_o3_image_reference`, `kling-omni-image-reference`, `kling_omni_image_reference`, `kling_omni_3`, `kling_o3`],
        "kling-omni-flf": [`kling-omni-flf`, `kling_omni_flf`, `kling_o3_flf`, `kling_omni_3`, `kling_o3`],
        "kling-omni-image-reference": [`kling-omni-image-reference`, `kling_omni_image_reference`, `kling_o3_image_reference`, `kling_omni_3`, `kling_o3`],
        wan: [`wan`, `wan_fast`, `wan2_2_video`],
        wan_fast: [`wan_fast`, `wan`, `wan2_2_video`],
        wan2_2_video: [`wan2_2_video`, `wan`, `wan_fast`],
        marketing_studio_video: [`marketing_studio_video`]
      };
      c = {
        imageGpt: s.imageGpt,
        imageImagegen2_0: s.imagegen_2_0,
        imageGptImage2_5Flare: [`gpt_image_2_5`],
        imageGptImage2_5Sunburst: [`gpt_image_2_5`],
        nanoBanana2: s.nanoBanana2,
        nanoBanana2Relight: s.nanoBanana2Relight,
        nanoBananaProQuality: s.nanoBananaProQuality,
        nanoBananaFlash: s.nanoBananaFlash,
        nanoBananaFlashQuality: s.nanoBananaFlashQuality
      };
      l = {
        "kling-v3-and-o3": [`kling3_0`, `kling-3-motion-control`, `kling3_0_motion_control`, `kling_o3_flf`, `kling_o3_image_reference`, `kling-omni-flf`, `kling-omni-image-reference`]
      };
      u = {
        id: `M91GDz`
      };
      d = {
        tier_1: {
          headline: [{
            id: `IyyBQW`
          }, {
            id: `RY5kDp`
          }],
          subtitle: u,
          highlightCards: [{
            id: `tier-1-credits`,
            variant: `lime`,
            icon: `credits`,
            title: {
              id: `PJwz_Z`
            },
            body: {
              lines: [{
                bold: `= 20`,
                text: {
                  id: `ufqECJ`
                }
              }, {
                bold: `= 6`,
                text: {
                  id: `3zXXc5`
                }
              }]
            }
          }, {
            id: `tier-1-soul-v2`,
            variant: `neutral`,
            icon: `unlimited`,
            title: {
              id: `403aHY`
            },
            body: {
              id: `_eDruD`
            }
          }],
          showCreditsPill: false
        },
        tier_2: {
          headline: [{
            id: `ccDPqt`
          }, {
            id: `KZwg0S`
          }],
          subtitle: u,
          highlightCards: [{
            id: `tier-2-credits`,
            variant: `lime`,
            icon: `credits`,
            title: {
              id: `PJwz_Z`
            },
            body: {
              lines: [{
                bold: `= 20`,
                text: {
                  id: `ufqECJ`
                }
              }, {
                bold: `= 6`,
                text: {
                  id: `3zXXc5`
                }
              }]
            }
          }, {
            id: `tier-2-marketing-studio`,
            variant: `pink`,
            icon: `gift`,
            title: {
              id: `xysJzX`
            },
            body: {
              id: `Diw8Jv`
            }
          }],
          showCreditsPill: false
        },
        tier_3: {
          headline: [{
            id: `RSUgyJ`
          }, {
            id: `KZwg0S`
          }],
          subtitle: u,
          highlightCards: [{
            id: `tier-3-seedance`,
            variant: `cyan`,
            icon: `seedance`,
            title: {
              id: `RSUgyJ`
            },
            body: {
              id: `Diw8Jv`
            }
          }, {
            id: `tier-3-marketing-studio`,
            variant: `pink`,
            icon: `gift`,
            title: {
              id: `xysJzX`
            },
            body: {
              id: `Diw8Jv`
            }
          }],
          showCreditsPill: true
        },
        upgrade_premium: {
          headline: [{
            id: `rkQVEe`
          }, {
            id: `RY5kDp`
          }],
          subtitle: {
            id: `02pZMP`
          },
          highlightCards: [],
          showCreditsPill: false
        }
      };
      f = [{
        id: `seedance_2_0`,
        label: `Seedance 2.0`,
        logo: `seedance`
      }, {
        id: `seedance_2_0_fast`,
        label: `Seedance 2.0 Fast`,
        logo: `seedance`
      }, {
        id: `kling_3`,
        label: `Kling 3.0`,
        logo: `kling`
      }, {
        id: `gpt_image_2`,
        label: `GPT Image 2`,
        logo: `openai`
      }, {
        id: `nano_banana_2`,
        label: `Nano Banana 2`,
        logo: `google`
      }, {
        id: `kling_motion_control`,
        label: `Kling Motion Control`,
        logo: `kling`
      }, {
        id: `nano_banana_pro`,
        label: `Nano Banana Pro`,
        logo: `google`
      }];
    }))();
  }
  r(e, {
    a: () => i,
    c: () => s,
    i: () => d,
    l: () => o,
    n: () => t,
    o: () => l,
    r: () => a,
    s: () => c,
    t: () => f,
    u: () => p
  });
});
e(`use-two-day-offer-query-kEuTcc-u`, e => {
  function t(e) {
    var t;
    return {
      title: e.title,
      withoutOffer: e.without_offer,
      withOffer: e.with_offer,
      isUnlimited: (t = e.is_unlimited) != null && t
    };
  }
  function i(e, n) {
    var r;
    var i;
    return {
      features: e.features.map(t),
      originalPrice: (r = e.original_price) == null ? null : r,
      finalPrice: e.final_price,
      currency: (i = e.currency) == null ? undefined : i,
      expiresAt: n
    };
  }
  function a(e) {
    if (!e) {
      return null;
    }
    let t = new Date(e);
    if (Number.isNaN(t.getTime())) {
      return null;
    } else {
      return t;
    }
  }
  function o(e) {
    var t;
    var n;
    var r;
    var o;
    var c;
    var l;
    var u;
    let d = a(e.expires_at);
    let f = a(e.purchase_expires_at);
    return {
      status: (t = e.status) == null ? null : t,
      isVisible: (n = (r = e.modalData) == null ? undefined : r.is_visible) != null && n,
      isCardVisible: (o = e.is_card_visible) != null && o,
      isPlanVisible: (c = e.is_plan_visible) != null && c,
      modalData: e.modalData ? i(e.modalData, d) : null,
      expiresAt: d,
      purchaseExpiresAt: f,
      quizType: (l = e.quiz_type) == null ? null : l,
      allowedJobSetTypes: ((u = e.allowed_job_set_types) == null ? [] : u).map(s)
    };
  }
  function s(e) {
    var t;
    var n;
    var r;
    return {
      jobSetType: e.job_set_type,
      resolution: (t = e.resolution) == null ? null : t,
      resolutions: (n = e.resolutions) == null ? null : n,
      maxDuration: (r = e.max_duration) == null ? null : r
    };
  }
  function c(e) {
    var t;
    var n;
    var r;
    var i;
    var a;
    var o;
    var s;
    var c;
    var l;
    var u;
    let d = (t = e.price_cents) == null ? null : t;
    let f = (n = e.tax_amount) == null ? 0 : n;
    let p = (r = e.total_to_pay) == null ? d == null ? null : d + f : r;
    return {
      tier: (i = e.tier) == null ? null : i,
      priceCents: d,
      taxAmountCents: f,
      taxRate: (a = e.tax_rate) == null ? null : a,
      totalToPayCents: p,
      currency: (o = e.currency) == null ? undefined : o,
      checkoutUrl: (s = (c = e.checkout_url) == null ? e.url : c) == null ? null : s,
      clientSecret: (l = e.client_secret) == null ? null : l,
      chargeSucceeded: e.charge_succeeded,
      isDryRun: (u = e.dry_run) != null && u,
      error: e.error
    };
  }
  async function l(e) {
    let t = await gr(Jn(p), {
      signal: e == null ? undefined : e.signal
    });
    if (t.status === 404 || t.status === 204) {
      return null;
    } else {
      await Mr.assert(t);
      return t.json();
    }
  }
  async function u(e, t) {
    let n = await gr(Jn(m), {
      method: `POST`,
      headers: fi(),
      body: JSON.stringify(e),
      signal: t == null ? undefined : t.signal
    });
    await Mr.assert(n);
    return c(await n.json());
  }
  async function d(e) {
    let t = await gr(Jn(h), {
      method: `POST`,
      signal: e == null ? undefined : e.signal
    });
    await Mr.assert(t);
    if (t.status === 204) {
      return {
        success: true
      };
    } else {
      return t.json();
    }
  }
  async function f(e) {
    let t = await gr(Jn(g), {
      method: `POST`,
      signal: e == null ? undefined : e.signal
    });
    await Mr.assert(t);
    return t.json();
  }
  var p;
  var m;
  var h;
  var g;
  function _() {
    return (_ = n(() => {
      yi();
      cr();
      p = `/two-day-offer`;
      m = `/two-day-offer/purchase`;
      h = `/two-day-offer/mark-modal-viewed`;
      g = `/two-day-offer/link`;
    }))();
  }
  function v(e) {
    return [...T, e];
  }
  function y() {
    return Kr().invalidateQueries({
      queryKey: T
    });
  }
  function b() {
    if (typeof window < `u`) {
      try {
        var e;
        if ((e = window.sessionStorage) != null) {
          e.setItem(D, `1`);
        }
      } catch (e) {}
    }
  }
  function x() {
    if (typeof window > `u`) {
      return false;
    }
    try {
      let e = window.sessionStorage;
      return (e == null ? undefined : e.getItem(D)) === `1` && (e.removeItem(D), true);
    } catch (e) {
      return false;
    }
  }
  function S(e, t) {
    return F({
      queryKey: v(e),
      queryFn: async ({
        signal: e
      }) => {
        if (!(await t())) {
          return null;
        }
        let n = await l({
          signal: e
        });
        if (n) {
          return o(n);
        } else {
          return null;
        }
      }
    });
  }
  function C(e = {}) {
    var t;
    var n;
    var r;
    let {
      getToken: i
    } = z();
    let a = (t = (n = E()) == null || (n = n.user) == null ? undefined : n.id) == null ? `` : t;
    let o = (r = e.enabled) == null || r;
    return A({
      enabled: o && !!a,
      ...S(a, i)
    });
  }
  async function w(e, t) {
    try {
      return await Kr().fetchQuery({
        ...S(e, t),
        staleTime: 0
      });
    } catch (e) {
      return null;
    }
  }
  var T;
  var D;
  function O() {
    return (O = n(() => {
      Dr();
      $n();
      k();
      _();
      T = [`two-day-offer`];
      D = `two-day-offer-expect-grant`;
    }))();
  }
  r(e, {
    a: () => w,
    c: () => C,
    d: () => d,
    f: () => u,
    i: () => y,
    l: () => f,
    n: () => b,
    o: () => v,
    r: () => O,
    s: () => S,
    t: () => x,
    u: () => _
  });
});
e(`use-two-day-offer-ukP1Txyg`, e => {
  var t = i(`two-day-offer-config-ctB-L4Os`);
  var a = i(`use-two-day-offer-query-kEuTcc-u`);
  function o(e = {}) {
    let n = (0, a.c)(e);
    let {
      data: r
    } = n;
    return (0, s.useMemo)(() => {
      if (!r) {
        return {
          status: null,
          isLoading: n.isLoading,
          isError: n.isError,
          isVisible: false,
          isCardVisible: false,
          isPlanVisible: false,
          shouldShowModal: false,
          isOfferActive: false,
          modalData: null,
          expiresAt: null,
          purchaseExpiresAt: null,
          quizType: null,
          allowedJobSetTypes: []
        };
      }
      let e = r.status ? t.a.has(r.status) : false;
      let i = r.status ? t.n.has(r.status) : false;
      return {
        status: r.status,
        isLoading: n.isLoading,
        isError: n.isError,
        isVisible: r.isVisible,
        isCardVisible: r.isCardVisible,
        isPlanVisible: r.isPlanVisible,
        shouldShowModal: i && (!e || r.isVisible),
        isOfferActive: r.status ? t.r.has(r.status) : false,
        modalData: r.modalData,
        expiresAt: r.expiresAt,
        purchaseExpiresAt: r.purchaseExpiresAt,
        quizType: r.quizType,
        allowedJobSetTypes: r.allowedJobSetTypes
      };
    }, [r, n.isError, n.isLoading]);
  }
  var s;
  function c() {
    return (c = n(() => {
      s = W();
      t.u();
      a.r();
    }))();
  }
  r(e, {
    n: () => o,
    t: () => c
  });
});
e(`use-has-upsell-access-To-jmbX2`, e => {
  var t = i(`two-day-offer-config-ctB-L4Os`);
  var a = i(`use-two-day-offer-query-kEuTcc-u`);
  var o = i(`use-two-day-offer-ukP1Txyg`);
  function s(e) {
    var n;
    var r;
    var i;
    if ((n = (r = (i = t.c[e]) == null ? t.s[e] : i) == null ? t.o[e] : r) == null) {
      return [e];
    } else {
      return n;
    }
  }
  function c(e, t) {
    var n;
    if ((t == null ? undefined : t.duration) != null && e.maxDuration != null && t.duration > e.maxDuration) {
      return false;
    }
    let r = (n = e.resolutions) == null ? e.resolution ? [e.resolution] : null : n;
    return (t == null ? undefined : t.resolution) == null || !r || !!r.includes(t.resolution);
  }
  function l(e, t, n) {
    if (e == null || !e.length) {
      return false;
    }
    let r = s(t);
    return e.some(e => r.includes(e.jobSetType) ? c(e, n) : false);
  }
  function u(e, t, n) {
    if (!e) {
      return false;
    }
    let r = Kr().getQueryData((0, a.o)(e));
    return l(r == null ? undefined : r.allowedJobSetTypes, t, n);
  }
  function d() {
    return (d = n(() => {
      Dr();
      t.u();
      a.r();
    }))();
  }
  function f() {
    let {
      allowedJobSetTypes: e
    } = (0, o.n)();
    let t = (0, p.useMemo)(() => new Set(e == null ? undefined : e.map(e => e.jobSetType)), [e]);
    let n = (e == null ? undefined : e.length) > 0;
    return {
      hasAccess: n,
      isJobSetTypeGranted: (0, p.useCallback)((t, r) => {
        if (!n) {
          return false;
        }
        let i = m(t);
        return e.some(e => i.includes(e.jobSetType) ? h(e, r) : false);
      }, [e, n]),
      getJobSetTypeGrant: (0, p.useCallback)(t => {
        var r;
        if (!n) {
          return null;
        }
        let i = m(t);
        if ((r = e.find(e => i.includes(e.jobSetType))) == null) {
          return null;
        } else {
          return r;
        }
      }, [e, n]),
      grantedJobSetTypes: Array.from(t)
    };
  }
  var p;
  var m;
  var h;
  function g() {
    return (g = n(() => {
      p = W();
      d();
      o.t();
      m = s;
      h = c;
    }))();
  }
  r(e, {
    i: () => u,
    n: () => f,
    r: () => d,
    t: () => g
  });
});
e(`image-product-plans-zpb9SDk1`, e => {
  var t = i(`open-paywall-pE5xl-v4`);
  var a = i(`plans-trqRl5JV`);
  var o = i(`use-subscriptions-v2-query-2dgL8wPG`);
  var s = i(`use-has-upsell-access-To-jmbX2`);
  var c;
  function l() {
    return (l = n(() => {
      a.n();
      c = a.t;
    }))();
  }
  function u(e, t) {
    return ea.isEqualOrHigherPlans(e, h[t]);
  }
  function d(e) {
    (0, t.n)({
      reason: g[e]
    });
  }
  function f(e) {
    let {
      isJobSetTypeGranted: t
    } = (0, s.n)();
    return t(e);
  }
  function p(e) {
    (0, o.o)();
    let {
      data: t,
      promise: n
    } = ln();
    let r = f(e);
    let i = (0, m.useMemo)(() => r ? true : t ? t.workspace_type === `shared` || e === `imageWan2` && t.cohort === `tier_1` || u(t.plan_type, e) : u(`free`, e), [t, e, r]);
    let a = (0, m.useCallback)(async () => {
      try {
        if (r) {
          return true;
        }
        let t = await n;
        if (!t) {
          throw Error(`no user`);
        }
        if (t.workspace_type === `shared` || e === `imageWan2` && t.cohort === `tier_1` || u(t.plan_type, e)) {
          return true;
        }
        throw Error(`guard fail`);
      } catch (t) {
        d(e);
        return false;
      }
    }, [e, n, r]);
    return {
      canUseNow: i,
      isLoading: t === undefined,
      tryPass: a
    };
  }
  var m;
  var h;
  var g;
  function _() {
    return (_ = n(() => {
      a.n();
      t.t();
      ta();
      St();
      o.n();
      l();
      s.t();
      m = W();
      h = {
        imageSoul: a.r,
        imageSoulV2: a.t,
        characterSoul: a.r,
        imageWan2: a.t,
        imageGpt: a.r,
        imageKontext: a.r,
        imageFlux2: a.t,
        imageSeedream: a.r,
        imageKlingO1: a.r,
        multiRef: a.r,
        instaDumpPack: a.r,
        instaDumpGeneration: a.r,
        imageQwenCameraControl: a.t,
        imageFlux2Flex: a.r,
        imageAiStylist: a.t,
        imageFlux2Max: a.i,
        canvasAce: a.t,
        canvasKontext: a.r,
        canvasSoul: a.i,
        nanoBananaProQuality: a.r,
        nanoBananaFlashQuality: a.r,
        flux2ProQuality: a.r,
        imageZ: a.t,
        imageUpgrade: a.r,
        batchSize: a.r,
        keyframes: a.t,
        imageKeyframesFaceswap: a.t,
        gameDump: a.t,
        nanoBanana: a.r,
        nanoBanana2: a.t,
        nanoBananaFlash: a.r,
        nanoBanana2Lite: a.r,
        nanoBanana2_1: a.r,
        nanoBanana3: a.t,
        nanoBananaAnimal: a.r,
        nanoBananaStyleSnap: a.t,
        nanoBananaStickerMatchcut: a.t,
        nanoBananaSignboard: a.t,
        drawNanoBanana: a.i,
        ugcNanoBanana: a.a,
        nanoBananaProductPlacementV2: a.r,
        fashionsFactorySoul: a.r,
        fashionFactoryNanoBanana: a.r,
        clothingCleaner: a.i,
        outfitCollage: a.t,
        viralTransformImage: c,
        imageSeedreamV4_5: a.r,
        imageSeedreamV5: a.t,
        imageSeedreamV5Pro: a.r,
        imageSeedreamV5Flash: a.r,
        imageSeedreamV5_5: a.r,
        imageMinimaxH3Image: a.r,
        imageKling4Image: a.r,
        nanoBanana2Relight: a.t,
        imageOpenaiHazel: a.r,
        imageOpenaiHazelMini: a.r,
        imageGrokImage: a.r,
        imageIdeogram45: a.r,
        imageIdeogram46: a.r,
        imageIdeogram45PreciseEdit: a.r,
        imageIdeogram46PreciseEdit: a.r,
        imageIdeogramVector: a.r,
        imageRecraftV41: a.r,
        imageFlux3Image: a.r,
        imageFlux31Image: a.r,
        imageGptImage2_5Flare: a.r,
        imageGptImage2_6: a.r,
        imageGptImage2_5Sunburst: a.r,
        imageImagegen2_0: a.r,
        imageMs: a.r,
        imageCinematicStudioImage: a.t,
        imageCinematicStudioSoulLocation: a.r,
        imageNextShotsImage: a.t,
        imageCharacterSwapV2: a.t,
        threeDCinematicStudioImage3D: a.r,
        imageAuto: a.t,
        castBuilder: a.r,
        characterSheet: a.t,
        imageBackgroundRemover: a.t,
        videoBackgroundRemover: a.t
      };
      g = {
        imageSoul: `access-image-soul`,
        imageSoulV2: `access-image-soul-v2`,
        characterSoul: `access-character-soul`,
        imageWan2: `access-image-wan2`,
        imageZ: `access-image-z`,
        imageGpt: `access-image-gpt`,
        imageKontext: `access-image-kontext`,
        imageFlux2: `access-image-flux_2`,
        imageSeedream: `access-image-seedream`,
        imageKlingO1: `access-kling-o1`,
        multiRef: `access-image-multi-ref`,
        nanoBananaProQuality: `access-nano-banana-2`,
        nanoBananaFlashQuality: `access-nano-banana-flash`,
        flux2ProQuality: `access-image-flux_2`,
        imageFlux2Flex: `access-image-flux-2-flex`,
        imageFlux2Max: `access-image-flux-2-max`,
        gameDump: `access-image-game-dump`,
        imageAiStylist: `access-image-ai-stylist`,
        keyframes: `access-keyframes`,
        imageKeyframesFaceswap: `access-keyframes-faceswap`,
        imageCharacterSwapV2: `access-character-swap-v2`,
        instaDumpPack: `access-instadump-pack`,
        instaDumpGeneration: `access-instadump`,
        canvasAce: `access-canvas-ace`,
        canvasKontext: `access-canvas-kontext`,
        canvasSoul: `access-canvas-soul`,
        imageUpgrade: `image-waiting-upsell`,
        batchSize: `image-larger-batch-size`,
        nanoBanana: `access-nano-banana`,
        nanoBanana2: `access-nano-banana-2`,
        nanoBananaFlash: `access-nano-banana-flash`,
        nanoBanana2Lite: `access-nano-banana-2-lite`,
        nanoBanana2_1: `access-nano-banana-2-1`,
        nanoBanana3: `access-nano-banana-3`,
        nanoBananaAnimal: `access-nano-banana-animal`,
        nanoBananaStyleSnap: `access-nano-banana-style-snap`,
        nanoBananaStickerMatchcut: `access-nano-banana-sticker-matchcut`,
        nanoBananaSignboard: `access-nano-banana-signboard`,
        drawNanoBanana: `access-draw-nano-banana`,
        ugcNanoBanana: `access-ugc-nano-banana`,
        nanoBananaProductPlacementV2: `access-nano-banana-product-placement-v2`,
        fashionFactoryNanoBanana: `access-fashion-factory-nano-banana`,
        fashionsFactorySoul: `access-fashion-factory-soul`,
        imageQwenCameraControl: `access-image-qwen-camera-control`,
        clothingCleaner: `access-beat-fit`,
        outfitCollage: `access-outfit-matchcut`,
        viralTransformImage: `access-viral-transform`,
        imageSeedreamV4_5: `access-image-seedream-v4-5`,
        imageSeedreamV5: `access-image-seedream-v5`,
        imageSeedreamV5Pro: `access-image-seedream-v5-pro`,
        imageSeedreamV5Flash: `access-image-seedream-5-0-flash`,
        imageSeedreamV5_5: `access-image-seedream-5-5`,
        imageMinimaxH3Image: `access-image-minimax-h3-image`,
        imageKling4Image: `access-image-kling-image-4-0`,
        nanoBanana2Relight: `access-nano-banana-2-relight`,
        imageOpenaiHazel: `access-image-openai-hazel`,
        imageOpenaiHazelMini: `access-image-openai-hazel-mini`,
        imageGrokImage: `access-image-grok-image`,
        imageIdeogram45: `access-image-ideogram-4-5`,
        imageIdeogram46: `access-image-ideogram-4-6`,
        imageIdeogram45PreciseEdit: `access-image-ideogram-4-5-precise-edit`,
        imageIdeogram46PreciseEdit: `access-image-ideogram-4-6-precise-edit`,
        imageIdeogramVector: `access-image-ideogram-vector`,
        imageRecraftV41: `access-image-recraft-v4-1`,
        imageFlux3Image: `access-image-flux-3-image`,
        imageFlux31Image: `access-image-flux-3-1-image`,
        imageGptImage2_5Flare: `access-image-gpt-image-2-5-flare`,
        imageGptImage2_6: `access-image-gpt-image-2-6`,
        imageGptImage2_5Sunburst: `access-image-gpt-image-2-5-sunburst`,
        imageImagegen2_0: `access-image-imagegen-2-0`,
        imageMs: `access-image-ms`,
        threeDCinematicStudioImage3D: `access-three-d-cinematic-studio-image-3d`,
        imageCinematicStudioImage: `access-image-cinematic-studio-image`,
        imageCinematicStudioSoulLocation: `access-image-cinematic-studio-image`,
        imageNextShotsImage: `access-image-next-shots-image`,
        imageAuto: `access-image-auto`,
        castBuilder: `access-cast-builder`,
        characterSheet: `access-character-sheet`,
        imageBackgroundRemover: `access-image-background-remover`,
        videoBackgroundRemover: `access-video-background-remover`
      };
    }))();
  }
  r(e, {
    a: () => p,
    i: () => u,
    n: () => h,
    r: () => _,
    t: () => d
  });
});
e(`vpn-detected-store-8c0vpbJf`, e => {
  function t(e) {
    return le(a, e);
  }
  function i() {
    a.isModalOpen = true;
  }
  var a;
  var o;
  function s() {
    return (s = n(() => {
      se();
      ce();
      a = q({
        isModalOpen: false
      });
      o = {
        openModal() {
          a.isModalOpen = true;
        },
        closeModal() {
          a.isModalOpen = false;
        }
      };
    }))();
  }
  r(e, {
    i: () => o,
    n: () => i,
    r: () => t,
    t: () => s
  });
});
e(`unlimited-grant-list-ssvswT4g`, e => {
  function t(e, t) {
    return t == null || e == null || !e.length || e.includes(t);
  }
  function i(e, t) {
    for (let n of t == null ? [] : t) {
      if (!e.includes(n)) {
        e.push(n);
      }
    }
  }
  function a() {
    return (a = n(() => {}))();
  }
  r(e, {
    n: () => a,
    r: () => i,
    t: () => t
  });
});
e(`resolve-unlim-submit-sGsAVT0-`, e => {
  var t = i(`unlimited-grant-list-ssvswT4g`);
  var a = i(`unlim-bundle-job-set-types-fnqJHagz`);
  function o(e) {
    var t;
    if ((t = e.getQueryData(pn(null))) == null) {
      return e.getQueryData(pn(undefined));
    } else {
      return t;
    }
  }
  async function s(e, t = `private`) {
    var n;
    await Cr();
    let r = o(e);
    let i = t === `shared` ? r == null ? undefined : r.nextSharedTransitionAtMs : r == null ? undefined : r.nextTransitionAtMs;
    let a = vr([i == null ? null : i]);
    let s = ((n = e.getQueryState(pn(null))) == null ? undefined : n.status) === `error`;
    if (!r || !!s || a === null || i != null && !(i > a)) {
      try {
        let t = await mt(null);
        e.setQueryData(pn(null), t);
      } catch (e) {
        if (!r) {
          throw e;
        }
      }
    }
  }
  function c(e, n) {
    let {
      model: r,
      resolution: i,
      quality: a,
      outputFormat: o,
      dynamicRange: s,
      mode: c,
      duration: l,
      maxDuration: u,
      batchSize: d
    } = n;
    return !!(0, t.t)(e.models, r) && !!(0, t.t)(e.modes, c) && !!(0, t.t)(e.resolutions, i) && !!(0, t.t)(e.qualities, a) && !!(0, t.t)(e.output_formats, o) && !!(0, t.t)(e.dynamic_ranges, s) && !!(0, t.t)(e.durations, l) && (u == null || e.max_duration == null || !(u > e.max_duration)) && (d == null || !(d > 1));
  }
  function l(e, t, n, r = qt(e, n).nowMs) {
    var i;
    return ((i = e == null ? undefined : e.unlimited_settings) == null ? [] : i).filter(e => e.job_set_type === t && _n(e, n, r));
  }
  function u(e, t, n, r, i, a) {
    return l(e, t, r).some(e => c(e, {
      resolution: n,
      mode: i,
      quality: a
    }));
  }
  function d(e, t) {
    return f(e, t) === true;
  }
  function f(e, {
    jobSetType: t,
    coverage: n = {},
    workspaceType: r
  }) {
    let i = o(e);
    if (!i) {
      return;
    }
    let a = Array.isArray(t) ? t : [t];
    let s = qt(i, r);
    let l = i.unlimited_settings.filter(e => a.includes(e.job_set_type) && c(e, n));
    if (l.some(e => _n(e, r, s.nowMs))) {
      return true;
    }
    if (!l.some(e => on(e, r)) && (!s.isPending || !l.some(e => {
      var t;
      let n = Yn(e.start_date);
      return !e.status && n !== null && (s.nowMs === null || n > s.nowMs) && Yn(r === `shared` ? (t = e.team_end_date) == null ? e.end_date : t : e.end_date) !== null;
    }))) {
      return false;
    }
  }
  function p(e) {
    var n;
    if (e.length === 0) {
      return null;
    }
    let r = {
      ...e[0],
      models: [],
      resolutions: [],
      qualities: [],
      output_formats: [],
      dynamic_ranges: [],
      durations: [],
      modes: [],
      max_duration: (n = e[0].max_duration) == null ? null : n
    };
    for (let n of e) {
      for (let e of [`models`, `resolutions`, `qualities`, `output_formats`, `dynamic_ranges`, `durations`, `modes`]) {
        (0, t.r)(r[e], n[e]);
      }
      if (n.max_duration != null && (r.max_duration == null || n.max_duration > r.max_duration)) {
        r.max_duration = n.max_duration;
      }
    }
    return r;
  }
  function m(e, t, {
    model: n,
    resolution: r
  } = {}) {
    let i = o(e);
    let a = [...new Set([...l(i, t, `private`), ...l(i, t, `shared`)])].filter(e => n == null || e.models.length === 0 || e.models.includes(n));
    let s = r == null ? a : a.filter(e => c(e, {
      resolution: r
    }));
    return p(s.length > 0 ? s : a);
  }
  function h(e, {
    regularJobSetType: t,
    requestedUseUnlim: n,
    requestedResolution: r,
    requestedMode: i,
    requestedQuality: s,
    workspaceType: c
  }) {
    if (!n) {
      return {
        jobSetType: t,
        substituted: false
      };
    }
    let l = a.t[t];
    if (!l) {
      return {
        jobSetType: t,
        substituted: false
      };
    }
    let d = o(e);
    if (u(d, t, r, c, i, s)) {
      return {
        jobSetType: t,
        substituted: false
      };
    } else if (u(d, l, r, c, i, s)) {
      return {
        jobSetType: l,
        substituted: true
      };
    } else {
      return {
        jobSetType: t,
        substituted: false
      };
    }
  }
  function g() {
    return (g = n(() => {
      Wt();
      ir();
      St();
      a.i();
    }))();
  }
  r(e, {
    a: () => d,
    i: () => g,
    n: () => s,
    o: () => f,
    r: () => m,
    s: () => h,
    t: () => c
  });
});
e(`business-unlim-cache-QpA80NcA`, e => {
  function t(e) {
    return [e, Di, `business-unlim`, `state`];
  }
  function i(e, n) {
    if (e) {
      Kr().setQueryData(t(e), n);
    }
  }
  function a(e) {
    if (e) {
      Kr().invalidateQueries({
        queryKey: t(e)
      });
    }
  }
  function o() {
    var e;
    if ((e = Kr().getQueryCache().findAll({
      predicate: e => {
        let t = e.queryKey;
        return Array.isArray(t) && t.at(-2) === `business-unlim` && t.at(-1) === `state`;
      }
    }).sort((e, t) => t.state.dataUpdatedAt - e.state.dataUpdatedAt)[0]) == null) {
      return undefined;
    } else {
      return e.state.data;
    }
  }
  function s() {
    return (s = n(() => {
      Oi();
      Dr();
    }))();
  }
  r(e, {
    a: () => i,
    i: () => a,
    n: () => o,
    r: () => s,
    t: () => t
  });
});
e(`unlimited-not-allowed-message-inHQBsLN`, e => {
  var t = i(`resolve-unlim-submit-sGsAVT0-`);
  var a = i(`business-unlim-cache-QpA80NcA`);
  function o(e) {
    if (e) {
      return {
        id: `cKSIBi`,
        values: {
          domain: e
        }
      };
    } else {
      return {
        id: `mGu0qe`
      };
    }
  }
  function s({
    reason: e,
    canAct: t,
    coveredDomain: n
  }) {
    if (e === `member_domain_not_verified`) {
      return o(n);
    } else if (t) {
      return l;
    } else {
      return u;
    }
  }
  function c(e) {
    var t;
    var n;
    var r;
    var i;
    let o = (t = (0, a.n)()) == null ? undefined : t.verification;
    return {
      reason: e,
      canAct: (n = o == null ? undefined : o.canAct) != null && n,
      coveredDomain: (r = (i = o == null ? undefined : o.coveredDomain) == null ? o == null ? undefined : o.verifiedDomains[0] : i) == null ? null : r
    };
  }
  var l;
  var u;
  function d() {
    return (d = n(() => {
      a.r();
      l = {
        id: `i_et8g`
      };
      u = {
        id: `EEnJ3j`
      };
    }))();
  }
  function f(e) {
    if (e.max_duration == null) {
      if (e.durations.length > 0) {
        return Math.max(...e.durations);
      } else {
        return null;
      }
    } else {
      return e.max_duration;
    }
  }
  function p(e) {
    if (!e) {
      return h;
    }
    let t = f(e);
    let n = e.resolutions.length > 0 ? e.resolutions.join(`/`) : null;
    if (n && t != null) {
      return {
        id: `IBOhDj`,
        values: {
          resolutions: n,
          seconds: t
        }
      };
    } else if (n) {
      return {
        id: `LJUFBZ`,
        values: {
          resolutions: n
        }
      };
    } else if (t == null) {
      return h;
    } else {
      return {
        id: `KZFbH0`,
        values: {
          seconds: t
        }
      };
    }
  }
  function m(e) {
    if (e.jobSetType) {
      return p((0, t.r)(Kr(), e.jobSetType, {
        model: e.model,
        resolution: e.resolution
      }));
    } else {
      return h;
    }
  }
  var h;
  function g() {
    return (g = n(() => {
      t.i();
      Dr();
      h = {
        id: `j_SvA8`
      };
    }))();
  }
  r(e, {
    a: () => s,
    i: () => d,
    n: () => m,
    r: () => c,
    t: () => g
  });
});
e(`capture-fetch-failure-Xg_2FCeN`, e => {
  function t() {
    var e;
    var t;
    if (!Rr || typeof navigator > `u`) {
      return null;
    }
    let n = navigator;
    let r = (e = (t = n.connection) == null ? n.mozConnection : t) == null ? n.webkitConnection : e;
    return {
      online: navigator.onLine,
      user_agent: navigator.userAgent,
      language: navigator.language,
      platform: navigator.platform,
      connection: r ? {
        effectiveType: r.effectiveType,
        downlink: r.downlink,
        rtt: r.rtt,
        saveData: r.saveData,
        type: r.type
      } : undefined
    };
  }
  function i(e) {
    return !!e && typeof e == `object` && !!e[s];
  }
  function a(e) {
    if (e && typeof e == `object`) {
      try {
        e[s] = true;
      } catch (e) {}
    }
  }
  function o(e, n) {
    var r;
    var i;
    let o = t();
    let s = e instanceof Error ? e.name : typeof e;
    let c = e instanceof Error ? e.message : String(e);
    Nr(e, {
      level: `error`,
      tags: {
        error_type: `job_submit_error`,
        job_type: n.jobType,
        failure_kind: `fetch_network_failure`,
        online: (o == null ? undefined : o.online) == null ? `unknown` : String(o.online),
        effective_type: (r = o == null || (i = o.connection) == null ? undefined : i.effectiveType) == null ? `unknown` : r
      },
      contexts: {
        request: {
          url: n.url,
          method: n.method,
          body_size_bytes: n.bodySize,
          elapsed_ms: n.elapsedMs
        },
        ...(o && {
          network: {
            ...o
          }
        })
      },
      extra: {
        job_type: n.jobType,
        request_url: n.url,
        request_method: n.method,
        request_body_size: n.bodySize,
        elapsed_ms: n.elapsedMs,
        online: o == null ? undefined : o.online,
        user_agent: o == null ? undefined : o.user_agent,
        language: o == null ? undefined : o.language,
        platform: o == null ? undefined : o.platform,
        connection: o == null ? undefined : o.connection,
        params: n.params,
        error_name: s,
        error_message: c
      }
    });
    a(e);
  }
  var s;
  function c() {
    return (c = n(() => {
      pr();
      ui();
      s = `__fetchFailureCaptured`;
    }))();
  }
  r(e, {
    i: () => i,
    n: () => c,
    r: () => a,
    t: () => o
  });
});
e(`get-video-size-86rJyY2B`, e => {
  async function t(e) {
    return new Promise((t, n) => {
      let r = document.createElement(`video`);
      r.preload = `metadata`;
      r.onloadedmetadata = () => {
        t({
          width: r.videoWidth,
          height: r.videoHeight,
          duration: r.duration
        });
      };
      r.onerror = () => {
        n(new a(r.error));
      };
      r.src = e;
    });
  }
  var i;
  var a;
  function o() {
    return (o = n(() => {
      i = {
        1: `MEDIA_ERR_ABORTED`,
        2: `MEDIA_ERR_NETWORK`,
        3: `MEDIA_ERR_DECODE`,
        4: `MEDIA_ERR_SRC_NOT_SUPPORTED`
      };
      a = class extends Error {
        constructor(e) {
          var t;
          var n;
          let r = (t = e == null ? undefined : e.code) == null ? null : t;
          let a = r === null ? `unknown` : (n = i[r]) == null ? `code ${r}` : n;
          let o = e != null && e.message ? `${a}: ${e.message}` : a;
          super(`Failed to get video dimensions (${o})`);
          this.name = `VideoMetadataError`;
          this.code = r;
        }
        get isUnsupportedFormat() {
          return this.code === 3 || this.code === 4;
        }
      };
    }))();
  }
  r(e, {
    n: () => t,
    r: () => o,
    t: () => a
  });
});
e(`use-job-error-handler-u_jAmhQa`, e => {
  var t = i(`toast-f6ehx3ws`);
  var a = i(`use-consent-required-error-handler-jI0_uGWk`);
  var o = i(`input-media-status-probe-uYxku0_v`);
  var s = i(`silient-error-7peE5FrS`);
  var c = i(`image-product-plans-zpb9SDk1`);
  var l = i(`vpn-detected-store-8c0vpbJf`);
  var u = i(`unlimited-not-allowed-message-inHQBsLN`);
  var d = i(`capture-fetch-failure-Xg_2FCeN`);
  var f = i(`help-center-link-oel2apkZ`);
  var p = i(`get-video-size-86rJyY2B`);
  function m(e, t = 0) {
    if (t > 5 || !e || typeof e != `object`) {
      return null;
    }
    let n = e;
    if (n.error_type === `batch_size_not_allowed`) {
      let e = n.max_batch_size;
      if (typeof e == `number` && Number.isInteger(e) && e >= 1 && e <= 4) {
        return e;
      } else {
        return 1;
      }
    }
    for (let r of [`responseBody`, `data`, `issues`, `detail`]) {
      let i = n[r];
      if (i && typeof i == `object` && i !== e) {
        let e = m(i, t + 1);
        if (e !== null) {
          return e;
        }
      }
    }
    return null;
  }
  function h(e) {
    if (e <= 1 || _ || typeof window > `u`) {
      return false;
    }
    try {
      if (window.localStorage.getItem(g)) {
        return false;
      }
      window.localStorage.setItem(g, `1`);
    } catch (e) {}
    _ = true;
    return true;
  }
  var g;
  var _;
  function v() {
    return (v = n(() => {
      g = `hf:kling-4-batch-notice:v1`;
      _ = false;
    }))();
  }
  function x() {
    K.warning(<t.t title={<V id={`6hyxlR`} />} actions={<_Component href={`/me/settings/subscription`} className={`text-caption-l font-normal text-text-secondary underline`}><V id={`oiy_pa`} /></_Component>} />, {
      toastId: `subscription-renewal-failed`
    });
  }
  var S;
  function C() {
    return (C = n(() => {
      t.n();
      H();
      $r();
      oe();
      S = G();
    }))();
  }
  function w(e) {
    if (e instanceof jt) {
      return e.responseStatus === 403;
    } else {
      return e instanceof TypeError;
    }
  }
  function T(e) {
    if (e instanceof jt) {
      return {
        request: {
          method: `POST`
        },
        response: {
          status: e.responseStatus
        }
      };
    }
    if (e instanceof Gn) {
      return {
        request: {
          method: `POST`
        },
        response: {
          status: 422
        }
      };
    }
    let {
      cause: t,
      status: n
    } = e;
    return {
      request: {
        method: `POST`
      },
      response: {
        status: [t == null ? undefined : t.status, n].find(e => typeof e == `number`)
      }
    };
  }
  function E() {
    let e = R();
    let {
      _: t,
      i18n: n
    } = L();
    let r = Jr();
    let i = (0, a.n)();
    return (0, D.useCallback)((a, h, g, _) => {
      let v = m(h);
      if (v !== null) {
        zt.batchSize = v;
        e.setQueriesData({
          queryKey: [`kling-4-credit-quote`]
        }, e => e && {
          ...e,
          max_batch_size: v
        });
        if (_ == null || !_.disableToast) {
          K.info(t({
            id: `GD-h_T`
          }), {
            toastId: `kling-4-batch-unavailable`
          });
        }
        return true;
      }
      if (bn(h, i)) {
        return true;
      }
      if (h instanceof ct) {
        Re(h);
        return true;
      }
      if (h instanceof Ge) {
        if (_ == null || !_.disableToast) {
          K.warning(t({
            id: `5mxpdA`
          }), {
            toastId: `impersonation-blocked`
          });
        }
        return true;
      }
      if (li(h)) {
        var y;
        if (_ == null || !_.disableToast) {
          ((y = _ == null ? undefined : _.onError) == null ? K.warning : y)(n._(Ht));
        }
        wn(`job-submit:${a}`);
        return true;
      }
      if (!(0, d.i)(h) && !(h instanceof vn) && !(h instanceof hn) && !(h instanceof Te)) {
        let e = T(h);
        Fr(h, {
          jobType: a,
          ...e
        });
      }
      if (w(h)) {
        Wi(`job-submit:${a}`);
      }
      if (h instanceof s.t) {
        return true;
      }
      if (Nt.is(h)) {
        var S;
        var C;
        let e = g;
        if (e != null && (S = e.contextExtension) != null && S.useUnlim || e != null && (C = e.params) != null && C.use_unlim) {
          h.isUnlimited = true;
        }
      }
      if (h instanceof Mi) {
        (0, c.t)(h.product);
        return true;
      }
      if (h instanceof Te) {
        _e(h.eventDetail);
        return true;
      }
      if (h instanceof _r) {
        var E;
        if (_ == null || !_.disableToast) {
          ((E = _ == null ? undefined : _.onError) == null ? K.warning : E)(h.message);
        }
        return true;
      }
      if (h instanceof lr) {
        var O;
        if (_ == null || !_.disableToast) {
          ((O = _ == null ? undefined : _.onError) == null ? K.warning : O)(h.message);
        }
        return true;
      }
      if (h instanceof rr) {
        var k;
        if (_ == null || !_.disableToast) {
          ((k = _ == null ? undefined : _.onError) == null ? K.warning : k)(h.message);
        }
        return true;
      }
      if (h instanceof dn) {
        var A;
        if (_ == null || !_.disableToast) {
          ((A = _ == null ? undefined : _.onError) == null ? K.warning : A)(t({
            id: `U2IJJR`
          }));
        }
        return true;
      }
      if (h instanceof On) {
        var j;
        if (_ == null || !_.disableToast) {
          ((j = _ == null ? undefined : _.onError) == null ? K.warning : j)(t({
            id: `B-T5Of`
          }));
        }
        return true;
      }
      if (h instanceof ft || h instanceof st) {
        r.push(`/auth?rp=${ii()}`);
        return true;
      }
      if (ki.isSuspendedUserError(h)) {
        r.push(`/reactivate`);
        return true;
      }
      if (ki.isBlockedUserError(h)) {
        r.push(`/blocked`);
        return true;
      }
      if (h instanceof Fe) {
        var M;
        if (_ == null || !_.disableToast) {
          ((M = _ == null ? undefined : _.onError) == null ? K.warning : M)(n._((0, u.n)(h.context)));
        }
        return true;
      }
      if (h instanceof Ct) {
        var N;
        if (_ == null || !_.disableToast) {
          ((N = _ == null ? undefined : _.onError) == null ? K.warning : N)(n._((0, u.a)((0, u.r)(h.reason))));
        }
        return true;
      }
      if (h instanceof gt) {
        if (_ == null || !_.disableToast) {
          x();
        }
        return true;
      }
      if (h instanceof Ae) {
        if (_ == null || !_.disableToast) {
          Bi();
        }
        return true;
      }
      if (h instanceof Se) {
        if (_ == null || !_.disableToast) {
          (0, o.s)(() => {
            var e;
            ((e = _ == null ? undefined : _.onError) == null ? K.warning : e)(t({
              id: `7mqvAl`
            }), {
              toastId: `job-in-progress`
            });
          }, undefined, _ == null ? undefined : _.onError);
        }
        return true;
      }
      if (h instanceof vn) {
        return true;
      }
      if (h instanceof Sr) {
        var P;
        if (_ == null || !_.disableToast) {
          ((P = _ == null ? undefined : _.onError) == null ? K.error : P)(h.message, {
            toastId: h.key
          });
        }
        return true;
      }
      let F = h;
      if (si(F)) {
        if (_ == null || !_.disableToast) {
          xi(h, _ != null && _.onError ? n : undefined, _ == null ? undefined : _.onError);
        }
        return true;
      }
      if (Vr(F)) {
        if (_ == null || !_.disableToast) {
          sr(h, _ != null && _.onError ? n : undefined, _ == null ? undefined : _.onError);
        }
        return true;
      }
      if (h instanceof Fi) {
        ji({
          error: h
        });
      }
      if (h instanceof ze) {
        (0, l.n)();
        return true;
      }
      if (h instanceof s.r) {
        var I;
        if (_ == null || !_.disableToast) {
          ((I = _ == null ? undefined : _.onError) == null ? K.warning : I)(t({
            id: `qGBulj`
          }));
        }
        return true;
      }
      if (h instanceof p.t) {
        var L;
        if (_ == null || !_.disableToast) {
          ((L = _ == null ? undefined : _.onError) == null ? K.warning : L)(h.isUnsupportedFormat ? t({
            id: `DScwk8`
          }) : t({
            id: `yU_uoz`
          }), {
            toastId: `video-metadata-error`
          });
        }
        return true;
      }
      if (h instanceof jt) {
        if (_ == null || !_.disableToast) {
          let e = t({
            id: `qny5F6`
          });
          if (_ != null && _.onError) {
            _.onError(e);
          } else {
            K.warning((0, D.createElement)(`span`, null, e, ` `, (0, D.createElement)(f.n, {
              href: `/creator-hub/help-center/troubleshooting/generation-is-stuck-or-failed`
            })));
          }
        }
        return true;
      }
      if (h instanceof at || h instanceof Mn && b(h.message)) {
        (0, o.n)({
          silent: _ == null ? undefined : _.disableToast,
          onError: _ == null ? undefined : _.onError
        });
        return true;
      } else {
        Ri(`private`, {
          scope: a,
          error: h,
          onError: _ == null ? undefined : _.onError
        });
        return true;
      }
    }, [e, i, n, r, t]);
  }
  var D;
  function O() {
    return (O = n(() => {
      un();
      Pn();
      o.r();
      Xt();
      Ie();
      $e();
      Pe();
      pt();
      Je();
      Ni();
      Xe();
      Ee();
      Bn();
      s.i();
      rn();
      tn();
      s.n();
      wt();
      yt();
      ye();
      yn();
      lt();
      c.r();
      it();
      zi();
      et();
      We();
      Ai();
      l.t();
      v();
      u.i();
      u.t();
      yi();
      Gi();
      jr();
      Zn();
      Qr();
      Wr();
      mr();
      d.n();
      ui();
      Er();
      f.r();
      p.r();
      y();
      H();
      ne();
      oi();
      D = W();
      oe();
      Ii();
      C();
      a.t();
    }))();
  }
  r(e, {
    i: () => v,
    n: () => E,
    r: () => h,
    t: () => O
  });
});
e(`download-qGYZmsm7`, e => {
  var t;
  var i;
  function a() {
    return (a = n(() => {
      u();
      t = G();
      const Component2 = `path`;
      i = c(24)(<Component2 fillRule={`evenodd`} clipRule={`evenodd`} d={`M12 3C12.2761 3 12.5 3.22386 12.5 3.5V12.7929L15.6464 9.64645C15.8417 9.45118 16.1583 9.45118 16.3536 9.64645C16.5488 9.84171 16.5488 10.1583 16.3536 10.3536L12.3536 14.3536C12.1583 14.5488 11.8417 14.5488 11.6464 14.3536L7.64645 10.3536C7.45118 10.1583 7.45118 9.84171 7.64645 9.64645C7.84171 9.45118 8.15829 9.45118 8.35355 9.64645L11.5 12.7929V3.5C11.5 3.22386 11.7239 3 12 3ZM4 14.5C4.27614 14.5 4.5 14.7239 4.5 15V18C4.5 18.8284 5.17157 19.5 6 19.5H18C18.8284 19.5 19.5 18.8284 19.5 18V15C19.5 14.7239 19.7239 14.5 20 14.5C20.2761 14.5 20.5 14.7239 20.5 15V18C20.5 19.3807 19.3807 20.5 18 20.5H6C4.61929 20.5 3.5 19.3807 3.5 18V15C3.5 14.7239 3.72386 14.5 4 14.5Z`} fill={`currentColor`} />);
    }))();
  }
  r(e, {
    n: () => a,
    t: () => i
  });
});
e(`download-from-url-_tFoB2ix`, e => {
  function t(e) {
    var t;
    return ((t = (e.headers.get(`Content-Disposition`) || ``).match(/filename="?([^"]+)"?/)) == null ? undefined : t[1]) || undefined;
  }
  function i() {
    return (i = n(() => {}))();
  }
  function a(e) {
    var t;
    let n = (t = e.split(/[?#]/, 1)[0]) == null ? e : t;
    let r = n.slice(n.lastIndexOf(`/`) + 1);
    try {
      return decodeURIComponent(r);
    } catch (e) {
      return r;
    }
  }
  function o() {
    return (o = n(() => {}))();
  }
  function s(e) {
    var t;
    let n = (t = a(e).split(/[?#]/)[0]) == null ? `` : t;
    let r = n.lastIndexOf(`.`);
    if (r <= 0 || r === n.length - 1) {
      return null;
    } else {
      return n.slice(r + 1).toLowerCase();
    }
  }
  function c(e, t) {
    var n;
    var r;
    var i;
    var a;
    let o = (n = (r = e.split(`;`)[0]) == null ? undefined : r.trim().toLowerCase()) == null ? `` : n;
    if ((i = (a = f[o]) == null ? s(t) : a) == null) {
      return `bin`;
    } else {
      return i;
    }
  }
  function l(e, n, r, i) {
    if (i.filename) {
      return i.filename;
    }
    if (i.filenameBase) {
      let t = c(n.type || e.headers.get(`Content-Type`) || ``, r);
      let a = i.filenameBase.toLowerCase();
      if (a.endsWith(`.${t}`) || t === `jpg` && a.endsWith(`.jpeg`)) {
        return i.filenameBase;
      } else {
        return `${i.filenameBase}.${t}`;
      }
    }
    return t(e) || a(r) || `download`;
  }
  async function u(e, t = {}) {
    let {
      retries: n = 3,
      backoffMs: r = 500
    } = t;
    for (let i = 1; i <= n; i++) {
      try {
        let n = await fetch(e, {
          mode: `cors`,
          cache: `reload`,
          redirect: `follow`
        });
        if (!n.ok) {
          throw Error(`HTTP ${n.status}`);
        }
        let r = await n.blob();
        let i = l(n, r, e, t);
        aa(r, {
          filename: i
        });
        return;
      } catch (t) {
        console.error(`Download attempt ${i} failed:`, t);
        if (i === n) {
          throw new d(`Could not download ${e}`, {
            cause: t
          });
        }
        await new Promise(e => setTimeout(e, r * 2 ** (i - 1)));
      }
    }
  }
  var d;
  var f;
  function p() {
    return (p = n(() => {
      d = class extends Error {
        constructor(...e) {
          super(...e);
          this.name = `DownloadError`;
        }
      };
      f = {
        "image/png": `png`,
        "image/jpeg": `jpg`,
        "image/webp": `webp`,
        "image/gif": `gif`,
        "image/avif": `avif`,
        "image/svg+xml": `svg`,
        "video/mp4": `mp4`,
        "video/webm": `webm`,
        "video/quicktime": `mov`,
        "audio/mpeg": `mp3`,
        "audio/wav": `wav`,
        "audio/mp4": `m4a`
      };
    }))();
  }
  r(e, {
    a: () => t,
    c: () => o,
    i: () => c,
    n: () => u,
    o: () => i,
    r: () => p,
    s: () => a,
    t: () => d
  });
});
e(`avatar-form-actions-WJrdeKBg`, e => {
  var t = i(`avatar-form-state-UELn0gTg`);
  var a;
  var o;
  function s() {
    return (s = n(() => {
      se();
      a = {
        inputImageMedia: null,
        inputAudioMedia: null,
        input_video: null
      };
      o = q(a);
    }))();
  }
  var c;
  function l() {
    return (l = n(() => {
      s();
      pr();
      t.n();
      c = {
        setAvatar: (e, n) => {
          t.t.startFrameImage = e;
          t.t.mode = `avatar`;
        },
        setUseNag: e => {
          t.t.use_nag = e;
        },
        setAvatarPresetName: e => {
          t.t.avatarPresetName = e;
        },
        setSkeletonId: e => {
          t.t.skeletonId = e;
        },
        setMode: e => {
          t.t.mode = e;
        },
        setPresetChunksCount: e => {
          t.t.preset_chunks_count = e;
        },
        setEnableColorAligning: e => t.t.colorAligning = e,
        setEnableColorStrength: e => t.t.colorMatchingStrength = e,
        setMotionId: e => t.t.motionId = e,
        setFrames: e => t.t.frames = e,
        setQuality: e => t.t.quality = e,
        setMixMotion: e => t.t.mixMotion = e,
        initSingleMotion: e => {
          t.t.motionId = e;
          t.t.mixMotion = null;
        },
        initMixMotion: (e, n) => {
          t.t.mixMotion = {
            first_motion_id: e,
            first_strength: n,
            second_motion_id: undefined,
            second_strength: undefined
          };
        },
        setFirstMotion: e => {
          if (t.t.mixMotion) {
            t.t.mixMotion.first_motion_id = e;
          }
        },
        setFirstStrength: e => {
          if (t.t.mixMotion) {
            t.t.mixMotion.first_strength = e;
          }
        },
        setSecondMotion: e => {
          if (t.t.mixMotion) {
            t.t.mixMotion.second_motion_id = e;
          }
        },
        setSecondStrength: e => {
          if (t.t.mixMotion) {
            t.t.mixMotion.second_strength = e;
          }
        },
        copyParams: e => {
          let {
            quality: t
          } = e.params;
          if (t) {
            c.setQuality(t);
          }
        },
        setPrompt: e => t.t.prompt = e,
        setStartFrame: e => {
          if (Rr) {
            o.inputImageMedia = null;
          }
          t.t.startFrameImage = e;
          t.t.inputVideoJob = null;
        },
        resetStartFrame: () => {
          if (Rr) {
            o.inputImageMedia = null;
          }
          t.t.startFrameImage = null;
        },
        setInputVideoJob: e => {
          t.t.startFrameImage = null;
          t.t.inputVideoJob = e;
        },
        setSeed: e => t.t.seed = e,
        setSeedAuto: e => t.t.seedAuto = e,
        setEnhance: e => t.t.enhance = e,
        setAudioId: e => {
          var n;
          if (Rr && (o == null || (n = o.inputAudioMedia) == null ? undefined : n.id) !== e) {
            o.inputAudioMedia = null;
          }
          return t.t.inputAudio = e;
        },
        resetAudioId: () => {
          c.setAudioId(null);
        },
        setTCache: e => t.t.tCache = e,
        setAudioScale: e => t.t.audioScale = e,
        setSteps: e => t.t.steps = e,
        setGuideScale: e => t.t.guideScale = e,
        setSampleShift: e => t.t.sampleShift = e,
        setAudioGuideScale: e => t.t.audioGuideScale = e
      };
    }))();
  }
  r(e, {
    i: () => s,
    n: () => l,
    r: () => o,
    t: () => c
  });
});
e(`spech-product-definitions-GBmfXE8L`, e => {
  var t = i(`open-paywall-pE5xl-v4`);
  var a = i(`plans-trqRl5JV`);
  var o = i(`use-subscriptions-v2-query-2dgL8wPG`);
  function s(e, t) {
    return ea.isEqualOrHigherPlans(e, d[t]);
  }
  function c(e) {
    (0, t.n)({
      reason: f[e]
    });
  }
  function l(e) {
    (0, o.o)();
    let {
      promise: t,
      isLoading: n
    } = ln();
    return {
      tryPass: (0, u.useCallback)(async () => {
        try {
          let n = await t;
          if (!n) {
            throw Error(`no user`);
          }
          if (n.workspace_type === `shared` || s(n.plan_type, e)) {
            return true;
          }
          throw Error(`guard fail`);
        } catch (t) {
          c(e);
          return false;
        }
      }, [e, t]),
      isGuardPreparing: n
    };
  }
  var u;
  var d;
  var f;
  var p;
  function m() {
    return (m = n(() => {
      t.t();
      a.n();
      ta();
      St();
      o.n();
      u = W();
      d = {
        avatarGen: a.i,
        speechGen: a.i,
        outOfSpeechGen: a.i
      };
      f = {
        avatarGen: `avatar`,
        speechGen: `speech`,
        outOfSpeechGen: `out-of-credits-speech`
      };
      p = {
        avatar: `avatarGen`,
        speech: `speechGen`,
        "out-of-credits-speech": `outOfSpeechGen`
      };
    }))();
  }
  r(e, {
    a: () => l,
    i: () => d,
    n: () => s,
    r: () => p,
    t: () => m
  });
});
e(`catalog-helpers-5KHmGNFk`, e => {
  function t(e) {
    if (e) {
      return e.charAt(0).toUpperCase() + e.slice(1);
    } else {
      return `No plan`;
    }
  }
  function i(e) {
    return a[e];
  }
  var a;
  function o() {
    return (o = n(() => {
      a = {
        low: `low`,
        mid: `medium`,
        high: `high`
      };
    }))();
  }
  r(e, {
    n: () => t,
    r: () => o,
    t: () => i
  });
});
e(`input-audio-meta-UufuK1P2`, e => {
  function t(e) {
    return [`chunked`, `chunk_failed`, `completed`, `conv_failed`, `failed`, `uploaded`].includes(e);
  }
  function i(e) {
    return e === `completed` || e === `uploaded` || e === `chunked`;
  }
  function a(e) {
    return e === `converting` || e === `conv_failed`;
  }
  function o() {
    return (o = n(() => {}))();
  }
  r(e, {
    i: () => i,
    n: () => a,
    r: () => t,
    t: () => o
  });
});
e(`audio-clip-sample-range-MHZ3WfYo`, e => {
  function t(e, t, n) {
    let r = Math.min(Math.max(0, Math.floor(t * e.sampleRate)), e.length);
    let a = Math.min(Math.floor(n * e.sampleRate), e.length);
    let o = a - r;
    if (!(o > 0)) {
      throw new i();
    }
    return {
      startSample: r,
      endSample: a,
      frameCount: o
    };
  }
  var i;
  function a() {
    return (a = n(() => {
      i = class extends Error {
        constructor() {
          super(`Selected audio range has no decoded samples`);
          this.name = `EmptyAudioClipError`;
        }
      };
    }))();
  }
  r(e, {
    n: () => a,
    t: () => t
  });
});
e(`job-generate-btn-a8XX2Ie6`, e => {
  var a = i(`use-format-number-KzIl9EFy`);
  var o = i(`star-2-5ZC0SIYK`);
  var s;
  var c;
  var u;
  var d;
  var f;
  var m;
  function h() {
    return (h = n(() => {
      Oe();
      a.t();
      l();
      o.i();
      fr();
      ni();
      g();
      H();
      Ci();
      s = t(B());
      c = t(W());
      u = G();
      d = {};
      const Component3 = `path`;
      const Component4 = `path`;
      const Component5 = `svg`;
      f = <Component5 className={`animate-spin`} width={`18`} height={`18`} viewBox={`0 0 18 18`} fill={`none`} xmlns={`http://www.w3.org/2000/svg`}><Component3 d={`M15.75 9C15.75 12.7279 12.7279 15.75 9 15.75C5.27208 15.75 2.25 12.7279 2.25 9C2.25 5.27208 5.27208 2.25 9 2.25C12.7279 2.25 15.75 5.27208 15.75 9Z`} stroke={`black`} strokeOpacity={`0.3`} strokeWidth={`2`} /><Component4 d={`M15.75 9C15.75 12.7279 12.7279 15.75 9 15.75`} stroke={`#131517`} strokeWidth={`2`} /></Component5>;
      m = ({
        children: e,
        isLoading: t = false,
        allowClickWhileLoading: n = false,
        isDisabled: r = false,
        credits: i,
        oldCredits: l,
        creditsLoadingPhase: m,
        isUnlimited: h = false,
        isFree: g = false,
        freeText: _,
        className: y,
        model: b,
        size: x = `lg`,
        isApproximate: S = false,
        freeCredits: C,
        freeGens: w,
        textFreeCreditsLeft: T,
        textNoFreeCreditsLeft: E,
        isBoostEnabled: D = false,
        boostCreditsLeft: O = 0,
        subLabel: k,
        marketing: A = false,
        ...j
      }) => {
        let {
          _: M
        } = L();
        let N = (0, a.n)();
        const Component6 = `span`;
        let P = (0, c.useMemo)(() => m === `idle` ? null : m === `first-loading` || m === `refetch` ? f : typeof i == `number` ? <Component6 translate={`no`}>{xr(i, b)}</Component6> : i, [i, m, b]);
        let F = () => {
          if (h) {
            const Component7 = `div`;
            return <Component7 className={`flex items-center text-caption-m py-0.5 px-1.5 rounded-sm text-base-inverted bg-surface-secondary/10`}><V id={`NIuIk1`} /></Component7>;
          }
          if (g) {
            let e = m == null || m === `ready` ? i : null;
            const Component8 = `span`;
            const Component9 = `span`;
            const Component10 = `div`;
            const Component11 = `div`;
            return <Component11 className={`flex items-center gap-1`}>{e != null && <u.Fragment><o.t /><Component9 className={`relative opacity-50`} translate={`no`}>{typeof e == `number` ? xr(e, b) : e}<Component8 className={`absolute left-[-2px] right-[-2px] top-1/2 border-t-[1.5px] border-current rotate-30`} /></Component9></u.Fragment>}<Component10 className={`text-xxs-medium rounded-sm text-base-inverted bg-surface-secondary/10 px-1.5 py-1`}>{_ || M({
                  id: `2POOFK`
                })}</Component10></Component11>;
          }
          if (P != null) {
            if (l != null) {
              const Component12 = `span`;
              const Component13 = `span`;
              const Component14 = `div`;
              return <Component14 className={`flex items-center gap-1`}><o.t /><Component13 className={`relative opacity-50`} translate={`no`}>{xr(l, b)}<Component12 className={`absolute left-[-2px] right-[-2px] top-1/2 border-t-[1.5px] border-current rotate-30`} /></Component13>{P}</Component14>;
            }
            if (d[b]) {
              var e;
              const Component15 = `span`;
              const Component16 = `div`;
              return <Component16 className={`flex items-center gap-0.5`}><o.t /><Component15 className={`line-through opacity-50`} translate={`no`}>{Math.ceil(Number(i) / (1 - ((e = d[b]) == null ? 0 : e) / 100))}</Component15>{P}</Component16>;
            }
            const Component17 = `div`;
            return <Component17 className={`flex items-center gap-0.5`}>{S ? `~` : D ? <_Component2 className={`size-4`} /> : <o.t />}{P}</Component17>;
          }
          return null;
        };
        const Component18 = `span`;
        const Component19 = `div`;
        const Component20 = `div`;
        const Component21 = `span`;
        const Component22 = `div`;
        const Component23 = `div`;
        const Component24 = `span`;
        const Component25 = `div`;
        const Component26 = `button`;
        let I = <Component26 type={`button`} className={(0, s.default)(`gap-2 transition-transform duration-200 active:scale-97`, A ? `q-button q-button-marketing-primary q-button-lg` : or({
          size: x,
          variant: `primary`
        }), D || k != null || !h && w != null && w > 0 ? `!h-auto py-2.5!` : ``, y)} {...j} disabled={t && !n || r || j.disabled} onClick={e => {
          var t;
          var n;
          qe(h || g || (w == null ? 0 : w) > 0 ? 0 : typeof i == `number` ? i : undefined);
          if ((t = j.onPress) != null) {
            t.call(j, e);
          }
          if ((n = j.onClick) != null) {
            n.call(j, e);
          }
        }}>{t ? <_Component3 className={`animate-spin`} /> : !h && w != null && w > 0 ? <Component19 className={`flex flex-col items-center`}>{e}<Component18 className={`text-[10px] opacity-70 text-base-inverted font-bold text-sm text-wrap`}><V id={`JIYnJr`} values={{
                freeGens: w
              }} /></Component18></Component19> : D ? <Component22 className={`flex flex-col items-center`}><Component20 className={`flex items-center gap-1`}>{e}{F()}</Component20><Component21 className={`text-[10px] opacity-70 text-base-inverted font-bold text-wrap`}><V id={`8kizyY`} values={{
                0: N(O)
              }} /></Component21></Component22> : k == null ? <u.Fragment>{e}{F()}</u.Fragment> : <Component25 className={`flex flex-col items-center`}><Component23 className={`flex items-center gap-1`}>{e}{F()}</Component23><Component24 className={`text-[10px] opacity-70 text-base-inverted font-normal tracking-wide text-wrap`}>{k}</Component24></Component25>}</Component26>;
        if (typeof C == `number`) {
          let e = C > 0 ? T == null ? M({
            id: `1vbkf4`,
            values: {
              0: C.toFixed(0)
            }
          }) : T : E == null ? M({
            id: `y9urnt`
          }) : E;
          return <_Component4 tooltip={e} placement={`top`} className={`hidden md:block`}>{I}</_Component4>;
        }
        return I;
      };
    }))();
  }
  r(e, {
    n: () => h,
    r: () => d,
    t: () => m
  });
});
e(`job-api-2X4ecg1I`, e => {
  var t;
  function i() {
    return (i = n(() => {
      t = {
        suggestionInModal: false,
        smartClustering: true,
        tracing: false,
        rag: false,
        reader: false,
        promptVersionController: false
      };
    }))();
  }
  async function a(e) {
    await hi.post(`/job-sets/${qr(e)}/hide`);
  }
  async function o({
    jobSetId: e,
    maxAttempts: t = 10
  }) {
    await gi(() => a(e), {
      maxRetries: t - 1,
      delayMs: e => (e + 1) ** 2 * 1000
    });
  }
  async function s(e, t) {
    var n;
    let r = ai((n = br()) == null ? `` : n);
    let i = await fetch(Jn(`/job-sets/${qr(e)}`), {
      signal: t == null ? undefined : t.signal,
      headers: r
    });
    if (!i.ok) {
      throw Error(`Failed to fetch JobSet with id ${e}: ${i.status} ${i.statusText}`);
    }
    return i.json();
  }
  async function c(e) {
    if (t.smartClustering) {
      await hi.post(`/jobs/${qr(e)}/view`);
    }
  }
  async function l(e) {
    await hi.post(`/jobs/${qr(e)}/viewed`);
  }
  function u() {
    return (u = n(() => {
      i();
      Si();
      Or();
      yi();
      Ta();
    }))();
  }
  r(e, {
    a: () => l,
    c: () => i,
    i: () => u,
    n: () => o,
    o: () => c,
    r: () => s,
    s: () => t,
    t: () => a
  });
});
e(`video-api-WyETCodz`, e => {
  var t = i(`job-api-2X4ecg1I`);
  async function a(e, t, n) {
    return wa(e, {
      jobTypes: t,
      cursor: n
    });
  }
  async function o(e) {
    return (await hi.get(`/job-sets/${e}`)).data;
  }
  async function s(e) {
    await (0, t.t)(e);
  }
  function c() {
    return (c = n(() => {
      Ta();
      Or();
      t.i();
    }))();
  }
  r(e, {
    i: () => c,
    n: () => a,
    r: () => s,
    t: () => o
  });
});
e(`cancel-iTKPFIbz`, e => {
  async function t(e, t) {
    return fetch(Jn(`/jobs/${t}/cancel`), {
      method: `PUT`,
      headers: fi(ai(e))
    });
  }
  function i() {
    return (i = n(() => {
      yi();
    }))();
  }
  r(e, {
    n: () => i,
    t: () => t
  });
});
e(`video-feed-query-NmPnxJzj`, e => {
  var t = i(`video-job-by-feed-Er66d8jd`);
  var a = i(`video-api-WyETCodz`);
  var o = i(`cancel-iTKPFIbz`);
  function s(e, n, r) {
    let i = z().getToken;
    let o = Gr();
    return N({
      enabled: n,
      queryKey: d.paginatedList(e).concat(r),
      queryFn: async ({
        pageParam: e
      }) => (0, a.n)(await i(), o ? r.concat(t.c) : r, e === -1 ? undefined : e),
      initialPageParam: -1,
      getNextPageParam: e => {
        let t = e[e.length - 1];
        if (t == null) {
          return undefined;
        } else {
          return t.created_at;
        }
      },
      placeholderData: O
    });
  }
  function c(e) {
    let {
      _: n
    } = L();
    let r = (0, u.useMemo)(() => {
      var n;
      if (!e) {
        return;
      }
      let r = (n = t.o[e]) == null ? [] : n;
      return d.paginatedList(``).concat(r);
    }, [e]);
    let i = R();
    return T({
      mutationFn: async ({
        jobSetId: e
      }) => (0, a.r)(e),
      onSuccess: (e, n) => {
        var a;
        var o;
        let s = n.jobSetType === `image2video_extend` || n.jobSetType === `veo3_speak` ? (a = t.o[`avatar-feed`]) == null ? [] : a : (o = t.o[`video-feed`]) == null ? [] : o;
        i.setQueryData(r == null ? d.paginatedList(``).concat(s) : r, e => e && {
          ...e,
          pages: e.pages.map(e => e.filter(e => e.id !== n.jobSetId))
        });
      },
      onError: () => {
        K.error(n({
          id: `ANYyck`
        }));
      }
    });
  }
  function l(e) {
    let {
      _: n
    } = L();
    let r = (0, u.useMemo)(() => {
      var n;
      if (!e) {
        return;
      }
      let r = (n = t.o[e]) == null ? [] : n;
      return d.paginatedList(``).concat(r);
    }, [e]);
    let i = R();
    return T({
      mutationFn: async ({
        token: e,
        jobId: t
      }) => {
        let r = await (0, o.t)(e, t);
        if (!r.ok) {
          let e = n({
            id: `TPl8xJ`
          });
          try {
            let t = await r.json();
            if (t && typeof t == `object` && `message` in t && typeof t.message == `string`) {
              e = t.message;
            }
          } catch (e) {}
          throw Error(e);
        }
        return r;
      },
      onSuccess: async (e, {
        jobId: a,
        silent: o
      }) => {
        if (o) {
          return;
        }
        let s = e => e && {
          ...e,
          pages: e.pages.map(e => e.map(e => {
            var t;
            if ((t = e.jobs) != null && t.some(e => e.id === a)) {
              return {
                ...e,
                jobs: e.jobs.map(e => e.id === a ? {
                  ...e,
                  status: `canceled`
                } : e)
              };
            } else {
              return e;
            }
          }))
        };
        if (r) {
          i.setQueryData(r, s);
        } else {
          for (let e of [`video-feed`, `avatar-feed`]) {
            var c;
            let n = (c = t.o[e]) == null ? [] : c;
            let r = d.paginatedList(``).concat(n);
            i.setQueryData(r, s);
          }
        }
        K.success(n({
          id: `JSJzlP`
        }));
      },
      onError: (e, {
        silent: t
      }) => {
        if (!t) {
          K.error(e.message || n({
            id: `_-kNJP`
          }));
        }
      }
    });
  }
  var u;
  var d;
  function f() {
    return (f = n(() => {
      a.i();
      t.s();
      o.n();
      mi();
      $n();
      H();
      P();
      j();
      re();
      ne();
      u = W();
      oe();
      t.r();
      d = {
        paginatedList: e => [`video-jobs-paginated`]
      };
    }))();
  }
  r(e, {
    a: () => d,
    i: () => s,
    n: () => l,
    r: () => c,
    t: () => f
  });
});
e(`use-job-optimistic-WdGeWnme`, e => {
  var t = i(`video-job-by-feed-Er66d8jd`);
  var a = i(`video-feed-query-NmPnxJzj`);
  function o(e, t, n, r) {
    e.setQueryData(a.a.paginatedList(t).concat(r), e => e && {
      ...e,
      pages: e.pages.map((e, t) => t === 0 ? n.concat(e) : e)
    });
  }
  function s(e, t, n) {
    e.setQueryData(a.a.paginatedList(t.project_id).concat(n), e => e && {
      ...e,
      pages: e.pages.map(e => e.map(e => e.id === t.id ? t : e))
    });
  }
  function c() {
    return (c = n(() => {
      a.t();
    }))();
  }
  function l() {
    var e;
    let {
      data: n
    } = ln();
    let r = (e = n == null ? undefined : n.id) == null ? `` : e;
    let i = Gr();
    return (0, u.useCallback)((e, n, a, s) => {
      if (n === `video-feed`) {
        xa(r, a, s);
      } else if (i && n === `avatar-feed`) {
        ya(r, Ca.LibraryLipsync, a, s);
      } else if (i && n === `library-feed`) {
        ya(r, Ca.LibraryVideo, a, s);
      } else {
        o(e, ``, a, t.o[n]);
      }
    }, [i, r]);
  }
  var u;
  function d() {
    return (d = n(() => {
      St();
      c();
      Sa();
      t.r();
      ba();
      mi();
      u = W();
    }))();
  }
  r(e, {
    a: () => s,
    i: () => c,
    n: () => l,
    r: () => o,
    t: () => d
  });
});
e(`trash-wQAWcYR1`, e => {
  var t;
  var i;
  function a() {
    return (a = n(() => {
      u();
      t = G();
      const Component27 = `path`;
      i = c(16)(<Component27 fillRule={`evenodd`} clipRule={`evenodd`} d={`M6.17479 2.50065C6.259 1.56623 7.04431 0.833984 8.00065 0.833984C8.95699 0.833984 9.74231 1.56623 9.82651 2.50065H12.6673C12.9435 2.50065 13.1673 2.72451 13.1673 3.00065C13.1673 3.27679 12.9435 3.50065 12.6673 3.50065H9.33398H6.66732H3.33398C3.05784 3.50065 2.83398 3.27679 2.83398 3.00065C2.83398 2.72451 3.05784 2.50065 3.33398 2.50065H6.17479ZM7.18399 2.50065H8.81731C8.7401 2.12028 8.40381 1.83398 8.00065 1.83398C7.59749 1.83398 7.2612 2.12028 7.18399 2.50065ZM4.00065 4.50065C4.27679 4.50065 4.50065 4.72451 4.50065 5.00065V13.0007C4.50065 13.4609 4.87375 13.834 5.33398 13.834H10.6673C11.1276 13.834 11.5007 13.4609 11.5007 13.0007V5.00065C11.5007 4.72451 11.7245 4.50065 12.0007 4.50065C12.2768 4.50065 12.5007 4.72451 12.5007 5.00065V13.0007C12.5007 14.0132 11.6798 14.834 10.6673 14.834H5.33398C4.32146 14.834 3.50065 14.0132 3.50065 13.0007V5.00065C3.50065 4.72451 3.72451 4.50065 4.00065 4.50065ZM6.00065 5.50065C6.27679 5.50065 6.50065 5.72451 6.50065 6.00065V12.334C6.50065 12.6101 6.27679 12.834 6.00065 12.834C5.72451 12.834 5.50065 12.6101 5.50065 12.334V6.00065C5.50065 5.72451 5.72451 5.50065 6.00065 5.50065ZM8.00065 5.50065C8.27679 5.50065 8.50065 5.72451 8.50065 6.00065V12.334C8.50065 12.6101 8.27679 12.834 8.00065 12.834C7.72451 12.834 7.50065 12.6101 7.50065 12.334V6.00065C7.50065 5.72451 7.72451 5.50065 8.00065 5.50065ZM10.0007 5.50065C10.2768 5.50065 10.5007 5.72451 10.5007 6.00065V12.334C10.5007 12.6101 10.2768 12.834 10.0007 12.834C9.72451 12.834 9.50065 12.6101 9.50065 12.334V6.00065C9.50065 5.72451 9.72451 5.50065 10.0007 5.50065Z`} fill={`currentColor`} />);
    }))();
  }
  r(e, {
    n: () => a,
    t: () => i
  });
});
e(`pencil-g9WHCyl9`, e => {
  var t;
  var i;
  function a() {
    return (a = n(() => {
      u();
      t = G();
      const Component28 = `path`;
      i = c(20)(<Component28 d={`M13.5479 2.14282C14.1661 1.5247 15.1679 1.5247 15.7861 2.14282L18.3584 4.71411C18.9761 5.33243 18.9764 6.33519 18.3584 6.95337L7.31641 17.9954C7.01974 18.2919 6.61689 18.459 6.19727 18.4592H2.79199C2.37808 18.4592 2.04248 18.123 2.04199 17.7092V14.304C2.042 13.8842 2.20904 13.4817 2.50586 13.1848L11.0117 4.67798L13.5479 2.14282ZM3.56641 14.2454C3.55098 14.2609 3.542 14.2819 3.54199 14.304V16.9592H6.19727C6.2189 16.959 6.24037 16.9502 6.25586 16.9348L14.2314 8.95923L11.542 6.26978L3.56641 14.2454ZM14.7256 3.20337C14.6931 3.17104 14.6409 3.17104 14.6084 3.20337L12.6025 5.20825L15.292 7.89771L17.2979 5.89282C17.33 5.86043 17.3298 5.8072 17.2979 5.77466L14.7256 3.20337Z`} fill={`currentColor`} />);
    }))();
  }
  r(e, {
    n: () => a,
    t: () => i
  });
});
e(`trim-selector-AmRqrbvV`, e => {
  var i;
  var a;
  var o;
  var s;
  var c;
  var l;
  var u;
  function d() {
    return (d = n(() => {
      i = t(B());
      a = t(W());
      o = G();
      s = 21;
      c = 2;
      l = 46;
      u = ({
        duration: e,
        minDurationSec: t = 1,
        maxDurationSec: n,
        pxPerSec: r,
        scrollRef: u,
        onChange: d,
        height: f = 64,
        className: p = `absolute inset-0`,
        onDragStart: m,
        onDragEnd: h
      }) => {
        let [g, _] = (0, a.useState)(0);
        let [v, y] = (0, a.useState)(n * r + l);
        let [b, x] = (0, a.useState)(false);
        let S = t === n;
        let C = (0, a.useRef)(null);
        let w = (0, a.useCallback)(e => {
          let i = r * t + l;
          let a = r * n + l;
          return Math.max(i, Math.min(e, a));
        }, [n, t, r]);
        let T = (0, a.useCallback)(() => {
          var t;
          var n;
          let i = (t = (n = u.current) == null ? undefined : n.scrollLeft) == null ? 0 : t;
          let a = g + c + s + i - 23;
          let o = g + v - c - s + i - 23;
          d({
            startSec: Math.max(0, Math.min(a / r, e)),
            endSec: Math.max(0, Math.min(o / r, e))
          });
        }, [g, v, r, u, d, e]);
        let E = (0, a.useRef)(`idle`);
        let D = (0, a.useRef)(0);
        let O = (0, a.useRef)(0);
        let k = (0, a.useRef)(0);
        let A = (0, a.useRef)(0);
        let j = (0, a.useRef)(false);
        let M = (0, a.useRef)(null);
        let N = () => {
          if (!j.current) {
            j.current = true;
            if (m != null) {
              m();
            }
          }
        };
        let P = () => {
          if (j.current) {
            j.current = false;
            if (h != null) {
              h();
            }
            if (M.current) {
              cancelAnimationFrame(M.current);
              M.current = null;
            }
          }
        };
        let F = e => 2 + Math.min(1, e / 40) * 13;
        let I = (e, t) => {
          var n;
          var r;
          var i;
          if (S && (t === `resize-l` || t === `resize-r`)) {
            return;
          }
          e.preventDefault();
          let a = e.target;
          if ((n = a.setPointerCapture) != null) {
            n.call(a, e.pointerId);
          }
          E.current = t;
          D.current = e.clientX;
          O.current = g;
          k.current = v;
          A.current = (r = (i = u.current) == null ? undefined : i.scrollLeft) == null ? 0 : r;
          N();
        };
        let L = e => {
          var t;
          var n;
          var r;
          e.preventDefault();
          let i = e.target;
          if ((t = i.setPointerCapture) != null) {
            t.call(i, e.pointerId);
          }
          E.current = `scroll`;
          D.current = e.clientX;
          A.current = (n = (r = u.current) == null ? undefined : r.scrollLeft) == null ? 0 : n;
          N();
        };
        let R = e => {
          if (E.current === `idle`) {
            return;
          }
          let t = e.clientX - D.current;
          if (E.current === `scroll`) {
            let e = u.current;
            if (!e) {
              return;
            }
            let n = A.current - t;
            e.scrollLeft = Math.max(0, Math.min(e.scrollWidth - e.clientWidth, n));
          } else if (E.current === `move`) {
            var n;
            var r;
            var i;
            let e = u.current;
            let a = (n = (r = C.current) == null ? undefined : r.clientWidth) == null ? 0 : n;
            let o = Math.max(0, a - v);
            let s = e ? Math.max(0, e.scrollWidth - e.clientWidth) : 0;
            let c = (i = e == null ? undefined : e.scrollLeft) == null ? 0 : i;
            let l = O.current + t;
            let d = l < 0;
            let f = l > o;
            if (d && e && c > 0) {
              let t = F(Math.abs(l));
              e.scrollLeft = Math.max(0, c - t);
              _(0);
            } else if (f && e && c < s) {
              let t = l - o;
              let n = F(t);
              e.scrollLeft = Math.min(s, c + n);
              _(o);
            } else {
              _(Math.max(0, Math.min(l, o)));
            }
          } else if (E.current === `resize-l`) {
            var a;
            let e = u.current;
            let n = (a = e == null ? undefined : e.scrollLeft) == null ? 0 : a;
            let r = O.current + t;
            if (r < 0 && e && n > 0) {
              let t = F(Math.abs(r));
              e.scrollLeft = Math.max(0, n - t);
              let i = O.current - 0;
              let a = w(k.current + i);
              _(0);
              y(a);
            } else {
              let e = Math.max(0, r);
              let t = O.current - e;
              let n = w(k.current + t);
              _(e);
              y(n);
            }
          } else if (E.current === `resize-r`) {
            var o;
            var s;
            var c;
            let e = u.current;
            let n = (o = (s = C.current) == null ? undefined : s.clientWidth) == null ? 0 : o;
            let r = e ? Math.max(0, e.scrollWidth - e.clientWidth) : 0;
            let i = (c = e == null ? undefined : e.scrollLeft) == null ? 0 : c;
            let a = w(k.current + t);
            let l = g + a;
            if (l > n && e && i < r) {
              let t = l - n;
              let o = F(t);
              e.scrollLeft = Math.min(r, i + o);
              let s = Math.min(a, n - g);
              y(s);
            } else {
              y(a);
            }
          }
        };
        let z = e => {
          var t;
          E.current = `idle`;
          let n = e.target;
          if ((t = n.releasePointerCapture) != null) {
            t.call(n, e.pointerId);
          }
          P();
        };
        let ee = n * r + l;
        (0, a.useEffect)(() => {
          var e;
          if (b) {
            return;
          }
          let t = (e = C.current) == null ? undefined : e.clientWidth;
          if (t != null) {
            let e = w(ee);
            let n = (t - e) / 2;
            y(e);
            _(n < 0 ? 0 : n);
            x(true);
          }
        }, [b, r, n, w, ee]);
        (0, a.useEffect)(() => {
          T();
        }, [T]);
        (0, a.useEffect)(() => {
          let e = u.current;
          if (!e) {
            return;
          }
          let t = () => T();
          e.addEventListener(`scroll`, t, {
            passive: true
          });
          return () => e.removeEventListener(`scroll`, t);
        }, [T, u]);
        let te = g;
        let B = g + v;
        let V = t !== n;
        let H = {
          WebkitUserSelect: `none`,
          userSelect: `none`,
          touchAction: `none`
        };
        let ne = {
          position: `absolute`,
          left: 0,
          top: 0,
          bottom: 0,
          width: te,
          pointerEvents: `auto`,
          touchAction: `pan-x`,
          WebkitUserSelect: `none`,
          userSelect: `none`
        };
        let U = {
          position: `absolute`,
          left: B,
          right: 0,
          top: 0,
          bottom: 0,
          pointerEvents: `auto`,
          touchAction: `pan-x`,
          WebkitUserSelect: `none`,
          userSelect: `none`
        };
        let re = {
          position: `absolute`,
          left: g,
          top: 0,
          width: v,
          height: f,
          border: `2px solid #C4FF00`,
          borderRadius: 12,
          background: `rgba(196,255,0,0.08)`,
          cursor: `grab`,
          boxSizing: `border-box`,
          display: `flex`,
          pointerEvents: `auto`,
          ...H
        };
        let ie = {
          width: 21,
          height: `100%`,
          background: `#C4FF00`,
          cursor: V ? `ew-resize` : `grab`,
          borderTopLeftRadius: 10,
          borderBottomLeftRadius: 10,
          position: `relative`,
          ...H
        };
        let W = {
          width: 21,
          height: `100%`,
          background: `#C4FF00`,
          cursor: V ? `ew-resize` : `grab`,
          borderTopRightRadius: 10,
          borderBottomRightRadius: 10,
          position: `relative`,
          ...H
        };
        const Component29 = `div`;
        const Component30 = `div`;
        const Component31 = `div`;
        const Component32 = `div`;
        const Component33 = `div`;
        const Component34 = `div`;
        const Component35 = `div`;
        const Component36 = `div`;
        const Component37 = `div`;
        return <Component37 ref={C} className={(0, i.default)(p)} style={{
          overscrollBehavior: `contain`,
          WebkitUserSelect: `none`,
          userSelect: `none`
        }} onContextMenu={e => e.preventDefault()}><Component29 style={ne} onPointerDown={L} onPointerMove={R} onPointerUp={z} onPointerCancel={z} /><Component30 style={U} onPointerDown={L} onPointerMove={R} onPointerUp={z} onPointerCancel={z} /><Component36 style={re} onPointerDown={e => I(e, `move`)} onPointerMove={R} onPointerUp={z} onPointerCancel={z}><Component32 style={ie} onPointerDown={e => {
              e.stopPropagation();
              I(e, `resize-l`);
            }} onPointerMove={R} onPointerUp={z} onPointerCancel={z}><Component31 className={`absolute z-20 top-1/2 left-1/2 -translate-x-1/2 rounded-full -translate-y-1/2 bg-surface-primary w-1 h-11`} /></Component32><Component33 style={{
              flexGrow: 1
            }} /><Component35 style={W} onPointerDown={e => {
              e.stopPropagation();
              I(e, `resize-r`);
            }} onPointerMove={R} onPointerUp={z} onPointerCancel={z}><Component34 className={`absolute z-20 top-1/2 left-1/2 -translate-x-1/2 rounded-full -translate-y-1/2 bg-surface-primary w-1 h-11`} /></Component35></Component36></Component37>;
      };
    }))();
  }
  r(e, {
    n: () => d,
    t: () => u
  });
});
e(`upscale-form-toggle-group-m0YYYQwJ`, e => {
  var a = i(`responsive-tooltip-G5d33gSI`);
  function o(e) {
    let {
      defaultValue: t,
      onChange: n,
      values: r,
      label: i,
      className: o,
      size: l = `md`,
      buttonClassName: u,
      variant: d = `default`
    } = e;
    let f = d === `edit-apps`;
    return <Oa type={`single`} value={t == null ? `` : t} onValueChange={e => {
      if (e) {
        n(e);
      }
    }} aria-label={i} data-theme={f ? `default-dark` : undefined} className={(0, s.default)(f ? `flex w-full items-center gap-1 rounded-xl border border-q-border-subtle bg-q-transparent-light-05 p-1` : `flex w-full flex-wrap gap-0.5 rounded-xl bg-white-4 p-0.5`, o)}>{r.map(e => {
        let n = e.id === t;
        let r = !!e.disabled;
        const Component38 = `span`;
        const Component39 = `span`;
        const Component40 = `span`;
        return <a.t dialogClassName={`text-caption-m! bg-transparent! text-white!`} popoverClassName={`text-caption-m! bg-[rgb(43,43,43,1)]! text-white! py-2! px-3! rounded-lg!`} isDisabled={!e.tooltip} content={e.tooltip} withArrow={true} key={e.id}><_Component5 value={e.id} disabled={e.disabled} className={(0, s.default)(!f && l === `md` && `px-2.5 py-1.5 h-9`, !f && l === `lg` && `px-2.5 py-3 h-10`, f && `relative flex h-8 min-w-0 items-center justify-center overflow-hidden border px-2 py-1 outline-none`, `grow`, f ? `rounded-lg` : `rounded-[0.625rem]`, `focus:outline-none`, f ? `text-xs-medium text-q-text-primary transition-colors duration-200 ease-in-out` : `text-caption-l md:text-caption-m font-semibold transition-colors duration-200 ease-in-out`, r && (f ? `cursor-not-allowed border-transparent text-white-32!` : `cursor-not-allowed text-white-32!`), !r && (f ? n ? `border-q-border-subtle drop-shadow-[0_2px_2px_var(--hf-color-transparent-dark-12)]` : `border-transparent hover:bg-q-transparent-light-05` : n ? `bg-white text-base-inverted` : `bg-transparent text-white hover:bg-neutral-surface-subtle`), u, e.className)}>{f && n && <Component38 aria-hidden={true} className={`pointer-events-none absolute inset-0 rounded-md bg-q-transparent-light-05 shadow-[inset_0_2px_3px_0_var(--hf-color-transparent-light-05)] backdrop-blur-md`} />}<Component40 className={(0, s.default)(f ? `relative z-10 flex min-w-0 items-center truncate` : `contents`)}>{e.content}{`badge` in e && typeof e.badge == `string` && <Component39 className={(0, s.default)(`ml-1`, `text-caption-s font-medium px-1.5 py-0.5 bg-primary text-btn-secondary rounded-md border border-white-24`)}>{e.badge}</Component39>}</Component40></_Component5></a.t>;
      })}</Oa>;
  }
  var s;
  var c;
  function l() {
    return (l = n(() => {
      a.n();
      s = t(B());
      Da();
      c = G();
    }))();
  }
  r(e, {
    n: () => l,
    t: () => o
  });
});
e(`group-select-Tl8F2BBA`, e => {
  var a = i(`responsive-tooltip-G5d33gSI`);
  var o = i(`check-gb5crP70`);
  function s() {
    return (0, c.use)(_Component0);
  }
  var c;
  var _Component0;
  function u() {
    return (u = n(() => {
      c = W();
      _Component0 = (0, c.createContext)(null);
    }))();
  }
  function _Component6({
    label: e,
    description: t
  }) {
    const Component41 = `p`;
    const Component42 = `p`;
    const Component43 = `div`;
    const Component44 = `div`;
    return <Component44 className={`w-full backdrop-blur-[32px] backdrop-filter bg-surface-tertiary border border-[rgba(217,217,217,0.04)] border-solid box-border flex flex-col gap-3 px-4 py-3 rounded-xl`}><Component43 className={`flex flex-col gap-0.5 leading-4.5 text-[12px]`}><Component41 className={`font-semibold text-white`}>{e}</Component41>{t && <Component42 className={`font-normal whitespace-pre-line text-font-secondary`}>{t}</Component42>}</Component43></Component44>;
  }
  function _Component7(e) {
    let {
      icon: t,
      label: n,
      variant: r,
      className: i,
      selectedLabel: a
    } = e;
    const Component45 = `span`;
    const Component46 = `p`;
    const Component47 = `path`;
    const Component48 = `svg`;
    const Component49 = `div`;
    const Component50 = `div`;
    return <Component50 className={(0, m.default)(`flex items-center justify-center gap-0.5 px-1.5 py-0.5 w-min`, g[r], i)}><Component49 className={`flex items-center gap-1 shrink-0`}>{t && <Component45 className={(0, m.default)(`size-4 [&_svg]:size-full shrink-0`, r === `info` && `size-3.5!`)}>{t}</Component45>}<Component46 className={`text-xs font-medium whitespace-nowrap`}>{r === `info` && a || n}</Component46>{r === `info` && <Component48 width={`16`} height={`16`} viewBox={`0 0 16 16`} fill={`none`} xmlns={`http://www.w3.org/2000/svg`}><Component47 d={`M6.31313 10.3131L5.95958 10.6667L6.66669 11.3738L7.02024 11.0202L6.66669 10.6667L6.31313 10.3131ZM9.33335 8.00001L9.68691 8.35356L10.0405 8.00001L9.68691 7.64646L9.33335 8.00001ZM7.02024 4.97979C6.82498 4.78453 6.5084 4.78453 6.31313 4.97979C6.11787 5.17505 6.11787 5.49163 6.31313 5.6869L6.66669 5.33334L7.02024 4.97979ZM6.66669 10.6667L7.02024 11.0202L9.68691 8.35356L9.33335 8.00001L8.9798 7.64646L6.31313 10.3131L6.66669 10.6667ZM9.33335 8.00001L9.68691 7.64646L7.02024 4.97979L6.66669 5.33334L6.31313 5.6869L8.9798 8.35356L9.33335 8.00001Z`} fill={`currentColor`} /></Component48>}</Component49></Component50>;
  }
  var m;
  var h;
  var g;
  var _;
  function v() {
    return (v = n(() => {
      a.n();
      H();
      m = t(B());
      h = G();
      g = {
        warning: `bg-[rgba(255,187,0,0.1)] text-[#ffbb00]`,
        error: `bg-[rgba(255,59,48,0.1)] text-[#ff3b30]`,
        info: `bg-surface-tertiary text-[#FFBB00] rounded-full`,
        default: `bg-white-4 rounded-md`
      };
      _ = e => {
        let {
          icon: t,
          label: n,
          labelMsg: r,
          variant: i = `default`,
          className: o,
          tooltip: s,
          selectedLabel: c
        } = e;
        let {
          i18n: l
        } = L();
        let u = r ? l._(r) : n;
        if (i === `info` && s) {
          const Component51 = `button`;
          return <a.t isDisabled={i !== `info`} tooltipClassName={`bg-transparent! p-0!`} popoverClassName={`bg-transparent! p-0!`} disablePopoverStyle={true} content={<_Component6 label={s.label} description={s.description} />}><Component51 type={`button`}><_Component7 label={u} selectedLabel={c} icon={t} variant={i} className={o} /></Component51></a.t>;
        } else {
          return <_Component7 label={u} selectedLabel={c} icon={t} variant={i} className={o} />;
        }
      };
    }))();
  }
  var y;
  var b;
  var S;
  function w() {
    return (w = n(() => {
      o.n();
      u();
      v();
      y = t(B());
      b = G();
      S = e => {
        let {
          icon: t,
          title: n,
          description: r,
          badges: i,
          className: a,
          iconHighlight: c,
          iconAccent: l,
          tags: u,
          id: d,
          isDisabled: f,
          href: p
        } = e;
        let m = s();
        let h = d !== undefined && (m == null ? undefined : m.selectedKey) === d;
        let g = (0, y.default)(`grid group/item w-full`, `p-1.5 gap-2`, p ? `aria-disabled:cursor-not-allowed` : `disabled:cursor-not-allowed`, `aria-selected:bg-white-4`, `hover:bg-white-4 active:bg-black transition`, !!t && `grid-cols-[auto_1fr]`, a);
        const Component52 = `div`;
        const Component53 = `span`;
        const Component54 = `span`;
        const Component55 = `span`;
        const Component56 = `span`;
        const Component57 = `div`;
        const Component58 = `div`;
        const Component59 = `div`;
        const Component60 = `div`;
        let v = <b.Fragment>{t && <Component52 className={(0, y.default)(`aspect-square size-full`, `grid justify-center items-center transition`, p ? `group-aria-disabled/item:text-text-secondary` : `group-disabled/item:text-text-secondary`, `rounded-xl`, `shadow-[10px_34px_24px_0_rgba(0,0,0,0.15),0_4px_5px_2px_rgba(255,255,255,0.02),3px_7px_5px_0_rgba(0,0,0,0.25),0_-2px_0_0_rgba(255,255,255,0.05)_inset]`, !!r && `[&_svg]:size-6`, c && `bg-white-8`, l && ` group-aria-selected/item:text-primary text-white`, u && u.length > 0 && `max-h-10 max-w-10`)}>{t}</Component52>}<Component60 className={(0, y.default)(`rounded-lg  gap-2`, `grid grid-cols-[1fr_auto] items-start transition`)}><Component58 className={(0, y.default)(`text-left gap-1`, `grid grid-flow-row-dense auto-rows-min items-center`, !!r && `px-1`)}><Component55 slot={`label`} className={`grid grid-flow-col-dense auto-cols-min items-center gap-1`}><Component53 className={(0, y.default)(`text-caption-l truncate`, p ? `group-aria-disabled/item:text-text-secondary` : `group-disabled/item:text-text-secondary`)}>{n}</Component53>{i == null ? undefined : i.map(e => typeof e == `string` ? <Component54 className={(0, y.default)(`text-caption-m font-medium px-1`, `text-primary py-0.5 bg-lime/10 rounded-md`)} key={e}>{e}</Component54> : e)}</Component55>{r && <Component56 slot={`description`} className={`text-text-secondary text-caption-m truncate`}>{r}</Component56>}{u && u.length > 0 && <Component57 className={`grid grid-cols-[repeat(3,minmax(auto,min-content))] gap-1 mt-1`}>{u.map((e, t) => <_ variant={e.variant} label={e.label} labelMsg={e.labelMsg} icon={e.icon} className={`rounded-md`} key={`group-select-item-tag-${t + 1}`} />)}</Component57>}</Component58><Component59 className={`size-5`}><o.t className={(0, y.default)(`size-full text-primary`, `hidden group-aria-selected/item:block`)} /></Component59></Component60></b.Fragment>;
        if (p) {
          const Component61 = `a`;
          return <Component61 role={`option`} href={p} aria-label={n} aria-selected={h} aria-disabled={f || undefined} tabIndex={-1} onClick={e => {
            if (f) {
              e.preventDefault();
            } else if (m != null) {
              m.setOpen(false);
            }
          }} className={g}>{v}</Component61>;
        } else {
          const Component62 = `button`;
          return <Component62 type={`button`} role={`option`} aria-label={n} aria-selected={h} disabled={f} tabIndex={-1} onClick={() => {
            if (d !== undefined) {
              if (m != null) {
                m.onItemSelect(d);
              }
            }
          }} className={g}>{v}</Component62>;
        }
      };
    }))();
  }
  var T;
  var E;
  var D;
  function O() {
    return (O = n(() => {
      o.n();
      u();
      T = t(B());
      E = G();
      D = e => {
        let {
          icon: t,
          title: n,
          description: r,
          badges: i,
          className: a,
          iconHighlight: c,
          iconAccent: l,
          footer: u,
          id: d,
          isDisabled: f
        } = e;
        let p = s();
        let m = d !== undefined && (p == null ? undefined : p.selectedKey) === d;
        const Component63 = `div`;
        const Component64 = `div`;
        const Component65 = `span`;
        const Component66 = `span`;
        const Component67 = `span`;
        const Component68 = `span`;
        const Component69 = `div`;
        const Component70 = `div`;
        const Component71 = `div`;
        const Component72 = `div`;
        const Component73 = `button`;
        return <Component73 type={`button`} role={`option`} aria-label={n} aria-selected={m} disabled={f} tabIndex={-1} onClick={() => {
          if (d !== undefined) {
            if (p != null) {
              p.onItemSelect(d);
            }
          }
        }} className={(0, T.default)(`flex group/item w-full`, `rounded-xl p-1.5 py-2.5 gap-1`, `aria-selected:bg-white-8`, `disabled:cursor-not-allowed`, `hover:bg-surface active:bg-black transition`, !!t && `grid-cols-[auto_1fr]`, a)}>{t && <Component64><Component63 className={(0, T.default)(`aspect-square w-10 h-10`, `grid justify-center items-center transition`, `rounded-lg group-aria-selected/item:text-lime`, `bg-white-8!`, !!r && `[&_svg]:size-6`, c && `bg-[#FFFFFF8]`, l && `text-lime`)}>{t}</Component63></Component64>}<Component72 className={(0, T.default)(`flex items-center flex-1`, `rounded-lg gap-2`, `transition`)}><Component70 className={(0, T.default)(`flex-1 text-left`, `grid grid-flow-row-dense auto-rows-min items-center`, !!r && `px-1`)}><Component67 slot={`label`} className={`grid grid-flow-col-dense auto-cols-min items-center gap-1`}><Component65 className={`text-caption-m truncate group-disabled/item:text-text-secondary`}>{n}</Component65>{i == null ? undefined : i.map(e => typeof e == `string` ? <Component66 className={(0, T.default)(`text-caption-m font-medium px-1`, `text-primary py-0.5 bg-lime/10 rounded-md`)} key={e}>{e}</Component66> : e)}</Component67>{r && <Component68 slot={`description`} className={`text-text-secondary text-caption-s`}>{r}</Component68>}{!!u && <Component69 className={`mt-2`}>{u}</Component69>}</Component70><Component71 className={`size-5`}><o.t className={(0, T.default)(`size-4`, `hidden group-aria-selected/item:block`, `text-lime`)} /></Component71></Component72></Component73>;
      };
    }))();
  }
  function k(e, t) {
    if (t.titleMsg) {
      return e._(t.titleMsg);
    } else {
      return t.title;
    }
  }
  function A(e) {
    if (e.comingSoon) {
      return {
        badges: [I],
        badgeMsgs: R
      };
    } else {
      return {
        badges: e.badges,
        badgeMsgs: e.badgeMsgs
      };
    }
  }
  function j(e, t) {
    var n;
    if (t.short_titleMsg) {
      return e._(t.short_titleMsg);
    } else if ((n = t.short_title) == null) {
      return k(e, t);
    } else {
      return n;
    }
  }
  function M(e, t) {
    if (t.nameMsg) {
      return e._(t.nameMsg);
    } else {
      return t.name;
    }
  }
  var N;
  var P;
  var F;
  var I;
  var R;
  var z;
  var ee;
  function te() {
    return (te = n(() => {
      ca();
      u();
      w();
      O();
      C();
      H();
      N = t(B());
      P = W();
      F = G();
      I = `Coming soon`;
      R = {
        [I]: {
          id: `AUYALh`
        }
      };
      z = {
        id: `GwllU9`
      };
      ee = e => {
        var t;
        let {
          items: n,
          offset: r,
          placement: i,
          shouldFlip: a,
          containerPadding: o,
          popoverClassName: s,
          iconHighlight: c,
          iconAccent: u,
          children: d,
          selectItemV2: p,
          isOpen: m,
          listBoxClassName: h,
          listBoxSectionClassName: g,
          selectedKey: _,
          defaultSelectedKey: v,
          onSelectionChange: y,
          defaultOpen: b,
          onOpenChange: C,
          isDisabled: w,
          name: T,
          className: E,
          style: O,
          id: A,
          "aria-label": j
        } = e;
        let M = (0, P.useRef)(null);
        let {
          focusSelectedOption: I,
          handleKeyDown: R
        } = la(M);
        let {
          i18n: z
        } = L();
        let [ee, te] = (0, P.useState)(b != null && b);
        let [B, V] = (0, P.useState)(v == null ? null : v);
        let H = _ === undefined ? B : _;
        let ne = (0, P.useMemo)(() => (n == null ? [] : n).flatMap(e => e.children).find(e => e.id === H), [n, H]);
        let U = (0, P.useCallback)(e => {
          te(e);
          if (C != null) {
            C(e);
          }
        }, [C]);
        let re = (0, P.useCallback)(e => {
          V(e);
          if (y != null) {
            y(e);
          }
          U(false);
        }, [y, U]);
        let ie = (0, P.useMemo)(() => ({
          isOpen: ee,
          setOpen: U,
          selectedKey: H == null ? null : H,
          onItemSelect: re,
          selectedItem: ne,
          isDisabled: w
        }), [ee, U, H, re, ne, w]);
        const Component74 = `input`;
        const Component75 = `div`;
        const Component76 = `hr`;
        const Component77 = `div`;
        const Component78 = `header`;
        const Component79 = `div`;
        const Component80 = `div`;
        return <_Component0 value={ie}><_Component9 open={ee} onOpenChange={U}><Component75 id={A} className={E} style={O}>{d}{T && <Component74 type={`hidden`} name={T} value={(t = H == null ? undefined : H.toString()) == null ? `` : t} readOnly={true} />}</Component75><_Component8 offset={r} placement={i} shouldFlip={a} containerPadding={o} className={(0, N.default)(`rounded-2xl!, overflow-y-auto`, s)} onOpenAutoFocus={e => {
              e.preventDefault();
              I();
            }}><Component80 ref={M} role={`listbox`} aria-label={j} onKeyDown={R} className={(0, N.default)(h)}>{n == null ? undefined : n.map(e => <Component79 role={`group`} className={(0, N.default)(`group/list`, g)} key={e.id}>{!e.header && <Component76 className={(0, N.default)(`w-[calc(100%-1rem)] h-px my-1.5 mx-auto`, `group-first/list:hidden border-none bg-neutral-surface-subtle`)} />}{e.header && <Component78 className={(0, N.default)(`flex items-center gap-x-2.5 px-2.5 my-1.5 text-caption-m text-white-46`)}>{e.header}<Component77 className={`h-px flex-grow bg-white-6`} /></Component78>}{e.children.map(e => {
                    var t;
                    var n;
                    let r = k(z, e);
                    let i = e.descriptionMsg ? z._(e.descriptionMsg) : e.description;
                    let a = e.badgeMsgs ? (t = e.badges) == null ? undefined : t.map(t => {
                      var n;
                      let r = typeof t == `string` ? (n = e.badgeMsgs) == null ? undefined : n[t] : undefined;
                      if (r) {
                        return z._(r);
                      } else {
                        return t;
                      }
                    }) : e.badges;
                    if (p) {
                      return <D id={e.id} icon={e.icon} badges={a} title={r} isDisabled={e.disabled} description={i} footer={(n = e.footer) != null && n.isVisibleOnChild ? e.footer.children : undefined} iconHighlight={c} iconAccent={u} key={e.id} />;
                    } else {
                      return <S id={e.id} icon={e.icon} badges={a} title={r} tags={e.tags} isDisabled={e.disabled} description={i} iconHighlight={c} iconAccent={u} href={e.href} key={e.id} />;
                    }
                  })}</Component79>)}</Component80></_Component8></_Component9></_Component0>;
      };
    }))();
  }
  r(e, {
    a: () => A,
    c: () => _,
    d: () => u,
    f: () => s,
    i: () => M,
    l: () => v,
    n: () => ee,
    o: () => j,
    r: () => te,
    s: () => k,
    t: () => z,
    u: () => _Component0
  });
});
e(`video-aT4xWyTh`, e => {
  var t = i(`use-subscriptions-v2-query-2dgL8wPG`);
  var a = i(`use-has-upsell-access-To-jmbX2`);
  function o(e) {
    if (e) {
      return {
        userPlan: e.plan_type,
        userId: e.id,
        userCohort: e.cohort,
        planVersion: e.plan_version,
        authToken: br() || ``,
        workspace: he(e)
      };
    } else {
      return {
        userPlan: `free`,
        userId: ``,
        userCohort: undefined,
        authToken: ``,
        workspace: {
          id: ``,
          type: `private`,
          userRole: `owner`
        }
      };
    }
  }
  function s() {
    let {
      data: e,
      isLoading: t,
      promise: n
    } = ln();
    let r = (0, a.n)();
    let i = (0, l.useCallback)(async (e, t = true) => {
      try {
        if (r.isJobSetTypeGranted(e)) {
          return true;
        }
        let t = await n;
        let i = o(t);
        if ((t == null ? undefined : t.cohort) !== `tier_1` || e !== `seedance_pro`) {
          Li.assertSubscriptionPlan(e, i);
        }
        return true;
      } catch (e) {
        if (t && e instanceof Li) {
          Pi({
            error: e
          });
        }
        throw e;
      }
    }, [n, r]);
    return {
      isReady: !!e && !t,
      mustPass: i,
      canPass: (0, l.useCallback)((t, n = false) => {
        try {
          if (r.isJobSetTypeGranted(t)) {
            return true;
          }
          let n = o(e);
          if ((e == null ? undefined : e.cohort) !== `tier_1` || t !== `seedance_pro`) {
            Li.assertSubscriptionPlan(t, n);
          }
          return true;
        } catch (e) {
          if (n && e instanceof Li) {
            Pi({
              error: e
            });
          }
          return false;
        }
      }, [e, r]),
      handleFail: (0, l.useCallback)(t => {
        Pi({
          error: new Li(t, (e == null ? undefined : e.plan_type) || ``)
        });
      }, [e == null ? undefined : e.plan_type])
    };
  }
  function c(e) {
    (0, t.o)();
    let {
      data: n,
      isLoading: r,
      promise: i
    } = ln();
    let a = (0, l.useCallback)(async (e, t = true) => {
      try {
        let t = await i;
        if (!t) {
          throw new st();
        }
        Fi.assertSubscriptionPlan(e, {
          userPlan: t.plan_type,
          userId: t.id,
          userCohort: t.cohort,
          authToken: br() || ``,
          workspace: he(t)
        });
        return true;
      } catch (e) {
        if (t && e instanceof Fi) {
          ji({
            error: e
          });
        }
        throw e;
      }
    }, [i]);
    return {
      isReady: !!n && !r,
      mustPass: a,
      canPass: (0, l.useCallback)((t, r = false) => {
        try {
          if (!n) {
            throw new st();
          }
          if (t !== `videoStartEndFrame` || !e || !rt(e) && !xt(e)) {
            Fi.assertSubscriptionPlan(t, {
              userPlan: n.plan_type,
              userId: n.id,
              userCohort: n.cohort,
              authToken: br() || ``,
              workspace: he(n)
            });
          }
          return true;
        } catch (e) {
          if (r && e instanceof Fi) {
            ji({
              error: e
            });
          }
          return false;
        }
      }, [e, n]),
      handleFail: (0, l.useCallback)(e => {
        ji({
          error: new Fi(e, (n == null ? undefined : n.plan_type) || ``)
        });
      }, [n == null ? undefined : n.plan_type])
    };
  }
  var l;
  function u() {
    return (u = n(() => {
      Ie();
      Ii();
      Ni();
      St();
      t.n();
      a.t();
      Si();
      l = W();
      we();
    }))();
  }
  r(e, {
    n: () => s,
    r: () => c,
    t: () => u
  });
});
e(`genjutsu-free-gens-badge-Sk0N8uzj`, e => {
  function t(e, t = f) {
    var n;
    if (e != null && (n = e.resolutions) != null && n.length) {
      return e.resolutions;
    } else if (e != null && e.resolution) {
      return [e.resolution];
    } else {
      return t;
    }
  }
  function i(e, n, r) {
    return e != null && t(n, r).includes(e);
  }
  function a(e, t) {
    return i(e, t, p);
  }
  function o(e) {
    return Ma(e, d);
  }
  function s(e) {
    return o(e) || Ma(e, `hf_mult_motion_control_flash`);
  }
  function c(e, n) {
    var r;
    let i = t(e, n);
    if ((r = [...m].reverse().find(e => i.includes(e))) == null) {
      return null;
    } else {
      return r;
    }
  }
  function l(e, t, n) {
    var r;
    var i;
    if (!e || e.counter <= 0 || t.batchSize !== 1 || ![`480p`, `720p`].includes(t.resolution)) {
      return false;
    }
    let a = (r = e.pools) == null ? undefined : r.filter(e => {
      var t;
      return e.counter > 0 && (!e.expire_at || n === null || ((t = Yn(e.expire_at)) == null ? 0 : t) > n);
    });
    if (a && !a.length) {
      return false;
    } else {
      return ja({
        ...e,
        pools: a
      }, {
        resolution: t.resolution,
        duration: (i = t.duration) == null ? undefined : i,
        resolutionOptions: [`480p`, `720p`, `1080p`]
      });
    }
  }
  var u;
  var d;
  var f;
  var p;
  var m;
  function h() {
    return (h = n(() => {
      Aa();
      u = `hf-mult-motion-control`;
      d = `hf_mult_motion_control`;
      f = [`480p`, `720p`];
      p = [`720p`];
      m = [`480p`, `720p`, `1080p`];
    }))();
  }
  r(e, {
    a: () => s,
    c: () => l,
    d: () => t,
    i: () => c,
    l: () => i,
    n: () => u,
    o: () => o,
    r: () => p,
    s: () => h,
    t: () => d,
    u: () => a
  });
});
e(`group-select-value-input-slim-e43y1vLA`, e => {
  var a = i(`chevron-down-PhaicqTs`);
  var o = i(`group-select-Tl8F2BBA`);
  var c;
  var l;
  var u;
  function d() {
    return (d = n(() => {
      a.n();
      o.d();
      C();
      c = t(B());
      l = G();
      u = e => {
        var t;
        var n;
        var r;
        let {
          label: i,
          isPending: u,
          iconAccent: d,
          placeholder: f,
          className: p,
          isDisabled: m,
          onClick: h,
          onKeyDown: g,
          ..._
        } = e;
        let v = (0, o.f)();
        let y = v == null ? undefined : v.selectedItem;
        let b = !y;
        const Component81 = `span`;
        const Component82 = `p`;
        const Component83 = `div`;
        const Component84 = `div`;
        const Component85 = `button`;
        return <_Component1 asChild={true}><Component85 {..._} type={`button`} aria-haspopup={`listbox`} aria-label={i} disabled={m || (v == null ? undefined : v.isDisabled)} aria-disabled={u || undefined} data-pending={u || undefined} onClick={e => {
            if (u) {
              e.preventDefault();
            }
            if (h != null) {
              h(e);
            }
          }} onKeyDown={e => {
            if (!u && (v == null || !v.isOpen) && (e.key === `ArrowDown` || e.key === `ArrowUp`)) {
              e.preventDefault();
              if (v != null) {
                v.setOpen(true);
              }
            }
            if (g != null) {
              g(e);
            }
          }} className={(0, c.default)(`rounded-xl transition`, `grid grid-cols-[1fr_auto] items-center gap-2 px-3 py-2.5`, `bg-neutral-surface-subtle hover:bg-white-8 active:bg-white-8`, u && `cursor-wait!`, p)}><Component84 className={`grid grid-flow-row-dense auto-rows-min items-center text-left`}><Component81 className={`sr-only text-caption-m font-medium text-text-secondary`}>{i}</Component81><Component83 className={`grid grid-flow-col-dense  auto-cols-min gap-1 items-center`}><Component82 className={(0, c.default)(`text-body-s font-medium rounded-lg truncate`, b && `text-text-secondary`, u && `bg-white-8 text-transparent! animate-pulse`)}>{(t = y == null ? undefined : y.title) == null ? f : t}</Component82>{y != null && (n = y.footer) != null && !!n.isVisibleOnSelect && (y == null || (r = y.footer) == null ? undefined : r.children)}</Component83></Component84><a.t className={`-rotate-90 size-4! text-text-secondary`} /></Component85></_Component1>;
      };
    }))();
  }
  r(e, {
    n: () => d,
    t: () => u
  });
});
e(`video-model-select-h0Vkxx9V`, e => {
  var a = i(`chevron-down-PhaicqTs`);
  var o = i(`group-select-Tl8F2BBA`);
  var c = i(`video-aT4xWyTh`);
  var l = i(`genjutsu-free-gens-badge-Sk0N8uzj`);
  var u = i(`group-select-value-input-slim-e43y1vLA`);
  var d;
  var f;
  var _Component10;
  function m() {
    return (m = n(() => {
      a.n();
      o.d();
      o.l();
      C();
      H();
      d = t(B());
      f = G();
      _Component10 = e => {
        var t;
        var n;
        var r;
        var i;
        var c;
        let {
          label: l,
          isPending: u,
          iconAccent: p,
          placeholder: m,
          className: h,
          isDisabled: g,
          onClick: _,
          onKeyDown: v,
          ...y
        } = e;
        let b = (0, o.f)();
        let x = b == null ? undefined : b.selectedItem;
        let {
          i18n: S
        } = L();
        let C = !x;
        let w = (t = (n = x != null && x.short_titleMsg ? S._(x.short_titleMsg) : x == null ? undefined : x.short_title) == null ? x != null && x.titleMsg ? S._(x.titleMsg) : x == null ? undefined : x.title : n) == null ? m : t;
        let T = x == null || (r = x.tags) == null ? undefined : r.find(e => e.variant === `warning`);
        const Component86 = `span`;
        const Component87 = `p`;
        const Component88 = `span`;
        const Component89 = `div`;
        const Component90 = `div`;
        const Component91 = `div`;
        const Component92 = `button`;
        return <_Component1 asChild={true}><Component92 {...y} type={`button`} aria-haspopup={`listbox`} aria-label={l} disabled={g || (b == null ? undefined : b.isDisabled)} aria-disabled={u || undefined} data-pending={u || undefined} onClick={e => {
            if (u) {
              e.preventDefault();
            }
            if (_ != null) {
              _(e);
            }
          }} onKeyDown={e => {
            if (!u && (b == null || !b.isOpen) && (e.key === `ArrowDown` || e.key === `ArrowUp`)) {
              e.preventDefault();
              if (b != null) {
                b.setOpen(true);
              }
            }
            if (v != null) {
              v(e);
            }
          }} className={(0, d.default)(`rounded-md transition`, `grid grid-cols-[1fr_auto] items-center gap-2 px-3 py-1.5`, `bg-neutral-surface-subtle hover:bg-white-8 active:bg-white-8`, u && `cursor-wait!`, h)}><Component91 className={`grid grid-flow-row-dense auto-rows-min items-center text-left`}><Component86 className={`text-caption-m font-medium text-text-secondary`}>{l}</Component86><Component90 className={`flex flex-col gap-1`}><Component89 className={`grid grid-flow-col-dense auto-cols-min gap-1 items-center`}><Component87 className={(0, d.default)(`text-caption-l font-medium rounded-lg truncate`, C && `text-text-secondary`, u && `bg-white-8 text-transparent! animate-pulse`)}>{w}</Component87>{x && !u && <Component88 className={(0, d.default)(`size-4 [&_svg]:size-full`, p && `text-primary`)}>{x.icon}</Component88>}</Component89>{T && <o.c {...T} variant={`info`} />}{x != null && (i = x.footer) != null && !!i.isVisibleOnSelect && (x == null || (c = x.footer) == null ? undefined : c.children)}</Component90></Component91><a.t className={`-rotate-90 size-4! text-text-secondary`} /></Component92></_Component1>;
      };
    }))();
  }
  function h(e) {
    let {
      items: t,
      value: n,
      tracking: r,
      onSelectModel: i,
      loading: a,
      triggerView: s = `default`,
      guardStrategy: d = `strict`,
      minimaxQuality: f,
      slimClassName: m,
      removeBadge: h,
      isKlingCanBeUnlimited: y,
      trigger: b,
      ...x
    } = e;
    let {
      _: S
    } = L();
    let [C, w] = (0, _.useState)(false);
    let T = E();
    let D = Jr();
    let O = (0, c.n)();
    let k = ln({
      gcTime: 0,
      staleTime: 0,
      refetchOnMount: `always`,
      refetchOnWindowFocus: `always`
    });
    let {
      data: A
    } = Pa();
    let j = Ma(A, `minimax_hailuo`);
    let M = (0, l.o)(A);
    let N = !!k.isLoading || !T.isLoaded || !!a;
    let P = typeof b == `function` ? b({
      isPending: N
    }) : b;
    let F = n == null ? n : Ia(n);
    let I = (0, _.useMemo)(() => t.flatMap(({
      children: e
    }) => e), [t]);
    let R = (0, _.useMemo)(() => t.map(e => ({
      ...e,
      children: e.children.map(e => {
        let {
          badges: t,
          ...n
        } = e;
        let r = n.id;
        if (h) {
          if (xt(r) && t != null && t.includes(`Unlimited`)) {
            return e;
          } else {
            return n;
          }
        }
        if (r === `genjutsu-flash`) {
          return e;
        }
        if (d === `allow-pass` || n.id === `lite`) {
          return n;
        }
        if (!O.canPass(r)) {
          return e;
        }
        let i = t == null ? undefined : t.filter(e => e !== `Premium`);
        if (i != null && i.some(e => typeof e != `string`)) {
          return {
            ...e,
            badges: i
          };
        } else {
          return n;
        }
      })
    })), [t, h, d, O]);
    let z = (0, _.useCallback)(e => {
      w(e);
      if (r) {
        _i(t => t.videoModelSelectClicked({
          enabled: e,
          ...r
        }));
      }
    }, [r]);
    let ee = (0, _.useCallback)(e => {
      if (T.isSignedIn) {
        O.handleFail(e);
        w(false);
        if (r) {
          _i(t => t.videoModelSelectOptionClicked({
            model_type: be[e],
            ...r
          }));
        }
      } else {
        zn(D, {
          source: `generation`,
          redirectPath: ii()
        });
      }
    }, [D, r, O, T.isSignedIn]);
    let te = (0, _.useCallback)(e => {
      let t = e;
      if (I.find(({
        id: e
      }) => e === t)) {
        if (d === `strict` && t !== `magi_2` && (t !== `minimax-2.3` || !j) && (t !== `hf-mult-motion-control` || !M) && !O.canPass(t)) {
          ee(t);
        } else {
          if (i != null) {
            i(t);
          }
          if (r) {
            _i(e => e.videoModelSelectOptionClicked({
              model_type: be[t],
              ...r
            }));
          }
        }
      }
    }, [ee, I, O, d, i, r, j, M]);
    return <o.n {...x} iconAccent={true} iconHighlight={true} isOpen={C} items={R} selectedKey={F} onOpenChange={z} onSelectionChange={te}>{P}{b == null && s === "default" && <_Component10 iconAccent={true} isPending={N} placeholder={S({
        id: `IYLy3q`
      })} className={`w-full flex-1`} label={S({
        id: `crUwTy`
      })} />}{b == null && s === `slim` && <u.t isPending={N} placeholder={S({
        id: `IYLy3q`
      })} className={(0, g.default)(`w-full flex-1`, m)} label={S({
        id: `crUwTy`
      })} />}</o.n>;
  }
  var g;
  var _;
  var v;
  function y() {
    return (y = n(() => {
      c.t();
      we();
      qn();
      Na();
      Aa();
      St();
      Fa();
      l.s();
      Et();
      ei();
      yi();
      o.r();
      m();
      u.n();
      $n();
      H();
      g = t(B());
      oi();
      _ = W();
      v = G();
    }))();
  }
  r(e, {
    n: () => y,
    t: () => h
  });
});
e(`adjust-textarea-height-eFs-kCw8`, e => {
  function t(e, t, n = 450) {
    e.style.height = `auto`;
    if (e.value === `` && t) {
      e.style.height = `${t}px`;
    }
    let r = Math.min(e.scrollHeight, n);
    e.style.height = `${r}px`;
  }
  function i() {
    return (i = n(() => {}))();
  }
  r(e, {
    n: () => i,
    t: () => t
  });
});
e(`textarea-s4a04E3v`, e => {
  var a = i(`adjust-textarea-height-eFs-kCw8`);
  function o(e) {
    let {
      _: t
    } = L();
    let {
      value: n,
      label: r = t({
        id: `W9uQXX`
      }),
      className: i,
      labelClassName: o,
      titleClassName: u,
      maxAutoHeight: d,
      ...f
    } = e;
    let p = (0, c.useRef)(null);
    (0, c.useEffect)(() => {
      if (p.current) {
        (0, a.t)(p.current, undefined, d);
      }
    }, [n, d]);
    const Component93 = `span`;
    const Component94 = `textarea`;
    const Component95 = `label`;
    return <Component95 className={(0, s.default)(`block relative p-3 pb-1 2xl:p-4 bg-neutral-surface-subtle rounded-xl`, o)}>{r && <Component93 className={(0, s.default)(`text-text-secondary text-caption-l font-medium mb-1`, u)}>{r}</Component93>}<Component94 id={`prompt`} ref={p} className={(0, s.default)(`text-font-primary placeholder:text-font-secondary`, `text-caption-l`, `hide-scrollbar`, `border-none w-full`, `resize-none`, ` overflow-y-auto`, `transition-height`, i)} value={n} {...f} /></Component95>;
  }
  var s;
  var c;
  var l;
  function u() {
    return (u = n(() => {
      H();
      s = t(B());
      c = W();
      l = G();
    }))();
  }
  r(e, {
    n: () => u,
    t: () => o
  });
});
e(`generate-MQqRIzbV`, e => {
  var t;
  var i;
  function a() {
    return (a = n(() => {
      u();
      t = G();
      const Component96 = `path`;
      i = c(14)(<Component96 fillRule={`evenodd`} clipRule={`evenodd`} d={`M6.6497 0.375C6.92585 0.375 7.1497 0.598858 7.1497 0.875V1.45833C7.1497 1.48967 7.14682 1.52033 7.14131 1.55006C7.17104 1.54455 7.2017 1.54167 7.23304 1.54167H7.81637C8.09251 1.54167 8.31637 1.76552 8.31637 2.04167C8.31637 2.31781 8.09251 2.54167 7.81637 2.54167H7.23304C7.2017 2.54167 7.17104 2.53878 7.14131 2.53327C7.14682 2.56301 7.1497 2.59367 7.1497 2.625V3.20833C7.1497 3.48448 6.92585 3.70833 6.6497 3.70833C6.37356 3.70833 6.1497 3.48448 6.1497 3.20833V2.625C6.1497 2.59367 6.15259 2.56301 6.1581 2.53327C6.12836 2.53878 6.0977 2.54167 6.06637 2.54167H5.48304C5.20689 2.54167 4.98304 2.31781 4.98304 2.04167C4.98304 1.76552 5.20689 1.54167 5.48304 1.54167H6.06637C6.0977 1.54167 6.12836 1.54455 6.1581 1.55006C6.15259 1.52033 6.1497 1.48967 6.1497 1.45833V0.875C6.1497 0.598858 6.37356 0.375 6.6497 0.375ZM6.55797 1.94994C6.56349 1.97967 6.56637 2.01033 6.56637 2.04167C6.56637 2.073 6.56349 2.10366 6.55797 2.1334C6.58771 2.12788 6.61837 2.125 6.6497 2.125C6.68104 2.125 6.7117 2.12788 6.74143 2.1334C6.73592 2.10366 6.73304 2.073 6.73304 2.04167C6.73304 2.01033 6.73592 1.97967 6.74143 1.94994C6.7117 1.95545 6.68104 1.95833 6.6497 1.95833C6.61837 1.95833 6.58771 1.95545 6.55797 1.94994ZM2.625 1.54167C2.90114 1.54167 3.125 1.76552 3.125 2.04167V2.91667C3.125 3.19281 2.90114 3.41667 2.625 3.41667C2.34886 3.41667 2.125 3.19281 2.125 2.91667V2.04167C2.125 1.76552 2.34886 1.54167 2.625 1.54167ZM8.5294 3.09641C9.18027 2.44554 10.2355 2.44554 10.8864 3.09641C11.5373 3.74729 11.5373 4.80256 10.8864 5.45344L9.23651 7.10335L4.28676 12.0531C3.63588 12.704 2.58061 12.704 1.92974 12.0531C1.27886 11.4022 1.27886 10.347 1.92974 9.69608L6.87948 4.74633L8.5294 3.09641ZM10.1793 3.80352C9.91896 3.54317 9.49685 3.54317 9.23651 3.80352L7.94014 5.09988L8.88295 6.04269L10.1793 4.74633C10.4397 4.48598 10.4397 4.06387 10.1793 3.80352ZM8.17585 6.7498L7.23304 5.80699L2.63684 10.4032C2.37649 10.6635 2.37649 11.0856 2.63684 11.346C2.89719 11.6063 3.3193 11.6063 3.57965 11.346L8.17585 6.7498ZM0.375 3.79167C0.375 3.51552 0.598858 3.29167 0.875 3.29167H1.75C2.02614 3.29167 2.25 3.51552 2.25 3.79167C2.25 4.06781 2.02614 4.29167 1.75 4.29167H0.875C0.598858 4.29167 0.375 4.06781 0.375 3.79167ZM3 3.79167C3 3.51552 3.22386 3.29167 3.5 3.29167H4.375C4.65114 3.29167 4.875 3.51552 4.875 3.79167C4.875 4.06781 4.65114 4.29167 4.375 4.29167H3.5C3.22386 4.29167 3 4.06781 3 3.79167ZM2.625 4.16667C2.90114 4.16667 3.125 4.39052 3.125 4.66667V5.54167C3.125 5.81781 2.90114 6.04167 2.625 6.04167C2.34886 6.04167 2.125 5.81781 2.125 5.54167V4.66667C2.125 4.39052 2.34886 4.16667 2.625 4.16667ZM11.375 7.95833C11.6511 7.95833 11.875 8.18219 11.875 8.45833V9.04167C11.875 9.073 11.8721 9.10366 11.8666 9.1334C11.8963 9.12788 11.927 9.125 11.9583 9.125H12.5417C12.8178 9.125 13.0417 9.34886 13.0417 9.625C13.0417 9.90114 12.8178 10.125 12.5417 10.125H11.9583C11.927 10.125 11.8963 10.1221 11.8666 10.1166C11.8721 10.1463 11.875 10.177 11.875 10.2083V10.7917C11.875 11.0678 11.6511 11.2917 11.375 11.2917C11.0989 11.2917 10.875 11.0678 10.875 10.7917V10.2083C10.875 10.177 10.8779 10.1463 10.8834 10.1166C10.8537 10.1221 10.823 10.125 10.7917 10.125H10.2083C9.93219 10.125 9.70833 9.90114 9.70833 9.625C9.70833 9.34886 9.93219 9.125 10.2083 9.125H10.7917C10.823 9.125 10.8537 9.12788 10.8834 9.1334C10.8779 9.10366 10.875 9.073 10.875 9.04167V8.45833C10.875 8.18219 11.0989 7.95833 11.375 7.95833ZM11.2833 9.53327C11.2888 9.56301 11.2917 9.59367 11.2917 9.625C11.2917 9.65633 11.2888 9.68699 11.2833 9.71673C11.313 9.71122 11.3437 9.70833 11.375 9.70833C11.4063 9.70833 11.437 9.71122 11.4667 9.71673C11.4612 9.68699 11.4583 9.65633 11.4583 9.625C11.4583 9.59367 11.4612 9.56301 11.4667 9.53327C11.437 9.53878 11.4063 9.54167 11.375 9.54167C11.3437 9.54167 11.313 9.53878 11.2833 9.53327Z`} fill={`currentColor`} />);
    }))();
  }
  r(e, {
    n: () => a,
    t: () => i
  });
});
e(`enhance-prompt-switch-LLOWkzHV`, e => {
  var a = i(`generate-MQqRIzbV`);
  function o(e) {
    let {
      enhanceEnabled: t,
      onEnableToggle: n,
      Icon: _Component11,
      textStateOn: i,
      textStateOff: o,
      disabled: l,
      className: u,
      ariaLabel: d,
      onKeyDown: f
    } = e;
    let {
      _: p
    } = L();
    let m = t ? i == null ? p({
      id: `1LMJwn`
    }) : i : o == null ? p({
      id: `S1GNul`
    }) : o;
    let h = p(t ? {
      id: `Z5HWHd`
    } : {
      id: `az8lvo`
    });
    const Component97 = `span`;
    const Component98 = `span`;
    const Component99 = `span`;
    const Component100 = `input`;
    const Component101 = `label`;
    return <Component101 className={(0, s.default)(`whitespace-nowrap`, `cursor-pointer select-none`, `flex justify-center items-center gap-1.5`, `px-1.5 py-1 w-fit rounded-lg`, `bg-page-primary`, t && !l ? `text-white` : `text-font-secondary`, l && `opacity-50 cursor-not-allowed pointer-events-none`, u)}><Component97>{_Component11 && <_Component11 className={`size-3.5`} />}{!_Component11 && <a.t className={`size-3.5`} />}</Component97><Component98 className={(0, s.default)(`hidden lg:block text-caption-m font-medium`)}>{m}</Component98><Component99 className={(0, s.default)(`block lg:hidden text-caption-m font-medium`)}>{h}</Component99><Component100 checked={t} value={String(t)} name={`enhancePrompt`} type={`checkbox`} aria-label={d} className={`sr-only`} disabled={l} onKeyDown={f} onChange={() => {
        if (!l) {
          n(!t);
        }
      }} /></Component101>;
  }
  var s;
  var c;
  function l() {
    return (l = n(() => {
      a.n();
      H();
      s = t(B());
      c = G();
    }))();
  }
  r(e, {
    n: () => l,
    t: () => o
  });
});
e(`motion-button-DRg4_yI0`, e => {
  function i({
    className: e,
    ...t
  }) {
    return <_Component12 size={`xs`} variant={`secondary`} color={`neutral`} style={{
      backdropFilter: `blur(4.5px)`
    }} className={(0, a.default)(`interactive-tap`, `bg-madi-black! text-white`, `hover:bg-primary! hover:text-black border-white-6`, e)} {...t} />;
  }
  var a;
  var o;
  function s() {
    return (s = n(() => {
      Lr();
      a = t(B());
      W();
      o = G();
    }))();
  }
  r(e, {
    n: () => s,
    t: () => i
  });
});
e(`title-tOyVWDjl`, e => {
  function _Component13() {
    const Component102 = `div`;
    return <Component102 className={(0, a.default)(`absolute inset-0 size-full rounded-md`, `bg-black-30 duration-75`)} />;
  }
  var a;
  var o;
  function s() {
    return (s = n(() => {
      a = t(B());
      o = G();
    }))();
  }
  function c({
    isTesting: e,
    name: t,
    description: n,
    className: r
  }) {
    const Component103 = `p`;
    const Component104 = `figcaption`;
    return <u.Fragment><_Component13 /><Component104 style={{
        wordBreak: `break-word`
      }} className={(0, l.default)(`z-2 absolute inset-1/2 -translate-1/2 w-full h-fit`, `font-grotesk font-bold  text-primary text-h5  text-center uppercase`, e && `text-caption-m!`, !t && `hidden`, `px-0.5`, r)}>{t}{n && <Component103 className={`text-caption-l text-text-secondary text-center font-medium normal-case`}>{n}</Component103>}</Component104></u.Fragment>;
  }
  var l;
  var u;
  function d() {
    return (d = n(() => {
      s();
      l = t(B());
      W();
      u = G();
    }))();
  }
  r(e, {
    n: () => d,
    t: () => c
  });
});
e(`audio-api-cUZuKc-i`, e => {
  async function t(e, t, n) {
    if (!fe(t)) {
      return null;
    }
    try {
      let e = await gr(Jn(`/input-audios/${qr(t)}`), {
        method: `GET`,
        headers: wr(),
        signal: n == null ? undefined : n.signal
      });
      if (e.ok) {
        return await e.json();
      } else {
        return null;
      }
    } catch (e) {
      return null;
    }
  }
  async function i(e, t) {
    let n = await fetch(Jn(`/audio/batch`), {
      method: `DELETE`,
      headers: fi(ai(e)),
      body: JSON.stringify(t)
    });
    await Pr.assert(n);
  }
  function a() {
    return (a = n(() => {
      yi();
      cr();
      ue();
    }))();
  }
  r(e, {
    n: () => t,
    r: () => a,
    t: () => i
  });
});
e(`submit-veo3-job-mLvW2Ic3`, e => {
  async function t(e, t) {
    if (Wn({
      jobSetType: `veo3`,
      params: t
    })) {
      throw new Sr(`model-unavailable`, D._({
        id: `rRqqVR`
      }));
    }
    return fetch(Jn(`/jobs/veo3`), {
      method: `POST`,
      headers: fi(ai(e)),
      body: JSON.stringify({
        params: t
      }),
      credentials: undefined
    });
  }
  async function i(e, t, n) {
    if (Wn({
      jobSetType: `veo3_speak`,
      params: t
    })) {
      throw new Sr(`model-unavailable`, D._({
        id: `rRqqVR`
      }));
    }
    return fetch(Jn(`/jobs/veo3-speak`), {
      method: `POST`,
      headers: fi(ai(e)),
      body: JSON.stringify({
        params: t,
        client_meta: n
      }),
      credentials: undefined
    });
  }
  function a() {
    return (a = n(() => {
      Be();
      yi();
      Er();
      U();
    }))();
  }
  r(e, {
    n: () => t,
    r: () => i,
    t: () => a
  });
});
e(`submit-2edOPjPW`, e => {
  var t = i(`use-job-error-handler-u_jAmhQa`);
  var a = i(`use-job-optimistic-WdGeWnme`);
  var o = i(`submit-veo3-job-mLvW2Ic3`);
  async function s(e, t) {
    return fetch(Jn(`/jobs/image2video-extend-v2`), {
      method: `POST`,
      headers: fi(ai(e)),
      body: JSON.stringify({
        params: t
      }),
      credentials: undefined
    });
  }
  function c() {
    return (c = n(() => {
      yi();
    }))();
  }
  function l(e) {
    let n = R();
    let r = Vn();
    let i = (0, a.n)();
    let o = (0, t.n)();
    return T({
      ...e,
      mutationFn: async e => {
        let t = await r.getUserPayload(e.withAuthGuard);
        return new u(t, e.params).execute(e.withGuards, true);
      },
      onSuccess: (t, r, a) => {
        var o;
        if (r.withFeedOptimistic) {
          i(n, r.withFeedOptimistic.feed, t.job_sets);
        }
        if (e != null && (o = e.onSuccess) != null) {
          o.call(e, t, r, a);
        }
      },
      onError: (t, n, r) => {
        var i;
        if (!o(`avatar`, t, n) && e != null && (i = e.onError) != null) {
          i.call(e, t, n, r);
        }
      }
    });
  }
  var u;
  function d() {
    return (d = n(() => {
      c();
      Ni();
      it();
      t.t();
      a.t();
      re();
      ne();
      Ce();
      u = class extends Un {
        constructor(e, t) {
          super(e, t);
        }
        ensureSubmitRequest(e) {
          if (e.workspace.type !== `shared`) {
            Li.assertSubscriptionPlan(`speak-hf-v2`, e);
          }
          return true;
        }
        async submit(e) {
          return s(this.userPayload.authToken, e);
        }
      };
    }))();
  }
  async function f(e, t, n) {
    return fetch(Jn(`/jobs/infinite-talk`), {
      method: `POST`,
      headers: fi(ai(e)),
      body: JSON.stringify({
        params: t,
        client_meta: n
      }),
      credentials: undefined
    });
  }
  function p() {
    return (p = n(() => {
      yi();
    }))();
  }
  function m(e) {
    let n = R();
    let r = Vn();
    let i = (0, a.n)();
    let o = (0, t.n)();
    return T({
      ...e,
      mutationFn: async e => {
        let t = await r.getUserPayload(e.withAuthGuard);
        return new h(t, e.params).execute(e.withGuards, true);
      },
      onSuccess: (t, r, a) => {
        var o;
        if (r.withFeedOptimistic) {
          i(n, r.withFeedOptimistic.feed, t.job_sets);
        }
        if (e != null && (o = e.onSuccess) != null) {
          o.call(e, t, r, a);
        }
      },
      onError: (t, n, r) => {
        var i;
        if (!o(`avatar`, t, n) && e != null && (i = e.onError) != null) {
          i.call(e, t, n, r);
        }
      }
    });
  }
  var h;
  function g() {
    return (g = n(() => {
      p();
      Ni();
      it();
      t.t();
      a.t();
      Ce();
      Er();
      U();
      re();
      ne();
      h = class extends Un {
        constructor(e, t, n) {
          super(e, t);
          this.meta = n;
        }
        ensureSubmitRequest(e, t) {
          if (e.workspace.type === `shared`) {
            return true;
          }
          if (!t.input_audio.url.includes(`.wav`)) {
            throw new rr(`infinite-talk-validation-audio-format`, D._({
              id: `Z3FNt1`
            }));
          }
          Li.assertSubscriptionPlan(`infinite_talk`, e);
          return true;
        }
        async submit(e) {
          return f(this.userPayload.authToken, e, this.meta);
        }
      };
    }))();
  }
  async function _(e, t) {
    return fetch(Jn(`/jobs/kling2-6-lipsync`), {
      method: `POST`,
      headers: fi(ai(e)),
      body: JSON.stringify({
        params: t
      }),
      credentials: undefined
    });
  }
  function v() {
    return (v = n(() => {
      yi();
    }))();
  }
  function y(e) {
    let n = R();
    let r = Vn();
    let i = (0, a.n)();
    let o = (0, t.n)();
    return T({
      ...e,
      mutationFn: async e => {
        let t = await r.getUserPayload(e.withAuthGuard);
        return new b(t, e.params).execute(e.withGuards, true);
      },
      onSuccess: (t, r, a) => {
        var o;
        if (r.withFeedOptimistic) {
          i(n, r.withFeedOptimistic.feed, t.job_sets);
        }
        if (e != null && (o = e.onSuccess) != null) {
          o.call(e, t, r, a);
        }
      },
      onError: (t, n, r) => {
        var i;
        if (!o(`avatar`, t, n) && e != null && (i = e.onError) != null) {
          i.call(e, t, n, r);
        }
      }
    });
  }
  var b;
  function x() {
    return (x = n(() => {
      Ni();
      it();
      t.t();
      a.t();
      re();
      ne();
      v();
      Ce();
      b = class extends Un {
        constructor(e, t) {
          super(e, t);
        }
        ensureSubmitRequest(e) {
          if (e.workspace.type !== `shared`) {
            Li.assertSubscriptionPlan(`kling-2-6-lipsync`, e);
          }
          return true;
        }
        async submit(e) {
          return _(this.userPayload.authToken, e);
        }
      };
    }))();
  }
  async function S(e, t, n) {
    return fetch(Jn(`/jobs/kling-lipsync`), {
      method: `POST`,
      headers: fi(ai(e)),
      body: JSON.stringify({
        params: t,
        client_meta: n
      }),
      credentials: undefined
    });
  }
  function C() {
    return (C = n(() => {
      yi();
    }))();
  }
  function w(e) {
    let n = R();
    let r = Vn();
    let i = (0, a.n)();
    let o = (0, t.n)();
    return T({
      ...e,
      mutationFn: async e => {
        let t = await r.getUserPayload(e.withAuthGuard);
        return new E(t, e.params).execute(e.withGuards, true);
      },
      onSuccess: (t, r, a) => {
        var o;
        if (r.withFeedOptimistic) {
          i(n, r.withFeedOptimistic.feed, t.job_sets);
        }
        if (e != null && (o = e.onSuccess) != null) {
          o.call(e, t, r, a);
        }
      },
      onError: (t, n, r) => {
        var i;
        if (!o(`avatar`, t, n) && e != null && (i = e.onError) != null) {
          i.call(e, t, n, r);
        }
      }
    });
  }
  var E;
  function O() {
    return (O = n(() => {
      C();
      Ni();
      it();
      t.t();
      a.t();
      Ce();
      ti();
      Er();
      U();
      re();
      ne();
      E = class extends Un {
        constructor(e, t, n) {
          super(e, t);
          this.meta = n;
        }
        async _validateVideo(e) {
          let t = await Xn(e);
          if (Number.isFinite(t) && t <= 2) {
            throw new lr(`video-validation-duration`, D._({
              id: `y4C7Yf`
            }));
          }
        }
        async validateVideo(e) {
          let t = e.input_video;
          if (t == null || !t.url) {
            throw new lr(`video-required`, D._({
              id: `72rZFD`
            }));
          }
          await this._validateVideo(t.url);
        }
        ensureSubmitRequest(e, t) {
          if (e.workspace.type !== `shared`) {
            Li.assertSubscriptionPlan(`kling-lipsync`, e);
          }
          return true;
        }
        async submit(e) {
          await this.validateVideo(e);
          return S(this.userPayload.authToken, e, this.meta);
        }
      };
    }))();
  }
  async function k(e, t) {
    return fetch(Jn(`/jobs/kling-speak`), {
      method: `POST`,
      headers: fi(ai(e)),
      body: JSON.stringify({
        params: t
      }),
      credentials: undefined
    });
  }
  function A() {
    return (A = n(() => {
      yi();
    }))();
  }
  function j(e) {
    let n = R();
    let r = Vn();
    let i = (0, a.n)();
    let o = (0, t.n)();
    return T({
      ...e,
      mutationFn: async e => {
        let t = await r.getUserPayload(e.withAuthGuard);
        return new M(t, e.params).execute(e.withGuards, true);
      },
      onSuccess: (t, r, a) => {
        var o;
        if (r.withFeedOptimistic) {
          i(n, r.withFeedOptimistic.feed, t.job_sets);
        }
        if (e != null && (o = e.onSuccess) != null) {
          o.call(e, t, r, a);
        }
      },
      onError: (t, n, r) => {
        var i;
        if (!o(`avatar`, t, n) && e != null && (i = e.onError) != null) {
          i.call(e, t, n, r);
        }
      }
    });
  }
  var M;
  function N() {
    return (N = n(() => {
      Ni();
      it();
      t.t();
      a.t();
      re();
      ne();
      A();
      Ce();
      M = class extends Un {
        constructor(e, t) {
          super(e, t);
        }
        ensureSubmitRequest(e) {
          if (e.workspace.type !== `shared`) {
            Li.assertSubscriptionPlan(`kling-speak`, e);
          }
          return true;
        }
        async submit(e) {
          return k(this.userPayload.authToken, e);
        }
      };
    }))();
  }
  async function P(e, t, n) {
    return fetch(Jn(`/jobs/sync-so`), {
      method: `POST`,
      headers: fi(ai(e)),
      body: JSON.stringify({
        params: t,
        client_meta: n
      }),
      credentials: undefined
    });
  }
  function F() {
    return (F = n(() => {
      yi();
    }))();
  }
  function I(e) {
    let n = R();
    let r = Vn();
    let i = (0, a.n)();
    let o = (0, t.n)();
    return T({
      ...e,
      mutationFn: async e => {
        let t = await r.getUserPayload(e.withAuthGuard);
        return new L(t, e.params).execute(e.withGuards, true);
      },
      onSuccess: (t, r, a) => {
        var o;
        if (r.withFeedOptimistic) {
          i(n, r.withFeedOptimistic.feed, t.job_sets);
        }
        if (e != null && (o = e.onSuccess) != null) {
          o.call(e, t, r, a);
        }
      },
      onError: (t, n, r) => {
        var i;
        if (!o(`avatar`, t, n) && e != null && (i = e.onError) != null) {
          i.call(e, t, n, r);
        }
      }
    });
  }
  var L;
  function z() {
    return (z = n(() => {
      F();
      Ni();
      it();
      t.t();
      a.t();
      Ce();
      re();
      ne();
      L = class extends Un {
        constructor(e, t, n) {
          super(e, t);
          this.meta = n;
        }
        ensureSubmitRequest(e, t) {
          if (e.workspace.type !== `shared`) {
            Li.assertSubscriptionPlan(`sync-so`, e);
          }
          return true;
        }
        async submit(e) {
          return P(this.userPayload.authToken, e, this.meta);
        }
      };
    }))();
  }
  function ee(e) {
    let n = R();
    let r = Vn();
    let i = (0, a.n)();
    let o = (0, t.n)();
    return T({
      ...e,
      mutationFn: async e => {
        let t = await r.getUserPayload(e.withAuthGuard);
        return new te(t, e.params, e.meta).execute(e.withGuards, true);
      },
      onSuccess: (t, r, a) => {
        var o;
        if (r.withFeedOptimistic) {
          i(n, r.withFeedOptimistic.feed, t.job_sets);
        }
        if (e != null && (o = e.onSuccess) != null) {
          o.call(e, t, r, a);
        }
      },
      onError: (t, n, r) => {
        var i;
        if (!o(`avatar`, t, n) && e != null && (i = e.onError) != null) {
          i.call(e, t, n, r);
        }
      }
    });
  }
  var te;
  function B() {
    return (B = n(() => {
      o.t();
      Ni();
      it();
      t.t();
      a.t();
      re();
      ne();
      Ce();
      te = class extends Un {
        constructor(e, t, n) {
          super(e, t);
          this.meta = n;
        }
        ensureSubmitRequest(e, t) {
          if (e.workspace.type === `shared`) {
            return true;
          }
          let n = t.model === `veo-3-fast` ? `speak-veo-fast` : `speak-veo-preview`;
          Li.assertSubscriptionPlan(n, e);
          return true;
        }
        async submit(e) {
          return (0, o.r)(this.userPayload.authToken, e, this.meta);
        }
      };
    }))();
  }
  async function V(e, t, n) {
    return fetch(Jn(`/jobs/wan2-5-speak`), {
      method: `POST`,
      headers: fi(ai(e)),
      body: JSON.stringify({
        ...n,
        params: t
      }),
      credentials: undefined
    });
  }
  function H() {
    return (H = n(() => {
      yi();
    }))();
  }
  function ie(e) {
    let n = R();
    let r = Vn();
    let i = (0, a.n)();
    let o = (0, t.n)();
    return T({
      ...e,
      mutationFn: async e => {
        let t = await r.getUserPayload(e.withAuthGuard);
        return new W(t, e.params, {
          use_unlimited: e.use_unlimited,
          use_alibaba: e.use_alibaba
        }).execute(e.withGuards, true);
      },
      onSuccess: (t, r, a) => {
        var o;
        if (r.withFeedOptimistic) {
          i(n, r.withFeedOptimistic.feed, t.job_sets);
        }
        if (e != null && (o = e.onSuccess) != null) {
          o.call(e, t, r, a);
        }
      },
      onError: (t, n, r) => {
        var i;
        if (!o(`avatar`, t, n) && e != null && (i = e.onError) != null) {
          i.call(e, t, n, r);
        }
      }
    });
  }
  var W;
  function G() {
    return (G = n(() => {
      Ni();
      it();
      t.t();
      a.t();
      Ce();
      re();
      ne();
      H();
      W = class extends Un {
        constructor(e, t, n) {
          super(e, t);
          this.meta = n;
        }
        ensureSubmitRequest(e, t) {
          if (e.workspace.type !== `shared`) {
            Li.assertSubscriptionPlan(`speak-wan-2.5`, e);
          }
          return true;
        }
        async submit(e) {
          var t;
          var n;
          var r;
          return V(this.userPayload.authToken, e, {
            use_alibaba: (t = (n = this.meta) == null ? undefined : n.use_alibaba) == null ? null : t,
            use_unlim: (r = this.meta) == null ? undefined : r.use_unlimited
          });
        }
      };
    }))();
  }
  r(e, {
    a: () => z,
    c: () => j,
    d: () => x,
    f: () => y,
    g: () => l,
    h: () => d,
    i: () => ee,
    l: () => O,
    m: () => m,
    n: () => ie,
    o: () => I,
    p: () => g,
    r: () => B,
    s: () => N,
    t: () => G,
    u: () => w
  });
});
e(`submit-veo3-1-job-7v-r8nbo`, e => {
  async function t(e, t, n) {
    return fetch(Jn(`/jobs/veo3-1`), {
      method: `POST`,
      headers: fi(ai(e)),
      body: JSON.stringify({
        ...n,
        params: t
      }),
      credentials: undefined
    });
  }
  async function i(e, t, n) {
    return fetch(Jn(`/jobs/veo3-1-speak`), {
      method: `POST`,
      headers: fi(ai(e)),
      body: JSON.stringify({
        params: t,
        client_meta: n
      }),
      credentials: undefined
    });
  }
  function a() {
    return (a = n(() => {
      yi();
    }))();
  }
  r(e, {
    n: () => i,
    r: () => t,
    t: () => a
  });
});
e(`video-dxW7OIy-`, e => {
  var t;
  function i() {
    return (i = n(() => {
      t = {
        fnfJob: `image2video`
      };
    }))();
  }
  r(e, {
    n: () => i,
    t: () => t
  });
});
e(`video-7TX0ESP2`, e => {
  var t = i(`use-job-error-handler-u_jAmhQa`);
  var a = i(`use-job-optimistic-WdGeWnme`);
  var o = i(`video-dxW7OIy-`);
  async function s(e, t, n) {
    return fetch(Jn(`/jobs/image2video-mix`), {
      method: `POST`,
      headers: fi(ai(e)),
      body: JSON.stringify({
        params: t,
        ...((n == null ? undefined : n.isFirstGen) && {
          is_first_gen: true
        })
      }),
      credentials: undefined
    });
  }
  function c() {
    return (c = n(() => {
      yi();
    }))();
  }
  function l(e) {
    let n = R();
    let {
      getUserPayload: r
    } = Vn();
    let i = (0, a.n)();
    let o = (0, t.n)();
    let s = Ba(`video`);
    return T({
      ...e,
      mutationFn: async e => {
        let t = await r(e.withAuthGuard);
        let n = new u(t, e.params, {
          isFirstGen: e.isFirstGen
        });
        return Va({
          fnfSubmit: s,
          fnfJob: `image2video_mix`,
          job: n,
          user: t,
          params: e.params,
          withGuards: e.withGuards,
          context: {
            isFirstGen: e.isFirstGen
          }
        });
      },
      onSuccess: (t, r, a) => {
        var o;
        if (r.withFeedOptimistic) {
          var s;
          i(n, r.withFeedOptimistic.feed, t.job_sets, {
            folderId: r == null || (s = r.params) == null ? undefined : s.folder_id
          });
        }
        if (e != null && (o = e.onSuccess) != null) {
          o.call(e, t, r, a);
        }
      },
      onError: (t, n, r) => {
        var i;
        if (n.silent) {
          var a;
          if (e != null && (a = e.onError) != null) {
            a.call(e, t, n, r);
          }
        } else if (!o(`video`, t, n) && e != null && (i = e.onError) != null) {
          i.call(e, t, n, r);
        }
      }
    });
  }
  var u;
  function d() {
    return (d = n(() => {
      c();
      Ni();
      it();
      za();
      t.t();
      a.t();
      Ce();
      re();
      ne();
      u = class extends Un {
        constructor(e, t, n) {
          super(e, t);
          this.options = n;
        }
        ensureSubmitRequest(e, t) {
          if (e.workspace.type !== `shared`) {
            Li.assertSubscriptionPlan(t.model, e);
            if (t.input_image_end) {
              Fi.assertSubscriptionPlan(`videoStartEndFrame`, e);
            }
          }
          return true;
        }
        async submit(e) {
          var t;
          return s(this.userPayload.authToken, e, {
            isFirstGen: (t = this.options) == null ? undefined : t.isFirstGen
          });
        }
      };
    }))();
  }
  async function f(e, t) {
    let {
      is_first_gen: n,
      ...r
    } = t;
    return fetch(Jn(`/jobs/image2video`), {
      method: `POST`,
      headers: fi(ai(e)),
      body: JSON.stringify({
        ...r,
        ...(n && {
          is_first_gen: true
        })
      }),
      credentials: undefined
    });
  }
  function p() {
    return (p = n(() => {
      yi();
    }))();
  }
  function m(e) {
    let n = Vn();
    let r = (0, a.n)();
    let i = (0, t.n)();
    let s = Ba(`video`);
    let c = R();
    return T({
      ...e,
      mutationFn: async e => {
        let t = await n.getUserPayload(e.withAuthGuard);
        let r = new h(t, e.params, {
          isFirstGen: e.isFirstGen
        });
        return Va({
          fnfSubmit: s,
          fnfJob: o.t.fnfJob,
          job: r,
          user: t,
          params: e.params,
          withGuards: e.withGuards,
          context: {
            isFirstGen: e.isFirstGen
          }
        });
      },
      onSuccess: (t, n, i) => {
        var a;
        if (n.withFeedOptimistic) {
          var o;
          r(c, n.withFeedOptimistic.feed, t.job_sets, {
            folderId: n == null || (o = n.params) == null ? undefined : o.folder_id
          });
        }
        if (e != null && (a = e.onSuccess) != null) {
          a.call(e, t, n, i);
        }
      },
      onError: (t, n, r) => {
        var a;
        if (n.silent) {
          var o;
          if (e != null && (o = e.onError) != null) {
            o.call(e, t, n, r);
          }
        } else if (!i(`video`, t, n) && e != null && (a = e.onError) != null) {
          a.call(e, t, n, r);
        }
      }
    });
  }
  var h;
  function g() {
    return (g = n(() => {
      p();
      Ni();
      o.n();
      it();
      za();
      t.t();
      a.t();
      Ce();
      re();
      ne();
      h = class extends Un {
        constructor(e, t, n) {
          super(e, t);
          this.options = n;
        }
        ensureSubmitRequest(e, t) {
          if (e.workspace.type !== `shared`) {
            Li.assertSubscriptionPlan(t.model, e);
            if (t.input_image_end) {
              Fi.assertSubscriptionPlan(`videoStartEndFrame`, e);
            }
          }
          return true;
        }
        async submit(e) {
          var t;
          return f(this.userPayload.authToken, {
            params: e,
            is_first_gen: (t = this.options) == null ? undefined : t.isFirstGen
          });
        }
      };
    }))();
  }
  r(e, {
    i: () => l,
    n: () => m,
    r: () => d,
    t: () => g
  });
});
e(`arrow-right-ekJp2vDP`, e => {
  var t;
  var i;
  function a() {
    return (a = n(() => {
      u();
      t = G();
      const Component105 = `path`;
      i = c(24)(<Component105 fillRule={`evenodd`} clipRule={`evenodd`} d={`M10.3536 4.64645L10 5H10L10.3536 4.64645ZM9.64645 4.64645L10 5H10L9.64645 4.64645ZM17.3536 11.6464L17 12V12L17.3536 11.6464ZM17.7071 12L18.0607 12.3536L18.4142 12L18.0607 11.6464L17.7071 12ZM17.3536 12.3536L17 12V12L17.3536 12.3536ZM10.3536 19.3536L10.7071 19.7071H10.7071L10.3536 19.3536ZM9.64645 19.3536L9.29289 19.7071L9.29289 19.7071L9.64645 19.3536ZM9.64645 18.6464L9.29289 18.2929L9.29289 18.2929L9.64645 18.6464ZM16.2929 12L16.6464 12.3536L17 12L16.6464 11.6464L16.2929 12ZM9.64645 5.35355L10 5V5L9.64645 5.35355ZM10.7071 4.29289C10.3166 3.90237 9.68342 3.90237 9.29289 4.29289L10 5H10L10.7071 4.29289ZM17.7071 11.2929L10.7071 4.29289L10 5L17 12L17.7071 11.2929ZM18.0607 11.6464L17.7071 11.2929L17 12L17.3536 12.3536L18.0607 11.6464ZM17.7071 12.7071L18.0607 12.3536L17.3536 11.6464L17 12L17.7071 12.7071ZM10.7071 19.7071L17.7071 12.7071L17 12L10 19L10.7071 19.7071ZM9.29289 19.7071C9.68342 20.0976 10.3166 20.0976 10.7071 19.7071L10 19H10L9.29289 19.7071ZM9.29289 18.2929C8.90237 18.6834 8.90237 19.3166 9.29289 19.7071L10 19L10 19L9.29289 18.2929ZM15.9393 11.6464L9.29289 18.2929L10 19L16.6464 12.3536L15.9393 11.6464ZM9.29289 5.70711L15.9393 12.3536L16.6464 11.6464L10 5L9.29289 5.70711ZM9.29289 4.29289C8.90237 4.68342 8.90237 5.31658 9.29289 5.70711L10 5V5L9.29289 4.29289Z`} fill={`currentColor`} />);
    }))();
  }
  r(e, {
    n: () => a,
    t: () => i
  });
});
e(`input-helper-1jkGu8XF`, e => {
  var t = i(`info-aku4XcMX`);
  var a;
  var o;
  var s;
  function c() {
    return (c = n(() => {
      t.n();
      sa();
      a = G();
      o = <t.t className={`size-5 shrink-0`} />;
      s = e => {
        let {
          children: t,
          error: n,
          noMargin: r,
          className: i,
          icon: s,
          ...c
        } = e;
        const Component106 = `p`;
        return <Component106 {...c} className={ua({
          error: n,
          noMargin: r
        }, i)}>{s == null ? o : s}{t}</Component106>;
      };
    }))();
  }
  r(e, {
    n: () => c,
    t: () => s
  });
});
e(`text-area-wiLNOf9p`, e => {
  function i({
    className: e,
    value: t,
    maxLength: n,
    ...r
  }) {
    let i = typeof t == `string` ? t.length : 0;
    const Component107 = `textarea`;
    const Component108 = `span`;
    const Component109 = `div`;
    return <Component109 className={`relative w-full h-full`}><Component107 className={(0, a.default)(`w-full h-full outline-none p-4 text-body-s`, `text-white bg-neutral-surface-subtle`, `resize-none rounded-xl`, e)} value={t} maxLength={n} {...r} />{n != null && <Component108 className={`absolute bottom-4 right-4 text-caption-l font-medium text-text-secondary`}>{i}{`/`}{n}</Component108>}</Component109>;
  }
  var a;
  var o;
  function s() {
    return (s = n(() => {
      a = t(B());
      o = G();
    }))();
  }
  r(e, {
    n: () => s,
    t: () => i
  });
});
e(`edit-store-GncvCGM-`, e => {
  function t(e = {}) {
    var t;
    var n;
    var r;
    var i;
    var a;
    return {
      type: `transform`,
      prompt: (t = e.prompt) == null ? `` : t,
      videos: (n = e.videos) == null ? [] : n,
      images: (r = e.images) == null ? [] : r,
      selectedOption: ve(e.selectedOption) || (i = e.selectedOption) == null ? `seedance_2_5_edit` : i,
      videoDuration: (a = e.videoDuration) == null ? null : a,
      isUploading: false
    };
  }
  var i;
  var a;
  function o() {
    return (o = n(() => {
      Lt();
      Be();
      i = me(Ze({
        formId: `hf:edit-formT2026-03-06`,
        createFormFn: t
      }));
      a = i.store;
    }))();
  }
  r(e, {
    n: () => o,
    t: () => a
  });
});
e(`use-video-page-state-febFhLFs`, e => {
  function t() {
    if (s || !Rr) {
      return;
    }
    s = true;
    let e = window.history.pushState.bind(window.history);
    let t = window.history.replaceState.bind(window.history);
    window.history.pushState = (...t) => {
      e(...t);
      window.dispatchEvent(new CustomEvent(Dt));
    };
    window.history.replaceState = (...e) => {
      t(...e);
      window.dispatchEvent(new CustomEvent(Dt));
    };
  }
  function i(e) {
    t();
    window.addEventListener(Dt, e);
    window.addEventListener(`popstate`, e);
    return () => {
      window.removeEventListener(Dt, e);
      window.removeEventListener(`popstate`, e);
    };
  }
  function a(...e) {
    let t = (0, o.useSyncExternalStore)(i, () => JSON.stringify(Object.fromEntries(Object.entries(en(window.location.pathname)).filter(([t]) => e.includes(t)))), () => JSON.stringify({}));
    let n = (0, o.useMemo)(() => JSON.parse(t), [t]);
    let r = (0, o.useCallback)(In, []);
    return (0, o.useMemo)(() => ({
      mode: n.mode,
      setPageState: r
    }), [n.mode, r]);
  }
  var o;
  var s;
  function c() {
    return (c = n(() => {
      pr();
      o = W();
      En();
      s = false;
    }))();
  }
  r(e, {
    n: () => a,
    t: () => c
  });
});
e(`scrollable-mask-KHi4GrOw`, e => {
  function t(e) {
    let t = t => e.fadeSize * Math.min(t / e.fadeSize, 1);
    return {
      startFade: e.startEdgeFade ? e.keepStartFade ? e.fadeSize : t(e.offset) : 0,
      endFade: e.keepEndFade ? e.fadeSize : t(e.remaining)
    };
  }
  function i({
    direction: e,
    startSolid: t,
    startFade: n,
    endFade: r,
    endSolid: i,
    smooth: a,
    edgeOpacity: o,
    startEdgeOpacity: s = o,
    endEdgeOpacity: c = o
  }) {
    let l = Math.min(Math.max(s, 0), 1);
    let u = Math.min(Math.max(c, 0), 1);
    let d = (e, t) => t + (1 - t) * e;
    let f = `rgba(0,0,0,${l})`;
    let p = `rgba(0,0,0,${u})`;
    if (!a) {
      return `linear-gradient(${e}, ${n > 0 ? `${f} ${t - 1}px, black ${t + n}px` : `black 0px`}, ${i > 0 ? `black calc(100% - ${i + r}px), ${p} calc(100% - ${i}px), ${p} calc(100% + 1px)` : `black calc(100% - ${r}px), ${p} calc(100% + 1px)`})`;
    }
    let m = e => `${t + n * e}px`;
    let h = e => `calc(100% - ${i + r * e}px)`;
    return `linear-gradient(${e}, ${n > 0 ? `${f} ${t - 1}px, rgba(0,0,0,${d(0.08, l)}) ${m(0.18)}, rgba(0,0,0,${d(0.28, l)}) ${m(0.38)}, rgba(0,0,0,${d(0.58, l)}) ${m(0.62)}, rgba(0,0,0,${d(0.85, l)}) ${m(0.82)}, black ${m(1)}` : `black 0px`}, ${i > 0 ? `black ${h(1)}, rgba(0,0,0,${d(0.85, u)}) ${h(0.82)}, rgba(0,0,0,${d(0.58, u)}) ${h(0.62)}, rgba(0,0,0,${d(0.28, u)}) ${h(0.38)}, rgba(0,0,0,${d(0.08, u)}) ${h(0.18)}, ${p} calc(100% - ${i}px), ${p} calc(100% + 1px)` : `black ${h(1)}, rgba(0,0,0,${d(0.85, u)}) ${h(0.82)}, rgba(0,0,0,${d(0.58, u)}) ${h(0.62)}, rgba(0,0,0,${d(0.28, u)}) ${h(0.38)}, rgba(0,0,0,${d(0.08, u)}) ${h(0.18)}, ${p} calc(100% + 1px)`})`;
  }
  function a(e) {
    if (e == null) {
      return 0;
    } else {
      return e;
    }
  }
  function s(e, t, n) {
    if (t.current !== n) {
      t.current = n;
      e.style.maskImage = n;
      e.style.webkitMaskImage = n;
    }
  }
  function c(e, t, n, r) {
    let i = 0;
    let a = n && !r ? () => {
      i ||= requestAnimationFrame(() => {
        i = 0;
        t();
      });
    } : t;
    e.addEventListener(`scroll`, a, {
      passive: true
    });
    return () => {
      cancelAnimationFrame(i);
      e.removeEventListener(`scroll`, a);
    };
  }
  function l(e, t) {
    if (e) {
      return undefined;
    } else {
      return t;
    }
  }
  function u({
    children: e,
    ariaLabel: n,
    className: r,
    direction: u,
    fadeSize: m = p,
    fadeOnMobile: h = false,
    fadeContentRef: g,
    edgeFadeThreshold: _ = 0,
    startEdgeFade: v = true,
    keepEndFade: y = false,
    keepStartFade: b = false,
    coalesceScroll: x,
    smooth: S = false,
    edgeOpacity: C = 0,
    startSolidSize: w = 0,
    startOverlaySize: T,
    endOverlaySize: E,
    onMetricsChange: D,
    scrollRef: O,
    layoutCoordinator: k,
    ...A
  }) {
    let j = ma() && !h;
    let M = (0, d.useRef)(null);
    let N = (0, d.useRef)(undefined);
    let P = (0, d.useRef)(null);
    let F = u === `horizontal`;
    let I = a(T);
    let L = a(E);
    let R = (0, d.useCallback)(e => {
      M.current = e;
      if (typeof O == `function`) {
        O(e);
      } else if (O) {
        O.current = e;
      }
    }, [O]);
    let z = (0, d.useCallback)(e => {
      let t = g == null ? undefined : g.current;
      if (!t || _ <= 0) {
        return null;
      }
      let n = e.getBoundingClientRect();
      let r = t.getBoundingClientRect();
      if (n.width <= 0 || n.height <= 0) {
        return ``;
      }
      let a = F ? r.left - n.left : r.top - n.top;
      let o = F ? n.right - r.right : n.bottom - r.bottom;
      let s = e => C + (1 - C) * Math.min(Math.max(e / _, 0), 1);
      let c = v ? s(a) : 1;
      let l = s(o);
      if (c >= 1 && l >= 1) {
        return ``;
      } else {
        return i({
          direction: F ? `to right` : `to bottom`,
          startSolid: I,
          startFade: c < 1 ? m : 0,
          endFade: l < 1 ? m : 0,
          endSolid: L,
          smooth: S,
          edgeOpacity: C,
          startEdgeOpacity: c,
          endEdgeOpacity: l
        });
      }
    }, [g, _, F, C, v, I, m, L, S]);
    let ee = (0, d.useCallback)(() => {
      let e = M.current;
      if (!e) {
        return;
      }
      if (k) {
        N.current = k.schedule(e, () => {
          let n = {
            clientHeight: e.clientHeight,
            clientWidth: e.clientWidth,
            scrollHeight: e.scrollHeight,
            scrollLeft: e.scrollLeft,
            scrollTop: e.scrollTop,
            scrollWidth: e.scrollWidth
          };
          let r = F ? n.scrollLeft : n.scrollTop;
          let a = F ? n.scrollWidth : n.scrollHeight;
          let o = F ? n.clientWidth : n.clientHeight;
          let {
            startFade: c,
            endFade: l
          } = t({
            fadeSize: m,
            startEdgeFade: v,
            keepStartFade: b,
            keepEndFade: y,
            offset: r,
            remaining: a - o - r
          });
          let u = Math.max(I, v ? Math.min(Math.max(r - m, 0), w) : 0);
          let d = z(e);
          let f = a <= o ? `` : i({
            direction: F ? `to right` : `to bottom`,
            startSolid: u,
            startFade: c,
            endFade: l,
            endSolid: L,
            smooth: S,
            edgeOpacity: C
          });
          let p = j ? `` : d == null ? f : d;
          return () => {
            if (D != null) {
              D(n);
            }
            s(e, P, p);
          };
        });
        return;
      }
      if (D != null) {
        D({
          clientHeight: e.clientHeight,
          clientWidth: e.clientWidth,
          scrollHeight: e.scrollHeight,
          scrollLeft: e.scrollLeft,
          scrollTop: e.scrollTop,
          scrollWidth: e.scrollWidth
        });
      }
      if (j) {
        s(e, P, ``);
        return;
      }
      let n = z(e);
      if (n !== null) {
        s(e, P, n);
      } else if (F) {
        let {
          scrollLeft: n,
          scrollWidth: r,
          clientWidth: a
        } = e;
        if (r <= a) {
          return s(e, P, ``);
        }
        let {
          startFade: o,
          endFade: c
        } = t({
          fadeSize: m,
          startEdgeFade: v,
          keepStartFade: b,
          keepEndFade: y,
          offset: n,
          remaining: r - a - n
        });
        let l = i({
          direction: `to right`,
          startSolid: Math.max(I, v ? Math.min(Math.max(n - m, 0), w) : 0),
          startFade: o,
          endFade: c,
          endSolid: L,
          smooth: S,
          edgeOpacity: C
        });
        s(e, P, l);
      } else {
        let {
          scrollTop: n,
          scrollHeight: r,
          clientHeight: a
        } = e;
        if (r <= a) {
          return s(e, P, ``);
        }
        let {
          startFade: o,
          endFade: c
        } = t({
          fadeSize: m,
          startEdgeFade: v,
          keepStartFade: b,
          keepEndFade: y,
          offset: n,
          remaining: r - a - n
        });
        let l = i({
          direction: `to bottom`,
          startSolid: Math.max(I, v ? Math.min(Math.max(n - m, 0), w) : 0),
          startFade: o,
          endFade: c,
          endSolid: L,
          smooth: S,
          edgeOpacity: C
        });
        s(e, P, l);
      }
    }, [j, F, m, v, y, b, S, C, w, I, L, D, k, z]);
    (0, d.useEffect)(() => {
      let e = M.current;
      if (!e) {
        return;
      }
      ee();
      let t = c(e, ee, x, !!k);
      let n = new ResizeObserver(ee);
      n.observe(e);
      if (e.firstElementChild instanceof HTMLElement) {
        n.observe(e.firstElementChild);
      }
      return () => {
        var e;
        if ((e = N.current) != null) {
          e.call(N);
        }
        t();
        n.disconnect();
      };
    }, [ee, k, x]);
    const Component110 = `div`;
    return <Component110 {...A} ref={R} aria-label={n} role={n ? `region` : undefined} tabIndex={n ? 0 : undefined} className={o(`hide-scrollbar`, F ? `overflow-x-auto overflow-y-hidden overscroll-x-none` : `overflow-y-auto overflow-x-hidden`, r)} onScroll={l(x, ee)}>{e}</Component110>;
  }
  var d;
  var f;
  var p;
  function m() {
    return (m = n(() => {
      d = W();
      S();
      ga();
      f = G();
      p = 40;
    }))();
  }
  r(e, {
    n: () => m,
    t: () => u
  });
});
e(`video-agent-available-_VpajnQB`, e => {
  function t() {
    a.failed = true;
  }
  function i() {
    let e = Ei();
    let {
      isLoaded: t,
      isSignedIn: n
    } = E();
    let {
      failed: r
    } = le(a);
    if (!e || r) {
      return false;
    } else if (t) {
      return !!n;
    } else {
      return undefined;
    }
  }
  var a;
  function o() {
    return (o = n(() => {
      Ti();
      $n();
      se();
      ce();
      a = q({
        failed: false
      });
    }))();
  }
  r(e, {
    n: () => o,
    r: () => i,
    t: () => t
  });
});
e(`video-form-tabs-RriAB9hD`, e => {
  var a = i(`edit-store-GncvCGM-`);
  var o = i(`use-video-page-state-febFhLFs`);
  var s = i(`scrollable-mask-KHi4GrOw`);
  var c = i(`video-agent-available-_VpajnQB`);
  function l() {
    return (l = n(() => {
      o.t();
      En();
    }))();
  }
  var u;
  var d;
  var _Component14;
  function p() {
    return (p = n(() => {
      u = t(B());
      d = G();
      _Component14 = e => {
        let {
          isActive: t,
          appearance: n = `default`,
          className: r,
          children: i,
          ...a
        } = e;
        if (n === `quanta`) {
          const Component111 = `span`;
          const Component112 = `div`;
          return <Component112 className={(0, u.default)(`relative flex shrink-0 items-center justify-center gap-0 py-4 whitespace-nowrap text-q-label-sm-medium transition-colors`, `interactive-tap`, t ? `text-q-text-primary after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-current` : `text-q-text-tertiary hover:text-q-text-secondary`, r)} {...a}><Component111 className={`flex items-center gap-1 px-1.5`}>{i}</Component111></Component112>;
        } else {
          const Component113 = `div`;
          return <Component113 className={(0, u.default)(`border-b-2 h-9 shrink-0 whitespace-nowrap text-caption-l font-medium`, `interactive-tap`, t ? `text-primary-inverted border-b-primary-inverted` : `text-text-secondary border-b-transparent`, r)} {...a}>{i}</Component113>;
        }
      };
    }))();
  }
  function g(e, {
    agentAvailable: t,
    mode: n
  }) {
    return C[e].filter(e => (t || e.key !== `agent`) && (n === `motion-control` || e.key !== `motion-control`));
  }
  function _({
    className: e,
    children: t
  }) {
    return <s.t direction={`horizontal`} className={e}>{t}</s.t>;
  }
  function v({
    className: e,
    children: t
  }) {
    const Component114 = `div`;
    return <Component114 className={(0, x.default)(e, `overflow-x-auto overflow-y-hidden hide-scrollbar`)}>{t}</Component114>;
  }
  function y(e, t) {
    let {
      mode: n,
      setPageState: r
    } = (0, o.n)(`mode`);
    let i = Jr();
    let s = (0, c.r)() === true;
    let l = g(e, {
      agentAvailable: s,
      mode: n
    });
    let u = w[e];
    return {
      tabs: l,
      agentAvailable: s,
      isActive: e => e.state ? e.state === n || e.state === `video-edit` && n === `reframe` : u === e.key,
      select: (e, o) => {
        let {
          key: s,
          href: c,
          state: d
        } = e;
        _i(e => {
          var t;
          var r;
          var i;
          return e.createTabChanged({
            env: di,
            changed_from: (t = (r = (i = l.find(e => e.state === n || n === `reframe` && e.state === `video-edit`)) == null ? undefined : i.key) == null ? u : r) == null ? `outside_create` : t,
            changed_to: s
          });
        });
        if (d) {
          if (o != null) {
            o.preventDefault();
          }
          if (d === `video-edit` || d === `motion-control`) {
            a.t.selectedOption = d === `video-edit` ? `seedance_2_5_edit` : `kling-3-motion-control`;
          }
          if (d === `video-edit` && t) {
            t();
            return;
          }
          r({
            mode: d
          });
        } else if (s === `draw`) {
          i.push(Yt({
            generationType: `video`
          }));
        } else {
          i.push(c);
        }
      }
    };
  }
  function _Component16(e) {
    let {
      i18n: t
    } = L();
    let {
      variant: n,
      className: r,
      onEditVideoClick: i,
      appearance: a = `default`
    } = e;
    let {
      tabs: o,
      agentAvailable: s,
      isActive: c,
      select: l
    } = y(n, i);
    let _Component15 = s ? _ : v;
    const Component115 = `nav`;
    return <Component115 className={(0, x.default)(`flex min-w-0`, a === `quanta` && `self-stretch border-b border-q-border-subtle`, r)}><_Component15 className={a === `quanta` ? `flex min-w-0 flex-1 items-center gap-1 px-3` : `flex min-w-0 flex-1 gap-3 px-4 pt-3`}>{o.map(e => {
          let {
            key: n,
            labelMsg: r
          } = e;
          let i = <_Component14 appearance={a} isActive={c(e)} onClick={t => l(e, t)} key={n}>{t._(r)}{n === `agent` && <Ka className={`size-4`} />}</_Component14>;
          if (n === `agent`) {
            return <Wa side={`bottom`} key={n}>{i}</Wa>;
          } else {
            return i;
          }
        })}</_Component15></Component115>;
  }
  var x;
  var S;
  var C;
  var w;
  function T() {
    return (T = n(() => {
      m();
      l();
      a.n();
      Kt();
      Ga();
      c.n();
      ci();
      pr();
      ei();
      s.n();
      H();
      x = t(B());
      p();
      S = G();
      C = {
        video: [{
          key: `motion`,
          href: h({
            mode: `video`
          }),
          state: `video`,
          labelMsg: {
            id: `pHdgjO`
          }
        }, {
          key: `agent`,
          href: h({
            mode: `agent`
          }),
          state: `agent`,
          labelMsg: {
            id: `EbMUlU`
          }
        }, {
          key: `video-edit`,
          href: h({
            mode: `video-edit`
          }),
          state: `video-edit`,
          labelMsg: {
            id: `RYPluM`
          }
        }, {
          key: `motion-control`,
          href: h({
            mode: `motion-control`
          }),
          state: `motion-control`,
          labelMsg: {
            id: `quJjCp`
          }
        }],
        speech: [{
          key: `speak`,
          href: `/lipsync-studio`,
          labelMsg: {
            id: `s_Y_NM`
          }
        }]
      };
      w = {
        video: `motion`,
        speech: `speak`
      };
    }))();
  }
  var E;
  var D;
  var O;
  var k;
  function A() {
    return (A = n(() => {
      T();
      E = t(B());
      D = G();
      O = `overflow-hidden rounded-q-500 border`;
      k = e => {
        let {
          className: t,
          children: n,
          enableNewDesign: r = false,
          tabAppearance: i = `default`,
          navigationVariant: a = `video`,
          onEditVideoClick: o,
          ref: s,
          ...c
        } = e;
        const Component116 = `div`;
        return <Component116 ref={s} {...c} className={(0, E.default)(`hidden md:flex flex-col max-h-full min-h-0 min-w-0`, r && `self-start bg-page-primary overflow-hidden rounded-q-500 border border-separator-card`, t)}><_Component16 variant={a} appearance={i} onEditVideoClick={o} className={(0, E.default)(`shrink-0`, r ? `bg-transparent` : `generate-form rounded-t-2xl border-b-none`)} />{n}</Component116>;
      };
    }))();
  }
  r(e, {
    a: () => y,
    i: () => T,
    n: () => k,
    o: () => l,
    r: () => A,
    t: () => O
  });
});
e(`subscription-plan-fl2F_InQ`, e => {
  var t;
  function i() {
    return (i = n(() => {
      t = function (e) {
        e.FREE = `free`;
        e.LITE = `lite`;
        e.STANDBY = `standby`;
        e.BASIC = `basic`;
        e.PRO = `pro`;
        e.ULTIMATE = `ultimate`;
        e.CREATOR = `creator`;
        e.STARTER = `starter`;
        e.PLUS = `plus`;
        e.ULTRA = `ultra`;
        e.MAX = `max`;
        e.SECRET = `secret`;
        e.TEAM = `team`;
        e.SCALE = `scale`;
        e.ENTERPRISE = `enterprise`;
        return e;
      }({});
    }))();
  }
  r(e, {
    n: () => i,
    t: () => t
  });
});
e(`subscriptions-3DW_naeh`, e => {
  var t = i(`subscription-plan-fl2F_InQ`);
  var a;
  function o() {
    return (o = n(() => {
      t.n();
      a = function (e) {
        e.RATE_LIMIT_REACHED = `rate_limit_reached`;
        e.NOT_ENOUGH_CREDITS = `not_enough_credits`;
        e.ULTIMATE_PLAN_REQUIRED = `ultimate_plan_required`;
        e.MINIMUM_PRO_PLAN_REQUIRED = `minimum_pro_plan_required`;
        e.UPSELL = `upsell`;
        e.MODEL = `model`;
        e.BOARD_BASIC_PLAN_REQUIRED = `board_minimum_basic_plan_required`;
        e.BOARD_LIMIT_REACHED = `board_limit_reached`;
        e.JOB_MINIMAL_PRO_PLAN_REQUIRED = `job_minimum_pro_plan_required`;
        e.JOB_MINIMAL_BASIC_PLAN_REQUIRED = `job_minimum_basic_plan_required`;
        e.AVATAR_MINIMUM_PRO_PLAN_REQUIRED = `avatar_minimum_pro_plan_required`;
        return e;
      }({});
    }))();
  }
  r(e, {
    n: () => o,
    t: () => a
  });
});
e(`credit-top-up-config-mAKJZNm1`, e => {
  function t(e) {
    return u[e];
  }
  var i;
  var a;
  var o;
  var s;
  var c;
  var l;
  var u;
  var d;
  var f;
  var p;
  var m;
  var h;
  var g;
  var _;
  var v;
  var y;
  var b;
  var x;
  var S;
  var C;
  var w;
  var T;
  var E;
  var D;
  var O;
  var k;
  var A;
  function j() {
    return (j = n(() => {
      i = `hf:credit-top-up:dismissed`;
      a = `hf:credit-top-up:dismissed-at`;
      o = `hf:credit-top-up:last-threshold`;
      s = 7200000;
      c = [90, 95, 100];
      l = {
        topUp: {
          label: {
            id: `MDhslP`
          },
          icon: `coin`
        },
        upgrade: {
          label: {
            id: `7aHRdp`
          },
          icon: `crown`
        },
        boost: {
          label: {
            id: `UmBqL0`
          },
          icon: `infinity`
        }
      };
      u = {
        "out-of-credits": {
          title: {
            id: `4hAWjO`
          },
          subtitle: {
            id: `V1F1MR`
          },
          showTopUpTab: true,
          showBoostTab: true,
          defaultTab: `top-up`,
          tabs: l
        },
        "upgrade-or-topup": {
          title: {
            id: `EXnH9O`
          },
          subtitle: {
            id: `i2ziQ1`
          },
          showTopUpTab: true,
          showBoostTab: true,
          defaultTab: `upgrade`,
          tabs: l
        },
        "upgrade-only": {
          title: {
            id: `21QsyA`
          },
          subtitle: {
            id: `QQ_1Vq`
          },
          showTopUpTab: false,
          showBoostTab: false,
          defaultTab: `upgrade`,
          tabs: l
        },
        "boost-only": {
          title: {
            id: `NXx7xp`
          },
          subtitle: {
            id: `dQd8hc`
          },
          showBoostTab: true,
          showTopUpTab: false,
          defaultTab: `boost`,
          tabs: l
        }
      };
      d = {
        title: {
          id: `AABt8N`
        },
        subtitle: {
          id: `i2ziQ1`
        }
      };
      f = {
        title: {
          id: `lUnrZr`
        },
        ctaTextUpgrade: {
          id: `kwkhPe`
        },
        ctaTextTopUp: {
          id: `CIqzye`
        }
      };
      p = `credit_top_up_success`;
      m = `credit_top_up_cancel`;
      h = `auto_refill_payment_success`;
      g = `auto_refill_payment_cancel`;
      _ = `mcp_credits`;
      v = `show_modal`;
      y = `auto_refill`;
      b = `buy_credits`;
      x = `team_auto_refill`;
      S = `team_buy_credits`;
      C = `refill_amount`;
      w = `threshold`;
      T = `credits`;
      E = `dollars`;
      D = `topup_id`;
      O = `topup_price_id`;
      k = `topup_credits`;
      A = `hf:credit-top-up:checkout-pending`;
    }))();
  }
  r(e, {
    C: () => k,
    D: () => j,
    E: () => t,
    S: () => w,
    T: () => O,
    _: () => i,
    a: () => p,
    b: () => T,
    c: () => f,
    d: () => A,
    f: () => y,
    g: () => S,
    h: () => x,
    i: () => m,
    l: () => c,
    m: () => v,
    n: () => g,
    o: () => s,
    p: () => b,
    r: () => h,
    s: () => _,
    t: () => C,
    u: () => d,
    v: () => a,
    w: () => D,
    x: () => E,
    y: () => o
  });
});
e(`credit-top-up-store-z4mVM7p0`, e => {
  var t = i(`credit-top-up-config-mAKJZNm1`);
  function a() {
    let e = N.get();
    if (e === null || Number.isNaN(e)) {
      return true;
    } else {
      return Date.now() - e >= t.o;
    }
  }
  function o() {
    if (M.get()) {
      return !a() || (c(), false);
    } else {
      return false;
    }
  }
  function s(e) {
    if (e) {
      M.set(true);
      N.set(Date.now());
    } else {
      c();
    }
  }
  function c() {
    M.remove();
    N.remove();
  }
  function l(e) {
    if (e === null) {
      P.remove();
    } else {
      P.set(e);
    }
  }
  function u() {
    I = false;
  }
  function d() {
    return F.get();
  }
  function f() {
    return !I && d();
  }
  function p(e) {
    F.set(e);
    I = e;
  }
  function m() {
    p(false);
  }
  function h() {
    R.isDismissedForTwoHours = o();
    R.lastCreditThresholdTriggered = P.get();
  }
  function g(e = {}) {
    let {
      source: n = `upgrade-or-topup`,
      tab: r,
      openedFrom: i = `direct`,
      reason: a = null,
      recoveryContext: o = null,
      upgradeExcludePlanTypes: s = null,
      boostInitialTypeFilter: c = null
    } = e;
    let l = (0, t.E)(n);
    R.isModalOpen = true;
    R.isPopoverVisible = false;
    R.source = n;
    R.activeTab = r == null ? l.defaultTab : r;
    R.step = `modal-open`;
    R.openedFrom = i;
    R.reason = a;
    R.recoveryContext = o;
    R.upgradeExcludePlanTypes = s;
    R.boostInitialTypeFilter = c;
  }
  function _() {
    R.isModalOpen = false;
    R.step = `idle`;
    R.reason = null;
    R.recoveryContext = null;
    R.upgradeExcludePlanTypes = null;
    R.boostInitialTypeFilter = null;
  }
  function v() {
    if (!R.isOnDemandModalOpen && !R.isModalOpen) {
      R.isModalOpen = false;
      R.isPopoverVisible = false;
      R.isOnDemandModalOpen = true;
      $i();
    }
  }
  function y() {
    R.isOnDemandModalOpen = false;
  }
  function b(e) {
    R.activeTab = e;
  }
  function x(e) {
    R.pendingTopupSelection = e;
  }
  function S() {
    R.pendingTopupSelection = null;
  }
  function C() {
    if (!R.isDismissedForTwoHours && !R.isModalOpen) {
      R.isPopoverVisible = true;
      R.step = `popover-shown`;
    }
  }
  function w() {
    R.isPopoverVisible = false;
    if (R.step === `popover-shown`) {
      R.step = `idle`;
    }
  }
  function T() {
    R.isPopoverVisible = false;
    R.isDismissedForTwoHours = true;
    R.step = `dismissed`;
    s(true);
  }
  function E() {
    T();
  }
  function D() {
    R.isDismissedForTwoHours = false;
    R.lastCreditThresholdTriggered = null;
    c();
    l(null);
  }
  function O(e) {
    R.lastCreditThresholdTriggered = e;
    l(e);
  }
  function k(e) {
    let n = null;
    for (let r of t.l) {
      if (e >= r) {
        n = r;
      }
    }
    return n;
  }
  function A(e) {
    if (R.isModalOpen) {
      return;
    }
    let t = k(e);
    if (t !== null) {
      if (R.isDismissedForTwoHours) {
        if (a()) {
          R.isDismissedForTwoHours = false;
          c();
        } else {
          let e = R.lastCreditThresholdTriggered;
          if (e === null || t <= e) {
            return;
          }
          R.isDismissedForTwoHours = false;
          c();
        }
      }
      if (!R.isPopoverVisible || R.lastCreditThresholdTriggered === null || !(t <= R.lastCreditThresholdTriggered)) {
        O(t);
        C();
      }
    }
  }
  function j() {
    Object.assign(R, L);
    c();
    l(null);
  }
  var M;
  var N;
  var P;
  var F;
  var I;
  var L;
  var R;
  function z() {
    return (z = n(() => {
      Qi();
      se();
      t.D();
      M = yr(t._);
      N = nr(t.v);
      P = nr(t.y);
      F = yr(t.d, {
        session: true
      });
      I = false;
      L = {
        isModalOpen: false,
        isPopoverVisible: false,
        isOnDemandModalOpen: false,
        activeTab: `upgrade`,
        step: `idle`,
        isDismissedForTwoHours: false,
        lastCreditThresholdTriggered: null,
        source: `upgrade-or-topup`,
        openedFrom: `direct`,
        reason: null,
        recoveryContext: null,
        upgradeExcludePlanTypes: null,
        boostInitialTypeFilter: null,
        pendingTopupSelection: null
      };
      R = q({
        ...L
      });
    }))();
  }
  r(e, {
    _: () => b,
    a: () => R,
    b: () => C,
    c: () => f,
    d: () => h,
    f: () => g,
    g: () => u,
    h: () => D,
    i: () => y,
    l: () => w,
    m: () => j,
    n: () => S,
    o: () => E,
    p: () => v,
    r: () => _,
    s: () => T,
    t: () => m,
    u: () => z,
    v: () => p,
    x: () => A,
    y: () => x
  });
});
e(`boost-credits-modal-store-3GAjT-Z6`, e => {
  function t(e, t) {
    Qn({
      event_type: e,
      event_properties: {
        env: di,
        ...t
      }
    });
  }
  function i(e, t) {
    Qn({
      event_type: e,
      event_properties: {
        env: di,
        ...t
      }
    });
  }
  var a;
  var o;
  function s() {
    return (s = n(() => {
      pr();
      vi();
      a = {
        MODAL_OPENED: `marketplace_modal_opened`,
        MODAL_CLOSED: `marketplace_modal_closed`,
        TAB_SWITCHED: `marketplace_tab_switched`,
        CONCURRENT_SLOTS_CHANGED: `marketplace_concurrent_slots_changed`,
        CREDITS_SLIDER_CHANGED: `marketplace_credits_slider_changed`,
        BUY_BUTTON_CLICKED: `marketplace_buy_button_clicked`,
        CHECKOUT_OPENED: `marketplace_checkout_opened`,
        CHECKOUT_CLOSED: `marketplace_checkout_closed`,
        CHECKOUT_CONFIRMED: `marketplace_checkout_confirmed`,
        CHECKOUT_SUCCESS: `marketplace_checkout_success`,
        FAQ_TOGGLED: `marketplace_faq_toggled`,
        BOOST_BANNER_SHOWN: `marketplace_boost_banner_shown`,
        BOOST_BANNER_CLICKED: `marketplace_boost_banner_clicked`,
        BOOST_BANNER_DISMISSED: `marketplace_boost_banner_dismissed`,
        HEADER_BOOST_CREDITS_BUTTON_CLICKED: `marketplace_header_boost_credits_button_clicked`,
        LOW_CREDITS_BANNER_SHOWN: `marketplace_low_credits_banner_shown`,
        LOW_CREDITS_BANNER_CLICKED: `marketplace_low_credits_banner_clicked`,
        LOW_CREDITS_BANNER_DISMISSED: `marketplace_low_credits_banner_dismissed`,
        BOOST_TOAST_SHOWN: `marketplace_boost_toast_shown`,
        BOOST_TOAST_DISMISSED: `marketplace_boost_toast_dismissed`,
        BOOST_TOAST_MANAGE_CLICKED: `marketplace_boost_toast_manage_clicked`,
        DASHBOARD_ENABLE_CLICKED: `marketplace_dashboard_enable_clicked`,
        DASHBOARD_ENABLE_SUCCESS: `marketplace_dashboard_enable_success`,
        DASHBOARD_DISABLE_CLICKED: `marketplace_dashboard_disable_clicked`,
        DASHBOARD_DISABLE_CONFIRMED: `marketplace_dashboard_disable_confirmed`,
        DASHBOARD_DISABLE_SUCCESS: `marketplace_dashboard_disable_success`,
        DASHBOARD_BUY_CLICKED: `marketplace_dashboard_buy_clicked`,
        DASHBOARD_LEARN_MORE_CLICKED: `marketplace_dashboard_learn_more_clicked`,
        BOOST_HEADER_SHOWN: `marketplace_boost_header_shown`,
        BOOST_HEADER_CLICKED: `marketplace_boost_header_clicked`,
        BOOST_HEADER_DISMISSED: `marketplace_boost_header_dismissed`
      };
      o = class {
        static trackModalOpened(e) {
          t(a.MODAL_OPENED, {
            source: e
          });
        }
        static trackModalClosed() {
          t(a.MODAL_CLOSED);
        }
        static trackTabSwitched(e) {
          t(a.TAB_SWITCHED, {
            tab: e
          });
        }
        static trackConcurrentSlotsChanged(e, n, r) {
          t(a.CONCURRENT_SLOTS_CHANGED, {
            slots: e,
            tab: n
          });
          i(`modal_click`, {
            modal_name: `marketplace_boost_credits`,
            name: `boost_concurrent_slots`,
            action: `select_concurrent_slots`,
            tab: n,
            product_type: r,
            concurrent_slots: e
          });
        }
        static trackCreditsSliderChanged(e, n, r) {
          t(a.CREDITS_SLIDER_CHANGED, {
            credit_index: e,
            credits: n,
            tab: r
          });
        }
        static trackBoostCreditAmountSelected(e) {
          t(a.CREDITS_SLIDER_CHANGED, {
            credit_index: e.credit_index,
            credits: e.credits,
            tab: e.tab,
            interaction: e.interaction,
            concurrent_slots: e.concurrent_slots,
            product_type: e.product_type
          });
          i(`modal_click`, {
            modal_name: `marketplace_boost_credits`,
            name: `boost_credit_amount`,
            action: `select_credit_amount`,
            ...e
          });
        }
        static trackBuyButtonClicked(e) {
          t(a.BUY_BUTTON_CLICKED, e);
          i(`modal_click`, {
            modal_name: `marketplace_boost_credits`,
            name: `boost_credit_buy`,
            action: `purchase`,
            ...e
          });
        }
        static trackCheckoutOpened(e) {
          t(a.CHECKOUT_OPENED, e);
          i(`modal_view`, {
            modal_name: `marketplace_boost_checkout`,
            view_state: `opened`,
            ...e
          });
        }
        static trackCheckoutClosed() {
          t(a.CHECKOUT_CLOSED);
        }
        static trackCheckoutConfirmed(e) {
          t(a.CHECKOUT_CONFIRMED, e);
          i(`modal_click`, {
            modal_name: `marketplace_boost_checkout`,
            name: `boost_checkout_confirm`,
            action: `confirm`,
            ...e
          });
        }
        static trackCheckoutSuccess(e) {
          t(a.CHECKOUT_SUCCESS, e);
          i(`modal_click`, {
            modal_name: `marketplace_boost_checkout`,
            name: `boost_checkout_success`,
            action: `purchase_success`,
            ...e
          });
        }
        static trackBoostSummaryViewed(e) {
          i(`modal_view`, {
            modal_name: `marketplace_boost_credits`,
            name: `boost_summary`,
            view_state: `viewed`,
            ...e
          });
        }
        static trackBoostCreditPacksPopoverViewed(e) {
          i(`tooltip_view`, {
            tooltip_name: `boost_credit_packs`,
            name: `boost_credit_packs`,
            view_state: `opened`,
            ...e
          });
        }
        static trackFaqToggled(e, n) {
          t(a.FAQ_TOGGLED, {
            question: e,
            is_open: n
          });
        }
        static trackBoostBannerShown() {
          t(a.BOOST_BANNER_SHOWN);
        }
        static trackBoostBannerClicked() {
          t(a.BOOST_BANNER_CLICKED);
        }
        static trackBoostBannerDismissed() {
          t(a.BOOST_BANNER_DISMISSED);
        }
        static trackHeaderBoostCreditsButtonClicked(e) {
          t(a.HEADER_BOOST_CREDITS_BUTTON_CLICKED, {
            source: e
          });
        }
        static trackLowCreditsBannerShown() {
          t(a.LOW_CREDITS_BANNER_SHOWN);
        }
        static trackLowCreditsBannerClicked() {
          t(a.LOW_CREDITS_BANNER_CLICKED);
        }
        static trackLowCreditsBannerDismissed() {
          t(a.LOW_CREDITS_BANNER_DISMISSED);
        }
        static trackBoostToastShown(e) {
          t(a.BOOST_TOAST_SHOWN, {
            source: e
          });
        }
        static trackBoostToastDismissed(e) {
          t(a.BOOST_TOAST_DISMISSED, {
            method: e
          });
        }
        static trackBoostToastManageClicked() {
          t(a.BOOST_TOAST_MANAGE_CLICKED);
        }
        static trackDashboardEnableClicked(e) {
          t(a.DASHBOARD_ENABLE_CLICKED, {
            product_type: e
          });
        }
        static trackDashboardEnableSuccess(e) {
          t(a.DASHBOARD_ENABLE_SUCCESS, {
            product_type: e
          });
        }
        static trackDashboardDisableClicked(e) {
          t(a.DASHBOARD_DISABLE_CLICKED, {
            product_type: e
          });
        }
        static trackDashboardDisableConfirmed(e) {
          t(a.DASHBOARD_DISABLE_CONFIRMED, {
            product_type: e
          });
        }
        static trackDashboardDisableSuccess(e) {
          t(a.DASHBOARD_DISABLE_SUCCESS, {
            product_type: e
          });
        }
        static trackDashboardBuyClicked(e) {
          t(a.DASHBOARD_BUY_CLICKED, {
            product_type: e
          });
        }
        static trackDashboardLearnMoreClicked() {
          t(a.DASHBOARD_LEARN_MORE_CLICKED);
        }
        static trackBoostHeaderShown() {
          t(a.BOOST_HEADER_SHOWN);
        }
        static trackBoostHeaderClicked() {
          t(a.BOOST_HEADER_CLICKED);
        }
        static trackBoostHeaderDismissed() {
          t(a.BOOST_HEADER_DISMISSED);
        }
      };
    }))();
  }
  function c() {
    return {
      selectedConcurrentSlots: w,
      selectedCreditIndex: T
    };
  }
  function l(e = `dashboard`, t) {
    return false;
  }
  function u() {
    E.isOpen = false;
  }
  function d(e) {
    E.activeTab = e;
    let t = E.tabStates[e];
    E.selectedConcurrentSlots = t.selectedConcurrentSlots;
    E.selectedCreditIndex = t.selectedCreditIndex;
  }
  function f(e, t) {
    let n = t == null ? E.activeTab : t;
    E.tabStates[n].selectedConcurrentSlots = e;
    if (n === E.activeTab) {
      E.selectedConcurrentSlots = e;
    }
  }
  function p(e, t) {
    let n = t == null ? E.activeTab : t;
    E.tabStates[n].selectedCreditIndex = e;
    if (n === E.activeTab) {
      E.selectedCreditIndex = e;
    }
  }
  function m(e) {
    E.dryRunData = e.dryRunData ? ae(e.dryRunData) : null;
    E.pendingProduct = ae(e.product);
    E.pendingConcurrentTier = ae(e.concurrentTier);
    E.pendingCreditTier = ae(e.creditTier);
    E.isCheckoutOpen = true;
  }
  function h() {
    E.isCheckoutOpen = false;
    E.dryRunData = null;
    E.pendingProduct = null;
    E.pendingConcurrentTier = null;
    E.pendingCreditTier = null;
  }
  function g(e) {
    var t;
    D.isVisible = true;
    D.showButton = (t = e == null ? undefined : e.showButton) == null || t;
  }
  function _() {
    D.isVisible = false;
  }
  function v(e) {
    return e.find(e => e.product_type === S);
  }
  function y(e, t) {
    let n = v(e);
    if (n) {
      return n;
    }
    let r = C[t == null ? E.activeTab : t];
    return e.find(e => e.product_type === r);
  }
  function b(e, t) {
    let n = E.tabStates[t == null ? E.activeTab : t];
    return e.concurrent_tiers.find(e => e.concurrent_slots === n.selectedConcurrentSlots);
  }
  function x(e, t) {
    let n = E.tabStates[t == null ? E.activeTab : t];
    let r = e.credit_tiers.length - 1;
    let i = Math.min(n.selectedCreditIndex, r);
    return e.credit_tiers[i];
  }
  var S;
  var C;
  var w;
  var T;
  var E;
  var D;
  function O() {
    return (O = n(() => {
      Dr();
      se();
      s();
      S = `all_models_bundle`;
      C = {
        "nano-banana": `nano_banana_bundle`,
        kling: `kling_bundle`,
        seedance: `seedance_2_0_bundle`
      };
      w = 8;
      T = 1;
      E = q({
        isOpen: false,
        activeTab: `nano-banana`,
        selectedConcurrentSlots: w,
        selectedCreditIndex: T,
        tabStates: {
          "nano-banana": c(),
          kling: c(),
          seedance: c()
        },
        isCheckoutOpen: false,
        dryRunData: null,
        pendingProduct: null,
        pendingConcurrentTier: null,
        pendingCreditTier: null
      });
      D = q({
        isVisible: false,
        showButton: true
      });
    }))();
  }
  r(e, {
    _: () => g,
    a: () => h,
    c: () => x,
    d: () => O,
    f: () => l,
    g: () => p,
    h: () => f,
    i: () => u,
    l: () => y,
    m: () => d,
    n: () => E,
    o: () => _,
    p: () => m,
    r: () => D,
    s: () => b,
    t: () => S,
    u: () => v,
    v: () => o,
    y: () => s
  });
});
e(`use-job-api-error-handler-4Y_o-ndv`, e => {
  var t = i(`open-paywall-pE5xl-v4`);
  var a = i(`use-consent-required-error-handler-jI0_uGWk`);
  var o = i(`plans-trqRl5JV`);
  var s = i(`subscriptions-3DW_naeh`);
  var c = i(`credit-top-up-store-z4mVM7p0`);
  var l = i(`boost-credits-modal-store-3GAjT-Z6`);
  function u(e) {
    if (e.is_speech) {
      return `speech`;
    } else if (e.is_avatar) {
      return `avatar`;
    } else if (e.is_image) {
      return `image`;
    } else if (e.is_train) {
      return `soul_character`;
    } else if (e.is_product_placement) {
      return `product_placement`;
    } else {
      return `turbo`;
    }
  }
  function d() {
    return (e, n) => {
      if (tr(e) && e) {
        var r;
        let {
          status: d,
          data: h
        } = e;
        let g = e.url;
        let _ = h == null ? undefined : h.detail;
        let v = _ == null ? undefined : _.error_type;
        let y = _ == null ? undefined : _.plan_type;
        let b = _ == null ? undefined : _.billing_period;
        let x = _ == null ? undefined : _.concurrent_jobs_limit;
        let S = _ == null ? undefined : _.concurrent_jobs_limit;
        let C = _ == null || (r = _.workspace) == null ? undefined : r.type;
        let w = u(n);
        if (d === 403 || d === 429) {
          let e = new URLSearchParams(window.location.search);
          e.set(`rp`, ii());
          n.router.push(`?${e.toString()}`);
          if (v === `workspace_subscription_inactive`) {
            Ui.subscriptionInactive();
            return p.handled;
          }
          if (v === `workspace_member_spend_paused`) {
            Ui.spendPaused();
            return p.handled;
          }
          if (d === 403) {
            if (v === `grace_daily_limit_reached` && _ != null && _.data) {
              let e = Ke(_.data);
              _e(e);
              return p.handled;
            }
            if (v === s.t.ULTIMATE_PLAN_REQUIRED) {
              (0, t.n)({
                reason: `minimum-ultimate-plan`,
                allowed_plan_types: [...o.a]
              });
            } else if (v === s.t.MINIMUM_PRO_PLAN_REQUIRED) {
              (0, t.n)({
                reason: `minimum-pro-plan`,
                allowed_plan_types: [...o.i]
              });
            } else if (v === s.t.JOB_MINIMAL_BASIC_PLAN_REQUIRED) {
              (0, t.n)({
                reason: `minimal-basic-plan`
              });
            } else if (v === s.t.AVATAR_MINIMUM_PRO_PLAN_REQUIRED) {
              (0, t.n)();
            } else {
              var i;
              if (v === `not_enough_credits`) {
                let e = tt.fromDetails(_);
                if (C === `shared`) {
                  Hi(e);
                  return p.handled;
                } else {
                  (0, c.p)();
                  return p.handled;
                }
              }
              if (y === m) {
                Yr(`subscription-modal`, {
                  plan_type: y,
                  billing_period: b,
                  error_type: v
                });
                return p.handled;
              }
              let e = f[w];
              if ((_ == null || (i = _.workspace) == null ? undefined : i.type) === `shared`) {
                if (_.workspace.role === `owner`) {
                  Ui.creditsOwner();
                } else {
                  Ui.creditsMember();
                }
                return p.handled;
              }
              (0, t.n)({
                reason: e
              });
            }
          } else if (d === 429) {
            var a;
            if (v === `not_enough_boost_credits` && (0, l.f)(`low_credits_banner`)) {
              return p.handled;
            }
            if ((_ == null || (a = _.workspace) == null ? undefined : a.type) === `shared`) {
              _.workspace.role;
              Ui.rateLimitOwner();
              return p.handled;
            }
            if (n.is_speech) {
              K.warning(D._({
                id: `cUqRhQ`
              }));
              return p.handled;
            }
            if (n.is_image && y !== m) {
              (0, t.n)({
                reason: `rate-limit-image`,
                gen_amount: x
              });
              return p.handled;
            }
            if (S === `train`) {
              if (y === m) {
                Yr(`limit-error`, {
                  gen_amount: x
                });
              } else {
                (0, t.r)();
              }
              return p.handled;
            }
            if (y === m && x > 3) {
              Yr(`limit-error`, {
                gen_amount: x
              });
            } else if (g.includes(`image2video`)) {
              (0, t.n)({
                reason: `rate-limit-video`,
                gen_amount: x
              });
            } else if (g.includes(`canvas`)) {
              (0, t.n)({
                reason: `rate-limit-image`,
                gen_amount: x
              });
            } else {
              (0, t.n)({
                reason: `rate-limit`,
                gen_amount: x
              });
            }
          }
          return p.handled;
        }
        return p.unhandled;
      }
      return p.unhandled;
    };
  }
  var f;
  var p;
  var m;
  function h() {
    return (h = n(() => {
      t.t();
      Kn();
      o.n();
      s.n();
      t.i();
      zi();
      Vi();
      We();
      c.u();
      Or();
      yi();
      l.d();
      U();
      oe();
      f = {
        soul_character: `out-of-credits-train`,
        speech: `out-of-credits-speech`,
        avatar: `out-of-credits-avatar`,
        turbo: `out-of-credits-video`,
        image: `out-of-credits-image`,
        product_placement: `out-of-credits-product-placement`
      };
      p = {
        handled: true,
        unhandled: false
      };
      m = `creator`;
    }))();
  }
  function g() {
    return (e, t) => {
      if (!tr(e)) {
        return false;
      }
      let {
        status: n
      } = e;
      return n === 401 && (t.router.push(`/auth?rp=${encodeURIComponent(t.backUrl)}`), true);
    };
  }
  function _() {
    return (_ = n(() => {
      Or();
    }))();
  }
  function v() {
    let {
      _: e
    } = L();
    return t => {
      if (tr(t)) {
        let {
          data: n
        } = t;
        let r = n == null ? undefined : n.detail;
        return (r == null ? undefined : r.error_type) === `nsfw` && (K.error(e({
          id: `xG7Zb9`
        })), true);
      }
      return false;
    };
  }
  function y() {
    return (y = n(() => {
      Or();
      H();
      oe();
    }))();
  }
  function b(e) {
    if (e instanceof Sr) {
      K.warning(e.message, {
        toastId: e.key
      });
      return true;
    } else {
      return e instanceof Ge && (K.warning(D._({
        id: `5mxpdA`
      }), {
        toastId: `impersonation-blocked`
      }), true);
    }
  }
  function x(e, t, n, r) {
    let {
      _: i
    } = L();
    let o = Jr();
    let s = d();
    let c = g();
    let l = v();
    let u = (0, a.n)();
    return {
      onError(a, d) {
        var f;
        var p;
        var m;
        if (bn(a, u)) {
          return;
        }
        let h = {
          router: o,
          backUrl: d.backUrl || e,
          ...r
        };
        if (b(a) || s(a, h) || c(a, h) || l(a)) {
          return;
        }
        if (ki.isSuspendedUserError(a)) {
          o.push(`/reactivate`);
          return;
        }
        if (ki.isBlockedUserError(a)) {
          o.push(`/blocked`);
          return;
        }
        let g = (f = (p = a.data) == null ? undefined : p.detail) == null ? Mr.is(a) ? (m = a.response) == null ? undefined : m.detail : undefined : f;
        let _ = Gn.formatMessageFromError(a, g);
        if (_) {
          K.warning(_);
        } else if (n && g) {
          if (g.error_type === `other`) {
            n(a, d, g.text);
          } else {
            n(a, d, g);
          }
        } else {
          K.warning(typeof g == `string` ? g : t == null ? i({
            id: `NgMkTi`
          }) : t);
        }
      }
    };
  }
  function S() {
    return (S = n(() => {
      Xt();
      Xe();
      ye();
      a.t();
      h();
      Ai();
      _();
      y();
      yi();
      Er();
      U();
      H();
      ci();
      oe();
    }))();
  }
  r(e, {
    n: () => x,
    t: () => S
  });
});
e(`mutation-mabGld2b`, e => {
  var t = i(`use-job-api-error-handler-4Y_o-ndv`);
  var a = i(`avatar-form-actions-WJrdeKBg`);
  var o = i(`avatar-form-state-UELn0gTg`);
  var s = i(`video-api-WyETCodz`);
  function c(e) {
    let t = z().getToken;
    return N({
      ...e,
      placeholderData: O,
      queryKey: f.speechJobs,
      initialPageParam: null,
      getNextPageParam: e => {
        var t;
        if (e.hasMore) {
          if ((t = e[e.length - 1]) == null) {
            return undefined;
          } else {
            return t.created_at;
          }
        } else {
          return undefined;
        }
      },
      queryFn: async ({
        pageParam: e = null
      }) => {
        let n = await t();
        return Xa(n, e === null ? undefined : e);
      },
      select: ({
        pages: e
      }) => e.flatMap(e => e)
    });
  }
  function l(e, t) {
    var n;
    return N({
      queryKey: f.uploadedAudios,
      initialPageParam: (n = e.cursor) == null ? null : n,
      getNextPageParam: e => e.cursor,
      queryFn: ({
        pageParam: t
      }) => {
        var n;
        let r = typeof t == `number` ? t : (n = e.cursor) == null ? null : n;
        let i = {
          size: e.size
        };
        if (r) {
          i.cursor = r;
        }
        return Ja(i);
      },
      placeholderData: O,
      ...t
    });
  }
  function u(e) {
    Kr().setQueryData(f.uploadedAudios, t => t && {
      ...t,
      pages: t.pages.map((t, n) => n === 0 ? {
        ...t,
        items: [e].concat(t.items)
      } : t)
    });
  }
  function d(e) {
    Kr().setQueryData(f.uploadedAudios, t => t && {
      ...t,
      pages: t.pages.map(t => ({
        ...t,
        items: t.items.map(t => t.id === e.id ? e : t)
      }))
    });
  }
  var f;
  function p() {
    return (p = n(() => {
      Dr();
      $n();
      P();
      j();
      qa();
      f = {
        speechJobs: [`text2speech-jobsets`],
        uploadedAudios: [`uploaded-audios`]
      };
    }))();
  }
  function m(e, t) {
    e.setQueryData(f.speechJobs, e => e && {
      ...e,
      pages: e.pages.map((e, n) => n === 0 ? t.concat(e) : e)
    });
  }
  function h() {
    return (h = n(() => {
      p();
    }))();
  }
  function g(e, t) {
    let {
      voiceId: n,
      sfxVoiceId: r,
      style: i,
      speed: a,
      stability: o,
      similarityBoost: s,
      voiceName: c,
      sfxName: l
    } = e;
    return {
      env: di,
      voice_id: n,
      sfx_voice_id: r,
      style: i,
      speed: a,
      stability: o,
      similarity_boost: s,
      voice_name: c == null ? `` : c,
      sfx_name: l == null ? `` : l,
      status: t
    };
  }
  function _() {
    let {
      _: e
    } = L();
    let n = R();
    let r = ri();
    let i = (0, t.n)(r, e({
      id: `NgMkTi`
    }), (e, t) => {
      let n = new b(`cannot start text to speech generation`, {
        cause: e
      });
      Nr(n, {
        extra: {
          variables: t,
          message: e.message
        }
      });
    }, {
      is_speech: true
    });
    return T({
      mutationFn: e => {
        let {
          sfxName: t,
          voiceName: n,
          similarityBoost: r,
          voiceId: i,
          presetName: a,
          sfxVoiceId: o,
          ...s
        } = e;
        return Za({
          voice_id: i,
          sound_id: o,
          similarity_boost: r,
          preset_name: a,
          ...s
        });
      },
      onSuccess: (e, t) => {
        let r = g(t, `Success`);
        _i(e => {
          e.speechGenerationStarted(r);
        });
        m(n, e.job_sets);
      },
      onError: (e, t, n) => {
        let r = g(t, `Fail`);
        _i(e => {
          e.speechGenerationStarted(r);
        });
        i.onError(e, t);
      }
    });
  }
  function v() {
    let e = R();
    return T({
      mutationFn: async ({
        jobSet: e
      }) => (0, s.r)(e.id),
      onSuccess: (t, n) => {
        if (o.t.inputAudio === n.jobSet.jobs[0].id) {
          a.t.setAudioId(null);
        }
        e.setQueryData(f.speechJobs, e => {
          if (!e) {
            return e;
          }
          let t = e.pages.map(e => {
            let t = e.hasMore;
            let r = e.filter(e => e.id !== n.jobSet.id);
            r.hasMore = t;
            return r;
          });
          return {
            pageParams: e.pageParams,
            pages: t
          };
        });
      }
    });
  }
  function y() {
    let e = R();
    return T({
      mutationFn: async ({
        audio_input_id: e
      }) => {
        await hi.post(`/audio/${e}/hide`);
      },
      onSuccess: (t, n) => {
        if (o.t.inputAudio === n.audio_input_id) {
          a.t.setAudioId(null);
        }
        e.setQueryData(f.uploadedAudios, e => {
          if (!e) {
            return e;
          }
          let t = e.pages.map(e => {
            let t = e.items.filter(e => e.id !== n.audio_input_id);
            return {
              ...e,
              items: t
            };
          });
          return {
            pageParams: e.pageParams,
            pages: t
          };
        });
      }
    });
  }
  var b;
  function x() {
    return (x = n(() => {
      t.t();
      s.i();
      a.n();
      o.n();
      Or();
      pr();
      ei();
      ui();
      H();
      re();
      ne();
      ci();
      qa();
      h();
      p();
      b = class extends Error {
        constructor(...e) {
          super(...e);
          this.message = `Text2SpeechGenerationStartError`;
        }
      };
    }))();
  }
  r(e, {
    a: () => u,
    c: () => d,
    i: () => _,
    l: () => l,
    n: () => v,
    o: () => p,
    r: () => y,
    s: () => f,
    t: () => x,
    u: () => c
  });
});
e(`store-TMp1P6y7`, e => {
  var t;
  function i() {
    return (i = n(() => {
      t = `flow-create-voice`;
    }))();
  }
  function a() {
    try {
      if (Rr) {
        return eo(t);
      } else {
        return {};
      }
    } catch (e) {
      return {};
    }
  }
  var o;
  var s;
  function c() {
    return (c = n(() => {
      Qa();
      pr();
      se();
      i();
      o = q(a());
      de(o, () => {
        if (Rr) {
          $a(t, o);
        }
      });
      s = {
        setPrompt: e => o.prompt = e,
        setVoice: e => o.voiceId = e,
        setSfxVoice: e => o.sfxVoiceId = e,
        setSpeed: e => o.speed = e,
        setStability: e => o.stability = e,
        setStyle: e => o.style = e,
        setSimilarityBoost: e => o.similarityBoost = e,
        setVoiceName: e => o.voice_name = e,
        setSfxName: e => o.sfx_name = e,
        copySpeechSettings: e => {
          if (e.prompt !== undefined) {
            o.prompt = e.prompt;
          }
          if (e.voiceId !== undefined) {
            o.voiceId = e.voiceId;
          }
          if (e.sfxVoiceId !== undefined) {
            o.sfxVoiceId = e.sfxVoiceId;
          }
          if (e.speed !== undefined) {
            o.speed = e.speed;
          }
          if (e.stability !== undefined) {
            o.stability = e.stability;
          }
          if (e.style !== undefined) {
            o.style = e.style;
          }
          if (e.similarityBoost !== undefined) {
            o.similarityBoost = e.similarityBoost;
          }
        }
      };
    }))();
  }
  r(e, {
    n: () => s,
    r: () => o,
    t: () => c
  });
});
e(`copy-1JiQWbNw`, e => {
  var t;
  var i;
  function a() {
    return (a = n(() => {
      u();
      t = G();
      const Component117 = `path`;
      i = c(16)(<Component117 fillRule={`evenodd`} clipRule={`evenodd`} d={`M5.16667 2.99935C5.16667 1.98683 5.98748 1.16602 7 1.16602H11.6667C12.6792 1.16602 13.5 1.98683 13.5 2.99935V10.3327C13.5 11.3452 12.6792 12.166 11.6667 12.166H7C5.98748 12.166 5.16667 11.3452 5.16667 10.3327V2.99935ZM7 2.16602C6.53976 2.16602 6.16667 2.53911 6.16667 2.99935V10.3327C6.16667 10.7929 6.53976 11.166 7 11.166H11.6667C12.1269 11.166 12.5 10.7929 12.5 10.3327V2.99935C12.5 2.53911 12.1269 2.16602 11.6667 2.16602H7ZM3 4.83268C3.27614 4.83268 3.5 5.05654 3.5 5.33268V12.9993C3.5 13.4596 3.8731 13.8327 4.33333 13.8327H9C9.27614 13.8327 9.5 14.0565 9.5 14.3327C9.5 14.6088 9.27614 14.8327 9 14.8327H4.33333C3.32081 14.8327 2.5 14.0119 2.5 12.9993V5.33268C2.5 5.05654 2.72386 4.83268 3 4.83268Z`} fill={`currentColor`} />);
    }))();
  }
  r(e, {
    n: () => a,
    t: () => i
  });
});
e(`view-speech--38G-T_U`, e => {
  var a = i(`close-2dVb7ghR`);
  var o = i(`download-qGYZmsm7`);
  var s = i(`download-from-url-_tFoB2ix`);
  var c = i(`input-audio-meta-UufuK1P2`);
  var u = i(`trash-wQAWcYR1`);
  var f = i(`copy-1JiQWbNw`);
  var m = i(`mutation-mabGld2b`);
  var h = i(`store-TMp1P6y7`);
  var g = i(`speech-audio-player--omi8xpv`);
  function _(e, t = {}) {
    return {
      file_name: e.name,
      file_type: e.type,
      file_size_bytes: e.size,
      file_size_mb: +(e.size / 1024 / 1024).toFixed(2),
      ...t
    };
  }
  function v() {
    return (v = n(() => {}))();
  }
  function y(e) {
    let t = R();
    to({
      queries: e.map(e => ({
        queryKey: [`speechJob`, e],
        queryFn: () => Ya(e),
        refetchInterval: e => {
          let n = e.state.data;
          if (!n) {
            return false;
          }
          let {
            status: r,
            id: i
          } = n;
          if ((0, c.r)(r)) {
            t.setQueryData(m.s.speechJobs, e => e && {
              ...e,
              pages: e.pages.map(e => e.map(e => e.jobs.some(e => e.id === i) ? {
                ...e,
                jobs: e.jobs.map(e => e.id === i ? n : e)
              } : e))
            });
            return false;
          } else {
            return Ir(e, 2000);
          }
        },
        staleTime: 0
      }))
    });
  }
  function b() {
    return (b = n(() => {
      qa();
      dr();
      no();
      ne();
      m.o();
    }))();
  }
  function _Component18() {
    let {
      _: e
    } = L();
    const Component118 = `h6`;
    const Component119 = `span`;
    const Component120 = `div`;
    const Component121 = `div`;
    return <Component121 className={`flex flex-col size-full justify-center items-center gap-4 md:gap-8`}><Ur src={`https://static.higgsfield.ai/public/speech/waveform.svg`} alt={e({
        id: `moe2Mj`
      })} width={180} height={72} /><Component120 className={`flex flex-col gap-1`}><Component118 className={`text-h6 font-medium text-center`}><V id={`71QQDQ`} /></Component118><Component119 className={`text-caption-l text-center`}><V id={`Ub7x1g`} /></Component119></Component120></Component121>;
  }
  var S;
  function C() {
    return (C = n(() => {
      H();
      bi();
      S = G();
    }))();
  }
  function T() {
    const Component122 = `path`;
    const Component123 = `path`;
    const Component124 = `path`;
    const Component125 = `path`;
    const Component126 = `svg`;
    return <Component126 width={`38`} height={`39`} viewBox={`0 0 38 39`} fill={`none`} xmlns={`http://www.w3.org/2000/svg`}><Component122 d={`M0 19.5C0 9.00659 8.50659 0.5 19 0.5C29.4934 0.5 38 9.00659 38 19.5C38 29.9934 29.4934 38.5 19 38.5C8.50659 38.5 0 29.9934 0 19.5Z`} fill={`white`} fillOpacity={`0.1`} /><Component123 opacity={`0.1`} d={`M9.59375 19.5C9.59375 14.3051 13.8051 10.0938 19 10.0938C24.195 10.0938 28.4062 14.3051 28.4062 19.5C28.4062 24.695 24.195 28.9062 19 28.9062C13.8051 28.9062 9.59375 24.695 9.59375 19.5Z`} fill={`white`} /><Component124 fillRule={`evenodd`} clipRule={`evenodd`} d={`M18.125 23C18.125 22.5167 18.515 22.125 18.9961 22.125H19.0039C19.485 22.125 19.875 22.5167 19.875 23C19.875 23.4833 19.485 23.875 19.0039 23.875H18.9961C18.515 23.875 18.125 23.4833 18.125 23Z`} fill={`white`} /><Component125 fillRule={`evenodd`} clipRule={`evenodd`} d={`M19 20.375C18.5167 20.375 18.125 19.9833 18.125 19.5V16C18.125 15.5168 18.5167 15.125 19 15.125C19.4833 15.125 19.875 15.5168 19.875 16V19.5C19.875 19.9833 19.4833 20.375 19 20.375Z`} fill={`white`} /></Component126>;
  }
  var E;
  function D() {
    return (D = n(() => {
      E = G();
    }))();
  }
  function O(e) {
    let {
      set: t,
      maxCharacters: n = 120
    } = e;
    let r = t.params.prompt;
    let i = t.jobs[0];
    let a = (0, k.useMemo)(() => {
      if (!r) {
        return ``;
      }
      let e = r.replace(/\s+/g, ` `).trim();
      let t = n;
      if (e.length > t) {
        return `${e.slice(0, t)}…`;
      } else {
        return e;
      }
    }, [r, n]);
    const Component127 = `div`;
    const Component128 = `span`;
    const Component129 = `span`;
    const Component130 = `div`;
    const Component131 = `div`;
    return <Component131 className={`flex items-center rounded-xl py-3.5 px-4 gap-4 bg-red-8/15`} key={i.id}><Component127 className={`shrink-0`}><T /></Component127><Component130 className={`flex flex-col justify-between`}><Component128 className={`text-body-s font-semibold`}><V id={`RHMNzi`} /></Component128><Component129 className={`truncate text-caption-l text-text-secondary block w-full`}>{a}</Component129></Component130></Component131>;
  }
  var k;
  var A;
  function j() {
    return (j = n(() => {
      D();
      H();
      k = t(W());
      A = G();
    }))();
  }
  var M;
  var N;
  var P;
  function F() {
    return (F = n(() => {
      d();
      M = t(B());
      W();
      N = G();
      const Component132 = `div`;
      const Component133 = `div`;
      const Component134 = `div`;
      const Component135 = `div`;
      const Component136 = `div`;
      const Component137 = `div`;
      P = () => <Component137 className={(0, M.default)(`flex flex-col cursor-pointer px-4 py-3.5 rounded-xl transition-colors duration-200 bg-neutral-subtle h-30`)}><Component134 className={`flex justify-between mb-4`}><Component133 className={`flex items-center gap-4 min-w-0`}><_Component17 width={`38px`} height={`38px`} className={(0, M.default)(`shrink-0`)} style={{
              borderRadius: `50%`
            }} /><Component132 className={`flex flex-col gap-2 min-w-0 w-full`}><_Component17 width={`80px`} height={`16px`} /><_Component17 width={`100%`} height={`12px`} /></Component132></Component133></Component134><Component136 className={`flex items-center gap-4 justify-between`}><_Component17 width={`34px`} height={`14px`} /><Component135 className={`w-full h-10`}><_Component17 width={`100%`} height={`100%`} /></Component135></Component136></Component137>;
    }))();
  }
  function I(e, t) {
    try {
      var n;
      return [e.voice.name, (n = e.sound) == null ? undefined : n.name].filter(e => e).join(` x `);
    } catch (e) {
      return t._(re);
    }
  }
  function z({
    onItemClick: e,
    close: t,
    mode: n = `speech`,
    maxCharacters: r,
    samples: i = 140
  }) {
    let {
      data: c = [],
      isLoading: l,
      isError: d,
      fetchNextPage: _,
      hasNextPage: v,
      isFetchingNextPage: b
    } = (0, m.u)();
    let [S, C] = (0, te.useState)(null);
    let {
      _: w,
      i18n: T
    } = L();
    let E = (0, m.n)();
    let D = e => {
      if (!E.isPending) {
        E.mutateAsync({
          jobSet: e
        });
      }
    };
    y((0, te.useMemo)(() => c.filter(e => {
      var t;
      var n;
      return ((t = e.jobs[0]) == null ? undefined : t.status) === `queued` || ((n = e.jobs[0]) == null ? undefined : n.status) === `in_progress`;
    }).map(e => e.jobs[0].id), [c]));
    let k = async (e, t, n) => {
      e.stopPropagation();
      e.preventDefault();
      try {
        C(n);
        await (0, s.n)(t);
      } catch (e) {
        K.warning(w({
          id: `7wbFOl`
        }));
      } finally {
        C(null);
      }
    };
    if (l) {
      const Component138 = `div`;
      const Component139 = `div`;
      return <Component139 className={(0, ee.default)(`flex flex-col gap-2 relative h-full`, n === `library` && `px-3`, n === `speech` && `pt-16`)}>{t && <_Component12 onClick={t} size={`sm`} className={`absolute top-0 right-0`} fixed={true} variant={`ghost`}><a.t className={`text-text-primary!`} /></_Component12>}<Component138 className={`flex flex-col gap-2 min-h-0 overflow-y-auto hide-scrollbar h-full`}>{Array.from({
            length: 5
          }).map((e, t) => <P key={`${t}q`} />)}</Component138></Component139>;
    }
    if (!c.length) {
      return <_Component18 />;
    }
    let A = e => {
      var t;
      var n;
      let r = e.params;
      h.n.copySpeechSettings({
        voiceId: r.voice.id,
        style: r.style,
        speed: r.speed,
        stability: r.stability,
        similarityBoost: r.similarity_boost,
        sfxVoiceId: (t = (n = r.sound) == null ? undefined : n.id) == null ? `` : t,
        prompt: r.prompt,
        type: `speech`,
        enhance: false
      });
      K.success(w({
        id: `eGQ9tu`
      }));
    };
    const Component143 = `div`;
    const Component144 = `div`;
    const Component145 = `div`;
    return <U.Fragment><Component145 className={(0, ee.default)(n === `speech` && `flex flex-col h-full relative pt-16`, n === `library` && `px-3 grid grid-rows-[1fr_3rem] min-h-0 relative`)}>{t && <_Component12 onClick={t} size={`sm`} className={`absolute top-0 right-0`} fixed={true} variant={`ghost`}><a.t className={`text-text-primary!`} /></_Component12>}<Component144 className={`flex flex-col gap-2 min-h-0 overflow-y-auto hide-scrollbar h-full`}>{c.map(t => {
            var n;
            var a;
            var s;
            let c = t.jobs[0];
            if (!c) {
              return null;
            }
            let l = c.status === `queued` || c.status === `in_progress`;
            if ((c.status === `failed` || c.status === `nsfw` || !c.results) && !l) {
              return <O maxCharacters={r} set={t} key={`failed_${c.id}`} />;
            }
            let d = (n = (c == null || (a = c.results) == null ? undefined : a.sfx) || ((s = c.results) == null ? undefined : s.raw)) == null ? undefined : n.url;
            if (!d && !l) {
              return null;
            }
            let m = S === t.id;
            if (l) {
              return <g.r isGenerating={true} url={d || ``} prompt={t.params.prompt} name={I(t.params, T)} maxCharacters={r} onClick={() => e(c)} samples={i} waveformUrl={``} key={t.id} />;
            } else {
              const Component140 = `button`;
              const Component141 = `div`;
              const Component142 = `div`;
              return <Component142 className={`relative group`} key={t.id}><g.r url={d} prompt={t.params.prompt} isHoverable={true} name={I(t.params, T)} onClick={() => e(c)} samples={i} waveformUrl={c.meta.waveform_url} duration={c.meta.duration} maxCharacters={r} /><Component141 className={`absolute hidden group-hover:flex items-center gap-2 top-3.5 right-4 transition-colors duration-200`}>{m ? <_Component3 className={`w-4 h-4 animate-spin`} /> : <Component140 type={`button`} onClick={e => k(e, d, t.id)} className={`transition-colors duration-200 hover:text-text-primary`} title={w({
                    id: `mzI_c-`
                  })}><o.t className={`w-4 h-4`} /></Component140>}<f.t onClick={() => A(t)} className={`w-4 h-4 cursor-pointer`} />{E.isPending ? <_Component3 className={`w-4 h-4 animate-spin`} /> : <u.t onClick={() => D(t)} className={`w-4 h-4 cursor-pointer`} />}</Component141></Component142>;
            }
          })}<Component143 className={`w-full flex justify-center mt-4`}><_Component12 size={`lg`} variant={`tertiary`} color={d ? `danger` : `primary`} disabled={!v || b} onClick={() => _()} className={(0, ee.default)(!v && !b && `opacity-0 invisible`)}>{b ? <_Component3 className={`w-4 h-4 animate-spin`} /> : <V id={`yQ2kGp`} />}</_Component12></Component143></Component144></Component145></U.Fragment>;
  }
  var ee;
  var te;
  var U;
  var re;
  function ie() {
    return (ie = n(() => {
      m.t();
      b();
      m.o();
      C();
      j();
      g.i();
      F();
      a.n();
      f.n();
      o.n();
      l();
      u.n();
      s.r();
      Lr();
      H();
      ee = t(B());
      te = t(W());
      oe();
      h.t();
      U = G();
      re = {
        id: `u1SxjA`
      };
    }))();
  }
  r(e, {
    a: () => P,
    c: () => D,
    i: () => ie,
    l: () => _Component18,
    n: () => v,
    o: () => F,
    r: () => z,
    s: () => T,
    t: () => _,
    u: () => C
  });
});
e(`speech-settings-jErc3Ntt`, e => {
  var a = i(`parameters-gYhASRwS`);
  var o = i(`slider-7yMoCbzB`);
  function c(e) {
    return `voice-${e}`;
  }
  function l(e) {
    localStorage.setItem(c(e.id), JSON.stringify(e));
  }
  function u(e) {
    try {
      let t = localStorage.getItem(c(e));
      if (t) {
        return JSON.parse(t || `{}`);
      } else {
        return null;
      }
    } catch (e) {
      return null;
    }
  }
  function d() {
    return (d = n(() => {}))();
  }
  var p;
  function m() {
    return (m = n(() => {
      p = {
        voiceId: `6pBuGbellIksHKibt0je2n`,
        sfxVoiceId: ``
      };
    }))();
  }
  function h({
    speed: e,
    setSpeed: t,
    stability: n,
    setStability: r,
    style: i,
    setStyle: a,
    similarityBoost: s,
    setSimilarityBoost: c,
    className: l
  }) {
    let {
      _: u
    } = L();
    const Component146 = `p`;
    const Component147 = `div`;
    return <Component147 className={(0, _.default)(`space-y-4`, l)}><Component146 className={`!cursor-default text-white-60 text-caption-l font-normal mb-3.5`}><V id={`ayQJZC`} /></Component146><o.t label={u({
        id: `l9wI00`
      })} minValue={0.7} maxValue={1.2} step={0.1} titleClassName={`w-56!`} value={e} onChange={e => {
        t(Array.isArray(e) ? e[0] : e);
      }} /><o.t minValue={1} maxValue={100} step={1} label={u({
        id: `_sL-_p`
      })} titleClassName={`w-56!`} value={n} onChange={e => {
        r(Array.isArray(e) ? e[0] : e);
      }} /><o.t label={u({
        id: `_eJX8N`
      })} minValue={1} maxValue={100} step={1} titleClassName={`w-56!`} value={s} onChange={e => {
        c(Array.isArray(e) ? e[0] : e);
      }} /><o.t label={u({
        id: `1CalO6`
      })} minValue={1} maxValue={100} step={1} titleClassName={`w-56!`} value={i} onChange={e => {
        a(Array.isArray(e) ? e[0] : e);
      }} /></Component147>;
  }
  function g({
    placement: e = `top left`,
    onOpenChange: t,
    triggerClassName: n,
    popoverClassName: r,
    children: i
  }) {
    let {
      _: o
    } = L();
    return <_Component9 onOpenChange={t}><_Component1 className={(0, _.default)(`flex items-center justify-center p-3.5 bg-neutral-surface-subtle rounded-xl relative md:top-0 w-10 md:w-full md:h-full`, n)} aria-label={o({
        id: `oSaW4C`
      })}><a.t className={`text-text-secondary w-5 h-5 md:text-primary-inverted`} /></_Component1><_Component8 placement={e} offset={16} classNameBackground={`bg-modal-default`} classNameBorder={`border border-neutral-2-14`} classNameShadow={`shadow-xl`} className={(0, _.default)(`py-3 px-4 flex flex-col gap-2 text-white w-96`, r)}>{i}</_Component8></_Component9>;
  }
  var _;
  var v;
  function y() {
    return (y = n(() => {
      a.n();
      C();
      o.n();
      H();
      _ = t(B());
      W();
      v = G();
    }))();
  }
  r(e, {
    a: () => d,
    c: () => m,
    i: () => u,
    n: () => g,
    o: () => l,
    r: () => y,
    s: () => p,
    t: () => h
  });
});
e(`avatar-api-5QHpm4Hv`, e => {
  async function t(e) {
    return {
      total: sn.length,
      items: sn,
      cursor: null,
      hasMore: false
    };
  }
  async function i(e) {
    return sn[0];
  }
  function a() {
    return (a = n(() => {
      Bt();
    }))();
  }
  async function o(e) {
    return {
      total: gn.length,
      items: gn,
      cursor: null,
      hasMore: false
    };
  }
  async function s(e) {
    return gn[0];
  }
  function c() {
    return (c = n(() => {
      an();
      pr();
      yi();
    }))();
  }
  async function l(e, t, n) {
    return {
      total: 0,
      items: [],
      cursor: null,
      hasMore: false
    };
  }
  async function u(e) {
    let t = Jn(`/avatar-presets/${e}`);
    let n = await fetch(t, {
      headers: wr()
    });
    if (n.status >= 400 && n.status < 500) {
      return null;
    }
    let r = await n.json();
    return ut(r);
  }
  function d() {
    return (d = n(() => {
      nt();
      yi();
    }))();
  }
  r(e, {
    a: () => o,
    c: () => t,
    i: () => s,
    l: () => a,
    n: () => l,
    o: () => c,
    r: () => d,
    s: () => i,
    t: () => u
  });
});
var Go = i(`chevron-down-PhaicqTs`);
var Ko = i(`switch-box-GJ5Eptlq`);
var qo = i(`cms-job-set-notice-popup-BQdVtddL`);
var Jo = i(`use-polling-cTzHuaHR`);
var Yo = i(`plus-x1S-9UaQ`);
var Xo = i(`close-2dVb7ghR`);
var Zo = i(`check-gb5crP70`);
var Qo = i(`use-job-error-handler-u_jAmhQa`);
var $o = i(`seed-input-uCrkNULi`);
var es = i(`settings-select-WQfNZEoC`);
var ts = i(`upscale-label-um-vuIEx`);
var ns = i(`range-slider-bpBB3PCd`);
var rs = i(`star-2-5ZC0SIYK`);
var is = i(`hooks-578zjaQt`);
var as = i(`dialog-modal-7IRdzG32`);
var os = i(`download-qGYZmsm7`);
var ss = i(`loader-2-XzgDn1lZ`);
var cs = i(`download-from-url-_tFoB2ix`);
var ls = i(`pause-0z9NmU3x`);
var us = i(`play-E09InYdo`);
var J = i(`shared-speak-SM3vvGZj`);
var ds = i(`speak-recreate-models-UGVkL_fr`);
var Y = i(`avatar-form-actions-WJrdeKBg`);
var X = i(`avatar-form-state-UELn0gTg`);
var fs = i(`unlimited-Q7nVAJTC`);
var ps = i(`spech-product-definitions-GBmfXE8L`);
var ms = i(`catalog-helpers-5KHmGNFk`);
var hs = i(`input-audio-meta-UufuK1P2`);
var gs = i(`audio-clip-sample-range-MHZ3WfYo`);
var _s = i(`job-generate-btn-a8XX2Ie6`);
var vs = i(`audio-wave-Bj8Tb4u7`);
var ys = i(`image-preview-2r4b8mva`);
var bs = i(`input-media-Yk06exIv`);
var xs = i(`use-job-optimistic-WdGeWnme`);
var Ss = i(`trash-wQAWcYR1`);
var Cs = i(`pencil-g9WHCyl9`);
var ws = i(`trim-selector-AmRqrbvV`);
var Ts = i(`upscale-form-toggle-group-m0YYYQwJ`);
var Es = i(`video-model-select-h0Vkxx9V`);
var Ds = i(`textarea-s4a04E3v`);
var Os = i(`enhance-prompt-switch-LLOWkzHV`);
var ks = i(`motion-button-DRg4_yI0`);
var As = i(`title-tOyVWDjl`);
var js = i(`audio-api-cUZuKc-i`);
var Ms = i(`submit-2edOPjPW`);
var Ns = i(`submit-veo3-1-job-7v-r8nbo`);
var Ps = i(`video-7TX0ESP2`);
var Fs = i(`arrow-right-ekJp2vDP`);
var Is = i(`input-helper-1jkGu8XF`);
var Ls = i(`text-area-wiLNOf9p`);
var Rs = i(`video-form-tabs-RriAB9hD`);
var zs = i(`wan-use-alibaba-switcher-AcrQpdkX`);
var Bs = i(`mutation-mabGld2b`);
var Vs = i(`store-TMp1P6y7`);
var Hs = i(`speech-audio-player--omi8xpv`);
var Us = i(`view-speech--38G-T_U`);
var Ws = i(`store-sVTdAKXI`);
var Gs = i(`speech-settings-jErc3Ntt`);
var Ks = i(`avatar-api-5QHpm4Hv`);
function qs(e) {
  return {
    id: e.id,
    url: e.source,
    type: e.type
  };
}
var Js;
function Ys() {
  return (Ys = n(() => {
    Js = {
      speed: 1,
      stability: 30,
      similarity_boost: 90,
      style: 60
    };
  }))();
}
function Xs(e = {}) {
  return {
    input_video: e.input_video || null,
    input_audio: e.input_audio || null,
    sync_mode: e.sync_mode || `bounce`,
    temperature: e.temperature || 0.5,
    active_speaker_detection: e.active_speaker_detection || false,
    occlusion_detection_enabled: e.occlusion_detection_enabled || false
  };
}
var Zs;
var Qs;
function $s() {
  return ($s = n(() => {
    Lt();
    Zs = me(Ze({
      formId: `hf:create:speak:sync-so`,
      createFormFn: Xs
    }));
    Qs = Zs.store;
  }))();
}
async function ec(e, t) {
  return fetch(Jn(`/jobs/hummingbird`), {
    method: `POST`,
    headers: fi(ai(e)),
    body: JSON.stringify({
      params: t
    }),
    credentials: undefined
  });
}
function tc() {
  return (tc = n(() => {
    yi();
  }))();
}
function nc(e) {
  let t = R();
  let n = Vn();
  let r = (0, xs.n)();
  let i = (0, Qo.n)();
  return T({
    ...e,
    mutationFn: async e => {
      let t = await n.getUserPayload(e.withAuthGuard);
      return new rc(t, e.params).execute(e.withGuards, true);
    },
    onSuccess: (n, i, a) => {
      var o;
      if (i.withFeedOptimistic) {
        r(t, i.withFeedOptimistic.feed, n.job_sets);
      }
      if (e != null && (o = e.onSuccess) != null) {
        o.call(e, n, i, a);
      }
    },
    onError: (t, n, r) => {
      var a;
      if (!i(`avatar`, t, n) && e != null && (a = e.onError) != null) {
        a.call(e, t, n, r);
      }
    }
  });
}
var rc;
function ic() {
  return (ic = n(() => {
    tc();
    Ni();
    it();
    Qo.t();
    xs.t();
    Ce();
    re();
    ne();
    rc = class extends Un {
      constructor(e, t, n) {
        super(e, t);
        this.meta = n;
      }
      ensureSubmitRequest(e, t) {
        if (e.workspace.type !== `shared`) {
          Li.assertSubscriptionPlan(`hummingbird`, e);
        }
        return true;
      }
      async submit(e) {
        return ec(this.userPayload.authToken, e);
      }
    };
  }))();
}
function ac(e) {
  let t = R();
  let n = Vn();
  let r = (0, xs.n)();
  let i = (0, Qo.n)();
  return T({
    ...e,
    mutationFn: async e => {
      let t = await n.getUserPayload(e.withAuthGuard);
      return new oc(t, e.params, e.meta).execute(e.withGuards, true);
    },
    onSuccess: (n, i, a) => {
      var o;
      if (i.withFeedOptimistic) {
        r(t, i.withFeedOptimistic.feed, n.job_sets);
      }
      if (e != null && (o = e.onSuccess) != null) {
        o.call(e, n, i, a);
      }
    },
    onError: (t, n, r) => {
      var a;
      if (!i(`avatar`, t, n) && e != null && (a = e.onError) != null) {
        a.call(e, t, n, r);
      }
    }
  });
}
var oc;
function sc() {
  return (sc = n(() => {
    Ni();
    it();
    Qo.t();
    xs.t();
    re();
    ne();
    Ns.t();
    Ce();
    oc = class extends Un {
      constructor(e, t, n) {
        super(e, t);
        this.meta = n;
      }
      ensureSubmitRequest(e, t) {
        if (e.workspace.type !== `shared`) {
          Li.assertSubscriptionPlan(`veo-3-1-preview`, e);
        }
        return true;
      }
      async submit(e) {
        return (0, Ns.n)(this.userPayload.authToken, e, this.meta);
      }
    };
  }))();
}
function cc(e = {}) {
  var t;
  var n;
  let r = e == null ? {} : e;
  return {
    quality: (t = r == null ? undefined : r.quality) == null ? `basic` : t,
    aspect_ratio: (n = r == null ? undefined : r.aspect_ratio) == null ? `16:9` : n
  };
}
var lc;
var uc;
function dc() {
  return (dc = n(() => {
    Lt();
    lc = me(Ze({
      formId: `hf:create:speak:veo3`,
      createFormFn: cc
    }));
    uc = lc.store;
  }))();
}
function _Component32() {
  let {
    _: e
  } = L();
  le(X.t, {
    sync: true
  });
  return null;
}
function pc() {
  return (pc = n(() => {
    vo();
    H();
    W();
    ce();
    Y.n();
    X.n();
    G();
  }))();
}
function _Component31() {
  let e = le(X.t, {
    sync: true
  });
  let [t, n] = (0, hc.useState)(null);
  (0, hc.useEffect)(() => {
    if (e.inputVideoJob) {
      if (!t || e.inputVideoJob !== t.id) {
        Fn(e.inputVideoJob).then(e => {
          n(e);
        }).catch(Nr);
      }
    }
  }, [e, t]);
  return null;
}
var hc;
function gc() {
  return (gc = n(() => {
    Ft();
    ui();
    ys.n();
    H();
    hc = t(W());
    ce();
    Y.n();
    X.n();
    G();
  }))();
}
function _c({
  onClick: e
}) {
  let t = (0, vc.useRef)(null);
  const Component148 = `path`;
  const Component149 = `svg`;
  const Component150 = `div`;
  const Component151 = `span`;
  const Component152 = `span`;
  const Component153 = `div`;
  const Component154 = `div`;
  const Component155 = `div`;
  const Component156 = `span`;
  const Component157 = `div`;
  const Component158 = `div`;
  const Component159 = `audio`;
  const Component160 = `div`;
  return <Component160 onClick={e} className={`flex flex-col gap-1 p-4 bg-neutral-surface-subtle rounded-xl cursor-pointer`}><Component155 className={`flex items-center justify-between`}><Component154 className={`flex items-center gap-4`}><Component150 className={`bg-surface-primary flex items-center justify-center p-1.5 rounded-lg w-8 h-8 shadow-[0_-2px_8px_0_rgba(0,0,0,0.08),-4px_4px_16px_0_rgba(0,0,0,0.24),0_-1.872px_0_0_rgba(20,1,8,0.30)_inset]`}><Component149 width={`22`} height={`16`} viewBox={`0 0 22 16`} fill={`none`} xmlns={`http://www.w3.org/2000/svg`}><Component148 fillRule={`evenodd`} clipRule={`evenodd`} d={`M11 0.479492C11.6558 0.479492 12.1875 1.01116 12.1875 1.66699V14.3337C12.1875 14.9895 11.6558 15.5212 11 15.5212C10.3442 15.5212 9.8125 14.9895 9.8125 14.3337V1.66699C9.8125 1.01116 10.3442 0.479492 11 0.479492ZM6.25 3.64616C6.90583 3.64616 7.4375 4.17783 7.4375 4.83366V11.167C7.4375 11.8228 6.90583 12.3545 6.25 12.3545C5.59417 12.3545 5.0625 11.8228 5.0625 11.167V4.83366C5.0625 4.17783 5.59417 3.64616 6.25 3.64616ZM15.75 3.64616C16.4058 3.64616 16.9375 4.17783 16.9375 4.83366V11.167C16.9375 11.8228 16.4058 12.3545 15.75 12.3545C15.0942 12.3545 14.5625 11.8228 14.5625 11.167V4.83366C14.5625 4.17783 15.0942 3.64616 15.75 3.64616ZM1.5 5.22949C2.15583 5.22949 2.6875 5.76118 2.6875 6.41699V9.58366C2.6875 10.2395 2.15583 10.7712 1.5 10.7712C0.844168 10.7712 0.3125 10.2395 0.3125 9.58366V6.41699C0.3125 5.76118 0.844168 5.22949 1.5 5.22949ZM20.5 5.22949C21.1558 5.22949 21.6875 5.76118 21.6875 6.41699V9.58366C21.6875 10.2395 21.1558 10.7712 20.5 10.7712C19.8442 10.7712 19.3125 10.2395 19.3125 9.58366V6.41699C19.3125 5.76118 19.8442 5.22949 20.5 5.22949Z`} fill={`#D1FE17`} fillOpacity={`0.9`} /></Component149></Component150><Component153 className={`flex flex-col gap-0.5 min-w-0 w-full`}><Component151 className={`text-caption-l font-semibold`}><V id={`_rTz0M`} /></Component151><Component152 className={`truncate text-caption-l text-text-secondary block w-full`}><V id={`VWpR7J`} /></Component152></Component153></Component154><Fs.t className={`w-4 h-4 text-text-secondary`} /></Component155><Component158 className={`flex items-center gap-4 justify-between`}><Component156 className={`text-caption-m text-text-secondary shrink-0 w-7.5`}>{`00:00`}</Component156><Component157 className={`w-full h-6`} onClick={e => e.stopPropagation()}><vs.t src={bc} audioRef={t} samples={30} /></Component157></Component158><Component159 ref={t} src={bc} /></Component160>;
}
var vc;
var yc;
var bc;
function xc() {
  return (xc = n(() => {
    Fs.n();
    vs.n();
    H();
    vc = W();
    yc = G();
    bc = undefined;
  }))();
}
function Sc() {
  const Component161 = `path`;
  const Component162 = `path`;
  const Component163 = `svg`;
  return <Component163 width={`33`} height={`33`} viewBox={`0 0 33 33`} fill={`none`} xmlns={`http://www.w3.org/2000/svg`}><Component161 opacity={`0.4`} d={`M2.16602 16.5003C2.16602 24.4165 8.58327 30.8337 16.4993 30.8337C24.4155 30.8337 30.8327 24.4165 30.8327 16.5003C30.8327 8.58425 24.4155 2.16699 16.4993 2.16699C8.58327 2.16699 2.16602 8.58425 2.16602 16.5003Z`} fill={`#F7F7F8`} /><Component162 fillRule={`evenodd`} clipRule={`evenodd`} d={`M16.5007 9.83301C17.2371 9.83301 17.834 10.43 17.834 11.1663V15.1663H21.834C22.5704 15.1663 23.1673 15.7633 23.1673 16.4997C23.1673 17.2361 22.5704 17.833 21.834 17.833H17.834V21.833C17.834 22.5694 17.2371 23.1663 16.5007 23.1663C15.7643 23.1663 15.1673 22.5694 15.1673 21.833V17.833H11.1673C10.4309 17.833 9.83398 17.2361 9.83398 16.4997C9.83398 15.7633 10.4309 15.1663 11.1673 15.1663H15.1673V11.1663C15.1673 10.43 15.7643 9.83301 16.5007 9.83301Z`} fill={`white`} /></Component163>;
}
var Cc;
function wc() {
  return (wc = n(() => {
    Cc = G();
  }))();
}
function Tc(e) {
  let {
    audioSrc: t,
    maxDurationSec: n,
    originalFile: r,
    onCancel: i,
    onInsert: a
  } = e;
  let {
    _: o
  } = L();
  let {
    audioRef: s,
    isPlaying: c,
    play: l,
    pause: u
  } = pa(t);
  let d = (0, Dc.useRef)(null);
  let [f, p] = (0, Dc.useState)(null);
  let [m, h] = (0, Dc.useState)(0);
  let [g, _] = (0, Dc.useState)(false);
  let [v, y] = (0, Dc.useState)(0);
  let [b, x] = (0, Dc.useState)(false);
  (0, Dc.useEffect)(() => {
    let e = () => {
      if (d.current) {
        y(d.current.clientWidth);
      }
    };
    e();
    window.addEventListener(`resize`, e);
    return () => window.removeEventListener(`resize`, e);
  }, []);
  let S = (0, Dc.useMemo)(() => {
    if (!v || !m) {
      return 10;
    }
    let e = (v * 0.6 - Ac) / n;
    e = Math.max(2, e);
    let t = n * e + Ac;
    let r = v * 0.9;
    if (t > r) {
      e = (r - Ac) / n;
      t = r;
    }
    let i = Math.min(100, v * 0.5);
    if (t < i) {
      e = (i - Ac) / n;
    }
    e = Math.max(e, (v - 46) / m);
    return Math.max(0.5, e);
  }, [v, m, n]);
  let C = m * S;
  let w = e => Ea(e, {
    padMinutes: true
  });
  let T = e => {
    if (e < 60) {
      return o({
        id: `Vob1ht`,
        values: {
          secs: e
        }
      });
    }
    let t = Math.floor(e / 60);
    let n = e % 60;
    return o(n === 0 ? {
      id: `kjUKyF`,
      values: {
        m: t
      }
    } : {
      id: `j_BrjK`,
      values: {
        m: t,
        s: n
      }
    });
  };
  (0, Dc.useEffect)(() => {
    let e = s.current;
    if (!e) {
      return;
    }
    let t = () => h(e.duration);
    e.addEventListener(`loadedmetadata`, t);
    return () => e.removeEventListener(`loadedmetadata`, t);
  }, [s]);
  function E(e) {
    let t = e.numberOfChannels;
    let n = e.length * t * 2 + 44;
    let r = new DataView(new ArrayBuffer(n));
    let i = e.sampleRate;
    let a = 0;
    D(r, a, `RIFF`);
    a += 4;
    r.setUint32(a, n - 8, true);
    a += 4;
    D(r, a, `WAVE`);
    a += 4;
    D(r, a, `fmt `);
    a += 4;
    r.setUint32(a, 16, true);
    a += 4;
    r.setUint16(a, 1, true);
    a += 2;
    r.setUint16(a, t, true);
    a += 2;
    r.setUint32(a, i, true);
    a += 4;
    r.setUint32(a, i * t * 2, true);
    a += 4;
    r.setUint16(a, t * 2, true);
    a += 2;
    r.setUint16(a, 16, true);
    a += 2;
    D(r, a, `data`);
    a += 4;
    r.setUint32(a, n - a - 4, true);
    a += 4;
    let o = [];
    for (let n = 0; n < t; n++) {
      o.push(e.getChannelData(n));
    }
    let s = a;
    let c = e.length;
    for (let e = 0; e < c; e++) {
      for (let n = 0; n < t; n++) {
        let t = Math.max(-1, Math.min(1, o[n][e]));
        t = t < 0 ? t * 32768 : t * 32767;
        r.setInt16(s, t, true);
        s += 2;
      }
    }
    return r.buffer;
  }
  function D(e, t, n) {
    for (let r = 0; r < n.length; r++) {
      e.setUint8(t + r, n.charCodeAt(r));
    }
  }
  let O = async (e, t) => {
    let n = await r.arrayBuffer();
    let i = new (window.AudioContext || window.webkitAudioContext)();
    let a = await i.decodeAudioData(n);
    let o = a.sampleRate;
    let s = a.numberOfChannels;
    let {
      startSample: c,
      endSample: l,
      frameCount: u
    } = (0, gs.t)(a, e, t);
    let d = new Float32Array(u);
    for (let e = 0; e < s; e++) {
      let t = a.getChannelData(e).subarray(c, l);
      for (let e = 0; e < u; e++) {
        d[e] += t[e];
      }
    }
    for (let e = 0; e < u; e++) {
      d[e] /= s;
    }
    let f = i.createBuffer(1, u, o);
    f.copyToChannel(d, 0);
    i.close();
    if (o !== 44100) {
      let e = Math.ceil(u * 44100 / o);
      let t = new OfflineAudioContext(1, e, 44100);
      let n = t.createBufferSource();
      n.buffer = f;
      n.connect(t.destination);
      n.start(0);
      let r = await t.startRendering();
      if (typeof t.close == `function`) {
        await t.close();
      }
      return k(r);
    }
    return k(f);
  };
  function k(e) {
    let t = E(e);
    let n = `${r.name.replace(/\.[^.]+$/, ``)}.wav`;
    let i = new Blob([t], {
      type: `audio/wav`
    });
    return new File([i], n, {
      type: `audio/wav`
    });
  }
  let A = async () => {
    if (!f) {
      K.warning(o({
        id: `LdqaR4`
      }));
      return;
    }
    _(true);
    let {
      startSec: e,
      endSec: t
    } = f;
    try {
      let n = await O(e, t);
      let r = Number((t - e).toFixed(0));
      a(n, r);
      _i(e => {
        e.audioFileCut({
          env: di,
          ...(0, Us.t)(n),
          duration_sec: r,
          page: `speech`,
          cut_status: `success`
        });
      });
    } catch (n) {
      let i = new kc(`Audio cut error`, n);
      Nr(i);
      _i(n => {
        n.audioFileCut({
          env: di,
          ...(0, Us.t)(r),
          duration_sec: Number((t - e).toFixed(0)),
          page: `speech`,
          cut_status: `failed`
        });
      });
      K.warning(o({
        id: `qFwecf`
      }));
    } finally {
      _(false);
    }
  };
  let j = (0, Dc.useRef)(null);
  const Component164 = `span`;
  const Component165 = `span`;
  const Component166 = `div`;
  const Component167 = `div`;
  const Component168 = `div`;
  const Component169 = `div`;
  const Component170 = `span`;
  const Component171 = `span`;
  const Component172 = `button`;
  const Component173 = `span`;
  const Component174 = `span`;
  const Component175 = `div`;
  const Component176 = `div`;
  const Component177 = `audio`;
  const Component178 = `div`;
  return <Component178 className={`w-full absolute top-1/2 -translate-y-1/2 flex flex-col items-center gap-4 px-4`}><Component166 className={`flex flex-col items-center gap-1`}><Component164 className={`text-body-s font-semibold`}><V id={`GT4Dwk`} values={{
          0: T(n)
        }} /></Component164><Component165 className={`text-caption-l text-text-secondary text-center`}>{r.name}</Component165></Component166><Component169 className={`relative w-full`}><Component168 ref={d} className={`relative bg-surface-primary rounded-xl overflow-x-auto overflow-y-hidden custom-scrollbar`} style={{
        touchAction: `pan-x`,
        overscrollBehavior: `contain`
      }}><Component167 style={{
          width: C ? C + 46 : `100%`,
          paddingLeft: 23,
          paddingRight: 23,
          boxSizing: `border-box`
        }} className={`relative h-16 py-3`}><vs.t audioRef={s} src={t} samples={Math.max(40, Math.min(300, Math.floor(C / 3)))} selectionStart={f == null ? undefined : f.startSec} selectionEnd={f == null ? undefined : f.endSec} freezeDuringDrag={b} amplitude={0.5} /></Component167></Component168>{m > 0 && <ws.t duration={m} maxDurationSec={n} onChange={p} height={64} scrollRef={d} pxPerSec={S} className={`absolute top-0 left-0 h-16 w-full`} onDragStart={() => x(true)} onDragEnd={() => x(false)} />}</Component169><Component175 className={`w-full flex items-center justify-between gap-1`}><Component171><V id={`kIJtgc`} values={{
          0: w(Number(f == null ? undefined : f.startSec.toFixed(0)))
        }} components={{
          0: <Component170 className={`text-text-secondary`} />
        }} /></Component171><Component172 className={`flex justify-center items-center shrink-0 w-10 h-10 p-2 rounded-full transition-colors duration-200 bg-white-10`} type={`button`} onClick={e => {
        e.stopPropagation();
        let t = s.current;
        if (t && j.current) {
          t.removeEventListener(`timeupdate`, j.current);
          j.current = null;
        }
        if (!t || !f) {
          if (c) {
            u();
          } else {
            l();
          }
          return;
        }
        let n = Number.isFinite(t.duration) ? t.duration : 0;
        if (!n) {
          l();
          return;
        }
        let r = Math.max(0, Math.min(f.startSec, Math.max(0, n - 0.05)));
        let i = Math.max(r + 0.01, Math.min(f.endSec, n - 0.001));
        let a = () => {
          if (t.currentTime >= i) {
            u();
            t.removeEventListener(`timeupdate`, a);
            j.current = null;
          }
        };
        j.current = a;
        let o = () => {
          t.removeEventListener(`seeked`, o);
          l();
          t.addEventListener(`timeupdate`, a);
        };
        if (c) {
          u();
        } else if (t.readyState < HTMLMediaElement.HAVE_METADATA) {
          let e = () => {
            t.removeEventListener(`loadedmetadata`, e);
            t.currentTime = r;
            t.addEventListener(`seeked`, o, {
              once: true
            });
          };
          t.addEventListener(`loadedmetadata`, e, {
            once: true
          });
        } else {
          t.currentTime = r;
          t.addEventListener(`seeked`, o, {
            once: true
          });
        }
      }}>{c ? <ls.t className={(0, Ec.default)(`w-3.5 h-3.5 transition-colors duration-200`)} /> : <us.t className={(0, Ec.default)(`w-3.5 h-3.5 transition-colors duration-200`)} />}</Component172><Component174><V id={`67cS0r`} values={{
          0: w(Number(f == null ? undefined : f.endSec.toFixed(0)))
        }} components={{
          0: <Component173 className={`text-text-secondary`} />
        }} /></Component174></Component175><Component176 className={`flex justify-center gap-2 mt-8`}><_Component12 className={`bg-white-14! border-none! text-white! w-35!`} onClick={i} disabled={g}><V id={`dEgA5A`} /></_Component12><_Component12 className={`w-35!`} onClick={A} disabled={g || !f}>{o(g ? {
          id: `MqbWbQ`
        } : {
          id: `S8Yqbl`
        })}</_Component12></Component176><Component177 src={t} ref={s} preload={`auto`} className={`hidden`} /></Component178>;
}
var Ec;
var Dc;
var Oc;
var kc;
var Ac;
function jc() {
  return (jc = n(() => {
    ws.n();
    pr();
    ha();
    ls.n();
    us.n();
    ei();
    gs.n();
    ui();
    vs.n();
    Lr();
    H();
    Ec = t(B());
    Dc = W();
    oe();
    Oc = G();
    kc = class extends Error {
      constructor(...e) {
        super(...e);
        this.message = `AudioCutError`;
      }
    };
    Ac = 46;
  }))();
}
var Mc;
var Nc;
var Pc;
var Fc;
var Ic;
var Lc;
var Rc;
var _Component25;
function Bc() {
  return (Bc = n(() => {
    da();
    ge();
    is.n();
    pr();
    wc();
    ss.n();
    ei();
    ui();
    Is.n();
    H();
    Mc = t(B());
    Nc = W();
    oe();
    jc();
    Pc = G();
    Fc = class extends Error {
      constructor(e, t) {
        super(e);
        this.cause = t;
        this.name = new.target.name;
      }
    };
    Ic = class extends Fc {};
    Lc = 20971520;
    Rc = [...fa, `.mp4`, `.m4a`, `audio/mp4`, `audio/x-m4a`, `video/mp4`].join(`,`);
    _Component25 = ({
      audio: e,
      setAudio: t,
      maxDurationSec: n = 15,
      className: r,
      maxFileSizeMB: i = Lc
    }) => {
      let a = (0, Nc.useRef)(null);
      let {
        _: o
      } = L();
      let {
        mutateAsync: s,
        isPending: c,
        isError: l,
        error: u,
        isSuccess: d,
        reset: f
      } = Rt();
      let [p, m] = (0, Nc.useState)(false);
      let [h, g] = (0, Nc.useState)(null);
      let [_, v] = (0, Nc.useState)(null);
      let [y, b] = (0, Nc.useState)(0);
      let x = e;
      let S = (0, Nc.useCallback)(e => {
        _i(t => t.audioFileSelected({
          env: di,
          ...(0, Us.t)(e),
          page: `speech`
        }));
        if (e.size > i) {
          let e = i / 1024 / 1024;
          K.warning(o({
            id: `E9qfPf`,
            values: {
              maxSizeMb: e
            }
          }));
          return;
        }
        let r = URL.createObjectURL(e);
        let a = new Audio(r);
        a.addEventListener(`loadedmetadata`, () => {
          let i = a.duration;
          b(i);
          if (i > 420) {
            URL.revokeObjectURL(r);
            K.error(o({
              id: `6FvcCg`
            }));
          } else if (i > n) {
            g(e);
            v(r);
            m(true);
          } else {
            URL.revokeObjectURL(r);
            _i(t => {
              t.audioFileUploadSubmitted({
                env: di,
                ...(0, Us.t)(e),
                original_duration_sec: Number(y.toFixed(0)),
                clipped_duration_sec: i,
                page: `speech`
              });
            });
            s({
              file: e
            }).then(n => {
              t(n);
              _i(t => {
                t.audioFileUploaded({
                  env: di,
                  ...(0, Us.t)(e),
                  upload_status: `success`,
                  original_duration_sec: Number(y.toFixed(0)),
                  clipped_duration_sec: i,
                  page: `speech`
                });
              });
            }).catch(t => {
              _i(t => {
                t.audioFileUploaded({
                  env: di,
                  ...(0, Us.t)(e),
                  upload_status: `error`,
                  original_duration_sec: Number(y.toFixed(0)),
                  clipped_duration_sec: i,
                  page: `speech`
                });
              });
              let n = new Ic(`Audio upload failed`, t);
              Nr(n, {
                tags: {
                  component: `AudioUploader`,
                  cause: `upload-failed`
                },
                extra: (0, Us.t)(e, {
                  durationSec: i
                })
              });
              K.error(o({
                id: `_UC9l0`
              }));
            });
          }
        });
      }, [y, n, i, t, s, o]);
      let C = (0, Nc.useCallback)(e => {
        var t;
        if (l || d) {
          f();
        }
        let n = (t = e.target.files) == null ? undefined : t[0];
        if (n) {
          S(n);
        }
      }, [l, d, f, S]);
      let {
        isDragging: w,
        handleDragOver: T,
        handleDragLeave: E,
        handleDrop: D
      } = (0, is.r)({
        onFiles: async e => {
          if (!!e.length && !(e.length > 1)) {
            S(e[0]);
          }
        }
      });
      if (w) {
        const Component179 = `input`;
        const Component180 = `p`;
        const Component181 = `div`;
        const Component182 = `div`;
        return <Component182 className={(0, Mc.default)(`rounded-lg border-2 border-primary bg-primary-5`, `size-full flex flex-col justify-center items-center`, r)} onDragOver={T} onDragLeave={E} onDrop={D}><Component179 type={`file`} disabled={c} ref={a} onChange={C} className={`file-input sr-only`} /><Component181 className={`flex items-center gap-2`}><Component180 className={`text-white-80 font-semibold`}><V id={`fDN8bo`} /></Component180></Component181></Component182>;
      } else {
        const Component183 = `div`;
        const Component184 = `div`;
        const Component185 = `input`;
        const Component186 = `span`;
        const Component187 = `div`;
        const Component188 = `span`;
        const Component189 = `div`;
        const Component190 = `div`;
        const Component191 = `span`;
        const Component192 = `div`;
        const Component193 = `div`;
        return <Component193 className={(0, Mc.default)(`cursor-pointer`, `group`, `relative`, `rounded-lg bg-neutral-subtle`, r)} onClick={() => {
          if (!c && !p) {
            var e;
            if ((e = a.current) != null) {
              e.click();
            }
          }
        }} onDragOver={T} onDragLeave={E} onDrop={D}>{!p && <Component184 className={`absolute size-full p-3`}><Component183 className={`box size-full rounded-lg`} /></Component184>}<Component185 type={`file`} className={`hidden`} id={`audioFile`} ref={a} accept={Rc} onChange={C} disabled={c} />{p && h && _ && <Tc audioSrc={_} maxDurationSec={n} onCancel={() => {
            if (h) {
              _i(e => {
                e.audioFileCut({
                  env: di,
                  ...(0, Us.t)(h),
                  duration_sec: n,
                  page: `speech`,
                  cut_status: `canceled`
                });
              });
            }
            m(false);
            g(null);
            if (_) {
              URL.revokeObjectURL(_);
              v(null);
            }
            if (a.current) {
              a.current.value = ``;
            }
          }} onInsert={async (e, n) => {
            if (_) {
              URL.revokeObjectURL(_);
              v(null);
            }
            m(false);
            g(null);
            _i(t => {
              t.audioFileUploadSubmitted({
                env: di,
                ...(0, Us.t)(e),
                original_duration_sec: Number(y.toFixed(0)),
                clipped_duration_sec: n,
                page: `speech`
              });
            });
            try {
              t(await s({
                file: e
              }));
              _i(t => {
                t.audioFileUploaded({
                  env: di,
                  ...(0, Us.t)(e),
                  upload_status: `success`,
                  original_duration_sec: Number(y.toFixed(0)),
                  clipped_duration_sec: n,
                  page: `speech`
                });
              });
            } catch (t) {
              _i(t => {
                t.audioFileUploaded({
                  env: di,
                  ...(0, Us.t)(e),
                  upload_status: `error`,
                  original_duration_sec: Number(y.toFixed(0)),
                  clipped_duration_sec: n,
                  page: `speech`
                });
              });
            }
          }} originalFile={h} />}{!p && !x && !c && <Component190 className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col gap-1 items-center`}><Sc /><Component189 className={`flex flex-col text-center`}><Component187 className={`text-caption-l font-semibold text-text-secondary`}><V id={`7RMMhi`} components={{
                  0: <Component186 className={`text-white`} />
                }} /></Component187><Component188 className={`text-white/46 text-caption-m`}><V id={`HsfTMk`} /></Component188></Component189></Component190>}{c && <Component192 className={`rounded-lg absolute inset-0 size-full flex flex-col items-center justify-center`} style={{
            background: `rgba(0, 0, 0, 0.7)`
          }}><ss.t className={`animate-spin mb-1`} /><Component191 className={`text-caption-s font-semibold`}><V id={`_eguJc`} /></Component191></Component192>}{l && u && <Is.t error={true}>{u.message}</Is.t>}</Component193>;
      }
    };
  }))();
}
function Vc({
  isPlaying: e,
  toggle: t,
  isReady: n,
  className: r,
  thumbnailUrl: i
}) {
  let [a, o] = (0, Uc.useState)(false);
  (0, Uc.useEffect)(() => {
    if (n) {
      o(false);
    }
  }, [n]);
  const Component194 = `div`;
  const Component195 = `button`;
  const Component196 = `div`;
  return <Component196 className={(0, Hc.default)(`relative w-12 h-12 rounded-xl shrink-0`, !n && `p-2 bg-neutral-surface-subtle/30`, r)}><Component194 className={`absolute inset-0 rounded-xl size-full overflow-hidden`}><_Component19 fill={true} className={`rounded-xl!`} alt={`Avatar`} src={i == null ? `https://static.higgsfield.ai/public/voices/thumbnail.png` : i} /></Component194><Component195 type={`button`} onClick={e => {
      e.stopPropagation();
      if (n) {
        t();
      } else {
        o(true);
      }
    }} className={(0, Hc.default)(`absolute inset-0 z-10 flex items-center group-hover:opacity-100 justify-center w-full h-full p-2 rounded-xl`, `bg-main-0 text-base-inverted`, e ? `opacity-100 hover:opacity-100` : `opacity-0 hover:opacity-100`)}>{a ? <_Component3 className={`w-4 h-4 animate-spin`} /> : e ? <ls.t /> : <us.t />}</Component195></Component196>;
}
var Hc;
var Uc;
var Wc;
function Gc() {
  return (Gc = n(() => {
    _t();
    l();
    ls.n();
    us.n();
    Hc = t(B());
    Uc = t(W());
    Wc = G();
  }))();
}
function Kc({
  src: e,
  thumbnailUrl: t,
  className: n
}) {
  let {
    audioRef: r,
    isPlaying: i,
    toggle: a,
    isReady: o
  } = pa(e);
  const Component197 = `audio`;
  return <qc.Fragment><Vc isPlaying={i} toggle={a} isReady={o} thumbnailUrl={t} className={n} /><Component197 ref={r} src={e} preload={`auto`} className={`hidden`} /></qc.Fragment>;
}
var qc;
function Jc() {
  return (Jc = n(() => {
    Gc();
    ha();
    qc = G();
  }))();
}
function Yc(e) {
  var t;
  let {
    voiceId: n,
    kind: r,
    isActive: i,
    onChangeVoiceClick: a,
    onVoiceModelFetched: o
  } = e;
  let [s, c] = (0, Zc.useState)(null);
  (0, Zc.useEffect)(() => {
    let e = (0, Gs.i)(n);
    if (e) {
      c(e);
      if (o != null) {
        o(e);
      }
    } else {
      Gt(r, n).then(e => {
        if (o != null) {
          o(e);
        }
        c(e);
        if (e != null && e.name) {
          if (r === `sfx`) {
            Vs.n.setSfxName(e.name);
          }
          if (r === `voice`) {
            Vs.n.setVoiceName(e.name);
          }
        }
      });
    }
  }, [r, o, n]);
  if (n) {
    if (s) {
      const Component198 = `span`;
      const Component199 = `span`;
      const Component200 = `span`;
      const Component201 = `div`;
      const Component202 = `div`;
      const Component203 = `div`;
      const Component204 = `button`;
      const Component205 = `button`;
      const Component206 = `div`;
      const Component207 = `div`;
      return <Component207 className={(0, Xc.default)(`relative rounded-xl bg-neutral-surface-subtle p-3 overflow-hidden group flex items-center justify-between`, i && `border-primary`)} onClick={a}><Component203 className={`flex items-center gap-3`}>{(s == null ? undefined : s.output.source) && <Kc src={s == null ? undefined : s.output.source} thumbnailUrl={s == null ? undefined : s.thumbnail_url} />}<Component202 className={`flex flex-col justify-between`}><Component198 className={`text-body-s font-semibold capitalize`}>{s == null ? undefined : s.name}</Component198><Component201 className={`flex whitespace-nowrap truncate text-caption-m text-text-secondary`}>{s == null || (t = s.tags) == null ? undefined : t.map((e, t) => e ? <Component199 className={`capitalize mr-1`} key={`${t}_${e}`}>{e}</Component199> : null)}{(s == null ? undefined : s.description) && <Component200 className={`capitalize`}>{s.description}</Component200>}</Component201></Component202></Component203><Component206 className={`flex items-center gap-1 opacity-0 group-hover:opacity-100 duration-200 transition-colors`}><Component204 onClick={a} type={`button`} className={`flex items-center justify-center p-2 w-8 h-8 border border-primary-5 rounded-lg bg-btn-secondary`}><Cs.t /></Component204>{(s == null ? undefined : s.type) === `sfx` && <Component205 onClick={e => {
            e.stopPropagation();
            Vs.n.setSfxVoice(``);
          }} type={`button`} className={`flex items-center justify-center p-2 w-8 h-8 border border-primary-5 rounded-lg bg-btn-secondary`}><Ss.t /></Component205>}</Component206></Component207>;
    } else {
      const Component208 = `div`;
      return <Component208 className={(0, Xc.default)(`relative rounded-xl bg-neutral-surface-subtle p-3 overflow-hidden group flex items-center justify-between`)}><_Component17 width={`100%`} height={`3rem`} className={`rounded-xl!`} /></Component208>;
    }
  } else {
    const Component209 = `button`;
    const Component210 = `span`;
    const Component211 = `div`;
    const Component212 = `div`;
    const Component213 = `div`;
    const Component214 = `div`;
    return <Component214 onClick={a} className={(0, Xc.default)(`relative rounded-xl bg-neutral-surface-subtle p-3 overflow-hidden group flex items-center justify-between`)}><Component213 className={`flex items-center gap-3`}><Component209 type={`button`} className={`w-12 h-12 rounded-xl p-3 bg-btn-secondary hover:bg-white-8 flex items-center justify-center text-text-secondary`}><Yo.t /></Component209><Component212 className={`flex flex-col justify-between`}><Component210 className={`text-body-s font-semibold`}><V id={`fx5vX_`} /></Component210><Component211 className={`flex gap-1 text-caption-m text-text-secondary`}><V id={`LLAa_9`} /></Component211></Component212></Component213></Component214>;
  }
}
var Xc;
var Zc;
var Qc;
function $c() {
  return ($c = n(() => {
    Rn();
    Jc();
    Cs.n();
    Yo.n();
    Ss.n();
    d();
    H();
    Xc = t(B());
    Zc = W();
    Vs.t();
    Qc = G();
  }))();
}
function _Component24({
  className: e,
  onChangeVoiceClick: t
}) {
  var n;
  var r;
  let {
    user: i
  } = E();
  let {
    _: a
  } = L();
  let o = Jr();
  let s = le(Vs.r, {
    sync: true
  });
  let c = s.voiceId || Gs.s.voiceId;
  let l = s.sfxVoiceId || Gs.s.sfxVoiceId;
  let u = s.prompt;
  let d = s.speed || Js.speed;
  let f = s.stability || Js.stability;
  let p = s.similarityBoost || Js.similarity_boost;
  let m = s.style || Js.style;
  let h = (n = s.voice_name) == null ? `` : n;
  let g = (r = s.sfx_name) == null ? `` : r;
  let _ = (0, Bs.i)();
  let v = (0, ps.a)(`speechGen`);
  let [y, b] = (0, nl.useState)(null);
  let x = T({
    mutationFn: async () => {
      if (!u) {
        throw Error(`Prompt empty`);
      }
      if (!c) {
        throw Error(`Voice empty`);
      }
      if (i) {
        if (await v.tryPass()) {
          _i(e => {
            e.speechFormSubmitted({
              env: di,
              voice_id: c,
              sfx_voice_id: l,
              style: m,
              speed: d,
              stability: f,
              similarity_boost: p,
              voice_name: h,
              sfx_name: g
            });
          });
          await _.mutateAsync({
            prompt: u,
            voiceId: c,
            sfxVoiceId: l,
            style: m,
            speed: d,
            stability: f,
            similarityBoost: p,
            presetName: l
          });
        }
      } else {
        o.push(`/auth?rp=%2Flipsync-studio`);
      }
    }
  });
  const Component215 = `div`;
  const Component216 = `div`;
  const Component217 = `form`;
  return <Component217 className={(0, tl.default)(`space-y-4`, `flex flex-col`, e)} onSubmit={e => {
    e.preventDefault();
    e.stopPropagation();
    t(`history`);
    x.mutate();
  }}><Component215 className={`w-full grid grid-cols-2 gap-2`}><Yc voiceId={c} kind={`voice`} thumbnail={`https://static.higgsfield.ai/public/voices/thumbnail.png`} onChangeVoiceClick={() => {
        t(`voice`);
      }} onVoiceModelFetched={b} /><Yc voiceId={l} kind={`sfx`} thumbnail={`https://static.higgsfield.ai/public/voices/thumbnail.png`} onChangeVoiceClick={() => {
        t(`sfx`);
      }} /></Component215><Ls.t placeholder={a({
      id: `xFzd6L`
    })} className={`flex-1 min-h-0 w-full`} value={u || ``} maxLength={300} onChange={e => Vs.n.setPrompt(e.target.value)} /><Component216 className={`flex gap-2`}><_Component12 size={`lg`} type={`submit`} disabled={x.isPending} className={`w-full`}><rs.t /><V id={`ziAjHi`} /></_Component12><Gs.n triggerClassName={(0, tl.default)(`size-12!`, y && y.isGptVoice && `hidden!`)}><Gs.t speed={d == null ? 0 : d} setSpeed={Vs.n.setSpeed} stability={f == null ? 0 : f} setStability={Vs.n.setStability} style={m} setStyle={Vs.n.setStyle} similarityBoost={p} setSimilarityBoost={Vs.n.setSimilarityBoost} /></Gs.n></Component216></Component217>;
}
var tl;
var nl;
var rl;
function il() {
  return (il = n(() => {
    Bs.t();
    ps.t();
    Gs.c();
    Ys();
    pr();
    rs.i();
    ei();
    Lr();
    $n();
    H();
    re();
    tl = t(B());
    ci();
    nl = W();
    ce();
    Vs.t();
    $c();
    Ls.n();
    Gs.r();
    rl = G();
  }))();
}
function _Component20({
  audioMedia: e
}) {
  (0, Jo.n)(t => (0, js.n)(``, e.id, t), e => {
    if (e && (0, hs.r)(e.status)) {
      (0, Bs.c)(e);
    }
  }, 1000, !(0, hs.r)(e.status), e.id);
  return null;
}
function ol() {
  return (ol = n(() => {
    js.r();
    Jo.t();
    Bs.o();
  }))();
}
function _Component23({
  onItemClick: e,
  close: t
}) {
  var n;
  let [r, i] = (0, cl.useState)(null);
  let {
    _: a
  } = L();
  let {
    data: o,
    isLoading: s,
    isError: c,
    fetchNextPage: l,
    hasNextPage: u = false,
    isFetchingNextPage: d
  } = (0, Bs.l)({
    size: 5
  });
  let f = (n = o == null ? undefined : o.pages.flatMap(e => e.items)) == null ? [] : n;
  let m = (0, Bs.r)();
  let h = e => {
    if (!m.isPending) {
      m.mutateAsync({
        audio_input_id: e
      });
    }
  };
  let g = async (e, t, n) => {
    e.stopPropagation();
    e.preventDefault();
    try {
      i(n);
      await (0, cs.n)(t);
    } catch (e) {
      K.warning(a({
        id: `7wbFOl`
      }));
    } finally {
      i(null);
    }
  };
  let _ = (t, n) => {
    if ((0, hs.i)(n.status)) {
      _i(e => {
        var t;
        e.uploadedSpeechSelected({
          env: di,
          duration_sec: (t = n.duration) == null ? 0 : t,
          audio_file_format: n.name.split(`.`)[1]
        });
      });
      e(t);
    }
  };
  if (s) {
    const Component218 = `div`;
    const Component219 = `div`;
    return <Component219 className={ar(`flex flex-col gap-2 relative h-full pt-16`)}>{t && <_Component12 onClick={t} size={`sm`} className={`absolute top-0 right-0`} fixed={true} variant={`ghost`}><Xo.t className={`text-text-primary!`} /></_Component12>}<Component218 className={`flex flex-col gap-2 min-h-0 overflow-y-auto hide-scrollbar h-full`}>{Array.from({
          length: 5
        }).map((e, t) => <Us.a key={`${t}q`} />)}</Component218></Component219>;
  } else if (f.length) {
    const Component227 = `div`;
    const Component228 = `div`;
    const Component229 = `div`;
    return <Z.Fragment><Component229 className={`flex flex-col h-full relative`}><_Component12 onClick={t} size={`sm`} className={`absolute top-0 right-0`} fixed={true} variant={`ghost`}><Xo.t className={`text-text-primary!`} /></_Component12><Component227 className={`flex flex-col mt-16 gap-2 min-h-0 overflow-y-auto hide-scrollbar h-full`}>{f.map(e => {
            let t = e.url;
            if (e.status === `chunk_failed` || e.status === `conv_failed` || e.status === `failed`) {
              const Component220 = `div`;
              const Component221 = `span`;
              const Component222 = `div`;
              const Component223 = `div`;
              return <Component223 className={`flex items-center rounded-xl py-3.5 px-4 gap-4 bg-red-8/15`} key={e.id}><Component220 className={`shrink-0`}><Us.s /></Component220><Component222 className={`flex flex-col justify-between`}><Component221 className={`text-body-s font-semibold`}><V id={`77tmPd`} /></Component221></Component222></Component223>;
            }
            if (!t) {
              return null;
            }
            let n = {
              id: e.id,
              meta: {
                duration: 0,
                waveform_url: ``
              },
              status: `completed`,
              result: null,
              results: null,
              board_ids: []
            };
            let i = r === e.id;
            const Component224 = `button`;
            const Component225 = `div`;
            const Component226 = `div`;
            return <Component226 className={`relative group`} key={e.id}><_Component20 audioMedia={e} /><Hs.r url={t} prompt={``} isHoverable={true} onClick={() => _(n, e)} samples={140} name={e.name} isGenerating={!(0, hs.r)(e.status)} waveformUrl={e.waveform_url} duration={e.duration} isSelected={X.t.inputAudio === e.id} /><Component225 className={`absolute hidden group-hover:flex items-center gap-2 top-3.5 right-4 transition-colors duration-200`}>{i ? <_Component3 className={`w-4 h-4 animate-spin`} /> : <Component224 type={`button`} onClick={n => g(n, t, e.id)} className={`transition-colors duration-200 hover:text-text-primary`} title={a({
                  id: `mzI_c-`
                })}><os.t className={`w-4 h-4`} /></Component224>}{m.isPending ? <_Component3 className={`w-4 h-4 animate-spin`} /> : <Ss.t onClick={() => h(e.id)} className={`w-4 h-4 cursor-pointer`} />}</Component225></Component226>;
          })}</Component227><Component228 className={`w-full flex justify-center mt-4`}><_Component12 size={`lg`} variant={`tertiary`} color={c ? `danger` : `primary`} disabled={!u || d} onClick={() => l()} className={ar(!u && !d && `opacity-0 invisible`)}>{d ? <_Component3 className={`w-4 h-4 animate-spin`} /> : <V id={`yQ2kGp`} />}</_Component12></Component228></Component229></Z.Fragment>;
  } else {
    return <Us.l />;
  }
}
var cl;
var Z;
function ll() {
  return (ll = n(() => {
    Bs.t();
    Bs.o();
    X.n();
    pr();
    Xo.n();
    os.n();
    l();
    Us.c();
    Ss.n();
    ei();
    cs.r();
    hr();
    Lr();
    H();
    cl = t(W());
    oe();
    Us.u();
    ol();
    Hs.i();
    Us.o();
    Z = G();
  }))();
}
function ul(e, t) {
  return N({
    ...t,
    initialPageParam: null,
    getNextPageParam: ({
      cursor: e
    }) => e,
    queryKey: [`voices`, e.kind, e.category],
    queryFn: ({
      pageParam: t = null
    }) => {
      let {
        size: n,
        category: r,
        kind: i
      } = e;
      return Tt(i, {
        size: n,
        cursor: t ? Number(t) : undefined
      }, r);
    },
    placeholderData: O
  });
}
function dl() {
  return (dl = n(() => {
    Rn();
    P();
    j();
  }))();
}
function _Component22({
  activeCategory: e,
  onActiveCategoryChange: t,
  className: n
}) {
  let {
    i18n: r
  } = L();
  let i = (0, ml.useRef)(null);
  let [a, o] = (0, ml.useState)(false);
  let [s, c] = (0, ml.useState)(false);
  let l = () => {
    let e = i.current;
    if (e) {
      o(e.scrollLeft > 0);
      c(e.scrollLeft + e.clientWidth < e.scrollWidth - 1);
    }
  };
  (0, ml.useEffect)(() => {
    l();
    let e = i.current;
    if (e) {
      e.addEventListener(`scroll`, l);
      window.addEventListener(`resize`, l);
      return () => {
        e.removeEventListener(`scroll`, l);
        window.removeEventListener(`resize`, l);
      };
    }
  }, []);
  let u = () => {
    var e;
    if ((e = i.current) != null) {
      e.scrollBy({
        left: -200,
        behavior: `smooth`
      });
    }
  };
  let d = () => {
    var e;
    if ((e = i.current) != null) {
      e.scrollBy({
        left: 200,
        behavior: `smooth`
      });
    }
  };
  let f = e => {
    t(e);
  };
  const Component230 = `button`;
  const Component231 = `div`;
  const Component233 = `div`;
  const Component234 = `button`;
  const Component235 = `div`;
  const Component236 = `div`;
  return <Component236 className={(0, pl.default)(`relative`, n)}>{a && <Component231 className={`absolute flex items-center left-0 top-1/2 transform -translate-y-1/2 h-full pr-4 z-10 bg-gradient-to-r from-neutral-surface-subtle via-neutral-surface-subtle to-transparent`}><Component230 onClick={u} className={(0, pl.default)(`border border-primary-5 p-2 bg-neutral-surface-subtle rounded-xl`)}><Go.t className={`h-5 w-5 text-text-secondary rotate-90`} /></Component230></Component231>}<Component233 ref={i} className={(0, pl.default)(`flex flex-nowrap gap-2 overflow-x-auto hide-scrollbar relative mx-1`)}>{gl.map(t => {
        let n = t.id === e;
        const Component232 = `div`;
        return <Component232 className={`relative p-px`} key={t.id}><_Component12 variant={`secondary`} onClick={() => f(t.id)} className={(0, pl.default)(`flex items-center capitalize justify-center cursor-pointer rounded-xl py-2.5 px-3 text-caption-l font-medium text-white border border-primary-10`, n && `bg-main-0 !text-base-inverted`)}>{r._(t.name)}</_Component12></Component232>;
      })}</Component233>{s && <Component235 className={`absolute flex items-center right-0 top-1/2 transform -translate-y-1/2 h-full pl-4 z-10 bg-gradient-to-l from-neutral-surface-subtle via-neutral-surface-subtle to-transparent`}><Component234 onClick={d} className={(0, pl.default)(`border border-primary-5 p-2 bg-neutral-surface-subtle rounded-xl`)}><Go.t className={`h-5 w-5 text-text-secondary -rotate-90`} /></Component234></Component235>}</Component236>;
}
var pl;
var ml;
var hl;
var gl;
function _l() {
  return (_l = n(() => {
    Go.n();
    Lr();
    H();
    pl = t(B());
    ml = W();
    hl = G();
    gl = [{
      id: ``,
      name: {
        id: `N40H-G`
      }
    }, {
      id: `emotions`,
      name: {
        id: `N6KQkM`
      }
    }, {
      id: `stream`,
      name: {
        id: `Cc5Y2U`
      }
    }, {
      id: `car talk`,
      name: {
        id: `zRwhUV`
      }
    }, {
      id: `podcast`,
      name: {
        id: `xE8WT9`
      }
    }, {
      id: `vlog`,
      name: {
        id: `PAdMDb`
      }
    }, {
      id: `forum`,
      name: {
        id: `Hcopjj`
      }
    }, {
      id: `coaching`,
      name: {
        id: `_gAoMI`
      }
    }, {
      id: `reporter`,
      name: {
        id: `SWNbXS`
      }
    }, {
      id: `selling`,
      name: {
        id: `l5jI21`
      }
    }, {
      id: `beauty`,
      name: {
        id: `XmVlNw`
      }
    }, {
      id: `professions`,
      name: {
        id: `-EmQkJ`
      }
    }, {
      id: `other`,
      name: {
        id: `ae9Ozt`
      }
    }];
  }))();
}
function _Component21(e) {
  let {
    title: t,
    thumbnail: n,
    isActive: r,
    onCardClick: i,
    children: a,
    sampleUrl: o,
    waveformUrl: s
  } = e;
  let {
    audioRef: c,
    isPlaying: l,
    toggle: u,
    isReady: d,
    load: f
  } = pa(o, {
    autoLoad: false
  });
  let {
    onMouseEnter: p,
    onMouseLeave: m,
    setHasLoaded: h
  } = (0, Hs.o)(f, 100);
  let g = (0, bl.useCallback)(() => {
    if (!d) {
      h();
    }
    u();
  }, [u, h, d]);
  const Component237 = `audio`;
  const Component238 = `span`;
  const Component239 = `div`;
  const Component240 = `div`;
  const Component241 = `div`;
  const Component242 = `div`;
  const Component243 = `div`;
  return <Component243 onMouseEnter={p} className={(0, yl.default)(`relative rounded-xl border border-transparent flex items-center gap-3 group  bg-btn-secondary hover:bg-primary-5 p-3 overflow-hidden`, r && `border-primary!  bg-primary-5`)} onClick={i} onMouseLeave={m}><Component240 className={`flex items-center gap-3`}><Vc className={`w-10.5! h-10.5!`} isPlaying={l} toggle={g} isReady={d} thumbnailUrl={n} /><Component237 ref={c} src={o} preload={`none`} className={`hidden`} /><Component239 className={`flex flex-col justify-between w-18`}><Component238 className={`text-body-s capitalize font-semibold truncate`}>{t}</Component238>{a}</Component239></Component240><Component242 className={`-my-4 flex items-center gap-2`}><vs.t audioRef={c} src={``} waveformUrl={s} />{r && <Component241 className={`w-6 h-6 p-1 rounded-full bg-main-0 flex items-center justify-center`}><Zo.t className={` w-4 h-4 text-base-inverted`} /></Component241>}</Component242></Component243>;
}
var yl;
var bl;
var xl;
function Sl() {
  return (Sl = n(() => {
    Gc();
    ha();
    Hs.a();
    Zo.n();
    vs.n();
    yl = t(B());
    bl = W();
    xl = G();
  }))();
}
function Cl({
  selectedVoiceId: e,
  initialItems: t,
  onItemSelect: n,
  fetchNextPage: r,
  hasNextPage: i,
  isFetchingNextPage: a
}) {
  const Component246 = `div`;
  const Component247 = `ul`;
  return <Component247 className={`grid grid-cols-2 gap-2 auto-rows-[68px] overflow-y-auto min-h-auto h-full hide-scrollbar`}>{t == null ? undefined : t.map(t => {
      var r;
      const Component244 = `span`;
      const Component245 = `span`;
      return <_Component21 waveformUrl={t.waveform_url} isActive={t.id === e} title={t.name} thumbnail={t.thumbnail_url} sampleUrl={t.output.source} onCardClick={() => n(t)} key={t.id}><Tl.Fragment>{(r = t.tags) == null ? undefined : r.map(e => <Component244 className={`text-caption-m capitalize text-text-secondary`} key={e}>{e}</Component244>)}{t.description && <Component245 className={`text-caption-m capitalize text-text-secondary truncate`}>{t.description}</Component245>}</Tl.Fragment></_Component21>;
    })}<Component246 className={`w-full col-span-2 flex justify-center mt-4`}><_Component12 size={`lg`} variant={`tertiary`} color={i ? `primary` : `neutral`} disabled={!i || a} onClick={() => r()} className={(0, wl.default)(!i && !a && `opacity-0 invisible`)}>{a ? <_Component3 className={`w-4 h-4 animate-spin`} /> : <V id={`yQ2kGp`} />}</_Component12></Component246></Component247>;
}
var wl;
var Tl;
function El() {
  return (El = n(() => {
    Sl();
    l();
    Lr();
    H();
    wl = t(B());
    Tl = G();
  }))();
}
function Dl(e) {
  let {
    voiceType: t,
    title: n,
    selectedVoiceId: r,
    onItemSelect: i,
    onBackClick: a
  } = e;
  let [o, s] = (0, Ol.useState)(``);
  let {
    data: c = [],
    isLoading: l,
    isError: u,
    fetchNextPage: d,
    hasNextPage: f,
    isFetchingNextPage: p
  } = ul({
    size: 14,
    category: o,
    kind: t
  }, {
    select: ({
      pages: e
    }) => e.flatMap(e => e.items)
  });
  const Component248 = `h2`;
  const Component249 = `div`;
  const Component250 = `ul`;
  const Component251 = `div`;
  const Component252 = `div`;
  const Component253 = `div`;
  return <Component253 className={`flex flex-col rounded-2xl lg:bg-neutral-surface-subtle px-6 py-4 h-full`}><Component249 className={`flex items-center gap-3 mb-4`}><Go.t onClick={a} className={`cursor-pointer text-text-primary! rotate-90`} /><Component248 className={`text-body-m lg:text-h6 font-medium font-grotesk`}>{n}</Component248></Component249>{t !== `sfx` && <_Component22 className={`mb-4`} activeCategory={o || ``} onActiveCategoryChange={s} />}{l ? <Component250 className={`grid grid-cols-2 gap-2 auto-rows-[68px] overflow-y-auto min-h-auto h-full hide-scrollbar`}>{Array.from({
        length: 20
      }).map((e, t) => <_Component17 className={`rounded-xl!`} width={`100%`} height={`100%`} key={t} />)}</Component250> : u ? <Component251 className={`text-center text-danger`}><V id={`2qFr9-`} /></Component251> : c.length > 0 ? <Cl selectedVoiceId={r} initialItems={c} onItemSelect={e => {
      _i(n => {
        n.speechVoiceSelected({
          env: di,
          id: e.id,
          name: e.name,
          tags: e.tags,
          generated_by: e.isGptVoice ? `gpt` : `11labs`,
          type: t
        });
      });
      i(e);
    }} fetchNextPage={d} hasNextPage={f} isFetchingNextPage={p} /> : <Component252 className={`text-center text-text-secondary`}><V id={`fhLGDt`} /></Component252>}</Component253>;
}
var Ol;
var kl;
function Al() {
  return (Al = n(() => {
    dl();
    _l();
    El();
    pr();
    Go.n();
    ei();
    d();
    H();
    Ol = W();
    kl = G();
  }))();
}
function _Component26({
  className: e,
  mode: t,
  onResetMode: n,
  onSpeechSelect: r,
  close: i
}) {
  let {
    _: a
  } = L();
  let {
    voiceId: o,
    sfxVoiceId: s
  } = le(Vs.r, {
    sync: true
  });
  let c = e => {
    Y.t.setAudioId(e.id);
    r(e);
  };
  const Component254 = `div`;
  return <Component254 className={(0, Ml.default)(e)}>{t === `voice` && <Dl title={a({
      id: `7sKzS5`
    })} voiceType={`voice`} selectedVoiceId={o || ``} onItemSelect={e => {
      (0, Gs.o)(e);
      Vs.n.setVoice(e.id);
    }} onBackClick={n} />}{t === `sfx` && <Dl title={a({
      id: `QYhgXY`
    })} voiceType={`sfx`} selectedVoiceId={s || ``} onItemSelect={e => {
      (0, Gs.o)(e);
      Vs.n.setSfxVoice(e.id);
    }} onBackClick={n} />}{t === `history` && <Us.r close={i} onItemClick={c} />}{t === `library` && <_Component23 close={i} onItemClick={c} />}</Component254>;
}
var Ml;
var Nl;
function Pl() {
  return (Pl = n(() => {
    Y.n();
    Vs.t();
    Us.i();
    ll();
    Al();
    H();
    Ml = t(B());
    ce();
    Nl = G();
  }))();
}
function Fl({
  isOpen: e,
  onOpenChange: t,
  maxAudioDurationSec: n,
  maxFileSizeMB: r,
  onSelect: i
}) {
  let {
    i18n: a
  } = L();
  let [o, s] = (0, Rl.useState)(`history`);
  let [c, l] = (0, Rl.useState)(`generate`);
  let u = e => {
    (0, Bs.a)(e);
  };
  let d = e => {
    if (e === `upload`) {
      s(`library`);
    }
    if (e === `generate`) {
      s(`history`);
    }
    l(e);
  };
  if (e) {
    const Component255 = `div`;
    const Component256 = `div`;
    const Component257 = `div`;
    return <Il isOpen={e} onOpenChange={t} maxFileSizeMB={r}><Component257 className={`size-full grid grid-cols-2 gap-4 min-h-0 min-w-0 md:grid-cols-5 md:gap-6`}><Component256 className={`h-full min-h-0 min-w-0 grid grid-rows-[auto_minmax(0,1fr)] md:col-span-2`}><Component255 className={`w-full flex gap-6 mb-4`}>{Bl.map(e => <Vl active={c === e.key} title={a._(e.title)} onClick={() => d(e.key)} key={e.key} />)}</Component255>{c === `generate` ? <_Component24 onChangeVoiceClick={s} /> : <_Component25 audio={null} setAudio={u} maxDurationSec={n} maxFileSizeMB={r} />}</Component256><_Component26 close={() => t(false)} mode={o} className={`h-full min-h-0 min-w-0 md:col-span-3`} onResetMode={() => s(`history`)} onSpeechSelect={e => {
          t(false);
          if (i != null) {
            i(e);
          }
        }} /></Component257></Il>;
  } else {
    return null;
  }
}
function Il({
  children: e,
  isOpen: t,
  onOpenChange: n
}) {
  let {
    _: r
  } = L();
  return <as.t open={t} onOpenChange={n} title={r({
    id: `8BnJo9`
  })} className={ar(`!cursor-default grid-cols-1 min-w-0 z-201`, `max-md:left-0! max-md:right-0! max-md:mx-0! max-md:top-auto! max-md:bottom-0! max-md:translate-none!`, `md:top-1/2 md:bottom-auto md:-translate-y-1/2`, `h-10/12 w-full md:w-10/12`, `border border-white-14 bg-neutral-surface p-4 md:px-6 md:py-3 rounded-3xl`)}>{e}</as.t>;
}
function Ll({
  renderProp: e,
  onUnauthorizedClick: t,
  maxAudioDurationSec: n,
  maxFileSizeMB: r,
  onSelect: i
}) {
  let [a, o] = (0, Rl.useState)(false);
  return <zl.Fragment><Fl isOpen={a} onOpenChange={o} maxAudioDurationSec={n} maxFileSizeMB={r} onSelect={i} />{e({
      openModal: () => {
        if (t == null || !t()) {
          o(true);
        }
      }
    })}</zl.Fragment>;
}
var Rl;
var zl;
var Bl;
var Vl;
function Hl() {
  return (Hl = n(() => {
    Bs.o();
    Bc();
    il();
    hr();
    as.n();
    H();
    Rl = t(W());
    Pl();
    zl = G();
    Bl = [{
      key: `generate`,
      title: {
        id: `ziAjHi`
      }
    }, {
      key: `upload`,
      title: {
        id: `ONWvwQ`
      }
    }];
    const Component258 = `button`;
    Vl = Rl.memo(({
      active: e,
      title: t,
      onClick: n
    }) => <Component258 type={`button`} onClick={n} className={ar(`text-body-s pb-3.5 pt-2.5 cursor-pointer`, e ? `text-white border-b-2 border-white` : `text-text-secondary`)}>{t}</Component258>);
  }))();
}
function Ul(e) {
  let {
    audio: t,
    onReset: n,
    maxAudioDurationSec: r,
    maxFileSizeMB: i
  } = e;
  let a = Jr();
  let {
    user: o
  } = E();
  let s = t === undefined || t == null || !t.url;
  const Component259 = `div`;
  const Component260 = `button`;
  const Component261 = `div`;
  return <Ll onUnauthorizedClick={() => !o && (a.push(`/auth?rp=%2Flipsync-studio`), true)} renderProp={({
    openModal: e
  }) => s ? <_c onClick={e} /> : <Component261 className={`relative group`} onClick={e}><Component259 className={`max-w-72 w-full`}><Hs.r name={t == null ? undefined : t.name} waveFormClassName={`h-15.5 -my-5`} url={t.url} prompt={t == null ? undefined : t.prompt} samples={70} maxCharacters={30} /></Component259><Component260 type={`button`} onClick={e => {
      e.stopPropagation();
      Y.t.setAudioId(``);
      n();
    }} className={`duration-200 opacity-0 group-hover:opacity-100 z-20 absolute flex items-center justify-center p-1 bg-btn-secondary rounded-lg right-0 top-0 -mr-3 -mt-3`}><Xo.t className={`w-3.5 h-3.5`} /></Component260></Component261>} maxAudioDurationSec={r} maxFileSizeMB={i} />;
}
var Wl;
function Gl() {
  return (Gl = n(() => {
    xc();
    Hs.i();
    Xo.n();
    Hl();
    $n();
    ci();
    Y.n();
    Wl = G();
  }))();
}
function Kl({
  maxAudioDurationSec: e,
  maxFileSizeMb: t
}) {
  let n = z();
  let {
    inputAudio: r
  } = le(X.t, {
    sync: true
  });
  let i = le(Y.r, {
    sync: true
  }).inputAudioMedia;
  let a = e => {
    Y.r.inputAudioMedia = e;
  };
  (0, ql.useEffect)(() => {
    if (r) {
      if (!r || (i == null ? undefined : i.id) !== r) {
        n.getToken().then(e => {
          (0, js.n)(e, r).then(e => {
            a(e);
          });
        });
      }
    } else {
      a(null);
    }
  }, [i == null ? undefined : i.id, n, r]);
  const Component262 = `fieldset`;
  return <Component262><Ul audio={i} onReset={() => {
      Y.t.resetAudioId();
    }} maxFileSizeMB={t} maxAudioDurationSec={e} /></Component262>;
}
var ql;
var Jl;
function Yl() {
  return (Yl = n(() => {
    js.r();
    Y.i();
    $n();
    ql = t(W());
    ce();
    Y.n();
    X.n();
    Gl();
    Jl = G();
  }))();
}
function Xl() {
  let {
    _: e
  } = L();
  let t = le(X.t, {
    sync: true
  });
  const Component263 = `fieldset`;
  return <Component263><Ds.t id={`audio-prompt`} label={e({
      id: `6DEpXQ`
    })} value={t.audioPrompt || ``} placeholder={e({
      id: `ynG_oq`
    })} style={{
      minHeight: 56,
      maxHeight: 100
    }} onChange={e => {
      X.t.audioPrompt = e.target.value;
    }} /></Component263>;
}
var Zl;
function Ql() {
  return (Ql = n(() => {
    Ds.n();
    H();
    W();
    ce();
    X.n();
    Zl = G();
  }))();
}
function $l() {
  let {
    _: e
  } = L();
  let t = le(X.t, {
    sync: true
  });
  const Component264 = `div`;
  const Component265 = `fieldset`;
  return <Component265><Ds.t id={`prompt`} value={t.prompt || ``} placeholder={(0, J.c)(t.model) ? e({
      id: `mG_yRW`
    }) : e({
      id: `6iuYx4`
    })} style={{
      minHeight: 60,
      maxHeight: 120
    }} className={(0, eu.default)(false)} onChange={e => Y.t.setPrompt(e.target.value)} />{t.model === `speak-wan-2.5` && !zr && <Component264 className={` -mt-1.5 bg-neutral-surface-subtle p-3 pt-2 rounded-t-none rounded-b-lg`}><Os.t enhanceEnabled={t.enhance} onEnableToggle={e => {
        Y.t.setEnhance(e);
      }} /></Component264>}</Component265>;
}
var eu;
var tu;
function nu() {
  return (nu = n(() => {
    Os.n();
    Ds.n();
    pr();
    H();
    eu = t(B());
    W();
    ce();
    Y.n();
    X.n();
    tu = G();
  }))();
}
function _Component33() {
  let e = le(Wo, {
    sync: true
  });
  if (zr) {
    return null;
  } else {
    const Component266 = `span`;
    const Component267 = `label`;
    const Component268 = `fieldset`;
    const Component269 = `span`;
    const Component270 = `option`;
    const Component271 = `option`;
    const Component272 = `select`;
    const Component273 = `label`;
    const Component274 = `fieldset`;
    const Component275 = `span`;
    const Component276 = `label`;
    const Component277 = `fieldset`;
    const Component278 = `span`;
    const Component279 = `label`;
    const Component280 = `fieldset`;
    const Component281 = `div`;
    return <Ho popoverClassName={`w-60!`}><$o.t className={`!pr-0`} labelText={`Seed`} id={`seed`} type={`number`} value={e.seed} onChange={e => Wo.seed = Number(e.target.value)} seedConfig={e.seedConfig} onSeedReset={() => {
        Wo.seed = Ar();
        Wo.seedConfig = `auto`;
      }} onSeedSubmit={t => {
        Wo.seed = e.seed;
        Wo.seedConfig = {
          fixedValue: t
        };
      }} /><Component281 className={`space-y-4`}><ts.t label={`Motion Frame`}><ns.t step={1} minValue={9} maxValue={25} value={e.motion_frame} onChange={e => {
            Wo.motion_frame = Array.isArray(e) ? e[0] : e;
          }} /></ts.t><ts.t label={`Sample Steps`}><ns.t step={1} minValue={2} maxValue={50} value={e.sample_steps} onChange={e => {
            Wo.sample_steps = Array.isArray(e) ? e[0] : e;
          }} /></ts.t><ts.t label={`Sample Shift`}><ns.t step={1} minValue={2} maxValue={15} value={e.sample_shift} onChange={e => {
            Wo.sample_shift = Array.isArray(e) ? e[0] : e;
          }} /></ts.t><ts.t label={`Text Guide Scale`}><ns.t step={0.1} minValue={1} maxValue={10} value={e.sample_text_guide_scale} onChange={e => {
            Wo.sample_text_guide_scale = Array.isArray(e) ? e[0] : e;
          }} /></ts.t><ts.t label={`Audio Guide Scale`}><ns.t step={0.1} minValue={1} maxValue={10} value={e.sample_audio_guide_scale} onChange={e => {
            Wo.sample_audio_guide_scale = Array.isArray(e) ? e[0] : e;
          }} /></ts.t><ts.t label={`Color Correction`}><ns.t step={0.1} minValue={0} maxValue={1} value={e.color_correction_strength} onChange={e => {
            Wo.color_correction_strength = Array.isArray(e) ? e[0] : e;
          }} /></ts.t><ts.t label={`teacache_thresh`}><ns.t step={0.005} minValue={0} maxValue={0.3} value={e.teacache_thresh} onChange={e => {
            Wo.teacache_thresh = Array.isArray(e) ? e[0] : e;
          }} /></ts.t><Component268><Component267 className={`flex items-center gap-1`}><Component266 className={`min-w-18 text-caption-l text-text-secondary select-none`}>{`teacache`}</Component266><Ko.t checked={e.use_teacache} onChange={e => {
              Wo.use_teacache = e;
            }} /></Component267></Component268><Component274><Component273 className={`flex items-center w-full gap-1`}><Component269 className={`min-w-18 text-caption-l text-text-secondary select-none`}>{`Lora`}</Component269><Component272 className={`w-full h-8 px-2 text-sm bg-transparent border rounded-md border-border-default focus:ring-accent-primary focus:border-accent-primary`} value={e.lora} onChange={e => {
              Wo.lora = e.target.value;
            }}><Component270 value={`fusex`}>{`fusex`}</Component270><Component271 value={`lightx`}>{`lightx`}</Component271></Component272></Component273></Component274><ts.t label={`Lora Scale`}><ns.t step={0.1} minValue={0} maxValue={2} value={e.lora_scale} onChange={e => {
            Wo.lora_scale = Array.isArray(e) ? e[0] : e;
          }} /></ts.t><ts.t label={`Lora Rank`}><Ts.t label={`Parameters`} className={`w-37.5!`} values={[{
            id: `32`,
            content: `32`
          }, {
            id: `128`,
            content: `128`
          }]} defaultValue={String(e.lora_rank)} onChange={e => Wo.lora_rank = Number(e)} /></ts.t><Component277><Component276 className={`flex items-center gap-1`}><Component275 className={`min-w-18 text-caption-l text-text-secondary select-none`}>{`Scene Seg`}</Component275><Ko.t checked={e.scene_seg} onChange={e => {
              Wo.scene_seg = e;
            }} /></Component276></Component277><Component280><Component279 className={`flex items-center gap-1`}><Component278 className={`min-w-18 text-caption-l text-text-secondary select-none`}>{`Use APG`}</Component278><Ko.t checked={e.use_apg} onChange={e => {
              Wo.use_apg = e;
            }} /></Component279></Component280>{e.use_apg && <Q.Fragment><ts.t label={`APG Momentum`}><ns.t step={0.05} minValue={-1} maxValue={1} value={e.apg_momentum} onChange={e => {
              Wo.apg_momentum = Array.isArray(e) ? e[0] : e;
            }} /></ts.t><ts.t label={`APG Norm Thresh`}><ns.t step={0.5} minValue={10} maxValue={100} value={e.apg_norm_threshold} onChange={e => {
              Wo.apg_norm_threshold = Array.isArray(e) ? e[0] : e;
            }} /></ts.t></Q.Fragment>}</Component281></Ho>;
  }
}
var Q;
function iu() {
  return (iu = n(() => {
    io();
    Ts.n();
    ts.n();
    pr();
    ns.n();
    Ko.n();
    $o.n();
    W();
    ce();
    vo();
    Q = G();
  }))();
}
function _Component34() {
  let e = le(fo, {
    sync: true
  });
  if (zr) {
    return null;
  } else {
    const Component282 = `div`;
    return <Ho popoverClassName={`w-60!`}><Component282 className={`space-y-4`}><ts.t label={`Sound Volume`}><ns.t step={0.1} minValue={0} maxValue={2} value={e.sound_volume} onChange={e => {
            fo.sound_volume = Array.isArray(e) ? e[0] : e;
          }} /></ts.t><ts.t label={`Audio Volume`}><ns.t step={0.1} minValue={0} maxValue={2} value={e.audio_volume} onChange={e => {
            fo.audio_volume = Array.isArray(e) ? e[0] : e;
          }} /></ts.t></Component282></Ho>;
  }
}
var ou;
function su() {
  return (su = n(() => {
    co();
    ts.n();
    pr();
    ns.n();
    W();
    ce();
    vo();
    ou = G();
  }))();
}
function _Component36({
  className: e,
  label: t
}) {
  let n = le(uc, {
    sync: true
  });
  return <zs.a className={e} label={t} quality={n.quality} aspectRatio={n.aspect_ratio} onChange={e => {
    uc.quality = e.quality;
    uc.aspect_ratio = e.aspectRatio;
  }} />;
}
var lu;
function uu() {
  return (uu = n(() => {
    dc();
    zs.o();
    W();
    ce();
    lu = G();
  }))();
}
function du({
  id: e,
  enabled: t = true,
  model: n
}) {
  return A({
    enabled: t && !!e,
    queryKey: [`avatar-preset`, e],
    queryFn: async () => {
      var t;
      var r;
      let i;
      i = (0, J.a)(n) ? await (0, Ks.i)(e) : (0, J.o)(n) ? {
        ...Ln[0]
      } : (0, J.h)(n) ? await Ye(e) : (0, J.l)(n) ? {
        ...kt[0]
      } : (0, J.m)(n) ? await De(e) : (0, J.u)(n) ? await (0, Ks.s)(e) : (0, J.f)(n) ? {
        ...$t[0]
      } : (0, J.s)(n) ? {
        ...kn[0]
      } : await (0, Ks.t)(e);
      if (!i) {
        throw Error(`Motion not found`);
      }
      let a = i == null || (t = i.settings) == null ? undefined : t.quality;
      if (a && a !== X.t.quality) {
        Y.t.setQuality(a);
      }
      let o = i == null || (r = i.settings) == null ? undefined : r.chunks_count;
      if (o) {
        Y.t.setPresetChunksCount(o);
      }
      return i;
    }
  });
}
function fu() {
  return (fu = n(() => {
    It();
    Pt();
    Sn();
    Tn();
    Ks.l();
    Me();
    Ve();
    Ks.o();
    Ks.r();
    k();
    Y.n();
    X.n();
  }))();
}
var pu;
var mu;
var hu;
var _Component30;
function _u() {
  return (_u = n(() => {
    _();
    je();
    Y.n();
    Cs.n();
    ks.n();
    As.n();
    H();
    pu = t(B());
    mu = t(W());
    fu();
    hu = G();
    _Component30 = (0, mu.memo)(({
      motionId: e,
      onClick: t,
      className: n,
      model: r
    }) => {
      let {
        data: i
      } = du({
        enabled: true,
        id: e,
        model: r
      });
      let {
        name: o,
        description: s,
        mediaUrl: c
      } = (0, mu.useMemo)(() => {
        let e = i == null ? undefined : i.preview.source;
        let t = i == null ? undefined : i.name;
        if ((0, J.o)(r)) {
          return {
            name: t,
            description: `Hummingbird`,
            mediaUrl: e
          };
        } else if ((0, J.h)(r)) {
          return {
            name: t,
            description: `Wan 2.5`,
            mediaUrl: e
          };
        } else if ((0, J.n)(r)) {
          return {
            name: t,
            description: `Infinite Talk`,
            mediaUrl: e
          };
        } else if ((0, J.l)(r)) {
          return {
            name: t,
            description: `Kling LipSync`,
            mediaUrl: e
          };
        } else if ((0, J.m)(r)) {
          return {
            name: t,
            description: `Google VEO 3`,
            mediaUrl: e
          };
        } else if ((0, J.u)(r)) {
          return {
            name: t,
            description: `Kling Avatars 2.0`,
            mediaUrl: e
          };
        } else if ((0, J.f)(r)) {
          return {
            name: t,
            description: `Sync Lipsync 3`,
            mediaUrl: e
          };
        } else {
          return {
            mediaUrl: e,
            name: t,
            description: `Higgsfield DoP`
          };
        }
      }, [i, r]);
      (0, mu.useEffect)(() => {
        if (o) {
          Y.t.setAvatarPresetName(o);
        }
      }, [o]);
      const Component283 = `div`;
      return <_Component28 aspectRatio={288 / 130} className={(0, pu.default)(`relative group select-none overflow-hidden`, `rounded-md`, n)} onClick={t} tabIndex={-1} role={`button`}>{c && <_Component27 fadeOut={true} src={c == null ? undefined : c.replace(`.webp`, `.mp4`)} className={`w-full h-full rounded-md object-contain`} />}<As.t isTesting={false} name={o} description={s} /><Component283 className={`z-2 absolute top-1.5 right-1.5 flex gap-1`}><ks.t onClick={e => {
            e.stopPropagation();
            e.preventDefault();
            if (t != null) {
              t();
            }
          }}><Cs.t className={`size-4`} /><V id={`o-XJ9D`} /></ks.t></Component283></_Component28>;
    });
  }))();
}
function vu(e = {}) {
  return {
    duration: e.duration || 5,
    audioText: e.audioText || ``
  };
}
var yu;
var bu;
function xu() {
  return (xu = n(() => {
    Lt();
    yu = me(Ze({
      formId: `hf:create:speak:kling-2-6`,
      createFormFn: vu
    }));
    bu = yu.store;
  }))();
}
var Su;
var Cu;
function wu() {
  return (wu = n(() => {
    es.n();
    H();
    Su = G();
    Cu = e => {
      let {
        duration: t,
        setDuration: n
      } = e;
      let {
        _: r
      } = L();
      const Component284 = `fieldset`;
      return <Component284 className={`md:-mt-1.5 flex flec-row flex-wrap gap-2`}><es.t placement={`top`} aria-label={r({
          id: `lkz6PL`
        })} label={r({
          id: `lkz6PL`
        })} items={[{
          id: `5`,
          name: `5s`
        }, {
          id: `10`,
          name: `10s`
        }]} selectedKey={String(t)} onSelectionChange={e => {
          let t = Number(e);
          n(t);
        }} /></Component284>;
    };
  }))();
}
function Tu(e = {}) {
  var t;
  return {
    duration: e.duration || 5,
    resolution: e.resolution || `720p`,
    audioInputMode: e.audioInputMode || `text_to_audio`,
    textToAudio: e.textToAudio || ``,
    isAlibaba: (t = e.isAlibaba) != null && t
  };
}
function Eu() {
  let e = ie(Ou);
  return {
    duration: e.duration,
    resolution: e.resolution
  };
}
var Du;
var Ou;
function ku() {
  return (ku = n(() => {
    Lt();
    se();
    Du = me(Ze({
      formId: `hf:create:speak:wan-2.5`,
      createFormFn: Tu
    }));
    Ou = Du.store;
  }))();
}
function Au(e) {
  return !!e && !!e.first_motion_id && !!e.second_motion_id;
}
function ju(e) {
  return (e == null ? undefined : e.first_motion_id) || (e == null ? undefined : e.second_motion_id);
}
function Mu() {
  var e;
  var t;
  var n;
  var r;
  let {
    _: i
  } = L();
  let {
    user: a
  } = E();
  let o = Jr();
  let s = Xr();
  let c = ri();
  let l = le(X.t, {
    sync: true
  });
  let u = le(uc, {
    sync: true
  });
  let d = le(Wo, {
    sync: true
  });
  let f = le(fo, {
    sync: true
  });
  let p = le(Qs, {
    sync: true
  });
  let m = le(Ou, {
    sync: true
  });
  let h = le(bu, {
    sync: true
  });
  let [g, _] = (0, Pu.useState)(false);
  let [v, y] = (0, Pu.useState)(false);
  let [b, x] = (0, Pu.useState)(false);
  let [S, C] = (0, Pu.useState)(false);
  let {
    hasUnlim: w
  } = (0, fs.i)(l.model, l.quality === `mid` ? `low` : l.quality);
  let {
    hasUnlim: D
  } = ro(l.model, l.quality === `low` ? `mid` : l.quality);
  let {
    motionId: O,
    skeletonId: k,
    mixMotion: A,
    prompt: j,
    inputAudio: M,
    seed: N,
    seedAuto: P,
    steps: F,
    frames: I,
    guideScale: R,
    sampleShift: ee,
    audioScale: te,
    audioGuideScale: B,
    colorAligning: H,
    colorMatchingStrength: ne,
    preset_chunks_count: U,
    mode: re,
    avatarPresetName: ie
  } = l;
  let W = l.tCache || 0;
  let G = O || `d2389a9a-91c2-4276-bc9c-c9e35e8fb85a`;
  let ae = l.quality || `high`;
  let [oe, se] = (0, Pu.useState)(null);
  let [ce] = (0, Pu.useState)(null);
  let ue = le(Y.r, {
    sync: true
  });
  let de = ue.inputImageMedia;
  let q = ue.inputAudioMedia;
  let fe = (0, ps.a)(`avatarGen`);
  let me = (0, Ms.o)();
  let he = (0, Ms.i)();
  let ge = ac();
  let _e = (0, Ms.g)();
  let ye = (0, Ps.i)();
  let be = (0, Ps.n)();
  let Se = (0, Ms.c)();
  let Ce = (0, Ms.f)();
  let we = (0, Ms.u)();
  let Te = (0, Ms.m)();
  let Ee = nc();
  let De = (0, Ms.n)();
  let {
    showMotionSelect: Oe,
    previewAvatarPresetId: Ae
  } = (0, Pu.useMemo)(() => {
    let e = xo.previewAvatarPresetId;
    if (Fu) {
      return {
        showMotionSelect: false,
        showPreview: true,
        previewAvatarPresetId: k == null ? e : k
      };
    } else {
      return {
        showMotionSelect: re === `lipsync`,
        showPreview: re === `avatar`,
        previewAvatarPresetId: k == null ? e : k
      };
    }
  }, [re, k]);
  let je = (0, J.m)(X.t.model);
  let Me = (0, J.f)(X.t.model);
  let Ne = (0, J.u)(X.t.model);
  let Pe = (0, J.c)(X.t.model);
  let Fe = (0, J.l)(X.t.model);
  let Ie = (0, J.n)(X.t.model);
  let Le = (0, J.o)(X.t.model);
  let Re = (0, J.h)(X.t.model);
  let {
    groupSelectItems: ze,
    hasModelFreeGeneration: Be
  } = ho();
  let Ve = je ? `prompt` : `audio-track`;
  let He = bo(l.model);
  let We = T({
    mutationFn: async () => {
      var e;
      if (!a) {
        o.push(`/auth?rp=%2Flipsync-studio`);
        return;
      }
      let t = !re || re === `avatar` || di === `production`;
      if (Le) {
        if (!M || !q) {
          let e = Error(i({
            id: `brrD0W`
          }));
          K.warning(e.message);
          throw e;
        }
        if (!ue.input_video) {
          let e = Error(i({
            id: `jg6KqI`
          }));
          K.warning(e.message);
          throw e;
        }
        await Ee.mutateAsync({
          params: {
            input_audio: {
              id: (q == null ? undefined : q.id) || ``,
              type: (q == null ? undefined : q.type) || `audio_input`,
              url: (q == null ? undefined : q.url) || ``
            },
            input_video: ue.input_video,
            width: 1980,
            height: 1080
          },
          withAuthGuard: true,
          withGuards: true,
          withFeedOptimistic: {
            feed: `avatar-feed`
          }
        });
      }
      if (Fe) {
        if (!M || !q) {
          let e = Error(i({
            id: `brrD0W`
          }));
          K.warning(e.message);
          throw e;
        }
        if (!ue.input_video) {
          let e = Error(i({
            id: `jg6KqI`
          }));
          K.warning(e.message);
          throw e;
        }
        let e = go(f);
        await we.mutateAsync({
          params: {
            input_audio: {
              id: (q == null ? undefined : q.id) || ``,
              type: (q == null ? undefined : q.type) || `audio_input`,
              url: (q == null ? undefined : q.url) || ``
            },
            input_video: ue.input_video,
            ...e,
            width: 1980,
            height: 1080,
            use_unlim: b
          },
          withAuthGuard: true,
          withGuards: true,
          withFeedOptimistic: {
            feed: `avatar-feed`
          }
        });
        return;
      }
      if (Ie) {
        if (!M || !q) {
          let e = Error(i({
            id: `brrD0W`
          }));
          K.warning(e.message);
          throw e;
        }
        if (!ue.input_video && !de) {
          let e = Error(i({
            id: `l6YymU`
          }));
          K.warning(e.message);
          throw e;
        }
        let e = _o(d);
        await Te.mutateAsync({
          params: {
            quality: l.quality === `mid` ? `low` : l.quality,
            input_audio: {
              id: (q == null ? undefined : q.id) || ``,
              type: (q == null ? undefined : q.type) || `audio_input`,
              url: (q == null ? undefined : q.url) || ``
            },
            input_video: ue.input_video,
            input_image: de ? qs(de) : null,
            prompt: j || ``,
            use_unlim: g,
            ...e
          },
          withAuthGuard: true,
          withGuards: true,
          withFeedOptimistic: {
            feed: `avatar-feed`
          }
        });
        return;
      }
      if ((0, J.f)(l.model)) {
        if (!M || !q || !q.id) {
          let e = Error(i({
            id: `brrD0W`
          }));
          K.warning(e.message);
          throw e;
        }
        if (!ue.input_video) {
          let e = Error(i({
            id: `jg6KqI`
          }));
          K.warning(e.message);
          throw e;
        }
        await me.mutateAsync({
          withAuthGuard: true,
          withGuards: true,
          withFeedOptimistic: {
            feed: `avatar-feed`
          },
          params: {
            input_audio: {
              id: (q == null ? undefined : q.id) || ``,
              type: (q == null ? undefined : q.type) || `audio_input`,
              url: (q == null ? undefined : q.url) || ``
            },
            input_video: ue.input_video,
            sync_mode: p.sync_mode,
            active_speaker_detection: p.active_speaker_detection,
            temperature: p.temperature,
            occlusion_detection_enabled: p.occlusion_detection_enabled
          }
        });
        return;
      }
      if (t && (0, J.h)(l.model)) {
        let e = Eu();
        if (!de) {
          let e = Error(i({
            id: `RPsjfe`
          }));
          K.warning(e.message);
          throw e;
        }
        let t = null;
        let r = j;
        if (q) {
          var n;
          t = {
            id: q.id,
            type: q.type,
            url: (n = q.url) == null ? `` : n
          };
        } else if (m.audioInputMode === `text_to_audio`) {
          r = `Speech:${m.textToAudio};User input:${j}`;
        }
        await De.mutateAsync({
          withAuthGuard: true,
          withGuards: true,
          withFeedOptimistic: {
            feed: `avatar-feed`
          },
          params: {
            motion_id: Ae || ke.general,
            input_audio: t,
            input_image: qs(de),
            width: 1920,
            height: 1080,
            ...e,
            prompt: r || ``,
            enhance_prompt: l.enhance,
            audio_prompt: X.t.audioPrompt || ``,
            seed: Ar(),
            mode: l.model === `speak-wan-2.5-fast` ? `fast` : `regular`
          },
          use_alibaba: m.isAlibaba,
          use_unlimited: S
        });
        return;
      }
      if (t && (0, J.m)(l.model)) {
        let e = (0, J.g)(l.model);
        if (!e) {
          K.warning(i({
            id: `YbqoHU`
          }));
          return;
        }
        if (!de) {
          let e = Error(i({
            id: `RPsjfe`
          }));
          K.warning(e.message);
          throw e;
        }
        await he.mutateAsync({
          withAuthGuard: true,
          withGuards: true,
          withFeedOptimistic: {
            feed: `avatar-feed`
          },
          params: {
            quality: u.quality,
            model: e,
            prompt: j || ``,
            enhance_prompt: true,
            audio_prompt: X.t.audioPrompt || ``,
            motion_id: Ae,
            input_image: qs(de),
            seed: Ar(),
            aspect_ratio: u.aspect_ratio,
            width: 1920,
            height: 1080
          }
        });
        return;
      }
      if (t && (0, J.p)(l.model)) {
        if (!de) {
          let e = Error(i({
            id: `RPsjfe`
          }));
          K.warning(e.message);
          throw e;
        }
        await ge.mutateAsync({
          withAuthGuard: true,
          withGuards: true,
          withFeedOptimistic: {
            feed: `avatar-feed`
          },
          params: {
            quality: u.quality,
            model: `veo-3-1-preview`,
            prompt: j || ``,
            enhance_prompt: true,
            audio_prompt: X.t.audioPrompt || ``,
            motion_id: Ae,
            input_image: qs(de),
            seed: Ar(),
            scene_cut: false,
            aspect_ratio: u.aspect_ratio,
            width: 1920,
            height: 1080,
            duration: 8
          }
        });
        return;
      }
      if (t && (0, J.r)(l.model)) {
        var r;
        if (!M) {
          let e = Error(i({
            id: `brrD0W`
          }));
          K.warning(e.message);
          throw e;
        }
        if (!de) {
          let e = Error(i({
            id: `RPsjfe`
          }));
          K.warning(e.message);
          throw e;
        }
        if (!q) {
          let e = Error(i({
            id: `brrD0W`
          }));
          K.warning(e.message);
          throw e;
        }
        if (!Ae) {
          let e = Error(i({
            id: `6biJ9r`
          }));
          K.warning(e.message);
          throw e;
        }
        if (!(await fe.tryPass())) {
          return;
        }
        let {
          width: e,
          height: t
        } = await ra(de.source);
        _i(n => {
          n.avatarFormSubmitted({
            env: di,
            quality: (0, ms.t)(ae),
            avatar_preset_id: Ae,
            avatar_preset_name: ie == null ? `` : ie,
            width: e,
            height: t
          });
        });
        let n = {
          quality: ae,
          t_cache_threshold: W,
          avatar_preset_id: Ae,
          enable_color_aligning: H != null && H,
          color_matching_strength: ne == null ? 1 : ne,
          prompt: j || ``,
          enhance_prompt: l.enhance,
          width: e,
          height: t,
          input_audio: {
            id: q.id,
            type: q.type,
            url: (r = q.url) == null ? `` : r
          },
          input_image: qs(de),
          use_nag: l.use_nag
        };
        await _e.mutateAsync({
          params: {
            ...n,
            seed: l.seed || Ar(),
            steps: l.steps || 20,
            guide_scale: l.guideScale || 5,
            sample_shift: l.sampleShift || 5,
            init_first_frame: l.initFirstFrame || false
          },
          withGuards: true,
          withAuthGuard: true,
          withFeedOptimistic: {
            feed: `avatar-feed`
          }
        });
        return;
      }
      if (t && (0, J.c)(l.model)) {
        if (!de) {
          let e = Error(i({
            id: `RPsjfe`
          }));
          K.warning(e.message);
          throw e;
        }
        if (!h.audioText) {
          let e = Error(i({
            id: `RZ3Q17`
          }));
          K.warning(e.message);
          throw e;
        }
        let {
          width: e,
          height: t
        } = await ra(de.source);
        await Ce.mutateAsync({
          params: {
            width: e,
            height: t,
            prompt: j || ``,
            audio_prompt: h.audioText,
            duration: h.duration,
            cfg_scale: 0.5,
            input_image: qs(de),
            enhance_prompt: l.enhance
          },
          withGuards: true,
          withAuthGuard: true,
          withFeedOptimistic: {
            feed: `avatar-feed`
          }
        });
        return;
      }
      if (t && (0, J.u)(l.model)) {
        var s;
        if (!M) {
          let e = Error(i({
            id: `brrD0W`
          }));
          K.warning(e.message);
          throw e;
        }
        if (!de) {
          let e = Error(i({
            id: `RPsjfe`
          }));
          K.warning(e.message);
          throw e;
        }
        if (!q) {
          let e = Error(i({
            id: `brrD0W`
          }));
          K.warning(e.message);
          throw e;
        }
        if (j && j.length >= 2500) {
          let e = Error(i({
            id: `nkn3N0`
          }));
          K.warning(e.message);
          throw e;
        }
        if (!Ae) {
          let e = Error(i({
            id: `6biJ9r`
          }));
          K.warning(e.message);
          throw e;
        }
        if (ae === `low`) {
          let e = Error(i({
            id: `xc178F`
          }));
          K.warning(e.message);
          throw e;
        }
        if (!(await fe.tryPass())) {
          return;
        }
        let {
          width: e,
          height: t
        } = await ra(de.source);
        _i(n => {
          n.avatarFormSubmitted({
            env: di,
            quality: (0, ms.t)(ae),
            avatar_preset_id: Ae,
            avatar_preset_name: ie == null ? `` : ie,
            width: e,
            height: t
          });
        });
        await Se.mutateAsync({
          params: {
            width: e,
            height: t,
            input_audio: {
              id: q.id,
              type: q.type,
              url: (s = q.url) == null ? `` : s
            },
            input_image: qs(de),
            prompt: j || ``,
            enhance_prompt: l.enhance,
            quality: ae,
            use_unlim: v
          },
          withGuards: true,
          withAuthGuard: true,
          withFeedOptimistic: {
            feed: `avatar-feed`
          }
        });
        return;
      }
      if (di === `production`) {
        K.warning(i({
          id: `ItbDwB`
        }));
        return;
      }
      if (!N) {
        throw Error(`seed is required`);
      }
      if (!q || !te || !B) {
        throw Error(`audio is required`);
      }
      if (!R) {
        throw Error(`guideScale is required`);
      }
      if (!ee) {
        throw Error(`sampleShift is required`);
      }
      if (!F) {
        throw Error(`steps is required`);
      }
      if (!ce && !de) {
        throw Error(`Provide either start frame or video to extend`);
      }
      async function c() {
        if (de) {
          let {
            width: e,
            height: t
          } = await ra(de.source);
          return {
            width: e,
            height: t
          };
        }
        if (ce) {
          let {
            width: e,
            height: t
          } = ce;
          return {
            width: e,
            height: t
          };
        }
        throw Error(`Provide either start frame or video to extend`);
      }
      let {
        width: _,
        height: y
      } = await c();
      let x = Au(A || undefined);
      let C = {
        input_audio: {
          id: q.id,
          type: q.type,
          url: (e = q.url) == null ? `` : e
        },
        audio_scale: te,
        audio_guide_scale: B,
        guide_scale: R,
        sample_shift: ee,
        prompt: l.prompt || ``,
        lipsync_quality: ae,
        enhance_prompt: l.enhance,
        seed: N,
        steps: F,
        frames: I === 125 ? I : 93,
        input_image: ce ? null : de ? qs(de) : null,
        input_image_end: null,
        input_video: ce ? {
          id: ce.id,
          type: `${ce.settingsType}_job`
        } : null,
        model: l.model,
        width: _,
        height: y,
        enable_color_aligning: H == null || H,
        use_nag: l.use_nag
      };
      if (x) {
        let e = [A == null ? undefined : A.first_strength, A == null ? undefined : A.second_strength];
        let t = [A == null ? undefined : A.first_motion_id, A == null ? undefined : A.second_motion_id].map((t, n) => ({
          type: t != null && t.endsWith(`.safetensors`) ? `reference` : `motion`,
          value: t,
          strength: e[n]
        }));
        await ye.mutateAsync({
          params: {
            ...C,
            motions: t
          },
          withAuthGuard: true,
          withFeedOptimistic: {
            feed: `avatar-feed`
          },
          withGuards: true
        });
        return;
      }
      async function w(e, t) {
        let n = e.endsWith(`.safetensors`);
        await be.mutateAsync({
          params: {
            ...t,
            motion_id: n ? undefined : e,
            reference: n ? e : undefined
          },
          withAuthGuard: true,
          withFeedOptimistic: {
            feed: `avatar-feed`
          },
          withGuards: true
        });
      }
      let T = ju(A || undefined);
      if (T) {
        await w(T, C);
      } else {
        if (!G) {
          throw Error(`Motion must be set`);
        }
        await w(G, C);
      }
    },
    onSuccess: () => {
      var e;
      ko({
        userId: (e = a == null ? undefined : a.id) == null ? null : e,
        model: l.model
      });
      if (P) {
        Y.t.setSeed(Ar());
      }
    }
  });
  let Ge = We.isPending;
  let Ke = e => {
    e.preventDefault();
    We.mutate();
  };
  let qe = e => {
    X.t.model = e;
    let t = bo(e);
    if (t === `image`) {
      Y.r.input_video = null;
      X.t.inputVideo = null;
    }
    if (t === `video`) {
      Y.r.inputImageMedia = null;
      X.t.startFrameImage = null;
    }
    if ((0, J.m)(e)) {
      if (!(0, J.m)(l.model)) {
        X.t.skeletonId = Qe;
      }
    } else if ((0, J.i)(e)) {
      if (!(0, J.i)(l.model)) {
        X.t.skeletonId = xo.previewAvatarPresetId;
      }
    } else {
      if ((0, J.h)(e)) {
        X.t.skeletonId = ke.general;
        if (e === `speak-wan-2.5`) {
          Ou.resolution = `480p`;
        }
      }
      if ((0, J.l)(e)) {
        X.t.skeletonId = Zt.general;
      } else if ((0, J.f)(e)) {
        X.t.skeletonId = Mt.general;
      } else if ((0, J.n)(e)) {
        X.t.skeletonId = fn.general;
      } else if ((0, J.u)(e)) {
        X.t.skeletonId = Nn.general;
      } else if ((0, J.a)(e)) {
        if (!(0, J.a)(l.model)) {
          X.t.skeletonId = Ut.general;
        }
      }
    }
  };
  let Je = () => {
    Y.r.inputAudioMedia = null;
    X.t.inputAudio = null;
  };
  let Ye = e => {
    let t = q == null ? undefined : q.duration;
    let n = (0, Hs.t)(e);
    if (!(0, J.m)(e) && t && t > n.maxDurationSec + 2) {
      so({
        currentModel: l.model,
        targetModel: e,
        audioDuration: t,
        maxDuration: n.maxDurationSec,
        onConfirm: () => {
          Je();
          qe(e);
        },
        onReject: () => {}
      });
    } else {
      qe(e);
    }
  };
  let Xe = s.get(`model`);
  (0, Pu.useEffect)(() => {
    let e = () => {
      let e = new URLSearchParams(s.toString());
      if (!e.has(`model`)) {
        return;
      }
      e.delete(`model`);
      let t = e.toString() ? `${c}?${e.toString()}` : c;
      o.replace(t, {
        scroll: false
      });
    };
    if (c.includes(`select-template`)) {
      return;
    }
    let t = Xe;
    if (c.includes(`kling-avatar`)) {
      t = `kling-speak`;
    }
    if (t) {
      if (ve(t)) {
        Ye(Ue.model);
        X.t.audioPrompt = ``;
        e();
      } else if ((0, J.d)(t)) {
        Ye(t);
      } else {
        e();
      }
    } else {
      e();
    }
  }, [Xe, c]);
  (0, Pu.useEffect)(() => {
    let e = true;
    (async () => {
      var t;
      if (Re) {
        let e = zo(m.duration, l.model, m.resolution);
        se({
          credits: e,
          inaccurate: false
        });
        return;
      }
      let n = await lo({
        duration: q == null ? undefined : q.duration,
        videoUrl: ((t = ue.input_video) == null ? undefined : t.url) || null,
        model: l.model,
        chunks_count: [q == null ? undefined : q.chunks_count, U],
        quality: ae,
        kling26Duration: Pe ? h.duration : null
      });
      if (e) {
        se(n);
      }
    })();
    return () => {
      e = false;
    };
  }, [q == null ? undefined : q.chunks_count, q == null ? undefined : q.duration, l.model, (e = ue.input_video) == null ? undefined : e.url, Re, U, ae, m.duration, m.resolution, Pe, h.duration]);
  let Ze = z();
  (0, Pu.useEffect)(() => {
    if (ue.inputAudioMedia) {
      return;
    }
    let e = l == null ? undefined : l.inputAudio;
    if (e) {
      Ze.getToken().then(t => {
        (0, js.n)(t, e).then(e => {
          Y.r.inputAudioMedia = e;
        });
      });
    }
  }, [ue == null || (t = ue.inputAudioMedia) == null ? undefined : t.id, Ze, l == null ? undefined : l.inputAudio, ue.inputAudioMedia]);
  if (!l) {
    return;
  }
  let $e = je || Le || Fe || Re || Pe;
  let et = v && D && Ne || b && Fe || g && !!w || S && Re;
  const Component285 = `button`;
  const Component286 = `button`;
  const Component287 = `div`;
  const Component288 = `div`;
  const Component289 = `fieldset`;
  const Component290 = `label`;
  const Component291 = `textarea`;
  const Component292 = `div`;
  const Component293 = `div`;
  const Component294 = `fieldset`;
  const Component295 = `div`;
  const Component296 = `p`;
  const Component297 = `div`;
  const Component298 = `form`;
  return <$.Fragment><qo.n jobSetType={pe(l.model)} /><_Component29 /><Component298 onSubmit={Ke} className={(0, Nu.default)(`hidden md:flex flex-col shrink-0 max-h-[calc(100vh-7rem)] relative z-10 md:bg-neutral-surface rounded-b-2xl`)}><Component295 className={(0, Nu.default)(`px-4 pb-6 shrink-0 overflow-y-auto pt-4 hide-scrollbar space-y-3 max-h-[calc(100vh-12rem)]`)}><Component289><Component288><_Component30 model={l.model} motionId={Ae} className={(0, Nu.default)(`space-y-2 cursor-pointer`, Oe && `hidden!`)} onClick={() => {
              let e = new URLSearchParams();
              if ((0, J.m)(l.model)) {
                e.set(`model`, xe.Veo);
              } else if ((0, J.i)(l.model)) {
                e.set(`model`, xe.Hf);
              } else if ((0, J.a)(l.model)) {
                e.set(`model`, xe.HfSpeakV2);
              } else if ((0, J.u)(l.model)) {
                e.set(`model`, xe.KlingSpeak);
              } else if (Me) {
                e.set(`model`, xe.SyncSoSpeak);
              } else if (Fe) {
                e.set(`model`, xe.KlingLipSync);
              } else if (Ie) {
                e.set(`model`, xe.InfiniteTalk);
              } else if ((0, J.h)(l.model)) {
                e.set(`model`, xe.Wan2_5Speak);
              }
              o.push(`/lipsync-studio/select-template?${e.toString()}`);
            }} key={Ae} />{!Fu && <Component287 className={`hidden space-x-2`}><Component285 type={`button`} className={`px-3 py-1 rounded ${re === `avatar` ? `text-red-9` : `text-white`}`} onClick={e => {
                e.preventDefault();
                e.stopPropagation();
                Y.t.setMode(`avatar`);
                Y.t.setMotionId(G);
              }}><V id={`kfcRb0`} /></Component285><Component286 type={`button`} className={`px-3 py-1 rounded ${re === `lipsync` ? `text-red-9` : `text-white`}`} onClick={e => {
                e.preventDefault();
                e.stopPropagation();
                Y.t.setMode(`lipsync`);
                Y.t.setSkeletonId(Ae);
              }}><V id={`8WzlgJ`} /></Component286></Component287>}</Component288></Component289>{He === `image` && <bs.t innerTitle={i({
          id: `ISKWIA`
        })} innerDescription={i({
          id: `bztefr`
        })} strategy={`image`} forceNsfwCheck={true} onChange={e => {
          Y.r.inputImageMedia = {
            id: e.id,
            source: e.url,
            type: e.type || `media_input`
          };
          X.t.startFrameImage = e.id;
        }} onReset={() => {
          Y.r.inputImageMedia = null;
          X.t.startFrameImage = null;
        }} value={ue.inputImageMedia ? {
          ...ue.inputImageMedia,
          url: ue.inputImageMedia.source
        } : l.startFrameImage || null} />}{He === `video` && <bs.t innerTitle={i({
          id: `pxBn09`
        })} innerDescription={i({
          id: `bztefr`
        })} strategy={`video`} forceNsfwCheck={true} onChange={e => {
          Y.r.input_video = e;
          X.t.inputVideo = e.id;
        }} onReset={() => {
          X.t.inputVideo = null;
          Y.r.input_video = null;
        }} value={(ue == null ? undefined : ue.input_video) || l.inputVideo || null} />}<_Component31 />{Ve === `audio-track` && !Re && !Pe && (() => {
          let e = (0, Hs.t)(l.model);
          return <Kl maxAudioDurationSec={e.maxDurationSec} maxFileSizeMb={e.maxFileSizeMb * 1024 * 1024} />;
        })()}{Pe && <Component292 className={`bg-neutral-surface-subtle rounded-xl p-3`}><Component290 className={`text-xs font-medium text-font-secondary mb-2 block`}><V id={`ScOZ6j`} /></Component290><Component291 placeholder={i({
            id: `ynG_oq`
          })} className={(0, Nu.default)(`text-caption-l`, `hide-scrollbar`, `border-none w-full`, `resize-none`, `overflow-y-auto`, `transition-height`, `text-sm`)} style={{
            minHeight: 121,
            maxHeight: 121
          }} value={h.audioText || ``} onChange={e => {
            bu.audioText = e.target.value;
          }} /></Component292>}{Re && <Ll onUnauthorizedClick={() => !a && (o.push(`/auth?rp=%2Flipsync-studio`), true)} renderProp={({
          openModal: e
        }) => {
          var t;
          return <Ro audio={(t = ue == null ? undefined : ue.inputAudioMedia) == null ? null : t} mode={m.audioInputMode} changeMode={e => {
            Ou.audioInputMode = e;
          }} textToAudio={m.textToAudio} onChangeTextToAudio={e => Ou.textToAudio = e} onResetAudio={() => Y.t.setAudioId(null)} setAudio={Y.t.setAudioId} onClickGenerate={e} />;
        }} maxAudioDurationSec={(0, Hs.t)(l.model).maxDurationSec} maxFileSizeMB={(0, Hs.t)(l.model).maxFileSizeMb * 1024 * 1024} />}{Ve === `prompt` && <Xl />}{!Me && !Le && !Fe && <$l />}<_Component32 /><Component293 className={(0, Nu.default)($e ? `grid grid-cols-[1fr]` : Me ? `grid grid-cols-[1fr_auto] gap-2` : `grid grid-cols-[4fr_3fr] gap-2`)}><Es.t placement={`right bottom`} tracking={{}} value={l.model} items={ze} onSelectModel={Ye} className={`w-full flex-1`} key={l.model} />{Me && <Bo temperature={p.temperature} activeSpeakerDetection={p.active_speaker_detection} setActiveSpeakerDetection={e => Qs.active_speaker_detection = e} setTemperature={e => Qs.temperature = e} occlusion_detection_enabled={p.occlusion_detection_enabled} setOcclusionDetectionEnabled={e => Qs.occlusion_detection_enabled = e} syncMode={p.sync_mode} setSyncMode={e => Qs.sync_mode = e} />}{Ie && <_Component33 />}{Fe && <_Component34 />}{!je && !Me && !Fe && !Re && !Le && !Pe && <_Component35 model={l.model} avatarQuality={X.t.quality} setAvatarQuality={e => {
            Y.t.setQuality(e);
          }} />}</Component293>{Re && <To model={l.model} quality={m.resolution} setQuality={e => {
          Ou.resolution = e;
        }} duration={m.duration} setDuration={e => {
          Ou.duration = e;
        }} alibaba={m.isAlibaba} setAlibaba={e => {
          Ou.isAlibaba = e;
        }} />}{Pe && <Cu duration={h.duration} setDuration={e => {
          bu.duration = e;
        }} />}<Po modelVersion={l.model} quality={m.resolution} isUseUnlimited={S} onUseUnlimitedChange={e => C(e)} duration={m.duration} onSettingsChange={() => {
          Ou.resolution = `720p`;
          Ou.duration = 5;
        }} />{je && <Component294 className={`-mt-1.5`}><_Component36 /></Component294>}<Mo modelVersion={l.model} isUseUnlimited={b} onUseUnlimitedChange={x} /><Eo modelVersion={l.model} quality={l.quality === `low` ? `mid` : l.quality} isUseUnlimited={v} onUseUnlimitedChange={y} onSettingsChange={() => {
          X.t.quality = `mid`;
        }} /><Do onSettingsChange={() => {
          (0, Ws.o)();
          X.t.quality = `mid`;
        }} isUseUnlimited={g} onUseUnlimitedChange={_} modelVersion={l.model} quality={l.quality === `mid` ? `low` : l.quality} /></Component295><Component297 className={`px-4 shrink-0 w-full pb-2`}><_s.t isUnlimited={et} model={(n = l.model) == null ? `speak-hf-v2` : n} type={`submit`} isLoading={Ge} className={(0, Nu.default)(ia(`w-full relative -top-2 border-none!`))} isApproximate={oe == null ? undefined : oe.inaccurate} credits={Be((r = l.model) == null ? `speak-hf-v2` : r) || oe == null ? undefined : oe.credits}><V id={`ziAjHi`} /></_s.t>{(oe == null ? undefined : oe.inaccurate) && oe != null && !!oe.inaccurateReason && <Component296 className={`text-xs font-normal text-font-secondary text-center`}>{oe == null ? undefined : oe.inaccurateReason}</Component296>}</Component297></Component298></$.Fragment>;
}
var Nu;
var Pu;
var $;
var Fu;
function Iu() {
  return (Iu = n(() => {
    po();
    So();
    uo();
    io();
    co();
    $s();
    js.r();
    bs.n();
    jn();
    Ms.h();
    ic();
    Ms.p();
    Ms.d();
    Ms.l();
    Ms.s();
    Ps.r();
    Ms.a();
    sc();
    Ms.r();
    Ps.t();
    _s.n();
    mo();
    an();
    Pt();
    Sn();
    Bt();
    Tn();
    Le();
    ot();
    Hn();
    ps.t();
    oo();
    Be();
    Es.n();
    Y.i();
    dc();
    pc();
    gc();
    Yl();
    Ql();
    nu();
    _a();
    iu();
    su();
    uu();
    Uo();
    _u();
    qo.r();
    fs.r();
    Co();
    xu();
    wu();
    Oo();
    Ao();
    Fo();
    ku();
    Ms.t();
    jo();
    Lo();
    pr();
    oa();
    ms.r();
    ei();
    na();
    Hl();
    $n();
    H();
    re();
    Nu = t(B());
    ci();
    Pu = W();
    oe();
    ce();
    Hs.n();
    yo();
    Y.n();
    X.n();
    Ws.t();
    Vo();
    No();
    $ = G();
    Fu = true;
  }))();
}
var Lu;
function Ru() {
  return (Ru = n(() => {
    La();
    ds.r();
    wo();
    Lu = Ra({
      name: `speak`,
      accept: e => (0, ds.i)({
        jobSetType: e.type,
        rawParams: e.params
      }) !== null,
      apply: ({
        job: e
      }) => {
        Io(e);
      }
    });
  }))();
}
function _Component39({
  children: e
}) {
  const Component299 = `div`;
  return <Vu.Fragment><_Component37><Bu.Suspense><Lu /></Bu.Suspense><Component299 className={`absolute top-12 w-80 left-4`}><Bu.Suspense><Mu /></Bu.Suspense></Component299></_Component37>{e}</Vu.Fragment>;
}
var Bu;
var Vu;
function Hu() {
  return (Hu = n(() => {
    Iu();
    Ru();
    I();
    Bu = W();
    Vu = G();
  }))();
}
function Uu(e) {
  let {
    children: t
  } = e;
  const Component300 = `style`;
  const Component301 = `div`;
  const Component302 = `div`;
  const Component303 = `div`;
  return <Gu.Fragment><Component300 type={`text/css`}>{`
          body { overflow: hidden }
          #main { padding-top: 0 }
          #footer { display: none }
        `}</Component300><Component303 className={(0, Wu.default)(`grid grid-cols-[1fr] md:grid-cols-[20rem_1fr]`, `container gap-4 md:h-[calc(100vh-4rem)]`, `relative`)}><_Component37 fallback={<Component301 className={`hidden md:block`} />}><Rs.n navigationVariant={`speech`} /></_Component37><Component302 id={`create-content`} className={(0, Wu.default)(`min-w-0 min-h-0`, `overflow-y-auto hide-scrollbar`)}>{t}</Component302></Component303><_Component37><Ua /></_Component37></Gu.Fragment>;
}
var Wu;
var Gu;
function Ku() {
  return (Ku = n(() => {
    Ha();
    Rs.r();
    Tr();
    I();
    Wu = t(B());
    W();
    Gu = G();
  }))();
}
function qu() {
  return <Uu><_Component39><_Component38 /></_Component39></Uu>;
}
var Ju;
function Yu() {
  return (Yu = n(() => {
    Hu();
    Ku();
    M();
    Ju = G();
  }))();
}
Yu();
export { qu as component };
//# debugId=e519a75d-5e79-599f-9b16-60998be98c91

//# chunkId=e519a75d-5e79-599f-9b16-60998be98c91