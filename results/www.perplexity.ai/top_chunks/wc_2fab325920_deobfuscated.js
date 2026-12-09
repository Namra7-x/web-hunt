import { o as e } from "./rolldown-runtime__v2-C0FnF6B9.js";
import { A as t, I as n, V as r, X as i, Y as a, Z as o } from "./vendors__v2-Dbxk2xdh.js";
import { _t as _Component32, ct as _Component, ft as l, i as _Component2, in as _Component16, st as _Component4, ut as p } from "./aether-core__v2-DApdHw0B.js";
import { Fn as m } from "./page-components-home__v2-p6JcK7vB.js";
import { Or as h, Tt as _Component6, sr as _, ua as v, wn as y } from "./platform-core__v2-Ccj1AmgY.js";
import { Qt as b, en as x, g as S, ta as C } from "./spa-metadata__v2-COJ6_W4T.js";
import { $a as w, Ha as T, Qa as E, ar as D, cs as O, dt as k, er as A, rr as _Component30, tr as _Component33 } from "./spa-shell__v2-BV-SRbib.js";
import { Ht as M, Ln as N, Rt as P, Ut as F, ht as _Component17, nn as I, qt as L, wt as _Component19 } from "./sidebar-host-shared__v2-BqJKwNDX.js";
import { D as R } from "./platform-components__v2-B52DDlDC.js";
import { $ as re, J as _Component3, Z as B, p as V } from "./i18n__v2-DHFQNdjU.js";
import { Dr as ie, br as H } from "./connectors-runtime__v2-BGHQ-ZY9.js";
import { i as U } from "./pplx-icons__v2-BXKW9GaC.js";
import { Hn as _Component34, Q as _Component9, _ as _Component8, xt as W } from "./ask-input__v2-5aGRQ2Jb.js";
import { M as ce, c as le, s as ue } from "./react-query__v2-Bq_NDB8l.js";
import { o as de } from "./source-suggestions__v2-Uln5wB9m.js";
import { n as _Component21, t as _Component20 } from "./SegmentedControl__v2-QVk_aT4-.js";
import { _ as G, d as K, f as q, h as me, l as he, m as ge, n as _e, o as ve, r as ye, u as be, y as xe } from "./utils__v2-BSHKzoqZ.js";
import { a as Se } from "./scheduleRrule__v2-BAi1ze80.js";
import { t as Ce } from "./settings__v2-CTtrBVSz.js";
import { f as we, h as Te, m as Ee, p as De } from "./analytics__v2-BwuRXwwN.js";
import { n as Oe } from "./easing__v2-W1DNkT6D.js";
import { t as _Component18 } from "./LogoIcon__v2-Bjpj6kvy.js";
import { t as Ae } from "./ResizableInput__v2-mMBfTJSS.js";
import { n as _Component7, t as Me } from "./AnimateHeight__v2-CjQb5WkO.js";
import { c as Ne, o as J, s as Pe } from "./automationActionMessages__v2-BavoZtqd.js";
import { t as Fe } from "./SearchModelMenuItems__v2-KG-aKQwb.js";
import { n as Ie, r as Le, t as Re } from "./useScheduledTasksNotificationPermissions__v2-B9JHiCxz.js";
import { t as ze } from "./events__v2-BvURqyqH.js";
import { t as Be } from "./automationProjectSelectionAnalytics__v2-DuBNJU7R.js";
import { t as Ve } from "./ProjectSelector__v2-CQIT5b85.js";
import { a as He, c as Ue, d as We, i as Ge, l as Ke, n as qe, o as Je, s as Ye, t as Xe, u as Ze } from "./useConfirmDeleteTask__v2-qKoBb2eK.js";
import { n as Qe, t as $e } from "./SuggestDropdown__v2-H7BVoSI2.js";
import { t as et } from "./useSuggestDropdownKeyDown__v2-C3gI24X-.js";
var Y = o();
var tt = {
  should_send_email: false,
  should_send_in_app: false,
  should_send_push: false
};
function nt(e) {
  return !e.should_send_email && !e.should_send_in_app && !e.should_send_push;
}
var X = e(i(), 1);
var _Component5 = ({
  options: e,
  selectedValues: t,
  onSelectionChange: n,
  placeholder: r = `Select options...`,
  disabled: i = false,
  size: a = `default`,
  minWidthPx: o,
  compact: s = false,
  "aria-label": l
}) => {
  let d = B();
  let [f, p] = (0, X.useState)(false);
  let m = (0, X.useCallback)(e => {
    p(e);
  }, []);
  let h = (0, X.useCallback)((e, r) => {
    n(r ? [...t, e] : t.filter(t => t !== e));
  }, [t, n]);
  let g = (0, X.useMemo)(() => {
    if (t.length === 0) {
      return r;
    }
    let n = t.map(t => e.find(e => e.value === t)?.label).filter(Boolean);
    return new Intl.ListFormat(d.locale, {
      style: s ? `short` : `long`,
      type: `conjunction`
    }).format(n);
  }, [t, e, r, d.locale, s]);
  const Component = `span`;
  const Component2 = `span`;
  return <I isOpen={f} onToggle={m} align={`end`} minWidthPx={o} triggerElement={s ? <_Component size={`tiny`} variant={`text`} disabled={i} aria-label={l}><Component className={`truncate`}>{g}</Component></_Component> : <_Component2 size={a} disabled={i} aria-label={l}>{g}</_Component2>}>{e.map(e => <L checked={t.includes(e.value)} disabled={e.disabled} onCheckedChange={t => h(e.value, t)} key={e.value}><Component2 className={e.disabled ? `text-tertiary` : undefined}>{e.label}</Component2></L>)}</I>;
};
var _Component28 = (0, X.memo)(function ({
  notificationSettings: e,
  onNotificationSettingsChange: t,
  surface: n,
  isEditing: r,
  showScheduledTasksGlobalSettings: i = false,
  disabled: a,
  inline: o = false,
  compact: s = false
}) {
  let {
    $t: c
  } = B();
  let {
    track: l
  } = p();
  let {
    email: u,
    web: d,
    mobile: m,
    hasResolvedPermissions: h
  } = Re(i);
  let _ = i && u !== true;
  let v = i && d !== true && m !== true;
  let y = i && u === false;
  let b = i && d === false && m === false;
  let x = e?.should_send_email === true;
  let S = e?.should_send_push === true;
  let C = (0, X.useRef)(false);
  let w = (0, X.useRef)(false);
  (0, X.useLayoutEffect)(() => {
    if (r || e === null) {
      return;
    }
    if (!i) {
      let n = (C.current || w.current) && !S;
      C.current = false;
      w.current = false;
      if (n) {
        t({
          ...e,
          should_send_push: true
        });
      }
      return;
    }
    if (!h) {
      if (S) {
        C.current = true;
        t({
          ...e,
          should_send_push: false
        });
      }
      return;
    }
    if (C.current) {
      C.current = false;
      if (!v && !S) {
        t({
          ...e,
          should_send_push: true
        });
      } else if (v) {
        w.current = true;
      }
      return;
    }
    let n = _ && x;
    let a = v && S;
    if (n || a) {
      if (a) {
        w.current = true;
      }
      t({
        ...e,
        should_send_email: !n && e.should_send_email,
        should_send_push: !a && e.should_send_push
      });
    }
  }, [h, r, x, _, S, v, e, t, i]);
  let T = (0, X.useMemo)(() => [{
    value: `in_app`,
    label: c(J.inApp)
  }, {
    value: `email`,
    label: c(J.email),
    disabled: _
  }, {
    value: `push`,
    label: c(J.push),
    disabled: v
  }, {
    value: `mute`,
    label: c(J.mute)
  }], [c, _, v]);
  let E = (0, X.useMemo)(() => {
    if (e === null) {
      return [];
    }
    if (nt(e)) {
      return [`mute`];
    }
    let t = [];
    if (e.should_send_in_app) {
      t.push(`in_app`);
    }
    if (e.should_send_email) {
      t.push(`email`);
    }
    if (e.should_send_push) {
      t.push(`push`);
    }
    return t;
  }, [e]);
  let D = (0, X.useCallback)(r => {
    C.current = false;
    w.current = false;
    let i = e !== null && nt(e);
    if (r.includes(`mute`) && !i) {
      l(ze({
        name: `automation notification selection changed`,
        data: {
          action: `muted`,
          surface: n
        }
      }));
      t(tt);
      return;
    }
    let a = r.filter(e => e !== `mute`);
    if (a.length === 0) {
      let e = r.includes(`mute`);
      l(ze({
        name: `automation notification selection changed`,
        data: {
          action: e ? `muted` : `cleared`,
          surface: n
        }
      }));
      t(e ? tt : null);
      return;
    }
    l(ze({
      name: `automation notification selection changed`,
      data: {
        action: `selected`,
        channels: [`in_app`, `email`, `push`].filter(e => a.includes(e)),
        surface: n
      }
    }));
    t({
      should_send_email: a.includes(`email`),
      should_send_push: a.includes(`push`),
      should_send_in_app: a.includes(`in_app`)
    });
  }, [e, t, n, l]);
  let O = <_Component3 {...Ne} />;
  let k = y && b ? Pe.emailAndPushDisabled : y ? Pe.emailDisabled : b ? Pe.pushDisabled : null;
  const Component3 = `div`;
  const Component4 = `div`;
  const Component5 = `div`;
  return <Component5 className={`flex flex-col gap-1.5`}><Component4 className={o ? `flex items-center justify-between gap-2` : `flex flex-col gap-2`}>{o ? <_Component4 color={s ? `default` : `light`} size={`sm`} selection={`none`}>{O}</_Component4> : <_Component4 variant={`tiny`} color={`light`} selection={`none`}>{O}</_Component4>}<Component3 className={s ? `min-w-0 max-w-[70%]` : o ? `w-fit` : undefined}><_Component5 compact={s} options={T} selectedValues={E} onSelectionChange={D} placeholder={c(J.noPreference)} disabled={a || i && !h} size={o ? `small` : `default`} minWidthPx={160} aria-label={c(Ne)} /></Component3></Component4>{i && h && k !== null && <_Component4 as={`div`} color={`light`} size={`xs`}><_Component3 {...k} values={{
        link: e => <_Component6 href={`#settings/notifications`} className={`text-super-primary hover:underline`}>{e}</_Component6>
      }} /></_Component4>}</Component5>;
});
var _Component12 = (0, X.memo)(function ({
  children: e,
  defaultExpanded: t = false,
  title: n
}) {
  let {
    $t: r
  } = B();
  let [i, a] = (0, X.useState)(t);
  let o = (0, X.useCallback)(() => {
    a(e => !e);
  }, []);
  let s = (0, X.useMemo)(() => U(i ? `chevron-down` : `chevron-right`), [i]);
  const Component6 = `div`;
  const Component7 = `div`;
  return <_Component7 className={`overflow-hidden`} transition={{
    duration: 0.3,
    ease: Oe
  }}><Component7><N variant={`common`} text={n ?? r({
        defaultMessage: `Advanced`,
        id: `346ffedecf`
      })} onClick={o} size={`tiny`} icon={s} noPadding={true} extraCSS={`!bg-transparent hover:!bg-subtle`} /><Me>{i && <Component6 className={`pt-2`}>{e}</Component6>}</Me></Component7></_Component7>;
});
var Z = (0, X.memo)(function ({
  children: e
}) {
  const Component8 = `div`;
  return <Component8 className={`min-w-0 flex-1 rounded-md`}>{e}</Component8>;
});
var ot = 3;
var st = re({
  selectModels: {
    defaultMessage: `Select models...`,
    id: `4787691f63`
  },
  selectModelsAriaLabel: {
    defaultMessage: `Select AI models for Model Council`,
    id: `c9c9276467`
  },
  modelCount: {
    defaultMessage: `{count,plural,one{# model selected} other{# models selected}}`,
    id: `b1b81360e2`
  }
});
var ct = 280;
var _Component10 = ({
  selectedModels: e,
  onModelsChange: t,
  isOpen: n,
  onOpen: r,
  onClose: i
}) => {
  let {
    $t: a,
    formatList: o
  } = B();
  let {
    getModelLabel: s
  } = w({
    reason: `task-modal-council-model-selector`
  });
  let c = (0, X.useMemo)(() => e.length === 0 ? a(st.selectModels) : e.length <= 2 ? o(e.map(e => s(e) || e), {
    type: `conjunction`,
    style: `narrow`
  }) : a(st.modelCount, {
    count: e.length
  }), [a, o, s, e]);
  let l = (0, X.useCallback)(e => {
    if (e) {
      r?.();
    } else {
      i?.();
    }
  }, [r, i]);
  let d = (0, X.useMemo)(() => <_Component2 aria-label={a(st.selectModelsAriaLabel)}>{c}</_Component2>, [a, c]);
  return <I triggerElement={d} isOpen={n ?? false} onToggle={l} onOpen={r} maxHeightPx={400} minWidthPx={ct}><Fe multiple={true} models={e} onModelsChange={t} maxModels={ot} showSeparator={true} /></I>;
};
var ut = re({
  selectModel: {
    defaultMessage: `Select model...`,
    id: `013f20fce3`
  },
  selectModelAriaLabel: {
    defaultMessage: `Select AI model`,
    id: `d9d22a1d6e`
  }
});
var dt = 280;
var _Component1 = ({
  selectedModel: e,
  onModelChange: t,
  isOpen: n,
  onOpen: r,
  onClose: i
}) => {
  let {
    $t: a
  } = B();
  let {
    getModelLabel: o
  } = w({
    reason: `task-modal-model-selector`
  });
  let s = o(e) || a(ut.selectModel);
  let c = (0, X.useCallback)(e => {
    if (e) {
      r?.();
    } else {
      i?.();
    }
  }, [r, i]);
  let l = (0, X.useMemo)(() => <_Component2 aria-label={a(ut.selectModelAriaLabel)}>{s}</_Component2>, [a, s]);
  return <I triggerElement={l} isOpen={n ?? false} onToggle={c} onOpen={r} maxHeightPx={400} minWidthPx={dt}><Fe model={e} onModelChange={t} showSeparator={true} /></I>;
};
var pt = re({
  selectSourcesAriaLabel: {
    defaultMessage: `Select search sources`,
    id: `18898ef5af`
  }
});
function _Component11({
  sources: e,
  onChange: t,
  isOpen: n,
  onOpen: r,
  onClose: i
}) {
  let {
    $t: a
  } = B();
  let o = e.length === 1;
  let s = e.at(0);
  let {
    label: c
  } = de({
    sourceId: s
  });
  let l = (0, X.useMemo)(() => o && c ? c : a({
    defaultMessage: `{count,plural,one{# source} other{# sources}}`,
    id: `fe22ba6e9c`
  }, {
    count: e.length
  }), [e.length, o, c, a]);
  let d = e => {
    t(e.filter(x));
  };
  let f = a(pt.selectSourcesAriaLabel);
  let p = (0, X.useMemo)(() => <_Component2 aria-label={f}>{l}</_Component2>, [f, l]);
  let m = (0, X.useMemo)(() => [b.org, b.google_drive, b.onedrive, b.sharepoint, b.my_files], []);
  return <_Component8 isOpen={n ?? false} sources={e} onChange={d} triggerElement={p} onOpen={r} onClose={i} omitCometMcpSources={true} omittedSources={m} />;
}
var _Component0 = (0, X.memo)(function ({
  isOpen: e,
  onToggle: t,
  searchMode: n,
  onSearchModeSelect: r,
  variant: i = `tonal`,
  size: a = `default`,
  triggerElement: o,
  omittedSearchModes: s,
  "aria-label": l
}) {
  let [u, d] = (0, X.useState)(false);
  let f = e ?? u;
  let p = t ?? d;
  let m = ie(n);
  let h = W(n);
  let g = (0, X.useMemo)(() => <_Component variant={i} size={a} leadingAccessory={m} aria-label={l} trailingAccessory={U(`chevron-down`)}><_Component3 {...h} /></_Component>, [m, h, i, a, l]);
  return <I isOpen={f} onToggle={p} minWidthPx={220} triggerElement={o ?? g}><_Component9 searchMode={n} onSearchModeSelect={r} omittedSearchModes={s} /></I>;
});
var gt = [H.STUDY];
var _t = (0, X.memo)(function ({
  searchModel: e,
  onSearchModelChange: t,
  sources: n,
  onSourcesChange: r,
  compareModelPreferences: i,
  onCompareModelPreferencesChange: a
}) {
  let {
    $t: o
  } = B();
  let s = T();
  let c = s(e);
  let {
    hasActiveSubscription: l
  } = y();
  let [u, d] = (0, X.useState)(false);
  let [p, m] = (0, X.useState)(false);
  let {
    getPreferredSearchModelForSearchMode: h
  } = k();
  let g = (0, X.useCallback)(() => {
    d(true);
    m(false);
  }, []);
  let _ = (0, X.useCallback)(() => {
    d(false);
  }, []);
  let v = (0, X.useCallback)(() => {
    m(true);
    d(false);
  }, []);
  let b = (0, X.useCallback)(() => {
    m(false);
  }, []);
  let x = s(e);
  let S = (0, X.useCallback)(e => {
    t(h(e));
  }, [h, t]);
  let C = c === H.AGENTIC_RESEARCH;
  const Component9 = `div`;
  const Component10 = `div`;
  const Component11 = `div`;
  const Component12 = `div`;
  const Component13 = `div`;
  const Component14 = `div`;
  const Component15 = `div`;
  const Component16 = `div`;
  return <Component16 className={`flex w-full flex-col gap-2`}><Component15 className={`flex gap-3`}>{l && <Component11 className={`flex flex-col gap-2`}><_Component4 variant={`tiny`} color={`light`} selection={`none`}><_Component3 defaultMessage={`Mode`} id={`9e954b1459`} /></_Component4><Component10 className={`h-full w-fit`}><Component9 className={`min-w-[240px]`}><_Component0 searchMode={x} onSearchModeSelect={S} omittedSearchModes={gt} aria-label={o({
              defaultMessage: `Mode`,
              id: `6c87ff754a`
            })} /></Component9></Component10></Component11>}{l && c === H.SEARCH && <Component12 className={`flex min-w-[100px] flex-1 flex-col gap-2`}><_Component4 variant={`tiny`} color={`light`} selection={`none`}><_Component3 defaultMessage={`Model`} id={`5696137487`} /></_Component4><Z><_Component1 selectedModel={e} onModelChange={e => t(e)} isOpen={u} onOpen={g} onClose={_} /></Z></Component12>}{l && C && a && <Component13 className={`flex min-w-[100px] flex-1 flex-col gap-2`}><_Component4 variant={`tiny`} color={`light`} selection={`none`}><_Component3 defaultMessage={`Models`} id={`1c350acc63`} /></_Component4><Z><_Component10 selectedModels={i ?? []} onModelsChange={a} isOpen={u} onOpen={g} onClose={_} /></Z></Component13>}{l && !C && <Component14 className={`flex min-w-[100px] flex-col gap-2`}><_Component4 variant={`tiny`} color={`light`} selection={`none`}><_Component3 defaultMessage={`Sources`} id={`f9ada6147c`} /></_Component4><Z><_Component11 sources={n} onChange={r} isOpen={p} onOpen={v} onClose={b} /></Z></Component14>}</Component15></Component16>;
});
var _Component13 = (0, X.memo)(function ({
  query: e,
  onQueryChange: t
}) {
  let {
    $t: n
  } = B();
  let {
    hasActiveSubscription: r
  } = y();
  let i = T();
  let {
    getDefaultModelsForMode: a
  } = w({
    reason: `scheduled-automation-advanced-config`
  });
  let o = (0, X.useCallback)(n => {
    if (i(n) === H.AGENTIC_RESEARCH) {
      let r = e.compareModelPreferences ?? [];
      let i = r.length > 0 ? r : a(H.AGENTIC_RESEARCH);
      t({
        ...e,
        searchModel: n,
        sources: [`web`],
        compareModelPreferences: i
      });
      return;
    }
    t({
      ...e,
      searchModel: n,
      compareModelPreferences: undefined
    });
  }, [t, e, i, a]);
  let s = (0, X.useCallback)(n => {
    t({
      ...e,
      sources: n
    });
  }, [t, e]);
  let c = (0, X.useCallback)(n => {
    t({
      ...e,
      compareModelPreferences: n.length > 0 ? n : undefined
    });
  }, [t, e]);
  if (!r) {
    return null;
  }
  let l = n({
    defaultMessage: `Model options`,
    id: `81fcb46830`
  });
  return <_Component12 title={l}><_t searchModel={e.searchModel} onSearchModelChange={o} sources={e.sources ?? ye()} onSourcesChange={s} compareModelPreferences={e.compareModelPreferences} onCompareModelPreferencesChange={c} /></_Component12>;
});
var _Component29 = (0, X.memo)(function ({
  trigger: e,
  query: t,
  onQueryChange: n
}) {
  switch (e.type) {
    case K.SCHEDULED:
      return <_Component13 query={t} onQueryChange={n} />;
    case K.PRICE_ALERT:
    case K.SHORTCUT:
      return null;
    default:
      v(e);
  }
});
var _Component14 = (0, X.memo)(function ({
  expiryDate: e,
  onExpiryDateChange: t,
  schedule: n
}) {
  let {
    $t: r
  } = B();
  let i = (0, X.useCallback)(e => {
    e.stopPropagation();
    t(null);
  }, [t]);
  let a = (0, X.useMemo)(() => <_Component aria-label={r({
    defaultMessage: `Clear expiry date`,
    id: `7b56e95a31`
  })} type={`button`} onClick={i} icon={U(`x`)} rounded={true} size={`tiny`} variant={`text`} />, [r, i]);
  let o = (0, X.useMemo)(() => {
    if (e === null) {
      return;
    }
    let t = n ? Se(n) : undefined;
    if (t) {
      return V(t, 1);
    } else {
      return undefined;
    }
  }, [e, n]);
  return <Le value={e === null ? undefined : e} onChange={t} buttonClassName={`w-full py-2 bg-soft`} trailingAccessory={e ? a : undefined} fromDate={o} placeholder={r({
    defaultMessage: `None selected`,
    id: `92e83ae9d4`
  })} />;
});
var _Component15 = (0, X.memo)(function ({
  defaultExpiryDate: e,
  expiryDate: t,
  onExpiryDateChange: n,
  schedule: r
}) {
  let i = (0, X.useCallback)(e => {
    n?.(e);
  }, [n]);
  const Component17 = `div`;
  return <Component17 className={`flex flex-col gap-2`}><_Component4 variant={`tiny`} color={`light`} selection={`none`}><_Component3 defaultMessage={`Expiration date`} id={`d3b8d191c3`} /></_Component4><_Component14 expiryDate={t === undefined ? e : t} onExpiryDateChange={i} schedule={r} /></Component17>;
});
var St = (0, X.memo)(function ({
  trigger: e,
  onTriggerChange: t
}) {
  let n = (0, X.useCallback)(n => {
    if (e.type === K.SCHEDULED) {
      t({
        ...e,
        type: K.SCHEDULED,
        expiryDate: n
      });
    }
  }, [t, e]);
  switch (e.type) {
    case K.SCHEDULED:
      if (e.schedule.kind === `ONCE`) {
        return null;
      } else {
        return <_Component15 defaultExpiryDate={e.defaultExpiryDate} expiryDate={e.expiryDate} onExpiryDateChange={n} schedule={e.schedule} />;
      }
    case K.PRICE_ALERT:
    case K.SHORTCUT:
      return null;
    default:
      v(e);
  }
});
function Ct({
  symbol: e,
  quoteName: t
}) {
  return `Explain the factors driving the latest movement of ${e}${t || ``}, including its recent {{direction}} to {{event_value}}. Contextualize this price movement within the last few weeks of price movement and investor narrative.`;
}
function wt({
  symbol: e,
  quoteName: t
}) {
  return `Explain the factors driving the latest movement of ${e}${t || ``}, including its recent {{event_value}}% {{direction}}. Contextualize this price movement within the last few weeks of price movement and investor narrative.`;
}
function Tt({
  symbol: e,
  name: t
}, n) {
  if (t) {
    return n.formatMessage({
      defaultMessage: `{symbol} ({name})`,
      id: `c91e11bd25`
    }, {
      symbol: e,
      name: t
    });
  } else {
    return e;
  }
}
function Et({
  symbol: e,
  name: t,
  priceValue: n,
  currency: r,
  intl: i
}) {
  if (!e) {
    return i.formatMessage({
      id: `c1dd99f91e`,
      defaultMessage: `Explain the factors driving the latest movement of this asset, including its recent rise/fall. Contextualize this price movement within the last few weeks of price movement and investor narrative.`
    });
  }
  let a = Tt({
    symbol: e,
    name: t
  }, i);
  let o = n ? Number.parseFloat(n) : NaN;
  if (Number.isFinite(o)) {
    return i.formatMessage({
      defaultMessage: `Explain the factors driving the latest movement of {asset}, including its recent rise/fall to {price}. Contextualize this price movement within the last few weeks of price movement and investor narrative.`,
      id: `1ef0496313`
    }, {
      asset: a,
      price: i.formatNumber(o, {
        style: `currency`,
        currency: r
      })
    });
  } else {
    return i.formatMessage({
      defaultMessage: `Explain the factors driving the latest movement of {asset}, including its recent rise/fall. Contextualize this price movement within the last few weeks of price movement and investor narrative.`,
      id: `43aa1def1b`
    }, {
      asset: a
    });
  }
}
function Dt({
  symbol: e,
  name: t,
  percentValue: n,
  intl: r
}) {
  if (!e) {
    return r.formatMessage({
      id: `c4c8cbb5cd`,
      defaultMessage: `Explain the factors driving the latest movement of this asset, including its recent increase/decrease. Contextualize this price movement within the last few weeks of price movement and investor narrative.`
    });
  }
  let i = Tt({
    symbol: e,
    name: t
  }, r);
  let a = n ? Number.parseFloat(n) : NaN;
  if (Number.isFinite(a)) {
    return r.formatMessage({
      defaultMessage: `Explain the factors driving the latest movement of {asset}, including its recent {percent, number, ::percent .00} increase/decrease. Contextualize this price movement within the last few weeks of price movement and investor narrative.`,
      id: `e0f6dfab33`
    }, {
      asset: i,
      percent: a / 100
    });
  } else {
    return r.formatMessage({
      defaultMessage: `Explain the factors driving the latest movement of {asset}, including its recent increase/decrease. Contextualize this price movement within the last few weeks of price movement and investor narrative.`,
      id: `d208e4a922`
    }, {
      asset: i
    });
  }
}
var Ot = 1000000000;
var kt = -1000000000;
function At({
  symbol: e,
  alertType: t,
  priceValue: n,
  priceThreshold: r,
  percentValue: i,
  positiveSelected: a = true,
  negativeSelected: o = true,
  baseInstructions: s,
  additionalInstructions: c = ``
}) {
  let l;
  let u = ``;
  if (t === `price`) {
    if (!n || !r) {
      return null;
    }
    let t = parseFloat(n.replace(/[^0-9.]/g, ``));
    if (isNaN(t)) {
      return null;
    }
    l = {
      event_entity: e,
      event_group: `FINANCE`,
      event_type: `STOCK_PRICE_TARGET`,
      value_lower_bound: r === `below` ? t : kt,
      value_upper_bound: r === `above` ? t : Ot
    };
    u = `Alert when ${e} is ${r} ${n}`;
  } else if (t === `movement`) {
    if (!i) {
      return null;
    }
    let t = parseFloat(i);
    if (isNaN(t)) {
      return null;
    }
    if (a && o) {
      l = {
        event_entity: e,
        event_group: `FINANCE`,
        event_type: `STOCK_PRICE_MOVEMENT`,
        value_lower_bound: -t,
        value_upper_bound: t
      };
      u = `Alert when ${e} moves +${i}% or -${i}% in a day`;
    } else if (a) {
      l = {
        event_entity: e,
        event_group: `FINANCE`,
        event_type: `STOCK_PRICE_MOVEMENT`,
        value_lower_bound: kt,
        value_upper_bound: t
      };
      u = `Alert when ${e} moves +${i}% in a day`;
    } else if (o) {
      l = {
        event_entity: e,
        event_group: `FINANCE`,
        event_type: `STOCK_PRICE_MOVEMENT`,
        value_lower_bound: -t,
        value_upper_bound: Ot
      };
      u = `Alert when ${e} moves -${i}% in a day.`;
    }
  }
  if (!l) {
    return null;
  }
  let d = jt({
    baseInstructions: s,
    additionalInstructions: c
  });
  return {
    task_name: u,
    prompt: d,
    event_subscription: l,
    model_preference: `turbo`
  };
}
var Q = `
`;
function jt({
  baseInstructions: e,
  additionalInstructions: t
}) {
  let n = e + Q;
  if (t) {
    n += t;
  }
  return n;
}
function Mt({
  prompt: e,
  baseInstructions: t
}) {
  if (!e || !t) {
    return ``;
  }
  let n = e.replace(/\\n/g, Q);
  let r = t.replace(/\\n/g, Q);
  let i = r + Q;
  if (n.startsWith(i)) {
    return n.slice(i.length);
  }
  if (n.startsWith(r)) {
    let e = n.slice(r.length);
    if (e.startsWith(Q)) {
      return e.slice(1);
    }
    if (e.trim() === ``) {
      return ``;
    }
  }
  if (n.startsWith(r)) {
    return ``;
  } else {
    return n;
  }
}
function Nt(e, t) {
  let n = e;
  for (let [e, r] of Object.entries(t)) {
    n = n.replaceAll(e, r);
  }
  return n;
}
function Pt({
  rawInstructions: e,
  symbol: t,
  quoteName: n = ``,
  eventValue: r,
  direction: i
}) {
  return Nt(e, {
    "\\\\n": `
`,
    "{symbol}": t,
    "{quoteName}": n,
    "{{event_value}}": r,
    "{{direction}}": i
  });
}
function Ft({
  prompt: e,
  symbol: t,
  quoteName: n = ``
}) {
  if (!t || !e) {
    return ``;
  }
  let r = e;
  if (r.startsWith(`"`) && r.endsWith(`"`)) {
    r = r.slice(1, -1);
  }
  let i = `Explain the factors driving the latest movement of {symbol}{quoteName}, including its recent {{direction}} to {{event_value}}. Contextualize this price movement within the last few weeks of price movement and investor narrative.`;
  let a = `Explain the factors driving the latest movement of {symbol}{quoteName}, including its recent {{event_value}}% {{direction}}. Contextualize this price movement within the last few weeks of price movement and investor narrative.`;
  let o = r;
  if (o.startsWith(i + Q)) {
    o = o.slice((i + Q).length);
  } else if (o.startsWith(a + Q)) {
    o = o.slice((a + Q).length);
  } else if (o === i || o === a) {
    return ``;
  }
  if (o.includes(Q)) {
    let e = o.split(Q);
    o = e[e.length - 1] ?? o;
  }
  return o;
}
function It({
  selectedSymbol: e,
  symbol: t,
  quote: n,
  isLoading: r = false,
  alertType: i,
  priceValue: a,
  percentValue: o,
  currency: s,
  intl: c
}) {
  let l = e ?? t;
  let u = n?.name ? ` (${n.name})` : ``;
  let d = n?.name;
  let f = (0, X.useMemo)(() => i === `price` ? Et({
    symbol: l,
    name: d,
    priceValue: a,
    currency: s,
    intl: c
  }) : Dt({
    symbol: l,
    name: d,
    percentValue: o,
    intl: c
  }), [i, l, d, a, s, c, o]);
  let p = (0, X.useMemo)(() => !l || !n ? `` : i === `price` ? Ct({
    symbol: l,
    quoteName: u
  }) : wt({
    symbol: l,
    quoteName: u
  }), [l, n, i, u]);
  let m = !r && n?.name;
  return (0, X.useMemo)(() => ({
    shouldShowDisplayInstructions: m,
    displayInstructions: f,
    baseInstructions: p,
    effectiveSymbol: l,
    quoteName: u
  }), [p, f, l, u, m]);
}
function Lt(e) {
  let t = {
    selectedSymbol: e.symbol,
    additionalInstructions: ``,
    selectedOption: `price`,
    priceValue: ``,
    percentValue: ``,
    positiveSelected: true,
    negativeSelected: true
  };
  switch (e.alertType) {
    case q.TARGET_PRICE:
      return {
        ...t,
        selectedOption: `price`,
        priceValue: e.price === 0 ? `` : e.price.toString()
      };
    case q.MOVEMENT_AMOUNT:
      {
        let n = e.percentageDecimalUpperBound > 0 && e.percentageDecimalUpperBound !== 10000000;
        let r = e.percentageDecimalLowerBound < 0 && e.percentageDecimalLowerBound !== -10000000;
        let i = ``;
        if (n) {
          i = (e.percentageDecimalUpperBound * 100).toFixed(2);
        } else if (r) {
          i = (Math.abs(e.percentageDecimalLowerBound) * 100).toFixed(2);
        }
        if (i) {
          return {
            ...t,
            selectedOption: `movement`,
            percentValue: i,
            positiveSelected: n,
            negativeSelected: r
          };
        } else {
          return {
            ...t,
            selectedOption: `movement`,
            percentValue: `5`,
            positiveSelected: true,
            negativeSelected: true
          };
        }
      }
    default:
      v(e);
  }
}
function Rt(e) {
  switch (e.selectedOption) {
    case `price`:
      {
        let t = parseFloat(e.priceValue.replace(/[^0-9.]/g, ``));
        return {
          type: K.PRICE_ALERT,
          alertType: q.TARGET_PRICE,
          symbol: e.selectedSymbol ?? ``,
          price: t || 0,
          currency: `usd`
        };
      }
    case `movement`:
      {
        let t = (parseFloat(e.percentValue) || 0) / 100;
        let n = 0;
        let r = 0;
        if (e.positiveSelected && e.negativeSelected) {
          n = t;
          r = -t;
        } else if (e.positiveSelected) {
          n = t;
        } else if (e.negativeSelected) {
          r = -t;
        }
        return {
          type: K.PRICE_ALERT,
          alertType: q.MOVEMENT_AMOUNT,
          symbol: e.selectedSymbol ?? ``,
          percentageDecimalUpperBound: n,
          percentageDecimalLowerBound: r
        };
      }
    default:
      v(e.selectedOption);
  }
}
function zt({
  trigger: e,
  onTriggerChange: t
}) {
  let [n, r] = (0, X.useState)(() => Lt(e));
  let i = (0, X.useMemo)(() => e.alertType === q.TARGET_PRICE ? `${e.symbol}-${e.alertType}-${e.price}` : `${e.symbol}-${e.alertType}-${e.percentageDecimalUpperBound}-${e.percentageDecimalLowerBound}`, [e]);
  let a = (0, X.useRef)(i);
  (0, X.useEffect)(() => {
    if (i !== a.current) {
      r(Lt(e));
      a.current = i;
    }
  }, [i, e]);
  let o = (0, X.useCallback)(e => {
    t(Rt(e));
  }, [t]);
  let s = (0, X.useCallback)(e => {
    r(t => {
      let n = e(t);
      o(n);
      return n;
    });
  }, [o]);
  let c = (0, X.useCallback)(e => {
    s(t => ({
      ...t,
      selectedSymbol: e
    }));
  }, [s]);
  let l = (0, X.useCallback)((e, t = ``) => {
    s(n => {
      switch (e) {
        case `price`:
          return {
            ...n,
            selectedOption: e,
            priceValue: t
          };
        case `movement`:
          return {
            ...n,
            selectedOption: e,
            percentValue: `5`,
            positiveSelected: true,
            negativeSelected: true
          };
        default:
          v(e);
      }
    });
  }, [s]);
  let u = (0, X.useCallback)(e => {
    s(t => ({
      ...t,
      priceValue: typeof e == `function` ? e(t.priceValue) : e
    }));
  }, [s]);
  let d = (0, X.useCallback)(e => {
    s(t => ({
      ...t,
      percentValue: typeof e == `function` ? e(t.percentValue) : e
    }));
  }, [s]);
  let f = (0, X.useCallback)(e => {
    s(t => ({
      ...t,
      positiveSelected: e
    }));
  }, [s]);
  let p = (0, X.useCallback)(e => {
    s(t => ({
      ...t,
      negativeSelected: e
    }));
  }, [s]);
  let m = (0, X.useCallback)(e => {
    r(t => ({
      ...t,
      additionalInstructions: e
    }));
  }, []);
  return (0, X.useMemo)(() => ({
    formState: n,
    onSymbolChange: c,
    onOptionChange: l,
    onPriceValueChange: u,
    onPercentValueChange: d,
    onPositiveChange: f,
    onNegativeChange: p,
    onAdditionalInstructionsChange: m
  }), [n, c, l, u, d, f, p, m]);
}
var Bt = ({
  symbol: e,
  enabled: t = !!e,
  onInitialSuccess: n
}) => {
  let r = (0, X.useRef)(false);
  let i = le(S.getOptions({
    reason: `automations/quote`
  }, {
    symbol: e
  }, {
    enabled: t && !!e
  }));
  (0, X.useEffect)(() => {
    if (i.isSuccess && i.data && !r.current && n) {
      r.current = true;
      n(i.data);
    }
  }, [i.isSuccess, i.data, n]);
  return i;
};
var $ = e(a(), 1);
var Vt = (0, X.memo)(function ({
  trigger: e,
  prompt: t,
  onPromptChange: n,
  error: r,
  variant: i = `default`,
  disabled: a
}) {
  let {
    isMobileUserAgent: o
  } = R();
  let s = B();
  let {
    $t: c
  } = s;
  let l = Lt(e);
  let {
    selectedSymbol: u,
    priceValue: p,
    percentValue: m
  } = l;
  let {
    data: h,
    isLoading: g
  } = Bt({
    symbol: l.selectedSymbol
  });
  let {
    displayInstructions: _
  } = It({
    selectedSymbol: u,
    quote: h,
    isLoading: g,
    alertType: e.alertType === q.TARGET_PRICE ? `price` : `movement`,
    priceValue: p,
    percentValue: m,
    currency: h?.currency ? h.currency.toUpperCase() : `USD`,
    intl: s
  });
  const Component18 = `div`;
  const Component19 = `div`;
  const Component20 = `div`;
  const Component21 = `div`;
  const Component22 = `div`;
  const Component23 = `div`;
  const Component24 = `div`;
  const Component25 = `div`;
  return <Component25 className={(0, $.default)(`gap-4 flex flex-col`, a && `pointer-events-none opacity-50`)}><Component20 className={`gap-2 flex w-full flex-col items-start`}><Component18 className={`gap-1 flex w-full items-center`}><_Component4 variant={`tiny`} color={`light`} className={`flex shrink-0 items-center`}><_Component3 defaultMessage={`Default query`} id={`2e63e338b8`} /></_Component4></Component18><Component19 className={`w-full [&>*]:w-full`}><_Component4 variant={`small`} color={`light`} className={`pl-2 border-soft border-l-2`}>{_}</_Component4></Component19></Component20><Component23 className={`gap-2 flex w-full flex-col items-start`}><Component21 className={`gap-1 flex w-full items-center`}><_Component4 variant={`tiny`} color={`light`} className={`flex shrink-0 items-center`}><_Component3 defaultMessage={`Additional Instructions (optional)`} id={`3a5d911250`} /></_Component4></Component21><Component22 className={`w-full [&>*]:w-full`}><Ae value={t} onChange={n} isMobileUserAgent={o} isMobileStyle={false} minRows={3} maxLength={C} className={(0, $.default)(`[&_textarea]:placeholder:!text-tertiary placeholder:!text-tertiary hover:!border-base focus-within:!border-base !border !border-transparent`, `w-full`)} placeholder={c({
          defaultMessage: `Check news and social media sentiment to assess consensus or controversy`,
          id: `66fdf57816`
        })} variant={i} disabled={a} /></Component22></Component23>{r && <Component24 className={`gap-1 flex items-center`}><_Component16 icon={U(`exclamation-circle`)} size={12} className={`text-negative-primary`} /><_Component4 variant={`tinyRegular`} color={`caution`} className={`mt-0.5`}>{r}</_Component4></Component24>}</Component25>;
});
var Ht = (0, X.memo)(function ({
  trigger: e,
  prompt: t,
  onPromptChange: n,
  error: r,
  variant: i,
  disabled: a
}) {
  let {
    data: o
  } = Bt({
    symbol: e.symbol
  });
  let s = (0, X.useMemo)(() => {
    if (!e.symbol) {
      return ``;
    }
    let t = o?.name ? ` (${o.name})` : ``;
    if (e.alertType === q.TARGET_PRICE) {
      return Ct({
        symbol: e.symbol,
        quoteName: t
      });
    } else {
      return wt({
        symbol: e.symbol,
        quoteName: t
      });
    }
  }, [e.symbol, e.alertType, o?.name]);
  let c = (0, X.useMemo)(() => {
    let n = o?.name ? ` (${o.name})` : ``;
    return Ft({
      prompt: t,
      symbol: e.symbol,
      quoteName: n
    });
  }, [t, e.symbol, o?.name]);
  return <Vt trigger={e} prompt={c} onPromptChange={e => {
    n(jt({
      baseInstructions: s,
      additionalInstructions: e
    }));
  }} error={r} variant={i} disabled={a} />;
});
var Ut = (0, X.memo)(function ({
  trigger: e,
  prompt: t,
  onPromptChange: n,
  placeholder: r,
  error: i,
  variant: a = `default`,
  disabled: o
}) {
  let {
    isMobileUserAgent: s
  } = R();
  let c = (() => {
    switch (a) {
      case `default`:
        return `bg-subtle [&_textarea]:bg-transparent`;
      case `subtle`:
        return `bg-soft [&_textarea]:bg-transparent`;
      default:
        v(a);
    }
  })();
  switch (e.type) {
    case K.SCHEDULED:
    case K.SHORTCUT:
      const Component26 = `div`;
      const Component27 = `div`;
      return <Component27 className={`flex flex-col gap-2`}><_Component4 variant={`tiny`} color={`light`} selection={`none`}><_Component3 defaultMessage={`Instructions`} id={`c335bacb42`} /></_Component4><Ae placeholder={r} value={t} onChange={n} isMobileUserAgent={s} isMobileStyle={false} minRows={3} maxLength={C} allowEnterNewlines={true} className={(0, $.default)(`hover:!border-base focus-within:!border-base !border !border-transparent`, c)} variant={a} disabled={o} />{i && <Component26 className={`gap-1 flex items-center`}><_Component16 icon={U(`exclamation-circle`)} size={12} className={`text-negative-primary`} /><_Component4 variant={`tinyRegular`} color={`caution`} className={`mt-0.5`}>{i}</_Component4></Component26>}</Component27>;
    case K.PRICE_ALERT:
      return <Ht trigger={e} prompt={t} onPromptChange={n} error={i} variant={a} disabled={o} />;
    default:
      v(e);
  }
});
var Wt = (0, X.memo)(function ({
  trigger: e,
  query: t,
  onQueryChange: n
}) {
  let {
    $t: r
  } = B();
  let i = (0, X.useCallback)(e => {
    n({
      ...t,
      prompt: e
    });
  }, [n, t]);
  let a = (0, X.useCallback)(e => {
    n({
      ...t,
      searchModel: e
    });
  }, [n, t]);
  let o = (0, X.useCallback)(e => {
    n({
      ...t,
      sources: e
    });
  }, [n, t]);
  let s = (0, X.useMemo)(() => {
    switch (e.type) {
      case K.SCHEDULED:
        return null;
      case K.PRICE_ALERT:
        return null;
      case K.SHORTCUT:
        return <_t searchModel={t.searchModel} onSearchModelChange={a} sources={t.sources ?? ye()} onSourcesChange={o} />;
      default:
        v(e);
    }
  }, [a, o, t.searchModel, t.sources, e]);
  if (e.type === K.PRICE_ALERT) {
    return null;
  } else {
    const Component28 = `div`;
    return <Component28 className={`flex flex-col gap-4`}><Ut trigger={e} prompt={t.prompt} placeholder={r({
        defaultMessage: `Send me a daily summary of AI news every morning`,
        id: `9e7cb37a59`
      })} onPromptChange={i} variant={`subtle`} />{s}</Component28>;
  }
});
var Gt = `/rest/autosuggest/finance/tasks-autosuggest`;
var Kt = async ({
  query: e,
  locale: t,
  reason: n
}) => {
  try {
    let {
      data: r,
      error: i,
      response: a
    } = await m.GET(Gt, n, {
      params: {
        query: {
          query: e
        }
      },
      headers: {
        "Accept-Language": t
      },
      shouldNotAddSourceVersionQueryParams: false
    });
    if (i) {
      throw new _(`API_CLIENTS_ERROR`, {
        message: `Failed to get finance tasks suggestions`,
        cause: i,
        status: a.status ?? 0
      });
    }
    if (r && `results` in r) {
      return r.results;
    } else {
      return [];
    }
  } catch (e) {
    h.error(e);
    return [];
  }
};
var qt = {
  getKey: ({
    query: e
  }) => ue.makeEphemeralQueryKey(Gt, e),
  getOptions: ({
    reason: e
  }, {
    query: t
  }, n) => ({
    queryKey: qt.getKey({
      query: t
    }),
    queryFn: () => Kt({
      query: t,
      reason: e
    }),
    ...n
  })
};
var Jt = `[&_textarea]:placeholder:!text-tertiary placeholder:!text-tertiary hover:!border-base focus-within:!border-base !border !border-transparent`;
var Yt = e => /^(\d+(\.\d{0,2})?|\.\d{1,2})$/.test(e);
var Xt = e => /^(\d+(\.\d{0,1})?|\.\d{0,1})$/.test(e);
var Zt = ({
  currentPrice: e,
  value: t,
  onChange: n,
  variant: r = `default`,
  currency: i = `USD`
}) => {
  let {
    isMobileUserAgent: a
  } = R();
  let {
    locale: o,
    $t: s
  } = B();
  let c = (0, X.useMemo)(() => We(i, o), [i, o]);
  let l = (0, X.useMemo)(() => e?.toLocaleString(o, {
    style: `currency`,
    currency: i.toUpperCase()
  }), [e, o, i]);
  let u = (0, X.useCallback)(e => {
    n(t => {
      if (e === c) {
        return e;
      }
      let n = e.replace(c, ``);
      if (Yt(n) || e === ``) {
        return c + n;
      } else {
        return t;
      }
    });
  }, [n, c]);
  let d = (0, X.useCallback)(() => {
    if (t === ``) {
      n(c);
    }
  }, [n, t, c]);
  let p = (0, X.useCallback)(() => {
    if (t === c) {
      n(``);
    }
  }, [n, t, c]);
  let m = (() => {
    switch (r) {
      case `default`:
        return `bg-subtle [&_textarea]:bg-subtle`;
      case `subtle`:
        return `bg-soft [&_textarea]:bg-soft`;
      default:
        v(r);
    }
  })();
  let h = (0, $.default)(Jt, m);
  const Component29 = `div`;
  const Component30 = `div`;
  return <Component30 className={`gap-2 flex flex-col items-start`}><_Component4 variant={`tiny`} color={`light`}>{l ? s({
        defaultMessage: `Target Price (currently {formattedPrice})`,
        id: `ec0d310a6f`
      }, {
        formattedPrice: l
      }) : s({
        defaultMessage: `Target Price`,
        id: `4b3098f475`
      })}</_Component4><Component29 className={`gap-2 flex items-stretch`}><_Component17 placeholder={c} className={(0, $.default)(h, `w-28 p-2 !rounded-md`)} variant={`monospace`} isMobileUserAgent={a} value={t} onChange={u} onFocus={d} onBlur={p} disable1pass={true} colorVariant={r} ariaLabel={l ? s({
        defaultMessage: `Target Price (currently {formattedPrice})`,
        id: `ec0d310a6f`
      }, {
        formattedPrice: l
      }) : s({
        defaultMessage: `Target Price`,
        id: `4b3098f475`
      })} /></Component29></Component30>;
};
var Qt = ({
  value: e,
  onChange: t,
  positiveSelected: n,
  onPositiveChange: r,
  negativeSelected: i,
  onNegativeChange: a,
  variant: o = `default`
}) => {
  let {
    isMobileUserAgent: s
  } = R();
  let {
    $t: c
  } = B();
  let l = (0, X.useCallback)(() => {
    a(!i);
  }, [i, a]);
  let u = (0, X.useCallback)(() => {
    r(!n);
  }, [r, n]);
  let d = (0, X.useCallback)(e => {
    t(t => Xt(e) || e === `` ? e : t);
  }, [t]);
  let p = (0, X.useMemo)(() => ({
    delayDurationMs: 100
  }), []);
  let m = (() => {
    switch (o) {
      case `default`:
        return `bg-subtle [&_textarea]:bg-subtle`;
      case `subtle`:
        return `bg-soft [&_textarea]:bg-soft`;
      default:
        v(o);
    }
  })();
  let h = (0, $.default)(Jt, m);
  const Component31 = `div`;
  const Component32 = `div`;
  const Component33 = `div`;
  const Component34 = `div`;
  return <Component34 className={`gap-4 flex flex-col`}><Component33 className={`gap-2 flex flex-col items-start`}><_Component4 variant={`tiny`} color={`light`}><_Component3 defaultMessage={`Movement Amount (%)`} id={`2c3de5a6e6`} /></_Component4><Component32 className={`gap-4 flex h-full items-center`}><Component31 className={`gap-2 flex h-full items-center`}><N variant={i ? `primaryGhost` : `border`} size={`small`} onClick={l} pill={true} icon={U(`minus`)} toolTip={c({
            defaultMessage: `Negative Movement`,
            id: `b3c81c526f`
          })} tooltipProps={p} /><N variant={n ? `primaryGhost` : `border`} size={`small`} onClick={u} pill={true} icon={U(`plus`)} toolTip={c({
            defaultMessage: `Positive Movement`,
            id: `180cdd2ee1`
          })} tooltipProps={p} /></Component31><_Component17 className={(0, $.default)(h, `w-20 p-2 !rounded-md`)} variant={`monospace`} isMobileUserAgent={s} value={e} onChange={d} disable1pass={true} colorVariant={o} ariaLabel={c({
          defaultMessage: `Movement Amount (%)`,
          id: `2c3de5a6e6`
        })} /></Component32></Component33></Component34>;
};
var $t = X.memo(function (e) {
  let {
    selectedSymbol: t,
    selectedOption: i,
    onSymbolChange: a,
    onOptionChange: o,
    showSymbolInput: s = true,
    currentPrice: c,
    priceValue: l,
    onPriceValueChange: u,
    percentValue: d,
    onPercentValueChange: p,
    positiveSelected: m,
    onPositiveChange: h,
    negativeSelected: g,
    onNegativeChange: _,
    externalInputValue: y,
    variant: b,
    colorVariant: x = `default`,
    currency: S,
    isAssetSelected: C = true
  } = e;
  let {
    additionalInstructions: w,
    onAdditionalInstructionsChange: T,
    displayPriceInstructions: E,
    displayMovementInstructions: D
  } = (() => {
    switch (b) {
      case `full`:
        return {
          additionalInstructions: e.additionalInstructions,
          onAdditionalInstructionsChange: e.onAdditionalInstructionsChange,
          displayPriceInstructions: e.displayPriceInstructions,
          displayMovementInstructions: e.displayMovementInstructions
        };
      case `trigger`:
        return {
          additionalInstructions: ``,
          onAdditionalInstructionsChange: () => {},
          displayPriceInstructions: undefined,
          displayMovementInstructions: undefined
        };
      default:
        return v(b);
    }
  })();
  let O = (0, X.useId)();
  let {
    isMobileUserAgent: k
  } = R();
  let {
    $t: A,
    locale: ee
  } = B();
  let [j, M] = (0, X.useState)(false);
  let [N, P] = (0, X.useState)(0);
  let [F, I] = (0, X.useState)(``);
  let [L, re] = (0, X.useState)([]);
  let V = (0, X.useRef)(null);
  let ie = ce();
  let H = (0, X.useRef)(F);
  H.current = F;
  (0, X.useEffect)(() => {
    I(y ?? ``);
  }, [y]);
  (0, X.useEffect)(() => {
    if (S && l) {
      let e = We(S.toUpperCase(), ee);
      if (/^\d+(\.\d+)?$/.test(l)) {
        u(e + l);
        return;
      }
      let t = l.replace(/[^0-9.]/g, ``);
      if (l.replace(/[0-9.]/g, ``).trim() !== e && t) {
        u(e + t);
      }
    }
  }, [S, ee, l, u]);
  let ae = (0, X.useMemo)(() => [{
    value: `price`,
    label: A({
      defaultMessage: `Target Price`,
      id: `56f39fb713`
    })
  }, {
    value: `movement`,
    label: A({
      defaultMessage: `Movement Amount`,
      id: `ecfc92d929`
    })
  }], [A]);
  let oe = (0, X.useCallback)(async e => {
    let t = (await ie.fetchQuery(qt.getOptions({
      reason: `finance-add-alert`
    }, {
      query: e
    }, {
      staleTime: 0
    }))).map(e => ({
      query: e.title ?? ``,
      title: e.title ?? ``,
      image: e.image ?? ``,
      imageDark: e.image_dark ?? ``,
      description: e.description ?? ``,
      identifier: e.query ?? ``
    }));
    re(t);
  }, [ie]);
  let se = n(oe, 100, {
    leading: true,
    trailing: true
  });
  let W = (0, X.useCallback)(e => {
    se(e);
  }, [se]);
  let le = (0, X.useCallback)(() => {
    M(true);
    P(-1);
    W(H.current);
  }, [W]);
  let ue = (0, X.useCallback)(() => {
    M(false);
  }, []);
  let de = (0, X.useCallback)(e => {
    let t = e;
    I(t);
    W(t);
    if (t.trim() === ``) {
      a(null);
      u(``);
      p(``);
    }
  }, [W, a, u, p]);
  let G = (0, X.useCallback)(e => {
    a(e.identifier ?? null);
    I(e.title ?? ``);
    M(false);
    V.current?.blur();
  }, [a]);
  let K = et({
    userInputQuery: F,
    suggestionsDisabled: !j || L.length === 0,
    suggestions: L,
    focusedIndex: N,
    setFocusedIndex: P,
    onChange: e => {
      I(e);
    },
    handleSuggestionSubmission: G,
    inputRef: V
  });
  let q = (0, X.useCallback)(e => {
    o(e);
  }, [o]);
  let me = (0, X.useCallback)(e => {
    T?.(e);
  }, [T]);
  let he = (0, $.default)(`h-10 rounded-md dark:border-0 dark:border-transparent dark:bg-soft p-4 dark:[&:focus]:ring-0`, {
    "rounded-t-md rounded-b-none": j && L.length > 0
  });
  let ge = (0, X.useMemo)(() => e => <Qe {...e} leftAccessory={<_Component18 image={e.suggestion.image} imageDark={e.suggestion.imageDark} alt={e.suggestion.input} watchlistType={`FINANCE`} className={`bg-subtle mr-2 !size-8 rounded-sm`} imageClassName={`inset-1`} />} rightAccessory={null} />, []);
  const Component35 = `div`;
  const Component36 = `div`;
  const Component37 = `div`;
  const Component38 = `div`;
  const Component39 = `div`;
  const Component40 = `div`;
  const Component41 = `div`;
  const Component42 = `div`;
  const Component43 = `div`;
  const Component44 = `div`;
  const Component45 = `div`;
  return <Component45 className={`flex flex-col gap-3`}>{s && <Component35 className={`flex flex-col gap-2`}><_Component4 variant={`tiny`} color={`light`}><_Component3 defaultMessage={`Find a stock, token, or fund...`} id={`e09551ee2c`} /></_Component4><$e isOpen={j && L.length > 0} suggestedQueries={L} focusedIndex={N} setFocusedIndex={P} handlePasteQuery={r} handleSubmit={G} value={F} renderSuggestionItem={ge} dropdownClassName={`dark:border-none dark:ml-0 dark:mr-0 dark:w-full`} dropdownType={`select`} popoverClassName={`dark:!border-none`}><_Component17 autoFocus={!t} onFocus={le} onBlur={ue} onKeyDown={K} className={he} ref={V} isMobileUserAgent={k} placeholder={A({
          defaultMessage: `Search for any asset`,
          id: `c3248ea28b`
        })} value={F} onChange={de} ClearIcon={({
          onClear: e
        }) => <_Component19 icon={U(`x`)} size={`tiny`} pill={true} onClick={e} />} colorVariant={x} ariaLabel={A({
          defaultMessage: `Find a stock, token, or fund`,
          id: `f11a65594c`
        })} /></$e></Component35>}<Component38 className={(0, $.default)(`flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-start`, !C && `pointer-events-none opacity-50`)}><Component36 className={`shrink-0 flex flex-col gap-2`}><_Component4 variant={`tiny`} color={`light`} id={O}><_Component3 defaultMessage={`Alert criteria`} id={`94c68e31ef`} /></_Component4><_Component21 value={i} onValueChange={q} variant={x === "default" ? `primary` : `subtle`} aria-labelledby={O}>{ae.map(e => <_Component20 value={e.value} key={e.value}>{e.label}</_Component20>)}</_Component21></Component36><Component37 className={`gap-4 flex min-w-0 flex-1 flex-col`}>{i === `price` && <Zt currentPrice={c} value={l} onChange={u} variant={x} currency={S} />}{i === `movement` && <Qt value={d} onChange={p} positiveSelected={m} onPositiveChange={h} negativeSelected={g} onNegativeChange={_} variant={x} />}</Component37></Component38>{b === `full` && <Y.Fragment><Component41 className={`gap-2 flex w-full flex-col items-start`}><Component39 className={`gap-1 flex w-full items-center`}><_Component4 variant={`smallBold`} color={`light`} className={`flex shrink-0 items-center`}><_Component3 defaultMessage={`Default Query`} id={`8f01651986`} /></_Component4></Component39><Component40 className={`w-full [&>*]:w-full`}><_Component4 variant={`small`} color={`light`} className={`pl-2 border-soft border-l-2`}>{i === `price` ? E : D}</_Component4></Component40></Component41><Component44 className={`gap-2 flex w-full flex-col items-start`}><Component42 className={`gap-1 flex w-full items-center`}><_Component4 variant={`smallBold`} color={`light`} className={`flex shrink-0 items-center`}><_Component3 defaultMessage={`Additional Instructions (optional)`} id={`d97db46304`} /></_Component4></Component42><Component43 className={`w-full [&>*]:w-full`}><Ae value={w} onChange={me} isMobileUserAgent={k} isMobileStyle={false} minRows={3} placeholder={A({
            defaultMessage: `Check news and social media sentiment to assess consensus or controversy`,
            id: `dbdf387ca9`
          })} ariaLabel={A({
            defaultMessage: `Additional Instructions (optional)`,
            id: `2b7be35f3e`
          })} /></Component43></Component44></Y.Fragment>}</Component45>;
});
var _Component25 = (0, X.memo)(function ({
  trigger: e,
  onTriggerChange: t,
  isEditing: n,
  defaultTargetPriceValue: r
}) {
  let {
    formState: i,
    onSymbolChange: a,
    onOptionChange: o,
    onPriceValueChange: s,
    onPercentValueChange: c,
    onPositiveChange: l,
    onNegativeChange: u
  } = zt({
    trigger: e,
    onTriggerChange: t
  });
  let d = (0, X.useCallback)(e => r || (e.price ? tn(e.price) : ``), [r]);
  let f = (0, X.useCallback)(e => {
    switch (i.selectedOption) {
      case `price`:
        if (e && !i.priceValue) {
          let t = d(e);
          if (t) {
            s(t);
          }
        }
        break;
      case `movement`:
        break;
      default:
        v(i.selectedOption);
    }
  }, [i.priceValue, i.selectedOption, d, s]);
  let {
    data: p
  } = Bt({
    symbol: i.selectedSymbol,
    onInitialSuccess: f
  });
  let m = (0, X.useCallback)(e => {
    let t = ``;
    switch (e) {
      case `price`:
        t = i.priceValue;
        if (p) {
          t = d(p);
        }
        break;
      case `movement`:
        break;
      default:
        v(e);
    }
    o(e, t);
  }, [i.priceValue, d, o, p]);
  let h = !!e.symbol && e.symbol.trim() !== ``;
  const Component46 = `div`;
  return <Component46><$t variant={`trigger`} externalInputValue={i.selectedSymbol ?? undefined} selectedSymbol={i.selectedSymbol} selectedOption={i.selectedOption} onSymbolChange={a} onOptionChange={m} showSymbolInput={!n} currentPrice={p?.price} priceValue={i.priceValue} onPriceValueChange={s} percentValue={i.percentValue} onPercentValueChange={c} positiveSelected={i.positiveSelected} onPositiveChange={l} negativeSelected={i.negativeSelected} onNegativeChange={u} colorVariant={`subtle`} currency={p?.currency ?? undefined} isAssetSelected={h} /></Component46>;
});
function tn(e) {
  return (e * 1.05).toFixed(2);
}
var nn = [{
  value: `ONCE`,
  label: `Once`
}, {
  value: `DAILY`,
  label: `Daily`
}, {
  value: `WEEKLY`,
  label: `Weekly`
}, {
  value: `WEEKDAYS`,
  label: `Every weekday`
}, {
  value: `MONTHLY`,
  label: `Monthly`
}, {
  value: `YEARLY`,
  label: `Yearly`
}];
var rn = [{
  value: `0`,
  label: `Sunday`
}, {
  value: `1`,
  label: `Monday`
}, {
  value: `2`,
  label: `Tuesday`
}, {
  value: `3`,
  label: `Wednesday`
}, {
  value: `4`,
  label: `Thursday`
}, {
  value: `5`,
  label: `Friday`
}, {
  value: `6`,
  label: `Saturday`
}];
var an = [...Array(31)].map((e, t) => ({
  value: String(t + 1),
  label: String(t + 1)
}));
var on = [{
  value: `0`,
  label: `January`
}, {
  value: `1`,
  label: `February`
}, {
  value: `2`,
  label: `March`
}, {
  value: `3`,
  label: `April`
}, {
  value: `4`,
  label: `May`
}, {
  value: `5`,
  label: `June`
}, {
  value: `6`,
  label: `July`
}, {
  value: `7`,
  label: `August`
}, {
  value: `8`,
  label: `September`
}, {
  value: `9`,
  label: `October`
}, {
  value: `10`,
  label: `November`
}, {
  value: `11`,
  label: `December`
}];
var _Component22 = (0, X.memo)(function ({
  options: e,
  value: t,
  onChange: n,
  "aria-label": r
}) {
  let i = B();
  let a = (0, X.useCallback)(e => {
    n(e);
  }, [n]);
  let o = (0, X.useMemo)(() => e.find(e => e.value === t), [e, t])?.label || i.formatMessage({
    defaultMessage: `Select...`,
    id: `ff9221b5b1`
  });
  return <Z><I triggerElement={<_Component2 size={`default`} aria-label={r}>{o}</_Component2>}><F value={t} onValueChange={a} closeOnSelect={true}>{e.map(e => <M value={e.value} key={e.value}>{e.label}</M>)}</F></I></Z>;
});
var _Component23 = (0, X.memo)(function ({
  schedule: e,
  onScheduleChange: t,
  variant: n = `default`
}) {
  let r = B();
  let {
    formatMessage: i
  } = r;
  let a = (0, X.useMemo)(() => nn.map(e => ({
    value: e.value,
    label: me(e.value, r)
  })), [r]);
  let o = (0, X.useMemo)(() => rn.map(e => ({
    value: e.value,
    label: r.formatDate(Date.UTC(2024, 0, 7 + Number(e.value)), {
      weekday: `long`,
      timeZone: `UTC`
    })
  })), [r]);
  let s = (0, X.useMemo)(() => on.map(e => ({
    value: e.value,
    label: r.formatDate(Date.UTC(2024, Number(e.value), 1), {
      month: `long`,
      calendar: `gregory`,
      timeZone: `UTC`
    })
  })), [r]);
  let c = (0, X.useMemo)(() => an.map(e => ({
    value: e.value,
    label: r.formatNumber(Number(e.value))
  })), [r]);
  let l = (0, X.useMemo)(() => new Date(e.year, e.month, e.day, e.hour, e.minute), [e.year, e.month, e.day, e.hour, e.minute]);
  let {
    kind: u
  } = e;
  let d = u === `ONCE`;
  let p = u === `WEEKLY`;
  let m = u === `MONTHLY` || u === `YEARLY`;
  let h = u === `YEARLY`;
  let g = (0, X.useCallback)(e => {
    t({
      kind: e
    });
  }, [t]);
  let _ = (0, X.useCallback)(e => {
    t({
      dayOfWeek: parseInt(e, 10)
    });
  }, [t]);
  let v = (0, X.useCallback)(e => {
    t({
      month: parseInt(e, 10)
    });
  }, [t]);
  let y = (0, X.useCallback)(e => {
    t({
      day: parseInt(e, 10)
    });
  }, [t]);
  let b = (0, X.useCallback)(e => {
    if (e) {
      t({
        day: e.getDate(),
        month: e.getMonth(),
        year: e.getFullYear()
      });
    }
  }, [t]);
  let x = (0, X.useCallback)(e => {
    t({
      hour: e.hour,
      minute: e.minute
    });
  }, [t]);
  let S = (0, X.useMemo)(() => ({
    hour: e.hour,
    minute: e.minute
  }), [e.hour, e.minute]);
  const Component47 = `div`;
  const Component48 = `div`;
  return <Component48 className={`flex flex-col gap-2`}><_Component4 variant={`tiny`} color={`light`} selection={`none`}><_Component3 defaultMessage={`Schedule`} id={`4032fefa89`} /></_Component4><Component47 className={`flex h-10 flex-wrap gap-3`}><_Component22 options={a} value={e.kind} onChange={g} aria-label={i({
        defaultMessage: `Frequency`,
        id: `34930a2a7e`
      })} />{p && <_Component22 options={o} value={String(e.dayOfWeek)} onChange={_} aria-label={i({
        defaultMessage: `Day of week`,
        id: `eb4da4e0eb`
      })} />}{h && <_Component22 options={s} value={String(e.month)} onChange={v} aria-label={i({
        defaultMessage: `Month`,
        id: `af5b9dc5e7`
      })} />}{m && <_Component22 options={c} value={String(e.day)} onChange={y} aria-label={i({
        defaultMessage: `Day of month`,
        id: `4e36bd6a61`
      })} />}{d && <Z><Le value={l} onChange={b} variant={n} /></Z>}<Z><Ie value={S} onChange={x} variant={n} /></Z></Component47></Component48>;
});
var _Component24 = (0, X.memo)(function ({
  trigger: e,
  onTriggerChange: t
}) {
  let n = (0, X.useMemo)(() => e?.schedule ?? ge(), [e?.schedule]);
  let r = (0, X.useCallback)(r => {
    t({
      type: K.SCHEDULED,
      ...e,
      schedule: {
        ...n,
        ...r
      }
    });
  }, [t, n, e]);
  return <_Component23 schedule={n} onScheduleChange={r} variant={`subtle`} />;
});
var _Component26 = (0, X.memo)(function () {
  const Component49 = `div`;
  return <Component49>{`Shortcut Trigger Configuration`}</Component49>;
});
var _Component27 = (0, X.memo)(function ({
  trigger: e,
  onTriggerChange: t,
  isEditing: n = false,
  defaultTargetPriceValue: r
}) {
  if (!e) {
    return <_Component24 trigger={null} onTriggerChange={t} />;
  }
  switch (e.type) {
    case K.SCHEDULED:
      return <_Component24 trigger={e} onTriggerChange={t} />;
    case K.PRICE_ALERT:
      return <_Component25 trigger={e} onTriggerChange={t} isEditing={n} defaultTargetPriceValue={r} />;
    case K.SHORTCUT:
      return <_Component26 />;
    default:
      v(e);
  }
});
var _Component31 = (0, X.memo)(function ({
  configuration: e,
  onConfigurationChange: t,
  errorMessage: n,
  onError: r,
  canEditSpace: i
}) {
  let {
    track: a
  } = p();
  let o = !!e.id;
  let s = (0, X.useCallback)(n => {
    let i = e.query;
    switch (n.type) {
      case K.PRICE_ALERT:
        i = {
          ...e.query,
          prompt: e.query.prompt
        };
        break;
      case K.SCHEDULED:
      case K.SHORTCUT:
        break;
      default:
        v(n);
    }
    let a = {
      ...e,
      trigger: n,
      query: i
    };
    r?.(null);
    t(a);
  }, [e, t, r]);
  let c = (0, X.useCallback)(n => {
    t({
      ...e,
      query: n
    });
  }, [e, t]);
  let l = (0, X.useCallback)(n => {
    a(Be({
      name: `automation project selection changed`,
      data: {
        action: n === null ? `cleared` : `selected`,
        surface: `automationConfiguration`
      }
    }));
    t({
      ...e,
      collectionUuid: n
    });
  }, [e, t, a]);
  let u = (0, X.useCallback)(n => {
    t({
      ...e,
      notificationSettings: n ?? {
        should_send_email: false,
        should_send_in_app: false,
        should_send_push: false
      }
    });
  }, [e, t]);
  let m = e.trigger.type === K.PRICE_ALERT && (!e.trigger.symbol || e.trigger.symbol.trim() === ``);
  const Component50 = `div`;
  const Component51 = `div`;
  const Component52 = `div`;
  return <Component52 className={`flex flex-col gap-3`}><Wt trigger={e.trigger} query={e.query} onQueryChange={c} />{e.trigger.type === K.SCHEDULED && <Ve selectedProjectUuid={e.collectionUuid} onProjectChange={l} disabled={!i} />}<_Component27 trigger={e.trigger} onTriggerChange={s} isEditing={o} defaultTargetPriceValue={e.defaultTargetPriceValue} /><St trigger={e.trigger} onTriggerChange={s} /><_Component28 surface={`automationConfiguration`} notificationSettings={e.notificationSettings ?? Ce} onNotificationSettingsChange={u} isEditing={o} showScheduledTasksGlobalSettings={e.trigger.type === K.SCHEDULED} disabled={m} />{e.trigger.type === K.PRICE_ALERT && <Component50 className={`flex flex-col gap-2`}><Ut trigger={e.trigger} prompt={e.query.prompt} onPromptChange={t => c({
        ...e.query,
        prompt: t
      })} variant={`subtle`} disabled={m} /></Component50>}<_Component29 trigger={e.trigger} query={e.query} onQueryChange={c} />{n && <Component51 className={`gap-1 flex items-center`}><_Component16 icon={U(`exclamation-circle`)} size={12} className={`text-negative-primary`} /><_Component4 variant={`tinyRegular`} color={`caution`} className={`mt-0.5`}>{n}</_Component4></Component51>}</Component52>;
});
function pn(e, t, n, r) {
  return {
    prompt: t.prompt,
    model_preference: t.searchModel,
    sources: t.sources,
    compare_model_preferences: t.compareModelPreferences && t.compareModelPreferences.length > 0 ? [...t.compareModelPreferences] : undefined,
    schedule: xe(e.schedule),
    task_name: ``,
    expiry_date: G(e.expiryDate === undefined ? e.defaultExpiryDate : e.expiryDate),
    notification_settings: n,
    collection_uuid: r ?? undefined
  };
}
function mn(e, t) {
  return {
    prompt: t.prompt,
    model_preference: t.searchModel,
    sources: t.sources,
    task_name: e.shortcut,
    schedule: {
      rrule: ``,
      start_at: ``,
      tzid: ``
    }
  };
}
function hn({
  trigger: e,
  query: t,
  quote: n
}) {
  let {
    symbol: r
  } = e;
  let i = n?.name ? ` (${n.name})` : undefined;
  switch (e.alertType) {
    case q.TARGET_PRICE:
      {
        let a = n?.price || 0;
        let o = Ct({
          symbol: r,
          quoteName: i
        });
        let s = e.price > a ? `above` : `below`;
        let c = Pt({
          rawInstructions: o,
          symbol: r,
          quoteName: i || ``,
          eventValue: `$${e.price}`,
          direction: s
        });
        let l = Mt({
          prompt: t.prompt,
          baseInstructions: c
        });
        return At({
          symbol: r,
          alertType: `price`,
          priceValue: `$${e.price}`,
          priceThreshold: s,
          baseInstructions: c,
          additionalInstructions: l
        });
      }
    case q.MOVEMENT_AMOUNT:
      {
        let n = wt({
          symbol: r,
          quoteName: i
        });
        let a = e.percentageDecimalUpperBound > 0 && e.percentageDecimalUpperBound !== 10000000;
        let o = e.percentageDecimalLowerBound < 0 && e.percentageDecimalLowerBound !== -10000000;
        let s;
        let c;
        if (a && o) {
          s = (e.percentageDecimalUpperBound * 100).toFixed(2);
          c = `increase or decrease`;
        } else if (a) {
          s = (e.percentageDecimalUpperBound * 100).toFixed(2);
          c = `increase`;
        } else if (o) {
          s = (Math.abs(e.percentageDecimalLowerBound) * 100).toFixed(2);
          c = `decrease`;
        } else {
          s = `0.00`;
          c = `change`;
        }
        let l = Pt({
          rawInstructions: n,
          symbol: r,
          quoteName: i || ``,
          eventValue: s,
          direction: c
        });
        let u = Mt({
          prompt: t.prompt,
          baseInstructions: l
        });
        return At({
          symbol: r,
          alertType: `movement`,
          percentValue: s,
          positiveSelected: a,
          negativeSelected: o,
          baseInstructions: l,
          additionalInstructions: u
        });
      }
    default:
      v(e);
  }
}
function gn(e, t, n, r, i) {
  return {
    prompt: t.prompt,
    model_preference: t.searchModel,
    sources: t.sources,
    compare_model_preferences: t.compareModelPreferences && t.compareModelPreferences.length > 0 ? [...t.compareModelPreferences] : [],
    status: n === `COMPLETED` ? `PAUSED` : n,
    schedule: xe(e.schedule),
    expiry_date: G(e.expiryDate ?? e.defaultExpiryDate),
    clear_expiry: e.expiryDate === null || undefined,
    notification_settings: r,
    collection_uuid: i === null ? undefined : i,
    clear_collection_uuid: i === null || undefined
  };
}
function _n(e, t, n) {
  return {
    prompt: t.prompt,
    model_preference: t.searchModel,
    sources: t.sources,
    status: n === `COMPLETED` ? `PAUSED` : n,
    task_name: e.shortcut
  };
}
function vn({
  trigger: e,
  query: t,
  status: n,
  quote: r
}) {
  let i = hn({
    trigger: e,
    query: t,
    quote: r
  });
  if (i) {
    return {
      task_name: i.task_name,
      prompt: i.prompt,
      event_subscription: i.event_subscription,
      model_preference: i.model_preference,
      status: n === `COMPLETED` ? `PAUSED` : n
    };
  } else {
    return null;
  }
}
function yn({
  initialConfiguration: e,
  isModalOpened: t,
  reason: n,
  source: r,
  onSuccess: i,
  onError: a
}) {
  let {
    $t: o
  } = B();
  let s = E();
  let c = T();
  let {
    normalizeModelSelection: l
  } = w({
    reason: `resolve-automation-model-selections`
  });
  let [u, d] = (0, X.useState)(be(e ?? _e({
    defaultSearchModel: s
  }), {
    getSearchModeForSearchModel: c
  }));
  let f = (0, X.useMemo)(() => ({
    ...u,
    query: {
      ...u.query,
      searchModel: l(u.query.searchModel),
      compareModelPreferences: u.query.compareModelPreferences ? u.query.compareModelPreferences.map(l) : undefined
    }
  }), [u, l]);
  let p = (0, X.useCallback)(e => {
    d(e);
  }, []);
  let m = (() => {
    switch (f.trigger.type) {
      case K.PRICE_ALERT:
        return f.trigger.symbol;
      case K.SCHEDULED:
      case K.SHORTCUT:
        return null;
      default:
        v(f.trigger);
    }
  })();
  let {
    data: h,
    isLoading: g
  } = Bt({
    symbol: m,
    enabled: !!m && t
  });
  let _ = qe({
    reason: n,
    source: r,
    onSuccess: i,
    onError: a
  });
  let y = Ze({
    onCreateSuccess: () => i(`created`),
    onCreateError: e => a(o({
      defaultMessage: `Failed to create price alert - {detail}`,
      id: `f9fce812ac`
    }, {
      detail: e.detail
    })),
    onUpdateSuccess: () => i(`updated`),
    onUpdateError: e => a(o({
      defaultMessage: `Failed to update price alert - {detail}`,
      id: `afb8455df8`
    }, {
      detail: e.detail
    })),
    onDeleteSuccess: () => i(`deleted`),
    onDeleteError: () => a(o({
      defaultMessage: `Failed to delete price alert`,
      id: `d793116ed9`
    }))
  });
  let b = g || _.isMutationLoading || y.isMutationLoading;
  let x = (0, X.useCallback)(e => {
    let t = e ? {
      ...f,
      ...e
    } : f;
    if (t.id) {
      switch (t.trigger.type) {
        case K.SCHEDULED:
          _.updateMutation.mutate({
            id: t.id,
            payload: gn(t.trigger, t.query, t.status, t.notificationSettings, t.collectionUuid)
          });
          break;
        case K.PRICE_ALERT:
          {
            let e = vn({
              trigger: t.trigger,
              query: t.query,
              status: t.status,
              quote: h
            });
            if (e) {
              y.updateMutation.mutate({
                id: t.id,
                payload: e
              });
            } else {
              a(o({
                defaultMessage: `Failed to update price alert payload - Missing inputs`,
                id: `697485cbcb`
              }));
            }
            break;
          }
        case K.SHORTCUT:
          _.updateMutation.mutate({
            id: t.id,
            payload: _n(t.trigger, t.query, t.status)
          });
          break;
        default:
          v(t.trigger);
      }
    } else {
      switch (t.trigger.type) {
        case K.SCHEDULED:
          _.createMutation.mutate(pn(t.trigger, t.query, t.notificationSettings ?? Ce, t.collectionUuid));
          break;
        case K.PRICE_ALERT:
          {
            let e = hn({
              trigger: t.trigger,
              query: t.query,
              quote: h
            });
            if (e) {
              y.createMutation.mutate(e);
            } else {
              a(o({
                defaultMessage: `Failed to create price alert payload - Missing inputs`,
                id: `9a749b60b4`
              }));
            }
            break;
          }
        case K.SHORTCUT:
          _.createMutation.mutate(mn(t.trigger, t.query));
          break;
        default:
          v(t.trigger);
      }
    }
  }, [f, _.updateMutation, _.createMutation, h, y.updateMutation, y.createMutation, a, o]);
  let S = (0, X.useCallback)(() => {
    x();
  }, [x]);
  let C = (0, X.useCallback)(e => {
    if (f.id) {
      x({
        status: e ? `ACTIVE` : `PAUSED`
      });
    }
  }, [f.id, x]);
  let D = (0, X.useCallback)(() => {
    if (f.id) {
      switch (f.trigger.type) {
        case K.SCHEDULED:
          _.deleteMutation.mutate({
            id: f.id
          });
          break;
        case K.PRICE_ALERT:
          y.deleteMutation.mutate({
            id: f.id
          });
          break;
        case K.SHORTCUT:
          _.deleteMutation.mutate({
            id: f.id
          });
          break;
        default:
          v(f.trigger);
      }
    }
  }, [f.id, f.trigger, y.deleteMutation, _.deleteMutation]);
  let O = bn({
    isLoading: b,
    currentConfiguration: f
  });
  let k = (0, X.useMemo)(() => {
    switch (f.trigger.type) {
      case K.SCHEDULED:
      case K.SHORTCUT:
        return;
      case K.PRICE_ALERT:
        if (O) {
          return o({
            defaultMessage: `Select stock, token or fund to begin`,
            id: `e9492587aa`
          });
        } else {
          return undefined;
        }
      default:
        v(f.trigger);
    }
  }, [o, f.trigger, O]);
  return {
    currentConfiguration: f,
    setCurrentConfiguration: p,
    onClickSave: S,
    onClickToggle: C,
    onClickDelete: D,
    isEnabled: f.status === `ACTIVE`,
    isLoading: b,
    isSaveDisabled: O,
    saveButtonTooltipText: k
  };
}
function bn({
  isLoading: e,
  currentConfiguration: t
}) {
  if (e) {
    return true;
  }
  switch (t.trigger.type) {
    case K.SCHEDULED:
    case K.SHORTCUT:
      return !t.query.prompt;
    case K.PRICE_ALERT:
      {
        let e = t.trigger;
        if (!e.symbol || e.symbol.trim() === ``) {
          return true;
        }
        switch (e.alertType) {
          case q.TARGET_PRICE:
            if (!e.price || e.price <= 0) {
              return true;
            }
            break;
          case q.MOVEMENT_AMOUNT:
            {
              let t = e.percentageDecimalLowerBound !== -10000000 && e.percentageDecimalLowerBound !== 0;
              if ((e.percentageDecimalUpperBound === 10000000 || e.percentageDecimalUpperBound === 0) && !t) {
                return true;
              }
              break;
            }
          default:
            v(e);
        }
        break;
      }
    default:
      v(t.trigger);
  }
  return false;
}
var xn = l;
var Sn = l;
var Cn = (e, n) => {
  if (!e?.id) {
    return false;
  }
  let {
    status: r,
    ...i
  } = e;
  let {
    status: a,
    ...o
  } = n;
  return t(i, o) && r !== a;
};
var wn = (0, X.memo)(function ({
  onClose: e,
  initialConfiguration: t,
  onSave: n,
  source: r,
  trackEvent: i,
  errorMessage: a,
  canEditSpace: o,
  canDelete: l
}) {
  let u = B();
  let {
    $t: d
  } = u;
  let f = Xe();
  let [p, m] = (0, X.useState)(false);
  let [h, g] = (0, X.useState)(null);
  let [_, y] = (0, X.useState)(false);
  let b = (0, X.useCallback)(() => {
    g(null);
    e();
  }, [e]);
  let {
    currentConfiguration: x,
    setCurrentConfiguration: S,
    onClickSave: C,
    onClickDelete: w,
    isLoading: E,
    isSaveDisabled: k,
    saveButtonTooltipText: M
  } = yn({
    initialConfiguration: t,
    isModalOpened: true,
    reason: `automation-modal`,
    source: r,
    onSuccess: e => {
      let r = e;
      if (e === `updated` && Cn(t, x)) {
        r = x.status === `PAUSED` ? `paused` : `resumed`;
      }
      n?.(r);
      b();
      m(r);
    },
    onError: g
  });
  (0, X.useEffect)(() => {
    if (Ye(r)) {
      i?.(Te({
        name: `task modal opened`,
        data: {
          source: r
        }
      }));
    } else if (He(r)) {
      i?.(De({
        name: `price alert modal opened`,
        data: {
          source: r
        }
      }));
    } else if (Ke(r)) {
      i?.(xn({
        name: `shortcut modal opened`,
        data: {
          source: r
        }
      }));
    }
  }, [r, i]);
  let N = (0, X.useCallback)(e => {
    let t = e ? `ACTIVE` : `PAUSED`;
    let n = t === `PAUSED` ? `paused` : `resumed`;
    S({
      ...x,
      status: t
    });
    switch (x.trigger.type) {
      case K.SCHEDULED:
        if (Ye(r) && Je(n)) {
          i?.(Ee({
            name: `task modal action`,
            data: {
              source: r,
              action: n
            }
          }));
        }
        break;
      case K.PRICE_ALERT:
        if (He(r) && Ge(n)) {
          i?.(we({
            name: `price alert modal action`,
            data: {
              source: r,
              action: n
            }
          }));
        }
        break;
      case K.SHORTCUT:
        if (Ke(r) && Ue(n)) {
          i?.(Sn({
            name: `shortcut modal action`,
            data: {
              source: r,
              action: n
            }
          }));
        }
        break;
      default:
        v(x.trigger);
    }
  }, [x, S, r, i]);
  let F = (0, X.useId)();
  let te = (0, X.useMemo)(() => {
    if (!x.id || x.trigger.type === K.PRICE_ALERT) {
      return null;
    }
    let e = x.status !== `PAUSED`;
    const Component53 = `span`;
    const Component54 = `div`;
    return <Component54 className={`flex items-center gap-2`}><P checked={e} onCheckedChange={N} disabled={E} aria-labelledby={F} /><Component53 id={F}>{d(e ? {
          defaultMessage: `Active`,
          id: `8fadbcbe45`
        } : {
          defaultMessage: `Paused`,
          id: `8fe19c1f79`
        })}</Component53></Component54>;
  }, [d, x.id, x.status, x.trigger.type, N, E, F]);
  let I = T();
  let L = (0, X.useCallback)(e => {
    let t = be(e, {
      getSearchModeForSearchModel: I
    });
    S(t);
  }, [S, I]);
  let ne = (0, X.useCallback)(() => {
    m(false);
  }, []);
  (0, X.useEffect)(() => {
    if (t && !_) {
      L(t);
      y(true);
    }
  }, [L, _, t]);
  const Component55 = `div`;
  return <_Component34><_Component33 onOpenChange={e => {
      if (!e) {
        b();
      }
    }}><_Component30 title={ve({
        intl: u,
        triggerType: x.trigger.type
      })} /><A><_Component31 configuration={x} onConfigurationChange={L} errorMessage={(a || h) ?? undefined} onError={g} canEditSpace={o} /></A><D leadingContent={te}>{x.id && l && <_Component variant={`secondary`} intent={`destructive`} onClick={() => f(w)} disabled={E} track={false}><_Component3 defaultMessage={`Delete`} id={`e6508f8174`} /></_Component>}<_Component variant={`tonal`} onClick={b}><_Component3 defaultMessage={`Cancel`} id={`d12d66e024`} /></_Component><_Component32 content={M ?? ``} disabled={!M}><Component55 data-testid={`automation-save-tooltip-trigger`}><_Component onClick={C} disabled={k} fullWidth={true}><_Component3 defaultMessage={`Save`} id={`67079768b3`} /></_Component></Component55></_Component32></D></_Component33><O message={p ? he({
      intl: u,
      triggerType: x.trigger.type,
      actionPerformed: p
    }) : ``} variant={`success`} isVisible={!!p} handleClose={ne} timeout={null} /></_Component34>;
});
export { wn as AutomationModal };
//# sourceMappingURL=https://pplx-static-sourcemaps.perplexity.ai/_spa/assets/AutomationModal__v2-Ofvcz809.js.map