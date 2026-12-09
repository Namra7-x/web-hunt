(function () {
  try {
    var e = typeof window != "undefined" ? window : typeof global != "undefined" ? global : typeof globalThis != "undefined" ? globalThis : typeof self != "undefined" ? self : {};
    var n = new e.Error().stack;
    if (n) {
      e._posthogChunkIds = e._posthogChunkIds || {};
      e._posthogChunkIds[n] = "33ce6ac2-277f-540c-adde-d4a4b19f491a";
    }
  } catch (e) {}
})();
import { a as e, l as t, n, o as r, s as i } from "./548e0f3a-ogOdE30g8Jc45kfx.js";
import { Bo as _Component6, Bs as o, Cs as s, Cu as c, Ec as l, Gs as u, Gt as _Component, Ht as _Component2, It as _Component0, Ks as m, Ls as h, Lt as _Component1, Ot as _, Rs as v, Rt as _Component7, Tc as b, Uo as x, Ut as S, Vt as C, Ws as w, Wt as T, cl as E, dc as D, hs as O, jt as _Component9, kt as A, ll as j, ol as M, qt as ee, sl as N, uc as P, wu as F, zs as te, zt as I } from "./548e0f3a-9OhfilZuttPNF4ze.js";
import { Ct as L, Fn as R, Ht as z, In as ne, Jt as B, Kt as V, Ot as re, Pt as ie, Qt as ae, S as oe, Zt as se, _ as ce, _t as le, bt as ue, dn as de, en as fe, ft as pe, hn as me, kt as he, on as ge, pt as _e, qt as ve, rn as ye, tn as be, un as xe, vn as Se, xt as Ce } from "./548e0f3a-eeRrzOaCLHmgub4m.js";
import { $E as H, $v as we, Ao as Te, As as Ee, CE as De, DO as Oe, Da as ke, Dd as Ae, EE as je, Es as Me, FE as Ne, Ff as Pe, Fo as Fe, Fs as Ie, Ha as Le, JE as Re, Lo as ze, Md as Be, Ms as Ve, NE as He, Na as Ue, Nd as We, Ns as Ge, Nx as Ke, Oo as qe, Os as Je, Pa as Ye, Pf as Xe, Po as Ze, Px as Qe, QE as U, Ro as $e, SE as et, Ss as tt, Xv as nt, Zb as rt, _E as W, _s as it, aE as at, cC as ot, cE as st, dO as ct, eD as G, fo as lt, fx as ut, gE as dt, gO as ft, hO as pt, iC as mt, iE as ht, js as gt, ka as _t, kd as vt, lE as yt, mO as bt, mo as xt, nE as St, nx as Ct, oE as wt, oa as Tt, pO as Et, px as Dt, sE as Ot, sa as kt, uE as At, uO as jt, vE as K, vO as Mt, wE as Nt, wO as Pt, ws as Ft, xE as q, xs as It, yO as Lt, ys as Rt } from "./548e0f3a-LOeisSIGXTx--B9C.js";
import { $M as J, Cj as Y, DA as zt, DM as Bt, EV as Vt, GM as Ht, GN as Ut, HM as Wt, HR as Gt, IE as Kt, IV as qt, JB as Jt, JO as Yt, JV as Xt, KN as Zt, NV as Qt, QO as $t, RM as en, SM as tn, Sj as nn, TM as rn, TN as an, Tp as on, UM as sn, XO as cn, YV as ln, ZV as un, _N as dn, aM as fn, af as pn, bM as mn, bp as hn, cA as gn, dP as _n, fA as vn, gA as yn, gp as bn, nN as X, oP as xn, qR as Sn, qV as Z, rM as Cn, rN as Q, rf as wn, xj as Tn, yN as En, yV as Dn, yp as On, zV as kn } from "./548e0f3a-lepmbEkEMaeZbgqc.js";
import { n as An, t as _Component17 } from "./548e0f3a-5ogG4JPkdW7IoSiy.js";
import { n as Mn, t as Nn } from "./548e0f3a-VtzU7akolZGDT3NV.js";
import { n as Pn, t as Fn } from "./548e0f3a-BG0IiiqNsJzE_HNO.js";
import { $m as In, Ab as Ln, Am as Rn, Bm as zn, By as Bn, Cb as Vn, Cy as Hn, D_ as Un, Db as Wn, Dh as Gn, Eb as Kn, Eh as qn, Fm as Jn, Fy as Yn, Gh as Xn, HH as Zn, Hy as Qn, Im as $n, JC as er, Jm as tr, Jy as nr, KC as rr, Km as ir, Ky as ar, Lb as or, Ly as sr, M_ as cr, Mb as lr, My as ur, Nb as dr, Nm as fr, O_ as pr, Oy as mr, Oz as hr, Px as gr, Py as _r, Rh as vr, Rm as yr, Sb as br, Sy as xr, Tb as Sr, Ty as Cr, Uy as wr, VH as Tr, Vm as Er, Vy as Dr, Wm as Or, Wy as kr, XC as Ar, Xy as jr, Yh as Mr, Zm as Nr, _b as Pr, _y as Fr, aK as $, ab as Ir, ah as Lr, bG as Rr, bb as zr, by as Br, db as Vr, fb as Hr, gL as Ur, gb as Wr, gy as Gr, hL as Kr, hb as qr, ih as Jr, iv as Yr, j_ as Xr, jm as Zr, jy as Qr, jz as $r, kb as ei, kx as ti, ky as ni, mb as ri, nv as ii, pb as ai, qh as oi, rv as si, sK as ci, sb as li, tv as ui, vb as di, wb as fi, wy as pi, xb as mi, yG as hi, yb as gi, yy as _i, zh as vi } from "./548e0f3a-u8g20kgKA2Q8YIYT.js";
import { $a as yi, $s as bi, Dg as xi, Di as Si, Ei as Ci, Ff as wi, Ia as Ti, Ja as Ei, Ka as Di, La as Oi, N_ as ki, Qs as Ai, Rc as ji, Ua as Mi, Xa as Ni, Ya as Pi, __ as Fi, _a as Ii, _i as Li, aa as Ri, au as _Component3, ec as Bi, f_ as Vi, gi as Hi, jg as Ui, mi as Wi, oa as Gi, p_ as Ki, q_ as qi, qa as Ji, su as Yi, ya as Xi, zc as Zi, zf as Qi } from "./548e0f3a-wIfO_G6sjLnSEeQP.js";
import { A as $i, L as ea, M as ta, N as na, O as ra, R as ia, X as aa, j as oa } from "./548e0f3a-LPhdkNavd-47pgFC.js";
import "./548e0f3a-ufSmRMEaMhaqSDcO.js";
import { Ft as sa, It as _Component12, Xt as la, Yt as _Component5 } from "./548e0f3a-bOKFtdRQZCswkG5m.js";
import { ct as da, ut as fa } from "./548e0f3a-1v6fC-wJAyO1HMXo.js";
import { A as pa, E as ma, F as ha, I as ga, T as _a, f as va, i as ya, j as ba, l as xa, m as Sa, n as Ca, s as wa, v as Ta, y as Ea } from "./548e0f3a-mZScD0Am-WbYmIdi.js";
import { $ as Da, Q as Oa, X as ka, d as Aa, et as ja, o as Ma, tt as Na } from "./548e0f3a-wRxAd2TP79YeS9NQ.js";
import { ea as Pa, oa as Fa, ta as Ia } from "./548e0f3a-PeaH7ir6MPpb0wrg.js";
import { i as La, n as Ra, r as _Component10, t as Ba } from "./548e0f3a-rAX1yyOOBVNcrEPw.js";
import "./548e0f3a-qaGAgJ8roiQc1iqk.js";
import { c as Va, d as Ha } from "./548e0f3a-Lv6-voQckJ_TYvM7.js";
import { n as Ua, t as Wa } from "./548e0f3a-98u9Hs6VMV8LmR9t.js";
import { n as Ga, t as Ka } from "./548e0f3a-qYsu-iSB8fHrlYDQ.js";
import { r as qa, t as Ja } from "./548e0f3a-dWPkb1y3mHN58hdZ.js";
import { L as Ya, s as Xa } from "./548e0f3a-VyoUbfr95_oRxz4k.js";
import { C as Za, a as Qa } from "./548e0f3a-Y4z84Ul6lljHxnKj.js";
import { n as $a, r as eo, t as _Component16 } from "./548e0f3a-5GJhuDhrV8z1_cyC.js";
e(`image-page-state-LPJQRGEE`, e => {
  function t() {
    if (f || !ln) {
      return;
    }
    f = true;
    let e = window.history.pushState.bind(window.history);
    let t = window.history.replaceState.bind(window.history);
    window.history.pushState = (...t) => {
      e(...t);
      window.dispatchEvent(new CustomEvent(d));
    };
    window.history.replaceState = (...e) => {
      t(...e);
      window.dispatchEvent(new CustomEvent(d));
    };
  }
  function i(e) {
    t();
    window.addEventListener(d, e);
    window.addEventListener(`popstate`, e);
    return () => {
      window.removeEventListener(d, e);
      window.removeEventListener(`popstate`, e);
    };
  }
  function a(e, t) {
    var n;
    let r = Ot(e);
    if (Vt(e.split(`?`)[0]) === `/ai/image`) {
      return {
        model: (n = r.model) == null ? St(t) : n
      };
    } else {
      return r;
    }
  }
  function o() {
    return `${window.location.pathname}${window.location.search}`;
  }
  function s() {
    var e;
    if (!ln) {
      throw Error(`incorrect usage of 'snapshotImagePageState'`);
    }
    if (!wt(window.location.pathname)) {
      throw Error(`snapshotImagePageState must be called from ${ht} page`);
    }
    return a(o(), (e = st()) == null ? null : e);
  }
  function c(e) {
    if (!ln) {
      throw Error(`incorrect usage of 'setImagePageState'`);
    }
    if (!wt(window.location.pathname)) {
      throw Error(`setImagePageState must be called from ${ht} page`);
    }
    if (e.model === undefined) {
      return;
    }
    let t = new URLSearchParams(window.location.search);
    if (e.model === null) {
      t.delete(`model`);
    } else {
      var n;
      t.set(`model`, jt((n = ft(e.model)) == null ? Et : n));
    }
    let r = t.toString();
    let i = r ? `${window.location.pathname}?${r}` : window.location.pathname;
    if (`${window.location.pathname}${window.location.search}` !== i) {
      window.history.replaceState(null, ``, i);
    }
  }
  function l() {
    let e = (0, u.useSyncExternalStore)(i, o, () => ``);
    let t = (0, u.useSyncExternalStore)(At, st, p);
    let n = (0, u.useMemo)(() => a(e, t == null ? null : t), [e, t]);
    let r = (0, u.useCallback)(e => {
      c(e);
    }, []);
    (0, u.useEffect)(() => {
      if (Vt(window.location.pathname) !== `/ai/image`) {
        return;
      }
      let e = new URLSearchParams(window.location.search).get(`model`);
      if (e) {
        if (pt(e)) {
          r({
            model: Et
          });
        }
      } else if (t !== undefined) {
        r({
          model: St(t)
        });
      }
    }, [e, r, n.model, t]);
    return (0, u.useMemo)(() => ({
      ...n,
      setPageState: r
    }), [n, r]);
  }
  var u;
  var d;
  var f;
  var p;
  function m() {
    return (m = n(() => {
      yt();
      Xt();
      Dn();
      u = z();
      bt();
      at();
      ct();
      d = `image-page-state`;
      f = false;
      p = () => undefined;
    }))();
  }
  r(e, {
    i: () => l,
    n: () => c,
    r: () => s,
    t: () => m
  });
});
e(`soul-v2-form-config--awfEAVx`, e => {
  var t;
  function i() {
    return (i = n(() => {
      t = `3db34ab5-3439-4317-9e03-08dc30852e69`;
    }))();
  }
  r(e, {
    n: () => t,
    t: () => i
  });
});
e(`soul-v2-form-store-uJzMhfiC`, e => {
  var t = i(`soul-v2-form-config--awfEAVx`);
  function a(e = {}) {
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
    var d;
    var f;
    var p;
    let m = Je(e == null ? undefined : e.batchSize);
    let h = Me(m, e == null ? undefined : e.time_denoise_from);
    return {
      styleId: (e == null ? undefined : e.styleId) || `3db34ab5-3439-4317-9e03-08dc30852e69`,
      styleStrength: (t = e == null ? undefined : e.styleStrength) == null ? 1 : t,
      characterStyleId: (n = e == null ? undefined : e.characterStyleId) == null ? null : n,
      customReferenceStrength: (r = e == null ? undefined : e.customReferenceStrength) == null ? 1 : r,
      use_refiner: (e == null ? undefined : e.use_refiner) || false,
      use_green: (i = e == null ? undefined : e.use_green) == null || i,
      use_green_aidar: (e == null ? undefined : e.use_green_aidar) || false,
      imageReference: e.imageReference || null,
      isImageReference: e.isImageReference || false,
      seed: (a = e == null ? undefined : e.seed) == null ? on() : a,
      seedConfig: (o = e == null ? undefined : e.seedConfig) == null ? `auto` : o,
      aspectRatio: (e == null ? undefined : e.aspectRatio) || si.Ratio3x4,
      quality: (e == null ? undefined : e.quality) || ui.Quality1080p,
      enhancePrompt: (s = e == null ? undefined : e.enhancePrompt) != null && s,
      batchSize: m,
      colorSignatureId: (c = e == null ? undefined : e.colorSignatureId) == null ? null : c,
      colorSignatureType: e != null && e.colorSignatureId ? (l = e.colorSignatureType) == null ? `user` : l : null,
      use_unlimited: (u = e == null ? undefined : e.use_unlimited) != null && u,
      lora: (d = e == null ? undefined : e.lora) == null ? null : d,
      chain_enhancer: (f = e == null ? undefined : e.chain_enhancer) == null ? null : f,
      time_denoise_from: h,
      model_version: (p = e == null ? undefined : e.model_version) == null ? `fast` : p
    };
  }
  function o(e) {
    var t;
    let n = e.color_palette;
    if (typeof (n == null ? undefined : n.id) == `string` && hn(n.id) && (n.type === `preset` || n.type === `user`)) {
      return {
        colorSignatureId: n.id,
        colorSignatureType: n.type
      };
    }
    let r = ((t = e.color_preset) == null ? undefined : t.id) || e.color_preset_id;
    let i = hn(r);
    if (i) {
      return {
        colorSignatureId: i,
        colorSignatureType: `user`
      };
    } else {
      return {
        colorSignatureId: null,
        colorSignatureType: null
      };
    }
  }
  function s() {
    return (s = n(() => {
      t.t();
      Yr();
      ii();
      On();
    }))();
  }
  function c() {
    var e;
    var t;
    var n;
    var r;
    let i = f.styleId || `3db34ab5-3439-4317-9e03-08dc30852e69`;
    let a = f.styleStrength;
    let o = f.characterStyleId;
    let s = f.customReferenceStrength;
    let c = f.aspectRatio;
    let l = f.quality;
    let u = f.time_denoise_from;
    let d = (e = f.enhancePrompt) == null || e;
    let [m, h] = Ve(c, l);
    if (m > p || h > p) {
      let e = p / Math.max(m, h);
      m = Math.round(m * e / 16) * 16;
      h = Math.round(h * e / 16) * 16;
    }
    return {
      styleId: i,
      styleStrength: a,
      characterStyleId: o,
      customReferenceStrength: s,
      imageReference: f.imageReference,
      isImageReference: f.isImageReference,
      aspectRatio: c,
      quality: l,
      enhancePrompt: d,
      width: m,
      height: h,
      use_unlim: (t = f.use_unlimited) != null && t,
      batchSize: Je(f.batchSize),
      colorSignatureId: (n = f.colorSignatureId) == null ? null : n,
      colorSignatureType: (r = f.colorSignatureType) == null ? `user` : r,
      time_denoise_from: u
    };
  }
  function l(e) {
    if (e.aspectRatio !== undefined) {
      f.aspectRatio = e.aspectRatio;
    }
    if (e.quality !== undefined) {
      f.quality = e.quality;
    }
    if (e.batchSize !== undefined) {
      let t = Je(e.batchSize);
      f.batchSize = t;
      f.time_denoise_from = Me(t, f.time_denoise_from);
    }
    if (e.use_unlimited !== undefined) {
      f.use_unlimited = e.use_unlimited;
    }
    if (e.colorSignatureId !== undefined) {
      var t;
      f.colorSignatureId = e.colorSignatureId;
      f.colorSignatureType = e.colorSignatureId ? (t = e.colorSignatureType) == null ? `user` : t : null;
    }
    if (e.enhancePrompt !== undefined) {
      f.enhancePrompt = e.enhancePrompt;
    }
    if (e.aspectRatio !== undefined) {
      f.aspectRatio = e.aspectRatio;
    }
    if (e.quality !== undefined) {
      f.quality = e.quality;
    }
  }
  var u;
  var d;
  var f;
  var p;
  function m() {
    return (m = n(() => {
      G();
      t.t();
      s();
      Ge();
      rn();
      u = H(U({
        formId: `hf:soul-v2-form-01-dev-upd`,
        createFormFn: a,
        scoped: true
      }), {
        resetKeys: [`styleId`]
      });
      d = {
        ...u,
        setFormState(e) {
          var t;
          var n;
          let r = Je((t = e.batchSize) == null ? u.store.batchSize : t);
          u.setFormState({
            ...e,
            batchSize: r,
            time_denoise_from: Me(r, (n = e.time_denoise_from) == null ? u.store.time_denoise_from : n)
          });
        }
      };
      f = d.store;
      Bt(() => {
        d.reset();
        f.imageReference = null;
        f.isImageReference = false;
      });
      p = 2048;
    }))();
  }
  r(e, {
    a: () => d,
    c: () => o,
    i: () => f,
    n: () => m,
    o: () => a,
    r: () => l,
    s: () => s,
    t: () => c
  });
});
e(`soul-form-store-5Io3n3Es`, e => {
  function t(e = {}) {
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
    let d = e == null ? {} : e;
    return {
      styleId: (d == null ? undefined : d.styleId) || `464ea177-8d40-4940-8d9d-b438bab269c7`,
      styleStrength: (t = d == null ? undefined : d.styleStrength) == null ? 1 : t,
      styleMode: (d == null ? undefined : d.styleMode) || `single-style`,
      isCharacterSelectModalOpen: false,
      imageReference: d.imageReference || null,
      isImageReference: d.isImageReference || false,
      characterStyleId: (d == null ? undefined : d.characterStyleId) || null,
      characterStyleStrength: (d == null ? undefined : d.characterStyleStrength) || 1,
      seed: (n = d == null ? undefined : d.seed) == null ? on() : n,
      seedConfig: (r = d == null ? undefined : d.seedConfig) == null ? `auto` : r,
      sampleShift: (i = d == null ? undefined : d.sampleShift) == null ? null : i,
      sampleGuideScale: (a = d == null ? undefined : d.sampleGuideScale) == null ? null : a,
      compile: (o = d == null ? undefined : d.compile) == null || o,
      use_apg: (s = d == null ? undefined : d.use_apg) == null ? null : s,
      apg_eta: (c = d == null ? undefined : d.apg_eta) == null ? null : c,
      aspectRatio: (d == null ? undefined : d.aspectRatio) || Ee.PORTRAIT,
      quality: (d == null ? undefined : d.quality) || `1080p`,
      batchSize: (l = d == null ? undefined : d.batchSize) == null ? 4 : l,
      use_unlimited: false,
      use_green: (u = d == null ? undefined : d.use_green) != null && u
    };
  }
  function i(e = {}) {
    let t = {
      steps: 50,
      batchSize: 4,
      sampleShift: 3,
      sampleGuideScale: 4,
      negativePrompt: ``,
      version: 3,
      apg_eta: 0,
      compile: true
    };
    return {
      ...e,
      ...t
    };
  }
  function a() {
    return (a = n(() => {
      Gi();
      Ge();
    }))();
  }
  function o() {
    var e;
    var t;
    let n = l.styleId;
    let r = un && l.characterStyleId ? 0.6 : l.styleStrength;
    let i = l.characterStyleId;
    let a = un ? 0.9 : l.characterStyleStrength;
    let o = l.aspectRatio || Ee.PORTRAIT;
    let s = l.quality || `720p`;
    let [c, u] = Ve(o, s);
    let d = `464ea177-8d40-4940-8d9d-b438bab269c7`;
    let f = l.imageReference;
    function p() {
      var e;
      if (l.isImageReference) {
        return false;
      }
      if (Z === `production`) {
        if (n === d) {
          var t;
          return (t = dt.enhance) == null || t;
        }
        return true;
      }
      return (e = dt.enhance) == null || e;
    }
    function m() {
      if (f) {
        return `464ea177-8d40-4940-8d9d-b438bab269c7`;
      } else {
        return n || d;
      }
    }
    return {
      styleId: m(),
      styleStrength: r,
      imageReference: f,
      isImageReference: l.isImageReference,
      isEnhanceEnabled: p(),
      characterStyleId: i,
      characterStyleStrength: a,
      aspectRatio: o,
      quality: s,
      width: c,
      height: u,
      use_unlim: (e = l.use_unlimited) != null && e,
      batchSize: l.batchSize || 1,
      use_green: un ? undefined : (t = l.use_green) != null && t
    };
  }
  function s(e) {
    if (e.aspectRatio !== undefined) {
      l.aspectRatio = e.aspectRatio;
    }
    if (e.quality !== undefined) {
      l.quality = e.quality;
    }
    if (e.batchSize !== undefined) {
      l.batchSize = e.batchSize;
    }
    if (e.use_unlimited !== undefined) {
      l.use_unlimited = e.use_unlimited;
    }
  }
  var c;
  var l;
  var u;
  var d;
  function f() {
    return (f = n(() => {
      G();
      K();
      a();
      Ge();
      Xt();
      rn();
      c = H(U({
        formId: `hf:soul-form-09-13`,
        createFormFn: t
      }));
      l = c.store;
      u = H(U({
        formId: `hf:instruct-soul-form-09-13`,
        createFormFn: t
      }));
      d = u.store;
      Bt(() => {
        c.setFormState(t());
        u.setFormState(t());
      });
    }))();
  }
  r(e, {
    a: () => l,
    c: () => i,
    i: () => s,
    l: () => a,
    n: () => f,
    o: () => c,
    r: () => d,
    s: () => t,
    t: () => o
  });
});
e(`form-image-max-count-hDJ2YkGE`, e => {
  function t(e) {
    return i[e];
  }
  var i;
  function a() {
    return (a = n(() => {
      or();
      dr();
      Ln();
      Wn();
      Sr();
      Vn();
      mi();
      gi();
      Pr();
      qr();
      Ni();
      Oi();
      Zi();
      ai();
      Vr();
      li();
      jr();
      ar();
      kr();
      Qn();
      Bn();
      Yn();
      ur();
      ni();
      Cr();
      Hn();
      Br();
      Fr();
      Gr();
      pi.imagesCountLimit;
      _i.imagesCountLimit;
      xr.imagesCountLimit;
      sr.imagesCountLimit;
      _r.imagesCountLimit;
      Qr.imagesCountLimit;
      mr.imagesCountLimit;
      Dr.imagesCountLimit;
      wr.imagesCountLimit;
      di.imagesCountLimit(`std`);
      zr.imagesCountLimit;
      lr.imagesCountLimit;
      ei.imagesCountLimit;
      Wr.imagesCountLimit;
      ri.imagesCountLimit;
      Pi.imagesCountLimit;
      Ti.imagesCountLimit;
      ji.generateImagesLimit;
      ji.vectorizeImagesLimit;
      br.imagesCountLimit;
      br.imagesCountLimit;
      Kn.imagesCountLimit;
      fi.imagesCountLimit;
      Hr.imagesCountLimit;
      i = {
        kontext: 2,
        gpt: 4,
        multi: 4,
        wan2: 0,
        nano_banana: 8,
        nano_banana_2: 14,
        nano_banana_flash: 14,
        nano_banana_2_lite: 14,
        nano_banana_2_1: Ir,
        nano_banana_3: nr,
        flux_2: 8,
        "flux-flex": 10,
        "flux-max": 8,
        seedream: 8,
        "face-swap": 0,
        "character-swap": 0,
        qwen_camera_control: 0,
        nano_banana_animal: 0,
        "viral-transform-image": 0,
        "kling-o1-image": 10,
        "z-image": 0,
        seedream_v4_5: pi.imagesCountLimit,
        seedream_v5_lite: _i.imagesCountLimit,
        seedream_v5_pro: xr.imagesCountLimit,
        seedream_5_0_flash: sr.imagesCountLimit,
        seedream_5_5: _r.imagesCountLimit,
        minimax_h3_image: Qr.imagesCountLimit,
        kling_image_4_0: mr.imagesCountLimit,
        openai_hazel: Dr.imagesCountLimit,
        openai_hazel_mini: wr.imagesCountLimit,
        grok_image: di.imagesCountLimit(`std`),
        "grok-image-2-0": zr.imagesCountLimit,
        "flux-3-image": lr.imagesCountLimit,
        "flux-3-1-image": ei.imagesCountLimit,
        "ideogram-4-5": Wr.imagesCountLimit,
        "ideogram-4-6": ri.imagesCountLimit,
        "ideogram-4-5-precise-edit": Pi.imagesCountLimit,
        "ideogram-4-6-precise-edit": Ti.imagesCountLimit,
        "ideogram-vector": ji.generateImagesLimit,
        "ideogram-vector-vectorize": ji.vectorizeImagesLimit,
        "recraft-v4-1": 0,
        "recraft-v4-1-vector": 0,
        "recraft-v4-1-utility": 0,
        "recraft-v4-1-utility-vector": 0,
        "recraft-v4-styles": 10,
        "gpt-image-2-6-sunburst": br.imagesCountLimit,
        "gpt-image-2-6-flare": br.imagesCountLimit,
        "gpt-image-2-5-flare": Kn.imagesCountLimit,
        "gpt-image-2-5-sunburst": fi.imagesCountLimit,
        imagegen_2_0: Hr.imagesCountLimit,
        image_auto: 14,
        marketing_studio_image: 1
      };
    }))();
  }
  r(e, {
    n: () => i,
    r: () => a,
    t: () => t
  });
});
e(`image-form-media-5C4z_NDU`, e => {
  var t = i(`image-page-state-LPJQRGEE`);
  var a = i(`soul-v2-form-store-uJzMhfiC`);
  var o = i(`soul-form-store-5Io3n3Es`);
  var s = i(`form-image-max-count-hDJ2YkGE`);
  function c(e) {
    return R(e).with(`soul`, () => o.a).with(`soul-v2`, () => a.i).with(`soul-cinematic`, () => Ft).with(`soul-cinema-1-5`, () => yr).with(`soul-cinema-1-5-serega`, () => fr).otherwise(() => null);
  }
  function l(e) {
    var t;
    let n = c(e);
    if (n) {
      if (n.isImageReference && n.imageReference) {
        return [n.imageReference];
      } else {
        return [];
      }
    } else if ((t = dt.inputImages) == null) {
      return [];
    } else {
      return t;
    }
  }
  function u() {
    o.a.imageReference = null;
    o.a.isImageReference = false;
    a.i.imageReference = null;
    a.i.isImageReference = false;
    Ft.imageReference = null;
    Ft.isImageReference = false;
    yr.imageReference = null;
    fr.imageReference = null;
    yr.isImageReference = false;
    fr.isImageReference = false;
    dt.inputImages = [];
  }
  function d(e, t) {
    if (t.length !== 0) {
      if (e === `soul`) {
        o.a.imageReference = t[0];
        o.a.isImageReference = true;
        dt.inputImages = t.length > 1 ? t.slice(1) : [];
      } else if (e === `soul-v2`) {
        a.i.imageReference = t[0];
        a.i.isImageReference = true;
        dt.inputImages = t.length > 1 ? t.slice(1) : [];
      } else if (e === `soul-cinematic`) {
        Ft.imageReference = t[0];
        Ft.isImageReference = true;
        dt.inputImages = t.length > 1 ? t.slice(1) : [];
      } else if (e === `soul-cinema-1-5`) {
        yr.imageReference = t[0];
        yr.isImageReference = true;
        dt.inputImages = t.length > 1 ? t.slice(1) : [];
      } else if (e === `soul-cinema-1-5-serega`) {
        fr.imageReference = t[0];
        fr.isImageReference = true;
        dt.inputImages = t.length > 1 ? t.slice(1) : [];
      } else {
        dt.inputImages = t;
        o.a.imageReference = null;
        o.a.isImageReference = false;
        a.i.imageReference = null;
        a.i.isImageReference = false;
      }
    }
  }
  function f(e, t) {
    u();
    d(e, t);
  }
  function p() {
    return (p = n(() => {
      K();
      o.n();
      It();
      a.n();
      Rn();
      Jn();
      ne();
    }))();
  }
  function m(e) {
    var t;
    let n = (t = /\.([a-z0-9]+)$/i.exec(e.split(/[?#]/)[0])) == null || (t = t[1]) == null ? undefined : t.toLowerCase();
    return !n || v.has(n);
  }
  function h(e) {
    y = e;
    return () => {
      if (y === e) {
        y = null;
      }
    };
  }
  function g() {
    return y;
  }
  function _() {
    var e;
    if ((e = y) == null) {
      return b;
    } else {
      return e;
    }
  }
  var v;
  var y;
  var b;
  function x() {
    return (x = n(() => {
      s.r();
      t.t();
      p();
      K();
      v = new Set([`jpg`, `jpeg`, `png`, `webp`]);
      y = null;
      b = {
        add(e, n = (0, t.r)().model) {
          var r;
          if (e.length === 0) {
            return;
          }
          let i = c(n);
          if (i) {
            i.imageReference = e[0];
            i.isImageReference = true;
            return;
          }
          let a = (r = dt.inputImages) == null ? [] : r;
          let o = [...a, ...e.filter(e => !a.some(t => t.id === e.id))];
          dt.inputImages = n ? o.slice(0, (0, s.t)(n)) : o;
        },
        replace(e, t) {
          if (t) {
            f(t, [...e]);
          } else {
            dt.inputImages = [...e];
          }
        }
      };
    }))();
  }
  r(e, {
    a: () => h,
    c: () => p,
    i: () => m,
    n: () => _,
    o: () => l,
    r: () => x,
    s: () => c,
    t: () => g
  });
});
e(`agent-dock-store-fqwagwAu`, e => {
  function t() {
    return Math.max(468, Math.min(720, window.innerHeight - 120));
  }
  function i(e, t) {
    if (e === `agent` || e === `manual`) {
      return e;
    } else {
      return t;
    }
  }
  function a(e, t) {
    var n;
    let r = Kt(e.modeStorageKey);
    let a = Kt(`${e.modeStorageKey}:visit`, {
      session: true
    });
    let o = Ce({
      mode: i(a.get(), i(r.get(), e.defaultMode)),
      expanded: false,
      minimized: (n = e.defaultMinimized) != null && n,
      restoreExpanded: false,
      expandedHeight: 468,
      activity: {
        running: false,
        label: null
      },
      liveRequest: null,
      waitingApprovalIds: [],
      requestIncoming: false,
      failed: false,
      composerFocusRequestedAt: null,
      ...t
    });
    let s = {
      setMode(e) {
        if (o.mode === `manual` && e === `agent`) {
          o.composerFocusRequestedAt = Date.now();
        } else if (e === `manual`) {
          o.composerFocusRequestedAt = null;
        }
        o.mode = e;
        r.set(e);
        a.remove();
      },
      setModeForVisit(e) {
        o.composerFocusRequestedAt = null;
        o.mode = e;
        a.set(e);
      },
      clearComposerFocusRequest() {
        o.composerFocusRequestedAt = null;
      },
      failForVisit() {
        o.failed = true;
        o.composerFocusRequestedAt = null;
      },
      expand() {
        o.expanded = true;
      },
      collapse() {
        o.expanded = false;
      },
      minimize() {
        o.restoreExpanded = o.expanded;
        o.expanded = false;
        o.minimized = true;
      },
      restore(e) {
        var t;
        o.minimized = false;
        o.expanded = (t = e == null ? undefined : e.expanded) == null ? o.restoreExpanded : t;
        o.restoreExpanded = false;
        o.composerFocusRequestedAt = Date.now();
      },
      setExpandedHeight(e) {
        o.expandedHeight = Math.round(Math.min(720, Math.max(468, e)));
      },
      setLiveRequest(e) {
        o.liveRequest = e;
      },
      setApprovalWaiting(e, t) {
        let n = o.waitingApprovalIds;
        let r = n.indexOf(e);
        if (t && r === -1) {
          n.push(e);
        } else if (!t && r !== -1) {
          n.splice(r, 1);
        }
      },
      setRequestIncoming(e) {
        if (o.requestIncoming !== e) {
          o.requestIncoming = e;
        }
      },
      setActivity(e, t) {
        if (o.activity.running !== e || o.activity.label !== t) {
          o.activity = {
            running: e,
            label: t
          };
        }
      }
    };
    let c = null;
    let l = false;
    return {
      id: e.id,
      store: o,
      actions: s,
      shell: {
        register(e) {
          c = e;
          e.setDanger(l);
          return () => {
            if (c === e) {
              c = null;
            }
          };
        },
        animate() {
          if (c != null) {
            c.animate();
          }
        },
        setDanger(e) {
          l = e;
          if (c != null) {
            c.setDanger(e);
          }
        }
      }
    };
  }
  function o(e) {
    return _e(e.store);
  }
  function s(e) {
    let {
      expanded: t,
      liveRequest: n,
      waitingApprovalIds: r
    } = _e(e.store);
    return (t || r.length > 0) && n === null;
  }
  function c(e) {
    let {
      minimized: t,
      liveRequest: n,
      waitingApprovalIds: r
    } = _e(e.store);
    return t && n === null && r.length === 0;
  }
  var l;
  function u() {
    return (u = n(() => {
      ue();
      pe();
      l = `linear-gradient(to bottom, rgba(255, 0, 91, 0.06) 4.69%, rgba(255, 0, 91, 0) 60%)`;
    }))();
  }
  r(e, {
    a: () => s,
    i: () => u,
    n: () => t,
    o: () => c,
    r: () => a,
    s: () => o,
    t: () => l
  });
});
e(`image-agent-dock-store-pXb-Jqll`, e => {
  var t = i(`agent-dock-store-fqwagwAu`);
  function a() {
    return _e(d);
  }
  function o() {
    return (0, t.a)(u);
  }
  var s;
  var c;
  var l;
  var u;
  var d;
  var f;
  function p() {
    return (p = n(() => {
      t.i();
      pe();
      s = 800;
      c = 80;
      l = Kt(`image-agent:placement`);
      u = (0, t.r)({
        id: `image`,
        defaultMode: `agent`,
        modeStorageKey: `image-agent:mode`
      }, {
        placement: l.get() === `panel` ? `panel` : `dock`,
        selectedChatId: undefined,
        selectedChatOwnerId: undefined,
        agentWarmupRequested: false
      });
      d = u.store;
      f = {
        ...u.actions,
        showManualForRecreate() {
          u.actions.setModeForVisit(`manual`);
        },
        moveToPanel() {
          d.placement = `panel`;
          l.set(`panel`);
        },
        returnToDock() {
          d.placement = `dock`;
          d.expanded = false;
          l.set(`dock`);
        },
        selectChat(e, t) {
          d.selectedChatId = e;
          d.selectedChatOwnerId = t;
        },
        requestAgentWarmup() {
          d.agentWarmupRequested ||= true;
        }
      };
    }))();
  }
  r(e, {
    a: () => d,
    c: () => a,
    i: () => f,
    n: () => c,
    o: () => p,
    r: () => u,
    s: () => o,
    t: () => s
  });
});
e(`model-reference-videos-n9JZnpI0`, e => {
  function t(e, t) {
    var n;
    var r;
    return e.slice(0, (n = (r = Ae(t).video) == null ? undefined : r.limit) == null ? 0 : n);
  }
  function i(e, n) {
    return t(e.filter(e => e.role === `video`).map(e => e.data), n);
  }
  function a() {
    return (a = n(() => {
      vt();
    }))();
  }
  r(e, {
    n: () => i,
    r: () => a,
    t: () => t
  });
});
e(`gpt-image-2-6-contract-79e3bd_Q`, e => {
  function t(e, t) {
    let n = ([n, r]) => Math.abs(Math.log(e * r / (t * n)));
    let r = `1:1`;
    for (let [e, t] of Object.entries(f)) {
      if (n(t) < n(f[r])) {
        r = e;
      }
    }
    return r;
  }
  function i(e, t, n) {
    let {
      minArea: r,
      maxArea: i,
      maxSide: a
    } = d.sheet;
    for (let o = 1; o <= n; o++) {
      let s = o * e;
      let c = Math.ceil(n / o) * t;
      let l = s * c;
      if (s <= a && c <= a && l >= r && l <= i) {
        return true;
      }
    }
    return false;
  }
  function a(e, t) {
    let n;
    for (let a = d.frameCount.min; a <= d.frameCount.max; a++) {
      var r;
      if (i(e, t, a)) {
        n = {
          min: (r = n == null ? undefined : n.min) == null ? a : r,
          max: a
        };
      }
    }
    return n;
  }
  function o(e) {
    let [t, n] = e.split(`x`).map(Number);
    return {
      width: t,
      height: n
    };
  }
  function s(e) {
    var t;
    let {
      min: n,
      max: r
    } = d.frameCount;
    if ((t = h[e]) == null) {
      return {
        min: n,
        max: r
      };
    } else {
      return t;
    }
  }
  function c(e, t) {
    let n = s(e);
    if (t < n.min || t > n.max) {
      return n;
    } else {
      return null;
    }
  }
  function l(e, t) {
    let {
      min: n,
      max: r
    } = s(e);
    return {
      size: e,
      frame_count: Math.min(Math.max(t, n), r)
    };
  }
  function u(e, t) {
    return e * t / 1000;
  }
  var d;
  var f;
  var p;
  var m;
  var h;
  function g() {
    return (g = n(() => {
      d = {
        size: `288x288`,
        frameCount: {
          min: 2,
          max: 64,
          step: 1,
          default: 9
        },
        frameDurationMs: {
          min: 20,
          max: 2000,
          step: 10,
          default: 200
        },
        sheet: {
          minArea: 655360,
          maxArea: 8294400,
          maxSide: 3840
        }
      };
      f = {
        "1:1": [1, 1],
        "3:2": [3, 2],
        "2:3": [2, 3],
        "16:9": [16, 9],
        "9:16": [9, 16],
        "4:3": [4, 3],
        "3:4": [3, 4],
        "4:5": [4, 5],
        "5:4": [5, 4],
        "21:9": [21, 9],
        "27:16": [27, 16],
        "16:27": [16, 27],
        "9:8": [9, 8],
        "8:9": [8, 9]
      };
      p = [`288x288`, `384x384`, `512x288`, `288x512`, `512x512`, `768x768`, `1024x1024`];
      m = Object.fromEntries(p.map(e => {
        let {
          width: t,
          height: n
        } = o(e);
        return [e, a(t, n)];
      }));
      h = m;
    }))();
  }
  r(e, {
    a: () => c,
    c: () => u,
    d: () => l,
    i: () => t,
    l: () => i,
    n: () => d,
    o: () => a,
    r: () => p,
    s: () => s,
    t: () => f,
    u: () => g
  });
});
e(`gpt-image-2-6-form-store-IDnkwhmg`, e => {
  var t = i(`gpt-image-2-6-contract-79e3bd_Q`);
  var a;
  function o() {
    return (o = n(() => {
      a = [{
        id: `auto`,
        name: `Auto`,
        nameMsg: {
          id: `R9Khdg`
        }
      }, {
        id: `1:1`,
        name: `1:1`
      }, {
        id: `3:2`,
        name: `3:2`
      }, {
        id: `2:3`,
        name: `2:3`
      }, {
        id: `16:9`,
        name: `16:9`
      }, {
        id: `9:16`,
        name: `9:16`
      }, {
        id: `4:3`,
        name: `4:3`
      }, {
        id: `3:4`,
        name: `3:4`
      }, {
        id: `4:5`,
        name: `4:5`
      }, {
        id: `5:4`,
        name: `5:4`
      }, {
        id: `21:9`,
        name: `21:9`
      }, {
        id: `27:16`,
        name: `27:16`
      }, {
        id: `16:27`,
        name: `16:27`
      }, {
        id: `9:8`,
        name: `9:8`
      }, {
        id: `8:9`,
        name: `8:9`
      }];
    }))();
  }
  var s;
  function l() {
    return (l = n(() => {
      s = [{
        id: `288x288`,
        name: `288 × 288`
      }, {
        id: `384x384`,
        name: `384 × 384`
      }, {
        id: `512x288`,
        name: `512 × 288`
      }, {
        id: `288x512`,
        name: `288 × 512`
      }, {
        id: `512x512`,
        name: `512 × 512`
      }, {
        id: `768x768`,
        name: `768 × 768`
      }, {
        id: `1024x1024`,
        name: `1024 × 1024`
      }];
    }))();
  }
  var u;
  function d() {
    return (d = n(() => {
      u = [{
        id: `png`,
        name: `PNG`,
        descriptionMsg: {
          id: `gsJGmB`
        }
      }, {
        id: `gif`,
        name: `GIF`,
        descriptionMsg: {
          id: `gtfeTa`
        }
      }, {
        id: `svg`,
        name: `SVG`,
        descriptionMsg: {
          id: `RpW6bH`
        }
      }];
    }))();
  }
  var f;
  function p() {
    return (p = n(() => {
      f = [{
        id: `auto`,
        name: `Auto`,
        nameMsg: {
          id: `GXuAJM`
        },
        descriptionMsg: {
          id: `LUXPqc`
        }
      }, {
        id: `low`,
        name: `Low`,
        nameMsg: {
          id: `pK22hD`
        },
        descriptionMsg: {
          id: `nFUgho`
        }
      }, {
        id: `medium`,
        name: `Medium`,
        nameMsg: {
          id: `N0tzsG`
        },
        descriptionMsg: {
          id: `r8e1m6`
        }
      }, {
        id: `high`,
        name: `High`,
        nameMsg: {
          id: `JJSF_k`
        },
        descriptionMsg: {
          id: `L0YsRO`
        }
      }, {
        id: `xhigh`,
        name: `Extra High`,
        nameMsg: {
          id: `pvhkvF`
        },
        descriptionMsg: {
          id: `OtEdKv`
        }
      }, {
        id: `max`,
        name: `Max`,
        nameMsg: {
          id: `eseJbh`
        },
        descriptionMsg: {
          id: `UuM0nf`
        }
      }];
    }))();
  }
  var m;
  function h() {
    return (h = n(() => {
      m = [{
        id: `1k`,
        name: `1K`,
        description: `1024px`
      }, {
        id: `2k`,
        name: `2K`,
        description: `2048px`
      }, {
        id: `4k`,
        name: `4K`,
        description: `4096px`
      }];
    }))();
  }
  function g(e, t) {
    if (e === `gif`) {
      return `1k`;
    } else {
      return t;
    }
  }
  function _({
    output_format: e,
    size: n,
    frame_count: r,
    frame_duration_ms: i
  }) {
    if (e !== `gif`) {
      return {
        output_format: e
      };
    }
    let [a, o] = n.split(`x`).map(Number);
    return {
      output_format: e,
      size: n,
      width: a,
      height: o,
      aspect_ratio: (0, t.i)(a, o),
      resolution: `1k`,
      frame_count: r,
      frame_duration_ms: i
    };
  }
  function v(e) {
    let [n, r] = e.split(`x`).map(Number);
    return (0, t.i)(n, r);
  }
  function y({
    output_format: e,
    size: n,
    frame_count: r,
    imageCount: i,
    prompt: a
  }) {
    if (e === `svg` && (i > 0 || ti(a).length > 0)) {
      return {
        toastId: `gpt-image-2-6-svg-references`,
        message: c._({
          id: `3ouDik`
        })
      };
    }
    let o = e === `gif` && n && r !== undefined && (0, t.a)(n, r);
    if (o) {
      return {
        toastId: `gpt-image-2-6-gif-frames`,
        message: c._({
          id: `EBFUSY`,
          values: {
            0: o.min,
            1: o.max
          }
        })
      };
    } else {
      return null;
    }
  }
  function b() {
    return (b = n(() => {
      gr();
      t.u();
      F();
    }))();
  }
  function x(e, {
    min: t,
    max: n,
    step: r,
    default: i
  }) {
    if (typeof e == `number` && Number.isInteger(e) && e >= t && e <= n && e % r === 0) {
      return e;
    } else {
      return i;
    }
  }
  function S(e = {}) {
    let n = e == null ? {} : e;
    let r = $e(n == null ? undefined : n.size, s, t.n.size);
    return {
      batch_size: ze(n == null ? undefined : n.batch_size, br.batchSizeLimit),
      aspect_ratio: $e(n == null ? undefined : n.aspect_ratio, a, `auto`),
      background: $e(n == null ? undefined : n.background, Ze, `auto`),
      output_format: $e(n == null ? undefined : n.output_format, u, `png`),
      size: r,
      frame_count: x(n == null ? undefined : n.frame_count, t.n.frameCount),
      frame_duration_ms: x(n == null ? undefined : n.frame_duration_ms, t.n.frameDurationMs),
      use_unlimited: false,
      quality: $e(n == null ? undefined : n.quality, f, `high`),
      resolution: $e(n == null ? undefined : n.resolution, m, `2k`)
    };
  }
  function C(e) {
    return rr.some(({
      imageModel: t
    }) => t === e);
  }
  function w(e) {
    let n = {
      ...L(k),
      ...e
    };
    return {
      batch_size: n.batch_size || 1,
      aspect_ratio: n.aspect_ratio || `auto`,
      quality: n.quality || `high`,
      resolution: n.resolution || `2k`,
      background: n.background || `auto`,
      output_format: n.output_format || `png`,
      size: n.size || t.n.size,
      frame_count: n.frame_count || t.n.frameCount.default,
      frame_duration_ms: n.frame_duration_ms || t.n.frameDurationMs.default,
      use_unlim: n.use_unlimited || false
    };
  }
  function T(e) {
    if (e.batch_size !== undefined) {
      k.batch_size = e.batch_size;
    }
    if (e.aspect_ratio !== undefined) {
      k.aspect_ratio = e.aspect_ratio;
    }
    if (e.use_unlimited !== undefined) {
      k.use_unlimited = e.use_unlimited;
    }
    if (e.quality !== undefined) {
      k.quality = e.quality;
    }
    if (e.background !== undefined) {
      k.background = e.background;
    }
    if (e.output_format !== undefined) {
      k.output_format = e.output_format;
    }
    if (e.size !== undefined) {
      k.size = e.size;
    }
    if (e.frame_count !== undefined) {
      k.frame_count = e.frame_count;
    }
    if (e.frame_duration_ms !== undefined) {
      k.frame_duration_ms = e.frame_duration_ms;
    }
    if (e.resolution !== undefined) {
      k.resolution = e.resolution;
    }
  }
  function E(e) {
    try {
      var t;
      var n;
      var r;
      var i;
      if (!e || typeof e != `object` || Array.isArray(e)) {
        return;
      }
      W.setFormState(q({
        prompt: e.prompt,
        inputImages: (t = e.medias) == null ? undefined : t.map(e => e.data).filter(Boolean)
      }));
      O.setFormState(S({
        background: e.background,
        output_format: e.output_format,
        ...(e.output_format === `gif` ? {
          size: e.size,
          frame_count: e.frame_count,
          frame_duration_ms: e.frame_duration_ms
        } : {}),
        batch_size: e.batch_size,
        aspect_ratio: e.output_format === `gif` && e.size ? v(e.size) : (n = e.aspect_ratio) == null ? `1:1` : n,
        quality: (r = e.quality) == null ? `low` : r,
        resolution: (i = e.resolution) == null ? `1k` : i
      }));
    } catch (e) {
      console.error(`cannot recreate GPT Image 2.6 form`, e);
    }
  }
  function D(e, t) {
    let n = er(e);
    if (n) {
      E(t);
    }
    return n;
  }
  var O;
  var k;
  function A() {
    return (A = n(() => {
      Fe();
      Be();
      G();
      K();
      et();
      t.u();
      ue();
      o();
      l();
      d();
      p();
      h();
      Ar();
      b();
      Vn();
      O = H(U({
        formId: `hf:gpt-image-2-6-image-form:v2`,
        createFormFn: S,
        persistHydratedForm: true
      }));
      k = O.store;
      for (let {
        imageModel: e
      } of rr) {
        We(e, k, e => e.output_format === `svg` ? 0 : br.imagesCountLimit);
      }
    }))();
  }
  r(e, {
    _: () => s,
    a: () => T,
    b: () => o,
    c: () => g,
    d: () => m,
    f: () => h,
    g: () => d,
    h: () => u,
    i: () => D,
    l: () => y,
    m: () => p,
    n: () => k,
    o: () => C,
    p: () => f,
    r: () => A,
    s: () => _,
    t: () => w,
    u: () => b,
    v: () => l,
    y: () => a
  });
});
e(`ideogram-4-5-precise-edit-quality-v8ttzyFe`, e => {
  var t;
  function i() {
    return (i = n(() => {
      t = [{
        id: `very_low`,
        name: `Very low`,
        nameMsg: {
          id: `ssuvew`
        }
      }, {
        id: `low`,
        name: `Low`,
        nameMsg: {
          id: `pK22hD`
        }
      }, {
        id: `medium`,
        name: `Medium`,
        nameMsg: {
          id: `N0tzsG`
        }
      }, {
        id: `high`,
        name: `High`,
        nameMsg: {
          id: `JJSF_k`
        }
      }];
    }))();
  }
  r(e, {
    n: () => i,
    t: () => t
  });
});
e(`ideogram-4-5-precise-edit-form-store-bru3iGHH`, e => {
  var t = i(`ideogram-4-5-precise-edit-quality-v8ttzyFe`);
  function a(e) {
    return `${e.yMin},${e.xMin},${e.yMax},${e.xMax}`;
  }
  function o(e) {
    let t = e == null ? undefined : e.width;
    let n = e == null ? undefined : e.height;
    if (t && n && t > 0 && n > 0) {
      return {
        width: t,
        height: n
      };
    } else {
      return null;
    }
  }
  function s(e) {
    return e.width >= g && e.height >= g;
  }
  function l(e, t) {
    let n = e;
    let r = t;
    if (n > _ * r) {
      n = _ * r;
    }
    if (r > _ * n) {
      r = _ * n;
    }
    if (n * r > v) {
      let e = Math.sqrt(v / (n * r));
      n *= e;
      r *= e;
    }
    n = Math.floor(n);
    r = Math.floor(r);
    return {
      width: Math.min(n, _ * r),
      height: Math.min(r, _ * n)
    };
  }
  function u(e) {
    let t = l(bn(Math.round(e.width / 2), Math.min(g, e.width), e.width), bn(Math.round(e.height / 2), Math.min(g, e.height), e.height));
    let n = Math.floor((e.width - t.width) / 2);
    let r = Math.floor((e.height - t.height) / 2);
    return {
      xMin: n,
      yMin: r,
      xMax: n + t.width,
      yMax: r + t.height
    };
  }
  function d(e) {
    return {
      left: e.xMin,
      top: e.yMin,
      ...Ei(e)
    };
  }
  function f(e, t) {
    return {
      min: Math.max(g, Math.ceil(e / _)),
      max: Math.min(t, _ * e, Math.floor(v / e))
    };
  }
  function p(e, t, n, r) {
    let {
      width: i,
      height: a
    } = Ei(e);
    let o = bn(Math.round(n), 0, t.width - i);
    let s = bn(Math.round(r), 0, t.height - a);
    return {
      xMin: o,
      yMin: s,
      xMax: o + i,
      yMax: s + a
    };
  }
  function m(e, t, n) {
    let r = Ei(t);
    let i = (e, t) => Math.abs(e - t) > y;
    if (!i(e.width, r.width) && !i(e.height, r.height)) {
      return p(t, n, e.left, e.top);
    }
    let a = i(e.left, t.xMin);
    let o = !a && i(e.left + e.width, t.xMax);
    let s = i(e.top, t.yMin);
    let c = !s && i(e.top + e.height, t.yMax);
    let u = a || o;
    let d = s || c;
    let m = a ? t.xMax : n.width - t.xMin;
    let h = s ? t.yMax : n.height - t.yMin;
    let _ = r.width;
    let v = r.height;
    if (u && d) {
      let t = l(Math.min(e.width, m), Math.min(e.height, h));
      _ = Math.max(t.width, g);
      v = Math.max(t.height, g);
    } else if (u) {
      let t = f(v, m);
      _ = bn(Math.round(e.width), t.min, t.max);
    } else if (d) {
      let t = f(_, h);
      v = bn(Math.round(e.height), t.min, t.max);
    }
    let b = {
      xMin: a ? t.xMax - _ : t.xMin,
      yMin: s ? t.yMax - v : t.yMin,
      xMax: a ? t.xMax : t.xMin + _,
      yMax: s ? t.yMax : t.yMin + v
    };
    if (Ji(b, n)) {
      return t;
    } else {
      return b;
    }
  }
  function h(e) {
    let t = Math.round(e.width);
    let n = Math.round(e.height);
    if (Math.min(t, n) < g) {
      return `min-side`;
    } else if (Math.max(t, n) > _ * Math.min(t, n)) {
      return `aspect`;
    } else if (t * n > v) {
      return `area`;
    } else {
      return null;
    }
  }
  var g;
  var _;
  var v;
  var y;
  function b() {
    return (b = n(() => {
      Ni();
      ({
        minSide: g,
        maxAspect: _,
        maxArea: v
      } = Di);
      y = 0.000001;
    }))();
  }
  function x(e, t) {
    return {
      context_window: a(t),
      context_window_image_id: e
    };
  }
  function S(e) {
    let t = o(e);
    let n = !!t && !s(t);
    return [{
      id: C.wholeImage,
      name: `Whole image`,
      nameMsg: {
        id: `FjHJvK`
      },
      descriptionMsg: {
        id: `nsmC_S`
      },
      disabled: false
    }, {
      id: C.selectArea,
      name: `Select area`,
      nameMsg: {
        id: `w1JjUe`
      },
      descriptionMsg: e ? n ? {
        id: `z9cviR`
      } : {
        id: `Q_Q1PI`
      } : {
        id: `mhbed5`
      },
      disabled: !e || n
    }];
  }
  var C;
  var w;
  function T() {
    return (T = n(() => {
      Ni();
      b();
      C = {
        wholeImage: Mi,
        selectArea: `area`
      };
      w = {
        context_window: Mi,
        context_window_image_id: null
      };
    }))();
  }
  function E(e) {
    return e.map((e, t) => t === 0 ? {
      role: `image`,
      data: e
    } : {
      role: `reference_image`,
      data: e
    });
  }
  function D(e) {
    return hr.inputImageItems(e == null ? [] : e).map(e => e.data).filter(Boolean);
  }
  function O() {
    return (O = n(() => {
      $r();
    }))();
  }
  function k(e) {
    let t = typeof e == `string` ? yi(e) : null;
    if (t && !Ji(t)) {
      return a(t);
    } else {
      return Mi;
    }
  }
  function A(e = {}) {
    var n;
    let r = k(e == null ? undefined : e.context_window);
    return {
      batch_size: ze(e == null ? undefined : e.batch_size, Pi.batchSizeLimit),
      quality: $e(e == null ? undefined : e.quality, t.t, `medium`),
      context_window: r,
      context_window_image_id: r === `none` || (n = e == null ? undefined : e.context_window_image_id) == null ? null : n
    };
  }
  function j() {
    var e;
    let t = L(I);
    return {
      batch_size: t.batch_size || 1,
      quality: t.quality || `medium`,
      context_window: t.context_window || `none`,
      context_window_image_id: (e = t.context_window_image_id) == null ? null : e
    };
  }
  function M(e) {
    let t = A({
      ...L(I),
      ...e
    });
    Object.assign(I, t);
  }
  function ee(e, t) {
    M(x(e, t));
  }
  function N() {
    M(w);
  }
  function P(e) {
    var t;
    var n;
    if (!e || typeof e != `object` || Array.isArray(e)) {
      return;
    }
    let r = q({
      prompt: e.prompt,
      inputImages: D(e.medias)
    });
    W.setFormState(r);
    let i = (t = r.inputImages) == null || (t = t[0]) == null ? undefined : t.id;
    let a = !!i && i === ((n = e.medias) == null || (n = n.find(e => e.role === `image`)) == null || (n = n.data) == null ? undefined : n.id);
    te.setFormState(A({
      batch_size: e.batch_size,
      quality: e.quality,
      context_window: a ? e.context_window : Mi,
      context_window_image_id: a ? i : null
    }));
    if (e.context_window === `auto`) {
      oe.warning(c._({
        id: `BwcvOr`
      }), {
        toastId: `ideogram-4-5-precise-edit-area`
      });
    }
  }
  var te;
  var I;
  function R() {
    return (R = n(() => {
      G();
      K();
      et();
      F();
      ce();
      ue();
      t.n();
      T();
      Ni();
      b();
      O();
      te = H(U({
        formId: `hf:ideogram-4-5-precise-edit-form`,
        createFormFn: A,
        persistHydratedForm: true
      }));
      I = te.store;
    }))();
  }
  r(e, {
    _: () => d,
    a: () => P,
    b: () => o,
    c: () => O,
    d: () => w,
    f: () => x,
    g: () => m,
    h: () => s,
    i: () => R,
    l: () => E,
    m: () => T,
    n: () => j,
    o: () => ee,
    p: () => S,
    r: () => I,
    s: () => M,
    t: () => N,
    u: () => C,
    v: () => h,
    x: () => b,
    y: () => u
  });
});
e(`model-type-gXkUlU2x`, e => {
  function t(e) {
    return !!e && d.includes(e);
  }
  function i(e) {
    return f[e];
  }
  function a(e) {
    return !!e && Object.prototype.hasOwnProperty.call(p, e);
  }
  function o(e) {
    let n = typeof (e == null ? undefined : e.model_type) == `string` ? e.model_type : null;
    if (a(n)) {
      return p[n];
    }
    let r = typeof (e == null ? undefined : e.model) == `string` ? e.model : null;
    if (t(r)) {
      return r;
    } else {
      return null;
    }
  }
  function s(e) {
    let t = f[e];
    return t === `utility` || t === `utility_vector`;
  }
  function c(e) {
    let t = f[e];
    return t === `vector` || t === `utility_vector`;
  }
  function l(e) {
    if (s(e)) {
      return `recraft-v4-1-utility`;
    } else {
      return `recraft-v4-1`;
    }
  }
  function u(e, t) {
    if (s(e)) {
      if (t) {
        return `recraft-v4-1-utility-vector`;
      } else {
        return `recraft-v4-1-utility`;
      }
    } else if (t) {
      return `recraft-v4-1-vector`;
    } else {
      return `recraft-v4-1`;
    }
  }
  var d;
  var f;
  var p;
  function m() {
    return (m = n(() => {
      d = [`recraft-v4-1`, `recraft-v4-1-vector`, `recraft-v4-1-utility`, `recraft-v4-1-utility-vector`];
      f = {
        "recraft-v4-1": `standard`,
        "recraft-v4-1-vector": `vector`,
        "recraft-v4-1-utility": `utility`,
        "recraft-v4-1-utility-vector": `utility_vector`
      };
      p = {
        standard: `recraft-v4-1`,
        vector: `recraft-v4-1-vector`,
        utility: `recraft-v4-1-utility`,
        utility_vector: `recraft-v4-1-utility-vector`
      };
    }))();
  }
  r(e, {
    a: () => t,
    i: () => m,
    n: () => o,
    o: () => c,
    r: () => i,
    s: () => u,
    t: () => l
  });
});
e(`grok-image-aspect-ratio-S93_2FzV`, e => {
  var t;
  function i() {
    return (i = n(() => {
      t = [{
        id: `auto`,
        name: `Auto`,
        nameMsg: {
          id: `R9Khdg`
        }
      }, {
        id: `1:1`,
        name: `1:1`
      }, {
        id: `16:9`,
        name: `16:9`
      }, {
        id: `9:16`,
        name: `9:16`
      }, {
        id: `4:3`,
        name: `4:3`
      }, {
        id: `3:4`,
        name: `3:4`
      }, {
        id: `3:2`,
        name: `3:2`
      }, {
        id: `2:3`,
        name: `2:3`
      }, {
        id: `2:1`,
        name: `2:1`
      }, {
        id: `1:2`,
        name: `1:2`
      }];
    }))();
  }
  r(e, {
    n: () => i,
    t: () => t
  });
});
e(`grok-image-form-store-ng8GNKju`, e => {
  var t = i(`grok-image-aspect-ratio-S93_2FzV`);
  function a(e = {}) {
    var n;
    var r;
    let i = e == null ? {} : e;
    return {
      batch_size: (n = i.batch_size) == null ? 1 : n,
      aspect_ratio: $e(i.aspect_ratio, t.t, `auto`),
      resolution: (r = i.resolution) == null ? `1k` : r,
      mode: fa(i.mode),
      use_unlimited: false
    };
  }
  function o() {
    let e = L(u);
    return {
      batch_size: e.batch_size || 1,
      aspect_ratio: $e(e.aspect_ratio, t.t, `auto`),
      resolution: e.resolution || `1k`,
      mode: fa(e.mode),
      use_unlim: e.use_unlimited || false
    };
  }
  function s(e) {
    if (e.batch_size !== undefined) {
      u.batch_size = e.batch_size;
    }
    if (e.aspect_ratio !== undefined) {
      u.aspect_ratio = $e(e.aspect_ratio, t.t, `auto`);
    }
    if (e.resolution !== undefined) {
      u.resolution = e.resolution;
    }
    if (e.mode !== undefined) {
      u.mode = fa(e.mode);
    }
    if (e.use_unlimited !== undefined) {
      u.use_unlimited = e.use_unlimited;
    }
  }
  function c(e) {
    try {
      var t;
      if (!e || typeof e != `object` || Array.isArray(e)) {
        return;
      }
      W.setFormState(q({
        prompt: e.prompt,
        inputImages: (t = e.medias) == null ? undefined : t.map(e => e.data).filter(Boolean)
      }));
      l.setFormState(a({
        batch_size: e.batch_size,
        aspect_ratio: e.aspect_ratio,
        resolution: e.resolution,
        mode: e.mode
      }));
    } catch (e) {
      console.error(`cannot recreate grok image form`, e);
    }
  }
  var l;
  var u;
  function d() {
    return (d = n(() => {
      G();
      K();
      et();
      ue();
      t.n();
      da();
      l = H(U({
        formId: `hf:grok-image-form`,
        createFormFn: a,
        persistHydratedForm: true
      }));
      u = l.store;
    }))();
  }
  r(e, {
    a: () => s,
    i: () => c,
    n: () => u,
    r: () => d,
    t: () => o
  });
});
e(`color-palette-limit-yaXf0hKg`, e => {
  function t(e) {
    return _.test(e);
  }
  function i(e, t) {
    return Math.floor(Math.random() * (t - e + 1)) + e;
  }
  function a() {
    return `#${i(0, 16777215).toString(16).padStart(6, `0`).toUpperCase()}`;
  }
  function o() {
    return `palette-${Math.random().toString(36).slice(2, 10)}`;
  }
  function s(e = 12) {
    let t = Math.max(1, e);
    let n = i(Math.min(2, t), t);
    return {
      id: o(),
      colors: Array.from({
        length: n
      }, a),
      backgroundColor: null
    };
  }
  function c(e = 4, t = 12) {
    return Array.from({
      length: e
    }, () => s(t));
  }
  function l() {
    return {
      id: o(),
      colors: [g],
      backgroundColor: null
    };
  }
  function u(e, t = 12) {
    return e.colors.length < t;
  }
  function d(e, t = g, n = 12) {
    if (u(e, n)) {
      return {
        ...e,
        colors: [...e.colors, t]
      };
    } else {
      return e;
    }
  }
  function f(e, t) {
    return {
      ...e,
      colors: e.colors.filter((e, n) => n !== t)
    };
  }
  function p(e, t, n) {
    return {
      ...e,
      colors: e.colors.map((e, r) => r === t ? n : e)
    };
  }
  function m(e, t) {
    return {
      ...e,
      backgroundColor: t
    };
  }
  function h(e, n = 12) {
    return e.colors.length >= 1 && e.colors.length <= n && e.colors.every(t) && (e.backgroundColor === undefined || e.backgroundColor === null || t(e.backgroundColor));
  }
  var g;
  var _;
  function v() {
    return (v = n(() => {
      g = `#FFFFFF`;
      _ = /^#[0-9a-f]{6}$/i;
    }))();
  }
  function y(e) {
    return e.slice(0, 10);
  }
  function b() {
    return (b = n(() => {}))();
  }
  r(e, {
    a: () => l,
    c: () => v,
    d: () => f,
    f: () => m,
    i: () => u,
    l: () => t,
    n: () => y,
    o: () => o,
    p: () => p,
    r: () => d,
    s: () => c,
    t: () => b,
    u: () => h
  });
});
e(`color-palette-store-TiPqh8_y`, e => {
  var t = i(`color-palette-limit-yaXf0hKg`);
  function a(e, n = {}, r = {}) {
    var i;
    var a;
    let l = typeof e == `string` ? e : null;
    let u = typeof e == `string` ? n : e == null ? {} : e;
    let d = (i = r.maxColors) == null ? 12 : i;
    let f = l ? U({
      formId: l,
      createFormFn: e => o(e, d)
    }) : null;
    let p = Ce((a = f == null ? undefined : f.initForm()) == null ? o(u, d) : a);
    function m() {
      if (f != null) {
        f.updateForm({
          draft: c(p.draft),
          saved: p.saved.map(c),
          randoms: p.randoms.map(c),
          selectedId: p.selectedId,
          selectedSourceId: p.selectedSourceId
        });
      }
    }
    function h(e) {
      var t;
      var n;
      if (e) {
        if (e === p.draft.id) {
          return p.draft;
        } else if ((t = (n = p.saved.find(t => t.id === e)) == null ? p.randoms.find(t => t.id === e) : n) == null) {
          return null;
        } else {
          return t;
        }
      } else {
        return null;
      }
    }
    function g() {
      return h(p.selectedId);
    }
    return {
      state: p,
      maxColors: d,
      getSelected: g,
      addDraftColor(e) {
        p.draft = (0, t.r)(p.draft, e, d);
        p.selectedId = p.draft.id;
        p.selectedSourceId = null;
        m();
      },
      updateDraftColor(e, n) {
        p.draft = (0, t.p)(p.draft, e, n);
        p.selectedId = p.draft.id;
        p.selectedSourceId = null;
        m();
      },
      removeDraftColor(e) {
        p.draft = (0, t.d)(p.draft, e);
        p.selectedId = p.draft.id;
        p.selectedSourceId = null;
        m();
      },
      setDraftBackground(e) {
        p.draft = (0, t.f)(p.draft, e);
        p.selectedId = p.draft.id;
        p.selectedSourceId = null;
        m();
      },
      saveDraft() {
        if (!(0, t.u)(p.draft, d)) {
          return null;
        }
        let e = {
          id: (0, t.o)(),
          colors: [...p.draft.colors],
          backgroundColor: p.draft.backgroundColor
        };
        p.saved.unshift(e);
        p.selectedId = e.id;
        p.selectedSourceId = null;
        m();
        return e;
      },
      deleteSaved(e) {
        p.saved = p.saved.filter(t => t.id !== e);
        if (p.selectedId === e) {
          p.selectedId = p.draft.id;
          p.selectedSourceId = null;
        }
        m();
      },
      generateRandom() {
        p.randoms = (0, t.s)(4, d);
        if (!h(p.selectedId)) {
          p.selectedId = null;
          p.selectedSourceId = null;
        }
        m();
        return p.randoms;
      },
      select(e) {
        let t = h(e);
        if (t) {
          p.draft = {
            ...p.draft,
            colors: [...t.colors],
            backgroundColor: t.backgroundColor
          };
          p.selectedId = e;
          p.selectedSourceId = null;
          m();
        }
      },
      setSelectedValue(e, n = null) {
        let r = e ? s({
          id: p.draft.id,
          ...e
        }, d) : null;
        if (r) {
          p.draft = {
            ...p.draft,
            colors: [...r.colors],
            backgroundColor: r.backgroundColor
          };
          p.selectedId = p.draft.id;
          p.selectedSourceId = n;
          m();
        } else {
          p.draft = (0, t.a)();
          p.selectedId = null;
          p.selectedSourceId = null;
          m();
        }
      },
      isSavedSelected() {
        return p.saved.some(e => e.id === p.selectedId);
      },
      reset() {
        p.draft = (0, t.a)();
        p.saved = [];
        p.randoms = [];
        p.selectedId = null;
        p.selectedSourceId = null;
        m();
      }
    };
  }
  function o(e = {}, n = 12) {
    var r;
    var i;
    var a;
    var o;
    var c;
    let u = e.draft ? (r = s(e.draft, n)) == null ? (0, t.a)() : r : (0, t.a)();
    let d = (i = (a = e.saved) == null ? undefined : a.map(e => s(e, n)).filter(e => !!e)) == null ? [] : i;
    let f = (o = (c = e.randoms) == null ? undefined : c.map(e => s(e, n)).filter(e => !!e)) == null ? [] : o;
    let p = e.selectedId && l(e.selectedId, u, d, f) ? e.selectedId : null;
    return {
      draft: u,
      saved: d,
      randoms: f,
      selectedId: p,
      selectedSourceId: p && typeof e.selectedSourceId == `string` ? e.selectedSourceId : null
    };
  }
  function s(e, n) {
    let r = {
      ...e,
      colors: Array.isArray(e.colors) ? e.colors.slice(0, n) : []
    };
    if ((0, t.u)(r, n)) {
      return c(r);
    } else {
      return null;
    }
  }
  function c(e) {
    return {
      id: e.id,
      colors: [...e.colors],
      backgroundColor: e.backgroundColor
    };
  }
  function l(e, t, n, r) {
    return e === t.id || n.some(t => t.id === e) || r.some(t => t.id === e);
  }
  function u() {
    return (u = n(() => {
      G();
      ue();
      t.c();
    }))();
  }
  var d;
  function f() {
    return (f = n(() => {
      u();
      t.t();
      d = a(`hf:recraft-v4-1-color-palette`, {}, {
        maxColors: 10
      });
    }))();
  }
  r(e, {
    n: () => d,
    t: () => f
  });
});
e(`recraft-v4-1-form-store-dSe57qqO`, e => {
  var t = i(`color-palette-limit-yaXf0hKg`);
  var a = i(`color-palette-store-TiPqh8_y`);
  function o(e) {
    if (d.has(e == null ? `` : e)) {
      return e;
    } else {
      return `1:1`;
    }
  }
  function s(e = {}) {
    var n;
    var r;
    var i;
    var a;
    return {
      batch_size: (n = e.batch_size) == null ? 1 : n,
      aspect_ratio: o(e.aspect_ratio),
      resolution: (r = e.resolution) == null ? `1k` : r,
      use_unlimited: (i = e.use_unlimited) != null && i,
      colors: Array.isArray(e.colors) ? (0, t.n)(e.colors) : [],
      background_color: (a = e.background_color) == null ? null : a
    };
  }
  function c() {
    var e;
    var n;
    let r = L(p);
    let i = a.n.getSelected();
    let s = i ? i.colors : r.colors;
    return {
      batch_size: r.batch_size || 1,
      aspect_ratio: o(r.aspect_ratio),
      resolution: r.resolution || `1k`,
      use_unlim: r.use_unlimited || false,
      colors: (0, t.n)(s),
      background_color: i ? (e = i.backgroundColor) == null ? null : e : (n = r.background_color) == null ? null : n
    };
  }
  function l(e) {
    if (e.batch_size !== undefined) {
      p.batch_size = e.batch_size;
    }
    if (e.aspect_ratio !== undefined) {
      p.aspect_ratio = o(e.aspect_ratio);
    }
    if (e.resolution !== undefined) {
      p.resolution = e.resolution;
    }
    if (e.use_unlimited !== undefined) {
      p.use_unlimited = e.use_unlimited;
    }
    if (e.colors !== undefined) {
      p.colors = (0, t.n)(e.colors);
    }
    if (e.background_color !== undefined) {
      p.background_color = e.background_color;
    }
  }
  function u(e) {
    try {
      var n;
      if (!e || typeof e != `object` || Array.isArray(e)) {
        return;
      }
      W.setFormState(Re({
        prompt: e.prompt
      }));
      let r = Array.isArray(e.colors) ? (0, t.n)(e.colors) : [];
      let i = (n = e.background_color) == null ? null : n;
      f.setFormState(s({
        batch_size: e.batch_size,
        aspect_ratio: e.aspect_ratio,
        resolution: e.resolution,
        colors: r,
        background_color: i
      }));
      a.n.setSelectedValue(r.length ? {
        colors: r,
        backgroundColor: i
      } : null);
    } catch (e) {
      console.error(`cannot recreate recraft v4.1 form`, e);
    }
  }
  var d;
  var f;
  var p;
  function m() {
    return (m = n(() => {
      G();
      K();
      ue();
      t.t();
      a.t();
      d = new Set([`1:1`, `3:4`, `4:3`, `4:5`, `5:4`, `3:2`, `2:3`, `16:9`, `9:16`]);
      f = H(U({
        formId: `hf:recraft-v4-1-form`,
        createFormFn: s
      }));
      p = f.store;
    }))();
  }
  r(e, {
    a: () => l,
    i: () => u,
    n: () => m,
    r: () => p,
    t: () => c
  });
});
e(`recraft-v4-styles-form-store-VMnK_YHn`, e => {
  function t(e = {}) {
    var t;
    var n;
    var r;
    var i;
    var a;
    return {
      batch_size: (t = e.batch_size) == null ? 1 : t,
      aspect_ratio: (n = e.aspect_ratio) == null ? `1:1` : n,
      resolution: (r = e.resolution) == null ? `1k` : r,
      style_match: (i = e.style_match) == null ? `precise` : i,
      style_id: (a = e.style_id) == null ? null : a
    };
  }
  function i() {
    let e = L(c);
    return {
      batch_size: e.batch_size || 1,
      aspect_ratio: e.aspect_ratio || `1:1`,
      resolution: e.resolution || `1k`,
      style_match: e.style_match || `precise`,
      style_id: e.style_id || null
    };
  }
  function a(e) {
    if (e.batch_size !== undefined) {
      c.batch_size = e.batch_size;
    }
    if (e.aspect_ratio !== undefined) {
      c.aspect_ratio = e.aspect_ratio;
    }
    if (e.resolution !== undefined) {
      c.resolution = e.resolution;
    }
    if (e.style_match !== undefined) {
      c.style_match = e.style_match;
    }
    if (e.style_id !== undefined) {
      c.style_id = e.style_id;
    }
  }
  function o(e) {
    if (e && typeof e == `object` && !Array.isArray(e)) {
      W.setFormState(q({
        prompt: e.prompt,
        inputImages: e.input_images
      }));
      s.setFormState(t(e));
    }
  }
  var s;
  var c;
  function l() {
    return (l = n(() => {
      G();
      K();
      et();
      ue();
      s = H(U({
        formId: `hf:recraft-v4-styles-form`,
        createFormFn: t
      }));
      c = s.store;
    }))();
  }
  r(e, {
    a: () => a,
    i: () => o,
    n: () => l,
    r: () => c,
    t: () => i
  });
});
e(`gpt-image-2-5-model-FxNLrAdK`, e => {
  function t(e) {
    if ((e == null ? undefined : e.model) === `sunburst`) {
      return `gpt-image-2-5-sunburst`;
    } else {
      return `gpt-image-2-5-flare`;
    }
  }
  function i(e) {
    if ((e == null ? undefined : e.model) === `sunburst`) {
      return Un;
    } else {
      return Xr;
    }
  }
  function a() {
    return (a = n(() => {
      cr();
      pr();
    }))();
  }
  r(e, {
    n: () => i,
    r: () => a,
    t: () => t
  });
});
e(`image-model-mapping-DY1JEANF`, e => {
  var t = i(`model-type-gXkUlU2x`);
  var a = i(`gpt-image-2-5-model-FxNLrAdK`);
  function o(e) {
    return l.includes(e == null ? `` : e);
  }
  function s(e) {
    if (e === `ideogram-vector-vectorize`) {
      return `vectorize`;
    } else {
      return `generate`;
    }
  }
  function c(e) {
    if ((e == null ? undefined : e.operation) === `vectorize`) {
      return `ideogram-vector-vectorize`;
    } else {
      return `ideogram-vector`;
    }
  }
  var l;
  function u() {
    return (u = n(() => {
      l = [`ideogram-vector`, `ideogram-vector-vectorize`];
    }))();
  }
  function d(e) {
    if (e) {
      return f[e];
    } else {
      return `face_swap`;
    }
  }
  var f;
  function p() {
    return (p = n(() => {
      f = {
        character: `character_swap`,
        face: `face_swap`
      };
    }))();
  }
  function m(e) {
    return g.has(e);
  }
  function h(e) {
    if (e.jobSetType === $.GPT_IMAGE_2_5) {
      return (0, a.t)(e.rawParams);
    }
    if (e.jobSetType === `flux_kontext` && e.rawParams.multi_ref) {
      return `multi`;
    }
    if (e.jobSetType === `flux_2`) {
      if (e.rawParams.model === `flex`) {
        return `flux-flex`;
      } else if (e.rawParams.model === `max`) {
        return `flux-max`;
      } else {
        return `flux_2`;
      }
    }
    if (e.jobSetType === $.KEYFRAMES_FACESWAP) {
      return _[d(e.rawParams.swap_mode)];
    }
    if (e.jobSetType === $.RECRAFT_V4_1) {
      var n;
      if ((n = (0, t.n)(e.rawParams)) == null) {
        return `recraft-v4-1`;
      } else {
        return n;
      }
    }
    if (e.jobSetType === $.IDEOGRAM_VECTOR) {
      return c(e.rawParams);
    } else {
      return _[e.jobSetType];
    }
  }
  var g;
  var _;
  function v() {
    return (v = n(() => {
      a.r();
      u();
      p();
      t.i();
      ci();
      Mt();
      g = new Set([`soul`, `soul-v2`, `soul-cinematic`, `soul-cinema-1-5`, `soul-cinema-1-5-serega`]);
      _ = {
        text2image_soul: `soul`,
        text2image_soul_v2: `soul-v2`,
        soul_cinematic: `soul-cinematic`,
        soul_cinematic_olzhas: `soul-cinematic`,
        soul_cinematic_sultan: `soul-cinematic`,
        soul_cinematic_aidar: `soul-cinematic`,
        soul_cinema_1_5: `soul-cinema-1-5`,
        soul_cinema_1_5_serega: `soul-cinema-1-5-serega`,
        text2image_gpt: `gpt`,
        wan2_2_image: `wan2`,
        flux_kontext: `kontext`,
        canvas: `kontext`,
        canvas_soul: `kontext`,
        nano_banana: `nano_banana`,
        nano_banana_animal: `nano_banana_animal`,
        seedream: `seedream`,
        face_swap: `face-swap`,
        character_swap: `character-swap`,
        qwen_camera_control: `qwen_camera_control`,
        viral_transform_image: `viral-transform-image`,
        flux_2: `flux_2`,
        nano_banana_2: `nano_banana_2`,
        nano_banana_pro_unlimited: `nano_banana_2`,
        nano_banana_flash: `nano_banana_flash`,
        nano_banana_2_lite: `nano_banana_2_lite`,
        nano_banana_2_1: `nano_banana_2_1`,
        nano_banana_3: `nano_banana_3`,
        kling_omni_image: `kling-o1-image`,
        z_image: `z-image`,
        seedream_v4_5: `seedream_v4_5`,
        seedream_v5_lite: `seedream_v5_lite`,
        seedream_v5_pro: `seedream_v5_pro`,
        seedream_5_0_flash: `seedream_5_0_flash`,
        seedream_5_5: `seedream_5_5`,
        minimax_h3_image: `minimax_h3_image`,
        kling_image_4_0: `kling_image_4_0`,
        openai_hazel: `openai_hazel`,
        openai_hazel_mini: `openai_hazel_mini`,
        grok_image: `grok_image`,
        grok_image_2_0: `grok-image-2-0`,
        flux_3_image: `flux-3-image`,
        flux_3_1_image: `flux-3-1-image`,
        ideogram_4_5: `ideogram-4-5`,
        ideogram_4_6: `ideogram-4-6`,
        ideogram_4_5_precise_edit: `ideogram-4-5-precise-edit`,
        ideogram_4_6_precise_edit: `ideogram-4-6-precise-edit`,
        ideogram_vector: `ideogram-vector`,
        recraft_v4_1: `recraft-v4-1`,
        recraft_v4_styles: `recraft-v4-styles`,
        imagegen_2_0: `imagegen_2_0`,
        gpt_image_2_5: `gpt-image-2-5-flare`,
        gpt_image_2_6: `gpt-image-2-6-sunburst`,
        gpt_image_2_6_flare: `gpt-image-2-6-flare`,
        gpt_image_2: `imagegen_2_0`,
        gpt_image_2_unlimited: `imagegen_2_0`,
        image_auto: `image_auto`,
        marketing_studio_image: `marketing_studio_image`,
        marketing_studio_v2_image: `marketing_studio_image`,
        marketing_studio_2_image: `marketing_studio_image`
      };
    }))();
  }
  r(e, {
    a: () => m,
    c: () => c,
    d: () => o,
    i: () => v,
    l: () => s,
    n: () => _,
    o: () => d,
    r: () => h,
    s: () => p,
    t: () => g,
    u: () => u
  });
});
e(`edit-prompt-yAh8iQLl`, e => {
  function t() {
    return Math.random().toString(36).slice(2, 10);
  }
  function i(e, t, n = m) {
    let r = h(Math.min(e.x, t.x));
    let i = h(Math.min(e.y, t.y));
    let a = h(Math.max(e.x, t.x)) - r;
    let o = h(Math.max(e.y, t.y)) - i;
    if (a < n || o < n) {
      return null;
    } else {
      return {
        x: r,
        y: i,
        width: a,
        height: o
      };
    }
  }
  function a(e, t, n) {
    return {
      ...e,
      x: h(e.x + t, 0, 1 - e.width),
      y: h(e.y + n, 0, 1 - e.height)
    };
  }
  function o(e, t, n) {
    let r = e.x;
    let i = e.y;
    let a = e.x + e.width;
    let o = e.y + e.height;
    if (t.includes(`w`)) {
      r = h(n.x, 0, a - m);
    }
    if (t.includes(`e`)) {
      a = h(n.x, r + m, 1);
    }
    if (t.includes(`n`)) {
      i = h(n.y, 0, o - m);
    }
    if (t.includes(`s`)) {
      o = h(n.y, i + m, 1);
    }
    return {
      x: r,
      y: i,
      width: a - r,
      height: o - i
    };
  }
  function s(e, t, n) {
    return o(e, `se`, {
      x: e.x + e.width + t,
      y: e.y + e.height + n
    });
  }
  function c(e) {
    let t = e.x + e.width;
    let n = e.y + e.height;
    return [{
      x: e.x,
      y: e.y
    }, {
      x: t,
      y: e.y
    }, {
      x: t,
      y: n
    }, {
      x: e.x,
      y: n
    }];
  }
  function l(e) {
    let t = e.map(e => e.x);
    let n = e.map(e => e.y);
    let r = Math.min(...t);
    let i = Math.min(...n);
    return {
      x: r,
      y: i,
      width: Math.max(...t) - r,
      height: Math.max(...n) - i
    };
  }
  function u(e, t) {
    let n = l(e);
    return e.map(e => ({
      x: t.x + (n.width ? (e.x - n.x) / n.width : 0) * t.width,
      y: t.y + (n.height ? (e.y - n.y) / n.height : 0) * t.height
    }));
  }
  function d(e) {
    if (e.length < 3) {
      return null;
    }
    let t = e.map(e => ({
      x: h(e.x),
      y: h(e.y)
    }));
    let {
      width: n,
      height: r
    } = l(t);
    if (n < 0.01 || r < 0.01) {
      return null;
    } else {
      return t;
    }
  }
  function f(e) {
    return l(e.points);
  }
  function p(e, t) {
    let n = false;
    for (let r = 0, i = t.length - 1; r < t.length; i = r++) {
      let a = t[r];
      let o = t[i];
      if (a.y > e.y != o.y > e.y && e.x < (o.x - a.x) * (e.y - a.y) / (o.y - a.y) + a.x) {
        n = !n;
      }
    }
    return n;
  }
  var m;
  var h;
  var g;
  function _() {
    return (_ = n(() => {
      m = 0.01;
      h = (e, t = 0, n = 1) => Math.min(n, Math.max(t, e));
      g = [`nw`, `n`, `ne`, `e`, `se`, `s`, `sw`, `w`];
    }))();
  }
  function v(e, t, n) {
    if (e && e.imageId === n && t.includes(S)) {
      return e;
    } else {
      return null;
    }
  }
  function y(e) {
    if (e.includes(S)) {
      return e;
    } else if (e.trim()) {
      return `${e.trimEnd()} ${S}`;
    } else {
      return S;
    }
  }
  function b(e) {
    if (e.includes(S)) {
      return e.replaceAll(RegExp(` ?${S}`, `g`), ``).trim();
    } else {
      return e;
    }
  }
  var x;
  var S;
  function C() {
    return (C = n(() => {
      x = `mask-area:nano-banana-3`;
      S = `<<<${x}>>>`;
    }))();
  }
  function w(e, t) {
    if (e === `paint`) {
      return I;
    } else {
      return `${L[e]}${t.id}`;
    }
  }
  function T(e) {
    if (e) {
      if (e.tool === `paint`) {
        return [I];
      } else {
        return e.elements.map(t => w(e.tool, t));
      }
    } else {
      return [];
    }
  }
  function E(e, t) {
    if (!e) {
      return null;
    }
    if (e.tool === `paint`) {
      if (t === I) {
        return {
          tool: `paint`,
          id: null
        };
      } else {
        return null;
      }
    }
    let n = e.elements.find(n => w(e.tool, n) === t);
    if (n) {
      return {
        tool: e.tool,
        id: n.id
      };
    } else {
      return null;
    }
  }
  function D(e, t, n) {
    if (!e || e.imageId !== n) {
      return null;
    }
    if (e.tool === `paint`) {
      if (t.includes(R(I))) {
        return e;
      } else {
        return null;
      }
    }
    let r = e.elements.filter(n => t.includes(R(w(e.tool, n))));
    if (r.length === 0) {
      return null;
    } else {
      return {
        ...e,
        elements: r
      };
    }
  }
  function O(e, t) {
    return e.replace(RegExp(` ?${F(R(t))}`, `g`), ``);
  }
  function k(e, t) {
    let n = new Set(T(t));
    return [...e.matchAll(z)].map(([, e]) => e).filter(e => !n.has(e)).reduce(O, e);
  }
  function A(e, t, n) {
    let r = new Set(T(n));
    let i = T(t).filter(e => !r.has(e)).reduce(O, e);
    let a = [...r].filter(e => !i.includes(R(e)));
    if (a.length === 0) {
      return i;
    }
    let o = a.map(R).join(` `);
    if (i.trim()) {
      return `${i.trimEnd()} ${o}`;
    } else {
      return o;
    }
  }
  function j(e) {
    return [B(e.y), B(e.x), B(e.y + e.height), B(e.x + e.width)];
  }
  function M(e, t, n) {
    let r = k(e, t);
    if (!t) {
      return {
        prompt: r,
        mask: null,
        boxes: []
      };
    }
    if (t.tool === `paint`) {
      return {
        prompt: ne(O(r, I)),
        mask: t.mask,
        boxes: []
      };
    }
    let i = t.tool === `place` ? `area` : `move`;
    let a = [];
    let o = r;
    t.elements.forEach((e, r) => {
      let s = `${i}_${r + 1}`;
      o = o.replaceAll(R(w(t.tool, e)), s);
      if (`box` in e) {
        a.push({
          bbox: j(e.box),
          id: s,
          ...V(e.description)
        });
        return;
      }
      let c = n.findIndex(t => t.id === e.sourceImageId);
      if (!(c < 0)) {
        a.push({
          from: `ref_image_${c}`,
          src_bbox: j(e.source),
          tgt_bbox: j(e.target),
          id: s,
          ...V(e.description)
        });
      }
    });
    return {
      prompt: ne(o),
      mask: null,
      boxes: a
    };
  }
  function ee([e, t, n, r]) {
    return {
      x: t,
      y: e,
      width: r - t,
      height: n - e
    };
  }
  function N(e, t, n) {
    return t.elements.reduce((e, r, i) => {
      let a = R(w(t.tool, r));
      let o = n[i];
      let s = o && RegExp(`\\b${F(o)}\\b`, `g`);
      if (s && s.test(e)) {
        return e.replace(s, a);
      } else if (e.trim()) {
        return `${e.trimEnd()} ${a}`;
      } else {
        return a;
      }
    }, e);
  }
  function P(e, n, r, i) {
    let a = n[0];
    if (!a) {
      return null;
    }
    if (r) {
      let t = {
        tool: `paint`,
        imageId: a.id,
        elements: [],
        mask: r
      };
      return {
        prompt: A(e, null, t),
        edit: t
      };
    }
    let o = i.filter(Bi);
    let s = o.flatMap(e => `bbox` in e ? [e] : []);
    if (s.length > 0) {
      let n = s.map(e => {
        var n;
        return {
          id: t(),
          box: ee(e.bbox),
          description: (n = e.desc) == null ? `` : n
        };
      });
      let r = {
        tool: `place`,
        imageId: a.id,
        elements: n
      };
      return {
        prompt: N(e, r, s.map(e => e.id)),
        edit: r
      };
    }
    let c = o.flatMap(e => {
      var t;
      if (!(`from` in e)) {
        return [];
      }
      let r = n[(t = Ai(e.from)) == null ? -1 : t];
      if (r) {
        return [{
          box: e,
          source: r
        }];
      } else {
        return [];
      }
    });
    if (c.length === 0) {
      return null;
    }
    let l = c.map(({
      box: e,
      source: n
    }) => {
      var r;
      return {
        id: t(),
        sourceImageId: n.id,
        source: ee(e.src_bbox),
        target: ee(e.tgt_bbox),
        description: (r = e.desc) == null ? `` : r
      };
    });
    let u = {
      tool: `move`,
      imageId: a.id,
      elements: l
    };
    return {
      prompt: N(e, u, c.map(({
        box: e
      }) => e.id)),
      edit: u
    };
  }
  function F(e) {
    return e.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`);
  }
  function te(e, t) {
    if (!e || t.length === 0) {
      return null;
    } else if (t[0] === e.imageId) {
      if (e.tool === `move` && e.elements.some(e => !t.includes(e.sourceImageId))) {
        return `moves`;
      } else {
        return null;
      }
    } else if (e.tool === `paint`) {
      return `mask`;
    } else {
      return `edit`;
    }
  }
  var I;
  var L;
  var R;
  var z;
  var ne;
  var B;
  var V;
  function re() {
    return (re = n(() => {
      bi();
      _();
      I = `flux_mask`;
      L = {
        place: `flux_area_`,
        move: `flux_move_`
      };
      R = e => `<<<${e}>>>`;
      z = RegExp(`<<<(${I}|${L.place}\\w+|${L.move}\\w+)>>>`, `g`);
      ne = e => e.replace(/ {2,}/g, ` `).trim();
      B = e => Math.round(e * 10000) / 10000;
      V = e => e.trim() ? {
        desc: e.trim()
      } : {};
    }))();
  }
  r(e, {
    C: () => _,
    D: () => f,
    E: () => p,
    O: () => o,
    S: () => s,
    T: () => a,
    _: () => i,
    a: () => b,
    b: () => t,
    c: () => E,
    d: () => M,
    f: () => te,
    g: () => g,
    h: () => k,
    i: () => C,
    l: () => D,
    m: () => O,
    n: () => y,
    o: () => A,
    p: () => re,
    r: () => v,
    s: () => w,
    t: () => x,
    u: () => P,
    v: () => c,
    w: () => d,
    x: () => u,
    y: () => h
  });
});
e(`wan2-2-form-store-9C6IvqWn`, e => {
  var t;
  function i() {
    return (i = n(() => {
      t = [{
        id: `auto`,
        name: `Auto`,
        nameMsg: {
          id: `pp7j0_`
        }
      }, {
        id: `1:1`,
        name: `1:1`
      }, {
        id: `4:3`,
        name: `4:3`
      }, {
        id: `3:2`,
        name: `3:2`
      }, {
        id: `16:9`,
        name: `16:9`
      }, {
        id: `21:9`,
        name: `21:9`
      }, {
        id: `3:4`,
        name: `3:4`
      }, {
        id: `2:3`,
        name: `2:3`
      }, {
        id: `9:16`,
        name: `9:16`
      }];
    }))();
  }
  function a(e = {}) {
    let t = e == null ? {} : e;
    return {
      aspectRatio: (t == null ? undefined : t.aspectRatio) || ja.Traditional
    };
  }
  function o(e = {}) {
    return {
      batch_size: 1,
      use_unlimited: false,
      ...e
    };
  }
  function s() {
    return (s = n(() => {
      Na();
    }))();
  }
  function c(e) {
    if (e.batch_size !== undefined) {
      p.batch_size = e.batch_size || 1;
    }
    if (e.use_unlimited !== undefined) {
      p.use_unlimited = e.use_unlimited;
    }
  }
  function l(e) {
    try {
      if (!e || typeof e != `object` || Array.isArray(e)) {
        return;
      }
      let t = e;
      W.setFormState(q({
        prompt: t.prompt,
        inputImages: t.input_images,
        enhance: t.enhance_prompt
      }));
      u.setFormState(a({
        aspectRatio: t.aspect_ratio || `Auto`
      }));
    } catch (e) {
      console.error(`cannot recreate seedance`, e);
    }
  }
  var u;
  var d;
  var f;
  var p;
  var m;
  var h;
  function g() {
    return (g = n(() => {
      G();
      K();
      s();
      et();
      u = H(U({
        formId: `hf:kontext-form`,
        createFormFn: a
      }));
      d = u.store;
      f = H(U({
        formId: `hf:multi-form`,
        createFormFn: (e = {}) => ({
          ...a(e),
          ...o(e)
        })
      }));
      p = f.store;
      m = H(U({
        formId: `hf:instruct-kontext-form`,
        createFormFn: a
      }));
      h = m.store;
    }))();
  }
  function _(e) {
    if (e && Ie.includes(e)) {
      return e;
    } else {
      return Ee.PORTRAIT;
    }
  }
  function v(e) {
    if (typeof e != `number` || !Number.isFinite(e)) {
      return 1;
    } else {
      return Math.min(4, Math.max(1, Math.round(e)));
    }
  }
  function y(e = {}) {
    var t;
    var n;
    var r;
    var i;
    var a;
    var o;
    var s;
    var c;
    let l = e == null ? {} : e;
    return {
      seed: (t = l == null ? undefined : l.seed) == null ? on() : t,
      seedConfig: (n = l == null ? undefined : l.seedConfig) == null ? `auto` : n,
      sampleShift: (r = l == null ? undefined : l.sampleShift) == null ? null : r,
      sampleGuideScale: (i = l == null ? undefined : l.sampleGuideScale) == null ? null : i,
      use_apg: (a = l == null ? undefined : l.use_apg) == null ? null : a,
      apg_eta: (o = l == null ? undefined : l.apg_eta) == null ? null : o,
      use_sage_attention: (s = l == null ? undefined : l.use_sage_attention) == null ? null : s,
      steps: (c = l == null ? undefined : l.steps) == null ? null : c,
      aspectRatio: _(l == null ? undefined : l.aspectRatio),
      quality: (l == null ? undefined : l.quality) || `720p`,
      batchSize: v(l == null ? undefined : l.batchSize)
    };
  }
  function b(e = {}) {
    let t = e == null ? {} : e;
    return {
      ...y(t),
      jobId: (t == null ? undefined : t.jobId) || null
    };
  }
  function x(e = {}) {
    let t = {
      steps: 50,
      batchSize: 2,
      sampleShift: 3,
      sampleGuideScale: 4,
      negativePrompt: ``,
      version: 3,
      apg_eta: 0,
      use_sage_attention: false
    };
    return {
      ...e,
      ...t
    };
  }
  var S;
  function C() {
    return (C = n(() => {
      Ge();
      S = `720p`;
    }))();
  }
  function w() {
    let e = _(D.aspectRatio);
    let t = S;
    let [n, r] = Ve(e, t);
    return {
      aspectRatio: e,
      quality: t,
      width: n,
      height: r,
      batchSize: v(D.batchSize)
    };
  }
  function T(e) {
    try {
      var t;
      var n;
      if (!e || typeof e != `object` || Array.isArray(e)) {
        return;
      }
      let r = e;
      W.setFormState(Re({
        prompt: e.prompt,
        enhance: e.enhance_prompt
      }));
      E.setFormState(y({
        ...r,
        aspectRatio: (t = e.aspect_ratio) == null ? r.aspectRatio : t,
        batchSize: (n = e.batch_size) == null ? r.batchSize : n
      }));
    } catch (e) {
      console.error(`cannot recreate wan 2.2 video`, e);
    }
  }
  var E;
  var D;
  function O() {
    return (O = n(() => {
      G();
      K();
      C();
      Ge();
      E = H(U({
        formId: `hf:wan2.2-image-form`,
        createFormFn: y
      }));
      H(U({
        formId: `hf:instruct-wan-2.2-image-form`,
        createFormFn: b
      }));
      D = E.store;
    }))();
  }
  r(e, {
    C: () => t,
    S: () => i,
    _: () => l,
    a: () => E,
    b: () => o,
    c: () => y,
    d: () => _,
    f: () => g,
    g: () => p,
    h: () => u,
    i: () => D,
    l: () => x,
    m: () => d,
    n: () => O,
    o: () => S,
    p: () => h,
    r: () => T,
    s: () => v,
    t: () => w,
    u: () => C,
    v: () => c,
    x: () => s,
    y: () => a
  });
});
e(`seedream-form-store-dmGNJ-Lh`, e => {
  var t = i(`wan2-2-form-store-9C6IvqWn`);
  function a(e = {}) {
    var t;
    var n;
    var r;
    var i;
    let a = e == null ? {} : e;
    return {
      batch_size: (t = a == null ? undefined : a.batch_size) == null ? 1 : t,
      aspect_ratio: (n = a == null ? undefined : a.aspect_ratio) == null ? `1:1` : n,
      resolution: (r = a == null ? undefined : a.resolution) == null ? `2k` : r,
      use_unlimited: (i = a == null ? undefined : a.use_unlimited) != null && i
    };
  }
  function o() {
    let e = L(u);
    return {
      batch_size: e.batch_size || 1,
      aspect_ratio: e.aspect_ratio || `1:1`,
      resolution: e.resolution || `2k`,
      use_unlimited: e.use_unlimited || false
    };
  }
  function s(e) {
    if (e.batch_size !== undefined) {
      u.batch_size = e.batch_size;
    }
    if (e.aspect_ratio !== undefined) {
      u.aspect_ratio = e.aspect_ratio;
    }
    if (e.resolution !== undefined) {
      u.resolution = e.resolution;
    }
    if (e.use_unlimited !== undefined) {
      u.use_unlimited = e.use_unlimited;
    }
  }
  function c(e) {
    try {
      var t;
      var n;
      if (!e || typeof e != `object` || Array.isArray(e)) {
        return;
      }
      let r = (t = (n = e.medias) == null ? [] : n) == null || (t = t.filter(e => (e == null ? undefined : e.role) === `image`)) == null ? undefined : t.map(e => e == null ? undefined : e.data);
      W.setFormState(q({
        prompt: e.prompt,
        inputImages: r
      }));
      l.setFormState(a({
        batch_size: e.batch_size,
        aspect_ratio: e.aspect_ratio,
        resolution: e.resolution,
        use_unlimited: e.use_unlim
      }));
    } catch (e) {
      console.error(`cannot recreate image-auto form`, e);
    }
  }
  var l;
  var u;
  function d() {
    return (d = n(() => {
      G();
      K();
      et();
      ue();
      l = H(U({
        formId: `hf:image-auto-form-1`,
        createFormFn: a
      }));
      u = l.store;
    }))();
  }
  function f(e = {}) {
    var t;
    var n;
    var r;
    var i;
    var a;
    let o = e == null ? {} : e;
    return {
      batch_size: (t = o == null ? undefined : o.batch_size) == null ? 1 : t,
      aspect_ratio: (n = o == null ? undefined : o.aspect_ratio) == null ? `3:4` : n,
      use_unlimited: false,
      quality: (r = o == null ? undefined : o.quality) == null ? `1k` : r,
      cfg: (i = o == null ? undefined : o.cfg) == null ? 5 : i,
      steps: (a = o == null ? undefined : o.steps) == null ? 30 : a
    };
  }
  function p(e) {
    try {
      if (!e || typeof e != `object` || Array.isArray(e)) {
        return;
      }
      let t = e;
      W.setFormState(q({
        prompt: e.prompt,
        inputImages: e.input_images
      }));
      h.setFormState(f({
        ...t
      }));
    } catch (e) {
      console.error(`cannot recreate flux2 form`, e);
    }
  }
  function m(e) {
    if (e.batch_size !== undefined) {
      g.batch_size = e.batch_size;
    }
    if (e.aspect_ratio !== undefined) {
      g.aspect_ratio = e.aspect_ratio;
    }
    if (e.use_unlimited !== undefined) {
      g.use_unlimited = e.use_unlimited;
    }
    if (e.quality !== undefined) {
      g.quality = e.quality;
    }
    if (e.cfg !== undefined) {
      g.cfg = e.cfg;
    }
    if (e.steps !== undefined) {
      g.steps = e.steps;
    }
  }
  var h;
  var g;
  function _() {
    return (_ = n(() => {
      G();
      K();
      et();
      h = H(U({
        formId: `hf:flux2-image-form-1`,
        createFormFn: f
      }));
      g = h.store;
    }))();
  }
  function v(e = {}) {
    var n;
    var r;
    let i = e == null ? {} : e;
    return {
      batch_size: (n = i == null ? undefined : i.batch_size) == null ? 1 : n,
      aspect_ratio: $e(i == null ? undefined : i.aspect_ratio, t.C, `3:4`),
      resolution: (r = i == null ? undefined : i.resolution) == null ? `1k` : r,
      use_unlimited: false
    };
  }
  function y() {
    let e = L(C);
    return {
      batch_size: e.batch_size || 1,
      aspect_ratio: $e(e.aspect_ratio, t.C, `3:4`),
      resolution: e.resolution || `1k`,
      use_unlim: e.use_unlimited || false
    };
  }
  function b(e) {
    if (e.batch_size !== undefined) {
      C.batch_size = e.batch_size;
    }
    if (e.aspect_ratio !== undefined) {
      C.aspect_ratio = $e(e.aspect_ratio, t.C, `3:4`);
    }
    if (e.resolution !== undefined) {
      C.resolution = e.resolution;
    }
    if (e.use_unlimited !== undefined) {
      C.use_unlimited = e.use_unlimited;
    }
  }
  function x(e) {
    try {
      if (!e || typeof e != `object` || Array.isArray(e)) {
        return;
      }
      let t = e;
      W.setFormState(q({
        prompt: e.prompt,
        inputImages: e.input_images
      }));
      S.setFormState(v({
        ...t
      }));
    } catch (e) {
      console.error(`cannot recreate kling-o1 form`, e);
    }
  }
  var S;
  var C;
  function w() {
    return (w = n(() => {
      G();
      K();
      et();
      ue();
      t.S();
      S = H(U({
        formId: `hf:kling-o1-image-form-1`,
        createFormFn: v,
        persistHydratedForm: true
      }));
      C = S.store;
    }))();
  }
  function T(e = {}) {
    var t;
    var n;
    var r;
    var i;
    let a = e == null ? {} : e;
    return {
      batch_size: (t = a == null ? undefined : a.batch_size) == null ? 1 : t,
      aspect_ratio: (n = a == null ? undefined : a.aspect_ratio) == null ? `3:4` : n,
      quality: (r = a == null ? undefined : a.quality) == null ? `1k` : r,
      use_unlimited: false,
      use_seedream_bonus: (i = a == null ? undefined : a.use_seedream_bonus) == null ? L(Pe).has_nb_bonus_seedream_free_gens : i
    };
  }
  function E() {
    var e;
    var t;
    let n = L(A);
    return {
      batch_size: n.batch_size || 1,
      aspect_ratio: n.aspect_ratio || `1:1`,
      resolution: n.quality || `1k`,
      use_unlim: (e = n.use_unlimited) != null && e,
      use_seedream_bonus: L(Pe).has_nb_bonus_seedream_free_gens && (t = n.use_seedream_bonus) != null && t
    };
  }
  function D(e) {
    if (e.batch_size !== undefined) {
      A.batch_size = e.batch_size;
    }
    if (e.aspect_ratio !== undefined) {
      A.aspect_ratio = e.aspect_ratio;
    }
    if (e.quality !== undefined) {
      A.quality = e.quality;
    }
  }
  function O(e) {
    try {
      if (!e || typeof e != `object` || Array.isArray(e)) {
        return;
      }
      let t = e;
      W.setFormState(q({
        prompt: e.prompt,
        inputImages: e.input_images
      }));
      k.setFormState(T({
        ...t,
        use_seedream_bonus: A.use_seedream_bonus
      }));
    } catch (e) {
      console.error(`cannot recreate nano-banana-2 form`, e);
    }
  }
  var k;
  var A;
  function j() {
    return (j = n(() => {
      G();
      K();
      et();
      Xe();
      ue();
      k = H(U({
        formId: `hf:nano-banana-2-image-form-3`,
        createFormFn: T
      }));
      A = k.store;
    }))();
  }
  function M(e = {}) {
    var t;
    var n;
    let r = e == null ? {} : e;
    return {
      batch_size: (t = r == null ? undefined : r.batch_size) == null ? 1 : t,
      use_unlimited: false,
      aspect_ratio: (n = r == null ? undefined : r.aspect_ratio) == null ? `3:4` : n
    };
  }
  function ee() {
    var e;
    var t;
    let n = L(F);
    return {
      batch_size: n.batch_size || 1,
      use_unlim: (e = n.use_unlimited) != null && e,
      aspect_ratio: (t = n.aspect_ratio) == null ? `auto` : t
    };
  }
  function N(e) {
    if (e.batch_size !== undefined) {
      F.batch_size = e.batch_size;
    }
    if (e.aspect_ratio !== undefined) {
      F.aspect_ratio = e.aspect_ratio;
    }
    if (e.use_unlimited !== undefined) {
      F.use_unlimited = e.use_unlimited;
    }
  }
  var P;
  var F;
  function te() {
    return (te = n(() => {
      G();
      ue();
      P = H(U({
        formId: `hf:nanoBanana-image-form`,
        createFormFn: M
      }));
      F = P.store;
    }))();
  }
  function I(e = {}) {
    var t;
    var n;
    var r;
    var i;
    let a = e == null ? {} : e;
    return {
      cfg_scale: (t = a == null ? undefined : a.cfg_scale) == null ? 5 : t,
      batch_size: (n = a == null ? undefined : a.batch_size) == null ? 1 : n,
      use_unlimited: false,
      quality: (r = a == null ? undefined : a.quality) == null ? `basic` : r,
      aspect_ratio: (i = a == null ? undefined : a.aspect_ratio) == null ? `3:4` : i
    };
  }
  function R() {
    var e;
    let t = L(V);
    return {
      cfg_scale: t.cfg_scale || 5,
      batch_size: t.batch_size || 1,
      quality: t.quality || `basic`,
      aspect_ratio: t.aspect_ratio || `3:4`,
      use_unlim: (e = t.use_unlimited) != null && e
    };
  }
  function z(e) {
    if (e.cfg_scale !== undefined) {
      V.cfg_scale = e.cfg_scale;
    }
    if (e.batch_size !== undefined) {
      V.batch_size = e.batch_size;
    }
    if (e.quality !== undefined) {
      V.quality = e.quality;
    }
    if (e.aspect_ratio !== undefined) {
      V.aspect_ratio = e.aspect_ratio;
    }
  }
  function ne(e) {
    try {
      if (!e || typeof e != `object` || Array.isArray(e)) {
        return;
      }
      let t = e;
      W.setFormState(q({
        prompt: e.prompt,
        inputImages: e.input_images
      }));
      B.setFormState(I({
        ...t
      }));
    } catch (e) {
      console.error(`cannot recreate seedream form`, e);
    }
  }
  var B;
  var V;
  function re() {
    return (re = n(() => {
      G();
      K();
      et();
      ue();
      B = H(U({
        formId: `hf:seedream-image-form`,
        createFormFn: I
      }));
      V = B.store;
    }))();
  }
  r(e, {
    A: () => h,
    B: () => s,
    C: () => w,
    D: () => b,
    E: () => x,
    F: () => o,
    I: () => u,
    L: () => l,
    M: () => p,
    N: () => m,
    O: () => f,
    P: () => a,
    R: () => d,
    S: () => y,
    T: () => S,
    _: () => A,
    a: () => V,
    b: () => D,
    c: () => M,
    d: () => F,
    f: () => P,
    g: () => j,
    h: () => E,
    i: () => ne,
    j: () => _,
    k: () => g,
    l: () => ee,
    m: () => T,
    n: () => R,
    o: () => B,
    p: () => N,
    r: () => re,
    s: () => z,
    t: () => I,
    u: () => te,
    v: () => k,
    w: () => C,
    x: () => v,
    y: () => O,
    z: () => c
  });
});
e(`legacy-chip-seam-23EhWiK8`, e => {
  function t() {
    return (0, i.use)(a);
  }
  var i;
  var a;
  function o() {
    return (o = n(() => {
      i = z();
      a = (0, i.createContext)(false);
    }))();
  }
  r(e, {
    n: () => o,
    r: () => t,
    t: () => a
  });
});
e(`switch-box-GJ5Eptlq`, e => {
  var i;
  var a;
  var o;
  var s;
  var c;
  var l;
  var u;
  function d() {
    return (d = n(() => {
      i = t(j(), 1);
      a = t(z(), 1);
      o = ie();
      s = {
        xs: {
          track: `h-4 w-7`,
          thumb: `h-3 w-3`,
          translateX: `translate-x-3`
        },
        sm: {
          track: `h-6 w-9`,
          thumb: `h-4 w-4`,
          translateX: `translate-x-4`
        },
        md: {
          track: `h-6 w-11`,
          thumb: `h-5 w-5`,
          translateX: `translate-x-5`
        },
        lg: {
          track: `h-7 w-14`,
          thumb: `h-6 w-6`,
          translateX: `translate-x-7`
        }
      };
      c = {
        primary: `bg-separator-success`,
        brand: `bg-toggle-active`,
        "brand-secondary": `bg-surface-brand-secondary`,
        none: `bg-toggle-default`
      };
      l = {
        primary: `bg-toggle-default`,
        brand: `bg-toggle-default`,
        none: `bg-toggle-default`,
        "brand-secondary": `bg-toggle-default`
      };
      u = a.memo(({
        ref: e,
        checked: t,
        defaultChecked: n,
        onChange: r,
        disabled: u = false,
        size: d = `sm`,
        tone: f = `primary`,
        showIcons: p = false,
        roundedFull: m = true,
        ariaLabel: h,
        className: g
      }) => {
        let _ = t !== undefined;
        let [v, y] = a.useState(!!n);
        let b = _ ? !!t : v;
        let x = a.useCallback(() => {
          if (u) {
            return;
          }
          let e = !b;
          if (!_) {
            y(e);
          }
          if (r != null) {
            r(e);
          }
        }, [u, _, b, r]);
        let S = e => {
          if (!u) {
            if (e.key === ` ` || e.key === `Enter`) {
              e.preventDefault();
              x();
            }
          }
        };
        let C = s[d];
        let w = (0, i.default)(`relative inline-flex shrink-0 cursor-pointer items-center transition`, `ring-0 outline-none focus-visible:ring-2 focus-visible:ring-offset-2`, `focus-visible:ring-primary-60 focus-visible:ring-offset-transparent`, m ? `rounded-full` : `rounded-xl`, b ? c[f] : l[f], u && `opacity-60 cursor-not-allowed`, C.track, g);
        let T = (0, i.default)(`pointer-events-none absolute left-0.5 top-1/2 -translate-y-1/2 transform rounded-full bg-white shadow-lg transition-transform duration-300 ease-in-out`, C.thumb, b && C.translateX);
        const Component = `span`;
        const Component2 = `span`;
        const Component3 = `span`;
        const Component4 = `button`;
        return <Component4 ref={e} type={`button`} role={`switch`} aria-checked={b} aria-label={h} disabled={u} onClick={x} onKeyDown={S} data-state={b ? `on` : `off`} data-size={d} data-tone={f} className={w}>{p && <o.Fragment><Component className={(0, i.default)(`absolute left-1 text-[10px] select-none`, `text-white/80 transition-opacity`, b ? `opacity-100` : `opacity-0`)}>{`✓`}</Component><Component2 className={(0, i.default)(`absolute right-1 text-[10px] select-none`, `text-white/80 transition-opacity`, b ? `opacity-0` : `opacity-100`)}>{`•`}</Component2></o.Fragment>}<Component3 aria-hidden={true} className={T} /></Component4>;
      });
    }))();
  }
  r(e, {
    n: () => d,
    t: () => u
  });
});
e(`grace-period-analytics-UGDInGS2`, e => {
  function t(e) {
    if (e != null && e.plan_type) {
      if (e == null) {
        return undefined;
      } else {
        return e.plan_type;
      }
    } else {
      return `unknown`;
    }
  }
  var i;
  var a;
  function o() {
    return (o = n(() => {
      Xt();
      Tn();
      i = class {
        constructor() {
          this._platform = `desktop`;
        }
        get platform() {
          return this._platform;
        }
        setPlatform(e) {
          this._platform = e ? `mobile` : `desktop`;
        }
        trackModalViewed(e) {
          Y({
            event_type: `grace_period_modal_viewed`,
            event_properties: {
              env: Z,
              platform: this._platform,
              ...e
            }
          });
        }
        trackModalClosed(e) {
          Y({
            event_type: `grace_period_modal_closed`,
            event_properties: {
              env: Z,
              platform: this._platform,
              ...e
            }
          });
        }
        trackButtonClick(e) {
          Y({
            event_type: `grace_period_button_click`,
            event_properties: {
              env: Z,
              platform: this._platform,
              ...e
            }
          });
        }
        trackBillingSettingsClick(e) {
          Y({
            event_type: `grace_period_billing_settings_click`,
            event_properties: {
              env: Z,
              platform: this._platform,
              ...e
            }
          });
        }
        trackAddPaymentMethodClick(e) {
          Y({
            event_type: `grace_period_add_payment_method_click`,
            event_properties: {
              env: Z,
              platform: this._platform,
              ...e
            }
          });
        }
        trackPaymentMethodModalOpened(e) {
          Y({
            event_type: `grace_period_payment_method_modal_opened`,
            event_properties: {
              env: Z,
              platform: this._platform,
              ...e
            }
          });
        }
        trackPaymentMethodAdded(e) {
          Y({
            event_type: `grace_period_payment_method_added`,
            event_properties: {
              env: Z,
              platform: this._platform,
              ...e
            }
          });
        }
        trackPaymentMethodAddFailed(e) {
          Y({
            event_type: `grace_period_payment_method_add_failed`,
            event_properties: {
              env: Z,
              platform: this._platform,
              ...e
            }
          });
        }
        trackPaymentMethodVerified(e) {
          Y({
            event_type: `grace_period_payment_method_verified`,
            event_properties: {
              env: Z,
              platform: this._platform,
              ...e
            }
          });
        }
        trackFeaturesPausedViewed(e) {
          Y({
            event_type: `grace_period_features_paused_viewed`,
            event_properties: {
              env: Z,
              platform: this._platform,
              ...e
            }
          });
        }
        trackNoticeDisplayed(e) {
          Y({
            event_type: `grace_period_notice_displayed`,
            event_properties: {
              env: Z,
              platform: this._platform,
              ...e
            }
          });
        }
        trackNoticeAutoShown(e) {
          Y({
            event_type: `grace_period_notice_auto_shown`,
            event_properties: {
              env: Z,
              platform: this._platform,
              ...e
            }
          });
        }
        trackEscapeKeyPressed(e) {
          Y({
            event_type: `grace_period_escape_key_pressed`,
            event_properties: {
              env: Z,
              platform: this._platform,
              ...e
            }
          });
        }
        trackOverlayClick(e) {
          Y({
            event_type: `grace_period_overlay_click`,
            event_properties: {
              env: Z,
              platform: this._platform,
              ...e
            }
          });
        }
        trackPaymentSuccess(e) {
          Y({
            event_type: `grace_period_payment_success`,
            event_properties: {
              env: Z,
              platform: this._platform,
              ...e
            }
          });
        }
        trackPaymentError(e) {
          Y({
            event_type: `grace_period_payment_error`,
            event_properties: {
              env: Z,
              platform: this._platform,
              ...e
            }
          });
        }
        trackRedirect(e) {
          Y({
            event_type: `grace_period_redirect`,
            event_properties: {
              env: Z,
              platform: this._platform,
              ...e
            }
          });
        }
      };
      a = new i();
    }))();
  }
  r(e, {
    n: () => a,
    r: () => o,
    t: () => t
  });
});
e(`radix-tooltip-qWVt-Hj6`, e => {
  function i(e) {
    return (0, a.default)(`transition duration-200 z-10000`, `outline-0 rounded-lg text-caption-m font-medium space-x-1`, `bg-neutral-surface shadow-md border border-neutral-surface-subtle shadow-black-30 px-2 py-1`, `[&>mark]:rounded-sm [&>mark]:bg-neutral-surface-subtle`, `[&>mark]:text-text-secondary [&>mark]:px-1`, e);
  }
  var a;
  var o;
  var s;
  function c() {
    return (c = n(() => {
      ee();
      a = t(j());
      o = ie();
      s = e => {
        let {
          lazy: t,
          align: n,
          sticky: r,
          side: a = `bottom`,
          sideOffset: s = 8,
          alignOffset: c,
          arrowPadding: l,
          avoidCollisions: u,
          collisionBoundary: p,
          collisionPadding: m,
          hideWhenDetached: h,
          updatePositionStrategy: g,
          delayDuration: _ = 0,
          skipDelayDuration: v = 0,
          disableHoverableContent: y,
          trigger: b,
          children: x,
          contentClassName: w,
          content: E,
          zIndex: D,
          ...O
        } = e;
        return <S delayDuration={_} skipDelayDuration={v} disableHoverableContent={y}><T {...O}>{x}{b && <_Component asChild={true}>{b}</_Component>}<_Component2><C side={a} align={n} sticky={r} sideOffset={s} alignOffset={c} arrowPadding={l} avoidCollisions={u} collisionBoundary={p} collisionPadding={m} hideWhenDetached={h} updatePositionStrategy={g} className={i(w)} style={{
                zIndex: D
              }}>{E}</C></_Component2></T></S>;
      };
    }))();
  }
  r(e, {
    n: () => c,
    t: () => s
  });
});
e(`seat-bonus-xhdiKUEi`, e => {
  function t(e, t, n) {
    if (e == null || e <= 0 || t == null) {
      return null;
    } else {
      return {
        creditsPerSeat: e,
        startsFromSeat: t,
        expiresInDays: n == null ? null : n
      };
    }
  }
  function i(e) {
    if (e) {
      return t(e.credits_per_seat, e.starts_from_seat, e.expires_in_days);
    } else {
      return null;
    }
  }
  function a(e) {
    var t;
    if (!e || e.credits_per_seat <= 0) {
      return null;
    } else {
      return {
        perSeat: e.credits_per_seat,
        seats: e.seats,
        total: e.total,
        expiresInDays: (t = e.expires_in_days) == null ? null : t
      };
    }
  }
  function o(e) {
    if (e) {
      return t(e.credits_per_seat, e.from_seat, e.expires_in_days);
    } else {
      return null;
    }
  }
  function s(e, t) {
    if (e == null) {
      return null;
    }
    let n = Math.max(0, t - e.startsFromSeat + 1);
    return {
      perSeat: e.creditsPerSeat,
      seats: n,
      total: n * e.creditsPerSeat,
      expiresInDays: e.expiresInDays
    };
  }
  function c() {
    return (c = n(() => {}))();
  }
  r(e, {
    a: () => o,
    i: () => a,
    n: () => c,
    o: () => i,
    r: () => t,
    t: () => s
  });
});
e(`checkout-platform-vqOfBZbW`, e => {
  function t() {
    if (typeof window < `u` && window.matchMedia(`(min-width: ${wi.lg}px)`).matches) {
      return `desktop`;
    } else {
      return `mobile`;
    }
  }
  function i() {
    return (i = n(() => {
      Qi();
    }))();
  }
  r(e, {
    n: () => i,
    t: () => t
  });
});
e(`seat-bounds-V1op-dfg`, e => {
  function t(e) {
    if (e === `scale`) {
      return a;
    } else {
      return i;
    }
  }
  var i;
  var a;
  function o() {
    return (o = n(() => {
      i = {
        min: 2,
        max: 9
      };
      a = {
        min: 5,
        max: 15
      };
    }))();
  }
  r(e, {
    i: () => o,
    n: () => i,
    r: () => t,
    t: () => a
  });
});
e(`workspace-fetch-AYyZejwq`, e => {
  async function t(e, t) {
    var n;
    let r = new Headers(t == null ? undefined : t.headers);
    let a = new AbortController();
    let o = (n = t == null ? undefined : t.timeoutMs) == null ? i : n;
    let s = t == null ? undefined : t.signal;
    if (s != null && s.aborted) {
      a.abort(s.reason);
    }
    let c = () => a.abort(s == null ? undefined : s.reason);
    if (s != null) {
      s.addEventListener(`abort`, c, {
        once: true
      });
    }
    let l = setTimeout(() => {
      a.abort(new DOMException(`Workspace request timed out`, `AbortError`));
    }, o);
    try {
      return await fetch(e, {
        ...t,
        credentials: undefined,
        headers: r,
        signal: a.signal
      });
    } finally {
      clearTimeout(l);
      if (s != null) {
        s.removeEventListener(`abort`, c);
      }
    }
  }
  var i;
  function a() {
    return (a = n(() => {
      i = 30000;
    }))();
  }
  r(e, {
    n: () => t,
    t: () => a
  });
});
e(`api-team-error-8THGjQA0`, e => {
  var t;
  function i() {
    return (i = n(() => {
      En();
      t = class e extends sn {
        constructor(...e) {
          super(...e);
          this.body = null;
        }
        static fromResponse(t) {
          return new e(`Unknown client error has occurred`, t);
        }
        static async assert(t) {
          if (sn.isClientError(t)) {
            let n = e.fromResponse(t);
            let r = await t.clone().json().catch(() => null);
            if (r) {
              n.body = r;
              n.addResponse(r);
            }
            throw n;
          }
        }
      };
    }))();
  }
  r(e, {
    n: () => i,
    t: () => t
  });
});
e(`api-team-billing-SAfAMKOZ`, e => {
  var t = i(`seat-bonus-xhdiKUEi`);
  var a = i(`checkout-platform-vqOfBZbW`);
  var o = i(`seat-bounds-V1op-dfg`);
  var s = i(`workspace-fetch-AYyZejwq`);
  var c = i(`api-team-error-8THGjQA0`);
  var l;
  var u;
  var d;
  function f() {
    return (f = n(() => {
      o.i();
      l = o.n.min;
      u = o.t.min;
      d = o.t.max;
    }))();
  }
  async function p(e, t) {
    var n;
    let r = await fetch(J(`/workspaces/create-checkout-session`), {
      method: `POST`,
      headers: Q(X(t)),
      body: JSON.stringify({
        ...e,
        platform: (n = e.platform) == null ? (0, a.t)() : n
      })
    });
    await sn.assert(r);
    return await r.json();
  }
  function m() {
    return (m = n(() => {
      a.n();
      En();
      f();
    }))();
  }
  var h;
  function g() {
    return (g = n(() => {
      h = function (e) {
        e.Draft = `draft`;
        e.Open = `open`;
        e.Waiting = `waiting`;
        e.Processing = `processing`;
        e.Paid = `paid`;
        e.Failed = `failed`;
        e.Void = `void`;
        e.Uncollectible = `uncollectible`;
        e.PartiallyPaid = `partially_paid`;
        return e;
      }({});
    }))();
  }
  function _(e) {
    var t;
    var n;
    let r = new Date(e.created_at * 1000).toISOString();
    return {
      id: e.id,
      invoiceNumber: e.number,
      status: I[e.status],
      total: String(e.amount),
      amountPaid: e.status === `paid` ? String(e.amount) : `0`,
      amountRemaining: e.status === `paid` ? `0` : String(e.amount),
      currency: e.currency,
      invoiceDate: r,
      dueDate: (t = e.due_date) == null ? null : t,
      periodStart: r,
      periodEnd: r,
      hostedUrl: e.hosted_url,
      pdfUrl: e.pdf_url,
      description: null,
      failureReason: null,
      createdAt: r,
      invoiceType: (n = e.invoice_type) == null ? null : n
    };
  }
  function v(e) {
    var t;
    return {
      id: e.id,
      amount: (Number(e.amount) / 100).toString(),
      currency: e.currency,
      createdAt: e.created_at,
      description: e.description,
      dueDate: e.due_date,
      invoiceType: e.invoice_type,
      metadata: e.metadata,
      status: e.status,
      hostedInvoiceUrl: (t = e.hosted_invoice_url) == null ? null : t
    };
  }
  function y(e) {
    return {
      id: e.id,
      paymentMethodType: e.payment_method_type,
      cardBrand: e.card_brand,
      cardLast4: e.card_last4,
      cardExpMonth: e.card_exp_month,
      cardExpYear: e.card_exp_year,
      isDefault: e.is_default,
      isActive: e.is_active,
      isExpired: e.is_expired,
      nickname: e.nickname,
      billingName: e.billing_name,
      displayName: e.display_name,
      lastUsedAt: e.last_used_at,
      createdAt: e.created_at
    };
  }
  function b(e) {
    var t;
    var n;
    return {
      id: e.subscription_id,
      workspaceId: e.workspace_id,
      planName: e.plan_name,
      planType: e.plan_type,
      status: e.status,
      paymentStatus: e.payment_status,
      totalSeats: e.total_seats,
      occupiedSeats: e.occupied_seats,
      availableSeats: e.available_seats,
      billingInterval: L[e.billing_cycle],
      lastPaymentDate: e.last_payment_date,
      currentPeriodStart: e.current_period_start,
      currentPeriodEnd: e.current_period_end,
      createdAt: e.created_at,
      updatedAt: e.updated_at,
      cancelAt: e.cancel_at,
      isCancellationRequested: e.is_cancellation_requested,
      isPauseScheduled: e.is_pause_scheduled,
      isPaused: e.is_paused,
      pauseResumesAt: e.pause_resumes_at,
      pauseStartsAt: e.pause_starts_at,
      downgradesAt: e.downgrades_at,
      planVersion: e.plan_version,
      showCta: e.show_cta,
      seatsCapacity: (t = e.seats_capacity) == null ? d : t,
      creditsPerSeat: e.credits_per_seat,
      emailType: (n = e.email_type) == null ? null : n,
      cancellationRewardsValue: x(e.cancellation_rewards_value)
    };
  }
  function x(e) {
    if (!e) {
      return null;
    }
    let {
      price_in_cents: t,
      currency: n
    } = e;
    if (!Number.isFinite(t) || t <= 0 || typeof n != `string`) {
      return null;
    }
    let r = n.trim().toUpperCase();
    if (S(r)) {
      return {
        priceInCents: t,
        currency: r
      };
    } else {
      return null;
    }
  }
  function S(e) {
    try {
      new Intl.NumberFormat(`en`, {
        style: `currency`,
        currency: e
      });
      return e.length === 3;
    } catch (e) {
      return false;
    }
  }
  function C(e) {
    return {
      id: e.id,
      amount: e.amount,
      createdAt: e.created_at,
      description: e.description,
      scheduledBillingDate: e.scheduled_billing_date,
      seatsAdded: e.seats_added,
      status: e.status,
      type: e.type
    };
  }
  function w(e) {
    return {
      originalPrice: e.original_price,
      finalPrice: e.final_price,
      discountAmount: e.discount_amount,
      taxAmount: e.tax_amount,
      currency: e.currency
    };
  }
  async function T(e, {
    cursor: t,
    size: n
  }) {
    let r = J(`/workspaces/payment-cards`);
    r.searchParams.set(`limit`, String(n));
    if (t) {
      r.searchParams.set(`cursor`, String(t));
    }
    let i = await (0, s.n)(r, {
      headers: Q(X(e))
    });
    await c.t.assert(i);
    let a = await i.json();
    return en(a, y);
  }
  function E(e) {
    return e instanceof c.t && e.getCode() === `team_subscription_not_found`;
  }
  async function D(e) {
    try {
      return await O(e);
    } catch (e) {
      if (E(e)) {
        return null;
      }
      throw e;
    }
  }
  async function O(e) {
    let t = await (0, s.n)(J(`/workspaces/subscription`), {
      headers: Q(X(e))
    });
    await c.t.assert(t);
    return b(await t.json());
  }
  async function k(e) {
    let n = await (0, s.n)(J(`/workspaces/seat-bonus`), {
      headers: Q(X(e))
    });
    await c.t.assert(n);
    let r = await n.json();
    return (0, t.o)(r.seat_bonus);
  }
  async function A(e, {
    cursor: t,
    size: n
  }) {
    let r = J(`/workspaces/invoices`);
    r.searchParams.set(`size`, String(n));
    if (t) {
      r.searchParams.set(`cursor`, String(t));
    }
    let i = await (0, s.n)(r, {
      headers: Q(X(e))
    });
    await c.t.assert(i);
    let a = await i.json();
    return {
      items: a.items.map(_),
      cursor: a.cursor,
      hasMore: a.cursor != null,
      total: a.items.length
    };
  }
  async function j(e, {
    cursor: t,
    size: n
  }) {
    let r = J(`/workspaces/pending-invoices`);
    r.searchParams.set(`limit`, String(n));
    if (t) {
      r.searchParams.set(`cursor`, String(t));
    }
    let i = await (0, s.n)(r, {
      headers: Q(X(e))
    });
    await c.t.assert(i);
    let a = await i.json();
    return en(a, v);
  }
  async function M(e, {
    cursor: t,
    size: n
  }) {
    let r = J(`/workspaces/pending-charges`);
    r.searchParams.set(`limit`, String(n));
    if (t) {
      r.searchParams.set(`cursor`, String(t));
    }
    let i = await (0, s.n)(r, {
      headers: Q(X(e))
    });
    await c.t.assert(i);
    let a = await i.json();
    return en(a, C);
  }
  async function ee(e, t) {
    let n = await (0, s.n)(J(`/workspaces/payment-cards/delete`), {
      method: `DELETE`,
      headers: Q(X(e)),
      body: JSON.stringify({
        payment_method_id: t
      })
    });
    await c.t.assert(n);
  }
  async function N(e, t) {
    let n = J(`/workspaces/subscription/portal-link`);
    n.searchParams.set(`return_url`, t);
    let r = await (0, s.n)(n, {
      headers: Q(X(e))
    });
    await c.t.assert(r);
    return await r.json();
  }
  async function P(e, t) {
    Ke();
    let n = J(`/workspaces/subscription/try-charge-then-portal-link`);
    n.searchParams.set(`return_url`, t);
    let r = await (0, s.n)(n, {
      method: `POST`,
      headers: Q(X(e))
    });
    await c.t.assert(r);
  }
  async function F(e) {
    let t = await (0, s.n)(J(`/workspaces/subscription/grace-charge-preview`), {
      headers: Q(X(e))
    });
    await c.t.assert(t);
    return w(await t.json());
  }
  async function te(e, t) {
    let n = J(`/workspaces/subscription/billing-info-link`);
    n.searchParams.set(`return_url`, t);
    let r = await (0, s.n)(n, {
      headers: Q(X(e))
    });
    await c.t.assert(r);
    return await r.json();
  }
  var I;
  var L;
  function R() {
    return (R = n(() => {
      Qe();
      m();
      s.t();
      c.n();
      En();
      g();
      I = {
        draft: h.Draft,
        open: h.Open,
        waiting: h.Waiting,
        processing: h.Processing,
        paid: h.Paid,
        failed: h.Failed,
        void: h.Void,
        uncollectible: h.Uncollectible,
        partially_paid: h.PartiallyPaid
      };
      L = {
        monthly: `month`,
        quarterly: `quarter`,
        annual: `year`
      };
    }))();
  }
  r(e, {
    S: () => f,
    _: () => p,
    a: () => D,
    b: () => u,
    c: () => M,
    d: () => k,
    f: () => R,
    g: () => g,
    h: () => h,
    i: () => A,
    l: () => j,
    m: () => P,
    n: () => te,
    o: () => T,
    p: () => E,
    r: () => F,
    s: () => N,
    t: () => ee,
    u: () => O,
    v: () => m,
    x: () => l,
    y: () => d
  });
});
e(`api-grace-period--c2SueM5`, e => {
  var t = i(`workspace-fetch-AYyZejwq`);
  var a = i(`api-team-error-8THGjQA0`);
  async function o(e, n) {
    let r = await (0, t.n)(J(`/workspaces/notice/close`), {
      method: `PUT`,
      headers: Q(X(e)),
      ...(n && {
        body: JSON.stringify({
          notice_type: n
        })
      })
    });
    await a.t.assert(r);
  }
  function s() {
    return (s = n(() => {
      t.t();
      a.n();
      En();
    }))();
  }
  function c(e) {
    return {
      cardLast4: e.card_last4,
      cardBrand: e.card_brand,
      displayName: e.display_name,
      paymentMethodType: e.payment_method_type
    };
  }
  async function l(e) {
    let n = await (0, t.n)(J(`/workspaces/notice`), {
      headers: Q(X(e))
    });
    await a.t.assert(n);
    return n.json();
  }
  async function u(e) {
    await o(e);
  }
  var d;
  function f() {
    return (f = n(() => {
      t.t();
      s();
      a.n();
      En();
      d = function (e) {
        e.Enforcement = `enforcement-notice`;
        e.Soft = `soft-notice`;
        e.Warning = `warning-notice`;
        e.Hide = `hide-notice`;
        e.AddCardGrace = `add_card_grace_notice`;
        e.AddBackupCard = `add_backup_card_notice`;
        e.AddNewCard = `card-decline-credit-offer`;
        e.PriceDiscount = `price-discount-notice`;
        e.ModelLimit = `model-limit-notice`;
        e.AccessLose = `access-lose-notice`;
        e.SwitchNotice = `switch-notice`;
        e.DailyGenerationNotice = `daily_generation_notice`;
        e.RenewDiscountNotice = `renew-discount-notice`;
        e.SubscriptionPauseNotice = `subscription-pause-notice`;
        e.WinbackOffer = `winback-offer`;
        e.DeferredPriceNotice = `deferred-price-notice`;
        e.SpecialOffer = `special-offer-notice`;
        return e;
      }({});
    }))();
  }
  r(e, {
    a: () => c,
    i: () => f,
    n: () => u,
    o: () => o,
    r: () => l,
    s: () => s,
    t: () => d
  });
});
e(`grace-period-query-2zkJ1Au3`, e => {
  var t = i(`api-grace-period--c2SueM5`);
  function a(e) {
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
    var d;
    var f;
    var p;
    var m;
    let h = e.payment_method_data;
    return {
      paymentMethodBonusStatus: (t = h == null ? undefined : h.payment_method_bonus_status) == null ? e.payment_method_bonus_status : t,
      paymentMethodBonusType: (n = (r = h == null ? undefined : h.payment_method_bonus_type) == null ? e.payment_method_bonus_type : r) == null ? null : n,
      bonusShownAt: (i = h == null ? undefined : h.bonus_shown_at) == null ? e.bonus_shown_at : i,
      cardType: (a = h == null ? undefined : h.card_type) == null ? null : a,
      claimDate: (o = h == null ? undefined : h.claim_date) == null ? e.claim_date : o,
      firstBonusCredits: (s = h == null ? undefined : h.first_bonus_credits) == null ? null : s,
      graceNoticeShownAt: (c = h == null ? undefined : h.grace_notice_shown_at) == null ? e.grace_notice_shown_at : c,
      rebillReclaimDate: (l = (u = h == null ? undefined : h.rebill_claim_date) == null ? e.rebill_claim_date : u) == null ? null : l,
      rebillBonusCredits: (d = h == null ? undefined : h.rebill_bonus_credits) == null ? null : d,
      subscriptionCancelledAt: (f = (p = h == null ? undefined : h.subscription_cancelled_at) == null ? e.subscription_cancelled_at : p) == null ? null : f,
      showCta: (m = h == null ? undefined : h.show_cta) != null && m
    };
  }
  function o(e, n) {
    var r;
    var i;
    let a = (r = e == null ? undefined : e.card) == null ? n.payment_method : r;
    return {
      card: a ? (0, t.a)(a) : null,
      unlims: (i = e == null ? undefined : e.unlims) == null ? n.unlims : i
    };
  }
  function c(e) {
    let n = e.modal_data;
    switch (e.status) {
      case t.t.Warning:
      case t.t.Enforcement:
      case t.t.Soft:
        return o(n, e);
      case t.t.PriceDiscount:
        {
          var r;
          var i;
          let e = n;
          return {
            currentPrice: (r = e == null ? undefined : e.current_price) == null ? 0 : r,
            newPrice: (i = e == null ? undefined : e.new_price) == null ? 0 : i
          };
        }
      case t.t.ModelLimit:
        {
          var a;
          let e = n;
          return {
            job: e == null ? undefined : e.job,
            models: (a = e == null ? undefined : e.models) == null ? [] : a
          };
        }
      case t.t.SwitchNotice:
        {
          let e = n;
          return {
            currentPlan: e == null ? undefined : e.current_plan,
            planToSwitch: e == null ? undefined : e.plan_to_switch
          };
        }
      case t.t.DailyGenerationNotice:
        return null;
      case t.t.RenewDiscountNotice:
        {
          var s;
          var c;
          let e = n;
          return {
            currentPrice: (s = e == null ? undefined : e.current_price) == null ? 0 : s,
            newPrice: (c = e == null ? undefined : e.new_price) == null ? 0 : c,
            discount: e == null ? undefined : e.discount
          };
        }
      case t.t.SubscriptionPauseNotice:
        {
          let e = n;
          return {
            pauseStartDt: e == null ? undefined : e.pause_start_dt,
            pauseEndDt: e == null ? undefined : e.pause_end_dt
          };
        }
      case t.t.WinbackOffer:
        {
          var l;
          var u;
          var d;
          let e = n;
          return {
            showModal: (l = e == null ? undefined : e.winback_offer_show_modal) != null && l,
            showCta: (u = e == null ? undefined : e.winback_offer_show_cta) != null && u,
            bonusCredits: (d = e == null ? undefined : e.winback_offer_credits) == null ? null : d
          };
        }
      case t.t.AddNewCard:
        {
          let e = n;
          return {
            creditOfferAmount: e == null ? undefined : e.credit_offer_amount,
            creditOfferExpiresAt: e == null ? undefined : e.credit_offer_expires_at
          };
        }
      case t.t.DeferredPriceNotice:
        {
          var f;
          var p;
          let e = n;
          return {
            bonuses: ((f = e == null ? undefined : e.bonuses) == null ? [] : f).map(e => ({
              type: e.type,
              amount: e.amount
            })),
            daysLeft: (p = e == null ? undefined : e.days_left) == null ? 0 : p
          };
        }
      case t.t.SpecialOffer:
        {
          let e = n;
          if (typeof (e == null ? undefined : e.previous_credits) != `number` || typeof (e == null ? undefined : e.offer_credits) != `number`) {
            return null;
          } else {
            return {
              previousCredits: e.previous_credits,
              offerCredits: e.offer_credits
            };
          }
        }
      case t.t.AccessLose:
      case t.t.Hide:
      default:
        return null;
    }
  }
  function l(e) {
    var t;
    return {
      status: e.status,
      modalData: c(e),
      paymentMethodData: a(e),
      subscription: (t = e.subscription) == null ? null : t,
      discount: e.discount,
      discountedPrice: e.discounted_price
    };
  }
  function d() {
    mn().invalidateQueries({
      queryKey: h
    });
  }
  function f() {
    let {
      user: e
    } = s();
    let {
      getToken: n
    } = O();
    let r = D();
    let {
      data: i = null,
      isLoading: a,
      isFetched: o
    } = m({
      queryKey: h,
      queryFn: () => yn(n, async e => {
        if (!e) {
          throw Error(`No auth token`);
        }
        return l(await (0, t.r)(e));
      }),
      enabled: e != null && !!e.id
    });
    return {
      data: i,
      closeNotice: (0, p.useCallback)(() => {
        let e = r.getQueryData(h);
        r.setQueryData(h, e => e && {
          status: t.t.Hide,
          modalData: null,
          paymentMethodData: e.paymentMethodData,
          subscription: e.subscription
        });
        n().then(e => {
          if (!e) {
            throw Error(`No auth token`);
          }
          return (0, t.n)(e);
        }).catch(() => {
          r.setQueryData(h, e);
        });
      }, [r, n]),
      hidePaymentMethodBonus: (0, p.useCallback)(() => {
        r.setQueryData(h, e => e != null && e.paymentMethodData ? {
          ...e,
          paymentMethodData: {
            ...e.paymentMethodData,
            paymentMethodBonusStatus: `hide`
          }
        } : e);
      }, [r]),
      isLoading: a,
      isFetched: o
    };
  }
  var p;
  var h;
  function g() {
    return (g = n(() => {
      tn();
      vn();
      zt();
      u();
      P();
      p = z();
      t.i();
      h = [`grace-period-notice`];
    }))();
  }
  r(e, {
    n: () => d,
    r: () => f,
    t: () => g
  });
});
e(`plan-type-helpers-5_bo2P-B`, e => {
  function t(e) {
    var t;
    if ((t = o[e]) == null) {
      return `basic`;
    } else {
      return t;
    }
  }
  function i(e) {
    if (e === `pro`) {
      return `ultimate`;
    } else {
      return t(e);
    }
  }
  function a(e) {
    return s.includes(e);
  }
  var o;
  var s;
  function c() {
    return (c = n(() => {
      o = {
        lite: `lite`,
        basic: `basic`,
        starter: `basic`,
        pro: `pro`,
        ultimate: `ultimate`,
        plus: `ultimate`,
        creator: `creator`,
        ultra: `creator`,
        max: `creator`,
        team: `team`,
        scale: `scale`,
        enterprise: `enterprise`,
        free: `free`
      };
      s = [`ultimate`, `creator`];
    }))();
  }
  function l(e) {
    return t(e) === `basic`;
  }
  function u(e) {
    return t(e) === `pro`;
  }
  function d(e) {
    return t(e) === `ultimate`;
  }
  function f(e) {
    return t(e) === `creator`;
  }
  function p(e) {
    return t(e) === `team`;
  }
  function m(e) {
    return t(e) === `scale`;
  }
  function h(e) {
    return p(e) || m(e);
  }
  function g(e) {
    return t(e) === `enterprise`;
  }
  function _(e) {
    return t(e) === `free`;
  }
  function v() {
    return (v = n(() => {
      c();
    }))();
  }
  r(e, {
    a: () => _,
    c: () => h,
    d: () => c,
    f: () => a,
    i: () => g,
    l: () => p,
    m: () => t,
    n: () => l,
    o: () => u,
    p: () => i,
    r: () => f,
    s: () => m,
    t: () => v,
    u: () => d
  });
});
e(`deep-equal-d141q9TM`, e => {
  function t(e, n) {
    if (Object.is(e, n)) {
      return true;
    }
    if (typeof e != typeof n || e === null || n === null || typeof e != `object`) {
      return false;
    }
    if (Array.isArray(e)) {
      if (!Array.isArray(n) || e.length !== n.length) {
        return false;
      } else {
        return e.every((e, r) => t(e, n[r]));
      }
    }
    if (Array.isArray(n)) {
      return false;
    }
    if (e instanceof Date || n instanceof Date) {
      return e instanceof Date && n instanceof Date && e.getTime() === n.getTime();
    }
    let r = Object.keys(e);
    let i = Object.keys(n);
    return r.length === i.length && r.every(r => Object.prototype.hasOwnProperty.call(n, r) && t(e[r], n[r]));
  }
  function i() {
    return (i = n(() => {}))();
  }
  r(e, {
    n: () => i,
    t: () => t
  });
});
e(`clerk-unsafe-metadata-5QpP7P9I`, e => {
  var t = i(`deep-equal-d141q9TM`);
  function a(e) {
    return typeof e == `object` && !!e && !Array.isArray(e);
  }
  function o(e) {
    if (a(e)) {
      return e;
    } else {
      return {};
    }
  }
  async function s(e, n) {
    var r;
    let i = ((r = l.get(e.id)) == null ? Promise.resolve() : r).catch(() => undefined).then(async () => {
      var r;
      let i = o(e.unsafeMetadata);
      if ((0, t.t)(n(i), i)) {
        return;
      }
      await ((r = e.reload) == null ? undefined : r.call(e).catch(() => undefined));
      let a = o(e.unsafeMetadata);
      let s = n(a);
      if (!(0, t.t)(s, a)) {
        await e.update({
          unsafeMetadata: s
        });
      }
    }).finally(() => {
      if (l.get(e.id) === i) {
        l.delete(e.id);
      }
    });
    l.set(e.id, i);
    await i;
  }
  async function c(e, t) {
    await s(e, e => ({
      ...e,
      ...t
    }));
  }
  var l;
  function u() {
    return (u = n(() => {
      l = new Map();
    }))();
  }
  r(e, {
    n: () => c,
    r: () => s,
    t: () => u
  });
});
e(`api-cashback-model-vMpayKKC`, e => {
  function t(e) {
    var t;
    var n;
    var r;
    return {
      program: e.program,
      name: e.name,
      percent: e.percent,
      balance: e.balance / 100,
      expiresAt: e.expires_at,
      jobSetTypes: e.job_set_types,
      resolutions: e.resolutions,
      models: e.models,
      excludedParams: e.excluded_params,
      earnResolutions: (t = e.earn_resolutions) == null ? e.resolutions : t,
      earnEndsAt: (n = e.earn_ends_at) == null ? null : n,
      maxPercent: (r = e.max_percent) == null ? null : r,
      onCancel: e.on_cancel ? {
        balance: e.on_cancel.balance / 100
      } : null
    };
  }
  function i(e) {
    if (Array.isArray(e)) {
      return e.flatMap(e => {
        let n = s.safeParse(e);
        if (n.success) {
          return [t(n.data)];
        } else {
          return [];
        }
      });
    } else {
      return [];
    }
  }
  function a(e) {
    let t = c.parse(e);
    return {
      workspaceId: t.workspace_id,
      isEnabled: t.is_enabled,
      programs: i(t.cashback)
    };
  }
  function o(e) {
    return l.parse(e).spend_enabled;
  }
  var s;
  var c;
  var l;
  function u() {
    return (u = n(() => {
      ye();
      ve();
      s = de({
        program: me(),
        name: me(),
        percent: xe().nullable(),
        balance: xe().nonnegative(),
        expires_at: V({
          offset: true
        }),
        job_set_types: se(me()),
        resolutions: se(me()).nullable(),
        models: se(me()).nullable(),
        excluded_params: se(me()),
        earn_resolutions: se(me()).nullish(),
        earn_ends_at: V({
          offset: true
        }).nullish().catch(null),
        max_percent: xe().positive().nullish(),
        on_cancel: de({
          balance: xe().nonnegative()
        }).nullish().catch(null)
      });
      c = de({
        workspace_id: me(),
        is_enabled: ae(),
        cashback: Se()
      });
      l = de({
        spend_enabled: ae()
      });
    }))();
  }
  r(e, {
    i: () => i,
    n: () => a,
    r: () => o,
    t: () => u
  });
});
e(`format-credits--5SScvlu`, e => {
  function t(e, t = {}) {
    let {
      style: n = `plain`,
      fromCents: r = false,
      locale: a,
      maximumFractionDigits: o
    } = t;
    let d = r ? e / s : e;
    if (n === `compact`) {
      return i(d);
    } else if (Number.isFinite(d)) {
      if (n === `trimmed`) {
        return Number(d.toFixed(o == null ? c : o)).toString();
      } else if (n === `precise`) {
        return Number.parseFloat(d.toPrecision(u)).toFixed(o == null ? l : o);
      } else {
        return Cn(d, a == null ? qi() : a, o === undefined ? undefined : {
          minimumFractionDigits: 0,
          maximumFractionDigits: o
        });
      }
    } else {
      return `0`;
    }
  }
  function i(e) {
    if (!Number.isFinite(e) || e <= 0) {
      return ``;
    } else if (e < a) {
      return String(e);
    } else if (e < o) {
      return `${(e / a).toFixed(1).replace(/\.0$/, ``)}K`;
    } else {
      return `${(e / o).toFixed(1).replace(/\.0$/, ``)}M`;
    }
  }
  var a;
  var o;
  var s;
  var c;
  var l;
  var u;
  function d() {
    return (d = n(() => {
      fn();
      Jt();
      a = 1000;
      o = 1000000;
      s = 100;
      c = 3;
      l = 1;
      u = 12;
    }))();
  }
  r(e, {
    n: () => d,
    t: () => t
  });
});
e(`workspace-mapper-YBrs53te`, e => {
  var t = i(`api-cashback-model-vMpayKKC`);
  var a = i(`format-credits--5SScvlu`);
  var o;
  var s;
  function c() {
    return (c = n(() => {
      o = function (e) {
        e.Private = `private`;
        e.Shared = `shared`;
        return e;
      }({});
      s = function (e) {
        e.Owner = `owner`;
        e.Admin = `admin`;
        e.Member = `member`;
        e.Billing = `billing`;
        return e;
      }({});
    }))();
  }
  function l(e) {
    let t = m.safeParse(e);
    if (t.success) {
      return t.data;
    } else {
      return null;
    }
  }
  function u(e) {
    let t = v.safeParse(e);
    if (t.success) {
      return t.data;
    } else {
      return null;
    }
  }
  function d(e, t = Date.now()) {
    let n = (e.generationPauseAt - e.topUpsPauseAt) / y;
    let r = e.stage === `overdue` ? e.topUpsPauseAt : e.generationPauseAt;
    return Math.max(1, Math.ceil((r - t) / n));
  }
  function f(e) {
    return e != null && e !== `overdue`;
  }
  function p(e) {
    return e === `generation_paused`;
  }
  var m;
  var h;
  var g;
  var _;
  var v;
  var y;
  function b() {
    return (b = n(() => {
      ye();
      ve();
      m = B([`overdue`, `top_ups_paused`, `generation_pause_warning`, `generation_paused`]);
      h = de({
        invoice_id: me().min(1),
        stage: m,
        top_ups_pause_at: V({
          offset: true
        }),
        generation_pause_at: V({
          offset: true
        }),
        notice_seen: ae()
      });
      g = h.extend({
        action: ge(`pay`),
        number: me().nullish(),
        amount_remaining: xe().int().nonnegative(),
        currency: me().length(3),
        hosted_invoice_url: me().startsWith(`https://`).nullish().catch(null)
      });
      _ = h.extend({
        action: ge(`contact_owner`),
        owner_email: be()
      });
      v = fe(`action`, [g, _]).transform(e => {
        var t;
        var n;
        let r = {
          stage: e.stage,
          invoiceId: e.invoice_id,
          isNoticeSeen: e.notice_seen,
          topUpsPauseAt: Date.parse(e.top_ups_pause_at),
          generationPauseAt: Date.parse(e.generation_pause_at)
        };
        if (e.action === `contact_owner`) {
          return {
            ...r,
            action: e.action,
            ownerEmail: e.owner_email
          };
        } else {
          return {
            ...r,
            action: e.action,
            invoice: {
              number: (t = e.number) == null ? null : t,
              amountRemaining: e.amount_remaining,
              currency: e.currency.toUpperCase(),
              hostedInvoiceUrl: (n = e.hosted_invoice_url) == null ? null : n
            }
          };
        }
      });
      y = 14;
    }))();
  }
  function x(e, t) {
    let n = t && (e == null ? undefined : e.id) === t ? e.groupCreditAllocation : null;
    if ((n == null ? undefined : n.limit) == null || n.scope == null) {
      return null;
    } else {
      return n;
    }
  }
  function S(e) {
    let t = e.limit > 0 && e.remaining !== null;
    let n = t ? e.remaining / e.limit : 0;
    return {
      percentage: Math.min(100, Math.max(0, n * 100)),
      hasFinitePool: t
    };
  }
  function C(e, t) {
    let n = {
      fromCents: true,
      locale: t,
      maximumFractionDigits: 2
    };
    let r = (0, a.t)(e.limit, n);
    let i = e.remaining === null ? null : (0, a.t)(e.remaining, n);
    return {
      limit: r,
      remaining: i,
      summary: i === null ? r : `${i} / ${r}`
    };
  }
  var w;
  function T() {
    return (T = n(() => {
      a.n();
      ye();
      w = de({
        group_id: me().min(1),
        group_name: me().min(1),
        credit_limit_scope: B([`per_member`, `shared`]).nullish(),
        credit_limit_amount: xe().int().safe().nonnegative().nullable(),
        credit_limit_extra: xe().int().safe().nonnegative().nullish(),
        remaining_credits: xe().int().safe().nullish(),
        credit_limit_period: B([`every_day`, `every_week`, `every_month`]).nullish(),
        next_credit_allocation_at: me().datetime({
          offset: true
        }).nullish()
      }).refine(e => e.credit_limit_amount === null || e.credit_limit_scope != null, {
        path: [`credit_limit_scope`]
      }).transform(e => {
        var t;
        var n;
        var r;
        return {
          groupId: e.group_id,
          groupName: e.group_name,
          scope: (t = e.credit_limit_scope) == null ? null : t,
          limit: e.credit_limit_amount,
          ...(e.credit_limit_extra != null && {
            extra: e.credit_limit_extra
          }),
          remaining: e.remaining_credits == null ? null : Math.max(0, e.remaining_credits),
          period: (n = e.credit_limit_period) == null ? null : n,
          nextAllocationAt: (r = e.next_credit_allocation_at) == null ? null : r
        };
      });
    }))();
  }
  function E(e) {
    if (Array.isArray(e)) {
      return e.flatMap(e => {
        let t = k.safeParse(e);
        if (!t.success) {
          return [];
        }
        let {
          scope: n,
          balance: r,
          expires_at: i
        } = t.data;
        return [{
          scope: n,
          credits: r / 100,
          expiresAt: i
        }];
      });
    } else {
      return [];
    }
  }
  function D(e, t) {
    if (e == null) {
      return undefined;
    } else {
      return e.find(e => e.scope === t);
    }
  }
  var O;
  var k;
  function A() {
    return (A = n(() => {
      ye();
      ve();
      O = [`mcp`, `supercomputer`, `playable_ads`, `micro_drama_ads`];
      k = de({
        scope: B(O),
        balance: xe().nonnegative(),
        expires_at: V({
          offset: true
        })
      });
    }))();
  }
  function j(e) {
    var t;
    var n;
    var r;
    var i;
    return {
      id: e.id,
      name: e.name,
      clerkOrganizationId: e.clerk_organization_id,
      type: P[e.type],
      isOwner: e.user_role === `owner`,
      avatarUrl: (t = e.avatar_url) == null ? null : t,
      description: (n = e.bio) == null ? null : n,
      canPublishAssets: (r = e.can_publish_assets) == null ? null : r,
      isEnterpriseSubWorkspace: (i = e.is_enterprise_sub_workspace) != null && i
    };
  }
  function M(e) {
    var t;
    if ((t = F.find(t => t === e)) == null) {
      return null;
    } else {
      return t;
    }
  }
  function ee(e) {
    var n;
    var r;
    var i;
    var a;
    return {
      groupCreditAllocation: (n = w.safeParse(e.group_credit_allocation).data) == null ? null : n,
      id: e.workspace_id,
      subscriptionBalance: e.subscription_balance,
      subscriptionTotal: e.total_credits,
      creditsBalance: e.credits_balance,
      onDemandCredits: Math.max(0, (r = e.on_demand_credits) == null ? 0 : r),
      bonusCredits: Math.max(0, (i = e.bonus_credits) == null ? 0 : i),
      bonusCreditsExpireAt: (a = e.bonus_credits_expire_at) == null ? null : a,
      scopedCredits: E(e.scoped_credits),
      cashback: (0, t.i)(e.cashback),
      walletCreatedAt: e.wallet_created_at,
      nextPaymentDate: e.next_credit_allocation_date,
      allocationCycle: M(e.allocation_cycle)
    };
  }
  function N(e) {
    var t;
    var n;
    var r;
    var i;
    var a;
    var s;
    return {
      id: e.id,
      name: e.name,
      type: P[e.type],
      isOwner: e.user_role === `owner`,
      isAdmin: e.user_role === `admin`,
      isMember: e.user_role === `member`,
      isBilling: e.user_role === `billing`,
      isTeamWorkspace: e.type === o.Shared,
      avatarUrl: (t = e.avatar_url) == null ? null : t,
      description: (n = e.bio) == null ? null : n,
      canPublishAssets: (r = e.can_publish_assets) == null ? null : r,
      gracePeriodType: e.grace_period_type,
      ssoStatus: (i = e.sso_status) == null ? `idle` : i,
      isEnterpriseSubWorkspace: (a = e.is_enterprise_sub_workspace) != null && a,
      hasScheduledMonthlyCreditAllocation: e.has_scheduled_monthly_credit_allocation === true,
      subWorkspaceBlock: e.sub_workspace_block ? {
        reason: e.sub_workspace_block.reason,
        ownerEmail: (s = e.sub_workspace_block.owner_email) == null ? null : s
      } : null,
      overdueInvoiceStage: l(e.overdue_invoice_stage)
    };
  }
  var P;
  var F;
  function te() {
    return (te = n(() => {
      t.t();
      c();
      b();
      T();
      A();
      Rr();
      P = {
        [o.Private]: hi.Private,
        [o.Shared]: hi.Shared
      };
      F = [`monthly`, `quarterly`, `semi_annual`, `annual`];
    }))();
  }
  r(e, {
    _: () => c,
    a: () => D,
    c: () => S,
    d: () => d,
    f: () => b,
    g: () => s,
    h: () => u,
    i: () => ee,
    l: () => x,
    m: () => f,
    n: () => j,
    o: () => A,
    p: () => p,
    r: () => N,
    s: () => C,
    t: () => te,
    u: () => T
  });
});
e(`api-workspace-2Pl_1qS4`, e => {
  var t = i(`workspace-fetch-AYyZejwq`);
  var a = i(`api-team-error-8THGjQA0`);
  var o = i(`clerk-unsafe-metadata-5QpP7P9I`);
  var s = i(`workspace-mapper-YBrs53te`);
  function c(e) {
    return Wt.is(e) && (e.status === 403 || e.status === 404);
  }
  function l(e) {
    let t = e == null ? undefined : e[g];
    if (typeof t == `string` && t) {
      return t;
    } else {
      return undefined;
    }
  }
  async function u(e) {
    let t = false;
    await (0, o.r)(e, e => {
      if (!(`workspace_id` in e)) {
        return e;
      }
      t = true;
      let n = {
        ...e
      };
      delete n[g];
      return n;
    });
    return t;
  }
  function d() {
    if (typeof window > `u`) {
      return null;
    }
    let e = window.Clerk;
    if (e != null && e.loaded) {
      return e;
    } else {
      return null;
    }
  }
  async function f() {
    let e = d();
    let t = e == null ? undefined : e.user;
    let n = e == null ? undefined : e.session;
    if (!t || typeof t.update != `function` || !n) {
      return null;
    }
    let r = l(t.unsafeMetadata);
    if (!r || !(await u(t))) {
      return null;
    }
    let i = await n.getToken({
      skipCache: true
    }).catch(() => null);
    if (i) {
      return {
        token: i,
        clearedWorkspaceId: r,
        confirmed: false
      };
    } else {
      return null;
    }
  }
  async function p() {
    if (_ == null) {
      _ = f().finally(() => {
        _ = null;
      });
    }
    return _;
  }
  function m(e) {
    e.confirmed = true;
  }
  async function h(e) {
    var t;
    if (e.confirmed) {
      return;
    }
    let n = (t = d()) == null ? undefined : t.user;
    if (n) {
      await (0, o.n)(n, {
        [g]: e.clearedWorkspaceId
      }).catch(() => undefined);
    }
  }
  var g;
  var _;
  function v() {
    return (v = n(() => {
      o.t();
      En();
      g = `workspace_id`;
      _ = null;
    }))();
  }
  function y(e) {
    var t;
    return {
      id: e.id,
      state: e.state,
      thresholdCredits: e.threshold_credits,
      topUpAmount: e.top_up_amount,
      totalTopUps: e.total_top_ups,
      consecutiveFailures: e.consecutive_failures,
      createdAt: e.created_at,
      updatedAt: e.updated_at,
      expireDays: (t = e.expire_days) == null ? null : t
    };
  }
  async function b(e) {
    let n = await (0, t.n)(J(`/workspaces`), {
      headers: Q(X(e))
    });
    await a.t.assert(n);
    await Ht.assert(n);
    let r = await n.json();
    if (!Array.isArray(r)) {
      throw new Ht(Ht.fromResponse(n).message, {
        status: n.status,
        url: n.url
      });
    }
    return r.map(e => (0, s.n)(e));
  }
  async function x(e) {
    try {
      return await b(e);
    } catch (e) {
      if (!c(e)) {
        throw e;
      }
      let t = await p();
      if (!t) {
        throw e;
      }
      try {
        let e = await b(t.token);
        m(t);
        return e;
      } catch (e) {
        await h(t);
        throw e;
      }
    }
  }
  async function S(e) {
    let n = await (0, t.n)(J(`/workspaces/wallet`), {
      headers: Q(X(e))
    });
    await a.t.assert(n);
    let r = await n.json();
    return (0, s.i)(r);
  }
  async function C(e, n) {
    let r = await (0, t.n)(J(`/workspaces/context`), {
      method: `POST`,
      headers: Q(X(e)),
      body: JSON.stringify(n.type === `id` ? {
        workspace_id: n.value
      } : {
        ticket: n.value
      }),
      credentials: undefined
    });
    await a.t.assert(r);
  }
  async function w() {
    await (0, t.n)(J(`/workspaces/context`), {
      method: `DELETE`,
      credentials: undefined
    });
  }
  async function T(e, n, r) {
    let i = Q(X(e));
    if (r) {
      dn(i, r);
    }
    let o = await (0, t.n)(J(`/workspaces/details`), {
      headers: i,
      signal: n
    });
    await a.t.assert(o);
    let c = await o.json();
    return (0, s.r)(c);
  }
  function E(e) {
    let t = {
      id: e.id
    };
    for (let [n, r] of Object.entries(e)) {
      if (n === `manage_sub_workspace` && (r === `false` || r === `true`)) {
        t.manage_sub_workspace = r === `true`;
      } else if (n !== `id` && typeof r == `boolean`) {
        t[n] = r;
      }
    }
    return t;
  }
  async function D(e) {
    let n = await (0, t.n)(J(`/workspaces/capabilities`), {
      headers: Q(X(e))
    });
    await a.t.assert(n);
    return E(await n.json());
  }
  async function O(e) {
    let n = await (0, t.n)(J(`/workspaces/admin-capabilities`), {
      headers: Q(X(e))
    });
    await a.t.assert(n);
    let r = await n.json();
    let i = {};
    for (let [e, t] of Object.entries(r)) {
      i[e] = {
        title: t.title,
        isEnabled: t.is_enabled
      };
    }
    return i;
  }
  async function k(e, n) {
    let r = await (0, t.n)(J(`/workspaces/admin-capabilities`), {
      method: `PUT`,
      headers: Q(X(e)),
      body: JSON.stringify(n)
    });
    await a.t.assert(r);
  }
  async function A(e) {
    let n = await (0, t.n)(J(`/workspaces/wallet/auto-top-up`), {
      headers: Q(X(e))
    });
    await a.t.assert(n);
    return y(await n.json());
  }
  async function j(e, n) {
    let r = J(`/workspaces/wallet/auto-top-up/invoices`);
    if (n != null && n.size) {
      r.searchParams.set(`size`, n.size.toString());
    }
    if (n != null && n.cursor) {
      r.searchParams.set(`cursor`, n.cursor.toString());
    }
    let i = await (0, t.n)(r, {
      headers: Q(X(e))
    });
    await a.t.assert(i);
    return i.json();
  }
  async function M(e, n) {
    let r = await (0, t.n)(J(`/workspaces/wallet/auto-top-up/dry-run`), {
      method: `POST`,
      headers: Q(X(e)),
      body: JSON.stringify({
        top_up_amount: n
      })
    });
    await a.t.assert(r);
    let i = await r.json();
    return {
      amount: i.amount,
      taxAmount: i.tax_amount,
      taxRate: i.tax_rate,
      currency: i.currency
    };
  }
  async function ee(e, n) {
    var r;
    var i;
    Ke();
    let o = await (0, t.n)(J(`/workspaces/wallet/auto-top-up`), {
      method: `POST`,
      headers: Q(X(e)),
      body: JSON.stringify(n)
    });
    await a.t.assert(o);
    let s = await o.text();
    if (!s) {
      return {
        chargeSucceeded: true,
        hostedInvoiceUrl: null
      };
    }
    let c = JSON.parse(s);
    return {
      chargeSucceeded: (r = c.charge_succeeded) == null || r,
      hostedInvoiceUrl: (i = c.hosted_invoice_url) == null ? null : i
    };
  }
  async function N(e) {
    let n = await (0, t.n)(J(`/workspaces/wallet/auto-top-up/disable`), {
      method: `POST`,
      headers: Q(X(e))
    });
    await a.t.assert(n);
  }
  async function P(e) {
    var n;
    Ke();
    let r = await (0, t.n)(J(`/workspaces/wallet/auto-top-up/retry-payment`), {
      method: `POST`,
      headers: Q(X(e))
    });
    await a.t.assert(r);
    let i = await r.json();
    return {
      chargeSucceeded: i.charge_succeeded,
      hostedInvoiceUrl: (n = i.hosted_invoice_url) == null ? null : n
    };
  }
  function F() {
    return (F = n(() => {
      Qe();
      t.t();
      a.n();
      En();
      v();
      s.t();
    }))();
  }
  r(e, {
    _: () => l,
    a: () => j,
    c: () => A,
    d: () => x,
    f: () => F,
    g: () => u,
    h: () => k,
    i: () => ee,
    l: () => T,
    m: () => C,
    n: () => N,
    o: () => D,
    p: () => P,
    r: () => M,
    s: () => O,
    t: () => w,
    u: () => S,
    v: () => v,
    y: () => c
  });
});
e(`workspace-query-key-esVew3_m`, e => {
  function t(e) {
    return Zn(e).concat([`details`]);
  }
  function i(e) {
    return Zn(e).concat([`list`]);
  }
  function a(e) {
    return Zn(e).concat([`wallet`]);
  }
  function o(e) {
    return Zn(e).concat([`admin-capabilities`]);
  }
  function s(e) {
    return Zn(e).concat([`access-capabilities`]);
  }
  function c(e, t) {
    return Zn(e).concat([`project-creation-policy`, t]);
  }
  function l(e) {
    return Zn(e).concat([`overdue-invoice`]);
  }
  function u(e, t, n) {
    return l(e).concat([t, n == null ? undefined : n]);
  }
  async function d(e) {
    await mn().invalidateQueries({
      queryKey: Zn(e)
    });
  }
  function f() {
    return (f = n(() => {
      tn();
      Tr();
    }))();
  }
  r(e, {
    a: () => t,
    c: () => c,
    i: () => o,
    l: () => a,
    n: () => d,
    o: () => u,
    r: () => s,
    s: () => l,
    t: () => f,
    u: () => i
  });
});
e(`workspace-query-4QidcOFu`, e => {
  var t = i(`plan-type-helpers-5_bo2P-B`);
  var a = i(`api-workspace-2Pl_1qS4`);
  var c = i(`workspace-query-key-esVew3_m`);
  function d(e) {
    let t = new Map();
    for (let r of e) {
      var n;
      if (r.billing_period !== `annual` && r.billing_period !== `monthly`) {
        continue;
      }
      let e = (n = t.get(r.plan_type)) == null ? {} : n;
      let i = r.billing_period;
      let a = e[i];
      if (!a || r.credits < a.credits) {
        e[i] = r;
      }
      t.set(r.plan_type, e);
    }
    let r = [];
    for (let [e, {
      monthly: n,
      annual: f
    }] of t) {
      var i;
      var a;
      var o;
      var s;
      var c;
      var l;
      var u;
      var d;
      let t = n == null ? f : n;
      if (t) {
        r.push({
          id: t.id,
          name: t.name,
          plan_type: e,
          monthly: {
            price: Math.round(((i = n == null ? undefined : n.final_monthly_price) == null ? 0 : i) / 100),
            price_id: (a = n == null ? undefined : n.price_id) == null ? `` : a,
            product_id: (o = n == null ? undefined : n.product_id) == null ? `` : o
          },
          annual: {
            price: Math.round(((s = (c = f == null ? undefined : f.final_monthly_price) == null ? n == null ? undefined : n.final_monthly_price : c) == null ? 0 : s) / 100),
            price_id: (l = f == null ? undefined : f.price_id) == null ? `` : l,
            product_id: (u = f == null ? undefined : f.product_id) == null ? `` : u
          },
          currency: t.currency,
          purchased: (d = t.purchased) != null && d
        });
      }
    }
    return r;
  }
  function f(e) {
    let t = 0;
    for (let i of e) {
      var n;
      var r;
      if (i.billing_period !== `annual`) {
        continue;
      }
      let e = (n = (r = i.discount) == null ? undefined : r.percent_off) == null ? 0 : n;
      if (e > t) {
        t = e;
      }
    }
    return t;
  }
  async function p(e, t, n, r = false) {
    var i;
    var a;
    var o;
    let s = new URLSearchParams({
      plan_set_key: e,
      billing_period: t,
      with_localization: String(r)
    });
    let c = J(`/subscriptions/v2/compare?${s.toString()}`);
    let l = await fetch(c, {
      headers: n ? X(n) : an()
    });
    if (!l.ok) {
      throw Error(`Failed to fetch v2 plan comparison`);
    }
    let u = await l.json();
    return {
      plans: d((i = u.plans) == null ? [] : i),
      annualDiscount: f((a = u.plans) == null ? [] : a),
      categories: (o = u.categories) == null ? [] : o
    };
  }
  function g() {
    return (g = n(() => {
      En();
    }))();
  }
  function _(e, t) {
    return async n => {
      var r;
      var i;
      let a = await e(n);
      if (t != null && t.fresh) {
        return a;
      } else if ((r = a == null ? t == null || (i = t.getFallbackToken) == null ? undefined : i.call(t) : a) == null) {
        return null;
      } else {
        return r;
      }
    };
  }
  function y(e) {
    return Zn(e).concat(`wallet`, `auto-top-up`);
  }
  function x(e, t) {
    let n = y(e).concat(`invoices`);
    if (typeof t == `number`) {
      return n.concat(t);
    } else {
      return n;
    }
  }
  function S(e, t) {
    e.invalidateQueries({
      queryKey: y(t)
    });
    e.invalidateQueries({
      queryKey: (0, c.l)(t)
    });
  }
  function C(e, t) {
    return w({
      queryKey: (0, c.u)(e),
      queryFn: () => yn(t, e => (0, a.d)(e)),
      retryOnMount: true,
      refetchOnMount: `always`,
      refetchOnWindowFocus: e => $t(e, ge)
    });
  }
  function T(e, t, n, r, i) {
    return w({
      queryKey: n === undefined ? Zn(e) : k(e, n, r),
      queryFn: async ({
        signal: e
      }) => {
        if (i != null && i.fresh) {
          let n = await gn(() => t({
            skipCache: true
          }));
          if (!n) {
            throw Error(`No auth token`);
          }
          return (0, a.l)(n, e);
        }
        return yn(t, t => (0, a.l)(t, e));
      },
      ...((i == null ? undefined : i.fresh) && {
        staleTime: 0,
        refetchOnMount: `always`
      }),
      retryOnMount: true,
      refetchOnWindowFocus: e => $t(e, ge)
    });
  }
  function k(e, t, n) {
    let r = [...Zn(e), `session-authority`, t];
    if (n === undefined) {
      return r;
    } else {
      return [...r, `authority-revision`, n];
    }
  }
  function A(e, t) {
    return w({
      queryKey: (0, c.r)(e),
      queryFn: () => yn(t, e => (0, a.o)(e))
    });
  }
  function j(e, t, n = false) {
    return [..._e, e, t, n];
  }
  function M(e, t, n, r = false) {
    return w({
      queryKey: j(t, n, r),
      queryFn: async () => p(t, n, await e(), r)
    });
  }
  function ee(e, t) {
    return w({
      queryKey: (0, c.l)(e),
      queryFn: () => yn(t, e => (0, a.u)(e)),
      refetchInterval: e => cn(e, 60000),
      retryOnMount: true,
      refetchOnMount: true,
      refetchOnWindowFocus: e => $t(e, ge)
    });
  }
  async function F(e, t) {
    return mn().fetchQuery({
      staleTime: 0,
      ...ee(e, t)
    });
  }
  function I(e, t) {
    return w({
      queryKey: y(e),
      queryFn: () => yn(t, e => (0, a.c)(e))
    });
  }
  function L() {
    var e;
    let t = ((e = s().user) == null ? undefined : e.id) || ``;
    let n = O();
    return m({
      ...C(t, n.getToken),
      enabled: !!t
    });
  }
  function R(e) {
    var t;
    var n;
    var r;
    var i;
    let a = O();
    let o = (t = (n = (r = s().user) == null ? undefined : r.id) == null ? qt() : n) == null ? `` : t;
    let c = e == null ? undefined : e.authorityScope;
    let l = c === undefined ? o : (i = c.ownerId) == null ? `` : i;
    let u = c == null ? undefined : c.sessionId;
    let d = (0, he.useRef)(undefined);
    let f = m({
      enabled: (e == null ? undefined : e.enabled) !== false && !!l && (c === undefined || !!u),
      ...T(l, _(a.getToken, {
        fresh: e == null ? undefined : e.fresh,
        getFallbackToken: Qt
      }), c === undefined ? undefined : u, c == null ? undefined : c.revision, {
        fresh: e == null ? undefined : e.fresh
      }),
      ...((e == null ? undefined : e.keepPrevious) && c === undefined && {
        placeholderData: () => d.current
      })
    });
    if (f.data) {
      d.current = f.data;
    }
    return f;
  }
  function ne(e = true) {
    var t;
    var n;
    let r = O();
    let i = (t = (n = s().user) == null ? undefined : n.id) == null ? `` : t;
    let a = (0, he.useRef)(undefined);
    let o = m({
      enabled: !!i && e,
      placeholderData: () => a.current,
      ...A(i, r.getToken)
    });
    if (o.data) {
      a.current = o.data;
    }
    return o;
  }
  function B() {
    var e;
    let {
      isSignedIn: n
    } = O();
    let {
      data: r
    } = Ct();
    return n === true && (0, t.i)((e = r == null ? undefined : r.plan_type) == null ? `` : e);
  }
  function V() {
    let {
      data: e
    } = R();
    return e != null && !!e.isOwner || e != null && !!e.isAdmin;
  }
  function re() {
    let {
      data: e
    } = R();
    if (e) {
      if (e.isOwner) {
        return `owner`;
      } else if (e.isAdmin) {
        return `admin`;
      } else if (e.isMember) {
        return `member`;
      } else if (e.isBilling) {
        return `billing`;
      } else {
        return null;
      }
    } else {
      return null;
    }
  }
  function ie(e = true) {
    var t;
    let n = ((t = s().user) == null ? undefined : t.id) || ``;
    let r = O();
    return m({
      enabled: !!n && e,
      placeholderData: l,
      ...ee(n, r.getToken)
    });
  }
  function ae(e = true) {
    var t;
    var n;
    let r = (t = (n = s().user) == null ? undefined : n.id) == null ? `` : t;
    let i = O();
    return m({
      enabled: !!r && e,
      queryKey: (0, c.i)(r),
      queryFn: () => yn(i.getToken, e => (0, a.s)(e))
    });
  }
  function se() {
    var e;
    var t;
    let n = O();
    let r = (e = (t = s().user) == null ? undefined : t.id) == null ? `` : e;
    let i = D();
    let l = Ia();
    let {
      _: u
    } = E();
    return o({
      mutationFn: async e => {
        let t = await n.getToken();
        return (0, a.h)(t, e);
      },
      onSuccess: (e, t) => {
        i.setQueryData((0, c.i)(r), e => {
          if (!e) {
            return e;
          }
          let n = {
            ...e
          };
          for (let [e, r] of Object.entries(t)) {
            if (typeof r != `boolean`) {
              continue;
            }
            let t = n[e];
            if (t) {
              n[e] = {
                ...t,
                isEnabled: r
              };
            }
          }
          return n;
        });
        l.success(u({
          id: `HZbejb`
        }), {
          description: u({
            id: `mE22t3`
          })
        });
      },
      onError: () => {
        oe.error(u({
          id: `EaEo2m`
        }));
      }
    });
  }
  function le(e = true) {
    var t;
    var n;
    let r = (t = (n = s().user) == null ? undefined : n.id) == null ? `` : t;
    let i = O();
    return m({
      enabled: !!r && e,
      ...I(r, i.getToken)
    });
  }
  function ue(e) {
    var t;
    var n;
    var r;
    var i;
    let o = (t = (n = s().user) == null ? undefined : n.id) == null ? `` : t;
    let c = O();
    let l = (r = e == null ? undefined : e.pageSize) == null ? 10 : r;
    return v({
      queryKey: x(o, l),
      queryFn: async ({
        pageParam: e
      }) => {
        let t = await c.getToken();
        return (0, a.a)(t, {
          size: l,
          cursor: e == null ? undefined : e
        });
      },
      initialPageParam: null,
      getNextPageParam: e => e.cursor,
      enabled: ((i = e == null ? undefined : e.enabled) == null || i) && !!o
    });
  }
  function de() {
    var e;
    var t;
    let n = (e = (t = s().user) == null ? undefined : t.id) == null ? `` : e;
    let r = O();
    let i = D();
    return o({
      mutationFn: async e => {
        let t = await r.getToken();
        return (0, a.i)(t, {
          ...(e.recoveryContext ? {
            recovery_context: e.recoveryContext
          } : {}),
          threshold_credits: e.thresholdCredits,
          top_up_amount: e.topUpAmount,
          ...(e.source ? {
            source: e.source
          } : {})
        });
      },
      onSuccess: () => {
        S(i, n);
      }
    });
  }
  function fe() {
    let e = O();
    return o({
      mutationFn: async t => {
        let n = await e.getToken();
        return (0, a.r)(n, t);
      }
    });
  }
  function pe() {
    var e;
    var t;
    let n = (e = (t = s().user) == null ? undefined : t.id) == null ? `` : e;
    let r = O();
    let i = D();
    return o({
      mutationFn: async () => {
        let e = await r.getToken();
        return (0, a.n)(e);
      },
      onSuccess: () => {
        S(i, n);
      }
    });
  }
  function me() {
    var e;
    var t;
    let n = (e = (t = s().user) == null ? undefined : t.id) == null ? `` : e;
    let r = O();
    let i = D();
    return o({
      mutationFn: async () => {
        let e = await r.getToken();
        return (0, a.p)(e);
      },
      onSuccess: () => {
        S(i, n);
      }
    });
  }
  var he;
  var ge;
  var _e;
  function ve() {
    return (ve = n(() => {
      rt();
      t.t();
      g();
      tn();
      kn();
      vn();
      Pa();
      Yt();
      zt();
      N();
      b();
      h();
      te();
      u();
      P();
      he = z();
      ce();
      Tr();
      a.f();
      c.t();
      ge = 10000;
      _e = [`compare-v2`];
    }))();
  }
  r(e, {
    C: () => ee,
    S: () => T,
    _: () => le,
    a: () => pe,
    b: () => _,
    c: () => V,
    d: () => ne,
    f: () => ae,
    g: () => ue,
    h: () => fe,
    i: () => ve,
    l: () => me,
    m: () => re,
    n: () => M,
    o: () => de,
    p: () => R,
    r: () => F,
    s: () => B,
    t: () => _e,
    u: () => se,
    v: () => ie,
    w: () => C,
    x: () => k,
    y: () => L
  });
});
e(`sleep-E5B3tSVy`, e => {
  function t(e, t) {
    if (t != null) {
      t.throwIfAborted();
    }
    return new Promise((n, r) => {
      let i = () => t == null ? undefined : t.removeEventListener(`abort`, o);
      let a = setTimeout(() => {
        i();
        n();
      }, e);
      function o() {
        clearTimeout(a);
        i();
        r(t == null ? undefined : t.reason);
      }
      if (t != null) {
        t.addEventListener(`abort`, o, {
          once: true
        });
      }
    });
  }
  function i() {
    return (i = n(() => {}))();
  }
  r(e, {
    n: () => t,
    t: () => i
  });
});
e(`use-try-charge-payment-fVc5m3oK`, e => {
  var t = i(`grace-period-analytics-UGDInGS2`);
  var a = i(`api-team-billing-SAfAMKOZ`);
  var o = i(`api-team-error-8THGjQA0`);
  var c = i(`grace-period-query-2zkJ1Au3`);
  var l = i(`workspace-query-4QidcOFu`);
  var u = i(`workspace-query-key-esVew3_m`);
  var d = i(`sleep-E5B3tSVy`);
  function f(e, t, n) {
    Y({
      event_type: `grace_period_polling_finished`,
      event_properties: {
        env: Z,
        result: e,
        source: t,
        duration_ms: Math.round(performance.now() - n)
      }
    });
  }
  async function p({
    queryClient: e,
    userId: t,
    getToken: n,
    signal: r,
    source: i,
    onCheck: a
  }) {
    let o = performance.now();
    while (!r.aborted) {
      let s = performance.now() - o;
      if (s >= h) {
        f(`timeout`, i, o);
        return `timeout`;
      }
      if (a != null) {
        a(s);
      }
      let [p, g] = await ki(e.fetchQuery({
        ...(0, l.S)(t, n),
        staleTime: 0
      }));
      if (r.aborted) {
        return `aborted`;
      }
      if (g === null && !Fa(p)) {
        f(`cleared`, i, o);
        await (0, u.n)(t);
        (0, c.n)();
        return `cleared`;
      }
      await ki((0, d.n)(m, r));
    }
    return `aborted`;
  }
  var m;
  var h;
  function g() {
    return (g = n(() => {
      l.i();
      u.t();
      Xt();
      nn();
      c.t();
      m = 2500;
      h = 30000;
    }))();
  }
  function _({
    enabled: e,
    onStatusChange: t,
    onDone: n
  }) {
    var r;
    var i;
    let a = D();
    let {
      _: o
    } = E();
    let l = O();
    let u = (r = (i = s()) == null || (i = i.user) == null ? undefined : i.id) == null ? `` : r;
    let d = (0, v.useRef)(n);
    let f = (0, v.useRef)(t);
    (0, v.useEffect)(() => {
      d.current = n;
      f.current = t;
    }, [n, t]);
    (0, v.useEffect)(() => {
      var t;
      if (!e || !u) {
        return;
      }
      let n = new AbortController();
      let r = false;
      if ((t = f.current) != null) {
        t.call(f, o({
          id: `_sIuJL`
        }));
      }
      p({
        queryClient: a,
        userId: u,
        getToken: l.getToken,
        signal: n.signal,
        source: `grace_period`,
        onCheck: e => {
          if (e >= y && !r) {
            var t;
            r = true;
            if ((t = f.current) != null) {
              t.call(f, o({
                id: `ezdszy`
              }));
            }
          }
        }
      }).then(e => {
        if (e === `cleared`) {
          var t;
          if ((t = f.current) != null) {
            t.call(f, o({
              id: `4Q04MF`
            }));
          }
          d.current(`success`);
        } else if (e === `timeout`) {
          var n;
          if ((n = f.current) != null) {
            n.call(f, o({
              id: `NEK49Z`
            }));
          }
          (0, c.n)();
          d.current(`timeout`);
        }
      });
      return () => n.abort();
    }, [e, u]);
  }
  var v;
  var y;
  function b() {
    return (b = n(() => {
      zt();
      N();
      P();
      v = z();
      c.t();
      g();
      y = 10000;
    }))();
  }
  function x(e) {
    var t;
    let n = (t = e.response) == null ? undefined : t.detail;
    if (typeof n == `object` && n && !Array.isArray(n)) {
      let e = n;
      if (e.error_code === A && typeof e.url == `string`) {
        return e.url;
      }
    }
    return null;
  }
  function S(e) {
    if (e instanceof o.t) {
      var t;
      if ((t = e.getCode()) == null) {
        return `status_${e.status}`;
      } else {
        return t;
      }
    }
    return `unknown`;
  }
  function C(e) {
    if (e instanceof o.t) {
      return e.status === 404 || e.getCode() === j;
    } else {
      return false;
    }
  }
  function w(e, n, r) {
    if (e instanceof o.t && e.status === 402) {
      let r = x(e);
      if (r) {
        t.n.trackPaymentError({
          plan_type: n,
          payment_fail_reason: A
        });
        t.n.trackRedirect({
          plan_type: n
        });
        window.location.href = r;
        return;
      }
    }
    t.n.trackPaymentError({
      plan_type: n,
      payment_fail_reason: S(e)
    });
    oe.error(r._({
      id: `fWsBTs`
    }));
  }
  function T(e) {
    var n;
    let {
      _: r,
      i18n: i
    } = E();
    let {
      getToken: o
    } = O();
    let {
      data: s
    } = Ct();
    let c = (0, t.t)(s);
    let l = e == null ? undefined : e.onSuccess;
    let u = (n = e == null ? undefined : e.showToasts) != null && n;
    let [d, f] = (0, k.useState)(false);
    let [p, m] = (0, k.useState)(false);
    let [h, g] = (0, k.useState)(false);
    let [v, y] = (0, k.useState)(null);
    _({
      enabled: h,
      onStatusChange: (0, k.useCallback)(e => {
        y(e);
        if (u) {
          oe.info(e);
        }
      }, [u]),
      onDone: (0, k.useCallback)(e => {
        g(false);
        f(false);
        if (u) {
          if (e === `success`) {
            oe.success(r({
              id: `4Q04MF`
            }));
          } else {
            oe.warning(r({
              id: `NEK49Z`
            }));
          }
        }
        if (e === `success`) {
          y(r({
            id: `4Q04MF`
          }));
          setTimeout(() => y(null), 2500);
          if (l != null) {
            l();
          }
        } else {
          y(null);
        }
      }, [l, u, r])
    });
    let b = (0, k.useCallback)(async () => {
      m(true);
      try {
        let e = await o();
        if (e) {
          return await (0, a.r)(e);
        } else {
          return null;
        }
      } catch (e) {
        if (!C(e)) {
          w(e, c, i);
        }
        return null;
      } finally {
        m(false);
      }
    }, [o, c, i]);
    return {
      tryCharge: (0, k.useCallback)(async () => {
        f(true);
        y(r({
          id: `G1yjxy`
        }));
        try {
          let e = await o();
          if (!e) {
            f(false);
            y(null);
            return;
          }
          let n = `${window.location.origin}${window.location.pathname}`;
          await (0, a.m)(e, n);
          t.n.trackPaymentSuccess({
            plan_type: c
          });
          g(true);
        } catch (e) {
          f(false);
          y(null);
          w(e, c, i);
        }
      }, [o, c, r, i]),
      previewCharge: b,
      isLoading: d,
      isPreviewLoading: p,
      isPolling: h,
      statusMessage: v
    };
  }
  var k;
  var A;
  var j;
  function M() {
    return (M = n(() => {
      rt();
      a.f();
      o.n();
      zt();
      N();
      k = z();
      ce();
      t.r();
      b();
      A = `failed_to_charge_invoice`;
      j = `invoice_not_found`;
    }))();
  }
  r(e, {
    i: () => p,
    n: () => T,
    r: () => g,
    t: () => M
  });
});
e(`grace-period-info-tooltip-JRQJaTvz`, e => {
  var t = i(`grace-period-analytics-UGDInGS2`);
  var a = i(`radix-tooltip-qWVt-Hj6`);
  var o = i(`use-try-charge-payment-fVc5m3oK`);
  function _Component4(e) {
    let {
      isToggle: n
    } = e;
    let {
      _: r
    } = E();
    let {
      data: i
    } = Ct();
    let a = (0, t.t)(i);
    let {
      tryCharge: s,
      isLoading: c,
      statusMessage: d
    } = (0, o.n)();
    let f = !!i && ot(i) && mt(i);
    const Component5 = `div`;
    const Component6 = `p`;
    const Component7 = `div`;
    const Component8 = `span`;
    const Component9 = `span`;
    const Component10 = `p`;
    const Component11 = `div`;
    const Component12 = `div`;
    return <u.Fragment>{c && (0, l.createPortal)(<Component7 className={`fixed inset-0 z-9999 flex flex-col items-center justify-center gap-4 bg-black/40 backdrop-blur-sm`}><Component5 className={`size-10 animate-spin rounded-full border-3 border-white/30 border-t-white`} />{d && <Component6 className={`text-sm-medium text-white`}>{d}</Component6>}</Component7>, document.body)}<Component12 className={`flex flex-col gap-0.5 w-full sm:w-55 py-2 px-3 rounded-2xl border border-divider-primary bg-surface-primary sm:bg-surface-tertiary shadow-md shadow-black-30`}><Component10 className={`text-xs text-font-disabled font-normal`}>{n ? <u.Fragment><M id={`FHoPl_`} components={{
              0: <Component8 className={`text-font-primary`} />
            }} />{f ? r({
              id: `oUthUP`
            }) : ``}</u.Fragment> : <u.Fragment><M id={`NEeqis`} components={{
              0: <Component9 className={`text-font-primary`} />
            }} />{f ? r({
              id: `oUthUP`
            }) : ``}</u.Fragment>}</Component10>{!f && <Component11 className={`flex mt-2`}><_Component3 type={`button`} color={`brand-alpha`} size={`xs`} onClick={async e => {
            e.stopPropagation();
            if (!c) {
              t.n.trackButtonClick({
                modal_type: `tooltip`,
                button_type: `retry-payment`,
                plan_type: a
              });
              await s();
            }
          }} className={`rounded-lg!`}><M id={`OKN1Uo`} /></_Component3></Component11>}</Component12></u.Fragment>;
  }
  function c() {
    const Component13 = `span`;
    return <a.t side={`top`} sideOffset={4} zIndex={`1000000`} contentClassName={`!p-0 !bg-transparent !border-none !shadow-none !rounded-none`} content={<_Component4 />} trigger={<Component13 className={`flex items-center cursor-pointer`}><_Component5 className={`size-3.5 text-icon-warning`} /></Component13>} />;
  }
  var l;
  var u;
  function d() {
    return (d = n(() => {
      rt();
      t.r();
      a.n();
      Yi();
      N();
      la();
      l = le();
      o.t();
      u = ie();
    }))();
  }
  r(e, {
    n: () => _Component4,
    r: () => d,
    t: () => c
  });
});
e(`responsive-tooltip-G5d33gSI`, e => {
  function _Component8({
    arrow: e,
    withArrow: t
  }) {
    if (e) {
      return <A asChild={true}>{e}</A>;
    } else if (t) {
      return <A width={8} height={4} className={`fill-neutral-surface`} />;
    } else {
      return null;
    }
  }
  function o({
    content: e,
    placement: t = `top`,
    children: n,
    tooltipClassName: r = `whitespace-pre-wrap text-center max-w-100`,
    popoverClassName: o,
    dialogMaxWidth: d = true,
    dialogClassName: f,
    offset: m = 8,
    containerPadding: h = 0,
    defaultButtonLabel: v = <M id={`CE-M2e`} />,
    defaultButtonClassName: b = `px-2 py-1 rounded-sm border text-primary border-primary-5 bg-primary-5 text-caption-m`,
    isDisabled: x = false,
    disablePopoverStyle: S = false,
    onOpenChange: C,
    isOpen: w,
    triggerRef: T,
    withArrow: E = false,
    arrow: D,
    deferUntilInteraction: O = false
  }) {
    let A = pn();
    let [j, ee] = (0, c.useState)(false);
    let N = w == null ? j : w;
    let [P, F] = (0, c.useState)(!O);
    let te = (0, c.useId)();
    let I = (0, c.useRef)(false);
    (0, c.useLayoutEffect)(() => {
      var e;
      if (P && I.current) {
        I.current = false;
        if ((e = document.querySelector(`[${u}="${CSS.escape(te)}"]`)) != null) {
          e.focus();
        }
      }
    }, [P, te]);
    let L = e => {
      if (w === undefined) {
        ee(e);
      }
      if (C != null) {
        C(e);
      }
    };
    const Component14 = `button`;
    let R = n == null ? <Component14 type={`button`} className={b}>{v}</Component14> : n;
    let z = O ? <_Component6 u={te}>{R}</_Component6> : R;
    let ne = typeof e == `function` ? e(() => {
      if (w === undefined) {
        ee(false);
      }
      if (C != null) {
        C(false);
      }
    }) : e;
    let B = f == null ? (0, s.default)(`border-none bg-neutral-surface border`, `overflow-hidden shadow-2xl shadow-black-30`, `whitespace-pre-wrap text-center`, d && `max-w-100`) : f;
    if (!A && !P && !N) {
      return <_Component6 onPointerEnter={() => F(true)} onFocus={() => {
        I.current = true;
        F(true);
      }}>{z}</_Component6>;
    }
    if (A) {
      if (x) {
        return <l.Fragment>{z}</l.Fragment>;
      }
      let {
        side: e,
        align: n
      } = Si(t);
      const Component15 = `div`;
      return <_Component1 modal={true} open={N} onOpenChange={L}><_Component7 asChild={true}>{z}</_Component7>{T && <_ virtualRef={T} />}<_Component0><_Component9 side={e} align={n} sideOffset={m} collisionPadding={h} className={Ut(`z-100000`, S ? `` : Li(false, ``), o)}><Component15 className={S ? `` : B}>{ne}</Component15><_Component8 arrow={D} withArrow={E} /></_Component9></_Component0></_Component1>;
    }
    return <Wi isDisabled={x} isOpen={N} tooltip={ne} offset={m} placement={t} className={r} onOpenChange={L} withArrow={E} arrow={D}>{z}</Wi>;
  }
  var s;
  var c;
  var l;
  var u;
  function d() {
    return (d = n(() => {
      wn();
      Ci();
      Zt();
      Hi();
      N();
      I();
      s = t(j());
      x();
      c = z();
      l = ie();
      u = `data-deferred-tooltip-trigger`;
    }))();
  }
  r(e, {
    n: () => d,
    t: () => o
  });
});
e(`typography-uMjmbbQ1`, e => {
  function t(e = {}, ...t) {
    let {
      variant: n = `body-md-regular`,
      color: r,
      family: i,
      slant: a,
      tracking: d,
      truncate: f
    } = e;
    return Fi(o[n], r && s[r], i && l[i], a && c[a], d && u[d], f && `truncate`, ...t);
  }
  function i(e) {
    let {
      as: n,
      variant: r = `body-md-regular`,
      color: i,
      family: o,
      slant: s,
      tracking: c,
      truncate: l,
      className: u,
      ...d
    } = e;
    return (0, a.createElement)(n == null ? `p` : n, {
      className: t({
        variant: r,
        color: i,
        family: o,
        slant: s,
        tracking: c,
        truncate: l
      }, u),
      ...d
    });
  }
  var a;
  var o;
  var s;
  var c;
  var l;
  var u;
  function d() {
    return (d = n(() => {
      a = z();
      o = {
        "accent-2xs-bold": `text-q-accent-2xs-bold`,
        "accent-xs-bold": `text-q-accent-xs-bold`,
        "accent-sm-bold": `text-q-accent-sm-bold`,
        "accent-md-bold": `text-q-accent-md-bold`,
        "accent-lg-bold": `text-q-accent-lg-bold`,
        "accent-xl-bold": `text-q-accent-xl-bold`,
        "accent-2xl-bold": `text-q-accent-2xl-bold`,
        "accent-3xl-bold": `text-q-accent-3xl-bold`,
        "accent-4xl-bold": `text-q-accent-4xl-bold`,
        "accent-5xl-bold": `text-q-accent-5xl-bold`,
        "accent-6xl-bold": `text-q-accent-6xl-bold`,
        "body-sm-regular": `text-q-body-sm-regular`,
        "body-sm-medium": `text-q-body-sm-medium`,
        "body-sm-semi-bold": `text-q-body-sm-semi-bold`,
        "body-md-regular": `text-q-body-md-regular`,
        "body-md-medium": `text-q-body-md-medium`,
        "body-md-semi-bold": `text-q-body-md-semi-bold`,
        "body-lg-regular": `text-q-body-lg-regular`,
        "body-lg-medium": `text-q-body-lg-medium`,
        "body-lg-semi-bold": `text-q-body-lg-semi-bold`,
        "caption-xs-regular": `text-q-caption-xs-regular`,
        "caption-xs-medium": `text-q-caption-xs-medium`,
        "caption-xs-semi-bold": `text-q-caption-xs-semi-bold`,
        "caption-sm-regular": `text-q-caption-sm-regular`,
        "caption-sm-medium": `text-q-caption-sm-medium`,
        "caption-sm-semi-bold": `text-q-caption-sm-semi-bold`,
        "display-sm-medium": `text-q-display-sm-medium`,
        "display-sm-semi-bold": `text-q-display-sm-semi-bold`,
        "display-sm-bold": `text-q-display-sm-bold`,
        "display-md-medium": `text-q-display-md-medium`,
        "display-md-semi-bold": `text-q-display-md-semi-bold`,
        "display-md-bold": `text-q-display-md-bold`,
        "display-lg-medium": `text-q-display-lg-medium`,
        "display-lg-semi-bold": `text-q-display-lg-semi-bold`,
        "display-lg-bold": `text-q-display-lg-bold`,
        "headline-sm-medium": `text-q-headline-sm-medium`,
        "headline-sm-semi-bold": `text-q-headline-sm-semi-bold`,
        "headline-sm-bold": `text-q-headline-sm-bold`,
        "headline-md-medium": `text-q-headline-md-medium`,
        "headline-md-semi-bold": `text-q-headline-md-semi-bold`,
        "headline-md-bold": `text-q-headline-md-bold`,
        "headline-lg-medium": `text-q-headline-lg-medium`,
        "headline-lg-semi-bold": `text-q-headline-lg-semi-bold`,
        "headline-lg-bold": `text-q-headline-lg-bold`,
        "label-xs-regular": `text-q-label-xs-regular`,
        "label-xs-medium": `text-q-label-xs-medium`,
        "label-xs-semi-bold": `text-q-label-xs-semi-bold`,
        "label-xs-bold": `text-q-label-xs-bold`,
        "label-sm-regular": `text-q-label-sm-regular`,
        "label-sm-medium": `text-q-label-sm-medium`,
        "label-sm-semi-bold": `text-q-label-sm-semi-bold`,
        "label-sm-bold": `text-q-label-sm-bold`,
        "label-md-regular": `text-q-label-md-regular`,
        "label-md-medium": `text-q-label-md-medium`,
        "label-md-semi-bold": `text-q-label-md-semi-bold`,
        "label-md-bold": `text-q-label-md-bold`,
        "label-lg-regular": `text-q-label-lg-regular`,
        "label-lg-medium": `text-q-label-lg-medium`,
        "label-lg-semi-bold": `text-q-label-lg-semi-bold`,
        "label-lg-bold": `text-q-label-lg-bold`,
        "mono-xs-regular": `text-q-mono-xs-regular`,
        "mono-xs-medium": `text-q-mono-xs-medium`,
        "mono-xs-semi-bold": `text-q-mono-xs-semi-bold`,
        "mono-sm-regular": `text-q-mono-sm-regular`,
        "mono-sm-medium": `text-q-mono-sm-medium`,
        "mono-sm-semi-bold": `text-q-mono-sm-semi-bold`,
        "mono-md-regular": `text-q-mono-md-regular`,
        "mono-md-medium": `text-q-mono-md-medium`,
        "mono-md-semi-bold": `text-q-mono-md-semi-bold`,
        "mono-lg-regular": `text-q-mono-lg-regular`,
        "mono-lg-medium": `text-q-mono-lg-medium`,
        "mono-lg-semi-bold": `text-q-mono-lg-semi-bold`,
        "title-sm-medium": `text-q-title-sm-medium`,
        "title-sm-semi-bold": `text-q-title-sm-semi-bold`,
        "title-sm-bold": `text-q-title-sm-bold`,
        "title-md-medium": `text-q-title-md-medium`,
        "title-md-semi-bold": `text-q-title-md-semi-bold`,
        "title-md-bold": `text-q-title-md-bold`,
        "title-lg-medium": `text-q-title-lg-medium`,
        "title-lg-semi-bold": `text-q-title-lg-semi-bold`,
        "title-lg-bold": `text-q-title-lg-bold`
      };
      s = {
        primary: `text-q-text-primary`,
        secondary: `text-q-text-secondary`,
        tertiary: `text-q-text-tertiary`,
        inverse: `text-q-text-inverse`,
        disabled: `text-q-text-disabled`,
        link: `text-q-text-link`,
        brand: `text-q-text-brand`,
        danger: `text-q-text-danger`,
        success: `text-q-text-success`,
        warning: `text-q-text-warning`,
        info: `text-q-text-info`,
        "on-overlay-secondary": `text-q-text-on-overlay-secondary`,
        "on-overlay-tertiary": `text-q-text-on-overlay-tertiary`
      };
      c = {
        normal: `q-typography-normal`,
        italic: `q-typography-italic`
      };
      l = {
        "ibm-plex-mono": `q-typography-ibm-plex-mono`
      };
      u = {
        slight: `q-typography-tracking-slight`
      };
    }))();
  }
  r(e, {
    n: () => d,
    r: () => t,
    t: () => i
  });
});
e(`switch-c-qfO6kU`, e => {
  var t = i(`typography-uMjmbbQ1`);
  function _Component11({
    className: e,
    color: t = `brand`,
    size: n = `small`,
    style: r,
    ...i
  }) {
    return <_Component10 style={typeof r == `function` ? e => ({
      ...Ki(t),
      ...r(e)
    }) : {
      ...Ki(t),
      ...r
    }} className={t => Fi(`q-switch`, c[n], typeof e == `function` ? e(t) : e)} {...i}><Ba className={`q-switch-thumb`} /></_Component10>;
  }
  function o({
    label: e = `Label`,
    description: n,
    direction: r = `left`,
    size: i = `sm`,
    color: o,
    switchSize: c = i === `md` ? `default` : `medium`,
    switchProps: f,
    className: p,
    children: m,
    ...h
  }) {
    let g = <_Component11 color={o} size={c} {...f} />;
    const Component16 = `span`;
    let _ = <Component16 className={`q-switch-label-text`}><t.t as={`span`} variant={d[i]} color={`primary`} className={`q-switch-label-title`}>{m == null ? e : m}</t.t>{n ? <t.t as={`span`} variant={`label-sm-regular`} color={`tertiary`} className={`q-switch-label-description`}>{n}</t.t> : null}</Component16>;
    const Component17 = `label`;
    return <Component17 className={Fi(`q-switch-label`, l[r], u[i], p)} {...h}>{r === `left` ? g : _}{r === `left` ? _ : g}</Component17>;
  }
  var s;
  var c;
  var l;
  var u;
  var d;
  function f() {
    return (f = n(() => {
      La();
      Ra();
      t.n();
      Vi();
      s = ie();
      c = {
        small: `q-switch-small`,
        medium: `q-switch-medium`,
        default: `q-switch-default`
      };
      l = {
        left: `q-switch-label-left`,
        right: `q-switch-label-right`
      };
      u = {
        sm: `q-switch-label-sm`,
        md: `q-switch-label-md`
      };
      d = {
        sm: `label-sm-medium`,
        md: `label-md-medium`
      };
    }))();
  }
  r(e, {
    n: () => o,
    r: () => f,
    t: () => _Component11
  });
});
e(`composer-cn-YSJIUW8c`, e => {
  function t(...e) {
    return o(e);
  }
  var i;
  var a;
  var o;
  function s() {
    return (s = n(() => {
      he();
      i = e => /^(accent|body|caption|display|headline|label|mono|title)-.+$/.test(e);
      a = e => /^[a-z]+(-[a-z]+)*$/.test(e);
      o = re({
        extend: {
          classGroups: {
            "font-size": [{
              "text-q": [i]
            }, {
              "text-fnf-studio-ui": [a]
            }]
          }
        }
      });
    }))();
  }
  r(e, {
    n: () => s,
    t: () => t
  });
});
e(`composer-switch-chip-cMYFUr0F`, e => {
  var t = i(`switch-c-qfO6kU`);
  var a = i(`composer-cn-YSJIUW8c`);
  var o = i(`tooltip-ea7xULmD`);
  var s;
  function c() {
    return (c = n(() => {
      s = `max-w-none rounded-q-200 border border-(--fnf-studio-ui-legacy-tooltip-edge) bg-(--fnf-studio-ui-legacy-tooltip-fill) px-2 py-1 text-(--fnf-studio-ui-legacy-tooltip-text) shadow-(--fnf-studio-ui-legacy-tooltip-shadow) will-change-auto`;
    }))();
  }
  function l({
    label: e,
    switchLabel: n,
    checked: r,
    disabled: i = false,
    tone: c = `default`,
    toggleFrom: l = `chip`,
    tooltip: p,
    info: m,
    legacySwitchColor: h,
    legacyTooltipOnChip: g = false,
    legacyBareTooltip: _ = false,
    legacyTooltipEndMargin: v = false,
    onChange: y,
    className: b,
    ...x
  }) {
    let S = c !== "default";
    let C = <t.t color={`success`} size={S ? `medium` : `small`} checked={r} disabled={i} aria-label={n} className={(0, a.t)(S && d, f, h === `brand` && `[--q-switch-track-bg-checked:var(--fnf-studio-ui-legacy-switch-on-brand)]!`, `data-[disabled]:opacity-100!`)} />;
    let w = e => {
      let t = e.target;
      if (!i && t.tagName !== `INPUT`) {
        if (l !== `switch` || t.closest(`[role="switch"]`)) {
          y(!r);
        }
      }
    };
    let T = (0, a.t)(_ ? `max-w-none rounded-none bg-transparent p-0 text-(--fnf-studio-ui-legacy-chip-text) shadow-none will-change-auto` : s, v && `[&>*]:me-1`);
    const Component18 = `button`;
    const Component19 = `span`;
    const Component20 = `span`;
    const Component21 = `div`;
    let E = <Component21 {...x} data-slot={`composer-switch-chip`} data-checked={r ? `` : undefined} data-disabled={i ? `` : undefined} className={(0, a.t)(`flex h-8 shrink-0 items-center justify-center gap-1 rounded-q-200 bg-q-transparent-light-05 hover:bg-q-transparent-light-10`, l === `chip` && `cursor-pointer`, i && `cursor-not-allowed opacity-60 hover:bg-q-transparent-light-05`, S ? `border border-transparent px-3 py-2.5 text-fnf-studio-ui-chip-brand` : `px-2 py-1 [&_svg]:size-4`, c === `brand` && `text-q-brand-primary`, c === `neutral` && `text-(--fnf-studio-ui-legacy-chip-text)`, b)} onClick={w}>{m && <o.t.Root delay={0}><o.t.Trigger render={<Component18 type={`button`} aria-label={m.label} className={`flex shrink-0 text-(--fnf-studio-ui-color-icon-muted) outline-none hover:text-q-icon-primary focus-visible:text-q-icon-primary`} />}><_Component12 className={`size-4`} /></o.t.Trigger><o.t.Content side={`top`} sideOffset={8} className={(0, a.t)(`max-w-none rounded-q-200 border border-(--fnf-studio-ui-legacy-tooltip-edge) bg-(--fnf-studio-ui-legacy-tooltip-fill) px-2 py-1 text-(--fnf-studio-ui-legacy-tooltip-text) shadow-(--fnf-studio-ui-legacy-tooltip-shadow) will-change-auto`, `max-w-60`)}>{m.content}</o.t.Content></o.t.Root>}{c === `brand` ? e : <Component19 className={(0, a.t)(`whitespace-nowrap`, c === "default" && `px-1 text-fnf-studio-ui-chip-label`)}>{e}</Component19>}{p && !g ? <o.t.Root delay={0}><o.t.Trigger render={<Component20 className={`relative flex items-center`} />}>{C}</o.t.Trigger><o.t.Content side={`top`} sideOffset={8} className={T}>{p}</o.t.Content></o.t.Root> : C}</Component21>;
    if (!p || !g) {
      return E;
    } else {
      return <o.t.Root delay={0}><o.t.Trigger render={E} /><o.t.Content side={`top`} sideOffset={4} className={T}>{p}</o.t.Content></o.t.Root>;
    }
  }
  var u;
  var d;
  var f;
  function p() {
    return (p = n(() => {
      sa();
      t.r();
      o.n();
      a.n();
      c();
      u = ie();
      d = `[--q-switch-track-width:calc(var(--hf-space-800)+var(--hf-space-100))]! [--q-switch-track-height:var(--hf-space-600)]! [--q-switch-padding:var(--hf-space-050)]! [&_.q-switch-thumb]:top-1!`;
      f = `[--q-switch-track-bg:var(--fnf-studio-ui-legacy-switch-off)]! [--q-switch-track-bg-checked:var(--fnf-studio-ui-legacy-switch-on)]! [--q-switch-thumb-border:transparent]! [--q-switch-thumb-shadow-soft:var(--fnf-studio-ui-legacy-switch-thumb-shadow)]! [--q-switch-thumb-shadow-strong:0_0_transparent]! focus-visible:shadow-(--fnf-studio-ui-legacy-switch-focus-ring)! overflow-visible! [&_.q-switch-thumb]:will-change-auto!`;
    }))();
  }
  r(e, {
    i: () => c,
    n: () => p,
    r: () => s,
    t: () => l
  });
});
e(`batch-quality-unlimited-cta-i-o0EfH8`, e => {
  var a = i(`legacy-chip-seam-23EhWiK8`);
  var o = i(`switch-box-GJ5Eptlq`);
  var s = i(`grace-period-info-tooltip-JRQJaTvz`);
  var c = i(`responsive-tooltip-G5d33gSI`);
  var l = i(`composer-switch-chip-cMYFUr0F`);
  var u;
  var d;
  var f;
  var p;
  var m;
  var h;
  function g() {
    return (g = n(() => {
      u = t(j());
      d = `h-10! justify-center!`;
      f = `rounded-xl`;
      p = `border border-primary-5`;
      m = `bg-neutral-surface! md:bg-neutral-surface-subtle!`;
      h = (0, u.default)(d, f, p, m);
    }))();
  }
  function _(e) {
    return e === `form-settings` || e === `form-settings-narrow`;
  }
  function _Component14({
    variant: e
  }) {
    switch (e) {
      case `batch-size`:
        const Component22 = `span`;
        return <Component22><M id={`Sa_hiK`} /></Component22>;
      case `batch-size-and-basic-quality`:
        const Component23 = `span`;
        return <Component23><M id={`Bg-dh-`} /></Component23>;
      case `quality-1k`:
        const Component24 = `span`;
        return <Component24><M id={`m3gi1M`} /></Component24>;
      case `quality-1k-2k`:
        const Component25 = `span`;
        const Component26 = `div`;
        return <Component26 className={`flex flex-col items-start justify-start`}><Component25><M id={`v_1PtF`} /></Component25></Component26>;
      case `eligible-resolution`:
        const Component27 = `span`;
        const Component28 = `div`;
        return <Component28 className={`flex flex-col items-start justify-start`}><Component27><M id={`zszXme`} /></Component27></Component28>;
      case `eligible-settings`:
        const Component29 = `span`;
        const Component30 = `div`;
        return <Component30 className={`flex flex-col items-start justify-start`}><Component29><M id={`Mn7qs6`} /></Component29></Component30>;
      case `standard-queue`:
        const Component31 = `span`;
        const Component32 = `span`;
        const Component33 = `div`;
        return <Component33 className={`flex flex-col items-start justify-start`}><Component31><M id={`pDXYU4`} /></Component31><Component32><M id={`Dz943-`} /></Component32></Component33>;
      case `runs-standard-queue`:
        const Component34 = `span`;
        const Component35 = `span`;
        const Component36 = `div`;
        const Component37 = `div`;
        return <Component37 className={`flex flex-col items-start justify-start`}><Component36 className={`flex flex-col items-start justify-start`}><Component34><M id={`vzZCRt`} /></Component34><Component35><M id={`Dz943-`} /></Component35></Component36></Component37>;
      case `relax-queue-until-november-30`:
        const Component38 = `span`;
        const Component39 = `span`;
        const Component40 = `span`;
        const Component41 = `div`;
        const Component42 = `div`;
        return <Component42 className={`flex flex-col items-start justify-start`}><Component38><M id={`Q6sYP9`} /></Component38><Component41 className={`flex flex-col items-start justify-start`}><Component39><M id={`nbd-Tm`} /></Component39><Component40><M id={`Dz943-`} /></Component40></Component41></Component42>;
      case `relax-queue`:
        const Component43 = `span`;
        const Component44 = `span`;
        const Component45 = `div`;
        const Component46 = `div`;
        return <Component46 className={`flex flex-col items-start justify-start`}><Component45 className={`flex flex-col items-start justify-start`}><Component43><M id={`nbd-Tm`} /></Component43><Component44><M id={`Dz943-`} /></Component44></Component45></Component46>;
      default:
        return y(e);
    }
  }
  function y(e) {
    return null;
  }
  function b(e) {
    let {
      surface: t = `pill`,
      upgradeSurface: n = t,
      getExtraClassName: r,
      getBatchSize: i,
      maxBatchSize: a,
      extraCanBeUnlimited: o,
      hide: s,
      requireCanBeUnlimited: c = false,
      marketplaceTry: l = false,
      toggle: u = `can-be-unlimited`,
      tooltip: d,
      batchSizeTooltip: f,
      tooltipRestrictions: p = []
    } = e;
    let m = D[t];
    let h = (0, w.default)(D[n], _(n) && `cursor-pointer`);
    return function (e) {
      var t;
      var n;
      let {
        status: g,
        params: _,
        isUseUnlimited: v,
        onUseUnlimitedChange: y,
        onSettingsChange: b,
        onTryUnlimited: C
      } = e;
      let E = l ? C : undefined;
      if (!g.isPromotionAvailable && !E || c && !g.canBeUnlimited || s != null && s(e)) {
        return null;
      }
      let D = i == null ? undefined : i(_);
      let O = (D == null ? 0 : D) > (a == null ? 1 : a);
      let k = a === undefined || !D || D <= a;
      let A = g.canBeUnlimited && k && ((t = o == null ? undefined : o(e)) == null || t);
      let j = r == null ? undefined : r(_);
      if (g.shouldUpgrade) {
        if (!g.isOfferAvailable && !E) {
          return null;
        }
        let e = E == null ? g.dispatchUpsale : E;
        return <_Component13 className={(0, w.default)(h, j)} onTry={e} tryFromSwitch={!!E} />;
      }
      let M = {
        params: _,
        status: g,
        batchSizeRestriction: O
      };
      let ee = f && O ? f : undefined;
      let N = ee == null ? (n = p.find(e => e.when(M))) == null ? undefined : n.content : ee;
      let P = u !== `can-be-unlimited` && g.areLimitedSettingsSelected;
      let F = (u === `always` || A && !P) && v;
      return <S className={(0, w.default)(m, j)} checked={F} onToggle={() => {
        if (u === `always` || A && !P) {
          y(!v);
        } else if (u === `can-be-unlimited-and-settings-or-upsell` && !A) {
          g.dispatchUpsale();
        } else {
          b();
        }
      }} tooltip={N == null ? d : N} gracePeriod={g.isGracePeriodActive && g.hasUnlim} />;
    };
  }
  function _Component13({
    className: e,
    onTry: t,
    tryFromSwitch: n
  }) {
    let {
      _: r
    } = E();
    if ((0, a.r)()) {
      return <l.t tone={`brand`} label={<M id={`NIuIk1`} />} switchLabel={r({
        id: `LKwnGD`
      })} checked={false} onChange={t} />;
    } else {
      const Component47 = `div`;
      return <Component47 onClick={t} className={e}><M id={`NIuIk1`} /><o.t checked={false} size={`sm`} onChange={e => {
          if (n && e) {
            t();
          }
        }} /></Component47>;
    }
  }
  function S({
    className: e,
    checked: t,
    onToggle: n,
    tooltip: r,
    gracePeriod: i
  }) {
    let {
      _: u
    } = E();
    if ((0, a.r)()) {
      return <l.t tone={`brand`} toggleFrom={`switch`} label={<M id={`NIuIk1`} />} switchLabel={u({
        id: `LKwnGD`
      })} checked={t} disabled={i} tooltip={i ? <s.n isToggle={true} /> : <_Component14 variant={r} />} legacyTooltipOnChip={i} legacyBareTooltip={i} legacyTooltipEndMargin={true} onChange={n} />;
    } else {
      const Component48 = `button`;
      const Component49 = `div`;
      return <Component49 className={e}><M id={`NIuIk1`} /><c.t content={<_Component14 variant={r} />}><Component48 type={`button`} className={`relative flex items-center`}><o.t onChange={n} checked={t} size={`sm`} /></Component48></c.t></Component49>;
    }
  }
  function C(e) {
    return t => {
      let n = e == null ? undefined : e(t);
      if (n && n > 1) {
        return {
          id: `Sa_hiK`
        };
      } else {
        return {
          id: `miajER`
        };
      }
    };
  }
  var w;
  var T;
  var D;
  function O() {
    return (O = n(() => {
      g();
      s.r();
      c.n();
      o.n();
      l.n();
      a.n();
      N();
      w = t(j());
      T = ie();
      D = {
        pill: (0, w.default)(`h-10 justify-between md:justify-center`, `border border-primary-5 rounded-xl`, `bg-neutral-surface-subtle md:bg-neutral-surface-subtle`, `w-full md:w-auto`, `text-font-brand text-caption-l font-medium`, `flex items-center px-3 py-2.5 gap-1`),
        "pill-start": (0, w.default)(`h-10 justify-between`, `border border-primary-5 rounded-xl`, `bg-neutral-surface-subtle md:bg-neutral-surface-subtle`, `w-full md:w-auto`, `text-font-brand text-caption-l font-medium`, `flex items-center px-3 py-2.5 gap-1`),
        "form-settings": (0, w.default)(h, `text-font-brand text-caption-l font-medium`, `flex items-center px-3 py-2.5 gap-1`),
        "form-settings-narrow": (0, w.default)(h, `w-min md:w-auto text-font-brand text-caption-l font-medium`, `flex items-center px-3 py-2.5 gap-1`)
      };
    }))();
  }
  r(e, {
    a: () => g,
    i: () => h,
    n: () => C,
    r: () => O,
    t: () => b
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
e(`builder-qs_tXeTH`, e => {
  var t = i(`unlimited-grant-list-ssvswT4g`);
  function a(e, n, r) {
    var i;
    var a;
    var o;
    var s;
    var c;
    var l;
    return [[e.modes, (i = n.getModes) == null ? undefined : i.call(n, r)], [e.resolutions, (a = n.getResolution) == null ? undefined : a.call(n, r)], [e.qualities, (o = n.getQuality) == null ? undefined : o.call(n, r)], [e.output_formats, (s = n.getOutputFormat) == null ? undefined : s.call(n, r)], [e.dynamic_ranges, (c = n.getDynamicRange) == null ? undefined : c.call(n, r)], [e.durations, (l = n.getDuration) == null ? undefined : l.call(n, r)]].every(([e, n]) => (0, t.t)(e, n || undefined));
  }
  function o() {
    return new s();
  }
  var s;
  function c() {
    return (c = n(() => {
      ut();
      s = class {
        constructor() {
          this.config = {};
          this._wsConfigOptions = null;
        }
        fromWsConfig(e, t, n) {
          let r;
          let i;
          if (typeof t == `string`) {
            r = t;
            i = n;
          } else if (t && typeof t == `object`) {
            i = t;
          }
          this._wsConfigOptions = {
            jobSetType: e,
            model: r,
            ...i
          };
          this.config.promotion = {
            getDeadlineDate: e => {
              var t;
              let n = this._findWsSetting(e);
              if (!n) {
                return new Date(0);
              }
              let r = e.workspaceType === `shared` ? (t = n.team_end_date) == null ? n.end_date : t : n.end_date;
              if (r) {
                return new Date(r);
              } else {
                return new Date(0);
              }
            }
          };
          this.config.eligibility = {
            isUnlimitedFor: (e, t) => {
              var n;
              if ((n = this._wsConfigOptions) != null && n.getBatchSize) {
                let e = this._wsConfigOptions.getBatchSize(t);
                if (e && e > 1) {
                  return false;
                }
              }
              let r = this._matchingSettings(e, t);
              return r.length !== 0 && r.some(e => this._settingCoversParams(e, t));
            }
          };
          this.config.modelAccess = {
            isModelAllowedForPlan: (e, t) => {
              var n;
              var r;
              return !!this._findWsSetting(e, t) && ((n = this._wsConfigOptions) == null || !n.model || (r = this._wsConfigOptions) == null || !r.getModel || this._wsConfigOptions.getModel(t) === this._wsConfigOptions.model);
            }
          };
          return this;
        }
        _getDeadline(e, t) {
          var n;
          let r = t === `shared` ? (n = e.team_end_date) == null ? e.end_date : n : e.end_date;
          if (r) {
            return new Date(r).getTime();
          } else {
            return 0;
          }
        }
        _matchingSettings(e, t) {
          var n;
          var r;
          if (!this._wsConfigOptions || !e.workspaceSettings) {
            return [];
          }
          let {
            jobSetType: i,
            model: a
          } = this._wsConfigOptions;
          let o = Array.isArray(i) ? i : [i];
          let s = a == null ? t === undefined || (n = (r = this._wsConfigOptions).getModel) == null ? undefined : n.call(r, t) : a;
          let c = e.workspaceSettings.unlimited_settings.filter(t => {
            var n;
            if (!o.includes(t.job_set_type) || !Dt(t, e.workspaceType, (n = e.nowMs) == null ? null : n)) {
              return false;
            } else {
              return !s || t.models.length === 0 || t.models.includes(s);
            }
          });
          c.sort((t, n) => this._getDeadline(n, e.workspaceType) - this._getDeadline(t, e.workspaceType));
          return c;
        }
        _settingCoversParams(e, t) {
          var n;
          var r;
          let i = this._wsConfigOptions;
          if (!i) {
            return true;
          }
          let o = (n = i.getMode) == null ? undefined : n.call(i, t);
          if (o && e.mode && o !== e.mode || !a(e, i, t)) {
            return false;
          }
          let s = (r = i.getMaxDuration) == null ? undefined : r.call(i, t);
          return !s || !e.max_duration || !(s > e.max_duration);
        }
        _findWsSetting(e, n) {
          let r = this._matchingSettings(e, n);
          if (r.length === 0) {
            return;
          }
          let i = {
            job_set_type: r[0].job_set_type,
            models: [],
            resolutions: [],
            qualities: [],
            output_formats: [],
            dynamic_ranges: [],
            durations: [],
            modes: [],
            end_date: r[0].end_date,
            team_end_date: r[0].team_end_date,
            mode: r[0].mode,
            max_duration: r[0].max_duration,
            is_365: r[0].is_365
          };
          for (let e of r) {
            for (let n of [`models`, `resolutions`, `qualities`, `output_formats`, `dynamic_ranges`, `durations`, `modes`]) {
              (0, t.r)(i[n], e[n]);
            }
            if (e.max_duration && (!i.max_duration || e.max_duration > i.max_duration)) {
              i.max_duration = e.max_duration;
            }
          }
          return i;
        }
        withEligiblePlans(e) {
          this.config.eligiblePlans = e;
          return this;
        }
        withPromotionDeadline(e, t) {
          this.config.promotion = {
            getDeadlineDate: e,
            apiDeadlineField: t
          };
          return this;
        }
        withOfferDeadline(e, t) {
          if (!this.config.promotion) {
            throw Error(`UnlimitedConfigBuilder: Must call withPromotionDeadline before withOfferDeadline`);
          }
          this.config.promotion = {
            ...this.config.promotion,
            offerDeadlineDate: e,
            apiOfferDeadlineField: t
          };
          return this;
        }
        withPromotionAvailable(e) {
          if (!this.config.promotion) {
            throw Error(`UnlimitedConfigBuilder: Must call withPromotionDeadline before withPromotionAvailable`);
          }
          this.config.promotion = {
            ...this.config.promotion,
            promotionAvailableChecker: {
              isPromotionAvailableFor: e
            }
          };
          return this;
        }
        withEligibilityChecker(e) {
          this.config.eligibility = {
            isUnlimitedFor: e
          };
          return this;
        }
        withModelAccessChecker(e) {
          this.config.modelAccess = {
            isModelAllowedForPlan: e
          };
          return this;
        }
        withAnalytics(e, t) {
          this.config.analytics = {
            upgradeReason: e,
            turboReason: t || e
          };
          return this;
        }
        withCTA(e) {
          this.config.cta = e;
          return this;
        }
        build() {
          if (!this.config.promotion) {
            throw Error(`UnlimitedConfigBuilder: promotion is required (use fromWsConfig or withPromotionDeadline)`);
          }
          if (!this.config.eligibility) {
            throw Error(`UnlimitedConfigBuilder: eligibility checker is required (use fromWsConfig or withEligibilityChecker)`);
          }
          if (!this.config.modelAccess) {
            throw Error(`UnlimitedConfigBuilder: model access checker is required (use fromWsConfig or withModelAccessChecker)`);
          }
          if (!this.config.analytics) {
            throw Error(`UnlimitedConfigBuilder: analytics is required`);
          }
          if (!this.config.cta) {
            throw Error(`UnlimitedConfigBuilder: cta is required`);
          }
          if (this._wsConfigOptions) {
            this.config.wsConfig = this._wsConfigOptions;
          }
          return this.config;
        }
      };
    }))();
  }
  r(e, {
    n: () => c,
    t: () => o
  });
});
e(`keyframe-form-media-store-Ue_bHmew`, e => {
  function t(e) {
    return {
      media: e,
      type: `plain-media-entry`
    };
  }
  function i(e) {
    var t;
    return (e == null ? undefined : e.type) === `plain-media-entry` && Ui((t = e.media) == null ? undefined : t.url);
  }
  function a(e) {
    if (e.type === `background-media-entry`) {
      return e.previewUrl;
    } else if (Ui(e.media.url)) {
      return e.media.url;
    } else {
      return ``;
    }
  }
  async function o() {
    let e = L(f).medias;
    return Promise.all(e.map(s));
  }
  async function s(e) {
    let t = e.type === `plain-media-entry` ? e.media : await e.promise;
    if (!Ui(t.url)) {
      throw Error(`Untrusted keyframe input image URL`);
    }
    return t;
  }
  async function c(e, t = 4) {
    let n = await nt(e, `image`, `raw`);
    if (!n || n.id !== e || !Ne(n.type) || !Ui(n.url)) {
      throw Error(`Keyframe input image is unavailable`);
    }
    u(n.id, n.url, n.type, t);
  }
  function l(e) {
    f.medias = f.medias.filter((t, n) => n !== e);
  }
  function u(e, n, r, i = 4) {
    if (!Ui(n)) {
      return;
    }
    let a = f.medias;
    let o = t({
      id: e,
      url: n,
      type: r
    });
    if (a.length < i) {
      f.medias = [...a, o];
      return;
    }
    let s = [...a];
    s[p] = o;
    f.medias = s;
    p = (p + 1) % i;
  }
  var d;
  var f;
  var p;
  function m() {
    return (m = n(() => {
      G();
      we();
      He();
      xi();
      ue();
      d = function (e) {
        e.Plain = `plain-media-entry`;
        e.Background = `background-media-entry`;
        return e;
      }({});
      f = H(U({
        formId: `hf:keyframe:form`,
        createFormFn: (e = {}) => {
          var t;
          return {
            medias: ((t = e.medias) == null ? undefined : t.filter(i)) || [],
            character_media: i(e.character_media) ? e.character_media : null,
            scene_media: i(e.scene_media) ? e.scene_media : null
          };
        }
      })).store;
      p = 0;
    }))();
  }
  r(e, {
    a: () => o,
    c: () => f,
    i: () => s,
    l: () => l,
    n: () => c,
    o: () => a,
    r: () => t,
    s: () => m,
    t: () => d
  });
});
e(`api-model-p95gDCeH`, e => {
  var t;
  function i() {
    return (i = n(() => {
      t = function (e) {
        e.PORTRAIT = `3:4`;
        e.TWO_THREE = `2:3`;
        e.THREE_TWO = `3:2`;
        e.VERTICAL = `9:16`;
        e.SQUARE = `1:1`;
        e.LANDSCAPE = `4:3`;
        e.WIDE = `16:9`;
        e.AUTO = `Auto`;
        return e;
      }({});
    }))();
  }
  r(e, {
    n: () => i,
    t: () => t
  });
});
e(`reason-registry-4ZFgliQc`, e => {
  function t(e) {
    return a.getEligiblePlans(e);
  }
  var i;
  var a;
  function o() {
    return (o = n(() => {
      i = class {
        constructor() {
          this.reasonToConfig = new Map();
        }
        register(e) {
          var t;
          if ((t = e.analytics) != null && t.turboReason) {
            this.reasonToConfig.set(e.analytics.turboReason, e);
          }
          return this;
        }
        getConfig(e) {
          return this.reasonToConfig.get(e);
        }
        getEligiblePlans(e) {
          let t = this.getConfig(e);
          if (t == null) {
            return undefined;
          } else {
            return t.eligiblePlans;
          }
        }
      };
      a = new i();
    }))();
  }
  r(e, {
    n: () => o,
    r: () => a,
    t: () => t
  });
});
e(`registry-UFBZ8Dz9`, e => {
  var t;
  var i;
  function a() {
    return (a = n(() => {
      t = class {
        constructor() {
          this.registry = new Map();
        }
        register(e, ...t) {
          for (let n of t) {
            this.registry.set(n, e);
          }
          return this;
        }
        get(e) {
          return this.registry.get(e);
        }
        has(e) {
          return this.registry.has(e);
        }
        getRegisteredModels() {
          return Array.from(this.registry.keys());
        }
        clear() {
          this.registry.clear();
        }
      };
      i = new t();
    }))();
  }
  r(e, {
    n: () => i,
    t: () => a
  });
});
e(`faceswap-form-store-hkv4VRiM`, e => {
  var t = i(`batch-quality-unlimited-cta-i-o0EfH8`);
  var a = i(`builder-qs_tXeTH`);
  var o = i(`keyframe-form-media-store-Ue_bHmew`);
  var s = i(`api-model-p95gDCeH`);
  var c = i(`reason-registry-4ZFgliQc`);
  var l = i(`registry-UFBZ8Dz9`);
  var u;
  var d;
  function f() {
    return (f = n(() => {
      t.r();
      a.n();
      c.n();
      l.t();
      new Date(Date.UTC(2025, 11, 12, 0, 0, 0));
      new Date(Date.UTC(2026, 10, 5, 0, 0, 0));
      new Date(Date.UTC(2025, 11, 12, 0, 0, 0));
      u = (0, t.t)({
        surface: `form-settings`,
        requireCanBeUnlimited: true,
        toggle: `always`,
        tooltip: `relax-queue-until-november-30`
      });
      d = (0, a.t)().fromWsConfig(`text2keyframes`).withAnalytics(`keyframes-cta`, `access-unlimited-keyframes`).withCTA({
        featureName: `Keyframes`,
        featureNameMsg: {
          id: `_0P3M_`
        },
        getChangeSettingsMessage: (0, t.n)(),
        customCTARenderer: u
      }).build();
      l.n.register(d, `keyframes`);
      c.r.register(d);
    }))();
  }
  function p() {
    return (p = n(() => {
      s.n();
      f();
    }))();
  }
  function m(e = {}) {
    var t;
    var n;
    var r;
    var i;
    return {
      characterMedia: ((t = e.characterMedia) == null ? undefined : t.type) === o.t.Plain ? e.characterMedia : null,
      sceneMedia: ((n = e.sceneMedia) == null ? undefined : n.type) === o.t.Plain ? e.sceneMedia : null,
      aspectRatio: (r = e.aspectRatio) == null ? s.t.PORTRAIT : r,
      quality: (i = e.quality) == null ? `1600p` : i,
      use_unlimited: false
    };
  }
  var h;
  var g;
  var _;
  var v;
  function y() {
    return (y = n(() => {
      G();
      o.s();
      p();
      rn();
      h = H(U({
        formId: `hf:image:faceswap-form`,
        createFormFn: m
      }));
      g = h.store;
      _ = H(U({
        formId: `hf:image:instruct-faceswap-form`,
        createFormFn: m
      }));
      v = _.store;
      Bt(() => {
        h.setFormState(m());
        _.setFormState(m());
      });
    }))();
  }
  r(e, {
    a: () => v,
    i: () => y,
    n: () => g,
    o: () => f,
    r: () => h,
    s: () => d,
    t: () => m
  });
});
e(`gpt-form-store-oO2CwVcz`, e => {
  function t(e = {}) {
    var t;
    var n;
    return {
      aspectRatio: (t = Object.values(ka).find(t => t === (e == null ? undefined : e.aspectRatio))) == null ? ka.SQUARE : t,
      styleId: (e == null ? undefined : e.styleId) || `gpt_general`,
      quality: (e == null ? undefined : e.quality) || `medium`,
      batch_size: (n = e == null ? undefined : e.batch_size) == null ? 1 : n,
      use_unlimited: false
    };
  }
  function i() {
    return (i = n(() => {
      Da();
    }))();
  }
  function a(e) {
    if (e.batch_size !== undefined) {
      c.batch_size = e.batch_size;
    }
    if (e.use_unlimited !== undefined) {
      c.use_unlimited = e.use_unlimited;
    }
  }
  function o(e) {
    try {
      if (!e || typeof e != `object` || Array.isArray(e)) {
        return;
      }
      let n = e;
      W.setFormState(q({
        prompt: e.prompt,
        inputImages: e.input_images
      }));
      s.setFormState(t({
        ...n,
        styleId: n.style_id,
        aspectRatio: n.size ? Oa(n.size) : undefined
      }));
    } catch (e) {
      console.error(`cannot recreate gpt form`, e);
    }
  }
  var s;
  var c;
  var l;
  var u;
  function d() {
    return (d = n(() => {
      G();
      i();
      K();
      et();
      Da();
      s = H(U({
        formId: `hf:gpt-form`,
        createFormFn: t
      }));
      c = s.store;
      l = H(U({
        formId: `hf:instruct-gpt-form`,
        createFormFn: t
      }));
      u = l.store;
    }))();
  }
  r(e, {
    a: () => o,
    c: () => i,
    i: () => u,
    n: () => s,
    o: () => a,
    r: () => d,
    s: () => t,
    t: () => c
  });
});
e(`form-actions-wqoKBQSB`, e => {
  var t = i(`seedream-form-store-dmGNJ-Lh`);
  var a = i(`wan2-2-form-store-9C6IvqWn`);
  var o = i(`soul-v2-form-store-uJzMhfiC`);
  var s = i(`soul-form-store-5Io3n3Es`);
  var c = i(`faceswap-form-store-hkv4VRiM`);
  var l = i(`gpt-form-store-oO2CwVcz`);
  function u(e) {
    if (e === `soul`) {
      return s.a.characterStyleId;
    }
    if (e === `soul-v2`) {
      return o.i.characterStyleId;
    }
    if (e === `soul-cinematic`) {
      return Ft.characterStyleId;
    }
  }
  function d(e, t, n) {
    if (e === `soul` && n) {
      s.a.characterStyleId = t;
      s.a.characterStyleStrength = 1;
    } else if (e === `soul-v2` && n) {
      o.i.characterStyleId = t;
      o.i.customReferenceStrength = 1;
    } else if (e === `soul-cinematic` && n) {
      Ft.characterStyleId = t;
      Ft.customReferenceStrength = 1;
    } else {
      throw Error(`Invalid value passed`);
    }
  }
  function f(e) {
    s.a.styleMode = `single-style`;
    if (e === `soul-cinematic`) {
      Ft.characterStyleId = undefined;
    } else if (e === `soul-v2`) {
      o.i.characterStyleId = null;
    } else {
      s.a.characterStyleId = null;
      s.a.characterStyleStrength = null;
    }
  }
  function p(e) {
    if (e === `soul`) {
      return s.a.styleId;
    } else if (e === `soul-cinematic` || e === `soul_cinematic`) {
      return Ft.styleId;
    } else if (e === `soul-v2`) {
      return o.i.styleId;
    } else if (e === `gpt`) {
      return l.t.styleId;
    } else {
      return ``;
    }
  }
  function m(e, t) {
    if (e === `soul`) {
      let e = s.a.styleMode;
      if (e === `single-style`) {
        s.o.setFormState({
          styleId: t,
          characterStyleId: null,
          characterStyleStrength: null
        });
      }
      if (e === `mix-style` || e === `character-style`) {
        s.o.setFormState({
          styleId: t
        });
      }
    } else if (e === `soul-cinematic` || e === `soul_cinematic`) {
      Ft.styleId = t;
    } else if (e === `soul-v2`) {
      o.i.styleId = t;
    } else if (e === `gpt`) {
      l.t.styleId = t;
    } else if (e !== `kontext` && e !== `multi` && e !== `wan2`) {
      throw Error(`Not implemented`);
    }
  }
  function h(e, t) {
    let n = q(e);
    let r = (0, l.s)(t);
    W.setFormState(n);
    l.n.setFormState(r);
  }
  function g(e, t) {
    let n = q(e);
    let r = Nt(t.imageReference);
    let i = (0, s.s)({
      ...t,
      imageReference: r,
      isImageReference: !!r
    });
    W.setFormState(n);
    s.o.setFormState(i);
  }
  function _(e, t) {
    let n = q(e);
    let r = Nt(t.imageReference);
    let i = (0, o.o)({
      ...t,
      imageReference: r,
      isImageReference: !!r
    });
    W.setFormState(n);
    o.a.setFormState(i);
  }
  function v(e, n) {
    let r = q(e);
    let i = (0, t.t)(n);
    W.setFormState(r);
    t.o.setFormState(i);
  }
  function y(e, n) {
    let r = q(e);
    let i = (0, t.c)(n);
    W.setFormState(r);
    t.f.setFormState(i);
  }
  function b(e, n) {
    let r = q(e);
    let i = (0, t.m)({
      ...n,
      use_seedream_bonus: t.v.store.use_seedream_bonus
    });
    W.setFormState(r);
    t.v.setFormState(i);
  }
  function x(e, t) {
    let n = q(e);
    let r = (0, a.c)(t);
    W.setFormState(n);
    a.a.setFormState(r);
  }
  function S(e, t) {
    let n = q(e);
    let r = (0, a.y)(t);
    W.setFormState(n);
    a.h.setFormState(r);
  }
  function C(e, n) {
    let r = q(e);
    let i = (0, t.O)(n);
    W.setFormState(r);
    t.A.setFormState(i);
  }
  function w(e, t) {
    let n = q(e);
    let r = (0, c.t)(t);
    W.setFormState(n);
    c.r.setFormState(r);
  }
  function T(e, n) {
    let r = q(e);
    let i = (0, t.x)(n);
    W.setFormState(r);
    t.T.setFormState(i);
  }
  function E(e, n) {
    let r = q(e);
    let i = (0, t.P)(n);
    W.setFormState(r);
    t.L.setFormState(i);
  }
  function D() {
    return (D = n(() => {
      l.c();
      l.r();
      t.R();
      K();
      a.x();
      a.f();
      t.g();
      t.u();
      et();
      t.r();
      s.l();
      s.n();
      It();
      o.s();
      o.n();
      a.u();
      a.n();
      De();
      t.C();
      c.i();
      t.j();
    }))();
  }
  r(e, {
    _: () => m,
    a: () => d,
    c: () => E,
    d: () => S,
    f: () => b,
    g: () => _,
    h: () => g,
    i: () => f,
    l: () => w,
    m: () => v,
    n: () => p,
    o: () => C,
    p: () => y,
    r: () => D,
    s: () => h,
    t: () => u,
    u: () => T,
    v: () => x
  });
});
e(`recreate-generation-image-OnjVRmJz`, e => {
  var t = i(`model-reference-videos-n9JZnpI0`);
  var a = i(`gpt-image-2-6-form-store-IDnkwhmg`);
  var o = i(`ideogram-4-5-precise-edit-form-store-bru3iGHH`);
  var s = i(`model-type-gXkUlU2x`);
  var c = i(`nano-banana-2-1-thinking-level-i4HdNK2R`);
  var l = i(`grok-image-form-store-ng8GNKju`);
  var u = i(`kling-4-image-form-store-7wHYggFu`);
  var d = i(`recraft-v4-1-form-store-dSe57qqO`);
  var f = i(`recraft-v4-styles-form-store-VMnK_YHn`);
  var p = i(`soul-v2-form-config--awfEAVx`);
  var m = i(`soul-v2-form-store-uJzMhfiC`);
  var h = i(`soul-form-store-5Io3n3Es`);
  var g = i(`image-model-mapping-DY1JEANF`);
  var _ = i(`edit-prompt-yAh8iQLl`);
  var v = i(`form-actions-wqoKBQSB`);
  function y(e) {
    return w.has(e);
  }
  function b(e) {
    if (typeof e == `string` && e.length > 0) {
      return e;
    } else {
      return undefined;
    }
  }
  function x(e) {
    if (typeof e == `number` && Number.isFinite(e)) {
      return e;
    } else {
      return undefined;
    }
  }
  function S(e) {
    var t;
    var n;
    var r;
    var i;
    var a;
    var o;
    var s;
    var c;
    var l;
    let u = e.custom_reference;
    let d = x(e.width);
    let f = x(e.height);
    let p = d && f ? (t = gt(d, f)) == null ? undefined : t : undefined;
    return {
      styleId: (n = hn(e.style_id)) == null ? undefined : n,
      styleStrength: x(e.style_strength),
      characterId: (r = (i = hn(e.custom_reference_id)) == null ? hn(u == null ? undefined : u.id) : i) == null ? null : r,
      characterStrength: (a = x(e.custom_reference_strength)) == null ? x(u == null ? undefined : u.strength) : a,
      colorSignatureId: (o = (s = hn((c = e.color_preset) == null ? undefined : c.id)) == null ? hn(e.color_preset_id) : s) == null ? null : o,
      aspectRatio: (l = b(e.aspect_ratio)) == null ? p : l,
      quality: b(e.quality),
      batchSize: x(e.batch_size),
      enhancePrompt: typeof e.enhance_prompt == `boolean` ? e.enhance_prompt : undefined
    };
  }
  function C(e, t, n) {
    var r;
    var i;
    var a;
    var o;
    var s;
    let c = S(n);
    let l = T[t];
    let u = (r = c.styleId) == null ? l.styleId : r;
    e.enhancePrompt = (i = c.enhancePrompt) == null ? l.enhancePrompt : i;
    if (t === `soul`) {
      var d;
      var f;
      var p;
      var g;
      h.a.styleMode = c.characterId ? `mix-style` : `single-style`;
      (0, v._)(`soul`, u);
      h.a.styleStrength = (d = c.styleStrength) == null ? null : d;
      h.a.characterStyleId = c.characterId;
      h.a.characterStyleStrength = (f = c.characterStrength) == null ? null : f;
      (0, h.i)({
        aspectRatio: (p = c.aspectRatio) == null ? l.aspectRatio : p,
        quality: (g = c.quality) == null ? l.quality : g,
        batchSize: Je(c.batchSize, l.batchSize)
      });
      return;
    }
    (0, v._)(t, u);
    let _ = {
      aspectRatio: (a = c.aspectRatio) == null ? l.aspectRatio : a,
      quality: R(c.quality).with(`1.5k`, () => `720p`).with(`2k`, () => `1080p`).otherwise(e => e == null ? l.quality : e),
      batchSize: Je(c.batchSize, l.batchSize),
      colorSignatureId: c.colorSignatureId
    };
    if (t === `soul-cinematic`) {
      var y;
      var b;
      var x;
      Ft.styleStrength = (y = c.styleStrength) == null ? 1 : y;
      Ft.characterStyleId = (b = c.characterId) == null ? undefined : b;
      Ft.customReferenceStrength = (x = c.characterStrength) == null ? null : x;
      tt(_);
      it(n);
    } else {
      m.i.styleStrength = (o = c.styleStrength) == null ? 1 : o;
      m.i.characterStyleId = c.characterId;
      m.i.customReferenceStrength = (s = c.characterStrength) == null ? 1 : s;
      (0, m.r)({
        ..._,
        ...(0, m.c)(n)
      });
    }
  }
  var w;
  var T;
  function E() {
    return (E = n(() => {
      v.r();
      h.n();
      It();
      p.t();
      m.s();
      m.n();
      Gi();
      Ge();
      Yr();
      On();
      ne();
      w = new Set([`soul`, `soul-v2`, `soul-cinematic`]);
      T = {
        soul: {
          styleId: Ri,
          aspectRatio: Ee.PORTRAIT,
          quality: `1080p`,
          batchSize: 4,
          enhancePrompt: true
        },
        "soul-v2": {
          styleId: p.n,
          aspectRatio: si.Ratio3x4,
          quality: `720p`,
          batchSize: 1,
          enhancePrompt: true
        },
        "soul-cinematic": {
          styleId: Rt,
          aspectRatio: si.Ratio16x9,
          quality: `1080p`,
          batchSize: 1,
          enhancePrompt: false
        }
      };
    }))();
  }
  function D(e, t) {
    let n = O.get(e);
    if (n) {
      n.recreate(t);
      return n.model;
    }
  }
  var O;
  function k() {
    return (k = n(() => {
      o.i();
      c.w();
      Jr();
      qn();
      ci();
      O = new Map([[$.IDEOGRAM_4_5, {
        recreate: c.T,
        model: `ideogram-4-5`
      }], [$.IDEOGRAM_4_6, {
        recreate: Gn,
        model: `ideogram-4-6`
      }], [$.IDEOGRAM_4_5_PRECISE_EDIT, {
        recreate: o.a,
        model: `ideogram-4-5-precise-edit`
      }], [$.IDEOGRAM_4_6_PRECISE_EDIT, {
        recreate: Lr,
        model: `ideogram-4-6-precise-edit`
      }]]);
    }))();
  }
  function A(e) {
    try {
      var t;
      var n;
      var r;
      var i;
      var a;
      if (!e || typeof e != `object` || Array.isArray(e)) {
        return;
      }
      let o = (t = e.medias) == null ? [] : t;
      let s = o.flatMap(e => e.role === `image` ? [e.data] : []);
      let c = q({
        prompt: e.prompt,
        inputImages: [...s, ...o.flatMap(e => e.role === `reference_image` ? [e.data] : [])],
        inputVideos: o.flatMap(e => e.role === `video` ? [e.data] : [])
      });
      let l = Nt(o.flatMap(e => e.role === `mask` ? [e.data] : [])[0]);
      let u = (n = c.inputImages) == null ? undefined : n[0];
      let d = l && u && u.id === ((r = s[0]) == null ? undefined : r.id) ? {
        imageId: u.id,
        regions: [],
        mask: l
      } : null;
      W.setFormState(d ? {
        ...c,
        prompt: (0, _.n)((i = c.prompt) == null ? `` : i)
      } : c);
      tr.setFormState(Or({
        batch_size: e.batch_size,
        aspect_ratio: e.aspect_ratio,
        quality: d ? Xi(e.resolution) : e.resolution,
        thinking_level: e.thinking_level,
        enable_web_search: e.enable_web_search,
        enable_image_search: e.enable_image_search,
        output_format: e.output_format,
        background: (a = e.background) == null ? `auto` : a,
        edit: d
      }));
    } catch (e) {
      console.error(`cannot recreate nano-banana-3 form`, e);
    }
  }
  function j() {
    return (j = n(() => {
      K();
      et();
      De();
      Ii();
      _.i();
      ir();
    }))();
  }
  function M(e, t) {
    let n = ee.get(e);
    if (n) {
      n.recreate(t);
      return n.model;
    }
  }
  var ee;
  function N() {
    return (N = n(() => {
      wa();
      j();
      ci();
      ee = new Map([[$.NANO_BANANA_2_1, {
        recreate: xa,
        model: `nano_banana_2_1`
      }], [$.NANO_BANANA_3, {
        recreate: A,
        model: `nano_banana_3`
      }]]);
    }))();
  }
  function P(e, t) {
    return R(e).with(`soul-cinema-1-5`, `soul_cinema_1_5`, () => {
      $n(t);
      return `soul-cinema-1-5`;
    }).with(`soul-cinema-1-5-serega`, `soul_cinema_1_5_serega`, () => {
      Zr(t);
      return `soul-cinema-1-5-serega`;
    }).otherwise(() => null);
  }
  function F() {
    return (F = n(() => {
      Rn();
      Jn();
      ne();
    }))();
  }
  function te(e) {
    var t;
    var n;
    var r;
    var i;
    var a;
    if (!e || typeof e != `object` || Array.isArray(e)) {
      return;
    }
    let o = Array.isArray(e.medias) ? e.medias : [];
    let s = o.flatMap(e => e.role === `image` ? [e.data] : []);
    let c = (t = (n = o.find(e => e.role === `mask`)) == null ? undefined : n.data) == null ? null : t;
    let l = (0, _.u)((r = e.prompt) == null ? `` : r, s, c, Array.isArray(e.bounding_boxes) ? e.bounding_boxes : []);
    W.setFormState(q({
      prompt: (i = l == null ? undefined : l.prompt) == null ? e.prompt : i,
      inputImages: s
    }));
    oi.setFormState(Xn({
      batch_size: e.batch_size,
      mode: e.mode,
      aspect_ratio: e.aspect_ratio,
      resolution: e.resolution,
      edit: (a = l == null ? undefined : l.edit) == null ? null : a
    }));
  }
  function I() {
    return (I = n(() => {
      K();
      et();
      _.p();
      Mr();
    }))();
  }
  function L(e, t) {
    let n = z.get(e);
    if (n) {
      n.recreate(t);
      return n.model;
    }
  }
  var z;
  function B() {
    return (B = n(() => {
      I();
      vr();
      ci();
      z = new Map([[$.FLUX_3_IMAGE, {
        recreate: vi,
        model: `flux-3-image`
      }], [$.FLUX_3_1_IMAGE, {
        recreate: te,
        model: `flux-3-1-image`
      }]]);
    }))();
  }
  function V(e, t) {
    var n;
    var r;
    if ((n = (r = se[e]) == null ? undefined : r.call(se, t)) == null) {
      return t.prompt;
    } else {
      return n;
    }
  }
  function re(e, n) {
    var r;
    if (Oe(n)) {
      return;
    }
    let i = Aa(n);
    let o = i.params;
    let p = (0, g.r)(n);
    let m = Lt[p];
    lt(e, m);
    xt(e, `image`);
    Ue(e);
    let h = (r = Ae(p).video) == null ? undefined : r.limit;
    if (h) {
      Ye(e);
    }
    e.promptImage = Te(V(i.type, o));
    (0, a.i)(i.type, i.params);
    Er(i.type, i.params);
    In(i.type, i.params);
    (0, u.o)(i.type, i.params);
    let _ = oe(o);
    for (let t of _) {
      ke(e, t, true);
    }
    if (h) {
      for (let n of (0, t.n)(je(o.medias), p)) {
        _t(e, n, h);
      }
    }
    if (y(p)) {
      C(e, p, o);
    }
    if (i.type === $.GPT_IMAGE_2_5) {
      if (i.params.model === `sunburst`) {
        ba(i.params);
      } else {
        ga(i.params);
      }
    }
    if (i.type === $.IMAGEGEN_2_0 || i.type === $.GPT_IMAGE_2) {
      Ea(i.params);
    }
    if (n.jobSetType === $.GPT_IMAGE_2_UNLIMITED) {
      Ea(o);
    }
    if (i.type === $.NANO_BANANA_2_LITE) {
      ya(i.params);
    }
    M(i.type, i.params);
    if (i.type === $.GROK_IMAGE) {
      (0, l.i)(i.params);
    }
    L(i.type, i.params);
    if (i.type === $.GROK_IMAGE_2_0) {
      ma(i.params);
    }
    D(i.type, i.params);
    if (i.type === $.IDEOGRAM_VECTOR) {
      (0, c.h)(i.params);
    }
    if (i.type === $.MARKETING_STUDIO_IMAGE) {
      Sa(o);
    }
    if (i.type === $.RECRAFT_V4_1) {
      let t = (0, s.n)(i.params);
      if (t) {
        lt(e, t);
      }
      (0, d.i)(i.params);
    }
    if (i.type === $.RECRAFT_V4_STYLES) {
      lt(e, `recraft-v4-styles`);
      (0, f.i)(i.params);
    }
    if (i.type === $.SOUL_CINEMA_1_5 || i.type === $.SOUL_CINEMA_1_5_SEREGA) {
      P(i.type, o);
    }
  }
  function ie(e) {
    let t = Aa(e);
    let n = t.params;
    return {
      prompt: Te(V(t.type, n)),
      images: oe(n)
    };
  }
  function ae(e, t) {
    xt(e, `image`);
    ke(e, t);
  }
  function oe(e) {
    if (Array.isArray(e.medias)) {
      let t = hr.inputImageItems(e.medias).map(e => ({
        role: `image`,
        data: e.data
      }));
      return je(t).map(e => e.data);
    }
    if (Array.isArray(e.input_images)) {
      return e.input_images.flatMap(e => {
        let t = Nt(e);
        if (t) {
          return [t];
        } else {
          return [];
        }
      });
    }
    let t = Nt(e.image_reference);
    if (t) {
      return [t];
    } else {
      return [];
    }
  }
  var se;
  function ce() {
    return (ce = n(() => {
      E();
      Pt();
      g.i();
      k();
      N();
      F();
      vt();
      Ca();
      De();
      Ma();
      B();
      ha();
      pa();
      a.r();
      zn();
      Nr();
      u.n();
      _a();
      l.r();
      c.m();
      Ta();
      va();
      s.i();
      d.n();
      f.n();
      ci();
      $r();
      Le();
      qe();
      t.r();
      se = {
        [$.KLING_IMAGE_4_0]: u.s
      };
    }))();
  }
  r(e, {
    a: () => B,
    c: () => P,
    d: () => k,
    f: () => D,
    i: () => re,
    l: () => N,
    n: () => ie,
    o: () => L,
    r: () => ce,
    s: () => F,
    t: () => ae,
    u: () => M
  });
});
e(`image-composer-target-G5NAilf1`, e => {
  function t(e) {
    s = e;
  }
  function i(e) {
    if (s === e) {
      s = null;
    }
  }
  function a(e) {
    var t;
    return (t = s == null ? undefined : s.reference(e)) != null && t;
  }
  function o(e) {
    var t;
    return (t = s == null ? undefined : s.recreate(e)) != null && t;
  }
  var s;
  function c() {
    return (c = n(() => {
      s = null;
    }))();
  }
  r(e, {
    a: () => i,
    i: () => a,
    n: () => t,
    r: () => o,
    t: () => c
  });
});
e(`image-agent-composer-routing-JsXEaCag`, e => {
  var t = i(`recreate-generation-image-OnjVRmJz`);
  var a = i(`image-composer-target-G5NAilf1`);
  function o(e) {
    return ta().some(t => t.mediaId === e.id || t.url === e.url);
  }
  function s(e) {
    try {
      return l(e);
    } catch (t) {
      Gt(t instanceof Error ? t : Error(String(t)), {
        tags: {
          section: `image-agent-composer-routing`
        },
        extra: {
          kind: e.kind
        }
      });
      return true;
    }
  }
  function l(e) {
    if (e.kind === `sync`) {
      if (!ea()) {
        return false;
      }
      if (e.remove.length > 0) {
        na(e.remove);
      }
      for (let t of e.add) {
        if (!o(t)) {
          ra(t);
        }
      }
      return true;
    }
    if (e.kind === `prompt`) {
      return e.expiresAt < Date.now() || oa(e.prompt);
    }
    if (e.kind === `recreate`) {
      if (!$i()) {
        return false;
      }
      oa(e.prompt);
      for (let t of e.images) {
        ra(t);
      }
      return true;
    }
    if (o(e.media)) {
      if (Ne(e.media.type)) {
        oe.info(c._({
          id: `IwGspy`
        }));
      }
      return true;
    } else {
      return ra(e.media);
    }
  }
  function u(e) {
    if (_.length !== 0 || !s(e)) {
      _ = e.kind === `recreate` ? [e] : [..._, e];
    }
  }
  function d(e) {
    u({
      kind: `prompt`,
      prompt: e,
      expiresAt: Date.now() + v
    });
  }
  function f(e) {
    if (e.remove.length > 0 || e.add.length > 0) {
      u({
        kind: `sync`,
        ...e
      });
    }
  }
  function p() {
    while (_.length > 0) {
      if (!s(_[0])) {
        return;
      }
      _ = _.slice(1);
    }
  }
  function m(e) {
    (0, g.useEffect)(() => {
      if (!e) {
        return;
      }
      (0, a.n)(y);
      let t = aa(() => queueMicrotask(p));
      return () => {
        t();
        (0, a.a)(y);
        _ = [];
      };
    }, [e]);
  }
  function h() {
    let e = _n();
    let t = pn();
    return (0, g.useMemo)(() => ({
      animateImage: n => e.push(Kr({
        modelVersion: `kling2_6`,
        startFrameId: n.id,
        isMobile: t
      })),
      reference: e => u({
        kind: `reference`,
        media: e
      })
    }), [t, e]);
  }
  var g;
  var _;
  var v;
  var y;
  var b;
  function x() {
    return (x = n(() => {
      t.r();
      a.t();
      He();
      Va();
      Ur();
      ia();
      xn();
      wn();
      Sn();
      F();
      g = z();
      ce();
      _ = [];
      v = 15000;
      y = {
        reference: e => {
          u({
            kind: `reference`,
            media: e
          });
          return true;
        },
        recreate: e => {
          try {
            u({
              kind: `recreate`,
              ...(0, t.n)(e)
            });
            return true;
          } catch (e) {
            Gt(e instanceof Error ? e : Error(String(e)), {
              tags: {
                section: `image-agent-composer-routing`
              },
              extra: {
                kind: `recreate`
              }
            });
            return false;
          }
        }
      };
      b = {
        image: {
          feedActions: Ha,
          scope: `asset`
        },
        video: {
          feedActions: Ha,
          scope: `asset`
        }
      };
    }))();
  }
  r(e, {
    a: () => m,
    i: () => f,
    n: () => x,
    o: () => h,
    r: () => d,
    t: () => b
  });
});
e(`agent-mode-switcher-BVMgHSw1`, e => {
  function t({
    mode: e,
    onModeChange: t,
    onIntent: n,
    height: r = 108,
    className: s,
    teamOnly: c = true
  }) {
    let {
      _: l
    } = E();
    let u = Pn();
    let d = Ga(+(e === `manual`));
    let f = Ua(d, e => `translateY(calc(${e * 100}% + ${e * 4}px))`);
    (0, i.useEffect)(() => {
      let t = +(e === `manual`);
      if (u) {
        d.set(t);
        return;
      }
      let n = Ja(d, t, o);
      return () => n.stop();
    }, [e, d, u]);
    let p = [{
      value: `agent`,
      label: l({
        id: `iEQQyu`
      }),
      Icon: Xa
    }, {
      value: `manual`,
      label: l({
        id: `BWTzAb`
      }),
      Icon: Ya
    }];
    const Component51 = `div`;
    const Component52 = `div`;
    return <Component52 role={`radiogroup`} aria-label={l({
      id: `teKywk`
    })} style={{
      width: 72,
      height: r
    }} className={Ut(`pointer-events-auto relative isolate flex shrink-0 flex-col items-start rounded-3xl bg-surface-primary p-1 shadow-[0_4px_6px_rgba(0,0,0,0.16),0_4px_16px_rgba(0,0,0,0.08)]`, s)}><Component51 className={`relative isolate flex size-full flex-col gap-1`}><Mn.span aria-hidden={true} className={`pointer-events-none absolute inset-x-0 top-0 z-0 h-[calc((100%-4px)/2)] rounded-[20px] bg-neutral-primary-reverted-5`} style={{
          transform: f
        }} />{p.map(({
          value: r,
          label: i,
          Icon: _Component15
        }) => {
          const Component50 = `button`;
          let s = <Component50 type={`button`} role={`radio`} aria-checked={e === r} onClick={() => {
            if (r !== e) {
              t(r);
            }
          }} onPointerEnter={r === e ? undefined : () => n == null ? undefined : n(r)} onFocus={r === e ? undefined : () => n == null ? undefined : n(r)} className={Ut(`relative z-1 flex min-h-0 min-w-6 flex-1 flex-col items-center justify-center gap-0.5 self-stretch rounded-[20px] p-2 text-q-caption-xs-medium transition-colors focus-visible:outline-2 focus-visible:outline-font-brand [&>svg]:size-4 [&>svg]:shrink-0`, e === r ? `text-q-text-primary` : `text-q-text-secondary hover:text-q-text-primary`)} key={r}><_Component15 />{i}{c && r === `agent` && <_Component16 className={`absolute top-1.5 right-1.5 size-3.5`} />}</Component50>;
          if (c && r === `agent`) {
            return <$a key={r}>{s}</$a>;
          } else {
            return s;
          }
        })}</Component51></Component52>;
  }
  var i;
  var a;
  var o;
  function s() {
    return (s = n(() => {
      eo();
      Zt();
      Za();
      Qa();
      N();
      qa();
      Nn();
      Ka();
      Fn();
      Wa();
      i = z();
      a = ie();
      o = {
        type: `spring`,
        stiffness: 600,
        damping: 40
      };
    }))();
  }
  r(e, {
    n: () => s,
    t: () => t
  });
});
var no = i(`image-form-media-5C4z_NDU`);
var ro = i(`image-agent-dock-store-pXb-Jqll`);
var io = i(`image-agent-composer-routing-JsXEaCag`);
var ao = i(`agent-mode-switcher-BVMgHSw1`);
function oo(e) {
  var t;
  var n;
  if ((t = (n = e.mediaId) == null ? e.url : n) == null) {
    return e.id;
  } else {
    return t;
  }
}
function so(e) {
  return e.flatMap(e => e.type === `image` && !e.isUploading && !e.error && e.sourceMedia && Ne(e.sourceMedia.type) ? [e.sourceMedia] : []);
}
function co() {
  let e = (0, no.t)();
  if (!e) {
    return;
  }
  if (!ea()) {
    fo = new Set();
    return;
  }
  let t = ta();
  let n = so(t);
  let r = new Set(n.map(e => e.id));
  let i = new Set(e.read().map(e => e.id));
  e.apply({
    remove: [...fo].filter(e => !r.has(e) && i.has(e)),
    add: n.filter(e => !fo.has(e.id) && !i.has(e.id))
  });
  let a = new Set(e.read().map(e => e.id));
  fo = new Set([...r].filter(e => a.has(e)));
  let o = t.filter(e => !e.isUploading && !e.error && (!e.mediaId || !a.has(e.mediaId))).map(oo).filter(e => !po.has(e));
  for (let e of o) {
    po.add(e);
  }
  if (o.length > 0) {
    oe.info(c._({
      id: `ScFGBT`,
      values: {
        0: o.length
      }
    }));
  }
}
function lo() {
  let e = (0, no.t)();
  if (!e) {
    return;
  }
  let t = e.read();
  let n = new Set(t.map(e => e.id));
  (0, io.i)({
    remove: [...fo].filter(e => !n.has(e)),
    add: t.filter(e => !fo.has(e.id))
  });
  fo = n;
}
function uo(e, t) {
  if (e !== t) {
    try {
      if (e === `agent`) {
        co();
      } else {
        lo();
      }
    } catch (n) {
      Gt(n instanceof Error ? n : Error(String(n)), {
        tags: {
          section: `image-mode-attachment-handoff`
        },
        extra: {
          from: e,
          to: t
        }
      });
    }
  }
}
var fo;
var po;
function mo() {
  return (mo = n(() => {
    no.r();
    He();
    ia();
    Sn();
    F();
    ce();
    io.n();
    fo = new Set();
    po = new Set();
  }))();
}
function ho(e) {
  uo(ro.a.mode, e);
  ro.i.setMode(e);
}
function go(e) {
  if (e === `agent`) {
    ro.i.requestAgentWarmup();
  }
}
function _o({
  visible: e
}) {
  let {
    mode: t,
    placement: n
  } = (0, ro.c)();
  let r = Pn();
  let i = _e(Tt).isCollapsed && t === `manual`;
  let a = {
    toPanel: t === `agent` && n === `panel`,
    reducedMotion: !!r
  };
  return <_Component17 custom={a}>{e && <Mn.div initial={!r && {
      opacity: 0,
      y: 24
    }} animate={i ? {
      opacity: 0,
      y: 0,
      scale: 0.9
    } : {
      opacity: 1,
      y: 0,
      scale: 1
    }} inert={i} variants={bo} custom={a} exit={`exit`} transition={{
      duration: r ? 0 : 0.24,
      ease: `easeInOut`
    }} style={{
      width: `calc(min(${ro.t}px, 100vw - 7rem) + ${ro.n}px)`
    }} className={`pointer-events-none fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-end`} key={`image-mode-switcher`}><ao.t mode={t} onModeChange={ho} onIntent={go} height={yo} /></Mn.div>}</_Component17>;
}
var vo;
var yo;
var bo;
function xo() {
  return (xo = n(() => {
    kt();
    An();
    Nn();
    Fn();
    pe();
    ro.o();
    mo();
    ao.n();
    vo = ie();
    yo = 124;
    bo = {
      exit: ({
        toPanel: e,
        reducedMotion: t
      }) => e ? {
        opacity: 0,
        transition: {
          duration: 0
        }
      } : t ? {
        opacity: 0
      } : {
        opacity: 0,
        y: 48
      }
    };
  }))();
}
xo();
export { _o as ImageModeSwitcherSlot };
//# debugId=33ce6ac2-277f-540c-adde-d4a4b19f491a

//# chunkId=33ce6ac2-277f-540c-adde-d4a4b19f491a