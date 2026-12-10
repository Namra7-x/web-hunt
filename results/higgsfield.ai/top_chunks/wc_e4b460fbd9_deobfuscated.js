(function () {
  try {
    var e = typeof window != "undefined" ? window : typeof global != "undefined" ? global : typeof globalThis != "undefined" ? globalThis : typeof self != "undefined" ? self : {};
    var n = new e.Error().stack;
    if (n) {
      e._posthogChunkIds = e._posthogChunkIds || {};
      e._posthogChunkIds[n] = "7e857d89-db4f-527b-a3f8-65ca6a7240f9";
    }
  } catch (e) {}
})();
import { a as e, n as t, o as n, s as r } from "./1cba634f-ogOdE30g8Jc45kfx.js";
import { Bs as i, Cs as a, Ec as o, Gs as s, Ks as c, Ls as l, Rs as u, Tc as d, Ws as f, cl as p, dc as m, hs as h, sl as g, uc as _, zs as v } from "./1cba634f-3JhlHu0MBt56hDOb.js";
import { $S as y, Lx as b, QS as x, Rx as S, eC as C, ox as w, tx as T } from "./1cba634f-P9Z0-jxTPXBZpGdb.js";
import { AN as E, AV as ee, DV as D, FA as O, FM as k, HB as A, HV as j, LB as M, MN as N, NM as P, NV as F, OD as I, PD as L, QO as te, RB as ne, RN as re, WN as R, WV as ie, ZM as ae, _A as z, _M as oe, ek as se, fN as B, gH as ce, gM as V, gN as H, hN as U, iN as W, kD as le, lA as ue, nN as G, nk as K, pA as de, pH as fe, tN as pe, vM as me } from "./1cba634f-S_DkXK-NGwAinbux.js";
import { Ht as he, Jt as ge, Kt as q, Qt as _e, S as ve, Zt as ye, _ as be, bt as xe, dn as J, en as Se, ft as Ce, hn as Y, on as X, pt as we, qt as Te, rn as Ee, tn as De, un as Z, vn as Oe, xt as ke } from "./1cba634f-6g0t6BijUhqW9GFR.js";
import { DG as Ae, EG as je, JH as Me, YH as Q } from "./1cba634f-kcmFw00ZefCfC4p4.js";
import { Op as Ne, Yv as Pe, wp as Fe } from "./1cba634f-X8NHJxf6ogQw4XqZ.js";
import { Vr as Ie, ei as Le, ni as Re, ri as ze, ti as Be, zr as Ve } from "./1cba634f-AG_bR2SADgnqoEu5.js";
import { H as He, I as Ue, N as We, P as Ge, V as Ke, at as qe, ct as Je, it as Ye, lt as Xe, ot as Ze, st as Qe, vt as $e, z as et } from "./1cba634f-sGZe7QYcb_qv1Lsw.js";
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
e(`workspace-fetch-AYyZejwq`, e => {
  async function r(e, t) {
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
    return (a = t(() => {
      i = 30000;
    }))();
  }
  n(e, {
    n: () => r,
    t: () => a
  });
});
e(`api-team-error-8THGjQA0`, e => {
  var r;
  function i() {
    return (i = t(() => {
      N();
      r = class e extends G {
        constructor(...e) {
          super(...e);
          this.body = null;
        }
        static fromResponse(t) {
          return new e(`Unknown client error has occurred`, t);
        }
        static async assert(t) {
          if (G.isClientError(t)) {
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
  n(e, {
    n: () => i,
    t: () => r
  });
});
e(`deep-equal-d141q9TM`, e => {
  function r(e, t) {
    if (Object.is(e, t)) {
      return true;
    }
    if (typeof e != typeof t || e === null || t === null || typeof e != `object`) {
      return false;
    }
    if (Array.isArray(e)) {
      if (!Array.isArray(t) || e.length !== t.length) {
        return false;
      } else {
        return e.every((e, n) => r(e, t[n]));
      }
    }
    if (Array.isArray(t)) {
      return false;
    }
    if (e instanceof Date || t instanceof Date) {
      return e instanceof Date && t instanceof Date && e.getTime() === t.getTime();
    }
    let n = Object.keys(e);
    let i = Object.keys(t);
    return n.length === i.length && n.every(n => Object.prototype.hasOwnProperty.call(t, n) && r(e[n], t[n]));
  }
  function i() {
    return (i = t(() => {}))();
  }
  n(e, {
    n: () => i,
    t: () => r
  });
});
e(`clerk-unsafe-metadata-5QpP7P9I`, e => {
  var i = r(`deep-equal-d141q9TM`);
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
  async function s(e, t) {
    var n;
    let r = ((n = l.get(e.id)) == null ? Promise.resolve() : n).catch(() => undefined).then(async () => {
      var n;
      let r = o(e.unsafeMetadata);
      if ((0, i.t)(t(r), r)) {
        return;
      }
      await ((n = e.reload) == null ? undefined : n.call(e).catch(() => undefined));
      let a = o(e.unsafeMetadata);
      let s = t(a);
      if (!(0, i.t)(s, a)) {
        await e.update({
          unsafeMetadata: s
        });
      }
    }).finally(() => {
      if (l.get(e.id) === r) {
        l.delete(e.id);
      }
    });
    l.set(e.id, r);
    await r;
  }
  async function c(e, t) {
    await s(e, e => ({
      ...e,
      ...t
    }));
  }
  var l;
  function u() {
    return (u = t(() => {
      l = new Map();
    }))();
  }
  n(e, {
    n: () => c,
    r: () => s,
    t: () => u
  });
});
e(`api-cashback-model-vMpayKKC`, e => {
  function r(e) {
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
        let t = s.safeParse(e);
        if (t.success) {
          return [r(t.data)];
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
    return (u = t(() => {
      Ee();
      Te();
      s = J({
        program: Y(),
        name: Y(),
        percent: Z().nullable(),
        balance: Z().nonnegative(),
        expires_at: q({
          offset: true
        }),
        job_set_types: ye(Y()),
        resolutions: ye(Y()).nullable(),
        models: ye(Y()).nullable(),
        excluded_params: ye(Y()),
        earn_resolutions: ye(Y()).nullish(),
        earn_ends_at: q({
          offset: true
        }).nullish().catch(null),
        max_percent: Z().positive().nullish(),
        on_cancel: J({
          balance: Z().nonnegative()
        }).nullish().catch(null)
      });
      c = J({
        workspace_id: Y(),
        is_enabled: _e(),
        cashback: Oe()
      });
      l = J({
        spend_enabled: _e()
      });
    }))();
  }
  n(e, {
    i: () => i,
    n: () => a,
    r: () => o,
    t: () => u
  });
});
e(`format-credits--5SScvlu`, e => {
  function r(e, t = {}) {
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
        return V(d, a == null ? Pe() : a, o === undefined ? undefined : {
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
    return (d = t(() => {
      me();
      A();
      a = 1000;
      o = 1000000;
      s = 100;
      c = 3;
      l = 1;
      u = 12;
    }))();
  }
  n(e, {
    n: () => d,
    t: () => r
  });
});
e(`workspace-mapper-YBrs53te`, e => {
  var i = r(`api-cashback-model-vMpayKKC`);
  var a = r(`format-credits--5SScvlu`);
  var o;
  var s;
  function c() {
    return (c = t(() => {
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
    return (b = t(() => {
      Ee();
      Te();
      m = ge([`overdue`, `top_ups_paused`, `generation_pause_warning`, `generation_paused`]);
      h = J({
        invoice_id: Y().min(1),
        stage: m,
        top_ups_pause_at: q({
          offset: true
        }),
        generation_pause_at: q({
          offset: true
        }),
        notice_seen: _e()
      });
      g = h.extend({
        action: X(`pay`),
        number: Y().nullish(),
        amount_remaining: Z().int().nonnegative(),
        currency: Y().length(3),
        hosted_invoice_url: Y().startsWith(`https://`).nullish().catch(null)
      });
      _ = h.extend({
        action: X(`contact_owner`),
        owner_email: De()
      });
      v = Se(`action`, [g, _]).transform(e => {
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
    return (T = t(() => {
      a.n();
      Ee();
      w = J({
        group_id: Y().min(1),
        group_name: Y().min(1),
        credit_limit_scope: ge([`per_member`, `shared`]).nullish(),
        credit_limit_amount: Z().int().safe().nonnegative().nullable(),
        credit_limit_extra: Z().int().safe().nonnegative().nullish(),
        remaining_credits: Z().int().safe().nullish(),
        credit_limit_period: ge([`every_day`, `every_week`, `every_month`]).nullish(),
        next_credit_allocation_at: Y().datetime({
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
        let t = O.safeParse(e);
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
  function ee(e, t) {
    if (e == null) {
      return undefined;
    } else {
      return e.find(e => e.scope === t);
    }
  }
  var D;
  var O;
  function k() {
    return (k = t(() => {
      Ee();
      Te();
      D = [`mcp`, `supercomputer`, `playable_ads`, `micro_drama_ads`, `short_drama`];
      O = J({
        scope: ge(D),
        balance: Z().nonnegative(),
        expires_at: q({
          offset: true
        })
      });
    }))();
  }
  function A(e) {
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
  function j(e) {
    var t;
    if ((t = F.find(t => t === e)) == null) {
      return null;
    } else {
      return t;
    }
  }
  function M(e) {
    var t;
    var n;
    var r;
    var a;
    return {
      groupCreditAllocation: (t = w.safeParse(e.group_credit_allocation).data) == null ? null : t,
      id: e.workspace_id,
      subscriptionBalance: e.subscription_balance,
      subscriptionTotal: e.total_credits,
      creditsBalance: e.credits_balance,
      onDemandCredits: Math.max(0, (n = e.on_demand_credits) == null ? 0 : n),
      bonusCredits: Math.max(0, (r = e.bonus_credits) == null ? 0 : r),
      bonusCreditsExpireAt: (a = e.bonus_credits_expire_at) == null ? null : a,
      scopedCredits: E(e.scoped_credits),
      cashback: (0, i.i)(e.cashback),
      walletCreatedAt: e.wallet_created_at,
      nextPaymentDate: e.next_credit_allocation_date,
      allocationCycle: j(e.allocation_cycle)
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
  function I() {
    return (I = t(() => {
      i.t();
      c();
      b();
      T();
      k();
      Ae();
      P = {
        [o.Private]: je.Private,
        [o.Shared]: je.Shared
      };
      F = [`monthly`, `quarterly`, `semi_annual`, `annual`];
    }))();
  }
  n(e, {
    _: () => c,
    a: () => ee,
    c: () => S,
    d: () => d,
    f: () => b,
    g: () => s,
    h: () => u,
    i: () => M,
    l: () => x,
    m: () => f,
    n: () => A,
    o: () => k,
    p: () => p,
    r: () => N,
    s: () => C,
    t: () => I,
    u: () => T
  });
});
e(`api-workspace-2Pl_1qS4`, e => {
  var i = r(`workspace-fetch-AYyZejwq`);
  var a = r(`api-team-error-8THGjQA0`);
  var o = r(`clerk-unsafe-metadata-5QpP7P9I`);
  var s = r(`workspace-mapper-YBrs53te`);
  function c(e) {
    return pe.is(e) && (e.status === 403 || e.status === 404);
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
    return (v = t(() => {
      o.t();
      N();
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
  async function x(e) {
    let t = await (0, i.n)(B(`/workspaces`), {
      headers: H(U(e))
    });
    await a.t.assert(t);
    await W.assert(t);
    let n = await t.json();
    if (!Array.isArray(n)) {
      throw new W(W.fromResponse(t).message, {
        status: t.status,
        url: t.url
      });
    }
    return n.map(e => (0, s.n)(e));
  }
  async function C(e) {
    try {
      return await x(e);
    } catch (e) {
      if (!c(e)) {
        throw e;
      }
      let t = await p();
      if (!t) {
        throw e;
      }
      try {
        let e = await x(t.token);
        m(t);
        return e;
      } catch (e) {
        await h(t);
        throw e;
      }
    }
  }
  async function w(e) {
    let t = await (0, i.n)(B(`/workspaces/wallet`), {
      headers: H(U(e))
    });
    await a.t.assert(t);
    let n = await t.json();
    return (0, s.i)(n);
  }
  async function T(e, t) {
    let n = await (0, i.n)(B(`/workspaces/context`), {
      method: `POST`,
      headers: H(U(e)),
      body: JSON.stringify(t.type === `id` ? {
        workspace_id: t.value
      } : {
        ticket: t.value
      }),
      credentials: undefined
    });
    await a.t.assert(n);
  }
  async function ee() {
    await (0, i.n)(B(`/workspaces/context`), {
      method: `DELETE`,
      credentials: undefined
    });
  }
  async function D(e, t, n) {
    let r = H(U(e));
    if (n) {
      E(r, n);
    }
    let o = await (0, i.n)(B(`/workspaces/details`), {
      headers: r,
      signal: t
    });
    await a.t.assert(o);
    let c = await o.json();
    return (0, s.r)(c);
  }
  function O(e) {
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
  async function k(e) {
    let t = await (0, i.n)(B(`/workspaces/capabilities`), {
      headers: H(U(e))
    });
    await a.t.assert(t);
    return O(await t.json());
  }
  async function A(e) {
    let t = await (0, i.n)(B(`/workspaces/admin-capabilities`), {
      headers: H(U(e))
    });
    await a.t.assert(t);
    let n = await t.json();
    let r = {};
    for (let [e, t] of Object.entries(n)) {
      r[e] = {
        title: t.title,
        isEnabled: t.is_enabled
      };
    }
    return r;
  }
  async function j(e, t) {
    let n = await (0, i.n)(B(`/workspaces/admin-capabilities`), {
      method: `PUT`,
      headers: H(U(e)),
      body: JSON.stringify(t)
    });
    await a.t.assert(n);
  }
  async function M(e) {
    let t = await (0, i.n)(B(`/workspaces/wallet/auto-top-up`), {
      headers: H(U(e))
    });
    await a.t.assert(t);
    return y(await t.json());
  }
  async function P(e, t) {
    let n = B(`/workspaces/wallet/auto-top-up/invoices`);
    if (t != null && t.size) {
      n.searchParams.set(`size`, t.size.toString());
    }
    if (t != null && t.cursor) {
      n.searchParams.set(`cursor`, t.cursor.toString());
    }
    let r = await (0, i.n)(n, {
      headers: H(U(e))
    });
    await a.t.assert(r);
    return r.json();
  }
  async function F(e, t) {
    let n = await (0, i.n)(B(`/workspaces/wallet/auto-top-up/dry-run`), {
      method: `POST`,
      headers: H(U(e)),
      body: JSON.stringify({
        top_up_amount: t
      })
    });
    await a.t.assert(n);
    let r = await n.json();
    return {
      amount: r.amount,
      taxAmount: r.tax_amount,
      taxRate: r.tax_rate,
      currency: r.currency
    };
  }
  async function I(e, t) {
    var n;
    var r;
    b();
    let o = await (0, i.n)(B(`/workspaces/wallet/auto-top-up`), {
      method: `POST`,
      headers: H(U(e)),
      body: JSON.stringify(t)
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
      chargeSucceeded: (n = c.charge_succeeded) == null || n,
      hostedInvoiceUrl: (r = c.hosted_invoice_url) == null ? null : r
    };
  }
  async function L(e) {
    let t = await (0, i.n)(B(`/workspaces/wallet/auto-top-up/disable`), {
      method: `POST`,
      headers: H(U(e))
    });
    await a.t.assert(t);
  }
  async function te(e) {
    var t;
    b();
    let n = await (0, i.n)(B(`/workspaces/wallet/auto-top-up/retry-payment`), {
      method: `POST`,
      headers: H(U(e))
    });
    await a.t.assert(n);
    let r = await n.json();
    return {
      chargeSucceeded: r.charge_succeeded,
      hostedInvoiceUrl: (t = r.hosted_invoice_url) == null ? null : t
    };
  }
  function ne() {
    return (ne = t(() => {
      S();
      i.t();
      a.n();
      N();
      v();
      s.t();
    }))();
  }
  n(e, {
    _: () => l,
    a: () => P,
    c: () => M,
    d: () => C,
    f: () => ne,
    g: () => u,
    h: () => j,
    i: () => I,
    l: () => D,
    m: () => T,
    n: () => L,
    o: () => k,
    p: () => te,
    r: () => F,
    s: () => A,
    t: () => ee,
    u: () => w,
    v: () => v,
    y: () => c
  });
});
e(`workspace-query-key-esVew3_m`, e => {
  function r(e) {
    return Q(e).concat([`details`]);
  }
  function i(e) {
    return Q(e).concat([`list`]);
  }
  function a(e) {
    return Q(e).concat([`wallet`]);
  }
  function o(e) {
    return Q(e).concat([`admin-capabilities`]);
  }
  function s(e) {
    return Q(e).concat([`access-capabilities`]);
  }
  function c(e, t) {
    return Q(e).concat([`project-creation-policy`, t]);
  }
  function l(e) {
    return Q(e).concat([`overdue-invoice`]);
  }
  function u(e, t, n) {
    return l(e).concat([t, n == null ? undefined : n]);
  }
  async function d(e) {
    await P().invalidateQueries({
      queryKey: Q(e)
    });
  }
  function f() {
    return (f = t(() => {
      k();
      Me();
    }))();
  }
  n(e, {
    a: () => r,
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
  var y = r(`plan-type-helpers-5_bo2P-B`);
  var b = r(`api-workspace-2Pl_1qS4`);
  var x = r(`workspace-query-key-esVew3_m`);
  function S(e) {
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
  function C(e) {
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
  async function E(e, t, n, r = false) {
    var i;
    var a;
    var o;
    let s = new URLSearchParams({
      plan_set_key: e,
      billing_period: t,
      with_localization: String(r)
    });
    let c = B(`/subscriptions/v2/compare?${s.toString()}`);
    let l = await fetch(c, {
      headers: n ? U(n) : re()
    });
    if (!l.ok) {
      throw Error(`Failed to fetch v2 plan comparison`);
    }
    let u = await l.json();
    return {
      plans: S((i = u.plans) == null ? [] : i),
      annualDiscount: C((a = u.plans) == null ? [] : a),
      categories: (o = u.categories) == null ? [] : o
    };
  }
  function A() {
    return (A = t(() => {
      N();
    }))();
  }
  function j(e, t) {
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
  function M(e) {
    return Q(e).concat(`wallet`, `auto-top-up`);
  }
  function I(e, t) {
    let n = M(e).concat(`invoices`);
    if (typeof t == `number`) {
      return n.concat(t);
    } else {
      return n;
    }
  }
  function L(e, t) {
    e.invalidateQueries({
      queryKey: M(t)
    });
    e.invalidateQueries({
      queryKey: (0, x.l)(t)
    });
  }
  function ne(e, t) {
    return f({
      queryKey: (0, x.u)(e),
      queryFn: () => z(t, e => (0, b.d)(e)),
      retryOnMount: true,
      refetchOnMount: `always`,
      refetchOnWindowFocus: e => K(e, X)
    });
  }
  function R(e, t, n, r, i) {
    return f({
      queryKey: n === undefined ? Q(e) : ie(e, n, r),
      queryFn: async ({
        signal: e
      }) => {
        if (i != null && i.fresh) {
          let n = await ue(() => t({
            skipCache: true
          }));
          if (!n) {
            throw Error(`No auth token`);
          }
          return (0, b.l)(n, e);
        }
        return z(t, t => (0, b.l)(t, e));
      },
      ...((i == null ? undefined : i.fresh) && {
        staleTime: 0,
        refetchOnMount: `always`
      }),
      retryOnMount: true,
      refetchOnWindowFocus: e => K(e, X)
    });
  }
  function ie(e, t, n) {
    let r = [...Q(e), `session-authority`, t];
    if (n === undefined) {
      return r;
    } else {
      return [...r, `authority-revision`, n];
    }
  }
  function ae(e, t) {
    return f({
      queryKey: (0, x.r)(e),
      queryFn: () => z(t, e => (0, b.o)(e))
    });
  }
  function oe(e, t, n = false) {
    return [...we, e, t, n];
  }
  function ce(e, t, n, r = false) {
    return f({
      queryKey: oe(t, n, r),
      queryFn: async () => E(t, n, await e(), r)
    });
  }
  function V(e, t) {
    return f({
      queryKey: (0, x.l)(e),
      queryFn: () => z(t, e => (0, b.u)(e)),
      refetchInterval: e => se(e, 60000),
      retryOnMount: true,
      refetchOnMount: true,
      refetchOnWindowFocus: e => K(e, X)
    });
  }
  async function H(e, t) {
    return P().fetchQuery({
      staleTime: 0,
      ...V(e, t)
    });
  }
  function W(e, t) {
    return f({
      queryKey: M(e),
      queryFn: () => z(t, e => (0, b.c)(e))
    });
  }
  function le() {
    var e;
    let t = ((e = a().user) == null ? undefined : e.id) || ``;
    let n = h();
    return c({
      ...ne(t, n.getToken),
      enabled: !!t
    });
  }
  function G(e) {
    var t;
    var n;
    var r;
    var i;
    let o = h();
    let s = (t = (n = (r = a().user) == null ? undefined : r.id) == null ? ee() : n) == null ? `` : t;
    let l = e == null ? undefined : e.authorityScope;
    let u = l === undefined ? s : (i = l.ownerId) == null ? `` : i;
    let d = l == null ? undefined : l.sessionId;
    let f = (0, Y.useRef)(undefined);
    let p = c({
      enabled: (e == null ? undefined : e.enabled) !== false && !!u && (l === undefined || !!d),
      ...R(u, j(o.getToken, {
        fresh: e == null ? undefined : e.fresh,
        getFallbackToken: D
      }), l === undefined ? undefined : d, l == null ? undefined : l.revision, {
        fresh: e == null ? undefined : e.fresh
      }),
      ...((e == null ? undefined : e.keepPrevious) && l === undefined && {
        placeholderData: () => f.current
      })
    });
    if (p.data) {
      f.current = p.data;
    }
    return p;
  }
  function fe(e = true) {
    var t;
    var n;
    let r = h();
    let i = (t = (n = a().user) == null ? undefined : n.id) == null ? `` : t;
    let o = (0, Y.useRef)(undefined);
    let s = c({
      enabled: !!i && e,
      placeholderData: () => o.current,
      ...ae(i, r.getToken)
    });
    if (s.data) {
      o.current = s.data;
    }
    return s;
  }
  function pe() {
    var e;
    let {
      isSignedIn: t
    } = h();
    let {
      data: n
    } = w();
    return t === true && (0, y.i)((e = n == null ? undefined : n.plan_type) == null ? `` : e);
  }
  function me() {
    let {
      data: e
    } = G();
    return e != null && !!e.isOwner || e != null && !!e.isAdmin;
  }
  function ge() {
    let {
      data: e
    } = G();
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
  function q(e = true) {
    var t;
    let n = ((t = a().user) == null ? undefined : t.id) || ``;
    let r = h();
    return c({
      enabled: !!n && e,
      placeholderData: o,
      ...V(n, r.getToken)
    });
  }
  function _e(e = true) {
    var t;
    var n;
    let r = (t = (n = a().user) == null ? undefined : n.id) == null ? `` : t;
    let i = h();
    return c({
      enabled: !!r && e,
      queryKey: (0, x.i)(r),
      queryFn: () => z(i.getToken, e => (0, b.s)(e))
    });
  }
  function ve() {
    var e;
    var t;
    let n = h();
    let r = (e = (t = a().user) == null ? undefined : t.id) == null ? `` : e;
    let o = m();
    let s = ze();
    let {
      _: c
    } = p();
    return i({
      mutationFn: async e => {
        let t = await n.getToken();
        return (0, b.h)(t, e);
      },
      onSuccess: (e, t) => {
        o.setQueryData((0, x.i)(r), e => {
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
        s.success(c({
          id: `HZbejb`
        }), {
          description: c({
            id: `mE22t3`
          })
        });
      },
      onError: () => Be(c({
        id: `EaEo2m`
      }))
    });
  }
  function ye(e = true) {
    var t;
    var n;
    let r = (t = (n = a().user) == null ? undefined : n.id) == null ? `` : t;
    let i = h();
    return c({
      enabled: !!r && e,
      ...W(r, i.getToken)
    });
  }
  function be(e) {
    var t;
    var n;
    var r;
    var i;
    let o = (t = (n = a().user) == null ? undefined : n.id) == null ? `` : t;
    let s = h();
    let c = (r = e == null ? undefined : e.pageSize) == null ? 10 : r;
    return u({
      queryKey: I(o, c),
      queryFn: async ({
        pageParam: e
      }) => {
        let t = await s.getToken();
        return (0, b.a)(t, {
          size: c,
          cursor: e == null ? undefined : e
        });
      },
      initialPageParam: null,
      getNextPageParam: e => e.cursor,
      enabled: ((i = e == null ? undefined : e.enabled) == null || i) && !!o
    });
  }
  function xe() {
    var e;
    var t;
    let n = (e = (t = a().user) == null ? undefined : t.id) == null ? `` : e;
    let r = h();
    let o = m();
    return i({
      mutationFn: async e => {
        let t = await r.getToken();
        return (0, b.i)(t, {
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
        L(o, n);
      }
    });
  }
  function J() {
    let e = h();
    return i({
      mutationFn: async t => {
        let n = await e.getToken();
        return (0, b.r)(n, t);
      }
    });
  }
  function Se() {
    var e;
    var t;
    let n = (e = (t = a().user) == null ? undefined : t.id) == null ? `` : e;
    let r = h();
    let o = m();
    return i({
      mutationFn: async () => {
        let e = await r.getToken();
        return (0, b.n)(e);
      },
      onSuccess: () => {
        L(o, n);
      }
    });
  }
  function Ce() {
    var e;
    var t;
    let n = (e = (t = a().user) == null ? undefined : t.id) == null ? `` : e;
    let r = h();
    let o = m();
    return i({
      mutationFn: async () => {
        let e = await r.getToken();
        return (0, b.p)(e);
      },
      onSuccess: () => {
        L(o, n);
      }
    });
  }
  var Y;
  var X;
  var we;
  function Te() {
    return (Te = t(() => {
      T();
      y.t();
      A();
      k();
      F();
      de();
      Re();
      te();
      O();
      g();
      d();
      l();
      v();
      s();
      _();
      Y = he();
      Le();
      Me();
      b.f();
      x.t();
      X = 10000;
      we = [`compare-v2`];
    }))();
  }
  n(e, {
    C: () => V,
    S: () => R,
    _: () => ye,
    a: () => Se,
    b: () => j,
    c: () => me,
    d: () => fe,
    f: () => _e,
    g: () => be,
    h: () => J,
    i: () => Te,
    l: () => Ce,
    m: () => ge,
    n: () => ce,
    o: () => xe,
    p: () => G,
    r: () => H,
    s: () => pe,
    t: () => we,
    u: () => ve,
    v: () => q,
    w: () => ne,
    x: () => ie,
    y: () => le
  });
});
e(`unlimited-marketplace-media-VaPu4vmL`, e => {
  function r(e) {
    var t;
    let n = ((t = e.split(`/`).pop()) == null ? `` : t).replace(/\.[a-z0-9]+$/i, ``);
    let r = n.endsWith(d) ? n.slice(0, -7) : n;
    if (u.has(r)) {
      return e.replace(/[^/]+$/, `${r}.mp4`);
    } else {
      return null;
    }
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
  function h() {
    return (h = t(() => {
      N();
      i = e => R(`/unlim-marketplace/${e}`).toString();
      a = e => R(`/promotions/${e}`).toString();
      o = [`seedance-2-5-480p`, `seedance-2-0-480p`, `happy-wan-480p`, `happy-wan-720p`, `happy-wan-prime-480p`, `happy-wan-prime-720p`, `happy-wan-prime-1080p`, `genjutsu-720p`, `genjutsu-1080p`, `all-unlimited-image-models`];
      s = e => i(`${e}-poster.webp`);
      c = e => i(`logos/${e}`);
      l = `4a8da9d0-873f-4192-ab2e-2cb5d50e96fb_hs_wm_2`;
      u = new Set([`main_video`, `kling_3_4k`, `unlimited_kling_3_0`, `seedance_2_0_720p`, `seedance_2_0_1080p`, `seedance_2_0_1080p-new`, `seedance-2-5`, l, `unlimited_seedance_fast_mini`, `unlimited_access_all_models`, `happy_wan`, ...o]);
      d = `-poster`;
      f = i(`seedance-2-5.webp`);
      p = a(`${l}-poster.webp`);
      m = i(`happy_wan-poster.webp`);
    }))();
  }
  n(e, {
    a: () => c,
    c: () => r,
    i: () => h,
    n: () => p,
    o: () => i,
    r: () => f,
    s: () => s,
    t: () => m
  });
});
e(`api-free-trial-C6wyBInu`, e => {
  function r(e) {
    return e === `blocked_by_stripe` || e === `card_failed` || e === `retry_hold`;
  }
  function i(e) {
    return e === `bank_processing`;
  }
  function a(e) {
    return i(e) || e === `bank_processed`;
  }
  function o(e) {
    return e === `mcp` || e === `mcp_all_unlim` || s(e);
  }
  function s(e) {
    return e === `mcp_ultra_unlim` || e === `mcp_limited`;
  }
  function c(e) {
    return e === `mcp_limited`;
  }
  function l(e) {
    return e === `mcp_all_unlim` || e === `mcp_ultra_unlim`;
  }
  function u(e) {
    return e === `freemium_trial`;
  }
  function d(e) {
    return e === `unlim` || e === `free_all_unlim`;
  }
  function f(e) {
    var t;
    if (!e || !r(e.status) || (t = e.retry_hold) == null || !t.required) {
      return null;
    } else {
      return e.retry_hold;
    }
  }
  function p(e) {
    return typeof e == `object` && !!e && !Array.isArray(e);
  }
  function m(e) {
    return typeof e == `string` && e.trim().length > 0;
  }
  function h(e) {
    return typeof e == `number` && Number.isFinite(e) && e >= 0;
  }
  function g(e) {
    return typeof e == `string` && /^[a-z]{3}$/i.test(e);
  }
  function _(e) {
    return p(e) && e.required === true && h(e.amount_cents) && Number.isInteger(e.amount_cents) && e.amount_cents > 0 && g(e.currency);
  }
  function v(e) {
    return p(e) && m(e.price_id) && m(e.plan_type) && e.billing_period === `monthly` && m(e.name) && h(e.credits) && h(e.price) && g(e.currency);
  }
  function y(e) {
    if (!p(e) || !h(e.days) || !h(e.hours)) {
      return null;
    } else if (e.days > 0 && e.hours > 0) {
      return {
        days: e.days,
        hours: e.hours
      };
    } else {
      return null;
    }
  }
  function b(e) {
    var t;
    if (!p(e) || !m(e.type) || !Array.isArray(e.where)) {
      return null;
    }
    let n = (t = e.benefits) == null ? e.unlims : t;
    return {
      type: e.type,
      credits: h(e.credits) ? e.credits : 0,
      where: e.where.filter(m),
      benefits: Array.isArray(n) ? n : []
    };
  }
  function x(e, t) {
    if (!p(e) || !m(e.client_secret)) {
      throw Error(`${t} response carried no client secret`);
    }
    if (!_(e.hold)) {
      throw Error(`${t} response carried no usable hold`);
    }
    return {
      client_secret: e.client_secret,
      trial_days: h(e.trial_days) && e.trial_days > 0 ? e.trial_days : undefined,
      hold: e.hold,
      renewal_plan: v(e.renewal_plan) ? e.renewal_plan : null,
      duration: y(e.duration),
      gives: b(e.gives)
    };
  }
  function S(e) {
    if (!e.client_secret || typeof e.client_secret != `string`) {
      throw Error(`Free trial custom start response carried no client secret`);
    }
    return {
      client_secret: e.client_secret,
      trial_days: typeof e.trial_days == `number` ? e.trial_days : undefined,
      hold: e.hold && typeof e.hold.amount_cents == `number` ? e.hold : undefined,
      expires_at: typeof e.expires_at == `string` ? e.expires_at : null
    };
  }
  function C() {
    return (C = t(() => {}))();
  }
  n(e, {
    a: () => a,
    c: () => u,
    d: () => s,
    f: () => d,
    h: () => S,
    i: () => _,
    l: () => o,
    m: () => x,
    n: () => C,
    o: () => i,
    p: () => l,
    r: () => v,
    s: () => r,
    t: () => f,
    u: () => c
  });
});
e(`free-trial-debug-state-QNJ_6alA`, e => {
  var i = r(`api-free-trial-C6wyBInu`);
  function a(e) {
    return !!e && A.includes(e);
  }
  function o(e) {
    return !!e && M.includes(e);
  }
  function s(e) {
    return !!e && k.includes(e);
  }
  function c(e) {
    return !!e && D.includes(e);
  }
  function l(e) {
    return !!e && O.includes(e);
  }
  function u(e) {
    N.state = e;
    try {
      if (e) {
        window.sessionStorage.setItem(Xe, e);
      } else {
        window.sessionStorage.removeItem(Xe);
      }
    } catch (e) {}
  }
  function d(e) {
    N.kind = e;
    try {
      window.sessionStorage.setItem(Qe, e);
    } catch (e) {}
  }
  function f(e) {
    N.renewalPlan = e;
    try {
      window.sessionStorage.setItem(Je, e);
    } catch (e) {}
  }
  function p(e) {
    N.campaigns = e;
    try {
      if (e) {
        window.sessionStorage.setItem(qe, JSON.stringify(e));
      } else {
        window.sessionStorage.removeItem(qe);
      }
    } catch (e) {}
  }
  function m(e) {
    N.bannerVariant = e;
    try {
      if (e) {
        window.sessionStorage.setItem(Ye, e);
      } else {
        window.sessionStorage.removeItem(Ye);
      }
    } catch (e) {}
  }
  function h() {
    let e = we(N);
    if (ce) {
      return null;
    } else {
      return e.bannerVariant;
    }
  }
  function g(e) {
    N.headerVariant = e;
    try {
      if (e) {
        window.sessionStorage.setItem(Ze, e);
      } else {
        window.sessionStorage.removeItem(Ze);
      }
    } catch (e) {}
  }
  function _() {
    u(null);
    N.kind = `freemium_trial`;
    N.renewalPlan = `plus`;
    try {
      window.sessionStorage.removeItem(Qe);
      window.sessionStorage.removeItem(Je);
    } catch (e) {}
    p(null);
    m(null);
    g(null);
  }
  function v() {
    let e = we(N);
    if (ce) {
      return null;
    } else {
      return e.state;
    }
  }
  function y() {
    return we(N).kind;
  }
  function b() {
    let e = v();
    if (e === null) {
      return null;
    } else {
      return e === `eligible_personal_promo`;
    }
  }
  function x() {
    let e = we(N);
    if (ce) {
      return null;
    } else if (e.campaigns) {
      return e.campaigns;
    } else if (e.state === null) {
      return null;
    } else if (e.kind === `free_all_unlim`) {
      return {
        freeTrial: true,
        planUnlims: true,
        trialInMcp: true,
        seedanceUnlim: false,
        seedanceFreeGens: false
      };
    } else {
      return {
        freeTrial: false,
        planUnlims: false,
        trialInMcp: false,
        seedanceUnlim: false,
        seedanceFreeGens: false
      };
    }
  }
  function S(e) {
    return new Date(Date.now() + e * 60 * 60 * 1000).toISOString();
  }
  function C(e) {
    if (e === `mcp_limited`) {
      return 150;
    } else if (P.has(e)) {
      return 100;
    } else {
      return 0;
    }
  }
  function w(e) {
    if (P.has(e) || (0, i.d)(e)) {
      return 72;
    } else {
      return 24;
    }
  }
  function T(e, t = `free_all_unlim`) {
    let n = E(e, t, w(t), C(t));
    if (n.status === null) {
      return n;
    } else if ((0, i.d)(t)) {
      return {
        ...n,
        renewal_plan: We
      };
    } else {
      return n;
    }
  }
  function E(e, t, n, r) {
    let i = {
      status: null,
      kind: null,
      trial_expired: false,
      trial_ends_at: null,
      trial_credits: null,
      retry_hold: null
    };
    switch (e) {
      case `eligible`:
      case `eligible_personal_promo`:
        return i;
      case `pending`:
        return {
          ...i,
          status: `pending`,
          kind: t,
          trial_credits: r
        };
      case `active`:
        return {
          ...i,
          status: `active`,
          kind: t,
          trial_ends_at: S(n),
          trial_credits: r
        };
      case `cancelled`:
        return {
          ...i,
          status: `cancelled_by_user`,
          kind: t,
          trial_ends_at: S(n / 2),
          trial_credits: r
        };
      case `blocked_by_stripe`:
        return {
          ...i,
          status: `blocked_by_stripe`,
          kind: t,
          trial_ends_at: S(n),
          trial_credits: r
        };
      case `card_failed`:
        return {
          ...i,
          status: `card_failed`,
          kind: t,
          trial_ends_at: S(n),
          trial_credits: r
        };
      case `retry_hold`:
        return {
          ...i,
          status: `retry_hold`,
          kind: t,
          trial_ends_at: null,
          trial_credits: r,
          retry_hold: {
            required: true,
            amount_cents: 300,
            currency: `usd`
          }
        };
      case `bank_processing`:
        return {
          ...i,
          status: `bank_processing`,
          kind: t,
          trial_credits: r
        };
      case `bank_processed`:
        return {
          ...i,
          status: `bank_processed`,
          kind: t,
          trial_credits: r
        };
      case `past_due`:
        return {
          ...i,
          status: `past_due`,
          kind: t,
          trial_ends_at: S(-1),
          trial_credits: r
        };
      case `failed`:
        return {
          ...i,
          status: `failed`,
          kind: t,
          trial_expired: true,
          trial_ends_at: S(-1),
          trial_credits: r
        };
      case `expired`:
        return {
          ...i,
          status: `expired`,
          kind: t,
          trial_expired: true,
          trial_ends_at: S(-2),
          trial_credits: r
        };
      case `converted`:
        return {
          ...i,
          status: `converted`,
          kind: t,
          trial_ends_at: S(-1),
          trial_credits: r
        };
    }
  }
  function ee(e, t = `free_all_unlim`) {
    let n = w(t);
    switch (e) {
      case `active`:
        return {
          kind: t,
          ends_at: S(n)
        };
      case `cancelled`:
        return {
          kind: t,
          ends_at: S(n / 2)
        };
      default:
        return null;
    }
  }
  var D;
  var O;
  var k;
  var A;
  var j;
  var M;
  var N;
  var P;
  function F() {
    return (F = t(() => {
      Ge();
      fe();
      xe();
      Ce();
      $e();
      D = [`freemium_trial`, `free_all_unlim`, `mcp_ultra_unlim`, `mcp_limited`];
      O = [`plus`, `pro`];
      k = [`eligible`, `eligible_personal_promo`, `pending`, `active`, `cancelled`, `blocked_by_stripe`, `card_failed`, `retry_hold`, `bank_processing`, `bank_processed`, `past_due`, `failed`, `expired`, `converted`];
      A = [`chase`, `chase-upgrade`, `trial-personal`, `trial-special`, `plans-personal`, `plans-special`, `legacy-cohort`, `legacy-marketplace`, `guest`];
      j = {
        chase: {
          discountPercent: 65,
          timerMsFromNow: 600000
        },
        "chase-upgrade": {
          discountPercent: 65,
          timerMsFromNow: 600000
        },
        "trial-personal": {
          discountPercent: 61,
          timerMsFromNow: 86400000
        },
        "trial-special": {
          discountPercent: 30,
          timerMsFromNow: 255600000
        },
        "plans-personal": {
          discountPercent: 61,
          timerMsFromNow: 86400000
        },
        "plans-special": {
          discountPercent: 31,
          timerMsFromNow: 255600000
        },
        "legacy-cohort": {
          discountPercent: 70,
          timerMsFromNow: 255600000
        },
        "legacy-marketplace": {
          discountPercent: 70,
          timerMsFromNow: null
        },
        guest: {
          discountPercent: 30,
          timerMsFromNow: 255600000
        }
      };
      M = [`chase`, `chase-upgrade`, `personal`, `window`, `guest`, `marketplace`, `mobile`];
      N = ke({
        state: null,
        kind: `freemium_trial`,
        renewalPlan: `plus`,
        campaigns: null,
        bannerVariant: null,
        headerVariant: null
      });
      if (!ce && typeof window < `u`) {
        try {
          let e = window.sessionStorage.getItem(Xe);
          if (s(e)) {
            N.state = e;
          }
          let t = window.sessionStorage.getItem(Qe);
          if (c(t)) {
            N.kind = t;
          }
          let n = window.sessionStorage.getItem(Je);
          if (l(n)) {
            N.renewalPlan = n;
          }
          let r = window.sessionStorage.getItem(qe);
          if (r) {
            let e = JSON.parse(r);
            if (typeof (e == null ? undefined : e.freeTrial) == `boolean` && typeof (e == null ? undefined : e.planUnlims) == `boolean`) {
              N.campaigns = {
                ...e,
                trialInMcp: e.trialInMcp === true,
                seedanceUnlim: e.seedanceUnlim === true,
                seedanceFreeGens: e.seedanceFreeGens === true
              };
            }
          }
          let i = window.sessionStorage.getItem(Ye);
          if (a(i)) {
            N.bannerVariant = i;
          }
          let u = window.sessionStorage.getItem(Ze);
          if (o(u)) {
            N.headerVariant = u;
          }
        } catch (e) {}
      }
      P = new Set([`freemium_trial`]);
    }))();
  }
  n(e, {
    S: () => v,
    _: () => u,
    a: () => O,
    b: () => y,
    c: () => ee,
    d: () => _,
    f: () => m,
    g: () => f,
    h: () => d,
    i: () => D,
    l: () => N,
    m: () => g,
    n: () => A,
    o: () => k,
    p: () => p,
    r: () => M,
    s: () => T,
    t: () => j,
    u: () => F,
    v: () => h,
    x: () => b,
    y: () => x
  });
});
e(`use-active-free-trial-5gC5bqPZ`, e => {
  var i = r(`api-free-trial-C6wyBInu`);
  var a = r(`free-trial-debug-state-QNJ_6alA`);
  function o() {
    var e;
    var t;
    var n;
    var r;
    let {
      data: o,
      trialNowMs: s
    } = w();
    let c = (0, a.S)();
    let l = (0, a.b)();
    if (c) {
      var u;
      var d;
      let e = (0, a.c)(c, l);
      let t = (u = e == null ? undefined : e.kind) == null ? null : u;
      let n = t === `freemium_trial`;
      return {
        kind: t,
        isActive: t !== null,
        isActiveFreemium: n,
        isActiveCreditTrial: n,
        isActiveUnlim: t === `unlim` || t === `free_all_unlim`,
        isActiveAllUnlim: t === `free_all_unlim`,
        isActiveMcp: (0, i.l)(t),
        endsAt: (d = e == null ? undefined : e.ends_at) == null ? null : d
      };
    }
    let f = !!o && C(o, s);
    let p = !!o && y(o, s);
    let m = !!o && x(o, s);
    let h = m;
    let g = f || p || h;
    let _ = g ? (e = o == null || (t = o.trial_status) == null ? undefined : t.kind) == null ? null : e : null;
    return {
      kind: _,
      isActive: g,
      isActiveFreemium: m,
      isActiveCreditTrial: h,
      isActiveUnlim: f,
      isActiveAllUnlim: _ === `free_all_unlim`,
      isActiveMcp: p,
      endsAt: (n = o == null || (r = o.trial_status) == null ? undefined : r.ends_at) == null ? null : n
    };
  }
  function s() {
    return o().isActive;
  }
  function c() {
    return (c = t(() => {
      T();
      a.u();
    }))();
  }
  n(e, {
    n: () => o,
    r: () => s,
    t: () => c
  });
});
e(`seat-bonus-xhdiKUEi`, e => {
  function r(e, t, n) {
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
      return r(e.credits_per_seat, e.starts_from_seat, e.expires_in_days);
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
      return r(e.credits_per_seat, e.from_seat, e.expires_in_days);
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
    return (c = t(() => {}))();
  }
  n(e, {
    a: () => o,
    i: () => a,
    n: () => c,
    o: () => i,
    r: () => r,
    t: () => s
  });
});
e(`checkout-platform-vqOfBZbW`, e => {
  function r() {
    if (typeof window < `u` && window.matchMedia(`(min-width: ${Fe.lg}px)`).matches) {
      return `desktop`;
    } else {
      return `mobile`;
    }
  }
  function i() {
    return (i = t(() => {
      Ne();
    }))();
  }
  n(e, {
    n: () => i,
    t: () => r
  });
});
e(`seat-bounds-V1op-dfg`, e => {
  function r(e) {
    if (e === `scale`) {
      return a;
    } else {
      return i;
    }
  }
  var i;
  var a;
  function o() {
    return (o = t(() => {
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
  n(e, {
    i: () => o,
    n: () => i,
    r: () => r,
    t: () => a
  });
});
e(`api-team-billing-SAfAMKOZ`, e => {
  var i = r(`seat-bonus-xhdiKUEi`);
  var a = r(`checkout-platform-vqOfBZbW`);
  var o = r(`seat-bounds-V1op-dfg`);
  var s = r(`workspace-fetch-AYyZejwq`);
  var c = r(`api-team-error-8THGjQA0`);
  var l;
  var u;
  var d;
  function f() {
    return (f = t(() => {
      o.i();
      l = o.n.min;
      u = o.t.min;
      d = o.t.max;
    }))();
  }
  async function p(e, t) {
    var n;
    let r = await fetch(B(`/workspaces/create-checkout-session`), {
      method: `POST`,
      headers: H(U(t)),
      body: JSON.stringify({
        ...e,
        platform: (n = e.platform) == null ? (0, a.t)() : n
      })
    });
    await G.assert(r);
    return await r.json();
  }
  function m() {
    return (m = t(() => {
      a.n();
      N();
      f();
    }))();
  }
  var h;
  function g() {
    return (g = t(() => {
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
      status: re[e.status],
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
  function x(e) {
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
      billingInterval: R[e.billing_cycle],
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
      cancellationRewardsValue: C(e.cancellation_rewards_value)
    };
  }
  function C(e) {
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
    if (w(r)) {
      return {
        priceInCents: t,
        currency: r
      };
    } else {
      return null;
    }
  }
  function w(e) {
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
  function T(e) {
    return {
      id: e.id,
      amount: e.amount,
      currency: e.currency,
      createdAt: e.created_at,
      description: e.description,
      scheduledBillingDate: e.scheduled_billing_date,
      seatsAdded: e.seats_added,
      status: e.status,
      type: e.type
    };
  }
  function E(e) {
    return {
      originalPrice: e.original_price,
      finalPrice: e.final_price,
      discountAmount: e.discount_amount,
      taxAmount: e.tax_amount,
      currency: e.currency
    };
  }
  async function ee(e, {
    cursor: t,
    size: n
  }) {
    let r = B(`/workspaces/payment-cards`);
    r.searchParams.set(`limit`, String(n));
    if (t) {
      r.searchParams.set(`cursor`, String(t));
    }
    let i = await (0, s.n)(r, {
      headers: H(U(e))
    });
    await c.t.assert(i);
    let a = await i.json();
    return ae(a, y);
  }
  function D(e) {
    return e instanceof c.t && e.getCode() === `team_subscription_not_found`;
  }
  async function O(e) {
    try {
      return await k(e);
    } catch (e) {
      if (D(e)) {
        return null;
      }
      throw e;
    }
  }
  async function k(e) {
    let t = await (0, s.n)(B(`/workspaces/subscription`), {
      headers: H(U(e))
    });
    await c.t.assert(t);
    return x(await t.json());
  }
  async function A(e) {
    let t = await (0, s.n)(B(`/workspaces/seat-bonus`), {
      headers: H(U(e))
    });
    await c.t.assert(t);
    let n = await t.json();
    return (0, i.o)(n.seat_bonus);
  }
  async function j(e, {
    cursor: t,
    size: n
  }) {
    let r = B(`/workspaces/invoices`);
    r.searchParams.set(`size`, String(n));
    if (t) {
      r.searchParams.set(`cursor`, String(t));
    }
    let i = await (0, s.n)(r, {
      headers: H(U(e))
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
  async function M(e, {
    cursor: t,
    size: n
  }) {
    let r = B(`/workspaces/pending-invoices`);
    r.searchParams.set(`limit`, String(n));
    if (t) {
      r.searchParams.set(`cursor`, String(t));
    }
    let i = await (0, s.n)(r, {
      headers: H(U(e))
    });
    await c.t.assert(i);
    let a = await i.json();
    return ae(a, v);
  }
  async function P(e, {
    cursor: t,
    size: n
  }) {
    let r = B(`/workspaces/pending-charges`);
    r.searchParams.set(`limit`, String(n));
    if (t) {
      r.searchParams.set(`cursor`, String(t));
    }
    let i = await (0, s.n)(r, {
      headers: H(U(e))
    });
    await c.t.assert(i);
    let a = await i.json();
    return ae(a, T);
  }
  async function F(e, t) {
    let n = await (0, s.n)(B(`/workspaces/payment-cards/delete`), {
      method: `DELETE`,
      headers: H(U(e)),
      body: JSON.stringify({
        payment_method_id: t
      })
    });
    await c.t.assert(n);
  }
  async function I(e, t) {
    let n = B(`/workspaces/subscription/portal-link`);
    n.searchParams.set(`return_url`, t);
    let r = await (0, s.n)(n, {
      headers: H(U(e))
    });
    await c.t.assert(r);
    return await r.json();
  }
  async function L(e, t) {
    b();
    let n = B(`/workspaces/subscription/try-charge-then-portal-link`);
    n.searchParams.set(`return_url`, t);
    let r = await (0, s.n)(n, {
      method: `POST`,
      headers: H(U(e))
    });
    await c.t.assert(r);
  }
  async function te(e) {
    let t = await (0, s.n)(B(`/workspaces/subscription/grace-charge-preview`), {
      headers: H(U(e))
    });
    await c.t.assert(t);
    return E(await t.json());
  }
  async function ne(e, t) {
    let n = B(`/workspaces/subscription/billing-info-link`);
    n.searchParams.set(`return_url`, t);
    let r = await (0, s.n)(n, {
      headers: H(U(e))
    });
    await c.t.assert(r);
    return await r.json();
  }
  var re;
  var R;
  function ie() {
    return (ie = t(() => {
      S();
      m();
      s.t();
      c.n();
      N();
      g();
      re = {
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
      R = {
        monthly: `month`,
        quarterly: `quarter`,
        annual: `year`
      };
    }))();
  }
  n(e, {
    S: () => f,
    _: () => p,
    a: () => O,
    b: () => u,
    c: () => P,
    d: () => A,
    f: () => ie,
    g: () => g,
    h: () => h,
    i: () => j,
    l: () => M,
    m: () => L,
    n: () => ne,
    o: () => ee,
    p: () => D,
    r: () => te,
    s: () => I,
    t: () => F,
    u: () => k,
    v: () => m,
    x: () => l,
    y: () => d
  });
});
e(`api-team-payment-error-code-5n_d-Wo_`, e => {
  var r;
  function i() {
    return (i = t(() => {
      r = function (e) {
        e.TEAM_SUBSCRIPTION_MAX_SEATS_REACHED = `team_subscription_max_seats_reached`;
        e.WALLET_CARD_DECLINED = `wallet_card_declined`;
        e.WALLET_INSUFFICIENT_FUNDS = `wallet_insufficient_funds`;
        e.WALLET_DEFAULT_CARD_DELETION_FAILED = `invalid_stripe_payment_method`;
        e.AUTO_TOP_UP_OUTSTANDING_TRANSACTION = `auto_top_up_outstanding_transaction`;
        e.CANNOT_DELETE_LAST_PAYMENT_METHOD = `cannot_delete_last_payment_method`;
        e.GRACE_NOT_IN_GRACE_PERIOD = `grace_not_in_grace_period`;
        e.STRIPE_CUSTOMER_NOT_FOUND = `stripe_customer_not_found`;
        e.GRACE_COUPON_ALREADY_APPLIED = `grace_coupon_already_applied`;
        e.GRACE_NO_ACTIVE_SUBSCRIPTION = `grace_no_active_subscription`;
        e.FREE_TRIAL_CHANGE_NOT_ALLOWED = `free_trial_change_not_allowed`;
        e.FREE_TRIAL_NOT_FOUND = `free_trial_not_found`;
        e.FREE_TRIAL_DOWNGRADE_NOT_ALLOWED = `free_trial_downgrade_not_allowed`;
        e.TEAM_SUBSCRIPTION_INACTIVE = `team_subscription_inactive`;
        e.SAME_SUBSCRIPTION_PLAN = `same_subscription_plan`;
        e.WORKSPACE_TOP_UP_CREDIT_LIMIT = `workspace_top_up_credit_limit`;
        e.WORKSPACE_TOP_UPS_PAUSED = `workspace_top_ups_paused`;
        e.SECRET_PLAN_NOT_OFFERED = `secret_plan_not_offered`;
        e.SECRET_PLAN_TEAM_NOT_ALLOWED = `secret_plan_team_not_allowed`;
        return e;
      }({});
    }))();
  }
  n(e, {
    n: () => i,
    t: () => r
  });
});
e(`get-team-payment-error-message-KSZlUrlV`, e => {
  var i = r(`api-team-error-8THGjQA0`);
  var a = r(`api-team-payment-error-code-5n_d-Wo_`);
  function o(e) {
    let t = `We couldn't process your payment. Please check your billing details or try another payment method.`;
    if (e instanceof i.t) {
      var n;
      let r = e.getCode();
      if (!r) {
        return t;
      }
      let i = (n = e.response) == null ? undefined : n.detail;
      if (r === a.t.WORKSPACE_TOP_UP_CREDIT_LIMIT && i && typeof i == `object` && `state` in i && i.state === `no_top_ups`) {
        return `Top-ups are not available for this workspace. Contact your account manager.`;
      } else {
        return (r in c ? c[r] : ``) || t;
      }
    }
    return t;
  }
  function s(e, t) {
    let n = l[e];
    if (n) {
      return t._(n);
    } else {
      return e;
    }
  }
  var c;
  var l;
  function u() {
    return (u = t(() => {
      i.n();
      a.n();
      c = {
        [a.t.TEAM_SUBSCRIPTION_MAX_SEATS_REACHED]: `Your workspace has reached its plan's seat limit. Contact your workspace owner to change the plan or manage seats.`,
        [a.t.WALLET_CARD_DECLINED]: `Your card was declined. Check your details or try a different card.`,
        [a.t.WALLET_INSUFFICIENT_FUNDS]: `Not enough funds on your card. Please check your balance and try again.`,
        [a.t.WALLET_DEFAULT_CARD_DELETION_FAILED]: `You can't remove the default card while your subscription is active.`,
        [a.t.AUTO_TOP_UP_OUTSTANDING_TRANSACTION]: `You can't delete this payment method until your outstanding on-demand balance is paid.`,
        [a.t.CANNOT_DELETE_LAST_PAYMENT_METHOD]: ``,
        [a.t.GRACE_NOT_IN_GRACE_PERIOD]: `Your account isn't eligible for this offer. Please contact support if you think this is a mistake.`,
        [a.t.STRIPE_CUSTOMER_NOT_FOUND]: `We couldn't find your billing account. Please contact support for assistance.`,
        [a.t.GRACE_COUPON_ALREADY_APPLIED]: `This discount has already been applied to your account. No further action is needed.`,
        [a.t.GRACE_NO_ACTIVE_SUBSCRIPTION]: `No active subscription was found on your account. Please contact support if you believe this is an error.`,
        [a.t.FREE_TRIAL_CHANGE_NOT_ALLOWED]: `Something went wrong. Please contact support for assistance or try again later.`,
        [a.t.FREE_TRIAL_NOT_FOUND]: `Your free trial is no longer active. Please refresh the page and try again.`,
        [a.t.FREE_TRIAL_DOWNGRADE_NOT_ALLOWED]: `You can't downgrade your plan while your free trial is active.`,
        [a.t.TEAM_SUBSCRIPTION_INACTIVE]: `Your team subscription isn't active. Reactivate it to add seats or invite members.`,
        [a.t.SAME_SUBSCRIPTION_PLAN]: `You're already on this plan.`,
        [a.t.WORKSPACE_TOP_UP_CREDIT_LIMIT]: `This top-up is over the workspace's top-up limit.`,
        [a.t.WORKSPACE_TOP_UPS_PAUSED]: `Top-ups are paused until the workspace's overdue invoice is paid.`,
        [a.t.SECRET_PLAN_NOT_OFFERED]: `This offer has ended.`,
        [a.t.SECRET_PLAN_TEAM_NOT_ALLOWED]: `The Secret plan can move to Scale only.`
      };
      l = {
        "Your workspace has reached its plan's seat limit. Contact your workspace owner to change the plan or manage seats.": {
          id: `uX8RE6`
        },
        "Your card was declined. Check your details or try a different card.": {
          id: `2Sirn0`
        },
        "Not enough funds on your card. Please check your balance and try again.": {
          id: `yA6Yxp`
        },
        "You can't remove the default card while your subscription is active.": {
          id: `nYxMgl`
        },
        "You can't delete this payment method until your outstanding on-demand balance is paid.": {
          id: `I2tgci`
        },
        "Your account isn't eligible for this offer. Please contact support if you think this is a mistake.": {
          id: `eHfiwd`
        },
        "We couldn't find your billing account. Please contact support for assistance.": {
          id: `J6VSXx`
        },
        "This discount has already been applied to your account. No further action is needed.": {
          id: `9qW8HV`
        },
        "No active subscription was found on your account. Please contact support if you believe this is an error.": {
          id: `A4x7fY`
        },
        "Something went wrong. Please contact support for assistance or try again later.": {
          id: `qi-W6_`
        },
        "Your free trial is no longer active. Please refresh the page and try again.": {
          id: `B8xE3a`
        },
        "You can't downgrade your plan while your free trial is active.": {
          id: `N95Mmr`
        },
        "Your team subscription isn't active. Reactivate it to add seats or invite members.": {
          id: `Kznn0j`
        },
        "You're already on this plan.": {
          id: `z8xzwG`
        },
        "Top-ups are paused until the workspace's overdue invoice is paid.": {
          id: `xXwJh1`
        },
        "This top-up is over the workspace's top-up limit.": {
          id: `CpFlgi`
        },
        "Top-ups are not available for this workspace. Contact your account manager.": {
          id: `1vFKQ8`
        },
        "This offer has ended.": {
          id: `55hGKi`
        },
        "The Secret plan can move to Scale only.": {
          id: `fXTP7x`
        },
        "We couldn't process your payment. Please check your billing details or try another payment method.": {
          id: `B34Jrw`
        },
        "We couldn't process your payment. Please check your details and try again.": {
          id: `6MA4EA`
        }
      };
    }))();
  }
  n(e, {
    i: () => c,
    n: () => u,
    r: () => s,
    t: () => o
  });
});
e(`team-billing-query-GwbUxGS5`, e => {
  var o = r(`api-team-billing-SAfAMKOZ`);
  var d = r(`workspace-fetch-AYyZejwq`);
  var y = r(`api-team-error-8THGjQA0`);
  var b = r(`api-team-payment-error-code-5n_d-Wo_`);
  var x = r(`get-team-payment-error-message-KSZlUrlV`);
  function S(e) {
    let t = new Date(e.created_at * 1000).toLocaleDateString(oe(), {
      month: `short`,
      day: `numeric`,
      year: `numeric`
    });
    return {
      id: e.id,
      amount: e.amount,
      currency: e.currency,
      status: e.status,
      date: t,
      invoice: e.number,
      downloadUrl: e.pdf_url,
      invoiceUrl: e.hosted_url
    };
  }
  async function C(e) {
    let {
      size: t,
      cursor: n
    } = e;
    let r = {
      size: t
    };
    if (n != null) {
      r.cursor = n;
    }
    let {
      data: i
    } = await I.get(`/subscriptions/invoices`, {
      params: r
    });
    return {
      items: i.items.map(S),
      cursor: i.cursor,
      has_more: !!i.cursor
    };
  }
  function w() {
    return (w = t(() => {
      le();
      me();
    }))();
  }
  function T(e = 10, t = true) {
    return u({
      queryKey: [`invoices`, e],
      queryFn: ({
        pageParam: t = null
      }) => C({
        size: e,
        cursor: t == null ? undefined : t
      }),
      getNextPageParam: e => {
        var t;
        if (e.has_more) {
          if ((t = e.cursor) == null) {
            return undefined;
          } else {
            return t;
          }
        } else {
          return undefined;
        }
      },
      initialPageParam: null,
      staleTime: 300000,
      select: e => e.pages.flatMap(e => e.items),
      enabled: t
    });
  }
  function E() {
    return (E = t(() => {
      w();
      l();
    }))();
  }
  function ee(e) {
    if (typeof e != `string` || e.trim() !== e || M(e) || e.includes(`\\`)) {
      return null;
    }
    let t;
    try {
      t = new URL(e);
    } catch (e) {
      return null;
    }
    if (t.protocol !== `https:` || t.username || t.password || t.port || !D.has(t.hostname)) {
      return null;
    } else {
      return t.href;
    }
  }
  var D;
  function k() {
    return (k = t(() => {
      ne();
      D = new Set([`billing.stripe.com`]);
    }))();
  }
  async function A(e) {
    let t = await (0, d.n)(B(`/workspaces/payment-cards`), {
      method: `POST`,
      headers: H(U(e))
    });
    await y.t.assert(t);
    return await t.json();
  }
  async function j(e, t) {
    let n = await (0, d.n)(B(`/workspaces/payment-cards/default`), {
      method: `PATCH`,
      headers: H(U(e)),
      body: JSON.stringify(t)
    });
    await y.t.assert(n);
    return P(await n.json());
  }
  function P(e) {
    if (e.portal_url == null) {
      return {
        status: `updated`,
        paymentMethod: e.payment_method
      };
    }
    let t = ee(e.portal_url);
    if (!t) {
      throw Error(`Rejected untrusted billing portal URL`);
    }
    return {
      status: `portal_required`,
      portalUrl: t
    };
  }
  async function F(e, t) {
    let n = await (0, d.n)(B(`/workspaces/verify-payment-method`), {
      method: `POST`,
      headers: H(U(e)),
      body: JSON.stringify(t),
      credentials: undefined
    });
    await y.t.assert(n);
    return await n.json();
  }
  async function L(e) {
    let t = await (0, d.n)(B(`/workspaces/payment-cards/backup`), {
      headers: U(e)
    });
    await y.t.assert(t);
    return t.json();
  }
  async function re(e, t) {
    let n = await (0, d.n)(B(`/workspaces/payment-cards/backup`), {
      method: `PATCH`,
      headers: H(U(e)),
      body: JSON.stringify({
        enabled: t
      })
    });
    await y.t.assert(n);
    return n.json();
  }
  function R() {
    return (R = t(() => {
      k();
      d.t();
      y.n();
      N();
    }))();
  }
  function ie() {
    let e = h();
    return i({
      mutationFn: async () => {
        let t = await e.getToken();
        if (!t) {
          throw Error(`No token`);
        }
        return A(t);
      }
    });
  }
  function ae() {
    let e = h();
    return i({
      mutationFn: async t => {
        let n = await e.getToken();
        if (!n) {
          throw Error(`No token`);
        }
        return j(n, t);
      }
    });
  }
  function z(e) {
    return Q(e).concat([`backup-payment`]);
  }
  function se(e) {
    var t;
    let n = h();
    let r = ((t = a()) == null || (t = t.user) == null ? undefined : t.id) || ``;
    return c({
      queryKey: z(r),
      queryFn: async () => {
        let e = await n.getToken();
        if (!e) {
          throw Error(`No token`);
        }
        return L(e);
      },
      enabled: e && !!r
    });
  }
  function ce() {
    var e;
    let t = h();
    let n = ((e = a()) == null || (e = e.user) == null ? undefined : e.id) || ``;
    let r = m();
    let o = z(n);
    return i({
      mutationFn: async e => {
        let n = await t.getToken();
        if (!n) {
          throw Error(`No token`);
        }
        return re(n, e);
      },
      onMutate: async e => {
        await r.cancelQueries({
          queryKey: o
        });
        let t = r.getQueryData(o);
        if (t) {
          r.setQueryData(o, {
            ...t,
            enabled: e
          });
        }
        return {
          previous: t
        };
      },
      onError: (e, t, n) => {
        if (n != null && n.previous) {
          r.setQueryData(o, n.previous);
        }
      },
      onSuccess: e => {
        r.setQueryData(o, e);
      }
    });
  }
  function V() {
    return (V = t(() => {
      te();
      O();
      v();
      s();
      _();
      Me();
      R();
    }))();
  }
  function W(e) {
    return Q(e).concat([`team-billing`]);
  }
  function ue(e, t, n) {
    return Q(e).concat([`team-billing`, `invoices`, t, n]);
  }
  function G(e) {
    return W(e).concat([`payment-cards`]);
  }
  function K(e) {
    return W(e).concat([`subscription`]);
  }
  function de(e) {
    return W(e).concat([`pending-invoices`]);
  }
  function fe(e) {
    return W(e).concat([`pending-charges`]);
  }
  function pe(e) {
    return W(e).concat([`seat-bonus`]);
  }
  function he(e) {
    return [K(e), pe(e)];
  }
  function ge(e, t) {
    return Promise.allSettled(he(t).map(t => e.invalidateQueries({
      queryKey: t,
      refetchType: `all`
    })));
  }
  function q(e, t) {
    return f({
      queryKey: K(e),
      queryFn: async () => {
        let e = await t();
        return (0, o.a)(e);
      }
    });
  }
  function _e(e = 25, t = null, n = true) {
    var r;
    let i = ((r = a().user) == null ? undefined : r.id) || ``;
    let s = h();
    let l = c({
      queryKey: ue(i, e, t),
      queryFn: async () => {
        let n = await s.getToken();
        if (!n) {
          throw Error(`No auth token`);
        }
        return (0, o.i)(n, {
          size: e,
          cursor: t == null ? undefined : t
        });
      },
      enabled: n
    });
    let u = T(e, !n);
    if (n) {
      return l;
    } else {
      return u;
    }
  }
  function ye(e = 25, t) {
    var n;
    let r = ((n = a().user) == null ? undefined : n.id) || ``;
    let i = h();
    return u({
      ...t,
      queryKey: G(r),
      queryFn: async ({
        pageParam: t
      }) => {
        let n = await i.getToken();
        if (!n) {
          throw Error(`No auth token`);
        }
        return (0, o.o)(n, {
          size: e,
          cursor: t == null ? undefined : t
        });
      },
      initialPageParam: null,
      getNextPageParam: e => e.hasMore ? e.cursor : null
    });
  }
  function xe(e = true, t) {
    var n;
    let r = ((n = a().user) == null ? undefined : n.id) || ``;
    let i = h();
    return c({
      queryKey: K(r),
      queryFn: async () => {
        let e = await i.getToken();
        return (0, o.a)(e);
      },
      enabled: e,
      ...t
    });
  }
  function J(e) {
    var t;
    let n = ((t = a().user) == null ? undefined : t.id) || ``;
    let r = h();
    return c({
      queryKey: pe(n),
      queryFn: async () => {
        let e = await r.getToken();
        if (!e) {
          throw Error(`No auth token`);
        }
        return (0, o.d)(e);
      },
      enabled: e
    });
  }
  function Se(e = 25, t) {
    var n;
    let r = ((n = a().user) == null ? undefined : n.id) || ``;
    let i = h();
    return u({
      ...t,
      queryKey: de(r),
      queryFn: async ({
        pageParam: t
      }) => {
        let n = await i.getToken();
        if (!n) {
          throw Error(`No auth token`);
        }
        return (0, o.l)(n, {
          size: e,
          cursor: t == null ? undefined : t
        });
      },
      initialPageParam: null,
      getNextPageParam: e => e.hasMore ? e.cursor : null
    });
  }
  function Ce(e = 25, t) {
    var n;
    let r = ((n = a().user) == null ? undefined : n.id) || ``;
    let i = h();
    return u({
      ...t,
      queryKey: fe(r),
      queryFn: async ({
        pageParam: t
      }) => {
        let n = await i.getToken();
        if (!n) {
          throw Error(`No auth token`);
        }
        return (0, o.c)(n, {
          size: e,
          cursor: t == null ? undefined : t
        });
      },
      initialPageParam: null,
      getNextPageParam: e => e.hasMore ? e.cursor : null
    });
  }
  function Y() {
    let {
      _: e,
      i18n: t
    } = p();
    let {
      user: n
    } = a();
    let r = h().getToken;
    let s = m();
    return i({
      mutationFn: async ({
        id: e
      }) => {
        let t = await r();
        if (!t) {
          throw Error(`No auth token`);
        }
        await (0, o.t)(t, e);
      },
      onError: e => {
        if (!(e instanceof y.t) || e.getCode() !== b.t.CANNOT_DELETE_LAST_PAYMENT_METHOD) {
          ve.error((0, x.r)((0, x.t)(e), t));
        }
      },
      onSuccess: () => {
        if (n != null && n.id) {
          s.invalidateQueries({
            queryKey: G(n.id)
          });
          s.invalidateQueries({
            queryKey: z(n.id)
          });
        }
        ve.success(e({
          id: `nsrdc1`
        }));
      }
    });
  }
  function X() {
    return (X = t(() => {
      E();
      V();
      y.n();
      b.n();
      x.n();
      Me();
      O();
      g();
      l();
      v();
      s();
      _();
      be();
      o.f();
    }))();
  }
  n(e, {
    C: () => F,
    S: () => j,
    _: () => ie,
    a: () => de,
    b: () => A,
    c: () => Y,
    d: () => Ce,
    f: () => Se,
    g: () => se,
    h: () => V,
    i: () => fe,
    l: () => _e,
    m: () => J,
    n: () => ge,
    o: () => K,
    p: () => xe,
    r: () => G,
    s: () => q,
    t: () => X,
    u: () => ye,
    v: () => ce,
    x: () => R,
    y: () => ae
  });
});
var tt = r(`workspace-query-4QidcOFu`);
var $ = r(`unlimited-marketplace-media-VaPu4vmL`);
var nt = r(`use-active-free-trial-5gC5bqPZ`);
var rt = r(`team-billing-query-GwbUxGS5`);
function it(e, t) {
  return e == null || !e.length || t == null || e.includes(t);
}
function at(e, t) {
  var n;
  var r;
  if (t == null) {
    return true;
  }
  let i = (n = e.resolutions) == null ? [] : n;
  let a = (r = e.qualities) == null ? [] : r;
  return i.length === 0 && a.length === 0 || i.includes(t) || a.includes(t);
}
function ot(e, t) {
  var n;
  let r = (n = e.caps) == null ? {} : n;
  return at(r, t.resolution) && it(r.qualities, t.quality) && it(r.output_formats, t.outputFormat) && it(r.modes, t.mode) && it(r.models, t.model) && it(r.dynamic_ranges, t.dynamicRange) && (r.max_duration == null || t.maxDuration == null || t.maxDuration <= r.max_duration);
}
function st(e, t) {
  let n = e.offers.find(e => ot(e, t));
  if (n) {
    if (n.destination === `marketplace_checkout`) {
      return {
        kind: `checkout`,
        bundleType: n.bundle_type
      };
    } else {
      return {
        kind: `paywall`
      };
    }
  } else {
    return null;
  }
}
function ct(e, t) {
  var n;
  var r;
  let i = e => {
    var t;
    return [e.job_set_type, ...((t = e.grant_job_set_types) == null ? [] : t)];
  };
  let a = e.filter(e => i(e).some(e => t.jobSetTypes.includes(e)));
  if ((n = (r = a.find(e => e.model != null && e.model === t.model)) == null ? a.find(e => e.model == null) : r) == null) {
    return a[0];
  } else {
    return n;
  }
}
function lt(e, t) {
  if (!e) {
    return null;
  }
  let n = ct(e, t);
  if (!n || !n.can_act) {
    return mt;
  }
  switch (n.state) {
    case `purchasable`:
    case `seat_required`:
      var r;
      if ((r = st(n, t)) == null) {
        return mt;
      } else {
        return r;
      }
    case `upgrade`:
      var i;
      if (n.offers.length === 0) {
        return {
          kind: `paywall`
        };
      } else if ((i = st(n, t)) == null) {
        return mt;
      } else {
        return i;
      }
    case `verification_required`:
      return {
        kind: `verification`
      };
    case `active`:
      return {
        kind: `active`
      };
    case `none`:
      return mt;
    default:
      return null;
  }
}
function ut(e) {
  return typeof e == `object` && !!e;
}
function dt(e) {
  if (!ut(e)) {
    return null;
  }
  let t = ut(e.caps) ? e.caps : null;
  if (e.destination === `paywall`) {
    return {
      destination: `paywall`,
      caps: t
    };
  } else if (e.destination === `marketplace_checkout` && typeof e.bundle_type == `string`) {
    return {
      destination: `marketplace_checkout`,
      bundle_type: e.bundle_type,
      caps: t
    };
  } else {
    return null;
  }
}
function ft(e) {
  if (!ut(e) || typeof e.job_set_type != `string` || typeof e.state != `string`) {
    return null;
  }
  let t = Array.isArray(e.offers) ? e.offers.map(dt).filter(e => e !== null) : [];
  return {
    job_set_type: e.job_set_type,
    model: typeof e.model == `string` ? e.model : null,
    state: e.state,
    can_act: e.can_act !== false,
    grant_job_set_types: Array.isArray(e.grant_job_set_types) ? e.grant_job_set_types.filter(e => typeof e == `string`) : null,
    offers: t
  };
}
function pt(e) {
  if (Array.isArray(e)) {
    return e.map(ft).filter(e => e !== null);
  }
}
var mt;
function ht() {
  return (ht = t(() => {
    mt = {
      kind: `none`
    };
  }))();
}
function gt({
  bundleType: e,
  family: t,
  resolution: n,
  media: r
}) {
  let i = Ct[t];
  let {
    name: a
  } = i;
  let o = yt[n];
  return {
    bundleType: e,
    slug: e.replaceAll(`_`, `-`),
    title: {
      id: `q2d7s_`,
      values: {
        name: a,
        quality: o
      }
    },
    shortTitle: {
      id: `lfi5dD`,
      values: {
        name: a,
        quality: o
      }
    },
    logoLine: {
      id: `6j5rE1`,
      values: {
        name: a
      }
    },
    qualityLabel: vt[n],
    mediaKind: `video`,
    description: {
      id: `Zb4Gu6`,
      values: {
        name: a,
        quality: o
      }
    },
    startPath: `/ai/video`,
    accentClassName: _t,
    categoryTags: i.categoryTags,
    heroAsset: r,
    previewAsset: r,
    purchaseLogoAsset: i.purchaseLogoAsset,
    jobSetTypes: i.jobSetTypes,
    coverageResolution: n,
    startModel: i.startModel
  };
}
var _t;
var vt;
var yt;
var bt;
var xt;
var St;
var Ct;
var wt;
var Tt;
var Et;
var Dt;
var Ot;
var kt;
function At() {
  return (At = t(() => {
    $.i();
    _t = `from-surface-brand-secondary via-font-brand-secondary to-font-primary`;
    vt = {
      "480p": {
        id: `gQa8qe`
      },
      "720p": {
        id: `iV0qgX`
      },
      "1080p": {
        id: `kmFp8f`
      },
      "4k": {
        id: `TaZyGj`
      }
    };
    yt = {
      "480p": `480p`,
      "720p": `720p`,
      "1080p": `1080p`,
      "4k": `4K`
    };
    bt = `https://static.higgsfield.ai/public/unlimited-marketplace/logos/unlimited-seedance-2.svg`;
    xt = `https://static.higgsfield.ai/public/unlimited-marketplace/logos/access-to-all-unlimited-models-hero.png`;
    St = [`hf_mult_motion_control`, `hf_mult_replace_object`, `ai_influencer_motion_control`, `ai_influencer_replace_object`];
    Ct = {
      seedance25: {
        name: `Seedance 2.5`,
        jobSetTypes: [`seedance_2_5`],
        startModel: `seedance_2_5`,
        categoryTags: [`video`, `seedance`]
      },
      seedance20: {
        name: `Seedance 2.0`,
        jobSetTypes: [`seedance_2_0`],
        startModel: `seedance_2_0`,
        categoryTags: [`video`, `seedance`],
        purchaseLogoAsset: bt
      },
      happyWan: {
        name: `Happy Wan`,
        jobSetTypes: [`happy_wan`],
        startModel: `happy_wan`,
        categoryTags: [`video`, `wan`]
      },
      happyWanPrime: {
        name: `Happy Wan Prime`,
        jobSetTypes: [`happy_wan_prime`],
        startModel: `happy_wan_prime`,
        categoryTags: [`video`, `wan`]
      },
      kling40: {
        name: `Kling 4.0`,
        jobSetTypes: [`kling4_0`],
        startModel: `kling4_0`,
        categoryTags: [`video`, `kling`],
        purchaseLogoAsset: (0, $.a)(`unlimited-kling-4.svg`)
      },
      genjutsu: {
        name: `Higgsfield Genjutsu`,
        jobSetTypes: St,
        startModel: `hf-mult-motion-control`,
        categoryTags: [`video`, `genjutsu`],
        purchaseLogoAsset: (0, $.a)(`unlimited-genjutsu.svg`)
      }
    };
    wt = [{
      bundleType: `seedance_2_5_480p_unlim_pass`,
      family: `seedance25`,
      resolution: `480p`,
      media: (0, $.s)(`seedance-2-5-480p`)
    }, {
      bundleType: `seedance_2_5_720p_unlim_pass`,
      family: `seedance25`,
      resolution: `720p`,
      media: $.r
    }, {
      bundleType: `seedance_2_5_1080p_unlim_pass`,
      family: `seedance25`,
      resolution: `1080p`,
      media: $.n
    }, {
      bundleType: `seedance_2_480p_unlim_pass`,
      family: `seedance20`,
      resolution: `480p`,
      media: (0, $.s)(`seedance-2-0-480p`)
    }, {
      bundleType: `seedance_2_720p_unlim_pass`,
      family: `seedance20`,
      resolution: `720p`,
      media: (0, $.o)(`seedance_2_0_720p.webp`)
    }, {
      bundleType: `seedance_2_1080p_unlim_pass`,
      family: `seedance20`,
      resolution: `1080p`,
      media: (0, $.o)(`seedance_2_0_1080p-new.webp`)
    }, {
      bundleType: `happy_wan_480p_unlim_pass`,
      family: `happyWan`,
      resolution: `480p`,
      media: (0, $.s)(`happy-wan-480p`)
    }, {
      bundleType: `happy_wan_720p_unlim_pass`,
      family: `happyWan`,
      resolution: `720p`,
      media: (0, $.s)(`happy-wan-720p`)
    }, {
      bundleType: `happy_wan_1080p_unlim_pass`,
      family: `happyWan`,
      resolution: `1080p`,
      media: $.t
    }, {
      bundleType: `happy_wan_prime_480p_unlim_pass`,
      family: `happyWanPrime`,
      resolution: `480p`,
      media: (0, $.s)(`happy-wan-prime-480p`)
    }, {
      bundleType: `happy_wan_prime_720p_unlim_pass`,
      family: `happyWanPrime`,
      resolution: `720p`,
      media: (0, $.s)(`happy-wan-prime-720p`)
    }, {
      bundleType: `happy_wan_prime_1080p_unlim_pass`,
      family: `happyWanPrime`,
      resolution: `1080p`,
      media: (0, $.s)(`happy-wan-prime-1080p`)
    }, {
      bundleType: `kling_4_0_1080p_unlim_pass`,
      family: `kling40`,
      resolution: `1080p`,
      media: (0, $.o)(`unlimited_kling_3_0.webp`)
    }, {
      bundleType: `kling_4_0_4k_unlim_pass`,
      family: `kling40`,
      resolution: `4k`,
      media: (0, $.o)(`kling_3_4k.webp`)
    }, {
      bundleType: `genjutsu_unlim_pass`,
      family: `genjutsu`,
      resolution: `720p`,
      media: (0, $.s)(`genjutsu-720p`)
    }, {
      bundleType: `genjutsu_1080p_unlim_pass`,
      family: `genjutsu`,
      resolution: `1080p`,
      media: (0, $.s)(`genjutsu-1080p`)
    }];
    Tt = [`gpt_image_2_6`, `gpt_image_2_6_flare`, `gpt_image_2_5`, `gpt_image_2`, `nano_banana_2`, `nano_banana_flash`, `nano_banana_2_1`, `seedream_5_5`, `seedream_v5_pro`, `seedream_v5_lite`, `text2image_soul_v2`];
    Et = {
      bundleType: `image_unlim_pass`,
      slug: `image-unlim-pass`,
      title: {
        id: `7vuAtq`
      },
      shortTitle: {
        id: `YK9yk3`
      },
      logoLine: {
        id: `K2xtDt`
      },
      qualityLabel: {
        id: `h9JkZm`
      },
      mediaKind: `image`,
      description: {
        id: `OOcgc7`
      },
      startPath: `/ai/image`,
      accentClassName: _t,
      categoryTags: [`all`, `image`, `google`, `openai`],
      heroAsset: (0, $.s)(`all-unlimited-image-models`),
      previewAsset: (0, $.s)(`all-unlimited-image-models`),
      purchaseLogoAsset: (0, $.a)(`access-to-all-unlimited-image-models.svg`),
      isAllModels: true,
      requiresAllJobSets: true,
      jobSetTypes: Tt,
      startModel: null
    };
    Dt = {
      bundleType: `all_models_unlim_pass`,
      slug: `all-models-unlim-pass`,
      title: {
        id: `cCz0O0`
      },
      shortTitle: {
        id: `AJgjR-`
      },
      logoLine: {
        id: `K2xtDt`
      },
      qualityLabel: {
        id: `__nm2_`
      },
      mediaKind: `video`,
      description: {
        id: `JZlnsR`
      },
      startPath: `/ai/video`,
      accentClassName: `from-lime via-[#87fbff] to-white`,
      categoryTags: [`all`, `image`, `video`, `google`, `openai`, `kling`, `seedance`, `wan`, `genjutsu`],
      heroAsset: (0, $.o)(`unlimited_access_all_models.webp`),
      previewAsset: (0, $.o)(`unlimited_access_all_models.webp`),
      purchaseLogoAsset: xt,
      isAllModels: true,
      requiresAllJobSets: true,
      jobSetTypes: [...Tt, `seedance_2_5`, `seedance_2_0`, `kling4_0`, `happy_wan`, `happy_wan_prime`, ...St],
      startModel: null
    };
    Ot = [Dt, Et, ...wt.map(gt)];
    kt = [[`seedance_2_5_480p_unlim_pass`, `seedance_2_5_720p_unlim_pass`, `seedance_2_5_1080p_unlim_pass`], [`seedance_2_480p_unlim_pass`, `seedance_2_720p_unlim_pass`, `seedance_2_1080p_unlim_pass`], [`happy_wan_480p_unlim_pass`, `happy_wan_720p_unlim_pass`, `happy_wan_1080p_unlim_pass`], [`happy_wan_prime_480p_unlim_pass`, `happy_wan_prime_720p_unlim_pass`, `happy_wan_prime_1080p_unlim_pass`], [`kling_4_0_1080p_unlim_pass`, `kling_4_0_4k_unlim_pass`], [`genjutsu_unlim_pass`, `genjutsu_1080p_unlim_pass`]];
  }))();
}
function jt(e) {
  return {
    bundleType: `happy_wan_${e}`,
    slug: `happy-wan-${e}`,
    title: {
      id: `TbBCzp`,
      values: {
        resolution: e
      }
    },
    shortTitle: {
      id: `kCgC4d`,
      values: {
        resolution: e
      }
    },
    logoLine: {
      id: `5jnMQk`
    },
    qualityLabel: Lt[e],
    mediaKind: `video`,
    description: {
      id: `dU-TwS`,
      values: {
        resolution: e
      }
    },
    startPath: `/ai/video`,
    accentClassName: `from-surface-brand-secondary via-font-brand-secondary to-font-primary`,
    categoryTags: [`video`],
    heroAsset: $.t,
    previewAsset: $.t,
    jobSetTypes: [`happy_wan`],
    coverageResolution: e
  };
}
function Mt(e) {
  var t;
  return ((t = Bt[e]) == null ? undefined : t.isAllModels) === true;
}
function Nt(e) {
  let t = Bt[e];
  if ((t == null ? undefined : t.startModel) === undefined) {
    if (e.startsWith(`nano_banana`)) {
      return `nano-banana-pro`;
    } else if (e.startsWith(`gpt_image`)) {
      return `gpt_image_2`;
    } else if (e.startsWith(`kling`)) {
      return `kling3_0`;
    } else if (He(e)) {
      return `seedance_2_5`;
    } else if (Ke(e)) {
      return `happy_wan`;
    } else if (e === `seedance_fast_and_mini`) {
      return `seedance_mini_unlimited`;
    } else if (e.startsWith(`seedance`)) {
      return `seedance_2_unlimited`;
    } else {
      return null;
    }
  } else {
    return t.startModel;
  }
}
function Pt(e) {
  var t;
  if ((t = Ht[e]) == null) {
    return null;
  } else {
    return t;
  }
}
var Ft;
var It;
var Lt;
var Rt;
var zt;
var Bt;
var Vt;
var Ht;
function Ut() {
  return (Ut = t(() => {
    et();
    $.i();
    At();
    Ft = {
      bundleType: `all_above_v3`,
      slug: `all-models-v3`,
      title: {
        id: `cCz0O0`
      },
      shortTitle: {
        id: `AJgjR-`
      },
      logoLine: {
        id: `K2xtDt`
      },
      qualityLabel: {
        id: `__nm2_`
      },
      mediaKind: `video`,
      description: {
        id: `JZlnsR`
      },
      startPath: `/ai/video`,
      accentClassName: `from-lime via-[#87fbff] to-white`,
      categoryTags: [`all`, `image`, `video`, `google`, `openai`, `kling`, `seedance`],
      heroAsset: (0, $.o)(`unlimited_access_all_models.webp`),
      previewAsset: (0, $.o)(`unlimited_access_all_models.webp`),
      purchaseLogoAsset: `https://static.higgsfield.ai/public/unlimited-marketplace/logos/access-to-all-unlimited-models-hero.png`,
      isAllModels: true,
      requiresAllJobSets: true,
      jobSetTypes: [`nano_banana_pro_unlimited`, `gpt_image_2_unlimited`, `kling_3_unlimited`, `seedance_2_5`, `seedance_2_unlimited`, `seedance_unlimited`, `seedance_mini_unlimited`]
    };
    It = {
      ...Ft,
      bundleType: `all_above_v4`,
      slug: `all-models-v4`,
      jobSetTypes: [...Ft.jobSetTypes, `happy_wan`]
    };
    Lt = {
      "720p": {
        id: `iV0qgX`
      },
      "1080p": {
        id: `kmFp8f`
      }
    };
    Rt = [...Ot, {
      bundleType: `all_unlim`,
      slug: `all-unlims`,
      title: {
        id: `CE60uQ`
      },
      shortTitle: {
        id: `vEfwqu`
      },
      logoLine: {
        id: `vEfwqu`
      },
      qualityLabel: {
        id: `__nm2_`
      },
      mediaKind: `video`,
      description: {
        id: `7R6f2s`
      },
      startPath: `/ai/video`,
      accentClassName: `from-lime via-[#ff1b8f] to-white`,
      categoryTags: [`all`, `image`, `video`, `google`, `openai`, `kling`, `seedance`],
      heroAsset: (0, $.o)(`unlimited_access_all_models.webp`),
      previewAsset: (0, $.o)(`unlimited_access_all_models.webp`),
      purchaseLogoAsset: `https://static.higgsfield.ai/public/unlimited-marketplace/logos/plan-all-unlims-wordmark.svg`,
      isAllModels: true,
      requiresAllJobSets: true,
      jobSetTypes: [`nano_banana_2_lite`, `nano_banana_pro_unlimited`, `gpt_image_2_unlimited`, `kling_3_unlimited`, `seedance_2_unlimited`, `seedance_unlimited`, `seedance_mini_unlimited`]
    }, It, Ft, {
      bundleType: `all_above_v2`,
      slug: `all-models`,
      title: {
        id: `cCz0O0`
      },
      shortTitle: {
        id: `AJgjR-`
      },
      logoLine: {
        id: `K2xtDt`
      },
      qualityLabel: {
        id: `__nm2_`
      },
      mediaKind: `video`,
      description: {
        id: `JZlnsR`
      },
      startPath: `/ai/video`,
      accentClassName: `from-lime via-[#87fbff] to-white`,
      categoryTags: [`all`, `image`, `video`, `google`, `openai`, `kling`, `seedance`],
      heroAsset: (0, $.o)(`unlimited_access_all_models.webp`),
      previewAsset: (0, $.o)(`unlimited_access_all_models.webp`),
      purchaseLogoAsset: `https://static.higgsfield.ai/public/unlimited-marketplace/logos/access-to-all-unlimited-models-hero.png`,
      isAllModels: true,
      requiresAllJobSets: true,
      jobSetTypes: [`nano_banana_pro_unlimited`, `gpt_image_2_unlimited`, `kling_3_unlimited`, `seedance_2_unlimited`, `seedance_unlimited`, `seedance_mini_unlimited`]
    }, {
      bundleType: `nano_banana_2_2k`,
      slug: `nano-banana-2-2k`,
      title: {
        id: `UQX19o`
      },
      shortTitle: {
        id: `hjefVc`
      },
      logoLine: {
        id: `yTMI48`
      },
      qualityLabel: {
        id: `VCx9F3`
      },
      mediaKind: `image`,
      description: {
        id: `OItvJU`
      },
      startPath: `/ai/image`,
      accentClassName: `from-lime via-[#e7ff5d] to-white`,
      categoryTags: [`image`, `google`],
      heroAsset: (0, $.o)(`nana_banana_pro_2k.webp`),
      previewAsset: (0, $.o)(`nana_banana_pro_2k.webp`),
      purchaseHeroAsset: (0, $.o)(`nana_banana_pro_2k.webp`),
      purchaseOverlayAsset: `https://static.higgsfield.ai/public/unlimited-marketplace/products/nano-banana-2-2k/purchase-overlay.png`,
      purchaseLogoAsset: `https://static.higgsfield.ai/public/unlimited-marketplace/logos/unlimited-nb-pro.svg`,
      jobSetTypes: [`nano_banana_pro_unlimited`]
    }, {
      bundleType: `nano_banana_2_4k`,
      slug: `nano-banana-2-4k`,
      title: {
        id: `cjWm4i`
      },
      shortTitle: {
        id: `7BIsmD`
      },
      logoLine: {
        id: `yTMI48`
      },
      qualityLabel: {
        id: `TaZyGj`
      },
      mediaKind: `image`,
      description: {
        id: `kaWd4K`
      },
      startPath: `/ai/image`,
      accentClassName: `from-lime via-[#e7ff5d] to-white`,
      categoryTags: [`image`, `google`],
      heroAsset: (0, $.o)(`nana_banana_pro_4k.webp`),
      previewAsset: (0, $.o)(`nana_banana_pro_4k.webp`),
      purchaseLogoAsset: `https://static.higgsfield.ai/public/unlimited-marketplace/logos/unlimited-nb-pro.svg`,
      jobSetTypes: [`nano_banana_pro_unlimited`]
    }, {
      bundleType: `gpt_image_2_1k`,
      slug: `gpt-image-2-1k`,
      title: {
        id: `utEYAK`
      },
      shortTitle: {
        id: `3HEOLu`
      },
      logoLine: {
        id: `U1HkHN`
      },
      qualityLabel: {
        id: `m_H4qr`
      },
      mediaKind: `image`,
      description: {
        id: `oi0Nqq`
      },
      startPath: `/ai/image`,
      accentClassName: `from-white via-lime to-[#87fbff]`,
      categoryTags: [`image`, `openai`],
      heroAsset: (0, $.o)(`gpt_image_2_1k.webp`),
      previewAsset: (0, $.o)(`gpt_image_2_1k.webp`),
      purchaseLogoAsset: `https://static.higgsfield.ai/public/unlimited-marketplace/logos/unlimited-gpt-image-2.svg`,
      jobSetTypes: [`gpt_image_2_unlimited`]
    }, {
      bundleType: `gpt_image_2_2k`,
      slug: `gpt-image-2-2k`,
      title: {
        id: `r8ahUy`
      },
      shortTitle: {
        id: `FkZTC_`
      },
      logoLine: {
        id: `U1HkHN`
      },
      qualityLabel: {
        id: `VCx9F3`
      },
      mediaKind: `image`,
      description: {
        id: `TxX8Gh`
      },
      startPath: `/ai/image`,
      accentClassName: `from-white via-lime to-[#87fbff]`,
      categoryTags: [`image`, `openai`],
      heroAsset: (0, $.o)(`gpt_image_2_2k.webp`),
      previewAsset: (0, $.o)(`gpt_image_2_2k.webp`),
      purchaseLogoAsset: `https://static.higgsfield.ai/public/unlimited-marketplace/logos/unlimited-gpt-image-2.svg`,
      jobSetTypes: [`gpt_image_2_unlimited`]
    }, {
      bundleType: `gpt_image_2_4k`,
      slug: `gpt-image-2-4k`,
      title: {
        id: `oBLhzd`
      },
      shortTitle: {
        id: `Sbwtfr`
      },
      logoLine: {
        id: `U1HkHN`
      },
      qualityLabel: {
        id: `TaZyGj`
      },
      mediaKind: `image`,
      description: {
        id: `LE8kfs`
      },
      startPath: `/ai/image`,
      accentClassName: `from-white via-lime to-[#87fbff]`,
      categoryTags: [`image`, `openai`],
      heroAsset: (0, $.o)(`unlimited_gpt_2_image.webp`),
      previewAsset: (0, $.o)(`unlimited_gpt_2_image.webp`),
      purchaseLogoAsset: `https://static.higgsfield.ai/public/unlimited-marketplace/logos/unlimited-gpt-image-2.svg`,
      jobSetTypes: [`gpt_image_2_unlimited`]
    }, {
      bundleType: `kling_3_1080p`,
      slug: `kling-3-1080p`,
      title: {
        id: `TK4Hnc`
      },
      shortTitle: {
        id: `h0XDWJ`
      },
      logoLine: {
        id: `lypDYz`
      },
      qualityLabel: {
        id: `kmFp8f`
      },
      mediaKind: `video`,
      description: {
        id: `y2OvoQ`
      },
      startPath: `/ai/video`,
      accentClassName: `from-lime via-[#fdff78] to-white`,
      categoryTags: [`video`, `kling`],
      heroAsset: (0, $.o)(`unlimited_kling_3_0.webp`),
      previewAsset: (0, $.o)(`unlimited_kling_3_0.webp`),
      purchaseLogoAsset: `https://static.higgsfield.ai/public/unlimited-marketplace/logos/unlimited-kling-3.svg`,
      jobSetTypes: [`kling_3_unlimited`]
    }, {
      bundleType: `kling_3_4k`,
      slug: `kling-3-4k`,
      title: {
        id: `gPQZGb`
      },
      shortTitle: {
        id: `995GFv`
      },
      logoLine: {
        id: `lypDYz`
      },
      qualityLabel: {
        id: `TaZyGj`
      },
      mediaKind: `video`,
      description: {
        id: `virQVu`
      },
      startPath: `/ai/video`,
      accentClassName: `from-lime via-[#fdff78] to-white`,
      categoryTags: [`video`, `kling`],
      heroAsset: (0, $.o)(`kling_3_4k.webp`),
      previewAsset: (0, $.o)(`kling_3_4k.webp`),
      purchaseLogoAsset: `https://static.higgsfield.ai/public/unlimited-marketplace/logos/unlimited-kling-3.svg`,
      jobSetTypes: [`kling_3_unlimited`]
    }, {
      bundleType: `seedance_fast_and_mini`,
      slug: `seedance-fast-and-mini`,
      title: {
        id: `HV-zSk`
      },
      shortTitle: {
        id: `_N4Qh_`
      },
      logoLine: {
        id: `RSUgyJ`
      },
      qualityLabel: {
        id: `usT4EX`
      },
      mediaKind: `video`,
      description: {
        id: `XctYVf`
      },
      startPath: `/ai/video`,
      accentClassName: `from-[#87fbff] via-lime to-white`,
      categoryTags: [`video`, `seedance`],
      heroAsset: (0, $.o)(`unlimited_seedance_fast_mini.webp`),
      previewAsset: (0, $.o)(`unlimited_seedance_fast_mini.webp`),
      purchaseLogoAsset: `https://static.higgsfield.ai/public/unlimited-marketplace/logos/unlimited-seedance-fast-and-mini.svg`,
      jobSetTypes: [`seedance_unlimited`, `seedance_mini_unlimited`]
    }, {
      bundleType: `seedance_2_720p`,
      slug: `seedance-2-720p`,
      title: {
        id: `suZBSp`
      },
      shortTitle: {
        id: `NNbbQb`
      },
      logoLine: {
        id: `RSUgyJ`
      },
      qualityLabel: {
        id: `iV0qgX`
      },
      mediaKind: `video`,
      description: {
        id: `71dLQo`
      },
      startPath: `/ai/video`,
      accentClassName: `from-[#87fbff] via-lime to-white`,
      categoryTags: [`video`, `seedance`],
      heroAsset: (0, $.o)(`seedance_2_0_720p.webp`),
      previewAsset: (0, $.o)(`seedance_2_0_720p.webp`),
      purchaseLogoAsset: `https://static.higgsfield.ai/public/unlimited-marketplace/logos/unlimited-seedance-2.svg`,
      jobSetTypes: [`seedance_2_unlimited`, `seedance_2_0`]
    }, {
      bundleType: `seedance_2_1080p`,
      slug: `seedance-2-1080p`,
      title: {
        id: `lIT6GO`
      },
      shortTitle: {
        id: `S0qFeX`
      },
      logoLine: {
        id: `RSUgyJ`
      },
      qualityLabel: {
        id: `kmFp8f`
      },
      mediaKind: `video`,
      description: {
        id: `vb9iaV`
      },
      startPath: `/ai/video`,
      accentClassName: `from-[#87fbff] via-lime to-white`,
      categoryTags: [`video`, `seedance`],
      heroAsset: (0, $.o)(`seedance_2_0_1080p-new.webp`),
      previewAsset: (0, $.o)(`seedance_2_0_1080p-new.webp`),
      purchaseLogoAsset: `https://static.higgsfield.ai/public/unlimited-marketplace/logos/unlimited-seedance-2.svg`,
      jobSetTypes: [`seedance_2_unlimited`, `seedance_2_0`]
    }, {
      bundleType: `seedance_2_4k`,
      slug: `seedance-2-4k`,
      title: {
        id: `vEZKGy`
      },
      shortTitle: {
        id: `RQlrpH`
      },
      logoLine: {
        id: `RSUgyJ`
      },
      qualityLabel: {
        id: `TaZyGj`
      },
      mediaKind: `video`,
      description: {
        id: `lVMfa_`
      },
      startPath: `/ai/video`,
      accentClassName: `from-[#87fbff] via-lime to-white`,
      categoryTags: [`video`, `seedance`],
      heroAsset: (0, $.o)(`seedance_2_0_1080p.webp`),
      previewAsset: (0, $.o)(`seedance_2_0_1080p.webp`),
      purchaseLogoAsset: `https://static.higgsfield.ai/public/unlimited-marketplace/logos/unlimited-seedance-2.svg`,
      jobSetTypes: [`seedance_2_unlimited`, `seedance_2_0`],
      coverageResolution: `4k`
    }, {
      bundleType: `seedance_2_5_720p`,
      slug: `seedance-2-5-720p`,
      title: {
        id: `E6dIdA`
      },
      shortTitle: {
        id: `dMpseC`
      },
      logoLine: {
        id: `6Cwhy5`
      },
      qualityLabel: {
        id: `iV0qgX`
      },
      mediaKind: `video`,
      description: {
        id: `sDiJka`
      },
      startPath: `/ai/video`,
      accentClassName: `from-surface-brand-secondary via-font-brand-secondary to-font-primary`,
      categoryTags: [`video`, `seedance`],
      heroAsset: $.r,
      previewAsset: $.r,
      purchaseHeroClassName: `object-[50%_100%]`,
      jobSetTypes: [`seedance_2_5`],
      coverageResolution: `720p`
    }, {
      bundleType: `seedance_2_5_1080p`,
      slug: `seedance-2-5-1080p`,
      title: {
        id: `AHAKKf`
      },
      shortTitle: {
        id: `fvKRpX`
      },
      logoLine: {
        id: `6Cwhy5`
      },
      qualityLabel: {
        id: `kmFp8f`
      },
      mediaKind: `video`,
      description: {
        id: `00ILX2`
      },
      startPath: `/ai/video`,
      accentClassName: `from-surface-brand-secondary via-font-brand-secondary to-font-primary`,
      categoryTags: [`video`, `seedance`],
      heroAsset: $.n,
      previewAsset: $.n,
      jobSetTypes: [`seedance_2_5`],
      coverageResolution: `1080p`
    }, jt(`720p`), jt(`1080p`)];
    zt = Ue;
    Bt = Rt.reduce((e, t) => {
      e[t.bundleType] = t;
      return e;
    }, {});
    Vt = [[`nano_banana_2_2k`, `nano_banana_2_4k`], [`gpt_image_2_1k`, `gpt_image_2_2k`, `gpt_image_2_4k`], [`kling_3_1080p`, `kling_3_4k`], [`seedance_2_720p`, `seedance_2_1080p`, `seedance_2_4k`], [`seedance_2_5_720p`, `seedance_2_5_1080p`], [`happy_wan_720p`, `happy_wan_1080p`], ...kt];
    Ht = Vt.reduce((e, t) => {
      for (let n of t) {
        e[n] = t;
      }
      return e;
    }, {});
  }))();
}
function Wt(e) {
  return e !== undefined && (!e.enabled || e.seats != null);
}
function Gt(e, t) {
  if (e == null) {
    return undefined;
  } else {
    return e.bundles.find(e => e.bundle_type === t);
  }
}
function Kt(e, t) {
  let n = Pt(t);
  if (n) {
    return n.some(t => {
      let n = Gt(e, t);
      return n !== undefined && n.enabled !== false;
    });
  } else {
    return false;
  }
}
function qt(e, t) {
  let n = e == null ? undefined : e.bundles.filter(e => Wt(e) && e.expires_at);
  if (n == null || !n.length) {
    return false;
  }
  let r = n.map(e => {
    let n = L(e.expires_at);
    if (n !== null && t !== null && n > t) {
      return Math.max(1000, n - t);
    } else {
      return Zt;
    }
  });
  return Math.min(Zt, ...r);
}
function Jt(e, t) {
  var n;
  let r = L((n = e == null ? undefined : e.next_change_at) == null ? null : n);
  if (r === null) {
    return false;
  } else if (t === null || r <= t) {
    return Zt;
  } else {
    return Math.min(Qt, Math.max(1000, r - t));
  }
}
function Yt(e, t) {
  let n = [qt(e, t), Jt(e, t)].filter(e => e !== false);
  return n.length !== 0 && Math.min(...n);
}
function Xt(e, t) {
  let n = Gt(e, t);
  return !Wt(n) || (n == null ? undefined : n.seats) != null || Kt(e, t);
}
var Zt;
var Qt;
function $t() {
  return ($t = t(() => {
    Ut();
    Zt = 60000;
    Qt = 3600000;
  }))();
}
async function en() {
  let e = (await I.get(`/subscriptions/bundle/unlim-catalog`)).data;
  let {
    model_states: t,
    next_change_at: n,
    ...r
  } = e == null ? {} : e;
  return {
    ...r,
    bundles: Array.isArray(e == null ? undefined : e.bundles) ? e.bundles.filter(e => typeof e == `object` && !!e && typeof e.bundle_type == `string`) : [],
    ...tn(t, n)
  };
}
function tn(e, t) {
  let n = pt(e);
  if (n) {
    return {
      model_states: n,
      next_change_at: typeof t == `string` ? t : null
    };
  } else {
    return {};
  }
}
async function nn(e) {
  return (await I.get(`/subscriptions/bundle/unlim/${e}`)).data;
}
async function rn(e) {
  if (!e.dry_run) {
    b();
  }
  return (await I.post(`/subscriptions/bundle/purchase/instant/unlim`, e)).data;
}
async function an() {
  return (await I.get(`/unlim-bundle-modal`)).data;
}
async function on() {
  await I.post(`/unlim-bundle-modal/shown`);
}
function sn() {
  return (sn = t(() => {
    S();
    le();
    ht();
  }))();
}
function cn() {
  var e;
  var t;
  let {
    data: n
  } = w();
  let r = (n == null ? undefined : n.workspace_type) === `shared`;
  let i = (0, tt.p)();
  let {
    data: a
  } = i;
  let o = (0, tt.d)(r);
  let {
    data: s
  } = (0, rt.p)(r);
  let c = r && Ie(a, o.data, `subscription_unlimited_models`, false);
  let l = r && Ie(a, o.data, `members_assign_unlims`, false);
  return {
    isSharedWorkspace: r,
    canPurchase: c,
    isPurchaseAccessLoading: !!r && (!!i.isLoading || !!o.isLoading),
    canAssignSeats: l,
    totalSeats: r ? (e = s == null ? undefined : s.totalSeats) == null ? null : e : null,
    workspaceId: (t = a == null ? undefined : a.id) == null ? null : t
  };
}
function ln() {
  return (ln = t(() => {
    T();
    rt.t();
    tt.i();
    Ve();
  }))();
}
function un(e) {
  return Array.isArray(e == null ? undefined : e.bundles) && e.bundles.length > 0;
}
function dn(e = true) {
  return c({
    queryKey: [yn],
    enabled: e,
    staleTime: 60000,
    refetchInterval: e => {
      let t = Yt(e.state.data, ie());
      return t !== false && se(e, t);
    },
    gcTime: 86400000,
    queryFn: en
  });
}
function fn(e = true) {
  let {
    data: t,
    isSuccess: n
  } = dn(e);
  return e && n && un(t);
}
function pn() {
  let {
    data: e
  } = w();
  let {
    isSharedWorkspace: t,
    canPurchase: n
  } = cn();
  let r = !!e && (!t || n);
  let i = fn(r);
  let a = (0, nt.r)();
  return r && i && !a;
}
function mn(e, t) {
  return c({
    queryKey: [vn, e],
    enabled: t,
    staleTime: 300000,
    queryFn: () => nn(e)
  });
}
function hn() {
  let e = m();
  return i({
    mutationFn: rn,
    onSuccess: (t, n) => {
      if (!n.dry_run && t.charge_succeeded) {
        e.invalidateQueries({
          queryKey: [yn]
        });
      }
    }
  });
}
function gn(e = true) {
  return c({
    queryKey: [bn],
    enabled: e,
    staleTime: 300000,
    retry: 1,
    queryFn: an
  });
}
function _n() {
  return i({
    mutationFn: on
  });
}
var vn;
var yn;
var bn;
function xn() {
  return (xn = t(() => {
    te();
    j();
    $t();
    T();
    nt.t();
    v();
    s();
    _();
    sn();
    ln();
    vn = `unlim-bundle-tiers`;
    yn = `unlim-bundle-catalog`;
    bn = `unlim-bundle-modal-status`;
  }))();
}
export { Bt as C, Mt as D, Ut as E, Ot as O, zt as S, Nt as T, lt as _, fn as a, Xt as b, pn as c, mn as d, ln as f, ht as g, sn as h, xn as i, At as k, dn as l, nn as m, vn as n, _n as o, cn as p, un as r, hn as s, yn as t, gn as u, Gt as v, Pt as w, Wt as x, $t as y };
//# debugId=7e857d89-db4f-527b-a3f8-65ca6a7240f9

//# chunkId=7e857d89-db4f-527b-a3f8-65ca6a7240f9