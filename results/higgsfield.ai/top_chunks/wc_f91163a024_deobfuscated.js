(function () {
  try {
    var e = typeof window != "undefined" ? window : typeof global != "undefined" ? global : typeof globalThis != "undefined" ? globalThis : typeof self != "undefined" ? self : {};
    var n = new e.Error().stack;
    if (n) {
      e._posthogChunkIds = e._posthogChunkIds || {};
      e._posthogChunkIds[n] = "996f8e0c-bb66-5eb2-be22-393a16b15076";
    }
  } catch (e) {}
})();
import { a as e, n as t, o as n, s as r } from "./1cba634f-ogOdE30g8Jc45kfx.js";
import { Mv as i, P_ as a, fh as o, jv as s, k_ as c, nv as l, op as u, sp as d, up as f } from "./1cba634f-X8NHJxf6ogQw4XqZ.js";
import { Cu as p, wu as m } from "./1cba634f-3JhlHu0MBt56hDOb.js";
import { MD as h, MN as g, _M as _, gH as v, pH as y, vM as b } from "./1cba634f-S_DkXK-NGwAinbux.js";
import { A_ as x, Bg as S, Bv as C, DR as w, Fg as T, IR as ee, Ig as E, Iv as D, Jg as te, Lv as O, N_ as k, Ng as A, OR as j, P_ as M, Pg as N, Qg as P, RR as F, RW as ne, Rv as I, Ug as re, VW as ie, Wg as ae, Zg as L, bR as oe, cW as se, fK as R, fk as ce, hK as le, k_ as ue, lW as de, mK as z, mk as fe, ny as B, pK as V, pk as pe, qg as me, ry as he, ty as H, yR as ge, zW as _e, zg as ve, zv as U } from "./1cba634f-kcmFw00ZefCfC4p4.js";
import { AT as ye, BT as be, Bo as W, LT as xe, MT as Se, NT as Ce, RT as G, aO as we, jT as Te, lp as Ee, oO as De, sO as Oe, up as ke, zo as Ae } from "./1cba634f-P9Z0-jxTPXBZpGdb.js";
import { n as je, r as Me } from "./1cba634f-Im76tNNol3mkCgVn.js";
import { O as Ne, t as K } from "./1cba634f-DnPwoLni4nWFMm7d.js";
import { I as Pe, L as Fe, P as Ie, b as Le, y as Re, z as ze } from "./1cba634f-U4YpN-3BKGqrQ0B6.js";
import { r as Be, t as Ve } from "./1cba634f-RqzjMNUMtVxWzLxY.js";
import { t as He } from "./1cba634f-Mxevvyva9x_cExoH.js";
import { k as Ue } from "./1cba634f-UW9sklASb-Uxd7CM.js";
import { bt as We, xt as Ge } from "./1cba634f-6g0t6BijUhqW9GFR.js";
import { Cn as Ke, Dn as qe, Fn as Je, Gn as Ye, Ln as Xe, Nn as Ze, Tn as Qe, Un as $e, Vn as et, _n as tt, an as nt, dn as rt, hn as it, jn as at, kn as ot, ln as st, pn as ct, qn as lt, rn as ut, sn as dt, tn as ft, xn as pt, yn as mt, zn as ht } from "./1cba634f-0lM57EEBrlMIxfxF.js";
import { At as gt, Bt as _t, Ct as vt, Dt as yt, Et as bt, Ft as xt, Ht as St, It as Ct, Lt as wt, Mt as Tt, Nt as Et, Ot as Dt, Pt as Ot, Rt as kt, St as At, Tt as jt, Vt as Mt, _t as Nt, bt as Pt, gt as Ft, ht as It, jt as Lt, kt as Rt, mt as zt, pt as Bt, vt as Vt, wt as Ht, xt as Ut, yt as Wt, zt as Gt } from "./1cba634f-rYxyzpb3t3Sj911B.js";
import { D as Kt, F as qt, N as Jt, T as Yt, j as Xt, k as Zt } from "./1cba634f-fpjdNaHq64SDEFIy.js";
e(`unlim-bundle-job-set-types-fnqJHagz`, e => {
  function r(e) {
    var t;
    if ((t = o[e]) == null) {
      return e;
    } else {
      return t;
    }
  }
  function i(e) {
    return a[e];
  }
  var a;
  var o;
  function s() {
    return (s = t(() => {
      z();
      a = {
        [R.NANO_BANANA_2]: R.NANO_BANANA_PRO_UNLIMITED,
        [R.GPT_IMAGE_2]: R.GPT_IMAGE_2_UNLIMITED,
        [R.KLING_3_0]: R.KLING_3_UNLIMITED
      };
      o = {
        [R.NANO_BANANA_PRO_UNLIMITED]: R.NANO_BANANA_2,
        [R.GPT_IMAGE_2_UNLIMITED]: R.GPT_IMAGE_2,
        [R.KLING_3_UNLIMITED]: R.KLING_3_0
      };
    }))();
  }
  n(e, {
    i: () => s,
    n: () => r,
    r: () => i,
    t: () => a
  });
});
e(`cinematic-studio-version-types-e8ArrmVx`, e => {
  var r;
  function i() {
    return (i = t(() => {
      r = function (e) {
        e.V2 = `v2`;
        e.V2_5 = `v2.5`;
        e.V3 = `v3`;
        e.V3_5 = `v3.5`;
        e.V4 = `v4`;
        return e;
      }({});
    }))();
  }
  n(e, {
    n: () => i,
    t: () => r
  });
});
e(`dev-image-models.stub-ga1wt_93`, e => {
  function r(e) {
    return false;
  }
  function i(e) {}
  var a;
  function o() {
    return (o = t(() => {
      a = [];
    }))();
  }
  n(e, {
    i: () => i,
    n: () => o,
    r: () => r,
    t: () => a
  });
});
e(`dev-video-models.stub-93jwm8de`, e => {
  function r(e) {
    return false;
  }
  function i(e) {
    return null;
  }
  var a;
  function o() {
    return (o = t(() => {
      a = [];
    }))();
  }
  n(e, {
    i: () => i,
    n: () => o,
    r: () => r,
    t: () => a
  });
});
e(`image-job-feed-CUSWy5Nd`, e => {
  function r(e) {
    if (e) {
      return a;
    } else {
      return [...a, R.CINEMATIC_STUDIO_IMAGE_3D];
    }
  }
  var i;
  var a;
  function o() {
    return (o = t(() => {
      z();
      y();
      i = {
        [R.VIRAL_HUB_RENDERED_IMAGE]: true,
        text2image_soul: true,
        text2image_soul_v2: true,
        soul_cinematic: true,
        soul_cinema_1_5: true,
        soul_cinema_1_5_serega: true,
        text2image: true,
        text2image_gpt: true,
        flux_kontext: true,
        canvas: true,
        canvas_soul: true,
        wan2_2_image: true,
        seedream: true,
        nano_banana: true,
        nano_banana_animal: true,
        keyframes_faceswap: true,
        nano_banana_2: true,
        nano_banana_flash: true,
        nano_banana_2_lite: true,
        nano_banana_2_1: true,
        nano_banana_3: true,
        qwen_camera_control: true,
        viral_transform_image: true,
        text2keyframes: false,
        flux_2: true,
        game_dump: true,
        nano_banana_2_ai_stylist: true,
        ai_influencer: true,
        ai_influencer_sheet: true,
        kling_omni_image: true,
        z_image: true,
        headshot: true,
        outpaint: true,
        seedream_v4_5: true,
        seedream_v5_lite: true,
        seedream_v5_pro: true,
        seedream_5_0_flash: true,
        seedream_5_5: true,
        minimax_h3_image: true,
        kling_image_4_0: true,
        nano_banana_2_relight: true,
        nano_banana_2_upscale: true,
        nano_banana_2_shots: true,
        nano_banana_2_zooms: true,
        cinematic_studio_image: true,
        cinematic_studio_2_5: true,
        cinematic_studio_2_5_edit: true,
        openai_hazel: true,
        openai_hazel_mini: true,
        grok_image: true,
        grok_image_2_0: true,
        flux_3_image: true,
        flux_3_1_image: true,
        ideogram_4_5: true,
        ideogram_4_6: true,
        ideogram_4_5_precise_edit: true,
        ideogram_4_6_precise_edit: true,
        ideogram_vector: true,
        [R.RECRAFT_V4_1]: true,
        [R.RECRAFT_V4_STYLES]: true,
        imagegen_2_0: true,
        gpt_image_2_5: true,
        gpt_image_2_6: true,
        gpt_image_2_6_flare: true,
        gpt_image_2: true,
        [R.GPT_IMAGE_2_UNLIMITED]: true,
        [R.NANO_BANANA_PRO_UNLIMITED]: true,
        next_shots: false,
        character_swap_v2: true,
        nano_banana_2_skin_enhancer: true,
        cinematic_studio_image_grid: true,
        cinematic_studio_image_3d_recomposition: true,
        topaz_image: true,
        [R.BYTEDANCE_IMAGE_UPSCALE]: true,
        image_auto: true,
        soul_cast: true,
        soul_location: true,
        bd_studio_soul_cast: false,
        bd_studio_soul_location: false,
        soul_cinema_studio: true,
        cinematic_studio_soul_cast: true,
        cinematic_studio_soul_location: true,
        cinematic_studio_3_0_image_edit: true,
        character_sheet: true,
        character_sheet_vibe: true,
        autosprite: true,
        image_background_remover: !v,
        flux_2_pro_outpaint: !v,
        [V]: false,
        [R.MS_IMAGE]: false,
        marketing_studio_image: true
      };
      a = Object.entries(i).filter(([, e]) => e).map(([e]) => e);
    }))();
  }
  n(e, {
    n: () => o,
    r: () => a,
    t: () => r
  });
});
e(`enabled-b-uMUscE`, e => {
  var r;
  function i() {
    return (i = t(() => {
      y();
      r = !v;
    }))();
  }
  n(e, {
    n: () => i,
    t: () => r
  });
});
e(`get-elements-if-available-stmoT1wj`, e => {
  function r(e, ...t) {
    if (e) {
      if (t == null) {
        return [];
      } else {
        return t;
      }
    } else {
      return [];
    }
  }
  function i() {
    return (i = t(() => {}))();
  }
  n(e, {
    n: () => i,
    t: () => r
  });
});
e(`video-job-by-feed-Er66d8jd`, e => {
  var i = r(`enabled-b-uMUscE`);
  var a = r(`get-elements-if-available-stmoT1wj`);
  var o;
  var s;
  function c() {
    return (c = t(() => {
      z();
      o = {
        [R.KLING_OMNI_FLF]: true,
        [R.KLING_OMNI_IMAGE_REFERENCE]: true,
        [R.KLING_VIDEO_REFERENCE]: true,
        [R.KLING_VIDEO_EDIT]: true
      };
      s = Object.keys(o);
    }))();
  }
  function l(e) {
    return p[e];
  }
  function u(e) {
    return p[`avatar-feed`].includes(e.type);
  }
  function d(e) {
    return p[`video-feed`].includes(e.type);
  }
  function f(e) {
    if (u(e)) {
      return `avatar-feed`;
    } else if (d(e)) {
      return `video-feed`;
    } else {
      return `image`;
    }
  }
  var p;
  function m() {
    return (m = t(() => {
      c();
      z();
      i.n();
      p = {
        "video-feed": [R.VIDEO_CHARACTER_ASSET, `image2video`, `image2video_mix`, `veo3`, `minimax_hailuo`, `seedance`, `wan2_2_video`, `kling`, `concat_videos`, `wan2_2_animate`, `wan2_2_animate_v2`, `wan2_5_video`, R.VEO3_1_VIDEO, `sora2_video`, R.SORA2_ENHANCER, R.SORA2_UPSCALE, R.TOPAZ_VIDEO, R.BYTEDANCE_VIDEO_UPSCALE, R.FLUX_VIDEO_UPSCALE, R.DEPTH_ANYTHING_VIDEO, R.SAM_3_VIDEO, R.FPS_BOOST, R.TOPAZ_HYPERION_2_5, R.WAN2_2_ANIMATE_V3, R.WAN2_2_ANIMATE_FACESWAP, R.WAN2_2_ANIMATE_REVOICE, R.KLING_TRANSITION, R.VIRAL_TRANSFORM_VIDEO, R.STICKER_MATCHCUT, R.OUTFIT_MATCHCUT, R.BEAT_FIT, R.KLING_OMNI_FLF, R.KLING_OMNI_IMAGE_REFERENCE, R.KLING_2_6, R.VIDEO_WAN_26, R.VIDEO_WAN_27, R.CINEMATIC_STUDIO_VIDEO, R.CINEMATIC_STUDIO_VIDEO_V2, R.SEEDANCE_1_5, ...s, R.KLING_2_6_MOTION_CONTROL, R.KLING_3_MOTION_CONTROL, R.AD_MULTIPLIER, R.AD_MULTIPLIER_V2, R.AI_REELS, R.AI_REELS_RESULT, R.MUSIC_CARDS, R.DRAMAS, R.RESTYLE, R.AI_INFLUENCER_MOTION_CONTROL, R.AI_INFLUENCER_REPLACE_OBJECT, R.AI_INFLUENCER_RESTYLE, R.HF_EVOLUTION, R.INTONE, R.KATANA, R.WHAT_IF, R.HF_MULT_MOTION_CONTROL, R.HF_MULT_MOTION_CONTROL_FLASH, R.HF_MULT_REPLACE_OBJECT_FLASH, R.AI_INFLUENCER_MOTION_CONTROL_FLASH, R.AI_INFLUENCER_REPLACE_OBJECT_FLASH, R.HF_MULT_REPLACE_OBJECT, R.SCENE_SWITCH, R.GROK_VIDEO, R.GROK_VIDEO_V15, R.GROK_VIDEO_V15_LITE, R.GROK_VIDEO_EDIT, R.KLING_3_0, R.KLING_3_UNLIMITED, R.KLING_3_0_TURBO, R.KLING_4_0, R.KLING_4_0_FLASH, R.KLING_O3_FLF, R.KLING_O3_IMAGE_REFERENCE, R.SEEDANCE_1_5, R.VIDEO_TRANSLATION, R.VIDEO_VOICE_CHANGE, R.CINEMATIC_STUDIO_VIDEO_V3, R.CINEMATIC_STUDIO_3_0, R.CINEMATIC_STUDIO_VIDEO_V3_5, ...(0, a.t)(true, R.CINEMATIC_STUDIO_VIDEO_V4_0), R.CINEMATIC_VIDEO_RELIGHT, R.CINEMATIC_VIDEO_INPAINT, R.VIDEOSHOP_RELIGHT, R.VIDEOSHOP_EDIT, R.VIDEOSHOP_CAMERA_MOVE, R.VIDEOSHOP_GENJUTSU, R.CAMEO, R.DRAW_TO_VIDEO, R.CINEMATIC_VIDEO_EDITOR, R.VIDEO_SCENE_EDIT, R.SEEDANCE_2_0, R.SEEDANCE_2_0_MINI, R.SEEDANCE_2_5, R.SEEDANCE_2_5_KLING_UPSCALE, R.SEEDANCE_2_5_FLASH, R.SEEDANCE_2_UNLIMITED, R.SEEDANCE_UNLIMITED, R.SEEDANCE_MINI_UNLIMITED, R.REFRAME, R.VEO3_1_LITE, R.GEMINI_OMNI, R.GEMINI_OMNI_FLASH_1_1, R.GEMINI_OMNI_FLASH_1_2, R.HAPPY_HORSE_VIDEO, R.MINIMAX_H3, R.MINIMAX_H3_MAX, R.MINIMAX_H3_HIGHSPEED, R.MINIMAX_H3_LITE, R.FLUX_3_1_VIDEO, R.FLUX_3_VIDEO, R.FLUX_3_VIDEO_EDIT, R.VIDEO_WAN_27, R.VIDEO_WAN_30, R.VIDEO_WAN_30_PRIME, R.MAGI_2, R.VIDEO_HAPPY_WAN, R.VIDEO_HAPPY_WAN_PRIME, R.HIGGSFIELD_WONDER, R.HIGGSFIELD_WONDER_LITE, R.HAPPY_WONDER, R.VIDEO_MODEL_PREVIEW, R.GEMINI_OMNI, R.VIRAL_HUB_VIDEO, R.VIRAL_HUB_RENDERED_VIDEO],
        "library-feed": [`image2video`, `image2video_mix`, `image2video_extend`],
        "avatar-feed": [`image2video_extend`, `veo3_speak`, `image2video_extend_v2`, `kling_speak`, `sync_so`, `kling_lipsync`, `infinite_talk`, `wan2_5_speak`, R.KLING_2_6_LIPSYNC]
      };
    }))();
  }
  n(e, {
    a: () => d,
    c: () => s,
    i: () => u,
    n: () => l,
    o: () => p,
    r: () => m,
    s: () => c,
    t: () => f
  });
});
e(`feed-job-types-80S9fzxX`, e => {
  var i = r(`unlim-bundle-job-set-types-fnqJHagz`);
  var a = r(`cinematic-studio-version-types-e8ArrmVx`);
  var o = r(`dev-image-models.stub-ga1wt_93`);
  var s = r(`dev-video-models.stub-93jwm8de`);
  var c = r(`image-job-feed-CUSWy5Nd`);
  var l = r(`video-job-by-feed-Er66d8jd`);
  function u(e, t) {
    return !!p[e][t];
  }
  function d(e) {
    return m.filter(t => !u(e, t));
  }
  var f;
  var p;
  var m;
  function h() {
    return (h = t(() => {
      z();
      f = {
        [R.NANO_BANANA_2_SHOTS]: true,
        [R.NANO_BANANA_2_UPSCALE]: true,
        [R.NEXT_SHOTS]: true,
        [R.CINEMATIC_STUDIO_IMAGE_3D]: true,
        [R.CINEMATIC_STUDIO_IMAGE_3D_RECOMPOSITION]: true,
        [R.CINEMATIC_STUDIO_IMAGE_GRID]: true
      };
      p = {
        v2: {},
        "v2.5": {},
        v3: f,
        "v3.5": f,
        v4: f
      };
      m = [R.CINEMATIC_STUDIO_IMAGE, R.CINEMATIC_STUDIO_IMAGE_2_5, R.CINEMATIC_STUDIO_IMAGE_GRID, R.QWEN_CAMERA_CONTROL, R.NANO_BANANA_2_RELIGHT, R.CAST_BUILDER, R.SOUL_LOCATION, R.SOUL_CINEMATIC, R.TOPAZ_IMAGE, R.SKIN_ENHANCER, R.CINEMATIC_STUDIO_2_5_EDIT, R.CINEMATIC_STUDIO_3_0_IMAGE_EDIT, R.SOUL_CINEMA_STUDIO, R.CINEMATIC_STUDIO_SOUL_CAST, R.CINEMATIC_STUDIO_SOUL_LOCATION, R.NANO_BANANA_2_SHOTS, R.NANO_BANANA_2_UPSCALE, R.NEXT_SHOTS, R.CINEMATIC_STUDIO_IMAGE_3D, R.CINEMATIC_STUDIO_IMAGE_3D_RECOMPOSITION];
    }))();
  }
  function g(e) {
    let t = (0, i.r)(e);
    if (t) {
      return [e, t];
    } else {
      return [e];
    }
  }
  function _(e, t) {
    let n = t[e];
    if (n) {
      return [...n];
    }
    let r = we(e, `image-form`);
    if (r) {
      return g(r);
    } else {
      return [];
    }
  }
  function v(...e) {
    return [...new Set(e.flat())];
  }
  function y(e) {
    if (e === `image`) {
      return [...T];
    } else if (e === `video`) {
      return [...E];
    } else {
      return [...D];
    }
  }
  var b;
  var x;
  var S;
  var C;
  var w;
  var T;
  var ee;
  var E;
  var D;
  function te() {
    return (te = t(() => {
      Me();
      Oe();
      i.i();
      z();
      ze();
      b = new Set([`face_swap`, `character_swap`]);
      x = {
        marketing_studio_image: [R.MARKETING_STUDIO_2_IMAGE],
        imagegen_2_0: [R.IMAGEGEN_2_0, R.GPT_IMAGE_2_UNLIMITED],
        multi: [R.FLUX_KONTEXT]
      };
      S = new Set([R.BEAT_FIT, R.CINEMATIC_STUDIO_3_0, R.KLING_TRANSITION, R.STICKER_MATCHCUT, R.VIDEO_MODEL_PREVIEW, R.VIRAL_TRANSFORM_VIDEO, R.WAN2_2_ANIMATE, R.WAN2_2_ANIMATE_FACESWAP, R.WAN2_2_ANIMATE_REVOICE, R.WAN2_2_ANIMATE_V2, R.WAN2_2_ANIMATE_V3, R.WAN2_2_SPEAK]);
      C = [R.MARKETING_STUDIO_V2_VIDEO];
      w = [R.TEXT2IMAGE_GPT];
      T = v(Pe, w, je.flatMap(e => e.children).filter(e => !b.has(e.id)).flatMap(e => _(e.id, x)));
      ee = [R.SORA2_VIDEO];
      E = v(Fe, ee, C, De().filter(e => !S.has(e)).flatMap(g));
      D = v(T, E);
    }))();
  }
  function O(e) {
    return e === R.MARKETING_STUDIO || e === `marketing_storyboard` || e === R.MS_IMAGE;
  }
  var k;
  var A;
  var j;
  var M;
  var N;
  var P;
  var F;
  var I;
  var re;
  var ae;
  var L;
  var oe;
  var se;
  var ce;
  function le() {
    return (le = t(() => {
      h();
      a.n();
      o.n();
      s.n();
      z();
      ie();
      Ne();
      c.n();
      te();
      l.r();
      k = [R.CINEMATIC_STUDIO_VIDEO, R.CINEMATIC_STUDIO_VIDEO_V2, R.VIDEO_TRANSLATION, R.VIDEO_VOICE_CHANGE, R.CINEMATIC_STUDIO_VIDEO_V3, R.CINEMATIC_STUDIO_VIDEO_V3_5, R.CINEMATIC_STUDIO_VIDEO_V4_0, R.CINEMATIC_STUDIO_3_0, R.SEEDANCE_2_0];
      A = [R.TEXT2SPEECH_V2, R.ELEVENLABS_V4, R.ELEVENLABS_V4_TURBO, R.QWEN_AUDIO_TTS, R.SEED_AUDIO, R.SEED_AUDIO_1_5, R.VIDEO_TRANSLATION, R.VIDEO_VOICE_CHANGE];
      j = [R.TEXT2SPEECH_V2, R.ELEVENLABS_V4, R.ELEVENLABS_V4_TURBO, R.QWEN_AUDIO_TTS, R.SEED_AUDIO, R.SEED_AUDIO_1_5];
      M = [R.VIDEO_VOICE_CHANGE];
      N = [R.VIDEO_TRANSLATION];
      P = [...new Set([...(0, c.t)(false), ...T, ...o.t])];
      F = [...new Set([...(0, l.n)(`video-feed`), ...E, ...s.t, R.VIDEO_EXPLAINER])];
      I = {
        [R.TEXT2SPEECH_V2]: K.CinematicAudioTts,
        [R.ELEVENLABS_V4]: K.CinematicAudioTts,
        [R.ELEVENLABS_V4_TURBO]: K.CinematicAudioTts,
        [R.QWEN_AUDIO_TTS]: K.CinematicAudioTts,
        [R.SEED_AUDIO]: K.CinematicAudioTts,
        [R.SEED_AUDIO_1_5]: K.CinematicAudioTts,
        [R.VIDEO_VOICE_CHANGE]: K.CinematicAudioVc,
        [R.VIDEO_TRANSLATION]: K.CinematicAudioDub
      };
      re = {
        [R.TEXT2SPEECH_V2]: K.CinematicAudioTtsLiked,
        [R.ELEVENLABS_V4]: K.CinematicAudioTtsLiked,
        [R.ELEVENLABS_V4_TURBO]: K.CinematicAudioTtsLiked,
        [R.QWEN_AUDIO_TTS]: K.CinematicAudioTtsLiked,
        [R.SEED_AUDIO]: K.CinematicAudioTtsLiked,
        [R.SEED_AUDIO_1_5]: K.CinematicAudioTtsLiked,
        [R.VIDEO_VOICE_CHANGE]: K.CinematicAudioVcLiked,
        [R.VIDEO_TRANSLATION]: K.CinematicAudioDubLiked
      };
      ae = [...new Set([...(0, c.t)(true), ...d(a.t.V2_5), ...T])];
      L = [...new Set([...(0, l.n)(`video-feed`), ...E, R.VIRAL_HUB_VIDEO, R.MIXED_MEDIA, R.KLING_VIDEO_EDIT, R.KLING_VIDEO_REFERENCE, R.GROK_VIDEO_EDIT, R.FLUX_3_VIDEO_EDIT, R.KLING_2_6_MOTION_CONTROL])];
      oe = (0, l.n)(`avatar-feed`);
      se = [...new Set([...ae, ...L, R.VIDEO_EXPLAINER, ...D, ...oe])];
      ce = {
        [K.All]: [...new Set([...P, ...F, ...A])],
        [K.Video]: F,
        [K.VideoEdit]: [R.KLING_VIDEO_EDIT, R.KLING_VIDEO_REFERENCE, R.GROK_VIDEO_EDIT, R.FLUX_3_VIDEO_EDIT, R.KLING_2_6_MOTION_CONTROL, R.KLING_3_MOTION_CONTROL],
        [K.Image]: P,
        [K.CinematicAll]: [...d(a.t.V2_5), ...k, R.TEXT2SPEECH_V2, R.ELEVENLABS_V4, R.ELEVENLABS_V4_TURBO, R.QWEN_AUDIO_TTS],
        [K.CinematicImage]: d(a.t.V2_5),
        [K.CinematicVideo]: [...k, R.VIDEO_TRANSLATION, R.VIDEO_VOICE_CHANGE],
        [K.CinematicImageLiked]: d(a.t.V2_5),
        [K.CinematicVideoLiked]: k,
        [K.MixedMedia]: [R.MIXED_MEDIA, R.MIXED_MEDIA_PREVIEW],
        [K.MixedMediaFull]: [R.MIXED_MEDIA],
        [K.ReelsStudio]: [R.REELS_STUDIO],
        [K.ViralHub]: [R.VIRAL_HUB_VIDEO, R.VIRAL_HUB_RENDERED_IMAGE, R.VIRAL_HUB_RENDERED_VIDEO],
        [K.VideoExplainer]: [R.VIDEO_EXPLAINER],
        [K.AiInfluencer]: [R.AI_INFLUENCER],
        [K.AiInfluencerSheet]: [R.AI_INFLUENCER_MOTION_CONTROL_FLASH, R.AI_INFLUENCER_REPLACE_OBJECT_FLASH, R.AI_INFLUENCER_SHEET, R.AI_INFLUENCER_MOTION_CONTROL, R.AI_INFLUENCER_REPLACE_OBJECT, R.AI_INFLUENCER_RESTYLE],
        [K.AssetsPanelImages]: [...new Set([...ne, ...T])],
        [K.AssetsPanelVideos]: [...new Set([..._e, ...E])],
        [K.CinematicCompose]: d(a.t.V2_5).concat(k),
        [K.CinematicComposeLiked]: d(a.t.V2_5).concat(k),
        [K.CinematicAudio]: A,
        [K.CinematicAudioLiked]: A,
        [K.CinematicAudioTts]: j,
        [K.CinematicAudioVc]: M,
        [K.CinematicAudioDub]: N,
        [K.CinematicAudioTtsLiked]: j,
        [K.CinematicAudioVcLiked]: M,
        [K.CinematicAudioDubLiked]: N,
        [K.CinematicCast]: [R.CAST_BUILDER],
        [K.CinematicCastLiked]: [R.CAST_BUILDER],
        [K.LibraryAll]: se,
        [K.LibraryImage]: ae,
        [K.LibraryVideo]: L,
        [K.LibraryLipsync]: oe,
        [K.LibraryAudio]: A,
        [K.IpScoring]: [R.IP_DETECTION],
        [K.Claudesfield]: [R.SEEDANCE_2_0, R.SEEDANCE_2_UNLIMITED, ...(0, c.t)(false), `imagegen_2_0`, R.GPT_IMAGE_2, R.GPT_IMAGE_2_UNLIMITED, ...(0, l.n)(`video-feed`), R.MIXED_MEDIA, R.VIDEO_WAN_26, R.KLING_VIDEO_EDIT, R.KLING_VIDEO_REFERENCE, R.GROK_VIDEO_EDIT, R.FLUX_3_VIDEO_EDIT, R.KLING_2_6_MOTION_CONTROL],
        [K.MarketingStudio]: [...D],
        [K.MarketingStudioLiked]: [...D],
        [K.MarketingStudioVideo]: [R.MARKETING_STUDIO, R.VIDEO_TRANSLATION, R.VIDEO_VOICE_CHANGE],
        [K.MarketingStudioVideoLiked]: [R.MARKETING_STUDIO, R.VIDEO_TRANSLATION, R.VIDEO_VOICE_CHANGE],
        [K.MarketingStudioStoryboard]: [V, R.VIDEO_TRANSLATION, R.VIDEO_VOICE_CHANGE],
        [K.MarketingStudioStoryboardLiked]: [V, R.VIDEO_TRANSLATION, R.VIDEO_VOICE_CHANGE],
        [K.MarketingStudioImage]: [R.MS_IMAGE],
        [K.MarketingStudioImageLiked]: [R.MS_IMAGE]
      };
    }))();
  }
  n(e, {
    a: () => ce,
    i: () => O,
    n: () => re,
    o: () => y,
    r: () => le,
    s: () => te,
    t: () => I
  });
});
e(`config-xa7JEzuI`, e => {
  function r(e) {
    let t = e.trim().length;
    if (t) {
      return Math.min(Math.max(Math.ceil(t / 15), 1), 120) * i;
    } else {
      return null;
    }
  }
  var i;
  var a;
  var o;
  var s;
  function c() {
    return (c = t(() => {
      i = 0.1;
      a = 2048;
      o = [8000, 16000, 24000, 32000, 44100, 48000];
      s = {
        id: `seed_audio`,
        label: `Seed Audio 1.0`,
        description: `Multi-speaker scenes with speech and ambience`,
        descriptionMsg: {
          id: `MEQZfQ`
        },
        logo: `https://static.higgsfield.ai/public/speech/seed-speech.svg`
      };
    }))();
  }
  n(e, {
    a: () => r,
    i: () => o,
    n: () => a,
    o: () => c,
    r: () => s,
    t: () => i
  });
});
e(`family-04zgABBW`, e => {
  var i = r(`config-xa7JEzuI`);
  function a(e) {
    return Object.hasOwn(h, e);
  }
  function o(e) {
    return e === `seed_audio_1_5`;
  }
  function s(e) {
    if (a(e)) {
      return h[e];
    } else {
      return null;
    }
  }
  function c(e) {
    var t;
    var n;
    if ((t = (n = s(e)) == null ? undefined : n.maxReferences) == null) {
      return h.seed_audio.maxReferences;
    } else {
      return t;
    }
  }
  function l(e, t) {
    var n;
    var r;
    if (((n = (r = s(e)) == null ? undefined : r.voiceTakesFirstAudioSlot) == null || n) && t > 0) {
      return 1;
    } else {
      return 0;
    }
  }
  function u(e, {
    min: t,
    max: n
  }) {
    return e >= t && e <= n;
  }
  function d(e) {
    var t;
    let {
      durationSec: n,
      formats: r
    } = ((t = s(e)) == null ? h.seed_audio : t).referenceAudio;
    return {
      durationSec: n,
      formats: r,
      contentTypes: r.flatMap(e => [...g[e]])
    };
  }
  function f(e) {
    return e === R.SEED_AUDIO || e === R.SEED_AUDIO_1_5;
  }
  function p(e, t) {
    var n;
    let r = (n = s(e)) == null ? undefined : n.opusSampleRate;
    if (t === `ogg_opus` && r) {
      return [r];
    } else {
      return i.i;
    }
  }
  function m(e, t, n) {
    let r = p(e, t);
    if (r.includes(n)) {
      return n;
    } else {
      return r[0];
    }
  }
  var h;
  var g;
  function _() {
    return (_ = t(() => {
      z();
      i.o();
      h = {
        seed_audio: {
          jobSetType: R.SEED_AUDIO,
          maxReferences: 3,
          allowsImage: true,
          allowsVideo: false,
          videoDurationSec: null,
          referenceAudio: {
            durationSec: {
              min: 0,
              max: 30
            },
            formats: [`wav`, `mp3`, `ogg_opus`, `pcm`]
          },
          hasMoodAndExpression: true,
          opusSampleRate: null,
          voiceTakesFirstAudioSlot: true
        },
        seed_audio_1_5: {
          jobSetType: R.SEED_AUDIO_1_5,
          maxReferences: 6,
          allowsImage: false,
          allowsVideo: true,
          videoDurationSec: {
            min: 4,
            max: 360
          },
          referenceAudio: {
            durationSec: {
              min: 2,
              max: 30
            },
            formats: [`wav`, `mp3`]
          },
          hasMoodAndExpression: false,
          opusSampleRate: 48000,
          voiceTakesFirstAudioSlot: false
        }
      };
      g = {
        wav: [`audio/wav`],
        mp3: [`audio/mpeg`, `audio/mp3`],
        ogg_opus: [`audio/ogg`],
        pcm: []
      };
    }))();
  }
  n(e, {
    a: () => l,
    c: () => _,
    d: () => a,
    f: () => u,
    i: () => p,
    l: () => o,
    n: () => m,
    o: () => d,
    r: () => s,
    s: () => c,
    t: () => h,
    u: () => f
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
e(`cinematic-form-job-types-qFMaog4s`, e => {
  function r(e) {
    return s.has(e);
  }
  function i(e) {
    return c.has(e);
  }
  function a(e) {
    return r(e) || i(e);
  }
  function o(e) {
    return a(e) && !l.has(e);
  }
  var s;
  var c;
  var l;
  function u() {
    return (u = t(() => {
      z();
      s = new Set([R.CINEMATIC_STUDIO_IMAGE, R.CINEMATIC_STUDIO_IMAGE_GRID, R.CINEMATIC_STUDIO_IMAGE_2_5, R.CINEMATIC_STUDIO_2_5_EDIT, R.SOUL_CINEMATIC, R.SOUL_CINEMA_STUDIO, R.CINEMATIC_STUDIO_SOUL_CAST, R.CINEMATIC_STUDIO_SOUL_LOCATION, R.CINEMATIC_STUDIO_3_0_IMAGE_EDIT, R.CAST_BUILDER, R.SOUL_LOCATION, R.BD_STUDIO_SOUL_CAST, R.BD_STUDIO_SOUL_LOCATION]);
      c = new Set([R.CINEMATIC_STUDIO_VIDEO, R.CINEMATIC_STUDIO_VIDEO_V2, R.CINEMATIC_STUDIO_VIDEO_V3, R.CINEMATIC_STUDIO_VIDEO_V3_5, R.CINEMATIC_STUDIO_VIDEO_V4_0, R.BD_STUDIO_KLING, R.BD_STUDIO_SORA2]);
      l = new Set([R.SOUL_CINEMATIC]);
    }))();
  }
  n(e, {
    a: () => i,
    i: () => o,
    n: () => r,
    r: () => a,
    t: () => u
  });
});
e(`marketing-params-builder-12C6IOTe`, e => {
  function r(e, t) {
    for (let n of e) {
      if (n.storeKey === t && !n.subcategories) {
        return {
          parent: null,
          category: n
        };
      }
      if (n.subcategories) {
        let e = n.subcategories.find(e => e.storeKey === t);
        if (e) {
          return {
            parent: n,
            category: e
          };
        }
      }
    }
    return null;
  }
  function i(e, t) {
    var n;
    var i;
    var o;
    let s = r(a, e);
    let c = s == null ? undefined : s.category;
    let l = (n = s == null || (i = s.parent) == null ? undefined : i.label) == null ? c == null ? undefined : c.label : n;
    if (e === `format`) {
      for (let e of a) {
        var u;
        var d;
        if (e.storeKey !== `format`) {
          continue;
        }
        let n = (u = e.items) == null ? undefined : u.find(e => e.key === t);
        if (n) {
          return {
            label: n.labelMsg ? p._(n.labelMsg) : n.label,
            imageSrc: n.imageSrc,
            categoryLabel: e.label
          };
        }
        for (let n of (d = e.subcategories) == null ? [] : d) {
          var f;
          let r = (f = n.items) == null ? undefined : f.find(e => e.key === t);
          if (r) {
            return {
              label: r.labelMsg ? p._(r.labelMsg) : r.label,
              imageSrc: r.imageSrc,
              categoryLabel: e.label
            };
          }
        }
      }
    }
    let m = c == null || (o = c.items) == null ? undefined : o.find(e => e.key === t);
    if (m) {
      return {
        label: m.labelMsg ? p._(m.labelMsg) : m.label,
        imageSrc: m.imageSrc,
        categoryLabel: l
      };
    } else {
      return {
        label: String(t),
        categoryLabel: l
      };
    }
  }
  var a;
  var o;
  function s() {
    return (s = t(() => {
      m();
      a = [{
        key: `use_case`,
        label: `Use Case`,
        labelMsg: {
          id: `_YD9aK`
        },
        type: `list`,
        storeKey: `useCase`,
        title: `What's the goal of this image?`,
        titleMsg: {
          id: `Ah4ZMG`
        },
        items: [{
          key: `sell`,
          label: `Sell`,
          labelMsg: {
            id: `xNB0TS`
          }
        }, {
          key: `general`,
          label: `General`,
          labelMsg: {
            id: `Weq9zb`
          }
        }, {
          key: `inform`,
          label: `Inform`,
          labelMsg: {
            id: `evWfiU`
          }
        }, {
          key: `educate`,
          label: `Educate`,
          labelMsg: {
            id: `hG2nal`
          }
        }, {
          key: `prove`,
          label: `Prove`,
          labelMsg: {
            id: `PN6A1p`
          },
          imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_185850_68daa581-677e-4862-9c4a-d614ab8cafc2_min.webp`
        }, {
          key: `compare`,
          label: `Compare`,
          labelMsg: {
            id: `YGShnx`
          },
          imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_185856_186625cd-51ec-4698-b6a5-765c3700a774_min.webp`
        }, {
          key: `entertain`,
          label: `Entertain`,
          labelMsg: {
            id: `H-fijC`
          }
        }]
      }, {
        key: `style`,
        label: `Style`,
        labelMsg: {
          id: `1CalO6`
        },
        type: `list`,
        storeKey: `style`,
        title: `Pick a visual style`,
        titleMsg: {
          id: `9mc1j_`
        },
        items: [{
          key: `premium`,
          label: `Premium`,
          labelMsg: {
            id: `RY5kDp`
          },
          imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_190345_f23afac6-1b1c-4e33-ba8b-d09b9c324fe3_min.webp`
        }, {
          key: `modern`,
          label: `Modern`,
          labelMsg: {
            id: `IU7sBy`
          },
          imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_190408_2faf17cc-9680-4449-a0ab-b7c79df53184_min.webp`
        }, {
          key: `photoreal`,
          label: `Photoreal`,
          labelMsg: {
            id: `llcmTQ`
          },
          imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_190402_28a84337-272a-4bfe-adfa-aab57749c3fc_min.webp`
        }, {
          key: `minimal`,
          label: `Minimal`,
          labelMsg: {
            id: `8GG-Pa`
          },
          imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_190333_77b551dd-9db8-42a4-a265-4cf5cbffc339_min.webp`
        }, {
          key: `bold`,
          label: `Bold`,
          labelMsg: {
            id: `KmydK6`
          },
          imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_190339_e14240c4-58d8-4869-82d8-7cbd2a621df9_min.webp`
        }, {
          key: `aesthetic`,
          label: `Aesthetic`,
          labelMsg: {
            id: `TgO3E0`
          },
          imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_190350_d0e980d9-bd9c-4197-8bb0-d0545a2b23c2_min.webp`
        }, {
          key: `editorial`,
          label: `Editorial`,
          labelMsg: {
            id: `Vctt4x`
          },
          imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_190356_975638dc-b97d-4951-a663-2851265ac510_min.webp`
        }, {
          key: `retro`,
          label: `Retro`,
          labelMsg: {
            id: `dWK0vZ`
          },
          imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_190414_335eb348-d429-4cf1-8739-4746288986ea_min.webp`
        }]
      }, {
        key: `format`,
        label: `Format`,
        labelMsg: {
          id: `kI1qVD`
        },
        type: `list`,
        storeKey: `format`,
        subcategories: [{
          key: `format_social`,
          label: `Social`,
          labelMsg: {
            id: `kIKb9e`
          },
          type: `list`,
          storeKey: `format`,
          title: `Social format`,
          titleMsg: {
            id: `qwBLKi`
          },
          ui: {
            optionImageClassName: `[&_img]:object-contain`
          },
          items: [{
            key: `ig_post`,
            label: `Instagram Post`,
            labelMsg: {
              id: `hRa9Sw`
            },
            imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_184101_c7b844a4-802c-49c1-b985-e7deb83d00b0_min.webp`
          }, {
            key: `ig_story`,
            label: `Instagram Story`,
            labelMsg: {
              id: `MoiLNt`
            },
            imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_184145_5a10e092-7620-498c-9a63-d4f870d0eeda_min.webp`
          }, {
            key: `youtube_thumbnail`,
            label: `YouTube Thumbnail`,
            labelMsg: {
              id: `RTrzMY`
            },
            imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_184339_5346e2a9-3bbf-4b26-be01-255705b93343_min.webp`
          }, {
            key: `youtube_banner`,
            label: `YouTube Banner`,
            labelMsg: {
              id: `6Q-0zK`
            },
            imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_184347_ec8f1c47-70be-4dcd-9bec-b37db2c51444_min.webp`
          }, {
            key: `short_form_cover`,
            label: `Reel / TikTok / Shorts cover`,
            labelMsg: {
              id: `NugcMR`
            },
            imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_184114_350cda44-4021-4334-8c7c-90beb9820a65_min.webp`
          }, {
            key: `fb_post`,
            label: `Facebook Post`,
            labelMsg: {
              id: `gaSfj8`
            },
            imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_184145_5a10e092-7620-498c-9a63-d4f870d0eeda_min.webp`
          }, {
            key: `pinterest_pin`,
            label: `Pinterest Pin`,
            labelMsg: {
              id: `wIE81L`
            },
            imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_184120_02a00605-823d-4147-a493-716c6212abe5_min.webp`
          }, {
            key: `linkedin_post`,
            label: `LinkedIn Post`,
            labelMsg: {
              id: `nIs7CU`
            },
            imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_184128_09ebfe2f-5b88-4d3b-9f5b-4d1cd09328b7_min.webp`
          }, {
            key: `x_threads_post`,
            label: `X / Threads Post`,
            labelMsg: {
              id: `4t6yu7`
            },
            imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_184134_de04f636-a24a-44c3-983d-7efaa88d2a11_min.webp`
          }, {
            key: `spotify_canvas`,
            label: `Spotify Canvas`,
            labelMsg: {
              id: `AUm7He`
            },
            imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_184420_9519e66d-1cf5-49be-80d7-e3cfabfd98b0_min.webp`
          }, {
            key: `text_message`,
            label: `Text Message`,
            labelMsg: {
              id: `7lXtaJ`
            }
          }]
        }, {
          key: `format_site`,
          label: `Site`,
          labelMsg: {
            id: `ebQKK7`
          },
          type: `list`,
          storeKey: `format`,
          title: `Site format`,
          titleMsg: {
            id: `fR99CR`
          },
          ui: {
            optionImageClassName: `[&_img]:object-contain`
          },
          items: [{
            key: `web_hero`,
            label: `Web hero`,
            labelMsg: {
              id: `h3DQGx`
            },
            imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_184152_67e86761-ab2d-418d-ac71-761ee93554c1_min.webp`
          }, {
            key: `landing_page`,
            label: `Landing page`,
            labelMsg: {
              id: `03RG2P`
            },
            imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_184158_b7ee4cc2-6c95-4179-93b7-6aefb2699584_min.webp`
          }, {
            key: `blog_featured_image`,
            label: `Blog featured image`,
            labelMsg: {
              id: `vU-MbP`
            }
          }, {
            key: `infographic`,
            label: `Infographic`,
            labelMsg: {
              id: `uSFHsO`
            }
          }, {
            key: `pdp_image`,
            label: `PDP image`,
            labelMsg: {
              id: `T4zNfn`
            }
          }, {
            key: `marketplace`,
            label: `Marketplace`,
            labelMsg: {
              id: `Zt5PUS`
            },
            imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_184212_cc348ca3-4796-4ad2-9d6a-b08742379d89_min.webp`
          }, {
            key: `banner_ad`,
            label: `Banner ad`,
            labelMsg: {
              id: `pCcVlX`
            },
            imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_184205_70214de1-e3e7-41b6-833a-fe40baf4de75_min.webp`
          }, {
            key: `email_header`,
            label: `Email header`,
            labelMsg: {
              id: `aLY0jW`
            },
            imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_184230_9e9c11c4-ba55-449f-a7ec-563094ea2ad9_min.webp`
          }, {
            key: `og_card`,
            label: `OG card`,
            labelMsg: {
              id: `3-ue67`
            },
            imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_184218_175a350f-d226-43be-9085-b6b8487a58eb_min.webp`
          }]
        }, {
          key: `format_promo`,
          label: `Promo`,
          labelMsg: {
            id: `s1Lx96`
          },
          type: `list`,
          storeKey: `format`,
          title: `Promo format`,
          titleMsg: {
            id: `pjVc2o`
          },
          ui: {
            optionImageClassName: `[&_img]:object-contain`
          },
          items: [{
            key: `poster`,
            label: `Poster`,
            labelMsg: {
              id: `d62Stt`
            },
            imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_184237_6750e46a-1b17-4251-835d-6b4b20f0a1e4_min.webp`
          }, {
            key: `flyer`,
            label: `Flyer`,
            labelMsg: {
              id: `SVZXQw`
            },
            imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_184243_3a84a7eb-8c25-4bc2-a927-f5a802e7362d_min.webp`
          }, {
            key: `brochure`,
            label: `Brochure`,
            labelMsg: {
              id: `z2gcLy`
            },
            imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_184250_5566201b-6edb-4e50-89b5-6bc8a576bee6_min.webp`
          }, {
            key: `billboard`,
            label: `Billboard`,
            labelMsg: {
              id: `wL2Ssu`
            },
            imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_184256_d966d7b1-c70a-4700-970e-d0f032e3cbc8_min.webp`
          }, {
            key: `banner`,
            label: `Banner`,
            labelMsg: {
              id: `KSSL9f`
            },
            imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_184302_8c667332-6ad7-41f0-95a9-7abff1c1139f_min.webp`
          }, {
            key: `book_cover`,
            label: `Book cover`,
            labelMsg: {
              id: `AUFoF-`
            },
            imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_184428_07b53b58-ef11-4412-8428-3429a18e8a52_min.webp`
          }, {
            key: `menu`,
            label: `Menu`,
            labelMsg: {
              id: `zucql-`
            }
          }, {
            key: `newspaper_ad`,
            label: `Newspaper ad`,
            labelMsg: {
              id: `AqOHuQ`
            }
          }, {
            key: `magazine_cover`,
            label: `Magazine cover`,
            labelMsg: {
              id: `4H5VmT`
            },
            imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_184434_20d998c0-c945-425b-a11d-62550dac8aa4_min.webp`
          }]
        }, {
          key: `format_cards`,
          label: `Cards`,
          labelMsg: {
            id: `Ccpbzh`
          },
          type: `list`,
          storeKey: `format`,
          title: `Card format`,
          titleMsg: {
            id: `VguOPo`
          },
          ui: {
            optionImageClassName: `[&_img]:object-contain`
          },
          items: [{
            key: `business_card`,
            label: `Business card`,
            labelMsg: {
              id: `d2oF6q`
            },
            imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_184309_5a1ee517-e65d-48c0-a923-d618b4a55629_min.webp`
          }, {
            key: `postcard`,
            label: `Postcard`,
            labelMsg: {
              id: `XyllPb`
            },
            imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_184316_68295026-e22a-4c38-8a07-7d8533380b10_min.webp`
          }, {
            key: `invitation`,
            label: `Invitation`,
            labelMsg: {
              id: `KhBSE_`
            },
            imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_184322_eeb98f75-039c-4653-86b2-d403acbdaf25_min.webp`
          }, {
            key: `loyalty_card`,
            label: `Loyalty card`,
            labelMsg: {
              id: `dF86CJ`
            },
            imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_184328_085bff29-6f9b-4520-a19e-4cb3f11c1ac5_min.webp`
          }]
        }]
      }, {
        key: `focus`,
        label: `Focus`,
        labelMsg: {
          id: `Fsd1Wl`
        },
        type: `list`,
        storeKey: `focus`,
        title: `Where should the eye land?`,
        titleMsg: {
          id: `eYeg_O`
        },
        items: [{
          key: `product_only`,
          label: `Product-only`,
          labelMsg: {
            id: `7sCyn6`
          },
          description: `Centered, isolated`,
          descriptionMsg: {
            id: `GfkO-2`
          },
          imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_190641_82e10731-ec95-4ff0-8264-93dc35dbd381_min.webp`
        }, {
          key: `product_led`,
          label: `Product-led`,
          labelMsg: {
            id: `pGYlEW`
          },
          description: `Hero composition`,
          descriptionMsg: {
            id: `iNCM2y`
          },
          imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_190647_c718736d-f573-4b1b-a862-bd76c86af825_min.webp`
        }, {
          key: `lifestyle`,
          label: `Lifestyle`,
          labelMsg: {
            id: `rBfbli`
          },
          description: `Integrated into scene`,
          descriptionMsg: {
            id: `u2jih-`
          },
          imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_190655_7f9cf27b-6ba8-494a-9a76-98e48b8d8d0a_min.webp`
        }, {
          key: `brand_led`,
          label: `Brand-led`,
          labelMsg: {
            id: `Rajjz4`
          },
          description: `Pure brand mood, no product`,
          descriptionMsg: {
            id: `WAl3ci`
          },
          imageSrc: `https://d8j0ntlcm91z4.cloudfront.net/user_2urRluCacTzMcRuZaQTGDdS0UdQ/hf_20260509_190702_285b12d5-c1bc-41b2-aedd-014511b12a6a_min.webp`
        }]
      }];
      o = [`useCase`, `style`, `format`, `focus`];
    }))();
  }
  n(e, {
    i: () => i,
    n: () => o,
    r: () => s,
    t: () => a
  });
});
e(`attribute-model-aYa48zfo`, e => {
  var r;
  function i() {
    return (i = t(() => {
      r = function (e) {
        e.Text = `Text`;
        e.TextBreadcrumbs = `TextBreadcrumbs`;
        e.Gallery = `Gallery`;
        e.Preset = `Preset`;
        e.List = `List`;
        e.Prompt = `Prompt`;
        e.CameraOption = `CameraOption`;
        e.MixedMediaPreview = `MixedMediaPreview`;
        e.Color = `Color`;
        e.ColorPalette = `ColorPalette`;
        e.ColorPrompt = `ColorPrompt`;
        e.AiInfluencerTags = `AiInfluencerTags`;
        e.Component = `Component`;
        e.ColorSignature = `ColorSignature`;
        e.CastCharacterParams = `CastCharacterParams`;
        e.MultiPrompt = `MultiPrompt`;
        return e;
      }({});
    }))();
  }
  n(e, {
    n: () => i,
    t: () => r
  });
});
e(`job-role-model-vD3O_kKs`, e => {
  function r(e) {
    return e.sort((e, t) => {
      var n;
      var r;
      return (e.role ? (n = a[e.role]) == null ? 9007199254740991 : n : 9007199254740991) - (t.role ? (r = a[t.role]) == null ? 9007199254740991 : r : 9007199254740991);
    });
  }
  var i;
  var a;
  function o() {
    return (o = t(() => {
      i = function (e) {
        e.Prompt = `Prompt`;
        e.SystemPrompt = `SystemPrompt`;
        e.Config = `Config`;
        e.Images = `Images`;
        e.Character = `Character`;
        e.Model = `Model`;
        e.MarketingStudioCategory = `MarketingStudioCategory`;
        e.Feature = `Feature`;
        e.TextBreadcrumbs = `TextBreadcrumbs`;
        e.Quality = `Quality`;
        e.DynamicRange = `DynamicRange`;
        e.Bitrate = `Bitrate`;
        e.AspectRatio = `AspectRatio`;
        e.Size = `Size`;
        e.CreatedAt = `CreatedAt`;
        e.Preset = `Preset`;
        e.CameraModel = `CameraModel`;
        e.CameraLens = `CameraLens`;
        e.CameraFocalLength = `CameraFocalLength`;
        e.CameraAperture = `CameraAperture`;
        e.MixedMediaConfig = `MixedMediaConfig`;
        e.UseRagSearch = `UseRagSearch`;
        e.ApplyMemories = `ApplyMemories`;
        e.CinematicV2Settings = `CinematicV2Settings`;
        e.ColorPreset = `ColorPreset`;
        e.ColorPalette = `ColorPalette`;
        e.SpeechT2SInfo = `SpeechT2SInfo`;
        e.SeedAudioInfo = `SeedAudioInfo`;
        e.VideoTranslationInfo = `VideoTranslationInfo`;
        e.CharacterParams = `CharacterParams`;
        e.MarketingStudioSettings = `MarketingStudioSettings`;
        e.CinematicV35Settings = `CinematicV35Settings`;
        e.CinematicV40Settings = `CinematicV40Settings`;
        e.Seedance25ExtensionDirection = `Seedance25ExtensionDirection`;
        e.AiReelsSettings = `AiReelsSettings`;
        e.Seed = `Seed`;
        return e;
      }({});
      a = {
        Prompt: 0,
        SystemPrompt: 1,
        Config: 2,
        Model: 10,
        Images: 15,
        MarketingStudioCategory: 16,
        Preset: 17,
        Feature: 20,
        Character: 20.2,
        TextBreadcrumbs: 30,
        Quality: 50,
        DynamicRange: 51,
        Bitrate: 55,
        AspectRatio: 58,
        Size: 60,
        Seed: 65,
        CreatedAt: 70,
        CameraModel: 100,
        CameraLens: 100.1,
        CameraFocalLength: 100.2,
        CameraAperture: 100.3,
        MixedMediaConfig: 21,
        UseRagSearch: 100.4,
        ApplyMemories: 100.5,
        CinematicV2Settings: 25,
        ColorPalette: 18,
        ColorPreset: 20.4,
        SpeechT2SInfo: 20.6,
        SeedAudioInfo: 20.7,
        VideoTranslationInfo: 20.8,
        CharacterParams: 21.5,
        MarketingStudioSettings: 25.5,
        CinematicV35Settings: 25.2,
        CinematicV40Settings: 25.25,
        Seedance25ExtensionDirection: 20.1,
        AiReelsSettings: 49
      };
    }))();
  }
  n(e, {
    n: () => o,
    r: () => r,
    t: () => i
  });
});
e(`attribute-model-factory-2o-N3hDU`, e => {
  var i = r(`attribute-model-aYa48zfo`);
  function o(e, t) {
    return {
      type: i.t.Text,
      role: t,
      ...e
    };
  }
  function s(e, t) {
    return {
      type: i.t.Prompt,
      role: t,
      ...e,
      mentions: u(e.mentions)
    };
  }
  function l(e, t) {
    return {
      type: i.t.MultiPrompt,
      role: t,
      ...e,
      mentions: u(e.mentions)
    };
  }
  function u(e) {
    return e.map(e => {
      let t = {
        ...e
      };
      for (let e of [`thumbnail`, `poster`]) {
        if (t[e] != null && !a(t[e])) {
          t[e] = null;
        }
      }
      return t;
    });
  }
  function d(e, t) {
    return {
      type: i.t.Gallery,
      role: t,
      ...e,
      media: e.media.flatMap(e => {
        if (!a(e.source)) {
          return [];
        }
        let t = {
          ...e
        };
        for (let e of [`thumbnail`, `posterUrl`, `placeholder`, `fallback`, `mainUrl`]) {
          if (t[e] !== undefined && !a(t[e])) {
            delete t[e];
          }
        }
        return [t];
      })
    };
  }
  function f(e, t) {
    return {
      type: i.t.Preset,
      role: t,
      ...e
    };
  }
  function p(e, t) {
    return {
      type: i.t.CameraOption,
      role: t,
      ...e
    };
  }
  function m(e, t) {
    return {
      type: i.t.ColorSignature,
      role: t,
      ...e
    };
  }
  function h(e, t) {
    return {
      type: i.t.TextBreadcrumbs,
      role: t,
      ...e
    };
  }
  function g(e, t) {
    return {
      type: i.t.List,
      role: t,
      ...e
    };
  }
  function _(e, t) {
    return {
      type: i.t.MixedMediaPreview,
      role: t,
      ...e
    };
  }
  function v(e, t) {
    return {
      type: i.t.Color,
      role: t,
      ...e
    };
  }
  function y(e, t) {
    return {
      type: i.t.ColorPalette,
      role: t,
      ...e
    };
  }
  function b(e, t) {
    return {
      type: i.t.ColorPrompt,
      role: t,
      ...e
    };
  }
  function x(e, t) {
    return {
      type: i.t.AiInfluencerTags,
      role: t,
      ...e
    };
  }
  function S(e, t) {
    return {
      type: i.t.CastCharacterParams,
      role: t,
      ...e
    };
  }
  function C() {
    return (C = t(() => {
      c();
      i.n();
    }))();
  }
  n(e, {
    a: () => y,
    c: () => d,
    d: () => l,
    f: () => f,
    g: () => C,
    h: () => h,
    i: () => v,
    l: () => g,
    m: () => o,
    n: () => p,
    o: () => b,
    p: () => s,
    r: () => S,
    s: () => m,
    t: () => x,
    u: () => _
  });
});
e(`video-modes-Ai6Zl8v-`, e => {
  function r(e, t) {
    if (t.labelMsg) {
      return e._(t.labelMsg);
    } else {
      return t.label;
    }
  }
  function i(e, t) {
    if (t.descriptionMsg) {
      return e._(t.descriptionMsg);
    } else {
      return t.description;
    }
  }
  function a(e) {
    return c.has(e);
  }
  function o(e) {
    var t;
    var n;
    if ((t = (n = d.get(e)) == null ? undefined : n.label) == null) {
      return null;
    } else {
      return t;
    }
  }
  function s(e, t) {
    let n = d.get(t);
    if (n) {
      return r(e, n);
    } else {
      return null;
    }
  }
  var c;
  var u;
  var d;
  function f() {
    return (f = t(() => {
      y();
      g();
      l(`/marketing-studio-presets/ugc-thumbnail`, `webp`);
      l(`/marketing-studio-presets/ugc`, `mp4`);
      l(`marketing-studio-web-product-ugc-preset`, `webp`);
      l(`new-web-app-optimized-700kb`, `mp4`);
      c = new Set([`ugc`, `ugc_how_to`, `ugc_unboxing`, `product_review`, `ugc_virtual_try_on`, `crush_test`, `ugc_before_and_after`, `ugc_addiction`, `ugc_unboxing_asmr`, `ugc_unboxing_virtual_try_on`, `ugc_virtual_try_on_sneakers`, `ugc_selfie_testimonial`, `ugc_direct_to_camera`, `couple_sharing_home`, `classic_meets_modern`, `ugc_secret_hack_reveal`, `ugc_gadget_saved_me`, `camera_pov`]);
      u = [{
        value: `ugc`,
        label: `UGC`,
        labelMsg: {
          id: `UqvZze`
        },
        description: `Realistic social media videos`,
        descriptionMsg: {
          id: `3NT1i3`
        },
        previewPoster: l(`/marketing-studio-presets/ugc-thumbnail`, `webp`),
        previewVideo: l(`/marketing-studio-presets/ugc`, `mp4`),
        category: `ugc`
      }, {
        value: `ugc_gadget_saved_me`,
        label: `Gadget Saved Me`,
        labelMsg: {
          id: `AMHG8a`
        },
        description: `Turn product features into a creator-led recommendation`,
        descriptionMsg: {
          id: `uVtNgX`
        },
        previewPoster: l(`/ms-modes/ugc_gadget_saved_me`, `jpg`),
        previewVideo: l(`/ms-modes/ugc_gadget_saved_me`, `mp4`),
        category: `tiktok`
      }, {
        value: `ugc_giant_figure`,
        label: `Giant Figure`,
        labelMsg: {
          id: `pkPkNP`
        },
        description: `Oversized, scroll-stopping product moments`,
        descriptionMsg: {
          id: `HO6NuY`
        },
        previewPoster: `https://cdn.higgsfield.ai/user_3Cfdr00kbZ1hJCLpPQkaicInqxv/hf_20260603_150008_ee9cf142-7741-40e9-8076-897fb0947742_thumbnail.webp`,
        previewVideo: `https://d8j0ntlcm91z4.cloudfront.net/user_3Cfdr00kbZ1hJCLpPQkaicInqxv/hf_20260603_150008_ee9cf142-7741-40e9-8076-897fb0947742.mp4`,
        category: `ugc`
      }, {
        value: `ugc_unboxing_virtual_try_on`,
        label: `Unboxing Try On`,
        labelMsg: {
          id: `VrSi_o`
        },
        description: `Unbox and try on in one take`,
        descriptionMsg: {
          id: `bUj4YG`
        },
        previewPoster: `https://cdn.higgsfield.ai/user_3Cfdr00kbZ1hJCLpPQkaicInqxv/hf_20260603_225935_abf54d8e-3766-4bf5-9163-2f87467c9953_thumbnail.webp`,
        previewVideo: `https://d8j0ntlcm91z4.cloudfront.net/user_3Cfdr00kbZ1hJCLpPQkaicInqxv/hf_20260603_225935_abf54d8e-3766-4bf5-9163-2f87467c9953.mp4`,
        category: `ugc`
      }, {
        value: `ugc_unboxing_asmr`,
        label: `Unboxing ASMR`,
        labelMsg: {
          id: `vxhhdI`
        },
        description: `Satisfying ASMR unboxing experiences`,
        descriptionMsg: {
          id: `b1WjB2`
        },
        previewPoster: `https://cdn.higgsfield.ai/user_3E2rnQvU0fCTk5iGN1MMbzgiYer/hf_20260604_151251_092a48c7-4867-41ca-8d63-dfb1526785fb_thumbnail.webp`,
        previewVideo: `https://d8j0ntlcm91z4.cloudfront.net/user_3E2rnQvU0fCTk5iGN1MMbzgiYer/hf_20260604_151251_092a48c7-4867-41ca-8d63-dfb1526785fb.mp4`,
        category: `ugc`
      }, {
        value: `ugc_virtual_try_on_sneakers`,
        label: `Try On Sneakers`,
        labelMsg: {
          id: `2V5VOq`
        },
        description: `Virtual sneaker try-on videos`,
        descriptionMsg: {
          id: `Q_RRx0`
        },
        previewPoster: `https://cdn.higgsfield.ai/user_3DgH8zZ7H7xieJnKMyo5N4NA9ge/hf_20260603_235259_8a9eed37-73ed-4c71-b6a8-a462a60beb50_thumbnail.webp`,
        previewVideo: `https://d8j0ntlcm91z4.cloudfront.net/user_3DgH8zZ7H7xieJnKMyo5N4NA9ge/hf_20260603_235259_8a9eed37-73ed-4c71-b6a8-a462a60beb50.mp4`,
        category: `ugc`
      }, {
        value: `couple_sharing_home`,
        label: `Couple Sharing`,
        labelMsg: {
          id: `mogIMz`
        },
        description: `A couple sharing the product at home`,
        descriptionMsg: {
          id: `PqJRcI`
        },
        previewPoster: l(`/ms-modes/couple_sharing_home`, `jpg`),
        previewVideo: l(`/ms-modes/couple_sharing_home`, `mp4`),
        category: `tiktok`
      }, {
        value: `ugc_selfie_testimonial`,
        label: `Selfie Testimonial`,
        labelMsg: {
          id: `ABodKL`
        },
        description: `Authentic selfie-style testimonials`,
        descriptionMsg: {
          id: `ufjOP3`
        },
        previewPoster: l(`/ms-modes/ugc_selfie_testimonial`, `jpg`),
        previewVideo: l(`/ms-modes/ugc_selfie_testimonial`, `mp4`),
        category: `tiktok`
      }, {
        value: `ugc_direct_to_camera`,
        label: `Direct to Camera`,
        labelMsg: {
          id: `AJtetf`
        },
        description: `Creator speaking straight to camera`,
        descriptionMsg: {
          id: `lbJGb7`
        },
        previewPoster: l(`/ms-modes/ugc_direct_to_camera`, `jpg`),
        previewVideo: l(`/ms-modes/ugc_direct_to_camera`, `mp4`),
        category: `tiktok`
      }, {
        value: `ugc_secret_hack_reveal`,
        label: `Secret Hack Reveal`,
        labelMsg: {
          id: `SsUyIs`
        },
        description: `Reveal a clever product hack`,
        descriptionMsg: {
          id: `Zdb-Pa`
        },
        previewPoster: l(`/ms-modes/ugc_secret_hack_reveal`, `jpg`),
        previewVideo: l(`/ms-modes/ugc_secret_hack_reveal`, `mp4`),
        category: `tiktok`
      }, {
        value: `crush_test`,
        label: `Crush Test`,
        labelMsg: {
          id: `V9YQgq`
        },
        description: `Satisfying crush and durability tests`,
        descriptionMsg: {
          id: `nV9AKP`
        },
        previewPoster: `https://cdn.higgsfield.ai/user_3Cfdr00kbZ1hJCLpPQkaicInqxv/hf_20260505_015725_c13394e1-02c4-48fe-9d61-94f340d0e7f4_thumbnail.webp`,
        previewVideo: `https://d8j0ntlcm91z4.cloudfront.net/user_3Cfdr00kbZ1hJCLpPQkaicInqxv/hf_20260505_015725_c13394e1-02c4-48fe-9d61-94f340d0e7f4.mp4`,
        category: `product`
      }, {
        value: `hypermotion_oj`,
        label: `Hyper Motion`,
        labelMsg: {
          id: `YSgnFh`
        },
        description: `High-energy product motion bursts`,
        descriptionMsg: {
          id: `eOt2WV`
        },
        previewPoster: `https://cdn.higgsfield.ai/marketing_studio_video_preset/289f4aa4-ae87-4463-a59a-ad3dbaf8a993.webp`,
        previewVideo: `https://cdn.higgsfield.ai/marketing_studio_video_preset/7a2eed25-3e16-4e1a-a1af-10de973c19c9.mp4`,
        category: `product`
      }, {
        value: `camera_pov`,
        label: `Camera POV`,
        labelMsg: {
          id: `xBSB8f`
        },
        description: `Immersive point-of-view product moments`,
        descriptionMsg: {
          id: `T8sFZH`
        },
        previewPoster: l(`/ms-modes/camera_pov`, `jpg`),
        previewVideo: l(`/ms-modes/camera_pov`, `mp4`),
        category: `tiktok`
      }, {
        value: `classic_meets_modern`,
        label: `Classic Meets Modern`,
        labelMsg: {
          id: `nO0bqc`
        },
        description: `Blend timeless and contemporary styles`,
        descriptionMsg: {
          id: `ys-NJI`
        },
        previewPoster: l(`/ms-modes/classic_meets_modern`, `jpg`),
        previewVideo: l(`/ms-modes/classic_meets_modern`, `mp4`),
        category: `tiktok`
      }, {
        value: `mess_to_fresh`,
        label: `Mess to Fresh`,
        labelMsg: {
          id: `G5dWGo`
        },
        description: `From messy to fresh transformations`,
        descriptionMsg: {
          id: `n0-NQ2`
        },
        previewPoster: l(`/ms-modes/mess_to_fresh`, `jpg`),
        previewVideo: l(`/ms-modes/mess_to_fresh`, `mp4`),
        category: `tiktok`
      }, {
        value: `mystery_box`,
        label: `Mystery Box`,
        labelMsg: {
          id: `bVQsZx`
        },
        description: `Suspenseful mystery box reveals`,
        descriptionMsg: {
          id: `IL4noK`
        },
        previewPoster: l(`/ms-modes/mystery_box`, `jpg`),
        previewVideo: l(`/ms-modes/mystery_box`, `mp4`),
        category: `product`
      }, {
        value: `product_showcase`,
        label: `Product Showcase`,
        labelMsg: {
          id: `2ydUDo`
        },
        description: `Highlight your product`,
        descriptionMsg: {
          id: `u6HaK2`
        },
        previewPoster: l(`/marketing-studio-presets/hyper-motion-mini-thumbnail`, `webp`),
        previewVideo: l(`/marketing-studio-presets/hyper-motion-mini`, `mp4`),
        category: `product`
      }, {
        value: `reboxing`,
        label: `Reboxing`,
        labelMsg: {
          id: `elSnop`
        },
        description: `Repackaging and reboxing reveals`,
        descriptionMsg: {
          id: `R5_Egs`
        },
        previewPoster: l(`/ms-modes/reboxing`, `jpg`),
        previewVideo: l(`/ms-modes/reboxing`, `mp4`),
        category: `product`
      }, {
        value: `tv_spot`,
        label: `TV Spot`,
        labelMsg: {
          id: `ktuO0W`
        },
        description: `Authentic stories, amplified`,
        descriptionMsg: {
          id: `Hypqr7`
        },
        previewPoster: l(`/marketing-studio-presets/tv-spot-mini-thumbnail`, `webp`),
        previewVideo: l(`/marketing-studio-presets/tv-spot-mini`, `mp4`),
        category: `product`
      }, {
        value: `ugc_addiction`,
        label: `Addiction`,
        labelMsg: {
          id: `VbYdea`
        },
        description: `Can't-put-it-down product obsession`,
        descriptionMsg: {
          id: `R_-Km-`
        },
        previewPoster: `https://cdn.higgsfield.ai/user_3Cfdr00kbZ1hJCLpPQkaicInqxv/hf_20260603_153723_6b1bb39e-dd94-43fc-9fe8-007a658e49a5_thumbnail.webp`,
        previewVideo: `https://d8j0ntlcm91z4.cloudfront.net/user_3Cfdr00kbZ1hJCLpPQkaicInqxv/hf_20260603_153723_6b1bb39e-dd94-43fc-9fe8-007a658e49a5.mp4`,
        category: `ugc`
      }, {
        value: `ugc_before_and_after`,
        label: `Before & After`,
        labelMsg: {
          id: `udPWHV`
        },
        description: `Showcase transformations and results`,
        descriptionMsg: {
          id: `POj5OL`
        },
        previewPoster: `https://cdn.higgsfield.ai/user_3Cfdr00kbZ1hJCLpPQkaicInqxv/hf_20260604_001524_97ecfb10-b20e-46a8-b2ce-2104dd612f08_thumbnail.webp`,
        previewVideo: `https://d8j0ntlcm91z4.cloudfront.net/user_3Cfdr00kbZ1hJCLpPQkaicInqxv/hf_20260604_001524_97ecfb10-b20e-46a8-b2ce-2104dd612f08.mp4`,
        category: `ugc`
      }, {
        value: `ugc_how_to`,
        label: `Tutorial`,
        labelMsg: {
          id: `T7w4KT`
        },
        description: `Step-by-step tutorials`,
        descriptionMsg: {
          id: `R_QmKr`
        },
        previewPoster: l(`/marketing-studio-presets/ugc_how_to-thumbnail`, `webp`),
        previewVideo: l(`/marketing-studio-presets/ugc_how_to`, `mp4`),
        category: `ugc`
      }, {
        value: `ugc_unboxing`,
        label: `Unboxing`,
        labelMsg: {
          id: `5dXdj_`
        },
        description: `High-quality unboxing`,
        descriptionMsg: {
          id: `az0hom`
        },
        previewPoster: l(`/marketing-studio-presets/ugc_unboxing-thumbnail`, `webp`),
        previewVideo: l(`/marketing-studio-presets/ugc_unboxing`, `mp4`),
        category: `ugc`
      }, {
        value: `ugc_virtual_try_on`,
        label: `UGC Virtual Try On`,
        labelMsg: {
          id: `qjFEwA`
        },
        description: `Try before you buy`,
        descriptionMsg: {
          id: `_6v1L4`
        },
        previewPoster: l(`/marketing-studio-presets/ugc_virtual_try_on-thumbnail`, `webp`),
        previewVideo: l(`/marketing-studio-presets/ugc_virtual_try_on`, `mp4`),
        category: `ugc`
      }, {
        value: `virtual_try_on`,
        label: `Pro Virtual Try On`,
        labelMsg: {
          id: `AVvLPJ`
        },
        description: `Advanced virtual try-on`,
        descriptionMsg: {
          id: `CnGLZ8`
        },
        previewPoster: l(`/marketing-studio-presets/virtual_try_on-thumbnail`, `webp`),
        previewVideo: l(`/marketing-studio-presets/virtual_try_on`, `mp4`),
        category: `product`
      }, {
        value: `wild_card`,
        label: `Wild Card`,
        labelMsg: {
          id: `knfaVV`
        },
        description: `A unique and creative video mode for custom ideas`,
        descriptionMsg: {
          id: `MDANGM`
        },
        previewPoster: l(`/marketing-studio-presets/wild_card-thumbnail`, `webp`),
        previewVideo: l(`/marketing-studio-presets/wild_card`, `mp4`),
        category: `product`
      }, {
        value: `product_review`,
        label: `Product Review`,
        labelMsg: {
          id: `lO7YPC`
        },
        description: `Authentic product reviews`,
        descriptionMsg: {
          id: `ZSrzrT`
        },
        previewPoster: l(`/marketing-studio-presets/product_review-thumbnail`, `webp`),
        previewVideo: l(`/marketing-studio-presets/product_review`, `mp4`),
        category: `ugc`
      }, ...(v ? [] : [{
        value: `alt_test`,
        label: `Alt Test`,
        description: `Alt Test`,
        previewPoster: ``,
        previewVideo: ``,
        category: `creative`
      }])];
      d = new Map(u.map(e => [e.value, e]));
    }))();
  }
  n(e, {
    a: () => f,
    i: () => r,
    n: () => o,
    o: () => a,
    r: () => i,
    t: () => s
  });
});
e(`fans-studio-get-surface-by-params-qJs_0He0`, e => {
  var r;
  function i() {
    return (i = t(() => {
      r = function (e) {
        e.App = `App`;
        e.Viral = `Viral`;
        e.DrawToVideo = `DrawToVideo`;
        e.Sketch = `Sketch`;
        e.UGC = `UGC`;
        e.Recast = `Recast`;
        e.Instadump = `Instadump`;
        e.FashionFactory = `FashionFactory`;
        e.KlingOmni = `KlingOmni`;
        e.CinematicStudioImage = `CinematicStudioImage`;
        e.CinematicStudioVideo = `CinematicStudioVideo`;
        e.CinematicStudio30Video = `CinematicStudio30Video`;
        e.MixedMedia = `MixedMedia`;
        e.MixedMediaPreview = `MixedMediaPreview`;
        e.AiInfluencer = `AiInfluencer`;
        e.Seedance2_0 = `Seedance2_0`;
        e.Seedance2_0Fast = `Seedance2_0Fast`;
        e.Seedance2_0Mini = `Seedance2_0Mini`;
        e.SeedanceUnlimited = `SeedanceUnlimited`;
        e.SeedanceMiniUnlimited = `SeedanceMiniUnlimited`;
        e.Seedance2Unlimited = `Seedance2Unlimited`;
        return e;
      }({});
    }))();
  }
  function a(e) {
    let {
      type: t,
      params: n
    } = e;
    if (t === R.WAN2_2_ANIMATE_REVOICE) {
      return r.Recast;
    } else if (t === R.WAN2_2_ANIMATE_V3) {
      if (n.character_id || n.motion_id) {
        return r.Recast;
      } else {
        return r.App;
      }
    } else {
      return null;
    }
  }
  function o() {
    return (o = t(() => {
      z();
      i();
    }))();
  }
  n(e, {
    i: () => i,
    n: () => o,
    r: () => r,
    t: () => a
  });
});
e(`app-slug-type-jobsets-2Z-bvhkq`, e => {
  var r;
  function i() {
    return (i = t(() => {
      z();
      r = [R.WAN2_2_ANIMATE_V3, R.VIRAL_TRANSFORM_VIDEO, R.VIRAL_TRANSFORM_IMAGE, R.KEYFRAMES_FACESWAP, R.KEYFRAMES_FACESWAP, R.KLING_TRANSITION, R.QWEN_CAMERA_CONTROL, R.WAN2_2_ANIMATE_FACESWAP, R.KEYFRAMES_FACESWAP, R.NANO_BANANA_ANIMAL, R.GAME_DUMP, R.HEADSHOT, R.OUTPAINT, R.STICKER_MATCHCUT, R.BEAT_FIT, R.OUTFIT_MATCHCUT, R.NANO_BANANA_2_RELIGHT, R.AI_STYLIST, R.AI_INFLUENCER_SHEET, R.CHARACTER_SWAP_V2, R.IMAGE_BACKGROUND_REMOVER, R.VIDEO_BACKGROUND_REMOVER];
    }))();
  }
  function a(e) {
    return s[e];
  }
  function o(e) {
    if (e) {
      return r.some(t => t === e);
    } else {
      return false;
    }
  }
  var s;
  function c() {
    return (c = t(() => {
      z();
      i();
      s = {
        "ai-headshot-generator": R.HEADSHOT,
        "expand-image": R.OUTPAINT,
        nano_banana: null,
        "face-swap": R.KEYFRAMES_FACESWAP,
        "character-swap": R.CHARACTER_SWAP_V2,
        "fans-studio": R.WAN2_2_ANIMATE_V3,
        "commercial-faces": R.KEYFRAMES_FACESWAP,
        "video-face-swap": R.WAN2_2_ANIMATE_FACESWAP,
        "kling-transition": R.KLING_TRANSITION,
        "qwen-camera-control": R.QWEN_CAMERA_CONTROL,
        "animal-clone": R.NANO_BANANA_ANIMAL,
        "viral-transform--plushies": [R.VIRAL_TRANSFORM_VIDEO, R.VIRAL_TRANSFORM_IMAGE],
        "game-dump": R.GAME_DUMP,
        "style-snap": null,
        "sticker-matchcut": R.STICKER_MATCHCUT,
        signboard: null,
        "outfit-matchcut": R.OUTFIT_MATCHCUT,
        beatfit: R.BEAT_FIT,
        relight: R.NANO_BANANA_2_RELIGHT,
        "ai-stylist": R.AI_STYLIST,
        "skin-enhancer": null,
        shots: null,
        "whats-next": null,
        zooms: null,
        "extract-hex": null,
        "similarity-score": null,
        "hook-predictor": null,
        "meme-generator": null,
        "color-grading": null,
        "image-background-remover": R.IMAGE_BACKGROUND_REMOVER,
        "video-background-remover": R.VIDEO_BACKGROUND_REMOVER,
        "video-relight": null,
        "video-rehex": null
      };
      Object.entries(s).reduce((e, [t, n]) => {
        if (!n) {
          return e;
        }
        let r = t;
        if (Array.isArray(n)) {
          n.forEach(t => {
            e[t] = r;
          });
          return e;
        } else {
          e[n] = r;
          return e;
        }
      }, {});
    }))();
  }
  n(e, {
    n: () => c,
    r: () => o,
    t: () => a
  });
});
e(`detect-job-surface-DWpA2yWP`, e => {
  var i = r(`cinematic-form-job-types-qFMaog4s`);
  var a = r(`app-slug-type-jobsets-2Z-bvhkq`);
  var o = r(`fans-studio-get-surface-by-params-qJs_0He0`);
  function s(e) {
    let t = {
      jobSetType: e.jobSetType,
      rawParams: e.rawParams,
      clientMeta: e.clientMeta,
      jobSetId: e.jobSetId
    };
    let n = [c, l, u, f, m, p, _, v, y, b, x, S, d, h, g];
    for (let e of n) {
      let n = e(t);
      if (n !== undefined) {
        return n;
      }
    }
  }
  function c(e) {
    if (C(e.rawParams, `is_sketch`)) {
      return {
        type: o.r.Sketch
      };
    }
  }
  function l(e) {
    if (C(e.rawParams, `is_draw`)) {
      return {
        type: o.r.DrawToVideo
      };
    }
  }
  function u(e) {
    if (C(e.clientMeta, `isUgcStudio`)) {
      return {
        type: o.r.UGC
      };
    }
  }
  function d(e) {
    if (Ve(e.rawParams)) {
      return {
        type: o.r.App,
        data: {
          jobSetId: e.jobSetId,
          jobSetType: e.jobSetType,
          jobSetRawParams: e.rawParams,
          applicationClientMeta: e.rawParams.application
        }
      };
    }
    let {
      jobSetType: t
    } = e;
    if ((0, a.r)(t)) {
      return {
        type: o.r.App,
        data: {
          jobSetId: e.jobSetId,
          jobSetType: e.jobSetType,
          jobSetRawParams: e.rawParams,
          applicationClientMeta: null
        }
      };
    }
  }
  function f(e) {
    if (Be(e.rawParams)) {
      return {
        type: o.r.Viral,
        data: e.rawParams.social
      };
    }
  }
  function p(e) {
    if ((0, o.t)({
      type: e.jobSetType,
      params: e.rawParams
    }) === o.r.Recast) {
      return {
        type: o.r.Recast
      };
    }
  }
  function m(e) {
    let {
      jobSetType: t,
      rawParams: n
    } = e;
    if (t === R.TEXT2KEYFRAMES && n.is_pop_corn === true) {
      return {
        type: o.r.Instadump
      };
    }
  }
  function h(e) {
    let {
      rawParams: t
    } = e;
    if (`fashion_factory_id` in t && t.fashion_factory_id) {
      return {
        type: o.r.FashionFactory
      };
    }
  }
  function g(e) {
    if (e.jobSetType === R.KLING_VIDEO_EDIT || e.jobSetType === R.KLING_VIDEO_REFERENCE) {
      return {
        type: o.r.KlingOmni
      };
    }
  }
  function _(e) {
    if (e.jobSetType === R.CINEMATIC_STUDIO_IMAGE || e.jobSetType === R.CINEMATIC_STUDIO_IMAGE_GRID || e.jobSetType === R.CINEMATIC_STUDIO_IMAGE_2_5) {
      return {
        type: o.r.CinematicStudioImage
      };
    }
  }
  function v(e) {
    if (e.jobSetType === R.CINEMATIC_STUDIO_3_0) {
      return {
        type: o.r.CinematicStudio30Video
      };
    }
  }
  function y(e) {
    if (e.jobSetType !== R.VIDEO_TRANSLATION && e.jobSetType !== R.VIDEO_VOICE_CHANGE) {
      if (e.jobSetType === R.SEEDANCE_UNLIMITED) {
        return {
          type: o.r.SeedanceUnlimited
        };
      }
      if (e.jobSetType === R.SEEDANCE_MINI_UNLIMITED) {
        return {
          type: o.r.SeedanceMiniUnlimited
        };
      }
      if (e.jobSetType === R.SEEDANCE_2_UNLIMITED) {
        return {
          type: o.r.Seedance2Unlimited
        };
      }
      if (e.jobSetType === R.SEEDANCE_2_0_MINI) {
        return {
          type: o.r.Seedance2_0Mini
        };
      }
      if (e.jobSetType === R.SEEDANCE_2_0) {
        var t;
        if (((t = e.rawParams) == null ? undefined : t.model) === `seedance_2_0_fast`) {
          return {
            type: o.r.Seedance2_0Fast
          };
        } else {
          return {
            type: o.r.Seedance2_0
          };
        }
      }
      if ((0, i.a)(e.jobSetType)) {
        return {
          type: o.r.CinematicStudioVideo
        };
      }
    }
  }
  function b(e) {
    if (e.jobSetType === R.MIXED_MEDIA) {
      return {
        type: o.r.MixedMedia
      };
    }
  }
  function x(e) {
    if (e.jobSetType === R.MIXED_MEDIA_PREVIEW) {
      return {
        type: o.r.MixedMediaPreview
      };
    }
  }
  function S(e) {
    if (e.jobSetType === R.AI_INFLUENCER) {
      return {
        type: o.r.AiInfluencer
      };
    }
  }
  function C(e, t) {
    if (typeof e == `object` && e && t in e) {
      return e[t] === true;
    } else {
      return false;
    }
  }
  function w() {
    return (w = t(() => {
      a.n();
      o.n();
      i.t();
      z();
      o.i();
    }))();
  }
  n(e, {
    n: () => w,
    t: () => s
  });
});
e(`format-job-surface-5Dpp9B8k`, e => {
  var i = r(`fans-studio-get-surface-by-params-qJs_0He0`);
  function a(e) {
    if (!e) {
      return null;
    }
    let t = o == null ? undefined : o[e == null ? undefined : e.type];
    if (!t) {
      return null;
    }
    let n = typeof t == `function` ? t(e) : t;
    if (n) {
      return {
        breadcrumbTitle: p._(n.breadcrumbTitleMsg),
        pathname: n.pathname
      };
    } else {
      return null;
    }
  }
  var o;
  function s() {
    return (s = t(() => {
      ke();
      i.n();
      de();
      i.i();
      m();
      Ce();
      be();
      o = {
        ai_influencer_sheet: {
          breadcrumbTitleMsg: {
            id: `UWlAIU`
          },
          pathname: se()
        },
        outfit_matchcut: () => ({
          breadcrumbTitleMsg: {
            id: `LhARnU`
          },
          pathname: Ee(`outfit-matchcut`)
        }),
        beat_fit: () => ({
          breadcrumbTitleMsg: {
            id: `y0T67K`
          },
          pathname: Ee(`beatfit`)
        }),
        keyframes_faceswap: e => {
          let t = e == null ? undefined : e.params;
          if (t) {
            if (t.swap_mode === `face` || (t == null ? undefined : t.swap_mode) == null) {
              return {
                breadcrumbTitleMsg: {
                  id: `x473Mv`
                },
                pathname: ye
              };
            } else if (t.swap_mode === `character`) {
              return {
                breadcrumbTitleMsg: {
                  id: `57tP5y`
                },
                pathname: G(`character-swap`)
              };
            } else {
              return null;
            }
          } else {
            return null;
          }
        },
        kling_transition: {
          breadcrumbTitleMsg: {
            id: `6OTcf0`
          },
          pathname: G(`kling-transition`)
        },
        sticker_matchcut: {
          breadcrumbTitleMsg: {
            id: `ZmtRrA`
          },
          pathname: G(`sticker-matchcut`)
        },
        qwen_camera_control: {
          breadcrumbTitleMsg: {
            id: `az3cfi`
          },
          pathname: G(`qwen-camera-control`)
        },
        viral_transform_image: {
          breadcrumbTitleMsg: {
            id: `OacJva`
          },
          pathname: G(`viral-transform--plushies`)
        },
        viral_transform_video: {
          breadcrumbTitleMsg: {
            id: `OacJva`
          },
          pathname: G(`viral-transform--plushies`)
        },
        nano_banana_animal: {
          breadcrumbTitleMsg: {
            id: `1lw6DM`
          },
          pathname: G(`animal-clone`)
        },
        wan2_2_animate_faceswap: {
          breadcrumbTitleMsg: {
            id: `vXYGrO`
          },
          pathname: Te
        },
        wan2_2_animate_v3: e => !e.params || (0, i.t)(e) !== i.r.App ? null : {
          breadcrumbTitleMsg: {
            id: `wrNxhz`
          },
          pathname: G(`fans-studio`)
        },
        game_dump: {
          breadcrumbTitleMsg: {
            id: `lBeucm`
          },
          pathname: G(`game-dump`)
        },
        headshot: {
          breadcrumbTitleMsg: {
            id: `tLelPe`
          },
          pathname: G(`ai-headshot-generator`)
        },
        outpaint: {
          breadcrumbTitleMsg: {
            id: `w6LEIK`
          },
          pathname: G(`expand-image`)
        },
        nano_banana_2_relight: {
          breadcrumbTitleMsg: {
            id: `5XaZi0`
          },
          pathname: G(`relight`)
        },
        nano_banana_2_ai_stylist: {
          breadcrumbTitleMsg: {
            id: `u_s2xi`
          },
          pathname: G(`ai-stylist`)
        },
        character_swap_v2: {
          breadcrumbTitleMsg: {
            id: `kikxqf`
          },
          pathname: G(`character-swap`)
        },
        image_background_remover: {
          breadcrumbTitleMsg: {
            id: `llMMh1`
          },
          pathname: G(`image-background-remover`)
        },
        video_background_remover: {
          breadcrumbTitleMsg: {
            id: `FR1Rb8`
          },
          pathname: G(`video-background-remover`)
        }
      };
    }))();
  }
  function c(e) {
    let t = l[e];
    if (typeof t == `string`) {
      return t;
    } else {
      return p._(t);
    }
  }
  var l;
  function u() {
    return (u = t(() => {
      m();
      i.i();
      l = {
        [i.r.App]: {
          id: `LMUw1U`
        },
        [i.r.Viral]: `Sora Trends`,
        [i.r.DrawToVideo]: `Draw to Video`,
        [i.r.Sketch]: `Sketch to Video`,
        [i.r.UGC]: `UGC`,
        [i.r.Recast]: `Higgsfield Recast`,
        [i.r.Instadump]: `Instadump`,
        [i.r.FashionFactory]: `Fashion Factory`,
        [i.r.KlingOmni]: {
          id: `ePK91l`
        },
        [i.r.CinematicStudioVideo]: `Cinema Studio Video`,
        [i.r.CinematicStudio30Video]: `Cinema Studio 3.0 Video`,
        [i.r.CinematicStudioImage]: `Cinema Studio Image`,
        [i.r.MixedMedia]: {
          id: `h1woWI`
        },
        [i.r.MixedMediaPreview]: {
          id: `h1woWI`
        },
        [i.r.AiInfluencer]: {
          id: `UWlAIU`
        },
        [i.r.Seedance2_0]: `Seedance 2`,
        [i.r.Seedance2_0Fast]: `Seedance 2.0 Fast`,
        [i.r.Seedance2_0Mini]: `Seedance 2.0 Mini`,
        [i.r.SeedanceUnlimited]: `Enhanced Seedance 2.0 Fast`,
        [i.r.SeedanceMiniUnlimited]: `Seedance 2.0 Mini Unlimited`,
        [i.r.Seedance2Unlimited]: `Seedance 2.0`
      };
    }))();
  }
  n(e, {
    i: () => s,
    n: () => u,
    r: () => a,
    t: () => c
  });
});
e(`get-surface-attribute-HXOoL-UO`, e => {
  var i = r(`fans-studio-get-surface-by-params-qJs_0He0`);
  var a = r(`detect-job-surface-DWpA2yWP`);
  var o = r(`job-role-model-vD3O_kKs`);
  var s = r(`attribute-model-factory-2o-N3hDU`);
  var c = r(`format-job-surface-5Dpp9B8k`);
  function l(e, t) {
    if (e.fashion_factory_id) {
      return `fashion-factory`;
    }
    if (e.custom_reference_id && e.image_reference) {
      return `soul-id-reference`;
    }
    if (e.custom_reference_id) {
      return `soul-id`;
    }
    if (e.image_reference) {
      return `reference`;
    }
  }
  function u(e) {
    switch (e) {
      case `soul-id`:
        return `Soul ID`;
      case `reference`:
        return p._({
          id: `KR5KS9`
        });
      case `soul-id-reference`:
        return p._({
          id: `RywWft`
        });
      case `fashion-factory`:
        return `Fashion Factory`;
    }
  }
  function d(e, t) {
    let n = l(e, t);
    if (n) {
      return u(n);
    }
  }
  var f;
  function h() {
    return (h = t(() => {
      m();
      f = function (e) {
        e.SoulId = `soul-id`;
        e.ImageReference = `reference`;
        e.SoulIdReference = `soul-id-reference`;
        e.FashionFactory = `fashion-factory`;
        return e;
      }({});
    }))();
  }
  function g(e) {
    return !_.includes(e);
  }
  var _;
  function v() {
    return (v = t(() => {
      i.i();
      _ = [i.r.App, i.r.Viral, i.r.CinematicStudioImage, i.r.CinematicStudioVideo, i.r.CinematicStudio30Video, i.r.MixedMedia, i.r.MixedMediaPreview, i.r.Seedance2_0, i.r.Seedance2_0Fast, i.r.Seedance2_0Mini, i.r.SeedanceUnlimited, i.r.SeedanceMiniUnlimited, i.r.Seedance2Unlimited];
    }))();
  }
  function y(e, t) {
    if ((t == null ? undefined : t.surface) === `edit`) {
      if (e.is_product_placement) {
        return `productPlacement`;
      } else {
        return `edit`;
      }
    }
    if (e.is_draw) {
      return `draw`;
    }
    if (e.is_ugc) {
      return `ugc`;
    }
    if (e.is_photo_set) {
      return `photoSet`;
    }
  }
  function b(e) {
    switch (e) {
      case `draw`:
        return p._({
          id: `KiIAdu`
        });
      case `edit`:
        return p._({
          id: `ri41N4`
        });
      case `ugc`:
        return p._({
          id: `jp5sq5`
        });
      case `productPlacement`:
        return p._({
          id: `viUOnE`
        });
      case `photoSet`:
        return `Fashion Factory`;
    }
  }
  function x() {
    return (x = t(() => {
      m();
    }))();
  }
  function S(e) {
    let t = C(e);
    let n = [];
    if (t) {
      let e = (0, s.m)({
        label: p._({
          id: `en3oy5`
        }),
        text: t
      }, o.t.Model);
      n.push(e);
    }
    let r = (0, c.r)({
      id: e.jobSetId,
      type: e.jobSetType,
      params: e.rawParams,
      created_at: e.createdAt,
      client_meta: e.clientMeta,
      jobs: [],
      project_id: ``
    });
    if (r) {
      let e = (0, s.h)({
        label: p._({
          id: `en3oy5`
        }),
        prefix: p._({
          id: `VDvaN2`
        }),
        value: r.breadcrumbTitle,
        link: r.pathname
      }, o.t.Feature);
      n.push(e);
    }
    return n;
  }
  function C(e) {
    if (e.jobSetType === R.TEXT2IMAGE_SOUL) {
      let t = d(e.rawParams, e.clientMeta);
      if (t) {
        return t;
      }
    }
    if (e.jobSetType === R.VIDEO_TRANSLATION) {
      return p._({
        id: `wFcvZJ`
      });
    }
    if (e.jobSetType === R.VIDEO_VOICE_CHANGE) {
      return p._({
        id: `2Jxh3E`
      });
    }
    if (e.jobSetType === R.NANO_BANANA) {
      let t = y(e.rawParams, e.clientMeta);
      if (t) {
        return b(t);
      }
    }
  }
  function w() {
    return (w = t(() => {
      c.i();
      x();
      h();
      z();
      m();
      s.g();
      o.n();
    }))();
  }
  function T(e, t) {
    let n = [];
    if (!e) {
      return n;
    }
    if (e.type === i.r.App && e.data) {
      var r;
      var a;
      var l;
      var u;
      var d;
      let t = e.data;
      let i = (0, c.r)({
        id: t.jobSetId,
        type: t.jobSetType,
        params: t.jobSetRawParams,
        client_meta: t.applicationClientMeta
      });
      n.push((0, s.h)({
        label: p._({
          id: `en3oy5`
        }),
        prefix: p._({
          id: `VDvaN2`
        }),
        value: (r = (a = i == null ? undefined : i.breadcrumbTitle) == null ? (l = e.data) == null || (l = l.applicationClientMeta) == null ? undefined : l.name : a) == null ? p._({
          id: `Ef7StM`
        }) : r,
        link: (u = i == null ? undefined : i.pathname) == null ? (d = e.data) != null && (d = d.applicationClientMeta) != null && d.slug ? Se(xe(e.data.applicationClientMeta.slug)) : `/apps` : u
      }, o.t.Feature));
      return n;
    }
    if (e.type === i.r.MixedMediaPreview) {
      n.push((0, s.u)({
        label: p._({
          id: `en3oy5`
        }),
        text: (0, c.t)(e.type),
        beforeImageUrl: t == null ? undefined : t.beforeImageUrl,
        afterImageUrl: t == null ? undefined : t.afterImageUrl
      }, o.t.Feature));
      return n;
    } else {
      n.push((0, s.m)({
        label: p._({
          id: `en3oy5`
        }),
        text: (0, c.t)(e.type)
      }, o.t.Feature));
      return n;
    }
  }
  function ee(e) {
    return (0, a.t)(e);
  }
  function E() {
    return (E = t(() => {
      Ce();
      c.i();
      be();
      a.n();
      c.n();
      i.i();
      m();
      s.g();
      o.n();
    }))();
  }
  n(e, {
    a: () => S,
    c: () => v,
    d: () => h,
    i: () => C,
    l: () => f,
    n: () => T,
    o: () => w,
    r: () => E,
    s: () => g,
    t: () => ee,
    u: () => l
  });
});
e(`credits-config-store-gymfaS5B`, e => {
  function r(e) {
    var t;
    var n;
    if ((t = (n = x.data) == null ? undefined : n.find(t => t.job_set_type === e)) == null) {
      return null;
    } else {
      return t;
    }
  }
  function i(e) {
    var t;
    if ((t = r(e)) == null) {
      return undefined;
    } else {
      return t.cost;
    }
  }
  function a(e) {
    var t;
    let n = r(e);
    if ((t = n == null ? undefined : n.cost.find(e => `cost_units_numerator` in e)) == null) {
      return null;
    } else {
      return t;
    }
  }
  function o(e) {
    var t;
    let n = r(e);
    let i = n == null ? undefined : n.cost.find(e => `max_frames` in e && `cost_per_second` in e);
    if (i) {
      return {
        costPerSecond: i.cost_per_second,
        originalCostPerSecond: (t = i.original_cost_per_second) == null ? i.cost_per_second : t,
        maxFrames: i.max_frames
      };
    } else {
      return null;
    }
  }
  function s(e) {
    var t;
    let n = r(e);
    let i = n == null ? undefined : n.cost.find(e => `reference_fps` in e && `cost_per_second` in e);
    if (i) {
      return {
        costPerSecond: i.cost_per_second,
        originalCostPerSecond: (t = i.original_cost_per_second) == null ? i.cost_per_second : t,
        referenceFps: i.reference_fps
      };
    } else {
      return null;
    }
  }
  function c(e, {
    model: t,
    inputFps: n,
    outputFps: i,
    sourceResolution: a
  }) {
    var o;
    let s = r(e);
    let c = s == null ? undefined : s.cost.filter(e => `input_fps` in e && e.model === t && e.input_fps >= n && e.output_fps >= i && e.source_resolution === a).sort((e, t) => e.input_fps - t.input_fps || e.output_fps - t.output_fps)[0];
    if (c) {
      return {
        costPerSecond: c.cost_per_second,
        originalCostPerSecond: (o = c.original_cost_per_second) == null ? c.cost_per_second : o
      };
    } else {
      return null;
    }
  }
  function l(e, t, {
    creativity: n,
    sourceResolution: r,
    resolution: i
  }) {
    var a;
    var o;
    let s = e == null || (a = e.find(e => e.job_set_type === t)) == null ? undefined : a.cost.find(e => `creativity` in e && e.creativity === n && e.source_resolution === r && e.resolution === i);
    if (s) {
      return {
        costPerSecond: s.cost_per_second,
        originalCostPerSecond: (o = s.original_cost_per_second) == null ? s.cost_per_second : o
      };
    } else {
      return null;
    }
  }
  function u(e, t, n) {
    var i;
    let a = r(e);
    let o = a == null ? undefined : a.cost.find(e => `audio` in e && e.mode === t);
    let s = o == null || (i = o.audio) == null ? undefined : i[n];
    if (s == null) {
      return null;
    } else {
      return {
        costPerSecond: s
      };
    }
  }
  function d(e, t) {
    let n = r(e);
    let i = n == null ? undefined : n.cost.find(e => `mode` in e && `cost_per_second` in e && e.mode === t);
    if (i) {
      return {
        costPerSecond: i.cost_per_second,
        originalCostPerSecond: i.original_cost_per_second
      };
    } else {
      return null;
    }
  }
  function f(e, t, n, r) {
    var i;
    let a = e.find(e => e.job_set_type === t);
    let o = a == null ? undefined : a.cost.find(e => `model` in e && e.model === n);
    let s = o == null ? undefined : o.resolutions.find(e => e.resolution === r);
    if (s) {
      return {
        costPerSecond: s.cost_per_second,
        originalCostPerSecond: (i = s.original_cost_per_second) == null ? s.cost_per_second : i
      };
    } else {
      return null;
    }
  }
  function p(e, t) {
    var n;
    let i = r(e);
    let a = i == null ? undefined : i.cost.find(e => `resolution` in e && `cost_per_second` in e && e.resolution === t);
    if (a) {
      return {
        costPerSecond: a.cost_per_second,
        originalCostPerSecond: (n = a.original_cost_per_second) == null ? a.cost_per_second : n
      };
    } else {
      return null;
    }
  }
  function m(e, t, n) {
    if (n == null || !Number.isFinite(n) || n < 0) {
      return null;
    }
    let r = p(e, t);
    if (!r || !Number.isFinite(r.costPerSecond) || r.costPerSecond <= 0 || !Number.isFinite(r.originalCostPerSecond) || r.originalCostPerSecond <= 0) {
      return null;
    }
    let i = n * r.originalCostPerSecond / r.costPerSecond;
    if (Number.isFinite(i) && i > n) {
      return i;
    } else {
      return null;
    }
  }
  function h(e, t) {
    let n = r(e);
    let i = n == null ? undefined : n.cost.find(e => `resolution` in e && `credits` in e && e.resolution === t);
    if (i) {
      if (i.original_credits === undefined) {
        return {
          credits: i.credits
        };
      } else {
        return {
          credits: i.credits,
          originalCredits: i.original_credits
        };
      }
    } else {
      return null;
    }
  }
  function g(e, t, n) {
    var i;
    let a = r(e);
    let o = a == null ? undefined : a.cost.find(e => `quality` in e && e.quality === t && `resolution` in e && e.resolution === n);
    if (o) {
      return {
        cost: o.cost,
        originalCost: (i = o.original_cost) == null ? o.cost : i
      };
    } else {
      return null;
    }
  }
  function _(e, t, n, i = `video`) {
    var a;
    var o;
    let s = r(e);
    let c = s == null ? undefined : s.cost.find(e => `video` in e && `resolution` in e && e.resolution === t);
    let l = c == null || (a = c[i]) == null ? undefined : a[n];
    if (l) {
      return {
        costPerSecond: l.cost_per_second,
        originalCostPerSecond: l.original_cost_per_second,
        imageCredits: (o = c.image_credits) == null ? 0 : o
      };
    } else {
      return null;
    }
  }
  function v(e, t, n) {
    var i;
    let a = r(e);
    let o = a == null ? undefined : a.cost.find(e => `model` in e && e.model === t);
    let s = o == null ? undefined : o.resolutions.find(e => e.resolution === n);
    if (s) {
      return {
        costPerSecond: s.cost_per_second,
        originalCostPerSecond: (i = s.original_cost_per_second) == null ? s.cost_per_second : i
      };
    } else {
      return null;
    }
  }
  function y(e, t) {
    var n;
    var i;
    let a = (n = r(e)) == null ? undefined : n.cost.find(e => `resolution` in e && e.resolution === t && `video_edit` in e);
    let o = a && `video_edit` in a ? a.video_edit : undefined;
    if (o) {
      return {
        costPerSecond: o.cost_per_second,
        originalCostPerSecond: (i = o.original_cost_per_second) == null ? o.cost_per_second : i
      };
    } else {
      return null;
    }
  }
  function b(e) {
    var t;
    var n;
    if ((t = (n = r(`reframe`)) == null ? undefined : n.cost.find(t => `resolution` in t && t.resolution === e && `cost_per_second` in t && `image_credits` in t && `image_count` in t)) == null) {
      return null;
    } else {
      return t;
    }
  }
  var x;
  function S() {
    return (S = t(() => {
      We();
      x = Ge({
        data: null,
        failed: false
      });
    }))();
  }
  n(e, {
    _: () => l,
    a: () => o,
    c: () => s,
    d: () => m,
    f: () => h,
    g: () => f,
    h: () => v,
    i: () => u,
    l: () => b,
    m: () => y,
    n: () => a,
    o: () => d,
    p: () => _,
    r: () => c,
    s: () => g,
    t: () => x,
    u: () => p,
    v: () => S,
    y: () => i
  });
});
e(`config-jkwoVIZP`, e => {
  var i = r(`credits-config-store-gymfaS5B`);
  function a({
    prompt: e,
    video: t,
    videoDurationSec: n
  }) {
    var r;
    var a;
    let o = t ? {
      video: [{
        id: t.id,
        type: t.type,
        meta: {
          durationSec: n == null ? undefined : n
        }
      }]
    } : undefined;
    if ((r = (a = Ue.credits) == null ? undefined : a.call(Ue, {
      model: `seed_audio_1_5`,
      prompt: {
        instruction: e
      },
      media: o,
      settings: {}
    }, (0, i.y)(R.SEED_AUDIO_1_5))) == null) {
      return null;
    } else {
      return r;
    }
  }
  var o;
  function s() {
    return (s = t(() => {
      i.v();
      z();
      He();
      o = {
        id: `seed_audio_1_5`,
        label: `Seed Audio 1.5`,
        description: `Scenes with up to 6 voices`,
        descriptionMsg: {
          id: `bSnQbh`
        },
        logo: `https://static.higgsfield.ai/public/speech/seed-speech.svg`,
        isNew: true
      };
    }))();
  }
  n(e, {
    n: () => a,
    r: () => s,
    t: () => o
  });
});
e(`config-2kJXQY26`, e => {
  function r(e) {
    let t = u[e].map(e => c[e]).join(``);
    return RegExp(`[^\\s\\d${t}\\u0020-\\u002F\\u003A-\\u0040\\u005B-\\u0060\\u007B-\\u007E\\u2000-\\u206F]`);
  }
  function i(e) {
    let t = d.get(e);
    if (!t) {
      t = r(e);
      d.set(e, t);
    }
    return t;
  }
  function a(e, t) {
    if (!i(e).test(t)) {
      return null;
    }
    for (let {
      id: n
    } of s) {
      if (n !== e && !i(n).test(t)) {
        return n;
      }
    }
    return null;
  }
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
  function x() {
    return (x = t(() => {
      o = {
        minimax: 0.15,
        elevenlabs: 0.15,
        elevenlabs_v4: 0.23,
        elevenlabs_v4_turbo: 0.15,
        vibe_voice: 0.1,
        seed_speech: 0.1,
        seed_audio: 0.04,
        seed_audio_1_5: 0.04,
        qwen_audio: 0.05
      };
      s = [{
        id: `elevenlabs_v4`,
        label: `ElevenLabs v4`,
        description: `Expressive narration with stability and similarity controls`,
        descriptionMsg: {
          id: `1W5OLW`
        },
        logo: `https://static.higgsfield.ai/public/speech/elevenlabs.svg`
      }, {
        id: `elevenlabs_v4_turbo`,
        label: `ElevenLabs v4 Turbo`,
        description: `Fast expressive speech with stability and similarity controls`,
        descriptionMsg: {
          id: `QauH0C`
        },
        logo: `https://static.higgsfield.ai/public/speech/elevenlabs.svg`
      }, {
        id: `elevenlabs`,
        label: `ElevenLabs v3`,
        description: `Emotion and delivery control via inline tags`,
        descriptionMsg: {
          id: `R0kwSP`
        },
        logo: `https://static.higgsfield.ai/public/speech/elevenlabs.svg`
      }, {
        id: `minimax`,
        label: `MiniMax Speech 2.8 HD`,
        description: `High-fidelity single-voice narration`,
        descriptionMsg: {
          id: `hYa20h`
        },
        logo: `https://static.higgsfield.ai/public/speech/minimax.svg`
      }, {
        id: `seed_speech`,
        label: `Seed Speech`,
        description: `Multilingual speech across 30+ languages`,
        descriptionMsg: {
          id: `3hQXaW`
        },
        logo: `https://static.higgsfield.ai/public/speech/seed-speech.svg`
      }, {
        id: `vibe_voice`,
        label: `VibeVoice`,
        description: `Long-form narration for audiobooks and podcasts`,
        descriptionMsg: {
          id: `dtLbrn`
        },
        logo: `https://static.higgsfield.ai/public/speech/vibevoice.svg`
      }];
      c = {
        latin: `A-ɏḀ-ỿ`,
        arabic: `؀-ۿݐ-ݿࢠ-ࣿﭐ-﷿ﹰ-﻿`,
        armenian: `԰-֏`,
        bengali: `ঀ-৿`,
        burmese: `က-႟ꧠ-꧿ꩠ-ꩿ`,
        bulgarian: `Ѐ-ӿ`,
        cyrillic: `Ѐ-ӿԀ-ԯ`,
        ethiopic: `ሀ-፿ᎀ-᎟ⶀ-⷟꬀-꬯`,
        georgian: `Ⴀ-ჿⴀ-⴯`,
        greek: `Ͱ-Ͽἀ-῿`,
        gujarati: `઀-૿`,
        hebrew: `֐-׿יִ-ﭏ`,
        hindi: `ऀ-ॿ`,
        ipa: `ɐ-˿̀-ͯᴀ-ᶿ`,
        japanese: `぀-ゟ゠-ヿ一-鿿ｦ-ﾟ`,
        kannada: `ಀ-೿`,
        korean: `가-힯ᄀ-ᇿ㄰-㆏`,
        lao: `຀-໿`,
        malayalam: `ഀ-ൿ`,
        mandarin: `一-鿿㐀-䶿`,
        marathi: `ऀ-ॿ`,
        nepali: `ऀ-ॿ`,
        odia: `଀-୿`,
        pashto: `؀-ۿݐ-ݿ`,
        persian: `؀-ۿݐ-ݿﭐ-﷿`,
        punjabi: `਀-੿`,
        sindhi: `؀-ۿ`,
        tamil: `஀-௿`,
        telugu: `ఀ-౿`,
        thai: `฀-๿`,
        urdu: `؀-ۿݐ-ݿﭐ-﷿`,
        vietnamese: `A-ɏḀ-ỿ`,
        chinese_yue: `一-鿿㐀-䶿`,
        assamese: `ঀ-৿`,
        javanese: `ꦀ-꧟`,
        kirghiz: `Ѐ-ӿ`,
        lingala: `A-ɏ`,
        somali: `A-ɏ`,
        welsh: `A-ɏ`,
        filipino: `A-ɏ`
      };
      l = `latin.arabic.armenian.assamese.bengali.burmese.cyrillic.ethiopic.georgian.greek.gujarati.hebrew.hindi.ipa.japanese.kannada.korean.lao.malayalam.mandarin.odia.pashto.persian.punjabi.sindhi.tamil.telugu.thai.urdu`.split(`.`);
      u = {
        elevenlabs_v4: l,
        elevenlabs_v4_turbo: l,
        elevenlabs: [`latin`, `arabic`, `armenian`, `assamese`, `bengali`, `cyrillic`, `georgian`, `greek`, `gujarati`, `hebrew`, `hindi`, `japanese`, `kannada`, `korean`, `malayalam`, `mandarin`, `pashto`, `persian`, `punjabi`, `sindhi`, `tamil`, `telugu`, `thai`, `urdu`],
        minimax: [`latin`, `arabic`, `cyrillic`, `greek`, `hebrew`, `hindi`, `japanese`, `korean`, `mandarin`, `chinese_yue`, `persian`, `tamil`, `thai`, `vietnamese`],
        seed_speech: [`latin`, `mandarin`, `japanese`, `korean`],
        vibe_voice: [`latin`, `mandarin`, `chinese_yue`, `japanese`, `korean`, `arabic`, `hindi`],
        qwen_audio: [`latin`, `cyrillic`, `mandarin`, `japanese`, `korean`, `thai`, `vietnamese`],
        seed_audio: [`latin`, `mandarin`, `japanese`, `korean`],
        seed_audio_1_5: [`latin`, `mandarin`, `japanese`, `korean`]
      };
      d = new Map();
      f = [{
        value: 0,
        label: {
          id: `aNlLsX`
        },
        description: {
          id: `GBICu2`
        }
      }, {
        value: 0.5,
        label: {
          id: `-KCZ5b`
        },
        description: {
          id: `FpmCyB`
        }
      }, {
        value: 1,
        label: {
          id: `bJfs2z`
        },
        description: {
          id: `dPD4IV`
        }
      }];
      p = 0.5;
      m = {
        min: 0.5,
        max: 2
      };
      h = {
        min: -12,
        max: 12
      };
      g = {
        min: 0.1,
        max: 2
      };
      _ = [8000, 16000, 22050, 24000, 32000, 44100];
      v = 32000;
      y = [`happy`, `sad`, `angry`, `fearful`, `surprised`, `disgusted`];
      b = `auto.af.ar.bg.ca.cs.da.de.el.en.es.fa.fi.fil.fr.he.hi.hr.hu.id.it.ja.ko.ms.nl.nn.no.pl.pt.ro.ru.sk.sl.sv.ta.th.tr.uk.vi.yue.zh`.split(`.`);
    }))();
  }
  n(e, {
    a: () => b,
    c: () => m,
    d: () => s,
    f: () => a,
    i: () => y,
    l: () => g,
    n: () => f,
    o: () => h,
    p: () => x,
    r: () => v,
    s: () => _,
    t: () => p,
    u: () => o
  });
});
e(`options-F3GvSqHE`, e => {
  function r(e) {
    switch (e) {
      case `seedance_2_0_fast`:
      case `seedance_2_0_mini`:
      case `seedance_unlimited`:
      case `seedance_mini_unlimited`:
      case `private-ui`:
        return [B.R_480, B.R_720];
      case `seedance_2_unlimited`:
        return [B.R_480, B.R_720, B.R_1080];
      default:
        return Object.values(B);
    }
  }
  var i;
  var a;
  var o;
  var s;
  var c;
  var l;
  var u;
  function d() {
    return (d = t(() => {
      he();
      i = {
        [H.AUTO]: {
          id: H.AUTO,
          name: `Auto`,
          nameMsg: {
            id: `R9Khdg`
          }
        },
        [H.R_16x9]: {
          id: H.R_16x9,
          name: `16:9`
        },
        [H.R_9x16]: {
          id: H.R_9x16,
          name: `9:16`
        },
        [H.R_4x3]: {
          id: H.R_4x3,
          name: `4:3`
        },
        [H.R_3x4]: {
          id: H.R_3x4,
          name: `3:4`
        },
        [H.R_1x1]: {
          id: H.R_1x1,
          name: `1:1`
        },
        [H.R_21x9]: {
          id: H.R_21x9,
          name: `21:9`
        }
      };
      a = Object.values(i);
      o = {
        [B.R_480]: {
          id: B.R_480,
          name: `480p`
        },
        [B.R_720]: {
          id: B.R_720,
          name: `720p`
        },
        [B.R_1080]: {
          id: B.R_1080,
          name: `1080p`
        },
        [B.R_4K]: {
          id: B.R_4K,
          name: `4k`
        }
      };
      s = Object.values(o);
      c = {
        high: {
          id: `high`,
          name: `High`,
          nameMsg: {
            id: `yx_fMc`
          },
          description: `Less compression · larger size`,
          descriptionMsg: {
            id: `498qtc`
          }
        },
        standard: {
          id: `standard`,
          name: `Standard`,
          nameMsg: {
            id: `TJBHlP`
          },
          description: `More compression · smaller size`,
          descriptionMsg: {
            id: `YaXYer`
          }
        }
      };
      l = Object.values(c);
      u = {
        id: `r2dqDs`
      };
    }))();
  }
  n(e, {
    a: () => i,
    c: () => s,
    i: () => a,
    l: () => o,
    n: () => r,
    o: () => l,
    r: () => d,
    s: () => c,
    t: () => u
  });
});
e(`config-gPTvs2dv`, e => {
  var i = r(`family-04zgABBW`);
  function a(e) {
    var t;
    if ((t = c.find(t => t.id === e)) == null) {
      return c[0];
    } else {
      return t;
    }
  }
  function o(e) {
    var t;
    var n;
    if ((t = (n = c.find(t => t.id === (e == null ? undefined : e.model))) == null ? undefined : n.id) == null) {
      return l;
    } else {
      return t;
    }
  }
  var s;
  var c;
  var l;
  function u() {
    return (u = t(() => {
      i.c();
      s = 300;
      c = [{
        id: `elevenlabs`,
        label: `ElevenLabs`,
        clipDurationSec: {
          min: 3,
          max: s
        }
      }, {
        id: `seed_audio_1_5`,
        label: `Seed Audio 1.5`,
        isNew: true,
        clipDurationSec: {
          min: i.t.seed_audio_1_5.videoDurationSec.min,
          max: s
        }
      }];
      l = `elevenlabs`;
    }))();
  }
  n(e, {
    i: () => o,
    n: () => a,
    r: () => u,
    t: () => c
  });
});
e(`languages-UgvGxPrD`, e => {
  var r;
  function i() {
    return (i = t(() => {
      r = [{
        key: `eng`,
        label: `English`,
        iconSrc: `https://static.higgsfield.ai/public/flags-rectangular/unitedstates.png`
      }, {
        key: `cmn`,
        label: `Chinese`,
        iconSrc: `https://static.higgsfield.ai/public/flags-rectangular/china.webp`
      }, {
        key: `fra`,
        label: `French`,
        iconSrc: `https://static.higgsfield.ai/public/flags-rectangular/france.webp`
      }, {
        key: `hin`,
        label: `Hindi`,
        iconSrc: `https://static.higgsfield.ai/public/flags-rectangular/india.webp`
      }, {
        key: `ita`,
        label: `Italian`,
        iconSrc: `https://static.higgsfield.ai/public/flags-rectangular/italy.webp`
      }, {
        key: `jpn`,
        label: `Japanese`,
        iconSrc: `https://static.higgsfield.ai/public/flags-rectangular/japan.webp`
      }, {
        key: `kor`,
        label: `Korean`,
        iconSrc: `https://static.higgsfield.ai/public/flags-rectangular/southkorea.png`
      }, {
        key: `por`,
        label: `Portuguese`,
        iconSrc: `https://static.higgsfield.ai/public/flags-rectangular/portugal.webp`
      }, {
        key: `rus`,
        label: `Russian`,
        iconSrc: `https://static.higgsfield.ai/public/flags-rectangular/russia.webp`
      }, {
        key: `tur`,
        label: `Turkish`,
        iconSrc: `https://static.higgsfield.ai/public/flags-rectangular/turkey.webp`
      }, {
        key: `spa`,
        label: `Spanish`,
        iconSrc: `https://static.higgsfield.ai/public/flags-rectangular/spain.webp`
      }, {
        key: `deu`,
        label: `German`,
        iconSrc: `https://static.higgsfield.ai/public/flags-rectangular/germany.webp`
      }, {
        key: `ara`,
        label: `Arabic`,
        iconSrc: `https://static.higgsfield.ai/public/flags-rectangular/saudiarabia.webp`
      }, {
        key: `pol`,
        label: `Polish`,
        iconSrc: `https://static.higgsfield.ai/public/flags-rectangular/poland.webp`
      }, {
        key: `ind`,
        label: `Indonesian`,
        iconSrc: `https://static.higgsfield.ai/public/flags-rectangular/indonesia.webp`
      }, {
        key: `fil`,
        label: `Filipino`,
        iconSrc: `https://static.higgsfield.ai/public/flags-rectangular/philippines.webp`
      }, {
        key: `swe`,
        label: `Swedish`,
        iconSrc: `https://static.higgsfield.ai/public/flags-rectangular/sweden.webp`
      }, {
        key: `fin`,
        label: `Finnish`,
        iconSrc: `https://static.higgsfield.ai/public/flags-rectangular/finland.webp`
      }];
    }))();
  }
  n(e, {
    n: () => r,
    t: () => i
  });
});
e(`dubbing-languages-44OVDdJN`, e => {
  var i = r(`languages-UgvGxPrD`);
  function a(e) {
    return c[e]();
  }
  function o(e, t) {
    var n;
    if ((n = a(e).find(e => e.key === t)) == null) {
      return null;
    } else {
      return n;
    }
  }
  var s;
  var c;
  function l() {
    return (l = t(() => {
      St();
      Mt();
      _t();
      Gt();
      kt();
      wt();
      Ct();
      xt();
      Ot();
      Et();
      Tt();
      Lt();
      gt();
      Rt();
      Dt();
      yt();
      bt();
      jt();
      Ht();
      vt();
      At();
      Ut();
      Pt();
      Wt();
      Vt();
      Nt();
      Ft();
      It();
      zt();
      Bt();
      m();
      i.t();
      s = [{
        key: `cmn`,
        label: {
          id: `h1IXFK`
        },
        Flag: Ye
      }, {
        key: `eng`,
        label: {
          id: `lYGfRP`
        },
        Flag: ut
      }, {
        key: `jpn`,
        label: {
          id: `dFtidv`
        },
        Flag: qe
      }, {
        key: `kor`,
        label: {
          id: `h6S9Yz`
        },
        Flag: Qe
      }, {
        key: `deu`,
        label: {
          id: `DDcvSo`
        },
        Flag: Jt
      }, {
        key: `fra`,
        label: {
          id: `nLC6tu`
        },
        Flag: ht
      }, {
        key: `por`,
        label: {
          id: `R7-D0_`
        },
        Flag: lt
      }, {
        key: `por-PT`,
        label: {
          id: `512Uma`
        },
        Flag: tt
      }, {
        key: `spa`,
        label: {
          id: `UYPXPZ`
        },
        Flag: Xt
      }, {
        key: `spa-MX`,
        label: {
          id: `CdooNf`
        },
        Flag: Zt
      }, {
        key: `tha`,
        label: {
          id: `SUr44j`
        },
        Flag: dt
      }, {
        key: `ind`,
        label: {
          id: `BQukYF`
        },
        Flag: Ze
      }, {
        key: `vie`,
        label: {
          id: `fROFIL`
        },
        Flag: ft
      }, {
        key: `msa`,
        label: {
          id: `tF97tn`
        },
        Flag: Kt
      }, {
        key: `fil`,
        label: {
          id: `WjKugR`
        },
        Flag: mt
      }, {
        key: `ita`,
        label: {
          id: `Lj7sBL`
        },
        Flag: ot
      }, {
        key: `rus`,
        label: {
          id: `nji0_X`
        },
        Flag: ct
      }, {
        key: `nld`,
        label: {
          id: `KIjvtr`
        },
        Flag: Ke
      }, {
        key: `pol`,
        label: {
          id: `trnWaw`
        },
        Flag: Yt
      }, {
        key: `tur`,
        label: {
          id: `Kz91g_`
        },
        Flag: nt
      }, {
        key: `swe`,
        label: {
          id: `UaISq3`
        },
        Flag: st
      }, {
        key: `ara`,
        label: {
          id: `8HV3WN`
        },
        Flag: rt
      }, {
        key: `fin`,
        label: {
          id: `USZ2N6`
        },
        Flag: et
      }, {
        key: `dan`,
        label: {
          id: `Fo2vDn`
        },
        Flag: $e
      }, {
        key: `nor`,
        label: {
          id: `1IipHp`
        },
        Flag: pt
      }, {
        key: `ces`,
        label: {
          id: `w9VTXG`
        },
        Flag: qt
      }, {
        key: `hun`,
        label: {
          id: `mkWad2`
        },
        Flag: Je
      }, {
        key: `ell`,
        label: {
          id: `CZXzs4`
        },
        Flag: Xe
      }, {
        key: `ron`,
        label: {
          id: `uJc01W`
        },
        Flag: it
      }, {
        key: `hin`,
        label: {
          id: `tGjibo`
        },
        Flag: at
      }];
      c = {
        elevenlabs: () => i.n,
        seed_audio_1_5: () => s.map(({
          key: e,
          label: t,
          Flag: n
        }) => ({
          key: e,
          label: p._(t),
          Flag: n
        }))
      };
    }))();
  }
  n(e, {
    n: () => a,
    r: () => l,
    t: () => o
  });
});
e(`mixed-media-color-keys-S_BTmm6w`, e => {
  function r(e) {
    return i.includes(e.toLowerCase());
  }
  var i;
  var a;
  function o() {
    return (o = t(() => {
      i = [`background`, `glow_color`, `background_color`, `main_instrument_color`, `color_of_1_fragment`, `color_of_2_fragment`, `color_of_outline`, `color_of_the_background`, `color`, `color_1`, `color_2`, `color_of_mid_layer`, `color_of_main_char`, `mid_layer_color`, `main_object_color`, `outline_color`, `first_color`, `second_color`, `third_color`, `fourh_color`, `first_fragment_color`, `second_fragment_color`];
      a = {
        background: {
          id: `GtJbUa`
        },
        glow_color: {
          id: `OdlKor`
        },
        background_color: {
          id: `k1bLf-`
        },
        main_instrument_color: {
          id: `LIJlqQ`
        },
        color_of_1_fragment: {
          id: `3AH5z9`
        },
        color_of_2_fragment: {
          id: `EaURaR`
        },
        color_of_outline: {
          id: `jjZrla`
        },
        color_of_the_background: {
          id: `vZDx8v`
        },
        color: {
          id: `jZlrte`
        },
        color_1: {
          id: `JBqUgT`
        },
        color_2: {
          id: `cekI21`
        },
        color_of_mid_layer: {
          id: `X49iKd`
        },
        color_of_main_char: {
          id: `YfbwPW`
        },
        mid_layer_color: {
          id: `ExILFF`
        },
        main_object_color: {
          id: `FX5X_z`
        },
        outline_color: {
          id: `eG1kGd`
        },
        first_color: {
          id: `1By7eq`
        },
        second_color: {
          id: `gKDrBX`
        },
        third_color: {
          id: `kiYGRt`
        },
        fourh_color: {
          id: `U3YP9P`
        },
        first_fragment_color: {
          id: `pJ51fL`
        },
        second_fragment_color: {
          id: `AmML4l`
        }
      };
    }))();
  }
  n(e, {
    n: () => o,
    r: () => r,
    t: () => a
  });
});
e(`gpt-image-2-5-model-FxNLrAdK`, e => {
  function r(e) {
    if ((e == null ? undefined : e.model) === `sunburst`) {
      return `gpt-image-2-5-sunburst`;
    } else {
      return `gpt-image-2-5-flare`;
    }
  }
  function i(e) {
    if ((e == null ? undefined : e.model) === `sunburst`) {
      return ue;
    } else {
      return k;
    }
  }
  function a() {
    return (a = t(() => {
      M();
      x();
    }))();
  }
  n(e, {
    n: () => i,
    r: () => a,
    t: () => r
  });
});
e(`type-job-set-formatter-8f4DX88A`, e => {
  var i = r(`gpt-image-2-5-model-FxNLrAdK`);
  function a(e, t) {
    var n;
    if (e === R.GPT_IMAGE_2_5) {
      return (0, i.n)(t);
    } else if ((n = o[e]) == null) {
      return ``;
    } else {
      return n;
    }
  }
  var o;
  function s() {
    return (s = t(() => {
      i.r();
      Ae();
      P();
      te();
      ae();
      S();
      E();
      N();
      z();
      o = {
        [R.VIRAL_HUB_RENDERED_IMAGE]: `Viral Preset Image`,
        [R.VIRAL_HUB_RENDERED_VIDEO]: `Viral Preset Video`,
        [R.TEXT2IMAGE]: `ChatGPT`,
        [R.TEXT2IMAGE_GPT]: `ChatGPT`,
        [R.TEXT2IMAGE_SOUL]: `Higgsfield Soul`,
        [R.TEXT2IMAGE_SOUL_V2]: `Higgsfield Soul 2.0`,
        [R.SOUL_CINEMATIC]: `Soul Cinema`,
        [R.SOUL_CINEMA_1_5]: `Soul Cinema 1.5`,
        [R.SOUL_CINEMA_1_5_SEREGA]: `Soul Cinema 1.5 Serega`,
        [R.TEXT2SPEECH]: `Higgsfield Speak`,
        [R.FLUX_KONTEXT]: `Flux Kontext Max`,
        [R.FLUX_2]: `Flux 2.0`,
        [R.IMAGE2VIDEO]: `Higgsfield DOP`,
        [R.IMAGE2VIDEO_V2]: `Higgsfield DOP`,
        [R.WAN2_2]: `Wan 2.2`,
        [R.WAN2_2_VIDEO]: `Wan 2.2 Video`,
        [R.WAN2_2_IMAGE]: `Wan 2.2`,
        [R.WAN2_2_SPEAK]: `Wan 2.2 Speak`,
        [R.WAN2_2_ANIMATE]: `Wan 2.2 Animate`,
        [R.GAME_DUMP]: `Game dump`,
        [R.AI_STYLIST]: `AI Stylist`,
        [R.AI_INFLUENCER]: `AI Influencer`,
        [R.AI_INFLUENCER_SHEET]: `AI Influencer`,
        [R.NANO_BANANA_OUTFIT_COLLAGE]: `Higgsfield Outfit Collage`,
        [R.WAN2_2_ANIMATE_V3]: `Higgsfield Recast`,
        [R.WAN2_2_ANIMATE_REVOICE]: `Higgsfield Recast`,
        [R.WAN2_2_ANIMATE_V2]: `Wan 2.2 Animate V2`,
        [R.WAN2_5_VIDEO]: `Wan 2.5`,
        [R.IMAGE2VIDEO_MIX]: `Higgsfield Mix Motion`,
        [R.IMAGE2VIDEO_EXTEND]: `Higgsfield Speak`,
        [R.CANVAS]: `Product Placement`,
        [R.CANVAS_SOUL]: `Soul Inpaint`,
        [R.MINIMAX_HAILUO]: `Minimax Hailuo`,
        [R.MINIMAX_H3]: `MiniMax H3`,
        [R.MINIMAX_H3_MAX]: `MiniMax H3 Max`,
        [R.MINIMAX_H3_HIGHSPEED]: `MiniMax H3 Highspeed`,
        [R.MINIMAX_H3_LITE]: `MiniMax H3 Lite`,
        [R.FLUX_3_VIDEO]: `FLUX.3 Video`,
        [R.FLUX_3_VIDEO_EDIT]: `FLUX.3 Video Edit`,
        [R.FLUX_3_1_VIDEO]: W.flux_3_1_video,
        [R.MINIMAX_HAILUO_DRAW]: `Minimax Draw To Video`,
        [R.SEEDANCE]: `Seedance Pro`,
        [R.SEEDANCE_DRAW]: `Seedance Pro`,
        [R.VEO3]: `Google Veo 3`,
        [R.VEO3_SPEAK]: `Google Veo 3 Speak`,
        [R.VEO3_DRAW]: `Google Veo 3 Draw To Video`,
        [R.TOPAZ_IMAGE]: `Topaz Upscale`,
        [R.TOPAZ_IMAGE_GENERATIVE]: `Topaz Upscale`,
        [R.TOPAZ_VIDEO]: `Topaz Video Upscale`,
        [R.BYTEDANCE_IMAGE_UPSCALE]: `ByteDance Upscale`,
        [R.BYTEDANCE_VIDEO_UPSCALE]: `ByteDance Video Upscale`,
        [R.FLUX_VIDEO_UPSCALE]: `FLUX.3 Upscale`,
        [R.DEPTH_ANYTHING_VIDEO]: `Depth Map`,
        [R.SAM_3_VIDEO]: `Remove Background`,
        [R.FPS_BOOST]: `FPS Boost`,
        [R.TOPAZ_HYPERION_2_5]: `SDR to HDR`,
        [R.KLING]: `Kling`,
        [R.NANO_BANANA]: `Nano Banana`,
        [R.NANO_BANANA_2]: `Nano Banana Pro`,
        [R.NANO_BANANA_2_1]: re,
        [R.NANO_BANANA_3]: ve,
        [R.NANO_BANANA_PRO_UNLIMITED]: `Nano Banana Pro`,
        [R.NANO_BANANA_FLASH]: `Nano Banana 2`,
        [R.SEEDREAM]: `Seedream 4.0`,
        [R.SYNC_SO]: `Sync Lipsync 3`,
        [R.CONCAT_VIDEOS]: ``,
        [R.TEXT2KEYFRAMES]: `Higgsfield Popcorn`,
        [R.INFINITE_TALK]: `Infinite Talk`,
        [R.Kling_LipSync]: `Kling Lipsync`,
        [R.Hummingbird]: ``,
        [R.KlingSpeak]: `Kling Avatars 2.0`,
        [R.Wan2_5_Speak]: `Wan 2.5 Speak`,
        [R.KEYFRAMES_FACESWAP]: `Higgsfield Faceswap`,
        [R.VEO3_1_VIDEO]: `Google Veo 3.1`,
        [R.VEO3_1_LITE]: `Veo 3.1 Lite`,
        [R.GEMINI_OMNI]: `Gemini Omni Flash`,
        [R.GEMINI_OMNI_FLASH_1_1]: `Gemini Omni Flash 1.1`,
        [R.GEMINI_OMNI_FLASH_1_2]: `Gemini Omni Flash 1.2`,
        [R.VEO3_1_SPEAK]: `Google Veo 3.1 Speak`,
        [R.SORA2_VIDEO]: `Sora 2 Video`,
        [R.SORA2_UPSCALE]: `Sora 2 Upscale`,
        [R.SORA2_ENHANCER]: `Sora 2`,
        [R.WAN2_2_ANIMATE_FACESWAP]: `Wan 2.2 Faceswap`,
        [R.KLING_TRANSITION]: `Kling Transition`,
        [R.BEAT_FIT]: `Urban cuts`,
        [R.QWEN_CAMERA_CONTROL]: `Higgsfield Angles`,
        [R.NANO_BANANA_ANIMAL]: `Higgsfield App`,
        [R.NANO_BANANA_CLOTHING_CLEANER]: `Higgsfield App`,
        [R.VIRAL_TRANSFORM_VIDEO]: `Plushies`,
        [R.VIRAL_TRANSFORM_IMAGE]: `Plushies`,
        [R.STICKER_MATCHCUT]: `Sticker Matchcut`,
        [R.OUTFIT_MATCHCUT]: `Outfit Matchcut`,
        [R.KLING_VIDEO_REFERENCE]: `Kling Video Reference`,
        [R.KLING_VIDEO_EDIT]: `Kling Video Edit`,
        [R.VIDEO_SCENE_EDIT]: `Video Edit`,
        [R.KLING_OMNI_FLF]: `Kling Omni Flf`,
        [R.KLING_OMNI_IMAGE_REFERENCE]: `Kling Omni Image Reference`,
        [R.KLING_O1_IMAGE]: `Kling O1 Image`,
        [R.KLING_2_6]: `Kling 2.6`,
        [R.KLING_2_6_LIPSYNC]: `Kling 2.6 Lipsync`,
        [R.Z_IMAGE]: `Z Image`,
        [R.HEADSHOT]: `Headshot`,
        [R.OUTPAINT]: `Outpaint`,
        [R.SEEDREAM_V4_5]: `Seedream 4.5`,
        [R.SEEDREAM_V5_LITE]: `Seedream 5.0 lite`,
        [R.SEEDREAM_V5_PRO]: `Seedream 5.0 Pro`,
        [R.SEEDREAM_5_0_FLASH]: `Seedream 5.0 Flash`,
        [R.SEEDREAM_5_5]: `Seedream 5.5`,
        [R.MINIMAX_H3_IMAGE]: `MiniMax H3 Image`,
        [R.KLING_IMAGE_4_0]: `Kling Image 4.0`,
        [R.SKIN_ENHANCER]: `Skin Enhancer`,
        [R.NANO_BANANA_2_LITE]: `Nano Banana 2 Lite`,
        [R.NANO_BANANA_2_RELIGHT]: `Re-Light`,
        [R.NANO_BANANA_2_UPSCALE]: `Shots Upscale`,
        [R.NANO_BANANA_2_SHOTS]: `Shots`,
        [R.NANO_BANANA_2_ZOOMS]: `Zooms`,
        [R.VIDEO_WAN_26]: `Wan 2.6`,
        [R.VIDEO_WAN_27]: `Wan 2.7`,
        [R.VIDEO_WAN_30]: `Wan 3.0`,
        [R.VIDEO_WAN_30_PRIME]: `Wan 3.0 Prime`,
        [R.MAGI_2]: `MAGI-2`,
        [R.VIDEO_HAPPY_WAN]: `Happy Wan`,
        [R.VIDEO_HAPPY_WAN_PRIME]: `Happy Wan Prime`,
        [R.HAPPY_WONDER]: `Happy Wonder`,
        [R.HIGGSFIELD_WONDER]: `Higgsfield Wonder`,
        [R.HIGGSFIELD_WONDER_LITE]: `Higgsfield Wonder Lite`,
        [R.OPEN_AI_HAZEL]: A,
        [R.OPEN_AI_HAZEL_MINI]: T,
        [R.GROK_IMAGE]: `Grok Imagine`,
        [R.GROK_IMAGE_2_0]: `Grok Imagine 2.0`,
        [R.FLUX_3_IMAGE]: `FLUX 3 Image`,
        [R.FLUX_3_1_IMAGE]: `FLUX 3.1 Image`,
        [R.IDEOGRAM_4_5]: `Ideogram 4.5`,
        [R.IDEOGRAM_4_6]: `Ideogram 4.6`,
        [R.IDEOGRAM_4_5_PRECISE_EDIT]: `Ideogram 4.5 Precise Edit`,
        [R.IDEOGRAM_4_6_PRECISE_EDIT]: `Ideogram 4.6 Precise Edit`,
        [R.IDEOGRAM_VECTOR]: `Ideogram Vector 1.0`,
        [R.RECRAFT_V4_1]: `Recraft V4.1`,
        [R.RECRAFT_V4_STYLES]: `Recraft V4 Styles`,
        [R.IMAGEGEN_2_0]: L,
        [R.GPT_IMAGE_2_5]: `GPT Image 2.5`,
        [R.GPT_IMAGE_2_6]: `GPT Image 2.6 Sunburst`,
        [R.GPT_IMAGE_2_6_FLARE]: `GPT Image 2.6 Flare`,
        [R.GPT_IMAGE_2]: L,
        [R.GPT_IMAGE_2_UNLIMITED]: L,
        [R.CINEMATIC_STUDIO_IMAGE]: `Cinema Studio Image`,
        [R.CINEMATIC_STUDIO_IMAGE_GRID]: `Cinema Studio Image`,
        [R.CINEMATIC_STUDIO_IMAGE_2_5]: `Cinema Studio Image 2.5`,
        [R.CINEMATIC_STUDIO_VIDEO]: `Cinema Studio Video`,
        [R.KLING_2_6_MOTION_CONTROL]: `Kling 2.6 Motion Control`,
        [R.KLING_3_MOTION_CONTROL]: `Kling 3.0 Motion Control`,
        [R.AD_MULTIPLIER]: `Higgsfield Multiplier`,
        [R.AD_MULTIPLIER_V2]: `Ad Multiplier`,
        [R.AI_REELS]: `Shorts Studio`,
        [R.AI_REELS_RESULT]: `Shorts Studio`,
        [R.DRAMAS]: `Micro Dramas`,
        [R.MUSIC_CARDS]: `Musical Cards`,
        [R.HIGGSFIELD_MULTIPLIER_MOTION_CONTROL]: `Higgsfield Multiplier`,
        [R.RESTYLE]: `Higgsfield Genjutsu - Restyle`,
        [R.HF_EVOLUTION]: `Higgsfield Evolution`,
        [R.INTONE]: `Higgsfield Intone`,
        [R.WHAT_IF]: `What If`,
        [R.KATANA]: `Higgsfield Katana`,
        [R.HF_MULT_MOTION_CONTROL]: `Higgsfield Genjutsu - Motion Transfer`,
        [R.HF_MULT_MOTION_CONTROL_FLASH]: W[`genjutsu-flash`],
        [R.HF_MULT_REPLACE_OBJECT_FLASH]: W[`genjutsu-flash`],
        [R.AI_INFLUENCER_MOTION_CONTROL_FLASH]: W[`genjutsu-flash`],
        [R.AI_INFLUENCER_REPLACE_OBJECT_FLASH]: W[`genjutsu-flash`],
        [R.AI_INFLUENCER_MOTION_CONTROL]: `Higgsfield Genjutsu - Motion Transfer`,
        [R.AI_INFLUENCER_REPLACE_OBJECT]: `Higgsfield Genjutsu - Object Swap`,
        [R.AI_INFLUENCER_RESTYLE]: `Higgsfield Genjutsu - Restyle`,
        [R.HF_MULT_REPLACE_OBJECT]: `Higgsfield Genjutsu - Object Swap`,
        [R.SCENE_SWITCH]: `Higgsfield Hybrid`,
        [R.SEEDANCE_1_5]: `Seedance 1.5 Pro`,
        [R.SEEDANCE_2_0_FAST]: `Seedance 2.0 Fast`,
        [R.SEEDANCE_2_0]: `Seedance 2.0`,
        [R.SEEDANCE_2_5]: `Seedance 2.5`,
        [R.SEEDANCE_2_5_FLASH]: `Seedance 2.5 Flash`,
        [R.VIDEO_MODEL_PREVIEW]: `Unknown`,
        [R.SEEDANCE_2_5_KLING_UPSCALE]: `Higgsfield Enhance`,
        [R.SEEDANCE_2_UNLIMITED]: `Seedance 2.0`,
        [R.SEEDANCE_2_0_MINI]: `Exclusive Seedance 2.0 Mini`,
        [R.SEEDANCE_UNLIMITED]: `Enhanced Seedance 2.0 Fast`,
        [R.SEEDANCE_MINI_UNLIMITED]: `Exclusive Seedance 2.0 Mini Unlimited`,
        [R.VIDEO_EXPLAINER]: `Higgsfield Explainer`,
        [R.MARKETING_STUDIO]: `Marketing Studio`,
        [R.MARKETING_STUDIO_IMAGE]: me,
        [R.CINEMATIC_STUDIO_3_0]: `Cinema Studio 3.0 Video`,
        [R.NEXT_SHOTS]: `What’s Next?`,
        [R.CHARACTER_SWAP_V2]: `Character Swap V2`,
        [R.MIXED_MEDIA]: `Mixed Media`,
        [R.MIXED_MEDIA_PREVIEW]: `Mixed Media Preview`,
        [R.VIBE_MOTION]: `Vibe Motion`,
        [R.GROK_VIDEO]: `Grok Imagine`,
        [R.GROK_VIDEO_V15]: `Grok Imagine 1.5`,
        [R.GROK_VIDEO_V15_LITE]: `Grok Imagine 1.5 Lite`,
        [R.GROK_VIDEO_EDIT]: `Grok Imagine Edit`,
        [R.KLING_3_0]: `Kling 3.0`,
        [R.KLING_3_UNLIMITED]: `Kling 3.0`,
        [R.KLING_3_0_TURBO]: `Kling 3.0 Turbo`,
        [R.KLING_4_0]: `Kling 4.0`,
        [R.KLING_O3_FLF]: `Kling 3.0 Omni`,
        [R.KLING_O3_IMAGE_REFERENCE]: `Kling 3.0 Omni`,
        [R.CINEMATIC_STUDIO_VIDEO_V2]: `Cinema Studio Video`,
        [R.CINEMATIC_STUDIO_VIDEO_V3]: `Cinema Studio Video 3.0`,
        [R.CINEMATIC_STUDIO_VIDEO_V3_5]: `Cinema Studio Video 3.5`,
        [R.CINEMATIC_STUDIO_VIDEO_V4_0]: `Cinema Studio Video 4.0`,
        [R.CINEMATIC_VIDEO_RELIGHT]: `Relight`,
        [R.CINEMATIC_VIDEO_INPAINT]: `Edit Color Palette`,
        [R.VIDEOSHOP_RELIGHT]: `Editing Room Relight`,
        [R.VIDEOSHOP_EDIT]: `Editing Room Edit`,
        [R.VIDEOSHOP_CAMERA_MOVE]: `Editing Room Camera Move`,
        [R.VIDEOSHOP_GENJUTSU]: `Editing Room Genjutsu`,
        [R.CAMEO]: `Higgsfield Isekai`,
        [R.IMAGE_AUTO]: `Auto`,
        [R.CINEMATIC_STUDIO_IMAGE_3D]: `3D Image`,
        [R.CINEMATIC_STUDIO_IMAGE_3D_RECOMPOSITION]: `3D Image Shot`,
        [R.TEXT2SPEECH_V2]: `Voice Over`,
        [R.ELEVENLABS_V4]: `Voice Over`,
        [R.ELEVENLABS_V4_TURBO]: `Voice Over`,
        [R.DRAW_TO_VIDEO]: `Draw to Edit`,
        [R.CINEMATIC_VIDEO_EDITOR]: `Cinematic Video Editor`,
        [R.VIDEO_CHARACTER_ASSET]: `Video Character Asset`,
        [R.VIDEO_VOICE_CHANGE]: `Video Voice Change`,
        [R.VIDEO_TRANSLATION]: `Video Translation`,
        [R.CAST_BUILDER]: `Soul Cast`,
        [R.SOUL_LOCATION]: `Soul Location`,
        [R.SOUL_LOCATION_EDIT]: `Soul Location Edit`,
        [R.CAST_EDIT]: `Soul Cast Edit`,
        [R.CINEMATIC_STUDIO_2_5_EDIT]: `Cinema Studio 2.5 Edit`,
        [R.SOUL_CINEMA_STUDIO]: `Soul Cinema Studio`,
        [R.CINEMATIC_STUDIO_SOUL_CAST]: `Cinema Studio Soul Cast`,
        [R.CINEMATIC_STUDIO_SOUL_LOCATION]: `Cinema Studio Soul Location`,
        [R.CINEMATIC_STUDIO_3_0_IMAGE_EDIT]: `Cinema Studio 3.0 Edit`,
        [R.IMAGE_BACKGROUND_REMOVER]: `Background Remover`,
        [R.FLUX_2_PRO_OUTPAINT]: `Expand & Crop`,
        [R.VIDEO_BACKGROUND_REMOVER]: `Video Background Remover`,
        [R.IP_DETECTION]: `IP Detection`,
        [R.BD_STUDIO_KLING]: `BD Studio Kling`,
        [R.CLAUDESFIELD_IMAGE]: `Claudesfield`,
        [R.BD_STUDIO_SORA2]: `BD Studio Sora2`,
        [R.BD_STUDIO_SOUL_CAST]: `Soul Cast`,
        [R.BD_STUDIO_SOUL_LOCATION]: `Soul Location`,
        [R.CHARACTER_SHEET]: `Character Sheets`,
        [R.CHARACTER_SHEET_VIBE]: `Character Sheets`,
        [V]: `Marketing Storyboard`,
        [R.HAPPY_HORSE_VIDEO]: `HappyHorse`
      };
    }))();
  }
  n(e, {
    n: () => s,
    r: () => o,
    t: () => a
  });
});
e(`job-set-formatter-cZWE-abh`, e => {
  var i = r(`type-job-set-formatter-8f4DX88A`);
  var a;
  function o() {
    return (o = t(() => {
      z();
      a = {
        [R.TEXT2IMAGE]: `ChatGPT`,
        [R.TEXT2IMAGE_GPT]: `ChatGPT`,
        [R.TEXT2IMAGE_SOUL]: `Higgsfield Soul`,
        [R.FLUX_KONTEXT]: `Flux Context Max`,
        [R.WAN2_2_IMAGE]: `Wan 2.2`,
        [R.CANVAS]: {
          id: `wQ_c9M`
        },
        [R.CANVAS_SOUL]: {
          id: `x6nDLJ`
        },
        [R.TOPAZ_IMAGE]: {
          id: `lvdZMW`
        },
        [R.TOPAZ_IMAGE_GENERATIVE]: {
          id: `lvdZMW`
        },
        [R.BYTEDANCE_IMAGE_UPSCALE]: {
          id: `dczLkw`
        },
        [R.SEEDREAM]: `Seedream 4.0`,
        [R.OUTPAINT]: {
          id: `3HIhgz`
        },
        [R.TEXT2KEYFRAMES]: `Higgsfield Popcorn`,
        [R.KEYFRAMES_FACESWAP]: `Higgsfield Faceswap`,
        [R.CINEMATIC_STUDIO_IMAGE]: `Cinema Studio`,
        [R.CINEMATIC_STUDIO_IMAGE_GRID]: `Cinema Studio`,
        [R.CINEMATIC_STUDIO_IMAGE_2_5]: `Cinema Studio 2.5`,
        [R.SOUL_LOCATION]: {
          id: `4F_IYx`
        },
        [R.CLAUDESFIELD_IMAGE]: `Claudesfield`,
        [R.SOUL_CINEMA_STUDIO]: `Soul Cinema Studio`,
        [R.CINEMATIC_STUDIO_SOUL_CAST]: `Cinema Studio Soul Cast`,
        [R.CINEMATIC_STUDIO_SOUL_LOCATION]: {
          id: `pQbt6p`
        },
        [R.CINEMATIC_STUDIO_3_0_IMAGE_EDIT]: {
          id: `D2Ipp4`
        }
      };
    }))();
  }
  var s;
  function c() {
    return (c = t(() => {
      Ae();
      z();
      i.n();
      s = {
        "genjutsu-flash": W[`genjutsu-flash`],
        hf_mult_motion_control_flash: i.r[R.HF_MULT_MOTION_CONTROL_FLASH],
        hf_mult_replace_object_flash: i.r[R.HF_MULT_REPLACE_OBJECT_FLASH],
        ai_influencer_motion_control_flash: i.r[R.AI_INFLUENCER_MOTION_CONTROL_FLASH],
        ai_influencer_replace_object_flash: i.r[R.AI_INFLUENCER_REPLACE_OBJECT_FLASH],
        evolution: i.r[R.HF_EVOLUTION],
        tsukuyomi: i.r[R.SCENE_SWITCH],
        hf_evolution: i.r[R.HF_EVOLUTION],
        intone: i.r[R.INTONE],
        cameo: i.r[R.CAMEO],
        restyle: i.r[R.RESTYLE],
        lite: `Higgsfield Lite`,
        turbo: `Higgsfield Turbo`,
        standard: `Higgsfield Standard`,
        "veo-3-preview": `Veo-3`,
        higgsfield_speak_v2: `Speak v2`,
        "veo-3-fast": `Veo-3 Fast`,
        minimax: `Minimax 2.0`,
        "minimax-fast": `Minimax 2.0 Fast`,
        "minimax-2.3": `Minimax 2.3`,
        "minimax-2.3-fast": `Minimax 2.3 Fast`,
        minimax_h3: `MiniMax H3`,
        minimax_h3_max: `MiniMax H3 Max`,
        minimax_h3_highspeed: `MiniMax H3 Highspeed`,
        minimax_h3_lite: `MiniMax H3 Lite`,
        flux_3_video: W.flux_3_video,
        flux_3_video_edit: W.flux_3_video_edit,
        flux_3_1_video: W.flux_3_1_video,
        wan3_0: `Wan 3.0`,
        wan3_0_prime: `Wan 3.0 Prime`,
        happy_wan: `Happy Wan`,
        happy_wan_prime: `Happy Wan Prime`,
        happy_wonder: `Happy Wonder`,
        magi_2: `MAGI-2`,
        higgsfield_wonder: W.higgsfield_wonder,
        higgsfield_wonder_lite: W.higgsfield_wonder_lite,
        seedance_pro: `Seedance`,
        seedance_pro_fast: `Seedance Fast`,
        hf_fnf_video: `Cinema Studio 3.0 Video`,
        cinematic_studio_video_3_5: `Cinema Studio Video 3.5`,
        cinematic_studio_video_4_0: `Cinema Studio Video 4.0`,
        wan: `Wan 2.2`,
        wan_fast: `Wan 2.2 Fast`,
        "kling-v2-1": `Kling 2.1`,
        "kling-v2-1-master": `Kling 2.1 Master`,
        "kling-v2-5-turbo": `Kling 2.5 Turbo`,
        wan2_2_animate_mix: `WAN 2.2 Animate`,
        wan2_2_animate_move: `WAN 2.2 Animate`,
        wan2_2_animate_v2_mix: `WAN 2.2 Animate`,
        wan2_2_animate_v2_move: `WAN 2.2 Animate`,
        "wan2_5_video-fast": `Wan 2.5 Video Fast`,
        "veo-3-1-preview": `Veo 3.1`,
        "veo-3-1-fast": `Veo 3.1 Fast`,
        "veo-3-1-lite": `Veo 3.1 Lite`,
        "gemini-omni": `Gemini Omni Flash`,
        "gemini-omni-flash-1-1": `Gemini Omni Flash 1.1`,
        gemini_omni_flash_1_1_edit: `Gemini Omni Flash 1.1 Edit`,
        gemini_omni_flash_1_1_extend: `Gemini Omni Flash 1.1 Extend`,
        "gemini-omni-flash-1-2": `Gemini Omni Flash 1.2`,
        gemini_omni_flash_1_2_edit: `Gemini Omni Flash 1.2 Edit`,
        gemini_omni_flash_1_2_extend: `Gemini Omni Flash 1.2 Extend`,
        open_sora_video: `Sora Video`,
        "sora-pro": `Sora Pro`,
        "sora-2": `Sora 2`,
        "sora-2-pro": `Sora 2 Pro`,
        "sora-2-max": `Sora 2 Max`,
        "sora-2-pro-max": `Sora 2 Pro Max`,
        "wan2-2-animate-v3": `todo:wan2-2-animate-v3`,
        "wan2-2-animate-revoice": `todo:wan2-2-animate-revoice`,
        [R.CINEMATIC_STUDIO_VIDEO]: `Cinema Studio`,
        [R.CINEMATIC_STUDIO_VIDEO_V2]: `Cinema Studio`,
        [R.BYTEDANCE_VIDEO_UPSCALE]: `ByteDance Upscale`,
        [R.FLUX_VIDEO_UPSCALE]: `FLUX.3 Upscale`,
        [R.DEPTH_ANYTHING_VIDEO]: `Depth Map`,
        [R.SAM_3_VIDEO]: `Remove Background`,
        [R.FPS_BOOST]: `FPS Boost`,
        [R.TOPAZ_HYPERION_2_5]: `SDR to HDR`,
        [R.GROK_VIDEO]: `Grok Imagine`,
        [R.GROK_VIDEO_V15]: `Grok Imagine 1.5`,
        [R.GROK_VIDEO_V15_LITE]: `Grok Imagine 1.5 Lite`,
        [R.GROK_VIDEO_EDIT]: `Grok Imagine Edit`,
        "kling-video-edit": `Kling O1`,
        "kling-video-edit-o3": `Kling 3.0 Omni Edit`,
        "kling-video-reference": `Kling O1`,
        "kling-video-reference-o3": `Kling 3.0 Omni Edit`,
        kling_o3_flf: `Kling 3.0 Omni`,
        kling_o3_image_reference: `Kling 3.0 Omni`,
        kling3_0: `Kling 3.0`,
        kling3_0_turbo: `Kling 3.0 Turbo`,
        kling4_0: `Kling 4.0`,
        kling_4_0_flash: `Kling 4.0 Flash`,
        seedance_2_0: `Seedance 2.0`,
        seedance_2_5: `Seedance 2.5`,
        seedance_2_5_flash: `Seedance 2.5 Flash`,
        seedance_2_5_draft: `Seedance 2.5 Draft`,
        seedance_2_5_edit: `Seedance 2.5 Edit`,
        seedance_2_5_extend: `Seedance 2.5 Extend`,
        seedance_2_0_fast: `Seedance 2.0 Fast`,
        seedance_2_0_mini: `Exclusive Seedance 2.0 Mini`,
        seedance_unlimited: `Enhanced Seedance 2.0 Fast`,
        seedance_mini_unlimited: `Exclusive Seedance 2.0 Mini Unlimited`,
        seedance_2_unlimited: `Seedance 2.0`
      };
    }))();
  }
  function l(e, t) {
    let n = u[e];
    if (!n) {
      return ``;
    }
    let r = n[t];
    if (r) {
      if (typeof r == `string`) {
        return r;
      } else {
        return p._(r);
      }
    } else {
      return ``;
    }
  }
  var u;
  function d() {
    return (d = t(() => {
      m();
      o();
      i.n();
      c();
      u = {
        "image-model": a,
        "video-model": s,
        type: i.r
      };
    }))();
  }
  n(e, {
    n: () => l,
    t: () => d
  });
});
e(`private-ui-local-job-overlay-ccpLJFne`, e => {
  function r(e, t) {
    for (let n of e) {
      if (n) {
        s[n] = t;
      }
    }
  }
  function i(e) {
    c = e;
  }
  function a() {
    c = null;
  }
  function o(e) {
    if (c) {
      r(e, c);
      c = null;
    }
  }
  var s;
  var c;
  function l() {
    return (l = t(() => {
      We();
      s = Ge({});
      c = null;
    }))();
  }
  n(e, {
    a: () => s,
    i: () => l,
    n: () => a,
    o: () => r,
    r: () => o,
    t: () => i
  });
});
e(`get-model-attribute-tTGvpxNr`, e => {
  var i = r(`gpt-image-2-5-model-FxNLrAdK`);
  var a = r(`job-role-model-vD3O_kKs`);
  var o = r(`attribute-model-factory-2o-N3hDU`);
  var s = r(`job-set-formatter-cZWE-abh`);
  var c = r(`private-ui-local-job-overlay-ccpLJFne`);
  function l(e) {
    if (e.jobSetType === R.VIDEO_MODEL_PREVIEW) {
      return [];
    }
    let t = [];
    let n = u(e);
    if (n) {
      let e = (0, o.m)({
        label: p._({
          id: `scu3wk`
        }),
        text: n
      }, a.t.Model);
      t.push(e);
    }
    return t;
  }
  function u(e, t = true) {
    var n;
    if (e.jobSetType === R.GPT_IMAGE_2_5) {
      return (0, i.n)(e.rawParams);
    }
    if (c.a[e.jobSetId]) {
      return `Seedance 2.5`;
    }
    if (e.rawParams && `multi_ref` in e.rawParams && e.rawParams.multi_ref) {
      return `Multi Reference`;
    }
    if (e.jobSetType === R.KEYFRAMES_FACESWAP) {
      let t = e.rawParams.swap_mode;
      if (t === `face`) {
        return `Higgsfield Face Swap`;
      }
      if (t === `character`) {
        return `Higgsfield Character Swap`;
      }
    }
    if (e.jobSetType === R.WAN2_5_VIDEO) {
      if (e.rawParams.mode === `fast`) {
        return `Wan 2.5 Fast`;
      } else {
        return `Wan 2.5`;
      }
    }
    if (e.jobSetType === R.FLUX_2) {
      if (e.rawParams.model === `flex`) {
        return `FLUX.2 Flex`;
      } else if (e.rawParams.model === `max`) {
        return `FLUX.2 MAX`;
      } else {
        return `FLUX.2 Pro`;
      }
    }
    if (e.jobSetType === R.KLING_2_6) {
      return `Kling 2.6`;
    }
    if (e.jobSetType === R.SEEDANCE_2_5 && oe(e.rawParams)) {
      return (0, s.n)(`video-model`, `seedance_2_5_draft`);
    }
    if (e.jobSetType === R.CINEMATIC_STUDIO_VIDEO_V4_0) {
      var r;
      var a;
      if (((r = e.rawParams) == null ? undefined : r.model) === `video_edit`) {
        return p._({
          id: `l1Tih_`
        });
      } else if (((a = e.rawParams) == null ? undefined : a.model) === `video_extension`) {
        return p._({
          id: `y8yLys`
        });
      } else {
        return `Cinema Studio Video 4.0`;
      }
    }
    if (e.jobSetType === R.REFRAME) {
      return p._({
        id: `UoedRg`
      });
    }
    if (e.jobSetType === R.VIDEO_SCENE_EDIT) {
      return p._({
        id: `Vl8EXL`
      });
    }
    if (e.jobSetType === R.AI_INFLUENCER_MOTION_CONTROL || e.jobSetType === R.AI_INFLUENCER_REPLACE_OBJECT || e.jobSetType === R.AI_INFLUENCER_RESTYLE) {
      return (0, s.n)(`type`, e.jobSetType);
    }
    if (e.jobSetType === R.HF_MULT_MOTION_CONTROL) {
      return p._({
        id: `7qmHGW`
      });
    }
    if (e.jobSetType === R.HF_MULT_REPLACE_OBJECT) {
      return p._({
        id: `fH95h7`
      });
    }
    if (fe(e.jobSetType)) {
      return d(e.jobSetType);
    }
    let o = e.assetTypeLayer === w.Image ? `image-model` : `video-model`;
    let l = String(((n = e.rawParams) == null ? undefined : n.model) || e.jobSetType || ``);
    if ((0, s.n)(o, l)) {
      return (0, s.n)(o, l);
    } else if (t) {
      return (0, s.n)(`type`, e.jobSetType);
    } else {
      return null;
    }
  }
  function d(e) {
    if (ce(e) === `replace-objects`) {
      return p._({
        id: `HOpRp5`
      });
    } else {
      return p._({
        id: `B3k-To`
      });
    }
  }
  function f() {
    return (f = t(() => {
      i.r();
      s.t();
      z();
      pe();
      c.i();
      ge();
      j();
      m();
      o.g();
      a.n();
    }))();
  }
  n(e, {
    n: () => l,
    r: () => f,
    t: () => u
  });
});
e(`options-P4eV_FbW`, e => {
  var r;
  var i;
  var a;
  var o;
  var s;
  var c;
  function l() {
    return (l = t(() => {
      C();
      r = [{
        id: I.REFERENCE_TO_VIDEO,
        name: `References`,
        nameMsg: {
          id: `9aloPG`
        }
      }, {
        id: I.IMAGE_TO_VIDEO,
        name: `Frames`,
        nameMsg: {
          id: `kwMDrP`
        }
      }, {
        id: I.VIDEO_EDIT,
        name: `Edit video`,
        nameMsg: {
          id: `sJgbjb`
        }
      }];
      i = {
        [D.AUTO]: {
          id: D.AUTO,
          name: `Auto`,
          nameMsg: {
            id: `R9Khdg`
          }
        },
        [D.R_21x9]: {
          id: D.R_21x9,
          name: `21:9`
        },
        [D.R_16x9]: {
          id: D.R_16x9,
          name: `16:9`
        },
        [D.R_9x16]: {
          id: D.R_9x16,
          name: `9:16`
        },
        [D.R_1x1]: {
          id: D.R_1x1,
          name: `1:1`
        }
      };
      a = Object.values(i);
      o = {
        [U.R_720P]: {
          id: U.R_720P,
          name: `720p`
        },
        [U.R_1080P]: {
          id: U.R_1080P,
          name: `1080p`
        },
        [U.R_4K]: {
          id: U.R_4K,
          name: `4K`
        }
      };
      s = Object.values(o);
      c = [{
        id: O.SDR,
        name: `SDR`,
        descriptionMsg: {
          id: `JlVFIX`
        }
      }, {
        id: O.HDR,
        name: `HDR`,
        descriptionMsg: {
          id: `mgDWzA`
        }
      }];
    }))();
  }
  n(e, {
    a: () => s,
    i: () => r,
    n: () => a,
    r: () => c,
    t: () => l
  });
});
var Qt = r(`feed-job-types-80S9fzxX`);
var $t = r(`config-xa7JEzuI`);
var q = r(`family-04zgABBW`);
var en = r(`elevenlabs-models-c79XQR4A`);
var tn = r(`cinematic-form-job-types-qFMaog4s`);
var nn = r(`marketing-params-builder-12C6IOTe`);
var J = r(`attribute-model-aYa48zfo`);
var Y = r(`job-role-model-vD3O_kKs`);
var X = r(`attribute-model-factory-2o-N3hDU`);
var rn = r(`video-modes-Ai6Zl8v-`);
var Z = r(`get-surface-attribute-HXOoL-UO`);
var an = r(`config-jkwoVIZP`);
var on = r(`config-2kJXQY26`);
var sn = r(`options-F3GvSqHE`);
var cn = r(`config-gPTvs2dv`);
var ln = r(`dubbing-languages-44OVDdJN`);
var un = r(`mixed-media-color-keys-S_BTmm6w`);
var dn = r(`get-model-attribute-tTGvpxNr`);
var fn = r(`options-P4eV_FbW`);
var pn;
function mn() {
  return (mn = t(() => {
    pn = class {
      constructor(e) {
        this.attributes = [];
        this.job = e;
      }
      add(e) {
        let t = e.extract(this.job);
        this.attributes.push(...t);
        return this;
      }
      addWhen(e, t) {
        if (e) {
          this.add(t);
        }
        return this;
      }
      addUnless(e, t) {
        return this.addWhen(!e, t);
      }
      addFirstOf(...e) {
        for (let t of e) {
          let e = t.extract(this.job);
          if (e.length > 0) {
            this.attributes.push(...e);
            break;
          }
        }
        return this;
      }
      addAll(...e) {
        for (let t of e) {
          this.add(t);
        }
        return this;
      }
      addCustom(e) {
        let t = e(this.job);
        this.attributes.push(...t);
        return this;
      }
      build() {
        return this.attributes;
      }
    };
  }))();
}
function Q(e) {
  if (typeof e == `string` && e.trim()) {
    return e.trim();
  } else {
    return null;
  }
}
function hn(e) {
  if (i(e)) {
    return Q(e.name);
  } else {
    return null;
  }
}
function gn(e) {
  let t = Q(e);
  if (!t) {
    return null;
  }
  try {
    let {
      host: e,
      pathname: n
    } = new URL(t);
    return `${e}${n.replace(/\/+$/, ``)}`;
  } catch (e) {
    return null;
  }
}
function _n(e) {
  var t;
  let n = (t = Q(e)) == null ? undefined : t.toLowerCase();
  if (n !== `ads` && n !== `marketplace`) {
    return null;
  } else {
    return p._(Dn[n]);
  }
}
function vn(e, t) {
  var n;
  var r;
  var a;
  var o;
  var s;
  var c;
  let l = i(e.rawParams) ? e.rawParams : {};
  let u = i(l.params) ? l.params : l;
  let d = i(u.delivery_specs) ? u.delivery_specs : {};
  let f = (n = (r = Q(u.aspect_ratio)) == null ? Q(d.aspect_ratio) : r) == null ? Q((a = e.params) == null ? undefined : a.aspectRatio) : n;
  let p = (o = (s = u.duration) == null ? d.duration : s) == null ? (c = e.params) == null ? undefined : c.duration : o;
  let m = [t || (f == null ? undefined : f.toLowerCase()) === `auto` ? null : f, typeof p == `number` && Number.isFinite(p) ? `${p}s` : null].filter(e => e);
  let h = [...new Map(m.map(e => [e.toLowerCase(), e])).values()];
  if (h.length) {
    return h.join(` · `);
  } else {
    return null;
  }
}
function yn(e) {
  let t = i(e.rawParams) ? e.rawParams : {};
  if (i(t.params)) {
    return {
      ...t,
      ...t.params
    };
  } else {
    return t;
  }
}
function bn(e, t) {
  let n = yn(t);
  return [n.preset_id, n.style_id].some(t => Q(t) === e);
}
function xn(e) {
  var t;
  var n;
  let r = (t = e.clientMeta) == null ? undefined : t.marketing_studio_generation_source;
  if (r === `preset`) {
    return true;
  }
  if (r === `composer`) {
    return false;
  }
  let i = yn(e);
  return !!Q(i.preset_id) && !Q(i.style_id) && !Q((n = e.clientMeta) == null ? undefined : n.marketing_studio_style_id);
}
function Sn(e) {
  var t;
  var n;
  var r;
  var i;
  var a;
  var o;
  var s;
  var c;
  let l = yn(e);
  let u = (t = [Q((n = e.clientMeta) == null ? undefined : n.marketing_studio_preset_name), Q(l.preset_name), Q(l.style_name), hn(l.preset), hn(l.style), Q((r = e.params) == null || (r = r.presetMeta) == null ? undefined : r.name)].find(t => t && !bn(t, e))) == null ? Re(e) === `product-link` && typeof l.mode == `string` ? (0, rn.t)(p, l.mode) : null : t;
  return {
    categoryName: (i = (a = (o = Q((s = e.clientMeta) == null ? undefined : s.marketing_studio_preset_category)) == null ? Q(l.category_name) : o) == null ? hn(l.category) : a) == null ? _n((c = e.clientMeta) == null ? undefined : c.marketing_studio_category_slug) : i,
    presetName: u
  };
}
function Cn(e) {
  return En[e.jobSetType] !== undefined;
}
function wn(e, t, n) {
  if (t == null || !t.length) {
    return e;
  }
  let r = e.find(e => e.type === J.t.Gallery);
  let i = new Map();
  if ((r == null ? undefined : r.type) === J.t.Gallery) {
    for (let e of r.media) {
      i.set(e.source, e);
    }
  }
  for (let e of t) {
    i.set(e.source, e);
  }
  return [(0, X.c)({
    label: n,
    media: [...i.values()]
  }, Y.t.Images), ...e.filter(e => e.type !== J.t.Gallery)];
}
function Tn(e, t, n) {
  var r;
  var i;
  var a;
  let o = En[e.jobSetType];
  let s = (r = Q((i = e.clientMeta) == null ? undefined : i.marketing_studio_model_name)) == null ? o ? t[o] : undefined : r;
  if (!s) {
    return [];
  }
  let {
    categoryName: c,
    presetName: l
  } = Sn(e);
  let u = vn(e, (a = n == null ? undefined : n.omitAspectRatio) != null && a);
  let d = Re(e);
  let f = d === `product-link` ? gn(yn(e).product_url) : null;
  return [(0, X.m)({
    label: t.model,
    text: s
  }, Y.t.Model), ...(d ? [(0, X.m)({
    label: t.tool,
    text: p._(On[d])
  }, Y.t.MarketingStudioCategory)] : []), ...(c ? [(0, X.m)({
    label: t.category,
    text: c
  }, Y.t.MarketingStudioCategory)] : []), ...(l ? [(0, X.m)({
    label: xn(e) ? t.preset : t.style,
    text: l
  }, Y.t.Preset)] : []), ...(f ? [(0, X.m)({
    label: t.productLink,
    text: f
  }, Y.t.Feature)] : []), ...(u ? [(0, X.m)({
    label: t.settings,
    text: u
  }, Y.t.MarketingStudioSettings)] : [])];
}
var En;
var Dn;
var On;
function kn() {
  return (kn = t(() => {
    z();
    Le();
    rn.a();
    s();
    m();
    J.n();
    X.g();
    Y.n();
    En = {
      [R.MARKETING_STUDIO_V2_IMAGE]: `imageModel`,
      [R.MARKETING_STUDIO_2_IMAGE]: `imageModel`,
      [R.MARKETING_STUDIO_V2_VIDEO]: `videoModel`,
      [R.MARKETING_STUDIO_V2_REFERENCE2VIDEO]: `videoModel`
    };
    Dn = {
      ads: {
        id: `PUfFrk`
      },
      marketplace: {
        id: `Zt5PUS`
      }
    };
    On = {
      "product-link": {
        id: `zRxjQb`
      },
      "ad-reference": {
        id: `2hfTwY`
      },
      "app-video": {
        id: `-MNIaa`
      }
    };
  }))();
}
function An(e) {
  return i(e) && `custom_reference` in e && i(e.custom_reference);
}
function jn() {
  return (jn = t(() => {
    s();
  }))();
}
function Mn(e) {
  let t = e.rawParams;
  if (An(t)) {
    return (0, X.f)({
      label: p._({
        id: `fg3Xvh`
      }),
      presetName: t.custom_reference.name,
      presetMediaType: `image`,
      url: t.custom_reference.url
    }, Y.t.Character);
  } else {
    return null;
  }
}
function Nn() {
  return (Nn = t(() => {
    jn();
    Y.n();
    m();
    X.g();
  }))();
}
function Pn(e) {
  return /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/.test(e);
}
function Fn(e) {
  var t;
  var n;
  if (e.jobSetType !== R.MIXED_MEDIA && e.jobSetType !== R.MIXED_MEDIA_PREVIEW) {
    return [];
  }
  let r = (t = e.params) == null ? undefined : t.mixedMediaConfig;
  let i = (n = e.params) == null ? undefined : n.fps;
  let a = [];
  if (i) {
    a.push((0, X.m)({
      label: p._({
        id: `P1BU0j`
      }),
      text: `${i} fps`
    }, Y.t.MixedMediaConfig));
  }
  if (r) {
    for (let [e, t] of Object.entries(r)) {
      if (t == null || t === ``) {
        continue;
      }
      let n = un.t[e.toLowerCase()];
      let r = n ? p._(n) : o(e);
      let i = Pn(t);
      let s = (0, un.r)(e) && !i;
      if (i) {
        a.push((0, X.i)({
          label: r,
          color: t
        }, Y.t.MixedMediaConfig));
      } else if (s) {
        a.push((0, X.o)({
          label: r,
          prompt: t
        }, Y.t.MixedMediaConfig));
      } else {
        a.push((0, X.m)({
          label: r,
          text: t
        }, Y.t.MixedMediaConfig));
      }
    }
  }
  return a;
}
function In() {
  return (In = t(() => {
    z();
    un.n();
    m();
    X.g();
    Y.n();
  }))();
}
function Ln(e) {
  var t;
  let n = (t = e.rawParams) == null ? undefined : t.tier;
  let r = typeof n == `string` ? Un[n] : undefined;
  if (r) {
    return [(0, X.m)({
      label: p._({
        id: `zz_Wd_`
      }),
      text: p._(r)
    }, Y.t.Feature)];
  } else {
    return [];
  }
}
function Rn(e) {
  let t = Math.floor(e);
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, `0`)}`;
}
function zn(e) {
  var t;
  let n = (t = e.shotsFlagged) == null ? [] : t;
  if (n.length === 0) {
    return [];
  }
  let r = n.map(e => {
    let t = Wn[e.verdict];
    let n = `${Rn(e.start)}–${Rn(e.end)}`;
    if (t) {
      return `${n} ${p._(t)}`;
    } else {
      return n;
    }
  }).join(` · `);
  return [(0, X.m)({
    label: p._({
      id: `ebWgzC`
    }),
    text: r
  }, Y.t.Feature)];
}
function Bn(e) {
  var t;
  return ((t = e.sceneSwitchWarnings) == null ? [] : t).map(e => {
    let t = e.start !== null && e.end !== null ? `${Rn(e.start)}–${Rn(e.end)} ` : ``;
    return (0, X.m)({
      label: p._({
        id: `KiJn9B`
      }),
      text: `${t}${e.message}`
    }, Y.t.Feature);
  });
}
function Vn(e) {
  let t = e.filter(e => e.type === `video`);
  let n = e.filter(e => e.type === `static`);
  return [{
    label: p._({
      id: `RKuImK`
    }),
    media: t
  }, {
    label: p._({
      id: `9aloPG`
    }),
    media: n
  }].filter(e => e.media.length > 0).map(e => (0, X.c)(e, Y.t.Images));
}
function Hn(e, t) {
  return [...Vn(e), ...Ln(t), ...zn(t), ...Bn(t)];
}
var Un;
var Wn;
function Gn() {
  return (Gn = t(() => {
    m();
    X.g();
    Y.n();
    Un = {
      lite: {
        id: `wFMY4c`
      },
      basic: {
        id: `0wJVK-`
      },
      pro: {
        id: `3fPjUY`
      }
    };
    Wn = {
      moved: {
        id: `odWmTe`
      },
      old_place: {
        id: `6nkDl6`
      },
      another_shot: {
        id: `rLeaC_`
      }
    };
  }))();
}
var Kn;
function qn() {
  return (qn = t(() => {
    z();
    C();
    fn.t();
    m();
    X.g();
    Y.n();
    Kn = {
      kling4DynamicRange: {
        key: `kling-4-dynamic-range`,
        extract: e => {
          var t;
          if (e.jobSetType !== R.KLING_4_0) {
            return [];
          }
          let n = e.rawParams.dynamic_range === O.HDR ? O.HDR : O.SDR;
          let r = fn.r.find(e => e.id === n);
          return [(0, X.m)({
            label: p._({
              id: `DrcuUY`
            }),
            text: (t = r == null ? undefined : r.name) == null ? n.toUpperCase() : t
          }, Y.t.DynamicRange)];
        }
      }
    };
  }))();
}
function Jn(e) {
  let t = e.jobSetType === R.TEXT2IMAGE_SOUL || e.jobSetType === R.TEXT2IMAGE_SOUL_V2 || e.jobSetType === R.SOUL_CINEMATIC;
  function n(e) {
    if (t) {
      if (e === `720p`) {
        return `1.5k`;
      } else {
        return `2k`;
      }
    } else if (e === `xhigh`) {
      return p._({
        id: `pvhkvF`
      });
    } else if (e === `max`) {
      return p._({
        id: `eseJbh`
      });
    } else if (/^\d+$/.test(e)) {
      return `${e}p`;
    } else {
      return e.charAt(0).toUpperCase() + e.slice(1);
    }
  }
  let r = Yn(e);
  if (r) {
    return [(0, X.m)({
      label: p._({
        id: `d3IqDh`
      }),
      text: n(r)
    }, Y.t.Quality), ...Kn.kling4DynamicRange.extract(e)];
  } else {
    return [];
  }
}
function Yn(e) {
  let t = e.rawParams;
  if (`quality` in t && typeof t.quality == `string`) {
    return t.quality;
  }
  if (`resolution` in t && typeof t.resolution == `string`) {
    return t.resolution;
  }
}
function Xn() {
  return (Xn = t(() => {
    z();
    m();
    X.g();
    qn();
    Y.n();
  }))();
}
var Zn;
function Qn() {
  return (Qn = t(() => {
    z();
    u();
    m();
    X.g();
    Y.n();
    Zn = {
      seedance25ExtensionDirection: {
        key: `seedance-2-5-extension-direction`,
        extract: e => {
          let t = d(e.jobSetType);
          let n = t !== null && e.rawParams.model === f(`forward_extend`, t);
          let r = e.jobSetType === R.CINEMATIC_STUDIO_VIDEO_V4_0 && e.rawParams.model === `video_extension`;
          if (!n && !r) {
            return [];
          }
          let i = e.rawParams.extension_mode;
          if (i !== `forward` && i !== `backward`) {
            return [];
          } else {
            return [(0, X.m)({
              label: p._({
                id: `MRB7nI`
              }),
              text: i === `forward` ? p._({
                id: `ufFV_H`
              }) : p._({
                id: `pe7Y5F`
              })
            }, Y.t.Seedance25ExtensionDirection)];
          }
        }
      },
      seedance25Seed: {
        key: `seedance-2-5-seed`,
        extract: e => {
          let t = d(e.jobSetType) ? e.rawParams.seed : null;
          if (typeof t == `number`) {
            return [(0, X.m)({
              label: p._({
                id: `gq6UJs`
              }),
              text: String(t)
            }, Y.t.Seed)];
          } else {
            return [];
          }
        }
      }
    };
  }))();
}
function $n(e, t) {
  var n;
  let r = p._({
    id: `1njn7W`
  });
  let i = (n = e == null ? undefined : e.light) == null ? e == null ? undefined : e.light_preset : n;
  let a = typeof (i == null ? undefined : i.name) == `string` && i.name ? i.name : null;
  if (a) {
    return [(0, X.n)({
      label: r,
      name: a
    }, t)];
  }
  let o = e == null ? undefined : e.light_custom;
  if (!Array.isArray(o) || !o.length) {
    return [];
  }
  let s = o.map(e => {
    let t = e == null ? undefined : e.direction;
    if (typeof t == `string` && t) {
      return t.split(`-`).map(e => e.charAt(0).toUpperCase() + e.slice(1)).join(` `);
    } else {
      return null;
    }
  }).filter(Boolean);
  if (s.length) {
    return [(0, X.n)({
      label: r,
      name: p._({
        id: `ZDcNea`,
        values: {
          0: s.join(` + `)
        }
      })
    }, t)];
  } else {
    return [];
  }
}
function er(e) {
  if (Array.isArray(e)) {
    return e.filter(e => typeof e == `string` && or.test(e)).slice(0, sr);
  } else {
    return [];
  }
}
function tr(e) {
  return e.trim().split(/[_-]+/).filter(Boolean).map(e => e.charAt(0).toUpperCase() + e.slice(1).toLowerCase()).join(` `);
}
function nr(e) {
  var t;
  var n;
  var r;
  var i;
  let a = [];
  if ((t = e.params) != null && t.imageRole) {
    let {
      inputImage: t,
      endImage: n,
      referenceImage: r,
      sceneImage: i,
      characterImage: o
    } = e.params.imageRole;
    if (t && e.jobSetType !== R.MIXED_MEDIA) {
      a.push($(t));
    }
    if (n) {
      a.push($(n));
    }
    if (r) {
      a.push($(r));
    }
    if (o) {
      a.push($(o));
    }
    if (i) {
      a.push($(i));
    }
  }
  let o = e.rawParams;
  let s = (0, q.u)(e.jobSetType);
  let c = (0, q.a)(e.jobSetType, o != null && o.voice && typeof o.voice == `object` && o.voice.name ? 1 : 0);
  if ((n = e.params) != null && (n = n.images) != null && n.images) {
    let t = e.params.images.images.filter(Boolean).map(e => {
      let t = $(e);
      if (s) {
        return {
          ...t,
          label: p._({
            id: `tkT5Lo`
          })
        };
      } else {
        return t;
      }
    });
    a.push(...t);
  }
  if ((r = e.params) != null && (r = r.videos) != null && r.videos) {
    for (let t of e.params.videos.videos) {
      if (t && !a.some(e => e.source === t.url)) {
        let e = rr(t);
        a.push(s ? {
          ...e,
          label: p._({
            id: `1Dk2fx`
          })
        } : e);
      }
    }
  }
  if ((i = e.params) != null && i.audios) {
    e.params.audios.forEach((e, t) => {
      if (e != null && e.url) {
        a.push({
          type: `audio`,
          width: 0,
          height: 0,
          source: e.url,
          label: s ? `Audio ${t + 1 + c}` : undefined
        });
      }
    });
  }
  if (o != null && o.medias && Array.isArray(o.medias)) {
    for (let e of o.medias) {
      var l;
      if (e != null && (l = e.data) != null && l.url) {
        if (!a.some(t => t.source === e.data.url)) {
          if (e.role === `image`) {
            a.push({
              type: `static`,
              width: 0,
              height: 0,
              source: e.data.url
            });
          } else if (e.role === `video`) {
            a.push(rr(e.data));
          } else if (e.role === `audio`) {
            a.push({
              type: `audio`,
              width: 0,
              height: 0,
              source: e.data.url
            });
          }
        }
      }
    }
  }
  if (o != null && o.avatars && Array.isArray(o.avatars)) {
    for (let e of o.avatars) {
      if (e != null && e.url) {
        if (!a.some(t => t.source === e.url)) {
          a.push({
            type: `static`,
            width: 0,
            height: 0,
            source: e.url,
            description: `avatar`
          });
        }
      }
    }
  }
  if (o != null && o.products && Array.isArray(o.products)) {
    for (let e of o.products) {
      var u;
      let t = e == null || (u = e.images) == null ? undefined : u[0];
      if (t) {
        if (!a.some(e => e.source === t)) {
          a.push({
            type: `static`,
            width: 0,
            height: 0,
            source: t,
            description: `product`
          });
        }
      }
    }
  }
  return a;
}
function $(e) {
  let t = e.type === `media_input`;
  return {
    type: `static`,
    width: e.width || 0,
    height: e.height || 0,
    assetId: e.id,
    source: e.url,
    isOriginalUpload: t,
    inputMediaType: e.type
  };
}
function rr(e) {
  let t = e.type === `video_input`;
  return {
    type: `video`,
    width: 0,
    height: 0,
    assetId: e.id,
    source: e.url,
    thumbnail: e.thumbnailUrl,
    isOriginalUpload: t,
    inputMediaType: e.type
  };
}
var ir;
var ar;
var or;
var sr;
function cr() {
  return (cr = t(() => {
    nn.r();
    tn.t();
    Qt.r();
    an.r();
    $t.o();
    q.c();
    z();
    on.p();
    en.i();
    rn.a();
    sn.r();
    cn.r();
    ln.r();
    j();
    ee();
    y();
    b();
    m();
    X.g();
    Nn();
    Z.o();
    In();
    dn.r();
    Gn();
    Xn();
    Z.r();
    Qn();
    Y.n();
    ir = new Set([R.CINEMATIC_STUDIO_IMAGE, R.CINEMATIC_STUDIO_IMAGE_GRID, R.CINEMATIC_STUDIO_VIDEO_V3_5, R.SOUL_CINEMATIC, R.CINEMATIC_STUDIO_SOUL_LOCATION]);
    ar = {
      gallery: {
        key: `gallery`,
        extract: e => {
          let t = nr(e).filter(e => e.source);
          if (e.jobSetType === R.SCENE_SWITCH) {
            return Hn(t, e);
          }
          if (!t.length) {
            return [];
          }
          let n = t.some(e => e.type === `video`);
          let r = t.some(e => e.type === `static`);
          let i = n && r ? p._({
            id: `xYilR2`
          }) : n ? p._({
            id: `RKuImK`
          }) : p._({
            id: `an5hVd`
          });
          return [(0, X.c)({
            label: i,
            media: t
          }, Y.t.Images)];
        }
      },
      cameraSettings: {
        key: `camera-settings`,
        extract: e => {
          if (!ir.has(e.jobSetType)) {
            return [];
          }
          let {
            cameraModel: t,
            cameraLens: n,
            cameraFocalLength: r,
            cameraAperture: i
          } = e.params;
          return [...(t ? [(0, X.n)({
            label: p._({
              id: `rT2cV-`
            }),
            name: t.name
          }, Y.t.CameraModel)] : []), ...(n ? [(0, X.n)({
            label: p._({
              id: `RxlKnY`
            }),
            name: n.name
          }, Y.t.CameraLens)] : []), ...(r == null ? [] : [(0, X.n)({
            label: p._({
              id: `Wzhn7F`
            }),
            name: `${r.name}mm`
          }, Y.t.CameraFocalLength)]), ...(i == null ? [] : [(0, X.n)({
            label: p._({
              id: `DdCbAe`
            }),
            name: `${i.name}`,
            url: i.url
          }, Y.t.CameraAperture)])];
        }
      },
      preset: {
        key: `preset`,
        extract: e => {
          var t;
          if ((t = e.params) == null || !t.presetMeta) {
            return [];
          }
          let n = e.jobSetType === R.MIXED_MEDIA || e.jobSetType === R.MIXED_MEDIA_PREVIEW;
          let r = e.jobSetType === R.VIDEO_EXPLAINER;
          let i = n ? `video` : r || e.assetTypeLayer === w.Image ? `image` : `video`;
          let a = e.jobSetType === R.TEXT2IMAGE_SOUL_V2;
          return [(0, X.f)({
            label: a ? p._({
              id: `WYkiQw`
            }) : p._({
              id: `6o2Onc`
            }),
            presetName: e.params.presetMeta.name,
            url: e.params.presetMeta.url,
            presetMediaType: i
          }, Y.t.Preset)];
        }
      },
      videoExplainerFiles: {
        key: `video-explainer-files`,
        extract: e => {
          let t = e.rawParams;
          let n = Array.isArray(t == null ? undefined : t.medias) ? t.medias : [];
          let r = (e, t = 24) => {
            if (e.length <= t) {
              return e;
            }
            let n = e.lastIndexOf(`.`);
            let r = n > 0 ? e.slice(n) : ``;
            return `${(n > 0 ? e.slice(0, n) : e).slice(0, Math.max(6, t - r.length - 1))}…${r}`;
          };
          let i = n.filter(e => (e == null ? undefined : e.role) === `file`).map(e => {
            if (typeof e.url != `string`) {
              return p._({
                id: `J2eKUI`
              });
            }
            try {
              return r(decodeURIComponent(new URL(e.url).pathname.split(`/`).pop() || p._({
                id: `J2eKUI`
              })));
            } catch (e) {
              return p._({
                id: `J2eKUI`
              });
            }
          });
          if (i.length) {
            return [(0, X.m)({
              label: i.length > 1 ? `Files` : `File`,
              text: i.join(`, `)
            }, Y.t.Images)];
          } else {
            return [];
          }
        }
      },
      size: {
        key: `size`,
        extract: e => {
          var t;
          if (!F(e)) {
            return [];
          }
          let n = e.rawParams;
          let r = n == null ? undefined : n.output_width;
          let i = n == null ? undefined : n.output_height;
          let a = typeof r == `number` && Number.isFinite(r) && r > 0 && typeof i == `number` && Number.isFinite(i) && i > 0 ? {
            width: r,
            height: i
          } : null;
          let o = a == null ? Ie((t = e.media) == null ? undefined : t.meta) : a;
          if (!o) {
            return [];
          }
          let s = [o.width, o.height].join(`x`);
          return [(0, X.m)({
            label: p._({
              id: `Cj2Gtd`
            }),
            text: s
          }, Y.t.Size)];
        }
      },
      createdAt: {
        key: `createdAt`,
        extract: e => {
          if (!(Number(e.createdAt) > 0)) {
            return [];
          }
          let t = new Date(Number(e.createdAt) * 1000);
          let n = new Intl.DateTimeFormat(_(), {
            year: `numeric`,
            month: `long`,
            day: `numeric`,
            hour: `numeric`,
            minute: `2-digit`
          }).format(t);
          return [(0, X.m)({
            label: p._({
              id: `d-F6q9`
            }),
            text: n,
            hydrationText: h(t, _(), {
              dateStyle: `long`,
              timeStyle: `short`
            })
          }, Y.t.CreatedAt)];
        }
      },
      model: {
        key: `model`,
        extract: dn.n
      },
      quality: {
        key: `quality`,
        extract: Jn
      },
      bitrateMode: {
        key: `bitrate-mode`,
        extract: e => {
          var t;
          let n = e.rawParams.bitrate_mode;
          if (typeof n != `string` || !n.trim()) {
            return [];
          }
          let r = sn.s[n];
          return [(0, X.m)({
            label: p._({
              id: `5bhON1`
            }),
            text: (t = r == null ? undefined : r.name) == null ? tr(n) : t
          }, Y.t.Bitrate)];
        }
      },
      ...Zn,
      aiReelsDuration: {
        key: `ai-reels-duration`,
        extract: e => {
          let t = e.jobSetType === R.AI_REELS ? e.params.duration : null;
          if (typeof t != `number` || !Number.isFinite(t) || t <= 0) {
            return [];
          } else {
            return [(0, X.m)({
              label: p._({
                id: `lkz6PL`
              }),
              text: `${t}s`
            }, Y.t.AiReelsSettings)];
          }
        }
      },
      surface: {
        key: `surface`,
        extract: e => {
          var t;
          var n;
          let r = (0, Z.t)(e);
          if (!r) {
            return [];
          }
          let i = (t = e.params) == null || (t = t.videos) == null || (t = t.videos) == null || (t = t[0]) == null ? undefined : t.url;
          let a = (n = e.media) == null || (n = n.media) == null ? undefined : n.source;
          let o = (0, Z.n)(r, {
            beforeImageUrl: i,
            afterImageUrl: a
          });
          if (e.jobSetType === R.CINEMATIC_STUDIO_VIDEO_V4_0) {
            var s;
            let t = (s = e.rawParams) == null ? undefined : s.model;
            let n = t === `video_edit` ? p._({
              id: `ePK91l`
            }) : t === `video_extension` ? p._({
              id: `54SO_B`
            }) : ``;
            let r = n ? ` ${n}` : ``;
            if (r) {
              return o.map(e => `text` in e && typeof e.text == `string` ? {
                ...e,
                text: `${e.text}${r}`
              } : e);
            }
          }
          return o;
        }
      },
      feature: {
        key: `feature`,
        extract: Z.a
      },
      character: {
        key: `character`,
        extract: e => {
          let t = Mn(e);
          if (t) {
            return [t];
          } else {
            return [];
          }
        }
      },
      mixedMediaConfig: {
        key: `mixedMediaConfig`,
        extract: Fn
      },
      recraftV41Palette: {
        key: `recraft-v4-1-palette`,
        extract: e => {
          if (e.jobSetType !== R.RECRAFT_V4_1) {
            return [];
          }
          let t = er(e.rawParams.colors);
          if (t.length) {
            return [(0, X.a)({
              label: p._({
                id: `aCf-An`
              }),
              colors: t
            }, Y.t.ColorPalette)];
          } else {
            return [];
          }
        }
      },
      cinematicV2Settings: {
        key: `cinematic-v2-settings`,
        extract: e => {
          if (!(0, tn.a)(e.jobSetType)) {
            return [];
          }
          let t = e.rawParams;
          let n = [];
          let r = t == null ? undefined : t.genre;
          if (typeof r == `string` && r) {
            let e = r.toLowerCase() === `auto` ? p._({
              id: `Weq9zb`
            }) : r.charAt(0).toUpperCase() + r.slice(1);
            n.push((0, X.m)({
              label: p._({
                id: `Mrdyk9`
              }),
              text: e
            }, Y.t.CinematicV2Settings));
          }
          if (e.params.sound != null) {
            n.push((0, X.m)({
              label: p._({
                id: `fx5vX_`
              }),
              text: e.params.sound ? p._({
                id: `Z5HWHd`
              }) : p._({
                id: `az8lvo`
              })
            }, Y.t.CinematicV2Settings));
          }
          if (e.params.duration != null) {
            n.push((0, X.m)({
              label: p._({
                id: `lkz6PL`
              }),
              text: `${e.params.duration}s`
            }, Y.t.CinematicV2Settings));
          }
          if (e.params.aspectRatio) {
            n.push((0, X.m)({
              label: p._({
                id: `A8094e`
              }),
              text: e.params.aspectRatio
            }, Y.t.CinematicV2Settings));
          }
          if (!v && e.jobSetType === R.CINEMATIC_STUDIO_VIDEO_V3) {
            let e = t == null ? undefined : t.enhance_prompt;
            if (typeof e == `boolean`) {
              n.push((0, X.m)({
                label: p._({
                  id: `AikYXv`
                }),
                text: e ? p._({
                  id: `Z5HWHd`
                }) : p._({
                  id: `az8lvo`
                })
              }, Y.t.CinematicV2Settings));
            }
            let r = t == null ? undefined : t.prompt_language;
            if (!v && typeof r == `string`) {
              n.push((0, X.m)({
                label: p._({
                  id: `eMBlfF`
                }),
                text: r.toUpperCase()
              }, Y.t.CinematicV2Settings));
            }
          }
          return n;
        }
      },
      cinematicV35Settings: {
        key: `cinematic-v35-settings`,
        extract: e => {
          if (e.jobSetType !== R.CINEMATIC_STUDIO_VIDEO_V3_5) {
            return [];
          }
          let t = e.rawParams;
          let n = [];
          let r = e => e.replace(/_/g, ` `).replace(/\b\w/g, e => e.toUpperCase());
          let i = t == null ? undefined : t.camera_style;
          if (typeof i == `string` && i) {
            n.push((0, X.m)({
              label: p._({
                id: `IwVTvG`
              }),
              text: r(i)
            }, Y.t.CinematicV35Settings));
          }
          let a = t == null ? undefined : t.light_scheme;
          if (typeof a == `string` && a) {
            n.push((0, X.m)({
              label: p._({
                id: `XihI9q`
              }),
              text: r(a)
            }, Y.t.CinematicV35Settings));
          }
          let o = t == null ? undefined : t.color_grading;
          if (typeof o == `string` && o) {
            n.push((0, X.m)({
              label: p._({
                id: `zuCnvL`
              }),
              text: r(o)
            }, Y.t.CinematicV35Settings));
          }
          let s = t == null ? undefined : t.style_prompt;
          if (typeof s == `string` && s) {
            n.push((0, X.m)({
              label: p._({
                id: `CcW7te`
              }),
              text: s
            }, Y.t.CinematicV35Settings));
          }
          let c = t == null ? undefined : t.generate_audio;
          if (typeof c == `boolean`) {
            n.push((0, X.m)({
              label: p._({
                id: `fx5vX_`
              }),
              text: c ? p._({
                id: `Z5HWHd`
              }) : p._({
                id: `az8lvo`
              })
            }, Y.t.CinematicV35Settings));
          }
          return n;
        }
      },
      cinematicV40Settings: {
        key: `cinematic-v40-settings`,
        extract: e => {
          var t;
          var n;
          if (e.jobSetType !== R.CINEMATIC_STUDIO_VIDEO_V4_0) {
            return [];
          }
          let r = e.rawParams;
          let i = [];
          let a = (e, t) => {
            if (!t || typeof t != `object`) {
              return;
            }
            let {
              name: n
            } = t;
            if (typeof n == `string` && n) {
              i.push((0, X.n)({
                label: e,
                name: n
              }, Y.t.CinematicV40Settings));
            }
          };
          a(p._({
            id: `Mrdyk9`
          }), (t = r == null ? undefined : r.genre_control) == null ? r == null ? undefined : r.genre : t);
          a(p._({
            id: `O9xFwH`
          }), (n = r == null ? undefined : r.era_control) == null ? r == null ? undefined : r.era : n);
          a(p._({
            id: `tfxhsx`
          }), r == null ? undefined : r.pacing);
          a(p._({
            id: `rT2cV-`
          }), r == null ? undefined : r.camera_model);
          a(p._({
            id: `RxlKnY`
          }), r == null ? undefined : r.camera_lens);
          a(p._({
            id: `DdCbAe`
          }), r == null ? undefined : r.camera_aperture);
          i.push(...$n(r, Y.t.CinematicV40Settings));
          a(p._({
            id: `ZyMBtl`
          }), r == null ? undefined : r.color_palette);
          let o = r == null ? undefined : r.generate_audio;
          if (typeof o == `boolean`) {
            i.push((0, X.m)({
              label: p._({
                id: `fx5vX_`
              }),
              text: o ? p._({
                id: `Z5HWHd`
              }) : p._({
                id: `az8lvo`
              })
            }, Y.t.CinematicV40Settings));
          }
          return i;
        }
      },
      relightLight: {
        key: `relight-light`,
        extract: e => e.jobSetType === R.CINEMATIC_VIDEO_RELIGHT ? $n(e.rawParams, Y.t.CinematicV40Settings) : []
      },
      colorPreset: {
        key: `color-preset`,
        extract: e => {
          var t;
          let n = e.rawParams;
          let r = (t = n == null ? undefined : n.color_preset) == null ? n == null ? undefined : n.color_palette : t;
          if (!r || typeof r != `object`) {
            return [];
          }
          let {
            name: i,
            hex_colors: a
          } = r;
          if (typeof i != `string` || !i) {
            return [];
          }
          let o = i.length > 15 ? `${i.slice(0, 15)}...` : i;
          return [(0, X.s)({
            label: p._({
              id: `HtW_Bb`
            }),
            name: o,
            colors: a
          }, Y.t.ColorPreset)];
        }
      },
      speechT2SInfo: {
        key: `speech-t2s-info`,
        extract: e => {
          var t;
          if (!le(e.jobSetType) && e.jobSetType !== R.VIDEO_VOICE_CHANGE) {
            return [];
          }
          let n = e.rawParams;
          let r = [];
          let i = n == null ? undefined : n.voice;
          if (i && typeof i == `object` && i.name) {
            let e = typeof i.thumbnail_url == `string` && i.thumbnail_url.length > 0 ? i.thumbnail_url : undefined;
            r.push((0, X.n)({
              label: p._({
                id: `LSvM0s`
              }),
              name: i.name,
              url: e
            }, Y.t.SpeechT2SInfo));
          }
          let a = (0, en.o)(e.jobSetType) ? e.jobSetType : n == null ? undefined : n.model;
          if (typeof a == `string` && a) {
            var o;
            var s;
            let e = a.charAt(0).toUpperCase() + a.slice(1);
            r.push((0, X.m)({
              label: p._({
                id: `scu3wk`
              }),
              text: (o = (s = on.d.find(e => a === e.id)) == null ? undefined : s.label) == null ? e : o
            }, Y.t.SpeechT2SInfo));
          }
          let c = (t = e.media) == null || (t = t.meta) == null ? undefined : t.duration;
          if (typeof c == `number`) {
            r.push((0, X.m)({
              label: p._({
                id: `LhMjLm`
              }),
              text: `${c.toFixed(1)}s`
            }, Y.t.SpeechT2SInfo));
          }
          return r;
        }
      },
      seedAudioInfo: {
        key: `seed-audio-info`,
        extract: e => {
          var t;
          if (!(0, q.u)(e.jobSetType)) {
            return [];
          }
          let n = e.rawParams;
          if (!n) {
            return [];
          }
          let r = [];
          let i = n.voice;
          if (i && typeof i == `object` && i.name) {
            let e = typeof i.thumbnail_url == `string` && i.thumbnail_url.length > 0 ? i.thumbnail_url : undefined;
            r.push((0, X.n)({
              label: p._({
                id: `LSvM0s`
              }),
              name: i.name,
              url: e
            }, Y.t.SeedAudioInfo));
          }
          r.push((0, X.m)({
            label: p._({
              id: `scu3wk`
            }),
            text: e.jobSetType === R.SEED_AUDIO_1_5 ? an.t.label : $t.r.label
          }, Y.t.SeedAudioInfo));
          let a = (t = e.media) == null || (t = t.meta) == null ? undefined : t.duration;
          if (typeof a == `number`) {
            r.push((0, X.m)({
              label: p._({
                id: `LhMjLm`
              }),
              text: `${a.toFixed(1)}s`
            }, Y.t.SeedAudioInfo));
          }
          let o = n.speech_rate;
          if (typeof o == `number`) {
            r.push((0, X.m)({
              label: p._({
                id: `l9wI00`
              }),
              text: `${(1 + o / 100).toFixed(1)}×`
            }, Y.t.SeedAudioInfo));
          }
          let s = n.loudness_rate;
          if (typeof s == `number`) {
            r.push((0, X.m)({
              label: p._({
                id: `_cF7Rs`
              }),
              text: `${(1 + s / 100).toFixed(1)}×`
            }, Y.t.SeedAudioInfo));
          }
          let c = n.pitch_rate;
          if (typeof c == `number`) {
            r.push((0, X.m)({
              label: p._({
                id: `SIKkq2`
              }),
              text: c > 0 ? `+${c}` : String(c)
            }, Y.t.SeedAudioInfo));
          }
          let l = n.format;
          if (typeof l == `string` && l) {
            r.push((0, X.m)({
              label: p._({
                id: `kI1qVD`
              }),
              text: l.toUpperCase()
            }, Y.t.SeedAudioInfo));
          }
          let u = n.sample_rate;
          if (typeof u == `number`) {
            r.push((0, X.m)({
              label: p._({
                id: `3FOTy-`
              }),
              text: p._({
                id: `zyiSOd`,
                values: {
                  sampleRate: u
                }
              })
            }, Y.t.SeedAudioInfo));
          }
          return r;
        }
      },
      videoTranslationInfo: {
        key: `video-translation-info`,
        extract: e => {
          var t;
          var n;
          if (e.jobSetType !== R.VIDEO_TRANSLATION) {
            return [];
          }
          let r = e.rawParams;
          let i = [(0, X.m)({
            label: p._({
              id: `scu3wk`
            }),
            text: (0, cn.n)((0, cn.i)(r)).label
          }, Y.t.VideoTranslationInfo)];
          let a = r == null ? undefined : r.target_language;
          if (typeof a != `string` || !a) {
            return i;
          }
          let o = (t = (n = (0, ln.t)((0, cn.i)(r), a)) == null ? undefined : n.label) == null ? a : t;
          i.push((0, X.n)({
            label: p._({
              id: `vXIe7J`
            }),
            name: o
          }, Y.t.VideoTranslationInfo));
          return i;
        }
      },
      marketingStudioSettings: {
        key: `marketing-studio-settings`,
        extract: e => {
          if (!(0, Qt.i)(e.jobSetType)) {
            return [];
          }
          let t = e.rawParams;
          let n = [];
          let r = (t == null ? undefined : t.specific_mode) === `web_product`;
          let i = e.jobSetType === V;
          n.push((0, X.m)({
            label: p._({
              id: `-zy2Nq`
            }),
            text: i ? p._({
              id: `NIA41i`
            }) : r ? p._({
              id: `LMUw1U`
            }) : p._({
              id: `K47k8R`
            })
          }, Y.t.MarketingStudioSettings));
          let a = t == null ? undefined : t.mode;
          if (typeof a == `string` && a) {
            var o;
            let e = (o = (0, rn.n)(a)) == null ? a : o;
            n.push((0, X.m)({
              label: p._({
                id: `zz_Wd_`
              }),
              text: e
            }, Y.t.MarketingStudioSettings));
          }
          let s = t == null ? undefined : t.hook;
          if (s && typeof s == `object` && typeof s.name == `string` && s.name) {
            n.push((0, X.m)({
              label: p._({
                id: `QYioH7`
              }),
              text: s.name
            }, Y.t.MarketingStudioSettings));
          }
          let c = t == null ? undefined : t.setting;
          if (c && typeof c == `object` && typeof c.name == `string` && c.name) {
            n.push((0, X.m)({
              label: p._({
                id: `EFKJQT`
              }),
              text: c.name
            }, Y.t.MarketingStudioSettings));
          }
          if (r) {
            let e = (t == null ? undefined : t.web_product_type) === `mobile` ? p._({
              id: `dMsM20`
            }) : p._({
              id: `BBqGS9`
            });
            n.push((0, X.m)({
              label: p._({
                id: `PEHQTf`
              }),
              text: e
            }, Y.t.MarketingStudioSettings));
          }
          let l = t == null ? undefined : t.campaign;
          if (l && typeof l == `object`) {
            let e = typeof l.format == `string` && l.format ? l.format : l.social;
            let t = [[`useCase`, l.use_case], [`style`, l.style], [`format`, e], [`focus`, l.focus]];
            for (let [e, r] of t) {
              var u;
              if (typeof r != `string` || !r) {
                continue;
              }
              let t = nn.t.find(t => t.storeKey === e);
              let {
                label: i
              } = (0, nn.i)(e, r);
              n.push((0, X.m)({
                label: (u = t == null ? undefined : t.label) == null ? e : u,
                text: i
              }, Y.t.MarketingStudioSettings));
            }
          }
          return n;
        }
      },
      flow: {
        key: `flow`,
        extract: e => {
          let t = e.rawParams;
          let n = t == null ? undefined : t.flow;
          if (typeof n != `string` || !n) {
            return [];
          } else {
            return [(0, X.m)({
              label: p._({
                id: `ylQd2j`
              }),
              text: n
            }, Y.t.Size)];
          }
        }
      },
      memorySettings: {
        key: `memory-settings`,
        extract: e => {
          if (e.jobSetType !== R.CINEMATIC_STUDIO_IMAGE && e.jobSetType !== R.CINEMATIC_STUDIO_IMAGE_GRID) {
            return [];
          }
          let t = e.rawParams;
          let n = [];
          if ((t == null ? undefined : t.use_rag_search) !== undefined) {
            n.push((0, X.m)({
              label: p._({
                id: `0xD_Jm`
              }),
              text: t.use_rag_search ? p._({
                id: `Z5HWHd`
              }) : p._({
                id: `az8lvo`
              })
            }, Y.t.UseRagSearch));
          }
          if ((t == null ? undefined : t.apply_memories) !== undefined) {
            n.push((0, X.m)({
              label: p._({
                id: `zmA6sS`
              }),
              text: t.apply_memories ? p._({
                id: `Z5HWHd`
              }) : p._({
                id: `az8lvo`
              })
            }, Y.t.ApplyMemories));
          }
          return n;
        }
      }
    };
    or = /^#[0-9a-f]{6}$/i;
    sr = 6;
  }))();
}
export { mn as a, kn as c, pn as i, Cn as l, cr as n, Tn as o, ar as r, Sn as s, $ as t, wn as u };
//# debugId=996f8e0c-bb66-5eb2-be22-393a16b15076

//# chunkId=996f8e0c-bb66-5eb2-be22-393a16b15076