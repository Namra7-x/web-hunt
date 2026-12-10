(function () {
  try {
    var e = typeof window != "undefined" ? window : typeof global != "undefined" ? global : typeof globalThis != "undefined" ? globalThis : typeof self != "undefined" ? self : {};
    var n = new e.Error().stack;
    if (n) {
      e._posthogChunkIds = e._posthogChunkIds || {};
      e._posthogChunkIds[n] = "95916388-a228-5eb7-a6e6-175f9bc4d163";
    }
  } catch (e) {}
})();
import { a as e, l as t, n, o as r, s as i } from "./1cba634f-ogOdE30g8Jc45kfx.js";
import { Bo as _Component5, Bs as o, Cs as s, Cu as c, Ec as l, Gs as u, Gt as _Component, Ht as _Component2, It as _Component9, Ks as m, Ls as h, Lt as _Component0, Ot as _, Rs as v, Rt as _Component6, Tc as b, Uo as x, Ut as S, Vt as C, Ws as w, Wt as T, cl as E, dc as D, hs as O, jt as _Component8, kt as A, ll as j, ol as M, qt as N, sl as P, uc as F, wu as I, zs as ee, zt as te } from "./1cba634f-MlHg0adfhiz6iRlQ.js";
import { Fx as ne, Px as re, Qb as L, aC as ie, gC as R, hC as ae, lC as oe, mx as se, px as ce, rx as le, sC as ue, xC as de, yC as fe } from "./1cba634f-bM2Z8n5FAVyzAPTP.js";
import { Ht as z, Jt as pe, Kt as me, Ot as he, Pt as ge, Qt as _e, S as ve, Zt as B, _ as ye, _t as be, dn as V, en as xe, hn as H, kt as Se, on as Ce, qt as we, rn as Te, tn as Ee, un as U, vn as De } from "./1cba634f-PIHDvsV6y31NGBM_.js";
import { Di as Oe, Ei as ke, Fv as Ae, Ju as _Component3, Op as Me, Xu as Ne, Yv as Pe, _i as Fe, gi as Ie, hv as Le, mi as Re, mv as ze, wp as Be, yv as Ve } from "./1cba634f-O6AP-9sduAkiIod9.js";
import { Ft as He, It as Ue, Xt as We, Yt as Ge } from "./1cba634f-ya4JQsQt3ozeEt1l.js";
import { AN as Ke, AV as qe, Aj as Je, DV as Ye, FA as Xe, FD as Ze, FM as Qe, HB as $e, LD as et, MN as tt, NM as nt, NV as rt, QO as it, RN as at, ZM as ot, _A as st, aP as ct, ef as lt, ek as ut, fH as W, fN as G, gM as dt, gN as K, hN as q, iN as ft, iP as pt, jj as J, kj as mt, lA as ht, nN as gt, nf as _t, nk as vt, pA as yt, pH as bt, tN as xt, vM as St } from "./1cba634f-8AH8SReW7R6JGp1L.js";
import { DG as Ct, EG as wt, JH as Tt, YH as Y } from "./1cba634f-1RXPpc6CkcqsEHXp.js";
import { ea as Et, oa as Dt, ta as Ot } from "./1cba634f-4NIH7URHLmwWjeo9.js";
import { i as kt, n as At, r as _Component1, t as Mt } from "./1cba634f-Tam54_5hcQ6SiWGN.js";
import { a as Nt, c as Pt, d as Ft, f as It, i as Lt, l as Rt, m as zt, n as Bt, o as Vt, p as Ht, r as Ut, s as Wt, t as Gt, u as Kt } from "./1cba634f-m5qYvm2_PcJPtHU7.js";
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
      o = ge();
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
      bt();
      mt();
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
          J({
            event_type: `grace_period_modal_viewed`,
            event_properties: {
              env: W,
              platform: this._platform,
              ...e
            }
          });
        }
        trackModalClosed(e) {
          J({
            event_type: `grace_period_modal_closed`,
            event_properties: {
              env: W,
              platform: this._platform,
              ...e
            }
          });
        }
        trackButtonClick(e) {
          J({
            event_type: `grace_period_button_click`,
            event_properties: {
              env: W,
              platform: this._platform,
              ...e
            }
          });
        }
        trackBillingSettingsClick(e) {
          J({
            event_type: `grace_period_billing_settings_click`,
            event_properties: {
              env: W,
              platform: this._platform,
              ...e
            }
          });
        }
        trackAddPaymentMethodClick(e) {
          J({
            event_type: `grace_period_add_payment_method_click`,
            event_properties: {
              env: W,
              platform: this._platform,
              ...e
            }
          });
        }
        trackPaymentMethodModalOpened(e) {
          J({
            event_type: `grace_period_payment_method_modal_opened`,
            event_properties: {
              env: W,
              platform: this._platform,
              ...e
            }
          });
        }
        trackPaymentMethodAdded(e) {
          J({
            event_type: `grace_period_payment_method_added`,
            event_properties: {
              env: W,
              platform: this._platform,
              ...e
            }
          });
        }
        trackPaymentMethodAddFailed(e) {
          J({
            event_type: `grace_period_payment_method_add_failed`,
            event_properties: {
              env: W,
              platform: this._platform,
              ...e
            }
          });
        }
        trackPaymentMethodVerified(e) {
          J({
            event_type: `grace_period_payment_method_verified`,
            event_properties: {
              env: W,
              platform: this._platform,
              ...e
            }
          });
        }
        trackFeaturesPausedViewed(e) {
          J({
            event_type: `grace_period_features_paused_viewed`,
            event_properties: {
              env: W,
              platform: this._platform,
              ...e
            }
          });
        }
        trackNoticeDisplayed(e) {
          J({
            event_type: `grace_period_notice_displayed`,
            event_properties: {
              env: W,
              platform: this._platform,
              ...e
            }
          });
        }
        trackNoticeAutoShown(e) {
          J({
            event_type: `grace_period_notice_auto_shown`,
            event_properties: {
              env: W,
              platform: this._platform,
              ...e
            }
          });
        }
        trackEscapeKeyPressed(e) {
          J({
            event_type: `grace_period_escape_key_pressed`,
            event_properties: {
              env: W,
              platform: this._platform,
              ...e
            }
          });
        }
        trackOverlayClick(e) {
          J({
            event_type: `grace_period_overlay_click`,
            event_properties: {
              env: W,
              platform: this._platform,
              ...e
            }
          });
        }
        trackPaymentSuccess(e) {
          J({
            event_type: `grace_period_payment_success`,
            event_properties: {
              env: W,
              platform: this._platform,
              ...e
            }
          });
        }
        trackPaymentError(e) {
          J({
            event_type: `grace_period_payment_error`,
            event_properties: {
              env: W,
              platform: this._platform,
              ...e
            }
          });
        }
        trackRedirect(e) {
          J({
            event_type: `grace_period_redirect`,
            event_properties: {
              env: W,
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
      N();
      a = t(j());
      o = ge();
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
    if (typeof window < `u` && window.matchMedia(`(min-width: ${Be.lg}px)`).matches) {
      return `desktop`;
    } else {
      return `mobile`;
    }
  }
  function i() {
    return (i = n(() => {
      Me();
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
      tt();
      t = class e extends gt {
        constructor(...e) {
          super(...e);
          this.body = null;
        }
        static fromResponse(t) {
          return new e(`Unknown client error has occurred`, t);
        }
        static async assert(t) {
          if (gt.isClientError(t)) {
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
    let r = await fetch(G(`/workspaces/create-checkout-session`), {
      method: `POST`,
      headers: K(q(t)),
      body: JSON.stringify({
        ...e,
        platform: (n = e.platform) == null ? (0, a.t)() : n
      })
    });
    await gt.assert(r);
    return await r.json();
  }
  function m() {
    return (m = n(() => {
      a.n();
      tt();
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
      status: te[e.status],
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
      currency: e.currency,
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
    let r = G(`/workspaces/payment-cards`);
    r.searchParams.set(`limit`, String(n));
    if (t) {
      r.searchParams.set(`cursor`, String(t));
    }
    let i = await (0, s.n)(r, {
      headers: K(q(e))
    });
    await c.t.assert(i);
    let a = await i.json();
    return ot(a, y);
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
    let t = await (0, s.n)(G(`/workspaces/subscription`), {
      headers: K(q(e))
    });
    await c.t.assert(t);
    return b(await t.json());
  }
  async function k(e) {
    let n = await (0, s.n)(G(`/workspaces/seat-bonus`), {
      headers: K(q(e))
    });
    await c.t.assert(n);
    let r = await n.json();
    return (0, t.o)(r.seat_bonus);
  }
  async function A(e, {
    cursor: t,
    size: n
  }) {
    let r = G(`/workspaces/invoices`);
    r.searchParams.set(`size`, String(n));
    if (t) {
      r.searchParams.set(`cursor`, String(t));
    }
    let i = await (0, s.n)(r, {
      headers: K(q(e))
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
    let r = G(`/workspaces/pending-invoices`);
    r.searchParams.set(`limit`, String(n));
    if (t) {
      r.searchParams.set(`cursor`, String(t));
    }
    let i = await (0, s.n)(r, {
      headers: K(q(e))
    });
    await c.t.assert(i);
    let a = await i.json();
    return ot(a, v);
  }
  async function M(e, {
    cursor: t,
    size: n
  }) {
    let r = G(`/workspaces/pending-charges`);
    r.searchParams.set(`limit`, String(n));
    if (t) {
      r.searchParams.set(`cursor`, String(t));
    }
    let i = await (0, s.n)(r, {
      headers: K(q(e))
    });
    await c.t.assert(i);
    let a = await i.json();
    return ot(a, C);
  }
  async function N(e, t) {
    let n = await (0, s.n)(G(`/workspaces/payment-cards/delete`), {
      method: `DELETE`,
      headers: K(q(e)),
      body: JSON.stringify({
        payment_method_id: t
      })
    });
    await c.t.assert(n);
  }
  async function P(e, t) {
    let n = G(`/workspaces/subscription/portal-link`);
    n.searchParams.set(`return_url`, t);
    let r = await (0, s.n)(n, {
      headers: K(q(e))
    });
    await c.t.assert(r);
    return await r.json();
  }
  async function F(e, t) {
    re();
    let n = G(`/workspaces/subscription/try-charge-then-portal-link`);
    n.searchParams.set(`return_url`, t);
    let r = await (0, s.n)(n, {
      method: `POST`,
      headers: K(q(e))
    });
    await c.t.assert(r);
  }
  async function I(e) {
    let t = await (0, s.n)(G(`/workspaces/subscription/grace-charge-preview`), {
      headers: K(q(e))
    });
    await c.t.assert(t);
    return w(await t.json());
  }
  async function ee(e, t) {
    let n = G(`/workspaces/subscription/billing-info-link`);
    n.searchParams.set(`return_url`, t);
    let r = await (0, s.n)(n, {
      headers: K(q(e))
    });
    await c.t.assert(r);
    return await r.json();
  }
  var te;
  var L;
  function ie() {
    return (ie = n(() => {
      ne();
      m();
      s.t();
      c.n();
      tt();
      g();
      te = {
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
    f: () => ie,
    g: () => g,
    h: () => h,
    i: () => A,
    l: () => j,
    m: () => F,
    n: () => ee,
    o: () => T,
    p: () => E,
    r: () => I,
    s: () => P,
    t: () => N,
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
    let r = await (0, t.n)(G(`/workspaces/notice/close`), {
      method: `PUT`,
      headers: K(q(e)),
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
      tt();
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
    let n = await (0, t.n)(G(`/workspaces/notice`), {
      headers: K(q(e))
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
      tt();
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
  function l(e, t) {
    if (e) {
      if (t) {
        return {
          ...e,
          currency: t
        };
      } else {
        return e;
      }
    } else {
      return null;
    }
  }
  function d(e) {
    return {
      status: e.status,
      modalData: c(e),
      paymentMethodData: a(e),
      subscription: l(e.subscription, e.currency),
      discount: e.discount,
      discountedPrice: e.discounted_price
    };
  }
  function f() {
    nt().invalidateQueries({
      queryKey: g
    });
  }
  function p() {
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
      queryKey: g,
      queryFn: () => st(n, async e => {
        if (!e) {
          throw Error(`No auth token`);
        }
        return d(await (0, t.r)(e));
      }),
      enabled: e != null && !!e.id
    });
    return {
      data: i,
      closeNotice: (0, h.useCallback)(() => {
        let e = r.getQueryData(g);
        r.setQueryData(g, e => e && {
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
          r.setQueryData(g, e);
        });
      }, [r, n]),
      hidePaymentMethodBonus: (0, h.useCallback)(() => {
        r.setQueryData(g, e => e != null && e.paymentMethodData ? {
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
  var h;
  var g;
  function _() {
    return (_ = n(() => {
      Qe();
      yt();
      Xe();
      u();
      F();
      h = z();
      t.i();
      g = [`grace-period-notice`];
    }))();
  }
  r(e, {
    n: () => f,
    r: () => p,
    t: () => _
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
      Te();
      we();
      s = V({
        program: H(),
        name: H(),
        percent: U().nullable(),
        balance: U().nonnegative(),
        expires_at: me({
          offset: true
        }),
        job_set_types: B(H()),
        resolutions: B(H()).nullable(),
        models: B(H()).nullable(),
        excluded_params: B(H()),
        earn_resolutions: B(H()).nullish(),
        earn_ends_at: me({
          offset: true
        }).nullish().catch(null),
        max_percent: U().positive().nullish(),
        on_cancel: V({
          balance: U().nonnegative()
        }).nullish().catch(null)
      });
      c = V({
        workspace_id: H(),
        is_enabled: _e(),
        cashback: De()
      });
      l = V({
        spend_enabled: _e()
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
        return dt(d, a == null ? Pe() : a, o === undefined ? undefined : {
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
      St();
      $e();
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
      Te();
      we();
      m = pe([`overdue`, `top_ups_paused`, `generation_pause_warning`, `generation_paused`]);
      h = V({
        invoice_id: H().min(1),
        stage: m,
        top_ups_pause_at: me({
          offset: true
        }),
        generation_pause_at: me({
          offset: true
        }),
        notice_seen: _e()
      });
      g = h.extend({
        action: Ce(`pay`),
        number: H().nullish(),
        amount_remaining: U().int().nonnegative(),
        currency: H().length(3),
        hosted_invoice_url: H().startsWith(`https://`).nullish().catch(null)
      });
      _ = h.extend({
        action: Ce(`contact_owner`),
        owner_email: Ee()
      });
      v = xe(`action`, [g, _]).transform(e => {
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
      Te();
      w = V({
        group_id: H().min(1),
        group_name: H().min(1),
        credit_limit_scope: pe([`per_member`, `shared`]).nullish(),
        credit_limit_amount: U().int().safe().nonnegative().nullable(),
        credit_limit_extra: U().int().safe().nonnegative().nullish(),
        remaining_credits: U().int().safe().nullish(),
        credit_limit_period: pe([`every_day`, `every_week`, `every_month`]).nullish(),
        next_credit_allocation_at: H().datetime({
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
      Te();
      we();
      O = [`mcp`, `supercomputer`, `playable_ads`, `micro_drama_ads`, `short_drama`];
      k = V({
        scope: pe(O),
        balance: U().nonnegative(),
        expires_at: me({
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
      type: F[e.type],
      isOwner: e.user_role === `owner`,
      avatarUrl: (t = e.avatar_url) == null ? null : t,
      description: (n = e.bio) == null ? null : n,
      canPublishAssets: (r = e.can_publish_assets) == null ? null : r,
      isEnterpriseSubWorkspace: (i = e.is_enterprise_sub_workspace) != null && i
    };
  }
  function M(e) {
    var t;
    if ((t = I.find(t => t === e)) == null) {
      return null;
    } else {
      return t;
    }
  }
  function N(e) {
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
  function P(e) {
    var t;
    var n;
    var r;
    var i;
    var a;
    var s;
    return {
      id: e.id,
      name: e.name,
      type: F[e.type],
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
  var F;
  var I;
  function ee() {
    return (ee = n(() => {
      t.t();
      c();
      b();
      T();
      A();
      Ct();
      F = {
        [o.Private]: wt.Private,
        [o.Shared]: wt.Shared
      };
      I = [`monthly`, `quarterly`, `semi_annual`, `annual`];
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
    i: () => N,
    l: () => x,
    m: () => f,
    n: () => j,
    o: () => A,
    p: () => p,
    r: () => P,
    s: () => C,
    t: () => ee,
    u: () => T
  });
});
e(`api-workspace-2Pl_1qS4`, e => {
  var t = i(`workspace-fetch-AYyZejwq`);
  var a = i(`api-team-error-8THGjQA0`);
  var o = i(`clerk-unsafe-metadata-5QpP7P9I`);
  var s = i(`workspace-mapper-YBrs53te`);
  function c(e) {
    return xt.is(e) && (e.status === 403 || e.status === 404);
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
      tt();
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
    let n = await (0, t.n)(G(`/workspaces`), {
      headers: K(q(e))
    });
    await a.t.assert(n);
    await ft.assert(n);
    let r = await n.json();
    if (!Array.isArray(r)) {
      throw new ft(ft.fromResponse(n).message, {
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
    let n = await (0, t.n)(G(`/workspaces/wallet`), {
      headers: K(q(e))
    });
    await a.t.assert(n);
    let r = await n.json();
    return (0, s.i)(r);
  }
  async function C(e, n) {
    let r = await (0, t.n)(G(`/workspaces/context`), {
      method: `POST`,
      headers: K(q(e)),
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
    await (0, t.n)(G(`/workspaces/context`), {
      method: `DELETE`,
      credentials: undefined
    });
  }
  async function T(e, n, r) {
    let i = K(q(e));
    if (r) {
      Ke(i, r);
    }
    let o = await (0, t.n)(G(`/workspaces/details`), {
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
    let n = await (0, t.n)(G(`/workspaces/capabilities`), {
      headers: K(q(e))
    });
    await a.t.assert(n);
    return E(await n.json());
  }
  async function O(e) {
    let n = await (0, t.n)(G(`/workspaces/admin-capabilities`), {
      headers: K(q(e))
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
    let r = await (0, t.n)(G(`/workspaces/admin-capabilities`), {
      method: `PUT`,
      headers: K(q(e)),
      body: JSON.stringify(n)
    });
    await a.t.assert(r);
  }
  async function A(e) {
    let n = await (0, t.n)(G(`/workspaces/wallet/auto-top-up`), {
      headers: K(q(e))
    });
    await a.t.assert(n);
    return y(await n.json());
  }
  async function j(e, n) {
    let r = G(`/workspaces/wallet/auto-top-up/invoices`);
    if (n != null && n.size) {
      r.searchParams.set(`size`, n.size.toString());
    }
    if (n != null && n.cursor) {
      r.searchParams.set(`cursor`, n.cursor.toString());
    }
    let i = await (0, t.n)(r, {
      headers: K(q(e))
    });
    await a.t.assert(i);
    return i.json();
  }
  async function M(e, n) {
    let r = await (0, t.n)(G(`/workspaces/wallet/auto-top-up/dry-run`), {
      method: `POST`,
      headers: K(q(e)),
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
  async function N(e, n) {
    var r;
    var i;
    re();
    let o = await (0, t.n)(G(`/workspaces/wallet/auto-top-up`), {
      method: `POST`,
      headers: K(q(e)),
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
  async function P(e) {
    let n = await (0, t.n)(G(`/workspaces/wallet/auto-top-up/disable`), {
      method: `POST`,
      headers: K(q(e))
    });
    await a.t.assert(n);
  }
  async function F(e) {
    var n;
    re();
    let r = await (0, t.n)(G(`/workspaces/wallet/auto-top-up/retry-payment`), {
      method: `POST`,
      headers: K(q(e))
    });
    await a.t.assert(r);
    let i = await r.json();
    return {
      chargeSucceeded: i.charge_succeeded,
      hostedInvoiceUrl: (n = i.hosted_invoice_url) == null ? null : n
    };
  }
  function I() {
    return (I = n(() => {
      ne();
      t.t();
      a.n();
      tt();
      v();
      s.t();
    }))();
  }
  r(e, {
    _: () => l,
    a: () => j,
    c: () => A,
    d: () => x,
    f: () => I,
    g: () => u,
    h: () => k,
    i: () => N,
    l: () => T,
    m: () => C,
    n: () => P,
    o: () => D,
    p: () => F,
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
    return Y(e).concat([`details`]);
  }
  function i(e) {
    return Y(e).concat([`list`]);
  }
  function a(e) {
    return Y(e).concat([`wallet`]);
  }
  function o(e) {
    return Y(e).concat([`admin-capabilities`]);
  }
  function s(e) {
    return Y(e).concat([`access-capabilities`]);
  }
  function c(e, t) {
    return Y(e).concat([`project-creation-policy`, t]);
  }
  function l(e) {
    return Y(e).concat([`overdue-invoice`]);
  }
  function u(e, t, n) {
    return l(e).concat([t, n == null ? undefined : n]);
  }
  async function d(e) {
    await nt().invalidateQueries({
      queryKey: Y(e)
    });
  }
  function f() {
    return (f = n(() => {
      Qe();
      Tt();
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
    let c = G(`/subscriptions/v2/compare?${s.toString()}`);
    let l = await fetch(c, {
      headers: n ? q(n) : at()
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
      tt();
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
    return Y(e).concat(`wallet`, `auto-top-up`);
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
      queryFn: () => st(t, e => (0, a.d)(e)),
      retryOnMount: true,
      refetchOnMount: `always`,
      refetchOnWindowFocus: e => vt(e, B)
    });
  }
  function T(e, t, n, r, i) {
    return w({
      queryKey: n === undefined ? Y(e) : k(e, n, r),
      queryFn: async ({
        signal: e
      }) => {
        if (i != null && i.fresh) {
          let n = await ht(() => t({
            skipCache: true
          }));
          if (!n) {
            throw Error(`No auth token`);
          }
          return (0, a.l)(n, e);
        }
        return st(t, t => (0, a.l)(t, e));
      },
      ...((i == null ? undefined : i.fresh) && {
        staleTime: 0,
        refetchOnMount: `always`
      }),
      retryOnMount: true,
      refetchOnWindowFocus: e => vt(e, B)
    });
  }
  function k(e, t, n) {
    let r = [...Y(e), `session-authority`, t];
    if (n === undefined) {
      return r;
    } else {
      return [...r, `authority-revision`, n];
    }
  }
  function A(e, t) {
    return w({
      queryKey: (0, c.r)(e),
      queryFn: () => st(t, e => (0, a.o)(e))
    });
  }
  function j(e, t, n = false) {
    return [...be, e, t, n];
  }
  function M(e, t, n, r = false) {
    return w({
      queryKey: j(t, n, r),
      queryFn: async () => p(t, n, await e(), r)
    });
  }
  function N(e, t) {
    return w({
      queryKey: (0, c.l)(e),
      queryFn: () => st(t, e => (0, a.u)(e)),
      refetchInterval: e => ut(e, 60000),
      retryOnMount: true,
      refetchOnMount: true,
      refetchOnWindowFocus: e => vt(e, B)
    });
  }
  async function I(e, t) {
    return nt().fetchQuery({
      staleTime: 0,
      ...N(e, t)
    });
  }
  function te(e, t) {
    return w({
      queryKey: y(e),
      queryFn: () => st(t, e => (0, a.c)(e))
    });
  }
  function ne() {
    var e;
    let t = ((e = s().user) == null ? undefined : e.id) || ``;
    let n = O();
    return m({
      ...C(t, n.getToken),
      enabled: !!t
    });
  }
  function re(e) {
    var t;
    var n;
    var r;
    var i;
    let a = O();
    let o = (t = (n = (r = s().user) == null ? undefined : r.id) == null ? qe() : n) == null ? `` : t;
    let c = e == null ? undefined : e.authorityScope;
    let l = c === undefined ? o : (i = c.ownerId) == null ? `` : i;
    let u = c == null ? undefined : c.sessionId;
    let d = (0, _e.useRef)(undefined);
    let f = m({
      enabled: (e == null ? undefined : e.enabled) !== false && !!l && (c === undefined || !!u),
      ...T(l, _(a.getToken, {
        fresh: e == null ? undefined : e.fresh,
        getFallbackToken: Ye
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
  function ie(e = true) {
    var t;
    var n;
    let r = O();
    let i = (t = (n = s().user) == null ? undefined : n.id) == null ? `` : t;
    let a = (0, _e.useRef)(undefined);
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
  function R() {
    var e;
    let {
      isSignedIn: n
    } = O();
    let {
      data: r
    } = le();
    return n === true && (0, t.i)((e = r == null ? undefined : r.plan_type) == null ? `` : e);
  }
  function ae() {
    let {
      data: e
    } = re();
    return e != null && !!e.isOwner || e != null && !!e.isAdmin;
  }
  function oe() {
    let {
      data: e
    } = re();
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
  function se(e = true) {
    var t;
    let n = ((t = s().user) == null ? undefined : t.id) || ``;
    let r = O();
    return m({
      enabled: !!n && e,
      placeholderData: l,
      ...N(n, r.getToken)
    });
  }
  function ce(e = true) {
    var t;
    var n;
    let r = (t = (n = s().user) == null ? undefined : n.id) == null ? `` : t;
    let i = O();
    return m({
      enabled: !!r && e,
      queryKey: (0, c.i)(r),
      queryFn: () => st(i.getToken, e => (0, a.s)(e))
    });
  }
  function ue() {
    var e;
    var t;
    let n = O();
    let r = (e = (t = s().user) == null ? undefined : t.id) == null ? `` : e;
    let i = D();
    let l = Ot();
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
        ve.error(u({
          id: `EaEo2m`
        }));
      }
    });
  }
  function de(e = true) {
    var t;
    var n;
    let r = (t = (n = s().user) == null ? undefined : n.id) == null ? `` : t;
    let i = O();
    return m({
      enabled: !!r && e,
      ...te(r, i.getToken)
    });
  }
  function fe(e) {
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
  function pe() {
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
  function me() {
    let e = O();
    return o({
      mutationFn: async t => {
        let n = await e.getToken();
        return (0, a.r)(n, t);
      }
    });
  }
  function he() {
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
  function ge() {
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
  var _e;
  var B;
  var be;
  function V() {
    return (V = n(() => {
      L();
      t.t();
      g();
      Qe();
      rt();
      yt();
      Et();
      it();
      Xe();
      P();
      b();
      h();
      ee();
      u();
      F();
      _e = z();
      ye();
      Tt();
      a.f();
      c.t();
      B = 10000;
      be = [`compare-v2`];
    }))();
  }
  r(e, {
    C: () => N,
    S: () => T,
    _: () => de,
    a: () => he,
    b: () => _,
    c: () => ae,
    d: () => ie,
    f: () => ce,
    g: () => fe,
    h: () => me,
    i: () => V,
    l: () => ge,
    m: () => oe,
    n: () => M,
    o: () => pe,
    p: () => re,
    r: () => I,
    s: () => R,
    t: () => be,
    u: () => ue,
    v: () => se,
    w: () => C,
    x: () => k,
    y: () => ne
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
    J({
      event_type: `grace_period_polling_finished`,
      event_properties: {
        env: W,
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
      let [p, g] = await Ae(e.fetchQuery({
        ...(0, l.S)(t, n),
        staleTime: 0
      }));
      if (r.aborted) {
        return `aborted`;
      }
      if (g === null && !Dt(p)) {
        f(`cleared`, i, o);
        await (0, u.n)(t);
        (0, c.n)();
        return `cleared`;
      }
      await Ae((0, d.n)(m, r));
    }
    return `aborted`;
  }
  var m;
  var h;
  function g() {
    return (g = n(() => {
      l.i();
      u.t();
      bt();
      Je();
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
      Xe();
      P();
      F();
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
    ve.error(r._({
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
    } = le();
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
          ve.info(e);
        }
      }, [u]),
      onDone: (0, k.useCallback)(e => {
        g(false);
        f(false);
        if (u) {
          if (e === `success`) {
            ve.success(r({
              id: `4Q04MF`
            }));
          } else {
            ve.warning(r({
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
      L();
      a.f();
      o.n();
      Xe();
      P();
      k = z();
      ye();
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
    } = le();
    let a = (0, t.t)(i);
    let {
      tryCharge: s,
      isLoading: c,
      statusMessage: d
    } = (0, o.n)();
    let f = !!i && oe(i) && ie(i);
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
    return <a.t side={`top`} sideOffset={4} zIndex={`1000000`} contentClassName={`!p-0 !bg-transparent !border-none !shadow-none !rounded-none`} content={<_Component4 />} trigger={<Component13 className={`flex items-center cursor-pointer`}><Ge className={`size-3.5 text-icon-warning`} /></Component13>} />;
  }
  var l;
  var u;
  function d() {
    return (d = n(() => {
      L();
      t.r();
      a.n();
      Ne();
      P();
      We();
      l = be();
      o.t();
      u = ge();
    }))();
  }
  r(e, {
    n: () => _Component4,
    r: () => d,
    t: () => c
  });
});
e(`responsive-tooltip-G5d33gSI`, e => {
  function _Component7({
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
    let A = _t();
    let [j, N] = (0, c.useState)(false);
    let P = w == null ? j : w;
    let [F, I] = (0, c.useState)(!O);
    let ee = (0, c.useId)();
    let te = (0, c.useRef)(false);
    (0, c.useLayoutEffect)(() => {
      var e;
      if (F && te.current) {
        te.current = false;
        if ((e = document.querySelector(`[${u}="${CSS.escape(ee)}"]`)) != null) {
          e.focus();
        }
      }
    }, [F, ee]);
    let ne = e => {
      if (w === undefined) {
        N(e);
      }
      if (C != null) {
        C(e);
      }
    };
    const Component14 = `button`;
    let re = n == null ? <Component14 type={`button`} className={b}>{v}</Component14> : n;
    let L = O ? <_Component5 u={ee}>{re}</_Component5> : re;
    let ie = typeof e == `function` ? e(() => {
      if (w === undefined) {
        N(false);
      }
      if (C != null) {
        C(false);
      }
    }) : e;
    let R = f == null ? (0, s.default)(`border-none bg-neutral-surface border`, `overflow-hidden shadow-2xl shadow-black-30`, `whitespace-pre-wrap text-center`, d && `max-w-100`) : f;
    if (!A && !F && !P) {
      return <_Component5 onPointerEnter={() => I(true)} onFocus={() => {
        te.current = true;
        I(true);
      }}>{L}</_Component5>;
    }
    if (A) {
      if (x) {
        return <l.Fragment>{L}</l.Fragment>;
      }
      let {
        side: e,
        align: n
      } = Oe(t);
      const Component15 = `div`;
      return <_Component0 modal={true} open={P} onOpenChange={ne}><_Component6 asChild={true}>{L}</_Component6>{T && <_ virtualRef={T} />}<_Component9><_Component8 side={e} align={n} sideOffset={m} collisionPadding={h} className={pt(`z-100000`, S ? `` : Fe(false, ``), o)}><Component15 className={S ? `` : R}>{ie}</Component15><_Component7 arrow={D} withArrow={E} /></_Component8></_Component9></_Component0>;
    }
    return <Re isDisabled={x} isOpen={P} tooltip={ie} offset={m} placement={t} className={r} onOpenChange={ne} withArrow={E} arrow={D}>{L}</Re>;
  }
  var s;
  var c;
  var l;
  var u;
  function d() {
    return (d = n(() => {
      lt();
      ke();
      ct();
      Ie();
      P();
      te();
      s = t(j());
      x();
      c = z();
      l = ge();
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
    return Ve(o[n], r && s[r], i && l[i], a && c[a], d && u[d], f && `truncate`, ...t);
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
  function _Component10({
    className: e,
    color: t = `brand`,
    size: n = `small`,
    style: r,
    ...i
  }) {
    return <_Component1 style={typeof r == `function` ? e => ({
      ...Le(t),
      ...r(e)
    }) : {
      ...Le(t),
      ...r
    }} className={t => Ve(`q-switch`, c[n], typeof e == `function` ? e(t) : e)} {...i}><Mt className={`q-switch-thumb`} /></_Component1>;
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
    let g = <_Component10 color={o} size={c} {...f} />;
    const Component16 = `span`;
    let _ = <Component16 className={`q-switch-label-text`}><t.t as={`span`} variant={d[i]} color={`primary`} className={`q-switch-label-title`}>{m == null ? e : m}</t.t>{n ? <t.t as={`span`} variant={`label-sm-regular`} color={`tertiary`} className={`q-switch-label-description`}>{n}</t.t> : null}</Component16>;
    const Component17 = `label`;
    return <Component17 className={Ve(`q-switch-label`, l[r], u[i], p)} {...h}>{r === `left` ? g : _}{r === `left` ? _ : g}</Component17>;
  }
  var s;
  var c;
  var l;
  var u;
  var d;
  function f() {
    return (f = n(() => {
      kt();
      At();
      t.n();
      ze();
      s = ge();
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
    t: () => _Component10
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
      Se();
      i = e => /^(accent|body|caption|display|headline|label|mono|title)-.+$/.test(e);
      a = e => /^[a-z]+(-[a-z]+)*$/.test(e);
      o = he({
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
e(`tooltip-ea7xULmD`, e => {
  function t(e) {
    return <Gt {...e} />;
  }
  function i({
    delay: e,
    closeDelay: t,
    hoverable: n = false,
    children: r,
    ...i
  }) {
    return <Ht disableHoverablePopup={!n} {...i}><l.Provider value={{
        delay: e,
        closeDelay: t
      }}>{r}</l.Provider></Ht>;
  }
  function a({
    className: e,
    delay: t,
    closeDelay: n,
    ...r
  }) {
    let i = (0, s.useContext)(l);
    return <Ft className={e} delay={t == null ? i.delay : t} closeDelay={n == null ? i.closeDelay : n} {...r} />;
  }
  function o({
    className: e,
    positionerClassName: t,
    positionerStyle: n,
    anchor: r,
    side: i = `top`,
    align: a = `center`,
    sideOffset: o = 6,
    alignOffset: s,
    collisionPadding: l = 8,
    container: u,
    arrow: d = false,
    keepMounted: f,
    children: p,
    ...m
  }) {
    return <Rt container={u} keepMounted={f}><Wt className={Ve(`q-tooltip-positioner`, t)} style={n} anchor={r} side={i} align={a} sideOffset={o} alignOffset={s} collisionPadding={l}><Nt role={`tooltip`} className={Ve(`q-tooltip`, e)} {...m}>{p}{d ? <Ut className={`q-tooltip-arrow`} /> : null}</Nt></Wt></Rt>;
  }
  var s;
  var c;
  var l;
  var u;
  function d() {
    return (d = n(() => {
      s = z();
      Bt();
      zt();
      It();
      Kt();
      Pt();
      Vt();
      Lt();
      c = ge();
      l = (0, s.createContext)({});
      u = {
        Provider: t,
        Root: i,
        Trigger: a,
        Content: o
      };
    }))();
  }
  r(e, {
    n: () => d,
    t: () => u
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
    let E = <Component21 {...x} data-slot={`composer-switch-chip`} data-checked={r ? `` : undefined} data-disabled={i ? `` : undefined} className={(0, a.t)(`flex h-8 shrink-0 items-center justify-center gap-1 rounded-q-200 bg-q-transparent-light-05 hover:bg-q-transparent-light-10`, l === `chip` && `cursor-pointer`, i && `cursor-not-allowed opacity-60 hover:bg-q-transparent-light-05`, S ? `border border-transparent px-3 py-2.5 text-fnf-studio-ui-chip-brand` : `px-2 py-1 [&_svg]:size-4`, c === `brand` && `text-q-brand-primary`, c === `neutral` && `text-(--fnf-studio-ui-legacy-chip-text)`, b)} onClick={w}>{m && <o.t.Root delay={0}><o.t.Trigger render={<Component18 type={`button`} aria-label={m.label} className={`flex shrink-0 text-(--fnf-studio-ui-color-icon-muted) outline-none hover:text-q-icon-primary focus-visible:text-q-icon-primary`} />}><Ue className={`size-4`} /></o.t.Trigger><o.t.Content side={`top`} sideOffset={8} className={(0, a.t)(`max-w-none rounded-q-200 border border-(--fnf-studio-ui-legacy-tooltip-edge) bg-(--fnf-studio-ui-legacy-tooltip-fill) px-2 py-1 text-(--fnf-studio-ui-legacy-tooltip-text) shadow-(--fnf-studio-ui-legacy-tooltip-shadow) will-change-auto`, `max-w-60`)}>{m.content}</o.t.Content></o.t.Root>}{c === `brand` ? e : <Component19 className={(0, a.t)(`whitespace-nowrap`, c === "default" && `px-1 text-fnf-studio-ui-chip-label`)}>{e}</Component19>}{p && !g ? <o.t.Root delay={0}><o.t.Trigger render={<Component20 className={`relative flex items-center`} />}>{C}</o.t.Trigger><o.t.Content side={`top`} sideOffset={8} className={T}>{p}</o.t.Content></o.t.Root> : C}</Component21>;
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
      He();
      t.r();
      o.n();
      a.n();
      c();
      u = ge();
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
  function _Component12({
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
        return <_Component11 className={(0, w.default)(h, j)} onTry={e} tryFromSwitch={!!E} />;
      }
      let M = {
        params: _,
        status: g,
        batchSizeRestriction: O
      };
      let N = f && O ? f : undefined;
      let P = N == null ? (n = p.find(e => e.when(M))) == null ? undefined : n.content : N;
      let F = u !== `can-be-unlimited` && g.areLimitedSettingsSelected;
      let I = (u === `always` || A && !F) && v;
      return <S className={(0, w.default)(m, j)} checked={I} onToggle={() => {
        if (u === `always` || A && !F) {
          y(!v);
        } else if (u === `can-be-unlimited-and-settings-or-upsell` && !A) {
          g.dispatchUpsale();
        } else {
          b();
        }
      }} tooltip={P == null ? d : P} gracePeriod={g.isGracePeriodActive && g.hasUnlim} />;
    };
  }
  function _Component11({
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
      })} checked={t} disabled={i} tooltip={i ? <s.n isToggle={true} /> : <_Component12 variant={r} />} legacyTooltipOnChip={i} legacyBareTooltip={i} legacyTooltipEndMargin={true} onChange={n} />;
    } else {
      const Component48 = `button`;
      const Component49 = `div`;
      return <Component49 className={e}><M id={`NIuIk1`} /><c.t content={<_Component12 variant={r} />}><Component48 type={`button`} className={`relative flex items-center`}><o.t onChange={n} checked={t} size={`sm`} /></Component48></c.t></Component49>;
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
      P();
      w = t(j());
      T = ge();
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
      ce();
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
            if (!o.includes(t.job_set_type) || !se(t, e.workspaceType, (n = e.nowMs) == null ? null : n)) {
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
e(`kling-o1-unlimited-config-YXZauhQo`, e => {
  var t = i(`batch-quality-unlimited-cta-i-o0EfH8`);
  var a = i(`builder-qs_tXeTH`);
  var o = i(`reason-registry-4ZFgliQc`);
  var s = i(`registry-UFBZ8Dz9`);
  var c;
  var l;
  var u;
  var d;
  function f() {
    return (f = n(() => {
      t.r();
      a.n();
      o.n();
      s.t();
      c = [`ultimate`, `creator`];
      l = new Date(Date.UTC(2025, 11, 22, 0, 0, 0));
      u = (0, t.t)({
        surface: `pill-start`,
        getExtraClassName: e => e.className,
        toggle: `can-be-unlimited-and-settings`,
        tooltip: `runs-standard-queue`
      });
      d = (0, a.t)().fromWsConfig(`kling-o1`).withAnalytics(`kling-o1-unlim-cta`, `access-unlimited-klingO1`).withCTA({
        featureName: `KlingO1`,
        featureNameMsg: {
          id: `Cmwtpo`
        },
        getChangeSettingsMessage: (0, t.n)(),
        customCTARenderer: u
      }).build();
      s.n.register(d, `klingO1`);
      o.r.register(d);
    }))();
  }
  r(e, {
    i: () => d,
    n: () => c,
    r: () => f,
    t: () => l
  });
});
e(`unlimited-config-Lepk1A7W`, e => {
  var t = i(`builder-qs_tXeTH`);
  var a = i(`reason-registry-4ZFgliQc`);
  var o = i(`registry-UFBZ8Dz9`);
  var s;
  var c;
  function l() {
    return (l = n(() => {
      t.n();
      a.n();
      o.t();
      s = [`ultimate`, `creator`, `team`];
      c = (0, t.t)().fromWsConfig(`wan2_6`, {
        getResolution: e => e.quality,
        getDuration: e => Number(e.duration)
      }).withAnalytics(`video-wan2.6-cta`, `access-unlimited-wan-2.6`).withCTA({
        featureName: `Wan 2.6`,
        getChangeSettingsMessage: () => ({
          id: `IJnJIV`
        })
      }).build();
      o.n.register(c, `Default`);
      a.r.register(c);
    }))();
  }
  r(e, {
    n: () => l,
    r: () => c,
    t: () => s
  });
});
e(`use-deadline-window-abWkODIY`, e => {
  function t(e, t = null) {
    let n = [...e, t];
    let r = et(n);
    if (r.status === `ready`) {
      return n.some(e => e !== null && r.nowMs < e);
    } else {
      return t !== null;
    }
  }
  function i() {
    return (i = n(() => {
      Ze();
    }))();
  }
  r(e, {
    n: () => t,
    t: () => i
  });
});
e(`unlimited-Q7nVAJTC`, e => {
  var t = i(`use-deadline-window-abWkODIY`);
  function a(e, n) {
    let {
      data: r,
      isLoading: i
    } = le();
    let a = (0, t.n)([c.getTime()]);
    let l = !!r && !!ue(r) && !!a;
    let u = e !== `infinite_talk`;
    let d = (0, o.useMemo)(() => r && r.workspace_type === `private` && s.includes(r.plan_type) && l, [l, r]);
    return {
      hasUnlim: (0, o.useMemo)(() => d && !u && n === `low`, [u, d, n]),
      isPromotionAvailable: l,
      areLimitedSettingsSelected: u,
      user: r,
      canBeUnlimited: d,
      shouldUpgrade: (0, o.useMemo)(() => !i && (!r || r && [`free`, `basic`, `pro`].includes(r.plan_type)), [i, r]),
      isUserLoading: i
    };
  }
  var o;
  var s;
  var c;
  function l() {
    return (l = n(() => {
      t.t();
      L();
      o = z();
      s = [`ultimate`, `creator`, `plus`, `ultra`, `secret`];
      c = new Date(Date.UTC(2025, 8, 21, 0, 0, 0));
    }))();
  }
  r(e, {
    i: () => a,
    n: () => s,
    r: () => l,
    t: () => c
  });
});
e(`pricing-msgs-gh6Ox7wS`, e => {
  var t;
  function i() {
    return (i = n(() => {
      t = {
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
  r(e, {
    n: () => i,
    t: () => t
  });
});
var qt = i(`kling-o1-unlimited-config-YXZauhQo`);
var Jt = i(`unlimited-config-Lepk1A7W`);
var Yt = i(`unlimited-Q7nVAJTC`);
var X = i(`pricing-msgs-gh6Ox7wS`);
var Xt;
function Zt() {
  return (Zt = n(() => {
    Xt = [`pro`, `ultimate`, `creator`];
  }))();
}
var Qt;
function $t() {
  return ($t = n(() => {
    Qt = [`pro`, `ultimate`, `creator`, `plus`, `ultra`];
    new Date(Date.UTC(2026, 7, 28, 0, 0, 0));
    new Date(Date.UTC(2025, 11, 1, 0, 0, 0));
  }))();
}
var Z;
function en() {
  return (en = n(() => {
    I();
    Z = {
      nanoBanana: () => c._({
        id: `q24Msh`
      }),
      seedream: () => c._({
        id: `Jria3U`
      }),
      seedream4_5_creator: () => c._({
        id: `_H32z6`
      }),
      seedream4_5_ultimate: () => c._({
        id: `_H32z6`
      }),
      infiniteTalk: () => c._({
        id: `8kv2IB`
      })
    };
  }))();
}
var tn;
function nn() {
  return (nn = n(() => {
    tn = [`ultimate`, `creator`, `plus`, `ultra`, `secret`];
    new Date(Date.UTC(2026, 8, 16, 0, 0, 0));
    new Date(Date.UTC(2025, 11, 12, 0, 0, 0));
  }))();
}
function rn(e, t, n = true) {
  let r = e.text.toLowerCase();
  let i = [...(e.badges || [])];
  let a = e.tooltip || ``;
  let o = e.status;
  let s = false;
  let c = {
    featureText: e.text,
    featureLower: r,
    planType: t,
    isAnnual: n,
    addBadge: (e, t) => {
      if (!i.some(t => t.label === e)) {
        i.push({
          label: e,
          color: t,
          labelMsg: X.t[e]
        });
      }
    },
    setTooltip: e => {
      a = e;
    },
    setStatus: e => {
      o = e;
    },
    hide: () => {
      s = true;
    }
  };
  for (let i of an) {
    if (i.match(e.text, r, t, n)) {
      i.process(c);
    }
  }
  if (s) {
    return null;
  } else if (e.status === `excluded`) {
    return e;
  } else {
    return {
      ...e,
      status: o,
      tooltip: a || undefined,
      tooltipMsg: a === (e.tooltip || ``) ? e.tooltipMsg : undefined,
      badges: i.length > 0 ? i : undefined
    };
  }
}
var Q;
var an;
function on() {
  return (on = n(() => {
    ae();
    $t();
    en();
    Zt();
    nn();
    qt.r();
    Jt.n();
    Yt.r();
    I();
    X.n();
    Q = {
      klingMotionControl: () => c._({
        id: `qyzHhx`
      }),
      imageGenerations: e => {
        let t = [`creator`, `ultimate`, `ultra`, `plus`, `team`].includes(e) ? `Nano Banana Pro (1K/2K), Nano Banana` : `Nano Banana`;
        return c._({
          id: `4sO3HM`
        }) + c._({
          id: `M1eKzC`,
          values: {
            nanoBananaProText: t
          }
        }) + c._({
          id: `9zPbrr`
        });
      },
      flux2Pro: e => {
        let t = R(e, `pro`) ? `1K` : `1K/2K`;
        return c._({
          id: `BJN0Vg`,
          values: {
            resolution: t
          }
        }) + c._({
          id: `9zPbrr`
        });
      },
      flux2Flex: () => c._({
        id: `YJMcvt`
      }),
      zImage: () => c._({
        id: `BoZhld`
      }) + c._({
        id: `9zPbrr`
      }),
      nanoBananaPro: e => R(e, `ultimate`) ? c._({
        id: `CqyyQf`
      }) + c._({
        id: `9zPbrr`
      }) : R(e, `creator`) || e === `team` ? c._({
        id: `EGaiYH`
      }) + c._({
        id: `mDr-go`
      }) + c._({
        id: `Cox072`
      }) : ``,
      klingO1Video: () => c._({
        id: `LPq2W0`
      }) + c._({
        id: `aIvOWc`
      }),
      kling26: () => c._({
        id: `hNeY4r`
      }) + c._({
        id: `aIvOWc`
      }),
      seedance: () => c._({
        id: `LGG9KV`
      }),
      minimaxHailuo: () => c._({
        id: `5zrvG9`
      }),
      wan25: () => c._({
        id: `xhQdht`
      }),
      wan26: e => {
        let t = R(e, `ultimate`) ? c._({
          id: `ySGgpi`
        }) : e === `team` ? c._({
          id: `oAwmVw`
        }) : c._({
          id: `FJxjyP`
        });
        return c._({
          id: `puWqVG`
        }) + c._({
          id: `oDrlwI`,
          values: {
            concurrent: t
          }
        });
      },
      veo31Fast: () => c._({
        id: `RenMlj`
      }),
      googleVeo3: () => c._({
        id: `usOGZc`
      }),
      accessToSelectedModels: () => c._({
        id: `ZH3Cy6`
      }),
      accessToAllModels: () => c._({
        id: `6Btl9j`
      }),
      concurrent: (e, t, n) => c._({
        id: `8-p4UI`,
        values: {
          video: e,
          image: t,
          character: n
        }
      }),
      accessToAllFeatures: () => c._({
        id: `GM-_-X`
      }),
      earlyAccess: () => c._({
        id: `j7TW4Q`
      }),
      discountExtraCredits: () => c._({
        id: `YGEs7v`
      }),
      creativeBoards: () => c._({
        id: `6bl4Dt`
      }),
      ugcFactory: () => c._({
        id: `LitMFu`
      })
    };
    an = [{
      match: (e, t, n) => R(n, `creator`) && e.includes(`Creative Boards`),
      process: ({
        addBadge: e,
        setTooltip: t
      }) => {
        e(c._({
          id: `_Ltc_k`
        }));
        t(Q.creativeBoards());
      }
    }, {
      match: (e, t) => t.includes(`kling motion control`),
      process: ({
        addBadge: e,
        setTooltip: t
      }) => {
        e(c._({
          id: `4vqFF-`
        }));
        t(Q.klingMotionControl());
      }
    }, {
      match: (e, t, n) => R(n, `creator`) && e.includes(`Extra Credits`),
      process: ({
        addBadge: e,
        setTooltip: t
      }) => {
        e(c._({
          id: `_Ltc_k`
        }));
        t(Q.discountExtraCredits());
      }
    }, {
      match: (e, t) => t.includes(`image generation`),
      process: ({
        planType: e,
        addBadge: t,
        setTooltip: n
      }) => {
        t(c._({
          id: `qY8Ffo`
        }));
        n(Q.imageGenerations(e));
      }
    }, {
      match: (e, t) => t.includes(`flux.2 pro`),
      process: ({
        planType: e,
        addBadge: t,
        setTooltip: n
      }) => {
        if (R(e, `pro`)) {
          t(`1K`, `#ffffff1a`);
        } else {
          t(`2K`, `#ffffff1a`);
        }
        t(c._({
          id: `qY8Ffo`
        }), `primary`);
        n(Q.flux2Pro(e));
      }
    }, {
      match: (e, t) => t.includes(`flux.2 flex`),
      process: ({
        addBadge: e,
        setTooltip: t
      }) => {
        e(`2K`, `#ffffff1a`);
        e(`UNLIMITED`, `primary`);
        t(Q.flux2Flex());
      }
    }, {
      match: (e, t) => t.includes(`google veo3`) || t.includes(`google veo 3`),
      process: ({
        addBadge: e,
        setTooltip: t
      }) => {
        e(c._({
          id: `qX0k_R`
        }));
        t(Q.googleVeo3());
      }
    }, {
      match: (e, t) => t.includes(`z-image`),
      process: ({
        setTooltip: e
      }) => {
        e(Q.zImage());
      }
    }, {
      match: (e, t, n) => t.includes(`nano banana`) && !t.includes(`pro`) && Qt.concat([`team`]).includes(n),
      process: ({
        addBadge: e,
        setTooltip: t
      }) => {
        e(c._({
          id: `qY8Ffo`
        }));
        t(Z.nanoBanana());
      }
    }, {
      match: (e, t, n) => t.includes(`nano banana pro`) && !R(n, `pro`),
      process: ({
        planType: e,
        addBadge: t,
        setTooltip: n
      }) => {
        if (R(e, `creator`)) {
          t(`4K`, `#fff`);
        }
        if (R(e, `ultimate`)) {
          t(`2K`, `#ffffff1a`);
        }
        t(c._({
          id: `qY8Ffo`
        }), `warning`);
        n(Q.nanoBananaPro(e));
      }
    }, {
      match: (e, t, n) => R(n, `pro`) && t.includes(`seedream 4.0`),
      process: ({
        addBadge: e,
        setTooltip: t
      }) => {
        e(c._({
          id: `qY8Ffo`
        }));
        t(Z.seedream());
      }
    }, {
      match: (e, t, n) => R(n, `pro`) && t.includes(`seedream 4.5`),
      process: ({
        addBadge: e,
        setTooltip: t
      }) => {
        e(c._({
          id: `qY8Ffo`
        }));
        t(Z.seedream4_5_creator());
      }
    }, {
      match: (e, t, n) => R(n, `creator`) && t.includes(`seedream 4.0`),
      process: ({
        addBadge: e,
        setTooltip: t
      }) => {
        e(`4K`, `#fff`);
        e(c._({
          id: `qY8Ffo`
        }));
        t(Z.seedream());
      }
    }, {
      match: (e, t, n) => R(n, `creator`) && t.includes(`seedream 4.5`),
      process: ({
        addBadge: e,
        setTooltip: t
      }) => {
        e(`4K`, `#fff`);
        e(c._({
          id: `qY8Ffo`
        }));
        t(Z.seedream4_5_creator());
      }
    }, {
      match: (e, t, n) => R(n, `ultimate`) && t.includes(`seedream 4.0`),
      process: ({
        addBadge: e,
        setTooltip: t
      }) => {
        e(`4K`, `#fff`);
        e(c._({
          id: `qY8Ffo`
        }));
        t(Z.seedream());
      }
    }, {
      match: (e, t, n) => R(n, `ultimate`) && t.includes(`seedream 4.5`),
      process: ({
        addBadge: e,
        setTooltip: t
      }) => {
        e(`4K`, `#fff`);
        e(c._({
          id: `qY8Ffo`
        }));
        t(Z.seedream4_5_ultimate());
      }
    }, {
      match: (e, t, n) => tn.concat([`team`]).includes(n) && ![`pro`, `creator`, `ultimate`, `ultra`, `plus`].includes(n) && (t.includes(`seedream 4.0`) || t.includes(`seedream 4.5`)),
      process: ({
        addBadge: e,
        setTooltip: t
      }) => {
        e(c._({
          id: `qY8Ffo`
        }));
        t(Z.seedream());
      }
    }, {
      match: (e, t, n) => [`pro`, `creator`, `ultimate`, `ultra`, `plus`].includes(n) && e.includes(`Seedance Pro`) && !e.includes(`Video Models`),
      process: ({
        addBadge: e,
        setTooltip: t
      }) => {
        e(`UNLIMITED`);
        t(c._({
          id: `81e0HZ`
        }));
      }
    }, {
      match: (e, t, n) => Xt.includes(n) && e.includes(`Draw To Video`) && !e.includes(`Video Models`),
      process: ({
        addBadge: e,
        setTooltip: t
      }) => {
        e(`UNLIMITED`);
        t(c._({
          id: `7swr1M`
        }));
      }
    }, {
      match: (e, t, n) => qt.n.concat([`team`]).includes(n) && e.includes(`Kling O1`) && !e.includes(`Video Models`) && !e.includes(`Image`),
      process: ({
        addBadge: e,
        setTooltip: t
      }) => {
        e(`UNLIMITED`);
        t(Q.klingO1Video());
      }
    }, {
      match: e => e.includes(`Kling 2.6`) && !e.includes(`Video Models`),
      process: ({
        addBadge: e,
        setTooltip: t
      }) => {
        e(`UNLIMITED`);
        t(Q.kling26());
      }
    }, {
      match: (e, t, n) => Jt.t.concat([`team`]).includes(n) && e.includes(`Wan 2.6`) && !e.includes(`Video Models`),
      process: ({
        planType: e,
        addBadge: t,
        setTooltip: n
      }) => {
        t(`UNLIMITED`);
        n(Q.wan26(e));
      }
    }, {
      match: (e, t, n) => !R(n, `lite`) && t.includes(`seedance`) && !t.includes(`pro`) && !e.includes(`Video Models`),
      process: ({
        addBadge: e,
        setTooltip: t
      }) => {
        e(`UNLIMITED`);
        t(Q.seedance());
      }
    }, {
      match: (e, t) => (t.includes(`minimax hailuo 2.3`) || t.includes(`minimax hailuo`)) && !e.includes(`Video Models`),
      process: ({
        addBadge: e,
        setTooltip: t
      }) => {
        e(`UNLIMITED`);
        t(Q.minimaxHailuo());
      }
    }, {
      match: (e, t) => t.includes(`wan 2.5`) && !e.includes(`Video Models`),
      process: ({
        addBadge: e,
        setTooltip: t
      }) => {
        e(`UNLIMITED`);
        t(Q.wan25());
      }
    }, {
      match: (e, t) => (t.includes(`veo3.1 fast`) || t.includes(`veo 3.1 fast`)) && !e.includes(`Video Models`),
      process: ({
        addBadge: e,
        setTooltip: t
      }) => {
        e(`UNLIMITED`);
        t(Q.veo31Fast());
      }
    }, {
      match: (e, t, n) => Yt.n.includes(n) && t.includes(`infinitetalk`),
      process: ({
        addBadge: e,
        setTooltip: t
      }) => {
        e(c._({
          id: `rqabn0`
        }));
        t(Z.infiniteTalk());
      }
    }, {
      match: (e, t) => t.includes(`access to selected models`),
      process: ({
        setTooltip: e
      }) => {
        e(Q.accessToSelectedModels());
      }
    }, {
      match: (e, t) => t.includes(`access to all models`),
      process: ({
        setTooltip: e
      }) => {
        e(Q.accessToAllModels());
      }
    }, {
      match: (e, t) => t.includes(`concurrent:`),
      process: ({
        featureText: e,
        setTooltip: t
      }) => {
        let n = e.match(/Video\s*(\d+).*Image\s*(\d+).*Character\s*(\d+)/i);
        if (n) {
          t(Q.concurrent(Number(n[1]), Number(n[2]), Number(n[3])));
        }
      }
    }, {
      match: (e, t) => t.includes(`access to all features`),
      process: ({
        setTooltip: e
      }) => {
        e(Q.accessToAllFeatures());
      }
    }, {
      match: (e, t) => t.includes(`early access`),
      process: ({
        setTooltip: e
      }) => {
        e(Q.earlyAccess());
      }
    }, {
      match: (e, t) => t.includes(`15% off extra credits`),
      process: ({
        addBadge: e,
        setTooltip: t
      }) => {
        e(c._({
          id: `_Ltc_k`
        }));
        t(Q.discountExtraCredits());
      }
    }, {
      match: (e, t) => t.includes(`ugc factory`),
      process: ({
        addBadge: e,
        setTooltip: t
      }) => {
        e(c._({
          id: `CG-Gwr`
        }));
        t(Q.ugcFactory());
      }
    }];
  }))();
}
function sn(e, t) {
  var n;
  let r = un[e] ? e : de(e);
  let i = un[r];
  if (i) {
    return {
      ...i,
      credits: {
        ...i.credits,
        promoItems: (n = i.credits.promoItems) == null ? undefined : n.map(e => ({
          ...e,
          ...(e.prefix != null && X.t[e.prefix] ? {
            prefixMsg: X.t[e.prefix]
          } : {}),
          ...(X.t[e.text] ? {
            textMsg: X.t[e.text]
          } : {})
        }))
      },
      mainFeatures: i.mainFeatures.map(n => n.text !== `One more Unlimited Model` || e === `creator` && t ? rn(n, r, t) : null).filter(e => e !== null),
      everythingOnSection: i.everythingOnSection ? {
        ...i.everythingOnSection,
        features: i.everythingOnSection.features.map(e => rn(e, r, t)).filter(e => e !== null)
      } : undefined,
      unlimitedAccess: {
        ...i.unlimitedAccess,
        features: i.unlimitedAccess.features.map(e => rn(e, r, t)).filter(e => e !== null)
      }
    };
  } else {
    return un.free;
  }
}
var $;
var cn;
var ln;
var un;
function dn() {
  return (dn = n(() => {
    fe();
    on();
    X.n();
    $ = {
      included: (e, t) => {
        var n;
        var r;
        return {
          text: e,
          status: `included`,
          ...t,
          textMsg: (n = t == null ? undefined : t.textMsg) == null ? X.t[e] : n,
          tooltipMsg: (r = t == null ? undefined : t.tooltipMsg) == null ? t != null && t.tooltip ? X.t[t.tooltip] : undefined : r
        };
      },
      excluded: (e, t) => {
        var n;
        var r;
        return {
          text: e,
          status: `excluded`,
          ...t,
          textMsg: (n = t == null ? undefined : t.textMsg) == null ? X.t[e] : n,
          tooltipMsg: (r = t == null ? undefined : t.tooltipMsg) == null ? t != null && t.tooltip ? X.t[t.tooltip] : undefined : r
        };
      },
      limited: (e, t) => {
        var n;
        var r;
        return {
          text: e,
          status: `limited`,
          ...t,
          textMsg: (n = t == null ? undefined : t.textMsg) == null ? X.t[e] : n,
          tooltipMsg: (r = t == null ? undefined : t.tooltipMsg) == null ? t != null && t.tooltip ? X.t[t.tooltip] : undefined : r
        };
      }
    };
    cn = (e, t) => ({
      label: e,
      color: t,
      labelMsg: X.t[e]
    });
    ln = {
      specialDeal: cn(`SPECIAL`, `warning`)
    };
    un = {
      lite: {
        tagline: `Special offer plan with the best pricing`,
        taglineMsg: {
          id: `CFU9YP`
        },
        credits: {
          amount: 40,
          label: `credits per month`,
          tooltip: `~20 Nano Banana Pro images or ~2 Seedance 2.0 videos`,
          tooltipMsg: {
            id: `Q16jNq`
          },
          promoItems: [{
            prefix: `= 20`,
            text: ` Nano Banana Pro`,
            isBold: true
          }, {
            text: ` Seedance 2.0 videos`,
            textMsg: {
              id: `GyDzqs`
            }
          }]
        },
        mainFeatures: [$.included(`Parallel generations: up to 6 Videos, 8 Images`), $.included(`Access to all Seedance models`), $.included(`Access to all models & features`), $.included(`Early access to advanced AI features`), $.included(`Access to unlimited marketplace`), $.excluded(`Lowest cost per credit`)],
        customSections: {
          "seedance-2-0": {
            features: [$.included(`Seedance 2.0`), $.included(`Seedance 2.5`)]
          },
          highlight: {
            features: [$.excluded(`Nano Banana 2`), $.excluded(`Kling 3.0`), $.excluded(`Nano Banana Pro`)]
          }
        },
        unlimitedAccess: {
          title: `UNLIMITED & FREE GENS`,
          titleMsg: {
            id: `VXCv4h`
          },
          features: []
        }
      },
      free: {
        tagline: `Get started with AI content creation`,
        taglineMsg: {
          id: `GYnTZ4`
        },
        credits: {
          amount: 0,
          label: `Limited monthly credits`
        },
        mainFeatures: [$.limited(`Access to selected models only`), $.excluded(`Concurrent generations`), $.excluded(`Access to all features`), $.excluded(`Early access to advanced AI features`), $.excluded(`Discount for extra credits`)],
        unlimitedAccess: {
          title: `UNLIMITED ACCESS`,
          titleMsg: {
            id: `FmQ9Xl`
          },
          features: [$.excluded(`Unlimited Image generations`), $.excluded(`Unlimited Seedream 4.0`), $.excluded(`Unlimited Nano Banana`), $.excluded(`Unlimited FLUX.2 Pro`), $.excluded(`Unlimited FLUX.2 Flex`), $.excluded(`Unlimited Seedream 4.5`), $.excluded(`Unlimited Minimax Hailuo 2.3 Fast`), $.excluded(`Unlimited Nano Banana Pro`), $.excluded(`Unlimited Kling 2.6`)]
        }
      },
      basic: {
        tagline: `For beginners first exploring AI creation`,
        taglineMsg: {
          id: `J4tA3N`
        },
        credits: {
          amount: 150,
          label: `credits per month`,
          tooltip: `~600 images or ~30 videos or ~5 character generations`,
          tooltipMsg: {
            id: `spY5bI`
          },
          promoItems: [{
            prefix: `= 75`,
            text: ` Nano Banana Pro`,
            isBold: true
          }]
        },
        mainFeatures: [$.included(`Access to selected models only`), $.included(`Concurrent: Video 2, Image 2, Character 1`), $.excluded(`Access to all features`), $.excluded(`Early access to advanced AI features`), $.excluded(`Discount for extra credits`)],
        unlimitedAccess: {
          title: `UNLIMITED ACCESS`,
          titleMsg: {
            id: `FmQ9Xl`
          },
          features: [$.excluded(`Unlimited Image generations`), $.excluded(`Unlimited Seedream 4.0`), $.excluded(`Unlimited Nano Banana`), $.excluded(`Unlimited FLUX.2 Pro`), $.excluded(`Unlimited FLUX.2 Flex`), $.excluded(`Seedream 4.5`), $.excluded(`Minimax Hailuo 2.3 Fast`), $.excluded(`Unlimited Kling Motion Control`), $.excluded(`Unlimited Nano Banana Pro`), $.excluded(`Unlimited Kling 2.6`)]
        }
      },
      pro: {
        tagline: `For enthusiasts creating occasionally`,
        taglineMsg: {
          id: `VY08VM`
        },
        credits: {
          amount: 600,
          label: `credits per month`,
          tooltip: `~2400 images or ~120 videos or ~20 character generations`,
          tooltipMsg: {
            id: `G3njZa`
          },
          promoItems: [{
            prefix: `= 300`,
            text: ` Nano Banana Pro`,
            isBold: true
          }]
        },
        mainFeatures: [$.included(`Access to all models`), $.included(`Concurrent: Video 3, Image 4, Character 2`), $.included(`Access to all features`), $.excluded(`Early access to advanced AI features`), $.excluded(`Discount for extra credits`)],
        unlimitedAccess: {
          title: `UNLIMITED ACCESS`,
          titleMsg: {
            id: `FmQ9Xl`
          },
          features: [$.included(`Image generations`), $.included(`Seedream 4.0`), $.included(`Nano Banana`), $.included(`FLUX.2 Pro`), $.excluded(`Unlimited FLUX.2 Flex`), $.excluded(`Seedream 4.5`), $.excluded(`Minimax Hailuo 2.3 Fast`), $.excluded(`Unlimited Kling Motion Control`), $.excluded(`Unlimited Nano Banana Pro`), $.excluded(`Unlimited Kling 2.6`)]
        }
      },
      ultimate: {
        tagline: `The smart choice for pros creating daily`,
        taglineMsg: {
          id: `u_2iYe`
        },
        credits: {
          amount: 1200,
          label: `credits per month`,
          tooltip: `~4800 images or ~240 videos or ~40 character generations`,
          tooltipMsg: {
            id: `yloJ7M`
          },
          promoItems: [{
            prefix: `+ 365 UNLIMITED`,
            text: `Nano Banana Pro`,
            isBold: true
          }]
        },
        mainFeatures: [$.included(`Access to all models`), $.included(`Concurrent: Video 4, Image 8, Character 3`), $.included(`Access to all features`), $.included(`Early access to advanced AI features`), $.excluded(`Discount for extra credits`)],
        unlimitedAccess: {
          title: `UNLIMITED ACCESS`,
          titleMsg: {
            id: `FmQ9Xl`
          },
          features: [$.included(`Image generations`), $.included(`Seedream 4.0`), $.included(`Nano Banana`), $.included(`FLUX.2 Pro`), $.included(`FLUX.2 Flex`), $.included(`Seedream 4.5`), $.included(`Minimax Hailuo 2.3 Fast`), $.included(`Kling Motion Control`), $.included(`Nano Banana Pro`, {
            icon: `banana`,
            textColor: `#FFE500`
          }), $.excluded(`Unlimited Kling 2.6`)]
        }
      },
      creator: {
        tagline: `For experts scaling production to the max`,
        taglineMsg: {
          id: `ztc4oR`
        },
        credits: {
          amount: 6000,
          label: `credits per month`,
          tooltip: `~24000 images or ~1200 videos or ~200 character generations`,
          tooltipMsg: {
            id: `1-7Rzd`
          },
          promoItems: [{
            prefix: `+ 365 UNLIMITED`,
            text: `Nano Banana Pro`,
            isBold: true
          }]
        },
        mainFeatures: [$.included(`Access to all models`), $.included(`Concurrent: Video 8, Image 8, Character 6`), $.included(`Access to all features`), $.included(`Early access to advanced AI features`), $.included(`15% off extra credits`), $.included(`One more Unlimited Model`, {
          badges: [ln.specialDeal],
          icon: `special`,
          textColor: `#ED1572`,
          tooltip: `Models available: Seedance 1.0 Pro Fast 720p (5s), Minimax Hailuo 2.3 768 (6s), Kling 2.5 Turbo Std 720 (5s). Model choice is fixed and cannot be changed later.`,
          tooltipMsg: {
            id: `XDfTQf`
          }
        })],
        unlimitedAccess: {
          title: `UNLIMITED ACCESS`,
          titleMsg: {
            id: `FmQ9Xl`
          },
          features: [$.included(`Image generations`), $.included(`Seedream 4.0`), $.included(`Nano Banana`), $.included(`FLUX.2 Pro`), $.included(`FLUX.2 Flex`), $.included(`Seedream 4.5`), $.included(`Minimax Hailuo 2.3 Fast`), $.included(`Kling Motion Control`), $.included(`Nano Banana Pro`, {
            icon: `banana`,
            textColor: `#FFE500`
          }), $.included(`Kling 2.6`)]
        },
        specialDeal: `SPECIAL`
      },
      team: {
        tagline: `For agencies and small teams`,
        taglineMsg: {
          id: `l3xbdr`
        },
        credits: {
          amount: 1500,
          label: `credits per seat/mo.`,
          tooltip: `~6000 images or ~300 videos or ~50 character generations per seat`,
          tooltipMsg: {
            id: `WNSmc-`
          },
          promoItems: [{
            prefix: `=`,
            text: ` 7,500 credits in total on the team`,
            isBold: true
          }]
        },
        mainFeatures: [$.included(`From 3 to 15 members`, {
          description: `Flexible seat options under one team`,
          icon: `check`
        }), $.included(`Up to 16 concurrent tasks per seat`, {
          description: `Enables more parallel generation tasks`,
          icon: `check`
        }), $.included(`Priority email support`, {
          description: `Get faster, dedicated assistance`,
          icon: `check`
        })],
        everythingOnSection: {
          title: `EVERYTHING ON ULTRA AND...`,
          titleMsg: {
            id: `EwrLyG`
          },
          features: [$.included(`Unified team workspace`, {
            description: `Share assets, folders, and presets instantly`,
            icon: `folder`
          }), $.included(`Collaborative Workflows`, {
            description: `Comment, edit, and iterate together`,
            icon: `workflow`
          }), $.included(`Usage Analytics`, {
            description: `Track spend and member performance`,
            icon: `analytics`
          }), $.included(`Centralized Billing`, {
            description: `Manage the team with one invoice`,
            icon: `billing`
          })]
        },
        unlimitedAccess: {
          title: `UNLIMITED ACCESS`,
          titleMsg: {
            id: `FmQ9Xl`
          },
          features: [$.included(`Image generations`, {
            tooltip: `Generate unlimited images`,
            badges: [{
              label: `365 UNLIMITED`,
              color: `primary`
            }]
          }), $.included(`Seedream 4.0`, {
            tooltip: `Access to Seedream 4.0 model`,
            badges: [{
              label: `365 UNLIMITED`,
              color: `primary`
            }]
          }), $.included(`Nano Banana`, {
            tooltip: `Access to Nano Banana model`,
            badges: [{
              label: `365 UNLIMITED`,
              color: `primary`
            }]
          }), $.included(`FLUX.2 Pro`, {
            tooltip: `Access to FLUX.2 Pro model`,
            badges: [{
              label: `2K`,
              color: `#ffffff1a`
            }, {
              label: `365 UNLIMITED`,
              color: `primary`
            }]
          }), $.included(`FLUX.2 Flex`, {
            tooltip: `Access to FLUX.2 Flex model`,
            badges: [{
              label: `2K`,
              color: `#ffffff1a`
            }, {
              label: `UNLIMITED`,
              color: `primary`
            }]
          }), $.included(`Seedream 4.5`, {
            tooltip: `Access to Seedream 4.5 model`,
            badges: [{
              label: `4K`,
              color: `#fff`
            }, {
              label: `365 UNLIMITED`,
              color: `primary`
            }]
          }), $.included(`Minimax Hailuo 2.3 Fast`, {
            tooltip: `Access to Minimax Hailuo 2.3 Fast model`,
            badges: [{
              label: `UNLIMITED`,
              color: `primary`
            }]
          }), $.included(`Kling Motion Control`), $.included(`Nano Banana Pro`, {
            icon: `banana`,
            textColor: `#FFE500`,
            tooltip: `Access to Nano Banana Pro model`,
            badges: [{
              label: `4K`,
              color: `#fff`
            }, {
              label: `365 UNLIMITED`,
              color: `warning`
            }]
          })]
        }
      },
      scale: {
        tagline: `For agencies and small teams`,
        taglineMsg: {
          id: `l3xbdr`
        },
        credits: {
          amount: 2500,
          label: `credits per seat/mo.`,
          tooltip: `~10,000 images or ~500 videos or ~100 character generations per seat`,
          tooltipMsg: {
            id: `lhPV-e`
          },
          promoItems: [{
            prefix: `=`,
            text: ` 30,000 credits in total on the team`,
            isBold: true
          }]
        },
        mainFeatures: [$.included(`Access to all features & models`, {
          description: `Flexible seat options under one team`,
          icon: `check`
        }), $.included(`5 to 20 members in one shared workspace`, {
          description: `Larger teams with more parallel generation tasks`,
          icon: `check`
        }), $.included(`Shared credit pool`, {
          description: `Pool credits across all members`,
          icon: `check`
        }), $.included(`Parallel generations: up to 20 Videos, 24 Images`), $.included(`Priority support`)],
        everythingOnSection: {
          title: `EVERYTHING ON TEAM AND...`,
          titleMsg: {
            id: `ayyyWM`
          },
          features: [$.included(`Detailed analytics`, {
            description: `Track spend and member performance`,
            icon: `analytics`
          }), $.included(`Admin spend controls`, {
            description: `Cap and budget team spending`,
            icon: `check`
          }), $.included(`Priority queue`, {
            description: `Faster task processing`,
            icon: `check`
          })]
        },
        unlimitedAccess: {
          title: `UNLIMITED ACCESS`,
          titleMsg: {
            id: `FmQ9Xl`
          },
          features: [$.included(`Image generations`, {
            badges: [{
              label: `365 UNLIMITED`,
              color: `primary`
            }]
          }), $.included(`Seedream 4.5`, {
            badges: [{
              label: `365 UNLIMITED`,
              color: `primary`
            }]
          }), $.included(`Nano Banana`, {
            badges: [{
              label: `365 UNLIMITED`,
              color: `primary`
            }]
          }), $.included(`FLUX.2 Pro`, {
            badges: [{
              label: `2K`,
              color: `#ffffff1a`
            }, {
              label: `365 UNLIMITED`,
              color: `primary`
            }]
          })]
        }
      },
      enterprise: {
        tagline: `For large organizations and global teams`,
        taglineMsg: {
          id: `0o05s9`
        },
        credits: {
          amount: 0,
          label: `Custom credits amounts`,
          tooltip: `Scale credits to any amount`,
          tooltipMsg: {
            id: `ms9jQp`
          },
          promoItems: [{
            text: `Scale credits to any amount`,
            isBold: false
          }]
        },
        mainFeatures: [$.included(`UNLIMITED Members`, {
          description: `Scale without limits across any team size`,
          icon: `check`
        }), $.included(`Higher Custom Concurrency`, {
          description: `Run more simultaneous generations at scale`,
          icon: `check`
        }), $.included(`Premium 24/7 customer support`, {
          description: `Access fast, expert support at any hour.`,
          icon: `check`
        })],
        everythingOnSection: {
          title: `EVERYTHING ON BUSINESS PLAN AND...`,
          titleMsg: {
            id: `U_dsNR`
          },
          features: [$.included(`Access to any unlimited model you need, available upon enterprise agreement`, {
            icon: `check`
          }), $.included(`Volume discounts with the best pricing for large-scale usage`, {
            icon: `check`
          }), $.included(`Priority queue for faster task processing across your organization`, {
            icon: `check`
          }), $.included(`Early feature access to upcoming models and new capabilities as they roll out`, {
            icon: `check`
          }), $.included(`Legal & security features including DPA, encryption, SSO, and strict privacy controls`, {
            icon: `check`
          }), $.included(`Advanced management & analytics for spend control, model access, and reporting`, {
            icon: `check`
          }), $.included(`Custom feature development tailored to your organization's needs`, {
            icon: `check`
          }), $.included(`Dedicated account manager for ongoing guidance and support`, {
            icon: `check`
          })]
        },
        unlimitedAccess: {
          title: `UNLIMITED ACCESS`,
          titleMsg: {
            id: `FmQ9Xl`
          },
          features: [$.included(`Image generations`), $.included(`Seedream 4.0`), $.included(`Nano Banana`), $.included(`FLUX.2 Pro`), $.included(`FLUX.2 Flex`), $.included(`Seedream 4.5`), $.included(`Minimax Hailuo 2.3 Fast`), $.included(`Nano Banana Pro`, {
            icon: `banana`,
            textColor: `#FFE500`
          }), $.included(`Kling 2.6`)]
        }
      }
    };
  }))();
}
export { rn as a, on as i, sn as n, Z as o, dn as r, en as s, $ as t };
//# debugId=95916388-a228-5eb7-a6e6-175f9bc4d163

//# chunkId=95916388-a228-5eb7-a6e6-175f9bc4d163