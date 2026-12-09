import { o as e } from "./rolldown-runtime__v2-C0FnF6B9.js";
import { X as t, Y as n, Z as r } from "./vendors__v2-Dbxk2xdh.js";
import { Z as i, _t as _Component7, ct as _Component9, ft as s, rn as _Component, st as _Component2, ut as u, vn as _Component3 } from "./aether-core__v2-UFCM0Zh5.js";
import { Ar as f, En as p, Kr as m, cn as h, dr as g } from "./platform-core__v2-Ch2mF6Ku.js";
import { So as _ } from "./spa-metadata__v2-e8JgV8AV.js";
import { Ao as v, Ja as y, Za as b, jo as ee, ko as x } from "./spa-shell__v2-Dw8Ngwt2.js";
import { $t as S, At as C, Bt as _Component6, Di as T, Ft as E, Ht as D, Lt as O, Nt as _Component5, Ot as A, Rn as j, Ut as _Component10, Xt as M, nn as _Component0, qt as N, tn as P } from "./sidebar-host-shared__v2-yg1g7zz9.js";
import { $ as F, J as I, X as L, Z as R } from "./i18n__v2-BwL4A5jb.js";
import { br as z } from "./connectors-runtime__v2-7FIuXH3B.js";
import { i as re } from "./pplx-icons__v2-BXKW9GaC.js";
import { C as _Component11, Gt as ae, Wt as oe, bn as B, w as V } from "./ask-input__v2-DsGDlSnA.js";
import { t as se } from "./useOrganizationModelPreferences__v2-CsfFGjlz.js";
import { t as _Component4 } from "./SearchModelMenuItemIcon__v2-CFUzEm1M.js";
var H = r();
var le = e(n(), 1);
var U = e(t(), 1);
var W = (0, U.memo)(function ({
  layout: e = `inline`,
  hasFollowingContent: t = false
}) {
  R();
  return <_Component3 bg={`subtle`} noBorder={true} className={(0, le.default)(`border-soft flex items-center gap-1.5 border-t px-3 py-1.5`, e !== `mobile` && !t && `rounded-b-lg`, e === `desktop` && `-mx-1`, e === `desktop` && !t && `-mb-1`, e === `mobile` && `-mx-4`, e === `mobile` && !t && `-mb-[max(var(--safe-area-inset-bottom),_var(--spacing-8))] pb-[calc(max(var(--safe-area-inset-bottom),_var(--spacing-8))_+_var(--spacing-1-5))]`)}><_Component icon={re(`info-circle`)} size={`tiny`} color={`light`} /><_Component2 as={`span`} variant={`micro`} color={`light`}><I defaultMessage={`All models are US hosted`} id={`74134e972a`} /></_Component2></_Component3>;
});
var G = (0, U.memo)(function (e) {
  if (h()) {
    return <W {...e} />;
  } else {
    return null;
  }
});
function ue(e, t) {
  if (e) {
    if (t === `root`) {
      return `mobile`;
    } else {
      return `inline`;
    }
  } else {
    return `desktop`;
  }
}
var de = (0, U.memo)(function ({
  placement: e,
  showNotice: t = true,
  children: n
}) {
  let {
    isMobileStyle: r
  } = i();
  let a = h();
  let o = ue(r, e);
  let s = t && a;
  if (!s && n == null) {
    return null;
  } else {
    return <A>{s && <W layout={o} hasFollowingContent={n != null} />}{n}</A>;
  }
});
function fe(e) {
  let {
    $t: t
  } = R();
  if (e.audience === `internal`) {
    return {
      label: t({
        defaultMessage: `Internal`,
        id: `f59741002e`
      }),
      variant: `neutral`
    };
  }
  if (e.tag_text) {
    return {
      label: e.tag_text,
      variant: `info`
    };
  }
  if (e.is_default) {
    return {
      label: t({
        defaultMessage: `Default`,
        id: `b27c7c5ec9`
      }),
      variant: `neutral`
    };
  }
  if (e.subscription_tier === `max`) {
    return {
      label: t({
        defaultMessage: `Max`,
        id: `c558546db1`
      }),
      variant: `neutral`
    };
  }
  if (e.has_new_tag) {
    return {
      label: t({
        defaultMessage: `New`,
        id: `80743709ad`
      }),
      variant: `info`
    };
  }
}
var K = (0, U.memo)(function ({
  modelConfig: e,
  gateReason: t,
  gateSearchModelSelection: n,
  onModelSelectionAttempt: r,
  showHoverPopover: a = true
}) {
  let {
    isMobileStyle: o
  } = i();
  let s = fe(e);
  let c = e.non_reasoning_model ?? e.reasoning_model;
  let l = (0, U.useCallback)(() => {
    if (c) {
      let e = n(c);
      r?.({
        model: c,
        gated: e
      });
    }
  }, [c, n, r]);
  let {
    title: u,
    description: d,
    requiredTier: f
  } = V({
    gateReason: t
  });
  if (!c) {
    return null;
  }
  const Component = `span`;
  const Component2 = `span`;
  let p = <Component2 className={`flex items-center gap-1`}><Component translate={`no`}>{e.label}</Component>{s && <P variant={s.variant}>{s.label}</P>}</Component2>;
  const Component3 = `div`;
  let m = <Component3 className={`opacity-50 hover:opacity-100 transition-opacity`}><S onSelect={l} leadingAccessory={<_Component4 model={c} />} trailingAccessory={re(`lock`)}>{p}</S></Component3>;
  if (o || !a) {
    return m;
  } else {
    const Component4 = `div`;
    return <Component4 className={`opacity-50 hover:opacity-100 transition-opacity`}><E triggerElement={<_Component5 leadingAccessory={<_Component4 model={c} />} trailingAccessory={re(`lock`)} onTriggerSelect={l}>{p}</_Component5>} minWidthPx={280} maxWidthPx={280} openInstantly={true}><M trailingAccessory={<B requiredTier={f} />} subtitle={d}>{u}</M><S onSelect={l}>{t === `auth` ? <I defaultMessage={`Sign in`} id={`09f5b74931`} /> : <I defaultMessage={`Upgrade plan`} id={`3d54723f22`} />}</S></E></Component4>;
  }
});
var pe = L({
  defaultMessage: `Thinking`,
  id: `898f84381d`
});
var me = L({
  defaultMessage: `Fast`,
  id: `8aed7be427`
});
var he = L({
  defaultMessage: `Spends extra time reasoning step by step before answering. Best for complex or multi-step problems, but slower.`,
  id: `c62b00a2b0`
});
var ge = L({
  defaultMessage: `Faster responses, same quality. Uses more credits.`,
  id: `b112bf407d`
});
function _e({
  title: e,
  description: t,
  reasoningOption: n,
  fastOption: r
}) {
  let {
    $t: i
  } = R();
  let o = n != null || r != null;
  let s = e || t;
  let c = e ? t ?? undefined : undefined;
  const Component5 = `span`;
  const Component6 = `div`;
  return <Component6 className={`flex min-w-0 flex-col`}>{s && <M subtitle={c}>{e ? <Component5 translate={`no`}>{e}</Component5> : s}</M>}{o && <H.Fragment><_Component6 />{n && <_Component7 content={n.tooltip ?? i(he)} side={`right`}><O checked={n.disabled ? true : n.checked} onCheckedChange={n.onCheckedChange} disabled={n.disabled}><I {...pe} /></O></_Component7>}{r && <_Component7 content={i(ge)} side={`right`}><O checked={r.checked} onCheckedChange={r.onCheckedChange}><I {...me} /></O></_Component7>}</H.Fragment>}</Component6>;
}
const Component7 = `span`;
var ve = <Component7 className={`block size-4`} aria-hidden={true} />;
var _Component1 = (0, U.memo)(function ({
  checked: e,
  locked: t = false,
  onCheckedChange: n,
  modelConfig: r,
  requireModelVariants: i = true,
  label: o,
  subtitle: s,
  inset: c = true,
  ...l
}) {
  let {
    $t: u
  } = R();
  let d = (0, U.useMemo)(() => t || i && (!r?.non_reasoning_model || !r?.reasoning_model), [t, r, i]);
  if (d) {
    let t = u({
      defaultMessage: `{modelName} does not support reasoning`,
      id: `9f04679b8f`
    }, {
      modelName: r.label ?? `This model`
    });
    let i = u({
      defaultMessage: `{modelName} is a reasoning-only model`,
      id: `cad87851f1`
    }, {
      modelName: r.label ?? `This model`
    });
    return <_Component7 content={e ? i : t} side={`left`}><_Component8 checked={e} onCheckedChange={n} disabled={d} label={o} subtitle={s} inset={c} /></_Component7>;
  }
  return <_Component8 checked={e} onCheckedChange={n} disabled={d} label={o} subtitle={s} inset={c} {...l} />;
});
const Component8 = `span`;
var _Component8 = ({
  checked: e,
  onCheckedChange: t,
  disabled: n,
  label: r,
  subtitle: i,
  inset: a,
  ...o
}) => <O checked={e} onCheckedChange={t} disabled={n} subtitle={i} leadingAccessory={a ? ve : undefined} {...o}><Component8 className={a ? `text-secondary` : undefined}>{r ?? <I defaultMessage={`Thinking`} id={`898f84381d`} />}</Component8></O>;
var q = 1;
var xe = {
  version: q,
  preferences: {}
};
function Se() {
  let [e, t] = y(`modelOptionPreferences`, xe);
  let n = e.version === q ? e.preferences : g;
  let r = (0, U.useCallback)(e => n[e] ?? `base`, [n]);
  let i = (0, U.useCallback)((e, n) => {
    t(t => {
      let r = t.version === q ? t.preferences : g;
      let i = r[e];
      if (t.version === q && i === n) {
        return t;
      } else {
        return {
          version: q,
          preferences: {
            ...r,
            [e]: n
          }
        };
      }
    });
  }, [t]);
  return (0, U.useMemo)(() => ({
    getPreferredVariant: r,
    setPreferredVariant: i
  }), [r, i]);
}
var J = (0, U.createContext)(null);
J.displayName = `SearchModelSelectorVersionContext`;
function Ce() {
  let e = (0, U.useContext)(J);
  if (e == null) {
    throw Error(`useSearchModelPreferredOptions must be used within its provider`);
  }
  return e.preferredModelOptions;
}
function we({
  allowTextOnlyModels: e = true
} = {}) {
  return {
    allowTextOnlyModels: e
  };
}
var Te = (0, U.createContext)(false);
Te.displayName = `SearchModelNestingContext`;
var Y = F({
  disabledByOrganization: {
    defaultMessage: `Disabled by your organization`,
    id: `2db68dc193`
  },
  optionsButtonLabel: {
    defaultMessage: `{modelName} options`,
    id: `2bad11e83a`
  },
  reasoningOnlyTooltip: {
    defaultMessage: `{modelName} is a reasoning-only model`,
    id: `cad87851f1`
  },
  reasoningUnsupportedTooltip: {
    defaultMessage: `{modelName} does not support reasoning`,
    id: `9f04679b8f`
  },
  textOnlyPanelDescription: {
    defaultMessage: `{modelName} is a text only model. Images are not supported with this model.`,
    id: `a042deac89`
  }
}, {
  typed: true
});
var X = (0, U.memo)(function ({
  selection: e,
  lockThinking: t = false,
  modelConfig: n,
  onSelect: r,
  restrictions: a,
  disabledByOrganization: s = false,
  showHoverTooltips: u = true,
  onOptionChange: d,
  allowNestedHoverPopover: p = false,
  menuItemType: m = `radio`,
  ...h
}) {
  let {
    $t: g
  } = R();
  let _ = ee();
  let y = (0, U.useContext)(Te);
  let {
    isMobileStyle: b
  } = i();
  let [x, S] = (0, U.useState)(false);
  let C = fe(n);
  let w = n.non_reasoning_model;
  let T = n.reasoning_model;
  let O = n.speed_options?.find(({
    speed: e
  }) => e === `fast`)?.model ?? n.fast_model;
  let A = w ?? T;
  let j = e.fast ? `fast` : e.reasoning ? `reasoning` : `base`;
  let te = e.speedModel ?? (e.fast ? O : e.reasoning ? T : undefined) ?? A;
  let M = e.selected ? te : A;
  let F = t || !w || !T;
  let I = !!T;
  let L = !!O && !!w;
  let z = !!T && !w;
  let {
    getPreferredVariant: ie,
    setPreferredVariant: ae
  } = Ce();
  let oe = A ? ie(A) : `base`;
  let B = t && oe === `reasoning` ? `base` : oe;
  let V = z || (e.selected ? j === `reasoning` : B === `reasoning`);
  let se = e.selected ? j === `fast` : B === `fast`;
  (0, U.useEffect)(() => {
    if (e.selected && A) {
      ae(A, j);
    }
  }, [e.selected, A, j, ae]);
  let le = (0, U.useCallback)(e => {
    if (m === `radio` && d) {
      d(e);
      return;
    }
    r(e, true);
  }, [m, d, r]);
  let W = (0, U.useCallback)(e => {
    if (t) {
      return;
    }
    let r = e ? T : w;
    if (!r) {
      f.warn(`[SearchModelMenuItem] No model to select for reasoning change`, {
        modelConfig: n,
        reasoning: e
      });
      return;
    }
    le(r);
  }, [t, n, w, T, le]);
  let G = (0, U.useCallback)(e => {
    if (O && w) {
      le(e ? O : w);
    }
  }, [O, w, le]);
  let {
    allowTextOnlyModels: ue
  } = we(a);
  let de = n.text_only_model && !ue;
  let K = de || s;
  let he = (0, U.useCallback)(() => {
    if (!K && A) {
      r(B === `fast` && O ? O : B === `reasoning` && T ? T : A);
    }
  }, [K, O, B, A, r, T]);
  let ve = B === `fast` && O ? O : B === `reasoning` && T ? T : A;
  let be = e.selected ? te : ve;
  let q = b ? undefined : n.subheading ?? undefined;
  let xe = s ? g(Y.disabledByOrganization) : q;
  let Se = _(v({
    config: n,
    model: e.speedModel,
    legacyLabels: [...(V ? [g(pe)] : []), ...(se ? [g(me)] : [])]
  }));
  const Component9 = `span`;
  let J = (0, U.useMemo)(() => <Component9 translate={`no`}>{n.label}</Component9>, [n.label]);
  const Component10 = `span`;
  let X = (0, U.useMemo)(() => <Component10 className={`flex items-center gap-1`}>{J}{Se && <_Component2 as={`span`} variant={`small`} color={`ultraLight`} weight={`normal`}>{Se}</_Component2>}{C && <P variant={C.variant}>{C.label}</P>}</Component10>, [J, Se, C]);
  let Z = F ? g(t || z ? Y.reasoningOnlyTooltip : Y.reasoningUnsupportedTooltip, {
    modelName: n.label ?? `This model`
  }) : undefined;
  let Q = de ? g(Y.textOnlyPanelDescription, {
    modelName: n.label
  }) : s ? g(Y.disabledByOrganization) : n.description;
  let Ee = K ? Q : n.subheading ?? Q;
  let $ = b && u && m === `radio` && !K && (I || L);
  let De = (0, U.useCallback)(e => {
    e.stopPropagation();
  }, []);
  let Oe = (0, U.useMemo)(() => {
    if ($) {
      const Component11 = `span`;
      return <Component11 onClick={De} onPointerDown={De} role={`presentation`}><_Component0 isOpen={x} onToggle={S} mobileBottomSheetTitle={n.label} triggerElement={<_Component9 icon={re(`dots`)} variant={`text`} size={`tiny`} rounded={true} interactableVariant={`alt`} aria-label={g(Y.optionsButtonLabel, {
          modelName: n.label
        })} />}><_e description={Q} reasoningOption={I ? {
            checked: t || V,
            onCheckedChange: W,
            disabled: F,
            tooltip: Z
          } : undefined} fastOption={L ? {
            checked: se,
            onCheckedChange: G
          } : undefined} /></_Component0></Component11>;
    }
  }, [$, x, n.label, g, De, Q, I, L, t, V, se, W, G, F, Z]);
  let ke = (0, U.useMemo)(() => {
    if (m !== `radio` || !A || !M) {
      return null;
    }
    let e = $ ? be ?? M : M;
    return <D value={e} subtitle={xe} leadingAccessory={<_Component4 model={A} />} disabled={K} trailingAccessory={Oe} {...h}>{X}</D>;
  }, [m, M, $, be, xe, K, Oe, h, X, A]);
  let Ae = (0, U.useMemo)(() => m !== `checkbox` || !A ? null : <N checked={e.selected} onCheckedChange={e => {
    r(A, e);
  }} subtitle={xe} leadingAccessory={<_Component4 model={A} />} disabled={K} {...h}>{X}</N>, [m, A, xe, K, h, X, e.selected, r]);
  let je = (0, U.useMemo)(() => A ? m === `radio` ? b || !e.selected || K || u && (!y || p) ? ke : <H.Fragment>{ke}{I && <_Component1 checked={t || V} locked={t} modelConfig={n} onCheckedChange={W} />}{L && <_Component1 checked={j === `fast`} modelConfig={n} onCheckedChange={G} requireModelVariants={false} label={g(me)} subtitle={g(ge)} />}</H.Fragment> : Ae : null, [A, m, Ae, b, e.selected, j, V, t, K, u, false, y, p, ke, I, n, W, L, G, g]);
  let Me = <_e title={n.label} description={Ee} reasoningOption={!K && I ? {
    checked: t || V,
    onCheckedChange: W,
    disabled: F,
    tooltip: Z
  } : undefined} fastOption={!K && L ? {
    checked: se,
    onCheckedChange: G
  } : undefined} />;
  if (!A) {
    return null;
  }
  if (u && !b && m === `radio` && (!y || p)) {
    const Component12 = `span`;
    let t = <_Component5 leadingAccessory={<_Component4 model={A} />} checked={e.selected} onTriggerSelect={he} disabled={K} trailingAccessory={e.selected ? <Component12 className={`text-super-primary flex`}><_Component icon={re(`check`)} size={`small`} /></Component12> : null}>{X}</_Component5>;
    return <E triggerElement={t} minWidthPx={280} maxWidthPx={280} openInstantly={true}>{Me}</E>;
  }
  return je;
});
var Z = (0, U.memo)(function ({
  canSelectSearchModel: e,
  gateSearchModelSelection: t,
  onModelSelectionAttempt: n,
  ...r
}) {
  let {
    modelConfig: i,
    disabledByOrganization: a = false,
    showHoverTooltips: o = true,
    allowNestedHoverPopover: s = false
  } = r;
  let c = (0, U.useContext)(Te);
  let {
    isMax: l
  } = p();
  let u = m();
  let d = i.non_reasoning_model ?? i.reasoning_model;
  if (d != null && !e(d) && !a) {
    let e = u ? i.subscription_tier === `max` && !l ? `max_required` : `subscription` : `auth`;
    return <K modelConfig={i} gateReason={e} gateSearchModelSelection={t} onModelSelectionAttempt={n} showHoverPopover={o && (!c || s)} />;
  }
  return <X {...r} />;
});
var Q = F({
  bestLabel: {
    defaultMessage: `Best`,
    id: `7dfd95b8ad`
  },
  bestSubtitle: {
    defaultMessage: `Selects the best available model`,
    id: `750cc620c1`
  },
  orchestratorLabel: {
    defaultMessage: `Default`,
    id: `a5fbfe10d1`
  },
  orchestratorSubtitle: {
    defaultMessage: `Uses the default Computer orchestrator model`,
    id: `d73b8a653a`
  }
});
function Ee(e) {
  return e.non_reasoning_model ?? e.reasoning_model ?? x(e)[0] ?? e.label;
}
function $(e, t) {
  let n = x(t).includes(e);
  let r = t.speed_options?.find(({
    model: t
  }) => t === e);
  return {
    selected: n,
    reasoning: e === t.reasoning_model,
    fast: t.speed_options == null ? e === t.fast_model : r?.speed === `fast` || r?.speed === `ultrafast`,
    ...(r && {
      speedModel: r.model
    })
  };
}
var De = (0, U.memo)(function ({
  selectedModel: e,
  mode: t,
  onModelChange: n,
  canSelectSearchModel: r,
  gateSearchModelSelection: i,
  getDisabledByOrganization: a,
  onModelSelectionAttempt: o
}) {
  let {
    $t: s
  } = R();
  let {
    getDefaultModelForMode: c
  } = b({
    reason: `search-model-menu-item-best`
  });
  let l = c(t);
  let u = t === z.ASI;
  let d = (0, U.useMemo)(() => ({
    label: s(u ? Q.orchestratorLabel : Q.bestLabel),
    non_reasoning_model: l,
    reasoning_model: null,
    subheading: s(u ? Q.orchestratorSubtitle : Q.bestSubtitle),
    has_new_tag: false,
    subscription_tier: null,
    text_only_model: false
  }), [s, l, u]);
  return <Z selection={$(e, d)} modelConfig={d} disabledByOrganization={a?.(d)} onSelect={n} canSelectSearchModel={r} gateSearchModelSelection={i} onModelSelectionAttempt={o} showHoverTooltips={false} />;
});
var Oe = F({
  slotLabel: {
    defaultMessage: `Model {number}`,
    id: `7e467a7f15`
  },
  emptySlot: {
    defaultMessage: `Select a model`,
    id: `450da23d2a`
  }
});
function ke(e) {
  return e != null;
}
function Ae(e, t) {
  return Array.from({
    length: t
  }, (t, n) => e[n]);
}
function je(e) {
  return e.filter(ke);
}
function Me(e, t) {
  return e !== undefined && e.length === t.length && e.every((e, n) => e === t[n]);
}
function Ne(e, t) {
  return e.length === t.length && e.every((e, n) => e === t[n]);
}
function Pe(e, t) {
  return Array.from({
    length: t
  }, (t, n) => e[n]);
}
function Fe(e, t) {
  return x(e).includes(t);
}
function Ie(e, t) {
  return x(e).some(e => t.has(e));
}
var Le = (0, U.memo)(function ({
  selectedModels: e,
  onModelsChange: t,
  config: n,
  canSelectSearchModel: r,
  gateSearchModelSelection: i,
  restrictions: a,
  showHoverTooltips: o = true,
  getDisabledByOrganization: s,
  getModelLabel: c,
  onModelSelectionAttempt: l,
  maxModels: u = 3
}) {
  let {
    normalizeModelSelection: d,
    isThinkingLocked: f
  } = b({
    reason: `council-model-selections`
  });
  let p = (0, U.useMemo)(() => e.map(d), [e, d]);
  let [m, h] = (0, U.useState)(() => Ae(p, u));
  let g = (0, U.useRef)(undefined);
  (0, U.useEffect)(() => {
    h(e => {
      let t = Ae(p, u);
      if (Ne(e, t)) {
        return e;
      }
      let n = je(e);
      if (Me(g.current, p) && Me(n, p)) {
        if (e.length === u) {
          return e;
        } else {
          return Pe(e, u);
        }
      } else {
        return t;
      }
    });
  }, [u, p]);
  let _ = (0, U.useCallback)((e, n) => {
    let r = i(n);
    let a = je(m);
    if (r) {
      l?.({
        model: n,
        gated: true,
        selectedModels: a
      });
      return;
    }
    let o = Pe(m, u);
    o[e] = n;
    let s = je(o);
    l?.({
      model: n,
      gated: false,
      selectedModels: s
    });
    g.current = s;
    h(o);
    t(s);
  }, [i, u, l, t, m]);
  let v = (0, U.useMemo)(() => m.map((e, t) => new Set(m.filter((e, n) => n !== t).filter(ke))), [m]);
  return <H.Fragment>{m.map((e, t) => <Re slotIndex={t} slotModel={e} modelsInOtherSlots={v[t] ?? new Set()} config={n} isThinkingLocked={f} onSelect={_} canSelectSearchModel={r} gateSearchModelSelection={i} restrictions={a} showHoverTooltips={o} getDisabledByOrganization={s} getModelLabel={c} onModelSelectionAttempt={l} key={t} />)}</H.Fragment>;
});
var Re = (0, U.memo)(function ({
  slotIndex: e,
  slotModel: t,
  modelsInOtherSlots: n,
  config: r,
  isThinkingLocked: i,
  onSelect: a,
  canSelectSearchModel: o,
  gateSearchModelSelection: s,
  restrictions: c,
  showHoverTooltips: l = true,
  getDisabledByOrganization: u,
  getModelLabel: d,
  onModelSelectionAttempt: f
}) {
  let {
    $t: p
  } = R();
  let m = (0, U.useCallback)(t => {
    a(e, t);
  }, [a, e]);
  let h = t ? r.find(e => Fe(e, t)) : undefined;
  let g = p(Oe.slotLabel, {
    number: e + 1
  });
  let _ = t ? d(t) ?? h?.label ?? p(Oe.emptySlot) : p(Oe.emptySlot);
  let v = t ?? ``;
  const Component13 = `span`;
  return <E triggerElement={<_Component5 subtitle={_} textValue={`${g} ${_}`}><Component13 translate={`no`}>{g}</Component13></_Component5>}><Te.Provider value={true}><_Component10 value={v} onValueChange={m}>{r.map(e => {
          let r = Ie(e, n);
          let a = t !== undefined && Fe(e, t);
          if (r && !a) {
            return null;
          } else {
            return <Z selection={$(v, e)} lockThinking={i(e.reasoning_model ?? Ee(e))} modelConfig={e} onSelect={m} restrictions={c} showHoverTooltips={l} allowNestedHoverPopover={true} disabledByOrganization={u(e)} menuItemType={`radio`} canSelectSearchModel={o} gateSearchModelSelection={s} onModelSelectionAttempt={f} key={Ee(e)} />;
          }
        })}</_Component10></Te.Provider></E>;
});
var _Component12 = (0, U.memo)(function () {
  let {
    $t: e
  } = R();
  let t = m();
  let {
    openVisitorLoginUpsell: n
  } = T({
    enabled: !t
  });
  let r = j();
  let i = (0, U.useCallback)(() => {
    if (!t) {
      let t = new URL(window.location.href);
      t.searchParams.set(`upsell`, `models`);
      n({
        title: e({
          defaultMessage: `Sign in to access the top AI models`,
          id: `e16c699dd6`
        }),
        description: e({
          defaultMessage: `Switch between the latest models from Perplexity, OpenAI, Anthropic, Google, and more. Sign in or sign up free.`,
          id: `a836dac68a`
        }),
        origin: _.MODEL_SELECTOR,
        overrideRedirectUrl: t.toString()
      });
      return;
    }
    r({
      pitchMessage: {
        title: e({
          defaultMessage: `Upgrade to choose a model`,
          id: `eb3c11e21c`
        }),
        description: e({
          defaultMessage: `With Perplexity Pro, you get access to all the latest AI models in one subscription`,
          id: `bee9c4350f`
        })
      },
      origin: _.MODEL_SELECTOR
    });
  }, [e, t, n, r]);
  return <_Component11 onSelect={i}><I defaultMessage={`Access the top AI models`} id={`71022837d3`} /></_Component11>;
});
function Be({
  children: e
}) {
  let t = Se();
  let n = (0, U.useMemo)(() => ({
    preferredModelOptions: t
  }), [t]);
  return <J.Provider value={n}>{e}</J.Provider>;
}
function Ve({
  children: e
}) {
  if ((0, U.useContext)(J) == null) {
    return <Be>{e}</Be>;
  } else {
    return e;
  }
}
var He = s;
function Ue(e) {
  return e != null;
}
var We = (0, U.memo)(function ({
  showSeparator: e = false,
  searchModelGateCallback: t,
  canSelectSearchModelCallback: n,
  restrictions: r,
  showHoverTooltips: i = true,
  showDefaultOption: a = true,
  onModelSelectionAttempt: o,
  localMode: s,
  showHostingNotice: c,
  organizationModelPreferences: l,
  ...d
}) {
  let f = `search-model-menu-items`;
  let {
    track: p
  } = u();
  let {
    getConfigForSearchMode: m,
    getModelLabel: h,
    getModelMode: g
  } = b({
    reason: f
  });
  let _ = se({
    reason: f,
    enabled: l === undefined
  });
  let {
    disabledModelPreferences: v,
    isResolved: y,
    isLoading: ee,
    retry: C
  } = l ?? _;
  let w = d.multiple === true;
  let T = w ? d.models : undefined;
  let E = w ? undefined : d.model;
  let D = (0, U.useMemo)(() => {
    if (w && T) {
      let e = new Set(T.map(g).filter(Ue));
      let t = Array.from(e);
      if (t.length === 0) {
        return m(`search`);
      } else {
        return t.flatMap(e => m(e));
      }
    }
    if (!E) {
      return m(`search`);
    }
    let e = g(E);
    return m(e || `search`);
  }, [m, g, w, E, T]);
  let O = j();
  let {
    gateSearchModelSelection: k
  } = oe({
    openPaywallUpsell: O
  });
  let A = t ?? k;
  let te = ae();
  let ne = n ?? te;
  let N = (0, U.useCallback)(e => !!e && !!v.includes(e), [v]);
  let P = (0, U.useCallback)(e => x(e).some(N), [N]);
  if (y) {
    if (d.multiple) {
      return <Le selectedModels={d.models} onModelsChange={d.onModelsChange} maxModels={d.maxModels} config={D} canSelectSearchModel={ne} gateSearchModelSelection={A} restrictions={r} showHoverTooltips={i} getDisabledByOrganization={P} getModelLabel={h} onModelSelectionAttempt={o} />;
    } else {
      return <Ke selectedModel={d.model} onModelChange={d.onModelChange} onModelDeselect={d.onModelDeselect} closeMenuAfterModelSelect={d.closeMenuAfterModelSelect} localMode={s} showHostingNotice={c} config={D} canSelectSearchModel={ne} gateSearchModelSelection={A} showSeparator={e} restrictions={r} showHoverTooltips={i} getDisabledByOrganization={P} getIsModelDisabledByOrganization={N} showDefaultOption={a} onModelSelectionAttempt={o} />;
    }
  } else {
    const Component14 = `span`;
    return <H.Fragment><M><Component14 role={`status`}>{ee ? <I defaultMessage={`Loading available models…`} id={`96e5583c02`} /> : <I defaultMessage={`Could not load available models.`} id={`1ce1737007`} />}</Component14></M>{!ee && <S onSelect={() => {
        p(He({
          name: `model selector retry selected`,
          data: {}
        }));
        C();
      }}><I defaultMessage={`Retry`} id={`bca30df64c`} /></S>}</H.Fragment>;
  }
});
var Ge = (0, U.memo)(function (e) {
  return <Ve><We {...e} /></Ve>;
});
var Ke = ({
  selectedModel: e,
  onModelChange: t,
  onModelDeselect: n,
  closeMenuAfterModelSelect: r,
  localMode: i,
  showHostingNotice: a,
  config: o,
  canSelectSearchModel: s,
  gateSearchModelSelection: c,
  showSeparator: l = false,
  restrictions: u,
  showHoverTooltips: d = true,
  getDisabledByOrganization: f,
  getIsModelDisabledByOrganization: m,
  showDefaultOption: h = true,
  onModelSelectionAttempt: g
}) => {
  let {
    $t: _
  } = R();
  let {
    getDefaultModelForMode: v,
    getModelMode: y,
    isThinkingLocked: ee,
    normalizeModelSelection: x
  } = b({
    reason: `search-model-menu-items-single`
  });
  let S = x(e);
  let T = y(S);
  let E = T ? v(T) : undefined;
  let D = i?.selected === true;
  let O = i?.onCloudModelSelected;
  let k = (0, U.useCallback)((e, i) => {
    if (n && (e === E || !D && e === S)) {
      if (m(E)) {
        return;
      }
      n();
      if (D) {
        O?.();
      }
      if (i) {
        r?.();
      }
      return;
    }
    let a = c(e);
    g?.({
      model: e,
      gated: a
    });
    if (!a) {
      t(e);
      if (D) {
        O?.();
      }
      if (i) {
        r?.();
      }
    }
  }, [D, S, E, m, n, c, g, t, O, r]);
  let A = (0, U.useCallback)(e => k(e, true), [k]);
  let j = (0, U.useCallback)(e => k(e, false), [k]);
  let {
    hasAccessToProFeatures: M
  } = p();
  let ne = h && (T === z.SEARCH || T === z.BROWSER_AGENT);
  let N = h && T === z.ASI;
  let P = D ? `` : S;
  let F = <H.Fragment>{ne && (M ? <De selectedModel={P} mode={T} getDisabledByOrganization={f} onModelChange={A} canSelectSearchModel={s} gateSearchModelSelection={c} onModelSelectionAttempt={g} /> : <_Component12 />)}{N && <De selectedModel={P} mode={z.ASI} getDisabledByOrganization={f} onModelChange={A} canSelectSearchModel={s} gateSearchModelSelection={c} onModelSelectionAttempt={g} />}{l && (ne && M || N) && <_Component6 />}{o.map(e => <Z selection={$(P, e)} lockThinking={ee(e.reasoning_model ?? Ee(e))} modelConfig={e} onSelect={A} onOptionChange={j} restrictions={u} showHoverTooltips={d} disabledByOrganization={f(e)} menuItemType={`radio`} canSelectSearchModel={s} gateSearchModelSelection={c} onModelSelectionAttempt={g} key={Ee(e)} />)}</H.Fragment>;
  return <_Component10 value={P} onValueChange={A}>{i?.section == null ? F : <H.Fragment>{i.section}<_Component6 /><C label={_({
        defaultMessage: `Cloud`,
        id: `d7e39cfe38`
      })}>{F}{a && <G />}</C></H.Fragment>}</_Component10>;
};
export { de as a, pe as i, Q as n, me as r, Ge as t };
//# sourceMappingURL=https://pplx-static-sourcemaps.perplexity.ai/_spa/assets/SearchModelMenuItems__v2-nLFHN8Lk.js.map