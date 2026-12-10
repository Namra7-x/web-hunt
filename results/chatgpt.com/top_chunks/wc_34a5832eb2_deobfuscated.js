function e(e, t) {
  if (t === undefined) {
    return null;
  } else {
    return t.source;
  }
}
function t() {
  return Oe(o, this, arguments);
}
function o(...t) {
  let [o, r] = rt(t);
  let a = o[0];
  let [s] = fe(a, e, St, de(r, "prev"));
  return s;
}
function r() {
  let e = Xe(Lt, tt);
  let o = ve({
    router: e,
    mounted: false,
    completed: false
  }, $t);
  let [r, a] = Ue(false, At);
  let s = Xe(Ct, st, e.stores.isLoading, Rt);
  let n = Xe(Mt, st, e.stores.hasPending, Bt);
  let i = Xe(Nt, t, s);
  let c = s || r || n;
  let l = Xe(Pt, t, c);
  let d = s || n;
  let p = Xe(_t, t, d);
  e.startTransition = e => {
    a(true);
    De(() => {
      e();
      a(false);
    });
  };
  Ze(() => {
    let t = e.history.subscribe(({
      action: t
    }) => {
      if (t.type === "STATE") {
        (function (e) {
          let t = e.parseLocation(e.history.location, e.latestLocation);
          let o = t.maskedLocation ?? t;
          let r = e => {
            let t = e.maskedLocation ?? e;
            return t.publicHref === o.publicHref && (t.state.__TSR_key ?? t.state.key) === (o.state.__TSR_key ?? o.state.key) && t.state.__TSR_index === o.state.__TSR_index;
          };
          let a = e => ({
            ...e,
            state: t.state,
            ...(t.maskedLocation ? {
              maskedLocation: t.maskedLocation
            } : {})
          });
          if (r(e.latestLocation)) {
            e.latestLocation = a(e.latestLocation);
          }
          e.batch(() => {
            let t = e.stores.location.get();
            if (r(t)) {
              e.stores.location.set(a(t));
            }
            let o = e.stores.resolvedLocation.get();
            if (o && r(o)) {
              e.stores.resolvedLocation.set(a(o));
            }
          });
        })(e);
      } else {
        e.load();
      }
    });
    let o = e.buildLocation({
      to: e.latestLocation.pathname,
      search: true,
      params: true,
      hash: true,
      state: true,
      _includeValidateSearch: true
    });
    if (ie(e.latestLocation.publicHref) !== ie(o.publicHref)) {
      e.commitLocation({
        ...o,
        replace: true
      });
    }
    return () => t();
  }, [e, e.history], jt);
  Ne(() => {
    if (typeof window !== "undefined" && e.ssr || o.current.router === e && o.current.mounted) {
      return;
    }
    let t = ne(e);
    o.current = {
      router: e,
      mounted: true,
      completed: t
    };
    if (!t) {
      e.load().catch(e => {
        console.error(e);
      });
    }
  }, [e], Ut);
  Ne(() => {
    if ((i || o.current.completed) && !s) {
      e.emit({
        type: "onLoad",
        ...B(e.stores.location.get(), e.stores.resolvedLocation.get())
      });
    }
  }, [i, e, s], Ft);
  Ne(() => {
    if ((p || o.current.completed) && !d) {
      e.emit({
        type: "onBeforeRouteMount",
        ...B(e.stores.location.get(), e.stores.resolvedLocation.get())
      });
    }
  }, [d, p, e], Dt);
  Ne(() => {
    if ((l || o.current.completed) && !c) {
      let t = B(e.stores.location.get(), e.stores.resolvedLocation.get());
      e.emit({
        type: "onResolved",
        ...t
      });
      R(() => {
        e.stores.status.set("idle");
        e.stores.resolvedLocation.set(e.stores.location.get());
      });
    }
    o.current.completed = false;
  }, [c, l, e], Et);
}
function a(e, t, o) {
  let r = t.block;
  let a = o[0];
  xe(t, 0, r.parentNode, X, {
    matchId: a
  }, "c:15fb1d03", r.endMarker, 2);
}
function s(e, t, o) {
  let r = t.block;
  let s = Xe(zt, tt);
  let n = Xe(Wt, st, s.stores.firstId, Yt);
  let i = Xe(qt, st, s.stores.loadedAt, Xt);
  let c = s.options.disableGlobalCatchBoundary ? Q : q;
  if (!t.block.pending || !!t.block.crossRenderUpdate) {
    pe(t, 0, r.parentNode, at, {
      value: n,
      children: he(function (e, t, o) {
        let r = t.block;
        pe(t, 0, r.parentNode, me(t, c), {
          getResetKey: () => i,
          errorComponent: se,
          children: he(function (e, t, o) {
            let r = t.block;
            {
              let e = n;
              Te(t, 0, r.parentNode, e, a, null, r.endMarker, e ? [n] : undefined, 1);
            }
          }, Kt)
        }, "c:2e986ccb", r.endMarker);
      }, Qt)
    }, "c:02da0e24", r.endMarker, undefined, true);
  }
}
function n(e, t) {
  let o;
  if ((o = t[0]) !== e) {
    e.c = Ae(e, t[1], e.c, o);
    e.d = o;
  }
}
function i(e, t, o) {
  let r = t.block;
  let a = o[0];
  xe(t, 0, r.parentNode, Ke, {
    when: Je(),
    __load: () => F(() => import(l("./application-ClybMXTt.js")), [], import.meta.url),
    __data: [a],
    children: null
  }, "c:1cea4bfa", r.endMarker);
  xe(t, 1, r.parentNode, K, {
    model: a.model
  }, "c:6653ca0d", r.endMarker, 2);
}
function c(e, t, o) {
  let r = t.block;
  let a = o[0];
  xe(t, 0, r.parentNode, lt, {
    children: he(function (e, t, o) {
      let r = t.block;
      xe(t, 0, r.parentNode, it, {
        model: a.model,
        children: he(function (e, t, o) {
          let r = t.block;
          pe(t, 0, r.parentNode, nt, {
            value: a.model?.media,
            children: he(function (e, t, o) {
              let r = t.block;
              pe(t, 0, r.parentNode, et, {
                value: a.transcript?.model,
                children: he(function (e, t, o) {
                  let r = t.block;
                  pe(t, 0, r.parentNode, Ge, {
                    value: a.model?.referenceSheets.select,
                    children: he(function (e, t, o) {
                      let r = t.block;
                      pe(t, 0, r.parentNode, to, {
                        router: a.router,
                        children: he(function (e, t, o) {
                          let r = t.block;
                          pe(t, 0, r.parentNode, J, {
                            value: {
                              router: a.router,
                              initial: a.initial,
                              model: a.model,
                              composer: a.composer,
                              composerModel: a.model?.composer,
                              settingsActions: a.model?.settingsActions,
                              presentation: a.presentation,
                              view: a.view,
                              hydrating: a.hydrating,
                              slots: a.slots,
                              shell: a.shell,
                              refs: a.refs,
                              transcript: a.transcript,
                              routeData: a.routeData
                            },
                            children: he(function (e, t, o) {
                              let r = t.block;
                              pe(t, 0, r.parentNode, T, {
                                value: a.parserBootstraps,
                                children: he(function (e, t, o) {
                                  let r = t.block;
                                  pe(t, 0, r.parentNode, oo, {
                                    router: a.router
                                  }, "c:7cdf0805", r.endMarker, 2);
                                }, ao)
                              }, "c:348d7162", r.endMarker);
                            }, so)
                          }, "c:edc6ffe0", r.endMarker);
                          xe(t, 1, r.parentNode, ct, {
                            auth: a.auth,
                            model: a.model
                          }, "c:82232ca3", r.endMarker, 2);
                          xe(t, 2, r.parentNode, K, {
                            model: a.model
                          }, "c:6781fd94", r.endMarker, 2);
                        }, no)
                      }, "c:3099b55e", r.endMarker);
                    }, io)
                  }, "c:92e38c08", r.endMarker);
                }, co)
              }, "c:20d6e601", r.endMarker);
            }, lo)
          }, "c:a8e45b54", r.endMarker);
        }, po)
      }, "c:be987319", r.endMarker);
    }, uo)
  }, "c:578c636c", r.endMarker);
}
const l = (e, t = new URL(import.meta.url).searchParams.get("worker_version")) => {
  e = new URL(e, import.meta.url);
  if (t) {
    e.searchParams.set("worker_version", t);
  }
  return e.href;
};
import { a as d, i as p, n as u, o as m, r as b, t as v } from "./a-2cBJfu5m.js";
import { n as f, o as h, r as y, s as g } from "./composer-presentation-create-DrherMTb.js";
import { Co as k, Cs as S, No as w, Os as L, Sa as $, Ts as A, Wa as C, Wr as M, ko as N, sr as P, ss as _, to as j, ws as U } from "./octane-shell-shared-BLyF3aKZ.js";
import { t as F } from "./a-Dc8Oy-kU.js";
import { t as D } from "./a-CrAV2G0Y.js";
import { $ as E, C as R, E as B, K as T, P as O, Q as x, U as I, X as H, Y as z, Z as W, _ as q, a as K, b as Q, et as Y, h as X, i as V, it as Z, m as J, n as G, q as ee, r as te, rt as oe, t as re, tt as ae, v as se, x as ne, z as ie } from "./a-BmdlVvpt.js";
import { Jt as ce, d as le } from "./octane-signals-engine-BsDBLFb9.js";
import { t as de } from "./a-ib_kpUOq.js";
import { Dn as pe, Dr as ue, En as me, H as be, Jt as ve, Kt as fe, Mn as he, Mt as ye, N as ge, Nn as ke, P as Se, Qn as we, Qt as Le, Rn as $e, Sn as Ae, U as Ce, Ur as Me, Ut as Ne, W as Pe, X as _e, Y as je, Yt as Ue, Zr as Fe, Zt as De, at as Ee, c as Re, ct as Be, hn as Te, ht as Oe, kn as xe, mt as Ie, on as He, ot as ze, pt as We, qt as qe, si as Ke, sn as Qe, ut as Ye, vt as Xe, yn as Ve, zt as Ze } from "./a-D-5ngdzQ.js";
import { t as Je } from "./a-C_jEI1Yo.js";
import { t as Ge } from "./a-DQsY_QRn.js";
import { i as et } from "./a-C5x76U72.js";
import { a as tt, i as ot, n as rt, r as at, t as st } from "./a-NgRDkjBQ.js";
import { t as nt } from "./a-DL2MW0A8.js";
import { n as it, t as ct } from "./a-dFjeUrO-.js";
import { n as lt } from "./a-C1SLWNWv.js";
import { E as dt, T as pt, g as ut } from "./octane-frame-send-DX6-6jYr.js";
var mt = (e, t, o, r) => {
  let a;
  let s;
  let n = ((e, t, o) => {
    let r = new AbortController();
    let a = {
      signal: r.signal
    };
    let s = false;
    let n = () => e.landingFocus$.set({
      focused: true,
      keyboard: false,
      activated: true,
      pointerFocus: !o[M]
    });
    if (document.activeElement === o) {
      n();
    }
    let i = () => e.landingRegionRef.current ?? t;
    let c = () => queueMicrotask(() => {
      if (r.signal.aborted) {
        return;
      }
      let t = e.landingFocus$.get();
      let a = document.activeElement === o || t.keyboard && i().contains(document.activeElement);
      e.landingFocus$.set({
        ...t,
        focused: a
      });
    });
    let l = t => {
      if (!t.isTrusted || t.key !== "Tab" && (t.type !== "keypress" || t.code === "Space" || t.key === "Enter" || t.metaKey && t.key !== "v")) {
        return;
      }
      s = true;
      let o = e.landingFocus$.get();
      e.landingFocus$.set({
        ...o,
        keyboard: true,
        focused: i().contains(document.activeElement)
      });
    };
    document.addEventListener("keydown", l, {
      ...a,
      capture: true
    });
    document.addEventListener("keypress", l, {
      ...a,
      capture: true
    });
    document.addEventListener("keyup", () => {
      s = false;
    }, {
      ...a,
      capture: true
    });
    document.addEventListener("pointerdown", o => {
      s = false;
      if (!(o.target instanceof Node) || !e.landingRegionRef.current?.contains(o.target) || !!t.contains(o.target)) {
        e.landingFocus$.set({
          ...e.landingFocus$.get(),
          keyboard: false
        });
        c();
      }
    }, {
      ...a,
      capture: true
    });
    o.addEventListener("click", n, a);
    o.addEventListener("focus", () => {
      if (s) {
        e.landingFocus$.set({
          focused: true,
          keyboard: true,
          activated: true
        });
      }
    }, a);
    document.addEventListener("focusin", c, a);
    document.addEventListener("focusout", c, a);
    let d = () => {
      r.abort();
      e.signal.removeEventListener("abort", d);
    };
    e.signal.addEventListener("abort", d, {
      once: true
    });
    return d;
  })(e, t, o);
  let i = false;
  let c = () => !i && !e.signal.aborted && t.isConnected && o.form === t;
  let l = e => {
    let t = N.getSnapshot();
    return c() && t.revision === e.revision && t.value === e.value;
  };
  let d = () => {
    if (!e.focusSuggestionEditor()) {
      o.focus();
      o.setSelectionRange(o.value.length, o.value.length);
    }
  };
  let p = () => {
    i = true;
    n();
    if (a !== undefined) {
      cancelAnimationFrame(a);
    }
    s?.();
    e.signal.removeEventListener("abort", p);
  };
  let u = (t, r) => {
    let a = e.getSnapshot();
    if (!c() || o.disabled || o.readOnly || a.promptDisabled || a.inert || a.gated || a.navigationPending || r?.onlyIfEmpty && (_()?.hasPendingDraft?.() || o.value !== "" || N.getSnapshot().value !== "")) {
      return;
    }
    w();
    o.value = t;
    N.set(t, r?.persist ?? true);
    let s = N.getSnapshot();
    C(o);
    e.flush();
    return s;
  };
  s = e.attachSuggestionActions({
    dispose: p,
    replaceDraft: u,
    submitMessage: o => {
      let a = e.scope.get(e.submit$);
      return !!c() && r.form === t && a.type === "submit" && !a.disabled && e.scope.get(e.pendingSubmit$) === null && (!!o.trim() || !!a.hasAttachments) && !!u(o) && e.submitConversation();
    },
    accept: (e, o) => {
      let r = u(e);
      if (r) {
        P(t, e, o);
        d();
        if (a !== undefined) {
          cancelAnimationFrame(a);
        }
        a = requestAnimationFrame(() => {
          a = undefined;
          if (l(r)) {
            d();
          }
        });
        return r;
      }
    },
    submit: (o, a) => {
      if (l(o)) {
        e.flush();
        if (e.scope.get(e.submit$).canSubmit && !r.disabled && r.form === t) {
          if (a) {
            e.submitConversation(r, a);
          } else {
            j(t, r);
          }
        }
      }
    }
  });
  e.signal.addEventListener("abort", p, {
    once: true
  });
  return p;
};
var bt = (e, t) => {
  let o = e.ownerDocument.defaultView;
  if (!o?.matchMedia) {
    return {
      ready: Promise.resolve(),
      dispose: () => {}
    };
  }
  let r;
  let a;
  let s = o.matchMedia("(min-width: 48rem)");
  let n = false;
  let i = () => {};
  let c = new Promise(e => {
    i = e;
  });
  let d = {
    closeSidebarLabel: t.initial.closeSidebarLabel,
    openSidebarLabel: t.initial.openSidebarLabel
  };
  let p = () => {
    if (n || t.presentation.retired) {
      return Promise.resolve();
    }
    let o = s.matches === (t.view.getSnapshot().shellKind === "desktop");
    if (!o || s.matches && !r) {
      return Promise.all([o ? undefined : F(() => import(l("./native-responsive-shell-BHpI_mqo.js")), [], import.meta.url), F(() => import(l("./native-desktop-sidebar-Bj5t7pie.js")), [], import.meta.url), k(e.ownerDocument)]).then(async ([o, i]) => {
        if (!n && !t.presentation.retired && !!e.isConnected) {
          if (o) {
            a = o;
            await a.synchronizeOctaneNativeResponsiveShell(e, () => i.refreshOctaneNativeDesktopSidebar(e));
          }
          if (!n && !t.presentation.retired && !!e.isConnected) {
            if (s.matches && t.view.getSnapshot().shellKind === "desktop") {
              r = i.installOctaneNativeDesktopSidebar(e, d);
              i.refreshOctaneNativeDesktopSidebar(e);
            }
          }
        }
      }).catch(() => {});
    } else {
      return Promise.resolve();
    }
  };
  let u = p();
  let m = () => {
    u = p();
  };
  s.addEventListener("change", m);
  return {
    ready: Promise.race([(async () => {
      while (!n) {
        let e = u;
        await e;
        if (e === u) {
          return;
        }
      }
    })(), c]),
    dispose: () => {
      if (!n) {
        n = true;
        i();
        s.removeEventListener("change", m);
        a?.disposeOctaneNativeResponsiveShell(e);
        r?.();
      }
    }
  };
};
var vt = (e, t, o) => {
  let r = t ?? D();
  if (!r) {
    throw Error("Application route signals require a document owner");
  }
  e.view.adopt(r);
  o?.(r, "view");
  e.presentation.adopt(r);
  o?.(r, "presentation");
  return r;
};
var ft = Object.freeze({
  restore: () => {},
  commit: () => {}
});
var ht = (e, t = document) => {
  let o;
  let r = Object.freeze({
    phase: e.phase,
    scrollPolicy: e.scrollPolicy
  });
  let a = Z(r, t);
  let s = false;
  let n = 0;
  let i = a.getSnapshot;
  let c = (e, o) => {
    let r = s ? undefined : W(t);
    if (r) {
      ce(r, () => {
        if (o === "phase") {
          ae.set(e.phase);
        } else {
          oe.set(e.scrollPolicy);
        }
      });
    }
    let n = i();
    if (n.phase !== e.phase || n.scrollPolicy !== e.scrollPolicy) {
      a.replace(Object.freeze(e));
    }
  };
  return {
    get scope() {
      return a.scope;
    },
    get state$() {
      return a.signal$;
    },
    adopt: e => a.adopt(t => {
      let o = le({
        scopeKey: "initial-conversation-presentation"
      });
      let r = t;
      return {
        scope: o,
        signal$: o.derived$("presentation", () => {
          let o = ce(e, () => ({
            phase: ae.get(),
            scrollPolicy: oe.get()
          }));
          if (t.phase === o.phase && t.scrollPolicy === o.scrollPolicy) {
            return r = t;
          } else if (r.phase === o.phase && r.scrollPolicy === o.scrollPolicy) {
            return r;
          } else {
            return r = Object.freeze(o);
          }
        }),
        activate: () => {
          o.batch(() => ce(e, () => {
            if (!Y()) {
              ae.set(t.phase);
              oe.set(t.scrollPolicy);
              H();
            }
          }));
          s = true;
        },
        replace: t => ce(e, () => {
          ae.set(t.phase);
          oe.set(t.scrollPolicy);
        }),
        dispose: null
      };
    }),
    getSnapshot: i,
    get revision() {
      return n;
    },
    getServerSnapshot: () => r,
    subscribe: a.subscribe,
    get retired() {
      return a.retired;
    },
    prepare: () => {
      if (a.retired) {
        return ft;
      }
      if (o) {
        return o;
      }
      n++;
      let e = i().phase;
      let t = false;
      let r = Object.freeze({
        restore: () => {
          if (!a.retired && !t && o === r) {
            o = undefined;
            c({
              ...i(),
              phase: e
            }, "phase");
          }
        },
        commit: () => {
          if (!a.retired && o === r) {
            t = true;
          }
        }
      });
      o = r;
      c({
        ...i(),
        phase: "conversation"
      }, "phase");
      return r;
    },
    setPhase: e => {
      if (!a.retired) {
        n++;
        o = undefined;
        c({
          ...i(),
          phase: e
        }, "phase");
      }
    },
    setScrollPolicy: e => {
      if (!a.retired) {
        c({
          ...i(),
          scrollPolicy: e
        }, "scrollPolicy");
      }
    },
    dispose: () => {
      if (!a.retired) {
        o = undefined;
        a.dispose();
      }
    }
  };
};
var yt = e => {
  if (A(e).discarded) {
    throw Error("Application document was discarded");
  }
  let t = U(e);
  if (t) {
    return t;
  }
  let o = $(e);
  if (!o) {
    throw Error("This application has no conversation shell");
  }
  let r = {
    initial: o,
    presentation: ht(o.presentation, e),
    view: z(o, e),
    refs: {
      main: {
        current: null
      },
      layout: {
        current: null
      },
      scrollContainer: {
        current: null
      },
      detailBody: {
        current: null
      },
      sidebar: {
        current: null
      },
      detailPane: {
        current: null
      },
      header: {
        current: null
      },
      headerLabel: {
        current: null
      },
      headerActions: {
        current: null
      },
      headerSpacer: {
        current: null
      },
      footer: {
        current: null
      }
    },
    commit: e => e(),
    committed: () => Promise.resolve(false)
  };
  gt(e, r);
  return r;
};
var gt = (e, t) => {
  let o = A(e);
  let r = o.frame;
  if (r && r !== t) {
    throw Error("Application frame already registered");
  }
  o.frame = t;
  let a = o.intent;
  if (a) {
    let {
      phase: o,
      staticLanding: r,
      ...s
    } = a;
    S(t, {
      ...s,
      ...(!x(e) && "phase" in a ? {
        phase: o
      } : {}),
      ...(!E(e) && "staticLanding" in a ? {
        staticLanding: r
      } : {})
    });
  }
};
var kt = (e, t) => {
  let o = L(e);
  if (o?.frame === t) {
    o.frame = undefined;
    t.presentation.dispose();
    t.view.dispose();
  }
};
var St = {
  sourceEqual: (e, t) => e === t
};
var wt = ye(13);
var Lt = Symbol(wt);
var $t = Symbol(wt + 1);
var At = Symbol(wt + 2);
var Ct = Symbol(wt + 3);
var Mt = Symbol(wt + 4);
var Nt = Symbol(wt + 5);
var Pt = Symbol(wt + 6);
var _t = Symbol(wt + 7);
var jt = Symbol(wt + 8);
var Ut = Symbol(wt + 9);
var Ft = Symbol(wt + 10);
var Dt = Symbol(wt + 11);
var Et = Symbol(wt + 12);
var Rt = e => e;
var Bt = e => e;
we();
We();
var Tt = ye(7);
var Ot = Symbol(Tt);
var xt = Symbol(Tt + 3);
var It = {};
var Ht = {};
var zt = Symbol(Tt + 4);
var Wt = Symbol(Tt + 5);
var qt = Symbol(Tt + 6);
var Kt = {};
var Qt = {};
var Yt = e => e;
var Xt = e => e;
function Vt(e, t, o) {
  let a = t.block;
  let n = Xe(Ot, tt);
  let i = n.routesById.__root__.options.pendingComponent ?? n.options.defaultPendingComponent;
  let c = qe(() => i ? $e(i, {}) : null, [i], Tt + 1);
  let l = n.options.InnerWrap ?? Q;
  Ne(() => {
    if (n.options.scrollRestoration) {
      O(n);
    }
  }, [n], Tt + 2);
  Xe(xt, r);
  if (!t.block.pending || t.block.crossRenderUpdate) {
    pe(t, 0, a.parentNode, me(t, l), {
      children: he(function (e, t, o) {
        let r = t.block;
        xe(t, 0, r.parentNode, Fe, {
          fallback: c,
          children: he(function (e, t, o) {
            let r = t.block;
            xe(t, 0, r.parentNode, s, {}, "c:8b72142e", r.endMarker);
          }, It)
        }, "c:0dcf9eb5", r.endMarker);
      }, Ht)
    }, "c:46c665c9", a.endMarker, undefined, true);
  }
}
we();
var Zt = je("<!>", 0, 1);
var Jt = {};
var Gt = {};
var eo = {};
function to(e, t, o) {
  let r = t.block;
  let {
    router: a,
    children: s,
    ...i
  } = e;
  if (I(i)) {
    a.update({
      ...a.options,
      ...i,
      context: {
        ...a.options.context,
        ...i.context
      }
    });
  }
  let c = a.options.Wrap ?? Q;
  if (!t.block.pending || !!t.block.crossRenderUpdate) {
    pe(t, 0, r.parentNode, me(t, c), {
      children: he(function (e, t, o) {
        let r = t.block;
        pe(t, 0, r.parentNode, ot, {
          value: a,
          children: he(function (e, t, o) {
            let r = t.block;
            let a = t.slots[0];
            let i = null;
            if (a === undefined) {
              let e;
              let o;
              let s = Ce(Zt);
              e = r.parentNode;
              o = be(s);
              Pe(s, r.parentNode, r.endMarker);
              a = Se(t, null, e, o, null, t, 2, n);
            }
            i = Ve(a, i, 0, s, a.d, a.c, t, 1, a.a, a.b, true, true);
            if (a.$ >> 8 == 1) {
              _e(t, a);
            }
          }, Jt)
        }, "c:a7ba14a0", r.endMarker);
      }, Gt)
    }, "c:af962e57", r.endMarker, undefined, true);
  }
}
function oo(e, t, o) {
  let r = t.block;
  let {
    router: a,
    ...s
  } = e;
  xe(t, 0, r.parentNode, to, {
    router: a,
    ...s,
    children: he(function (e, t, o) {
      let r = t.block;
      xe(t, 0, r.parentNode, Vt, {}, "c:d95d28d5", r.endMarker, 2);
    }, eo)
  }, "c:2307ee07", r.endMarker, undefined, true);
}
ze(1);
Ie(1, true);
we();
Re(["click", "compositionend", "compositionstart", "focusin", "focusout", "input", "keydown", "keyup", "lostpointercapture", "mousedown", "pointercancel", "pointerdown", "pointermove", "pointerup", "scroll", "submit", "touchstart", "wheel"], [112, 16, 16, 16, 16, 48, 16, 16, 16, 80, 16, 16, 0, 16, 12, 16, 16, 0]);
var ro = je("<div><!>");
var ao = {};
var so = {};
var no = {};
var io = {};
var co = {};
var lo = {};
var po = {};
var uo = {};
var mo = ke(Le(function (e, t, o) {
  He(() => {
    let t = Ee(true);
    try {
      if (e.initial.paidIabBrowserHandoff) {
        Qe(Ke, {
          when: Je(),
          __load: () => F(() => import(l("./application-ClybMXTt.js")), [], import.meta.url),
          __data: [e],
          children: null
        });
      }
      if (e.initial.paidIabBrowserHandoff) {
        Qe(K, {
          model: e.model
        });
      }
    } finally {
      Be(t, false);
    }
  }, undefined);
  if (t.block.pending && !t.block.crossRenderUpdate) {
    return;
  }
  let r;
  let a = t.slots[0];
  if (a === undefined) {
    let o;
    let s = Ce(ro);
    r = {
      class: "xjp7ctv"
    };
    Ye(t, 1, s, r?.style);
    Me(s, "$ocapture:touchstart", ee);
    Me(s, "$ocapture:click", ee);
    Me(s, "$ocapture:focusin", ee);
    Me(s, "$ocapture:submit", () => {
      ee();
      e.model?.composer?.menuFocus.ignoreDismiss();
    });
    Me(s, "$ocapture:wheel", ee);
    Me(s, "$ocapture:pointerdown", t => {
      ee();
      e.model?.noteUserActivity(t);
      e.model?.composer?.menuFocus.pointerDown(t);
    });
    Me(s, "$ocapture:mousedown", t => e.model?.composer?.menuFocus.mouseDown(t));
    Me(s, "$ocapture:focusout", t => e.model?.composer?.menuFocus.blur(t));
    Me(s, "$ocapture:pointermove", t => {
      if (t.buttons !== 0) {
        e.model?.noteUserActivity(t);
      }
    });
    Me(s, "$ocapture:pointerup", t => e.model?.noteUserActivity(t));
    Me(s, "$ocapture:pointercancel", t => {
      e.model?.composer?.menuFocus.reset();
      e.model?.noteUserActivity(t);
    });
    Me(s, "$ocapture:lostpointercapture", t => e.model?.noteUserActivity(t));
    Me(s, "$ocapture:keydown", t => {
      ee();
      e.model?.composer?.menuFocus.ignoreDismiss();
      e.model?.noteUserActivity(t);
    });
    Me(s, "$ocapture:keyup", () => e.model?.composer?.menuFocus.allowDismiss());
    Me(s, "$ocapture:input", t => {
      ee();
      e.model?.noteUserActivity(t);
    });
    Me(s, "$ocapture:compositionstart", t => e.model?.noteUserActivity(t));
    Me(s, "$ocapture:compositionend", t => e.model?.noteUserActivity(t));
    Me(s, "$ocapture:scroll", t => e.model?.noteUserActivity(t));
    o = be(s);
    a = ge(t, s, undefined, s, o);
  } else {
    r = {
      class: "xjp7ctv"
    };
    Ye(t, 1, a.b, r?.style);
    Me(a.b, "$ocapture:touchstart", ee);
    Me(a.b, "$ocapture:click", ee);
    Me(a.b, "$ocapture:focusin", ee);
    Me(a.b, "$ocapture:submit", () => {
      ee();
      e.model?.composer?.menuFocus.ignoreDismiss();
    });
    Me(a.b, "$ocapture:wheel", ee);
    Me(a.b, "$ocapture:pointerdown", t => {
      ee();
      e.model?.noteUserActivity(t);
      e.model?.composer?.menuFocus.pointerDown(t);
    });
    Me(a.b, "$ocapture:mousedown", t => e.model?.composer?.menuFocus.mouseDown(t));
    Me(a.b, "$ocapture:focusout", t => e.model?.composer?.menuFocus.blur(t));
    Me(a.b, "$ocapture:pointermove", t => {
      if (t.buttons !== 0) {
        e.model?.noteUserActivity(t);
      }
    });
    Me(a.b, "$ocapture:pointerup", t => e.model?.noteUserActivity(t));
    Me(a.b, "$ocapture:pointercancel", t => {
      e.model?.composer?.menuFocus.reset();
      e.model?.noteUserActivity(t);
    });
    Me(a.b, "$ocapture:lostpointercapture", t => e.model?.noteUserActivity(t));
    Me(a.b, "$ocapture:keydown", t => {
      ee();
      e.model?.composer?.menuFocus.ignoreDismiss();
      e.model?.noteUserActivity(t);
    });
    Me(a.b, "$ocapture:keyup", () => e.model?.composer?.menuFocus.allowDismiss());
    Me(a.b, "$ocapture:input", t => {
      ee();
      e.model?.noteUserActivity(t);
    });
    Me(a.b, "$ocapture:compositionstart", t => e.model?.noteUserActivity(t));
    Me(a.b, "$ocapture:compositionend", t => e.model?.noteUserActivity(t));
    Me(a.b, "$ocapture:scroll", t => e.model?.noteUserActivity(t));
  }
  a.a = ue(t, a.a, a.b, "class", r?.class, "b:475c64a6", "class");
  Te(t, 2, a.b, e.initial.paidIabBrowserHandoff, i, c, a.c, [e], 2);
}, e => {
  let t = Ee(true);
  try {
    let t = e;
    if (t.initial.paidIabBrowserHandoff) {
      Qe(Ke, {
        when: Je(),
        __load: () => F(() => import(l("./application-ClybMXTt.js")), [], import.meta.url),
        __data: [t],
        children: null
      });
    }
    if (t.initial.paidIabBrowserHandoff) {
      Qe(K, {
        model: t.model
      });
    }
  } finally {
    Be(t, false);
  }
}));
export { mo as OctaneApplication, G as activateConversationTranscriptContext, vt as adoptApplicationFrameSignals, mt as attachComposerSuggestionActions, te as claimConversationTranscript, re as createConversationTranscriptModel, y as describeApplicationComposer, yt as ensureApplicationFrame, f as ensureComposerPresentation, h as getComposerAuxiliaryActionBindingLeases, v as getComposerFormBindingLease, u as getComposerPrimaryActionLease, ut as getConversationTranscriptContext, V as getConversationTranscriptPresentation, g as hydrateWithComposerVoiceBinding, bt as installApplicationResponsiveShell, m as installComposerSearchBindings, d as installComposerSubmissionStatus, b as installOctaneNativeComposerSubmitState, p as releaseDirectComposerPrimaryActionBinding, kt as retireApplicationFrame, pt as retireConversationTranscriptOwners, dt as selectConversationTranscriptContext };