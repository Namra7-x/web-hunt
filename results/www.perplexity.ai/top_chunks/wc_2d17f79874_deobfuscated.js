const __vite__mapDeps = (i, m = __vite__mapDeps, d = m.f ||= ["https://pplx-next-static-public.perplexity.ai/_spa/assets/EnterprisePremiumSecureUpgradeModal__v2-VN3HTFa9.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/rolldown-runtime__v2-C0FnF6B9.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/vendors__v2-Dbxk2xdh.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/vite__v2-CYtfOYgs.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/aether-core__v2-BwVPhUdQ.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/platform-core__v2-B1MBSjRw.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/pplx-icons__v2-DQc6bhyw.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/base-ui__v2-DlZF4YQN.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/spa-metadata__v2-DLEUFC4o.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/platform-components__v2-zGA6ZXIW.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/i18n__v2-Dc-CMja3.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/react-query__v2-CtoTtrsH.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/pplx-stream__v2-BktkSgNB.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/lexical__v2-BvozZh6N.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/spa-shell__v2-zJcOQdf_.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/connectors-runtime__v2-BKWLiXaq.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/experimentation__v2-DHthjCgB.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/openfeature__v2-hI7kQswW.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/useOrgPremiumSecureFeatures__v2-CuPcTJaF.js", "https://pplx-next-static-public.perplexity.ai/_spa/assets/orgSubscriptionInfoQuery__v2-iFkxfRtX.js"]) => i.map(i => d[i]);
import { o as e } from "./rolldown-runtime__v2-C0FnF6B9.js";
import { X as t, Y as n, Z as r } from "./vendors__v2-Dbxk2xdh.js";
import { $ as _Component0, _t as _Component5, ct as _Component, ft as s, in as _Component11, st as _Component2, ut as u, xn as d } from "./aether-core__v2-BwVPhUdQ.js";
import { dr as f, fr as p, vr as m } from "./page-components-home__v2-DfzFIqft.js";
import { Dn as h, dr as g, kr as _, qt as v, ur as y } from "./platform-core__v2-B1MBSjRw.js";
import { $n as _Component10, Qn as _Component1, rr as S, tr as C } from "./spa-shell__v2-zJcOQdf_.js";
import { Rn as _Component12, zt as T } from "./sidebar-host-shared__v2-CKx2hLH7.js";
import { t as E } from "./vite__v2-CYtfOYgs.js";
import { $ as D, J as O, Z as k } from "./i18n__v2-Dc-CMja3.js";
import { Cr as A, E as j, Gn as M } from "./connectors-runtime__v2-BKWLiXaq.js";
import { i as N } from "./pplx-icons__v2-DQc6bhyw.js";
import { O as P } from "./experimentation__v2-DHthjCgB.js";
import { M as F, f as I, s as L } from "./react-query__v2-CtoTtrsH.js";
import { s as R } from "./access__v2-BMRxoqYs.js";
import { t as _Component16 } from "./ProtectedSettingsPageGate__v2-C3d2T0nS.js";
import { y as B } from "./source-suggestions__v2-vPmaE4wB.js";
import { n as _Component4, t as _Component3 } from "./AnimateHeight__v2-Bo3Q6eXP.js";
import { a as V, c as H, l as U, n as W, r as G, s as K } from "./helpers__v2-cFx-qncM.js";
import { t as q } from "./settings-v2__v2-DVl5BKA2.js";
import { t as ne } from "./recentViewersQuery__v2-D0e2-U9o.js";
import { t as re } from "./useOrgPremiumSecureFeatures__v2-CuPcTJaF.js";
import { t as ie } from "./useScrollToUrlHash__v2-C8FD48i7.js";
import { d as ae } from "./types__v2-xhGgOUF4.js";
import { t as J } from "./registered__v2-JlHOy-jd.js";
import { t as oe } from "./hook__v2-96vcQ_AM.js";
import { t as se } from "./analytics__v2-BMPkm2gl.js";
import { t as _Component8 } from "./ModelProviderDefaultPermissionsRow__v2-CFJqLmuy.js";
import { n as _Component7, t as ue } from "./useFableRetentionTerms__v2-CjNZtv81.js";
var Y = r();
var de = e(n(), 1);
var X = e(t(), 1);
var Z = D({
  invalidLink: {
    defaultMessage: `Invalid link`,
    id: `6a9d1f72b8`
  },
  invalidWebhookScheme: {
    defaultMessage: `Webhook URL must start with http:// or https://.`,
    id: `50dddb2e81`
  },
  unsafeWebhookEndpoint: {
    defaultMessage: `Webhook URL can't point to a private or local network address. Use a public HTTP or HTTPS endpoint.`,
    id: `009e771627`
  },
  title: {
    defaultMessage: `Audit Log Settings`,
    id: `cae250e7ce`
  },
  enableLabel: {
    defaultMessage: `Enable Audit Logging`,
    id: `16fded0dea`
  },
  defaultEnableDescription: {
    defaultMessage: `Receive webhook events when users submit queries, upload files, or update organization settings.`,
    id: `091946f5e8`
  },
  webhookPlaceholder: {
    defaultMessage: `https://example.com/audit-log`,
    id: `34511e46c8`
  },
  webhookLabel: {
    defaultMessage: `Webhook URL`,
    id: `993f7de9d5`
  },
  saveButton: {
    defaultMessage: `Save`,
    id: `669610751b`
  },
  authHeaderPlaceholder: {
    defaultMessage: `Bearer token or custom header value`,
    id: `7852924fcd`
  },
  authHeaderLabel: {
    defaultMessage: `Authorization Header (Optional)`,
    id: `12501e99aa`
  },
  webhookValidationDefaultReason: {
    defaultMessage: `the endpoint did not accept the test event`,
    id: `35419a870d`
  },
  webhookValidationWarning: {
    defaultMessage: `Warning: Test delivery to {webhookUrl} failed: {reason}. Audit log events may not be delivered.`,
    id: `f3d8867165`
  },
  webhookValidationWarningWithoutUrl: {
    defaultMessage: `Warning: Test delivery failed: {reason}. Audit log events may not be delivered.`,
    id: `6797dca4d3`
  }
});
var fe = new Set([`http:`, `https:`]);
var pe = e => {
  try {
    let t = new URL(e);
    t.username = ``;
    t.password = ``;
    t.search = ``;
    t.hash = ``;
    return t.origin;
  } catch {
    return null;
  }
};
var _Component6 = X.memo(function ({
  enabled: e,
  webhookUrl: t,
  webhookAuthHeader: n,
  webhookValidationWarning: r,
  webhookUrlSaveError: i,
  onEnabledChange: a,
  onSaveWebhookUrl: s,
  onSaveAuthHeader: c,
  onWebhookValidationWarningClear: u,
  isUpdatingEnabled: d,
  isUpdatingWebhookUrl: f,
  isUpdatingAuthHeader: p,
  title: m,
  subTitle: h,
  enableLabel: g,
  enableDescription: _,
  webhookPlaceholder: v,
  customCTA: y,
  disabled: b = false
}) {
  let x = k();
  let [S, C] = (0, X.useState)(t);
  let [w, E] = (0, X.useState)(``);
  let [D, O] = (0, X.useState)(n);
  let A = (0, X.useCallback)(e => {
    C(e);
    E(``);
    u?.();
  }, [u]);
  let j = (0, X.useCallback)(e => {
    O(e);
    u?.();
  }, [u]);
  let M = (0, X.useCallback)(() => {
    let e;
    try {
      e = new URL(S);
    } catch {
      u?.();
      E(x.formatMessage(Z.invalidLink));
      return;
    }
    if (!fe.has(e.protocol)) {
      u?.();
      E(x.formatMessage(Z.invalidWebhookScheme));
      return;
    }
    u?.();
    s(S);
  }, [s, x, S, u]);
  let N = (0, X.useCallback)(() => {
    u?.();
    c(D);
  }, [c, D, u]);
  let P = (0, X.useCallback)(e => {
    u?.();
    a(e);
  }, [a, u]);
  let F = b || d || f || p;
  let I = x.formatMessage(Z.title);
  let L = x.formatMessage(Z.enableLabel);
  let R = x.formatMessage(Z.defaultEnableDescription);
  let z = x.formatMessage(Z.webhookPlaceholder);
  let B = y ?? <T checked={e} disabled={F} onCheckedChange={P} aria-label={g ?? L} />;
  let V = (0, X.useMemo)(() => {
    let e = r;
    if (!e || e.ok) {
      return null;
    } else {
      return x.formatMessage(Z.webhookValidationDefaultReason);
    }
  }, [x, r]);
  let H = (0, X.useMemo)(() => {
    if (!V) {
      return null;
    }
    let e = r?.validatedUrl ? pe(r.validatedUrl) : null;
    if (e) {
      return x.formatMessage(Z.webhookValidationWarning, {
        webhookUrl: e,
        reason: V
      });
    } else {
      return x.formatMessage(Z.webhookValidationWarningWithoutUrl, {
        reason: V
      });
    }
  }, [x, V, r]);
  let U = i === `unsafe_endpoint` ? x.formatMessage(Z.unsafeWebhookEndpoint) : ``;
  let W = w || U;
  let G = e || !!U || !!H || S !== t || D !== n;
  const Component = `div`;
  const Component2 = `div`;
  return <Component2 className={(0, de.default)(b && `opacity-50 pointer-events-none`)}><q.Group title={m ?? I} subtitle={h}><q.Item title={g ?? L} subtitle={_ ?? R}>{B}</q.Item><_Component4 initial={false} mode={`popLayout`} className={(0, de.default)(!G && `!border-t-0`)}><_Component3 key={G ? `settings` : `hidden`}>{G && <Component className={`divide-y divide-soft`}><q.TextItem name={`org.audit-log.webhook-url`} track={false} controlClassName={`w-full sm:w-80 [&>div:has(>input)]:pe-[3px]`} error={!!W} message={W || undefined} value={S} onChange={A} placeholder={v ?? z} title={x.formatMessage(Z.webhookLabel)} disabled={F} trailingAccessory={<_Component size={`tiny`} variant={`primary`} disabled={F || !S || S === t} onClick={M}>{x.formatMessage(Z.saveButton)}</_Component>} /><q.TextItem name={`org.audit-log.auth-header`} track={false} controlClassName={`w-full sm:w-80 [&>div:has(>input)]:pe-[3px]`} value={D} onChange={j} placeholder={x.formatMessage(Z.authHeaderPlaceholder)} title={x.formatMessage(Z.authHeaderLabel)} type={`text`} disabled={F} trailingAccessory={<_Component size={`tiny`} variant={`primary`} disabled={F || D === n} onClick={N}>{x.formatMessage(Z.saveButton)}</_Component>} /><_Component4 initial={false} mode={`popLayout`} className={(0, de.default)(!H && `!border-t-0`)}><_Component3 key={H ? `warning` : `no-warning`}>{H && <_Component2 variant={`small`} color={`caution`} className={`pl-4 mt-2`}>{H}</_Component2>}</_Component3></_Component4></Component>}</_Component3></_Component4></q.Group></Component2>;
});
var he = ({
  reason: e
}) => H({
  key: `audit_log_enabled`,
  reason: e
});
var ge = ({
  reason: e
}) => H({
  key: `audit_log_webhook_auth_header_token`,
  reason: e
});
var _e = ({
  reason: e
}) => H({
  key: `audit_log_webhook_url`,
  reason: e
});
var ve = _(async () => {
  let {
    EnterprisePremiumSecureUpgradeModal: e
  } = await E(async () => {
    let {
      EnterprisePremiumSecureUpgradeModal: e
    } = await import(`./EnterprisePremiumSecureUpgradeModal__v2-VN3HTFa9.js`);
    return {
      EnterprisePremiumSecureUpgradeModal: e
    };
  }, __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19]), import.meta.url);
  return {
    default: e
  };
});
var ye = `AUDIT_LOG_WEBHOOK_UNSAFE_ENDPOINT`;
var be = `org_data_privacy`;
var _Component15 = ({
  premiumSecureEligibility: e
}) => {
  let t = `new-org-panel-audit-log-settings`;
  let {
    $t: n
  } = k();
  let {
    openModal: r
  } = d();
  let {
    track: i
  } = u();
  let {
    organization: s
  } = A({
    reason: t
  });
  let {
    mutate: c,
    isPending: l
  } = he({
    reason: t
  });
  let {
    mutate: f,
    isPending: m
  } = _e({
    reason: t
  });
  let {
    mutate: g,
    isPending: _
  } = ge({
    reason: t
  });
  let [v, b] = (0, X.useState)(null);
  let [x, S] = (0, X.useState)(null);
  let {
    hasActiveSubscription: C,
    subscriptionSource: w
  } = h();
  let E = C && w === `enterprise`;
  let D = e?.is_premium_secure_eligible ?? false;
  let j = s?.settings;
  let M = j?.audit_log_enabled ?? false;
  let P = j?.audit_log_webhook_url ?? null;
  let F = E ? undefined : n({
    defaultMessage: `Complete billing to enable this feature`,
    id: `e2d1f80c17`
  });
  let I = (0, X.useCallback)(() => {
    r(ve, {}, {
      replace: true
    });
  }, [r]);
  let L = (0, X.useCallback)((e, t) => {
    let n = e.auditLogWebhookValidation;
    b(n ? {
      ...n,
      validatedUrl: t
    } : null);
  }, []);
  let R = (0, X.useCallback)(() => {
    b(null);
    S(null);
  }, []);
  let z = (0, X.useCallback)(e => {
    if (e instanceof y && e.detail?.error_code === ye) {
      S(`unsafe_endpoint`);
    }
  }, []);
  let B = (0, X.useCallback)(e => {
    R();
    i(p({
      surface: be,
      setting: `enabled`,
      enabled: e
    }));
    c(e, {
      onError: z,
      onSuccess: e => {
        L(e, P);
      }
    });
  }, [R, P, c, z, L, i]);
  let ee = (0, X.useCallback)(e => {
    R();
    i(p({
      surface: be,
      setting: `webhook_url`,
      enabled: null
    }));
    f(e, {
      onError: z,
      onSuccess: t => {
        L(t, e);
      }
    });
  }, [R, f, z, L, i]);
  let te = (0, X.useCallback)(e => {
    R();
    i(p({
      surface: be,
      setting: `webhook_auth_header`,
      enabled: null
    }));
    g(e, {
      onError: z,
      onSuccess: e => {
        L(e, P);
      }
    });
  }, [R, P, g, z, L, i]);
  let V = X.memo(function () {
    return <_Component variant={`secondary`} size={`small`} leadingAccessory={N(`credit-card`)} trailingAccessory={N(`arrow-up-right`)} disabled={!E} onClick={I} track={se({
      name: `enterprise premium secure upgrade modal opened`,
      data: {
        source: `audit_log`
      }
    })}><O defaultMessage={`Upgrade`} id={`49c1d2d4c4`} /></_Component>;
  });
  let H = X.memo(function () {
    if (D) {
      return <T checked={M} disabled={l || m || _} onCheckedChange={() => {
        B(!M);
      }} aria-label={n({
        defaultMessage: `Enable Audit Log`,
        id: `7a7cf5c5c6`
      })} />;
    } else if (F) {
      const Component3 = `span`;
      return <_Component5 content={F}><Component3 className={`inline-flex`}><V /></Component3></_Component5>;
    } else {
      return <V />;
    }
  });
  if (s) {
    return <J.Registered name={`org.audit-log.enable`}>{({
        label: e,
        description: t
      }) => <_Component6 enabled={M} webhookUrl={P || ``} webhookAuthHeader={j?.audit_log_webhook_auth_header_token || ``} webhookValidationWarning={v} webhookUrlSaveError={x} onWebhookValidationWarningClear={R} onEnabledChange={B} onSaveWebhookUrl={ee} onSaveAuthHeader={te} isUpdatingEnabled={l} isUpdatingWebhookUrl={m} isUpdatingAuthHeader={_} enableLabel={e} enableDescription={t} customCTA={<H />} />}</J.Registered>;
  } else {
    return null;
  }
};
var Se = ({
  reason: e
}) => {
  let {
    queryClient: t,
    organization: n,
    orgDataKey: r
  } = U({
    reason: e
  });
  return I({
    mutationFn: async t => G({
      orgUUID: n?.uuid,
      update: {
        settings: {
          disabled_models: t
        }
      },
      reason: e
    }),
    onMutate: async e => {
      await t.cancelQueries({
        queryKey: r
      });
      let n = t.getQueryData(r)?.organization?.settings?.disabled_models || [];
      t.setQueryData(r, t => {
        if (!t?.organization) {
          return t;
        }
        let n = t.organization.settings?.disabled_models ?? [];
        let r = e.enabled ? n.filter(t => t !== e.model) : [...n, e.model];
        return {
          ...t,
          organization: {
            ...t.organization,
            settings: {
              ...t.organization.settings,
              disabled_models: r
            }
          }
        };
      });
      return {
        previousDisabledModels: n
      };
    },
    onError: (e, n, i) => {
      if (i?.previousDisabledModels) {
        t.setQueryData(r, e => e?.organization?.settings ? {
          ...e,
          organization: {
            ...e.organization,
            settings: {
              ...e.organization.settings,
              disabled_models: i.previousDisabledModels
            }
          }
        } : e);
      }
    },
    onSuccess: e => {
      W({
        queryClient: t
      })(e);
      V(t);
    }
  });
};
var Ce = ({
  reason: e
}) => {
  let {
    queryClient: t,
    organization: n,
    orgDataKey: r
  } = U({
    reason: e
  });
  return I({
    mutationFn: async t => G({
      orgUUID: n?.uuid,
      update: {
        settings: {
          disabled_video_models: t
        }
      },
      reason: e
    }),
    onMutate: async e => {
      await t.cancelQueries({
        queryKey: r
      });
      let n = t.getQueryData(r)?.organization?.settings?.disabled_video_models ?? [];
      t.setQueryData(r, t => t?.organization ? {
        ...t,
        organization: {
          ...t.organization,
          settings: {
            ...t.organization.settings,
            disabled_video_models: e
          }
        }
      } : t);
      return {
        previousDisabledVideoModels: n
      };
    },
    onError: (e, n, i) => {
      if (i) {
        t.setQueryData(r, e => e?.organization?.settings ? {
          ...e,
          organization: {
            ...e.organization,
            settings: {
              ...e.organization.settings,
              disabled_video_models: i.previousDisabledVideoModels
            }
          }
        } : e);
      }
    },
    onSuccess: W({
      queryClient: t
    })
  });
};
var we = {
  MOONSHOT_AI: D({
    label: {
      defaultMessage: `Moonshot AI`,
      id: `43eff1001f`
    },
    description: {
      defaultMessage: `Kimi models from Moonshot AI.`,
      id: `34ef833b92`
    },
    ariaLabel: {
      defaultMessage: `Toggle Moonshot AI model availability`,
      id: `6c6616a192`
    }
  }),
  DEEPSEEK: D({
    label: {
      defaultMessage: `DeepSeek`,
      id: `1526e8a9c4`
    },
    description: {
      defaultMessage: `DeepSeek models from DeepSeek.`,
      id: `f160d42fb9`
    },
    ariaLabel: {
      defaultMessage: `Toggle DeepSeek model availability`,
      id: `aa6ee4b1c3`
    }
  }),
  ANTHROPIC: D({
    label: {
      defaultMessage: `Anthropic`,
      id: `a8fc1a38d1`
    },
    description: {
      defaultMessage: `Claude models from Anthropic.`,
      id: `33b50d707c`
    },
    ariaLabel: {
      defaultMessage: `Toggle Anthropic model availability`,
      id: `e9c14ac067`
    }
  }),
  XAI: D({
    label: {
      defaultMessage: `xAI`,
      id: `a0e0268aae`
    },
    description: {
      defaultMessage: `Grok models from xAI.`,
      id: `29ac1f0e5c`
    },
    ariaLabel: {
      defaultMessage: `Toggle xAI model availability`,
      id: `6eb30ae9d2`
    }
  }),
  NVIDIA: D({
    label: {
      defaultMessage: `NVIDIA`,
      id: `0fdc9ac729`
    },
    description: {
      defaultMessage: `Nemotron models from NVIDIA`,
      id: `ef4c0c3f1b`
    },
    ariaLabel: {
      defaultMessage: `Toggle NVIDIA model availability`,
      id: `127a77a419`
    }
  }),
  ZAI: D({
    label: {
      defaultMessage: `zAI`,
      id: `80587cf5e8`
    },
    description: {
      defaultMessage: `GLM models from zAI.`,
      id: `ea79fd822f`
    },
    ariaLabel: {
      defaultMessage: `Toggle zAI model availability`,
      id: `2a9ddc211f`
    }
  })
};
var Q = ({
  model: e
}) => {
  let t = `model-provider-toggle-row`;
  let {
    $t: n
  } = k();
  let {
    organization: r
  } = A({
    reason: t
  });
  let {
    isPending: i,
    mutate: a
  } = Se({
    reason: t
  });
  let o = (0, X.useCallback)(t => a({
    model: e,
    enabled: t
  }), [a, e]);
  let s = we[e];
  if (!s) {
    return null;
  }
  let c = !(r?.settings?.disabled_models || []).includes(e);
  return <q.ToggleItem name={`org.model-provider.enabled`} title={n(s.label)} subtitle={n(s.description)} aria-label={n(s.ariaLabel)} value={c} disabled={i} onChange={o} key={e} />;
};
var Te = ({
  ariaLabel: e,
  description: t,
  label: n,
  model: r
}) => {
  let i = `video-model-toggle-row`;
  let {
    track: a
  } = u();
  let {
    organization: o
  } = A({
    reason: i
  });
  let {
    isGov: s
  } = P({
    reason: i
  });
  let {
    isPending: c,
    mutate: l
  } = Ce({
    reason: i
  });
  let d = o?.settings?.disabled_video_models ?? g;
  let f = !s && !d.includes(r);
  let p = (0, X.useCallback)(e => {
    let t = e ? d.filter(e => e !== r) : [...d, r];
    l(t, {
      onSuccess: () => a(m({
        name: `org video model setting toggled`,
        data: {
          orgUUID: o?.uuid ?? null,
          setting: `disabled_video_models`,
          model: r,
          enabled: e
        }
      }))
    });
  }, [d, r, l, a, o?.uuid]);
  return <q.ToggleItem name={`org.model-provider.enabled`} title={n} subtitle={t} aria-label={e} value={f} disabled={c || s} onChange={p} track={false} />;
};
var Ee = ({
  reason: e
}) => {
  let t = F();
  return K({
    key: `disable_preview`,
    reason: e,
    onSuccess: () => V(t)
  });
};
var De = ({
  label: e,
  description: t,
  ariaLabel: n
}) => {
  let r = `preview-models-toggle-row`;
  let {
    organization: i
  } = A({
    reason: r
  });
  let {
    isPending: a,
    mutate: o
  } = Ee({
    reason: r
  });
  let s = i?.settings;
  let c = s?.disable_preview;
  let l = s?.model_providers_enabled_by_default ?? true;
  let u = c == null ? l : !c;
  let d = (0, X.useCallback)(e => o(!e), [o]);
  return <q.ToggleItem name={`org.model-provider.preview`} title={e} subtitle={t} aria-label={n} value={u} disabled={a} onChange={d} />;
};
var Oe = `SELF_SERVE`;
var _Component9 = ({
  model: e,
  label: t,
  description: n,
  ariaLabel: r,
  modalTitle: i,
  retentionNotice: a
}) => {
  let o = `zdr-model-toggle-row`;
  let {
    organization: s
  } = A({
    reason: o
  });
  let [c, l] = (0, X.useState)(false);
  let {
    isPending: u,
    mutate: d
  } = Se({
    reason: o
  });
  let f = !(s?.settings?.disabled_models || []).includes(e);
  let p = !!s?.org_service_type && s.org_service_type !== Oe;
  let m = (0, X.useCallback)(() => {
    if (!f && p) {
      l(true);
      return;
    }
    d({
      model: e,
      enabled: !f
    });
  }, [f, p, d, e]);
  return <Y.Fragment><q.ToggleItem name={`org.model-provider.zdr-enabled`} title={t} subtitle={n} aria-label={r} value={f} disabled={u} onChange={m} /><_Component7 isOpen={c} title={i} retentionNotice={a} onClose={() => l(false)} onConfirm={() => d({
      model: e,
      enabled: true
    })} /></Y.Fragment>;
};
var Ae = () => {
  let {
    $t: e
  } = k();
  let {
    title: t,
    retentionNotice: n
  } = ue();
  let {
    variation: r
  } = oe();
  return <J.Group name={`org.model-provider`} subtitle={e(r ? {
    defaultMessage: `Configure the AI models available to your organization's users. Core models from Google and OpenAI are always enabled.`,
    id: `3e73cecf33`
  } : {
    defaultMessage: `Configure the AI models available to your organization's users. Core models from Anthropic, Google, and OpenAI are always enabled.`,
    id: `52282ecf53`
  })}><J.Registered name={`org.model-provider.default-permissions`}>{() => <_Component8 />}</J.Registered><J.Registered name={`org.model-provider.preview`}>{({
        label: t,
        description: n
      }) => <De label={t} description={n} ariaLabel={e({
        defaultMessage: `Toggle Perplexity preview model availability`,
        id: `35c0ad0b2f`
      })} />}</J.Registered><J.Registered name={`org.model-provider.nvidia`}>{() => <Q model={`NVIDIA`} />}</J.Registered><J.Registered name={`org.model-provider.xai`}>{() => <Q model={`XAI`} />}</J.Registered><J.Registered name={`org.model-provider.zai`}>{() => <Q model={`ZAI`} />}</J.Registered><J.Registered name={`org.model-provider.moonshot`}>{() => <Q model={`MOONSHOT_AI`} />}</J.Registered><J.Registered name={`org.model-provider.deepseek`}>{() => <Q model={`DEEPSEEK`} />}</J.Registered>{r && <J.Registered name={`org.model-provider.anthropic`}>{() => <Q model={`ANTHROPIC`} />}</J.Registered>}<J.Registered name={`org.model-provider.fable`}>{() => <_Component9 model={`FABLE`} label={e({
        defaultMessage: `Fable`,
        id: `97c04af46a`
      })} description={e({
        defaultMessage: `Fable model from Anthropic`,
        id: `3418b5c5f9`
      })} ariaLabel={e({
        defaultMessage: `Toggle Fable model availability`,
        id: `327659a416`
      })} modalTitle={t} retentionNotice={n} />}</J.Registered><J.Registered name={`org.model-provider.seedance`}>{({
        label: t,
        description: n
      }) => <Te model={`seeddance`} label={t} description={n} ariaLabel={e({
        defaultMessage: `Toggle Seedance model availability`,
        id: `cf5503e965`
      })} />}</J.Registered><J.Registered name={`org.model-provider.minimax`}>{({
        label: t,
        description: n
      }) => <Te model={`minimax_h3`} label={t} description={n} ariaLabel={e({
        defaultMessage: `Toggle MiniMax model availability`,
        id: `eea15a5633`
      })} />}</J.Registered></J.Group>;
};
var je = {
  getKey: () => L.makeEphemeralQueryKey(`/rest/enterprise/organization/bulk-delete-memories`, `POST`),
  getOptions: ({
    reason: e
  }, t) => ({
    mutationKey: je.getKey(),
    mutationFn: async () => {
      let {
        error: t,
        response: n
      } = await v.POST(`/rest/enterprise/organization/bulk-delete-memories`, e);
      if (t) {
        throw new y(`API_CLIENTS_ERROR`, {
          cause: t,
          status: n.status ?? 0
        });
      }
    },
    ...t
  })
};
var Me = ({
  isOpen: e,
  onClose: t,
  onConfirm: n
}) => {
  let {
    $t: r
  } = k();
  const Component4 = `p`;
  const Component5 = `p`;
  const Component6 = `div`;
  let a = (0, X.useMemo)(() => ({
    intent: `destructive`,
    title: r({
      defaultMessage: `Delete existing memories`,
      id: `4de9262a17`
    }),
    confirmLabel: r({
      defaultMessage: `Confirm deletion`,
      id: `a82582b3e2`
    }),
    body: <Component6 className={`flex flex-col gap-2`}><Component4><O defaultMessage={`This will permanently delete all saved memories for every member of your organization.`} id={`6b1cbb5aaf`} /></Component4><Component5><O defaultMessage={`This action cannot be undone.`} id={`cda042aa2a`} /></Component5></Component6>,
    onConfirm: n,
    onClose: t
  }), [r, t, n]);
  if (e) {
    return <_Component0 modal={j} props={a} />;
  } else {
    return null;
  }
};
var Ne = ({
  reason: e
}) => K({
  key: `memory_reference_saved_memories`,
  reason: e
});
var Pe = ({
  reason: e
}) => K({
  key: `memory_reference_search_library`,
  reason: e
});
var Fe = ({
  surface: e
}) => {
  let t = `enterprise-memory-settings`;
  let {
    $t: n
  } = k();
  let {
    track: r
  } = u();
  let {
    openToast: i
  } = M();
  let {
    organization: a
  } = A({
    reason: t,
    shouldRefetchOnMount: `always`,
    shouldRefetchOnWindowFocus: `always`
  });
  let {
    mutate: s,
    isPending: c
  } = Pe({
    reason: t
  });
  let {
    mutate: l,
    isPending: d
  } = Ne({
    reason: t
  });
  let {
    mutate: p,
    isPending: m
  } = K({
    key: `brain_enabled`,
    reason: t
  });
  let {
    mutate: h,
    isPending: g
  } = K({
    key: `ideas_for_you_enabled`,
    reason: t
  });
  let _ = (0, X.useCallback)((t, n) => {
    r(f({
      name: `enterprise memory setting toggled`,
      data: {
        orgUUID: a?.uuid ?? null,
        surface: e,
        setting: t,
        enabled: n
      }
    }));
  }, [a?.uuid, e, r]);
  let {
    mutateAsync: v
  } = Ie({
    onSuccess: () => {
      r(f({
        name: `enterprise memory deletion succeeded`,
        data: {
          orgUUID: a?.uuid ?? null,
          surface: e
        }
      }));
      i({
        message: n({
          defaultMessage: `All memories have been marked for deletion`,
          id: `c196466a38`
        }),
        variant: `success`,
        timeoutSeconds: 3,
        dedupKey: `bulk-delete-memories`
      });
    },
    onError: () => {
      r(f({
        name: `enterprise memory deletion failed`,
        data: {
          orgUUID: a?.uuid ?? null,
          surface: e
        }
      }));
      i({
        message: n({
          defaultMessage: `Something went wrong. Please try again.`,
          id: `fcf2c30aa0`
        }),
        variant: `error`,
        timeoutSeconds: 5,
        dedupKey: `bulk-delete-memories`
      });
    }
  });
  let [y, b] = (0, X.useState)(false);
  let x = (0, X.useCallback)(() => b(false), []);
  let S = (0, X.useCallback)(() => {
    r(f({
      name: `enterprise memory deletion started`,
      data: {
        orgUUID: a?.uuid ?? null,
        surface: e
      }
    }));
    b(true);
  }, [a?.uuid, e, r]);
  let C = (0, X.useCallback)(() => v(), [v]);
  let w = (0, X.useCallback)(e => s(e, {
    onSuccess: () => _(`referenceSearchLibrary`, e)
  }), [s, _]);
  let T = (0, X.useCallback)(e => l(e, {
    onSuccess: () => _(`referenceSavedMemories`, e)
  }), [l, _]);
  let E = (0, X.useCallback)(e => p(e, {
    onSuccess: () => _(`brainEnabled`, e)
  }), [p, _]);
  let D = (0, X.useCallback)(e => h(e, {
    onSuccess: () => _(`ideasForYouEnabled`, e)
  }), [h, _]);
  if (a) {
    return <J.Group name={`org.memory`} id={`memory`}><J.ToggleItem name={`org.memory.reference-search-library`} aria-label={n({
        defaultMessage: `Toggle reference search library`,
        id: `c2fa16d51d`
      })} disabled={c} value={!!a?.settings?.memory_reference_search_library} onChange={w} track={false} /><J.ToggleItem name={`org.memory.reference-saved-memories`} aria-label={n({
        defaultMessage: `Toggle reference saved memories`,
        id: `d81e25fd3b`
      })} disabled={d} value={!!a?.settings?.memory_reference_saved_memories} onChange={T} track={false} /><J.ToggleItem name={`org.memory.enable-brain`} aria-label={n({
        defaultMessage: `Toggle BRAIN knowledge`,
        id: `21947f79f0`
      })} disabled={m} value={!!a?.settings?.brain_enabled} onChange={E} track={false} /><J.ToggleItem name={`org.memory.ideas-for-you`} aria-label={n({
        defaultMessage: `Toggle Ideas for You`,
        id: `5f96a4e027`
      })} disabled={g} value={a?.settings?.ideas_for_you_enabled ?? true} onChange={D} track={false} /><q.Item title={n({
        defaultMessage: `Delete existing memories`,
        id: `e296a5f0b7`
      })} subtitle={n({
        defaultMessage: `Permanently delete all saved memories for every member of your organization`,
        id: `9e96944c4b`
      })}><Y.Fragment><_Component size={`small`} variant={`secondary`} intent={`destructive`} leadingAccessory={N(`trash`)} onClick={S}><O defaultMessage={`Delete all`} id={`972796a46d`} /></_Component><Me isOpen={y} onClose={x} onConfirm={C} /></Y.Fragment></q.Item></J.Group>;
  } else {
    return null;
  }
};
var Ie = ({
  onSuccess: e,
  onError: t
}) => I(je.getOptions({
  reason: `bulk-delete-memories-trigger`
}, {
  onSuccess: e,
  onError: t
}));
var Le = ({
  reason: e
}) => K({
  key: `always_incognito`,
  reason: e
});
var Re = ({
  reason: e
}) => K({
  key: `thread_retention_seconds`,
  reason: e
});
var _Component13 = X.memo(function ({
  isOpen: e,
  onClose: t,
  onConfirm: n,
  newRetentionSeconds: r
}) {
  let {
    $t: i
  } = k();
  let a = (0, X.useMemo)(() => {
    if (!r) {
      return null;
    }
    let e = new Date();
    e.setSeconds(e.getSeconds() - r);
    return e;
  }, [r]);
  const Component7 = `p`;
  const Component8 = `li`;
  const Component9 = `li`;
  const Component10 = `li`;
  const Component11 = `ul`;
  const Component12 = `p`;
  const Component13 = `div`;
  return <_Component10 isOpen={e} onClose={t} size={`medium`}><C title={i({
      defaultMessage: `Confirm Data Retention Change`,
      id: `d00396a325`
    })} /><_Component1><Component13 className={`gap-4 flex flex-col`}><B variant={`warning`} leadingAccessory={N(`alert-triangle`)} title={i({
          defaultMessage: `Shortening the retention period will permanently delete older data`,
          id: `6a3a2b81e6`
        })} /><Component7><O defaultMessage={`You are about to change your data retention period from a longer to a shorter window. Please note:`} id={`37783218d2`} /></Component7><Component11 className={`list-disc space-y-2 pl-5`}>{a !== null && <Component8><O defaultMessage={`Sessions with last activity before {cutoffDate, date, ::yMdjms} will become inaccessible immediately and permanently deleted within 7 days.`} id={`f031d9b77e`} values={{
              cutoffDate: a
            }} /></Component8>}<Component9><O defaultMessage={`The retention policy does not apply to any sessions created by members prior to joining the Organization.`} id={`748b568626`} /></Component9><Component10><O defaultMessage={`This action cannot be undone once confirmed.`} id={`7709321b8a`} /></Component10></Component11><Component12><O defaultMessage={`Are you sure you want to change the retention period?`} id={`e0d6fcbec8`} /></Component12></Component13></_Component1><S><_Component variant={`text`} onClick={t}><O defaultMessage={`Cancel`} id={`15567fc08c`} /></_Component><_Component variant={`tonal`} intent={`destructive`} onClick={n}><O defaultMessage={`Confirm Change`} id={`e844365fa0`} /></_Component></S></_Component10>;
});
var Be = _(async () => {
  let {
    EnterprisePremiumSecureUpgradeModal: e
  } = await E(async () => {
    let {
      EnterprisePremiumSecureUpgradeModal: e
    } = await import(`./EnterprisePremiumSecureUpgradeModal__v2-VN3HTFa9.js`);
    return {
      EnterprisePremiumSecureUpgradeModal: e
    };
  }, __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19]), import.meta.url);
  return {
    default: e
  };
});
var $ = 86400;
var Ve = ({
  premiumSecureEligibility: e
}) => {
  let t = `org-data-retention-settings`;
  let {
    $t: n
  } = k();
  let r = k();
  let {
    openModal: i
  } = d();
  let {
    track: a
  } = u();
  let {
    organization: o
  } = A({
    reason: t
  });
  let {
    mutate: s,
    isPending: l
  } = Le({
    reason: t
  });
  let {
    mutate: f,
    isPending: p
  } = Re({
    reason: t
  });
  let {
    hasActiveSubscription: m,
    subscriptionSource: g
  } = h();
  let _ = m && g === `enterprise`;
  let v = e?.is_premium_secure_eligible ?? false;
  let [y, b] = (0, X.useState)(false);
  let [x, S] = (0, X.useState)(null);
  let C = (0, X.useMemo)(() => [{
    label: n({
      defaultMessage: `Retained until deleted`,
      id: `34c13ae224`
    }),
    value: `infinite`
  }, {
    label: n({
      defaultMessage: `1 day`,
      id: `2ef3975761`
    }),
    value: $.toString()
  }, {
    label: n({
      defaultMessage: `7 days`,
      id: `4187458130`
    }),
    value: ($ * 7).toString()
  }, {
    label: n({
      defaultMessage: `30 days`,
      id: `c5b04586fc`
    }),
    value: ($ * 30).toString()
  }, {
    label: n({
      defaultMessage: `60 days`,
      id: `08269380e8`
    }),
    value: ($ * 60).toString()
  }, {
    label: n({
      defaultMessage: `90 days`,
      id: `140a722938`
    }),
    value: ($ * 90).toString()
  }, {
    label: n({
      defaultMessage: `180 days`,
      id: `a278b8b5db`
    }),
    value: ($ * 180).toString()
  }, {
    label: n({
      defaultMessage: `1 year`,
      id: `15f0e58828`
    }),
    value: ($ * 365).toString()
  }], [n]);
  let T = o?.settings?.thread_retention_seconds;
  let E = C.find(e => e.value === T?.toString()) || C[0];
  let D = e => {
    if (e == null) {
      return ``;
    }
    let t = C.find(t => t.value === e.toString());
    if (t) {
      return t.label;
    } else {
      return ``;
    }
  };
  let O = (0, X.useCallback)(e => {
    let t = e === `null` ? null : parseInt(e);
    let n = T ?? Infinity;
    if (t !== null && (n === null || t < n)) {
      S(t);
      b(true);
    } else {
      f(t);
    }
  }, [T, f, b, S]);
  let j = (0, X.useCallback)(() => {
    f(x);
    b(false);
    S(null);
  }, [f, x, b, S]);
  if (o) {
    return <q.Group title={r.formatMessage({
      defaultMessage: `Data Retention`,
      id: `a0e9cf6798`
    })} subtitle={r.formatMessage({
      defaultMessage: `Files attached to Sessions are retained for 7 days. Files uploaded to your Organization's file repository or to projects are retained until deleted. Pages and projects are retained until deleted.`,
      id: `eba5241f2b`
    })}><J.ToggleItem name={`org.data-retention.always-incognito`} disabled={l} value={o?.settings?.always_incognito} onChange={s} aria-label={n({
        defaultMessage: `Enforce Incognito Mode`,
        id: `1228c72802`
      })} />{v ? <J.SelectItem name={`org.data-retention.session-retention`} controlClassName={`!w-fit`} disabled={p || !!o.settings?.always_incognito} value={o.settings?.always_incognito ? $.toString() : E?.value ?? $.toString()} onChange={O} options={C} /> : <J.Item name={`org.data-retention.session-retention`}><_Component12 text={n({
          defaultMessage: `Upgrade`,
          id: `cf82c82e80`
        })} toolTip={_ ? undefined : n({
          defaultMessage: `Complete billing to enable this feature`,
          id: `b668c7f509`
        })} size={`small`} variant={`border`} icon={N(`credit-card`)} trailingComponent={<_Component11 icon={N(`arrow-up-right`)} size={`small`} />} disabled={!_} onClick={() => {
          a(se({
            name: `enterprise premium secure upgrade modal opened`,
            data: {
              source: `data_retention`
            }
          }));
          i(Be, {}, {
            replace: true
          });
        }} /></J.Item>}<_Component13 isOpen={y} onClose={() => {
        b(false);
        S(null);
      }} onConfirm={j} currentRetention={D(T)} newRetentionSeconds={x} /></q.Group>;
  } else {
    return null;
  }
};
var He = ({
  reason: e
}) => K({
  key: `public_page_sharing_allowed`,
  reason: e
});
var Ue = ({
  reason: e
}) => K({
  key: `public_collection_sharing_allowed`,
  reason: e
});
var We = ({
  reason: e
}) => K({
  key: `public_thread_sharing_allowed`,
  reason: e
});
var Ge = D({
  space: {
    defaultMessage: `Allow public Space sharing`,
    id: `326942510e`
  },
  project: {
    defaultMessage: `Allow public project sharing`,
    id: `81a58d0cf9`
  }
});
var Ke = ({
  orgUUID: e,
  sharingType: t,
  setting: n,
  enabled: r,
  surface: i
}) => ({
  event: `org public sharing setting toggled`,
  data: {
    orgUUID: e,
    sharingType: t,
    setting: n,
    enabled: r,
    surface: i
  }
});
var _Component14 = ({
  surface: e
}) => {
  let t = `public-sharing-settings`;
  let {
    $t: n
  } = k();
  let {
    track: r
  } = u();
  let {
    organization: i
  } = A({
    reason: t
  });
  let {
    mutate: a,
    isPending: o
  } = We({
    reason: t
  });
  let {
    mutate: s,
    isPending: c
  } = He({
    reason: t
  });
  let {
    mutate: l,
    isPending: d
  } = Ue({
    reason: t
  });
  let f = i?.uuid ?? null;
  let p = (0, X.useCallback)(t => {
    a(t, {
      onSuccess: () => r(Ke({
        orgUUID: f,
        sharingType: `thread`,
        setting: `public_thread_sharing_allowed`,
        enabled: t,
        surface: e
      }))
    });
  }, [a, r, f, e]);
  let m = (0, X.useCallback)(t => {
    s(t, {
      onSuccess: () => r(Ke({
        orgUUID: f,
        sharingType: `page`,
        setting: `public_page_sharing_allowed`,
        enabled: t,
        surface: e
      }))
    });
  }, [s, r, f, e]);
  let h = (0, X.useCallback)(t => {
    l(t, {
      onSuccess: () => r(Ke({
        orgUUID: f,
        sharingType: `space`,
        setting: `public_collection_sharing_allowed`,
        enabled: t,
        surface: e
      }))
    });
  }, [l, r, f, e]);
  if (i) {
    return <Y.Fragment><J.ToggleItem name={`org.public-sharing.session`} disabled={o} value={!!i?.settings?.public_thread_sharing_allowed} onChange={p} aria-label={n({
        defaultMessage: `Allow public session sharing`,
        id: `01722c20e4`
      })} track={false} /><J.ToggleItem name={`org.public-sharing.page`} disabled={c} value={!!i?.settings?.public_page_sharing_allowed} onChange={m} aria-label={n({
        defaultMessage: `Allow public page sharing`,
        id: `0d624b17ad`
      })} track={false} /><J.ToggleItem name={`org.public-sharing.space`} disabled={d} value={!!i?.settings?.public_collection_sharing_allowed} onChange={h} aria-label={n(Ge.project)} track={false} /></Y.Fragment>;
  } else {
    return null;
  }
};
var Je = () => {
  let {
    $t: e
  } = k();
  return <q.Group title={e({
    defaultMessage: `Public sharing`,
    id: `0348a8075b`
  })}><_Component14 surface={`data_privacy`} /></q.Group>;
};
var Ye = ({
  reason: e
}) => {
  let t = F();
  return K({
    key: `viewer_analytics_enabled`,
    reason: e,
    onSuccess: (e, n) => {
      let r = ne();
      if (!n) {
        t.setQueriesData({
          queryKey: r
        }, null);
      }
      t.invalidateQueries({
        queryKey: r
      });
    }
  });
};
var Xe = `viewer-analytics-org-policy`;
var Ze = s;
var Qe = () => {
  let {
    $t: e
  } = k();
  let {
    track: t
  } = u();
  let {
    organization: n
  } = A({
    reason: Xe
  });
  let {
    mutate: r,
    isPending: i
  } = Ye({
    reason: Xe
  });
  let a = n?.settings?.viewer_analytics_enabled ?? true;
  let o = n?.uuid;
  let s = (0, X.useCallback)(e => r(e, {
    onSuccess: () => {
      if (e !== a && o) {
        t(Ze({
          name: `org viewer analytics setting toggled`,
          data: {
            orgUUID: o,
            setting: `viewer_analytics_enabled`,
            enabled: e,
            surface: `data_privacy`
          }
        }));
      }
    }
  }), [r, a, o, t]);
  if (n?.settings) {
    return <J.Group name={`org.viewer-analytics`}><J.ToggleItem name={`org.viewer-analytics.enabled`} value={a} disabled={i} onChange={s} aria-label={e({
        id: `24489417f2`,
        defaultMessage: `Enable viewer analytics`
      })} track={false} /></J.Group>;
  } else {
    return null;
  }
};
var $e = () => {
  let {
    premiumSecureEligibility: e
  } = re({
    reason: `org-data-privacy`
  });
  ie();
  const Component14 = `div`;
  const Component15 = `div`;
  return <q.Page instrumentationScope={`orgDataPrivacy`} title={<O {...ae[`org-data-privacy`].title} />}><Ve premiumSecureEligibility={e ?? null} /><Component14 id={`model-settings`}><Ae /></Component14><Component15 id={`audit-log`}><_Component15 premiumSecureEligibility={e ?? null} /></Component15><Fe surface={`dataAndPrivacy`} /><Qe /><Je /></q.Page>;
};
var et = X.memo(function () {
  let e = R();
  return <_Component16 state={e} Authorized={$e} />;
});
export { et as OrgDataPrivacyPage };
//# sourceMappingURL=https://pplx-static-sourcemaps.perplexity.ai/_spa/assets/data-privacy__v2-BW-NKPLB.js.map