(function () {
  try {
    var e = typeof window != "undefined" ? window : typeof global != "undefined" ? global : typeof globalThis != "undefined" ? globalThis : typeof self != "undefined" ? self : {};
    var n = new e.Error().stack;
    if (n) {
      e._posthogChunkIds = e._posthogChunkIds || {};
      e._posthogChunkIds[n] = "4df5bbff-8ba3-5f37-a034-66f74816ab7f";
    }
  } catch (e) {}
})();
import { a as e, n as t, o as n, s as r } from "./548e0f3a-ogOdE30g8Jc45kfx.js";
import { Cu as i, ol as _Component, sl as o, wu as s } from "./548e0f3a-9OhfilZuttPNF4ze.js";
import { Ct as c, Fn as l, Ht as u, In as d, Jt as f, Pt as p, S as m, Zt as h, _ as g, bt as _, dn as v, ft as y, hn as b, on as x, pt as S, rn as C, un as w, vn as T, xt as E } from "./548e0f3a-eeRrzOaCLHmgub4m.js";
import { $E as ee, CE as te, EE as ne, QE as re, Zb as ie, _s as ae, eD as oe, hk as se, mk as ce, nx as le, xs as ue } from "./548e0f3a-LOeisSIGXTx--B9C.js";
import { $M as D, Cj as O, DM as de, FD as fe, ID as pe, JV as me, LD as he, NV as ge, SD as _e, TM as ve, WM as ye, ZV as be, aO as xe, af as Se, cM as Ce, eH as we, iO as Te, mV as Ee, nN as De, oH as Oe, qV as ke, rf as Ae, sH as je, xD as Me, xj as Ne, yN as Pe, zV as Fe } from "./548e0f3a-lepmbEkEMaeZbgqc.js";
import { Az as Ie, Cz as Le, HR as Re, Oz as k, PR as ze, UR as Be, aK as A, fR as Ve, jz as He, kR as Ue, oR as We, rR as Ge, sK as Ke, tx as qe, yz as Je } from "./548e0f3a-u8g20kgKA2Q8YIYT.js";
import { o as Ye, s as Xe } from "./548e0f3a-cEMrJhM_MQPRJk1J.js";
import { i as Ze, n as Qe } from "./548e0f3a-2aoLJcVWfPRYaRvQ.js";
import { E as $e, w as j } from "./548e0f3a-nomKyBr2H3i2Pxer.js";
import "./548e0f3a-wIfO_G6sjLnSEeQP.js";
import "./548e0f3a-1v6fC-wJAyO1HMXo.js";
import { a as et, d as M, f as N, o as tt, p as nt, s as rt, t as it, u as at } from "./548e0f3a-NaN5Gu67_17sPcoc.js";
import { F as ot, I as st } from "./548e0f3a-wRxAd2TP79YeS9NQ.js";
import { i as P, l as ct, t as lt } from "./548e0f3a-Q_Kctj8NX1MMx4Ow.js";
import { Ot as ut, Tt as dt } from "./548e0f3a-_iwSAjSgmngahikk.js";
e(`api-pql-nudges-model-BvKTVL_4`, e => {
  var r;
  var i;
  function a() {
    return (a = t(() => {
      r = [`pql_work_email`, `pql_limit_moment`, `pql_vat_invoice`, `pql_expense_pattern`, `pql_multi_account`, `pql_company_roll_call`, `pql_second_chair`, `pql_enterprise_fork`, `pql_rights_clearance`];
      i = [`shared_balance`, `team_balance`, `scale_balance`, `shared_assets`, `members_and_roles`, `vat_invoices`, `unlimited_seedance`, `sso`, `contracts_and_legal_cover`, `annual_contract`, `account_manager`, `fine_grained_control`, `total_visibility`, `legal_and_data_protection`, `ip_and_likeness_clearance`, `sso_and_soc2`, `unlimited_seats`, `custom_credit_volume`, `volume_pricing`, `dedicated_capacity`];
    }))();
  }
  function o(e) {
    return r.includes(e);
  }
  function s(e) {
    return i.includes(e);
  }
  function c(e) {
    return (e == null ? [] : e).flatMap(e => {
      let t = g.safeParse(e);
      if (!t.success || !s(t.data.key)) {
        return [];
      } else {
        return [{
          key: t.data.key,
          title: t.data.title,
          description: t.data.description
        }];
      }
    });
  }
  function l(e, t, n) {
    if (!e || !t || !Number.isInteger(t) || t < 1) {
      return null;
    } else {
      return {
        folderId: e,
        collaboratorsCount: t,
        name: (n == null ? undefined : n.trim()) || null
      };
    }
  }
  function u(e) {
    var t;
    let n = _.safeParse(e);
    if (!n.success) {
      return null;
    }
    let {
      trigger_key: r,
      modal_data: i
    } = n.data;
    let a = m[i.target_tier];
    if (!o(r) || !a) {
      return null;
    } else {
      return {
        triggerKey: r,
        tier: a,
        features: c(i.features),
        creditsGranted: (t = i.credits_granted) == null ? null : t,
        project: l(i.folder_id, i.collaborator_count, i.folder_name)
      };
    }
  }
  function d(e) {
    var t;
    let n = S.safeParse(e);
    if (!n.success) {
      return null;
    }
    let {
      modal_data: r
    } = n.data;
    return {
      jobId: r.job_id,
      ipBlockCount: (t = r.ip_block_count) == null ? null : t,
      features: c(r.features)
    };
  }
  function f(e) {
    if (e === `team` || e === `enterprise`) {
      return e;
    } else {
      return null;
    }
  }
  function p(e) {
    var t;
    var n;
    var r;
    let i = y.safeParse(e);
    if (i.success) {
      return {
        nudge: (t = ((n = i.data.nudges) == null ? [] : n).map(u).find(e => e !== null)) == null ? null : t,
        pqlTrack: f((r = i.data.context) == null ? undefined : r.pql_track)
      };
    } else {
      return {
        nudge: null,
        pqlTrack: null
      };
    }
  }
  var m;
  var g;
  var _;
  var y;
  var S;
  function E() {
    return (E = t(() => {
      a();
      C();
      m = {
        team: `business`,
        enterprise: `enterprise`
      };
      g = v({
        key: b(),
        title: b(),
        description: b()
      });
      _ = v({
        trigger_key: b(),
        modal_data: v({
          target_tier: b(),
          credits_granted: w().nullish(),
          folder_id: b().nullish(),
          folder_name: b().nullish(),
          collaborator_count: w().nullish(),
          features: h(T()).nullish()
        })
      });
      y = v({
        context: v({
          pql_track: b().nullish()
        }).nullish(),
        nudges: h(T()).nullish()
      });
      S = v({
        trigger_key: x(`pql_rights_clearance`),
        modal_data: v({
          target_tier: x(`enterprise`),
          job_id: b().min(1),
          ip_block_count: w().nullish(),
          features: h(T()).nullish()
        })
      });
    }))();
  }
  n(e, {
    n: () => p,
    r: () => d,
    t: () => E
  });
});
e(`pql-rights-nudge-store-glqNKU1M`, e => {
  var i = r(`api-pql-nudges-model-BvKTVL_4`);
  function a(e, t) {
    try {
      if (u.usedJobIds[e] || u.byJobId[e]) {
        return;
      }
      let n = (0, i.r)(t);
      if (n) {
        u.byJobId[e] = {
          ...n,
          jobId: e
        };
      }
    } catch (e) {}
  }
  function o(e, t) {
    let n = u.byJobId[e];
    if (n && !u.requested) {
      u.requested = {
        ...n,
        place: t
      };
    }
  }
  function s(e) {
    u.usedJobIds[e] = true;
    delete u.byJobId[e];
  }
  function c(e) {
    var t;
    s(e);
    if (((t = u.requested) == null ? undefined : t.jobId) === e) {
      u.requested = null;
    }
  }
  function l(e) {
    var t;
    if (((t = u.requested) == null ? undefined : t.jobId) === e) {
      u.requested = null;
    }
  }
  var u;
  function d() {
    return (d = t(() => {
      i.t();
      _();
      u = E({
        byJobId: {},
        usedJobIds: {},
        requested: null
      });
    }))();
  }
  n(e, {
    a: () => d,
    i: () => c,
    n: () => a,
    o: () => o,
    r: () => s,
    s: () => u,
    t: () => l
  });
});
e(`job-status-batch-api-MlNgvtE-`, e => {
  function r(e) {
    if (e.id && !i.has(e.id) && ze(e.status)) {
      i.add(e.id);
      Xe();
    }
  }
  var i;
  function a() {
    return (a = t(() => {
      Ye();
      Ue();
      i = new Set();
    }))();
  }
  function o(e, t) {
    var n;
    c.set(e, [...((n = c.get(e)) == null ? [] : n), t]);
    let r = true;
    return () => {
      var n;
      if (!r) {
        return;
      }
      r = false;
      let i = (n = c.get(e)) == null ? [] : n;
      let a = i.indexOf(t);
      let o = i.filter((e, t) => t !== a);
      if (o.length > 0) {
        c.set(e, o);
      } else {
        c.delete(e);
      }
    };
  }
  function s(e) {
    let t = new Map();
    for (let r of e) {
      var n;
      let e = (n = c.get(r)) == null ? undefined : n[0];
      if (e) {
        t.set(r, e);
      }
    }
    return t;
  }
  var c;
  function l() {
    return (l = t(() => {
      c = new Map();
    }))();
  }
  function u(e, t) {
    if (e.some(e => t.has(e))) {
      return {
        jobs: e.map(e => {
          let n = t.get(e);
          if (n) {
            return {
              id: e,
              realm: JSON.parse(n)
            };
          } else {
            return {
              id: e
            };
          }
        })
      };
    } else {
      return {
        ids: e
      };
    }
  }
  async function d(e, t, n = s(t)) {
    let i = D(`/jobs/status-batch`);
    let a = De(e);
    a.set(`Content-Type`, `application/json`);
    let o;
    let c = typeof performance < `u` ? performance.now() : 0;
    try {
      o = await fetch(i, {
        method: `POST`,
        headers: a,
        body: JSON.stringify(u(t, n)),
        signal: AbortSignal.timeout(15000)
      });
    } catch (e) {
      if (e instanceof TypeError) {
        _e({
          trigger: `job-status-batch`,
          url: i.toString(),
          method: `POST`,
          elapsedMs: typeof performance < `u` ? Math.round(performance.now() - c) : undefined,
          error: e
        });
        Ze(`job-status-batch-network-error`);
      }
      throw e;
    }
    if (o.status === 403) {
      Ze(`job-status-batch-403`);
    }
    await ye.assert(o);
    let l = await o.json();
    for (let e of l.items) {
      r(e);
    }
    return l;
  }
  function f() {
    return (f = t(() => {
      a();
      Pe();
      Qe();
      Me();
      l();
    }))();
  }
  n(e, {
    a: () => a,
    i: () => o,
    n: () => f,
    o: () => r,
    r: () => l,
    t: () => d
  });
});
e(`job-api-QgyRaog1`, e => {
  var i = r(`pql-rights-nudge-store-glqNKU1M`);
  var a = r(`job-status-batch-api-MlNgvtE-`);
  function o(e) {
    return e instanceof m;
  }
  function s(e, t) {
    var n;
    let r = D(`/jobs/${Ce(e)}`);
    if (t != null && t.cluster) {
      r.searchParams.set(`cluster`, `true`);
    }
    let i = (n = t == null ? undefined : t.folderId) == null ? ce() : n;
    if (i) {
      r.searchParams.set(`folder_id`, i);
    }
    return r;
  }
  function c(e, t) {
    var n;
    let r = (n = t == null ? undefined : t.realm) == null ? Oe(t == null ? undefined : t.folderId) : n;
    if (!r) {
      return e;
    }
    let i = e == null ? new Headers() : e;
    i.set(we, r);
    return i;
  }
  async function l(e, t, n) {
    let r = await fetch(s(t, n), {
      headers: c(e ? De(e) : undefined, n),
      signal: n == null ? undefined : n.signal
    });
    if (r.status === 404 || r.status === 410) {
      return {
        kind: `not-found`
      };
    } else {
      await ye.assert(r);
      return {
        kind: `job`,
        job: await r.json()
      };
    }
  }
  async function u(e, t, n) {
    let r = await fetch(s(t, n), {
      headers: c(e ? De(e) : undefined, n),
      signal: n == null ? undefined : n.signal
    });
    if (r.ok) {
      return r.json();
    } else {
      return null;
    }
  }
  function d(e) {
    let t = Te();
    let n = t => {
      let n = t ? Ee(t) : null;
      if (n && n !== e) {
        throw new DOMException(`The viewer changed during the request`, `AbortError`);
      }
      return t;
    };
    if (t.capability === `refreshable`) {
      return {
        capability: `refreshable`,
        resolve: async () => n(await t.resolve()),
        forceRefresh: async () => n(await t.forceRefresh())
      };
    } else {
      return {
        capability: `static`,
        resolve: async () => n(await t.resolve())
      };
    }
  }
  async function f(e, t) {
    let n = await (t != null && t.viewer ? fe({
      retryOwner: `transport`,
      tokenProvider: d(t.viewer)
    }) : he)(s(e, t), {
      headers: c(undefined, t),
      signal: t == null ? undefined : t.signal
    });
    if (n.status === 404 || n.status === 410) {
      throw new m(e);
    }
    await ye.assert(n);
    return n.json();
  }
  async function p(e, t) {
    let n = D(`/jobs/${Ce(t)}/status`);
    let r = De(e);
    let o = await fetch(n, {
      headers: r
    });
    if (!o.ok) {
      return null;
    }
    let s = await o.json();
    (0, a.o)({
      id: t,
      status: s.status
    });
    if (s.status === Re.IpDetected && s.nudge) {
      (0, i.n)(t, s.nudge);
    }
    return s;
  }
  var m;
  function h() {
    return (h = t(() => {
      se();
      i.a();
      a.a();
      Be();
      je();
      Pe();
      xe();
      pe();
      a.n();
      m = class extends Error {
        constructor(e) {
          super(`Job ${e} not found`);
          this.jobId = e;
          this.status = 404;
          this.name = `JobNotFoundError`;
        }
      };
    }))();
  }
  n(e, {
    a: () => p,
    i: () => f,
    n: () => l,
    o: () => h,
    r: () => u,
    s: () => o,
    t: () => m
  });
});
e(`edit-prompt-cursor-store-G3MPsOlR`, e => {
  function r(e) {
    let t = a.get(e);
    if (!t) {
      t = E({
        cursorPosition: null,
        targetCursorPosition: null
      });
      a.set(e, t);
    }
    return t;
  }
  function i(e) {
    let t = r(e);
    return S(t);
  }
  var a;
  var o;
  function s() {
    return (s = t(() => {
      y();
      _();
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
      Ve();
      r = We;
      i = Ge;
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
      return ne(e).filter(e => e.role === `image` || e.role === `start_image` || e.role === `end_image` || e.role === `video` || e.role === `audio`);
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
    var x;
    var S;
    if (!e || Array.isArray(e) || typeof e != `object`) {
      return;
    }
    let C = _(e.medias);
    y.setFormState(g({
      model: e.model,
      extensionMode: e.extension_mode,
      duration: e.duration,
      resolution: e.resolution,
      aspectRatio: e.aspect_ratio,
      bitrateMode: e.bitrate_mode,
      generateAudio: e.generate_audio,
      batchSize: (0, a.r)((0, a.n)(e), b.batchSize, t, o.r, o.n),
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
        backgroundColor: (x = e.color_palette.background_color) == null ? null : x
      } : null,
      mediasV40: C,
      promptVideoV40: (S = e.prompt) == null ? `` : S
    }));
  }
  var y;
  var b;
  function x() {
    return (x = t(() => {
      oe();
      te();
      i.o();
      o.d();
      s.s();
      y = ee(re({
        formId: `hf:video-cinematic-studio-4-0-store:v1`,
        createFormFn: g
      }));
      b = y.store;
    }))();
  }
  n(e, {
    n: () => v,
    r: () => b,
    t: () => x
  });
});
e(`video-cinematic-studio-4-0-actions-3qOZIFTV`, e => {
  var i = r(`video-cinematic-studio-4-0-0oI6hrQF`);
  function s(e) {
    if (!be) {
      m.error(e);
    }
  }
  function c() {
    return i.r.mediasV40.filter(e => e.role in b);
  }
  function l() {
    return i.r.mediasV40.filter(e => e.role === `video`);
  }
  function u() {
    return i.r.mediasV40.filter(e => e.role === `audio`);
  }
  function d() {
    return l().length;
  }
  function f() {
    return l().reduce((e, t) => {
      let n = t.data.durationSec;
      return e + (typeof n == `number` && Number.isFinite(n) ? n : 0);
    }, 0);
  }
  function h() {
    return Math.max(0, 30 - f());
  }
  function _(e) {
    return i.r.mediasV40.some(t => t.data.id === e);
  }
  function v(e) {
    if (i.r.mediasV40.length >= 50) {
      if (!e) {
        m.warn(<_Component id={`_lNfhq`} />);
      }
      return false;
    } else {
      return true;
    }
  }
  var y;
  var b;
  var x;
  function S() {
    return (S = t(() => {
      qe();
      me();
      o();
      g();
      i.t();
      y = p();
      b = {
        image: true,
        start_image: true,
        end_image: true
      };
      x = {
        patch: e => {
          Object.assign(i.r, e);
        },
        setPromptVideo: e => {
          i.r.promptVideoV40 = e;
        },
        appendPromptVideoToken: e => {
          let t = i.r.promptVideoV40.trimEnd();
          i.r.promptVideoV40 = t ? `${t} ${e}` : e;
        },
        setGenre: e => e !== null && (typeof e.id != `string` || e.id.length === 0 || typeof e.name != `string`) ? (s(`[CS4.0] Invalid genre: "${JSON.stringify(e)}"`), false) : (i.r.genre = e ? {
          id: e.id,
          name: e.name
        } : null, true),
        setEra: e => e !== null && (typeof e.id != `string` || e.id.length === 0 || typeof e.name != `string`) ? (s(`[CS4.0] Invalid era: "${JSON.stringify(e)}"`), false) : (i.r.era = e ? {
          id: e.id,
          name: e.name
        } : null, true),
        setPacing: e => e !== null && (typeof e.id != `string` || e.id.length === 0 || typeof e.name != `string`) ? (s(`[CS4.0] Invalid pacing: "${JSON.stringify(e)}"`), false) : (i.r.pacing = e === null ? null : {
          id: e.id,
          name: e.name
        }, true),
        setColorPalette: e => e !== null && (e.type !== `preset` && e.type !== `user` && e.type !== `custom` || typeof e.id != `string` || e.id.length === 0 || typeof e.name != `string` || !Array.isArray(e.hexColors)) ? (s(`[CS4.0] Invalid color palette: "${JSON.stringify(e)}"`), false) : (i.r.colorPalette = e === null ? null : {
          type: e.type,
          id: e.id,
          name: e.name,
          hexColors: [...e.hexColors],
          backgroundColor: typeof e.backgroundColor == `string` ? e.backgroundColor : null
        }, true),
        setLight: e => e !== null && (e.type !== `preset` && e.type !== `user` && e.type !== `custom` || typeof e.id != `string` || e.id.length === 0 || typeof e.name != `string`) ? (s(`[CS4.0] Invalid light: "${JSON.stringify(e)}"`), false) : (i.r.light = e === null ? null : {
          type: e.type,
          id: e.id,
          name: e.name
        }, true),
        setCameraSetting: (e, t, n = null) => {
          if (t !== null && (typeof t != `string` || t.length === 0)) {
            s(`[CS4.0] Invalid ${e}: "${String(t)}"`);
            return false;
          }
          let r = {
            cameraModelId: `cameraModelName`,
            cameraLensId: `cameraLensName`,
            cameraApertureId: `cameraApertureName`
          }[e];
          i.r[e] = t;
          i.r[r] = t !== null && typeof n == `string` && n.length > 0 ? n : null;
          return true;
        },
        setPromptItems: e => {
          i.r.promptItemsV40 = e;
        },
        addImage: (e, t) => v(t) ? c().length >= 30 ? (t || m.warn(<_Component id={`Zpm5YN`} />), false) : _(e.id) ? (t || m.warn(<_Component id={`IwGspy`} />), false) : (i.r.mediasV40 = [...i.r.mediasV40, {
          role: `image`,
          data: e
        }], true) : false,
        addVideo: (e, t, n) => {
          var r;
          var o;
          if (!v(n)) {
            return false;
          }
          if (l().length >= 10) {
            if (!n) {
              m.warn(<_Component id={`z-rw2G`} />);
            }
            return false;
          }
          if (_(e.id)) {
            if (!n) {
              m.warn(<_Component id={`R8Zia-`} />);
            }
            return false;
          }
          let s = t ? {
            ...e,
            startSec: (r = t.startSec) == null ? 0 : r,
            durationSec: t.durationSec,
            thumbnailUrl: (o = t.thumbnailUrl) == null ? `` : o
          } : e;
          i.r.mediasV40 = [...i.r.mediasV40, {
            role: `video`,
            data: s
          }];
          return true;
        },
        addAudio: (e, t) => v(t) ? u().length >= 10 ? (t || m.warn(<_Component id={`yZkFgi`} />), false) : _(e.id) ? (t || m.warn(<_Component id={`Q_lQbK`} />), false) : (i.r.mediasV40 = [...i.r.mediasV40, {
          role: `audio`,
          data: e
        }], true) : false,
        removeMediaById: e => {
          i.r.mediasV40 = i.r.mediasV40.filter(t => t.data.id !== e);
        },
        reorderMedias: e => {
          let t = i.r.mediasV40;
          let n = new Map(t.map(e => [e.data.id, e]));
          let r = e.map(e => n.get(e)).filter(Boolean);
          if (r.length === t.length) {
            i.r.mediasV40 = r;
          }
        },
        setStartFrame: e => {
          if (!e) {
            i.r.mediasV40 = i.r.mediasV40.map(e => e.role === `start_image` ? {
              ...e,
              role: `image`
            } : e);
            return;
          }
          if (_(e.id)) {
            i.r.mediasV40 = i.r.mediasV40.map(t => t.role === `start_image` ? {
              ...t,
              role: `image`
            } : t.data.id === e.id ? {
              ...t,
              role: `start_image`
            } : t);
            return;
          }
          let t = i.r.mediasV40.map(e => e.role === `start_image` ? {
            ...e,
            role: `image`
          } : e);
          i.r.mediasV40 = [...t, {
            role: `start_image`,
            data: e
          }];
        },
        setEndFrame: e => {
          if (!e) {
            i.r.mediasV40 = i.r.mediasV40.map(e => e.role === `end_image` ? {
              ...e,
              role: `image`
            } : e);
            return;
          }
          if (_(e.id)) {
            i.r.mediasV40 = i.r.mediasV40.map(t => t.role === `end_image` ? {
              ...t,
              role: `image`
            } : t.data.id === e.id ? {
              ...t,
              role: `end_image`
            } : t);
            return;
          }
          let t = i.r.mediasV40.map(e => e.role === `end_image` ? {
            ...e,
            role: `image`
          } : e);
          i.r.mediasV40 = [...t, {
            role: `end_image`,
            data: e
          }];
        },
        updateMediaIpCheck: (e, t) => {
          i.r.mediasV40 = i.r.mediasV40.map(n => n.data.id === e ? {
            ...n,
            data: {
              ...n.data,
              ...t
            }
          } : n);
        }
      };
    }))();
  }
  n(e, {
    a: () => S,
    i: () => d,
    n: () => u,
    r: () => h,
    t: () => x
  });
});
e(`audio-job-types---qjdi5I`, e => {
  function r(e) {
    return st(e) || i.has(e);
  }
  var i;
  function a() {
    return (a = t(() => {
      ot();
      Ke();
      i = new Set([A.TEXT2SPEECH_V2, A.ELEVENLABS_V4, A.ELEVENLABS_V4_TURBO, A.QWEN_AUDIO_TTS, A.SEED_AUDIO, A.SEED_AUDIO_1_5, A.VIDEO_TRANSLATION, A.VIDEO_VOICE_CHANGE]);
    }))();
  }
  n(e, {
    n: () => r,
    t: () => a
  });
});
e(`restore-elevenlabs-settings-qgN7uy3u`, e => {
  var i = r(`elevenlabs-models-c79XQR4A`);
  function a(e) {
    if (typeof e.model != `string`) {
      return;
    }
    let t = typeof e.stability == `number` && Number.isFinite(e.stability) ? e.stability : undefined;
    if ((0, i.o)(e.model)) {
      let n = typeof e.similarity_boost == `number` && Number.isFinite(e.similarity_boost) ? e.similarity_boost : undefined;
      P.setElevenV4Stability(t == null ? null : t);
      P.setElevenV4Similarity(n == null ? null : n);
    } else if (e.model === `elevenlabs`) {
      P.setElevenStability(t == null ? lt.elevenStability : t);
    }
  }
  function o() {
    return (o = t(() => {
      ct();
      i.i();
    }))();
  }
  n(e, {
    n: () => a,
    t: () => o
  });
});
e(`cinematic-studio-track-9-cYbXor`, e => {
  function r(e) {
    let {
      name: t,
      ...n
    } = e;
    let r = `cinematic_studio_${t}`;
    O({
      event_type: r,
      event_properties: {
        env: ke,
        ...n
      }
    });
  }
  function i(e) {
    O({
      event_type: `cinematic_studio_camera_movement_select`,
      event_properties: {
        env: ke,
        ...e
      }
    });
  }
  function a(e) {
    O({
      event_type: `cinematic_studio_mode_toggle`,
      event_properties: {
        env: ke,
        ...e
      }
    });
  }
  function o(e, t) {
    let {
      name: n,
      ...r
    } = e;
    O({
      event_type: `cinematic_studio_${n}`,
      event_properties: {
        env: ke,
        ...t,
        ...r
      }
    });
  }
  function s() {
    let e = Se();
    let {
      data: t
    } = le();
    return (0, l.useMemo)(() => {
      var n;
      var r;
      var i;
      var a;
      return {
        platform: e ? `mobile` : `desktop`,
        workspace_id: (n = t == null ? undefined : t.workspace_id) == null ? null : n,
        workspace_type: (r = t == null ? undefined : t.workspace_type) == null ? null : r,
        workspace_role: (i = t == null ? undefined : t.workspace_role) == null ? null : i,
        workspace_membership_exists: (a = t == null ? undefined : t.workspace_membership_exists) == null ? null : a
      };
    }, [e, t == null ? undefined : t.workspace_id, t == null ? undefined : t.workspace_type, t == null ? undefined : t.workspace_role, t == null ? undefined : t.workspace_membership_exists]);
  }
  function c() {
    let e = s();
    return (0, l.useCallback)(t => {
      o(t, e);
    }, [e]);
  }
  var l;
  function d() {
    return (d = t(() => {
      ie();
      me();
      Ae();
      Ne();
      l = u();
    }))();
  }
  n(e, {
    a: () => c,
    i: () => a,
    n: () => r,
    r: () => i,
    t: () => d
  });
});
e(`elevenlabs-dialogue-cxsu54Tk`, e => {
  var i = r(`elevenlabs-contract-1-m9gjOT`);
  function a(e) {
    var t;
    var n;
    var r;
    return {
      dialogue: (t = (n = e.dialogue) == null ? undefined : n.map(({
        text: e,
        voice_id: t,
        voice_type: n
      }) => ({
        text: e,
        voice_id: t,
        voice_type: n
      }))) == null ? [{
        text: e.prompt,
        voice_id: e.voice_id,
        voice_type: e.voice_type
      }] : t,
      ...(e.stability == null ? {} : {
        stability: e.stability
      }),
      ...(e.similarity_boost == null ? {} : {
        similarity_boost: e.similarity_boost
      }),
      batch_size: (r = e.batch_size) == null ? 1 : r
    };
  }
  function o(e) {
    let t = c.safeParse(e.dialogue);
    if (t.success) {
      return t.data;
    } else {
      return undefined;
    }
  }
  function s(e) {
    let t = o(e);
    if ((t == null ? undefined : t.length) === 1) {
      return t[0];
    } else {
      return undefined;
    }
  }
  var c;
  function l() {
    return (l = t(() => {
      i.i();
      C();
      c = h(v({
        text: b(),
        voice_id: b(),
        voice_type: f([`preset`, `element`])
      })).min(1).max(i.n);
    }))();
  }
  n(e, {
    i: () => l,
    n: () => o,
    r: () => s,
    t: () => a
  });
});
e(`speech-job-type-487OlTBi`, e => {
  var i = r(`elevenlabs-models-c79XQR4A`);
  function a(e) {
    return l(e).returnType().with(`elevenlabs_v4`, () => A.ELEVENLABS_V4).with(`elevenlabs_v4_turbo`, () => A.ELEVENLABS_V4_TURBO).otherwise(() => A.TEXT2SPEECH_V2);
  }
  function o(e, t) {
    if ((0, i.o)(e)) {
      return e;
    } else if (t == null) {
      return `elevenlabs`;
    } else {
      return t;
    }
  }
  function s() {
    return (s = t(() => {
      Ke();
      d();
      i.i();
    }))();
  }
  n(e, {
    n: () => o,
    r: () => s,
    t: () => a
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
      Ke();
      s = new Set([A.CINEMATIC_STUDIO_IMAGE, A.CINEMATIC_STUDIO_IMAGE_GRID, A.CINEMATIC_STUDIO_IMAGE_2_5, A.CINEMATIC_STUDIO_2_5_EDIT, A.SOUL_CINEMATIC, A.SOUL_CINEMA_STUDIO, A.CINEMATIC_STUDIO_SOUL_CAST, A.CINEMATIC_STUDIO_SOUL_LOCATION, A.CINEMATIC_STUDIO_3_0_IMAGE_EDIT, A.CAST_BUILDER, A.SOUL_LOCATION, A.BD_STUDIO_SOUL_CAST, A.BD_STUDIO_SOUL_LOCATION]);
      c = new Set([A.CINEMATIC_STUDIO_VIDEO, A.CINEMATIC_STUDIO_VIDEO_V2, A.CINEMATIC_STUDIO_VIDEO_V3, A.CINEMATIC_STUDIO_VIDEO_V3_5, A.CINEMATIC_STUDIO_VIDEO_V4_0, A.BD_STUDIO_KLING, A.BD_STUDIO_SORA2]);
      l = new Set([A.SOUL_CINEMATIC]);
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
var ft = r(`job-api-QgyRaog1`);
var pt = r(`edit-prompt-cursor-store-G3MPsOlR`);
var mt = r(`cinematic-form-types-f25TkeCI`);
var F = r(`cinematic-studio-restrictions-RFmuELim`);
var ht = r(`video-cinematic-studio-4-0-0oI6hrQF`);
var I = r(`video-cinematic-studio-3-0-gdgNnOnt`);
var L = r(`video-cinematic-studio-3-5-ZDSPsbT2`);
var R = r(`cinematic-form-store-proxy-tkzttc8c`);
var z = r(`video-cinematic-studio-4-0-actions-3qOZIFTV`);
var gt = r(`audio-job-types---qjdi5I`);
var _t = r(`restore-elevenlabs-settings-qgN7uy3u`);
var vt = r(`cinematic-studio-track-9-cYbXor`);
var yt = r(`elevenlabs-dialogue-cxsu54Tk`);
var bt = r(`speech-job-type-487OlTBi`);
var xt = r(`cinematic-form-job-types-qFMaog4s`);
function St() {
  return L.i.mediasV35.filter(e => e.role in G);
}
function Ct(e) {
  return L.i.mediasV35.some(t => t.data.id === e);
}
function wt(e) {
  return e === `soul_cast_job`;
}
function B(e) {
  return Je(e == null ? null : e) === `character` || e === `auto:character`;
}
function Tt(e) {
  return R.r.availablePromptItems.some(t => t.value === e && B(t.category));
}
function Et(e) {
  return e === `soul_location_job`;
}
function Dt(e) {
  return Je(e == null ? null : e) === `environment` || e === `auto:environment`;
}
function Ot(e) {
  return R.r.availablePromptItems.some(t => t.value === e && Dt(t.category));
}
function kt(e, t) {
  return wt(t) && Tt(e) || Et(t) && Ot(e);
}
function At() {
  return L.i.mediasV35.filter(e => e.role === `video`);
}
function jt() {
  return At().length;
}
function Mt() {
  return L.i.mediasV35.filter(e => e.role === `video`).reduce((e, t) => {
    var n;
    return e + ((n = t.data.durationSec) == null ? 0 : n);
  }, 0);
}
function Nt() {
  return Math.max(0, Jt - Mt());
}
function Pt(e) {
  let t = [];
  let n = /<<<(?!image_\d+>>>|video_\d+>>>)([^>]+)>>>/g;
  let r;
  while ((r = n.exec(e)) !== null) {
    t.push(r[1]);
  }
  return t;
}
function Ft() {
  return R.i.multishotMode === `multi_custom` && R.i.scenes.length > 0;
}
function V(e) {
  if (Ft()) {
    return R.i.scenes.map((t, n) => n === R.i.activeSceneIndex ? e == null ? t.prompt : e : t.prompt);
  } else {
    return [e == null ? L.i.promptVideoV35 : e];
  }
}
function H(e) {
  var t;
  if (Ft()) {
    for (let t = 0; t < R.i.scenes.length; t++) {
      let n = e[t];
      if (n !== undefined) {
        R.i.scenes[t].prompt = n;
      }
    }
    L.i.promptVideoV35 = (t = e[R.i.activeSceneIndex]) == null ? `` : t;
  } else {
    var n;
    L.i.promptVideoV35 = (n = e[0]) == null ? `` : n;
  }
}
function It(e) {
  let t = new Set();
  for (let n of e) {
    for (let e of Pt(n)) {
      t.add(e);
    }
  }
  return t;
}
function Lt(e) {
  if (!K) {
    K = true;
    try {
      let t = `<<<${e}>>>`;
      if (L.i.promptVideoV35.includes(t)) {
        return;
      }
      let n = L.i.promptVideoV35;
      let r = n && !n.endsWith(` `) ? ` ` : ``;
      L.i.promptVideoV35 = `${n}${r}${t}`;
      let i = R.r.availablePromptItems.find(t => t.value === e);
      if (i && !L.i.promptItemsV35.some(t => t.value === e)) {
        L.i.promptItemsV35 = [...L.i.promptItemsV35, i];
      }
      U();
    } finally {
      K = false;
    }
  }
}
function Rt(e) {
  if (!K) {
    K = true;
    try {
      let t = `<<<${e}>>>`;
      let n = V();
      if (!n.some(e => e.includes(t))) {
        return;
      }
      H(n.map(e => e.replaceAll(t, ``).replace(/  +/g, ` `).trim()));
      L.i.promptItemsV35 = L.i.promptItemsV35.filter(t => t.value !== e);
      tt();
      U();
    } finally {
      K = false;
    }
  }
}
function zt() {
  let e = R.i.scenes[R.i.activeSceneIndex];
  if (e) {
    e.prompt = L.i.promptVideoV35;
  }
}
function U() {
  if (R.i.multishotMode === `multi_custom`) {
    zt();
  }
}
function Bt(e, t) {
  let n = `__temp_image_`;
  let r = e.replace(/<<<image_(\d+)>>>/g, (e, r) => {
    let i = Number.parseInt(r, 10);
    let a = t.get(i);
    if (a === undefined) {
      return e;
    } else {
      return `<<<${n}${a}>>>`;
    }
  });
  r = r.replace(RegExp(`<<<${n}(\\d+)>>>`, `g`), (e, t) => `<<<image_${t}>>>`);
  return r;
}
function Vt() {
  return L.i.mediasV35.filter(e => e.role in G);
}
function Ht() {
  return Vt().filter(e => !kt(e.data.id, e.data.type));
}
function Ut(e, t) {
  let n = new Set(t.map(e => e + 1));
  let r = new Map();
  let i = 1;
  let a = 0;
  for (let t of e.matchAll(/<<<image_(\d+)>>>/g)) {
    a = Math.max(a, Number.parseInt(t[1], 10));
  }
  for (let e = 1; e <= a; e++) {
    if (!n.has(e)) {
      r.set(e, i++);
    }
  }
  return e.replace(/<<<image_(\d+)>>>/g, (e, t) => {
    let i = Number.parseInt(t, 10);
    if (n.has(i)) {
      return ``;
    }
    let a = r.get(i);
    if (a) {
      return `<<<image_${a}>>>`;
    } else {
      return e;
    }
  }).replace(/  +/g, ` `).trim();
}
function Wt(e, t, n) {
  let r = RegExp(`<<<${t}_(\\d+)>>>`, `g`);
  return e.replace(r, (e, r) => {
    let i = Number.parseInt(r, 10);
    if (i === n) {
      return ``;
    } else if (i > n) {
      return `<<<${t}_${i - 1}>>>`;
    } else {
      return e;
    }
  }).replace(/  +/g, ` `).trim();
}
function Gt(e) {
  let t = Ht();
  let n = new Map();
  t.forEach((e, t) => {
    n.set(e.data.id, t + 1);
  });
  let r = new Map();
  e.filter(e => n.has(e)).forEach((e, t) => {
    let i = n.get(e);
    if (i !== undefined) {
      r.set(i, t + 1);
    }
  });
  if (r.size !== 0) {
    H(V().map(e => Bt(e, r)));
    U();
  }
}
var W;
var Kt;
var qt;
var Jt;
var G;
var K;
var q;
function Yt() {
  return (Yt = t(() => {
    rt();
    R.c();
    Le();
    o();
    g();
    L.t();
    W = p();
    Kt = 9;
    qt = 3;
    Jt = 15;
    G = {
      image: true,
      start_image: true,
      end_image: true
    };
    K = false;
    q = {
      patch: e => {
        Object.assign(L.i, e);
      },
      addImage: (e, t) => St().length >= Kt ? (t || m.warn(<_Component id={`Zpm5YN`} />), false) : Ct(e.id) ? (t || m.warn(<_Component id={`IwGspy`} />), false) : (L.i.mediasV35 = [...L.i.mediasV35, {
        role: `image`,
        data: e
      }], kt(e.id, e.type) && Lt(e.id), true),
      removeImageById: e => {
        let t = L.i.mediasV35.find(t => t.data.id === e);
        let n = Ht().findIndex(t => t.data.id === e);
        L.i.mediasV35 = L.i.mediasV35.filter(t => t.data.id !== e);
        if (t && kt(e, t.data.type)) {
          Rt(e);
        } else if (n !== -1) {
          H(V().map(e => Ut(e, [n])));
          U();
        }
      },
      reorderMedias: e => {
        let t = L.i.mediasV35;
        let n = new Map(t.map(e => [e.data.id, e]));
        let r = e.map(e => n.get(e)).filter(Boolean);
        if (r.length !== t.length) {
          return;
        }
        let i = r.filter(e => e.role in G).map(e => e.data.id);
        L.i.mediasV35 = r;
        Gt(i);
      },
      setStartFrame: e => {
        if (!e) {
          L.i.mediasV35 = L.i.mediasV35.map(e => e.role === `start_image` ? {
            ...e,
            role: `image`
          } : e);
          return;
        }
        if (L.i.mediasV35.some(t => t.data.id === e.id)) {
          L.i.mediasV35 = L.i.mediasV35.map(t => t.role === `start_image` ? {
            ...t,
            role: `image`
          } : t.data.id === e.id ? {
            ...t,
            role: `start_image`
          } : t);
          return;
        }
        let t = L.i.mediasV35.map(e => e.role === `start_image` ? {
          ...e,
          role: `image`
        } : e);
        if (t.filter(e => e.role in G).length >= Kt) {
          let e = t.findIndex(e => e.role === `image`);
          if (e !== -1) {
            t = [...t.slice(0, e), ...t.slice(e + 1)];
          }
        }
        L.i.mediasV35 = [...t, {
          role: `start_image`,
          data: e
        }];
      },
      setEndFrame: e => {
        if (!e) {
          L.i.mediasV35 = L.i.mediasV35.map(e => e.role === `end_image` ? {
            ...e,
            role: `image`
          } : e);
          return;
        }
        if (L.i.mediasV35.some(t => t.data.id === e.id)) {
          L.i.mediasV35 = L.i.mediasV35.map(t => t.role === `end_image` ? {
            ...t,
            role: `image`
          } : t.data.id === e.id ? {
            ...t,
            role: `end_image`
          } : t);
          return;
        }
        let t = L.i.mediasV35.map(e => e.role === `end_image` ? {
          ...e,
          role: `image`
        } : e);
        if (t.filter(e => e.role in G).length >= Kt) {
          let e = t.findIndex(e => e.role === `image`);
          if (e !== -1) {
            t = [...t.slice(0, e), ...t.slice(e + 1)];
          }
        }
        L.i.mediasV35 = [...t, {
          role: `end_image`,
          data: e
        }];
      },
      addVideo: (e, t, n = 0, r) => {
        if (jt() >= qt) {
          m.warn(<_Component id={`vlo55E`} />);
          return false;
        }
        if (L.i.mediasV35.some(t => t.data.id === e.id)) {
          m.warn(<_Component id={`R8Zia-`} />);
          return false;
        }
        let i = {
          ...e,
          startSec: n,
          durationSec: t,
          thumbnailUrl: r == null ? `` : r
        };
        L.i.mediasV35 = [...L.i.mediasV35, {
          role: `video`,
          data: i
        }];
        return true;
      },
      removeVideoById: e => {
        let t = At().findIndex(t => t.data.id === e);
        L.i.mediasV35 = L.i.mediasV35.filter(t => t.role !== `video` || t.data.id !== e);
        if (t >= 0) {
          H(V().map(e => Wt(e, `video`, t + 1)));
        }
      },
      setPromptVideo: e => {
        H(V(e));
        U();
      },
      setPromptItems: e => {
        let t = L.i.promptItemsV35;
        L.i.promptItemsV35 = e;
        let n = new Set(e.filter(e => B(e.category)).map(e => e.value));
        if (t.some(e => B(e.category) && !n.has(e.value))) {
          tt();
        }
        if (R.i.multishotMode === `multi_custom`) {
          zt();
          let e = R.i.scenes[R.i.activeSceneIndex];
          if (e) {
            let t = new Set([...e.prompt.matchAll(/<<<([^>]+)>>>/g)].map(e => e[1]));
            e.characters = L.i.promptItemsV35.filter(e => B(e.category) && t.has(e.value)).map(e => {
              var t;
              return {
                id: e.value,
                name: e.display,
                imageUrl: (t = e.thumbnail) == null ? null : t
              };
            });
          }
        }
        q.syncPromptMentionsToMedias();
      },
      syncPromptMentionsToMedias: () => {
        if (!K) {
          K = true;
          try {
            let t = It(V());
            let n = new Set(L.i.mediasV35.filter(e => kt(e.data.id, e.data.type)).map(e => e.data.id));
            for (let r of t) {
              var e;
              if (n.has(r)) {
                continue;
              }
              let t = R.r.availablePromptItems.find(e => e.value === r);
              if (t && (B(t.category) || Dt(t.category))) {
                q.addImage({
                  id: t.value,
                  url: (e = t.thumbnail) == null ? `` : e,
                  type: B(t.category) ? `soul_cast_job` : `soul_location_job`
                }, true);
              }
            }
            for (let e of n) {
              if (!t.has(e)) {
                q.removeImageById(e);
              }
            }
          } finally {
            K = false;
          }
        }
      }
    };
  }))();
}
async function Xt(e) {
  let t = ge();
  if (!t) {
    return null;
  }
  try {
    let n = await (0, ft.a)(t, e);
    if (n) {
      return n.ip_check_finished === true && n.status === `completed` && !n.ip_detected;
    } else {
      return null;
    }
  } catch (e) {
    return null;
  }
}
async function Zt(e) {
  if (e.type === `media_input`) {
    return i._({
      id: `VU5vjt`
    });
  }
  let t = await Xt(e.id);
  if (t === null) {
    return i._({
      id: `nUhznt`
    });
  } else if (t === true) {
    return null;
  } else {
    return i._({
      id: `p5IKtm`
    });
  }
}
function Qt() {
  return (Qt = t(() => {
    ft.o();
    Fe();
    s();
  }))();
}
function $t(e) {
  return `<<<${e}>>>`;
}
function en() {
  return /<<<([^>]+)>>>/g;
}
function tn() {
  return /<<<[^>]+>>>/g;
}
function nn() {
  return /<<<cast_[^>]+>>>/g;
}
function rn() {
  return /<<<(?!image_\d+>>>)[^>]*>>>/g;
}
var an;
function on() {
  return (on = t(() => {
    $e();
    an = [j.Ratio4x3, j.Ratio16x9, j.Ratio21x9];
  }))();
}
function sn() {
  return k.filterByRole(R.i.medias, `image`);
}
function cn() {
  let {
    mode: e,
    workflowVideoModel: t,
    imageMode: n
  } = R.i;
  if (e === `image` && n === `edit`) {
    return 1;
  } else if (e === `video`) {
    if (t === `sora2`) {
      return 1;
    } else if (t === `kling`) {
      return 3;
    } else {
      return F.r.maxImagesCount;
    }
  } else {
    return F.r.maxImagesCount;
  }
}
function ln(e) {
  return sn().some(t => t.data.id === e);
}
function un() {
  return (un = t(() => {
    He();
    F.a();
    R.c();
  }))();
}
function dn() {
  if (N()) {
    return L.i.promptVideoV35;
  } else if (M()) {
    return I.a.promptVideoV3;
  } else {
    return R.i.promptVideo;
  }
}
function fn(e) {
  if (N()) {
    L.i.promptVideoV35 = e;
  } else if (M()) {
    I.a.promptVideoV3 = e;
  } else {
    R.i.promptVideo = e;
  }
}
function pn(e, t) {
  let n = R.i.scenes.reduce((t, n, r) => r === e ? t : t + n.duration, 0);
  let r = 12 - n;
  let i = Math.max(1, 3 - n);
  return Math.max(i, Math.min(r, Math.round(t)));
}
function J() {
  var e;
  let t = R.i.scenes[R.i.activeSceneIndex];
  if (!t) {
    return;
  }
  t.prompt = dn();
  t.duration = pn(R.i.activeSceneIndex, R.i.duration);
  t.preset = (e = R.i.presets[0]) == null ? null : e;
  t.speedrampPreset = N() ? L.i.speedramp : M() ? I.a.speedramp : R.i.speedrampPreset;
  let n = (0, I.f)(t.duration);
  if (t.speedramp.length !== n) {
    t.speedramp = (0, I.d)(t.duration);
  }
  t.characterEmotions = {
    ...R.i.characterEmotions
  };
}
function Y() {
  if (R.i.multishotMode === `multi_custom`) {
    J();
  }
}
function mn(e) {
  var t;
  let n = R.i.scenes[e];
  if (n) {
    fn(n.prompt);
    R.i.duration = n.duration;
    R.i.presets = n.preset ? [n.preset] : [];
    R.i.speedrampPreset = n.speedrampPreset;
    if (N()) {
      L.i.speedramp = n.speedrampPreset;
    } else if (M()) {
      I.a.speedramp = n.speedrampPreset;
    }
    R.i.characterEmotions = {
      ...((t = n.characterEmotions) == null ? {} : t)
    };
  }
}
function hn() {
  let e = R.i.scenes[R.i.activeSceneIndex];
  if (!e) {
    return;
  }
  let t = new Set([...e.prompt.matchAll(/<<<([^>]+)>>>/g)].map(e => e[1]));
  e.characters = (N() ? L.i.promptItemsV35 : M() ? I.a.promptItemsV3 : R.i.promptItems).filter(e => {
    var n;
    return Je((n = e.category) == null ? null : n) === `character` && t.has(e.value);
  }).map(e => {
    var t;
    return {
      id: e.value,
      name: e.display,
      imageUrl: (t = e.thumbnail) == null ? null : t
    };
  });
}
function gn() {
  return (gn = t(() => {
    I.t();
    L.t();
    at();
    Le();
    I.p();
    R.c();
  }))();
}
function _n(e) {
  var t;
  var n;
  return !e || ((t = e.signal) == null || !t.aborted) && R.i.videoModel === e.model && ((n = e.isCurrent) == null ? undefined : n.call(e)) !== false;
}
async function vn(e, t) {
  let {
    width: n,
    height: r
  } = e;
  if (!n || !r) {
    try {
      let t = await dt(e.url);
      n = t.width;
      r = t.height;
    } catch (e) {
      m.warn(t ? t._(wn) : `Failed to load image dimensions`);
      return false;
    }
  }
  if ((0, F.s)(n, r)) {
    return true;
  } else {
    m.warn(t ? t._(Tn) : `Image aspect ratio must 21:9`);
    return false;
  }
}
function X(e) {
  R.i.uploadTarget = null;
  for (let t of An) {
    if (t !== e) {
      R.i[t] = false;
    }
  }
}
function yn(e) {
  R.i.imagePanelType = `cinematic`;
  switch (e) {
    case A.CINEMATIC_STUDIO_IMAGE:
      R.i.imageModel = `cinematic-v1`;
      R.i.imageMode = `default`;
      return;
    case A.CINEMATIC_STUDIO_IMAGE_GRID:
    case A.CINEMATIC_STUDIO_IMAGE_2_5:
      R.i.imageModel = `cinematic-v1`;
      R.i.imageMode = `default`;
      return;
    case A.CINEMATIC_STUDIO_2_5_EDIT:
      R.i.imageModel = `cinematic-v2`;
      R.i.imageMode = `edit`;
      return;
    case A.SOUL_CINEMATIC:
      R.i.imageModel = `soul-cinematic`;
      R.i.imageMode = `default`;
      return;
    case A.SOUL_CINEMA_STUDIO:
      R.i.imageModel = `soul-cinema-studio`;
      R.i.imageMode = `default`;
      return;
    case A.CINEMATIC_STUDIO_SOUL_CAST:
      R.i.imageModel = `cinematic-studio-soul-cast`;
      R.i.imageMode = `character-creation`;
      return;
    case A.CINEMATIC_STUDIO_SOUL_LOCATION:
      R.i.imageModel = `cinematic-studio-soul-location`;
      R.i.imageMode = `location-creation`;
      return;
    case A.CINEMATIC_STUDIO_3_0_IMAGE_EDIT:
      R.i.imageModel = `cinematic-3-0-edit`;
      R.i.imageMode = `default`;
      return;
    case A.CAST_BUILDER:
    case A.BD_STUDIO_SOUL_CAST:
      R.i.imageModel = `cinematic-v2`;
      R.i.imageMode = `character-creation`;
      return;
    case A.SOUL_LOCATION:
    case A.BD_STUDIO_SOUL_LOCATION:
      R.i.imageModel = `cinematic-v2`;
      R.i.imageMode = `location-creation`;
      return;
    default:
      if (mt.i.has(R.i.imageModel)) {
        R.i.imageModel = `cinematic-v1`;
        R.i.medias = [];
      }
      R.i.imageMode = `default`;
  }
}
function Z(e) {
  R.i.videoModel = e;
  let t = e !== `cinematic-v2`;
  if (t && mt.r.has(R.i.imageModel)) {
    R.i.imageModel = `soul-cinema-studio`;
    R.i.imageMode = `default`;
  } else if (!t && mt.i.has(R.i.imageModel)) {
    R.i.imageModel = `cinematic-v1`;
    R.i.imageMode = `default`;
    R.i.medias = [];
  }
  if ((e === `cinematic-v3-5` || e === `cinematic-v4`) && R.i.multishotMode !== `single`) {
    R.i.multishotMode = `single`;
  }
}
function bn(e) {
  R.i.videoPanelType = `cinematic`;
  switch (e) {
    case A.CINEMATIC_STUDIO_VIDEO_V3:
      Z(`cinematic-v3`);
      return;
    case A.CINEMATIC_STUDIO_VIDEO_V3_5:
      Z(`cinematic-v3-5`);
      return;
    case A.CINEMATIC_STUDIO_VIDEO_V4_0:
      Z(`cinematic-v4`);
      return;
    case A.CINEMATIC_STUDIO_VIDEO:
    case A.CINEMATIC_STUDIO_VIDEO_V2:
    default:
      Z(`cinematic-v2`);
  }
}
function xn() {
  R.r.presets = R.i.presets.map(e => e);
  R.r.promptItems = R.i.promptItems.map(e => e);
  R.i.presets.forEach(e => {
    $.unselectPreset(e);
  });
}
function Sn() {
  R.i.presets = R.r.presets.map(e => e);
  R.i.promptItems = R.r.promptItems.map(e => e);
  for (let e of R.r.promptItems) {
    $.insertIdToPrompt(e.value);
  }
}
var Cn;
var wn;
var Tn;
var En;
var Dn;
var On;
var kn;
var Q;
var An;
var jn;
var $;
function Mn() {
  return (Mn = t(() => {
    pt.n();
    ue();
    te();
    I.t();
    et();
    L.t();
    Yt();
    ht.t();
    z.a();
    Qt();
    gt.t();
    _t.t();
    ct();
    at();
    vt.t();
    $e();
    R._();
    R.m();
    Ke();
    yt.i();
    bt.r();
    He();
    Le();
    ve();
    ut();
    o();
    Cn = u();
    g();
    _();
    F.a();
    on();
    R.d();
    I.p();
    rt();
    xt.t();
    un();
    gn();
    R.c();
    mt.a();
    wn = {
      id: `e8tIsZ`
    };
    Tn = {
      id: `tUn2RH`
    };
    En = {
      id: `Zpm5YN`
    };
    Dn = {
      id: `IwGspy`
    };
    On = {
      id: `YayRCu`
    };
    kn = {
      id: `9BU9e7`
    };
    Q = Ie(R.i, {
      maxImagesCount: F.r.maxImagesCount
    });
    An = [`isCameraControlsOpen`, `isMotionsControlOpen`, `isGenreControlOpen`, `isSpeedrampOpen`, `isStyleControlOpen`];
    jn = new Set([A.SOUL_CINEMATIC, A.CINEMATIC_STUDIO_SOUL_LOCATION]);
    $ = {
      patch: e => {
        Object.assign(R.i, e);
      },
      setPanelType: (e, t) => {
        if (e === `image`) {
          R.i.imagePanelType = t;
        } else {
          R.i.videoPanelType = t;
        }
      },
      setMode: e => {
        R.i.mode = e;
        if (e === `video` && R.i.batchSize > F.r.maxBatchSize) {
          R.i.batchSize = F.r.maxBatchSize;
        }
        if (e === `video` && !M() && !N()) {
          R.i.aspectRatio = (0, F.i)(R.i.aspectRatio);
        }
      },
      setVideoModel: e => {
        Z(e);
      },
      setImageModel: e => {
        R.i.imageModel = e;
        if (e !== `cinematic-v1` && R.i.grid !== R.p.GRID_1X1) {
          R.i.grid = R.p.GRID_1X1;
        }
        let t = e === `cinematic-studio-soul-cast` || e === `cinematic-studio-soul-location` ? 10 : F.r.maxBatchSize;
        if (R.i.batchSize > t) {
          R.i.batchSize = t;
        }
        if ((e === `cinematic-v1` || e === `soul-cinematic`) && R.i.imageMode !== "default") {
          R.i.imageMode = `default`;
        }
        if (e === `cinematic-v2`) {
          if (!an.includes(R.i.aspectRatio)) {
            R.i.aspectRatio = j.Ratio16x9;
          }
        }
        if (e === `soul-cinematic`) {
          let e = k.filterByRole(R.i.medias, `image`);
          if (e.length > 1) {
            R.i.medias = [...k.excludeByRoles(R.i.medias, {
              image: true
            }), e[0]];
          }
        }
        if (e !== `cinematic-studio-soul-cast`) {
          var n;
          let e = (n = R.i.promptImage) == null ? `` : n;
          let t = e.replace(nn(), ``).replace(/  +/g, ` `).trim();
          if (t !== e) {
            R.i.promptImage = t;
          }
        }
      },
      setImageMode: e => {
        R.i.imageMode = e;
        if (e !== `character-creation` && e !== `location-creation` && R.i.batchSize > F.r.maxBatchSize) {
          R.i.batchSize = F.r.maxBatchSize;
        }
        if (e !== "default") {
          var t;
          let e = (t = R.i.promptImage) == null ? `` : t;
          R.i.promptImage = e.replace(rn(), ``).replace(/\s{2,}/g, ` `).trim();
          if (R.i.imageModel === `cinematic-v2`) {
            Q.clearImages();
          }
        }
      },
      setCategory: e => {
        R.i.category = e;
      },
      setPromptImage: e => {
        R.i.promptImage = e;
      },
      setPromptVideo: e => {
        R.i.promptVideo = e;
        Y();
      },
      setPromptItems: e => {
        R.i.promptItems = e;
        tt();
        if (R.i.multishotMode === `multi_custom`) {
          J();
          hn();
        }
      },
      selectPreset(e) {
        (0, vt.r)({
          movement_id: e.id,
          action: `select`
        });
        R.i.presets = [e];
        Y();
      },
      removeMotionFromPrompt(e) {
        let t = $t(e.id);
        R.i.promptVideo = R.i.promptVideo.replace(t, ``).trim();
        R.i.promptItems = R.i.promptItems.filter(t => t.value !== e.id);
        Y();
      },
      unselectPreset(e) {
        (0, vt.r)({
          movement_id: e.id,
          action: `deselect`
        });
        this.removeMotionFromPrompt(e);
        R.i.presets = R.i.presets.filter(t => t.id !== e.id);
        Y();
      },
      togglePreset(e) {
        if (R.i.presets.some(t => t.id === e.id)) {
          this.unselectPreset(e);
        } else {
          this.selectPreset(e);
        }
      },
      insertIdToPrompt: (e, t = `cinematic-video-prompt`) => {
        let n = $t(e);
        let r = pt.t.insertAtCursor(t, R.i.promptVideo, n, {
          removePattern: tn()
        });
        R.i.promptVideo = r;
        Y();
      },
      setMultishotMode: e => {
        if (R.i.multishotMode === `multi_custom` && e !== `multi_custom`) {
          J();
          if (R.i.duration < 3) {
            R.i.duration = 3;
          }
        }
        R.i.multishotMode = e;
        if (e === `multi_custom`) {
          if (R.i.scenes.length === 0) {
            var t;
            let e = R.i.videoModel === `cinematic-v3`;
            let n = R.i.videoModel === `cinematic-v3-5`;
            let r = (t = R.i.presets[0]) == null ? null : t;
            let i = n ? L.i.promptVideoV35 : e ? I.a.promptVideoV3 : R.i.promptVideo;
            let a = n ? L.i.promptItemsV35 : e ? I.a.promptItemsV3 : R.i.promptItems;
            let o = n ? L.i.speedramp : e ? I.a.speedramp : R.i.speedrampPreset;
            let s = new Set([...i.matchAll(en())].map(e => e[1]));
            let c = a.filter(e => {
              var t;
              return Je((t = e.category) == null ? null : t) === `character` && s.has(e.value);
            }).map(e => {
              var t;
              return {
                id: e.value,
                name: e.display,
                imageUrl: (t = e.thumbnail) == null ? null : t
              };
            });
            R.i.scenes = [{
              id: crypto.randomUUID(),
              colorIndex: 0,
              prompt: i,
              duration: 3,
              preset: r,
              characters: c,
              speedramp: (0, I.d)(3),
              speedrampPreset: o,
              enabled: true,
              characterEmotions: {
                ...R.i.characterEmotions
              }
            }, {
              id: crypto.randomUUID(),
              colorIndex: 1,
              prompt: ``,
              duration: 3,
              preset: null,
              characters: [],
              speedramp: (0, I.d)(3),
              speedrampPreset: `auto`,
              enabled: true,
              characterEmotions: {}
            }];
            R.i.activeSceneIndex = 0;
          }
          R.i.uploadTarget = null;
          R.i.isCameraControlsOpen = false;
          R.i.isMotionsControlOpen = false;
        }
      },
      insertMotionToPrompt(e) {
        let t = R.i.promptItems.filter(e => !R.i.promptVideo.includes($t(e.value)));
        R.i.promptItems = [...t, {
          value: e.id,
          display: e.name,
          thumbnail: e.url,
          thumbnailType: `video`
        }];
        this.insertIdToPrompt(e.id);
      },
      setQuantity: e => {
        R.i.batchSize = (0, R.f)(e, R.i);
      },
      incrementQuantity: () => {
        let e = (0, R.f)(R.i.batchSize, R.i);
        R.i.batchSize = (0, R.f)(e + 1, R.i);
      },
      decrementQuantity: () => {
        let e = (0, R.f)(R.i.batchSize, R.i);
        R.i.batchSize = (0, R.f)(e - 1, R.i);
      },
      setResolution: e => {
        R.i.resolution = e;
      },
      setUseRagSearch: e => {
        R.i.useRagSearch = e;
        if (e) {
          R.i.applyMemories = false;
        }
      },
      setApplyMemories: e => {
        R.i.applyMemories = e;
        if (e) {
          R.i.useRagSearch = false;
        }
      },
      setSystemPromptVersion: e => {
        R.i.systemPromptVersion = e;
      },
      setGrid: e => {
        R.i.grid = e;
      },
      setGridType: e => {
        R.i.gridType = e;
      },
      setAspectRatio: e => {
        R.i.aspectRatio = e;
      },
      setMovements: e => {
        R.i.movements = e;
      },
      setDuration: e => {
        if (R.i.multishotMode === `multi_custom`) {
          let t = pn(R.i.activeSceneIndex, e);
          R.i.duration = t;
        } else {
          R.i.duration = e;
        }
        Y();
      },
      updateSceneSpeedramp: (e, t) => {
        let n = R.i.scenes[e];
        if (n) {
          n.speedramp = t;
        }
      },
      setSpeedrampPointSpeed: (e, t, n) => {
        let r = R.i.scenes[e];
        if (!r) {
          return;
        }
        let i = r.speedramp[t];
        if (i) {
          i.speed = Math.max(0, Math.min(100, n));
          r.speedrampPreset = `custom`;
          R.i.speedrampPreset = `custom`;
        }
      },
      setGlobalSpeedrampPointSpeed: (e, t) => {
        let n = R.i.speedramp[e];
        if (n) {
          n.speed = Math.max(0, Math.min(100, t));
          R.i.speedrampPreset = `custom`;
        }
      },
      setSceneDuration: (e, t) => {
        let n = R.i.scenes[e];
        if (!n) {
          return;
        }
        let r = pn(e, t);
        if (r === n.duration) {
          return;
        }
        n.duration = r;
        let i = (0, I.f)(r);
        if (n.speedramp.length !== i) {
          n.speedramp = (0, I.d)(r);
        }
        if (e === R.i.activeSceneIndex) {
          R.i.duration = r;
        }
      },
      reorderScenes: e => {
        var t;
        let n = new Map(R.i.scenes.map(e => [e.id, e]));
        let r = (t = R.i.scenes[R.i.activeSceneIndex]) == null ? undefined : t.id;
        let i = e.map(e => n.get(e)).filter(Boolean);
        if (i.length === R.i.scenes.length && (R.i.scenes = i, r)) {
          let e = i.findIndex(e => e.id === r);
          if (e >= 0) {
            R.i.activeSceneIndex = e;
          }
        }
      },
      addSceneCharacter: (e, t) => {
        let n = R.i.scenes[e];
        if (n && !n.characters.some(e => e.id === t.id)) {
          n.characters.push(t);
        }
      },
      removeSceneCharacter: (e, t) => {
        let n = R.i.scenes[e];
        if (n) {
          n.characters = n.characters.filter(e => e.id !== t);
        }
      },
      setSoundEnabled: e => {
        R.i.soundEnabled = e;
      },
      setVideoQuality: e => {
        R.i.videoQuality = e;
      },
      setWorkflowVideoModel: e => {
        R.i.workflowVideoModel = e;
        if (e === `sora2`) {
          if (R.i.aspectRatio === j.Ratio1x1) {
            R.i.aspectRatio = j.Ratio16x9;
          }
          let e = k.filterByRole(R.i.medias, `image`);
          if (e.length > 1) {
            let t = k.excludeByRoles(R.i.medias, {
              image: true
            });
            R.i.medias = [...t, e[0]];
          }
        }
      },
      toggleIpConfig: e => {
        let t = R.i.mode === `video` ? `ipConfigVideo` : `ipConfigImage`;
        if (R.i[t].indexOf(e) >= 0) {
          R.i[t] = R.i[t].filter(t => t !== e);
        } else {
          R.i[t] = [...R.i[t], e];
        }
      },
      setGenre: e => {
        R.i.genre = e;
      },
      setSpeedrampPreset: e => {
        R.i.speedrampPreset = e;
        let t = I.l[e];
        if (R.i.multishotMode === `multi_custom`) {
          let n = R.i.scenes[R.i.activeSceneIndex];
          if (n) {
            n.speedrampPreset = e;
            if (t) {
              n.speedramp = t(n.speedramp.length).map(e => ({
                speed: e
              }));
            }
          }
        } else if (t) {
          let e = t(R.i.speedramp.length);
          R.i.speedramp = e.map(e => ({
            speed: e
          }));
        }
      },
      addImage: (e, t, n) => {
        let r = R.i.mode === `image` && R.i.imageMode === `edit`;
        let i = sn();
        if (r) {
          R.i.medias = [{
            role: `image`,
            data: e
          }];
          return true;
        } else if (i.length >= cn()) {
          if (!t) {
            m.warn(n ? n._(En) : `Maximum number of images reached`);
          }
          return false;
        } else if (ln(e.id)) {
          if (!t) {
            m.warn(n ? n._(Dn) : `This image is already added`);
          }
          return false;
        } else {
          R.i.medias = k.push(R.i.medias, {
            role: `image`,
            data: e
          });
          return true;
        }
      },
      hasImage: Q.hasImage,
      hasStartFrame: Q.hasStartFrame,
      hasEndFrame: Q.hasEndFrame,
      isStartFrameFilled: Q.isStartFrameFilled,
      isEndFrameFilled: Q.isEndFrameFilled,
      removeImage: (...e) => {
        Q.removeImage(...e);
        if (R.i.imageModel === `cinematic-3-0-edit` && R.i.medias.length === 0) {
          R.i.imageModel = `soul-cinema-studio`;
          R.i.imageMode = `default`;
        }
      },
      removeImageById: (...e) => {
        Q.removeImageById(...e);
        if (R.i.imageModel === `cinematic-3-0-edit` && R.i.medias.length === 0) {
          R.i.imageModel = `soul-cinema-studio`;
          R.i.imageMode = `default`;
        }
      },
      reorderImages: Q.reorderImages,
      clearImages: Q.clearImages,
      addImageAtIndex: Q.addImageAtIndex,
      setStartFrame: async (e, t, n) => {
        if (!_n(n)) {
          return;
        }
        if (!e) {
          if (nt()) {
            z.t.setStartFrame(null);
            return;
          }
          if (N()) {
            q.setStartFrame(null);
            return;
          }
          if (M()) {
            it.setStartFrame(null);
            return;
          }
          R.i.medias = k.excludeByRoles(R.i.medias, {
            start_image: true
          });
          return;
        }
        R.r.isStartFrameValidating = true;
        let r = await vn(e, t);
        R.r.isStartFrameValidating = false;
        if (_n(n) && r) {
          if (nt()) {
            z.t.setStartFrame(e);
          } else if (N()) {
            q.setStartFrame(e);
          } else if (M()) {
            it.setStartFrame(e);
          } else {
            R.i.medias = k.upsert(R.i.medias, {
              data: e,
              role: `start_image`
            });
          }
        }
      },
      setEndFrame: async (e, t, n) => {
        if (!_n(n)) {
          return;
        }
        if (!e) {
          if (nt()) {
            z.t.setEndFrame(null);
            return;
          }
          if (N()) {
            q.setEndFrame(null);
            return;
          }
          if (M()) {
            it.setEndFrame(null);
            return;
          }
          let {
            medias: e
          } = c(R.i);
          R.i.medias = k.excludeByRoles(e, {
            end_image: true
          });
          Sn();
          return;
        }
        R.r.isEndFrameValidating = true;
        let r = await vn(e, t);
        R.r.isEndFrameValidating = false;
        if (!_n(n) || !r) {
          return;
        }
        if (nt()) {
          z.t.setEndFrame(e);
          return;
        }
        if (N()) {
          q.setEndFrame(e);
          return;
        }
        if (M()) {
          it.setEndFrame(e);
          return;
        }
        let {
          medias: i
        } = c(R.i);
        R.i.medias = k.upsert(i, {
          data: e,
          role: `end_image`
        });
        xn();
      },
      setLoading: e => {
        R.i.isLoading = e;
      },
      triggerLocationRequiredShake: () => {
        R.i.locationRequiredShake += 1;
      },
      setUploadTarget: e => {
        R.i.uploadTarget = e;
        if (e !== null) {
          R.i.isCameraControlsOpen = false;
          R.i.isMotionsControlOpen = false;
        }
      },
      toggleCameraControls: () => {
        let e = !R.i.isCameraControlsOpen;
        R.i.isCameraControlsOpen = e;
        if (e) {
          X(`isCameraControlsOpen`);
        }
      },
      setCameraControlsOpen: e => {
        R.i.isCameraControlsOpen = e;
        if (e) {
          X(`isCameraControlsOpen`);
        }
      },
      toggleMotionsControl: () => {
        let e = !R.i.isMotionsControlOpen;
        R.i.isMotionsControlOpen = e;
        if (e) {
          X(`isMotionsControlOpen`);
        }
      },
      setMotionsControlOpen: e => {
        R.i.isMotionsControlOpen = e;
        if (e) {
          X(`isMotionsControlOpen`);
        }
      },
      toggleGenreControl: () => {
        let e = !R.i.isGenreControlOpen;
        R.i.isGenreControlOpen = e;
        if (e) {
          X(`isGenreControlOpen`);
        }
      },
      setGenreControlOpen: e => {
        R.i.isGenreControlOpen = e;
        if (e) {
          X(`isGenreControlOpen`);
        }
      },
      toggleSpeedramp: () => {
        let e = !R.i.isSpeedrampOpen;
        R.i.isSpeedrampOpen = e;
        if (e) {
          X(`isSpeedrampOpen`);
        }
      },
      setSpeedrampOpen: e => {
        R.i.isSpeedrampOpen = e;
        if (e) {
          X(`isSpeedrampOpen`);
        }
      },
      toggleStyleControl: () => {
        let e = !R.i.isStyleControlOpen;
        R.i.isStyleControlOpen = e;
        if (e) {
          X(`isStyleControlOpen`);
        }
      },
      setStyleControlOpen: e => {
        R.i.isStyleControlOpen = e;
        if (e) {
          X(`isStyleControlOpen`);
        }
      },
      addScene: () => {
        if (R.i.scenes.length >= 6) {
          return;
        }
        let e = 12 - R.i.scenes.reduce((e, t) => e + t.duration, 0);
        if (e <= 0) {
          return;
        }
        let t = new Set(R.i.scenes.map(e => e.colorIndex));
        let n = 0;
        while (t.has(n) && n < 6) {
          n++;
        }
        let r = e >= 2 ? 2 : 1;
        R.i.scenes.push({
          id: crypto.randomUUID(),
          colorIndex: n % 6,
          prompt: ``,
          duration: r,
          preset: null,
          characters: [],
          speedramp: (0, I.d)(r),
          speedrampPreset: `auto`,
          enabled: false,
          characterEmotions: {}
        });
      },
      removeScene: e => {
        if (R.i.scenes.length <= 2) {
          return;
        }
        R.i.scenes.splice(e, 1);
        if (R.i.activeSceneIndex >= R.i.scenes.length) {
          R.i.activeSceneIndex = R.i.scenes.length - 1;
        }
        let t = R.i.scenes.reduce((e, t) => e + t.duration, 0);
        if (t < 3) {
          let e = R.i.scenes[R.i.scenes.length - 1];
          e.duration = Math.min(e.duration + (3 - t), 12);
        }
        mn(R.i.activeSceneIndex);
      },
      selectScene: e => {
        if (!(e < 0) && !(e >= R.i.scenes.length)) {
          J();
          R.i.activeSceneIndex = e;
          R.i.scenes[e].enabled = true;
          mn(e);
        }
      },
      clearScenes: () => {
        R.i.scenes = [];
        R.i.activeSceneIndex = 0;
        R.i.multishotMode = `single`;
      },
      setCameraModel: e => {
        R.i.cameraModel = e;
      },
      setCameraLens: e => {
        R.i.cameraLens = e;
      },
      setCameraFocalLens: e => {
        R.i.cameraFocalLens = e;
      },
      setCameraAperture: e => {
        R.i.cameraAperture = e;
      },
      swapFrames: () => {
        R.i.medias = R.i.medias.map(e => e.role === `start_image` ? {
          ...e,
          role: `end_image`
        } : e.role === `end_image` ? {
          ...e,
          role: `start_image`
        } : e);
      },
      setCharacterEmotion: (e, t) => {
        if (t) {
          R.i.characterEmotions[e] = t;
        } else {
          delete R.i.characterEmotions[e];
        }
        Y();
      },
      reset: () => {
        R.a.setFormState((0, R.o)());
      },
      recreateFromJob: e => {
        var t;
        var n;
        var r;
        var i;
        var o;
        let s = (0, xt.n)(e.jobSetType);
        let c = (0, gt.n)(e.jobSetType);
        let l = s ? `image` : c ? `audio` : `video`;
        let {
          params: u
        } = e;
        let d = e.rawParams;
        if (c && ((t = (n = (0, yt.n)(d)) == null ? undefined : n.length) == null ? 0 : t) > 1) {
          m.warn((0, Cn.createElement)(_Component, {
            id: `A7LsqS`
          }));
          return;
        }
        $.setCategory(`all`);
        if (c) {
          if (e.jobSetType === A.VIDEO_TRANSLATION) {
            var f;
            P.setVoiceMode(`translate`);
            if (d.input_video) {
              P.setVideo(d.input_video);
            }
            P.setTargetLanguage((f = d.target_language) == null ? `eng` : f);
          } else if (e.jobSetType === A.VIDEO_VOICE_CHANGE) {
            P.setVoiceMode(`change-voice`);
            if (d.input_video) {
              P.setVideo(d.input_video);
            }
            if (d.voice) {
              var p;
              P.setVoice({
                id: d.voice.id,
                type: (p = d.voice.type) == null ? `preset` : p
              });
            }
          } else {
            var h;
            var g;
            var _;
            let t = (0, yt.r)(d);
            P.setPrompt((h = t == null ? undefined : t.text) == null ? ((g = u.prompt) == null ? undefined : g.prompt) || `` : h);
            P.setVoiceMode(`voiceover`);
            P.setModel((0, bt.n)(e.jobSetType, d.model));
            (0, _t.n)({
              ...d,
              model: (0, bt.n)(e.jobSetType, d.model)
            });
            if (t) {
              P.setVoice({
                id: t.voice_id,
                type: t.voice_type
              });
            } else if ((_ = d.voice) != null && _.id) {
              var v;
              var y;
              P.setVoice({
                id: d.voice.id,
                type: (v = (y = d.voice.type) == null ? d.voice_type : y) == null ? `preset` : v
              });
            } else if (d.voice_id) {
              var b;
              P.setVoice({
                id: d.voice_id,
                type: (b = d.voice_type) == null ? `preset` : b
              });
            }
          }
          R.i.mode = l;
          return;
        }
        R.i.mode = l;
        let x = [];
        if ((r = u.images) != null && r.images) {
          for (let e of u.images.images) {
            x.push({
              role: `image`,
              data: e
            });
          }
        }
        if ((i = u.imageRole) != null && i.inputImage) {
          x.push({
            role: `start_image`,
            data: u.imageRole.inputImage
          });
        }
        if ((o = u.imageRole) != null && o.endImage) {
          x.push({
            role: `end_image`,
            data: u.imageRole.endImage
          });
        }
        R.i.medias = ne(x);
        if (s) {
          var S;
          var C;
          var w;
          yn(e.jobSetType);
          R.i.promptImage = ((S = u.prompt) == null ? undefined : S.prompt) || ``;
          R.i.resolution = (0, R.y)(u.resolution);
          R.i.batchSize = (0, R.f)(d.batch_size, R.i);
          if (jn.has(e.jobSetType)) {
            ae(d);
          } else {
            var T;
            var E;
            if ((T = u.cameraModel) != null && T.id) {
              var ee;
              var te;
              R.i.cameraModel = {
                id: u.cameraModel.id,
                name: (ee = u.cameraModel.name) == null ? `` : ee,
                url: (te = u.cameraModel.url) == null ? `` : te
              };
            }
            if ((E = u.cameraLens) != null && E.id) {
              var re;
              var ie;
              R.i.cameraLens = {
                id: u.cameraLens.id,
                name: (re = u.cameraLens.name) == null ? `` : re,
                url: (ie = u.cameraLens.url) == null ? `` : ie
              };
            }
          }
          if ((C = u.cameraFocalLength) != null && C.id) {
            var oe;
            R.i.cameraFocalLens = {
              id: u.cameraFocalLength.id,
              name: (oe = u.cameraFocalLength.name) == null ? `` : oe
            };
          }
          if ((w = u.cameraAperture) != null && w.id) {
            var se;
            var ce;
            R.i.cameraAperture = {
              id: u.cameraAperture.id,
              name: (se = u.cameraAperture.name) == null ? `` : se,
              url: (ce = u.cameraAperture.url) == null ? `` : ce
            };
          }
          if (u.aspectRatio) {
            R.i.aspectRatio = (0, R.v)(u.aspectRatio);
          }
          if (e.jobSetType === A.CINEMATIC_STUDIO_IMAGE_GRID) {
            R.i.grid = (0, R.h)(d.grid_size);
            if (d.grid_type) {
              R.i.gridType = d.grid_type;
            }
          }
        } else if (e.jobSetType === A.CINEMATIC_STUDIO_VIDEO_V3) {
          var le;
          bn(e.jobSetType);
          (0, I.n)({
            ...d,
            prompt: ((le = u.prompt) == null ? undefined : le.prompt) || d.prompt || ``
          });
        } else if (e.jobSetType === A.CINEMATIC_STUDIO_VIDEO_V3_5) {
          var ue;
          bn(e.jobSetType);
          (0, L.n)({
            ...d,
            prompt: ((ue = u.prompt) == null ? undefined : ue.prompt) || d.prompt || ``
          });
        } else if (e.jobSetType === A.CINEMATIC_STUDIO_VIDEO_V4_0) {
          var D;
          var O;
          bn(e.jobSetType);
          (0, ht.n)({
            ...d,
            prompt: ((D = u.prompt) == null ? undefined : D.prompt) || d.prompt || ``
          }, (O = e.cluster) == null ? undefined : O.count);
        } else if (e.jobSetType === A.BD_STUDIO_KLING || e.jobSetType === A.BD_STUDIO_SORA2) {
          var de;
          R.i.workflowVideoModel = e.jobSetType === A.BD_STUDIO_SORA2 ? `sora2` : `kling`;
          R.i.promptVideo = ((de = u.prompt) == null ? undefined : de.prompt) || d.prompt || ``;
          if (u.aspectRatio) {
            R.i.aspectRatio = (0, R.v)(u.aspectRatio);
          }
          if (d.ip_config) {
            let e = R.i.mode === `video` ? `ipConfigVideo` : `ipConfigImage`;
            R.i[e] = [...d.ip_config];
          }
          if (Array.isArray(d.medias)) {
            R.i.medias = ne(d.medias).filter(e => e.role === `image` || e.role === `start_image`).map(e => ({
              role: `image`,
              data: e.data
            }));
          }
        } else {
          var fe;
          bn(e.jobSetType);
          R.i.batchSize = (0, R.f)(d.batch_size, R.i);
          R.i.soundEnabled = d.sound === `on` || d.sound === true;
          R.i.duration = (fe = u.duration) == null ? 5 : fe;
          if (d.mode === `std` || d.mode === `pro`) {
            R.i.videoQuality = d.mode;
          }
          if (u.aspectRatio) {
            R.i.aspectRatio = (0, R.v)(u.aspectRatio);
          }
          if (d.genre) {
            let e = d.genre;
            R.i.genre = e === `auto` ? `Auto` : e.charAt(0).toUpperCase() + e.slice(1);
          }
          R.i.speedrampPreset = (0, I.h)(d.speedramp);
          let t = I.l[R.i.speedrampPreset];
          if (t) {
            let e = t(R.i.speedramp.length);
            R.i.speedramp = e.map(e => ({
              speed: e
            }));
          }
          if (d.preset_id) {
            R.i.presets = [{
              id: d.preset_id,
              name: ``,
              url: ``,
              type: `cinematic_studio__camera_movement`
            }];
          } else {
            R.i.presets = [];
          }
          if (d.multi_shots !== true) {
            var pe;
            R.i.multishotMode = `single`;
            R.i.promptVideo = ((pe = u.prompt) == null ? undefined : pe.prompt) || d.prompt || ``;
          } else if (d.multi_shot_mode === `auto`) {
            R.i.multishotMode = `multi_auto`;
            R.i.promptVideo = d.prompt || ``;
          } else {
            R.i.multishotMode = `multi_custom`;
            R.i.promptVideo = d.prompt || ``;
            let e = d.multi_prompt;
            if (e && e.length > 0) {
              R.i.scenes = e.map((e, t) => {
                let n = (0, I.h)(e.speedramp);
                let r = Math.max(1, Math.min(12, Math.round(e.duration)));
                let i = I.l[n];
                let a = (0, I.f)(r);
                let o = i ? i(a) : Array.from({
                  length: a
                }, () => 50);
                return {
                  id: crypto.randomUUID(),
                  colorIndex: t % 6,
                  prompt: e.prompt,
                  duration: r,
                  preset: e.preset_id ? {
                    id: e.preset_id,
                    name: ``,
                    url: ``,
                    type: `cinematic_studio__camera_movement`
                  } : null,
                  characters: [],
                  speedramp: o.map(e => ({
                    speed: e
                  })),
                  speedrampPreset: n,
                  enabled: true,
                  characterEmotions: {}
                };
              });
              R.i.activeSceneIndex = 0;
              let t = R.i.scenes[0];
              R.i.promptVideo = t.prompt;
              R.i.duration = t.duration;
              R.i.speedrampPreset = t.speedrampPreset;
              R.i.speedramp = t.speedramp.map(e => ({
                ...e
              }));
              if (t.preset) {
                R.i.presets = [t.preset];
              }
            }
          }
        }
      },
      useInVideoV3: async (e, t) => {
        if (R.i.mode !== `video`) {
          $.setMode(`video`);
        }
        let n = k.filterByRole(I.a.mediasV3, `image`);
        if (n.length >= 9) {
          m.warn(t ? t._(On) : `Maximum number of attachments reached`);
          return false;
        } else if (n.find(t => t.data.id === e.id)) {
          m.warn(t ? t._(kn) : `This image is already added as a reference`);
          return false;
        } else {
          I.a.mediasV3 = [...I.a.mediasV3, {
            role: `image`,
            data: e
          }];
          return true;
        }
      },
      editV3: async e => {
        R.i.imagePanelType = `cinematic`;
        R.i.mode = `image`;
        R.i.imageModel = `cinematic-3-0-edit`;
        R.i.imageMode = `edit`;
        R.i.medias = [{
          role: `image`,
          data: e
        }];
      },
      useInVideoV35: async (e, t) => {
        if (R.i.mode !== `video`) {
          $.setMode(`video`);
        }
        let n = k.filterByRole(L.i.mediasV35, `image`);
        if (n.length >= 9) {
          m.warn(t ? t._(On) : `Maximum number of attachments reached`);
          return false;
        }
        if (n.find(t => t.data.id === e.id)) {
          m.warn(t ? t._(kn) : `This image is already added as a reference`);
          return false;
        }
        let r = await Zt(e);
        if (r) {
          m.warn(r);
          return false;
        } else {
          L.i.mediasV35 = [...L.i.mediasV35, {
            role: `image`,
            data: e
          }];
          return true;
        }
      }
    };
    de($.reset);
  }))();
}
export { cn as a, on as c, Nt as d, jt as f, J as i, q as l, Mn as n, un as o, Yt as p, gn as r, $t as s, $ as t, St as u };
//# debugId=4df5bbff-8ba3-5f37-a034-66f74816ab7f

//# chunkId=4df5bbff-8ba3-5f37-a034-66f74816ab7f