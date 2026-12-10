(function () {
  try {
    var e = typeof window != "undefined" ? window : typeof global != "undefined" ? global : typeof globalThis != "undefined" ? globalThis : typeof self != "undefined" ? self : {};
    var n = new e.Error().stack;
    if (n) {
      e._posthogChunkIds = e._posthogChunkIds || {};
      e._posthogChunkIds[n] = "5529d668-72ea-569c-99b2-56a89faa9c4e";
    }
  } catch (e) {}
})();
import { a as e, n as t, o as n, s as r } from "./1cba634f-ogOdE30g8Jc45kfx.js";
import { Cs as i, Cu as a, Gs as o, Ks as s, Ws as c, dc as l, hs as u, ol as _Component, sl as f, uc as p, wu as m } from "./1cba634f-MlHg0adfhiz6iRlQ.js";
import { Ht as h, Pt as g, S as _, _ as v, bt as y, xt as b } from "./1cba634f-PIHDvsV6y31NGBM_.js";
import { $b as x, CS as S, Qb as C, _x as w, aS as T, am as E, cg as D, cm as O, cx as k, fC as A, gC as j, hC as M, hS as N, ig as ee, im as P, oS as F, og as te, om as ne, pS as re, px as ie, qS as ae, rm as oe, rx as I, tm as se, um as ce, xC as L, yC as le } from "./1cba634f-bM2Z8n5FAVyzAPTP.js";
import { ci as R, li as z } from "./1cba634f-4NIH7URHLmwWjeo9.js";
import { BD as ue, FA as B, FM as de, FP as fe, HB as pe, HV as me, MN as he, NM as V, PP as ge, TP as _e, VD as H, VV as ve, fN as U, gN as ye, hp as be, nN as W, uH as xe, yP as Se } from "./1cba634f-8AH8SReW7R6JGp1L.js";
import { $ as Ce, G as we, U as Te, W as Ee, X as De, Y as Oe } from "./1cba634f-FnJEwNRZSF7DpXT0.js";
import { Jv as G } from "./1cba634f-O6AP-9sduAkiIod9.js";
import { fK as ke, mK as Ae } from "./1cba634f-1RXPpc6CkcqsEHXp.js";
e(`plan-type-helpers-5_bo2P-B`, e => {
  function r(e) {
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
      return r(e);
    }
  }
  function a(e) {
    return s.includes(e);
  }
  var o;
  var s;
  function c() {
    return (c = t(() => {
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
    return r(e) === `basic`;
  }
  function u(e) {
    return r(e) === `pro`;
  }
  function d(e) {
    return r(e) === `ultimate`;
  }
  function f(e) {
    return r(e) === `creator`;
  }
  function p(e) {
    return r(e) === `team`;
  }
  function m(e) {
    return r(e) === `scale`;
  }
  function h(e) {
    return p(e) || m(e);
  }
  function g(e) {
    return r(e) === `enterprise`;
  }
  function _(e) {
    return r(e) === `free`;
  }
  function v() {
    return (v = t(() => {
      c();
    }))();
  }
  n(e, {
    a: () => _,
    c: () => h,
    d: () => c,
    f: () => a,
    i: () => g,
    l: () => p,
    m: () => r,
    n: () => l,
    o: () => u,
    p: () => i,
    r: () => f,
    s: () => m,
    t: () => v,
    u: () => d
  });
});
e(`reason-registry-4ZFgliQc`, e => {
  function r(e) {
    return a.getEligiblePlans(e);
  }
  var i;
  var a;
  function o() {
    return (o = t(() => {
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
  n(e, {
    n: () => o,
    r: () => a,
    t: () => r
  });
});
e(`plans-trqRl5JV`, e => {
  var r;
  var i;
  var a;
  var o;
  function s() {
    return (s = t(() => {
      r = [`free`, `basic`, `pro`, `lite`, `standby`, `ultimate`, `creator`, `starter`, `plus`, `ultra`, `max`, `secret`];
      i = [`basic`, `pro`, `lite`, `standby`, `ultimate`, `creator`, `starter`, `plus`, `ultra`, `max`, `secret`];
      a = [`pro`, `ultimate`, `creator`, `plus`, `ultra`, `max`];
      o = a;
    }))();
  }
  n(e, {
    a: () => o,
    i: () => a,
    n: () => s,
    r: () => i,
    t: () => r
  });
});
e(`video-model-plans-lVGgpFL9`, e => {
  var i = r(`plans-trqRl5JV`);
  function a(e, t) {
    if (c.has(t) || R.isEqualOrHigherPlans(e.userPlan, o[t])) {
      return true;
    } else {
      return (e.userPlan === `basic` || e.userPlan === `starter`) && typeof e.planVersion == `number` && e.planVersion <= 30 && s.has(t);
    }
  }
  var o;
  var s;
  var c;
  function l() {
    return (l = t(() => {
      z();
      i.n();
      o = {
        lite: i.t,
        standard: i.r,
        turbo: i.i,
        higgsfield_speak_v2: i.r,
        "veo-3-preview": i.i,
        "veo-3-fast": i.i,
        "veo-3-1-preview": i.i,
        "veo-3-1-fast": i.i,
        "gemini-omni": i.r,
        "gemini-omni-flash-1-1": i.r,
        gemini_omni_flash_1_1_edit: i.r,
        gemini_omni_flash_1_1_extend: i.r,
        "gemini-omni-flash-1-2": i.r,
        gemini_omni_flash_1_2_edit: i.r,
        gemini_omni_flash_1_2_extend: i.r,
        "veo-3-1-lite": i.i,
        minimax: i.t,
        "minimax-fast": i.t,
        "minimax-2.3": i.t,
        "minimax-2.3-fast": i.t,
        minimax_h3: i.t,
        minimax_h3_max: i.t,
        minimax_h3_highspeed: i.t,
        minimax_h3_lite: i.t,
        flux_3_video: i.r,
        flux_3_video_edit: i.r,
        flux_3_1_video: i.r,
        seedance_pro: i.t,
        seedance_pro_fast: i.t,
        wan: i.r,
        wan_fast: i.t,
        wan2_5_video: i.r,
        "wan2_5_video-fast": i.t,
        open_sora_video: i.i,
        "sora-pro": i.i,
        "sora-2-max": i.i,
        "sora-2-pro-max": i.i,
        "kling-v2-5-turbo": i.t,
        "kling-speak": i.i,
        "kling-lipsync": i.i,
        "kling-transition": i.t,
        "beat-fit": i.i,
        "speak-hf": i.i,
        "speak-hf-v2": i.i,
        "sync-so": i.i,
        "speak-veo-preview": i.i,
        "speak-veo-fast": i.i,
        infinite_talk: i.i,
        hummingbird: i.i,
        "speak-wan-2.5": i.t,
        "speak-wan-2.5-fast": i.t,
        wan2_2_animate_mix: i.r,
        wan2_2_animate_move: i.r,
        wan2_2_animate_v2_mix: i.r,
        wan2_2_animate_v2_move: i.r,
        "wan2-2-animate-revoice": i.t,
        "wan2-2-animate-v3": i.t,
        "wan2-2-animate-faceswap": i.i,
        "sticker-matchcut": i.t,
        "viral-transform-video": i.t,
        "kling-video-reference": i.i,
        "kling-video-reference-o3": i.t,
        "kling-video-edit": i.i,
        "kling-video-edit-o3": i.r,
        "kling-omni-flf": i.i,
        "kling-omni-image-reference": i.i,
        kling_o3_flf: i.r,
        kling_o3_image_reference: i.r,
        kling2_6: i.t,
        "kling-2-6-lipsync": i.t,
        "video-cinematic-studio-video": i.t,
        "kling-2-6-motion-control": i.r,
        "kling-3-motion-control": i.i,
        "higgsfield-multiplier-motion-control": i.t,
        evolution: i.t,
        tsukuyomi: i.t,
        intone: i.i,
        cameo: i.t,
        arena: i.t,
        katana: i.t,
        "what-if": i.t,
        "hf-mult-motion-control": i.t,
        "genjutsu-flash": i.t,
        "hf-mult-replace-object": i.t,
        wan2_6: i.t,
        wan2_7: i.r,
        wan3_0: i.r,
        wan3_0_prime: i.r,
        "seedance-1-5": i.t,
        seedance_2_0: i.i,
        seedance_2_5: i.i,
        seedance_2_5_draft: i.i,
        seedance_2_5_edit: i.i,
        seedance_2_5_extend: i.i,
        seedance_2_5_flash: i.i,
        video_model_preview: i.i,
        seedance_2_5_flash_edit: i.i,
        seedance_2_5_flash_extend: i.i,
        "private-ui": i.i,
        seedance_2_0_fast: i.r,
        seedance_2_0_mini: i.r,
        seedance_unlimited: i.r,
        seedance_mini_unlimited: i.r,
        seedance_2_unlimited: i.t,
        marketing_studio_video: i.r,
        youtube_faceless_video: i.r,
        hf_fnf_video: i.t,
        "vibe-motion": i.t,
        grok_video: i.r,
        grok_video_v15: i.r,
        grok_video_v15_lite: i.r,
        "grok-video-edit": i.r,
        kling3_0: i.r,
        kling3_0_turbo: i.r,
        kling4_0: i.r,
        kling_4_0_flash: i.r,
        magi_2: i.t,
        happy_wan: i.t,
        happy_wan_prime: i.r,
        higgsfield_wonder: i.t,
        higgsfield_wonder_lite: i.t,
        happy_wonder: i.t,
        "video-cinematic-studio-video-v2": i.t,
        "video-cinematic-studio-video-v3": i.r,
        "video-cinematic-studio-video-v3-5": i.r,
        cinematic_studio_video_3_5: i.r,
        "video-cinematic-studio-video-v4-0": i.i,
        cinematic_studio_video_4_0: i.i,
        "bd-studio-kling": i.t,
        "bd-studio-sora2": i.t,
        "happy-horse": i.r,
        "gemini-omni": i.r
      };
      s = new Set([`veo-3-1-lite`, `seedance_2_0`, `private-ui`]);
      c = new Set([`kling-3-motion-control`]);
    }))();
  }
  n(e, {
    n: () => a,
    r: () => o,
    t: () => l
  });
});
e(`video-use-case-plans-2Q9eWdLd`, e => {
  var i = r(`plans-trqRl5JV`);
  var a;
  function o() {
    return (o = t(() => {
      i.n();
      a = {
        videoStartEndFrame: i.i,
        videoUpgrade: i.r,
        upscale: i.r,
        linkToAd: i.i,
        veoInstructCanvas: i.i,
        minimaxInstructCanvas: i.i,
        appV1: i.t,
        viral: i.i,
        outfitMatchcut: i.t,
        mixedMedia: i.i,
        vibeChat: i.i,
        claudesfield: i.t,
        voiceElement: i.a
      };
    }))();
  }
  n(e, {
    n: () => a,
    t: () => o
  });
});
e(`use-plan-set-key-IbJ3Q2C2`, e => {
  function r() {
    var e;
    var t;
    let {
      user: n,
      isLoaded: r
    } = i();
    let c = _e(`fpr`);
    let l = (0, a.useSyncExternalStore)(ce, O, o);
    let u = (0, a.useSyncExternalStore)(s, () => true, () => false);
    let d = oe(n) ? (e = (t = E(n == null ? undefined : n.unsafeMetadata)) == null ? ne(l) : t) == null ? P(c) : e : null;
    let f = d == null ? undefined : d.path;
    let p = d == null ? undefined : d.planSetKey;
    return {
      offer: (0, a.useMemo)(() => f && p ? {
        path: f,
        planSetKey: p
      } : null, [f, p]),
      isResolving: !u || !r
    };
  }
  var a;
  var o;
  var s;
  function c() {
    return (c = t(() => {
      B();
      Se();
      a = h();
      se();
      o = () => null;
      s = () => () => {};
    }))();
  }
  function l() {
    var e;
    var t;
    var n;
    let i = r();
    let [a, o] = (0, d.useState)(null);
    (0, d.useEffect)(() => {
      let e = u(Te);
      o({
        tier: Oe(e) ? e : `T3`,
        isMobile: xe() !== `desktop`
      });
    }, []);
    return {
      planSetKey: (e = (t = i.offer) == null ? undefined : t.planSetKey) == null ? a ? De(a.tier, a.isMobile) : `default` : e,
      tier: (n = a == null ? undefined : a.tier) == null ? `T3` : n,
      isResolving: a === null || i.isResolving
    };
  }
  function u(e) {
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
  var d;
  function f() {
    return (f = t(() => {
      c();
      d = h();
      we();
      Ee();
    }))();
  }
  n(e, {
    i: () => r,
    n: () => l,
    r: () => c,
    t: () => f
  });
});
e(`use-subscriptions-v2-query-2dgL8wPG`, e => {
  var i = r(`use-plan-set-key-IbJ3Q2C2`);
  function a() {
    return (a = t(() => {
      te();
    }))();
  }
  function l(e) {
    return e.plan_type === `secret`;
  }
  function d(e) {
    let t = e.offer;
    return (t == null ? undefined : t.type) === `secret`;
  }
  function f(e, t) {
    var n;
    var r;
    let i = e.filter(e => l(e) && e.billing_period === t);
    if ((n = (r = i.find(d)) == null ? i[0] : r) == null) {
      return null;
    } else {
      return n;
    }
  }
  async function p(e, t = false, n) {
    try {
      let r = new URLSearchParams({
        plan_set_key: e,
        with_localization: String(t)
      });
      if (n != null && n.promoLinkCode) {
        r.set(ee, n.promoLinkCode);
      }
      let i = U(`/subscriptions/v2/plans?${r.toString()}`);
      let a = await H(i, {
        method: `GET`,
        signal: n == null ? undefined : n.signal
      });
      if (!a.ok) {
        let e = Error(`HTTP error! Status: ${a.status} on ${i}`);
        e.status = a.status;
        throw e;
      }
      let o = await a.json();
      let s = Array.isArray(o.plans) ? o.plans : [];
      return {
        plans: s.filter(e => {
          let t = e.plan_type;
          return t !== `free_trial` && t !== `trial` && !l(e);
        }),
        country_code: o.country_code,
        special_offer: o.special_offer,
        secret_plan: f(s, `annual`),
        secret_plan_monthly: f(s, `monthly`)
      };
    } catch (e) {
      console.error(`Error fetching v2 subscription plans:`, e);
      throw e;
    }
  }
  function m() {
    return (m = t(() => {
      a();
      he();
      ue();
    }))();
  }
  function g(e, t, n = false) {
    return [...S, e, t == null ? `anonymous` : t, n];
  }
  function _(e, t, n = false) {
    return c({
      queryKey: g(e, t, n),
      queryFn: ({
        signal: r
      }) => {
        var i;
        var a;
        return p(e, n, {
          signal: r,
          promoLinkCode: t || (i = (a = D()) == null ? undefined : a.code) == null ? null : i
        });
      }
    });
  }
  function v(e) {
    var t;
    let {
      userId: n,
      isLoaded: r
    } = u();
    let {
      planSetKey: a,
      tier: o,
      isResolving: c
    } = (0, i.n)();
    return {
      ...s({
        ..._(a, n, true),
        select: (0, x.useCallback)(e => e.plans, []),
        enabled: r && !c && ((t = e == null ? undefined : e.enabled) == null || t)
      }),
      planSetKey: a,
      tier: o,
      isPlanSetResolving: c
    };
  }
  function y(e) {
    var t;
    let {
      userId: n,
      isLoaded: r
    } = u();
    let {
      planSetKey: a,
      isResolving: o
    } = (0, i.n)();
    return s({
      ..._(a, n, true),
      select: (0, x.useCallback)(e => {
        var t;
        if ((t = e.country_code) == null) {
          return null;
        } else {
          return t;
        }
      }, []),
      enabled: r && !o && ((t = e == null ? undefined : e.enabled) == null || t)
    });
  }
  function b(e) {
    var t;
    let {
      userId: n,
      isLoaded: r
    } = u();
    let {
      planSetKey: a,
      tier: o,
      isResolving: c
    } = (0, i.n)();
    return {
      ...s({
        ..._(a, n, true),
        select: (0, x.useCallback)(e => Ce(e.plans, e.country_code, e.special_offer), []),
        enabled: r && !c && ((t = e == null ? undefined : e.enabled) == null || t)
      }),
      planSetKey: a,
      tier: o,
      isPlanSetResolving: c
    };
  }
  var x;
  var S;
  function C() {
    return (C = t(() => {
      te();
      m();
      B();
      o();
      x = h();
      i.t();
      S = [`subscriptions-v2`];
    }))();
  }
  n(e, {
    a: () => y,
    i: () => _,
    n: () => C,
    o: () => b,
    r: () => g,
    s: () => v,
    t: () => S
  });
});
e(`open-paywall-pE5xl-v4`, e => {
  function r() {
    be(o, {
      reason: `rate-limit-train`,
      location: `error-handler`
    });
  }
  var i;
  var a;
  var o;
  function s() {
    return (s = t(() => {
      i = `upgrade-turbo-event`;
      a = `upgrade-soul-canvas-event`;
      o = `upgrade-soul-character-event`;
    }))();
  }
  function c(e = {}) {
    be(i, e);
  }
  function l() {
    return (l = t(() => {
      s();
    }))();
  }
  n(e, {
    a: () => a,
    i: () => s,
    n: () => c,
    o: () => o,
    r: () => r,
    s: () => i,
    t: () => l
  });
});
e(`two-day-offer-config-ctB-L4Os`, e => {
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
      r = new Set([`tier_1`, `tier_2`, `tier_3`, `upgrade_premium`]);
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
  n(e, {
    a: () => i,
    c: () => s,
    i: () => d,
    l: () => o,
    n: () => r,
    o: () => l,
    r: () => a,
    s: () => c,
    t: () => f,
    u: () => p
  });
});
e(`use-two-day-offer-query-kEuTcc-u`, e => {
  function r(e) {
    var t;
    return {
      title: e.title,
      withoutOffer: e.without_offer,
      withOffer: e.with_offer,
      isUnlimited: (t = e.is_unlimited) != null && t
    };
  }
  function a(e, t) {
    var n;
    return {
      features: e.features.map(r),
      originalPrice: (n = e.original_price) == null ? null : n,
      finalPrice: e.final_price,
      currency: e.currency,
      expiresAt: t
    };
  }
  function l(e) {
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
  function d(e) {
    var t;
    var n;
    var r;
    var i;
    var o;
    var s;
    var c;
    let u = l(e.expires_at);
    let d = l(e.purchase_expires_at);
    return {
      status: (t = e.status) == null ? null : t,
      isVisible: (n = (r = e.modalData) == null ? undefined : r.is_visible) != null && n,
      isCardVisible: (i = e.is_card_visible) != null && i,
      isPlanVisible: (o = e.is_plan_visible) != null && o,
      modalData: e.modalData ? a(e.modalData, u) : null,
      expiresAt: u,
      purchaseExpiresAt: d,
      quizType: (s = e.quiz_type) == null ? null : s,
      allowedJobSetTypes: ((c = e.allowed_job_set_types) == null ? [] : c).map(f)
    };
  }
  function f(e) {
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
  function p(e) {
    var t;
    var n;
    var r;
    var i;
    var a;
    var o;
    var s;
    var c;
    var l;
    let u = (t = e.price_cents) == null ? null : t;
    let d = (n = e.tax_amount) == null ? 0 : n;
    let f = (r = e.total_to_pay) == null ? u == null ? null : u + d : r;
    return {
      tier: (i = e.tier) == null ? null : i,
      priceCents: u,
      taxAmountCents: d,
      taxRate: (a = e.tax_rate) == null ? null : a,
      totalToPayCents: f,
      currency: e.currency,
      checkoutUrl: (o = (s = e.checkout_url) == null ? e.url : s) == null ? null : o,
      clientSecret: (c = e.client_secret) == null ? null : c,
      chargeSucceeded: e.charge_succeeded,
      isDryRun: (l = e.dry_run) != null && l,
      error: e.error
    };
  }
  async function m(e) {
    let t = await H(U(v), {
      signal: e == null ? undefined : e.signal
    });
    if (t.status === 404 || t.status === 204) {
      return null;
    } else {
      await W.assert(t);
      return t.json();
    }
  }
  async function h(e, t) {
    let n = await H(U(y), {
      method: `POST`,
      headers: ye(),
      body: JSON.stringify(e),
      signal: t == null ? undefined : t.signal
    });
    await W.assert(n);
    return p(await n.json());
  }
  async function g(e) {
    let t = await H(U(b), {
      method: `POST`,
      signal: e == null ? undefined : e.signal
    });
    await W.assert(t);
    if (t.status === 204) {
      return {
        success: true
      };
    } else {
      return t.json();
    }
  }
  async function _(e) {
    let t = await H(U(x), {
      method: `POST`,
      signal: e == null ? undefined : e.signal
    });
    await W.assert(t);
    return t.json();
  }
  var v;
  var y;
  var b;
  var x;
  function S() {
    return (S = t(() => {
      he();
      ue();
      v = `/two-day-offer`;
      y = `/two-day-offer/purchase`;
      b = `/two-day-offer/mark-modal-viewed`;
      x = `/two-day-offer/link`;
    }))();
  }
  function C(e) {
    return [...A, e];
  }
  function w() {
    return V().invalidateQueries({
      queryKey: A
    });
  }
  function T() {
    if (typeof window < `u`) {
      try {
        var e;
        if ((e = window.sessionStorage) != null) {
          e.setItem(j, `1`);
        }
      } catch (e) {}
    }
  }
  function E() {
    if (typeof window > `u`) {
      return false;
    }
    try {
      let e = window.sessionStorage;
      return (e == null ? undefined : e.getItem(j)) === `1` && (e.removeItem(j), true);
    } catch (e) {
      return false;
    }
  }
  function D(e, t) {
    return c({
      queryKey: C(e),
      queryFn: async ({
        signal: e
      }) => {
        if (!(await t())) {
          return null;
        }
        let n = await m({
          signal: e
        });
        if (n) {
          return d(n);
        } else {
          return null;
        }
      }
    });
  }
  function O(e = {}) {
    var t;
    var n;
    var r;
    let {
      getToken: a
    } = u();
    let o = (t = (n = i()) == null || (n = n.user) == null ? undefined : n.id) == null ? `` : t;
    let c = (r = e.enabled) == null || r;
    return s({
      enabled: c && !!o,
      ...D(o, a)
    });
  }
  async function k(e, t) {
    try {
      return await V().fetchQuery({
        ...D(e, t),
        staleTime: 0
      });
    } catch (e) {
      return null;
    }
  }
  var A;
  var j;
  function M() {
    return (M = t(() => {
      de();
      B();
      o();
      S();
      A = [`two-day-offer`];
      j = `two-day-offer-expect-grant`;
    }))();
  }
  n(e, {
    a: () => k,
    c: () => O,
    d: () => g,
    f: () => h,
    i: () => w,
    l: () => _,
    n: () => T,
    o: () => C,
    r: () => M,
    s: () => D,
    t: () => E,
    u: () => S
  });
});
e(`use-two-day-offer-ukP1Txyg`, e => {
  var i = r(`two-day-offer-config-ctB-L4Os`);
  var a = r(`use-two-day-offer-query-kEuTcc-u`);
  function o(e = {}) {
    let t = (0, a.c)(e);
    let {
      data: n
    } = t;
    return (0, s.useMemo)(() => {
      if (!n) {
        return {
          status: null,
          isLoading: t.isLoading,
          isError: t.isError,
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
      let e = n.status ? i.a.has(n.status) : false;
      let r = n.status ? i.n.has(n.status) : false;
      return {
        status: n.status,
        isLoading: t.isLoading,
        isError: t.isError,
        isVisible: n.isVisible,
        isCardVisible: n.isCardVisible,
        isPlanVisible: n.isPlanVisible,
        shouldShowModal: r && (!e || n.isVisible),
        isOfferActive: n.status ? i.r.has(n.status) : false,
        modalData: n.modalData,
        expiresAt: n.expiresAt,
        purchaseExpiresAt: n.purchaseExpiresAt,
        quizType: n.quizType,
        allowedJobSetTypes: n.allowedJobSetTypes
      };
    }, [n, t.isError, t.isLoading]);
  }
  var s;
  function c() {
    return (c = t(() => {
      s = h();
      i.u();
      a.r();
    }))();
  }
  n(e, {
    n: () => o,
    t: () => c
  });
});
e(`use-has-upsell-access-To-jmbX2`, e => {
  var i = r(`two-day-offer-config-ctB-L4Os`);
  var a = r(`use-two-day-offer-query-kEuTcc-u`);
  var o = r(`use-two-day-offer-ukP1Txyg`);
  function s(e) {
    var t;
    var n;
    var r;
    if ((t = (n = (r = i.c[e]) == null ? i.s[e] : r) == null ? i.o[e] : n) == null) {
      return [e];
    } else {
      return t;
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
    let r = V().getQueryData((0, a.o)(e));
    return l(r == null ? undefined : r.allowedJobSetTypes, t, n);
  }
  function d() {
    return (d = t(() => {
      de();
      i.u();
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
        return e.some(e => i.includes(e.jobSetType) ? g(e, r) : false);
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
  var g;
  function _() {
    return (_ = t(() => {
      p = h();
      d();
      o.t();
      m = s;
      g = c;
    }))();
  }
  n(e, {
    i: () => u,
    n: () => f,
    r: () => d,
    t: () => _
  });
});
e(`image-product-plans-zpb9SDk1`, e => {
  var i = r(`open-paywall-pE5xl-v4`);
  var a = r(`plans-trqRl5JV`);
  var o = r(`use-subscriptions-v2-query-2dgL8wPG`);
  var s = r(`use-has-upsell-access-To-jmbX2`);
  var c;
  function l() {
    return (l = t(() => {
      a.n();
      c = a.t;
    }))();
  }
  function u(e, t) {
    return R.isEqualOrHigherPlans(e, g[t]);
  }
  function d(e) {
    (0, i.n)({
      reason: _[e],
      allowed_plan_types: [...g[e]]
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
    } = I();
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
  var g;
  var _;
  function v() {
    return (v = t(() => {
      a.n();
      i.t();
      z();
      C();
      o.n();
      l();
      s.t();
      m = h();
      g = {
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
      _ = {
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
  n(e, {
    a: () => p,
    i: () => u,
    n: () => g,
    r: () => v,
    t: () => d
  });
});
e(`pricing-msgs-gh6Ox7wS`, e => {
  var r;
  function i() {
    return (i = t(() => {
      r = {
        "Parallel generations: up to 6 Videos, 8 Images": {
          id: `BLBTn7`
        },
        "Access to all Seedance models": {
          id: `sywVIN`
        },
        "Access to all models & features": {
          id: `JlcWpl`
        },
        "Access to unlimited marketplace": {
          id: `078qZY`
        },
        "Lowest cost per credit": {
          id: `qwmV2w`
        },
        "Higgsfield Soul 2.0": {
          id: `nnisXA`
        },
        "Soul Cinema": {
          id: `rnM30k`
        },
        "Nano Banana Pro": {
          id: `yTMI48`
        },
        "Nano Banana 2": {
          id: `gdRw0J`
        },
        "Kling 3.0": {
          id: `lypDYz`
        },
        Unlimited: {
          id: `NIuIk1`
        },
        "No unlimited": {
          id: `raR4CL`
        },
        "No free generation models": {
          id: `2tbt9Z`
        },
        "Seedance 2.0": {
          id: `RSUgyJ`
        },
        "Seedance 2.5": {
          id: `6Cwhy5`
        },
        "Access to selected models only": {
          id: `Wp0R5K`
        },
        "Concurrent generations": {
          id: `QPAVc6`
        },
        "Access to all features": {
          id: `ipseKh`
        },
        "Early access to advanced AI features": {
          id: `ae0Ty5`
        },
        "Discount for extra credits": {
          id: `6TnM6-`
        },
        "Credit top-ups with discount": {
          id: `KIdPWI`
        },
        "Unlimited Image generations": {
          id: `yLeup6`
        },
        "Unlimited Seedream 4.0": {
          id: `M1YvvC`
        },
        "Unlimited Nano Banana": {
          id: `ukFcvU`
        },
        "Unlimited FLUX.2 Pro": {
          id: `CAJCZ_`
        },
        "Unlimited FLUX.2 Flex": {
          id: `qq5LUC`
        },
        "Unlimited Seedream 4.5": {
          id: `yacYnd`
        },
        "Unlimited Minimax Hailuo 2.3 Fast": {
          id: `vred2U`
        },
        "Unlimited Nano Banana Pro": {
          id: `b95_Vw`
        },
        "Unlimited Kling 2.6": {
          id: `3fZpi3`
        },
        "Concurrent: Video 2, Image 2, Character 1": {
          id: `RYbBu5`
        },
        "Unlimited Kling Motion Control": {
          id: `5PBSnc`
        },
        "Access to all models": {
          id: `MRoaSn`
        },
        "Concurrent: Video 3, Image 4, Character 2": {
          id: `O023SH`
        },
        "Image generations": {
          id: `SzSlwD`
        },
        "Concurrent: Video 4, Image 8, Character 3": {
          id: `SDzIaU`
        },
        "Concurrent: Video 8, Image 8, Character 6": {
          id: `1kM_sl`
        },
        "15% off extra credits": {
          id: `pnipeG`
        },
        "One more Unlimited Model": {
          id: `7EtFzq`
        },
        "From 3 to 15 members": {
          id: `dQKTXq`
        },
        "Up to 16 concurrent tasks per seat": {
          id: `lATJci`
        },
        "Priority email support": {
          id: `ESClHO`
        },
        "Unified team workspace": {
          id: `Cqqcsl`
        },
        "Collaborative Workflows": {
          id: `0keuPu`
        },
        "Usage Analytics": {
          id: `21hsGI`
        },
        "Centralized Billing": {
          id: `pM8XoH`
        },
        "Access to all features & models": {
          id: `M-tHng`
        },
        "5 to 20 members in one shared workspace": {
          id: `TVz4fO`
        },
        "Access to Supercomputer": {
          id: `Dt3XUN`
        },
        "Shared credit pool": {
          id: `Lp0DT3`
        },
        "Parallel generations: up to 20 Videos, 24 Images": {
          id: `2fNoTM`
        },
        "Priority support": {
          id: `k62X_2`
        },
        "Detailed analytics": {
          id: `sjfiEU`
        },
        "Admin spend controls": {
          id: `mQfmxY`
        },
        "Priority queue": {
          id: `LofAjF`
        },
        "UNLIMITED Members": {
          id: `26LQbO`
        },
        "Higher Custom Concurrency": {
          id: `wxm23I`
        },
        "Premium 24/7 customer support": {
          id: `oHvtuS`
        },
        "Access to any unlimited model you need, available upon enterprise agreement": {
          id: `DLpJFg`
        },
        "Volume discounts with the best pricing for large-scale usage": {
          id: `pRAowF`
        },
        "Priority queue for faster task processing across your organization": {
          id: `p-7zyG`
        },
        "Early feature access to upcoming models and new capabilities as they roll out": {
          id: `SCeDA2`
        },
        "Legal & security features including DPA, encryption, SSO, and strict privacy controls": {
          id: `rkTHbf`
        },
        "Advanced management & analytics for spend control, model access, and reporting": {
          id: `3_d-UM`
        },
        "Custom feature development tailored to your organization's needs": {
          id: `YUe-Vk`
        },
        "Dedicated account manager for ongoing guidance and support": {
          id: `Fgb8rE`
        },
        "Generate unlimited images": {
          id: `_dEewP`
        },
        "Access to Seedream 4.0 model": {
          id: `u1nF0F`
        },
        "Access to Nano Banana model": {
          id: `oNuF2w`
        },
        "Access to FLUX.2 Pro model": {
          id: `mN0KXo`
        },
        "Access to FLUX.2 Flex model": {
          id: `QozJy9`
        },
        "Access to Seedream 4.5 model": {
          id: `4Y_XKt`
        },
        "Access to Minimax Hailuo 2.3 Fast model": {
          id: `raMixm`
        },
        "Access to Nano Banana Pro model": {
          id: `Jirsqg`
        },
        UNLIMITED: {
          id: `jjMt40`
        },
        "365 UNLIMITED": {
          id: `qY8Ffo`
        },
        Extra: {
          id: `_Ltc_k`
        },
        SPECIAL: {
          id: `ji_xd4`
        },
        "+ 365 UNLIMITED": {
          id: `rPC9Vh`
        },
        " 7,500 credits in total on the team": {
          id: `7ahSOG`
        },
        " 30,000 credits in total on the team": {
          id: `Xa1TkJ`
        },
        "Scale credits to any amount": {
          id: `ms9jQp`
        }
      };
    }))();
  }
  n(e, {
    n: () => i,
    t: () => r
  });
});
e(`use-pricing-config-query-GWweCEmB`, e => {
  var i = r(`pricing-msgs-gh6Ox7wS`);
  function a(e) {
    var t;
    return {
      ...e,
      labelMsg: i.t[e.label],
      tooltipMsg: e.tooltip ? i.t[e.tooltip] : undefined,
      promoItems: (t = e.promoItems) == null ? undefined : t.map(e => ({
        ...e,
        prefixMsg: e.prefix ? i.t[e.prefix] : undefined,
        textMsg: i.t[e.text]
      }))
    };
  }
  function l(e, t, n, r) {
    var o;
    var s;
    let c = e.plans[t];
    if (!c) {
      if (t === `creator-two-year`) {
        return l(e, `creator`, n, r);
      } else {
        return l(e, `free`, n, r);
      }
    }
    let u = new Set(((o = e.billingOverrides) == null || (o = o[S(n)]) == null ? undefined : o.hiddenFeatureIds) || []);
    let d = [];
    if (r && (s = e.variantOverrides) != null && s[r]) {
      let t = e.variantOverrides[r];
      if (t != null && t.hiddenFeatureIds) {
        t.hiddenFeatureIds.forEach(e => u.add(e));
      }
      if (t != null && t.hiddenFeaturePatterns) {
        d.push(...t.hiddenFeaturePatterns);
      }
    }
    let f = e => {
      if (u.has(e.id)) {
        return true;
      }
      let t = e.text.toLowerCase();
      return d.some(e => t.includes(e.toLowerCase()));
    };
    let p = e => e.filter(e => typeof (e == null ? undefined : e.text) == `string` && e.text.trim().length > 0 && !f(e)).map(e => {
      var t;
      return {
        id: e.id,
        text: e.text,
        textMsg: i.t[e.text],
        status: e.status,
        tooltip: e.tooltip,
        tooltipMsg: e.tooltip ? i.t[e.tooltip] : undefined,
        description: e.description,
        badges: (t = e.badges) == null ? undefined : t.map(e => ({
          ...e,
          labelMsg: i.t[e.label]
        })),
        icon: e.icon,
        textColor: e.textColor,
        isHighlighted: e.isHighlighted
      };
    });
    let m = c.customSections ? Object.fromEntries(Object.entries(c.customSections).map(([e, t]) => [e, {
      title: t.title,
      titleMsg: i.t[t.title],
      features: p(t.features)
    }])) : undefined;
    return {
      tagline: c.tagline,
      taglineMsg: i.t[c.tagline],
      specialDeal: c.specialDeal,
      specialDealMsg: c.specialDeal ? i.t[c.specialDeal] : undefined,
      credits: a(c.credits),
      mainFeatures: p(c.mainFeatures),
      everythingOnSection: c.everythingOnSection ? {
        title: c.everythingOnSection.title,
        titleMsg: i.t[c.everythingOnSection.title],
        features: p(c.everythingOnSection.features)
      } : undefined,
      unlimitedAccess: {
        title: c.unlimitedAccess.title,
        titleMsg: i.t[c.unlimitedAccess.title],
        features: p(c.unlimitedAccess.features)
      },
      customSections: m
    };
  }
  function u() {
    return (u = t(() => {
      re();
      i.n();
    }))();
  }
  function d(e, t) {
    return `https://pricing.higgsfield.ai/v2/pricing-config?planVersion=${encodeURIComponent(e)}&locale=${t}`;
  }
  function f(e, t) {
    var n;
    for (let [r, i] of Object.entries((n = e == null ? undefined : e.plans) == null ? {} : n)) {
      if (r !== t && i != null && i.mainFeatures) {
        i.mainFeatures = i.mainFeatures.filter(e => e.id !== _);
      }
    }
  }
  async function p(e, t = G()) {
    let n = await fetch(d(e, t), {
      headers: {
        Accept: `application/json`
      }
    });
    if (!n.ok) {
      throw Error(`HTTP ${n.status}`);
    }
    let r = await n.json();
    if (!Object.keys(r.versions).sort().reverse()[0]) {
      throw Error(`No versions found in API response`);
    }
    for (let e of Object.values(r.versions)) {
      f(e.monthly);
      f(e.annual, `creator`);
    }
    return r;
  }
  function m(e, t = G()) {
    return [`pricing-config-v2`, e, t];
  }
  function h(e, t = G()) {
    return c({
      queryKey: m(e, t),
      queryFn: () => p(e, t)
    });
  }
  function g(e = {}) {
    var t;
    let {
      data: n,
      isLoading: r
    } = I();
    let i = fe();
    let a = (n == null ? undefined : n.plan_type) !== `free` && (n == null ? undefined : n.plan_version) != null ? String(n.plan_version) : `latest`;
    let o = (t = e.enabled) == null || t;
    let c = o && r;
    let {
      data: l,
      isLoading: u,
      isError: d,
      error: f,
      refetch: p
    } = s({
      ...h(a, i),
      enabled: o && !r
    });
    return {
      data: l,
      isLoading: u || c,
      isError: d,
      error: f,
      refetch: () => {
        p();
      }
    };
  }
  var _;
  function v() {
    return (v = t(() => {
      C();
      ge();
      pe();
      o();
      u();
      _ = `one-more-unlimited`;
    }))();
  }
  n(e, {
    i: () => l,
    n: () => g,
    r: () => u,
    t: () => v
  });
});
e(`use-plan-pricing-details-zbZgy0g1`, e => {
  var i = r(`use-pricing-config-query-GWweCEmB`);
  function a(e, t, n = ``) {
    var r;
    let i = m[t];
    if (i == null) {
      return null;
    }
    let a = p[`${e}_monthly${n}`];
    if (a == null) {
      return null;
    } else {
      return a + (((r = p[`${e}_annual${n}`]) == null ? a : r) - a) * i;
    }
  }
  function o(e, t) {
    var n;
    var r;
    if ((n = (r = p[`${e}_${t}`]) == null ? a(e, t) : r) == null) {
      return 0;
    } else {
      return n;
    }
  }
  function s(e, t, n) {
    if (n != null) {
      let r = `${e}_${t}_${n}`;
      if (r in p) {
        return p[r];
      }
      let i = a(e, t, `_${n}`);
      if (i != null) {
        return i;
      }
    }
    return o(e, t);
  }
  function c(e) {
    return `v${e}.0.0`;
  }
  function l(e) {
    let t = e.match(/^v(\d+)\./);
    if (t) {
      return Number.parseInt(t[1], 10);
    } else {
      return 1;
    }
  }
  function u(e) {
    if (e) {
      return Object.keys(e).sort((e, t) => {
        let n = l(e);
        return l(t) - n;
      })[0] || undefined;
    }
  }
  function d({
    planVersion: e,
    userPlan: t,
    userBillingPeriod: n,
    userCredits: r,
    enabled: a = true
  }) {
    var s;
    var d;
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
    let {
      data: j
    } = (0, i.n)({
      enabled: a
    });
    let M = o(t, n);
    let N = (0, f.useMemo)(() => u(j == null ? undefined : j.versions), [j == null ? undefined : j.versions]);
    if (!j || !N) {
      return {};
    }
    let ee = e ? c(e) : N;
    let P = e => e <= M && j != null && j.versions[ee] ? ee : N;
    let F = e => l(e);
    return {
      lite: {
        monthly: {
          ...(j == null ? undefined : j.versions[P(0.5)].monthly.plans.lite),
          version: F(P(0.5))
        },
        annual: {
          ...(j == null ? undefined : j.versions[P(0.5)].monthly.plans.lite),
          version: F(P(0.5))
        }
      },
      basic: {
        monthly: {
          ...(j == null ? undefined : j.versions[P(1)].monthly.plans.basic),
          version: F(P(1))
        },
        annual: {
          ...(j == null || (s = j.versions[P(2)]) == null || (s = s.annual) == null ? undefined : s.plans.basic),
          version: F(P(2))
        },
        "eighteen-month": {
          ...(j == null || (d = j.versions[`v1.0.0`]) == null || (d = d.annual) == null ? undefined : d.plans.basic),
          version: 1
        },
        "two-year": {
          ...(j == null || (p = j.versions[`v1.0.0`]) == null || (p = p.annual) == null ? undefined : p.plans.basic),
          version: 1
        }
      },
      pro: {
        monthly: {
          ...(j == null ? undefined : j.versions[P(3)].monthly.plans.pro),
          version: F(P(3))
        },
        annual: {
          ...(j == null || (m = j.versions[P(4)]) == null || (m = m.annual) == null ? undefined : m.plans.pro),
          version: F(P(4))
        }
      },
      ultimate: {
        monthly: {
          ...(j == null ? undefined : j.versions[P(5)].monthly.plans.ultimate),
          version: F(P(5))
        },
        annual: {
          ...(j == null || (h = j.versions[P(6)]) == null || (h = h.annual) == null ? undefined : h.plans.ultimate),
          version: F(P(6))
        }
      },
      creator: {
        monthly: {
          ...(j == null ? undefined : j.versions[P(7)].monthly.plans.creator),
          version: F(P(7))
        },
        annual: {
          ...(j == null || (g = j.versions[P(8)]) == null || (g = g.annual) == null ? undefined : g.plans.creator),
          version: F(P(8))
        },
        "eighteen-month": {
          ...(j == null || (_ = j.versions[`v1.0.0`]) == null || (_ = _.annual) == null ? undefined : _.plans.creator),
          version: 1
        }
      },
      starter: {
        monthly: {
          ...(j == null ? undefined : j.versions[P(1)].monthly.plans.starter),
          version: F(P(1))
        },
        annual: {
          ...(j == null || (v = j.versions[P(2)]) == null || (v = v.annual) == null ? undefined : v.plans.starter),
          version: F(P(2))
        },
        "eighteen-month": {
          ...(j == null || (y = j.versions[`v1.0.0`]) == null || (y = y.annual) == null ? undefined : y.plans.starter),
          version: 1
        },
        "two-year": {
          ...(j == null || (b = j.versions[`v1.0.0`]) == null || (b = b.annual) == null ? undefined : b.plans.starter),
          version: 1
        }
      },
      plus: {
        monthly: {
          ...(j == null ? undefined : j.versions[P(5)].monthly.plans.plus),
          version: F(P(5))
        },
        annual: {
          ...(j == null || (x = j.versions[P(6)]) == null || (x = x.annual) == null ? undefined : x.plans.plus),
          version: F(P(6))
        }
      },
      ultra: {
        monthly: {
          ...(j == null ? undefined : j.versions[P(7)].monthly.plans.ultra),
          version: F(P(7))
        },
        annual: {
          ...(j == null || (S = j.versions[P(8)]) == null || (S = S.annual) == null ? undefined : S.plans.ultra),
          version: F(P(8))
        },
        "eighteen-month": {
          ...(j == null || (C = j.versions[`v1.0.0`]) == null || (C = C.annual) == null ? undefined : C.plans.ultra),
          version: 1
        }
      },
      max: {
        monthly: {
          ...(j == null ? undefined : j.versions[P(7)].monthly.plans.max),
          version: F(P(7))
        },
        annual: {
          ...(j == null || (w = j.versions[P(8)]) == null || (w = w.annual) == null ? undefined : w.plans.max),
          version: F(P(8))
        }
      },
      team: {
        monthly: {
          ...(j == null || (T = j.versions[P(9)]) == null || (T = T.monthly) == null ? undefined : T.plans.team),
          version: 1
        },
        annual: {
          ...(j == null || (E = j.versions[P(10)]) == null || (E = E.annual) == null ? undefined : E.plans.team),
          version: 1
        }
      },
      scale: {
        monthly: {
          ...(j == null || (D = j.versions[P(9)]) == null || (D = D.monthly) == null ? undefined : D.plans.scale),
          version: 1
        },
        annual: {
          ...(j == null || (O = j.versions[P(10)]) == null || (O = O.annual) == null ? undefined : O.plans.scale),
          version: 1
        }
      },
      enterprise: {
        monthly: {
          ...(j == null || (k = j.versions[`v1.0.0`]) == null || (k = k.monthly) == null ? undefined : k.plans.enterprise),
          version: 1
        },
        annual: {
          ...(j == null || (A = j.versions[`v1.0.0`]) == null || (A = A.annual) == null ? undefined : A.plans.enterprise),
          version: 1
        }
      }
    };
  }
  var f;
  var p;
  var m;
  function g() {
    return (g = t(() => {
      f = h();
      i.t();
      p = {
        free_monthly: 0,
        free_annual: 0,
        free_eighteen_month: 0,
        free_two_year: 0,
        lite_monthly: 0.5,
        lite_monthly_40: 0.45,
        lite_monthly_400: 2.6,
        standby_monthly: 0.5,
        standby_monthly_25: 0.45,
        basic_monthly: 1,
        basic_annual: 2,
        basic_eighteen_month: 2.5,
        basic_two_year: 2.5,
        starter_monthly: 1,
        starter_annual: 2,
        starter_eighteen_month: 2.5,
        starter_two_year: 2.5,
        pro_monthly: 3,
        pro_monthly_600: 2.8,
        pro_monthly_900: 3,
        pro_annual: 4,
        pro_annual_600: 3.8,
        pro_annual_900: 4,
        pro_eighteen_month: 4.5,
        pro_two_year: 4.5,
        ultimate_monthly: 5,
        ultimate_annual: 6,
        ultimate_eighteen_month: 6.5,
        ultimate_two_year: 6.5,
        plus_monthly: 5,
        plus_annual: 6,
        plus_eighteen_month: 6.5,
        plus_two_year: 6.5,
        creator_monthly: 7,
        creator_monthly_3000: 6.75,
        creator_monthly_4500: 6.85,
        creator_monthly_6000: 6.95,
        creator_monthly_7500: 7.05,
        creator_monthly_9000: 7.15,
        creator_monthly_12000: 7.25,
        creator_annual: 8,
        creator_annual_3000: 7.75,
        creator_annual_4500: 7.85,
        creator_annual_6000: 7.95,
        creator_annual_7500: 8.05,
        creator_annual_9000: 8.15,
        creator_annual_12000: 8.25,
        creator_eighteen_month: 8.5,
        creator_two_year: 9,
        ultra_monthly: 7,
        ultra_monthly_3000: 6.8,
        ultra_monthly_4500: 6.9,
        ultra_monthly_6000: 7,
        ultra_monthly_7500: 7.1,
        ultra_monthly_9000: 7.2,
        ultra_annual: 8,
        ultra_annual_3000: 7.8,
        ultra_annual_4500: 7.9,
        ultra_annual_6000: 8,
        ultra_annual_7500: 8.1,
        ultra_annual_9000: 8.2,
        ultra_eighteen_month: 8.5,
        ultra_two_year: 9,
        max_monthly: 7,
        max_monthly_1800: 6.8,
        max_monthly_3600: 7,
        max_monthly_5400: 7.2,
        max_annual: 8,
        max_annual_1800: 7.8,
        max_annual_3600: 8,
        max_annual_5400: 8.2,
        secret_annual: 8.3,
        secret_annual_20000: 8.3,
        team_monthly: 9.5,
        team_annual: 10,
        "team-plan_monthly": 9,
        "team-plan_annual": 10,
        scale_monthly: 10.5,
        scale_annual: 10.7,
        enterprise_monthly: 11,
        enterprise_annual: 12,
        "enterprise-plan_monthly": 11,
        "enterprise-plan_annual": 12
      };
      m = {
        monthly: 0,
        quarterly: 0.5,
        annual: 1,
        eighteen_month: 1.5,
        two_year: 2
      };
    }))();
  }
  n(e, {
    i: () => d,
    n: () => s,
    r: () => g,
    t: () => o
  });
});
e(`period-pinned-plans-PUnPe0Tn`, e => {
  function r(e) {
    return e != null && a.has(e);
  }
  function i(e, t) {
    if (!e || e === `free` || r(e) || t == null) {
      return null;
    } else {
      return t;
    }
  }
  var a;
  var o;
  function s() {
    return (s = t(() => {
      a = new Set([`lite`]);
      o = [`annual`, `monthly`];
    }))();
  }
  n(e, {
    i: () => r,
    n: () => i,
    r: () => s,
    t: () => o
  });
});
e(`paywall-horizontal-store-eeWlNJbO`, e => {
  function r(e) {
    var t;
    a.isOpen = true;
    a.reason = (t = e == null ? undefined : e.reason) == null ? `fallback` : t;
    a.defaultPlan = e == null ? undefined : e.defaultPlan;
    a.genAmount = e == null ? undefined : e.genAmount;
    a.promoter = e == null ? undefined : e.promoter;
  }
  function i() {
    a.isOpen = false;
  }
  var a;
  function o() {
    return (o = t(() => {
      y();
      a = b({
        isOpen: false,
        reason: `fallback`,
        defaultPlan: undefined,
        genAmount: undefined,
        promoter: undefined
      });
    }))();
  }
  n(e, {
    i: () => a,
    n: () => o,
    r: () => r,
    t: () => i
  });
});
e(`character-product-definitions-CZ7D0cJB`, e => {
  var i = r(`plans-trqRl5JV`);
  var o = r(`use-subscriptions-v2-query-2dgL8wPG`);
  var s = r(`paywall-horizontal-store-eeWlNJbO`);
  function c() {
    return (c = t(() => {
      ie();
    }))();
  }
  function u(e, t) {
    return R.isEqualOrHigherPlans(e, b[t]);
  }
  function d(e) {
    return T[e];
  }
  function f(e) {
    (0, s.r)({
      reason: S[e]
    });
  }
  function g(e) {
    (0, o.o)();
    let {
      promise: t
    } = I();
    let n = l();
    return {
      tryPass: (0, y.useCallback)(async () => {
        try {
          let r = await t;
          if ((r == null ? undefined : r.workspace_type) === `shared`) {
            return true;
          }
          if (!r) {
            throw Error(`no user`);
          }
          if (u(r.plan_type, e)) {
            return true;
          }
          if (e === `moodboard`) {
            let e = await n.fetchQuery({
              ...k(r.workspace_id),
              staleTime: 0
            });
            let t = ke.TEXT2IMAGE_SOUL_V2;
            let i = w(e, r.workspace_type);
            if (x(e, t, undefined, i)) {
              return true;
            }
            if (e.unlimited_settings.some(e => e.job_set_type === t && !e.status) && i.isPending) {
              await ve();
              let n = w(e, r.workspace_type);
              if (x(e, t, undefined, n)) {
                return true;
              }
              if (n.isPending) {
                _.info(a._({
                  id: `lB6RxS`
                }));
                return false;
              }
            }
          }
          throw Error(`guard fail`);
        } catch (t) {
          f(e);
          return false;
        }
      }, [e, t, n])
    };
  }
  var y;
  var b;
  var S;
  var T;
  function E() {
    return (E = t(() => {
      i.n();
      s.n();
      z();
      C();
      c();
      o.n();
      Ae();
      me();
      m();
      p();
      v();
      y = h();
      b = {
        characterGen: i.r,
        characterOutOfCredits: i.r,
        moodboard: i.r
      };
      S = {
        characterGen: `soul-character`,
        characterOutOfCredits: `out-of-credits-character`,
        moodboard: `access-moodboard`
      };
      T = {
        "soul-character": `characterGen`,
        "out-of-credits-train": `characterOutOfCredits`
      };
    }))();
  }
  n(e, {
    a: () => g,
    i: () => T,
    n: () => d,
    r: () => E,
    t: () => b
  });
});
e(`spech-product-definitions-GBmfXE8L`, e => {
  var i = r(`open-paywall-pE5xl-v4`);
  var a = r(`plans-trqRl5JV`);
  var o = r(`use-subscriptions-v2-query-2dgL8wPG`);
  function s(e, t) {
    return R.isEqualOrHigherPlans(e, d[t]);
  }
  function c(e) {
    (0, i.n)({
      reason: f[e]
    });
  }
  function l(e) {
    (0, o.o)();
    let {
      promise: t,
      isLoading: n
    } = I();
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
    return (m = t(() => {
      i.t();
      a.n();
      z();
      C();
      o.n();
      u = h();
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
  n(e, {
    a: () => l,
    i: () => d,
    n: () => s,
    r: () => p,
    t: () => m
  });
});
var K = r(`plan-type-helpers-5_bo2P-B`);
var je = r(`reason-registry-4ZFgliQc`);
var q = r(`plans-trqRl5JV`);
var Me = r(`video-model-plans-lVGgpFL9`);
var Ne = r(`video-use-case-plans-2Q9eWdLd`);
var Pe = r(`use-subscriptions-v2-query-2dgL8wPG`);
var Fe = r(`image-product-plans-zpb9SDk1`);
var J = r(`use-plan-pricing-details-zbZgy0g1`);
var Ie = r(`period-pinned-plans-PUnPe0Tn`);
var Y = r(`character-product-definitions-CZ7D0cJB`);
var X = r(`spech-product-definitions-GBmfXE8L`);
function Z(e) {
  return ze.includes(e);
}
var Q;
var Le;
var Re;
var ze;
function Be() {
  return (Be = t(() => {
    f();
    Q = g();
    Le = {
      "access-speak-hf": ``,
      "access-speak-hf-v2": ``,
      "access-speak-veo-preview": ``,
      "access-speak-veo-fast": ``,
      "access-speak-kling": ``,
      "access-ugc-nano-banana": ``,
      "access-nano-banana-animal": ``,
      "access-video-wan": ``,
      "access-video-wan-fast": ``,
      "access-video-wan2-5-video": <_Component id={`ovHS_a`} />,
      "access-image-wan2": <_Component id={`2uQCX9`} />,
      "out-of-credits-chat": <_Component id={`PF9RHg`} />,
      "rate-limit-chat": <_Component id={`PF9RHg`} />,
      "out-of-credits-topaz-image": <_Component id={`PF9RHg`} />,
      "rate-limit-topaz-image": <_Component id={`PF9RHg`} />,
      "rate-limit-avatar": <_Component id={`iFuXF-`} />,
      "rate-limit-video": <_Component id={`iFuXF-`} />,
      "rate-limit-image": <_Component id={`3GeStZ`} />,
      "rate-limit-train": <_Component id={`pszMjW`} />,
      "rate-limit-speech": <_Component id={`pszMjW`} />,
      "rate-limit-product-placement": <_Component id={`pszMjW`} />,
      "video-waiting-upsell": <_Component id={`CW1rk5`} />,
      "start-end-frame": <_Component id={`hpAr2p`} />,
      ads: <_Component id={`7WPU5j`} />,
      "first-generation": <_Component id={`CW1rk5`} />,
      fallback: <_Component id={`CW1rk5`} />,
      "minimal-basic-plan": <_Component id={`XGypWE`} />,
      "only-mcp-usage-on-trial": <_Component id={`SR6YIO`} />,
      "free-trial-model-requires-plan": <_Component id={`aJ3GQu`} />,
      "model-requires-plan": <_Component id={`IfeBY3`} />,
      "unlimited-requires-plan": <_Component id={`mun1lR`} />,
      "upgrade-header": <_Component id={`V4C6pk`} />,
      avatar: <_Component id={`Q6z2Jy`} />,
      speech: <_Component id={`Q6z2Jy`} />,
      "out-of-credits-video": <_Component id={`4hAWjO`} />,
      "out-of-credits-speech": <_Component id={`PF9RHg`} />,
      "out-of-credits-image": <_Component id={`PF9RHg`} />,
      "out-of-credits-avatar": <_Component id={`qdmDH0`} />,
      "out-of-credits-train": <_Component id={`CQk_95`} />,
      "out-of-credits-product-placement": <_Component id={`3hYguz`} />,
      "free-soul": <_Component id={`g2WKZE`} />,
      "image-waiting-upsell": <_Component id={`z3ys7R`} />,
      "access-image-multi-ref": <_Component id={`c75860`} />,
      "access-image-soul": <_Component id={`X_yaX9`} />,
      "access-image-gpt-image-2-5-flare": <_Component id={`X_yaX9`} />,
      "access-image-gpt-image-2-6": <_Component id={`X_yaX9`} />,
      "access-image-gpt-image-2-5-sunburst": <_Component id={`X_yaX9`} />,
      "access-image-gpt": <_Component id={`X_yaX9`} />,
      "access-image-kontext": <_Component id={`X_yaX9`} />,
      "access-image-grok-image": <_Component id={`X_yaX9`} />,
      "access-image-ideogram-4-5": <_Component id={`X_yaX9`} />,
      "access-image-ideogram-4-6": <_Component id={`X_yaX9`} />,
      "access-image-ideogram-4-5-precise-edit": <_Component id={`X_yaX9`} />,
      "access-image-ideogram-4-6-precise-edit": <_Component id={`X_yaX9`} />,
      "access-image-ideogram-vector": <_Component id={`X_yaX9`} />,
      "access-image-recraft-v4-1": <_Component id={`DOif3e`} />,
      "access-image-flux-3-image": <_Component id={`ajncSC`} />,
      "access-image-flux-3-1-image": <_Component id={`IdLtkR`} />,
      "access-canvas-ace": <_Component id={`X_yaX9`} />,
      "access-canvas-kontext": <_Component id={`X_yaX9`} />,
      "access-canvas-soul": <_Component id={`-e6gAN`} />,
      "access-upscale-topaz": <_Component id={`8n5YbE`} />,
      "access-draw-nano-banana": <_Component id={`UW9tSm`} />,
      "access-chat-gpt-5": ``,
      "access-app-default": ``,
      "soul-canvas": <_Component id={`-e6gAN`} />,
      "soul-character": <_Component id={`Lk8JkN`} />,
      "access-video-test": <_Component id={`MB9Qsi`} />,
      "access-video-hf-turbo": <_Component id={`SJf6X9`} />,
      "access-video-hf-standard": <_Component id={`M9wYs-`} />,
      "access-video-grok-v15": <_Component id={`ndLMp8`} />,
      "access-video-veo-3-fast": <_Component id={`MB9Qsi`} />,
      "access-video-veo-3-preview": <_Component id={`MB9Qsi`} />,
      "access-video-minimax": <_Component id={`MB9Qsi`} />,
      "access-video-minimax-unlimited": <_Component id={`W_cunr`} />,
      "access-video-instruct-veo": ``,
      "access-video-instruct-minimax": ``,
      "access-ugc-veo": <_Component id={`MB9Qsi`} />,
      "access-animate-default": <_Component id={`MB9Qsi`} />,
      "access-image-seedream-v5-pro": <_Component id={`8quOcU`} />,
      "access-image-seedream-5-0-flash": <_Component id={`_0yX39`} />,
      "access-image-seedream-5-5": <_Component id={`Ldyrr-`} />,
      "access-image-minimax-h3-image": <_Component id={`TExBFZ`} />,
      "access-image-kling-image-4-0": <_Component id={`ziXJY5`} />,
      "access-contests-submission-react": <_Component id={`te1ju4`} />,
      "access-contests-submission-comment-react": <_Component id={`UU1Fg6`} />,
      "access-community-feed-react": <_Component id={`2dfItg`} />,
      "seedance-2-0-business-upgrade": <_Component id={`-LVVEE`} />,
      "cinema-studio-3-business-upgrade": <_Component id={`-LVVEE`} />,
      "access-character-sheet": <_Component id={`ZtLEc0`} />
    };
    Re = [`access-image-soul`, `access-image-wan2`, `access-image-gpt`, `access-image-kontext`, `access-image-grok-image`, `access-image-ideogram-4-5`, `access-image-ideogram-4-6`, `access-image-ideogram-4-5-precise-edit`, `access-image-ideogram-4-6-precise-edit`, `access-image-ideogram-vector`, `access-image-recraft-v4-1`, `access-image-flux-3-image`, `access-image-flux-3-1-image`, `access-canvas-ace`, `access-canvas-kontext`, `access-canvas-soul`];
    ze = [`access-video-kling-3`, `access-unlimited-kling-3`];
  }))();
}
function Ve(e) {
  return Ue[e];
}
var He;
var Ue;
function We() {
  return (We = t(() => {
    q.n();
    z();
    C();
    Pe.n();
    h();
    He = {
      productPlacementGen: q.i
    };
    Ue = {
      ads: `productPlacementGen`
    };
  }))();
}
function Ge(e) {
  let t = (0, je.t)(e);
  if (t) {
    return t;
  }
  if (e === `access-fans-studio-dubbing`) {
    return [`ultimate`, `creator`, `plus`, `ultra`];
  }
  if (e === `access-fans-studio-clone-voice-rate-limit`) {
    return [`creator`, `ultra`];
  }
  if (e === `access-ugc-veo` || e === `access-video-minimax-unlimited` || e === `access-builder-free-gen` || e === `access-lipsync-studio` || e === `access-video-kling-v2-5-turbo-unlimited` || e === `access-unlimited-wan-2.5-speak` || e === `access-unlimited-wan-2.5` || e === `access-unlimited-bundle` || e === `access-unlimited-sora-enhance` || e === `access-premium-link-to-model`) {
    return [`ultimate`, `creator`, `plus`, `ultra`];
  }
  if (e === `access-unlimited-images`) {
    return [`pro`, `ultimate`, `creator`, `plus`, `ultra`];
  }
  if (e === `access-nano-banana-unlimited` || e === `access-video-seedance-2-0` || e === `minimum-pro-plan`) {
    return q.i;
  }
  if (e === `minimum-ultimate-plan` || e === `access-video-kling-unlimited`) {
    return q.a;
  }
  if (e in Je) {
    let t = Je[e];
    return Fe.n[t];
  }
  if (e in Ke) {
    let t = Ke[e];
    return [...Ne.n[t], `team`, `enterprise`];
  }
  if (e in qe) {
    let t = qe[e];
    return Me.r[t];
  }
  if (e in X.r) {
    let t = X.r[e];
    return X.i[t];
  }
  if (e in Y.i) {
    let t = (0, Y.n)(e);
    if (t) {
      return Y.t[t];
    } else {
      return q.r;
    }
  }
  if (e in Ue) {
    let t = Ve(e);
    if (t) {
      return He[t];
    } else {
      return q.r;
    }
  }
  return q.r;
}
var Ke;
var qe;
var Je;
function Ye() {
  return (Ye = t(() => {
    Fe.r();
    Me.t();
    Ne.t();
    q.n();
    Y.r();
    We();
    X.t();
    je.n();
    Ke = {
      "access-claudesfield": `claudesfield`,
      "start-end-frame": `videoStartEndFrame`,
      "video-waiting-upsell": `videoUpgrade`,
      "access-upscale-topaz": `upscale`,
      "access-video-instruct-veo": `veoInstructCanvas`,
      "access-video-instruct-minimax": `minimaxInstructCanvas`,
      "access-voice-clone": `voiceElement`,
      "access-link-to-ad": `linkToAd`
    };
    qe = {
      "access-video-hf-standard": `standard`,
      "access-video-hf-turbo": `turbo`,
      "access-video-veo-3-fast": `veo-3-fast`,
      "access-video-veo-3-preview": `veo-3-preview`,
      "access-wan2-2-animate-faceswap": `wan2-2-animate-faceswap`,
      "access-video-grok-v15": `grok_video_v15`
    };
    Je = {
      "access-image-soul": `imageSoul`,
      "access-image-gpt": `imageGpt`,
      "access-image-kontext": `imageKontext`,
      "access-image-grok-image": `imageGrokImage`,
      "access-image-ideogram-4-5": `imageIdeogram45`,
      "access-image-ideogram-4-6": `imageIdeogram46`,
      "access-image-ideogram-4-5-precise-edit": `imageIdeogram45PreciseEdit`,
      "access-image-ideogram-4-6-precise-edit": `imageIdeogram46PreciseEdit`,
      "access-image-ideogram-vector": `imageIdeogramVector`,
      "access-image-recraft-v4-1": `imageRecraftV41`,
      "access-image-flux-3-image": `imageFlux3Image`,
      "access-image-flux-3-1-image": `imageFlux31Image`,
      "access-image-gpt-image-2-5-flare": `imageGptImage2_5Flare`,
      "access-image-gpt-image-2-6": `imageGptImage2_6`,
      "access-image-gpt-image-2-5-sunburst": `imageGptImage2_5Sunburst`,
      "access-image-imagegen-2-0": `imageImagegen2_0`,
      "access-image-seedream-v5-pro": `imageSeedreamV5Pro`,
      "access-image-seedream-5-0-flash": `imageSeedreamV5Flash`,
      "access-image-seedream-5-5": `imageSeedreamV5_5`,
      "access-image-minimax-h3-image": `imageMinimaxH3Image`,
      "access-image-kling-image-4-0": `imageKling4Image`,
      "access-canvas-ace": `canvasAce`,
      "access-canvas-kontext": `canvasKontext`,
      "access-canvas-soul": `canvasSoul`,
      "image-waiting-upsell": `imageUpgrade`
    };
  }))();
}
function Xe(e, t) {
  let n = e.filter(e => !(0, K.u)(e.plan_type) || e.credits === 1000);
  if (t === `all`) {
    return n;
  }
  let r = e => e === `team` || e === `scale` || e === `enterprise`;
  let i = n.filter(e => !r(e.plan_type));
  let a = n.filter(e => r(e.plan_type));
  if (t === `individual`) {
    return i;
  } else {
    return a;
  }
}
function Ze(e, t, n) {
  if (!e || t === `team` || t === `all`) {
    return n;
  }
  let r = Ge(e);
  let i = Z(e) ? [...new Set([...r, `ultimate`, `creator`])] : r;
  if (n && n.length > 0) {
    i = i.filter(e => n.includes(e));
  }
  return i;
}
function Qe(e, t, n, r, i, a) {
  if (!e || !t || n === `team` || n === `all`) {
    return e;
  } else if (t === `access-unlimited-nano-banana-2`) {
    if (j(r == null ? `` : r, `creator`) || a) {
      return [];
    } else if (j(r == null ? `` : r, `ultimate`)) {
      return [`creator`];
    } else {
      return e.filter(e => j(e, `ultimate`) || j(e, `creator`));
    }
  } else if (Z(t)) {
    if (j(r == null ? `` : r, `creator`) || j(r == null ? `` : r, `ultimate`) && i === `annual`) {
      return [];
    } else {
      return e.filter(e => j(e, `ultimate`) || j(e, `creator`));
    }
  } else {
    return e;
  }
}
function $(e) {
  return (0, K.c)(e) || (0, K.i)(e);
}
function $e(e) {
  var t;
  if ((t = e.find(e => e.purchased && $(e.plan_type))) == null) {
    return null;
  } else {
    return t;
  }
}
function et(e, t, n) {
  let r = e ? L(e) : undefined;
  if (r && $(r)) {
    return {
      planType: r,
      billingPeriod: t
    };
  }
  let i = $e(n);
  if (i) {
    return {
      planType: L(i.plan_type),
      billingPeriod: i.billing_period
    };
  } else {
    return null;
  }
}
function tt(e, t, n, r, i, a, o) {
  var s;
  if (i) {
    return null;
  }
  let c = et(e, t, n);
  let l = c ? (0, J.t)(c.planType, (s = c.billingPeriod) == null ? `` : s) : null;
  let u = F(c == null ? undefined : c.billingPeriod);
  let d = e === `secret`;
  let f = d && F(t);
  let p = e => d && (0, K.l)(e.plan_type) || f && N(e.billing_period) ? false : l == null ? true : u && N(e.billing_period) ? false : (0, J.t)(L(e.plan_type), e.billing_period) > l;
  if (r === `team`) {
    if (l == null && !d) {
      return null;
    } else {
      return new Set(n.filter(p).map(e => e.id));
    }
  }
  if (!e || e === `free`) {
    if (l == null) {
      return null;
    } else {
      return new Set(n.filter(e => !$(e.plan_type) || p(e)).map(e => e.id));
    }
  }
  if (o) {
    return new Set(n.filter(e => ae(o) || $(e.plan_type) || j(e.plan_type, `plus`) || j(e.plan_type, `creator`) || j(e.plan_type, `max`)).map(e => e.id));
  }
  let m = L(e);
  let h = n.find(e => e.purchased);
  let g = a == null ? h == null ? undefined : h.credits : a;
  let _ = (0, J.n)(d ? e : m, t == null ? `` : t, g);
  let v = F(t) && !(0, Ie.i)(m);
  return new Set(n.filter(e => {
    var t;
    if ($(e.plan_type)) {
      return p(e);
    } else if (d || v && N(e.billing_period)) {
      return false;
    } else {
      return g != null && ((t = e.credits) == null ? 0 : t) > g || (0, J.n)(L(e.plan_type), e.billing_period, e.credits) > _;
    }
  }).map(e => e.id));
}
function nt(e, t, n) {
  let r = tt(e, t, n, `team`, false);
  return n.filter(e => (0, K.c)(e.plan_type) && (r == null || r.has(e.id)));
}
function rt(e, t, n, r) {
  return e.map(e => {
    var i;
    if (!j(e.planType, t) || e.billingPeriod !== n) {
      return e;
    }
    if (!e.planVariations || e.planVariations.length <= 1) {
      if (e.subscription.credits > r) {
        return e;
      } else {
        return null;
      }
    }
    let a = e.planVariations.filter(e => {
      var t;
      return ((t = e.credits) == null ? 0 : t) > r;
    });
    if (a.length === 0) {
      return null;
    }
    let o = a[0];
    return {
      ...e,
      planVariations: a,
      subscription: o,
      credits: o.credits,
      displayPrice: (i = o.final_price) == null ? o.amount : i
    };
  }).filter(e => e !== null);
}
function it() {
  return (it = t(() => {
    M();
    Ye();
    J.r();
    Be();
    T();
    Ie.r();
    K.t();
    le();
    A();
  }))();
}
export { rt as a, Ge as c, Be as d, Z as f, Qe as i, Ye as l, tt as n, Xe as o, Le as p, Ze as r, it as s, nt as t, Re as u };
//# debugId=5529d668-72ea-569c-99b2-56a89faa9c4e

//# chunkId=5529d668-72ea-569c-99b2-56a89faa9c4e