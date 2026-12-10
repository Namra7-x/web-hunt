import { o as e } from "./rolldown-runtime__v2-C0FnF6B9.js";
import { X as t, Y as n, Z as r } from "./vendors__v2-Dbxk2xdh.js";
import { Z as i, _t as _Component8, ct as _Component0, ft as s, in as _Component, st as _Component2, ut as u, yn as _Component3 } from "./aether-core__v2-BwVPhUdQ.js";
import { Dn as f, fr as p, jr as m, ln as h, qr as g } from "./platform-core__v2-B1MBSjRw.js";
import { So as _ } from "./spa-metadata__v2-DLEUFC4o.js";
import { Ao as v, Oo as y, Xa as b, ko as ee, qa as x } from "./spa-shell__v2-zJcOQdf_.js";
import { At as _Component17, It as S, Jt as C, Nt as _Component5, Oi as T, Ot as E, Rt as D, Ut as O, Vt as _Component7, Wt as A, Zt as _Component6, en as M, nn as N, rn as _Component10, zn as P } from "./sidebar-host-shared__v2-CKx2hLH7.js";
import { $ as F, J as I, X as L, Z as R } from "./i18n__v2-Dc-CMja3.js";
import { Tr as z } from "./connectors-runtime__v2-BKWLiXaq.js";
import { i as re } from "./pplx-icons__v2-DQc6bhyw.js";
import { C as _Component14, Gt as ae, Wt as oe, bn as B, w as V } from "./ask-input__v2-Ds3jXCBQ.js";
import { m as se } from "./home-computer-connector-launcher__v2-BEN9Iop2.js";
import { t as ce } from "./useOrganizationModelPreferences__v2-LA_0hmc_.js";
import { t as _Component4 } from "./SearchModelMenuItemIcon__v2-D07I90eO.js";
var H = r();
var U = e(n(), 1);
var W = e(t(), 1);
var G = (0, W.memo)(function ({
  layout: e = `inline`,
  hasFollowingContent: t = false
}) {
  R();
  return <_Component3 bg={`subtle`} noBorder={true} className={(0, U.default)(`border-soft flex items-center gap-1.5 border-t px-3 py-1.5`, e !== `mobile` && !t && `rounded-b-lg`, e === `desktop` && `-mx-1`, e === `desktop` && !t && `-mb-1`, e === `mobile` && `-mx-4`, e === `mobile` && !t && `-mb-[max(var(--safe-area-inset-bottom),_var(--spacing-8))] pb-[calc(max(var(--safe-area-inset-bottom),_var(--spacing-8))_+_var(--spacing-1-5))]`)}><_Component icon={re(`info-circle`)} size={`tiny`} color={`light`} /><_Component2 as={`span`} variant={`micro`} color={`light`}><I defaultMessage={`All models are US hosted`} id={`74134e972a`} /></_Component2></_Component3>;
});
var _Component16 = (0, W.memo)(function (e) {
  if (h()) {
    return <G {...e} />;
  } else {
    return null;
  }
});
function de(e, t) {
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
var K = (0, W.memo)(function ({
  placement: e,
  showNotice: t = true,
  children: n
}) {
  let {
    isMobileStyle: r
  } = i();
  let a = h();
  let o = de(r, e);
  let s = t && a;
  if (!s && n == null) {
    return null;
  } else {
    return <E>{s && <G layout={o} hasFollowingContent={n != null} />}{n}</E>;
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
var _Component12 = (0, W.memo)(function ({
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
  let l = (0, W.useCallback)(() => {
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
  let p = <Component2 className={`flex items-center gap-1`}><Component translate={`no`}>{e.label}</Component>{s && <N variant={s.variant}>{s.label}</N>}</Component2>;
  const Component3 = `div`;
  let m = <Component3 className={`opacity-50 hover:opacity-100 transition-opacity`}><M onSelect={l} leadingAccessory={<_Component4 model={c} />} trailingAccessory={re(`lock`)}>{p}</M></Component3>;
  if (o || !a) {
    return m;
  } else {
    const Component4 = `div`;
    return <Component4 className={`opacity-50 hover:opacity-100 transition-opacity`}><S triggerElement={<_Component5 leadingAccessory={<_Component4 model={c} />} trailingAccessory={re(`lock`)} onTriggerSelect={l}>{p}</_Component5>} minWidthPx={280} maxWidthPx={280} openInstantly={true}><_Component6 trailingAccessory={<B requiredTier={f} />} subtitle={d}>{u}</_Component6><M onSelect={l}>{t === `auth` ? <I defaultMessage={`Sign in`} id={`09f5b74931`} /> : <I defaultMessage={`Upgrade plan`} id={`3d54723f22`} />}</M></S></Component4>;
  }
});
var me = L({
  defaultMessage: `Thinking`,
  id: `898f84381d`
});
var he = L({
  defaultMessage: `Fast`,
  id: `8aed7be427`
});
var ge = L({
  defaultMessage: `Spends extra time reasoning step by step before answering. Best for complex or multi-step problems, but slower.`,
  id: `c62b00a2b0`
});
var _e = L({
  defaultMessage: `Faster responses, same quality. Uses more credits.`,
  id: `b112bf407d`
});
function _Component1({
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
  return <Component6 className={`flex min-w-0 flex-col`}>{s && <_Component6 subtitle={c}>{e ? <Component5 translate={`no`}>{e}</Component5> : s}</_Component6>}{o && <H.Fragment><_Component7 />{n && <_Component8 content={n.tooltip ?? i(ge)} side={`right`}><D checked={n.disabled ? true : n.checked} onCheckedChange={n.onCheckedChange} disabled={n.disabled}><I {...me} /></D></_Component8>}{r && <_Component8 content={i(_e)} side={`right`}><D checked={r.checked} onCheckedChange={r.onCheckedChange}><I {...he} /></D></_Component8>}</H.Fragment>}</Component6>;
}
const Component7 = `span`;
var ye = <Component7 className={`block size-4`} aria-hidden={true} />;
var _Component11 = (0, W.memo)(function ({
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
  let d = (0, W.useMemo)(() => t || i && (!r?.non_reasoning_model || !r?.reasoning_model), [t, r, i]);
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
    return <_Component8 content={e ? i : t} side={`left`}><_Component9 checked={e} onCheckedChange={n} disabled={d} label={o} subtitle={s} inset={c} /></_Component8>;
  }
  return <_Component9 checked={e} onCheckedChange={n} disabled={d} label={o} subtitle={s} inset={c} {...l} />;
});
const Component8 = `span`;
var _Component9 = ({
  checked: e,
  onCheckedChange: t,
  disabled: n,
  label: r,
  subtitle: i,
  inset: a,
  ...o
}) => <D checked={e} onCheckedChange={t} disabled={n} subtitle={i} leadingAccessory={a ? ye : undefined} {...o}><Component8 className={a ? `text-secondary` : undefined}>{r ?? <I defaultMessage={`Thinking`} id={`898f84381d`} />}</Component8></D>;
var q = 1;
var Se = {
  version: q,
  preferences: {}
};
function Ce() {
  let [e, t] = x(`modelOptionPreferences`, Se);
  let n = e.version === q ? e.preferences : p;
  let r = (0, W.useCallback)(e => n[e] ?? `base`, [n]);
  let i = (0, W.useCallback)((e, n) => {
    t(t => {
      let r = t.version === q ? t.preferences : p;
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
  return (0, W.useMemo)(() => ({
    getPreferredVariant: r,
    setPreferredVariant: i
  }), [r, i]);
}
var J = (0, W.createContext)(null);
J.displayName = `SearchModelSelectorVersionContext`;
function we() {
  let e = (0, W.useContext)(J);
  if (e == null) {
    throw Error(`useSearchModelPreferredOptions must be used within its provider`);
  }
  return e.preferredModelOptions;
}
function Te({
  allowTextOnlyModels: e = true
} = {}) {
  return {
    allowTextOnlyModels: e
  };
}
var Ee = (0, W.createContext)(false);
Ee.displayName = `SearchModelNestingContext`;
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
var De = (0, W.memo)(function ({
  selection: e,
  lockThinking: t = false,
  modelConfig: n,
  onSelect: r,
  restrictions: a,
  disabledByOrganization: s = false,
  showHoverTooltips: u = true,
  onOptionChange: d,
  allowNestedHoverPopover: f = false,
  menuItemType: p = `radio`,
  ...h
}) {
  let {
    $t: g
  } = R();
  let _ = v();
  let y = (0, W.useContext)(Ee);
  let {
    isMobileStyle: b
  } = i();
  let [x, te] = (0, W.useState)(false);
  let T = fe(n);
  let E = n.non_reasoning_model;
  let D = n.reasoning_model;
  let k = n.speed_options?.find(({
    speed: e
  }) => e === `fast`)?.model ?? n.fast_model;
  let A = E ?? D;
  let j = e.fast ? `fast` : e.reasoning ? `reasoning` : `base`;
  let M = e.speedModel ?? (e.fast ? k : e.reasoning ? D : undefined) ?? A;
  let P = e.selected ? M : A;
  let F = t || !E || !D;
  let I = !!D;
  let L = !!k && !!E;
  let z = !!D && !E;
  let {
    getPreferredVariant: ie,
    setPreferredVariant: ae
  } = we();
  let oe = A ? ie(A) : `base`;
  let B = t && oe === `reasoning` ? `base` : oe;
  let V = z || (e.selected ? j === `reasoning` : B === `reasoning`);
  let se = e.selected ? j === `fast` : B === `fast`;
  (0, W.useEffect)(() => {
    if (e.selected && A) {
      ae(A, j);
    }
  }, [e.selected, A, j, ae]);
  let ce = (0, W.useCallback)(e => {
    if (p === `radio` && d) {
      d(e);
      return;
    }
    r(e, true);
  }, [p, d, r]);
  let U = (0, W.useCallback)(e => {
    if (t) {
      return;
    }
    let r = e ? D : E;
    if (!r) {
      m.warn(`[SearchModelMenuItem] No model to select for reasoning change`, {
        modelConfig: n,
        reasoning: e
      });
      return;
    }
    ce(r);
  }, [t, n, E, D, ce]);
  let G = (0, W.useCallback)(e => {
    if (k && E) {
      ce(e ? k : E);
    }
  }, [k, E, ce]);
  let {
    allowTextOnlyModels: ue
  } = Te(a);
  let de = n.text_only_model && !ue;
  let K = de || s;
  let pe = (0, W.useCallback)(() => {
    if (!K && A) {
      r(B === `fast` && k ? k : B === `reasoning` && D ? D : A);
    }
  }, [K, k, B, A, r, D]);
  let ge = B === `fast` && k ? k : B === `reasoning` && D ? D : A;
  let ye = e.selected ? M : ge;
  let xe = b ? undefined : n.subheading ?? undefined;
  let q = s ? g(Y.disabledByOrganization) : xe;
  let Se = _(ee({
    config: n,
    model: e.speedModel,
    legacyLabels: [...(V ? [g(me)] : []), ...(se ? [g(he)] : [])]
  }));
  const Component9 = `span`;
  let Ce = (0, W.useMemo)(() => <Component9 translate={`no`}>{n.label}</Component9>, [n.label]);
  const Component10 = `span`;
  let J = (0, W.useMemo)(() => <Component10 className={`flex items-center gap-1`}>{Ce}{Se && <_Component2 as={`span`} variant={`small`} color={`ultraLight`} weight={`normal`}>{Se}</_Component2>}{T && <N variant={T.variant}>{T.label}</N>}</Component10>, [Ce, Se, T]);
  let De = F ? g(t || z ? Y.reasoningOnlyTooltip : Y.reasoningUnsupportedTooltip, {
    modelName: n.label ?? `This model`
  }) : undefined;
  let X = de ? g(Y.textOnlyPanelDescription, {
    modelName: n.label
  }) : s ? g(Y.disabledByOrganization) : n.description;
  let Z = K ? X : n.subheading ?? X;
  let Q = b && u && p === `radio` && !K && (I || L);
  let $ = (0, W.useCallback)(e => {
    e.stopPropagation();
  }, []);
  let Oe = (0, W.useMemo)(() => {
    if (Q) {
      const Component11 = `span`;
      return <Component11 onClick={$} onPointerDown={$} role={`presentation`}><_Component10 isOpen={x} onToggle={te} mobileBottomSheetTitle={n.label} triggerElement={<_Component0 icon={re(`dots`)} variant={`text`} size={`tiny`} rounded={true} interactableVariant={`alt`} aria-label={g(Y.optionsButtonLabel, {
          modelName: n.label
        })} />}><_Component1 description={X} reasoningOption={I ? {
            checked: t || V,
            onCheckedChange: U,
            disabled: F,
            tooltip: De
          } : undefined} fastOption={L ? {
            checked: se,
            onCheckedChange: G
          } : undefined} /></_Component10></Component11>;
    }
  }, [Q, x, n.label, g, $, X, I, L, t, V, se, U, G, F, De]);
  let ke = (0, W.useMemo)(() => {
    if (p !== `radio` || !A || !P) {
      return null;
    }
    let e = Q ? ye ?? P : P;
    return <O value={e} subtitle={q} leadingAccessory={<_Component4 model={A} />} disabled={K} trailingAccessory={Oe} {...h}>{J}</O>;
  }, [p, P, Q, ye, q, K, Oe, h, J, A]);
  let Ae = (0, W.useMemo)(() => p !== `checkbox` || !A ? null : <C checked={e.selected} onCheckedChange={e => {
    r(A, e);
  }} subtitle={q} leadingAccessory={<_Component4 model={A} />} disabled={K} {...h}>{J}</C>, [p, A, q, K, h, J, e.selected, r]);
  let je = (0, W.useMemo)(() => A ? p === `radio` ? b || !e.selected || K || u && (!y || f) ? ke : <H.Fragment>{ke}{I && <_Component11 checked={t || V} locked={t} modelConfig={n} onCheckedChange={U} />}{L && <_Component11 checked={j === `fast`} modelConfig={n} onCheckedChange={G} requireModelVariants={false} label={g(he)} subtitle={g(_e)} />}</H.Fragment> : Ae : null, [A, p, Ae, b, e.selected, j, V, t, K, u, false, y, f, ke, I, n, U, L, G, g]);
  let Me = <_Component1 title={n.label} description={Z} reasoningOption={!K && I ? {
    checked: t || V,
    onCheckedChange: U,
    disabled: F,
    tooltip: De
  } : undefined} fastOption={!K && L ? {
    checked: se,
    onCheckedChange: G
  } : undefined} />;
  if (!A) {
    return null;
  }
  if (u && !b && p === `radio` && (!y || f)) {
    const Component12 = `span`;
    let t = <_Component5 leadingAccessory={<_Component4 model={A} />} checked={e.selected} onTriggerSelect={pe} disabled={K} trailingAccessory={e.selected ? <Component12 className={`text-super-primary flex`}><_Component icon={re(`check`)} size={`small`} /></Component12> : null}>{J}</_Component5>;
    return <S triggerElement={t} minWidthPx={280} maxWidthPx={280} openInstantly={true}>{Me}</S>;
  }
  return je;
});
var X = (0, W.memo)(function ({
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
  let c = (0, W.useContext)(Ee);
  let {
    isMax: l
  } = f();
  let u = g();
  let d = i.non_reasoning_model ?? i.reasoning_model;
  if (d != null && !e(d) && !a) {
    let e = u ? i.subscription_tier === `max` && !l ? `max_required` : `subscription` : `auth`;
    return <_Component12 modelConfig={i} gateReason={e} gateSearchModelSelection={t} onModelSelectionAttempt={n} showHoverPopover={o && (!c || s)} />;
  }
  return <De {...r} />;
});
var Z = F({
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
  },
  perplexityOrchestratorSubtitle: {
    defaultMessage: `Uses the default Perplexity orchestrator model`,
    id: `00f719a913`
  }
});
function Q(e) {
  return e.non_reasoning_model ?? e.reasoning_model ?? y(e)[0] ?? e.label;
}
function $(e, t) {
  let n = y(t).includes(e);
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
var Oe = (0, W.memo)(function ({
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
  let c = se();
  let {
    getDefaultModelForMode: l
  } = b({
    reason: `search-model-menu-item-best`
  });
  let u = l(t);
  let d = t === z.ASI;
  let f = s(c ? Z.perplexityOrchestratorSubtitle : Z.orchestratorSubtitle);
  let p = (0, W.useMemo)(() => ({
    label: s(d ? Z.orchestratorLabel : Z.bestLabel),
    non_reasoning_model: u,
    reasoning_model: null,
    subheading: d ? f : s(Z.bestSubtitle),
    has_new_tag: false,
    subscription_tier: null,
    text_only_model: false
  }), [s, u, d, f]);
  return <X selection={$(e, p)} modelConfig={p} disabledByOrganization={a?.(p)} onSelect={n} canSelectSearchModel={r} gateSearchModelSelection={i} onModelSelectionAttempt={o} showHoverTooltips={false} />;
});
var ke = F({
  slotLabel: {
    defaultMessage: `Model {number}`,
    id: `7e467a7f15`
  },
  emptySlot: {
    defaultMessage: `Select a model`,
    id: `450da23d2a`
  }
});
function Ae(e) {
  return e != null;
}
function je(e, t) {
  return Array.from({
    length: t
  }, (t, n) => e[n]);
}
function Me(e) {
  return e.filter(Ae);
}
function Ne(e, t) {
  return e !== undefined && e.length === t.length && e.every((e, n) => e === t[n]);
}
function Pe(e, t) {
  return e.length === t.length && e.every((e, n) => e === t[n]);
}
function Fe(e, t) {
  return Array.from({
    length: t
  }, (t, n) => e[n]);
}
function Ie(e, t) {
  return y(e).includes(t);
}
function Le(e, t) {
  return y(e).some(e => t.has(e));
}
var Re = (0, W.memo)(function ({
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
  let p = (0, W.useMemo)(() => e.map(d), [e, d]);
  let [m, h] = (0, W.useState)(() => je(p, u));
  let g = (0, W.useRef)(undefined);
  (0, W.useEffect)(() => {
    h(e => {
      let t = je(p, u);
      if (Pe(e, t)) {
        return e;
      }
      let n = Me(e);
      if (Ne(g.current, p) && Ne(n, p)) {
        if (e.length === u) {
          return e;
        } else {
          return Fe(e, u);
        }
      } else {
        return t;
      }
    });
  }, [u, p]);
  let _ = (0, W.useCallback)((e, n) => {
    let r = i(n);
    let a = Me(m);
    if (r) {
      l?.({
        model: n,
        gated: true,
        selectedModels: a
      });
      return;
    }
    let o = Fe(m, u);
    o[e] = n;
    let s = Me(o);
    l?.({
      model: n,
      gated: false,
      selectedModels: s
    });
    g.current = s;
    h(o);
    t(s);
  }, [i, u, l, t, m]);
  let v = (0, W.useMemo)(() => m.map((e, t) => new Set(m.filter((e, n) => n !== t).filter(Ae))), [m]);
  return <H.Fragment>{m.map((e, t) => <_Component13 slotIndex={t} slotModel={e} modelsInOtherSlots={v[t] ?? new Set()} config={n} isThinkingLocked={f} onSelect={_} canSelectSearchModel={r} gateSearchModelSelection={i} restrictions={a} showHoverTooltips={o} getDisabledByOrganization={s} getModelLabel={c} onModelSelectionAttempt={l} key={t} />)}</H.Fragment>;
});
var _Component13 = (0, W.memo)(function ({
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
  let m = (0, W.useCallback)(t => {
    a(e, t);
  }, [a, e]);
  let h = t ? r.find(e => Ie(e, t)) : undefined;
  let g = p(ke.slotLabel, {
    number: e + 1
  });
  let _ = t ? d(t) ?? h?.label ?? p(ke.emptySlot) : p(ke.emptySlot);
  let v = t ?? ``;
  const Component13 = `span`;
  return <S triggerElement={<_Component5 subtitle={_} textValue={`${g} ${_}`}><Component13 translate={`no`}>{g}</Component13></_Component5>}><Ee.Provider value={true}><A value={v} onValueChange={m}>{r.map(e => {
          let r = Le(e, n);
          let a = t !== undefined && Ie(e, t);
          if (r && !a) {
            return null;
          } else {
            return <X selection={$(v, e)} lockThinking={i(e.reasoning_model ?? Q(e))} modelConfig={e} onSelect={m} restrictions={c} showHoverTooltips={l} allowNestedHoverPopover={true} disabledByOrganization={u(e)} menuItemType={`radio`} canSelectSearchModel={o} gateSearchModelSelection={s} onModelSelectionAttempt={f} key={Q(e)} />;
          }
        })}</A></Ee.Provider></S>;
});
var Be = (0, W.memo)(function () {
  let {
    $t: e
  } = R();
  let t = g();
  let {
    openVisitorLoginUpsell: n
  } = T({
    enabled: !t
  });
  let r = P();
  let i = (0, W.useCallback)(() => {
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
  return <_Component14 onSelect={i}><I defaultMessage={`Access the top AI models`} id={`71022837d3`} /></_Component14>;
});
function Ve({
  children: e
}) {
  let t = Ce();
  let n = (0, W.useMemo)(() => ({
    preferredModelOptions: t
  }), [t]);
  return <J.Provider value={n}>{e}</J.Provider>;
}
function He({
  children: e
}) {
  if ((0, W.useContext)(J) == null) {
    return <Ve>{e}</Ve>;
  } else {
    return e;
  }
}
var Ue = s;
function We(e) {
  return e != null;
}
var Ge = (0, W.memo)(function ({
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
  let _ = ce({
    reason: f,
    enabled: l === undefined
  });
  let {
    disabledModelPreferences: v,
    isResolved: ee,
    isLoading: x,
    retry: te
  } = l ?? _;
  let S = d.multiple === true;
  let C = S ? d.models : undefined;
  let w = S ? undefined : d.model;
  let T = (0, W.useMemo)(() => {
    if (S && C) {
      let e = new Set(C.map(g).filter(We));
      let t = Array.from(e);
      if (t.length === 0) {
        return m(`search`);
      } else {
        return t.flatMap(e => m(e));
      }
    }
    if (!w) {
      return m(`search`);
    }
    let e = g(w);
    return m(e || `search`);
  }, [m, g, S, w, C]);
  let E = P();
  let {
    gateSearchModelSelection: D
  } = oe({
    openPaywallUpsell: E
  });
  let O = t ?? D;
  let k = ae();
  let A = n ?? k;
  let N = (0, W.useCallback)(e => !!e && !!v.includes(e), [v]);
  let ne = (0, W.useCallback)(e => y(e).some(N), [N]);
  if (ee) {
    if (d.multiple) {
      return <Re selectedModels={d.models} onModelsChange={d.onModelsChange} maxModels={d.maxModels} config={T} canSelectSearchModel={A} gateSearchModelSelection={O} restrictions={r} showHoverTooltips={i} getDisabledByOrganization={ne} getModelLabel={h} onModelSelectionAttempt={o} />;
    } else {
      return <_Component15 selectedModel={d.model} onModelChange={d.onModelChange} onModelDeselect={d.onModelDeselect} closeMenuAfterModelSelect={d.closeMenuAfterModelSelect} localMode={s} showHostingNotice={c} config={T} canSelectSearchModel={A} gateSearchModelSelection={O} showSeparator={e} restrictions={r} showHoverTooltips={i} getDisabledByOrganization={ne} getIsModelDisabledByOrganization={N} showDefaultOption={a} onModelSelectionAttempt={o} />;
    }
  } else {
    const Component14 = `span`;
    return <H.Fragment><_Component6><Component14 role={`status`}>{x ? <I defaultMessage={`Loading available models…`} id={`96e5583c02`} /> : <I defaultMessage={`Could not load available models.`} id={`1ce1737007`} />}</Component14></_Component6>{!x && <M onSelect={() => {
        p(Ue({
          name: `model selector retry selected`,
          data: {}
        }));
        te();
      }}><I defaultMessage={`Retry`} id={`bca30df64c`} /></M>}</H.Fragment>;
  }
});
var Ke = (0, W.memo)(function (e) {
  return <He><Ge {...e} /></He>;
});
var _Component15 = ({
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
  getDisabledByOrganization: p,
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
  let C = y(S);
  let w = C ? v(C) : undefined;
  let T = i?.selected === true;
  let E = i?.onCloudModelSelected;
  let D = (0, W.useCallback)((e, i) => {
    if (n && (e === w || !T && e === S)) {
      if (m(w)) {
        return;
      }
      n();
      if (T) {
        E?.();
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
      if (T) {
        E?.();
      }
      if (i) {
        r?.();
      }
    }
  }, [T, S, w, m, n, c, g, t, E, r]);
  let O = (0, W.useCallback)(e => D(e, true), [D]);
  let j = (0, W.useCallback)(e => D(e, false), [D]);
  let {
    hasAccessToProFeatures: M
  } = f();
  let N = h && (C === z.SEARCH || C === z.BROWSER_AGENT);
  let ne = h && C === z.ASI;
  let P = T ? `` : S;
  let F = <H.Fragment>{N && (M ? <Oe selectedModel={P} mode={C} getDisabledByOrganization={p} onModelChange={O} canSelectSearchModel={s} gateSearchModelSelection={c} onModelSelectionAttempt={g} /> : <Be />)}{ne && <Oe selectedModel={P} mode={z.ASI} getDisabledByOrganization={p} onModelChange={O} canSelectSearchModel={s} gateSearchModelSelection={c} onModelSelectionAttempt={g} />}{l && (N && M || ne) && <_Component7 />}{o.map(e => <X selection={$(P, e)} lockThinking={ee(e.reasoning_model ?? Q(e))} modelConfig={e} onSelect={O} onOptionChange={j} restrictions={u} showHoverTooltips={d} disabledByOrganization={p(e)} menuItemType={`radio`} canSelectSearchModel={s} gateSearchModelSelection={c} onModelSelectionAttempt={g} key={Q(e)} />)}</H.Fragment>;
  return <A value={P} onValueChange={O}>{i?.section == null ? F : <H.Fragment>{i.section}<_Component7 /><_Component17 label={_({
        defaultMessage: `Cloud`,
        id: `d7e39cfe38`
      })}>{F}{a && <_Component16 />}</_Component17></H.Fragment>}</A>;
};
export { K as a, me as i, Z as n, he as r, Ke as t };
//# sourceMappingURL=https://pplx-static-sourcemaps.perplexity.ai/_spa/assets/SearchModelMenuItems__v2-DX1Wt__h.js.map