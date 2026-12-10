(function () {
  try {
    var e = typeof window != "undefined" ? window : typeof global != "undefined" ? global : typeof globalThis != "undefined" ? globalThis : typeof self != "undefined" ? self : {};
    var n = new e.Error().stack;
    if (n) {
      e._posthogChunkIds = e._posthogChunkIds || {};
      e._posthogChunkIds[n] = "e9b824f9-a1c5-5ab1-92c2-227806dad3f5";
    }
  } catch (e) {}
})();
import { a as e, n as t, o as n, s as r } from "./1cba634f-ogOdE30g8Jc45kfx.js";
import { $s as i, Bc as a, Dc as o, Dl as s, El as c, Fg as l, Gl as u, Gv as d, Ig as f, JE as p, Js as m, KD as h, Kc as g, Kl as _, Kv as v, ME as y, Mo as b, NE as x, Ng as S, No as C, Ol as w, PE as T, Qc as E, Qs as D, Tc as O, UD as k, Ul as A, VE as ee, Wl as j, YD as M, YE as N, ZD as P, ZE as F, aD as I, au as te, ds as ne, es as re, fs as ie, gl as ae, hs as oe, iD as L, if as se, iu as ce, jE as R, kE as z, kc as le, kl as ue, ms as de, nt as fe, nu as B, oD as V, oc as pe, of as me, ou as he, qE as ge, qm as _e, qs as ve, rf as ye, ru as H, sc as be, su as xe, ts as Se, tt as U, tu as W, vl as Ce, wc as we, xE as Te, yE as Ee, zE as De, zg as Oe } from "./1cba634f-P9Z0-jxTPXBZpGdb.js";
import { Cp as ke, FM as Ae, Fp as je, MN as Me, NM as Ne, Pp as Pe, Qz as Fe, Xz as Ie, Zz as Le, cM as Re, eM as ze, gH as Be, kp as Ve, pH as He, sM as Ue, tM as We, wp as Ge } from "./1cba634f-S_DkXK-NGwAinbux.js";
import { $x as Ke, $z as qe, Bz as Je, CR as Ye, Fz as G, Hz as Xe, Ix as Ze, Jx as Qe, Kz as $e, QA as et, Qz as tt, Rz as nt, Uz as rt, Vz as it, Xx as at, Yz as ot, Zx as st, _R as ct, bR as lt, cy as ut, dR as dt, dy as ft, eB as pt, eS as mt, ej as ht, fK as K, fk as gt, gR as _t, hR as vt, jx as yt, mK as bt, mk as xt, nB as St, ny as Ct, pR as wt, pk as Tt, qx as Et, rx as Dt, ry as Ot, uR as kt, yR as At } from "./1cba634f-kcmFw00ZefCfC4p4.js";
import { Ct as q, Ht as jt, Jt as J, Pt as Mt, Qt as Nt, S as Pt, St as Ft, Zt as It, _ as Lt, bn as Rt, bt as Y, dn as X, en as zt, ft as Bt, hn as Z, on as Vt, pn as Ht, pt as Ut, rn as Wt, un as Q, vn as Gt, wt as Kt, xt as qt } from "./1cba634f-6g0t6BijUhqW9GFR.js";
import { Es as Jt, Gc as Yt, Go as Xt, Gp as Zt, Hc as Qt, Hs as $t, Jc as en, Jp as tn, Ko as nn, Lc as rn, N_ as an, Oc as on, Os as sn, P_ as cn, Pc as ln, Qp as un, Ro as dn, Rs as fn, Sm as pn, Tm as mn, Ts as hn, Uo as gn, Wo as _n, Wp as vn, Zc as yn, _c as bn, _m as xn, bc as Sn, dc as Cn, el as wn, fm as Tn, fs as En, gc as Dn, hm as On, ic as kn, il as An, jc as jn, k_ as Mn, ms as Nn, nv as $, om as Pn, op as Fn, pm as In, ps as Ln, qc as Rn, rc as zn, sp as Bn, vc as Vn, vm as Hn, yc as Un } from "./1cba634f-X8NHJxf6ogQw4XqZ.js";
import { F as Wn, N as Gn, O as Kn, P as qn } from "./1cba634f-jcnlizudM9HAjkCY.js";
import { Cu as Jn, wu as Yn } from "./1cba634f-3JhlHu0MBt56hDOb.js";
import { n as Xn, r as Zn } from "./1cba634f-3_GR6zAqEq-D_Fqe.js";
e(`video-hf-mult-motion-control-jEkymIWx`, e => {
  function r(e = {}) {
    var t;
    var n;
    var r;
    var i;
    var a;
    var o;
    var s;
    var c;
    var l;
    let u = (t = e.sceneMode) == null ? `video` : t;
    let d = (n = e.locationMedia) == null ? null : n;
    let f = u === `location` && !d ? `video` : u;
    return {
      applyStyle: (r = e.applyStyle) != null && r,
      presetId: (i = e.presetId) == null ? null : i,
      presetAvailable: false,
      ...(e.width && e.height ? {
        width: e.width,
        height: e.height
      } : {}),
      ...(f === `location` && e.locationReferenceIndex != null ? {
        locationReferenceIndex: e.locationReferenceIndex
      } : {}),
      locationMedia: f === `location` ? d : null,
      locationCharacterMediaId: f === `character` ? (a = e.locationCharacterMediaId) == null ? null : a : null,
      prompt: (o = e.prompt) == null ? `` : o,
      resolution: (s = e.resolution) == null ? `720p` : s,
      aspectRatio: (c = e.aspectRatio) == null ? `auto` : c,
      sceneMode: f,
      preserveAudio: (l = e.preserveAudio) == null || l,
      batchSize: Hn(e.batchSize),
      useMagi2: e.useMagi2 === true
    };
  }
  function i(e) {
    return {
      setApplyStyle(t) {
        e.applyStyle = t;
      },
      setStylePreset(t) {
        e.presetId = t;
        e.presetAvailable = false;
      },
      selectStylePreset(t) {
        e.presetId = t;
        e.applyStyle = t !== null;
        e.presetAvailable = t !== null;
      },
      updateLocationMediaIpCheck(t, n) {
        var r;
        if (((r = e.locationMedia) == null ? undefined : r.id) === t) {
          e.locationMedia = {
            ...e.locationMedia,
            ...n
          };
        }
      },
      setLocationMedia(t) {
        e.locationMedia = t;
        e.locationReferenceIndex = undefined;
        if (!t && e.sceneMode === `location`) {
          e.sceneMode = `video`;
        }
      },
      setLocationCharacterMediaId(t) {
        e.locationCharacterMediaId = t;
      },
      setPrompt(t) {
        e.prompt = t;
      },
      setResolution(t) {
        e.resolution = t;
        e.width = undefined;
        e.height = undefined;
      },
      setAspectRatio(t) {
        e.aspectRatio = t;
        e.width = undefined;
        e.height = undefined;
      },
      setSceneMode(t) {
        e.sceneMode = t;
        if (t !== `location`) {
          e.locationMedia = null;
          e.locationReferenceIndex = undefined;
        }
        if (t !== `character`) {
          e.locationCharacterMediaId = null;
        }
      },
      setPreserveAudio(t) {
        e.preserveAudio = t;
      },
      setBatchSize(t) {
        e.batchSize = Hn(t);
      },
      setUseMagi2(t) {
        e.useMagi2 = t;
        if (t) {
          Object.assign(e, {
            resolution: Tn,
            width: undefined,
            height: undefined
          });
        }
      }
    };
  }
  var a;
  var o;
  var s;
  function c() {
    return (c = t(() => {
      V();
      pn();
      a = I(L({
        formId: `hf:video-hf-mult-motion-control:v1`,
        createFormFn: r,
        storageType: `session`,
        durableKeys: [`resolution`, `aspectRatio`, `sceneMode`, `preserveAudio`, `applyStyle`, `presetId`]
      }));
      o = a.store;
      s = i(o);
    }))();
  }
  n(e, {
    a: () => a,
    i: () => o,
    n: () => r,
    o: () => c,
    r: () => s,
    t: () => i
  });
});
e(`video-hf-mult-replace-object-U_oDpWY4`, e => {
  function r(e = {}) {
    var t;
    var n;
    return {
      ...(e.width && e.height ? {
        width: e.width,
        height: e.height
      } : {}),
      prompt: (t = e.prompt) == null ? `` : t,
      resolution: (n = e.resolution) == null ? `720p` : n,
      batchSize: Hn(e.batchSize),
      useMagi2: e.useMagi2 === true
    };
  }
  function i(e) {
    return {
      setPrompt(t) {
        e.prompt = t;
      },
      setResolution(t) {
        e.resolution = t;
        e.width = undefined;
        e.height = undefined;
      },
      setBatchSize(t) {
        e.batchSize = Hn(t);
      },
      setUseMagi2(t) {
        e.useMagi2 = t;
        if (t) {
          Object.assign(e, {
            resolution: Tn,
            width: undefined,
            height: undefined
          });
        }
      }
    };
  }
  var a;
  var o;
  var s;
  function c() {
    return (c = t(() => {
      V();
      pn();
      a = I(L({
        formId: `hf:video-hf-mult-replace-object:v1`,
        createFormFn: r,
        storageType: `session`,
        durableKeys: [`resolution`]
      }));
      o = a.store;
      s = i(o);
    }))();
  }
  n(e, {
    a: () => a,
    i: () => o,
    n: () => r,
    o: () => c,
    r: () => s,
    t: () => i
  });
});
e(`media-QYQcFR3o`, e => {
  function r(e) {
    if (typeof e == `number` && Number.isFinite(e) && e > 0) {
      return e;
    }
    if (typeof e == `string` && e.trim()) {
      let t = Number(e);
      if (Number.isFinite(t) && t > 0) {
        return t;
      }
    }
    return null;
  }
  function i(e) {
    var t;
    var n;
    if (typeof e != `object` || !e) {
      return null;
    }
    let i = e;
    return r((t = (n = i.duration) == null ? i.durationSec : n) == null ? i.duration_sec : t);
  }
  function a(e) {
    if (!Array.isArray(e)) {
      return null;
    }
    let t = e.find(e => typeof e == `object` && !!e && `role` in e && e.role === `video`);
    if (typeof t != `object` || !t || !(`data` in t)) {
      return null;
    } else {
      return t.data;
    }
  }
  function o(e) {
    return i(a(e));
  }
  async function s(e, {
    roundDuration: t = true
  } = {}) {
    let n = o(e);
    if (n != null) {
      if (t) {
        return me(n);
      } else {
        return n;
      }
    }
    let r = a(e);
    let i = typeof r == `object` && r && `url` in r ? r.url : null;
    if (!cn(i)) {
      return null;
    }
    let s = await Pe(i).catch(() => null);
    if (s == null || s <= 0) {
      return null;
    } else if (t) {
      return me(s);
    } else {
      return s;
    }
  }
  function c() {
    return (c = t(() => {
      se();
      je();
      Mn();
      pn();
    }))();
  }
  n(e, {
    a: () => s,
    i: () => r,
    n: () => o,
    r: () => c,
    t: () => i
  });
});
e(`higgsfield-multiplier-ui-config-duWzc54m`, e => {
  var r;
  var i;
  var a;
  function o() {
    return (o = t(() => {
      pn();
      r = {
        width: 256,
        height: 256
      };
      i = 30;
      a = 0.5;
    }))();
  }
  n(e, {
    i: () => o,
    n: () => a,
    r: () => r,
    t: () => i
  });
});
e(`higgsfield-multiplier-media-store-bD4rSNcB`, e => {
  var i = r(`media-QYQcFR3o`);
  var a = r(`higgsfield-multiplier-ui-config-duWzc54m`);
  function o(e, t) {
    var n;
    if ((n = (0, i.i)(t)) == null) {
      return (0, i.t)(e);
    } else {
      return n;
    }
  }
  function s(e, t) {
    if (t == null || e.duration === t) {
      return e;
    } else {
      return {
        ...e,
        duration: t
      };
    }
  }
  function c(e, t, n = a.t) {
    let r = new Set(t ? [t] : []);
    return e.flatMap(e => {
      let t = B(e);
      if (t) {
        return [t];
      } else {
        return [];
      }
    }).filter(e => !e.id || r.has(e.id) ? false : (r.add(e.id), true)).slice(0, n);
  }
  function l(e = {}, {
    referenceLimit: t = a.t
  } = {}) {
    var n;
    var r;
    let i = B(e.sourceVideo);
    let l = i ? C(i) : null;
    let u = o(l, (n = e.sourceVideoDuration) == null ? undefined : n);
    return {
      sourceVideo: l ? s(l, u) : null,
      sourceVideoDuration: l ? u : null,
      images: c((r = e.images) == null ? [] : r, l == null ? undefined : l.id, t)
    };
  }
  function u(e, {
    referenceLimit: t = a.t
  } = {}) {
    return {
      replaceMedia(n, r) {
        var i;
        var a;
        let l = B(n);
        let u = l ? C(l) : null;
        let d = (i = o(u)) == null ? u && ((a = e.sourceVideo) == null ? undefined : a.id) === u.id ? e.sourceVideoDuration : null : i;
        e.sourceVideo = u ? s(u, d) : null;
        e.sourceVideoDuration = u ? d : null;
        e.images = c(r, u == null ? undefined : u.id, t);
      },
      setSourceVideo(t, n) {
        let r = B(t);
        if (!r) {
          return;
        }
        let i = o(r, n);
        e.sourceVideo = s(C(r), i);
        e.sourceVideoDuration = i;
        e.images = e.images.filter(e => e.id !== t.id);
      },
      removeSourceVideo() {
        e.sourceVideo = null;
        e.sourceVideoDuration = null;
      },
      addImage(n) {
        var r;
        if (e.images.length >= t || ((r = e.sourceVideo) == null ? undefined : r.id) === n.id || e.images.some(e => e.id === n.id)) {
          return false;
        } else {
          e.images.push(n);
          return true;
        }
      },
      removeImage(t) {
        e.images = e.images.filter(e => e.id !== t);
      },
      reorderImages(t) {
        if (t.length !== e.images.length || new Set(t).size !== t.length) {
          return false;
        }
        let n = new Map(e.images.map(e => [e.id, e]));
        let r = t.map(e => n.get(e)).filter(e => e != null);
        return r.length === e.images.length && (e.images = r, true);
      },
      updateMediaIpCheck(t, n) {
        var r;
        if (((r = e.sourceVideo) == null ? undefined : r.id) === t) {
          var a;
          let t = (a = e.sourceVideoDuration) == null ? (0, i.t)(e.sourceVideo) : a;
          e.sourceVideo = s({
            ...e.sourceVideo,
            ...n
          }, t);
          if (e.sourceVideoDuration == null) {
            e.sourceVideoDuration = t;
          }
        }
        e.images = e.images.map(e => e.id === t ? {
          ...e,
          ...n
        } : e);
      }
    };
  }
  function d() {
    let e = ++v;
    let t = g.sourceVideo;
    let n = t == null ? undefined : t.id;
    let r = t == null ? undefined : t.url;
    return () => {
      var t;
      var i;
      return e === v && n === ((t = g.sourceVideo) == null ? undefined : t.id) && r === ((i = g.sourceVideo) == null ? undefined : i.url);
    };
  }
  function f(e, t) {
    var n;
    var r;
    if ((n = (r = (0, i.i)(e.sourceVideoDuration)) == null ? (0, i.t)(e.sourceVideo) : r) == null) {
      if (e.sourceVideo == null || t == null) {
        return null;
      } else {
        return t;
      }
    } else {
      return n;
    }
  }
  var m;
  var h;
  var g;
  var _;
  var v;
  function y() {
    return (y = t(() => {
      V();
      b();
      ge();
      W();
      i.r();
      a.i();
      h = I(L({
        formId: `hf:higgsfield-multiplier:media:v1`,
        createFormFn: l,
        persistHydratedForm: true,
        storageType: `session`
      }));
      g = h.store;
      _ = u(g);
      v = 0;
      F(() => {
        let e = g.sourceVideo;
        if (e != null && e.communityPreset) {
          _.replaceMedia(e, g.images);
          h.persist();
        }
      });
      if ((m = g.sourceVideo) != null && m.communityPreset) {
        p();
      }
    }))();
  }
  n(e, {
    a: () => _,
    c: () => y,
    i: () => f,
    n: () => u,
    o: () => g,
    r: () => l,
    s: () => h,
    t: () => d
  });
});
e(`video-genjutsu-mode-yaR8jIAz`, e => {
  var i = r(`video-hf-mult-motion-control-jEkymIWx`);
  var a = r(`video-hf-mult-replace-object-U_oDpWY4`);
  var o = r(`higgsfield-multiplier-media-store-bD4rSNcB`);
  var s;
  var c;
  var l;
  function u() {
    return (u = t(() => {
      V();
      o.c();
      Y();
      i.o();
      a.o();
      s = I(L({
        formId: `hf:video-genjutsu-mode:v1`,
        createFormFn: e => ({
          value: (e == null ? undefined : e.value) === `replace-objects` ? `replace-objects` : `motion-control`
        }),
        storageType: `session`
      }));
      c = s.store;
      l = qt({
        mode: c,
        media: o.o,
        motion: i.i,
        swap: a.i
      });
    }))();
  }
  n(e, {
    i: () => s,
    n: () => l,
    r: () => c,
    t: () => u
  });
});
e(`edit-store-GncvCGM-`, e => {
  function r(e = {}) {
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
      selectedOption: h(e.selectedOption) || (i = e.selectedOption) == null ? `seedance_2_5_edit` : i,
      videoDuration: (a = e.videoDuration) == null ? null : a,
      isUploading: false
    };
  }
  var i;
  var a;
  function o() {
    return (o = t(() => {
      V();
      k();
      i = I(L({
        formId: `hf:edit-formT2026-03-06`,
        createFormFn: r
      }));
      a = i.store;
    }))();
  }
  n(e, {
    n: () => o,
    t: () => a
  });
});
e(`video-edit-model-helper-6b6iCP2R`, e => {
  function r(e) {
    return l.has(e);
  }
  function i(e) {
    return r(e) && e !== `hf-mult-motion-control`;
  }
  function a(e) {
    return !!e && e in d;
  }
  function o(e) {
    return !!e && p.has(e);
  }
  function s(e) {
    if (e === `gemini-omni` || Oe(e) || e === `hf-mult-motion-control` || !r(e)) {
      return null;
    } else {
      return u[e];
    }
  }
  var c;
  var l;
  var u;
  var d;
  var p;
  function m() {
    return (m = t(() => {
      bt();
      f();
      c = Object.keys({
        "kling-video-reference": 1,
        "kling-video-reference-o3": 1,
        "kling-2-6-motion-control": 1,
        "kling-3-motion-control": 1,
        "hf-mult-motion-control": 1,
        "grok-video-edit": 1,
        flux_3_video_edit: 1,
        "gemini-omni": 1,
        gemini_omni_flash_1_1_edit: 1,
        gemini_omni_flash_1_2_edit: 1,
        seedance_2_5_edit: 1,
        seedance_2_5_flash_edit: 1
      });
      l = new Set(c);
      u = {
        "kling-video-reference": `video-edit`,
        "kling-video-reference-o3": `video-edit`,
        "kling-2-6-motion-control": `motion-control`,
        "kling-3-motion-control": `motion-control`,
        "hf-mult-motion-control": `motion-control`,
        "grok-video-edit": `video-edit`,
        flux_3_video_edit: `video-edit`,
        "gemini-omni": `video-edit`,
        gemini_omni_flash_1_1_edit: `video-edit`,
        gemini_omni_flash_1_2_edit: `video-edit`,
        seedance_2_5_edit: `video-edit`,
        seedance_2_5_flash_edit: `video-edit`
      };
      d = {
        "grok-video-edit": K.GROK_VIDEO_EDIT,
        flux_3_video_edit: K.FLUX_3_VIDEO_EDIT
      };
      p = new Set(Object.values(d));
    }))();
  }
  n(e, {
    a: () => a,
    i: () => o,
    n: () => i,
    o: () => s,
    r: () => r,
    s: () => u,
    t: () => m
  });
});
e(`elevenlabs-models-c79XQR4A`, e => {
  function r(e) {
    return e === `elevenlabs_v4` || e === `elevenlabs_v4_turbo`;
  }
  function i(e) {
    return e === `elevenlabs` || r(e);
  }
  var a;
  var o;
  var s;
  function c() {
    return (c = t(() => {
      a = [`elevenlabs_v4`, `elevenlabs_v4_turbo`];
      o = 0.5;
      s = 0.75;
    }))();
  }
  n(e, {
    a: () => i,
    i: () => c,
    n: () => o,
    o: () => r,
    r: () => a,
    t: () => s
  });
});
e(`versions-SXIKDkOo`, e => {
  function r(e) {
    var t;
    return ((t = l(e)) == null ? undefined : t.edit) === e;
  }
  function i(e) {
    if (e && typeof e == `object` && `mode` in e && typeof e.mode == `string`) {
      return e.mode;
    } else {
      return undefined;
    }
  }
  function a(e) {
    var t;
    let n = o[e.jobSetType];
    if (!n) {
      return null;
    }
    let r = (t = i(e.rawParams)) == null ? i(e.params) : t;
    if (r === `edit`) {
      return n.edit;
    } else if (r === `extend`) {
      return n.extend;
    } else {
      return n.references;
    }
  }
  var o;
  function s() {
    return (s = t(() => {
      f();
      bt();
      o = {
        [K.GEMINI_OMNI_FLASH_1_1]: S.flash1_1,
        [K.GEMINI_OMNI_FLASH_1_2]: S.flash1_2
      };
    }))();
  }
  n(e, {
    n: () => s,
    r: () => r,
    t: () => a
  });
});
e(`video-recreate-model-versions-gD-E0Oz4`, e => {
  var i = r(`elevenlabs-models-c79XQR4A`);
  var a = r(`versions-SXIKDkOo`);
  function o(e) {
    return e in l;
  }
  function s(e) {
    var t;
    var n;
    var r;
    if (!o(e.jobSetType)) {
      return null;
    }
    if (u.has(e.jobSetType)) {
      if ((t = l[e.jobSetType]) == null) {
        return null;
      } else {
        return t;
      }
    }
    let s = ft((n = e.params) == null ? undefined : n.model);
    let c = Bn(e.jobSetType);
    if (c) {
      var f;
      var p;
      let t = (f = (p = e.rawParams) == null ? undefined : p.model) == null ? s : f;
      if (lt(e.rawParams)) {
        return `seedance_2_5_draft`;
      } else {
        return ct(t, c);
      }
    }
    if (d.has(e.jobSetType)) {
      return `hf-mult-motion-control`;
    }
    let m = (0, a.t)(e);
    if (m) {
      return m;
    }
    if (s && (0, i.a)(s)) {
      return null;
    }
    if (s) {
      return s;
    }
    if (e.jobSetType === K.WAN2_5_VIDEO) {
      let t = e.rawParams;
      if ((t == null ? undefined : t.mode) === `fast`) {
        return `wan2_5_video-fast`;
      }
    }
    if ((r = l[e.jobSetType]) == null) {
      return null;
    } else {
      return r;
    }
  }
  function c(e) {
    switch (e.jobSetType) {
      case K.KLING_2_6_MOTION_CONTROL:
        return `kling-2-6-motion-control`;
      case K.KLING_3_MOTION_CONTROL:
        return `kling-3-motion-control`;
      case K.GROK_VIDEO_EDIT:
        return `grok-video-edit`;
      case K.KLING_VIDEO_EDIT:
      case K.KLING_VIDEO_REFERENCE:
        {
          var t;
          var n;
          var r;
          let i = (t = (n = e.params) == null ? undefined : n.model) == null ? (r = e.rawParams) == null ? undefined : r.model : t;
          let a = i === `kling-video-edit-o3` || i === `kling-video-reference-o3`;
          if (e.jobSetType === K.KLING_VIDEO_EDIT) {
            if (a) {
              return `kling-video-edit-o3`;
            } else {
              return `kling-video-edit`;
            }
          } else if (a) {
            return `kling-video-reference-o3`;
          } else {
            return `kling-video-reference`;
          }
        }
      default:
        return s(e);
    }
  }
  var l;
  var u;
  var d;
  function f() {
    return (f = t(() => {
      bt();
      i.i();
      a.n();
      ut();
      At();
      Fn();
      l = {
        [K.IMAGE2VIDEO]: `standard`,
        [K.VEO3]: `veo-3-fast`,
        [K.VEO3_1_VIDEO]: `veo-3-1-fast`,
        [K.VEO3_1_LITE]: `veo-3-1-lite`,
        [K.GEMINI_OMNI]: `gemini-omni`,
        [K.GEMINI_OMNI_FLASH_1_1]: `gemini-omni-flash-1-1`,
        [K.GEMINI_OMNI_FLASH_1_2]: `gemini-omni-flash-1-2`,
        [K.MINIMAX_HAILUO]: `minimax`,
        [K.MINIMAX_H3]: `minimax_h3`,
        [K.MINIMAX_H3_MAX]: `minimax_h3_max`,
        [K.MINIMAX_H3_HIGHSPEED]: `minimax_h3_highspeed`,
        [K.MINIMAX_H3_LITE]: `minimax_h3_lite`,
        [K.FLUX_3_VIDEO]: `flux_3_video`,
        [K.FLUX_3_1_VIDEO]: `flux_3_1_video`,
        [K.FLUX_3_VIDEO_EDIT]: `flux_3_video_edit`,
        [K.SEEDANCE]: `seedance_pro`,
        [K.SEEDANCE_1_5]: `seedance-1-5`,
        [K.SEEDANCE_2_0]: `seedance_2_0`,
        [K.SEEDANCE_2_0_FAST]: `seedance_2_0_fast`,
        [K.SEEDANCE_2_UNLIMITED]: `seedance_2_unlimited`,
        [K.SEEDANCE_2_0_MINI]: `seedance_2_0_mini`,
        [K.SEEDANCE_UNLIMITED]: `seedance_unlimited`,
        [K.SEEDANCE_MINI_UNLIMITED]: `seedance_mini_unlimited`,
        [K.SEEDANCE_2_5]: `seedance_2_5`,
        [K.SEEDANCE_2_5_FLASH]: `seedance_2_5_flash`,
        [K.WAN2_2_VIDEO]: `wan`,
        [K.WAN2_5_VIDEO]: `wan2_5_video`,
        [K.VIDEO_WAN_26]: `wan2_6`,
        [K.VIDEO_WAN_27]: `wan2_7`,
        [K.VIDEO_WAN_30]: `wan3_0`,
        [K.VIDEO_WAN_30_PRIME]: `wan3_0_prime`,
        [K.KLING]: `kling-v2-5-turbo`,
        [K.KLING_2_6]: `kling2_6`,
        [K.KLING_3_0]: `kling3_0`,
        [K.KLING_3_UNLIMITED]: `kling3_0`,
        [K.KLING_3_0_TURBO]: `kling3_0_turbo`,
        [K.KLING_4_0]: `kling4_0`,
        [K.KLING_4_0_FLASH]: `kling_4_0_flash`,
        [K.MAGI_2]: `magi_2`,
        [K.VIDEO_HAPPY_WAN]: `happy_wan`,
        [K.VIDEO_HAPPY_WAN_PRIME]: `happy_wan_prime`,
        [K.HAPPY_WONDER]: `happy_wonder`,
        [K.HIGGSFIELD_WONDER]: `higgsfield_wonder`,
        [K.HIGGSFIELD_WONDER_LITE]: `higgsfield_wonder_lite`,
        [K.KLING_OMNI_FLF]: `kling-omni-flf`,
        [K.KLING_OMNI_IMAGE_REFERENCE]: `kling-omni-image-reference`,
        [K.KLING_O3_FLF]: `kling_o3_flf`,
        [K.KLING_O3_IMAGE_REFERENCE]: `kling_o3_image_reference`,
        [K.GROK_VIDEO]: `grok_video`,
        [K.GROK_VIDEO_V15]: `grok_video_v15`,
        [K.GROK_VIDEO_V15_LITE]: `grok_video_v15_lite`,
        [K.CINEMATIC_STUDIO_3_0]: `hf_fnf_video`,
        [K.HAPPY_HORSE_VIDEO]: `happy-horse`,
        [K.HF_EVOLUTION]: `evolution`,
        [K.INTONE]: `intone`,
        [K.CAMEO]: `cameo`,
        [K.KATANA]: `katana`,
        [K.RESTYLE]: `hf-mult-motion-control`,
        [K.HF_MULT_MOTION_CONTROL]: `hf-mult-motion-control`,
        [K.HF_MULT_MOTION_CONTROL_FLASH]: `hf-mult-motion-control`,
        [K.HF_MULT_REPLACE_OBJECT_FLASH]: `hf-mult-motion-control`,
        [K.AI_INFLUENCER_MOTION_CONTROL_FLASH]: `genjutsu-flash`,
        [K.AI_INFLUENCER_REPLACE_OBJECT_FLASH]: `genjutsu-flash`,
        [K.HF_MULT_REPLACE_OBJECT]: `hf-mult-motion-control`,
        [K.SCENE_SWITCH]: `tsukuyomi`
      };
      u = new Set([K.HF_EVOLUTION, K.INTONE, K.HIGGSFIELD_WONDER, K.HIGGSFIELD_WONDER_LITE]);
      d = new Set([K.HF_MULT_MOTION_CONTROL, K.HF_MULT_REPLACE_OBJECT, K.HF_MULT_MOTION_CONTROL_FLASH, K.HF_MULT_REPLACE_OBJECT_FLASH, K.RESTYLE]);
    }))();
  }
  n(e, {
    a: () => l,
    i: () => s,
    n: () => o,
    r: () => c,
    t: () => f
  });
});
e(`video-genjutsu-flash-lEKpjBgn`, e => {
  var i = r(`video-hf-mult-motion-control-jEkymIWx`);
  var a = r(`video-hf-mult-replace-object-U_oDpWY4`);
  function o(e = {}) {
    let t = mn(e);
    return {
      ...(0, i.n)({
        ...e,
        ...t,
        applyStyle: false,
        presetId: null
      }),
      ...t
    };
  }
  function s(e = {}) {
    let t = mn(e);
    return {
      ...(0, a.n)({
        ...e,
        ...t
      }),
      ...t
    };
  }
  function c(e = {}) {
    var t;
    return {
      value: `replace-objects`,
      motion: o(e.motion),
      swap: s(e.value === `motion-control` ? (t = e.motion) == null ? e.swap : t : e.swap)
    };
  }
  function l(e, t = null, n) {
    var r;
    var i;
    var a;
    var c;
    var l;
    var u;
    p.mode.value = `replace-objects`;
    let h = {
      prompt: (r = e.prompt) == null ? `` : r,
      resolution: (i = e.resolution) == null ? `720p` : i,
      batchSize: (a = e.batch_size) == null ? 1 : a,
      width: e.width,
      height: e.height
    };
    d.setFormState(o({
      ...h,
      applyStyle: false,
      presetId: null,
      aspectRatio: (c = e.aspect_ratio) == null ? `auto` : c,
      sceneMode: (l = e.scene_mode) == null ? `off` : l,
      locationMedia: t,
      locationReferenceIndex: n,
      locationCharacterMediaId: (u = e.location_character_media_id) == null ? null : u
    }));
    f.setFormState(s(h));
    m.persist();
  }
  var u;
  var d;
  var f;
  var p;
  var m;
  var h;
  var g;
  function _() {
    return (_ = t(() => {
      V();
      Y();
      _e();
      i.o();
      a.o();
      u = I(L({
        formId: `hf:video-genjutsu-light-mode:v1`,
        createFormFn: e => ({
          value: (e == null ? undefined : e.value) === `motion-control` ? `motion-control` : `replace-objects`
        }),
        storageType: `session`
      }));
      d = I(L({
        formId: `hf:video-genjutsu-light-motion:v1`,
        createFormFn: o,
        storageType: `session`
      }));
      f = I(L({
        formId: `hf:video-genjutsu-light-swap:v1`,
        createFormFn: s,
        storageType: `session`
      }));
      if (u.store.value === `motion-control`) {
        f.setFormState(s(d.store));
        u.setFormState({
          value: `replace-objects`
        });
      }
      p = qt({
        mode: {
          get value() {
            return u.store.value;
          },
          set value(e) {
            u.setFormState({
              value: `replace-objects`
            });
          }
        },
        motion: d.store,
        swap: f.store,
        get resolution() {
          if (this.mode.value === `replace-objects`) {
            return this.swap.resolution;
          } else {
            return this.motion.resolution;
          }
        },
        set resolution(e) {
          for (let t of [this.motion, this.swap]) {
            Object.assign(t, mn({
              resolution: e
            }));
          }
        },
        get batchSize() {
          if (this.mode.value === `replace-objects`) {
            return this.swap.batchSize;
          } else {
            return this.motion.batchSize;
          }
        },
        set batchSize(e) {
          this.motion.batchSize = e;
          this.swap.batchSize = e;
        }
      });
      m = {
        setFormState(e) {
          let t = c(e);
          u.setFormState({
            value: t.value
          });
          d.setFormState(t.motion);
          f.setFormState(t.swap);
        },
        persist() {
          u.persist();
          d.persist();
          f.persist();
        }
      };
      h = (0, i.t)(p.motion);
      g = (0, a.t)(p.swap);
    }))();
  }
  n(e, {
    a: () => g,
    i: () => m,
    n: () => h,
    o: () => _,
    r: () => p,
    s: () => l,
    t: () => c
  });
});
e(`genjutsu-form-state-IBLnjGwV`, e => {
  var i = r(`video-hf-mult-motion-control-jEkymIWx`);
  var a = r(`video-hf-mult-replace-object-U_oDpWY4`);
  var o = r(`video-genjutsu-flash-lEKpjBgn`);
  var s = r(`higgsfield-multiplier-media-store-bD4rSNcB`);
  var c = r(`video-genjutsu-mode-yaR8jIAz`);
  function l(e) {
    var t;
    var n;
    var r;
    return {
      motionPrompt: (t = e == null ? undefined : e.motionPrompt) == null ? null : t,
      swapPrompt: (n = e == null ? undefined : e.swapPrompt) == null ? null : n,
      sourceVideoId: (r = e == null ? undefined : e.sourceVideoId) == null ? null : r
    };
  }
  function u(e) {
    let t = e === `genjutsu-flash`;
    let n = m.store;
    return {
      recreateState: t ? p.lite : p.pro,
      recreatedPrompts: t ? n.lite : n.pro,
      modeStore: t ? o.r.mode : c.r,
      motionStore: t ? o.r.motion : i.i,
      swapStore: t ? o.r.swap : a.i,
      motionActions: t ? o.n : i.r,
      swapActions: t ? o.a : a.r
    };
  }
  function d(e, t) {
    let {
      modeStore: n,
      motionStore: r,
      swapStore: i,
      motionActions: a,
      swapActions: o
    } = u(e);
    if (t !== n.value) {
      if (t === `replace-objects`) {
        o.setResolution(r.resolution);
      } else {
        a.setResolution(i.resolution);
      }
      n.value = t;
    }
  }
  function f(e) {
    var t;
    var n;
    let {
      recreateState: r,
      recreatedPrompts: i,
      motionStore: a,
      swapStore: o
    } = u(e);
    r.revision += 1;
    Object.assign(i, {
      motionPrompt: a.prompt,
      swapPrompt: o.prompt,
      sourceVideoId: (t = (n = s.o.sourceVideo) == null ? undefined : n.id) == null ? null : t
    });
    m.persist();
  }
  var p;
  var m;
  function h() {
    return (h = t(() => {
      V();
      s.c();
      Y();
      o.o();
      c.t();
      i.o();
      a.o();
      p = qt({
        pro: {
          revision: 0
        },
        lite: {
          revision: 0
        }
      });
      m = I(L({
        formId: `hf:video-hf-mult-recreated-prompts:v1`,
        createFormFn: e => ({
          pro: l(e == null ? undefined : e.pro),
          lite: l(e == null ? undefined : e.lite)
        }),
        storageType: `session`
      }));
    }))();
  }
  n(e, {
    i: () => d,
    n: () => h,
    r: () => f,
    t: () => u
  });
});
e(`higgsfield-multiplier-generation-media-KPDIocw8`, e => {
  function r(e) {
    if (e && typeof e == `object`) {
      return e;
    } else {
      return null;
    }
  }
  function i(e, ...t) {
    for (let n of t) {
      let t = e[n];
      if (typeof t == `string` && t) {
        return t;
      }
    }
  }
  function a(e, ...t) {
    for (let n of t) {
      let t = e[n];
      if (typeof t == `number` && Number.isFinite(t)) {
        return t;
      }
      if (typeof t == `string` && t.trim()) {
        let e = Number(t);
        if (Number.isFinite(e)) {
          return e;
        }
      }
    }
  }
  function o(e) {
    if (Array.isArray(e.rawParams.medias)) {
      return e.rawParams.medias.flatMap(e => {
        var t;
        let n = r(e);
        let i = typeof (n == null ? undefined : n.role) == `string` ? n.role : null;
        let a = (t = r(n == null ? undefined : n.data)) == null ? n : t;
        if (i && a) {
          return [{
            role: i,
            data: a
          }];
        } else {
          return [];
        }
      });
    } else {
      return [];
    }
  }
  function s(e, t) {
    var n;
    var r;
    var o;
    var s;
    var c;
    let l = (n = i(e, `id`)) == null ? t == null ? undefined : t.id : n;
    let u = (r = (o = i(e, `type`)) == null ? t == null ? undefined : t.type : o) == null ? `media_input` : r;
    let d = u === `image` ? `media_input` : u;
    if (!l || !ee(d)) {
      return null;
    }
    let f = (s = (c = i(e, `url`, `main_url`, `optimized_url`, `source`)) == null ? t == null ? undefined : t.url : c) == null ? `` : s;
    return B(R({
      ...t,
      id: l,
      type: d,
      url: f,
      ...(i(e, `thumbnailUrl`, `thumbnail_url`) && {
        thumbnailUrl: i(e, `thumbnailUrl`, `thumbnail_url`)
      }),
      ...(i(e, `hlsUrl`, `hls_url`) && {
        hlsUrl: i(e, `hlsUrl`, `hls_url`)
      }),
      ...(i(e, `proxyUrl`, `proxy_url`) && {
        proxyUrl: i(e, `proxyUrl`, `proxy_url`)
      }),
      ...(i(e, `originalUrl`, `original_url`) && {
        originalUrl: i(e, `originalUrl`, `original_url`)
      }),
      ...(a(e, `width`) && {
        width: a(e, `width`)
      }),
      ...(a(e, `height`) && {
        height: a(e, `height`)
      })
    }));
  }
  function c(e, t) {
    var n;
    var r;
    var o;
    var s;
    var c;
    var l;
    let u = (n = i(e, `id`)) == null ? t == null ? undefined : t.id : n;
    let d = (r = (o = i(e, `type`)) == null ? t == null ? undefined : t.type : o) == null ? `video_input` : r;
    let f = d === `video` ? `video_input` : d;
    if (!u || !T(f)) {
      return null;
    }
    let p = (s = a(e, `duration`, `durationSec`, `duration_sec`)) == null ? t == null ? undefined : t.duration : s;
    return B(R({
      ...t,
      id: u,
      type: f,
      url: (c = (l = i(e, `url`, `main_url`, `optimized_url`, `source`)) == null ? t == null ? undefined : t.url : l) == null ? `` : c,
      ...(p && {
        duration: p
      }),
      ...(i(e, `thumbnailUrl`, `thumbnail_url`) && {
        thumbnailUrl: i(e, `thumbnailUrl`, `thumbnail_url`)
      }),
      ...(i(e, `hlsUrl`, `hls_url`) && {
        hlsUrl: i(e, `hlsUrl`, `hls_url`)
      }),
      ...(i(e, `storyboardVttUrl`) && {
        storyboardVttUrl: i(e, `storyboardVttUrl`)
      }),
      ...(i(e, `proxyUrl`, `proxy_url`) && {
        proxyUrl: i(e, `proxyUrl`, `proxy_url`)
      })
    }));
  }
  function l(e) {
    var t;
    var n;
    var r;
    var a;
    var l;
    let u = o(e);
    let d = H(y(((t = (n = e.params.images) == null ? undefined : n.images) == null ? [] : t).map(e => ({
      role: `image`,
      data: e
    })))).map(e => e.data);
    let f = H(y(((r = (a = e.params.videos) == null ? undefined : a.videos) == null ? [] : r).map(e => ({
      role: `video`,
      data: e
    })))).map(e => e.data);
    let p = new Map(d.map(e => [e.id, e]));
    let m = new Map(f.map(e => [e.id, e]));
    let h = u.find(e => e.role === `video`);
    let g = h ? i(h.data, `id`) : undefined;
    let _ = h ? c(h.data, g ? m.get(g) : f[0]) : (l = f[0]) == null ? null : l;
    let v = u.filter(e => e.role === `image`);
    let b = v.length > 0 ? v.flatMap(e => {
      let t = i(e.data, `id`);
      let n = s(e.data, t ? p.get(t) : undefined);
      if (n) {
        return [n];
      } else {
        return [];
      }
    }) : d;
    let x = u.find(e => e.role === `location`);
    let S = x ? i(x.data, `id`) : undefined;
    return {
      sourceVideo: _,
      images: b,
      locationMedia: x ? s(x.data, S ? p.get(S) : undefined) : null
    };
  }
  function u() {
    return (u = t(() => {
      De();
      x();
      z();
      W();
    }))();
  }
  n(e, {
    n: () => u,
    t: () => l
  });
});
e(`recreate-higgsfield-multiplier-generation-QEY_UqIM`, e => {
  var i = r(`video-hf-mult-motion-control-jEkymIWx`);
  var a = r(`video-hf-mult-replace-object-U_oDpWY4`);
  var o = r(`video-genjutsu-flash-lEKpjBgn`);
  var s = r(`higgsfield-multiplier-media-store-bD4rSNcB`);
  var c = r(`genjutsu-form-state-IBLnjGwV`);
  var l = r(`higgsfield-multiplier-generation-media-KPDIocw8`);
  function u(e) {
    if (typeof e == `string`) {
      return e;
    } else {
      return null;
    }
  }
  function d(e) {
    if (typeof e == `number` && Number.isFinite(e)) {
      return e;
    } else {
      return undefined;
    }
  }
  function f(e, t) {
    if (typeof t == `string` && e.includes(t)) {
      return t;
    } else {
      return null;
    }
  }
  function p(e) {
    var t;
    var n;
    var r;
    var a;
    var o;
    var c;
    var p;
    var h;
    var g;
    var _;
    var v;
    var y;
    let b = e.rawParams;
    let x = e.jobSetType === K.RESTYLE || e.jobSetType === K.AI_INFLUENCER_RESTYLE;
    i.r.setApplyStyle(x);
    i.r.setStylePreset(x ? u(b.preset_id) : null);
    let S = (0, l.t)(e);
    let C = (0, i.n)();
    let w = (t = f(m, b.resolution)) == null ? C.resolution : t;
    let T = (n = f(In, (r = b.aspect_ratio) == null ? b.aspectRatio : r)) == null ? C.aspectRatio : n;
    let E = (a = f(On, (o = b.scene_mode) == null ? b.sceneMode : o)) == null ? C.sceneMode : a;
    let D = E === `character` ? u((c = b.location_character_media_id) == null ? b.locationCharacterMediaId : c) : null;
    let O = (p = b.preserve_audio) == null ? b.preserveAudio : p;
    s.a.replaceMedia(S.sourceVideo, S.images);
    i.r.setSceneMode(E);
    i.r.setLocationMedia(E === `location` ? S.locationMedia : null);
    i.r.setLocationCharacterMediaId(D);
    i.r.setPrompt((h = (g = u(b.prompt)) == null ? (_ = e.params.prompt) == null ? undefined : _.prompt : g) == null ? `` : h);
    i.r.setUseMagi2(b.use_magi_2 === true);
    i.r.setResolution(w);
    i.r.setAspectRatio(T);
    i.r.setPreserveAudio(typeof O == `boolean` ? O : C.preserveAudio);
    i.r.setBatchSize((v = d((y = b.batch_size) == null ? b.batchSize : y)) == null ? C.batchSize : v);
  }
  var m;
  function h() {
    return (h = t(() => {
      i.o();
      bt();
      ht();
      l.n();
      s.c();
      m = [`480p`, `720p`, `1080p`];
    }))();
  }
  function g(e) {
    var t;
    var n;
    var r;
    var i;
    var o;
    var c;
    let p = e.rawParams;
    let m = (0, l.t)(e);
    let h = (0, a.n)();
    s.a.replaceMedia(m.sourceVideo, m.images);
    a.r.setPrompt((t = (n = u(p.prompt)) == null ? (r = e.params.prompt) == null ? undefined : r.prompt : n) == null ? `` : t);
    a.r.setUseMagi2(p.use_magi_2 === true);
    a.r.setResolution((i = f(xn, p.resolution)) == null ? h.resolution : i);
    a.r.setBatchSize((o = d((c = p.batch_size) == null ? p.batchSize : c)) == null ? h.batchSize : o);
  }
  function _() {
    return (_ = t(() => {
      a.o();
      et();
      l.n();
      s.c();
    }))();
  }
  function v(e, t, n) {
    if (!t) {
      return e;
    }
    let r = n != null && n >= 0 ? n : e.length;
    return [...e.slice(0, r), t, ...e.slice(r)];
  }
  function y(e, t) {
    if (xt(e.jobSetType) && !b.has(e.jobSetType) && !x.has(e.jobSetType)) {
      var n;
      var r;
      var i;
      var a;
      var m;
      var h;
      let p = (0, l.t)(e);
      let g = e.rawParams;
      let _ = Array.isArray(g.medias) ? g.medias.filter(e => (e == null ? undefined : e.role) !== `video`).findIndex(e => (e == null ? undefined : e.role) === `location`) : undefined;
      (0, o.s)({
        mode: gt(e.jobSetType),
        ...mn({
          resolution: g.resolution,
          width: d(g.width),
          height: d(g.height)
        }),
        prompt: (n = (r = u(g.prompt)) == null ? (i = e.params.prompt) == null ? undefined : i.prompt : r) == null ? `` : n,
        batch_size: (a = d(g.batch_size)) == null ? 1 : a,
        scene_mode: (m = f(On, g.scene_mode)) == null ? `off` : m,
        aspect_ratio: (h = f(In, g.aspect_ratio)) == null ? `auto` : h,
        location_character_media_id: u(g.location_character_media_id)
      }, p.locationMedia, _);
      let y = v(p.images, p.locationMedia, _);
      s.a.replaceMedia(p.sourceVideo, y.slice(0, 10));
      if (t != null) {
        t({
          prompt: o.r.swap.prompt,
          sourceVideo: s.o.sourceVideo,
          images: s.o.images
        });
      }
      (0, c.r)(`genjutsu-flash`);
      return null;
    }
    if (b.has(e.jobSetType)) {
      p(e);
      (0, c.r)(`hf-mult-motion-control`);
      return `motion-control`;
    } else if (x.has(e.jobSetType)) {
      g(e);
      (0, c.r)(`hf-mult-motion-control`);
      return `replace-objects`;
    } else {
      return null;
    }
  }
  var b;
  var x;
  function S() {
    return (S = t(() => {
      _e();
      c.n();
      o.o();
      bt();
      Tt();
      ht();
      l.n();
      s.c();
      h();
      _();
      b = new Set([K.HF_MULT_MOTION_CONTROL, K.HF_MULT_MOTION_CONTROL_FLASH, K.RESTYLE, K.AI_INFLUENCER_MOTION_CONTROL, K.AI_INFLUENCER_RESTYLE]);
      x = new Set([K.HF_MULT_REPLACE_OBJECT, K.HF_MULT_REPLACE_OBJECT_FLASH, K.AI_INFLUENCER_REPLACE_OBJECT]);
    }))();
  }
  n(e, {
    n: () => y,
    t: () => S
  });
});
e(`wan-form-store-c2_5hpQz`, e => {
  function r(e) {
    return (e - 1) / 16;
  }
  function i(e) {
    var t;
    let n = [...l].reverse().find(t => r(Number(t.id)) <= e);
    return Number((t = n == null ? undefined : n.id) == null ? l[0].id : t);
  }
  function o(e = {}) {
    var t;
    var n;
    var r;
    var i;
    var a;
    var o;
    return {
      presetId: e.presetId || `aa7ff54d-69be-4735-b25b-2a8d67af3eb5`,
      frames: e.frames || 81,
      steps: (t = e.steps) == null ? 30 : t,
      fps: e.fps || 30,
      interpolate_frames: (n = e.interpolate_frames) == null || n,
      guideScale2: e.guideScale2 || null,
      use_lightx: (r = e.use_lightx) == null ? null : r,
      boundary: (i = e.boundary) == null ? null : i,
      negativePrompt: e.negativePrompt || ``,
      seed: (a = e.seed) == null ? Ve() : a,
      seedConfig: (o = e.seedConfig) == null ? `auto` : o
    };
  }
  function s() {
    return q(d);
  }
  function c(e) {
    try {
      if (!e || typeof e != `object` || Array.isArray(e)) {
        return;
      }
      let t = e;
      u.setFormState(o(t));
    } catch (e) {
      console.error(`cannot recreate wan 2.2 video`, e);
    }
  }
  var l;
  var u;
  var d;
  var f;
  function p() {
    return (p = t(() => {
      V();
      a();
      Y();
      l = [{
        id: `49`,
        name: `3s`
      }, {
        id: `81`,
        name: `5s`
      }];
      u = I(L({
        formId: `hf:create:video:wan`,
        createFormFn: o
      }));
      d = u.store;
      f = {
        setFrames: e => {
          d.frames = e;
        },
        setSteps: e => {
          d.steps = e;
        }
      };
    }))();
  }
  n(e, {
    a: () => p,
    c: () => d,
    i: () => i,
    n: () => r,
    o: () => c,
    r: () => s,
    s: () => f,
    t: () => l
  });
});
e(`video-scene-switch-0nFDB2PP`, e => {
  function r(e, t, n) {
    if (typeof e == `string` && t.includes(e)) {
      return e;
    } else {
      return n;
    }
  }
  function i(e = {}) {
    return {
      place: typeof e.place == `string` ? e.place : ``,
      tier: r(e.tier, a, `basic`),
      resolution: r(e.resolution, o, `1080p`),
      genPanelResolution: r(e.genPanelResolution, o, `1080p`),
      genPanelFootageBelow4k: e.genPanelFootageBelow4k === true
    };
  }
  var a;
  var o;
  var s;
  function c() {
    return (c = t(() => {
      V();
      a = [`basic`, `pro`];
      o = [`720p`, `1080p`, `4k`];
      s = I(L({
        formId: `hf:tsukuyomi:settings:v1`,
        createFormFn: i,
        persistHydratedForm: true,
        storageType: `session`
      })).store;
    }))();
  }
  n(e, {
    n: () => s,
    t: () => c
  });
});
e(`cinematic-motion-prompt-tags-SEtcMb72`, e => {
  function r(e) {
    if (e.includes(`<<<movement--`)) {
      return e.replaceAll(`<<<${m}`, `<<<${p}`);
    } else {
      return e;
    }
  }
  function i(e) {
    return `${p}${e}`;
  }
  function a(e) {
    return e.startsWith(p);
  }
  function o(e) {
    if (a(e)) {
      return e.slice(9);
    } else {
      return e;
    }
  }
  function s(e) {
    return `<<<${e}>>>`;
  }
  function c(e) {
    return e.trim().toLowerCase().replace(/\s+/g, `-`);
  }
  function l(e = []) {
    return new Map(e.filter(e => e.url).map(e => [c(e.name), e.url]));
  }
  function u(e = []) {
    return new Map(e.map(e => {
      var t;
      var n;
      var r;
      var i;
      return [c(e.name), (t = (n = (r = e.media) == null ? undefined : r.thumbnail_url) == null ? (i = e.media) == null ? undefined : i.optimized_url : n) == null ? null : t];
    }).filter(e => e[1] != null));
  }
  function d(e = [], t = []) {
    let n = u(t);
    let r = new Map();
    for (let t of e) {
      var a;
      var o;
      var s;
      var l;
      let e = (a = (o = (s = t.media) == null ? undefined : s.thumbnail_url) == null ? (l = t.media) == null ? undefined : l.optimized_url : o) == null ? n.get(c(t.name)) : a;
      if (e) {
        r.set(i(t.id), e);
      }
    }
    return r;
  }
  function f(e = [], t = []) {
    let n = l(t);
    return e.map(e => {
      var t;
      var r;
      var a;
      var o;
      return {
        value: i(e.id),
        display: e.name,
        thumbnail: (t = (r = (a = (o = e.media) == null ? undefined : o.url) == null ? e.url : a) == null ? n.get(c(e.name)) : r) == null ? null : t,
        thumbnailType: `video`,
        category: h,
        mentionPrefix: `#`,
        serializedAsToken: true
      };
    });
  }
  var p;
  var m;
  var h;
  function g() {
    return (g = t(() => {
      p = `movement:`;
      m = `movement--`;
      h = `camera-movement`;
    }))();
  }
  n(e, {
    a: () => o,
    c: () => r,
    i: () => s,
    n: () => f,
    o: () => g,
    r: () => d,
    s: () => a,
    t: () => h
  });
});
e(`recreate-batch-size-rM5UIUPX`, e => {
  function r(e, t, n, r = 1, i = 4) {
    let a = e => Math.min(i, Math.max(r, Math.round(e)));
    let o = Math.floor(Number(e));
    let s = e != null && e !== `` && Number.isFinite(o) && o >= r;
    let c = typeof n == `number` && Number.isFinite(n) ? Math.floor(n) : null;
    if (s && o > 1) {
      return a(o);
    }
    if (c != null && c > 1) {
      return a(c);
    }
    if (s) {
      return a(o);
    }
    let l = Math.floor(Number(t));
    if (Number.isFinite(l)) {
      return a(l);
    } else {
      return r;
    }
  }
  function i(e) {
    var t;
    if ((t = e == null ? undefined : e.batch_size) == null) {
      if (e == null) {
        return undefined;
      } else {
        return e.batchSize;
      }
    } else {
      return t;
    }
  }
  function a() {
    return (a = t(() => {}))();
  }
  n(e, {
    n: () => i,
    r: () => r,
    t: () => a
  });
});
e(`api-model-X9gYSHLk`, e => {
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
  function p() {
    return (p = t(() => {
      At();
      r = wt;
      i = kt;
      a = `custom`;
      o = 4;
      s = 30;
      c = 5;
      l = 1;
      u = 4;
      d = 1;
      f = `1080p`;
    }))();
  }
  n(e, {
    a: () => c,
    c: () => i,
    d: () => p,
    i: () => a,
    l: () => r,
    n: () => u,
    o: () => s,
    r: () => l,
    s: () => o,
    t: () => d,
    u: () => f
  });
});
e(`light-direction-2wQ841Tk`, e => {
  function r(e, t) {
    if (typeof e != `number` || !Number.isFinite(e)) {
      return t;
    } else {
      return Math.min(100, Math.max(0, Math.round(e)));
    }
  }
  function i(e) {
    if (typeof e != `string`) {
      return m;
    }
    let t = e.trim().replace(/^#/, ``);
    if (/^[0-9a-f]{6}$/i.test(t)) {
      return `#${t.toUpperCase()}`;
    } else if (/^[0-9a-f]{3}$/i.test(t)) {
      return `#${t.toUpperCase().split(``).map(e => e + e).join(``)}`;
    } else {
      return m;
    }
  }
  function a(e) {
    let t = e && typeof e == `object` ? e : {};
    return {
      ...o({
        x: Number(t.x) || 0,
        y: Number(t.y) || 0
      }),
      brightness: r(t.brightness, 50),
      diffuse: r(t.diffuse, 50),
      color: i(t.color)
    };
  }
  function o({
    x: e,
    y: t
  }) {
    return {
      x: Math.min(90, Math.max(-90, Number.isFinite(e) ? e : 0)),
      y: s(Number.isFinite(t) ? t : 0),
      z: 0
    };
  }
  function s(e) {
    return ((e + 180) % 360 + 360) % 360 - 180;
  }
  function c({
    x: e,
    y: t
  }) {
    let n = Math.min(90, Math.max(-90, Math.round(e / 45) * 45));
    return {
      x: n,
      y: n === 90 || n === -90 ? 0 : s(Math.round(s(t) / 45) * 45),
      z: 0
    };
  }
  function l(e) {
    let {
      x: t,
      y: n
    } = c(e);
    if (t === 90) {
      return `top`;
    } else if (t === -90) {
      return `bottom`;
    } else {
      return [Math.abs(n) < 90 ? `front` : Math.abs(n) > 90 ? `back` : null, t > 0 ? `top` : t < 0 ? `bottom` : null, n > 0 ? `right` : n < 0 && n !== -180 ? `left` : null].filter(Boolean).join(`-`);
    }
  }
  function u(e) {
    if (!p.includes(e)) {
      return {
        x: 0,
        y: 0,
        z: 0
      };
    }
    if (e === `top`) {
      return {
        x: 90,
        y: 0,
        z: 0
      };
    }
    if (e === `bottom`) {
      return {
        x: -90,
        y: 0,
        z: 0
      };
    }
    let t = e.split(`-`);
    let n = t.includes(`top`) ? 45 : t.includes(`bottom`) ? -45 : 0;
    let r = t.includes(`left`) ? -1 : +!!t.includes(`right`);
    return {
      x: n,
      y: t.includes(`front`) ? r * 45 : t.includes(`back`) ? r === 0 ? -180 : r * 135 : r * 90,
      z: 0
    };
  }
  function d(e) {
    return {
      direction: l(e),
      brightness: r(e.brightness, 50),
      diffuse: r(e.diffuse, 50),
      color: i(e.color)
    };
  }
  function f(e) {
    return a({
      ...u(e.direction),
      brightness: e.brightness,
      diffuse: e.diffuse,
      color: e.color
    });
  }
  var p;
  var m;
  function h() {
    return (h = t(() => {
      p = `front.back.left.right.top.bottom.front-top.front-bottom.front-left.front-right.back-top.back-bottom.back-left.back-right.top-left.top-right.bottom-left.bottom-right.front-top-left.front-top-right.front-bottom-left.front-bottom-right.back-top-left.back-top-right.back-bottom-left.back-bottom-right`.split(`.`);
      m = `#FFFFFF`;
    }))();
  }
  n(e, {
    a: () => f,
    c: () => i,
    i: () => d,
    l: () => a,
    n: () => l,
    o: () => o,
    r: () => u,
    s: () => h,
    t: () => m
  });
});
e(`video-cinematic-studio-4-0-0oI6hrQF`, e => {
  var i = r(`cinematic-motion-prompt-tags-SEtcMb72`);
  var a = r(`recreate-batch-size-rM5UIUPX`);
  var o = r(`api-model-X9gYSHLk`);
  var s = r(`light-direction-2wQ841Tk`);
  function c(e) {
    return typeof e == `object` && !!e && typeof e.id == `string` && e.id.length > 0 && typeof e.name == `string`;
  }
  function l(e) {
    if (typeof e != `object` || !e) {
      return null;
    }
    let t = e;
    let n = t.type === `preset` || t.type === `user`;
    let r = t.type === `custom` && typeof t.name == `string` && Array.isArray(t.hexColors) && t.hexColors.every(e => typeof e == `string`);
    if (!n && !r || typeof t.id != `string` || t.id.length === 0) {
      return null;
    } else {
      return {
        type: t.type,
        id: t.id,
        name: typeof t.name == `string` ? t.name : ``,
        hexColors: Array.isArray(t.hexColors) ? t.hexColors.filter(e => typeof e == `string`) : [],
        backgroundColor: typeof t.backgroundColor == `string` ? t.backgroundColor : null
      };
    }
  }
  function u(e) {
    if (!c(e)) {
      return false;
    }
    let t = e.type;
    return t === `preset` || t === `user` || t === `custom`;
  }
  function d(e) {
    if (u(e)) {
      return {
        type: e.type,
        id: e.id,
        name: e.name
      };
    } else if (c(e)) {
      return {
        type: e.id === `custom` ? `custom` : `preset`,
        id: e.id,
        name: e.name
      };
    } else {
      return null;
    }
  }
  function f(e) {
    if (typeof e == `string` && e.length > 0) {
      return e;
    } else {
      return null;
    }
  }
  function p(e) {
    if (o.l.includes(e)) {
      return e;
    } else {
      return `default`;
    }
  }
  function m(e) {
    if (o.c.includes(e)) {
      return e;
    } else {
      return `forward`;
    }
  }
  function h(e) {
    if (typeof e != `number` || !Number.isFinite(e)) {
      return o.t;
    } else {
      return Math.min(o.n, Math.max(o.r, Math.round(e)));
    }
  }
  function g(e = {}) {
    var t;
    var n;
    var r;
    var a;
    var u;
    var g;
    return {
      model: p(e.model),
      extensionMode: m(e.extensionMode),
      duration: typeof e.duration == `number` && Number.isFinite(e.duration) && e.duration >= o.s && e.duration <= o.o ? e.duration : o.a,
      resolution: (t = e.resolution) == null ? o.u : t,
      aspectRatio: (n = e.aspectRatio) == null ? `16:9` : n,
      bitrateMode: (r = e.bitrateMode) == null ? `high` : r,
      generateAudio: (a = e.generateAudio) == null || a,
      batchSize: h((u = e.batchSize) == null ? o.t : u),
      genre: c(e.genre) ? {
        id: e.genre.id,
        name: e.genre.name
      } : null,
      era: c(e.era) ? {
        id: e.era.id,
        name: e.era.name
      } : null,
      pacing: c(e.pacing) ? {
        id: e.pacing.id,
        name: e.pacing.name
      } : null,
      colorPalette: l(e.colorPalette),
      light: d(e.light),
      lightCustomLights: Array.isArray(e.lightCustomLights) && e.lightCustomLights.length > 0 ? e.lightCustomLights.slice(0, 2).map(e => (0, s.l)(e)) : null,
      lightCustomActiveIndex: +(typeof e.lightCustomActiveIndex == `number` && e.lightCustomActiveIndex > 0),
      cameraModelId: f(e.cameraModelId),
      cameraLensId: f(e.cameraLensId),
      cameraApertureId: f(e.cameraApertureId),
      cameraModelName: f(e.cameraModelName),
      cameraLensName: f(e.cameraLensName),
      cameraApertureName: f(e.cameraApertureName),
      mediasV40: Array.isArray(e.mediasV40) ? e.mediasV40 : [],
      promptVideoV40: (0, i.c)((g = e.promptVideoV40) == null ? `` : g),
      promptItemsV40: Array.isArray(e.promptItemsV40) ? e.promptItemsV40 : []
    };
  }
  function _(e) {
    if (Array.isArray(e)) {
      return y(e).filter(e => e.role === `image` || e.role === `start_image` || e.role === `end_image` || e.role === `video` || e.role === `audio`);
    } else {
      return [];
    }
  }
  function v(e, t) {
    var n;
    var r;
    var i;
    var c;
    var l;
    var u;
    var d;
    var f;
    var p;
    var m;
    var h;
    var v;
    var y;
    var S;
    if (!e || Array.isArray(e) || typeof e != `object`) {
      return;
    }
    let C = _(e.medias);
    b.setFormState(g({
      model: e.model,
      extensionMode: e.extension_mode,
      duration: e.duration,
      resolution: e.resolution,
      aspectRatio: e.aspect_ratio,
      bitrateMode: e.bitrate_mode,
      generateAudio: e.generate_audio,
      batchSize: (0, a.r)((0, a.n)(e), x.batchSize, t, o.r, o.n),
      genre: e.genre ? {
        id: e.genre.id,
        name: e.genre.name
      } : null,
      era: e.era ? {
        id: e.era.id,
        name: e.era.name
      } : null,
      pacing: e.pacing ? {
        id: e.pacing.id,
        name: e.pacing.name
      } : null,
      light: e.light_preset ? {
        type: `user`,
        id: e.light_preset.id,
        name: e.light_preset.name
      } : e.light ? {
        type: `preset`,
        id: e.light.id,
        name: e.light.name
      } : Array.isArray(e.light_custom) && e.light_custom.length > 0 ? {
        type: `custom`,
        id: o.i,
        name: `Custom`
      } : null,
      lightCustomLights: Array.isArray(e.light_custom) && e.light_custom.length > 0 ? e.light_custom.filter(e => e && typeof e == `object` && typeof e.direction == `string`).slice(0, 2).map(e => (0, s.l)({
        ...(0, s.r)(e.direction),
        brightness: e.brightness,
        diffuse: e.diffuse,
        color: e.color
      })) : null,
      cameraModelId: (n = (r = e.camera_model) == null ? undefined : r.id) == null ? null : n,
      cameraLensId: (i = (c = e.camera_lens) == null ? undefined : c.id) == null ? null : i,
      cameraApertureId: (l = (u = e.camera_aperture) == null ? undefined : u.id) == null ? null : l,
      cameraModelName: (d = (f = e.camera_model) == null ? undefined : f.name) == null ? null : d,
      cameraLensName: (p = (m = e.camera_lens) == null ? undefined : m.name) == null ? null : p,
      cameraApertureName: (h = (v = e.camera_aperture) == null ? undefined : v.name) == null ? null : h,
      colorPalette: e.color_palette ? {
        type: e.color_palette.type,
        id: e.color_palette.id,
        name: e.color_palette.name,
        hexColors: Array.isArray(e.color_palette.hex_colors) ? [...e.color_palette.hex_colors] : [],
        backgroundColor: (y = e.color_palette.background_color) == null ? null : y
      } : null,
      mediasV40: C,
      promptVideoV40: (S = e.prompt) == null ? `` : S
    }));
  }
  var b;
  var x;
  function S() {
    return (S = t(() => {
      V();
      z();
      i.o();
      o.d();
      s.s();
      b = I(L({
        formId: `hf:video-cinematic-studio-4-0-store:v1`,
        createFormFn: g
      }));
      x = b.store;
    }))();
  }
  n(e, {
    n: () => v,
    r: () => x,
    t: () => S
  });
});
e(`api-params-GuJ6PtHG`, e => {
  var r;
  var i;
  var a;
  var o;
  function s() {
    return (s = t(() => {
      r = function (e) {
        e.R_16x9 = `16:9`;
        e.R_9x16 = `9:16`;
        e.R_1x1 = `1:1`;
        return e;
      }({});
      i = function (e) {
        e.STD = `std`;
        e.PRO = `pro`;
        e.K_4 = `4k`;
        return e;
      }({});
      a = function (e) {
        e.ON = `on`;
        e.OFF = `off`;
        return e;
      }({});
      o = {
        fnfJob: `kling3_0`
      };
    }))();
  }
  n(e, {
    a: () => o,
    i: () => s,
    n: () => i,
    r: () => a,
    t: () => r
  });
});
e(`video-kling-o3-form-store-0r9U1A9x`, e => {
  var i = r(`api-params-GuJ6PtHG`);
  function a(e) {
    if (e === `4k`) {
      return `4K`;
    } else if (e === `pro`) {
      return `1080p`;
    } else {
      return `720p`;
    }
  }
  function o(e = {}) {
    var t;
    var n;
    var r;
    var a;
    var o;
    var s;
    var c;
    var l;
    var u;
    var d;
    var f;
    var p;
    return {
      prompt: (t = e.prompt) == null ? `` : t,
      videos: (n = e.videos) == null ? [] : n,
      images: (r = e.images) == null ? [] : r,
      imageFirstFrameId: (a = e.imageFirstFrameId) == null ? `` : a,
      imageLastFrameId: (o = e.imageLastFrameId) == null ? `` : o,
      duration: (s = e.duration) == null ? 5 : s,
      durationFlf: (c = e.durationFlf) == null ? 5 : c,
      aspectRatio: (l = e.aspectRatio) == null ? `1:1` : l,
      elements: (u = e.elements) == null ? [] : u,
      use_unlimited: false,
      resolution: (d = e.resolution) == null ? `720p` : d,
      sound: (f = e.sound) == null ? i.r.ON : f,
      multiShotEnabled: e.multiShotEnabled === true && e.multiShotMode !== `auto`,
      multiShotMode: `custom`,
      multiShots: (p = e.multiShots) == null ? [] : p
    };
  }
  function s(e) {
    try {
      var t;
      var n;
      if (!e || Array.isArray(e) || typeof e != `object`) {
        return;
      }
      let r = e;
      let i = (t = (n = r.medias) == null ? undefined : n.filter(e => e.role === `image`).map(e => e.data.id)) == null ? [] : t;
      f.setFormState(o({
        aspectRatio: r.aspect_ratio,
        duration: r.duration,
        elements: r.kling_element_ids,
        prompt: r.prompt,
        images: i,
        resolution: a(r.mode)
      }));
    } catch (e) {
      console.error(`recreateKlingO3ImageReferenceFormStore:`, e);
    }
  }
  function c(e) {
    try {
      var t;
      var n;
      if (!e || Array.isArray(e) || typeof e != `object`) {
        return;
      }
      let r = e;
      let i = (t = r.medias) == null ? undefined : t.find(e => e.role === `start_image`);
      let s = (n = r.medias) == null ? undefined : n.find(e => e.role === `end_image`);
      f.setFormState(o({
        aspectRatio: r.aspect_ratio,
        durationFlf: r.duration,
        imageFirstFrameId: i == null ? undefined : i.data.id,
        imageLastFrameId: s == null ? undefined : s.data.id,
        prompt: r.prompt,
        resolution: a(r.mode)
      }));
    } catch (e) {
      console.error(`recreateKlingO3FlfFormStore:`, e);
    }
  }
  function l(e) {
    p.imageFirstFrameId = e;
  }
  function u(e) {
    p.imageLastFrameId = e;
  }
  function d() {
    let e = q(p);
    if (e.multiShotEnabled && e.multiShots.length) {
      return e.multiShots.filter(e => {
        var t;
        if ((t = e.prompt) == null) {
          return undefined;
        } else {
          return t.trim();
        }
      }).map(({
        prompt: e,
        duration: t
      }) => ({
        prompt: e,
        duration: t
      }));
    }
  }
  var f;
  var p;
  function m() {
    return (m = t(() => {
      V();
      i.i();
      Y();
      f = I(L({
        formId: `hf:video-kling-o3-store-upd`,
        createFormFn: o,
        persistHydratedForm: true
      }));
      p = f.store;
    }))();
  }
  n(e, {
    a: () => l,
    i: () => s,
    n: () => m,
    o: () => u,
    r: () => c,
    s: () => p,
    t: () => d
  });
});
e(`dimensions-wkVFyPlc`, e => {
  function r(e, t) {
    return c[e][t];
  }
  function i(e) {
    return typeof e == `string` && l.includes(e);
  }
  function a({
    width: e,
    height: t
  }) {
    if (!e || !t) {
      return `16:9`;
    }
    let n = e / t;
    let r = `16:9`;
    let i = Infinity;
    for (let e of l) {
      let [t, a] = e.split(`:`).map(Number);
      let o = Math.abs(n - (t == null ? 1 : t) / (a == null ? 1 : a));
      if (o < i) {
        i = o;
        r = e;
      }
    }
    return r;
  }
  function o({
    width: e,
    height: t
  }, n) {
    var r;
    var i;
    let o = a({
      width: e,
      height: t
    });
    let s = Math.min(e || 0, t || 0);
    let l = e => {
      let t = c[e][o];
      return Math.min(t.width, t.height);
    };
    let d = [...n].sort((e, t) => l(e) - l(t));
    if ((r = (i = d.find(e => l(e) * u >= s)) == null ? d.at(-1) : i) == null) {
      return n[0];
    } else {
      return r;
    }
  }
  function s(e) {
    return o(e, dt);
  }
  var c;
  var l;
  var u;
  function d() {
    return (d = t(() => {
      At();
      c = {
        "480p": {
          "21:9": {
            width: 896,
            height: 384
          },
          "16:9": {
            width: 854,
            height: 480
          },
          "4:3": {
            width: 640,
            height: 480
          },
          "1:1": {
            width: 480,
            height: 480
          },
          "3:4": {
            width: 480,
            height: 640
          },
          "9:16": {
            width: 480,
            height: 854
          }
        },
        "720p": {
          "21:9": {
            width: 1344,
            height: 576
          },
          "16:9": {
            width: 1280,
            height: 720
          },
          "4:3": {
            width: 960,
            height: 720
          },
          "1:1": {
            width: 720,
            height: 720
          },
          "3:4": {
            width: 720,
            height: 960
          },
          "9:16": {
            width: 720,
            height: 1280
          }
        },
        "1080p": {
          "21:9": {
            width: 2016,
            height: 864
          },
          "16:9": {
            width: 1920,
            height: 1080
          },
          "4:3": {
            width: 1440,
            height: 1080
          },
          "1:1": {
            width: 1080,
            height: 1080
          },
          "3:4": {
            width: 1080,
            height: 1440
          },
          "9:16": {
            width: 1080,
            height: 1920
          }
        },
        "4k": {
          "21:9": {
            width: 4032,
            height: 1728
          },
          "16:9": {
            width: 3840,
            height: 2160
          },
          "4:3": {
            width: 2880,
            height: 2160
          },
          "1:1": {
            width: 2160,
            height: 2160
          },
          "3:4": {
            width: 2160,
            height: 2880
          },
          "9:16": {
            width: 2160,
            height: 3840
          }
        }
      };
      l = Object.keys(c[`720p`]);
      u = 1.05;
    }))();
  }
  n(e, {
    a: () => d,
    i: () => r,
    n: () => s,
    o: () => i,
    r: () => o,
    t: () => a
  });
});
e(`video-seedance-2-5-cnPtndRg`, e => {
  var i = r(`recreate-batch-size-rM5UIUPX`);
  var a = r(`dimensions-wkVFyPlc`);
  function o(e) {
    if (typeof e != `number` || !Number.isFinite(e)) {
      return 1;
    } else {
      return Math.min(4, Math.max(1, Math.round(e)));
    }
  }
  function s(e) {
    if (typeof e == `number` && Number.isInteger(e) && e >= 0 && e <= 2147483647) {
      return e;
    } else {
      return null;
    }
  }
  function c(e = {}) {
    var t;
    var n;
    var r;
    var i;
    var c;
    var l;
    return {
      model: (t = e.model) == null ? `default` : t,
      extensionMode: (n = e.extensionMode) == null ? `forward` : n,
      duration: (r = e.duration) == null ? 5 : r,
      resolution: Ye(e.resolution) ? e.resolution : `1080p`,
      aspectRatio: (0, a.o)(e.aspectRatio) ? e.aspectRatio : `16:9`,
      bitrateMode: (i = e.bitrateMode) == null ? `high` : i,
      generateAudio: (c = e.generateAudio) == null || c,
      batchSize: o((l = e.batchSize) == null ? 1 : l),
      medias: H(e.medias),
      seed: s(e.seed)
    };
  }
  function l(e) {
    let t = h === e && m.model === e;
    h = null;
    m.model = e;
    if (e === `video_edit` && !t) {
      m.generateAudio = true;
    }
  }
  function u(e) {
    m.seed = s(e);
  }
  function d(e) {
    let t = e == null ? undefined : e.filter(Ye);
    if (t != null && t.includes(m.resolution)) {
      return;
    }
    let n = vt(t);
    if (n) {
      m.resolution = n;
    }
  }
  function f(e, t) {
    if (!e || Array.isArray(e) || typeof e != `object`) {
      return;
    }
    let n = e.model;
    let r = n && wt.includes(n) ? n : Bn(n) === null ? e.is_video_edit === true ? `video_edit` : `default` : _t(n);
    let a = Array.isArray(e.medias) ? y(e.medias).filter(e => e.role === `image` || e.role === `start_image` || e.role === `end_image` || e.role === `video` || e.role === `audio`) : [];
    p.setFormState(c({
      model: r,
      extensionMode: e.extension_mode,
      duration: e.duration,
      resolution: e.resolution,
      aspectRatio: e.aspect_ratio,
      bitrateMode: e.bitrate_mode,
      generateAudio: e.generate_audio,
      batchSize: (0, i.r)((0, i.n)(e), m.batchSize, t, 1, 4),
      medias: a
    }));
    h = m.model;
    he(() => m.medias, {
      resolveById: te,
      allowUrlProbe: false
    });
  }
  var p;
  var m;
  var h;
  function g() {
    return (g = t(() => {
      V();
      xe();
      ce();
      z();
      W();
      Dt();
      At();
      a.a();
      Fn();
      p = I(L({
        formId: `hf:video-seedance-2-5-store:v1`,
        persistHydratedForm: true,
        createFormFn: c
      }));
      m = p.store;
      h = null;
    }))();
  }
  n(e, {
    a: () => u,
    i: () => d,
    n: () => f,
    o: () => m,
    r: () => l,
    t: () => g
  });
});
e(`video-veo-3-1-form-store-i_zCgXjx`, e => {
  function r(e = {}) {
    var t;
    var n;
    var r;
    var i;
    var a;
    var o;
    let s = e == null ? {} : e;
    return {
      quality: (t = s == null ? undefined : s.quality) == null ? `basic` : t,
      aspect_ratio: (n = s == null ? undefined : s.aspect_ratio) == null ? `16:9` : n,
      duration: (r = s == null ? undefined : s.duration) == null ? 8 : r,
      input_images: (i = s == null ? undefined : s.input_images) == null ? [] : i,
      mode: (a = s == null ? undefined : s.mode) == null ? `input_images` : a,
      scene_cut: (o = s == null ? undefined : s.scene_cut) != null && o
    };
  }
  function i(e) {
    try {
      if (!e || Array.isArray(e) || typeof e != `object`) {
        return;
      }
      let t = e;
      a.setFormState(r({
        mode: t.mode,
        quality: t.quality,
        aspect_ratio: t.mode === `input_images` ? t.aspect_ratio : undefined,
        duration: t.duration,
        scene_cut: t.scene_cut,
        input_images: t.mode === `reference_images` && Array.isArray(t.reference_input_images) ? y(t.reference_input_images.map(e => ({
          role: `image`,
          data: e
        }))).map(e => e.data) : []
      }));
    } catch (e) {
      console.error(`recreateVeo3_1FormStore:`, e);
    }
  }
  var a;
  var o;
  var s;
  function c() {
    return (c = t(() => {
      V();
      z();
      Y();
      a = I(L({
        formId: `hf:create:video:veo3.1:2025-10-16T07`,
        createFormFn: r
      }));
      o = a.store;
      s = class {
        static getValues() {
          var e;
          var t;
          var n;
          var r;
          var i;
          var a;
          let s = q(o);
          return {
            quality: (e = s.quality) == null ? `medium` : e,
            aspect_ratio: (t = s.aspect_ratio) == null ? `16:9` : t,
            duration: (n = s.duration) == null ? 8 : n,
            input_images: (r = s.input_images.map(e => e)) == null ? [] : r,
            mode: (i = s.mode) == null ? `input_images` : i,
            scene_cut: (a = s.scene_cut) != null && a
          };
        }
        static setValues(e) {
          if (e) {
            for (let [t, n] of Object.entries(e)) {
              a.store[t] = n;
            }
          }
        }
      };
    }))();
  }
  n(e, {
    i: () => o,
    n: () => c,
    r: () => i,
    t: () => s
  });
});
e(`video-happy-wan-10B1u7Ir`, e => {
  function r(e = {}) {
    var t;
    var n;
    var r;
    var i;
    var a;
    return {
      mode: (t = e.mode) == null ? `references` : t,
      duration: (n = e.duration) == null ? 5 : n,
      resolution: sn(e.resolution) ? e.resolution : `1080p`,
      aspectRatio: Jt(e.aspectRatio) ? e.aspectRatio : `auto`,
      generateAudio: (r = e.generateAudio) == null || r,
      references: H(e.references),
      sourceVideo: e.sourceVideo && B(e.sourceVideo) || null,
      firstFrameId: (i = e.firstFrameId) == null ? null : i,
      lastFrameId: (a = e.lastFrameId) == null ? null : a
    };
  }
  function i(e) {
    try {
      var t;
      var n;
      var i;
      var o;
      if (!e || Array.isArray(e) || typeof e != `object`) {
        return;
      }
      let s = (t = e.medias) == null ? [] : t;
      let c = En(e.mode, s);
      let l = Nn(c);
      let u = l ? s.find(e => e.role === `video`) : undefined;
      let d = !l || Ln(c);
      let f = e => G.filterByRole(s, e).map(e => e.data.id).filter(e => typeof e == `string`);
      a.setFormState(r({
        mode: c,
        duration: e.duration,
        resolution: e.resolution,
        aspectRatio: e.aspect_ratio,
        generateAudio: e.generate_audio,
        references: s.filter(e => e.role === `image` || e.role === `audio` || e.role === `video` && d && e !== u),
        sourceVideo: (n = u == null ? undefined : u.data) == null ? null : n,
        firstFrameId: (i = f(`start_image`)[0]) == null ? null : i,
        lastFrameId: (o = f(`end_image`)[0]) == null ? null : o
      }));
    } catch (e) {
      console.error(`recreateHappyWanFormStore:`, e);
    }
  }
  var a;
  var o;
  function s() {
    return (s = t(() => {
      V();
      W();
      nt();
      hn();
      a = I(L({
        formId: `hf:video-happy-wan-store:v1`,
        createFormFn: r
      }));
      o = a.store;
    }))();
  }
  n(e, {
    n: () => i,
    r: () => o,
    t: () => s
  });
});
e(`video-happy-wonder-TzMf344C`, e => {
  function r(e = {}) {
    var t;
    var n;
    var r;
    return {
      mode: Xt(e.mode) ? e.mode : `references`,
      duration: (t = e.duration) == null ? 5 : t,
      resolution: nn(e.resolution) ? e.resolution : `1080p`,
      aspectRatio: _n(e.aspectRatio) ? e.aspectRatio : `auto`,
      references: H(e.references),
      firstFrameId: (n = e.firstFrameId) == null ? null : n,
      lastFrameId: (r = e.lastFrameId) == null ? null : r
    };
  }
  function i(e) {
    try {
      var t;
      var n;
      var i;
      if (!e || Array.isArray(e) || typeof e != `object`) {
        return;
      }
      let o = (t = e.medias) == null ? [] : t;
      let s = e => G.filterByRole(o, e).map(e => e.data.id).filter(e => typeof e == `string`);
      a.setFormState(r({
        mode: dn(o),
        duration: e.duration,
        resolution: e.resolution,
        aspectRatio: e.aspect_ratio,
        references: o.filter(e => e.role === `image` || e.role === `video` || e.role === `audio`),
        firstFrameId: (n = s(`start_image`)[0]) == null ? null : n,
        lastFrameId: (i = s(`end_image`)[0]) == null ? null : i
      }));
    } catch (e) {
      console.error(`recreateHappyWonderFormStore:`, e);
    }
  }
  var a;
  var o;
  function s() {
    return (s = t(() => {
      V();
      W();
      nt();
      gn();
      a = I(L({
        formId: `hf:video-happy-wonder-store:v1`,
        createFormFn: r
      }));
      o = a.store;
    }))();
  }
  n(e, {
    n: () => i,
    r: () => o,
    t: () => s
  });
});
e(`video-flux-3-1-video-ZCFXfLS7`, e => {
  function r(e) {
    return Number.isInteger(e) && e >= kn.min && e <= kn.max;
  }
  function i(e = {}) {
    var t;
    return {
      mode: Vn(e.mode) ? e.mode : zn.inputMode,
      speed: Sn(e.speed) ? e.speed : zn.speed,
      duration: r(e.duration) ? e.duration : zn.duration,
      resolution: Un(e.resolution) ? e.resolution : zn.resolution,
      aspectRatio: bn(e.aspectRatio) ? e.aspectRatio : zn.aspectRatio,
      references: H(e.references),
      sourceVideo: B(e.sourceVideo),
      firstFrameId: typeof e.firstFrameId == `string` ? e.firstFrameId : null,
      parkedPrompt: (t = e.parkedPrompt) == null ? null : t
    };
  }
  function a(e) {
    var t;
    var n;
    if (!e || typeof e != `object` || Array.isArray(e)) {
      return;
    }
    let r = (Array.isArray(e.medias) ? e.medias : []).filter(e => e != null && !!e.data && typeof e.data == `object`);
    let a = Cn(e.mode, r);
    let c = a === `edit` ? r.find(e => e.role === `video`) : undefined;
    let l = (t = r.find(e => e.role === `start_image`)) == null ? undefined : t.data.id;
    s.setFormState(i({
      mode: a,
      speed: e.speed,
      duration: e.duration,
      resolution: e.resolution,
      aspectRatio: e.aspect_ratio,
      references: r.filter(e => o.has(e.role) && e !== c),
      sourceVideo: (n = c == null ? undefined : c.data) == null ? null : n,
      firstFrameId: typeof l == `string` ? l : null
    }));
  }
  var o;
  var s;
  var c;
  function l() {
    return (l = t(() => {
      V();
      W();
      Dn();
      o = new Set([`image`, `video`, `audio`]);
      s = I(L({
        formId: `hf:video-flux-3-1-video-store:v1`,
        createFormFn: i
      }));
      c = s.store;
    }))();
  }
  n(e, {
    n: () => a,
    r: () => c,
    t: () => l
  });
});
e(`api-model-q2rh1h7H`, e => {
  var r;
  var i;
  function a() {
    return (a = t(() => {
      r = function (e) {
        e.R_480 = `480p`;
        e.R_720 = `720p`;
        e.R_1080 = `1080p`;
        e.R_4K = `4k`;
        return e;
      }({});
      i = function (e) {
        e.AUTO = `auto`;
        e.R_16x9 = `16:9`;
        e.R_9x16 = `9:16`;
        e.R_4x3 = `4:3`;
        e.R_3x4 = `3:4`;
        e.R_1x1 = `1:1`;
        e.R_21x9 = `21:9`;
        return e;
      }({});
    }))();
  }
  n(e, {
    n: () => r,
    r: () => a,
    t: () => i
  });
});
e(`video-cinematic-studio-3-0-gdgNnOnt`, e => {
  var i = r(`api-model-q2rh1h7H`);
  function a(e) {
    return 5;
  }
  function o(e) {
    let t = a(e);
    return Array.from({
      length: t
    }, () => ({
      speed: 50
    }));
  }
  function s(e) {
    if (e === true) {
      return `slowmo`;
    } else if (typeof e == `string` && Object.hasOwn(l, e)) {
      return e;
    } else {
      return `linear`;
    }
  }
  function c(e) {
    return e === null || typeof e == `string` && _.has(e);
  }
  var l;
  var u;
  var d;
  var f;
  var p;
  var m;
  var h;
  var g;
  var _;
  function v() {
    return (v = t(() => {
      Me();
      l = {
        linear: e => Array.from({
          length: e
        }, () => 50),
        auto: e => [10, 30, 20, 60, 50, 80].slice(0, e),
        speedup: e => Array.from({
          length: e
        }, (t, n) => {
          let r = e <= 1 ? 0.5 : n / (e - 1);
          return Math.round(r * 100);
        }),
        slowmo: e => Array.from({
          length: e
        }, (t, n) => {
          let r = e <= 1 ? 0.5 : n / (e - 1);
          return Math.round(100 - r * 100);
        }),
        impact: e => [50, 50, 95, 10, 50].slice(0, e),
        custom: null
      };
      u = 5;
      l.linear(u).map(e => ({
        speed: e
      }));
      l.auto(u).map(e => ({
        speed: e
      }));
      l.speedup(u).map(e => ({
        speed: e
      }));
      l.slowmo(u).map(e => ({
        speed: e
      }));
      l.impact(u).map(e => ({
        speed: e
      }));
      [90, 70, 40, 15, 5].map(e => ({
        speed: e
      }));
      [5, 15, 40, 70, 90].map(e => ({
        speed: e
      }));
      [10, 5, 5, 5, 10].map(e => ({
        speed: e
      }));
      d = {
        linear: {
          id: `_8UPWH`
        },
        slowmo: {
          id: `AHFBha`
        },
        speedup: {
          id: `yzge36`
        },
        impact: {
          id: `jKef9W`
        },
        auto: {
          id: `JC962u`
        },
        custom: {
          id: `PXh0bA`
        }
      };
      f = Object.entries(d).map(e => ({
        value: e[0],
        label: e[1]
      }));
      p = {
        auto: {
          id: `JC962u`
        },
        linear: {
          id: `_8UPWH`
        },
        slowmo: {
          id: `AHFBha`
        },
        speedup: {
          id: `yzge36`
        },
        fast_to_slowmo: {
          id: `2aakMY`
        },
        slowmo_to_fast: {
          id: `ZcbnyN`
        },
        super_slowmo: {
          id: `EgeL6G`
        },
        impact: {
          id: `jKef9W`
        }
      };
      Object.entries(p).map(e => ({
        value: e[0],
        label: e[1]
      }));
      m = [{
        name: `Action`,
        media: {
          type: `video`,
          source: $(`cinema-genres/Action`, `mp4`),
          width: 600,
          height: 600,
          thumbnail: $(`cinema-genres/Action`, `webp`)
        }
      }, {
        name: `Horror`,
        media: {
          type: `video`,
          source: $(`cinema-genres/HOROR`, `mp4`),
          width: 600,
          height: 600,
          thumbnail: $(`cinema-genres/HOROR `, `webp`)
        }
      }, {
        name: `Comedy`,
        media: {
          type: `video`,
          source: $(`cinema-genres/Comedy`, `mp4`),
          width: 600,
          height: 600,
          thumbnail: $(`cinema-genres/Comedy`, `webp`)
        }
      }, {
        name: `Western`,
        media: {
          type: `video`,
          source: $(`cinema-genres/Western`, `mp4`),
          width: 600,
          height: 600,
          thumbnail: $(`cinema-genres/Western`, `webp`)
        }
      }, {
        name: `Suspense`,
        media: {
          type: `video`,
          source: $(`cinema-genres/Suspense`, `mp4`),
          width: 600,
          height: 600,
          thumbnail: $(`cinema-genres/Suspense`, `webp`)
        }
      }, {
        name: `Intimate`,
        media: {
          type: `video`,
          source: $(`cinema-genres/Intimate 1`, `mp4`),
          width: 600,
          height: 600,
          thumbnail: $(`cinema-genres/Intimate 1`, `webp`)
        }
      }, {
        name: `Spectacle`,
        media: {
          type: `video`,
          source: $(`cinema-genres/Spectacle`, `mp4`),
          width: 600,
          height: 600,
          thumbnail: $(`cinema-genres/Spectacle`, `webp`)
        }
      }];
      h = [{
        name: `Action`,
        media: {
          type: `video`,
          source: $(`cinema-genres/Action`, `mp4`),
          width: 600,
          height: 600,
          thumbnail: $(`cinema-genres/Action`, `webp`)
        }
      }, {
        name: `Horror`,
        media: {
          type: `video`,
          source: $(`cinema-genres/HOROR`, `mp4`),
          width: 600,
          height: 600,
          thumbnail: $(`cinema-genres/HOROR `, `webp`)
        }
      }, {
        name: `Comedy`,
        media: {
          type: `video`,
          source: $(`cinema-genres/Comedy`, `mp4`),
          width: 600,
          height: 600,
          thumbnail: $(`cinema-genres/Comedy`, `webp`)
        }
      }, {
        name: `Noir`,
        media: {
          type: `video`,
          source: $(`cinema-genres/noir`, `mp4`),
          width: 600,
          height: 600,
          thumbnail: $(`cinema-genres/noir`, `webp`)
        }
      }, {
        name: `Drama`,
        media: {
          type: `video`,
          source: $(`cinema-genres/Intimate 1`, `mp4`),
          width: 600,
          height: 600,
          thumbnail: $(`cinema-genres/Intimate 1`, `webp`)
        }
      }, {
        name: `Epic`,
        media: {
          type: `video`,
          source: $(`cinema-genres/epic`, `mp4`),
          width: 600,
          height: 600,
          thumbnail: $(`cinema-genres/epic`, `webp`)
        }
      }];
      g = {
        Action: {
          id: `yriKQc`
        },
        Horror: {
          id: `NDI__U`
        },
        Comedy: {
          id: `0QkiST`
        },
        Western: {
          id: `gnsjAD`
        },
        Suspense: {
          id: `PKVYgW`
        },
        Intimate: {
          id: `lZpT6P`
        },
        Spectacle: {
          id: `graMT_`
        },
        Noir: {
          id: `BmEqQ2`
        },
        Drama: {
          id: `d5ekAe`
        },
        Epic: {
          id: `Gf48MX`
        }
      };
      _ = new Set([`auto`, ...h.map(e => e.name.toLowerCase())]);
    }))();
  }
  function b(e = {}) {
    var t;
    var n;
    var r;
    var a;
    var o;
    var s;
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
    return {
      duration: typeof e.duration == `number` && Number.isFinite(e.duration) && e.duration >= 4 && e.duration <= 15 ? e.duration : 8,
      aspectRatio: (t = e.aspectRatio) == null ? i.t.AUTO : t,
      resolution: (n = e.resolution) == null ? i.n.R_720 : n,
      generateAudio: (r = e.generateAudio) == null || r,
      enhancePrompt: (a = e.enhancePrompt) == null || a,
      useTransparency: (o = e.useTransparency) != null && o,
      useEyeMask: (s = e.useEyeMask) != null && s,
      useEyeMaskSam: (l = e.useEyeMaskSam) != null && l,
      useBlur: (u = e.useBlur) != null && u,
      promptLanguage: (d = e.promptLanguage) == null ? `zh` : d,
      genre: e.genre != null && c(e.genre) ? e.genre : `auto`,
      speedramp: (f = e.speedramp) == null ? `auto` : f,
      assets: (p = e.assets) == null ? [] : p,
      mediasV3: (m = e.mediasV3) == null ? [] : m,
      promptVideoV3: (h = e.promptVideoV3) == null ? `` : h,
      promptItemsV3: (g = e.promptItemsV3) == null ? [] : g,
      imageIds: (_ = e.imageIds) == null ? [] : _,
      videoIds: (v = e.videoIds) == null ? [] : v,
      audioIds: (y = e.audioIds) == null ? [] : y
    };
  }
  function x(e) {
    try {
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
      if (!e || Array.isArray(e) || typeof e != `object`) {
        return;
      }
      let d = e;
      let f = Array.isArray(d.medias) ? y(d.medias).filter(e => e.role === `image`).map(e => ({
        role: `image`,
        data: e.data
      })) : [];
      S.setFormState(b({
        aspectRatio: d.aspect_ratio,
        duration: d.duration,
        resolution: d.resolution,
        generateAudio: d.generate_audio,
        enhancePrompt: (t = d.enhance_prompt) == null || t,
        useTransparency: (n = d.use_transparency) != null && n,
        useEyeMask: (r = d.use_eye_mask) != null && r,
        useEyeMaskSam: (i = d.use_eye_mask_sam) != null && i,
        useBlur: (a = d.use_blur) != null && a,
        promptLanguage: (o = d.prompt_language) == null ? `zh` : o,
        genre: (s = d.genre) == null ? `auto` : s,
        speedramp: (c = d.speedramp) == null ? `auto` : c,
        assets: (l = d.assets) == null ? [] : l,
        mediasV3: f,
        promptVideoV3: (u = d.prompt) == null ? `` : u
      }));
    } catch (e) {
      console.error(`recreateCinematicStudioVideoV3FormStore:`, e);
    }
  }
  var S;
  var C;
  var w;
  var T;
  function E() {
    return (E = t(() => {
      V();
      z();
      v();
      i.r();
      Y();
      S = I(L({
        formId: `hf:video-cinematic-studio-3-0-store:v1`,
        createFormFn: b
      }));
      C = S.store;
      w = {
        updateMediaIpCheck(e, t) {
          C.mediasV3 = C.mediasV3.map(n => n.data.id === e ? {
            ...n,
            data: {
              ...n.data,
              ...t
            }
          } : n);
        }
      };
      Kt(C, e => {
        let t = e.map(e => e[1][0]);
        if (t.includes(`useTransparency`) && C.useTransparency) {
          C.useEyeMask = false;
          C.useEyeMaskSam = false;
          C.useBlur = false;
        } else if (t.includes(`useEyeMask`) && C.useEyeMask) {
          C.useTransparency = false;
          C.useEyeMaskSam = false;
          C.useBlur = false;
        } else if (t.includes(`useEyeMaskSam`) && C.useEyeMaskSam) {
          C.useTransparency = false;
          C.useEyeMask = false;
          C.useBlur = false;
        } else if (t.includes(`useBlur`) && C.useBlur) {
          C.useTransparency = false;
          C.useEyeMask = false;
          C.useEyeMaskSam = false;
        }
      });
      T = C;
    }))();
  }
  n(e, {
    a: () => C,
    c: () => h,
    d: () => o,
    f: () => a,
    h: () => s,
    i: () => w,
    l: () => l,
    m: () => c,
    n: () => x,
    o: () => g,
    p: () => v,
    r: () => T,
    s: () => m,
    t: () => E,
    u: () => f
  });
});
e(`style-options-zlDMSVe8`, e => {
  var r;
  var i;
  var a;
  function o() {
    return (o = t(() => {
      Me();
      r = [$(`cinema-studio35-presets/contre-jour`, `jpg`), $(`cinema-studio35-presets/practicals`, `jpg`), $(`cinema-studio35-presets/silhouette`, `jpg`), $(`cinema-studio35-presets/soft-cross`, `jpg`), $(`cinema-studio35-presets/overhead-fall`, `jpg`), $(`cinema-studio35-presets/window`, `jpg`)];
      i = [$(`cinema-studio35-presets/01-original`, `jpg`), $(`cinema-studio35-presets/bleached-warm`, `jpg`), $(`cinema-studio35-presets/cold-steel`, `jpg`), $(`cinema-studio35-presets/hyper-neon`, `jpg`), $(`cinema-studio35-presets/naturalistic-clean`, `jpg`), $(`cinema-studio35-presets/orange-teal`, `jpg`), $(`cinema-studio35-presets/sodium-decay`, `jpg`), $(`cinema-studio35-presets/bleach-bypass`, `jpg`), $(`cinema-studio35-presets/classic-b-w`, `jpg`)];
      a = [{
        url: $(`cinema-studio35-presets/(Silent%20Machine`, `mp4`),
        thumbnail: $(`cinema-studio35-presets/(Silent%20Machine`, `webp`)
      }, {
        url: $(`cinema-studio35-presets/Classic%20Static`, `mp4`),
        thumbnail: $(`cinema-studio35-presets/Classic%20Static`, `webp`)
      }, {
        url: $(`cinema-studio35-presets/Documentory%20Snap`, `mp4`),
        thumbnail: $(`cinema-studio35-presets/Documentory%20Snap`, `webp`)
      }, {
        url: $(`cinema-studio35-presets/dreamy%20flow%20`, `mp4`),
        thumbnail: $(`cinema-studio35-presets/dreamy%20flow%20`, `webp`)
      }, {
        url: $(`cinema-studio35-presets/Epic%20Scale`, `mp4`),
        thumbnail: $(`cinema-studio35-presets/Epic%20Scale`, `webp`)
      }, {
        url: $(`cinema-studio35-presets/Impossible%20Camera`, `mp4`),
        thumbnail: $(`cinema-studio35-presets/Impossible%20Camera`, `webp`)
      }, {
        url: $(`cinema-studio35-presets/Intimate%20Observer`, `mp4`),
        thumbnail: $(`cinema-studio35-presets/Intimate%20Observer`, `webp`)
      }, {
        url: $(`cinema-studio35-presets/One%20Take`, `mp4`),
        thumbnail: $(`cinema-studio35-presets/One%20Take`, `webp`)
      }, {
        url: $(`cinema-studio35-presets/Raw%20Chaos`, `mp4`),
        thumbnail: $(`cinema-studio35-presets/Raw%20Chaos`, `webp`)
      }];
    }))();
  }
  function s(e) {
    return e.replace(/_/g, ` `).replace(/\b\w/g, e => e.toUpperCase());
  }
  function c(e) {
    return decodeURIComponent(e).toLowerCase().replace(/[^a-z0-9]/g, ``);
  }
  function l(e, t) {
    let n = c(t);
    return e.find(e => c(e).includes(n));
  }
  function u(e, t) {
    let n = c(t);
    return e.find(e => c(e.url).includes(n));
  }
  function d(e) {
    if (e) {
      return {
        source: e,
        type: `image`
      };
    } else {
      return undefined;
    }
  }
  function f(e) {
    if (e) {
      return {
        source: e.url,
        thumbnail: e.thumbnail,
        type: `video`
      };
    } else {
      return undefined;
    }
  }
  function p(e) {
    if (e === undefined) {
      return false;
    } else {
      return e === null || T.has(e);
    }
  }
  function m(e) {
    if (e === undefined) {
      return false;
    } else {
      return e === null || E.has(e);
    }
  }
  function h(e) {
    if (e === undefined) {
      return false;
    } else {
      return e === null || D.has(e);
    }
  }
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
  function k() {
    return (k = t(() => {
      o();
      g = {
        naturalistic_clean: d(l(i, `naturalistic-clean`)),
        bleached_warm: d(l(i, `bleached-warm`)),
        hyper_neon: d(l(i, `hyper-neon`)),
        teal_orange_epic: d(l(i, `orange-teal`)),
        sodium_decay: d(l(i, `sodium-decay`)),
        cold_steel: d(l(i, `cold-steel`)),
        bleach_bypass: d(l(i, `bleach-bypass`)),
        classic_bw: d(l(i, `classic-b-w`))
      };
      _ = {
        soft_cross: d(l(r, `soft-cross`)),
        contre_jour: d(l(r, `contre-jour`)),
        overhead_fall: d(l(r, `overhead-fall`)),
        window: d(l(r, `window`)),
        practicals: d(l(r, `practicals`)),
        silhouette: d(l(r, `silhouette`))
      };
      v = {
        classic_static: f(u(a, `Classic Static`)),
        silent_machine: f(u(a, `Silent Machine`)),
        one_take: f(u(a, `One Take`)),
        epic_scale: f(u(a, `Epic Scale`)),
        intimate_observer: f(u(a, `Intimate Observer`)),
        impossible_camera: f(u(a, `Impossible Camera`)),
        documentary_snap: f(u(a, `Documentory Snap`)),
        raw_chaos: f(u(a, `Raw Chaos`)),
        dreamy_flow: f(u(a, `dreamy flow`))
      };
      y = [`naturalistic_clean`, `bleached_warm`, `hyper_neon`, `teal_orange_epic`, `sodium_decay`, `cold_steel`, `bleach_bypass`, `classic_bw`];
      b = [{
        id: null,
        label: `Auto`,
        hue: 0
      }, ...y.map((e, t) => ({
        id: e,
        label: s(e),
        hue: t * 45 % 360,
        media: g[e]
      }))];
      x = [`soft_cross`, `contre_jour`, `overhead_fall`, `window`, `practicals`, `silhouette`];
      S = [{
        id: null,
        label: `Auto`,
        hue: 0
      }, ...x.map((e, t) => ({
        id: e,
        label: s(e),
        hue: (t * 40 + 20) % 360,
        media: _[e]
      }))];
      C = [`classic_static`, `silent_machine`, `one_take`, `epic_scale`, `intimate_observer`, `impossible_camera`, `documentary_snap`, `raw_chaos`, `dreamy_flow`];
      w = [{
        id: null,
        label: `Auto`,
        hue: 0
      }, ...C.map((e, t) => ({
        id: e,
        label: s(e),
        hue: (t * 60 + 180) % 360,
        media: v[e]
      }))];
      T = new Set(C);
      E = new Set(x);
      D = new Set(y);
      O = [{
        key: `colorGrading`,
        label: `COLOR PALETTE`,
        options: b
      }, {
        key: `lightScheme`,
        label: `LIGHTING`,
        options: S
      }, {
        key: `cameraStyle`,
        label: `CAMERA MOVESET STYLE`,
        options: w
      }];
    }))();
  }
  n(e, {
    a: () => k,
    c: () => m,
    i: () => O,
    n: () => b,
    o: () => p,
    r: () => S,
    s: () => h,
    t: () => w
  });
});
e(`video-cinematic-studio-3-5-ZDSPsbT2`, e => {
  var i = r(`style-options-zlDMSVe8`);
  var a = r(`video-cinematic-studio-3-0-gdgNnOnt`);
  function o(e = {}) {
    var t;
    var n;
    var r;
    var i;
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
    return {
      duration: typeof e.duration == `number` && Number.isFinite(e.duration) && e.duration >= 4 && e.duration <= 15 ? e.duration : 8,
      aspectRatio: (t = e.aspectRatio) == null ? Gn.AUTO : t,
      resolution: (n = e.resolution) == null ? qn.R_1080 : n,
      generateAudio: (r = e.generateAudio) == null || r,
      enhancePrompt: (i = e.enhancePrompt) == null || i,
      useTransparency: (o = e.useTransparency) != null && o,
      useEyeMask: (s = e.useEyeMask) != null && s,
      useEyeMaskSam: (c = e.useEyeMaskSam) != null && c,
      useBlur: (l = e.useBlur) != null && l,
      promptLanguage: `en`,
      genre: e.genre != null && (0, a.m)(e.genre) ? e.genre : `auto`,
      speedramp: (u = e.speedramp) == null ? `auto` : u,
      assets: (d = e.assets) == null ? [] : d,
      mediasV35: (f = e.mediasV35) == null ? [] : f,
      promptVideoV35: (p = e.promptVideoV35) == null ? `` : p,
      promptItemsV35: (m = e.promptItemsV35) == null ? [] : m,
      cameraStyle: (h = e.cameraStyle) == null ? null : h,
      lightScheme: (g = e.lightScheme) == null ? null : g,
      colorGrading: (_ = e.colorGrading) == null ? null : _,
      stylePrompt: (v = e.stylePrompt) == null ? `` : v,
      isManualStyle: (y = e.isManualStyle) != null && y,
      cameraModelV35: (b = e.cameraModelV35) == null ? null : b,
      cameraLensV35: (x = e.cameraLensV35) == null ? null : x,
      cameraFocalLensV35: (S = e.cameraFocalLensV35) == null ? null : S,
      cameraApertureV35: (C = e.cameraApertureV35) == null ? null : C,
      imageIds: (w = e.imageIds) == null ? [] : w,
      videoIds: (T = e.videoIds) == null ? [] : T,
      audioIds: (E = e.audioIds) == null ? [] : E
    };
  }
  function s(e) {
    try {
      var t;
      var n;
      var r;
      var i;
      var a;
      var s;
      var l;
      var u;
      var d;
      var f;
      var p;
      var m;
      var h;
      var g;
      if (!e || Array.isArray(e) || typeof e != `object`) {
        return;
      }
      let _ = e;
      let v = Array.isArray(_.medias) ? y(_.medias).filter(e => e.role === `image`).map(e => ({
        role: `image`,
        data: e.data
      })) : [];
      let b = (e, t) => e ? {
        id: e,
        name: ``,
        ...(t == null ? {} : t)
      } : null;
      c.setFormState(o({
        aspectRatio: _.aspect_ratio,
        duration: _.duration,
        resolution: _.resolution,
        generateAudio: _.generate_audio,
        enhancePrompt: (t = _.enhance_prompt) == null || t,
        useTransparency: (n = _.use_transparency) != null && n,
        useEyeMask: (r = _.use_eye_mask) != null && r,
        useEyeMaskSam: (i = _.use_eye_mask_sam) != null && i,
        useBlur: (a = _.use_blur) != null && a,
        promptLanguage: (s = _.prompt_language) == null ? `zh` : s,
        genre: (l = _.genre) == null ? `auto` : l,
        speedramp: (u = _.speedramp) == null ? `auto` : u,
        assets: (d = _.assets) == null ? [] : d,
        mediasV35: v,
        promptVideoV35: (f = _.prompt) == null ? `` : f,
        cameraStyle: (p = _.camera_style) == null ? null : p,
        lightScheme: (m = _.light_scheme) == null ? null : m,
        colorGrading: (h = _.color_grading) == null ? null : h,
        stylePrompt: (g = _.style_prompt) == null ? `` : g,
        isManualStyle: !!_.style_prompt,
        cameraModelV35: b(_.camera_model_id, {
          url: ``
        }),
        cameraLensV35: b(_.camera_lens_id, {
          url: ``
        }),
        cameraFocalLensV35: b(_.camera_focal_length_id),
        cameraApertureV35: b(_.camera_aperture_id, {
          url: ``
        })
      }));
    } catch (e) {
      console.error(`recreateCinematicStudioVideoV35FormStore:`, e);
    }
  }
  var c;
  var l;
  var u;
  function d() {
    return (d = t(() => {
      V();
      z();
      a.p();
      i.a();
      mt();
      Wn();
      He();
      Lt();
      Y();
      c = I(L({
        formId: `hf:video-cinematic-studio-3-5-store:v1`,
        createFormFn: o
      }));
      l = c.store;
      u = {
        updateMediaIpCheck(e, t) {
          l.mediasV35 = l.mediasV35.map(n => n.data.id === e ? {
            ...n,
            data: {
              ...n.data,
              ...t
            }
          } : n);
        },
        setCameraModelV35(e) {
          l.cameraModelV35 = e;
        },
        setCameraLensV35(e) {
          l.cameraLensV35 = e;
        },
        setCameraFocalLensV35(e) {
          l.cameraFocalLensV35 = e;
        },
        setCameraApertureV35(e) {
          l.cameraApertureV35 = e;
        },
        setCameraStyle(e) {
          if ((0, i.o)(e)) {
            l.cameraStyle = e;
            return true;
          } else {
            if (!Be) {
              Pt.error(`[CS3.5] Invalid camera style: "${e}"`);
            }
            return false;
          }
        },
        setLightScheme(e) {
          if ((0, i.c)(e)) {
            l.lightScheme = e;
            return true;
          } else {
            if (!Be) {
              Pt.error(`[CS3.5] Invalid light scheme: "${e}"`);
            }
            return false;
          }
        },
        setColorGrading(e) {
          if ((0, i.s)(e)) {
            l.colorGrading = e;
            return true;
          } else {
            if (!Be) {
              Pt.error(`[CS3.5] Invalid color grading: "${e}"`);
            }
            return false;
          }
        },
        setGenre(e) {
          if ((0, a.m)(e)) {
            l.genre = e;
            return true;
          } else {
            if (!Be) {
              Pt.error(`[CS3.5] Invalid genre: "${e}"`);
            }
            return false;
          }
        },
        setDuration(e) {
          let {
            min: t,
            max: n
          } = Ke().fieldDurationRestrictions;
          if (e !== null && (!Number.isInteger(e) || e < t || e > n)) {
            if (!Be) {
              Pt.error(`[CS3.5] Invalid duration: ${e} (expected ${t}-${n})`);
            }
            return false;
          } else {
            if (e !== null) {
              l.duration = e;
            }
            return true;
          }
        }
      };
      Kt(l, e => {
        let t = e.map(e => e[1][0]);
        if (t.includes(`useTransparency`) && l.useTransparency) {
          l.useEyeMask = false;
          l.useEyeMaskSam = false;
          l.useBlur = false;
        } else if (t.includes(`useEyeMask`) && l.useEyeMask) {
          l.useTransparency = false;
          l.useEyeMaskSam = false;
          l.useBlur = false;
        } else if (t.includes(`useEyeMaskSam`) && l.useEyeMaskSam) {
          l.useTransparency = false;
          l.useEyeMask = false;
          l.useBlur = false;
        } else if (t.includes(`useBlur`) && l.useBlur) {
          l.useTransparency = false;
          l.useEyeMask = false;
          l.useEyeMaskSam = false;
        }
      });
    }))();
  }
  n(e, {
    i: () => l,
    n: () => s,
    r: () => u,
    t: () => d
  });
});
e(`dimensions-QcgP0QTD`, e => {
  function r(e) {
    return e === `auto` || typeof e == `string` && Object.hasOwn(s[`1080p`], e);
  }
  function i(e) {
    return typeof e == `string` && Object.hasOwn(s, e);
  }
  function a(e) {
    if (e == null || !e.width || !e.height) {
      return `16:9`;
    }
    let t = e.width / e.height;
    return Object.entries(c).reduce((e, [n, r]) => Math.abs(t - r) < Math.abs(t - c[e]) ? n : e, `16:9`);
  }
  function o(e, t, n) {
    let r = t === `auto` ? a(n) : t;
    return s[e][r];
  }
  var s;
  var c;
  function l() {
    return (l = t(() => {
      s = {
        "480p": {
          "16:9": {
            width: 854,
            height: 480
          },
          "4:3": {
            width: 640,
            height: 480
          },
          "1:1": {
            width: 480,
            height: 480
          },
          "3:4": {
            width: 480,
            height: 640
          },
          "9:16": {
            width: 480,
            height: 854
          }
        },
        "720p": {
          "16:9": {
            width: 1280,
            height: 720
          },
          "4:3": {
            width: 960,
            height: 720
          },
          "1:1": {
            width: 720,
            height: 720
          },
          "3:4": {
            width: 720,
            height: 960
          },
          "9:16": {
            width: 720,
            height: 1280
          }
        },
        "1080p": {
          "16:9": {
            width: 1920,
            height: 1080
          },
          "4:3": {
            width: 1440,
            height: 1080
          },
          "1:1": {
            width: 1080,
            height: 1080
          },
          "3:4": {
            width: 1080,
            height: 1440
          },
          "9:16": {
            width: 1080,
            height: 1920
          }
        }
      };
      c = {
        "16:9": 16 / 9,
        "4:3": 4 / 3,
        "1:1": 1,
        "3:4": 3 / 4,
        "9:16": 9 / 16
      };
    }))();
  }
  n(e, {
    i: () => i,
    n: () => l,
    r: () => r,
    t: () => o
  });
});
e(`video-wan-3-0-ISBTazzd`, e => {
  var i = r(`dimensions-QcgP0QTD`);
  function a(e) {
    return Number.isInteger(e) && e >= fn.min && e <= fn.max;
  }
  function o(e = {}) {
    var t;
    var n;
    var r;
    return {
      mode: e.mode === `references` ? `references` : `keyframes`,
      duration: a(e.duration) ? e.duration : 5,
      resolution: (0, i.i)(e.resolution) ? e.resolution : `1080p`,
      aspectRatio: (0, i.r)(e.aspectRatio) ? e.aspectRatio : `auto`,
      generateAudio: (t = e.generateAudio) == null || t,
      references: H(e.references),
      firstFrameId: (n = e.firstFrameId) == null ? null : n,
      lastFrameId: (r = e.lastFrameId) == null ? null : r
    };
  }
  function s(e) {
    try {
      var t;
      var n;
      var r;
      if (!e || Array.isArray(e) || typeof e != `object`) {
        return;
      }
      let i = (t = e.medias) == null ? [] : t;
      let a = i.some(e => e.role === `start_image` || e.role === `end_image`);
      let s = e => G.filterByRole(i, e).map(e => e.data.id).filter(e => typeof e == `string`);
      c.setFormState(o({
        mode: a ? `keyframes` : `references`,
        duration: e.duration,
        resolution: e.resolution,
        aspectRatio: e.aspect_ratio,
        generateAudio: e.generate_audio,
        references: i.filter(e => e.role === `image` || e.role === `video` || e.role === `audio`),
        firstFrameId: (n = s(`start_image`)[0]) == null ? null : n,
        lastFrameId: (r = s(`end_image`)[0]) == null ? null : r
      }));
    } catch (e) {
      console.error(`recreateWan30FormStore:`, e);
    }
  }
  var c;
  var l;
  function u() {
    return (u = t(() => {
      V();
      W();
      i.n();
      nt();
      $t();
      c = I(L({
        formId: `hf:video-wan-3-0-store:v1`,
        createFormFn: o
      }));
      l = c.store;
    }))();
  }
  n(e, {
    n: () => s,
    r: () => l,
    t: () => u
  });
});
e(`video-evolution-model-Uqjdn1Xc`, e => {
  function r(e) {
    return e === i;
  }
  var i;
  var a;
  var o;
  function s() {
    return (s = t(() => {
      i = `evolution`;
      a = [`480p`, `720p`, `1080p`];
      o = [`low`, `medium`, `high`];
    }))();
  }
  n(e, {
    a: () => r,
    i: () => s,
    n: () => i,
    r: () => a,
    t: () => o
  });
});
e(`api-model-RwXWQRDr`, e => {
  var i = r(`video-evolution-model-Uqjdn1Xc`);
  function a(e) {
    let t = l.parse(e);
    return {
      ...t,
      medias: t.medias.map(e => e.role === `video` ? {
        role: `video`,
        data: {
          id: e.data.id,
          type: e.data.type
        }
      } : {
        role: `image`,
        data: {
          id: e.data.id,
          type: e.data.type
        }
      })
    };
  }
  var o;
  var s;
  var c;
  var l;
  function u() {
    return (u = t(() => {
      i.i();
      Wt();
      o = 10000;
      s = X({
        id: Rt(),
        type: J([`video_input`, `video_job`]),
        url: Z().optional()
      });
      c = X({
        id: Rt(),
        type: J([`media_input`, `image_job`]),
        url: Z().optional()
      });
      l = X({
        model: Vt(`hf_evolution`).default(`hf_evolution`),
        resolution: J(i.r).default(`720p`),
        change_intensity: J(i.t).optional(),
        medias: It(zt(`role`, [X({
          role: Vt(`video`),
          data: s
        }), X({
          role: Vt(`image`),
          data: c
        })])).max(41).refine(e => e.filter(e => e.role === `video`).length === 1),
        reference_element_ids: It(Rt()).max(40).default([]).refine(e => new Set(e).size === e.length),
        creative_direction: Z().max(o).default(``),
        folder_id: Z().nullable().default(null)
      });
    }))();
  }
  n(e, {
    i: () => a,
    n: () => l,
    r: () => u,
    t: () => o
  });
});
e(`video-evolution-e59vzpb0`, e => {
  var i = r(`video-evolution-model-Uqjdn1Xc`);
  var a = r(`api-model-RwXWQRDr`);
  function o(e = {}) {
    return c.parse(e);
  }
  function s(e) {
    let t = new Set(yt(d.creativeDirection));
    let n = new Set(yt(e));
    d.referenceElementIds = d.referenceElementIds.filter(e => !t.has(e) || n.has(e));
    d.creativeDirection = e;
  }
  var c;
  var l;
  var u;
  var d;
  function f() {
    return (f = t(() => {
      V();
      a.r();
      Ze();
      Wt();
      i.i();
      c = X({
        resolution: J(i.r).catch(`720p`),
        changeIntensity: J(i.t).catch(`medium`),
        creativeDirection: Z().catch(``),
        referenceElementIds: It(Rt()).max(40).catch([]),
        advancedOpen: Nt().catch(false)
      });
      l = `hf:evolution-form:v1`;
      u = I(L({
        formId: l,
        createFormFn: o,
        storageType: `session`,
        scoped: true
      }));
      d = u.store;
    }))();
  }
  n(e, {
    a: () => f,
    i: () => u,
    n: () => o,
    o: () => s,
    r: () => d,
    t: () => l
  });
});
e(`video-flux-3-video-edit-u0TerQQC`, e => {
  function r() {
    return {
      sourceDuration: null
    };
  }
  function i(e) {
    s.sourceDuration = e;
  }
  function a(e) {
    let t = e == null ? undefined : e.source_duration;
    i(typeof t == `number` && Number.isFinite(t) && t > 0 ? t : null);
  }
  var o;
  var s;
  function c() {
    return (c = t(() => {
      V();
      o = I(L({
        formId: `hf:video-flux-3-video-edit:v1`,
        createFormFn: r
      }));
      s = o.store;
    }))();
  }
  n(e, {
    i: () => s,
    n: () => a,
    r: () => i,
    t: () => c
  });
});
e(`api-model-z1Sd2shL`, e => {
  function r(e) {
    return i.includes(e);
  }
  var i;
  var a;
  var o;
  function s() {
    return (s = t(() => {
      i = [`360p`, `720p`, `1080p`, `4k`];
      a = 20000;
      o = {
        fnfJob: `gemini_omni_flash_1_1`
      };
    }))();
  }
  n(e, {
    a: () => r,
    i: () => s,
    n: () => i,
    r: () => o,
    t: () => a
  });
});
e(`dimensions-siTS_Iof`, e => {
  function r(e) {
    return typeof e == `string` && Object.hasOwn(c, e);
  }
  function i(e) {
    return e === `auto` || typeof e == `string` && Object.hasOwn(s, e);
  }
  function a(e) {
    if (e == null || !e.width || !e.height) {
      return `16:9`;
    }
    let t = e.width / e.height;
    return Object.entries(s).reduce((e, [n, r]) => Math.abs(t - r) < Math.abs(t - s[e]) ? n : e, `16:9`);
  }
  function o(e, t, n) {
    let r = t === `auto` ? a(n) : t;
    return c[e][r];
  }
  var s;
  var c;
  function l() {
    return (l = t(() => {
      s = {
        "21:9": 21 / 9,
        "2:1": 2,
        "16:9": 16 / 9,
        "4:3": 4 / 3,
        "1:1": 1,
        "3:4": 3 / 4,
        "9:16": 9 / 16
      };
      c = {
        "720p": {
          "21:9": {
            width: 1680,
            height: 720
          },
          "2:1": {
            width: 1440,
            height: 720
          },
          "16:9": {
            width: 1280,
            height: 720
          },
          "4:3": {
            width: 960,
            height: 720
          },
          "1:1": {
            width: 720,
            height: 720
          },
          "3:4": {
            width: 720,
            height: 960
          },
          "9:16": {
            width: 720,
            height: 1280
          }
        },
        "1080p": {
          "21:9": {
            width: 2520,
            height: 1080
          },
          "2:1": {
            width: 2160,
            height: 1080
          },
          "16:9": {
            width: 1920,
            height: 1080
          },
          "4:3": {
            width: 1440,
            height: 1080
          },
          "1:1": {
            width: 1080,
            height: 1080
          },
          "3:4": {
            width: 1080,
            height: 1440
          },
          "9:16": {
            width: 1080,
            height: 1920
          }
        },
        "2k": {
          "21:9": {
            width: 3360,
            height: 1440
          },
          "2:1": {
            width: 2880,
            height: 1440
          },
          "16:9": {
            width: 2560,
            height: 1440
          },
          "4:3": {
            width: 1920,
            height: 1440
          },
          "1:1": {
            width: 1440,
            height: 1440
          },
          "3:4": {
            width: 1440,
            height: 1920
          },
          "9:16": {
            width: 1440,
            height: 2560
          }
        },
        "4k": {
          "21:9": {
            width: 5040,
            height: 2160
          },
          "2:1": {
            width: 4320,
            height: 2160
          },
          "16:9": {
            width: 3840,
            height: 2160
          },
          "4:3": {
            width: 2880,
            height: 2160
          },
          "1:1": {
            width: 2160,
            height: 2160
          },
          "3:4": {
            width: 2160,
            height: 2880
          },
          "9:16": {
            width: 2160,
            height: 3840
          }
        }
      };
    }))();
  }
  n(e, {
    i: () => r,
    n: () => l,
    r: () => i,
    t: () => o
  });
});
e(`api-params-dDT8n-5-`, e => {
  var r;
  var i;
  var a;
  function o() {
    return (o = t(() => {
      r = function (e) {
        e.AUTO = `auto`;
        e.R_16x9 = `16:9`;
        e.R_9x16 = `9:16`;
        e.R_4x3 = `4:3`;
        e.R_3x4 = `3:4`;
        e.R_3x2 = `3:2`;
        e.R_2x3 = `2:3`;
        e.R_1x1 = `1:1`;
        return e;
      }({});
      i = function (e) {
        e.R_480 = `480p`;
        e.R_720 = `720p`;
        return e;
      }({});
      a = {
        fnfJob: `grok_video`
      };
    }))();
  }
  n(e, {
    i: () => o,
    n: () => i,
    r: () => a,
    t: () => r
  });
});
e(`video-grok-video-BBiu096a`, e => {
  var i = r(`api-model-z1Sd2shL`);
  var a = r(`dimensions-siTS_Iof`);
  var o = r(`api-params-dDT8n-5-`);
  function s(e = {}) {
    var t;
    var n;
    return {
      duration: (t = e.duration) == null ? 5 : t,
      resolution: (0, a.i)(e.resolution) ? e.resolution : `720p`,
      aspectRatio: (0, a.r)(e.aspectRatio) ? e.aspectRatio : `auto`,
      generateAudio: (n = e.generateAudio) == null || n,
      medias: H(e.medias)
    };
  }
  function c(e) {
    try {
      if (!e || Array.isArray(e) || typeof e != `object`) {
        return;
      }
      let t = Array.isArray(e.medias) ? H(e.medias).filter(e => e.role === `image` || e.role === `start_image` || e.role === `end_image` || e.role === `video`) : [];
      let n = t.find(e => e.role === `video`);
      l.setFormState(s({
        duration: e.duration,
        resolution: e.resolution,
        aspectRatio: e.aspect_ratio,
        generateAudio: e.generate_audio,
        medias: n ? [n] : t.filter(e => e.role !== `video`).slice(0, 10)
      }));
    } catch (e) {
      console.error(`recreateFlux3FormStore:`, e);
    }
  }
  var l;
  var u;
  function d() {
    return (d = t(() => {
      V();
      W();
      a.n();
      l = I(L({
        formId: `hf:video-flux-3-store:v2`,
        persistHydratedForm: true,
        createFormFn: s
      }));
      u = l.store;
    }))();
  }
  function f(e) {
    if (typeof e != `number` || !Number.isFinite(e)) {
      return 1;
    } else {
      return Math.min(4, Math.max(1, Math.round(e)));
    }
  }
  function p(e) {
    if (typeof e != `number` || !Number.isFinite(e)) {
      return 8;
    } else {
      return Math.min(10, Math.max(3, Math.round(e)));
    }
  }
  function m(e = {}) {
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
    return {
      mode: e.mode === `frames` ? `frames` : `elements`,
      firstFrameId: (t = e.firstFrameId) == null ? null : t,
      lastFrameId: (n = e.lastFrameId) == null ? null : n,
      duration: p((r = e.duration) == null ? 8 : r),
      resolution: (i = e.resolution) == null ? `720p` : i,
      aspectRatio: (a = e.aspectRatio) == null ? `16:9` : a,
      batchSize: f((o = e.batchSize) == null ? 1 : o),
      images: (s = e.images) == null ? [] : s,
      videos: (c = e.videos) == null ? [] : c,
      editVideoId: (l = e.editVideoId) == null ? null : l,
      extendVideoId: (u = e.extendVideoId) == null ? null : u,
      editVideoDurationSec: (d = e.editVideoDurationSec) == null ? null : d
    };
  }
  function h(e) {
    try {
      var t;
      var n;
      var r;
      var i;
      var a;
      var o;
      if (!e || Array.isArray(e) || typeof e != `object`) {
        return;
      }
      let s = e;
      let c = G.filterByRole((t = s.medias) == null ? [] : t, `image`).map(e => e.data.id).filter(e => typeof e == `string`);
      let l = G.filterByRole((n = s.medias) == null ? [] : n, `video`).map(e => e.data.id).filter(e => typeof e == `string`);
      let u = s.mode === `edit`;
      let d = s.mode === `extend`;
      let f = s.mode === `image-to-video`;
      g.setFormState(m({
        mode: f ? `frames` : `elements`,
        firstFrameId: f ? (r = c[0]) == null ? null : r : null,
        lastFrameId: f ? (i = c[1]) == null ? null : i : null,
        duration: s.duration,
        resolution: s.resolution,
        aspectRatio: s.aspect_ratio,
        batchSize: s.batch_size,
        images: u || d || f ? [] : c,
        videos: u || d || f ? [] : l,
        editVideoId: u || d ? (a = l[0]) == null ? null : a : null,
        editVideoDurationSec: null,
        extendVideoId: d ? (o = l[0]) == null ? null : o : null
      }));
    } catch (e) {
      console.error(`recreateGeminiOmniFlash11FormStore:`, e);
    }
  }
  var g;
  var _;
  function v() {
    return (v = t(() => {
      V();
      i.i();
      nt();
      g = I(L({
        formId: `hf:video-gemini-omni-flash-1-1-store:v1`,
        createFormFn: m
      }));
      _ = g.store;
    }))();
  }
  function y(e = {}) {
    var t;
    var n;
    var r;
    return {
      duration: (t = e.duration) == null ? 15 : t,
      aspectRatio: (n = e.aspectRatio) == null ? o.t.AUTO : n,
      resolution: (r = e.resolution) == null ? o.n.R_720 : r
    };
  }
  function b(e) {
    try {
      if (!e || Array.isArray(e) || typeof e != `object`) {
        return;
      }
      let t = e;
      x.setFormState(y({
        aspectRatio: t.aspect_ratio,
        duration: t.duration,
        resolution: t.resolution
      }));
    } catch (e) {
      console.error(`recreateGrokVideoFormStore:`, e);
    }
  }
  var x;
  var S;
  function C() {
    return (C = t(() => {
      V();
      o.i();
      x = I(L({
        formId: `hf:video-grok-video-store:v2`,
        createFormFn: y
      }));
      S = x.store;
    }))();
  }
  n(e, {
    a: () => h,
    c: () => c,
    i: () => v,
    l: () => u,
    n: () => b,
    o: () => _,
    r: () => S,
    s: () => d,
    t: () => C
  });
});
e(`video-gemini-omni-UE2Oe9w0`, e => {
  function r(e) {
    if (typeof e != `number` || !Number.isFinite(e)) {
      return 1;
    } else {
      return Math.min(4, Math.max(1, Math.round(e)));
    }
  }
  function i(e = {}) {
    var t;
    var n;
    var i;
    var a;
    var o;
    var s;
    var c;
    var l;
    var u;
    return {
      mode: (t = e.mode) == null ? `elements` : t,
      duration: (n = e.duration) == null ? 8 : n,
      videoDuration: (i = e.videoDuration) == null ? null : i,
      resolution: `720p`,
      aspectRatio: (a = e.aspectRatio) == null ? `16:9` : a,
      batchSize: r((o = e.batchSize) == null ? 1 : o),
      images: (s = e.images) == null ? [] : s,
      videos: (c = e.videos) == null ? [] : c,
      firstFrameId: (l = e.firstFrameId) == null ? null : l,
      lastFrameId: (u = e.lastFrameId) == null ? null : u
    };
  }
  function a(e) {
    try {
      var t;
      var n;
      var r;
      if (!e || Array.isArray(e) || typeof e != `object`) {
        return;
      }
      let a = e;
      let s = G.filterByRole((t = a.medias) == null ? [] : t, `image`).map(e => e.data.id).filter(e => typeof e == `string`);
      let c = G.filterByRole((n = a.medias) == null ? [] : n, `video`).map(e => e.data.id).filter(e => typeof e == `string`);
      let l = c.length > 0;
      o.setFormState(i({
        duration: a.duration,
        videoDuration: l ? (r = a.duration) == null ? null : r : null,
        resolution: a.resolution,
        aspectRatio: a.aspect_ratio,
        batchSize: a.batch_size,
        images: s,
        videos: c
      }));
    } catch (e) {
      console.error(`recreateGeminiOmniFormStore:`, e);
    }
  }
  var o;
  var s;
  function c() {
    return (c = t(() => {
      V();
      Kn();
      nt();
      o = I(L({
        formId: `hf:video-gemini-omni-store:v1`,
        createFormFn: i
      }));
      s = o.store;
    }))();
  }
  n(e, {
    n: () => a,
    r: () => s,
    t: () => c
  });
});
e(`api-params---7d-DYc`, e => {
  var r;
  var i;
  function a() {
    return (a = t(() => {
      r = function (e) {
        e.R_480 = `480p`;
        e.R_720 = `720p`;
        e.R_1080 = `1080p`;
        return e;
      }({});
      i = {
        fnfJob: `grok_video_v15`
      };
    }))();
  }
  n(e, {
    n: () => i,
    r: () => a,
    t: () => r
  });
});
e(`api-params-XHrFeQn6`, e => {
  var i = r(`api-params---7d-DYc`);
  function a(e = {}) {
    var t;
    var n;
    var r;
    var a;
    return {
      aspectRatio: (t = e.aspectRatio) == null ? `auto` : t,
      duration: (n = e.duration) == null ? 5 : n,
      referenceImageIds: (r = e.referenceImageIds) == null ? [] : r,
      resolution: (a = e.resolution) == null ? i.t.R_720 : a
    };
  }
  function o(e) {
    try {
      var t;
      var n;
      if (!e || Array.isArray(e) || typeof e != `object`) {
        return;
      }
      let r = e;
      s.setFormState(a({
        aspectRatio: r.aspect_ratio,
        duration: r.duration,
        referenceImageIds: (t = (n = r.medias) == null ? undefined : n.filter(e => e.role === `image`).map(e => e.data.id)) == null ? [] : t,
        resolution: r.resolution
      }));
    } catch (e) {
      console.error(`recreateGrokVideoV15FormStore:`, e);
    }
  }
  var s;
  var c;
  function l() {
    return (l = t(() => {
      V();
      i.r();
      s = I(L({
        formId: `hf:video-grok-video-v15-store:v1`,
        createFormFn: a
      }));
      c = s.store;
    }))();
  }
  var u;
  var d;
  function f() {
    return (f = t(() => {
      u = function (e) {
        e.R_480 = `480p`;
        e.R_720 = `720p`;
        return e;
      }({});
      d = {
        fnfJob: `grok_video_edit`
      };
    }))();
  }
  n(e, {
    a: () => o,
    i: () => l,
    n: () => d,
    o: () => c,
    r: () => f,
    t: () => u
  });
});
e(`video-veo3-1-lite-TLmfQduj`, e => {
  var i = r(`api-params-XHrFeQn6`);
  function a(e = {}) {
    var t;
    var n;
    return {
      resolution: (t = e.resolution) == null ? i.t.R_720 : t,
      videoDuration: (n = e.videoDuration) == null ? null : n
    };
  }
  function o(e) {
    try {
      if (!e || Array.isArray(e) || typeof e != `object`) {
        return;
      }
      let t = e;
      s.setFormState(a({
        resolution: t.resolution
      }));
    } catch (e) {
      console.error(`recreateGrokVideoEditFormStore:`, e);
    }
  }
  var s;
  var c;
  function l() {
    return (l = t(() => {
      V();
      i.r();
      s = I(L({
        formId: `hf:video-grok-video-edit-store`,
        createFormFn: a
      }));
      c = s.store;
    }))();
  }
  function u(e = {}) {
    var t;
    var n;
    var r;
    var i;
    return {
      duration: (t = e.duration) == null ? 8 : t,
      resolution: (n = e.resolution) == null ? `720p` : n,
      aspectRatio: (r = e.aspectRatio) == null ? `auto` : r,
      generateAudio: (i = e.generateAudio) == null || i
    };
  }
  function d(e) {
    try {
      if (!e || Array.isArray(e) || typeof e != `object`) {
        return;
      }
      let t = e;
      f.setFormState(u({
        duration: t.duration,
        resolution: t.resolution,
        aspectRatio: t.aspect_ratio,
        generateAudio: t.generate_audio
      }));
    } catch (e) {
      console.error(`recreateVeo3_1LiteFormStore:`, e);
    }
  }
  var f;
  var p;
  function m() {
    return (m = t(() => {
      V();
      f = I(L({
        formId: `hf:video-veo3-1-lite-store:v1`,
        createFormFn: u
      }));
      p = f.store;
    }))();
  }
  n(e, {
    a: () => o,
    i: () => l,
    n: () => d,
    o: () => c,
    r: () => p,
    t: () => m
  });
});
e(`edit-prompt-cursor-store-G3MPsOlR`, e => {
  function r(e) {
    let t = a.get(e);
    if (!t) {
      t = qt({
        cursorPosition: null,
        targetCursorPosition: null
      });
      a.set(e, t);
    }
    return t;
  }
  function i(e) {
    let t = r(e);
    return Ut(t);
  }
  var a;
  var o;
  function s() {
    return (s = t(() => {
      Bt();
      Y();
      a = new Map();
      o = {
        setCursorPosition(e, t) {
          let n = r(e);
          n.cursorPosition = t;
        },
        setTargetCursorPosition(e, t) {
          let n = r(e);
          n.targetCursorPosition = t;
        },
        clearTargetCursorPosition(e) {
          let t = r(e);
          t.targetCursorPosition = null;
        },
        getCursorPosition(e) {
          return r(e).cursorPosition;
        },
        getTargetCursorPosition(e) {
          return r(e).targetCursorPosition;
        },
        insertAtCursor(e, t, n, i) {
          let a = r(e);
          let {
            removePattern: o,
            addSpaceBefore: s = true,
            addSpaceAfter: c = true
          } = i == null ? {} : i;
          let l = t;
          let u = a.cursorPosition;
          let d = null;
          if (o) {
            if (u !== null) {
              let e = 0;
              let n = new RegExp(o.source, o.flags.includes(`g`) ? o.flags : `${o.flags}g`);
              let r = n.exec(t);
              while (r !== null) {
                if (r.index < u) {
                  e += r[0].length;
                }
                r = n.exec(t);
              }
              l = t.replace(o, ``).trim();
              d = Math.max(0, Math.min(u - e, l.length));
            } else {
              l = t.replace(o, ``).trim();
            }
          } else {
            d = u;
          }
          if (d !== null && d <= l.length) {
            let e = l.slice(0, d);
            let t = l.slice(d);
            let r = s && e.length > 0 && !e.endsWith(` `) && !e.endsWith(`
`);
            let i = c && t.length > 0 && !t.startsWith(` `) && !t.startsWith(`
`);
            let o = `${e}${r ? ` ` : ``}${n}${i ? ` ` : ``}${t}`;
            a.targetCursorPosition = e.length + +!!r + n.length + +!!i;
            return o;
          }
          {
            let e;
            e = l === `` || l.endsWith(` `) || l.endsWith(`
`) ? l + n : `${l} ${n}`;
            a.targetCursorPosition = e.length;
            return e;
          }
        }
      };
    }))();
  }
  n(e, {
    n: () => s,
    r: () => i,
    t: () => o
  });
});
e(`prompt-elements-qFwT1ven`, e => {
  var i = r(`edit-prompt-cursor-store-G3MPsOlR`);
  function a(e) {
    return u(e);
  }
  function o(e) {
    return O([...c(e), ...l(e)]);
  }
  function s(e) {
    return O(e.flatMap(e => o(e == null ? `` : e)));
  }
  function c(e) {
    return O(w(e).map(e => e.elementId));
  }
  function l(e) {
    return O([...e.matchAll(j)].map(e => A(e[1])).filter(e => !!e));
  }
  function u(e) {
    return O(e.flatMap(e => l(e == null ? `` : e)));
  }
  function d(e) {
    return c(e).length > 0;
  }
  function f(e) {
    M.lastIndex = 0;
    return M.test(e);
  }
  function p(e) {
    return T(e);
  }
  function m(e, t, n) {
    return h(e, t, p, c, n);
  }
  function h(e, t, n, r, a) {
    let o = new Set(r(e));
    let s = t.filter(e => (a == null ? undefined : a.dedupe) === false || !o.has(e)).map(n);
    if (s.length === 0) {
      return e;
    }
    let c = s.join(` `);
    if (a != null && a.editorId) {
      return i.t.insertAtCursor(a.editorId, e, c);
    } else {
      return `${e}${e && !e.endsWith(` `) ? ` ` : ``}${c}`;
    }
  }
  function g(e, t) {
    return v(_(e, t), t);
  }
  function _(e, t) {
    if (t.length === 0) {
      return e;
    }
    let n = new Set(t);
    return e.replace(j, (e, t) => {
      let r = k(t);
      if (r && n.has(r)) {
        return ``;
      } else {
        return e;
      }
    }).replace(/\s{2,}/g, ` `).trim();
  }
  function v(e, t) {
    if (t.length === 0) {
      return e;
    }
    let n = new Set(t);
    return e.replace(j, (e, t) => {
      let r = A(t);
      if (r && n.has(r)) {
        return ``;
      } else {
        return e;
      }
    }).replace(/\s{2,}/g, ` `).trim();
  }
  function y(e) {
    return new Map(e.map((e, t) => [e, t + 1]));
  }
  function b(e, t) {
    return e.replace(j, (e, n) => {
      let r = A(n);
      if (!r) {
        return e;
      }
      let i = t.get(r);
      if (i) {
        return D(i);
      } else {
        return ``;
      }
    });
  }
  function x(e, t) {
    return e.replace(M, (e, n) => {
      let r = t[Number.parseInt(n, 10) - 1];
      if (r) {
        return E(r);
      } else {
        return e;
      }
    });
  }
  function S(e) {
    return l(e).length > 0 || f(e);
  }
  function C(e) {
    return S(e) || d(e);
  }
  function w(e) {
    return [...e.matchAll(j)].map(e => {
      let t = k(e[1]);
      if (t) {
        return {
          elementId: t
        };
      } else {
        return null;
      }
    }).filter(e => !!e);
  }
  function T(e) {
    return `<<<${e}>>>`;
  }
  function E(e) {
    return `<<<${N}${e}>>>`;
  }
  function D(e) {
    return E(String(e));
  }
  function O(e) {
    return [...new Set(e)];
  }
  function k(e) {
    if (P.some(t => e.startsWith(t)) || e.startsWith(N)) {
      return null;
    } else {
      return e;
    }
  }
  function A(e) {
    if (!e.startsWith(N)) {
      return null;
    }
    let t = e.slice(8);
    if (!t || /^\d+$/.test(t)) {
      return null;
    } else {
      return t;
    }
  }
  function ee(e, t) {
    var n;
    let r = l(t != null && t.length ? t.map(e => e.prompt || ``).join(` `) : e);
    let i = y(r);
    return {
      transformedPrompt: b(e, i),
      transformedMultiShots: (n = t == null ? undefined : t.map(e => ({
        prompt: b(e.prompt || ``, i),
        duration: e.duration || 0
      }))) == null ? null : n,
      elementIds: r
    };
  }
  var j;
  var M;
  var N;
  var P;
  var F;
  function I() {
    return (I = t(() => {
      i.n();
      j = /<<<([^>]+)>>>/g;
      M = /<<<element_(\d+)>>>/g;
      N = `element_`;
      P = [`image_`, `video_`, `audio_`];
      F = a;
    }))();
  }
  n(e, {
    a: () => S,
    c: () => g,
    i: () => F,
    l: () => x,
    n: () => o,
    o: () => C,
    r: () => s,
    s: () => I,
    t: () => m,
    u: () => ee
  });
});
e(`restrictions-YCB_MJTz`, e => {
  function r(e) {
    let {
      multiShotEnabled: t,
      multiShots: n,
      prompt: r
    } = e;
    if (t && n != null && n.length) {
      for (let e = 0; e < n.length; e++) {
        var a;
        let t = ((a = n[e].prompt) == null ? `` : a).trim();
        if (!t.length) {
          return Jn._({
            id: `ECicDq`,
            values: {
              0: e + 1
            }
          });
        }
        if (t.length > 512) {
          return Jn._({
            id: `aW-0aW`,
            values: {
              0: e + 1,
              1: t.length,
              KLING_3_MAX_PROMPT_LENGTH: 512
            }
          });
        }
      }
    } else {
      let e = (r == null ? `` : r).trim();
      if (e.length > 2500) {
        return Jn._({
          id: `14Vz3y`,
          values: {
            0: e.length,
            KLING_3_MAX_NORMAL_PROMPT_LENGTH: i
          }
        });
      }
    }
    return null;
  }
  var i;
  function a() {
    return (a = t(() => {
      Yn();
      i = 2500;
    }))();
  }
  n(e, {
    n: () => a,
    r: () => r,
    t: () => i
  });
});
e(`video-kling-3-FEQqvvsN`, e => {
  var i = r(`prompt-elements-qFwT1ven`);
  var a = r(`api-params-GuJ6PtHG`);
  var o = r(`restrictions-YCB_MJTz`);
  function s(e) {
    return {
      id: crypto.randomUUID(),
      prompt: e.prompt,
      duration: e.duration
    };
  }
  function c(e) {
    if (!Array.isArray(e) || e.length > 6) {
      return [];
    }
    let t = [];
    let n = new Set();
    for (let r of e) {
      if (!r || typeof r != `object` || typeof r.prompt != `string` || typeof r.duration != `number` || !Number.isFinite(r.duration) || r.duration < 1 || r.duration > 15) {
        return [];
      }
      let e = typeof r.id == `string` && r.id && !n.has(r.id) ? r.id : crypto.randomUUID();
      n.add(e);
      t.push({
        id: e,
        prompt: r.prompt,
        duration: r.duration
      });
    }
    return t;
  }
  function l(e = {}) {
    var t;
    var n;
    var r;
    var i;
    var o;
    var s;
    var l;
    var u;
    let d = (t = e.mode) == null ? a.n.STD : t;
    return {
      aspectRatio: (n = e.aspectRatio) == null ? a.t.R_16x9 : n,
      mode: d,
      sound: (r = e.sound) == null ? a.r.ON : r,
      duration: (i = e.duration) == null ? 5 : i,
      multiShotEnabled: (o = e.multiShotEnabled) != null && o,
      multiShotMode: (s = e.multiShotMode) == null ? `auto` : s,
      multiShots: c(e.multiShots),
      elements: (l = e.elements) == null ? [] : l,
      enhancePrompt: (u = e == null ? undefined : e.enhancePrompt) == null || u
    };
  }
  function u(e) {
    try {
      var t;
      var n;
      var r;
      var a;
      if (!e || Array.isArray(e) || typeof e != `object`) {
        return;
      }
      let o = e;
      let s = c(o.multi_prompt);
      let u = o.multi_shots === true && (o.multi_shot_mode === `auto` || s.length > 0);
      let d = (t = o.multi_shot_mode) == null ? s.length > 0 ? `custom` : `auto` : t;
      let p = (n = o.kling_element_ids) == null ? [] : n;
      O.prompt = (0, i.l)((r = o.prompt) == null ? `` : r, p);
      f.setFormState(l({
        aspectRatio: o.aspect_ratio,
        mode: o.mode,
        sound: o.sound,
        duration: o.duration,
        multiShotEnabled: u,
        multiShotMode: d,
        multiShots: s.map(e => ({
          ...e,
          prompt: (0, i.l)(e.prompt, p)
        })),
        elements: (a = o.kling_element_ids) == null ? [] : a
      }));
    } catch (e) {
      console.error(`recreateKling3FormStore:`, e);
    }
  }
  function d(e) {
    O.endImage = e;
  }
  var f;
  var p;
  function m() {
    return (m = t(() => {
      V();
      pe();
      o.n();
      a.i();
      i.s();
      f = I(L({
        formId: `hf:video-kling-3-store:v2`,
        createFormFn: l
      }));
      p = f.store;
    }))();
  }
  n(e, {
    a: () => p,
    i: () => d,
    n: () => m,
    r: () => u,
    t: () => s
  });
});
e(`kling-motion-control-settings-fMMhQ-zL`, e => {
  function r(e) {
    var t;
    var n;
    var r;
    var i;
    var a;
    var o;
    var c;
    var l;
    let u = (t = e.backgroundSource) == null ? e.background_source : t;
    let d = (n = (r = e.isChain) == null ? e.is_chain : r) == null ? !!u : n;
    let f = u === `input_video` ? `video` : `image`;
    if (d === false) {
      f = s.sceneControlMode;
    }
    return {
      mode: (i = e.mode) == null ? s.mode : i,
      sceneControlMode: (a = (o = e.sceneControlMode) == null ? e.scene_control_mode : o) == null ? f : a,
      character_orientation: (c = (l = e.character_orientation) == null ? e.characterOrientation : l) == null ? s.character_orientation : c
    };
  }
  function i(e, t) {
    if (e) {
      return `video`;
    } else {
      return t;
    }
  }
  function a(e) {
    let t = r(e);
    let n = t.sceneControlMode === `image` || t.sceneControlMode === `video`;
    return {
      mode: t.mode,
      isChain: n,
      background_source: t.sceneControlMode === `image` ? `input_image` : `input_video`,
      character_orientation: i(n, t.character_orientation)
    };
  }
  var o;
  var s;
  function c() {
    return (c = t(() => {
      o = 2500;
      s = {
        mode: `std`,
        sceneControlMode: `off`,
        character_orientation: `video`
      };
    }))();
  }
  n(e, {
    a: () => r,
    i: () => i,
    n: () => o,
    o: () => a,
    r: () => c,
    t: () => s
  });
});
e(`edit-kling-2-6-motion-control-store-vR0P1xfE`, e => {
  var i = r(`kling-motion-control-settings-fMMhQ-zL`);
  var a;
  var o;
  var s;
  function c() {
    return (c = t(() => {
      a = function (e) {
        e.STD = `std`;
        e.PRO = `pro`;
        return e;
      }({});
      o = function (e) {
        e.Image = `image`;
        e.Video = `video`;
        return e;
      }({});
      s = {
        fnfJob: `kling2_6_motion_control`
      };
    }))();
  }
  function l(e = {}) {
    var t;
    var n;
    var r;
    var s;
    var c;
    var l;
    var u;
    var d;
    var f;
    return {
      character_orientation: (t = e.character_orientation) == null ? o.Video : t,
      mode: (n = e.mode) == null ? a.STD : n,
      use_unlimited: (r = e.use_unlimited) != null && r,
      use_free_gens: (s = e.use_free_gens) != null && s,
      is_chain: (c = e.is_chain) == null || c,
      background_source: (l = e.background_source) == null ? `input_image` : l,
      sceneControlMode: (u = e.sceneControlMode) == null ? i.t.sceneControlMode : u,
      advancedPrompt: (d = e.advancedPrompt) == null ? `` : d,
      videoDuration: (f = e.videoDuration) == null ? null : f
    };
  }
  function u(e) {
    var t;
    let n = (0, i.a)(e);
    let r = (0, i.o)(n);
    Object.assign(g, {
      ...n,
      is_chain: r.isChain,
      background_source: r.background_source,
      advancedPrompt: (t = e.prompt) == null ? `` : t,
      videoDuration: null
    });
  }
  function d(e, t) {
    return (0, i.i)(e, t);
  }
  function f(e) {
    let t = (0, i.o)({
      ...e
    });
    return {
      prompt: e.advancedPrompt,
      backgroundSource: t.background_source,
      isChain: t.isChain,
      character_orientation: t.character_orientation
    };
  }
  function p(e) {
    let t = f(e);
    return {
      ...t,
      character_orientation: t.character_orientation
    };
  }
  function m(e) {
    let t = f(e);
    return {
      ...t,
      character_orientation: t.character_orientation
    };
  }
  var h;
  var g;
  function _() {
    return (_ = t(() => {
      V();
      c();
      i.r();
      h = I(L({
        formId: `hf:edit-kling-2-6-motion-control-form-upd`,
        createFormFn: l
      }));
      g = h.store;
    }))();
  }
  n(e, {
    a: () => _,
    c: () => a,
    i: () => d,
    l: () => c,
    n: () => p,
    o: () => u,
    r: () => m,
    s: () => o,
    t: () => g,
    u: () => s
  });
});
e(`video-kling-omni-form-store-NLjejNSD`, e => {
  function r(e = {}) {
    var t;
    var n;
    var r;
    var i;
    var a;
    var o;
    var s;
    var c;
    var l;
    return {
      prompt: (t = e.prompt) == null ? `` : t,
      videos: (n = e.videos) == null ? [] : n,
      images: (r = e.images) == null ? [] : r,
      imageFirstFrameId: (i = e.imageFirstFrameId) == null ? `` : i,
      imageLastFrameId: (a = e.imageLastFrameId) == null ? `` : a,
      duration: (o = e.duration) == null ? 5 : o,
      aspectRatio: (s = e.aspectRatio) == null ? `1:1` : s,
      elements: (c = e.elements) == null ? [] : c,
      use_unlimited: false,
      resolution: (l = e.resolution) == null ? `1080p` : l
    };
  }
  function i(e) {
    try {
      var t;
      var n;
      if (!e || Array.isArray(e) || typeof e != `object`) {
        return;
      }
      let i = e;
      c.setFormState(r({
        aspectRatio: i.aspect_ratio,
        duration: i.duration,
        elements: i.kling_element_ids,
        prompt: i.prompt,
        use_unlimited: i.use_unlim,
        images: (t = (n = i.input_images) == null ? undefined : n.map(e => e.id)) == null ? [] : t,
        resolution: i.mode === `pro` ? `1080p` : `720p`
      }));
    } catch (e) {
      console.error(`recreateKlingOmniImageReferenceFormStore:`, e);
    }
  }
  function a(e) {
    try {
      var t;
      var n;
      if (!e || Array.isArray(e) || typeof e != `object`) {
        return;
      }
      let i = e;
      c.setFormState(r({
        aspectRatio: i.aspect_ratio,
        duration: i.duration,
        imageFirstFrameId: (t = i.input_image) == null ? undefined : t.id,
        imageLastFrameId: (n = i.input_image_end) == null ? undefined : n.id,
        prompt: i.prompt,
        use_unlimited: i.use_unlim,
        resolution: i.mode === `pro` ? `1080p` : `720p`
      }));
    } catch (e) {
      console.error(`recreateKlingOmniFlfFormStore:`, e);
    }
  }
  function o(e) {
    l.imageFirstFrameId = e;
  }
  function s(e) {
    l.imageLastFrameId = e;
  }
  var c;
  var l;
  function u() {
    return (u = t(() => {
      V();
      c = I(L({
        formId: `hf:video-kling-omni-store`,
        createFormFn: r
      }));
      l = c.store;
    }))();
  }
  n(e, {
    a: () => s,
    i: () => o,
    n: () => a,
    o: () => l,
    r: () => i,
    t: () => u
  });
});
e(`edit-kling-omni-store-a4z0X8f3`, e => {
  function r(e) {
    if (Array.isArray(e)) {
      return e.filter(e => Ge(e) !== null);
    } else {
      return [];
    }
  }
  function i(e = {}) {
    var t;
    var n;
    var i;
    return {
      duration: (t = e.duration) == null ? 5 : t,
      aspectRatio: (n = e.aspectRatio) == null ? `1:1` : n,
      elements: r(e.elements),
      use_unlimited: false,
      resolution: (i = e.resolution) == null ? `720p` : i
    };
  }
  function a(e) {
    var t;
    var n;
    Object.assign(s, {
      duration: (t = e.duration) == null ? 5 : t,
      aspectRatio: (n = e.aspect_ratio) == null ? `1:1` : n,
      resolution: e.mode === `pro` ? `1080p` : `720p`,
      elements: r(e.kling_element_ids)
    });
  }
  var o;
  var s;
  function c() {
    return (c = t(() => {
      V();
      ke();
      o = I(L({
        formId: `hf:edit-kling-omni-form`,
        createFormFn: i
      }));
      s = o.store;
    }))();
  }
  n(e, {
    i: () => r,
    n: () => c,
    r: () => a,
    t: () => s
  });
});
e(`gen-panel-auto-settings-store-0vbk2F7S`, e => {
  var r;
  function i() {
    return (i = t(() => {
      Y();
      r = qt({
        autoSettings: true
      });
    }))();
  }
  n(e, {
    n: () => i,
    t: () => r
  });
});
e(`api-params-by2BK7ui`, e => {
  var r;
  function i() {
    return (i = t(() => {
      r = {
        fnfJob: `happy_horse_video`
      };
    }))();
  }
  function a(e, t) {
    if (!e || !t || !Number.isFinite(e) || !Number.isFinite(t)) {
      return null;
    }
    if (e < 300 || t < 300) {
      return Jn._({
        id: `ic7WxQ`
      });
    }
    let n = e / t;
    if (n < 0.4 || n > 2.5) {
      return Jn._({
        id: `t68EVD`
      });
    } else {
      return null;
    }
  }
  var o;
  var s;
  function c() {
    return (c = t(() => {
      Yn();
      o = 3072;
      s = 2500;
    }))();
  }
  var l;
  var u;
  var d;
  function f() {
    return (f = t(() => {
      l = function (e) {
        e.R_16x9 = `16:9`;
        e.R_9x16 = `9:16`;
        e.R_1x1 = `1:1`;
        return e;
      }({});
      u = function (e) {
        e.R_720P = `720p`;
        e.R_1080P = `1080p`;
        return e;
      }({});
      d = {
        fnfJob: `kling3_0_turbo`
      };
    }))();
  }
  n(e, {
    a: () => s,
    c: () => c,
    i: () => d,
    l: () => r,
    n: () => u,
    o: () => o,
    r: () => f,
    s: () => a,
    t: () => l,
    u: () => i
  });
});
e(`video-minimax-h3-highspeed-YWkUpZej`, e => {
  var i = r(`api-params---7d-DYc`);
  var a = r(`api-params-by2BK7ui`);
  function o(e) {
    return e === `auto` || typeof e == `string` && Object.hasOwn(u[`768p`], e);
  }
  function s(e) {
    return typeof e == `string` && Object.hasOwn(u, e);
  }
  function c(e) {
    if (e == null || !e.width || !e.height) {
      return `16:9`;
    }
    let t = e.width / e.height;
    return Object.entries(d).reduce((e, [n, r]) => Math.abs(t - r) < Math.abs(t - d[e]) ? n : e, `16:9`);
  }
  function l({
    aspectRatio: e,
    resolution: t,
    sourceSize: n
  }) {
    let r = s(t) ? t : `768p`;
    let i = e === `auto` ? c(n) : e;
    return u[r][i];
  }
  var u;
  var d;
  function f() {
    return (f = t(() => {
      u = {
        "480p": {
          "21:9": {
            width: 1120,
            height: 480
          },
          "16:9": {
            width: 854,
            height: 480
          },
          "4:3": {
            width: 640,
            height: 480
          },
          "1:1": {
            width: 480,
            height: 480
          },
          "3:4": {
            width: 480,
            height: 640
          },
          "9:16": {
            width: 480,
            height: 854
          }
        },
        "768p": {
          "21:9": {
            width: 1792,
            height: 768
          },
          "16:9": {
            width: 1366,
            height: 768
          },
          "4:3": {
            width: 1024,
            height: 768
          },
          "1:1": {
            width: 768,
            height: 768
          },
          "3:4": {
            width: 768,
            height: 1024
          },
          "9:16": {
            width: 768,
            height: 1366
          }
        }
      };
      d = {
        "21:9": 21 / 9,
        "16:9": 16 / 9,
        "4:3": 4 / 3,
        "1:1": 1,
        "3:4": 3 / 4,
        "9:16": 9 / 16
      };
    }))();
  }
  function p(e = {}) {
    var t;
    var n;
    var r;
    return {
      aspectRatio: (t = e.aspectRatio) == null ? `16:9` : t,
      duration: (n = e.duration) == null ? 5 : n,
      resolution: (r = e.resolution) == null ? i.t.R_720 : r
    };
  }
  function m(e) {
    try {
      if (!e || Array.isArray(e) || typeof e != `object`) {
        return;
      }
      let t = e;
      h.setFormState(p({
        aspectRatio: t.aspect_ratio === `auto` ? undefined : t.aspect_ratio,
        duration: t.duration,
        resolution: t.resolution
      }));
    } catch (e) {
      console.error(`recreateGrokVideoV15LiteFormStore:`, e);
    }
  }
  var h;
  var g;
  function _() {
    return (_ = t(() => {
      V();
      i.r();
      h = I(L({
        formId: `hf:video-grok-video-v15-lite-store:v1`,
        createFormFn: p
      }));
      g = h.store;
    }))();
  }
  function v(e) {
    if (typeof e != `number` || !Number.isFinite(e)) {
      return 1;
    } else {
      return Math.min(4, Math.max(1, Math.round(e)));
    }
  }
  function b(e = {}) {
    var t;
    var n;
    var r;
    var i;
    return {
      duration: (t = e.duration) == null ? 5 : t,
      resolution: (n = e.resolution) == null ? `720p` : n,
      aspectRatio: (r = e.aspectRatio) == null ? `16:9` : r,
      batchSize: v((i = e.batchSize) == null ? 1 : i)
    };
  }
  function x(e) {
    try {
      var t;
      if (!e || Array.isArray(e) || typeof e != `object`) {
        return;
      }
      let n = e;
      S.setFormState(b({
        duration: n.duration,
        resolution: n.resolution,
        aspectRatio: n.aspect_ratio,
        batchSize: v((t = n.batch_size) == null ? 1 : t)
      }));
    } catch (e) {
      console.error(`recreateHappyHorseFormStore:`, e);
    }
  }
  var S;
  var C;
  function w() {
    return (w = t(() => {
      V();
      a.u();
      S = I(L({
        formId: `hf:video-happy-horse-store:v1`,
        createFormFn: b
      }));
      C = S.store;
    }))();
  }
  function T(e, t, n, r) {
    if (typeof e != `number` || !Number.isFinite(e)) {
      return r;
    } else {
      return Math.min(n, Math.max(t, Math.round(e)));
    }
  }
  function E(e, t, n) {
    let {
      min: r,
      max: i
    } = Zt;
    let a = e => Math.min(i, Math.max(r, Math.round(e)));
    let o = Math.floor(Number(e));
    let s = e != null && e !== `` && Number.isFinite(o) && o >= r;
    let c = typeof n == `number` && Number.isFinite(n) ? Math.floor(n) : null;
    if (s && o > 1) {
      return a(o);
    }
    if (c != null && c > 1) {
      return a(c);
    }
    if (s) {
      return a(o);
    }
    let l = Math.floor(Number(t));
    if (Number.isFinite(l)) {
      return a(l);
    } else {
      return r;
    }
  }
  function D(e) {
    return un.includes(e);
  }
  function k(e) {
    return vn.includes(e);
  }
  function A(e = {}) {
    return {
      duration: T(e.duration, tn.min, tn.max, tn.default),
      resolution: D(e.resolution) ? e.resolution : `1080p`,
      aspectRatio: k(e.aspectRatio) ? e.aspectRatio : `16:9`,
      bitrateMode: e.bitrateMode === `standard` ? `standard` : `high`,
      batchSize: T(e.batchSize, Zt.min, Zt.max, Zt.default),
      medias: H(e.medias),
      removeSfx: e.removeSfx === true,
      removeMusic: e.removeMusic === true
    };
  }
  function ee(e, t) {
    var n;
    if (!e || Array.isArray(e) || typeof e != `object`) {
      return;
    }
    let r = Array.isArray(e.medias) ? y(e.medias).filter(e => j.has(e.role)) : [];
    M.setFormState(A({
      duration: e.duration,
      resolution: e.resolution,
      aspectRatio: e.aspect_ratio,
      bitrateMode: e.bitrate_mode,
      batchSize: E((n = e.batch_size) == null ? e.batchSize : n, N.batchSize, t),
      medias: r,
      removeSfx: e.remove_sfx === true,
      removeMusic: e.remove_music === true
    }));
    he(() => N.medias, {
      resolveById: te,
      allowUrlProbe: false
    });
  }
  var j;
  var M;
  var N;
  function P() {
    return (P = t(() => {
      V();
      xe();
      ce();
      z();
      W();
      Pn();
      j = new Set([`image`, `start_image`, `end_image`, `video`, `audio`]);
      M = I(L({
        formId: `hf:video-higgsfield-wonder-store:v3`,
        persistHydratedForm: true,
        createFormFn: A
      }));
      N = M.store;
    }))();
  }
  function F(e = {}) {
    var t;
    var n;
    var r;
    return {
      aspectRatio: (t = e.aspectRatio) == null ? a.t.R_16x9 : t,
      resolution: (n = e.resolution) == null ? a.n.R_720P : n,
      duration: (r = e.duration) == null ? 5 : r
    };
  }
  function ne(e) {
    try {
      var t;
      if (!e || Array.isArray(e) || typeof e != `object`) {
        return;
      }
      let n = e;
      O.prompt = (t = n.prompt) == null ? `` : t;
      re.setFormState(F({
        aspectRatio: n.aspect_ratio,
        resolution: n.resolution,
        duration: n.duration
      }));
    } catch (e) {
      console.error(`recreateKling3TurboFormStore:`, e);
    }
  }
  var re;
  var ie;
  function ae() {
    return (ae = t(() => {
      V();
      pe();
      a.c();
      a.r();
      re = I(L({
        formId: `hf:video-kling-3-turbo-store:v1`,
        createFormFn: F
      }));
      ie = re.store;
    }))();
  }
  function oe(e, t, n) {
    return Number.isInteger(e) && e >= t && e <= n;
  }
  function se(e) {
    return Yt.includes(e);
  }
  function R(e = {}) {
    let {
      duration: t,
      aspectRatio: n,
      generateAudio: r,
      batchSize: i
    } = e;
    return {
      mode: e.mode === `keyframes` ? `keyframes` : `references`,
      duration: oe(t, yn.min, yn.max) ? t : 5,
      aspectRatio: se(n) ? n : en,
      resolution: wn,
      generateAudio: typeof r != `boolean` || r,
      batchSize: oe(i, Rn.min, Rn.max) ? i : Rn.min,
      references: H(e.references),
      firstFrameId: de(e.firstFrameId),
      lastFrameId: de(e.lastFrameId)
    };
  }
  function le(e) {
    if (Array.isArray(e)) {
      return e.filter(e => !!e && typeof e == `object` && !!e.data && typeof e.data == `object`);
    } else {
      return [];
    }
  }
  function ue(e) {
    if (!e || typeof e != `object`) {
      return;
    }
    let t = le(e.medias);
    let n = e => {
      var n;
      return de((n = t.find(t => t.role === e)) == null ? undefined : n.data.id);
    };
    let r = n(`start_image`);
    let i = n(`end_image`);
    fe.setFormState(R({
      mode: r || i ? `keyframes` : `references`,
      duration: e.duration,
      aspectRatio: e.aspect_ratio,
      generateAudio: e.generate_audio,
      batchSize: e.batch_size,
      references: t.filter(me),
      firstFrameId: r,
      lastFrameId: i
    }));
  }
  var de;
  var fe;
  var B;
  var me;
  function ge() {
    return (ge = t(() => {
      V();
      W();
      An();
      de = e => typeof e == `string` ? e : null;
      fe = I(L({
        formId: `hf:video-magi-2-store:v1`,
        createFormFn: R
      }));
      B = fe.store;
      me = e => e.role === `image` || e.role === `video` || e.role === `audio`;
    }))();
  }
  function _e(e) {
    return Number.isInteger(e) && e >= ln.min && e <= ln.max;
  }
  function ve(e) {
    return on.includes(e);
  }
  function ye(e = {}) {
    let {
      duration: t,
      aspectRatio: n
    } = e;
    return {
      mode: e.mode === `keyframes` ? `keyframes` : `references`,
      duration: _e(t) ? t : 5,
      aspectRatio: ve(n) ? n : jn,
      resolution: rn,
      references: H(e.references),
      firstFrameId: U(e.firstFrameId),
      lastFrameId: U(e.lastFrameId),
      removeSfx: e.removeSfx === true,
      removeMusic: e.removeMusic === true
    };
  }
  function be(e) {
    if (Array.isArray(e)) {
      return e.filter(e => !!e && typeof e == `object` && !!e.data && typeof e.data == `object`);
    } else {
      return [];
    }
  }
  function Se(e) {
    if (!e || typeof e != `object`) {
      return;
    }
    let t = be(e.medias);
    let n = e => {
      var n;
      return U((n = t.find(t => t.role === e)) == null ? undefined : n.data.id);
    };
    let r = n(`start_image`);
    let i = n(`end_image`);
    Ce.setFormState(ye({
      mode: r || i ? `keyframes` : `references`,
      duration: e.duration,
      aspectRatio: e.aspect_ratio,
      references: t.filter(Te),
      firstFrameId: r,
      lastFrameId: i,
      removeSfx: e.remove_sfx === true,
      removeMusic: e.remove_music === true
    }));
  }
  var U;
  var Ce;
  var we;
  var Te;
  function Ee() {
    return (Ee = t(() => {
      V();
      W();
      Qt();
      U = e => typeof e == `string` ? e : null;
      Ce = I(L({
        formId: `hf:video-higgsfield-wonder-lite-store:v1`,
        createFormFn: ye
      }));
      we = Ce.store;
      Te = e => e.role === `image` || e.role === `video` || e.role === `audio`;
    }))();
  }
  function De(e) {
    if (typeof e != `number` || !Number.isFinite(e)) {
      return 5;
    } else {
      return Math.min(15, Math.max(4, Math.round(e)));
    }
  }
  function Oe(e) {
    if (typeof e != `number` || !Number.isFinite(e)) {
      return 1;
    } else {
      return Math.min(4, Math.max(1, Math.round(e)));
    }
  }
  function ke(e) {
    if (!Array.isArray(e)) {
      return [];
    }
    let t = {
      image: 0,
      video: 0,
      audio: 0
    };
    return H(e.filter(e => {
      var t;
      return !!e && typeof e == `object` && Me.has(e.role) && typeof ((t = e.data) == null ? undefined : t.id) == `string`;
    })).filter(e => ++t[e.role] <= at[e.role]);
  }
  function Ae(e = {}) {
    var t;
    var n;
    var r;
    var i;
    return {
      duration: De((t = e.duration) == null ? 5 : t),
      resolution: s(e.resolution) ? e.resolution : Qe,
      aspectRatio: o(e.aspectRatio) ? e.aspectRatio : Et,
      batchSize: Oe((n = e.batchSize) == null ? 1 : n),
      mode: e.mode === `references` ? `references` : `keyframes`,
      startFrameId: (r = e.startFrameId) == null ? null : r,
      endFrameId: (i = e.endFrameId) == null ? null : i,
      referenceMedias: ke(e.referenceMedias)
    };
  }
  function je(e) {
    try {
      if (!e || Array.isArray(e) || typeof e != `object`) {
        return;
      }
      let t = Array.isArray(e.medias) ? e.medias : [];
      let n = e => {
        var n;
        let r = (n = t.find(t => (t == null ? undefined : t.role) === e)) == null || (n = n.data) == null ? undefined : n.id;
        if (typeof r == `string`) {
          return r;
        } else {
          return null;
        }
      };
      let r = ke(t.filter(e => Me.has(e == null ? undefined : e.role)));
      Ne.setFormState(Ae({
        duration: e.duration,
        resolution: e.resolution,
        aspectRatio: e.aspect_ratio,
        batchSize: e.batch_size,
        mode: r.length > 0 ? `references` : `keyframes`,
        startFrameId: n(`start_image`),
        endFrameId: n(`end_image`),
        referenceMedias: r
      }));
    } catch (e) {
      console.error(`recreateMinimaxH3HighspeedFormStore:`, e);
    }
  }
  var Me;
  var Ne;
  var Pe;
  function Fe() {
    return (Fe = t(() => {
      V();
      W();
      st();
      f();
      Me = new Set([`image`, `video`, `audio`]);
      Ne = I(L({
        formId: `hf:video-minimax-h3-highspeed-store:v2`,
        persistHydratedForm: true,
        createFormFn: Ae
      }));
      Pe = Ne.store;
    }))();
  }
  n(e, {
    C: () => m,
    S: () => _,
    _: () => ee,
    a: () => f,
    b: () => x,
    c: () => Se,
    d: () => ue,
    f: () => B,
    g: () => P,
    h: () => ie,
    i: () => l,
    l: () => we,
    m: () => ne,
    n: () => je,
    o: () => s,
    p: () => ae,
    r: () => Pe,
    s: () => Ee,
    t: () => Fe,
    u: () => ge,
    v: () => N,
    w: () => g,
    x: () => C,
    y: () => w
  });
});
e(`seedance-form-store-2yaC3Fdb`, e => {
  var r;
  function i() {
    return (i = t(() => {
      r = [`first_shoot`, `second_shoot`, `third_shoot`];
    }))();
  }
  function a(e = {}) {
    var t;
    var n;
    var r;
    var i;
    var a;
    var o;
    var s;
    return {
      duration: (t = e.duration) == null ? 5 : t,
      aspect_ratio: (n = e.aspect_ratio) == null ? `16:9` : n,
      cfg_scale: (r = e.cfg_scale) == null ? 0.5 : r,
      sound: (i = e.sound) == null || i,
      negative_prompt: (a = e.negative_prompt) == null ? `` : a,
      use_unlim: (o = e.use_unlim) == null || o,
      motion_id: (s = e.motion_id) == null ? null : s
    };
  }
  function o() {
    var e;
    var t;
    var n;
    var r;
    var i;
    var a;
    var o;
    let s = q(f);
    return {
      duration: (e = s.duration) == null ? 5 : e,
      aspect_ratio: (t = s.aspect_ratio) == null ? `16:9` : t,
      cfg_scale: (n = s.cfg_scale) == null ? 0.5 : n,
      sound: (r = s.sound) == null || r,
      negative_prompt: (i = s.negative_prompt) == null ? `` : i,
      use_unlim: (a = s.use_unlim) == null || a,
      motion_id: (o = s.motion_id) == null ? null : o
    };
  }
  function s(e) {
    try {
      if (!e || typeof e != `object` || Array.isArray(e)) {
        return;
      }
      let t = e;
      d.setFormState(a(t));
    } catch (e) {
      console.error(`cannot recreate kling 2.6 form`, e);
    }
  }
  function c(e) {
    f.duration = e;
  }
  function l(e) {
    f.aspect_ratio = e;
  }
  function u(e) {
    f.sound = e;
  }
  var d;
  var f;
  function p() {
    return (p = t(() => {
      V();
      Y();
      d = I(L({
        formId: `hf:create:video:kling2_6`,
        createFormFn: a
      }));
      f = d.store;
    }))();
  }
  function m(e = {}) {
    return {
      quality: e.quality || `720`,
      duration: e.duration || 5,
      cameraFixed: e.cameraFixed || false,
      seed: e.seed || Ve(),
      seedConfig: e.seedConfig || `auto`,
      presetId: e.presetId || `86530ac6-10ed-42fe-b460-4c093bc2e69e`,
      multiShotEnabled: e.multiShotEnabled || false,
      multiShotsCount: e.multiShotsCount || 2,
      first_shoot: e.first_shoot || ``,
      second_shoot: e.second_shoot || ``,
      third_shoot: e.third_shoot || null
    };
  }
  function h() {
    let e = q(b);
    return {
      quality: e.quality,
      duration: e.duration,
      cameraFixed: e.cameraFixed,
      seed: e.seed,
      seedConfig: e.seedConfig,
      presetId: e.presetId,
      multiShotEnabled: e.multiShotEnabled,
      first_shoot: e.first_shoot || ``,
      second_shoot: e.second_shoot || ``,
      third_shoot: e.third_shoot || null,
      multiShotsCount: e.multiShotsCount || 2
    };
  }
  function g(e = ``) {
    let t = q(b);
    if (!t.multiShotEnabled || t.presetId !== `86530ac6-10ed-42fe-b460-4c093bc2e69e`) {
      return [e];
    }
    let n = Math.max(1, Math.min(3, t.multiShotsCount));
    let r = [];
    let i = e => {
      let t = (e == null ? `` : e).trim();
      if (t) {
        r.push(t);
      }
    };
    if (n >= 1) {
      i(t.first_shoot);
    }
    if (n >= 2) {
      i(t.second_shoot);
    }
    if (n >= 3) {
      i(t.third_shoot);
    }
    if (r.length) {
      return r;
    } else {
      return [e];
    }
  }
  function _(e, t) {
    var n;
    if (!Array.isArray(e) || e.length === 0) {
      return;
    }
    let i = Math.max(0, Math.min(r.length - 1, t | 0));
    let a = ((n = e[i]) == null ? `` : n).trim();
    if (!a) {
      return;
    }
    b.presetId = fe;
    b.multiShotEnabled = true;
    let o = Math.min(r.length, i + 1, Math.max(1, e.length));
    if (b.multiShotsCount < o) {
      b.multiShotsCount = o;
    }
    let s = r[i];
    b[s] = a;
  }
  function v(e) {
    try {
      if (!e || typeof e != `object` || Array.isArray(e)) {
        return;
      }
      let t = e;
      if (t.prompts && Array.isArray(t.prompts) && t.prompts.length > 0) {
        t.first_shoot = t.prompts[0] || ``;
        t.second_shoot = t.prompts[1] || ``;
        t.third_shoot = t.prompts[2] || null;
        t.multiShotEnabled = t.prompts.length > 1;
        t.multiShotsCount = Math.max(1, Math.min(3, t.prompts.length));
      }
      let n = m(t);
      y.setFormState(n);
    } catch (e) {
      console.error(`cannot recreate seedance`, e);
    }
  }
  var y;
  var b;
  function x() {
    return (x = t(() => {
      V();
      U();
      i();
      Y();
      y = I(L({
        formId: `hf:create:video:seedance`,
        createFormFn: m
      }));
      b = y.store;
    }))();
  }
  n(e, {
    a: () => b,
    c: () => r,
    d: () => f,
    f: () => s,
    h: () => u,
    i: () => v,
    l: () => o,
    m: () => c,
    n: () => h,
    o: () => _,
    p: () => l,
    r: () => x,
    s: () => i,
    t: () => g,
    u: () => p
  });
});
e(`video-veo-form-store-1v5DivUm`, e => {
  function r(e = {}) {
    var t;
    var n;
    var r;
    let i = e == null ? {} : e;
    return {
      quality: (t = i == null ? undefined : i.quality) == null ? `basic` : t,
      aspect_ratio: (n = i == null ? undefined : i.aspect_ratio) == null ? `16:9` : n,
      presetId: (r = i == null ? undefined : i.presetId) == null ? E : r
    };
  }
  function i(e) {
    var t;
    o.setFormState(r({
      ...e,
      presetId: (t = e.motion_id) == null ? e.presetId : t
    }));
  }
  function a() {
    let e = q(s);
    return {
      quality: e.quality || `medium`,
      aspect_ratio: e.aspect_ratio || `16:9`,
      preset_id: e.presetId || `60c2cd95-815f-460e-be79-03ec857056c6`
    };
  }
  var o;
  var s;
  function c() {
    return (c = t(() => {
      V();
      g();
      Y();
      o = I(L({
        formId: `hf:create:video:veo3`,
        createFormFn: r
      }));
      s = o.store;
    }))();
  }
  n(e, {
    i: () => s,
    n: () => c,
    r: () => i,
    t: () => a
  });
});
e(`wan2-5-video-form-store-Y7d05_Pm`, e => {
  function r(e = {}) {
    var t;
    var n;
    return {
      duration: e.duration || 5,
      resolution: e.resolution || `720p`,
      audioMedia: e.audioMedia || null,
      presetId: P.general,
      isAlibaba: (t = e.isAlibaba) != null && t,
      aspectRatio: (n = e.aspectRatio) == null ? `16:9` : n
    };
  }
  function i() {
    return q(s);
  }
  function a(e) {
    try {
      if (!e || typeof e != `object` || Array.isArray(e)) {
        return;
      }
      let t = e;
      o.setFormState(r(t));
    } catch (e) {
      console.error(`cannot recreate wan 2.5 video`, e);
    }
  }
  var o;
  var s;
  function c() {
    return (c = t(() => {
      V();
      M();
      Y();
      o = I(L({
        formId: `hf:create:video:wan2_5_video_upd`,
        createFormFn: r
      }));
      s = o.store;
    }))();
  }
  n(e, {
    i: () => s,
    n: () => c,
    r: () => a,
    t: () => i
  });
});
e(`api-enum-model-Edkm_PjY`, e => {
  var r;
  var i;
  var a;
  function o() {
    return (o = t(() => {
      r = function (e) {
        e.Q_720 = `720p`;
        e.Q_1080 = `1080p`;
        return e;
      }({});
      i = function (e) {
        e[e.Seconds_5 = 5] = `Seconds_5`;
        e[e.Seconds_10 = 10] = `Seconds_10`;
        e[e.Seconds_15 = 15] = `Seconds_15`;
        return e;
      }({});
      a = {
        duration: 5,
        quality: `720p`
      };
    }))();
  }
  n(e, {
    i: () => o,
    n: () => r,
    r: () => a,
    t: () => i
  });
});
e(`wan26-form-store-RRkLnSmT`, e => {
  var i = r(`api-enum-model-Edkm_PjY`);
  function a(e = {}) {
    return {
      duration: (e == null ? undefined : e.duration) === i.t.Seconds_5 || (e == null ? undefined : e.duration) === i.t.Seconds_10 || (e == null ? undefined : e.duration) === i.t.Seconds_15 ? e.duration : i.r.duration,
      quality: (e == null ? undefined : e.quality) === i.n.Q_720 || (e == null ? undefined : e.quality) === i.n.Q_1080 ? e.quality : i.r.quality,
      hasAudio: (e == null ? undefined : e.hasAudio) === true,
      useMultiShots: (e == null ? undefined : e.useMultiShots) === true
    };
  }
  function o(e) {
    if (e && typeof e == `object` && !Array.isArray(e)) {
      c.setFormState(a(e));
    }
  }
  var s;
  var c;
  var l;
  function u() {
    return (u = t(() => {
      V();
      i.i();
      Y();
      s = qt({
        imageMedia: null,
        videoMedia: [],
        audioMedia: null
      });
      c = I(L({
        formId: `hf:create:video:wan26`,
        createFormFn: a,
        persistHydratedForm: true
      }));
      l = c.store;
    }))();
  }
  n(e, {
    i: () => l,
    n: () => o,
    r: () => s,
    t: () => u
  });
});
e(`seedance-store-scope-hqZyAXLE`, e => {
  function r(e = {}) {
    let t = c(e);
    return {
      ...t,
      resolution: Ct.R_4K,
      duration: i(t.duration),
      batchSize: 1,
      isBatchSizeLocked: true
    };
  }
  function i(e) {
    let t = Math.floor(Number(e));
    if (Number.isFinite(t)) {
      return Math.min(10, Math.max(4, t));
    } else {
      return 10;
    }
  }
  function a(e) {
    return e === l;
  }
  var o;
  var l;
  function u() {
    return (u = t(() => {
      V();
      s();
      Ot();
      Y();
      o = I(L({
        formId: `hf:video-seedance-4k-store:v1`,
        persistHydratedForm: true,
        createFormFn: r
      }));
      l = o.store;
      Kt(l, () => {
        if (l.resolution !== Ct.R_4K) {
          l.resolution = Ct.R_4K;
        }
        let e = i(l.duration);
        if (l.duration !== e) {
          l.duration = e;
        }
        if (l.batchSize !== 1) {
          l.batchSize = 1;
        }
        l.isBatchSizeLocked ||= true;
      });
    }))();
  }
  var d;
  var f;
  function p() {
    return (p = t(() => {
      V();
      s();
      d = I(L({
        formId: `hf:video-seedance-marketing-studio-store:v1`,
        persistHydratedForm: true,
        createFormFn: c
      }));
      f = d.store;
    }))();
  }
  function m() {
    return y || (typeof window < `u` && (Le(window.location.pathname) || Fe(Ue(new URLSearchParams(window.location.search)))) ? l : typeof window < `u` && We(window.location.pathname) ? f : ue);
  }
  function h() {
    var e;
    if ((e = (0, _.use)(_Component)) == null) {
      return ue;
    } else {
      return e;
    }
  }
  function g({
    store: e,
    children: t
  }) {
    (0, _.useEffect)(() => {
      y = e;
      return () => {
        if (y === e) {
          y = null;
        }
      };
    }, [e]);
    return <_Component value={e}>{t}</_Component>;
  }
  var _;
  var v;
  var y;
  var _Component;
  function x() {
    return (x = t(() => {
      s();
      u();
      p();
      ze();
      Ie();
      Re();
      _ = jt();
      v = Mt();
      y = null;
      _Component = (0, _.createContext)(null);
    }))();
  }
  n(e, {
    a: () => p,
    c: () => a,
    i: () => h,
    l: () => l,
    n: () => m,
    o: () => f,
    r: () => x,
    s: () => u,
    t: () => g
  });
});
e(`tsukuyomi-media-draft-hRHql3en`, e => {
  var i = r(`higgsfield-multiplier-ui-config-duWzc54m`);
  var a = r(`higgsfield-multiplier-media-store-bD4rSNcB`);
  var o = r(`api-model-RwXWQRDr`);
  function s(e) {
    if (typeof e == `string` && e !== ``) {
      return e;
    } else {
      return null;
    }
  }
  function c(e) {
    if (Array.isArray(e)) {
      return e.flatMap(e => {
        var t;
        if ((t = s(e)) == null) {
          return [];
        } else {
          return t;
        }
      }).slice(0, 2);
    } else {
      return [];
    }
  }
  function l(e) {
    if (!e || typeof e != `object`) {
      return null;
    }
    let {
      media: t,
      duration: n,
      name: r
    } = e;
    if (!t || !s(t.id) || !_.includes(t.type) || !an(t.url) || typeof n != `number` || !Number.isFinite(n) || n <= 0) {
      return null;
    } else {
      return {
        media: {
          id: t.id,
          url: t.url,
          type: t.type
        },
        duration: n,
        name: typeof r == `string` && r !== `` ? r : null
      };
    }
  }
  function u(e) {
    if (Array.isArray(e)) {
      return e.flatMap(e => {
        var t;
        if ((t = l(e)) == null) {
          return [];
        } else {
          return t;
        }
      }).slice(0, 6);
    } else {
      return [];
    }
  }
  function f(e, t) {
    if (e.some(e => e.media.id === t.media.id)) {
      return `duplicate`;
    }
    if (e.length >= 6) {
      return `full`;
    }
    let n = $e(e);
    if (n == null || ye(t.duration, n)) {
      return `too-long`;
    } else {
      return null;
    }
  }
  function p(e = {}) {
    return {
      characterIds: c(e.characterIds),
      locationId: s(e.locationId),
      audios: u(e.audios),
      prompt: typeof e.prompt == `string` ? e.prompt.slice(0, rt) : ``,
      resolution: pt(e.resolution) ? e.resolution : Xe,
      aspectRatio: tt(e.aspectRatio) ? e.aspectRatio : Je,
      bitrateMode: qe(e.bitrateMode) ? e.bitrateMode : it
    };
  }
  function m(e) {
    let t = [];
    let n = [];
    for (let r of e) {
      let e = y.safeParse(r);
      if (!e.success) {
        continue;
      }
      let {
        role: i,
        data: a
      } = e.data;
      if (i === `image`) {
        t.push(ee(a.type) ? B({
          ...a,
          type: a.type
        }) : null);
      }
      if (i === `audio`) {
        n.push(a);
      }
    }
    return {
      photos: t,
      clips: n
    };
  }
  function h(e, t) {
    return u(e.map(n => {
      var r;
      return {
        media: n,
        duration: (r = n.duration) == null ? e.length === 1 ? t : null : r,
        name: null
      };
    }));
  }
  function g(e) {
    var t;
    let n = b.safeParse(e);
    if (!n.success) {
      return;
    }
    let {
      photos: r,
      clips: i
    } = m(n.data.medias);
    let {
      characters: a,
      location: o
    } = St(r, n.data);
    for (let e of [...a, o]) {
      if (e) {
        d.setInputImage(e);
      }
    }
    let s = h(i, n.data.duration);
    let {
      prompt: c,
      resolution: l,
      aspect_ratio: u,
      bitrate_mode: f
    } = n.data;
    x.setFormState(p({
      characterIds: a.flatMap(e => {
        var t;
        if ((t = e == null ? undefined : e.id) == null) {
          return [];
        } else {
          return t;
        }
      }),
      locationId: (t = o == null ? undefined : o.id) == null ? null : t,
      audios: s,
      prompt: c == null ? `` : c,
      resolution: pt(l) ? l : undefined,
      aspectRatio: tt(u) ? u : undefined,
      bitrateMode: qe(f) ? f : undefined
    }));
  }
  var _;
  var y;
  var b;
  var x;
  var S;
  var C;
  function w() {
    return (w = t(() => {
      V();
      se();
      v();
      De();
      W();
      ot();
      Mn();
      Wt();
      _ = [`audio_input`, `text2speech_job`, `audio_job`];
      y = X({
        role: J([`image`, `audio`]),
        data: X({
          id: Rt(),
          type: Z(),
          url: Z(),
          width: Q().optional(),
          height: Q().optional(),
          duration: Q().optional()
        })
      });
      b = X({
        prompt: Z().nullish(),
        resolution: Z().nullish(),
        aspect_ratio: Z().nullish(),
        bitrate_mode: Z().nullish(),
        characters: Q().nullish(),
        has_location: Nt().nullish(),
        duration: Q().nullish(),
        medias: It(Gt()).default([])
      });
      x = I(L({
        formId: `hf:intone-form:v1`,
        createFormFn: p
      }));
      S = x.store;
      C = {
        setCharacterIds(e) {
          S.characterIds = e.slice(0, 2);
        },
        addCharacterId(e) {
          let t = S.characterIds;
          if (!t.includes(e)) {
            S.characterIds = [...t.slice(0, 1), e];
          }
        },
        setLocationId(e) {
          S.locationId = e;
        },
        addAudio(e) {
          let t = f(S.audios, e);
          if (!t) {
            S.audios = [...S.audios, e];
          }
          return t;
        },
        removeAudioById(e) {
          S.audios = S.audios.filter(t => t.media.id !== e);
        },
        reorderAudios(e) {
          let t = new Map(S.audios.map(e => [e.media.id, e]));
          S.audios = e.flatMap(e => {
            var n;
            if ((n = t.get(e)) == null) {
              return [];
            } else {
              return n;
            }
          });
        },
        setPrompt(e) {
          S.prompt = e.slice(0, rt);
        },
        setResolution(e) {
          S.resolution = e;
        },
        setAspectRatio(e) {
          S.aspectRatio = e;
        },
        setBitrateMode(e) {
          S.bitrateMode = e;
        }
      };
    }))();
  }
  function T(e = {}) {
    return (0, a.r)(e, {
      referenceLimit: 40
    });
  }
  var E;
  var D;
  var O;
  var k;
  var A;
  function j() {
    return (j = t(() => {
      V();
      o.r();
      a.c();
      E = `hf:evolution-form:media:v1`;
      D = I(L({
        formId: E,
        createFormFn: T,
        storageType: `session`,
        scoped: true,
        persistHydratedForm: true
      }));
      O = D.store;
      k = (0, a.n)(O, {
        referenceLimit: 40
      });
      A = {
        store: O,
        actions: k,
        sourceCap: {
          maxDuration: 30,
          durationTolerance: 0
        },
        updateIpCheck: k.updateMediaIpCheck
      };
    }))();
  }
  var M;
  var N;
  var P;
  function F() {
    return (F = t(() => {
      V();
      a.c();
      i.i();
      M = I(L({
        formId: `hf:tsukuyomi:media:v1`,
        createFormFn: a.r,
        persistHydratedForm: true,
        storageType: `session`
      })).store;
      N = (0, a.n)(M, {
        referenceLimit: 4
      });
      P = {
        store: M,
        actions: N,
        sourceCap: {
          minDuration: 1,
          maxDuration: 30,
          durationTolerance: i.n
        },
        updateIpCheck: N.updateMediaIpCheck
      };
    }))();
  }
  n(e, {
    a: () => T,
    c: () => O,
    d: () => w,
    f: () => C,
    h: () => S,
    i: () => E,
    l: () => D,
    m: () => g,
    n: () => N,
    o: () => k,
    p: () => l,
    r: () => P,
    s: () => A,
    t: () => F,
    u: () => j
  });
});
e(`video-katana-4Kvo_Qr-`, e => {
  function r(e = {}) {
    var t;
    var n;
    var r;
    let a = X({
      sourceVideo: o.shape.data.nullish(),
      referencePreset: c.nullish()
    }).safeParse(e);
    let s = (t = e.source) == null ? (n = a.data) != null && n.sourceVideo ? {
      kind: `custom`,
      video: a.data.sourceVideo
    } : {
      kind: `preset`,
      preset: (r = a.data) == null ? undefined : r.referencePreset
    } : t;
    let l = {
      kind: `empty`
    };
    if (s.kind === `custom`) {
      let e = o.shape.data.extend({
        duration: Q().optional()
      }).safeParse(s.video);
      if (e.success && T(e.data.type)) {
        let t = B({
          ...e.data,
          type: e.data.type
        });
        if (t) {
          l = {
            kind: `custom`,
            video: t
          };
        }
      }
    }
    if (s.kind === `preset`) {
      let e = c.safeParse(s.preset);
      if (e.success) {
        l = {
          kind: `preset`,
          preset: e.data
        };
      }
    }
    return i({
      ...e,
      source: l
    });
  }
  function i(e = {}) {
    var t;
    var n;
    var r;
    var i;
    var a;
    return {
      source: (t = e.source) == null ? {
        kind: `empty`
      } : t,
      images: (n = (r = e.images) == null ? undefined : r.slice(0, 40)) == null ? [] : n,
      prompt: (i = e.prompt) == null ? `` : i,
      promptEnabled: (a = e.promptEnabled) != null && a
    };
  }
  function a(e) {
    var t;
    let n = s.safeParse(e);
    if (!n.success) {
      return;
    }
    let r = [];
    let a = null;
    for (let e of n.data.medias) {
      let t = o.safeParse(e);
      if (!t.success) {
        continue;
      }
      let {
        role: n,
        data: i
      } = t.data;
      if (n === `image` && ee(i.type)) {
        let e = B({
          ...i,
          type: i.type
        });
        if (e) {
          r.push(e);
        }
      }
      if (!a && n === `video` && T(i.type)) {
        a = B({
          ...i,
          type: i.type
        });
      }
    }
    l.setFormState(i({
      source: a ? {
        kind: `custom`,
        video: a
      } : {
        kind: `empty`
      },
      images: r,
      prompt: (t = n.data.prompt) == null ? `` : t,
      promptEnabled: !!n.data.prompt
    }));
  }
  var o;
  var s;
  var c;
  var l;
  var u;
  function d() {
    return (d = t(() => {
      V();
      De();
      x();
      W();
      Wt();
      o = X({
        role: J([`video`, `image`]),
        data: X({
          id: Z().uuid(),
          type: Z(),
          url: Z(),
          thumbnailUrl: Z().optional(),
          durationSec: Q().optional()
        })
      });
      s = X({
        prompt: Z().nullish(),
        medias: It(Gt()).default([])
      });
      c = X({
        id: Z(),
        slug: Z().min(1),
        title: Z(),
        url: Z().url().refine(e => new URL(e).protocol === `https:`),
        thumbnailUrl: Z(),
        durationSec: Q().optional()
      });
      l = I(L({
        formId: `hf:video-katana:v1`,
        createFormFn: i,
        setupFormFn: r,
        storageType: `session`,
        durableKeys: []
      }));
      u = l.store;
    }))();
  }
  n(e, {
    n: () => a,
    r: () => u,
    t: () => d
  });
});
e(`cameo-run-reopen-_xWcokts`, e => {
  function r(e) {
    if (e && typeof e == `object` && !Array.isArray(e)) {
      a.params = Ft(e);
    }
  }
  function i() {
    let {
      params: e
    } = a;
    a.params = null;
    return e;
  }
  var a;
  function o() {
    return (o = t(() => {
      Y();
      a = qt({
        params: null
      });
    }))();
  }
  n(e, {
    i: () => i,
    n: () => o,
    r: () => r,
    t: () => a
  });
});
e(`evolution-draft-scope-qOfLUk1e`, e => {
  function r() {
    let e = N();
    let t = Ne().getQueryData(Te(e));
    if (e === `anonymous`) {
      return e;
    } else if (t != null && t.workspace_id) {
      return `${e}:${t.workspace_id}`;
    } else {
      return null;
    }
  }
  function i() {
    return (i = t(() => {
      ge();
      Ee();
      Ae();
    }))();
  }
  n(e, {
    n: () => i,
    t: () => r
  });
});
e(`api-model-R2A1FzR0`, e => {
  var r;
  var i;
  var a;
  function o() {
    return (o = t(() => {
      r = [`pro`, `basic`];
      i = [`720p`, `1080p`, `4k`];
      a = 2000;
    }))();
  }
  n(e, {
    i: () => o,
    n: () => i,
    r: () => r,
    t: () => a
  });
});
e(`video-recreate-form-stores-3cov09dx`, e => {
  var a = r(`wan-form-store-c2_5hpQz`);
  var c = r(`video-scene-switch-0nFDB2PP`);
  var l = r(`video-cinematic-studio-4-0-0oI6hrQF`);
  var u = r(`video-genjutsu-flash-lEKpjBgn`);
  var d = r(`video-kling-o3-form-store-0r9U1A9x`);
  var f = r(`video-seedance-2-5-cnPtndRg`);
  var p = r(`video-veo-3-1-form-store-i_zCgXjx`);
  var h = r(`video-happy-wan-10B1u7Ir`);
  var g = r(`video-happy-wonder-TzMf344C`);
  var _ = r(`video-flux-3-1-video-ZCFXfLS7`);
  var v = r(`video-cinematic-studio-3-0-gdgNnOnt`);
  var y = r(`video-cinematic-studio-3-5-ZDSPsbT2`);
  var b = r(`video-wan-3-0-ISBTazzd`);
  var x = r(`api-model-RwXWQRDr`);
  var S = r(`video-evolution-e59vzpb0`);
  var C = r(`video-flux-3-video-edit-u0TerQQC`);
  var T = r(`video-grok-video-BBiu096a`);
  var E = r(`video-gemini-omni-UE2Oe9w0`);
  var O = r(`api-params-XHrFeQn6`);
  var k = r(`video-veo3-1-lite-TLmfQduj`);
  var ee = r(`video-kling-3-FEQqvvsN`);
  var M = r(`edit-kling-2-6-motion-control-store-vR0P1xfE`);
  var N = r(`video-kling-omni-form-store-NLjejNSD`);
  var P = r(`edit-kling-omni-store-a4z0X8f3`);
  var F = r(`gen-panel-auto-settings-store-0vbk2F7S`);
  var I = r(`video-minimax-h3-highspeed-YWkUpZej`);
  var te = r(`seedance-form-store-2yaC3Fdb`);
  var L = r(`video-veo-form-store-1v5DivUm`);
  var se = r(`wan2-5-video-form-store-Y7d05_Pm`);
  var ce = r(`wan26-form-store-RRkLnSmT`);
  var R = r(`seedance-store-scope-hqZyAXLE`);
  var z = r(`tsukuyomi-media-draft-hRHql3en`);
  var ue = r(`video-katana-4Kvo_Qr-`);
  var fe = r(`cameo-run-reopen-_xWcokts`);
  var V = r(`evolution-draft-scope-qOfLUk1e`);
  var pe = r(`api-model-R2A1FzR0`);
  function me(e) {
    let t = he.safeParse(e);
    if (!t.success) {
      return false;
    }
    let n = (0, V.t)();
    if (!n) {
      return false;
    }
    let r = [];
    let i = null;
    for (let e of t.data.medias) {
      if (e.data.url) {
        if (e.role === `video`) {
          i = B({
            ...e.data,
            url: e.data.url,
            duration: t.data.effective_duration
          });
        } else {
          let t = B({
            ...e.data,
            url: e.data.url
          });
          if (t) {
            r.push(t);
          }
        }
      }
    }
    if (i) {
      S.i.setScope(n);
      z.l.setScope(n);
      S.i.setFormState((0, S.n)({
        resolution: t.data.resolution,
        changeIntensity: t.data.change_intensity,
        creativeDirection: t.data.creative_direction,
        referenceElementIds: t.data.reference_element_ids,
        advancedOpen: r.length > 0 || t.data.reference_element_ids.length > 0 || t.data.creative_direction.length > 0
      }));
      z.l.setFormState((0, z.a)({
        sourceVideo: i,
        images: r
      }));
      S.i.persist();
      z.l.persist();
      return true;
    } else {
      return false;
    }
  }
  var he;
  function ge() {
    return (ge = t(() => {
      W();
      S.a();
      x.r();
      Wt();
      V.n();
      z.u();
      he = x.n.extend({
        effective_duration: Q().finite().positive().optional()
      });
    }))();
  }
  function _e(e) {
    var t;
    let n = H.safeParse(e);
    if (!n.success) {
      return false;
    }
    let r = null;
    let i = [];
    for (let e of n.data.medias) {
      if (e.data.url) {
        if (e.role === `video`) {
          r = B({
            ...e.data,
            type: `video_input`,
            url: e.data.url,
            duration: n.data.effective_duration
          });
        } else {
          let t = B({
            ...e.data,
            url: e.data.url,
            ipCheckFinished: null,
            ipDetected: null
          });
          if (t) {
            i.push(t);
          }
        }
      }
    }
    if (r) {
      z.n.replaceMedia(r, i);
      z.n.setSourceVideo(r, n.data.effective_duration);
      Object.assign(c.n, {
        place: (t = n.data.place) == null ? `` : t,
        tier: n.data.tier,
        resolution: n.data.tier === `basic` ? `1080p` : n.data.resolution,
        genPanelResolution: n.data.tier === `basic` ? `1080p` : n.data.resolution
      });
      return true;
    } else {
      return false;
    }
  }
  var ye;
  var H;
  function be() {
    return (be = t(() => {
      W();
      c.t();
      pe.i();
      Wt();
      z.t();
      ye = X({
        role: J([`video`, `image`]),
        data: X({
          id: Z(),
          type: Z(),
          url: Z().optional()
        })
      });
      H = X({
        medias: It(ye).min(1),
        tier: Ht(e => e === `lite` ? `basic` : e, J(pe.r)),
        resolution: J(pe.n),
        place: Z().nullish(),
        effective_duration: Q().finite().positive().optional()
      });
    }))();
  }
  function xe(e) {
    var t;
    var n;
    let {
      rawParams: r,
      jobSetType: i
    } = e;
    if (r && typeof r == `object`) {
      if ((t = U[i]) != null) {
        t.call(U, r, (n = e.cluster) == null ? undefined : n.count);
      }
    }
  }
  var U;
  function we() {
    return (we = t(() => {
      M.a();
      P.n();
      F.n();
      A();
      te.u();
      ae();
      o();
      te.r();
      R.r();
      v.t();
      y.t();
      l.t();
      T.s();
      _.t();
      C.t();
      E.t();
      T.i();
      de();
      u.o();
      T.t();
      k.i();
      O.i();
      I.S();
      I.y();
      I.g();
      I.s();
      g.t();
      z.d();
      ue.t();
      fe.n();
      ee.n();
      I.p();
      D();
      ve();
      I.u();
      d.n();
      N.t();
      ne();
      I.t();
      re();
      s();
      f.t();
      k.t();
      p.n();
      L.n();
      b.t();
      se.n();
      ce.t();
      Xn();
      a.a();
      ge();
      be();
      bt();
      h.t();
      U = {
        [K.HF_EVOLUTION]: me,
        [K.SCENE_SWITCH]: _e,
        [K.INTONE]: z.m,
        [K.CAMEO]: fe.r,
        [K.KATANA]: ue.n,
        [K.AI_INFLUENCER_MOTION_CONTROL_FLASH]: e => (0, u.s)({
          ...e,
          mode: `motion-control`
        }),
        [K.AI_INFLUENCER_REPLACE_OBJECT_FLASH]: e => (0, u.s)({
          ...e,
          mode: `replace-objects`
        }),
        [K.IMAGE2VIDEO]: e => {
          var t;
          var n;
          var r;
          var i;
          var a;
          var o;
          return j({
            ...e,
            motionIds: (t = e == null || (n = e.motions) == null ? undefined : n.map(e => e.value)) == null ? e != null && e.motion_id || e != null && e.reference ? [e.motion_id || e.reference] : e == null ? undefined : e.motionIds : t,
            motionStrengths: (r = e == null || (i = e.motions) == null ? undefined : i.map(e => e.strength)) == null ? e == null ? undefined : e.motionStrengths : r,
            guideScale: (a = e == null ? undefined : e.guide_scale) == null ? e == null ? undefined : e.guideScale : a,
            sampleShift: (o = e == null ? undefined : e.sample_shift) == null ? e == null ? undefined : e.sampleShift : o
          });
        },
        [K.KLING]: e => Ce({
          ...e,
          preset_id: e == null ? undefined : e.motion_id
        }),
        [K.KLING_2_6]: te.f,
        [K.KLING_2_6_MOTION_CONTROL]: M.o,
        [K.KLING_3_MOTION_CONTROL]: M.o,
        [K.KLING_VIDEO_EDIT]: e => {
          (0, P.r)(e);
          F.t.autoSettings = true;
        },
        [K.KLING_VIDEO_REFERENCE]: e => {
          (0, P.r)(e);
          F.t.autoSettings = false;
        },
        [K.KLING_3_0]: ee.r,
        [K.KLING_3_UNLIMITED]: ee.r,
        [K.KLING_3_0_TURBO]: I.m,
        [K.KLING_4_0]: i,
        [K.KLING_4_0_FLASH]: m,
        [K.KLING_OMNI_FLF]: N.n,
        [K.KLING_OMNI_IMAGE_REFERENCE]: N.r,
        [K.KLING_O3_FLF]: d.r,
        [K.KLING_O3_IMAGE_REFERENCE]: d.i,
        [K.MINIMAX_HAILUO]: e => {
          var t;
          return le({
            ...e,
            presetId: e == null ? undefined : e.motion_id,
            quality: (t = e == null ? undefined : e.resolution) == null ? e == null ? undefined : e.quality : t
          });
        },
        [K.MINIMAX_H3]: ie,
        [K.MINIMAX_H3_MAX]: Se,
        [K.MINIMAX_H3_HIGHSPEED]: I.n,
        [K.MINIMAX_H3_LITE]: I.n,
        [K.FLUX_3_VIDEO]: T.c,
        [K.FLUX_3_1_VIDEO]: _.n,
        [K.FLUX_3_VIDEO_EDIT]: C.n,
        [K.VIDEO_WAN_30]: b.n,
        [K.VIDEO_WAN_30_PRIME]: b.n,
        [K.MAGI_2]: I.d,
        [K.VIDEO_HAPPY_WAN]: h.n,
        [K.VIDEO_HAPPY_WAN_PRIME]: h.n,
        [K.HIGGSFIELD_WONDER]: I._,
        [K.HIGGSFIELD_WONDER_LITE]: I.c,
        [K.HAPPY_WONDER]: g.n,
        [K.SEEDANCE]: e => {
          var t;
          return (0, te.i)({
            ...e,
            presetId: e == null ? undefined : e.motion_id,
            quality: (t = e == null ? undefined : e.resolution) == null ? e == null ? undefined : e.quality : t
          });
        },
        [K.SEEDANCE_2_0]: e => w(e, (0, R.n)()),
        [K.SEEDANCE_2_0_FAST]: e => w(e, (0, R.n)()),
        [K.SEEDANCE_2_UNLIMITED]: e => w(e, (0, R.n)()),
        [K.SEEDANCE_2_0_MINI]: e => w(e, (0, R.n)()),
        [K.SEEDANCE_UNLIMITED]: e => w(e, (0, R.n)()),
        [K.SEEDANCE_MINI_UNLIMITED]: e => w(e, (0, R.n)()),
        [K.SEEDANCE_2_5]: f.n,
        [K.SEEDANCE_2_5_FLASH]: f.n,
        [K.WAN2_2_VIDEO]: e => {
          var t;
          return (0, a.o)({
            ...e,
            presetId: (t = e == null ? undefined : e.motion_id) == null ? e == null ? undefined : e.reference : t
          });
        },
        [K.WAN2_5_VIDEO]: e => {
          var t;
          return (0, se.r)({
            ...e,
            presetId: e == null ? undefined : e.motion_id,
            aspectRatio: (t = e == null ? undefined : e.aspect_ratio) == null ? e == null ? undefined : e.aspectRatio : t
          });
        },
        [K.VIDEO_WAN_26]: ce.n,
        [K.VIDEO_WAN_27]: Zn,
        [K.VEO3]: L.r,
        [K.VEO3_1_VIDEO]: p.r,
        [K.VEO3_1_LITE]: k.n,
        [K.GEMINI_OMNI]: E.n,
        [K.GEMINI_OMNI_FLASH_1_1]: T.a,
        [K.GEMINI_OMNI_FLASH_1_2]: oe,
        [K.HAPPY_HORSE_VIDEO]: I.b,
        [K.GROK_VIDEO]: T.n,
        [K.GROK_VIDEO_EDIT]: k.a,
        [K.GROK_VIDEO_V15]: O.a,
        [K.GROK_VIDEO_V15_LITE]: I.C,
        [K.CINEMATIC_STUDIO_3_0]: v.n,
        [K.CINEMATIC_STUDIO_VIDEO_V3_5]: y.n,
        [K.CINEMATIC_STUDIO_VIDEO_V4_0]: l.n
      };
    }))();
  }
  n(e, {
    n: () => xe,
    t: () => we
  });
});
var Qn = r(`video-genjutsu-mode-yaR8jIAz`);
var $n = r(`edit-store-GncvCGM-`);
var er = r(`video-edit-model-helper-6b6iCP2R`);
var tr = r(`video-recreate-model-versions-gD-E0Oz4`);
var nr = r(`recreate-higgsfield-multiplier-generation-QEY_UqIM`);
var rr = r(`video-recreate-form-stores-3cov09dx`);
function ir(e) {
  var t;
  var n;
  var r;
  var i;
  var a;
  var o;
  var s;
  var c;
  var l;
  var f;
  var p;
  var m;
  var h;
  var g;
  let _ = e.rawParams;
  let v = (t = _ == null ? undefined : _.medias) == null ? [] : t;
  let y = [...G.filterByRole(v, `image`), ...G.filterByRole(v, `start_image`), ...G.filterByRole(v, `end_image`)];
  let b = G.filterByRole(v, `video`);
  y.forEach(e => d.setInputImage(e.data));
  b.forEach(e => d.setInputVideo(e.data));
  let x = (n = G.findByRole(v, `start_image`)) == null ? G.findByRole(v, `image`) : n;
  let S = G.findByRole(v, `end_image`);
  return u({
    modelVersion: (r = (0, tr.i)(e)) == null ? undefined : r,
    prompt: ((i = e.params) == null || (i = i.prompt) == null ? undefined : i.prompt) || (typeof (_ == null ? undefined : _.prompt) == `string` ? _.prompt : null),
    seed: (a = _ == null ? undefined : _.seed) == null ? null : a,
    enhance: (o = _ == null ? undefined : _.enhance_prompt) == null || o,
    motionIds: typeof (_ == null ? undefined : _.motion_id) == `string` ? [_.motion_id] : [],
    inputImage: (s = (c = Ge(_ == null || (l = _.input_image) == null ? undefined : l.id)) == null ? x == null || (f = x.data) == null ? undefined : f.id : c) == null ? null : s,
    endImage: (p = (m = Ge(_ == null || (h = _.input_image_end) == null ? undefined : h.id)) == null ? S == null || (g = S.data) == null ? undefined : g.id : m) == null ? null : p,
    frames: typeof (_ == null ? undefined : _.frames) == `number` ? _.frames : null
  });
}
function ar(e) {
  let t = ir(or(e));
  be(t);
  sr(e);
  return t;
}
function or(e) {
  var t;
  let n = (t = e.rawParams) == null ? undefined : t.medias;
  let r = [];
  if (Array.isArray(n)) {
    r = y(n);
  }
  return {
    ...e,
    rawParams: {
      ...e.rawParams,
      medias: r
    }
  };
}
function sr(e) {
  (0, rr.n)(or(e));
  dr(e);
  we.revision += 1;
}
function cr(e) {
  return ur(ar(e).modelVersion);
}
function lr(e) {
  sr(e);
  return ur((0, tr.i)(e));
}
function ur(e) {
  let t = e ? (0, er.o)(e) : null;
  if (t && e && (0, er.r)(e)) {
    $n.t.selectedOption = e;
    return {
      mode: t,
      model: e
    };
  } else {
    return {
      mode: `video`,
      model: e == null ? undefined : e
    };
  }
}
function dr(e) {
  let t = (0, nr.n)(e);
  if (t) {
    Qn.r.value = t;
  }
}
function fr() {
  return (fr = t(() => {
    $n.n();
    er.t();
    v();
    z();
    _();
    pe();
    Qn.t();
    nr.t();
    nt();
    ke();
    tr.t();
    rr.t();
  }))();
}
export { fr as i, ar as n, cr as r, lr as t };
//# debugId=e9b824f9-a1c5-5ab1-92c2-227806dad3f5

//# chunkId=e9b824f9-a1c5-5ab1-92c2-227806dad3f5